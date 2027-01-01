// Midnight Wish cast: Max, neighbour, Pepper (old grey dog), Biscuit (golden dog), Mr. Whiskers (cat), puppy + fireworks / tennis balls / wish sparkles
import * as THREE from 'three';
import { shirtTex, hairClumps, mat, box, canvasTex } from './chars2.js';
import { makeDog, makeCat } from './pets.js';
import { rnd } from './sets.js';

export const MAX={skin:0xf2c999,face:'smile',scale:.86,sleeve:0x2fa86a,sleeveLen:'long',
  shirtTex:shirtTex('#2fa86a',(g,w,h)=>{g.fillStyle='#258a56';g.beginPath();g.roundRect(70,160,116,66,16);g.fill();g.fillRect(0,0,w,16);
    g.fillStyle='#ffffff';g.beginPath();g.ellipse(128,112,26,22,0,0,7);g.fill();for(const [x,y] of [[96,78],[116,66],[140,66],[160,78]]){g.beginPath();g.ellipse(x,y,9,11,0,0,7);g.fill();}
    g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.moveTo(108,0);g.lineTo(104,44);g.moveTo(148,0);g.lineTo(152,44);g.stroke();}),
  pantsTex:shirtTex('#3a4a7a',(g,w,h)=>{g.fillStyle='#2f3d66';g.fillRect(0,0,w,20);}),shoes:0xffffff,
  hair:(head)=>{const m=mat(0x2a1a12,{r:.65});hairClumps(head,m,[[-.45,1.15,.35,.8],[0,1.28,.45,.9],[.45,1.15,.35,.8],[-.6,1.05,0,.8],[.6,1.05,0,.8],[0,1.32,0,.9],[-.4,1.15,-.4,.85],[.4,1.15,-.4,.85],[0,1.05,-.6,.85],[-.25,1.25,.62,.5]],.34);}};
export const NEIGH={fem:true,skin:0xc98b5e,face:'smile',scale:1.0,sleeve:0xb070ff,sleeveLen:'long',
  shirtTex:shirtTex('#b070ff',(g,w,h)=>{g.fillStyle='#ffffff';g.beginPath();g.moveTo(90,0);g.lineTo(128,46);g.lineTo(166,0);g.fill();g.fillStyle='#ffd23a';for(const [x,y] of [[80,120],[170,150],[120,210],[180,90]]){g.beginPath();g.arc(x,y,10,0,7);g.fill();}}),
  pantsTex:shirtTex('#2a3a6a'),shoes:0xff5a8a,
  hair:(h)=>{const m=mat(0x1a1210);hairClumps(h,m,[[-.45,1.2,.3],[.45,1.2,.3],[0,1.26,.1],[-.66,.6,-.1],[.66,.6,-.1],[-.75,1.05,-.2,.6],[.75,1.05,-.2,.6],[0,1.0,-.6,.9]],.4);}};

// recolour pets.js dog parts (materials are per-dog, so safe to edit)
function recolor(d,map){d.g.traverse(o=>{if(o.isMesh&&o.material&&o.material.color){const hx=o.material.color.getHex();if(map[hx]!==undefined){o.material=o.material.clone();o.material.color.setHex(map[hx]);}}});}
export function pepper(o={}){const d=makeDog({fur:0x9a938c,scale:o.scale||.72,face:'soft'});
  recolor(d,{0xf7d595:0xeeeae4,0xd09440:0x6a625c,0xe8344a:0x3a7ae8});
  // grey eyebrows (old dog)
  const bm=mat(0xf4f2ee);for(const s of [-1,1]){const b=box(.36,.1,.08,bm,s*.32,.78,.64,d.head,.03);b.rotation.z=-s*.18;}
  return d;}
export function biscuit(o={}){return makeDog({scale:o.scale||.7,face:'happy'});}
export function puppy(){const d=makeDog({fur:0xf2d08a,scale:.42,face:'happy'});recolor(d,{0xd09440:0xc88a40,0xe8344a:0xffffff});
  // big red bow on the head
  const bm=mat(0xe8344a,{r:.4});const bw=new THREE.Group();bw.position.set(.35,.95,.1);d.head.add(bw);box(.3,.3,.3,bm,0,0,0,bw,.1);
  for(const s of [-1,1]){const l=new THREE.Mesh(new THREE.ConeGeometry(.32,.6,4),bm);l.rotation.z=s*Math.PI/2;l.position.x=s*.38;bw.add(l);}return d;}
export function whiskers(){const c=makeCat({fur:0xf29a3a,furHex:'#f29a3a',stripes:'#d8742a',belly:0xfff0dc,eye:'#3ac0e8',face:'smug',scale:.62,tipHex:0xfff0dc});
  const gm=new THREE.MeshStandardMaterial({color:0xffd23a,metalness:.8,roughness:.25,emissive:0x6a4a00,emissiveIntensity:.3});const cr=new THREE.Group();cr.position.set(0,.98,0);c.head.add(cr);
  const band=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.24,16,1,true),gm);band.material.side=THREE.DoubleSide;cr.add(band);
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2;const sp=new THREE.Mesh(new THREE.ConeGeometry(.1,.3,4),gm);sp.position.set(Math.sin(a)*.4,.24,Math.cos(a)*.4);cr.add(sp);const j=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),mat(i%2?0xe8344a:0x3a8aff));j.position.set(Math.sin(a)*.42,0,Math.cos(a)*.42);cr.add(j);}
  cr.rotation.z=.15;c.crown=cr;return c;}
// dog lying down (front legs forward, back legs tucked)
export function lie(d,k=1){d.body.position.y=-1.05*k;d.legs[0].rotation.x=d.legs[1].rotation.x=-1.45*k;d.legs[2].rotation.x=d.legs[3].rotation.x=1.45*k;}

// ---------- props ----------
export function bone(p,s=1){const g=new THREE.Group();p.add(g);const m=mat(0xf0e2c4,{r:.7});const sh=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,1,10),m);sh.rotation.z=Math.PI/2;g.add(sh);
  for(const x of [-.5,.5])for(const z of [-.13,.13]){const b=new THREE.Mesh(new THREE.SphereGeometry(.2,10,8),m);b.position.set(x,0,z);g.add(b);}g.scale.setScalar(s);g.traverse(o=>{if(o.isMesh)o.castShadow=true;});return g;}
const ballTex=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#d8f03a';g.fillRect(0,0,w,h);g.strokeStyle='#ffffff';g.lineWidth=7;g.beginPath();g.arc(-10,64,52,-1.2,1.2);g.stroke();g.beginPath();g.arc(138,64,52,Math.PI-1.2,Math.PI+1.2);g.stroke();});
export function balls(p,n=90,{x=0,z=0,r=3.2}={}){const geo=new THREE.SphereGeometry(.26,14,10),m=new THREE.MeshStandardMaterial({map:ballTex,roughness:.7});const out=[];
  for(let i=0;i<n;i++){const b=new THREE.Mesh(geo,m);b.castShadow=true;p.add(b);const a=rnd()*6.28,rr=Math.sqrt(rnd())*r;
    b.userData={x:x+Math.cos(a)*rr,z:z+Math.sin(a)*rr,t0:rnd()*1.6,rest:.26+(rr<1.4?rnd()*.9:rnd()*.35),y0:9+rnd()*4,rx:rnd()*6,ry:rnd()*6};out.push(b);}
  return {out,update(t){for(const b of out){const u=b.userData;const a=t-u.t0;if(a<0){b.visible=false;continue;}b.visible=true;
    let y=u.y0-9.8*a*a;if(y<u.rest){const ta=Math.sqrt((u.y0-u.rest)/9.8);const bt=a-ta;const v=9.8*ta*.35;y=u.rest+Math.max(0,v*bt-4.9*bt*bt);}
    b.position.set(u.x,y,u.z);b.rotation.set(u.rx+a*3,u.ry+a*2,0);}}};}

// ---------- fireworks: deterministic bursts (instanced sparks + rising shell + light flash) ----------
const FWC=[[1.0,.35,.5],[.35,.8,1.0],[1.0,.85,.3],[.55,1.0,.45],[.85,.45,1.0],[1.0,.6,.25]];
export function fireworks(p,bursts,{n=70,speed=7,size=.32,light=true}={}){
  const g=new THREE.Group();p.add(g);const geo=new THREE.SphereGeometry(size,8,6);
  const mesh=new THREE.InstancedMesh(geo,new THREE.MeshBasicMaterial({color:0xffffff,fog:false}),bursts.length*(n+1));mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);mesh.frustumCulled=false;g.add(mesh);
  const dirs=bursts.map(()=>{const a=[];for(let i=0;i<n;i++){const u=rnd()*2-1,th=rnd()*6.28,s=Math.sqrt(1-u*u);a.push([s*Math.cos(th),u,s*Math.sin(th),.75+rnd()*.35]);}return a;});
  const col=new THREE.Color();bursts.forEach((b,bi)=>{const c=FWC[b.c%FWC.length];for(let i=0;i<=n;i++){col.setRGB(c[0]*1.7,c[1]*1.7,c[2]*1.7);if(i%5===0)col.setRGB(1.9,1.8,1.5);mesh.setColorAt(bi*(n+1)+i,col);}});
  const pl=light?new THREE.PointLight(0xffffff,0,200,1.2):null;if(pl)g.add(pl);
  const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),P=new THREE.Vector3(),Sc=new THREE.Vector3();
  return {g,update(T){let fl=0,fc=null;bursts.forEach((b,bi)=>{const a=T-b.t;for(let i=0;i<=n;i++){let s=0;
      if(i===n){if(a>-.6&&a<0){const k=(a+.6)/.6;P.set(b.x,b.y-14*(1-k)*(1-k*.3),b.z);s=.7;}}
      else if(a>=0&&a<1.9){const d=dirs[bi][i],v=speed*(b.s||1)*d[3],e=(1-Math.exp(-a*2.6))/2.6;P.set(b.x+d[0]*v*e,b.y+d[1]*v*e-1.6*a*a,b.z+d[2]*v*e);s=(1-a/1.9)*(a<.08?a/.08:1)*(1+.25*Math.sin(a*40+i));}
      Sc.setScalar(Math.max(s,0.0001));M.compose(P,Q,Sc);mesh.setMatrixAt(bi*(n+1)+i,M);}
      if(a>=0&&a<1.2){const f=Math.exp(-a*3.5);if(f>fl){fl=f;fc=b;}}});
    mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;
    if(pl){pl.intensity=fl*(p.userData.fwLight??60);if(fc){const c=FWC[fc.c%FWC.length];pl.color.setRGB(c[0],c[1],c[2]);pl.position.set(fc.x,fc.y,fc.z);}}return fl;}};}

// ---------- wish sparkles (normal blending, small) ----------
const sparkTex=canvasTex(64,64,(g)=>{g.fillStyle='rgba(255,236,150,1)';g.beginPath();for(let i=0;i<8;i++){const a=i/8*Math.PI*2,r=i%2?8:30;g.lineTo(32+Math.cos(a)*r,32+Math.sin(a)*r);}g.closePath();g.fill();g.fillStyle='#fff';g.beginPath();g.arc(32,32,6,0,7);g.fill();});
export function sparkles(p,n=28){const m=new THREE.SpriteMaterial({map:sparkTex,transparent:true,depthWrite:false,opacity:.95});const sp=[];
  for(let i=0;i<n;i++){const s=new THREE.Sprite(m.clone());s.userData={a:rnd()*6.28,r:.9+rnd()*1.1,h:rnd()*3,sp:.6+rnd()*.8,o:rnd()};p.add(s);sp.push(s);}
  return {sp,update(x,y,z,t,k){for(const s of sp){const u=s.userData;s.visible=k>.01;if(!s.visible)continue;const a=u.a+t*u.sp*1.6;const hh=(u.h+t*.6)%3;
    s.position.set(x+Math.cos(a)*u.r*(1-hh/6),y+hh,z+Math.sin(a)*u.r*(1-hh/6));const tw=.5+.5*Math.sin(t*7+u.o*9);s.scale.setScalar(.28*(.6+.6*tw)*k);s.material.opacity=k*(.55+.45*tw);}}};}
