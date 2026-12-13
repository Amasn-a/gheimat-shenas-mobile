import {tourMarkup} from './learning-spotlight.js?v=20261213-yalda-1';
import {soundControl} from './feedback.mjs?v=20261213-yalda-1';
import {I} from './icons.js?v=20261213-yalda-1';
import {fa,esc} from './fmt.js?v=20261213-yalda-1';
import {DEMO_FIRST,DEMO_SECOND,DEMO_SECOND_PRICE} from './demo.js?v=20261213-yalda-1';
export function renderLearning(m,h){
 const phase=m.learn?.phase||'overview',c=m.config;
 const button=(text,act,secondary=false)=>`<button class="l-btn${secondary?' l-btn--secondary':''}" data-act="${act}"${m.busy?' disabled aria-busy="true"':''}>${m.busy?'<span class="q-spin"></span>':text}</button>`;
 const badges=`<ol class="l-outcome-badges y-guide-badges">${c.checkpoints.map((cp,i)=>`<li class="y-tier-${Math.min(3,i)}"><img src="${h.BADGE_SRC(h.badgeId(cp,i))}" width="512" height="512" alt=""><b>${esc(cp.title)}</b><span>${fa(cp.requiredCorrect)} جواب درست</span></li>`).join('')}</ol>`;
 const header=text=>`<header class="l-header"><button data-act="back" aria-label="بازگشت به صفحهٔ قبل">${I.back}</button><h1>${text}</h1>${soundControl(m.soundOn!==false)}</header>`;
 if(['intro','question','feedback','done'].includes(phase)){
  const answered=phase==='feedback'||phase==='done',ok=m.learn?.outcome==='correct';
  const first=DEMO_FIRST,second=DEMO_SECOND;
  const top=`<header class="q-hdr q-hdr--game"><button class="q-iconbtn" data-act="back" aria-label="بازگشت به مرحلهٔ قبل"${m.busy?' disabled aria-disabled="true"':''}>${I.back}</button><h1 class="q-hdr__t">یه دور تمرینی</h1>${soundControl(m.soundOn!==false)}</header>`;
  const decision=h.decide(answered?(ok?'ok':'no'):phase==='question'?'on':'off',answered?m.learn?.choice:null,'',first.price,'learn');
  const main=h.refCard(first,true)+h.cmpCard(second,answered?(ok?'ok':'no'):'hidden',answered?DEMO_SECOND_PRICE:0,false,decision);
  const coach=phase==='intro'?tourMarkup(m.learn?.tourStep||0,0):tourMarkup(2,0,true,answered?{outcome:m.learn?.outcome,busy:!!m.busy,error:m.error}:null);
  return h.page(`q-game p-game l-practice l-coach-space l-stage-${answered?'result':phase==='question'?'choose':m.learn?.tourStep||0}`,top+`<main class="q-game__main">${main}</main>`+coach);
 }
 const rules=[['اسم و قیمت کالای اول رو ببین','کالای اول، مرجع مقایسه‌ست. اسم و قیمتش رو بخون تا قیمت کالای بعدی رو باهاش مقایسه کنی.'],['اسم و عکس کالای دوم رو ببین','قیمت کالای دوم مخفیه. با کمک عکس و اسمش تخمین بزن چقدر می‌ارزه.'],['حدس بزن گرون‌تره یا ارزون‌تر','یکی از دو دکمه رو بزن. هر جواب درست، یه امتیاز به همین دست اضافه می‌کنه.'],['جواب‌های درستت جایزه دارن','با ۵، ۱۰، ۱۵ و ۲۰ جواب درست نشان‌های یلدایی می‌گیری. پایان هر دست، جایزهٔ بالاترین نشانت (۳ دیجی‌کوین) رو می‌گیری.']];
 const steps=rules.map(([title,copy],i)=>{const open=(m.learn?.openRules||[]).includes(i);return `<li class="l-rule${open?' is-open':''}"><button data-act="learn-rule" data-step="rule-${i}" data-rule="${i}" aria-expanded="${open}" aria-controls="learning-rule-${i}"><b>${fa(i+1)}</b><span class="l-rule-title">${title}</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10m-4-4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="l-rule-copy" id="learning-rule-${i}" aria-hidden="${!open}"><div><p>${copy}</p></div></div></li>`;}).join('');
 return h.page('l-guide l-overview',header('چطور بازی کنیم؟')+`<main class="l-main"><ol class="l-steps">${steps}</ol>${badges}</main><footer class="l-footer">${m.error?`<p role="alert">${esc(m.error)}</p>`:''}${button(`${I.play}<span>یه دور تمرینی و مجانی بزنیم!</span>`,'learn-practice')}</footer>`);
}
