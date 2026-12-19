// Pet Court cast definitions
import * as THREE from 'three';
import { shirtTex, hairClumps, mat, box } from './chars2.js';
import { judgeAcc } from './pets.js';

export const OWNER={skin:0xf2c999,face:'smile',scale:1,
  shirtTex:shirtTex('#4a8cf0',(g,w,h)=>{ // blue hoodie with paw print + pocket
    g.fillStyle='#3a74d0';g.beginPath();g.roundRect(60,150,136,70,14);g.fill();
    g.fillStyle='#ffffff';g.beginPath();g.ellipse(128,92,26,22,0,0,7);g.fill();for(const [x,y] of [[92,58],[112,44],[144,44],[164,58]]){g.beginPath();g.ellipse(x,y,11,13,0,0,7);g.fill();}
    g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.moveTo(110,0);g.lineTo(104,40);g.moveTo(146,0);g.lineTo(152,40);g.stroke();}),
  sleeve:0x4a8cf0,sleeveLen:'long',armSkin:false,
  pantsTex:shirtTex('#c9a874'),shoes:0xf2f2f2,
  hair:(head)=>{const m=mat(0x6a3e1e,{r:.7});
    hairClumps(head,m,[[-.45,1.2,.32],[0,1.28,.38],[.45,1.2,.32],[-.55,1.15,-.1],[.55,1.15,-.1],[0,1.25,-.35],[-.3,1.1,-.58],[.3,1.1,-.58],[.2,1.42,.15,.7],[-.25,1.4,0,.7]],.36);}};

export const MITTENS={pose:'sit',furHex:'#a4abb8',fur:0xa4abb8,stripes:'#6f7684',belly:0xf4f4f4,eye:'#ffd23a',face:'smile',tipHex:0xf4f4f4};

export const JUDGE={pose:'sit',furHex:'#ff9a3c',fur:0xff9a3c,stripes:'#e0762a',belly:0xfff1dc,eye:'#4ac0ff',face:'smug',scale:1.1,noBelly:true,acc:judgeAcc};
