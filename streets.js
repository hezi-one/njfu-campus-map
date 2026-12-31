// Site observations from the six user-supplied satellite views. Units in metres.
// Keep hand-registered walks separate from the original OSM data.
const avenue=(a,b,t,list)=>list.map(([u,v])=>localPoint(a,b,t,u,v))
const arenaPath=list=>avenue(-371,-294,.946,list)
const mainPath=list=>avenue(-250,15,.24,list)
const bookPath=list=>avenue(-120,45,.22,list)
const oldPath=list=>avenue(-470,-70,.25,list)
const hotelPath=list=>avenue(-750,257,.406,list)
const fivePath=list=>avenue(-347,-99,.247,list)
const roadExclusion=[],clearings=[],parked=[],paintMarks=[]
// Narrow pieces of public right-of-way beyond the cadastral line. Without
// these pieces the old ground clip passes through the middle of each gate.
const gateAprons=[
 [[-131.9, -544.7], [-79.0, -571.2], [-69.1, -572.0], [-61.5, -566.7], [-51.4, -544.5], [-37.7, -531.3], [-26.1, -525.0], [30.4, -515.4], [71.3, -503.2], [83.8, -499.5], [152.9, -472.9], [188.1, -455.5], [217.4, -431.7], [277.7, -373.8], [385.3, -275.1], [392.2, -246.6], [389.9, -218.3], [369.1, -180.9], [348.6, -137.4], [332.7, -124.8], [265.1, -86.7], [222, -107], [218, -218], [170, -325], [94, -402], [-78, -504]],
 [[-220.37, -472.51], [-194.43, -527.58], [-188.81, -530.72], [-172.06, -533.7], [-142.45, -533.9], [-140.14, -534.31], [-129.54, -538.11], [-128.76, -538.44], [-77.08, -564.33], [-71.04, -564.82], [-67.08, -562.06], [-57.77, -541.6], [-56.26, -539.46], [-42.56, -526.26], [-41.04, -525.15], [-29.44, -518.85], [-27.27, -518.1], [28.81, -508.57], [69.3, -496.49], [69.31, -496.49], [81.55, -492.87], [150.09, -466.48], [184.3, -449.57], [212.76, -426.45], [272.85, -368.75], [272.97, -368.64], [379.0, -271.38], [385.13, -246.05], [383.05, -220.38], [362.98, -184.3], [362.77, -183.88], [342.97, -141.87], [328.78, -130.63], [261.66, -92.8], [259.07, -90.26], [258.1, -86.77], [259.0, -83.26], [261.54, -80.67], [265.03, -79.7], [268.54, -80.6], [336.14, -118.7], [337.05, -119.31], [352.95, -131.91], [354.93, -134.42], [375.33, -177.7], [396.02, -214.9], [396.88, -217.73], [399.18, -246.03], [399.0, -248.25], [392.1, -276.75], [390.03, -280.26], [282.49, -378.9], [222.25, -436.75], [221.81, -437.13], [192.51, -460.93], [191.2, -461.78], [156.0, -479.18], [155.41, -479.43], [86.31, -506.03], [85.79, -506.21], [73.29, -509.91], [32.4, -522.11], [31.57, -522.3], [-23.78, -531.71], [-33.53, -537.0], [-45.58, -548.61], [-55.13, -569.6], [-57.5, -572.44], [-65.1, -577.74], [-69.66, -578.98], [-79.56, -578.18], [-82.14, -577.46], [-134.66, -551.15], [-143.74, -547.89], [-172.75, -547.7], [-173.93, -547.59], [-192.43, -544.29], [-194.61, -543.51], [-203.21, -538.71], [-206.13, -535.58], [-233.03, -478.49], [-249.93, -442.69], [-250.58, -439.12], [-249.35, -435.71], [-246.59, -433.37], [-243.02, -432.72], [-239.61, -433.95], [-237.27, -436.71], [-220.37, -472.51]],
 [[-172,-610],[-99,-655],[105,-747],[138,-726],[148,-699],[-95,-583],[-151,-578]],
 [[-148,-550],[-80,-583],[-59,-578],[-31,-527],[-60,-523],[-145,-534]],
 [[180,-455],[205,-454],[278,-388],[282,-358],[213,-401],[174,-425]],
 [[245,-122],[318,-139],[323,-80],[253,-76]],
 [[-818,-37],[-839,-52],[-799,-124],[-761,-184],[-700,-268],[-643,-350],[-613,-382],[-586,-362],[-597,-317],[-717,-149],[-801,-31]],
 [[-245,-605],[-242,-630],[-177,-668],[-40,-735],[86,-794],[110,-770],[80,-732],[-117,-627],[-213,-597]],
 hotelPath([[-55,-49],[-28,-59],[-9,-54],[3,-21],[-22,73],[-33,99],[-57,79],[-64,39],[-64,-20]]),
 [[302,-100],[331,-132],[361,-140],[394,-138],[402,-65],[383,-42],[344,-40],[320,-59]]
]
const approachRoads=[
 [[[-778.2,-135.7],[-734.6,-199.4],[-628.8,-349.7],[-621.7,-373.2]],'',8],
 [[[-245,-630],[-173.6,-648.7],[-32.5,-715.6],[97.9,-776.3]],'',8.6],
 [[[354.4,-95],[358.7,-95.5],[380.3,-98.3],[392.8,-100.1],[412,-102.8]],'',10],
 [[[337.8,-93.5],[338.9,-67.7],[329,-52]],'',4.9]
]
const routeIndex={
 0:[10,1],1:[7,0],3:[9,0],4:[11,1],12:[5.6,0],21:[7.5,0],27:[7,0],30:[10.2,1],40:[7,0],41:[8,0],46:[9,0],56:[9,1],59:[6,0],61:[8,0]
}
function prepareStreetData(){
 // Clear overlaps with the actual gate opening and keep walkers on the new routes.
 const subpaths=[
  [arenaPath([[56,-48],[56,-24],[56,6],[56,43.2]]),'两馆通道',5.85],
  [[[-162.5,-654],[-155,-637],[-144,-611],[-141,-592],[-163,-568],[-195,-557],[-209,-529],[-227,-476]],'',6.5],
  [[[-236,-581],[-202,-595],[-144,-611],[-89,-608],[-47,-628],[17,-658],[92,-693],[117,-706],[105,-735],[97,-750]],'',5.1],
  [[[-144,-611],[-108,-627],[-89,-603],[-34,-628]],'',3.3],
  [[[-33,-634],[-47,-664],[-57,-685]],'',3],[[[34,-666],[20,-698],[10,-717]],'',3],
  [[[-144,-611],[-121,-655],[-57,-685],[10,-717],[97,-750]],'',3.1],
  [[[265,-87],[246,-74],[238,-56],[244,6],[249,46],[254,71],[266,81],[357,72],[372,66],[366,-8],[360,-64],[348,-93]],'',6.4],
  [[[246,-66],[290,-68],[356,-77]],'',4.2],
  [[[243,-6],[261,-9],[292,-13]],'',5.2],
  [[[252,54],[261,48],[297,44]],'',4.5],
  [[[210,-82],[220,-21],[235,70],[255,73]],'',6.2],
  [[[337.8,-93.5],[354.5,-95],[360.8,-95.7]],'',9],
  [mainPath([[-45,-28],[-18,-28],[-17,-16]]),'',4.3],
  [mainPath([[14,11],[33,11],[46,11]]),'',4.5],
  [mainPath([[19,-37],[18,-15],[44,-16]]),'',3.8],
  [mainPath([[-49,30],[-33,31],[-29,36]]),'',4.5],
  [bookPath([[-74,17],[-55,17],[-41,16]]),'',6],
  [bookPath([[-76,-26],[-57,-26],[-27,-26],[-1.5,-26]]),'',4.85],
  [bookPath([[-74,-96],[-64,-94]]),'',7.62],
  [bookPath([[.25,-64],[17,-69],[35,-76],[49,-79]]),'',4.13],
  [bookPath([[-75,55],[-40,57],[32,58],[64,59]]),'',6],
  [bookPath([[-42,59],[-43,18],[-44,-6]]),'',4.4],
  [bookPath([[55,-97],[56,-51],[57,12],[60,59]]),'',3.4],
  [hotelPath([[-37.6,-10],[-38.1,13],[-36.7,38],[-32.8,44.1]]),'',7.4],
  [hotelPath([[-37.6,-10],[-58,-9.5]]),'',6.5],
  [fivePath([[-56,33.7],[14,33.7],[43,34.3]]),'',4.15],
  [fivePath([[59,-24],[60,-9],[62,6]]),'',4.6],
  [[[-266,-419],[-253,-428],[-241,-422],[-190,-385],[-162,-368]],'',3.6],
  [fivePath([[44,-46],[27,-37],[12,-31],[0,-30],[0.2,-11]]),'',3.1],
  [[[-719,-131],[-661,-145],[-635,-153]],'',3.5],
  [[[-676,47],[-640,39],[-605,-21]],'',4.2]
 ]
 R[57][1]="后山环路";R[57][2]=6.4;routeIndex[57]=[6.4,1]
 R[12][0]=arenaPath([[-85,55],[-74,48],[-51,45],[51,44],[62,43],[125,42],[130,-17],[130,-21],[60,-42],[59,-48],[58,-53]])
 R[20][0]=[[210,-82],[218,-31],[225,13],[235,71],[244,105],[250,170],[225,176]]
 R[41][0].splice(-2,2,...hotelPath([[-32.8,44.1]]))
 R[46][0]=oldPath([[0,6],[0,12],[0,52.2]])
 R[3][0][0]=oldPath([[0,52.2]])[0]
 for(const [i,[w]] of Object.entries(routeIndex))R[i][2]=w
 for(let r of [...subpaths,...approachRoads])R.push([r[0],r[1],r[2],false])
}
function polygonZone(p,col){
 fill(p,col);clearings.push(p)
}
function streetPaint(){
 const asphalt='#acaeaa',walk='#ddd8c9'
 function stroke(p,w,col,dash=[]){
  path(p);ctx.lineWidth=w;ctx.strokeStyle=col;ctx.setLineDash(dash);ctx.stroke();ctx.setLineDash([])
 }
 const inside=(x,z,p)=>{
  let ok=false
  for(let i=0,j=p.length-1;i<p.length;j=i++){
   let [x1,z1]=p[i],[x2,z2]=p[j]
   if((z1>z)!=(z2>z)&&x<(x2-x1)*(z-z1)/(z2-z1)+x1)ok=!ok
  }return ok
 }
 const lane=([p,n,d,w])=>!w&&d>=5&&!['樱花大道','两馆通道'].includes(n)
 function patch(x,z,w,h,rot,col,clear=true){
  let p=avenue(x,z,rot,[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]])
  if(clear)polygonZone(p,col);else fill(p,col)
 }
 surveyPaint(patch,stroke,inside)
 polygonZone([[-567,-347],[-487,-326],[-465,-324],[-460,-307],[-493,-255],[-519,-221],[-537,-234],[-526,-270],[-575,-327]],'#c8c5be')
 polygonZone([[-546,-267],[-519,-269],[-504,-253],[-510,-219],[-532,-217]],'#c0bdb6')
 polygonZone(fivePath([[39,-12],[62,-13],[90,33],[86,46],[47,45],[38,29]]),'#cbc9c4')
 polygonZone(avenue(-445,-164,.253,[[-25,22],[24,22],[25,38],[-26,39]]),'#b5b4af')
 polygonZone(avenue(-407,168,.235-Math.PI,[[-26,14],[26,14],[26,28],[-26,28]]),'#c7bdb5')
 patch(-197-12,-375+18,50,13,-.569,'#b4b5ad')
 // The plaza, parking bays, library forecourt, and walkway apron are traced separately.
 polygonZone(mainPath([[-44,-39],[-5,-39],[-5,37],[-45,37]]),'#bab8af')
 polygonZone(oldPath([[5,-19],[5,-45],[27,-44],[37,-34],[37,-19]]),'#bab7af')
 polygonZone(oldPath([[-28,0],[28,0],[33,15],[9,19],[-9,19],[-33,15]]),'#ded8c9')
 polygonZone(bookPath([[-74,8],[-38,5],[-38,48],[-34,63],[-75,61]]),'#c7c7be')
 polygonZone(bookPath([[-69,-97],[-19,-103],[53,-95],[55,-40],[1,-39],[-7,-5],[-57,-3]]),'#9abd68')
 polygonZone(bookPath([[-68,-93],[-68,-9],[-63,0],[-40,0],[-40,-9],[-3,-11],[-4,-34],[-10,-37],[-63,-37]]),'#92b66c')
 polygonZone([[-375,-172],[-338,-173],[-316,-158],[-291,-135],[-269,-108],[-293,-94],[-313,-88],[-320,-137],[-369,-134]],'#c7c7bf')
 // Paved approach shared by the two dining halls, as seen in 拾忆青春 12.
 polygonZone([[-566,-344],[-497,-313],[-490,-320],[-477,-301],[-485,-284],[-531,-261],[-573,-277],[-590,-312]],'#b9b8b1')
 polygonZone([[-609,-334],[-576,-319],[-523,-296],[-541,-263],[-573,-269],[-598,-298]],'#c2c0b7')
 polygonZone(hotelPath([[-59,-20],[-28,-18],[-28,33],[-9,38],[-36,53],[-52,45]]),'#bfc1b9')
 polygonZone(fivePath([[33,-27],[55,-26],[73,-1],[82,16],[52,30],[40,43],[22,41],[18,27],[26,-9]]),'#c7c9c3')
 polygonZone(arenaPath([[-82,-43],[-50,-43],[-51,39],[-83,44]]),'#d6d3c8')
 polygonZone(arenaPath([[48,-45],[64,-43],[65,42],[47,44]]),'#cac7bb')
 polygonZone([[242,-64],[287,-70],[293,7],[248,10]],'#b0b0a9')
 polygonZone([[244,9],[298,-2],[303,62],[254,77]],'#cdcac0')
 polygonZone([[-807,126],[-773,118],[-742,119],[-728,160],[-797,180]],'#cac6ba')
 patch(-628,-278,33,22,.91,'#c4c1b3')
 patch(-730,-167,19,18,.24,'#c6c4bc')
 patch(-155,-628,19,18,.44,'#c6c4bc')
 patch(346,-94,25,24,.10,'#c6c4bc')
 for(let [,x,z,a] of campusGates)patch(x,z,36,10,a,'#d4cebf')
 for(const [p,n,d,w] of R)if(w){stroke(p,d+4,'#8aab86');stroke(p,d+1,'#70a9a3');stroke(p,d*.7,'#85b9b0')}
 for(let r of R){
  const [p,n,d,w]=r;if(w)continue
  for(let i=1;i<p.length;i++)roadExclusion.push([...p[i-1],...p[i],d/2+1.25])
  stroke(p,d+(lane(r)?3.8:1.63),'#9eaa95')
 }
 for(let r of R)if(!r[3])stroke(r[0],r[2]+(lane(r)?3.15:1.06),walk)
 for(let r of R)if(lane(r))stroke(r[0],r[2]+.55,'#999e9b')
 for(let r of R)if(lane(r))stroke(r[0],r[2],asphalt)
 for(let r of R)if(!r[3]&&!lane(r)){
  let [p,n,w]=r
  stroke(p,w,n=='樱花大道'?'#e5caba':n=='两馆通道'?'#a4a7a5':'#e7e2d6')
  if(n=='樱花大道')stroke(p,w-1.9,'#d5bdb0')
  if(n=='两馆通道')stroke(p,.19,'#fcf0ba',[1.75,2.25])
 }
 // DT24 and the V4 00:07 view show a continuous paved forecourt.
 fill(fivePath([[-57,28],[34,28],[34,35],[-57,35]]),'#c4c2bc')
 fill(fivePath([[29,29],[29,3],[60,-.97],[70,15],[53,40],[32,36]]),'#c8c5be')
 const traceSquare=points=>points.map(p=>squarePoint(...p))
 polygonZone(traceSquare([[286,116],[329,84],[420,157],[496,240],[579,316],[610,449],[512,520],[316,522],[236,479]]),'#c6c4bd')
 fill(traceSquare([[279,182],[344,107],[426,171],[439,207],[365,189],[316,199],[271,256]]),'#a7aca9')
 // Terminate narrow sidewalks at each vehicular crossing.
 for(let r of R)if(lane(r))stroke(r[0],r[2],asphalt)
 for(let [idx,[w,marking]] of Object.entries(routeIndex))if(marking)stroke(R[idx][0],.24,'#f7ebbc',[3.3,3])
 for(const [p,,d] of approachRoads)if(d>6)stroke(p,.21,'#fff6dc',[3.6,3.4])
 // Thin paint is geometry, so it stays sharp even at pedestrian height.
 function mark(x,z,w,d,a){paintMarks.push([x,.196,z,w,.03,d,a,0xfffcf2])}
 function crossing(x,z,a,w=8,count=8){
  for(let i=0;i<count;i++){
   const [u,v]=localPoint(x,z,a,(i-(count-1)/2)*w/count,0)
   mark(u,v,.5,3.42,a)
  }
 }
 for(let [name,x,z,a] of campusGates){
  const [u,v]=localPoint(x,z,a,0,7.8)
  crossing(u,v,a,name=='北三门'?6.2:name=='东门'?9:7.5)
  for(let s of [-1,1]){
   const [q,p]=localPoint(x,z,a,s*2.1,4.84)
   mark(q,p,3.33,.34,a)
  }
 }
 for(let p of [[-637,111,1.815,10],[-786,155,1.85,9.5],[-467,-261,-1.03,8],[-451,-254,-.95,9],[-306,-151,-.91,9],[-287,-132,-.79,9],[-239.7,-84.4,-2.43,8.8],[-240.8,-72.48,-1.33,7.7],[-210,-16,.19,9],[-194,67,.2,9],[-431,98,.24,8],[-310,-34,.22,7],[-717,-127,.24,7],[-589,-328,-1.06,9],[332,-93,1.66,8],[-106,-77,1.82,7],[-144,-615,.38,5],[-20,-90,1.66,7]])crossing(...p)
 // Paved curb at the 圆盘 near Yifu and the globe plaza.
 function round(x,z,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,z,r,0,2*Math.PI);ctx.fill()}
 for(let [x,z,r] of [[-80,-81,14.8],[-552,91,25.7]]){
  round(x,z,r+1.4,walk);round(x,z,r,asphalt);round(x,z,r-5.5,'#e2dcc9');round(x,z,r-6.25,'#81ab70')
  clearings.push([[x-r,z-r],[x+r,z-r],[x+r,z+r],[x-r,z+r]])
 }
 // Pavement pitch, markings and a few parked cars, all in the ground coordinate system.
 function parking(x,z,a,count,side){
  for(let i=0;i<count;i++){
   const [u,v]=localPoint(x,z,a,0,i*2.68)
   if(Math.abs(x+250)<50&&Math.abs(localUV(-250,15,.24,u,v)[1]+3.2)<5.6)continue
   const [nx,nz]=localUV(305,42.6,.104,u,v)
   if(nx>-19.8&&nx<-1&&Math.abs(nz+62.7)<9.16)continue
   patch(u,v,5.18,2.58,a,'#999e9d',false)
   let [px,pz]=localPoint(u,v,a,0,1.29)
   mark(px,pz,5.26,.115,a)
   let [qx,qz]=localPoint(u,v,a,side*2.43,0)
   mark(qx,qz,.11,2.62,a)
   if((i+count+Math.abs(Math.floor(x)))%4!=2)parked.push([u,v,a,(i+count)%5])
  }
 }
 for(let [x,z,n,j] of [[-41,-30,22,-1],[-34,-30,21,1],[-23,-11,15,1]])parking(...mainPath([[x,z]])[0],.24,n,j)
 for(let [x,z,n,j] of [[252,-58,18,-1],[259,-58,17,1],[282,-61,15,1]])parking(x,z,.1,n,j)
 // V5 04:47 shows the short teaching wing on this former placeholder parking strip.
 for(let s of [-1,1])parking(...localPoint(-445,-164,.253,(s>0?20:-16),26),.253,3,s)
 // Dining plaza crossing, from the satellite view and corner photographs 212 to 225.
 for(let i=0;i<16;i++){
  const [x,z]=localPoint(-491.04,-280.3,-.473,0,(i-7.5)*1.183)
  mark(x,z,14.34,.38,-.473)
 }
 parking(...oldPath([[10.02,-30.31]])[0],.25,4,-1)
 parking(...hotelPath([[-46,-2]])[0],.406,13,-1)
 // Remove tree trunks in new lanes and under new modelling surfaces.
 const free=([x,z,r])=>{
  if(r<0)return false
  if(z<-75&&x>-260){
   const bend=R[57][0]
   for(let j=1;j<bend.length;j++){
    const [u,v]=bend[j-1],dx=bend[j][0]-u,dz=bend[j][1]-v
    const f=Math.max(0,Math.min(1,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz)))
    if(Math.hypot(x-u-dx*f,z-v-dz*f)<r+3.5)return false
   }
  }
  let [uOld,vOld]=localUV(-470,-70,.25,x,z)
  if(Math.abs(uOld)<26&&vOld>-4&&vOld<96)return false
  if(clearings.some(p=>inside(x,z,p)))return false
  if(Math.hypot(x+546,z-89)<16)return false
  if(x>-182&&x<-50&&z>-70&&z<87)return false
  if(x>-512&&x<-426&&z>-120&&z<-59)return false
  if(x>-416&&x<-288&&z>-156&&z<-54)return false
  if(x>-350&&x<-260&&z>-415&&z<-310)return false
  if(x>-756&&x<-642&&z>-48&&z<21)return false
  for(let [u,v,U,V,w] of roadExclusion){
   const dx=U-u,dz=V-v
   if(x<Math.min(u,U)-w||x>Math.max(u,U)+w||z<Math.min(v,V)-w||z>Math.max(v,V)+w)continue
   const f=Math.min(1,Math.max(0,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1)))
   if((x-u-f*dx)**2+(z-v-f*dz)**2<w*w)return false
  }
  return true
 }
 T.splice(0,T.length,...T.filter(free))
 surveyFurniture(mark,crossing)
 for(let j=0;j<22;j++){
  let x=-102+j*9.94
  if([3,7,14].includes(j))continue
  T.push([x,-657-.468*x+14,2.66])
  T.push([x,-657-.468*x-42,3.48])
 }
 for(let i=0;i<12;i++){
  let x=-419+i*4.05,z=-119+i*1.4
  if(i<5)T.push([x,z,4])
 }
 for(let j=0;j<11;j++){
  const [x,z]=mainPath([[-52,-32+j*6.4]])[0];T.push([x,z,3.42])
 }
}
// Multi-stem cherries, following the actual segments of the avenue.
function cherryAvenue(){
 const k=kit(null,-470,-70,.25),clusters=[],bark=0x654a3a
 let seed=83
 const jitter=()=>((seed=seed*16807%2147483647)/2147483647-.5)
 function blossomTree(x,z,scale){
  const p=(dx,y,dz)=>[x+scale*dx,scale*y,z+scale*dz]
  const branch=(a,b,d)=>k.beam(p(...a),p(...b),d*scale,bark)
  const lead=[jitter()*.6,2.43,jitter()*.7]
  branch([0,.05,0],lead,.48)
  for(let i=0;i<6;i++){
   let a=i*2.4+jitter()*.45,r=2.65+jitter()*1.2,y=5.3+jitter()*1.4
   if(!i){r=.5;y=6.66}
   let dx=r*Math.cos(a),dz=r*Math.sin(a)
   const elbow=[dx*.6,3.53+jitter(),dz*.6]
   branch(lead,elbow,.252)
   for(let s of [-1,1]){
    const tx=dx+s*.77*Math.sin(a),tz=dz-s*.77*Math.cos(a),ty=y+jitter()*.9
    branch(elbow,[tx,ty-.27,tz],.14)
    const [wx,wz]=k.pt(x+scale*tx,z+scale*tz)
    clusters.push([wx,scale*ty,wz,scale*(1.91+jitter()),scale*(1.38+jitter()*.7),scale*(1.88+jitter()),a,0xffffff])
   }
  }
 }
 for(let s of [-1,1]){
  for(let j=0;j<24;j++){
   let z=12+j*8.6+jitter()*1.3
   if(Math.abs(z-164)<6||Math.abs(z-107)<5)continue
   const offset=z<53?0:-.012*(z-53)
   blossomTree(s*(8.4+jitter()*.9)+offset,z,.95+jitter()*.28)
  }
  for(let j=0;j<7;j++)blossomTree(s*(18+jitter()*3),12+9.6*j,1.2+jitter()*.3)
 }
 // V06 00:37.5–41. A light flowering row between the path and the track
 // continues past the swimming hall. Keep the main crossing open.
 const firstArena=clusters.length
 const row=[]
 for(let i=0;i<29;i++){
  const u=-68.4+i*6.623
  if(Math.abs(u-56)<4.3)continue
  const v=(u< -51?49.84:u<51?49.22-(u+51)*.008:47.53-(u-51)*.013)
  const [x,z]=localPoint(-371,-294,.946,u,v+.335*jitter())
  row.push([x,z])
  blossomTree(...localUV(-470,-70,.25,x,z),.879+jitter()*.165)
 }
 T.splice(0,T.length,...T.filter(([x,z])=>!row.some(([u,v])=>Math.hypot(x-u,z-v)<4.4)))
 const crown=batch(crownGeometry(),new A.MeshStandardMaterial({flatShading:true,vertexColors:true}),clusters)
 const buds=[],petals=[]
 for(const [x,y,z,w,h,d,a] of clusters){
  for(let j=0;j<5;j++){
   const t=j*1.258+a,r=.54+jitter()*.37
   buds.push([x+.84*w*Math.cos(t),y+h*(.27+jitter()*.84),z+.86*d*Math.sin(t),r,r*.828,r*1.02,t,j%3==0?0xfff0ec:0xf8c5d0])
  }
  if(y<6.7)for(let j=0;j<4;j++)petals.push([x+8*jitter(),.211,z+6*jitter(),.139,.034,.118,j,0xffdbdf])
 }
 const tips=batch(new A.IcosahedronGeometry(1),mat(0xffffff),buds)
 const fallen=batch(new A.IcosahedronGeometry(1),mat(0xffffff),petals)
 tips.castShadow=fallen.castShadow=false
 const colors=[[0xfcced1,0xffe7e5,0xf3c8d0,0xfff4ea,0xeaaebf,0xfde3df],[0x6da960,0x76a653,0x50854f,0x669558,0x88b356,0x5e9145],[0xc28438,0xb05832,0xd49c32,0xde874c,0xc7854f,0xd6aa58],[0xa8ac90,0x989e85,0x819174,0x9fa389,0x85917f,0xa7a186]]
 return season=>{
  const white=[0xfdeee9,0xf9e7ea,0xe9ced7,0xfff8f4,0xf6e1de,0xf3eae7]
  clusters.forEach((_,i)=>crown.setColorAt(i,new A.Color((!season&&i>=firstArena?white:colors[season])[(i*13+Math.floor(i/7))%6])))
  crown.instanceColor.needsUpdate=true
  tips.visible=fallen.visible=season===0
  reshapeCrown(crown,clusters,season===3?.31:season===1?1.1:1,season===3?.26:1)
 }
}
function streetFurniture(){
 const list=[],colors=[0xf1f0e8,0x576e7b,0xb3b6b9,0xf0eadd,0x8c5147]
 const cars=[],carWindows=[],wheels=[]
 for(let [x,z,a,i] of parked){
  const color=colors[i]
  cars.push([x,.74,z,4.28,.7,1.76,a,color],[x,1.57,z,1.91,.124,1.44,a,color])
  carWindows.push([x,1.31,z,3.1,.5,1.58,a,0x405462])
  for(let s of [-1,1]){
   const item=(dx,y,dz,w,h,d,c)=>{
    let [u,v]=localPoint(x,z,a,dx,dz)
    cars.push([u,y,v,w,h,d,a,c])
   }
   for(let t of [-1,1]){
    const [u,v]=localPoint(x,z,a,s*1.39,t*.808)
    wheels.push([u,.51,v,.349,.22,.349,a,0x333633])
    item(s*2.155,.78,t*.64,.069,.165,.41,s>0?0xfff2d0:0xb14b42)
   }
   item(0,1.29,s*.78,.14,.48,.084,color)
   item(s*2.133,.56,0,.13,.16,1.54,0x737875)
  }
 }
 const cab=new A.BoxGeometry(),v=cab.attributes.position
 for(let i=0;i<v.count;i++)if(v.getY(i)>0){v.setX(i,v.getX(i)*.61);v.setZ(i,v.getZ(i)*.86)}
 cab.computeVertexNormals()
 batch(cab,mat(0xffffff),carWindows)
 batch(new A.BoxGeometry(),mat(0xffffff),cars)
 batch(new A.CylinderGeometry(1,1,1,10).rotateX(halfPI),mat(0xffffff),wheels)
 const paint=batch(new A.BoxGeometry(),mat(0xffffff),paintMarks);paint.castShadow=false
 for(let [,x,z,a] of campusGates)for(let s of [-1,1]){
  let [u,v]=localPoint(x,z,a,s*6.65,-8.4)
  list.push([u,2.81,v,.21,5.5,.21,a,0x65706b],[u,5.72,v,.8,.72,.8,a,0xffebc4])
 }
 batch(new A.BoxGeometry(),mat(0xffffff),list)
}
