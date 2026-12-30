// 教五楼 · V5 04:47 反向、V3 01:52 前方、V4 00:07 门厅、DT24-01 及照片 20、116、117、122。
// The two bars run parallel to one another. DT24 fixes their inner corner,
// the three exposed canopy edges and the direction of the entrance plaza.
function fiveAerial8(k,poi){
 const {box,glass,fine,side,surface,beam,pt}=k
 const white=0xf2f2ed,stone=0xd0d2cf,edge=0xaaafb0,shadow=0x717777
 const grey=0x909897,steel=0x676e70,windowBlue=0x3e5560,tint=0x617882
 // Blank walls with paired slit windows are visible on each end. Keep
 // shadow lines and the fine horizontal control joints independent.
 function slotWall(f,x,w,y,levels){
  for(let i=0;i<levels;i++){
   const h=y+i*3.55
   for(let j of [-.278,.278]){
    f.glass(x-w*.332,h+j,.124,w*.1,.156,.172,windowBlue)
    for(let u of [.062,.297])f.glass(x+w*u,h+j,.124,w*.223,.156,.172,windowBlue)
   }
   f.fine(x,h-1.71,.089,w-.21,.024,.052,0xb3b8b9)
  }
 }
 // North wing, central tower and exposed stairs. The former generic block
 // between the two is left open along the lake-facing wall.
 box(29.22,19.63,-10.98,52.51,39.26,21.959,white)
 box(29.22,39.454,-10.98,52.92,.427,22.222,0xb6b5ae)
 box(21.49,20.433,3.308,16.24,40.866,10.071,white)
 box(16.408,20.57,4.32,6.305,41.14,9.633,0xe4e6e5)
 const rear=side(25.39,-21.979,Math.PI)
 // The 10 bays form recessed continuous window bands at the rear. The long
 // bar visible *behind* it has the extra bank of passive floor rails.
 function ribbons(f,len,cols,n,step=3.55){
  for(let i=0;i<n;i++){
   let y=2.21+i*step
   f.glass(0,y,.124,len,2.968,.211,0x456071)
   f.fine(0,y+.37,.251,len,.112,.167,edge)
   for(let b=0;b<cols;b++){
    const x=len*((b+.5)/cols-.5)
    for(let j=-2;j<=2;j++)f.fine(x+j*.168*len/cols,y,.271,.066,2.836,.149,steel)
    if(i<10&&(b+2*i)%3!==1){
     f.box(x+.7,y-.57,.604,.894,.573,.646,0xc1c7c5)
     f.fine(x+.7,y-.57,.94,.675,.411,.064,0x777c7a)
    }
   }
   f.box(0,y-1.641,.455,len+.282,.586,1.527,white)
   f.fine(0,y-1.34,1.16,len,.083,.147,0x969ea0)
   for(let y0 of [-1.19,-.81,-.49])f.fine(0,y+y0,1.112,len,.052,.065,grey)
   for(let b=0;b<=cols*5;b++)f.fine((b/(cols*5)-.5)*len,y-.89,1.164,.04,.84,.048,steel)
  }
  for(let b=0;b<=cols;b++){
   let x=(b/cols-.5)*len
   f.fine(x,19.62,.503,b===0||b===cols?.466:.259,39.032,1.19,white)
  }
  f.box(0,39.17,.549,len+.336,.873,1.563,white)
 }
 ribbons(rear,41.225,10,11)
 // V5 04:47. The long ribbon continues almost to the stair, without
 // the second blind panel formerly between the pavilion and the core.
 const water=side(-30,5.343,Math.PI)
 ribbons(side(-14.46,5.35,Math.PI),54.676,12,11)
 for(let j=0;j<11;j++){
  const y=j*3.55+2.095
  for(let x of [12.96,19.61]){
   water.glass(x,y,.683,.787,2.989,.185,windowBlue)
   water.fine(x,y+.42,.81,.813,.12,.097,edge)
  }
  for(let dy of [-.283,.283])for(let t of [-1,1])
   water.glass(23.189+1.476*t,y+dy,.614,2.601,.157,.178,windowBlue)
  water.fine(19.25,y-1.554,.605,14.451,.038,.053,stone)
 }
 water.box(19.17,20.438,.228,14.528,40.876,.681,white)
 for(let i=0;i<8;i++){
  const u=-43.5+i*9.693
  box(u,4.135,30.047,1.04,8.32,1.332,white)
  fine(u,8.315,30.058,1.042,.187,1.39,edge)
 }
 for(let i=0;i<6;i++)water.box(10.525-i*9.101,3.906,1.206,.734,7.86,1.835,white)
 // Tree belts on the road side and beside the building follow the plan
 // in the rotated satellite crop. Leave the forecourt and steps clear.
 for(let i=0;i<11;i++){
  const u=-53.4+6.641*i
  T.push([...pt(u,39.74+Math.sin(i*2.66)*1.14),5.227+.67*Math.cos(i*2)])
  T.push([...pt(u+2.54,47.44+.88*Math.cos(i*5)),5.4+.95*Math.sin(i*3.55)])
 }
 for(let i=0;i<5;i++)T.push([...pt(-65.7+2*Math.sin(i),2.61+i*8.43),5.067])
 for(const [x,z,r] of [[-55,1.02,2.7],[-43,1.53,3.6],[-30,1.562,3.298],[-19.7,1.631,3.5],[-14.7,.59,3.7],[-10.6,-1.8,3.3],[-9.4,-10.65,4.7],[-8.3,-18.534,5.06],[61.3,1.45,4.411],[65.6,6.72,4.054],[65.4,13.9,3.087],[65.9,-8.95,3.761]])
  T.push([...pt(x,z),r])

 // A high end wall cuts off the bands at the stair flight. At its far end
 // a rectangular opening in the parapet is clear against the sky in 117.
 box(51.29,21.15,-15.829,8.612,42.3,12.935,white)
 box(51.25,42.469,-15.82,8.92,.352,13.32,0x9b9b95)
 for(let i=0;i<12;i++){
  let y=i*3.55+2.02
  glass(53.58,y,-22.36,.676,2.481,.22,windowBlue)
  glass(55.65,y,-19.5,.176,2.611,.692,windowBlue)
  for(let h of [-.29,.29])glass(55.62,y+h,-15.16,.171,.144,4.55,windowBlue)
 }
 for(let x of [48.15,55.07])box(x,42.44,-21.98,.941,5.01,.935,white)
 box(51.64,44.848,-21.98,7.932,.738,.98,white)
 box(55.1,44.85,-12.14,.88,.74,20.05,white)
 box(55.1,42.11,-2.48,.88,5.88,.991,white)
 // At the eastern end the stairs turn back outside the facade, bounded by a wall.
 for(let i=0;i<11;i++){
  const y=.47+i*3.55
  box(56.416,y,-5.85,2.711,.316,6.185,stone)
  fine(57.722,y+.579,-5.873,.148,.85,6.075,edge)
  for(let j=0;j<2;j++){
   const s=j?1:-1
   beam([55.71+1.19*j,y+.36,-5.827+2.684*s],[55.71+1.19*j,y+1.846,-5.827-2.684*s],.22,0x999e9e)
  }
 }
 box(57.72,20.391,-9.063,.632,40.51,.875,white)
 box(57.72,20.4,-2.557,.631,40.79,.841,white)
 // South-facing front of the short bar, with the framed end and two window
 // rhythms. The first two floors are partly behind the entrance canopy.
 const front=side(0,.021,0)
 for(let i=0;i<11;i++){
  const y=2.22+3.55*i
  front.glass(37.376,y,.086,14.21,2.906,.192,0x314a57)
  front.box(37.376,y-1.527,.712,14.38,.656,1.807,white)
  front.fine(37.376,y+.493,.21,14.17,.124,.197,grey)
  for(let n=0;n<12;n++)front.fine(30.52+n*1.251,y,.303,.096,2.93,.206,edge)
  for(let n=0;n<3;n++){
   const x=32.79+n*4.592
   if(i!==10)front.fine(x+.886,y-.639,.679,.947,.62,.762,0xcccbc4)
  }
  for(let j=0;j<=15;j++)front.fine(30.302+j*.937,y-.76,1.555,.047,.869,.064,steel)
  for(let h of [-1.02,-.369])front.fine(37.356,y+h,1.543,14.115,.074,.092,steel)
  for(let x of [46.55,50.1,53.236]){
   const w=x>52?1.846:3.181
   front.glass(x,y,.293,w,2.233,.217,tint)
   front.fine(x,y+.468,.429,w,.077,.109,0x9b9c9c)
   for(let q of [-.235,0,.235])front.fine(x+q*w,y,.432,.07,2.24,.124,0xb0b09f)
   front.fine(x,y-1.179,.372,w+.22,.098,.563,edge)
  }
 }
 for(let x of [30.213,34.91,39.56,44.45,51.958,54.795])front.box(x,19.98,.642,.423,39.755,1.389,white)
 front.box(49.852,39.263,.316,10.59,2.31,1.568,white)
 for(let i=0;i<2;i++)front.glass(48.621,39.36-i*.454,1.169,7.266,.17,.142,windowBlue)
 for(let x of [53.628,55.106])front.box(x,40.937,.09,.594,2.87,.752,white)
 // Short west gable and exposed portion of the court. V5 06:11.
 const lakeEnd=side(2.936,-10.98,-halfPI)
 for(let i=0;i<11;i++){
  let y=2.18+3.55*i
  lakeEnd.glass(-5.2,y,.132,1.378,2.16,.186,windowBlue)
  lakeEnd.glass(-7.39,y,.132,1.188,2.16,.186,windowBlue)
  lakeEnd.fine(0,y-1.551,.124,21.432,.026,.043,edge)
 }
 const longWall=side(30.42,18.568,halfPI)
 slotWall(longWall,0,18.922,2.06,11)
 // A narrow stack of open landings at the corner beside the slit wall.
 for(let i=0;i<11;i++){
  const y=.527+3.55*i
  box(28.582,y,28.812,3.378,.235,1.838,stone)
  fine(28.563,y+.513,29.731,3.252,.849,.121,edge)
  fine(28.563,y+.968,29.783,3.283,.061,.136,steel)
  for(let q=0;q<=6;q++)fine(26.931+q*.544,y+.649,29.742,.034,.627,.072,steel)
  glass(28.611,y+1.87,28.098,2.74,2.531,.22,windowBlue)
 }
 box(26.827,19.846,28.913,.322,39.31,1.978,white)
 box(30.248,19.818,28.739,.376,39.494,2.092,white)
 // Cap and glazed vertical joint at the inside corner.
 box(24.648,22.365,4.051,10.954,44.624,9.968,white)
 const tower=side(30.205,4.173,halfPI)
 tower.glass(0,22.74,.063,6.065,42.97,.232,0x254153)
 for(let i=0;i<27;i++)tower.fine(0,1+i*1.604,.226,6.061,.085,.147,0x6b7d82)
 for(let i=-3;i<=3;i++)tower.fine(i*.919,22.06,.232,.097,42.33,.13,0x71838e)
 for(let s of [-1,1])tower.box(3.278*s,22.321,.31,.722,44.56,.891,white)
 for(let i=-2;i<=2;i++)tower.fine(i*.963,42.53,.395,.425,3.493,.383,0xbfc4c2)
 box(24.65,46.15,4.041,10.117,3.83,9.53,0x34434c)
 for(let i=0;i<10;i++)fine(24.65,44.544+i*.377,4.041,10.577,.162,9.911,steel)
 for(let i=0;i<14;i++){
  const a=i-7,b=i-6,ya=49.55-.023*a*a,yb=49.55-.023*b*b
  surface([[24.66+a,ya,-1.31],[24.66+a,ya,9.484],[24.66+b,yb,9.484],[24.66+b,yb,-1.31]],0x899498,[0,1,2,0,2,3])
  for(let z of [-1.31,9.484])beam([24.66+a,ya,z],[24.66+b,yb,z],.236,white)
 }
 for(let z=-1.26;z<9.42;z+=1.24)beam([17.67,48.32,z],[31.625,48.32,z],.133,steel)
 fiveEntrance8(k)
 fiveRoof8(k)
}

// The sloping diamond panes and chamfers are based on the plan visible
// in DT24-01. All coordinates are in the teaching block reference frame.
function fiveEntrance8(k){
 const {box,beam,fine,side,surface}=k
 const steel=0x767f85,shadow=0x4e555a,trim=0xaaa9a2
 const roof=[[27.8,-3.42],[43.51,-3.42],[43.51,4.337],[31.754,15.62],[24.591,15.62],[24.591,5.418]]
 const hall=[[28.71,-2.71],[41.541,-2.71],[41.541,3.518],[30.828,13.702],[26.285,13.702],[26.285,5.512]]
 const xy=(points,y)=>points.map(([x,z])=>[x,y,z])
 const tri=[0,1,2,0,2,3,0,3,4,0,4,5]
 surface(xy(roof,7.137),0x919597,tri)
 surface(xy(roof,6.576),0x525a5e,tri)
 surface(xy(hall,1.017),0x938e85,tri)
 for(let n=1;n<=3;n++){
  const [x1,z1]=hall[n],[x2,z2]=hall[n+1],cx=(x1+x2)/2,cz=(z1+z2)/2
  const L=Math.hypot(x1-x2,z1-z2),f=side(cx,cz,-Math.atan2(z2-z1,x2-x1)+Math.PI)
  const [a,b]=roof[n],[c,d]=roof[n+1]
  surface([[a,6.575,b],[a,7.141,b],[c,7.141,d],[c,6.575,d]],0x899195,[0,1,2,0,2,3])
  beam([a,7.123,b],[c,7.123,d],.144,0xbac1c1)
  f.box(0,.531,-1.581,L+.142,.981,3.39,0x8b847a)
  f.glass(0,3.782,-.13,L+.04,5.88,.387,0x293d49)
  const bays=Math.ceil(L/1.38)
  for(let j=0;j<=bays;j++)f.fine((j/bays-.5)*L,3.899,.115,.079,5.906,.181,0x7e8d94)
  for(let i=0;i<9;i++){
   const y=1.133+i*.617
   f.fine(0,y,.135,L,.087,.183,steel)
   if(y>4)f.fine(0,y+.307,.34,L+.11,.087,.521,0x949697)
  }
  for(let s of [-1,1]){
   f.box(s*(L*.5-.34),3.85,.191,.294,5.821,.322,0xb9b9b3)
   if(n===2){
    f.box(s*4.341,3.751,.156,.392,5.536,.335,0x535e60)
    f.glass(s*2.11,2.45,.238,3.661,2.989,.165,0x253844)
    for(let j=-1;j<=1;j++)f.fine(s*2.11+j*1.807,2.364,.365,.102,3.142,.069,0xbcc1bd)
    for(let j of [-.205,.205])f.fine(s*2.11+j,2.344,.451,.056,.872,.082,0xd9deda)
   }
  }
  if(n===2){
   f.fine(0,4.051,.331,8.244,.241,.297,0x9faaa7)
   for(let j=0;j<6;j++){
    const h=1.017-j*.146
    f.box(0,h/2,.009+.475*j,L+.261+j*.24,h,.499,j%2?0xc4b8a6:0xb6ad9e)
    f.fine(0,h,.225+.475*j,L+.261+j*.24,.03,.074,0xe5e0d6)
   }
   for(let j=-4;j<=4;j++)f.fine(j*1.701,6.259,1.283,.11,.116,2.418,shadow)
  }
 }
 // A grid of individually peaked panes. Close half modules at the
 // slanting edge of the canopy. The glass needs no satellite texture.
 let pts=[],colors=[],idx=[]
 const push=(v,c)=>{pts.push(v);colors.push(c);return pts.length-1}
 for(let i=0;i<6;i++)for(let j=0;j<6;j++){
  if(i+j>6)continue
  const u=26.193+i*2.408,v=-1.421+j*2.414
  const verts=[[u,7.249,v],[u+2.38,7.249,v],[u+2.38,7.249,v+2.386],[u,7.249,v+2.386]]
  if(i+j===6)verts.splice(2,1)
  const peak=[u+(i+j===6?.761:1.19),i+j===6?7.634:7.923,v+(i+j===6?.753:1.193)]
  verts.forEach((p,b)=>{
   const q=verts[(b+1)%verts.length],c=[0x93aeb8,0xd0dbda,0x8ba0a4,0xb6c7ca][b]
   idx.push(push(p,c),push(peak,c),push(q,c))
   beam(p,q,.073,shadow);beam(p,peak,.054,steel)
  })
 }
 surface(pts,colors,idx)
 // Set the diagonal edge detail in the same plane as the lobby.
 for(let j=-4;j<=4;j++){
  const f=side(37.56,10.044,.765)
  f.fine(j*1.73,6.918,.071,.03,.478,.159,shadow)
  f.fine(j*1.73,7.189,-1.834,.042,.046,3.793,trim)
 }
}
function fiveRoof8(k){
 const {fine,box,glass,beam}=k
 const wall=0xf0f1ee,edge=0xaeb3b1,roof=0xb4aba0,dark=0x757975
 function parapet(x,z,w,d,y){
  for(let s of [-1,1]){
   fine(x,y+.323,z+s*d/2,w,.724,.195,wall)
   fine(x+w*s/2,y+.323,z,.194,.714,d,wall)
   fine(x,y+.726,z+s*d/2,w+.19,.082,.231,edge)
   fine(x+w*s/2,y+.723,z,.216,.079,d,edge)
  }
 }
 // On the long bar the open middle of the roof is conspicuously bare.
 fine(-13.08,39.949,16.757,86.53,.113,22.38,0xc7b69e)
 parapet(-13.08,16.757,86.53,22.41,39.986)
 for(let i=0;i<9;i++)fine(-53.03+9.946*i,40.031,16.73,.061,.05,21.481,0xa39383)
 for(let j=0;j<3;j++)fine(-13.45,40.031,11.22+5.46*j,85.615,.051,.062,0xa89b8b)
 box(-48.835,41.381,10.01,14.858,3.14,11.265,wall)
 box(-48.837,42.859,10.11,14.065,.14,10.31,roof)
 parapet(-48.836,10.11,14.641,10.91,42.97)
 for(let s of [-1,1])box(-49.385+s*6.04,42.808,6.271,1.183,4.921,.955,wall)
 box(-45.213,43.15,6.267,7.086,3.519,.986,wall)
 box(-55.36,43.432,11.365,1.171,3.98,11.162,wall)
 box(-55.36,44.888,18.492,1.17,1.315,5.157,wall)
 box(-55.36,42.253,21.265,1.17,6.277,.736,wall)
 box(-49.385,45.045,6.271,13.18,1.101,.991,wall)
 // The recess below the dark tower cap and its paired supports, V3 01:52.
 box(24.461,42.413,9.05,7.29,4.271,.287,wall)
 for(let x of [21.546,26.72])box(x,41.019,9.987,.359,2.094,1.992,wall)
 box(24.1,42.087,10.353,7.191,.246,2.91,edge)
 for(let j of [-.236,.244])fine(24.87,43.591+j,9.244,2.473,.172,.133,0x464d52)
 for(let j=0;j<=8;j++){
  const u=-38.87+j*7.42
  box(u,38.387,28.906,.358,2.719,2.129,wall)
  fine(u+2.751,37.222,29.803,4.597,.293,1.32,edge)
  for(let n of [-1,1]){
   fine(u+2.785+n*2.076,38.173,29.363,.207,1.945,.991,wall)
   fine(u+2.785+n*1.173,37.979,29.521,1.223,1.217,.917,0xd8d6ce)
   fine(u+2.785+n*1.173,37.991,30.036,.996,1.021,.113,0x737a7a)
  }
 }
 // Small brackets and vents are confined to the end and short wing in 04:47.
 for(let x of [12.009,13.506])fine(x,40.451,20.317,1.306,.879,1.217,0x768269)
 for(const [x,z] of [[37.18,-11.764],[5.81,-18.27],[11.11,-15.19],[43.853,-15.44]]){
  box(x,40.197,z,1.618,1.031,1.26,0xcdd0cb)
  fine(x,40.721,z,1.35,.09,1.013,dark)
 }
 parapet(29.213,-10.99,52.462,21.967,39.661)
 box(29.113,39.729,-10.945,51.97,.085,21.607,roof)
 for(let q=0;q<4;q++){
  const u=6.12+2.393*q
  for(let z of [-4.2,-7.42]){
   fine(u,40.404,z,1.991,1.261,1.831,0xd9dad6)
   fine(u,41.071,z,1.543,.1,1.432,dark)
  }
  fine(u,40.57,-20.632,1.863,1.525,1.618,0xdce0de)
  fine(u,41.35,-20.632,1.432,.106,1.12,0x666e70)
 }
 for(let u of [35.3,38.46,41.62,44.78]){
  fine(u,40.52,-19.493,1.91,1.577,1.78,wall)
  fine(u,40.563,-20.414,1.58,1.24,.125,edge)
  fine(u,40.646,-6.4,1.6,1.686,2.591,0xa0a3a2)
 }
 for(let z of [-19.42,-3.1])fine(26.382,39.964,z,37.851,.39,.293,edge)
 box(37.32,40.938,-4.74,6.67,2.69,4.11,wall)
 fine(37.32,42.226,-4.74,6.36,.157,3.88,0x9c9c97)
 for(let s of [-1,1])fine(23.1,40.25,-17.209+s*.7,20.46,.14,.146,dark)
}
