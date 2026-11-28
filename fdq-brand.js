/* Trial only: keep navigation inside the -new trial pages + use the new favicon (nav.js sets an old one at runtime) */
(function(){
var admin=/admin-new/.test(location.pathname);
function fav(){document.querySelectorAll('link[rel~="icon"]').forEach(function(l){var s=l.getAttribute('href')||'';if(s.indexOf('data:')===0){l.type='image/png';l.setAttribute('href',admin?'fdq-admin-64.png':'fdq-favicon-64.png');l.removeAttribute('sizes')}})}
fav();document.addEventListener('DOMContentLoaded',fav);
var re=/^(index|Lectures|Lecture|progress|chat|adhkar|tips|suggestions|student|community)\.html([?#].*)?$/;
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var m=(a.getAttribute('href')||'').match(re);if(!m)return;e.preventDefault();location.href=m[1]+'-new.html'+(m[2]||'')},true)})();
