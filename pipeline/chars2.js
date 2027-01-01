// Classic R6-style blocky characters (bright, simple 2D faces, fluffy mesh hair)
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const gc={};
export function rb(w,h,d,r=.06){const k=[w,h,d,r].join('_');return gc[k]||(gc[k]=new RoundedBoxGeometry(w,h,d,4,Math.min(r,w/2.1,h/2.1,d/2.1)));}
export function canvasTex(w,h,draw,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
export function mat(color,o={}){return new THREE.MeshStandardMaterial({color,roughness:o.r??.55,metalness:o.m??0,...(o.map?{map:o.map}:{}),...(o.e?{emissive:o.e,emissiveIntensity:o.ei??1}:{})});}
export function box(w,h,d,m,x,y,z,p,r=.06){const o=new THREE.Mesh(rb(w,h,d,r),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;p.add(o);return o;}

// ---------- classic faces ----------
const fc={};
export function faceTex(kind,fem=false,extra=''){
  const key=kind+fem+extra; if(fc[key])return fc[key];
  return fc[key]=canvasTex(512,512,(g)=>{
    g.fillStyle='#111';g.strokeStyle='#111';g.lineCap='round';g.lineJoin='round';
    const L=176,Rr=336,EY=220;
    const oval=(x,y,rx,ry)=>{g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();};
    const shine=(x,y,r=9)=>{g.fillStyle='#fff';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='#111';};
    const happyEyes=()=>{g.lineWidth=20;for(const x of [L,Rr]){g.beginPath();g.moveTo(x-34,EY+14);g.lineTo(x,EY-18);g.lineTo(x+34,EY+14);g.stroke();}};
    const dots=(rx=24,ry=34,dy=0)=>{oval(L,EY+dy,rx,ry);oval(Rr,EY+dy,rx,ry);shine(L+8,EY+dy-12);shine(Rr+8,EY+dy-12);};
    const brows=(tilt,y=EY-70,w=12)=>{g.lineWidth=w;g.beginPath();g.moveTo(L-36,y+tilt);g.lineTo(L+30,y-tilt);g.moveTo(Rr+36,y+tilt);g.lineTo(Rr-30,y-tilt);g.stroke();};
    const openMouth=(w=90,h=80,y=320)=>{g.beginPath();g.moveTo(256-w,y);g.quadraticCurveTo(256,y+h*2,256+w,y);g.closePath();g.fill();
      g.save();g.clip();g.fillStyle='#e8505a';g.beginPath();g.ellipse(256,y+h*1.05,w*.6,h*.45,0,0,7);g.fill();g.fillStyle='#fff';g.fillRect(256-w,y-4,w*2,16);g.restore();};
    const smile=(w=70,d=40,y=320,lw=14)=>{g.lineWidth=lw;g.beginPath();g.moveTo(256-w,y);g.quadraticCurveTo(256,y+d*2,256+w,y);g.stroke();};
    const lashes=()=>{if(!fem)return;g.lineWidth=8;for(const [x,s] of [[L,-1],[Rr,1]]){g.beginPath();g.moveTo(x+s*20,EY-26);g.lineTo(x+s*42,EY-44);g.moveTo(x+s*4,EY-34);g.lineTo(x+s*12,EY-56);g.stroke();}};
    const blush=(a=.35)=>{for(const x of [L-30,Rr+30]){const r=g.createRadialGradient(x,300,0,x,300,48);r.addColorStop(0,`rgba(255,110,120,${a})`);r.addColorStop(1,'rgba(255,110,120,0)');g.fillStyle=r;g.fillRect(x-60,240,120,120);}g.fillStyle='#111';};
    switch(kind){
      case 'smile': dots();lashes();smile();break;
      case 'grin': happyEyes();openMouth();break;
      case 'laugh': happyEyes();openMouth(100,95,305);blush();break;
      case 'shock': dots(30,44,-6);lashes();brows(8,EY-88);g.beginPath();g.ellipse(256,350,34,46,0,0,7);g.fill();break;
      case 'angry': brows(-22,EY-60,16);oval(L,EY+8,24,24);oval(Rr,EY+8,24,24);g.lineWidth=14;g.beginPath();g.moveTo(196,360);g.quadraticCurveTo(256,310,316,360);g.stroke();break;
      case 'grumpy': g.lineWidth=16;g.beginPath();g.moveTo(L-34,EY);g.lineTo(L+30,EY+6);g.moveTo(Rr+34,EY);g.lineTo(Rr-30,EY+6);g.stroke();oval(L,EY+22,20,16);oval(Rr,EY+22,20,16);
        brows(-10,EY-46,14);g.lineWidth=14;g.beginPath();g.moveTo(210,345);g.lineTo(302,338);g.stroke();break;
      case 'smug': g.lineWidth=16;g.beginPath();g.moveTo(L-34,EY+4);g.lineTo(L+30,EY+4);g.moveTo(Rr+34,EY+4);g.lineTo(Rr-30,EY+4);g.stroke();oval(L,EY+20,22,16);oval(Rr,EY+20,22,16);
        g.lineWidth=14;g.beginPath();g.moveTo(200,330);g.quadraticCurveTo(270,370,320,312);g.stroke();break;
      case 'love': for(const x of [L,Rr]){g.fillStyle='#e8344a';g.beginPath();g.moveTo(x,EY+36);g.bezierCurveTo(x-60,EY-4,x-30,EY-52,x,EY-18);g.bezierCurveTo(x+30,EY-52,x+60,EY-4,x,EY+36);g.fill();}g.fillStyle='#111';smile(60,40);blush(.5);break;
      case 'sad': dots(22,30,6);lashes();brows(14,EY-58);g.lineWidth=14;g.beginPath();g.moveTo(206,365);g.quadraticCurveTo(256,325,306,365);g.stroke();break;
      case 'worried': dots(22,32);lashes();brows(16,EY-62);g.lineWidth=12;g.beginPath();g.moveTo(206,350);g.bezierCurveTo(230,330,260,370,306,345);g.stroke();break;
      case 'sleep': g.lineWidth=16;for(const x of [L,Rr]){g.beginPath();g.arc(x,EY-10,30,.25,Math.PI-.25);g.stroke();}g.beginPath();g.ellipse(256,345,16,12,0,0,7);g.fill();break;
      case 'cry': g.lineWidth=16;for(const x of [L,Rr]){g.beginPath();g.moveTo(x-30,EY+6);g.lineTo(x,EY-10);g.lineTo(x+30,EY+6);g.stroke();}lashes();
        g.fillStyle='#5ab4ff';for(const x of [L,Rr]){g.beginPath();g.moveTo(x-14,EY+20);g.lineTo(x+14,EY+20);g.lineTo(x+18,EY+200);g.lineTo(x-18,EY+200);g.fill();}g.fillStyle='#111';
        g.beginPath();g.moveTo(196,360);g.quadraticCurveTo(256,300,316,360);g.quadraticCurveTo(256,340,196,360);g.fill();break;
      case 'achoo': g.lineWidth=16;for(const [x,s] of [[L,1],[Rr,-1]]){g.beginPath();g.moveTo(x-30*s,EY-24);g.lineTo(x+24*s,EY);g.lineTo(x-30*s,EY+24);g.stroke();}g.beginPath();g.ellipse(256,345,44,40,0,0,7);g.fill();break;
      case 'happy': dots();lashes();openMouth(80,70,320);break;
      case 'blush': dots(20,28);lashes();smile(46,26,330,12);blush(.6);break;
      case 'brave': brows(-16,EY-64,16);dots(22,28,6);lashes();g.lineWidth=14;g.beginPath();g.moveTo(206,345);g.quadraticCurveTo(256,362,306,345);g.stroke();break;
      case 'smirk': dots(22,30);brows(-6,EY-66,12);g.lineWidth=14;g.beginPath();g.moveTo(200,330);g.quadraticCurveTo(270,370,320,312);g.stroke();break;
    }
    // blink variant: erase the eyes and draw closed lids (only for faces with open round eyes)
    if(extra==='blink'){g.clearRect(L-62,EY-46,Rr-L+124,100);g.lineWidth=14;g.strokeStyle='#111';for(const x of [L,Rr]){g.beginPath();g.moveTo(x-30,EY+2);g.quadraticCurveTo(x,EY+16,x+30,EY+2);g.stroke();}lashes();}
  });
}

// ---------- clothing textures (drawn like Roblox 2D shirts/pants) ----------
export function shirtTex(base,draw){const t=canvasTex(256,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);
  g.fillStyle='rgba(0,0,0,.08)';g.fillRect(0,h-18,w,18);draw&&draw(g,w,h);});t.userData.base=base;return t;}

// fluffy hair from clumps
export function hairClumps(head,m,pts,size=.42){for(const [x,y,z,s=1] of pts){const c=new THREE.Mesh(new THREE.SphereGeometry(size*s,14,10),m);c.position.set(x,y,z);c.scale.y=.85;c.castShadow=true;head.add(c);}}

/* opts: skin, shirt(color), shirtTex, pants, pantsTex, arms(color or null=shirt), shoes, face, fem, hair(fn), acc(fn), scale */
export function makeChar(o){
  const g=new THREE.Group(), body=new THREE.Group(); g.add(body);
  const skinM=mat(o.skin??0xf2c999,{r:.5});
  const sT=o.shirtTex||shirtTex(o.shirtHex||'#c8343a'), pT=o.pantsTex||shirtTex(o.pantsHex||'#2f5aa8');
  const torsoM=mat(new THREE.Color(sT.userData.base).getHex());
  const decal=(tex,w,h)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tex,roughness:.55,polygonOffset:true,polygonOffsetFactor:-1}));m.receiveShadow=true;return m;};
  const armM=o.armSkin?skinM:mat(o.sleeve??o.shirt??0xc8343a);
  const pantsM=mat(new THREE.Color(pT.userData.base).getHex());
  const shoeM=mat(o.shoes??0x222222,{r:.45});
  const leg=(x)=>{const p=new THREE.Group();p.position.set(x,2,0);box(.98,2,1,pantsM,0,-1,0,p,.05);const dl=decal(pT,.96,1.9);dl.position.set(0,-1,.503);
    if(x>0){dl.material=dl.material.clone();dl.material.map=pT.clone();dl.material.map.needsUpdate=true;dl.material.map.offset.x=.5;dl.material.map.repeat.x=.5;}else{dl.material=dl.material.clone();dl.material.map=pT.clone();dl.material.map.needsUpdate=true;dl.material.map.repeat.x=.5;}
    p.add(dl);box(1.04,.32,1.12,shoeM,0,-1.84,.03,p,.06);body.add(p);return p;};
  const ll=leg(-.5), rl=leg(.5);
  const torso=new THREE.Group(); body.add(torso);
  box(2,2,1,torsoM,0,3,0,torso,.06);const td=decal(sT,1.98,1.98);td.position.set(0,3,.503);torso.add(td);
  const arm=(x,sd)=>{const p=new THREE.Group();p.position.set(x,3.85,0);box(.98,2,1,armM,0,-.85,0,p,.06);
    if(!o.armSkin&&o.sleeveLen!=='long'){box(1,.75,1.02,skinM,0,-1.48,0,p,.06);}
    torso.add(p);return p;};
  const la=arm(-1.5,-1), ra=arm(1.5,1);
  const head=new THREE.Group(); head.position.y=4.0; torso.add(head);
  const hm=box(1.22,1.18,1.18,skinM,0,.6,0,head,.3);
  const faceMat=new THREE.MeshStandardMaterial({map:faceTex(o.face||'smile',!!o.fem),transparent:true,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2});
  const face=new THREE.Mesh(new THREE.PlaneGeometry(1.06,1.06),faceMat);face.position.set(0,.58,.595);head.add(face);
  if(o.hair)o.hair(head,o);
  if(o.acc)o.acc({g,body,torso,head,la,ra,ll,rl});
  g.scale.setScalar(o.scale||1);
  return {g,body,torso,head,la,ra,ll,rl,faceMat,setFace:(k,b=false)=>{const t=faceTex(k,!!o.fem,b?'blink':'');if(faceMat.map!==t){faceMat.map=t;faceMat.needsUpdate=true;}}};
}
export function walk(c,t,amp=.6,spd=6){const s=Math.sin(t*spd)*amp;c.la.rotation.x=s;c.ra.rotation.x=-s;c.ll.rotation.x=-s;c.rl.rotation.x=s;}

// ---------- cast ----------
export const NORA={fem:true,skin:0xf6d2ae,face:'smile',scale:.95,
  shirtTex:shirtTex('#ffd84a',(g,w,h)=>{ // yellow tee + pink apron
    g.fillStyle='#ff7aa8';g.beginPath();g.roundRect(48,40,160,206,18);g.fill();g.fillStyle='#ffd84a';g.fillRect(0,0,w,34);
    g.strokeStyle='#ff7aa8';g.lineWidth=12;g.beginPath();g.moveTo(60,44);g.lineTo(40,0);g.moveTo(196,44);g.lineTo(216,0);g.stroke();
    g.fillStyle='#fff';g.beginPath();g.roundRect(84,120,88,72,14);g.fill();
    g.fillStyle='#8a4a2a';g.beginPath();g.arc(128,150,22,Math.PI,0);g.fill();g.fillStyle='#f5e6c8';g.fillRect(108,150,40,24);g.fillStyle='#e8344a';g.beginPath();g.arc(128,124,7,0,7);g.fill();}),
  sleeve:0xffd84a,
  pantsTex:shirtTex('#4a6ee0',(g,w,h)=>{g.fillStyle='#3a5ac8';g.fillRect(0,0,w,40);g.fillStyle='#fff';g.fillRect(0,h-40,w,40);}),
  shoes:0xffffff,
  hair:(head)=>{const m=mat(0xd2542a,{r:.55});
    box(1.38,.42,1.38,m,0,1.17,-.02,head,.2);            // top
    box(1.4,1.55,.42,m,0,.5,-.55,head,.2);               // back, falls to shoulders
    for(const s of [-1,1]){box(.3,1.45,1.0,m,s*.66,.48,-.12,head,.14);} // side curtains
    const bang=box(.95,.34,.3,m,-.2,1.02,.56,head,.15);bang.rotation.z=.28; // side-swept bang
    const b2=box(.6,.28,.28,m,.34,1.08,.55,head,.12);b2.rotation.z=-.15;
    hairClumps(head,m,[[-.68,-.25,-.15,.7],[.68,-.25,-.15,.7],[0,-.2,-.6,.9]],.36);
    const bun=new THREE.Mesh(new THREE.SphereGeometry(.4,18,14),m);bun.position.set(.1,1.5,-.35);head.add(bun);
    const scr=new THREE.Mesh(new THREE.TorusGeometry(.32,.1,8,20),mat(0xff7aa8));scr.position.set(.1,1.3,-.35);scr.rotation.x=Math.PI/2;head.add(scr);}};

export const MAX={skin:0xc98b5e,face:'grumpy',scale:1.02,
  shirtTex:shirtTex('#2b2b33',(g,w,h)=>{g.fillStyle='#5c6270';g.fillRect(0,0,74,h);g.fillRect(182,0,74,h);
    g.fillStyle='#4a4f5c';g.beginPath();g.moveTo(74,0);g.lineTo(110,90);g.lineTo(74,110);g.fill();g.beginPath();g.moveTo(182,0);g.lineTo(146,90);g.lineTo(182,110);g.fill();
    g.strokeStyle='#e8344a';g.lineWidth=6;g.beginPath();g.moveTo(104,0);g.lineTo(140,120);g.moveTo(152,0);g.lineTo(140,120);g.stroke();
    g.fillStyle='#fff';g.fillRect(118,118,46,58);g.fillStyle='#e8344a';g.fillRect(118,118,46,16);g.fillStyle='#fff';g.font='bold 12px DejaVu Sans';g.fillText('STAFF',121,131);g.fillStyle='#222';g.fillRect(130,140,22,22);}),
  sleeve:0x5c6270,
  pantsTex:shirtTex('#2a2f3c'), shoes:0x1a1a1a,
  hair:(head)=>{const m=mat(0x16110e,{r:.7});
    hairClumps(head,m,[[-.4,1.18,.32],[0,1.24,.36],[.4,1.18,.32],[-.5,1.15,-.15],[.5,1.15,-.15],[0,1.2,-.4],[-.3,1.1,-.55],[.3,1.1,-.55]],.34);
    // beard
    const b=mat(0x16110e,{r:.8});box(1.26,.42,.4,b,0,.16,.48,head,.18);for(const s of [-1,1])box(.24,.75,.9,b,s*.58,.42,.1,head,.1);
    // glasses
    const gm=mat(0x111111,{r:.3});for(const s of [-1,1]){const f=box(.42,.32,.06,gm,s*.28,.72,.64,head,.06);
      const l=new THREE.Mesh(new THREE.PlaneGeometry(.32,.22),new THREE.MeshStandardMaterial({color:0xbfe0ff,transparent:true,opacity:.35,roughness:0}));l.position.set(s*.28,.72,.68);head.add(l);}
    box(.16,.06,.06,gm,0,.76,.64,head,.02);
    // headset
    const hs=mat(0x222228,{r:.4});const band=new THREE.Mesh(new THREE.TorusGeometry(.72,.07,8,24,Math.PI),hs);band.position.y=.72;head.add(band);
    for(const s of [-1,1]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.18,18),hs);c.rotation.z=Math.PI/2;c.position.set(s*.68,.62,0);head.add(c);}
    const boom=box(.06,.06,.7,hs,-.62,.3,.34,head,.02);boom.rotation.y=-.5;const mic=new THREE.Mesh(new THREE.SphereGeometry(.08,8,8),mat(0x111));mic.position.set(-.38,.3,.66);head.add(mic);}};

export const THEO={skin:0xf0c9a0,face:'grin',scale:.98,
  shirtTex:shirtTex('#d23a3a',(g,w,h)=>{ // open plaid flannel over white "LATE CLUB" tee
    for(let x=0;x<w;x+=48){g.fillStyle='rgba(20,20,60,.45)';g.fillRect(x,0,16,h);}for(let y=0;y<h;y+=48){g.fillStyle='rgba(20,20,60,.45)';g.fillRect(0,y,w,16);}
    g.fillStyle='#f4f4f4';g.fillRect(78,0,100,h);g.fillStyle='#2f9a5a';g.font='bold 26px DejaVu Sans';g.textAlign='center';g.fillText('LATE',128,92);g.fillText('CLUB',128,122);
    g.strokeStyle='#2f9a5a';g.lineWidth=6;g.beginPath();g.arc(128,170,24,0,7);g.moveTo(128,170);g.lineTo(128,154);g.moveTo(128,170);g.lineTo(140,178);g.stroke();}),
  sleeve:0xc03434,
  pantsTex:shirtTex('#6f92cc',(g,w,h)=>{g.fillStyle='#f0c9a0';g.beginPath();g.ellipse(64,120,24,12,0,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=4;for(let i=0;i<5;i++){g.beginPath();g.moveTo(40,112+i*4);g.lineTo(88,112+i*4);g.stroke();}}),
  shoes:0xffffff,
  hair:(head)=>{const m=mat(0xf0c050,{r:.6});
    hairClumps(head,m,[[-.62,.95,.2,.7],[.62,.95,.2,.7],[-.6,.9,-.3,.8],[.6,.9,-.3,.8],[0,.9,-.6,.8],[-.3,1.0,.5,.6],[.25,1.05,.52,.6]],.36);
    const cap=mat(0x2f9a5a,{r:.5});const cr=new THREE.Mesh(new THREE.SphereGeometry(.7,24,12,0,Math.PI*2,0,Math.PI/2),cap);cr.scale.y=.75;cr.position.y=1.12;head.add(cr);
    box(.95,.08,.75,cap,0,1.14,-.85,head,.04);const bt=new THREE.Mesh(new THREE.SphereGeometry(.09,8,8),cap);bt.position.y=1.66;head.add(bt);},
  acc:(c)=>{const cup=new THREE.Group();cup.position.set(0,-1.95,.45);c.ra.add(cup);
    cup.add(new THREE.Mesh(new THREE.CylinderGeometry(.26,.2,.75,16),mat(0xf6f1e6)));const sl=new THREE.Mesh(new THREE.CylinderGeometry(.27,.23,.32,16),mat(0x8a5a2a));cup.add(sl);
    const lid=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,.09,16),mat(0x222));lid.position.y=.41;cup.add(lid);}};

export const EXTRAS=[
  {skin:0xf2c999,shirtHex:'#2fa0e0',pantsHex:'#333a48',face:'smile',hair:(h)=>hairClumps(h,mat(0x2a1a10),[[-.4,1.2,.2],[.4,1.2,.2],[0,1.25,-.2],[-.5,1.1,-.4],[.5,1.1,-.4]],.38)},
  {skin:0x8d5a3b,shirtHex:'#f2a33a',pantsHex:'#2a2a2a',face:'grin',hair:(h)=>hairClumps(h,mat(0x111),[[-.35,1.2,.25],[.35,1.2,.25],[0,1.28,0],[-.45,1.15,-.35],[.45,1.15,-.35],[0,1.15,-.5]],.32)},
  {fem:true,skin:0xf6d2ae,shirtHex:'#a050d8',pantsHex:'#f2f2f2',face:'smile',hair:(h)=>{const m=mat(0xf2d070);hairClumps(h,m,[[-.45,1.2,.3],[.45,1.2,.3],[0,1.26,.1],[-.66,.6,-.1],[.66,.6,-.1],[0,.5,-.65,1.2],[-.66,.2,-.1],[.66,.2,-.1]],.4);}},
  {skin:0xc98b5e,shirtHex:'#3ac070',pantsHex:'#40508a',face:'smug',hair:(h)=>hairClumps(h,mat(0x3a2414),[[-.4,1.2,.3],[.4,1.2,.3],[0,1.26,.1],[0,1.15,-.45]],.36)},
  {fem:true,skin:0x8d5a3b,shirtHex:'#ff5a7a',pantsHex:'#2a2a3a',face:'blush',hair:(h)=>{const m=mat(0x111);hairClumps(h,m,[[-.5,1.15,.2],[.5,1.15,.2],[0,1.3,0,1.2],[-.4,1.2,-.4],[.4,1.2,-.4],[0,1.1,-.6]],.42);}},
];

export function makeDog(o={}){
  const g=new THREE.Group();const fur=mat(0xe8b25a,{r:.6}),furL=mat(0xf7d595,{r:.6}),dark=mat(0x1a1210,{r:.3});
  box(1.7,1.5,3,fur,0,1.95,0,g,.3);box(1.4,.5,2.2,furL,0,1.25,.1,g,.2);
  const legs=[];for(const [x,z] of [[-.5,1],[.5,1],[-.5,-1],[.5,-1]]){const p=new THREE.Group();p.position.set(x,1.4,z);box(.55,1.35,.55,fur,0,-.68,0,p,.12);box(.6,.24,.7,furL,0,-1.3,.06,p,.08);g.add(p);legs.push(p);}
  const head=new THREE.Group();head.position.set(0,3.0,1.45);g.add(head);
  box(1.4,1.25,1.25,fur,0,.2,0,head,.3);box(.85,.6,.75,furL,0,-.08,.85,head,.2);box(.38,.26,.2,dark,0,.14,1.24,head,.08);
  const tongue=box(.34,.08,.45,mat(0xf06a7a),0,-.38,1.05,head,.04);tongue.rotation.x=.5;
  const ft=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.6),new THREE.MeshStandardMaterial({transparent:true,map:canvasTex(256,128,(c)=>{c.fillStyle='#111';for(const x of [62,194]){c.beginPath();c.ellipse(x,64,22,30,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+7,52,8,0,7);c.fill();c.fillStyle='#111';}})}));
  ft.position.set(0,.45,.63);head.add(ft);
  for(const s of [-1,1]){const ear=box(.34,.95,.6,mat(0xd09440),s*.76,.05,-.05,head,.15);ear.rotation.z=s*.15;}
  const tail=new THREE.Group();tail.position.set(0,2.4,-1.5);g.add(tail);const tl=box(.34,.34,1.2,furL,0,.3,-.5,tail,.15);tl.rotation.x=-.6;
  const bd=mat(0xe8344a);box(1.5,.3,1.35,bd,0,-.36,-.1,head,.1);const tri=new THREE.Mesh(new THREE.ConeGeometry(.45,.7,3),bd);tri.rotation.x=Math.PI;tri.position.set(0,-.7,.5);tri.scale.z=.3;head.add(tri);
  g.scale.setScalar(o.scale||1);
  return {g,head,legs,tail,tongue};
}
