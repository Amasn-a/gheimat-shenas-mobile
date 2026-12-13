import {rewardLabel} from './reward-copy.mjs?v=20261213-yalda-1';
import {productPriceMarkup,productDiscountMarkup} from './product-pricing.mjs?v=20261213-yalda-1';
import {soundControl} from './feedback.mjs?v=20261213-yalda-1';
import {I} from './icons.js?v=20261213-yalda-1';
import {fa,esc} from './fmt.js?v=20261213-yalda-1';
const svg=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const trophy=svg('<path d="M7 3h10v6c0 5-2 7-5 7s-5-2-5-7V3ZM7 5H3v4c0 3 2 5 5 5m9-9h4v4c0 3-2 5-5 5M12 17v4m-4 0h8"/>');
const chart=svg('<path d="M4 20V4m0 16h16M8 16v-4m5 4V8m5 8V5"/>');
const bag=svg('<path d="M5 7h14l1 14H4L5 7Zm3 1V6a4 4 0 0 1 8 0v2"/>');
const flame=svg('<path d="M13 3c1 6 6 7 6 12a7 7 0 0 1-14 0c0-3 2-5 4-7-1 4 1 5 2 4 2-2 2-5 2-9Z"/>');
const chance=svg('<path d="M4 5h16v5a2 2 0 0 0 0 4v5H4v-5a2 2 0 0 0 0-4V5Z"/><path d="M15 5v3m0 3v2m0 3v3"/>');
const empty=(title,text,icon=bag,play='')=>`<div class="m-empty m-empty--illustrated"><span class="m-empty-art" aria-hidden="true">${icon}<i></i><i></i></span><h2>${title}</h2><p>${text}</p>${play}</div>`;
const faDate=new Intl.DateTimeFormat('fa-IR',{timeZone:'Asia/Tehran',day:'numeric',month:'long',year:'numeric'});
const tierOf=i=>`y-tier-${Math.min(3,Math.max(0,i))}`;
/** «جوایز امروز»: every badge and what it pays today (opened from the rewards tab, as in the live game). */
function todayRewards(cps,h){
 const rows=cps.map((c,i)=>`<li class="${tierOf(i)}"><img src="${h.BADGE_SRC(h.badgeId(c,i))}" width="56" height="56" alt=""><div><b>${esc(c.title)}</b><small>${fa(c.requiredCorrect)} جواب درست</small></div><span class="y-today-prize">${rewardLabel(c)}</span></li>`).join('');
 return `<div class="q-scrim q-modal" data-key="today-rewards"><section class="q-sheet y-today" role="dialog" aria-modal="true" aria-labelledby="today-title"><button class="q-iconbtn q-sheet__x" data-act="rewards-today-close" aria-label="بستن جوایز امروز">${I.x}</button><h2 id="today-title">جوایز امروز</h2><ol class="y-today-list">${rows}</ol><p class="y-today-note">پایان هر دست، فقط جایزهٔ بالاترین پله‌ای که بهش رسیدی رو می‌گیری.</p><button class="q-btn q-btn--primary" data-act="rewards-today-close"><span>فهمیدم</span></button></section></div>`;
}
/** Yalda badges tab: record, a 5→20 track with the next badge, and the four tinted cards (title printed under the art). */
function badgesTab(b,cps,h){
 const record=b.record||0,max=cps.at(-1)?.requiredCorrect||20,earned=cps.filter(c=>record>=c.requiredCorrect).length,next=cps.find(c=>record<c.requiredCorrect);
 const nodes=cps.map(c=>`<li class="${record>=c.requiredCorrect?'is-done':c===next?'is-next':''}" style="--at:${(c.requiredCorrect/max*100).toFixed(2)}%"><i></i><span>${fa(c.requiredCorrect)}</span></li>`).join('');
 const cards=cps.map((c,i)=>{const got=record>=c.requiredCorrect;return `<li class="y-badge-card ${tierOf(i)} ${got?'is-earned':c===next?'is-locked is-next':'is-locked'}"><span class="y-badge-mark" ${got?'aria-label="گرفتی"':'aria-label="هنوز نگرفتی"'}>${got?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 12.5 4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>':I.lock}</span><img src="${h.BADGE_SRC(h.badgeId(c,i),!got)}" width="512" height="512" alt=""><b>${esc(c.title)}</b><small>${fa(c.requiredCorrect)} جواب درست</small></li>`;}).join('');
 return `<section class="m-panel m-badges y-badges"><div class="y-progress" role="status"><div class="y-progress-head"><div><small>بهترین رکوردت</small><b>${fa(record)} جواب درست</b></div><span class="y-progress-count">${fa(earned)} از ${fa(cps.length)} نشان</span></div><div class="y-progress-track" style="--f:${(Math.min(record,max)/max*100).toFixed(2)}%" aria-hidden="true"><span class="y-progress-fill"></span><ol>${nodes}</ol></div><p class="y-progress-next">${next?`${fa(next.requiredCorrect-record)} جواب تا «${esc(next.title)}»`:'همهٔ نشان‌های یلدا رو گرفتی!'}</p></div><ol class="m-badge-grid y-badge-grid">${cards}</ol></section>`;
}
export function renderMobileHome(v,m,h){
 const b=m.boot,cps=b.config.checkpoints,daily=b.dailyReward,history=b.rewardHistory||{items:[],totalCoins:0};
 const tab=['game','badges','rewards','products'].includes(m.appTab)?m.appTab:'game';
 const playBusy=m.tabPlayBusy||m.resumeBusy||['G01.STARTING','G01.REFRESHING','G01.QUOTA_CHECKING'].includes(v);
 const playPending=v==='G01.OPERATION_PENDING'||b.activeRun?.state==='PAYMENT_PENDING';
 const playActive=!!b.activeRun?.onThisDevice;
 const playBlocked=playBusy||playPending||m.offline||(!playActive&&b.quota.playsLeft<=0);
 const playLabel=playBusy?'داریم بازی رو آماده می‌کنیم…':playPending?'منتظر نتیجهٔ پرداخت قبلی…':m.offline?'اتصال اینترنت رو بررسی کن':playActive?'ادامهٔ دست فعلی':b.quota.playsLeft<=0?'شانس‌های امروزت تموم شده':'بریم بازی کنیم';
 const play=`<button data-act="tab-play"${playBlocked?' disabled aria-disabled="true"':''}${playBusy?' aria-busy="true"':''}>${playBusy?'<span class="q-spin" aria-hidden="true"></span>':''}${playLabel} ${I.fwd}</button>`;
 const navItems=[['game','بازی',I.home],['rewards','جوایز',I.gift],['badges','نشان‌ها',trophy],];
 const titles={game:'قیمت‌شناس',rewards:'جایزه‌های تو',badges:'نشان‌های تو',products:'کشف تخفیف‌ها'};
 const header=`<header class="m-header"><div class="m-brand"><button class="m-app-back q-iconbtn" data-act="${tab==='game'?'exit-app':'back'}" aria-label="${tab==='game'&&!m.backToOrigin?'بازگشت به دیجی‌کوین':'بازگشت به صفحهٔ قبل'}">${I.back}</button><b>قیمت‌شناس</b></div><div class="m-head-actions"><button class="m-help" data-act="guide" aria-label="راهنمای بازی">${I.help}</button>${soundControl(m.soundOn!==false)}</div></header>`;
 const sectionTitle=tab==='game'?'':`<header class="m-section-heading m-section-heading--${tab}"><h1 id="tab-title">${titles[tab]}</h1><span class="m-section-art" aria-hidden="true">${tab==='badges'?trophy:tab==='rewards'?I.gift:bag}</span></header>`;
 const nav=`<nav class="m-bottom" aria-label="ناوبری اصلی بازی">${navItems.map(([key,label,icon])=>`<button data-act="nav-${key}" data-step="tab"${tab===key?' aria-current="page"':''}><span class="m-nav-icon">${icon}</span><span>${label}</span></button>`).join('')}</nav>`;
 const quick=`<div class="m-quick" aria-label="دسترسی سریع"><button data-act="nav-badges" data-step="quick"><span class="m-quick-icon m-icon-trophy">${trophy}</span><span><b>${fa(b.record)} جواب</b><small>رکوردت</small></span></button><button data-act="nav-streak"><span class="m-quick-icon m-icon-flame">${flame}</span><span><b>${fa(daily?.streakDays||0)} روز</b><small>حضور روزانه</small></span></button><div class="m-quick-chances" role="status"><span class="m-quick-icon m-icon-chance">${chance}</span><span><b>${fa(b.quota.playsLeft)} شانس</b><small>باقی‌مانده</small></span></div></div>`;
 const exhausted=tab==='game'&&b.quota.playsLeft===0;
 const quotaBanner=exhausted?`<button class="m-quota-banner" data-act="digicoin-home" aria-label="شانس‌های امروزت تموم شد؛ برای گرفتن دیجی‌کوین بیشتر، بریم دیجی‌کوین"><img src="assets/quota-gift.svg" alt=""><span class="m-quota-copy"><b>شانس‌های امروزت تموم شد!</b><span>هنوز می‌تونی دیجی‌کوین بگیری</span><strong>بریم دیجی‌کوین ${I.fwd}</strong></span></button>`:'';
 let content='';
 if(tab==='game')content=`<section class="m-play" aria-labelledby="mobile-title"><div class="m-play-copy"><h1 id="mobile-title" tabindex="-1">گرون‌تره<br>یا <span>ارزون‌تر؟</span></h1></div><span class="y-deco" aria-hidden="true"></span><div class="m-stage y-stage" aria-hidden="true"><img class="y-hero-art" src="assets/yalda/yalda-hero.webp" alt="" width="710" height="490"></div><div class="m-play-foot"><p class="m-play-line">حدس بزن، رکورد بزن، دیجی‌کوین بگیر!</p>${h.homeSheet(v,m)}</div></section>`;
 if(tab==='rewards'){
  const rows=history.items.map(r=>r.code?`<li class="b-code-reward"><span class="m-reward-coin">${I.gift}</span><div><b>${esc(r.title)}</b><small>کدت رو از همین‌جا کپی کن</small><code dir="ltr">${esc(r.code)}</code><button data-act="reward-copy" data-reward-id="${esc(r.id)}">کپی کد</button></div></li>`:`<li><span class="m-reward-coin">${h.COIN}</span><div><b>${fa(r.amount)} دیجی‌کوین</b><time datetime="${esc(r.receivedAt)}">برنده شده در ${faDate.format(new Date(r.receivedAt))}</time></div><span class="m-reward-value"><b>+${fa(r.amount)}</b></span></li>`).join('');
  content=`<section class="m-panel m-prizes"><button class="m-daily-link y-today-link" data-act="rewards-today">${I.gift}<span>جوایز امروز</span>${I.fwd}</button><div class="m-list-heading"><h2>تاریخچهٔ دریافت‌ها</h2><span>${fa(history.items.length)} جایزه</span></div>${rows?`<ol class="m-reward-list">${rows}</ol>`:empty('اولین جایزه‌ات در راهه','با جواب‌های درست، نشان و جایزه بگیر.',I.gift,play)}</section>`;
 }
 if(tab==='badges')content=badgesTab(b,cps,h);
 if(tab==='products'){
  const items=h.dealsOf(m.products),state=m.productsRetry?'error':m.historyState;
  const tiles=items.map((p,i)=>`<li class="${i===1?'b-featured':''}"><button data-act="open-product" data-link="${esc(p.link)}">${i===1?'<span class="b-featured-label">کالای ویژه</span>':''}${productDiscountMarkup(p,'m-product-discount')}<span class="m-product-art"><img src="${esc(p.imageUrl)}" alt="" loading="lazy"></span><b class="m-product-title">${esc(p.displayTitle)}</b>${productPriceMarkup(p)}<span class="m-product-go">دیدن کالا ${I.fwd}</span></button></li>`).join('');
  content=`<section class="m-panel m-products">${state==='loading'?'<div class="m-empty" role="status"><span class="q-spin"></span><p>کالاها در راهن…</p></div>':state==='error'?`<div class="m-empty"><p>کالاها بارگذاری نشدن.</p><button data-act="deals-retry"${m.productsRetry?' disabled aria-busy="true"':''}>${m.productsRetry?'<span class="q-spin"></span>':'دوباره امتحان کن'}</button></div>`:tiles?`<ol class="m-product-grid">${tiles}</ol>`:empty('کالاهای بازی اینجا جمع می‌شن','یه دست بازی کن؛ بعد کالاهایی که دیدی رو اینجا پیدا کن.',bag,play)}</section>`;
 }
 return h.page('h-home m-app',`<div class="m-shell">${header}${tab==='game'?quick:''}<main class="m-main${exhausted?' m-main--quota':''}" data-mobile-tab="${tab}"${tab!=='game'?' aria-labelledby="tab-title"':''}>${sectionTitle}${quotaBanner}${content}</main>${nav}</div>`,(m.modal||(tab==='rewards'&&m.todayRewards?todayRewards(cps,h):''))+h.toastHTML(m.toast));
}
