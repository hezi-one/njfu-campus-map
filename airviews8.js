// Dedicated stations used by the aerial comparison album; old bookmarks
// keep their exact indices. Distances and field of view are approximate.
function addStation8(key,caption,view,defaults){
 if(!looks[key])looks[key]=[]
 if(!specialTitles[key])specialTitles[key]=defaults||[]
 specialTitles[key].push(caption);looks[key].push(view)
}
{
 const nine='教学九楼（南山楼）',AName='南林教八楼（图书馆A馆）',BName='南林教八楼（图书馆B馆）'
 const nineView=(p,q,fov)=>streetView(305,42.6,.104,p,q,fov)
 addStation8(nine,'航拍停车场',nineView([-122,68,-96],[7.7,17.6,-57],32))
 addStation8(nine,'北翼屋面',nineView([-87,80,-86],[11.1,26.49,-69],33))
 addStation8('新操场','横向航拍',streetView(0,0,0,[-177,98,-187],[-5,1,-188],40))
 addStation8('新操场','十道起点',[-49.3,-250.87,1,.29,1.127,49])
 addStation8('门球场','操场东侧',streetView(0,0,0,[-49,44,-106],[52,2,-140],28))
 addStation8('逸夫楼','东侧环岛',streetView(0,0,0,[-13.17,30.76,-121.22],[-78.27,3.03,-77.17],33.64))
 const lib=(p,q,fov)=>streetView(-120,45,.22,p,q,fov)
 const libNE=lib([90,94,-113],[4,14,2],41)
 addStation8(AName,'两馆航拍',libNE)
 addStation8(BName,'两馆航拍',libNE,['草坡','沿坡看','门前','俯视'])
 addStation8(AName,'屋面设备',lib([66,68,128],[-7.5,31,20],34))
 addStation8('老图书馆','航拍正面',streetView(-470,-70,.25,[-3,68,110],[0,10,-6],35),['正面','门廊','屋脊'])
 addStation8('实验楼','入口及屋顶',streetView(-445,-164,.253,[-7,58,117],[0,13,4],32))
 addStation8('教五楼','双翼航拍',streetView(-347,-99,.247,[100,67,102],[6,21,4],35))
 addStation8('教五楼','天窗和门厅',streetView(-347,-99,.247,[113,76,67],[16,22,12],31))
 addStation8('教五楼','临湖全貌',streetView(-347,-99,.247,[5,75,-143],[-2,31,0],36))
 addStation8('教五楼','双翼屋顶',streetView(-347,-99,.247,[-115,88,12],[46,34,0],41))
 const gymRoof=streetView(-371,-294,.946,[113,103,147],[12,13,-2],42)
 addStation8('新体育馆','鸟瞰屋面',gymRoof)
 addStation8('游泳馆','鸟瞰屋面',gymRoof,['全貌','泳池天窗'])
 addStation8('两馆通道','两馆航拍',gymRoof,['俯视','路面','侧视'])
 addStation8('玄武公寓20栋','三栋全貌',[-2,-679,28,-.03,.46,214])
 addStation8('篮球场','从北大山看',streetView(...courtSite8,[109,93,-126],[104,4,24],48))
 addStation8('运动场西侧场馆','球场西侧屋面',streetView(...courtSite8,[195,47,-13],[156.2,4,57.78],47))
}

// Register the camera to the subject visible at each timecode. A frame
// can show several buildings. Keep their individual map bookmarks intact.
function flightView8(row,key){
 const street=(from,to,fov)=>streetView(0,0,0,from,to,fov)
 const court=(from,to,fov)=>streetView(...courtSite8,from,to,fov)
 const yf=(from,to,fov)=>streetView(-207,-114,-.994,from,to,fov)
 const five=(from,to,fov)=>streetView(-347,-99,.247,from,to,fov)
 const library=(from,to,fov)=>streetView(-120,45,.22,from,to,fov)
 const shot=row.video+'-'+row.t
 const first=key===Object.keys(row.views)[0]
 if(!first&&!['3-96','6-30','5-371','6-39','4-36','2-37','2-59','4-70','1-149'].includes(shot))return null
 switch(shot){
  case '3-17':return yf([54,53,89],[2,14,-9],42)
  case '3-92.5':return yf([-.29,46,-88],[0,19,-12],39)
  case '3-97':return yf([-1.3,112,-162],[0,14,-41],42)
  case '3-96':return yf([0,64,-37],[-2,6,78],42)
  case '3-94':return streetView(-250,15,.24,[125,77,-136],[0,12,-8],27)
  case '4-61':return court([-6,26,52],[17.45,1.1,32.88],37)
  case '4-70':return court([19,46,31],[28.88,2.27,21.11],40)
  case '2-59':return court([-4,161,336],[-45,5,129],46)
  case '2-64':return streetView(-267,-262,-.57,[-7,88,78],[0,0,64],26)
  case '5-31':return court([-88,70,128],[43.3,10.5,111],41)
  case '3-169':return court([49,111,-137],[126,7,31],38)
  case '4-31':return court([197,65,73],[148,2,30],55)
  case '1-33':return court([133,70,119],[166,3,-7],44)
  case '3-175':return court([13,157,-173],[168,6,40],41)
  case '4-30':return street([-24.8,57,-203],[-59,.3,-269],47)
  case '3-62':return street([-193,130,-168],[7,2,-182],45)
  case '1-57':return street([109,176,-185],[78,1,-188],29)
  case '3-81':return looks[key][row.views[key]]
  case '4-36':return library([92,98,-132],[5,14,0],40)
  case '5-149':return library([65,72,127],[-7.5,30.3,20],26)
  case '3-155':return library([-73,49,41],[-36,16.7,23],43)
  case '2-37':return library([-109,87,-51],[4,10,0],45)
  case '2-28.5':return streetView(-470,-70,.25,[-.74,119.16,3.95],[3.46,.14,6.09],38.29)
  case '2-45':return streetView(-470,-70,.25,[3,77,133],[3,8,-55],25.8)
  case '2-45.7':return streetView(-445,-164,.253,[-29,60,149],[-27,18,-14],27.6)
  case '3-111':return five([96.57,56.35,77.92],[27.85,19.13,-.81],40.92)
  case '4-7':return five([117.92,83.03,132.89],[32.04,17.18,.36],22.33)
  case '6-39':return streetView(-371,-294,.946,[100,126,125],[8,12,-1],39)
  case '5-287':return five([-9.34,89.95,-108.26],[-2.53,37.13,-2.22],41.1)
  case '6-30':return street([-202,98,81],[-263,9,-107],44)
  case '1-80':return street([-78,125,-469],[-11,36,-669],38)
  case '2-24':return [-546,89,2,-1.33,1.47,105]
  case '1-149':return court([108,145,-190],[107,4,26],42)
  case '5-47':return court([-85,76,190],[32,6,28],39)
  case '6-1':return street([-73,109,119],[-231,13,-121],41)
  case '5-371':return street([-501,130,-59],[-282,28,-111],41)
 }
 return null
}

// Normalized to a 1920x1080 reference for 16:9 recordings. The wide
// originals remain accessible by opening the frame in the local album.
function frameCrop8(r,key){
 switch(r.video+'-'+r.t){
  case '5-480':return [1012,569,908]
  case '5-486':return [1045,569,875]
  case '5-149':return [320,430,1152]
  case '3-94':return key==='教学主楼'?[0,0,905]:null
  case '5-287':return [314,310,1426]
  case '6-50':return [0,0,1632]
 }
 return null
}

// Single-frame observations added after the first survey pass.
addStation8('生物科技大楼','正面航拍',streetView(-407,168,.235-Math.PI,[-6,60,137],[0,15.58,5],31))
addStation8('实验楼','天井设备',streetView(-445,-164,.253,[2,63,82],[0,18,-2.63],36))
addStation8('老图书馆','北侧航拍',streetView(-470,-70,.25,[57,76,-86],[1,12,-16],39))
addStation8('逸夫楼','双楼广场',streetView(0,0,0,[-73,109,119],[-231,13,-121],41))
addStation8('新体育馆','西侧林荫路',streetView(-371,-294,.946,[-91,49,94],[-70,2,3],44))
addStation8('逸夫楼','环岛上空',streetView(0,0,0,[8,65,-135],[-179,13,-131],40))
{
 const row=streetView(-371,-294,.946,[126,144,181],[35,8,26],39)
 for(const key of ['新体育馆','游泳馆','老操场'])addStation8(key,'场边春花',row)
}

addStation8('门球场','蓝棚与座椅',streetView(59,-127,.059,[-15,9.44,12],[0,1.15,-3.12],52))
addStation8('门球场','从跑道看',streetView(59,-127,.059,[-18.46,3.37,4.21],[-4.1,1.18,-3.148],48))
addStation8('新操场','起跑区',streetView(-4,-189,0,[-53.1,21.4,-86.97],[-41.4,0,-59.12],49))
addStation8('教五楼','花坛仰望',streetView(-347,-99,.247,[55.64,.94,27.94],[33,15.3,7],78))
{
 const key='教学九楼（南山楼）',courtyard=(from,to,fov)=>streetView(305,42.6,.104,from,to,fov)
 addStation8(key,'中庭俯看',courtyard([13.6,21.68,-57.265],[31.42,10.32,-57.64],66))
 addStation8(key,'低连廊',courtyard([18.8,1.673,-57.686],[32.1,4.57,-56.624],58))
 addStation8(key,'东西向楼翼',courtyard([126,114,-32.141],[14,9,-37],39))
}

{
 const fiveDetail=(eye,aim,fov)=>streetView(-347,-99,.247,eye,aim,fov)
 addStation8('教五楼','外廊与屋面',fiveDetail([57,57,66],[2,35,18],32))
 addStation8('教五楼','连塔背面',fiveDetail([12,56,-35],[24,43,3],33))
 addStation8('教五楼','临湖设备区',fiveDetail([66,64,-58],[29,38,-11],39))
 addStation8('教五楼','塔冠与天窗',fiveDetail([74,57,42],[32,26,7],45))
}

addStation8('教学主楼','教五楼方向',streetView(-250,15,.24,[-98,44,-10],[0,14,-2.5],34))
addStation8('材料与工程学院院楼','树梢上方',[-380,-20,12,.69,.74,164])
addStation8('材料与工程学院院楼','屋顶',[-380,-20,17,.25,1.45,128])
aliases['材料与工程学院院楼']='材料学院 材料楼 材料科学与工程学院 材料院楼'

for(const [id,x,z,a] of metroSites){
 const n='地铁'+id+'号口'
 aliases[n]='南京林业大学·新庄站 新庄地铁站 3号线 地铁口 '+id+'号出口 '+id+'号口'
 addStation8(n,'入口',streetView(x,z,a,[6,6,21],[0,1.8,2],36))
 addStation8(n,'与西门位置',streetView(-830,150,0,[0,300,1],[0,0,0],40))
}

addStation8('樱花大道','两侧楼群',[-451,-18,11,.25,.48,168],['沿街','俯视'])
addStation8('化工楼','南立面',[-517,15,10,.25,.34,128])
addStation8('化工楼','屋顶设备',[-495,10,15,.43,1.05,109])
