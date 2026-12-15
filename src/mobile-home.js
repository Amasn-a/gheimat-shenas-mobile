import {rewardLabel} from './reward-copy.mjs?v=yalda-v9-5';
import {productPriceMarkup,productDiscountMarkup} from './product-pricing.mjs?v=yalda-v9-5';
import {soundControl} from './feedback.mjs?v=yalda-v9-5';
import {I} from './icons.js?v=yalda-v9-5';
import {fa,esc} from './fmt.js?v=yalda-v9-5';
// Four crates from the same preloaded campaign illustration, in its native coordinates.
// The rack stays with the car. The final frame restores the uncut image at each seam.
const homePaykan = `<svg class="m-mascot" viewBox="0 0 1800 675" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
  <defs>
    <image id="yalda-car" href="assets/yalda/car.webp" width="1800" height="675"/>
    <clipPath id="yalda-base"><path d="M0 118H1800V675H0Z"/></clipPath>
    <clipPath id="yalda-melons"><path d="M650 0H851L883 38L876 84H881V119H650Z"/></clipPath>
    <clipPath id="yalda-fruit"><path d="M851 0H1020L1001 47L1018 85V119H880V84H875L882 38Z"/></clipPath>
    <clipPath id="yalda-herbs"><path d="M1019 0H1112L1150 85V119H1017V85L1000 47Z"/></clipPath>
    <clipPath id="yalda-bread"><path d="M1111 0H1370V119H1149V85Z"/></clipPath>
  </defs>
  <g clip-path="url(#yalda-base)"><use href="#yalda-car"/></g>
  <g class="roof-load" clip-path="url(#yalda-melons)"><use href="#yalda-car"/></g>
  <g class="roof-load" clip-path="url(#yalda-fruit)"><use href="#yalda-car"/></g>
  <g class="roof-load" clip-path="url(#yalda-herbs)"><use href="#yalda-car"/></g>
  <g class="roof-load" clip-path="url(#yalda-bread)"><use href="#yalda-car"/></g>
</svg>`;
const svg=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const trophy=svg('<path d="M7 3h10v6c0 5-2 7-5 7s-5-2-5-7V3ZM7 5H3v4c0 3 2 5 5 5m9-9h4v4c0 3-2 5-5 5M12 17v4m-4 0h8"/>');
const chart=svg('<path d="M4 20V4m0 16h16M8 16v-4m5 4V8m5 8V5"/>');
const bag=svg('<path d="M5 7h14l1 14H4L5 7Zm3 1V6a4 4 0 0 1 8 0v2"/>');
const flame=svg('<path d="M13 3c1 6 6 7 6 12a7 7 0 0 1-14 0c0-3 2-5 4-7-1 4 1 5 2 4 2-2 2-5 2-9Z"/>');
const chance=svg('<path d="M4 5h16v5a2 2 0 0 0 0 4v5H4v-5a2 2 0 0 0 0-4V5Z"/><path d="M15 5v3m0 3v2m0 3v3"/>');
const empty=(title,text,icon=bag,play='')=>`<div class="m-empty m-empty--illustrated"><span class="m-empty-art" aria-hidden="true">${icon}<i></i><i></i></span><h2>${title}</h2><p>${text}</p>${play}</div>`;
const countOf=(b,c)=>(Array.isArray(b.badgeCounts)?b.badgeCounts.find(x=>x.checkpointId===c.checkpointId)?.count:b.badgeCounts?.[c.checkpointId])||0;
export function renderMobileHome(v,m,h){
 const b=m.boot,cps=b.config.checkpoints,daily=b.dailyReward,history=b.rewardHistory||{items:[],totalCoins:0};
 const tab=['game','badges','rewards','products'].includes(m.appTab)?m.appTab:'game';
 const playBusy=m.tabPlayBusy||m.resumeBusy||['G01.STARTING','G01.REFRESHING','G01.QUOTA_CHECKING'].includes(v);
 const playPending=v==='G01.OPERATION_PENDING'||b.activeRun?.state==='PAYMENT_PENDING';
 const playActive=!!b.activeRun?.onThisDevice;
 const playBlocked=playBusy||playPending||m.offline||(!playActive&&b.quota.playsLeft<=0);
 const playLabel=playBusy?'داریم بازی رو آماده می‌کنیم…':playPending?'منتظر نتیجهٔ پرداخت قبلی…':m.offline?'اتصال اینترنت رو بررسی کن':playActive?'ادامهٔ دست فعلی':b.quota.playsLeft<=0?'شانس‌های امروزت تموم شده':'بریم بازی کنیم';
 const play=`<button data-act="tab-play"${playBlocked?' disabled aria-disabled="true"':''}${playBusy?' aria-busy="true"':''}>${playBusy?'<span class="q-spin" aria-hidden="true"></span>':''}${playLabel} ${I.fwd}</button>`;
 const navItems=[['game','بازی',I.home],['rewards','جوایز',I.gift],['badges','نشان‌ها',trophy],...(m.productsOn?[['products','کالاها',bag]]:[])];
 const titles={game:'قیمت‌شناس',rewards:'جایزه‌های تو',badges:'نشان‌های تو',products:'کشف تخفیف‌ها'};
 const header=`<header class="m-header"><div class="m-brand"><button class="m-app-back q-iconbtn" data-act="${tab==='game'?'exit-app':'back'}" aria-label="${tab==='game'&&!m.backToOrigin?'بازگشت به دیجی‌کوین':'بازگشت به صفحهٔ قبل'}">${I.back}</button><b>قیمت‌شناس</b></div><div class="m-head-actions"><button class="m-help" data-act="guide" aria-label="راهنمای بازی">${I.help}</button>${soundControl(m.soundOn!==false)}</div></header>`;
 const sectionTitle=tab==='game'?'':`<header class="m-section-heading m-section-heading--${tab}"><h1 id="tab-title">${titles[tab]}</h1><span class="m-section-art" aria-hidden="true">${tab==='badges'?trophy:tab==='rewards'?I.gift:bag}</span></header>`;
 const nav=`<nav class="m-bottom" aria-label="ناوبری اصلی بازی">${navItems.map(([key,label,icon])=>`<button data-act="nav-${key}" data-step="tab"${tab===key?' aria-current="page"':''}><span class="m-nav-icon">${icon}</span><span>${label}</span></button>`).join('')}</nav>`;
 const quick=`<div class="m-quick" aria-label="دسترسی سریع"><button data-act="nav-badges" data-step="quick"><span class="m-quick-icon m-icon-trophy">${trophy}</span><span><b>${fa(b.record)} جواب</b><small>رکوردت</small></span></button><button data-act="nav-streak"><span class="m-quick-icon m-icon-flame">${flame}</span><span><b>${fa(daily?.streakDays||0)} روز</b><small>حضور روزانه</small></span></button><div class="m-quick-chances" role="status"><span class="m-quick-icon m-icon-chance">${chance}</span><span><b>${fa(b.quota.playsLeft)} شانس</b><small>باقی‌مانده</small></span></div></div>`;
 const exhausted=tab==='game'&&b.quota.playsLeft===0;
 const quotaBanner=exhausted?`<button class="m-quota-banner" data-act="digicoin-home" aria-label="شانس‌های امروزت تموم شد؛ برای گرفتن دیجی‌کوین بیشتر، بریم دیجی‌کوین"><img src="assets/quota-gift.svg" alt=""><span class="m-quota-copy"><b>شانس‌های امروزت تموم شد!</b><span>هنوز می‌تونی دیجی‌کوین بگیری</span><strong>بریم دیجی‌کوین ${I.fwd}</strong></span></button>`:'';
 let content='';
 if(tab==='game')content=`<section class="m-play" aria-labelledby="mobile-title"><div class="m-play-copy"><h1 id="mobile-title" tabindex="-1">گرون‌تره<br>یا <span>ارزون‌تر؟</span></h1></div><div class="m-stage" aria-hidden="true"><div class="m-orbit"></div><span class="m-float m-float-up">${I.up} گرون‌تره</span>${homePaykan}<span class="m-float m-float-down">${I.down} ارزون‌تره</span></div><div class="m-play-foot"><p class="m-play-line">حدس بزن، رکورد بزن، دیجی‌کوین بگیر!</p>${h.homeSheet(v,m)}</div></section>`;
 if(tab==='rewards'){
  const rows=history.items.map(r=>r.code?`<li class="b-code-reward"><span class="m-reward-coin">${I.gift}</span><div><b>${esc(r.title)}</b><small>کدت رو از همین‌جا کپی کن</small><code dir="ltr">${esc(r.code)}</code><button data-act="reward-copy" data-reward-id="${esc(r.id)}">کپی کد</button></div></li>`:`<li><span class="m-reward-coin">${h.COIN}</span><div><b>${esc(r.title)}</b><time>${new Intl.DateTimeFormat('fa-IR',{timeZone:'Asia/Tehran',day:'numeric',month:'long'}).format(new Date(r.receivedAt))}</time></div><span class="m-reward-value"><b>+${fa(r.amount)}</b></span></li>`).join('');
  content=`<section class="m-panel m-prizes"><button class="m-daily-link" data-act="today"><span aria-hidden="true">★</span><span>جوایز امروز</span>${I.fwd}</button><div class="m-list-heading"><h2>تاریخچهٔ دریافت‌ها</h2><span>${fa(history.items.length)} جایزه</span></div>${rows?`<ol class="m-reward-list">${rows}</ol>`:empty('اولین جایزه‌ات در راهه','با جواب‌های درست، نشان و جایزه بگیر.',I.gift,play)}</section>`;
 }
 if(tab==='badges')content=`<section class="m-panel m-badges"><div class="m-personal" role="status"><span class="m-record-fire">${flame}</span><div><small>بهترین رکوردت</small><b>${fa(b.record)} <small>جواب درست</small></b></div></div><ol class="m-badge-grid">${cps.map((c,i)=>{const earned=b.record>=c.requiredCorrect,count=countOf(b,c);return `<li class="${earned?'is-earned':'is-locked'}">${earned?'':`<span class="m-badge-lock" aria-label="هنوز نگرفتی">${I.lock}</span>`}<img src="${h.BADGE_SRC(h.badgeId(c,i))}" alt="نشان ${esc(c.title)}"><small class="m-badge-threshold">${fa(c.requiredCorrect)} جواب درست</small><small class="b-badge-reward">${rewardLabel(c)}</small>${earned?`<span class="m-badge-times" dir="rtl">${fa(count)} بار</span>`:''}</li>`;}).join('')}</ol><button class="b-prizes-link" data-act="nav-rewards">کدها و جایزه‌های دریافتی رو در «جوایز» ببین ${I.fwd}</button></section>`;
 if(tab==='products'){
  const items=h.dealsOf(m.products),state=m.productsRetry?'error':m.historyState;
  const tiles=items.map((p,i)=>`<li class="${i===1?'b-featured':''}"><button data-act="open-product" data-link="${esc(p.link)}">${i===1?'<span class="b-featured-label">کالای ویژه</span>':''}${productDiscountMarkup(p,'m-product-discount')}<span class="m-product-art"><img src="${esc(p.imageUrl)}" alt="" loading="lazy"></span><b class="m-product-title">${esc(p.displayTitle)}</b>${productPriceMarkup(p)}<span class="m-product-go">دیدن کالا ${I.fwd}</span></button></li>`).join('');
  content=`<section class="m-panel m-products">${state==='loading'?'<div class="m-empty" role="status"><span class="q-spin"></span><p>کالاها در راهن…</p></div>':state==='error'?`<div class="m-empty"><p>کالاها بارگذاری نشدن.</p><button data-act="deals-retry"${m.productsRetry?' disabled aria-busy="true"':''}>${m.productsRetry?'<span class="q-spin"></span>':'دوباره امتحان کن'}</button></div>`:tiles?`<ol class="m-product-grid">${tiles}</ol>`:empty('کالاهای بازی اینجا جمع می‌شن','یه دست بازی کن؛ بعد کالاهایی که دیدی رو اینجا پیدا کن.',bag,play)}</section>`;
 }
 const today=m.today?`<div class="q-scrim q-modal y-today-layer"><section class="y-today" role="dialog" aria-modal="true" aria-labelledby="today-title">
  <header><button aria-label="بستن" data-act="today-close">${I.x}</button><h2 id="today-title">جوایز امروز</h2></header>
  <ol>${cps.map((c,i)=>`<li><img src="${h.BADGE_SRC(h.badgeId(c,i))}" alt=""><div><b>${fa(c.requiredCorrect)} جواب درست</b><small>${rewardLabel(c)}</small></div><strong>${esc(c.title)}</strong></li>`).join('')}</ol>
  <p>پایان هر دست، فقط جایزهٔ بالاترین نشانی رو که گرفتی می‌گیری.</p>
  <button class="q-btn q-btn--primary" data-act="today-close">فهمیدم</button>
 </section></div>`:'';
 return h.page('h-home m-app',`<div class="m-shell">${header}${tab==='game'?quick:''}<main class="m-main${exhausted?' m-main--quota':''}" data-mobile-tab="${tab}"${tab!=='game'?' aria-labelledby="tab-title"':''}>${sectionTitle}${quotaBanner}${content}</main>${nav}</div>`,(today||m.modal||'')+h.toastHTML(m.toast));
}
