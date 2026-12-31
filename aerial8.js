// V8 | 使用本地视频帧定位，原片和对应时间见 video_refs.py。
// 跨距按卫星轮廓换算，不能当做竣工尺寸。
function aerialRound(list,poi,segments=16){
 if(!list.length)return
 const inst=batch(new A.CylinderGeometry(.5,.5,1,segments),mat(0xffffff),list)
 if(poi){inst.poi=poi;specialPick.push(inst)}
 return inst
}
function yifuAtrium(poi){
 // d8dbe5cb 卫星图，入口在两翼的内角平分线，前轴穿过台阶、斑马线和教五楼广场。
 // 第5段 06:40 扇形屋面、入口及铺地。第3段 00:17 立面、01:32 内院回廊。
 const k=kit(poi,-207,-114,-.994),{box,fine,glass,side,beam,surface,pt}=k
 const cream=0xe9e6df,panel=0xd9c9bd,sand=0xccc2b6,edge=0x999997,steel=0xabb2b4
 const dark=0x333b40,shadow=0x504b47,bronze=0x704033,brown=0x583126,white=0xeaece8
 const piers=[]
 // Old placeholder trees overlapped the court fountain and entrance. Use
 // paired beds for the court and the photographed tree line outside instead.
 T.splice(0,T.length,...T.filter(([x,z])=>{
  const [u,v]=localUV(-207,-114,-.994,x,z)
  return !(Math.abs(u)<18&&v>-65&&v<-8||Math.abs(u)<32&&v>-4&&v<36)
 }))
 for(const [u,v,r] of [[8.14,-33.33,3.55],[-8.14,-33.33,3.63],[8.14,-49.87,4.24],[-8.14,-49.87,4.53],
 [-16.3,30.88,4.78],[-22.34,29.1,4.04],[-28.42,27.26,4.64],[-34.11,23.75,3.86],
 [17.34,30.36,4.14],[22.41,29.37,4.46],[27.42,28.4,5.37],[33.51,26.39,5.6],[36.85,20.83,5.29]]){
  T.push([...pt(u,v),r])
 }
 function post(x,z,y,h,d,c){
  const [u,v]=pt(x,z);piers.push([u,y,v,d,h,d,0,c])
 }
 // The two splayed stair towers. In V3 00:18 there is an inverted triangle
 // inside each of the four red-brown square surrounds, above an open landing.
 for(const s of [-1,1]){
  const a=-s*.408,f=side(s*15.58,5.02,a)
  f.box(0,10.62,-3.53,12.5,21.24,6.98,panel)
  f.fine(0,21.34,-3.5,12.64,.27,7.18,0xbdae9f)
  for(let j=0;j<23;j++)f.fine(0,1.07+j*.88,.016,12.39,.035,.04,0xae9e90)
  for(let j=-2;j<=2;j++)f.fine(j*2.4,10.59,.012,.033,21.15,.051,0xc5b5a9)
  for(const u of [-1.07,3.29]){
   const x=u*s
   f.box(x,17.96,.13,3.32,3.42,.32,0x79392a)
   f.glass(x,17.96,.311,1.86,2.04,.094,0x504a43)
   let uv=[[-.89,.79],[.89,.79],[0,-.51]].map(([dx,dy])=>{let [X,Z]=localPoint(s*15.58,5.02,a,x+dx,.373);return [X,17.96+dy,Z]})
   surface(uv,0xf6efe0,[0,1,2],false)
   f.box(x,8.07,.1,3.05,14.96,.26,0x45413d)
   for(let j=0;j<3;j++){
    const y=3.19+j*4.14
    f.glass(x,y,.263,2.84,3.86,.106,0x31373a)
    f.fine(x,y+1.87,.39,3.1,.48,.66,0xccc1b5)
    {
     for(let m=0;m<3;m++)f.fine(x,y+.3+m*.27,.614,3.03,.055,.078,0xc4c7c4)
     for(let t of [-1,1])f.fine(x+t*.93,y+.59,.612,.045,.74,.08,0xa7acab)
    }
    if(u>0&&j>0){
     const start=localPoint(s*15.58,5.02,a,x-1.4,.381),end=localPoint(s*15.58,5.02,a,x+1.4,.381)
     beam([start[0],y-1.28,start[1]],[end[0],y+1.4,end[1]],.19,0xa89d8e)
    }
   }
   f.fine(x,14.49,.23,3.07,2.21,.48,panel)
   for(let j=-1;j<=1;j++)f.fine(x,14.49+j*.82,.481,3.07,.024,.042,0xb8a99c)
  }
  if(s>0)f.sign('逸夫科技实验楼',-4.22,12.86,.23,1.45,11.24,'#ab7822',true)
  // Glazed stair tower above the stone return.
  f.box(-3.72*s,22.02,-4.52,3.31,2.62,4.24,white)
  f.glass(-3.72*s,22.04,-2.33,2.09,2.26,.14,0x424e58)
  f.fine(-3.72*s,22.06,-2.21,2.09,.069,.087,steel)
 }
 // Trapezoidal roof. The core runs up to the inner arc and carries the floor slabs.
 const pos=(u,t)=>[(10.22+7.12*t)*u,5.86-26.33*t-(2.04-4.09*t)*u*u]
 const roof=(u,t)=>{const [x,z]=pos(u,t);return [x,21.67+.09*(1-u*u),z]}
 const rims=[],faces=[],tones=[]
 for(let i=0;i<=20;i++){
  let u=i/10-1
  for(const t of [0,1]){
   rims.push(roof(u,t))
   tones.push((i%3+Math.round(t))%2?0x96a3a0:0x9daba8)
  }
  if(i>0){const j=2*i;faces.push(j-2,j,j+1,j-2,j+1,j-1)}
  const p=roof(u,0),q=roof(u,1)
  beam(p,q,i===0||i===20?.19:.079,i%4==0?0xe0e1da:0xbfc2ba)
  if(i===20)continue
  for(let row=0;row<=16;row++){
   let t=row/16,p=roof(u,t),q=roof(u+.1,t)
   beam(p,q,row===0||row===16?.183:.069,row%4?0xc4c8c0:0xe6e7e1)
  }
 }
 surface(rims,tones,faces)
 for(let i=0;i<16;i++){
  const t=(i+.5)/16,w=19.72+t*14.12
  box(0,9.93,-.42-15.4*t,w,19.76,1.17,cream)
 }
 box(0,10,-15.97,34.46,20,3.48,white)
 // Three full bands of projecting louvers and the darker glazed clerestory.
 for(let i=-9;i<=9;i++){
  let t=i*.0433
  const x=25*Math.sin(t),z=25*Math.cos(t)-19.18,bay=side(x,z,t)
  bay.box(0,12.52,-2.22,1.18,14.13,4.53,panel)
  bay.glass(0,20.57,.083,1.116,1.89,.176,0x5d7375)
  bay.fine(-.54,20.56,.221,.077,1.94,.176,steel)
  if(i%3===0)bay.box(0,20.56,.2,.27,1.98,.36,cream)
  bay.fine(0,21.64,.11,1.27,.236,.57,edge)
  for(let j=0;j<3;j++){
   const y=8.47+j*4.22
   bay.glass(0,y,.12,1.15,3.28,.227,0x314654)
   bay.fine(-.513,y,.31,.076,3.26,.22,steel)
   for(let m=-2;m<=2;m++)bay.fine(0,y+.55*m,.762,1.177,.12,1.138,0xeee7d9)
   bay.box(0,y+2.02,.72,1.19,1.15,1.64,0xa5acae)
   bay.fine(0,y+1.51,1.55,1.193,.15,.13,0x757f81)
   bay.fine(-.532,y+2.01,1.55,.023,1.09,.029,0x7e8e93)
  }
  bay.box(0,6.11,.525,1.174,.94,1.94,steel)
  bay.fine(0,5.69,1.47,1.177,.13,.23,0x66777a)
 }
 // Entrance retained on the west side, with the dark wooden doors recessed
 // behind a four-column portico. Slender glass panels flank the double doors.
 box(0,3.11,1.2,20.21,5.94,2.38,brown)
 for(let j=-5;j<=5;j++){
  const x=j*1.817
  glass(x,3.42,2.43,1.677,4.12,.168,0x332923)
  fine(x-.886,3.247,2.57,.149,4.62,.173,bronze)
  fine(x,4.39,2.57,1.82,.144,.172,bronze)
  if(Math.abs(j)<4)fine(x+.71,3.04,2.665,.069,.974,.106,0xd4b574)
 }
 box(0,5.67,3.52,20.54,.44,4.17,bronze)
 for(let s of [-1,1])for(let x of [4.1,7.52]){
  const z=x<6?5.97:5.13
  post(s*x,z,3.46,4.76,.984,0xe8ddd0)
  post(s*x,z,1.48,.81,1.064,0x383637)
  post(s*x,z,5.5,.217,1.052,0xcabfb1)
 }
 // The three open balcony floors of the eastern elevation face the courtyard.
 for(let j=-8;j<=8;j++){
  const u=j/8.5,x=u*17.15,z=-20.38+2.08*u*u
  const b=side(x,z,Math.PI-.243*u)
  b.box(0,10.53,-2.55,2.133,20.84,4.11,white)
  b.glass(0,21.12,-.28,2.09,.84,.19,0x677976)
  b.fine(.91,21.12,-.12,.12,.86,.18,edge)
  b.glass(0,3.29,-.45,2.06,4.42,.151,0x36515a)
  b.fine(-.96,3.34,-.34,.135,4.55,.178,edge)
  for(let i=0;i<3;i++){
   const y=8.11+4.31*i
   b.glass(0,y,-.47,2.13,2.95,.146,0x49636c)
   for(const offset of [-.62,.024,.68])b.fine(offset,y,-.34,.071,2.99,.086,cream)
   b.fine(0,y+.31,-.31,2.06,.106,.118,cream)
   if(Math.abs(j)<=5){
    b.box(0,y-2.11,.319,2.208,1.15,2.79,white)
    b.fine(0,y-1.568,.48,2.18,.106,2.43,0x8c8982)
    b.fine(0,y-1.61,1.71,2.102,.11,.11,0xadaaa4)
    for(let m=0;m<5;m++)b.fine(0,y-1.43+m*.21,1.64,2.219,.041,.051,0x8b8983)
    for(let m=-1;m<2;m++)b.fine(m*.717,y-1.02,1.66,.044,.924,.039,0x838787)
   }
  }
  if(Math.abs(j)<=5){
   b.box(0,18.93,.28,2.2,1.12,2.84,white)
   b.fine(0,20.02,1.26,1.58,1.19,1.06,0xe1ded4)
   b.fine(0,20.07,1.81,1.28,.87,.074,0x86837d)
   for(let m=-2;m<=2;m++)b.fine(m*.225,20.03,1.864,.04,.88,.035,0xb6b8b1)
  }
  b.fine(0,21.57,-.27,2.13,.3,1.22,edge)
 }
 for(const s of [-1,1])for(let x of [4.33,10.5]){
  const z=-21.71+(x/17.15)**2*2.08
  post(s*x,z,3.24,5.35,1.126,cream);post(s*x,z,.947,.828,1.194,0x413e3d)
  post(s*x,z,12.59,12.33,.764,white)
 }
 aerialRound(piers,poi)
 // Separated stone landing and circular tiers. V5 06:40 and photo 226.
 // The top of the stairs is flush with the approach to the doors.
 function arc(x,z,r,a,b,y,h,c,count=24){
  for(let j=0;j<count;j++){
   const t=a+(b-a)*(j+.5)/count
   fine(x+Math.sin(t)*r,y,z+Math.cos(t)*r,2*r*Math.tan((b-a)/(2*count))+.025,h,.49,c,t)
  }
 }
 for(let i=-14;i<=14;i++){
  const t=i*.031
  
  for(const [r,R,col] of [[39,49,0xd5c7b6],[49,57,0xb7afa5],[57,64.55,0x969797]]){
   const c=0
   const pl=side(Math.sin(t)*(r+R)*.5,-36.5+Math.cos(t)*(r+R)*.5,t)
   pl.box(0,.57,0,.03116*R,1.01-c,R-r+.021,col)
   if(Math.abs(i)%4===2||i===-14){
    pl.fine(0,1.082,0,.139,.033,R-r+.036,0x777673)
    pl.fine(0,1.097,(R-r)/2,.371,.041,.371,0x605c59)
   }
  }
 }
 for(const [r,c] of [[45,0x817c75],[49,0x817c75],[57,0x726c68],[64.38,0xd2c4ae]])arc(0,-36.5,r,-.45,.45,1.079,.033,c,36)
 for(let i=0;i<7;i++){
  const h=1.076-i*.124,r=13.9+.487*i
  arc(0,14.09,r,-.69,.69,h*.5,h,0xcabfb1,40)
 }
 for(let s of [-1,1]){
  box(6*s,1.02,28.53,2.36,.297,4.42,0x867f75,.338*s)
  for(let j=-2;j<=2;j++)fine(6*s+.261*s*j,1.608,28.53+.777*j,2.13,.99,.854,j%2?0x5b743b:0x5f793b,.338*s)
  box(s*12.8,1.268,8.85,4.81,.69,2.42,0xa69d90,-.29*s)
  box(s*12.8,1.82,8.85,4.57,.797,2.21,0x58723b,-.29*s)
 }
 // Connect the bottom tread to the painted crossing. Light paving and
 // curved joint follow the feed from the plaza, not the roadway.
 box(0,.134,34.63,22.17,.193,9.05,0xbdb8ad)
 for(let s of [-1,1]){
  box(s*11.74,.13,32.94,2.37,.181,7.51,0xbdb8ad,.142*s)
  for(let n=0;n<4;n++)fine(s*(13.17+n*4),.122,32.62-1.33*n,4.8,.151,2.68,0xc9c4b8,s*.34)
 }
 arc(0,22.03,13.81,-.87,.87,.239,.027,0x878178,32)
 // Courtyard paving, fountain trough and planting beds, photo 227 and V3 01:32.
 box(0,.326,-22.39,30.47,.468,6.72,0xbcb3a8)
 for(let i=0;i<3;i++)box(0,.25-i*.033,-25.92-i*.428,12.75,.44-i*.1,.444,sand)
 box(-1.22,.169,-43.16,26.3,.166,35.11,0xada99d)
 for(let x=-11;x<=11;x+=5.5)fine(x,.27,-43.27,.173,.039,34.22,cream)
 for(let z=-29;z>=-59;z-=5.61)fine(-1.22,.27,z,26.03,.041,.171,cream)
 box(-.59,.448,-43,2.44,.47,15.56,0x6d7572)
 fine(-.59,.705,-43,2.056,.081,15.36,0x496966)
 for(let s of [-1,1])fine(-.59+s*1.14,.767,-43,.211,.304,15.52,0x888881)
 for(let z of [-33.33,-49.87])for(let s of [-1,1]){
  box(s*8.14,.578,z,4.52,.81,4.52,0x827b6e)
  fine(s*8.14,.97,z,4.15,.3,4.19,0x667c49)
 }
 k.finish()
}

// Teaching main building. West face measured against 实拍 123 / 124 / 21.
// The roof is identifiable in 视频 02 00:41 and in the reverse shot 03 01:34.
function mainWest8(k,poi){
 const {side,fine,box,beam,glass,pt}=k
 const f=side(-5,-2.5,-halfPI),bisque=0xd9bfa4,pale=0xe7d0b3,shade=0xb9997e
 const outline=0x634e41,steel=0x92897c,fan=0x736a60
 const spin=[],gauge=3.77
 f.box(0,.616,.041,53.21,1.073,.264,0x736f66)
 // 6 + double central bay + 6. Four panes in the centre flanked by two narrow lights.
 const trims=[0xd3b89c,0xd7bca0,0xdabfa5]
 for(let j=-7;j<=7;j++)if(j){
  const x=j*gauge
  f.box(x,11.97,.219,1.056,23.78,.549,trims[(j+7)%3])
  f.fine(x,10.04,.559,.832,19.22,.196,bisque)
  f.fine(x,19.7,.693,.391,1.32,.338,shade)
  f.fine(x,19.74,.852,.235,1.27,.158,pale)
  f.box(x,22.032,.55,.58,3.911,.693,0xdbc1a5)
  for(let y=1.26;y<20;y+=2.015)f.fine(x,y,.66,.831,.023,.02,0xae9076)
 }
 function pane(x,y,w,n,col){
  f.fine(x,y,.089,w+.162,2.33,.151,0x8c7360)
  f.glass(x,y,.177,w,2.21,.088,col)
  f.fine(x,y+.526,.245,w,.074,.121,outline)
  for(let j=0;j<=n;j++)f.fine(x+(j/n-.5)*w,y,.25,.066,2.19,.114,outline)
  f.fine(x,y-1.155,.258,w+.29,.119,.39,shade)
 }
 for(let i=0;i<6;i++){
  const y=2.576+i*4.036
  for(let j=-6;j<=6;j++)if(j){
   const x=gauge*(j+Math.sign(j)*.5)
   if(i===0&&Math.abs(j)<=2)continue
   const col=[0x5f7b87,0x859aa1,0x728d98,0x637985,0x819398][(i*7+j*11+98)%5]
   pane(x,y,i===5?1.846:2.474,i===5?2:4,col)
  }
  if(i){
   pane(0,y,3.37,5,0x798e96)
   for(const s of [-1,1])pane(2.476*s,y,.809,1,0x687f88)
  }
 }
 f.box(0,24.713,.126,54.81,1.925,1.95,0xdfc4a7)
 f.fine(0,23.755,.913,54.86,.137,.404,0x947259)
 f.fine(0,25.665,.893,54.852,.159,.674,pale)
 for(let j=-6;j<=6;j++)f.fine(j*gauge,24.73,1.109,.041,1.879,.046,0xb89b81)
 // Individual condensers are placed from the head-on reference, not a floor-wide repeat.
 const units=[[5,-11.12,.37],[5,-5.68,-.93],[5,2.27,-.83],[5,5.21,-.87],[5,13.2,-.82],[4,-23.33,-1.25],
  [4,-8.52,-1.92],[4,-9.12,-2.44],[4,5.18,-1.22],[4,9.36,-2.02],[3,-10.04,-1.35],
  [3,-2.27,-1.28],[3,1.29,-1.24],[3,4.89,-1.25],[3,12.49,-1.35],[3,24.72,-1.35],
  [2,-8.94,-1.37],[2,9.6,-1.66]]
 for(let [i,x,dy] of units){
  let y=2.576+i*4.036+dy
  f.fine(x,y,.804,.872,.697,.661,0xd0cec0)
  f.fine(x,y-.391,.711,.97,.083,.949,0x887e73)
  const [X,Z]=pt(-6.155,x-2.5)
  spin.push([X,y,Z,.565,.568,.042,.24-halfPI,fan])
  f.fine(x,y,1.193,.087,.57,.042,0xb5ada2)
  f.fine(x,y,1.193,.57,.061,.042,0xb5ada2)
 }
 batch(new A.CylinderGeometry(.5,.5,1,10).rotateX(halfPI),mat(0xffffff),spin).castShadow=false
 // Four entrance piers, wall lamps, recessed doors and the central roundel.
 f.box(0,2.87,.598,20.74,4.112,.89,0x584539)
 f.glass(0,2.871,1.085,20.43,4.021,.147,0x232e34)
 for(let j=-7;j<=7;j++){
  f.fine(j*1.415,2.873,1.194,.113,3.948,.135,outline)
  if(j%2===0)f.fine(j*1.415+.131,2.34,1.346,.056,.763,.054,0xc49b5d)
 }
 f.fine(0,3.79,1.18,20.64,.155,.152,outline)
 for(const x of [-8.39,-4.21,4.21,8.39]){
  f.box(x,2.638,5.14,1.232,4.16,1.335,bisque)
  f.fine(x,.907,5.14,1.341,.458,1.426,shade)
  f.fine(x,4.442,5.14,1.343,.317,1.432,0xc2a389)
  f.fine(x,3.176,5.851,.128,.872,.307,0x705443)
  for(let s of [-1,1]){
   f.fine(x+s*.165,3.046,6.07,.217,.362,.188,0xf4dfb6)
   f.fine(x+s*.165,2.858,6.074,.238,.11,.22,0x906646)
  }
  for(let j=0;j<6;j++)f.fine(x,1.09+j*.565,5.819,1.224,.022,.022,0xb99d80)
 }
 f.box(0,5.427,3.607,21.51,1.759,7.014,bisque)
 f.fine(0,4.63,3.612,21.68,.208,7.13,shade)
 f.fine(0,6.351,3.628,21.72,.089,7.214,shade)
 f.fine(0,6.406,3.68,21.17,.072,6.89,0x867469)
 for(let x of [-10.58,10.58])f.fine(x,6.56,3.59,.181,.398,7.11,bisque)
 for(let x=-10;x<=10;x+=2.5)f.fine(x,5.468,7.132,.031,1.622,.035,0xa98e72)
 for(const [i,glyph] of [...'诚朴雄伟树木树人'].entries()){
  const x=(i-3.5)*2.12+(i<4?-.91:.91)
  f.sign(glyph,x,5.435,7.233,1.504,1.61,'#89462c')
 }
 const stamp=[]
 for(const [z,d,c] of [[7.182,1.426,0x8e5739],[7.245,1.256,0xb88759],[7.295,1.055,0x895535]]){
  const [x,w]=pt(-5-z,-2.5)
  stamp.push([x,5.443,w,d,d,.076,.24-halfPI,c])
 }
 batch(new A.CylinderGeometry(.5,.5,1,28).rotateX(halfPI),mat(0xffffff),stamp).castShadow=false
 for(let j=0;j<6;j++)f.box(0,.163+j*.058,8.956-j*.475,21.47-j*.178,.262+j*.117,.506,0xb29e86)
 // Small shrubs on either side of the steps appear in 123 and 00:41.
 for(const s of [-1,1]){
  f.box(13.62*s,.421,6.42,4.64,.574,1.96,0xb59e86)
  f.fine(13.62*s,.915,6.42,4.357,.81,1.77,0x657a41)
  for(let q=0;q<3;q++)T.push([...pt(-10.88,s*(12.1+1.49*q)-2.5),1.122+q*.123])
  for(let q=0;q<3;q++)T.push([...pt(-9.42-q*2.1,s*(19.65+3.47*q)-2.5),4.68-.38*q])
 }
}

function mainRoof8(k){
 const {box,fine,glass,side,beam}=k
 const wall=0xd9c0a3,trim=0xe1c5aa,deck=0xc1afa0,dark=0x716a61
 function panels(x,z,y,w,d,m,n){
  for(let i=1;i<m;i++)fine(x+w*(i/m-.5),y+.031,z,.078,.077,d-.06,0x827b71)
  for(let i=1;i<n;i++)fine(x,y+.034,z+d*(i/n-.5),w-.06,.074,.082,0x887e73)
 }
 function cap(x,z,y,w,d,c,h){
  for(let s of [-1,1]){
   fine(x+w*.5*s,y+h*.5,z,.219,h,d+.266,c)
   fine(x,y+h*.5,z+d*.5*s,w,h,.228,c)
   fine(x+w*.5*s,y+h,z,.266,.078,d+.335,0x8d7d6e)
   fine(x,y+h,z+d*.5*s,w,.078,.28,0x8d7d6e)
  }
 }
 panels(4.25,-2.5,25.06,18.95,53.6,3,6)
 cap(4.25,-2.5,25.06,18.95,53.6,wall,.61)
 box(4.37,26.47,-2.5,9.49,2.82,15.39,wall)
 box(4.37,28.186,-2.5,10.21,.632,15.93,trim)
 fine(4.37,28.52,-2.5,9.84,.14,15.72,deck)
 cap(4.37,-2.5,28.59,9.88,15.74,0xa0907e,.2)
 box(4.37,28.683,-2.5,4.94,.239,7.219,0x877b70)
 fine(4.37,28.843,-2.5,4.57,.137,6.932,0x43403c)
 for(let s of [-1,1]){
  const f=side(4.37+s*4.744,-2.5,s*halfPI)
  for(const x of [-5.19,-2.18,0,2.18,5.19]){
   const w=Math.abs(x)>3?2.26:1.85
   f.glass(x,26.69,.061,w,.94,.142,0x545551)
   f.fine(x,26.69,.169,.089,1.02,.097,0x968574)
  }
  glass(4.37,26.38,-2.5+s*7.706,1.938,1.922,.163,0x5e584d)
  const z=s*48-1
  panels(-2.5,z,17.12,65.7,18.7,7,2)
  cap(-2.5,z,17.12,65.48,18.51,0xb8a491,.34)
  const joinZ=s*34.47-1.78
  panels(4.9,joinZ,15.93,10.39,11.89,2,3)
  cap(4.9,joinZ,15.91,10.27,11.53,0xbdab98,.571)
  // Connector windows are discrete, with stone piers rather than blue strips.
  const long=s>0?13.76:10.6,mid=s>0?30.975:-34.53
  for(const direction of [-1,1]){
   const f=side(4.9+5.19*direction,mid,direction*halfPI)
   for(let n=-1;n<=1;n++)for(let j=0;j<4;j++){
    const x=n*long/3,y=2.44+j*3.924
    f.glass(x,y,.042,1.6,2.195,.128,0x586d77)
    f.fine(x,y,.121,.066,2.211,.097,0x806454)
    f.fine(x,y+.636,.124,1.64,.081,.098,0x806454)
   }
   f.fine(0,15.663,.041,long+.119,1.166,.384,trim)
  }
  const ventZ=s>0?39.53:-41.05
  box(5.27,17.54,ventZ,6.79,3.183,4.16,wall)
  fine(5.27,19.11,ventZ,7.06,.219,4.59,0x9a8c7d)
  glass(1.824,17.537,ventZ,.168,1.014,2.1,0x55534e)
  for(let x of [-.48,8.57])for(let j=0;j<3;j++){
   fine(x,25.956,s*19.86-2.5+j*2,.091,1.89,.09,0xd8d7d1)
  }
 }
 // The photographed east stair joins the north connector below its roof parapet.
 for(const q of [4.36,6.74]){
  beam([q,20.007,-29.321],[q,16.043,-34.93],.206,0x999a99)
  beam([q,20.889,-29.242],[q,16.988,-34.94],.076,0xc8c9c4)
  for(let u=0;u<=6;u++)fine(q,20.378-u*.652,-29.27-u*.947,.069,.982,.069,0xacaea7)
 }
 for(let j=0;j<17;j++)fine(5.55,20.013-j*.247,-29.31-j*.351,2.44,.176,.394,0xb4b1ab)
 glass(5.55,20.82,-29.034,1.753,1.92,.117,0x5c5349)
 const z=-2.5
 panels(25.1,-1,16.96,23.78,15.08,3,2)
 cap(25.1,-1,16.96,23.7,14.98,wall,.504)
 box(16.1,18.13,z,4.91,3.31,7.515,wall)
 fine(16.1,19.86,z,5.22,.242,7.652,0x92867a)
 box(18.02,17.18,47.47,2.819,.96,2.135,0x8d8274)
 fine(18.02,17.73,47.47,2.93,.19,2.22,dark)
}

// 片三 01:20.8 至 01:25，d8dbe5cb。景石位于靠新操场一侧的浅色弧形花带。
// No inscription is inferred from the low resolution face of the stone.
function island8(){
 const k=kit(null,-80,-81,1.817),{fine,pt,surface}=k
 const rim=0xb9b7aa,colors=[0x707c33,0x839345,0x88954b,0x92a050,0x768e42]
 const hedge=[]
 for(let i=0;i<72;i++){
  const a=i*Math.PI/36,x=8.408*Math.sin(a),z=8.408*Math.cos(a)
  fine(x,.276,z,.755,.26,.23,rim,a)
 }
 // Trimmed shrubs form two lobes; the gap in front holds a pale yellow border.
 for(let i=-8;i<=8;i++)for(let j=-8;j<=8;j++){
  const x=i*.897+.142*Math.cos(i*4+j*9.15),z=j*.907+.171*Math.sin(i*19+j*3.04)
  const d=Math.hypot(x,z)
  if(d>7.775)continue
  const n=Math.sin(i*5.949+j*36.271),h0=Math.cos(1+i*13.7+j*7.47)
  const cut=Math.max(Math.abs(x)-3.537+.26*(7.6-Math.abs(z)),3.4-Math.abs(z))
  const light=cut<.22
  if(Math.hypot(x+.384,z-4.65)<1.633)continue
  const w=light?.783:.974,h=light?.678+.14*h0:1.025+.327*Math.min(1,(8.35-d)*.476)+.111*n
  const [u,v]=pt(x,z)
  hedge.push([u,h*.564+.112,v,w,h*.768,w*(1+.109*h0),n,light?(j>0?0xa4b468:0x8eaa51):colors[Math.abs(i*21+j*13)%colors.length]])
 }
 const crown=batch(new A.IcosahedronGeometry(1,0),mat(0xffffff),hedge)
 crown.castShadow=false
 const contours=[
  [[-1.61,-.69],[.93,-.82],[1.54,-.38],[1.26,.619],[.7,.855],[-1.234,.824],[-1.674,.196]],
  [[-1.387,-.69],[.931,-.645],[1.384,-.336],[1.483,.62],[.65,.865],[-1.148,.769],[-1.615,.214]],
  [[-.931,-.43],[.778,-.527],[1.169,-.101],[.714,.242],[.285,.55],[-.729,.416],[-1.19,.315]]]
 const pts=[],idx=[],rgb=[]
 const heights=[.212,1.428,2.337]
 for(let i=0;i<3;i++)for(let j=0;j<7;j++){
  const [x,z]=contours[i][j]
  pts.push([x-.535,heights[i]+(i===0?0:.206*Math.sin(j*4.732+i*2)),z+4.53])
  rgb.push([0x85867f,0x999790,0xb4b1a7][i])
  const v=i*7+j,w=i*7+(j+1)%7
  if(i)idx.push(v-7,v,w,w,w-7,v-7)
 }
 pts.push([-.525,2.438,4.47]);rgb.push(0xb8b8b0)
 for(let j=0;j<7;j++)idx.push(14+j,21,14+(j+1)%7)
 const stone=surface(pts,rgb,idx);stone.material.flatShading=true
 k.finish()
 // Trees flank the road mouths in the footage. Leave the four streets open.
 for(const [x,z,r] of [[-107,-94,5.3],[-114,-89,4.61],[-98,-105,5.93],[-94,-97,4.8],[-76,-104,3.55],[-99.44,-61.25,4.66],[-94.2,-62.47,5.3],[-89.077,-56.233,4.75],[-86.491,-45.78,4.667],[-56.031,-52.294,3.753],[-42.76,-54.198,4.57],[-69.64,-97.18,3.34]]){
  if(!T.some(([u,v])=>Math.hypot(u-x,v-z)<3.32))T.push([x,z,r])
 }
}
