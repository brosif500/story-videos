// Shadow Says cast: Leo, Mia, principal, coach, kids + wall-shadow puppets
import * as THREE from 'three';
import { makeChar, shirtTex, hairClumps, mat, box, canvasTex } from './chars2.js';

export const LEO={skin:0xf0c9a0,face:'worried',scale:.9,sleeve:0x3a8ad8,sleeveLen:'long',
  shirtTex:shirtTex('#3a8ad8',(g,w,h)=>{g.fillStyle='#2f74c0';g.beginPath();g.roundRect(70,150,116,70,16);g.fill();             // hoodie pocket
    g.strokeStyle='#f4f4f4';g.lineWidth=5;g.beginPath();g.moveTo(112,0);g.lineTo(108,70);g.moveTo(144,0);g.lineTo(148,70);g.stroke();
    g.fillStyle='#ffd84a';g.font='bold 40px DejaVu Sans';g.textAlign='center';g.fillText('★',128,120);g.fillStyle='#2f74c0';g.fillRect(0,0,w,16);}),
  pantsTex:shirtTex('#4a4a5a',(g,w,h)=>{g.fillStyle='#3a3a48';g.fillRect(0,0,w,20);}),shoes:0xf4f4f4,
  hair:(head)=>{const m=mat(0x6a3a1e,{r:.65});hairClumps(head,m,[[-.45,1.15,.35,.8],[0,1.25,.4,.85],[.45,1.15,.35,.8],[-.6,1.05,0,.8],[.6,1.05,0,.8],[0,1.3,0,.9],[-.4,1.15,-.4,.85],[.4,1.15,-.4,.85],[0,1.05,-.6,.85],[.2,1.05,.6,.6],[-.25,1.0,.62,.55]],.34);}};
export const MIA={fem:true,skin:0xc98b5e,face:'smile',scale:.88,sleeve:0xffc83a,sleeveLen:'long',
  shirtTex:shirtTex('#ffc83a',(g,w,h)=>{g.fillStyle='#ffffff';g.beginPath();g.moveTo(84,0);g.lineTo(128,60);g.lineTo(172,0);g.fill();g.fillStyle='#f4f4f4';g.fillRect(100,60,56,h-60);
    g.fillStyle='#ff6fa0';g.beginPath();g.arc(128,130,20,0,7);g.fill();g.fillStyle='#e8a820';for(const y of [80,140,200]){g.beginPath();g.arc(86,y,6,0,7);g.fill();}}),
  pantsTex:shirtTex('#6a5ad8',(g,w,h)=>{g.fillStyle='#5a4ac8';g.fillRect(0,0,w,24);}),shoes:0xff6fa0,
  hair:(head)=>{const m=mat(0x1a1210,{r:.55});box(1.38,.42,1.38,m,0,1.17,-.02,head,.2);box(1.4,1.1,.42,m,0,.7,-.55,head,.2);for(const s of [-1,1])box(.28,1.0,1.0,m,s*.66,.7,-.12,head,.14);
    const bang=box(1.0,.3,.28,m,-.15,1.03,.56,head,.14);bang.rotation.z=.2;
    const pt=new THREE.Group();pt.position.set(0,1.2,-.7);head.add(pt);for(let k=0;k<4;k++){const b=new THREE.Mesh(new THREE.SphereGeometry(.34-k*.05,12,10),m);b.position.set(0,-k*.35,-.15-k*.06);pt.add(b);}
    const tie=new THREE.Mesh(new THREE.TorusGeometry(.18,.07,8,16),mat(0xff6fa0));tie.position.set(0,1.2,-.72);head.add(tie);}};
export const PRINCIPAL={skin:0xe0b090,face:'smile',scale:1.05,sleeve:0x3a3a4a,sleeveLen:'long',
  shirtTex:shirtTex('#3a3a4a',(g,w,h)=>{g.fillStyle='#f4f4f4';g.beginPath();g.moveTo(90,0);g.lineTo(128,110);g.lineTo(166,0);g.fill();g.fillStyle='#c8343a';g.beginPath();g.moveTo(120,10);g.lineTo(136,10);g.lineTo(140,100);g.lineTo(128,120);g.lineTo(116,100);g.fill();g.fillStyle='#ffd84a';g.fillRect(170,60,30,8);}),
  pantsTex:shirtTex('#3a3a4a'),shoes:0x1a1a1a,
  hair:(head)=>{const m=mat(0x9a9a9a,{r:.7});hairClumps(head,m,[[-.62,.8,0,.6],[.62,.8,0,.6],[-.55,.8,-.4,.65],[.55,.8,-.4,.65],[0,.85,-.62,.7]],.3);
    const gm=mat(0x111111,{r:.3});for(const s of [-1,1]){box(.42,.3,.06,gm,s*.28,.72,.64,head,.06);}box(.16,.06,.06,gm,0,.76,.64,head,.02);
    const mu=box(.55,.14,.1,mat(0x9a9a9a),0,.38,.62,head,.05);}};
export const COACH={skin:0x8d5a3b,face:'grin',scale:1.05,sleeve:0xd8343a,sleeveLen:'long',
  shirtTex:shirtTex('#d8343a',(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,14);g.fillRect(0,70,w,10);g.font='bold 54px DejaVu Sans';g.textAlign='center';g.fillText('COACH',128,160);}),
  pantsTex:shirtTex('#d8343a',(g,w,h)=>{g.fillStyle='#fff';g.fillRect(20,0,14,h);g.fillRect(w-34,0,14,h);}),shoes:0xf4f4f4,
  hair:(head)=>{const cap=mat(0x2a2a6a,{r:.5});const cr=new THREE.Mesh(new THREE.SphereGeometry(.7,24,12,0,Math.PI*2,0,Math.PI/2),cap);cr.scale.y=.75;cr.position.y=1.12;head.add(cr);box(.95,.08,.75,cap,0,1.14,.85,head,.04);},
  acc:(c)=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.3,10),mat(0xd8d8e0,{m:.7,r:.3}));w.rotation.z=Math.PI/2;w.position.set(.15,3.4,.55);c.torso.add(w);
    const cord=new THREE.Mesh(new THREE.TorusGeometry(.5,.025,6,24,Math.PI),mat(0xffd84a));cord.position.set(0,3.9,.52);cord.rotation.z=Math.PI;c.torso.add(cord);}};
export const KIDS=[
  {skin:0xf2c999,shirtHex:'#2fa060',pantsHex:'#333a48',face:'laugh',scale:.86,hair:(h)=>hairClumps(h,mat(0x2a1a10),[[-.4,1.2,.2],[.4,1.2,.2],[0,1.25,-.2],[-.5,1.1,-.4],[.5,1.1,-.4]],.38)},
  {fem:true,skin:0xf6d2ae,shirtHex:'#a050d8',pantsHex:'#2a2a3a',face:'laugh',scale:.86,hair:(h)=>{const m=mat(0xf2d070);hairClumps(h,m,[[-.45,1.2,.3],[.45,1.2,.3],[0,1.26,.1],[-.66,.6,-.1],[.66,.6,-.1],[0,.5,-.65,1.2]],.4);}},
  {skin:0x8d5a3b,shirtHex:'#f2a33a',pantsHex:'#2a2a2a',face:'grin',scale:.86,hair:(h)=>hairClumps(h,mat(0x111),[[-.35,1.2,.25],[.35,1.2,.25],[0,1.28,0],[-.45,1.15,-.35],[.45,1.15,-.35]],.32)},
  {fem:true,skin:0xe0a878,shirtHex:'#ff5a7a',pantsHex:'#40508a',face:'happy',scale:.86,hair:(h)=>{const m=mat(0x5a3418);hairClumps(h,m,[[-.5,1.15,.2],[.5,1.15,.2],[0,1.3,0,1.2],[-.4,1.2,-.4],[.4,1.2,-.4],[0,1.1,-.6]],.42);}},
];
// wall shadow: same silhouette as the cast, flat and dark
const SH=new THREE.MeshBasicMaterial({color:0x2a2440});
export function makeShadow(cast){const c=makeChar({...cast,acc:null});c.g.traverse(o=>{if(o.isMesh){o.material=SH;o.castShadow=false;o.receiveShadow=false;o.renderOrder=2;}});
  const s=cast.scale||1;c.g.scale.set(s*1.08,s*1.08,s*.03);return c;}
export const heartTex=canvasTex(128,128,(g)=>{g.fillStyle='#ff4a7a';g.beginPath();g.moveTo(64,112);g.bezierCurveTo(4,70,14,14,64,40);g.bezierCurveTo(114,14,124,70,64,112);g.fill();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.ellipse(42,48,10,14,-.5,0,7);g.fill();});
