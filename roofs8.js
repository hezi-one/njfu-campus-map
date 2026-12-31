// Visible roof surfaces, with the two Nanshan light wells and three
// library courts kept open. Unit positions are estimates from drone frames.
function roofParts8(k){
 const {box,fine,beam,side}=k,edge=0x878e8e,trim=0xc5c8c5,steel=0x687276
 function tiles(x,z,w,d,y,col,spacing=4){
  fine(x,y+.023,z,w,.046,d,col)
  for(let i=spacing;i<w-.21;i+=spacing)fine(x-w*.5+i,y+.057,z,.035,.028,d,edge)
  for(let i=spacing;i<d-.21;i+=spacing)fine(x,y+.057,z-d*.5+i,w,.028,.035,edge)
 }
 function pipe(x,z,x1,z1,y,r,col=trim){
  const len=Math.hypot(x1-x,z1-z),f=side((x+x1)/2,(z+z1)/2,-Math.atan2(z1-z,x1-x))
  f.fine(0,y,0,len+r*.76,r,r,col)
  if(len>5)for(let i=1.65;i<len;i+=3.34)f.fine(i-len/2,y,0,.066,r*1.23,r*1.21,steel)
 }
 function compressor(f,u,v,y,w=1.21,d=1.27,h=1.54,sideDuct=false){
  f.fine(u,y+.134,v,w+.08,.178,d+.165,steel)
  f.box(u,y+h*.5+.18,v,w,h,d,0xd7dbd9)
  f.fine(u,y+h+.218,v,w*.782,.092,d*.76,0x636967)
  f.fine(u,y+h+.275,v,.101,.04,d*.802,trim)
  f.fine(u,y+.533*h+.16,v+d*.51,w*.811,h*.663,.079,edge)
  if(sideDuct){
   f.fine(u,y+h*.71,v-d*.692,w*.55,.467,d*.786,0xd5d8d8)
   f.fine(u,y+h*.419,v-d*1.063,w*.55,h*.7,.54,trim)
  }
 }
 return {tiles,pipe,compressor}
}

function nanshanRoof8(k){
 const {box,side,fine}=k,{tiles,pipe,compressor}=roofParts8(k)
 const y=29.25,slate=0xa7a59f,al=0xd9dcdb,dark=0x636866
 // V5 08:00, 08:06. L-shaped dark plant bed, paired silver mains,
 // then the long row above the wide staircase on the west face.
 tiles(24.91,-79.07,53.08,25.42,y,slate,4.54)
 tiles(4.94,-54.07,12.79,24.57,y,0x858788,3.806)
 tiles(24.75,-36.61,52.9,24.26,y,slate,5.346)
 tiles(-20.97,-21.69,35.61,22.24,y,0xb1afa7,5.431)
 for(let z of [-91.72,-67.29])fine(24.98,29.567,z,53.14,.624,.249,0xd3d6d3)
 // The two eastern roof slots extend past the two-storey links.
 for(const {left,near,far} of nanshanCourts8){
  const edge=51.74
  fine(left,y+.32,(near+far)*.5,.196,.703,far-near,0xcdd0ce)
  for(const z of [near,far])fine((edge+left)*.5,y+.323,z,edge-left,.702,.221,0xcdd0ce)
 }
 // Avoid filling the west stair head with the condenser arrays.
 fine(4.64,29.398,-85.55,12.88,.184,11.83,0xb5b4ae)
 for(let i=1;i<3;i++)fine(4.54,29.504,-91.57+i*4.119,12.16,.031,.067,0x81827f)
 const west=side(-.347,-62.967,-halfPI)
 for(let i=0;i<13;i++){
  const u=-14.421+i*1.924
  compressor(west,u,-.619,29.317,1.282,1.493,1.784,true)
  west.fine(u,30.971,-3.781,.786,.657,3.791,al)
  west.fine(u,30.238,-5.471,.78,1.879,.677,0xbfc8c6)
  west.fine(u,29.624,-6.264,.788,.561,1.875,al)
 }
 for(let d of [4.741,5.384,6.45])pipe(d,-82.52,d,-48.21,29.664,.325,al)
 const n=side(0,0,0)
 for(let [x,z,count,t] of [[10,-87.11,8,1],[30,-87.11,10,0],[13,-81.331,6,0],[28,-81.331,11,1],[9,-75.98,8,1],[31.7,-75.98,8,0],[9.2,-69.621,5,0],[32,-69.621,7,1]]){
  fine(x+1.013*(count-1),29.429,z,count*2.031,.229,1.663,dark)
  for(let j=0;j<count;j++)compressor(n,x+j*2.025,z,y+.25,1.485,1.538,j%4?1.085:1.314,!!t)
 }
 for(let z of [-89.16,-84.61,-78.747,-73.692]){
  for(let i=0;i<2;i++)pipe(7.65,z+i*.681,49.11,z+i*.681,29.812,.473,al)
  for(let x of [9.23,27.73,46.65])pipe(x,z,x,z+2.13,29.896,.458,al)
 }
 for(let x of [8,26.7,48])pipe(x,-88.86,x,-69.82,29.913,.451,0xc5cbcb)
 for(let z of [-45.214,-44.52])pipe(2.08,z,47.83,z,29.65,.256)
 for(let x of [5.83,17.27,30.57,42.39])for(let dx of [-1.45,0,1.45])compressor(n,x+dx,-41.724,y+.05,1.074,1.52,1.205,false)
 box(41.98,30.657,-39.217,11.129,2.75,5.197,0xd1d4d2)
 fine(41.98,32.051,-39.217,11.348,.201,5.362,0x999c99)
 for(let x of [38.118,45.799])fine(x,30.589,-36.611,2.468,2.421,.101,dark)
 for(let x of [11,12,44])pipe(x,-43.731,x,-24.778,29.674,.267)
 for(let [x,z,count] of [[5.1,-31.47,2],[22.84,-26.47,4],[-8.9,-29,4]]){
  for(let i=0;i<count;i++)compressor(n,x+1.78*i,z,y+.07,1.13,1.11,1.24,true)
 }
 for(let z of [-32.11,-31.58,-11.57])pipe(-37.3,z,0,z,29.563,.19,dark)
 for(let x of [-24.32,-23.84])pipe(x,-32,x,-11.3,29.622,.227)
}

function libraryRoof8(k,isA){
 const {box,fine,side,glass}=k,{tiles,pipe,compressor}=roofParts8(k)
 const al=0xe0e2e1,rim=0x92999b,mesh=0x85949b,steel=0x525e63,dark=0x3d4348
 function screen(f,len,y,h,count,fill){
  const gap=len/count
  f.fine(0,y+.16,0,len,.261,.19,rim)
  for(let j=0;j<=count;j++){
   const x=j*gap-len*.5
   f.fine(x,y+h*.5,0,.098,h,.106,steel)
   f.fine(x,y+.122,.035,.293,.166,.441,0x757878)
   if(j===count||!fill)continue
   f.fine(x+gap*.5,y+.5*h+.166,-.034,gap-.096,h-.443,.07,j%4===1?0xa8b2b5:mesh)
  }
  f.fine(0,y+h,.003,len+.085,.084,.16,steel)
 }
 if(!isA){
  // V4 00:36. Two square openings and the offset east roof run are
  // separated by a continuous roof strip, without a high internal wall.
  const y=21.845
  for(const [x,z,w,d] of [[24.5,-40.7,52.65,10.4],[24.5,-14.31,52.65,10.25],[6.26,-27.5,16.18,15.895],[42.73,-27.5,16.188,15.895],[36.5,-3.25,28.75,11.26],[36.5,23.24,28.75,11.19],[26.22,10,8.06,14.91],[46.76,10,8.04,14.91]])tiles(x,z,w,d,y,0xdddcd7,3.868)
  for(const [x,z,rot,w] of [[24.5,-45.74,Math.PI,52.62],[-1.77,-27.453,-halfPI,36.41],[50.77,-8.5,halfPI,74.54],[36.5,28.8,0,28.65],[10,-9.24,0,23.34]]){
   const f=side(x,z,rot)
   f.box(0,y+.245,0,w,.536,.243,0xd5d7d7)
   f.fine(0,y+.54,.014,w+.05,.053,.31,rim)
  }
  for(const [x,z,w,d] of [[24.5,-27.5,20.28,16.24],[36.5,10,12.31,15.28]]){
   for(let s of [-1,1]){
    fine(x,y+.314,z+s*d/2,w,.685,.225,0xe5e4df)
    fine(x+s*w/2,y+.31,z,.247,.686,d,0xe5e4df)
   }
  }
  const east=side(46.81,0,halfPI),north=side(11.1,-27.5,-halfPI)
  for(let i=0;i<14;i++)compressor(east,18.56-i*2.413,0,y+.081,1.728,1.642,1.03,false)
  for(let i=0;i<8;i++)compressor(north,i*2.034-6.8,0,y+.062,1.311,1.342,1.182,false)
  for(let x of [44.84,45.26])pipe(x,-19.23,x,14.75,22.23,.176,rim)
  for(let x of [12.75,13.171])pipe(x,-35.06,x,-18.05,22.202,.186,rim)
  box(42.14,22.04,23.49,9.84,.264,7.33,0x909a5b)
  for(let i=0;i<=4;i++)fine(38.18+1.973*i,22.18,23.491,.04,.046,7.22,0x6d8343)
  return
 }
 // V3 02:35 and V5 02:29. The outside edge lies several metres beyond
 // the slender blue-grey plant screen. It is not a second solid parapet.
 const y=32.28
 for(let s of [-1,1]){
  tiles(-7.5,20+s*18.442,58.34,20.67,y,0xdcd9ce,2.91)
  tiles(-7.5+s*20.62,20,17.11,16.12,y,0xdcd9ce,2.91)
  const z=20+s*25.35,x=-7.5+s*25.659
  screen(side(-7.5,z,s>0?0:Math.PI),51.298,y,1.974,34,true)
  screen(side(x,20,s*halfPI),50.64,y,1.974,33,true)
  screen(side(-7.5,20+s*8.066,0),24.121,y,1.049,15,false)
  fine(-7.5,y+.093,20+s*28.719,58.75,.224,.25,rim)
  fine(-7.5+s*29.186,y+.097,20,.239,.238,57.63,rim)
  const u=-7.5+s*16.669
  box(u,34.126,20,8.89,3.686,36.738,0x3d3f42)
  fine(u,35.968,20,8.96,.175,36.847,0x7e7b75)
  for(let j of [-1,1]){
   fine(u+j*4.407,36.102,20,.139,.312,36.934,0x545755)
   fine(u,36.102,20+j*18.35,8.92,.316,.179,0x545755)
  }
  for(let i=0;i<6;i++){
   const q=-17.435+i*3.992,z=20+s*13.146
   fine(q,y+.127,z,3.35,.244,6.451,steel)
   for(let j of [-1,1])compressor(side(q,z+j*1.408,s>0?0:Math.PI),0,0,y+.154,1.517,2.411,1.455)
   pipe(q-1.268,z-s*2.66,q-1.268,z+s*3.748,33.371,.489,0xe4e0d6)
   pipe(q-1.268,z+s*3.654,q,z+s*3.654,33.371,.481,0x9d6e4e)
   fine(q,33.454,z+s*3.65,.494,1.974,.501,0x915237)
  }
  for(let t of [17.417,18.206]){
   pipe(-18.643,20+s*t,3.586,20+s*t,34.307,.491,t<18?0xb8906f:0xccccbb)
  }
  for(let i=0;i<3;i++)pipe(-26.883,20+s*(20.971+i*.798),9.35,20+s*(20.971+i*.798),32.811,.331,0xc2c5c2)
  for(let i=0;i<4;i++)fine(u+s*4.765,33.321,6.603+i*8.968,.757,1.966,1.694,0x6c7478)
 }
 const west=side(-30.945,20,-halfPI)
 for(let i=0;i<15;i++)compressor(west,-14.384+i*2.074,0,y+.122,1.393,1.23,1.141,false)
 for(let x of [-32.28,-31.986])pipe(x,1.775,x,37.64,32.971,.206)
 for(let z of [-1.356,40.791])for(let x of [-26.52,-24.36,-22.2])compressor(side(0,0,0),x,z,y+.08,1.72,1.417,.979,false)
 // Narrow seam rhythm in the white stone facing above the fins.
 for(const [x,z,a,len] of [[-37,20,-halfPI,58],[-7.5,-9,Math.PI,59],[22,20,halfPI,58],[-7.5,49,0,59]]){
  const f=side(x,z,a)
  for(let j=0;j<=33;j++)f.fine((j/33-.5)*(len-.261),31.681,1.375,.028,1.297,.031,0xa4a7a8)
 }
}
