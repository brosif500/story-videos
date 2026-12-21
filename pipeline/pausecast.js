// "One Pause" cast: Mia (kid + grandma), Grandpa Sam, Dad, brother Jake. Everyone wears a pause band on the left wrist.
import * as THREE from 'three';
import { shirtTex, hairClumps, mat, box } from './chars2.js';

// glowing pause band on the left wrist (la). used=true -> grey, unlit
export function pauseBand(c,used=false){
  const p=new THREE.Group();p.position.set(0,-1.5,0);c.la.add(p);
  box(1.06,.32,1.08,mat(0x2a2f3a,{r:.3}),0,0,0,p,.08);
  const face=new THREE.Mesh(new THREE.CircleGeometry(.24,24),new THREE.MeshStandardMaterial({color:used?0x777777:0x6ff0ff,emissive:used?0x000000:0x2fd8ff,emissiveIntensity:used?0:.9}));
  face.position.set(0,0,.55);p.add(face);
  for(const s of [-1,1]){const bar=new THREE.Mesh(new THREE.PlaneGeometry(.07,.22),mat(0x10141c));bar.position.set(s*.06,0,.552);p.add(bar);}
  return {group:p,face};
}

const tee=(base,draw)=>shirtTex(base,draw);

export const MIA_KID={fem:true,skin:0xf6d2ae,face:'grin',scale:.78,
  shirtTex:tee('#ff7aa8',(g,w,h)=>{g.fillStyle='#fff';g.beginPath();g.arc(128,120,46,0,7);g.fill();
    g.fillStyle='#ff7aa8';g.fillRect(104,96,16,48);g.fillRect(136,96,16,48);}), // pause symbol tee
  sleeve:0xff7aa8,pantsTex:shirtTex('#5a8ae8'),shoes:0xffffff,
  hair:(head)=>{const m=mat(0x5a3218,{r:.6});
    box(1.36,.4,1.36,m,0,1.16,-.02,head,.2);box(1.38,1.2,.4,m,0,.6,-.55,head,.2);
    for(const s of [-1,1]){box(.28,1.0,.9,m,s*.66,.7,-.12,head,.12);
      const pt=new THREE.Mesh(new THREE.SphereGeometry(.32,14,10),m);pt.position.set(s*.95,.9,-.2);head.add(pt); // pigtails
      const tie=new THREE.Mesh(new THREE.TorusGeometry(.18,.07,8,16),mat(0xffd84a));tie.position.set(s*.75,.95,-.2);tie.rotation.y=Math.PI/2;head.add(tie);}
    const bang=box(1.1,.3,.28,m,0,1.0,.56,head,.12);}};

export const MIA_OLD={fem:true,skin:0xf6d2ae,face:'smile',scale:.92,
  shirtTex:tee('#b36ad8',(g,w,h)=>{g.fillStyle='#fff6e8';g.beginPath();g.moveTo(96,0);g.lineTo(128,70);g.lineTo(160,0);g.fill();
    g.fillStyle='#9a52c0';g.fillRect(120,70,16,h);g.fillStyle='#ffd84a';for(const y of [100,150,200]){g.beginPath();g.arc(128,y,7,0,7);g.fill();}
    g.fillStyle='#ff7aa8';g.beginPath();g.arc(70,90,12,0,7);g.fill();}), // cardigan with brooch
  sleeve:0xb36ad8,sleeveLen:'long',pantsTex:shirtTex('#4a4f6a'),shoes:0x8a4a2a,
  hair:(head)=>{const m=mat(0xe4e4ea,{r:.6});
    box(1.36,.38,1.36,m,0,1.15,-.02,head,.2);box(1.36,.9,.36,m,0,.75,-.55,head,.18);
    for(const s of [-1,1])box(.26,.7,.9,m,s*.66,.8,-.12,head,.12);
    const bun=new THREE.Mesh(new THREE.SphereGeometry(.42,18,14),m);bun.position.set(0,1.45,-.35);head.add(bun);
    const gm=mat(0xc0405a,{r:.3});for(const s of [-1,1]){const r=new THREE.Mesh(new THREE.TorusGeometry(.17,.035,8,20),gm);r.position.set(s*.27,.72,.64);head.add(r);}
    box(.14,.05,.05,gm,0,.74,.64,head,.02);}};

export const SAM_OLD={skin:0xe8b48c,face:'smile',scale:.98,
  shirtTex:tee('#f4efe2',(g,w,h)=>{g.fillStyle='#3a8a5a';g.beginPath();g.moveTo(40,0);g.lineTo(100,0);g.lineTo(128,90);g.lineTo(156,0);g.lineTo(216,0);g.lineTo(216,h);g.lineTo(40,h);g.fill();
    g.fillStyle='#2f7048';for(let y=110;y<h;y+=40)for(let x=56;x<210;x+=40){g.beginPath();g.moveTo(x,y);g.lineTo(x+10,y+10);g.lineTo(x,y+20);g.lineTo(x-10,y+10);g.fill();}
    g.fillStyle='#c0405a';g.beginPath();g.moveTo(118,20);g.lineTo(138,20);g.lineTo(134,80);g.lineTo(128,92);g.lineTo(122,80);g.fill();}), // sweater vest + bow tie
  sleeve:0xf4efe2,sleeveLen:'long',pantsTex:shirtTex('#7a6450'),shoes:0x3a2414,
  hair:(head)=>{const m=mat(0xd8d8dc,{r:.7});
    hairClumps(head,m,[[-.62,.95,-.05,.7],[.62,.95,-.05,.7],[-.5,.95,-.45,.7],[.5,.95,-.45,.7],[0,1.0,-.62,.7]],.34);
    box(.6,.16,.14,m,0,.36,.62,head,.06); // mustache
    const gm=mat(0x222,{r:.3});for(const s of [-1,1])box(.4,.28,.05,gm,s*.28,.74,.62,head,.05);box(.16,.05,.05,gm,0,.78,.62,head,.02);
    for(const s of [-1,1]){const l=new THREE.Mesh(new THREE.PlaneGeometry(.32,.2),new THREE.MeshStandardMaterial({color:0xbfe0ff,transparent:true,opacity:.35}));l.position.set(s*.28,.74,.65);head.add(l);}}};

export const DAD={skin:0xf0c9a0,face:'grin',scale:1.02,
  shirtTex:tee('#ff9a3c',(g,w,h)=>{g.fillStyle='#fff';g.font='bold 30px DejaVu Sans';g.textAlign='center';g.fillText('#1 DAD',128,110);
    g.fillStyle='#ffd84a';g.beginPath();g.moveTo(108,130);g.lineTo(148,130);g.lineTo(128,180);g.fill();g.fillStyle='#e8344a';g.beginPath();g.arc(120,142,5,0,7);g.arc(134,150,5,0,7);g.fill();}),
  sleeve:0xff9a3c,pantsTex:shirtTex('#3a4a6a'),shoes:0x222222,
  hair:(head)=>hairClumps(head,mat(0x5a3218,{r:.7}),[[-.45,1.2,.32],[0,1.26,.38],[.45,1.2,.32],[-.55,1.12,-.15],[.55,1.12,-.15],[0,1.2,-.42]],.36)};

export const JAKE={skin:0xf6d2ae,face:'smug',scale:.82,
  shirtTex:tee('#3ac070',(g,w,h)=>{g.fillStyle='#fff';g.beginPath();g.arc(128,110,36,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.arc(128,110,16,0,7);g.fill();}),
  sleeve:0x3ac070,pantsTex:shirtTex('#2a2f3c'),shoes:0xe8344a,
  hair:(head)=>{const m=mat(0x5a3218,{r:.7});hairClumps(head,m,[[-.45,.95,-.35,.8],[.45,.95,-.35,.8],[0,.95,-.55,.8]],.32);
    const cap=mat(0x2fa0e0);const cr=new THREE.Mesh(new THREE.SphereGeometry(.7,24,12,0,Math.PI*2,0,Math.PI/2),cap);cr.scale.y=.75;cr.position.y=1.12;head.add(cr);
    const br=box(.9,.08,.7,cap,0,1.14,.85,head,.04);}};
