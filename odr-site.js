/* One Dream Realty site assets. Original Brivity end-body utility scripts first (moved here to fit the 8 KB Brivity limit), then all ODR scripts, in original order. */

/* Brivity utility script @0 */
(function(){
    $('.menu-toggle').click(function() {
        $('#slide-out-nav, .slide-out-nav-overlay').addClass('open');
    });

    $('.close-nav, .slide-out-nav-overlay').click(function() {
        $('#slide-out-nav, .slide-out-nav-overlay').removeClass('open');
    });
})();

/* Brivity utility script @285 */
(function(){
$(document).ready(function () {
  $('#sign-up-modal.modal #signupForm').append('<input type="hidden" name="tags" value="registration_signup">'); 
});
})();

/* Brivity utility script @455 */
(function(){
$(document).ready(function(){
  $("ul.seo-anchor-links li:nth-of-type(4) a").attr("href", "/search");
});
})();

/* Brivity utility script @581 */
(function(){
$(document).ready(function() { 
$("#sitemap-listings > div.container > div > div.col-xs-12.col-md-12.col-lg-4.col-lg-push-8.seo-intro > a").attr("href", "/search")
}); 
})();

/* Brivity utility script @770 */
(function(){
    $("#contact1_availability_date").click(function() {
        $(this).prop('type', 'date');
    });
})();

/* Brivity utility script @892 */
(function(){
    $("#slide-out-nav > div.render-menu > ul").append('<li class="nav-item"><a style="color:#fff!important; border-radius:5px; max-width:250px; margin:0 auto;" id="top-nav-marketing-plan" data-toggle="modal" data-target="#getmarketingplan" class="btn-primary">Get Marketing Plan</a></li>');
})();

/* Brivity utility script @1203 */
(function(){
  $("a.pb-vendor").attr({"target" : "_blank"});
})();

/* Brivity utility script @1271 */
(function(){
  $('#seo-anchor a.pb-vendor').html('<svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 822.81 228.05"><defs><style>.cls-1{fill:#5f605f;}.cls-2{fill:#f3714f;}.cls-3{fill:#5bc5c4;}.cls-4{fill:#fdfeff;}.cls-5{fill:#376e7b;}</style></defs><path class="cls-1" d="M373.61,341.21A61.3,61.3,0,0,1,386,342.42a30,30,0,0,1,10.42,4.14,22,22,0,0,1,7.21,7.71,23.86,23.86,0,0,1,2.71,11.92A24.26,24.26,0,0,1,405,374a23.82,23.82,0,0,1-3.64,6.85,23.38,23.38,0,0,1-5.57,5.21,20.81,20.81,0,0,1-7.21,3v.29q9.86,1.29,15.7,8.07t5.85,16.77a40.79,40.79,0,0,1-.42,5.49,27,27,0,0,1-1.72,6.28,26.28,26.28,0,0,1-3.71,6.36,22,22,0,0,1-6.49,5.49,39.23,39.23,0,0,1-10,3.86,58.63,58.63,0,0,1-14.21,1.49H330.5V341.21Zm0,44.67a33.93,33.93,0,0,0,10.14-1.35,21.17,21.17,0,0,0,7.13-3.71,15.28,15.28,0,0,0,4.29-5.5,16,16,0,0,0,1.42-6.71q0-19.12-23-19.13h-33.4v36.4Zm0,49a54.59,54.59,0,0,0,10.28-.93,23.53,23.53,0,0,0,8.56-3.36,17.09,17.09,0,0,0,5.86-6.49,21.75,21.75,0,0,0,2.14-10.21q0-9.84-6.92-14.77t-19.92-4.93h-33.4v40.69Z" transform="translate(-9.57 -307.21)"/><path class="cls-1" d="M466.68,341.21a44.11,44.11,0,0,1,11.92,1.57,28.7,28.7,0,0,1,9.85,4.78,23,23,0,0,1,6.71,8.28,26.74,26.74,0,0,1,2.5,11.92,28.63,28.63,0,0,1-5,16.84q-5,7.14-14.85,9.13V394a22.8,22.8,0,0,1,8.28,2.64,16.71,16.71,0,0,1,5.36,4.93,20.35,20.35,0,0,1,3,6.92,50.57,50.57,0,0,1,1.22,8.49c.09,1.72.19,3.81.28,6.28s.29,5,.57,7.5a46.45,46.45,0,0,0,1.36,7.13,13.54,13.54,0,0,0,2.5,5.21H489.66a12.34,12.34,0,0,1-1.35-3.49,31,31,0,0,1-.72-4.29c-.14-1.47-.26-2.92-.35-4.35s-.2-2.66-.29-3.71q-.29-5.43-.93-10.78a29.53,29.53,0,0,0-2.71-9.56,16.84,16.84,0,0,0-6-6.78q-3.93-2.57-10.78-2.29H429.71v45.25H420V341.21ZM466,389.6a26.16,26.16,0,0,0,8.42-1.36,20.84,20.84,0,0,0,7-3.93,19.3,19.3,0,0,0,4.79-6.21,18.85,18.85,0,0,0,1.78-8.35q0-9.42-5.43-14.84T466,349.48H429.71V389.6Z" transform="translate(-9.57 -307.21)"/><path class="cls-1" d="M522.78,341.21V443.12h-9.71V341.21Z" transform="translate(-9.57 -307.21)"/><path class="cls-1" d="M546,341.21l33.12,91.21h.29l32.83-91.21h10.27L584.73,443.12H573.45L535.77,341.21Z" transform="translate(-9.57 -307.21)"/><path class="cls-1" d="M642,341.21V443.12h-9.71V341.21Z" transform="translate(-9.57 -307.21)"/><path class="cls-1" d="M735.89,341.21v8.27H700.35v93.64h-9.71V349.48h-35.4v-8.27Z" transform="translate(-9.57 -307.21)"/><path class="cls-1" d="M742.45,341.21h11.42l33.55,51.67,33.4-51.67h11.56l-40.25,60v42h-9.71v-42Z" transform="translate(-9.57 -307.21)"/><path class="cls-2" d="M350.67,470q7,0,10.54,3.57t3.57,10q0,6.45-3.57,10.06t-10.54,3.54H336.62V516H330.5V470Zm-2.06,22q5.22.07,7.64-2.12a8.1,8.1,0,0,0,2.41-6.32,8,8,0,0,0-2.41-6.28q-2.42-2.16-7.64-2.16h-12V492Z" transform="translate(-9.57 -307.21)"/><path class="cls-2" d="M380,470v40.85h24.35V516H373.87V470Z" transform="translate(-9.57 -307.21)"/><path class="cls-2" d="M430.57,470l18,46h-6.76l-5-13.85H417.3L412.14,516h-6.25l17.91-46Zm4.25,27-7.67-21.46H427L419.23,497Z" transform="translate(-9.57 -307.21)"/><path class="cls-2" d="M443.84,475.16V470h36.79v5.15H465.3V516h-6.12V475.16Z" transform="translate(-9.57 -307.21)"/><path class="cls-2" d="M517.55,470v5.15h-24.1v14.63h21.14v5.15H493.45V516h-6.12V470Z" transform="translate(-9.57 -307.21)"/><path class="cls-2" d="M524.73,484a22.84,22.84,0,0,1,4.16-7.7,20.2,20.2,0,0,1,6.89-5.35,24,24,0,0,1,19.2,0,20.23,20.23,0,0,1,6.9,5.35A22.84,22.84,0,0,1,566,484a30.36,30.36,0,0,1,0,18.1,22.84,22.84,0,0,1-4.16,7.7,19.91,19.91,0,0,1-6.9,5.32,24.49,24.49,0,0,1-19.2,0,19.88,19.88,0,0,1-6.89-5.32,22.84,22.84,0,0,1-4.16-7.7,30.36,30.36,0,0,1,0-18.1Zm5.64,15.91a18.51,18.51,0,0,0,2.84,6.09,14.38,14.38,0,0,0,5,4.35,16.69,16.69,0,0,0,14.43,0,14.38,14.38,0,0,0,5-4.35,18.51,18.51,0,0,0,2.84-6.09,26.59,26.59,0,0,0,0-13.72,18.51,18.51,0,0,0-2.84-6.09,14.59,14.59,0,0,0-5-4.35,16.69,16.69,0,0,0-14.43,0,14.59,14.59,0,0,0-5,4.35,18.51,18.51,0,0,0-2.84,6.09,26.59,26.59,0,0,0,0,13.72Z" transform="translate(-9.57 -307.21)"/><path class="cls-2" d="M598.16,470q6.57,0,10.27,3.22a11.1,11.1,0,0,1,3.71,8.83,14,14,0,0,1-1.9,7.34,9.77,9.77,0,0,1-6.09,4.32v.13a8.26,8.26,0,0,1,3.25,1.29,7.08,7.08,0,0,1,2,2.16,9.92,9.92,0,0,1,1.1,2.8,31.32,31.32,0,0,1,.54,3.22c.09,1.12.15,2.26.19,3.41a31.69,31.69,0,0,0,.33,3.42,20.93,20.93,0,0,0,.74,3.19,7.68,7.68,0,0,0,1.45,2.67h-6.83a3.8,3.8,0,0,1-.87-1.93,19.54,19.54,0,0,1-.29-2.74c0-1-.09-2.09-.13-3.25a21.57,21.57,0,0,0-.39-3.42c-.17-1.11-.38-2.18-.64-3.19a7.56,7.56,0,0,0-1.23-2.64,5.9,5.9,0,0,0-2.19-1.8,8.12,8.12,0,0,0-3.61-.68H582.63V516h-6.12V470Zm1.28,20.88a9,9,0,0,0,3.39-1.26,7,7,0,0,0,2.32-2.51A8.48,8.48,0,0,0,606,483a8.27,8.27,0,0,0-1.94-5.67q-1.94-2.19-6.25-2.19h-15.2v16h12.76A25.08,25.08,0,0,0,599.44,490.89Z" transform="translate(-9.57 -307.21)"/><path class="cls-2" d="M630.76,470l14.5,38.66L659.82,470h8.37v46H662.4V477.74h-.13L647.9,516h-5.22l-14.37-38.27h-.13V516h-5.8V470Z" transform="translate(-9.57 -307.21)"/><polygon class="cls-3" points="185.03 208.82 83.95 193.78 52.82 228.05 53.17 188.88 0 179.09 0 40.92 185.38 31.83 185.03 208.82"/><polygon class="cls-2" points="77.3 0 87.09 99.69 142.71 34.28 198.67 99.69 184.33 100.04 184.68 165.44 215.81 159.15 241.69 195.53 242.74 153.2 267.93 146.91 277.02 28.33 77.3 0"/><polygon class="cls-4" points="198.67 99.69 142.71 34.28 87.09 99.69 86.74 100.04 87.09 100.04 101.78 100.04 101.78 181.88 101.78 182.58 184.68 165.79 184.68 165.44 184.33 100.04 198.67 99.69"/><polygon class="cls-5" points="81.15 37.08 142.71 34.28 86.74 99.69 81.15 37.08"/></svg>');
})();

/* Brivity utility script @6766 */
(function(){
  $("a.pb-vendor").attr("href", "https://brivity.com/")
})();

/* Brivity utility script @6842 */
(function(){
    $(document).ready(function () {
        function changePlaceholder() {
            if ($(window).width() <= 556) {
                $("#home_value_my_portal_search_address").attr("placeholder", "Address");
            }
            else if ($(window).width() > 556) {
                $("#home_value_my_portal_search_address").attr("placeholder", "Enter Property Address");
            }
        }
        $(window).resize(changePlaceholder).trigger('resize');
    });
})();

/* Brivity utility script @7333 */
(function(){
$(document).ready(function () {
    $('.area-slider .center').slick({
        arrows: true,
        slidesToShow: 2,
        prevArrow: $('.prev'),
        nextArrow: $('.next'),
      	responsive: [
            {
                breakpoint: 960,
                settings: {
                    arrows: true,
                    slidesToShow: 1
                }
            }
        ]
    });
});
})();

/* ODR script @12510 */
(function(){
(function(){var t='Free estimate plus a local agent\u2019s opinion. No obligation.';function fix(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){if(/Join over 300,000 homeowners/.test(n.textContent)){n.textContent=t;}}}fix();new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});})();
})();

/* ODR script @12884 */
(function(){
/* Accessibility: give icon/image-only links a readable label */
(function(){
  function labelLinks(){
    document.querySelectorAll('a[href]').forEach(function(a){
      if (a.getAttribute('aria-label') || a.textContent.trim()) return;
      var label = '';
      if (a.classList.contains('anchor-scroll')) label = 'Scroll down';
      else if (a.classList.contains('topBarProfile')) label = 'My account';
      else if (a.classList.contains('pb-vendor')) label = 'Powered by Brivity';
      else if (a.classList.contains('image-link')) {
        var x = a.parentElement, t = null;
        for (var i = 0; i < 5 && x && !t; i++) { t = x.querySelector('h1,h2,h3,h4'); x = x.parentElement; }
        label = t ? t.textContent.trim() : 'Read blog post';
      }
      if (label) a.setAttribute('aria-label', label);
    });
  }
  if (document.readyState !== 'loading') labelLinks(); else document.addEventListener('DOMContentLoaded', labelLinks);
  window.addEventListener('load', labelLinks);
})();
})();

/* ODR script @13902 */
(function(){
/* odr-fill: replace template leftovers (business name in consent text, placeholder phone, foreign/blank social links) */
(function(){
  var NAME='One Dream Realty Group | eXp Realty';
  var MAP=[
    [/facebook\.com\/thegarymercerteam|^https?:\/\/(www\.)?facebook\.com\/?$/i,'https://www.facebook.com/onedreamrealty'],
    [/instagram\.com\/thegarymercerteam|^https?:\/\/(www\.)?instagram\.com\/?$/i,'https://www.instagram.com/one_dream_realty_group/'],
    [/youtube\.com\/channel\/UCWnQa_cJHFx72yPRWu_8C5w|^https?:\/\/(www\.)?youtube\.com\/?$/i,'https://www.youtube.com/@DustinOlverson'],
    [/^https?:\/\/(www\.)?linkedin\.com\/?$/i,'https://www.linkedin.com/in/dustin-olverson'],
    [/^tel:\+?1?4155555555$/,'tel:+18047201286']
  ];
  function fix(){
    document.querySelectorAll('.agent_name_dynamic').forEach(function(el){ if(!el.textContent.trim()) el.textContent=NAME; });
    document.querySelectorAll('.get_this_year').forEach(function(el){ el.textContent=String(new Date().getFullYear()); });
    document.querySelectorAll('a[href]').forEach(function(a){
      var h=a.getAttribute('href');
      for(var i=0;i<MAP.length;i++){ if(MAP[i][0].test(h)){ a.setAttribute('href',MAP[i][1]); break; } }
      if(/415-?555-?5555|\(415\) 555-5555/.test(a.textContent)) a.textContent='(804) 720-1286';
    });
  }
  if(document.readyState!=='loading') fix(); else document.addEventListener('DOMContentLoaded',fix);
  window.addEventListener('load',function(){ fix(); setTimeout(fix,1500); setTimeout(fix,4000); });
  document.addEventListener('click',function(){ setTimeout(fix,300); },true);
})();
})();

/* ODR script @15526 */
(function(){
/* odr-pagefix: titles and indexing for Brivity system pages that can't be edited in the page editor */
(function(){
  var p=location.pathname.replace(/\/$/,'');
  if(p==='/faq'){ document.title='Richmond VA Real Estate FAQ: Buying & Selling | One Dream Realty'; }
  if(p==='/system_page_template'){ var m=document.createElement('meta'); m.name='robots'; m.content='noindex, follow'; document.head.appendChild(m); }
})();
})();

/* ODR script @16321 */
(function(){
(function(){
  var root=document.documentElement, shown=false;
  root.classList.add('odr-chat-wait');
  function show(){ if(shown) return; shown=true; root.classList.remove('odr-chat-wait'); }
  setTimeout(show,20000);
  window.addEventListener('scroll',function(){ if(root.scrollTop > (root.scrollHeight-root.clientHeight)*0.5) show(); },{passive:true});
  function fixFooter(){
    var ps=document.querySelectorAll('.ftr-anchor p');
    for(var i=0;i<ps.length;i++){
      if(/independently owned and operated/i.test(ps[i].textContent)){
        var d=document.createElement('div'); d.className='odr-compliance';
        d.innerHTML='<svg viewBox="0 0 32 32" role="img" aria-label="Equal Housing Opportunity" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 15 16 4l13 11"/><path d="M7 12v16h18V12"/><path d="M11 17h10M11 22h10"/></svg><span>Equal Housing Opportunity. One Dream Realty Group is a team brokered by eXp Realty, LLC. Dustin Olverson is a REALTOR&reg; licensed in Virginia.</span>';
        ps[i].parentNode.replaceChild(d,ps[i]);
      }
    }
  }
  if(document.readyState!=='loading') fixFooter(); else document.addEventListener('DOMContentLoaded',fixFooter);
})();
})();

/* ODR script @17811 */
(function(){
(function(){
  function run(){
    var t=document.querySelector('section.testimonials-1R');
    if(t && !document.querySelector('.odr-reviews-cta')){
      var p=document.createElement('p'); p.className='odr-reviews-cta';
      p.innerHTML='&#9733;&#9733;&#9733;&#9733;&#9733; Rated 5.0 from 46 team reviews on Zillow. <a href="/reviews">Read what our clients say</a>';
      t.parentNode.insertBefore(p,t.nextSibling);
    }
    var cities=document.querySelectorAll('.agent_city_dynamic');
    for(var c=0;c<cities.length;c++){ if(/^\s*Richmond\s*$/.test(cities[c].textContent)) cities[c].textContent='North Chesterfield'; }
    var imgs=document.querySelectorAll('img:not([alt])');
    for(var i=0;i<imgs.length;i++){
      var src=imgs[i].getAttribute('src')||'';
      if(/spinner/i.test(src)) imgs[i].setAttribute('alt','Loading');
      else if(/images3\.jpe?g/i.test(src)) imgs[i].setAttribute('alt','Richmond, VA home - One Dream Realty Group');
    }
  }
  if(document.readyState!=='loading') run(); else document.addEventListener('DOMContentLoaded',run);
})();
})();

/* ODR script @18962 */
(function(){
(function(){
  function run(){
    var p=location.pathname.replace(/\/$/,'');
    var map={'/area':'Richmond Area Neighborhood Guides','/privacy_policy':'Privacy Policy'};
    if(map[p] && !document.querySelector('h1')){
      var h=document.createElement('h1'); h.className='odr-auto-h1'; h.textContent=map[p];
      h.style.cssText='max-width:1140px;margin:40px auto 10px;padding:0 15px;font-size:36px;font-weight:800;color:#0f2544';
      var host=document.querySelector('#page, main, .page')||document.body; host.insertBefore(h, host.firstChild);
    }
    var old='including Richmond, Chesterfield, Midlothian, Henrico, Glen Allen, Powhatan, Petersburg, and Chester.';
    var neu='including Richmond, Chesterfield, Midlothian, Mechanicsville, Henrico, Glen Allen, Powhatan, Petersburg, and Chester.';
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
    while(n=w.nextNode()){ if(n.textContent.indexOf(old)>=0) n.textContent=n.textContent.replace(old,neu); }
  }
  if(document.readyState!=='loading') run(); else document.addEventListener('DOMContentLoaded',run);
})();
})();

/* ODR script @26199 */
(function(){
(function(){function findBio(){var s=document.querySelectorAll("section.premium-content.lighter");for(var i=0;i<s.length;i++){if(s[i].querySelector('a.btn[href="/join-our-team"]')&&/Dustin Olverson/.test(s[i].textContent))return s[i]}return null}
function upgrade(){var sec=findBio();if(!sec||sec.getAttribute("data-odr-bio-cta")==="1")return;var edit=sec.querySelector(".editContent");if(!edit)return;var telP=null,folP=null,ps=edit.querySelectorAll("p");for(var i=0;i<ps.length;i++){if(!telP&&ps[i].querySelector('a[href^="tel:"]'))telP=ps[i];if(!folP&&/Follow along/i.test(ps[i].textContent))folP=ps[i]}
var btnP=null,c=sec.querySelectorAll("p");for(var j=0;j<c.length;j++){if(c[j].querySelector("a.btn.btn-primary")){btnP=c[j];break}}if(!telP||!folP||!btnP)return;
var card=document.createElement("div");card.className="odr-bio-contact";telP.parentNode.insertBefore(card,telP);var k=document.createElement("span");k.className="odr-bio-kicker";k.textContent="Direct line";card.appendChild(k);card.appendChild(telP);
var social=document.createElement("div");social.className="odr-bio-social";var f=document.createElement("span");f.className="odr-bio-follow";f.textContent="Follow along";var pills=document.createElement("div");pills.className="odr-bio-pills";
var icons={youtube:'<svg class="odr-bio-ico" viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false"><path fill="#FF0000" d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.54 3.6 12 3.6 12 3.6s-7.54 0-9.38.46A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14C4.46 20.4 12 20.4 12 20.4s7.54 0 9.38-.46a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8z"/><path fill="#fff" d="M9.6 15.6 15.82 12 9.6 8.4z"/></svg>',facebook:'<svg class="odr-bio-ico" viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false"><path fill="#1877F2" d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.89v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.09 24 18.1 24 12.07z"/></svg>',instagram:'<svg class="odr-bio-ico" viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false"><defs><linearGradient id="odr-ig-grad" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#F58529"/><stop offset=".45" stop-color="#DD2A7B"/><stop offset=".7" stop-color="#E4405F"/><stop offset="1" stop-color="#8134AF"/></linearGradient></defs><rect x="1.6" y="1.6" width="20.8" height="20.8" rx="5.6" fill="url(#odr-ig-grad)"/><circle cx="12" cy="12" r="4.15" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="17.35" cy="6.7" r="1.2" fill="#fff"/></svg>',linkedin:'<svg class="odr-bio-ico" viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false"><path fill="#0A66C2" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>'};
function brandOf(a){var h=(a.getAttribute("href")||"").toLowerCase();if(h.indexOf("youtube.com")!==-1)return"youtube";if(h.indexOf("facebook.com")!==-1)return"facebook";if(h.indexOf("instagram.com")!==-1)return"instagram";if(h.indexOf("linkedin.com")!==-1)return"linkedin";return""}
var links=folP.querySelectorAll("a");for(var n=0;n<links.length;n++){var link=links[n];var b=brandOf(link);if(b&&!link.querySelector("svg.odr-bio-ico"))link.insertAdjacentHTML("afterbegin",icons[b]);pills.appendChild(link)}
social.appendChild(f);social.appendChild(pills);card.appendChild(social);if(folP.parentNode)folP.parentNode.removeChild(folP);btnP.classList.add("odr-bio-actions");sec.setAttribute("data-odr-bio-cta","1")}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",upgrade);else upgrade();window.addEventListener("load",upgrade)})();
})();
