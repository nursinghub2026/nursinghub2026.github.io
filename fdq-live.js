/* FOUNDATIONS identity: swap the old runtime favicon (set by nav.js) for the new one */
(function(){function fav(){document.querySelectorAll('link[rel~="icon"]').forEach(function(l){var s=l.getAttribute('href')||'';if(s.indexOf('data:')===0){l.type='image/png';l.setAttribute('href','fdq-favicon-64.png');l.removeAttribute('sizes')}})}fav();document.addEventListener('DOMContentLoaded',fav)})();
