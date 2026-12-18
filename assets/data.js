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
