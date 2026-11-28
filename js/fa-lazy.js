/* Font Awesome is decorative: load it without blocking first paint (no inline handler, so the strict CSP stays clean). */
(function(){var l=document.querySelector("link[data-fa]");if(!l)return;function on(){l.media="all"}if(l.sheet)on();else l.addEventListener("load",on,{once:true});setTimeout(on,4000)})();
