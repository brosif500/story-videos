// The Floor Is Lava cast: Mia (kid, pigtails, yellow hoodie), Grandpa (grey hair, glasses, moustache, cardigan, cane), Dad (asleep on the fridge)
// + lava floor shader (spreading flood, moving crust, hot cracks, edge glow), lava bubbles, embers, cushions
import * as THREE from 'three';
import { shirtTex, hairClumps, mat, box, canvasTex } from './chars2.js';
import { rnd } from './sets.js';

export const MIA={fem:true,skin:0xf2c999,face:'smile',scale:.8,sleeve:0xffc23a,sleeveLen:'long',
  shirtTex:shirtTex('#ffc23a',(g,w,h)=>{g.fillStyle='#f0a820';g.beginPath();g.roundRect(56,150,144,80,18);g.fill();g.strokeStyle='#d08a10';g.lineWidth=5;g.beginPath();g.moveTo(128,150);g.lineTo(128,230);g.stroke();
    g.fillStyle='#ffffff';g.fillRect(108,0,8,64);g.fillRect(140,0,8,56);g.beginPath();g.arc(112,66,7,0,7);g.arc(144,58,7,0,7);g.fill();
    // little flame patch
    g.fillStyle='#ff5a2a';g.beginPath();g.moveTo(128,132);g.bezierCurveTo(100,120,104,92,118,78);g.bezierCurveTo(120,96,130,96,128,70);g.bezierCurveTo(150,86,158,118,128,132);g.fill();g.fillStyle='#ffe27a';g.beginPath();g.moveTo(128,128);g.bezierCurveTo(116,120,118,106,124,98);g.bezierCurveTo(128,110,138,108,136,100);g.bezierCurveTo(142,112,140,124,128,128);g.fill();
    g.fillStyle='#f0a820';g.fillRect(0,0,w,14);}),
  pantsTex:shirtTex('#3a6ad8',(g,w,h)=>{g.fillStyle='#2f5ac0';g.fillRect(0,0,w,18);g.fillStyle='#ffffff';g.fillRect(20,200,40,8);g.fillRect(196,200,40,8);}),shoes:0xe8344a,
  hair:(head)=>{const m=mat(0x5a3418,{r:.6});
    box(1.38,.42,1.38,m,0,1.17,-.02,head,.2);box(1.4,1.2,.42,m,0,.62,-.55,head,.2);
    for(const s of [-1,1])box(.28,1.0,.9,m,s*.66,.66,-.12,head,.14);
    const bang=box(1.0,.32,.3,m,-.12,1.02,.56,head,.15);bang.rotation.z=.22;
    for(const s of [-1,1]){const p=new THREE.Mesh(new THREE.SphereGeometry(.34,16,12),m);p.scale.set(1,1.35,1);p.position.set(s*.95,.55,-.2);head.add(p);const t=new THREE.Mesh(new THREE.TorusGeometry(.17,.07,6,14),mat(0x4ad0c0));t.position.set(s*.74,.82,-.2);t.rotation.y=Math.PI/2;head.add(t);}
    const hm=mat(0xf0a820,{r:.8});box(1.3,.6,.5,hm,0,-.12,-.72,head,.22);}};

export const GRANDPA={skin:0xf0c9a0,face:'smile',scale:.98,sleeve:0x8a5a3a,sleeveLen:'long',
  shirtTex:shirtTex('#8a5a3a',(g,w,h)=>{ // brown cardigan over a light blue shirt
    g.fillStyle='#cfe4ff';g.beginPath();g.moveTo(92,0);g.lineTo(128,60);g.lineTo(164,0);g.fill();g.fillRect(118,0,20,h);
    g.fillStyle='#7a4a2e';g.fillRect(0,0,w,14);g.fillRect(0,h-22,w,22);for(let y=40;y<h-30;y+=44){g.fillStyle='#e8d8b0';g.beginPath();g.arc(112,y,7,0,7);g.fill();}
    g.strokeStyle='#6a3e26';g.lineWidth=4;for(let y=30;y<h-20;y+=18){g.beginPath();g.moveTo(10,y);g.lineTo(100,y);g.moveTo(150,y);g.lineTo(246,y);g.stroke();}
    g.fillStyle='#6a3e26';g.fillRect(150,120,60,46);g.fillStyle='#e8344a';g.fillRect(168,112,6,20);}),
  pantsTex:shirtTex('#5a5a68',(g,w,h)=>{g.fillStyle='#4a4a58';g.fillRect(0,0,w,18);g.strokeStyle='#6a6a78';g.lineWidth=3;g.beginPath();g.moveTo(64,20);g.lineTo(64,h);g.moveTo(192,20);g.lineTo(192,h);g.stroke();}),shoes:0x3a2a1e,
  hair:(head)=>{const m=mat(0xe8e8ee,{r:.7});
    // bald top, fluffy grey sides + back
    hairClumps(head,m,[[-.62,.95,.05,.75],[.62,.95,.05,.75],[-.62,.72,-.25,.7],[.62,.72,-.25,.7],[-.4,.9,-.55,.8],[.4,.9,-.55,.8],[0,.85,-.62,.85]],.3);
    // bushy moustache + eyebrows
    const mm=mat(0xf0f0f4,{r:.8});const mu=box(.62,.16,.16,mm,0,.42,.62,head,.07);for(const s of [-1,1]){const e=box(.34,.1,.1,mm,s*.3,.93,.62,head,.04);e.rotation.z=-s*.12;}
    // glasses
    const gm=mat(0x2a2a30,{m:.5,r:.3}),lm=new THREE.MeshStandardMaterial({color:0xcfe8ff,transparent:true,opacity:.28,roughness:.05,metalness:.2});
    for(const s of [-1,1]){const r=new THREE.Mesh(new THREE.TorusGeometry(.2,.035,6,20),gm);r.position.set(s*.3,.72,.64);head.add(r);const l=new THREE.Mesh(new THREE.CircleGeometry(.19,18),lm);l.position.set(s*.3,.72,.635);head.add(l);box(.04,.04,.6,gm,s*.56,.74,.34,head,.01);}
    box(.2,.04,.04,gm,0,.74,.64,head,.01);}};

export const DAD={skin:0xc98b5e,face:'sleep',scale:1.04,sleeve:0x3a7ae8,
  shirtTex:shirtTex('#3a7ae8',(g,w,h)=>{g.fillStyle='#ffffff';g.font='bold 54px DejaVu Sans';g.textAlign='center';g.fillText('#1 DAD',128,140);g.fillStyle='#2f66c8';g.fillRect(0,0,w,14);}),
  pantsTex:shirtTex('#4a4a52'),shoes:0xffffff,
  hair:(head)=>{const m=mat(0x1a1210,{r:.65});box(1.32,.34,1.3,m,0,1.2,-.02,head,.16);box(1.32,.9,.3,m,0,.82,-.52,head,.12);for(const s of [-1,1])box(.18,.5,.9,m,s*.62,.98,-.08,head,.08);
    const bd=mat(0x1a1210,{r:.8});box(1.0,.3,.1,bd,0,.18,.6,head,.08);}};

export function cane(p){const g=new THREE.Group();p.add(g);const m=mat(0x6a3e20,{r:.5});const sh=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,2.6,8),m);sh.position.y=-1.3;g.add(sh);
  const hk=new THREE.Mesh(new THREE.TorusGeometry(.2,.07,6,12,Math.PI),m);hk.position.set(.2,0,0);g.add(hk);const tip=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.12,8),mat(0x222222));tip.position.y=-2.6;g.add(tip);return g;}
export function mug(p,col=0xffffff){const g=new THREE.Group();p.add(g);const m=new THREE.Mesh(new THREE.CylinderGeometry(.22,.2,.45,14),mat(col,{r:.3}));g.add(m);const h=new THREE.Mesh(new THREE.TorusGeometry(.12,.04,6,12),mat(col,{r:.3}));h.position.x=.24;g.add(h);
  const tea=new THREE.Mesh(new THREE.CircleGeometry(.19,14),mat(0x8a4a1a));tea.rotation.x=-Math.PI/2;tea.position.y=.2;g.add(tea);return g;}

// ---------- lava floor ----------
export function lavaFloor(p,{w=30,d=22,cx=0,cz=3,y=.06}={}){
  const u={uT:{value:0},uR:{value:0},uC:{value:new THREE.Vector2(0,0)},uA:{value:1}};
  const m=new THREE.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,
    vertexShader:`varying vec2 vP;void main(){vec4 wp=modelMatrix*vec4(position,1.);vP=wp.xz;gl_Position=projectionMatrix*viewMatrix*wp;}`,
    fragmentShader:`uniform float uT,uR,uA;uniform vec2 uC;varying vec2 vP;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
      // cell crust: distance to nearest jittered cell centre edge
      float cells(vec2 p){vec2 i=floor(p),f=fract(p);float d1=9.,d2=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 o=vec2(h(i+g),h(i+g+7.3));o=.5+.4*sin(uT*.5+6.28*o);float d=length(g+o-f);if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}return d2-d1;}
      void main(){vec2 p=vP;float dist=length(p-uC);float m=1.-smoothstep(uR-.8,uR,dist);if(m<=0.)discard;
        vec2 q=p*.95+vec2(fbm(p*.3+uT*.08),fbm(p*.3-uT*.07))*1.2;
        float c=cells(q);float crack=1.-smoothstep(.015,.08,c);float bleed=1.-smoothstep(.0,.32,c);
        float n=fbm(p*.6+vec2(uT*.15,-uT*.1));
        vec3 crust=mix(vec3(.07,.02,.02),vec3(.32,.07,.02),n);
        vec3 hot=mix(vec3(1.5,.45,.05),vec3(2.0,1.15,.25),fbm(p*1.3-uT*.4));
        float pulse=.85+.15*sin(uT*2.+n*6.);
        vec3 col=mix(crust,hot*pulse,clamp(crack+.2*smoothstep(.6,.85,n),0.,1.))+hot*.28*bleed;
        float edge=smoothstep(uR-2.2,uR-.3,dist)*m;col+=vec3(1.4,.6,.1)*edge*1.1;
        gl_FragColor=vec4(col,m*uA);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(w,d,1,1),m);pl.rotation.x=-Math.PI/2;pl.position.set(cx,y,cz);pl.renderOrder=2;p.add(pl);
  // bubbles that swell and pop
  const bm=new THREE.MeshStandardMaterial({color:0xff8a2a,emissive:0xff6a10,emissiveIntensity:1.5,roughness:.4});const bub=[];
  for(let i=0;i<22;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.28,12,8,0,6.29,0,1.6),bm);b.position.set(cx+(rnd()-.5)*w*.9,y,cz+(rnd()-.5)*d*.9);b.userData={o:rnd()*5,s:.6+rnd()*.9,per:1.6+rnd()*1.8};p.add(b);bub.push(b);}
  // embers: small points drifting up
  const NE=160,pos=new Float32Array(NE*3),seed=[];for(let i=0;i<NE;i++)seed.push([cx+(rnd()-.5)*w*.9,rnd()*9,cz+(rnd()-.5)*d*.8,rnd()*6]);
  const eg=new THREE.BufferGeometry();eg.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const em=new THREE.PointsMaterial({color:0xffb04a,size:.09,transparent:true,opacity:.9,depthWrite:false});const emb=new THREE.Points(eg,em);emb.frustumCulled=false;p.add(emb);
  // warm under-lights
  const lights=[];for(const [x,z] of [[-7,1],[0,3],[7,1],[0,-3]]){const l=new THREE.PointLight(0xff6a1a,0,22,1.3);l.position.set(cx+x,1.2,cz+z-3);p.add(l);lights.push(l);}
  return {m,u,bub,emb,lights,update(T,R,k=1){u.uT.value=T;u.uR.value=R;const on=R>.5;pl.visible=on;
      const cover=Math.min(1,R/16)*k;lights.forEach((l,i)=>l.intensity=cover*(26+5*Math.sin(T*3+i*2)));
      for(const b of bub){const d=Math.hypot(b.position.x-u.uC.value.x,b.position.z-u.uC.value.y);const ph=((T+b.userData.o)%b.userData.per)/b.userData.per;const s=ph<.8?ph/.8:0;b.visible=on&&d<R-1.2&&s>.05;b.scale.setScalar(b.userData.s*s);}
      emb.visible=on;if(on){const a=eg.attributes.position.array;for(let i=0;i<NE;i++){const [x,y,z,o]=seed[i];const yy=(y+T*(.6+o*.1))%9;a[i*3]=x+Math.sin(T*.7+o)*.6;a[i*3+1]=yy;a[i*3+2]=z+Math.cos(T*.5+o)*.4;}eg.attributes.position.needsUpdate=true;em.opacity=.9*cover;}}};}

export function cushion(p,col){const g=new THREE.Group();p.add(g);box(2.2,.55,2.0,mat(col,{r:.9}),0,.28,0,g,.22);
  const b=new THREE.Mesh(new THREE.SphereGeometry(.09,8,6),mat(new THREE.Color(col).offsetHSL(0,0,-.15).getHex()));b.position.set(0,.57,0);g.add(b);return g;}
