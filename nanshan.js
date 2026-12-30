// 教学九楼。边界编号沿用 districts.js。1—8 为停车场、内院和南翼，
// 东侧、北侧和两个采光井仍由 V7 生成。全部尺寸均为按现有轮廓和照片比例的估计。
function nanshanElevations(poi,p){
 const k=kit(poi,305,42.6,.104),{box,glass,fine,side,beam}=k
 const pearl=0xe4e6e4, warm=0xc9cbcc, graphite=0x555960, ledge=0x909496
 const rust=0xbd543a, frame=0x3e5159, blue=0x4a7589
 const wing=(i)=>{
  const [x,z]=p[i-1],[u,v]=p[i]
  let l=Math.hypot(u-x,v-z),a=-Math.atan2(v-z,u-x)
  // Polygon winds clockwise in map space, +local Z faces outside.
  let [X,Z]=localUV(305,42.6,.104,(x+u)/2,(z+v)/2)
  return [side(X,Z,a-.104),l]
 }
 function casement(f,x,y,w,h,c,open=false){
  f.glass(x,y,.245,w,h,.19,c)
  for(const t of [-1,1])f.fine(x+t*w/2,y,.36,.057,h+.05,.084,frame)
  f.fine(x,y+.12*h,.35,w,.081,.091,frame)
  f.fine(x,y-h*.5,.41,w+.13,.1,.32,ledge)
  if(open){
   for(let j=0;j<4;j++)f.fine(x,y+.04*h-j*.125*h,.43+j*.053,w*.94,h*.137,.058,0x5c7d86)
   f.fine(x,y-.41*h,.64,w,.075,.112,frame)
  }
 }
 // 入口侧窄窗排入深灰框架，窗间用赭色凹槽分组。
 function bank(i,levels,packs,per,red,shadeFloors,margin=1.1){
  const [f,len]=wing(i),rise=27.9/levels,span=len-2*margin,pitch=span/packs
  f.box(0,14.12,-.055,len,28.21,.33,warm)
  for(let l=0;l<levels;l++){
   const y=.22+(l+.5)*rise,grey=l<shadeFloors
   const col=grey?graphite:pearl
   f.box(0,y,.103,len-.08,rise,.162,col)
   f.box(0,.25+l*rise,.404,len,.91,.89,col)
   f.fine(0,.25+l*rise-.452,.61,len,.058,.45,ledge)
   for(let j=0;j<packs;j++){
    const x=(j-(packs-1)/2)*pitch
    const div=(pitch-.59)/per
    // Ground-floor axis occupied by the outdoor steps at the parking entrance.
    const stairs=i===1&&l<=1&&Math.abs(x)<10.75
    if(!stairs)for(let m=0;m<per;m++){
     let u=x+(m-(per-1)/2)*div
     casement(f,u,y+.05,div*.616,rise-1.14,[0x466474,blue,0x507686,0x5a8391][(l+j+m)%4],l>0&&(m+2*l+j*3)%9===2)
     if(red&&!l)f.fine(u-div*.427,y,.45,.205,rise-.79,.52,rust)
    }
    if(!stairs&&red)f.box(x+pitch*.5-.43,y,.34,.56,rise-.86,.39,rust)
    if(j||red)f.box(x-pitch*.5,y,.47,.51,rise-.82,.82,col)
    for(let b=1;b<4;b++)f.fine(x-pitch/2+pitch*b/4,y-rise/2,.861,.024,.87,.029,0x9e9fa0)
   }
  }
  f.box(0,28.43,.34,len+.06,1.52,.91,pearl)
  f.fine(0,29.23,.3,len+.1,.112,1.12,ledge)
  return [f,len]
 }
 // 教学九楼-停车场侧全景图。保留主楼七层及上一版入口所在位置。
 const [parking,L]=bank(1,7,7,5,false,2,3.66)
 bank(2,6,4,5,false,2)
 for(const s of [-1,1]){
  const x=s*(L/2-3.81)
  parking.box(x,14.46,.45,7.49,28.91,.78,pearl)
  parking.box(x,4.1,.85,7.5,8.2,.16,graphite)
  for(let y=2.38;y<28.3;y+=4)for(const u of [-.73,.73])casement(side(-3.03,-62.67,-halfPI),x+u,y,.94,2.64,blue)
 }
 parking.glass(0,4.27,.57,17.4,7.41,.52,0x304b56)
 for(let j=-7;j<=7;j++)parking.fine(j*1.22,4.25,.86,.09,7.55,.14,ledge)
 for(const y of [3.09,4.19,5.67,7.26])parking.fine(0,y,.87,17.47,.106,.14,ledge)
 parking.box(0,4.1,2.29,17.8,.56,4.11,warm)
 for(let t of [-1,1])parking.box(7.75*t,2.18,3.51,.52,4.35,.54,graphite)
 for(let j=0;j<22;j++){
  const h=4.22*(1-j/22)
  parking.box(0,.15+h/2,4.59+.43*j,13.85,h,.46,j%2?0xbbbdbb:0xc8c9c7)
  for(let u of [-6.89,-2.34,2.34,6.89]){
   if(!(j%2))parking.fine(u,h+.64,4.59+.43*j,.081,1.04,.072,ledge)
   parking.fine(u,h+1.13,4.59+.43*j,.116,.14,.49,0xdededa)
  }
 }
 // 教学九楼-庭院入口正视图和转角斜视图。开敞门廊，两侧橘色竖向窗间墙。
 bank(4,5,5,4,true,1);bank(6,5,5,4,true,1)
 bank(8,5,6,5,true,1,3.64)
 for(const i of [3,7]){
  const [f,len]=wing(i)
  f.box(0,14.5,.09,len,28.98,.54,0xd3d6d5)
  for(let j=0;j<=10;j++)f.fine(0,.26+j*2.83,.382,len,.036,.043,0xa6a7a4)
  for(let j=1;j<5;j++)f.fine(len*(j/5-.5),14.5,.382,.038,28.9,.044,0xb3b5b1)
  for(let y=3.25;y<28.55;y+=5.45)for(let x of [-.96,.96]){
   const u=(i===7?-1:1)*len*.273+x
   f.glass(u,y,.43,1.23,3.41,.16,blue)
   f.fine(u,y+.26,.54,1.27,.107,.123,frame)
   f.fine(u,y-1.44,.55,1.27,.13,.16,frame)
  }
 }
 const [door,width]=wing(5)
 door.box(0,14.55,.03,width,29.12,.28,pearl)
 for(let l=0;l<2;l++){
  const y=18.74+l*5.44
  for(let t of [-1,1])for(let j=0;j<5;j++)casement(door,t*(.73+j*1.44),y, .68,3.91,blue)
  door.fine(0,y+2.29,.42,width,.55,.52,pearl)
 }
 door.box(0,7.95,.19,width,15.89,.57,graphite)
 door.glass(0,7.94,.67,15.53,15.64,.27,0x507a89)
 for(let j=-7;j<=7;j++)door.fine(j*1.108,7.99,.87,.091,15.63,.162,frame)
 for(let y of [.42,2,4.73,6.7,8.8,12.11,14.11,15.81])door.fine(0,y,.89,15.68,.105,.18,frame)
 for(let s of [-1,1]){
  door.box(s*8.85,7.94,.72,2.14,15.87,.83,graphite)
  door.box(s*4.71,3.19,1.74,.34,6.2,1.67,frame)
  door.glass(s*2.41,2.11,1.04,4.27,3.87,.34,0x233840)
  for(let j=-1;j<=1;j++)door.fine(s*2.41+j*1.17,2.01,1.273,.08,3.82,.085,warm)
  door.fine(s*2.4,2.17,1.29,4.19,.104,.067,0x86ced0)
 }
 door.box(0,3.15,1.55,.83,6.1,1.12,0x75a9b1)
 door.box(0,6.42,2.31,10.92,.47,3.88,graphite)
 door.fine(0,6.69,2.35,11.04,.101,4,0xa0a5aa)
 for(let i=-5;i<=5;i++)door.fine(i,6.16,2.33,.086,.17,3.79,frame)
 // Paving and expansion joints from the courtyard photograph.
 box(-20,.188,0,40,.042,20,0xb4b1ab)
 for(let i=1;i<27;i++)fine(-1.45*i,.214,0,.027,.016,19.89,0x838683)
 for(let j=-6;j<=6;j++)fine(-20,.216,j*1.45,39.81,.016,.025,0x939390)
 nanshanRoof8(k)
 k.finish()
}
