(function(){
var CID="ca-pub-6962290445113581";
function load(npa){
  if(npa)(window.adsbygoogle=window.adsbygoogle||[]).requestNonPersonalizedAds=1;
  var sc=document.createElement("script");sc.async=true;sc.crossOrigin="anonymous";
  sc.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client="+CID;
  sc.onload=function(){document.querySelectorAll("ins.adsbygoogle").forEach(function(){try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}})};
  document.head.appendChild(sc);
}
var v=null;try{v=localStorage.getItem("br-consent")}catch(e){}
if(v){load(v==="no");return}
var b=document.createElement("div");
b.style.cssText="position:fixed;left:0;right:0;bottom:0;background:#1a2042;color:#fff;padding:12px 14px;font:14px system-ui,sans-serif;display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:center;z-index:99";
b.innerHTML='<span>Ce site affiche des annonces Google AdSense. <a href="politique-confidentialite.html" style="color:#8fb0ff">En savoir plus</a></span>';
function btn(t,val,bg){var x=document.createElement("button");x.textContent=t;x.style.cssText="border:0;border-radius:10px;padding:8px 16px;font-size:14px;font-weight:700;color:#fff;background:"+bg;x.onclick=function(){try{localStorage.setItem("br-consent",val)}catch(e){}b.remove();load(val==="no")};return x}
b.appendChild(btn("Accepter","yes","#3d6bff"));b.appendChild(btn("Refuser","no","#4a5280"));
document.body.appendChild(b);
})();
