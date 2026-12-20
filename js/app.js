(function(){
"use strict";
var C=window.MudskipperCore,lang=localStorage.getItem("mudskipperbd-lang")||"en",tab="guide";
var favs=[];try{favs=JSON.parse(localStorage.getItem("mudskipperbd-favs")||"[]");}catch(e){favs=[];}
var log=[];try{log=JSON.parse(localStorage.getItem("mudskipperbd-log")||"[]");}catch(e){log=[];}
var T={
sub:{en:"The mudskippers (চিরিং / ডাহুক) of Bangladesh — fish that walk on mud, breathe through wet skin and blink. Guide, species, ID helper, sighting log and quiz. Fully offline.",bn:"বাংলাদেশের মাডস্কিপার (চিরিং / ডাহুক) — কাদায় হাঁটা, ভেজা চামড়ায় শ্বাস নেওয়া, চোখ পিটপিট করা মাছ। গাইড, প্রজাতি, শনাক্ত সহায়ক, দেখার খাতা ও কুইজ। সম্পূর্ণ অফলাইন।"},
tabs:{guide:{en:"Guide",bn:"গাইড"},species:{en:"Species",bn:"প্রজাতি"},identify:{en:"ID helper",bn:"শনাক্ত সহায়ক"},log:{en:"Sighting log",bn:"দেখার খাতা"},quiz:{en:"Quiz",bn:"কুইজ"}},
search:{en:"Search English / বাংলা / scientific…",bn:"খুঁজুন English / বাংলা / বৈজ্ঞানিক…"},
all:{en:"All species",bn:"সব প্রজাতি"},recorded:{en:"Named for Bangladesh",bn:"বাংলাদেশের জন্য নামকরা"},regional:{en:"Regional — verify",bn:"আঞ্চলিক — যাচাই করুন"},
fav:{en:"★ Favourites",bn:"★ পছন্দের"},favAdd:{en:"☆ Save favourite",bn:"☆ পছন্দে রাখুন"},favOn:{en:"★ Favourited",bn:"★ পছন্দের"},
mark:{en:"Key marks",bn:"মূল চিহ্ন"},
where:{en:"Where",bn:"কোথায়"},idc:{en:"Identification",bn:"শনাক্তকরণ"},
safetyT:{en:"🕳️ Watch the flat, don't dig it",bn:"🕳️ চর দেখুন, খুঁড়বেন না"},
safety:{en:"Never pick a mudskipper up — handling dries the skin it breathes through. Never dig or block a burrow: eggs may be inside, kept alive by air the father carries down. Photograph from a distance at low tide, keep to firm paths on soft mud, and leave every fish where you found it.",bn:"মাডস্কিপার কখনো তুলে ধরবেন না — ধরলে যে চামড়া দিয়ে শ্বাস নেয় তা শুকিয়ে যায়। গর্ত খুঁড়বেন না বা বন্ধ করবেন না: ভেতরে ডিম থাকতে পারে, বাবার বয়ে আনা বাতাসে বেঁচে আছে। ভাটায় দূর থেকে ছবি তুলুন, নরম কাদায় শক্ত পথে থাকুন, প্রতিটি মাছ যেখানে পেয়েছেন সেখানেই রেখে যান।"},
idIntro:{en:"Tick what you saw. This ranks likely species — it never proves an ID. Mudskippers look very alike; a clear side photo of fins and colour beats any tick-box.",bn:"যা দেখেছেন টিক দিন। এটি সম্ভাব্য প্রজাতির ক্রম দেয় — শনাক্ত প্রমাণ করে না। মাডস্কিপাররা দেখতে খুব একই রকম; পাখনা ও রঙের পরিষ্কার পাশের ছবি যেকোনো টিক-বাক্সের চেয়ে ভালো।"},
rank:{en:"Check ranking",bn:"ক্রম দেখুন"},noClue:{en:"Tick at least one clue first.",bn:"আগে অন্তত একটি সূত্র টিক দিন।"},
logIntro:{en:"Your log stays in this browser only. General area only — a mudflat or creek name is enough.",bn:"আপনার খাতা শুধু এই ব্রাউজারেই থাকে। শুধু সাধারণ এলাকা — কাদাচর বা খালের নামই যথেষ্ট।"},
date:{en:"Date",bn:"তারিখ"},species:{en:"Species",bn:"প্রজাতি"},place:{en:"General area",bn:"সাধারণ এলাকা"},count:{en:"How many (approx.)",bn:"কয়টি (আনুমানিক)"},
add:{en:"Add sighting",bn:"দেখা যোগ করুন"},del:{en:"Delete",bn:"মুছুন"},empty:{en:"No sightings yet.",bn:"এখনো কোনো দেখা নেই।"},
exp:{en:"Export JSON",bn:"JSON রপ্তানি"},imp:{en:"Import JSON",bn:"JSON আমদানি"},erase:{en:"Erase all",bn:"সব মুছুন"},
eraseQ:{en:"Type DELETE to erase the whole log:",bn:"পুরো খাতা মুছতে DELETE লিখুন:"},
errs:{date:{en:"Enter a valid date.",bn:"সঠিক তারিখ দিন।"},future:{en:"Date cannot be in the future.",bn:"তারিখ ভবিষ্যতে হতে পারে না।"},species:{en:"Pick a species.",bn:"প্রজাতি বাছুন।"},place:{en:"Enter a general area (max 120 characters).",bn:"সাধারণ এলাকা লিখুন (সর্বোচ্চ ১২০ অক্ষর)।"},count:{en:"Count must be a whole number 1–1000.",bn:"সংখ্যা ১–১০০০-এর মধ্যে পূর্ণসংখ্যা হতে হবে।"},import:{en:"Import failed: not a valid log file.",bn:"আমদানি ব্যর্থ: সঠিক খাতা ফাইল নয়।"}},
submit:{en:"Submit answers",bn:"উত্তর জমা দিন"},best:{en:"Best score",bn:"সেরা স্কোর"},score:{en:"You scored",bn:"আপনার স্কোর"},
none:{en:"No species matches that search.",bn:"ওই খোঁজে কোনো প্রজাতি মেলেনি."}
};
function t(o){return o[lang]||o.en;}
function num(x){return lang==="bn"?C.bnDigits(x):String(x);}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function save(){localStorage.setItem("mudskipperbd-favs",JSON.stringify(favs));localStorage.setItem("mudskipperbd-log",JSON.stringify(log));}
function sp(id){return C.PROFILES.filter(function(s){return s.id===id;})[0];}
function render(){
 document.getElementById("sub").textContent=t(T.sub);
 document.getElementById("lang").textContent=lang==="en"?"বাংলা":"English";
 document.documentElement.lang=lang==="bn"?"bn":"en";
 var nav=document.getElementById("tabs");nav.innerHTML="";
 Object.keys(T.tabs).forEach(function(k){
  var b=document.createElement("button");b.type="button";b.textContent=t(T.tabs[k]);
  if(k===tab)b.className="on";b.onclick=function(){tab=k;render();};nav.appendChild(b);
 });
 var m=document.getElementById("main");
 if(tab==="guide")m.innerHTML=guide();else if(tab==="species"){m.innerHTML=species();bindSpecies();}
 else if(tab==="identify"){m.innerHTML=identify();bindIdentify();}
 else if(tab==="log"){m.innerHTML=logHtml();bindLog();}
 else{m.innerHTML=quiz();bindQuiz();}
}
function guide(){
 var h='<div class="grid">'+C.FACTS.map(function(f){
  return '<article class="card"><div class="icon">'+f.icon+'</div><h2>'+esc(t(f.t))+'</h2><p>'+esc(t(f.b))+'</p><p class="src">'+esc(f.s)+'</p></article>';
 }).join("")+'</div>';
 h+='<article class="card safety"><h2>'+esc(t(T.safetyT))+'</h2><p>'+esc(t(T.safety))+'</p></article>';
 return h;
}
var q="",group="all",favOnly=false;
function species(){
 var list=C.searchProfiles(q,group);if(favOnly)list=list.filter(function(s){return favs.indexOf(s.id)>=0;});
 var chips=["all","recorded","regional"].map(function(g){
  return '<button type="button" data-g="'+g+'" class="'+(group===g?"on":"")+'">'+esc(t(T[g]))+'</button>';
 }).join("")+'<button type="button" id="favonly" class="'+(favOnly?"on":"")+'">'+esc(t(T.fav))+'</button>';
 var cards=list.length?list.map(function(s){
  var fav=favs.indexOf(s.id)>=0;
  return '<article class="card"><div class="icon">'+s.icon+'</div><h2>'+esc(lang==="bn"?s.bn:s.en)+'</h2>'
  +'<p class="sci">'+esc(s.sci)+' · '+esc(lang==="bn"?s.en:s.bn)+'</p>'
  +'<p><span class="tag">'+esc(t(T[s.group]))+'</span> <span class="tag">'+esc(t(T.mark))+': '+esc(t(s.mark))+'</span></p>'
  +'<p><strong>'+esc(t(T.where))+':</strong> '+esc(t(s.where))+'</p>'
  +'<p><strong>'+esc(t(T.idc))+':</strong> '+esc(t(s.idc))+'</p><p>'+esc(t(s.note))+'</p>'
  +'<button type="button" data-fav="'+s.id+'">'+esc(fav?t(T.favOn):t(T.favAdd))+'</button></article>';
 }).join(""):'<p>'+esc(t(T.none))+'</p>';
 return '<input type="search" id="q" placeholder="'+esc(t(T.search))+'" value="'+esc(q)+'"><div class="chips">'+chips+'</div><div class="grid">'+cards+'</div>';
}
function bindSpecies(){
 var inp=document.getElementById("q");
 inp.oninput=function(){q=inp.value;var v=inp.value,pos=inp.selectionStart;render();var n=document.getElementById("q");n.focus();n.setSelectionRange(pos,pos);};
 document.querySelectorAll("[data-g]").forEach(function(b){b.onclick=function(){group=b.getAttribute("data-g");render();};});
 document.getElementById("favonly").onclick=function(){favOnly=!favOnly;render();};
 document.querySelectorAll("[data-fav]").forEach(function(b){b.onclick=function(){
  var id=b.getAttribute("data-fav"),i=favs.indexOf(id);
  if(i>=0)favs.splice(i,1);else favs.push(id);save();render();};});
}
function identify(){
 return '<article class="card"><p>'+esc(t(T.idIntro))+'</p><form id="idf">'
 +C.CLUES.map(function(c){return '<label class="opt"><input type="checkbox" name="clue" value="'+c.id+'"> '+esc(t(c))+'</label>';}).join("")
 +'<div class="row"><button class="primary" type="submit">'+esc(t(T.rank))+'</button></div><div id="out"></div></form></article>';
}
function bindIdentify(){
 document.getElementById("idf").onsubmit=function(ev){
  ev.preventDefault();
  var ids=Array.prototype.map.call(document.querySelectorAll('input[name="clue"]:checked'),function(x){return x.value;});
  var out=document.getElementById("out");
  if(!ids.length){out.innerHTML='<p id="err">'+esc(t(T.noClue))+'</p>';return;}
  var ranked=C.identify(ids),max=ranked[0].score||1;
  out.innerHTML=ranked.map(function(r){var s=sp(r.id);
   return '<p><strong>'+esc(lang==="bn"?s.bn:s.en)+'</strong> ('+esc(s.sci)+') — '+num(r.score)+'</p><div class="bar"><span style="width:'+Math.round(r.score/max*100)+'%"></span></div>';
  }).join("");
 };
}
function logHtml(){
 var opts=C.PROFILES.map(function(s){return '<option value="'+s.id+'">'+esc(lang==="bn"?s.bn:s.en)+' ('+esc(s.sci)+')</option>';}).join("");
 var entries=log.length?log.map(function(e,i){var s=sp(e.species);
  return '<div class="entry"><span>'+esc(num(e.date))+' · <strong>'+esc(s?(lang==="bn"?s.bn:s.en):e.species)+'</strong> · '+esc(e.place)+' · ×'+num(e.count)+'</span><button type="button" data-del="'+i+'">'+esc(t(T.del))+'</button></div>';
 }).join(""):'<p>'+esc(t(T.empty))+'</p>';
 return '<article class="card"><p>'+esc(t(T.logIntro))+'</p><form id="f">'
 +'<label>'+esc(t(T.date))+'<input type="date" name="date" required></label>'
 +'<label>'+esc(t(T.species))+'<select name="species">'+opts+'</select></label>'
 +'<label>'+esc(t(T.place))+'<input type="text" name="place" maxlength="120"></label>'
 +'<label>'+esc(t(T.count))+'<input type="number" name="count" min="1" max="1000" step="1" value="1"></label>'
 +'<p id="err"></p><button class="primary" type="submit">'+esc(t(T.add))+'</button></form>'
 +'<div id="entries">'+entries+'</div>'
 +'<div class="row"><button type="button" id="exp">'+esc(t(T.exp))+'</button>'
 +'<label class="filebtn">'+esc(t(T.imp))+'<input type="file" id="imp" accept="application/json" hidden></label>'
 +'<button type="button" id="erase">'+esc(t(T.erase))+'</button></div></article>';
}
function bindLog(){
 document.getElementById("f").onsubmit=function(ev){
  ev.preventDefault();var fd=new FormData(ev.target);
  var e={date:fd.get("date"),species:fd.get("species"),place:String(fd.get("place")||"").trim(),count:Number(fd.get("count"))};
  var err=C.validateLog(e);
  if(err){document.getElementById("err").textContent=t(T.errs[err]);return;}
  log.push(e);save();render();
 };
 document.querySelectorAll("[data-del]").forEach(function(b){b.onclick=function(){log.splice(+b.getAttribute("data-del"),1);save();render();};});
 document.getElementById("exp").onclick=function(){
  var blob=new Blob([JSON.stringify(log,null,2)],{type:"application/json"});
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="mudskipper-bd-log.json";a.click();URL.revokeObjectURL(a.href);
 };
 document.getElementById("imp").onchange=function(ev){
  var file=ev.target.files[0];if(!file)return;
  file.text().then(function(txt){
   try{var data=JSON.parse(txt);if(!Array.isArray(data))throw 0;
    for(var i=0;i<data.length;i++){if(C.validateLog(data[i]))throw 0;}
    log=data;save();render();
   }catch(e){document.getElementById("err").textContent=t(T.errs.import);}
  });
 };
 document.getElementById("erase").onclick=function(){
  if(prompt(t(T.eraseQ))==="DELETE"){log=[];save();render();}
 };
}
function quiz(){
 var best=localStorage.getItem("mudskipperbd-best");
 var h=best!==null?'<p><strong>'+esc(t(T.best))+': '+num(best)+' / '+num(C.QUIZ.length)+'</strong></p>':"";
 h+='<form id="qf">'+C.QUIZ.map(function(q,i){
  return '<fieldset><legend>'+num(i+1)+'. '+esc(t(q.q))+'</legend>'
  +q.opts.map(function(o,j){return '<label class="opt"><input type="radio" name="q'+i+'" value="'+j+'"> '+esc(t(o))+'</label>';}).join("")
  +'<p class="why" id="why'+i+'"></p></fieldset>';
 }).join("")+'<button class="primary" type="submit">'+esc(t(T.submit))+'</button><p id="out"></p></form>';
 return '<article class="card">'+h+'</article>';
}
function bindQuiz(){
 document.getElementById("qf").onsubmit=function(ev){
  ev.preventDefault();var ans=[];
  C.QUIZ.forEach(function(q,i){var sel=document.querySelector('input[name="q'+i+'"]:checked');ans.push(sel?+sel.value:-1);
   document.getElementById("why"+i).textContent=t(q.why);});
  var s=C.scoreQuiz(ans);
  var best=+(localStorage.getItem("mudskipperbd-best")||0);
  if(s>best)localStorage.setItem("mudskipperbd-best",String(s));
  document.getElementById("out").innerHTML="<strong>"+esc(t(T.score))+": "+num(s)+" / "+num(C.QUIZ.length)+"</strong>";
 };
}
document.getElementById("lang").onclick=function(){lang=lang==="en"?"bn":"en";localStorage.setItem("mudskipperbd-lang",lang);render();};
render();
})();
