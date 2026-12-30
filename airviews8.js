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
 addStation8(nine,'航拍停车场',nineView([-116,58,-74],[7.7,17.8,-60],36))
 addStation8(nine,'北翼屋面',nineView([-64,52,-56],[14.1,26.49,-76],35))
 addStation8('新操场','横向航拍',streetView(0,0,0,[-177,98,-187],[-5,1,-188],40))
 addStation8('新操场','十道起点',[-49.3,-250.87,1,.29,1.127,49])
 addStation8('门球场','操场东侧',streetView(0,0,0,[-49,44,-106],[52,2,-140],28))
 addStation8('逸夫楼','东侧环岛',streetView(0,0,0,[-51,25,-115],[-80,1,-81],49))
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
