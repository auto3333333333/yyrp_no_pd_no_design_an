// 共通サンプルデータ (author: Auto3)
// FiveMと連携するときは、このファイルの配列をサーバーAPIの取得結果に置き換えます。
const OFFICERS = [
  {id:1,cs:'1A-04',name:'田中 健太',rank:'巡査部長',dept:'パトロール',on:true, m:[4.8,4.5,4.6,4.7,4.9]},
  {id:2,cs:'2T-11',name:'佐藤 翔太',rank:'上級巡査',dept:'交通課',    on:true, m:[4.1,4.9,4.0,4.2,4.0]},
  {id:3,cs:'3D-07',name:'鈴木 美咲',rank:'警部補',  dept:'捜査課',    on:true, m:[4.4,3.7,4.8,4.9,4.3]},
  {id:4,cs:'1A-19',name:'高橋 涼',  rank:'巡査',    dept:'パトロール',on:false,m:[3.2,4.0,3.1,3.0,3.2]},
  {id:5,cs:'S-02', name:'神崎 隆志',rank:'警部補',  dept:'SWAT',      on:true, m:[4.9,4.6,4.5,4.7,5.0]},
  {id:6,cs:'1A-31',name:'伊藤 大輝',rank:'新人巡査',dept:'パトロール',on:true, m:[2.5,2.8,2.4,3.1,3.2]},
  {id:7,cs:'2T-22',name:'渡辺 結衣',rank:'上級巡査',dept:'交通課',    on:false,m:[4.5,4.4,4.3,4.6,4.7]},
  {id:8,cs:'3D-15',name:'小林 大地',rank:'巡査',    dept:'捜査課',    on:true, m:[3.6,3.3,4.2,4.1,3.8]}
];
const METRICS = ['無線','運転','法律','RP','協調性'];
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const avg = o => o.m.reduce((a,b)=>a+b,0) / o.m.length;
const officer = id => OFFICERS.find(o => o.id === +id);
function toast(msg){
  $$('.toast').forEach(t=>t.remove());
  const t = document.createElement('div'); t.className='toast'; t.textContent=msg;
  document.body.appendChild(t); setTimeout(()=>t.remove(), 2500);
}

// ===== 昇格評価の共通ロジック (author: Auto3) =====
// 要件の数字は NEED を書き換えるだけで全デザインに反映されます。
const LADDER=['新人巡査','巡査','上級巡査','巡査部長','警部補','警部'];
const NEED={days:{'新人巡査':7,'巡査':14,'上級巡査':21,'巡査部長':30,'警部補':45},score:4.0,train:4,rec:2};
const EXTRA={1:{days:40,warn:0,tr:5,rec:3},2:{days:25,warn:0,tr:4,rec:2},3:{days:20,warn:0,tr:5,rec:1},4:{days:16,warn:1,tr:2,rec:0},
 5:{days:60,warn:0,tr:6,rec:3},6:{days:9,warn:1,tr:1,rec:0},7:{days:18,warn:0,tr:4,rec:2},8:{days:15,warn:0,tr:3,rec:1}};
OFFICERS.forEach(o=>Object.assign(o,EXTRA[o.id]));
const nextRank=o=>LADDER[LADDER.indexOf(o.rank)+1]||null;
function checks(o){const a=avg(o);return [
 {label:'現階級での在籍日数',now:o.days+'日',need:(NEED.days[o.rank]||0)+'日以上',ok:o.days>=(NEED.days[o.rank]||0)},
 {label:'平均評価',now:a.toFixed(1),need:NEED.score.toFixed(1)+'以上',ok:a>=NEED.score},
 {label:'指導・警告',now:o.warn+'件',need:'0件',ok:o.warn===0},
 {label:'必須研修の修了',now:o.tr+' / 6',need:NEED.train+'以上',ok:o.tr>=NEED.train},
 {label:'上官の推薦',now:o.rec+'名',need:NEED.rec+'名以上',ok:o.rec>=NEED.rec}]}
const ready=o=>{const c=checks(o);return Math.round(c.filter(x=>x.ok).length/c.length*100)};
const eligible=o=>!!nextRank(o)&&checks(o).every(x=>x.ok);
const reqHtml=o=>checks(o).map(c=>`<div class="row" style="padding:6px 0;border-bottom:1px solid var(--bd)"><span class="${c.ok?'ok':'danger'}" style="width:20px">${c.ok?'✔':'✘'}</span><span style="flex:1">${c.label}</span><b>${c.now}</b><span class="muted">/ ${c.need}</span></div>`).join('');
const PLOG=[{name:'中村 翔',from:'巡査',to:'上級巡査',date:'12/10',by:'黒崎 誠一'}];
function promote(o,by){const snap={rank:o.rank,days:o.days,rec:o.rec};o.rank=nextRank(o);o.days=0;o.rec=0;PLOG.unshift({id:o.id,name:o.name,from:snap.rank,to:o.rank,date:'今日',by:by||'黒崎 誠一',snap})}
const badge=o=>!nextRank(o)?'<span class="pill muted">最上位</span>':eligible(o)?'<span class="pill ok">昇格可</span>':'<span class="pill warn">要件未達</span>';
