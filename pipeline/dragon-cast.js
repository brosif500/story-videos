// Pocket Dragon cast: Nora (hoodie), Leo (little brother), Brad (big kid, cap), Jay + blocky dragons, kite, sparks
import * as THREE from 'three';
import { shirtTex, hairClumps, mat, box, canvasTex } from './chars2.js';
import { rnd } from './sets.js';

export const NORA={fem:true,skin:0xf6d2ae,face:'smile',scale:.9,sleeve:0x4ac0a0,sleeveLen:'long',
  shirtTex:shirtTex('#4ac0a0',(g,w,h)=>{ // teal hoodie with kangaroo pocket + strings
    g.fillStyle='#3aa88a';g.beginPath();g.roundRect(56,150,144,80,18);g.fill();g.strokeStyle='#2a8a70';g.lineWidth=5;g.beginPath();g.moveTo(128,150);g.lineTo(128,230);g.stroke();
    g.fillStyle='#ffffff';g.fillRect(108,0,8,70);g.fillRect(140,0,8,60);g.beginPath();g.arc(112,72,7,0,7);g.arc(144,62,7,0,7);g.fill();
    g.fillStyle='#ffe27a';g.beginPath();for(let i=0;i<10;i++){const a=i/10*Math.PI*2-Math.PI/2,r=i%2?9:22;g.lineTo(128+Math.cos(a)*r,105+Math.sin(a)*r);}g.fill();
    g.fillStyle='#3aa88a';g.fillRect(0,0,w,14);}),
  pantsTex:shirtTex('#5a4ab8',(g,w,h)=>{g.fillStyle='#4a3aa0';g.fillRect(0,0,w,18);}),shoes:0xff7aa8,
  hair:(head)=>{const m=mat(0x3a2418,{r:.6});
    box(1.38,.42,1.38,m,0,1.17,-.02,head,.2);box(1.4,1.2,.42,m,0,.62,-.55,head,.2);
    for(const s of [-1,1])box(.28,1.1,.9,m,s*.66,.62,-.12,head,.14);
    const bang=box(1.0,.32,.3,m,.12,1.02,.56,head,.15);bang.rotation.z=-.22;
    // two puffy pigtails with yellow ties
    for(const s of [-1,1]){const p=new THREE.Mesh(new THREE.SphereGeometry(.36,16,12),m);p.position.set(s*.92,.75,-.25);head.add(p);const t=new THREE.Mesh(new THREE.TorusGeometry(.18,.07,6,14),mat(0xffd23a));t.position.set(s*.72,.8,-.22);t.rotation.y=Math.PI/2;head.add(t);}
    // hood bunched on the back
    const hm=mat(0x3aa88a,{r:.8});box(1.3,.6,.5,hm,0,-.12,-.72,head,.22);}};
export const LEO={skin:0xf6d2ae,face:'happy',scale:.66,sleeve:0xffb52a,
  shirtTex:shirtTex('#ffb52a',(g,w,h)=>{g.fillStyle='#ff8a2a';for(let y=30;y<h;y+=56)g.fillRect(0,y,w,22);g.fillStyle='#ffffff';g.beginPath();g.moveTo(100,0);g.lineTo(128,30);g.lineTo(156,0);g.fill();}),
  pantsTex:shirtTex('#3a6ad8'),shoes:0x2a8ae8,
  hair:(head)=>{const m=mat(0x3a2418,{r:.6});hairClumps(head,m,[[-.42,1.18,.32,.8],[0,1.3,.4,.9],[.42,1.18,.32,.8],[-.6,1.05,0,.8],[.6,1.05,0,.8],[0,1.32,-.1,.9],[-.4,1.12,-.42,.85],[.4,1.12,-.42,.85],[0,1.0,-.6,.85],[0,1.45,.1,.5]],.34);}};
export const BRAD={skin:0xf0c9a0,face:'smug',scale:1.1,sleeve:0xe8344a,
  shirtTex:shirtTex('#e8344a',(g,w,h)=>{g.fillStyle='#ffffff';g.font='900 80px Montserrat';g.textAlign='center';g.fillText('#1',128,160);g.fillStyle='#c82a3a';g.fillRect(0,0,w,14);}),
  pantsTex:shirtTex('#2a2a3a'),shoes:0x111111,
  hair:(head)=>{const m=mat(0xe8c060,{r:.6});hairClumps(head,m,[[-.55,1.0,-.1,.8],[.55,1.0,-.1,.8],[0,1.0,-.55,.9],[-.4,.95,-.45,.8],[.4,.95,-.45,.8]],.34);
    // backwards cap
    const cm=mat(0x2a4ad8,{r:.5});const cap=new THREE.Mesh(new THREE.SphereGeometry(.72,20,12,0,Math.PI*2,0,Math.PI/2),cm);cap.scale.set(1,.7,1);cap.position.set(0,1.12,0);head.add(cap);
    box(.9,.08,.6,cm,0,1.14,-.82,head,.04);box(.3,.2,.1,mat(0xffffff),0,1.3,.66,head,.03);}};
export const JAY={skin:0x8d5a3b,face:'grin',scale:.92,sleeve:0x7a4ad8,
  shirtTex:shirtTex('#7a4ad8',(g,w,h)=>{g.fillStyle='#ffd23a';g.beginPath();g.moveTo(150,40);g.lineTo(100,130);g.lineTo(135,130);g.lineTo(110,220);g.lineTo(170,110);g.lineTo(135,110);g.closePath();g.fill();}),
  pantsTex:shirtTex('#2a3a5a'),shoes:0xffffff,
  hair:(h)=>hairClumps(h,mat(0x111111),[[-.35,1.2,.25],[.35,1.2,.25],[0,1.28,0],[-.45,1.15,-.35],[.45,1.15,-.35],[0,1.15,-.5]],.32)};
export const KIDS=[
  {fem:true,skin:0xc98b5e,shirtHex:'#ff5a8a',pantsHex:'#2a2a3a',face:'smile',scale:.88,hair:(h)=>{const m=mat(0x111);hairClumps(h,m,[[-.5,1.15,.2],[.5,1.15,.2],[0,1.3,0,1.2],[-.4,1.2,-.4],[.4,1.2,-.4],[0,1.1,-.6]],.42);}},
  {skin:0xf2c999,shirtHex:'#2fa0e0',pantsHex:'#333a48',face:'grin',scale:.9,hair:(h)=>hairClumps(h,mat(0x7a4a20),[[-.4,1.2,.2],[.4,1.2,.2],[0,1.25,-.2],[-.5,1.1,-.4],[.5,1.1,-.4]],.38)},
  {fem:true,skin:0xf6d2ae,shirtHex:'#ffd23a',pantsHex:'#4a6ee0',face:'happy',scale:.86,hair:(h)=>{const m=mat(0xf2d070);hairClumps(h,m,[[-.45,1.2,.3],[.45,1.2,.3],[0,1.26,.1],[-.66,.6,-.1],[.66,.6,-.1],[0,.5,-.65,1.2]],.4);}},
];

// ---------- blocky dragon (front = +z). scale 1 ~ 3.6 long, 3.2 tall ----------
const spadeShape=()=>{const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(.35,.3);s.lineTo(0,.75);s.lineTo(-.35,.3);s.closePath();return s;};
function wingGeo(){const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(2.2,.9);s.lineTo(2.6,.2);s.quadraticCurveTo(2.0,-.15,1.8,-.55);s.quadraticCurveTo(1.3,-.35,1.1,-.75);s.quadraticCurveTo(.6,-.45,.3,-.7);s.closePath();return new THREE.ShapeGeometry(s);}
export function dragon({col=0x4ad08a,belly=0xfff0a0,wingC=null,horn=0xfff4dc,scale=1}={}){
  const g=new THREE.Group(),body=new THREE.Group();g.add(body);const M=mat(col,{r:.5}),B=mat(belly,{r:.6}),H=mat(horn,{r:.4});
  const dark=new THREE.Color(col).multiplyScalar(.7).getHex();const D=mat(dark,{r:.55});
  box(1.7,1.4,2.3,M,0,1.45,0,body,.4);box(1.2,1.0,.2,B,0,1.35,1.12,body,.12);box(1.3,.2,1.8,B,0,.78,.1,body,.08);
  for(let i=0;i<4;i++){const sp=new THREE.Mesh(new THREE.ConeGeometry(.18,.42,4),D);sp.position.set(0,2.22,.75-i*.55);body.add(sp);}
  const legs=[];for(const [x,z] of [[-.58,.7],[.58,.7],[-.58,-.7],[.58,-.7]]){const p=new THREE.Group();p.position.set(x,1.0,z);body.add(p);box(.52,1.0,.6,M,0,-.5,0,p,.15);for(const c of [-.15,0,.15]){const cl=new THREE.Mesh(new THREE.ConeGeometry(.07,.2,4),H);cl.rotation.x=Math.PI/2;cl.position.set(c,-.92,.35);p.add(cl);}legs.push(p);}
  // neck + head
  const neck=new THREE.Group();neck.position.set(0,1.95,.85);body.add(neck);box(.8,1.1,.8,M,0,.45,.1,neck,.25);box(.55,.8,.12,B,0,.4,.5,neck,.08);
  const head=new THREE.Group();head.position.set(0,1.1,.25);neck.add(head);
  box(1.25,1.05,1.15,M,0,.2,0,head,.35);const jaw=new THREE.Group();jaw.position.set(0,-.15,.45);head.add(jaw);box(.9,.5,.8,M,0,.12,.35,head,.2);box(.85,.2,.75,B,0,-.1,.0,jaw,.08);jaw.children[0].position.z=.05;
  for(const s of [-1,1]){const n=new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),mat(0x222222));n.position.set(s*.18,.3,.78);head.add(n);}
  const eyes=[];for(const s of [-1,1]){const e=new THREE.Group();e.position.set(s*.34,.42,.5);head.add(e);const w=new THREE.Mesh(new THREE.SphereGeometry(.23,16,12),mat(0xffffff,{r:.3}));w.scale.z=.6;e.add(w);
    const pu=new THREE.Mesh(new THREE.SphereGeometry(.14,12,10),mat(0x111111,{r:.2}));pu.position.set(s*-.02,-.02,.1);pu.scale.z=.5;e.add(pu);const sh=new THREE.Mesh(new THREE.SphereGeometry(.045,8,6),new THREE.MeshBasicMaterial({color:0xffffff}));sh.position.set(.05,.06,.19);e.add(sh);
    const lid=new THREE.Mesh(new THREE.SphereGeometry(.25,16,8,0,Math.PI*2,0,Math.PI/2),M);lid.scale.z=.64;e.add(lid);e.userData={pu,lid};eyes.push(e);}
  const brows=[];for(const s of [-1,1]){const b=box(.32,.08,.1,D,s*.34,.72,.5,head,.03);brows.push(b);}
  for(const s of [-1,1]){const h=new THREE.Mesh(new THREE.ConeGeometry(.12,.6,6),H);h.position.set(s*.35,.85,-.35);h.rotation.set(-.9,0,s*-.25);head.add(h);const ea=box(.12,.35,.25,D,s*.66,.45,-.2,head,.04);ea.rotation.z=s*-.5;}
  // wings
  const wm=new THREE.MeshStandardMaterial({color:wingC??new THREE.Color(col).offsetHSL(0,0,.12).getHex(),roughness:.6,side:THREE.DoubleSide});const wg=wingGeo();const wings=[];
  for(const s of [-1,1]){const p=new THREE.Group();p.position.set(s*.75,2.05,.35);body.add(p);const m=new THREE.Mesh(wg,wm);m.rotation.x=-Math.PI/2;m.rotation.z=0;m.scale.set(s,1,1);m.castShadow=true;p.add(m);const bone=box(2.3,.12,.12,D,s*1.1,.02,-.45,p,.04);bone.rotation.y=s*.38;wings.push(p);}
  // tail: 5 segments
  const tail=[];let par=body,pos=[0,1.35,-1.1];for(let i=0;i<5;i++){const t=new THREE.Group();t.position.set(...pos);par.add(t);const sz=.6-i*.09;box(sz,sz,.8,M,0,0,-.35,t,.15);tail.push(t);par=t;pos=[0,0,-.7];}
  const spd=new THREE.Mesh(new THREE.ExtrudeGeometry(spadeShape(),{depth:.08,bevelEnabled:false}),D);spd.rotation.x=-Math.PI/2;spd.position.set(0,0,-.75);par.add(spd);
  g.scale.setScalar(scale);g.traverse(o=>{if(o.isMesh){o.castShadow=true;}});
  const d={g,body,neck,head,jaw,eyes,brows,wings,tail,legs,
    reset(){body.position.set(0,0,0);body.rotation.set(0,0,0);neck.rotation.set(0,0,0);head.rotation.set(0,0,0);jaw.rotation.set(0,0,0);legs.forEach(l=>l.rotation.set(0,0,0));tail.forEach(t=>t.rotation.set(0,0,0));wings.forEach(w=>w.rotation.set(0,0,0));d.mood('happy');d.blink(0);},
    flap(t,a=.6,sp=9,open=1){wings.forEach((w,i)=>{const s=i?1:-1;w.rotation.z=s*(Math.sin(t*sp)*a+(1-open)*-1.1);w.rotation.y=s*(1-open)*.9;});},
    fold(){wings.forEach((w,i)=>{const s=i?1:-1;w.rotation.set(0,s*.9,s*-.9);});},
    sway(t,a=.25){tail.forEach((s,i)=>{s.rotation.y=Math.sin(t*3-i*.7)*a;s.rotation.x=.08;});},
    walk(t,sp=7,a=.5){legs.forEach((l,i)=>{l.rotation.x=Math.sin(t*sp+(i%3?Math.PI:0))*a;});body.position.y=Math.abs(Math.cos(t*sp))*.08;},
    blink(k){eyes.forEach(e=>{e.userData.lid.rotation.x=-1.55+k*3.05;});}, // k 0 open ..1 closed
    mood(m){const sc={happy:1,scared:.6,brave:1,shock:.55,sleepy:1}[m]||1;eyes.forEach((e,i)=>{e.userData.pu.scale.set(sc,sc,.5);const s=i?1:-1;
      const b=brows[i];b.rotation.z=m==='brave'?s*.35:m==='scared'?-s*.3:0;b.position.y=m==='scared'||m==='shock'?.8:.72;});
      jaw.rotation.x=m==='shock'?.45:m==='happy'?.18:0;}};
  d.reset();return d;}
// deterministic blink: returns 0..1 lid closure given time and phase
export function blinkK(t,ph=0,per=3.3){const x=(t+ph*1.7)%per;return x<.14?Math.sin(x/.14*Math.PI):0;}

// ---------- kite ----------
export function kite(p){const g=new THREE.Group();p.add(g);
  const tex=canvasTex(256,256,(c,w,h)=>{const cs=['#ff4a6a','#ffd23a','#3ac0ff','#7ae05a'];const pts=[[128,0],[256,100],[128,256],[0,100]];for(let i=0;i<4;i++){c.fillStyle=cs[i];c.beginPath();c.moveTo(128,100);c.lineTo(...pts[i]);c.lineTo(...pts[(i+1)%4]);c.closePath();c.fill();}
    c.strokeStyle='#fff';c.lineWidth=6;c.beginPath();c.moveTo(128,0);c.lineTo(128,256);c.moveTo(0,100);c.lineTo(256,100);c.stroke();});
  const sh=new THREE.Shape();sh.moveTo(0,1);sh.lineTo(.8,.22);sh.lineTo(0,-1.2);sh.lineTo(-.8,.22);sh.closePath();const geo=new THREE.ShapeGeometry(sh);
  const uv=geo.attributes.uv,pos=geo.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(pos.getX(i)+.8)/1.6,1-(1-pos.getY(i))/2.2);
  const k=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:tex,side:THREE.DoubleSide,roughness:.6}));k.castShadow=true;g.add(k);
  const bows=[];for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.ConeGeometry(.12,.3,4),mat(['#ff4a6a','#ffd23a','#3ac0ff','#7ae05a'].map(x=>new THREE.Color(x).getHex())[i]));b.rotation.z=Math.PI/2;g.add(b);bows.push(b);}
  const tm=new THREE.LineBasicMaterial({color:0x333344});const tl=new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({length:9},()=>new THREE.Vector3())),tm);g.add(tl);
  return {g,k,update(t){const P=tl.geometry.attributes.position;for(let i=0;i<9;i++){P.setXYZ(i,Math.sin(t*4-i*.6)*.18*i/8,-1.2-i*.28,0);}P.needsUpdate=true;bows.forEach((b,i)=>{const j=2+i*2;b.position.set(P.getX(j),P.getY(j),0);});g.rotation.z=Math.sin(t*1.7)*.12;}};}
// a string line between two world points (updated per frame)
export function stringLine(p){const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]),new THREE.LineBasicMaterial({color:0xffffff}));p.add(l);l.frustumCulled=false;
  return {l,set(a,b){const P=l.geometry.attributes.position;P.setXYZ(0,a.x,a.y,a.z);P.setXYZ(1,b.x,b.y,b.z);P.needsUpdate=true;}};}

// ---------- sneeze sparks / smoke puffs (normal blending, small) ----------
const sparkTex=canvasTex(64,64,(g)=>{g.fillStyle='rgba(255,170,40,1)';g.beginPath();for(let i=0;i<8;i++){const a=i/8*Math.PI*2,r=i%2?8:28;g.lineTo(32+Math.cos(a)*r,32+Math.sin(a)*r);}g.closePath();g.fill();g.fillStyle='#fff6c0';g.beginPath();g.arc(32,32,7,0,7);g.fill();});
const puffTex=canvasTex(64,64,(g)=>{const r=g.createRadialGradient(32,32,2,32,32,30);r.addColorStop(0,'rgba(235,235,240,.9)');r.addColorStop(1,'rgba(235,235,240,0)');g.fillStyle=r;g.fillRect(0,0,64,64);});
export function burst(p,n=16,{tex='spark',size=.12,speed=1.2,life=.8,up=.3}={}){const m=new THREE.SpriteMaterial({map:tex==='spark'?sparkTex:puffTex,transparent:true,depthWrite:false});const sp=[];
  for(let i=0;i<n;i++){const s=new THREE.Sprite(m.clone());const a=rnd()*6.28,e=(rnd()-.3)*1.2;s.userData={d:[Math.cos(a)*Math.cos(e),Math.sin(e)+up,Math.sin(a)*Math.cos(e)],v:.6+rnd()*.6,r:rnd()};p.add(s);sp.push(s);}
  return {update(x,y,z,dt,dir=[0,0,1]){for(const s of sp){const u=s.userData;const k=dt/life;s.visible=dt>=0&&k<1;if(!s.visible)continue;const d=speed*u.v*(1-Math.exp(-dt*4))/4*4;
    s.position.set(x+(u.d[0]*.6+dir[0])*d,y+(u.d[1]*.6+dir[1])*d,z+(u.d[2]*.6+dir[2])*d);s.scale.setScalar(size*(tex==='spark'?(1-k*.6):(1+k*2.5)));s.material.opacity=1-k;s.material.rotation=u.r*6+dt*3;}}};}
