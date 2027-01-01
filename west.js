// The stone guardians, tiled piers and gate house share a local frame.
// Positive Z points out across Longpan Road, positive X is the south pier.
function westGate(){
 place([[-797,158]],'西门',17.5,'树人路 · 龙蟠路入口')
 const poi=places.at(-1),k=kit(poi,-797,158,-1.29)
 const amber=0xdc7731,ridge=0xed8c39,clay=0xbf5b2d,ox=0x763931
 const wall=0xead7b8,red=0xb48378,bone=0xeee9db,gray=0xb4b6b7
 function roof(x,z,w,d,y,rise){
  const a=w/2,b=d/2,L=Math.max(.09,a-b*.82)
  // Tile courses radiate from the ridge down four gently swept planes.
  function eave(i,t,v){
   const corners=[[-a,-b],[a,-b],[a,b],[-a,b]]
   const p=corners[i],q=corners[(i+1)%4]
   const u=p[0]*(1-t)+q[0]*t,h=p[1]*(1-t)+q[1]*t
   const X=Math.sign(p[0])*L*(1-t)+Math.sign(q[0])*L*t
   const flare=.46*Math.pow(Math.abs(t*2-1),4)*(1-v)**2
   return [x+u*(1-v)+X*v,y+rise*(.55*v+.45*v*v)+flare,z+h*(1-v)]
  }
  const points=[],indices=[],colors=[]
  for(let i=0;i<4;i++){
   const N=Math.ceil((i%2?d:w)/.33),M=5
   for(let j=0;j<N;j++){
    const t=j/N,l=(j+1)/N
    for(let v=0;v<M;v++){
     const P=eave(i,t,v/M),Q=eave(i,l,v/M),U=eave(i,l,(v+1)/M),V=eave(i,t,(v+1)/M),n=points.length
     points.push(P,Q,U,V)
     colors.push(clay,amber,amber,clay)
     indices.push(n,n+3,n+1,n+1,n+3,n+2)
     k.beam(P,V,.096,j%3==0?ridge:0xe58233)
    }
    const P=eave(i,t,0),Q=eave(i,l,0)
    k.beam(P,Q,.162,clay)
    k.beam([P[0],P[1]-.21,P[2]],[Q[0],Q[1]-.21,Q[2]],.281,ox)
    let A=[P[0],P[1]-.342,P[2]],B=[x+(P[0]-x)*.72,y-.45,z+(P[2]-z)*.72]
    k.beam(A,B,.129,ox)
   }
   for(let j=0;j<5;j++)k.beam(eave(i,0,j/5),eave(i,0,(j+1)/5),.236,ridge)
  }
  k.surface(points,colors,indices)
  k.box(x,y-.42,z,w-.48,.32,d-.5,bone)
  k.box(x,y+rise+.05,z,2*L+.47,.25,.37,ridge)
  for(let s of [-1,1])k.box(x+s*L,y+rise+.22,z,.49,.38,.41,amber)
 }
 for(const s of [-1,1]){
  const x=s*14.67
  k.box(x,1.22,0,8.85,2.29,6.96,gray)
  k.box(x,.54,0,9.03,.81,7.25,0x9b9e9e)
  k.box(x,2.46,0,9.15,.28,7.33,0xd1d1c9)
  k.box(x,6.54,0,8.61,8.04,6.5,wall)
  k.box(x,10.64,0,8.41,1.41,6.25,0xd8d6cb)
  k.box(x,9.82,0,8.81,.19,6.75,0xddc6a7)
  for(const t of [-1,1]){
   k.box(x+t*4,6.43,0,.3,7.89,6.89,0xebd6b3)
   k.box(x,6.47,t*2.93,8.99,7.96,.31,0xe9d6b9)
  }
  for(let side=0;side<4;side++){
   let f=k.side(x,0,side*halfPI),w=side%2?6.5:8.61,off=side%2?4.305:3.25
   for(let i=0;i<=27;i++)f.fine(0,2.62+.27*i,off+.005,w,.015,.026,0xc8af94)
   for(let u=-w/2+.1;u<w/2;u+=.269)f.fine(u,6.28,off+.009,.014,7.4,.025,0xc8af94)
  }
  roof(x,0,13.11,10.5,11.51,1.24)
  k.box(x,5.35,3.42,5.97,3.19,.22,red)
  k.fine(x,5.35,3.54,5.66,2.91,.026,0xbe8e7e)
  if(s>0){
   k.sign('南京林业大学',x,5.36,3.583,5.43,1.13,0,'#ffdda1')
   k.box(x-3.91,4,3.54,1.04,.59,.066,0x1d5f87)
   k.sign('159',x-3.91,4,3.598,.84,.43,0,'#f9f8eb')
  }else{
   k.sign('NANJING',x,5.79,3.58,2.62,.57,0,'#ffe2a2')
   k.sign('FORESTRY  UNIVERSITY',x,4.91,3.58,5.59,.53,0,'#ffe2a2')
  }
  const u=28.46*s
  k.box(u,2.38,-1.37,21.14,4.51,5.48,bone)
  k.box(u,.54,-1.37,21.25,.83,5.64,gray)
  for(let j=0;j<5;j++)k.fine(u,1.08+.66*j,1.406,21.04,.046,.037,0xc1beb4)
  for(let a of [20.32,22.57,34.96,37.33]){
   k.box(a*s,2.12,1.54,1.87,3.89,.31,0x55463f)
   k.glass(a*s,2.49,1.72,1.62,2.72,.1,0x42616e)
   k.fine(a*s,2.41,1.81,.081,2.88,.067,0x987355)
  }
  roof(u,-1.4,22.98,7.81,4.85,1.12)
  // Low rails separate the pedestrian lane and the central driveway.
  for(let a of [4.97,9.27]){
   const x=a*s
   for(let j=0;j<41;j++){
    const z=-8+j*.51
    k.fine(x,.65,z,.071,.82,.067,j%2==1?0xd8ddd9:0x678fb1)
    if(j%8==0){
     k.fine(x,.69,z,.136,1.03,.144,0xe8e9e1)
     k.fine(x,.261,z,.33,.16,.5,0x666a69)
    }
   }
   for(let y of [.4,1.04])k.fine(x,y,2.2,.081,.073,20.46,0xeaece8)
  }
 }
 carveLions(k,poi)
 k.finish()
}

// Each guardian is a cluster of carved volumes, rather than a camera-facing image.
// Ellipsoid and torus instances retain their silhouettes in the side views.
function carveLions(k,poi){
 const shapes=[[],[],[]],limestone=0xe9e4d8,light=0xf5efe1,shadow=0xc9c6bb,groove=0x9b9c95,deep=0x535654
 const axis=new A.Quaternion().setFromAxisAngle(new A.Vector3(0,1,0),-1.29)
 for(let s of [-1,1]){
  let x=14.39*s,z=7.95
  for(const [y,w,h,d,col] of [[.306,3.87,.29,4.25,0xad6555],[.526,2.74,.24,3.14,limestone],[.735,2.52,.26,3.02,light],[.99,2.36,.28,2.85,shadow],[1.28,2.38,.32,2.92,limestone],[1.506,2.56,.16,3.03,light],[1.644,2.65,.16,3.12,limestone],[1.839,2.5,.24,2.99,light]]){
   k.box(x,y,z,w,h,d,col)
  }
  function sculpt(type,u,y,v,a,b,c,col,rx=0,ry=0,rz=0){
   const [px,pz]=k.pt(x+s*u,z+v)
   const q=new A.Quaternion().setFromEuler(new A.Euler(rx,ry*s,rz*s,'YXZ')).premultiply(axis)
   shapes[type].push([new A.Vector3(px,y,pz),q,new A.Vector3(a,b,c),col])
  }
  const E=(...args)=>sculpt(0,...args),ring=(...args)=>sculpt(1,...args),fang=(...args)=>sculpt(2,...args)
  for(let side of [-1,1]){
   for(let j=-3;j<=3;j++)E(.32*j,1.212,side*1.449,.157,.207,.069,light)
   for(let j=-4;j<=4;j++)E(side*1.182,1.16,j*.304,.062,.213,.148,light)
   for(let j=-3;j<=3;j++)E(.321*j,.796,side*1.517,.139,.118,.039,limestone)
  }
  // Seated haunches, arched back and tail with a curled tip.
  E(0,2.68,-.37,.825,.872,.931,limestone,.19)
  E(0,3.16,.101,.81,1.07,.762,limestone,.275)
  E(0,3.64,.355,.735,.704,.671,limestone)
  E(.48,2.7,-1.01,.23,.596,.23,limestone,-.32,0,-.28)
  ring(.65,3.19,-1.12,.35,.36,.74,light,0,.25)
  E(.65,3.19,-1.12,.253,.241,.158,shadow)
  for(let t of [-1,1]){
   E(t*.572,2.446,-.494,.48,.608,.627,light,.14)
   E(t*.704,2.126,-.122,.361,.213,.558,limestone)
   E(t*.566,2.967,.55,.297,.679,.348,limestone,-.233,0,t*.176)
   const y=t<0?2.79:2.183
   E(t*.541,t<0?2.913:2.506,.822,.257,t<0?.322:.486,.251,light,-.165)
   E(t*.532,y,1.016,.353,.207,.384,limestone)
   for(let i=-1;i<=1;i++)E(t*.532+i*.192,y-.036,1.291,.126,.138,.177,light,-.25)
   for(let i=0;i<4;i++)E(t*(.72+i*.029),3.67-i*.18,.46-i*.02,.165,.196,.285,light,.33)
  }
  E(-.517,2.341,1.03,.383,.383,.383,limestone)
  for(let y of [-.785,0,.785])ring(-.517,2.341,1.03,.384,.384,.34,light,y,.38)
  for(let i=0;i<9;i++){
   const a=i*.32-.99
   E(-.52+.365*Math.sin(a),2.337+.26*Math.cos(a),1.24,.062,.062,.052,shadow)
  }
  // Collar, raised relief and bell.
  ring(0,3.52,.178,.885,.899,.67,shadow,1.22)
  ring(0,3.59,.178,.885,.907,.61,light,1.22)
  for(let i=-4;i<=4;i++)E(.172*i,3.323+.023*i*i,.975-.024*i*i,.105,.142,.081,light)
  E(0,3.157,1.01,.186,.19,.126,shadow)
  ring(0,3.157,1.135,.142,.149,.4,light)
  E(0,3.157,1.148,.074,.074,.035,limestone)
  E(0,4.033,.361,.869,.824,.743,limestone)
  // Tiered snail-shell curls, ears and chin locks.
  for(let layer=0;layer<4;layer++){
   const y=3.731+.274*layer,r=[.765,.856,.785,.581][layer]
   for(let i=0;i<15;i++){
    let a=(i/15*2-.998)*Math.PI+.147*(layer%2)
    if(Math.abs(a)<(layer==3?.51:.94))continue
    const u=r*Math.sin(a),v=.33+r*Math.cos(a)*.928
    E(u,y,v,.192,.199,.206,shadow)
    E(u+.052*Math.sin(a),y+.05,v+.052*Math.cos(a),.19,.181,.19,light)
    ring(u+.191*Math.sin(a),y+.055,v+.191*Math.cos(a),.111,.103,.245,limestone,-.19,a)
    E(u+.224*Math.sin(a),y+.057,v+.224*Math.cos(a),.046,.047,.047,light)
   }
  }
  for(let j=-2;j<=2;j++){
   const x=.227*j
   E(x,4.809-.041*j*j,.521,.167,.161,.18,light)
   E(.102*j,3.542-.018*Math.abs(j),1.041,.119,.242,.118,limestone,-.53)
  }
  for(let t of [-1,1]){
   E(t*.787,4.476,.599,.266,.231,.169,light,.21,t*.5,t*.46)
   E(t*.798,4.471,.751,.139,.101,.054,shadow,0,t*.5,t*.46)
   E(t*.359,4.219,.999,.259,.22,.15,groove)
   E(t*.36,4.197,1.06,.194,.175,.159,light)
   E(t*.328,4.197,1.203,.098,.103,.074,deep)
   E(t*.294,4.223,1.265,.025,.026,.022,light)
   E(t*.345,4.409,1.081,.431,.131,.191,light,0,0,t*.282)
   E(t*.63,4.481,1.043,.156,.163,.142,limestone)
   ring(t*.64,4.504,1.158,.099,.105,.22,light)
   E(t*.545,3.978,.99,.241,.174,.168,light,0,0,t*.67)
  }
  E(0,3.684,1.017,.511,.197,.267,limestone)
  E(0,3.816,1.169,.478,.192,.206,deep)
  E(0,3.727,1.301,.244,.059,.108,0xad9e8e)
  for(let t of [-1,1]){
   E(t*.23,3.991,1.205,.324,.17,.229,light,0,0,t*.119)
   fang(t*.306,3.862,1.355,.064,.208,.074,light,Math.PI)
   E(t*.418,3.899,1.092,.167,.144,.145,limestone)
   for(let j=0;j<3;j++)E(t*(.235+j*.073),3.989+.021*j,1.423-.013*j,.018,.018,.016,groove)
  }
  E(0,4.154,1.136,.201,.163,.231,limestone)
  E(0,4.109,1.33,.239,.128,.137,0xbebbb1)
  for(let t of [-1,1])E(t*.119,4.101,1.445,.049,.037,.031,deep)
 }
 const geos=[new A.SphereGeometry(1,14,10),new A.TorusGeometry(1,.186,7,19),new A.ConeGeometry(1,1,12)]
 shapes.forEach((list,i)=>{
  const m=new A.InstancedMesh(geos[i],mat(0xffffff),list.length)
  list.forEach(([p,q,v,c],j)=>{m.setMatrixAt(j,new A.Matrix4().compose(p,q,v));m.setColorAt(j,new A.Color(c))})
  m.name='西门双狮';m.poi=poi;m.castShadow=m.receiveShadow=true;scene.add(m);specialPick.push(m)
 })
}

// North entrance and the projecting glazed corner are visible simultaneously
// from outside the gate. The lower return is set back behind the tall wing.
function informationHall(k){
 const wall=0xd6d9da,tile=0xc1c6ca,trim=0xe0e2e0,shade=0x727b81,glass=0x27556b
 k.box(0,14.06,6.5,49.8,28.04,34.43,wall)
 k.box(-14,13.99,-16.91,21.84,27.97,14.02,wall)
 k.box(10.49,9.43,-17.19,26.42,18.63,13.37,0xe0e3e1)
 k.box(0,28.19,6.5,50.02,.29,34.97,tile)
 k.box(-14,28.19,-16.94,22.02,.29,14.12,tile)
 k.box(3.2,29,3.64,16.13,1.8,9.1,0xc4c9c9)
 k.box(10.49,18.96,-17.19,26.54,.42,13.51,0xafb5b6)
 for(let [u,v,a,len] of [[0,23.78,0,50],[-24.91,0,-halfPI,47.69]]){
  const f=k.side(u,v,a)
  // The same blue curtain wall turns the northwest corner.
  const dir=a==0?-1:1,C=dir*(len/2-4.09)
  for(let i=0;i<=35;i++)f.fine(0,.15+i*.8,.018,len,.027,.037,0xa7acb0)
  for(let i=.48;i<len;i+=1.019)f.fine(-len/2+i,14.15,.02,.028,27.98,.039,0xb6b9b9)
  for(let j=0;j<6;j++){
   const y=2.61+3.69*j
   f.box(0,y,.119,26.65,3.64,.39,0xbcc2c5)
   const count=a==0?7:6,step=26.6/count
   for(let i=0;i<count;i++){
    const x=(i-(count-1)*.5)*step
    f.glass(x,y,.35,step*.625,2.32,.18,0x465c67)
    f.fine(x,y+.21,.46,step*.64,.118,.1,shade)
    f.fine(x,y,.46,.125,2.4,.1,shade)
    f.fine(x,y-1.41,.56,step,1.03,.64,wall)
    f.box(x-step/2,y,.47,step*.34,3.72,1.22,trim)
   }
   f.box(13.27,y,.47,.89,3.72,1.22,trim)
   f.glass(15.13*dir,y,.139,.48,1.11,.31,0x394345)
  }
  for(let i=-7;i<=7;i++){
   const x=i*1.71
   f.glass(x,24.46,.166,.94,2.23,.41,0x405767)
   f.fine(x,25,.4,.97,.089,.12,shade)
   f.fine(x,24.47,.395,.069,2.32,.08,shade)
  }
  f.box(0,22.76,.5,27.44,.91,1.23,trim)
  for(let j=0;j<7;j++){
   const y=4.18+j*2.88
   f.glass(C,y+1.44,.572,8.35,2.9,1.27,glass)
   f.fine(C,y,1.28,8.7,.28,1.24,0x364650)
   for(let i=0;i<=4;i++)f.fine(C-4.14+i*2.07,y+1.45,1.244,.116,2.96,.16,0x465860)
  }
  f.box(C,24.34,1.21,8.69,.38,1.33,0x4c555a)
  f.box(C,4.03,1.67,9.1,.37,3.86,0x4d5a60)
 }
 const front=k.side(0,23.8,0)
 for(let i=0;i<5;i++)front.fine(0,.28+i*.143,3.19-i*.48,16.12,.18,3.11,0xc6c4bc)
 front.box(0,5.09,1.94,15.45,.37,5.21,0x424e52)
 front.glass(0,2.69,1.29,12.59,3.84,.33,0x325366)
 for(let i=-2;i<=2;i++)front.fine(i*2.42,2.67,1.49,.177,3.87,.17,trim)
 front.box(0,5.5,4.45,15.07,.94,.18,0x465961)
 front.sign('信息科学与技术学院',0,5.53,4.58,10.04,.81,'#f9f7df')
 for(const [x,z,a,w,n] of [[24.91,6.51,halfPI,34,7],[-14,-24,Math.PI,21,7],[10.49,-24,Math.PI,26.33,5],[23.74,-17.16,halfPI,13.4,5]]){
  const f=k.side(x,z,a)
  for(let i=0;i<n;i++){
   for(let j=-w/2+2;j<w/2-1;j+=3.58)f.glass(j,2.31+i*3.66,.027,n==7?1.43:3.19,2.08,.17,0x556f7d)
   if(n==5)f.fine(0,1.16+i*3.66,.27,w,.42,.76,0xa4acac)
  }
 }
}

// OSM nodes 8001955540 / 8001955541. Schematic surface entrances.
const metroSites=[[1,-865.9,74.27,-1.9],[3,-790,211,.30]]
function metroGates(){
 for(const [id,x,z,a] of metroSites){
  const name='地铁'+id+'号口'
  place([[x,z]],name,5.6,'南京林业大学·新庄站 · 3号线 · 西门'+(id===1?'北':'南')+'侧 · 入口示意')
  const k=kit(places.at(-1),x,z,a),{box,fine,glass,sign}=k
  if(id===1)box(0,-.49,-1,18,1.05,22,0xc9c1ae)
  box(0,.16,0,8,.32,13,0xbdbbb2)
  for(let i=0;i<3;i++)box(0,.31-i*.084,6.45+i*.34,6.8,.14,.35,0xd7d5cc)
  box(0,.34,-.8,6.2,.06,10,0x444e56)
  for(let i=0;i<10;i++)fine(0,.38,4.1-i*.44,5.8,.035,.35,0x989995-i*0x080808)
  for(const u of [-3.36,3.36]){
   box(u,.73,0,.32,.91,12,0x919c9d)
   glass(u,2.24,0,.1,2.14,11.8,0x7799a5)
   for(let v=-6;v<=6;v+=3)box(u,1.94,v,.2,3.35,.22,0xd4dada)
  }
  glass(0,1.92,-5.92,6.6,3.26,.14,0x536975)
  box(0,3.7,0,7.28,.3,12.65,0xe0ded3)
  for(let u of [-2.24,0,2.24])fine(u,3.87,0,.1,.06,12.56,0x949d9e)
  box(0,3.4,6.26,7.25,.93,.28,0x153452)
  box(-3,3.4,6.42,1.17,.93,.08,0x008f65)
  sign('3',-3,3.4,6.48,.63,.8,0,'#ffffff')
  sign('南京林业大学·新庄',-.11,3.41,6.43,4.36,.59,0,'#ffffff')
  sign(id+'号口',2.91,3.41,6.43,1.24,.55,0,'#ffda77')
  k.finish()
 }
}
