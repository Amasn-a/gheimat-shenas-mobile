// Current-run score leads; personal best is secondary, with a playable QR.
import { fa } from './fmt.js?v=yalda-v9-5';
import { BADGES, BADGE_SRC } from './views.js?v=yalda-v9-5';
import { GAME_URL, SHARE_SIZE, shareStats, shareRecordLabel } from './share-payload.mjs?v=yalda-v9-5';
export { GAME_URL };
const load=src=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src;});
const rounded=(c,x,y,w,h,r,fill,stroke)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=3;c.stroke();}};
function number(c,value,x,y,maxSize,width){let size=maxSize;const text=fa(value);do{c.font=`950 ${size}px Digikala`;if(c.measureText(text).width<=width)break;size-=2;}while(size>32);c.fillText(text,x,y);}
export async function createShareCard({score,record=score,title,badgeAssetId,streakDays=0}){
  ({score,record}=shareStats(score,record));
  await document.fonts.load('900 48px Digikala');
  const [mascot,mark,logo,qr]=await Promise.all([load('assets/yalda/basket.webp'),title&&BADGES.includes(badgeAssetId)?load(BADGE_SRC(badgeAssetId)).catch(()=>null):null,load('assets/digikala-logo.svg'),load('assets/share-qr.png')]);
  const canvas=document.createElement('canvas');canvas.width=SHARE_SIZE.width;canvas.height=SHARE_SIZE.height;
  const c=canvas.getContext('2d');
  rounded(c,0,0,1080,1920,0,'#fffaf0');
  rounded(c,10,10,1060,1900,64,'#fffaf0','#e4ceac');
  const glow=c.createRadialGradient(540,740,20,540,740,386);
  glow.addColorStop(0,'#ffda99');glow.addColorStop(1,'#fffaf0');
  c.fillStyle=glow;c.fillRect(140,335,800,800);
  ['#cb1832','#ffbc24','#00a590','#db7b28'].forEach((color,i)=>{
    for(const side of [1,-1]){
      c.save();c.translate(540+side*(388+35*Math.sin(i)),340+i*194+(side===1?64:0));
      c.rotate((i+1)*side*.7);rounded(c,-10,-21,20,42,8,color);c.restore();
    }
  });
  c.direction='rtl';c.textAlign='center';c.fillStyle='#651326';
  c.font='950 70px Digikala';c.fillText('قیمت‌شناس',540,333);
  rounded(c,276,382,528,92,46,'#ffe7ca');
  c.fillStyle='#5d1c23';c.font='850 44px Digikala';c.fillText('امتیاز این دست من',540,445);
  c.drawImage(mark||mascot,362,552,356,356);
  number(c,score,540,1152,216,650);
  c.font='900 62px Digikala';c.fillText('حدس درست',540,1236);
  c.font='900 58px Digikala';c.fillText('فکر می‌کنی بیشتر می‌زنی؟',540,1418);
  c.font='600 38px Digikala';c.fillText('بیا قیمت‌شناس بازی کنیم!',540,1492);
  c.drawImage(logo,182,1590,320,84);
  c.font='600 32px Digikala';c.fillText(shareRecordLabel(score,record)||('بهترین رکوردم '+fa(record)+'  ·  '+fa(streakDays)+' روز حضور'),343,1750,490);
  c.imageSmoothingEnabled=false;c.drawImage(qr,644,1540,252,252);c.imageSmoothingEnabled=true;
  return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('PNG export failed')),'image/png'));
}
