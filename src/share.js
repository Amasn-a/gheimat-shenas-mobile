// Current-run score leads, as on the live share card.
import { fa } from './fmt.js?v=20261213-yalda-1';
import { BADGES, BADGE_SRC } from './views.js?v=20261213-yalda-1';
import { GAME_URL, SHARE_SIZE, shareStats } from './share-payload.mjs?v=20261213-yalda-1';
export { GAME_URL };
const load=src=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src;});
const rounded=(c,x,y,w,h,r,fill,stroke)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=3;c.stroke();}};
function number(c,value,x,y,maxSize,width){let size=maxSize;const text=fa(value);do{c.font=`950 ${size}px Digikala`;if(c.measureText(text).width<=width)break;size-=2;}while(size>32);c.fillText(text,x,y);}
// Yalda design v3 share card: crimson Story with a thin inner frame, the Yalda art, the score in lime and a challenge
// line, all inside the Story-safe middle of 1080×1920. A badge earned this run replaces the art and its name is printed.
export async function createShareCard({score,record=score,title,badgeAssetId,streakDays=0}){
  ({score,record}=shareStats(score,record));
  await document.fonts.load('900 48px Digikala');
  const badge=title&&BADGES.includes(badgeAssetId);
  const [hero,mark]=await Promise.all([load('assets/yalda/yalda-hero.webp'),badge?load(BADGE_SRC(badgeAssetId)).catch(()=>null):null]);
  const canvas=document.createElement('canvas');canvas.width=SHARE_SIZE.width;canvas.height=SHARE_SIZE.height;
  const c=canvas.getContext('2d');
  const bg=c.createRadialGradient(540,820,60,540,900,1150);bg.addColorStop(0,'#d4224b');bg.addColorStop(.5,'#b8193f');bg.addColorStop(1,'#7f1030');
  c.fillStyle=bg;c.fillRect(0,0,1080,1920);
  c.fillStyle='rgba(255,255,255,.028)';for(let x=0;x<1080;x+=72)c.fillRect(x,0,36,1920);
  c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=3;c.beginPath();c.roundRect(48,48,984,1824,46);c.stroke();
  c.direction='rtl';c.textAlign='center';
  c.fillStyle='#fff';c.font='950 72px Digikala';c.fillText('قیمت‌شناس',540,380);
  c.font='750 34px Digikala';c.fillStyle='#ffe3e8';c.fillText('امتیاز این دست من',540,440);
  let y;
  if(mark){
    const glow=c.createRadialGradient(540,700,20,540,700,240);glow.addColorStop(0,'rgba(255,214,90,.5)');glow.addColorStop(1,'rgba(255,214,90,0)');
    c.fillStyle=glow;c.beginPath();c.arc(540,700,240,0,Math.PI*2);c.fill();
    c.drawImage(mark,540-180,520,360,360);
    c.fillStyle='#fff';c.font='900 46px Digikala';c.fillText(`نشان «${title}»`,540,950);y=990;
  }else{
    // fade the art's crimson ground into the card, like the CSS mask on the screens
    const w=860,h=Math.round(w*hero.height/hero.width),off=document.createElement('canvas');off.width=w;off.height=h;
    const o=off.getContext('2d');o.drawImage(hero,0,0,w,h);o.globalCompositeOperation='destination-in';
    const m=o.createRadialGradient(w/2,h*.52,0,w/2,h*.52,w*.5);m.addColorStop(0,'#000');m.addColorStop(.72,'#000');m.addColorStop(1,'rgba(0,0,0,0)');
    o.save();o.translate(w/2,h*.52);o.scale(1,h/w*1.05);o.translate(-w/2,-h*.52);o.fillStyle=m;o.fillRect(-w,-h,3*w,3*h);o.restore();
    c.drawImage(off,540-w/2,500);y=500+h;
  }
  c.fillStyle='#d9e27c';number(c,score,540,y+200,250,600);
  c.font='850 50px Digikala';c.fillStyle='#fff';c.fillText('حدس درست',540,y+285);
  c.font='950 58px Digikala';c.fillText('فکر می‌کنی بیشتر می‌زنی؟',540,y+450);
  c.font='650 34px Digikala';c.fillStyle='#ffe3e8';c.fillText('بیا قیمت‌شناس بازی کنیم!',540,y+515);
  return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('PNG export failed')),'image/png'));
}
