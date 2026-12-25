"""
Export branding/blender-samples/ijal_blender_sample.blend -> public/shared/models/ijal_blender_v1.glb
Bakes seamless knit wool albedo + normal textures via pure Blender bpy.data.images (no external deps),
converts curves & modifiers to clean meshes, fixes glass lens alpha for Three.js compatibility,
and exports a self-contained GLB ready for Remotion + @remotion/three GLTFLoader.
"""

import math
import os
import bpy

BLEND_IN = "/home/hotds-eric/Documents/Projects/kokbisa-gini-studio/branding/blender-samples/ijal_blender_sample.blend"
OUT_DIR = "/home/hotds-eric/Documents/Projects/kokbisa-gini-studio/public/shared/models"
os.makedirs(OUT_DIR, exist_ok=True)
GLB_OUT = os.path.join(OUT_DIR, "ijal_blender_v1.glb")
TEX_DIR = "/home/hotds-eric/.gemini/antigravity/brain/cc1fc5a6-c5bb-4d9b-83a6-5ade566663b8/scratch"
os.makedirs(TEX_DIR, exist_ok=True)


def make_tileable_knit_textures(base_rgb, dark_rgb, prefix, size=256):
    """Create seamless knit stitch albedo + tangent normal PNG textures via bpy.data.images."""
    heights = [0.0] * (size * size)
    for y in range(size):
        v = y / size
        for x in range(size):
            u = x / size
            # Tileable interlocking knit rib + stitch loops (16 cols x 20 rows)
            cols = u * 16.0 * math.pi * 2.0
            rows = v * 20.0 * math.pi * 2.0
            rib = 0.5 + 0.5 * math.sin(cols)
            row = 0.5 + 0.5 * math.sin(rows + 0.6 * math.sin(cols * 0.5))
            # Soft woven V-stitch illusion
            h = 0.55 * rib + 0.45 * row
            heights[y * size + x] = h

    albedo_path = os.path.join(TEX_DIR, f"{prefix}_albedo.png")
    normal_path = os.path.join(TEX_DIR, f"{prefix}_normal.png")

    img_a = bpy.data.images.new(f"{prefix}_albedo", width=size, height=size, alpha=False)
    pix_a = [0.0] * (size * size * 4)
    img_n = bpy.data.images.new(f"{prefix}_normal", width=size, height=size, alpha=False)
    img_n.colorspace_settings.name = "Non-Color"
    pix_n = [0.0] * (size * size * 4)

    strength = 2.6
    for y in range(size):
        ym = (y - 1) % size
        yp = (y + 1) % size
        for x in range(size):
            xm = (x - 1) % size
            xp = (x + 1) % size
            i = y * size + x
            h = heights[i]
            # Albedo in sRGB-ish visual tone (stored directly for image texture)
            p = i * 4
            pix_a[p] = dark_rgb[0] + (base_rgb[0] - dark_rgb[0]) * h
            pix_a[p + 1] = dark_rgb[1] + (base_rgb[1] - dark_rgb[1]) * h
            pix_a[p + 2] = dark_rgb[2] + (base_rgb[2] - dark_rgb[2]) * h
            pix_a[p + 3] = 1.0

            # Tangent-space normal map
            dx = (heights[y * size + xp] - heights[y * size + xm]) * strength
            dy = (heights[yp * size + x] - heights[ym * size + x]) * strength
            nx, ny, nz = -dx, -dy, 1.0
            inv = 1.0 / math.sqrt(nx * nx + ny * ny + nz * nz)
            pix_n[p] = (nx * inv) * 0.5 + 0.5
            pix_n[p + 1] = (ny * inv) * 0.5 + 0.5
            pix_n[p + 2] = (nz * inv) * 0.5 + 0.5
            pix_n[p + 3] = 1.0

    img_a.pixels.foreach_set(pix_a)
    img_a.filepath_raw = albedo_path
    img_a.file_format = "PNG"
    img_a.save()

    img_n.pixels.foreach_set(pix_n)
    img_n.filepath_raw = normal_path
    img_n.file_format = "PNG"
    img_n.save()

    # Reload cleanly from disk so glTF exporter packs them properly
    loaded_a = bpy.data.images.load(albedo_path)
    loaded_a.colorspace_settings.name = "sRGB"
    loaded_n = bpy.data.images.load(normal_path)
    loaded_n.colorspace_settings.name = "Non-Color"
    return loaded_a, loaded_n


def replace_sweater_material(mat_name, base_rgb, dark_rgb, prefix):
    mat = bpy.data.materials.get(mat_name)
    if not mat:
        return
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Roughness"].default_value = 0.86
    bsdf.inputs["Metallic"].default_value = 0.0
    if "Sheen Weight" in bsdf.inputs:
        bsdf.inputs["Sheen Weight"].default_value = 0.62
        bsdf.inputs["Sheen Roughness"].default_value = 0.45
    if "Specular IOR Level" in bsdf.inputs:
        bsdf.inputs["Specular IOR Level"].default_value = 0.25

    img_a, img_n = make_tileable_knit_textures(base_rgb, dark_rgb, prefix)
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (2.8, 2.8, 2.8)
    nt.links.new(tc.outputs["UV"], mp.inputs["Vector"])

    tex_a = nt.nodes.new("ShaderNodeTexImage")
    tex_a.image = img_a
    nt.links.new(mp.outputs["Vector"], tex_a.inputs["Vector"])
    nt.links.new(tex_a.outputs["Color"], bsdf.inputs["Base Color"])

    tex_n = nt.nodes.new("ShaderNodeTexImage")
    tex_n.image = img_n
    nt.links.new(mp.outputs["Vector"], tex_n.inputs["Vector"])

    nmap = nt.nodes.new("ShaderNodeNormalMap")
    nmap.inputs["Strength"].default_value = 0.9
    nt.links.new(tex_n.outputs["Color"], nmap.inputs["Color"])
    nt.links.new(nmap.outputs["Normal"], bsdf.inputs["Normal"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])


def clean_procedural_normal(mat_name):
    """Strip unsupported procedural noise bumps so glTF exports spotless PBR color/roughness."""
    mat = bpy.data.materials.get(mat_name)
    if not mat or not mat.node_tree:
        return
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf and bsdf.inputs["Normal"].is_linked:
        for link in list(bsdf.inputs["Normal"].links):
            mat.node_tree.links.remove(link)


def fix_glass_lens():
    mat = bpy.data.materials.get("Ijal_GlassesLens")
    if not mat or not mat.node_tree:
        return
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = (0.85, 0.94, 1.0, 1.0)
        bsdf.inputs["Roughness"].default_value = 0.06
        bsdf.inputs["Metallic"].default_value = 0.0
        bsdf.inputs["Alpha"].default_value = 0.14
        if "Transmission Weight" in bsdf.inputs:
            bsdf.inputs["Transmission Weight"].default_value = 0.0
        if "Coat Weight" in bsdf.inputs:
            bsdf.inputs["Coat Weight"].default_value = 1.0
            bsdf.inputs["Coat Roughness"].default_value = 0.04


def fix_blush():
    mat = bpy.data.materials.get("Ijal_Blush")
    if not mat or not mat.node_tree:
        return
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Alpha"].default_value = 0.22


def main():
    bpy.ops.wm.open_mainfile(filepath=BLEND_IN)

    # Keep ONLY Ijal_Character collection objects
    char_col = bpy.data.collections.get("Ijal_Character")
    keep = set(char_col.all_objects) if char_col else set()
    for obj in list(bpy.data.objects):
        if obj not in keep:
            bpy.data.objects.remove(obj, do_unlink=True)

    # Replace procedural sweater shaders with glTF-native Image Texture Albedo + Normal Map
    replace_sweater_material("Ijal_Sweater", (0.50, 0.39, 0.76), (0.35, 0.24, 0.60), "knit_body")
    replace_sweater_material("Ijal_SweaterRib", (0.55, 0.43, 0.80), (0.38, 0.27, 0.64), "knit_rib")

    # Strip unsupported procedural bumps on skin/hair/pants/etc. (keep clean PBR values!)
    for mname in ["Ijal_Skin", "Ijal_Nose", "Ijal_Hair", "Ijal_Collar", "Ijal_Pants", "Ijal_ShoeAmber"]:
        clean_procedural_normal(mname)
    fix_glass_lens()
    fix_blush()

    # Convert curves to meshes cleanly & apply modifiers
    bpy.ops.object.select_all(action="DESELECT")
    curve_objs = [o for o in keep if o.type == "CURVE"]
    for o in curve_objs:
        o.select_set(True)
    if curve_objs:
        bpy.context.view_layer.objects.active = curve_objs[0]
        bpy.ops.object.convert(target="MESH")

    # Refresh mesh list & apply Subsurf cleanly at level=1 (smooth yet fast for WebGL/Three.js!)
    mesh_objs = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    for o in mesh_objs:
        for m in list(o.modifiers):
            if m.type == "SUBSURF":
                m.levels = 1
                m.render_levels = 1
        bpy.ops.object.select_all(action="DESELECT")
        o.select_set(True)
        bpy.context.view_layer.objects.active = o
        for m in list(o.modifiers):
            try:
                bpy.ops.object.modifier_apply(modifier=m.name)
            except Exception as e:
                print("Warn apply mod:", o.name, m.name, e)

    # Smart UV unwrap all sweater parts so knit wool textures map crisply across torso & sleeves!
    sweater_objs = [
        o for o in mesh_objs
        if o.data.materials and any(m and m.name in ("Ijal_Sweater", "Ijal_SweaterRib") for m in o.data.materials)
    ]
    bpy.ops.object.select_all(action="DESELECT")
    for o in sweater_objs:
        o.select_set(True)
    if sweater_objs:
        bpy.context.view_layer.objects.active = sweater_objs[0]
        bpy.ops.object.mode_set(mode="EDIT")
        bpy.ops.mesh.select_all(action="SELECT")
        bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=0.02)
        bpy.ops.object.mode_set(mode="OBJECT")

    # Count total triangles
    total_tris = 0
    for o in mesh_objs:
        o.data.calc_loop_triangles()
        total_tris += len(o.data.loop_triangles)
    print(f"Prepared {len(mesh_objs)} meshes, {total_tris:,} triangles", flush=True)

    # Export self-contained GLB (+Y up, embedded PNG textures!)
    bpy.ops.object.select_all(action="DESELECT")
    for o in bpy.context.scene.objects:
        if o.type in ("MESH", "EMPTY"):
            o.select_set(True)

    bpy.ops.export_scene.gltf(
        filepath=GLB_OUT,
        export_format="GLB",
        use_selection=True,
        export_yup=True,
        export_apply=True,
        export_texcoords=True,
        export_normals=True,
        export_materials="EXPORT",
        export_image_format="AUTO",
    )
    size_mb = os.path.getsize(GLB_OUT) / (1024 * 1024)
    print(f"Exported GLB: {GLB_OUT} ({size_mb:.2f} MB)", flush=True)


if __name__ == "__main__":
    main()
