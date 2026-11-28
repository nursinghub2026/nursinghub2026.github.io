/* Trial only: keep navigation inside the -new trial pages */
(function(){var re=/^(index|Lectures|Lecture|progress|chat|adhkar|tips|suggestions|student|community)\.html([?#].*)?$/;
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var m=(a.getAttribute('href')||'').match(re);if(!m)return;e.preventDefault();location.href=m[1]+'-new.html'+(m[2]||'')},true)})();
