function lifeScience(poi){
 const k=kit(poi,-407,168,.235-Math.PI),{box,fine,glass,sign,side,surface,beam}=k
 const white=0xf1f1ec,wall=0xe4e5df,stone=0xb4b3ae,frame=0xc3cbcb,blue=0x415665,roof=0x354e56
 poi.type='徐平炬生物技术大楼 · 主塔与阶梯式侧翼'
 // Keep the rear window axes and ground footprint.
 box(0,16.1,.971,53,32.2,23.842,wall)
 box(0,16.1,13.719,41.87,32.2,1.662,wall)
 for(let l=0;l<9;l++)for(let x=-21;x<=21;x+=6){
  const y=2.35+l*3.49
  glass(x,y,-11.11,3.8,1.85,.22,0x6b838e);fine(x,y,-11.25,.105,1.85,.10,0xe9e9e0)
 }
 function windowBay(x,y,z,w,h,cols=4){
  glass(x,y,z,w,h,.18,0x536c79)
  for(let j=0;j<=cols;j++)fine(x+w*(j/cols-.5),y,z+.123,.082,h+.04,.115,frame)
  fine(x,y+h*.263,z+.13,w,.08,.12,frame)
  fine(x,y-h/2,z+.15,w+.07,.105,.32,white)
 }
 // Flat wings end in pale perimeter frames. Recessed services on either side of the core.
 for(let s of [-1,1]){
  biologyWings8(k,windowBay,s)
  box(s*18.044,19.41,2.7,6.18,38.82,26.06,white)
  box(s*18.044,38.87,2.7,6.012,.15,25.76,0x878984)
  for(let t of [-1,1]){
   box(s*18.044+t*2.933,39.05,2.7,.326,.69,26.13,white)
   box(s*18.044,39,2.7+t*12.94,6.122,.57,.38,white)
  }
  for(let j=0;j<9;j++){
   const y=2.46+j*3.53
   windowBay(s*16.44,y,15.79,1.023,.974,2)
   fine(s*18.04,y-1.42,15.75,6.15,.043,.052,0xbcc6c6)
  }
  windowBay(s*17.66,36.76,15.8,1.49,1.33,2)
  box(s*18.231,37.344,-8.851,6.265,3.912,4.447,white)
  fine(s*18.231,39.386,-8.851,6.389,.164,4.598,0x777e80)
  glass(s*13.96,18.85,14.71,2.75,27.8,.23,blue)
  for(let j=0;j<=16;j++)fine(s*13.96,5.13+j*1.72,14.88,2.75,.082,.12,frame)
  fine(s*13.96,18.85,14.86,.093,27.8,.09,frame)
 }
 // Four central bays between five pale vertical fins, deep top gallery and ribbed roof.
 for(let l=0;l<7;l++){
  const y=8.728+l*3.543
  for(let j=0;j<4;j++)windowBay((j-1.5)*5.6,y,14.67,4.97,2.05)
  fine(0,y-1.35,14.61,23.4,.11,.32,frame)
 }
 for(let j=-2;j<=2;j++)box(j*5.6,18.2,15.05,j===0?.78:.92,28.08,1.14,white)
 box(0,33.15,-4.84,39.1,3.67,12.2,wall)
 box(0,34.06,10.18,31,3.7,8.62,wall)
 box(0,32.38,16.42,31.3,.55,4.2,white)
 for(let j=0;j<4;j++)windowBay((j-1.5)*5.6,34.12,14.55,4.92,2.45)
 for(let j=-3;j<=3;j++){
  box(j*4.78,34.08,18.17,.39,3.43,.43,white)
  fine(j*4.78,35.68,16.86,.35,.46,5.25,white)
 }
 box(0,35.98,15.25,33.5,.45,9.05,white)
 // A14 shows a separate dark inclined plane with four light panels over the north gallery.
 surface([[-16.4,36.21,19.45],[16.4,36.21,19.45],[13.23,38.02,11.71],[-13.23,38.02,11.71]],roof,[0,1,2,0,2,3])
 for(let i=-31;i<=31;i++)beam([i*.514,36.26,19.44],[i*.418,38.07,11.71],.064,0x69747c)
 for(let i=-1.5;i<2;i++){
  const x=i*4.561
  const height=z=>36.314+(19.45-z)*.234
  for(let j=0;j<=4;j++)beam([x+(j-2)*.933,height(17.963),17.963],[x+(j-2)*.933,height(14.532),14.532],.095,white)
  for(let z of [14.532,16.249,17.963])beam([x-1.866,height(z),z],[x+1.866,height(z),z],.085,white)
  for(let u=0;u<4;u++)for(let v=0;v<2;v++){
   const x0=x+(u-2)*.933,x1=x0+.927,z0=14.532+1.716*v,z1=z0+1.704
   surface([[x0,height(z0),z0],[x1,height(z0),z0],[x1,height(z1),z1],[x0,height(z1),z1]],0xbcccd3,[0,1,2,0,2,3],false)
  }
 }
 for(let s of [-1,1]){
  box(s*13.38,34.04,3.1,3.7,3.45,13.8,stone)
  fine(s*13.38,35.86,3.1,3.82,.26,14.1,0x878887)
 }
 box(0,32.31,3.65,22.86,.21,6.03,0x576977)
 for(let j=-4;j<=4;j++)fine(j*2.74,32.46,3.65,.115,.16,6.03,frame)
 // Recessed entrance glazing, projecting metal fascia, red-brown stone steps.
 box(0,4.71,18.42,28.27,.74,8.22,0xa1a29f)
 box(0,5.32,21.25,25.73,.65,2.31,0x858986)
 for(let x=-13.9;x<=14;x+=.72)fine(x,4.69,22.55,.046,.74,.045,0x676d6c)
 const supports=[]
 for(let x of [-12,-4,4,12]){
  const [u,v]=k.pt(x,20.9)
  supports.push([u,2.56,v,.973,4.33,.973,0,stone],[u,.581,v,1.104,.463,1.104,0,0x735249])
 }
 aerialRound(supports,poi,20)
 for(let j=0;j<32;j++)fine(-13.25+j*.849,5.14,18.037,.057,.125,4.094,frame)
 for(let j=0;j<4;j++)fine(0,5.12,16.06+1.24*j,26.89,.136,.055,white)
 for(let j=-3;j<=3;j++)fine(3.637*j,.885,20.337,.112,.056,6.71,0x7e776e)
 for(let j=0;j<3;j++)windowBay((j-1)*7.95,2.48,15.21,7.55,3.77,6)
 for(let i=-3;i<=3;i++){
  box(i*3.729,6.026,21.975,.098,.959,.347,0x7d7f7c)
 }
 box(0,5.831,21.916,25.707,1.191,.674,0x949d9f)
 for(let q=0;q<43;q++)fine(-12.781+q*.608,5.863,22.285,.051,1.15,.059,0x586269)
 for(let i=0;i<5;i++)box(0,.20+i*.072,24.04-i*.48,28-i*.26,.22+i*.15,.51,0x9a897f)
 box(0,.47,18.33,26.9,.81,6.98,stone)
 sign('徐平炬生物技术大楼',0,5.89,22.66,23.6,1.58,0,'#d6a746')
 k.finish()
}

// V6 00:50 has an unobstructed view of the two seven-row outer blocks,
// the six-row links and the higher, narrow framed bays beside the core.
// Orthophoto 228 fixes the separation of the flat roofs and plant decks.
function biologyWings8(k,windowBay,s){
 const {box,fine,glass,side,surface,beam}=k
 const white=0xeff0eb,wall=0xe5e5de,slate=0x365058,shadow=0x696f6d,band=0xcdd0c9
 const {compressor,pipe,tiles}=roofParts8(k)
 const at=(x,y,z,w,h,d,c)=>box(s*x,y,z,w,h,d,c)
 const line=(x,y,z,w,h,d,c)=>fine(s*x,y,z,w,h,d,c)
 function hood(x,z,w,y,rise,d){
  surface([[s*(x-w/2),y,z],[s*(x+w/2),y,z],[s*(x+w/2),y+rise,z-d],[s*(x-w/2),y+rise,z-d]],slate,[0,1,2,0,2,3])
  line(x,y-.06,z,w+.22,.127,.191,white)
  for(let u=x-w/2+.12;u<x+w/2;u+=.421)
   beam([s*u,y+.037,z],[s*u,y+rise+.037,z-d],.051,0x6b8081)
  at(x,y+rise/2,z-d,w,rise,.22,slate)
 }
 // The thin row at the outer edge is lower than the room block.
 at(61.338,10.583,-.237,2.957,21.166,19.31,wall)
 for(let j=0;j<6;j++){
  const y=1.874+3.469*j
  windowBay(61.35*s,y,9.487,1.947,2.794,2)
  line(61.35,y-.52,9.61,1.93,.069,.121,band)
 }
 at(61.27,21.24,-.24,3.12,.191,19.49,shadow)
 hood(61.379,10.056,3.071,21.022,1.095,2.054)
 for(const [x,w,h,d,n] of [[35.824,15.742,21.393,19.399,6],[51.72,16.099,24.643,19.999,7]]){
  at(x,h/2,0,w,h,d,wall)
  const z=d*.5
  tiles(s*x,0,w-.07,d-.04,h,x>40?0x9c9d99:0x6f7571,3.72)
  for(let j=0;j<n;j++){
   const y=1.924+j*3.486
   for(let u=0;u<4;u++){
    let X=x+(u-1.5)*(w-1.106)/4
    windowBay(s*X,y,z+.093,u===0||u===3?2.683:3.021,1.99,3)
    if(j===n-1)line(X,y-.899,z+.373,2.97,.093,.545,band)
   }
   line(x,y-1.463,z+.063,w,.079,.106,band)
   if(j===0)line(x,.376,z+.138,w,.648,.214,0xaaa69c)
  }
  hood(x,z+.571,w,h-.906,1.677,2.045)
  for(let t of [-1,1]){
   at(x+t*(w*.5-.549),h/2,z+.21,1.086,h+.192,.568,white)
   line(x,h+.359,z*t,w, .701,.254,shadow)
   line(x+t*(w*.5-.205),h+.326,0,.341,.628,d,band)
  }
 }
 // Higher end parapets and the narrow pitched covering around the flat deck.
 for(let u of [44.54,59.02]){
  for(let t of [-1,1]){
   at(u,24.843,t*9.426,1.108,3.26,1.212,white)
   line(u,26.471,t*9.426,1.166,.092,1.236,0x788480)
  }
  at(u,24.954,0,.302,.786,18.61,slate)
  const side=u<50?-1:1
  surface([[s*(u+.48*side),23.563,-9.19],[s*(u+.48*side),23.563,9.19],[s*(u-.643*side),25.321,9.19],[s*(u-.643*side),25.321,-9.19]],slate,[0,1,2,0,2,3])
 }
 const f=side(0,0,0)
 for(let x of [31.63,33.66,35.79])for(let j=0;j<7;j++){
  compressor(f,s*x,-7.143+j*2.187,21.48,1.521,1.562,1.055)
 }
 for(let x of [30.127,36.947,38.761])pipe(s*x,-8.117,s*x,7.679,21.807,.29)
 for(let z of [-7.98,-1.336,5.869])pipe(s*30.05,z,s*41.71,z,21.884,.317)
 for(let z of [-6.06,4.041]){
  at(40.84,21.609,z,5.025,.221,6.54,0x465352)
  for(let j=0;j<5;j++)line(39.026+.91*j,22.33,z,.089,1.376,6.164,0x586b65)
  line(40.82,23.02,z,4.938,.128,6.61,0x425756)
 }
 // The high flank has a glazed slit and narrow horizontal concrete spandrels.
 at(25.298,16.336,1.038,7.89,32.672,24.764,wall)
 for(let j=0;j<9;j++){
  const y=2.328+3.484*j
  windowBay(s*25.765,y,13.544,5.185,1.974,3)
  for(let off of [-.353,.55])line(25.765,y+off,13.826,5.395,.204,.663,white)
  line(25.764,y-1.668,13.495,6.991,.068,.14,band)
 }
 at(25.53,32.686,1.161,7.61,.287,24.415,shadow)
 for(let t of [-1,1])at(25.204+t*3.536,34.174,1.066,.463,3.192,24.681,white)
 for(let z of [-10.82,1.505,13.18])at(25.21,35.554,z,7.534,.466,.501,white)
 for(let j of [-1,1]){
  at(25.278+1.777*j,33.947,12.213,.249,3.063,1.942,white)
  glass(s*(25.228+j*1.639),34.026,11.603,2.956,2.832,.166,0x415868)
 }
 hood(25.305,13.881,7.351,31.417,1.841,2.267)
 for(const u of [21.637,25.37,28.939])at(u,33.398,13.148,.354,4.066,.529,white)
 for(let j=0;j<9;j++)windowBay(s*21.464,2.466+j*3.562,14.829,1.297,3.103,2)
 at(21.535,16.546,13.653,1.824,33.091,2.137,white)
}
