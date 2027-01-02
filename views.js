// A second camera lets visitors stand at a photographed entrance or along the
// ramp without hiding other buildings or moving the campus model.
let groundView=null
const eyeCam=new THREE.PerspectiveCamera(50,1,.28,2600)
function streetView(cx,cz,angle,from,to,fov,minHFov=0){
 const point=([x,y,z])=>{const [X,Z]=localPoint(cx,cz,angle,x,z);return [X,y,Z]}
 return {from:point(from),to:point(to),fov,minHFov}
}
function startStreet(view){
 showTools(false)
 const [x,y,z]=view.from,[tx,ty,tz]=view.to
 const yaw=Math.atan2(tx-x,tz-z),pitch=Math.atan2(ty-y,Math.hypot(tx-x,tz-z))
 groundView={yaw,pitch,fov:view.fov,minHFov:view.minHFov||0,scale:1,from:view.from,to:view.to}
 eyeCam.position.set(x,y,z)
 document.body.classList.add('ground')
 $('hint').textContent='拖动环视 · 滚轮缩放 · Esc 返回地图'
 update()
}
// Keep the selected view reachable after a deep link or rotation.
function showActiveView8(){
 const button=document.querySelector('#info .look[aria-pressed=true]')
 if(!button||!button.getClientRects().length)return
 $('info').querySelector('.photoCard')?.syncView?.()
 const strip=button.parentElement
 if(strip.scrollWidth>strip.clientWidth+1){
  const box=strip.getBoundingClientRect(),item=button.getBoundingClientRect()
  strip.scrollLeft+=(item.left+item.right-box.left-box.right)/2
 }
 button.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
}
window.addEventListener('resize',()=>requestAnimationFrame(showActiveView8))
function leaveStreet(){
 if(!groundView)return
 groundView=null
 document.body.classList.remove('ground')
 mode(orbiting)
 document.querySelectorAll('#info .look').forEach((b,i)=>b.setAttribute('aria-pressed',i===0))
 showActiveView8()
 update()
}
function drawStreet(){
 const {yaw,pitch,fov,scale}=groundView
 const portrait=innerWidth/innerHeight<.94
 eyeCam.aspect=innerWidth/innerHeight
 // Preserve the original optical axis in portrait. Pull back only aerial
 // cameras, so a ground-level view never walks backwards through a facade.
 const {from,to}=groundView
 const framing=Math.min(1.63,Math.max(1,1.32/eyeCam.aspect))
 eyeCam.position.set(...from)
 if(portrait&&from[1]>=24&&from[1]-to[1]>6){
  const factor=Math.min(2.1,Math.max(1,1.30/(framing*eyeCam.aspect)))
  eyeCam.position.set(...from.map((n,i)=>to[i]+(n-to[i])*factor))
 }
 if(groundView.gateFront){
  const dist=portrait?Math.max(52,31.6/eyeCam.aspect):38.3
  const [x,z]=localPoint(-797,158,-1.29,0,dist)
  eyeCam.position.set(x,portrait?3.76:2.92,z)
 }
 // Keep the full sign legible on a tall screen, without moving the
 // camera through nearby buildings or changing the desktop viewpoint.
 const infoVisible=!$('info').hidden&&!document.body.classList.contains('clean')
 const halfSpan=Math.tan(groundView.minHFov*Math.PI/360)
 let shift=0,minimum=portrait?halfSpan/eyeCam.aspect:0
 const normal=Math.tan(fov*Math.PI/360)*framing
 if(halfSpan&&infoVisible&&!portrait){
  // In landscape the bottom-left card can cover the vertical inscription.
  // Use the free width to its right only when the sign would be obscured.
  const panel=$('info').getBoundingClientRect()
  if(panel.left<innerWidth*.1&&panel.right<innerWidth*.6){
   const inset=panel.right+14
   minimum=halfSpan*innerHeight/(innerWidth-inset)
   const leftEdge=innerWidth/2-.85*halfSpan*innerHeight/(2*Math.max(normal,minimum))
   shift=Math.max(0,inset-leftEdge)
  }
 }
 const vfov=2*Math.atan(Math.max(normal,minimum)/scale)*180/Math.PI
 eyeCam.fov=Math.max(13,Math.min(minimum?104:98,vfov))
 eyeCam.lookAt(eyeCam.position.x+Math.sin(yaw),eyeCam.position.y+Math.tan(pitch),eyeCam.position.z+Math.cos(yaw))
 if(shift||portrait&&infoVisible){
  eyeCam.setViewOffset(innerWidth,innerHeight,-shift,portrait?innerHeight*.092:0,innerWidth,innerHeight)
 }else if(eyeCam.view?.enabled)eyeCam.clearViewOffset()
 eyeCam.updateProjectionMatrix();eyeCam.updateMatrixWorld()
 renderLandscape(eyeCam)
}
// [east, south, focal elevation, yaw, pitch, framing width]
const looks={
 '地球仪一坪':[[-546,89,3.5,-1.321,.51,45],streetView(-546,89,-1.321,[0,1.67,18],[0,4.91,0],38),[-546,89,1,-1.321,1.21,51]],
 '新操场':[[-4,-189,0,0,1.56,298],[-4,-189,2,.48,.59,229],streetView(0,0,0,[33,2.3,-133],[48,2.2,-182],56)],
 '门球场':[[59,-127,1,.059,1.54,59],[59,-127,1,-.93,.62,48]],
 '实验楼':[[-445,-164,10,.4,.48,85],streetView(-445,-164,.253,[1.36,2.17,54],[1.36,9.82,23],54)],
 '麦当劳':[[-484,-300,3,-1.03,.32,37],streetView(-487.15,-290.8,-.588,[-16,1.83,9],[-4,2.86,-3],35)],
 '第二食堂':[[-522,-330,6.4,.03,.355,114],streetView(0,0,0,[-502,2.19,-272],[-509,7.2,-305],39),[-515,-314,7,-.24,.73,63],streetView(0,0,0,[-520,2.72,-270],[-519,7.2,-308],53)],
 '大鼎':[streetView(-347,-99,.247,[91,2.6,44],[dingXZ[0],2.15,dingXZ[1]],40),[...squarePoint(365,160),2,.6,.73,23],[...squarePoint(428,320),2,squareYaw,1.56,135]],
 '老图书馆':[[-470,-75,10.65,.25,.26,86],streetView(-470,-70,.25,[0,1.86,38],[0,10.9,0],42),[-470,-88,8,.78,.76,133]],
 '研究生大楼A':[[-653,-8,37,-.86,.34,139],[-653,-8,39,-1.28,.18,123],streetView(-653,-8,.235,[-38,1.95,49],[-9,36,0],77)],
 '教学主楼':[[-251,15,10,-1.08,.53,169],streetView(-250,15,.24,[-40,2.02,-3.2],[-5,10.8,-3.2],52),streetView(-250,15,.24,[-34,2.73,-30],[-6,11.8,-6],53),streetView(-250,15,.24,[-78,61,-62],[2,20,-1],41),[-252,15,12,1.26,.72,162]],
 '生物科技大楼':[[-407,166,16,-2.82,.53,155],streetView(-407,168,.235-Math.PI,[3.8,2.2,87],[0,17.22,15],40),[-407,166,17,-2.91,1.49,158],streetView(-407,168,.235-Math.PI,[3.5,2.25,35.6],[0,14.6,15],79)],
 '园林实验室':[[169,-110,6,.38,.47,88],[168,-113,5,.16,1.39,92]],
 '后山环路':[[198,-336,5,.28,1.19,487],[233,-410,3,-.86,.79,195]],
 '教五楼':[[-347,-99,21,1.02,.4,146],[-342,-91,20,1.57,.54,136],streetView(-347,-99,.247,[75,1.9,50],[21,26,13],60),streetView(-347,-99,.247,[58.1,2.05,31.5],[35.63,5.4,8.2],50),[-348,-99,25,.25,1.14,144],streetView(-347,-99,.247,[-36,3.05,-25],[-38,5.67,1],60),streetView(-347,-99,.247,[91,2.6,44],[dingXZ[0],2.15,dingXZ[1]],40)],
 '南林教八楼（图书馆A馆）':[[-123,61,14,-1.97,.457,141],streetView(-120,45,.22,[-61.3,1.85,20],[-36,5.53,20],47),[-118,47,13,.22,1.54,157],streetView(-120,45,.22,[-75,3.6,27],[-37,15.4,20],66)],
 '南林教八楼（图书馆B馆）':[[-148,-1,7,-2.02,.505,138],streetView(-120,45,.22,[-65,2.15,-89],[-10,7.7,-49],41),streetView(-120,45,.22,[-47,1.89,-26],[-2,3.62,-26],35),[-141,-11,10,2.98,.73,154]],
 '文科楼':[[-747,17,7,-.18,.79,203],[-745,46,5,.61,.35,160]],
 '南林大厦':[[-755,264,31,-.57,.38,128],[-755,265,31,-1.22,.31,128],streetView(-750,257,.406,[-58,1.88,41],[-11,37,5],78)],
 '新体育馆':[[-371,-294,9,.47,.36,182],[-343,-329,6,.946,1.17,223],streetView(-371,-294,.946,[22,2.24,149],[-2,11.73,29],44),streetView(-371,-294,.946,[-92,2.07,53],[-54,11.9,7],59)],
 '游泳馆':[[-311,-364,7,1.57,.66,138],[-329,-338,6,-.61,1.2,175]],
 '两馆通道':[[-338,-337,5,.946,1.1,165],streetView(-371,-294,.946,[56,1.91,47],[56,5,-2],63),[-338,-337,6,.946,.43,144]],
 '樱花大道':[[-457,-16,9,.25,.34,113],[-451,16,5,.25,1.04,169]],
 '老体育馆':[[-197,-366,5,-.44,.423,95],streetView(-197,-375,-.569,[0,2,72],[0,7,0],39),streetView(-197,-375,-.569,[9.8,3.41,45],[0,6.3,19],67),streetView(-197,-375,-.569,[-2.7,41,74],[0,6.72,12.5],43),streetView(-197,-375,-.569,[27,12,48],[13.2,1,27.29],50)],
 '老操场':[[-267,-262,3,-.57,1.21,279],streetView(-267,-262,-.57,[0,106,164],[0,0,-8],49),[-291,-210,1,-.57,1.52,121]],
 '甲楼':[[-205,-230,7,-2.12,.29,102],streetView(-205,-230,.986-Math.PI,[0,2,70],[0,7,0],47),streetView(-205,-230,.986-Math.PI,[55.19,32.27,73.93],[1,9.65,2],33)],
 '东门':[[354,-95,4.3,1.82,.257,37],streetView(354.4,-95,1.68,[-3,1.83,18],[0,4.55,0],49),[323,-76,8,2.2,.73,91],streetView(354.4,-95,1.68,[-1,1.86,-7],[-20,8,-33],57),streetView(354.4,-95,1.68,[0,2.25,-20],[0,5.9,0],49)],
 '西门':[[-797,158,5.7,-1.29,.208,79],streetView(-797,158,-1.29,[0,2.92,38.3],[0,6.05,0],47),streetView(-797,158,-1.29,[11.54,2.98,15.32],[14.27,2.55,8.21],43),[-797,158,6,-.78,.88,167]],
 '一食堂':[streetView(-533.8,-237,.243+Math.PI/2,[-1.013,3.67,26.331],[-1.13,8.912,3],53,55),[-547,-235,8,.5,.83,102]],
 '逸夫楼':[streetView(-207,-114,-.994,[0,2.29,43.4],[0,10.42,3],53.55),streetView(-207,-114,-.994,[14.7,3.03,23],[6,10.87,4.6],66),[-175,-134,12,.8,.69,208],[-160,-143,11,1.69,.33,204],streetView(0,0,0,[-138,8,-65],[-147,10,-94],58),[-175,-134,8,0,1.53,229],
 streetView(-207,-114,-.994,[0,73,128],[0,14,-13],40),
 streetView(-207,-114,-.994,[-.2,36,-75],[0,12,-18],43),
 streetView(-207,-114,-.994,[-.69,2.18,-26.7],[-1.26,7.76,-65],51)],
 '信息科学与技术学院楼':[[-752,196,13,-1.94,.38,112],streetView(-797,158,-1.29,[6.2,2.3,32.9],[43,12.45,-22],43),[-748,198,12,-1.15,.68,137]],
 '南林一村':[[-514,337,11,.23,.878,407],[-485,299,10,-.28,.59,191],[-411,338,11,.48,.59,144]],
 '一村餐厅':[[-482,309,4,-.41,.48,72],[-480,305,7,.23,1.15,111]],
 '北大山公寓':[[-112,-389,6,-.57,.93,276],[-122,-391,6,-.48,.35,255]],
 '北大山23栋':[[-137,-396,5,-.266,.305,126],streetView(-136.5,-396.6,-.57,[53,1.91,16.6],[30,5.1,7.21],50),[-112,-389,6,-.57,.93,276]],
 '北大山22栋':[[-152,-446,6,-.34,.4,96],[-112,-389,6,-.57,.93,276]],
 '北大山24栋':[[-56,-345,5,-.35,.36,127],[-112,-389,6,-.57,.93,276]],
 '南大山公寓':[[171,189,11,.455,.81,239],[175,187,11,.22,.47,204],[171,191,10,.24,1.49,259]],
 '青教公寓':[[312,180,10,.31,.84,264],[315,147,8,.29,.52,169]],
 '南林二村':[[64,-4,11,.22,.78,359],[42,17,12,.42,.37,243]]
}
const courtSite8=[-197,-375,-.569]
looks['篮球场']=[
 streetView(...courtSite8,[207,103,-89],[106,1.28,32],49),
 streetView(...courtSite8,[160,16,-16],[123,3.25,19],48),
 streetView(...courtSite8,[151.87,18,16],[101.13,6.06,48],58)]
looks['小足球场']=[streetView(...courtSite8,[198,35,39],[165,1.6,-4],48),streetView(...courtSite8,[154.8,1.94,-3.2],[180.13,2.18,-10.4],62)]
looks['网球场']=[[...localPoint(...courtSite8,-72,8),1,-.54,1.09,99],streetView(...courtSite8,[-32,6,24],[-71.1,1,7.1],57)]
looks['排球场']=[[...localPoint(...courtSite8,49,8),2,1.03,1.22,91],streetView(...courtSite8,[13,17,43],[40.76,3.21,25.62],52)]
const aliases={'篮球场':'风雨棚 篮球馆 篮球场（南林）','网球场':'网球场（南林）','排球场':'排球场（南林）','小足球场':'小型球场 小球场','地球仪一坪':'地球仪广场 地球仪雕塑 校风绿篱','新操场':'新田径场 蔷薇围墙 运动场','门球场':'门球双场 门球','麦当劳':'南林超市 麦咖啡 McDonald','第二食堂':'二食堂 学生第二食堂','一食堂':'学生一食堂 第一食堂','大鼎':'铜鼎 校园铜鼎','生物科技大楼':'徐平炬生物技术大楼 生物技术大楼 生科楼','教学主楼':'主楼 主教楼','研究生大楼A':'研究生大厦 研究生大楼a 研究生公寓 研楼','老图书馆':'旧图书馆 老馆 老图 5号办公楼','教五楼':'教学五楼 教学5楼 教五 教5楼','南林教八楼（图书馆A馆）':'新图书馆 新馆 图书馆A馆 图书馆a馆','南林教八楼（图书馆B馆）':'新图书馆 B馆 草坡 斜草坪 坡道 图书馆B馆 图书馆b馆','北三门':'北3门 小铁门','北一门':'北1门','北二门':'北2门','东门':'花园路 校门','南林大厦':'南林宾馆 酒店','文科楼':'教十一楼 11号楼','两馆通道':'体育馆游泳馆之间的路'}
looks['教学九楼（南山楼）']=[
 [306,8,12,-1.114,.55,183],
 streetView(305,42.6,.104,[-51,2.27,.03],[-2,11.21,0],41),
 streetView(305,42.6,.104,[-22.4,3.51,-80],[-4,11.65,-60],67),
 streetView(305,42.6,.104,[-62,2.18,59],[-21,11,22],49)]
const specialTitles={'篮球场':['运动区全貌','球架与场线','风雨棚'],'排球场':['球场','台阶'],'网球场':['场地布局','隔网'],'小足球场':['蓝顶小屋','球门'],'新体育馆':['全貌','两馆俯瞰','波浪屋檐','入口斜视'],'教学主楼':['全貌','入口','西立面','主楼屋顶','连廊'],'教学九楼（南山楼）':['全貌','庭院入口','停车场侧','南翼转角'],'地球仪一坪':['全貌','雕塑近看','校风绿篱'],'新操场':['航拍俯视','斜俯视','蔷薇与围栏'],'门球场':['双场俯视','场地细节'],'实验楼':['全貌','正面'],'麦当劳':['全貌','入口'],'第二食堂':['全貌','弧形入口','露台','广场看二食堂'],'大鼎':['近看','俯视','教五楼广场'],
 '教五楼':['全貌','侧翼','仰视','入口','屋顶','临湖面','铜鼎'],'生物科技大楼':['全貌','樱花大道','屋顶','入口题字'],'园林实验室':['全貌','屋顶'],'后山环路':['全线','弯道'],
 '老体育馆':['全貌','正面','升旗台','空中看台阶','弯道护网'],'老操场':['俯瞰','北望体育馆','南端助跑区'],'甲楼':['全貌','正面','檐口与屋顶'],'东门':['门楼','进校','水杉林','林下','内侧校训'],'南林教八楼（图书馆A馆）':['全貌','入口','屋顶','正面'],
 '西门':['全貌','正门','石狮特写','俯视'],
 '一食堂':['入口','全貌'],'逸夫楼':['正门朝教五楼','题字','航拍','操场侧','南面','俯视','正面航拍','弧廊','中庭'],
 '信息科学与技术学院楼':['全貌','西门旁','俯视'],
 '北大山23栋':['正面','路口','俯视'], '南大山公寓':['全貌','院落','俯视'],
 '南林一村':['全貌','餐厅附近','东侧']
}
Object.assign(aliases,{
 '生物科技大楼':'徐平炬生物技术大楼 生物技术大楼 生科楼 原行政楼 生物楼 校史馆','园林实验室':'园林实验楼 园林实验室','后山环路':'后山公路 后山道路',
 '老体育馆':'羽毛球馆 羽毛球场 老体 体育馆（羽毛球馆）','甲楼':'甲楼-正面全景图 老操场东看台 老操场东侧','东门':'东门水杉林 东门进校左侧 水杉林 朝阳路东门 花园路 校门',
 '逸夫楼':'逸夫科技实验楼 邵逸夫楼 逸夫教学楼 逸夫大楼',
 '西门':'西大门 石狮 石狮子 西门石狮子 双狮 龙蟠路159号 正门',
 '信息科学与技术学院楼':'信息楼 信息科学技术学院 信息学院 计算机学院 科研综合楼 信息科学与技术学院',
 '南大山公寓':'南大山宿舍公寓 南大山宿舍楼 南大山学生宿舍 南大山学生公寓',
 '北大山公寓':'北大山宿舍公寓 北大山宿舍楼 北大山学生宿舍 北大山学生公寓',
 '南林一村':'南林1村 南京林业大学一村 南林一村住宅区 教职工家属区',
 '南林二村':'南林2村 南京林业大学二村 南林二村住宅区',
 '一村餐厅':'南林一村餐厅 一村食堂 南林一村食堂',
 '青教公寓':'青教宿舍 青年教师公寓',
 '文科楼':'教十一楼 教11楼'
})
for(let i=1;i<=24;i++){
 const name=i<9?'学生公寓'+i+'栋':i<=13?'宿舍'+i+'栋':i<19?'':i<22?'玄武公寓'+i+'栋':'北大山'+i+'栋'
 if(!name)continue
 const cn='零一二三四五六七八九',zh=i<=9?cn[i]:(i<20?'十':'二十')+(i%10?cn[i%10]:'')
 aliases[name]=[i+'栋',i+'号楼',i+'号宿舍楼',i+'号宿舍',i+'栋宿舍公寓','学生公寓'+i+'栋','宿舍'+i+'栋','学生宿舍'+i+'栋',zh+'栋',zh+'号宿舍楼',i>=22?'北大山'+i+'栋宿舍公寓 北大山公寓'+i+'栋 北大山'+i+'号楼':''].join(' ')
}
function addResidenceViews(){
 for(let [id,[kind,x,z,a,w,d,src]] of Object.entries(surveyFrames)){
  const name=B[id][1]
  if(kind=='pair'&&!looks[name]){
   const [_,x2,z2]=surveyFrames[Number(id)+1]
   looks[name]=[[(x+x2)/2,(z+z2)/2,10,a+.34,.54,117],[-415,-450,9,.69,.95,268]]
   specialTitles[name]=['近景','宿舍区']
  }
  if(kind=='south'){
   looks[name]=[[x,z,12,a+.27,.42,w+50],...looks['南大山公寓'].slice(0,1)]
   specialTitles[name]=['楼体','宿舍区']
   if(name.endsWith('栋'))aliases[name]=name.replace('公寓','')+' '+name.replace('公寓','宿舍公寓')+' '+name.replace('公寓','').replace('栋','号楼')
  }
 }
}
function setLandmarkView(o,i=0){
 leaveStreet()
 const key=o.base||o.n
 let view=looks[key]?.[i]
 if(o.gateAngle!=null)view=[o.v.x,o.v.z,2.1,o.gateAngle+(i?.36:.104),i?1.05:.52,i?84:46]
 if(key==='北一门'&&i===0)view=streetView(o.v.x,o.v.z,o.gateAngle,[.3,2.15,17],[0,4.7,0],36)
 if(!view)return
 if(view.from){startStreet(view);groundView.gateFront=key==='西门'&&i===1;return}
 let width;[X,Z,aimY,angle,elev,width]=view
 const tall=['研究生大楼A','南林大厦'].includes(key)
 let target=Math.min(innerWidth*(tall&&innerWidth<761?1.4:.95),innerHeight*1.52)
 if(key==='西门'&&i===0&&innerWidth<761)target*=1.19
 zoom=Math.min(31,target/width/Math.min(innerWidth/1400,innerHeight/1210))
 update()
}
function detailControls(o){
 if(!looks[o.base||o.n]&&o.gateAngle==null)return
 let group=document.createElement('div');group.className='row'
 const titles=specialTitles[o.base||o.n]|| (o.gateAngle!=null?['门前','接驳道路']:o.n=='两馆通道'?['俯视','路面','侧视']:o.base=='老图书馆'?['正面','门廊','屋脊']:o.base?.includes('B馆')?['草坡','沿坡看','门前','俯视']:o.base?.includes('A馆')?['全貌','入口','俯视']:o.base=='研究生大楼A'?['全貌','校名侧墙','仰视']:['南林大厦','教五楼'].includes(o.base)?['近景','侧面','仰视']:o.base=='教学主楼'?['全貌','门前']:['近景','换个角度'])
 titles.forEach((v,i)=>{
  const b=document.createElement('button')
  b.className='look';b.textContent=v;b.setAttribute('aria-pressed',i===0)
  b.onclick=()=>{
   setLandmarkView(o,i)
   for(let node of group.children)node.setAttribute('aria-pressed',node===b)
   showActiveView8()
  }
  group.append(b)
 })
 $('info').append(group)
}
function showTools(open){
 document.body.classList.toggle('expanded',open)
 const button=document.getElementById('moreTools')
 button.textContent=open?'收起工具':'更多工具'
 button.setAttribute('aria-expanded',open)
}
document.getElementById('moreTools').onclick=()=>showTools(!document.body.classList.contains('expanded'))
function labelText(n){
 if(n=='信息科学与技术学院楼')return '信息楼'
 if(n.startsWith('南大山公寓')&&n.length>5)return n.slice(5)
 return n.replace(/^宿舍(\d+)栋$/,'$1栋').replace(/^学生公寓(\d+)栋$/,'$1栋').replace('玄武公寓20栋','玄武公寓').replace('教学九楼（南山楼）','教学九楼').replace('南林教八楼（图书馆A馆）','图书馆 A 馆').replace('南林教八楼（图书馆B馆）','图书馆 B 馆')
}
function matchingPlaces(query){
 const normal=s=>s.normalize('NFKC').replace(/\s/g,'').toLowerCase()
 const target=normal(query)
 if(!target)return []
 const key=o=>o.base||o.n
 return places.filter(o=>{
  if(groupedPlace(o)!==o)return false
  const name=key(o)
  const terms=[o.n,name,labelText(name),aliases[name],name.startsWith('教学九')?'教九楼 教学九号楼 9号楼 教9楼':'',name=='游泳馆'?'游泳池馆 游泳池':'',o.gateAngle!=null||name=='西门'?'校门':'']
  return terms.some(t=>t&&normal(t).includes(target))
 }).sort((a,b)=>{
  const rank=o=>normal(key(o))===target?5:normal(labelText(o.n))===target?4:normal(o.n)===target?3:aliases[key(o)]?.split(' ').some(s=>normal(s)===target)?2:o.group?1:0
  return rank(b)-rank(a)
 })
}
function routeList(gates,housing=false){
 showTools(false)
 const routes=gates?['西门','北一门','北二门','北三门','东门','地铁1号口','地铁3号口']:housing?
 ['北大山23栋','南大山公寓','南林一村','南林二村','青教公寓','一村餐厅','宿舍11栋','宿舍13栋','宿舍9栋','宿舍10栋','宿舍12栋','北大山22栋','北大山24栋','玄武公寓19栋','玄武公寓20栋','玄武公寓21栋',...Array.from({length:8},(_,i)=>'学生公寓'+(i+1)+'栋')]:
 ['新青年广场','门球场','新操场','第二食堂','生物科技大楼','教五楼','大鼎','梁希雕塑','实验楼','园林实验室','一食堂','麦当劳','后山环路','老体育馆','老操场','甲楼','篮球场','排球场','网球场','小足球场','逸夫楼','信息科学与技术学院楼','老图书馆','南林教八楼（图书馆A馆）','南林教八楼（图书馆B馆）','教学主楼','地球仪一坪','文科楼','研究生大楼A','南林大厦','新体育馆','游泳馆','两馆通道','樱花大道','教学九楼（南山楼）','西门']
 const list=$('routeList');list.replaceChildren();$('routeHead').textContent=gates?'校园出入口':housing?'宿舍与住宅':'重点建筑与景观'
 for(let [i,b] of [...document.querySelectorAll('#routeNav button')].entries())b.setAttribute('aria-pressed',(gates?2:housing?1:0)==i)
 routes.forEach(n=>{
  let o=places.find(p=>(p.base||p.n)==n&&groupedPlace(p)===p)
  if(!o)return
  let b=document.createElement('button')
  b.textContent=o.n.replace('南林教八楼（图书馆A馆）','图书馆 A 馆').replace('南林教八楼（图书馆B馆）','图书馆 B 馆 · 草坡')
  if(!gates&&!housing&&routes.indexOf(n)<4){
   const cover=new Image()
   cover.alt='';cover.src='data:image/jpeg;base64,'+photos[albums[n][0]][1]
   b.className='routePhoto';b.prepend(cover)
  }
  if(gates){let d=document.createElement('span');d.textContent=o.type;b.append(d)}
  b.onclick=()=>{$('routes').close();focusPlace(o)}
  list.append(b)
 })
 if(!$('routes').open)$('routes').showModal()
 list.scrollTop=0
}
document.getElementById('landmark').onclick=()=>routeList(false)
document.getElementById('gates').onclick=()=>routeList(true)
