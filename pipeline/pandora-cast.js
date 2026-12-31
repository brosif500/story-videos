// Pandora cast: Pandora, the box, the evils, Hope
import * as THREE from 'three';
import { shirtTex, hairClumps, mat, box, canvasTex } from './chars2.js';

const wave=(g,y,w,col)=>{g.strokeStyle=col;g.lineWidth=5;g.beginPath();for(let x=0;x<=w;x+=4)g.lineTo(x,y+Math.sin(x/12)*5);g.stroke();};
const chiton=shirtTex('#f4fbfa',(g,w,h)=>{
  g.fillStyle='#e2f0ee';for(const x of [60,100,150,190])g.fillRect(x,40,10,h-40);                 // folds
  g.fillStyle='#2fb0a8';g.beginPath();g.moveTo(0,0);g.lineTo(110,0);g.lineTo(256,170);g.lineTo(256,206);g.closePath();g.fill(); // teal sash
  wave(g,10,w,'#e8b830');g.fillStyle='#e8b830';g.fillRect(0,150,w,18);g.fillStyle='#2fb0a8';g.beginPath();g.arc(128,159,12,0,7);g.fill();
  g.fillStyle='#e8b830';g.beginPath();g.arc(128,159,6,0,7);g.fill();});
const skirt=shirtTex('#f4fbfa',(g,w,h)=>{g.fillStyle='#e2f0ee';for(const x of [40,90,150,200])g.fillRect(x,0,10,h-60);
  g.fillStyle='#2fb0a8';g.fillRect(0,170,w,26);wave(g,183,w,'#e8b830');g.fillStyle='#e6b48a';g.fillRect(0,196,w,h-196);
  g.strokeStyle='#8a5a2a';g.lineWidth=6;for(const y of [214,236]){g.beginPath();g.moveTo(0,y);g.lineTo(w,y-8);g.stroke();}});

export const PANDORA={fem:true,skin:0xe6b48a,face:'smile',scale:.95,armSkin:true,shirtTex:chiton,pantsTex:skirt,shoes:0x8a5a2a,
  hair:(head)=>{const m=mat(0x2a1810,{r:.6});
    box(1.38,.42,1.38,m,0,1.17,-.02,head,.2);box(1.42,2.1,.44,m,0,.15,-.56,head,.2);
    for(const s of [-1,1]){box(.3,1.9,1.0,m,s*.66,.2,-.12,head,.14);hairClumps(head,m,[[s*.7,-.75,-.2,.7],[s*.55,-.95,-.45,.7]],.32);}
    hairClumps(head,m,[[0,-.95,-.6,.85],[-.3,-.9,-.65,.7],[.3,-.9,-.65,.7]],.34);
    const bang=box(1.1,.32,.28,m,0,1.03,.56,head,.14);
    const gold=mat(0xf2c232,{r:.3,m:.5,e:0x5a3a00,ei:.3});const band=new THREE.Mesh(new THREE.TorusGeometry(.74,.06,8,32),gold);band.rotation.x=Math.PI/2;band.position.y=1.08;band.scale.set(1,1.02,1);head.add(band);
    for(let k=0;k<7;k++){const a=(k-3)*.32;const lf=new THREE.Mesh(new THREE.SphereGeometry(.09,8,6),gold);lf.scale.set(1,.5,1.6);lf.position.set(Math.sin(a)*.76,1.12,Math.cos(a)*.76);lf.lookAt(0,1.12,0);head.add(lf);}
    for(const s of [-1,1]){const ear=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),gold);ear.position.set(s*.63,.35,.1);head.add(ear);}}};

// ornate box: returns {g,lid,glow,light,setGlow(c,i)}
export function makeBox(){const g=new THREE.Group();
  const wood=new THREE.MeshStandardMaterial({roughness:.55,map:canvasTex(256,256,(c,w,h)=>{c.fillStyle='#6a2f8a';c.fillRect(0,0,w,h);c.strokeStyle='#e8b830';c.lineWidth=10;c.strokeRect(14,14,w-28,h-28);
    c.lineWidth=4;c.strokeRect(34,34,w-68,h-68);c.fillStyle='#e8b830';for(const [x,y] of [[34,34],[w-34,34],[34,h-34],[w-34,h-34]]){c.beginPath();c.arc(x,y,10,0,7);c.fill();}
    c.save();c.translate(128,128);for(let k=0;k<8;k++){c.rotate(Math.PI/4);c.beginPath();c.ellipse(0,26,10,22,0,0,7);c.fill();}c.restore();c.fillStyle='#2fb0a8';c.beginPath();c.arc(128,128,16,0,7);c.fill();})});
  const gold=mat(0xf2c232,{r:.3,m:.5,e:0x5a3a00,ei:.3});
  box(1.6,1.0,1.1,wood,0,.5,0,g,.06);for(const x of [-.8,.8])for(const z of [-.55,.55])box(.14,1.04,.14,gold,x,.52,z,g,.03);
  const feet=[[-.7,-.45],[.7,-.45],[-.7,.45],[.7,.45]];for(const [x,z] of feet){const f=new THREE.Mesh(new THREE.SphereGeometry(.1,8,6),gold);f.position.set(x,-.02,z);g.add(f);}
  const inner=new THREE.Mesh(new THREE.PlaneGeometry(1.45,.95),new THREE.MeshBasicMaterial({color:0x1a0a24}));inner.rotation.x=-Math.PI/2;inner.position.y=.98;g.add(inner);
  const lid=new THREE.Group();lid.position.set(0,1.0,-.55);g.add(lid);
  box(1.68,.24,1.18,wood,0,.12,.55,lid,.06);const dome=new THREE.Mesh(new THREE.CylinderGeometry(.56,.56,1.66,20,1,false,0,Math.PI),wood);dome.rotation.z=Math.PI/2;dome.rotation.y=Math.PI/2;dome.scale.set(1,1,.5);dome.position.set(0,.24,.55);dome.rotation.set(0,0,Math.PI/2);lid.add(dome);
  const knob=new THREE.Mesh(new THREE.SphereGeometry(.13,12,10),gold);knob.position.set(0,.55,.55);lid.add(knob);
  // ribbon
  const rib=mat(0xe8b830,{r:.35,m:.3,e:0x3a2400,ei:.3});const ribbon=new THREE.Group();g.add(ribbon);
  box(1.66,.08,.16,rib,0,1.27,0,ribbon,.02);box(.16,.08,1.18,rib,0,1.27,0,ribbon,.02);box(1.64,1.0,.17,rib,0,.6,0,ribbon,.01);box(.17,1.0,1.14,rib,0,.6,0,ribbon,.01);
  for(const s of [-1,1]){const loop=new THREE.Mesh(new THREE.TorusGeometry(.2,.06,8,16),rib);loop.position.set(s*.2,1.42,0);loop.scale.set(1,.7,1);loop.rotation.z=s*.4;ribbon.add(loop);}
  const glowS=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(128,128,(c)=>{const r=c.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.4,'rgba(255,255,255,.35)');r.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=r;c.fillRect(0,0,128,128);}),transparent:true,depthWrite:false,opacity:0}));
  glowS.position.y=1.3;glowS.scale.set(2.6,2.2,1);g.add(glowS);
  const light=new THREE.PointLight(0xb070ff,0,8,1.6);light.position.y=1.6;g.add(light);
  return {g,lid,ribbon,glowS,light,setGlow(col,i){glowS.material.color.setHex(col);glowS.material.opacity=Math.min(.85,i*.6);light.color.setHex(col);light.intensity=i*6;}};}

// an evil spirit: smoky blob with a face + tail
export function makeEvil(col,kind){const g=new THREE.Group();const m=new THREE.MeshStandardMaterial({color:col,roughness:.6,emissive:col,emissiveIntensity:.25});
  const b=new THREE.Mesh(new THREE.SphereGeometry(.55,16,12),m);b.scale.set(1,.9,.9);b.castShadow=true;g.add(b);
  for(let k=0;k<5;k++){const t=new THREE.Mesh(new THREE.SphereGeometry(.4-k*.07,10,8),m);t.position.set(0,-.1+k*.05,-.5-k*.38);g.add(t);}
  for(const s of [-1,1]){const h=new THREE.Mesh(new THREE.ConeGeometry(.12,.35,8),m);h.position.set(s*.3,.5,.05);h.rotation.z=-s*.4;g.add(h);}
  const face=new THREE.Mesh(new THREE.PlaneGeometry(.8,.6),new THREE.MeshBasicMaterial({transparent:true,map:canvasTex(256,192,(c)=>{
    c.fillStyle='#fff6a0';const eye=(x,y,tilt)=>{c.save();c.translate(x,y);c.rotate(tilt);c.beginPath();c.ellipse(0,0,30,20,0,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.arc(0,4,10,0,7);c.fill();c.restore();c.fillStyle='#fff6a0';};
    if(kind==='sick'){eye(80,80,0);eye(176,80,0);c.strokeStyle='#fff6a0';c.lineWidth=8;c.beginPath();for(let x=88;x<=168;x+=4)c.lineTo(x,150+Math.sin(x/6)*6);c.stroke();}
    else if(kind==='anger'){eye(80,84,.35);eye(176,84,-.35);c.fillStyle='#fff6a0';c.beginPath();c.moveTo(90,160);c.lineTo(166,160);c.lineTo(128,135);c.fill();}
    else if(kind==='jealous'){eye(80,84,0);eye(176,84,0);c.fillStyle='#111';c.fillRect(48,64,64,14);c.fillRect(144,64,64,14);c.strokeStyle='#fff6a0';c.lineWidth=8;c.beginPath();c.moveTo(90,150);c.quadraticCurveTo(140,170,170,140);c.stroke();}
    else {eye(80,80,0);eye(176,80,0);c.fillStyle='#fff6a0';c.beginPath();c.ellipse(128,150,22,28,0,0,7);c.fill();}})}));
  face.position.set(0,.05,.5);g.add(face);
  return {g,body:b,fly(t,ph=0){g.children.forEach((c,k)=>{if(k>0&&k<6)c.position.x=Math.sin(t*6+ph+k*.8)*.12*k;});b.scale.y=.9+Math.sin(t*8+ph)*.06;}};}

// Hope: little glowing light with wings
export function makeHope(){const g=new THREE.Group();const core=new THREE.Mesh(new THREE.SphereGeometry(.22,16,12),new THREE.MeshStandardMaterial({color:0xfff3c0,emissive:0xffd860,emissiveIntensity:1.6}));g.add(core);
  const wm=new THREE.MeshStandardMaterial({color:0xfff8e0,emissive:0xffe8a0,emissiveIntensity:.9,transparent:true,opacity:.85,side:THREE.DoubleSide});
  const wl=new THREE.Group(),wr=new THREE.Group();for(const [w,s] of [[wl,-1],[wr,1]]){const a=new THREE.Mesh(new THREE.CircleGeometry(.36,16),wm);a.scale.set(1,.7,1);a.position.set(s*.38,.1,0);w.add(a);const b=new THREE.Mesh(new THREE.CircleGeometry(.24,16),wm);b.position.set(s*.3,-.22,0);w.add(b);g.add(w);}
  const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(128,128,(c)=>{const r=c.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,240,180,.8)');r.addColorStop(.5,'rgba(255,220,120,.25)');r.addColorStop(1,'rgba(255,220,120,0)');c.fillStyle=r;c.fillRect(0,0,128,128);}),transparent:true,depthWrite:false}));halo.scale.setScalar(1.8);g.add(halo);
  const light=new THREE.PointLight(0xffd880,5,9,1.6);g.add(light);
  return {g,light,flap(t){const a=Math.sin(t*22)*.7;wl.rotation.y=a;wr.rotation.y=-a;}};}
