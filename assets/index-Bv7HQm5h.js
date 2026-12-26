var Yd=Object.defineProperty;var jd=(n,e,t)=>e in n?Yd(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Q=(n,e,t)=>jd(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const wt={width:750,height:1334},E={panelSlate:"#242B38",ink:"#11131A",spotlightAmber:"#F5B73B",championYellow:"#FFD12E",crimson:"#E63946",signalGreen:"#2EE56B",cyanBrace:"#2CD3E1",cream:"#FAF6EE",orange:"#F48C25"},Ie={maxStatLevel:20,maxPermanentMasteryBonus:.2,freeTrainingsPerCycle:1,maxAdTrainingsPerCycle:2,maxRage:100,maxHype:100,hypeDamageBonus:.15,hypePrizeBonus:.2,finisherDamageMult:1.45,finisherLaunchMult:1.35,finisherNeedleSlowdown:.8,trainingDurationSec:6,faceOffDurationSec:2.4,turnBannerDurationSec:.65,playerSwingDurationSec:.28,impactRecoilDurationSec:.48,koLaunchDurationSec:1.55,playerKoFallDurationSec:1.15,repeatClearPrizeRatio:.65,defeatBaseConsolation:.2,defeatDamageConsolation:.35},Qs={ko_within_3:{type:"ko_within_3",label:"3回合内击飞对手",shortLabel:"3回合击飞 ×2"},two_perfects:{type:"two_perfects",label:"单场打出2次完美命中",shortLabel:"2次完美 ×2"},one_perfect_brace:{type:"one_perfect_brace",label:"完成1次完美硬扛",shortLabel:"完美硬扛 ×2"},finisher_ko:{type:"finisher_ko",label:"使用必杀重掌终结对手",shortLabel:"必杀终结 ×2"}},Xo={C:{buffPct:0,goldRatio:0,masteryGain:0,label:"未达标"},B:{buffPct:.08,goldRatio:.15,masteryGain:0,label:"B 级热身"},A:{buffPct:.15,goldRatio:.25,masteryGain:0,label:"A 级特训"},S:{buffPct:.22,goldRatio:.35,masteryGain:.01,label:"S 级突破"}};function Kr(n){const e=Math.max(1,Math.min(Ie.maxStatLevel,Math.floor(n)));return Math.round(120+(e-1)*48+Math.pow(e-1,1.55)*10)}function Yr(n){const e=Math.max(1,Math.min(Ie.maxStatLevel,Math.floor(n)));return Math.round(30+(e-1)*14+Math.pow(e-1,1.5)*2.8)}function jr(n){const e=Math.max(1,Math.min(Ie.maxStatLevel,Math.floor(n)));return Math.round(10+(e-1)*5)}function Ds(n){const e=Math.max(1,Math.min(Ie.maxStatLevel,Math.floor(n)));return Math.round(60*Math.pow(1.36,e-1)/10)*10}function Os(n){switch(n){case"endurance":return"耐力";case"strength":return"力量";case"speed":return"速度"}}function Ul(n){switch(n){case"endurance":return"提升最大生命、放宽硬扛完美区与减伤";case"strength":return"提升蓄力打击爆发伤害与击飞距离";case"speed":return"决定抢先手权与时机条完美区宽度"}}const _n=[{id:1,name:"街头黑市",shortName:"街头黑市",arenaAccent:"#E63946",ropeColor:"#D64545",spotlightColor:"#F5B73B"},{id:2,name:"地下拳馆",shortName:"地下拳馆",arenaAccent:"#F48C25",ropeColor:"#E0483E",spotlightColor:"#F5B73B"},{id:3,name:"国家预选赛",shortName:"国家赛",arenaAccent:"#2E86DE",ropeColor:"#2E86DE",spotlightColor:"#FFD166"},{id:4,name:"洲际大师赛",shortName:"洲际赛",arenaAccent:"#2EE56B",ropeColor:"#1E9E68",spotlightColor:"#FFE082"},{id:5,name:"世界总决赛",shortName:"总决赛",arenaAccent:"#FFD12E",ropeColor:"#C82333",spotlightColor:"#FFE57F"}],Jd=[{name:"巷口·小飞",traitBadge:"均衡新秀",traitDetail:"攻守均衡 · 入门练手",sponsor:"ko_within_3",appearance:{modelId:"slim",skinHex:"#E0A882",hairHex:"#2B211E",singletHex:"#2E4A72",trimHex:"#E63946",buildScale:.96,accessory:"headband"}},{name:"疾风·阿凯",traitBadge:"闪电手",traitDetail:"出手极快 · 耐力偏弱",sponsor:"one_perfect_brace",appearance:{modelId:"brawler",skinHex:"#DBA078",hairHex:"#3A261A",singletHex:"#1E6CC2",trimHex:"#2CD3E1",buildScale:.96,accessory:"mohawk"}},{name:"肉盾·老周",traitBadge:"铁下巴",traitDetail:"高耐力 · 出手偏慢",sponsor:"two_perfects",appearance:{modelId:"heavy",skinHex:"#DC9E74",hairHex:"#2E221A",singletHex:"#2E5E4A",trimHex:"#F48C25",buildScale:1.04,accessory:"mustache"}},{name:"夜市霸王·刀疤",traitBadge:"赛区BOSS",traitDetail:"街头霸主 · 重掌爆发",sponsor:"finisher_ko",appearance:{modelId:"boss",skinHex:"#CE8E66",hairHex:"#1A1818",singletHex:"#C42430",trimHex:"#FFD12E",buildScale:1.06,accessory:"shades"}},{name:"街霸·阿虎",traitBadge:"均衡硬汉",traitDetail:"节奏扎实 · 稳健压迫",sponsor:"ko_within_3",appearance:{modelId:"brawler",skinHex:"#D4956E",hairHex:"#221D1A",singletHex:"#4B6436",trimHex:"#E63946",buildScale:.99,accessory:"headband"}},{name:"铁臂·大壮",traitBadge:"闪电手",traitDetail:"快掌突袭 · 压迫抢攻",sponsor:"one_perfect_brace",appearance:{modelId:"slim",skinHex:"#C98C64",hairHex:"#1A1A1E",singletHex:"#2E333D",trimHex:"#FF7A1A",buildScale:1,accessory:"shades"}},{name:"铁下巴·巴克",traitBadge:"铁下巴",traitDetail:"高耐力 · 偏慢",sponsor:"ko_within_3",appearance:{modelId:"heavy",skinHex:"#E8B294",hairHex:"#7A341C",singletHex:"#A8242E",trimHex:"#FFD12E",buildScale:1.05,accessory:"none"}},{name:"拳馆之王·雷克斯",traitBadge:"赛区BOSS",traitDetail:"地下霸王 · 全能重击",sponsor:"finisher_ko",appearance:{modelId:"boss",skinHex:"#B2724E",hairHex:"#1A1A22",singletHex:"#1C5AB8",trimHex:"#2CD3E1",buildScale:1.08,accessory:"crown"}},{name:"铁拳·陈烈",traitBadge:"均衡名将",traitDetail:"攻防俱佳 · 失误率低",sponsor:"two_perfects",appearance:{modelId:"brawler",skinHex:"#E4AF8A",hairHex:"#1A1A1E",singletHex:"#C42430",trimHex:"#FFD12E",buildScale:1,accessory:"headband"}},{name:"旋风·李捷",traitBadge:"闪电手",traitDetail:"极速挥掌 · 需提速度",sponsor:"one_perfect_brace",appearance:{modelId:"slim",skinHex:"#E8B896",hairHex:"#1B2030",singletHex:"#1663B8",trimHex:"#FFD12E",buildScale:.97,accessory:"shades"}},{name:"花岗岩·老韩",traitBadge:"铁下巴",traitDetail:"铜头铁颊 · 血厚难倒",sponsor:"two_perfects",appearance:{modelId:"heavy",skinHex:"#C68B66",hairHex:"#8E95A0",singletHex:"#22559C",trimHex:"#2EE56B",buildScale:1.07,accessory:"mustache"}},{name:"全国金掌·霸岳",traitBadge:"赛区BOSS",traitDetail:"国家头号 · 重掌如雷",sponsor:"finisher_ko",appearance:{modelId:"boss",skinHex:"#C88862",hairHex:"#585E68",singletHex:"#187E52",trimHex:"#FFD12E",buildScale:1.09,accessory:"crown"}},{name:"野牛·伊万",traitBadge:"均衡巨兽",traitDetail:"重型骨架 · 沉稳发力",sponsor:"ko_within_3",appearance:{modelId:"brawler",skinHex:"#ECC0A4",hairHex:"#8B4B24",singletHex:"#572E80",trimHex:"#F48C25",buildScale:1.04,accessory:"shades"}},{name:"蝰蛇·马科斯",traitBadge:"闪电手",traitDetail:"毒蛇甩掌 · 极速抢攻",sponsor:"one_perfect_brace",appearance:{modelId:"slim",skinHex:"#B0724B",hairHex:"#181A18",singletHex:"#197B55",trimHex:"#A8F032",buildScale:.98,accessory:"shades"}},{name:"山岳·相扑郎",traitBadge:"铁下巴",traitDetail:"巨型体格 · 惊人耐力",sponsor:"two_perfects",appearance:{modelId:"heavy",skinHex:"#E0A680",hairHex:"#1A181C",singletHex:"#662E8E",trimHex:"#F5B73B",buildScale:1.11,accessory:"headband"}},{name:"洲际狂狮·维克多",traitBadge:"赛区BOSS",traitDetail:"洲际冠军 · 爆发凶猛",sponsor:"finisher_ko",appearance:{modelId:"boss",skinHex:"#DEA27C",hairHex:"#C99232",singletHex:"#6E249A",trimHex:"#FF8C24",buildScale:1.1,accessory:"crown"}},{name:"雷神·托尔森",traitBadge:"均衡传奇",traitDetail:"世界四强 · 全面压制",sponsor:"two_perfects",appearance:{modelId:"brawler",skinHex:"#ECC2A2",hairHex:"#DFB14B",singletHex:"#C48A18",trimHex:"#4CC9F0",buildScale:1.06,accessory:"headband"}},{name:"残影·卡洛斯",traitBadge:"闪电手",traitDetail:"光速反手 · 极限反应",sponsor:"one_perfect_brace",appearance:{modelId:"slim",skinHex:"#9C6444",hairHex:"#B8C4D4",singletHex:"#5E2A8E",trimHex:"#22E5F5",buildScale:1.01,accessory:"mohawk"}},{name:"钢铁巨像·泰坦",traitBadge:"铁下巴",traitDetail:"不倒防线 · 超高生命",sponsor:"ko_within_3",appearance:{modelId:"heavy",skinHex:"#8C563A",hairHex:"#141418",singletHex:"#C88B1C",trimHex:"#E63946",buildScale:1.12,accessory:"shades"}},{name:"世界掌皇·凯撒",traitBadge:"总决赛BOSS",traitDetail:"十连冠掌皇 · 终极试炼",sponsor:"finisher_ko",appearance:{modelId:"boss",skinHex:"#C78660",hairHex:"#1E1916",singletHex:"#D99B16",trimHex:"#FFD12E",buildScale:1.13,accessory:"crown"}}],$d=[{type:"balanced",hpM:1,atkM:1,spdM:1},{type:"speedster",hpM:.9,atkM:.98,spdM:1.18},{type:"iron_jaw",hpM:1.2,atkM:.96,spdM:.88},{type:"boss",hpM:1.32,atkM:1.2,spdM:1.08}],Tt=Jd.map((n,e)=>{const t=Math.floor(e/4)+1,i=e%4,s=$d[i],a=1+e*.96,r=115+(a-1)*53+Math.pow(Math.max(0,a-1),1.55)*11.5,o=24+(a-1)*13+Math.pow(Math.max(0,a-1),1.5)*2.7,l=8+(a-1)*5,c=i===3,h=Math.round(85*Math.pow(1.275,e)*(c?1.45:1)/10)*10;return{id:e+1,leagueId:t,slotInLeague:i+1,name:n.name,traitBadge:n.traitBadge,traitDetail:n.traitDetail,archetype:s.type,isBoss:c,maxHp:Math.round(r*s.hpM),attack:Math.round(o*s.atkM),speed:Math.round(l*s.spdM),firstPrize:h,repeatPrize:Math.round(h*.65/10)*10,sponsor:n.sponsor,appearance:n.appearance}});function kl(n){const e=Math.max(1,Math.min(Tt.length,Math.floor(n)));return Tt[e-1]}function Ol(n){const e=Math.max(1,Math.floor(n)),t=Tt[e*3%Tt.length],i=1+e*.12;return{...t,id:20+e,portraitId:t.id,leagueId:5,slotInLeague:4,name:`卫冕挑战者 #${e}`,traitBadge:`无尽Lv.${e}`,traitDetail:"世界级挑战者 · 极限击飞榜",isBoss:!0,maxHp:Math.round(Tt[19].maxHp*i),attack:Math.round(Tt[19].attack*(1+e*.09)),speed:Math.round(Tt[19].speed+e*3),firstPrize:Math.round(13e3*(1+e*.15)/10)*10,repeatPrize:Math.round(9e3*(1+e*.15)/10)*10}}function qt(n,e,t){return Math.max(e,Math.min(t,n))}function Za(n,e){const t=1+n.mastery.endurance+((e==null?void 0:e.stat)==="endurance"?e.pct:0),i=1+n.mastery.strength+((e==null?void 0:e.stat)==="strength"?e.pct:0),s=1+n.mastery.speed+((e==null?void 0:e.stat)==="speed"?e.pct:0);return{maxHp:Math.round(Kr(n.stats.endurance)*t),atk:Math.round(Yr(n.stats.strength)*i),spd:Math.round(jr(n.stats.speed)*s)}}function Zd(n,e){return qt(.13+(n-e)*.0025,.09,.19)}function Qd(n,e,t,i){const a=1.48-qt((n-1)/19,0,1)*.36,r=qt((e-t)*.006,-.18,.22),o=qt(a+r,.92,1.65);return i?o/Ie.finisherNeedleSlowdown:o}function eu(n,e){const t=Math.abs(qt(n,-1,1));return t<=e?{grade:"perfect",mult:1.5,rageGain:35,hypeGain:25,hitStopSec:.09}:t<=.42?{grade:"great",mult:1.15,rageGain:22,hypeGain:12,hitStopSec:.065}:t<=.72?{grade:"good",mult:.85,rageGain:14,hypeGain:5,hitStopSec:.05}:{grade:"weak",mult:.55,rageGain:8,hypeGain:0,hitStopSec:.04}}function xh(n){const e=Math.max(1,Math.floor(n));return qt(.2+(e-1)*.0045,.2,.28)}function Th(n){const e=Math.max(1,Math.floor(n));return qt(.5+(e-1)*.004,.5,.58)}function tu(n,e=1){const t=Math.abs(qt(n,-1,1)),i=xh(e),s=Th(e);return t<=i?{grade:"perfect",dmgReduction:s,rageGain:25,hypeGain:15}:t<=Math.min(.6,i+.32)?{grade:"good",dmgReduction:Math.round(s*50)/100,rageGain:12,hypeGain:5}:{grade:"miss",dmgReduction:0,rageGain:8,hypeGain:0}}function nu(n,e,t,i){return t&&e>=1||n<=3&&i===0?3:t||e>=1||n<=3?2:1}function iu(n,e,t,i,s){const a=Math.max(1,t),r=n/a,o=Math.max(0,e)/a,c=(6.5+r*16+o*11)*(i?Ie.finisherLaunchMult:1)*s;return Math.round(qt(c,5.5,48)*10)/10}function su(n,e,t){return t<=2||n.maxHp<e.attack*2.6?{stat:"endurance",tip:"建议：对手伤害高，优先强化【耐力】！"}:n.spd<e.speed?{stat:"speed",tip:"建议：对手抢了先手，优先强化【速度】！"}:{stat:"strength",tip:"建议：火力差一口气，优先强化【力量】！"}}function au(n,e){const t=n.maxHp*.45+n.atk*2.2+n.spd*2,i=e.maxHp*.45+e.attack*2.2+e.speed*2,s=t/Math.max(1,i);return s>=1.15?{label:"稳操胜券",tier:"easy"}:s>=.88?{label:"势均力敌",tier:"even"}:{label:"劲敌险战",tier:"hard"}}const es=[{id:"bare_chalk",name:"赤手镁粉",vfxTag:"特效：白粉爆散",price:0,unlockByChampion:!1,launchBonusMult:1,palmHex:"#E0A682",wrapHex:"#E0A682",trimHex:"#FAF6EE",vfxHex:"#FAF6EE",trailHex:"#FAF6EE",sparkHex:"#FFF6D8",highTier:!1,palmScale:1},{id:"boxing_wrap",name:"搏击绷带",vfxTag:"特效：疾风绷带",price:300,unlockByChampion:!1,launchBonusMult:1.05,palmHex:"#DBA07C",wrapHex:"#EFE8D8",trimHex:"#C5B89E",vfxHex:"#9EE8FF",trailHex:"#7DE2FF",sparkHex:"#E8FAFF",highTier:!1,palmScale:1.02},{id:"iron_palm",name:"钢铁战铠掌",vfxTag:"特效：钢火碎裂",price:600,unlockByChampion:!1,launchBonusMult:1.08,palmHex:"#8C624A",wrapHex:"#3B3432",trimHex:"#F48C25",vfxHex:"#FF7B29",trailHex:"#B8C6DB",sparkHex:"#FF8A2B",highTier:!0,palmScale:1.06},{id:"gold_wrap",name:"金丝龙纹缠手",vfxTag:"特效：龙纹烈焰",price:800,unlockByChampion:!1,launchBonusMult:1.1,palmHex:"#DDA17A",wrapHex:"#9E1F28",trimHex:"#FFD12E",vfxHex:"#FFD12E",trailHex:"#E63946",sparkHex:"#FFD12E",highTier:!0,palmScale:1.04},{id:"sumo_palm",name:"MMA狂暴拳套",vfxTag:"特效：雷鸣震波",price:1200,unlockByChampion:!1,launchBonusMult:1.14,palmHex:"#E5AA84",wrapHex:"#283655",trimHex:"#E63946",vfxHex:"#FF4E5B",trailHex:"#FF4E5B",sparkHex:"#FFB547",highTier:!0,palmScale:1.12},{id:"champion_gold",name:"冠军金手",vfxTag:"特效：皇冠金爆",price:0,unlockByChampion:!0,launchBonusMult:1.2,palmHex:"#F6C744",wrapHex:"#B7222D",trimHex:"#FFF1A6",vfxHex:"#FFE24A",trailHex:"#FFD12E",sparkHex:"#FFF6B8",highTier:!0,palmScale:1.1}];function Un(n){return es.find(e=>e.id===n)??es[0]}function ru(n,e,t){const i=eu(n.cursor,n.sweetHalfWidth),s=n.finisherArmed,a=s?Ie.finisherDamageMult:1,r=n.hypeActive?1+Ie.hypeDamageBonus:1,o=n.armorHits>0,l=o&&(i.grade==="perfect"||s),c=o&&!l,h=l?1.15:c?.65:1,u=Math.max(1,Math.round(n.playerAtk*i.mult*a*r*h)),d=Math.max(0,u-n.enemyHp),f=Math.max(0,n.enemyHp-u),m=l?0:n.armorHits,v=n.opponent.isBoss&&!n.bossEnraged&&f>0&&f<=n.enemyMaxHp*.5,g=n.bossEnraged||v,p=g&&!s?8:0,_=s?0:Math.min(Ie.maxRage,n.rage+i.rageGain+p),M=Math.min(Ie.maxHype,n.hype+i.hypeGain),S=n.perfectHits+(i.grade==="perfect"?1:0),w=n.sponsorMet||n.sponsor==="two_perfects"&&S>=2||f===0&&n.sponsor==="ko_within_3"&&n.round<=3||f===0&&n.sponsor==="finisher_ko"&&s,A=l?"破甲重击!":c?"铁下巴抵挡!":s?"必杀重掌!":i.grade==="perfect"?"PERFECT!":i.grade==="great"?"GREAT!":i.grade==="good"?"GOOD":"偏弱",b=l||s||i.grade==="perfect"?E.championYellow:c?E.orange:i.grade==="great"?E.signalGreen:E.cream,x=[...n.callouts,{id:t(),text:`-${u}`,subtext:A,color:b,age:0,duration:.9,scale:l||s?1.45:i.grade==="perfect"?1.25:1}];v&&x.push({id:t(),text:"BOSS 狂暴!",subtext:"节拍加速 · 怒气+8",color:E.crimson,age:0,duration:1.15,scale:1.18});const D=f===0?.16:l||s?.14:i.hitStopSec,C=Un(e.equippedSkin),F=f===0?iu(u,d,n.enemyMaxHp,s,C.launchBonusMult):0,O=n.opponentHitsTaken+1,U=f/Math.max(1,n.enemyMaxHp),P=O>=4||U<=.34?3:O>=2||U<=.62?2:1,G=-1,q=[{type:"slap_hit",grade:i.grade,finisher:s,intensity:f===0?1.65:l||s?1.45:i.grade==="perfect"?1.25:1}];return l&&q.push({type:"armor_break",intensity:1.35}),v&&q.push({type:"boss_enrage",intensity:1.3}),{next:{...n,phase:"impact_hitstop",phaseTime:0,phaseDuration:D,hitStopRemaining:D,enemyHp:f,armorHits:m,bossEnraged:g,rage:_,finisherArmed:!1,hype:M,hypeActive:n.hypeActive||M>=Ie.maxHype,sponsorMet:w,perfectHits:S,maxSingleHit:Math.max(n.maxSingleHit,u),totalDamageDealt:n.totalDamageDealt+Math.min(u,n.enemyHp),lastAttackGrade:i.grade,lastAttackWasFinisher:s,lastDamage:u,cheekSwelling:qt(Math.max(1-U,O*.24),0,1),opponentHitsTaken:O,lastHitSide:G,bruiseStage:P,launchTargetMeters:F,koVisualProgress:0,isNewLaunchRecord:f===0&&F>e.bestLaunchMeters,hitFlash:l||s||f===0?1:i.grade==="perfect"?.88:.68,callouts:x},events:q}}function ou(n,e){const t=n.lockedBraceGrade??"miss",i=Th(n.enduranceLevel),s=t==="perfect"?i:t==="good"?Math.round(i*50)/100:0,a=t==="perfect"?25:t==="good"?12:8,r=t==="perfect"?15:t==="good"?5:0,o=Math.max(1,Math.round(n.opponent.attack*(1-s))),l=Math.max(0,n.playerHp-o),c=n.perfectBraces+(t==="perfect"?1:0),h=n.sponsorMet||n.sponsor==="one_perfect_brace"&&c>=1,u=Math.min(Ie.maxHype,n.hype+r),d=n.playerHitsTaken+1,f=l/Math.max(1,n.playerMaxHp),m=qt((.88-f)/.76,0,1);return{next:{...n,phase:"enemy_impact",phaseTime:0,phaseDuration:.55,playerHp:l,playerHitsTaken:d,playerEyeSwell:Math.max(n.playerEyeSwell,m),rage:Math.min(Ie.maxRage,n.rage+a),hype:u,hypeActive:n.hypeActive||u>=Ie.maxHype,sponsorMet:h,perfectBraces:c,lastDamage:o,hurtFlash:t==="perfect"?.38:1,callouts:[...n.callouts,{id:e(),text:`-${o}`,color:E.crimson,age:0,duration:.8,scale:1.15}]},events:[{type:"enemy_hit",grade:t,intensity:t==="miss"?1.2:.65}]}}function lu(n,e,t){const i=Za(n,n.activeBuff),s=i.spd>=e.speed,a=s?"player":"enemy";return{opponent:e,isFirstClearAttempt:!t&&e.id>n.highestClearedId,isEndless:t,phase:"turn_banner",phaseTime:0,phaseDuration:Ie.turnBannerDurationSec,round:1,playerFirst:s,activeActor:a,playerMaxHp:i.maxHp,playerHp:i.maxHp,playerDisplayHp:i.maxHp,playerAtk:i.atk,playerSpd:i.spd,enduranceLevel:n.stats.endurance,enemyMaxHp:e.maxHp,enemyHp:e.maxHp,enemyDisplayHp:e.maxHp,rage:0,finisherArmed:!1,hype:0,hypeActive:!1,sponsor:e.sponsor,sponsorMet:!1,perfectHits:0,perfectBraces:0,maxSingleHit:0,totalDamageDealt:0,cursor:-.92,cursorDir:1,sweetHalfWidth:Zd(i.spd,e.speed),braceSweetHalfWidth:xh(n.stats.endurance),armorHits:e.archetype==="iron_jaw"?1:0,bossEnraged:!1,koVisualProgress:0,braceLocked:!1,lockedBraceGrade:null,lockedBraceCursor:null,lastAttackGrade:null,lastAttackWasFinisher:!1,lastDamage:0,cheekSwelling:0,opponentHitsTaken:0,playerHitsTaken:0,lastHitSide:-1,bruiseStage:0,playerEyeSwell:0,launchTargetMeters:0,launchCurrentMeters:0,isNewLaunchRecord:!1,hitStopRemaining:0,hurtFlash:0,hitFlash:0,bannerText:s?"轮到你扇他！":"稳住！对手出掌！",callouts:[]}}function Bl(n){const e=n.activeActor==="player"?"enemy":"player",t=n.playerFirst&&e==="player"||!n.playerFirst&&e==="enemy";return{...n,round:t?n.round+1:n.round,activeActor:e,phase:"turn_banner",phaseTime:0,phaseDuration:Ie.turnBannerDurationSec,cursor:-.95,cursorDir:1,braceLocked:!1,lockedBraceGrade:null,lockedBraceCursor:null,bannerText:e==="player"?"轮到你扇他！":"稳住！对手出掌！"}}function cu(n){return n.phase!=="player_aim"||n.rage<Ie.maxRage||n.finisherArmed?{next:n,armed:!1}:{next:{...n,finisherArmed:!0},armed:!0}}function hu(n,e){if(n.phase==="player_aim")return{next:{...n,phase:"player_swing",phaseTime:0,phaseDuration:Ie.playerSwingDurationSec},events:[{type:"slap_swing",finisher:n.finisherArmed}]};if(n.phase==="enemy_windup"&&!n.braceLocked){const t=tu(n.cursor,n.enduranceLevel),i=[...n.callouts],s=[];if(t.grade==="perfect"){const a=Math.round(t.dmgReduction*100);s.push({type:"brace_perfect",grade:"perfect"}),i.push({id:e(),text:`完美硬扛 -${a}%!`,color:E.cyanBrace,age:0,duration:.75,scale:1.2})}else if(t.grade==="good"){const a=Math.round(t.dmgReduction*100);s.push({type:"brace_good",grade:"good"}),i.push({id:e(),text:`硬扛 -${a}%`,color:E.championYellow,age:0,duration:.65,scale:1})}else i.push({id:e(),text:"时机偏了!",color:E.crimson,age:0,duration:.68,scale:1.05});return{next:{...n,braceLocked:!0,lockedBraceGrade:t.grade,lockedBraceCursor:n.cursor,callouts:i},events:s}}return{next:n,events:[]}}function du(n,e,t,i,s=()=>.5){const a=Math.min(1,e*7),r={...n,playerDisplayHp:n.playerDisplayHp+(n.playerHp-n.playerDisplayHp)*a,enemyDisplayHp:n.enemyDisplayHp+(n.enemyHp-n.enemyDisplayHp)*a,hurtFlash:Math.max(0,n.hurtFlash-e*2.1),hitFlash:Math.max(0,n.hitFlash-e*3.8),callouts:n.callouts.map(l=>({...l,age:l.age+e})).filter(l=>l.age<l.duration)},o=r.phaseTime+e;switch(r.phase){case"turn_banner":if(o<r.phaseDuration)return{next:{...r,phaseTime:o},events:[],outcome:"ongoing"};if(r.activeActor==="player")return{next:{...r,phase:"player_aim",phaseTime:0,phaseDuration:0,cursor:-.92},events:[],outcome:"ongoing"};{const l=qt(1.22-(r.opponent.id-1)*.015,.92,1.22),c=r.opponent.archetype==="speedster"?.84:1,h=r.bossEnraged?.88:1,u=qt(l*c*h,.78,1.22);return{next:{...r,phase:"enemy_windup",phaseTime:0,phaseDuration:u,cursor:-1},events:[],outcome:"ongoing"}}case"player_aim":{const l=Qd(r.opponent.id,r.playerSpd,r.opponent.speed,r.finisherArmed),c=r.bossEnraged?l/1.18:l,h=Math.sin(o*Math.PI/c-Math.PI/2);return{next:{...r,phaseTime:o,cursor:h},events:[],outcome:"ongoing"}}case"player_swing":return o<r.phaseDuration?{next:{...r,phaseTime:o},events:[],outcome:"ongoing"}:{...ru(r,t,i),outcome:"ongoing"};case"impact_hitstop":return o<r.phaseDuration?{next:{...r,phaseTime:o,hitStopRemaining:r.phaseDuration-o},events:[],outcome:"ongoing"}:r.enemyHp<=0?{next:{...r,phase:"ko_launch",phaseTime:0,phaseDuration:Ie.koLaunchDurationSec,hitStopRemaining:0},events:[{type:"ko_launch",intensity:1.4}],outcome:"ongoing"}:{next:{...r,phase:"impact_recoil",phaseTime:0,phaseDuration:Ie.impactRecoilDurationSec,hitStopRemaining:0},events:[],outcome:"ongoing"};case"impact_recoil":return{next:o>=r.phaseDuration?Bl(r):{...r,phaseTime:o},events:[],outcome:"ongoing"};case"ko_launch":{const l=Math.max(.01,r.phaseDuration),c=.32,h=c/l*.18;let u;if(o<=c)u=o/l*.18;else{const m=qt((o-c)/Math.max(.01,l-c),0,1);u=h+(1-h)*(1-Math.pow(1-m,2.2))}const d=qt(u/.82,0,1),f=Math.round(r.launchTargetMeters*(1-Math.pow(1-d,2.4))*10)/10;return o>=l?{next:{...r,phaseTime:l,koVisualProgress:1,launchCurrentMeters:r.launchTargetMeters},events:[],outcome:"victory"}:{next:{...r,phaseTime:o,koVisualProgress:u,launchCurrentMeters:f},events:[],outcome:"ongoing"}}case"enemy_windup":{const l=qt(-1+o/Math.max(.01,r.phaseDuration)*2,-1,1),c=r.braceLocked&&r.lockedBraceCursor!==null?r.lockedBraceCursor:l;return o<r.phaseDuration?{next:{...r,phaseTime:o,cursor:c},events:[],outcome:"ongoing"}:{...ou(r,i),outcome:"ongoing"}}case"enemy_impact":return o<r.phaseDuration?{next:{...r,phaseTime:o},events:[],outcome:"ongoing"}:r.playerHp<=0?{next:{...r,phase:"player_ko_fall",phaseTime:0,phaseDuration:Ie.playerKoFallDurationSec},events:[{type:"player_ko",intensity:1.4}],outcome:"ongoing"}:{next:Bl(r),events:[],outcome:"ongoing"};case"player_ko_fall":return{next:{...r,phaseTime:Math.min(o,r.phaseDuration)},events:[],outcome:o>=r.phaseDuration?"defeat":"ongoing"}}}class uu{constructor(e=2654435769){Q(this,"state");this.state=e>>>0||1}getState(){return this.state>>>0}next(){let e=this.state+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}}const fu=new Set(es.map(n=>n.id)),pu=new Set(["endurance","strength","speed"]),mu=new Set(["B","A","S"]),gu=new Set(["standard","soft","off"]),bu=new Set(["high","medium","low"]);function Jr(n=20261225){return{version:1,hasStarted:!1,gold:0,stats:{endurance:1,strength:1,speed:1},mastery:{endurance:0,strength:0,speed:0},highestClearedId:0,endlessReignLevel:0,championClaimed:!1,ownedSkins:["bare_chalk"],equippedSkin:"bare_chalk",freeTrainingLeft:Ie.freeTrainingsPerCycle,adTrainingUsedCycle:0,activeBuff:null,totalWins:0,totalKos:0,bestSingleSlap:0,bestLaunchMeters:0,settings:{bgmVolume:.75,sfxVolume:1,muted:!1,shakeIntensity:"standard",quality:"high"},ftue:{doneFirstAttack:!1,doneFirstDefense:!1,doneFirstGym:!1,skipped:!1},rngState:n>>>0}}function ui(n,e,t,i){return typeof n!="number"||!Number.isFinite(n)?e:Math.max(t,Math.min(i,n))}function mn(n,e,t,i){return Math.floor(ui(n,e,t,i))}function _u(n){return JSON.stringify(n)}function vu(n){const e=Jr();if(!n||typeof n!="string")return e;try{const t=JSON.parse(n);if(!t||typeof t!="object")return e;const i=t.stats??{},s=t.mastery??{},a=t.settings??{},r=t.ftue??{},o=Array.isArray(t.ownedSkins)?t.ownedSkins.filter(d=>typeof d=="string"&&fu.has(d)):["bare_chalk"];o.includes("bare_chalk")||o.unshift("bare_chalk");const l=typeof t.equippedSkin=="string"&&o.includes(t.equippedSkin)?t.equippedSkin:"bare_chalk";let c=null;if(t.activeBuff&&typeof t.activeBuff=="object"){const d=t.activeBuff;typeof d.stat=="string"&&pu.has(d.stat)&&typeof d.grade=="string"&&mu.has(d.grade)&&(c={stat:d.stat,grade:d.grade,pct:ui(d.pct,.08,.05,.35)})}const h=typeof a.shakeIntensity=="string"&&gu.has(a.shakeIntensity)?a.shakeIntensity:"standard",u=typeof a.quality=="string"&&bu.has(a.quality)?a.quality:"high";return{version:1,hasStarted:!!t.hasStarted,gold:mn(t.gold,0,0,99999999),stats:{endurance:mn(i.endurance,1,1,Ie.maxStatLevel),strength:mn(i.strength,1,1,Ie.maxStatLevel),speed:mn(i.speed,1,1,Ie.maxStatLevel)},mastery:{endurance:ui(s.endurance,0,0,Ie.maxPermanentMasteryBonus),strength:ui(s.strength,0,0,Ie.maxPermanentMasteryBonus),speed:ui(s.speed,0,0,Ie.maxPermanentMasteryBonus)},highestClearedId:mn(t.highestClearedId,0,0,20),endlessReignLevel:mn(t.endlessReignLevel,0,0,999),championClaimed:!!t.championClaimed,ownedSkins:o,equippedSkin:l,freeTrainingLeft:mn(t.freeTrainingLeft,1,0,Ie.freeTrainingsPerCycle),adTrainingUsedCycle:mn(t.adTrainingUsedCycle,0,0,Ie.maxAdTrainingsPerCycle),activeBuff:c,totalWins:mn(t.totalWins,0,0,999999),totalKos:mn(t.totalKos,0,0,999999),bestSingleSlap:mn(t.bestSingleSlap,0,0,999999),bestLaunchMeters:ui(t.bestLaunchMeters,0,0,99.9),settings:{bgmVolume:ui(a.bgmVolume,.75,0,1),sfxVolume:ui(a.sfxVolume,1,0,1),muted:!!a.muted,shakeIntensity:h,quality:u},ftue:{doneFirstAttack:!!r.doneFirstAttack,doneFirstDefense:!!r.doneFirstDefense,doneFirstGym:!!r.doneFirstGym,skipped:!!r.skipped},rngState:mn(t.rngState,e.rngState,1,4294967295)}}catch{return e}}function Su(n,e,t){const i=e.opponent;if(t){const c=e.sponsorMet||e.sponsor==="one_perfect_brace"&&e.playerHitsTaken===0,h=e.isFirstClearAttempt||e.isEndless?i.firstPrize:i.repeatPrize,u=c?h:0,d=e.hypeActive?Math.round(h*Ie.hypePrizeBonus/10)*10:0,f=h+u+d,m=nu(e.round,e.perfectHits,c,e.playerHitsTaken),v=e.isEndless?n.highestClearedId:Math.max(n.highestClearedId,i.id),g=!n.championClaimed&&v>=Tt.length,p=g&&!n.ownedSkins.includes("champion_gold")?[...n.ownedSkins,"champion_gold"]:n.ownedSkins;return{nextSave:{...n,gold:n.gold+f,highestClearedId:v,endlessReignLevel:e.isEndless?n.endlessReignLevel+1:n.endlessReignLevel,championClaimed:n.championClaimed||g,ownedSkins:p,freeTrainingLeft:Ie.freeTrainingsPerCycle,adTrainingUsedCycle:0,totalWins:n.totalWins+1,totalKos:n.totalKos+1,bestSingleSlap:Math.max(n.bestSingleSlap,e.maxSingleHit),bestLaunchMeters:Math.max(n.bestLaunchMeters,e.launchTargetMeters)},result:{victory:!0,opponent:i,rounds:e.round,maxSingleHit:e.maxSingleHit,perfectHits:e.perfectHits,totalDamageDealt:e.totalDamageDealt,launchMeters:e.launchTargetMeters,isNewLaunchRecord:e.isNewLaunchRecord,baseGold:h,sponsorGold:u,hypeGold:d,totalGold:f,adDoubled:!1,sponsorMet:c,isFirstClear:e.isFirstClearAttempt,unlockedChampion:g,stars:m,recommendedStat:"strength",coachTip:""},nextScreen:g?"champion":"result_victory",event:{type:g?"champion_fanfare":"victory_fanfare"}}}const s=Math.min(1,e.totalDamageDealt/Math.max(1,e.enemyMaxHp)),a=e.isFirstClearAttempt||e.isEndless?i.firstPrize:i.repeatPrize,r=Math.max(20,Math.round(a*(Ie.defeatBaseConsolation+Ie.defeatDamageConsolation*s)/10)*10),o=Za(n,null),l=su(o,i,e.round);return{nextSave:{...n,gold:n.gold+r,freeTrainingLeft:Ie.freeTrainingsPerCycle,adTrainingUsedCycle:0,bestSingleSlap:Math.max(n.bestSingleSlap,e.maxSingleHit)},result:{victory:!1,opponent:i,rounds:e.round,maxSingleHit:e.maxSingleHit,perfectHits:e.perfectHits,totalDamageDealt:e.totalDamageDealt,launchMeters:0,isNewLaunchRecord:!1,baseGold:r,sponsorGold:0,hypeGold:0,totalGold:r,adDoubled:!1,sponsorMet:!1,isFirstClear:e.isFirstClearAttempt,unlockedChampion:!1,stars:1,recommendedStat:l.stat,coachTip:l.tip},nextScreen:"result_defeat",event:{type:"defeat_sting"}}}function Gl(n){return{stat:n,modeLabel:n==="strength"?"4次蓄力重拍 · 精准爆发":n==="endurance"?"5次摆锤来袭 · 迎面稳扛":"6秒极限连拍 · 越快越猛",isTimeAttack:n==="speed",timeLeft:Ie.trainingDurationSec,totalDuration:Ie.trainingDurationSec,cursor:-.9,cursorDir:1,score:0,combo:0,hits:0,maxHits:n==="speed"?999:n==="strength"?4:5,lastSwingAge:1,bagImpulse:0,finished:!1,resultGrade:null,rewardGold:0,rewardBuffPct:0,gainedMastery:!1,callouts:[]}}function Eh(n,e,t){if(t<=0)return"C";const i=e==="speed"?680:e==="strength"?400:420,s=e==="speed"?420:e==="strength"?250:260,a=e==="speed"?180:e==="strength"?130:140;return n>=i?"S":n>=s?"A":n>=a?"B":"C"}function wh(n,e){if(n==="C")return 0;const t=Xo[n];return Math.max(20,Math.round(e*t.goldRatio/5)*5)}function Mu(n,e,t){const i=n.callouts.map(u=>({...u,age:u.age+e})).filter(u=>u.age<u.duration);if(n.finished)return{next:{...n,lastSwingAge:n.lastSwingAge+e,bagImpulse:n.bagImpulse*Math.exp(-5*e),callouts:i},justFinished:!1};const s=n.stat==="speed"?Math.min(4.6,2.35+n.combo*.22):n.stat==="endurance"?1.9+n.hits*.14:1.75+n.hits*.22;let a=n.cursor+n.cursorDir*s*e,r=n.cursorDir;a>=1?(a=1,r=-1):a<=-1&&(a=-1,r=1);const o=Math.max(0,n.timeLeft-e),l=n.bagImpulse*Math.exp(-6*e),c=n.lastSwingAge+e,h=!n.isTimeAttack&&n.hits>=n.maxHits;if(o<=0||h){const u=Eh(n.score,n.stat,n.hits),d=Xo[u];return{next:{...n,timeLeft:o,cursor:a,cursorDir:r,bagImpulse:l,lastSwingAge:c,callouts:i,finished:!0,resultGrade:u,rewardGold:wh(u,t),rewardBuffPct:d.buffPct,gainedMastery:d.masteryGain>0},justFinished:!0}}return{next:{...n,timeLeft:o,cursor:a,cursorDir:r,bagImpulse:l,lastSwingAge:c,callouts:i},justFinished:!1}}function yu(n,e,t){if(n.finished)return{next:n,points:0,isPerfect:!1,justFinished:!1};const i=Math.abs(n.cursor),s=n.stat==="speed"?.25:n.stat==="endurance"?.22:.19;let a=35,r=n.stat==="endurance"?"勉强扛住":"GOOD!",o=E.orange,l=!1,c=0;if(i<=s){l=!0,c=n.combo+1;const _=n.stat==="strength"?28:n.stat==="speed"?14:18;a=(n.stat==="strength"?110:95)+(c-1)*_,r=n.stat==="endurance"?c>1?`完美稳扛 ×${c}`:"完美稳扛!":n.stat==="strength"?c>1?`重击爆发 ×${c}`:"重击爆发!":c>1?`极速连击 ×${c}`:"极速命中!",o=n.stat==="endurance"?E.cyanBrace:E.championYellow}else i<=.5&&(c=n.combo+1,a=70+(c-1)*8,r=n.stat==="endurance"?"稳住硬扛!":"GREAT!",o=E.signalGreen);const h=n.hits+1,u=n.score+a,d={id:e,text:r,color:o,age:0,duration:.72,scale:l?1.25:1},f=!n.isTimeAttack&&h>=n.maxHits;let m=n.resultGrade,v=n.rewardGold,g=n.rewardBuffPct,p=n.gainedMastery;if(f){m=Eh(u,n.stat,h);const _=Xo[m];v=wh(m,t),g=_.buffPct,p=_.masteryGain>0}return{next:{...n,score:u,combo:c,hits:h,lastSwingAge:0,bagImpulse:l?1:.65,finished:f,resultGrade:m,rewardGold:v,rewardBuffPct:g,gainedMastery:p,callouts:[...n.callouts,d]},points:a,isPerfect:l,justFinished:f}}class Ko{constructor(e){Q(this,"save");Q(this,"rng");Q(this,"screen","title");Q(this,"modal","none");Q(this,"confirmKind",null);Q(this,"adModal",null);Q(this,"selectedGymStat","strength");Q(this,"selectedLeagueId",1);Q(this,"selectedLadderOpponentId",1);Q(this,"selectedSkinId","bare_chalk");Q(this,"showcaseSwingAge",2);Q(this,"faceOffTime",0);Q(this,"pendingOpponent",null);Q(this,"pendingEndless",!1);Q(this,"matchStartBuff",null);Q(this,"training",null);Q(this,"combat",null);Q(this,"result",null);Q(this,"toast",null);Q(this,"events",[]);Q(this,"uid",1);Q(this,"elapsedTime",0);Q(this,"saveVersion",0);this.save=e??Jr(),this.rng=new uu(this.save.rngState),this.syncSelectionToFrontier()}commitSave(e){this.save=e,this.saveVersion++}getSaveVersion(){return this.saveVersion}static restore(e){return new Ko(vu(e))}serialize(){return _u({...this.save,rngState:this.rng.getState()})}drainEvents(){const e=this.events;return this.events=[],e}getFrontierOpponent(){return this.save.highestClearedId>=Tt.length?Ol(this.save.endlessReignLevel+1):kl(this.save.highestClearedId+1)}syncSelectionToFrontier(){const e=this.getFrontierOpponent();this.selectedLeagueId=e.leagueId,this.selectedLadderOpponentId=Math.min(Tt.length,e.id),this.selectedSkinId=this.save.equippedSkin}pushToast(e,t=E.championYellow){this.toast={id:this.uid++,text:e,color:t,age:0,duration:2}}computeFtueStep(){if(this.save.ftue.skipped||this.modal!=="none")return"none";if(this.screen==="combat"&&this.combat){if(!this.save.ftue.doneFirstAttack&&this.combat.phase==="player_aim")return"attack";if(!this.save.ftue.doneFirstDefense&&this.combat.phase==="enemy_windup")return"defense"}return this.screen==="gym"&&!this.save.ftue.doneFirstGym?"gym":"none"}getActiveOpponent(){return this.screen==="face_off"&&this.pendingOpponent?this.pendingOpponent:this.screen==="combat"&&this.combat?this.combat.opponent:(this.screen==="result_victory"||this.screen==="result_defeat"||this.screen==="champion")&&this.result?this.result.opponent:this.getFrontierOpponent()}getSnapshot(){return{screen:this.screen,modal:this.modal,confirmKind:this.confirmKind,adModal:this.adModal,save:this.save,frontierOpponent:this.getFrontierOpponent(),activeOpponent:this.getActiveOpponent(),selectedGymStat:this.selectedGymStat,selectedLeagueId:this.selectedLeagueId,selectedLadderOpponentId:this.selectedLadderOpponentId,selectedSkinId:this.selectedSkinId,showcaseSwingAge:this.showcaseSwingAge,faceOffTime:this.faceOffTime,training:this.training,combat:this.combat,result:this.result,ftueStep:this.computeFtueStep(),toast:this.toast,elapsedTime:this.elapsedTime}}tick(e){const t=Math.max(0,Math.min(.05,e));if(this.elapsedTime+=t,this.showcaseSwingAge+=t,this.toast){const i=this.toast.age+t;this.toast=i>=this.toast.duration?null:{...this.toast,age:i}}if(this.modal==="rewarded_ad"&&this.adModal){const i=Math.max(0,this.adModal.timeLeft-t);i<=0&&!this.adModal.completed?this.completeRewardedAd(this.adModal.kind):this.adModal={...this.adModal,timeLeft:i};return}if(this.modal==="none"){if(this.screen==="face_off"){const i=this.faceOffTime;this.faceOffTime+=t,i<.15&&this.faceOffTime>=.15&&this.events.push({type:"chalk_clap"}),this.faceOffTime>=Ie.faceOffDurationSec&&this.enterCombat();return}if(this.screen==="gym_minigame"&&this.training){const{next:i,justFinished:s}=Mu(this.training,t,this.getFrontierOpponent().firstPrize);this.training=i,s&&this.applyTrainingOutcome();return}if(this.screen==="combat"&&this.combat){const i=du(this.combat,t,this.save,()=>this.uid++,()=>this.rng.next());if(this.combat=i.next,this.events.push(...i.events),i.outcome!=="ongoing"){const s=Su(this.save,this.combat,i.outcome==="victory");this.commitSave(s.nextSave),this.matchStartBuff=null,this.combat=null,this.pendingOpponent=null,this.result=s.result,this.screen=s.nextScreen,this.events.push(s.event)}}}}dispatch(e){var t,i,s;switch(e.type){case"ENTER_HUB":this.events.push({type:"ui_click"}),this.commitSave({...this.save,hasStarted:!0}),this.combat=null,this.result=null,this.pendingOpponent=null,this.modal="none",this.screen="hub",this.syncSelectionToFrontier();return;case"OPEN_SCREEN":this.events.push({type:"ui_click"}),this.combat=null,this.result=null,this.pendingOpponent=null,this.modal="none",this.screen=e.screen,(e.screen==="hub"||e.screen==="ladder")&&this.syncSelectionToFrontier(),e.screen==="showcase"&&(this.selectedSkinId=this.save.equippedSkin);return;case"SELECT_GYM_STAT":this.events.push({type:"ui_click"}),this.selectedGymStat=e.stat;return;case"UPGRADE_STAT":this.upgradeStat(e.stat);return;case"START_TRAINING":this.startTraining(!!e.useAd);return;case"TRAINING_TAP":if(this.screen==="gym_minigame"&&this.training&&!this.training.finished){const a=yu(this.training,this.uid++,this.getFrontierOpponent().firstPrize);this.training=a.next,this.events.push({type:"train_hit",stat:this.training.stat,intensity:a.isPerfect?1.2:.8}),a.justFinished&&this.applyTrainingOutcome()}return;case"CLOSE_TRAINING_RESULT":this.events.push({type:"ui_click"}),this.training=null,this.screen="gym";return;case"SELECT_LADDER_LEAGUE":this.events.push({type:"ui_click"}),this.selectedLeagueId=Math.max(1,Math.min(5,e.leagueId)),this.selectedLadderOpponentId=(this.selectedLeagueId-1)*4+1;return;case"SELECT_LADDER_OPPONENT":this.events.push({type:"ui_click"}),this.selectedLadderOpponentId=Math.max(1,Math.min(Tt.length,e.opponentId));return;case"SELECT_SKIN":this.selectedSkinId=e.skinId,this.showcaseSwingAge=0,this.events.push({type:"skin_swing"});return;case"PREVIEW_SKIN_SWING":this.showcaseSwingAge=0,this.events.push({type:"skin_swing"});return;case"EQUIP_OR_BUY_SKIN":this.equipOrBuySkin(e.skinId);return;case"START_MATCH":this.startMatch(e.opponentId,!!e.endless);return;case"SKIP_FACE_OFF":this.screen==="face_off"&&this.enterCombat();return;case"ARM_FINISHER":if(this.screen==="combat"&&this.combat&&this.modal==="none"){const a=cu(this.combat);this.combat=a.next,a.armed&&this.events.push({type:"finisher_arm"})}return;case"COMBAT_TAP":if(this.screen==="combat"&&this.combat&&this.modal==="none"){this.combat.phase==="player_aim"&&!this.save.ftue.doneFirstAttack&&this.commitSave({...this.save,ftue:{...this.save.ftue,doneFirstAttack:!0}}),this.combat.phase==="enemy_windup"&&!this.save.ftue.doneFirstDefense&&this.commitSave({...this.save,ftue:{...this.save.ftue,doneFirstDefense:!0}});const a=hu(this.combat,()=>this.uid++);this.combat=a.next,this.events.push(...a.events)}return;case"TOGGLE_PAUSE":this.screen==="combat"&&(this.modal=this.modal==="pause"?"none":"pause");return;case"RESTART_MATCH":{const a=!!(this.combat&&this.screen==="combat"),r=((t=this.combat)==null?void 0:t.opponent)??((i=this.result)==null?void 0:i.opponent),o=((s=this.combat)==null?void 0:s.isEndless)??(r?r.id>Tt.length:!1);this.modal="none",r&&this.startMatch(r.id,o,a);return}case"OPEN_SETTINGS":this.events.push({type:"ui_click"}),this.modal="settings";return;case"CLOSE_MODAL":this.events.push({type:"ui_click"}),this.modal="none",this.confirmKind=null,this.adModal=null;return;case"UPDATE_SETTINGS":this.commitSave({...this.save,settings:{...this.save.settings,...e.patch}});return;case"TOGGLE_MUTE":this.commitSave({...this.save,settings:{...this.save.settings,muted:!this.save.settings.muted}});return;case"REQUEST_CONFIRM":this.confirmKind=e.kind,this.modal="confirm";return;case"RESOLVE_CONFIRM":this.resolveConfirm(e.confirmed);return;case"REQUEST_REWARDED_AD":this.startRewardedAd(e.kind);return;case"CANCEL_REWARDED_AD":this.modal="none",this.adModal=null,this.pushToast("已取消观看，未发放奖励",E.orange);return;case"RESULT_NEXT_OPPONENT":this.startMatch(void 0,this.save.highestClearedId>=Tt.length);return;case"RESULT_GO_GYM":this.result&&!this.result.victory&&(this.selectedGymStat=this.result.recommendedStat),this.combat=null,this.result=null,this.pendingOpponent=null,this.modal="none",this.screen="gym";return;case"SKIP_FTUE":this.commitSave({...this.save,ftue:{doneFirstAttack:!0,doneFirstDefense:!0,doneFirstGym:!0,skipped:!0}});return}}upgradeStat(e){const t=this.save.stats[e];if(t>=Ie.maxStatLevel){this.pushToast(`${Os(e)}已满级！`,E.signalGreen);return}const i=Ds(t);if(this.save.gold<i){this.pushToast(`金币不足，还差 ${i-this.save.gold}`,E.crimson);return}this.commitSave({...this.save,gold:this.save.gold-i,stats:{...this.save.stats,[e]:t+1},ftue:{...this.save.ftue,doneFirstGym:!0}}),this.events.push({type:"upgrade"}),this.pushToast(`${Os(e)}升至 Lv.${t+1}！`,E.signalGreen)}startTraining(e){if(!e&&this.save.freeTrainingLeft>0){this.commitSave({...this.save,freeTrainingLeft:this.save.freeTrainingLeft-1,ftue:{...this.save.ftue,doneFirstGym:!0}}),this.training=Gl(this.selectedGymStat),this.screen="gym_minigame";return}if(this.save.adTrainingUsedCycle>=Ie.maxAdTrainingsPerCycle){this.pushToast("本场周期广告特训次数已用完，先去打一场比赛吧！",E.orange);return}this.startRewardedAd("extra_training")}applyTrainingOutcome(){const e=this.training,t=e==null?void 0:e.resultGrade;if(!e||!t||t==="C"||e.rewardBuffPct<=0&&e.rewardGold<=0)return;const i=e.gainedMastery?Math.min(Ie.maxPermanentMasteryBonus,this.save.mastery[e.stat]+.01):this.save.mastery[e.stat],s=this.save.activeBuff,r=s&&s.stat===e.stat&&s.pct>e.rewardBuffPct?s:{stat:e.stat,pct:e.rewardBuffPct,grade:t};this.commitSave({...this.save,gold:this.save.gold+e.rewardGold,mastery:{...this.save.mastery,[e.stat]:i},activeBuff:r}),this.events.push({type:"victory_fanfare"})}equipOrBuySkin(e){const t=Un(e);if(this.save.ownedSkins.includes(e)){this.commitSave({...this.save,equippedSkin:e}),this.showcaseSwingAge=0,this.events.push({type:"skin_swing"}),this.pushToast(`已装备【${t.name}】`,E.signalGreen);return}if(t.unlockByChampion){this.pushToast("击败世界总决赛 BOSS 即可解锁！",E.spotlightAmber);return}if(this.save.gold<t.price){this.pushToast(`金币不足，还差 ${t.price-this.save.gold}`,E.crimson);return}this.commitSave({...this.save,gold:this.save.gold-t.price,ownedSkins:[...this.save.ownedSkins,e],equippedSkin:e}),this.showcaseSwingAge=0,this.events.push({type:"upgrade"}),this.pushToast(`已解锁并装备【${t.name}】！`,E.championYellow)}startMatch(e,t=!1,i=!1){let s,a=t;if(e!==void 0&&e<=Tt.length){if(e>this.save.highestClearedId+1){this.pushToast("请先击败前一位对手解锁！",E.crimson);return}s=kl(e),a=!1}else a||this.save.highestClearedId>=Tt.length?(s=Ol(this.save.endlessReignLevel+1),a=!0):s=this.getFrontierOpponent();i||(this.matchStartBuff=this.save.activeBuff),this.combat=null,this.pendingOpponent=s,this.pendingEndless=a,this.faceOffTime=0,this.result=null,this.modal="none",this.screen="face_off"}enterCombat(){const e=this.pendingOpponent??this.getFrontierOpponent(),t=this.matchStartBuff?{...this.save,activeBuff:this.matchStartBuff}:this.save;this.combat=lu(t,e,this.pendingEndless),this.save.activeBuff!==null&&this.commitSave({...this.save,activeBuff:null}),this.screen="combat"}resolveConfirm(e){const t=this.confirmKind;if(this.modal="none",this.confirmKind=null,!(!e||!t))if(t==="restart_career"||t==="reset_save"){const i=this.save.settings;this.commitSave({...Jr(this.rng.getState()),settings:i,hasStarted:t==="restart_career"}),this.combat=null,this.training=null,this.result=null,this.pendingOpponent=null,this.matchStartBuff=null,this.syncSelectionToFrontier(),this.screen=t==="restart_career"?"hub":"title",this.pushToast("存档已重置",E.championYellow)}else t==="abandon_match"&&(this.combat=null,this.result=null,this.pendingOpponent=null,this.matchStartBuff=null,this.screen="hub")}startRewardedAd(e){e==="double_result"&&(!this.result||this.result.adDoubled)||e==="extra_training"&&this.save.adTrainingUsedCycle>=Ie.maxAdTrainingsPerCycle||(this.adModal={kind:e,timeLeft:1.8,duration:1.8,completed:!1},this.modal="rewarded_ad")}completeRewardedAd(e){if(this.modal="none",this.adModal=null,e==="double_result"&&this.result&&!this.result.adDoubled){const t=this.result.totalGold;this.commitSave({...this.save,gold:this.save.gold+t}),this.result={...this.result,adDoubled:!0,totalGold:this.result.totalGold+t},this.events.push({type:"upgrade"}),this.pushToast(`奖金已翻倍！额外获得 +${t} 金币`,E.signalGreen)}else e==="extra_training"&&(this.commitSave({...this.save,adTrainingUsedCycle:this.save.adTrainingUsedCycle+1}),this.training=Gl(this.selectedGymStat),this.screen="gym_minigame")}}const Hl={boot:{uiKeys:["boot_ui_atlas","podium_top","podium_banner","title_podium_hero"],modelKeys:["slapPodium"]},combat_ui:{uiKeys:["portrait_hero","emblem_vs","burst_ko","star_gold","btn_red","btn_green","btn_cyan"],modelKeys:[]},champion:{uiKeys:["emblem_belt","emblem_trophy","skin_champion_gold"],modelKeys:[]},gym:{uiKeys:["bg_gym_underground"],modelKeys:["gymHeavyBag","gymPendulum","gymSpeedball"]},ladder:{uiKeys:["portraits_roster_atlas"],modelKeys:[]},showcase:{uiKeys:["skin_bare_chalk","skin_boxing_tape","skin_mma_gloves","skin_iron_gauntlet","skin_dragon_wraps","skin_champion_gold","fp_combat_wrapped","fp_combat_mma","fp_combat_iron","fp_combat_dragon","fp_combat_gold"],modelKeys:[]},"arena:1":{uiKeys:["bg_arena_street"],modelKeys:[]},"arena:2":{uiKeys:["bg_arena_cage"],modelKeys:[]},"arena:3":{uiKeys:["bg_arena_pro"],modelKeys:[]},"arena:4":{uiKeys:["bg_arena_championship"],modelKeys:[]},"arena:5":{uiKeys:["bg_arena_legend"],modelKeys:[]},"skin:bare_chalk":{uiKeys:[],modelKeys:[]},"skin:boxing_wrap":{uiKeys:["fp_combat_wrapped"],modelKeys:[]},"skin:sumo_palm":{uiKeys:["fp_combat_mma"],modelKeys:[]},"skin:iron_palm":{uiKeys:["fp_combat_iron"],modelKeys:[]},"skin:gold_wrap":{uiKeys:["fp_combat_dragon"],modelKeys:[]},"skin:champion_gold":{uiKeys:["fp_combat_gold"],modelKeys:[]},"fighter:slim":{uiKeys:[],modelKeys:["fighterSlim"]},"fighter:brawler":{uiKeys:[],modelKeys:["fighterBrawler"]},"fighter:heavy":{uiKeys:[],modelKeys:["fighterHeavy"]},"fighter:boss":{uiKeys:[],modelKeys:["fighterBoss"]}};function Ah(n){return`fighter:${n}`}function $r(n){return`arena:${Math.max(1,Math.min(5,Math.floor(n)))}`}function xu(n){return`skin:${n}`}function ia(n,e,t=1,i="bare_chalk"){const s=$r(t),a=Ah(e),r=xu(i);return n==="title"?["boot",s,a]:n==="hub"?["boot",s,a,r]:n==="gym"||n==="gym_minigame"?["boot","combat_ui","gym",r]:n==="ladder"?["boot","ladder",s]:n==="showcase"?["boot","combat_ui","showcase",s]:n==="champion"?["boot","combat_ui","champion",$r(5),a]:["boot","combat_ui","ladder",s,a,r]}function Tu(n,e){return e?"正在筹备世界耳光赛场...":n==="gym"||n==="gym_minigame"?"正在布置地下训练馆...":n==="ladder"?"正在载入巡回赛选手档案...":n==="showcase"?"正在陈列手掌皮肤橱窗...":n==="champion"?"正在点亮世界总冠军殿堂...":"正在迎接对手登台..."}class Rh{constructor(){Q(this,"sprites",new Map)}set(e,t){this.sprites.set(e,t)}get(e){return this.sprites.get(e)??null}has(e){return this.sprites.has(e)}getLoadedCount(){return this.sprites.size}}let Qa=new Rh;function Eu(n){Qa=n}function rn(n){return Qa.get(n)}function Gt(n,e,t,i,s,a){e.sx!==void 0&&e.sy!==void 0?n.drawImage(e.image,e.sx,e.sy,e.width,e.height,t,i,s,a):n.drawImage(e.image,t,i,s,a)}function pt(n,e,t,i,s,a,r=0){const o=Qa.get(e);if(!o||o.width<=0||o.height<=0)return!1;const l=Math.max(1,s-r*2),c=Math.max(1,a-r*2),h=Math.min(l/o.width,c/o.height),u=o.width*h,d=o.height*h;return Gt(n,o,t+(s-u)*.5,i+(a-d)*.5,u,d),!0}function Ch(n,e,t,i,s,a,r=.2){const o=Qa.get(e);if(!o||o.width<=0||o.height<=0)return!1;const l=o.sx??0,c=o.sy??0,h=o.width,u=o.height,d=Math.max(4,Math.floor(h*r)),f=Math.max(4,Math.floor(u*r)),m=Math.min(Math.floor(s*.34),Math.round(d*.52)),v=Math.min(Math.floor(a*.34),Math.round(f*.52)),g=[l,l+d,l+h-d,l+h],p=[c,c+f,c+u-f,c+u],_=[t,t+m,t+s-m,t+s],M=[i,i+v,i+a-v,i+a];for(let S=0;S<3;S++){const w=p[S+1]-p[S],A=M[S+1]-M[S];if(!(w<=0||A<=0))for(let b=0;b<3;b++){const x=g[b+1]-g[b],D=_[b+1]-_[b];x<=0||D<=0||n.drawImage(o.image,g[b],p[S],x,w,_[b],M[S],D,A)}}return!0}function ti(n,e,t,i,s){n.save(),n.beginPath(),n.roundRect(e+4,t+4,i,i,10),n.fillStyle=E.ink,n.fill(),n.beginPath(),n.roundRect(e,t,i,i,10),n.fillStyle=E.cream,n.fill(),n.lineWidth=4,n.strokeStyle=E.ink,n.stroke();const a=e+i/2,r=t+i/2;if(n.fillStyle=E.ink,n.strokeStyle=E.ink,n.lineCap="round",n.lineJoin="round",s==="back")n.lineWidth=6,n.beginPath(),n.moveTo(a+8,r-12),n.lineTo(a-8,r),n.lineTo(a+8,r+12),n.stroke();else if(s==="pause")n.fillRect(a-10,r-13,7,26),n.fillRect(a+3,r-13,7,26);else if(s==="close")n.lineWidth=6,n.beginPath(),n.moveTo(a-10,r-10),n.lineTo(a+10,r+10),n.moveTo(a+10,r-10),n.lineTo(a-10,r+10),n.stroke();else if(s==="gear"){n.lineWidth=5,n.beginPath(),n.arc(a,r,9,0,Math.PI*2),n.stroke();for(let o=0;o<8;o++){const l=o/8*Math.PI*2;n.beginPath(),n.moveTo(a+Math.cos(l)*10,r+Math.sin(l)*10),n.lineTo(a+Math.cos(l)*16,r+Math.sin(l)*16),n.stroke()}}else n.beginPath(),n.moveTo(a-14,r-6),n.lineTo(a-6,r-6),n.lineTo(a+3,r-14),n.lineTo(a+3,r+14),n.lineTo(a-6,r+6),n.lineTo(a-14,r+6),n.closePath(),n.fill(),n.lineWidth=4,n.strokeStyle=s==="mute"?E.crimson:E.ink,n.beginPath(),s==="sound"?n.arc(a+6,r,8,-.7,.7):(n.moveTo(a+8,r-7),n.lineTo(a+17,r+7),n.moveTo(a+17,r-7),n.lineTo(a+8,r+7)),n.stroke();n.restore()}function Yo(n,e,t,i,s,a){Ne(n,e,t,i,s,"#222835",E.ink,8,3.5),n.save(),pt(n,"icon_coins",e+6,t+4,s-8,s-8)||(n.beginPath(),n.arc(e+28,t+s/2,s*.36,0,Math.PI*2),n.fillStyle=E.championYellow,n.fill(),n.lineWidth=3,n.strokeStyle=E.ink,n.stroke(),Y(n,"G",e+28,t+s/2+1,19,"#8A4F00","center",0)),Y(n,a.toLocaleString("en-US"),e+i-16,t+s/2+1,26,E.cream,"right",5),n.restore()}function wn(n,e,t,i,s,a=E.championYellow){const r=i*.5;if(n.save(),n.translate(e,t),n.lineWidth=Math.max(2,i*.1),n.strokeStyle=E.ink,n.fillStyle=a,n.lineJoin="round",n.lineCap="round",s==="shield")n.beginPath(),n.moveTo(0,-r*.92),n.lineTo(r*.82,-r*.55),n.lineTo(r*.68,r*.35),n.lineTo(0,r*.95),n.lineTo(-r*.68,r*.35),n.lineTo(-r*.82,-r*.55),n.closePath(),n.fill(),n.stroke();else if(s==="palm"||s==="tap")n.beginPath(),n.moveTo(-r*.45,r*.85),n.lineTo(-r*.72,r*.12),n.lineTo(-r*.48,-r*.08),n.lineTo(-r*.34,r*.16),n.lineTo(-r*.28,-r*.82),n.lineTo(0,-r*.9),n.lineTo(r*.28,-r*.82),n.lineTo(r*.54,-r*.56),n.lineTo(r*.58,r*.25),n.lineTo(r*.34,r*.85),n.closePath(),n.fill(),n.stroke();else if(s==="bolt"||s==="warning")n.beginPath(),n.moveTo(r*.12,-r*.95),n.lineTo(-r*.58,r*.08),n.lineTo(r*.02,r*.08),n.lineTo(-r*.18,r*.95),n.lineTo(r*.58,-r*.12),n.lineTo(-r*.02,-r*.12),n.closePath(),n.fill(),n.stroke();else if(s==="lock")n.beginPath(),n.arc(0,-r*.25,r*.42,Math.PI,0),n.strokeStyle=a,n.lineWidth=Math.max(2.5,i*.14),n.stroke(),n.strokeStyle=E.ink,n.lineWidth=Math.max(2,i*.1),n.beginPath(),n.roundRect(-r*.58,-r*.15,r*1.16,r*.92,r*.18),n.fill(),n.stroke();else{n.beginPath();for(let o=0;o<10;o++){const l=o%2===0?r*.92:r*.46,c=-Math.PI/2+o*Math.PI/5;o===0?n.moveTo(Math.cos(c)*l,Math.sin(c)*l):n.lineTo(Math.cos(c)*l,Math.sin(c)*l)}n.closePath(),n.fill(),n.stroke()}n.restore()}const wu='"SlapComic", "PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif';function Y(n,e,t,i,s,a=E.cream,r="center",o=6,l=E.ink){n.save(),n.font=`900 ${s}px ${wu}`,n.textAlign=r,n.textBaseline="middle",n.lineJoin="round",o>0&&(n.lineWidth=o,n.strokeStyle=l,n.strokeText(e,t,i)),n.fillStyle=a,n.fillText(e,t,i),n.restore()}function Bs(n,e,t,i,s,a=10){n.beginPath(),n.moveTo(e+a,t),n.lineTo(e+i,t),n.lineTo(e+i-a,t+s),n.lineTo(e,t+s),n.closePath()}function Ne(n,e,t,i,s,a=E.panelSlate,r=E.ink,o=10,l=4){n.save(),Bs(n,e+5,t+6,i,s,o),n.fillStyle="rgba(10, 12, 18, 0.72)",n.fill(),Bs(n,e,t,i,s,o),n.fillStyle=a,n.fill(),n.lineWidth=l,n.strokeStyle=r,n.stroke(),n.beginPath(),n.moveTo(e+o+4,t+4),n.lineTo(e+i-6,t+4),n.strokeStyle="rgba(255,255,255,0.14)",n.lineWidth=3,n.stroke(),n.restore()}function An(n,e,t,i,s,a=E.ink){n.save(),n.fillStyle="rgba(8, 10, 16, 0.55)",n.fillRect(e+6,t+7,i,s),Ch(n,"panel_broadcast",e,t,i,s,.22)?a!==E.ink&&(n.strokeStyle=a,n.lineWidth=3.5,n.strokeRect(e+3,t+3,i-6,s-6)):Ne(n,e,t,i,s,"rgba(26, 32, 44, 0.95)",a,10,4.5),n.restore()}const zl={yellow:"btn_yellow",green:"btn_green",red:"btn_red",cyan:"btn_cyan",slate:"btn_slate",disabled:"btn_slate"};function Ze(n,e,t,i,s,a,r,o=32,l,c){if(n.save(),rn(zl[r]))r==="disabled"&&(n.globalAlpha=.58),Ch(n,zl[r],e-4,t-4,i+8,s+10,.24),n.globalAlpha=1;else{const f={yellow:["#FFE047","#F5B722"],green:["#3EF278","#1EBE56"],red:["#F24C58","#C62835"],cyan:["#47E2EE","#1BA9BE"],slate:["#394254","#222835"],disabled:["#323742","#262A33"]},[m,v]=f[r];Bs(n,e+5,t+6,i,s,10),n.fillStyle=E.ink,n.fill(),Bs(n,e,t,i,s,10);const g=n.createLinearGradient(e,t,e,t+s);g.addColorStop(0,m),g.addColorStop(1,v),n.fillStyle=g,n.fill(),n.lineWidth=4.5,n.strokeStyle=E.ink,n.stroke()}let u=e+i/2;if(c&&rn(c)){const f=Math.min(s*.58,52);pt(n,c,e+16,t+(s-f)*.5,f,f),u=e+i*.5+f*.34}const d=l?t+s*.4:t+s*.51;Y(n,a,u,d,o,r==="disabled"?"#A4ADBE":E.cream,"center",r==="disabled"?4:6),l&&Y(n,l,e+i/2,t+s*.77,Math.min(20,Math.max(15,o-16)),E.cream,"center",4),n.restore()}function dt(n,e,t,i,s,a,r=E.ink,o=3.5){n.save(),n.beginPath(),n.roundRect(e,t,i,s,s/2),n.fillStyle=a,n.fill(),n.lineWidth=o,n.strokeStyle=r,n.stroke(),n.restore()}function Au(n,e){const{width:t,height:i}=wt,s=Math.max(0,Math.min(1,e.progress));n.save(),n.fillStyle=e.isInitialBoot?"#12151E":"rgba(15, 18, 26, 0.97)",n.fillRect(-400,-400,t+800,i+800);const a=n.createRadialGradient(t/2,i*.42,30,t/2,i*.42,420);a.addColorStop(0,"rgba(245, 183, 59, 0.22)"),a.addColorStop(1,"rgba(18, 21, 30, 0)"),n.fillStyle=a,n.fillRect(0,0,t,i),e.isInitialBoot&&(Ne(n,84,340,582,134,"#242B38",E.championYellow,12,5),Y(n,"世界耳光大赛",t/2,408,76,E.championYellow,"center",11),Ne(n,200,462,350,50,E.crimson,E.ink,8,4),Y(n,"全球硬汉争霸赛",t/2,488,26,E.cream,"center",5));const r=e.isInitialBoot?680:610;Y(n,e.label,t/2,r-46,30,E.cream,"center",5);const o=95,l=t-190,c=42;Ne(n,o,r,l,c,"#1B212D",E.ink,10,4.5);const h=Math.max(18,Math.round((l-18)*s));n.save(),n.beginPath(),n.rect(o+9,r+7,h,c-14),n.clip(),n.fillStyle=E.championYellow,n.fillRect(o+9,r+7,h,c-14),n.fillStyle="rgba(255, 255, 255, 0.24)";const u=e.elapsedTime*110%36-36;for(let d=o+u;d<o+h+40;d+=36)n.beginPath(),n.moveTo(d,r+c),n.lineTo(d+14,r),n.lineTo(d+26,r),n.lineTo(d+12,r+c),n.closePath(),n.fill();n.restore(),e.errorMessage?(Y(n,e.errorMessage,t/2,r+c+44,24,E.crimson,"center",4),Ze(n,205,r+c+86,340,78,"点击重试加载","yellow",30)):(Y(n,`${Math.round(s*100)}%`,t/2,r+c+38,28,E.championYellow,"center",5),Y(n,"正在上传 3D 模型与漫画纹理至显卡",t/2,r+c+80,20,"#9FAAC0","center",3)),n.restore()}const Ru=["bg_arena_street","bg_arena_cage","bg_arena_pro","bg_arena_championship","bg_arena_legend"],Cu={fighterSlim:"./assets/models/fighter_slim.glb",fighterBrawler:"./assets/models/fighter_brawler.glb",fighterHeavy:"./assets/models/fighter_heavy.glb",fighterBoss:"./assets/models/fighter_boss.glb",slapPodium:"./assets/models/slap_podium.glb",titleBelt:"./assets/models/title_belt.glb",trophyPalm:"./assets/models/trophy_palm.glb",gymHeavyBag:"./assets/models/gym_heavy_bag.glb",gymPendulum:"./assets/models/gym_pendulum.glb",gymSpeedball:"./assets/models/gym_speedball.glb"},Vl={hub:"./assets/audio/bgm_hub.mp3",battle:"./assets/audio/bgm_battle.mp3",gym:"./assets/audio/bgm_gym.mp3",victory:"./assets/audio/stinger_victory.mp3",defeat:"./assets/audio/stinger_defeat.mp3"},Wl={ui_click:"./assets/audio/sfx_ui_click.mp3",upgrade:"./assets/audio/sfx_upgrade.mp3",chalk_clap:"./assets/audio/sfx_chalk_clap.mp3",swing:"./assets/audio/sfx_swing.mp3",finisher_arm:"./assets/audio/sfx_finisher_arm.mp3",slap_normal:"./assets/audio/sfx_slap_normal.mp3",slap_perfect:"./assets/audio/sfx_slap_perfect.mp3",slap_finisher:"./assets/audio/sfx_slap_finisher.mp3",brace_perfect:"./assets/audio/sfx_brace_perfect.mp3",enemy_hit:"./assets/audio/sfx_enemy_hit.mp3",player_ko:"./assets/audio/sfx_player_ko.mp3",ko_launch:"./assets/audio/sfx_ko_launch.mp3",crowd_cheer:"./assets/audio/sfx_crowd_cheer.mp3",bag_thud:"./assets/audio/sfx_bag_thud.mp3",speedball_pop:"./assets/audio/sfx_speedball_pop.mp3",bell_single:"./assets/audio/sfx_bell_single.mp3"};function Pu(n){return`./assets/ui/${n}.webp`}function Lu(n){return{bare_chalk:"skin_bare_chalk",boxing_wrap:"skin_boxing_tape",gold_wrap:"skin_dragon_wraps",iron_palm:"skin_iron_gauntlet",sumo_palm:"skin_mma_gloves",champion_gold:"skin_champion_gold"}[n]}function ms(n){return{bare_chalk:"fp_combat_bare",boxing_wrap:"fp_combat_wrapped",sumo_palm:"fp_combat_mma",iron_palm:"fp_combat_iron",gold_wrap:"fp_combat_dragon",champion_gold:"fp_combat_gold"}[n]}const Ki=wt.width;function sa(n,e,t,i){const s=Math.max(0,Math.min(1,e)),a=i?1.12:1;if(n==="turn_banner"){const r=1-Math.pow(1-Math.min(1,s*2.2),2);return{x:Ki+160-r*204,y:1210-r*245,rot:.35-r*.41,scaleX:1,scaleY:1,skewX:0,trailAlpha:0,ghostStrength:0,impactRing:0,alpha:1}}if(n==="player_swing"){if(s<.38){const u=1-Math.pow(1-s/.38,2);return{x:Ki-44+u*(138*a),y:965-u*165,rot:-.06+u*.58,scaleX:1-u*.22,scaleY:1+u*.08,skewX:u*.16,trailAlpha:0,ghostStrength:0,impactRing:0,alpha:1}}const r=(s-.38)/.62,o=Math.pow(r,2.65),l=Ki-44+138*a,c=Math.sin(r*Math.PI)*58,h=1-Math.sin(r*Math.PI)*.16+o*.22;return{x:l+(356-l)*o,y:800+-295*o-c,rot:.52-o*.98,scaleX:(.78+o*.46)*a,scaleY:(1.08-o*.14)*h*a,skewX:.16-o*.5,trailAlpha:Math.min(1,Math.pow(r,1.35)),ghostStrength:r>.14?Math.min(1,r*1.25):0,impactRing:r>.88?(r-.88)/.12:0,alpha:1}}if(n==="impact_hitstop")return{x:374,y:502,rot:-.48,scaleX:1.28*a,scaleY:.94*a,skewX:-.34,trailAlpha:1,ghostStrength:.95,impactRing:1,alpha:1};if(n==="impact_recoil"||n==="ko_launch"){const r=Math.min(1,s*(n==="ko_launch"?1.55:1));if(r<.38){const c=1-Math.pow(1-r/.38,2);return{x:374-c*520,y:502+c*140,rot:-.48-c*.38,scaleX:(1.28-c*.5)*a,scaleY:(.94+c*.08)*a,skewX:-.34-c*.14,trailAlpha:Math.max(0,1-c*1.15),ghostStrength:Math.max(0,.72-c*.85),impactRing:Math.max(0,1-c*3.2),alpha:Math.max(0,1-Math.max(0,(c-.52)/.48))}}const o=(r-.38)/.62,l=1-Math.pow(1-o,2.4);return{x:Ki+96-l*140,y:1265-l*300,rot:.32-l*.38,scaleX:.92+l*.08,scaleY:.92+l*.08,skewX:0,trailAlpha:0,ghostStrength:0,impactRing:0,alpha:Math.min(1,o*2.4)}}return{x:Ki-44,y:965+Math.sin(t*3.2)*8,rot:-.06+Math.sin(t*2.2)*.03,scaleX:1,scaleY:1,skewX:0,trailAlpha:0,ghostStrength:0,impactRing:0,alpha:1}}function Du(n,e,t,i,s){if(!(t.trailAlpha<=.04&&t.impactRing<=.04)){if(n.save(),t.trailAlpha>.04){const a=t.trailAlpha*(i?.98:e.highTier?.9:.76),r=[[0,i?54:40,i?"#FFD12E":e.trailHex],[-28,i?26:20,"#FAF6EE"],[34,i?20:14,e.sparkHex]];for(const[l,c,h]of r){n.save(),n.globalAlpha=a*(c>30?.85:.72),n.strokeStyle=h,n.lineWidth=c,n.lineCap="round",n.beginPath();const u=Math.min(Ki+90,t.x+420),d=t.y+150+l,f=(u+t.x)*.52,m=t.y-36+l*.6;n.moveTo(u,d),n.quadraticCurveTo(f,m,t.x-18,t.y-12+l*.5),n.stroke(),n.restore()}const o=i?12:e.highTier?9:5;for(let l=0;l<o;l++){const c=l/o,h=t.x+280*c-40,u=t.y+80*c-45+Math.sin(s*28+l*2.1)*28,d=34+l%3*22;n.strokeStyle=l%2===0?e.sparkHex:"#FAF6EE",n.globalAlpha=a*.85,n.lineWidth=l%2===0?5:3,n.beginPath(),n.moveTo(h+d,u+12),n.lineTo(h-d*.4,u-6),n.stroke()}}t.impactRing>.04&&(n.save(),n.translate(362,468),n.rotate(-.32),n.globalAlpha=t.impactRing*.92,n.strokeStyle=i?"#FFD12E":"#FAF6EE",n.lineWidth=i?10:7,n.beginPath(),n.ellipse(0,0,54+(1-t.impactRing)*76,98+(1-t.impactRing)*95,0,0,Math.PI*2),n.stroke(),n.restore()),n.restore()}}function ql(n,e,t,i,s,a){if(s<=.04)return;n.save(),n.translate(t,i),n.globalAlpha=Math.min(1,s*(e.highTier?.95:.65));const r=e.highTier?3:1;for(let l=0;l<r;l++){n.beginPath();const c=160+l*34;n.arc(85,60,c,Math.PI*.95,Math.PI*1.62),n.strokeStyle=l===1?e.sparkHex:e.trailHex,n.lineWidth=(e.highTier?22:14)-l*5,n.lineCap="round",n.stroke()}const o=e.highTier?11:4;for(let l=0;l<o;l++){const c=-2.7+l/o*2.2+Math.sin(a*24+l)*.12,h=70+l*37%120*s,u=Math.cos(c)*h,d=Math.sin(c)*h,f=e.id==="champion_gold"?14:e.highTier?11:7;n.fillStyle=l%2===0?e.sparkHex:e.trailHex,n.beginPath(),e.id==="champion_gold"||e.id==="gold_wrap"?(n.moveTo(u,d-f),n.lineTo(u+f*.35,d-f*.35),n.lineTo(u+f,d),n.lineTo(u+f*.35,d+f*.35),n.lineTo(u,d+f),n.lineTo(u-f*.35,d+f*.35),n.lineTo(u-f,d),n.lineTo(u-f*.35,d-f*.35)):e.id==="iron_palm"?(n.moveTo(u-f,d-f*.4),n.lineTo(u+f*1.1,d),n.lineTo(u-f*.4,d+f*.7)):n.arc(u,d,f*.6,0,Math.PI*2),n.closePath(),n.fill()}n.restore()}function Ph(n,e){const{width:t}=wt,i=e.elapsedTime;if(e.screen==="hub"){const s=Un(e.save.equippedSkin),a=Math.sin(i*2.1)*5;if(s.id==="bare_chalk"){const c=rn("fp_hub_left"),h=rn("fp_hub_right");n.save(),c&&Gt(n,c,-34,1060+a,210,210*(c.height/Math.max(1,c.width))),h&&Gt(n,h,t-210+34,1060-a,210,210*(h.height/Math.max(1,h.width))),n.restore();return}const r=rn(ms(s.id));if(!r)return;const o=248*Math.min(1.06,s.palmScale),l=o*(r.height/Math.max(1,r.width));n.save(),n.translate(64,1142+a),n.scale(-1,1),n.rotate(-.18),s.highTier&&(n.shadowColor=s.sparkHex,n.shadowBlur=16),Gt(n,r,-o*.5,-l*.5,o,l),n.restore(),n.save(),n.translate(t-64,1142-a),n.rotate(-.18),s.highTier&&(n.shadowColor=s.sparkHex,n.shadowBlur=16),Gt(n,r,-o*.5,-l*.5,o,l),n.restore();return}if(e.screen==="face_off"){const s=Un(e.save.equippedSkin),a=Math.min(1,e.faceOffTime/2.4),r=Math.max(0,1-Math.abs(a-.24)*5),o=148*(1-r*.78);if(s.id==="bare_chalk"){const f=rn("fp_hub_left"),m=rn("fp_hub_right");if(n.save(),f){const g=385*(f.height/Math.max(1,f.width));n.save(),n.translate(t*.5-o-125,1300-r*48),n.rotate(.24-r*.14),Gt(n,f,-385*.45,-g*.65,385,g),n.restore()}if(m){const g=385*(m.height/Math.max(1,m.width));n.save(),n.translate(t*.5+o+125,1300-r*48),n.rotate(-.24+r*.14),Gt(n,m,-385*.55,-g*.65,385,g),n.restore()}n.restore();return}const l=rn(ms(s.id));if(!l)return;const c=420*Math.min(1.06,s.palmScale),h=c*(l.height/Math.max(1,l.width)),u=1285-r*50,d=-.22-r*.18;n.save(),n.translate(t*.5-o-110,u),n.scale(-1,1),n.rotate(d),s.highTier&&(n.shadowColor=s.sparkHex,n.shadowBlur=22),Gt(n,l,-c*.5,-h*.56,c,h),n.restore(),n.save(),n.translate(t*.5+o+110,u),n.rotate(d),s.highTier&&(n.shadowColor=s.sparkHex,n.shadowBlur=22),Gt(n,l,-c*.5,-h*.56,c,h),n.restore();return}if(e.screen==="gym"||e.screen==="gym_minigame"){const s=Un(e.save.equippedSkin),a=rn(ms(s.id));if(!a)return;const r=e.training,o=r?r.stat:e.selectedGymStat,l=!!(r&&r.lastSwingAge<.24),c=l&&r?Math.sin(r.lastSwingAge/.24*Math.PI):0;if(o==="endurance"){const _=290*Math.min(1.06,s.palmScale),M=_*(a.height/Math.max(1,a.width)),S=c*46,w=c*38;c>.08&&(n.save(),n.strokeStyle="#2CD3E1",n.globalAlpha=c*.72,n.lineWidth=10,n.beginPath(),n.arc(t*.5,760,160+(1-c)*90,Math.PI*1.12,Math.PI*1.88),n.stroke(),n.restore()),n.save(),n.translate(105+w,1140-S+Math.sin(i*2.6)*5),n.scale(-1,1),n.rotate(-.34-c*.14),Gt(n,a,-_*.5,-M*.5,_,M),n.restore(),n.save(),n.translate(t-105-w,1140-S+Math.sin(i*2.6)*5),n.rotate(-.34-c*.14),Gt(n,a,-_*.5,-M*.5,_,M),n.restore();return}const h=360*Math.min(1.08,s.palmScale),u=h*(a.height/Math.max(1,a.width)),d=l&&r?Math.min(1,r.lastSwingAge/.24):0,f=l&&d<.65,m=f?d/.65:l?(d-.65)/.35:0,v=f?t+30-Math.pow(m,1.8)*440:l?t-410+m*346:t-64,g=f?890-Math.sin(m*Math.PI)*195:l?890+m*55:945+Math.sin(i*3)*6,p=f?.38-Math.pow(m,1.6)*1.48:l?-1.1+m*.96:-.14;c>.12&&ql(n,s,v+60,g-30,c,i),n.save(),n.translate(v,g),n.rotate(p),s.highTier&&(n.shadowColor=s.sparkHex,n.shadowBlur=18),Gt(n,a,-h*.52,-u*.56,h,u),n.restore();return}if(e.screen==="showcase"){const s=Un(e.selectedSkinId),a=rn(ms(s.id));if(!a)return;const r=e.showcaseSwingAge<.35?Math.sin(e.showcaseSwingAge/.35*Math.PI):0,o=Math.sin(i*2.4)*9,l=t*.67-r*115,c=515+o-r*48;r>.08&&ql(n,s,l-95,c-115,r,i);const h=490*Math.min(1.06,s.palmScale),u=h*(a.height/Math.max(1,a.width));n.save(),n.translate(l,c),n.rotate(.06+Math.sin(i*1.1)*.04-r*.36),s.highTier&&(n.shadowColor=s.sparkHex,n.shadowBlur=s.id==="champion_gold"?34:22),Gt(n,a,-h*.56,-u*.56,h,u),n.restore();return}if(e.screen==="combat"&&e.combat){const s=e.combat,a=Un(e.save.equippedSkin),r=rn(ms(a.id));if(!r)return;const o=485*Math.min(1.08,a.palmScale),l=o*(r.height/Math.max(1,r.width));if(s.phase==="enemy_windup"||s.phase==="enemy_impact"||s.phase==="player_ko_fall"||s.activeActor==="enemy"){if(s.phase!=="turn_banner"||s.phaseTime>=.22)return;const d=Math.pow(Math.min(1,s.phaseTime/.22),2);n.save(),n.globalAlpha=Math.max(0,1-d*1.15),n.translate(t-44+d*260,965+d*300),n.rotate(-.06+d*.45),Gt(n,r,-o*.52,-l*.56,o,l),n.restore();return}const c=s.phaseDuration>0?Math.min(1,s.phaseTime/s.phaseDuration):0,h=s.finisherArmed||s.lastAttackWasFinisher,u=sa(s.phase,c,i,h);if(Du(n,a,u,h,i),u.ghostStrength>.08){const d=s.phase==="player_swing"?[[.11,.28],[.22,.14]]:[[.08,.24],[.16,.12]];for(const[f,m]of d){const v=s.phase==="player_swing"?sa("player_swing",Math.max(.38,c-f),i,h):s.phase==="impact_hitstop"?sa("player_swing",Math.max(.55,1-f*1.4),i,h):sa(s.phase,Math.max(0,c-f),i,h);n.save(),n.globalAlpha=m*u.ghostStrength*u.alpha,n.translate(v.x,v.y),n.rotate(v.rot),n.transform(v.scaleX,0,v.skewX,v.scaleY,0,0),Gt(n,r,-o*.4,-l*.46,o,l),n.restore()}}u.alpha>.02&&(n.save(),n.globalAlpha=u.alpha,n.translate(u.x,u.y),n.rotate(u.rot),n.transform(u.scaleX,0,u.skewX,u.scaleY,0,0),(h||a.highTier)&&(n.shadowColor=h?"#FFD12E":a.sparkHex,n.shadowBlur=h?36:20),Gt(n,r,-o*.4,-l*.46,o,l),n.restore())}}function Iu(n,e,t){const{width:i,height:s}=wt,a=r=>{n.fillStyle=r,n.fillRect(-400,-400,i+800,s+800)};if(e.modal==="pause"&&e.combat){t.length=0,a("rgba(10, 12, 18, 0.72)"),An(n,85,340,580,620,E.ink),Ne(n,195,304,360,76,E.championYellow,E.ink,10,4.5),Y(n,"比赛暂停",i/2,343,40,E.cream,"center",7);const r=e.combat.opponent,o=_n[r.leagueId-1];Ne(n,130,412,490,94,"#1B212D",E.ink,8,3),Y(n,`${o.name} · ${r.name}`,i/2,444,28,E.cream,"center",4),Y(n,`赞助目标：${Qs[e.combat.sponsor].shortLabel}（${e.combat.sponsorMet?"已达成":"进行中"}）`,i/2,482,21,e.combat.sponsorMet?E.signalGreen:E.spotlightAmber,"center",3),Xl(n,130,530,490,"游戏音效",!e.save.settings.muted,t,"pause_mute",{type:"TOGGLE_MUTE"});const l=e.save.settings.shakeIntensity!=="off";Xl(n,130,608,490,"震屏与闪光",l,t,"pause_shake",{type:"UPDATE_SETTINGS",patch:{shakeIntensity:l?"off":"standard"}}),Ze(n,175,694,400,76,"继续比赛","yellow",34),t.push({id:"pause_resume",x:175,y:694,w:400,h:76,action:{type:"TOGGLE_PAUSE"}}),Ze(n,175,784,400,70,"重新开局","slate",30),t.push({id:"pause_restart",x:175,y:784,w:400,h:70,action:{type:"RESTART_MATCH"}}),Ze(n,175,868,400,70,"放弃返回大厅","red",30),t.push({id:"pause_quit",x:175,y:868,w:400,h:70,action:{type:"REQUEST_CONFIRM",kind:"abandon_match"}})}else if(e.modal==="settings")t.length=0,a("rgba(10, 12, 18, 0.76)"),An(n,56,330,638,650,E.ink),Ne(n,200,294,350,76,E.championYellow,E.ink,10,4.5),Y(n,"游戏设置",i/2,333,40,E.cream,"center",7),ti(n,646,304,58,"close"),t.push({id:"set_close",x:646,y:304,w:58,h:58,action:{type:"CLOSE_MODAL"}}),Kl(n,92,424,"背景音乐",e.save.settings.bgmVolume,"bgmVolume",t),Kl(n,92,514,"打击音效",e.save.settings.sfxVolume,"sfxVolume",t),Yl(n,92,608,"受击震屏闪光",[["standard","标准"],["soft","柔和"],["off","关闭"]],e.save.settings.shakeIntensity,l=>({type:"UPDATE_SETTINGS",patch:{shakeIntensity:l}}),t,"set_shake"),Yl(n,92,704,"3D 画质档位",[["high","高"],["medium","中"],["low","流畅"]],e.save.settings.quality,l=>({type:"UPDATE_SETTINGS",patch:{quality:l}}),t,"set_qual"),Ze(n,96,846,210,78,"重置存档","red",28),t.push({id:"set_reset",x:96,y:846,w:210,h:78,action:{type:"REQUEST_CONFIRM",kind:"reset_save"}}),Ze(n,326,846,328,78,"保存并返回","yellow",32),t.push({id:"set_save",x:326,y:846,w:328,h:78,action:{type:"CLOSE_MODAL"}});else if(e.modal==="confirm"&&e.confirmKind){t.length=0,a("rgba(10, 12, 18, 0.8)"),An(n,90,470,570,340,E.crimson);const r=e.confirmKind==="abandon_match"?"放弃本场比赛？":"重置全部生涯存档？",o=e.confirmKind==="abandon_match"?"退出后本场进度不计入奖励":"金币、属性等级与赛事进度将清空";Y(n,r,i/2,548,38,E.championYellow,"center",7),Y(n,o,i/2,616,24,E.cream,"center",4),Ze(n,130,686,224,78,"取消","slate",30),t.push({id:"confirm_no",x:130,y:686,w:224,h:78,action:{type:"RESOLVE_CONFIRM",confirmed:!1}}),Ze(n,396,686,224,78,"确认","red",30),t.push({id:"confirm_yes",x:396,y:686,w:224,h:78,action:{type:"RESOLVE_CONFIRM",confirmed:!0}})}else if(e.modal==="rewarded_ad"&&e.adModal){t.length=0,a("rgba(10, 12, 18, 0.86)"),An(n,84,460,582,360,E.signalGreen),Y(n,"激励视频播放中（H5 预览）",i/2,535,34,E.signalGreen,"center",6);const r=e.adModal.kind==="double_result"?"完成后立即发放双倍奖金！":"完成后立即进入额外 6 秒特训！";Y(n,r,i/2,602,24,E.cream,"center",4),Y(n,`剩余 ${e.adModal.timeLeft.toFixed(1)} 秒...`,i/2,666,36,E.championYellow,"center",6),Ze(n,235,722,280,66,"取消观看","slate",26),t.push({id:"ad_cancel",x:235,y:722,w:280,h:66,action:{type:"CANCEL_REWARDED_AD"}})}if(e.modal==="none"&&e.ftueStep!=="none")if(e.ftueStep==="gym")dt(n,98,884,554,54,"rgba(20, 24, 33, 0.94)",E.championYellow,3.5),wn(n,128,911,26,"muscle",E.championYellow),Y(n,"可花金币升级，或点绿色【免费特训】！",i/2-10,912,21,E.championYellow,"center",4),dt(n,574,892,66,38,"#343D4F",E.ink,2.5),Y(n,"跳过",607,912,17,E.cream,"center",3),t.push({id:"ftue_skip",x:568,y:884,w:80,h:54,action:{type:"SKIP_FTUE"}});else{const r=e.ftueStep==="attack",o=r?"指针到绿区点击扇出！":"指针进青绿区点击硬扛！",l=115,c=344,h=520,u=50;dt(n,l,c,h,u,"rgba(20, 24, 33, 0.94)",E.championYellow,3.5),wn(n,l+34,c+25,24,r?"tap":"shield",r?E.championYellow:E.cyanBrace),Y(n,o,l+236,c+26,22,E.championYellow,"center",4),dt(n,l+h-76,c+6,66,38,"#343D4F",E.ink,2.5),Y(n,"跳过",l+h-43,c+26,17,E.cream,"center",3),t.push({id:"ftue_skip",x:l+h-82,y:c,w:80,h:u,action:{type:"SKIP_FTUE"}})}if(e.toast){const r=e.toast.age>e.toast.duration-.35?(e.toast.duration-e.toast.age)/.35:1;n.save(),n.globalAlpha=Math.max(0,Math.min(1,r)),dt(n,120,124,510,52,"rgba(18, 22, 30, 0.95)",e.toast.color,3.5),Y(n,e.toast.text,i/2,151,24,e.toast.color,"center",4),n.restore()}}function Xl(n,e,t,i,s,a,r,o,l){Ne(n,e,t,i,62,"#1D2432",E.ink,6,3),Y(n,s,e+28,t+32,28,E.cream,"left",4),dt(n,e+i-122,t+11,102,40,a?E.signalGreen:"#4B5568",E.ink,3.5),n.beginPath(),n.arc(a?e+i-40:e+i-102,t+31,15,0,Math.PI*2),n.fillStyle=E.cream,n.fill(),n.lineWidth=3,n.strokeStyle=E.ink,n.stroke(),Y(n,a?"开":"关",a?e+i-82:e+i-58,t+32,20,E.cream,"center",4),r.push({id:o,x:e+i-132,y:t+4,w:122,h:54,action:l})}function Kl(n,e,t,i,s,a,r){Y(n,i,e,t+24,28,E.cream,"left",5);const o=e+190,l=360,c=Math.max(0,Math.min(1,s));dt(n,o,t+12,l,24,"#151923",E.ink,3.5);const h=o+16+(l-32)*c,u=Math.max(24,h-o+12);dt(n,o,t+12,Math.min(l,u),24,E.signalGreen,E.ink,3),n.beginPath(),n.arc(h,t+24,17,0,Math.PI*2),n.fillStyle=E.championYellow,n.fill(),n.lineWidth=4,n.strokeStyle=E.ink,n.stroke(),r.push({id:`slider_${a}`,x:o-12,y:t,w:l+24,h:48,action:{type:"UPDATE_SETTINGS",patch:{}},sliderField:a})}function Yl(n,e,t,i,s,a,r,o,l){Y(n,i,e,t+26,26,E.cream,"left",5);const c=e+232,h=104;for(let u=0;u<s.length;u++){const[d,f]=s[u],m=d===a,v=c+u*(h+8);dt(n,v,t+2,h,48,m?E.championYellow:"#1B212D",E.ink,3.5),Y(n,f,v+h/2,t+27,23,m?E.ink:"#C5CEDF","center",m?0:3),o.push({id:`${l}_${d}`,x:v,y:t+2,w:h,h:48,action:r(d)})}}function jl(n,e,t,i,s,a,r,o,l,c,h=!1){const u=Math.max(0,Math.min(1,a/Math.max(1,o))),d=Math.max(u,Math.min(1,r/Math.max(1,o))),f=c==="left"?10:-10;Y(n,l,c==="left"?e+12:e+i-12,t-16,26,E.cream,c==="left"?"left":"right",5),Ne(n,e,t,i,s,"#1C222D",E.ink,f,4.5);const m=i-24,v=s-14,g=e+12,p=t+7;n.save(),n.fillStyle="#0F131B",n.fillRect(g,p,m,v);const _=c==="left"?E.signalGreen:E.crimson;if(c==="left"?(n.fillStyle="#FAF0B5",n.fillRect(g,p,m*d,v),n.fillStyle=_,n.fillRect(g,p,m*u,v)):(n.fillStyle="#FAF0B5",n.fillRect(g+m*(1-d),p,m*d,v),n.fillStyle=_,n.fillRect(g+m*(1-u),p,m*u,v)),h){n.strokeStyle=E.ink,n.lineWidth=4;const M=e+i*.42;n.beginPath(),n.moveTo(M-18,t-10),n.lineTo(M,t+s*.45),n.lineTo(M+14,t+s+10),n.moveTo(M+22,t-6),n.lineTo(M,t+s*.45),n.lineTo(M-24,t+s+6),n.stroke()}n.restore(),Y(n,`${Math.max(0,Math.round(a))}/${Math.round(o)}`,c==="left"?e+16:e+i-16,t+s/2+1,24,E.cream,c==="left"?"left":"right",5)}function Zr(n,e,t,i,s,a,r,o,l){const h=-Math.PI/2-.56,u=-Math.PI/2+.56,d=M=>-Math.PI/2+M*.56;n.save(),n.beginPath(),n.arc(e,t,i+s/2+9,h-.03,u+.03),n.arc(e,t,i-s/2-9,u+.03,h-.03,!0),n.closePath(),n.fillStyle="#333C4B",n.fill(),n.lineWidth=6,n.strokeStyle=E.ink,n.stroke();const f=o==="attack"?r:Math.max(.18,Math.min(.3,r)),m=Math.min(.62,f+.32),v=o==="attack"?[[-1,-.72,E.crimson],[-.72,-.42,E.orange],[-.42,-f,E.championYellow],[-f,f,E.signalGreen],[f,.42,E.championYellow],[.42,.72,E.orange],[.72,1,E.crimson]]:[[-1,-m,"#A8202B"],[-m,-f,E.orange],[-f,f,"#2FE6AE"],[f,m,E.orange],[m,1,"#A8202B"]];for(const[M,S,w]of v)n.beginPath(),n.arc(e,t,i,d(M),d(S)),n.strokeStyle=w,n.lineWidth=s,n.lineCap="butt",n.stroke();for(const M of[-f,f]){const S=d(M);n.beginPath(),n.moveTo(e+Math.cos(S)*(i-s/2),t+Math.sin(S)*(i-s/2)),n.lineTo(e+Math.cos(S)*(i+s/2),t+Math.sin(S)*(i+s/2)),n.strokeStyle=E.cream,n.lineWidth=4,n.stroke()}o==="defense"&&Y(n,"完美硬扛",e,t-i-s*.86,22,"#2FE6AE","center",5);const g=d(Math.max(-1,Math.min(1,a))),p=!!(l!=null&&l.active),_=(l==null?void 0:l.color)??E.championYellow;n.translate(e,t),n.rotate(g+Math.PI/2),p&&(n.save(),n.strokeStyle=_,n.lineWidth=5,n.shadowColor=_,n.shadowBlur=16,n.beginPath(),n.arc(0,-i,s*.62,0,Math.PI*2),n.stroke(),n.restore()),n.beginPath(),n.moveTo(0,-(i+s*(p?.8:.72))),n.lineTo(p?15:13,-(i-s*.45)),n.lineTo(p?-15:-13,-(i-s*.45)),n.closePath(),n.fillStyle=p?_:E.cream,n.fill(),n.lineWidth=4.5,n.strokeStyle=E.ink,n.stroke(),n.beginPath(),n.arc(0,-(i-s*.38),p?13:11,0,Math.PI*2),n.fillStyle=p?E.cream:E.championYellow,n.fill(),n.stroke(),n.restore()}function Fu(n,e,t,i,s){const a=e-i/2;n.save(),n.fillStyle="#141821",n.strokeStyle=E.ink,n.lineWidth=3,n.beginPath(),n.roundRect(a,t,i,14,7),n.fill(),n.stroke();const r=Math.max(0,Math.min(1,s/100))*(i-4);if(r>2){const o=n.createLinearGradient(a,t,a+i,t);o.addColorStop(0,E.crimson),o.addColorStop(.5,E.orange),o.addColorStop(1,E.championYellow),n.fillStyle=o,n.beginPath(),n.roundRect(a+2,t+2,r,10,5),n.fill()}n.restore()}function Qr(n,e,t,i,s=E.championYellow){n.save(),n.beginPath();for(let a=0;a<10;a++){const r=a%2===0?i:i*.45,o=-Math.PI/2+a*Math.PI/5;a===0?n.moveTo(e+Math.cos(o)*r,t+Math.sin(o)*r):n.lineTo(e+Math.cos(o)*r,t+Math.sin(o)*r)}n.closePath(),n.fillStyle=s,n.fill(),n.lineWidth=4,n.strokeStyle=E.ink,n.stroke(),n.restore()}function Lh(n,e,t,i,s="#FAF6EE"){if(i<=.01)return;n.save(),n.globalAlpha=i,n.strokeStyle=s;const a=e/2,r=t*.44;for(let o=0;o<28;o++){const l=o/28*Math.PI*2;n.lineWidth=o%2===0?5:2.5,n.beginPath(),n.moveTo(a+Math.cos(l)*230,r+Math.sin(l)*230),n.lineTo(a+Math.cos(l)*760,r+Math.sin(l)*760),n.stroke()}n.restore()}const Jl={1:{x:0,y:0,w:224,h:224},2:{x:224,y:0,w:224,h:224},3:{x:448,y:0,w:224,h:224},4:{x:672,y:0,w:224,h:224},5:{x:896,y:0,w:224,h:224},6:{x:0,y:224,w:224,h:224},7:{x:224,y:224,w:224,h:224},8:{x:448,y:224,w:224,h:224},9:{x:672,y:224,w:224,h:224},10:{x:896,y:224,w:224,h:224},11:{x:0,y:448,w:224,h:224},12:{x:224,y:448,w:224,h:224},13:{x:448,y:448,w:224,h:224},14:{x:672,y:448,w:224,h:224},15:{x:896,y:448,w:224,h:224},16:{x:0,y:672,w:224,h:224},17:{x:224,y:672,w:224,h:224},18:{x:448,y:672,w:224,h:224},19:{x:672,y:672,w:224,h:224},20:{x:896,y:672,w:224,h:224}};function Dh(n,e,t,i,s){n.save(),n.beginPath(),n.roundRect(e,t,i,s,10),n.clip();const a=n.createRadialGradient(e+i/2,t+s*.4,6,e+i/2,t+s*.5,i*.72);a.addColorStop(0,"#3D6E52"),a.addColorStop(1,"#151B26"),n.fillStyle=a,n.fillRect(e,t,i,s),pt(n,"portrait_hero",e,t,i,s,2)||(n.fillStyle="#E0A682",n.beginPath(),n.arc(e+i/2,t+s*.48,Math.min(i,s)*.32,0,Math.PI*2),n.fill()),n.restore(),n.save(),n.strokeStyle=E.ink,n.lineWidth=3.5,n.beginPath(),n.roundRect(e,t,i,s,10),n.stroke(),n.restore()}function Ba(n,e,t,i,s,a,r=!1){n.save(),n.beginPath(),n.roundRect(t,i,s,a,8),n.clip();const o=_n[Math.max(0,Math.min(_n.length-1,e.leagueId-1))],l=n.createRadialGradient(t+s/2,i+a*.38,8,t+s/2,i+a*.5,s*.8);l.addColorStop(0,r?"#252A36":e.isBoss?"#B87B1B":o.arenaAccent),l.addColorStop(1,"#141822"),n.fillStyle=l,n.fillRect(t,i,s,a);const c=rn("portraits_roster_atlas"),h=e.portraitId??(Math.max(1,e.id)-1)%20+1,u=Jl[h]??Jl[1];if(c&&u){const d=Math.max(1,s-4),f=Math.max(1,a-2),m=Math.min(d/u.w,f/u.h),v=u.w*m,g=u.h*m,p=t+(s-v)*.5,_=i+(a-g);r&&(n.globalAlpha=.24),Gt(n,{image:c.image,sx:u.x,sy:u.y,width:u.w,height:u.h},p,_,v,g),n.globalAlpha=1,r&&(n.fillStyle="rgba(12, 15, 22, 0.56)",n.fillRect(t,i,s,a),wn(n,t+s/2,i+a/2,Math.min(s,a)*.34,"lock",E.spotlightAmber))}else{const d=t+s/2,f=i+a*.48,m=Math.min(s,a)/110;n.fillStyle=r?"#11131A":e.appearance.skinHex,n.strokeStyle=E.ink,n.lineWidth=3*m,n.beginPath(),n.roundRect(d-24*m,f-30*m,48*m,48*m,10*m),n.fill(),n.stroke()}n.restore()}function Nu(n,e,t,i,s,a,r=!1){n.save();const o=Lu(e.id);if(rn(o))r&&(n.globalAlpha=.55),pt(n,o,t,i,s,a,4),n.globalAlpha=1;else{const l=t+s/2,c=i+a*.46,h=Math.min(s,a)/110;n.translate(l,c),n.fillStyle=e.palmHex,n.strokeStyle=E.ink,n.lineWidth=3.5*h,n.beginPath(),n.roundRect(-18*h,-12*h,36*h,28*h,8*h),n.fill(),n.stroke()}r&&(n.fillStyle="rgba(15, 18, 25, 0.56)",n.fillRect(t,i,s,a),wn(n,t+s/2,i+a/2,Math.min(s,a)*.32,"lock",E.championYellow)),n.restore()}function Ih(n,e,t,i,s,a,r){const o=Math.max(0,Math.min(1,i));if(o<=.02&&s<=.02)return;const l=r==="standard"?1:r==="soft"?.45:.15,c=1.15+o*1.45,h=Math.pow(.5+.5*Math.sin(a*Math.PI*2*c),3)*.045*o*l,u=s*.12*l,d=Math.min(1,o+h+u),f=e*.5,m=t*.44,v=t*(.62-d*.475),g=e*(.72-d*.24),p=d*28,_=d*14;n.save(),n.beginPath(),n.rect(-500,-500,e+1e3,t+1e3),n.moveTo(f-g,m+d*12),n.bezierCurveTo(f-g*.52,m-v+p,f+g*.52,m-v+_,f+g,m+d*8),n.bezierCurveTo(f+g*.52,m+v-d*20,f-g*.52,m+v-d*14,f-g,m+d*12),n.closePath();const M=n.createRadialGradient(f,m,Math.max(24,v*.55),f,m,t*.68);M.addColorStop(0,`rgba(115, 26, 48, ${.22+d*.34})`),M.addColorStop(.36,`rgba(68, 18, 42, ${.52+d*.34})`),M.addColorStop(.7,`rgba(28, 10, 22, ${.78+d*.18})`),M.addColorStop(1,`rgba(11, 6, 12, ${.9+d*.08})`),n.fillStyle=M,n.fill("evenodd");const S=[[64+d*38,.1+d*.1],[42+d*24,.16+d*.14],[22+d*14,.24+d*.18]];n.lineJoin="round",n.lineCap="round";for(const[w,A]of S)n.beginPath(),n.moveTo(f-g,m+d*12),n.bezierCurveTo(f-g*.52,m-v+p,f+g*.52,m-v+_,f+g,m+d*8),n.bezierCurveTo(f+g*.52,m+v-d*20,f-g*.52,m+v-d*14,f-g,m+d*12),n.closePath(),n.strokeStyle=`rgba(136, 30, 52, ${A.toFixed(3)})`,n.lineWidth=w,n.stroke();if(d>.45){const w=(d-.45)/.55,A=n.createRadialGradient(f,m,v*.35,f,m,g*1.15);A.addColorStop(0,"rgba(230, 57, 70, 0)"),A.addColorStop(.72,`rgba(195, 28, 46, ${w*.22})`),A.addColorStop(1,`rgba(140, 14, 34, ${w*.46})`),n.fillStyle=A,n.fillRect(-500,-500,e+1e3,t+1e3),n.strokeStyle=`rgba(220, 42, 58, ${w*.35})`,n.lineWidth=2;for(let b=0;b<6;b++){const x=b%2===0?-1:1,D=f+x*(g*.78),C=m+(b-2.5)*26;n.beginPath(),n.moveTo(D,C),n.quadraticCurveTo(D-x*42,C+(b%3-1)*18,D-x*78,C+(b%2?12:-14)),n.stroke()}}n.restore()}function Uu(n,e,t){const i=e.combat;if(!i)return;const{width:s,height:a}=wt,r=e.save.settings.shakeIntensity==="standard"?1:e.save.settings.shakeIntensity==="soft"?.45:0;if(Ph(n,e),Ih(n,s,a,i.playerEyeSwell,i.hurtFlash,e.elapsedTime,e.save.settings.shakeIntensity),(i.hitFlash>.04||i.phase==="ko_launch")&&Lh(n,s,a,i.phase==="ko_launch"?.78:Math.min(.72,i.hitFlash*.68)),i.hitFlash>.1&&r>0&&(n.save(),n.fillStyle=`rgba(255, 232, 160, ${i.hitFlash*.3*r})`,n.fillRect(-500,-500,s+1e3,a+1e3),n.restore()),i.phase==="turn_banner"&&i.activeActor==="enemy"||i.phase==="enemy_windup"){const o=.24+.14*(.5+.5*Math.sin(e.elapsedTime*12));n.save();const l=n.createRadialGradient(s/2,a/2,s*.34,s/2,a/2,a*.66);l.addColorStop(0,"rgba(230, 57, 70, 0)"),l.addColorStop(1,`rgba(220, 32, 46, ${o})`),n.fillStyle=l,n.fillRect(-500,-500,s+1e3,a+1e3),n.restore()}if(i.hurtFlash>.05&&r>0){n.save();const o=n.createRadialGradient(s/2,a/2,s*.24,s/2,a/2,a*.65);o.addColorStop(0,"rgba(230, 57, 70, 0)"),o.addColorStop(1,`rgba(210, 25, 38, ${i.hurtFlash*.72*r})`),n.fillStyle=o,n.fillRect(-500,-500,s+1e3,a+1e3),n.restore()}if(Dh(n,16,62,66,66),jl(n,88,68,218,56,i.playerHp,i.playerDisplayHp,i.playerMaxHp,"我方耐力","left",!1),jl(n,444,68,218,56,i.enemyHp,i.enemyDisplayHp,i.enemyMaxHp,i.opponent.name,"right",i.enemyHp<=0),Ba(n,i.opponent,668,62,66,66,!1),n.save(),n.beginPath(),n.moveTo(s/2-58,42),n.lineTo(s/2+58,42),n.lineTo(s/2+50,128),n.lineTo(s/2,162),n.lineTo(s/2-50,128),n.closePath(),n.fillStyle="#2B2418",n.fill(),n.lineWidth=5,n.strokeStyle=E.championYellow,n.stroke(),Y(n,`R${i.round}`,s/2,80,40,E.championYellow,"center",6),wn(n,s/2,126,30,i.activeActor==="player"?"palm":"shield",i.activeActor==="player"?E.championYellow:E.cyanBrace),n.restore(),dt(n,232,178,286,44,i.sponsorMet?"#1B6E3A":"rgba(18, 22, 30, 0.9)",i.sponsorMet?E.signalGreen:E.ink,3),i.sponsorMet||pt(n,"icon_rage_flame",240,182,34,34),Y(n,`${i.sponsorMet?"✓ ":""}${Qs[i.sponsor].shortLabel}`,s/2+(i.sponsorMet?0:12),201,22,i.sponsorMet?E.signalGreen:E.cream,"center",4),Fu(n,s/2,230,180,i.hype),i.hypeActive&&Y(n,"全场沸腾 +15%伤!",s/2,258,19,E.championYellow,"center",4),i.phase!=="ko_launch"){if(i.armorHits>0)dt(n,488,134,232,30,"#2B4A78",E.cyanBrace,2.5),wn(n,512,149,20,"shield",E.cyanBrace),Y(n,"铁颌护甲 · 完美破防",612,150,16,E.cream,"center",3);else if(i.bossEnraged)dt(n,492,134,228,30,"#9E1A24",E.championYellow,2.5),wn(n,514,149,20,"bolt",E.championYellow),Y(n,"BOSS狂暴 · 节拍加速",614,150,16,E.championYellow,"center",3);else if(i.bruiseStage>=2){const o=i.bruiseStage>=3?"对手鼻青脸肿！":"对手脸颊红肿";dt(n,492,134,228,30,"rgba(91, 42, 122, 0.92)",E.championYellow,2.5),wn(n,516,149,18,"warning",E.championYellow),Y(n,o,616,150,17,E.cream,"center",3)}}if(ti(n,660,172,60,"pause"),t.push({id:"combat_pause",x:660,y:172,w:60,h:60,action:{type:"TOGGLE_PAUSE"}}),i.phase==="turn_banner"||i.phase==="enemy_windup"){const o=i.activeActor==="enemy";Ne(n,145,264,460,64,o?E.crimson:E.championYellow,E.ink,12,4.5),Y(n,o?"稳住！对手出掌！":"轮到你扇他！",s/2,297,32,E.cream,"center",6)}if(i.hitFlash>.2&&(i.phase==="impact_hitstop"||i.phase==="impact_recoil")){const o=i.lastAttackWasFinisher?390:i.lastAttackGrade==="perfect"?320:250,l=i.lastAttackWasFinisher?"burst_ko":"burst_impact";n.save(),n.globalAlpha=Math.min(1,i.hitFlash*1.15),pt(n,l,s/2-o/2,420-o/2,o,o);const c=i.lastAttackWasFinisher?"轰!!":i.lastAttackGrade==="perfect"?"啪!!":"啪!";Y(n,c,s/2-120,360,i.lastAttackWasFinisher?72:56,E.championYellow,"center",10),n.restore()}for(const o of i.callouts){const l=o.age/o.duration;n.save(),n.globalAlpha=Math.max(0,1-l*l);const c=430-l*92;Y(n,o.text,s/2,c,Math.round(62*o.scale),o.color,"center",9),o.subtext&&Y(n,o.subtext,s/2,c-54,Math.round(34*o.scale),E.cream,"center",6),n.restore()}if(i.phase==="ko_launch"){pt(n,"burst_ko",s/2-220,148,440,310)||(n.save(),n.translate(s/2,310),n.fillStyle=E.crimson,n.beginPath(),n.arc(0,0,130,0,Math.PI*2),n.fill(),n.restore()),Y(n,"K.O.!",s/2,310,114,E.championYellow,"center",15),Ne(n,185,434,380,66,"#E65322",E.ink,12,4.5),Y(n,`击飞 ${i.launchCurrentMeters.toFixed(1)} 米！`,s/2,468,40,E.championYellow,"center",7);return}if(i.phase==="player_ko_fall"){Y(n,"被击倒了...",s/2,420,56,E.crimson,"center",9);return}if(i.phase==="player_aim"||i.phase==="player_swing"){const c=i.rage>=Ie.maxRage,h=c?1+Math.sin(e.elapsedTime*10)*.06:1;n.save(),n.translate(86,868),n.scale(h,h),c&&pt(n,"icon_rage_flame",-68,-84,136,136),n.beginPath(),n.arc(0,0,52,0,Math.PI*2),n.fillStyle=i.finisherArmed?"#FF4E1B":c?E.championYellow:"#242B38",n.fill(),n.lineWidth=4.5,n.strokeStyle=E.ink,n.stroke(),n.beginPath(),n.arc(0,0,43,-Math.PI/2,-Math.PI/2+i.rage/100*Math.PI*2),n.strokeStyle=c?E.cream:E.spotlightAmber,n.lineWidth=7,n.stroke(),Y(n,c?i.finisherArmed?"已蓄力":"MAX":`${Math.round(i.rage)}%`,0,-2,c?24:22,E.cream,"center",4.5),Y(n,"必杀重掌",0,66,21,c?E.championYellow:"#B5BECE","center",4.5),n.restore(),i.phase==="player_aim"&&(t.push({id:"combat_slap_tap",x:0,y:240,w:s,h:a-240,action:{type:"COMBAT_TAP"}}),c&&!i.finisherArmed&&t.push({id:"combat_finisher",x:22,y:804,w:128,h:144,action:{type:"ARM_FINISHER"}})),Zr(n,s/2,1528,450,54,i.cursor,i.sweetHalfWidth,"attack",{active:i.phase==="player_swing",color:Math.abs(i.cursor)<=i.sweetHalfWidth?E.signalGreen:E.championYellow}),Ze(n,185,1196,380,88,i.finisherArmed?"释放必杀重掌！":"点击扇出！",i.finisherArmed?"red":"yellow",38)}else if(i.phase==="enemy_windup"){const o=i.lockedBraceGrade==="perfect"?"#2FE6AE":i.lockedBraceGrade==="good"?E.championYellow:E.crimson;Zr(n,s/2,1528,450,54,i.cursor,i.braceSweetHalfWidth,"defense",{active:i.braceLocked,color:o});const l=i.braceLocked?i.lockedBraceGrade==="perfect"?"完美硬扛已锁定！":i.lockedBraceGrade==="good"?"硬扛减伤已锁定！":"时机偏了 · 准备受击！":"点击硬扛减伤！",c=i.braceLocked?i.lockedBraceGrade==="perfect"?"green":i.lockedBraceGrade==="miss"?"red":"slate":"cyan";Ze(n,165,1196,420,88,l,c,34),i.braceLocked||t.push({id:"combat_brace_tap",x:0,y:240,w:s,h:a-240,action:{type:"COMBAT_TAP"}})}}function ku(n,e,t){const{width:i}=wt,s=e.activeOpponent,a=_n[s.leagueId-1],o=Za(e.save,e.save.activeBuff).spd>=s.speed;Ne(n,185,24,380,62,"#242B38",E.ink,12,4.5),Y(n,`${a.name} · 第${s.slotInLeague}战`,i/2,56,30,E.championYellow,"center",6),Ne(n,26,118,326,88,"#2A6B4A",E.ink,12,4.5),Dh(n,38,124,74,74),Y(n,"挑战者",222,162,34,E.cream,"center",6),Ne(n,398,118,326,88,E.crimson,E.ink,12,4.5),Ba(n,s,636,124,74,74,!1),Y(n,s.name,518,162,28,E.cream,"center",6),pt(n,"emblem_vs",i/2-70,92,140,140)||(n.save(),n.translate(i/2,162),n.beginPath(),n.arc(0,0,54,0,Math.PI*2),n.fillStyle=E.championYellow,n.fill(),n.lineWidth=5,n.strokeStyle=E.ink,n.stroke(),n.restore()),Y(n,"VS",i/2,164,50,E.cream,"center",9),Ne(n,130,232,490,58,o?E.signalGreen:E.crimson,E.ink,12,4),Y(n,o?"速度领先 · 你先出掌！":"对手抢攻 · 准备硬扛！",i/2,262,28,E.cream,"center",6),dt(n,185,302,380,40,"rgba(18, 22, 30, 0.9)",E.ink,3),pt(n,"icon_rage_flame",194,305,34,34),Y(n,`赞助目标：${Qs[s.sponsor].shortLabel}`,i/2+12,323,21,E.spotlightAmber,"center",4),dt(n,560,1236,162,58,"rgba(20, 24, 33, 0.85)",E.cream,3),Y(n,"跳过 >>",641,1266,26,E.cream,"center",4),t.push({id:"faceoff_skip",x:540,y:1216,w:196,h:92,action:{type:"SKIP_FACE_OFF"}})}function Ou(n,e,t){const{width:i}=wt;Ne(n,-360,-240,i+720,360,"rgba(20, 24, 33, 0.92)",E.ink,0,4),ti(n,26,28,64,"back"),t.push({id:"gym_back",x:26,y:28,w:64,h:64,action:{type:"OPEN_SCREEN",screen:"hub"}}),Y(n,"训练馆",186,62,42,E.cream,"center",7),Yo(n,328,32,206,58,e.save.gold);const s=e.save.freeTrainingLeft>0?`特训 ${e.save.freeTrainingLeft}/1`:`广告特训 ${Ie.maxAdTrainingsPerCycle-e.save.adTrainingUsedCycle}/2`;Ne(n,548,32,178,56,e.save.freeTrainingLeft>0?E.signalGreen:E.spotlightAmber,E.ink,8,3.5),Y(n,s,637,61,22,E.ink,"center",0);const a=e.save.activeBuff?`赛前Buff：${Os(e.save.activeBuff.stat)} +${Math.round(e.save.activeBuff.pct*100)}%`:"赛前Buff：未激活（去特训获取）";dt(n,175,146,400,48,"rgba(18, 22, 30, 0.86)",E.ink,3),e.save.activeBuff&&pt(n,"icon_rage_flame",186,153,32,34),Y(n,a,i/2+(e.save.activeBuff?12:0),171,22,e.save.activeBuff?E.signalGreen:"#C5CEDF","center",4),Ne(n,-360,1002,i+720,680,"rgba(22, 26, 36, 0.96)",E.ink,0,5);const r=[{key:"endurance",label:`耐力 Lv.${e.save.stats.endurance}`,x:28,icon:"icon_endurance"},{key:"strength",label:`力量 Lv.${e.save.stats.strength}`,x:266,icon:"icon_strength"},{key:"speed",label:`速度 Lv.${e.save.stats.speed}`,x:504,icon:"icon_speed"}];for(const M of r){const S=e.selectedGymStat===M.key;Ne(n,M.x,964,218,66,S?E.championYellow:"#2D3546",E.ink,10,4.5),pt(n,M.icon,M.x+12,974,44,46),Y(n,M.label,M.x+126,998,25,S?E.cream:"#C8D0DF","center",S?6:4),t.push({id:`gym_tab_${M.key}`,x:M.x,y:964,w:218,h:66,action:{type:"SELECT_GYM_STAT",stat:M.key}})}const o=e.selectedGymStat,l=e.save.stats[o],c=l>=Ie.maxStatLevel,h=o==="endurance"?Kr(l):o==="strength"?Yr(l):jr(l),u=o==="endurance"?Kr(l+1):o==="strength"?Yr(l+1):jr(l+1),d=o==="endurance"?"最大生命":o==="strength"?"单掌伤害":"挥掌速度",f=Math.round(e.save.mastery[o]*100),m=c?`${d}：${h} (已满级)`:`${d}：${h} → ${u} ↑`;Y(n,m,i/2,1072,34,E.signalGreen,"center",6),Y(n,f>0?`${Ul(o)} · S级熟练+${f}%`:Ul(o),i/2,1118,22,"#D0D7E5","center",4);const v=Ds(l),g=!c&&e.save.gold>=v;Ze(n,38,1168,326,108,c?"已满级":"金币强化",g?"yellow":"disabled",34,c?"MAX":`${v} 金币`),t.push({id:"gym_upgrade",x:38,y:1168,w:326,h:108,action:{type:"UPGRADE_STAT",stat:o}});const p=e.save.freeTrainingLeft>0,_=e.save.adTrainingUsedCycle<Ie.maxAdTrainingsPerCycle;Ze(n,386,1168,326,108,p?"免费特训":"看广告再练",p?"green":_?"cyan":"disabled",34,p?"赢赛前Buff + 金币":_?"[AD] 额外特训":"打一场后刷新"),t.push({id:"gym_train",x:386,y:1168,w:326,h:108,action:{type:"START_TRAINING",useAd:!p}})}function Bu(n,e,t){const i=e.training;if(!i)return;const{width:s,height:a}=wt;i.bagImpulse>.25&&Lh(n,s,a,Math.min(.6,i.bagImpulse*.55));const r={endurance:"耐力特训",strength:"力量特训",speed:"速度特训"};Ne(n,22,46,206,66,"#2B3444",E.ink,10,4.5),Y(n,r[i.stat],125,80,30,E.cream,"center",5),Ne(n,240,44,246,70,"#1D222D",E.spotlightAmber,10,4.5);const o=Math.max(0,Math.min(1,i.timeLeft/i.totalDuration));n.save(),Bs(n,246,50,234,58,9),n.clip(),n.fillStyle=E.orange,n.fillRect(246,50,Math.max(0,234*o),58),n.restore(),Y(n,`${i.timeLeft.toFixed(1)}s`,363,80,32,E.cream,"center",5);const l=i.stat==="speed"?680:i.stat==="strength"?400:420,c=i.stat==="speed"?420:i.stat==="strength"?250:260,h=i.stat==="speed"?180:i.stat==="strength"?130:140,u=i.hits<=0||i.score<h?"C":i.score>=l?"S":i.score>=c?"A":"B";Ne(n,498,46,226,66,"#242B38",E.ink,10,4.5),Y(n,"B",548,80,u==="B"?38:26,u==="B"?E.championYellow:"#8590A3","center",5),Y(n,"A",612,80,u==="A"?38:26,u==="A"?E.championYellow:"#8590A3","center",5),Y(n,"S",676,80,u==="S"?38:26,u==="S"?E.championYellow:"#8590A3","center",5);const d=i.isTimeAttack?`连击 ${i.combo} · 已击 ${i.hits} 次`:`${i.modeLabel} (${i.hits}/${i.maxHits})`;dt(n,165,130,420,40,"rgba(18, 22, 30, 0.88)",E.ink,3),Y(n,d,s/2,151,20,E.cream,"center",3.5);for(const v of i.callouts){const g=v.age/v.duration;n.save(),n.globalAlpha=1-g,Y(n,v.text,s*.62,470-g*85,Math.round(44*v.scale),v.color,"center",7),n.restore()}if(i.finished&&i.resultGrade){const v=i.resultGrade==="C";n.fillStyle="rgba(10, 12, 18, 0.72)",n.fillRect(-400,-400,s+800,a+800),Ne(n,90,390,570,450,"#222836",v?E.crimson:E.championYellow,12,5),Y(n,v?"特训未达标":`${i.resultGrade} 级特训完成！`,s/2,465,46,v?E.crimson:E.championYellow,"center",8);const g=i.isTimeAttack?`总评分 ${i.score} · 6秒命中 ${i.hits} 次`:`总评分 ${i.score} · 命中 ${i.hits}/${i.maxHits}`;Y(n,g,s/2,535,27,E.cream,"center",5),v?(Y(n,"未获得属性加成与赏金",s/2,600,30,"#C8D0DF","center",5),Y(n,"抓准中央高亮区再试一次！",s/2,655,25,E.spotlightAmber,"center",4)):(Y(n,`下场 ${Os(i.stat)} +${Math.round(i.rewardBuffPct*100)}%`,s/2,600,34,E.signalGreen,"center",6),Y(n,`特训赏金 +${i.rewardGold} 金币`,s/2,655,30,E.championYellow,"center",5),i.gainedMastery&&Y(n,"突破奖励：永久熟练度 +1%！",s/2,704,24,E.spotlightAmber,"center",4)),Ze(n,165,740,420,82,v?"返回训练馆":"收下并返回","yellow",30),t.push({id:"train_done",x:165,y:740,w:420,h:82,action:{type:"CLOSE_TRAINING_RESULT"}});return}const f=i.stat==="speed"?.25:i.stat==="endurance"?.22:.19;Zr(n,s/2,1485,455,56,i.cursor,f,i.stat==="endurance"?"defense":"attack");const m=i.stat==="endurance"?"迎面硬扛！":i.stat==="speed"?"极速连拍！":"蓄力重拍！";Ze(n,170,1168,410,96,m,i.stat==="endurance"?"cyan":"yellow",40),t.push({id:"train_tap",x:0,y:200,w:s,h:a-200,action:{type:"TRAINING_TAP"}})}function Gu(n,e,t){ti(n,26,40,62,"back"),t.push({id:"ladder_back",x:26,y:40,w:62,h:62,action:{type:"OPEN_SCREEN",screen:"hub"}}),Ne(n,134,34,396,74,"#242B38",E.championYellow,10,4.5),Y(n,"世界耳光巡回赛",332,72,38,E.championYellow,"center",7),Ne(n,542,42,184,58,"#1E2430",E.ink,8,3.5),Y(n,`已击败 ${Math.min(20,e.save.highestClearedId)}/20`,634,72,22,E.cream,"center",4);const i=138;for(let h=0;h<_n.length;h++){const u=_n[h],d=20+h*(i+5),f=e.selectedLeagueId===u.id,m=e.save.highestClearedId>=u.id*4,v=e.save.highestClearedId>=(u.id-1)*4,g=f?E.championYellow:m?"#1D7E46":"#262D3B";Ne(n,d,140,i,56,g,E.ink,7,3.5);const p=m?" ✓":"",_=!v&&!m?-10:0;Y(n,`${u.shortName}${p}`,d+i/2+_,169,19,f?E.ink:E.cream,"center",f?0:4),!v&&!m&&wn(n,d+i-22,168,18,"lock",E.spotlightAmber),t.push({id:`ladder_lg_${u.id}`,x:d,y:140,w:i,h:56,action:{type:"SELECT_LADDER_LEAGUE",leagueId:u.id}})}const s=Tt.filter(h=>h.leagueId===e.selectedLeagueId),a=[[130,770],[400,610],[130,445],[400,265]];n.save(),n.strokeStyle=E.championYellow,n.lineWidth=8,n.lineCap="round",n.lineJoin="round";for(let h=0;h<3;h++){const[u,d]=a[h],[f,m]=a[h+1];n.beginPath(),n.moveTo(u+106,d+70),n.lineTo(f+106,d+70),n.lineTo(f+106,m+150),n.stroke()}n.restore();for(let h=0;h<s.length;h++){const u=s[h],[d,f]=a[h],m=u.isBoss?226:212,v=u.isBoss?174:162,g=e.save.highestClearedId>=u.id,p=e.save.highestClearedId+1===u.id,_=u.id>e.save.highestClearedId+1,M=e.selectedLadderOpponentId===u.id,S=M||p?E.championYellow:E.ink;Ne(n,d,f,m,v,"#242B38",S,8,M||p?6:4),Ba(n,u,d+10,f+8,m-20,v-50,_),Y(n,u.name,d+m/2,f+v-22,23,E.cream,"center",4),g?(Ne(n,d+m-102,f+v-86,94,34,E.signalGreen,E.ink,5,3),Y(n,"已扇飞",d+m-55,f+v-68,19,E.ink,"center",0)):p?(Ne(n,d+m-106,f-16,108,34,E.championYellow,E.ink,5,3),Y(n,"当前目标",d+m-52,f+2,19,E.ink,"center",0)):u.isBoss&&_&&(Ne(n,d+m-126,f-22,128,34,E.crimson,E.ink,5,3),Y(n,"赛区BOSS",d+m-72,f-4,18,E.cream,"center",3),wn(n,d+m-20,f-5,16,"lock",E.championYellow)),t.push({id:`ladder_opp_${u.id}`,x:d,y:f,w:m,h:v,action:{type:"SELECT_LADDER_OPPONENT",opponentId:u.id}})}const r=Tt[Math.max(0,Math.min(Tt.length-1,e.selectedLadderOpponentId-1))],o=r.id>e.save.highestClearedId+1,l=r.id<=e.save.highestClearedId;An(n,26,994,698,206,E.ink),Ba(n,r,50,1018,134,134,o),Y(n,r.name,206,1044,32,E.cream,"left",5),Y(n,`特质：${r.traitDetail}`,206,1088,22,"#D0D7E5","left",4);const c=l?`重战赏金：${r.repeatPrize} 金币`:`首通奖金：${r.firstPrize} 金币`;Y(n,`${c}   赞助：${Qs[r.sponsor].shortLabel}`,206,1132,20,E.championYellow,"left",4),Ze(n,180,1186,390,92,o?"需先击败前一位对手":"挑战此人",o?"disabled":"yellow",o?28:38),t.push({id:"ladder_fight",x:180,y:1186,w:390,h:92,action:{type:"START_MATCH",opponentId:r.id}})}function Hu(n,e,t){const{width:i}=wt,s=Un(e.selectedSkinId),a=e.save.ownedSkins.includes(s.id),r=e.save.equippedSkin===s.id;Ne(n,-360,-240,i+720,354,"rgba(20, 24, 33, 0.9)",E.ink,0,4),ti(n,26,26,62,"back"),t.push({id:"skin_back",x:26,y:26,w:62,h:62,action:{type:"OPEN_SCREEN",screen:"hub"}}),Y(n,"手掌橱窗",200,58,40,E.championYellow,"center",7),Yo(n,514,28,210,58,e.save.gold),t.push({id:"skin_preview",x:40,y:130,w:670,h:520,action:{type:"PREVIEW_SKIN_SWING"}}),dt(n,42,540,198,46,E.championYellow,E.ink,3.5),Y(n,"点击试挥",122,564,24,E.ink,"center",0),wn(n,202,563,24,"palm",E.cream),Y(n,s.name,46,626,44,E.championYellow,"left",8),dt(n,42,668,356,44,"#242B38",E.spotlightAmber,3),Y(n,`${s.vfxTag} · 击飞+${Math.round((s.launchBonusMult-1)*100)}%`,220,691,20,E.cream,"center",4),Ne(n,-360,742,i+720,960,"rgba(24, 29, 40, 0.96)",E.ink,0,5);const o=3,l=210,c=188;for(let d=0;d<es.length;d++){const f=es[d],m=d%o,v=Math.floor(d/o),g=36+m*(l+24),p=776+v*(c+20),_=e.selectedSkinId===f.id,M=e.save.ownedSkins.includes(f.id),S=e.save.equippedSkin===f.id;Ne(n,g,p,l,c,_?"#4D3B16":"#2C3445",_?E.championYellow:E.ink,6,_?5.5:3.5),Nu(n,f,g+10,p+8,l-20,c-62,f.unlockByChampion&&!M),Y(n,f.name,g+l/2,p+c-42,23,E.cream,"center",4),S?(Ne(n,g+l-92,p-8,92,30,E.signalGreen,E.ink,4,3),Y(n,"装备中",g+l-46,p+7,17,E.ink,"center",0)):M?(Ne(n,g+l-92,p-8,92,30,"#2B8E55",E.ink,4,3),Y(n,"已拥有",g+l-46,p+7,17,E.cream,"center",3)):f.unlockByChampion?Y(n,"总决赛解锁",g+l/2,p+c-16,18,E.spotlightAmber,"center",3):Y(n,`${f.price} 金币`,g+l/2,p+c-16,20,E.championYellow,"center",4),t.push({id:`skin_card_${f.id}`,x:g,y:p,w:l,h:c,action:{type:"SELECT_SKIN",skinId:f.id}})}let h="已装备",u="disabled";r||(a?(h="点击装备",u="green"):s.unlockByChampion?(h="通关世界总决赛解锁",u="disabled"):e.save.gold>=s.price?(h=`解锁并装备 · ${s.price} 金币`,u="yellow"):(h=`金币不足 (需 ${s.price})`,u="disabled")),Ze(n,130,1202,490,92,h,u,34),t.push({id:"skin_cta",x:130,y:1202,w:490,h:92,action:{type:"EQUIP_OR_BUY_SKIN",skinId:s.id}})}function lr(n,e,t,i,s){if(!s){Qr(n,e,t,i*.85,"#3B4254");return}pt(n,"star_gold",e-i,t-i,i*2,i*2)||Qr(n,e,t,i)}function zu(n,e,t){const i=e.result;if(!i)return;const{width:s}=wt;lr(n,s/2-116,148,48,i.stars>=1),lr(n,s/2,122,64,i.stars>=2),lr(n,s/2+116,148,48,i.stars>=3),Y(n,"一掌扇飞 · 获胜！",s/2,232,62,E.championYellow,"center",10),An(n,48,304,654,152,E.championYellow);const a=[["最高单掌",`${i.maxSingleHit}`,160],["完美命中",`${i.perfectHits}次`,375],["击飞距离",`${i.launchMeters.toFixed(1)}米`,588]];for(const[l,c,h]of a)Y(n,l,h,350,24,"#C8D0DF","center",4),Y(n,c,h,408,42,E.championYellow,"center",6);i.isNewLaunchRecord&&(Ne(n,560,266,134,34,E.crimson,E.ink,6,3),Y(n,"新纪录!",627,283,20,E.cream,"center",4)),An(n,64,712,622,256,E.ink),Y(n,"基础奖金",110,766,28,E.cream,"left",4),Y(n,`+${i.baseGold} 金币`,640,766,28,E.championYellow,"right",5);const r=i.sponsorMet?"赞助翻倍 ✓":"赞助目标 未达成";Y(n,r,110,816,28,i.sponsorMet?E.signalGreen:"#8F9BB0","left",4),Y(n,`+${i.sponsorGold} 金币`,640,816,28,i.sponsorMet?E.signalGreen:"#8F9BB0","right",5),i.hypeGold>0&&(Y(n,"观众沸腾加奖",110,862,24,E.spotlightAmber,"left",4),Y(n,`+${i.hypeGold} 金币`,640,862,25,E.spotlightAmber,"right",4)),n.strokeStyle="rgba(255,255,255,0.16)",n.lineWidth=2,n.beginPath(),n.moveTo(100,888),n.lineTo(650,888),n.stroke(),Y(n,"总计获得",110,926,34,E.championYellow,"left",5),Y(n,`+${i.totalGold.toLocaleString("en-US")} 金币`,640,926,36,E.championYellow,"right",7),Ze(n,145,986,460,74,i.adDoubled?"已完成总奖金双倍 ✓":"看广告 · 总奖金双倍 [AD]",i.adDoubled?"disabled":"green",26),i.adDoubled||t.push({id:"res_ad_double",x:145,y:986,w:460,h:74,action:{type:"REQUEST_REWARDED_AD",kind:"double_result"}});const o=i.isFirstClear&&i.opponent.isBoss&&i.opponent.id<20?"晋级下一赛区！":"下一位对手";Ze(n,130,1084,490,94,o,"yellow",40),t.push({id:"res_next",x:130,y:1084,w:490,h:94,action:{type:"RESULT_NEXT_OPPONENT"}}),Ze(n,130,1196,232,74,"去训练馆","slate",28),t.push({id:"res_gym",x:130,y:1196,w:232,h:74,action:{type:"RESULT_GO_GYM"}}),Ze(n,388,1196,232,74,"返回大厅","slate",28),t.push({id:"res_hub",x:388,y:1196,w:232,h:74,action:{type:"OPEN_SCREEN",screen:"hub"}})}function Vu(n,e,t){const i=e.result;if(!i)return;const{width:s,height:a}=wt;Ih(n,s,a,.72,.12,e.elapsedTime,e.save.settings.shakeIntensity),Ne(n,40,84,670,92,E.crimson,E.ink,14,5),Y(n,"遗憾落败 · K.O.",s/2,132,54,E.cream,"center",9),An(n,84,224,582,234,E.ink),Y(n,"本场伤害",132,276,28,E.cream,"left",4),Y(n,`${i.totalDamageDealt}`,620,276,34,E.championYellow,"right",5),Y(n,"坚持回合",132,336,28,E.cream,"left",4),Y(n,`第 ${i.rounds} 回合`,620,336,32,E.cream,"right",5),Ne(n,112,376,526,62,"#8F6A1E",E.championYellow,8,3.5),Y(n,"保底出场费",142,408,28,E.cream,"left",4),Y(n,`+${i.totalGold} 金币`,610,408,32,E.championYellow,"right",6),Ne(n,48,842,654,72,"rgba(92, 66, 24, 0.95)",E.championYellow,10,4);const r=i.recommendedStat==="endurance"?"icon_endurance":i.recommendedStat==="strength"?"icon_strength":"icon_speed";pt(n,r,68,854,42,46),Y(n,i.coachTip,s/2+18,879,24,E.cream,"center",4),Ze(n,145,936,460,72,i.adDoubled?"出场费已双倍 ✓":"看广告 · 出场费双倍 [AD]",i.adDoubled?"disabled":"green",28),i.adDoubled||t.push({id:"def_ad_double",x:145,y:936,w:460,h:72,action:{type:"REQUEST_REWARDED_AD",kind:"double_result"}}),Ze(n,105,1036,540,100,"去训练馆变强","yellow",42),t.push({id:"def_gym",x:105,y:1036,w:540,h:100,action:{type:"RESULT_GO_GYM"}}),Ze(n,105,1164,254,80,"立刻重战","red",30),t.push({id:"def_retry",x:105,y:1164,w:254,h:80,action:{type:"RESTART_MATCH"}}),Ze(n,391,1164,254,80,"返回大厅","slate",30),t.push({id:"def_hub",x:391,y:1164,w:254,h:80,action:{type:"OPEN_SCREEN",screen:"hub"}})}function Wu(n,e,t){const{width:i}=wt;pt(n,"emblem_crown",i/2-76,44,152,112)||Qr(n,i/2,118,46),Ne(n,56,152,638,106,E.crimson,E.championYellow,14,6),Y(n,"世界耳光大赛总冠军！",i/2,206,52,E.championYellow,"center",9),dt(n,105,286,540,62,"#D99E26",E.ink,4),pt(n,"skin_champion_gold",120,290,52,54),Y(n,"解锁专属外观：冠军金手！",i/2+24,318,28,E.ink,"center",0),pt(n,"emblem_belt",72,648,220,170),pt(n,"emblem_trophy",488,634,190,190),An(n,84,864,582,186,E.championYellow);const s=[["总胜场",`${e.save.totalWins}`,230,916],["总扇飞",`${e.save.totalKos}次`,520,916],["最高单掌",`${e.save.bestSingleSlap}`,230,1004],["最远击飞",`${e.save.bestLaunchMeters.toFixed(1)}米`,520,1004]];for(const[a,r,o,l]of s)Y(n,a,o,l-16,22,"#B9C4D8","center",4),Y(n,r,o,l+18,34,E.championYellow,"center",6);Ze(n,105,1084,540,94,"开启卫冕无尽挑战","yellow",38),t.push({id:"champ_endless",x:105,y:1084,w:540,h:94,action:{type:"START_MATCH",endless:!0}}),Ze(n,105,1196,254,74,"装备冠军金手","green",26),t.push({id:"champ_skin",x:105,y:1196,w:254,h:74,action:{type:"OPEN_SCREEN",screen:"showcase"}}),Ze(n,391,1196,254,74,"返回大厅","slate",28),t.push({id:"champ_hub",x:391,y:1196,w:254,h:74,action:{type:"OPEN_SCREEN",screen:"hub"}})}function qu(n,e,t){const{width:i}=wt;if(ti(n,574,42,66,e.save.settings.muted?"mute":"sound"),t.push({id:"title_mute",x:574,y:42,w:66,h:66,action:{type:"TOGGLE_MUTE"}}),ti(n,654,42,66,"gear"),t.push({id:"title_settings",x:654,y:42,w:66,h:66,action:{type:"OPEN_SETTINGS"}}),!pt(n,"burst_impact",i/2-250,145,500,320)){n.save(),n.translate(i/2,345),n.beginPath();for(let h=0;h<16;h++){const u=h%2===0?185:112,d=h/16*Math.PI*2;h===0?n.moveTo(Math.cos(d)*u,Math.sin(d)*u*.55-32):n.lineTo(Math.cos(d)*u,Math.sin(d)*u*.55-32)}n.closePath(),n.fillStyle=E.championYellow,n.fill(),n.lineWidth=5,n.strokeStyle=E.ink,n.stroke(),n.restore()}pt(n,"emblem_crown",i/2-68,174,136,102),An(n,66,260,618,136,E.championYellow),Y(n,"世界耳光大赛",i/2,328,84,E.championYellow,"center",12),Ne(n,185,386,380,56,E.crimson,E.ink,10,4.5),Y(n,"全球硬汉争霸赛",i/2,415,30,E.cream,"center",5);const s=e.frontierOpponent,a=_n[s.leagueId-1],r=e.save.championClaimed?`卫冕总冠军 · 无尽第 ${e.save.endlessReignLevel+1} 战`:e.save.hasStarted?`当前进度：${a.name} · 第${s.slotInLeague}战`:"新秀入场 · 冲击世界总冠军";dt(n,165,466,420,48,"rgba(18, 22, 30, 0.9)",E.ink,3.5),Y(n,r,i/2,491,24,E.cream,"center",4);const o=-Math.sin(e.elapsedTime*.42)*16,l=Math.cos(e.elapsedTime*.65)*4;pt(n,"title_podium_hero",52+o,535+l,646,755);const c=e.save.hasStarted?"继续生涯":"进入赛场";Ze(n,145,1052,460,98,c,"yellow",46),t.push({id:"title_play",x:145,y:1052,w:460,h:98,action:{type:"ENTER_HUB"}}),e.save.hasStarted&&(Ze(n,215,1166,320,70,"重新开始","slate",30),t.push({id:"title_restart",x:215,y:1166,w:320,h:70,action:{type:"REQUEST_CONFIRM",kind:"restart_career"}})),Y(n,"单手点击游玩 · v0.6.0",i/2,1288,22,"#C8D0DF","center",4)}function Xu(n,e,t){const{width:i}=wt,s=e.frontierOpponent,a=_n[s.leagueId-1],r=Za(e.save,e.save.activeBuff),o=au(r,s);Ne(n,26,44,248,64,"#222835",E.ink,10,4);const l=e.save.highestClearedId>=20?`无尽卫冕 #${e.save.endlessReignLevel+1}`:`${a.shortName} ${s.slotInLeague}/4`;Y(n,l,150,77,26,E.cream,"center",5),t.push({id:"hub_league",x:26,y:44,w:248,h:64,action:{type:"OPEN_SCREEN",screen:"ladder"}}),Yo(n,294,46,218,60,e.save.gold),ti(n,578,44,64,e.save.settings.muted?"mute":"sound"),t.push({id:"hub_mute",x:578,y:44,w:64,h:64,action:{type:"TOGGLE_MUTE"}}),ti(n,656,44,64,"gear"),t.push({id:"hub_settings",x:656,y:44,w:64,h:64,action:{type:"OPEN_SETTINGS"}}),An(n,118,138,514,178,E.ink),Y(n,`下位对手：${s.name}`,i/2,182,30,E.cream,"center",5),Ne(n,158,212,114,38,E.crimson,E.ink,6,3),Y(n,s.traitBadge,215,232,20,E.cream,"center",3);const c=o.tier==="easy"?E.signalGreen:o.tier==="even"?E.championYellow:E.crimson;if(Ne(n,282,212,122,38,c,E.ink,6,3),Y(n,o.label,343,232,20,E.ink,"center",0),pt(n,"icon_coins",474,214,34,34),Y(n,`${s.firstPrize}`,598,232,24,E.championYellow,"right",4),dt(n,148,262,272,36,"#141821",E.ink,2.5),pt(n,"icon_rage_flame",154,264,30,32),Y(n,`赞助：${Qs[s.sponsor].shortLabel}`,296,281,18,E.spotlightAmber,"center",3),dt(n,428,262,178,36,"#141821",E.ink,2.5),Y(n,`血${s.maxHp} 攻${s.attack} 速${s.speed}`,517,281,16,"#D6DFEE","center",3),e.save.activeBuff){const p=e.save.activeBuff;dt(n,205,732,340,34,"#1EA851",E.ink,3),Y(n,`特训生效：${Os(p.stat)} +${Math.round(p.pct*100)}%`,i/2,750,19,E.cream,"center",3.5)}const h=r.maxHp>=s.maxHp?"↑":r.maxHp>=s.maxHp*.85?"=":"↓",u=r.atk*4>=s.maxHp?"↑":r.atk*5>=s.maxHp?"=":"↓",d=r.spd>s.speed?"↑":r.spd===s.speed?"=":"↓",f=[[`耐力 Lv.${e.save.stats.endurance} ${h}`,h==="↑"?E.signalGreen:h==="="?E.championYellow:E.crimson,44,"icon_endurance"],[`力量 Lv.${e.save.stats.strength} ${u}`,u==="↑"?E.signalGreen:u==="="?E.championYellow:E.crimson,272,"icon_strength"],[`速度 Lv.${e.save.stats.speed} ${d}`,d==="↑"?E.signalGreen:d==="="?E.championYellow:E.crimson,500,"icon_speed"]];for(const[p,_,M,S]of f)dt(n,M,776,206,46,_,E.ink,3.5),pt(n,S,M+8,782,32,34),Y(n,p,M+118,800,19,E.cream,"center",4.5);Ze(n,180,1054,390,94,"开始比赛","yellow",44,o.tier==="hard"?"劲敌警告 · 建议先去训练馆":void 0),t.push({id:"hub_fight",x:180,y:1054,w:390,h:94,action:{type:"START_MATCH"}});const m=Math.min(e.save.stats.endurance<Ie.maxStatLevel?Ds(e.save.stats.endurance):9999999,e.save.stats.strength<Ie.maxStatLevel?Ds(e.save.stats.strength):9999999,e.save.stats.speed<Ie.maxStatLevel?Ds(e.save.stats.speed):9999999),v=e.save.freeTrainingLeft>0||e.save.gold>=m,g=es.some(p=>!p.unlockByChampion&&!e.save.ownedSkins.includes(p.id)&&e.save.gold>=p.price);Ze(n,24,1184,222,84,"训练馆","yellow",28,void 0,"icon_gym"),t.push({id:"hub_gym",x:24,y:1184,w:222,h:84,action:{type:"OPEN_SCREEN",screen:"gym"}}),v&&(n.save(),n.beginPath(),n.arc(238,1186,14,0,Math.PI*2),n.fillStyle=E.crimson,n.fill(),n.lineWidth=3.5,n.strokeStyle=E.ink,n.stroke(),n.restore()),Ze(n,264,1184,222,84,"赛事阶梯","yellow",26,void 0,"icon_ladder"),t.push({id:"hub_ladder",x:264,y:1184,w:222,h:84,action:{type:"OPEN_SCREEN",screen:"ladder"}}),Ze(n,504,1184,222,84,"手掌橱窗","yellow",26,void 0,"icon_glove"),t.push({id:"hub_showcase",x:504,y:1184,w:222,h:84,action:{type:"OPEN_SCREEN",screen:"showcase"}}),g&&(Ne(n,646,1164,82,32,E.championYellow,E.ink,4,3),Y(n,"NEW",687,1181,18,E.ink,"center",0))}class Ku{constructor(){Q(this,"lastHitboxes",[])}getLastHitboxes(){return this.lastHitboxes}render(e,t){const{width:i,height:s}=wt;e.clearRect(-600,-600,i+1200,s+1200);const a=[];switch(t.screen!=="combat"&&Ph(e,t),t.screen){case"title":qu(e,t,a);break;case"hub":Xu(e,t,a);break;case"gym":Ou(e,t,a);break;case"gym_minigame":Bu(e,t,a);break;case"ladder":Gu(e,t,a);break;case"showcase":Hu(e,t,a);break;case"face_off":ku(e,t,a);break;case"combat":Uu(e,t,a);break;case"result_victory":zu(e,t,a);break;case"result_defeat":Vu(e,t,a);break;case"champion":Wu(e,t,a);break}Iu(e,t,a),this.lastHitboxes=a}hitTestWithMeta(e,t){for(let i=this.lastHitboxes.length-1;i>=0;i--){const s=this.lastHitboxes[i];if(e>=s.x&&e<=s.x+s.w&&t>=s.y&&t<=s.y+s.h){if(s.sliderField){const a=Math.max(0,Math.min(1,(e-(s.x+12))/Math.max(1,s.w-24)));return{action:{type:"UPDATE_SETTINGS",patch:{[s.sliderField]:Math.round(a*20)/20}},isSlider:!0}}return{action:s.action,isSlider:!1}}}return null}hitTest(e,t){var i;return((i=this.hitTestWithMeta(e,t))==null?void 0:i.action)??null}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jo="187",Yu=0,$l=1,ju=2,Is=1,Ju=2,Rs=3,ni=0,Zt=1,kt=2,ji=0,Fs=1,Ga=2,Zl=3,Ql=4,$u=5,Yi=100,Zu=101,Qu=102,ef=103,tf=104,nf=200,sf=201,af=202,rf=203,Fh=204,Nh=205,of=206,lf=207,cf=208,hf=209,df=210,uf=211,ff=212,pf=213,mf=214,eo=0,to=1,no=2,Gs=3,io=4,so=5,ao=6,ro=7,Uh=0,gf=1,bf=2,Qn=0,kh=1,Oh=2,Bh=3,Gh=4,Hh=5,zh=6,Vh=7,ec="attached",_f="detached",Wh=300,ts=301,Hs=302,cr=303,hr=304,ns=1e3,ln=1001,zs=1002,St=1003,qh=1004,Cs=1005,Ct=1006,Ia=1007,kn=1008,on=1009,Xh=1010,Kh=1011,Vs=1012,Jo=1013,Bn=1014,vn=1015,Gn=1016,$o=1017,Zo=1018,is=1020,Yh=35902,jh=35899,Jh=1021,$h=1022,nn=1023,bi=1026,gi=1027,Qo=1028,el=1029,wi=1030,tl=1031,nl=1033,Fa=33776,Na=33777,Ua=33778,ka=33779,oo=35840,lo=35841,co=35842,ho=35843,uo=36196,fo=37492,po=37496,mo=37488,go=37489,Ha=37490,bo=37491,_o=37808,vo=37809,So=37810,Mo=37811,yo=37812,xo=37813,To=37814,Eo=37815,wo=37816,Ao=37817,Ro=37818,Co=37819,Po=37820,Lo=37821,Do=36492,Io=36494,Fo=36495,No=36283,Uo=36284,za=36285,ko=36286,Ws=2300,qs=2301,dr=2302,tc=2303,nc=2400,ic=2401,sc=2402,vf=2500,Sf=0,Zh=1,Oo=2,Mf=3200,Va=0,yf=1,mi="",Et="srgb",hn="srgb-linear",Wa="linear",it="srgb",ur=7680,xf=519,Tf=512,Ef=513,wf=514,Qh=515,Af=516,Rf=517,ed=518,td=519,nd=35044,ac="300 es",Rn=2e3,Xs=2001;function Cf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Pf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ks(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lf(){const n=Ks("canvas");return n.style.display="block",n}const rc={};function qa(...n){const e="THREE."+n.shift();console.log(e,...n)}function id(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Re(...n){n=id(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Fe(...n){n=id(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ji(...n){const e=n.join(" ");e in rc||(rc[e]=!0,Re(...n))}function Df(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const If={[eo]:eo,[no]:ao,[io]:io,[Gs]:so,[to]:to,[ao]:no,[ro]:ro,[so]:Gs};class Ri{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let oc=1234567;const Ns=Math.PI/180,ss=180/Math.PI;function zn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function Ye(n,e,t){return Math.max(e,Math.min(t,n))}function il(n,e){return(n%e+e)%e}function Ff(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Nf(n,e,t){return n!==e?(t-n)/(e-n):0}function Us(n,e,t){return(1-t)*n+t*e}function Uf(n,e,t,i){return Us(n,e,1-Math.exp(-t*i))}function kf(n,e=1){return e-Math.abs(il(n,e*2)-e)}function Of(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Bf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Gf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Hf(n,e){return n+Math.random()*(e-n)}function zf(n){return n*(.5-Math.random())}function Vf(n){n!==void 0&&(oc=n);let e=oc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wf(n){return n*Ns}function qf(n){return n*ss}function Xf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Kf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function sd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Yf(n,e,t,i,s){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+i)/2),h=r((e+i)/2),u=a((e-i)/2),d=r((e-i)/2),f=a((i-e)/2),m=r((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*f,o*h,o*c);break;default:Re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function er(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sl(n,e){if(e.constructor===Float32Array)return n;const t=er(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function al(n,e){if(e.constructor===Float32Array)return n;const t=er(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const jf={DEG2RAD:Ns,RAD2DEG:ss,generateUUID:zn,clamp:Ye,euclideanModulo:il,mapLinear:Ff,inverseLerp:Nf,lerp:Us,damp:Uf,pingpong:kf,smoothstep:Of,smootherstep:Bf,randInt:Gf,randFloat:Hf,randFloatSpread:zf,seededRandom:Vf,degToRad:Wf,radToDeg:qf,isPowerOfTwo:Xf,ceilPowerOfTwo:Kf,floorPowerOfTwo:sd,setQuaternionFromProperEuler:Yf,normalize:al,denormalize:sl},Ml=class Ml{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ml.prototype.isVector2=!0;let Ge=Ml;class Qt{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=a[r+0],f=a[r+1],m=a[r+2],v=a[r+3];if(u!==v||l!==d||c!==f||h!==m){let g=l*d+c*f+h*m+u*v;g<0&&(d=-d,f=-f,m=-m,v=-v,g=-g);let p=1-o;if(g<.9995){const _=Math.acos(g),M=Math.sin(_);p=Math.sin(p*_)/M,o=Math.sin(o*_)/M,l=l*p+d*o,c=c*p+f*o,h=h*p+m*o,u=u*p+v*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+m*o,u=u*p+v*o;const _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,a,r){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=a[r],d=a[r+1],f=a[r+2],m=a[r+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(a/2),d=l(i/2),f=l(s/2),m=l(a/2);switch(r){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-i*c,this._z=a*h+r*c+i*l-s*o,this._w=r*h-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const yl=class yl{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*i),h=2*(o*t-a*s),u=2*(a*i-r*t);return this.x=t+l*c+r*u-o*h,this.y=i+l*h+o*c-a*u,this.z=s+l*u+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fr.copy(this).projectOnVector(e),this.sub(fr)}reflect(e){return this.sub(fr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yl.prototype.isVector3=!0;let N=yl;const fr=new N,lc=new Qt,xl=class xl{constructor(e,t,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c)}set(e,t,i,s,a,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],v=s[0],g=s[3],p=s[6],_=s[1],M=s[4],S=s[7],w=s[2],A=s[5],b=s[8];return a[0]=r*v+o*_+l*w,a[3]=r*g+o*M+l*A,a[6]=r*p+o*S+l*b,a[1]=c*v+h*_+u*w,a[4]=c*g+h*M+u*A,a[7]=c*p+h*S+u*b,a[2]=d*v+f*_+m*w,a[5]=d*g+f*M+m*A,a[8]=d*p+f*S+m*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-i*a*h+i*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*r-o*c,d=o*l-h*a,f=c*a-r*l,m=t*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(o*i-s*r)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*a-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(r*t-i*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return Ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pr.makeScale(e,t)),this}rotate(e){return Ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pr.makeRotation(-e)),this}translate(e,t){return Ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};xl.prototype.isMatrix3=!0;let ke=xl;const pr=new ke,cc=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hc=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jf(){const n={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===it&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===it&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?Wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hn]:{primaries:e,whitePoint:i,transfer:Wa,toXYZ:cc,fromXYZ:hc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:i,transfer:it,toXYZ:cc,fromXYZ:hc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),n}const Ke=Jf();function ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $i(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ci;class $f{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ci===void 0&&(Ci=Ks("canvas")),Ci.width=e.width,Ci.height=e.height;const s=Ci.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ci}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ks("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ei(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ei(t[i]/255)*255):t[i]=ei(t[i]);return{data:t,width:e.width,height:e.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Zf=0;class rl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(mr(s[r].image)):a.push(mr(s[r]))}else a=mr(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function mr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$f.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}let Qf=0;const gr=new N;class Pt extends Ri{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,i=ln,s=ln,a=Ct,r=kn,o=nn,l=on,c=Pt.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=zn(),this.name="",this.source=new rl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gr).x}get height(){return this.source.getSize(gr).y}get depth(){return this.source.getSize(gr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Re(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Re(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ns:e.x=e.x-Math.floor(e.x);break;case ln:e.x=e.x<0?0:1;break;case zs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ns:e.y=e.y-Math.floor(e.y);break;case ln:e.y=e.y<0?0:1;break;case zs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Wh;Pt.DEFAULT_ANISOTROPY=1;const Tl=class Tl{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,S=(f+1)/2,w=(p+1)/2,A=(h+d)/4,b=(u+v)/4,x=(m+g)/4;return M>S&&M>w?M<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(M),s=A/i,a=b/i):S>w?S<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(S),i=A/s,a=x/s):w<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(w),i=b/a,s=x/a),this.set(i,s,a,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Tl.prototype.isVector4=!0;let at=Tl;class ep extends Ri{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Pt({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new rl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class On extends ep{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ad extends Pt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class tp extends Pt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const $a=class $a{constructor(e,t,i,s,a,r,o,l,c,h,u,d,f,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c,h,u,d,f,m,v,g)}set(e,t,i,s,a,r,o,l,c,h,u,d,f,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $a().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Pi.setFromMatrixColumn(e,0).length(),a=1/Pi.setFromMatrixColumn(e,1).length(),r=1/Pi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const d=r*h,f=r*u,m=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d+v*o,t[4]=m*o-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-o,t[2]=f*o-m,t[6]=v+d*o,t[10]=r*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d-v*o,t[4]=-r*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=r*h,t[9]=v-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const d=r*h,f=r*u,m=o*h,v=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){const d=r*l,f=r*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=r*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(np,e,ip)}lookAt(e,t,i){const s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ri.crossVectors(i,sn),ri.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ri.crossVectors(i,sn)),ri.normalize(),aa.crossVectors(sn,ri),s[0]=ri.x,s[4]=aa.x,s[8]=sn.x,s[1]=ri.y,s[5]=aa.y,s[9]=sn.y,s[2]=ri.z,s[6]=aa.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],v=i[6],g=i[10],p=i[14],_=i[3],M=i[7],S=i[11],w=i[15],A=s[0],b=s[4],x=s[8],D=s[12],C=s[1],F=s[5],O=s[9],U=s[13],P=s[2],G=s[6],q=s[10],B=s[14],ie=s[3],X=s[7],te=s[11],ne=s[15];return a[0]=r*A+o*C+l*P+c*ie,a[4]=r*b+o*F+l*G+c*X,a[8]=r*x+o*O+l*q+c*te,a[12]=r*D+o*U+l*B+c*ne,a[1]=h*A+u*C+d*P+f*ie,a[5]=h*b+u*F+d*G+f*X,a[9]=h*x+u*O+d*q+f*te,a[13]=h*D+u*U+d*B+f*ne,a[2]=m*A+v*C+g*P+p*ie,a[6]=m*b+v*F+g*G+p*X,a[10]=m*x+v*O+g*q+p*te,a[14]=m*D+v*U+g*B+p*ne,a[3]=_*A+M*C+S*P+w*ie,a[7]=_*b+M*F+S*G+w*X,a[11]=_*x+M*O+S*q+w*te,a[15]=_*D+M*U+S*B+w*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],v=e[7],g=e[11],p=e[15],_=l*f-c*d,M=o*f-c*u,S=o*d-l*u,w=r*f-c*h,A=r*d-l*h,b=r*u-o*h;return t*(v*_-g*M+p*S)-i*(m*_-g*w+p*A)+s*(m*M-v*w+p*b)-a*(m*S-v*A+g*b)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-o*c)-i*(a*h-o*l)+s*(a*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],g=e[14],p=e[15],_=t*o-i*r,M=t*l-s*r,S=t*c-a*r,w=i*l-s*o,A=i*c-a*o,b=s*c-a*l,x=h*v-u*m,D=h*g-d*m,C=h*p-f*m,F=u*g-d*v,O=u*p-f*v,U=d*p-f*g,P=_*U-M*O+S*F+w*C-A*D+b*x;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/P;return e[0]=(o*U-l*O+c*F)*G,e[1]=(s*O-i*U-a*F)*G,e[2]=(v*b-g*A+p*w)*G,e[3]=(d*A-u*b-f*w)*G,e[4]=(l*C-r*U-c*D)*G,e[5]=(t*U-s*C+a*D)*G,e[6]=(g*S-m*b-p*M)*G,e[7]=(h*b-d*S+f*M)*G,e[8]=(r*O-o*C+c*x)*G,e[9]=(i*C-t*O-a*x)*G,e[10]=(m*A-v*S+p*_)*G,e[11]=(u*S-h*A-f*_)*G,e[12]=(o*D-r*F-l*x)*G,e[13]=(t*F-i*D+s*x)*G,e[14]=(v*M-m*w-g*_)*G,e[15]=(h*w-u*M+d*_)*G,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,u=o+o,d=a*c,f=a*h,m=a*u,v=r*h,g=r*u,p=o*u,_=l*c,M=l*h,S=l*u,w=i.x,A=i.y,b=i.z;return s[0]=(1-(v+p))*w,s[1]=(f+S)*w,s[2]=(m-M)*w,s[3]=0,s[4]=(f-S)*A,s[5]=(1-(d+p))*A,s[6]=(g+_)*A,s[7]=0,s[8]=(m+M)*b,s[9]=(g-_)*b,s[10]=(1-(d+v))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=Pi.set(s[0],s[1],s[2]).length();const o=Pi.set(s[4],s[5],s[6]).length(),l=Pi.set(s[8],s[9],s[10]).length();a<0&&(r=-r),yn.copy(this);const c=1/r,h=1/o,u=1/l;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,t.setFromRotationMatrix(yn),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,s,a,r,o=Rn,l=!1){const c=this.elements,h=2*a/(t-e),u=2*a/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let m,v;if(l)m=a/(r-a),v=r*a/(r-a);else if(o===Rn)m=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===Xs)m=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=Rn,l=!1){const c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s);let m,v;if(l)m=1/(r-a),v=r/(r-a);else if(o===Rn)m=-2/(r-a),v=-(r+a)/(r-a);else if(o===Xs)m=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};$a.prototype.isMatrix4=!0;let Ve=$a;const Pi=new N,yn=new Ve,np=new N(0,0,0),ip=new N(1,1,1),ri=new N,aa=new N,sn=new N,dc=new Ve,uc=new Qt;class Hn{constructor(e=0,t=0,i=0,s=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ye(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return dc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uc.setFromEuler(this),this.setFromQuaternion(uc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class rd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let sp=0;const fc=new N,Li=new Qt,qn=new Ve,ra=new N,gs=new N,ap=new N,rp=new Qt,pc=new N(1,0,0),mc=new N(0,1,0),gc=new N(0,0,1),bc={type:"added"},op={type:"removed"},Di={type:"childadded",child:null},br={type:"childremoved",child:null};class mt extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mt.DEFAULT_UP.clone();const e=new N,t=new Hn,i=new Qt,s=new N(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new ke}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(pc,e)}rotateY(e){return this.rotateOnAxis(mc,e)}rotateZ(e){return this.rotateOnAxis(gc,e)}translateOnAxis(e,t){return fc.copy(e).applyQuaternion(this.quaternion),this.position.add(fc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pc,e)}translateY(e){return this.translateOnAxis(mc,e)}translateZ(e){return this.translateOnAxis(gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ra.copy(e):ra.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(gs,ra,this.up):qn.lookAt(ra,gs,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(qn),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bc),Di.child=e,this.dispatchEvent(Di),Di.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(op),br.child=e,this.dispatchEvent(br),br.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bc),Di.child=e,this.dispatchEvent(Di),Di.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,ap),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,rp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),m=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}mt.DEFAULT_UP=new N(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class vt extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lp={type:"move"};class _r{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},oa={h:0,s:0,l:0};function vr(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Me{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ke.workingColorSpace){if(e=il(e,1),t=Ye(t,0,1),i=Ye(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=vr(r,a,e+1/3),this.g=vr(r,a,e),this.b=vr(r,a,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=Et){function i(a){a!==void 0&&parseFloat(a)<1&&Re("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Re("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Re("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){const i=od[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Re("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return Ke.workingToColorSpace(Wt.copy(this),e),Math.round(Ye(Wt.r*255,0,255))*65536+Math.round(Ye(Wt.g*255,0,255))*256+Math.round(Ye(Wt.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Wt.copy(this),t);const i=Wt.r,s=Wt.g,a=Wt.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case i:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-i)/u+2;break;case a:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Et){Ke.workingToColorSpace(Wt.copy(this),e);const t=Wt.r,i=Wt.g,s=Wt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(oa);const i=Us(oi.h,oa.h,t),s=Us(oi.s,oa.s,t),a=Us(oi.l,oa.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new Me;Me.NAMES=od;class ol{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Me(e),this.near=t,this.far=i}clone(){return new ol(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class cp extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const xn=new N,Xn=new N,Sr=new N,Kn=new N,Ii=new N,Fi=new N,_c=new N,Mr=new N,yr=new N,xr=new N,Tr=new at,Er=new at,wr=new at;class En{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),xn.subVectors(e,t),s.cross(xn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){xn.subVectors(s,t),Xn.subVectors(i,t),Sr.subVectors(e,t);const r=xn.dot(xn),o=xn.dot(Xn),l=xn.dot(Sr),c=Xn.dot(Xn),h=Xn.dot(Sr),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,m=(r*h-o*l)*d;return a.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Kn.x),l.addScaledVector(r,Kn.y),l.addScaledVector(o,Kn.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return Tr.setScalar(0),Er.setScalar(0),wr.setScalar(0),Tr.fromBufferAttribute(e,t),Er.fromBufferAttribute(e,i),wr.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Tr,a.x),r.addScaledVector(Er,a.y),r.addScaledVector(wr,a.z),r}static isFrontFacing(e,t,i,s){return xn.subVectors(i,t),Xn.subVectors(e,t),xn.cross(Xn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),xn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return En.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return En.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return En.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return En.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return En.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let r,o;Ii.subVectors(s,i),Fi.subVectors(a,i),Mr.subVectors(e,i);const l=Ii.dot(Mr),c=Fi.dot(Mr);if(l<=0&&c<=0)return t.copy(i);yr.subVectors(e,s);const h=Ii.dot(yr),u=Fi.dot(yr);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(i).addScaledVector(Ii,r);xr.subVectors(e,a);const f=Ii.dot(xr),m=Fi.dot(xr);if(m>=0&&f<=m)return t.copy(a);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Fi,o);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return _c.subVectors(a,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(_c,o);const p=1/(g+v+d);return r=v*p,o=d*p,t.copy(i).addScaledVector(Ii,r).addScaledVector(Fi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ii{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Tn):Tn.fromBufferAttribute(a,r),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),la.copy(i.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),ca.subVectors(this.max,bs),Ni.subVectors(e.a,bs),Ui.subVectors(e.b,bs),ki.subVectors(e.c,bs),li.subVectors(Ui,Ni),ci.subVectors(ki,Ui),Mi.subVectors(Ni,ki);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Mi.z,Mi.y,li.z,0,-li.x,ci.z,0,-ci.x,Mi.z,0,-Mi.x,-li.y,li.x,0,-ci.y,ci.x,0,-Mi.y,Mi.x,0];return!Ar(t,Ni,Ui,ki,ca)||(t=[1,0,0,0,1,0,0,0,1],!Ar(t,Ni,Ui,ki,ca))?!1:(ha.crossVectors(li,ci),t=[ha.x,ha.y,ha.z],Ar(t,Ni,Ui,ki,ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Yn=[new N,new N,new N,new N,new N,new N,new N,new N],Tn=new N,la=new ii,Ni=new N,Ui=new N,ki=new N,li=new N,ci=new N,Mi=new N,bs=new N,ca=new N,ha=new N,yi=new N;function Ar(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){yi.fromArray(n,a);const o=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),l=e.dot(yi),c=t.dot(yi),h=i.dot(yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const xt=new N,da=new Ge;let hp=0;class cn extends Ri{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=nd,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=e!==void 0?er(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):al(e,this.array)}}class ld extends cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class cd extends cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ht extends cn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const dp=new ii,_s=new N,Rr=new N;class Vn{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):dp.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);const t=_s.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(_s,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(Rr)),this.expandByPoint(_s.copy(e.center).sub(Rr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let up=0;const gn=new Ve,Cr=new mt,Oi=new N,an=new ii,vs=new ii,Ut=new N;class Kt extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cf(e)?cd:ld)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new ke().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,i){return gn.makeTranslation(e,t,i),this.applyMatrix4(gn),this}scale(e,t,i){return gn.makeScale(e,t,i),this.applyMatrix4(gn),this}lookAt(e){return Cr.lookAt(e),Cr.updateMatrix(),this.applyMatrix4(Cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ht(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];an.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];vs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(an.min,vs.min),an.expandByPoint(Ut),Ut.addVectors(an.max,vs.max),an.expandByPoint(Ut)):(an.expandByPoint(vs.min),an.expandByPoint(vs.max))}an.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)Ut.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(Ut));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ut.fromBufferAttribute(o,c),l&&(Oi.fromBufferAttribute(e,c),Ut.add(Oi)),s=Math.max(s,i.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new N,l[D]=new N;const h=new N,u=new N,d=new N,f=new Ge,m=new Ge,v=new Ge,g=new N,p=new N;function _(D,C,F){c[D]=c[C]=c[F]=1,h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,F),f.fromBufferAttribute(a,D),m.fromBufferAttribute(a,C),v.fromBufferAttribute(a,F),u.sub(h),d.sub(h),m.sub(f),v.sub(f);const O=1/(m.x*v.y-v.x*m.y);isFinite(O)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(O),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(O),o[D].add(g),o[C].add(g),o[F].add(g),l[D].add(p),l[C].add(p),l[F].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let D=0,C=M.length;D<C;++D){const F=M[D],O=F.start,U=F.count;for(let P=O,G=O+U;P<G;P+=3)_(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const S=new N,w=new N,A=new N,b=new N;function x(D){A.fromBufferAttribute(s,D),b.copy(A);const C=o[D];S.copy(C),S.sub(A.multiplyScalar(A.dot(C))).normalize(),w.crossVectors(b,C);const O=w.dot(l[D])<0?-1:1;r.setXYZW(D,S.x,S.y,S.z,O)}for(let D=0,C=i.count;D<C;++D)c[D]&&x(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new N,a=new N,r=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new cn(d,h,u)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Kt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const a=e.morphAttributes;for(const c in a){const h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nd,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=vc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=vc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function vc(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=zn()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const jt=new N;class ll{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?er(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){qa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new cn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ll(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):al(e,this.data.array)}}const Pr=new N,pp=new N,mp=new ke;class fi{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Pr.subVectors(i,t).cross(pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Pr),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||mp.getNormalMatrix(e),s=this.coplanarPoint(Pr).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let gp=0;class Sn extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=Fs,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fh,this.blendDst=Nh,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Re(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Re(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const jn=new N,Lr=new N,ua=new N,fa=new N;class tr{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Lr.copy(e).add(t).multiplyScalar(.5),ua.copy(t).sub(e).normalize(),fa.copy(this.origin).sub(Lr);const a=e.distanceTo(t)*.5,r=-this.direction.dot(ua),o=fa.dot(this.direction),l=-fa.dot(ua),c=fa.lengthSq(),h=Math.abs(1-r*r);let u,d,f,m;if(h>0)if(u=r*l-o,d=r*o-l,m=a*h,u>=0)if(d>=-m)if(d<=m){const v=1/h;u*=v,d*=v,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Lr).addScaledVector(ua,d),f}intersectSphere(e,t){if(e.radius<0)return null;jn.subVectors(e.center,this.origin);const i=jn.dot(this.direction),s=jn.dot(jn)-i*i,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,i,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-r.x,d=e.y-r.y,f=e.z-r.z,m=t.x-r.x,v=t.y-r.y,g=t.z-r.z,p=i.x-r.x,_=i.y-r.y,M=i.z-r.z,S=Math.abs(l),w=Math.abs(c),A=Math.abs(h);let b,x,D,C,F,O,U,P,G,q,B,ie;if(S>=w&&S>=A?(D=l,O=u,G=m,ie=p,l>=0?(b=c,x=h,C=d,F=f,U=v,P=g,q=_,B=M):(b=h,x=c,C=f,F=d,U=g,P=v,q=M,B=_)):w>=A?(D=c,O=d,G=v,ie=_,c>=0?(b=h,x=l,C=f,F=u,U=g,P=m,q=M,B=p):(b=l,x=h,C=u,F=f,U=m,P=g,q=p,B=M)):(D=h,O=f,G=g,ie=M,h>=0?(b=l,x=c,C=u,F=d,U=m,P=v,q=p,B=_):(b=c,x=l,C=d,F=u,U=v,P=m,q=_,B=p)),D===0)return null;const X=b/D,te=x/D,ne=1/D,Ee=C-X*O,Oe=F-te*O,$=U-X*G,be=P-te*G,ye=q-X*ie,Pe=B-te*ie,_e=ye*be-Pe*$,He=Ee*Pe-Oe*ye,Mt=$*Oe-be*Ee;if(s){if(_e<0||He<0||Mt<0)return null}else if((_e<0||He<0||Mt<0)&&(_e>0||He>0||Mt>0))return null;const De=_e+He+Mt;if(De===0)return null;const tt=ne*(_e*O+He*G+Mt*ie);return(De>0?tt<0:tt>0)?null:this.at(tt/De,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xt extends Sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Sc=new Ve,xi=new tr,pa=new Vn,Mc=new N,ma=new N,ga=new N,ba=new N,Dr=new N,_a=new N,yc=new N,va=new N;class rt extends mt{constructor(e=new Kt,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){_a.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],u=a[l];h!==0&&(Dr.fromBufferAttribute(u,e),r?_a.addScaledVector(Dr,h):_a.addScaledVector(Dr.sub(t),h))}t.add(_a)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(a),xi.copy(e.ray).recast(e.near),!(pa.containsPoint(xi.origin)===!1&&(xi.intersectSphere(pa,Mc)===null||xi.origin.distanceToSquared(Mc)>(e.far-e.near)**2))&&(Sc.copy(a).invert(),xi.copy(e.ray).applyMatrix4(Sc),!(i.boundingBox!==null&&xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,i){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=r[g.materialIndex],_=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=_,w=M;S<w;S+=3){const A=o.getX(S),b=o.getX(S+1),x=o.getX(S+2);s=Sa(this,p,e,i,c,h,u,A,b,x),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const _=o.getX(g),M=o.getX(g+1),S=o.getX(g+2);s=Sa(this,r,e,i,c,h,u,_,M,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=r[g.materialIndex],_=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=_,w=M;S<w;S+=3){const A=S,b=S+1,x=S+2;s=Sa(this,p,e,i,c,h,u,A,b,x),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const _=g,M=g+1,S=g+2;s=Sa(this,r,e,i,c,h,u,_,M,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function bp(n,e,t,i,s,a,r,o){let l;if(e.side===Zt?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===ni,o),l===null)return null;va.copy(o),va.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(va);return c<t.near||c>t.far?null:{distance:c,point:va.clone(),object:n}}function Sa(n,e,t,i,s,a,r,o,l,c){n.getVertexPosition(o,ma),n.getVertexPosition(l,ga),n.getVertexPosition(c,ba);const h=bp(n,e,t,i,ma,ga,ba,yc);if(h){const u=new N;En.getBarycoord(yc,ma,ga,ba,u),s&&(h.uv=En.getInterpolatedAttribute(s,o,l,c,u,new Ge)),a&&(h.uv1=En.getInterpolatedAttribute(a,o,l,c,u,new Ge)),r&&(h.normal=En.getInterpolatedAttribute(r,o,l,c,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new N,materialIndex:0};En.getNormal(ma,ga,ba,d.normal),h.face=d,h.barycoord=u}return h}const Ss=new at,xc=new at,Tc=new at,_p=new at,Ec=new Ve,Ma=new N,Ir=new Vn,wc=new Ve,Fr=new tr;class hd extends rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ec,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ma),this.boundingBox.expandByPoint(Ma)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ma),this.boundingSphere.expandByPoint(Ma)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(s),e.ray.intersectsSphere(Ir)!==!1&&(wc.copy(s).invert(),Fr.copy(e.ray).applyMatrix4(wc),!(this.boundingBox!==null&&Fr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Fr)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new at,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ec?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_f?this.bindMatrixInverse.copy(this.bindMatrix).invert():Re("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,s=this.geometry;xc.fromBufferAttribute(s.attributes.skinIndex,e),Tc.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ss.copy(t),t.set(0,0,0,0)):(Ss.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ss.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){const r=Tc.getComponent(a);if(r!==0){const o=xc.getComponent(a);Ec.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(_p.copy(Ss).applyMatrix4(Ec),r)}}return t.isVector4&&(t.w=Ss.w),t.applyMatrix4(this.bindMatrixInverse)}}class dd extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class os extends Pt{constructor(e=null,t=1,i=1,s,a,r,o,l,c=St,h=St,u,d){super(null,r,o,l,c,h,s,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ac=new Ve,vp=new Ve;class cl{constructor(e=[],t=[]){this.uuid=zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Re("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new Ve;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let a=0,r=e.length;a<r;a++){const o=e[a]?e[a].matrixWorld:vp;Ac.multiplyMatrices(o,t[a]),Ac.toArray(i,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new cl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new os(t,e,e,nn,vn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){const a=e.bones[i];let r=t[a];r===void 0&&(Re("Skeleton: No bone found with UUID:",a),r=new dd),this.bones.push(r),this.boneInverses.push(new Ve().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let s=0,a=t.length;s<a;s++){const r=t[s];e.bones.push(r.uuid);const o=i[s];e.boneInverses.push(o.toArray())}return e}}class Xa extends cn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Bi=new Ve,Rc=new Ve,ya=[],Cc=new ii,Sp=new Ve,Ms=new rt,ys=new Vn;class Mp extends rt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Sp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Bi),Cc.copy(e.boundingBox).applyMatrix4(Bi),this.boundingBox.union(Cc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Bi),ys.copy(e.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ys.copy(this.boundingSphere),ys.applyMatrix4(i),e.ray.intersectsSphere(ys)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Bi),Rc.multiplyMatrices(i,Bi),Ms.matrixWorld=Rc,Ms.raycast(e,ya);for(let r=0,o=ya.length;r<o;r++){const l=ya[r];l.instanceId=a,l.object=this,t.push(l)}ya.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new os(new Float32Array(s*this.count),s,this.count,Qo,vn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ti=new Vn,yp=new Ge(.5,.5),xa=new N;class Ys{constructor(e=new fi,t=new fi,i=new fi,s=new fi,a=new fi,r=new fi){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Rn,i=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],d=a[6],f=a[7],m=a[8],v=a[9],g=a[10],p=a[11],_=a[12],M=a[13],S=a[14],w=a[15];if(s[0].setComponents(c-r,f-h,p-m,w-_).normalize(),s[1].setComponents(c+r,f+h,p+m,w+_).normalize(),s[2].setComponents(c+o,f+u,p+v,w+M).normalize(),s[3].setComponents(c-o,f-u,p-v,w-M).normalize(),i)s[4].setComponents(l,d,g,S).normalize(),s[5].setComponents(c-l,f-d,p-g,w-S).normalize();else if(s[4].setComponents(c-l,f-d,p-g,w-S).normalize(),t===Rn)s[5].setComponents(c+l,f+d,p+g,w+S).normalize();else if(t===Xs)s[5].setComponents(l,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){Ti.center.set(0,0,0);const t=yp.distanceTo(e.center);return Ti.radius=.7071067811865476+t,Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(xa.x=s.normal.x>0?e.max.x:e.min.x,xa.y=s.normal.y>0?e.max.y:e.min.y,xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Pc=new Ve;class hl{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const a=t[s];Pc.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ys),i[s].setFromProjectionMatrix(Pc,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ys),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new hl().copy(this)}}class ud extends Sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ka=new N,Ya=new N,Lc=new Ve,xs=new tr,Ta=new Vn,Nr=new N,Dc=new N;class dl extends mt{constructor(e=new Kt,t=new ud){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)Ka.fromBufferAttribute(t,s-1),Ya.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ka.distanceTo(Ya);e.setAttribute("lineDistance",new ht(i,1))}else Re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=a,e.ray.intersectsSphere(Ta)===!1)return;Lc.copy(s).invert(),xs.copy(e.ray).applyMatrix4(Lc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let v=f,g=m-1;v<g;v+=c){const p=h.getX(v),_=h.getX(v+1),M=Ea(this,e,xs,l,p,_,v);M&&t.push(M)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(f),p=Ea(this,e,xs,l,v,g,m-1);p&&t.push(p)}}else{const f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let v=f,g=m-1;v<g;v+=c){const p=Ea(this,e,xs,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=Ea(this,e,xs,l,m-1,f,m-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Ea(n,e,t,i,s,a,r){const o=n.geometry.attributes.position;if(Ka.fromBufferAttribute(o,s),Ya.fromBufferAttribute(o,a),t.distanceSqToSegment(Ka,Ya,Nr,Dc)>i)return;Nr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Nr);if(!(c<e.near||c>e.far))return{distance:c,point:Dc.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const Ic=new N,Fc=new N;class xp extends dl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,a=t.count;s<a;s+=2)Ic.fromBufferAttribute(t,s),Fc.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ic.distanceTo(Fc);e.setAttribute("lineDistance",new ht(i,1))}else Re("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Tp extends dl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class fd extends Sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Nc=new Ve,Bo=new tr,wa=new Vn,Aa=new N;class Ep extends mt{constructor(e=new Kt,t=new fd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(s),wa.radius+=a,e.ray.intersectsSphere(wa)===!1)return;Nc.copy(s).invert(),Bo.copy(e.ray).applyMatrix4(Nc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let m=d,v=f;m<v;m++){const g=c.getX(m);Aa.fromBufferAttribute(u,g),Uc(Aa,g,l,s,e,t,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let m=d,v=f;m<v;m++)Aa.fromBufferAttribute(u,m),Uc(Aa,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Uc(n,e,t,i,s,a,r){const o=Bo.distanceSqToPoint(n);if(o<t){const l=new N;Bo.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class pd extends Pt{constructor(e=[],t=ts,i,s,a,r,o,l,c,h){super(e,t,i,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class as extends Pt{constructor(e,t,i=Bn,s,a,r,o=St,l=St,c,h=bi,u=1){if(h!==bi&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,a,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class md extends as{constructor(e,t=Bn,i=ts,s,a,r=St,o=St,l,c=bi){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class gd extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ls extends Kt{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,i,t,e,r,a,0),m("z","y","x",1,-1,i,t,-e,r,a,1),m("x","z","y",1,1,e,i,t,s,r,2),m("x","z","y",1,-1,e,i,-t,s,r,3),m("x","y","z",1,-1,e,t,i,s,a,4),m("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2));function m(v,g,p,_,M,S,w,A,b,x,D){const C=S/b,F=w/x,O=S/2,U=w/2,P=A/2,G=b+1,q=x+1;let B=0,ie=0;const X=new N;for(let te=0;te<q;te++){const ne=te*F-U;for(let Ee=0;Ee<G;Ee++){const Oe=Ee*C-O;X[v]=Oe*_,X[g]=ne*M,X[p]=P,c.push(X.x,X.y,X.z),X[v]=0,X[g]=0,X[p]=A>0?1:-1,h.push(X.x,X.y,X.z),u.push(Ee/b),u.push(1-te/x),B+=1}}for(let te=0;te<x;te++)for(let ne=0;ne<b;ne++){const Ee=d+ne+G*te,Oe=d+ne+G*(te+1),$=d+(ne+1)+G*(te+1),be=d+(ne+1)+G*te;l.push(Ee,Oe,be),l.push(Oe,$,be),ie+=6}o.addGroup(f,ie,D),f+=ie,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ul extends Kt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const a=[],r=[],o=[],l=[],c=new N,h=new Ge;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ul(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class fl extends Kt{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],u=[],d=[],f=[];let m=0;const v=[],g=i/2;let p=0;_(),r===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(f,2));function _(){const S=new N,w=new N;let A=0;const b=(t-e)/i;for(let x=0;x<=a;x++){const D=[],C=x/a,F=C*(t-e)+e;for(let O=0;O<=s;O++){const U=O/s,P=U*l+o,G=Math.sin(P),q=Math.cos(P);w.x=F*G,w.y=-C*i+g,w.z=F*q,u.push(w.x,w.y,w.z),S.set(G,b,q).normalize(),d.push(S.x,S.y,S.z),f.push(U,1-C),D.push(m++)}v.push(D)}for(let x=0;x<s;x++)for(let D=0;D<a;D++){const C=v[D][x],F=v[D+1][x],O=v[D+1][x+1],U=v[D][x+1];(e>0||D!==0)&&(h.push(C,F,U),A+=3),(t>0||D!==a-1)&&(h.push(F,O,U),A+=3)}c.addGroup(p,A,0),p+=A}function M(S){const w=m,A=new Ge,b=new N;let x=0;const D=S===!0?e:t,C=S===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,g*C,0),d.push(0,C,0),f.push(.5,.5),m++;const F=m;for(let O=0;O<=s;O++){const P=O/s*l+o,G=Math.cos(P),q=Math.sin(P);b.x=D*q,b.y=g*C,b.z=D*G,u.push(b.x,b.y,b.z),d.push(0,C,0),A.x=G*.5+.5,A.y=q*.5*C+.5,f.push(A.x,A.y),m++}for(let O=0;O<s;O++){const U=w+O,P=F+O;S===!0?h.push(P,P+1,U):h.push(P+1,P,U),x+=3}c.addGroup(p,x,S===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class pl extends Kt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const a=[],r=[];o(s),c(i),h(),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(a.slice(),3)),this.setAttribute("uv",new ht(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const M=new N,S=new N,w=new N;for(let A=0;A<t.length;A+=3)f(t[A+0],M),f(t[A+1],S),f(t[A+2],w),l(M,S,w,_)}function l(_,M,S,w){const A=w+1,b=[];for(let x=0;x<=A;x++){b[x]=[];const D=_.clone().lerp(S,x/A),C=M.clone().lerp(S,x/A),F=A-x;for(let O=0;O<=F;O++)O===0&&x===A?b[x][O]=D:b[x][O]=D.clone().lerp(C,O/F)}for(let x=0;x<A;x++)for(let D=0;D<2*(A-x)-1;D++){const C=Math.floor(D/2);D%2===0?(d(b[x][C+1]),d(b[x+1][C]),d(b[x][C])):(d(b[x][C+1]),d(b[x+1][C+1]),d(b[x+1][C]))}}function c(_){const M=new N;for(let S=0;S<a.length;S+=3)M.x=a[S+0],M.y=a[S+1],M.z=a[S+2],M.normalize().multiplyScalar(_),a[S+0]=M.x,a[S+1]=M.y,a[S+2]=M.z}function h(){const _=new N;for(let M=0;M<a.length;M+=3){_.x=a[M+0],_.y=a[M+1],_.z=a[M+2];const S=g(_)/2/Math.PI+.5,w=p(_)/Math.PI+.5;r.push(S,1-w)}m(),u()}function u(){for(let _=0;_<r.length;_+=6){const M=r[_+0],S=r[_+2],w=r[_+4],A=Math.max(M,S,w),b=Math.min(M,S,w);A>.9&&b<.1&&(M<.2&&(r[_+0]+=1),S<.2&&(r[_+2]+=1),w<.2&&(r[_+4]+=1))}}function d(_){a.push(_.x,_.y,_.z)}function f(_,M){const S=_*3;M.x=e[S+0],M.y=e[S+1],M.z=e[S+2]}function m(){const _=new N,M=new N,S=new N,w=new N,A=new Ge,b=new Ge,x=new Ge;for(let D=0,C=0;D<a.length;D+=9,C+=6){_.set(a[D+0],a[D+1],a[D+2]),M.set(a[D+3],a[D+4],a[D+5]),S.set(a[D+6],a[D+7],a[D+8]),A.set(r[C+0],r[C+1]),b.set(r[C+2],r[C+3]),x.set(r[C+4],r[C+5]),w.copy(_).add(M).add(S).divideScalar(3);const F=g(w);v(A,C+0,_,F),v(b,C+2,M,F),v(x,C+4,S,F)}}function v(_,M,S,w){w<0&&_.x===1&&(r[M]=_.x-1),S.x===0&&S.z===0&&(r[M]=w/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pl(e.vertices,e.indices,e.radius,e.detail)}}class nr extends pl{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new nr(e.radius,e.detail)}}class $n extends Kt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const _=p*d-r;for(let M=0;M<c;M++){const S=M*u-a;m.push(S,-_,0),v.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const M=_+c*p,S=_+c*(p+1),w=_+1+c*(p+1),A=_+1+c*p;f.push(M,S,A),f.push(S,w,A)}this.setIndex(f),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(v,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.width,e.height,e.widthSegments,e.heightSegments)}}class js extends Kt{constructor(e=.5,t=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=e;const d=(t-e)/s,f=new N,m=new Ge;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){const p=a+g/i*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<s;v++){const g=v*(i+1);for(let p=0;p<i;p++){const _=p+g,M=_,S=_+i+1,w=_+i+2,A=_+1;o.push(M,S,A),o.push(S,w,A)}}this.setIndex(o),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ml extends Kt{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new N,d=new N,f=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){const _=[],M=p/i,S=r+M*o,w=e*Math.cos(S),A=Math.sqrt(e*e-w*w);let b=0;p===0&&r===0?b=.5/t:p===i&&l===Math.PI&&(b=-.5/t);for(let x=0;x<=t;x++){const D=x/t,C=s+D*a;u.x=-A*Math.cos(C),u.y=w,u.z=A*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(D+b,1-M),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){const M=h[p][_+1],S=h[p][_],w=h[p+1][_],A=h[p+1][_+1];(p!==0||r>0)&&f.push(M,S,A),(p!==i-1||l<Math.PI)&&f.push(S,w,A)}this.setIndex(f),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(v,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ml(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class wp extends Sn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Me(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function rs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(kc(s))s.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(kc(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Jt(n){const e={};for(let t=0;t<n.length;t++){const i=rs(n[t]);for(const s in i)e[s]=i[s]}return e}function kc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ap(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function bd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const Rp={clone:rs,merge:Jt};var Cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ai extends Sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cp,this.fragmentShader=Pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=Ap(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Me().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new at().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ke().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ve().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Lp extends Ai{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Js extends Sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Cn extends Js{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Dp extends Sn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Me(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Ip extends Sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Fp extends Sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function pi(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ps(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Np(n){function e(s,a){return n[s]-n[a]}const t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Oc(n,e,t){const i=n.length,s=new n.constructor(i);for(let a=0,r=0;r!==i;++a){const o=t[a]*e;for(let l=0;l!==e;++l)s[r++]=n[o+l]}return s}function Up(n,e,t,i){let s=1,a=n[0];for(;a!==void 0&&a[i]===void 0;)a=n[s++];if(a===void 0)return;let r=a[i];if(r!==void 0)if(Array.isArray(r))do r=a[i],r!==void 0&&(e.push(a.time),t.push(...r)),a=n[s++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[i],r!==void 0&&(e.push(a.time),r.toArray(t,t.length)),a=n[s++];while(a!==void 0);else do r=a[i],r!==void 0&&(e.push(a.time),t.push(r)),a=n[s++];while(a!==void 0)}class cs{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,s=t[i],a=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=a)){const o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break n}for(;i<r;){const o=i+r>>>1;e<t[o]?r=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class kp extends cs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(e,t,i){const s=this.parameterPositions;let a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case ic:a=e,o=2*t-i;break;case sc:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ic:r=e,l=2*i-t;break;case sc:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=t}const c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,i,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),v=m*m,g=v*m,p=-d*g+2*d*v-d*m,_=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,M=(-1-f)*g+(1.5+f)*v+.5*m,S=f*g-f*v;for(let w=0;w!==o;++w)a[w]=p*r[h+w]+_*r[c+w]+M*r[l+w]+S*r[u+w];return a}}class Op extends cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)a[d]=r[c+d]*u+r[l+d]*h;return a}}class Bp extends cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Gp extends cs{interpolate_(e,t,i,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){const m=(i-t)/(s-t),v=1-m;for(let g=0;g!==o;++g)a[g]=r[c+g]*v+r[l+g]*m;return a}const d=o*2,f=e-1;for(let m=0;m!==o;++m){const v=r[c+m],g=r[l+m],p=f*d+m*2,_=u[p],M=u[p+1],S=e*d+m*2,w=h[S],A=h[S+1],b=zp(i,t,_,w,s);a[m]=_d(b,v,M,A,g)}return a}}function _d(n,e,t,i,s){const a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*s}function Hp(n,e,t,i,s){const a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(s-i)}function zp(n,e,t,i,s){let a=(n-e)/(s-e);for(let r=0;r<8;r++){const o=_d(a,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;const l=Hp(a,e,t,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}class Pn{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pi(t,this.TimeBufferType),this.values=pi(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:pi(e.times,Array),values:pi(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ps(e.settings)&&(i.settings={inTangents:pi(e.settings.inTangents,Array),outTangents:pi(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Bp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Op(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Gp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ws:t=this.InterpolantFactoryMethodDiscrete;break;case qs:t=this.InterpolantFactoryMethodLinear;break;case dr:t=this.InterpolantFactoryMethodSmooth;break;case tc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Re("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return dr;case this.InterpolantFactoryMethodBezier:return tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ps(this.settings)&&(Bc(this.settings.inTangents,e),Bc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ps(this.settings)&&(Gc(this.settings.inTangents,e),Gc(this.settings.outTangents,e))}return this}trim(e,t){const i=this.times,s=i.length;let a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);const o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,s=this.values,a=i.length;a===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){Fe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Fe("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&Pf(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){Fe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===dr,a=e.length-1;let r=1;for(let o=1;o<a;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){const v=t[u+m];if(v!==t[d+m]||v!==t[f+m]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];const u=o*i,d=r*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ps(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Bc(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Gc(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=qs;class hs extends Pn{constructor(e,t,i){super(e,t,i)}}hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Ws;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;class vd extends Pn{constructor(e,t,i,s){super(e,t,i,s)}}vd.prototype.ValueTypeName="color";class $s extends Pn{constructor(e,t,i,s){super(e,t,i,s)}}$s.prototype.ValueTypeName="number";class Vp extends cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)Qt.slerpFlat(a,0,r,c-o,r,c,l);return a}}class Zs extends Pn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Vp(this.times,this.values,this.getValueSize(),e)}}Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;class ds extends Pn{constructor(e,t,i){super(e,t,i)}}ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Ws;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;class ja extends Pn{constructor(e,t,i,s){super(e,t,i,s)}}ja.prototype.ValueTypeName="vector";class Wp{constructor(e="",t=-1,i=[],s=vf){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,s=1/(e.fps||1);for(let r=0,o=i.length;r!==o;++r)t.push(Xp(i[r]).scale(s));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){const t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,r=i.length;a!==r;++a)t.push(Pn.toJSON(i[a]));return s}static CreateFromMorphTargetSequence(e,t,i,s){const a=t.length,r=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);const h=Np(l);l=Oc(l,1,h),c=Oc(c,1,h),!s&&l[0]===0&&(l.push(a),c.push(c[0])),r.push(new $s(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,r)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const s={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(a);if(h&&h.length>1){const u=h[1];let d=s[u];d||(s[u]=d=[]),d.push(c)}}const r=[];for(const o in s)r.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return r}resetDuration(){const e=this.tracks;let t=0;for(let i=0,s=e.length;i!==s;++i){const a=this.tracks[i];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function qp(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $s;case"vector":case"vector2":case"vector3":case"vector4":return ja;case"color":return vd;case"quaternion":return Zs;case"bool":case"boolean":return hs;case"string":return ds}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Xp(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=qp(n.type);if(n.times===void 0){const i=[],s=[];Up(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Ps(n.settings)&&(t.settings={inTangents:pi(n.settings.inTangents,Float32Array),outTangents:pi(n.settings.outTangents,Float32Array)}),t}const Zn={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Hc(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Hc(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Hc(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Kp{constructor(e,t,i){const s=this;let a=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Yp=new Kp;class us{constructor(e){this.manager=e!==void 0?e:Yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}us.DEFAULT_MATERIAL_NAME="__DEFAULT";const Jn={};class jp extends Error{constructor(e,t){super(e),this.response=t}}class Sd extends us{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=Zn.get(`file:${e}`);if(a!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);return}if(Jn[e]!==void 0){Jn[e].push({onLoad:t,onProgress:i,onError:s});return}Jn[e]=[],Jn[e].push({onLoad:t,onProgress:i,onError:s});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Re("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Jn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0;let v=0;const g=new ReadableStream({start(p){_();function _(){u.read().then(({done:M,value:S})=>{if(M)p.close();else{v+=S.byteLength;const w=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:f});for(let A=0,b=h.length;A<b;A++){const x=h[A];x.onProgress&&x.onProgress(w)}p.enqueue(S),_()}},M=>{p.error(M)})}}});return new Response(g)}else throw new jp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Zn.add(`file:${e}`,c);const h=Jn[e];delete Jn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Jn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Jn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Gi=new WeakMap;class Jp extends us{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=Zn.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let u=Gi.get(r);u===void 0&&(u=[],Gi.set(r,u)),u.push({onLoad:t,onError:s})}return r}const o=Ks("img");function l(){h(),t&&t(this);const u=Gi.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Gi.delete(this),a.manager.itemEnd(e)}function c(u){h(),s&&s(u),Zn.remove(`image:${e}`);const d=Gi.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(u)}Gi.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Zn.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class $p extends us{constructor(e){super(e)}load(e,t,i,s){const a=new Pt,r=new Jp(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,s),a}}class ir extends mt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Zp extends ir{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ur=new Ve,zc=new N,Vc=new N;class gl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;zc.setFromMatrixPosition(e.matrixWorld),t.position.copy(zc),Vc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ur.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ur,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===Xs||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ur)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ra=new N,Ca=new Qt,Dn=new N;class Md extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ra,Ca,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Ca,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ra,Ca,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Ca,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const hi=new N,Wc=new Ge,qc=new Ge;class tn extends Md{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,Wc,qc),t.subVectors(qc,Wc)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ns*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Qp extends gl{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=ss*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class yd extends ir{constructor(e,t,i=0,s=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.distance=i,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new Qp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class em extends gl{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}}class tm extends ir{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new em}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class bl extends Md{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class nm extends gl{constructor(){super(new bl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Go extends ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new nm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ks{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const kr=new WeakMap;class im extends us{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Re("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Re("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=Zn.get(`image-bitmap:${e}`);if(r!==void 0){if(a.manager.itemStart(e),r.then){r.then(c=>{kr.has(r)===!0?(s&&s(kr.get(r)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return Zn.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){s&&s(c),kr.set(l,c),Zn.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});Zn.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Hi=-90,zi=1;class Ho extends mt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new tn(Hi,zi,e,t);s.layers=this.layers,this.add(s);const a=new tn(Hi,zi,e,t);a.layers=this.layers,this.add(a);const r=new tn(Hi,zi,e,t);r.layers=this.layers,this.add(r);const o=new tn(Hi,zi,e,t);o.layers=this.layers,this.add(o);const l=new tn(Hi,zi,e,t);l.layers=this.layers,this.add(l);const c=new tn(Hi,zi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class sm extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const _l="\\[\\]\\.:\\/",am=new RegExp("["+_l+"]","g"),vl="[^"+_l+"]",rm="[^"+_l.replace("\\.","")+"]",om=/((?:WC+[\/:])*)/.source.replace("WC",vl),lm=/(WCOD+)?/.source.replace("WCOD",rm),cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vl),hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vl),dm=new RegExp("^"+om+lm+cm+hm+"$"),um=["material","materials","bones","map"];class fm{constructor(e,t,i){const s=i||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class st{constructor(e,t,i){this.path=t,this.parsedPath=i||st.parseTrackName(t),this.node=st.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new st.Composite(e,t,i):new st(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(am,"")}static parseTrackName(e){const t=dm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const a=i.nodeName.substring(s+1);um.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(a){for(let r=0;r<a.length;r++){const o=a[r];if(o.name===t||o.uuid===t)return o;const l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,s=t.propertyName;let a=t.propertyIndex;if(e||(e=st.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[s];if(r===void 0){const c=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}st.Composite=fm;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Xc(n,e,t,i){const s=pm(i);switch(t){case Jh:return n*e;case Qo:return n*e/s.components*s.byteLength;case el:return n*e/s.components*s.byteLength;case wi:return n*e*2/s.components*s.byteLength;case tl:return n*e*2/s.components*s.byteLength;case $h:return n*e*3/s.components*s.byteLength;case nn:return n*e*4/s.components*s.byteLength;case nl:return n*e*4/s.components*s.byteLength;case Fa:case Na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ua:case ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lo:case ho:return Math.max(n,16)*Math.max(e,8)/4;case oo:case co:return Math.max(n,8)*Math.max(e,8)/2;case uo:case fo:case mo:case go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case po:case Ha:case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case So:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case yo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case To:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Co:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Po:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Do:case Io:case Fo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case No:case Uo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case za:case ko:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pm(n){switch(n){case on:case Xh:return{byteLength:1,components:1};case Vs:case Kh:case Gn:return{byteLength:2,components:1};case $o:case Zo:return{byteLength:2,components:4};case Bn:case Jo:case vn:return{byteLength:4,components:1};case Yh:case jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jo}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xd(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function mm(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const v=u[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,_m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Cm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Pm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Bm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Gm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Km=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ng=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,og=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ug=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,fg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,pg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,mg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Eg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Og=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,e0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,c0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,h0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,p0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const m0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,y0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,x0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,T0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,R0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,C0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,P0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,F0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,U0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,k0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,O0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,B0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,G0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,z0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,W0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,q0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,K0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Y0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qe={alphahash_fragment:gm,alphahash_pars_fragment:bm,alphamap_fragment:_m,alphamap_pars_fragment:vm,alphatest_fragment:Sm,alphatest_pars_fragment:Mm,aomap_fragment:ym,aomap_pars_fragment:xm,batching_pars_vertex:Tm,batching_vertex:Em,begin_vertex:wm,beginnormal_vertex:Am,bsdfs:Rm,iridescence_fragment:Cm,bumpmap_pars_fragment:Pm,clipping_planes_fragment:Lm,clipping_planes_pars_fragment:Dm,clipping_planes_pars_vertex:Im,clipping_planes_vertex:Fm,color_fragment:Nm,color_pars_fragment:Um,color_pars_vertex:km,color_vertex:Om,common:Bm,defaultnormal_vertex:Gm,displacementmap_pars_vertex:Hm,displacementmap_vertex:zm,emissivemap_fragment:Vm,emissivemap_pars_fragment:Wm,colorspace_fragment:qm,colorspace_pars_fragment:Xm,envmap_fragment:Km,envmap_common_pars_fragment:Ym,envmap_pars_fragment:jm,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:og,envmap_vertex:$m,fog_vertex:Zm,fog_pars_vertex:Qm,fog_fragment:eg,fog_pars_fragment:tg,gradientmap_pars_fragment:ng,lightmap_pars_fragment:ig,lights_lambert_fragment:sg,lights_lambert_pars_fragment:ag,lights_pars_begin:rg,lights_toon_fragment:lg,lights_toon_pars_fragment:cg,lights_phong_fragment:hg,lights_phong_pars_fragment:dg,lights_physical_fragment:ug,lights_physical_pars_fragment:fg,lights_fragment_begin:pg,lights_fragment_maps:mg,lights_fragment_end:gg,lightprobes_pars_fragment:bg,logdepthbuf_fragment:_g,logdepthbuf_pars_fragment:vg,logdepthbuf_pars_vertex:Sg,logdepthbuf_vertex:Mg,map_fragment:yg,map_pars_fragment:xg,map_particle_fragment:Tg,map_particle_pars_fragment:Eg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:Ag,morphinstance_vertex:Rg,morphcolor_vertex:Cg,morphnormal_vertex:Pg,morphtarget_pars_vertex:Lg,morphtarget_vertex:Dg,normal_fragment_begin:Ig,normal_fragment_maps:Fg,normal_pars_fragment:Ng,normal_pars_vertex:Ug,normal_vertex:kg,normalmap_pars_fragment:Og,clearcoat_normal_fragment_begin:Bg,clearcoat_normal_fragment_maps:Gg,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:zg,opaque_fragment:Vg,packing:Wg,premultiplied_alpha_fragment:qg,project_vertex:Xg,dithering_fragment:Kg,dithering_pars_fragment:Yg,roughnessmap_fragment:jg,roughnessmap_pars_fragment:Jg,shadowmap_pars_fragment:$g,shadowmap_pars_vertex:Zg,shadowmap_vertex:Qg,shadowmask_pars_fragment:e0,skinbase_vertex:t0,skinning_pars_vertex:n0,skinning_vertex:i0,skinnormal_vertex:s0,specularmap_fragment:a0,specularmap_pars_fragment:r0,tonemapping_fragment:o0,tonemapping_pars_fragment:l0,transmission_fragment:c0,transmission_pars_fragment:h0,uv_pars_fragment:d0,uv_pars_vertex:u0,uv_vertex:f0,worldpos_vertex:p0,background_vert:m0,background_frag:g0,backgroundCube_vert:b0,backgroundCube_frag:_0,cube_vert:v0,cube_frag:S0,depth_vert:M0,depth_frag:y0,distance_vert:x0,distance_frag:T0,equirect_vert:E0,equirect_frag:w0,linedashed_vert:A0,linedashed_frag:R0,meshbasic_vert:C0,meshbasic_frag:P0,meshlambert_vert:L0,meshlambert_frag:D0,meshmatcap_vert:I0,meshmatcap_frag:F0,meshnormal_vert:N0,meshnormal_frag:U0,meshphong_vert:k0,meshphong_frag:O0,meshphysical_vert:B0,meshphysical_frag:G0,meshtoon_vert:H0,meshtoon_frag:z0,points_vert:V0,points_frag:W0,shadow_vert:q0,shadow_frag:X0,sprite_vert:K0,sprite_frag:Y0},ge={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Nn={basic:{uniforms:Jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Jt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Jt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Me(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Jt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Jt([ge.points,ge.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Jt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Jt([ge.common,ge.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Jt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Jt([ge.sprite,ge.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Jt([ge.common,ge.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Jt([ge.lights,ge.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Nn.physical={uniforms:Jt([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const Pa={r:0,b:0,g:0},j0=new Ve,Td=new ke;Td.set(-1,0,0,0,1,0,0,0,1);function J0(n,e,t,i,s,a){const r=new Me(0);let o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){const S=_.backgroundBlurriness>0;M=e.get(M,S)}return M}function m(_){let M=!1;const S=f(_);S===null?g(r,o):S&&S.isColor&&(g(S,1),M=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(_,M){const S=f(M);S&&S.isCubeTexture?(c===void 0&&(c=new rt(new ls(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:rs(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(j0.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Td),c.material.toneMapped=Ke.getTransfer(S.colorSpace)!==it,(h!==S||u!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new rt(new $n(2,2),new Ai({name:"BackgroundMaterial",uniforms:rs(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(S.colorSpace)!==it,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,M){_.getRGB(Pa,bd(n)),t.buffers.color.setClear(Pa.r,Pa.g,Pa.b,M,a)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(_,M=1){r.set(_),o=M,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(r,o)},render:m,addToRenderList:v,dispose:p}}function $0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let a=s,r=!1;function o(F,O,U,P,G){let q=!1;const B=u(F,P,U,O);a!==B&&(a=B,c(a.object)),q=f(F,P,U,G),q&&m(F,P,U,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,S(F,O,U,P),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function u(F,O,U,P){const G=P.wireframe===!0;let q=i[O.id];q===void 0&&(q={},i[O.id]=q);const B=F.isInstancedMesh===!0?F.id:0;let ie=q[B];ie===void 0&&(ie={},q[B]=ie);let X=ie[U.id];X===void 0&&(X={},ie[U.id]=X);let te=X[G];return te===void 0&&(te=d(l()),X[G]=te),te}function d(F){const O=[],U=[],P=[];for(let G=0;G<t;G++)O[G]=0,U[G]=0,P[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:P,object:F,attributes:{},index:null}}function f(F,O,U,P){const G=a.attributes,q=O.attributes;let B=0;const ie=U.getAttributes();for(const X in ie)if(ie[X].location>=0){const ne=G[X];let Ee=q[X];if(Ee===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(Ee=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(Ee=F.instanceColor)),ne===void 0||ne.attribute!==Ee||Ee&&ne.data!==Ee.data)return!0;B++}return a.attributesNum!==B||a.index!==P}function m(F,O,U,P){const G={},q=O.attributes;let B=0;const ie=U.getAttributes();for(const X in ie)if(ie[X].location>=0){let ne=q[X];ne===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(ne=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(ne=F.instanceColor));const Ee={};Ee.attribute=ne,ne&&ne.data&&(Ee.data=ne.data),G[X]=Ee,B++}a.attributes=G,a.attributesNum=B,a.index=P}function v(){const F=a.newAttributes;for(let O=0,U=F.length;O<U;O++)F[O]=0}function g(F){p(F,0)}function p(F,O){const U=a.newAttributes,P=a.enabledAttributes,G=a.attributeDivisors;U[F]=1,P[F]===0&&(n.enableVertexAttribArray(F),P[F]=1),G[F]!==O&&(n.vertexAttribDivisor(F,O),G[F]=O)}function _(){const F=a.newAttributes,O=a.enabledAttributes;for(let U=0,P=O.length;U<P;U++)O[U]!==F[U]&&(n.disableVertexAttribArray(U),O[U]=0)}function M(F,O,U,P,G,q,B){B===!0?n.vertexAttribIPointer(F,O,U,G,q):n.vertexAttribPointer(F,O,U,P,G,q)}function S(F,O,U,P){v();const G=P.attributes,q=U.getAttributes(),B=O.defaultAttributeValues;for(const ie in q){const X=q[ie];if(X.location>=0){let te=G[ie];if(te===void 0&&(ie==="instanceMatrix"&&F.instanceMatrix&&(te=F.instanceMatrix),ie==="instanceColor"&&F.instanceColor&&(te=F.instanceColor)),te!==void 0){const ne=te.normalized,Ee=te.itemSize,Oe=e.get(te);if(Oe===void 0)continue;const $=Oe.buffer,be=Oe.type,ye=Oe.bytesPerElement,Pe=be===n.INT||be===n.UNSIGNED_INT||te.gpuType===Jo;if(te.isInterleavedBufferAttribute){const _e=te.data,He=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Mt=te.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let De=0;De<X.locationSize;De++)p(X.location+De,_e.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let De=0;De<X.locationSize;De++)g(X.location+De);n.bindBuffer(n.ARRAY_BUFFER,$);for(let De=0;De<X.locationSize;De++)M(X.location+De,Ee/X.locationSize,be,ne,He*ye,(Mt+Ee/X.locationSize*De)*ye,Pe)}else{if(te.isInstancedBufferAttribute){for(let _e=0;_e<X.locationSize;_e++)p(X.location+_e,te.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let _e=0;_e<X.locationSize;_e++)g(X.location+_e);n.bindBuffer(n.ARRAY_BUFFER,$);for(let _e=0;_e<X.locationSize;_e++)M(X.location+_e,Ee/X.locationSize,be,ne,Ee*ye,Ee/X.locationSize*_e*ye,Pe)}}else if(B!==void 0){const ne=B[ie];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(X.location,ne);break;case 3:n.vertexAttrib3fv(X.location,ne);break;case 4:n.vertexAttrib4fv(X.location,ne);break;default:n.vertexAttrib1fv(X.location,ne)}}}}_()}function w(){D();for(const F in i){const O=i[F];for(const U in O){const P=O[U];for(const G in P){const q=P[G];for(const B in q)h(q[B].object),delete q[B];delete P[G]}}delete i[F]}}function A(F){if(i[F.id]===void 0)return;const O=i[F.id];for(const U in O){const P=O[U];for(const G in P){const q=P[G];for(const B in q)h(q[B].object),delete q[B];delete P[G]}}delete i[F.id]}function b(F){for(const O in i){const U=i[O];for(const P in U){const G=U[P];if(G[F.id]===void 0)continue;const q=G[F.id];for(const B in q)h(q[B].object),delete q[B];delete G[F.id]}}}function x(F){for(const O in i){const U=i[O],P=F.isInstancedMesh===!0?F.id:0,G=U[P];if(G!==void 0){for(const q in G){const B=G[q];for(const ie in B)h(B[ie].object),delete B[ie];delete G[q]}delete U[P],Object.keys(U).length===0&&delete i[O]}}}function D(){C(),r=!0,a!==s&&(a=s,c(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:x,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function Z0(n,e,t){let i;function s(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Q0(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(b){return!(b!==nn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const x=b===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==on&&b!==vn&&!x&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Re("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:S,maxSamples:w,samples:A}}function eb(n){const e=this;let t=null,i=0,s=!1,a=!1;const r=new fi,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||a&&!g)a?h(null):c();else{const _=a?0:i,M=_*4;let S=p.clippingState||null;l.value=S,S=h(m,d,M,f);for(let w=0;w!==M;++w)S[w]=t[w];p.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,S=f;M!==v;++M,S+=4)r.copy(u[M]).applyMatrix4(_,o),r.normal.toArray(g,S),g[S+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}class Sl extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new pd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ls(5,5,5),a=new Ai({name:"CubemapFromEquirect",uniforms:rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:ji});a.uniforms.tEquirect.value=t;const r=new rt(s,a),o=t.minFilter;return t.minFilter===kn&&(t.minFilter=Ct),new Ho(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}}const Kc=256,tb=3,nb=20,Ed=256,wd=16,ib=3,sb=new N,ab=new Me;class Ja{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ho(1,10,null),this._boxMesh=new rt(new ls(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){const{size:r=256,position:o=sb}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(ab));const g=new Ho(i,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kc,sd(e))}_fromTexture(e,t){e.mapping===ts||e.mapping===Hs?this._setSize(e.image.length===0?Kc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Yc(e,!1,!1),i=Math.log2(e)-tb;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Yc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ts||e.mapping===Hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rb(),this._integrationMaterial=ob());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/wd);for(let r=0;r<=i;r++){const o=Ja.lodToRoughness(r,i);if(r>i-ib)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Ed*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lb());const i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(a,0,i)}}function Yc(n,e,t){return new Sl(n,{minFilter:kn,generateMipmaps:e,type:Gn,colorSpace:hn,depthBuffer:t})}function ea(n,e,t){return new Ai({name:n,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:Zt,blending:ji,depthTest:!1,depthWrite:!1})}function rb(){return ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ed}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ob(){return ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function lb(){return ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function jc(){return ea("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Jc(){return ea("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cb(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?r(d):a(d)}function a(d){if(d&&d.isTexture){const f=d.mapping;if(f===cr||f===hr)if(e.has(d)){const m=e.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const v=new Sl(m.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,m=f===cr||f===hr,v=f===ts||f===Hs;if(m||v){let g=t.get(d);const p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Ja(n)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const _=d.image;return m&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new Ja(n)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===cr?d.mapping=ts:f===hr&&(d.mapping=Hs),d}function l(d){let f=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&f++;return f===m}function c(d){const f=d.target;f.removeEventListener("dispose",c);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function hb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Ji("WebGLRenderer: "+i+" extension not supported."),s}}}function db(n,e,t,i){const s={},a=new WeakMap,r=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],r.unregister(m);const v=a.get(m);v&&(e.remove(v),a.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),r.register(v,v.id,v),t.memory.geometries++),v}function h(m){const v=m.attributes;for(const g in v)e.update(v[g],n.ARRAY_BUFFER)}function u(m){const v=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const _=v!==null?v.array.length:g.array.length/3-1,M=g.count>=65535?cd:ld,S=new M(Math.ceil(_/3)*6,1),w=S.array;if(v!==null){const b=v.array;p=v.version;for(let x=0,D=0;x<_;x+=3){const C=b[x+0],F=b[x+1],O=b[x+2];w[D++]=C,w[D++]=F,w[D++]=F,w[D++]=O,w[D++]=O,w[D++]=C}}else{p=g.version;for(let b=0,x=0;b<_;b+=3){const D=b+0,C=b+1,F=b+2;w[x++]=D,w[x++]=C,w[x++]=C,w[x++]=F,w[x++]=F,w[x++]=D}}S.version=p;const A=a.get(m);A&&e.remove(A),a.set(m,S)}function d(m){const v=a.get(m);if(v){const g=m.index;g!==null&&v.version<g.version&&u(m)}else u(m);return a.get(m)}function f(){for(const m in s){const v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function ub(n,e,t){let i;function s(u){i=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,d){n.drawElements(i,d,a,u*r),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,a,u*r,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,u,0,f);let v=0;for(let g=0;g<f;g++)v+=d[g];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Fe("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function pb(n,e,t){const i=new WeakMap,s=new at;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let C=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",C)};var f=C;d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let S=0;m===!0&&(S=1),v===!0&&(S=2),g===!0&&(S=3);let w=o.attributes.position.count*S,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const b=new Float32Array(w*A*4*u),x=new ad(b,w,A,u);x.type=vn,x.needsUpdate=!0;const D=S*4;for(let F=0;F<u;F++){const O=p[F],U=_[F],P=M[F],G=w*A*4*F;for(let q=0;q<O.count;q++){const B=q*D;m===!0&&(s.fromBufferAttribute(O,q),b[G+B+0]=s.x,b[G+B+1]=s.y,b[G+B+2]=s.z,b[G+B+3]=0),v===!0&&(s.fromBufferAttribute(U,q),b[G+B+4]=s.x,b[G+B+5]=s.y,b[G+B+6]=s.z,b[G+B+7]=0),g===!0&&(s.fromBufferAttribute(P,q),b[G+B+8]=s.x,b[G+B+9]=s.y,b[G+B+10]=s.z,b[G+B+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Ge(w,A)},i.set(o,d),o.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:a}}function mb(n,e,t,i,s){let a=new WeakMap;function r(c){const h=s.render.frame,u=c.geometry,d=e.get(c,u);if(a.get(d)!==h&&(e.update(d),a.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return d}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}const gb={[kh]:"LINEAR_TONE_MAPPING",[Oh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[Gh]:"ACES_FILMIC_TONE_MAPPING",[zh]:"AGX_TONE_MAPPING",[Vh]:"NEUTRAL_TONE_MAPPING",[Hh]:"CUSTOM_TONE_MAPPING"};function bb(n,e,t,i,s,a){const r=new On(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Kt;h.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ht([0,2,0,0,2,0],2));const u=new Lp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new rt(h,u),f=new bl(-1,1,1,-1,0,1);let m=null,v=null,g=!1,p,_=null,M=[],S=!1;this.setSize=function(w,A){r.setSize(w,A),o!==null&&o.setSize(w,A),l!==null&&l.setSize(w,A);for(let b=0;b<M.length;b++){const x=M[b];x.setSize&&x.setSize(w,A)}},this.setEffects=function(w){M=w,S=M.length>0&&M[0].isRenderPass===!0;const A=r.width,b=r.height;M.length>0&&o===null&&(o=new On(A,b,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new On(A,b,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));const x=s===!0&&M.some(D=>D.needsDepthTexture===!0);x!==(r.depthTexture!==null)&&(x===!0&&c===null&&(c=new as(A,b),a===!0&&(c.format=gi,c.type=is)),r.dispose(),r.depthTexture=x?c:null,r.resolveDepthBuffer=x,r.storeMultisampledDepthBuffer=x);for(let D=0;D<M.length;D++){const C=M[D];C.setSize&&C.setSize(A,b),x&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,A){if(g||w.toneMapping===Qn&&M.length===0)return!1;if(_=A,A!==null){const b=A.width,x=A.height;(r.width!==b||r.height!==x)&&this.setSize(b,x)}return S===!1&&w.setRenderTarget(r),p=w.toneMapping,w.toneMapping=Qn,!0},this.hasRenderPass=function(){return S},this.end=function(w,A){w.toneMapping=p,g=!0;let b=r,x=o;for(let D=0;D<M.length;D++){const C=M[D];C.enabled!==!1&&(C.render(w,x,b,A),C.needsSwap!==!1&&(b=x,x=x===o?l:o))}if(m!==w.outputColorSpace||v!==w.toneMapping){m=w.outputColorSpace,v=w.toneMapping,u.defines={},Ke.getTransfer(m)===it&&(u.defines.SRGB_TRANSFER="");const D=gb[v];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,w.setRenderTarget(_),w.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Ad=new Pt,Rd=new as(1,1),Cd=new md(1),Pd=new ad,Ld=new tp,Dd=new pd,$c=[],Zc=[],Qc=new Float32Array(16),eh=new Float32Array(9),th=new Float32Array(4);function fs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let a=$c[s];if(a===void 0&&(a=new Float32Array(s),$c[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function sr(n,e){let t=Zc[e];t===void 0&&(t=new Int32Array(e),Zc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _b(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function vb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),Dt(t,e)}}function Sb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),Dt(t,e)}}function Mb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),Dt(t,e)}}function yb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;th.set(i),n.uniformMatrix2fv(this.addr,!1,th),Dt(t,i)}}function xb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;eh.set(i),n.uniformMatrix3fv(this.addr,!1,eh),Dt(t,i)}}function Tb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;Qc.set(i),n.uniformMatrix4fv(this.addr,!1,Qc),Dt(t,i)}}function Eb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function wb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),Dt(t,e)}}function Ab(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),Dt(t,e)}}function Rb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),Dt(t,e)}}function Cb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Pb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),Dt(t,e)}}function Lb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),Dt(t,e)}}function Db(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),Dt(t,e)}}function ar(n){return n.version===0&&(n.compareFunction=td,n.needsUpdate=!0),n}function Ib(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=ar(Rd):a=Ad,t.setTexture2D(e||a,s)}function Fb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ld,s)}function Nb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ar(Cd):a=Dd,t.setTextureCube(e||a,s)}function Ub(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Pd,s)}function kb(n){switch(n){case 5126:return _b;case 35664:return vb;case 35665:return Sb;case 35666:return Mb;case 35674:return yb;case 35675:return xb;case 35676:return Tb;case 5124:case 35670:return Eb;case 35667:case 35671:return wb;case 35668:case 35672:return Ab;case 35669:case 35673:return Rb;case 5125:return Cb;case 36294:return Pb;case 36295:return Lb;case 36296:return Db;case 35678:case 36198:case 36298:case 36306:case 35682:return Ib;case 35679:case 36299:case 36307:return Fb;case 35680:case 36300:case 36308:case 36293:return Nb;case 36289:case 36303:case 36311:case 36292:return Ub}}function Ob(n,e){n.uniform1fv(this.addr,e)}function Bb(n,e){const t=fs(e,this.size,2);n.uniform2fv(this.addr,t)}function Gb(n,e){const t=fs(e,this.size,3);n.uniform3fv(this.addr,t)}function Hb(n,e){const t=fs(e,this.size,4);n.uniform4fv(this.addr,t)}function zb(n,e){const t=fs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Vb(n,e){const t=fs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Wb(n,e){const t=fs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qb(n,e){n.uniform1iv(this.addr,e)}function Xb(n,e){n.uniform2iv(this.addr,e)}function Kb(n,e){n.uniform3iv(this.addr,e)}function Yb(n,e){n.uniform4iv(this.addr,e)}function jb(n,e){n.uniform1uiv(this.addr,e)}function Jb(n,e){n.uniform2uiv(this.addr,e)}function $b(n,e){n.uniform3uiv(this.addr,e)}function Zb(n,e){n.uniform4uiv(this.addr,e)}function Qb(n,e,t){const i=this.cache,s=e.length,a=sr(t,s);Lt(i,a)||(n.uniform1iv(this.addr,a),Dt(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=ar(Rd):r=Ad;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function e_(n,e,t){const i=this.cache,s=e.length,a=sr(t,s);Lt(i,a)||(n.uniform1iv(this.addr,a),Dt(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Ld,a[r])}function t_(n,e,t){const i=this.cache,s=e.length,a=sr(t,s);Lt(i,a)||(n.uniform1iv(this.addr,a),Dt(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ar(Cd):r=Dd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function n_(n,e,t){const i=this.cache,s=e.length,a=sr(t,s);Lt(i,a)||(n.uniform1iv(this.addr,a),Dt(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Pd,a[r])}function i_(n){switch(n){case 5126:return Ob;case 35664:return Bb;case 35665:return Gb;case 35666:return Hb;case 35674:return zb;case 35675:return Vb;case 35676:return Wb;case 5124:case 35670:return qb;case 35667:case 35671:return Xb;case 35668:case 35672:return Kb;case 35669:case 35673:return Yb;case 5125:return jb;case 36294:return Jb;case 36295:return $b;case 36296:return Zb;case 35678:case 36198:case 36298:case 36306:case 35682:return Qb;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return n_}}class s_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=kb(t.type)}}class a_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i_(t.type)}}class r_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],i)}}}const Or=/(\w+)(\])?(\[|\.)?/g;function nh(n,e){n.seq.push(e),n.map[e.id]=e}function o_(n,e,t){const i=n.name,s=i.length;for(Or.lastIndex=0;;){const a=Or.exec(i),r=Or.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){nh(t,c===void 0?new s_(o,n,e):new a_(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new r_(o),nh(t,u)),t=u}}}class Oa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);o_(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function ih(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const l_=37297;let c_=0;function h_(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const sh=new ke;function d_(n){Ke._getMatrix(sh,Ke.workingColorSpace,n);const e=`mat3( ${sh.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(n)){case Wa:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ah(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+h_(n.getShaderSource(e),o)}else return a}function u_(n,e){const t=d_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const f_={[kh]:"Linear",[Oh]:"Reinhard",[Bh]:"Cineon",[Gh]:"ACESFilmic",[zh]:"AgX",[Vh]:"Neutral",[Hh]:"Custom"};function p_(n,e){const t=f_[e];return t===void 0?(Re("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const La=new N;function m_(){Ke.getLuminanceCoefficients(La);const n=La.x.toFixed(4),e=La.y.toFixed(4),t=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function b_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function __(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(e,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Ls(n){return n!==""}function rh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function oh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function zo(n){return n.replace(v_,S_)}function S_(n,e){const t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zo(t)}const M_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lh(n){return n.replace(M_,y_)}function y_(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function ch(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const x_={[Is]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function T_(n){return x_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const E_={[Hs]:"ENVMAP_MODE_REFRACTION"};function w_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":E_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const A_={[Uh]:"ENVMAP_BLENDING_MULTIPLY",[gf]:"ENVMAP_BLENDING_MIX",[bf]:"ENVMAP_BLENDING_ADD"};function R_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":A_[n.combine]||"ENVMAP_BLENDING_NONE"}function C_(n,e,t,i){const s=n.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=T_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=w_(t),u=R_(t),d=g_(t),f=b_(a),m=s.createProgram();let v,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ls).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ls).join(`
`),g.length>0&&(g+=`
`)):(v=[ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),g=[ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?qe.tonemapping_pars_fragment:"",t.toneMapping!==Qn?p_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,u_("linearToOutputTexel",t.outputColorSpace),m_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ls).join(`
`)),r=zo(r),r=rh(r,t),r=oh(r,t),o=zo(o),o=rh(o,t),o=oh(o,t),r=lh(r),o=lh(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=p+v+r,M=p+g+o,S=ih(s,s.VERTEX_SHADER,_),w=ih(s,s.FRAGMENT_SHADER,M);s.attachShader(m,S),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(C){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(w)||"",P=F.trim(),G=O.trim(),q=U.trim();let B=!0,ie=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,S,w);else{const X=ah(s,S,"vertex"),te=ah(s,w,"fragment");Fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+X+`
`+te)}else P!==""?Re("WebGLProgram: Program Info Log:",P):(G===""||q==="")&&(ie=!1);ie&&(C.diagnostics={runnable:B,programLog:P,vertexShader:{log:G,prefix:v},fragmentShader:{log:q,prefix:g}})}s.deleteShader(S),s.deleteShader(w),b=new Oa(s,m),x=__(s,m)}let b;this.getUniforms=function(){return b===void 0&&A(this),b};let x;this.getAttributes=function(){return x===void 0&&A(this),x};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,l_)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=w,this}let P_=0;class L_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new D_(e),t.set(e,i)),i}}class D_{constructor(e){this.id=P_++,this.code=e,this.usedTimes=0}}function I_(n){return n===wi||n===Ha||n===za}function F_(n,e,t,i,s,a){const r=new rd,o=new L_,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,x,D,C,F,O){const U=C.fog,P=F.geometry,G=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?C.environment:null,q=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,B=e.get(b.envMap||G,q),ie=d[b.type];let X=i.precision;b.precision!==null&&(X=i.getMaxPrecision(b.precision),X!==b.precision&&Re("WebGLProgram.getParameters:",b.precision,"not supported, using",X,"instead."));const te=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ne=te!==void 0?te.length:0;let Ee=0;P.morphAttributes.position!==void 0&&(Ee=1),P.morphAttributes.normal!==void 0&&(Ee=2),P.morphAttributes.color!==void 0&&(Ee=3);let Oe,$,be,ye;if(ie){const me=Nn[ie];Oe=me.vertexShader,$=me.fragmentShader}else{Oe=b.vertexShader,$=b.fragmentShader;const me=o.getVertexShaderStage(b),nt=o.getFragmentShaderStage(b);o.update(b,me,nt),be=me.id,ye=nt.id}const Pe=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),He=F.isInstancedMesh===!0,Mt=F.isBatchedMesh===!0,De=!!b.map,tt=!!b.matcap,ot=!!B,je=ot&&B.isPMREMTexture===!0,Ot=!!b.aoMap,At=!!b.lightMap,en=!!b.bumpMap&&b.wireframe===!1,gt=!!b.normalMap,Ln=!!b.displacementMap,It=!!b.emissiveMap,dn=!!b.metalnessMap,un=!!b.roughnessMap,fn=b.anisotropy>0,k=b.clearcoat>0,pn=b.diffuseRoughness>0,ut=b.dispersion>0,ft=b.retroreflectivity>0,pe=b.iridescence>0,Rt=b.sheen>0,Le=b.transmission>0,Ue=fn&&!!b.anisotropyMap,R=k&&!!b.clearcoatMap,y=k&&!!b.clearcoatNormalMap,z=k&&!!b.clearcoatRoughnessMap,se=pn&&!!b.diffuseRoughnessMap,ee=pe&&!!b.iridescenceMap,oe=pe&&!!b.iridescenceThicknessMap,ue=Rt&&!!b.sheenColorMap,j=Rt&&!!b.sheenRoughnessMap,J=!!b.specularMap,ce=!!b.specularColorMap,L=!!b.specularIntensityMap,Z=Le&&!!b.transmissionMap,K=Le&&!!b.thicknessMap,he=!!b.gradientMap,re=!!b.alphaMap,le=b.alphaTest>0,Ae=!!b.alphaHash,We=!!b.extensions;let ae=Qn;b.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ae=n.toneMapping);const Ce=je?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ze={shaderID:ie,shaderType:b.type,shaderName:b.name,vertexShader:Oe,fragmentShader:$,defines:b.defines,customVertexShaderID:be,customFragmentShaderID:ye,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:X,batching:Mt,batchingColor:Mt&&F._colorsTexture!==null,instancing:He,instancingColor:He&&F.instanceColor!==null,instancingMorph:He&&F.morphTexture!==null,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:De,matcap:tt,envMap:ot,envMapMode:ot&&B.mapping,envMapPMREM:je,envMapMaxLod:je?Ce.length-1:null,envMapSize:je?Ce[0].width:null,aoMap:Ot,lightMap:At,bumpMap:en,normalMap:gt,displacementMap:Ln,emissiveMap:It,normalMapObjectSpace:gt&&b.normalMapType===yf,normalMapTangentSpace:gt&&b.normalMapType===Va,packedNormalMap:gt&&b.normalMapType===Va&&I_(b.normalMap.format),metalnessMap:dn,roughnessMap:un,anisotropy:fn,anisotropyMap:Ue,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:z,diffuseRoughness:pn,diffuseRoughnessMap:se,dispersion:ut,retroreflection:ft,iridescence:pe,iridescenceMap:ee,iridescenceThicknessMap:oe,sheen:Rt,sheenColorMap:ue,sheenRoughnessMap:j,specularMap:J,specularColorMap:ce,specularIntensityMap:L,transmission:Le,transmissionMap:Z,thicknessMap:K,gradientMap:he,opaque:b.transparent===!1&&b.blending===Fs&&b.alphaToCoverage===!1,alphaMap:re,alphaTest:le,alphaHash:Ae,combine:b.combine,mapUv:De&&f(b.map.channel),aoMapUv:Ot&&f(b.aoMap.channel),lightMapUv:At&&f(b.lightMap.channel),bumpMapUv:en&&f(b.bumpMap.channel),normalMapUv:gt&&f(b.normalMap.channel),displacementMapUv:Ln&&f(b.displacementMap.channel),emissiveMapUv:It&&f(b.emissiveMap.channel),metalnessMapUv:dn&&f(b.metalnessMap.channel),roughnessMapUv:un&&f(b.roughnessMap.channel),anisotropyMapUv:Ue&&f(b.anisotropyMap.channel),clearcoatMapUv:R&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(b.sheenRoughnessMap.channel),specularMapUv:J&&f(b.specularMap.channel),specularColorMapUv:ce&&f(b.specularColorMap.channel),specularIntensityMapUv:L&&f(b.specularIntensityMap.channel),transmissionMapUv:Z&&f(b.transmissionMap.channel),thicknessMapUv:K&&f(b.thicknessMap.channel),alphaMapUv:re&&f(b.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(gt||fn),vertexNormals:!!P.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!P.attributes.uv&&(De||re),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||P.attributes.normal===void 0&&gt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Ee,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:O.filter(me=>me.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:De&&b.map.isVideoTexture===!0&&Ke.getTransfer(b.map.colorSpace)===it,decodeVideoTextureEmissive:It&&b.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(b.emissiveMap.colorSpace)===it,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===kt,flipSided:b.side===Zt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:We&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&b.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function v(b){const x=[];if(b.shaderID?x.push(b.shaderID):(x.push(b.customVertexShaderID),x.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)x.push(D),x.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(g(x,b),p(x,b),x.push(n.outputColorSpace)),x.push(b.customProgramCacheKey),x.join()}function g(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapPMREM),b.push(x.envMapMaxLod),b.push(x.envMapSize),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.diffuseRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.numSunLights),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numSunLightShadows),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.numLightProbeGrids),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)}function p(b,x){r.disableAll(),x.instancing&&r.enable(0),x.instancingColor&&r.enable(1),x.instancingMorph&&r.enable(2),x.matcap&&r.enable(3),x.envMap&&r.enable(4),x.normalMapObjectSpace&&r.enable(5),x.normalMapTangentSpace&&r.enable(6),x.clearcoat&&r.enable(7),x.iridescence&&r.enable(8),x.alphaTest&&r.enable(9),x.vertexColors&&r.enable(10),x.vertexAlphas&&r.enable(11),x.vertexUv1s&&r.enable(12),x.vertexUv2s&&r.enable(13),x.vertexUv3s&&r.enable(14),x.vertexTangents&&r.enable(15),x.anisotropy&&r.enable(16),x.alphaHash&&r.enable(17),x.batching&&r.enable(18),x.dispersion&&r.enable(19),x.retroreflection&&r.enable(24),x.diffuseRoughness&&r.enable(25),x.batchingColor&&r.enable(20),x.gradientMap&&r.enable(21),x.packedNormalMap&&r.enable(22),x.vertexNormals&&r.enable(23),b.push(r.mask),r.disableAll(),x.fog&&r.enable(0),x.useFog&&r.enable(1),x.flatShading&&r.enable(2),x.logarithmicDepthBuffer&&r.enable(3),x.reversedDepthBuffer&&r.enable(4),x.skinning&&r.enable(5),x.morphTargets&&r.enable(6),x.morphNormals&&r.enable(7),x.morphColors&&r.enable(8),x.premultipliedAlpha&&r.enable(9),x.shadowMapEnabled&&r.enable(10),x.doubleSided&&r.enable(11),x.flipSided&&r.enable(12),x.useDepthPacking&&r.enable(13),x.dithering&&r.enable(14),x.transmission&&r.enable(15),x.sheen&&r.enable(16),x.opaque&&r.enable(17),x.pointsUvs&&r.enable(18),x.decodeVideoTexture&&r.enable(19),x.decodeVideoTextureEmissive&&r.enable(20),x.alphaToCoverage&&r.enable(21),x.numLightProbeGrids>0&&r.enable(22),x.hasPositionAttribute&&r.enable(23),b.push(r.mask)}function _(b){const x=d[b.type];let D;if(x){const C=Nn[x];D=Rp.clone(C.uniforms)}else D=b.uniforms;return D}function M(b,x){let D=h.get(x);return D!==void 0?++D.usedTimes:(D=new C_(n,x,b,s),c.push(D),h.set(x,D)),D}function S(b){if(--b.usedTimes===0){const x=c.indexOf(b);c[x]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function A(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:A}}function N_(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function U_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function hh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function dh(){const n=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,v,g,p){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:m,materialVariant:r(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:p},n[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=m,_.materialVariant=r(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=g,_.group=p),e++,_}function l(d,f,m,v,g,p,_){_.reversedDepth===!0&&(g=-g);const M=o(d,f,m,v,g,p);m.transmission>0?i.push(M):m.transparent===!0?s.push(M):t.push(M)}function c(d,f,m,v,g,p){const _=o(d,f,m,v,g,p);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||U_),i.length>1&&i.sort(f||hh),s.length>1&&s.sort(f||hh)}function u(){for(let d=e,f=n.length;d<f;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:u,sort:h}}function k_(){let n=new WeakMap;function e(i,s){const a=n.get(i);let r;return a===void 0?(r=new dh,n.set(i,[r])):s>=a.length?(r=new dh,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function O_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Me};break;case"SpotLight":t={position:new N,direction:new N,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function B_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let G_=0;function H_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function z_(n){const e=new O_,t=B_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const s=new N,a=new Ve,r=new Ve;function o(c){let h=0,u=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,_=0,M=0,S=0,w=0,A=0,b=0,x=0,D=0,C=0;c.sort(H_);for(let O=0,U=c.length;O<U;O++){const P=c[O],G=P.color,q=P.intensity,B=P.distance;let ie=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===wi?ie=P.shadow.map.texture:ie=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=G.r*q,u+=G.g*q,d+=G.b*q;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],q);C++}else if(P.isSunLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const te=P.shadow,ne=t.get(P);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[m]=ne,i.sunShadowMap[m]=ie;const Ee=te.getViewportCount();for(let Oe=0;Oe<Ee;Oe++)i.sunShadowMatrix[v+Oe]=te.getMatrix(Oe),i.sunShadowCascade[v+Oe]=te._cascadeData[Oe];v+=Ee,m++}i.sun[f]=X,f++}else if(P.isDirectionalLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const te=P.shadow,ne=t.get(P);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,i.directionalShadow[g]=ne,i.directionalShadowMap[g]=ie,i.directionalShadowMatrix[g]=P.shadow.matrix,w++}i.directional[g]=X,g++}else if(P.isSpotLight){const X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(G).multiplyScalar(q),X.distance=B,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[_]=X;const te=P.shadow;if(P.map&&(i.spotLightMap[x]=P.map,x++,te.updateMatrices(P),P.castShadow&&D++),i.spotLightMatrix[_]=te.matrix,P.castShadow){const ne=t.get(P);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,i.spotShadow[_]=ne,i.spotShadowMap[_]=ie,b++}_++}else if(P.isRectAreaLight){const X=e.get(P);X.color.copy(G).multiplyScalar(q),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=X,M++}else if(P.isPointLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const te=P.shadow,ne=t.get(P);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,ne.shadowCameraNear=te.camera.near,ne.shadowCameraFar=te.camera.far,i.pointShadow[p]=ne,i.pointShadowMap[p]=ie,i.pointShadowMatrix[p]=P.shadow.matrix,A++}i.point[p]=X,p++}else if(P.isHemisphereLight){const X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(q),X.groundColor.copy(P.groundColor).multiplyScalar(q),i.hemi[S]=X,S++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const F=i.hash;(F.sunLength!==f||F.directionalLength!==g||F.pointLength!==p||F.spotLength!==_||F.rectAreaLength!==M||F.hemiLength!==S||F.numSunShadows!==m||F.numDirectionalShadows!==w||F.numPointShadows!==A||F.numSpotShadows!==b||F.numSpotMaps!==x||F.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=g,i.spot.length=_,i.rectArea.length=M,i.point.length=p,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+x-D,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=C,F.sunLength=f,F.directionalLength=g,F.pointLength=p,F.spotLength=_,F.rectAreaLength=M,F.hemiLength=S,F.numSunShadows=m,F.numDirectionalShadows=w,F.numPointShadows=A,F.numSpotShadows=b,F.numSpotMaps=x,F.numLightProbes=C,i.version=G_++)}function l(c,h){let u=0,d=0,f=0,m=0,v=0,g=0;const p=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){const S=c[_];if(S.isSunLight){const w=i.sun[u];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),u++}else if(S.isDirectionalLight){const w=i.directional[d];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(S.isSpotLight){const w=i.spot[m];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),m++}else if(S.isRectAreaLight){const w=i.rectArea[v];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),r.identity(),a.copy(S.matrixWorld),a.premultiply(p),r.extractRotation(a),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),v++}else if(S.isPointLight){const w=i.point[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const w=i.hemi[g];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function uh(n){const e=new z_(n),t=[],i=[],s=[];function a(u){h.camera=u,t.length=0,i.length=0,s.length=0}function r(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function V_(n){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new uh(n),e.set(s,[o])):a>=r.length?(o=new uh(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,X_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],K_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],fh=new Ve,Ts=new N,Br=new N;function Y_(n,e,t){let i=new Ys;const s=new Ge,a=new Ge,r=new at,o=new Ip,l=new Fp,c={},h=t.maxTextureSize,u={[ni]:Zt,[Zt]:ni,[kt]:kt},d=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:W_,fragmentShader:q_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Kt;m.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new rt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Is;let p=this.type;this.render=function(A,b,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Ju&&(Re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Is);const D=n.getRenderTarget(),C=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),O=n.state;O.setBlending(ji),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const U=p!==this.type;U&&b.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(G=>G.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,G=A.length;P<G;P++){const q=A[P],B=q.shadow;if(B===void 0){Re("WebGLShadowMap:",q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const ie=B.getFrameExtents();s.multiply(ie),a.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/ie.x),s.x=a.x*ie.x,B.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/ie.y),s.y=a.y*ie.y,B.mapSize.y=a.y));const X=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||U===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Rs){if(q.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new On(s.x,s.y,{format:wi,type:Gn,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),B.map.texture.name=q.name+".shadowMap",B.map.depthTexture=new as(s.x,s.y,vn),B.map.depthTexture.name=q.name+".shadowMapDepth",B.map.depthTexture.format=bi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=St,B.map.depthTexture.magFilter=St}else q.isPointLight?(B.map=new Sl(s.x),B.map.depthTexture=new md(s.x,Bn)):(B.map=new On(s.x,s.y),B.map.depthTexture=new as(s.x,s.y,Bn)),B.map.depthTexture.name=q.name+".shadowMap",B.map.depthTexture.format=bi,this.type===Is?(B.map.depthTexture.compareFunction=X?ed:Qh,B.map.depthTexture.minFilter=Ct,B.map.depthTexture.magFilter=Ct):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=St,B.map.depthTexture.magFilter=St);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const te=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();q.isPointLight!==!0&&B.updateMatrices(q,x);const ne=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:x.layers;for(let Ee=0;Ee<te;Ee++){const Oe=B.getCamera(Ee);if(q.isPointLight){const $=B.camera,be=B.matrix,ye=q.distance||$.far;ye!==$.far&&($.far=ye,$.updateProjectionMatrix()),Ts.setFromMatrixPosition(q.matrixWorld),$.position.copy(Ts),Br.copy($.position),Br.add(X_[Ee]),$.up.copy(K_[Ee]),$.lookAt(Br),$.updateMatrixWorld(),be.makeTranslation(-Ts.x,-Ts.y,-Ts.z),fh.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(fh,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,Ee),n.clear();else{Ee===0&&(n.setRenderTarget(B.map),n.clear());const $=B.getViewport(Ee);r.set(a.x*$.x,a.y*$.y,a.x*$.z,a.y*$.w),O.viewport(r)}i=B.getFrustum(Ee),S(b,x,Oe,q,ne,this.type)}B.isPointLightShadow!==!0&&this.type===Rs&&_(B,x),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(D,C,F)};function _(A,b){const x=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new On(s.x,s.y,{format:wi,type:Gn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(b,null,x,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(b,null,x,f,v,null)}function M(A,b,x,D){let C=null;const F=x.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(F!==void 0)C=F;else if(C=x.isPointLight===!0?l:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const O=C.uuid,U=b.uuid;let P=c[O];P===void 0&&(P={},c[O]=P);let G=P[U];G===void 0&&(G=C.clone(),P[U]=G,b.addEventListener("dispose",w)),C=G}if(C.visible=b.visible,C.wireframe=b.wireframe,D===Rs?C.side=b.shadowSide!==null?b.shadowSide:b.side:C.side=b.shadowSide!==null?b.shadowSide:u[b.side],C.alphaMap=b.alphaMap,C.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,C.map=b.map,C.clipShadows=b.clipShadows,C.clippingPlanes=b.clippingPlanes,C.clipIntersection=b.clipIntersection,C.displacementMap=b.displacementMap,C.displacementScale=b.displacementScale,C.displacementBias=b.displacementBias,C.wireframeLinewidth=b.wireframeLinewidth,C.linewidth=b.linewidth,x.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const O=n.properties.get(C);O.light=x}return C}function S(A,b,x,D,C,F){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&F===Rs)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,A.matrixWorld);const P=e.update(A),G=A.material;if(Array.isArray(G)){const q=P.groups;for(let B=0,ie=q.length;B<ie;B++){const X=q[B],te=G[X.materialIndex];if(te&&te.visible){const ne=M(A,te,D,F);A.onBeforeShadow(n,A,b,x,P,ne,X),n.renderBufferDirect(x,null,P,ne,A,X),A.onAfterShadow(n,A,b,x,P,ne,X)}}}else if(G.visible){const q=M(A,G,D,F);A.onBeforeShadow(n,A,b,x,P,q,null),n.renderBufferDirect(x,null,P,q,A,null),A.onAfterShadow(n,A,b,x,P,q,null)}}const U=A.children;for(let P=0,G=U.length;P<G;P++)S(U[P],b,x,D,C,F)}function w(A){A.target.removeEventListener("dispose",w);for(const x in c){const D=c[x],C=A.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function j_(n,e){function t(){let L=!1;const Z=new at;let K=null;const he=new at(0,0,0,0);return{setMask:function(re){K!==re&&!L&&(n.colorMask(re,re,re,re),K=re)},setLocked:function(re){L=re},setClear:function(re,le,Ae,We,ae){ae===!0&&(re*=We,le*=We,Ae*=We),Z.set(re,le,Ae,We),he.equals(Z)===!1&&(n.clearColor(re,le,Ae,We),he.copy(Z))},reset:function(){L=!1,K=null,he.set(-1,0,0,0)}}}function i(){let L=!1,Z=!1,K=null,he=null,re=null;return{setReversed:function(le){if(Z!==le){const Ae=e.get("EXT_clip_control");le?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),Z=le;const We=re;re=null,this.setClear(We)}},getReversed:function(){return Z},setTest:function(le){le?_e(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(le){K!==le&&!L&&(n.depthMask(le),K=le)},setFunc:function(le){if(Z&&(le=If[le]),he!==le){switch(le){case eo:n.depthFunc(n.NEVER);break;case to:n.depthFunc(n.ALWAYS);break;case no:n.depthFunc(n.LESS);break;case Gs:n.depthFunc(n.LEQUAL);break;case io:n.depthFunc(n.EQUAL);break;case so:n.depthFunc(n.GEQUAL);break;case ao:n.depthFunc(n.GREATER);break;case ro:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=le}},setLocked:function(le){L=le},setClear:function(le){re!==le&&(re=le,Z&&(le=1-le),n.clearDepth(le))},reset:function(){L=!1,K=null,he=null,re=null,Z=!1}}}function s(){let L=!1,Z=null,K=null,he=null,re=null,le=null,Ae=null,We=null,ae=null;return{setTest:function(Ce){L||(Ce?_e(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(Ce){Z!==Ce&&!L&&(n.stencilMask(Ce),Z=Ce)},setFunc:function(Ce,ze,me){(K!==Ce||he!==ze||re!==me)&&(n.stencilFunc(Ce,ze,me),K=Ce,he=ze,re=me)},setOp:function(Ce,ze,me){(le!==Ce||Ae!==ze||We!==me)&&(n.stencilOp(Ce,ze,me),le=Ce,Ae=ze,We=me)},setLocked:function(Ce){L=Ce},setClear:function(Ce){ae!==Ce&&(n.clearStencil(Ce),ae=Ce)},reset:function(){L=!1,Z=null,K=null,he=null,re=null,le=null,Ae=null,We=null,ae=null}}}const a=new t,r=new i,o=new s;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,m=[],v=null,g=!1,p=null,_=null,M=null,S=null,w=null,A=null,b=null,x=new Me(0,0,0),D=0,C=!1,F=null,O=null,U=null,P=null,G=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,ie=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=ie>=1):X.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=ie>=2);let te=null,ne={};const Ee=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),$=new at().fromArray(Ee),be=new at().fromArray(Oe);function ye(L,Z,K,he){const re=new Uint8Array(4),le=n.createTexture();n.bindTexture(L,le),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ae=0;Ae<K;Ae++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(Z+Ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return le}const Pe={};Pe[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),_e(n.DEPTH_TEST),r.setFunc(Gs),en(!1),gt($l),_e(n.CULL_FACE),Ot(ji);function _e(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function He(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function Mt(L,Z){return d[L]!==Z?(n.bindFramebuffer(L,Z),d[L]=Z,L===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Z),L===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Z),!0):!1}function De(L,Z){let K=m,he=!1;if(L){K=f.get(Z),K===void 0&&(K=[],f.set(Z,K));const re=L.textures;if(K.length!==re.length||K[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Ae=re.length;le<Ae;le++)K[le]=n.COLOR_ATTACHMENT0+le;K.length=re.length,he=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,he=!0);he&&n.drawBuffers(K)}function tt(L){return v!==L?(n.useProgram(L),v=L,!0):!1}const ot={[Yi]:n.FUNC_ADD,[Zu]:n.FUNC_SUBTRACT,[Qu]:n.FUNC_REVERSE_SUBTRACT};ot[ef]=n.MIN,ot[tf]=n.MAX;const je={[nf]:n.ZERO,[sf]:n.ONE,[af]:n.SRC_COLOR,[Fh]:n.SRC_ALPHA,[df]:n.SRC_ALPHA_SATURATE,[cf]:n.DST_COLOR,[of]:n.DST_ALPHA,[rf]:n.ONE_MINUS_SRC_COLOR,[Nh]:n.ONE_MINUS_SRC_ALPHA,[hf]:n.ONE_MINUS_DST_COLOR,[lf]:n.ONE_MINUS_DST_ALPHA,[uf]:n.CONSTANT_COLOR,[ff]:n.ONE_MINUS_CONSTANT_COLOR,[pf]:n.CONSTANT_ALPHA,[mf]:n.ONE_MINUS_CONSTANT_ALPHA};function Ot(L,Z,K,he,re,le,Ae,We,ae,Ce){if(L===ji){g===!0&&(He(n.BLEND),g=!1);return}if(g===!1&&(_e(n.BLEND),g=!0),L!==$u){if(L!==p||Ce!==C){if((_!==Yi||w!==Yi)&&(n.blendEquation(n.FUNC_ADD),_=Yi,w=Yi),Ce)switch(L){case Fs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ga:n.blendFunc(n.ONE,n.ONE);break;case Zl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ql:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Fe("WebGLState: Invalid blending: ",L);break}else switch(L){case Fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ga:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zl:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ql:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",L);break}M=null,S=null,A=null,b=null,x.set(0,0,0),D=0,p=L,C=Ce}return}re=re||Z,le=le||K,Ae=Ae||he,(Z!==_||re!==w)&&(n.blendEquationSeparate(ot[Z],ot[re]),_=Z,w=re),(K!==M||he!==S||le!==A||Ae!==b)&&(n.blendFuncSeparate(je[K],je[he],je[le],je[Ae]),M=K,S=he,A=le,b=Ae),(We.equals(x)===!1||ae!==D)&&(n.blendColor(We.r,We.g,We.b,ae),x.copy(We),D=ae),p=L,C=!1}function At(L,Z){L.side===kt?He(n.CULL_FACE):_e(n.CULL_FACE);let K=L.side===Zt;Z&&(K=!K),en(K),L.blending===Fs&&L.transparent===!1?Ot(ji):Ot(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),a.setMask(L.colorWrite);const he=L.stencilWrite;o.setTest(he),he&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),It(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function en(L){F!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),F=L)}function gt(L){L!==Yu?(_e(n.CULL_FACE),L!==O&&(L===$l?n.cullFace(n.BACK):L===ju?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),O=L}function Ln(L){L!==U&&(B&&n.lineWidth(L),U=L)}function It(L,Z,K){L?(_e(n.POLYGON_OFFSET_FILL),(P!==Z||G!==K)&&(P=Z,G=K,r.getReversed()&&(Z=-Z,K=-K),n.polygonOffset(Z,K))):He(n.POLYGON_OFFSET_FILL)}function dn(L){L?_e(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function un(L){L===void 0&&(L=n.TEXTURE0+q-1),te!==L&&(n.activeTexture(L),te=L)}function fn(L,Z,K){K===void 0&&(te===null?K=n.TEXTURE0+q-1:K=te);let he=ne[K];he===void 0&&(he={type:void 0,texture:void 0},ne[K]=he),(he.type!==L||he.texture!==Z)&&(te!==K&&(n.activeTexture(K),te=K),n.bindTexture(L,Z||Pe[L]),he.type=L,he.texture=Z)}function k(){const L=ne[te];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function pn(){try{n.compressedTexImage2D(...arguments)}catch(L){Fe("WebGLState:",L)}}function ut(){try{n.compressedTexImage3D(...arguments)}catch(L){Fe("WebGLState:",L)}}function ft(){try{n.texSubImage2D(...arguments)}catch(L){Fe("WebGLState:",L)}}function pe(){try{n.texSubImage3D(...arguments)}catch(L){Fe("WebGLState:",L)}}function Rt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Fe("WebGLState:",L)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Fe("WebGLState:",L)}}function Ue(){try{n.texStorage2D(...arguments)}catch(L){Fe("WebGLState:",L)}}function R(){try{n.texStorage3D(...arguments)}catch(L){Fe("WebGLState:",L)}}function y(){try{n.texImage2D(...arguments)}catch(L){Fe("WebGLState:",L)}}function z(){try{n.texImage3D(...arguments)}catch(L){Fe("WebGLState:",L)}}function se(L){return u[L]!==void 0?u[L]:n.getParameter(L)}function ee(L,Z){u[L]!==Z&&(n.pixelStorei(L,Z),u[L]=Z)}function oe(L){$.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function ue(L){be.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),be.copy(L))}function j(L,Z){let K=c.get(Z);K===void 0&&(K=new WeakMap,c.set(Z,K));let he=K.get(L);he===void 0&&(he=n.getUniformBlockIndex(Z,L.name),n.uniformBlockBinding(Z,he,he),K.set(L,he))}function J(L,Z,K){const re=c.get(Z).get(L);l[re]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,re,K),l[re]=K)}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},te=null,ne={},d={},l={},f=new WeakMap,m=[],v=null,g=!1,p=null,_=null,M=null,S=null,w=null,A=null,b=null,x=new Me(0,0,0),D=0,C=!1,F=null,O=null,U=null,P=null,G=null,$.set(0,0,n.canvas.width,n.canvas.height),be.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:_e,disable:He,bindFramebuffer:Mt,drawBuffers:De,useProgram:tt,setBlending:Ot,setMaterial:At,setFlipSided:en,setCullFace:gt,setLineWidth:Ln,setPolygonOffset:It,setScissorTest:dn,activeTexture:un,bindTexture:fn,unbindTexture:k,compressedTexImage2D:pn,compressedTexImage3D:ut,texImage2D:y,texImage3D:z,pixelStorei:ee,getParameter:se,updateUBOMapping:j,uniformBlockBinding:J,texStorage2D:Ue,texStorage3D:R,texSubImage2D:ft,texSubImage3D:pe,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Le,scissor:oe,viewport:ue,reset:ce}}function J_(n,e,t,i,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,h=new WeakMap,u=new Set;let d;const f=new WeakMap,m=new Set,v=new FinalizationRegistry(R=>m.delete(R));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,y){return g?new OffscreenCanvas(R,y):Ks("canvas")}function _(R,y,z){let se=1;const ee=Ue(R);if((ee.width>z||ee.height>z)&&(se=z/Math.max(ee.width,ee.height)),se<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const oe=Math.floor(se*ee.width),ue=Math.floor(se*ee.height);d===void 0&&(d=p(oe,ue));const j=y?p(oe,ue):d;return j.width=oe,j.height=ue,j.getContext("2d").drawImage(R,0,0,oe,ue),Re("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+oe+"x"+ue+")."),j}else return"data"in R&&Re("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function M(R){return R.generateMipmaps}function S(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(R,y,z,se,ee,oe=!1){if(R!==null){if(n[R]!==void 0)return n[R];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ue;se&&(ue=e.get("EXT_texture_norm16"),ue||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=y;if(y===n.RED&&(z===n.FLOAT&&(j=n.R32F),z===n.HALF_FLOAT&&(j=n.R16F),z===n.UNSIGNED_BYTE&&(j=n.R8),z===n.UNSIGNED_SHORT&&ue&&(j=ue.R16_EXT),z===n.SHORT&&ue&&(j=ue.R16_SNORM_EXT)),y===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.R8UI),z===n.UNSIGNED_SHORT&&(j=n.R16UI),z===n.UNSIGNED_INT&&(j=n.R32UI),z===n.BYTE&&(j=n.R8I),z===n.SHORT&&(j=n.R16I),z===n.INT&&(j=n.R32I)),y===n.RG&&(z===n.FLOAT&&(j=n.RG32F),z===n.HALF_FLOAT&&(j=n.RG16F),z===n.UNSIGNED_BYTE&&(j=n.RG8),z===n.UNSIGNED_SHORT&&ue&&(j=ue.RG16_EXT),z===n.SHORT&&ue&&(j=ue.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RG8UI),z===n.UNSIGNED_SHORT&&(j=n.RG16UI),z===n.UNSIGNED_INT&&(j=n.RG32UI),z===n.BYTE&&(j=n.RG8I),z===n.SHORT&&(j=n.RG16I),z===n.INT&&(j=n.RG32I)),y===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGB8UI),z===n.UNSIGNED_SHORT&&(j=n.RGB16UI),z===n.UNSIGNED_INT&&(j=n.RGB32UI),z===n.BYTE&&(j=n.RGB8I),z===n.SHORT&&(j=n.RGB16I),z===n.INT&&(j=n.RGB32I)),y===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),z===n.UNSIGNED_INT&&(j=n.RGBA32UI),z===n.BYTE&&(j=n.RGBA8I),z===n.SHORT&&(j=n.RGBA16I),z===n.INT&&(j=n.RGBA32I)),y===n.RGB&&(z===n.UNSIGNED_SHORT&&ue&&(j=ue.RGB16_EXT),z===n.SHORT&&ue&&(j=ue.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),y===n.RGBA){const J=oe?Wa:Ke.getTransfer(ee);z===n.FLOAT&&(j=n.RGBA32F),z===n.HALF_FLOAT&&(j=n.RGBA16F),z===n.UNSIGNED_BYTE&&(j=J===it?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ue&&(j=ue.RGBA16_EXT),z===n.SHORT&&ue&&(j=ue.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function b(R,y){let z;return R?y===null||y===Bn||y===is?z=n.DEPTH24_STENCIL8:y===vn?z=n.DEPTH32F_STENCIL8:y===Vs&&(z=n.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Bn||y===is?z=n.DEPTH_COMPONENT24:y===vn?z=n.DEPTH_COMPONENT32F:y===Vs&&(z=n.DEPTH_COMPONENT16),z}function x(R,y){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==St&&R.minFilter!==Ct?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function D(R){const y=new WeakRef(R);i.get(R).__ref=y,m.add(y),v.register(R,y,y)}function C(R){const y=i.get(R).__ref;y!==void 0&&(m.delete(y),v.unregister(y))}function F(R){U(R.target)}function O(R){P(R.target)}function U(R){R.removeEventListener("dispose",F),C(R),q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function P(R){R.removeEventListener("dispose",O),C(R),ie(R)}function G(){for(const R of m){const y=R.deref();y!==void 0&&(y.isRenderTarget===!0?P(y):U(y))}m.clear(),u.clear()}function q(R){const y=i.get(R);if(y.__webglInit===void 0)return;const z=R.source,se=f.get(z);if(se){const ee=se[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&B(R),Object.keys(se).length===0&&f.delete(z)}i.remove(R)}function B(R){const y=i.get(R);n.deleteTexture(y.__webglTexture);const z=R.source,se=f.get(z);delete se[y.__cacheKey],r.memory.textures--}function ie(R){const y=i.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();const z=R.depthTexture;if(z&&z.renderTarget===R&&U(z),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(y.__webglFramebuffer[ee]))for(let oe=0;oe<y.__webglFramebuffer[ee].length;oe++)n.deleteFramebuffer(y.__webglFramebuffer[ee][oe]);else n.deleteFramebuffer(y.__webglFramebuffer[ee]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[ee])}else{if(Array.isArray(y.__webglFramebuffer))for(let ee=0;ee<y.__webglFramebuffer.length;ee++)n.deleteFramebuffer(y.__webglFramebuffer[ee]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ee=0;ee<y.__webglColorRenderbuffer.length;ee++)y.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[ee]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const se=R.textures;for(let ee=0,oe=se.length;ee<oe;ee++){const ue=i.get(se[ee]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),r.memory.textures--),i.remove(se[ee])}i.remove(R)}let X=0;function te(){X=0}function ne(){return X}function Ee(R){X=R}function Oe(){const R=X;return R>=s.maxTextures&&Re("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function $(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function be(R,y){const z=i.get(R);if(R.isVideoTexture&&Rt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const se=R.image;if(se===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{At(z,R,y);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+y)}function ye(R,y){const z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){At(z,R,y);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+y)}function Pe(R,y){const z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){At(z,R,y);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+y)}function _e(R,y){const z=i.get(R);if(R.version>0&&z.__version!==R.version){en(z,R,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+y)}const He={[ns]:n.REPEAT,[ln]:n.CLAMP_TO_EDGE,[zs]:n.MIRRORED_REPEAT},Mt={[St]:n.NEAREST,[qh]:n.NEAREST_MIPMAP_NEAREST,[Cs]:n.NEAREST_MIPMAP_LINEAR,[Ct]:n.LINEAR,[Ia]:n.LINEAR_MIPMAP_NEAREST,[kn]:n.LINEAR_MIPMAP_LINEAR},De={[Tf]:n.NEVER,[td]:n.ALWAYS,[Ef]:n.LESS,[Qh]:n.LEQUAL,[wf]:n.EQUAL,[ed]:n.GEQUAL,[Af]:n.GREATER,[Rf]:n.NOTEQUAL};function tt(R,y){if(y.type===vn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Ct||y.magFilter===Ia||y.magFilter===Cs||y.magFilter===kn||y.minFilter===Ct||y.minFilter===Ia||y.minFilter===Cs||y.minFilter===kn)&&Re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,He[y.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,He[y.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,He[y.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Mt[y.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Mt[y.minFilter]),y.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,De[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===St||y.minFilter!==Cs&&y.minFilter!==kn||y.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ot(R,y){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",F),D(y));const se=y.source;let ee=f.get(se);ee===void 0&&(ee={},f.set(se,ee));const oe=$(y);if(oe!==R.__cacheKey){ee[oe]===void 0&&(ee[oe]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,z=!0),ee[oe].usedTimes++;const ue=ee[R.__cacheKey];ue!==void 0&&(ee[R.__cacheKey].usedTimes--,ue.usedTimes===0&&B(y)),R.__cacheKey=oe,R.__webglTexture=ee[oe].texture}return z}function je(R,y,z){return Math.floor(Math.floor(R/z)/y)}function Ot(R,y,z,se){const oe=R.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,z,se,y.data);else{oe.sort((L,Z)=>L.start-Z.start);let ue=0;for(let L=1;L<oe.length;L++){const Z=oe[ue],K=oe[L],he=Z.start+Z.count,re=je(K.start,y.width,4),le=je(Z.start,y.width,4);K.start<=he+1&&re===le&&je(K.start+K.count-1,y.width,4)===re?Z.count=Math.max(Z.count,K.start+K.count-Z.start):(++ue,oe[ue]=K)}oe.length=ue+1;const j=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let L=0,Z=oe.length;L<Z;L++){const K=oe[L],he=Math.floor(K.start/4),re=Math.ceil(K.count/4),le=he%y.width,Ae=Math.floor(he/y.width),We=re,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(n.TEXTURE_2D,0,le,Ae,We,ae,z,se,y.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function At(R,y,z){let se=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(se=n.TEXTURE_3D);const ee=ot(R,y),oe=y.source;t.bindTexture(se,R.__webglTexture,n.TEXTURE0+z);const ue=i.get(oe);if(oe.version!==ue.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const ae=Ke.getPrimaries(Ke.workingColorSpace),Ce=y.colorSpace===mi?null:Ke.getPrimaries(y.colorSpace),ze=y.colorSpace===mi||ae===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let J=_(y.image,!1,s.maxTextureSize);J=Le(y,J);const ce=a.convert(y.format,y.colorSpace),L=a.convert(y.type);let Z=A(y.internalFormat,ce,L,y.normalized,y.colorSpace,y.isVideoTexture);tt(se,y);let K;const he=y.mipmaps,re=y.isVideoTexture!==!0,le=ue.__version===void 0||ee===!0,Ae=oe.dataReady,We=x(y,J);if(y.isDepthTexture)Z=b(y.format===gi,y.type),le&&(re?t.texStorage2D(n.TEXTURE_2D,1,Z,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,Z,J.width,J.height,0,ce,L,null));else if(y.isDataTexture)if(he.length>0){re&&le&&t.texStorage2D(n.TEXTURE_2D,We,Z,he[0].width,he[0].height);for(let ae=0,Ce=he.length;ae<Ce;ae++)K=he[ae],re?Ae&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,K.width,K.height,ce,L,K.data):t.texImage2D(n.TEXTURE_2D,ae,Z,K.width,K.height,0,ce,L,K.data);y.generateMipmaps=!1}else re?(le&&t.texStorage2D(n.TEXTURE_2D,We,Z,J.width,J.height),Ae&&Ot(y,J,ce,L)):t.texImage2D(n.TEXTURE_2D,0,Z,J.width,J.height,0,ce,L,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){re&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,Z,he[0].width,he[0].height,J.depth);for(let ae=0,Ce=he.length;ae<Ce;ae++)if(K=he[ae],y.format!==nn)if(ce!==null)if(re){if(Ae)if(y.layerUpdates.size>0){const ze=Xc(K.width,K.height,y.format,y.type);for(const me of y.layerUpdates){const nt=K.data.subarray(me*ze/K.data.BYTES_PER_ELEMENT,(me+1)*ze/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,me,K.width,K.height,1,ce,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,K.width,K.height,J.depth,ce,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,Z,K.width,K.height,J.depth,0,K.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,K.width,K.height,J.depth,ce,L,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,Z,K.width,K.height,J.depth,0,ce,L,K.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{re&&le&&t.texStorage2D(n.TEXTURE_2D,We,Z,he[0].width,he[0].height);for(let ae=0,Ce=he.length;ae<Ce;ae++)K=he[ae],y.format!==nn?ce!==null?re?Ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,K.width,K.height,ce,K.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,Z,K.width,K.height,0,K.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Ae&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,K.width,K.height,ce,L,K.data):t.texImage2D(n.TEXTURE_2D,ae,Z,K.width,K.height,0,ce,L,K.data)}else if(y.isDataArrayTexture)if(re){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,Z,J.width,J.height,J.depth),Ae)if(y.layerUpdates.size>0){const ae=Xc(J.width,J.height,y.format,y.type);for(const Ce of y.layerUpdates){const ze=J.data.subarray(Ce*ae/J.data.BYTES_PER_ELEMENT,(Ce+1)*ae/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ce,J.width,J.height,1,ce,L,ze)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ce,L,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Z,J.width,J.height,J.depth,0,ce,L,J.data);else if(y.isData3DTexture)re?(le&&t.texStorage3D(n.TEXTURE_3D,We,Z,J.width,J.height,J.depth),Ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ce,L,J.data)):t.texImage3D(n.TEXTURE_3D,0,Z,J.width,J.height,J.depth,0,ce,L,J.data);else if(y.isFramebufferTexture){if(le)if(re)t.texStorage2D(n.TEXTURE_2D,We,Z,J.width,J.height);else{let ae=J.width,Ce=J.height;for(let ze=0;ze<We;ze++)t.texImage2D(n.TEXTURE_2D,ze,Z,ae,Ce,0,ce,L,null),ae>>=1,Ce>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){const ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),J.parentNode!==ae){ae.appendChild(J),u.add(y),ae.onpaint=Ce=>{const ze=Ce.changedElements;for(const me of u)ze.includes(me.image)&&(me.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{const ze=n.RGBA,me=n.RGBA,nt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ze,me,nt,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(re&&le){const ae=Ue(he[0]);t.texStorage2D(n.TEXTURE_2D,We,Z,ae.width,ae.height)}for(let ae=0,Ce=he.length;ae<Ce;ae++)K=he[ae],re?Ae&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ce,L,K):t.texImage2D(n.TEXTURE_2D,ae,Z,ce,L,K);y.generateMipmaps=!1}else if(re){if(le){const ae=Ue(J);t.texStorage2D(n.TEXTURE_2D,We,Z,ae.width,ae.height)}Ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,L,J)}else t.texImage2D(n.TEXTURE_2D,0,Z,ce,L,J);M(y)&&y.mipmapsAutoUpdate===!0&&S(se),ue.__version=oe.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function en(R,y,z){if(y.image.length!==6)return;const se=ot(R,y),ee=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+z);const oe=i.get(ee);if(ee.version!==oe.__version||se===!0){t.activeTexture(n.TEXTURE0+z);const ue=Ke.getPrimaries(Ke.workingColorSpace),j=y.colorSpace===mi?null:Ke.getPrimaries(y.colorSpace),J=y.colorSpace===mi||ue===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ce=y.isCompressedTexture||y.image[0].isCompressedTexture,L=y.image[0]&&y.image[0].isDataTexture,Z=[];for(let me=0;me<6;me++)!ce&&!L?Z[me]=_(y.image[me],!0,s.maxCubemapSize):Z[me]=L?y.image[me].image:y.image[me],Z[me]=Le(y,Z[me]);const K=Z[0],he=a.convert(y.format,y.colorSpace),re=a.convert(y.type);let le=A(y.internalFormat,he,re,y.normalized,y.colorSpace);const Ae=y.isVideoTexture!==!0,We=oe.__version===void 0||se===!0,ae=ee.dataReady;let Ce=x(y,K);tt(n.TEXTURE_CUBE_MAP,y);let ze;if(y.isDepthTexture){if(le=b(y.format===gi,y.type),We)if(Ae)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,le,K.width,K.height);else for(let me=0;me<6;me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,le,K.width,K.height,0,he,re,null)}else if(ce){Ae&&We&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,le,K.width,K.height);for(let me=0;me<6;me++){ze=Z[me].mipmaps;for(let nt=0;nt<ze.length;nt++){const Ft=ze[nt];y.format!==nn?he!==null?Ae?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt,0,0,Ft.width,Ft.height,he,Ft.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt,le,Ft.width,Ft.height,0,Ft.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt,0,0,Ft.width,Ft.height,he,re,Ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt,le,Ft.width,Ft.height,0,he,re,Ft.data)}}}else{if(ze=y.mipmaps,Ae&&We){ze.length>0&&Ce++;const me=Ue(Z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,le,me.width,me.height)}for(let me=0;me<6;me++)if(L){Ae?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Z[me].width,Z[me].height,he,re,Z[me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,le,Z[me].width,Z[me].height,0,he,re,Z[me].data);for(let nt=0;nt<ze.length;nt++){const si=ze[nt].image[me].image;Ae?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt+1,0,0,si.width,si.height,he,re,si.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt+1,le,si.width,si.height,0,he,re,si.data)}}else{Ae?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,he,re,Z[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,le,he,re,Z[me]);for(let nt=0;nt<ze.length;nt++){const Ft=ze[nt];Ae?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt+1,0,0,he,re,Ft.image[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,nt+1,le,he,re,Ft.image[me])}}}M(y)&&y.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),oe.__version=ee.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function gt(R,y,z,se,ee,oe){const ue=a.convert(z.format,z.colorSpace),j=a.convert(z.type),J=A(z.internalFormat,ue,j,z.normalized,z.colorSpace),ce=i.get(y),L=i.get(z);if(L.__renderTarget=y,!ce.__hasExternalTextures){const Z=Math.max(1,y.width>>oe),K=Math.max(1,y.height>>oe);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,oe,J,Z,K,y.depth,0,ue,j,null):t.texImage2D(ee,oe,J,Z,K,0,ue,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),pe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ee,L.__webglTexture,0,ft(y)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ee,L.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ln(R,y,z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),y.depthBuffer){const se=y.depthTexture,ee=se&&se.isDepthTexture?se.type:null,oe=b(y.stencilBuffer,ee),ue=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(y),oe,y.width,y.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(y),oe,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,oe,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,R)}else{const se=y.textures;for(let ee=0;ee<se.length;ee++){const oe=se[ee],ue=a.convert(oe.format,oe.colorSpace),j=a.convert(oe.type),J=A(oe.internalFormat,ue,j,oe.normalized,oe.colorSpace);pe(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(y),J,y.width,y.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(y),J,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,J,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function It(R,y,z){const se=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=i.get(y.depthTexture);ee.__renderTarget=y;const oe=se?y.depthTexture.image[0]:y.depthTexture.image;(!ee.__webglTexture||oe.width!==y.width||oe.height!==y.height)&&(oe.width=y.width,oe.height=y.height,y.depthTexture.needsUpdate=!0),se?_e(y.depthTexture,0):be(y.depthTexture,0);const ue=ee.__webglTexture,j=ft(y),J=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,ce=y.depthTexture.format===gi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===bi)pe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,J,ue,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ce,J,ue,0);else if(y.depthTexture.format===gi)pe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,J,ue,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ce,J,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(R){const y=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const se=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),se){const ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=se}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(z)for(let se=0;se<6;se++)It(y.__webglFramebuffer[se],R,se);else R.texture.mipmaps.length>0?It(y.__webglFramebuffer[0],R,0):It(y.__webglFramebuffer,R,0);else if(z){y.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[se]),y.__webglDepthbuffer[se]===void 0)y.__webglDepthbuffer[se]=n.createRenderbuffer(),Ln(y.__webglDepthbuffer[se],R,!1);else{const ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=y.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Ln(y.__webglDepthbuffer,R,!1);else{const ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function un(R,y,z){const se=i.get(R);y!==void 0&&gt(se.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&dn(R)}function fn(R){const y=R.texture,z=i.get(R),se=i.get(y);R.addEventListener("dispose",O),D(R);const ee=R.textures,oe=R.isWebGLCubeRenderTarget===!0,ue=ee.length>1;if(ue||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=y.version,r.memory.textures++),oe){z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(y.mipmaps.length>0){z.__webglFramebuffer[j]=[];for(let J=0;J<y.mipmaps.length;J++)z.__webglFramebuffer[j][J]=n.createFramebuffer()}else z.__webglFramebuffer[j]=n.createFramebuffer()}else{if(y.mipmaps.length>0){z.__webglFramebuffer=[];for(let j=0;j<y.mipmaps.length;j++)z.__webglFramebuffer[j]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ue)for(let j=0,J=ee.length;j<J;j++){const ce=i.get(ee[j]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),r.memory.textures++)}if(R.samples>0&&pe(R)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let j=0;j<ee.length;j++){const J=ee[j];z.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[j]);const ce=a.convert(J.format,J.colorSpace),L=a.convert(J.type),Z=A(J.internalFormat,ce,L,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),K=ft(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,Z,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,z.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Ln(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),tt(n.TEXTURE_CUBE_MAP,y);for(let j=0;j<6;j++)if(y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)gt(z.__webglFramebuffer[j][J],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,J);else gt(z.__webglFramebuffer[j],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(y)?S(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let j=0,J=ee.length;j<J;j++){const ce=ee[j],L=i.get(ce);let Z=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,L.__webglTexture),tt(Z,ce),gt(z.__webglFramebuffer,R,ce,n.COLOR_ATTACHMENT0+j,Z,0),M(ce)&&S(Z)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,se.__webglTexture),tt(j,y),y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)gt(z.__webglFramebuffer[J],R,y,n.COLOR_ATTACHMENT0,j,J);else gt(z.__webglFramebuffer,R,y,n.COLOR_ATTACHMENT0,j,0);M(y)?S(j):y.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&dn(R)}function k(R){const y=R.textures;for(let z=0,se=y.length;z<se;z++){const ee=y[z];if(M(ee)&&ee.mipmapsAutoUpdate===!0){const oe=w(R),ue=i.get(ee).__webglTexture;t.bindTexture(oe,ue),S(oe),t.unbindTexture()}}}const pn=[];function ut(R){if(R.samples>0){if(pe(R)===!1){const y=R.textures,z=R.width,se=R.height;let ee=n.COLOR_BUFFER_BIT;const oe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(R),j=y.length>1;if(j)for(let ce=0;ce<y.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ce=0;ce<y.length;ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);const L=i.get(y[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,z,se,0,0,z,se,ee,n.NEAREST),l===!0&&(pn.length=0,pn.push(n.COLOR_ATTACHMENT0+ce),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&pn.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let ce=0;ce<y.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);const L=i.get(y[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,L,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function ft(R){return Math.min(s.maxSamples,R.samples)}function pe(R){const y=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Rt(R){const y=r.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Le(R,y){const z=R.colorSpace,se=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==hn&&z!==mi&&(Ke.getTransfer(z)===it?(se!==nn||ee!==on)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",z)),y}function Ue(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Oe,this.resetTextureUnits=te,this.getTextureUnits=ne,this.setTextureUnits=Ee,this.setTexture2D=be,this.setTexture2DArray=ye,this.setTexture3D=Pe,this.setTextureCube=_e,this.rebindTextures=un,this.setupRenderTarget=fn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=pe,this.dispose=G}function $_(n,e){function t(i,s=mi){let a;const r=Ke.getTransfer(s);if(i===on)return n.UNSIGNED_BYTE;if(i===$o)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xh)return n.BYTE;if(i===Kh)return n.SHORT;if(i===Vs)return n.UNSIGNED_SHORT;if(i===Jo)return n.INT;if(i===Bn)return n.UNSIGNED_INT;if(i===vn)return n.FLOAT;if(i===Gn)return n.HALF_FLOAT;if(i===Jh)return n.ALPHA;if(i===$h)return n.RGB;if(i===nn)return n.RGBA;if(i===bi)return n.DEPTH_COMPONENT;if(i===gi)return n.DEPTH_STENCIL;if(i===Qo)return n.RED;if(i===el)return n.RED_INTEGER;if(i===wi)return n.RG;if(i===tl)return n.RG_INTEGER;if(i===nl)return n.RGBA_INTEGER;if(i===Fa||i===Na||i===Ua||i===ka)if(r===it)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Fa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Na)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ka)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Fa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Na)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ua)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ka)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oo||i===lo||i===co||i===ho)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===oo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===co)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ho)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uo||i===fo||i===po||i===mo||i===go||i===Ha||i===bo)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===uo||i===fo)return r===it?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===po)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===mo)return a.COMPRESSED_R11_EAC;if(i===go)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Ha)return a.COMPRESSED_RG11_EAC;if(i===bo)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_o||i===vo||i===So||i===Mo||i===yo||i===xo||i===To||i===Eo||i===wo||i===Ao||i===Ro||i===Co||i===Po||i===Lo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===_o)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vo)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===So)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mo)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yo)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xo)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===To)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Eo)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wo)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ao)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ro)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Co)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Po)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lo)return r===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Do||i===Io||i===Fo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Do)return r===it?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Io)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===No||i===Uo||i===za||i===ko)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===No)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Uo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===za)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ko)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class ev{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new gd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ai({vertexShader:Z_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new $n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tv extends Ri{constructor(e,t){super();const i=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const v=typeof XRWebGLBinding<"u",g=new ev,p={},_=t.getContextAttributes();let M=null,S=null;const w=[],A=[],b=new Ge;let x=null,D=null;const C=new tn;C.viewport=new at;const F=new tn;F.viewport=new at;const O=[C,F],U=new sm;let P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let be=w[$];return be===void 0&&(be=new _r,w[$]=be),be.getTargetRaySpace()},this.getControllerGrip=function($){let be=w[$];return be===void 0&&(be=new _r,w[$]=be),be.getGripSpace()},this.getHand=function($){let be=w[$];return be===void 0&&(be=new _r,w[$]=be),be.getHandSpace()};function q($){const be=A.indexOf($.inputSource);if(be===-1)return;const ye=w[be];ye!==void 0&&(ye.update($.inputSource,$.frame,c||r),ye.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",ie);for(let $=0;$<w.length;$++){const be=A[$];be!==null&&(A[$]=null,w[$].disconnect(be))}P=null,G=null,g.reset();for(const $ in p)delete p[$];if(e.setRenderTarget(M),f=null,d=null,u=null,s=null,S=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(b.width,b.height,!1),D!==null){const $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){a=$,i.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",B),s.addEventListener("inputsourceschange",ie),_.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Pe=null,_e=null;_.depth&&(_e=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=_.stencil?gi:bi,Pe=_.stencil?is:Bn);const He={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(He),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new On(d.textureWidth,d.textureHeight,{format:nn,type:on,depthTexture:new as(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ye={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new On(f.framebufferWidth,f.framebufferHeight,{format:nn,type:on,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Oe.setContext(s),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie($){for(let be=0;be<$.removed.length;be++){const ye=$.removed[be],Pe=A.indexOf(ye);Pe>=0&&(A[Pe]=null,w[Pe].disconnect(ye))}for(let be=0;be<$.added.length;be++){const ye=$.added[be];let Pe=A.indexOf(ye);if(Pe===-1){for(let He=0;He<w.length;He++)if(He>=A.length){A.push(ye),Pe=He;break}else if(A[He]===null){A[He]=ye,Pe=He;break}if(Pe===-1)break}const _e=w[Pe];_e&&_e.connect(ye)}}function X($,be){be===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(be.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let be=$.near,ye=$.far;g.texture!==null&&(g.depthNear>0&&(be=g.depthNear),g.depthFar>0&&(ye=g.depthFar)),U.near=F.near=C.near=be,U.far=F.far=C.far=ye,(P!==U.near||G!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),P=U.near,G=U.far),U.layers.mask=$.layers.mask|6,C.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;const Pe=$.parent,_e=U.cameras;X(U,Pe);for(let He=0;He<_e.length;He++)X(_e[He],Pe);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),te($,U,Pe)};function te($,be,ye){ye===null?$.matrix.copy(be.matrixWorld):($.matrix.copy(ye.matrixWorld),$.matrix.invert(),$.matrix.multiply(be.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(be.projectionMatrix),$.projectionMatrixInverse.copy(be.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ss*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function($){return p[$]};let ne=null;function Ee($,be){if(h=be.getViewerPose(c||r),m=be,h!==null){const ye=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Pe=!1;ye.length!==U.cameras.length&&(U.cameras.length=0,Pe=!0);for(let De=0;De<ye.length;De++){const tt=ye[De];let ot=null;if(f!==null)ot=f.getViewport(tt);else{const Ot=u.getViewSubImage(d,tt);ot=Ot.viewport,De===0&&(e.setRenderTargetTextures(S,Ot.colorTexture,Ot.depthStencilTexture),e.setRenderTarget(S))}let je=O[De];je===void 0&&(je=new tn,je.layers.enable(De),je.viewport=new at,O[De]=je),je.matrix.fromArray(tt.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(tt.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(ot.x,ot.y,ot.width,ot.height),De===0&&(U.matrix.copy(je.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Pe===!0&&U.cameras.push(je)}const _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const De=u.getDepthInformation(ye[0]);De&&De.isValid&&De.texture&&g.init(De,s.renderState)}if(_e&&_e.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let De=0;De<ye.length;De++){const tt=ye[De].camera;if(tt){let ot=p[tt];ot||(ot=new gd,p[tt]=ot);const je=u.getCameraImage(tt);ot.sourceTexture=je}}}}for(let ye=0;ye<w.length;ye++){const Pe=A[ye],_e=w[ye];Pe!==null&&_e!==void 0&&_e.update(Pe,be,c||r)}ne&&ne($,be),be.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:be}),m=null}const Oe=new xd;Oe.setAnimationLoop(Ee),this.setAnimationLoop=function($){ne=$},this.dispose=function(){}}}const nv=new Ve,Id=new ke;Id.set(-1,0,0,0,1,0,0,0,1);function iv(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,bd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,M,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(g,p):p.isMeshLambertMaterial?(a(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(g,p),u(g,p)):p.isMeshPhongMaterial?(a(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,S)):p.isMeshMatcapMaterial?(a(g,p),m(g,p)):p.isMeshDepthMaterial?a(g,p):p.isMeshDistanceMaterial?(a(g,p),v(g,p)):p.isMeshNormalMaterial?a(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Zt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Zt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=e.get(p),M=_.envMap,S=_.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Id),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sv(n,e,t,i){let s={},a={};function r(_,M){const S=M.program;i.uniformBlockBinding(_,S,s[_.id])}function o(_,M){let S=s[_.id];S===void 0&&(m(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",g));const w=M.program;i.updateUBOMapping(_,w);const A=e.render.frame;a[_.id]!==A&&(c(_),a[_.id]=A)}function l(_){const M=n.createBuffer(),S=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(_){const M=s[_.id],S=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,b=S.length;A<b;A++){const x=S[A];if(Array.isArray(x))for(let D=0,C=x.length;D<C;D++)h(x[D],A,D,w);else h(x,A,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,M,S,w){if(d(_,M,S,w)===!0){const A=_.__offset,b=_.value;if(Array.isArray(b)){let x=0;for(let D=0;D<b.length;D++){const C=b[D],F=v(C,!0);u(C,_.__data,x),x+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,_.__data)}}function u(_,M,S){typeof _=="number"||typeof _=="boolean"?M[S]=_:_.isMatrix3?(M[S]=_.elements[0],M[S+1]=_.elements[1],M[S+2]=_.elements[2],M[S+3]=0,M[S+4]=_.elements[3],M[S+5]=_.elements[4],M[S+6]=_.elements[5],M[S+7]=0,M[S+8]=_.elements[6],M[S+9]=_.elements[7],M[S+10]=_.elements[8],M[S+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-S),S):_.toArray(M,S)}function d(_,M,S,w){const A=_.value,b=M+"_"+S;if(Array.isArray(A)){w[b]===void 0&&(w[b]=[]);const x=w[b];let D=!1;for(let C=0;C<A.length;C++)f(A[C],x,C)===!0&&(D=!0);return D}return f(A,w,b)}function f(_,M,S){if(M[S]===void 0)return typeof _=="number"||typeof _=="boolean"?M[S]=_:ArrayBuffer.isView(_)?M[S]=_.slice():M[S]=_.clone(),!0;{const w=M[S];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return M[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function m(_){const M=_.uniforms;let S=0;const w=16;for(let b=0,x=M.length;b<x;b++){const D=Array.isArray(M[b])?M[b]:[M[b]];for(let C=0,F=D.length;C<F;C++){const O=D[C],U=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(M[b])||Array.isArray(O.value);let G=S;for(let B=0,ie=U.length;B<ie;B++){const X=U[B],te=v(X,P),ne=S%w,Ee=ne%te.boundary,Oe=ne+Ee;S+=Ee,Oe!==0&&w-Oe<te.storage&&(S+=w-Oe),B===0&&(G=S),S+=te.storage}const q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new q((S-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}const A=S%w;return A>0&&(S+=w-A),_.__size=S,_.__cache={},this}function v(_,M){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(_){const M=_.target;M.removeEventListener("dispose",g),n.deleteBuffer(s[M.id]),delete s[M.id],delete a[M.id]}function p(){for(const _ in s)n.deleteBuffer(s[_]);s={},a={}}return{bind:r,update:o,dispose:p}}const av=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let In=null;function rv(){return In===null&&(In=new os(av,16,16,wi,Gn),In.name="DFG_LUT",In.minFilter=Ct,In.magFilter=Ct,In.wrapS=ln,In.wrapT=ln,In.generateMipmaps=!1,In.needsUpdate=!0),In}class ov{constructor(e={}){const{canvas:t=Lf(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=on}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;const v=f,g=new Set([nl,tl,el]),p=new Set([on,Bn,Vs,is,$o,Zo]),_=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let w=null,A=null;const b=[],x=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let F=!1,O=null,U=null,P=null,G=null;this._outputColorSpace=Et;let q=0,B=0,ie=null,X=-1,te=null;const ne=new at,Ee=new at;let Oe=null;const $=new Me(0);let be=0,ye=t.width,Pe=t.height,_e=1,He=null,Mt=null;const De=new at(0,0,ye,Pe),tt=new at(0,0,ye,Pe);let ot=!1;const je=new Ys,Ot=new hl;let At=!1,en=!1;const gt=new Ve,Ln=new N,It=new at,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let un=!1;function fn(){return ie===null?_e:1}let k=i;function pn(T,I){return t.getContext(T,I)}let ut,ft,pe,Rt,Le,Ue,R,y,z,se,ee,oe,ue,j,J,ce,L,Z,K,he,re,le,Ae;try{const T={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${jo}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",me,!1),k===null){const I="webgl2";if(k=pn(I,T),k===null)throw pn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(T){throw t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Fe("WebGLRenderer: "+T.message),T}function We(){ut=new hb(k),ut.init(),re=new $_(k,ut),ft=new Q0(k,ut,e,re),pe=new j_(k,ut),ft.reversedDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),U=k.createFramebuffer(),P=k.createFramebuffer(),G=k.createFramebuffer(),Rt=new fb(k),Le=new N_,Ue=new J_(k,ut,pe,Le,ft,re,Rt),R=new cb(C),y=new mm(k),le=new $0(k,y),z=new db(k,y,Rt,le),se=new mb(k,z,y,le,Rt),Z=new pb(k,ft,Ue),J=new eb(Le),ee=new F_(C,R,ut,ft,le,J),oe=new iv(C,Le),ue=new k_,j=new V_(ut),L=new J0(C,R,pe,se,m,l),ce=new Y_(C,se,ft),Ae=new sv(k,Rt,ft,pe),K=new Z0(k,ut,Rt),he=new ub(k,ut,Rt),Rt.programs=ee.programs,C.capabilities=ft,C.extensions=ut,C.properties=Le,C.renderLists=ue,C.shadowMap=ce,C.state=pe,C.info=Rt}v!==on&&(D=new bb(v,t.width,t.height,o,s,a));const ae=new tv(C,k);this.xr=ae,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const T=ut.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ut.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(T){T!==void 0&&(_e=T,this.setSize(ye,Pe,!1))},this.getSize=function(T){return T.set(ye,Pe)},this.setSize=function(T,I,W=!0){if(ae.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=T,Pe=I,t.width=Math.floor(T*_e),t.height=Math.floor(I*_e),W===!0&&(t.style.width=T+"px",t.style.height=I+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,T,I)},this.getDrawingBufferSize=function(T){return T.set(ye*_e,Pe*_e).floor()},this.setDrawingBufferSize=function(T,I,W){ye=T,Pe=I,_e=W,t.width=Math.floor(T*W),t.height=Math.floor(I*W),this.setViewport(0,0,T,I)},this.setEffects=function(T){if(v===on){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let I=0;I<T.length;I++)if(T[I].isOutputPass===!0){Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ne)},this.getViewport=function(T){return T.copy(De)},this.setViewport=function(T,I,W,H){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,I,W,H),pe.viewport(ne.copy(De).multiplyScalar(fn()).round())},this.getScissor=function(T){return T.copy(tt)},this.setScissor=function(T,I,W,H){T.isVector4?tt.set(T.x,T.y,T.z,T.w):tt.set(T,I,W,H),pe.scissor(Ee.copy(tt).multiplyScalar(fn()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(T){pe.setScissorTest(ot=T)},this.setOpaqueSort=function(T){He=T},this.setTransparentSort=function(T){Mt=T},this.getClearColor=function(T){return T.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(T=!0,I=!0,W=!0){let H=0;if(T){let V=!1;if(ie!==null){const fe=ie.texture.format;V=g.has(fe)}if(V){const fe=ie.texture.type,Se=p.has(fe),de=L.getClearColor(),ve=L.getClearAlpha(),we=de.r,Be=de.g,Je=de.b;Se?(_[0]=we,_[1]=Be,_[2]=Je,_[3]=ve,k.clearBufferuiv(k.COLOR,0,_)):(M[0]=we,M[1]=Be,M[2]=Je,M[3]=ve,k.clearBufferiv(k.COLOR,0,M))}else H|=k.COLOR_BUFFER_BIT}I&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",me,!1),L.dispose(),ue.dispose(),j.dispose(),Ue.dispose(),Le.dispose(),R.dispose(),se.dispose(),z.dispose(),le.dispose(),Ae.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",wl),ae.removeEventListener("sessionend",Al),_i.stop()};function Ce(T){T.preventDefault(),qa("WebGLRenderer: Context Lost."),F=!0}function ze(){qa("WebGLRenderer: Context Restored."),F=!1;const T=Rt.autoReset,I=ce.enabled,W=ce.autoUpdate,H=ce.needsUpdate,V=ce.type;We(),Rt.autoReset=T,ce.enabled=I,ce.autoUpdate=W,ce.needsUpdate=H,ce.type=V}function me(T){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function nt(T){const I=T.target;I.removeEventListener("dispose",nt),Ft(I)}function Ft(T){si(T),Le.remove(T)}function si(T){const I=Le.get(T).programs;I!==void 0&&(I.forEach(function(W){ee.releaseProgram(W)}),T.isShaderMaterial&&ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,I,W,H,V,fe){I===null&&(I=dn);const Se=V.isMesh&&V.matrixWorld.determinantAffine()<0,de=qd(T,I,W,H,V);pe.setMaterial(H,Se);let ve=W.index,we=1;if(H.wireframe===!0){if(ve=z.getWireframeAttribute(W),ve===void 0)return;we=2}const Be=W.drawRange,Je=W.attributes.position;let xe=Be.start*we,$e=(Be.start+Be.count)*we;fe!==null&&(xe=Math.max(xe,fe.start*we),$e=Math.min($e,(fe.start+fe.count)*we)),ve!==null?(xe=Math.max(xe,0),$e=Math.min($e,ve.count)):Je!=null&&(xe=Math.max(xe,0),$e=Math.min($e,Je.count));const yt=$e-xe;if(yt<0||yt===1/0)return;le.setup(V,H,de,W,ve);let ct,lt=K;if(ve!==null&&(ct=y.get(ve),lt=he,lt.setIndex(ct)),V.isMesh)H.wireframe===!0?(pe.setLineWidth(H.wireframeLinewidth*fn()),lt.setMode(k.LINES)):lt.setMode(k.TRIANGLES);else if(V.isLine){let Ht=H.linewidth;Ht===void 0&&(Ht=1),pe.setLineWidth(Ht*fn()),V.isLineSegments?lt.setMode(k.LINES):V.isLineLoop?lt.setMode(k.LINE_LOOP):lt.setMode(k.LINE_STRIP)}else V.isPoints?lt.setMode(k.POINTS):V.isSprite&&lt.setMode(k.TRIANGLES);if(V.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))lt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ht=V._multiDrawStarts,Te=V._multiDrawCounts,Yt=V._multiDrawCount,et=ve?y.get(ve).bytesPerElement:1,vi=Le.get(H).currentProgram.getUniforms();for(let zt=0;zt<Yt;zt++)vi.setValue(k,"_gl_DrawID",zt),lt.render(Ht[zt]/et,Te[zt])}else if(V.isInstancedMesh)lt.renderInstances(xe,yt,V.count);else if(W.isInstancedBufferGeometry){const Ht=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Te=Math.min(W.instanceCount,Ht);lt.renderInstances(xe,yt,Te)}else lt.render(xe,yt)};function El(T,I,W,H){O!==null&&T.isNodeMaterial&&O.setObject(H,T),At===!0&&J.setState(T,W,!1),T.transparent===!0&&T.side===kt&&T.forceSinglePass===!1?(T.side=Zt,T.needsUpdate=!0,ps(T,I,H),T.side=ni,T.needsUpdate=!0,ps(T,I,H),T.side=kt):ps(T,I,H)}this.compile=function(T,I,W=null){W===null&&(W=T),O!==null&&O.renderStart(T,I,W),A=j.get(W),A.init(I),x.push(A),W.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),T!==W&&T.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),A.setupLights(),O!==null&&O.updateLights(A.state.lightsArray),en=this.localClippingEnabled,At=J.init(this.clippingPlanes,en),At===!0&&J.setGlobalState(this.clippingPlanes,I),O!==null&&ce.render(A.state.shadowsArray,W,I);const H=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const fe=V.material;if(fe)if(Array.isArray(fe))for(let Se=0;Se<fe.length;Se++){const de=fe[Se];El(de,W,I,V),H.add(de)}else El(fe,W,I,V),H.add(fe)}),A=x.pop(),O!==null&&O.renderEnd(),H},this.compileAsync=function(T,I,W=null){const H=this.compile(T,I,W);return new Promise(V=>{function fe(){if(H.forEach(function(Se){const ve=Le.get(Se).currentProgram;(ve===void 0||ve.isReady())&&H.delete(Se)}),H.size===0){V(T);return}setTimeout(fe,10)}ut.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let rr=null;function Vd(T){rr&&rr(T)}function wl(){_i.stop()}function Al(){_i.start()}const _i=new xd;_i.setAnimationLoop(Vd),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(T){rr=T,ae.setAnimationLoop(T),T===null?_i.stop():_i.start()},ae.addEventListener("sessionstart",wl),ae.addEventListener("sessionend",Al),this.render=function(T,I){if(I!==void 0&&I.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(T,I);const W=ae.enabled===!0&&ae.isPresenting===!0,H=D!==null&&(ie===null||W)&&D.begin(C,ie);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(I),I=ae.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,I,ie),A=j.get(T,x.length),A.init(I),A.state.textureUnits=Ue.getTextureUnits(),x.push(A),gt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Ot.setFromArrayCamera(I):je.setFromProjectionMatrix(gt,Rn,I.reversedDepth),en=this.localClippingEnabled,At=J.init(this.clippingPlanes,en),w=ue.get(T,b.length),w.init(),b.push(w),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const Se=C.xr.getDepthSensingMesh();Se!==null&&or(Se,I,-1/0,C.sortObjects)}or(T,I,0,C.sortObjects),w.finish(),O!==null&&O.updateLights(A.state.lightsArray),C.sortObjects===!0&&w.sort(He,Mt),un=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,un&&L.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),At===!0&&J.beginShadows();const V=A.state.shadowsArray;if(ce.render(V,T,I),At===!0&&J.endShadows(),(H&&D.hasRenderPass())===!1){const Se=w.opaque,de=w.transmissive;if(A.setupLights(),I.isArrayCamera){const ve=I.cameras;if(de.length>0)for(let we=0,Be=ve.length;we<Be;we++){const Je=ve[we];Cl(Se,de,T,Je)}un&&L.render(T);for(let we=0,Be=ve.length;we<Be;we++){const Je=ve[we];Rl(w,T,Je,Je.viewport)}}else de.length>0&&Cl(Se,de,T,I),un&&L.render(T),Rl(w,T,I)}ie!==null&&B===0&&(Ue.updateMultisampleRenderTarget(ie),Ue.updateRenderTargetMipmap(ie)),H&&D.end(C),T.isScene===!0&&T.onAfterRender(C,T,I),le.resetDefaultState(),X=-1,te=null,x.pop(),x.length>0?(A=x[x.length-1],Ue.setTextureUnits(A.state.textureUnits),At===!0&&J.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,b.pop(),b.length>0?w=b[b.length-1]:w=null,O!==null&&O.renderEnd()};function or(T,I,W,H){if(T.visible===!1)return;if(T.layers.test(I.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(I);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){const Se=I.isArrayCamera?Ot:je;if(!T.frustumCulled||T.intersectsFrustum(Se)){H&&It.setFromMatrixPosition(T.matrixWorld).applyMatrix4(gt);const de=se.update(T),ve=T.material;ve.visible&&w.push(T,de,ve,W,It.z,null,I)}}else if(T.isMesh||T.isLine||T.isPoints){const Se=I.isArrayCamera?Ot:je;if(!T.frustumCulled||T.intersectsFrustum(Se)){const de=se.update(T),ve=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),It.copy(T.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),It.copy(de.boundingSphere.center)),It.applyMatrix4(T.matrixWorld).applyMatrix4(gt)),Array.isArray(ve)){const we=de.groups;for(let Be=0,Je=we.length;Be<Je;Be++){const xe=we[Be],$e=ve[xe.materialIndex];$e&&$e.visible&&w.push(T,de,$e,W,It.z,xe,I)}}else ve.visible&&w.push(T,de,ve,W,It.z,null,I)}}}const fe=T.children;for(let Se=0,de=fe.length;Se<de;Se++)or(fe[Se],I,W,H)}function Rl(T,I,W,H){const{opaque:V,transmissive:fe,transparent:Se}=T;A.setupLightsView(W),At===!0&&J.setGlobalState(C.clippingPlanes,W),H&&pe.viewport(ne.copy(H)),V.length>0&&ta(V,I,W),fe.length>0&&ta(fe,I,W),Se.length>0&&ta(Se,I,W),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Cl(T,I,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){const xe=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new On(1,1,{generateMipmaps:!0,type:xe?Gn:on,minFilter:kn,samples:Math.max(4,ft.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}const fe=A.state.transmissionRenderTarget[H.id],Se=H.viewport||ne;fe.setSize(Se.z*C.transmissionResolutionScale,Se.w*C.transmissionResolutionScale);const de=C.getRenderTarget(),ve=C.getActiveCubeFace(),we=C.getActiveMipmapLevel();C.setRenderTarget(fe),C.getClearColor($),be=C.getClearAlpha(),be<1&&C.setClearColor(16777215,.5),C.clear(),un&&L.render(W);const Be=C.toneMapping;C.toneMapping=Qn;const Je=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),At===!0&&J.setGlobalState(C.clippingPlanes,H),ta(T,W,H),Ue.updateMultisampleRenderTarget(fe),Ue.updateRenderTargetMipmap(fe),ut.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let $e=0,yt=I.length;$e<yt;$e++){const ct=I[$e],{object:lt,geometry:Ht,material:Te,group:Yt}=ct;if(Te.side===kt&&lt.layers.test(H.layers)){const et=Te.side;Te.side=Zt,Te.needsUpdate=!0,Pl(lt,W,H,Ht,Te,Yt),Te.side=et,Te.needsUpdate=!0,xe=!0}}xe===!0&&(Ue.updateMultisampleRenderTarget(fe),Ue.updateRenderTargetMipmap(fe))}C.setRenderTarget(de,ve,we),C.setClearColor($,be),Je!==void 0&&(H.viewport=Je),C.toneMapping=Be}function ta(T,I,W){const H=I.isScene===!0?I.overrideMaterial:null;for(let V=0,fe=T.length;V<fe;V++){const Se=T[V],{object:de,geometry:ve,group:we}=Se;let Be=Se.material;Be.allowOverride===!0&&H!==null&&(Be=H),de.layers.test(W.layers)&&Pl(de,I,W,ve,Be,we)}}function Pl(T,I,W,H,V,fe){O!==null&&V.isNodeMaterial&&O.setObject(T,V),T.onBeforeRender(C,I,W,H,V,fe),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(C,I,W,H,T,fe),V.transparent===!0&&V.side===kt&&V.forceSinglePass===!1?(V.side=Zt,V.needsUpdate=!0,C.renderBufferDirect(W,I,H,V,T,fe),V.side=ni,V.needsUpdate=!0,C.renderBufferDirect(W,I,H,V,T,fe),V.side=kt):C.renderBufferDirect(W,I,H,V,T,fe),T.onAfterRender(C,I,W,H,V,fe)}function Ll(T){let I=0;for(const W of T)W.texture!==null&&I++;return I}function ps(T,I,W){I.isScene!==!0&&(I=dn);const H=Le.get(T),V=A.state.lights,fe=A.state.shadowsArray,Se=V.state.version,de=ee.getParameters(T,V.state,fe,I,W,A.state.lightProbeGridArray),ve=ee.getProgramCacheKey(de);let we=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?I.environment:null,H.fog=I.fog;const Be=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=R.get(T.envMap||H.environment,Be),H.envMapRotation=H.environment!==null&&T.envMap===null?I.environmentRotation:T.envMapRotation,we===void 0&&(T.addEventListener("dispose",nt),we=new Map,H.programs=we,H.programVariants=new Map);let Je=we.get(ve);if(Je!==void 0){if(H.currentProgram===Je&&H.lightsStateVersion===Se)return Il(T,de),Je}else de.uniforms=ee.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,W,de),T.onBeforeCompile(de,C),Je=ee.acquireProgram(de,ve),we.set(ve,Je),H.uniforms=de.uniforms;const xe=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(xe.clippingPlanes=J.uniform),Il(T,de),H.needsLights=Kd(T),H.lightsStateVersion=Se,H.needsLights&&(xe.ambientLightColor.value=V.state.ambient,xe.lightProbe.value=V.state.probe,xe.sunLights.value=V.state.sun,xe.sunLightShadows.value=V.state.sunShadow,xe.directionalLights.value=V.state.directional,xe.directionalLightShadows.value=V.state.directionalShadow,xe.spotLights.value=V.state.spot,xe.spotLightShadows.value=V.state.spotShadow,xe.rectAreaLights.value=V.state.rectArea,xe.ltc_1.value=V.state.rectAreaLTC1,xe.ltc_2.value=V.state.rectAreaLTC2,xe.pointLights.value=V.state.point,xe.pointLightShadows.value=V.state.pointShadow,xe.hemisphereLights.value=V.state.hemi,xe.sunShadowMatrix.value=V.state.sunShadowMatrix,xe.sunShadowCascade.value=V.state.sunShadowCascade,xe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,xe.spotLightMatrix.value=V.state.spotLightMatrix,xe.spotLightMap.value=V.state.spotLightMap,xe.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Ll(A.state.lightProbeGridArray),H.currentProgram=Je,H.uniformsList=null,Je}function Wd(T,I,W,H,V){const fe=Le.get(T),Se=fe.currentProgram.id+","+H+","+V;let de=fe.programVariants.get(Se);return de===void 0?(de=ps(T,I,W),fe.programVariants.set(Se,de)):(fe.currentProgram=de,fe.uniformsList=null,fe.outputColorSpace=H,fe.toneMapping=V),de}function Dl(T){if(T.uniformsList===null){const I=T.currentProgram.getUniforms();T.uniformsList=Oa.seqWithValue(I.seq,T.uniforms)}return T.uniformsList}function Il(T,I){const W=Le.get(T);W.outputColorSpace=I.outputColorSpace,W.batching=I.batching,W.batchingColor=I.batchingColor,W.instancing=I.instancing,W.instancingColor=I.instancingColor,W.instancingMorph=I.instancingMorph,W.skinning=I.skinning,W.morphTargets=I.morphTargets,W.morphNormals=I.morphNormals,W.morphColors=I.morphColors,W.morphTargetsCount=I.morphTargetsCount,W.numClippingPlanes=I.numClippingPlanes,W.numIntersection=I.numClipIntersection,W.vertexAlphas=I.vertexAlphas,W.vertexTangents=I.vertexTangents,W.toneMapping=I.toneMapping}function qd(T,I,W,H,V){I.isScene!==!0&&(I=dn),Ue.resetTextureUnits();const fe=I.fog,Se=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?I.environment:null,de=ie===null?C.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ke.workingColorSpace,ve=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,we=R.get(H.envMap||Se,ve),Be=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Je=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),xe=!!W.morphAttributes.position,$e=!!W.morphAttributes.normal,yt=!!W.morphAttributes.color;let ct=Qn;H.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ct=C.toneMapping);const lt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ht=lt!==void 0?lt.length:0,Te=Le.get(H),Yt=A.state.lights;if(At===!0&&(en===!0||T!==te)){const bt=T===te&&H.id===X;J.setState(H,T,bt)}let et=!1,vi=!1;H.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Yt.state.version||V.isBatchedMesh&&Te.batching===!1||!V.isBatchedMesh&&Te.batching===!0||V.isBatchedMesh&&Te.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Te.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Te.instancing===!1||!V.isInstancedMesh&&Te.instancing===!0||V.isSkinnedMesh&&Te.skinning===!1||!V.isSkinnedMesh&&Te.skinning===!0||V.isInstancedMesh&&Te.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Te.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Te.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Te.instancingMorph===!1&&V.morphTexture!==null||Te.envMap!==we||H.fog===!0&&Te.fog!==fe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==J.numPlanes||Te.numIntersection!==J.numIntersection)||Te.vertexAlphas!==Be||Te.vertexTangents!==Je||Te.morphTargets!==xe||Te.morphNormals!==$e||Te.morphColors!==yt||Te.morphTargetsCount!==Ht||Te.numLightProbeGrids!==Ll(A.state.lightProbeGridArray)?et=!0:(Te.outputColorSpace!==de||Te.toneMapping!==ct)&&(vi=!0):(et=!0,Te.__version=H.version);let zt=Te.currentProgram;(et===!0||vi===!0)&&(zt=vi===!0?Wd(H,I,V,de,ct):ps(H,I,V),O&&H.isNodeMaterial&&O.onUpdateProgram(H,zt,Te));let na=!1,ai=!1,Si=!1;const Qe=zt.getUniforms(),Bt=Te.uniforms;if(pe.useProgram(zt.program)&&(na=!0,ai=!0,Si=!0),H.id!==X&&(X=H.id,ai=!0),na||te!==T){pe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Qe.setValue(k,"projectionMatrix",T.projectionMatrix),Qe.setValue(k,"viewMatrix",T.matrixWorldInverse);const Nt=Qe.map.cameraPosition;Nt!==void 0&&Nt.setValue(k,Ln.setFromMatrixPosition(T.matrixWorld)),ft.logarithmicDepthBuffer&&Qe.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Qe.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),te!==T&&(te=T,ai=!0,Si=!0)}if(Te.needsLights&&(Yt.state.sunShadowMap.length>0&&Qe.setValue(k,"sunShadowMap",Yt.state.sunShadowMap,Ue),Yt.state.directionalShadowMap.length>0&&Qe.setValue(k,"directionalShadowMap",Yt.state.directionalShadowMap,Ue),Yt.state.spotShadowMap.length>0&&Qe.setValue(k,"spotShadowMap",Yt.state.spotShadowMap,Ue),Yt.state.pointShadowMap.length>0&&Qe.setValue(k,"pointShadowMap",Yt.state.pointShadowMap,Ue)),V.isSkinnedMesh){Qe.setOptional(k,V,"bindMatrix"),Qe.setOptional(k,V,"bindMatrixInverse");const bt=V.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),Qe.setValue(k,"boneTexture",bt.boneTexture,Ue))}V.isBatchedMesh&&(Qe.setOptional(k,V,"batchingTexture"),Qe.setValue(k,"batchingTexture",V._matricesTexture,Ue),Qe.setOptional(k,V,"batchingIdTexture"),Qe.setValue(k,"batchingIdTexture",V._indirectTexture,Ue),Qe.setOptional(k,V,"batchingColorTexture"),V._colorsTexture!==null&&Qe.setValue(k,"batchingColorTexture",V._colorsTexture,Ue));const Mn=W.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&Z.update(V,W,zt),(ai||Te.receiveShadow!==V.receiveShadow)&&(Te.receiveShadow=V.receiveShadow,Qe.setValue(k,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&I.environment!==null&&(Bt.envMapIntensity.value=I.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=rv()),ai){if(Qe.setValue(k,"toneMappingExposure",C.toneMappingExposure),Te.needsLights&&Xd(Bt,Si),fe&&H.fog===!0&&oe.refreshFogUniforms(Bt,fe),oe.refreshMaterialUniforms(Bt,H,_e,Pe,A.state.transmissionRenderTarget[T.id]),Te.needsLights&&Te.numLightProbeGrids>0){const bt=S;let Nt=0;for(const Wn of A.state.lightProbeGridArray)Wn.texture!==null&&(bt.textures[Nt]=Wn.texture,bt.min[Nt]=Wn.boundingBox.min,bt.max[Nt]=Wn.boundingBox.max,bt.resolution[Nt]=Wn.resolution,Nt++);for(const Wn in bt)bt[Wn].length=Nt;Bt.probesSH.value=bt.textures,Bt.probesMin.value=bt.min,Bt.probesMax.value=bt.max,Bt.probesResolution.value=bt.resolution}Oa.upload(k,Dl(Te),Bt,Ue)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Oa.upload(k,Dl(Te),Bt,Ue),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Qe.setValue(k,"center",V.center),Qe.setValue(k,"modelViewMatrix",V.modelViewMatrix),Qe.setValue(k,"normalMatrix",V.normalMatrix),Qe.setValue(k,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const bt=H.uniformsGroups;for(let Nt=0,Wn=bt.length;Nt<Wn;Nt++){const Nl=bt[Nt];Ae.update(Nl,zt),Ae.bind(Nl,zt)}}return zt}function Xd(T,I){T.ambientLightColor.needsUpdate=I,T.lightProbe.needsUpdate=I,T.sunLights.needsUpdate=I,T.sunLightShadows.needsUpdate=I,T.directionalLights.needsUpdate=I,T.directionalLightShadows.needsUpdate=I,T.pointLights.needsUpdate=I,T.pointLightShadows.needsUpdate=I,T.spotLights.needsUpdate=I,T.spotLightShadows.needsUpdate=I,T.rectAreaLights.needsUpdate=I,T.hemisphereLights.needsUpdate=I}function Kd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(T,I,W){const H=Le.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Le.get(T.texture).__webglTexture=I,Le.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,I){const W=Le.get(T);W.__webglFramebuffer=I,W.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(T,I=0,W=0){ie=T,q=I,B=W;let H=null,V=!1,fe=!1;if(T){const de=Le.get(T);if(de.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(k.FRAMEBUFFER,de.__webglFramebuffer),ne.copy(T.viewport),Ee.copy(T.scissor),Oe=T.scissorTest,pe.viewport(ne),pe.scissor(Ee),pe.setScissorTest(Oe),X=-1;return}else if(de.__webglFramebuffer===void 0)Ue.setupRenderTarget(T);else if(de.__hasExternalTextures)Ue.rebindTextures(T,Le.get(T.texture).__webglTexture,Le.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Be=T.depthTexture;if(de.__boundDepthTexture!==Be){if(Be!==null&&Le.has(Be)&&(T.width!==Be.image.width||T.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(T)}}const ve=T.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(fe=!0);const we=Le.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(we[I])?H=we[I][W]:H=we[I],V=!0):T.samples>0&&Ue.useMultisampledRTT(T)===!1?H=Le.get(T).__webglMultisampledFramebuffer:Array.isArray(we)?H=we[W]:H=we,ne.copy(T.viewport),Ee.copy(T.scissor),Oe=T.scissorTest}else ne.copy(De).multiplyScalar(_e).floor(),Ee.copy(tt).multiplyScalar(_e).floor(),Oe=ot;if(W!==0&&(H=U),pe.bindFramebuffer(k.FRAMEBUFFER,H)&&pe.drawBuffers(T,H),pe.viewport(ne),pe.scissor(Ee),pe.setScissorTest(Oe),V){const de=Le.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+I,de.__webglTexture,W)}else if(fe){const de=I;for(let ve=0;ve<T.textures.length;ve++){const we=Le.get(T.textures[ve]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+ve,we.__webglTexture,W,de)}}else if(T!==null&&W!==0){const de=Le.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,de.__webglTexture,W)}X=-1};function Fl(T){const I=Le.get(T);return(I.__readFormat!==T.format||I.__readType!==T.type)&&(I.__readFormat=T.format,I.__readType=T.type,I.__formatReadable=ft.textureFormatReadable(T.format),I.__typeReadable=ft.textureTypeReadable(T.type)),I}this.readRenderTargetPixels=function(T,I,W,H,V,fe,Se,de=0){if(!(T&&T.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(ve=ve[Se],Array.isArray(ve)&&(ve=ve[0])),ve){pe.bindFramebuffer(k.FRAMEBUFFER,ve);try{const we=T.textures[de],Be=we.format,Je=we.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+de);const xe=Fl(we);if(xe.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=T.width-H&&W>=0&&W<=T.height-V&&k.readPixels(I,W,H,V,re.convert(Be),re.convert(Je),fe)}finally{const we=ie!==null?Le.get(ie).__webglFramebuffer:null;pe.bindFramebuffer(k.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(T,I,W,H,V,fe,Se,de=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(ve=ve[Se],Array.isArray(ve)&&(ve=ve[0])),ve)if(I>=0&&I<=T.width-H&&W>=0&&W<=T.height-V){pe.bindFramebuffer(k.FRAMEBUFFER,ve);const we=T.textures[de],Be=we.format,Je=we.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+de);const xe=Fl(we);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $e=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,$e),k.bufferData(k.PIXEL_PACK_BUFFER,fe.byteLength,k.STREAM_READ),k.readPixels(I,W,H,V,re.convert(Be),re.convert(Je),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const yt=ie!==null?Le.get(ie).__webglFramebuffer:null;pe.bindFramebuffer(k.FRAMEBUFFER,yt);const ct=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Df(k,ct,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,$e),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,fe),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer($e),k.deleteSync(ct),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,I=null,W=0){const H=Math.pow(2,-W),V=Math.floor(T.image.width*H),fe=Math.floor(T.image.height*H),Se=I!==null?I.x:0,de=I!==null?I.y:0;Ue.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,W,0,0,Se,de,V,fe),pe.unbindTexture()},this.copyTextureToTexture=function(T,I,W=null,H=null,V=0,fe=0){let Se,de,ve,we,Be,Je,xe,$e,yt;const ct=T.isCompressedTexture?T.mipmaps[fe]:T.image;if(W!==null)Se=W.max.x-W.min.x,de=W.max.y-W.min.y,ve=W.isBox3?W.max.z-W.min.z:1,we=W.min.x,Be=W.min.y,Je=W.isBox3?W.min.z:0;else{const Qe=Math.pow(2,-V);Se=Math.floor(ct.width*Qe),de=Math.floor(ct.height*Qe),T.isDataArrayTexture?ve=ct.depth:T.isData3DTexture?ve=Math.floor(ct.depth*Qe):ve=1,we=0,Be=0,Je=0}H!==null?(xe=H.x,$e=H.y,yt=H.z):(xe=0,$e=0,yt=0);const lt=re.convert(I.format),Ht=re.convert(I.type);let Te;I.isData3DTexture?(Ue.setTexture3D(I,0),Te=k.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ue.setTexture2DArray(I,0),Te=k.TEXTURE_2D_ARRAY):(Ue.setTexture2D(I,0),Te=k.TEXTURE_2D),pe.activeTexture(k.TEXTURE0),pe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,I.flipY),pe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),pe.pixelStorei(k.UNPACK_ALIGNMENT,I.unpackAlignment);const Yt=pe.getParameter(k.UNPACK_ROW_LENGTH),et=pe.getParameter(k.UNPACK_IMAGE_HEIGHT),vi=pe.getParameter(k.UNPACK_SKIP_PIXELS),zt=pe.getParameter(k.UNPACK_SKIP_ROWS),na=pe.getParameter(k.UNPACK_SKIP_IMAGES);pe.pixelStorei(k.UNPACK_ROW_LENGTH,ct.width),pe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ct.height),pe.pixelStorei(k.UNPACK_SKIP_PIXELS,we),pe.pixelStorei(k.UNPACK_SKIP_ROWS,Be),pe.pixelStorei(k.UNPACK_SKIP_IMAGES,Je);const ai=T.isDataArrayTexture||T.isData3DTexture,Si=I.isDataArrayTexture||I.isData3DTexture;if(T.isDepthTexture){const Qe=Le.get(T),Bt=Le.get(I),Mn=Le.get(Qe.__renderTarget),bt=Le.get(Bt.__renderTarget);pe.bindFramebuffer(k.READ_FRAMEBUFFER,Mn.__webglFramebuffer),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Nt=0;Nt<ve;Nt++)ai&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Le.get(T).__webglTexture,V,Je+Nt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Le.get(I).__webglTexture,fe,yt+Nt)),k.blitFramebuffer(we,Be,we+Se,Be+de,xe,$e,xe+Se,$e+de,k.DEPTH_BUFFER_BIT,k.NEAREST);pe.bindFramebuffer(k.READ_FRAMEBUFFER,null),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Le.has(T)){const Qe=Le.get(T),Bt=Le.get(I);pe.bindFramebuffer(k.READ_FRAMEBUFFER,P),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,G);for(let Mn=0;Mn<ve;Mn++)ai?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Qe.__webglTexture,V,Je+Mn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Qe.__webglTexture,V),Si?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Bt.__webglTexture,fe,yt+Mn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Bt.__webglTexture,fe),V!==0?k.blitFramebuffer(we,Be,we+Se,Be+de,xe,$e,xe+Se,$e+de,k.COLOR_BUFFER_BIT,k.NEAREST):Si?k.copyTexSubImage3D(Te,fe,xe,$e,yt+Mn,we,Be,Se,de):k.copyTexSubImage2D(Te,fe,xe,$e,we,Be,Se,de);pe.bindFramebuffer(k.READ_FRAMEBUFFER,null),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Si?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Te,fe,xe,$e,yt,Se,de,ve,lt,Ht,ct.data):I.isCompressedArrayTexture?k.compressedTexSubImage3D(Te,fe,xe,$e,yt,Se,de,ve,lt,ct.data):k.texSubImage3D(Te,fe,xe,$e,yt,Se,de,ve,lt,Ht,ct):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,fe,xe,$e,Se,de,lt,Ht,ct.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,fe,xe,$e,ct.width,ct.height,lt,ct.data):k.texSubImage2D(k.TEXTURE_2D,fe,xe,$e,Se,de,lt,Ht,ct);pe.pixelStorei(k.UNPACK_ROW_LENGTH,Yt),pe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,et),pe.pixelStorei(k.UNPACK_SKIP_PIXELS,vi),pe.pixelStorei(k.UNPACK_SKIP_ROWS,zt),pe.pixelStorei(k.UNPACK_SKIP_IMAGES,na),fe===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&k.generateMipmap(Te),pe.unbindTexture()},this.initRenderTarget=function(T){Le.get(T).__webglFramebuffer===void 0&&Ue.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ue.setTextureCube(T,0):T.isData3DTexture?Ue.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ue.setTexture2DArray(T,0):Ue.setTexture2D(T,0),pe.unbindTexture()},this.resetState=function(){q=0,B=0,ie=null,pe.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}let Gr=null,Hr=null;function lv(){if(Gr)return Gr;const n=new Uint8Array([82,82,92,255,158,152,160,255,228,224,220,255,255,252,245,255]),e=new os(n,4,1,nn);return e.minFilter=St,e.magFilter=St,e.generateMipmaps=!1,e.needsUpdate=!0,Gr=e,e}function cv(){if(Hr)return Hr;const n=32,e=new Uint8Array(n*n*4),t=(n-1)/2;for(let s=0;s<n;s++)for(let a=0;a<n;a++){const r=(a-t)/t,o=(s-t)/t,l=Math.sqrt(r*r+o*o),c=Math.max(0,Math.min(1,1-l)),h=(s*n+a)*4;e[h]=255,e[h+1]=255,e[h+2]=255,e[h+3]=Math.round(c*c*255)}const i=new os(e,n,n,nn);return i.needsUpdate=!0,Hr=i,i}function $t(n,e,t=0){return new Dp({color:new Me(n),gradientMap:lv(),emissive:new Me(0),emissiveIntensity:t})}const Vo=new Xt({color:1119002,side:Zt});function Fd(n,e){const t=n.clone(),i=t.getAttribute("position");let s=t.getAttribute("normal");if(s||(t.computeVertexNormals(),s=t.getAttribute("normal")),i&&s){const a=new Float32Array(i.count*3);for(let r=0;r<i.count;r++)a[r*3]=i.getX(r)+s.getX(r)*e,a[r*3+1]=i.getY(r)+s.getY(r)*e,a[r*3+2]=i.getZ(r)+s.getZ(r)*e;t.setAttribute("position",new cn(a,3))}return t}function Zi(n,e={},t=.012,i=new Set){const s=[];n.traverse(r=>{r.isMesh&&s.push(r)});const a=t>.5?.012:t;for(const r of s){const o=l=>{if(l.name&&e[l.name])return e[l.name];const c=l,h=c.color?`#${c.color.getHexString()}`:"#FAF6EE",u=$t(h);return u.name=l.name,u};if(Array.isArray(r.material)?r.material=r.material.map(o):r.material&&(r.material=o(r.material)),r.castShadow=!0,r.receiveShadow=!0,a>0&&!i.has(r.name)){const l=Fd(r.geometry,a),c=new rt(l,Vo);c.name=`${r.name}__outline`,c.castShadow=!1,c.receiveShadow=!1,r.add(c)}}}function hv(n,e=.0045){const t=[],i=[];n.traverse(s=>{s.isMesh&&i.push(s)});for(const s of i){const a=r=>{const o=r;return o.isMeshStandardMaterial&&(o.roughness=.84,o.metalness=.04,o.map?(o.map.colorSpace=Et,o.map.needsUpdate=!0,o.emissive=new Me("#FFFFFF"),o.emissiveMap=o.map,o.emissiveIntensity=.44):(o.emissive=new Me("#2B2018"),o.emissiveIntensity=.14),o.needsUpdate=!0,t.push(o)),r};if(s.material=Array.isArray(s.material)?s.material.map(a):s.material?a(s.material):s.material,s.castShadow=!0,s.receiveShadow=!0,s.frustumCulled=!1,e>0){const r=Fd(s.geometry,e),o=s;if(o.isSkinnedMesh&&o.skeleton){const l=new hd(r,Vo);l.name=`${s.name}__outline`,l.castShadow=!1,l.receiveShadow=!1,l.frustumCulled=!1,l.bind(o.skeleton,o.bindMatrix),o.morphTargetDictionary&&o.morphTargetInfluences&&(l.morphTargetDictionary=o.morphTargetDictionary,l.morphTargetInfluences=o.morphTargetInfluences),s.parent?s.parent.add(l):n.add(l)}else{const l=new rt(r,Vo);l.name=`${s.name}__outline`,l.castShadow=!1,l.receiveShadow=!1,s.add(l)}}}return t}class Nd{constructor(e={}){Q(this,"root",new vt);Q(this,"wallMat");Q(this,"wallMesh");Q(this,"ceilingMesh");Q(this,"floorMesh");Q(this,"repeatX");const t=e.radius??12.2,i=e.height??14.4,s=e.centerY??1.95,a=e.centerZ??1.8;this.repeatX=e.repeatX??3,this.root.name="PanoramaDomeRoot",this.root.position.set(0,s,a),this.wallMat=new Xt({color:1382433,depthWrite:!1,fog:!1,side:kt});const r=new fl(t,t,i,64,1,!0);r.scale(-1,1,1),this.wallMesh=new rt(r,this.wallMat),this.wallMesh.name="PanoramaCylinderWall",this.wallMesh.renderOrder=-12;const o=new ul(t+.2,48);this.ceilingMesh=new rt(o,new Xt({color:e.ceilingHex??1053725,depthWrite:!1,fog:!1,side:kt})),this.ceilingMesh.name="PanoramaCeilingCap",this.ceilingMesh.rotation.x=Math.PI/2,this.ceilingMesh.position.y=i*.5-.05,this.ceilingMesh.renderOrder=-13,this.floorMesh=new rt(o,new Xt({color:e.floorHex??7367262,depthWrite:!1,fog:!1,side:kt})),this.floorMesh.name="PanoramaFloorCap",this.floorMesh.rotation.x=-Math.PI/2,this.floorMesh.position.y=-i*.5+.05,this.floorMesh.renderOrder=-13,this.root.add(this.wallMesh,this.ceilingMesh,this.floorMesh)}configureTexture(e){return e.wrapS=zs,e.wrapT=ln,e.repeat.set(this.repeatX,1),e.offset.set(.5-.5*this.repeatX,0),e.needsUpdate=!0,e}setTexture(e,t){this.configureTexture(e),this.wallMat.map=e,t?this.wallMat.color.copy(t):this.wallMat.color.set("#FFFFFF"),this.wallMat.needsUpdate=!0}setFloorColor(e){this.floorMesh.material.color.setHex(e)}}function dv(){const t=new Uint8Array(32768);for(let s=0;s<128;s++){const a=s/127,r=Math.pow(a,.85)*Math.sin(Math.min(1,a*1.15)*Math.PI*.88);for(let o=0;o<64;o++){const l=o/63*2-1,c=Math.max(0,1-l*l),h=Math.min(255,Math.round(r*c*c*220)),u=(s*64+o)*4;t[u]=240,t[u+1]=248,t[u+2]=255,t[u+3]=h}}const i=new os(t,64,128,nn);return i.needsUpdate=!0,i}class uv{constructor(){Q(this,"root",new vt);Q(this,"podiumGroup",new vt);Q(this,"titleProps",new vt);Q(this,"championProps",new vt);Q(this,"dome");Q(this,"podiumTopMat");Q(this,"podiumBannerMat");Q(this,"leagueBackdrops",new Map);Q(this,"tintColor",new Me("#BAC3D2"));Q(this,"activeLeagueId",1);Q(this,"hasBackdropTex",!1);Q(this,"hasPodiumGlb",!1);Q(this,"hasTitleBeltGlb",!1);Q(this,"hasTrophyGlb",!1);Q(this,"styledBeltProto");Q(this,"styledTrophyProto");this.dome=new Nd({radius:12.2,height:20.4,centerY:1.55,centerZ:1.8,ceilingHex:987932,floorHex:9340534,repeatX:3}),this.root.add(this.dome.root);const e=dv(),t=[[-1.55,4.1,-3.5,16773324,.24,-.26],[1.45,4.1,-3.5,13954047,.28,.25],[0,4.4,-3.2,15661055,.22,0]];for(const[s,a,r,o,l,c]of t){const h=new Xt({color:o,map:e,transparent:!0,opacity:l,blending:Ga,depthWrite:!1,side:kt}),u=new rt(new $n(2.8,6.2),h);u.position.set(s,a,r),u.rotation.z=c,u.renderOrder=-5,this.root.add(u)}const i=new rt(new $n(10,10),new wp({opacity:.34}));i.rotation.x=-Math.PI/2,i.position.y=.01,i.receiveShadow=!0,this.root.add(i),this.podiumTopMat=new Js({color:16777215,roughness:.92,metalness:.04,emissive:new Me("#202630"),emissiveIntensity:.22}),this.podiumBannerMat=new Js({color:16777215,roughness:.85,metalness:.08,emissive:new Me("#FFFFFF"),emissiveIntensity:.35}),this.podiumGroup.visible=!1,this.root.add(this.podiumGroup),this.titleProps.visible=!1,this.championProps.visible=!1,this.root.add(this.titleProps,this.championProps)}hasPodiumReady(){return this.hasPodiumGlb}hasTitlePropsReady(){return this.hasTitleBeltGlb}hasChampionPropsReady(){return this.hasTitleBeltGlb||this.hasTrophyGlb}setLeagueBackdrop(e,t){t&&(this.leagueBackdrops.set(e,t),(e===this.activeLeagueId||!this.hasBackdropTex)&&this.applyActiveBackdropTexture(t))}setActiveLeague(e){const t=Math.max(1,Math.min(5,Math.floor(e)));this.activeLeagueId=t;const i=this.leagueBackdrops.get(t)??this.leagueBackdrops.get(1);i&&this.dome.wallMat.map!==i&&this.applyActiveBackdropTexture(i),this.dome.setFloorColor(t===5?7103314:t===2?7828331:9340534)}applyActiveBackdropTexture(e){this.hasBackdropTex=!0,this.dome.setTexture(e,this.tintColor)}setPodiumTextures(e,t){e&&(this.podiumTopMat.map=e,this.podiumTopMat.emissiveMap=e,this.podiumTopMat.emissive.set("#FFFFFF"),this.podiumTopMat.emissiveIntensity=.25,this.podiumTopMat.needsUpdate=!0),t&&(this.podiumBannerMat.map=t,this.podiumBannerMat.emissiveMap=t,this.podiumBannerMat.emissive.set("#FFFFFF"),this.podiumBannerMat.emissiveIntensity=.48,this.podiumBannerMat.needsUpdate=!0)}populateTitleAndChampion(){this.titleProps.clear(),this.championProps.clear();const e=this.styledBeltProto,t=this.styledTrophyProto;if(e){const i=e.clone(!0);i.position.set(t?-.28:0,1.33,-1.43),i.rotation.set(.28,t?.32:.14,0),i.scale.setScalar(t?.84:.94),this.titleProps.add(i);const s=e.clone(!0);s.position.set(-.46,1.9,-.05),s.rotation.set(.18,.28,.14),s.scale.setScalar(.85),this.championProps.add(s)}if(t){const i=t.clone(!0);i.position.set(.34,1.28,-1.41),i.rotation.y=-.25,i.scale.setScalar(.88),this.titleProps.add(i);const s=t.clone(!0);s.position.set(.46,1.58,-.02),s.rotation.y=-.2,s.scale.setScalar(.95),this.championProps.add(s)}}attachGlbModels(e,t,i){if(e&&!this.hasPodiumGlb){this.podiumGroup.clear();const a=e.clone(!0);Zi(a,{MatPodiumDark:$t("#171B24"),MatPodiumTop:$t("#222834"),MatPodiumTrim:$t("#384050"),MatChalk:$t("#E9E6DE")},.011);const r=new rt(new $n(1.68,1.08),this.podiumTopMat);r.rotation.x=-Math.PI/2,r.position.set(0,1.376,0),a.add(r);const o=new rt(new $n(1.48,.96),this.podiumBannerMat);o.position.set(0,.8,.482),a.add(o),a.scale.set(.84,.88,.44),a.position.set(0,.06,-1.4),this.podiumGroup.add(a),this.hasPodiumGlb=!0}let s=!1;if(t&&!this.hasTitleBeltGlb){const a=t.clone(!0);Zi(a,{MatGold:$t("#D99E1E"),MatLeather:$t("#5A341D")},.011),this.styledBeltProto=a,this.hasTitleBeltGlb=!0,s=!0}if(i&&!this.hasTrophyGlb){const a=i.clone(!0);Zi(a,{MatGold:$t("#D99E1E")},.011),this.styledTrophyProto=a,this.hasTrophyGlb=!0,s=!0}s&&this.populateTitleAndChampion()}applyLeagueTheme(e,t){this.tintColor.set("#BAC3D2").lerp(new Me(t),.12),this.hasBackdropTex&&this.dome.wallMat.color.copy(this.tintColor)}}class fv{constructor(){Q(this,"root",new vt);Q(this,"heavyBagPivot",new vt);Q(this,"pendulumPivot",new vt);Q(this,"speedballPivot",new vt);Q(this,"dome");Q(this,"hasHeavyBag",!1);Q(this,"hasPendulum",!1);Q(this,"hasSpeedball",!1);Q(this,"swingAngle",0);Q(this,"swingVel",0);this.dome=new Nd({radius:11.4,height:19.4,centerY:1.8,centerZ:2.2,ceilingHex:1446930,floorHex:6046509,repeatX:3}),this.root.add(this.dome.root),this.heavyBagPivot.position.set(0,4.2,-1.6),this.pendulumPivot.position.set(0,4.2,-1.6),this.speedballPivot.position.set(0,3.35,-1.55),this.heavyBagPivot.visible=!1,this.pendulumPivot.visible=!1,this.speedballPivot.visible=!1,this.root.add(this.heavyBagPivot,this.pendulumPivot,this.speedballPivot)}setBackdropTexture(e){e&&this.dome.setTexture(e)}attachGlbModels(e,t,i){const s=$t("#556070"),a=$t("#D99E1E");if(e){this.heavyBagPivot.clear();const r=e.clone(!0);Zi(r,{MatBagRed:$t("#B82B24"),MatBagBlack:$t("#202530"),MatSteel:s},.012),this.heavyBagPivot.add(r),this.hasHeavyBag=!0}if(t){this.pendulumPivot.clear();const r=t.clone(!0);Zi(r,{MatPadBlue:$t("#2B4A78"),MatGold:a,MatSteel:s},.012),this.pendulumPivot.add(r),this.hasPendulum=!0}if(i){this.speedballPivot.clear();const r=i.clone(!0);Zi(r,{MatWood:$t("#8A5229"),MatBallRed:$t("#C82A2A"),MatSteel:s},.012),this.speedballPivot.add(r),this.hasSpeedball=!0}}triggerHitImpulse(e=1){this.swingVel+=6.8*e}getPendulumAngleX(){return this.pendulumPivot.rotation.x}update(e,t,i,s,a){this.heavyBagPivot.visible=this.hasHeavyBag&&e==="strength",this.pendulumPivot.visible=this.hasPendulum&&e==="endurance",this.speedballPivot.visible=this.hasSpeedball&&e==="speed";const r=e==="speed"?68:24,o=e==="speed"?5.5:3.2;if(this.swingVel+=(-r*this.swingAngle-o*this.swingVel)*t,this.swingAngle+=this.swingVel*t,e==="strength")this.heavyBagPivot.rotation.x=-Math.max(-.72,Math.min(.72,this.swingAngle))+Math.sin(i*1.4)*.03,this.heavyBagPivot.rotation.z=this.swingAngle*.38;else if(e==="endurance"){const l=Math.cos(Math.max(-1,Math.min(1,a))*Math.PI*.5),c=s?.42-l*1:Math.sin(i*2.2)*.24;this.pendulumPivot.rotation.x=c+this.swingAngle*.14}else this.speedballPivot.rotation.x=-Math.max(-.85,Math.min(.85,this.swingAngle))+Math.sin(i*5.2)*.05,this.speedballPivot.rotation.z=Math.sin(i*7.5)*.06}}function Ud(n){const e=new Map,t=new Map,i=n.clone();return kd(n,i,function(s,a){e.set(a,s),t.set(s,a)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;const a=s,r=e.get(s),o=r.skeleton.bones;a.skeleton=r.skeleton.clone(),a.bindMatrix.copy(r.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),i}function kd(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)kd(n.children[i],e.children[i],t)}const pv={slim:0,brawler:1,heavy:2,boss:3};function Da(n,e){const t=n.replace("#",""),i=parseInt(t,16);return e.set((i>>16&255)/255,(i>>8&255)/255,(i&255)/255)}const mv=`
uniform vec3 uSkinSrgb;
uniform vec3 uOutfitSrgb;
uniform vec3 uTrimSrgb;
uniform vec3 uHairSrgb;
uniform vec3 uFlushColor;
uniform float uFlushMix;
uniform float uModelKind;
varying vec3 vBindPos;

vec3 slapRecolorLinear(vec3 linCol, vec3 bp) {
  vec3 srgb = pow(max(linCol, vec3(0.0)), vec3(1.0 / 2.2));
  float maxC = max(srgb.r, max(srgb.g, srgb.b));
  float minC = min(srgb.r, min(srgb.g, srgb.b));
  float delta = maxC - minC;
  float sat = maxC > 0.001 ? delta / maxC : 0.0;
  float luma = dot(srgb, vec3(0.299, 0.587, 0.114));
  // Preserve deepest black comic ink outlines cleanly
  if (luma < 0.11) return linCol;

  float rbDiff = srgb.r - srgb.b;
  float rgDiff = srgb.r - srgb.g;
  float gbDiff = srgb.g - srgb.b;
  // Pure crimson red vs warm orange-peach skin (on skin g sits midway between r and b)
  float isPureRed = smoothstep(0.11, 0.20, rgDiff) * smoothstep(0.10, 0.02, gbDiff) * smoothstep(0.32, 0.48, sat);
  // Warm skin detector (orange-peach hue, medium-high luma, excludes pure red)
  float warmSkin = smoothstep(0.11, 0.20, rbDiff) * smoothstep(0.03, 0.09, gbDiff) * smoothstep(0.26, 0.40, luma) * (1.0 - isPureRed);
  // Neutral/cool fabric detector (charcoal/navy/slate where r is NOT much warmer than b)
  float coolFabric = smoothstep(0.12, 0.04, rbDiff) * (1.0 - warmSkin);
  vec3 outSrgb = srgb;

  if (uModelKind < 0.5) {
    // 0: slim — red headband (y>=2.37 or knot behind ear), blue-slate tank (y<=2.18), hair (y>=2.50)
    float bandZone = max(step(2.37, bp.y), step(2.24, bp.y) * step(0.09, bp.x));
    float isBand = bandZone * isPureRed;
    float isTank = step(1.05, bp.y) * step(bp.y, 2.18) * step(abs(bp.x), 0.37) * coolFabric;
    float isHair = step(2.50, bp.y) * (1.0 - isBand) * (1.0 - warmSkin) * step(luma, 0.38);
    outSrgb = mix(outSrgb, uTrimSrgb * (0.34 + luma * 1.18), clamp(isBand, 0.0, 1.0) * 0.92);
    outSrgb = mix(outSrgb, uOutfitSrgb * (0.28 + luma * 1.42), clamp(isTank, 0.0, 1.0) * 0.90);
    outSrgb = mix(outSrgb, uHairSrgb * (0.36 + luma * 1.75), clamp(isHair, 0.0, 1.0) * 0.78);
    outSrgb = mix(outSrgb, outSrgb * (uSkinSrgb / vec3(0.86, 0.65, 0.50)), warmSkin * (1.0 - isBand) * 0.48);
  } else if (uModelKind < 1.5) {
    // 1: brawler — charcoal tank (y<=2.18, coolFabric), hair (y>=2.47)
    float isTank = step(1.05, bp.y) * step(bp.y, 2.18) * step(abs(bp.x), 0.42) * coolFabric;
    float isHair = step(2.47, bp.y) * (1.0 - warmSkin) * step(luma, 0.38);
    outSrgb = mix(outSrgb, uOutfitSrgb * (0.26 + luma * 1.72), clamp(isTank, 0.0, 1.0) * 0.92);
    outSrgb = mix(outSrgb, uHairSrgb * (0.36 + luma * 1.85), clamp(isHair, 0.0, 1.0) * 0.80);
    outSrgb = mix(outSrgb, outSrgb * (uSkinSrgb / vec3(0.85, 0.63, 0.49)), warmSkin * 0.48);
  } else if (uModelKind < 2.5) {
    // 2: heavy — beard (2.14..2.41 dark), chest tribal tattoos & shorts (y<=2.14 dark low-warmth)
    float isBeard = step(2.14, bp.y) * step(bp.y, 2.41) * (1.0 - warmSkin) * step(luma, 0.36);
    float isTattoo = step(bp.y, 2.14) * (1.0 - warmSkin) * smoothstep(0.18, 0.09, rbDiff) * step(luma, 0.46);
    outSrgb = mix(outSrgb, uHairSrgb * (0.34 + luma * 1.80), clamp(isBeard, 0.0, 1.0) * 0.84);
    outSrgb = mix(outSrgb, uOutfitSrgb * (0.28 + luma * 1.60), clamp(isTattoo, 0.0, 1.0) * 0.82);
    outSrgb = mix(outSrgb, outSrgb * (uSkinSrgb / vec3(0.85, 0.63, 0.49)), warmSkin * 0.56);
  } else {
    // 3: boss — crimson biker vest lapels (y<=2.26 isPureRed), dark vest leather, hair (y>=2.48)
    float isRedVest = step(1.00, bp.y) * step(bp.y, 2.26) * isPureRed;
    float isVestBody = step(1.00, bp.y) * step(bp.y, 2.26) * (1.0 - isRedVest) * coolFabric * step(luma, 0.42);
    float isHair = step(2.48, bp.y) * (1.0 - warmSkin) * step(luma, 0.38);
    outSrgb = mix(outSrgb, uOutfitSrgb * (0.30 + luma * 1.42), clamp(isRedVest, 0.0, 1.0) * 0.92);
    outSrgb = mix(outSrgb, mix(outSrgb, uTrimSrgb * (0.26 + luma * 1.35), 0.36), clamp(isVestBody, 0.0, 1.0));
    outSrgb = mix(outSrgb, uHairSrgb * (0.36 + luma * 1.85), clamp(isHair, 0.0, 1.0) * 0.80);
    outSrgb = mix(outSrgb, outSrgb * (uSkinSrgb / vec3(0.84, 0.62, 0.47)), warmSkin * (1.0 - isRedVest) * 0.48);
  }

  vec3 outLin = pow(clamp(outSrgb, 0.0, 1.0), vec3(2.2));
  return mix(outLin, uFlushColor, clamp(uFlushMix, 0.0, 0.55));
}
`;function gv(n,e){const t={uSkinSrgb:{value:new N(.88,.66,.51)},uOutfitSrgb:{value:new N(.18,.29,.45)},uTrimSrgb:{value:new N(.9,.22,.27)},uHairSrgb:{value:new N(.17,.13,.12)},uFlushColor:{value:new Me("#FFFFFF")},uFlushMix:{value:0},uModelKind:{value:pv[e]}};return n.customProgramCacheKey=()=>`slap_fighter_recolor_v2_${e}`,n.onBeforeCompile=i=>{Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBindPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBindPos = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
${mv}`).replace("#include <map_fragment>",`#include <map_fragment>
vec3 slapRecolored = slapRecolorLinear(diffuseColor.rgb, vBindPos);
diffuseColor.rgb = slapRecolored;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance = emissive * slapRecolored;`)},n.needsUpdate=!0,t}function bv(n,e){const t=e.appearance;for(const i of n)Da(t.skinHex,i.uSkinSrgb.value),Da(t.singletHex,i.uOutfitSrgb.value),Da(t.trimHex,i.uTrimSrgb.value),Da(t.hairHex,i.uHairSrgb.value)}function Es(n,e,t){for(const i of n)i.uFlushColor.value.copy(e),i.uFlushMix.value=t}const _v=["Hips","Spine","Chest","Neck","Head","UpperArm_L","Forearm_L","UpperArm_R","Forearm_R","Leg_L","Leg_R"],ph=new Hn(0,0,0,"YXZ"),mh=new Qt,gh=new Qt;class vv{constructor(e){Q(this,"bones",{});Q(this,"headBone",null);Q(this,"rightForearmBone",null);Q(this,"hasSkeleton");var s,a;e.updateMatrixWorld(!0);const t=e.getWorldQuaternion(new Qt).invert();let i=0;for(const r of _v){const o=e.getObjectByName(r);if(o&&o.isBone){const l=o,c=l.parent?t.clone().multiply(l.parent.getWorldQuaternion(new Qt)):new Qt;this.bones[r]={bone:l,restLocalQ:l.quaternion.clone(),parentRestWorldQ:c,invParentRestWorldQ:c.clone().invert()},i++}}this.headBone=((s=this.bones.Head)==null?void 0:s.bone)??null,this.rightForearmBone=((a=this.bones.Forearm_R)==null?void 0:a.bone)??null,this.hasSkeleton=i>=5}resetAll(){for(const e of Object.values(this.bones))e&&e.bone.quaternion.copy(e.restLocalQ)}rot(e,t,i,s){const a=this.bones[e];a&&(ph.set(t,i,s,"YXZ"),mh.setFromEuler(ph),gh.copy(a.invParentRestWorldQ).multiply(mh).multiply(a.parentRestWorldQ).multiply(a.restLocalQ),a.bone.quaternion.copy(gh))}update(e,t,i,s,a,r){this.resetAll(),e.position.set(0,0,0),e.rotation.set(0,0,0),e.scale.set(1,1,1);const o=Math.sin(i*2.5),l=a>=3&&(t==="idle"||t==="brace"||t==="dazed_bg");if(t==="hub"||t==="idle"&&!l){const d=Math.sin(i*1.25)*.042,f=Math.sin(i*2.5-.6)*.035,m=Math.max(0,Math.sin(i*.7)-.52)/.48,v=Math.sin(i*1.9)*.06+m*.13,g=Math.sin(i*1.35)*.04-m*.08;return e.position.y=o*.022,e.position.x=d*.55,this.rot("Hips",0,-.22+d*.8,d*.45),this.rot("Spine",.04+o*.03,-.1,-d*.35),this.rot("Chest",-.02+o*.035,-.08,d*.2),this.rot("Head",g,.32-d*.5,v),this.rot("UpperArm_R",-.34+o*.04,.14,.24+f*.35),this.rot("Forearm_R",-.96-f*.5,.22,.44),this.rot("UpperArm_L",-.46-o*.03,-.22,-.14-f*.3),this.rot("Forearm_L",-.88+f*.5,-.42,-.58),{expr:"taunt",telegraphAlpha:0,strikeArcAlpha:0}}if(t==="face_off"){const d=Math.min(1,s),f=Math.sin(i*5.2)*.04;return e.position.set(0,o*.02,.1),this.rot("Spine",.06,-.16,f),this.rot("Chest",.08,-.06,0),this.rot("Head",-.06+Math.sin(i*4)*.04,.2,-f*1.4),this.rot("UpperArm_R",-.52,.2,.16-d*.12),this.rot("Forearm_R",-.82,.36,.86),this.rot("UpperArm_L",-.48,-.2,-.16+d*.12),this.rot("Forearm_L",-.78,-.36,-.86),{expr:d>.42?"angry":"taunt",telegraphAlpha:0,strikeArcAlpha:0}}if(l||t==="dazed_bg"){const d=Math.sin(i*3.8),f=Math.cos(i*2.3);return t==="dazed_bg"?(e.position.set(.75,-.78,-2.5),e.rotation.set(-.42,-.32,.22)):e.position.set(d*.09,o*.02-.04,0),this.rot("Spine",.14,f*.14,d*.18),this.rot("Chest",.16,d*.1,d*.12),this.rot("Head",.22+Math.sin(i*5.1)*.12,f*.28,-d*.34),this.rot("UpperArm_R",-.14,0,-.08+d*.1),this.rot("Forearm_R",-.18,0,.15),this.rot("UpperArm_L",-.14,0,.08+d*.1),this.rot("Forearm_L",-.18,0,-.15),{expr:"dizzy",telegraphAlpha:0,strikeArcAlpha:0}}if(t==="brace")return e.position.set(0,-.03,.12),this.rot("Spine",.1,-.08,0),this.rot("Chest",.12,0,0),this.rot("Head",-.08,.1,-.06),this.rot("UpperArm_R",-.32,.14,.12),this.rot("Forearm_R",-.62,.25,.58),this.rot("UpperArm_L",-.32,-.14,-.12),this.rot("Forearm_L",-.62,-.25,-.58),{expr:"angry",telegraphAlpha:0,strikeArcAlpha:0};if(t==="windup"){const d=Math.sin(Math.max(0,Math.min(1,s))*Math.PI*.5),f=Math.sin(i*36)*.025*d;return e.position.set(-d*.12,d*.04,-d*.14),this.rot("Hips",0,-d*.26,-d*.06),this.rot("Spine",-d*.1,-d*.34,-d*.1),this.rot("Chest",-d*.08,-d*.28,-d*.08),this.rot("Head",.08*d,d*.72,.08*d),this.rot("UpperArm_R",d*.42+f,-d*.55,-d*1.48),this.rot("Forearm_R",-d*.18,-d*.32,-d*.38),this.rot("UpperArm_L",-d*.72,-d*.25,-d*.22),this.rot("Forearm_L",-d*.45,-d*.2,-d*.35),{expr:"angry",telegraphAlpha:d,strikeArcAlpha:0}}if(t==="slap_strike"){const d=1-Math.pow(1-Math.min(1,s*2.5),3),f=Math.max(0,Math.min(1,(s-.42)/.58));return e.position.set(-.12+d*.26,.04-d*.05,-.14+d*.54),this.rot("Hips",d*.08,-.26+d*.62,0),this.rot("Spine",-.1+d*.26,-.34+d*.76,d*.1),this.rot("Chest",-.08+d*.22,-.28+d*.68,d*.08),this.rot("Head",.06-d*.04,.72-d*.96,-d*.1),this.rot("UpperArm_R",.42-d*1.78,-.55+d*1.25,-1.48+d*2.38),this.rot("Forearm_R",-.18-d*.22,-.32+d*.95,-.38+d*.98),this.rot("UpperArm_L",-.72+d*.92,-.25,-.22+d*.58),this.rot("Forearm_L",-.45-d*.25,0,-.35),{expr:"angry",telegraphAlpha:0,strikeArcAlpha:d>.12&&f<.75?Math.sin(Math.min(1,s*2.4)*Math.PI):0}}if(t==="hit_recoil"){const d=Math.max(0,Math.min(1,s)),f=d<=.18?Math.sin(d/.18*Math.PI*.5):Math.pow(1-(d-.18)/.82,1.55),m=Math.exp(-Math.max(0,d-.18)*6)*Math.sin(Math.max(0,d-.18)*Math.PI*2.8),v=r===-1?-1:1;return e.position.set(v*f*.16,-f*.05,-f*.4),e.scale.set(1+m*.1,1-m*.08,1+m*.08),this.rot("Spine",-f*.24,v*f*.34,-v*f*.2),this.rot("Chest",-f*.22,v*f*.26,-v*f*.16),this.rot("Neck",-f*.2,v*f*.44,-v*f*.22),this.rot("Head",-f*.3,v*f*.84,-v*f*.36),this.rot("UpperArm_R",-.32+f*.22,.12-f*.2,.22-f*.42),this.rot("Forearm_R",-.78+f*.24,.16,.32),this.rot("UpperArm_L",-.4+f*.18,-.16+f*.22,-.18+f*.44),this.rot("Forearm_L",-.74+f*.26,-.24,-.34),{expr:"hit",telegraphAlpha:0,strikeArcAlpha:0}}const c=Math.max(0,Math.min(1,s)),h=c>.58?Math.sin(Math.min(1,(c-.58)/.42)*Math.PI)*.65:0,u=c<=.58?-(c/.58)*5.2:-5.2-(c-.58)/.42*3.1+h*.85;return e.position.set(-c*1.15+h*.35,Math.max(-.55,Math.sin(c*Math.PI*.88)*2.55+h*.45-c*c*1.15),u),e.rotation.set(-c*5.2,-c*3.8,c*2.9),this.rot("Spine",-.45,.3,.2),this.rot("Head",-.6,-.5,.4),this.rot("UpperArm_R",-.25,.1,-.85),this.rot("Forearm_R",-.45,0,-.25),this.rot("UpperArm_L",-.25,-.1,.85),this.rot("Forearm_L",-.45,0,.25),this.rot("Leg_L",-.55,0,.35),this.rot("Leg_R",.45,0,-.35),{expr:"ko",telegraphAlpha:0,strikeArcAlpha:0}}}function Od(n){return Math.max(0,Math.min(1,n))}function Sv(n,e,t){const i=new vt;return i.name="OpponentFaceRig",i.position.copy(e),n.add(i),{group:i,morphMeshes:[]}}function Mv(n,e){n&&(n.morphMeshes.length=0,e.traverse(t=>{const i=t;i.isMesh&&!i.name.endsWith("__outline")&&i.morphTargetDictionary&&i.morphTargetInfluences&&n.morphMeshes.push(i)}))}function Vi(n,e,t){const i=n.morphTargetDictionary,s=n.morphTargetInfluences;if(!i||!s)return;const a=i[e];a!==void 0&&a>=0&&a<s.length&&(s[a]=Od(t))}function yv(n,e,t,i,s){if(!n||n.morphMeshes.length===0)return;const a=s===-1,r=Od(Math.max(t,i*.25)),o=r*.54,l=r*(i>=3?.36:i>=2?.24:.14),c=a?o:l,h=a?l:o,u=e==="hit"&&a?.62:0,d=e==="hit"&&!a?.62:0,f=e==="hit"?.42:e==="angry"?.34:e==="dizzy"?.28:e==="ko"?.22:0,m=e==="ko"?.68:e==="dizzy"?.35:e==="hit"?.22:0;for(const v of n.morphMeshes)Vi(v,"cheek_swell_L",c),Vi(v,"cheek_swell_R",h),Vi(v,"slap_impact_L",u),Vi(v,"slap_impact_R",d),Vi(v,"wince_eyes",f),Vi(v,"jaw_slack_ko",m)}class xv{constructor(){Q(this,"root",new vt);Q(this,"fallbackGroup",new vt);Q(this,"pool",{});Q(this,"activeEntry",null);Q(this,"faceTex");Q(this,"currentOpp",null);Q(this,"appliedOpponentId",-1);Q(this,"hitFlushCol",new Me("#FF8888"));Q(this,"bruiseCol",new Me("#F29A9A"));Q(this,"enrageCol",new Me("#FF6A58"));this.fallbackGroup.visible=!1,this.root.add(this.fallbackGroup)}setFaceExpressionTexture(e){this.faceTex=e;for(const t of Object.values(this.pool))t&&(t.faceRig,void 0)}attachGlbModels(e){const t=[["slim",e.fighterSlim],["brawler",e.fighterBrawler],["heavy",e.fighterHeavy],["boss",e.fighterBoss]];for(const[i,s]of t){if(!s)continue;const a=this.pool[i];a&&this.root.remove(a.root);const r=new vt;r.name=`FighterEntry_${i}`;const o=Ud(s);r.add(o);const l=hv(o,.0042),c=l.map(A=>gv(A,i)),h=new vv(o);o.updateMatrixWorld(!0);const u=h.headBone??o,d=u.getWorldQuaternion(new Qt).invert(),f=i==="slim"?2.385:i==="heavy"?2.445:i==="boss"?2.415:2.405,m=i==="heavy"?.095:i==="boss"?.072:i==="brawler"?.068:.058,v=u.worldToLocal(new N(0,f,m)),g=Sv(u,v,this.faceTex);Mv(g,o),g.group.quaternion.copy(d);const p=new vt,_=new Xt({color:16765230});for(let A=0;A<5;A++){const b=new rt(new nr(.068),_),x=A/5*Math.PI*2;b.position.set(Math.cos(x)*.36,Math.sin(x*2)*.03,Math.sin(x)*.36),p.add(b)}const M=u.worldToLocal(new N(0,2.74,0));p.position.copy(M),p.quaternion.copy(d),p.visible=!1,u.add(p);const S=new rt(new js(.14,.24,18),new Xt({color:15087942,transparent:!0,opacity:0,side:kt,depthWrite:!1}));h.rightForearmBone?(S.position.set(0,.32,.06),h.rightForearmBone.add(S)):(S.position.set(-.72,1.95,.15),r.add(S));const w=new rt(new js(.52,.92,22,1,-.35,1.95),new Xt({color:16770186,transparent:!0,opacity:0,side:kt,depthWrite:!1,blending:Ga}));w.position.set(-.08,1.88,.58),w.rotation.set(.18,.25,-.35),r.add(w),r.visible=!1,this.root.add(r),this.pool[i]={modelId:i,root:r,animator:h,mats:l,recolorUniforms:c,faceRig:g,dizzyGroup:p,telegraphGlow:S,strikeSlash:w}}Object.keys(this.pool).length>0&&(this.fallbackGroup.visible=!1,this.appliedOpponentId=-1,this.currentOpp?this.applyOpponent(this.currentOpp):this.selectModel("brawler"))}selectModel(e){const t=this.pool[e]??this.pool.brawler??this.pool.slim??this.pool.heavy??this.pool.boss??null;for(const i of Object.values(this.pool))i&&(i.root.visible=i===t);return this.activeEntry=t,t}hasModel(e){return!!this.pool[e]}applyOpponent(e){if(this.currentOpp=e,this.appliedOpponentId===e.id&&this.activeEntry&&this.activeEntry.modelId===e.appearance.modelId)return;this.appliedOpponentId=e.id;const t=e.appearance;this.root.scale.setScalar(t.buildScale);const i=this.selectModel(t.modelId);i&&(bv(i.recolorUniforms,e),Es(i.recolorUniforms,this.hitFlushCol,0),i.faceRig,i.modelId,void 0)}updatePose(e,t,i,s,a=0,r=-1,o=!1){const l=this.activeEntry;if(!l)return;const{expr:c,telegraphAlpha:h,strikeArcAlpha:u}=l.animator.update(l.root,e,t,i,a,r);yv(l.faceRig,c,s,a,r),e==="hit_recoil"?Es(l.recolorUniforms,this.hitFlushCol,.28):o?Es(l.recolorUniforms,this.enrageCol,.16+Math.sin(t*9)*.04):a>=2?Es(l.recolorUniforms,this.bruiseCol,a>=3?.18:.1):Es(l.recolorUniforms,this.hitFlushCol,0),l.dizzyGroup.visible=c==="dizzy"||e==="ko_launch"||e==="dazed_bg"||s>=.68,l.dizzyGroup.rotation.y=t*6.2;const d=l.telegraphGlow.material;d.opacity=h*(.65+Math.sin(t*28)*.25),l.telegraphGlow.scale.setScalar(.85+h*.55),l.telegraphGlow.visible=h>.02;const f=l.strikeSlash.material;f.opacity=u*.88,l.strikeSlash.rotation.z=-.7+i*1.9,l.strikeSlash.visible=u>.02}}const Tv=90;class Ev{constructor(){Q(this,"root",new vt);Q(this,"particles",[]);Q(this,"rings",[]);Q(this,"sphereGeo",new ml(.06,6,6));Q(this,"starGeo",new nr(.088));Q(this,"toothGeo",new ls(.068,.098,.055));Q(this,"cardGeo",new $n(.12,.06));Q(this,"ringGeo",new js(.22,.38,28));Q(this,"softTex",cv());Q(this,"matCache",new Map);Q(this,"shakeTimer",0);Q(this,"shakeStrength",0);Q(this,"hurtSnapTimer",0);Q(this,"hurtSnapScale",1);Q(this,"recoilTimer",0);Q(this,"recoilPeak",1);Q(this,"particleMultiplier",1)}getSharedMat(e,t,i=!1,s=!1){let a=this.matCache.get(e);return a||(a=new Xt({color:t,map:i?this.softTex:null,transparent:i,opacity:i?.9:1,depthWrite:!i,side:s?kt:ni}),this.matCache.set(e,a)),a}pushParticle(e){for(;this.particles.length>=Tv;){const t=this.particles.shift();t&&this.root.remove(t.mesh)}this.root.add(e.mesh),this.particles.push(e)}setParticleMultiplier(e){this.particleMultiplier=Math.max(.35,Math.min(1,e))}addRing(e,t,i,s,a=0){const r=new Xt({color:new Me(t),transparent:!0,opacity:.96,side:kt}),o=new rt(this.ringGeo,r);o.position.set(e.x,e.y,e.z+a),this.root.add(o),this.rings.push({mesh:o,mat:r,age:0,life:i,maxScale:s})}triggerImpact(e,t,i,s,a=!1){this.addRing(e,"#FAF6EE",i?.3:.2,i?3.3:2.1,.05),this.addRing(e,t,i?.48:.32,i?5.4:3.5,.02),(i||a)&&this.addRing(e,s??"#E63946",.54,i?6.4:4.5,-.02);const r=s??(i?"#FFD12E":t),o=this.getSharedMat("chalk_soft",16447214,!0),l=this.getSharedMat(a?`col_${t}`:"sweat_cyan",a?t:10414591),c=this.getSharedMat(`spark_${r}`,r),h=Math.round((i?40:a?30:22)*this.particleMultiplier);for(let u=0;u<h;u++){const d=u%3,f=new rt(d===2?this.starGeo:this.sphereGeo,d===0?o:d===1?l:c);f.position.copy(e);const m=u/h*Math.PI*2+u%5*.18,v=(d===0?2.1:d===1?4.4:3.9)*(i?1.48:1.05)*(.62+u*37%10/13);this.pushParticle({mesh:f,vel:new N(Math.cos(m)*v-1.1,Math.sin(m)*v*.85+1.45,(d===0?.65:-.7)*v),age:0,life:d===0?.68:.52,gravity:d===0?1.05:7.2,spin:d===2?12:5,baseScale:d===0?i?2.6:1.9:d===2?i?1.35:.95:1.15})}if(i){const u=this.getSharedMat("tooth_white",16447214);for(let d=0;d<2;d++){const f=new rt(this.toothGeo,u);f.position.copy(e),this.pushParticle({mesh:f,vel:new N(-2.6-d*1.1,2.7+d*.65,1.3+d*.4),age:0,life:.92,gravity:8.6,spin:18,baseScale:1.28})}}this.recoilPeak=i?1.55:1,this.recoilTimer=i?.4:.26,this.shakeTimer=i?.38:.22,this.shakeStrength=i?.22:.11}triggerChalkClap(e){const t=this.getSharedMat("chalk_soft",16447214,!0),i=Math.round(24*this.particleMultiplier);for(let s=0;s<i;s++){const a=new rt(this.sphereGeo,t);a.position.copy(e);const r=s/i*Math.PI*2;this.pushParticle({mesh:a,vel:new N(Math.cos(r)*1.6,1.55+s%5*.35,Math.sin(r)*.95),age:0,life:.9,gravity:.55,spin:2.5,baseScale:2.5})}}triggerHurtSnap(e){this.hurtSnapTimer=.52,this.hurtSnapScale=e,this.shakeTimer=.34,this.shakeStrength=.17*e}spawnConfetti(e){const t=[16765230,15087942,3073387,16447214],i=Math.round(4*this.particleMultiplier);for(let s=0;s<i;s++){const a=(this.particles.length+s)%t.length,r=this.getSharedMat(`confetti_${a}`,t[a],!1,!0),o=new rt(this.cardGeo,r);o.position.set(e.x+((this.particles.length*19+s*7)%11-5)*.45,e.y,e.z+(s*13%5-2)*.35),this.pushParticle({mesh:o,vel:new N((s%3-1)*.4,-1.6-s%4*.25,0),age:0,life:2.4,gravity:.25,spin:7,baseScale:1.1})}}update(e,t,i,s,a,r=56){const o=a==="standard"?1:a==="soft"?.45:0;for(let c=this.rings.length-1;c>=0;c--){const h=this.rings[c];if(h.age+=e,h.age>=h.life)this.root.remove(h.mesh),h.mat.dispose(),this.rings.splice(c,1);else{const u=h.age/h.life;h.mesh.scale.setScalar(.35+u*h.maxScale),h.mat.opacity=1-u}}for(let c=this.particles.length-1;c>=0;c--){const h=this.particles[c];if(h.age+=e,h.age>=h.life)this.root.remove(h.mesh),this.particles.splice(c,1);else{h.vel.y-=h.gravity*e,h.mesh.position.addScaledVector(h.vel,e),h.mesh.rotation.z+=h.spin*e,h.mesh.rotation.x+=h.spin*.6*e;const u=h.age/h.life;h.mesh.scale.setScalar(Math.max(.01,h.baseScale*(1-u*u)))}}t.position.copy(i),t.rotation.copy(s);let l=r;if(this.recoilTimer>0){this.recoilTimer=Math.max(0,this.recoilTimer-e);const c=this.recoilTimer/.4;l+=c*4.8*this.recoilPeak*o,t.position.z-=c*.22*this.recoilPeak*o}if(this.hurtSnapTimer>0){this.hurtSnapTimer=Math.max(0,this.hurtSnapTimer-e);const c=this.hurtSnapTimer/.52,h=Math.sin(c*Math.PI)*this.hurtSnapScale*o;t.rotation.y-=h*.48,t.rotation.z-=h*.3,t.rotation.x+=h*.14}if(this.shakeTimer>0){this.shakeTimer=Math.max(0,this.shakeTimer-e);const c=this.shakeTimer/.36*this.shakeStrength*o;t.position.x+=Math.sin(this.shakeTimer*105)*c,t.position.y+=Math.cos(this.shakeTimer*90)*c*.85}t.fov!==l&&(t.fov=l,t.updateProjectionMatrix())}}class wv{constructor(e){Q(this,"renderer");Q(this,"scene",new cp);Q(this,"camera");Q(this,"arena",new uv);Q(this,"gym",new fv);Q(this,"opponent",new xv);Q(this,"vfx",new Ev);Q(this,"keyLight");Q(this,"baseCamPos",new N);Q(this,"baseCamRot",new Hn);Q(this,"baseFov",56);Q(this,"confettiTimer",0);this.renderer=new ov({canvas:e.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setSize(e.width,e.height,!1),this.renderer.setPixelRatio(Math.min(2,e.pixelRatio)),this.renderer.outputColorSpace=Et,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Is,this.scene.background=new Me("#151821"),this.scene.fog=new ol("#151821",9.5,22),this.camera=new tn(56,e.width/e.height,.1,45),this.scene.add(this.camera),this.scene.add(new Zp(16773596,1910328,.72)),this.keyLight=new yd(16103227,19,20,Math.PI/3,.58,1),this.keyLight.position.set(-2.6,5.2,2.2),this.keyLight.target.position.set(0,1.8,-1.8),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.scene.add(this.keyLight,this.keyLight.target);const t=new Go(16774628,.52);t.position.set(.4,2.6,3.2),this.scene.add(t);const i=new Go(4965887,.95);i.position.set(2.8,3.6,-2.6),this.scene.add(i),this.opponent.root.position.set(0,.08,-1.74),this.scene.add(this.arena.root,this.gym.root,this.opponent.root,this.vfx.root),this.gym.root.visible=!1}resize(e,t,i,s=56){this.baseFov=s,this.camera.fov=s,this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1),this.renderer.setPixelRatio(i)}applyQuality(e,t){const i=e==="high"?2:e==="medium"?1.4:1;this.renderer.setPixelRatio(Math.min(i,t)),this.renderer.shadowMap.enabled=e!=="low",this.vfx.setParticleMultiplier(e==="high"?1:e==="medium"?.65:.4)}initTexturesInObject(e){e&&e.traverse(t=>{if(!t.isMesh)return;const i=Array.isArray(t.material)?t.material:[t.material];for(const s of i){const a=s;for(const r of[a.map,a.emissiveMap,a.normalMap,a.roughnessMap,a.metalnessMap])r&&this.renderer.initTexture(r)}})}setLoadedModels(e){this.opponent.attachGlbModels(e),(e.slapPodium||e.titleBelt||e.trophyPalm)&&this.arena.attachGlbModels(e.slapPodium,e.titleBelt,e.trophyPalm),(e.gymHeavyBag||e.gymPendulum||e.gymSpeedball)&&this.gym.attachGlbModels(e.gymHeavyBag,e.gymPendulum,e.gymSpeedball);for(const t of Object.values(e))this.initTexturesInObject(t)}setSceneTextures(e){if(e.arenaByLeague)for(const[t,i]of Object.entries(e.arenaByLeague))i&&(this.arena.setLeagueBackdrop(Number(t),i),this.renderer.initTexture(i));e.podiumTop&&this.renderer.initTexture(e.podiumTop),e.podiumBanner&&this.renderer.initTexture(e.podiumBanner),(e.podiumTop||e.podiumBanner)&&this.arena.setPodiumTextures(e.podiumTop,e.podiumBanner),e.gym&&(this.gym.setBackdropTexture(e.gym),this.renderer.initTexture(e.gym)),e.faceExpressions&&(this.opponent.setFaceExpressionTexture(e.faceExpressions),this.renderer.initTexture(e.faceExpressions))}prewarmGpu(){this.renderer.compile(this.scene,this.camera)}consumeEvents(e,t){const i=Un(t.save.equippedSkin);for(const s of e)if(s.type==="slap_hit")this.vfx.triggerImpact(new N(-.18,2.25,-1.7),i.vfxHex,!!(s.finisher||s.grade==="perfect"),i.sparkHex,i.highTier);else if(s.type==="ko_launch")this.vfx.triggerImpact(new N(0,2.15,-1.6),"#FFD12E",!0,i.sparkHex,!0);else if(s.type==="chalk_clap")this.vfx.triggerChalkClap(new N(0,1.55,-.7));else if(s.type==="enemy_hit"||s.type==="player_ko")this.vfx.triggerHurtSnap(s.intensity??1);else if(s.type==="train_hit")this.gym.triggerHitImpulse(s.intensity??1),this.vfx.triggerImpact(new N(0,2.1,-1.2),i.vfxHex,(s.intensity??1)>1,i.sparkHex,i.highTier);else if(s.type==="skin_swing"){const a=Un(t.selectedSkinId);this.vfx.triggerImpact(new N(0,2.05,-.9),a.vfxHex,a.highTier,a.sparkHex,a.highTier)}}render(e,t){var v,g;const i=e.elapsedTime,s=e.screen==="gym"||e.screen==="gym_minigame",a=e.screen==="showcase",r=e.screen==="title",o=e.screen==="champion",l=e.screen==="result_victory",c=e.screen==="result_defeat",h=e.activeOpponent,u=e.screen==="ladder"?e.selectedLeagueId:o?5:h.leagueId,d=_n[Math.max(0,Math.min(_n.length-1,u-1))];this.arena.setActiveLeague(u),this.arena.applyLeagueTheme(d.ropeColor,d.spotlightColor),this.opponent.applyOpponent(h);const f=e.screen==="ladder";this.arena.root.visible=!s,this.gym.root.visible=s,this.arena.titleProps.visible=!1,this.arena.championProps.visible=!1,this.arena.podiumGroup.visible=this.arena.hasPodiumReady()&&!s&&!r&&!o&&!c&&!a&&!f&&!l,this.opponent.root.visible=!s&&!r&&!a&&!f&&!l&&!o;const m=e.save.settings.shakeIntensity==="standard"?1:e.save.settings.shakeIntensity==="soft"?.45:.12;if(this.baseCamPos.set(0,2.18,2.02),this.baseCamRot.set(-.1,0,0),r){const p=Math.sin(i*.42)*m,_=Math.cos(i*.65)*m;this.baseCamPos.set(p*.72,2.22+_*.05,2.08-Math.abs(p)*.14),this.baseCamRot.set(-.09+_*.015,p*.24,-p*.018)}else if(s){const p=e.training,_=((p==null?void 0:p.bagImpulse)??0)*m,M=Math.sin(i*.55)*m;this.baseCamPos.set(M*.18-_*.12,2.18+Math.cos(i*1.1)*.025*m,2.75-_*.14),this.baseCamRot.set(-.07+_*.025,M*.065+_*.06,-_*.025),this.gym.update(e.selectedGymStat,t,i,!!(p&&!p.finished),(p==null?void 0:p.cursor)??0)}else if(a){const p=Math.sin(i*.36)*m;this.baseCamPos.set(p*.45,2.12,1.84),this.baseCamRot.set(-.08,p*.3,0)}else if(f){const p=Tt[Math.max(0,Math.min(Tt.length-1,e.selectedLadderOpponentId-1))],_=_n[Math.max(0,Math.min(_n.length-1,(e.selectedLeagueId||p.leagueId)-1))];this.arena.applyLeagueTheme(_.ropeColor,_.spotlightColor);const M=Math.sin(i*.32)*m;this.baseCamPos.set(M*.55,2.38,2.35),this.baseCamRot.set(-.09,M*.34,0)}else if(e.screen==="hub"){const p=Math.sin(i*.65)*m;this.baseCamPos.set(p*.24,2.18+Math.sin(i*1.3)*.03*m,2.02),this.baseCamRot.set(-.1,p*.075,-p*.008),this.opponent.updatePose("hub",i,0,0)}else if(e.screen==="face_off"){const p=e.faceOffTime/2.4,_=Math.sin(p*Math.PI)*m;this.baseCamPos.set(_*.22,2.24+Math.min(1,p*1.4)*.08,2.24-p*.24),this.baseCamRot.set(-.12+Math.min(1,p*1.5)*.04,_*.08,0),this.opponent.updatePose("face_off",i,p,0)}else if(e.screen==="combat"&&e.combat){const p=Math.sin(i*.9)*m;this.baseCamPos.set(p*.1,2.18+Math.cos(i*1.8)*.018*m,2.02),this.baseCamRot.set(-.1,p*.032,0),this.updateCombatScene(e.combat,i,e.save.settings.shakeIntensity)}else if(l){const p=Math.sin(i*.48)*m;this.baseCamPos.set(p*.34,2.22,2.08),this.baseCamRot.set(-.09,p*.14,0),this.confettiTimer+=t,this.confettiTimer>=.18&&(this.confettiTimer=0,this.vfx.spawnConfetti(new N(0,4.4,-1.2)))}else if(c)this.baseCamPos.set(Math.sin(i*.9)*.12*m,1.38,1.18),this.baseCamRot.set(.18,Math.sin(i*.9)*.08*m,(-.06+Math.sin(i*1.8)*.02)*m),this.opponent.updatePose("hub",i,0,.3);else if(o){const p=Math.sin(i*.42)*m;this.baseCamPos.set(p*.48,2.16,1.45),this.baseCamRot.set(-.05,p*.22,0),this.confettiTimer+=t,this.confettiTimer>=.12&&(this.confettiTimer=0,this.vfx.spawnConfetti(new N(0,4.6,-1)))}this.keyLight.intensity=(v=e.combat)!=null&&v.finisherArmed?11:18,this.keyLight.color.setHex((g=e.combat)!=null&&g.bossEnraged?16739146:16103227),this.vfx.update(t,this.camera,this.baseCamPos,this.baseCamRot,e.save.settings.shakeIntensity,this.baseFov),this.renderer.render(this.scene,this.camera)}updateCombatScene(e,t,i){const s=e.phaseDuration>0?Math.min(1,e.phaseTime/e.phaseDuration):0,a=i==="standard"?1:i==="soft"?.45:0;if(e.phase==="player_swing"){if(s<.38){const r=1-Math.pow(1-s/.38,2);this.baseCamPos.x+=r*.15*a,this.baseCamPos.z+=r*.06*a,this.baseCamRot.y-=r*.042*a,this.baseCamRot.z+=r*.028*a}else{const r=Math.pow((s-.38)/.62,2.2);this.baseCamPos.x+=(.15-r*.31)*a,this.baseCamPos.z+=(.06-r*.22)*a,this.baseCamRot.y+=(-.042+r*.115)*a,this.baseCamRot.z+=(.028-r*.076)*a}this.opponent.updatePose("brace",t,s,e.cheekSwelling,e.bruiseStage,e.lastHitSide,e.bossEnraged)}else if(e.phase==="impact_hitstop")this.baseCamPos.x-=.16*a,this.baseCamPos.z-=.16*a,this.baseCamRot.y+=.073*a,this.baseCamRot.z-=.048*a,this.opponent.updatePose("hit_recoil",t,.18,e.cheekSwelling,e.bruiseStage,e.lastHitSide,e.bossEnraged);else if(e.phase==="impact_recoil"){const r=Math.pow(1-s,2);this.baseCamPos.x-=.16*r*a,this.baseCamPos.z-=.16*r*a,this.baseCamRot.y+=.073*r*a,this.baseCamRot.z-=.048*r*a,this.opponent.updatePose("hit_recoil",t,.18+.82*s,e.cheekSwelling,e.bruiseStage,e.lastHitSide,e.bossEnraged)}else if(e.phase==="ko_launch")this.opponent.updatePose("ko_launch",t,e.koVisualProgress,1,3,e.lastHitSide,!1);else if(e.phase==="turn_banner"&&e.activeActor==="enemy")this.opponent.updatePose("windup",t,.22+.36*s,e.cheekSwelling,e.bruiseStage,e.lastHitSide,e.bossEnraged);else if(e.phase==="enemy_windup"){const r=.58+.42*s;this.opponent.updatePose("windup",t,r,e.cheekSwelling,e.bruiseStage,e.lastHitSide,e.bossEnraged)}else if(e.phase==="enemy_impact")this.opponent.updatePose("slap_strike",t,s,e.cheekSwelling,e.bruiseStage,e.lastHitSide,e.bossEnraged);else if(e.phase==="player_ko_fall"){this.opponent.updatePose("slap_strike",t,1,e.cheekSwelling,e.bruiseStage,e.lastHitSide,e.bossEnraged);const r=1-Math.pow(1-s,2),o=i==="standard"?1:i==="soft"?.42:.12;this.baseCamPos.set(0,2.28-r*(.28+1.02*o),.72+r*(.35+.75*o)),this.baseCamRot.set(-.08+r*(.14+1.11*o),r*.4*o,-r*.65*o)}else this.opponent.updatePose("idle",t,0,e.cheekSwelling,e.bruiseStage,e.lastHitSide,e.bossEnraged)}dispose(){this.renderer.dispose()}}function bh(n,e){if(e===Sf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Oo||e===Zh){let t=n.getIndex();if(t===null){const a=[],r=n.getAttribute("position");if(r!==void 0){for(let o=0;o<r.count;o++)a.push(o);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,s=[];if(e===Oo)for(let a=1;a<=i;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}class Av extends us{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Dv(t)}),this.register(function(t){return new Iv(t)}),this.register(function(t){return new Fv(t)}),this.register(function(t){return new Vv(t)}),this.register(function(t){return new Wv(t)}),this.register(function(t){return new qv(t)}),this.register(function(t){return new Uv(t)}),this.register(function(t){return new kv(t)}),this.register(function(t){return new Ov(t)}),this.register(function(t){return new Bv(t)}),this.register(function(t){return new Lv(t)}),this.register(function(t){return new Gv(t)}),this.register(function(t){return new Nv(t)}),this.register(function(t){return new zv(t)}),this.register(function(t){return new Hv(t)}),this.register(function(t){return new Cv(t)}),this.register(function(t){return new _h(t,Xe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new _h(t,Xe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Xv(t)})}load(e,t,i,s){const a=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=ks.extractUrlBase(e);r=ks.resolveURL(c,this.path)}else r=ks.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new Sd(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,r,function(h){t(h),a.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let a;const r={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Bd){try{r[Xe.KHR_BINARY_GLTF]=new Kv(e)}catch(u){s&&s(u);return}a=JSON.parse(r[Xe.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new rS(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,r[u.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){const u=a.extensionsUsed[h],d=a.extensionsRequired||[];switch(u){case Xe.KHR_MATERIALS_UNLIT:r[u]=new Pv;break;case Xe.KHR_DRACO_MESH_COMPRESSION:r[u]=new Yv(a,this.dracoLoader);break;case Xe.KHR_TEXTURE_TRANSFORM:r[u]=new jv;break;case Xe.KHR_MESH_QUANTIZATION:r[u]=new Jv;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(i,s)}parseAsync(e,t){const i=this;return new Promise(function(s,a){i.parse(e,t,s,a)})}}function Rv(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function _t(n,e,t){const i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Xe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Cv{constructor(e){this.parser=e,this.name=Xe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){const a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let s=t.cache.get(i);if(s)return s;const a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let c;const h=new Me(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],hn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Go(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new tm(h),c.distance=u;break;case"spot":c=new yd(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Fn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,a=i.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}}class Pv{constructor(){this.name=Xe.KHR_MATERIALS_UNLIT}getMaterialType(){return Xt}extendParams(e,t,i){const s=[];e.color=new Me(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const r=a.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],hn),e.opacity=r[3]}a.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",a.baseColorTexture,Et))}return Promise.all(s)}}class Lv{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=_t(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class Dv{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const i=_t(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const a=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ge(a,a)}return Promise.all(s)}}class Iv{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const i=_t(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}}class Fv{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const i=_t(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class Nv{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const i=_t(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}}class Uv{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SHEEN}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const i=_t(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];if(t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const a=i.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],hn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Et)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}}class kv{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const i=_t(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}}class Ov{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_VOLUME}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const i=_t(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const a=i.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(a[0],a[1],a[2],hn),Promise.all(s)}}class Bv{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IOR}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const i=_t(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class Gv{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const i=_t(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const a=i.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(a[0],a[1],a[2],hn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Et)),Promise.all(s)}}class Hv{constructor(e){this.parser=e,this.name=Xe.EXT_MATERIALS_BUMP}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const i=_t(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}}class zv{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){const i=_t(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}}class Vv{constructor(e){this.parser=e,this.name=Xe.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const a=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,r)}}class Wv{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,s=i.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,r.source,l)}}class qv{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,s=i.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,r.source,l)}}class _h{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}}class Xv{constructor(e){this.name=Xe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=t.meshes[i.mesh];for(const c of s.primitives)if(c.mode!==bn.TRIANGLES&&c.mode!==bn.TRIANGLE_STRIP&&c.mode!==bn.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=i.extensions[this.name].attributes,o=[],l={};for(const c in r)o.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const m of u){const v=new Ve,g=new N,p=new Qt,_=new N(1,1,1),M=new Mp(m.geometry,m.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,w),l.SCALE&&_.fromBufferAttribute(l.SCALE,w),M.setMatrixAt(w,v.compose(g,p,_));let S=null;for(const w in l)if(w==="_COLOR_0"){const A=l[w];M.instanceColor=new Xa(A.array,A.itemSize,A.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(S===null){const b=M.geometry;S=new Kt,S.name=b.name;for(const x in b.attributes)S.setAttribute(x,b.attributes[x]);for(const x in b.morphAttributes)S.morphAttributes[x]=b.morphAttributes[x];b.index!==null&&S.setIndex(b.index),S.morphTargetsRelative=b.morphTargetsRelative;for(const x of b.groups)S.addGroup(x.start,x.count,x.materialIndex);b.boundingBox!==null&&(S.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(S.boundingSphere=b.boundingSphere.clone()),S.drawRange.start=b.drawRange.start,S.drawRange.count=b.drawRange.count,S.userData=Object.assign({},b.userData),M.geometry=S}const A=l[w];S.setAttribute(w,new Xa(A.array,A.itemSize,A.normalized))}mt.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Bd="glTF",ws=12,vh={JSON:1313821514,BIN:5130562};class Kv{constructor(e){this.name=Xe.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ws),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Bd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-ws,a=new DataView(e,ws);let r=0;for(;r<s;){const o=a.getUint32(r,!0);r+=4;const l=a.getUint32(r,!0);if(r+=4,l===vh.JSON){const c=new Uint8Array(e,ws+r,o);this.content=i.decode(c)}else if(l===vh.BIN){const c=ws+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Yv{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},l={},c={};for(const h in r){const u=Wo[h]||h.toLowerCase();o[u]=r[h]}for(const h in e.attributes){const u=Wo[h]||h.toLowerCase();if(r[h]!==void 0){const d=i.accessors[e.attributes[h]],f=Qi[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(const m in f.attributes){const v=f.attributes[m],g=l[m];g!==void 0&&(v.normalized=g)}u(f)},o,c,hn,d)})})}}class jv{constructor(){this.name=Xe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class Jv{constructor(){this.name=Xe.KHR_MESH_QUANTIZATION}}class Gd extends cs{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let r=0;r!==s;r++)t[r]=i[a+r];return t}interpolate_(e,t,i,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(i-t)/h,d=u*u,f=d*u,m=e*c,v=m-c,g=-2*f+3*d,p=f-d,_=1-g,M=p-d+u;for(let S=0;S!==o;S++){const w=r[v+S+o],A=r[v+S+l]*h,b=r[m+S+o],x=r[m+S]*h;a[S]=_*w+M*A+g*b+p*x}return a}}const $v=new Qt;class Zv extends Gd{interpolate_(e,t,i,s){const a=super.interpolate_(e,t,i,s);return $v.fromArray(a).normalize().toArray(a),a}}const bn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Qi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sh={9728:St,9729:Ct,9984:qh,9985:Ia,9986:Cs,9987:kn},Mh={33071:ln,33648:zs,10497:ns},zr={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wo={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},di={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Qv={CUBICSPLINE:void 0,LINEAR:qs,STEP:Ws},Vr={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function eS(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Js({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ni})),n.DefaultMaterial}function Ei(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Fn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function tS(n,e,t){let i=!1,s=!1,a=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(a=!0),i&&s&&a)break}if(!i&&!s&&!a)return Promise.resolve(n);const r=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(i){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;r.push(d)}if(s){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(d)}if(a){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),a&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function nS(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function iS(n){let e;const t=n.extensions&&n.extensions[Xe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wr(t.attributes):e=n.indices+":"+Wr(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Wr(n.targets[i]);return e}function Wr(n){let e="";const t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function qo(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function sS(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const aS=new Ve;class rS{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Rv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,a=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,r=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||a&&r<98?(this.textureLoader=new $p(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new im(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Sd(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(r){const o={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:i,userData:{}};return Ei(a,o,s),Fn(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){const r=t[s].joints;for(let o=0,l=r.length;o<l;o++)e[r[o]].isBone=!0}for(let s=0,a=e.length;s<a;s++){const r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(i[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const s=i.clone(),a=(r,o)=>{const l=this.associations.get(r);l!=null&&this.associations.set(o,l);for(const[c,h]of r.children.entries())a(h,o.children[c])};return a(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const s=e(t[i]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let s=0;s<t.length;s++){const a=e(t[s]);a&&i.push(a)}return i}getDependency(e,t){const i=e+":"+t;let s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,r){return i.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Xe.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(a,r){i.load(ks.resolveURL(t.uri,s.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const s=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+s)})}loadAccessor(e){const t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const r=zr[s.type],o=Qi[s.componentType],l=s.normalized===!0,c=new o(s.count*r);return Promise.resolve(new cn(c,r,l))}const a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(r){const o=r[0],l=zr[s.type],c=Qi[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0;let v,g;if(f&&f!==u){const p=Math.floor(d/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let M=t.cache.get(_);M||(v=new c(o,p*f,s.count*f/h),M=new fp(v,f/h),t.cache.add(_,M)),g=new ll(M,l,d%f/h,m)}else o===null?v=new c(s.count*l):v=new c(o,d,s.count*l),g=new cn(v,l,m);if(s.sparse!==void 0){const p=zr.SCALAR,_=Qi[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,w=new _(r[1],M,s.sparse.count*p),A=new c(r[2],S,s.sparse.count*l);o!==null&&(g=new cn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,x=w.length;b<x;b++){const D=w[b];if(g.setX(D,A[b*l]),l>=2&&g.setY(D,A[b*l+1]),l>=3&&g.setZ(D,A[b*l+2]),l>=4&&g.setW(D,A[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,i=this.options,a=t.textures[e].source,r=t.images[a];let o=this.textureLoader;if(r.uri){const l=i.manager.getHandler(r.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,i){const s=this,a=this.json,r=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(a.samplers||{})[r.sampler]||{};return h.magFilter=Sh[d.magFilter]||Ct,h.minFilter=Sh[d.minFilter]||kn,h.wrapS=Mh[d.wrapS]||ns,h.wrapT=Mh[d.wrapT]||ns,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==St&&h.minFilter!==Ct,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const i=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const r=s.images[e],o=self.URL||self.webkitURL;let l=r.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)h=i.getDependency("bufferView",r.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(r.bufferView!==void 0)l=i.getDependency("bufferView",r.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:r.mimeType});return l=o.createObjectURL(f),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,m){let v=f;t.isImageBitmapLoader===!0&&(v=function(g){const p=new Pt(g);p.needsUpdate=!0,f(p)}),t.load(ks.resolveURL(d,a.path),v,void 0,m)})})}const u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),Fn(d,r),d.userData.mimeType=r.mimeType||sS(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){const a=this;return this.getDependency("texture",i.index).then(function(r){if(!r)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(r=r.clone(),r.channel=i.texCoord),a.extensions[Xe.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[Xe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=a.associations.get(r);r=a.extensions[Xe.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),a.associations.set(r,l)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new fd,Sn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new ud,Sn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||a||r){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),a&&(l.vertexColors=!0),r&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Js}loadMaterial(e){const t=this,i=this.json,s=this.extensions,a=i.materials[e];let r;const o={},l=a.extensions||{},c=[];if(l[Xe.KHR_MATERIALS_UNLIT]){const u=s[Xe.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(o,a,t))}else{const u=a.pbrMetallicRoughness||{};if(o.color=new Me(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],hn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Et)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=kt);const h=a.alphaMode||Vr.OPAQUE;if(h===Vr.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Vr.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==Xt&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new Ge(1,1),a.normalTexture.scale!==void 0)){const u=a.normalTexture.scale;o.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&r!==Xt&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==Xt){const u=a.emissiveFactor;o.emissive=new Me().setRGB(u[0],u[1],u[2],hn)}return a.emissiveTexture!==void 0&&r!==Xt&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,Et)),Promise.all(c).then(function(){const u=new r(o);return a.name&&(u.name=a.name),Fn(u,a),t.associations.set(u,{materials:e}),a.extensions&&Ei(s,u,a),u})}createUniqueName(e){const t=st.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,s=this.primitiveCache;function a(o){return i[Xe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return yh(l,o,t)})}const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=iS(c),u=s[h];if(u)r.push(u.promise);else{let d;c.extensions&&c.extensions[Xe.KHR_DRACO_MESH_COMPRESSION]?d=a(c):d=yh(new Kt,c,t),c.mode===bn.TRIANGLE_STRIP?d=d.then(f=>bh(f,Zh)):c.mode===bn.TRIANGLE_FAN&&(d=d.then(f=>bh(f,Oo))),s[h]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){const t=this,i=this.json,s=this.extensions,a=i.meshes[e],r=a.primitives,o=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?eS(this.cache):this.getDependency("material",r[l].material);o.push(h)}return o.push(t.loadGeometries(r)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){const v=h[f],g=r[f];let p;const _=c[f];if(g.mode===bn.TRIANGLES||g.mode===bn.TRIANGLE_STRIP||g.mode===bn.TRIANGLE_FAN||g.mode===void 0){const M=a.isSkinnedMesh===!0,S=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");M&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=M&&S?new hd(v,_):new rt(v,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===bn.LINES)p=new xp(v,_);else if(g.mode===bn.LINE_STRIP)p=new dl(v,_);else if(g.mode===bn.LINE_LOOP)p=new Tp(v,_);else if(g.mode===bn.POINTS)p=new Ep(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&nS(p,a),p.name=t.createUniqueName(a.name||"mesh_"+e),Fn(p,a),g.extensions&&Ei(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return a.extensions&&Ei(s,u[0],a),u[0];const d=new vt;a.extensions&&Ei(s,d,a),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t;const i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new tn(jf.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new bl(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Fn(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let s=0,a=t.joints.length;s<a;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const a=s.pop(),r=s,o=[],l=[];for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u){o.push(u);const d=new Ve;a!==null&&d.fromArray(a.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new cl(o,l)})}loadAnimation(e){const t=this.json,i=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,r=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){const f=s.channels[u],m=s.samplers[f.sampler],v=f.target,g=v.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,_=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(r.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",_)),c.push(m),h.push(v))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],m=u[2],v=u[3],g=u[4],p=[];for(let M=0,S=d.length;M<S;M++){const w=d[M],A=f[M],b=m[M],x=v[M],D=g[M];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const C=i._createAnimationTracks(w,A,b,x,D);if(C)for(let F=0;F<C.length;F++)p.push(C[F])}const _=new Wp(a,void 0,p);return Fn(_,s),_})}createNodeMesh(e){const t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(a){const r=i._getNodeRef(i.meshCache,s.mesh,a);return s.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),r})}loadNode(e){const t=this.json,i=this,s=t.nodes[e],a=i._loadNodeShallow(e),r=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)r.push(i.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([a,Promise.all(r),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,aS)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){const f=h.userData.pivot,m=u[0];h.pivot=new N().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],r=a.name?s.createUniqueName(a.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(s.getDependency("camera",a.camera).then(function(c){return s._getNodeRef(s.cameraCache,a.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(a.isBone===!0?h=new dd:c.length>1?h=new vt:c.length===1?h=c[0]:h=new mt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(a.name&&(h.userData.name=a.name,h.name=r),Fn(h,a),a.extensions&&Ei(i,h,a),a.matrix!==void 0){const u=new Ve;u.fromArray(a.matrix),h.applyMatrix4(u)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(a.mesh!==void 0&&s.meshCache.refs[a.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],s=this,a=new vt;i.name&&(a.name=s.createUniqueName(i.name)),Fn(a,i),i.extensions&&Ei(t,a,i);const r=i.nodes||[],o=[];for(let l=0,c=r.length;l<c;l++)o.push(s.getDependency("node",r[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){const d=l[h];d.parent!==null?a.add(Ud(d)):a.add(d)}const c=h=>{const u=new Map;for(const[d,f]of s.associations)(d instanceof Sn||d instanceof Pt)&&u.set(d,f);return h.traverse(d=>{const f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(a),a})}_createAnimationTracks(e,t,i,s,a){const r=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}di[a.path]===di.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(di[a.path]){case di.weights:h=$s;break;case di.rotation:h=Zs;break;case di.translation:case di.scale:h=ja;break;default:switch(i.itemSize){case 1:h=$s;break;case 2:case 3:default:h=ja;break}break}const u=s.interpolation!==void 0?Qv[s.interpolation]:qs,d=this._getArrayFromAccessor(i);for(let f=0,m=l.length;f<m;f++){const v=new h(l[f]+"."+di[a.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),r.push(v)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=qo(t.constructor),s=new Float32Array(t.length);for(let a=0,r=t.length;a<r;a++)s[a]=t[a]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const s=this instanceof Zs?Zv:Gd;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function oS(n,e,t){const i=e.attributes,s=new ii;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),o.normalized){const h=qo(Qi[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const o=new N,l=new N;for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){const v=qo(Qi[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;const r=new Vn;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=r}function yh(n,e,t){const i=e.attributes,s=[];function a(r,o){return t.getDependency("accessor",r).then(function(l){n.setAttribute(o,l)})}for(const r in i){const o=Wo[r]||r.toLowerCase();o in n.attributes||s.push(a(i[r],o))}if(e.indices!==void 0&&!n.index){const r=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(r)}return Ke.workingColorSpace!==hn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),Fn(n,e),oS(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?tS(n,e.targets,t):n})}var lS=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),a,r=WebAssembly.instantiate(s,{}).then(function(p){a=p.instance,a.exports.__wasm_call_ctors()});function o(p){for(var _=new Uint8Array(p.length),M=0;M<p.length;++M){var S=p.charCodeAt(M);_[M]=S>96?S-97:S>64?S-39:S+4}for(var w=0,M=0;M<p.length;++M)_[w++]=_[M]<60?i[_[M]]:(_[M]-60)*64+_[++M];return _.buffer.slice(0,w)}function l(p,_,M,S,w,A,b){var x=p.exports.sbrk,D=S+3&-4,C=x(D*w),F=x(A.length),O=new Uint8Array(p.exports.memory.buffer);O.set(A,F);var U=_(C,S,w,F,A.length);if(U==0&&b&&b(C,D,w),M.set(O.subarray(C,C+S*w)),x(C-x(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var _={object:new Worker(p),pending:0,requests:{}};return _.object.onmessage=function(M){var S=M.data;_.pending-=S.count,_.requests[S.id][S.action](S.value),delete _.requests[S.id]},_}function m(p){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),M=new Blob([_],{type:"text/javascript"}),S=URL.createObjectURL(M),w=u.length;w<p;++w)u[w]=f(S);for(var w=p;w<u.length;++w)u[w].object.postMessage({});u.length=p,URL.revokeObjectURL(S)}function v(p,_,M,S,w){for(var A=u[0],b=1;b<u.length;++b)u[b].pending<A.pending&&(A=u[b]);return new Promise(function(x,D){var C=new Uint8Array(M),F=++d;A.pending+=p,A.requests[F]={resolve:x,reject:D},A.object.postMessage({id:F,count:p,size:_,source:C,mode:S,filter:w},[C.buffer])})}function g(p){var _=p.data;self.ready.then(function(M){if(!_.id)return self.close();try{var S=new Uint8Array(_.count*_.size);l(M,M.exports[_.mode],S,_.count,_.size,_.source,M.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:S},[S.buffer])}catch(w){self.postMessage({id:_.id,count:_.count,action:"reject",value:w})}})}return{ready:r,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,_,M,S,w){l(a,a.exports.meshopt_decodeVertexBuffer,p,_,M,S,a.exports[c[w]])},decodeIndexBuffer:function(p,_,M,S){l(a,a.exports.meshopt_decodeIndexBuffer,p,_,M,S)},decodeIndexSequence:function(p,_,M,S){l(a,a.exports.meshopt_decodeIndexSequence,p,_,M,S)},decodeGltfBuffer:function(p,_,M,S,w,A){l(a,a.exports[h[w]],p,_,M,S,a.exports[c[A]])},decodeGltfBufferAsync:function(p,_,M,S,w){return u.length>0?v(p,_,M,h[S],c[w]):r.then(function(){var A=new Uint8Array(p*_);return l(a,a.exports[h[S]],A,p,_,M,a.exports[c[w]]),A})}}})();const cS={burst_impact:{x:345,y:516,w:340,h:322},fp_hub_left:{x:528,y:4,w:520,h:484},fp_hub_right:{x:1052,y:4,w:520,h:484},fp_combat_bare:{x:4,y:4,w:520,h:508},btn_yellow:{x:488,y:1124,w:480,h:212},btn_slate:{x:4,y:1124,w:480,h:213},panel_broadcast:{x:1033,y:516,w:480,h:266},emblem_crown:{x:4,y:860,w:340,h:260},icon_coins:{x:689,y:516,w:340,h:293},icon_rage_flame:{x:4,y:516,w:337,h:340},icon_endurance:{x:786,y:860,w:160,h:256},icon_strength:{x:348,y:860,w:228,h:256},icon_speed:{x:1267,y:860,w:137,h:256},icon_gym:{x:580,y:860,w:202,h:256},icon_ladder:{x:950,y:860,w:155,h:256},icon_glove:{x:1109,y:860,w:154,h:256}},hS=Object.fromEntries(Ru.map((n,e)=>[n,e+1]));function dS(n){return new Promise(e=>{const t=new Image;t.decoding="async",t.onload=()=>{typeof t.decode=="function"?t.decode().catch(()=>{}).finally(()=>e(t)):e(t)},t.onerror=()=>e(null),t.src=n})}function uS(n,e){const t=window.__preloadedGlbs,i=t==null?void 0:t[e];return i?(delete t[e],i.then(s=>new Promise(a=>{if(!s){n.load(e,r=>a(r.scene),void 0,()=>a(void 0));return}n.parse(s,"",r=>a(r.scene),()=>a(void 0))}))):new Promise(s=>{n.load(e,a=>s(a.scene),void 0,()=>s(void 0))})}function As(n,e=!1){if(!n||n.naturalWidth<=0)return;const t=new Pt(n);return t.colorSpace=Et,t.minFilter=Ct,t.magFilter=Ct,t.generateMipmaps=!1,e&&(t.wrapS=ln,t.wrapT=ln),t.needsUpdate=!0,t}async function fS(n,e){if(n.length===0)return;let t=0;const i=Array.from({length:Math.min(e,n.length)},async()=>{for(;t<n.length;){const s=t++;await n[s]()}});await Promise.all(i)}class pS{constructor(e,t){Q(this,"loader",new Av);Q(this,"uiPromises",new Map);Q(this,"modelPromises",new Map);Q(this,"groupPromises",new Map);Q(this,"groupCompletedItems",new Map);Q(this,"groupTotalItems",new Map);Q(this,"readyGroups",new Set);Q(this,"failedGroups",new Set);this.uiStore=e,this.callbacks=t,this.loader.setMeshoptDecoder(lS)}ensureUiKey(e,t){let i=this.uiPromises.get(e);return i||(i=dS(Pu(e)).then(s=>{if(!s||s.naturalWidth<=0)return this.uiPromises.delete(e),!1;if(this.uiStore.set(e,{image:s,width:s.naturalWidth,height:s.naturalHeight}),e==="boot_ui_atlas"){for(const[r,o]of Object.entries(cS))o&&this.uiStore.set(r,{image:s,sx:o.x,sy:o.y,width:o.w,height:o.h});return!0}const a=hS[e];if(a!==void 0){const r=As(s);r&&this.callbacks.onSceneTexture({arenaByLeague:{[a]:r}})}else e==="bg_gym_underground"?this.callbacks.onSceneTexture({gym:As(s)}):e==="podium_top"?this.callbacks.onSceneTexture({podiumTop:As(s)}):e==="podium_banner"?this.callbacks.onSceneTexture({podiumBanner:As(s)}):e==="face_expressions"&&this.callbacks.onSceneTexture({faceExpressions:As(s,!0)});return!0}),this.uiPromises.set(e,i)),i.then(s=>(s&&t(),s))}ensureModelKey(e,t){let i=this.modelPromises.get(e);return i||(i=uS(this.loader,Cu[e]).then(s=>s?(this.callbacks.onModelLoaded({[e]:s}),!0):(this.modelPromises.delete(e),!1)),this.modelPromises.set(e,i)),i.then(s=>(s&&t(),s))}ensureGroup(e,t=6,i=!0){const s=this.groupPromises.get(e);if(s)return s;this.failedGroups.delete(e);const a=Hl[e],r=a.uiKeys.length+a.modelKeys.length;if(r===0){this.readyGroups.add(e);const u=Promise.resolve();return this.groupPromises.set(e,u),u}this.groupTotalItems.set(e,r),this.groupCompletedItems.set(e,0);let o=!1;const l=()=>this.groupCompletedItems.set(e,(this.groupCompletedItems.get(e)??0)+1),c=[...a.modelKeys.map(u=>async()=>{await this.ensureModelKey(u,l)||(o=!0)}),...a.uiKeys.map(u=>async()=>{await this.ensureUiKey(u,l)||(o=!0)})],h=fS(c,t).then(()=>{if(o){this.failedGroups.add(e),this.groupPromises.delete(e);return}i&&this.callbacks.onGroupGpuPrewarm(e),this.readyGroups.add(e)});return this.groupPromises.set(e,h),h}getScreenError(e,t,i=1,s="bare_chalk"){return ia(e,t,i,s).find(o=>this.failedGroups.has(o))?"部分 3D 模型或贴图加载失败，请检查网络后重试":null}retryFailedGroups(){for(const e of this.failedGroups)this.groupPromises.delete(e);this.failedGroups.clear()}ensureForScreen(e,t,i=1,s="bare_chalk"){const a=ia(e,t,i,s);return Promise.all(a.map(r=>this.ensureGroup(r,6,!0))).then(()=>{})}isScreenReady(e,t,i=1,s="bare_chalk"){return ia(e,t,i,s).every(a=>this.readyGroups.has(a))}getScreenProgress(e,t,i=1,s="bare_chalk"){const a=ia(e,t,i,s);let r=0,o=0;for(const l of a){const c=Hl[l],h=this.groupTotalItems.get(l)??c.uiKeys.length+c.modelKeys.length;h!==0&&(r+=this.readyGroups.has(l)?h:this.groupCompletedItems.get(l)??0,o+=h)}return o>0?Math.min(.99,r/o):1}startBackgroundWarm(e,t=1){const i=["combat_ui","ladder","gym","showcase","champion",...[1,2,3,4,5].filter(s=>s!==t).map(s=>$r(s)),...["slim","brawler","heavy","boss"].filter(s=>s!==e).map(s=>Ah(s))];window.setTimeout(()=>{(async()=>{for(const s of i)await this.ensureGroup(s,3,!1)})()},350)}}class mS{constructor(){Q(this,"ctx",null);Q(this,"masterLimiter",null);Q(this,"bgmBus",null);Q(this,"sfxBus",null);Q(this,"musicBufs",new Map);Q(this,"sfxBufs",new Map);Q(this,"activeBgmKey",null);Q(this,"activeBgmNode",null);Q(this,"activeBgmGain",null);Q(this,"desiredTrack","hub");Q(this,"preloadStarted",!1);Q(this,"settings",{bgmVolume:.75,sfxVolume:1,muted:!1,shakeIntensity:"standard",quality:"high"})}unlock(){if(!this.ctx){const e=window.AudioContext??window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterLimiter=this.ctx.createDynamicsCompressor(),this.masterLimiter.threshold.value=-10,this.masterLimiter.knee.value=18,this.masterLimiter.ratio.value=6,this.masterLimiter.attack.value=.005,this.masterLimiter.release.value=.14,this.masterLimiter.connect(this.ctx.destination),this.bgmBus=this.ctx.createGain(),this.sfxBus=this.ctx.createGain(),this.bgmBus.connect(this.masterLimiter),this.sfxBus.connect(this.masterLimiter),this.syncBusVolumes(),this.startPreload()}this.ctx.state==="suspended"&&this.ctx.resume(),this.ensureDesiredBgm()}startPreload(){if(this.preloadStarted||!this.ctx)return;this.preloadStarted=!0;const e=this.ctx,t=async o=>{try{const l=await fetch(o);return l.ok?await e.decodeAudioData(await l.arrayBuffer()):null}catch{return null}},i=["ui_click","upgrade","chalk_clap","swing","slap_normal","slap_perfect"],s=["hub","battle"],a=o=>{t(Vl[o]).then(l=>{l&&(this.musicBufs.set(o,l),this.desiredTrack===o&&this.activeBgmKey!==o&&this.ensureDesiredBgm())})},r=o=>{t(Wl[o]).then(l=>{l&&this.sfxBufs.set(o,l)})};for(const o of s)a(o);for(const o of i)r(o);window.setTimeout(()=>{for(const o of Object.keys(Vl))s.includes(o)||a(o);for(const o of Object.keys(Wl))i.includes(o)||r(o)},450)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state==="suspended"&&!this.settings.muted&&this.ctx.resume()}applySettings(e){this.settings=e,this.syncBusVolumes()}syncBusVolumes(){if(!this.ctx||!this.bgmBus||!this.sfxBus)return;const e=this.ctx.currentTime;this.bgmBus.gain.setTargetAtTime(this.settings.muted?0:this.settings.bgmVolume*.52,e,.04),this.sfxBus.gain.setTargetAtTime(this.settings.muted?0:this.settings.sfxVolume*.95,e,.02)}setSceneTrack(e){this.desiredTrack!==e&&(this.desiredTrack=e,this.ensureDesiredBgm())}stopCurrentBgm(e){if(!this.ctx||!this.activeBgmGain||!this.activeBgmNode)return;const t=this.activeBgmGain,i=this.activeBgmNode;t.gain.setTargetAtTime(1e-4,this.ctx.currentTime,e),window.setTimeout(()=>{try{i.stop()}catch{}},Math.round(e*3600)),this.activeBgmKey=null,this.activeBgmNode=null,this.activeBgmGain=null}ensureDesiredBgm(){if(!this.ctx||!this.bgmBus)return;if(this.desiredTrack==="silent"){this.stopCurrentBgm(.14);return}if(this.activeBgmKey===this.desiredTrack)return;const e=this.musicBufs.get(this.desiredTrack);if(!e)return;this.stopCurrentBgm(.18);const t=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=e,i.loop=!0;const s=this.ctx.createGain();s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(1,t+.55),i.connect(s),s.connect(this.bgmBus),i.start(t),this.activeBgmKey=this.desiredTrack,this.activeBgmNode=i,this.activeBgmGain=s}playEvents(e){if(!(!this.ctx||!this.sfxBus||this.settings.muted))for(const t of e)this.playOne(t)}playBuffer(e,t=1,i=.04,s=0,a="sfx",r=1){const o=a==="bgm"?this.bgmBus:this.sfxBus;if(!this.ctx||!o||!e||a==="sfx"&&this.settings.sfxVolume<=.01||a==="bgm"&&this.settings.bgmVolume<=.01)return;const l=this.ctx.createBufferSource();l.buffer=e,l.playbackRate.value=r*(1+(Math.random()*2-1)*i);const c=this.ctx.createGain();c.gain.value=t,l.connect(c),c.connect(o),l.start(this.ctx.currentTime+s)}playOne(e){switch(e.type){case"ui_click":this.playBuffer(this.sfxBufs.get("ui_click"),.65,.05);return;case"upgrade":this.playBuffer(this.sfxBufs.get("upgrade"),.85,.02);return;case"chalk_clap":this.playBuffer(this.sfxBufs.get("chalk_clap"),.9,.03),this.playBuffer(this.sfxBufs.get("bell_single"),.55,.01,.45);return;case"slap_swing":case"skin_swing":this.playBuffer(this.sfxBufs.get("swing"),.85,.06);return;case"finisher_arm":this.playBuffer(this.sfxBufs.get("finisher_arm"),.95,.02);return;case"slap_hit":{const t=e.finisher?"slap_finisher":e.grade==="perfect"?"slap_perfect":"slap_normal";this.playBuffer(this.sfxBufs.get(t),1,.04),(e.finisher||e.grade==="perfect")&&this.playBuffer(this.sfxBufs.get("crowd_cheer"),.55,.05,.1);return}case"brace_perfect":this.playBuffer(this.sfxBufs.get("brace_perfect"),.9,.03);return;case"brace_good":this.playBuffer(this.sfxBufs.get("brace_perfect"),.65,.03,0,"sfx",.84);return;case"armor_break":this.playBuffer(this.sfxBufs.get("slap_finisher"),.85,.03,0,"sfx",1.18),this.playBuffer(this.sfxBufs.get("bell_single"),.45,.02,.04,"sfx",1.25);return;case"boss_enrage":this.playBuffer(this.sfxBufs.get("finisher_arm"),.9,.02,0,"sfx",.82),this.playBuffer(this.sfxBufs.get("bell_single"),.65,.01,.08,"sfx",.78);return;case"enemy_hit":this.playBuffer(this.sfxBufs.get("enemy_hit"),.95,.04);return;case"player_ko":this.playBuffer(this.sfxBufs.get("player_ko"),1,.02);return;case"ko_launch":this.playBuffer(this.sfxBufs.get("ko_launch"),1,.02),this.playBuffer(this.sfxBufs.get("crowd_cheer"),.85,.04,.25);return;case"train_hit":this.playBuffer(this.sfxBufs.get(e.stat==="speed"?"speedball_pop":"bag_thud"),.85,.06);return;case"victory_fanfare":case"champion_fanfare":this.playBuffer(this.musicBufs.get("victory"),.95,0,0,"bgm");return;case"defeat_sting":this.playBuffer(this.musicBufs.get("defeat"),.95,0,0,"bgm");return}}dispose(){this.stopCurrentBgm(.02),this.ctx&&this.ctx.close()}}const Hd="aigc_009_slap_championship_v1";function gS(){try{return window.localStorage.getItem(Hd)}catch{return null}}function qr(n){try{window.localStorage.setItem(Hd,n)}catch{}}function bS(n){return n==="combat"||n==="face_off"?"battle":n==="gym"||n==="gym_minigame"?"gym":n==="result_victory"||n==="result_defeat"||n==="champion"?"silent":"hub"}function zd(n){const e=window.innerWidth||document.documentElement.clientWidth||0,t=window.innerHeight||document.documentElement.clientHeight||0;if(n.style.width="100vw",n.style.height="100vh",e<32||t<32)return{ok:!1,vw:e,vh:t,cssW:e,cssH:t};const i=wt.width/wt.height;let s=e,a=e/i;return a>t&&(a=t,s=t*i),{ok:!0,vw:e,vh:t,cssW:s,cssH:a}}function Xr(n,e,t){if(zd(n),n.querySelector(".stage-fallback"))return;const i=document.createElement("div");i.className="stage-fallback",i.innerHTML=`<div class="stage-fallback-box"><h2>${e}</h2><p>${t}</p><button type="button" onclick="window.location.reload()">刷新重试</button></div>`,n.appendChild(i)}function Wi(n){return n.activeOpponent.appearance.modelId}function qi(n){return n.screen==="ladder"?n.selectedLeagueId:n.screen==="champion"?5:n.activeOpponent.leagueId}function Xi(n){return n.screen==="showcase"?n.selectedSkinId:n.save.equippedSkin}function _S(){const n=document.getElementById("stage"),e=document.getElementById("glCanvas"),t=document.getElementById("hudCanvas");if(!n||!e||!t)return;const i=t.getContext("2d");if(!i){Xr(n,"无法初始化画面渲染器","当前浏览器不支持 Canvas 2D，请更换现代浏览器重试。");return}let s;try{s=new wv({canvas:e,width:wt.width,height:wt.height,pixelRatio:Math.min(2,window.devicePixelRatio||1)})}catch{Xr(n,"3D 图形引擎初始化失败（WebGL 不可用）","请开启浏览器硬件加速，或使用支持 WebGL 的 Chrome / Safari / Edge 浏览器打开本页面。");return}const a=Ko.restore(gS()),r=new mS,o=new Rh;Eu(o);const l=new Ku,c=new pS(o,{onSceneTexture:U=>s.setSceneTextures(U),onModelLoaded:U=>s.setLoadedModels(U),onGroupGpuPrewarm:()=>s.prewarmGpu()});let h=!1,u=0;const d=a.getSnapshot(),f=Wi(d),m=qi(d),v=Xi(d),g=typeof document<"u"&&document.fonts&&typeof document.fonts.load=="function"?Promise.race([document.fonts.load('900 32px "SlapComic"').catch(()=>[]),new Promise(U=>window.setTimeout(U,1200))]):Promise.resolve();Promise.all([g,c.ensureForScreen(d.screen,f,m,v)]).then(()=>{h=!0,c.startBackgroundWarm(f,m)});let p=a.getSaveVersion(),_=d.save.settings.quality;const M=()=>{const U=a.getSnapshot();return c.isScreenReady(U.screen,Wi(U),qi(U),Xi(U))};let S=0,w=0,A=1;const b=()=>{var ie;const U=zd(n);if(!U.ok){Xr(n,"页面视口尺寸异常（0×0）","请调整浏览器窗口大小或取消最小化后继续游玩。");return}(ie=n.querySelector(".stage-fallback"))==null||ie.remove();const P=Math.min(2,window.devicePixelRatio||1);A=U.cssW/wt.width,S=(U.vw-U.cssW)*.5,w=(U.vh-U.cssH)*.5,t.width=Math.round(U.vw*P),t.height=Math.round(U.vh*P),i.setTransform(A*P,0,0,A*P,S*P,w*P);const G=Math.tan(56*Math.PI/360),q=Math.max(1,U.vh/Math.max(1,U.cssH)),B=Math.min(78,2*Math.atan(G*q)*180/Math.PI);s.resize(U.vw,U.vh,P,B),s.applyQuality(a.getSnapshot().save.settings.quality,P)};b(),window.addEventListener("resize",b),typeof ResizeObserver=="function"&&new ResizeObserver(()=>b()).observe(document.body);const x=(U,P)=>{const G=t.getBoundingClientRect();return[(U-G.left-S)/Math.max(.01,A),(P-G.top-w)/Math.max(.01,A)]};let D=!1;t.addEventListener("pointerdown",U=>{if(U.preventDefault(),D=!1,!M()){const ne=a.getSnapshot();c.getScreenError(ne.screen,Wi(ne),qi(ne),Xi(ne))&&(c.retryFailedGroups(),c.ensureForScreen(ne.screen,Wi(ne),qi(ne),Xi(ne)));return}r.unlock();const[P,G]=x(U.clientX,U.clientY),q=l.hitTestWithMeta(P,G);if(!q)return;a.dispatch(q.action);const B=a.getSnapshot(),ie=Wi(B),X=qi(B),te=Xi(B);c.isScreenReady(B.screen,ie,X,te)||c.ensureForScreen(B.screen,ie,X,te),q.isSlider&&(D=!0)}),t.addEventListener("pointermove",U=>{if(!D||!M())return;const[P,G]=x(U.clientX,U.clientY),q=l.hitTestWithMeta(P,G);q&&q.isSlider&&a.dispatch(q.action)}),window.addEventListener("pointerup",()=>{D=!1}),document.addEventListener("visibilitychange",()=>{document.hidden?(qr(a.serialize()),r.suspend()):r.resume()}),window.addEventListener("pagehide",()=>qr(a.serialize()));const C=(U,P)=>{var X;const G=Wi(U),q=qi(U),B=Xi(U);if(n.dataset.screen=U.screen,n.dataset.phase=((X=U.combat)==null?void 0:X.phase)??"",n.dataset.league=String(q),n.dataset.skin=B,c.isScreenReady(U.screen,G,q,B))return n.dataset.ready="1",!1;n.dataset.ready="0";const ie=c.getScreenError(U.screen,G,q,B);return ie||c.ensureForScreen(U.screen,G,q,B),u+=P,Au(i,{label:Tu(U.screen,!h),progress:c.getScreenProgress(U.screen,G,q,B),isInitialBoot:!h,elapsedTime:u,errorMessage:ie}),!0};let F=performance.now();const O=U=>{const P=Math.min(.05,Math.max(0,(U-F)/1e3));if(F=U,C(a.getSnapshot(),P)){window.requestAnimationFrame(O);return}a.tick(P);const G=a.getSnapshot();if(C(G,P)){window.requestAnimationFrame(O);return}const q=a.drainEvents();r.applySettings(G.save.settings),r.setSceneTrack(bS(G.screen)),r.playEvents(q),s.consumeEvents(q,G),G.save.settings.quality!==_&&(_=G.save.settings.quality,s.applyQuality(_,window.devicePixelRatio||1)),s.render(G,P),l.render(i,G);const B=a.getSaveVersion();B!==p&&(p=B,qr(a.serialize())),window.requestAnimationFrame(O)};window.requestAnimationFrame(O)}_S();
