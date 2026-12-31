// V8. Material treatments share the same geometry and sun as the campus.
// The variance in paving and foliage uses map coordinates and stays put while orbiting.
let xitan=null
const lightPhase={value:1}
function surfaceGrain(){
 const c=document.createElement('canvas'),N=256
 c.width=c.height=N
 const pen=c.getContext('2d'),pixels=pen.createImageData(N,N)
 let seed=71
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<N*N;i++){
  const u=i%N,v=Math.floor(i/N),t=2*Math.PI/N
  const n=128+41*Math.sin((u*3+v)*t)*Math.sin((v*2-u)*t)+23*Math.sin((u+v*4)*t)+18*Math.sin((u*11-v*9)*t)
  pixels.data.set([rnd()*255,n,128+125*Math.sin((v*22+u)*t+1.25*Math.sin(u*t*4)),255],4*i)
 }
 pen.putImageData(pixels,0,0)
 const tex=new A.CanvasTexture(c)
 tex.wrapS=tex.wrapT=A.RepeatWrapping
 tex.anisotropy=4
 return tex
}
function campusMaterials(){
 const noise={value:surfaceGrain()},evening={value:eveningWalk8()},seen=new Set()
 const programs={
  glass:`
   float tier=clamp(vOutdoor.y/30.,0.,1.);
   float pane=.5+.5*sin(floor(vOutdoor.x*.71)*37.2+floor(vOutdoor.z*.71)*72.3+floor(vOutdoor.y*.265)*9.21);
   float sideLight=.72+.24*abs(normalize(vViewPosition).z);
   diffuseColor.rgb*=vec3(.91,1.04,1.13)*(.86+.19*pane+.17*tier);
   diffuseColor.rgb+=uDay*vec3(.018,.029,.039)*(tier+.33)*sideLight;
  `,
  ground:`
   vec3 grain=texture2D(uSurface,vOutdoor.xz*.052).rgb;
   vec3 mottling=texture2D(uSurface,vOutdoor.xz*.012).rgb;
   float greens=smoothstep(.011,.09,diffuseColor.g-max(diffuseColor.b,diffuseColor.r));
   float variation=(grain.r-.5)*.13+(grain.g-.5)*.26+(mottling.g-.5)*.46;
   diffuseColor.rgb*=mix(vec3(.958,.99,1.022),vec3(.78,.926,.87),greens)*(1.+variation*(.29+.92*greens));
   float water=smoothstep(.11,.23,diffuseColor.b-diffuseColor.r);
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.47,.89,1.07)*(1.+.066*(grain.b-.5)),water);
  `,
  masonry:`
   float pavement=smoothstep(0.42,4.4,vOutdoor.y);
   float roofUp=smoothstep(.55,.98,abs(vSnowUp));
   float nearby=1.-smoothstep(25.,130.,length(vViewPosition));
   float dirt=texture2D(uSurface,(vOutdoor.xz+vOutdoor.y*vec2(.753,1.))*.073).r;
   diffuseColor.rgb*=mix(.76,1.,pavement)*(.989+.058*(dirt-.5));
   diffuseColor.rgb*=mix(vec3(.99,1.,1.023),vec3(.94,.965,1.0),roofUp);
  `,
  foliage:`
   vec3 leaves=texture2D(uSurface,(vOutdoor.xz+vOutdoor.y*.63)*.084).rgb;
   diffuseColor.rgb*=vec3(.888,1.,.967)*(.92+.27*(leaves.r-.5)+.36*(leaves.g-.5));
  `
 }
 // Small square tile courses on both the curved drum and the planar
 // returns of Hall 1. Filter the mortar as it falls below a screen pixel.
 programs.ceramic=programs.masonry+`
   vec2 delta=vOutdoor.xz+vec2(533.8,237.);
   vec2 wall=vec2(dot(delta,vec2(-.240616,-.970620)),dot(delta,vec2(.970620,-.240616)));
   float col=wall.x;
   vec2 drum=wall-vec2(-9.,1.);
   vec2 corner=wall-vec2(13.59,4.62);
   if(abs(length(drum)-4.185)<.195)col=4.185*atan(drum.x,drum.y);
   else if(abs(length(corner)-3.83)<.28)col=3.83*atan(corner.x,corner.y);
   else if(abs(wall.x-13.44)<.62)col=wall.y;
   vec2 q=vec2(col,vOutdoor.y)*9.35;
   vec2 lod=max(fwidth(q),vec2(.009));
   vec2 mortar=1.-smoothstep(vec2(.025),vec2(.068)+lod*.51,abs(fract(q+.5)-.5));
   vec2 coverage=mortar*(1.-smoothstep(vec2(.165),vec2(.53),lod));
   diffuseColor.rgb*=1.-.33*max(coverage.x,coverage.y)*(1.-roofUp);
 `
 scene.traverse(o=>{
  const m=o.material
  if(!m?.isMeshStandardMaterial||seen.has(m)||o.userData.walker||o===xitan||o===walkers)return
  const category=o.userData.finish8==='ceramic'?'ceramic':(siteGlass.includes(m)||o===windowsMesh)?'glass':
   ([plane,oldStadium,sportScene.pitch,sportScene.gate,...courts8.map(c=>c[1])].includes(o))?'ground':
   (o===canopy||o.name.includes('银杏')||o.name.includes('梧桐')||o.name.includes('水杉'))?'foliage':
   (!m.map&&m.onBeforeCompile!==A.Material.prototype.onBeforeCompile)?'masonry':null
  if(!category)return
  seen.add(m)
  const prev=m.onBeforeCompile,cache=m.customProgramCacheKey()
  m.onBeforeCompile=(shader,webgl)=>{
   prev.call(m,shader,webgl)
   shader.uniforms.uSurface=noise;shader.uniforms.uDay=lightPhase
   shader.vertexShader='varying vec3 vOutdoor;\n'+shader.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    vec4 v8local=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      v8local=instanceMatrix*v8local;
    #endif
    vOutdoor=(modelMatrix*v8local).xyz;
   `)
   shader.fragmentShader='varying vec3 vOutdoor; uniform sampler2D uSurface; uniform float uDay;\n'+shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+programs[category])
   if(category==='glass'){
    // Stable changes between bays and floors, without a separate light per pane.
    shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`
     #include <emissivemap_fragment>
     vec3 cell=floor(vOutdoor*vec3(.235,.272,.235)+.31);
     float bay=fract(sin(dot(cell,vec3(34.62,17.53,76.14)))*1612.37);
     vec3 lamp=mix(vec3(.94,.72,.86),vec3(.76,1.38,3.31),smoothstep(.45,.66,bay));
     totalEmissiveRadiance*=lamp*mix(.065,1.,smoothstep(.20,.41,bay))*(.74+.66*pane);
    `)
   }else{
    if(category==='masonry'||category==='ceramic'){
     // A cool diffuse bounce restores the pale render of white walls in
     // shade, without lifting the dark glazing, contact shade or roof caps.
     shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      float pale=smoothstep(.49,.848,min(diffuseColor.r,min(diffuseColor.b,diffuseColor.g)));
      float vertical=1.-smoothstep(.29,.88,abs(vSnowUp));
      float shade=1.-smoothstep(.425,.912,dot(outgoingLight,vec3(.2126,.7152,.0722)));
      outgoingLight+=vec3(.161,.178,.199)*uDay*pale*vertical*shade*(.65+.35*smoothstep(0.,12.,vOutdoor.y));
      #include <opaque_fragment>
     `)
    }
    shader.uniforms.uEvening=evening
    const foliage=category==='foliage'
    shader.fragmentShader='uniform sampler2D uEvening;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
     if(uDay<.999&&vOutdoor.y<${foliage?'19.':'14.'}){
      vec2 auv=(vOutdoor.xz+vec2(620.,408.))/vec2(512.,640.);
      float roadLight=texture2D(uEvening,auv).r*(1.-uDay);
      float lift=${foliage?'(.60-.51*smoothstep(2.5,18.,vOutdoor.y))':'(1.-smoothstep(.7,13.,vOutdoor.y))'};
      outgoingLight+=vec3(1.,.36,.09)*roadLight*lift*(vec3(.096)+1.38*diffuseColor.rgb);
     }
     #include <opaque_fragment>
    `)
   }
  }
  m.customProgramCacheKey=()=>cache+'-v8-'+category
  m.needsUpdate=true
 })
 if(xitan)setupPond(noise)
}
let waterView
function setupPond(noise){
 const surfaceY=.45
 const mirror=new A.PerspectiveCamera(),reflection=new A.Matrix4(),projector=new A.Matrix4()
 const depthPlane=new A.Plane(new A.Vector3(0,1,0),-surfaceY-.014)
 const clip=new A.Vector4(),corner=new A.Vector4()
 const mask=new A.Frustum(),vector=new A.Vector3(),target=new A.Vector3()
 const tex={value:null},show={value:0},ripples={value:0}
 let buffer=null,stamp=''
 xitan.castShadow=false;xitan.material.color.set(0x4b9388)
 xitan.material.roughness=.54
 xitan.material.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{uMirror:tex,uWarp:noise,uReflect:show,uReflector:{value:reflection},uPhase:ripples})
  shader.vertexShader='varying vec4 vRefl; varying vec2 vSurface; uniform mat4 uReflector;\n'+shader.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vec4 wp=modelMatrix*vec4(transformed,1.);
   vSurface=wp.xz;
   vRefl=uReflector*wp;
  `)
  shader.fragmentShader='varying vec4 vRefl; varying vec2 vSurface; uniform sampler2D uMirror,uWarp; uniform float uReflect,uPhase;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 ripple=texture2D(uWarp,vSurface*vec2(.043,.103)+vec2(.0,uPhase)).rgb;
   vec2 uvR=vRefl.xy/max(vRefl.w,.01)*.5+.5;
   uvR+=vec2(.002,.006)*(ripple.rb-.5)+.005*(ripple.gg-.5);
   vec3 reflected=texture2D(uMirror,clamp(uvR,0.,1.)).rgb;
   float fresnel=1.-abs(dot(normalize(vViewPosition),normal));
   vec3 base=outgoingLight*vec3(.83,.87,.84);
   outgoingLight=mix(base,mix(base*vec3(1.4,.88,.43),reflected,.32+.39*fresnel),uReflect);
   outgoingLight*=1.+.11*(ripple.b-.5);
   #include <opaque_fragment>
  `)
 }
 waterView=camNow=>{
  show.value=0
  if(camNow!==eyeCam||camNow.position.distanceToSquared(vector.set(-380,0,-105))>160*160)return
  mask.setFromProjectionMatrix(projector.multiplyMatrices(camNow.projectionMatrix,camNow.matrixWorldInverse))
  if(!mask.intersectsObject(xitan))return
  const key=camNow.matrixWorld.elements.join()+'>'+camNow.projectionMatrix.elements.join()+' '+$('hour').value+' '+$('season').selectedIndex+' '+!!outside?.visible
  show.value=1
  if(key===stamp)return
  stamp=key
  if(!buffer){
   buffer=new A.WebGLRenderTarget(innerWidth>760?896:480,innerWidth>760?608:640,{minFilter:A.LinearFilter,magFilter:A.LinearFilter})
   tex.value=buffer.texture
  }
  mirror.position.copy(camNow.position);mirror.position.y=surfaceY*2-mirror.position.y
  camNow.getWorldDirection(vector);vector.y*=-1
  mirror.up.set(0,-1,0);mirror.lookAt(target.copy(mirror.position).add(vector))
  mirror.updateMatrixWorld();mirror.projectionMatrix.copy(camNow.projectionMatrix)
  // Replace the near clipping plane with the water plane to remove the submerged ground.
  const pl=depthPlane.clone().applyMatrix4(mirror.matrixWorldInverse)
  clip.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant)
  const m=mirror.projectionMatrix.elements
  corner.set(Math.sign(clip.x)/m[0],Math.sign(clip.y)/m[5],-1,(1+m[10])/m[14])
  clip.multiplyScalar(2/clip.dot(corner))
  m[2]=clip.x;m[6]=clip.y;m[10]=clip.z+1;m[14]=clip.w
  mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert()
  reflection.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
  const original=scene.background,oldTarget=renderer.getRenderTarget()
  xitan.visible=false
  try{
   scene.background=new A.Color(lightPhase.value<.36?0x1d3444:0xbfd8e9)
   renderer.setRenderTarget(buffer);renderer.render(scene,mirror)
  }finally{
   renderer.setRenderTarget(oldTarget);scene.background=original;xitan.visible=true
  }
 }
}
function renderLandscape(view){
 outside?.tone?.(view===eyeCam?9:zoom)
 if(waterView)waterView(view)
 renderer.render(scene,view)
}


// Dusk lighting, interpreted from the light pools visible in flight 06.
// This is a surface light map, not a survey of individual lamp positions.
// The R entries are taken after prepareStreetData() adjusts the paths.
function eveningWalk8(){
 const c=document.createElement('canvas')
 c.width=1024;c.height=1280
 const ctx=c.getContext('2d')
 ctx.fillStyle='#000';ctx.fillRect(0,0,c.width,c.height)
 ctx.scale(2,2);ctx.translate(620,408)
 ctx.globalCompositeOperation='lighter'
 function pool(x,z,r,power){
  const g=ctx.createRadialGradient(x,z,0,x,z,r)
  for(const [t,f] of [[0,1],[.13,.89],[.32,.55],[.67,.137],[1,0]])g.addColorStop(t,'rgba(255,255,255,'+Math.min(1,power*f)+')')
  ctx.fillStyle=g;ctx.fillRect(x-r,z-r,2*r,2*r)
 }
 function run(path,spacing,r,power,offset=0){
  let next=0
  for(let i=1;i<path.length;i++){
   const [x,z]=path[i-1],dx=path[i][0]-x,dz=path[i][1]-z,len=Math.hypot(dx,dz)
   if(len<.1)continue
   while(next<len){
    pool(x+(dx*next-dz*offset)/len,z+(dz*next+dx*offset)/len,r,power)
    next+=spacing
   }
   next-=len
  }
 }
 // 00:05, 00:30 and 00:36–39. Arena, swimming hall and the west approach.
 const sportsWalk=R[12][0].slice(1,6)
 run(sportsWalk,27.2,19,.88,-1.8)
 run(sportsWalk,13,26,.15)
 const arterial=R[30][0].slice(0,10)
 run(arterial,26,20,.84,-4)
 run(arterial,26,20,.61,4)
 run(arterial,16,29,.19)
 // 00:30. Teaching building entrance, plaza edge and crossroads.
 const approach=R[66][0]
 run(approach,32,19,.67,2.7)
 run(R[47][0].slice(0,2),31,22,.57,-2.6)
 for(const [x,z] of fivePath([[43,44],[57,36],[97,48]]))pool(x,z,21,.52)
 // 00:44–50. Old library, cherry avenue and the life sciences forecourt.
 const library=R[46][0].concat(R[3][0].slice(1))
 run(library,29,16,.33,4)
 run(library,32,15,.32,-4)
 for(const i of [21,27])run(R[i][0],29,20,.68)
 for(let i=0;i<12;i++)for(const side of [-1,1]){
  const [x,z]=cherryLightPosition8(side,i)
  pool(x,z,12,.45)
 }
 for(const s of [-1,1]){
  const [x,z]=localPoint(-407,168,.235-Math.PI,s*12,29)
  pool(x,z,22,.91)
 }
 const t=new A.CanvasTexture(c);t.flipY=false
 return t
}
function cherryLightPosition8(s,i){return [-455+.25*(i*15-48)+s*14,i*15-48]}
