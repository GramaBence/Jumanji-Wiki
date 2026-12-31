import bpy, math, json, random
from mathutils import Vector
from pathlib import Path
out=Path(__file__).resolve().parents[1] / 'assets'
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
def mat(name,color,metal=0,rough=.7):
 m=bpy.data.materials.new(name);m.diffuse_color=(*color,1);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*color,1);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough
 return m
wood=mat('Sötét diófa',(.235,.105,.041))
edge=mat('Kopott faél',(.40,.225,.102))
panel=mat('Faragott mahagóni',(.33,.145,.061))
inset=mat('Sötét bemetszés',(.095,.043,.027))
grain=mat('Évgyűrű',(.29,.133,.05))
grainlight=mat('Fafehér csík',(.42,.215,.1))
brass=mat('Antikolt sárgaréz',(.63,.39,.15),.75,.4)
gold=mat('Kopott arany',(.86,.61,.27),.7,.32)
gem=mat('Jaguár szeme',(.045,.43,.21),.45,.17)
gemdark=mat('Smaragd árnyék',(.015,.22,.11),.5,.18)
def assign(o,m):o.data.materials.append(m);return o
def cube(name,loc,dimensions,m,bevel=.025,rot=0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=name;o.dimensions=dimensions;o.rotation_euler.z=rot;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);assign(o,m)
 if bevel:
  mod=o.modifiers.new('Lekerekített él','BEVEL');mod.width=bevel;mod.segments=1
 return o
def cyl(name,loc,radius,depth,m,verts=20):
 bpy.ops.mesh.primitive_cylinder_add(vertices=verts,radius=radius,depth=depth,location=loc);o=bpy.context.object;o.name=name;assign(o,m);return o
def torus(name,loc,major,minor,m,seg=48,minorseg=8):
 bpy.ops.mesh.primitive_torus_add(major_segments=seg,minor_segments=minorseg,location=loc,major_radius=major,minor_radius=minor);o=bpy.context.object;o.name=name;assign(o,m);return o
def line(name,points,width,m):
 for a,b in zip(points,points[1:]):
  a,b=Vector(a),Vector(b);delta=b-a
  cube(name,(a+b)*.5,(delta.length,width,.012),m,.002,math.atan2(delta.y,delta.x))
# Closed wooden board game case; two separate halves with a visible seam.
cube('Alsó fadoboz',(0,0,-.17),(4.25,2.77,.36),wood,.085)
cube('Fedél',(0,0,.13),(4.27,2.79,.24),edge,.06)
cube('Felső mélyített lap',(0,0,.255),(3.96,2.48,.10),panel,.03)
cube('Gravírozott középső betét',(0,0,.305),(3.55,1.98,.035),inset,.02)
cube('Fa középső lap',(0,0,.332),(3.40,1.83,.036),panel,.014)
# fine decorative parallel grain, only sparse enough for interactive renderer
random.seed(43)
for i in range(27):
 y=random.uniform(-.83,.83); x=random.uniform(-1.56,1.16); length=random.uniform(.12,.48)
 line('Farost',[(x,y,.353),(x+length*.46,y+.022,.353),(x+length,y+.008,.353)],.009,grainlight if i%4==0 else grain)
# lid border inlines
for sx in [-1,1]:
 cube('Szegély',(sx*1.83,0,.322),(.035,2.14,.026),brass,.004)
 for sy in [-1,1]:
  cube('Saroklemez',(sx*1.98,sy*1.20,.31),(.28,.29,.08),brass,.023)
  for dx,dy in [(0,0),(.07,.07),(-.07,-.07)]:
   cyl('Réz szegecs',(sx*1.98+dx,sy*1.20+dy,.36),.022,.025,gold,10)
for sy in [-1,1]:
 cube('Szegély',(0,sy*1.075,.322),(3.67,.035,.026),brass,.004)
# Antique latches and rear hinges
for x in [-1.25,1.25]:
 cube('Zsanér',(x,1.404,-.035),(.34,.095,.34),brass,.016)
 cube('Kapocs',(x,-1.405,-.025),(.30,.12,.34),brass,.02)
 cube('Kapocs fogantyú',(x,-1.474,.03),(.18,.075,.15),gold,.02)
# corner diamond ornaments etched against dark backing.
for sx in [-1,1]:
 for sy in [-1,1]:
  cx=sx*1.37;cy=sy*.6
  cube('Faragott rombusz',(cx,cy,.366),(.39,.39,.024),inset,.008,math.pi/4)
  cube('Réz rombusz',(cx,cy,.385),(.25,.25,.028),brass,.009,math.pi/4)
  cyl('Zöld berakás',(cx,cy,.408),.072,.035,gemdark,8)
# compass medallion and a green faceted stone, original fan interpretation
torus('Medaillon gyűrű',(0,.43,.38),.30,.034,brass,36,6)
torus('Belső gyűrű',(0,.43,.382),.246,.011,gold,36,5)
for ang in [0,math.pi/2,math.pi,3*math.pi/2]:
 cube('Iránytű jel',(math.cos(ang)*.39,.43+math.sin(ang)*.39,.388),(.13,.035,.03),gold,.005,ang)
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=1,location=(0,.43,.46))
o=bpy.context.object;o.name='Csiszolt zöld kő';o.scale=(.20,.25,.15);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);assign(o,gem);assign(o,gemdark)
for p in o.data.polygons:p.material_index=1 if p.index%5==0 else 0
# Raised independently designed serif title.
bpy.ops.object.text_add(location=(0,-.35,.351));o=bpy.context.object;o.name='Jumanji felirat';o.data.body='JUMANJI';o.data.align_x='CENTER';o.data.align_y='CENTER';o.data.size=.51;o.data.extrude=.023;o.data.bevel_depth=.003;o.data.resolution_u=4
o.data.font=bpy.data.fonts.load('/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf');assign(o,gold)
bpy.context.view_layer.objects.active=o;bpy.ops.object.convert(target='MESH')
# underside border
for x in [-1.97,1.97]:
 for y in [-1.20,1.20]:
  cube('Alsó talp',(x,y,-.365),(.22,.22,.06),inset,.014)
# export real editable 3D file
bpy.ops.export_scene.gltf(filepath=str(out/'jumanji-board.glb'),export_format='GLB',export_apply=True)
# render-optimized flat triangle array (same geometry, no runtime fetch required)
dg=bpy.context.evaluated_depsgraph_get(); vertices=[];faces=[]; colors=[]
mats={}
for obj in bpy.context.scene.objects:
 if obj.type!='MESH':continue
 ev=obj.evaluated_get(dg);mesh=ev.to_mesh();mesh.calc_loop_triangles();base=len(vertices)
 vertices.extend([[round(c,4) for c in obj.matrix_world@v.co] for v in mesh.vertices])
 for t in mesh.loop_triangles:
  material=obj.data.materials[t.material_index] if obj.data.materials and t.material_index<len(obj.data.materials) else wood
  if material.name not in mats:
   mats[material.name]=len(colors);colors.append([round(c,3) for c in material.diffuse_color[:3]])
  faces.append([*[base+v for v in t.vertices],mats[material.name]])
 ev.to_mesh_clear()
model={'vertices':vertices,'faces':faces,'colors':colors}
(out/'board-model.js').write_text('/* Blender modell – csúcsok, háromszögek, anyagszínek */\nconst boardModel = '+json.dumps(model,separators=(',',':'))+';\n',encoding='utf-8')
print('ASSET:',len(vertices),'vertices',len(faces),'triangles')
