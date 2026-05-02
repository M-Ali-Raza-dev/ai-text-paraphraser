function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1500);}
function copy(text){navigator.clipboard.writeText(text).then(()=>toast('Copied!'));}
const FORMAL = {good:'commendable',bad:'unsatisfactory',big:'substantial',small:'modest',start:'commence',end:'conclude',use:'utilize',help:'assist',show:'demonstrate',need:'require',get:'obtain',make:'produce',think:'consider',also:'furthermore'};
const CASUAL = {commence:'kick off',conclude:'wrap up',utilize:'use',obtain:'get',consider:'think','furthermore':'also',demonstrate:'show',substantial:'huge',modest:'tiny',very:'super',extremely:'really'};
const SIMPLE = {utilize:'use',commence:'start',conclude:'end',obtain:'get',demonstrate:'show',substantial:'big',modest:'small',furthermore:'also',commendable:'good',unsatisfactory:'bad'};
function rewrite(text, map){ return text.split(/(\s+)/).map(w=>{const k=w.toLowerCase().replace(/[.,!?;:]/g,''); return map[k] ? w.replace(new RegExp(k,'i'), map[k]) : w;}).join(''); }
document.getElementById('go').onclick = () => {
  const t = document.getElementById('text').value;
  if(!t.trim()) return toast('Enter text');
  document.getElementById('formal').textContent = rewrite(t, FORMAL);
  document.getElementById('casual').textContent = rewrite(t, CASUAL);
  document.getElementById('simple').textContent = rewrite(t, SIMPLE);
};