"""blender -b --factory-startup -P scripts/author_female_hair.py"""
from math import cos, sin, pi, tau
from pathlib import Path

import bpy

bpy.ops.wm.read_factory_settings(use_empty=True)
target = Path(__file__).resolve().parents[1] / "public/shared/female"
target.mkdir(parents=True, exist_ok=True)


def lock(center, size, roll, bob_side=0):
    """Sweep the clay lobes along each lock. Keep endpoints smooth at the part."""
    bpy.ops.mesh.primitive_uv_sphere_add(segments=36, ring_count=24)
    obj = bpy.context.object
    for v in obj.data.vertices:
        u, depth, h = v.co
        # The bob falls vertically. Fringe locks run across the forehead.
        along, across = (h, u) if bob_side else (u, h)
        theta = 5*across + .8*along + .7*sin(3*along)
        relief = .042*cos(3*theta) + .018*cos(5*theta+.3)
        depth *= 1 + relief*(1-along**2)
        if bob_side:
            u *= 1 - .18*h
            u += bob_side*(.13*(1-h*h) - .23*max(0, -h)**3)
            h += .025*sin(6*depth)*max(0, -h)
        else:
            h += .125*(1-u*u) - .045*sin(pi*u)
            depth += .10*(1-u*u)
        x, y = size[0]*u, size[1]*h
        v.co = (center[0]+x*cos(roll)-y*sin(roll),
                -center[2]-depth*size[2], center[1]+x*sin(roll)+y*cos(roll))
    # Authoring depth points towards the viewer (Blender -Y).
    obj.data.flip_normals()
    return obj


for name in ("Sari", "Mira"):
    bpy.ops.object.select_all(action="DESELECT")
    if name == "Sari":
        locks = [lock((-.06,.21,.184), (.202,.076,.078), .22),
                 lock((.198,.179,.15), (.124,.065,.072), -.67)]
    else:
        locks = []
        for s in (-1, 1):
            locks.append(lock((s*.29,.014,-.035), (.094,.228,.213), s*.12, s))
            locks.append(lock((s*.16,.187,.182), (.159,.079,.072), -s*.47))
    for obj in locks:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = locks[0]
    bpy.ops.object.join()
    bpy.ops.object.shade_smooth()
    locks[0].name = name
bpy.ops.export_scene.gltf(filepath=str(target / "locks-v1.glb"), export_format="GLB",
                          export_animations=False, export_yup=True, export_texcoords=False)
