"""
Generate a high-craft stylized clay/vinyl-toy Blender 5.3 sample of Ijal (@kokbisa.gini)
faithful to branding/ijal-official-sheet.jpg (refined v2: zero flat curve caps,
seamless rounded shoulder/elbow/finger joints, sleek layered bangs, tight knit ribs).

Outputs (in branding/blender-samples/):
  - ijal_blender_sample.blend
  - ijal_blender_hero_9x16.png     (1080x1920 full-body hero shot)
  - ijal_blender_closeup_1x1.png   (1080x1080 tight portrait incl. full ? hair curl)
"""

import math
import os
import sys
import time
import bpy
from mathutils import Vector

OUT_DIR = "/home/hotds-eric/Documents/Projects/kokbisa-gini-studio/branding/blender-samples"
os.makedirs(OUT_DIR, exist_ok=True)
IS_DRAFT = "--draft" in sys.argv


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def get_or_create_collection(name):
    col = bpy.data.collections.get(name)
    if col is None:
        col = bpy.data.collections.new(name)
        bpy.context.scene.collection.children.link(col)
    return col


def link_to(obj, col):
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    col.objects.link(obj)


def set_smooth(obj):
    if obj.type == "MESH":
        mesh = obj.data
        mesh.polygons.foreach_set("use_smooth", [True] * len(mesh.polygons))
        mesh.update()


def add_subsurf(obj, levels=1, render_levels=2):
    mod = obj.modifiers.new("Subsurf", "SUBSURF")
    mod.levels = levels
    mod.render_levels = render_levels
    return mod


def hex_to_rgba(hex_str, alpha=1.0):
    h = hex_str.lstrip("#")
    def srgb_to_lin(c):
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return (
        srgb_to_lin(int(h[0:2], 16) / 255.0),
        srgb_to_lin(int(h[2:4], 16) / 255.0),
        srgb_to_lin(int(h[4:6], 16) / 255.0),
        alpha,
    )


def make_bsdf_mat(name, color_hex, roughness=0.55, metallic=0.0, **kwargs):
    mat = bpy.data.materials.new(name)
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = hex_to_rgba(color_hex)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    for k, v in kwargs.items():
        if k in bsdf.inputs:
            bsdf.inputs[k].default_value = v
    return mat


def add_micro_clay_bump(mat, scale=140.0, detail=4.0, strength=0.028, distance=0.0018):
    nt = mat.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    tex_coord = nt.nodes.new("ShaderNodeTexCoord")
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = scale
    noise.inputs["Detail"].default_value = detail
    noise.inputs["Roughness"].default_value = 0.65
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = strength
    bump.inputs["Distance"].default_value = distance
    nt.links.new(tex_coord.outputs["Object"], noise.inputs["Vector"])
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])


def make_knit_sweater_material(name, base_hex="#7d61b8", dark_hex="#5d4298"):
    mat = make_bsdf_mat(
        name,
        base_hex,
        roughness=0.86,
        **{
            "Sheen Weight": 0.68,
            "Sheen Roughness": 0.44,
            "Sheen Tint": hex_to_rgba("#d8c8ff"),
            "Specular IOR Level": 0.24,
        },
    )
    nt = mat.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")

    wave_v = nt.nodes.new("ShaderNodeTexWave")
    wave_v.wave_type = "BANDS"
    wave_v.bands_direction = "X"
    wave_v.wave_profile = "SIN"
    wave_v.inputs["Scale"].default_value = 50.0
    wave_v.inputs["Distortion"].default_value = 1.4
    wave_v.inputs["Detail"].default_value = 2.0
    nt.links.new(tc.outputs["Object"], wave_v.inputs["Vector"])

    wave_h = nt.nodes.new("ShaderNodeTexWave")
    wave_h.wave_type = "BANDS"
    wave_h.bands_direction = "Z"
    wave_h.wave_profile = "SIN"
    wave_h.inputs["Scale"].default_value = 66.0
    wave_h.inputs["Distortion"].default_value = 1.8
    wave_h.inputs["Detail"].default_value = 2.0
    nt.links.new(tc.outputs["Object"], wave_h.inputs["Vector"])

    math_mul = nt.nodes.new("ShaderNodeMath")
    math_mul.operation = "MULTIPLY"
    nt.links.new(wave_v.outputs["Fac"], math_mul.inputs[0])
    nt.links.new(wave_h.outputs["Fac"], math_mul.inputs[1])

    fuzz = nt.nodes.new("ShaderNodeTexNoise")
    fuzz.inputs["Scale"].default_value = 280.0
    fuzz.inputs["Detail"].default_value = 6.0
    nt.links.new(tc.outputs["Object"], fuzz.inputs["Vector"])

    mix_h = nt.nodes.new("ShaderNodeMix")
    mix_h.data_type = "FLOAT"
    mix_h.inputs["Factor"].default_value = 0.24
    nt.links.new(math_mul.outputs["Value"], mix_h.inputs["A"])
    nt.links.new(fuzz.outputs["Fac"], mix_h.inputs["B"])

    col_mix = nt.nodes.new("ShaderNodeMix")
    col_mix.data_type = "RGBA"
    col_mix.inputs["A"].default_value = hex_to_rgba(dark_hex)
    col_mix.inputs["B"].default_value = hex_to_rgba(base_hex)
    nt.links.new(math_mul.outputs["Value"], col_mix.inputs["Factor"])
    nt.links.new(col_mix.outputs["Result"], bsdf.inputs["Base Color"])

    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.36
    bump.inputs["Distance"].default_value = 0.004
    nt.links.new(mix_h.outputs["Result"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return mat


def make_materials():
    mats = {}

    skin = make_bsdf_mat(
        "Ijal_Skin",
        "#cc8859",
        roughness=0.56,
        **{
            "Subsurface Weight": 0.16,
            "Subsurface Radius": (1.0, 0.40, 0.20),
            "Subsurface Scale": 0.042,
            "Specular IOR Level": 0.40,
            "Coat Weight": 0.08,
            "Coat Roughness": 0.44,
        },
    )
    add_micro_clay_bump(skin, scale=170.0, strength=0.022, distance=0.0014)
    mats["skin"] = skin

    nose = make_bsdf_mat(
        "Ijal_Nose",
        "#c07246",
        roughness=0.50,
        **{
            "Subsurface Weight": 0.22,
            "Subsurface Radius": (1.0, 0.36, 0.18),
            "Subsurface Scale": 0.038,
            "Coat Weight": 0.14,
            "Coat Roughness": 0.36,
        },
    )
    add_micro_clay_bump(nose, scale=190.0, strength=0.018, distance=0.0012)
    mats["nose"] = nose

    blush = make_bsdf_mat(
        "Ijal_Blush",
        "#dc7260",
        roughness=0.76,
        **{
            "Subsurface Weight": 0.20,
            "Subsurface Scale": 0.03,
            "Alpha": 0.26,
        },
    )
    mats["blush"] = blush

    hair = make_bsdf_mat(
        "Ijal_Hair",
        "#321f16",
        roughness=0.62,
        **{
            "Sheen Weight": 0.16,
            "Sheen Roughness": 0.58,
            "Specular IOR Level": 0.36,
            "Coat Weight": 0.14,
            "Coat Roughness": 0.46,
        },
    )
    add_micro_clay_bump(hair, scale=120.0, strength=0.04, distance=0.0018)
    mats["hair"] = hair

    mats["brows"] = make_bsdf_mat("Ijal_Brows", "#26160f", roughness=0.70, **{"Sheen Weight": 0.12})
    mats["mouth_line"] = make_bsdf_mat("Ijal_MouthLine", "#54271c", roughness=0.66)

    mats["sclera"] = make_bsdf_mat(
        "Ijal_Sclera",
        "#f7f3eb",
        roughness=0.12,
        **{"Coat Weight": 0.85, "Coat Roughness": 0.05, "Subsurface Weight": 0.06, "Subsurface Scale": 0.01},
    )
    mats["iris"] = make_bsdf_mat(
        "Ijal_Iris",
        "#381d10",
        roughness=0.08,
        **{"Coat Weight": 1.0, "Coat Roughness": 0.03},
    )
    mats["pupil"] = make_bsdf_mat(
        "Ijal_Pupil",
        "#090605",
        roughness=0.05,
        **{"Coat Weight": 1.0, "Coat Roughness": 0.02},
    )

    mats["sweater"] = make_knit_sweater_material("Ijal_Sweater", "#7d62bd", "#5e439c")
    mats["sweater_rib"] = make_knit_sweater_material("Ijal_SweaterRib", "#876ac7", "#6448a5")

    collar = make_bsdf_mat(
        "Ijal_Collar",
        "#f3e8cf",
        roughness=0.76,
        **{"Sheen Weight": 0.22, "Sheen Roughness": 0.6},
    )
    add_micro_clay_bump(collar, scale=220.0, strength=0.045, distance=0.0015)
    mats["collar"] = collar

    pants = make_bsdf_mat(
        "Ijal_Pants",
        "#374452",
        roughness=0.82,
        **{"Sheen Weight": 0.24, "Sheen Roughness": 0.64, "Specular IOR Level": 0.22},
    )
    add_micro_clay_bump(pants, scale=180.0, strength=0.075, distance=0.002)
    mats["pants"] = pants

    shoe_amber = make_bsdf_mat(
        "Ijal_ShoeAmber",
        "#d18222",
        roughness=0.56,
        **{"Sheen Weight": 0.14, "Coat Weight": 0.14, "Coat Roughness": 0.40},
    )
    add_micro_clay_bump(shoe_amber, scale=160.0, strength=0.038, distance=0.0014)
    mats["shoe_amber"] = shoe_amber

    mats["shoe_cream"] = make_bsdf_mat(
        "Ijal_ShoeCream",
        "#f2e9d8",
        roughness=0.46,
        **{"Coat Weight": 0.20, "Coat Roughness": 0.30},
    )

    mats["gold"] = make_bsdf_mat(
        "Ijal_GlassesGold",
        "#f4b732",
        roughness=0.20,
        metallic=0.92,
        **{"Coat Weight": 0.25, "Coat Roughness": 0.12},
    )

    mats["lens"] = make_bsdf_mat(
        "Ijal_GlassesLens",
        "#e6f4ff",
        roughness=0.03,
        metallic=0.0,
        **{
            "Transmission Weight": 0.94,
            "IOR": 1.48,
            "Thin Wall": True,
            "Alpha": 0.14,
            "Coat Weight": 1.0,
            "Coat Roughness": 0.02,
            "Specular IOR Level": 0.85,
        },
    )

    mats["backdrop"] = make_bsdf_mat("Studio_Backdrop", "#efe6d5", roughness=0.92, **{"Specular IOR Level": 0.15})
    return mats


def create_squircle_mesh(name, rx, ry, rz, px=2.55, py=2.55, pz=2.35, cheek_bulge=0.0, segs=32, rings=24, col=None, mat=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segs, ring_count=rings, radius=1.0, location=(0, 0, 0))
    obj = bpy.context.active_object
    obj.name = name
    for v in obj.data.vertices:
        x, y, z = v.co.x, v.co.y, v.co.z
        def sgn_pow(val, e):
            return (1.0 if val >= 0 else -1.0) * (abs(val) ** e)
        nx = sgn_pow(x, 2.0 / px)
        ny = sgn_pow(y, 2.0 / py)
        nz = sgn_pow(z, 2.0 / pz)
        bulge = 1.0 + cheek_bulge * math.exp(-((nz + 0.30) ** 2) / 0.18) * (1.0 - abs(ny) * 0.25)
        v.co.x = nx * rx * bulge
        v.co.y = ny * ry * (1.0 + cheek_bulge * 0.35 * math.exp(-((nz + 0.28) ** 2) / 0.20))
        v.co.z = nz * rz
    obj.data.update()
    set_smooth(obj)
    if mat:
        obj.data.materials.append(mat)
    if col:
        link_to(obj, col)
    return obj


def add_sphere(name, loc, scale, mat, col, segs=24, rings=18, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segs, ring_count=rings, radius=1.0, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    set_smooth(o)
    o.data.materials.append(mat)
    link_to(o, col)
    return o


def add_cylinder(name, loc, radius, depth, mat, col, verts=32, rot=(0, 0, 0), bevel_width=0.008):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=radius, depth=depth, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    if bevel_width > 0:
        b = o.modifiers.new("Bevel", "BEVEL")
        b.width = bevel_width
        b.segments = 4
        b.limit_method = "ANGLE"
    set_smooth(o)
    o.data.materials.append(mat)
    link_to(o, col)
    return o


def create_curve_tube(
    name,
    points,
    radii=None,
    bevel_depth=0.015,
    bevel_res=10,
    resolution=24,
    mat=None,
    col=None,
    cap_ends=True,
    cyclic=False,
    scale_profile=(1.0, 1.0, 1.0),
):
    """Create a smooth NURBS tube AND add rounded sphere end-caps so zero flat cylinder ends ever show."""
    cd = bpy.data.curves.new(name + "_Curve", type="CURVE")
    cd.dimensions = "3D"
    cd.resolution_u = resolution
    cd.bevel_depth = bevel_depth
    cd.bevel_resolution = bevel_res
    cd.use_fill_caps = False

    sp = cd.splines.new("NURBS")
    sp.points.add(len(points) - 1)
    for i, pt in enumerate(points):
        sp.points[i].co = (pt[0], pt[1], pt[2], 1.0)
        if radii is not None:
            sp.points[i].radius = radii[i]
    sp.use_endpoint_u = not cyclic
    sp.use_cyclic_u = cyclic
    sp.order_u = min(4, len(points))

    obj = bpy.data.objects.new(name, cd)
    obj.scale = scale_profile
    if mat:
        obj.data.materials.append(mat)
    if col:
        col.objects.link(obj)

    caps = []
    if cap_ends and not cyclic:
        for idx, pt in [(0, points[0]), (-1, points[-1])]:
            r_mult = radii[idx] if radii is not None else 1.0
            r = bevel_depth * r_mult
            sp_pt = (pt[0] * scale_profile[0], pt[1] * scale_profile[1], pt[2] * scale_profile[2])
            s = add_sphere(
                f"{name}_Cap{0 if idx == 0 else 1}",
                sp_pt,
                (r * scale_profile[0], r * scale_profile[1], r * scale_profile[2]),
                mat,
                col,
                segs=16,
                rings=12,
            )
            caps.append(s)
    return obj, caps


def create_capsule_segment(name, p1, p2, radius, mat, col):
    """Exact rounded pill capsule between two 3D points (zero flat ends)."""
    v1, v2 = Vector(p1), Vector(p2)
    mid = (v1 + v2) * 0.5
    diff = v2 - v1
    length = diff.length
    rot = diff.to_track_quat("Z", "Y").to_euler()
    cyl = add_cylinder(name, mid, radius, max(0.001, length), mat, col, verts=28, rot=rot, bevel_width=0.0)
    s1 = add_sphere(f"{name}_S1", v1, (radius, radius, radius), mat, col, segs=22, rings=16)
    s2 = add_sphere(f"{name}_S2", v2, (radius, radius, radius), mat, col, segs=22, rings=16)
    return cyl, s1, s2


def build_shoe(side, mats, col):
    sx = side * 0.112
    yaw = side * -0.09
    parent = bpy.data.objects.new(f"Shoe_{'R' if side > 0 else 'L'}", None)
    parent.location = (sx, -0.022, 0.0)
    parent.rotation_euler = (0, 0, yaw)
    col.objects.link(parent)

    def attach(o):
        o.parent = parent
        return o

    sole = create_squircle_mesh(f"Sole_{side}", 0.072, 0.128, 0.027, px=2.4, py=2.8, pz=3.6, segs=30, rings=16, col=col, mat=mats["shoe_cream"])
    sole.location = (0, -0.026, 0.026)
    attach(sole)

    upper = create_squircle_mesh(f"ShoeUpper_{side}", 0.065, 0.114, 0.058, px=2.3, py=2.5, pz=2.5, segs=30, rings=16, col=col, mat=mats["shoe_amber"])
    upper.location = (0, -0.015, 0.078)
    attach(upper)

    toe = create_squircle_mesh(f"ShoeToe_{side}", 0.066, 0.062, 0.044, px=2.2, py=2.2, pz=2.3, segs=26, rings=14, col=col, mat=mats["shoe_cream"])
    toe.location = (0, -0.092, 0.056)
    attach(toe)

    bpy.ops.mesh.primitive_torus_add(
        major_radius=0.054, minor_radius=0.019, major_segments=32, minor_segments=14,
        location=(0, 0.020, 0.118)
    )
    collar = bpy.context.active_object
    collar.name = f"ShoeCollar_{side}"
    collar.scale = (0.98, 1.10, 0.96)
    set_smooth(collar)
    collar.data.materials.append(mats["shoe_cream"])
    link_to(collar, col)
    attach(collar)

    # Raised neat shoelace straps clearly visible on instep
    for i, (ly, lz) in enumerate([(-0.056, 0.118), (-0.032, 0.134)]):
        lace, caps = create_curve_tube(
            f"ShoeLace_{side}_{i}",
            [(-0.038, ly, lz - 0.006), (0.0, ly - 0.012, lz + 0.007), (0.038, ly, lz - 0.006)],
            bevel_depth=0.0085,
            mat=mats["shoe_cream"],
            col=col,
        )
        attach(lace)
        for c in caps:
            attach(c)


def build_legs_and_pants(mats, col):
    for side in (-1, 1):
        lx = side * 0.108
        # Trouser leg extending deeply from hip straight into sneaker collar (zero gap!)
        leg, _ = create_curve_tube(
            f"PantLeg_{side}",
            [(lx * 0.94, 0.0, 0.50), (lx * 0.98, -0.003, 0.31), (lx, -0.004, 0.125)],
            radii=[1.12, 1.01, 0.95],
            bevel_depth=0.072,
            bevel_res=12,
            resolution=20,
            mat=mats["pants"],
            col=col,
            cap_ends=False,
        )
        # Rolled cuff resting right above padded sneaker collar
        bpy.ops.mesh.primitive_torus_add(
            major_radius=0.071, minor_radius=0.022, major_segments=36, minor_segments=16,
            location=(lx, -0.004, 0.158)
        )
        cuff = bpy.context.active_object
        cuff.name = f"PantCuff_{side}"
        set_smooth(cuff)
        cuff.data.materials.append(mats["pants"])
        link_to(cuff, col)

    # Boxier softly rounded pelvis matching trouser legs smoothly (no belly-balloon seam!)
    hip = create_squircle_mesh("PantsHip", 0.184, 0.132, 0.105, px=2.6, py=2.3, pz=2.3, segs=36, rings=20, col=col, mat=mats["pants"])
    hip.location = (0, 0.0, 0.498)


def build_sweater_and_shirt(mats, col):
    # Thin crisp cream shirt tail peeking neatly under ribbed sweater hem
    shirt_hem = create_squircle_mesh("ShirtHem", 0.212, 0.156, 0.056, px=2.5, py=2.3, pz=2.9, segs=36, rings=16, col=col, mat=mats["collar"])
    shirt_hem.location = (0, 0.0, 0.562)

    # Cozy barrel-pear purple knit sweater torso
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=34, radius=1.0, location=(0, 0, 0))
    torso = bpy.context.active_object
    torso.name = "SweaterTorso"
    for v in torso.data.vertices:
        x, y, z = v.co.x, v.co.y, v.co.z
        taper = 1.0 - 0.16 * max(0.0, z) - 0.06 * (z * z if z < 0 else 0.0)
        v.co.x = x * 0.232 * taper
        v.co.y = y * 0.172 * taper * (1.0 + 0.06 * math.exp(-((z + 0.12) ** 2) / 0.25))
        v.co.z = z * 0.210 + 0.752
    torso.data.update()
    set_smooth(torso)
    add_subsurf(torso, 1, 2)
    torso.data.materials.append(mats["sweater"])
    link_to(torso, col)

    # Seamless inner hem band + 36 prominent rounded knit ribs (zero donut bulge!)
    bpy.ops.mesh.primitive_torus_add(
        major_radius=0.176, minor_radius=0.026, major_segments=48, minor_segments=14,
        location=(0, 0.0, 0.610)
    )
    hem_core = bpy.context.active_object
    hem_core.name = "WaistRibCore"
    hem_core.scale = (1.14, 0.84, 1.05)
    set_smooth(hem_core)
    hem_core.data.materials.append(mats["sweater_rib"])
    link_to(hem_core, col)

    n_ribs = 38
    for i in range(n_ribs):
        a = (i / n_ribs) * math.pi * 2.0
        rx = math.cos(a) * 0.205
        ry = math.sin(a) * 0.155
        create_capsule_segment(
            f"WaistRib_{i}",
            (rx, ry, 0.582),
            (rx, ry, 0.640),
            0.0155,
            mats["sweater_rib"],
            col,
        )

    # Ribbed crewneck rim
    bpy.ops.mesh.primitive_torus_add(
        major_radius=0.102, minor_radius=0.020, major_segments=36, minor_segments=14,
        location=(0, -0.008, 0.906), rotation=(0.14, 0, 0)
    )
    neck_rib = bpy.context.active_object
    neck_rib.name = "SweaterNeckRib"
    neck_rib.scale = (1.12, 0.96, 1.0)
    set_smooth(neck_rib)
    neck_rib.data.materials.append(mats["sweater_rib"])
    link_to(neck_rib, col)

    # Crisp cream folded shirt collar triangles resting cleanly ABOVE the purple crewneck
    for side in (-1, 1):
        flap = create_squircle_mesh(
            f"ShirtCollar_{side}", 0.052, 0.036, 0.015, px=2.5, py=2.4, pz=2.6,
            segs=24, rings=12, col=col, mat=mats["collar"]
        )
        flap.location = (side * 0.050, -0.068, 0.938)
        flap.rotation_euler = (0.62, side * 0.26, side * -0.44)
    create_curve_tube(
        "ShirtCollarBack",
        [(-0.086, -0.036, 0.942), (-0.078, 0.052, 0.958), (0.0, 0.085, 0.962), (0.078, 0.052, 0.958), (0.086, -0.036, 0.942)],
        bevel_depth=0.014,
        mat=mats["collar"],
        col=col,
    )

    add_cylinder("Neck", (0, 0.0, 0.965), radius=0.068, depth=0.14, mat=mats["skin"], col=col, verts=32, bevel_width=0.004)


def build_hand(name_prefix, wrist_pos, rot_euler, side, mats, col, curled=True):
    """Cute plump clay hand with wrist stem entering cuff + palm + thumb + 4 rounded fingers."""
    parent = bpy.data.objects.new(name_prefix, None)
    parent.location = wrist_pos
    parent.rotation_euler = rot_euler
    col.objects.link(parent)

    def attach(o):
        o.parent = parent
        return o

    # Wrist stem plugging cleanly inside sleeve cuff (zero gap!)
    wrist = add_cylinder(f"{name_prefix}_Wrist", (0, 0, 0.018), 0.029, 0.068, mats["skin"], col, verts=22, bevel_width=0.002)
    attach(wrist)

    palm = create_squircle_mesh(f"{name_prefix}_Palm", 0.044, 0.027, 0.045, px=2.2, py=2.2, pz=2.1, segs=24, rings=14, col=col, mat=mats["skin"])
    palm.location = (0, 0, -0.024)
    attach(palm)

    # Rounded pill thumb
    t_parts = create_capsule_segment(f"{name_prefix}_Thumb", (-side * 0.030, -0.004, -0.018), (-side * 0.055, -0.014, -0.052), 0.014, mats["skin"], col)
    for o in t_parts:
        attach(o)

    # 4 cute plump soft rounded fingers with rounded tips
    finger_specs = [
        (-side * 0.027, 0.042),
        (-side * 0.009, 0.050),
        (side * 0.010, 0.047),
        (side * 0.027, 0.036),
    ]
    for i, (fx, flen) in enumerate(finger_specs):
        curl_y = -0.016 if curled else -0.004
        parts = create_capsule_segment(
            f"{name_prefix}_F{i}",
            (fx, 0.0, -0.048),
            (fx, curl_y, -0.048 - flen),
            0.0122,
            mats["skin"],
            col,
        )
        for o in parts:
            attach(o)
    return parent


def build_knit_cuff(prefix, center_pos, dir_vec, mats, col):
    rot = dir_vec.to_track_quat("Z", "Y").to_euler()
    rot_m = rot.to_matrix()
    # Solid inner cuff core so ribs hug wrist seamlessly
    bpy.ops.mesh.primitive_torus_add(
        major_radius=0.044, minor_radius=0.020, major_segments=32, minor_segments=14,
        location=center_pos, rotation=rot
    )
    core = bpy.context.active_object
    core.name = f"{prefix}_Core"
    set_smooth(core)
    core.data.materials.append(mats["sweater_rib"])
    link_to(core, col)

    for i in range(18):
        a = (i / 18) * math.pi * 2.0
        off = rot_m @ Vector((math.cos(a) * 0.049, math.sin(a) * 0.049, 0.0))
        add_sphere(f"{prefix}_Rib_{i}", center_pos + off, (0.0125, 0.0125, 0.028), mats["sweater_rib"], col, segs=12, rings=8, rot=rot)


def build_arms_and_hands(mats, col):
    # LEFT ARM (-X): tucked slightly deeper into torso for seamless cozy shoulder
    l_sh = Vector((-0.172, -0.005, 0.838))
    l_el = Vector((-0.260, -0.012, 0.718))
    l_wr = Vector((-0.288, -0.024, 0.598))
    create_capsule_segment("ArmL_Upper", l_sh, l_el, 0.062, mats["sweater"], col)
    create_capsule_segment("ArmL_Fore", l_el, l_wr, 0.056, mats["sweater"], col)
    build_knit_cuff("CuffL", l_wr + (l_el - l_wr).normalized() * 0.014, l_wr - l_el, mats, col)
    build_hand("Hand_L", l_wr + (l_wr - l_el).normalized() * 0.024, (0.14, 0.06, -0.18), -1, mats, col, curled=True)

    # RIGHT ARM (+X): seamless raised friendly wave with wrist aligned dead-center into cuff!
    r_sh = Vector((0.172, -0.005, 0.838))
    r_el = Vector((0.288, -0.042, 0.762))
    r_wr = Vector((0.368, -0.122, 0.888))
    create_capsule_segment("ArmR_Upper", r_sh, r_el, 0.062, mats["sweater"], col)
    create_capsule_segment("ArmR_Fore", r_el, r_wr, 0.056, mats["sweater"], col)
    r_dir = (r_wr - r_el).normalized()
    build_knit_cuff("CuffR", r_wr - r_dir * 0.014, r_dir, mats, col)
    r_hand_rot = (-r_dir).to_track_quat("Z", "Y").to_euler()
    # Add gentle front-facing twist so palm waves cleanly at camera
    r_hand_rot.rotate_axis("Z", 0.15)
    build_hand("Hand_R", r_wr + r_dir * 0.026, r_hand_rot, 1, mats, col, curled=False)


def build_head_and_face(mats, col):
    head_root = bpy.data.objects.new("HeadRoot", None)
    head_root.location = (0, 0, 1.215)
    head_root.rotation_euler = (0.02, -0.04, -0.05)
    col.objects.link(head_root)

    def attach(o):
        o.parent = head_root
        return o

    # Soft squircle clay head
    head = create_squircle_mesh(
        "HeadSquircle",
        rx=0.252, ry=0.222, rz=0.214,
        px=2.65, py=2.45, pz=2.35,
        cheek_bulge=0.07,
        segs=48, rings=36,
        col=col, mat=mats["skin"],
    )
    add_subsurf(head, 1, 2)
    attach(head)

    # C-shaped ears with soft recessed inner hollow
    for side in (-1, 1):
        ear = create_squircle_mesh(f"Ear_{side}", 0.045, 0.040, 0.062, px=2.0, py=2.0, pz=2.0, segs=22, rings=16, col=col, mat=mats["skin"])
        ear.location = (side * 0.255, 0.012, -0.022)
        ear.rotation_euler = (0, side * -0.18, side * 0.14)
        attach(ear)
        ear_in = add_sphere(f"EarInner_{side}", (side * 0.264, -0.017, -0.022), (0.018, 0.012, 0.032), mats["nose"], col, segs=14, rings=10)
        attach(ear_in)

    # Molded Hair Cap seamlessly hugging cranium
    hair_cap = create_squircle_mesh(
        "HairCap", rx=0.266, ry=0.236, rz=0.205, px=2.5, py=2.4, pz=2.2, segs=44, rings=28, col=col, mat=mats["hair"]
    )
    hair_cap.location = (0, 0.038, 0.068)
    hair_cap.rotation_euler = (0.16, 0, 0)
    attach(hair_cap)

    # Smooth side hair blocks tucked snugly down to ear tops
    for side in (-1, 1):
        side_h = create_squircle_mesh(f"HairSide_{side}", 0.062, 0.145, 0.132, px=2.2, py=2.2, pz=2.2, segs=24, rings=18, col=col, mat=mats["hair"])
        side_h.location = (side * 0.222, 0.066, 0.036)
        attach(side_h)

    # Sleek tapered organic layered bangs (tucked cleanly into hair cap, ZERO chopped hotdog ends!)
    b1, c1 = create_curve_tube(
        "HairBang_Main",
        [
            (-0.225, -0.045, 0.132),
            (-0.155, -0.165, 0.162),
            (-0.040, -0.205, 0.175),
            (0.085, -0.188, 0.184),
            (0.205, -0.095, 0.152),
        ],
        radii=[0.22, 0.92, 1.18, 1.12, 0.30],
        bevel_depth=0.056,
        bevel_res=12,
        resolution=32,
        mat=mats["hair"],
        col=col,
    )
    attach(b1)
    for c in c1:
        attach(c)

    b2, c2 = create_curve_tube(
        "HairBang_Top",
        [
            (-0.185, -0.018, 0.188),
            (-0.090, -0.125, 0.224),
            (0.035, -0.145, 0.236),
            (0.145, -0.092, 0.212),
            (0.210, -0.005, 0.172),
        ],
        radii=[0.22, 0.88, 1.08, 0.86, 0.24],
        bevel_depth=0.050,
        bevel_res=12,
        resolution=28,
        mat=mats["hair"],
        col=col,
    )
    attach(b2)
    for c in c2:
        attach(c)

    b3, c3 = create_curve_tube(
        "HairBang_RightFlank",
        [(0.065, -0.165, 0.158), (0.165, -0.135, 0.142), (0.225, -0.055, 0.098)],
        radii=[0.55, 0.82, 0.22],
        bevel_depth=0.036,
        bevel_res=10,
        mat=mats["hair"],
        col=col,
    )
    attach(b3)
    for c in c3:
        attach(c)

    # Iconic smooth continuous tapering Question-Mark ("?") Hair Curl!
    q_pts = [
        (0.015, 0.008, 0.232),
        (-0.004, -0.004, 0.285),
        (-0.018, -0.008, 0.336),
        (-0.030, -0.005, 0.388),
        (0.014, -0.002, 0.432),
        (0.072, 0.002, 0.415),
        (0.082, 0.006, 0.365),
        (0.056, 0.008, 0.334),
    ]
    q_radii = [1.32, 1.15, 1.04, 0.96, 0.95, 0.92, 0.86, 0.62]
    tuft, q_caps = create_curve_tube(
        "HairTuft_QuestionMark", q_pts, radii=q_radii, bevel_depth=0.0175, bevel_res=12, resolution=36, mat=mats["hair"], col=col
    )
    attach(tuft)
    for c in q_caps:
        attach(c)

    # Subtle soft warm blush
    for side in (-1, 1):
        bl = add_sphere(f"Blush_{side}", (side * 0.130, -0.206, -0.064), (0.044, 0.012, 0.022), mats["blush"], col, segs=18, rings=12)
        bl.rotation_euler = (0, 0, side * 0.30)
        attach(bl)

    # Cute warm button nose
    nose = add_sphere("Nose", (0, -0.236, -0.024), (0.034, 0.028, 0.026), mats["nose"], col, segs=26, rings=18)
    attach(nose)

    # Glossy expressive eyes
    for side in (-1, 1):
        ex, ey, ez = side * 0.086, -0.204, 0.018
        attach(add_sphere(f"EyeSclera_{side}", (ex, ey, ez), (0.044, 0.028, 0.046), mats["sclera"], col, segs=28, rings=22))
        attach(add_sphere(f"EyeIris_{side}", (ex - 0.002, ey - 0.016, ez + 0.002), (0.030, 0.019, 0.032), mats["iris"], col, segs=26, rings=20))
        attach(add_sphere(f"EyePupil_{side}", (ex - 0.003, ey - 0.024, ez + 0.003), (0.021, 0.013, 0.023), mats["pupil"], col, segs=22, rings=16))

    # Smooth rounded pill clay eyebrows (zero flat clipped ends!)
    b_l, bl_caps = create_curve_tube(
        "Brow_L",
        [(-0.128, -0.214, 0.098), (-0.088, -0.224, 0.114), (-0.048, -0.218, 0.106)],
        radii=[0.90, 1.12, 0.90],
        bevel_depth=0.014,
        bevel_res=10,
        mat=mats["brows"],
        col=col,
    )
    b_r, br_caps = create_curve_tube(
        "Brow_R",
        [(0.048, -0.218, 0.095), (0.088, -0.224, 0.106), (0.128, -0.214, 0.093)],
        radii=[0.90, 1.12, 0.90],
        bevel_depth=0.014,
        bevel_res=10,
        mat=mats["brows"],
        col=col,
    )
    for o in [b_l, b_r, *bl_caps, *br_caps]:
        attach(o)

    # Gentle warm smile with smooth rounded tips
    smile, sm_caps = create_curve_tube(
        "Smile",
        [(-0.044, -0.216, -0.072), (-0.019, -0.224, -0.087), (0.0, -0.226, -0.090), (0.019, -0.224, -0.087), (0.044, -0.216, -0.072)],
        radii=[0.65, 1.0, 1.06, 1.0, 0.65],
        bevel_depth=0.0062,
        bevel_res=10,
        mat=mats["mouth_line"],
        col=col,
    )
    for o in [smile, *sm_caps]:
        attach(o)

    # Signature Round Satin Gold Glasses + Real Thin-Wall Lenses (no shadow blocking eyes!)
    gy, gz = -0.246, 0.016
    for side in (-1, 1):
        gx = side * 0.088
        bpy.ops.mesh.primitive_torus_add(
            major_radius=0.068, minor_radius=0.0068, major_segments=48, minor_segments=16,
            location=(gx, gy, gz), rotation=(math.pi / 2, 0, side * -0.07)
        )
        rim = bpy.context.active_object
        rim.name = f"GlassesRim_{side}"
        rim.scale = (1.04, 0.96, 1.0)
        set_smooth(rim)
        rim.data.materials.append(mats["gold"])
        link_to(rim, col)
        attach(rim)

        bpy.ops.mesh.primitive_cylinder_add(
            vertices=40, radius=0.064, depth=0.002,
            location=(gx, gy + 0.001, gz), rotation=(math.pi / 2, 0, side * -0.07)
        )
        lns = bpy.context.active_object
        lns.name = f"GlassesLens_{side}"
        lns.scale = (1.04, 0.96, 1.0)
        lns.visible_shadow = False
        set_smooth(lns)
        lns.data.materials.append(mats["lens"])
        link_to(lns, col)
        attach(lns)

        temple, t_caps = create_curve_tube(
            f"GlassesTemple_{side}",
            [
                (gx + side * 0.072, gy + 0.008, gz + 0.006),
                (side * 0.238, -0.14, gz + 0.014),
                (side * 0.256, -0.01, gz + 0.018),
                (side * 0.254, 0.065, gz - 0.010),
            ],
            bevel_depth=0.0052,
            mat=mats["gold"],
            col=col,
        )
        for o in [temple, *t_caps]:
            attach(o)

    bridge, brg_caps = create_curve_tube(
        "GlassesBridge",
        [(-0.022, gy - 0.002, gz + 0.012), (0.0, gy - 0.008, gz + 0.022), (0.022, gy - 0.002, gz + 0.012)],
        bevel_depth=0.0058,
        mat=mats["gold"],
        col=col,
    )
    for o in [bridge, *brg_caps]:
        attach(o)


def build_studio_backdrop_and_lights(mats, col):
    sweep_pts = [
        (0.0, -4.5, 0.0),
        (0.0, 1.4, 0.0),
        (0.0, 2.2, 0.16),
        (0.0, 2.8, 0.72),
        (0.0, 3.05, 1.55),
        (0.0, 3.1, 4.5),
    ]
    verts, faces = [], []
    half_w = 5.5
    for i, (_, y, z) in enumerate(sweep_pts):
        verts.append((-half_w, y, z))
        verts.append((half_w, y, z))
        if i > 0:
            a = (i - 1) * 2
            faces.append((a, a + 1, a + 3, a + 2))
    mesh = bpy.data.meshes.new("StudioSweepMesh")
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    sweep = bpy.data.objects.new("StudioSweep", mesh)
    set_smooth(sweep)
    add_subsurf(sweep, 2, 2)
    sweep.data.materials.append(mats["backdrop"])
    col.objects.link(sweep)

    def add_area_light(name, loc, target, energy, color_hex, size_x, size_y):
        ld = bpy.data.lights.new(name, type="AREA")
        ld.shape = "RECTANGLE"
        ld.size = size_x
        ld.size_y = size_y
        ld.energy = energy
        ld.color = hex_to_rgba(color_hex)[:3]
        obj = bpy.data.objects.new(name, ld)
        obj.location = loc
        obj.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
        col.objects.link(obj)

    add_area_light("KeyLight", (-2.15, -2.55, 2.55), (0.0, 0.0, 1.05), 185.0, "#fff0d8", 1.75, 1.95)
    add_area_light("FillLight", (2.65, -2.15, 1.85), (0.0, 0.0, 0.95), 52.0, "#dce9ff", 2.6, 2.2)
    add_area_light("RimWarm", (1.25, 1.85, 2.35), (0.0, 0.0, 1.15), 175.0, "#fff6e5", 1.4, 1.4)
    add_area_light("RimLavender", (-1.85, 1.65, 1.65), (0.0, 0.0, 0.95), 68.0, "#c8b6ff", 1.2, 1.6)

    world = bpy.data.worlds.new("StudioWorld")
    bpy.context.scene.world = world
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs["Color"].default_value = hex_to_rgba("#ebe1cf")
        bg.inputs["Strength"].default_value = 0.22


def add_camera(name, loc, target, lens_mm, fstop, col):
    cd = bpy.data.cameras.new(name)
    cd.lens = lens_mm
    cd.dof.use_dof = True
    cd.dof.focus_distance = (Vector(target) - Vector(loc)).length
    cd.dof.aperture_fstop = fstop
    cam = bpy.data.objects.new(name, cd)
    cam.location = loc
    cam.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    col.objects.link(cam)
    return cam


def configure_cycles(scene, res_x, res_y, samples=48):
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.025 if not IS_DRAFT else 0.04
    scene.cycles.use_denoising = True
    scene.cycles.denoiser = "OPENIMAGEDENOISE"
    scene.cycles.denoising_input_passes = "RGB_ALBEDO_NORMAL"
    scene.cycles.max_bounces = 5 if not IS_DRAFT else 4
    scene.cycles.diffuse_bounces = 3 if not IS_DRAFT else 2
    scene.cycles.glossy_bounces = 3 if not IS_DRAFT else 2
    scene.cycles.transmission_bounces = 4 if not IS_DRAFT else 2
    scene.cycles.transparent_max_bounces = 4

    scene.render.resolution_x = res_x
    scene.render.resolution_y = res_y
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    scene.render.threads_mode = "AUTO"
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.exposure = -0.22


def main():
    clear_scene()
    scene = bpy.context.scene

    col_char = get_or_create_collection("Ijal_Character")
    col_studio = get_or_create_collection("Studio_Stage")
    col_cam = get_or_create_collection("Cameras")

    mats = make_materials()
    build_shoe(-1, mats, col_char)
    build_shoe(1, mats, col_char)
    build_legs_and_pants(mats, col_char)
    build_sweater_and_shirt(mats, col_char)
    build_arms_and_hands(mats, col_char)
    build_head_and_face(mats, col_char)
    build_studio_backdrop_and_lights(mats, col_studio)

    cam_hero = add_camera("Cam_Hero_9x16", (-0.82, -3.55, 1.04), (0.04, 0.0, 0.80), lens_mm=56.0, fstop=5.0, col=col_cam)
    # Slightly pulled back so the ENTIRE ? hair curl + shoulders fit nicely inside 1:1 close-up!
    cam_cu = add_camera("Cam_Closeup_1x1", (-0.38, -1.96, 1.24), (0.01, -0.02, 1.21), lens_mm=62.0, fstop=4.2, col=col_cam)

    scene.camera = cam_hero
    hero_w, hero_h, hero_spp = (720, 1280, 28) if IS_DRAFT else (1080, 1920, 48)
    cu_w, cu_h, cu_spp = (720, 720, 32) if IS_DRAFT else (1080, 1080, 56)

    configure_cycles(scene, hero_w, hero_h, samples=hero_spp)
    blend_path = os.path.join(OUT_DIR, "ijal_blender_sample.blend")
    bpy.ops.wm.save_as_mainfile(filepath=blend_path)
    print("Saved blend:", blend_path, flush=True)

    t0 = time.time()
    hero_path = os.path.join(OUT_DIR, "ijal_blender_hero_9x16.png")
    scene.render.filepath = hero_path
    bpy.ops.render.render(write_still=True)
    print(f"HERO DONE in {time.time() - t0:.1f}s -> {hero_path}", flush=True)

    t1 = time.time()
    scene.camera = cam_cu
    configure_cycles(scene, cu_w, cu_h, samples=cu_spp)
    cu_path = os.path.join(OUT_DIR, "ijal_blender_closeup_1x1.png")
    scene.render.filepath = cu_path
    bpy.ops.render.render(write_still=True)
    print(f"CLOSEUP DONE in {time.time() - t1:.1f}s -> {cu_path}", flush=True)


if __name__ == "__main__":
    main()
