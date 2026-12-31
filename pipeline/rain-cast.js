// Rain Check cast: Sam, Mom, Dad, neighbours + personal weather FX (cloud, rain streaks, splashes, lightning)
import * as THREE from 'three';
import { shirtTex, hairClumps, mat, box, canvasTex } from './chars2.js';
import { rnd } from './sets.js';

export const SAM={skin:0xf2c999,face:'smug',scale:.86,sleeve:0xff8a2a,sleeveLen:'long',
  shirtTex:shirtTex('#ff8a2a',(g,w,h)=>{g.fillStyle='#e8701a';g.beginPath();g.roundRect(70,150,116,70,16);g.fill();g.fillStyle='#e8701a';g.fillRect(0,0,w,16);
    g.fillStyle='#ffffff';g.font='bold 64px DejaVu Sans';g.textAlign='center';g.fillText('☀',128,124);g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.moveTo(112,0);g.lineTo(108,60);g.moveTo(144,0);g.lineTo(148,60);g.stroke();}),
  pantsTex:shirtTex('#3a5a9a',(g,w,h)=>{g.fillStyle='#2f4a82';g.fillRect(0,0,w,20);}),shoes:0x2fb8ff,
  hair:(head)=>{const m=mat(0xc8642a,{r:.65});hairClumps(head,m,[[-.45,1.15,.35,.8],[0,1.28,.45,.9],[.45,1.15,.35,.8],[-.6,1.05,0,.8],[.6,1.05,0,.8],[0,1.32,0,.9],[-.4,1.15,-.4,.85],[.4,1.15,-.4,.85],[0,1.05,-.6,.85],[.3,1.25,.62,.5]],.34);}};
export const MOM={fem:true,skin:0xf0c49a,face:'smile',scale:1.0,sleeve:0x4ab89a,sleeveLen:'long',
  shirtTex:shirtTex('#4ab89a',(g,w,h)=>{g.fillStyle='#ffffff';g.beginPath();g.moveTo(90,0);g.lineTo(128,50);g.lineTo(166,0);g.fill();g.fillStyle='#fff4d8';g.fillRect(56,90,144,166);g.fillStyle='#ff7a8a';for(const [x,y] of [[90,130],[160,170],[110,220],[170,110]]){g.beginPath();g.arc(x,y,11,0,7);g.fill();}}),
  pantsTex:shirtTex('#5a4a7a'),shoes:0xffffff,
  hair:(head)=>{const m=mat(0xc8642a,{r:.55});box(1.38,.42,1.38,m,0,1.17,-.02,head,.2);box(1.4,1.2,.42,m,0,.68,-.55,head,.2);for(const s of [-1,1])box(.28,1.05,1.0,m,s*.66,.66,-.12,head,.14);
    const bun=new THREE.Mesh(new THREE.SphereGeometry(.42,14,12),m);bun.position.set(0,1.45,-.45);head.add(bun);const bang=box(1.1,.3,.28,m,.1,1.03,.56,head,.14);bang.rotation.z=-.15;}};
export const DAD={skin:0xf2c999,face:'smile',scale:1.06,sleeve:0x3a6ab8,sleeveLen:'long',
  shirtTex:shirtTex('#3a6ab8',(g,w,h)=>{g.strokeStyle='rgba(20,40,90,.55)';g.lineWidth=10;for(let x=0;x<w;x+=42){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke();}for(let y=0;y<h;y+=42){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();}
    g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=3;for(let x=20;x<w;x+=42){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke();}g.fillStyle='#e8e8e8';g.beginPath();g.moveTo(96,0);g.lineTo(128,40);g.lineTo(160,0);g.fill();
    g.fillStyle='#f4f4f4';for(let y=60;y<h;y+=50){g.beginPath();g.arc(128,y,6,0,7);g.fill();}}),
  pantsTex:shirtTex('#6a5a48'),shoes:0x3a2a1a,
  hair:(head)=>{const m=mat(0x5a3a1e,{r:.7});hairClumps(head,m,[[-.5,1.15,.3,.7],[0,1.22,.35,.75],[.5,1.15,.3,.7],[-.62,.95,-.1,.7],[.62,.95,-.1,.7],[0,1.15,-.5,.8],[-.4,1.1,-.45,.75],[.4,1.1,-.45,.75]],.32);
    box(.62,.15,.1,mat(0x5a3a1e),0,.4,.62,head,.05);}};
export const NEIGH=[
  {fem:true,skin:0xc98b5e,shirtHex:'#ff5aa0',pantsHex:'#2a3a6a',face:'smile',scale:.84,hair:(h)=>{const m=mat(0x1a1210);hairClumps(h,m,[[-.45,1.2,.3],[.45,1.2,.3],[0,1.26,.1],[-.66,.6,-.1],[.66,.6,-.1],[-.75,1.05,-.2,.6],[.75,1.05,-.2,.6]],.4);}},
  {skin:0xe0b090,shirtHex:'#f2c832',pantsHex:'#4a6a3a',face:'grin',scale:1.05,hair:(head)=>{const cap=mat(0x2f8a4a,{r:.6});const cr=new THREE.Mesh(new THREE.SphereGeometry(.7,24,12,0,Math.PI*2,0,Math.PI/2),cap);cr.scale.y=.75;cr.position.y=1.12;head.add(cr);box(.95,.08,.75,cap,0,1.14,.85,head,.04);
    box(.7,.22,.1,mat(0x8a6a4a),0,.36,.62,head,.05);}},
];
// fish prop for the "big lie"
export function fish(p){const g=new THREE.Group();p.add(g);const m=mat(0x6ab0d8,{r:.35,m:.2});const b=new THREE.Mesh(new THREE.SphereGeometry(.5,16,12),m);b.scale.set(2.6,1,.5);g.add(b);
  const t=new THREE.Mesh(new THREE.ConeGeometry(.55,.8,3),m);t.rotation.z=Math.PI/2;t.position.x=-1.6;t.scale.z=.3;g.add(t);const e=new THREE.Mesh(new THREE.SphereGeometry(.1,8,6),mat(0x111111));e.position.set(.95,.15,.22);g.add(e);return g;}

// ---------- personal weather ----------
const dropTex=canvasTex(16,64,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(200,230,255,0)');gr.addColorStop(1,'rgba(220,240,255,.95)');g.fillStyle=gr;g.fillRect(4,0,8,h);});
const ringTex=canvasTex(64,64,(g)=>{g.strokeStyle='rgba(230,245,255,.9)';g.lineWidth=5;g.beginPath();g.arc(32,32,26,0,7);g.stroke();});
export function weather(p,{n=120,r=1.6}={}){
  const g=new THREE.Group();p.add(g);
  const cm=new THREE.MeshStandardMaterial({color:0xe8eef8,roughness:1,emissive:0x000000});const cloud=new THREE.Group();g.add(cloud);
  const puffs=[[0,0,0,1.15],[-1,-.15,.1,.9],[1,-.12,-.05,.95],[-.45,.45,0,.85],[.5,.4,.1,.8],[-1.7,-.3,0,.6],[1.75,-.3,.05,.62],[0,-.25,.55,.8],[0,-.1,-.55,.8]];
  for(const [x,y,z,s] of puffs){const b=new THREE.Mesh(new THREE.SphereGeometry(s,16,12),cm);b.position.set(x,y,z);b.scale.y=.82;cloud.add(b);}
  // drops: thin vertical quads, recycled deterministically by time
  const dm=new THREE.MeshBasicMaterial({map:dropTex,transparent:true,depthWrite:false});const geo=new THREE.PlaneGeometry(.05,.55);
  const drops=[];for(let i=0;i<n;i++){const d=new THREE.Mesh(geo,dm);const a=rnd()*6.28,rr=Math.sqrt(rnd())*r;d.userData={x:Math.cos(a)*rr,z:Math.sin(a)*rr,o:rnd(),sp:.9+rnd()*.3};g.add(d);drops.push(d);}
  const rm=new THREE.MeshBasicMaterial({map:ringTex,transparent:true,depthWrite:false});const rings=[];
  for(let i=0;i<14;i++){const q=new THREE.Mesh(new THREE.PlaneGeometry(1,1),rm.clone());q.rotation.x=-Math.PI/2;const a=rnd()*6.28,rr=Math.sqrt(rnd())*r;q.userData={x:Math.cos(a)*rr,z:Math.sin(a)*rr,o:rnd()};g.add(q);rings.push(q);}
  const puddle=new THREE.Mesh(new THREE.CircleGeometry(1,32),new THREE.MeshStandardMaterial({color:0x8ac8f0,roughness:.05,metalness:.4,transparent:true,opacity:.0,depthWrite:false}));puddle.rotation.x=-Math.PI/2;g.add(puddle);
  const bolt=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({color:0xfff6b0}));g.add(bolt);
  function boltGeo(seed,h){const pts=[];let x=0,y=0;let s=seed;const R=()=>{s=(s*9301+49297)%233280;return s/233280;};pts.push([x,y]);while(y>-h){y-=.35+R()*.35;x+=(R()-.5)*.7;pts.push([x,y]);}
    const v=[];for(let i=0;i<pts.length-1;i++){const [a,b]=pts[i],[c,d]=pts[i+1];const w=.07;v.push(a-w,b,0,a+w,b,0,c+w,d,0,a-w,b,0,c+w,d,0,c-w,d,0);}const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute(v,3));return bg;}
  const st={g,cloud,cm,puddle,flash:0,
    // x,z ground position; top = cloud height; k: 0 none,.3 drizzle,.7 pour,1 storm; t local time; vis 0..1 (cloud grows in)
    update(x,z,top,k,t,{vis=1,ground=0,flashAt=[],puddleK=null,cam=null,stop=null}={}){
      g.position.set(x,0,z);g.visible=vis>0.001;cloud.position.y=top+Math.sin(t*1.6)*.06;cloud.scale.setScalar(.15+.85*vis*(1+.12*Math.max(0,k-.5)));cloud.rotation.y=Math.sin(t*.5)*.1;
      const dark=Math.min(1,k*1.05);cm.color.setRGB(.91-.55*dark,.93-.53*dark,.97-.45*dark);
      const nOn=Math.floor(drops.length*Math.min(1,k*1.1)*vis),fall=top-(stop??ground)-.3,spd=k<.4?6:k<.8?10:13;
      drops.forEach((d,i)=>{const u=d.userData;d.visible=i<nOn;if(!d.visible)return;const ph=(t*spd*u.sp/fall+u.o)%1;d.position.set(u.x,top-.35-ph*fall,u.z);d.scale.y=k<.4?.7:1.3;if(cam)d.quaternion.copy(cam.quaternion);});
      rings.forEach((q,i)=>{const on=stop==null&&i<Math.ceil(rings.length*k)&&vis>.5;q.visible=on;if(!on)return;const a=(t*1.8+q.userData.o)%1;q.position.set(q.userData.x,ground+.03,q.userData.z);q.scale.setScalar(.1+a*.55);q.material.opacity=(1-a)*.8;});
      const pk=puddleK??Math.min(1,t*.25*k);puddle.position.y=ground+.02;puddle.scale.setScalar(.6+1.4*pk);puddle.material.opacity=.55*Math.min(1,pk*2)*vis;
      let f=0;for(const fa of flashAt){const d=t-fa;if(d>=0&&d<.35)f=Math.max(f,d<.06?1:d<.12?.3:d<.18?.9:(1-(d-.18)/.17)*.6);}
      st.flash=f;bolt.visible=f>.5;if(bolt.visible){if(bolt.userData.fa!==flashAt.join()){bolt.geometry.dispose();bolt.geometry=boltGeo(7+flashAt.length*13,fall*.85);bolt.userData.fa=flashAt.join();}bolt.position.set(.5,top-.4,.3);if(cam)bolt.quaternion.copy(cam.quaternion);}
      cm.emissive.setRGB(f*.9,f*.9,f*.7);}};
  return st;}
