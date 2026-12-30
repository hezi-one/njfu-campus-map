// Each site has its own envelope, bay spacing and equipment layout.
const residentialWhite=0xeeeFE9
function northResidence(k,w,d,num){
 const cream=0xf2f2ed,teal=0x608b87,sky=0x79989b,alum=0xbfc7c4,base=0xabaea5
 let h=10.83,lip=d/2,n=Math.round(w/3.66),bay=(w-1.4)/n
 k.box(0,5.51,0,w,h,d,cream)
 k.box(0,.67,0,w+.25,.95,d+.24,base)
 k.box(0,10.99,0,w+.42,.47,d+.42,cream)
 k.fine(0,11.26,0,w-.45,.18,d-.45,0xa1aaa9)
 k.box(-w*.26,11.92,-1.17,5.4,1.56,5.15,0xe8e9e1)
 k.box(w*.36,11.92,-1.17,5.4,1.56,5.15,0xe8e9e1)
 for(let side of [-1,1]){
  const f=k.side(0,side*lip,side<0?Math.PI:0)
  f.fine(0,11.46,0,w,.39,.33,cream)
  for(let j=0;j<3;j++)f.fine(0,11.78+.25*j,0,w,.047,.07,0x70817f)
  for(let i=0;i<=n;i++){
   const x=bay*(i-n/2)
   f.fine(x,11.94,0,.071,1.04,.072,0x758481)
   f.box(x,5.83,.13,.44,10.69,.49,0xe1e6e3)
   if(i%3==0)f.fine(x-.31,5.81,.36,.115,10.81,.13,0xcad2ce)
   if(i==n)continue
   const u=x+bay*.5,ww=bay-.89
   for(let floor=0;floor<3;floor++){
    const y=2.62+floor*3.37
    f.fine(u,y,.081,ww+.17,2.26,.17,teal)
    f.glass(u,y,.177,ww,2.087,.086,(i+floor)%5==0?0x91aba9:sky)
    f.fine(u,y+.57,.254,ww,.085,.08,teal)
    for(let s of [-1,1])f.fine(u+s*ww*.184,y,.25,.078,2.1,.096,teal)
    f.fine(u,y-1.17,.24,ww+.34,.135,.48,0xd9e0dd)
    if(floor>0&&i%2==1){
     const p=x-.82
     f.fine(p,y-1.59,.57,1.02,.67,.55,0xe6e6df)
     f.fine(p-.103,y-1.59,.852,.53,.5,.042,0x859192)
     for(let j=0;j<4;j++)f.fine(p-.103,y-1.79+j*.13,.882,.53,.026,.038,0xd4d7d2)
     f.fine(p,y-2,.56,1.13,.078,.79,0x747e80)
    }
   }
  }
  const end=k.side(side*w/2,0,side*halfPI)
  end.box(-1,5.55,.48,6.4,10.71,.98,0xe4e8e4)
  end.glass(-2.71,5.58,1.1,1.26,9.62,.24,0x698687)
  for(let i=1;i<=6;i++)end.fine(-2.71,i*1.64,1.26,1.32,.12,.124,alum)
  end.fine(4.53,8.66,.14,1.29,1.29,.2,0x155572)
  end.sign(String(num),4.53,8.66,.256,1.11,.84,'#fffdf4')
  for(let j=0;j<3;j++)end.fine(0,11.76+.25*j,0,d,.064,.07,0x677b7d)
  for(let j=-lip;j<=lip;j+=2.64)end.fine(j,11.83,0,.067,1.1,.07,0x768887)
 }
 k.box(0,.59,lip+2.36,w+.24,.81,.82,0x959188)
 k.fine(0,1.05,lip+2.36,w+.48,.159,.96,0xc1bba8)
 for(let i=0;i<w-1.5;i+=1.58){
  k.fine(-w/2+i+.83,1.35,lip+2.25,1.66,.7+.09*Math.sin(i),1.14,i%7<2?0x587330:0x65893a)
  k.fine(-w/2+i+.51,.62,lip+2.786,1.03,.43,.04,i%5<2?0xa9988b:0xb6afa1)
 }
 if(num==23){
  for(let s of [-1,1]){
   const u=(w/2+4.2)*s
   for(let j=-8;j<=8;j++)k.fine(u+j*.31,1.52,lip+2.32,.07,2.51,.08,0x6a473d)
   for(let j=0;j<3;j++)k.fine(u,.49+j*1.06,lip+2.32,5.1,.07,.086,0x634c42)
  }
 }
}
function pairedResidence(k,w,d,num,id){
 const wall=0xeeeDE6,stone=0xbcc1c2,slate=0x666f7d,h=19.55,lip=d/2-1
 const n=Math.round((w-4)/3.7),bay=(w-4)/n,end=id%2==0?1:-1
 k.box(0,h/2,0,w-1,h,d-2,wall)
 k.box(0,.67,0,w-.8,.91,d-1.75,0x9d9f9f)
 k.box(0,h-.18,0,w,.53,d,stone)
 k.hip(0,0,w-1,d*.73,h+.19,2.57,slate,w-3.62)
 for(const s of [-1,1]){
  const f=k.side(0,s*lip,s<0?Math.PI:0)
  f.fine(0,h+.08,.87,w,.71,.21,wall)
  for(let i=0;i<n;i++){
   const u=(i-(n-1)*.5)*bay,ww=bay*.71
   for(let j=0;j<6;j++){
    let y=2.07+j*3.18
    f.glass(u,y,.055,ww,1.84,.175,j%4==i%3?0x738c9a:0x536e7b)
    for(let a of [-1,1])f.fine(u+ww*.16*a,y,.178,.11,1.84,.1,0xe1e2db)
    f.fine(u,y+.39,.18,ww,.09,.086,0xe1e3de)
    f.fine(u,y-1.01,.2,ww+.38,.18,.39,0xd1d4d2)
    if(i%3==0)f.fine(u+bay*.43,y-.79,.31,.69,.52,.66,0xc2c7c8)
   }
   if(i%2==1)f.box(u,h+.5,-.54,.34,1.13,3.65,wall)
  }
  f.box(-w/2+1.93,10,.23,3.68,20,1.46,0xe1e3e0)
  f.glass(-w/2+1.93,10,1.01,2.51,17.57,.19,0x55727d)
  for(let i=0;i<11;i++)f.fine(-w/2+1.93,1.83+1.55*i,1.17,2.56,.14,.17,stone)
  f.fine(-w/2+1.93,10,1.15,.17,17.71,.18,wall)
 }
 const g=k.side(end*w/2,0,end*halfPI)
 g.box(-d*.19,10,.29,d*.43,20.12,1.47,wall)
 g.glass(-d*.077,10.21,1.094,1.69,18.4,.17,0x62747c)
 for(let i=0;i<11;i++)g.fine(-d*.077,1.74+i*1.64,1.21,1.8,.13,.14,wall)
 for(let i=0;i<6;i++){
  g.glass(d*.197,2.08+i*3.18,-.44,d*.308,2.41,.17,0x657681)
  g.box(d*.197,.73+i*3.18,.44,d*.38,.25,2.09,stone)
  g.fine(d*.197,1.18+i*3.18,1.44,d*.38,.72,.18,0xd9e0e3)
 }
 g.fine(-d*.29,11.38,1.06,1.38,1.38,.21,0x19557d)
 g.sign(String(num),-d*.29,11.38,1.178,1.18,.83,'#fffef4')
}

function southResidence(k,w,d,src){
 const m=Math.round(w/15.38),bay=w/m,lim=d/2,wall=0xe3e0d9,brick=0xad7865,trim=0xf1eee6
 const h=25.57
 k.box(0,h*.5,0,w-.47,h,d-.98,wall)
 k.box(0,h,0,w-.18,.54,d,0xa3a5a1)
 for(let i=0;i<m;i++){
  const cx=bay*(i-(m-1)/2)
  k.box(cx,h*.5,-.29,bay-1,h,d,0xe4e3de)
  k.hip(cx,.83,bay-.58,d*.572,h+.39,2.02,0x959490,bay-1.36)
  k.box(cx,25.96,-lim+1.77,bay-.91,1.1,3.6,0xb6b7b1)
  for(let side of [-1,1]){
   const f=k.side(cx,lim*side,side<0?Math.PI:0)
   for(let j=-1;j<=1;j++){
    let u=j*bay*.3,span=bay*.257
    f.box(u,h*.51,.129,span+.28,h-.21,1.69,j==0?brick:0x9b9e9e)
    for(let l=0;l<8;l++){
     const y=2.16+l*3.13
     f.glass(u,y,.99,span,2.14,.192,j==0?0x516672:0x384e5d)
     f.fine(u,y,1.132,.108,2.18,.117,trim)
     f.fine(u,y+.46,1.132,span,.095,.12,0xd5d4cf)
     if(j){
      f.fine(u,y-.79,1.42,span,.55,.12,0x67777b)
      f.fine(u,y-.38,1.43,span,.085,.15,trim)
      f.fine(u,y-1.22,1.113,span+.27,.32,1.08,trim)
      if((l+i)%4==0)f.fine(u+1.06*j,y-.74,1.33,.91,.74,.67,wall)
     }else f.fine(u,y-1.11,1.16,span+.27,.153,.4,wall)
    }
   }
   for(let j of [-1.5,-.5,.5,1.5]){
    const x=j*bay*.3
    f.box(x,13,.87,.64,25.87,1.76,trim)
    f.box(x,26.1,.36,.99,.72,2.54,wall)
   }
   f.fine(0,25.51,1.09,bay-.62,.6,1.39,wall)
   if(i<m-1)f.box(bay*.5,12.98,.51,.64,25.51,1.21,0xb7bab6)
  }
  for(let s of [-1,1]){
   let x=cx+s*bay*.322
   k.box(x,26.45,-4.2,.251,1.81,4.86,wall)
   k.fine(x,27.19,-4.2,3.1,.251,4.81,wall)
   for(let j=-2;j<=2;j++)k.fine(x+j*.71,27.43,-4.2,.21,.25,4.91,trim)
  }
 }
 for(let s of [-1,1]){
  const f=k.side(s*(w/2-.23),0,s*halfPI)
  f.box(0,12.81,0,3.58,25.37,.64,0xd7d6cf)
  for(let j=0;j<8;j++)f.glass(.4,2.12+j*3.13,.42,1.27,1.72,.22,0x708592)
 }
 k.box(0,3.17,lim+1.48,5.3,.31,3.53,trim)
 k.glass(0,1.64,lim+1.16,3.5,2.83,.29,0x324e5d)
 for(let s of [-1,1])k.box(2.15*s,1.63,lim+2.64,.36,3,.39,wall)
}
function quietResidence(k,w,d,h,id,staff){
 const wall=staff?0xe8ebe7:[0xe5ddca,0xe4ded1,0xdfd7c7,0xe6e6da][id%4],trim=staff?0xc39872:0xc9c0ac
 const levels=staff?5:Math.round(h/3.2), step=(h-.45)/levels,n=Math.max(4,Math.round(w/3.7)),bay=(w-1)/n
 const greyTile=id>=117&&id<=125&&id!==121,redTrim=id>=112&&id<=116
 const roof=greyTile?0x84929d:0xb2aea6
 k.box(0,h/2,0,w-.43,h,d-.65,wall)
 k.box(0,.78,0,w,.99,d-.19,0xaea99e)
 k.box(0,h,0,w,.51,d,staff?0xbfc6c5:redTrim?0xad5a48:0x9d9c98)
 if(staff){
  for(let x of [-w*.335,0,w*.335])k.box(x,h+.73,0,4.3,1.52,5.3,0xe0e2df)
 }else if(greyTile){
  // DT46 and DT47 show three cross-gables on the central and eastern blocks.
  const l=w/2,b=d/2-.99,y=h+.27,r=h+2.83
  k.surface([[-l,y,-b],[l,y,-b],[l,y,b],[-l,y,b],[3-l,r,0],[l-3,r,0]],roof,[0,4,5,0,5,1,1,5,2,2,5,4,2,4,3,3,4,0])
  k.fine(0,r,0,w-5.91,.19,.19,0x606d78)
  for(let u of [-w*.335,0,w*.335]){
   const W=w*.218,Z=d/2+.37
   for(let s of [-1,1]){
    const y=h+.32,face=s*Z
    k.box(u,h/2,face-s*1.33,W-.54,h+.44,2.68,0xe5e4df)
    for(let j=0;j<levels;j++){
     const v=2.19+j*step
     k.glass(u,v,face,W-1.28,1.73,.18,0x67808a)
     for(let dx of [-2.8,0,2.8])k.fine(u+dx,v,face+s*.16,.16,1.81,.16,wall)
     k.fine(u,v-1.02,face+s*.31,W-1.04,.26,.96,0xcccec7)
     if(j==levels-1)k.fine(u,v+1.05,face+s*.41,W-1.07,.21,1.54,0x749895)
    }
    let P=[[u-W/2,y,face],[u+W/2,y,face],[u+W/2,y,0],[u-W/2,y,0],[u,y+2.29,face-s*2.52],[u,y+2.29,0]]
    k.surface(P,0x98a5ae,s==1?[0,1,4,1,2,5,1,5,4,0,4,5,0,5,3]:[0,4,1,1,5,2,1,4,5,0,5,4,0,3,5])
    for(let v of [0,1,5])k.beam(P[v],P[4],.161,0x707e87)
   }
  }
 }else{
  // Flat roof slabs and stair penthouses around the north entrance.
  k.fine(0,h+.28,0,w-.73,.12,d-.7,roof)
  for(let s of [-1,1]){
   k.fine(0,h+.46,s*(d/2-.17),w,.47,.27,wall)
   k.fine(s*(w/2-.17),h+.46,0,.27,.47,d,wall)
  }
  for(let i=0;i<3;i++){
   const u=(i-1)*w*.32
   k.box(u,h+.96,-d*.22,4.7,1.43,4.17,0xd0cdc4)
   k.fine(u,h+1.74,-d*.22,4.97,.21,4.36,0xb3b2b0)
   k.fine(u+3.15,h+.73,d*.24,1.49,.91,1.37,0xd9d6ca)
   if((id+i)%3!==1)k.fine(u,h-1.11,d/2+.39,6.57,.22,2.14,0x6999ae)
  }
 }
 for(let s of [-1,1]){
  const f=k.side(0,s*(d/2-.31),s<0?Math.PI:0)
  for(let i=0;i<n;i++){
   const u=(i-(n-1)*.5)*bay,ww=bay*.69
   if(greyTile&&Math.min(...[-w*.335,0,w*.335].map(c=>Math.abs(c-u)))<w*.112)continue
   const stair=staff?i%4==1:i%5==2&&s<0
   if(stair)f.box(u,h/2,.29,bay*.86,h,.76,trim)
   for(let j=0;j<levels;j++){
    const y=2.17+j*step
    const z=stair?.72:.11
    f.glass(u,y,z,stair?1.28:ww,stair?2.1:1.64,.18,(i+id+j)%5?0x627885:0x8399a0)
    f.fine(u,y,z+.14,.11,1.62,.12,wall)
    if(!stair&&s>0&&(i%3!=1||staff)){
     f.fine(u,y-.91,.48,ww+.28,.24,1.31,0xd2d1c9)
     f.fine(u,y-.62,1.03,ww+.28,.49,.19,staff?0xbfc9cd:0xbdb7a8)
     if(i%4==0)f.fine(u+ww*.37,y-.41,.74,.76,.59,.56,0xe8e7e4)
    }
   }
  }
  if(!staff&&s>0)f.fine(0,h-.3,.19,w,.18,.71,0xd4c5ae)
 }
}
function villageDining(k,w,d){
 k.box(0,3.8,0,w,7.3,d,0xe4dbcb)
 k.box(0,7.55,0,w+.89,.48,d+.91,0x8b8d89)
 k.box(-w/4,8,0,w*.36,1.07,d*.65,0xc3c7c7)
 for(let a of [0,halfPI,Math.PI,-halfPI]){
  let f=k.side(0,0,a),len=a%Math.PI==0?w:d,b=(a%Math.PI==0?d:w)/2
  for(let y of [2.23,5.74])f.glass(0,y,b,len-.75,2.1,.25,0x425c69)
  for(let i=1;i<len;i+=3.74)f.box(i-len/2,3.75,b,.41,7.1,.63,0xeee5d3)
  f.box(0,3.91,b+.41,len,.91,1.29,0x985547)
  if(a==0||a==-halfPI)f.sign('一村餐厅',0,3.94,b+1.08,5.7,.85,'#fff6d5')
 }
}
