// Old stadium. Verified in video 02 00:59–01:05, 04 00:55–01:10,
// 05 00:47, photos 65–69 and the e081ac90 overhead. Coordinates in metres.
function oldTrack8(g){
 const red='#af5d52',border='#ead3b5'
 function track(r,c){
  g.beginPath();g.roundRect(-r,-44-r,2*r,88+2*r,r)
  if(c){g.fillStyle=c;g.fill()}else g.stroke()
 }
 const fill=(c,x,z,w,d)=>{g.fillStyle=c;g.fillRect(x,z,w,d)}
 function shape(c,p){g.fillStyle=c;g.beginPath();for(const q of p)g.lineTo(...q);g.closePath();g.fill()}
 track(49.85,'#919c65')
 track(49,red)
 g.save()
 track(38.87,'#829360')
 g.clip()
 // The two end areas are red. A broad grass rectangle between them and a
 // T-shaped run-up with two inset grass islands can be seen from above.
 fill('#b36153',-39,-84,78,29.4)
 fill('#ad5b50',-39,55.4,78,29.6)
 shape('#89905a',[[-25.2,65.7],[-3.3,65.7],[-3.3,81.39],[-9.81,79.4],[-16.7,76.6],[-23.3,71.6]])
 shape('#828750',[[25.2,65.7],[3.3,65.7],[3.3,81.39],[9.81,79.4],[16.7,76.6],[23.3,71.6]])
 let seed=279
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 // Local mottling is procedural, with a fixed seed. No fabricated soccer lines.
 for(let n=0;n<5200;n++){
  const x=rnd()*79-39.5,z=rnd()*171-85
  g.fillStyle=n%3===1?'rgba(201,166,116,.062)':'rgba(70,63,36,.041)'
  g.beginPath();g.ellipse(x,z,.23+rnd()*2.96,.16+1.3*rnd(),rnd(),0,Math.PI*2);g.fill()
 }
 g.restore()
 g.strokeStyle=border;g.lineWidth=.091
 for(let i=0;i<=7;i++)track(49-i*1.445)
 g.beginPath()
 for(const z of [-44,44])for(let s of [-1,1]){
  g.moveTo(38.87*s,z);g.lineTo(49*s,z)
  for(let j=1;j<=6;j++){g.moveTo(s*(49-j*1.445),z+.55);g.lineTo(s*(49-j*1.445),z+1.7)}
 }
 g.stroke()
 g.lineWidth=.118;g.strokeStyle='#ebd4a7'
 g.strokeRect(-22.66,57.66,45.32,3.39)
 g.beginPath();g.moveTo(-1.9,61.08);g.lineTo(-1.9,82.72);g.moveTo(1.9,61.08);g.lineTo(1.9,82.72);g.stroke()
 fill('#b88d6c',-28.7,57.59,5.41,3.73)
 fill('#868854',-28.34,57.78,4.79,3.22)
 fill('#d6cdb1',-22.13,57.7,.35,3.31)
}
// The stepped edge is concentric with the near end of the oval. Joined
// quadrilateral strips let the risers follow the bend without overlapping boxes.
function oldGym8(k,poi,windowGrid){
 const {box,fine,pt,side,glass,beam,sign,surface}=k
 const white=0xf0eee7,putty=0xcecec6,graphite=0x514f52,green=0x436d58,blue=0x365260
 for(const s of [-1,1]){
  box(s*24.4,10.171,-.09,6.78,.119,25.754,graphite)
  for(let d of [-1,1])fine(s*24.4,10.396,12.84*d,6.91,.489,.248,putty)
  fine(s*27.735,10.452,-.06,.248,.536,25.907,white)
  for(let i=-3;i<=3;i++)fine(s*24.46,10.242,i*3.55,6.34,.033,.061,0x8b8581)
  // The side canopies above the windows recede around the corner in photo 65.
  for(let z=-10;z<=10;z+=4)for(let j of [4.23,8.62]){
   box(s*28.334,j,z,.995,.184,2.71,white)
   fine(s*28.261,j-.142,z,.716,.151,2.21,0xbabbb6)
  }
 }
 // Slightly recessed dark upper roof with low white parapets. Front field
 // of eight windows has two narrower ends, distinct from the rear elevation.
 box(0,13.141,0,41.95,.153,26.99,0x594f53)
 for(let j=-6;j<=6;j++)fine(0,13.229,j*1.82,41.84,.032,.071,0x70676a)
 for(const s of [-1,1]){
  box(s*20.939,13.501,0,.204,.877,27.143,white)
  box(0,13.489,13.432*s,42.14,.88,.23,white)
 }
 const f=side(0,13.493,0)
 for(const t of [-1,1]){
  for(let i=0;i<=3;i++){
   const x=t*(i<3?2.609+i*5.244:17.546),w=i===3?2.045:4.131
   windowGrid(f,x,7.804,.114,w,3.139,i===3?3:6,0x7a6256)
   f.fine(x,7.47,.267,w,.08,.135,0x967768)
   f.fine(x,8.783,.267,w,.071,.135,0x967768)
   if(i<3){
    const u=t*(5.7+i*5.82)
    f.fine(u,2.505,.16,5.11,1.582,.209,0x6b746b)
    f.glass(u,2.484,.314,4.892,1.29,.149,0x739d93)
    f.fine(u,3.273,.391,5.216,.169,.716,0x78a889)
    for(let q=-1;q<=1;q++)f.fine(u+q*1.26,2.45,.44,.078,1.454,.103,0xb3baa9)
   }
  }
  f.fine(t*10.42,7.019,.185,.114,12.249,.136,0xbbbaae)
  f.fine(t*10.42,12.577,.244,.213,.252,.261,0x656565)
 }
 f.sign('体',-5.334,11.181,.241,1.776,2.045,'#a6793d')
 f.sign('育',0,11.181,.241,1.776,2.045,'#a6793d')
 f.sign('馆',5.334,11.181,.241,1.776,2.045,'#a6793d')
 box(0,2.93,14.3,5.34,4.193,1.87,0xdbd9cb)
 glass(0,2.86,15.31,4.33,3.283,.24,0x516673)
 for(let i=-2;i<=2;i++)fine(i,2.84,15.478,.09,3.382,.12,putty)
 fine(0,3.714,15.512,4.29,.088,.096,0xd3d0be)
 box(0,5.112,15.37,5.913,.35,3.174,white)
 fine(0,5.313,15.4,5.73,.077,2.881,0x7f7b76)
 for(let i=0;i<3;i++)box(0,.711+i*.092,17.763-i*.423,6.56,.977+i*.197,.461,0xa8a7a0)
 for(const s of [-1,1])fine(2.543*s,1.485,16.39,.688,.059,2.671,0xa84636)
 const slabs=[],tri=[],colors=[],post=[]
 function quad(p,q,r,s,color){
  let i=slabs.length;slabs.push(p,q,r,s);tri.push(i,i+1,i+2,i,i+2,i+3)
  colors.push(color,color,color,color)
 }
 const bend=(t,r,y)=>[1.89+r*Math.sin(t),y,88.89-r*Math.cos(t)]
 const deck=1.149
 for(const s of [-1,1]){
  const N=29
  for(let i=0;i<N;i++){
   let a=s*i*.01844,b=s*(i+1)*.01844
   const r=60.84
   const A=bend(a,r,deck),B=bend(b,r,deck)
   quad([A[0],deck,12.61],[B[0],deck,12.61],B,A,i<18?0xc9c5bb:0xb9b6ad)
   if(!i||i%5===0)beam(A,[A[0],deck,13.5],.046,0x9d9a94)
   if(i===N-1)quad(B,[B[0],deck,12.61],[B[0],.17,12.61],[B[0],.17,B[2]],0xa4a099)
   if((s<0&&i<5)||(s>0&&i<2))continue
   for(let j=0;j<4;j++){
    const r1=r-j*.826,y=deck-j*.235,r2=r1-.826
    const p=bend(a,r1,y),q=bend(b,r1,y),u=bend(b,r2,y),v=bend(a,r2,y)
    quad(p,q,u,v,j%2?0x928f87:0x9f9d96)
    quad(v,u,bend(b,r2,y-.235),bend(a,r2,y-.235),0x6c6c67)
    beam(v,u,.053,0xc1bdb2)
   }
   let A0=bend(a,56.84,.21),B0=bend(b,56.84,.21)
   quad(A0,B0,bend(b,54.43,.21),bend(a,54.43,.21),0xb1ada1)
   quad(bend(a,54.43,.212),bend(b,54.43,.212),bend(b,49.32,.212),bend(a,49.32,.212),i%3?0x72935a:0x72945c)
   if(i%3===0)beam(bend(a,54.36,.21),bend(a,54.36,2.81),.116,green)
   for(let y of [.342,1.617,2.73])beam(bend(a,54.36,y),bend(b,54.36,y),.061,green)
   for(let l=0;l<5;l++){
    const t=a+(b-a)*l/5
    beam(bend(t,54.36,.282),bend(t,54.36,2.76),.021,0x507964)
   }
  }
 }
 surface(slabs,colors,tri,false)
 box(0,.167,36.041,7.39,.145,8.89,0xb7ac92)
 for(let i=-3;i<=3;i++)fine(i,.244,36.044,.033,.017,8.88,0x998e76)
 // Central flag platform is separate from the side tiers. Seven narrower
 // risers and a dark kerb are visible in 00:57.
 const honey=0xc3937d
 box(0,.711,27.19,7.81,1.06,3.899,honey)
 fine(0,1.263,27.19,7.588,.099,3.826,0xc9a395)
 for(let j=0;j<7;j++){
  let h=1.272-j*.15
  box(0,h*.5,29.316+j*.426,7.921,h,.458,honey)
  fine(0,h,29.53+j*.426,7.848,.051,.067,0xe1c1a3)
 }
 for(const s of [-1,1]){
  box(s*3.891,1.343,27.19,.215,.393,4.073,0x89594e)
  beam([s*3.899,1.445,29.2],[s*3.899,.473,32.332],.177,0x825248)
 }
 const cyl=(x,y,z,d,h,c)=>{const [u,v]=pt(x,z);post.push([u,y,v,d,h,d,0,c])}
 cyl(0,1.412,27.193,.492,.322,0x827f76)
 cyl(0,10.023,27.193,.176,17.492,0xcccfcd)
 cyl(0,18.788,27.193,.272,.152,0xc9bd99)
 // A short folded fabric, modelled on the flag as seen from the field.
 const flag=[[.081,18.497,27.188],[.754,18.269,27.336],[1.422,17.979,27.153],[2.198,17.535,27.549],[2.711,17.211,27.437]]
 let verts=[],index=[]
 for(const [j,v] of flag.entries()){
  verts.push(v,[v[0]-.04,v[1]-1.768,v[2]+.144])
  if(j)index.push(j*2-2,j*2,j*2+1,j*2-2,j*2+1,j*2-1)
 }
 surface(verts,0xd73731,index)
 for(const [x,y,r] of [[.502,17.948,.238],[.941,18.056,.076],[1.073,17.841,.076],[1.083,17.592,.075],[.931,17.432,.074]]){
  const p=[[x,y,27.49]],idx=[]
  for(let i=0;i<10;i++){
   let t=.2*Math.PI*i,d=i%2?r*.391:r
   p.push([x+d*Math.sin(t),y+d*Math.cos(t),27.493])
   idx.push(0,i+1,(i+1)%10+1)
  }
  surface(p,0xffda59,idx,false)
 }
 // V4 00:55: two mature palms to the left, four uneven palms to the right.
 const fan=[],fanIdx=[],fanRgb=[]
 for(const [x,z,h] of [[-10.98,25.03,7.72],[-7.47,25.45,7.07],[8.34,25.51,7.48],[12.81,25.54,6.34],[17.14,25.97,4.55],[21.91,26.32,5.53]]){
  cyl(x,deck,z,2.366,.172,0x999a81)
  cyl(x,deck+.073,z,2.233,.137,0x85a152)
  cyl(x,(h+deck)/2,z,.312,h-deck,0x795a3f)
  for(let j=0;j<14;j++){
   const a=j*2.399+x,t=Math.sin(a),c=Math.cos(a),height=h+.55+.633*Math.sin(j*1.21)
   const length=h*.213+.177*Math.sin(j*3),col=[0x507738,0x4c692e,0x78903a,0x688e42][j%4]
   let n=fan.length
   for(const [l,y,w] of [[0,h,0],[.44,height,.283],[.84,height-.271,.337],[1.16,height-.964,.018]]){
    for(let s of [-1,0,1]){
     fan.push([x+t*length*l+c*s*w,y-.29*Math.abs(s)*w,z+c*length*l-t*s*w])
     fanRgb.push(col)
    }
   }
   for(let d=0;d<3;d++)for(let b=0;b<2;b++){
    const i=n+d*3+b;fanIdx.push(i,i+1,i+4,i,i+4,i+3)
   }
  }
 }
 surface(fan,fanRgb,fanIdx)
 aerialRound(post,poi,12)
}
// Plain old infield and the blue jump mat on its southern apron, V2 01:04.
function oldField8(){
 T.splice(0,T.length,...T.filter(([x,z])=>{
  const [u,v]=localUV(-267,-262,-.57,x,z)
  return Math.hypot(u,Math.max(Math.abs(v)-44,0))>51.56
 }))
 const pitch=sportSurface(-267,-262,.219,102,190,-.57,10,oldTrack8)
 const k=kit(null,-267,-262,-.57)
 k.box(25.71,.673,59.1,7.291,.883,5.45,0x538bb0)
 k.fine(25.71,1.14,59.1,7.265,.09,5.435,0x6da9ce)
 k.fine(25.71,1.192,59.1,.058,.038,5.435,0x7fb0cc)
 for(let s of [-1,1]){
  k.fine(s*1.92,.262,71.8,.115,.057,21.3,0xe2cda5)
 }
 k.finish()
 return pitch
}
