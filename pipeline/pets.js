// Blocky pet cast for "Pet Court": cats (sit / stand), dog with face swaps, goldfish + bowl
import * as THREE from 'three';
import { box, mat, canvasTex, hairClumps } from './chars2.js';

// ---------- animal faces (transparent decal) ----------
const fc={};
export function petFace(kind,eye='#111'){
  const key=kind+eye; if(fc[key])return fc[key];
  return fc[key]=canvasTex(512,512,(g)=>{
    g.lineCap='round';g.lineJoin='round';g.strokeStyle='#111';g.fillStyle='#111';
    const L=170,Rr=342,EY=210;
    const eyes=(rx=58,ry=70,dy=0)=>{for(const x of [L,Rr]){g.fillStyle=eye;g.beginPath();g.ellipse(x,EY+dy,rx,ry,0,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.ellipse(x,EY+dy+4,rx*.55,ry*.7,0,0,7);g.fill();
      g.fillStyle='#fff';g.beginPath();g.arc(x+rx*.35,EY+dy-ry*.4,rx*.3,0,7);g.fill();}g.fillStyle='#111';};
    const happy=()=>{g.lineWidth=20;for(const x of [L,Rr]){g.beginPath();g.moveTo(x-36,EY+16);g.lineTo(x,EY-20);g.lineTo(x+36,EY+16);g.stroke();}};
    const lids=()=>{g.lineWidth=18;for(const x of [L,Rr]){g.beginPath();g.moveTo(x-40,EY);g.lineTo(x+40,EY);g.stroke();}g.fillStyle=eye;for(const x of [L,Rr]){g.beginPath();g.ellipse(x,EY+18,30,18,0,0,Math.PI);g.fill();}g.fillStyle='#111';};
    const brows=(t,y=EY-78)=>{g.lineWidth=16;g.beginPath();g.moveTo(L-40,y+t);g.lineTo(L+36,y-t);g.moveTo(Rr+40,y+t);g.lineTo(Rr-36,y-t);g.stroke();};
    const nose=()=>{g.fillStyle='#ff8fa8';g.beginPath();g.moveTo(232,300);g.lineTo(280,300);g.lineTo(256,326);g.fill();g.fillStyle='#111';};
    const wmouth=(d=1)=>{g.lineWidth=12;g.beginPath();g.moveTo(206,340);g.quadraticCurveTo(231,340+28*d,256,330);g.quadraticCurveTo(281,340+28*d,306,340);g.stroke();};
    const whisk=()=>{g.lineWidth=6;g.strokeStyle='rgba(20,20,20,.8)';for(const s of [-1,1])for(const dy of [-14,10]){g.beginPath();g.moveTo(256+s*90,322+dy*.3);g.lineTo(256+s*215,312+dy*1.6);g.stroke();}g.strokeStyle='#111';};
    const oMouth=(r=34)=>{g.beginPath();g.ellipse(256,370,r*.8,r,0,0,7);g.fill();g.fillStyle='#e8505a';g.beginPath();g.ellipse(256,382,r*.5,r*.45,0,0,7);g.fill();g.fillStyle='#111';};
    const swirl=()=>{g.lineWidth=12;for(const x of [L,Rr]){g.beginPath();for(let a=0;a<12;a+=.2){const r=a*3.6;g.lineTo(x+Math.cos(a)*r,EY+Math.sin(a)*r);}g.stroke();}};
    g.fillStyle='#f7f1e8';for(const x of [214,298]){g.beginPath();g.ellipse(x,340,62,50,0,0,7);g.fill();}g.fillStyle='#111';
    switch(kind){
      case 'smile': eyes();nose();wmouth();whisk();break;
      case 'happy': happy();nose();oMouth(30);whisk();break;
      case 'smug': lids();nose();g.lineWidth=12;g.beginPath();g.moveTo(206,345);g.quadraticCurveTo(270,372,316,320);g.stroke();whisk();break;
      case 'angry': eyes(30,32,10);brows(-24);nose();g.lineWidth=12;g.beginPath();g.moveTo(206,365);g.quadraticCurveTo(256,330,306,365);g.stroke();whisk();break;
      case 'shock': eyes(40,54,-6);brows(10,EY-96);nose();oMouth(40);whisk();break;
      case 'sad': eyes(30,40,8);brows(16,EY-64);nose();g.lineWidth=12;g.beginPath();g.moveTo(216,370);g.quadraticCurveTo(256,340,296,370);g.stroke();whisk();break;
      case 'dizzy': swirl();nose();g.lineWidth=12;g.beginPath();g.moveTo(206,350);g.bezierCurveTo(230,330,270,380,306,345);g.stroke();whisk();break;
      case 'focus': eyes(40,50,0);brows(-12,EY-80);nose();g.lineWidth=12;g.beginPath();g.moveTo(226,350);g.lineTo(286,350);g.stroke();whisk();break;
    }
  });
}
// dog faces: no whiskers, black nose is 3D
const dc={};
export function dogFace(kind){if(dc[kind])return dc[kind];return dc[kind]=canvasTex(256,128,(c)=>{c.fillStyle='#111';c.strokeStyle='#111';c.lineCap='round';
  const E=(x)=>{c.beginPath();c.ellipse(x,64,22,30,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+7,52,8,0,7);c.fill();c.fillStyle='#111';};
  if(kind==='happy'){c.lineWidth=12;for(const x of [62,194]){c.beginPath();c.moveTo(x-22,74);c.lineTo(x,50);c.lineTo(x+22,74);c.stroke();}}
  else if(kind==='dizzy'){c.lineWidth=7;for(const x of [62,194]){c.beginPath();for(let a=0;a<12;a+=.2){const r=a*2.2;c.lineTo(x+Math.cos(a)*r,64+Math.sin(a)*r);}c.stroke();}}
  else if(kind==='sad'){for(const x of [62,194])E(x);c.lineWidth=9;c.beginPath();c.moveTo(36,26);c.lineTo(84,14);c.moveTo(220,26);c.lineTo(172,14);c.stroke();}
  else if(kind==='sleep'){c.lineWidth=10;for(const x of [62,194]){c.beginPath();c.arc(x,52,22,.35,Math.PI-.35);c.stroke();}}
  else if(kind==='soft'){c.lineWidth=10;for(const x of [62,194]){c.beginPath();c.moveTo(x-24,58);c.quadraticCurveTo(x,40,x+24,58);c.stroke();c.beginPath();c.ellipse(x,70,16,16,0,0,Math.PI);c.fill();}}
  else if(kind==='shock'){for(const x of [62,194]){c.beginPath();c.ellipse(x,64,28,38,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+9,50,10,0,7);c.fill();c.fillStyle='#111';}}
  else for(const x of [62,194])E(x);});}

function facePlane(tex,w,h){return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tex,transparent:true,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2}));}
function stripeTex(base,str){return canvasTex(256,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);g.fillStyle=str;for(let i=0;i<5;i++){g.beginPath();g.roundRect(-10,20+i*48,w*.42,16,8);g.fill();g.beginPath();g.roundRect(w*.58,20+i*48,w*.5,16,8);g.fill();}});}

/* cat: o.fur, o.belly, o.stripes, o.eye, o.pose 'sit'|'stand', o.face, o.scale */
export function makeCat(o={}){
  const g=new THREE.Group(),body=new THREE.Group();g.add(body);
  const fm=o.stripes?new THREE.MeshStandardMaterial({map:stripeTex(o.furHex||'#9aa0ab',o.stripes),roughness:.65}):mat(o.fur??0x9aa0ab,{r:.65});
  fm.map&&(fm.map.colorSpace=THREE.SRGBColorSpace);
  const plain=mat(o.fur??0x9aa0ab,{r:.65}),belly=mat(o.belly??0xeeeeee,{r:.65}),pink=mat(0xff9ab0,{r:.6});
  const legs=[];let tail,head;
  if(o.pose==='stand'){
    box(1.5,1.25,2.6,fm,0,1.75,0,body,.3);box(1.2,.4,2.0,belly,0,1.14,.05,body,.15);
    for(const [x,z] of [[-.45,.9],[.45,.9],[-.45,-.9],[.45,-.9]]){const p=new THREE.Group();p.position.set(x,1.3,z);box(.46,1.3,.46,plain,0,-.65,0,p,.12);box(.52,.22,.6,belly,0,-1.22,.06,p,.08);body.add(p);legs.push(p);}
    head=new THREE.Group();head.position.set(0,2.65,1.5);body.add(head);
    tail=new THREE.Group();tail.position.set(0,2.1,-1.3);body.add(tail);
  }else{
    box(1.7,1.2,1.7,fm,0,.7,-.3,body,.35);                // haunches
    const chest=box(1.35,1.55,1.1,fm,0,1.6,.2,body,.3);chest.rotation.x=-.08;
    
    for(const s of [-1,1]){const p=new THREE.Group();p.position.set(s*.38,1.4,.62);box(.42,1.4,.42,plain,0,-.68,0,p,.12);box(.5,.22,.56,belly,0,-1.3,.07,p,.08);body.add(p);legs.push(p);
      box(.55,.3,.9,plain,s*.62,.15,.25,body,.12);}
    head=new THREE.Group();head.position.set(0,2.95,.35);body.add(head);
    tail=new THREE.Group();tail.position.set(.6,.25,-1.05);body.add(tail);
  }
  box(1.55,1.3,1.25,fm,0,.2,0,head,.38);
  for(const s of [-1,1]){const e=new THREE.Mesh(new THREE.ConeGeometry(.36,.7,4),plain);e.position.set(s*.5,1.05,-.05);e.rotation.y=Math.PI/4;e.rotation.z=-s*.18;e.castShadow=true;head.add(e);
    const ei=new THREE.Mesh(new THREE.ConeGeometry(.2,.42,4),pink);ei.position.set(s*.5,.98,.12);ei.rotation.y=Math.PI/4;ei.rotation.z=-s*.18;head.add(ei);}
  const fp=facePlane(petFace(o.face||'smile',o.eye||'#7ad04a'),1.22,1.22);fp.position.set(0,.18,.635);head.add(fp);
  // tail segments
  let prev=tail;for(let i=0;i<5;i++){const sg=new THREE.Group();sg.position.set(0,i?.42:0,0);sg.rotation.x=o.pose==='stand'?(i?-.28:-.9):(i?.0:0);if(o.pose!=='stand'){sg.position.set(0,0,i?.42:0);sg.rotation.y=i?.32:0;}
    box(.3,.3,.48,i===4&&o.tipHex?mat(o.tipHex):plain,0,0,o.pose==='stand'?0:.2,sg,.13);if(o.pose==='stand'){sg.children[0].rotation.x=Math.PI/2;sg.children[0].position.y=.2;}prev.add(sg);prev=sg;}
  if(o.acc)o.acc({g,body,head,legs,tail});
  g.scale.setScalar(o.scale||1);
  return {g,body,head,legs,tail,face:fp,setFace:k=>{const t=petFace(k,o.eye||'#7ad04a');if(fp.material.map!==t){fp.material.map=t;fp.material.needsUpdate=true;}}};
}

// judge accessories: black robe, white jabot, curly wig, gavel in right paw
export function judgeAcc(c){const robe=mat(0x15151c,{r:.6});
  const r=box(1.6,1.4,1.3,robe,0,1.55,.2,c.body,.25);
  box(.45,.45,.12,mat(0xffffff),0,2.0,.86,c.body,.06);
  const wig=mat(0xf4f1ea,{r:.85});hairClumps(c.head,wig,[[-.62,.75,.1,.9],[.62,.75,.1,.9],[-.82,.25,0],[.82,.25,0],[-.82,-.2,-.1],[.82,-.2,-.1],[0,.8,-.4,1.1],[-.4,.85,-.3],[.4,.85,-.3]],.3);
  const gav=new THREE.Group();gav.position.set(0,-1.3,.35);c.legs[1].add(gav);c.gavel=gav;
  const wd=mat(0x7a4420,{r:.4});const hd=new THREE.Mesh(new THREE.CylinderGeometry(.24,.24,.75,16),wd);hd.rotation.z=Math.PI/2;hd.position.set(0,.05,.7);gav.add(hd);
  const hh=box(.12,.12,.8,wd,0,0,.3,gav,.04);}

/* dog (golden, red bandana) with swappable faces */
export function makeDog(o={}){
  const g=new THREE.Group();const fur=mat(o.fur??0xe8b25a,{r:.6}),furL=mat(0xf7d595,{r:.6}),dark=mat(0x1a1210,{r:.3});
  const body=new THREE.Group();g.add(body);
  box(1.7,1.5,3,fur,0,1.95,0,body,.3);box(1.4,.5,2.2,furL,0,1.25,.1,body,.2);
  const legs=[];for(const [x,z] of [[-.5,1],[.5,1],[-.5,-1],[.5,-1]]){const p=new THREE.Group();p.position.set(x,1.4,z);box(.55,1.35,.55,fur,0,-.68,0,p,.12);box(.6,.24,.7,furL,0,-1.3,.06,p,.08);body.add(p);legs.push(p);}
  const head=new THREE.Group();head.position.set(0,3.0,1.45);body.add(head);
  box(1.4,1.25,1.25,fur,0,.2,0,head,.3);box(.85,.6,.75,furL,0,-.08,.85,head,.2);box(.38,.26,.2,dark,0,.14,1.24,head,.08);
  const tongue=box(.34,.08,.45,mat(0xf06a7a),0,-.38,1.05,head,.04);tongue.rotation.x=.5;
  const ft=facePlane(dogFace(o.face||'smile'),1.1,.6);ft.position.set(0,.45,.63);head.add(ft);
  for(const s of [-1,1]){const ear=box(.34,.95,.6,mat(0xd09440),s*.76,.05,-.05,head,.15);ear.rotation.z=s*.15;}
  const tail=new THREE.Group();tail.position.set(0,2.4,-1.5);body.add(tail);const tl=box(.34,.34,1.2,furL,0,.3,-.5,tail,.15);tl.rotation.x=-.6;
  const bd=mat(0xe8344a);box(1.5,.3,1.35,bd,0,-.36,-.1,head,.1);const tri=new THREE.Mesh(new THREE.ConeGeometry(.45,.7,3),bd);tri.rotation.x=Math.PI;tri.position.set(0,-.7,.5);tri.scale.z=.3;head.add(tri);
  g.scale.setScalar(o.scale||1);
  return {g,body,head,legs,tail,tongue,setFace:k=>{const t=dogFace(k);if(ft.material.map!==t){ft.material.map=t;ft.material.needsUpdate=true;}}};
}

/* goldfish: front-facing face, swishing tail */
export function makeFish(o={}){
  const g=new THREE.Group(),body=new THREE.Group();g.add(body);
  const om=mat(o.col??0xff8c1a,{r:.55}),fin=new THREE.MeshStandardMaterial({color:0xffb060,roughness:.4,transparent:true,opacity:.92,side:THREE.DoubleSide});
  box(1.1,1.0,1.5,om,0,0,0,body,.42);box(.8,.35,1.0,mat(0xffc27a,{r:.4}),0,-.42,.05,body,.15);
  const tail=new THREE.Group();tail.position.set(0,0,-.75);body.add(tail);
  for(const s of [-1,1]){const f=box(.08,.65,.8,fin,0,s*.28,-.35,tail,.04);f.rotation.x=s*.55;}
  const dor=box(.08,.45,.7,fin,0,.62,-.1,body,.04);dor.rotation.x=-.3;
  const side=[];for(const s of [-1,1]){const f=box(.06,.3,.45,fin,s*.58,-.18,.15,body,.03);f.rotation.z=s*.6;side.push(f);}
  const fp=facePlane(fishFace(o.face||'smile'),1.0,.92);fp.position.set(0,.02,.755);body.add(fp);
  if(o.crown){const cm=mat(0xffd84a,{m:.6,r:.3});const cr=new THREE.Group();cr.position.set(0,.55,.1);body.add(cr);box(.6,.18,.5,cm,0,0,0,cr,.04);for(const [x,z] of [[-.22,0],[.22,0],[0,.18],[0,-.18]]){const sp=new THREE.Mesh(new THREE.ConeGeometry(.08,.28,4),cm);sp.position.set(x,.2,z);cr.add(sp);}o.crownG=cr;}
  g.scale.setScalar(o.scale||1);
  return {g,body,tail,side,setFace:k=>{const t=fishFace(k);if(fp.material.map!==t){fp.material.map=t;fp.material.needsUpdate=true;}}};
}
const ffc={};
export function fishFace(kind){if(ffc[kind])return ffc[kind];return ffc[kind]=canvasTex(256,256,(g)=>{g.fillStyle='#fff';g.strokeStyle='#111';g.lineCap='round';
  const eye=(x,big=1)=>{g.fillStyle='#fff';g.beginPath();g.arc(x,96,38*big,0,7);g.fill();g.lineWidth=6;g.stroke();g.fillStyle='#111';g.beginPath();g.arc(x+4,100,20*big,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+11,90,7,0,7);g.fill();};
  if(kind==='smug'){eye(78);eye(178);g.fillStyle='#ff7a1a';g.fillRect(30,50,200,40);g.lineWidth=8;g.beginPath();g.moveTo(36,90);g.lineTo(220,90);g.stroke();g.lineWidth=9;g.beginPath();g.moveTo(98,172);g.quadraticCurveTo(140,196,170,160);g.stroke();}
  else if(kind==='angry'){eye(78);eye(178);g.lineWidth=12;g.beginPath();g.moveTo(40,40);g.lineTo(110,70);g.moveTo(216,40);g.lineTo(146,70);g.stroke();g.fillStyle='#111';g.beginPath();g.ellipse(128,180,22,14,0,0,7);g.fill();}
  else if(kind==='happy'){g.lineWidth=12;for(const x of [78,178]){g.beginPath();g.moveTo(x-26,108);g.lineTo(x,80);g.lineTo(x+26,108);g.stroke();}g.fillStyle='#111';g.beginPath();g.ellipse(128,176,26,24,0,0,7);g.fill();}
  else {eye(78);eye(178);g.fillStyle='#111';g.beginPath();g.ellipse(128,180,16,18,0,0,7);g.fill();}});}

/* fish bowl with gravel + castle; o.big for the new tank */
export function makeBowl(o={}){const g=new THREE.Group();const R=o.r||2.2;
  const glass=new THREE.MeshPhysicalMaterial({color:0xdff4ff,roughness:.05,transmission:0,transparent:true,opacity:.07,side:THREE.DoubleSide,depthWrite:false});
  const water=new THREE.MeshStandardMaterial({color:0x7ad8ff,roughness:.1,transparent:true,opacity:.11,depthWrite:false});
  const gl=new THREE.Mesh(new THREE.SphereGeometry(R,40,28,0,Math.PI*2,.5,Math.PI-.5),glass);gl.position.y=R*.92;g.add(gl);
  const wt=new THREE.Mesh(new THREE.SphereGeometry(R*.97,40,28,0,Math.PI*2,.75,Math.PI-.75),water);wt.position.y=R*.92;g.add(wt);
  const top=new THREE.Mesh(new THREE.CircleGeometry(R*.97*Math.sin(.75),40),water);top.rotation.x=-Math.PI/2;top.position.y=R*.92+R*.97*Math.cos(.75);g.add(top);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(R*Math.sin(.5),.06,8,40),glass);rim.rotation.x=Math.PI/2;rim.position.y=R*.92+R*Math.cos(.5);g.add(rim);
  const gr=new THREE.Mesh(new THREE.CylinderGeometry(R*.62,R*.5,.35,32),mat(0x8a6ad8,{r:.9}));gr.position.y=.25;g.add(gr);
  const cs=mat(0xb0a8a0,{r:.7});const c=new THREE.Group();c.position.set(R*.32,.4,-R*.25);g.add(c);box(.6,.7,.6,cs,0,.35,0,c,.04);for(const x of [-.3,.3]){box(.22,1.0,.22,cs,x,.5,.3,c,.03);}box(.2,.3,.06,mat(0x333),0,.2,.31,c,.02);
  g.waterY=R*.92;return g;}
