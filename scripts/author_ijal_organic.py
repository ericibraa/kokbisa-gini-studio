"""Blender 5.3: blender -b -t 2 --factory-startup -P scripts/author_ijal_organic.py

Use -- --sari or -- --mira for the cardigan and blouse.
Use -- --dimas for the teal overshirt, -- --raka for Raka’s shirt and chinos. Use -- --lole for Lole's open flannel and jeans. All dimensions below are in Ijal's
Y-up rig space. No external textures, animation tracks or baked lighting.
"""
from math import cos, sin, pi, tau, exp
from pathlib import Path

import bmesh
import bpy
import sys

OUTPUT = Path(__file__).resolve().parents[1] / "public/shared/ijal/organic-v1.glb"
args = sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else []
lole, raka, dimas = (flag in args for flag in ("--lole", "--raka", "--dimas"))
sari, mira = "--sari" in args, "--mira" in args
duo = sari or mira
if sum((lole, raka, dimas, sari, mira)) > 1:
    raise ValueError("Choose one character per export")
premium = "--premium" in args or lole or raka or dimas or duo
character = "Dimas" if dimas else "Raka" if raka else "Lole" if lole else "Ijal"
if duo:
    character = "Sari" if sari else "Mira"
shoulder = {"Sari": .220, "Mira": .220, "Dimas": .218, "Raka": .220, "Lole": .224, "Ijal": .212}[character]
if duo:
    OUTPUT = OUTPUT.parents[1] / "female" / ("cardigan-v1.glb" if sari else "blouse-v1.glb")
elif dimas:
    OUTPUT = OUTPUT.parents[1] / "dimas/overshirt-v1.glb"
elif raka:
    OUTPUT = OUTPUT.parents[1] / "raka/shirt-v1.glb"
elif lole:
    OUTPUT = OUTPUT.parents[1] / "lole/flannel-v1.glb"
elif premium:
    OUTPUT = OUTPUT.with_name("premium-v2.glb")
SPREAD = 0.60
bpy.ops.wm.read_factory_settings(use_empty=True)


def xyz(x, y, z):
    return x, -z, y


arm = bpy.data.armatures.new(character)
rig = bpy.data.objects.new(character, arm)
bpy.context.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig
bpy.ops.object.mode_set(mode="EDIT")


def joint(name, x, y, parent=None):
    # Uniform rest axes so the runtime can drive the joints in XYZ order.
    bone = arm.edit_bones.new(name)
    bone.head = xyz(x, y, 0)
    bone.tail = xyz(x, y + 0.06, 0)
    bone.align_roll((0, -1, 0))
    if parent:
        bone.parent = arm.edit_bones[parent]


joint("Top", 0, 0.52)
joint("Hip", 0, 0.49)
for side, suffix in [(-1, "L"), (1, "R")]:
    joint("Upper" + suffix, side * shoulder, 0.942, "Top")
    for part in ["Elbow", "Fore"]:
        joint(part + suffix, side * (shoulder + 0.18 * sin(SPREAD)),
              0.942 - 0.18 * cos(SPREAD), "Upper" + suffix)
    joint("Thigh" + suffix, side * 0.108, 0.49, "Hip")
    for part in ["Knee", "Shin"]:
        joint(part + suffix, side * 0.108, 0.24, "Thigh" + suffix)
    joint("Ankle" + suffix, side * 0.108, 0.145, "Shin" + suffix)
bpy.ops.object.mode_set(mode="OBJECT")


class Garment:
    def __init__(self):
        self.skin = []
        self.points, self.weights, self.faces, self.uv = [], [], [], []

    def point(self, x, y, z, weights):
        self.points.append(xyz(x, y, z))
        self.weights.append(weights)
        return len(self.points) - 1

    def loft(self, a, b, v0=0, v1=0, skip=(), skin=False):
        assert len(a) == len(b)
        n = len(a)
        for i in range(n):
            if i in skip:
                continue
            j = (i + 1) % n
            if skin:
                self.skin.append(len(self.faces))
            self.faces.append((a[i], a[j], b[j], b[i]))
            u0, u1 = i/n, (i+1)/n
            if lole and n == 40:
                # Three repeats around the body. Put the seam at the opening.
                u0, u1 = ((i-10)%40)*3/n, (((i-10)%40)+1)*3/n
            self.uv.extend([(u0, v0), (u1, v0), (u1, v1), (u0, v1)])

    def finish(self, name, color):
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata(self.points, [], self.faces)
        if name == "Sweater":
            uv = mesh.uv_layers.new()
            for loop, coord in zip(uv.data, self.uv):
                loop.uv = coord
        obj = bpy.data.objects.new(name, mesh)
        bpy.context.collection.objects.link(obj)
        for bone in arm.bones:
            group = obj.vertex_groups.new(name=bone.name)
            for i, weights in enumerate(self.weights):
                if weights.get(bone.name, 0) > 0:
                    group.add([i], weights[bone.name], "REPLACE")
        if self.skin:
            for idx in self.skin:
                mesh.polygons[idx].material_index = 1
        bm = bmesh.new()
        bm.from_mesh(mesh)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
        bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
        assert all(e.is_boundary or e.is_manifold for e in bm.edges)
        bm.to_mesh(mesh)
        bm.free()
        for poly in mesh.polygons:
            poly.use_smooth = True
        mat = bpy.data.materials.new(name)
        mat.diffuse_color = (*color, 1)
        mat.roughness = 0.87
        mesh.materials.append(mat)
        if self.skin:
            mat.name = "Flannel"
            skin_mat = bpy.data.materials.new("Forearms")
            skin_mat.diffuse_color = (.604, .279, .117, 1)
            mesh.materials.append(skin_mat)
        bpy.context.view_layer.objects.active = obj
        smooth = obj.modifiers.new("Clay", "SUBSURF")
        smooth.levels = 1
        smooth.uv_smooth = 'PRESERVE_BOUNDARIES'
        bpy.ops.object.modifier_apply(modifier=smooth.name)
        if duo and name == "Sweater":
            # Drape the continuous front panel over the bust before creating
            # the seated key. The looser blouse bridges more across the centre.
            for vertex in mesh.vertices:
                x, depth, height = vertex.co
                y = height - .52
                if depth >= 0 or abs(x) >= .20 or not .09 < y < .49:
                    continue
                front = min(1, -depth/.12)
                side = min(1, (.20-abs(x))/.102)
                envelope = front**2*(3-2*front) * side**2*(3-2*side)
                centre = exp(-(x/.062)**2)
                bridge = 1 - (.27 if sari else .20)*centre
                peak = .306 if sari else .296
                t = (y - peak) / (.184 if y > peak else .196)
                fullness = max(0, 1-t*t)**3
                vertex.co.y -= (.068 if sari else .061)*bridge*fullness*envelope
            # Roll the front hem up onto the lap. Leave sleeves, back and
            # collar untouched, even when a forearm shares the same height.
            obj.shape_key_add(name="Basis")
            lap = obj.shape_key_add(name="SeatedHem")
            for point in lap.data:
                x, depth, height = point.co
                front = min(1, max(0, (.018-depth)/.12))
                if abs(x) < .24 and front > 0:
                    point.co.z += .49*max(0, .76-height)*front**2*(3-2*front)
        obj.parent = rig
        obj.modifiers.new("Skin", "ARMATURE").object = rig
        print(name, len(mesh.vertices), "vertices", len(mesh.polygons), "quads")


# Two six-by-six openings become sleeve sockets. The cuff and neck openings
# terminate inside the existing knit trims. No spherical caps at the shoulders.
s = Garment()
profile = [(0.070, .208), (.092, .213), (.125, .216), (.175, .219),
           (.24, .220), (.303, .215), (.339, .211), (.363, .209),
           (.39, .204), (.416, .198), (.44, .188), (.464, .168),
           (.485, .141), (.505, .110), (.517, .084)]
if dimas:
    # Straight untucked hem, fuller chest and shoulder yoke.
    profile[:8] = [(-.037,.201),(-.027,.211),(.006,.208),(.11,.213),
                   (.22,.216),(.29,.221),(.33,.223),(.365,.219)]
if duo:
    # A turned hem over the waistband. Preserve the centre depth under the
    # cardigan placket and the blouse pocket while shaping the side seams.
    profile[:5] = [(-.024,.196),(-.012,.205),(.014,.201),(.071,.201),(.215,.207)]
if raka:
    # Narrow waist with a shallow roll tucked into the chinos.
    profile[:5] = [(-.018,.188),(-.002,.193),(.027,.204),(.065,.203),(.23,.206)]
if lole:
    profile[:4] = [(-.009, .201), (.003, .217), (.046, .222), (.159, .224)]
rings = []
holes = {(center + i) % 40 for center in [0, 20] for i in range(-3, 3)}
for k, (y, radius) in enumerate(profile):
    if premium:
        # Soft roll over the waistband, shallow tension folds on either side.
        radius += [.001, .009, .014, .006, .003, .002, .002, .003,
                   .006, .009, .010, .009, .006, 0, 0][k]
    ring = []
    for i in range(40):
        x, z = 1.04*radius*cos(tau*i/40), .79*radius*sin(tau*i/40)
        if duo:
            a = tau*i/40
            side = cos(a)**2
            x *= 1 - side*(.069 if sari else .052)*sin(pi*y/.52)**2
            if y < .23:
                ripple = cos(7*a+.8*sin(3*a)+5*y)
                z += .009*side*ripple*(1-y/.23)
                y_offset = (.006 if sari else .012)*side*cos(2*a)*(1-y/.23)
            else:
                y_offset = 0
            if sari:
                z -= .022*max(0,1-abs(i-10)/3)*max(0,(y-.36)/.16)
        if dimas:
            # Sink the front under the V-neck insert.
            z -= max(0, 1-abs(i-10)/3) * max(0, y-.36)*.29
        if lole:
            # Roll the open edges back behind the gray tee. Keep the
            # placket width independent of the radius at the collar.
            if i in (8, 12):
                x = (-1 if i == 12 else 1)*(.082 - .016*sin(pi*y/.52))
                z += .015
            if i in (9, 11):
                x = -.068 if i == 11 else .068
                z -= .023
        # Blend the socket into the deltoid before the sleeve loops start.
        weights = {"Top": 1}
        if duo and 6 <= k <= 12:
            w = .18*max(0, 1-abs(sin(a))/.65)
            weights = {"Top": 1-w, "Upper"+("L" if x<0 else "R"): w}
        ring.append(s.point(x, .52+y+(y_offset if duo else 0), z, weights))
    if rings:
        s.loft(rings[-1], ring, (profile[k-1][0]-.088)/.427, (y-.088)/.427,
               (holes if 7 <= k <= 12 else set()) | ({9, 10} if lole else set()))
    rings.append(ring)

if duo:
    # Turn the lower edge under so the seated shape has a finished underside.
    inner = [s.point(.152*cos(tau*i/40), .505, .092*sin(tau*i/40),
                     {"Top": 1}) for i in range(40)]
    s.loft(inner, rings[0], -.28, -.262)

for side, suffix in [(-1, "L"), (1, "R")]:
    def socket(j, k):
        return rings[k][((0 if side == 1 else 20) + j*side) % 40]

    prev = ([socket(i, 12) for i in range(3)] +
            [socket(3, k) for k in range(12, 6, -1)] +
            [socket(i, 6) for i in range(3, -3, -1)] +
            [socket(-3, k) for k in range(6, 12)] +
            [socket(i, 12) for i in range(-3, 0)])
    # Half-angle helper keeps the elbow round when the hand reaches the mug.
    last = 0
    for dist, radius, upper, bend, fore in [
        (.014, .071, .40, 0, 0), (.048, .068, .80, 0, 0),
        (.085, .064, 1, 0, 0), (.122, .060, .94, .06, 0),
        (.147, .060, .64, .36, 0), (.165, .061, .30, .70, 0),
        (.180, .061, 0, 1, 0), (.195, .061, 0, .70, .30),
        (.213, .060, 0, .36, .64), (.244, .058, 0, .04, .96),
        (.288, .055, 0, 0, 1), (.314, .056, 0, 0, 1),
        (.329, .054, 0, 0, 1), (.347, .048, 0, 0, 1)]:
        if premium:
            # A fuller sleeve cap distributes shoulder rotation over three loops.
            if dist < .1:
                upper = { .014: .28, .048: .66, .085: .94 }[dist]
                radius += .009
            elif .14 < dist < .22:
                radius += .005
            elif dist > .24:
                radius += .008 if dist == .288 else .003
        if dimas:
            radius *= .97 if dist < .24 else .9
            if dist in (.244, .314):
                radius += .004
        if duo:
            # Ease the sleeve into the armhole. Preserve material outside
            # the elbow and gather the blouse above its fitted cuff.
            upper = {.014:.34, .048:.70, .085:.95}.get(dist, upper)
            radius *= .95 if sari else .97
            if dist >= .244:
                radius += { .244:.002, .288:.003, .314:.006, .329:-.003 }.get(dist,0) * (1 if sari else 1.55)
        if raka:
            radius *= .9
            if dist == .314:
                radius += .004
        if lole:
            # A folded plaid cuff covers the transition to bare forearm.
            radius = {.147:.066, .165:.075, .180:.076, .195:.072,
                      .213:.051, .244:.049, .288:.045, .314:.041,
                      .329:.039, .347:.036}.get(dist, radius)
            if dist == .347:
                dist = .38
        weights = {"Top": 1-upper-bend-fore, "Upper"+suffix: upper,
                   "Elbow"+suffix: bend, "Fore"+suffix: fore}
        ring = []
        for i in range(24):
            angle = tau*i/24
            # Shorten the inside of the sleeve near the armpit.
            ease = max(0, -cos(angle)) * max(0, 1-dist/.115) if premium else 0
            width = radius
            if duo:
                width += .006*max(0,1-abs(dist-.18)/.06)*max(0,-sin(angle))
                width += .0035*max(0,1-abs(dist-.30)/.075)*cos(5*angle+14*dist)
            lateral = width*cos(angle) + .018*ease
            ring.append(s.point(side*(shoulder + dist*sin(SPREAD) + lateral*cos(SPREAD)),
                                .942 - dist*cos(SPREAD) + lateral*sin(SPREAD),
                                width*sin(angle), weights))
        s.loft(prev, ring, last/.347, dist/.347, skin=lole and last >= .213)
        prev, last = ring, dist
colors = {"Sari": (.003,.19,.175), "Mira": (.46,.056,.035), "Dimas": (.005,.181,.156), "Raka": (.23,.65,.97),
          "Lole": (.37,.014,.014), "Ijal": (.153,.068,1)}
s.finish("Shirt" if raka or dimas else "Sweater", colors[character])

# Continuous seat. Both legs share a short inseam across the saddle.
p = Garment()
belt = []
# Extend the waistband inside the lifted front, clear of the back during lean.
waist = [(.596, .164, .115), (.56, .185, .13),
         (.51, .195, .126), (.465, .192, .111)]
if duo:
    waist.insert(0, (.708, .135, .083))
for y, rx, rz in waist:
    ring = [p.point(rx*sin(tau*i/32), y, -rz*cos(tau*i/32),
                    {"Hip": 1}) for i in range(32)]
    if belt:
        p.loft(belt, ring)
    belt = ring
seam = [p.point(0, .465-.046*sin(pi*i/8), .111*cos(pi*i/8),
                {"Hip": 1}) for i in range(1, 8)]
for side, suffix in [(-1, "L"), (1, "R")]:
    prev = [belt[side*i] for i in range(17)] + seam
    for dist, rx, rz, thigh, bend, shin, ankle in [
        (.060, .088, .099, .46, 0, 0, 0), (.097, .084, .089, .86, 0, 0, 0),
        (.139, .081, .083, 1, 0, 0, 0), (.174, .078, .079, .94, .06, 0, 0),
        (.21, .075, .078, .57, .43, 0, 0), (.23, .076, .080, .29, .71, 0, 0),
        (.25, .077, .081, 0, 1, 0, 0), (.27, .076, .080, 0, .71, .29, 0),
        (.29, .074, .077, 0, .43, .49, .08), (.31, .074, .074, 0, .17, .38, .45),
        (.33, .074, .074, 0, 0, .14, .86), (.345, .073, .073, 0, 0, 0, 1),
        (.369, .067, .067, 0, 0, 0, 1)]:
        if premium:
            # Round knee and ease trousers into a narrower ankle.
            rz += .006 * max(0, 1-abs(dist-.25)/.06)
            rx += .004 if .13 < dist < .28 else 0
        weights = {"Hip": 1-thigh-bend-shin-ankle, "Thigh"+suffix: thigh,
                   "Knee"+suffix: bend, "Shin"+suffix: shin, "Ankle"+suffix: ankle}
        ring = [p.point(side*(.108 + rx*cos(tau*(i-8)/24)), .49-dist,
                        rz*sin(tau*(i-8)/24), weights) for i in range(24)]
        p.loft(prev, ring)
        prev = ring
p.finish("Trousers", (.033, .053, .089))

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
bpy.ops.export_scene.gltf(filepath=str(OUTPUT), export_format="GLB", export_yup=True,
                          export_animations=False, export_skins=True, export_cameras=False,
                          export_lights=False, export_extras=False)
