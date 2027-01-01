const trim=[]
function shapeOf(p,n){
 const edge=n.startsWith('教学九楼')?nanshanOutline8(p):p
 return new A.Shape(edge.map(([x,z])=>new A.Vector2(x,-z)))
}
function architecture(){
 const cream=0xf4eee1,glass=0x476478,steel=0x8599a5
 function frame(cx,cz,a){
  let c=Math.cos(a),s=Math.sin(a)
  return (x,y,z,w,h,d,col)=>trim.push([cx+x*c+z*s,y,cz-x*s+z*c,w,h,d,a,col])
 }
 for(let [p,n,h] of B){
  let nine=n.startsWith('教学九楼'),tower=n.startsWith('玄武公寓'),dorm=n.includes('学生公寓')||n=='南林二村'

  if(housingKey8(n)||!nine&&!tower&&!dorm)continue
  for(let i=1;i<p.length;i++){
   let [x,z]=p[i-1],[u,v]=p[i],l=Math.hypot(u-x,v-z)
   if(l<4||nine&&i<=8)continue
   let f=frame((x+u)/2,(z+v)/2,-Math.atan2(v-z,u-x))
   if(tower){
    if(Math.abs(u-x)>Math.abs(v-z)){
     for(let y=3.2;y<=48;y+=3.2){f(0,y,0,l,.36,3.4,cream);f(0,y+.54,0,l,.76,3.1,steel)}
     for(let j=0;j<=l;j+=5)f(j-l/2,24,0,.65,48,3.6,cream)
    }else if(l>15){f(0,24,0,10,48,2,0xb8aca0);for(let y=2;y<48;y+=3.2)f(0,y,0,7,1.9,2.3,glass)}
   }else if(nine){
    const gaps=i===11?nanshanEastGaps8(p):[]
    for(let j=1;j<l;j+=4)if(!gaps.some(([a,b])=>j>a-.4&&j<b+.4))
     f(j-l/2,14,0,.8,28,1.2,j%12==1?0xad563e:cream)
    let u=0
    for(const [a,b] of [...gaps,[l,l]]){
     for(let y=4;y<=28;y+=4)f((u+a-l)/2,y,0,a-u,.72,1.4,0xd4d7d7)
     u=b
    }
   }else if(dorm&&l>27){
    for(let j=3;j<l-2;j+=7)for(let y=1.6;y<h-1;y+=3.6)f(j-l/2,y,0,5,.85,2.6,0xe9dfce)
   }
  }
  if(tower){let v=places.find(o=>o.n==n).v;let f=frame(v.x,v.z,.45);f(0,50,0,14,4,10,cream);f(0,52.2,0,15,.6,11,steel)}
 }
 for(let x=-225;x<126;x+=9){
   let z=-614-.48*(x+225)
   if(x<-100||x>-43&&x<-31||x>21&&x<35||x>92)T.push([x,z+18,4])
   if(x<-100)T.push([x,z+30,5])
 }
 for(let z=-56;z<70;z+=9)T.push([235,z,5]) // Keep the parking apron clear, V5 08:00.
 for(let x=286;x<355;x+=10)T.push([x,-70,4])
 const facade=batch(new A.BoxGeometry(),mat(0xffffff),trim)
 facade.castShadow=false
}
