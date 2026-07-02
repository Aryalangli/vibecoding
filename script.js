// 主题切换并保存到 localStorage
const toggle = document.getElementById('theme-toggle');
const root = document.documentElement;
function applyTheme(theme){
  if(theme==='dark') root.setAttribute('data-theme','dark');
  else root.removeAttribute('data-theme');
  toggle.textContent = theme==='dark' ? '☀️' : '🌙';
}
const saved = localStorage.getItem('theme');
if(saved) applyTheme(saved);
else if(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) applyTheme('dark');

toggle.addEventListener('click', ()=>{
  const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('theme', next);
});
