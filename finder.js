(function(){
var data={
 seo:{label:"SEO blog writing",tiers:{start:["LAUNCH — $10","One SEO blog post to test the waters: keyword-focused, readable, ready to publish."],grow:["GROW — $25","A fuller article with stronger structure, internal-link suggestions and meta description."],scale:["SCALE — $45","Our deepest package: long-form, research-backed content built to rank and convert."]}},
 instagram:{label:"Instagram posts & carousels",tiers:{start:["POST — $10","A starter set of scroll-stopping posts in your brand style."],grow:["CAROUSEL — $25","Carousel-first content designed to earn saves and shares, sized correctly for 2026."],scale:["GROWTH — $45","A complete content batch: posts plus carousels with a consistent, recognisable style."]}},
 logo:{label:"Logo design",tiers:{start:["LAUNCH — $10","Clean logo concepts to launch your brand, with revisions included."],grow:["GROW — $25","More concepts and refinement, plus the file set your business actually needs."],scale:["BRAND — $45","The full logo kit: versions for light/dark, small sizes and print, with brand basics."]}},
 store:{label:"Shopify / WordPress website",tiers:{start:["Custom quote","Every store is different, so websites are quoted per project. Tell us what you sell and we will reply with a clear plan and price."],grow:["Custom quote","Every store is different, so websites are quoted per project. Tell us what you sell and we will reply with a clear plan and price."],scale:["Custom quote","Every store is different, so websites are quoted per project. Tell us what you sell and we will reply with a clear plan and price."]}}
};
var svc=document.getElementById("finder-service"),goal=document.getElementById("finder-goal"),out=document.getElementById("finder-result"),wa=document.getElementById("finder-wa");
if(!svc||!goal||!out)return;
function render(){
 var s=data[svc.value],t=s.tiers[goal.value];
 out.innerHTML="<strong>"+t[0]+"</strong><br>"+t[1];
 if(wa){wa.href="https://wa.me/923284411298?text="+encodeURIComponent("Hi ShawDrafts! I used your Package Finder. I need: "+s.label+" ("+t[0]+"). Please share next steps.");}
}
svc.addEventListener("change",render);goal.addEventListener("change",render);render();
})();
