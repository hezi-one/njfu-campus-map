// 实验楼 | 本地正面 211、斜航拍 229、视频 02 的 00:45.5、00:45.8 与 d8dbe5cb。
// B[77] 的折点与卫星屋面一致。坐标为平面投影的近似值，不作尺寸测量。
function experimentLab(poi){
 const k=kit(poi,-445,-164,.253),{box,fine,glass,side,surface,beam}=k
 const brick=0xcaa783,course=0xdac4a5,frame=0x4c4742,stone=0xc3bdb0,red=0xa34e3f
 const h=19.1,deck=19.265,shadow=0x736d65,sill=0xdacdb9
 poi.type='实验楼 · 五层围合庭院'
 function bar(l,r,t,b){
  const x=(l+r)/2,z=(t+b)/2
  box(x,h/2,z,r-l,h,b-t,brick)
  fine(x,19.174,z,r-l,.182,b-t,shadow)
 }
 // Unlike a rectangular ring, the western arm is set back from the gable,
 // a short section steps out on the north and a bay projects to the east.
 bar(-34.07,24.55,6.77,23.17)
 bar(-21.71,24.31,-26.31,-11.24)
 bar(-21.71,-4.53,-29.53,-26.31)
 bar(-21.71,-12.54,-11.24,6.77)
 bar(13.04,24.55,-11.24,6.77)
 // The inner west return under the roof cap is visible from the aerial pass.
 bar(-12.57,-6.591,-11.24,-.337)
 bar(24.55,30.99,-10.88,2.11)
 function edge(a,b,d=.25){
  const [x,z]=a,[q,p]=b
  const f=side((x+q)*.5,(z+p)*.5,-Math.atan2(p-z,q-x)),len=Math.hypot(q-x,p-z)
  f.box(0,19.42,0,len+.12,.67,d,brick)
  f.fine(0,19.773,0,len+.18,.077,d+.12,course)
 }
 for(const p of [
  [[-34,23.04],[24.42,23.04],[24.42,1.99],[30.85,1.99],[30.85,-10.76],[24.2,-10.76],[24.2,-26.18],[-4.66,-26.18],[-4.66,-29.39],[-21.57,-29.39],[-21.57,6.924],[-34,6.924],[-34,23.04]],
  [[-12.73,6.61],[13.18,6.61],[13.18,-11.39],[-12.73,-11.39],[-12.73,6.61]]
 ])for(let j=1;j<p.length;j++)edge(p[j-1],p[j])
 // Retain the side and courtyard window treatment at the measured outlines.
 function band(f,count,width,total){
  for(const y of [1.55,5.4,9.1,12.8,16.5]){
   for(let i=0;i<count;i++){
    const x=((i+.5)/count-.5)*total
    f.glass(x,y,.084,width,2.435,.182,0x465459)
    f.fine(x,y,.21,.129,2.47,.131,frame)
    f.fine(x,y+.28,.203,width,.11,.118,frame)
   }
   f.fine(0,y-1.423,.076,total,.184,.126,course)
  }
 }
 band(side(.25,-11.263,0),5,4.02,25.62)
 band(side(.25,6.754,Math.PI),5,4.02,25.62)
 band(side(-12.532,3.2,halfPI),1,4.18,6.96)
 band(side(-6.58,-5.837,halfPI),2,3.93,10.76)
 band(side(13.019,-2.19,-halfPI),3,4.33,17.97)
 band(side(-12.989,-29.565,Math.PI),2,5.6,17.225)
 band(side(9.897,-26.34,Math.PI),4,5.6,28.74)
 band(side(30.998,-4.35,halfPI),2,4.779,12.933)
 band(side(24.585,12.63,halfPI),3,4.684,21)
 band(side(24.32,-18.747,halfPI),2,5.45,14.898)
 band(side(-21.721,-11.42,-halfPI),5,5.37,36.214)
 band(side(-34.075,14.967,-halfPI),2,5.371,16.389)
 band(side(-27.94,6.746,Math.PI),2,4.018,12.32)
 const entrance=1.361,face=side(entrance,23.184,0)
 // The front is asymmetric: a single end window and three banks to the
 // left, paired middle lights above the awning and two banks on the right.
 for(let [j,y] of [1.73,5.42,9.172,12.897,16.596].entries()){
  for(const [x,w,n] of [[-30.547,2.756,2],[-24.216,6.354,4],[-16.66,6.404,4],[-9.061,6.321,4],[-2.358,2.796,2],[2.235,2.803,2],[10.64,6.426,4],[18.118,5.615,4]]){
   if(j<=1&&x>-11&&x<13)continue
   const mid=Math.abs(x)<3.44
   face.glass(x,y,.102,w,2.409,.204,mid?0x80939d:0x394953)
   for(let t=0;t<=n;t++)face.fine(x+w*(t/n-.5),y,.237,.074,2.438,.128,mid?0xb5b9b6:frame)
   for(let t of (mid?[-.556,.461]:[.599]))face.fine(x,y+t,.248,w,.079,.129,mid?0xc0beb0:frame)
   face.fine(x,y-1.222,.253,w+.14,.106,.471,sill)
   if(!mid&&n===4&&j>0){
    for(const u of [-.391,.391])face.fine(x+u*w,y-.127,.27,w*.192,.041,.068,0x908a80)
   }
  }
  face.fine(-6.13,y-1.397,.108,58.54,.203,.172,course)
 }
 // The jambs share the same datum as the red, single-supported canopy.
 face.glass(0,3.46,.291,15.113,6.687,.492,0x263235)
 for(let i=-5;i<=5;i++)face.fine(i*1.398,3.48,.61,.091,6.538,.151,frame)
 for(let j=0;j<4;j++)face.fine(0,1.108+j*1.5,.688,15.094,.076,.131,0x876b54)
 for(let s of [-1,1]){
  face.box(9.64*s,3.692,1.244,4.55,7.433,2.84,stone)
  for(let i=1;i<9;i++)face.fine(s*9.64,i*.824,2.682,4.572,.025,.045,0x968c7d)
  face.fine(9.64*s,.59,2.717,4.562,1.08,.28,0x746b5e)
 }
 face.box(0,6.881,2.052,15.823,.995,4.568,red)
 face.fine(0,7.414,2.18,16.04,.076,4.56,0xc39785)
 face.box(0,3.331,3.21,.974,6.65,1.123,red)
 face.box(0,2.372,3.25,1.388,4.521,1.427,0xa55748)
 face.box(0,4.663,3.241,1.543,.154,1.475,0x7a4034)
 for(let j=0;j<5;j++){
  const y=.155+j*.116
  face.box(0,y*.5,5.78-j*.473,16.564-j*.25,y,1.76,j===4?0xa85c47:0x938979)
 }
 face.box(0,.23,2.908,15.415,.443,4.21,0xa35c46)
 const u=entrance
 surface([[u-6.09,19,23.304],[u+6.09,19,23.304],[u+6.09,20.551,23.304],[u,23.124,23.304],[u-6.09,20.551,23.304]],brick,[0,1,2,0,2,3,0,3,4])
 for(let s of [-1,1]){
  beam([u,23.153,23.32],[u+s*6.123,20.548,23.32],.23,course)
  for(let j=0;j<3;j++)beam([u,23.144,23.12-j*.25],[u+s*6.057,20.533,23.12-j*.25],.252,0x876858)
  face.box(s*6.198,20.011,.001,.442,1.059,.59,brick)
  face.box(s*7.55,19.678,.003,2.362,.593,.606,brick)
  face.box(s*7.55,20.019,.009,2.534,.119,.638,course)
 }
 for(let i=0;i<3;i++){
  const pts=[[u,19.864,23.386+i*.051]],ids=[]
  for(let j=0;j<=32;j++){
   let a=j*Math.PI/32
   pts.push([u+(1.935-.217*i)*Math.cos(a),19.864+(1.863-.207*i)*Math.sin(a),23.386+i*.051])
   if(j)ids.push(0,j,j+1)
  }
  surface(pts,[0x704f43,0xb2886b,0x654c43][i],ids)
 }
 labRoof8(k)
 k.finish()
}

function labRoof8(k){
 const {fine,box,side}=k,{pipe,compressor}=roofParts8(k)
 const y=19.265,iron=0x6d655a,al=0xd0d1c6
 // The lab equipment is concentrated in two corner groups rather than
 // a continuous row through the middle of the roof.
 for(const [x,z,w,d,h] of [[-9.457,-4.48,5.731,8.31,2.61],[-2.188,7.612,17.847,2.121,1.367],[18.339,5.68,8.454,4.423,2.552]]){
  box(x,y+h*.5,z,w,h,d,0xa78d70)
  fine(x,y+h+.082,z,w+.28,.222,d+.23,iron)
  fine(x-1.076,y+.912,z+d*.5+.04,1.078,1.723,.119,0x614e3d)
 }
 // Upper catwalk rails as seen across the inner court.
 for(const [x,z,a,d] of [[.23,-11.68,0,26.09],[13.69,-2.15,halfPI,17.73],[-12.837,-1.74,-halfPI,18.48]]){
  const f=side(x,z,a)
  for(let j=0;j<=d/2.32;j++)f.fine(-d*.5+j*2.32,20.19,0,.071,1.054,.069,iron)
  for(let i=0;i<2;i++)f.fine(0,19.916+i*.641,0,d,.067,.079,iron)
 }
 const base=side(0,0,0)
 for(let [x,z,n,dx,dz] of [[-30.98,15.422,6,2.032,0],[-18.53,10.69,4,2.184,0],[-18.756,-20.09,4,2.534,0],[15.223,13.2,4,2.093,0],[26.761,-8.632,4,0,2.324],[-19.42,-8.896,5,0,3.092]]){
  for(let i=0;i<n;i++)compressor(base,x+i*dx,z+i*dz,y+.061,1.391,1.42,1.095+(i%3)*.198,true)
 }
 for(let i=0;i<3;i++){
  const z=16.538+i*1.297
  pipe(-33,z,-23.78,z,20.382,.668,al)
  pipe(-23.71,z,-23.71,12.82,20.349,.686,al)
  pipe(-18.124+i*2.587,-3.432,-18.124+i*2.587,12.822,20.582,.524,al)
  pipe(16.181+i*1.71,15.457,22.98,15.462+i,20.139,.564,al)
 }
 for(let [x,z,x1,z1] of [[-20.4,-23.914,8.839,-23.914],[2.431,-23.914,2.431,-14.832],[8.72,-23.914,8.72,-14.739],[-11,-16.53,-11,-11.749],[24.442,-8.786,28.806,-8.786],[22.841,-8.786,22.841,6.628],[13.712,6.628,22.841,6.628],[18.32,-6.66,18.32,4.57],[-16.669,10.927,-1.415,10.927]]){
  pipe(x,z,x1,z1,20.059,.389,al)
  box(x1,19.882,z1,.532,1.294,.578,al)
 }
 for(let x of [9.181,11.51])box(x,20.673,21.519,.988,2.826,.965,0xd6d7d0)
 for(let i=0;i<3;i++){
  const z=12.18+1.324*i
  fine(-34.239,10.516,z,.55,19.635,.58,al)
  fine(-33.441,20.21,z,2.094,.552,.562,al)
 }
}
