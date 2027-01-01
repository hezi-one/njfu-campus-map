// Local survey: V5 03:39, 04:22, 08:59 and V3 01:21.
// Retain the registered footprints and their independent picking IDs.
function housingKey8(n){
 const m=/^学生公寓([1-6])栋$/.exec(n)
 return m?Number(m[1]):n==='南林二村'?7:0
}
function housing8(poi,p,h0,num){
 const village=num===7,step=num<3,near=village&&[45,46].includes(poi.id)
 const floors=village?Math.round(h0/3.4):6
 const rise=village?3.18:3.37,H=floors*rise
 const k=kit(poi,0,0,0),cream=0xe4e2da,rail=0xb5b7b6,iron=0x545b60
 const wall=village?(poi.id===45?0xc9aa9f:poi.id===46?0xbeb9b1:0xd4cdc2):step?0xe0bfb7:0xd9dce0
 const roof=village?0x888681:step?0x444149:0x444448
 poi.v.y=H+7;poi.type=village?'教职工住宅':'学生宿舍'
 for(const [y,d,col] of [[0,H,wall],[H,.25,roof]]){
  const o=block(p,d,y,col,poi.base);o.poi=poi;objects.push(o)
 }
 const area=p.slice(1).reduce((s,[x,z],i)=>s+p[i][0]*z-x*p[i][1],0)
 // Keep the campus random sequence stable even when replacing legacy windows.
 rand()
 for(let i=1;i<p.length;i++){
  let [x,z]=p[i-1],[u,v]=p[i]
  if(area>0){[x,u]=[u,x];[z,v]=[v,z]}
  const L=Math.hypot(u-x,v-z),a=-Math.atan2(v-z,u-x)
  for(let j=0;j<Math.floor(L/4);j++)for(let y=2.6;y<h0-1;y+=3.6)rand()
  const f=k.side((x+u)/2,(z+v)/2,a),south=Math.cos(a)>.65,north=Math.cos(a)<-.65
  const end=!south&&!north
  f.box(0,H+.43,-.09,L,.48,.23,village?0x78736e:roof)
  f.fine(0,H+.692,-.083,L,.073,.29,cream)
  f.fine(0,.46,.04,L,.55,.125,0x999792)
  function windowAt(t,y,w,d,offset=0){
   f.glass(t,y,offset+.088,w,d,.15,0x53616b)
   f.fine(t,y,offset+.182,.066,d,.058,cream)
   f.fine(t,y-d*.5,offset+.158,w+.1,.092,.165,cream)
   if(village||!step)f.fine(t,y+d*.21,offset+.179,w,.056,.065,cream)
  }
  if(step){
   // Every short return has its own dark landing slit and pale slab edges.
   for(let j=0;j<floors;j++){
    const y=j*rise
    if(end){
     f.fine(0,y+.14,.22,L+.13,.186,.54,cream)
     windowAt(-L*.08,y+1.62,.995,1.716)
    }else{
     const count=Math.max(2,Math.round(L/3.68)),w=L/count
     for(let l=0;l<count;l++){
      const t=-L/2+w*(l+.5)
      windowAt(t,y+1.72,w*.58,1.93)
      if(south){
       f.box(t,y+.23,.48,w-.4,.153,1.008,cream)
       f.fine(t,y+.718,.966,w-.36,.91,.103,0xd5b9b0)
       f.fine(t,y+1.221,.97,w-.315,.095,.13,cream)
      }
     }
    }
   }
   if(north){
    f.box(-L*.24,H+1.43,-2.35,3.57,2.43,3.29,0xd7cabe)
    f.fine(-L*.24,H+2.69,-2.35,3.82,.154,3.49,cream)
    f.fine(0,H+.39,-1.86,L*.88,.14,.146,rail)
   }
   if(Math.sin(a)>.7&&L>9){
    f.fine(0,6.05,.262,1.48,1.086,.219,0x3b6599)
    f.sign(String(num),0,6.08,.405,.64,.79,'#ffffff')
    if(num===2)f.box(2.61,3.3,1.533,5.48,.245,3.185,0x5783ad)
   }
  }else if(!village){
   if(end){
    for(let j=0;j<floors;j++)windowAt(0,j*rise+1.824,1.614,2.115)
    for(const t of [-1,1])f.fine(t*1.118,H/2,.114,.221,H,.256,cream)
    if(Math.sin(a)>.65){
     f.fine(-3.77,7.68,.228,1.449,1.168,.15,0x426589)
     f.sign(String(num),-3.77,7.68,.333,.867,.857,'#fff')
    }
   }else{
    const count=Math.round(L/3.32),w=L/count
    for(let l=0;l<count;l++){
     const t=-L/2+(l+.5)*w
     if(south)f.box(t-w/2,H/2,.56,.18,H,1.33,cream)
     for(let j=0;j<floors;j++){
      const y=j*rise
      windowAt(t,y+1.764,w*.654,1.994)
      if(!south)continue
      f.box(t,y+.174,.692,w,.193,1.48,cream)
      f.fine(t,y+.549,1.392,w-.134,.663,.113,0xc8cacc)
      for(let dy of [.97,1.245])f.fine(t,y+dy,1.424,w,.066,.061,rail)
      for(let q of [-1,0,1])f.fine(t+q*w*.26,y+1.024,1.414,.049,.499,.052,iron)
      f.fine(t+w*.31,y+2.51,.455,.786,.56,.621,0xe4e3df)
     }
    }
    if(north){
     for(const t of (num===3||num===5?[-.354,.349]:[-.31,.29])){
      f.box(t*L,H+1.64,-4.78,5.171,2.83,5.132,0xb5b7b6)
      f.fine(t*L,H+3.128,-4.78,5.498,.207,5.478,roof)
      for(let j=0;j<5;j++)f.box(t*L+j*1.1-2.2,H+.906,-8.563,.91,1.292,1.18,rail)
     }
     f.fine(0,H+.453,-8.345,L*.836,.218,.228,iron)
     f.fine(0,H+.615,-8.842,L*.836,.177,.178,rail)
     if(num===3||num===5){
      for(let m=0;m<6;m++)f.box(-2.68+m*1.047,H+1.05,-6.631,.948,1.585,1.393,0x778997)
     }else{
      f.box(0,H+.608,-7.25,L*.751,.68,3.04,0xabaaa4)
      for(let m=0;m<8;m++)f.fine(-4.114+m*1.227,H+1.1,-7.145,1.108,.36,2.046,cream)
     }
    }
   }
  }else{
   // The two blocks facing the roundabout have individually resolved end bays.
   if(end){
    if(near&&Math.sin(a)<0){
     for(let j=1;j<floors;j++){
      const y=j*rise
      f.box(-3,y+1.48,.781,3.622,2.923,1.554,wall)
      windowAt(-3,y+1.974,3.456,1.716,1.531)
      f.fine(-3,y+.08,.878,3.865,.167,1.962,cream)
      for(let t of [-4.012,-1.992])f.fine(t,y+1.974,1.721,.07,1.737,.064,cream)
     }
    }
    continue
   }
   const count=Math.round(L/3.556),w=L/count
   for(let j=0;j<count;j++){
    const t=(j+.5)*w-L/2
    const bay=south&&(j%5===1||j%5===2)
    for(let l=0;l<floors;l++){
     const y=l*rise
     if(bay){
      f.box(t,y+1.534,.62,w-.115,3.061,1.334,wall)
      windowAt(t,y+1.972,w-.217,1.774,1.277)
      f.fine(t,y+.129,.717,w,.148,1.525,cream)
     }else{
      windowAt(t,y+1.698,j%3?1.485:.877,1.543)
      if(near){
       f.fine(t,y+2.568,.327,1.695,.111,.729,0xbebdb7)
       if((j+l)%3===0)f.box(t+.723,y+.725,.331,.895,.627,.555,cream)
      }
     }
    }
    if(near&&j%3===0)f.fine(t-w*.415,H*.5,.23,.131,H,.151,0x777a80)
   }
   if(north)for(let j=0;j<Math.round(L/18);j++){
    const t=(j+.5)*L/Math.round(L/18)-L*.5
    f.box(t,H+1.211,-3.872,3.697,1.989,3.621,0xafa9a0)
    f.fine(t,H+2.24,-3.872,3.97,.164,3.96,0x807c78)
   }
  }
 }
 k.finish()
}
function youthSquare8(){
 const origin=[-270,-474,-.47],name='新青年广场'
 place([origin.slice(0,2)],name,7,'翠竹路 · 林下活动空间（位置估算）')
 const poi=places.at(-1),k=kit(poi,...origin),{box,fine,sign}=k
 // Keep the perimeter canopy. A raised deck and vertical marker are
 // visible in NJFU Graduate School's 2024 campus run photographs.
 for(let j=0;j<T.length;j++){
  const [u,v]=localUV(...origin,T[j][0],T[j][1])
  if(Math.abs(u)<15.25&&Math.abs(v)<14.27){
   const [x,z]=localPoint(...origin,u,v>5&&Math.abs(u)>9.2?12.6:-14.67)
   T[j]=[x,z,Math.min(3.38,Math.abs(T[j][2]))]
  }
 }
 box(0,.212,1,27,.102,22,0xc4c1b5)
 for(let i=-12;i<=12;i+=2)fine(i,.27,1,.037,.013,22,0x97978d)
 for(let j=-9;j<=11;j+=2)fine(0,.27,j,27,.013,.037,0x97978d)
 box(0,.206,14.18,6,.117,4.8,0xbcbab1)
 box(0,.506,-7.321,17,.474,4.897,0x735943)
 for(let j=0;j<25;j++)fine(0,.786,-9.638+j*.193,17.08,.1,.179,0xa8835c)
 for(let j=0;j<3;j++)box(0,.32+j*.089,-4.12-j*.307,4.4,.153,.344,0x957357)
 box(4.619,1.581,11.54,1.025,2.769,.39,0x565e65)
 fine(4.619,2.74,11.76,1.03,.321,.1,0x347964)
 sign(name,4.619,1.595,11.788,.594,2.02,0,'#fafafa',true)
 k.finish()
}
{
 const n='新青年广场'
 aliases[n]='青年广场 新青年 林下广场'
 addStation8(n,'广场全貌',[-270,-474,1,-.47,.884,58])
 addStation8(n,'林下平台',streetView(-270,-474,-.47,[.45,2.16,10.411],[0,1.55,-6],45))
 addStation8(n,'入口标牌',streetView(-270,-474,-.47,[2.35,1.862,17.61],[4.59,1.49,11.532],46))
 for(const [id,num] of [[75,1],[76,2],[5,3],[6,4],[7,5],[8,6]]){
  const p=B[id][0],mid=i=>(Math.min(...p.map(q=>q[i]))+Math.max(...p.map(q=>q[i])))/2
  const x=mid(0),z=mid(1),name='学生公寓'+num+'栋'
  addStation8(name,'楼体',num<3?streetView(x,z,.24,[56,44,18],[0,11,0],43,56):streetView(x,z,.24,[19,46,51],[0,10,0],43,54))
  addStation8(name,'屋顶',[x,z,9,.24,1.391,80])
  addStation8(name,'宿舍区',[-629,-154,9,1.39,.89,277])
 }
 specialTitles['南林二村']=['住宅区','楼群']
 addStation8('南林二村','环岛住宅',streetView(0,0,0,[-81,24,-62],[-45,10,-32],42,53))
 addStation8('南林二村','二村全景',[58,1,8,.23,1.157,317])
}
