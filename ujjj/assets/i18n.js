(function(){
const dict={hu:{navHome:'Főoldal',navNews:'Hírek',navEpisodes:'Episode',navDungeons:'Dungeonok',navWiki:'Tudástár',navClasses:'Classok',navEvents:'Eventek',navCommunity:'Community',accountLogin:'Belépés / Regisztráció',footerTag:'Független magyar CABAL közösségi tudástár.'},en:{navHome:'Home',navNews:'News',navEpisodes:'Episodes',navDungeons:'Dungeons',navWiki:'Knowledge Base',navClasses:'Classes',navEvents:'Events',navCommunity:'Community',accountLogin:'Sign in / Register',footerTag:'Independent CABAL community knowledge base.'}};
let lang=localStorage.getItem('cabalhu_lang')||'hu';
function apply(){document.documentElement.lang=lang;document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.getAttribute('data-i18n');if(dict[lang][k])el.textContent=dict[lang][k]});const b=document.getElementById('langToggle');if(b)b.textContent=lang==='hu'?'EN':'HU';const f=document.querySelector('footer span');if(f)f.textContent=dict[lang].footerTag;document.body.dataset.lang=lang;}
function toggle(){lang=lang==='hu'?'en':'hu';localStorage.setItem('cabalhu_lang',lang);apply();if(window.CabalAccount)window.CabalAccount.refresh();window.dispatchEvent(new Event('hashchange'));}
window.CabalI18n={get lang(){return lang},t(k){return dict[lang][k]||dict.hu[k]||k},apply,toggle};
window.addEventListener('DOMContentLoaded',()=>{document.getElementById('langToggle')?.addEventListener('click',toggle);apply()});
})();
