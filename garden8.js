// 梁希雕塑和老图书馆北侧小庭院。
// 实拍 157、第二段 00:28.45、 第六段 00:43.56。以书库和三层连廊为定位参照。
// Coordinates use the same axes as heritage(). The geometry is an interpretation.
let courtSeason8
function libraryCourt8(){
 const ox=28.15,oz=-37.51
 const [cx,cz]=localPoint(-470,-70,.25,ox,oz)
 place([[cx,cz]],'梁希雕塑',4.26,'校园雕塑 · 老图书馆北侧庭院')
 const poi=places.at(-1)
 const k=kit(poi,cx,cz,.25),{fine,box,sign,beam,surface}=k
 const stone=0xb7b5a7,cap=0xd0cbbb,bronze=0x484439,base=0x9f9e92
 T.splice(0,T.length,...T.filter(([x,z])=>{
  const [u,v]=localUV(cx,cz,.25,x,z)
  return u< -10.55||u>13||v< -9.6||v>16.8
 }))
 // The courtyard paving turns the corner of the stack. The front planting bed
 // has rounded corners, a low curb and a semicircular paved recess.
 const paving=kit(null,cx,cz,.25)
 paving.fine(.35,.192,1.46,27.73,.058,24.32,0xb3b1a9)
 function outline(a,b,c,d,r){
  const pts=[]
  for(let [x,z,w] of [[b-r,d-r,0],[a+r,d-r,1],[a+r,c+r,2],[b-r,c+r,3]]){
   for(let j=0;j<=8;j++){
    const angle=(w+j/8)*halfPI
    pts.push([x+r*Math.cos(angle),z+r*Math.sin(angle)])
   }
  }
  return pts
 }
 const border=outline(-7.58,10.68,-7.87,12.05,2.396)
 const disk=(pts,height,color)=>{
  const v=[[0,height,0],...pts.map(([x,z])=>[x,height,z])]
  const indices=[]
  pts.forEach((_,i)=>indices.push(0,(i+1)%pts.length+1,i+1))
  paving.surface(v,color,indices,false)
 }
 disk(border,.314,0x7d9556)
 for(let i=0;i<border.length;i++){
  const [x,z]=border[i],[u,v]=border[(i+1)%border.length]
  paving.beam([x,.277,z],[u,.277,v],.178,0x918e80)
 }
 function strip(r1,r2,ang0,ang1,y,color,n=42){
  const pts=[],idx=[]
  for(let i=0;i<=n;i++){
   const a=ang0+(ang1-ang0)*i/n
   for(const r of [r1,r2])pts.push([r*Math.sin(a),y,r*Math.cos(a)])
   if(i){const j=i*2;idx.push(j-2,j-1,j,j,j-1,j+1)}
  }
  paving.surface(pts,color,idx,false)
 }
 strip(.5,5.27,-Math.PI,Math.PI,.335,0xaaa79f,74)
 strip(5.26,6.638,-1.45,1.42,.358,0xd9cfb8)
 strip(6.621,6.794,-1.45,1.42,.367,0xbfb6a3)
 strip(2.319,2.569,-Math.PI,Math.PI,.431,0xbbb29a)
 strip(.36,2.323,-Math.PI,Math.PI,.406,0x584e39)
 for(let i=0;i<=25;i++){
  const a=-1.45+2.87*i/25
  paving.beam([5.31*Math.sin(a),.36,5.31*Math.cos(a)],[6.63*Math.sin(a),.36,6.63*Math.cos(a)],.019,0xb4a98f)
 }
 paving.finish()
 // Three courses of pedestal stone. Use only the short name visible in the photo.
 box(0,.496,0,1.572,.29,1.534,base)
 box(0,.756,0,1.378,.248,1.357,stone)
 box(0,1.353,0,1.106,1.027,1.087,0xc2c1b2)
 fine(0,1.853,0,1.159,.122,1.137,cap)
 fine(0,1.956,0,1.024,.108,1.006,base)
 sign('梁  希',0,1.553,.552,.67,.151,0,'#4c4b38')
 // Shoulder, collar, neck and head sections of the small bronze memorial.
 function form(rows,tint,n=18){
  const pts=[],faces=[]
  rows.forEach(([y,w,d,z=0],i)=>{
   for(let j=0;j<n;j++){
    const a=2*Math.PI*j/n
    pts.push([Math.sin(a)*w,y,z+Math.cos(a)*d])
    const p=i*n+j,q=i*n+(j+1)%n
    if(i)faces.push(p-n,q-n,p,p,q-n,q)
   }
  })
  return surface(pts,tint,faces)
 }
 form([[1.984,.462,.375],[2.214,.529,.392],[2.467,.626,.368,-.02],[2.596,.66,.32,-.026],[2.696,.426,.272,-.02],[2.756,.245,.196],[2.772,.044,.06]],bronze)
 form([[2.66,.211,.198,.035],[2.8,.167,.161,.031],[2.942,.167,.163,.047]],0x4d493f)
 form([[2.795,.07,.096,.121],[2.842,.153,.157,.106],[2.949,.196,.211,.052],[3.086,.251,.244,.029],[3.206,.247,.239,.018],[3.376,.233,.234,.016],[3.471,.172,.149,-.004],[3.51,.084,.083,-.009],[3.52,.002,.002]],0x504c42)
 form([[3.019,.052,.057,.272],[3.07,.046,.054,.281],[3.2,.024,.024,.26]],0x565042,8)
 for(const s of [-1,1]){
  beam([s*.177,2.807,.122],[s*.287,2.639,.29],.071,0x62594c)
  beam([s*.287,2.639,.29],[0,2.279,.387],.052,0x645c4e)
  fine(s*.246,3.078,.007,.059,.144,.092,0x514d3d,.24*s)
  for(let j=0;j<14;j++){
   const pt=i=>[s*.114+.094*Math.cos(i*Math.PI/7),3.148+.065*Math.sin(i*Math.PI/7),.275-.031*s*Math.cos(i*Math.PI/7)]
   beam(pt(j),pt(j+1),.014,0x272827)
  }
  beam([s*.203,3.16,.236],[s*.257,3.157,.014],.013,0x292923)
  beam([s*.062,3.127,.268],[s*.15,3.13,.241],.018,0x37352f)
 }
 fine(0,3.162,.278,.07,.019,.027,0x272827)
 fine(0,2.964,.266,.146,.019,.018,0x3a3227)
 k.finish()
 const hedges=[]
 function hedge(x,z,r,h,d,i){
  hedges.push([cx+x*Math.cos(.25)+z*Math.sin(.25),.318+h*.46,cz-x*Math.sin(.25)+z*Math.cos(.25),r,h*.61,d,.25,[0x485331,0x52662e,0x4b6135,0x576837][i%4]])
 }
 for(let i=0;i<17;i++){
  const a=i*2.4,r=1.447+(i%4)*.081
  hedge(Math.sin(a)*r,Math.cos(a)*r,.812,.803+.122*Math.sin(a),.73,i)
 }
 for(let s of [-1,1]){
  for(let j=0;j<7;j++)hedge(s*5.295,-3.97+j*.806,.84,1.57+.052*Math.sin(j),.802,j)
  for(let j=0;j<5;j++)hedge(s*(3.315+.977*j),-5.56,1.164,1.36,.951,j)
 }
 const shrubs=batch(new A.IcosahedronGeometry(1,1),mat(0xffffff),hedges)
 shrubs.name='梁希雕塑 · 弧形绿篱'
 shrubs.poi=poi;specialPick.push(shrubs)
 // The taller tree behind the bust keeps its boughs when the foliage thins.
 const bark=kit(null,cx,cz,.25),trunk=0x5c5149
 bark.beam([.48,.13,-4.47],[.21,7.3,-4.29],.44,trunk)
 for(let i=0;i<8;i++){
  const a=2.4*i,v=[.21+2.13*Math.cos(a),6.92+.611*i,-4.29+1.842*Math.sin(a)]
  bark.beam([.31,3.1+i*.543,-4.38],v,.173,trunk)
  for(let t of [-1,1])bark.beam(v,[v[0]+1.92*Math.cos(a+t*.61),v[1]+2.18,v[2]+1.91*Math.sin(a+t*.61)],.079,0x6a594d)
 }
 bark.finish()
 // Bare branches in the winter shot are visible between the book stack and lab.
 const twig=kit(null,cx,cz,.25),patches=[]
 function branch(start,angle,r,h,n,thickness,phase){
  const tip=[start[0]+r*Math.cos(angle),start[1]+h,start[2]+r*Math.sin(angle)]
  twig.beam(start,tip,thickness,0x69594a)
  if(n<1)return
  for(let s of [-1,1]){
   const t=s>0?.96:.71
   const fork=tip.map((v,i)=>start[i]*(1-t)+v*t)
   branch(fork,angle+s*(.65+.25*Math.sin(phase*1.34)),r*(s>0?.72:.58),h*(.63+.19*Math.cos(phase)),n-1,thickness*.61,phase*1.19+s)
  }
 }
 for(const [dx,dz,sz] of [[.21,-4.29,1],[3.22,-1.72,.60],[-3.79,-2.13,.475]]){
  if(sz<1)twig.beam([dx+.14,.26,dz-.1],[dx,6.02*sz,dz],sz*.237,0x7f786d)
  for(let i=0;i<11;i++){
   const a=2.4*i+dx, h=sz*(4.2+i*.416),r=sz*(1.653+.521*Math.cos(i))
   branch([dx,h*.752,dz],a,r,sz*2.522,4,.13*sz,i+sz)
   const [x,z]=k.pt(dx+1.68*r*Math.cos(a),dz+1.62*r*Math.sin(a))
   patches.push([x,h*.84+2.96*sz,z,2.194*sz,2.13*sz,2.059*sz,a,0x709152])
  }
 }
 twig.finish()
 const foliage=batch(crownGeometry(),new A.MeshStandardMaterial({vertexColors:true}),patches)
 foliage.name='老馆庭院落叶树'
 courtSeason8=season=>{
  foliage.visible=season!==3
  const pal=[[0x90a670,0x7b9b6b,0x709152],[0x558344,0x528448,0x3c7351],[0xb87936,0xdf9e46,0xb2994e]][season]
  if(!pal)return
  for(let i=0;i<patches.length;i++)foliage.setColorAt(i,new A.Color(pal[i%3]))
  foliage.instanceColor.needsUpdate=true
 }
}
aliases['梁希雕塑']='梁希 梁希像 梁希先生 梁希铜像 梁希纪念像 梁希雕像 老图书馆北侧 书库花园'
const memorial8=(p,t,fov)=>streetView(-470,-70,.25,p,t,fov)
addStation8('梁希雕塑','正面',memorial8([32.94,1.46,-21.32],[28.04,2.83,-37.52],37))
addStation8('梁希雕塑','近看',memorial8([29.24,2.61,-33.51],[28.15,2.427,-37.51],43))
addStation8('梁希雕塑','庭院',memorial8([63.2,47.16,-71.92],[26,3,-36.2],32))
addStation8('梁希雕塑','航拍定位',memorial8([60.41,77.32,-114.3],[12.4,10,-36.7],41))
addStation8('老图书馆','北侧庭院',looks['梁希雕塑'][3])
addStation8('实验楼','楼前庭院',looks['梁希雕塑'][3])
