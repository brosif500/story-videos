// King Midas cast: Midas, his daughter, gold-touch helper
import * as THREE from 'three';
import { shirtTex, hairClumps, mat, box } from './chars2.js';

const trim=(g,y,w,col,h=20)=>{g.fillStyle=col;g.fillRect(0,y,w,h);g.fillStyle='rgba(255,255,255,.55)';for(let x=8;x<w;x+=22){g.beginPath();g.arc(x,y+h/2,3.5,0,7);g.fill();}};
const robe=shirtTex('#6a2fb8',(g,w,h)=>{
  g.fillStyle='#5a24a0';g.beginPath();g.moveTo(30,0);g.lineTo(128,110);g.lineTo(226,0);g.fill();         // V fold
  g.fillStyle='#f4e7c8';g.beginPath();g.moveTo(84,0);g.lineTo(128,64);g.lineTo(172,0);g.fill();           // undershirt
  g.fillStyle='#f2c230';g.fillRect(112,0,32,h);                                                            // gold front band
  g.fillStyle='#e23a4a';for(const y of [40,100,200]){g.beginPath();g.arc(128,y,9,0,7);g.fill();}            // ruby buttons
  g.fillStyle='#f2c230';g.fillRect(0,146,w,26);g.fillStyle='#c8961a';g.fillRect(104,142,48,34);g.fillStyle='#e23a4a';g.fillRect(120,150,16,18);  // belt
  trim(g,0,w,'#f2c230',16);});
const robeLegs=shirtTex('#6a2fb8',(g,w,h)=>{g.fillStyle='#f2c230';g.fillRect(112,0,32,150);trim(g,150,w,'#f2c230',22);
  g.fillStyle='#f0c090';g.fillRect(0,172,w,h-172);g.strokeStyle='#8a5a22';g.lineWidth=8;for(const y of [196,222]){g.beginPath();g.moveTo(0,y);g.lineTo(w,y-8);g.stroke();}});

export const MIDAS={skin:0xf0c090,face:'smile',scale:1.05,sleeve:0x6a2fb8,sleeveLen:'long',
  shirtTex:robe,pantsTex:robeLegs,shoes:0x8a5a22,
  hair:(head)=>{const m=mat(0x7a4a22,{r:.7});
    hairClumps(head,m,[[-.62,.85,.05,.75],[.62,.85,.05,.75],[-.55,.9,-.4,.8],[.55,.9,-.4,.8],[0,.95,-.62,.85],[0,.55,-.62,.8]],.34);
    const b=mat(0x7a4a22,{r:.8});box(1.28,.5,.44,b,0,.1,.5,head,.2);for(const s of [-1,1])box(.26,.8,.9,b,s*.6,.4,.08,head,.1);
    hairClumps(head,b,[[-.35,-.12,.6,.55],[0,-.2,.62,.6],[.35,-.12,.6,.55]],.3);           // curly beard tip
    const mu=box(.62,.13,.1,b,0,.34,.63,head,.05);
    // crown
    const gold=mat(0xf6c62a,{r:.25,m:.6,e:0x5a3a00,ei:.35});
    const band=new THREE.Mesh(new THREE.CylinderGeometry(.8,.8,.34,8,1,true),gold);band.material.side=THREE.DoubleSide;band.position.y=1.32;head.add(band);
    for(let i=0;i<8;i++){const a=i/8*Math.PI*2,sp=new THREE.Mesh(new THREE.ConeGeometry(.12,.34,4),gold);sp.position.set(Math.sin(a)*.8,1.63,Math.cos(a)*.8);head.add(sp);
      const tip=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),gold);tip.position.set(sp.position.x,1.82,sp.position.z);head.add(tip);}
    const gem=new THREE.Mesh(new THREE.OctahedronGeometry(.13),mat(0xe23a4a,{r:.2,e:0x600010,ei:.4}));gem.position.set(0,1.32,.8);gem.scale.z=.5;head.add(gem);},
  acc:(c)=>{const cape=mat(0xc8283a,{r:.6});const cp=box(2.3,3.6,.16,cape,0,2.45,-.62,c.torso,.06);cp.rotation.x=.06;
    const fur=mat(0xfbf6ec,{r:.9});hairClumps(c.torso,fur,[[-1.05,4.02,-.2,.8],[-.55,4.1,-.35,.8],[0,4.1,-.4,.8],[.55,4.1,-.35,.8],[1.05,4.02,-.2,.8]],.3);}};

const dress=shirtTex('#ffffff',(g,w,h)=>{g.fillStyle='#ff8fb8';g.fillRect(0,0,w,26);
  g.fillStyle='#ffd6e6';g.beginPath();g.moveTo(60,26);g.lineTo(128,90);g.lineTo(196,26);g.fill();
  g.fillStyle='#ff6fa0';g.fillRect(0,150,w,22);g.beginPath();g.ellipse(110,161,22,13,0,0,7);g.ellipse(146,161,22,13,0,0,7);g.fill();g.fillStyle='#f2c230';g.beginPath();g.arc(128,161,10,0,7);g.fill();
  g.fillStyle='#ff8fb8';for(const [x,y] of [[70,210],[128,226],[186,210]]){for(let k=0;k<5;k++){const a=k/5*Math.PI*2;g.beginPath();g.arc(x+Math.cos(a)*9,y+Math.sin(a)*9,7,0,7);g.fill();}g.fillStyle='#ffd84a';g.beginPath();g.arc(x,y,6,0,7);g.fill();g.fillStyle='#ff8fb8';}});
const dressLegs=shirtTex('#ffffff',(g,w,h)=>{g.fillStyle='#ff8fb8';for(const [x,y] of [[60,40],[190,60]]){for(let k=0;k<5;k++){const a=k/5*Math.PI*2;g.beginPath();g.arc(x+Math.cos(a)*9,y+Math.sin(a)*9,7,0,7);g.fill();}}
  g.fillStyle='#ff6fa0';g.fillRect(0,96,w,20);g.fillStyle='#f6d2ae';g.fillRect(0,116,w,h-116);});

export const DAUGHTER={fem:true,skin:0xf6d2ae,face:'happy',scale:.7,armSkin:true,
  shirtTex:dress,pantsTex:dressLegs,shoes:0xff6fa0,
  hair:(head)=>{const m=mat(0x5a3418,{r:.6});
    box(1.38,.4,1.38,m,0,1.17,-.02,head,.2);box(1.4,1.2,.42,m,0,.6,-.55,head,.2);for(const s of [-1,1])box(.28,1.1,1.0,m,s*.66,.62,-.12,head,.14);
    const bang=box(1.1,.3,.28,m,0,1.04,.56,head,.14);
    for(const s of [-1,1]){const puff=new THREE.Mesh(new THREE.SphereGeometry(.4,18,14),m);puff.position.set(s*.78,1.15,-.15);head.add(puff);
      const tie=new THREE.Mesh(new THREE.TorusGeometry(.2,.08,8,16),mat(0xff6fa0));tie.position.set(s*.58,1.12,-.15);tie.rotation.y=Math.PI/2;head.add(tie);}
    const fl=mat(0xff8fb8);for(let k=0;k<5;k++){const a=k/5*Math.PI*2;const p=new THREE.Mesh(new THREE.SphereGeometry(.1,8,6),fl);p.position.set(.42+Math.cos(a)*.12,1.25+Math.sin(a)*.12,.6);head.add(p);}
    const ct=new THREE.Mesh(new THREE.SphereGeometry(.08,8,6),mat(0xffd84a));ct.position.set(.42,1.25,.66);head.add(ct);}};

// gold transform: swaps every material in a group to shiny gold (keeps originals for undo); amt 0..1 blends
export const GOLD=new THREE.MeshStandardMaterial({color:0xffcf3a,roughness:.3,metalness:.4,emissive:0x7a5200,emissiveIntensity:.45});
export function goldify(root,on=true){root.traverse(o=>{if(!o.isMesh)return;
  if(on){if(!o.userData.orig){o.userData.orig=o.material;}const om=o.userData.orig;
    o.material=om.transparent?Object.assign(om.clone(),{color:new THREE.Color(0xc89a1a),metalness:.4,roughness:.3,emissive:new THREE.Color(0x5a3c00)}):GOLD;}
  else if(o.userData.orig){o.material=o.userData.orig;}});}
