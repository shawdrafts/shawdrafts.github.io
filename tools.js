
(function(){
function $(id){return document.getElementById(id)}
function copyText(t,btn){navigator.clipboard&&navigator.clipboard.writeText(t).then(function(){var o=btn.textContent;btn.textContent='Copied!';setTimeout(function(){btn.textContent=o},1400)})}
// 1 SEO title/meta checker
var title=$('tool-title'),meta=$('tool-meta'),out=$('seo-result'),prev=$('serp-preview');
function seoCheck(){
 if(!title)return;var t=title.value.trim(),m=meta.value.trim(),score=0,tips=[];
 if(t.length>=30&&t.length<=60){score+=35}else{tips.push('Title: aim for 30-60 characters (now '+t.length+').')}
 if(/\d/.test(t)){score+=10}else{tips.push('Add a number to the title for more clicks.')}
 if(/how|why|best|guide|checklist|free|tips/i.test(t)){score+=10}else{tips.push('Try a power word: How, Best, Guide, Checklist, Free.')}
 if(m.length>=120&&m.length<=160){score+=35}else{tips.push('Meta description: aim for 120-160 characters (now '+m.length+').')}
 if(/order|get|start|learn|discover|message/i.test(m)){score+=10}else{tips.push('End the meta description with an action: Get, Start, Learn, Message.')}
 var tScore=(t.length>=30&&t.length<=60?35:0)+(/\d/.test(t)?10:0)+(/how|why|best|guide|checklist|free|tips/i.test(t)?10:0),mScore=(m.length>=120&&m.length<=160?35:0)+(/order|get|start|learn|discover|message/i.test(m)?10:0);
 if(!t&&!m){out.innerHTML='<strong>Type a title and meta description above — your score will appear here.</strong>';prev.innerHTML='<div style="color:#545454">Your Google preview will appear here.</div>';return}out.innerHTML='<strong>Title: '+tScore+'/55 · Meta: '+mScore+'/45 · Total: '+score+'/100</strong>'+(!m?'<br>Add a meta description to complete the score — a good title alone can reach 55/55.':'')+(tips.length?'<br>'+tips.join('<br>'):'<br>Excellent — this title and meta are ready to publish.');
 prev.innerHTML='<div style="color:#1a0dab;font-size:1.15rem">'+(t||'Your title preview').slice(0,60)+'</div><div style="color:#006621;font-size:.9rem">shawdrafts.github.io</div><div style="color:#545454">'+(m||'Your meta description preview will appear here.').slice(0,160)+'</div>';
 var share=$('seo-share');if(share){share.href='https://wa.me/923284411298?text='+encodeURIComponent('Hi ShawDrafts! I used your SEO checker and scored '+score+'/100. Title: "'+t+'". Can you improve it?')}
}
if(title){title.addEventListener('input',seoCheck);meta.addEventListener('input',seoCheck);
 var q=new URLSearchParams(location.search);if(q.get('t'))title.value=q.get('t');if(q.get('m'))meta.value=q.get('m');seoCheck();
 $('seo-copylink').onclick=function(){copyText(location.origin+location.pathname+'?t='+encodeURIComponent(title.value)+'&m='+encodeURIComponent(meta.value),this)};}
// 2 Colour palette
function hsl(h,s,l){h=((h%360)+360)%360;s/=100;l/=100;var c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2,r=0,g=0,b=0;if(h<60){r=c;g=x}else if(h<120){r=x;g=c}else if(h<180){g=c;b=x}else if(h<240){g=x;b=c}else if(h<300){r=x;b=c}else{r=c;b=x}function t(v){return ('0'+Math.round((v+m)*255).toString(16)).slice(-2)}return '#'+t(r)+t(g)+t(b)}
function palette(){
 var base=Math.floor(Math.random()*360),box=$('palette');if(!box)return;box.innerHTML='';
 [[base,70,45],[base+40,75,55],[base+180,65,45],[base+220,60,60],[base,30,92]].forEach(function(c){
  var col=hsl(c[0],c[1],c[2]),d=document.createElement('button');d.type='button';d.className='swatch';d.style.background=col;
  if(c[2]>70){d.style.color='#1a1a2e';d.style.textShadow='none'}d.innerHTML='<span>'+col+'</span>';d.title='Copy colour '+col;d.setAttribute('aria-label','Copy colour '+col);d.onclick=function(){copyText(col,d)};box.appendChild(d);});
}
if($('palette-btn')){$('palette-btn').onclick=palette;palette()}
// 3 Caption + hashtags
if($('cap-btn')){$('cap-btn').onclick=function(){
 var topic=($('cap-topic').value||'my business').trim(),tone=$('cap-tone').value;
 var hooks={bold:'Stop scrolling. This is for you.',friendly:'A little reminder for today:',educational:'Save this for later:'};
 var tags=topic.toLowerCase().replace(/[^a-z0-9 ]/g,'').split(/\s+/).filter(Boolean).map(function(w){return '#'+w}).join(' ');
 var text=hooks[tone]+'\n'+topic.charAt(0).toUpperCase()+topic.slice(1)+' — done right, it changes everything.\nWant this for your brand? Message us.\n'+tags+' #smallbusiness #marketingtips #shawdrafts';
 $('cap-out').value=text;};
 $('cap-copy').onclick=function(){copyText($('cap-out').value,this)};}
// 4 Word counter
if($('wc-text')){$('wc-text').addEventListener('input',function(){
 var w=this.value.trim()?this.value.trim().split(/\s+/).length:0;
 $('wc-out').innerHTML='<strong>'+w+' words</strong> · '+this.value.length+' characters · about '+Math.max(1,Math.round(w/200))+' min read';});}
// 5 Checklist localStorage
var checks=document.querySelectorAll('.launch-check');
if(checks.length){
 var saved=[];try{saved=JSON.parse(localStorage.getItem('sd-checklist')||'[]')}catch(e){}
 checks.forEach(function(c,i){c.checked=!!saved[i];c.addEventListener('change',function(){
  var state=[].map.call(checks,function(x){return x.checked});
  try{localStorage.setItem('sd-checklist',JSON.stringify(state))}catch(e){}
  var done=state.filter(Boolean).length;
  $('check-progress').textContent=done+' of '+checks.length+' done'+(done===checks.length?' — launch ready!':'');
 });});
 var done0=[].filter.call(checks,function(x){return x.checked}).length;
 $('check-progress').textContent=done0+' of '+checks.length+' done';
}
// Print / save report
if($('print-btn')){$('print-btn').onclick=function(){window.print()}}
})();
