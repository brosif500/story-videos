import * as THREE from 'three';
import { box, mat, canvasTex, rb } from './chars2.js';

let seed=5; export const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647; export const reseed=s=>{seed=s;};
const BOX=new THREE.BoxGeometry(1,1,1);
export function blk(w,h,d,m,x,y,z,p,cast=false){const o=new THREE.Mesh(BOX,m);o.scale.set(w,h,d);o.position.set(x,y,z);o.receiveShadow=true;o.castShadow=cast;p.add(o);return o;}
export const glow=(c,i=2)=>new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:i});
export const basic=c=>new THREE.MeshBasicMaterial({color:c});
function tmat(t,rep,o={}){const tt=t.clone();tt.needsUpdate=true;tt.wrapS=tt.wrapT=THREE.RepeatWrapping;tt.repeat.set(...rep);return new THREE.MeshStandardMaterial({map:tt,roughness:o.r??.8,metalness:o.m??0,color:o.c??0xffffff});}
export function plane(w,h,m,x,y,z,p,rx=0,ry=0){const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.set(rx,ry,0);o.receiveShadow=true;p.add(o);return o;}
export function textTex(lines,{w=512,h=256,bg=null,fg='#fff',font='800 80px Montserrat',glowC=null,align='center'}={}){
  return canvasTex(w,h,(g)=>{if(bg){g.fillStyle=bg;g.fillRect(0,0,w,h);}g.textAlign=align;g.textBaseline='middle';
    const L=Array.isArray(lines)?lines:[lines];L.forEach((l,i)=>{const f=typeof l==='object'?l:{t:l};g.font=f.font||font;if(glowC){g.shadowColor=glowC;g.shadowBlur=24;}g.fillStyle=f.c||fg;g.fillText(f.t,align==='center'?w/2:20,h/(L.length+1)*(i+1));});});}
export function sign(p,lines,w,h,x,y,z,opts={},ry=0){const t=textTex(lines,opts);const m=new THREE.MeshStandardMaterial({map:t,transparent:!opts.bg,emissive:0xffffff,emissiveMap:t,emissiveIntensity:opts.ei??.8,roughness:.6});
  const o=plane(w,h,m,x,y,z,p,0,ry);return o;}

// ---------- textures ----------
export const TX={};
export function initTextures(){
  reseed(3);
  TX.cobble=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#5a5670';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=32)for(let x=(y/32)%2*24;x<w;x+=48){const v=110+rnd()*30;g.fillStyle=`rgb(${v},${v-8},${v+18})`;g.beginPath();g.roundRect(x+3,y+3,42,26,9);g.fill();}});
  TX.wood=canvasTex(512,512,(g,w,h)=>{for(let y=0;y<h;y+=64){g.fillStyle=`hsl(28,${45+rnd()*10}%,${42+rnd()*10}%)`;g.fillRect(0,y,w,62);for(let i=0;i<25;i++){g.strokeStyle='rgba(60,30,10,.18)';g.lineWidth=1+rnd()*2;const yy=y+rnd()*62;g.beginPath();g.moveTo(0,yy);g.bezierCurveTo(w/3,yy+rnd()*6-3,2*w/3,yy+rnd()*6-3,w,yy);g.stroke();}g.fillStyle='rgba(40,20,5,.5)';g.fillRect(0,y+62,w,2);}});
  TX.check=canvasTex(256,256,(g,w,h)=>{for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=(x+y)%2?'#f4ece0':'#e98aa6';g.fillRect(x*64,y*64,64,64);}});
  TX.marble=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#eeeaf2';g.fillRect(0,0,w,h);for(let i=0;i<40;i++){g.strokeStyle=`rgba(140,130,160,${.08+rnd()*.12})`;g.lineWidth=1+rnd()*3;g.beginPath();g.moveTo(rnd()*w,0);g.bezierCurveTo(rnd()*w,h/3,rnd()*w,2*h/3,rnd()*w,h);g.stroke();}
    g.strokeStyle='rgba(120,110,140,.35)';g.lineWidth=3;for(let i=0;i<=w;i+=128){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke();}});
  TX.asphalt=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#3a3a48';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const v=45+rnd()*30;g.fillStyle=`rgb(${v},${v},${v+8})`;g.fillRect(rnd()*w,rnd()*h,2,2);}});
  TX.sidewalk=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#b8b4c4';g.fillRect(0,0,w,h);g.strokeStyle='#9692a6';g.lineWidth=5;for(let i=0;i<=w;i+=128){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke();}});
  TX.grass=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#4fa84a';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){g.fillStyle=`hsl(${100+rnd()*25},${45+rnd()*20}%,${32+rnd()*18}%)`;g.fillRect(rnd()*w,rnd()*h,2,5);}});
  TX.brick=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#d8cfc4';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=32)for(let x=(y/32)%2*32;x<w;x+=64){g.fillStyle=`hsl(${8+rnd()*10},${45+rnd()*15}%,${48+rnd()*10}%)`;g.fillRect(x+2,y+2,60,28);}});
  TX.tile=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#fdf6ee';g.fillRect(0,0,w,h);g.strokeStyle='#e7d8c8';g.lineWidth=4;for(let i=0;i<=w;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke();}});
  TX.stageFloor=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#2a1446';g.fillRect(0,0,w,h);g.strokeStyle='rgba(255,120,220,.25)';g.lineWidth=3;for(let i=0;i<=w;i+=64){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke();}});
  TX.carpet=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#3a2a5a';g.fillRect(0,0,w,h);for(let i=0;i<5000;i++){g.fillStyle=`rgba(255,255,255,${rnd()*.05})`;g.fillRect(rnd()*w,rnd()*h,2,2);}});
  TX.wall=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,.04)';for(let x=0;x<w;x+=32)g.fillRect(x,0,14,h);});
  TX.windowsNight=canvasTex(256,512,(g,w,h)=>{g.fillStyle='#2a2c48';g.fillRect(0,0,w,h);for(let y=20;y<h-20;y+=46)for(let x=18;x<w-20;x+=56){const r=rnd();g.fillStyle=r<.55?'#ffd98a':r<.65?'#ffb0d8':'#1a1c30';g.fillRect(x,y,34,30);g.fillStyle='#3a3c5a';g.fillRect(x-3,y+30,40,5);}});
  TX.windowsDay=canvasTex(256,512,(g,w,h)=>{g.fillStyle='#e8dccf';g.fillRect(0,0,w,h);for(let y=20;y<h-20;y+=46)for(let x=18;x<w-20;x+=56){const gr=g.createLinearGradient(x,y,x+34,y+30);gr.addColorStop(0,'#bfe0ff');gr.addColorStop(1,'#6a9ad0');g.fillStyle=gr;g.fillRect(x,y,34,30);g.fillStyle='#fff';g.fillRect(x-3,y+30,40,5);}});
}
export function skyTex(top,bottom,stars=false,moonP=null){return canvasTex(512,1024,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,top);gr.addColorStop(1,bottom);g.fillStyle=gr;g.fillRect(0,0,w,h);
  if(stars)for(let i=0;i<220;i++){g.fillStyle=`rgba(255,255,255,${.4+rnd()*.6})`;g.beginPath();g.arc(rnd()*w,rnd()*h*.6,rnd()*1.8+.4,0,7);g.fill();}
  if(moonP){const r=g.createRadialGradient(moonP[0],moonP[1],10,moonP[0],moonP[1],120);r.addColorStop(0,'rgba(255,250,230,.6)');r.addColorStop(1,'rgba(255,250,230,0)');g.fillStyle=r;g.fillRect(0,0,w,h);g.fillStyle='#fffbe8';g.beginPath();g.arc(moonP[0],moonP[1],34,0,7);g.fill();}});}
export function skyDome(s,tex){const m=new THREE.Mesh(new THREE.SphereGeometry(300,32,16),new THREE.MeshBasicMaterial({map:tex,side:THREE.BackSide,fog:false}));s.add(m);return m;}
export function keyLight(s,c,i,pos,size=16,res=2048){const l=new THREE.DirectionalLight(c,i);l.position.set(...pos);l.castShadow=true;l.shadow.mapSize.set(res,res);Object.assign(l.shadow.camera,{left:-size,right:size,top:size,bottom:-size,near:1,far:200});l.shadow.bias=-.0003;l.shadow.normalBias=.02;s.add(l);s.add(l.target);return l;}

// ---------- props ----------
export function tree(p,x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);p.add(g);box(.5,3,.5,mat(0x7a4a2a),0,1.5,0,g,.1);
  const lm=mat([0x3fae4a,0x4bbd55,0x36a040][Math.floor(rnd()*3)],{r:.7});for(let i=0;i<5;i++){const sz=1.4+rnd()*.9;const b=box(sz,sz,sz,lm,(rnd()-.5)*1.4,3.2+rnd()*1.5,(rnd()-.5)*1.4,g,.35);b.rotation.y=rnd()*3;}return g;}
export function lamppost(p,x,z,light=false,lc=0xffd27a){const g=new THREE.Group();g.position.set(x,0,z);p.add(g);const pm=mat(0x2a2a3a,{m:.5,r:.4});
  box(.25,6,.25,pm,0,3,0,g,.05);box(.6,.4,.6,pm,0,.2,0,g,.08);const head=box(.7,.8,.7,mat(0x2a2a3a),0,6.3,0,g,.1);
  const bulb=new THREE.Mesh(new THREE.SphereGeometry(.3,12,12),glow(lc,5));bulb.position.set(0,6.05,0);g.add(bulb);
  if(light){const l=new THREE.PointLight(lc,30,14,1.6);l.position.set(0,5.6,0);g.add(l);}return g;}
export function bench(p,x,z,ry=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;p.add(g);const w=tmat(TX.wood,[1,.3]);
  for(let i=0;i<3;i++)box(4,.16,.36,w,0,1.25,-.4+i*.4,g,.04);for(let i=0;i<2;i++)box(4,.3,.12,w,0,1.85+i*.42,-.68,g,.04);
  const ir=mat(0x222230,{m:.6,r:.4});for(const s of [-1.7,1.7]){box(.14,1.25,1.1,ir,s,.62,-.2,g,.03);box(.14,1.2,.12,ir,s,2.1,-.7,g,.03);}return g;}
export function car(p,x,z,ry,col){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;p.add(g);const c=mat(col,{r:.25,m:.3});
  box(2.4,1.1,4.6,c,0,.95,0,g,.3);box(2.1,.95,2.4,c,0,1.95,-.2,g,.3);box(2.15,.7,2.1,new THREE.MeshStandardMaterial({color:0x223355,roughness:.1,metalness:.6}),0,1.98,-.2,g,.2);
  for(const s of [-1,1]){blk(.45,.25,.05,glow(0xfff3d0,3),s*.8,1.1,2.31,g);blk(.45,.22,.05,glow(0xff2030,2),s*.8,1.1,-2.31,g);
    for(const zz of [-1.5,1.5]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.4,18),mat(0x151515));w.rotation.z=Math.PI/2;w.position.set(s*1.15,.5,zz);g.add(w);}}return g;}
export function plant(p,x,y,z,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);const pot=new THREE.Mesh(new THREE.CylinderGeometry(.55,.42,.9,16),mat(0xd8784a));pot.position.y=.45;pot.castShadow=true;g.add(pot);
  const lm=mat(0x3fae4a);for(let i=0;i<7;i++){const l=box(.22,1.2+rnd()*.5,.55,lm,(rnd()-.5)*.4,1.4,(rnd()-.5)*.4,g,.1);l.rotation.set((rnd()-.5)*.8,rnd()*3,(rnd()-.5)*.8);}return g;}
export function stringLights(p,a,b,n=16,sag=.8,cols=[0xffd27a,0xff7ab0,0x7ad0ff]){for(let i=0;i<n;i++){const t=i/(n-1);const b2=new THREE.Mesh(new THREE.SphereGeometry(.14,8,8),glow(cols[i%cols.length],5));
  b2.position.set(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-Math.sin(t*Math.PI)*sag,a[2]+(b[2]-a[2])*t);p.add(b2);}}
export function clockFace(hm){return canvasTex(512,512,(g)=>{g.fillStyle='#fff8e8';g.beginPath();g.arc(256,256,248,0,7);g.fill();g.lineWidth=22;g.strokeStyle='#e8344a';g.stroke();
  g.fillStyle='#2a1d3a';for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.beginPath();g.arc(256+Math.sin(a)*200,256-Math.cos(a)*200,i%3?8:16,0,7);g.fill();}
  g.font='800 56px Montserrat';g.textAlign='center';g.textBaseline='middle';g.fillText('12',256,110);});}
export function makeClock(p,r,x,y,z,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);
  const f=new THREE.Mesh(new THREE.CircleGeometry(r,48),new THREE.MeshStandardMaterial({map:clockFace(),emissive:0xffffff,emissiveMap:clockFace(),emissiveIntensity:.5}));g.add(f);
  const hm=(len,wd)=>{const h=new THREE.Mesh(new THREE.BoxGeometry(wd,len,.06),mat(0x2a1d3a));h.geometry.translate(0,len/2-.08*r,0);h.position.z=.05;g.add(h);return h;};
  const hr=hm(r*.5,r*.09),mn=hm(r*.78,r*.06);const dot=new THREE.Mesh(new THREE.CircleGeometry(r*.08,16),mat(0xe8344a));dot.position.z=.09;g.add(dot);
  const set=(h,m)=>{hr.rotation.z=-((h%12)+m/60)/12*Math.PI*2;mn.rotation.z=-m/60*Math.PI*2;};set(11,59);return {g,set};}
export function house(p,x,z,w,h,col,roofC,night=true,ry=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;p.add(g);
  box(w,h,8,mat(col,{r:.8}),0,h/2,0,g,.1);const roof=new THREE.Mesh(new THREE.ConeGeometry(w*.8,3.5,4),mat(roofC));roof.position.y=h+1.75;roof.rotation.y=Math.PI/4;roof.scale.z=.75;roof.castShadow=true;g.add(roof);
  const wm=night?glow(0xffd98a,1.6):new THREE.MeshStandardMaterial({color:0x9fd0ff,roughness:.1,metalness:.3});
  for(const sx of [-w/4,w/4]){blk(1.6,1.6,.1,wm,sx,h*.62,4.02,g);blk(1.9,.2,.2,mat(0xffffff),sx,h*.62-.9,4.08,g);}
  box(1.4,2.6,.15,mat(0x8a4a2a),0,1.3,4.05,g,.05);return g;}

// ---------- swap FX ----------
export function swapFX(p){const g=new THREE.Group();p.add(g);g.visible=false;
  const ringM=new THREE.MeshBasicMaterial({color:0xd8a8ff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  const rings=[0,1,2].map(i=>{const r=new THREE.Mesh(new THREE.TorusGeometry(1,.08,10,48),ringM.clone());r.rotation.x=Math.PI/2;g.add(r);return r;});
  const pts=[];for(let i=0;i<70;i++){const a=rnd()*Math.PI*2,rr=.5+rnd()*2;pts.push(Math.cos(a)*rr,rnd()*6,Math.sin(a)*rr);}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
  const sp=new THREE.Points(pg,new THREE.PointsMaterial({color:0xffe6ff,size:.16,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));g.add(sp);
  const col=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.5,8,24,1,true),new THREE.MeshBasicMaterial({color:0xb070ff,transparent:true,opacity:.15,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));col.position.y=4.5;g.add(col);
  return {g,update(k){ // k = seconds since trigger
    g.visible=k>-.2&&k<1.6; if(!g.visible)return; const a=Math.max(0,k);
    rings.forEach((r,i)=>{const kk=clamp01((a-i*.12)/1.1);r.position.y=.5+kk*6.5;r.scale.setScalar(1.6-kk*.8);r.material.opacity=Math.sin(kk*Math.PI);});
    sp.rotation.y=a*4;sp.material.opacity=Math.sin(clamp01(a/1.5)*Math.PI);col.material.opacity=.1*Math.sin(clamp01(a/1.2)*Math.PI);}};}
export const clamp01=x=>Math.max(0,Math.min(1,x));
