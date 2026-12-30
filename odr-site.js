/* One Dream Realty site assets. Original Brivity end-body utility scripts first (moved here to fit the 8 KB Brivity limit), then all ODR scripts, in original order. */

/* Intranet login URL. Leave empty until the agent intranet is published.
   While this is empty, TEAM LOGIN stays hidden. */
var ODR_TEAM_ACCESS_URL = "";
var ODR_BRIVITY_CRM_LOGIN_URL = "https://www.brivity.com/users/sign_in";
var ODR_EXP_REALTY_LOGIN_URL = "https://my.exprealty.com/";
var ODR_SKYSLOPE_LOGIN_URL = "https://app.skyslope.com";
var ODR_EXP_RICHMOND_URL = "https://www.exprichmond.com";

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

/* === Apple-style One Dream Realty polish === */
(function () {
  if (window.__odrApplePolish) return;
  window.__odrApplePolish = true;

  /* Paste uploaded Brivity media-library URLs as the values.
     Leave a value blank to keep the photo currently on the page.
     Keys match the normalized filenames and the current live image URLs. */
  var ODR_HEADSHOT_MAP = {
    "dustin-olverson": "https://dustinolverson.github.io/odr-site-assets/team-normalized/dustin-olverson.jpg",
    "margarita-olverson": "https://dustinolverson.github.io/odr-site-assets/team-normalized/margarita-olverson.jpg",
    "lydia-harrell": "https://dustinolverson.github.io/odr-site-assets/team-normalized/lydia-harrell.jpg",
    "venus-bolton": "https://dustinolverson.github.io/odr-site-assets/team-normalized/venus-bolton-v2.jpg",
    "sarah-ellis-huffman": "https://dustinolverson.github.io/odr-site-assets/team-normalized/sarah-ellis-huffman.jpg",
    "kimberley-rosado": "https://dustinolverson.github.io/odr-site-assets/team-normalized/kimberley-rosado.jpg",
    "anthony-taylor": "https://dustinolverson.github.io/odr-site-assets/team-normalized/anthony-taylor.jpg",
    "becky-kim": "https://dustinolverson.github.io/odr-site-assets/team-normalized/becky-kim.jpg",
    "candice-duncan": "https://dustinolverson.github.io/odr-site-assets/team-normalized/candice-duncan.jpg",
    "dashawn-herring": "https://dustinolverson.github.io/odr-site-assets/team-normalized/dashawn-herring.jpg",
    "denise-wardlaw": "https://dustinolverson.github.io/odr-site-assets/team-normalized/denise-wardlaw.jpg",
    "ellie-quinonez": "https://dustinolverson.github.io/odr-site-assets/team-normalized/ellie-quinonez.jpg",
    "joy-brewer": "https://dustinolverson.github.io/odr-site-assets/team-normalized/joy-brewer.jpg",
    "mario-ta": "https://dustinolverson.github.io/odr-site-assets/team-normalized/mario-ta.jpg",
    "shacorey-dancy": "https://dustinolverson.github.io/odr-site-assets/team-normalized/shacorey-dancy.jpg",
    "tomeka-richardson": "https://dustinolverson.github.io/odr-site-assets/team-normalized/tomeka-richardson.jpg",
    "vanessa-terry": "https://dustinolverson.github.io/odr-site-assets/team-normalized/vanessa-terry.jpg",
    "https://cdn.brivity.com/images/people/49341857/cd6739b44f547e39d18f0b1ee9fca8be7bcfd432-original.jpg": "https://dustinolverson.github.io/odr-site-assets/team-normalized/dustin-olverson.jpg",
    "https://cdn.brivity.com/images/people/72201813/6ebd9845b950b2bf4be4432e67f04078f06f8eea-original.jpg": "https://dustinolverson.github.io/odr-site-assets/team-normalized/margarita-olverson.jpg",
    "https://images.brivityidx.com/assets/images/uploads/104948/lydia-harrell-director-of-operations.jpg": "https://dustinolverson.github.io/odr-site-assets/team-normalized/lydia-harrell.jpg",
    "https://cdn.brivity.com/images/people/52463473/1e7f3ba2f23f572b154d02dd046346e985cd3408-original.jpg": "https://dustinolverson.github.io/odr-site-assets/team-normalized/venus-bolton-v2.jpg",
    "https://cdn.brivity.com/images/people/96651973/7b8eb8a192b693bc6effae40dbfb48c13fa298bf-original.jpg": "https://dustinolverson.github.io/odr-site-assets/team-normalized/sarah-ellis-huffman.jpg",
    "https://cdn.brivity.com/images/people/89523268/f314db48ff7587b9450f5beabb21cf5fe068dea5-original.PNG": "https://dustinolverson.github.io/odr-site-assets/team-normalized/kimberley-rosado.jpg",
    "https://cdn.brivity.com/images/people/60171807/81dbbe0ab2764c5d2cb053cd73eab42963c8a272-original.jpeg": "https://dustinolverson.github.io/odr-site-assets/team-normalized/anthony-taylor.jpg",
    "https://images.brivityidx.com/assets/images/uploads/104948/becky-kim-headshot.jpg": "https://dustinolverson.github.io/odr-site-assets/team-normalized/becky-kim.jpg",
    "https://cdn.brivity.com/images/people/93303230/ee42722ef9d0f6eef880009b16deceb4f31aa0f8-original.jpg": "https://dustinolverson.github.io/odr-site-assets/team-normalized/candice-duncan.jpg",
    "https://cdn.brivity.com/images/people/95183548/9291903d0369ebba8defaca06ed24a459f4779fb-original.jpg": "https://dustinolverson.github.io/odr-site-assets/team-normalized/dashawn-herring.jpg",
    "https://cdn.brivity.com/images/people/81943754/2f2ce4b29b4a6e543d87213116a44f41b336c235-original.jpg": "https://dustinolverson.github.io/odr-site-assets/team-normalized/denise-wardlaw.jpg",
    "https://cdn.brivity.com/images/people/85476777/fb68e42ca3d4fe971702717f1152bd441d1b74e7-original.jpg": "https://dustinolverson.github.io/odr-site-assets/team-normalized/ellie-quinonez.jpg",
    "https://cdn.brivity.com/images/people/71739321/e146c8a9eaa0221cc9ef9bdd3d55d7b50b6f66af-original.jpg": "https://dustinolverson.github.io/odr-site-assets/team-normalized/joy-brewer.jpg",
    "https://cdn.brivity.com/images/people/71891769/ddb3540c14a79f0c714a89ecec57a1d586e8e051-original.jpeg": "https://dustinolverson.github.io/odr-site-assets/team-normalized/mario-ta.jpg",
    "https://cdn.brivity.com/images/people/95183591/6ce17af48b566aee5ccff6c28b70bebf9c728cf2-original.jpg": "https://dustinolverson.github.io/odr-site-assets/team-normalized/shacorey-dancy.jpg",
    "https://cdn.brivity.com/images/people/95612175/e0680fe3da66a2060098db98d036fd61eb35a899-original.png": "https://dustinolverson.github.io/odr-site-assets/team-normalized/tomeka-richardson.jpg",
    "https://cdn.brivity.com/images/people/94966770/3d288b7170f74be9ff60c3765cd4eb770b63ab70-original.jpg": "https://dustinolverson.github.io/odr-site-assets/team-normalized/vanessa-terry.jpg"
  };

  var NAME_TO_SLUG = {
    "dustin olverson": "dustin-olverson",
    "margarita olverson": "margarita-olverson",
    "lydia harrell": "lydia-harrell",
    "venus bolton": "venus-bolton",
    "sarah ellis-huffman": "sarah-ellis-huffman",
    "kimberley rosado": "kimberley-rosado",
    "anthony taylor": "anthony-taylor",
    "becky kim": "becky-kim",
    "candice duncan": "candice-duncan",
    "dashawn herring": "dashawn-herring",
    "da'shawn herring": "dashawn-herring",
    "denise wardlaw": "denise-wardlaw",
    "ellie quinonez": "ellie-quinonez",
    "joy brewer": "joy-brewer",
    "mario ta": "mario-ta",
    "shacorey dancy": "shacorey-dancy",
    "tomeka richardson": "tomeka-richardson",
    "vanessa terry": "vanessa-terry"
  };

  var ZOOM = "https://scheduler.zoom.us/investment-coaching-dustin/-meet-with-dustin-";

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  function isHome() {
    var p = (location.pathname || "/").replace(/\/+$/, "") || "/";
    return p === "/" || p === "/index";
  }

  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    if (html != null) n.innerHTML = html;
    return n;
  }

  function toast(msg) {
    var t = document.getElementById("odr-toast");
    if (!t) {
      t = el("div", { id: "odr-toast", role: "status", "aria-live": "polite" });
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(toast._tm);
    toast._tm = setTimeout(function () { t.classList.remove("is-on"); }, 1800);
  }

  function sharePage() {
    var data = { title: document.title || "One Dream Realty Group", url: window.location.href };
    if (navigator.share && /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)) {
      navigator.share(data).catch(function () { copyLink(); });
      return;
    }
    copyLink();
  }

  function copyLink() {
    var url = window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { toast("Link copied"); }).catch(function () { fallbackCopy(url); });
    } else fallbackCopy(url);
  }

  function fallbackCopy(url) {
    var ta = document.createElement("textarea");
    ta.value = url;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); toast("Link copied"); }
    catch (e) { toast(url); }
    document.body.removeChild(ta);
  }

  function dropdown(title, bodyHtml) {
    var wrap = el("div", { class: "odr-drop" });
    var btn = el("button", { type: "button", "aria-expanded": "false" });
    btn.innerHTML = "<span>" + title + "</span><span class=\"odr-chev\" aria-hidden=\"true\">▾</span>";
    var panel = el("div", { class: "odr-drop-panel" });
    var inner = el("div");
    inner.innerHTML = bodyHtml;
    panel.appendChild(inner);
    wrap.appendChild(btn);
    wrap.appendChild(panel);
    btn.addEventListener("click", function () {
      var open = wrap.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    return wrap;
  }

  var GUIDE = [
    ["Search Live MLS Homes", "Open Listings and search by city, price, or address. Results update from the live MLS. <a href=\"/search\">Search homes →</a>"],
    ["VA vs. Conventional Payment Estimator", "On the homepage, use the payment estimator to compare a 0%-down VA loan with a conventional loan. It is a quick estimate only. Your lender confirms rates, taxes, and insurance. <a href=\"/#odr-est\">Open the estimator →</a>"],
    ["Instant Home Value", "Enter your address on the Home Value page for a starting estimate, then book a call for a pricing review based on recent nearby sales. <a href=\"/home_value\">Get a home value →</a>"],
    ["Private Cash Offer", "If you want a simpler sale, request a private cash offer and we will walk you through the options. <a href=\"/cash-offer\">Request a cash offer →</a>"],
    ["Book a 30-Min Call with Dustin", "Pick a time with Dustin. Calls are offered Thursdays and Fridays, 9–11am. <a href=\"" + ZOOM + "\" target=\"_blank\" rel=\"noopener noreferrer\">Book a 30-minute call →</a>"]
  ];

  var ANSWERS = [
    ["VA 0%-down and funding fee exemptions", "Eligible VA buyers can often purchase with 0% down and no monthly PMI. The VA funding fee is often financed into the loan. Many veterans with a service-connected disability are exempt from the funding fee. A lender confirms eligibility. <a href=\"/va-loan-homes-richmond\">VA loan guide →</a>"],
    ["Assumable VA loans", "Some VA loans can be assumed by a qualified buyer, which can matter when the existing rate is lower than today's rates. Assumption has lender and VA requirements, and it is not available on every loan. Ask us to check a specific listing."],
    ["Private as-is cash offers, no clean-out", "A private cash offer can be a fit if you want to sell as-is and skip repairs or a clean-out. We will explain the offer beside a traditional listing so you can compare. <a href=\"/cash-offer\">Cash offer page →</a>"],
    ["Closing and title protection with Regal Title", "Regal Title &amp; Escrow is a veteran-owned title and settlement company. They handle closing, title search, and settlement so the transfer is documented and protected. <a href=\"https://regaltitleco.com\" target=\"_blank\" rel=\"noopener noreferrer\">regaltitleco.com →</a>"],
    ["Virginia buyer representation agreements", "In Virginia, a written buyer agreement explains how your agent represents you and how compensation works before you tour homes. We walk through it in plain language before you sign. This is not legal advice."],
    ["Pre-listing timeline", "Most sellers do best with a short plan: pricing review, prep and photos, launch, showings, then offers and closing. Timing depends on the home and the market. <a href=\"/selling\">Selling with us →</a>"]
  ];

  function fillDrawer(kind) {
    var drawer = document.getElementById("odr-drawer");
    var title = document.getElementById("odr-drawer-title");
    var body = document.getElementById("odr-drawer-body");
    body.innerHTML = "";
    var items = kind === "answers" ? ANSWERS : GUIDE;
    title.textContent = kind === "answers" ? "Questions You Didn't Know to Ask" : "How to Use This Site";
    items.forEach(function (pair) { body.appendChild(dropdown(pair[0], "<p>" + pair[1] + "</p>")); });
  }

  function openDrawer(kind) {
    fillDrawer(kind);
    document.getElementById("odr-drawer").classList.add("is-open");
    document.getElementById("odr-drawer-backdrop").classList.add("is-open");
    document.getElementById("odr-drawer").setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    var d = document.getElementById("odr-drawer");
    var b = document.getElementById("odr-drawer-backdrop");
    if (d) { d.classList.remove("is-open"); d.setAttribute("aria-hidden", "true"); }
    if (b) b.classList.remove("is-open");
  }

  function buildChrome() {
    if (!document.getElementById("odr-progress")) {
      document.body.appendChild(el("div", { id: "odr-progress", "aria-hidden": "true" }));
    }
    if (!document.getElementById("odr-dock")) {
      var dock = el("div", { id: "odr-dock", role: "navigation", "aria-label": "Site tools" });
      var b1 = el("button", { type: "button" }, "Site Guide");
      var b2 = el("button", { type: "button" }, "Smart Answers");
      var b3 = el("button", { type: "button", class: "odr-dock-share" }, "Share");
      b1.addEventListener("click", function () { openDrawer("guide"); });
      b2.addEventListener("click", function () { openDrawer("answers"); });
      b3.addEventListener("click", sharePage);
      dock.appendChild(b1); dock.appendChild(b2); dock.appendChild(b3);
      document.body.appendChild(dock);
    }
    if (!document.getElementById("odr-drawer")) {
      var back = el("div", { id: "odr-drawer-backdrop" });
      back.addEventListener("click", closeDrawer);
      var drawer = el("aside", { id: "odr-drawer", role: "dialog", "aria-modal": "true", "aria-hidden": "true", "aria-labelledby": "odr-drawer-title" });
      drawer.innerHTML = "<header><h2 id=\"odr-drawer-title\">How to Use This Site</h2><button type=\"button\" class=\"odr-drawer-close\" aria-label=\"Close\">×</button></header><div id=\"odr-drawer-body\"></div>";
      drawer.querySelector(".odr-drawer-close").addEventListener("click", closeDrawer);
      document.body.appendChild(back);
      document.body.appendChild(drawer);
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDrawer(); });
    }
    var onScroll = function () {
      var bar = document.getElementById("odr-progress");
      if (!bar) return;
      var doc = document.documentElement;
      var max = (doc.scrollHeight - doc.clientHeight) || 1;
      var pct = Math.max(0, Math.min(1, (window.scrollY || doc.scrollTop) / max));
      bar.style.width = (pct * 100).toFixed(2) + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function accordionFaq() {
    var faq = document.getElementById("odr-faq");
    if (!faq || faq.getAttribute("data-odr-acc") === "1") return;
    faq.setAttribute("data-odr-acc", "1");
    var items = faq.querySelectorAll(".odr-faq-item");
    items.forEach(function (item, idx) {
      var h = item.querySelector("h3");
      var p = item.querySelector("p");
      if (!h || !p) return;
      var btn = el("button", { type: "button", class: "odr-acc-btn", "aria-expanded": "false" });
      var label = el("span");
      label.textContent = h.textContent;
      var icon = el("span", { class: "odr-acc-icon", "aria-hidden": "true" }, "+");
      btn.appendChild(label);
      btn.appendChild(icon);
      h.textContent = "";
      h.appendChild(btn);
      var panel = el("div", { class: "odr-acc-panel", id: "odr-faq-panel-" + idx });
      var inner = el("div");
      p.parentNode.insertBefore(panel, p);
      inner.appendChild(p);
      panel.appendChild(inner);
      btn.setAttribute("aria-controls", panel.id);
      btn.addEventListener("click", function () {
        var open = item.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
  }

  function addReadMore(anchor, nodes, leadText) {
    if (!nodes.length || anchor.getAttribute("data-odr-more") === "1") return;
    anchor.setAttribute("data-odr-more", "1");
    var lead = el("p", { class: "odr-more-lead" });
    lead.textContent = leadText;
    var body = el("div", { class: "odr-more-body" });
    var inner = el("div");
    nodes[0].parentNode.insertBefore(lead, nodes[0]);
    lead.parentNode.insertBefore(body, nodes[0]);
    nodes.forEach(function (n) { inner.appendChild(n); });
    body.appendChild(inner);
    var btn = el("button", { type: "button", class: "odr-more-toggle", "aria-expanded": "false" }, "Read more ▾");
    body.parentNode.insertBefore(btn, body.nextSibling);
    btn.addEventListener("click", function () {
      var open = body.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Show less ▴" : "Read more ▾";
    });
  }

  function collapseBio() {
    var creds = document.getElementById("odr-creds");
    if (!creds || !creds.parentNode) return;
    var nodes = [];
    var n = creds.nextElementSibling;
    while (n) {
      if (n.id === "odr-va") break;
      if (n.tagName === "P") nodes.push(n);
      n = n.nextElementSibling;
    }
    if (nodes.length < 1) return;
    addReadMore(creds, nodes, "Dustin Olverson is the Branch Owner and Team Leader of eXp Realty-Richmond and the founder of One Dream Realty Group, a veteran-led team serving Richmond, Chesterfield, and nearby areas.");
  }

  function collapseCards() {
    var cards = document.querySelectorAll("#odr-paths a.odr-card");
    cards.forEach(function (card) {
      var p = card.querySelector("p");
      if (!p || card.getAttribute("data-odr-more") === "1") return;
      var full = (p.textContent || "").trim();
      if (full.length < 90) return;
      card.setAttribute("data-odr-more", "1");
      var short = full.split(". ")[0];
      if (short.length > 92) short = short.slice(0, 88).replace(/\s+\S*$/, "") + "…";
      else if (short.charAt(short.length - 1) !== ".") short += ".";
      var lead = el("p", { class: "odr-more-lead" });
      lead.textContent = short;
      p.parentNode.insertBefore(lead, p);
      var body = el("div", { class: "odr-more-body" });
      var inner = el("div");
      inner.appendChild(p);
      body.appendChild(inner);
      lead.parentNode.insertBefore(body, lead.nextSibling);
      var btn = el("button", { type: "button", class: "odr-more-toggle", "aria-expanded": "false" }, "Read more ▾");
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        var open = body.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        btn.textContent = open ? "Show less ▴" : "Read more ▾";
      });
      body.parentNode.insertBefore(btn, body.nextSibling);
    });
  }

  function firstSentence(text) {
    var src = String(text || "").trim();
    var masked = src.replace(/\b(?:U\.S\.A|U\.S|Mr|Mrs|Ms|Dr|St|VA)\./gi, function (abbr) {
      return abbr.replace(/\./g, "\u0001");
    });
    var idx = masked.search(/\.\s/);
    if (idx < 0) return src;
    var short = src.slice(0, idx + 1);
    if (short.charAt(short.length - 1) !== ".") short += ".";
    return short;
  }

  function collapseLeaderBios() {
    document.querySelectorAll("#ab-leaders .odrab-leader").forEach(function (card) {
      var ps = Array.prototype.filter.call(card.querySelectorAll("p"), function (p) {
        return !p.classList.contains("odrab-role") && (p.textContent || "").trim().length > 140;
      });
      if (!ps.length || card.getAttribute("data-odr-more") === "1") return;
      var full = (ps[0].textContent || "").trim();
      addReadMore(card, ps, firstSentence(full));
    });
  }

  function footerEl() {
    return document.getElementById("footer-9n") || document.querySelector("footer");
  }

  function isBeforeFooter(node) {
    var footer = footerEl();
    if (!node) return false;
    if (!footer) return true;
    if (node === footer) return false;
    return !!(node.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING);
  }

  function placeSiteGuide(sec) {
    var faq = document.getElementById("odr-faq");
    var sponsors = document.getElementById("odr-sponsors");
    var footer = footerEl();
    var anchor = null;
    if (faq && faq.parentNode && isBeforeFooter(faq)) anchor = faq;
    else if (sponsors && sponsors.parentNode && isBeforeFooter(sponsors)) anchor = sponsors;
    else if (footer && footer.parentNode) anchor = footer;
    if (anchor && anchor.parentNode) {
      if (sec.parentNode !== anchor.parentNode || sec.nextSibling !== anchor) {
        anchor.parentNode.insertBefore(sec, anchor);
      }
      return;
    }
    if (!sec.parentNode) document.body.appendChild(sec);
  }

  function injectGuide() {
    if (!isHome()) return;
    var existing = document.getElementById("odr-site-guide");
    if (existing) {
      placeSiteGuide(existing);
      return;
    }
    var sec = el("section", { id: "odr-site-guide" });
    var shell = el("div", { class: "odr-guide-shell" });
    var head = el("button", { type: "button", class: "odr-guide-head", "aria-expanded": "false" });
    head.innerHTML = "<span>How to Use This Site &amp; Answers You Didn't Know to Ask</span><span class=\"odr-chev\" aria-hidden=\"true\">▾</span>";
    var panel = el("div", { class: "odr-guide-panel" });
    var inner = el("div");
    inner.appendChild(el("h3", null, "How to Use This Site"));
    GUIDE.forEach(function (pair) { inner.appendChild(dropdown(pair[0], "<p>" + pair[1] + "</p>")); });
    inner.appendChild(el("h3", null, "Questions You Didn't Know to Ask"));
    ANSWERS.forEach(function (pair) { inner.appendChild(dropdown(pair[0], "<p>" + pair[1] + "</p>")); });
    var actions = el("div", { class: "odr-guide-actions" });
    var share = el("button", { type: "button", class: "odr-share-inline" }, "Share this page");
    share.addEventListener("click", sharePage);
    actions.appendChild(share);
    inner.appendChild(actions);
    panel.appendChild(inner);
    shell.appendChild(head);
    shell.appendChild(panel);
    sec.appendChild(shell);
    head.addEventListener("click", function () {
      var open = sec.classList.toggle("is-open");
      head.setAttribute("aria-expanded", open ? "true" : "false");
    });
    placeSiteGuide(sec);
  }

  function sponsorCard(href, name, role, logo, mono) {
    var a = el("a", { class: "odr-sp-card", href: href, target: "_blank", rel: "noopener noreferrer" });
    if (logo) {
      var img = el("img", { src: logo, alt: name });
      img.addEventListener("error", function () {
        var m = el("span", { class: "odr-mono", "aria-hidden": "true" }, mono);
        if (img.parentNode) img.parentNode.replaceChild(m, img);
      });
      a.appendChild(img);
    } else {
      a.appendChild(el("span", { class: "odr-mono", "aria-hidden": "true" }, mono));
    }
    a.appendChild(el("span", { class: "odr-sp-name" }, name));
    a.appendChild(el("span", { class: "odr-sp-role" }, role));
    a.appendChild(el("span", { class: "odr-sp-cta" }, "Visit site →"));
    return a;
  }

  function injectSponsors() {
    var footer = document.querySelector("footer");
    if (isHome() && !document.getElementById("odr-sponsors")) {
      var sec = el("section", { id: "odr-sponsors", "aria-label": "Proud Sponsors and Partners" });
      sec.innerHTML = "<div class=\"odr-sp-shell\"><h2>Proud Sponsors &amp; Partners</h2><p class=\"odr-sp-lead\">Veteran-owned partners behind a calmer closing.</p><div class=\"odr-sp-grid\"></div></div>";
      var grid = sec.querySelector(".odr-sp-grid");
      grid.appendChild(sponsorCard("https://regaltitleco.com", "Regal Title &amp; Escrow", "Veteran-Owned Title &amp; Settlement", "https://exprichmond.com/images/logos/regal-title.png", "RT"));
      grid.appendChild(sponsorCard("https://exprichmond.com", "eXp Realty – Richmond", "Richmond Branch &amp; Agent Network", "", "eXp"));
      if (footer && footer.parentNode) footer.parentNode.insertBefore(sec, footer);
      else document.body.appendChild(sec);
    }
    if (footer && !document.getElementById("odr-footer-partners")) {
      var row = el("div", { id: "odr-footer-partners" });
      row.innerHTML = "<span>Partners</span>" +
        "<a href=\"https://regaltitleco.com\" target=\"_blank\" rel=\"noopener noreferrer\">Regal Title &amp; Escrow</a>" +
        "<a href=\"https://exprichmond.com\" target=\"_blank\" rel=\"noopener noreferrer\">eXp Realty – Richmond</a>";
      footer.appendChild(row);
    }
  }

  function stripSrc(src) {
    return (src || "").split("?")[0];
  }

  function slugFromAlt(alt) {
    var name = (alt || "").split(",")[0].trim().toLowerCase().replace(/’/g, "'");
    return NAME_TO_SLUG[name] || "";
  }

  function mappedUrl(img) {
    var src = stripSrc(img.getAttribute("src"));
    var slug = slugFromAlt(img.getAttribute("alt"));
    var bySlug = slug && ODR_HEADSHOT_MAP[slug];
    var bySrc = ODR_HEADSHOT_MAP[src];
    return bySlug || bySrc || "";
  }

  function polishTeam() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var kill = [];
    while (walker.nextNode()) {
      if ((walker.currentNode.nodeValue || "").trim() === "div>") kill.push(walker.currentNode);
    }
    kill.forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); });

    var imgs = document.querySelectorAll("#ab-leaders img, #odr-agent-grid img");
    imgs.forEach(function (img) {
      var next = mappedUrl(img);
      if (next) img.setAttribute("src", next);
      img.style.aspectRatio = "4 / 5";
      img.style.objectFit = "cover";
      img.style.objectPosition = "center top";
      img.style.background = "#f3efe6";
    });
  }

  function reveal() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var nodes = document.querySelectorAll("#odr-paths, #odr-faq, #odr-site-guide, #odr-sponsors, #ab-leaders, #odr-agent-grid, #odr-home-guides");
    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    nodes.forEach(function (n) {
      n.classList.add("odr-reveal");
      io.observe(n);
    });
  }

  ready(function () {
    document.body.classList.add("odr-apple");
    buildChrome();
    accordionFaq();
    collapseBio();
    collapseCards();
    collapseLeaderBios();
    injectGuide();
    injectSponsors();
    polishTeam();
    reveal();
    /* FAQ is moved above #scroll-stop after load on the homepage. Re-run once if it arrives late. */
    setTimeout(function () {
      accordionFaq();
      injectSponsors();
      injectGuide();
      polishTeam();
    }, 800);
    window.addEventListener("load", function () {
      injectSponsors();
      injectGuide();
    });
  });
})();

/* Team Login: desktop nav dropdown, phone badge, and slide-out menu entry. */
(function () {
  var ICON_SRC = "https://dustinolverson.github.io/odr-site-assets/team-access/team-access-icon.png";

  function accessUrl() {
    return String(typeof ODR_TEAM_ACCESS_URL === "string" ? ODR_TEAM_ACCESS_URL : "").trim();
  }

  function teamLinks() {
    return [
      { label: "Team Member Access", href: accessUrl(), external: false },
      { label: "Brivity CRM Login", href: ODR_BRIVITY_CRM_LOGIN_URL, external: true },
      { label: "eXp Realty Login", href: ODR_EXP_REALTY_LOGIN_URL, external: true },
      { label: "SkySlope Login", href: ODR_SKYSLOPE_LOGIN_URL, external: true },
      { label: "eXp Richmond", href: ODR_EXP_RICHMOND_URL, external: true }
    ];
  }

  function dropItem(link) {
    var li = document.createElement("li");
    li.className = "sec-nav-drop-color";
    var a = document.createElement("a");
    a.className = "sec-nav-drop-link-color";
    a.href = link.href;
    a.textContent = link.label;
    if (link.external) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    li.appendChild(a);
    return li;
  }

  function injectDesktopNav() {
    if (document.getElementById("odr-team-login-nav")) return;
    var who = document.querySelector('#premium-navigation .navbar-right a[href="/realestateagent/search"]');
    var whoItem = who && who.parentNode;
    if (!whoItem || !whoItem.parentNode) return;
    var li = document.createElement("li");
    li.id = "odr-team-login-nav";
    li.className = "nav-item dropdown";
    var toggle = document.createElement("a");
    toggle.className = "dropdown-toggle sec-nav-link-color";
    toggle.setAttribute("data-toggle", "dropdown");
    toggle.setAttribute("data-hover", "dropdown");
    toggle.setAttribute("data-delay", "0");
    toggle.setAttribute("data-close-others", "false");
    toggle.setAttribute("href", "#");
    toggle.setAttribute("aria-haspopup", "true");
    toggle.setAttribute("aria-expanded", "false");
    toggle.appendChild(document.createTextNode("TEAM LOGIN"));
    var caret = document.createElement("i");
    caret.className = "fa fa-angle-down";
    toggle.appendChild(caret);
    var menu = document.createElement("ul");
    menu.className = "dropdown-menu";
    teamLinks().forEach(function (link) { menu.appendChild(dropItem(link)); });
    li.appendChild(toggle);
    li.appendChild(menu);
    whoItem.parentNode.insertBefore(li, whoItem.nextSibling);
    toggle.addEventListener("click", function (e) { e.preventDefault(); });
    toggle.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle.click();
      }
    });
  }

  function closePhoneMenu() {
    var pop = document.getElementById("odr-team-login-pop");
    var btn = document.getElementById("odr-team-login-mobile");
    if (pop) pop.hidden = true;
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  function injectPhoneBadge() {
    if (document.getElementById("odr-team-login-mobile")) return;
    var flex = document.querySelector("#slide-out .header-flex");
    var toggle = flex && flex.querySelector(".menu-toggle");
    if (!flex || !toggle) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "odr-team-login-mobile";
    btn.className = "odr-team-login-badge";
    btn.setAttribute("aria-label", "Team Login");
    btn.setAttribute("aria-haspopup", "true");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "odr-team-login-pop");
    var img = document.createElement("img");
    img.src = ICON_SRC;
    img.alt = "";
    img.width = 30;
    img.height = 30;
    btn.appendChild(img);
    var pop = document.createElement("div");
    pop.id = "odr-team-login-pop";
    pop.className = "odr-team-login-pop";
    pop.hidden = true;
    pop.setAttribute("role", "menu");
    teamLinks().forEach(function (link) {
      var a = document.createElement("a");
      a.href = link.href;
      a.textContent = link.label;
      a.setAttribute("role", "menuitem");
      if (link.external) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      pop.appendChild(a);
    });
    flex.insertBefore(btn, toggle);
    document.body.appendChild(pop);
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var open = pop.hidden;
      pop.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        var r = btn.getBoundingClientRect();
        pop.style.top = Math.round(r.bottom + 8) + "px";
        pop.style.right = Math.max(12, Math.round(window.innerWidth - r.right)) + "px";
      }
    });
  }

  function injectSlideMenu() {
    if (document.getElementById("odr-team-login-menu")) return;
    var menu = document.querySelector("#slide-out-nav .render-menu > ul");
    if (!menu) return;
    var li = document.createElement("li");
    li.className = "nav-item";
    var a = document.createElement("a");
    a.id = "odr-team-login-menu";
    a.className = "sec-nav-link-color";
    a.href = accessUrl();
    a.textContent = "TEAM LOGIN";
    li.appendChild(a);
    menu.appendChild(li);
  }

  function run() {
    if (!accessUrl()) return;
    injectDesktopNav();
    injectPhoneBadge();
    injectSlideMenu();
  }

  document.addEventListener("click", function (e) {
    var pop = document.getElementById("odr-team-login-pop");
    var btn = document.getElementById("odr-team-login-mobile");
    if (!pop || pop.hidden) return;
    if (pop.contains(e.target) || (btn && btn.contains(e.target))) return;
    closePhoneMenu();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closePhoneMenu();
  });
  window.addEventListener("resize", closePhoneMenu);

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
  window.addEventListener("load", run);
  setTimeout(run, 800);
})();
