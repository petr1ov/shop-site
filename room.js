function room(){
const T=THREE,s=new T.Scene(),cam=new T.PerspectiveCamera(42,1,.05,60),r=new T.WebGLRenderer({antialias:true}),el=document.getElementById('scene'),pi=Math.PI
el.append(r.domElement);r.setPixelRatio(Math.min(2,devicePixelRatio));r.setClearColor(0xe8e4da);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
const sun=new T.DirectionalLight(0xffefd7,2.4);sun.position.set(3,6,4);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0004;s.add(sun,new T.HemisphereLight(0xffffff,0xdfcdb9,1.8))
function mesh(geo,color,x,y,z){let obj=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.65}));obj.position.set(x,y,z);obj.castShadow=obj.receiveShadow=true;s.add(obj);return obj}
function block(w,h,d,...p){return mesh(new T.BoxGeometry(w,h,d),...p)}
let surfaces=[]
function plane(w,h,x,y,z,angle,floor=false){
let c=document.createElement('canvas');c.width=c.height=256;let ctx=c.getContext('2d')
ctx.fillStyle='#eeeae5';ctx.fillRect(0,0,256,256)
for(let i=0;i<9000;i++){ctx.fillStyle='rgba(60,40,20,'+Math.random()*.085+')';ctx.fillRect(Math.random()*256,Math.random()*256,Math.random()*7,1)}
ctx.strokeStyle='#918981';ctx.lineWidth=3;ctx.strokeRect(0,0,256,256)
let map=new T.CanvasTexture(c);map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(w/.6,h/.6);map.colorSpace=T.SRGBColorSpace
let o=mesh(new T.PlaneGeometry(w,h),0xffffff,x,y,z);o.material.map=map;o.rotation.y=angle;if(floor)o.rotation.x=-pi/2;o.castShadow=false;surfaces.push(o)}
plane(3.6,3,0,0,0,0,true);plane(3.6,2.4,0,1.2,-1.5,0);plane(3,2.4,-1.8,1.2,0,pi/2);plane(3,2.4,1.8,1.2,0,-pi/2)
const white=0xfffdf6,black=0x282624,wood=0x966645
function bowl(x,y,z,k){let o=mesh(new T.LatheGeometry([[0,0],[.57,0],[.67,.04],[.78,.18],[.88,.45],[.89,.57],[.88,.59],[.83,.59],[.8,.56],[.74,.3],[.58,.15],[0,.14]].map(([a,b])=>new T.Vector2(a,b)),80),white,x,y,z);o.scale.set(k,k,k*.54)}
bowl(-.57,.01,-.76,1)
block(.04,.96,.04,black,-1.56,.48,-.77);block(.31,.04,.04,black,-1.42,.96,-.77)
block(1.05,.43,.58,wood,1.13,.61,-1.2);block(1.08,.06,.6,white,1.13,.85,-1.2);bowl(1.13,.88,-1.15,.36)
for(let i=0;i<31;i++)block(.018,.42,.02,wood,.63+i*.033,.61,-.9)
block(.04,.34,.04,black,1.13,1.04,-1.41);block(.04,.04,.23,black,1.13,1.2,-1.32)
for(let i=0;i<2;i++)mesh(new T.CylinderGeometry(.45-i*.022,.45-i*.022,.045,64),i?0xb8c9ca:black,1.1,1.78,-1.46+i*.03).rotation.x=pi/2
block(.6,.05,.22,wood,-.6,1.32,-1.38)
for(let i=0;i<3;i++)mesh(new T.CylinderGeometry(.045,.054,.2-i*.025,20),i?white:wood,-.75+i*.15,1.445-i*.0125,-1.36)
let yaw=.32,pitch=.49,drag
function render(){let d=5.9*Math.max(1,1.08/cam.aspect);cam.position.set(d*Math.sin(yaw)*Math.cos(pitch),1+d*Math.sin(pitch),d*Math.cos(yaw)*Math.cos(pitch));cam.lookAt(0,1,0);r.render(s,cam)}
paint=()=>{surfaces.forEach((o,j)=>o.material.color.set(colors[chosen[j?0:1]]));render()}
el.onpointerdown=e=>{drag=[e.clientX,e.clientY,yaw,pitch];el.setPointerCapture(e.pointerId)}
el.onpointermove=e=>{if(drag){yaw=drag[2]-(e.clientX-drag[0])*.012;pitch=Math.max(.08,Math.min(1.48,drag[3]+(e.clientY-drag[1])*.009));render()}}
el.onlostpointercapture=()=>drag=null
let obs=new ResizeObserver(()=>{if(!el.clientWidth)return;cam.aspect=el.clientWidth/el.clientHeight;cam.updateProjectionMatrix();r.setSize(el.clientWidth,el.clientHeight);render()});obs.observe(el)
clean=()=>{obs.disconnect();s.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()});r.dispose();r.forceContextLoss();clean=()=>{}}
}
