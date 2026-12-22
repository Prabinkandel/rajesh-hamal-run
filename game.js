"use strict";
window.addEventListener("error",function(e){if(window.__webglFail)return;var m=(e&&e.message)||"";if(/WebGL|webglcontext/i.test(m))return;var b=document.getElementById("errBox");if(!b)return;b.style.display="block";b.textContent="⚠ Kei samasya bhayo, feri try gara hai.";clearTimeout(window.__errT);window.__errT=setTimeout(function(){b.style.display="none";},4000);});
var $=function(id){return document.getElementById(id);};
var clamp=function(v,a,b){return Math.max(a,Math.min(b,v));};
var lerp=function(a,b,t){return a+(b-a)*t;};
var rand=function(a,b){return a+Math.random()*(b-a);};
var pick=function(arr){return arr[Math.floor(Math.random()*arr.length)];};

/* ================= VOICE PACK ================= */
var VOICE_CLIPS={};
if(window.__JHOME_CLIPS)Object.assign(VOICE_CLIPS,window.__JHOME_CLIPS);
var VOICE_LINES=[
 {cat:"start",tag:"ORIGINAL",clip:"start",ne:"शंकर हुँ म, शंकर!",en:"Original film dialogue clip",say:"Shankar hoon ma, Shankar!"},
 {cat:"punch",tag:"ORIGINAL",clip:"punch",ne:"यो हात साथीको लागि सलाम हो, दुश्मनको लागि फलाम हो!",en:"Shankar \u00b7 famous dialogue \u00b7 original clip",say:"Yo haat sathi ko lagi salam ho, dusman ko lagi falam ho!"},
 {cat:"nearmiss",tag:"ORIGINAL",clip:"nearmiss",ne:"महानायकको original dialogue!",en:"Original film dialogue clip",say:"Maha Nayak ko original dialogue!"},
 {cat:"power",tag:"ORIGINAL",clip:"powerup",ne:"महानायकको original dialogue!",en:"Original film dialogue clip",say:"Maha Nayak ko original dialogue!"},
 {cat:"zone",tag:"ORIGINAL",clip:"zone",ne:"महानायकको original dialogue!",en:"Original film dialogue clip",say:"Maha Nayak ko original dialogue!"},
 {cat:"crash",tag:"ORIGINAL",clip:"crash",ne:"महानायकको original dialogue!",en:"Original film dialogue clip",say:"Maha Nayak ko original dialogue!"},
 {cat:"crash",tag:"ORIGINAL",clip:"gameover",ne:"महानायकको original dialogue!",en:"Original film dialogue clip",say:"Maha Nayak ko original dialogue!"},
 {cat:"start",tag:"ORIGINAL",clip:"shout1",ne:"महानायकको original dialogue!",en:"Original film dialogue clip",say:"Maha Nayak ko original dialogue!"},
, {cat:"punch",tag:"ORIGINAL",clip:"shout2",ne:"महानायकको original dialogue!",en:"Original film dialogue clip",say:"Maha Nayak ko original dialogue!"},
 {cat:"girlstart",tag:"GIRL",clip:"girl1",ne:"Girl runner को original आवाज!",en:"Girl voice clip (lip-sync video)",say:"Girl runner!"},
 {cat:"girlnear",tag:"GIRL",clip:"girl2",ne:"Girl runner को original आवाज!",en:"Girl voice clip (lip-sync video)",say:"Girl runner!"},
 {cat:"girlcrash",tag:"GIRL",clip:"girl4",ne:"Girl runner को original आवाज!",en:"Girl voice clip (lip-sync video)",say:"Girl runner!"},
 {cat:"ratanstart",tag:"RATAN",clip:"ratan1",ne:"Finally I got it hai guys! Woahh!",en:"Ratan Karki original voice clip",say:"Finally I got it hai guys! Woahh!",pitch:0.95,rate:1.02},
 {cat:"ratannear",tag:"RATAN",clip:"ratan2",ne:"Woahh! Finally I got it hai guys!",en:"Ratan Karki original voice clip",say:"Woahh! Finally I got it hai guys!",pitch:0.95,rate:1.05},
 {cat:"ratancrash",tag:"RATAN",clip:"ratan3",ne:"Hai guys... finally I got it!",en:"Ratan Karki original voice clip",say:"Hai guys, finally I got it!",pitch:0.9,rate:0.95},
 {cat:"ratanstart",tag:"RATAN",clip:"ratan4",ne:"Finally I got it hai guys!",en:"Ratan Karki original voice clip",say:"Finally I got it hai guys!",pitch:0.95,rate:1.0},
 {cat:"girlnear",tag:"GIRL",clip:"girl3",ne:"Girl runner को original आवाज!",en:"Girl voice clip (lip-sync video)",say:"Girl runner!"},
 {cat:"jhapgreet",tag:"JHAPALISH",clip:"jhapgreet",ne:"Ke chha kya kt ho!",en:"Jhapalish original voice clip",say:"Ke chha kya kt ho!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jy1",ne:"Keepin it real!",en:"Jhapalish original voice clip (short cut)",say:"Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jy2",ne:"Saale!",en:"Jhapalish original voice clip (short cut)",say:"Saale!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"jy3",ne:"Thukka!",en:"Jhapalish original voice clip (short cut)",say:"Thukka!",pitch:0.85,rate:1.05},
 {cat:"jhapzone",tag:"JHAPALISH",clip:"jy4",ne:"Le le vai!",en:"Jhapalish original voice clip (short cut)",say:"Le le vai!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jy5",ne:"Gulla chilayo re!",en:"Jhapalish original voice clip (short cut)",say:"Gulla chilayo re!",pitch:0.85,rate:1.05},
 {cat:"jhapstart",tag:"JHAPALISH",clip:"jy6",ne:"Machhiki!",en:"Jhapalish original voice clip (short cut)",say:"Machhiki!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jy7",ne:"Ha ha ha!",en:"Jhapalish original voice clip (short cut)",say:"Ha ha ha!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jy8",ne:"Aaaa!",en:"Jhapalish original voice clip (short cut)",say:"Aaaa!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"jy9",ne:"Keepin it real!",en:"Jhapalish original voice clip (short cut)",say:"Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhapzone",tag:"JHAPALISH",clip:"jy10",ne:"Saale!",en:"Jhapalish original voice clip (short cut)",say:"Saale!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jy11",ne:"Thukka!",en:"Jhapalish original voice clip (short cut)",say:"Thukka!",pitch:0.85,rate:1.05},
 {cat:"jhapstart",tag:"JHAPALISH",clip:"jy12",ne:"Le le vai!",en:"Jhapalish original voice clip (short cut)",say:"Le le vai!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jy13",ne:"Gulla chilayo re!",en:"Jhapalish original voice clip (short cut)",say:"Gulla chilayo re!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jy14",ne:"Machhiki!",en:"Jhapalish original voice clip (short cut)",say:"Machhiki!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"jy15",ne:"Ha ha ha!",en:"Jhapalish original voice clip (short cut)",say:"Ha ha ha!",pitch:0.85,rate:1.05},
 {cat:"jhapzone",tag:"JHAPALISH",clip:"jy16",ne:"Aaaa!",en:"Jhapalish original voice clip (short cut)",say:"Aaaa!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jy17",ne:"Keepin it real!",en:"Jhapalish original voice clip (short cut)",say:"Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhapstart",tag:"JHAPALISH",clip:"jy18",ne:"Saale!",en:"Jhapalish original voice clip (short cut)",say:"Saale!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jy19",ne:"Thukka!",en:"Jhapalish original voice clip (short cut)",say:"Thukka!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jy20",ne:"Le le vai!",en:"Jhapalish original voice clip (short cut)",say:"Le le vai!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"jy21",ne:"Gulla chilayo re!",en:"Jhapalish original voice clip (short cut)",say:"Gulla chilayo re!",pitch:0.85,rate:1.05},
 {cat:"jhapzone",tag:"JHAPALISH",clip:"jy22",ne:"Machhiki!",en:"Jhapalish original voice clip (short cut)",say:"Machhiki!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jy23",ne:"Ha ha ha!",en:"Jhapalish original voice clip (short cut)",say:"Ha ha ha!",pitch:0.85,rate:1.05},
 {cat:"jhapstart",tag:"JHAPALISH",clip:"jy24",ne:"Aaaa!",en:"Jhapalish original voice clip (short cut)",say:"Aaaa!",pitch:0.85,rate:1.05},
 {cat:"jhapintro",tag:"JHAPALISH",clip:"jhapintro1",ne:"Koi ke bhanne hai? Le le vai!",en:"Jhapalish long intro voice",say:"Koi ke bhanne hai? Le le vai!",pitch:0.85,rate:1.05},
 {cat:"jhapintro",tag:"JHAPALISH",clip:"jhapintro2",ne:"Keepin it real, vai!",en:"Jhapalish long intro voice",say:"Keepin it real, vai!",pitch:0.85,rate:1.05},
 {cat:"jhapintro",tag:"JHAPALISH",clip:"jhapintro3",ne:"Keepin it real! Aaaa!",en:"Jhapalish long intro voice",say:"Keepin it real! Aaaa!",pitch:0.85,rate:1.05},
 {cat:"jhapintro",tag:"JHAPALISH",clip:"jhapintro4",ne:"Thukka! Ke chha kya kt ho!",en:"Jhapalish long intro voice",say:"Thukka! Ke chha kya kt ho!",pitch:0.85,rate:1.05},
 {cat:"jhapintro",tag:"JHAPALISH",clip:"jhapintro5",ne:"Thukka thukka! Koi ke bhanne hai?",en:"Jhapalish long intro voice",say:"Thukka thukka! Koi ke bhanne hai?",pitch:0.85,rate:1.05},
 {cat:"jhapintro",tag:"JHAPALISH",clip:"jhapintro6",ne:"Aaaa! Keepin it real, vai!",en:"Jhapalish long intro voice",say:"Aaaa! Keepin it real, vai!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jhap2",ne:"Haan haan!",en:"Jhapalish original voice clip",say:"Haan haan!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jhap3",ne:"Aaaa! Le le vai!",en:"Jhapalish original voice clip",say:"Aaaa! Le le vai!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jhap4",ne:"Thukka! Angry Jhapalish!",en:"Jhapalish original voice clip",say:"Thukka! Angry Jhapalish!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jhap5",ne:"Saale! Le le vai!",en:"Jhapalish original voice clip",say:"Saale! Le le vai!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jhap6",ne:"Thukka thukka!",en:"Jhapalish original voice clip",say:"Thukka thukka!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jhap7",ne:"Keepin it real, vai!",en:"Jhapalish original voice clip",say:"Keepin it real, vai!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jhap8",ne:"Ke chha!",en:"Jhapalish original voice clip",say:"Ke chha!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"jhap9",ne:"Ha ha ha! Keepin it real!",en:"Jhapalish original voice clip",say:"Ha ha ha! Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhapstart",tag:"JHAPALISH",clip:"jhap11",ne:"Keepin it real! Le le vai!",en:"Jhapalish original voice clip",say:"Keepin it real! Le le vai!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"jhap11",ne:"Woahh! Keepin it real!",en:"Jhapalish original voice clip",say:"Woahh! Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jhap13",ne:"Dukha lagchha yaar!",en:"Jhapalish original voice clip",say:"Dukha lagchha yaar!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jhap14",ne:"Keepin it real!",en:"Jhapalish original voice clip",say:"Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jhap16",ne:"Koi ke bhanne hai?",en:"Jhapalish original voice clip",say:"Koi ke bhanne hai?",pitch:0.85,rate:1.05},
 {cat:"jhapstart",tag:"JHAPALISH",clip:"jhap19",ne:"Le le vai! Keepin it real!",en:"Jhapalish original voice clip",say:"Le le vai! Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jhap20",ne:"Saale!",en:"Jhapalish original voice clip",say:"Saale!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jhap21",ne:"Thukka! Feri uthne ho!",en:"Jhapalish original voice clip",say:"Thukka! Feri uthne ho!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jhap22",ne:"Mental health right now... thukka!",en:"Jhapalish original voice clip",say:"Mental health right now... thukka!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jhap23",ne:"Frustration level 1000%!",en:"Jhapalish original voice clip",say:"Frustration level 1000%!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jhap24",ne:"Frustration! Le le vai!",en:"Jhapalish original voice clip",say:"Frustration! Le le vai!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jhap25",ne:"Keepin it real, vai!",en:"Jhapalish original voice clip",say:"Keepin it real, vai!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jhap26",ne:"Thukka!",en:"Jhapalish original voice clip",say:"Thukka!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jhap27",ne:"Thukka! [bleep]",en:"Jhapalish original voice clip",say:"Thukka! ",pitch:0.85,rate:1.05},
 {cat:"jhaparrest",tag:"JHAPALISH",clip:"nepalpolicefull",ne:"Nepal Police!",en:"Nepal Police original sound from 8s (27.9s)",say:"Nepal Police!",pitch:0.85,rate:1.05,subCap:6},
 {cat:"energy",tag:"JHAPALISH",clip:"chinipani1",ne:"Chini pani!",en:"Extreme Energy reaction · original clip",say:"Chini pani!",pitch:0.85,rate:1.05},
 {cat:"masu",tag:"JHAPALISH",clip:"masulover",ne:"Masu lover!",en:"Jhapalish original voice clip (naya pack)",say:"Masu lover!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jn1",ne:"Keepin it real!",en:"Jhapalish original voice clip (naya pack)",say:"Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jn2",ne:"Thukka!",en:"Jhapalish original voice clip (naya pack)",say:"Thukka!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"jn3",ne:"Le le vai!",en:"Jhapalish original voice clip (naya pack)",say:"Le le vai!",pitch:0.85,rate:1.05},
 {cat:"jhapzone",tag:"JHAPALISH",clip:"jn4",ne:"Saale!",en:"Jhapalish original voice clip (naya pack)",say:"Saale!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jn5",ne:"Ha ha ha!",en:"Jhapalish original voice clip (naya pack)",say:"Ha ha ha!",pitch:0.85,rate:1.05},
 {cat:"jhapstart",tag:"JHAPALISH",clip:"jn6",ne:"Machhiki!",en:"Jhapalish original voice clip (naya pack)",say:"Machhiki!",pitch:0.85,rate:1.05},
 {cat:"jhaputh",tag:"JHAPALISH",clip:"jn7",ne:"Keepin it real!",en:"Jhapalish original voice clip (naya pack)",say:"Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhapbas",tag:"JHAPALISH",clip:"jn8",ne:"Thukka!",en:"Jhapalish original voice clip (naya pack)",say:"Thukka!",pitch:0.85,rate:1.05},
 {cat:"jhapdhalki",tag:"JHAPALISH",clip:"jn9",ne:"Le le vai!",en:"Jhapalish original voice clip (naya pack)",say:"Le le vai!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jn10",ne:"Saale!",en:"Jhapalish original voice clip (naya pack)",say:"Saale!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jn11",ne:"Ha ha ha!",en:"Jhapalish original voice clip (naya pack)",say:"Ha ha ha!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"jn12",ne:"Machhiki!",en:"Jhapalish original voice clip (naya pack)",say:"Machhiki!",pitch:0.85,rate:1.05},
 {cat:"jhapzone",tag:"JHAPALISH",clip:"jn13",ne:"Keepin it real!",en:"Jhapalish original voice clip (naya pack)",say:"Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jn14",ne:"Thukka!",en:"Jhapalish original voice clip (naya pack)",say:"Thukka!",pitch:0.85,rate:1.05},
 {cat:"jhapstart",tag:"JHAPALISH",clip:"jn15",ne:"Le le vai!",en:"Jhapalish original voice clip (naya pack)",say:"Le le vai!",pitch:0.85,rate:1.05},
 {cat:"jhaputh",tag:"JHAPALISH",clip:"jn16",ne:"Saale!",en:"Jhapalish original voice clip (naya pack)",say:"Saale!",pitch:0.85,rate:1.05},
 {cat:"jhapbas",tag:"JHAPALISH",clip:"jn17",ne:"Ha ha ha!",en:"Jhapalish original voice clip (naya pack)",say:"Ha ha ha!",pitch:0.85,rate:1.05},
 {cat:"jhapdhalki",tag:"JHAPALISH",clip:"jn18",ne:"Machhiki!",en:"Jhapalish original voice clip (naya pack)",say:"Machhiki!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jn19",ne:"Keepin it real!",en:"Jhapalish original voice clip (naya pack)",say:"Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jn20",ne:"Thukka!",en:"Jhapalish original voice clip (naya pack)",say:"Thukka!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"jn21",ne:"Le le vai!",en:"Jhapalish original voice clip (naya pack)",say:"Le le vai!",pitch:0.85,rate:1.05},
 {cat:"jhapzone",tag:"JHAPALISH",clip:"jn22",ne:"Saale!",en:"Jhapalish original voice clip (naya pack)",say:"Saale!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jn23",ne:"Ha ha ha!",en:"Jhapalish original voice clip (naya pack)",say:"Ha ha ha!",pitch:0.85,rate:1.05},
 {cat:"jhapstart",tag:"JHAPALISH",clip:"jn24",ne:"Machhiki!",en:"Jhapalish original voice clip (naya pack)",say:"Machhiki!",pitch:0.85,rate:1.05},
 {cat:"momo",tag:"JHAPALISH",clip:"jn25",ne:"Keepin it real!",en:"Jhapalish original voice clip (naya pack)",say:"Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"momo",tag:"JHAPALISH",clip:"jn26",ne:"Thukka!",en:"Jhapalish original voice clip (naya pack)",say:"Thukka!",pitch:0.85,rate:1.05},
 {cat:"momo",tag:"JHAPALISH",clip:"jn27",ne:"Le le vai!",en:"Jhapalish original voice clip (naya pack)",say:"Le le vai!",pitch:0.85,rate:1.05},
 {cat:"momo",tag:"JHAPALISH",clip:"jn28",ne:"Saale!",en:"Jhapalish original voice clip (naya pack)",say:"Saale!",pitch:0.85,rate:1.05},
 {cat:"jhaparrest",tag:"JHAPALISH",clip:"nepalpolice2",ne:"Nepal Police!",en:"Jhapalish Nepal Police original voice",say:"Nepal Police!",pitch:0.85,rate:1.05},
 {cat:"jhaparrest",tag:"JHAPALISH",clip:"jhaparrest",ne:"Malai arrest garxas?!",en:"Jhapalish angry-to-police original voice",say:"Malai arrest garxas?!",pitch:0.85,rate:1.05},
 {cat:"jhaparrest",tag:"JHAPALISH",clip:"jhaparrest3",ne:"Aru lai arrest garna khojxa, malai arrest garxas?!",en:"Jhapalish angry-to-police original voice",say:"Malai arrest garxas?!",pitch:0.85,rate:1.05},
 {cat:"jhaparrest",tag:"JHAPALISH",clip:"jhapjaillong1",ne:"Malai arrest garxas?! Aru lai arrest garna khojxa, malai arrest garxas?!",en:"Jhapalish long angry-to-police original voice",say:"Malai arrest garxas?!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"jhap28",ne:"Aaaa! Keepin it real!",en:"Jhapalish original voice clip",say:"Aaaa! Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"gulla1",ne:"Gulla chilayo re!",en:"Jhapalish original voice clip",say:"Gulla chilayo re!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"gulla2",ne:"Gulla chilayo re! Ha ha!",en:"Jhapalish original voice clip",say:"Gulla chilayo re!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"gulla3",ne:"Gulla chilayo re!",en:"Jhapalish original voice clip",say:"Gulla chilayo re!",pitch:0.85,rate:1.05},
 {cat:"jhapzone",tag:"JHAPALISH",clip:"gulla4",ne:"Gulla chilayo re! Keepin it real!",en:"Jhapalish original voice clip",say:"Gulla chilayo re!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jhap16a",ne:"Koi ke bhanne hai?",en:"Jhapalish original voice clip (short cut)",say:"Koi ke bhanne hai?",pitch:0.85,rate:1.05},
 {cat:"jhapzone",tag:"JHAPALISH",clip:"jhap16b",ne:"Keepin it real, vai!",en:"Jhapalish original voice clip (short cut)",say:"Keepin it real, vai!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jhap25a",ne:"Keepin it real!",en:"Jhapalish original voice clip (short cut)",say:"Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"jhap25b",ne:"Le le vai!",en:"Jhapalish original voice clip (short cut)",say:"Le le vai!",pitch:0.85,rate:1.05},
 {cat:"jhapstart",tag:"JHAPALISH",clip:"jhap18a",ne:"Keepin it real!",en:"Jhapalish original voice clip (short cut)",say:"Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jhap18b",ne:"Ha ha ha!",en:"Jhapalish original voice clip (short cut)",say:"Ha ha ha!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"jhap28a",ne:"Aaaa! Keepin it real!",en:"Jhapalish original voice clip (short cut)",say:"Aaaa!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jhap28b",ne:"Aaaa!",en:"Jhapalish original voice clip (short cut)",say:"Aaaa!",pitch:0.85,rate:1.05},
 {cat:"jhapstart",tag:"JHAPALISH",clip:"jhap19a",ne:"Le le vai!",en:"Jhapalish original voice clip (short cut)",say:"Le le vai!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"machhi1",ne:"Machhiki! Keepin it real!",en:"Jhapalish original voice clip",say:"Machhiki!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"machhi2",ne:"Machhiki!",en:"Jhapalish original voice clip",say:"Machhiki!",pitch:0.85,rate:1.1},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"machhi3",ne:"Machhiki! Le le vai!",en:"Jhapalish original voice clip",say:"Machhiki!",pitch:0.85,rate:1.1},
 {cat:"jhappower",tag:"JHAPALISH",clip:"machhi4",ne:"Machhiki! Gulla chilayo re!",en:"Jhapalish original voice clip",say:"Machhiki!",pitch:0.85,rate:1.05},
 {cat:"jhaputh",tag:"JHAPALISH",clip:"jhap28b",ne:"Uth uth uth!",en:"Jhapalish original shout clip",say:"Uth uth uth!",pitch:0.85,rate:1.1},
 {cat:"jhaputh",tag:"JHAPALISH",clip:"jhap8",ne:"Uth uth uth! Ke chha!",en:"Jhapalish original shout clip",say:"Uth uth uth!",pitch:0.85,rate:1.1},
 {cat:"jhapbas",tag:"JHAPALISH",clip:"jhap20",ne:"Bas! Bas!",en:"Jhapalish original shout clip",say:"Bas bas!",pitch:0.85,rate:1.1},
 {cat:"jhapbas",tag:"JHAPALISH",clip:"jhap26",ne:"Bas! Thukka!",en:"Jhapalish original shout clip",say:"Bas!",pitch:0.85,rate:1.1},
 {cat:"jhapdhalki",tag:"JHAPALISH",clip:"jhap2",ne:"Dhalki narakh, dhalki narakh!",en:"Jhapalish original shout clip",say:"Dhalki narakh!",pitch:0.85,rate:1.1},
 {cat:"jhapdhalki",tag:"JHAPALISH",clip:"gulla4",ne:"Dhalki narakh! Gulla chilayo re!",en:"Jhapalish original shout clip",say:"Dhalki narakh!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jhap19b",ne:"Keepin it real!",en:"Jhapalish original voice clip (short cut)",say:"Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jx1",ne:"Keepin it real!",en:"Jhapalish original voice clip (short cut)",say:"Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jx2",ne:"Le le vai!",en:"Jhapalish original voice clip (short cut)",say:"Le le vai!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"jx3",ne:"Thukka!",en:"Jhapalish original voice clip (short cut)",say:"Thukka!",pitch:0.85,rate:1.05},
 {cat:"jhapzone",tag:"JHAPALISH",clip:"jx4",ne:"Saale!",en:"Jhapalish original voice clip (short cut)",say:"Saale!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jx5",ne:"Gulla chilayo re!",en:"Jhapalish original voice clip (short cut)",say:"Gulla chilayo re!",pitch:0.85,rate:1.05},
 {cat:"jhapstart",tag:"JHAPALISH",clip:"jx6",ne:"Machhiki!",en:"Jhapalish original voice clip (short cut)",say:"Machhiki!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jx7",ne:"Ha ha ha!",en:"Jhapalish original voice clip (short cut)",say:"Ha ha ha!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jx9",ne:"Aaaa!",en:"Jhapalish original voice clip (short cut)",say:"Aaaa!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"jx9",ne:"Jhapalish Family!",en:"Jhapalish original voice clip (short cut)",say:"Jhapalish Family!",pitch:0.85,rate:1.05},
 {cat:"jhapzone",tag:"JHAPALISH",clip:"jx10",ne:"Jhapalish Park!",en:"Jhapalish original voice clip (short cut)",say:"Jhapalish Park!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jx11",ne:"Keepin it real!",en:"Jhapalish original voice clip (short cut)",say:"Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhapstart",tag:"JHAPALISH",clip:"jx12",ne:"Le le vai!",en:"Jhapalish original voice clip (short cut)",say:"Le le vai!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jx13",ne:"Thukka!",en:"Jhapalish original voice clip (short cut)",say:"Thukka!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jx15",ne:"Saale!",en:"Jhapalish original voice clip (short cut)",say:"Saale!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"jx15",ne:"Gulla chilayo re!",en:"Jhapalish original voice clip (short cut)",say:"Gulla chilayo re!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jx17",ne:"Ha ha ha!",en:"Jhapalish original voice clip (short cut)",say:"Ha ha ha!",pitch:0.85,rate:1.05},
 {cat:"jhapstart",tag:"JHAPALISH",clip:"jx18",ne:"Aaaa!",en:"Jhapalish original voice clip (short cut)",say:"Aaaa!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jx19",ne:"Jhapalish Family!",en:"Jhapalish original voice clip (short cut)",say:"Jhapalish Family!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jx20",ne:"Jhapalish Park!",en:"Jhapalish original voice clip (short cut)",say:"Jhapalish Park!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"jx21",ne:"Keepin it real!",en:"Jhapalish original voice clip (short cut)",say:"Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhapzone",tag:"JHAPALISH",clip:"jx22",ne:"Le le vai!",en:"Jhapalish original voice clip (short cut)",say:"Le le vai!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jx23",ne:"Thukka!",en:"Jhapalish original voice clip (short cut)",say:"Thukka!",pitch:0.85,rate:1.05},
 {cat:"jhapstart",tag:"JHAPALISH",clip:"jx24",ne:"Saale!",en:"Jhapalish original voice clip (short cut)",say:"Saale!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jx25",ne:"Gulla chilayo re!",en:"Jhapalish original voice clip (short cut)",say:"Gulla chilayo re!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jx26",ne:"Machhiki!",en:"Jhapalish original voice clip (short cut)",say:"Machhiki!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"jx29",ne:"Ha ha ha!",en:"Jhapalish original voice clip (short cut)",say:"Ha ha ha!",pitch:0.85,rate:1.05},
 {cat:"jhapzone",tag:"JHAPALISH",clip:"jx29",ne:"Aaaa!",en:"Jhapalish original voice clip (short cut)",say:"Aaaa!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jx30",ne:"Jhapalish Family!",en:"Jhapalish original voice clip (short cut)",say:"Jhapalish Family!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jx32",ne:"Keepin it real!",en:"Jhapalish original voice clip (short cut)",say:"Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jx33",ne:"Le le vai!",en:"Jhapalish original voice clip (short cut)",say:"Le le vai!",pitch:0.85,rate:1.05},
 {cat:"jhapzone",tag:"JHAPALISH",clip:"jx35",ne:"Saale!",en:"Jhapalish original voice clip (short cut)",say:"Saale!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jx36",ne:"Gulla chilayo re!",en:"Jhapalish original voice clip (short cut)",say:"Gulla chilayo re!",pitch:0.85,rate:1.05},
 {cat:"jhapstart",tag:"JHAPALISH",clip:"jx37",ne:"Machhiki!",en:"Jhapalish original voice clip (short cut)",say:"Machhiki!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jx38",ne:"Ha ha ha!",en:"Jhapalish original voice clip (short cut)",say:"Ha ha ha!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jx39",ne:"Aaaa!",en:"Jhapalish original voice clip (short cut)",say:"Aaaa!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"jx40",ne:"Jhapalish Family!",en:"Jhapalish original voice clip (short cut)",say:"Jhapalish Family!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jx42",ne:"Keepin it real!",en:"Jhapalish original voice clip (short cut)",say:"Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhapstart",tag:"JHAPALISH",clip:"jx43",ne:"Le le vai!",en:"Jhapalish original voice clip (short cut)",say:"Le le vai!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jx44",ne:"Thukka!",en:"Jhapalish original voice clip (short cut)",say:"Thukka!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jx45",ne:"Saale!",en:"Jhapalish original voice clip (short cut)",say:"Saale!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"jx46",ne:"Gulla chilayo re!",en:"Jhapalish original voice clip (short cut)",say:"Gulla chilayo re!",pitch:0.85,rate:1.05},
 {cat:"jhapzone",tag:"JHAPALISH",clip:"jx47",ne:"Machhiki!",en:"Jhapalish original voice clip (short cut)",say:"Machhiki!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jx48",ne:"Ha ha ha!",en:"Jhapalish original voice clip (short cut)",say:"Ha ha ha!",pitch:0.85,rate:1.05},
 {cat:"jhapstart",tag:"JHAPALISH",clip:"jx49",ne:"Aaaa!",en:"Jhapalish original voice clip (short cut)",say:"Aaaa!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jx50",ne:"Jhapalish Family!",en:"Jhapalish original voice clip (short cut)",say:"Jhapalish Family!",pitch:0.85,rate:1.05},
 {cat:"jhappunch",tag:"JHAPALISH",clip:"jx51",ne:"Jhapalish Park!",en:"Jhapalish original voice clip (short cut)",say:"Jhapalish Park!",pitch:0.85,rate:1.05},
 {cat:"jhappower",tag:"JHAPALISH",clip:"jx52",ne:"Keepin it real!",en:"Jhapalish original voice clip (short cut)",say:"Keepin it real!",pitch:0.85,rate:1.05},
 {cat:"jhapzone",tag:"JHAPALISH",clip:"jx53",ne:"Le le vai!",en:"Jhapalish original voice clip (short cut)",say:"Le le vai!",pitch:0.85,rate:1.05},
 {cat:"jhapcrash",tag:"JHAPALISH",clip:"jx54",ne:"Thukka!",en:"Jhapalish original voice clip (short cut)",say:"Thukka!",pitch:0.85,rate:1.05},
 {cat:"jhapstart",tag:"JHAPALISH",clip:"jx55",ne:"Saale!",en:"Jhapalish original voice clip (short cut)",say:"Saale!",pitch:0.85,rate:1.05},
 {cat:"jhapnear",tag:"JHAPALISH",clip:"jx56",ne:"Gulla chilayo re!",en:"Jhapalish original voice clip (short cut)",say:"Gulla chilayo re!",pitch:0.85,rate:1.05}
, {cat:"jhaputh",tag:"JHAPALISH",clip:"jhapalarm1",ne:"Uth! Alarm bajyo!",en:"Jhapalish alarm shout · original record",say:"Uth! Alarm bajyo!",pitch:0.85,rate:1.1}
, {cat:"jhaputh",tag:"JHAPALISH",clip:"jhapalarm2",ne:"Uth uth! Alarm jasto awaz!",en:"Jhapalish alarm shout · original record",say:"Uth uth!",pitch:0.85,rate:1.1}
, {cat:"jhapintro",tag:"JHAPALISH",clip:"jhapalarm1",ne:"Uth! Alarm bajyo, daud suru!",en:"Jhapalish alarm shout · original record",say:"Uth!",pitch:0.85,rate:1.1}
, {cat:"jhapnear",tag:"JHAPALISH",clip:"thuk1",ne:"Thukka!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhaputh",tag:"JHAPALISH",clip:"thuk2",ne:"Thukka!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhappower",tag:"JHAPALISH",clip:"thuk3",ne:"😡 Jhapalish risayo!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhapzone",tag:"JHAPALISH",clip:"thuk4",ne:"Thukka!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhappunch",tag:"JHAPALISH",clip:"thuk5",ne:"😏 Jiskako!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhapcrash",tag:"JHAPALISH",clip:"thuk6",ne:"😡 Angry Jhapalish!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhapintro",tag:"JHAPALISH",clip:"thuk7",ne:"Keepin it real!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhapbas",tag:"JHAPALISH",clip:"thuk8",ne:"Aaaa!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhapnear",tag:"JHAPALISH",clip:"thuk9",ne:"Thukka!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhapzone",tag:"JHAPALISH",clip:"thuk10",ne:"😤 Frustrated!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhappower",tag:"JHAPALISH",clip:"thuk11",ne:"Le le vai!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhapstart",tag:"JHAPALISH",clip:"thuk12",ne:"😂 Haso!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhapdhalki",tag:"JHAPALISH",clip:"thuk13",ne:"Saale!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhapstart",tag:"JHAPALISH",clip:"thuk14",ne:"😡 Angry!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhapcrash",tag:"JHAPALISH",clip:"thuk15",ne:"Gulla chilayo re!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhapintro",tag:"JHAPALISH",clip:"thuk16",ne:"😤 Frustrated!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhapnear",tag:"JHAPALISH",clip:"thuk17",ne:"Machhiki!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhappower",tag:"JHAPALISH",clip:"thuk18",ne:"😄 Maskeko!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhapzone",tag:"JHAPALISH",clip:"thuk19",ne:"Jhapalish Park!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhapstart",tag:"JHAPALISH",clip:"thuk20",ne:"Jhapalish Family!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhapzone",tag:"JHAPALISH",clip:"thuk21",ne:"😡 Angry intro!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhappower",tag:"JHAPALISH",clip:"thuk22",ne:"Thukka!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhapnear",tag:"JHAPALISH",clip:"thuk23",ne:"Keepin it real!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"jhappower",tag:"JHAPALISH",clip:"thuk24",ne:"Saale!",en:"Jhapalish thukka rant · original clip, strong words bleeped",say:"Thukka!",pitch:0.85,rate:1.05}
, {cat:"lovemeet",tag:"LOVE",clip:"love1",ne:"💖 Vauju vetyo!!",en:"Love meet · original clip from Prabin video",say:"Vauju vetyo!",pitch:0.9,rate:1.0}

, {cat:"lovemeet",tag:"LOVE",clip:"love3",ne:"💖 Vauju vetyo!!",en:"Love meet · original clip from Prabin video",say:"Vauju vetyo!",pitch:0.9,rate:1.0}
, {cat:"lovemeet",tag:"LOVE",clip:"love4",ne:"💖 Vauju vetyo!!",en:"Love meet · original clip from Prabin video",say:"Vauju vetyo!",pitch:0.9,rate:1.0}
, {cat:"lovemeet",tag:"LOVE",clip:"love5",ne:"💖 Vauju vetyo!!",en:"Love meet · original clip from Prabin video",say:"Vauju vetyo!",pitch:0.9,rate:1.0}
, {cat:"lovemeet",tag:"LOVE",clip:"love6",ne:"💖 Vauju vetyo!!",en:"Love meet · original clip from Prabin video",say:"Vauju vetyo!",pitch:0.9,rate:1.0}
, {cat:"lovemeet",tag:"LOVE",clip:"love7",ne:"💖 Vauju vetyo!!",en:"Love meet · original clip from Prabin video",say:"Vauju vetyo!",pitch:0.9,rate:1.0}
, {cat:"lovemeet",tag:"LOVE",clip:"love8",ne:"💖 Vauju vetyo!!",en:"Love meet · original clip from Prabin video",say:"Vauju vetyo!",pitch:0.9,rate:1.0}
, {cat:"lovemeet",tag:"LOVE",clip:"love9",ne:"😂 Dai, girlfriend ley xodyo!",en:"Love meet · original clip from Prabin video",say:"Vauju vetyo!",pitch:0.9,rate:1.0}
, {cat:"lovemeet",tag:"LOVE",clip:"love10",ne:"😂 Dai, girlfriend ley xodyo!",en:"Love meet · original clip from Prabin video",say:"Vauju vetyo!",pitch:0.9,rate:1.0}
, {cat:"lovemeet",tag:"LOVE",clip:"love11",ne:"😂 Dai, girlfriend ley xodyo!",en:"Love meet · original clip from Prabin video",say:"Vauju vetyo!",pitch:0.9,rate:1.0}
, {cat:"lovemeet",tag:"LOVE",clip:"love12",ne:"😂 Dai, girlfriend ley xodyo!",en:"Love meet · original clip from Prabin video",say:"Vauju vetyo!",pitch:0.9,rate:1.0}
];
var soundOn=true, subTimer=null;
try{soundOn=localStorage.getItem("jhap_sound")!=="off";}catch(e){}
var audioHidden=false, audioUnlocked=false, audioResumeClip=false, audioResumeEngine=false;
var homeGreetPlayed=false, homeGreetTrying=false;
function audioAllowed(){return soundOn&&!audioHidden&&!document.hidden;}
var MOOD_BY_CAT={jhapcrash:["😤","Frustrated"],jhaparrest:["😡","Angry"],jhappunch:["😡","Angry"],jhappower:["😄","Maskeko"],jhapzone:["😂","Haso"],jhapstart:["🔥","Angry intro"],jhapintro:["🔥","Intro"],jhapgreet:["👋","Greeting"],jhaputh:["⬆️","Uth"],jhapbas:["⬇️","Bas"],jhapdhalki:["↔️","Dhalki"],lovemeet:["💖","Love"],energy:["⚡","Extreme Energy"]};
function showSubtitle(line,durSec){
  var mood=MOOD_BY_CAT[line.cat];
  $("subText").textContent="\u201c"+(mood?mood[0]+" ":"")+line.ne+"\u201d";
  $("subSub").textContent=(mood?mood[1]+" · ":"")+line.en;
  $("subtitle").classList.add("show");
  clearTimeout(subTimer);
  var ms=durSec?Math.max(2800,durSec*1000+1100):4200;
  subTimer=setTimeout(function(){$("subtitle").classList.remove("show");},ms);
}
/* Dialogue manager: a playing dialogue is NEVER hard-cut in the middle.
   Lower/equal priority lines queue and play after it finishes; only a
   higher-priority line (crash/start/user tap) takes over, and then the
   current clip fades out cleanly first. */
var curClip=null, curPrio=0, queuedSpeak=null, clipFadeInt=null, voiceGapTimer=null, lastVoiceEndAt=0;
/* Voice spacing: one clip plays fully (2-5s), then a quiet gap,
   only then the next queued voice. Nothing overlaps or cuts mid-way.
   Prabin's future "uth dhaliraheko chha" record can join jhaputh pool. */
function voiceGapMs(prio){return prio>=3?450:(prio===2?1400:2200+Math.random()*1400);}
function scheduleQueuedSpeak(){
  if(voiceGapTimer||!queuedSpeak||dialoguePlaying())return;
  var q=queuedSpeak, wait=Math.max(0,lastVoiceEndAt+voiceGapMs(q.prio)-performance.now());
  voiceGapTimer=setTimeout(function(){
    voiceGapTimer=null;
    if(queuedSpeak===q&&!dialoguePlaying()){queuedSpeak=null;speak(q.line,q.prio);}
  },wait);
}
/* lazy audio: a clip is only decoded the first time it is actually played,
   then the same element is reused (no re-decode of base64 on every line) */
var clipAudioCache={};
function getClipAudio(name){
  var a=clipAudioCache[name];
  if(!a){a=new Audio();a.preload="auto";a.setAttribute("playsinline","");a.src=VOICE_CLIPS[name];clipAudioCache[name]=a;}
  try{a.pause();a.currentTime=0;a.playbackRate=1;}catch(e){}
  return a;
}
function prewarmClip(name){
  if(!VOICE_CLIPS[name]||clipAudioCache[name])return;
  try{var a=new Audio();a.preload="auto";a.src=VOICE_CLIPS[name];clipAudioCache[name]=a;a.load();}catch(e){}
}
function fadeOutAudio(a,ms,done){
  if(!a){if(done)done();return;}
  var v0=a.volume, t0=performance.now();
  var iv=setInterval(function(){
    var k=(performance.now()-t0)/ms;
    if(k>=1){clearInterval(iv);try{a.pause();a.currentTime=0;a.volume=v0;}catch(e){}if(done)done();}
    else{try{a.volume=v0*(1-k);}catch(e){clearInterval(iv);if(done)done();}}
  },16);
}
function stopClip(fadeMs){
  queuedSpeak=null;if(voiceGapTimer){clearTimeout(voiceGapTimer);voiceGapTimer=null;}
  if(curClip){var a=curClip;curClip=null;curPrio=0;fadeOutAudio(a,fadeMs==null?160:fadeMs);}
}
function dialoguePlaying(){return !!(curClip&&!curClip.paused&&!curClip.ended);}
function startClipNow(line,prio,onStart,onFail,attempt){
  if(!audioAllowed()){showSubtitle(line,0);return false;}
  try{
    var a=getClipAudio(line.clip);
    a.volume=0; curClip=a; curPrio=prio;
    var fadeIn=setInterval(function(){
      if(curClip!==a){clearInterval(fadeIn);return;}
      a.volume=Math.min(1,a.volume+0.14);
      if(a.volume>=1)clearInterval(fadeIn);
    },14);
    a.onloadedmetadata=function(){
      if(curClip===a&&isFinite(a.duration))showSubtitle(line,line.subCap?Math.min(a.duration,line.subCap):a.duration);
    };
    a.onended=function(){
      if(curClip===a){curClip=null;curPrio=0;lastVoiceEndAt=performance.now();}
      scheduleQueuedSpeak();
    };
    showSubtitle(line,0);
    var failed=function(){
      if(curClip!==a)return;
      curClip=null;curPrio=0;
      if(!attempt&&audioAllowed()){
        delete clipAudioCache[line.clip]; /* fresh element: purano decode fail bhako huna sakchha */
        initAudio();
        setTimeout(function(){if(audioAllowed()&&!dialoguePlaying())startClipNow(line,prio,onStart,onFail,1);else if(onFail)onFail();},380);
      }else if(onFail)onFail();
    };
    a.onerror=failed;
    var pr=a.play();
    if(pr&&pr.then)pr.then(function(){if(onStart)onStart();}).catch(failed);
    else if(onStart)onStart();
    return true;
  }catch(e){curClip=null;curPrio=0;return false;}
}
function playClip(name){return startClipNow({clip:name,ne:"",en:""},3);}
var sfxClips={}, heyCdUntil=0, heyTimer=null;
function playSfxClip(name,vol,delay){
  if(!audioAllowed()||!VOICE_CLIPS[name])return;
  var go=function(){
    if(!audioAllowed())return;
    try{
      var cached=clipAudioCache[name];
      var a=(!cached||cached.paused||cached.ended)?getClipAudio(name):new Audio(VOICE_CLIPS[name]);
      a.volume=(vol==null?1:vol);
      if(!sfxClips[name])sfxClips[name]=[];
      sfxClips[name].push(a);
      a.addEventListener("ended",function(){
        var arr=sfxClips[name]||[];var i=arr.indexOf(a);if(i>=0)arr.splice(i,1);
      });
      var pr=a.play(); if(pr&&pr.catch)pr.catch(function(){});
    }catch(e){}
  };
  if(delay)setTimeout(go,delay); else go();
}
function stopSfxClips(){
  for(var k in sfxClips){(sfxClips[k]||[]).forEach(function(a){fadeOutAudio(a,110);});}
  sfxClips={};
}
var engineAudio=null;
function startEngine(){
  if(!audioAllowed()||!VOICE_CLIPS.bike||engineAudio)return;
  try{engineAudio=getClipAudio("bike");engineAudio.loop=true;engineAudio.volume=0;
    var a=engineAudio,pr=a.play();if(pr&&pr.catch)pr.catch(function(){});
    var iv=setInterval(function(){
      if(engineAudio!==a){clearInterval(iv);return;}
      a.volume=Math.min(0.32,a.volume+0.04);
      if(a.volume>=0.32)clearInterval(iv);
    },40);
  }catch(e){engineAudio=null;}
}
function stopEngine(){
  if(engineAudio){var a=engineAudio;engineAudio=null;fadeOutAudio(a,220);}
}
function heyShout(){return true;}
function speak(line,prio,onStart,onFail){
  prio=(prio==null?3:prio);
  if(dialoguePlaying()&&prio<=curPrio&&!(line.clip&&VOICE_CLIPS[line.clip]&&prio>curPrio)){
    if(!queuedSpeak||prio>=queuedSpeak.prio)queuedSpeak={line:line,prio:prio};
    scheduleQueuedSpeak();return;
  }
  if(line.clip&&VOICE_CLIPS[line.clip]&&audioAllowed()){
    if(dialoguePlaying()){
      if(prio>curPrio&&G.mode==="menu"){
        var old=curClip;curClip=null;curPrio=0;
        fadeOutAudio(old,260,function(){startClipNow(line,prio);});
        return;
      }
      if(!queuedSpeak||prio>=queuedSpeak.prio)queuedSpeak={line:line,prio:prio};
      scheduleQueuedSpeak();return;
    }
    if(prio<3&&performance.now()-lastVoiceEndAt<4500){
      if(!queuedSpeak||prio>=queuedSpeak.prio)queuedSpeak={line:line,prio:prio};
      scheduleQueuedSpeak();return;
    }
    startClipNow(line,prio,onStart,onFail);
    return;
  }
  /* Original clips only: missing clip = subtitle only, never AI/TTS voice. */
  showSubtitle(line,0);
}
var voiceListBuilt=false;
function buildVoiceList(){
  if(voiceListBuilt)return;voiceListBuilt=true;
  VOICE_LINES.forEach(function(line,i){
  var b=document.createElement("button");b.className="voiceLine";
  var tagCls=line.tag==="MEME"?"tag meme":(line.tag==="ATTITUDE"?"tag att":(line.tag==="LEGEND"?"tag win":"tag"));
  b.innerHTML='<span class="play">▶</span><span style="flex:1"><b>'+line.ne+'</b><small>'+line.en+'</small></span><span class="'+tagCls+'">'+line.tag+'</span>';
  b.addEventListener("click",function(){initAudio();speak(line);heroSalute();});
  $("voiceList").appendChild(b);
  });
}

/* ================= AUDIO SFX (synthesized) ================= */
var AC=null;
function initAudio(){
  if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
  if(AC&&(AC.state==="suspended"||AC.state==="interrupted")){
    try{var rp=AC.resume();if(rp&&rp.catch)rp.catch(function(){});}catch(e){}
  }
  return AC;
}
var unlockEl=null;
function unlockAudio(){
  if(!soundOn||document.hidden)return;
  audioHidden=false;
  initAudio();
  try{
    if(AC){
      var b=AC.createBuffer(1,1,22050),src=AC.createBufferSource();
      src.buffer=b;src.connect(AC.destination);src.start(0);
    }
  }catch(e){}
  try{
    if(!unlockEl){
      unlockEl=new Audio("data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=");
      unlockEl.preload="auto";unlockEl.volume=0;
    }
    var up=unlockEl.play();
    if(up&&up.then)up.then(function(){try{unlockEl.pause();unlockEl.currentTime=0;}catch(e){}}).catch(function(){});
  }catch(e){}
  audioUnlocked=true;
  if(window.startMusic)startMusic();
}
function suspendAllAudio(){
  if(audioHidden)return;
  audioHidden=true;
  audioResumeClip=!!(curClip&&!curClip.paused&&!curClip.ended);
  if(curClip){try{curClip.pause();}catch(e){}}
  for(var k in sfxClips){(sfxClips[k]||[]).forEach(function(a){try{a.pause();}catch(e){}});}
  sfxClips={};
  audioResumeEngine=!!(engineAudio&&!engineAudio.paused);
  if(engineAudio){try{engineAudio.pause();}catch(e){}}
  if(window.pauseSongAudio)pauseSongAudio();
  if(musicTimer){clearTimeout(musicTimer);musicTimer=null;}
  musicStarted=false;
  if(AC&&AC.state==="running"){try{var sp=AC.suspend();if(sp&&sp.catch)sp.catch(function(){});}catch(e){}}
  if(window.G&&(G.mode==="playing"||G.mode==="countdown")){
    G.resumeMode=G.mode;G.mode="paused";
    var pp=document.getElementById("pausePanel");if(pp)pp.classList.add("open");
  }
}
function resumeAllAudio(){
  if(document.hidden)return;
  audioHidden=false;
  if(!soundOn||!audioUnlocked)return;
  initAudio();
  if(window.G&&G.mode==="paused")return;
  if(audioResumeClip&&curClip){
    audioResumeClip=false;
    try{var cp=curClip.play();if(cp&&cp.catch)cp.catch(function(){});}catch(e){}
  }
  if(audioResumeEngine&&engineAudio&&window.G&&G.bikeT>0){
    audioResumeEngine=false;
    try{var ep=engineAudio.play();if(ep&&ep.catch)ep.catch(function(){});}catch(e){}
  }
  if(window.startMusic)startMusic();
}
["pointerdown","touchend","click","keydown"].forEach(function(ev){
  document.addEventListener(ev,function(e){
    var t=e.target;
    var btn=t&&t.closest?t.closest("#soundBtn"):null;
    if(btn&&soundOn)return; /* this tap turns sound OFF: do not start anything */
    unlockAudio();
    var startBtn=t&&t.closest?t.closest("#startBtn,#againBtn"):null;
    if(startBtn)return; /* Play tap: game intro voice will play instead */
    if(e.type==="keydown"&&e.key==="Enter")return;
    tryHomeSound();
  },{capture:true,passive:true});
});
/* Home screen sound: Jhapalish greeting (original clip) + low background song.
   Autoplay is tried on load; if the browser blocks it, the first tap/click/key
   anywhere plays it immediately. No AI voice, no overlap (song ducks). */
function tryHomeSound(){
  if(homeGreetPlayed||homeGreetTrying||!soundOn||document.hidden||audioHidden)return;
  if(window.G&&G.mode!=="menu")return;
  if(dialoguePlaying())return;
  var pool=VOICE_LINES.filter(function(l){return l.cat==="jhapgreet"&&VOICE_CLIPS[l.clip];});
  if(!pool.length){
    if(window.__loadAudioCore)window.__loadAudioCore();
    if((window._homeRetry=(window._homeRetry||0)+1)<=4)setTimeout(tryHomeSound,1600);
    return;
  }
  homeGreetTrying=true;
  initAudio();
  startMusic();
  speak(pool[0],3,
    function(){homeGreetPlayed=true;homeGreetTrying=false;try{heroSalute();}catch(e){}},
    function(){homeGreetTrying=false;try{$("subtitle").classList.remove("show");}catch(e){}if((window._homeRetry=(window._homeRetry||0)+1)<=3)setTimeout(tryHomeSound,1400);});
}
document.addEventListener("visibilitychange",function(){
  if(document.hidden)suspendAllAudio();else resumeAllAudio();
});
window.addEventListener("pagehide",suspendAllAudio);
window.addEventListener("blur",function(){if(document.hidden)suspendAllAudio();});
window.addEventListener("focus",resumeAllAudio);
window.addEventListener("pageshow",resumeAllAudio);
function tone(freq,dur,type,vol,slideTo,delay){
  if(!AC||!audioAllowed())return;
  var t=AC.currentTime+(delay||0);
  var o=AC.createOscillator(),g=AC.createGain();
  o.type=type||"sine";o.frequency.setValueAtTime(freq,t);
  if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
  g.gain.setValueAtTime((vol||0.15)*(dialoguePlaying()?0.32:1),t);
  g.gain.exponentialRampToValueAtTime(0.001,t+dur);
  o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+0.02);
}
function sfx(name){
  if(!audioAllowed())return; initAudio(); if(!AC)return;
  if(name==="coin"){var cp=1+Math.min((window.G?G.combo:1)-1,4)*0.09;tone(1320*cp,0.09,"sine",0.11);tone(1760*cp,0.14,"sine",0.11,null,0.06);}
  else if(name==="jump"){tone(320,0.22,"sine",0.14,720);}
  else if(name==="slide"){tone(500,0.2,"triangle",0.1,180);}
  else if(name==="swipe"){tone(700,0.1,"triangle",0.07,1100);}
  else if(name==="power"){tone(523,0.14,"square",0.08);tone(659,0.14,"square",0.08,null,0.1);tone(784,0.22,"square",0.09,null,0.2);}
  else if(name==="crash"){tone(140,0.45,"sawtooth",0.22,45);tone(90,0.5,"square",0.16,38,0.03);}
  else if(name==="shield"){tone(880,0.3,"sine",0.16,440);}
  else if(name==="count"){tone(660,0.14,"square",0.1);}
  else if(name==="go"){tone(990,0.35,"square",0.12);}
  else if(name==="click"){tone(900,0.06,"triangle",0.08);}
  else if(name==="step"){tone(95,0.07,"sine",0.05,55);}
  else if(name==="step2"){tone(82,0.07,"sine",0.045,48);}
  else if(name==="land"){tone(120,0.14,"sine",0.13,50);tone(70,0.16,"triangle",0.1,40,0.02);}
  else if(name==="love"){tone(659,0.42,"sine",0.16,null,0);tone(784,0.42,"sine",0.16,null,0.18);tone(988,0.42,"sine",0.16,null,0.36);tone(1319,0.46,"sine",0.17,null,0.54);}
  else if(name==="combo"){tone(784,0.1,"square",0.07);tone(988,0.1,"square",0.07,null,0.08);tone(1319,0.18,"square",0.08,null,0.16);}
  else if(name==="break"){tone(220,0.2,"sawtooth",0.14,60);tone(140,0.28,"square",0.12,45,0.03);}
  else if(name==="pause"){tone(520,0.12,"triangle",0.09,380);}
  else if(name==="resume"){tone(380,0.12,"triangle",0.09,640);}
  else if(name==="sting"){tone(392,0.16,"square",0.07);tone(523,0.16,"square",0.07,null,0.12);tone(659,0.16,"square",0.07,null,0.24);tone(784,0.34,"square",0.09,null,0.36);}
  else if(name==="victory"){var vn=[523,659,784,1047,784,1047];for(var vi=0;vi<vn.length;vi++)tone(vn[vi],0.22,"square",0.08,null,vi*0.14);}
  else if(name==="zone"){tone(440,0.2,"triangle",0.1,660);tone(660,0.3,"triangle",0.1,880,0.14);}
  else if(name==="wheelie"){tone(180,0.4,"sawtooth",0.06,420);}
  else if(name==="horn"){tone(370,0.14,"triangle",0.02);tone(466,0.14,"triangle",0.016,null,0.02);}
  else if(name==="traffic"){
    try{var tb=AC.createBuffer(1,AC.sampleRate*0.7,AC.sampleRate),td=tb.getChannelData(0);
    for(var ti2=0;ti2<td.length;ti2++){var env=Math.sin(Math.PI*ti2/td.length);td[ti2]=(Math.random()*2-1)*env*env;}
    var ts=AC.createBufferSource();ts.buffer=tb;
    var tf=AC.createBiquadFilter();tf.type="lowpass";
    tf.frequency.setValueAtTime(420,AC.currentTime);
    tf.frequency.exponentialRampToValueAtTime(180,AC.currentTime+0.7);
    var tg=AC.createGain();tg.gain.value=0.055;
    ts.connect(tf);tf.connect(tg);tg.connect(AC.destination);ts.start();}catch(e){}
  }
  else if(name==="siren"){for(var si=0;si<6;si++){tone(si%2?880:660,0.16,"triangle",0.055,null,si*0.17);}}
  else if(name==="boom"){tone(120,0.5,"sawtooth",0.26,32);tone(64,0.65,"sine",0.3,28,0.01);tone(240,0.22,"square",0.14,50,0.01);
    try{var nb=AC.createBuffer(1,AC.sampleRate*0.35,AC.sampleRate),nd=nb.getChannelData(0);
    for(var ni=0;ni<nd.length;ni++)nd[ni]=(Math.random()*2-1)*Math.pow(1-ni/nd.length,2.2);
    var ns=AC.createBufferSource();ns.buffer=nb;var nf=AC.createBiquadFilter();nf.type="lowpass";nf.frequency.value=900;
    var ng=AC.createGain();ng.gain.value=0.5;ns.connect(nf);nf.connect(ng);ng.connect(AC.destination);ns.start();}catch(e){}}
  else if(name==="jetpack"){tone(160,0.7,"sawtooth",0.07,520);tone(320,0.7,"triangle",0.06,880,0.05);}
  else if(name==="bell"){tone(1568,0.35,"sine",0.09);tone(2093,0.3,"sine",0.06,null,0.09);}
  else if(name==="drink"){
    try{var db=AC.createBuffer(1,AC.sampleRate*0.55,AC.sampleRate),dd=db.getChannelData(0);
    for(var di=0;di<dd.length;di++)dd[di]=(Math.random()*2-1)*Math.pow(1-di/dd.length,1.4)*0.8;
    var ds=AC.createBufferSource();ds.buffer=db;
    var df=AC.createBiquadFilter();df.type="highpass";df.frequency.value=2600;
    var dg=AC.createGain();dg.gain.value=0.16;
    ds.connect(df);df.connect(dg);dg.connect(AC.destination);ds.start();}catch(e){}
    tone(520,0.16,"sine",0.13,240,0.32);tone(430,0.16,"sine",0.13,190,0.5);tone(760,0.2,"triangle",0.1,980,0.72);
  }
  else if(name==="clang"){tone(1240,0.28,"square",0.06,620);tone(1860,0.2,"triangle",0.05,930,0.03);tone(220,0.3,"sawtooth",0.1,90,0.02);}
}
/* ---- background songs: clean Jhapalish song/beat rotation, low + ducked ---- */
var SONG_CLIPS={};
var musicGain=null,musicTimer=null,musicStep=0,musicStarted=false;
var songAudio=null,songName=null,songBag=[],songTimer=null,songWanted=false;
var songNextAudio=null,songNextName=null,songCrossfading=false;
function songNames(){return Object.keys(SONG_CLIPS);}
function nextSongName(){
  var names=songNames();if(!names.length)return null;
  if(!songBag.length){
    songBag=names.slice();
    for(var i=songBag.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=songBag[i];songBag[i]=songBag[j];songBag[j]=tmp;}
    if(songBag.length>1&&songBag[songBag.length-1]===songName){
      var t=songBag[0];songBag[0]=songBag[songBag.length-1];songBag[songBag.length-1]=t;
    }
  }
  return songBag.pop();
}
function songTargetVolume(){
  if(!audioAllowed()||(window.G&&G.mode==="paused"))return 0;
  return dialoguePlaying()?0.03:0.24;
}
function songVolumeTick(){
  songTimer=null;
  if(!songAudio||!songWanted)return;
  if(!audioAllowed()||(window.G&&G.mode==="paused")){try{songAudio.pause();}catch(e){}return;}
  var target=songTargetVolume();
  var remain=(songAudio.duration&&isFinite(songAudio.duration))?(songAudio.duration-songAudio.currentTime):99;
  if(remain<1.4&&songNextAudio&&!songCrossfading&&audioAllowed()&&!(window.G&&G.mode==="paused")){
    songCrossfading=true;
    var oldA=songAudio,oldName=songName;
    songAudio=songNextAudio;songName=songNextName;songNextAudio=null;songNextName=null;
    try{songAudio.volume=0.001;var np=songAudio.play();if(np&&np.catch)np.catch(function(){});}catch(e){}
    var fadeIv=setInterval(function(){
      try{oldA.volume=Math.max(0,oldA.volume-0.03);}catch(e){}
      if(oldA.volume<=0.01||oldA.ended){clearInterval(fadeIv);try{oldA.pause();}catch(e){}songCrossfading=false;}
    },80);
    prepareNextSong();
  }
  try{songAudio.volume+=(target-songAudio.volume)*0.55;}catch(e){}
  songTimer=setTimeout(songVolumeTick,120);
}
function prepareNextSong(){
  if(songNextAudio||!songNames().length)return;
  var name=nextSongName();if(!name)return;
  songNextName=name;
  try{songNextAudio=new Audio();songNextAudio.preload="auto";songNextAudio.src=SONG_CLIPS[name];songNextAudio.volume=0.001;
    songNextAudio.onended=function(){if(songAudio===this){songAudio=null;if(songWanted&&audioAllowed()&&!(window.G&&G.mode==="paused"))playNextSong();}};
    songNextAudio.load();
  }catch(e){songNextAudio=null;songNextName=null;}
}
function playNextSong(){
  if(!songWanted||!audioAllowed())return;
  if(songNextAudio){songAudio=songNextAudio;songName=songNextName;songNextAudio=null;songNextName=null;}
  else{
    var name=nextSongName();if(!name)return;
    songName=name;
    try{
      songAudio=new Audio();songAudio.preload="auto";songAudio.src=SONG_CLIPS[name];
      songAudio.volume=0.001;
      songAudio.onended=function(){
        if(songAudio===this)songAudio=null;
        if(songWanted&&audioAllowed()&&!(window.G&&G.mode==="paused"))playNextSong();
      };
    }catch(e){songAudio=null;return;}
  }
  try{
    var pr=songAudio.play();
    if(pr&&pr.catch)pr.catch(function(){
      if((window._songRetry=(window._songRetry||0)+1)<=5)
        setTimeout(function(){if(songWanted&&audioAllowed()&&songAudio&&songAudio.paused)playNextSong();},900);
    });
    if(songTimer)clearTimeout(songTimer);
    songTimer=setTimeout(songVolumeTick,60);
    prepareNextSong();
  }catch(e){songAudio=null;}
}
function startSongRotation(forceNext){
  if(!audioAllowed())return;
  songWanted=true;musicStarted=true;
  if(!songNames().length)return;
  if(window.G&&G.mode==="paused")return;
  if(forceNext&&songAudio){
    try{songAudio.pause();}catch(e){}
    songAudio=null;
  }
  if(songAudio&&!songAudio.ended){
    if(songAudio.paused){
      try{var pr=songAudio.play();if(pr&&pr.catch)pr.catch(function(){});}catch(e){}
    }
    if(!songTimer)songTimer=setTimeout(songVolumeTick,60);
    return;
  }
  playNextSong();
}
function pauseSongAudio(){
  if(songTimer){clearTimeout(songTimer);songTimer=null;}
  if(songAudio){try{songAudio.pause();}catch(e){}}
  if(songNextAudio){try{songNextAudio.pause();}catch(e){}}
}
function stopSongAudio(){
  songWanted=false;musicStarted=false;pauseSongAudio();
  if(songAudio){try{songAudio.currentTime=0;}catch(e){}}
  songNextAudio=null;songNextName=null;songCrossfading=false;
}
function startMusic(forceNext){startSongRotation(!!forceNext);}
function stopMusic(){
  stopSongAudio();
  if(musicTimer){clearTimeout(musicTimer);musicTimer=null;}
}
/* ================= GRAPHICS SETTING (Low/High, auto + saved) ================= */
var GFX=(function(){
  var saved=null;
  try{saved=localStorage.getItem("jhap_gfx");}catch(e){}
  var cores=navigator.hardwareConcurrency||4;
  var mem=navigator.deviceMemory||(window.innerWidth<=900?4:8);
  var dpr=window.devicePixelRatio||1;
  var coarse=!!(window.matchMedia&&matchMedia("(pointer:coarse)").matches);
  var mobile=window.innerWidth<=900||coarse;
  var weak=(cores<=4||mem<=4);
  /* Redmi 15C jasto kamjor phone: sano screen + coarse pointer */
  var weakPhone=coarse&&Math.min(window.innerWidth,window.innerHeight)<=820&&(weak||mem<=6);
  var strong=(!mobile&&cores>=8&&mem>=8&&dpr<=2.5);
  /* phone sadhai LOW bata suru (FPS ramro bhaye AUTO afai badhchha),
     kamjor laptop LOW, normal laptop MEDIUM, baliyo desktop HIGH */
  var startLevel=(mobile||weak)?0:(strong?2:1);
  var mode=(saved==="low"||saved==="high"||saved==="auto")?saved:"auto";
  if(weakPhone&&mode==="high")mode="auto"; /* kamjor phone ma saved HIGH le lag garchha */
  var level=mode==="low"?0:mode==="high"?2:startLevel;
  if(mobile&&level>1)level=1;
  return {mode:mode,auto:mode==="auto",level:level,low:level===0,startLevel:startLevel,mobile:mobile,weakPhone:weakPhone,
          prCap:1,particleK:1,trafficK:1,trafficMax:3,fps:0,_down:0,_up:0,_cool:0};
})();
var GFX_LEVELS=[
  {name:"LOW",   pr:0.75, shadow:0,    fog:70,  particleK:0.12,trafficK:2.6,trafficMax:1,segView:64},
  {name:"MEDIUM",pr:1.25, shadow:1024, fog:106, particleK:0.5, trafficK:1.45,trafficMax:2,segView:98},
  {name:"HIGH",  pr:1.75, shadow:1536, fog:148, particleK:1,   trafficK:1,   trafficMax:3,segView:999}
];
function gfxLevelName(){return GFX_LEVELS[GFX.level].name;}
function applyGraphics(save){
  if(GFX.mode==="low")GFX.level=0;
  else if(GFX.mode==="high")GFX.level=2;
  GFX.auto=GFX.mode==="auto";
  var L=GFX_LEVELS[GFX.level];
  GFX.low=GFX.level===0;
  GFX.prCap=Math.min(window.devicePixelRatio||1,L.pr);
  GFX.particleK=L.particleK;GFX.segView=L.segView;
  GFX.trafficK=L.trafficK;
  GFX.trafficMax=L.trafficMax;
  document.body.classList.toggle("lowgfx",GFX.low);
  if(save){try{localStorage.setItem("jhap_gfx",GFX.mode);}catch(e){}}
  document.querySelectorAll(".gfx").forEach(function(b){
    b.classList.toggle("sel",b.getAttribute("data-gfx")===GFX.mode);
  });
  var ga=$("gfxAuto");if(ga)ga.textContent=GFX.auto?("AUTO · "+gfxLevelName()):gfxLevelName();
  window.__gfx={mode:GFX.mode,level:GFX.level,levelName:gfxLevelName(),fps:Math.round(GFX.fps||0),pixelRatio:window.renderer?renderer.getPixelRatio():GFX.prCap};
  if(window.renderer){
    renderer.setPixelRatio(GFX.prCap);
    renderer.setSize(window.innerWidth,window.innerHeight);
    var wantShadow=L.shadow>0;
    if(renderer.shadowMap.enabled!==wantShadow){
      renderer.shadowMap.enabled=wantShadow;
      scene.traverse(function(o){if(o.material)o.material.needsUpdate=true;});
    }
    sun.castShadow=wantShadow;
    var sm=window.innerWidth<720?Math.min(L.shadow,1024):L.shadow;
    if(wantShadow&&sun.shadow.mapSize.x!==sm){
      sun.shadow.mapSize.set(sm,sm);
      if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null;}
    }
    scene.fog.far=L.fog;
    window.__gfx.pixelRatio=renderer.getPixelRatio();
  }
}
/* dynamic quality: FPS herera AUTO ma level ghataune/badhau ne */
function dynamicQuality(fps){
  GFX.fps=fps;
  if(window.__gfx){window.__gfx.fps=Math.round(fps);}
  if(!GFX.auto)return;
  var now=performance.now();
  if(now<GFX._cool)return;
  if(fps<48&&GFX.level>0){
    GFX._down++;GFX._up=0;
    if(GFX._down>=1){GFX.level--;GFX._down=0;GFX._cool=now+5000;applyGraphics(false);}
  }else if(fps>57&&GFX.level<(GFX.mobile?1:2)){
    GFX._up++;GFX._down=0;
    if(GFX._up>=(GFX.weakPhone?14:6)){GFX.level++;GFX._up=0;GFX._cool=now+12000;applyGraphics(false);}
  }else{GFX._down=0;GFX._up=0;}
}

/* ================= THREE SETUP ================= */
var renderer=(function(){
  var mobile=window.innerWidth<=900;
  var tries=[
    {antialias:GFX.level>=2&&!mobile,powerPreference:mobile?"default":"high-performance",failIfMajorPerformanceCaveat:false,stencil:false,alpha:false,preserveDrawingBuffer:false},
    {antialias:false,powerPreference:"default",failIfMajorPerformanceCaveat:false,stencil:false,alpha:false,preserveDrawingBuffer:false},
    {antialias:false,powerPreference:"low-power",failIfMajorPerformanceCaveat:false,stencil:false,depth:true,alpha:false,preserveDrawingBuffer:false}
  ];
  for(var i=0;i<tries.length;i++){
    try{var r=new THREE.WebGLRenderer(tries[i]);if(r&&r.getContext())return r;}catch(e){}
  }
  window.__webglFail=true;
  document.body.classList.add("no-webgl");
  var box=document.getElementById("glFail");
  var retried=0;try{retried=+sessionStorage.getItem("jhap_gl_retry")||0;}catch(e){}
  if(box){
    box.style.display="grid";
    if(retried<1){
      box.querySelector("p").textContent="Graphics load huna sakena, afai feri try gardai chha...";
      try{sessionStorage.setItem("jhap_gl_retry","1");}catch(e){}
      setTimeout(function(){location.reload();},900);
    }
  }
  throw new Error("WebGL unavailable");
})();
try{sessionStorage.removeItem("jhap_gl_retry");}catch(e){}
window.renderer=renderer;
renderer.domElement.addEventListener("webglcontextlost",function(e){
  e.preventDefault();window.__glLost=true;
  var t=document.getElementById("glToast");if(t)t.style.display="block";
},false);
renderer.domElement.addEventListener("webglcontextrestored",function(){
  window.__glLost=false;
  var t=document.getElementById("glToast");if(t)t.style.display="none";
  try{scene.traverse(function(o){if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(function(m){m.needsUpdate=true;});}});}catch(e){}
  try{renderer.setSize(window.innerWidth,window.innerHeight);}catch(e){}
},false);
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,GFX.prCap));
renderer.setSize(window.innerWidth,window.innerHeight);
renderer.shadowMap.enabled=!GFX.low;
renderer.shadowMap.type=THREE.PCFShadowMap;
renderer.outputEncoding=THREE.sRGBEncoding;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.13;
$("scene").appendChild(renderer.domElement);

var scene=new THREE.Scene();
scene.background=new THREE.Color(0x87b5dd);
scene.fog=new THREE.Fog(0xbcd3e8,52,148);
var camera=new THREE.PerspectiveCamera(58,window.innerWidth/window.innerHeight,0.1,400);

var hemi=new THREE.HemisphereLight(0xd8ecff,0x7a6248,0.88);scene.add(hemi);
var sun=new THREE.DirectionalLight(0xffe7bd,1.85);
sun.position.set(18,30,14);sun.castShadow=true;
sun.castShadow=!GFX.low;
sun.shadow.mapSize.set(1024,1024);
sun.shadow.camera.left=-16;sun.shadow.camera.right=16;sun.shadow.camera.top=20;sun.shadow.camera.bottom=-10;
sun.shadow.camera.far=70;sun.shadow.bias=-0.0004;
scene.add(sun);scene.add(sun.target);
applyGraphics(false);
var rim=new THREE.DirectionalLight(0xffd75e,0.52);rim.position.set(-10,12,-20);scene.add(rim);

var _matCache={},_geoCache={};
function mat(color,rough,metal){
  var k=color+"|"+(rough==null?0.75:rough)+"|"+(metal||0);
  if(!_matCache[k])_matCache[k]=new THREE.MeshStandardMaterial({color:color,roughness:rough==null?0.75:rough,metalness:metal||0});
  return _matCache[k];
}
function _geo(k,make){if(!_geoCache[k])_geoCache[k]=make();return _geoCache[k];}
function box(w,h,d,color,rough,metal){var m=new THREE.Mesh(_geo("b"+w+","+h+","+d,function(){return new THREE.BoxGeometry(w,h,d);}),mat(color,rough,metal));m.receiveShadow=true;return m;}
function cyl(rt,rb,h,color,seg){seg=seg||12;var m=new THREE.Mesh(_geo("c"+rt+","+rb+","+h+","+seg,function(){return new THREE.CylinderGeometry(rt,rb,h,seg);}),mat(color,0.7));m.receiveShadow=true;return m;}
function sph(r,color){var m=new THREE.Mesh(_geo("s"+r,function(){return new THREE.SphereGeometry(r,14,10);}),mat(color,0.6));return m;}
/* merge many small coloured parts into ONE mesh (1 draw call) */
function mergedMesh(parts,material){
  var pos=[],nor=[],col=[],uv=[];
  var nm=new THREE.Matrix3(),v=new THREE.Vector3(),c=new THREE.Color();
  parts.forEach(function(p){
    var g=p.geo.index?p.geo.toNonIndexed():p.geo;
    nm.getNormalMatrix(p.mtx);
    var pa=g.attributes.position,na=g.attributes.normal,ua=g.attributes.uv;
    c.setHex(p.color==null?0xffffff:p.color);
    for(var i=0;i<pa.count;i++){
      v.fromBufferAttribute(pa,i).applyMatrix4(p.mtx);pos.push(v.x,v.y,v.z);
      v.fromBufferAttribute(na,i).applyMatrix3(nm).normalize();nor.push(v.x,v.y,v.z);
      col.push(c.r,c.g,c.b);
      if(ua)uv.push(ua.getX(i),ua.getY(i));else uv.push(0,0);
    }
    if(g!==p.geo)g.dispose();
  });
  var geo=new THREE.BufferGeometry();
  geo.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute("normal",new THREE.Float32BufferAttribute(nor,3));
  geo.setAttribute("color",new THREE.Float32BufferAttribute(col,3));
  geo.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));
  return new THREE.Mesh(geo,material);
}
function _mtx(x,y,z,rx,ry,rz,sx,sy,sz){
  var m=new THREE.Matrix4(),q=new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,rz||0));
  m.compose(new THREE.Vector3(x,y,z),q,new THREE.Vector3(sx==null?1:sx,sy==null?1:sy,sz==null?1:sz));
  return m;
}

function canvasTex(w,h,draw){
  var c=document.createElement("canvas");c.width=w;c.height=h;
  draw(c.getContext("2d"),w,h);
  var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=2;return t;
}

/* ---- sky, mountains, clouds ---- */
(function(){
  var skyTex=canvasTex(64,512,function(g,w,h){
    var gr=g.createLinearGradient(0,0,0,h);
    gr.addColorStop(0,"#2563a8");gr.addColorStop(0.5,"#6fa8d8");gr.addColorStop(0.82,"#cfe4f2");gr.addColorStop(1,"#f6e3c2");
    g.fillStyle=gr;g.fillRect(0,0,w,h);
  });
  window._skyMat=new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false});
  var sky=new THREE.Mesh(new THREE.SphereGeometry(320,24,16),window._skyMat);
  scene.add(sky);
  // Himalayas
  var mParts=[],coneGeo=new THREE.ConeGeometry(1,1,5);
  for(var i=0;i<9;i++){
    var hgt=rand(26,52), rad=rand(22,40);
    var px=-150+i*38+rand(-8,8), pz=-185-rand(0,40), ry=rand(0,3);
    mParts.push({geo:coneGeo,color:i%2?0x7d93ad:0xf4f8fc,mtx:_mtx(px,hgt/2-4,pz,0,ry,0,rad,hgt,rad)});
    mParts.push({geo:coneGeo,color:0xf4f8fc,mtx:_mtx(px,hgt-4-hgt*0.21,pz,0,ry,0,rad*0.42,hgt*0.42,rad*0.42)});
  }
  scene.add(mergedMesh(mParts,new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.95})));
  // clouds
  window._clouds=[];
  var cloudMat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.88,fog:false});
  var cloudGeo=new THREE.SphereGeometry(1,10,8);
  for(var c=0;c<12;c++){
    var parts=[];
    for(var s2=0;s2<4;s2++){var r=rand(2.2,4.2);parts.push({geo:cloudGeo,mtx:_mtx(s2*3-4.5,rand(-0.6,0.6),rand(-1,1),0,0,0,r,r*0.55,r)});}
    var cl=mergedMesh(parts,cloudMat);
    cl.position.set(rand(-90,90),rand(34,58),rand(-160,-40));
    scene.add(cl);window._clouds.push(cl);
  }
  window._birds=[];
  var birdMat=new THREE.MeshBasicMaterial({color:0x243447,side:THREE.DoubleSide,fog:false});
  for(var bd=0;bd<7;bd++){
    var bird=new THREE.Group();
    [-1,1].forEach(function(sd){
      var wing=new THREE.Mesh(new THREE.PlaneGeometry(1.15,0.3),birdMat);
      wing.geometry.translate(sd*0.57,0,0);
      wing.rotation.z=sd*0.4;bird.add(wing);
    });
    bird.position.set(rand(-70,70),rand(24,38),rand(-130,-60));
    bird.userData={speed:rand(2.2,4),phase:rand(0,6)};
    scene.add(bird);window._birds.push(bird);
  }
})();

/* ---- ground / road ---- */
var roadTex=canvasTex(512,512,function(g,w,h){
  g.fillStyle="#4a4d52";g.fillRect(0,0,w,h);
  for(var i=0;i<2600;i++){g.fillStyle="rgba("+(Math.random()<0.5?"255,255,255":"0,0,0")+","+rand(0.03,0.1)+")";g.fillRect(rand(0,w),rand(0,h),2,2);}
  g.fillStyle="#f7c948";g.fillRect(6,0,7,h);g.fillRect(w-13,0,7,h);
  g.fillStyle="#f2f2f2";
  [w/3,2*w/3].forEach(function(x){for(var y=0;y<h;y+=128)g.fillRect(x-4,y,8,64);});
});
roadTex.wrapS=roadTex.wrapT=THREE.RepeatWrapping;roadTex.repeat.set(1,26);
var road=new THREE.Mesh(new THREE.PlaneGeometry(9.6,260),new THREE.MeshStandardMaterial({map:roadTex,roughness:0.94}));
road.rotation.x=-Math.PI/2;road.position.z=-105;road.receiveShadow=true;scene.add(road);
[-1,1].forEach(function(side){
  var walk=box(3.4,0.22,260,0x9a958c,0.95);walk.position.set(side*6.5,0.11,-105);walk.castShadow=false;scene.add(walk);
  var grass=box(60,0.1,260,0x6f9e57,1);grass.position.set(side*38,-0.06,-105);grass.castShadow=false;scene.add(grass);
});

/* ---- Kathmandu street segments ---- */
var SHOP_SIGNS=[
 ["चिया पसल","#b91c1c"],["मोमो घर","#c2410c"],["किराना पसल","#166534"],["सिनेमा हल","#6d28d9"],
 ["होटल हिमाल","#0e7490"],["फार्मेसी","#15803d"],["किताब पसल","#92400e"],["मोबाइल सेन्टर","#1d4ed8"],
 ["मिठाई भण्डार","#be185d"],["टेलरिङ","#0f766e"],["राजेश सैलुन","#111827"],["महानायक क्याफे","#7c2d12"]
];
var BUILDING_COLORS=[0xe8dcc8,0xd9b48f,0xc96f4a,0xa8c3a0,0x9db8d2,0xe3c878,0xd8a7b1,0xb5a642,0xcfd8dc,0xe0a458];
var facadeCache={};
function facadeTex(signIdx,colorHex){
  var key=signIdx+"_"+colorHex;
  if(facadeCache[key])return facadeCache[key];
  var sign=SHOP_SIGNS[signIdx%SHOP_SIGNS.length];
  var t=canvasTex(192,288,function(g,w,h){
    g.fillStyle=colorHex;g.fillRect(0,0,w,h);
    g.fillStyle="rgba(0,0,0,0.08)";for(var y=0;y<h;y+=26)g.fillRect(0,y,w,2);
    // windows upper floors
    for(var r=0;r<3;r++)for(var c=0;c<3;c++){
      var x=24+c*76,y2=26+r*72;
      g.fillStyle="#5b3a24";g.fillRect(x-3,y2-3,52,58);
      g.fillStyle=Math.random()<0.35?"#ffe9a8":"#2c4a66";g.fillRect(x,y2,46,52);
      g.fillStyle="rgba(255,255,255,0.35)";g.fillRect(x+4,y2+4,14,44);
      g.fillStyle="#5b3a24";g.fillRect(x+21,y2,4,52);
    }
    // signboard
    g.fillStyle=sign[1];g.fillRect(0,248,w,52);
    g.fillStyle="#ffffff";g.font="bold 34px sans-serif";g.textAlign="center";g.textBaseline="middle";
    g.fillText(sign[0],w/2,276);
    // shopfront: shutter + door + goods
    g.fillStyle="#374151";g.fillRect(14,308,120,76);
    g.fillStyle="#6b7280";for(var s=0;s<7;s++)g.fillRect(14,314+s*10,120,4);
    g.fillStyle="#3f2a18";g.fillRect(152,308,46,76);
    g.fillStyle="#f5b921";g.beginPath();g.arc(190,348,4,0,7);g.fill();
    var cols=["#e63946","#f5b921","#37c978","#1e9bd7","#ff7b54"];
    for(var k=0;k<5;k++){g.fillStyle=cols[k];g.fillRect(206,312+k*14,36,10);}
  });
  facadeCache[key]=t;return t;
}
function makeBuilding(side){
  var grp=new THREE.Group();
  var hgt=rand(8,15), wid=rand(6.4,7.6);
  var color=pick(BUILDING_COLORS);
  var hex="#"+color.toString(16).padStart(6,"0");
  var ftex=facadeTex(Math.floor(rand(0,SHOP_SIGNS.length)),hex);
  var body=new THREE.Mesh(_geo("bd"+hgt.toFixed(2)+","+wid.toFixed(2),function(){return new THREE.BoxGeometry(7,hgt,wid);}),mat(color,0.9));
  body.receiveShadow=true;
  body.position.set(side*3.5,hgt/2,0);grp.add(body);
  var wallM=new THREE.MeshStandardMaterial({map:ftex,roughness:0.9});
  var facade=new THREE.Mesh(_geo("fc"+hgt.toFixed(2)+","+wid.toFixed(2),function(){return new THREE.PlaneGeometry(wid,hgt);}),wallM);
  facade.rotation.y=side<0?Math.PI/2:-Math.PI/2;
  facade.position.set(side*3.5-side*3.53,hgt/2,0);grp.add(facade);
  if(!window._bldgMat)window._bldgMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.9});
  var extras=mergedMesh([
    {geo:_geo("roof"+wid.toFixed(2),function(){return new THREE.BoxGeometry(7.6,0.35,wid+0.6);}),color:0x6b4a2f,mtx:_mtx(side*3.5,hgt+0.17,0)},
    {geo:_geo("tank",function(){return new THREE.CylinderGeometry(0.55,0.55,0.9,10);}),color:0x222222,mtx:_mtx(side*rand(2,5),hgt+0.8,rand(-2,2))},
    {geo:_geo("awn"+wid.toFixed(2),function(){return new THREE.BoxGeometry(1.5,0.08,wid*0.8);}),color:pick([0xc81e3a,0x166534,0x1d4ed8,0xf0a90c]),mtx:_mtx(-side*0.75,hgt*0.30,0,0,0,side*0.32)}
  ],window._bldgMat);
  grp.add(extras);
  grp.position.x=side*8.4;
  return grp;
}
var _leafGeo=null,_leafMat=null;
function makeTree(){
  var g=new THREE.Group();
  var trunk=cyl(0.09,0.14,1.5,0x5b3a24,8);trunk.position.y=0.75;g.add(trunk);
  if(!_leafGeo){_leafGeo=new THREE.SphereGeometry(1,10,8);_leafMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.85});}
  var parts=[];
  [0x3e7d3a,0x4c9440,0x35702f].forEach(function(c,i){
    var r=rand(0.75,1.05);
    parts.push({geo:_leafGeo,color:c,mtx:_mtx(rand(-0.4,0.4),1.9+i*0.45,rand(-0.4,0.4),0,0,0,r,r*0.85,r)});
  });
  g.add(mergedMesh(parts,_leafMat));
  return g;
}
function makeLamp(side){
  var g=new THREE.Group();
  g.add(mergedMesh([
    {geo:_geo("lampPole",function(){return new THREE.CylinderGeometry(0.05,0.07,4.6,8);}),color:0x2f3a45,mtx:_mtx(0,2.3,0)},
    {geo:_geo("lampArm",function(){return new THREE.BoxGeometry(1.3,0.07,0.07);}),color:0x2f3a45,mtx:_mtx(-side*0.6,4.55,0)}
  ],window._bldgMat||(window._bldgMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.9}))));
  var bulb=new THREE.Mesh(new THREE.SphereGeometry(0.17,12,10),
    new THREE.MeshStandardMaterial({color:0xfff3c4,emissive:0xffd75e,emissiveIntensity:0.9}));
  bulb.position.set(-side*1.2,4.42,0);g.add(bulb);
  return g;
}
var FLAG_COLORS=[0x2b6cb0,0xf7fafc,0xc53030,0x2f855a,0xd69e2e];
var _flagGeo=null,_flagMat=null;
function makeFlags(){
  if(!_flagGeo){_flagGeo=new THREE.PlaneGeometry(0.34,0.27);_flagMat=new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:0.9});}
  var parts=[];
  for(var row=0;row<2;row++){
    for(var i=0;i<=16;i++){
      var t=i/16, x=-7.5+t*15;
      var y=6.9-Math.sin(t*Math.PI)*0.8-row*0.5;
      parts.push({geo:_flagGeo,color:FLAG_COLORS[i%5],mtx:_mtx(x,y,row*0.9,0,rand(-0.25,0.25),0)});
    }
  }
  return mergedMesh(parts,_flagMat);
}
var SEG_LEN=14, SEG_COUNT=12, segments=[];
for(var si=0;si<SEG_COUNT;si++){
  var seg=new THREE.Group();
  seg.add(makeBuilding(-1));seg.add(makeBuilding(1));
  var tree=makeTree();tree.position.set(si%2?5.6:-5.6,0.22,rand(-4,4));seg.add(tree);
  var lamp=makeLamp(si%2?-1:1);lamp.position.set(si%2?-5.4:5.4,0.22,0);seg.add(lamp);
  if(si%2===0)seg.add(makeFlags());
  if(si%3===1){
    var wireMat=new THREE.LineBasicMaterial({color:0x1c2733,transparent:true,opacity:0.55});
    for(var wi=0;wi<3;wi++){
      var pts=[];
      for(var wp=0;wp<=12;wp++){
        var wt=wp/12;
        pts.push(new THREE.Vector3(-8.2+wt*16.4,7.6+wi*0.45-Math.sin(wt*Math.PI)*0.85,-3+wi*2.6));
      }
      seg.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),wireMat));
    }
  }
  seg.position.z=16-si*SEG_LEN;
  scene.add(seg);segments.push(seg);
}
/* distant pagoda temple + tower */
(function(){
  var temple=new THREE.Group();
  var base=box(7,3.4,7,0x8a4b32,0.9);base.position.y=1.7;temple.add(base);
  [6.4,4.8,3.2].forEach(function(w,i){
    var roof=new THREE.Mesh(new THREE.ConeGeometry(w*0.78,1.5,4),mat(0x5c2e1e,0.9));
    roof.position.y=4.1+i*1.85;roof.rotation.y=Math.PI/4;roof.castShadow=true;temple.add(roof);
    var tier=box(w*0.62,1.1,w*0.62,0xa85f3d,0.9);tier.position.y=3.6+i*1.85;temple.add(tier);
  });
  var spire=cyl(0.05,0.22,1.6,0xf5b921,8);spire.position.y=10.4;temple.add(spire);
  temple.position.set(-25,0,-66);scene.add(temple);
  var tower=new THREE.Group();
  var shaft=cyl(1.1,1.9,17,0xe8e2d4,14);shaft.position.y=8.5;tower.add(shaft);
  var crown=cyl(1.7,1.3,1.6,0xc9bfa8,14);crown.position.y=17.6;tower.add(crown);
  var tip=cyl(0.04,0.5,2.6,0xf5b921,10);tip.position.y=19.6;tower.add(tip);
  tower.position.set(27,0,-92);scene.add(tower);
})();

/* ================= HERO: RAJESH HAMAL (REAL LOOK v2) ================= */
var OUTFITS=[
 {jacket:"#191a1f",jacket2:"#33363f",tee:"#f2eee2",pants:0x2b3a55,shoe:0x16181d,label:"SHANKAR",glasses:true},
 {jacket:"#6e0f1e",jacket2:"#a31630",tee:"#f5c542",pants:0x1d1d24,shoe:0x2a1410,label:"DEUTA",glasses:false},
 {jacket:"#0c4a86",jacket2:"#1773c4",tee:"#ffffff",pants:0x3d5069,shoe:0xe8e4da,label:"TIN BHAI",glasses:false},
 {jacket:"#a21caf",jacket2:"#ec4899",tee:"#ffffff",pants:0x312e81,shoe:0xf9a8d4,label:"GIRL",glasses:false,girl:true},
 {jacket:"#e8edf2",jacket2:"#b6c2cf",tee:"#0f766e",pants:0x334155,shoe:0xffffff,label:"RATAN KARKI",glasses:true,ratan:true},
 {jacket:"#14161c",jacket2:"#23262f",tee:"#ffffff",pants:0x1f2937,shoe:0xf8fafc,label:"JHAPALISH",glasses:true,jhap:true}
];
function noiseTex(base,speck,n,w,h){
  return canvasTex(w||256,h||256,function(g,W,H){
    g.fillStyle=base;g.fillRect(0,0,W,H);
    for(var i=0;i<(n||2600);i++){
      g.fillStyle=speck[Math.floor(Math.random()*speck.length)];
      g.globalAlpha=rand(0.04,0.13);
      g.fillRect(rand(0,W),rand(0,H),rand(1,2.4),rand(1,2.4));
    }
    g.globalAlpha=1;
  });
}
var skinTex=noiseTex("#e8c39a",["#c98a5e","#f4d7b0","#b87a4e"],1800);
var fabricTex=noiseTex("#d9d9d9",["#ffffff","#9a9a9a","#bdbdbd"],3200);
var denimTex=canvasTex(256,256,function(g,w,h){
  g.fillStyle="#cfd6e2";g.fillRect(0,0,w,h);
  for(var i=0;i<w;i+=3){g.fillStyle=i%6?"rgba(90,110,150,0.20)":"rgba(255,255,255,0.16)";g.fillRect(i,0,1.4,h);}
  for(var j=0;j<2200;j++){g.fillStyle="rgba(60,80,120,0.10)";g.fillRect(rand(0,w),rand(0,h),2,1);}
  g.strokeStyle="rgba(240,180,80,0.85)";g.lineWidth=2;g.setLineDash([6,4]);
  g.beginPath();g.moveTo(18,0);g.lineTo(18,h);g.moveTo(w-18,0);g.lineTo(w-18,h);g.stroke();g.setLineDash([]);
});
var hairTex=canvasTex(256,256,function(g,w,h){
  g.fillStyle="#171310";g.fillRect(0,0,w,h);
  for(var i=0;i<340;i++){
    var x=rand(0,w),gray=Math.random()<0.045;
    g.strokeStyle=gray?"rgba(190,190,195,0.32)":(Math.random()<0.5?"rgba(70,52,38,0.6)":"rgba(0,0,0,0.7)");
    g.lineWidth=rand(0.7,1.8);
    g.beginPath();g.moveTo(x,rand(-10,40));
    g.bezierCurveTo(x+rand(-7,7),h*0.35,x+rand(-9,9),h*0.7,x+rand(-6,6),h+8);g.stroke();
  }
});
var stubbleTex=canvasTex(256,256,function(g,w,h){
  g.fillStyle="#eec39c";g.fillRect(0,0,w,h);
  for(var i=0;i<2600;i++){
    var y=Math.pow(Math.random(),0.55)*h;
    g.fillStyle=Math.random()<0.18?"rgba(200,200,205,0.5)":"rgba(38,28,22,0.55)";
    g.fillRect(rand(0,w),y,1.5,rand(1.5,3.2));
  }
});
function jacketFrontTex(o){
  return canvasTex(512,512,function(g,w,h){
    // jacket body with side shading (front of cylinder is u=0.5)
    g.fillStyle=o.jacket;g.fillRect(0,0,w,h);
    var side=g.createLinearGradient(0,0,w,0);
    side.addColorStop(0,"rgba(0,0,0,0.55)");side.addColorStop(0.28,"rgba(0,0,0,0.12)");
    side.addColorStop(0.5,"rgba(255,255,255,0.07)");side.addColorStop(0.72,"rgba(0,0,0,0.12)");
    side.addColorStop(1,"rgba(0,0,0,0.55)");
    g.fillStyle=side;g.fillRect(0,0,w,h);
    for(var i=0;i<4200;i++){g.fillStyle=Math.random()<0.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.14)";g.fillRect(rand(0,w),rand(0,h),1.6,1.6);}
    // open front: fitted tee with chest + abs shading
    g.fillStyle=o.tee;
    if(o.jhap){g.beginPath();g.moveTo(198,0);g.lineTo(314,0);g.lineTo(296,h);g.lineTo(216,h);g.closePath();g.fill();}
    else{g.beginPath();g.moveTo(236,0);g.lineTo(276,0);g.lineTo(266,h);g.lineTo(246,h);g.closePath();g.fill();}
    var teeShade=g.createLinearGradient(236,0,276,0);
    teeShade.addColorStop(0,"rgba(0,0,0,0.30)");teeShade.addColorStop(0.5,"rgba(255,255,255,0.10)");teeShade.addColorStop(1,"rgba(0,0,0,0.30)");
    g.fillStyle=teeShade;
    g.beginPath();g.moveTo(236,0);g.lineTo(276,0);g.lineTo(266,h);g.lineTo(246,h);g.closePath();g.fill();
    g.fillStyle="rgba(0,0,0,0.10)";
    g.beginPath();g.ellipse(240,128,19,15,-0.25,0,7);g.fill();
    g.beginPath();g.ellipse(272,128,19,15,0.25,0,7);g.fill();
    g.strokeStyle="rgba(0,0,0,0.10)";g.lineWidth=3;
    [212,262,312,362].forEach(function(y){g.beginPath();g.moveTo(244,y);g.lineTo(268,y);g.stroke();});
    g.beginPath();g.moveTo(256,178);g.lineTo(256,400);g.stroke();
    // zipper edges + teeth
    g.strokeStyle="#c9ccd4";g.lineWidth=5;
    g.beginPath();g.moveTo(236,0);g.lineTo(246,h);g.moveTo(276,0);g.lineTo(266,h);g.stroke();
    g.fillStyle="#8f939e";
    for(var y2=8;y2<h;y2+=15){g.fillRect(238+(y2/h)*10,y2,6,4);g.fillRect(268-(y2/h)*10,y2,6,4);}
    // lapels + chest pockets + hem ribbing
    g.fillStyle=o.jacket2;
    g.beginPath();g.moveTo(236,0);g.lineTo(184,6);g.lineTo(228,120);g.closePath();g.fill();
    g.beginPath();g.moveTo(276,0);g.lineTo(328,6);g.lineTo(284,120);g.closePath();g.fill();
    g.strokeStyle="rgba(255,255,255,0.28)";g.lineWidth=3;
    g.strokeRect(118,300,58,66);g.strokeRect(336,300,58,66);
    if(o.jhap){
      /* JHAPALISH logo: front chest (u=0.5) + back (u=0/1 wrap) */
      g.textAlign="center";g.textBaseline="middle";
      g.fillStyle="#111827";g.beginPath();g.ellipse(256,86,58,30,0,0,7);g.fill();
      g.strokeStyle="#f5b921";g.lineWidth=4;g.stroke();
      g.fillStyle="#f5b921";g.font="900 25px sans-serif";g.fillText("JHAPALISH",256,88);
      [0,512].forEach(function(cx){
        g.fillStyle="#f5b921";g.fillRect(cx-154,64,308,138);
        g.strokeStyle="#111827";g.lineWidth=8;g.strokeRect(cx-154,64,308,138);
        g.fillStyle="#b91c1c";g.font="900 66px sans-serif";g.fillText("झापालिश",cx,116);
        g.fillStyle="#111827";g.font="900 40px sans-serif";g.fillText("JHAPALISH",cx,170);
      });
      g.fillStyle="#ffffff";g.font="900 30px sans-serif";
      [0,512].forEach(function(cx){g.fillText("KEEPIN IT REAL",cx,240);});
    }
    g.fillStyle="rgba(0,0,0,0.42)";g.fillRect(0,h-42,w,42);
    g.fillStyle="rgba(255,255,255,0.10)";
    for(var x=0;x<w;x+=14)g.fillRect(x,h-42,3,42);
  });
}
var hero=new THREE.Group(), heroBody=new THREE.Group();
hero.add(heroBody);scene.add(hero);
var H={jacketMats:[],pantsMats:[],shoeMats:[],hairStrands:[],flaps:[],moustache:[],brows:[],eyes:[],cheeks:[],sideLocks:[],burns:[],blush:[],lashes:[],lips:[],noseParts:[]};
(function buildHero(){
  var skinM=new THREE.MeshStandardMaterial({map:skinTex,color:0xf6e7d2,roughness:0.58});
  var skinDark=new THREE.MeshStandardMaterial({map:skinTex,color:0xeed9ba,roughness:0.62});
  var hairM=new THREE.MeshStandardMaterial({map:hairTex,roughness:0.82});
  var jacketM=new THREE.MeshStandardMaterial({map:fabricTex,color:0x2a2b31,roughness:0.72});
  var pantsM=new THREE.MeshStandardMaterial({map:denimTex,color:0x51688c,roughness:0.85});
  var shoeM=new THREE.MeshStandardMaterial({map:fabricTex,color:0x2c2e35,roughness:0.55});
  var goldM=new THREE.MeshStandardMaterial({color:0xf0b93c,roughness:0.24,metalness:0.92});
  H.jacketMats.push(jacketM);H.pantsMats.push(pantsM);H.shoeMats.push(shoeM);
  function cap(r,len,material){
    var m=new THREE.Mesh(new THREE.CapsuleGeometry(r,len,6,16),material);
    m.castShadow=true;return m;
  }
  function ball(r,material,sx,sy,sz){
    var m=new THREE.Mesh(new THREE.SphereGeometry(r,26,20),material);
    m.scale.set(sx||1,sy||1,sz||1);m.castShadow=true;return m;
  }
  /* ---- pelvis + torso ---- */
  var pelvis=ball(0.235,pantsM,1.12,0.78,0.8);pelvis.position.y=1.06;heroBody.add(pelvis);
  H.torsoMat=new THREE.MeshStandardMaterial({map:jacketFrontTex(OUTFITS[0]),roughness:0.7});
  H.torso=new THREE.Mesh(new THREE.CylinderGeometry(0.258,0.198,0.76,30,1),H.torsoMat);
  H.torso.scale.set(1.18,1,0.74);H.torso.position.y=1.40;H.torso.castShadow=true;heroBody.add(H.torso);
  var chestTop=ball(0.24,jacketM,1.12,0.62,0.78);chestTop.position.y=1.73;heroBody.add(chestTop);
  [-1,1].forEach(function(sd){
    var delt=ball(0.105,jacketM,1,1.18,1);delt.position.set(sd*0.285,1.67,0);heroBody.add(delt);
    var flap=new THREE.Mesh(new THREE.BoxGeometry(0.15,0.3,0.025),jacketM);
    flap.geometry.translate(0,-0.15,0);
    flap.position.set(sd*0.17,1.13,-0.155);flap.rotation.set(0.18,sd*0.35,sd*0.1);
    flap.scale.set(0.7,0.55,1);flap.castShadow=true;heroBody.add(flap);H.flaps.push({m:flap,side:sd});
  });
  var collar=new THREE.Mesh(new THREE.TorusGeometry(0.13,0.045,10,24),jacketM);
  collar.position.set(0,1.785,0.01);collar.rotation.x=Math.PI/2.25;collar.scale.set(1.15,0.9,1);
  collar.castShadow=true;heroBody.add(collar);
  var belt=new THREE.Mesh(new THREE.CylinderGeometry(0.212,0.218,0.085,26),
    new THREE.MeshStandardMaterial({color:0x2a1a0e,roughness:0.5}));
  belt.scale.set(1.16,1,0.76);belt.position.y=1.07;belt.castShadow=true;heroBody.add(belt);
  var buckle=new THREE.Mesh(new THREE.BoxGeometry(0.11,0.07,0.025),goldM);
  buckle.position.set(0,1.07,-0.175);heroBody.add(buckle);
  /* gold chain + pendant */
  var chain=new THREE.Mesh(new THREE.TorusGeometry(0.105,0.011,8,30),goldM);
  chain.position.set(0,1.735,-0.135);chain.rotation.x=0.42;heroBody.add(chain);H.chain=chain;
  var pendant=ball(0.032,goldM,1,1.25,0.45);pendant.position.set(0,1.635,-0.2);heroBody.add(pendant);H.pendant=pendant;
  /* ---- neck + head ---- */
  var neck=new THREE.Mesh(new THREE.CylinderGeometry(0.068,0.088,0.2,18),skinDark);
  neck.position.y=1.825;neck.castShadow=true;heroBody.add(neck);
  var trap=ball(0.16,skinDark,1.7,0.5,0.9);trap.position.set(0,1.77,0.05);heroBody.add(trap);
  H.head=new THREE.Group();H.head.position.y=2.0;heroBody.add(H.head);
  var skull=ball(0.185,skinM,0.9,1.14,0.97);skull.position.y=0.015;H.head.add(skull);H.skull=skull;H.head.scale.setScalar(0.9);
  var forehead=ball(0.16,skinM,0.92,0.85,0.9);forehead.position.set(0,0.085,-0.035);H.head.add(forehead);
  [-1,1].forEach(function(sd){
    var cheek=ball(0.058,skinM,0.92,0.8,0.62);cheek.position.set(sd*0.09,-0.055,-0.095);H.head.add(cheek);H.cheeks.push(cheek);
    var temple=ball(0.07,skinM,0.7,1,0.9);temple.position.set(sd*0.135,0.06,-0.04);H.head.add(temple);
  });
  var jawM=new THREE.MeshStandardMaterial({map:stubbleTex,color:0xf6e7d2,roughness:0.66});
  var jaw=ball(0.135,jawM,0.92,0.95,0.95);jaw.position.set(0,-0.125,-0.03);H.head.add(jaw);H.jaw=jaw;H.jawM=jawM;
  var chin=ball(0.062,jawM,1.05,0.8,0.9);chin.position.set(0,-0.205,-0.085);H.head.add(chin);H.chin=chin;
  /* nose */
  var noseBridge=cap(0.021,0.07,skinDark);noseBridge.position.set(0,-0.005,-0.172);noseBridge.rotation.x=0.28;H.head.add(noseBridge);
  var noseTip=ball(0.034,skinM,1.05,0.9,0.95);noseTip.position.set(0,-0.062,-0.19);H.head.add(noseTip);H.noseParts.push(noseBridge,noseTip);
  [-1,1].forEach(function(sd){
    var wing=ball(0.021,skinDark,1,0.8,0.9);wing.position.set(sd*0.032,-0.078,-0.176);H.head.add(wing);
    var nostril=ball(0.009,new THREE.MeshStandardMaterial({color:0x3a2318,roughness:0.8}),1,0.7,0.6);
    nostril.position.set(sd*0.017,-0.09,-0.19);H.head.add(nostril);
  });
  /* eyes, brows, lids */
  var eyeWhite=new THREE.MeshStandardMaterial({color:0xf6f1e8,roughness:0.32});
  var irisM=new THREE.MeshStandardMaterial({color:0x2a1a10,roughness:0.25});
  [-1,1].forEach(function(sd){
    var eye=ball(0.027,eyeWhite,1.25,0.82,0.62);eye.position.set(sd*0.066,0.028,-0.158);H.head.add(eye);H.eyes.push(eye);
    var iris=ball(0.0135,irisM,1,1,0.55);iris.position.set(sd*0.066,0.028,-0.178);H.head.add(iris);
    var pupil=ball(0.006,new THREE.MeshBasicMaterial({color:0x050505}),1,1,0.5);
    pupil.position.set(sd*0.066,0.028,-0.187);H.head.add(pupil);
    var lid=cap(0.008,0.045,skinDark);lid.position.set(sd*0.066,0.052,-0.166);
    lid.rotation.z=Math.PI/2-sd*0.12;H.head.add(lid);
    var brow=cap(0.013,0.055,hairM);brow.position.set(sd*0.068,0.082,-0.166);
    brow.rotation.z=Math.PI/2+sd*0.22;brow.scale.z=0.55;H.head.add(brow);H.brows.push(brow);
    var lash=cap(0.005,0.042,hairM);lash.position.set(sd*0.066,0.05,-0.176);
    lash.rotation.z=Math.PI/2-sd*0.15;lash.visible=false;H.head.add(lash);H.lashes.push(lash);
    var blush=ball(0.03,new THREE.MeshStandardMaterial({color:0xe88ca0,roughness:0.8}),1.1,0.7,0.4);
    blush.position.set(sd*0.105,-0.075,-0.125);blush.visible=false;H.head.add(blush);H.blush.push(blush);
    var ear=ball(0.04,skinM,0.36,0.85,0.62);ear.position.set(sd*0.155,-0.015,0.005);H.head.add(ear);
    var earIn=ball(0.022,skinDark,0.26,0.62,0.44);earIn.position.set(sd*0.163,-0.012,-0.008);H.head.add(earIn);
  });
  /* lips + moustache */
  var lipM=new THREE.MeshStandardMaterial({color:0x8a4f42,roughness:0.55});
  var lipTop=ball(0.034,lipM,1.35,0.4,0.6);lipTop.position.set(0,-0.144,-0.146);H.head.add(lipTop);H.lipM=lipM;
  var lipBot=ball(0.031,lipM,1.2,0.48,0.64);lipBot.position.set(0,-0.16,-0.143);H.head.add(lipBot);H.lips.push(lipTop,lipBot);
  [-1,1].forEach(function(sd){
    var st=cap(0.013,0.046,hairM);st.position.set(sd*0.036,-0.124,-0.152);
    st.rotation.z=Math.PI/2-sd*0.38;st.scale.z=0.6;H.head.add(st);H.moustache.push(st);
  });
  /* sunglasses (Shankar look) */
  H.glasses=new THREE.Group();
  var lensM=new THREE.MeshStandardMaterial({color:0x0a0c10,roughness:0.12,metalness:0.55});
  [-1,1].forEach(function(sd){
    var lens=ball(0.052,lensM,1.22,0.85,0.34);lens.position.set(sd*0.068,0.032,-0.168);H.glasses.add(lens);
    var rimT=new THREE.Mesh(new THREE.TorusGeometry(0.052,0.005,8,26),goldM);
    rimT.position.copy(lens.position);rimT.scale.set(1.22,0.85,1);H.glasses.add(rimT);
    var templeArm=cap(0.006,0.13,goldM);templeArm.position.set(sd*0.152,0.055,-0.09);
    templeArm.rotation.x=Math.PI/2;H.glasses.add(templeArm);
  });
  var bridge=cap(0.007,0.035,goldM);bridge.position.set(0,0.05,-0.178);bridge.rotation.z=Math.PI/2;H.glasses.add(bridge);
  H.head.add(H.glasses);
  /* ---- trademark long hair: crown, swept fringe, strand locks ---- */
  H.hair=new THREE.Group();H.head.add(H.hair);
  var hairPlain=new THREE.MeshStandardMaterial({color:0x1a1410,roughness:0.78});
  var crown=ball(0.182,hairPlain,0.93,0.96,0.96);crown.position.set(0,0.115,0.085);H.hair.add(crown);H.crown=crown;
  var hairline=ball(0.168,hairPlain,0.92,0.58,0.9);hairline.position.set(0,0.2,0.005);H.hair.add(hairline);H.hairline=hairline;
  for(var fi=0;fi<0;fi++){
    var fx=-0.12+fi*0.03;
    var fr=cap(0.016,0.11,hairM);
    fr.position.set(fx,0.185,-0.085-Math.abs(fi-4)*0.008);
    fr.rotation.x=1.05;fr.rotation.z=(fi-4)*0.09;fr.scale.z=0.55;
    H.hair.add(fr);
  }
  H.hairBack=new THREE.Group();H.hairBack.position.set(0,0.12,0.13);H.hair.add(H.hairBack);
  for(var bi=0;bi<13;bi++){
    var bx=-0.165+bi*0.0275;
    var blen=0.52+Math.sin(bi/12*Math.PI)*0.3+rand(-0.04,0.05);
    var pivot=new THREE.Group();pivot.position.set(bx,0.02,-Math.abs(bi-6)*0.006);
    var strand=cap(0.026,blen,hairM);
    strand.geometry.translate(0,-blen/2,0);
    strand.scale.set(1.05,1,0.5);
    pivot.add(strand);
    pivot.rotation.z=(bi-6)*0.035;
    H.hairBack.add(pivot);
    H.hairStrands.push({g:pivot,phase:bi*0.55,base:(bi-6)*0.035,amp:0.05+Math.abs(bi-6)*0.006});
  }
  [-1,1].forEach(function(sd){
    for(var si2=0;si2<3;si2++){
      var sp=new THREE.Group();sp.position.set(sd*(0.145+si2*0.014),0.1,0.055-si2*0.04);
      var slen=0.42+si2*0.09;
      var lock=cap(0.019,slen,hairM);
      lock.geometry.translate(0,-slen/2,0);lock.scale.set(0.9,1,0.55);
      sp.add(lock);sp.rotation.z=sd*0.06;
      H.hair.add(sp);H.sideLocks.push(sp);
      H.hairStrands.push({g:sp,phase:si2*0.8+sd,base:sd*0.06,amp:0.07});
    }
    var burn=cap(0.014,0.09,hairM);burn.position.set(sd*0.15,-0.06,-0.055);burn.scale.z=0.5;H.hair.add(burn);H.burns.push(burn);
  });
  /* ---- arms with muscle, fists, fingers ---- */
  function makeArm(side){
    var sh=new THREE.Group();sh.position.set(side*0.30,1.67,0);heroBody.add(sh);
    var upper=cap(0.079,0.21,jacketM);upper.position.y=-0.17;sh.add(upper);
    var bicep=ball(0.086,jacketM,0.95,1.25,0.95);bicep.position.set(0,-0.13,-0.018);sh.add(bicep);
    var el=new THREE.Group();el.position.y=-0.36;sh.add(el);
    var elbow=ball(0.062,jacketM,1,1,1);el.add(elbow);
    var fore=cap(0.059,0.2,jacketM);fore.position.y=-0.16;el.add(fore);
    var foreMuscle=ball(0.063,jacketM,0.95,1.3,0.95);foreMuscle.position.set(0,-0.1,0.012);el.add(foreMuscle);
    var cuff=new THREE.Mesh(new THREE.TorusGeometry(0.062,0.02,8,20),jacketM);
    cuff.position.y=-0.3;cuff.rotation.x=Math.PI/2;el.add(cuff);
    if(side<0){ /* watch */
      var strap=new THREE.Mesh(new THREE.TorusGeometry(0.058,0.016,8,20),
        new THREE.MeshStandardMaterial({color:0x1c1c22,roughness:0.45}));
      strap.position.y=-0.335;strap.rotation.x=Math.PI/2;el.add(strap);
      var face=new THREE.Mesh(new THREE.CylinderGeometry(0.038,0.038,0.018,20),goldM);
      face.position.set(0,-0.335,-0.055);face.rotation.x=Math.PI/2;el.add(face);
    }else{ /* gold bracelet */
      var br=new THREE.Mesh(new THREE.TorusGeometry(0.056,0.011,8,22),goldM);
      br.position.y=-0.335;br.rotation.x=Math.PI/2;el.add(br);
    }
    var hand=new THREE.Group();hand.position.y=-0.4;el.add(hand);
    var palm=ball(0.062,skinM,0.92,1.15,0.78);hand.add(palm);
    for(var fg=0;fg<4;fg++){
      var finger=cap(0.0145,0.038,skinM);
      finger.position.set(-0.036+fg*0.024,-0.062,-0.028);
      finger.rotation.x=1.15;hand.add(finger);
      var knuckle=ball(0.016,skinDark,1,0.85,1);
      knuckle.position.set(-0.036+fg*0.024,-0.045,-0.045);hand.add(knuckle);
    }
    var thumb=cap(0.016,0.045,skinM);
    thumb.position.set(-side*0.055,-0.02,-0.03);thumb.rotation.z=side*0.7;thumb.rotation.x=0.5;hand.add(thumb);
    return {sh:sh,el:el,hand:hand};
  }
  H.armL=makeArm(-1);H.armR=makeArm(1);
  /* ---- legs: thigh, calf, detailed shoe ---- */
  function makeLeg(side){
    var hip=new THREE.Group();hip.position.set(side*0.13,1.04,0);heroBody.add(hip);
    var thigh=cap(0.1,0.31,pantsM);thigh.position.y=-0.26;hip.add(thigh);
    var quad=ball(0.102,pantsM,0.95,1.4,0.95);quad.position.set(0,-0.19,-0.02);hip.add(quad);
    var knee=new THREE.Group();knee.position.y=-0.53;hip.add(knee);
    var kneecap=ball(0.078,pantsM,1,0.95,1);knee.add(kneecap);
    var shin=cap(0.066,0.29,pantsM);shin.position.y=-0.23;knee.add(shin);
    var calf=ball(0.082,pantsM,0.92,1.3,0.95);calf.position.set(0,-0.14,0.028);knee.add(calf);
    var ankle=cap(0.045,0.05,skinM);ankle.position.y=-0.43;knee.add(ankle);
    var shoe=new THREE.Group();shoe.position.set(0,-0.455,-0.045);knee.add(shoe);
    var sole=ball(0.085,new THREE.MeshStandardMaterial({color:0xf2eee2,roughness:0.6}),0.95,0.34,2.05);
    sole.position.y=-0.028;shoe.add(sole);
    var upperS=ball(0.082,shoeM,0.92,0.72,1.9);upperS.position.set(0,0.012,0.01);shoe.add(upperS);
    var toe=ball(0.07,shoeM,0.95,0.55,1.05);toe.position.set(0,-0.008,-0.125);shoe.add(toe);
    var heel=ball(0.07,shoeM,0.9,0.95,0.8);heel.position.set(0,0.03,0.115);shoe.add(heel);
    var stripe=new THREE.Mesh(new THREE.BoxGeometry(0.012,0.028,0.17),goldM);
    stripe.position.set(side*0.078,0.005,0.0);stripe.rotation.x=0.25;shoe.add(stripe);
    for(var lc=0;lc<3;lc++){
      var lace=cap(0.008,0.075,new THREE.MeshStandardMaterial({color:0xf2eee2,roughness:0.7}));
      lace.position.set(0,0.062-lc*0.012,-0.055+lc*0.045);
      lace.rotation.z=Math.PI/2;shoe.add(lace);
    }
    return {hip:hip,knee:knee,shoe:shoe};
  }
  H.legL=makeLeg(-1);H.legR=makeLeg(1);
  hero.position.set(0,0,0);
})();
function setOutfit(i){
  var o=OUTFITS[i];
  H.torsoMat.map=jacketFrontTex(o);H.torsoMat.needsUpdate=true;
  var jc=new THREE.Color(o.jacket).multiplyScalar(2.1);
  H.jacketMats.forEach(function(m){m.color.copy(jc);});
  H.pantsMats.forEach(function(m){m.color.setHex(o.pants).multiplyScalar(1.9);});
  H.shoeMats.forEach(function(m){m.color.setHex(o.shoe).multiplyScalar(1.8);});
  H.glasses.visible=o.glasses;
  applyGirl(o.girl,o.ratan,o.jhap);
}


/* ---- GIRL RUNNER extras (toggled by outfit) ---- */
H.girlExtras=new THREE.Group();H.girlExtras.visible=false;heroBody.add(H.girlExtras);
(function buildGirl(){
  var hairGM=new THREE.MeshStandardMaterial({map:hairTex,color:0x8a5a3a,roughness:0.8});
  var pinkM=new THREE.MeshStandardMaterial({map:fabricTex,color:0xec4899,roughness:0.65});
  var goldM2=new THREE.MeshStandardMaterial({color:0xf0b93c,roughness:0.24,metalness:0.92});
  function capG(r,len,m){var x=new THREE.Mesh(new THREE.CapsuleGeometry(r,len,6,14),m);x.castShadow=true;return x;}
  function ballG(r,m,sx,sy,sz){var x=new THREE.Mesh(new THREE.SphereGeometry(r,22,16),m);x.scale.set(sx||1,sy||1,sz||1);x.castShadow=true;return x;}
  /* long ponytail from crown, sways while running */
  H.ponytail=new THREE.Group();H.ponytail.position.set(0,2.16,0.15);H.girlExtras.add(H.ponytail);
  for(var i=0;i<7;i++){
    var px=-0.06+i*0.02, plen=0.72+Math.sin(i/6*Math.PI)*0.2;
    var piv=new THREE.Group();piv.position.set(px,0,Math.abs(i-3)*0.012);
    var strand=capG(0.022,plen,hairGM);strand.geometry.translate(0,-plen/2,0);strand.scale.set(1,1,0.62);
    piv.add(strand);piv.rotation.z=(i-3)*0.05;H.ponytail.add(piv);
  }
  var band=new THREE.Mesh(new THREE.TorusGeometry(0.062,0.02,10,22),pinkM);
  band.position.set(0,2.2,0.09);band.rotation.x=0.7;H.girlExtras.add(band);
  var bow=ballG(0.04,pinkM,1.25,0.65,0.65);bow.position.set(0.1,2.22,0.03);bow.rotation.z=0.5;H.girlExtras.add(bow);
  /* earrings + necklace */
  [-1,1].forEach(function(sd){
    var ear=new THREE.Mesh(new THREE.TorusGeometry(0.032,0.008,8,18),goldM2);
    ear.position.set(sd*0.152,1.92,0.005);H.girlExtras.add(ear);
  });
  var neckl=new THREE.Mesh(new THREE.TorusGeometry(0.09,0.008,8,26),goldM2);
  neckl.position.set(0,1.76,-0.12);neckl.rotation.x=0.42;H.girlExtras.add(neckl);
  /* skirt over hips + waist sash */
  H.skirt=new THREE.Mesh(new THREE.CylinderGeometry(0.23,0.35,0.38,26,1,true),
    new THREE.MeshStandardMaterial({map:fabricTex,color:0xdb2777,roughness:0.7,side:THREE.DoubleSide}));
  H.skirt.scale.set(1.12,1,0.82);H.skirt.position.y=0.94;H.skirt.castShadow=true;H.girlExtras.add(H.skirt);
  var sash=new THREE.Mesh(new THREE.TorusGeometry(0.225,0.035,10,26),pinkM);
  sash.position.y=1.14;sash.rotation.x=Math.PI/2;sash.scale.set(1.14,0.8,1);H.girlExtras.add(sash);
})();

/* ---- RATAN KARKI extras: backpack vlogger look ---- */
H.ratanExtras=new THREE.Group();H.ratanExtras.visible=false;heroBody.add(H.ratanExtras);
(function buildRatan(){
  var packM=new THREE.MeshStandardMaterial({map:fabricTex,color:0x2563eb,roughness:0.7});
  var packDark=new THREE.MeshStandardMaterial({map:fabricTex,color:0x1e3a5f,roughness:0.75});
  var strapM=new THREE.MeshStandardMaterial({color:0x111827,roughness:0.8});
  function ballR(r,m,sx,sy,sz){var x=new THREE.Mesh(new THREE.SphereGeometry(r,22,16),m);x.scale.set(sx||1,sy||1,sz||1);x.castShadow=true;return x;}
  /* backpack on back (+z is back, hero faces -z) */
  var pack=ballR(0.3,packM,0.92,1.25,0.62);pack.position.set(0,1.42,0.3);H.ratanExtras.add(pack);
  var pocket=ballR(0.19,packDark,0.85,1.0,0.5);pocket.position.set(0,1.3,0.47);H.ratanExtras.add(pocket);
  var topPocket=ballR(0.13,packDark,1.1,0.6,0.6);topPocket.position.set(0,1.72,0.42);H.ratanExtras.add(topPocket);
  var zip=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.5,0.02),
    new THREE.MeshStandardMaterial({color:0xf5b921,roughness:0.4,metalness:0.5}));
  zip.position.set(0,1.42,0.5);H.ratanExtras.add(zip);
  [-1,1].forEach(function(sd){
    var bottle=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.055,0.24,14),
      new THREE.MeshStandardMaterial({color:0x38bdf8,roughness:0.3,metalness:0.2}));
    bottle.position.set(sd*0.3,1.22,0.3);bottle.castShadow=true;H.ratanExtras.add(bottle);
    var capB=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.05,12),strapM);
    capB.position.set(sd*0.3,1.37,0.3);H.ratanExtras.add(capB);
    /* shoulder straps over chest */
    var strap=new THREE.Mesh(new THREE.TorusGeometry(0.21,0.035,8,20,Math.PI),strapM);
    strap.position.set(sd*0.17,1.52,-0.02);strap.rotation.set(0.25,sd*0.5,sd*0.35);
    strap.scale.set(0.7,1.25,1);H.ratanExtras.add(strap);
  });
  /* chest camera (vlogger) */
  var cam=box(0.16,0.11,0.07,0x111827,0.4,0.3);cam.position.set(0.14,1.56,-0.24);H.ratanExtras.add(cam);
  var lens=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.04,16),
    new THREE.MeshStandardMaterial({color:0x0ea5e9,roughness:0.15,metalness:0.6}));
  lens.rotation.x=Math.PI/2;lens.position.set(0.14,1.56,-0.29);H.ratanExtras.add(lens);
  /* youthful cap worn forward */
  var capM=new THREE.MeshStandardMaterial({map:fabricTex,color:0xdc2626,roughness:0.65});
  var capTop=ballR(0.185,capM,0.88,0.6,0.92);capTop.position.set(0,2.12,0.015);H.ratanExtras.add(capTop);
  var brim=ballR(0.135,capM,1.05,0.14,0.62);brim.position.set(0,2.075,-0.165);H.ratanExtras.add(brim);
  var capBtn=ballR(0.035,strapM,1,0.6,1);capBtn.position.set(0,2.225,0.015);H.ratanExtras.add(capBtn);
})();


/* ---- JHAPALISH extras: dark cap, beard, hoodie streetwear, mic ---- */
H.jhapExtras=new THREE.Group();H.jhapExtras.visible=false;heroBody.add(H.jhapExtras);
(function buildJhap(){
  var capM=new THREE.MeshStandardMaterial({map:fabricTex,color:0x17181d,roughness:0.75});
  var yellowM=new THREE.MeshStandardMaterial({map:fabricTex,color:0xf5b921,roughness:0.65});
  var beardM=new THREE.MeshStandardMaterial({map:hairTex,color:0x503827,roughness:0.95});
  var hoodM=new THREE.MeshStandardMaterial({map:fabricTex,color:0x14161c,roughness:0.8});
  function ballJ(r,m,sx,sy,sz){var x=new THREE.Mesh(new THREE.SphereGeometry(r,22,16),m);x.scale.set(sx||1,sy||1,sz||1);x.castShadow=true;return x;}
  function capJ(r,len,m){var x=new THREE.Mesh(new THREE.CapsuleGeometry(r,len,6,14),m);x.castShadow=true;return x;}
  /* black cap with oval WRC-style logo (reference photo) */
  var capTop=ballJ(0.192,capM,0.92,0.66,0.96);capTop.position.set(0,2.135,0.02);H.jhapExtras.add(capTop);
  var brim=ballJ(0.145,capM,1.1,0.13,0.68);brim.position.set(0,2.085,-0.175);H.jhapExtras.add(brim);
  var brimUnder=ballJ(0.14,new THREE.MeshStandardMaterial({color:0x9aa0aa,roughness:0.8}),1.08,0.06,0.62);
  brimUnder.position.set(0,2.072,-0.175);H.jhapExtras.add(brimUnder);
  var capBtn=ballJ(0.03,capM,1,0.6,1);capBtn.position.set(0,2.255,0.02);H.jhapExtras.add(capBtn);
  var logoTex=canvasTex(256,160,function(c,w,h){
    c.clearRect(0,0,w,h);
    c.fillStyle="#101114";c.beginPath();c.ellipse(w/2,h/2,118,70,0,0,7);c.fill();
    c.strokeStyle="#e8e4da";c.lineWidth=7;c.stroke();
    c.textAlign="center";c.textBaseline="middle";
    c.fillStyle="#f5b921";c.font="900 34px sans-serif";c.fillText("W R C",w/2,h/2-16);
    c.fillStyle="#e63946";c.font="900 24px sans-serif";c.fillText("KEEP REAL",w/2,h/2+28);
  });
  var capLogo=new THREE.Mesh(new THREE.PlaneGeometry(0.215,0.134),
    new THREE.MeshStandardMaterial({map:logoTex,transparent:true,roughness:0.6,side:THREE.DoubleSide}));
  capLogo.position.set(0,2.175,-0.194);capLogo.rotation.x=-0.3;H.jhapExtras.add(capLogo);
  /* forehead tattoo script (his right side) */
  var tatTex=canvasTex(160,64,function(c,w,h){
    c.clearRect(0,0,w,h);c.strokeStyle="rgba(35,30,34,0.9)";c.lineWidth=5;c.lineCap="round";
    for(var i=0;i<5;i++){c.beginPath();var x=18+i*30;
      c.moveTo(x,14);c.bezierCurveTo(x+14,4,x+4,34,x+16,48);c.stroke();
      c.beginPath();c.moveTo(x+2,30);c.lineTo(x+20,26);c.stroke();}
  });
  var tattoo=new THREE.Mesh(new THREE.PlaneGeometry(0.132,0.053),
    new THREE.MeshStandardMaterial({map:tatTex,transparent:true,roughness:0.85,side:THREE.DoubleSide}));
  tattoo.position.set(-0.07,2.066,-0.172);tattoo.rotation.set(-0.24,0.18,0.05);H.jhapExtras.add(tattoo);
  /* clear-frame rectangular sunglasses */
  var frameM=new THREE.MeshStandardMaterial({color:0xf2d3ba,roughness:0.2,metalness:0.05,transparent:true,opacity:0.98});
  var darkLens=new THREE.MeshStandardMaterial({color:0x2b3442,roughness:0.08,metalness:0.45});
  [-1,1].forEach(function(sd){
    var lens=new THREE.Mesh(new THREE.BoxGeometry(0.096,0.074,0.012),darkLens);
    lens.position.set(sd*0.068,2.028,-0.17);H.jhapExtras.add(lens);
    [[0,0.044,0.114,0.024],[0,-0.044,0.114,0.024],[-0.052,0,0.024,0.098],[0.052,0,0.024,0.098]].forEach(function(fr){
      var bar=new THREE.Mesh(new THREE.BoxGeometry(fr[2],fr[3],0.016),frameM);
      bar.position.set(sd*0.068+fr[0],2.028+fr[1],-0.174);H.jhapExtras.add(bar);
    });
    var temple=new THREE.Mesh(new THREE.BoxGeometry(0.014,0.016,0.17),frameM);
    temple.position.set(sd*0.135,2.062,-0.085);H.jhapExtras.add(temple);
  });
  var bridgeBar=new THREE.Mesh(new THREE.BoxGeometry(0.045,0.015,0.016),frameM);
  bridgeBar.position.set(0,2.062,-0.174);H.jhapExtras.add(bridgeBar);
  /* light stubble beard + smile teeth (not a big beard ball) */
  var chinStubble=ballJ(0.064,beardM,1.08,0.68,0.62);chinStubble.position.set(0,1.79,-0.098);H.jhapExtras.add(chinStubble);
  [-1,1].forEach(function(sd){
    var jawStubble=ballJ(0.05,beardM,0.5,1.05,0.72);jawStubble.position.set(sd*0.12,1.855,-0.07);H.jhapExtras.add(jawStubble);
    var sideburn=capJ(0.02,0.07,beardM);sideburn.position.set(sd*0.142,1.96,-0.03);H.jhapExtras.add(sideburn);
  });
  var mouth=new THREE.Mesh(new THREE.BoxGeometry(0.082,0.032,0.012),
    new THREE.MeshStandardMaterial({color:0x5b2d25,roughness:0.65}));
  mouth.position.set(0,1.862,-0.146);mouth.rotation.x=0.12;H.jhapExtras.add(mouth);
  var teeth=new THREE.Mesh(new THREE.BoxGeometry(0.062,0.018,0.014),
    new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.35}));
  teeth.position.set(0,1.866,-0.154);teeth.rotation.x=0.12;H.jhapExtras.add(teeth);
  /* black open jacket lapels over white tee */
  [-1,1].forEach(function(sd){
    var lapel=new THREE.Mesh(new THREE.BoxGeometry(0.11,0.52,0.03),hoodM);
    lapel.position.set(sd*0.185,1.48,-0.185);lapel.rotation.set(-0.06,sd*0.38,sd*0.14);
    lapel.castShadow=true;H.jhapExtras.add(lapel);
  });
  /* mic in right hand — menu idle only (toggled in animateHero) */
  H.jhapMic=new THREE.Group();
  var micHandle=new THREE.Mesh(new THREE.CylinderGeometry(0.026,0.03,0.24,14),
    new THREE.MeshStandardMaterial({color:0x111827,roughness:0.45,metalness:0.3}));
  micHandle.position.y=0.05;H.jhapMic.add(micHandle);
  var micHead=ballJ(0.062,new THREE.MeshStandardMaterial({color:0x9ca3af,roughness:0.35,metalness:0.65}),1,1.12,1);
  micHead.position.y=0.22;H.jhapMic.add(micHead);
  var micRing=new THREE.Mesh(new THREE.TorusGeometry(0.045,0.01,8,20),yellowM);
  micRing.position.y=0.155;micRing.rotation.x=Math.PI/2;H.jhapMic.add(micRing);
  H.jhapMic.position.set(0,-0.03,-0.05);H.jhapMic.rotation.x=0.5;H.jhapMic.scale.setScalar(1.35);H.jhapMic.visible=false;
  H.armR.hand.add(H.jhapMic);
})();

function applyGirl(isGirl,isRatan,isJhap){
  G.girl=!!isGirl; G.ratan=!!isRatan; G.jhap=!!isJhap;
  if(window._blenderHero){H.girlExtras.visible=false;H.ratanExtras.visible=false;if(H.jhapExtras)H.jhapExtras.visible=false;if(H.jhapMic)H.jhapMic.visible=false;return;}
  H.girlExtras.visible=!!isGirl;
  H.ratanExtras.visible=!!isRatan;
  if(H.jhapExtras)H.jhapExtras.visible=!!isJhap;
  if(H.jhapMic)H.jhapMic.visible=!!isJhap&&G.mode==="menu";
  var young=!!isGirl||!!isRatan;
  H.moustache.forEach(function(m){m.visible=!isGirl&&!isJhap;m.scale.set(isJhap?1.0:(isRatan?0.85:1.1),isJhap?0.95:(isRatan?0.8:1.05),0.6);});
  if(H.chain)H.chain.visible=!young;
  if(H.pendant)H.pendant.visible=!young;
  if(H.hairBack)H.hairBack.visible=!isRatan&&!isGirl&&!isJhap;
  H.sideLocks.forEach(function(m){m.visible=!isRatan&&!isJhap;});
  H.burns.forEach(function(m){m.visible=!young;});
  if(H.hairline)H.hairline.visible=!isRatan&&!isJhap;
  if(H.crown)H.crown.visible=!isRatan&&!isJhap;
  H.blush.forEach(function(m){m.visible=!!isGirl;});
  H.lashes.forEach(function(m){m.visible=!!isGirl;});
  if(H.jawM)H.jawM.map=young?skinTex:stubbleTex;
  if(H.jawM)H.jawM.needsUpdate=true;
  if(H.lipM)H.lipM.color.setHex(isGirl?0xc2185b:0x8a4f42);
  if(isGirl||isJhap)H.glasses.visible=false; if(isRatan)H.glasses.visible=true;
  /* distinct face per character (real proportions, not cartoon) */
  H.head.scale.setScalar(isGirl?0.87:(isJhap?0.94:0.9));
  if(H.skull)H.skull.scale.set(isGirl?0.86:(isJhap?0.97:0.9),isGirl?1.08:(isJhap?1.08:1.14),0.97);
  if(H.jaw)H.jaw.scale.set(isGirl?0.74:(isJhap?0.92:(isRatan?0.86:0.96)),isGirl?0.86:0.92,0.9);
  if(H.chin)H.chin.scale.set(isGirl?0.78:(isJhap?1.0:(isRatan?0.95:1.18)),0.8,0.9);
  H.cheeks.forEach(function(m){m.scale.set(isGirl?0.82:0.92,isGirl?0.72:0.8,0.62);});
  H.brows.forEach(function(m){m.scale.set(isGirl?0.85:(isJhap?1.1:(isRatan?1.0:1.25)),isGirl?0.45:(isJhap?1.0:(isRatan?0.85:1.3)),0.55);});
  H.eyes.forEach(function(m){m.scale.set(isGirl?1.38:1.25,isGirl?1.0:0.82,0.62);});
  H.lips.forEach(function(m,i){m.scale.set(isGirl?1.5:(i?1.2:1.35),isGirl?0.58:(i?0.48:0.4),0.62);});
  H.noseParts.forEach(function(m){m.scale.setScalar(isGirl?0.85:1);});
}
/* ================= BLENDER JHAPALISH MODEL =================
   Lazy-loads jhapalish.glb (Blender build). Parts are reparented onto
   pivots that mirror the procedural hero joints, so the existing
   animateHero() poses drive the Blender model (run/walk/jump/slide/
   punch/menu wave/jail). If the load fails, the old hero stays. */
window._blenderHero=null;
(function loadBlenderHero(){
  if(!THREE.GLTFLoader)return;
  function start(){
    try{
      var ms=document.createElement("script");ms.src="jhapalish-model.js?v=20261221b1";ms.async=true;
      ms.onload=function(){
       try{
        var bin=atob(window._jhapGlbB64),bytes=new Uint8Array(bin.length);
        for(var i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
        var url=URL.createObjectURL(new Blob([bytes],{type:"model/gltf-binary"}));
        new THREE.GLTFLoader().load(url,function(gltf){
        try{
          var S=1.16;
          /* attach() bakes current world scale in: build at identity
             (menu hero is scaled 1.8x) then restore menu transform */
          var sv={hp:hero.position.clone(),hs:hero.scale.x,hr:hero.rotation.y,
                  bp:heroBody.position.clone(),br:heroBody.rotation.clone(),bs:heroBody.scale.clone()};
          hero.position.set(0,0,0);hero.scale.setScalar(1);hero.rotation.y=0;
          heroBody.position.set(0,0,0);heroBody.rotation.set(0,0,0);heroBody.scale.set(1,1,1);
          var oldKids=heroBody.children.slice();
          var tmp=new THREE.Group();
          tmp.rotation.y=Math.PI; /* glTF front +z -> hero faces -z */
          tmp.scale.setScalar(S);
          tmp.add(gltf.scene);
          heroBody.add(tmp);
          heroBody.updateMatrixWorld(true);
          var parts={};
          gltf.scene.traverse(function(o){if(o.isMesh){parts[o.name]=o;o.castShadow=!GFX.low;if(o.name==="CapLogoText2"||o.name==="CapLogoText"||o.name==="Tattoo")o.visible=false;}});
          function pivot(x,y,z,parent){
            var p=new THREE.Group();p.position.set(x,y,z);
            (parent||heroBody).add(p);return p;
          }
          /* pivot coords: blender (x,y,z) -> hero (-x*S, z*S, y*S).
             Blender L lands on hero +x side = hero R, and vice versa. */
          var B={};
          B.head=pivot(0,1.52*S,0);
          ["L","R"].forEach(function(bs){
            var hs=bs==="L"?"R":"L", sx=bs==="L"?1:-1;
            B["arm"+hs]={
              sh:pivot(sx*0.225*S,1.40*S,0),
              el:null,hand:null};
            B["arm"+hs].el=pivot(sx*0.285*S,1.12*S,-0.01*S);
            B["arm"+hs].hand=pivot(sx*0.265*S,0.90*S,-0.075*S);
            B["leg"+hs]={
              hip:pivot(sx*0.095*S,0.92*S,0),
              knee:null,shoe:null};
            B["leg"+hs].knee=pivot(sx*0.105*S,0.52*S,0.005*S);
            B["leg"+hs].shoe=pivot(sx*0.11*S,0.13*S,0.01*S);
          });
          heroBody.updateMatrixWorld(true);
          function put(name,parent){var m=parts[name];if(m&&parent)parent.attach(m);}
          /* torso parts ride heroBody directly */
          ["Hips","TeeTorso","Chest","TeeText","JacketBack","JacketPanelL","JacketPanelR",
           "LapelL","LapelR","ShoulderL","ShoulderR","Collar"].forEach(function(n){put(n,heroBody);});
          /* head parts */
          Object.keys(parts).forEach(function(n){
            if(/^(Neck|Head|Jaw|Ear|Cheek|Nose|Beard|ChinSkin|Mustache|MouthDark|Teeth|Brow|Lens|Frame|Temple|Bridge|Tattoo|Cap)/.test(n))put(n,B.head);
          });
          ["L","R"].forEach(function(bs){
            var hs=bs==="L"?"R":"L";
            put("UpperArm"+bs,B["arm"+hs].sh);
            put("Forearm"+bs,B["arm"+hs].el);
            put("Hand"+bs,B["arm"+hs].hand);
            for(var i=0;i<4;i++)put("Finger"+bs+i,B["arm"+hs].hand);
            put("Thigh"+bs,B["leg"+hs].hip);
            put("Shin"+bs,B["leg"+hs].knee);
            put("Shoe"+bs,B["leg"+hs].shoe);
            put("Sole"+bs,B["leg"+hs].shoe);
            put("ShoeStripe"+bs,B["leg"+hs].shoe);
          });
          /* nest pivots: hand<el<sh, shoe<knee<hip (attach keeps world pose) */
          ["L","R"].forEach(function(hs){
            B["arm"+hs].el.attach(B["arm"+hs].hand);
            B["arm"+hs].sh.attach(B["arm"+hs].el);
            B["leg"+hs].knee.attach(B["leg"+hs].shoe);
            B["leg"+hs].hip.attach(B["leg"+hs].knee);
          });
          heroBody.remove(tmp);
          /* hide procedural hero (kept as fallback data for poses) */
          oldKids.forEach(function(c){c.visible=false;});
          hero.position.copy(sv.hp);hero.scale.setScalar(sv.hs);hero.rotation.y=sv.hr;
          heroBody.position.copy(sv.bp);heroBody.rotation.copy(sv.br);heroBody.scale.copy(sv.bs);
          window._blenderHero=B;
        }catch(e){/* keep old hero */}
        },undefined,function(){/* load fail: old hero stays */});
       }catch(e){}
      };
      document.head.appendChild(ms);
    }catch(e){}
  }
  if(window.requestIdleCallback)requestIdleCallback(start,{timeout:GFX.weakPhone?7000:2500});
  else setTimeout(start,GFX.weakPhone?3500:600);
})();
function syncBlenderHero(){
  var B=window._blenderHero;if(!B)return;
  B.head.rotation.copy(H.head.rotation);
  ["L","R"].forEach(function(s){
    B["arm"+s].sh.rotation.copy(H["arm"+s].sh.rotation);
    B["arm"+s].el.rotation.copy(H["arm"+s].el.rotation);
    B["arm"+s].hand.rotation.copy(H["arm"+s].hand.rotation);
    B["leg"+s].hip.rotation.copy(H["leg"+s].hip.rotation);
    B["leg"+s].knee.rotation.copy(H["leg"+s].knee.rotation);
    B["leg"+s].shoe.rotation.copy(H["leg"+s].shoe.rotation);
  });
}

/* ================= OBSTACLES / COINS / POWER-UPS ================= */
var stripeTex=canvasTex(256,64,function(g,w,h){
  g.fillStyle="#f7c948";g.fillRect(0,0,w,h);
  g.fillStyle="#141414";
  for(var x=-h;x<w+h;x+=52){g.beginPath();g.moveTo(x,h);g.lineTo(x+26,0);g.lineTo(x+52,0);g.lineTo(x+26,h);g.fill();}
});
stripeTex.wrapS=THREE.RepeatWrapping;
function makeBarrier(){
  var g=new THREE.Group();
  var bar=new THREE.Mesh(new THREE.BoxGeometry(2.1,0.42,0.16),
    new THREE.MeshStandardMaterial({map:stripeTex,roughness:0.7}));
  bar.position.y=0.78;bar.castShadow=true;g.add(bar);
  [-0.9,0.9].forEach(function(x){var leg=box(0.1,0.8,0.34,0x374151,0.6,0.3);leg.position.set(x,0.4,0);g.add(leg);});
  var lampM=new THREE.MeshStandardMaterial({color:0xff5533,emissive:0xff3300,emissiveIntensity:1.2});
  [-0.6,0,0.6].forEach(function(x){var l=new THREE.Mesh(new THREE.SphereGeometry(0.07,10,8),lampM);l.position.set(x,1.06,0);g.add(l);});
  g.userData={type:"barrier",clearH:0.72};
  return g;
}
function makeCrate(){
  var g=new THREE.Group();
  var woodTex=canvasTex(128,128,function(c,w,h){
    c.fillStyle="#a9743f";c.fillRect(0,0,w,h);
    c.strokeStyle="#6e451f";c.lineWidth=9;c.strokeRect(5,5,w-10,h-10);
    c.beginPath();c.moveTo(0,0);c.lineTo(w,h);c.moveTo(w,0);c.lineTo(0,h);c.stroke();
  });
  var m=new THREE.MeshStandardMaterial({map:woodTex,roughness:0.9});
  [[-0.42,0.42,0],[0.42,0.42,0.1],[0,1.24,-0.05]].forEach(function(p){
    var c=new THREE.Mesh(new THREE.BoxGeometry(0.82,0.82,0.82),m);
    c.position.set(p[0],p[1],p[2]);c.rotation.y=rand(-0.14,0.14);c.castShadow=true;c.receiveShadow=true;g.add(c);
  });
  g.userData={type:"crate",clearH:1.35};
  return g;
}
function makeCones(){
  var g=new THREE.Group();
  [-0.62,0,0.62].forEach(function(x){
    var cone=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.78,16),mat(0xe85d1f,0.65));
    cone.position.set(x,0.42,rand(-0.12,0.12));cone.castShadow=true;g.add(cone);
    var band=cyl(0.2,0.24,0.16,0xffffff,16);band.position.set(x,0.42,cone.position.z);g.add(band);
    var base=box(0.52,0.06,0.52,0xc24e18,0.8);base.position.set(x,0.03,cone.position.z);g.add(base);
  });
  g.userData={type:"cones",clearH:0.55};
  return g;
}
function makeBanner(){
  var g=new THREE.Group();
  [-1.25,1.25].forEach(function(x){var pole=cyl(0.055,0.055,3.1,0x374151,10);pole.position.set(x,1.55,0);g.add(pole);});
  var tex=canvasTex(512,128,function(c,w,h){
    c.fillStyle="#b91c1c";c.fillRect(0,0,w,h);
    c.strokeStyle="#ffd75e";c.lineWidth=8;c.strokeRect(8,8,w-16,h-16);
    c.fillStyle="#ffffff";c.font="bold 54px sans-serif";c.textAlign="center";c.textBaseline="middle";
    c.fillText("चिप्लिएर जा! ▼",w/2,h/2+2);
  });
  var board=new THREE.Mesh(new THREE.BoxGeometry(2.7,0.85,0.1),
    [mat(0x7a1020,0.7),mat(0x7a1020,0.7),mat(0x7a1020,0.7),mat(0x7a1020,0.7),
     new THREE.MeshStandardMaterial({map:tex,roughness:0.7}),mat(0x7a1020,0.7)]);
  board.position.y=1.95;board.castShadow=true;g.add(board);
  g.userData={type:"banner",clearH:99,slide:true};
  return g;
}
function wheel(r){
  var w=new THREE.Group();
  var tyre=new THREE.Mesh(new THREE.CylinderGeometry(r,r,r*0.55,18),mat(0x16181c,0.9));
  tyre.rotation.z=Math.PI/2;tyre.castShadow=true;w.add(tyre);
  var hub=new THREE.Mesh(new THREE.CylinderGeometry(r*0.45,r*0.45,r*0.6,12),mat(0xd7dde6,0.35,0.7));
  hub.rotation.z=Math.PI/2;w.add(hub);
  w.userData.isWheel=true;w.userData.radius=r;
  return w;
}

function makeDriver(shirtC){
  var d=new THREE.Group();
  var skin=mat(0xc98a5e,0.65),shirt=mat(shirtC||0x2563eb,0.75);
  var torso=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.26,0.55,12),shirt);torso.position.y=0.28;d.add(torso);
  var head=new THREE.Mesh(new THREE.SphereGeometry(0.21,16,12),skin);head.position.y=0.78;d.add(head);
  var cap=new THREE.Mesh(new THREE.SphereGeometry(0.22,16,8,0,Math.PI*2,0,Math.PI/2),mat(0x14161a,0.8));cap.position.y=0.82;d.add(cap);
  var brim=box(0.34,0.04,0.2,0x14161a,0.8);brim.position.set(0,0.86,0.24);d.add(brim);
  [-0.24,0.24].forEach(function(x){
    var arm=new THREE.Mesh(new THREE.CylinderGeometry(0.065,0.055,0.52,8),shirt);
    arm.position.set(x,0.38,0.24);arm.rotation.x=1.05;arm.rotation.z=x<0?0.35:-0.35;d.add(arm);
    var hand=new THREE.Mesh(new THREE.SphereGeometry(0.07,10,8),skin);
    hand.position.set(x*0.72,0.28,0.48);d.add(hand);
  });
  var sw=new THREE.Mesh(new THREE.TorusGeometry(0.24,0.035,8,24),mat(0x14161a,0.6));
  sw.position.set(0,0.3,0.5);sw.rotation.x=0.5;d.add(sw);
  d.userData.steer=sw;
  return d;
}
function makeTempo(){
  var g=new THREE.Group();
  var bodyC=pick([0x1e7a46,0x1d4ed8,0xc2410c,0x0e7490]);
  var cabin=box(1.7,1.05,1.15,bodyC,0.45,0.15);cabin.position.set(0,1.02,0.95);g.add(cabin);
  var shield=box(1.5,0.62,0.06,0x9fd4e8,0.15,0.4);shield.material.transparent=true;shield.material.opacity=0.45;shield.position.set(0,1.28,1.54);shield.rotation.x=-0.1;g.add(shield);
  var cargo=box(1.8,1.5,1.9,0xe8e2d4,0.7);cargo.position.set(0,1.28,-0.75);g.add(cargo);
  var roof=box(1.9,0.1,3.3,bodyC,0.5);roof.position.set(0,2.08,-0.1);g.add(roof);
  var signTex=canvasTex(256,64,function(c,w,h){
    c.fillStyle="#f5b921";c.fillRect(0,0,w,h);c.fillStyle="#141414";
    c.font="bold 38px sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText("टेम्पो",w/2,h/2);
  });
  var sign=new THREE.Mesh(new THREE.PlaneGeometry(1.3,0.33),new THREE.MeshStandardMaterial({map:signTex,roughness:0.7}));
  sign.position.set(0,1.82,1.54);g.add(sign);
  [-0.62,0.62].forEach(function(x){
    var hl=new THREE.Mesh(new THREE.SphereGeometry(0.11,12,10),
      new THREE.MeshStandardMaterial({color:0xfff3c4,emissive:0xffd75e,emissiveIntensity:0.8}));
    hl.position.set(x,0.78,1.54);g.add(hl);
  });
  var bumper=box(1.8,0.18,0.14,0x2f3a45,0.5,0.4);bumper.position.set(0,0.42,1.55);g.add(bumper);
  var tdrv=makeDriver(0x0e7490);tdrv.position.set(-0.42,0.72,0.78);g.add(tdrv);g.userData.driver=tdrv;
  var tpas=makeDriver(0xbe185d);tpas.position.set(0.45,0.72,0.72);tpas.scale.setScalar(0.92);g.add(tpas);
  [[-0.8,1.05],[0.8,1.05],[-0.8,-1.25],[0.8,-1.25]].forEach(function(p){
    var w=wheel(0.34);w.position.set(p[0],0.34,p[1]);g.add(w);
  });
  g.userData={type:"tempo",clearH:99,wide:1.05,depth:1.7};
  return g;
}
function makeScooter(){
  var g=new THREE.Group();
  var bodyC=pick([0xc81e3a,0x1e9bd7,0xf0a90c,0x37c978]);
  var floor=box(0.44,0.14,1.15,bodyC,0.4,0.2);floor.position.set(0,0.42,0);g.add(floor);
  var front=box(0.46,0.85,0.2,bodyC,0.4,0.2);front.position.set(0,0.85,0.55);front.rotation.x=0.22;g.add(front);
  var seat=box(0.46,0.16,0.85,0x1c1c22,0.8);seat.position.set(0,0.92,-0.35);g.add(seat);
  var rear=box(0.5,0.55,0.62,bodyC,0.4,0.2);rear.position.set(0,0.62,-0.62);g.add(rear);
  var bar=cyl(0.035,0.035,0.62,0x2f3a45,8);bar.rotation.z=Math.PI/2;bar.position.set(0,1.32,0.62);g.add(bar);
  [-0.33,0.33].forEach(function(x){
    var stem=cyl(0.025,0.025,0.3,0x2f3a45,6);stem.position.set(x,1.48,0.62);g.add(stem);
    var mir=sph(0.09,0xd7dde6);mir.scale.set(1,0.75,0.3);mir.position.set(x,1.64,0.62);g.add(mir);
  });
  var hl=new THREE.Mesh(new THREE.SphereGeometry(0.1,12,10),
    new THREE.MeshStandardMaterial({color:0xfff3c4,emissive:0xffd75e,emissiveIntensity:0.9}));
  hl.position.set(0,1.18,0.68);g.add(hl);
  [[0,0.72],[0,-0.78]].forEach(function(p){var w=wheel(0.27);w.position.set(p[0],0.27,p[1]);g.add(w);});
  var rider=makeDriver(0xc81e3a);rider.position.set(0,0.95,-0.18);rider.scale.setScalar(1.05);g.add(rider);g.userData.driver=rider;
  [-0.2,0.2].forEach(function(x){var leg=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.065,0.62,8),mat(0x1f2937,0.8));leg.position.set(x,0.68,0.08);leg.rotation.x=0.55;g.add(leg);});
  g.userData={type:"scooter",clearH:1.5,wide:0.55,depth:0.95};
  return g;
}
function makeTaxi(){
  var g=new THREE.Group();
  var paint=new THREE.MeshStandardMaterial({color:pick([0xf2f0ea,0xf5c542,0xd8dde3]),roughness:0.32,metalness:0.25});
  var glass=new THREE.MeshStandardMaterial({color:0x2c4a66,roughness:0.14,metalness:0.5,transparent:true,opacity:0.55});
  var lower=new THREE.Mesh(new THREE.BoxGeometry(1.82,0.62,3.7),paint);
  lower.position.y=0.62;lower.castShadow=true;lower.receiveShadow=true;g.add(lower);
  var nose=new THREE.Mesh(new THREE.SphereGeometry(0.5,20,14),paint);
  nose.scale.set(1.78,0.62,1.15);nose.position.set(0,0.66,1.72);nose.castShadow=true;g.add(nose);
  var cabin=new THREE.Mesh(new THREE.BoxGeometry(1.62,0.62,1.95),glass);
  cabin.position.set(0,1.2,-0.18);cabin.castShadow=true;g.add(cabin);
  var roofT=new THREE.Mesh(new THREE.BoxGeometry(1.7,0.09,2.05),paint);
  roofT.position.set(0,1.55,-0.18);roofT.castShadow=true;g.add(roofT);
  var signTex2=canvasTex(192,64,function(c,w,h){
    c.fillStyle="#141414";c.fillRect(0,0,w,h);c.fillStyle="#ffd75e";
    c.font="bold 40px sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText("TAXI",w/2,h/2);
  });
  var tsign=new THREE.Mesh(new THREE.BoxGeometry(0.72,0.26,0.34),
    [mat(0x141414,0.6),mat(0x141414,0.6),mat(0x141414,0.6),mat(0x141414,0.6),
     new THREE.MeshStandardMaterial({map:signTex2,roughness:0.6}),mat(0x141414,0.6)]);
  tsign.position.set(0,1.74,-0.18);g.add(tsign);
  [-0.62,0.62].forEach(function(x){
    var hl=new THREE.Mesh(new THREE.SphereGeometry(0.13,14,10),
      new THREE.MeshStandardMaterial({color:0xfff3c4,emissive:0xffd75e,emissiveIntensity:0.85}));
    hl.scale.set(1.25,0.8,0.5);hl.position.set(x,0.72,2.16);g.add(hl);
    var mir=sph(0.09,0x22262e);mir.scale.set(1.25,0.75,0.45);mir.position.set(x*1.42,1.22,0.72);g.add(mir);
  });
  var grille=box(0.9,0.2,0.06,0x22262e,0.45,0.4);grille.position.set(0,0.5,2.22);g.add(grille);
  var plate=box(0.52,0.15,0.03,0xffffff,0.5);plate.position.set(0,0.32,2.24);g.add(plate);
  [[-0.82,1.28],[0.82,1.28],[-0.82,-1.28],[0.82,-1.28]].forEach(function(pp){
    var w=wheel(0.36);w.position.set(pp[0],0.36,pp[1]);g.add(w);
  });
  var xdrv=makeDriver(0xf5b921);xdrv.position.set(-0.42,0.78,0.28);g.add(xdrv);
  var xpas=makeDriver(0x37c978);xpas.position.set(0.45,0.78,0.22);xpas.scale.setScalar(0.92);g.add(xpas);
  g.userData={type:"taxi",clearH:99,wide:1.08,depth:1.95,driver:xdrv};
  return g;
}

/* ================= RIDEABLE BIKE ================= */
function bikeWheel(){
  var w=new THREE.Group();
  var tyre=new THREE.Mesh(new THREE.TorusGeometry(0.34,0.085,12,28),mat(0x14161a,0.92));
  tyre.castShadow=true;w.add(tyre);
  var hub=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,0.1,14),mat(0xd7dde6,0.3,0.8));
  hub.rotation.z=Math.PI/2;w.add(hub);
  for(var i=0;i<6;i++){
    var spoke=new THREE.Mesh(new THREE.BoxGeometry(0.025,0.62,0.025),mat(0xb9c2cf,0.35,0.7));
    spoke.rotation.z=i*Math.PI/6;w.add(spoke);
  }
  var disc=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.13,0.03,18),mat(0x9aa5b4,0.3,0.8));
  disc.rotation.z=Math.PI/2;disc.position.x=0.05;w.add(disc);
  w.rotation.y=Math.PI/2;
  var holder=new THREE.Group();holder.add(w);holder.userData.spin=w;
  return holder;
}
function tube(x1,y1,z1,x2,y2,z2,r,color){
  var a=new THREE.Vector3(x1,y1,z1),b=new THREE.Vector3(x2,y2,z2);
  var len=a.distanceTo(b);
  var m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,10),mat(color,0.4,0.45));
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.sub(a).normalize());
  m.castShadow=true;return m;
}
function makeRideBike(color,style){
  var g=new THREE.Group();
  var red=(color==null?0xc81e3a:color), dark=0x1c1f26, chrome=0xd7dde6;
  var wF=bikeWheel();wF.position.set(0,0.42,-0.92);g.add(wF);
  var wB=bikeWheel();wB.position.set(0,0.42,0.88);g.add(wB);
  /* frame */
  g.add(tube(0,0.78,-0.72,0,0.52,0.05,0.045,red));
  g.add(tube(0,0.52,0.05,0,0.95,0.42,0.04,red));
  g.add(tube(0,0.95,0.42,0,0.42,0.88,0.035,dark));
  g.add(tube(0,0.52,0.05,0,0.42,0.88,0.035,dark));
  g.add(tube(0,0.82,-0.78,0,0.42,-0.92,0.04,chrome));
  g.add(tube(0,0.82,-0.78,0,1.08,-0.66,0.04,dark));
  /* tank + seat + tail */
  var tank=new THREE.Mesh(new THREE.SphereGeometry(0.24,22,16),
    new THREE.MeshStandardMaterial({color:red,roughness:0.22,metalness:0.35}));
  tank.scale.set(0.82,0.72,1.7);tank.position.set(0,0.88,-0.28);tank.castShadow=true;g.add(tank);
  var stripe=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.03,0.62),mat(0xf5b921,0.35,0.4));
  stripe.position.set(0,1.04,-0.28);g.add(stripe);
  var seat=new THREE.Mesh(new THREE.SphereGeometry(0.2,20,14),mat(0x14161a,0.75));
  seat.scale.set(0.85,0.42,2.0);seat.position.set(0,0.99,0.38);seat.castShadow=true;g.add(seat);
  var tail=box(0.3,0.1,0.42,red,0.35,0.3);tail.position.set(0,0.96,0.82);tail.rotation.x=-0.18;g.add(tail);
  var tailLight=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.07,0.04),
    new THREE.MeshStandardMaterial({color:0xff2233,emissive:0xff1122,emissiveIntensity:1.1}));
  tailLight.position.set(0,0.95,1.04);g.add(tailLight);
  /* engine + exhaust */
  var engine=box(0.42,0.4,0.55,0x3a414c,0.45,0.6);engine.position.set(0,0.5,-0.05);g.add(engine);
  var exhaust=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.07,0.85,14),mat(chrome,0.25,0.85));
  exhaust.rotation.x=Math.PI/2-0.1;exhaust.position.set(0.24,0.42,0.45);exhaust.castShadow=true;g.add(exhaust);
  /* handlebar + mirrors + headlight */
  var bar=cyl(0.028,0.028,0.72,dark,8);bar.rotation.z=Math.PI/2;bar.position.set(0,1.14,-0.64);g.add(bar);
  [-0.36,0.36].forEach(function(x){
    var grip=cyl(0.04,0.04,0.16,0x0e0f12,10);grip.rotation.z=Math.PI/2;grip.position.set(x,1.14,-0.64);g.add(grip);
    g.add(tube(x*0.8,1.14,-0.64,x,1.38,-0.6,0.018,dark));
    var mir=sph(0.085,chrome);mir.scale.set(1.25,0.8,0.32);mir.position.set(x,1.42,-0.6);g.add(mir);
  });
  var lamp=new THREE.Mesh(new THREE.SphereGeometry(0.11,16,12),
    new THREE.MeshStandardMaterial({color:0xfff3c4,emissive:0xffd75e,emissiveIntensity:1.2}));
  lamp.scale.set(1,1,0.7);lamp.position.set(0,1.0,-0.84);g.add(lamp);
  var shieldB=box(0.44,0.34,0.03,0x9fd4e8,0.15,0.4);shieldB.position.set(0,1.22,-0.78);shieldB.rotation.x=0.35;g.add(shieldB);
  /* fenders */
  [[-0.92],[0.88]].forEach(function(p){
    var fen=new THREE.Mesh(new THREE.TorusGeometry(0.45,0.05,8,18,Math.PI*0.85),mat(red,0.4,0.3));
    fen.position.set(0,0.44,p[0]);fen.rotation.y=Math.PI/2;fen.rotation.z=0.25;fen.castShadow=true;g.add(fen);
  });
  g.userData={wheelF:wF,wheelB:wB};
  return g;
}
function makeCycle(){
  var g=new THREE.Group();
  var frameC=0x0e7490, dark=0x1c1f26, chrome=0xd7dde6;
  function cycWheel(){
    var w=new THREE.Group();
    var tyre=new THREE.Mesh(new THREE.TorusGeometry(0.46,0.035,10,36),mat(0x14161a,0.9));
    tyre.castShadow=true;w.add(tyre);
    for(var i=0;i<8;i++){
      var spoke=new THREE.Mesh(new THREE.BoxGeometry(0.014,0.88,0.014),mat(0xb9c2cf,0.35,0.7));
      spoke.rotation.z=i*Math.PI/8;w.add(spoke);
    }
    var hub=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,0.08,12),mat(chrome,0.3,0.8));
    hub.rotation.z=Math.PI/2;w.add(hub);
    w.rotation.y=Math.PI/2;
    var holder=new THREE.Group();holder.add(w);holder.userData.spin=w;return holder;
  }
  var wF=cycWheel();wF.position.set(0,0.48,-0.78);g.add(wF);
  var wB=cycWheel();wB.position.set(0,0.48,0.78);g.add(wB);
  g.add(tube(0,0.95,-0.62,0,0.55,0.05,0.032,frameC));
  g.add(tube(0,0.55,0.05,0,1.02,0.34,0.03,frameC));
  g.add(tube(0,1.02,0.34,0,0.48,0.78,0.026,frameC));
  g.add(tube(0,0.55,0.05,0,0.48,0.78,0.026,frameC));
  g.add(tube(0,0.95,-0.62,0,0.48,-0.78,0.028,chrome));
  g.add(tube(0,0.95,-0.62,0,1.18,-0.56,0.028,dark));
  var bar=cyl(0.024,0.024,0.64,dark,8);bar.rotation.z=Math.PI/2;bar.position.set(0,1.2,-0.56);g.add(bar);
  [-0.32,0.32].forEach(function(x){
    var grip=cyl(0.035,0.035,0.14,0x0e0f12,10);grip.rotation.z=Math.PI/2;grip.position.set(x,1.2,-0.56);g.add(grip);
  });
  var bell=sph(0.05,0xf5b921);bell.scale.y=0.65;bell.position.set(0.14,1.26,-0.56);g.add(bell);
  var seat=new THREE.Mesh(new THREE.SphereGeometry(0.17,18,12),mat(0x5b3a1e,0.8));
  seat.scale.set(0.8,0.35,1.5);seat.position.set(0,1.06,0.36);seat.castShadow=true;g.add(seat);
  var basket=box(0.44,0.3,0.34,0xb45309,0.85);basket.position.set(0,0.92,-0.86);g.add(basket);
  var crank=new THREE.Group();crank.position.set(0,0.55,0.05);g.add(crank);
  [-1,1].forEach(function(sd){
    var armP=box(0.03,0.34,0.03,chrome,0.35,0.7);armP.position.set(sd*0.09,sd*0.1,0);crank.add(armP);
    var pedal=box(0.16,0.03,0.1,dark,0.6);pedal.position.set(sd*0.13,sd*0.24,0);crank.add(pedal);
  });
  var lamp=sph(0.07,0xfff3c4);lamp.position.set(0,1.05,-0.72);g.add(lamp);
  g.userData={wheelF:wF,wheelB:wB,crank:crank,isCycle:true};
  return g;
}
var VEHICLE_DEFS={
  sport:{label:"🏍️ SPORT BIKE",factor:1.38,dur:12,color:0xc81e3a,motor:true},
  cruiser:{label:"🏍️ CRUISER",factor:1.24,dur:14,color:0x0f766e,motor:true},
  dirt:{label:"🏍️ DIRT BIKE",factor:1.31,dur:12,color:0xea580c,motor:true},
  cycle:{label:"🚲 CYCLE",factor:0.84,dur:16,color:0x0e7490,motor:false}
};
var rideVehicles={sport:makeRideBike(0xc81e3a),cruiser:makeRideBike(0x0f766e),dirt:makeRideBike(0xea580c),cycle:makeCycle()};
Object.keys(rideVehicles).forEach(function(k){rideVehicles[k].visible=false;scene.add(rideVehicles[k]);});
var rideBike=rideVehicles.sport;
function hideAllVehicles(){Object.keys(rideVehicles).forEach(function(k){rideVehicles[k].visible=false;});}
/* jetpack for fly power */
var jetpack=new THREE.Group();
[-0.22,0.22].forEach(function(x){
  var tankM=cyl(0.13,0.13,0.62,0x38bdf8,14);tankM.position.set(x,0,0);jetpack.add(tankM);
  var cap=sph(0.13,0xf5b921);cap.position.set(x,0.34,0);jetpack.add(cap);
  var flame=new THREE.Mesh(new THREE.ConeGeometry(0.11,0.55,14),
    new THREE.MeshBasicMaterial({color:0xff8c1a,transparent:true,opacity:0.9}));
  flame.rotation.x=Math.PI;flame.position.set(x,-0.55,0);jetpack.add(flame);
  if(!jetpack.userData.flames)jetpack.userData.flames=[];
  jetpack.userData.flames.push(flame);
});
var jetPlate=box(0.56,0.5,0.1,0x1e3a8a,0.5,0.4);jetpack.add(jetPlate);
jetpack.visible=false;scene.add(jetpack);
/* shield life bubble around hero */
var shieldBubble=new THREE.Mesh(new THREE.SphereGeometry(1.05,28,20),
  new THREE.MeshStandardMaterial({color:0x38bdf8,transparent:true,opacity:0.34,roughness:0.12,metalness:0.1,emissive:0x0284c7,emissiveIntensity:0.95,side:THREE.DoubleSide,depthWrite:false}));
shieldBubble.scale.set(1,1.25,1);shieldBubble.visible=false;scene.add(shieldBubble);
var shieldRing=new THREE.Mesh(new THREE.TorusGeometry(1.02,0.035,10,40),
  new THREE.MeshBasicMaterial({color:0x7dd3fc,transparent:true,opacity:0.85}));
shieldRing.rotation.x=Math.PI/2.3;shieldRing.visible=false;scene.add(shieldRing);
var shieldRing2=new THREE.Mesh(new THREE.TorusGeometry(1.08,0.04,10,44),
  new THREE.MeshBasicMaterial({color:0x38bdf8,transparent:true,opacity:0.9}));
shieldRing2.visible=false;scene.add(shieldRing2);
var shieldIconTex=canvasTex(256,128,function(c,w,h){
  c.font="bold 54px sans-serif";c.textAlign="center";c.textBaseline="middle";
  c.shadowColor="rgba(0,0,0,.8)";c.shadowBlur=10;
  c.fillText("🛡️",w/2,38);
  c.font="900 40px sans-serif";c.fillStyle="#7dd3fc";c.strokeStyle="#082f49";c.lineWidth=8;
  c.strokeText("SHIELD",w/2,96);c.fillText("SHIELD",w/2,96);
});
var shieldIcon=new THREE.Sprite(new THREE.SpriteMaterial({map:shieldIconTex,transparent:true,depthWrite:false}));
shieldIcon.scale.set(1.9,0.95,1);shieldIcon.visible=false;scene.add(shieldIcon);
function setShieldVisual(v){shieldBubble.visible=v;shieldRing.visible=v;shieldRing2.visible=v;shieldIcon.visible=v;}

/* ================= POLICE + JAIL (crash fun scene) ================= */
function makePolice(){
  var g=new THREE.Group();
  var uniform=0x1e3a8a, dark=0x111827, skin=0xe8c39a;
  var torso=box(0.46,0.62,0.28,uniform,0.7);torso.position.y=1.38;g.add(torso);
  var belt=box(0.48,0.09,0.3,dark,0.6);belt.position.y=1.08;g.add(belt);
  var badge=sph(0.045,0xf5b921);badge.scale.z=0.4;badge.position.set(0.13,1.52,-0.16);g.add(badge);
  var head=sph(0.17,skin);head.scale.set(0.9,1.1,0.95);head.position.y=1.92;g.add(head);
  var capTop=sph(0.175,uniform);capTop.scale.set(0.92,0.55,0.95);capTop.position.y=2.06;g.add(capTop);
  var brim=sph(0.13,dark);brim.scale.set(1.05,0.14,0.62);brim.position.set(0,2.0,-0.16);g.add(brim);
  [-1,1].forEach(function(sd){
    var lens=sph(0.05,0x0a0c10);lens.scale.set(1.2,0.85,0.35);lens.position.set(sd*0.065,1.95,-0.15);g.add(lens);
  });
  var arms={},legs={};
  [-1,1].forEach(function(sd){
    var sh=new THREE.Group();sh.position.set(sd*0.29,1.62,0);g.add(sh);
    var upper=cyl(0.07,0.06,0.42,uniform);upper.position.y=-0.2;sh.add(upper);
    var el=new THREE.Group();el.position.y=-0.42;sh.add(el);
    var fore=cyl(0.055,0.05,0.38,uniform);fore.position.y=-0.18;el.add(fore);
    var hand=sph(0.06,skin);hand.position.y=-0.4;el.add(hand);
    arms[sd<0?"L":"R"]={sh:sh,el:el};
    var hip=new THREE.Group();hip.position.set(sd*0.13,1.04,0);g.add(hip);
    var thigh=cyl(0.09,0.075,0.5,dark);thigh.position.y=-0.26;hip.add(thigh);
    var knee=new THREE.Group();knee.position.y=-0.52;hip.add(knee);
    var shin=cyl(0.065,0.055,0.46,dark);shin.position.y=-0.23;knee.add(shin);
    var shoe=box(0.13,0.09,0.28,0x0a0a0a,0.5);shoe.position.set(0,-0.48,-0.05);knee.add(shoe);
    legs[sd<0?"L":"R"]={hip:hip,knee:knee};
  });
  g.userData={arms:arms,legs:legs};
  g.visible=false;scene.add(g);
  return g;
}
var policeL=makePolice(), policeR=makePolice();
function makePoliceCar(){
  var g=new THREE.Group();
  var paint=new THREE.MeshStandardMaterial({color:0xf2f4f8,roughness:0.3,metalness:0.25});
  var blue=new THREE.MeshStandardMaterial({color:0x1e3a8a,roughness:0.4,metalness:0.2});
  var glass=new THREE.MeshStandardMaterial({color:0x22384f,roughness:0.14,metalness:0.5,transparent:true,opacity:0.6});
  var lower=new THREE.Mesh(new THREE.BoxGeometry(1.86,0.62,3.9),paint);
  lower.position.y=0.62;lower.castShadow=true;lower.receiveShadow=true;g.add(lower);
  var stripe=new THREE.Mesh(new THREE.BoxGeometry(1.9,0.3,3.94),blue);
  stripe.position.y=0.52;g.add(stripe);
  var nose=new THREE.Mesh(new THREE.SphereGeometry(0.5,20,14),paint);
  nose.scale.set(1.82,0.62,1.15);nose.position.set(0,0.66,1.82);nose.castShadow=true;g.add(nose);
  var cabin=new THREE.Mesh(new THREE.BoxGeometry(1.64,0.62,2.0),glass);
  cabin.position.set(0,1.2,-0.2);cabin.castShadow=true;g.add(cabin);
  var roofT=new THREE.Mesh(new THREE.BoxGeometry(1.72,0.09,2.1),paint);
  roofT.position.set(0,1.55,-0.2);roofT.castShadow=true;g.add(roofT);
  var pTex=canvasTex(256,64,function(c,w,h){
    c.fillStyle="#1e3a8a";c.fillRect(0,0,w,h);c.fillStyle="#ffffff";
    c.font="900 42px sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText("POLICE",w/2,h/2);
  });
  [-0.95,0.95].forEach(function(x){
    var side=new THREE.Mesh(new THREE.PlaneGeometry(1.9,0.46),
      new THREE.MeshStandardMaterial({map:pTex,roughness:0.5}));
    side.position.set(x,0.72,-0.1);side.rotation.y=x<0?-Math.PI/2:Math.PI/2;g.add(side);
  });
  var redMat=new THREE.MeshStandardMaterial({color:0xe63946,emissive:0xe63946,emissiveIntensity:1.6,roughness:0.3});
  var blueMat=new THREE.MeshStandardMaterial({color:0x2563eb,emissive:0x2563eb,emissiveIntensity:0.15,roughness:0.3});
  var barBase=box(1.15,0.09,0.34,0x14161a,0.5,0.3);barBase.position.set(0,1.66,-0.2);g.add(barBase);
  var redLamp=box(0.52,0.17,0.3,0xe63946,0.3);redLamp.material=redMat;redLamp.position.set(-0.29,1.79,-0.2);g.add(redLamp);
  var blueLamp=box(0.52,0.17,0.3,0x2563eb,0.3);blueLamp.material=blueMat;blueLamp.position.set(0.29,1.79,-0.2);g.add(blueLamp);
  [-0.62,0.62].forEach(function(x){
    var hl=new THREE.Mesh(new THREE.SphereGeometry(0.13,14,10),
      new THREE.MeshStandardMaterial({color:0xfff3c4,emissive:0xffd75e,emissiveIntensity:0.95}));
    hl.scale.set(1.25,0.8,0.5);hl.position.set(x,0.72,2.26);g.add(hl);
  });
  var wheels=[];
  [[-0.84,1.32],[0.84,1.32],[-0.84,-1.32],[0.84,-1.32]].forEach(function(pp){
    var w=wheel(0.37);w.position.set(pp[0],0.37,pp[1]);g.add(w);wheels.push(w);
  });
  var pdrv=makeDriver(0x1e3a8a);pdrv.position.set(-0.42,0.78,0.25);g.add(pdrv);
  g.userData={wheels:wheels,redMat:redMat,blueMat:blueMat,lastX:0};
  g.visible=false;scene.add(g);
  return g;
}
var policeCar=makePoliceCar();
var jailGroup=new THREE.Group();jailGroup.visible=false;scene.add(jailGroup);
var jailDoor=null;
(function buildJail(){
  var barM=0x374151;
  var back=box(3.4,3.0,0.15,0x8a94a6,0.9);back.position.set(0,1.5,-1.1);jailGroup.add(back);
  [-1.65,1.65].forEach(function(x){var side=box(0.15,3.0,2.2,0x6b7686,0.9);side.position.set(x,1.5,0);jailGroup.add(side);});
  var roof=box(3.5,0.18,2.3,0x374151,0.9);roof.position.y=3.05;jailGroup.add(roof);
  var sign=box(1.7,0.42,0.08,0xf5b921,0.5);sign.position.set(0,3.35,0.9);jailGroup.add(sign);
  for(var i=0;i<9;i++){
    var bar=cyl(0.035,0.035,2.9,barM,10);bar.position.set(-1.5+i*0.375,1.45,1.05);jailGroup.add(bar);
  }
  [0.25,1.45,2.65].forEach(function(y){
    var rail=box(3.3,0.09,0.09,barM,0.5,0.4);rail.position.set(0,y,1.05);jailGroup.add(rail);
  });
  jailDoor=new THREE.Group();
  for(var j=0;j<4;j++){
    var dbar=cyl(0.04,0.04,2.9,0x111827,10);dbar.position.set(j*0.36,1.45,0);jailDoor.add(dbar);
  }
  var lock=box(0.2,0.26,0.1,0xf5b921,0.35,0.6);lock.position.set(0.1,1.35,0.08);jailDoor.add(lock);
  jailDoor.position.set(1.9,0,1.18);jailGroup.add(jailDoor);
})();
var jailState={active:false,done:false,frustrated:false,clang:false};
/* wrist handcuffs shown on hero during jail scene */
H.cuffL=new THREE.Mesh(new THREE.TorusGeometry(0.11,0.032,10,20),
  new THREE.MeshStandardMaterial({color:0xd7dde6,roughness:0.25,metalness:0.95,emissive:0x7f1d1d,emissiveIntensity:0.4}));
H.cuffR=H.cuffL.clone();
H.cuffL.visible=false;H.cuffR.visible=false;
H.armL.hand.add(H.cuffL);H.armR.hand.add(H.cuffR);
function startJailScene(){
  jailState={active:true,done:false,frustrated:false,clang:false,
    starts:[[G.x-3.85,-0.65],[G.x-2.25,-0.65]]};
  policeL.visible=true;policeR.visible=true;jailGroup.visible=true;H.cuffL.visible=true;H.cuffR.visible=true;
  jailGroup.position.set(G.x,0,-6.8);
  jailDoor.position.x=1.9;
  policeCar.visible=true;
  policeCar.scale.setScalar(0.86);policeCar.position.set(G.x-9.5,0,-2.2);
  policeCar.rotation.set(0,Math.PI/2,0);
  policeCar.userData.lastX=policeCar.position.x;
  policeL.position.set(jailState.starts[0][0],0,jailState.starts[0][1]);
  policeR.position.set(jailState.starts[1][0],0,jailState.starts[1][1]);
  policeL.rotation.y=Math.PI;policeR.rotation.y=Math.PI;
  $("jailSkip").style.display="block";
  try{if(window.__loadAudioCore)window.__loadAudioCore();}catch(e){}
  showSubtitle({ne:"🚨 Police pachhi lagyo! Bhag bhag!",en:"Police chase! Run!"});setTimeout(function(){if(G.mode==="over"&&G.overT<2.2)showSubtitle({ne:"🚨 Police pachhi lagyo! Bhag bhag!",en:"Police chase! Run!"});},1300);
  prewarmClip("nepalpolicefull");prewarmClip("jhaparrest");prewarmClip("jhaparrest3");
  sfx("siren");
}
function endJailScene(showPanel){
  if(!jailState.active&&!showPanel)return;
  jailState.active=false;jailState.done=true;
  policeL.visible=false;policeR.visible=false;policeCar.visible=false;jailGroup.visible=false;H.cuffL.visible=false;H.cuffR.visible=false;
  $("jailSkip").style.display="none";
  $("jailText").classList.remove("show");
  if(showPanel&&G.mode==="over"){
    $("overPanel").classList.add("open");
    $("touch").style.display="none";
  }
}


var OBSTACLE_FACTORIES=[makeBarrier,makeCrate,makeCones,makeBanner,makeTempo,makeScooter,makeTaxi];

/* coins */
var coinGeo=new THREE.CylinderGeometry(0.34,0.34,0.09,16);
var coinMat=new THREE.MeshStandardMaterial({color:0xf5b921,roughness:0.25,metalness:0.85,emissive:0x8a5c00,emissiveIntensity:0.35});
var coinInnerGeo=new THREE.CylinderGeometry(0.24,0.24,0.11,24);
var coinInnerMat=new THREE.MeshStandardMaterial({color:0xffd75e,roughness:0.2,metalness:0.9});
function makeCoin(){
  var g=new THREE.Group();
  var a=new THREE.Mesh(coinGeo,coinMat);a.rotation.x=Math.PI/2;g.add(a);
  var b=new THREE.Mesh(coinInnerGeo,coinInnerMat);b.rotation.x=Math.PI/2;g.add(b);
  return g;
}
/* handcuff trap: touch = police arrest / jail */
function makeHandcuff(){
  var g=new THREE.Group();
  var steel=new THREE.MeshStandardMaterial({color:0xe9edf2,roughness:0.16,metalness:1.0,emissive:0x11151c,emissiveIntensity:0.25});
  [-0.34,0.34].forEach(function(x){
    var ring=new THREE.Mesh(new THREE.TorusGeometry(0.35,0.075,14,36),steel);
    ring.position.x=x;ring.castShadow=true;g.add(ring);
    var lock=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.14,0.1),
      new THREE.MeshStandardMaterial({color:0xb9c2cc,emissive:0x222831,emissiveIntensity:0.3,roughness:0.2,metalness:1.0}));
    lock.position.set(x,0.4,0);g.add(lock);
  });
  for(var i=0;i<3;i++){
    var link=new THREE.Mesh(new THREE.TorusGeometry(0.09,0.028,8,16),steel);
    link.position.x=-0.17+i*0.17;link.rotation.y=i%2?Math.PI/2:0;g.add(link);
  }
  var glow=new THREE.Mesh(new THREE.TorusGeometry(0.95,0.045,10,44),
    new THREE.MeshStandardMaterial({color:0xf5b921,emissive:0xf5b921,emissiveIntensity:0.55,transparent:true,opacity:0.55}));
  g.add(glow);g.userData.glow=glow;
  var tex=canvasTex(320,112,function(c,w,h){
    c.font="900 62px sans-serif";c.textAlign="center";c.textBaseline="middle";
    c.fillStyle="#ffffff";c.strokeStyle="#e63946";c.lineWidth=8;
    c.font="900 44px sans-serif";c.strokeText("⚠ HATHKADI · JAIL",w/2,h/2);c.fillText("⚠ HATHKADI · JAIL",w/2,h/2);
  });
  var spr=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));
  spr.scale.set(2.9,1.0,1);spr.position.y=1.1;g.add(spr);
  return g;
}
/* fun Nepali food bonus items: momo / chiya / masu / energy drink */
var FOOD_DEFS=[
  {emoji:"🥟",kind:"momo",name:"Momo",text:"🥟 Momo khau! +75",color:0xffd75e},
  {emoji:"🍵",name:"Chiya",text:"🍵 Chiya time! +75",color:0xfb923c},
  {emoji:"🍖",kind:"masu",name:"Masu",text:"🍖 Masu lover! +75",color:0xe63946},
  {emoji:"⚡",name:"Extreme Energy",kind:"energy",text:"⚡ EXTREME ENERGY! +75",color:0x2447d6}
];
function makeFood(){
  var def=pick(FOOD_DEFS);
  var g=new THREE.Group();
  if(def.kind==="energy"){
    /* Generic slim energy can inspired by Prabin's reference photo:
       royal-blue body, silver diagonal panels, yellow brush X, red bold
       EXTREME lettering and a white CLASSIC band. No brand logo copied. */
    var bottle=new THREE.Group();
    var labelTex=canvasTex(1024,640,function(c,w,h){
      function panel(x){
        var cx=x+256;
        var grad=c.createLinearGradient(x,0,x+512,0);
        grad.addColorStop(0,"#101f8f");grad.addColorStop(0.28,"#2447d6");
        grad.addColorStop(0.52,"#3157ea");grad.addColorStop(0.78,"#1732b8");
        grad.addColorStop(1,"#0d1d7d");
        c.fillStyle=grad;c.fillRect(x,0,512,h);

        /* broad silver diagonal artwork, similar energy to the reference */
        c.save();c.beginPath();c.rect(x,0,512,h);c.clip();
        c.fillStyle="#e8edf5";
        c.beginPath();
        c.moveTo(x+54,132);c.lineTo(x+190,42);c.lineTo(x+512,42);
        c.lineTo(x+512,126);c.lineTo(x+306,126);c.lineTo(x+306,252);
        c.lineTo(x+512,252);c.lineTo(x+512,336);c.lineTo(x+306,336);
        c.lineTo(x+190,440);c.lineTo(x+54,440);c.lineTo(x+54,336);
        c.lineTo(x+190,336);c.lineTo(x+190,210);c.lineTo(x+54,210);
        c.closePath();c.fill();
        c.fillStyle="#2447d6";c.fillRect(x+190,126,116,210);
        c.restore();

        c.textAlign="center";c.textBaseline="alphabetic";
        c.fillStyle="#ff1838";c.font="900 31px Arial, sans-serif";
        c.fillText("#EXTREMEENERGY",cx,38);

        /* hand-painted yellow X */
        c.save();c.translate(cx+58,372);c.rotate(-0.08);
        c.strokeStyle="#ffe600";c.lineCap="round";
        c.lineWidth=34;c.beginPath();c.moveTo(-112,-76);c.lineTo(112,76);c.stroke();
        c.lineWidth=30;c.beginPath();c.moveTo(104,-82);c.lineTo(-92,88);c.stroke();
        c.lineWidth=10;c.beginPath();c.moveTo(-128,-52);c.lineTo(-84,-38);c.stroke();
        c.beginPath();c.moveTo(86,58);c.lineTo(132,72);c.stroke();
        c.restore();

        c.fillStyle="#ff1838";c.font="900 88px Arial Black, Arial, sans-serif";
        c.fillText("EXTREME",cx,492);
        c.fillStyle="#ffffff";c.font="900 39px Arial, sans-serif";
        c.fillText("ENERGY",cx,535);
        c.fillStyle="#ff1838";
        c.fillRect(x+58,508,58,7);c.fillRect(x+58,522,58,7);
        c.fillRect(x+396,508,58,7);c.fillRect(x+396,522,58,7);

        /* white classic band near the base */
        c.fillStyle="#f4f6fa";c.fillRect(x,562,512,42);
        c.fillStyle="#1732b8";c.font="900 27px Arial, sans-serif";
        c.fillText("CLASSIC",cx,594);

        /* chilled condensation droplets */
        for(var i=0;i<150;i++){
          var dx=x+((i*73)%512),dy=(i*47)%640,r=1+(i%4);
          c.beginPath();c.arc(dx,dy,r,0,Math.PI*2);
          c.fillStyle="rgba(255,255,255,"+(0.16+(i%5)*0.05)+")";c.fill();
        }
      }
      panel(0);panel(512);
    });
    labelTex.wrapS=THREE.RepeatWrapping;

    var canMat=new THREE.MeshStandardMaterial({
      map:labelTex,roughness:0.22,metalness:0.48,
      emissive:0x102a8a,emissiveIntensity:0.16
    });
    var body=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.34,1.18,40,1,false),canMat);
    body.castShadow=true;bottle.add(body);

    var silver=new THREE.MeshStandardMaterial({color:0xd9e0ea,roughness:0.16,metalness:0.95});
    var darkSilver=new THREE.MeshStandardMaterial({color:0x9aa5b5,roughness:0.24,metalness:0.9});

    /* tapered aluminium shoulders and rolled rims */
    var topShoulder=new THREE.Mesh(new THREE.CylinderGeometry(0.285,0.34,0.11,40),silver);
    topShoulder.position.y=0.645;bottle.add(topShoulder);
    var bottomShoulder=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.29,0.10,40),darkSilver);
    bottomShoulder.position.y=-0.64;bottle.add(bottomShoulder);

    var top=new THREE.Mesh(new THREE.CylinderGeometry(0.285,0.285,0.035,40),silver);
    top.position.y=0.715;bottle.add(top);
    var topRim=new THREE.Mesh(new THREE.TorusGeometry(0.285,0.025,10,44),silver);
    topRim.rotation.x=Math.PI/2;topRim.position.y=0.735;bottle.add(topRim);
    var bottomRim=new THREE.Mesh(new THREE.TorusGeometry(0.29,0.024,10,44),darkSilver);
    bottomRim.rotation.x=Math.PI/2;bottomRim.position.y=-0.69;bottle.add(bottomRim);

    /* pull tab and rivet */
    var tab=new THREE.Mesh(new THREE.TorusGeometry(0.105,0.018,8,28),darkSilver);
    tab.rotation.x=Math.PI/2;tab.scale.set(0.72,1.25,1);
    tab.position.set(0,0.745,0.035);bottle.add(tab);
    var rivet=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,0.025,20),darkSilver);
    rivet.position.set(0,0.745,-0.09);bottle.add(rivet);

    bottle.rotation.z=0.10;
    bottle.rotation.y=1.6;
    g.add(bottle);g.userData.ring=null;g.userData.bottle=bottle;
  }else if(def.kind==="momo"||def.kind==="masu"){
    /* afai banayeko halka 3D: momo steamer / roast chicken
       (Sketchfab model download login bina mildaina, momo 330k tri bhari) */
    var dish=new THREE.Group();
    if(def.kind==="momo"){
      var bamboo=new THREE.MeshStandardMaterial({color:0xc99a5b,roughness:0.75});
      var bambooD=new THREE.MeshStandardMaterial({color:0xa87c42,roughness:0.8});
      var basket=new THREE.Mesh(new THREE.CylinderGeometry(0.62,0.55,0.34,24,1,true),bamboo);
      basket.material.side=THREE.DoubleSide;dish.add(basket);
      [-0.17,0.02,0.17].forEach(function(y){
        var band=new THREE.Mesh(new THREE.TorusGeometry(0.615,0.028,8,32),bambooD);
        band.rotation.x=Math.PI/2;band.position.y=y;dish.add(band);
      });
      var base=new THREE.Mesh(new THREE.CylinderGeometry(0.56,0.56,0.05,24),bambooD);
      base.position.y=-0.16;dish.add(base);
      var dough=new THREE.MeshStandardMaterial({color:0xfff6e8,roughness:0.45});
      [[0,0],[0.34,0.1],[-0.34,0.1],[0.18,-0.3],[-0.18,-0.3],[0.05,0.36]].forEach(function(pt){
        var mo=new THREE.Mesh(new THREE.SphereGeometry(0.19,16,12),dough);
        mo.scale.set(1,0.78,1);mo.position.set(pt[0],0.2,pt[1]);mo.castShadow=true;dish.add(mo);
        var pleat=new THREE.Mesh(new THREE.ConeGeometry(0.09,0.12,10),dough);
        pleat.position.set(pt[0],0.36,pt[1]);dish.add(pleat);
      });
      var lid=new THREE.Mesh(new THREE.ConeGeometry(0.6,0.28,24,1,true),bamboo);
      lid.material=bamboo;lid.position.set(0.72,0.28,-0.25);lid.rotation.z=0.9;dish.add(lid);
    }else{
      var plate=new THREE.Mesh(new THREE.CylinderGeometry(0.72,0.5,0.09,28),
        new THREE.MeshStandardMaterial({color:0xf4f6f8,roughness:0.25,metalness:0.15}));
      plate.position.y=-0.34;dish.add(plate);
      var skin=new THREE.MeshStandardMaterial({color:0xb35c1e,roughness:0.32,metalness:0.05,emissive:0x5a2a08,emissiveIntensity:0.25});
      var skinD=new THREE.MeshStandardMaterial({color:0x8f4515,roughness:0.38});
      var body=new THREE.Mesh(new THREE.SphereGeometry(0.52,24,18),skin);
      body.scale.set(1.15,0.88,0.92);body.position.y=0.05;body.castShadow=true;dish.add(body);
      [-1,1].forEach(function(sd){
        var leg=new THREE.Mesh(new THREE.SphereGeometry(0.26,16,12),skinD);
        leg.scale.set(1,0.85,1.25);leg.position.set(sd*0.42,-0.08,0.34);leg.rotation.y=sd*0.5;dish.add(leg);
        var bone=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,0.34,10),
          new THREE.MeshStandardMaterial({color:0xfff8ec,roughness:0.4}));
        bone.position.set(sd*0.55,0.12,0.62);bone.rotation.x=1.0;bone.rotation.z=sd*0.35;dish.add(bone);
        var knob=new THREE.Mesh(new THREE.SphereGeometry(0.085,12,10),bone.material);
        knob.position.set(sd*0.61,0.27,0.74);dish.add(knob);
        var wing=new THREE.Mesh(new THREE.SphereGeometry(0.24,14,10),skinD);
        wing.scale.set(0.45,0.8,1.15);wing.position.set(sd*0.58,0.12,-0.08);wing.rotation.z=sd*0.4;dish.add(wing);
      });
      var garnish=new THREE.Mesh(new THREE.TorusGeometry(0.6,0.045,8,36),
        new THREE.MeshStandardMaterial({color:0x37c978,roughness:0.6}));
      garnish.rotation.x=Math.PI/2;garnish.position.y=-0.27;dish.add(garnish);
    }
    dish.rotation.y=0.4;dish.scale.setScalar(1.35);g.add(dish);g.userData.bottle=dish;
    var ring2=new THREE.Mesh(new THREE.TorusGeometry(0.78,0.035,10,44),
      new THREE.MeshStandardMaterial({color:def.color,emissive:def.color,emissiveIntensity:1.0,roughness:0.3}));
    ring2.rotation.x=Math.PI/2.4;g.add(ring2);g.userData.ring=ring2;
  }else{
    var tex=canvasTex(160,160,function(c,w,h){
      c.font="118px sans-serif";c.textAlign="center";c.textBaseline="middle";
      c.shadowColor="rgba(0,0,0,.65)";c.shadowBlur=12;c.fillText(def.emoji,w/2,h/2+6);
    });
    var spr=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));
    spr.scale.set(0.92,0.92,1);g.add(spr);
    var ring=new THREE.Mesh(new THREE.TorusGeometry(0.55,0.035,10,40),
      new THREE.MeshStandardMaterial({color:def.color,emissive:def.color,emissiveIntensity:1.0,roughness:0.3}));
    ring.rotation.x=Math.PI/2.4;g.add(ring);g.userData.ring=ring;
  }
  var glow=new THREE.Mesh(new THREE.TorusGeometry(0.62,0.03,10,44),
    new THREE.MeshStandardMaterial({color:def.color,emissive:def.color,emissiveIntensity:1.1,roughness:0.25}));
  glow.rotation.x=Math.PI/2;glow.position.y=-0.62;g.add(glow);g.userData.glow=glow;
  g.userData.food=def;
  return g;
}
function maybeSpawnFood(lane,z){
  if(Math.random()>0.20)return;
  var f=makeFood();f.position.set(LANES[lane],1.0,z);
  scene.add(f);foodsArr.push(f);
}
/* power-ups */
var POWER_DEFS={
  shield:{color:0x1e9bd7,label:"🛡",name:"Falam Shield"},
  magnet:{color:0xe63946,label:"🧲",name:"Magnet"},
  double:{color:0xf5b921,label:"2×",name:"2× Score"},
  fly:{color:0x38bdf8,label:"🚀",name:"Udne Power"},
  slow:{color:0xa78bfa,label:"⏳",name:"Slow-Mo"}
};
function makePower(kind){
  var def=POWER_DEFS[kind];
  var g=new THREE.Group();
  /* original 3D-blend power icon: faceted gem + glow shell + twin rings + name plate */
  var gem;
  if(kind==="fly"){
    gem=new THREE.Group();
    var body=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.3,0.85,20),new THREE.MeshStandardMaterial({color:0xf2f5f9,roughness:0.22,metalness:0.55}));
    body.castShadow=true;gem.add(body);
    var nose=new THREE.Mesh(new THREE.ConeGeometry(0.24,0.42,20),new THREE.MeshStandardMaterial({color:0xe63946,roughness:0.3,metalness:0.3,emissive:0xe63946,emissiveIntensity:0.35}));
    nose.position.y=0.63;gem.add(nose);
    var win=new THREE.Mesh(new THREE.SphereGeometry(0.13,18,14),new THREE.MeshStandardMaterial({color:0x38bdf8,roughness:0.1,metalness:0.4,emissive:0x38bdf8,emissiveIntensity:0.7}));
    win.position.set(0,0.18,0.24);gem.add(win);
    [-1,1].forEach(function(sd){
      var fin=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.42,0.3),new THREE.MeshStandardMaterial({color:0xe63946,roughness:0.35,metalness:0.3}));
      fin.position.set(sd*0.32,-0.38,0);fin.rotation.z=sd*0.35;gem.add(fin);
    });
    var flame=new THREE.Mesh(new THREE.ConeGeometry(0.18,0.5,16),new THREE.MeshBasicMaterial({color:0xffb020,transparent:true,opacity:0.9}));
    flame.rotation.x=Math.PI;flame.position.y=-0.68;gem.add(flame);gem.userData.flame=flame;
    gem.rotation.z=-0.18;
  }else if(kind==="magnet"){
    gem=new THREE.Group();
    var arc=new THREE.Mesh(new THREE.TorusGeometry(0.42,0.17,16,32,Math.PI),new THREE.MeshStandardMaterial({color:0xd92323,roughness:0.28,metalness:0.45,emissive:0xd92323,emissiveIntensity:0.25}));
    arc.rotation.z=Math.PI;arc.castShadow=true;gem.add(arc);
    [-0.42,0.42].forEach(function(x){
      var pole=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.17,0.34,16),new THREE.MeshStandardMaterial({color:0xe9edf2,roughness:0.18,metalness:0.9}));
      pole.position.set(x,-0.16,0);gem.add(pole);
    });
  }else if(kind==="shield"){
    gem=new THREE.Group();
    var shBody=new THREE.Mesh(new THREE.SphereGeometry(0.52,24,18),new THREE.MeshStandardMaterial({color:0x1e9bd7,roughness:0.15,metalness:0.5,emissive:0x1e9bd7,emissiveIntensity:0.55,flatShading:true}));
    shBody.scale.set(1,1.18,0.42);shBody.castShadow=true;gem.add(shBody);
    var crossV=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.62,0.08),new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xffffff,emissiveIntensity:0.7,roughness:0.3}));
    crossV.position.z=0.24;gem.add(crossV);
    var crossH=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.16,0.08),crossV.material);
    crossH.position.z=0.24;gem.add(crossH);
  }else if(kind==="double"){
    gem=new THREE.Group();
    [-0.24,0.24].forEach(function(x,i){
      var coin=new THREE.Mesh(new THREE.CylinderGeometry(0.36,0.36,0.09,28),new THREE.MeshStandardMaterial({color:0xf5b921,roughness:0.18,metalness:0.85,emissive:0xf5b921,emissiveIntensity:0.45}));
      coin.rotation.x=Math.PI/2;coin.position.set(x,i?0.16:-0.16,i?0.1:-0.05);coin.castShadow=true;gem.add(coin);
    });
  }else if(kind==="slow"){
    gem=new THREE.Group();
    var glassM=new THREE.MeshStandardMaterial({color:0xc4b5fd,roughness:0.1,metalness:0.3,emissive:0xa78bfa,emissiveIntensity:0.55,transparent:true,opacity:0.92});
    var topCone=new THREE.Mesh(new THREE.ConeGeometry(0.42,0.55,24),glassM);topCone.rotation.x=Math.PI;topCone.position.y=0.3;gem.add(topCone);
    var botCone=new THREE.Mesh(new THREE.ConeGeometry(0.42,0.55,24),glassM);botCone.position.y=-0.3;gem.add(botCone);
    [-0.6,0.6].forEach(function(y){
      var cap2=new THREE.Mesh(new THREE.CylinderGeometry(0.48,0.48,0.1,24),new THREE.MeshStandardMaterial({color:0x4c1d95,roughness:0.3,metalness:0.5}));
      cap2.position.y=y;gem.add(cap2);
    });
  }else{
    gem=new THREE.Mesh(new THREE.OctahedronGeometry(0.5),
      new THREE.MeshStandardMaterial({color:def.color,roughness:0.15,metalness:0.35,emissive:def.color,emissiveIntensity:0.75,flatShading:true}));
    gem.castShadow=true;gem.scale.y=1.35;
  }
  g.add(gem);
  var ring=new THREE.Mesh(new THREE.TorusGeometry(0.72,0.05,10,40),
    new THREE.MeshStandardMaterial({color:0xffffff,emissive:def.color,emissiveIntensity:1.0,roughness:0.25}));
  ring.rotation.x=Math.PI/2.4;g.add(ring);
  var tex=canvasTex(320,200,function(c,w,h){
    c.fillStyle="rgba(10,14,26,.72)";c.beginPath();c.roundRect(14,14,w-28,h-28,34);c.fill();
    c.strokeStyle="#ffffff";c.lineWidth=5;c.stroke();
    c.textAlign="center";c.textBaseline="middle";
    c.shadowColor="rgba(0,0,0,.75)";c.shadowBlur=10;
    c.font="92px sans-serif";c.fillStyle="#ffffff";c.fillText(def.label,w/2,68);
    c.font="900 34px sans-serif";c.fillStyle="#ffffff";c.strokeStyle="rgba(0,0,0,.85)";c.lineWidth=7;
    var nm=def.name.toUpperCase();c.strokeText(nm,w/2,158);c.fillText(nm,w/2,158);
  });
  var spr=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));
  spr.scale.set(1.3,0.8,1);spr.position.y=-0.92;g.add(spr);
  gem.scale.multiplyScalar(1.12);g.userData={kind:kind,gem:gem,ring:ring};
  return g;
}
/* particles */
var particles=[],_particlePool=[];
var particleGeo=new THREE.BoxGeometry(0.09,0.09,0.09);
function burst(x,y,z,color,n,spread){
  var _pn=Math.max(2,Math.round((n||14)*GFX.particleK));
  for(var i=0;i<_pn;i++){
    var m=_particlePool.pop();
    if(!m){m=new THREE.Mesh(particleGeo,new THREE.MeshBasicMaterial({transparent:true}));m.userData={};}
    m.material.color.setHex(color);m.material.opacity=1;m.visible=true;
    m.position.set(x,y,z);m.rotation.set(0,0,0);
    var u=m.userData;
    u.vx=rand(-1,1)*(spread||2.4);u.vy=rand(1,3.6);u.vz=rand(-1,1)*(spread||2.4);
    u.life=rand(0.45,0.8);u.t=0;u.spin=rand(-8,8);
    scene.add(m);particles.push(m);
  }
}
function updateParticles(dt){
  for(var i=particles.length-1;i>=0;i--){
    var p=particles[i],u=p.userData;u.t+=dt;
    if(u.t>u.life){scene.remove(p);particles.splice(i,1);if(_particlePool.length<160)_particlePool.push(p);continue;}
    u.vy-=7*dt;
    p.position.x+=u.vx*dt;p.position.y+=u.vy*dt;p.position.z+=u.vz*dt;
    p.rotation.x+=u.spin*dt;p.rotation.y+=u.spin*dt;
    p.material.opacity=1-u.t/u.life;
  }
}

/* ================= GAME STATE ================= */
var LANES=[-2.6,0,2.6];
var DIFFS=[{speed:11,accel:0.10,gap:1.25},{speed:14,accel:0.15,gap:1.0},{speed:17.5,accel:0.2,gap:0.82}];
var G={
  mode:"menu", outfit:5, diff:1,
  lane:1, x:0, y:0, vy:0, jumping:false, sliding:0,
  laneFromX:0, laneToX:0, laneT:1, laneDur:0.24, laneVel:0,
  startBlendT:1, startFromX:0, startFromY:0, startFromZ:0, startFromScale:1, startFromRot:0,
  speed:0, distance:0, score:0, coins:0, nearMiss:0,
  best:0, coinBank:0, lives:3, shield:false, magnetT:0, doubleT:0, invuln:0,
  spawnAcc:0, powerTimer:14, milestone:500, voiceCd:0, shake:0,
  runPhase:0, menuRot:Math.PI-0.12, saluteT:0, countT:0, countStep:0,
  energy:0, combo:1, comboT:0, punchT:0, slowT:0, dustT:0,
  doubleJumped:false, flipT:0, zoneIdx:0, girl:false, ratan:false, jhap:false, bikeT:0, bikeTimer:16, wheelieT:0, vehicleType:"sport", vehicleFactor:1.32, flyT:0, flyCoinT:0, landT:0, walkPhase:0, overT:0, meetT:0, meetSide:1,
  skyTint:new THREE.Color(0xffffff), fogTarget:new THREE.Color(0xbcd3e8),
  sunTarget:new THREE.Color(0xffe7bd),
  totals:{coins:0,near:0,powers:0,runs:0}
};
var obstacles=[], coinsArr=[], powersArr=[], cuffsArr=[], trafficArr=[], npcArr=[], foodsArr=[];
var MISSIONS=[
 {icon:"🪙",name:"सिक्का सङ्कलक",desc:"Collect 60 coins in total",target:60,get:function(){return G.totals.coins;}},
 {icon:"🏃",name:"लामो दौड",desc:"Run 800 m in one run",target:800,get:function(){return Math.floor(G.best);}},
 {icon:"🔁",name:"फेरि दौड",desc:"Play 5 runs in total",target:5,get:function(){return G.totals.runs;}},
 {icon:"✨",name:"शक्ति सङ्कलक",desc:"Pick up 5 power-ups",target:5,get:function(){return G.totals.powers;}}
];
function renderMissions(){
  var done=0,html="";
  MISSIONS.forEach(function(m){
    var v=Math.min(m.get(),m.target), ok=v>=m.target; if(ok)done++;
    html+='<div class="mission'+(ok?" done":"")+'"><div><b>'+m.icon+" "+m.name+'</b><small>'+m.desc+'</small></div><span class="prog">'+(ok?"✓ DONE":v+" / "+m.target)+"</span></div>";
  });
  $("missionList").innerHTML=html;
  $("missionBadge").textContent=done+"/4";
}
function heroSalute(){G.saluteT=1.5;}
var coinStreak=0, coinVoiceAt=0, coinPopTimer=null;
function coinCollectFx(){
  coinStreak++;
  var texts=G.girl?["Girl power! ✨","Khusi! 🪙","Ramro! ✨"]:
    (G.ratan?["Finally got it! 🪙","Woahh! 🪙","Hai guys! 🪙"]:
    (G.jhap?["Saale! 🪙","Thukka! 🪙","Mula! 🪙","Keepin it real! 🪙","Gulla chilayo re! 🪙","Le le vai! 🪙","Jhapalish Park! 🌳","Jhapalish Family! ❤️","Jhapalish Power! 🔥","Machhiki! 🪙"]:
    ["Salam! 🪙","Falam! 🪙","Maha Nayak! 🪙"]));
  var el=$("coinPop");
  var big=(coinStreak%10===0)||G.combo>=3;
  el.textContent=big?texts[Math.floor(coinStreak/10)%texts.length]+" ×"+coinStreak:("+"+(G.doubleT>0?2:1)+" 🪙"+(coinStreak>2?" ×"+coinStreak:""));
  el.classList.remove("show");void el.offsetWidth;el.classList.add("show");
  clearTimeout(coinPopTimer);
  coinPopTimer=setTimeout(function(){el.classList.remove("show");},1250);
  var now=performance.now();
  if(coinStreak%10===0&&now-coinVoiceAt>6500){
    coinVoiceAt=now;
    var vline=actionVoice("coin",1);
    if(vline&&vline.ne){el.textContent=vline.ne+" 🪙 ×"+coinStreak;el.classList.remove("show");void el.offsetWidth;el.classList.add("show");}
  }
}

/* Shuffle-bag voice rotation: every clip in a pool plays once before
   any repeats, so the same line never loops back-to-back. */
var voiceBags={}, lastVoiceClip="", recentVoiceClips=[];
function pickLine(pool,key){
  if(!pool.length)return null;
  if(pool.length===1){lastVoiceClip=pool[0].clip;return pool[0];}
  var inPool={};pool.forEach(function(l){inPool[l.clip]=l;});
  var bag=(voiceBags[key]||[]).filter(function(l){return inPool[l.clip]&&recentVoiceClips.indexOf(l.clip)<0;});
  if(!bag.length){
    bag=pool.filter(function(l){return recentVoiceClips.indexOf(l.clip)<0;});
    if(bag.length<3)bag=pool.slice();
    for(var i=bag.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=bag[i];bag[i]=bag[j];bag[j]=t;}
    if(bag[bag.length-1].clip===lastVoiceClip&&bag.length>1){var t2=bag[bag.length-1];bag[bag.length-1]=bag[0];bag[0]=t2;}
  }
  voiceBags[key]=bag;
  var line=bag.pop(); lastVoiceClip=line.clip;
  recentVoiceClips.push(line.clip);
  if(recentVoiceClips.length>7)recentVoiceClips.shift();
  return line;
}
function charPool(cats){
  return VOICE_LINES.filter(function(l){return cats.indexOf(l.cat)>=0;});
}
/* Interactive action voice: jump/slide/lane/near/punch/coin/power/
   zone/bike each trigger a different rotating character clip.
   Cooldown + dialogue queue mean a clip is never cut mid-way. */
var actionVoiceAt=0;
function actionVoice(event,chance){
  if(G.mode!=="playing")return;
  var now=performance.now();
  if(now-actionVoiceAt<4500)return;
  if(chance!=null&&Math.random()>chance*0.75)return;
  if(G.jhap&&(event==="jump"||event==="fly"||event==="slide"||event==="lane")&&Math.random()<0.35){
    var acat=(event==="jump"||event==="fly")?"jhaputh":(event==="slide"?"jhapbas":"jhapdhalki");
    var apool=charPool([acat]);
    if(apool.length){actionVoiceAt=now;speak(pickLine(apool,acat),1);return;}
  }
  var cats;
  if(G.girl)cats=["girlstart"];
  else if(G.ratan)cats=["ratanstart"];
  else if(G.jhap)cats=["jhapcrash","jhappunch","jhappower","jhapzone","jhapstart"];
  else cats=["start","power","zone","punch"];
  var pool=charPool(cats);
  if(!pool.length)return;
  actionVoiceAt=now;
  var chosen=pickLine(pool,"act-"+(G.girl?"girl":G.ratan?"ratan":G.jhap?"jhap":"raj"));
  speak(chosen,1);return chosen;
}
function voiceCat(cat,force){
  if(G.voiceCd>0&&cat.indexOf("crash")<0&&cat!=="start")return;
  if(G.girl){
    var gmap={start:"girlstart",crash:"girlcrash",punch:"girlnear",power:"girlstart",zone:"girlstart"};
    if(gmap[cat])cat=gmap[cat];
  }else if(G.ratan){
    var rmap={start:"ratanstart",crash:"ratancrash",punch:"ratannear",power:"ratanstart",zone:"ratanstart"};
    if(rmap[cat])cat=rmap[cat];
  }else if(G.jhap){
    var jmap={start:"jhapstart",crash:"jhapcrash",punch:"jhappunch",power:"jhappower",zone:"jhapzone"};
    if(jmap[cat])cat=jmap[cat];
  }
  var pool=VOICE_LINES.filter(function(l){return l.cat===cat;});
  if(!pool.length)pool=VOICE_LINES;
  var prio=(cat.indexOf("crash")>=0||cat.indexOf("start")>=0)?3:((cat==="punch"||cat==="zone")?2:1);
  G.voiceCd=4;speak(pickLine(pool,"cat-"+cat),prio);if(G.mode==="menu")heroSalute();
}
function introVoice(){
  if(G.jhap){var pool=charPool(["jhapintro"]);if(pool.length){G.voiceCd=4;speak(pickLine(pool,"jhapintro"),3);return;}}
  voiceCat("start",true);
}
function voiceLine(i,force){
  voiceCat(["start","punch","power","power","zone","zone"][i]||"zone",force);
}
var ZONES=[
 {name:"THAMEL",sub:"KATHMANDU · 0 M",sky:0xffffff,fog:0xbcd3e8,sun:0xffe7bd},
 {name:"RATNAPARK",sub:"KATHMANDU · 500 M",sky:0xfff1d6,fog:0xc9d9e6,sun:0xffe0ae},
 {name:"PATAN DHAKA",sub:"LALITPUR · 1000 M",sky:0xffe3c2,fog:0xdcc9b4,sun:0xffcf92},
 {name:"BHAKTAPUR",sub:"DURBAR SQUARE · 1500 M",sky:0xffd2a8,fog:0xe4bfa4,sun:0xffb877},
 {name:"POKHARA LAKESIDE",sub:"PHEWA TAL · 2000 M",sky:0xffc39a,fog:0xe8b49c,sun:0xffa668},
 {name:"HIMALAYAN HIGHWAY",sub:"SUNSET RUN · 2500 M+",sky:0xffab8a,fog:0xdfa08e,sun:0xff9257}
];
var zoneTimer=null;
function enterZone(idx){
  var z=ZONES[Math.min(idx,ZONES.length-1)];
  G.zoneIdx=idx;
  G.skyTint.setHex(z.sky);G.fogTarget.setHex(z.fog);G.sunTarget.setHex(z.sun);
  $("zoneName").textContent=z.name;
  $("zoneSub").textContent="NOW ENTERING · "+z.sub;
  $("zoneBanner").classList.add("show");
  clearTimeout(zoneTimer);
  zoneTimer=setTimeout(function(){$("zoneBanner").classList.remove("show");},2600);
}

/* ================= SPAWNING ================= */
function spawnCoin(x,y,z){
  var c=makeCoin();c.position.set(x,y,z);scene.add(c);coinsArr.push(c);
}
function spawnCoinLine(lane,z,n,arc){
  for(var i=0;i<n;i++){
    var y=arc?0.85+Math.sin(i/(n-1)*Math.PI)*1.15:0.85;
    spawnCoin(LANES[lane],y,z-i*1.7);
  }
}
function spawnObstacle(factory,lane,z){
  var o=factory();o.position.set(LANES[lane],0,z);
  o.userData.counted=false;o.userData.lane=lane;
  scene.add(o);obstacles.push(o);return o;
}
function spawnRow(){
  var z=-128;
  var lanes=[0,1,2].sort(function(){return Math.random()-0.5;});
  var roll=Math.random();
  var diff=DIFFS[G.diff];
  if(roll<0.16){
    // coin feast, no obstacle
    spawnCoinLine(lanes[0],z,7,false);
    spawnCoinLine(lanes[1],z-3,5,false);
    maybeSpawnFood(lanes[2],z-4);
    maybeSpawnCuff(lanes[2],z-9);
    return;
  }
  var two=Math.random()<0.65+G.distance/6000;
  var f1=pick(OBSTACLE_FACTORIES);
  spawnObstacle(f1,lanes[0],z);
  if(two){
    // second obstacle: keep at least one lane fully free
    var f2=pick(OBSTACLE_FACTORIES);
    spawnObstacle(f2,lanes[1],z+rand(-1,1));
    if(Math.random()<0.75)spawnCoinLine(lanes[2],z+2,5,false);maybeSpawnFood(lanes[2],z-5);
  }else{
    if(Math.random()<0.8){
      var arc=f1===makeBarrier||f1===makeCones||f1===makeCrate;
      spawnCoinLine(arc?lanes[0]:lanes[1],z+3.4,arc?5:6,arc);
    }
    maybeSpawnCuff(lanes[2],z-4);
  }
}
function maybeSpawnCuff(lane,z){
  if(G.distance<250||Math.random()>0.14)return;
  var c=makeHandcuff();c.position.set(LANES[lane],0.95,z);
  scene.add(c);cuffsArr.push(c);
}
function spawnTraffic(){
  var side=Math.random()<0.5?-1:1;
  for(var i=0;i<trafficArr.length;i++){
    if(Math.sign(trafficArr[i].position.x)===side&&trafficArr[i].position.z<-105)return;
  }
  var v=pick([makeTaxi,makeTempo,makeScooter])();
  v.position.set(side*4.9,0,-130);
  v.rotation.y=side<0?0:Math.PI;
  v.userData.baseX=side*4.9;
  v.userData.phase=rand(0,6.28);
  v.userData.trafficTarget=rand(7,13)*(side<0?1:-0.35);
  v.userData.trafficSpeed=v.userData.trafficTarget*0.55;
  v.userData.horned=false;
  scene.add(v);trafficArr.push(v);
}
function makeGirlNPC(){
  var g=new THREE.Group();
  var skin=mat(0xe8b48c,0.65), dress=mat(pick([0xe63946,0xbe185d,0x7c3aed,0x0e7490]),0.7);
  var skirt=new THREE.Mesh(new THREE.ConeGeometry(0.42,0.85,18),dress);
  skirt.position.y=0.62;skirt.castShadow=true;g.add(skirt);
  var torso=new THREE.Mesh(new THREE.CylinderGeometry(0.21,0.27,0.55,14),dress);
  torso.position.y=1.28;torso.castShadow=true;g.add(torso);
  var head=new THREE.Mesh(new THREE.SphereGeometry(0.24,18,14),skin);
  head.position.y=1.82;head.castShadow=true;g.add(head);
  var hair=new THREE.Mesh(new THREE.SphereGeometry(0.26,18,14),mat(0x241611,0.85));
  hair.position.set(0,1.88,0.07);hair.scale.set(1,1.08,1);g.add(hair);
  var pony=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.11,0.62,10),mat(0x241611,0.85));
  pony.position.set(0,1.45,0.28);pony.rotation.x=0.35;g.add(pony);
  function arm(side){
    var sh=new THREE.Group();sh.position.set(side*0.27,1.48,0);
    var a=new THREE.Mesh(new THREE.CylinderGeometry(0.065,0.055,0.52,10),skin);
    a.position.y=-0.26;a.castShadow=true;sh.add(a);g.add(sh);return sh;
  }
  g.userData.armL=arm(-1);g.userData.armR=arm(1);
  g.userData.armR.rotation.z=2.5;
  [-0.13,0.13].forEach(function(x){
    var leg=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.06,0.42,10),skin);
    leg.position.set(x,0.21,0);g.add(leg);
  });
  var tex=canvasTex(96,96,function(c,w,h){c.font="72px sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText("💖",w/2,h/2);});
  var heart=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false,opacity:0}));
  heart.scale.set(0.9,0.9,1);heart.position.y=2.45;g.add(heart);
  g.userData.heart=heart;g.userData.greeted=false;
  return g;
}

var pedArr=[], lightArr=[];
function makePedestrian(){
  var g=new THREE.Group();
  var shirtC=pick([0x2563eb,0x37c978,0xf5b921,0xe63946,0x7c3aed,0x0e7490]);
  var skin=mat(pick([0xc98a5e,0xe8b48c,0x9a6a44]),0.65),shirt=mat(shirtC,0.75),pants=mat(pick([0x1f2937,0x374151,0x7c2d12]),0.85);
  var torso=new THREE.Mesh(new THREE.CylinderGeometry(0.19,0.24,0.58,12),shirt);torso.position.y=1.12;torso.castShadow=true;g.add(torso);
  var head=new THREE.Mesh(new THREE.SphereGeometry(0.21,16,12),skin);head.position.y=1.66;g.add(head);
  var hair=new THREE.Mesh(new THREE.SphereGeometry(0.215,16,8,0,Math.PI*2,0,Math.PI/2),mat(0x14161a,0.85));hair.position.y=1.7;g.add(hair);
  var limbs={};
  [-1,1].forEach(function(s){
    var arm=new THREE.Group();arm.position.set(s*0.26,1.36,0);
    var am=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.05,0.55,8),shirt);am.position.y=-0.26;arm.add(am);g.add(arm);
    var leg=new THREE.Group();leg.position.set(s*0.11,0.86,0);
    var lm=new THREE.Mesh(new THREE.CylinderGeometry(0.075,0.06,0.82,8),pants);lm.position.y=-0.4;leg.add(lm);g.add(leg);
    limbs[s<0?'armL':'armR']=arm;limbs[s<0?'legL':'legR']=leg;
  });
  g.userData.limbs=limbs;g.userData.phase=rand(0,6.28);
  return g;
}
function spawnPedestrian(){
  var side=Math.random()<0.5?-1:1;
  var ped=makePedestrian();
  ped.position.set(side*rand(4.6,5.6),0,-125);
  ped.rotation.y=side<0?0.25:Math.PI-0.25;
  scene.add(ped);pedArr.push(ped);
}
function makeTrafficLight(){
  var g=new THREE.Group();
  var pole=cyl(0.07,0.09,3.6,0x2f3a45,10);pole.position.y=1.8;g.add(pole);
  var armB=box(1.1,0.09,0.09,0x2f3a45,0.5,0.4);armB.position.set(-0.5,3.55,0);g.add(armB);
  var housing=box(0.42,1.05,0.34,0x14161a,0.6,0.2);housing.position.set(-0.95,3.0,0);g.add(housing);
  var cols=[0xe63946,0xf5b921,0x37c978],lamps=[];
  cols.forEach(function(c,i){
    var lamp=new THREE.Mesh(new THREE.SphereGeometry(0.13,14,10),
      new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:0.15,roughness:0.3}));
    lamp.position.set(-0.95,3.32-i*0.32,0.19);g.add(lamp);lamps.push(lamp);
  });
  g.userData.lamps=lamps;
  return g;
}
function spawnTrafficLight(){
  var side=Math.random()<0.5?-1:1;
  var l=makeTrafficLight();
  l.position.set(side*5.4,0,-128);
  if(side<0)l.rotation.y=Math.PI;
  scene.add(l);lightArr.push(l);
}
function spawnGirlNPC(){
  var side=Math.random()<0.5?-1:1;
  var n=makeGirlNPC();
  n.position.set(side*3.55,0.22,-125);
  n.rotation.y=side<0?0.5:-0.5;
  n.userData.side=side;
  scene.add(n);npcArr.push(n);
}
function spawnSkyCoinLine(z){
  var lane=Math.floor(rand(0,3));
  for(var i=0;i<6;i++)spawnCoin(LANES[lane],4.55,z-i*1.7);
  var lane2=(lane+1+Math.floor(rand(0,2)))%3;
  for(var j=0;j<5;j++)spawnCoin(LANES[lane2],4.55,z-12-j*1.7);
}
function spawnBikePickup(){
  var vtype=pick(["sport","cruiser","dirt","cycle","cycle"]);
  var b=(vtype==="cycle")?makeCycle():makeRideBike(VEHICLE_DEFS[vtype].color);
  b.position.set(LANES[Math.floor(rand(0,3))],0,-128);
  b.userData.kind="bike";b.userData.vehicleType=vtype;b.userData.gem=null;b.userData.ring=null;b.userData.isBike=true;
  scene.add(b);powersArr.push(b);
  var ring=new THREE.Mesh(new THREE.TorusGeometry(1.15,0.05,10,36),
    new THREE.MeshStandardMaterial({color:0xfb923c,emissive:0xea580c,emissiveIntensity:0.9,roughness:0.3}));
  ring.rotation.x=Math.PI/2;ring.position.y=0.06;b.add(ring);b.userData.ring=ring;
}
function spawnPower(){
  var kind=pick(["shield","shield","magnet","magnet","double","fly","fly","slow"]);
  var p=makePower(kind);
  p.position.set(LANES[Math.floor(rand(0,3))],1.15,-128);
  scene.add(p);powersArr.push(p);
}
function clearEntities(){
  [obstacles,coinsArr,powersArr,cuffsArr,trafficArr,npcArr,foodsArr,pedArr,lightArr].forEach(function(arr){
    arr.forEach(function(o){scene.remove(o);});arr.length=0;
  });
  particles.forEach(function(p){scene.remove(p);});particles.length=0;
}

/* ================= FLOW ================= */
function lockPortrait(){
  try{
    if(screen.orientation&&screen.orientation.lock){
      var lp=screen.orientation.lock("portrait");
      if(lp&&lp.catch)lp.catch(function(){});
    }
  }catch(e){}
}
var orientPaused=false;
function phoneLandscape(){
  return !!(window.matchMedia&&matchMedia("(pointer:coarse)").matches)&&
    window.innerWidth>window.innerHeight&&window.innerHeight<540;
}
function checkOrientation(){
  var land=phoneLandscape();
  var ov=document.getElementById("rotateOverlay");
  if(ov)ov.style.display=land?"grid":"none";
  document.body.classList.toggle("landscape-phone",land);
  if(land){
    lockPortrait();
    if(window.G&&(G.mode==="playing"||G.mode==="countdown")){
      orientPaused=true;G.resumeMode=G.mode;G.mode="paused";
      pauseSongAudio();if(engineAudio){try{engineAudio.pause();}catch(e){}}
    }
  }else if(orientPaused){
    orientPaused=false;
    if(window.G&&G.mode==="paused"){
      G.mode=G.resumeMode||"playing";G.resumeMode=null;
      unlockAudio();startMusic();
    }
  }
  window.__landscapePhone=land;
}
function goFullscreen(){
  try{
    if(document.fullscreenElement||document.webkitFullscreenElement)return;
    var el=document.documentElement;
    var req=el.requestFullscreen||el.webkitRequestFullscreen;
    if(req){
      var pr=req.call(el);
      if(pr&&pr.then)pr.then(lockPortrait).catch(function(){lockPortrait();});
      else lockPortrait();
    }else lockPortrait();
  }catch(e){/* graceful fallback: normal size */}
}
function exitFullscreen(){
  try{
    if((document.fullscreenElement||document.webkitFullscreenElement)&&document.exitFullscreen){
      var pr=document.exitFullscreen();
      if(pr&&pr.catch)pr.catch(function(){});
    }
  }catch(e){}
}
function startRun(){
  if(G.mode!=="menu"&&G.mode!=="over")return;
  /* countdown first: heavy audio/fullscreen work deferred off the click */
  stopClip(60);homeGreetPlayed=true;homeGreetTrying=false;actionVoiceAt=performance.now()+2600;
  /* capture where the hero is shown now (menu = right side, jail = dragged
     back) so he glides to centre lane instead of teleporting from the right */
  G.startFromX=hero.position.x;G.startFromY=hero.position.y;G.startFromZ=hero.position.z;
  G.startFromScale=hero.scale.x;G.startFromRot=hero.rotation.y;G.startBlendT=0;
  endJailScene(false);
  clearEntities();
  G.lane=1;G.x=0;G.y=0;G.vy=0;G.jumping=false;G.sliding=0;
  G.laneFromX=0;G.laneToX=0;G.laneT=1;G.laneVel=0;
  G.speed=DIFFS[G.diff].speed;G.distance=0;G.score=0;G.coins=0;G.nearMiss=0;
  G.lives=3;G.shield=false;G.magnetT=0;G.doubleT=0;G.slowPowerT=0;G.invuln=0;
  G.energy=30;G.combo=1;coinStreak=0;coinVoiceAt=0;G.comboT=0;G.punchT=0;G.slowT=0;
  G.doubleJumped=false;G.flipT=0;G.bikeT=0;G.flyT=0;G.vehicleFactor=1.32;jetpack.visible=false;setShieldVisual(false);hideAllVehicles();G.walkMode=false;G.runVoiceT=6;G.bikeTimer=rand(13,18);G.wheelieT=0;G.landT=0;G.overT=0;G.meetT=0;hero.rotation.y=0;
  rideBike.visible=false;stopEngine();enterZone(0);
  $("zoneBanner").classList.remove("show");
  G.spawnAcc=0;G.powerTimer=rand(14,20);G.milestone=500;G.voiceCd=0;
  G.totals.runs++;
  /* start from the captured spot; loop() blends him to centre lane */
  hero.position.set(G.startFromX,G.startFromY,G.startFromZ);
  hero.scale.setScalar(G.startFromScale);hero.rotation.y=G.startFromRot;
  heroBody.rotation.set(0,0,0);heroBody.visible=true;
  $("menu").style.display="none";
  $("hud").style.display="block";
  $("touch").style.display=(window.matchMedia&&matchMedia("(pointer:coarse)").matches)||window.innerWidth<=900?"flex":"none";
  closePanels();
  G.mode="countdown";G.countT=0;G.countStep=0;
  $("count").style.display="grid";$("countNum").textContent="3";sfx("count");
  updateHUD();
  requestAnimationFrame(function(){setTimeout(function(){
    unlockAudio();startMusic(true);
    var ip=VOICE_LINES.filter(function(l){return l.cat==="jhapintro"||l.cat==="jhapstart";});
    if(ip.length)prewarmClip(ip[Math.floor(Math.random()*ip.length)].clip);
  },30);});
  setTimeout(goFullscreen,450);
}
function toMenu(){
  exitFullscreen();endJailScene(false);
  stopEngine();hideAllVehicles();jetpack.visible=false;setShieldVisual(false);G.bikeT=0;G.flyT=0;
  clearEntities();
  G.mode="menu";G.speed=0;
  $("menu").style.display="block";
  $("hud").style.display="none";
  $("touch").style.display="none";
  $("count").style.display="none";
  closePanels();renderMissions();
  placeMenuHero();
  if(audioUnlocked)tryHomeSound();
}
function gameOver(){
  G.mode="over";G.overT=0;$("count").style.display="none";G.shake=0.7;sfx("boom");sfx("crash");
  G.flyT=0;jetpack.visible=false;
  stopEngine();
  burst(G.x,1.2,0,0xe63946,26,3.4);
  burst(G.x,1,0,0xf5b921,18,2.6);
  var d=Math.floor(G.distance);
  var isBest=d>G.best;
  if(isBest)G.best=d;
  $("bestDist").textContent=G.best+" m";
  $("fDist").textContent=d+"m";
  $("fScore").textContent=Math.floor(G.score);
  $("fCoins").textContent=G.coins;
  $("overBest").innerHTML=isBest?"🏆 <b style='color:#ffd75e'>नयाँ रेकर्ड!</b> Best: "+G.best+" m":"Best run: <b>"+G.best+" m</b>";
  $("overLine").textContent="“"+pick(VOICE_LINES.filter(function(l){return l.cat===(G.girl?"girlcrash":(G.ratan?"ratancrash":(G.jhap?"jhapcrash":"crash")));})).ne+"” — फेरि उठेर दौडने हो?";
  if(!G.jhap)voiceCat("crash",true); /* Jhapalish: arrest voice once only, no double */
  if(isBest)setTimeout(function(){sfx("victory");},6100);
  renderMissions();
  startJailScene();
  (function jailWait(){
    setTimeout(function(){
      if(G.mode!=="over"||jailState.done)return;
      if(G.overT<4.95){jailWait();return;}
      endJailScene(true);
    },250);
  })();
}
function crashInto(obs){
  if(G.shield){
    G.shield=false;setShieldVisual(false);G.invuln=1.8;G.shake=0.45;
    sfx("boom");sfx("shield");burst(G.x,1.3,0,0x1e9bd7,34,3.4);
    scene.remove(obs);obstacles.splice(obstacles.indexOf(obs),1);
    voiceCat("punch",true);
    showSubtitle({ne:"🛡️ Shield Life le bachayo! Game sakiyena!",en:"Shield life saved you — keep running!"});
    updateHUD(true);return;
  }
  G.lives--;
  if(G.lives>0){
    /* 3-life system: hit = 1 life gone, keep running */
    G.invuln=1.8;G.shake=0.55;G.combo=1;
    sfx("boom");sfx("crash");burst(G.x,1.2,0,0xe63946,30,3.6);
    scene.remove(obs);obstacles.splice(obstacles.indexOf(obs),1);
    voiceCat("crash",true);
    var _hp=$("coinPop");_hp.textContent="💔 Life baki: "+G.lives;_hp.classList.remove("show");void _hp.offsetWidth;_hp.classList.add("show");
    clearTimeout(coinPopTimer);coinPopTimer=setTimeout(function(){_hp.classList.remove("show");},1100);
    showSubtitle({ne:"💔 Thokkiyo! Life baki chha: "+G.lives+" ❤️",en:"Hit! "+G.lives+" life left — keep running!"});
    updateHUD(true);return;
  }
  updateHUD(true);
  gameOver();
}

/* ================= ACTIONS ================= */
function move(dir){
  if(G.mode!=="playing")return;
  var nl=clamp(G.lane+dir,0,2);
  if(nl!==G.lane){
    G.lane=nl;
    /* smooth lane tween from wherever he is now (interruptible):
       ease-in-out, so no sudden jump out of the right/left lane */
    G.laneFromX=G.x;G.laneToX=LANES[nl];G.laneT=0;
    G.laneDur=clamp(0.24+Math.abs(G.laneToX-G.laneFromX)*0.05,0.26,0.42);
    sfx("swipe");actionVoice("lane",0.4);
  }
}
function jump(){
  if(G.mode!=="playing"||G.flyT>0)return;
  if(G.bikeT>0){
    if(!G.jumping){G.jumping=true;G.doubleJumped=true;G.vy=7.4;sfx("jump");heyShout();}
    return;
  }
  if(!G.jumping){G.jumping=true;G.doubleJumped=false;G.vy=8.6;G.sliding=0;sfx("jump");actionVoice("jump",0.55);}
  else if(!G.doubleJumped){
    G.doubleJumped=true;G.vy=7.6;G.flipT=0.55;sfx("power");
    burst(G.x,G.y+0.15,0,0xffd75e,12,1.8);
    actionVoice("jump",0.85);
  }
}
var lastPunchVariant=-1;
function punchSfx(hitKind){
  /* unique punch sound: random whoosh/impact/boom mix, never same variant twice */
  var v=Math.floor(Math.random()*6);
  if(v===lastPunchVariant)v=(v+1+Math.floor(Math.random()*5))%6;
  lastPunchVariant=v;
  var base=0.85+Math.random()*0.5;
  if(v===0){playSfxClip("punchswing",0.55*base);tone(700*base,0.14,"triangle",0.1,180);}
  else if(v===1){tone(950*base,0.16,"sine",0.12,240);tone(480*base,0.12,"triangle",0.08,140,0.05);}
  else if(v===2){playSfxClip("punchswing",0.7);tone(1500*base,0.1,"square",0.05,500);}
  else if(v===3){tone(560*base,0.2,"sawtooth",0.07,150);playSfxClip("punchswing",0.45,60);}
  else if(v===4){tone(1100*base,0.12,"triangle",0.1,320);tone(2200*base,0.08,"sine",0.06,900,0.04);}
  else{tone(800*base,0.18,"sine",0.11,200);tone(400*base,0.14,"square",0.06,120,0.07);}
  tone(180*base,0.16,"sine",0.2,55);tone(2400*base,0.05,"square",0.05,900);
  if(hitKind==="smash"){
    setTimeout(function(){
      playSfxClip("punchhit",0.9+Math.random()*0.3);
      tone((90+Math.random()*70),0.4,"sawtooth",0.2,34);
      if(Math.random()<0.6)sfx("boom");
      if(Math.random()<0.7)sfx("break");
      if(Math.random()<0.4)tone(1600+Math.random()*900,0.12,"square",0.06,700,0.03);
    },185);
  }else if(hitKind==="tap"){
    setTimeout(function(){playSfxClip("punchhit",0.35+Math.random()*0.25);tone(300+Math.random()*200,0.12,"triangle",0.08,120);},185);
  }
}
function punch(){
  if(G.mode!=="playing"||G.punchT>0.18||G.bikeT>0||G.flyT>0)return;
  G.punchT=0.45;punchSfx(null);
  var best=null,bestZ=-99;
  obstacles.forEach(function(o){
    var smashable=["barrier","crate","cones","scooter"].indexOf(o.userData.type)>=0;
    if(smashable&&Math.abs(o.position.x-G.x)<1.6&&o.position.z>-8.5&&o.position.z<0.8&&o.position.z>bestZ){
      best=o;bestZ=o.position.z;
    }
  });
  if(best&&G.energy>=50){
    G.energy-=50;G.slowT=0.38;G.shake=Math.max(G.shake,0.35);
    G.combo=Math.min(5,G.combo+1);G.comboT=4.5;
    G.score+=60*G.combo;
    burst(best.position.x,0.9,best.position.z,0xf5b921,30,3.6);
    burst(best.position.x,0.7,best.position.z,0xe63946,18,2.8);
    punchSfx("smash");setTimeout(function(){voiceCat("punch",true);},230);
    scene.remove(best);obstacles.splice(obstacles.indexOf(best),1);
  }else if(best){
    punchSfx("tap");G.shake=Math.max(G.shake,0.15);
    showSubtitle({ne:"Falam Punch को लागि energy भर!",en:"Collect coins to charge the Falam Punch (50 energy)!"});
  }
  updateHUD();
}
function slide(){
  if(G.mode!=="playing"||G.flyT>0)return;
  if(G.bikeT>0){
    if(G.vehicleType==="cycle"){sfx("bell");G.score+=10*G.combo;actionVoice("bike",0.7);return;}
    G.wheelieT=0.85;sfx("wheelie");heyShout();G.score+=15*G.combo;return;
  }
  if(G.jumping){G.vy=-13;}
  G.sliding=0.72;sfx("slide");actionVoice("slide",0.55);
}
function pauseGame(){
  if(G.mode!=="playing"&&G.mode!=="countdown")return;
  G.resumeMode=G.mode;G.mode="paused";$("pausePanel").classList.add("open");
  pauseSongAudio();stopEngine();
  stopClip(140);stopSfxClips();sfx("pause");
}
function resumeGame(){
  if(G.mode!=="paused")return;
  closePanels();G.mode=G.resumeMode||"playing";G.resumeMode=null;
  if(G.mode==="countdown")$("count").style.display="grid";
  unlockAudio();startMusic();sfx("resume");
  if(audioResumeClip&&curClip){
    audioResumeClip=false;
    try{var cp=curClip.play();if(cp&&cp.catch)cp.catch(function(){});}catch(e){}
  }
  if(G.bikeT>0){
    if(engineAudio&&audioResumeEngine){
      audioResumeEngine=false;
      try{var ep=engineAudio.play();if(ep&&ep.catch)ep.catch(function(){});}catch(e){}
    }else startEngine();
  }
}

/* ================= HUD ================= */
var _hudEls={},_hudLast=0;
function _he(id){return _hudEls[id]||(_hudEls[id]=$(id));}
function updateHUD(force){
  var _now=performance.now();
  if(!force&&_now-_hudLast<150)return;
  _hudLast=_now;
  _he("dist").innerHTML=Math.floor(G.distance)+" <small>m</small>";
  _he("scoreVal").textContent=Math.floor(G.score);
  _he("coinVal").textContent=G.coins;
  var _lv=_he("lifeVal");if(_lv)_lv.textContent="❤️".repeat(Math.max(0,G.lives))+"🖤".repeat(Math.max(0,3-G.lives));
  _he("coinTotal").textContent=G.coinBank;
  _he("speedVal").textContent=Math.round(G.speed*3.6);
  _he("tagShield").style.display=G.shield?"block":"none";
  var _ts=_he("tagSlow");if(_ts){_ts.style.display=G.slowPowerT>0?"block":"none";_he("slowT").textContent=G.slowPowerT>0?Math.ceil(G.slowPowerT)+"s":"";}
  _he("tagMagnet").style.display=G.magnetT>0?"block":"none";
  _he("magnetT").textContent=G.magnetT>0?Math.ceil(G.magnetT)+"s":"";
  _he("tagDouble").style.display=G.doubleT>0?"block":"none";
  _he("comboTag").style.display=G.combo>1?"block":"none";
  _he("comboTag").innerHTML="COMBO ×"+G.combo+"<small>NEAR MISS BONUS</small>";
  _he("punchFill").style.width=clamp(G.energy,0,100)+"%";
  _he("punchWrap").className=G.energy>=50?"ready":"";
  _he("punchWrap").id="punchWrap";
  _he("doubleT").textContent=G.doubleT>0?Math.ceil(G.doubleT)+"s":"";
  _he("tagBike").style.display=G.bikeT>0?"block":"none";
  _he("bikeT").textContent=G.bikeT>0?Math.ceil(G.bikeT)+"s":"";
  _he("tagFly").style.display=G.flyT>0?"block":"none";
  _he("flyT").textContent=G.flyT>0?Math.ceil(G.flyT)+"s":"";
  _he("speedVal").textContent=Math.round(G.speed*(G.flyT>0?1.15:(G.bikeT>0?G.vehicleFactor:1))*3.6);
}

/* ================= UPDATE ================= */
function updatePlay(dt){
  var diff=DIFFS[G.diff];
  G.speed=Math.min(G.speed+diff.accel*dt,diff.speed+15);
  if(G.bikeT>0){
    G.bikeT-=dt;
    if(G.bikeT<=0){G.bikeT=0;hideAllVehicles();stopEngine();
      burst(G.x,0.6,0,0xfb923c,18,2.4);
      showSubtitle({ne:"Sawari सकियो — फेरि दौड!",en:"Ride over — back to running!"});}
  }
  if(G.flyT>0){
    G.flyT-=dt;
    G.flyCoinT-=dt;
    if(G.flyCoinT<=0&&G.flyT>1.2){G.flyCoinT=1.6;spawnSkyCoinLine(-46);}
    if(Math.random()<0.55)burst(G.x+rand(-0.25,0.25),G.y+0.55,0.5,0xff8c1a,2,0.7);
    if(G.flyT<=0){
      G.flyT=0;jetpack.visible=false;G.invuln=Math.max(G.invuln,1.1);
      G.jumping=true;G.doubleJumped=true;G.vy=0;
      showSubtitle({ne:"🪂 Bistari tala jhardai!",en:"Floating back down..."});sfx("slide");
    }
  }
  if(G.wheelieT>0)G.wheelieT-=dt;
  if(G.landT>0)G.landT-=dt;
  var spd=G.speed*(G.flyT>0?1.15:(G.bikeT>0?G.vehicleFactor:(G.walkMode?0.42:1)))*(G.slowPowerT>0?0.52:1);
  if(G.meetT>0){G.meetT-=dt;spd*=0.05;}
  G.distance+=spd*dt;
  G.score+=spd*dt*(G.doubleT>0?2:1)*1.6;
  if(G.voiceCd>0)G.voiceCd-=dt;
  G.runVoiceT=(G.runVoiceT==null?12:G.runVoiceT)-dt;
  if(G.runVoiceT<=0){G.runVoiceT=rand(9,14);if(!dialoguePlaying()){
    var thukPool=VOICE_LINES.filter(function(l){return l.clip&&l.clip.indexOf("thuk")===0&&VOICE_CLIPS[l.clip];});
    if(G.jhap&&thukPool.length&&Math.random()<0.65){var tl=pickLine(thukPool,"thukka");speak({cat:tl.cat,clip:tl.clip,ne:"Thukka!",en:tl.en},2);}
    else actionVoice("run",0.85);
  }}
  if(G.invuln>0)G.invuln-=dt;
  if(G.magnetT>0)G.magnetT-=dt;
  if(G.doubleT>0)G.doubleT-=dt;
  if(G.slowPowerT>0)G.slowPowerT-=dt;
  if(G.distance>=G.milestone){
    G.milestone+=500;G.score+=100*G.combo;
    enterZone(G.zoneIdx+1);sfx("zone");
    voiceCat("zone",true);
    burst(G.x,2.2,-2,0xffd75e,24,2.8);
  }
  if(G.comboT>0){G.comboT-=dt;if(G.comboT<=0)G.combo=1;}
  if(G.punchT>0)G.punchT-=dt;
  G.dustT-=dt;
  if(!G.jumping&&G.dustT<=0){
    G.dustT=G.sliding>0?0.03:0.09;
    burst(G.x+rand(-0.18,0.18),0.1,0.35,G.sliding>0?0xd8c49a:0xbfae8e,G.sliding>0?3:1,0.7);
  }
  // lane + vertical physics: fixed-duration ease-in-out tween.
  // (Old exponential lerp moved ~14% of the lane in the first frame and
  //  up to 37% after a lag spike, so he seemed to jump in from the side.)
  var targetX=LANES[G.lane];
  if(G.laneT<1){
    var mdt=Math.min(dt,0.02); /* lag spike must not teleport him */
    G.laneT=Math.min(1,G.laneT+mdt/G.laneDur);
    var le=G.laneT*G.laneT*(3-2*G.laneT); /* smoothstep: gentle peak speed */
    var newX=lerp(G.laneFromX,G.laneToX,le);
    G.laneVel=(newX-G.x)/Math.max(mdt,0.001);
    G.x=newX;
    if(G.laneT>=1){G.x=G.laneToX;G.laneVel=0;}
  }else{
    G.x=targetX;G.laneVel=0;
  }
  if(G.flyT>0){
    G.jumping=false;G.sliding=0;
    G.y=lerp(G.y,3.6+Math.sin(performance.now()*0.003)*0.14,1-Math.exp(-dt*2.6));
  }else if(G.jumping){
    G.y+=G.vy*dt;G.vy-=22*dt;
    if(G.y<=0){G.y=0;G.jumping=false;G.doubleJumped=false;G.flipT=0;G.vy=0;G.landT=0.22;sfx("land");burst(G.x,0.12,0,0xcbb98a,12,1.4);}
  }
  if(G.sliding>0)G.sliding-=dt;
  hero.position.set(G.x,G.y,0);
  heroBody.position.x=0;heroBody.rotation.z=clamp(G.laneVel*-0.018,-0.16,0.16);if(G.meetT<=0&&G.mode==="playing")hero.rotation.y=lerp(hero.rotation.y,0,1-Math.exp(-dt*8));
  // world scroll
  roadTex.offset.y=(roadTex.offset.y+spd*dt/10)%1;
  for(var sgi=0;sgi<segments.length;sgi++){
    var seg=segments[sgi];
    seg.position.z+=spd*dt;
    if(seg.position.z>16+SEG_LEN)seg.position.z-=SEG_LEN*SEG_COUNT;
    seg.visible=seg.position.z>-(GFX.segView||98);
  }
  // spawning
  G.spawnAcc+=spd*dt;
  var gap=clamp(G.speed*0.95,13,26)*diff.gap;
  if(G.spawnAcc>gap){G.spawnAcc=0;spawnRow();}
  G.powerTimer-=dt;
  if(G.powerTimer<=0){G.powerTimer=rand(18,28);if(!powersArr.length)spawnPower();}
  if(G.bikeT<=0){G.bikeTimer-=dt;if(G.bikeTimer<=0){G.bikeTimer=rand(30,45);spawnBikePickup();}}
  G.trafficTimer=(G.trafficTimer==null?2:G.trafficTimer)-dt;
  if(G.trafficTimer<=0){G.trafficTimer=rand(9,15)*GFX.trafficK;if(trafficArr.length<GFX.trafficMax)spawnTraffic();}
  G.npcTimer=(G.npcTimer==null?14:G.npcTimer)-dt;
  if(G.npcTimer<=0){G.npcTimer=rand(15,24);spawnGirlNPC();}
  G.pedTimer=(G.pedTimer==null?1.5:G.pedTimer)-dt;
  if(G.pedTimer<=0){G.pedTimer=rand(7,12)*GFX.trafficK;if(pedArr.length<GFX.trafficMax)spawnPedestrian();}
  G.lightTimer=(G.lightTimer==null?6:G.lightTimer)-dt;
  if(G.lightTimer<=0){G.lightTimer=rand(14,22);spawnTrafficLight();}
  for(var pi=pedArr.length-1;pi>=0;pi--){
    var ped=pedArr[pi],pl=ped.userData.limbs;
    ped.position.z+=(spd+1.1)*dt;
    var pw=performance.now()*0.007+ped.userData.phase;
    pl.legL.rotation.x=Math.sin(pw)*0.55;pl.legR.rotation.x=-Math.sin(pw)*0.55;
    pl.armL.rotation.x=-Math.sin(pw)*0.45;pl.armR.rotation.x=Math.sin(pw)*0.45;
    ped.position.y=Math.abs(Math.sin(pw))*0.045;
    if(ped.position.z>18){scene.remove(ped);pedArr.splice(pi,1);}
  }
  for(var li=lightArr.length-1;li>=0;li--){
    var tl=lightArr[li];
    tl.position.z+=spd*dt;
    var cyc=Math.floor(performance.now()/2200+li)%3;
    tl.userData.lamps.forEach(function(lamp,idx){lamp.material.emissiveIntensity=(idx===cyc?1.6:0.12);});
    if(tl.position.z>18){scene.remove(tl);lightArr.splice(li,1);}
  }
  for(var ti=trafficArr.length-1;ti>=0;ti--){
    var tv=trafficArr[ti];
    tv.userData.trafficSpeed=lerp(tv.userData.trafficSpeed,tv.userData.trafficTarget,1-Math.exp(-dt*0.8));
    tv.position.z+=(spd+tv.userData.trafficSpeed)*dt;
    tv.position.x=tv.userData.baseX+Math.sin(performance.now()*0.0011+tv.userData.phase)*0.14;
    tv.rotation.z=Math.sin(performance.now()*0.0016+tv.userData.phase)*0.012;
    tv.traverse(function(ch){if(ch.userData&&ch.userData.isWheel)ch.rotation.x+=(spd+tv.userData.trafficSpeed)*dt/(ch.userData.radius||0.34);});
    if(tv.userData.driver&&tv.userData.driver.userData.steer)tv.userData.driver.userData.steer.rotation.z=Math.sin(performance.now()*0.0011+tv.userData.phase)*0.35;
    if(!tv.userData.horned&&tv.position.z>-26&&tv.position.z<-18){
      tv.userData.horned=true;
      if(Math.random()<0.15)sfx("horn");
    }
    if(!tv.userData.passed&&tv.position.z>1.5){
      tv.userData.passed=true;
      if(Math.random()<0.8)sfx("traffic");
    }
    if(tv.position.z>22||tv.position.z<-170){scene.remove(tv);trafficArr.splice(ti,1);}
  }
  for(var ni=npcArr.length-1;ni>=0;ni--){
    var npc=npcArr[ni];
    var meeting=G.meetT>0&&npc.userData.meeting;
    if(meeting){
      npc.position.z=lerp(npc.position.z,-0.35,1-Math.exp(-dt*7));
      npc.rotation.y=lerp(npc.rotation.y,npc.userData.side<0?1.15:-1.15,1-Math.exp(-dt*6));
      npc.userData.heart.material.opacity=0.75+Math.sin(performance.now()*0.01)*0.25;
      npc.userData.heart.position.y=2.45+Math.sin(performance.now()*0.008)*0.12;
      if(Math.random()<dt*5)burst(npc.position.x,2.2,npc.position.z,0xff6b9d,3,0.9);
      if(G.meetT<=0){npc.userData.meeting=false;
        showSubtitle({ne:"💖 Feri daud! Bye bye!",en:"Back to running!"});}
    }else{
      npc.position.z+=spd*dt;
    }
    npc.position.y=0.22+Math.abs(Math.sin(performance.now()*0.006+ni))*0.05;
    if(meeting){
      /* talking with hands, head nodding toward hero */
      var tt=performance.now()*0.009;
      npc.userData.armR.rotation.z=0.7+Math.sin(tt)*0.55;
      npc.userData.armR.rotation.x=0.7+Math.cos(tt)*0.35;
      npc.userData.armL.rotation.z=-0.7-Math.cos(tt)*0.55;
      npc.userData.armL.rotation.x=0.7+Math.sin(tt)*0.35;
      npc.rotation.x=Math.sin(tt*0.7)*0.06;
    }else{
      npc.userData.armR.rotation.z=2.5+Math.sin(performance.now()*0.014)*0.45;
      npc.userData.armL.rotation.x=Math.sin(performance.now()*0.006)*0.3;
    }
    var sideLane=(npc.userData.side<0&&G.lane===0)||(npc.userData.side>0&&G.lane===2);
    if(!npc.userData.greeted&&sideLane&&G.bikeT<=0&&G.flyT<=0&&!G.jumping&&
       npc.position.z>-3.4&&npc.position.z<-0.8&&G.meetT<=0){
      npc.userData.greeted=true;npc.userData.meeting=true;
      G.meetT=3.6;G.meetSide=npc.userData.side;
      G.invuln=Math.max(G.invuln,4.4);
      npc.userData.heart.material.opacity=1;
      G.score+=100*G.combo;
      sfx("love");
      var gpool2=VOICE_LINES.filter(function(l){return l.cat==="lovemeet";});
      if(gpool2.length){var gl=pickLine(gpool2,"lovemeet");speak({cat:"lovemeet",clip:gl.clip,ne:gl.ne+" · Bonus +100",en:"Love meet · original clip"},3);}
      else showSubtitle({ne:"💖 Bhetiyo! Hello! Bonus +100",en:"You stopped to meet her — bonus points!"});
      /* talk scene: Jhapalish replies; "ui ui" only sometimes (30%), not every meet */
      setTimeout(function(){
        if(G.mode!=="playing"||G.meetT<=0)return;
        if(Math.random()<0.3){
          speak({cat:"lovemeet",clip:"love11",ne:"💖 Ui ui! 💖",en:"Ui ui · love meet"},2);
        }else{
          var rpool=VOICE_LINES.filter(function(l){return l.clip&&l.clip.indexOf("thuk")===0;});
          if(rpool.length){var rl=pickLine(rpool,"love-reply");speak({cat:rl.cat,clip:rl.clip,ne:"💖 "+rl.ne,en:"Jhapalish replies · original clip"},2);}
        }
      },1900);
      burst(npc.position.x,2.1,npc.position.z,0xff6b9d,22,2.4);
      burst(G.x,2.0,0,0xffd75e,14,2.0);
    }else if(!npc.userData.greeted&&npc.position.z>-0.8&&npc.position.z<2){
      npc.userData.greeted=true;
      npc.userData.heart.material.opacity=1;
      G.score+=50*G.combo;
      sfx("love");
      var gpool=VOICE_LINES.filter(function(l){return l.cat==="lovemeet"||l.cat==="girlstart"||l.cat==="girlnear";});
      if(gpool.length&&!dialoguePlaying()){var gl2=pickLine(gpool,"npc-girl");speak({cat:gl2.cat,clip:gl2.clip,ne:"💖 "+gl2.ne+" · Bonus +50",en:"Love meet · "+gl2.en},2);}
      else showSubtitle({ne:"👋 Hello! 💖 Bonus +50 · Chheu lane ma gaye bhetna milchha!",en:"Go to her side lane to stop and meet her!"});
      burst(npc.position.x,2.1,npc.position.z,0xff6b9d,16,2.2);
    }
    if(!meeting&&npc.userData.heart.material.opacity>0){
      npc.userData.heart.position.y+=dt*0.7;
      npc.userData.heart.material.opacity=Math.max(0,npc.userData.heart.material.opacity-dt*0.45);
    }
    if(npc.position.z>16){scene.remove(npc);npcArr.splice(ni,1);}
  }
  // obstacles
  for(var i=obstacles.length-1;i>=0;i--){
    var o=obstacles[i],u=o.userData;
    o.position.z+=spd*dt;
    var depth=u.depth||0.5, wide=u.wide||0.98;
    var dx=Math.abs(o.position.x-G.x);
    if(!u.counted&&o.position.z>depth+0.4)u.counted=true;
    if(Math.abs(o.position.z)<depth&&dx<wide&&G.invuln<=0&&G.mode==="playing"){
      var hit;
      if(u.slide)hit=!(G.sliding>0&&!G.jumping);
      else hit=G.y<u.clearH;
      if(G.flyT>0)hit=false;
      if(hit&&G.bikeT>0&&G.vehicleType==="cycle"){
        G.bikeT=0;hideAllVehicles();G.invuln=1.3;G.shake=Math.max(G.shake,0.35);
        burst(o.position.x,0.9,o.position.z,0x38bdf8,20,3);
        sfx("bell");sfx("break");
        showSubtitle({ne:"🚲 Cycle dhakka! Sawari सकियो!",en:"Cycle bumped — ride over, you are safe!"});
        scene.remove(o);obstacles.splice(i,1);continue;
      }
      if(hit&&G.bikeT>0){
        G.bikeT=Math.max(1.5,G.bikeT-2.5);G.shake=Math.max(G.shake,0.3);
        G.combo=Math.min(5,G.combo+1);G.comboT=4.5;G.score+=40*G.combo;
        burst(o.position.x,0.9,o.position.z,0xfb923c,26,3.4);
        playSfxClip("punchhit",0.9);sfx("boom");sfx("break");heyShout();
        scene.remove(o);obstacles.splice(i,1);continue;
      }
      if(hit){crashInto(o);if(G.mode!=="playing")return;continue;}
    }
    if(o.position.z>15){scene.remove(o);obstacles.splice(i,1);}
  }
  // coins
  for(var c=coinsArr.length-1;c>=0;c--){
    var coin=coinsArr[c];
    coin.position.z+=spd*dt;
    coin.rotation.y+=dt*4.5;
    var cx=coin.position.x-G.x, cy=coin.position.y-(G.y+0.95), cz=coin.position.z;
    var d2=cx*cx+cy*cy+cz*cz;
    if((G.magnetT>0||G.bikeT>0||G.flyT>0)&&d2<(G.flyT>0?30:22)&&cz<2){
      coin.position.x=lerp(coin.position.x,G.x,dt*9);
      coin.position.y=lerp(coin.position.y,G.y+0.95,dt*9);
      coin.position.z=lerp(coin.position.z,0,dt*9);
    }
    if(d2<(G.flyT>0?2.6:1.15)){
      G.coins++;G.coinBank++;G.totals.coins++;
      G.energy=Math.min(100,G.energy+4);
      G.score+=10*(G.doubleT>0?2:1);sfx("coin");coinCollectFx();
      burst(coin.position.x,coin.position.y,coin.position.z,0xffd75e,7,1.6);
      scene.remove(coin);coinsArr.splice(c,1);continue;
    }
    if(coin.position.z>13){scene.remove(coin);coinsArr.splice(c,1);}
  }
  // handcuff traps: touch = arrest
  for(var hc=cuffsArr.length-1;hc>=0;hc--){
    var cuff=cuffsArr[hc];
    cuff.position.z+=spd*dt;
    cuff.rotation.y+=dt*1.7;
    var pulse=1+Math.sin(performance.now()*0.012)*0.13;
    cuff.scale.setScalar(pulse);
    if(cuff.userData.glow)cuff.userData.glow.rotation.z+=dt*2.4;
    var hx=cuff.position.x-G.x, hy=cuff.position.y-(G.y+0.95), hz=cuff.position.z;
    if(hx*hx+hy*hy+hz*hz<0.95&&G.invuln<=0&&G.flyT<=0&&G.mode==="playing"){
      scene.remove(cuff);cuffsArr.splice(hc,1);
      if(G.shield){
        G.shield=false;setShieldVisual(false);G.invuln=1.8;G.shake=0.45;
        sfx("clang");sfx("shield");burst(G.x,1.3,0,0x38bdf8,36,3.6);
        showSubtitle({ne:"🛡️ Shield le hathkadi bata bachayo! Police bhagyo!",en:"Shield saved you from the handcuff trap!"});
        voiceCat("punch",true);updateHUD();continue;
      }
      showSubtitle({ne:"⛓️ Hathkadi! Police le samatyo!",en:"Handcuff trap \u2014 police arrest!"});
      sfx("clang");
      if(G.bikeT>0){G.bikeT=0;rideBike.visible=false;stopEngine();}
      gameOver();return;
    }
    if(cuff.position.z>13){scene.remove(cuff);cuffsArr.splice(hc,1);}
  }
  // food bonus items
  for(var fd=foodsArr.length-1;fd>=0;fd--){
    var food=foodsArr[fd];
    food.position.z+=spd*dt;
    food.position.y=1.0+Math.sin(performance.now()*0.005+fd)*0.14;
    if(food.userData.ring)food.userData.ring.rotation.z+=dt*2.6;if(food.userData.bottle)food.userData.bottle.rotation.y+=dt*3.2;if(food.userData.glow)food.userData.glow.rotation.z+=dt*2;
    var fx=food.position.x-G.x, fy=food.position.y-(G.y+0.95), fz=food.position.z;
    if(fx*fx+fy*fy+fz*fz<1.35&&G.mode==="playing"){
      var fdef=food.userData.food;
      G.score+=75*G.combo;G.energy=Math.min(100,G.energy+18);
      if(fdef.kind==="energy"){sfx("drink");burst(food.position.x,1.3,0,0x7dd3fc,34,3.4);burst(food.position.x,1.3,0,0xffd75e,18,2.6);}
      else{sfx("power");burst(food.position.x,1.2,0,fdef.color,24,3);}
      var fel=$("coinPop");fel.textContent=(fdef.kind==="energy"?"⚡ Chini pani! +75":fdef.text);
      fel.classList.remove("show");void fel.offsetWidth;fel.classList.add("show");
      clearTimeout(coinPopTimer);
      coinPopTimer=setTimeout(function(){fel.classList.remove("show");},900);
      if((fdef.kind==="energy"||fdef.kind==="masu"||fdef.kind==="momo")&&G.jhap){
        var fcat=fdef.kind==="energy"?"energy":fdef.kind;
        var epool=VOICE_LINES.filter(function(l){return l.cat===fcat&&VOICE_CLIPS[l.clip];});
        if(epool.length){actionVoiceAt=performance.now();var eline=pickLine(epool,"food-"+fcat);stopClip(120);setTimeout(function(){if(G.mode==="playing")speak(eline,3);},150);}
        else showSubtitle({ne:fdef.text,en:fdef.name+" bonus +75 points!"});
      }else{showSubtitle({ne:fdef.text+" Bonus!",en:fdef.name+" bonus +75 points!"});actionVoice("coin",0.8);}
      scene.remove(food);foodsArr.splice(fd,1);continue;
    }
    if(food.position.z>13){scene.remove(food);foodsArr.splice(fd,1);}
  }
  // power-ups
  for(var p=powersArr.length-1;p>=0;p--){
    var pw=powersArr[p];
    pw.position.z+=spd*dt;
    if(pw.userData.isBike){
      pw.position.y=0;
      pw.userData.wheelF.userData.spin.rotation.x-=dt*2;
      pw.userData.wheelB.userData.spin.rotation.x-=dt*2;
      if(pw.userData.ring)pw.userData.ring.rotation.z+=dt*1.5;
    }else{
      pw.position.y=1.15+Math.sin(performance.now()*0.004+p)*0.16;
      pw.userData.gem.rotation.y+=dt*3;
      pw.userData.ring.rotation.z+=dt*2;
    }
    var px=pw.position.x-G.x,py=pw.position.y-(G.y+0.95),pz=pw.position.z;
    if(px*px+py*py+pz*pz<(pw.userData.isBike?3.2:1.7)){
      var kind=pw.userData.kind;
      if(kind==="bike"){
        var vtype=pw.userData.vehicleType||"sport", vdef=VEHICLE_DEFS[vtype];
        G.vehicleType=vtype;G.vehicleFactor=vdef.factor;G.bikeT=vdef.dur;G.sliding=0;
        hideAllVehicles();rideBike=rideVehicles[vtype];rideBike.visible=true;
        if(vdef.motor)startEngine();else{sfx("bell");}
        $("vehicleLabel").textContent=vdef.label;
        showSubtitle({ne:vdef.label+"! "+(vdef.motor?"बाधा ठोक्किए फुट्छ! ▼ wheelie!":"Bistarai tara safe! ▼ bell!"),
          en:vdef.label+" ride! Speed "+Math.round(vdef.factor*100)+"%"});
        burst(G.x,0.8,0,0xfb923c,26,3);
      }
      if(kind==="shield"){G.shield=true;setShieldVisual(true);sfx("shield");
        showSubtitle({ne:"🛡️ Shield Life! Thokkida ek choti bachaunchha!",en:"Shield life: survives one crash!"});}
      if(kind==="slow"){G.slowPowerT=5;showSubtitle({ne:"⏳ Slow-Mo! Bato bistarai, sajilo chhal!",en:"Slow-mo: the road slows for 5 seconds!"});}
      if(kind==="magnet")G.magnetT=8;
      if(kind==="double")G.doubleT=10;
      if(kind==="fly"){
        G.flyT=7.5;G.flyCoinT=1.6;G.sliding=0;G.jumping=false;G.vy=0;
        G.slowT=Math.max(G.slowT,0.55);jetpack.visible=true;
        spawnSkyCoinLine(-24);spawnSkyCoinLine(-58);
        sfx("jetpack");
        showSubtitle({ne:"🚀 UDNE POWER! Mathi coin line khau!",en:"Fly power! Collect the sky coin lines!"});
        burst(G.x,1.6,0,0x38bdf8,30,3.2);
      }
      G.totals.powers++;G.score+=50*G.combo;sfx("power");
      G.energy=Math.min(100,G.energy+25);
      burst(pw.position.x,pw.position.y+0.6,pw.position.z,kind==="bike"?0xfb923c:POWER_DEFS[kind].color,22,2.8);
      if(kind==="bike"||kind==="fly"){actionVoice(kind,0.9);}else voiceCat("power",true);
      scene.remove(pw);powersArr.splice(p,1);continue;
    }
    if(pw.position.z>13){scene.remove(pw);powersArr.splice(p,1);}
  }
  updateHUD();
}

/* ================= HERO ANIMATION final (corrected joints) =================
   Hero faces -z. Limb swung FORWARD = rotation.x positive.
   Knee flexion (shin folds back) = rotation.x NEGATIVE.
   Elbow flexion (forearm folds forward) = rotation.x POSITIVE.
   Left limbs swing out with rotation.z negative, right positive. */
function _jr(obj,axis,target,k){obj.rotation[axis]=lerp(obj.rotation[axis],target,k);}
function animateHero(dt,t){
  var running=(G.mode==="playing"||G.mode==="countdown");
  var kFast=1-Math.exp(-dt*16), kMed=1-Math.exp(-dt*10), kSlow=1-Math.exp(-dt*6);
  var swayAmp=running?1:0.35;
  H.hairStrands.forEach(function(st){
    st.g.rotation.x=(running?0.34:0.05)+Math.sin(t*(running?9:2.2)+st.phase)*st.amp*swayAmp*2.2;
    st.g.rotation.z=st.base+Math.cos(t*(running?7:1.8)+st.phase)*st.amp*swayAmp;
  });
  H.flaps.forEach(function(f){
    f.m.rotation.x=0.18+(running?Math.sin(G.runPhase*2+f.side)*0.22+0.25:Math.sin(t*1.6)*0.05);
  });
  if(H.ponytail){
    H.ponytail.rotation.x=lerp(H.ponytail.rotation.x,(running?0.42:0.06)+Math.sin(t*(running?8:2))*0.09,kMed);
    H.ponytail.rotation.z=Math.sin(t*(running?6.4:1.7))*0.1;
  }
  if(H.skirt&&G.girl){
    H.skirt.rotation.x=Math.sin(G.runPhase*2)*0.06+(running?0.1:0);
    H.skirt.scale.y=1+Math.sin(t*(running?10:2))*0.04;
  }
  if(H.jhapMic)H.jhapMic.visible=!!G.jhap&&G.mode==="menu";
  var breathe=G.mode==="menu"?Math.sin(t*1.6)*0.014:0;
  var torsoW=G.girl?0.94:1.06;
  H.torso.scale.set(torsoW+breathe,1,0.74+breathe*0.7);
  if(G.saluteT>0)G.saluteT-=dt;
  var salute=(G.saluteT>0||(G.mode==="menu"&&(t%5.2)<1.25))&&!running;

  /* ---- MENU: confident idle facing camera (no backward walking) ---- */
  if(G.mode==="menu"){
    G.walkPhase+=dt*1.1;
    var sway=Math.sin(t*1.7)*0.035, bounce=Math.abs(Math.sin(t*2.2))*0.018;
    heroBody.position.y=bounce;
    heroBody.scale.y=1; heroBody.scale.x=1;
    _jr(heroBody,"x",-0.02,kMed);
    _jr(heroBody,"y",sway,kMed);
    _jr(heroBody,"z",sway*0.35,kMed);
    _jr(H.legL.hip,"x",0.07,kFast);  _jr(H.legR.hip,"x",-0.05,kFast);
    _jr(H.legL.hip,"z",-0.07,kMed);  _jr(H.legR.hip,"z",0.07,kMed);
    _jr(H.legL.knee,"x",-0.1,kFast); _jr(H.legR.knee,"x",-0.08,kFast);
    _jr(H.legL.shoe,"x",0.02,kFast); _jr(H.legR.shoe,"x",-0.02,kFast);
    _jr(H.armL.sh,"x",Math.sin(t*1.7)*0.08,kFast); _jr(H.armL.sh,"z",-0.24,kMed);
    _jr(H.armL.el,"x",0.42,kFast);
    _jr(H.armL.hand,"x",0.08,kMed);
    if(salute){
      _jr(H.armR.sh,"z",2.35,kMed); _jr(H.armR.sh,"x",0.12,kMed);
      _jr(H.armR.el,"x",0.3+Math.sin(t*8)*0.18,kFast);
      _jr(H.head,"z",0.05,kMed); _jr(H.head,"y",0.04,kMed);
    }else{
      _jr(H.armR.sh,"x",-Math.sin(t*1.7)*0.08,kFast); _jr(H.armR.sh,"z",0.24,kMed);
      _jr(H.armR.el,"x",0.42,kFast);
      _jr(H.head,"z",Math.sin(t*0.6)*0.025,kSlow);
      _jr(H.head,"y",Math.sin(t*0.5)*0.06,kSlow);
    }
    _jr(H.armR.hand,"x",0.08,kMed);
    _jr(H.head,"x",0.02,kMed);
    H.head.position.y=1.995+bounce*0.35;
    H.hairBack.rotation.x=Math.sin(t*1.3)*0.03+0.05;
    rideBike.visible=false;
    return;
  }

  /* ---- GAME OVER: police jail fun scene ---- */
  if(G.mode==="over"){
    G.overT+=dt;
    var jt=G.overT;
    heroBody.scale.y=1; heroBody.scale.x=1;
    if(rideBike.visible){rideBike.rotation.z=lerp(rideBike.rotation.z,1.2,kMed);
      rideBike.position.y=lerp(rideBike.position.y,-0.25,kMed);}
    if(!jailState.active){
      heroBody.rotation.x=lerp(heroBody.rotation.x,0.35,kMed);
      _jr(H.armL.sh,"z",-1.2,kMed); _jr(H.armR.sh,"z",1.2,kMed);
      return;
    }
    /* POLICE CHASE (last hit): police run behind hero, siren, then jail.
       Jail timeline below is offset by the chase length. */
    var CHASE_T=2.2;
    if(jt<CHASE_T){
      G.runPhase+=dt*11;var cp2=G.runPhase,cs2=Math.sin(cp2),cc2=Math.cos(cp2);
      hero.position.x=G.x;hero.position.z=0;hero.rotation.y=0;
      heroBody.position.y=Math.abs(cc2)*0.08;heroBody.rotation.x=0.18;
      _jr(H.legL.hip,"x",cs2*0.9,kFast);_jr(H.legR.hip,"x",-cs2*0.9,kFast);
      _jr(H.legL.knee,"x",-(Math.max(0,cc2)*1.3+0.12),kFast);
      _jr(H.legR.knee,"x",-(Math.max(0,-cc2)*1.3+0.12),kFast);
      _jr(H.armL.sh,"x",-cs2*0.85,kFast);_jr(H.armR.sh,"x",cs2*0.85,kFast);
      _jr(H.armL.el,"x",1.15+Math.max(0,-cs2)*0.35,kFast);
      _jr(H.armR.el,"x",1.15+Math.max(0,cs2)*0.35,kFast);
      _jr(H.head,"x",0.1,kMed);_jr(H.head,"z",Math.sin(t*9)*0.08,kFast);
      [policeL,policeR].forEach(function(pol,idx){
        var sd2=idx===0?-1:1,sw2=Math.sin(cp2+idx*2.4);
        var closeK=clamp(jt/CHASE_T,0,1);
        pol.position.x=G.x+sd2*lerp(1.5,0.95,closeK);
        pol.position.z=lerp(5.2,2.1,closeK)+idx*0.7;
        pol.position.y=Math.abs(Math.sin(cp2+idx))*0.09;
        pol.rotation.y=0;
        pol.userData.legs.L.hip.rotation.x=sw2*0.85;pol.userData.legs.R.hip.rotation.x=-sw2*0.85;
        pol.userData.legs.L.knee.rotation.x=-Math.max(0,-sw2)*1.0-0.08;
        pol.userData.legs.R.knee.rotation.x=-Math.max(0,sw2)*1.0-0.08;
        pol.userData.arms.L.sh.rotation.x=-sw2*0.8;pol.userData.arms.R.sh.rotation.x=sw2*0.8;
        pol.userData.arms.L.el.rotation.x=0.9;pol.userData.arms.R.el.rotation.x=0.9;
      });
      if(policeCar.visible){
        policeCar.position.x=lerp(G.x-9.5,G.x-3.4,clamp(jt/0.9,0,1));
        var flash2=Math.floor(t*7)%2===0;
        policeCar.userData.redMat.emissiveIntensity=flash2?2.2:0.12;
        policeCar.userData.blueMat.emissiveIntensity=flash2?0.12:2.2;
      }
      jailGroup.visible=jt>CHASE_T-0.35;H.cuffL.visible=false;H.cuffR.visible=false;
      return;
    }
    jt=jt-CHASE_T;jailGroup.visible=true;H.cuffL.visible=true;H.cuffR.visible=true;
    /* hero: stumble, then frustrated arm wave + head hold while dragged */
    var dragK=clamp((jt-1.15)/0.85,0,1);
    var dragEase=dragK*dragK*(3-2*dragK);
    hero.position.x=G.x;
    hero.position.z=lerp(0,-6.8,dragEase);
    hero.rotation.y=Math.PI*dragEase;
    heroBody.rotation.x=lerp(heroBody.rotation.x,jt<0.55?0.55:0.08,kMed);
    heroBody.position.y=Math.abs(Math.sin(t*9))*0.05*(jt>1.15&&jt<2.0?1:0.3);
    var wave=Math.sin(t*11)*0.55;
    _jr(H.armL.sh,"z",-2.3+wave,kFast); _jr(H.armR.sh,"z",2.3-wave,kFast);
    _jr(H.armL.sh,"x",0.3,kMed); _jr(H.armR.sh,"x",0.3,kMed);
    _jr(H.armL.el,"x",0.7+Math.sin(t*11)*0.35,kFast);
    _jr(H.armR.el,"x",0.7-Math.sin(t*11)*0.35,kFast);
    var shuffle=(jt>1.15&&jt<2.0)?Math.sin(t*10)*0.5:0.08;
    _jr(H.legL.hip,"x",shuffle,kFast); _jr(H.legR.hip,"x",-shuffle,kFast);
    _jr(H.legL.knee,"x",-0.35,kMed); _jr(H.legR.knee,"x",-0.35,kMed);
    _jr(H.head,"z",Math.sin(t*7)*0.16,kFast);
    _jr(H.head,"x",jt>2.0?0.42:-0.12,kMed);
    /* police car screeches in from the left, lights flashing, then leaves */
    if(policeCar.visible){
      var carK=clamp(jt/0.85,0,1), carEase=1-Math.pow(1-carK,3);
      var departK=clamp((jt-2.4)/0.55,0,1), departEase=departK*departK;
      policeCar.position.x=lerp(G.x-9.5,G.x-3.05,carEase)+departEase*13;
      policeCar.position.y=Math.abs(Math.sin(t*26))*0.015*((carK<1||(departK>0&&departK<1))?1:0);
      policeCar.rotation.z=(carK<1)?Math.sin(carK*Math.PI)*-0.03:0;
      var flash=Math.floor(t*7)%2===0;
      policeCar.userData.redMat.emissiveIntensity=flash?2.2:0.12;
      policeCar.userData.blueMat.emissiveIntensity=flash?0.12:2.2;
      var carDx=policeCar.position.x-policeCar.userData.lastX;
      policeCar.userData.lastX=policeCar.position.x;
      policeCar.userData.wheels.forEach(function(w){w.rotation.x+=carDx/0.37;});
      if(departK>=1)policeCar.visible=false;
    }
    /* police run in from the car, grab sides, drag hero INTO the cell,
       then step back outside the bars */
    [policeL,policeR].forEach(function(pol,idx){
      var sd=idx===0?-1:1;
      var runK=clamp((jt-0.35)/0.75,0,1);
      var runEase=1-Math.pow(1-runK,3);
      var outK=clamp((jt-2.0)/0.4,0,1);
      var grabX=G.x+sd*lerp(0.88,1.75,outK);
      var st=jailState.starts?jailState.starts[idx]:[G.x+sd*4.6,3.2];
      pol.position.x=lerp(st[0],grabX,runEase);
      pol.position.z=lerp(st[1],0.55,runEase)+hero.position.z+outK*1.9;
      pol.position.y=(runK<1)?Math.abs(Math.sin(t*12+idx))*0.09:Math.abs(Math.sin(t*10))*0.04*(jt<2.0?1:0);
      pol.rotation.y=Math.PI+sd*0.18;
      var sw=(runK<1||jt<2.0)?Math.sin(t*12+idx*2)*0.75:0.1;
      pol.userData.legs.L.hip.rotation.x=sw; pol.userData.legs.R.hip.rotation.x=-sw;
      pol.userData.legs.L.knee.rotation.x=-Math.max(0,-sw)*0.9-0.08;
      pol.userData.legs.R.knee.rotation.x=-Math.max(0,sw)*0.9-0.08;
      /* inner arm reaches to hero, outer arm swings */
      var inner=sd<0?pol.userData.arms.R:pol.userData.arms.L;
      var outer=sd<0?pol.userData.arms.L:pol.userData.arms.R;
      inner.sh.rotation.z=lerp(inner.sh.rotation.z,sd<0?1.05:-1.05,kFast);
      inner.sh.rotation.x=lerp(inner.sh.rotation.x,0.25,kFast);
      inner.el.rotation.x=lerp(inner.el.rotation.x,0.35,kFast);
      outer.sh.rotation.x=lerp(outer.sh.rotation.x,-sw*0.8,kFast);
      outer.sh.rotation.z=lerp(outer.sh.rotation.z,sd*0.22,kMed);
      outer.el.rotation.x=lerp(outer.el.rotation.x,0.7,kFast);
    });
    if(jt>0.85&&!jailState.frustrated){
      jailState.frustrated=true;
      /* frustrated voice queues after crash line — never cuts it */
      var fcat=G.girl?"girlcrash":(G.ratan?"ratancrash":(G.jhap?"jhaparrest":"crash"));
      var fpool=VOICE_LINES.filter(function(l){return l.cat===fcat;});
      var loaded=fpool.filter(function(l){return VOICE_CLIPS[l.clip];});
      if(loaded.length)fpool=loaded;
      if(fpool.length){
        var fline=pickLine(fpool,"jail-"+fcat);
        if(G.jhap&&VOICE_CLIPS.nepalpolicefull)fline=VOICE_LINES.filter(function(l){return l.clip==="nepalpolicefull";})[0]||fline; /* Prabin: police catch = FULL Nepal Police sound */
        /* arrest voice MUST play: angry-to-police original clip, top
           priority, clean fade of any line still playing, never queued
           behind the gap timer (that is how it got lost before) */
        stopClip(140);
        setTimeout(function(){if(G.mode==="over")speak(fline,3);},170);
      }
    }
    /* jail door slides shut + JAIL text */
    var doorK=clamp((jt-2.0)/0.35,0,1);
    jailDoor.position.x=lerp(1.9,0.35,doorK*doorK);
    if(jt>2.32&&!jailState.clang){
      jailState.clang=true;sfx("clang");
      var jel=$("jailText");jel.classList.remove("show");void jel.offsetWidth;jel.classList.add("show");
      G.shake=Math.max(G.shake,0.25);
    }
    return;
  }

  /* ---- COUNTDOWN 3-2-1: legs run in place, ready to launch ---- */
  if(G.mode==="countdown"){
    G.runPhase+=dt*11.5;
    var cp=G.runPhase, cs=Math.sin(cp), cc=Math.cos(cp);
    heroBody.position.y=Math.abs(cc)*0.07; heroBody.scale.y=1; heroBody.scale.x=1;
    _jr(heroBody,"x",-0.2,kMed); _jr(heroBody,"y",cs*0.07,kMed); _jr(heroBody,"z",cs*0.03,kMed);
    _jr(H.legL.hip,"x",cs*0.85,kFast);  _jr(H.legR.hip,"x",-cs*0.85,kFast);
    _jr(H.legL.hip,"z",-0.03,kMed);     _jr(H.legR.hip,"z",0.03,kMed);
    _jr(H.legL.knee,"x",-(Math.max(0,cc)*1.25+0.12),kFast);
    _jr(H.legR.knee,"x",-(Math.max(0,-cc)*1.25+0.12),kFast);
    _jr(H.legL.shoe,"x",cs*0.45,kFast); _jr(H.legR.shoe,"x",-cs*0.45,kFast);
    _jr(H.armL.sh,"x",-cs*0.8,kFast);   _jr(H.armR.sh,"x",cs*0.8,kFast);
    _jr(H.armL.sh,"z",-0.2,kMed);       _jr(H.armR.sh,"z",0.2,kMed);
    _jr(H.armL.el,"x",1.15+Math.max(0,-cs)*0.35,kFast);
    _jr(H.armR.el,"x",1.15+Math.max(0,cs)*0.35,kFast);
    _jr(H.head,"x",0.14,kMed); _jr(H.head,"y",0,kMed); _jr(H.head,"z",0,kMed);
    H.head.position.y=2.0+Math.abs(cc)*0.02;
    return;
  }

  /* ---- PLAYING ---- */
  var spd=G.speed*(G.flyT>0?1.15:(G.bikeT>0?G.vehicleFactor:1));
  if(running)G.runPhase+=dt*clamp(5.2+spd*0.34,7,11.6)*(G.bikeT>0?0.22:(G.walkMode?0.45:1));
  var ph=G.runPhase, s=Math.sin(ph), c=Math.cos(ph);
  var sliding=G.sliding>0&&!G.jumping&&G.bikeT<=0;
  var squash=G.landT>0?Math.sin((G.landT/0.22)*Math.PI)*0.16:0;
  heroBody.scale.y=1-squash;
  heroBody.scale.x=1+squash*0.5;

  if(G.meetT>0){
    hero.rotation.y=lerp(hero.rotation.y,G.meetSide*0.65,kMed);
    heroBody.position.y=Math.abs(Math.sin(t*6))*0.05;
    _jr(heroBody,"x",-0.05,kMed);_jr(heroBody,"y",G.meetSide*0.2,kMed);_jr(heroBody,"z",0,kMed);
    _jr(H.legL.hip,"x",0.08,kFast);_jr(H.legR.hip,"x",-0.08,kFast);
    _jr(H.legL.knee,"x",-0.12,kFast);_jr(H.legR.knee,"x",-0.12,kFast);
    var waveArm=G.meetSide>0?H.armR:H.armL, otherArm=G.meetSide>0?H.armL:H.armR;
    /* first second: wave hello; then talk with both hands */
    var meetAge=3.6-G.meetT;
    if(meetAge<1.0){
      _jr(waveArm.sh,"z",G.meetSide*(2.45+Math.sin(t*11)*0.4),kFast);
      _jr(waveArm.sh,"x",0.15,kMed);_jr(waveArm.el,"x",0.35+Math.sin(t*11)*0.3,kFast);
      _jr(otherArm.sh,"x",Math.sin(t*3)*0.12,kMed);_jr(otherArm.sh,"z",-G.meetSide*0.22,kMed);
      _jr(otherArm.el,"x",0.5,kMed);
    }else{
      _jr(waveArm.sh,"z",G.meetSide*(0.75+Math.sin(t*7)*0.4),kFast);
      _jr(waveArm.sh,"x",0.75+Math.cos(t*7)*0.3,kFast);_jr(waveArm.el,"x",0.8+Math.sin(t*7)*0.35,kFast);
      _jr(otherArm.sh,"z",-G.meetSide*(0.75+Math.cos(t*7)*0.4),kFast);
      _jr(otherArm.sh,"x",0.75+Math.sin(t*7)*0.3,kFast);_jr(otherArm.el,"x",0.8+Math.cos(t*7)*0.35,kFast);
    }
    _jr(H.head,"y",G.meetSide*0.35,kMed);_jr(H.head,"x",-0.06,kMed);
    _jr(H.head,"z",Math.sin(t*5)*0.07,kMed);
    H.head.position.y=2.0+Math.abs(Math.sin(t*6))*0.02;
  }else if(G.flyT>0){
    hero.rotation.y=lerp(hero.rotation.y,0,kMed);
    /* jetpack fly: body leaned, arms swept, legs trailing with soft kicks */
    jetpack.visible=true;
    jetpack.position.set(G.x,G.y+1.28,0.42);
    jetpack.rotation.z=clamp((LANES[G.lane]-G.x)*-0.14,-0.4,0.4);
    jetpack.userData.flames.forEach(function(fl,i){
      var fk=0.85+Math.sin(t*34+i*2)*0.3;
      fl.scale.set(1,fk,1);fl.material.opacity=0.75+Math.sin(t*29+i)*0.2;
    });
    heroBody.position.y=Math.sin(t*3.2)*0.05;
    _jr(heroBody,"x",-0.34,kFast); _jr(heroBody,"y",s*0.05,kMed);
    _jr(H.legL.hip,"x",-0.35+Math.sin(t*6)*0.22,kFast);
    _jr(H.legR.hip,"x",-0.35-Math.sin(t*6)*0.22,kFast);
    _jr(H.legL.knee,"x",-0.55,kFast); _jr(H.legR.knee,"x",-0.55,kFast);
    _jr(H.armL.sh,"x",-0.7,kFast); _jr(H.armR.sh,"x",-0.7,kFast);
    _jr(H.armL.sh,"z",-0.95,kFast); _jr(H.armR.sh,"z",0.95,kFast);
    _jr(H.armL.el,"x",0.45,kFast); _jr(H.armR.el,"x",0.45,kFast);
    _jr(H.head,"x",0.2,kFast); _jr(H.head,"y",0,kFast); _jr(H.head,"z",0,kFast);
    H.head.position.y=2.0;
    H.hairBack.rotation.x=0.65;
  }else if(G.bikeT>0){
    /* riding: thighs forward, knees bent down to pegs, hands forward to bar */
    var lean=clamp((LANES[G.lane]-G.x)*-0.16,-0.42,0.42);
    var wheelie=G.wheelieT>0?Math.sin((G.wheelieT/0.85)*Math.PI)*0.38:0;
    rideBike.visible=true;
    rideBike.position.set(G.x,G.y+Math.sin(t*31)*0.008,0.12);
    rideBike.rotation.z=lean;
    rideBike.rotation.x=wheelie;
    var spin=dt*(G.speed*G.vehicleFactor)/(G.vehicleType==="cycle"?0.48:0.42);
    rideBike.userData.wheelF.userData.spin.rotation.x-=spin;
    rideBike.userData.wheelB.userData.spin.rotation.x-=spin;
    if(rideBike.userData.crank)rideBike.userData.crank.rotation.x-=spin*0.55;
    heroBody.position.y=lerp(heroBody.position.y,0.14+Math.sin(t*29)*0.006,kFast);
    _jr(heroBody,"x",-0.2+wheelie*0.55,kFast);
    _jr(heroBody,"y",lean*0.4,kFast);
    if(G.vehicleType==="cycle"){
      var pedal=Math.sin(t*7.5);
      _jr(H.legL.hip,"x",0.95+pedal*0.38,kFast); _jr(H.legR.hip,"x",0.95-pedal*0.38,kFast);
      _jr(H.legL.hip,"z",-0.2,kFast);_jr(H.legR.hip,"z",0.2,kFast);
      _jr(H.legL.knee,"x",-1.25-Math.max(0,pedal)*0.55,kFast);
      _jr(H.legR.knee,"x",-1.25-Math.max(0,-pedal)*0.55,kFast);
    }else{
      _jr(H.legL.hip,"x",1.12,kFast); _jr(H.legR.hip,"x",1.12,kFast);
      _jr(H.legL.hip,"z",-0.24,kFast);_jr(H.legR.hip,"z",0.24,kFast);
      _jr(H.legL.knee,"x",-1.85,kFast);_jr(H.legR.knee,"x",-1.85,kFast);
    }
    _jr(H.legL.shoe,"x",0.55,kFast); _jr(H.legR.shoe,"x",0.55,kFast);
    _jr(H.armL.sh,"x",0.85,kFast);  _jr(H.armR.sh,"x",0.85,kFast);
    _jr(H.armL.sh,"z",0.3,kFast);   _jr(H.armR.sh,"z",-0.3,kFast);
    _jr(H.armL.el,"x",0.35,kFast);  _jr(H.armR.el,"x",0.35,kFast);
    _jr(H.armL.hand,"x",0.2,kMed);  _jr(H.armR.hand,"x",0.2,kMed);
    _jr(H.head,"x",0.14-wheelie*0.3,kFast);
    _jr(H.head,"y",lean*0.7,kFast); _jr(H.head,"z",lean*0.5,kFast);
    H.head.position.y=2.0;
    H.hairBack.rotation.x=0.5+Math.sin(t*11)*0.06;
  }else if(sliding){
    /* low slide: lean back, legs forward, trailing hand down by side */
    heroBody.position.y=lerp(heroBody.position.y,-0.32,kFast);
    _jr(heroBody,"x",0.82,kFast); _jr(heroBody,"y",0.16,kFast);
    _jr(H.legL.hip,"x",0.68,kFast);  _jr(H.legR.hip,"x",0.5,kFast);
    _jr(H.legL.hip,"z",-0.06,kMed); _jr(H.legR.hip,"z",0.06,kMed);
    _jr(H.legL.knee,"x",-0.12,kFast);_jr(H.legR.knee,"x",-0.45,kFast);
    _jr(H.legL.shoe,"x",-0.45,kFast);_jr(H.legR.shoe,"x",-0.45,kFast);
    _jr(H.armL.sh,"x",-1.28,kFast);  _jr(H.armL.sh,"z",-0.5,kFast);
    _jr(H.armL.el,"x",0.18,kFast);
    _jr(H.armR.sh,"x",0.18,kFast);  _jr(H.armR.sh,"z",0.72,kFast);
    _jr(H.armR.el,"x",0.65,kFast);
    _jr(H.head,"x",-0.66,kFast); _jr(H.head,"y",0,kFast); _jr(H.head,"z",0,kFast);
    H.head.position.y=2.0;
    H.hairBack.rotation.x=0.55;
  }else if(G.jumping){
    heroBody.position.y=0;
    if(G.flipT>0){
      G.flipT-=dt;
      heroBody.rotation.x=Math.PI*2*(1-Math.max(G.flipT,0)/0.55);
      _jr(H.legL.hip,"x",1.5,kFast);  _jr(H.legR.hip,"x",1.3,kFast);
      _jr(H.legL.knee,"x",-1.9,kFast);_jr(H.legR.knee,"x",-1.7,kFast);
      _jr(H.armL.sh,"x",1.25,kFast);  _jr(H.armR.sh,"x",1.25,kFast);
      _jr(H.armL.sh,"z",-0.3,kMed);   _jr(H.armR.sh,"z",0.3,kMed);
      _jr(H.armL.el,"x",1.6,kFast);   _jr(H.armR.el,"x",1.6,kFast);
    }else if(G.vy>1.5){
      /* rising: lead knee drives forward/up, opposite arm reaches up */
      _jr(heroBody,"x",-0.22,kFast); _jr(heroBody,"y",s*0.1,kFast);
      _jr(H.legL.hip,"x",1.08,kFast); _jr(H.legL.knee,"x",-1.5,kFast);
      _jr(H.legR.hip,"x",-0.55,kFast);_jr(H.legR.knee,"x",-0.7,kFast);
      _jr(H.armL.sh,"x",2.55,kFast);  _jr(H.armL.sh,"z",-0.4,kFast);
      _jr(H.armR.sh,"x",-0.8,kFast);  _jr(H.armR.sh,"z",0.6,kFast);
      _jr(H.armL.el,"x",0.35,kFast);  _jr(H.armR.el,"x",1.0,kFast);
      _jr(H.head,"x",0.12,kFast);
    }else{
      /* falling: arms out for balance, legs reach for landing */
      _jr(heroBody,"x",-0.1,kFast); _jr(heroBody,"y",-s*0.08,kFast);
      _jr(H.legL.hip,"x",0.48,kFast); _jr(H.legL.knee,"x",-0.55,kFast);
      _jr(H.legR.hip,"x",0.32,kFast); _jr(H.legR.knee,"x",-0.72,kFast);
      _jr(H.armL.sh,"x",1.55+Math.sin(t*13)*0.3,kFast);  _jr(H.armL.sh,"z",-0.85,kFast);
      _jr(H.armR.sh,"x",1.55-Math.sin(t*13)*0.3,kFast);  _jr(H.armR.sh,"z",0.85,kFast);
      _jr(H.armL.el,"x",0.5,kFast);   _jr(H.armR.el,"x",0.5,kFast);
      _jr(H.head,"x",-0.06,kFast);
    }
    _jr(H.legL.shoe,"x",-0.3,kFast); _jr(H.legR.shoe,"x",-0.3,kFast);
    _jr(H.head,"y",0,kFast); _jr(H.head,"z",0,kFast);
    H.head.position.y=2.0;
    H.hairBack.rotation.x=0.48;
  }else{
    /* RUN: contralateral swing, knee folds in swing, elbow folds forward */
    var speedK=clamp(G.speed/18,0.6,1.22);
    heroBody.position.y=Math.abs(c)*0.085*speedK-squash*0.25;
    _jr(heroBody,"x",-0.12-speedK*0.08,kMed);
    _jr(heroBody,"y",s*0.14,kFast);
    _jr(H.legL.hip,"x",s*0.98*speedK,kFast);
    _jr(H.legR.hip,"x",-s*0.98*speedK,kFast);
    _jr(H.legL.hip,"z",-0.035,kMed); _jr(H.legR.hip,"z",0.035,kMed);
    _jr(H.legL.knee,"x",-(Math.max(0,c)*1.5+0.12+Math.max(0,s)*0.22),kFast);
    _jr(H.legR.knee,"x",-(Math.max(0,-c)*1.5+0.12+Math.max(0,-s)*0.22),kFast);
    _jr(H.legL.shoe,"x",s*0.42-0.05,kFast);
    _jr(H.legR.shoe,"x",-s*0.42-0.05,kFast);
    _jr(H.armL.sh,"x",-s*0.92*speedK,kFast);
    _jr(H.armR.sh,"x",s*0.92*speedK,kFast);
    _jr(H.armL.sh,"z",-0.19,kMed); _jr(H.armR.sh,"z",0.19,kMed);
    _jr(H.armL.el,"x",1.05+Math.max(0,-s)*0.42,kFast);
    _jr(H.armR.el,"x",1.05+Math.max(0,s)*0.42,kFast);
    _jr(H.armL.hand,"x",0.15+Math.sin(ph)*0.18,kFast);
    _jr(H.armR.hand,"x",0.15-Math.sin(ph)*0.18,kFast);
    _jr(H.head,"x",0.13,kMed);
    _jr(H.head,"y",-s*0.08,kFast);
    _jr(H.head,"z",s*0.03,kFast);
    H.head.position.y=1.995+Math.abs(c)*0.02;
    H.hairBack.rotation.x=0.2+Math.sin(ph)*0.08;
  }

  /* punch overlay: wind back, then fist extends FORWARD, torso twists */
  if(G.punchT>0&&G.bikeT<=0){
    var pp=1-G.punchT/0.45;
    var wind=pp<0.22?pp/0.22:0;
    var ext=pp>=0.22?Math.sin(Math.min((pp-0.22)/0.6,1)*Math.PI):0;
    H.armR.sh.rotation.x=lerp(H.armR.sh.rotation.x,-0.6,wind*0.85);
    H.armR.sh.rotation.x=lerp(H.armR.sh.rotation.x,1.58,ext);
    H.armR.sh.rotation.z=lerp(H.armR.sh.rotation.z,-0.08,Math.max(wind,ext));
    H.armR.el.rotation.x=lerp(H.armR.el.rotation.x,1.95,wind*0.85);
    H.armR.el.rotation.x=lerp(H.armR.el.rotation.x,0.04,ext);
    H.armR.hand.rotation.x=lerp(H.armR.hand.rotation.x,0.05,ext);
    H.armL.sh.rotation.x=lerp(H.armL.sh.rotation.x,0.95,ext*0.8);
    H.armL.sh.rotation.z=lerp(H.armL.sh.rotation.z,0.12,ext*0.8);
    H.armL.el.rotation.x=lerp(H.armL.el.rotation.x,1.9,ext*0.8);
    heroBody.rotation.y=lerp(heroBody.rotation.y,0.46,ext);
    heroBody.rotation.x=lerp(heroBody.rotation.x,-0.3,ext*0.7);
    _jr(H.head,"y",-0.28,ext);
  }
  /* footstep exactly at foot strike (leg max forward: ph = pi/2 + n*pi) */
  if(G.mode==="playing"&&!G.jumping&&G.sliding<=0&&G.bikeT<=0){
    var stepIdx=Math.floor((ph-Math.PI/2)/Math.PI);
    if(G._stepIdx!==stepIdx){G._stepIdx=stepIdx;sfx(stepIdx%2?"step":"step2");}
  }
  heroBody.visible=!(G.invuln>0&&Math.floor(t*14)%2===0);
}

/* ================= CAMERA / LOOP ================= */
function placeMenuHero(){
  var wide=window.innerWidth>720;
  var asp=window.innerWidth/Math.max(window.innerHeight,1);
  hero.scale.setScalar(wide?1.7:1.82);
  hero.position.set(wide?(asp>1.95?3.15:asp>1.35?2.55:2.1):2.08,-0.4,wide?3.4:2.66);
  hero.rotation.y=G.menuRot;
  heroBody.position.y=0;heroBody.rotation.set(0,0,0);heroBody.visible=true;
}
var _portrait0=window.innerWidth/window.innerHeight<0.85;
var camPos=_portrait0?new THREE.Vector3(0,3.1,12.4):new THREE.Vector3(0,2.35,9.2);
var camLook=new THREE.Vector3(0.4,1.35,-8);
var _wantPos=new THREE.Vector3(),_wantLook=new THREE.Vector3();
camera.fov=_portrait0?76:58;camera.updateProjectionMatrix();
var lastT=performance.now();
function loop(now){
  checkOrientation();
requestAnimationFrame(loop);
  try{
    var dt=clamp((now-lastT)/1000,0,0.05);lastT=now;
    var t=now/1000;
    if(G.mode==="countdown"){
      G.countT+=dt;
      /* glide hero from menu/jail spot into centre lane (no right-side jump) */
      if(G.startBlendT<1){
        G.startBlendT=Math.min(1,G.countT/0.85); /* real-time: done before GO even at low FPS */
        var be=G.startBlendT*G.startBlendT*(3-2*G.startBlendT);
        hero.position.set(lerp(G.startFromX,0,be),lerp(G.startFromY,0,be),lerp(G.startFromZ,0,be));
        hero.scale.setScalar(lerp(G.startFromScale,1,be));
        hero.rotation.y=lerp(G.startFromRot,0,be);
      }
      var step=Math.floor(G.countT/0.75);
      if(step!==G.countStep&&step<4){
        G.countStep=step;
        if(step<3){$("countNum").textContent=String(3-step);sfx("count");}
        else{$("countNum").textContent="दौड!";sfx("go");actionVoiceAt=performance.now()+(G.jhap?4600:1800);introVoice();enterZone(0);}
      }
      if(G.countT>3.1){$("count").style.display="none";G.mode="playing";}
      roadTex.offset.y=(roadTex.offset.y+dt*1.2)%1;
    }
    if(G.slowT>0)G.slowT-=dt;
    if(G.mode==="playing")updatePlay(dt*(G.slowT>0?0.32:1));
    if(G.mode==="menu"){
      /* HOME: world stays still until Play is pressed */
      hero.rotation.y=lerp(hero.rotation.y,G.menuRot,dt*7);
      for(var msi=0;msi<segments.length;msi++)segments[msi].visible=segments[msi].position.z>-(GFX.segView||98);
    }
    animateHero(dt,t);
    syncBlenderHero();
    updateParticles(dt);
    if(window._skyMat)window._skyMat.color.lerp(G.skyTint,dt*0.7);
    scene.fog.color.lerp(G.fogTarget,dt*0.7);
    sun.color.lerp(G.sunTarget,dt*0.7);
    if(window._birds)window._birds.forEach(function(bd){
      bd.position.x+=dt*bd.userData.speed;
      if(bd.position.x>85)bd.position.x=-85;
      var flap=Math.sin(t*7+bd.userData.phase)*0.45;
      bd.children[0].rotation.z=-0.25-flap;
      bd.children[1].rotation.z=0.25+flap;
    });
    window._clouds.forEach(function(cl,i){
      cl.position.x+=dt*(0.35+i*0.03);
      if(cl.position.x>110)cl.position.x=-110;
    });
    // camera (reused vectors, no per-frame allocation)
    var portrait=window.innerWidth/window.innerHeight<0.85;
    if(G.mode==="menu"){
      if(portrait)_wantPos.set(0,3.1,12.4);else _wantPos.set(0,2.35,9.2);
      _wantLook.set(0.4,1.35,-8);
    }else{
      var asp2=window.innerWidth/Math.max(window.innerHeight,1);
      _wantPos.set(G.x*0.32,4.7+G.y*(G.flyT>0?0.62:0.35),(asp2>1.95?9.4:asp2<1.25?9.0:8.4)+(G.flyT>0?1.2:0));
      _wantLook.set(G.x*0.42,1.25+(G.flyT>0?1.7:0),-9);
      if(G.meetT>0){_wantPos.set(G.x*0.65,2.7,6.4);_wantLook.set(G.x+G.meetSide*0.75,1.3,-1);}
    }
    var wantPos=_wantPos,wantLook=_wantLook;
    var k=1-Math.exp(-Math.min(dt,0.02)*5.5); /* no camera jump on lag spike */
    camPos.lerp(wantPos,k);camLook.lerp(wantLook,k);
    var _asp=window.innerWidth/Math.max(window.innerHeight,1);var baseFov=_asp<0.85?76:_asp>2?52:_asp<1.25?64:58;
    var wantFov=baseFov+((G.mode==="playing")?clamp((G.speed-13)*0.55,0,7)+(G.bikeT>0?5:0)+(G.flyT>0?4:0):0);
    if(Math.abs(camera.fov-wantFov)>0.05){camera.fov=lerp(camera.fov,wantFov,dt*3.2);camera.updateProjectionMatrix();}
    camera.position.copy(camPos);
    if(G.shake>0){
      G.shake-=dt;
      camera.position.x+=rand(-1,1)*G.shake*0.35;
      camera.position.y+=rand(-1,1)*G.shake*0.3;
    }
    camera.lookAt(camLook);
    if(shieldBubble.visible){
      shieldBubble.position.set(G.x,G.y+1.25,hero.position.z);
      shieldRing.position.copy(shieldBubble.position);
      shieldRing.rotation.z=t*1.8;
      shieldRing2.position.copy(shieldBubble.position);
      shieldRing2.rotation.y=t*2.2;shieldRing2.rotation.x=Math.sin(t*1.7)*0.5;
      shieldIcon.position.set(G.x,G.y+2.95+Math.sin(t*4)*0.08,hero.position.z);
      var sip=1+Math.sin(t*5)*0.07;shieldIcon.scale.set(1.9*sip,0.95*sip,1);
      var sp2=1+Math.sin(t*5)*0.045;shieldBubble.scale.set(sp2,1.25*sp2,sp2);
    }
    sun.position.set(G.x+18,30,14);sun.target.position.set(G.x,0,-8);
    if(!window.__glLost)renderer.render(scene,camera);
  /* auto quality: drop pixel ratio if phone lags */
  window._fpsN=(window._fpsN||0)+1;
  if(!window._fpsT)window._fpsT=performance.now();
  if(performance.now()-window._fpsT>=1000){
    var fps=window._fpsN/((performance.now()-window._fpsT)/1000);
    window._fpsN=0;window._fpsT=performance.now();
    dynamicQuality(fps);
  }
  }catch(err){
    if(!/WebGL|webglcontext/i.test((err&&err.message)||"")){
      var b=$("errBox");b.style.display="block";b.textContent="⚠ Kei samasya bhayo, feri try gara hai.";
      clearTimeout(window.__errT);window.__errT=setTimeout(function(){b.style.display="none";},4000);
    }
  }
}

/* ================= UI WIRING ================= */
function closePanels(){
  document.querySelectorAll(".panelWrap").forEach(function(p){p.classList.remove("open");});
}
function openPanel(id){initAudio();sfx("click");closePanels();$(id).classList.add("open");}
document.querySelectorAll("[data-close]").forEach(function(b){
  b.addEventListener("click",function(){sfx("click");closePanels();});
});
document.querySelectorAll(".panelWrap").forEach(function(p){
  p.addEventListener("pointerdown",function(e){if(e.target===p&&p.id!=="overPanel"&&p.id!=="pausePanel")closePanels();});
});
$("voiceBtn").addEventListener("click",function(){buildVoiceList();openPanel("voicePanel");});
$("memeShout").addEventListener("click",function(){
  initAudio();speak(pick(VOICE_LINES));heroSalute();
});
$("missionBtn").addEventListener("click",function(){renderMissions();openPanel("missionPanel");});
$("helpBtn").addEventListener("click",function(){openPanel("helpPanel");});
$("howBtn").addEventListener("click",function(){openPanel("helpPanel");});
$("aboutBtn").addEventListener("click",function(){openPanel("aboutPanel");});
$("startBtn").addEventListener("pointerdown",function(e){e.preventDefault();startRun();});
$("againBtn").addEventListener("pointerdown",function(e){e.preventDefault();startRun();});
$("jailSkip").addEventListener("click",function(){sfx("click");stopClip(140);endJailScene(true);});
/* home greeting: see tryHomeSound() — autoplay try + first tap/click/key */
$("menuBtn").addEventListener("click",function(){sfx("click");toMenu();});
$("pauseBtn").addEventListener("click",pauseGame);
$("resumeBtn").addEventListener("click",resumeGame);
$("quitBtn").addEventListener("click",function(){sfx("click");toMenu();});
$("fsBtn").addEventListener("click",function(){sfx("click");if(document.fullscreenElement||document.webkitFullscreenElement)exitFullscreen();else goFullscreen();});
function renderSoundBtn(){
  $("soundBtn").textContent=soundOn?"🔊":"🔇";
  $("soundBtn").setAttribute("aria-pressed",soundOn?"true":"false");
  $("soundBtn").title=soundOn?"Sound on":"Sound off";
}
$("soundBtn").addEventListener("click",function(){
  soundOn=!soundOn;
  try{localStorage.setItem("jhap_sound",soundOn?"on":"off");}catch(e){}
  renderSoundBtn();
  if(!soundOn){
    stopMusic();stopEngine();stopClip();stopSfxClips();
    audioResumeClip=false;audioResumeEngine=false;
    if(AC&&AC.state==="running"){try{AC.suspend();}catch(e){}}
  }else{
    audioHidden=false;unlockAudio();startMusic();
    if(G.mode==="menu"&&!homeGreetPlayed)tryHomeSound();else sfx("click");
    if(G.bikeT>0&&G.mode==="playing")startEngine();
  }
});
document.querySelectorAll(".outfit").forEach(function(b){
  b.addEventListener("click",function(){
    document.querySelectorAll(".outfit").forEach(function(x){x.classList.remove("sel");});
    b.classList.add("sel");
    G.outfit=parseInt(b.getAttribute("data-outfit"),10);
    setOutfit(G.outfit);
    $("outfitIdx").textContent="0"+(G.outfit+1)+" / 06";
    if(G.girl){$("heroNameMain").textContent="GIRL RUNNER";$("heroNameSub").textContent="GIRL POWER · ORIGINAL GIRL VOICE · BIKE RIDE";}
    else if(G.ratan){$("heroNameMain").textContent="RATAN KARKI";$("heroNameSub").textContent="FINALLY I GOT IT HAI GUYS! · BACKPACK VLOGGER";}
    else if(G.jhap){$("heroNameMain").textContent="JHAPALISH";$("heroNameSub").textContent="KEEPIN IT REAL · LE LE VAI · JHAPA RAPPER";}
    else{$("heroNameMain").textContent="RAJESH HAMAL";$("heroNameSub").textContent="MAHA NAYAK · LONG HAIR · MEME DIALOGUE PACK";}
    initAudio();startMusic();sfx("click");heroSalute();G.menuRot=Math.PI-0.12;
    voiceCat("start",true);
  });
});
document.querySelectorAll(".diff").forEach(function(b){
  b.addEventListener("click",function(){
    document.querySelectorAll(".diff").forEach(function(x){x.classList.remove("sel");});
    b.classList.add("sel");
    G.diff=parseInt(b.getAttribute("data-diff"),10);
    initAudio();sfx("click");
  });
});
document.querySelectorAll(".gfx").forEach(function(b){
  b.addEventListener("click",function(){
    GFX.mode=b.getAttribute("data-gfx");
    applyGraphics(true);
    initAudio();sfx("click");
    if(GFX.mode==="auto"){GFX.level=GFX.startLevel;applyGraphics(false);}
    showSubtitle({ne:GFX.mode==="auto"?"🤖 Graphics AUTO — FPS herera afai milchha":GFX.low?"⚡ Graphics LOW — छिटो, hang हुँदैन":"✨ Graphics HIGH — राम्रो देखिन्छ",en:"Graphics: "+GFX.mode.toUpperCase()+" · "+gfxLevelName()});
  });
});
/* touch buttons */
function bindBtn(id,fn){
  var el=$(id);
  el.addEventListener("pointerdown",function(e){e.preventDefault();initAudio();fn();});
}
bindBtn("tLeft",function(){move(-1);});
bindBtn("tRight",function(){move(1);});
bindBtn("tJump",jump);
bindBtn("tPunch",punch);
bindBtn("tWalk",function(){toggleWalk();});
function toggleWalk(){
  if(G.mode!=="playing")return;
  G.walkMode=!G.walkMode;
  $("tWalk").textContent=G.walkMode?"RUN":"WALK";
  showSubtitle({ne:G.walkMode?"🚶 Hidne mode — bistarai!":"🏃 Daudine mode!",en:G.walkMode?"Walk mode":"Run mode"});
  sfx("click");
}
bindBtn("tSlide",slide);
/* keyboard */
window.addEventListener("keydown",function(e){
  if(e.repeat)return;
  var k=e.key;
  if(k==="ArrowLeft"||k==="a"||k==="A")move(-1);
  else if(k==="ArrowRight"||k==="d"||k==="D")move(1);
  else if(k==="ArrowUp"||k==="w"||k==="W"||k===" "){e.preventDefault();jump();}
  else if(k==="ArrowDown"||k==="s"||k==="S")slide();
  else if(k==="f"||k==="F"||k==="j"||k==="J")punch();
  else if(k==="Shift"||k==="c"||k==="C")toggleWalk();
  else if(k==="p"||k==="P"||k==="Escape"){
    if(G.mode==="playing")pauseGame();else if(G.mode==="paused")resumeGame();
  }
  else if(k==="Enter"){
    e.preventDefault();
    if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
    if(G.mode==="menu"||G.mode==="over")startRun();
  }
});
/* swipe + menu drag-rotate */
var ptr=null;
var sceneEl=$("scene");
sceneEl.addEventListener("pointerdown",function(e){
  initAudio();startMusic();
  if(!window._stingDone){window._stingDone=true;sfx("sting");}
  ptr={x:e.clientX,y:e.clientY,t:performance.now(),moved:false};
});
sceneEl.addEventListener("pointermove",function(e){
  if(!ptr)return;
  var dx=e.clientX-ptr.x, dy=e.clientY-ptr.y;
  if(G.mode==="menu"&&Math.abs(dx)>4){
    G.menuRot=clamp(G.menuRot+dx*0.008,Math.PI-0.72,Math.PI+0.48);ptr.x=e.clientX;ptr.moved=true;
  }
  if(G.mode==="playing"&&!ptr.moved&&(Math.abs(dx)>48||Math.abs(dy)>42)){
    ptr.moved=true;
    if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.6)move(dx>0?1:-1);
    else if(dy<-42)jump();else if(dy>42)slide();
  }
});
sceneEl.addEventListener("pointerup",function(e){
  if(ptr&&G.mode==="playing"&&!ptr.moved&&performance.now()-ptr.t<260){
    // tap = jump only; lane change only by clear swipe / buttons / keys
    jump();
  }
  ptr=null;
});
sceneEl.addEventListener("pointercancel",function(){ptr=null;});
document.addEventListener("fullscreenchange",function(){
  setTimeout(function(){
    camera.aspect=window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth,window.innerHeight);
    if(G.mode==="menu")placeMenuHero();
  },60);
});
window.addEventListener("orientationchange",function(){setTimeout(checkOrientation,120);setTimeout(checkOrientation,450);});
window.addEventListener("resize",function(){
  checkOrientation();
  camera.aspect=window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth,window.innerHeight);
  if(G.mode==="menu")placeMenuHero();
  if(G.mode==="playing"||G.mode==="countdown")$("touch").style.display=(window.matchMedia&&matchMedia("(pointer:coarse)").matches)||window.innerWidth<=900?"flex":"none";
});

/* ================= INIT ================= */
G.mode="menu";$("menu").style.display="block";$("hud").style.display="none";$("touch").style.display="none";$("count").style.display="none";setOutfit(5);G.outfit=5;$("outfitIdx").textContent="JHAPALISH";renderSoundBtn();
enterZone(0);$("zoneBanner").classList.remove("show");
renderMissions();
placeMenuHero();
updateHUD();
requestAnimationFrame(loop);
setTimeout(function(){tryHomeSound();},60);

/* lazy audio chunks: menu paints first, audio loads after */
;(function(){var V="20261222soundpack2",loaded={};
function load(n,cb,tries){if(loaded[n]){if(cb)cb();return;}loaded[n]=1;var s=document.createElement("script");s.src=n+"?v="+V+((tries||0)?"&r="+tries:"");s.async=true;s.onload=function(){if(cb)cb();};s.onerror=function(){loaded[n]=0;if((tries||0)<3)setTimeout(function(){load(n,cb,(tries||0)+1);},1200*((tries||0)+1));};document.head.appendChild(s);}
window.__loadAudioCore=function(){load("audio-core.js");window.__loadAudioSongs();};
window.__loadAudioSongs=function(){load("audio-songs.js",function(){try{if(songWanted&&!songAudio)playNextSong();}catch(e){}});};
window.__loadAudioRest=function(){load("audio-rest.js");};
var weakPh=!!(window.GFX&&GFX.weakPhone);
setTimeout(function(){window.__loadAudioSongs();},weakPh?1600:60);
setTimeout(function(){window.__loadAudioCore();},weakPh?3200:900);
if(window.requestIdleCallback)requestIdleCallback(function(){window.__loadAudioRest();},{timeout:weakPh?12000:6000});else setTimeout(function(){window.__loadAudioRest();},weakPh?9000:5000);
window.addEventListener("pointerdown",function(){window.__loadAudioCore();window.__loadAudioRest();},{once:true});
})();
