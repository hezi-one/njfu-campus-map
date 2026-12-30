// Additional footprints share the legacy IDs used by the local annotation editor.
// Source data in survey.js is independent from individual facade treatments.
const westPath=list=>avenue(-797,158,-1.29,list)
const northPath=list=>avenue(-147.1,-382.8,-.57,list)
const villagePath=list=>avenue(-521.5,246.5,.237,list)
const housingGroups=['南林一村','青教公寓','南林二村']
function registerSurvey(){
 B.push(...surveyBlocks)
 for(const [id,[kind,x,z,a,w,d,source]] of Object.entries(surveyFrames)){
  if(kind=='pair')B[id].splice(1,2,'宿舍'+source+'栋',20.9)
 }
 addResidenceViews()
 B[35][2]=25.3
 B[33].splice(1,2,'老体育馆',13)
 B[34].splice(1,2,'甲楼',15.7)
 B[36].splice(1,2,'',7.2)
 B[37].splice(1,2,'运动场西侧场馆',8.3)
 R.push(...surveyLanes)
 R[42][0]=westPath([[0,-28],[14,-28],[18,-31],[18,-61],[22,-66],[43,-66]])
 // Keep the service road outside the curved elevation and the south lawn.
 R[15][0]=[[-83.4,-93.6],[-101,-130],[-113,-155],[-127,-177],[-142,-192],[-169.6,-214.9],[-181.8,-222.7]]
 R.push([[[-91.8,-79.6],[-128,-70],[-153,-65],[-168,-50]],'',2.2,false],
        [[[-108,-132],[-114,-151],[-128,-173],[-144,-189],[-165,-202]],'',2.6,false],
        [[[-248.9,-176.3],[-263,-150],[-227,-114],[-214,-86],[-195,-53],[-184,-46],[-166.7,-48.1]],'',4,false],
        [[[-211,-90],[-198,-95]],'',3.2,false],
        [[[-451,-458],[-466,-471],[-447,-490],[-409,-514],[-377,-545],[-340,-565]],'',3,false])
}
function surveyPaint(patch,stroke,inside){
 polygonZone([[298,-79],[333,-83],[336,-60],[301,-56]],'#749568')
 const west=westPath([[-35,-16],[22,-23],[24,-64],[78,-64],[81,-4],[76,14],[-51,14],[-48,1]])
 polygonZone(west,'#d5cfc2')
 polygonZone(westPath([[-11,-25],[11,-25],[11,15],[-11,15]]),'#a6a7a2')
 polygonZone([[-259,-152],[-178,-214],[-144,-193],[-122,-168],[-100,-123],[-110,-101],[-152,-94],[-168,-59],[-189,-50],[-205,-92],[-218,-123]],'#cdccc2')
 fill([[-202,-128],[-181,-156],[-154,-121],[-194,-109]],'#91b371')
 fill([[-172,-85],[-107,-104],[-99,-84],[-155,-69],[-162,-67]],'#a2bd7e')
 fill([[-241,-142],[-212,-119],[-212,-116],[-246,-134]],'#9eb678')
 for(let [id,[kind,x,z,a,w,d]] of Object.entries(surveyFrames)){
  if(kind=='info')continue
  patch(x,z,w+2.6,d+2.5,a,'#cfcfc0')
  if(kind=='south'||kind=='staff'||kind=='village'){
   const z1=d/2+1.0
   for(let s of [-1,1])stroke(avenue(x,z,a,[[-w/2+1,s*z1],[w/2-1,s*z1]]),1.8,'#dbd6c9')
  }
 }
 for(let i of [34,36])polygonZone(B[i][0],'#abbdab')
 // Relocate canopy instances that would otherwise grow out of a new roof.
 let avoid=Object.values(surveyFrames)
 T.splice(0,T.length,...T.filter(([x,z])=>{
  if(x<-713&&z>80&&z<228||x>-262&&x<-59&&z>-260&&z<-65)return false
  return !avoid.some(([,u,v,a,w,d])=>{
   if(Math.abs(u-x)+Math.abs(v-z)>w+d+9)return false
   let [i,j]=localUV(u,v,a,x,z)
   return Math.abs(i)<w/2+2.6&&Math.abs(j)<d/2+2.6
  })
 }))
 let seed=583
 function plant(x,z,r){
  if(!surveyLots.some(p=>inside(x,z,p))&&!inside(x,z,edge))return
  if(avoid.some(([,u,v,a,w,d])=>{
   let [i,j]=localUV(u,v,a,x,z)
   return Math.abs(i)<w/2+r*.6&&Math.abs(j)<d/2+r*.6
  }))return
  T.push([x,z,r])
 }
 function spread(x,z,w,h,count){
  const random=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let i=0;i<count;i++)plant(x+random()*w,z+random()*h,2.35+random()*2.25)
 }
 spread(102,108,269,171,408)
 spread(-624,240,276,227,575)
 spread(-685,212,75,81,52)
 for(const [kind,cx,cz,a,w,d] of avoid){
  if(!['south','staff','village'].includes(kind))continue
  for(let i=-w/2+3;i<w/2;i+=8.8)plant(...localPoint(cx,cz,a,i,d/2+4.1),2.95)
 }
}
function surveyFurniture(mark,crossing){
 for(let u of [-81,-64,-47,-30,-13,13,30,47,64,81]){
  for(let v of [19.5,28.5])mark(...westPath([[u,v]])[0],7,.14,-1.29)
 }
 mark(...westPath([[3,24]])[0],178,.17,-1.29)
 for(let s of [-1,1]){
  mark(...westPath([[s*4.4,-2]])[0],.18,30,-1.29)
  mark(...westPath([[s*8.2,-2]])[0],.15,30,-1.29)
 }
 crossing(...northPath([[48.4,0]])[0],-.57+halfPI,6,7)
 for(let [x,z,r] of [[-185,-126,3.8],[-179,-132,3.7],[-169,-124,3.9],[-188,-120,4.1],[-174,-120,3.1],[-232,-130,2.4],[-234,-133,3.6],[-204,-82,2.5],[-215,-83,4.2],[-255,-161,4.1],[-249,-172,3.5],[-120,-186,3.6],[-111,-174,4.3],[-101,-144,3.8],[-103,-118,3.4],[-156,-82,2.4],[-146,-84,2.3],[-132,-89,2.2],[-115,-92,2.8]])T.push([x,z,r])
}
function surveyBuilding(poi){
 const id=poi.id, frame=surveyFrames[id]
 if(id==35)yifu(poi)
 else if(id===33||id===34)historicTrack(poi)
 else if([36,37].includes(id))sportsSide(poi)
 else if(frame){
  const [kind,x,z,a,w,d,src]=frame
  const k=kit(poi,x,z,a)
  poi.type=({pair:'学生宿舍',north:'北大山学生公寓',staff:'教职工住宅',south:'南大山学生公寓',village:'教职工住宅',dining:'餐饮',info:'西门 · 学院楼'})[kind]
  if(kind=='info')informationHall(k)
  else if(kind=='north')northResidence(k,w,d,src)
  else if(kind=='pair')pairedResidence(k,w,d,src,id)
  else if(kind=='south')southResidence(k,w,d,src)
  else if(kind=='dining')villageDining(k,w,d)
  else quietResidence(k,w,d,B[id][2],id,kind=='staff')
  k.finish()
 }else return false
 return true
}
function surveyPlaces(){
 // Keep a group pin for residential complexes. Individual footprints remain
 // available to the editor and can still be picked for local annotation.
 for(let [name,x,z,h,type] of [['南林一村',-496,341,33,'住宅区 · 一村餐厅附近'],['青教公寓',313,171,30,'住宅区'],['南大山公寓',172,190,38,'学生宿舍 · 南林二村南侧'],['北大山公寓',-105,-390,26,'学生宿舍 · 翠竹路'],['南林二村',59,-2,31,'住宅区']]){
  place([[x,z]],name,h,type)
  let group=places.at(-1);group.group=true
  for(const o of places)if(o.id!=null&&o.base===name)o.parentPlace=group
 }
 for(const [a,b] of [[39,40],[27,28],[41,42],[29,30],[31,32],[79,80],[9,78]]){
  let left=places.find(p=>p.id===a),right=places.find(p=>p.id===b)
  right.parentPlace=left
  if(b===78)right.base=right.n=B[78][1]=left.n
 }
}
function groupedPlace(o){
 return o.parentPlace&&o.parentPlace.n===o.n&&o.base===o.n?o.parentPlace:o
}

// DT25 / DT50 obliques and A05. The two tall bars have separate roof
// screens. The low arc is in front of the garden when seen from the track.
function yifu(poi){
 const k=kit(poi,0,0,0),white=0xf1f1ec,shade=0xc5cdcf,ash=0x888d91,edge=0xdbdfe1
 const pane=0x4c6876,coal=0x343c46,tile=0x55565c
 poi.type='教学科研楼 · 新操场西侧'
 poi.v.set(-172,37,-137)
 function strip(p,q){
  const [x,z]=p,[u,v]=q
  let a=-Math.atan2(v-z,u-x),w=Math.hypot(x-u,z-v)
  return {w,f:k.side((x+u)/2,(z+v)/2,a),a}
 }
 function blade(p,q,d,style){
  let {w,f}=strip(p,q),h=23.6,step=3.86,n=Math.round((w-2.2)/3.94)
  const outer=style=='south',long=outer||style=='north',root=style=='return'
  const lip=d/2
  f.box(0,h/2,0,w,h,d,white)
  f.box(0,.71,0,w+.21,1.02,d+.25,0xb6b7b3)
  f.box(0,h+.1,0,w,.22,d,tile)
  for(let s of [-1,1]){
   let z=lip*s
   f.fine(0,h+.49,z,w+.16,.96,.25,edge)
   f.fine(0,h+.98,z,w+.22,.092,.38,ash)
   f.fine(0,h-.39,z,w,.36,.6,shade)
   for(let i=0;i<n;i++){
    const u=-w/2+1.3+(i+.5)*(w-2.6)/n
    const ww=(w-2.6)/n*.754
    f.fine(u-ww*.63,h/2,z+s*.09,.31,h-.44,.44,0xe6e8e5)
    for(let j=0;j<6;j++){
     const y=2.56+j*step
     f.glass(u,y,z+s*.052,ww,2.07,.17,(i+2*j)%4==0?0x617987:pane)
     f.fine(u,y-.99,z+s*.18,ww+.28,.16,.44,edge)
     f.fine(u,y+.56,z+s*.17,ww,.092,.09,0xd9e0e1)
     for(let t of [-1,1])f.fine(u+ww*t*.165,y,z+s*.17,.11,2.09,.1,white)
    }
   }
   for(let j=1;j<6;j++)f.fine(0,j*step+.26,z,w,.26,.43,edge)
   if(long){
    // Mechanical units and railings are set behind the parapet.
    for(let i=0;i<n-1;i++){
     // V3 01:34: only a small condenser bank on the court side of the south bar.
     if(outer&&(s<0||i<7||i>18)||!outer&&(i<2||i>n-4)||i%8==3)continue
     let u=(i-(n-2)/2)*3.64
     for(let a of [-.74,.74]){
      f.fine(u+a,h+.86,z-s*1.91,1.26,1.51,1.31,edge)
      f.fine(u+a,h+.86,z-s*1.21,1.04,1.15,.04,ash)
      f.fine(u+a,h+1.63,z-s*1.91,.92,.079,1.01,0x83878c)
     }
    }
    for(let i=-w/2+.5;i<=w/2;i+=2.8)f.fine(i,h+.91,z-s*.58,.07,1.46,.07,ash)
    for(let y of [.95,1.56])f.fine(0,h+y,z-s*.58,w,.078,.078,ash)
   }
  }
  for(let s of [-1,1]){
   let u=s*(w/2-.15)
   f.fine(u,h+.48,0,.3,.97,d,white)
   if(long){
    f.box(u,h/2,0,.5,h,d,white)
    // Vertical glass stairwell at each end, with a tall penthouse behind.
    f.box(u-2.1*s,h+1.39,-1,4.85,3.13,7.7,white)
    f.fine(u-2.1*s,h+3.03,-1,4.69,.15,7.4,tile)
    f.glass(u+s*.298,h/2,lip*.4,.14,h-1.52,2.88,coal)
    f.fine(u+s*.4,h/2,lip*.4,.105,h-1.45,.079,ash)
    for(let i=0;i<17;i++)f.fine(u+s*.4,1.35+i*1.29,lip*.4,.12,.084,2.92,ash)
    for(let z of [-lip+.7,lip-.7])f.box(u-.52*s,h/2,z,1.9,h+.29,1.44,white)
   }else{
    for(let j=0;j<6;j++)f.glass(u+s*.18,2.43+j*step,root?0:-1,.15,1.93,3.14,pane)
   }
  }
  if(long){
   const x=outer?2.1:-1.3
   f.box(x,h+3.85,-2.15,w-3.4,1.26,3.1,white)
   f.fine(x,h+4.55,-2.15,w-3.44,.21,2.97,0x55575b)
   f.fine(x,h+3.25,-.58,w-3.48,.21,.21,shade)
   const m=Math.round(w/8.9)
   for(let i=0;i<=m;i++)f.box(x+(w-3.1)*(i/m-.5),h+1.72,-2.15,.83,3.36,3.08,edge)
   f.box(-w/2+5,h+1.9,-1,10.3,3.73,5.89,edge)
   // Enclosed plant rooms on the two long roofs, with a service rail and ducts.
   const U=outer?-w/2+14.1:-w/2+13.34
   f.box(U,h+1.85,-1.6,13.66,3.71,4.62,white)
   f.fine(U,h+3.72,-1.6,13.74,.17,4.65,tile)
   const v=outer?-4.01:.82
   for(let t of [-4.84,1.77,4.79]){
    f.glass(U+t,h+1.95,v,1.18,1.65,.14,pane)
    f.fine(U+t,h+1.93,v+(outer?-.09:.09),.08,1.73,.09,edge)
   }
   if(!outer){
    for(let i=0;i<6;i++){
     const x=-w/2+15.6+i*5.1
     f.box(x,h+1.07,3.41,2.16,1.72,3.04,shade)
     f.fine(x,h+1.96,3.41,2.3,.18,3.15,white)
     f.fine(x,h+.96,5.12,1.64,1.3,.38,ash)
     f.fine(x,h+.54,5.79,1.61,.49,1.34,shade)
    }
   }
   f.fine(-w/2+5,h+3.82,-1,9.97,.13,5.48,tile)
  }
  if(outer){
   const center=5.3,span=50.8,dist=lip+1.57
   f.box(center,10.24,lip+.72,span+1.39,19.86,1.6,0xd2d5d6)
   for(let j=0;j<5;j++){
    let y=2.45+step*j
    f.glass(center,y,dist+.02,span,2.66,.22,0x2c4353)
    for(let dy of [-.49,.44])f.fine(center,y+dy,dist+.2,span,.093,.13,0xa8b6bb)
    f.fine(center,y-1.46,dist+.14,span,.26,.47,0xe1e5e4)
   }
   for(let i=0;i<=36;i++)f.fine(center+span*(i/36-.5),10.25,dist+.21,.094,19.55,.13,0xa2afb3)
   for(let i=0;i<=6;i++){
    let x=center+span*(i/6-.5)
    f.box(x,10.16,dist+.43,i==0||i==6?.86:.56,19.8,.89,white)
   }
   f.box(center,20.08,dist+.09,span+1.63,.67,1.46,white)
   // Recessed central doors and projecting entrance canopy (approximate).
   f.box(center,2.13,dist+.62,13.7,4.11,.56,ash)
   f.glass(center,2.18,dist+.99,12.84,3.52,.26,0x354e59)
   for(let i=-4;i<=4;i++)f.fine(center+i*1.59,2.18,dist+1.16,.12,3.56,.13,edge)
   f.fine(center,3.31,dist+1.17,12.88,.12,.14,edge)
   f.box(center,4.36,dist+2.36,15.7,.49,5.4,edge)
   f.fine(center,4.15,dist+5.07,15.67,.11,.1,coal)
   for(let s of [-1,1])f.box(center+s*6.64,2.18,dist+4.37,.59,4.28,.59,white)
   for(let i=0;i<4;i++)f.box(center,.14+i*.05,dist+3.55-i*.33,15.8-i*.31,.24+i*.1,6.83-i*.65,shade)
   for(let j=1;j<5;j++)f.fine(center,j*step+.68,dist+.54,span,.34,1.23,white)
   for(let i=0;i<13;i++){
    const x=center+(i-6)*3.9
    f.fine(x,20.75,dist-.5,1.39,.89,1.14,edge)
    f.fine(x,20.77,dist+.103,1.17,.68,.06,ash)
   }
  }
 }
 blade([-211.5,-136.75],[-165.03,-202.6],18.75,'north')
 blade([-246.6,-158.6],[-215.2,-135.55],17.52,'return')
 blade([-196.86,-94.2],[-108.9,-116.9],19.8,'south')
 blade([-189.1,-97.1],[-178.2,-58.7],15.61,'short')
 // A series of tangent bays creates the arc, including the glazed inner walk.
 function curved(p,q,r,count,d,levels,open){
  const point=t=>p.map((x,i)=>x*(1-t)**2+2*q[i]*t*(1-t)+r[i]*t*t)
  const step=open?4.08:3.94,h=levels*step+.57
  for(let i=0;i<count;i++){
   const v=point(i/count),u=point((i+1)/count),{w,f}=strip(v,u)
   const stretch=d*.062,top=h+i*.002
   f.box(0,top/2,0,w+stretch,top,d,open?0xd6d8d5:edge)
   f.fine(0,top+.08,0,w+stretch,.16,d,open?tile:0xa6aca9)
   for(const s of [-1,1]){
    const z=s*d/2,ww=w+s*.77
    f.box(0,top+.45,z,ww+.17,1.07,.39,white)
    f.fine(0,top+.99,z,ww+.21,.13,.41,ash)
    for(let j=0;j<levels;j++){
     const y=2.58+j*step
     f.glass(0,y,z+s*.13,ww,2.54,.224,open?0x344b57:0x57717b)
     f.fine(0,y+.4,z+s*.26,ww,.11,.17,shade)
     f.fine(0,y-.56,z+s*.26,ww,.09,.17,shade)
     for(let i=-2;i<=2;i++)f.fine(i*ww/6,y,z+s*.26,.1,2.6,.11,white)
     f.fine(0,y-1.52,z+s*.19,ww+.19,.39,.75,white)
    }
    f.box(-ww/2,open?h/2+1.5:h/2,z+s*.2,.66,open?h+3.18:h+.38,1.03,white)
    if(open)f.box(0,h+3.16,z,ww+.29,.45,.66,white)
   }
   if(open){
    f.fine(-w/2,h+3.12,0,.42,.44,d+.1,edge)
    f.fine(0,h+3.12,-.7,w+.15,.36,.53,shade)
    if(i==4||i==6)f.box(0,h+1.31,1.9,3.68,2.53,4.25,edge)
   }else f.box(0,h+1,0,w+stretch,.42,d+1.53,0xbfc4ba)
  }
 }
 curved([-164.1,-178.8],[-139.6,-160.8],[-128.1,-120.4],9,20.2,3,true)

 // Ground photos 226/227 are registered to the V5 06:40 aerial.
 yifuAtrium(poi)
 k.finish()
}
function sportsSide(poi){
 const options={36:[-157,-226,-.55,39,24,6.48],37:[-96,-219,.994,84,19.6,7.67]}
 const [x,z,a,w,d,h]=options[poi.id],k=kit(poi,x,z,a)
 const white=0xedeee9
 if(poi.id==37){
  courtSheds8(k,true)
  for(const [u,v] of [[-91.5,-165],[-81.7,-150]]){
   const f=k.side(...localUV(x,z,a,u,v),-.57-a)
   f.box(0,3.18,0,23.9,6.05,13.82,0xdbdfdb)
   f.box(0,6.34,0,24.35,.48,14.15,white)
   for(let s of [-1,1]){
    f.glass(0,4.85,6.91*s,22.89,2.28,.29,0x718b92)
    for(let j=-11;j<=11;j+=2.73)f.fine(j,4.85,6.91*s,.16,2.37,.39,white)
   }
   for(let i=-11.93;i<=11.95;i+=1.95)f.fine(i,6.61,0,.13,.075,14.03,0xc1c6c7)
  }
 }else{
  courtSheds8(k,false)
  for(let s of [-1,1])for(let i=-w/2+2;i<w/2;i+=3.58)for(let j=0;j<2;j++)
   k.glass(i,1.92+j*3.17,s*d/2,2.4,1.7,.3,0x4e6671)

 }
 k.finish()
}

// Photographed elevations facing the old track. Yaw points local +Z towards the field.
function historicTrack(poi){
 const gym=poi.id===33, k=gym?kit(poi,-197,-375,-.569):kit(poi,-205,-230,.986-Math.PI)
 const {box,fine,glass,sign,hip}=k,white=0xf1ece1,grey=0xb3b1a8
 poi.type=gym?'运动场馆 · 羽毛球馆':'老操场东侧 · 甲楼'
 function windowGrid(f,x,y,z,w,h,n,frame){
  f.glass(x,y,z,w,h,.18,0x546671)
  for(let i=0;i<=n;i++)f.fine(x+w*(i/n-.5),y,z+.135,.101,h+.11,.115,frame)
  for(let j of [-.5,.17,.5])f.fine(x,y+j*h,z+.14,w+.17,.11,.121,frame)
  f.fine(x,y-h/2-.1,z+.15,w+.36,.14,.47,grey)
 }
 if(gym){
  box(0,6.45,0,42,12.8,27,white)
  box(0,12.97,0,42.1,.25,27.1,grey)
  for(let s of [-1,1]){
   box(s*24.42,5,0,6.81,9.91,25.77,white)
   box(s*24.42,10,0,7.08,.3,26,grey)
   const f=k.side(s*27.84,0,s*halfPI)
   for(let i=-10;i<=10;i+=4)for(let y of [2.68,7.06]){
    windowGrid(f,i,y,.1,1.93,2.65,3,grey)
    f.box(i,y+1.61,.46,2.66,.19,1.01,white)
   }
   const front=k.side(0,13.48*s,s<0?Math.PI:0)
   for(let x of [-25.8,-23,23,25.8])for(let y of [2.65,7.1])windowGrid(front,x,y,-.51,1.42,2.47,2,grey)
   if(s>0)continue
   for(let i=-3;i<=3;i++){
    windowGrid(front,i*5.4,7.07,.09,i==0?5:4.38,3.09,5,0x644841)
    if(i)windowGrid(front,i*5.4,1.65,.09,4.46,1.1,4,0x99ad9b)
   }
   for(let x of [-6.52,6.52])front.fine(x,6.55,.26,.18,12.75,.25,0xb2aa99)
   front.fine(0,12.81,.12,42,.41,.48,white)
  }
  oldGym8(k,poi,windowGrid)
 }else{
  box(0,6.96,0,75.6,13.81,14.92,0xe7e5dc)
  box(0,.61,0,75.81,1.06,15.12,grey)
  for(let i=-7;i<=7;i++){
   const x=i*4.62
   if(!i)continue
   T.push([...k.pt(x,10.35),1.58+Math.cos(i)*.31])
  }
  for(let i=-18;i<=18;i++){
   fine(i*2.1,1.68,13.1,.068,3,.068,0x447562)
  }
  for(let y of [.41,1.91,3.15])fine(0,y,13.1,75.7,.067,.07,0x426d57)
  jiaCrown8(k)
  for(let s of [-1,1]){
   const f=k.side(0,7.46*s,s<0?Math.PI:0)
   for(let j=0;j<4;j++){
    f.fine(0,3.64+j*3.34,.034,75.7,.094,.21,0xbdbdb4)
    for(let i=-8;i<=8;i++){
     if(!i)continue
     const x=i*4.15,y=2.29+j*3.34
     windowGrid(f,x,y,.086,1.98,1.89,3,0x8c4334)
     if((i+2*j+10)%5===1){
      f.fine(x+1.52,y-.51,.32,.85,.61,.56,0xd1d1c6)
      f.fine(x+1.47,y-.5,.62,.56,.42,.03,0x8f989a)
     }
    }
   }
   for(let i of [-6,-3,3,6])f.fine(i*4.15+2.04,7,.185,.13,13.91,.18,0xaba698)
   f.box(0,7,.19,3.83,13.9,.57,white)
   if(s===1){
    for(let j=0;j<3;j++)for(let x of [-1.19,0,1.19])windowGrid(f,x,4.41+j*2.318,.54,.87,1.701,1,0x87483a)
    windowGrid(f,0,12.27,.54,2.007,1.9,3,0x87483a)
   }else for(let j=0;j<5;j++)windowGrid(f,0,4.09+j*2.12,.52,2.41,1.68,3,0x87483a)
   f.glass(0,1.62,.53,2.63,2.97,.25,0x463e36)
   f.box(0,3.19,.98,3.39,.22,1.5,white)
   f.fine(0,13.97,.31,77,.26,1.34,0xc69561)
  }
 }
 k.finish()
}
function eastEntrance(poi){
 const k=kit(poi,354.4,-95,1.68),{box,fine,glass,sign}=k
 const rust=0x995948,edge=0x814636,ivory=0xf0e6d4,steel=0xc9cbc4
 poi.type='朝阳路东端 · 东门'
 for(let s of [-1,1]){
  const x=s*8.49
  box(x,4.48,-.68,4.23,8.78,4.53,rust)
  fine(x,8.92,-.68,4.29,.10,4.58,ivory) // 实拍可见门柱顶部浅色压边
  box(x,1.9,.5,5.04,3.63,6.06,rust)
  box(x,3.97,.53,5.72,.77,6.94,rust)
  fine(x,4.41,.53,5.94,.17,7.15,ivory)
  for(let y of [2.24,3.27]){
   glass(x,y,3.59,4.76,y>3?.59:1.21,.18,0x253a40)
   for(let i=-2;i<=2;i++)fine(x+i,y,3.72,.065,y>3?.6:1.23,.11,steel)
  }
  for(let j=-1;j<=1;j++){
   box(x-s*2.48,1.99,.6+1.85*j,.27,3.55,.26,edge)
   glass(x-s*2.54,2.48,.6+1.85*j,.13,1.45,1.51,0x30444a)
  }
  box(x-s*2.26,5.16,0,.45,1.46,2.47,ivory)
  for(let i=0;i<17;i++)fine(s*5.17,.747,-6+i*.62,.061,1.12,.06,steel)
  for(let y of [.38,1.26])fine(s*5.17,y,-1,.081,.067,10.05,steel)
  for(let i=0;i<9;i++)fine(s*5.17,.87,-5.92+i*1.21,.1,.55,.09,0x49769a)
  box(s*1.5,.85,1,.43,1.39,.5,0x385165)
  fine(s*1.5,1.45,1.26,.37,.13,.05,0xffc433)
  fine(s*3.28,1.27,.91,3.49,.123,.14,ivory)
  for(let j=0;j<5;j++)fine(s*(1.91+j*.68),1.27,1,.28,.129,.06,0xc84930)
 }
 box(0,6.97,-.18,14.7,2.01,3.27,ivory)
 for(let x=-6;x<=6;x+=2.4)fine(x,5.73,-.18,.33,.52,3.3,ivory)
 for(let s of [-1,1]){
  fine(0,6.02,s*1.67-.18,14.62,.29,.63,rust)
  fine(0,7.93,s*1.67-.18,14.62,.24,.58,edge)
  // 新增东门校内侧正视实拍：朝向校园的内侧校训，校外侧保留红色校名。
  sign(s<0?'诚朴雄伟　树木树人':'南京林业大学',0,6.97,s*1.68-.18,s<0?13.0:8.17,s<0?1.12:1.24,s<0?Math.PI:0,s<0?'#3e4a46':'#9b3024')
 }
 for(let s of [-1,1]){
  const x=s*6.98
  box(x,1.63,3.83,1.96,2.9,.25,rust)
  fine(x,1.68,4,1.37,1.92,.12,0x243b4e)
  fine(x,2.48,4.1,1.38,.33,.1,0x316ca3)
  for(let j=0;j<6;j++)fine(x,2.12-j*.19,4.11,.95,.046,.04,0xb5c8ce)
  box(4.74*s,.69,5.85,.21,1.13,.21,0xe2ded5)
  box(4.74*s,1.22,5.85,.39,.22,.38,steel)
  for(let i=0;i<4;i++)fine(4.74*s,.32+i*.2,5.85,.23,.092,.23,0x4c78ae)
  fine(2.46*s,.218,5.72,4.7,.032,.096,0xe5bf60)
  for(let i=0;i<3;i++)fine(s*(.94+i*1.38),.221,5.03,.067,.03,1.83,0xe5bf60,s*.72)
 }
 box(0,.29,-1,1.39,.28,6.11,0xaaa99f)
 box(0,1.51,-1,1.25,2.5,2.28,0x435663)
 glass(0,1.96,-1,1.32,1.13,2.36,0x243948)
 box(0,2.86,-1,1.66,.23,2.72,steel)
 for(let i=0;i<6;i++)fine(0,.52,-.03-i*.38,1.42,.21,.18,i%2?0xf5c052:0x22242b)
 k.finish()
}
