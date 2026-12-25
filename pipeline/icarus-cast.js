// Icarus cast: Icarus, Daedalus, feather wings
import * as THREE from 'three';
import { shirtTex, hairClumps, mat, box, canvasTex } from './chars2.js';

const meander=(g,y,w,col)=>{g.fillStyle=col;g.fillRect(0,y,w,22);g.fillStyle='rgba(0,0,0,0)';
  g.strokeStyle='#fff8e0';g.lineWidth=3;for(let x=4;x<w;x+=24){g.beginPath();g.moveTo(x,y+18);g.lineTo(x,y+5);g.lineTo(x+14,y+5);g.lineTo(x+14,y+13);g.lineTo(x+8,y+13);g.stroke();}};
const tunic=(base,trim,shade)=>shirtTex(base,(g,w,h)=>{
  g.fillStyle=shade;g.beginPath();g.moveTo(40,0);g.lineTo(128,120);g.lineTo(216,0);g.lineTo(196,0);g.lineTo(128,92);g.lineTo(60,0);g.fill(); // folds
  g.fillStyle='rgba(0,0,0,.07)';for(const x of [70,110,150,190])g.fillRect(x,130,8,110);
  g.fillStyle='#8a5a2a';g.fillRect(0,150,w,26);g.fillStyle='#e8b830';g.fillRect(116,148,24,30); // belt + buckle
  meander(g,0,w,trim);});
const legsTex=(skin,hem,trim)=>shirtTex(skin,(g,w,h)=>{g.fillStyle=hem;g.fillRect(0,0,w,92);meander(g,72,w,trim);
  g.strokeStyle='#7a4a22';g.lineWidth=7;for(const y of [190,214,236]){g.beginPath();g.moveTo(0,y);g.lineTo(w,y-10);g.stroke();}});

export const ICARUS={skin:0xeab48a,face:'grin',scale:.92,armSkin:true,
  shirtTex:tunic('#f6f1e4','#2f6fd0','#e4ddcc'),pantsTex:legsTex('#eab48a','#f6f1e4','#2f6fd0'),shoes:0x8a5a2a,
  hair:(head)=>{const m=mat(0x3a2416,{r:.75});
    hairClumps(head,m,[[-.5,1.15,.38,.75],[-.15,1.25,.45,.75],[.2,1.25,.45,.75],[.52,1.15,.36,.75],[-.6,1.05,0,.8],[.6,1.05,0,.8],[0,1.3,.05,.9],[-.35,1.2,-.4,.85],[.35,1.2,-.4,.85],[0,1.1,-.6,.85],[-.62,.75,-.35,.6],[.62,.75,-.35,.6]],.33);}};

export const DAEDALUS={skin:0xd9a070,face:'smile',scale:1.02,armSkin:true,
  shirtTex:tunic('#3a6ac8','#e8b830','#2f5ab0'),pantsTex:legsTex('#d9a070','#3a6ac8','#e8b830'),shoes:0x6a4020,
  hair:(head)=>{const m=mat(0xd8d8d8,{r:.8});
    hairClumps(head,m,[[-.62,.95,.1,.7],[.62,.95,.1,.7],[-.55,.95,-.35,.75],[.55,.95,-.35,.75],[0,1.0,-.62,.8],[0,1.28,-.1,.75],[-.3,1.22,.2,.6],[.3,1.22,.2,.6]],.34);
    const b=mat(0xe6e6e6,{r:.85});box(1.26,.46,.42,b,0,.12,.5,head,.2);for(const s of [-1,1])box(.24,.7,.9,b,s*.6,.42,.08,head,.1);
    const st=box(.55,.12,.1,b,0,.34,.62,head,.05);  // moustache
    const bm=mat(0x8c8c8c,{r:.7});for(const s of [-1,1]){const br=box(.36,.1,.08,bm,s*.28,.98,.6,head,.03);br.rotation.z=s*-.12;}}};

// feather wing: fan of feather planes; returns {g,L,R,flap(t,amp),drop()}
const featherTex=canvasTex(64,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#fffdf6');gr.addColorStop(.75,'#f4ead2');gr.addColorStop(1,'#c89a5a');
  g.fillStyle=gr;g.beginPath();g.moveTo(32,0);g.quadraticCurveTo(64,40,58,200);g.quadraticCurveTo(32,262,6,200);g.quadraticCurveTo(0,40,32,0);g.fill();
  g.strokeStyle='rgba(150,120,80,.6)';g.lineWidth=3;g.beginPath();g.moveTo(32,6);g.lineTo(32,250);g.stroke();});
export const fMat=new THREE.MeshStandardMaterial({map:featherTex,transparent:true,alphaTest:.4,side:THREE.DoubleSide,roughness:.8,emissive:0x5a4a30,emissiveIntensity:.35});
export function makeFeather(len=1.6,w=.5){const f=new THREE.Mesh(new THREE.PlaneGeometry(w,len),fMat);f.castShadow=true;return f;}
export function makeWings(){
  const g=new THREE.Group(), waxM=mat(0xf0c040,{r:.35});
  const side=(s)=>{const w=new THREE.Group();const feathers=[];
    const bar=box(4.6,.22,.16,waxM,s*2.45,0,0,w,.08);
    const rows=[[11,2.3,1.9,0,.95],[9,1.5,.9,.06,.8],[7,.9,.3,.12,.7]]; // n, len0, len growth, z, width
    rows.forEach(([n,l0,lg,z,fw],row)=>{for(let i=0;i<n;i++){const u=i/(n-1),len=l0+lg*u;
      const f=new THREE.Mesh(new THREE.PlaneGeometry(fw,len),fMat);f.position.y=-len/2+.1;
      const piv=new THREE.Group();piv.position.set(s*(.35+u*4.3*(1-row*.12)),.05-row*.05,z);piv.rotation.z=s*(.08+u*.55);piv.add(f);w.add(piv);feathers.push(piv);}});
    w.userData.feathers=feathers;return w;};
  const L=side(-1),R=side(1);L.position.set(-.6,3.75,-.62);R.position.set(.6,3.75,-.62);g.add(L,R);
  return {g,L,R,waxM,
    flap(t,amp=.45,spd=5,open=1){const a=Math.sin(t*spd)*amp+.12;L.rotation.set(0,.3-.3*open+.15,-a+(1-open)*-1.1);R.rotation.set(0,-.3+.3*open-.15,a+(1-open)*1.1);},
    fly(t,amp=.45,spd=6){const a=.04+(Math.sin(t*spd)+1)/2*amp;L.rotation.set(0,-a,0);R.rotation.set(0,a,0);},
    fold(){this.flap(0,0,0,0);}};
}
