// 教学九楼。边界编号沿用 districts.js。1—8 为停车场、内院和南翼，
// 东侧高层开口据 DT29-01、03 和第五段 07:54；低连廊及窗带据中庭两张近照。
// 轴网仍沿用原有两个院落的落点。尺寸按现有轮廓和照片比例估算。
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
 nanshanAtrium8(k,casement)
 nanshanRoof8(k)
 k.finish()
}

// Work in the same coordinates for the roof slots, facade strips and link.
const nanshanCourts8=courts.map(poly=>{
 const [a,b,c,d]=poly.slice(0,4).map(q=>localUV(305,42.6,.104,...q))
 return {left:(a[0]+d[0])/2,right:(b[0]+c[0])/2,near:(a[1]+b[1])/2,far:(c[1]+d[1])/2}
})
function nanshanEastGaps8(p){
 const [,z]=localUV(305,42.6,.104,...p[10])
 return nanshanCourts8.map(({near,far})=>[z-far,z-near]).reverse()
}
function nanshanOutline8(p){
 const out=p.slice(0,11)
 const [x]=localUV(305,42.6,.104,...p[10])
 const pt=(u,v)=>localPoint(305,42.6,.104,u,v)
 for(const {left,near,far} of [...nanshanCourts8].reverse())
  out.push(pt(x,far),pt(left,far),pt(left,near),pt(x,near))
 return out.concat(p.slice(11))
}
function nanshanAtrium8(k,casement){
 const {box,side,fine}=k
 const wall=0xe0dfd9,rust=0xad4b36,basalt=0x747475,rail=0xaeb2b1,al=0x888c8a
 // DT29 and the reverse aerial show the three parallel blocks. Two grey
 // storeys run beneath the pale window bands. The open upper slots continue east.
 for(const [idx,{left,right,near,far}] of nanshanCourts8.entries()){
  const east=51.74,mid=(near+far)*.5,w=far-near
  const shift=idx===0?7:6
  const rise=27.94/shift
  function strip(f,length,rows,groups){
   const pitch=(length-.58)/groups,step=27.94/rows
   for(let j=0;j<rows;j++){
    const c=j<2?basalt:wall,y=.24+step*(j+.5)
    f.box(0,y,.012,length,step,.25,c)
    f.box(0,y-step/2,.257,length,.924,.559,c)
    f.fine(0,y-.5*step-.455,.524,length,.052,.055,al)
    for(let b=0;b<groups;b++){
     const x=(b-(groups-1)*.5)*pitch,sw=pitch/5
     for(let n=-2;n<=2;n++){
      const u=x+n*sw
      casement(f,u,y,sw*.606,step-.92,0x52646d,j>=1&&(j*2+n+3*b)%7===0)
      f.fine(u+sw*.468,y,.265,.38,step-.93,.49,c)
     }
     f.fine(x-pitch*.5,y,.317,.314,step-.88,.53,rust)
     f.fine(x-pitch*.5-.24,y,.416,.216,step-.87,.316,c)
     f.fine(x,y-step*.5,.541,.029,.872,.028,al)
    }
   }
   f.box(0,28.407,.168,length+.025,1.6,.633,wall)
   f.fine(0,29.205,.13,length+.025,.101,.772,al)
  }
  const len=east-left
  strip(side((left+east)/2,near,0),len,shift,5)
  strip(side((left+east)/2,far,Math.PI),len,6-idx,5)
  // The two-storey block steps down at the far end of each court.
  // Avoid adding the temporary greenhouses or screens seen during renovation.
  const height=2*rise+.762,depth=east-right
  function deck(x1,z1,x2,z2,under){
   const u=(x1+x2)/2,v=(z1+z2)/2,l=x2-x1,d=z2-z1
   box(u,(height+under)/2,v,l,height-under,d,basalt)
   fine(u,height+.048,v,l,.135,d,0x717270)
   fine(x2-.092,height+.232,v,.192,.472,d,basalt)
   for(let n=1;n<l/2.77;n++)fine(x1+n*2.77,height+.124,v,.033,.025,d,0x505457)
   for(let n=1;n<d/3.196;n++)fine(u,height+.127,z1+n*3.196,l,.022,.043,0x505457)
  }
  // The shoulder of the L-shaped roof lies directly above the opening
  // in the right-hand four bays. Only the photographed link is cut through.
  const opening=idx===0, jamb=mid+w*.153, end=far-.605, outer=right+depth*.284
  if(opening){
   const top=rise-.072
   deck(right,near,east,jamb,0)
   deck(right,jamb,outer,far,top)
   fine((east+outer)/2,height+.221,jamb-.086,east-outer,.446,.169,basalt)
   box((outer+right)/2,top/2,(far+end)/2,outer-right,top,far-end,basalt)
   fine((right+outer)*.5,top-.012,(jamb+end)/2,outer-right,.069,end-jamb,0xc6c6bc)
   const u=(right+outer)*.5
   for(const z of [jamb+.146,end-.146]){
    box(u,.512,z,outer-right+.53,.488,.34,0x979592)
    for(let i=0;i<=5;i++)fine(right-.19+i*(outer-right+.34)/5,1.212,z,.047,.948,.057,rail)
    for(let i=0;i<4;i++)fine(u,.946+i*.233,z,outer-right+.482,.05,.047,0xdbdcd6)
   }
   box((east+right)/2,.193,(jamb+far)/2,depth+.08,.138,far-jamb,0xaaa99e)
   for(let j=0;j<6;j++)fine(right-.536+j*.082,.278,(jamb+end)/2,.041,.021,end-jamb,0x49494b)
  }else deck(right,near,east,far,0)
  fine(right+.098,height+.232,mid,.223,.471,w,basalt)
  const link=side(right,mid,-halfPI)
  for(let j=0;j<2;j++){
   const sy=.28+j*rise
   if(opening&&!j)link.box((near+jamb)/2-mid,sy,.233,jamb-near,.796,.55,basalt)
   else link.box(0,sy,.233,w,.796,.55,basalt)
   for(let i=0;i<12;i++){
    if(opening&&j===0&&i>=8)continue
    const u=(i-5.5)*(w-.453)/12
    casement(link,u,sy+rise*.5,.794,rise-.869,0x40515a,j===1&&[1,6,7,10].includes(i))
    link.fine(u-.431,sy+rise*.5,.434,.099,rise-.878,.41,rust)
    link.fine(u+.601,sy+rise*.5,.27,.369,rise-.769,.527,basalt)
    for(let t=0;t<7;t++)link.fine(u+(t-3)*.101,sy+.828,.503,.018,.85,.028,rail)
    link.fine(u,sy+1.259,.534,.837,.042,.046,rail)
   }
  }
  link.box(0,height-.467,.255,w,1.026,.59,basalt)
  link.fine(0,height+.049,.47,w,.092,.22,al)
  const span=right-left
  box(left+span/2,.221,mid,span+.16,.102,w,0xb3ac9e)
  for(let i=1;i<25;i++)fine(left+span*i/25,.276,mid,.019,.014,w,0x898780)
  for(let j=1;j<21;j++)fine(left+span/2,.275,near+w*j/21,span,.014,.021,0x888681)
 }
}
