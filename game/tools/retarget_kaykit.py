"""Retarget KayKit Adventurers clips onto the courier rig and export one GLB.

Usage: blender --background --python retarget.py -- <courier.glb> <kaykit.glb> <out.glb>

Each target bone takes the source bone's rotation away from rest, applied in armature space.
The courier rests in an A-pose and KayKit rests in a T-pose, so each arm bone is first turned to
the source's rest direction. Without that step the arms fold into the body.
Hip travel is scaled by the ratio of hip heights.
"""
import sys

import bpy
from mathutils import Matrix

courier_path, source_path, out_path = sys.argv[sys.argv.index("--") + 1 :]

BONES = {
    "hips": "Hips",
    "spine": "Spine",
    "chest": "Chest",
    "head": "Head",
    "upperarm.l": "LeftUpperArm",
    "lowerarm.l": "LeftLowerArm",
    "hand.l": "LeftHand",
    "upperarm.r": "RightUpperArm",
    "lowerarm.r": "RightLowerArm",
    "hand.r": "RightHand",
    "upperleg.l": "LeftUpperLeg",
    "lowerleg.l": "LeftLowerLeg",
    "foot.l": "LeftFoot",
    "toes.l": "LeftToes",
    "upperleg.r": "RightUpperLeg",
    "lowerleg.r": "RightLowerLeg",
    "foot.r": "RightFoot",
    "toes.r": "RightToes",
}
CLIPS = {
    "Idle": "KK_Idle",
    "Walking_A": "KK_Walk",
    "Running_A": "KK_Run",
    "Running_B": "KK_Run_B",
    "Throw": "KK_Throw",
    "Hit_A": "KK_Hit",
    "PickUp": "KK_PickUp",
    "Interact": "KK_Interact",
    "Cheer": "KK_Cheer",
    "Dodge_Forward": "KK_Dodge_Forward",
}

bpy.ops.wm.read_factory_settings(use_empty=True)


def import_glb(path):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=path)
    new = [o for o in bpy.data.objects if o not in before]
    return next(o for o in new if o.type == "ARMATURE"), new


target, target_objects = import_glb(courier_path)
actions_before = set(bpy.data.actions)
source, source_objects = import_glb(source_path)
# Blender renames a clip whose name the courier file already uses ("Throw" becomes "Throw.001").
source_actions = {a.name.split(".0")[0]: a for a in bpy.data.actions if a not in actions_before}

side = target.data.bones["LeftUpperArm"].head_local.x * source.data.bones["upperarm.l"].head_local.x
if side < 0:
    raise SystemExit("left and right are mirrored between the two rigs")

order = [b.name for b in source.data.bones if b.name in BONES]
src_rest = {n: source.data.bones[n].matrix_local.to_3x3() for n in order}
dst_rest = {BONES[n]: target.data.bones[BONES[n]].matrix_local.to_3x3() for n in order}

ARM_BONES = {n for n in order if n.startswith(("upperarm", "lowerarm", "hand"))}


def bone_dir(bone):
    return (bone.tail_local - bone.head_local).normalized()


for name in ARM_BONES:
    src_bone = source.data.bones[name]
    dst_bone = target.data.bones[BONES[name]]
    align = bone_dir(dst_bone).rotation_difference(bone_dir(src_bone)).to_matrix()
    dst_rest[BONES[name]] = align @ dst_rest[BONES[name]]

hip_scale = target.data.bones["Hips"].head_local.z / source.data.bones["hips"].head_local.z
src_hip_rest = source.data.bones["hips"].head_local.copy()
dst_hip_rest = target.data.bones["Hips"].head_local.copy()

for pb in target.pose.bones:
    pb.rotation_mode = "QUATERNION"

scene = bpy.context.scene
scene.render.fps = 30
if target.animation_data is None:
    target.animation_data_create()
if source.animation_data is None:
    source.animation_data_create()


def set_action(obj, action):
    obj.animation_data.action = action
    slots = getattr(action, "slots", None)
    if slots and len(slots) and hasattr(obj.animation_data, "action_slot"):
        obj.animation_data.action_slot = slots[0]


report = []
for src_name, out_name in CLIPS.items():
    action = source_actions.get(src_name)
    if action is None:
        report.append(f"MISSING {src_name}")
        continue
    set_action(source, action)
    start, end = (int(round(v)) for v in action.frame_range)
    new_action = bpy.data.actions.new(out_name)
    target.animation_data.action = new_action
    for pb in target.pose.bones:
        pb.matrix_basis = Matrix.Identity(4)
    for frame in range(start, end + 1):
        scene.frame_set(frame)
        bpy.context.view_layer.update()
        for name in order:
            spb = source.pose.bones[name]
            tpb = target.pose.bones[BONES[name]]
            delta = spb.matrix.to_3x3() @ src_rest[name].inverted()
            rot = (delta @ dst_rest[tpb.name]).to_4x4()
            if name == "hips":
                travel = (spb.matrix.translation - src_hip_rest) * hip_scale
                rot.translation = dst_hip_rest + travel
            else:
                rot.translation = tpb.matrix.translation
            tpb.matrix = rot
            bpy.context.view_layer.update()
            tpb.keyframe_insert("rotation_quaternion", frame=frame - start)
            if name == "hips":
                tpb.keyframe_insert("location", frame=frame - start)
    track = target.animation_data.nla_tracks.new()
    track.name = out_name
    strip = track.strips.new(out_name, 0, new_action)
    strip.name = out_name
    target.animation_data.action = None
    report.append(f"OK {out_name} frames={end - start + 1}")

for o in source_objects:
    bpy.data.objects.remove(o, do_unlink=True)
for a in source_actions.values():
    bpy.data.actions.remove(a)
for pb in target.pose.bones:
    pb.matrix_basis = Matrix.Identity(4)

bpy.ops.object.select_all(action="DESELECT")
for o in target_objects:
    o.select_set(True)
bpy.context.view_layer.objects.active = target
bpy.ops.export_scene.gltf(
    filepath=out_path,
    export_format="GLB",
    use_selection=True,
    export_animations=True,
    export_animation_mode="NLA_TRACKS",
    export_force_sampling=True,
    export_optimize_animation_size=True,
    export_yup=True,
)
print("RETARGET_REPORT", "; ".join(report), "hip_scale=%.3f" % hip_scale)
