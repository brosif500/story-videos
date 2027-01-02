// Perseus & Medusa cast: Perseus (helmet, winged sandals), Medusa (animated snake hair, glowing eyes), King Polydectes,
// mirror shield (real planar reflection), sword, bag, stone statues + progressive stone transform
import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { shirtTex, hairClumps, mat, box, canvasTex, makeChar } from './chars2.js';

const trim=(g,y,w,col,h=18)=>{g.fillStyle=col;g.fillRect(0,y,w,h);g.fillStyle='rgba(255,255,255,.5)';for(let x=8;x<w;x+=22){g.beginPath();g.arc(x,y+h/2,3.5,0,7);g.fill();}};
const bronze=()=>mat(0xd09a3a,{m:.7,r:.32,e:0x3a2200,ei:.25});

// ---------- Perseus ----------
const tunic=shirtTex('#d83a3a',(g,w,h)=>{g.fillStyle='#b82a30';g.beginPath();g.moveTo(0,0);g.lineTo(90,0);g.lineTo(256,180);g.lineTo(256,220);g.closePath();g.fill();
  g.fillStyle='#8a5a2a';g.fillRect(0,150,w,26);g.fillStyle='#e8b830';g.beginPath();g.arc(128,163,12,0,7);g.fill();g.fillStyle='#8a5a2a';g.fillRect(0,0,w,10);
  g.fillStyle='#8a5a2a';g.save();g.translate(128,60);g.rotate(.9);g.fillRect(-120,-9,240,18);g.restore();});                                           // sword strap
const tunicLegs=shirtTex('#d83a3a',(g,w,h)=>{trim(g,96,w,'#e8b830',16);g.fillStyle='#e6b48a';g.fillRect(0,112,w,h-112);
  g.strokeStyle='#8a5a2a';g.lineWidth=7;for(const y of [150,180,210,236]){g.beginPath();g.moveTo(0,y);g.lineTo(w,y+10);g.stroke();}});
export const PERSEUS={skin:0xe6b48a,face:'brave',scale:1,armSkin:true,shirtTex:tunic,pantsTex:tunicLegs,shoes:0x8a5a2a,
  hair:(head)=>{const m=mat(0x3a2414,{r:.6});hairClumps(head,m,[[-.62,.7,.1,.6],[.62,.7,.1,.6],[-.5,.7,-.42,.7],[.5,.7,-.42,.7],[0,.72,-.62,.75]],.3);
    const br=bronze();const hm=new THREE.Mesh(new THREE.SphereGeometry(.8,22,14,0,Math.PI*2,0,Math.PI*.5),br);hm.scale.set(1,.78,1);hm.position.y=1.06;hm.castShadow=true;head.add(hm);
    box(1.5,.16,1.5,br,0,1.08,0,head,.06);for(const s of [-1,1])box(.18,.62,.5,br,s*.66,.78,.28,head,.06);                                              // cheek guards
    const cm=mat(0xd82a2a,{r:.8});const crest=box(.24,.5,1.5,cm,0,1.78,-.05,head,.1);for(let k=0;k<5;k++){const f=box(.22,.22,.3,cm,0,1.5,-.9-k*.18,head,.08);f.position.y=1.55-k*.2;}
  },
};
export function makePerseus(){const c=makeChar(PERSEUS);const fm=mat(0xffffff,{r:.6});c.wings=[];
  for(const leg of [c.ll,c.rl])for(const s of [-1,1]){const w=new THREE.Group();w.position.set(s*.55,-1.6,-.1);leg.add(w);
    for(let k=0;k<3;k++){const f=box(.08,.22,.55-k*.1,fm,s*.02,.14+k*.16,-.2-k*.07,w,.04);f.rotation.x=-.5;}w.userData.s=s;c.wings.push(w);}
  const cape=box(2.0,3.2,.12,mat(0x2a4ab8,{r:.7}),0,2.55,-.58,c.torso,.05);cape.rotation.x=.08;c.cape=cape;return c;}
export function flapWings(c,t,amp=.6,sp=14){for(const w of c.wings||[])w.rotation.y=w.userData.s*(.3+Math.sin(t*sp)*amp);}

// ---------- King Polydectes ----------
const robe=shirtTex('#2a4ab8',(g,w,h)=>{g.fillStyle='#1f3a98';g.beginPath();g.moveTo(30,0);g.lineTo(128,110);g.lineTo(226,0);g.fill();
  g.fillStyle='#f4e7c8';g.beginPath();g.moveTo(84,0);g.lineTo(128,64);g.lineTo(172,0);g.fill();g.fillStyle='#e8b830';g.fillRect(112,0,32,h);
  g.fillStyle='#e8b830';g.fillRect(0,146,w,26);g.fillStyle='#c8283a';g.beginPath();g.arc(128,159,13,0,7);g.fill();trim(g,0,w,'#e8b830',16);});
const robeLegs=shirtTex('#2a4ab8',(g,w,h)=>{g.fillStyle='#e8b830';g.fillRect(112,0,32,160);trim(g,160,w,'#e8b830',22);g.fillStyle='#e0b088';g.fillRect(0,182,w,h-182);});
export const KING={skin:0xe0b088,face:'smug',scale:1.08,sleeve:0x2a4ab8,sleeveLen:'long',shirtTex:robe,pantsTex:robeLegs,shoes:0x6a3a1a,
  hair:(head)=>{const m=mat(0x1a1414,{r:.7});hairClumps(head,m,[[-.62,.85,.05,.75],[.62,.85,.05,.75],[-.55,.9,-.4,.8],[.55,.9,-.4,.8],[0,.95,-.62,.85],[0,.55,-.62,.8]],.34);
    box(1.28,.5,.44,m,0,.08,.5,head,.2);for(const s of [-1,1])box(.26,.8,.9,m,s*.6,.4,.08,head,.1);hairClumps(head,m,[[0,-.28,.58,.7]],.3);                  // pointy beard
    const mu=box(.7,.13,.1,m,0,.34,.63,head,.05);mu.rotation.z=.0;
    const lm=mat(0xf2c232,{m:.6,r:.28,e:0x5a3a00,ei:.35});const band=new THREE.Mesh(new THREE.TorusGeometry(.76,.07,8,30),lm);band.rotation.x=Math.PI/2;band.position.y=1.16;head.add(band);
    for(let k=0;k<12;k++){const a=(k-5.5)*.24;const lf=new THREE.Mesh(new THREE.SphereGeometry(.1,8,6),lm);lf.scale.set(.6,.6,1.8);lf.position.set(Math.sin(a)*.8,1.22,Math.cos(a)*.8);lf.rotation.set(-.3,a,0);head.add(lf);}},
  acc:(c)=>{const cp=box(2.3,3.6,.16,mat(0x8a1a2a,{r:.6}),0,2.45,-.62,c.torso,.06);cp.rotation.x=.06;
    hairClumps(c.torso,mat(0xfbf6ec,{r:.9}),[[-1.05,4.02,-.2,.8],[-.55,4.1,-.35,.8],[0,4.1,-.4,.8],[.55,4.1,-.35,.8],[1.05,4.02,-.2,.8]],.3);}};

// ---------- Medusa ----------
const gown=shirtTex('#1f6a62',(g,w,h)=>{g.fillStyle='#17524c';for(const x of [50,100,150,200])g.fillRect(x,30,10,h-30);
  g.fillStyle='#e8b830';g.fillRect(0,0,w,14);g.beginPath();g.moveTo(70,14);g.lineTo(128,80);g.lineTo(186,14);g.closePath();g.fill();g.fillStyle='#1f6a62';g.beginPath();g.moveTo(90,14);g.lineTo(128,58);g.lineTo(166,14);g.fill();
  g.fillStyle='#e8b830';g.fillRect(0,150,w,20);g.fillStyle='#7ad0a0';for(let x=14;x<w;x+=28){g.beginPath();g.moveTo(x,175);g.lineTo(x+8,190);g.lineTo(x-8,190);g.fill();}});
const gownLegs=shirtTex('#1f6a62',(g,w,h)=>{g.fillStyle='#17524c';for(const x of [40,90,150,200])g.fillRect(x,0,10,h-50);trim(g,h-56,w,'#e8b830',18);g.fillStyle='#5aa878';g.fillRect(0,h-38,w,38);});
// Medusa faces: calm / hiss / glare (eyes drawn gold with slit pupils), all fem
const mfc={};
export function medusaFace(kind){if(mfc[kind])return mfc[kind];return mfc[kind]=canvasTex(512,512,(g)=>{const L=176,R=336,EY=220;
  g.lineCap='round';
  for(const x of [L,R]){g.fillStyle='#fff2a0';g.beginPath();g.ellipse(x,EY,40,kind==='glare'?36:28,0,0,7);g.fill();g.fillStyle='#e8a020';g.beginPath();g.ellipse(x,EY,28,kind==='glare'?30:22,0,0,7);g.fill();
    g.fillStyle='#111';g.beginPath();g.ellipse(x,EY,6,kind==='glare'?24:18,0,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=9;g.beginPath();g.ellipse(x,EY,40,kind==='glare'?36:28,0,0,7);g.stroke();}
  g.strokeStyle='#111';g.lineWidth=10;for(const [x,s] of [[L,-1],[R,1]]){g.beginPath();g.moveTo(x+s*24,EY-30);g.lineTo(x+s*48,EY-52);g.moveTo(x+s*6,EY-34);g.lineTo(x+s*14,EY-60);g.stroke();}
  g.lineWidth=14;g.beginPath();g.moveTo(L-44,EY-64+(kind==='calm'?0:10));g.lineTo(L+34,EY-56-(kind==='calm'?0:14));g.moveTo(R+44,EY-64+(kind==='calm'?0:10));g.lineTo(R-34,EY-56-(kind==='calm'?0:14));g.stroke();
  g.fillStyle='#5a1a3a';if(kind==='hiss'){g.beginPath();g.ellipse(256,345,52,38,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(222,320);g.lineTo(230,350);g.lineTo(238,322);g.moveTo(274,322);g.lineTo(282,350);g.lineTo(290,320);g.fill();}
  else{g.lineWidth=14;g.strokeStyle='#5a1a3a';g.beginPath();g.moveTo(196,336);g.quadraticCurveTo(256,kind==='calm'?372:352,316,330);g.stroke();}});}
const scaleTex=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#3aa85a';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=16)for(let x=(y/16)%2*8;x<w+16;x+=16){g.fillStyle='#2a8a4a';g.beginPath();g.arc(x,y,8,0,Math.PI);g.fill();g.fillStyle='#5ac070';g.beginPath();g.arc(x,y-2,4,0,Math.PI);g.fill();}});
function snake(len=6,seg=.2){const root=new THREE.Group();let p=root;const sm=new THREE.MeshStandardMaterial({map:scaleTex,roughness:.5}),segs=[];
  for(let i=0;i<len;i++){const s=new THREE.Group();s.position.y=i?seg*1.3:0;p.add(s);const r=seg*(1-i*.06);const m=new THREE.Mesh(new THREE.SphereGeometry(r,10,8),sm);m.scale.y=1.5;m.castShadow=true;s.add(m);segs.push(s);p=s;}
  const hd=new THREE.Group();hd.position.y=seg*1.2;p.add(hd);const hm=new THREE.Mesh(new THREE.BoxGeometry(seg*1.9,seg*1.0,seg*2.4),sm);hm.position.z=seg*.6;hd.add(hm);
  const jaw=new THREE.Group();jaw.position.set(0,-seg*.35,-seg*.2);hd.add(jaw);const jm=new THREE.Mesh(new THREE.BoxGeometry(seg*1.6,seg*.35,seg*2.1),mat(0xe85a7a));jm.position.z=seg*.85;jaw.add(jm);
  const em=new THREE.MeshBasicMaterial({color:new THREE.Color(2.2,1.9,.3),toneMapped:false});for(const s of [-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(seg*.2,6,5),em);e.position.set(s*seg*.75,seg*.35,seg*1.2);hd.add(e);}
  const tg=new THREE.Mesh(new THREE.BoxGeometry(seg*.15,seg*.05,seg*1.2),mat(0xd8243a));tg.position.set(0,-seg*.2,seg*2.2);hd.add(tg);
  return {root,segs,hd,jaw,tg};}
export const MEDUSA={fem:true,skin:0x8ad0a0,face:'smile',scale:1.02,armSkin:true,shirtTex:gown,pantsTex:gownLegs,shoes:0xe8b830,
  hair:(head,o)=>{o.snakes=[];const spots=[];
    for(let k=0;k<6;k++){const ang=k/6*Math.PI*2+.5;spots.push([Math.sin(ang)*.38,1.22,Math.cos(ang)*.38,ang,0]);}
    for(let k=0;k<7;k++){const ang=Math.PI*.38+k/6*Math.PI*1.24;spots.push([Math.sin(ang)*.68,.85,Math.cos(ang)*.68,ang,1]);}
    box(1.36,.3,1.36,mat(0x2a7a4a,{r:.6}),0,1.22,-.02,head,.15);
    for(const [x,y,z,ang,r] of spots){const sn=snake(5+(r===0?1:0),.17);sn.root.position.set(x,y,z);sn.root.rotation.set(Math.cos(ang)*(r===0?.6:.9),0,-Math.sin(ang)*(r===0?.6:.9));head.add(sn.root);sn.ang=ang;sn.ph=o.snakes.length*1.7;o.snakes.push(sn);}
    const gold=mat(0xf2c232,{m:.6,r:.3,e:0x5a3a00,ei:.3});for(const s of [-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.08,8,6),gold);e.position.set(s*.63,.35,.1);head.add(e);}},
};
function _eyes(c){const eg=new THREE.MeshBasicMaterial({color:new THREE.Color(3,2.4,.5),toneMapped:false,transparent:true,opacity:0,depthWrite:false});c.eyeGlow=eg;
    for(const s of [-1,1]){const e=new THREE.Mesh(new THREE.CircleGeometry(.08,14),eg);e.scale.set(1,1.1,1);e.position.set(s*.166,.65,.6);c.head.add(e);}}
export function makeMedusa(){const o={...MEDUSA};const c=makeChar(o);c.snakes=o.snakes;c.setMFace=(k)=>{const t=medusaFace(k);if(c.faceMat.map!==t){c.faceMat.map=t;c.faceMat.needsUpdate=true;}};c.setMFace('calm');_eyes(c);return c;}
// writhing snake hair; hiss 0..1 rears heads back and opens jaws
export function writhe(c,t,hiss=0){for(const sn of c.snakes){const ph=sn.ph;sn.segs.forEach((s,i)=>{s.rotation.x=Math.sin(t*3.2+ph+i*.9)*(.22+.1*hiss);s.rotation.z=Math.cos(t*2.6+ph+i*.8)*.2;});
  sn.hd.rotation.x=-.4-.7*hiss+Math.sin(t*4+ph)*.1;sn.jaw.rotation.x=.15+.75*hiss*(.6+.4*Math.sin(t*20+ph));sn.tg.visible=hiss>.2;sn.tg.scale.z=1+.4*Math.sin(t*30+ph);}}

// ---------- props ----------
// mirror shield: bronze rim + real planar reflection (toggle .mirror.visible); front faces +z
export function makeShield(res=512){const g=new THREE.Group();const br=bronze();
  const back=new THREE.Mesh(new THREE.CylinderGeometry(1.15,1.15,.14,40),br);back.rotation.x=Math.PI/2;back.castShadow=true;g.add(back);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(1.1,.1,10,48),mat(0xe8b830,{m:.8,r:.25,e:0x3a2a00,ei:.3}));rim.position.z=.08;g.add(rim);
  const plain=new THREE.Mesh(new THREE.CircleGeometry(1.02,40),new THREE.MeshStandardMaterial({color:0xf0dca0,metalness:.55,roughness:.25}));plain.position.z=.075;g.add(plain);
  const mirror=new Reflector(new THREE.CircleGeometry(1.02,48),{textureWidth:res,textureHeight:res,color:0xe8dcc0,clipBias:.003});mirror.position.z=.08;g.add(mirror);mirror.visible=false;
  const boss=new THREE.Mesh(new THREE.TorusGeometry(.98,.03,6,48),mat(0xe8b830,{m:.8,r:.3}));boss.position.z=.09;g.add(boss);
  return {g,mirror,plain};}
export function makeSword(){const g=new THREE.Group();box(.14,.2,1.0,mat(0x6a3a1a),0,0,0,g,.04);box(.7,.12,.16,mat(0xe8b830,{m:.7,r:.3}),0,0,.55,g,.03);
  const bl=box(.18,.06,2.2,mat(0xe8eef6,{m:.9,r:.15}),0,0,1.7,g,.02);return g;}
export function makeBag(){const g=new THREE.Group();const bm=mat(0x8a5a32,{r:.9});const b=new THREE.Mesh(new THREE.SphereGeometry(.75,16,12),bm);b.scale.set(1,.95,.9);b.castShadow=true;g.add(b);
  const neck=new THREE.Mesh(new THREE.CylinderGeometry(.22,.38,.5,12),bm);neck.position.y=.78;g.add(neck);const tie=new THREE.Mesh(new THREE.TorusGeometry(.24,.06,6,14),mat(0xe8b830));tie.rotation.x=Math.PI/2;tie.position.y=.72;g.add(tie);
  const gl=new THREE.MeshBasicMaterial({color:new THREE.Color(.6,2.2,.9),toneMapped:false,transparent:true,opacity:0,depthWrite:false});const mouth=new THREE.Mesh(new THREE.CircleGeometry(.24,16),gl);mouth.rotation.x=-Math.PI/2;mouth.position.y=1.04;g.add(mouth);
  const beams=[];const bmM=new THREE.MeshBasicMaterial({color:0x9affb8,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide});
  for(let k=0;k<5;k++){const c=new THREE.Mesh(new THREE.ConeGeometry(.5,3.5,10,1,true),bmM);c.position.y=1.05+1.75;c.rotation.z=(k-2)*.22;c.rotation.x=Math.PI;c.scale.x=.4;g.add(c);beams.push(c);c.visible=false;}
  return {g,setGlow(k){gl.opacity=k;bmM.opacity=.22*k;beams.forEach(b=>b.visible=k>.02);}};}

// stone: swaps materials to grey stone from the ground up to world height h (h=Infinity -> all)
const stoneTex=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#a8a8a0';g.fillRect(0,0,w,h);for(let i=0;i<1400;i++){const v=130+Math.random()*80|0;g.fillStyle=`rgba(${v},${v},${v-6},.35)`;g.fillRect(Math.random()*w,Math.random()*h,3,3);}
  g.strokeStyle='rgba(60,60,60,.35)';g.lineWidth=2;for(let i=0;i<6;i++){g.beginPath();let x=Math.random()*w,y=Math.random()*h;g.moveTo(x,y);for(let k=0;k<4;k++){x+=(Math.random()-.5)*60;y+=Math.random()*40;g.lineTo(x,y);}g.stroke();}});
export const STONE=new THREE.MeshStandardMaterial({color:0xcfcfc8,map:stoneTex,roughness:.95});
export function stonify(root,h=Infinity){root.updateMatrixWorld(true);const wp=new THREE.Vector3();root.traverse(o=>{if(!o.isMesh||o.userData.noStone)return;
  if(o.userData.orig===undefined)o.userData.orig=o.material;o.getWorldPosition(wp);const want=wp.y<h;const om=o.userData.orig;
  if(want){if(!o.userData.st)o.userData.st=om.transparent?Object.assign(om.clone(),{color:new THREE.Color(0x9a9a94),emissive:new THREE.Color(0),roughness:.95,metalness:0}):STONE;o.material=o.userData.st;}else o.material=om;});}
export function makeStatue(o,pose){const c=makeChar({...o,face:o.face||'shock'});pose&&pose(c);stonify(c.g);return c;}
