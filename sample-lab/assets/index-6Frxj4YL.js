(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&o(a)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();function jt(e){const t=[];let n=null,o=null;const s=e.replace(/\s+/g," ").trim();let r=0;const a=s.length,l=d=>{t.push(d),d.kind!=="code"&&(o=t.length-1)};for(;r<a;){const d=s[r];if(d===" "){r++;continue}if(d==="<"){const c=xt(s,r,"<",">"),f=s.slice(r+1,c===-1?a:c),m=t.length,C=jt(f);for(const b of C)l(b);n=[];for(let b=m;b<t.length;b++)n.push(b);r=c===-1?a:c+1;continue}if(d==="["){const c=xt(s,r,"[","]"),f=s.slice(r+1,c===-1?a:c).trim();r=c===-1?a:c+1,Sn(f,t,n,o),Vt.test(f)&&(n=null);continue}let u=r;for(;u<a&&s[u]!==" "&&s[u]!=="["&&s[u]!=="<";)u++;const i=s.slice(r,u);if(r=u,!i)continue;const h=xn(i);h&&l(h),h&&h.kind!=="code"&&(n=null)}return t}function xt(e,t,n,o){let s=0;for(let r=t;r<e.length;r++)if(e[r]===n)s++;else if(e[r]===o&&(s--,s===0))return r;return-1}const Vt=/^(\/{1,3}|\/-|\/\?|e)$/;function Sn(e,t,n,o){if(Vt.test(e)){const s=n??(o!==null?[o]:[]);for(const r of s)t[r].retraced=!0;return}if(e.startsWith(":")&&!e.startsWith("::")){const s=e.slice(1).trim(),r=n?n[n.length-1]:o;r!=null&&t[r]&&(t[r].replacement=s);return}e&&t.push({raw:`[${e}]`,kind:"code"})}const In=new Set(["uh","uhh","uhm","um","umm","ummm","er","err","erm","eh","ah","ahh","mm","mmm","hm","hmm"]),Pn=/^(\+\.\.\.|\+\.\.\?|\+!\?|\+\/\.|\+\/\?|\+\/\/\.|\+\/\/\?|\+"\/\.|\+"\.|\+\/$|[.!?])$/;function xn(e){if(Pn.test(e)||e==="+<"||e==="+^"||e==="+,"||e==="++"||e==='+"'||e==="‡"||e==="„"||e==="“"||e==="”"||e==="‘"||e==="’"||e==="‚"||e==="‛"||e==="«"||e==="»")return null;if(/^\(\.{1,3}\)$/.test(e)||/^\([0-9.:]+\)$/.test(e))return{raw:e,kind:"pause"};{const s=e.replace(/^[“”‘’‚‛«»",.;:!?]+|[“”‘’‚‛«»",.;:!?]+$/g,"");if(s==="xxx"||s==="yyy"||s==="www")return{raw:e,kind:"unintelligible"}}if(e.startsWith("&-"))return{raw:e,kind:"filler",word:e.slice(2)};if(e.startsWith("&="))return{raw:e,kind:"event"};if(e.startsWith("&~")||e.startsWith("&+"))return{raw:e,kind:"fragment"};if(e.startsWith("&")){const s=e.slice(1);return In.has(s.toLowerCase())?{raw:e,kind:"filler",word:s}:{raw:e,kind:"fragment",word:s}}if(/^0/.test(e))return e==="0"?{raw:e,kind:"omitted"}:{raw:e,kind:"omitted",word:e.replace(/^0/,"")};let t,n=e;const o=/^([^@]+)@([a-z:$]+)$/i.exec(n);return o&&(n=o[1],t=o[2]),n=n.replace(/[()]/g,""),n=n.replace(/[:^]/g,""),n=n.replace(/[,;]+$/g,""),n=n.replace(/[“”"«»]/g,""),!n||/^[.!?+/]+$/.test(n)?null:{raw:e,kind:"word",word:n,special:t}}function Wt(e){const t=[];for(const n of e){if(n.kind!=="word")continue;const o=(n.replacement??n.word??"").trim();if(o)for(const s of o.split(/\s+/)){const r=s.replace(/[()]/g,"");r&&t.push({word:r,retraced:!!n.retraced})}}return t}const En=new Set(["uh","um"]);function Nn(e){return!e||En.has(e.toLowerCase())?!1:!"$-+0&".includes(e[0])}function Et(e){return Wt(e).filter(t=>!t.retraced).map(t=>t.word)}function Ft(e){return e.some(t=>t.kind==="unintelligible"&&!t.retraced)}const Un=new Set(["cm","beg","end","bq","eq","bq2","eq2"]);function kn(e,t="unknown"){const n=[];for(const o of e.split(/\s+/)){if(!o)continue;if(/^[.!?;,+/"^]+$/.test(o)||o==="‡"||o==="„"){n.push({raw:o,morphs:[],punct:!0});continue}if(/^\+/.test(o)&&!o.includes("|")){n.push({raw:o,morphs:[],punct:!0});continue}const s=o.indexOf("|");if(s>0&&Un.has(o.slice(0,s).toLowerCase())){n.push({raw:o,morphs:[],punct:!0});continue}if(o==="0"||s>0&&o[0]==="0"){n.push({raw:o,morphs:[],punct:!0});continue}const r=[];for(const a of o.split("~")){const l=Ln(a,t);l&&r.push(l)}n.push({raw:o,morphs:r})}return n}function qt(e){return e.split("=")[0]}function Nt(e,t){const n=[],o=[],s=/^([^-&]*)([^]*)$/.exec(e),r=qt(s?s[1]:e);let a=s?s[2]:"";for(;a.length;){const l=/^([-&])([^-&]+)/.exec(a);if(!l)break;const d=l[2];t==="ud"?o.push(d):l[1]==="-"&&!d.includes("=")?n.push(d):o.push(d),a=a.slice(l[0].length)}return{lemma:r,suffixes:n,fusions:o}}function Ln(e,t){if(!e)return null;const n=[];let o=e,s=o.indexOf("#");for(;s>0&&o.slice(0,s).length<=12&&!o.slice(0,s).includes("|");)n.push(o.slice(0,s)),o=o.slice(s+1),s=o.indexOf("#");const r=o.indexOf("|");if(r===-1)return{pos:"",lemma:o,suffixes:[],prefixes:n,fusions:[]};const a=o.slice(0,r),l=o.slice(r+1);if(l.startsWith("+")){const u=l.slice(1).split("+").filter(Boolean);if(!u.length)return{pos:a,lemma:"",suffixes:[],prefixes:n,fusions:[]};const i=u.map(f=>f.split("|").pop()??f),h=Nt(i[i.length-1],t),c=i.map((f,m)=>m===i.length-1?h.lemma:qt(f));return{pos:a,lemma:c.join("+"),suffixes:h.suffixes,prefixes:n,fusions:h.fusions}}const d=Nt(l,t);return{pos:a,lemma:d.lemma,suffixes:d.suffixes,prefixes:n,fusions:d.fusions}}function zt(e,t){const n=t.filter(o=>!o.retraced).length;return e.length===n?e:e.length===t.length?e.filter((o,s)=>!t[s].retraced):null}const _t=new Set(["ADJ","ADP","ADV","AUX","CCONJ","DET","INTJ","NOUN","NUM","PART","PRON","PROPN","PUNCT","SCONJ","SYM","VERB","X"]),Xt=new Set(["noun","verb","pron","propn","cconj","sconj","adp","intj","sym","punct","x"]),Rn=new Set(["n","v","pro","prep","conj","coord","co","qn","mod","neg","inf","cop","on","fil","chi","wplay","bab","post","rel","meta","sing","art","cm","beg","end","bq","eq"]),Me={noun:"noun",propn:"noun",verb:"verb",aux:"aux/modal",adj:"adjective",adv:"adverb",pron:"pronoun",det:"determiner",adp:"preposition",cconj:"conjunction",sconj:"conjunction",intj:"communicator",num:"quantifier/number",part:"particle",sym:"other",x:"other",punct:"other"};function Mn(e){let t=0,n=0,o=0;for(const s of e.split(/\s+/)){const r=s.indexOf("|");if(r<=0)continue;o++;const a=s.slice(0,r).replace(/^[a-z]+#/,""),l=a.toLowerCase(),d=l.split(":")[0];l.includes(":")?n++:_t.has(a.toUpperCase())&&a===a.toUpperCase()||Xt.has(d)?t++:Rn.has(d)&&n++;for(const u of s.slice(r+1).split(/[-&]/).slice(1))u&&(u.includes("=")||/^[A-Z][a-z]+$/.test(u)?t++:/^[0-9]*[A-Z]{2,}[0-9]*$/.test(u)&&n++)}return o?t>n?"ud":n>0?"mor":"unknown":"unknown"}function Kt(e,t){const n=e.toLowerCase(),o=n.split(":")[0];if(_t.has(e.toUpperCase())&&e===e.toUpperCase())return Me[n]??"other";if(Xt.has(o))return Me[o]??"other";if(t==="ud"&&o in Me)return Me[o];switch(o){case"n":return"noun";case"v":case"part":case"cop":return o==="cop"?"copula":"verb";case"aux":case"mod":return"aux/modal";case"adj":return"adjective";case"adv":return"adverb";case"pro":return"pronoun";case"det":return"determiner";case"prep":return"preposition";case"conj":case"coord":return"conjunction";case"comm":case"co":return"communicator";case"qn":return"quantifier/number";case"num":return"quantifier/number";case"inf":return"particle";case"neg":return"negation";case"on":return"onomatopoeia";case"fil":return"filler";case"chi":case"wplay":case"bab":return"child-form";default:return"other"}}const An=["+...","+..?","+!?","+/.","+/?","+//.","+//?",'+"/.','+".',"+.",".","!","?"],Bn=new Set(["+/.","+/?","+//.","+//?","+...","+..?","+."]);function pt(e,t){var m,C,b,v,w;const n=[],o={},s=[],r=[],a=[],l=e.replace(/\r\n?/g,`
`).split(`
`),d=[];for(let g=0;g<l.length;g++){const T=l[g];/^[\t ]/.test(T)&&d.length>0?d[d.length-1].text+=" "+T.trim():T.trim()!==""&&d.push({text:T,lineNo:g+1})}let u=null;for(const{text:g,lineNo:T}of d){if(g.startsWith("@")){const S=g.indexOf(":"),I=(S===-1?g.slice(1):g.slice(1,S)).trim(),P=S===-1?"":g.slice(S+1).trim();if((o[I]??(o[I]=[])).push(P),(I==="G"||I==="Bg"||I==="Eg")&&s.push({kind:I,label:P.trim(),at:a.length}),I==="Participants")for(const N of P.split(",")){const k=N.trim().split(/\s+/);k[0]&&r.push({code:k[0],name:k[1],role:k.slice(2).join(" ")||void 0})}if(I==="ID"){const N=P.split("|"),k=N[2],L=r.find(y=>y.code===k),F=(N[3]||"").replace(/[.;]+$/,"")||void 0,M={language:N[0]||void 0,age:F,sex:N[4]||void 0,role:N[7]||void 0};L?Object.assign(L,M):k&&r.push({code:k,...M})}continue}if(g.startsWith("*")){const S=g.indexOf(":");if(S===-1){n.push(`Line ${T}: malformed main tier`);continue}const I=g.slice(1,S).trim();let P=g.slice(S+1).trim();const N=[],k=[];P=P.replace(/\[- ([^\]]*)\]/g,(W,Q)=>(N.push(Q.trim())," ")),P=P.replace(/\[\+ ([^\]]*)\]/g,(W,Q)=>(k.push(Q.trim())," "));let L;const F=/[\u0015•](\d+)_(\d+)[\u0015•]/.exec(P);F&&(L={startMs:parseInt(F[1],10),endMs:parseInt(F[2],10)}),P=P.replace(/\u0015[^\u0015]*\u0015/g," ").replace(/•[0-9_ ]+•/g," ").trim();let M="";const y=P.trim();for(const W of An)if(y.endsWith(W)){M=W,P=y.slice(0,y.length-W.length).trim();break}M||n.push(`Line ${T}: no utterance terminator found`);let U;if(/^\+,(\s|$)/.test(P)){for(let W=a.length-1;W>=0;W--)if(a[W].speaker===I){Bn.has(a[W].terminator)&&(U=!0);break}}u={speaker:I,tokens:jt(P),terminator:M,tiers:{},precodes:N,postcodes:k,lineNo:T,ord:a.length+1,raw:g,media:L,continuesPrev:U},a.push(u);continue}if(g.startsWith("%")){const S=g.indexOf(":");if(S===-1||!u){u||n.push(`Line ${T}: dependent tier before any main tier`);continue}const I=g.slice(1,S).trim().toLowerCase(),P=g.slice(S+1).trim();u.tiers[I]=u.tiers[I]?u.tiers[I]+" "+P:P;continue}n.push(`Line ${T}: unrecognized line ignored`)}let i="unknown";const h=[];for(const g of a)if(g.tiers.mor&&(h.push(g.tiers.mor),h.length>=12))break;let c;for(const g of o.Comment??[]){const T=/\[\s*ba3\s+morphotag\s*\|([^\]]*)\]/i.exec(g);if(!T)continue;const S=(C=(m=/engine\s*=\s*([^;|\]]+)/i.exec(T[1]))==null?void 0:m[1])==null?void 0:C.trim(),I=(v=(b=/lang\s*=\s*([^;|\]]+)/i.exec(T[1]))==null?void 0:b[1])==null?void 0:v.trim();c={name:"Batchalign",engine:S,language:I};break}h.length&&(i=c?"ud":Mn(h.join(" ")));for(const g of a)g.tiers.mor&&(g.mor=kn(g.tiers.mor,i));const f=(((w=o.Languages)==null?void 0:w[0])??"").split(/[,\s]+/).map(g=>g.trim()).filter(Boolean);return!o.Begin&&!o.UTF8&&a.length===0&&n.push("No CHAT structure found — is this a CHAT/CLAN file?"),{headers:o,gems:s,languages:f,participants:r,utterances:a,morDialect:i,tagger:c,warnings:n,filename:t}}function Gt(e,t=!1){const n={isNP:!1,isPlur:!1,isPast:!1,isIrr:!1,isPart:!1,isPres:!1,isAux:!1,isTildAux:!1,isTildPartS:!1,isTildPartNot:!1};for(let o=0;o<e.length&&e[o]!=="^";o++){const s=r=>e.startsWith(r,o);s("-Plur")||s("-PL")?n.isPlur=!0:s("-Past")||s("-PAST")?n.isPast=!0:s("-Irr")||!t&&e.startsWith("-irr",o)?n.isIrr=!0:s("-Part")?n.isPart=!0:s("-Pres")?n.isPres=!0:s("-PRESP")?(n.isPart=!0,n.isPres=!0):s("~part|s")||s("-POSS")?n.isTildPartS=!0:s("~part|not")||s("~neg|not")?n.isTildPartNot=!0:s("~aux|")?n.isTildAux=!0:o===0&&(s("aux|")||s("mod|")?n.isAux=!0:(s("noun|")||s("pron|")||s("n|")||s("pro:"))&&(n.isNP=!0))}return n}function Qt(e,t=!1){const n=Gt(e,t);return n.isTildPartS?"POSS":n.isPlur?"PLUR":n.isPast&&!n.isIrr?"PAST":n.isPart&&n.isPres?"PRESP":n.isAux&&n.isTildPartNot?"NEG-CLITIC":n.isNP&&n.isTildAux?"AUX-CLITIC":null}function Dn(e){const t=Gt(e,!0);return t.isPast&&!t.isIrr&&/-irr\b/.test(e)}function at(e,t=!1){if(e.punct)return null;const n=e.raw;return n==="0"?0:1+(Qt(n,t)?1:0)}const Hn={POSS:"-'s",PLUR:"-s",PAST:"-ed",PRESP:"-ing","NEG-CLITIC":"~n't","AUX-CLITIC":"~aux"};function Yt(e){if(e.punct||!e.morphs.length)return[];const t=e.morphs[0].lemma||e.morphs[0].pos,n=Qt(e.raw);return n?[t,Hn[n]]:[t]}const Zt=400;function Jn(e){let t=e>>>0;return()=>{t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function jn(e){return e.length?new Set(e).size/e.length:null}function Vn(e,t=50){if(e.length<t)return null;let n=0,o=0;const s=new Map;let r=0;for(let a=0;a<e.length;a++){const l=e[a],d=s.get(l)??0;if(d===0&&r++,s.set(l,d+1),a>=t){const u=e[a-t],i=s.get(u);i===1?(r--,s.delete(u)):s.set(u,i-1)}a>=t-1&&(n+=r/t,o++)}return o?n/o:null}function en(e,t={}){const{trials:n=100,runs:o=3,seed:s=42}=t;if(e.length<50)return null;const r=Jn(s),a=[];for(let l=0;l<o;l++){const d=[];for(let u=35;u<=50;u++){let i=0;for(let h=0;h<n;h++)i+=Wn(e,u,r);d.push({n:u,ttr:i/n})}a.push(qn(d))}return a.reduce((l,d)=>l+d,0)/a.length}function Wn(e,t,n){const o=e.length,s=new Int32Array(o);for(let a=0;a<o;a++)s[a]=a;const r=new Set;for(let a=0;a<t;a++){const l=a+Math.floor(n()*(o-a)),d=s[a];s[a]=s[l],s[l]=d,r.add(e[s[a]])}return r.size/t}function Fn(e,t){return e/t*(Math.sqrt(1+2*t/e)-1)}function qn(e){let t=1,n=Zt;const o=l=>e.reduce((d,u)=>d+(Fn(l,u.n)-u.ttr)**2,0),s=(Math.sqrt(5)-1)/2;let r=n-s*(n-t),a=t+s*(n-t);for(let l=0;l<60;l++)o(r)<o(a)?(n=a,a=r,r=n-s*(n-t)):(t=r,r=a,a=t+s*(n-t));return(t+n)/2}function Ut(e,t){return e.length>=t?new Set(e.slice(0,t)).size:null}function zn(e,t=50){const n=en(e);return{tokens:e.length,types:new Set(e).size,ttr:jn(e),mattr:Vn(e,t),ndw50:Ut(e,50),ndw100:Ut(e,100),vocd:n,vocdAtCeiling:n!==null&&n>=Zt*.995}}const tn=["present progressive -ing","preposition 'in'","preposition 'on'","regular plural -s","irregular past","possessive ’s","uncontractible copula","articles (a, an, the)","regular past -ed","regular 3rd person -s","irregular 3rd person","uncontractible auxiliary","contractible copula","contractible auxiliary"];function _n(){const e={};for(const t of tn)e[t]=0;return e}function Ae(e,t,n){const o=(e??"").toLowerCase().replace(/[’]/g,"'"),s=(t??"").toLowerCase();if(!o||!s||o===s)return!1;const r=new Set([s]);/e$/.test(s)&&r.add(s.slice(0,-1)),s.length>2&&r.add(s+s[s.length-1]),/y$/.test(s)&&(r.add(s.slice(0,-1)+"ie"),r.add(s.slice(0,-1)+"i"));for(const a of r)for(const l of n)if(o===a+l)return!0;return!1}function Xn(e,t="mor",n){const o=_n(),s=t==="ud";return e.forEach(({mor:r,surfaces:a},l)=>{const d=r.filter(i=>!i.punct),u=i=>{const h=d[i];return h?h.morphs.some(c=>{const f=c.fusions.map(C=>C.toUpperCase()),m=c.suffixes.map(C=>C.toUpperCase());return s?f.includes("PART")&&f.includes("PRES"):m.includes("PRESP")||m.includes("PROG")}):!1};d.forEach((i,h)=>{const c=C=>{o[C]++,n==null||n(l,h,C)},f=i.morphs.length>1,m=a[h]??"";i.morphs.forEach((C,b)=>{const v=C.pos.toLowerCase(),w=v.split(":")[0],g=C.suffixes.map(M=>M.toUpperCase()),T=C.fusions.map(M=>M.toUpperCase()),S=M=>g.includes(M)||T.includes(M),I=f&&b>0,P=(C.lemma??"").toLowerCase(),N=s?w==="noun"||w==="propn":w==="n",k=s?w==="verb"||w==="aux"||w==="part":w==="v"||w==="part",L=s&&w==="adp"||w==="prep";if((s?S("PART")&&S("PRES"):g.includes("PRESP")||g.includes("PROG"))&&c("present progressive -ing"),L&&P==="in"&&c("preposition 'in'"),L&&P==="on"&&c("preposition 'on'"),N&&(s?S("PLUR"):g.includes("PL"))&&(!s||Ae(m,P,["s","es"]))&&c("regular plural -s"),k&&(s?S("PAST"):g.includes("PAST")||T.includes("PAST"))){const M=s?!S("IRR")&&Ae(m,P,["ed","d"]):g.includes("PAST");c(M?"regular past -ed":"irregular past")}if((S("POSS")||w==="poss"||s&&N&&S("GEN")||I&&/^part\|s$/.test(`${v}|${P}`))&&c("possessive ’s"),((s?w==="det"&&S("ART"):w==="det"&&v.includes("art"))||w==="det"&&["a","an","the"].includes(P))&&c("articles (a, an, the)"),k&&P!=="be"&&(s?S("S3")&&S("PRES"):g.includes("3S")||T.includes("3S"))&&((s?Kn.has(P)&&!Ae(m,P,["s","es"]):T.includes("3S")&&!g.includes("3S"))?c("irregular 3rd person"):(!s||Ae(m,P,["s","es"]))&&c("regular 3rd person -s")),(P==="be"||!s&&w==="cop")&&(s?w==="aux":w==="cop"||w==="aux")){const M=s?u(h+1):w==="aux";c(M?I?"contractible auxiliary":"uncontractible auxiliary":I?"contractible copula":"uncontractible copula")}})})}),o}const Kn=new Set(["do","have","say"]);new Set("thing something anything nothing everything morning evening during ring king sing spring string wing swing bring ceiling darling pudding".split(/\s+/));const kt=new Set([..."pbtdkgqʔmnŋɲɴfvθðszʃʒçxɣχʁhɦβɸɾrɹɻʀlʎɫjwʍɥtʃdʒʈɖɟcɕʑ"]),Gn=/[͜͡]/g;function Qn(e){const t=[],n=[];for(const o of e.split(/\s+/)){const s=o.replace(Gn,"").replace(/[ˈˌː.ˑ0-9]/g,"");if(!s||/^[.!?]$/.test(s))continue;let r=0;for(;r<s.length&&kt.has(s[r]);)r++;r>=2&&t.push(s.slice(0,r));let a=s.length;for(;a>0&&kt.has(s[a-1]);)a--;s.length-a>=2&&a>r&&n.push(s.slice(a))}return{initial:t,final:n}}function Yn(e,t){const n=new Map,o=new Map,s=(r,a)=>r.set(a,(r.get(a)??0)+1);if(t&&t.length){let r=0;for(const a of t){const{initial:l,final:d}=Qn(a);r+=a.split(/\s+/).filter(u=>u&&!/^[.!?]+$/.test(u)).length,l.forEach(u=>s(n,u)),d.forEach(u=>s(o,u))}return{initial:n,final:o,provenance:"pho",wordsExamined:r}}return{initial:n,final:o,provenance:"none",wordsExamined:0}}const _=(e,t=6)=>e===null?null:Math.round(e*10**t)/10**t;function re(e){return e.length?e.reduce((t,n)=>t+n,0)/e.length:null}function tt(e,t){const n=(e.length-1)*t,o=Math.floor(n),s=Math.ceil(n);return o===s?e[o]:e[o]+(e[s]-e[o])*(n-o)}function Lt(e){if(!e.length)return null;const t=[...e].sort((s,r)=>s-r),n=tt(t,.25),o=tt(t,.75);return{median:tt(t,.5),q1:n,q3:o,iqr:o-n}}function Be(e){return e.length?[Math.min(...e),Math.max(...e)]:null}function ye(e){if(!e.length)return null;const t=e.reduce((n,o)=>n+o,0)/e.length;return Math.sqrt(e.reduce((n,o)=>n+(o-t)**2,0)/e.length)}function Rt(e,t){return[...e].sort((n,o)=>o-n).slice(0,t)}const Mt=e=>[...e.replace(/[^\p{L}\p{N}’']/gu,"")].length;function De(e){return[...e.entries()].sort((t,n)=>n[1]-t[1]||t[0].localeCompare(n[0]))}function At(e){return e.startsWith("-")?e:e.toLowerCase()}function Zn(e){const t=(e.languages[0]??"").toLowerCase();return t===""||t.startsWith("en")}function es(e,t={}){const n={includePartiallyUnintelligible:t.includePartiallyUnintelligible??!1,mattrWindow:t.mattrWindow??50},o=[...new Set(e.utterances.map(i=>i.speaker))],s=Zn(e),r=[];for(const i of e.utterances){const h=Et(i.tokens).length,c=r[r.length-1];c&&c.speaker===i.speaker?(c.utts++,c.words+=h):r.push({speaker:i.speaker,utts:1,words:h})}const a=o.map(i=>{var It;const h=e.utterances.filter(x=>x.speaker===i),c=[],f=[],m=[];let C=0;const b=[];let v=0,w=0,g=0,T=0,S=null;const I=new Map,P=new Map,N=new Map,k=new Map,L=new Map,F=new Map;let M=null;const y=e.morDialect==="mor"||e.morDialect==="ud";let U=0;const W=[],Q=[];for(const x of h){for(const D of x.tokens)D.kind==="filler"&&v++;const K=Wt(x.tokens),te=K.filter(D=>!D.retraced).map(D=>D.word),yn=Ft(x.tokens),Pt=te.map(Nn),Ce=te.filter((D,j)=>Pt[j]),$n=x.postcodes.some(D=>D.trim().toLowerCase()==="mlue"),On=Ce.length>0&&!$n&&(n.includePartiallyUnintelligible||!yn);for(const D of te){const j=D.toLowerCase();P.set(j,(P.get(j)??0)+1),b.push(j);const H=Mt(j);H>0&&(F.set(H,(F.get(H)??0)+1),(!M||H>M.letters)&&(M={word:j,letters:H}))}let pe=null,Te=null;const Re=((It=x.mor)==null?void 0:It.filter(D=>!D.punct))??null;if(Re&&Re.length){T++;const D=zt(Re,K)??(s?null:Re);if(D){if(g++,y){const j=(H,A)=>{var G;return Pt[A]!==!1||/^(uh|um)$/i.test(te[A]??"")&&(((G=H.morphs[0])==null?void 0:G.pos)??"").toLowerCase()!=="fil"};Te=D.reduce((H,A,G)=>j(A,G)?H+(at(A,!0)??0):H,0),pe=D.reduce((H,A,G)=>j(A,G)?(Dn(A.raw)&&C++,H+(at(A)??0)):H,0)}W.push({mor:D,surfaces:te}),Q.push(x.ord);for(const j of D){for(const A of j.morphs)A.lemma&&N.set(A.lemma,(N.get(A.lemma)??0)+1);const H=j.morphs[0];if(H){const A=Kt(H.pos,e.morDialect);A&&L.set(A,(L.get(A)??0)+1)}if(y)for(const A of Yt(j))k.set(At(A),(k.get(At(A))??0)+1)}}else te.length&&U++}if(On){x.continuesPrev&&c.length>0?(c[c.length-1]+=Ce.length,pe!==null&&f.length>0&&(f[f.length-1]+=pe),Te!==null&&m.length>0&&(m[m.length-1]+=Te)):(c.push(Ce.length),pe!==null&&f.push(pe),Te!==null&&m.push(Te));const j=c[c.length-1];(!S||j>S.words)&&(S={text:Ce.join(" "),words:j});for(const H of x.postcodes){const A=H.trim().toLowerCase();if(!A)continue;const G=I.get(A)??{utterances:0,words:0,morphemes:0};G.utterances++,G.words+=Ce.length,G.morphemes+=pe??0,I.set(A,G)}}else w++}const ve=T>0&&g>=Math.max(1,Math.floor(T*.8)),et=!ve||!y?"none":e.morDialect==="ud"?"ud-mor":"mor";let Y=null;const ue=[];let ee="none";ve&&s&&W.length&&(Y=Xn(W,e.morDialect,(x,K,te)=>ue.push({ord:Q[x],word:K,label:te})),ee="mor");const z=r.filter(x=>x.speaker===i),Ue=h.map(x=>x.tiers.pho).filter(x=>!!x),ke=Yn(b,Ue.length?Ue:null),he=f.length>0,vn=c.length?Math.max(...c):0,Cn=c.filter(x=>x===vn).length,Le=M,Tn=Le?[...P.keys()].filter(x=>Mt(x)===Le.letters).length:0;return{speaker:i,participant:e.participants.find(x=>x.code===i),totals:{utterances:h.length,analyzedUtterances:c.length,excluded:w,tokens:b.length,types:new Set(b).size,turns:z.length,fillers:v},postcodes:[...I.entries()].map(([x,K])=>({code:x,...K})).sort((x,K)=>K.utterances-x.utterances||x.code.localeCompare(K.code)),morphemeProvenance:et,morphemeFallbacks:U,mlu:{words:_(re(c)),morphemes:he?_(re(f)):null,mlu5Words:_(re(Rt(c,5))),mlu5Morphemes:he?_(re(Rt(f,5))):null,maxWords:c.length?Math.max(...c):0,maxMorphemes:he?Math.max(...f):null,morphemeUtterances:f.length,mlu5Basis:Math.min(5,c.length),morphemesAsClanShips:m.length?_(re(m)):null,irrCaseTokens:C,sdWords:_(ye(c)),sdMorphemes:he?_(ye(f)):null,rangeWords:Be(c),rangeMorphemes:he?Be(f):null,quartilesWords:Lt(c),quartilesMorphemes:he?Lt(f):null,sdMorphemesAsClanShips:m.length?_(ye(m)):null},mlt:{utterancesPerTurn:_(re(z.map(x=>x.utts))),wordsPerTurn:_(re(z.map(x=>x.words))),sdUtterancesPerTurn:_(ye(z.map(x=>x.utts))),sdWordsPerTurn:_(ye(z.map(x=>x.words))),rangeUtterancesPerTurn:Be(z.map(x=>x.utts)),rangeWordsPerTurn:Be(z.map(x=>x.words))},utteranceLengthsWords:c,utteranceLengthsMorphemes:f,wordFreq:De(P),lemmaFreq:N.size?De(N):null,morphemeFreq:k.size?De(k):null,diversity:zn(b,n.mattrWindow),lexClasses:L.size?De(L):null,browns:Y,brownsHits:ue,brownsProvenance:ee,clusters:ke,wordLengthDist:[...F.entries()].sort((x,K)=>x[0]-K[0]),turnLengthUtts:z.map(x=>x.utts),turnLengthWords:z.map(x=>x.words),longestWord:Le?{...Le,tied:Tn}:null,longestUtterance:S?{...S,tied:Cn}:null}}),l=[...new Set(e.utterances.flatMap(i=>Object.keys(i.tiers)))],d=[];let u=0;for(const i of e.utterances){const h=Object.keys(i.tiers);if(!h.length)continue;const c=Et(i.tokens).length,f={};for(const b of h)b==="mor"?f[b]=(i.mor??[]).filter(v=>!v.punct).length:b==="gra"?f[b]=i.tiers[b].split(/\s+/).filter(v=>v&&!/punct/i.test(v)).length:f[b]=i.tiers[b].split(/\s+/).filter(v=>v&&!/^[.!?]+$/.test(v)).length;const C=["mor","gra"].filter(b=>b in f).some(b=>f[b]!==c);C&&u++,d.push({lineNo:i.lineNo,speaker:i.speaker,main:c,tiers:f,mismatch:C})}return{speakers:a,tierCompare:{rows:d,tiersPresent:l,mismatches:u},options:n}}function ts(e){const t=(e.languages[0]??"").toLowerCase();return t===""||t.startsWith("en")}function ns(e,t={}){const n=t.includePartiallyUnintelligible??!1,o=ts(e),s=[];return e.utterances.forEach((r,a)=>{var v;const l=[],d=[];r.tokens.forEach(w=>{if(w.kind==="word"){if(w.retraced){l.push({display:w.raw,surface:w.word??"",status:"retraced",morphemes:null,segments:[],lexClass:null});return}const I=(w.replacement??w.word??"").trim().split(/\s+/).map(P=>P.replace(/[()]/g,"")).filter(Boolean);l.push({display:w.raw,surface:I.join(" "),status:"counted",morphemes:null,segments:[],lexClass:null});for(const P of I)d.push({text:P,tokenIdx:l.length-1});return}const T={filler:"filler",event:"event",fragment:"fragment",unintelligible:"unintelligible",omitted:"omitted",pause:"pause",code:"code"}[w.kind];T&&l.push({display:w.raw,surface:w.word??"",status:T,morphemes:null,segments:[],lexClass:null})});const u=((v=r.mor)==null?void 0:v.filter(w=>!w.punct))??null,i=r.tokens.flatMap(w=>w.kind!=="word"?[]:(w.replacement??w.word??"").trim().split(/\s+/).map(T=>T.replace(/[()]/g,"")).filter(Boolean).map(T=>({word:T,retraced:!!w.retraced}))),h=u&&u.length?zt(u,i)??(o?null:u):null;let c="none",f=null;const m=e.morDialect==="mor"||e.morDialect==="ud";h&&(h.forEach((w,g)=>{const T=d[g];if(!T)return;const S=l[T.tokenIdx];S.morRaw=S.morRaw?S.morRaw+" "+w.raw:w.raw;const I=w.morphs.length?Kt(w.morphs[0].pos,e.morDialect):null;S.lexClass=S.lexClass??I}),m&&(c=e.morDialect==="ud"?"ud-mor":"mor",f=0,h.forEach((w,g)=>{const T=at(w)??0;f+=T;const S=d[g];if(S){const I=l[S.tokenIdx];I.morphemes=(I.morphemes??0)+T,I.segments=[...I.segments,...Yt(w)]}})));const C=Ft(r.tokens),b=d.length>0&&(n||!C);s.push({index:a,lineNo:r.lineNo,ord:r.ord,speaker:r.speaker,terminator:r.terminator,tokens:l,wordCount:d.length,morphemeCount:f,morphemeProvenance:c,includedInMlu:b,mluExclusionReason:b?null:C?"unintelligible":"no words"})}),s}const ss=[{lo:32,hi:36,label:"2;8–3;0",n:9,mlu:{mean:3.29,lo:2.89,hi:4.09},mluw:{mean:3.03,lo:2.67,hi:3.75}},{lo:36,hi:42,label:"3;0–3;5",n:23,mlu:{mean:3.54,lo:2.88,hi:4.5},mluw:{mean:3.23,lo:2.64,hi:4.16}},{lo:45,hi:48,label:"3;9–4;0",n:14,mlu:{mean:3.74,lo:2.64,hi:4.57},mluw:{mean:3.39,lo:2.44,hi:4.17}}],me=tn,os=e=>{const t=(e??"").match(/(\d+);(\d+)?/);return t?+t[1]*12+ +(t[2]??0):null},rs=new Set(["finded","felled","goed","falled","eated","runned","comed","maked","taked","sitted","drinked","catched","buyed","bringed","thinked","teached","breaked","throwed","knowed","growed","drawed","blowed","holded","hided","singed","swimmed","getted"]);function nn(e,t){return pt(e,t)}function as(e){var n,o;const t=e.participants.find(s=>/target_child/i.test(s.role??s.name??""));return(t==null?void 0:t.code)??((n=e.participants.find(s=>s.code==="CHI"))==null?void 0:n.code)??((o=e.participants[0])==null?void 0:o.code)??"CHI"}function mt(e,t,n,o){const s=ns(e),r=new Map;let a=0;s.forEach((y,U)=>{y.speaker===t&&y.includedInMlu&&r.set(U,++a)});const l=Math.max(1,n|0||1),d=Math.min(a,o===1/0?a:Math.max(l,o|0)),u=new Set;let i=-1,h=-1;for(const[y,U]of r)U>=l&&U<=d&&(i<0&&(i=y),h=y);s.forEach((y,U)=>{y.speaker===t&&i>=0&&U>=i&&U<=h&&u.add(U)});const c={...e,utterances:e.utterances.filter((y,U)=>y.speaker!==t||u.has(U))},f=es(c).speakers.find(y=>y.speaker===t)??null,m=new Map;for(const y of(f==null?void 0:f.brownsHits)??[]){const U=`${y.ord}:${y.word}`;m.set(U,[...m.get(U)??[],y.label])}const C=new Map;for(const y of e.gems)C.set(y.at,[...C.get(y.at)??[],`@${y.kind}${y.label?": "+y.label:""}`]);let b=0,v=0;const w=[];s.forEach((y,U)=>{for(const ee of C.get(U)??[])w.push({ord:0,speaker:"",ci:0,terminator:"",tokens:[],words:0,morphemes:null,inWindow:!1,why:null,gem:ee});const W=y.speaker===t,Q=u.has(U);let ve=0;const et=y.tokens.map(ee=>{const z=[];if(ee.status==="counted"){const Ue=ee.surface.split(/\s+/).filter(Boolean).length||1;for(let ke=0;ke<Ue;ke++,ve++)z.push(...m.get(`${y.ord}:${ve}`)??[])}return{...ee,browns:z}});let Y=null;W&&(Q?y.mluExclusionReason==="unintelligible"?Y="Has xxx, yyy or www: left out of MLU":y.mluExclusionReason==="no words"&&(Y="No words to count"):Y=`Outside the sample window (counted utterances ${l}–${d})`,y.wordCount>0&&y.mluExclusionReason!=="unintelligible"&&(y.morphemeCount===null?b++:v++),!Y&&y.morphemeCount===null&&e.morDialect!=="unknown"&&(Y="%mor missing or does not line up: left out of morpheme counts"));const ue=e.utterances[U];w.push({ord:y.ord,speaker:y.speaker,ci:r.get(U)??0,terminator:y.terminator,tokens:et,words:y.wordCount,morphemes:y.morphemeCount,inWindow:Q,why:Y,mor:ue==null?void 0:ue.tiers.mor})});const g=e.participants.find(y=>y.code===t),T=os(g==null?void 0:g.age),I=/target_child/i.test((g==null?void 0:g.role)??(g==null?void 0:g.name)??"")&&T!=null?ss.find(y=>T>=y.lo&&T<y.hi)??null:null,P=w.filter(y=>y.inWindow&&!y.why).flatMap(y=>y.tokens).filter(y=>y.status==="counted"&&rs.has(y.surface.toLowerCase())).map(y=>y.surface),N=w.filter(y=>y.inWindow).flatMap(y=>y.tokens).filter(y=>y.status==="counted"),k=N.filter(y=>y.morRaw).flatMap(y=>y.morRaw.split(/\s+/).flatMap(U=>U.split("~")).map(U=>(U.includes("|")?U.split("|")[1]:U).split(/[&\-]/)[0].toLowerCase()).filter(Boolean)),L=k.length>0&&b===0,F=L?k:f?f.wordFreq.flatMap(([y,U])=>Array(U).fill(y)):[],M={basis:L?"lemmas":"words",lemmaTokens:k.length,lemmaTypes:new Set(k).size,vocd:F.length>=50?en(L?k:is(N)):null,n:F.length};return{t:e,speaker:t,rows:w,total:a,vocab:M,inWindow:Math.max(0,d-l+1),from:l,to:d,r:f,band:I,ageMonths:T,needMor:b,withMor:v,overReg:P,left:s.filter(y=>y.speaker===t&&!y.includedInMlu).length}}const nt=(e,t)=>e>t.hi?"above the range":e<t.lo?"below the range":(e-t.lo)/(t.hi-t.lo)>.75?"near the top of the range":"within the range";function is(e){return e.flatMap(t=>t.surface.toLowerCase().split(/\s+/).filter(Boolean))}function ls(e){const t=[];return e.forEach((n,o)=>{if(n.startsWith("	")&&t.length){const s=t[t.length-1];s.text+=" "+n.trim(),s.to=o}else t.push({text:n,from:o,to:o})}),t}function cs(e){const t=e.split(`
`).map(a=>a.replace(/\r$/,"")),n=ls(t),o=pt(e,"x"),s=[];let r=0;for(let a=0;a<n.length;a++){const l=n[a].text.match(/^\*([^:]+):\s*(.*)$/);if(!l)continue;const d=o.utterances[r++];let u=n[a].to;for(let v=a+1;v<n.length&&/^%/.test(n[v].text);v++)u=n[v].to;const i=[],h=[],c=l[2];let f=0;for(const v of(d==null?void 0:d.tokens)??[]){const w=c.indexOf(v.raw,f);if(w>=0&&(f=w+v.raw.length),v.kind!=="word"||v.retraced)continue;const g=(v.replacement??v.word??"").trim().split(/\s+/).map(T=>T.replace(/[()<>]/g,"")).filter(Boolean);for(const T of g)i.push(v.special&&!v.replacement?`${T}@${v.special}`:T),h.push(w>=0?w:f)}const m=[];let C=0;for(let v=0;v<c.length;v++){const w=c[v];w==="["?C++:w==="]"?C=Math.max(0,C-1):!C&&(w===","||w==="„")&&c[v-1]!=="+"&&m.push([h.filter(g=>g<v).length,w])}const b=[];i.forEach((v,w)=>{for(;m.length&&m[0][0]<=w;)b.push(m.shift()[1]);b.push(v)}),b.push(...m.map(v=>v[1])),s.push({words:b,terminator:(d==null?void 0:d.terminator)??".",from:n[a].from,to:u})}return s}function ds(e,t,n){const o=e.split(`
`).map(a=>a.replace(/\r$/,"")),s=[];let r=0;for(t.forEach((a,l)=>{for(;r<a.from;)s.push(o[r++]);let d=a.from;for(s.push(o[d++]);d<=a.to&&o[d].startsWith("	");)s.push(o[d++]);const u=[];for(;d<=a.to;){const h=d;for(d++;d<=a.to&&o[d].startsWith("	");)d++;/^%(mor|gra):/.test(o[h])||u.push(...o.slice(h,d))}const i=n[l];i!=null&&i.items.length&&(s.push(`%mor:	${i.items.join(" ")} ${a.terminator}`.trimEnd()),i.gra&&s.push(`%gra:	${i.gra.join(" ")}`)),s.push(...u),r=a.to+1});r<o.length;)s.push(o[r++]);return s.join(`
`)}let ae=null,qe=0;const ie=new Map;function ft(){return ae||(ae=new Worker(new URL("mor/mor-worker.js",document.baseURI)),ae.onmessage=e=>{const t=e.data,n=ie.get(t.id);n&&(ie.delete(t.id),t.ok?n.ok({cha:t.cha,cex:t.cex,ms:t.ms??0}):n.fail(new Error(t.error||"MOR failed")))},ae.onerror=e=>{for(const t of ie.values())t.fail(new Error(e.message||"The tagger could not start"));ie.clear(),ae=null},ae)}function us(e){return new Promise((t,n)=>{const o=++qe;ie.set(o,{ok:t,fail:n}),ft().postMessage({id:o,cha:e})})}function hs(e,t){return new Promise((n,o)=>{const s=++qe;ie.set(s,{ok:r=>n(r.cex),fail:o}),ft().postMessage({id:s,op:"ipsyn",cha:e,spk:t})})}function sn(e){return new Promise((t,n)=>{const o=++qe;ie.set(o,{ok:t,fail:n}),ft().postMessage({id:o,cha:e,only:"gra"})})}let st=null;async function ps(e,t,n=!1){const o=performance.now(),s=cs(e);st??(st=new Worker(new URL(""+new URL("worker-BAj5DC_7.js",import.meta.url).href,import.meta.url),{type:"module"}));const r=st,a=++qe,l=await new Promise((d,u)=>{const i=h=>{const c=h.data;if(c.id===a){if(c.type==="progress"){t(c.msg);return}r.removeEventListener("message",i),c.type==="done"?d(c.res):u(new Error(c.error||"The tagger failed"))}};r.addEventListener("message",i),r.onerror=h=>{r.removeEventListener("message",i),st=null,u(new Error(h.message||"The tagger could not start"))},r.postMessage({id:a,base:document.baseURI,utts:s.map(h=>h.words),full:n})});return{cha:ds(e,s,l),ms:performance.now()-o}}const ms=e=>e.trim().split(/\s+/).flatMap(t=>t.split("~"));function fs(e,t){if(!e||!t)return null;const n=ms(e),o=t.trim().split(/\s+/);return n.length!==o.length?null:o.map((s,r)=>{const[a,l,d]=s.split("|"),u=n[r],i=u.indexOf("|"),h=i>0?u.slice(0,i):"",c=(i>0?u.slice(i+1):u).split(/[-&]/)[0];return{i:+a||r+1,head:+l||0,rel:(d??"").toUpperCase(),pos:h,mor:u,lemma:c}})}const it={main:"main clause",comp:"complement clause",adv:"adverbial clause",rel:"relative or modifying clause",coord:"coordinated clause"},on=e=>e.split(":")[0],gs=new Set(["v","cop","mod","aux","part"]),ws={COMP:"comp",COBJ:"comp",CSUBJ:"comp",XSUBJ:"comp",CPOBJ:"comp",CPRED:"comp",XPRED:"comp",CJCT:"adv",XJCT:"adv",CMOD:"rel",XMOD:"rel",COORD:"coord"},bs={CCOMP:"comp",XCOMP:"comp",CSUBJ:"comp","CSUBJ-PASS":"comp",ADVCL:"adv",ACL:"rel","ACL-RELCL":"rel",CONJ:"coord",PARATAXIS:"coord"};function vs(e,t){const n=(r,a)=>e.some(l=>l.head===r&&l.rel===a),o=r=>t==="mor"?gs.has(on(r.pos)):r.pos==="verb"||r.pos==="aux"||n(r.i,"COP"),s=[];for(const r of e){if(!o(r)||t==="ud"&&r.pos==="aux"&&(r.rel==="AUX"||r.rel==="COP"||r.rel==="AUX-PASS"))continue;const a=r.rel==="ROOT"?"main":(t==="mor"?ws:bs)[r.rel];a&&s.push({i:r.i,kind:a})}return s}const lt={none:"no object",obj:"one object",obj2:"two objects",clause:"clause as complement"},ct={none:"V",obj:"V+O",obj2:"V+O+O",clause:"V+clause"};function Cs(e,t){const n=d=>e.filter(u=>u.head===d).map(u=>u.rel),o=d=>t==="mor"?["v","part"].includes(on(d.pos)):d.pos==="verb",s=t==="mor"?["SUBJ","CSUBJ","XSUBJ"]:["NSUBJ","NSUBJ-PASS","CSUBJ","CSUBJ-PASS","EXPL"],r="OBJ",a=t==="mor"?"OBJ2":"IOBJ",l=t==="mor"?["COMP","COBJ"]:["CCOMP","XCOMP"];return e.filter(o).map(d=>{const u=n(d.i),i=u.includes(a)?"obj2":u.includes(r)?"obj":u.some(h=>l.includes(h))?"clause":"none";return{i:d.i,lemma:d.lemma,frame:i,subj:u.some(h=>s.includes(h))}})}function Ts(e,t){const n=e.trim().split(/\s+/),o=[];let s=0;for(const a of n)o.push(s+1),s+=a.split("~").length;let r=0;return t.map(a=>{if(!a.morRaw)return[];const l=[];for(const d of a.morRaw.split(" ")){let u=r;for(;u<n.length&&n[u]!==d;)u++;if(u!==n.length){for(let i=0;i<d.split("~").length;i++)l.push(o[u]+i);r=u+1}}return l})}function ys(e){const t=[],n={};let o=null,s=0,r=null;for(const a of e.split(`
`)){let l;(l=a.match(/^Rule:\s*(\S+)\s*-\s*(.*)$/))?(o={code:l[1],name:l[2].trim(),score:0,points:[],from:[]},t.push(o)):(l=a.match(/^\s+File ".*": line (\d+)\./))?s=+l[1]:o&&(l=a.match(/^\s+Point\d+:\s*(.*)$/))?o.points.push({line:s,text:l[1].trim()}):o&&(l=a.match(/^\s+ADD: score: \d+ from (.*)$/))?o.from.push(...l[1].trim().split(/\s+/)):o&&(l=a.match(/^\s+Score:\s*(\d+)/))?o.score=+l[1]:(l=a.match(/^([NVQS]) = (\d+)/))?n[l[1]]=+l[2]:(l=a.match(/^Total = (\d+)/))&&(r=+l[1])}return{rules:t,sub:n,total:r}}const dt=[["N","Noun phrases"],["V","Verb phrases"],["Q","Questions and negation"],["S","Sentence structure"]],ot=e=>e.replace(/[&<>]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[t]);function $s(e,t){const n=(t.code||"CHI").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3)||"CHI",o=t.other.split("|")[1]||"Investigator",s=(t.otherCode||"OTH").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3)||"OTH",r=o==="Investigator"?"Clinician":o,a=new RegExp("^(child|"+n.toLowerCase()+")$","i"),l=new RegExp("^("+r.toLowerCase()+"|"+o.toLowerCase()+"|"+s.toLowerCase()+")$","i"),d=[],u=[];e.split(`
`).forEach(v=>{const w=v.trim();if(!w)return;const g=u.length+1,T=w.match(/^([^:]{1,20}):\s*(.*)$/);let S=null,I=w;if(T){I=T[2];const N=T[1].trim();a.test(N)?S=n:l.test(N)&&(S=s),S||d.push({msg:`Line ${g}: “${N}” is not one of the speakers. In CHAT every line starts with a speaker code declared in the headers, so CLAN would reject this line. Write Child or ${r} (or the codes ${n} and ${s}).`})}else d.push({msg:`Line ${g} does not say who is speaking. Start it with “Child:” or “${o==="Investigator"?"Clinician":o}:”.`});I=I.replace(/\s*([.?!])$/," $1").replace(/\s*\+\.\.\.$/," +...");const P=/ [.?!]$| \+\.\.\.$/.test(I);P||d.push({msg:`Line ${g} has no end mark. Every CHAT utterance ends with a terminator: . for a statement, ? for a question, ! for an exclamation, or +... if it trailed off.`}),/(^|\s)xx(\s|[.?!]|$)/.test(I)&&d.push({msg:`Line ${g}: “xx” is not a CHAT code. An unclear word is written xxx (three x’s); CLAN then leaves that utterance out of MLU.`}),u.push({who:S||"???",txt:I,bad:!S||!P})});const h=t.age.trim();h&&!/^\d+;\d{1,2}(\.\d{1,2})?$/.test(h)&&d.push({msg:`Age “${h}” should be years;months, for example 3;02.`});const c=h?h.includes(".")?h:h+".":"",f=["@UTF8","@Begin","@Languages:	eng",`@Participants:	${n} Target_Child, ${s} ${o}`,`@ID:	eng|sample|${n}|${c}|${t.sex}|||Target_Child|||`,`@ID:	eng|sample|${s}|||||${o}|||`,...t.activity?[`@Situation:	${t.activity}`]:[]],m=u.map(v=>`*${v.who}:	${v.txt}`),C=[...f,...m,"@End",""].join(`
`);let b=f.map(v=>`<span class="h">${ot(v)}</span>`).join(`
`)+`
`;return b+=u.map(v=>{const w=`<span class="sp">*${ot(v.who)}:</span>	${ot(v.txt)}`;return v.bad?`<mark>${w}</mark>`:w}).join(`
`),b+=`
<span class="h">@End</span>`,{cha:C,html:b,problems:d,childLines:u.filter(v=>v.who===n).length}}const Oe=e=>e.replace(/\r\n?/g,`
`),ne=(e,t)=>n=>Oe(n).split(`
`).map((o,s)=>s===e?t(o):o).join(`
`),Os=/(\s|^)([.?!]|\+\.\.\.|\+\.\.\?|\+!\?|\+\/\.|\+\/\?|\+\/\/\.|\+\/\/\?|\+"\/\.|\+"\.|\+\.)(\s*(\[\+ [^\]]*\]\s*)*)(\u0015[^\u0015]*\u0015)?\s*$/;function gt(e){var u;const t=[],n=Oe(e).split(`
`),o=i=>n.some(h=>h.startsWith(i));o("@UTF8")||t.push({sev:"e",title:"The file does not start with @UTF8.",help:"CLAN expects @UTF8 as the very first line.",fix:{label:"Add @UTF8",apply:i=>`@UTF8
`+Oe(i)}}),o("@Begin")||t.push({sev:"e",title:"@Begin is missing.",help:"Put @Begin right after @UTF8.",fix:{label:"Add @Begin",apply:i=>{var f;const h=Oe(i).split(`
`),c=(f=h[0])!=null&&f.startsWith("@UTF8")?1:0;return h.splice(c,0,"@Begin"),h.join(`
`)}}}),o("@End")||t.push({sev:"e",title:"@End is missing.",help:"The last line of a CHAT file must be @End.",fix:{label:"Add @End",apply:i=>Oe(i).replace(/\n*$/,`
@End
`)}});const s=n.find(i=>i.startsWith("@Participants:")),r=new Map;if(!s)t.push({sev:"e",title:"@Participants is missing.",help:"List every speaker once, e.g. “@Participants:	CHI Target_Child, INV Investigator”."});else for(const i of s.slice(14).split(",")){const[h,...c]=i.trim().split(/\s+/);h&&r.set(h,c[c.length-1]??"")}const a=new Map;n.forEach((i,h)=>{if(i.startsWith("@ID:")){const c=i.slice(4).trim().split("|");a.set(c[2],{n:h,fields:c})}});for(const[i,h]of r){const c=a.get(i);c?/Target_Child/i.test(h)&&!c.fields[3]?t.push({sev:"a",title:`Line ${c.n+1}: the child's age is missing.`,help:"Age comparisons need the age in the @ID line, written years;months. (e.g. 3;02.).",line:n[c.n]}):c.fields[3]&&!/^\d+;\d{0,2}(\.\d{0,2})?$/.test(c.fields[3])&&t.push({sev:"e",title:`Line ${c.n+1}: the age “${c.fields[3]}” is not in CHAT form.`,help:"Write it as years;months.days, for example 3;02.15 or 3;02.",line:n[c.n]}):t.push({sev:"e",title:`${i} has no @ID line.`,help:"Every participant needs an @ID line; CLAN programs such as KIDEVAL read the role and age from it.",line:s})}const l=(u=[...r].find(([,i])=>/Target_Child/i.test(i)))==null?void 0:u[0];let d=!1;return n.forEach((i,h)=>{const c=h+1;if(!i.trim()||i.startsWith("	")||i.startsWith(" ")||i.startsWith("@"))return;if(i.startsWith("%")){d||t.push({sev:"e",title:`Line ${c}: a dependent tier comes before any utterance.`,help:"Lines starting with % belong under the utterance (*) line they describe.",line:i}),/^%[a-z]+:\t/.test(i)||t.push({sev:"e",title:`Line ${c}: the tier name must be followed by a colon and a tab.`,help:"Write it like “%mor:” then a tab.",line:i,fix:/^%[a-z]+:\s+/.test(i)?{label:"Use a tab",apply:ne(h,g=>g.replace(/^(%[a-z]+:)\s+/,"$1	"))}:void 0});return}if(!i.startsWith("*")){t.push({sev:"e",title:`Line ${c} does not start with *, % or @.`,help:"Every line is a header (@), an utterance (*SPK:) or a dependent tier (%). A line that continues the one above must start with a tab.",line:i,fix:{label:"Join to line above",apply:ne(h,g=>"	"+g.trim())}});return}d=!0;const f=i.match(/^\*([^:\s]+):(\s*)(.*)$/);if(!f){t.push({sev:"e",title:`Line ${c}: the speaker code needs a colon.`,help:"Write the speaker as *CHI: followed by a tab.",line:i});return}const[,m,C,b]=f;C!=="	"&&t.push({sev:"e",title:`Line ${c}: put a tab after “*${m}:”.`,help:"CHAT separates the speaker from the words with exactly one tab.",line:i,fix:{label:"Use a tab",apply:ne(h,g=>g.replace(/^(\*[^:\s]+:)\s*/,"$1	"))}}),r.size&&!r.has(m)&&t.push({sev:"e",title:`Line ${c}: “${m}” is not a speaker in this file.`,help:`Speakers are listed in @Participants: ${[...r.keys()].join(", ")}.`,line:i,fix:l?{label:`Change to ${l}`,apply:ne(h,g=>g.replace(/^\*[^:\s]+:/,`*${l}:`))}:void 0});let v=b;for(let g=h+1;g<n.length&&/^[\t ]/.test(n[g]);g++)v+=" "+n[g].trim();const w=v.replace(/\[[^\]]*\]/g," ");if(!Os.test(v)){const g=/[A-Za-z']([.?!])$/.test(v.trim());t.push({sev:"e",title:`Line ${c} has no end mark.`,help:g?"The end mark needs a space before it: “dog .” not “dog.”":"Every utterance must end with . ? or ! (or a code such as +...).",line:i,fix:g?{label:"Add the space",apply:ne(h,T=>T.replace(/([^\s])([.?!])\s*$/,"$1 $2"))}:{label:"Add “ .”",apply:ne(h,T=>T.replace(/\s*$/," ."))}})}(w.match(/</g)??[]).length!==(w.match(/>/g)??[]).length&&t.push({sev:"e",title:`Line ${c}: a < has no matching >.`,help:"Angle brackets mark the words a code like [/] applies to, so they come in pairs: <I want> [/] I want it .",line:i}),(v.match(/\[/g)??[]).length!==(v.match(/\]/g)??[]).length&&t.push({sev:"e",title:`Line ${c}: a [ has no matching ].`,help:"Codes such as [/] and [: word] need both brackets.",line:i}),/(^|\s)xx(?=\s|$)/.test(w)&&t.push({sev:"a",title:`Line ${c} uses “xx”.`,help:"Did you mean xxx (an unclear word)? CLAN only recognizes three x’s.",line:i,fix:{label:"Change to xxx",apply:ne(h,g=>g.replace(/(\s)xx(?=\s)/g,"$1xxx"))}}),/(^|\s)(um|uhm|er|uh(?!\s+(\[[^\]]*\]\s+)?(uh\s+)?oh))(?=\s|$)/i.test(w.replace(/&-\w+/g,""))&&t.push({sev:"a",title:`Line ${c}: a filler is written as a word.`,help:"Mark fillers with &- (&-um) so they are not counted as words in MLU.",line:i,fix:{label:"Mark as filler",apply:ne(h,g=>g.replace(/(^|\s)(um|uhm|er|uh(?!\s+(\[[^\]]*\]\s+)?(uh\s+)?oh))(?=\s|$)/gi,"$1&-$2"))}})}),t}const rn=[{id:"mlu",label:"MLU, morphemes",how:"Morphemes are read from the %mor tier: a stem is 1, and each suffix (-ing, -s, -ed) or clitic ('s, n't) adds 1. Irregular forms such as <i>ran</i> (run&amp;PAST) count as 1. Utterances with xxx, yyy or www are left out entirely. Repeated or revised words ([/], [//]), fillers (&amp;-um), sounds (&amp;=laughs), and bare <i>uh</i>/<i>um</i> written on the main line are not counted. The mean is total morphemes divided by utterances counted.",clan:"mlu +t*SPK FILE",clanNote:"Read “Number of utterances” and “morphemes”; the ratio is MLU."},{id:"mluw",label:"MLU, words",how:"The same utterances as MLU in morphemes, counting words on the main line instead. A contraction such as <i>it's</i> is one word here but two morphemes in MLU.",clan:"mlu -t%mor +t*SPK FILE",clanNote:"<code>-t%mor</code> makes MLU count words on the main line. KIDEVAL’s MLU_Words column can differ slightly: it also counts <i>uh</i> in “uh oh” when %mor tags it as a word."},{id:"words",label:"Different and total words",how:"All words of the speaker in the sample window, including the intelligible words in utterances with xxx (only the unclear word itself is skipped). Repeated words, fillers and xxx are not words. “Different words” counts spellings: <i>dog</i> and <i>dogs</i> are two.",clan:"freq +t*SPK FILE",clanNote:"Read “Total number of different item types” and “Total number of items”. KIDEVAL’s FREQ_types counts %mor stems instead (<i>dog</i> and <i>dogs</i> are one), so it is usually smaller."},{id:"vocd",label:"VOCD (D)",how:"Vocabulary diversity that does not depend on sample length. Random samples of 35 to 50 words are drawn 100 times each, their type-token ratios are averaged, and D is the value that best fits the curve TTR = (D/N)(√(1 + 2N/D) − 1); this is repeated 3 times and averaged (McKee, Malvern &amp; Richards, 2000). As in CLAN, it uses %mor stems (<i>dog</i> and <i>dogs</i> are one; <i>can't</i> is <i>can</i> + <i>not</i>). It needs at least 50 words. Because the samples are random, D changes a little from run to run, in CLAN too.",clan:"vocd +t*SPK FILE",clanNote:"Read the average of the three “D_optimum” values. Also KIDEVAL’s VOCD_D_optimum_average column."},{id:"browns",label:"Brown's 14 morphemes",how:"Read from %mor: -PRESP (-ing), prepositions <i>in</i> and <i>on</i>, -PL, past tense (-PAST regular; &amp;PAST irregular, not past participles such as <i>done</i>), POSS, articles, -3S (regular) and &amp;3S (irregular: <i>does</i>, <i>has</i>), and <i>be</i> as copula or auxiliary. “Contractible” here means the form was contracted (<i>he's</i>); deciding whether contraction was possible in context needs your judgment. Seeing a form once is not mastery: Brown used 90% use in obligatory contexts.",clan:"kideval +t*SPK FILE",clanNote:"KIDEVAL is CLAN’s all-in-one child language report. One command computes MLU, words, VOCD, DSS, IPSyn and Brown’s morphemes for the child and writes a spreadsheet (FILE.kideval.xls). Brown’s morphemes are its last 14 columns: *-PRESP, in, on, *-PL, irr-PAST, *-POSS, u-cop, det:art, *-PAST, *-3S, irr-3S, u-aux, c-cop, c-aux. It can also compare the child with its database, which is where Sample Lab’s age reference comes from."},{id:"classes",label:"Word classes",how:"Each word takes the class of its first %mor part, so a contraction such as <i>he's</i> (pro:sub|he~aux|be&amp;3S) counts once, as a pronoun. Totals therefore equal the number of words.",clan:'freq +t*SPK +t%mor -t* +s"m|*,o%" FILE',clanNote:"Lists every %mor part-of-speech code with its count. CLAN counts each part of a contraction separately and keeps sub-codes (det:art, det:poss), so its totals are a little larger."},{id:"ipsyn",label:"IPSyn",how:"The Index of Productive Syntax scores 50 different, complete utterances of the speaker (the first 50 in the file, so the sample window does not apply). Each item (pronouns, prepositional phrases, questions, subordinate clauses and so on) earns 1 point for its first example and 2 for a second, different one. Scoring is CLAN’s own IPSyn program and English rules, which read %mor and, for a few items (bitransitive verbs, clausal adjuncts, relative clauses), %gra. Some items also credit simpler ones (an SVO sentence also counts as verb + object).",clan:"ipsyn +t*SPK +leng.cut FILE",clanNote:"Read “Total” at the end of FILE.ipsyn.cex; it also lists the line of every example. KIDEVAL reports the same total in its IPSyn column. Needs MOR-style %mor (CLAN’s MOR); files tagged by Batchalign are not scored."},{id:"clauses",label:"Clauses",how:"A clause is a verb with its own grammatical role in %gra: the main verb of the utterance, or a verb that heads a complement clause (<i>I want <u>to go</u></i>, <i>I think <u>he left</u></i>), an adverbial clause (<i>when <u>he came</u></i>), a relative or modifying clause (<i>the dog <u>that barked</u></i>), or a coordinated clause (<i>he ran and <u>hid</u></i>). Copula sentences count (<i>it <u>is</u> big</i>). Infinitive and -ing clauses count too. Clause density is clauses divided by utterances counted, in the same utterances as MLU.",clan:'freq +t*SPK +t%gra +s"*|COMP" FILE',clanNote:"CLAN has no single clause-density command. Search %gra for a relation to check a count by hand: COMP (complement), CJCT and XJCT (adverbial), CMOD and XMOD (relative or modifying), COORD (coordinated); ROOT on a verb is the main clause. In Batchalign files the relations are CCOMP/XCOMP, ADVCL, ACL, CONJ."},{id:"args",label:"Verbs and arguments",how:"For every main verb (not auxiliaries or copulas), %gra shows what is attached to it: a subject (SUBJ), an object (OBJ), a second object (OBJ2, as in <i>give <u>me</u> the ball</i>), or a clause as its complement (<i>want to go</i>). Each verb is counted once, as one of: no object, one object, two objects, or clause as complement. Verbs without an overt subject are counted separately; in child language these are mostly imperatives (<i>look!</i>) and answers.",clan:'freq +t*SPK +t%gra +s"*|OBJ2" FILE',clanNote:"CLAN has no single command for argument structure. Searching %gra for a relation (OBJ, OBJ2, SUBJ, COMP) lists every use, which you can check against these counts. In Batchalign files the relations are OBJ, IOBJ, NSUBJ, CCOMP/XCOMP."},{id:"window",label:"Sample window (first 50, custom range)",how:"Counts only utterances that MLU counts, so “first 50” is 50 analyzable utterances; lines with xxx do not use up a place. Lines with xxx that fall inside the window still add their clear words to the word counts.",clan:"mlu +t*SPK +z1u-50u FILE",clanNote:"<code>+z20u-80u</code> analyzes utterances 20 to 80. It works with mlu and freq (freq’s total words can be a few lower, because it handles lines with xxx differently). KIDEVAL ignores it and always uses the whole file."}],Ss=e=>rn.find(t=>t.id===e),an=(e,t,n)=>e.clan.replace("SPK",t).replace("FILE",/\s/.test(n)?`"${n}"`:n);function Is(e){const t=[];return e.forEach((n,o)=>{if(n.startsWith("	")&&t.length){const s=t[t.length-1];s.text+=" "+n.trim(),s.to=o}else t.push({text:n,from:o,to:o})}),t}const Ps=/^([.?!,;]|\+[^|]*|cm\|cm|beg\|beg|end\|end|bq\|bq|eq\|eq)$/;function xs(e){const t=e.split(`
`).map(a=>a.replace(/\r$/,"")),n=Is(t),o=pt(e,"x"),s=[];let r=0;for(let a=0;a<n.length;a++){const l=n[a].text.match(/^\*([^:]+):\s*(.*)$/);if(!l)continue;const d=o.utterances[r++];let u=null;for(let C=a+1;C<n.length&&!/^[*@]/.test(n[C].text);C++)if(n[C].text.startsWith("%mor:")){u=n[C];break}const i=((d==null?void 0:d.tokens)??[]).flatMap(C=>C.kind!=="word"?[]:(C.replacement??C.word??"").trim().split(/\s+/).map(b=>b.replace(/[()]/g,"")).filter(Boolean).map(b=>({word:b,retraced:!!C.retraced}))),h=u?u.text.replace(/^%mor:\s*/,"").trim().split(/\s+/).filter(Boolean):[],c=h.map((C,b)=>Ps.test(C)?-1:b).filter(C=>C>=0);let f=null;if(c.length===i.length)f=c;else if(c.length===i.filter(C=>!C.retraced).length){let C=0;f=i.map(b=>b.retraced?-1:c[C++])}const m=i.map((C,b)=>{const v=f?f[b]:-1;return{word:C.word,retraced:C.retraced,at:v,entry:v>=0?h[v]:"",flag:null}});m.forEach((C,b)=>C.flag=C.at>=0?Es(C.entry,m.slice(b+1).filter(v=>v.at>=0).map(v=>v.entry)):null),s.push({ord:r,speaker:l[1],main:l[2],morLines:u?[u.from,u.to]:null,items:h,cells:m,misaligned:!!u&&!f&&i.length>0})}return s}function Es(e,t){if(/(^|~)\?\|/.test(e))return"MOR does not know this word. Give it a part of speech, for example n|"+e.replace(/^.*\?\|/,"")+".";if(e.includes("^"))return"MOR could not decide between these analyses. Keep the right one.";const n=/\|be-(Fin|Inf|Part|Ger)/.test(e)?null:e.match(/(?:^|~)(cop|aux)\|be/);if(n){const o=t.slice(0,3).some(s=>/-PRESP|&PASTP|-PASTP|\|be&PASTP/.test(s)&&!/^(cop|aux)\|/.test(s));if(n[1]==="cop"&&t.slice(0,2).some(s=>/-PRESP/.test(s)))return"Tagged as copula, but a verb with -ing follows. It is probably an auxiliary (aux|be).";if(n[1]==="aux"&&!o)return"Tagged as auxiliary, but no -ing or past participle follows. It is probably a copula (cop|be)."}return null}function rt(e){return/(^|~)cop\|be/.test(e)?e.replace(/(^|~)cop\|be/,"$1aux|be"):/(^|~)aux\|be/.test(e)?e.replace(/(^|~)aux\|be/,"$1cop|be"):null}function Ns(e,t,n,o){if(!t.morLines)return e;const s=o.trim().replace(/\s+/g,"");if(!s)return e;const r=e.includes(`\r
`)?`\r
`:`
`,a=e.split(`
`).map(i=>i.replace(/\r$/,"")),l=t.items.slice();l[n]=s;const[d,u]=t.morLines;return a.splice(d,u-d+1,"%mor:	"+l.join(" ")),a.join(r)}const Us=`@UTF8
@Begin
@Languages:	eng
@Participants:	CHI Target_Child, MOT Mother
@ID:	eng|demo|CHI|3;02.15|female|||Target_Child|||
@ID:	eng|demo|MOT|||||Mother|||
@Situation:	free play with toy animals, with mother
@Bg:	animals
*MOT:	what did you find in the box ?
*CHI:	I finded a doggie !
%mor:	pro:sub|I v|find-PAST det:art|a n|doggie !
*MOT:	you found a doggie ?
*CHI:	the doggie is running .
%mor:	det:art|the n|doggie aux|be&3S part|run-PRESP .
*CHI:	he wants his ball .
%mor:	pro:sub|he v|want-3S det:poss|his n|ball .
*MOT:	where is his ball ?
*CHI:	&-um it's in the box .
%mor:	pro:per|it~cop|be&3S prep|in det:art|the n|box .
*CHI:	xxx get it .
*MOT:	can you get it ?
*CHI:	<I can> [/] I can get it .
%mor:	pro:sub|I mod|can v|get pro:per|it .
*CHI:	doggie's jumping on the bed !
%mor:	n|doggie~aux|be&3S part|jump-PRESP prep|on det:art|the n|bed !
*MOT:	he's a very jumpy doggie .
*CHI:	two doggies jumped .
%mor:	qn|two n|doggie-PL v|jump-PAST .
@Eg:	animals
*CHI:	mommy's shoe felled down .
%mor:	n:prop|mommy-POSS n|shoe v|fall-PAST adv|down .
*MOT:	oh no , the shoe fell down .
@Bg:	snack
*CHI:	I want more cookies please .
%mor:	pro:sub|I v|want qn|more n|cookie-PL co|please .
*CHI:	don't touch it .
%mor:	mod|do~neg|not v|touch pro:per|it .
*MOT:	okay , I won't touch it .
@Eg:	snack
@End
`,Bt=`@UTF8
@Begin
@Languages:	eng
@Participants:	CHI Target_Child, INV Investigator
@ID:	eng|sample|CHI|3;10.04|male|TD||Target_Child|||
@ID:	eng|sample|INV|||||Investigator|||
@Situation:	toy play with a farm set, with the clinician
@Comment:	Synthetic sample for Sample Lab: invented utterances, no real participant. %mor written by hand in classic MOR style.
*CHI:	the cow has a baby .
%mor:	det:art|the n|cow v|have&3S det:art|a n|baby .
%gra:	1|2|DET 2|3|SUBJ 3|0|ROOT 4|5|DET 5|3|OBJ 6|3|PUNCT
*CHI:	I want it .
%mor:	pro:sub|I v|want pro:per|it .
%gra:	1|2|SUBJ 2|0|ROOT 3|2|OBJ 4|2|PUNCT
*CHI:	<it> [/] it can't go on the table .
%mor:	pro:per|it mod|can~neg|not v|go prep|on det:art|the n|table .
%gra:	1|4|SUBJ 2|4|AUX 3|2|NEG 4|0|ROOT 5|4|JCT 6|7|DET 7|5|POBJ 8|4|PUNCT
*INV:	tell me about that .
*CHI:	the horse eats a cookie .
%mor:	det:art|the n|horse v|eat-3S det:art|a n|cookie .
%gra:	1|2|DET 2|3|SUBJ 3|0|ROOT 4|5|DET 5|3|OBJ 6|3|PUNCT
*CHI:	where it go ?
%mor:	pro:int|where pro:per|it v|go ?
%gra:	1|3|LINK 2|3|SUBJ 3|0|ROOT 4|3|PUNCT
*CHI:	open it .
%mor:	v|open pro:per|it .
%gra:	1|0|ROOT 2|1|OBJ 3|1|PUNCT
*INV:	and then what ?
*CHI:	night night .
%mor:	co|night co|night .
%gra:	1|2|COM 2|0|INCROOT 3|2|PUNCT
*CHI:	I did it .
%mor:	pro:sub|I v|do&PAST pro:per|it .
%gra:	1|2|SUBJ 2|0|ROOT 3|2|OBJ 4|2|PUNCT
*CHI:	&-um a cow .
%mor:	det:art|a n|cow .
%gra:	1|2|DET 2|0|INCROOT 3|2|PUNCT
*INV:	tell me about that .
*CHI:	xxx in there .
*CHI:	the horse pushes it .
%mor:	det:art|the n|horse v|push-3S pro:per|it .
%gra:	1|2|DET 2|3|SUBJ 3|0|ROOT 4|3|OBJ 5|3|PUNCT
*CHI:	we fell in the box .
%mor:	pro:sub|we v|fall&PAST prep|in det:art|the n|box .
%gra:	1|2|SUBJ 2|0|ROOT 3|2|JCT 4|5|DET 5|3|POBJ 6|2|PUNCT
*CHI:	he fell !
%mor:	pro:sub|he v|fall&PAST !
%gra:	1|2|SUBJ 2|0|ROOT 3|2|PUNCT
*INV:	and then what ?
*CHI:	the baby is washing his hat in the water .
%mor:	det:art|the n|baby aux|be&3S part|wash-PRESP det:poss|his n|hat prep|in det:art|the n|water .
%gra:	1|2|DET 2|4|SUBJ 3|4|AUX 4|0|ROOT 5|6|DET 6|4|OBJ 7|4|JCT 8|9|DET
	9|7|POBJ 10|4|PUNCT
*CHI:	he's pushing the ball .
%mor:	pro:sub|he~aux|be&3S part|push-PRESP det:art|the n|ball .
%gra:	1|3|SUBJ 2|3|AUX 3|0|ROOT 4|5|DET 5|3|OBJ 6|3|PUNCT
*INV:	who is in the barn ?
*CHI:	the dog is sleepy .
%mor:	det:art|the n|dog cop|be&3S adj|sleepy .
%gra:	1|2|DET 2|3|SUBJ 3|0|ROOT 4|3|PRED 5|3|PUNCT
*CHI:	yeah .
%mor:	co|yeah .
%gra:	1|0|INCROOT 2|1|PUNCT
*CHI:	&-um the cows are making the big house .
%mor:	det:art|the n|cow-PL aux|be&PRES part|make-PRESP det:art|the adj|big n|house .
%gra:	1|2|DET 2|4|SUBJ 3|4|AUX 4|0|ROOT 5|7|DET 6|7|MOD 7|4|OBJ 8|4|PUNCT
*INV:	what do you want to do now ?
*CHI:	<we> [/] we hid .
%mor:	pro:sub|we v|hide&PAST .
%gra:	1|2|SUBJ 2|0|ROOT 3|2|PUNCT
*INV:	hm , I see .
*CHI:	the cow is wet .
%mor:	det:art|the n|cow cop|be&3S adj|wet .
%gra:	1|2|DET 2|3|SUBJ 3|0|ROOT 4|3|PRED 5|3|PUNCT
*INV:	tell me about that .
*CHI:	a cow .
%mor:	det:art|a n|cow .
%gra:	1|2|DET 2|0|INCROOT 3|2|PUNCT
*INV:	tell me about that .
*CHI:	she's pushing my truck .
%mor:	pro:sub|she~aux|be&3S part|push-PRESP det:poss|my n|truck .
%gra:	1|3|SUBJ 2|3|AUX 3|0|ROOT 4|5|DET 5|3|OBJ 6|3|PUNCT
*INV:	tell me about that .
*CHI:	put it there .
%mor:	v|put pro:per|it adv|there .
%gra:	1|0|ROOT 2|1|OBJ 3|1|JCT 4|1|PUNCT
*CHI:	I want his hat .
%mor:	pro:sub|I v|want det:poss|his n|hat .
%gra:	1|2|SUBJ 2|0|ROOT 3|4|DET 4|2|OBJ 5|2|PUNCT
*INV:	tell me about that .
*CHI:	she kicked it .
%mor:	pro:sub|she v|kick-PAST pro:per|it .
%gra:	1|2|SUBJ 2|0|ROOT 3|2|OBJ 4|2|PUNCT
*INV:	can you show me ?
*CHI:	open [/] open it .
%mor:	v|open pro:per|it .
%gra:	1|0|ROOT 2|1|OBJ 3|1|PUNCT
*INV:	tell me about that .
*CHI:	the dog runs .
%mor:	det:art|the n|dog v|run-3S .
%gra:	1|2|DET 2|3|SUBJ 3|0|ROOT 4|3|PUNCT
*INV:	and then what ?
*CHI:	want that one .
%mor:	v|want pro:dem|that pro:indef|one .
%gra:	1|0|ROOT 2|3|DET 3|1|OBJ 4|1|PUNCT
*INV:	and then what ?
*CHI:	that's my ball .
%mor:	pro:dem|that~cop|be&3S det:poss|my n|ball .
%gra:	1|2|SUBJ 2|0|ROOT 3|4|DET 4|2|PRED 5|2|PUNCT
*INV:	what will he do next ?
*CHI:	we hide .
%mor:	pro:sub|we v|hide .
%gra:	1|2|SUBJ 2|0|ROOT 3|2|PUNCT
*INV:	can you show me ?
*CHI:	&-um the horse !
%mor:	det:art|the n|horse !
%gra:	1|2|DET 2|0|INCROOT 3|2|PUNCT
*INV:	what is the baby doing ?
*CHI:	xxx .
*CHI:	the [/] the horse hid in the box .
%mor:	det:art|the n|horse v|hide&PAST prep|in det:art|the n|box .
%gra:	1|2|DET 2|3|SUBJ 3|0|ROOT 4|3|JCT 5|6|DET 6|4|POBJ 7|3|PUNCT
*INV:	okay .
*CHI:	my mommy pushed the ball .
%mor:	det:poss|my n|mommy v|push-PAST det:art|the n|ball .
%gra:	1|2|DET 2|3|SUBJ 3|0|ROOT 4|5|DET 5|3|OBJ 6|3|PUNCT
*INV:	what is the baby doing ?
*CHI:	a cow .
%mor:	det:art|a n|cow .
%gra:	1|2|DET 2|0|INCROOT 3|2|PUNCT
*INV:	what is the baby doing ?
*CHI:	my truck !
%mor:	det:poss|my n|truck !
%gra:	1|2|DET 2|0|INCROOT 3|2|PUNCT
*INV:	tell me about that .
*CHI:	&-um big horse .
%mor:	adj|big n|horse .
%gra:	1|2|MOD 2|0|INCROOT 3|2|PUNCT
*INV:	what will he do next ?
*CHI:	he is making the big house .
%mor:	pro:sub|he aux|be&3S part|make-PRESP det:art|the adj|big n|house .
%gra:	1|3|SUBJ 2|3|AUX 3|0|ROOT 4|6|DET 5|6|MOD 6|3|OBJ 7|3|PUNCT
*INV:	can you show me ?
*CHI:	put it there .
%mor:	v|put pro:per|it adv|there .
%gra:	1|0|ROOT 2|1|OBJ 3|1|JCT 4|1|PUNCT
*CHI:	go in there .
%mor:	v|go prep|in adv|there .
%gra:	1|0|ROOT 2|1|JCT 3|2|POBJ 4|1|PUNCT
*CHI:	more cows .
%mor:	qn|more n|cow-PL .
%gra:	1|2|QUANT 2|0|INCROOT 3|2|PUNCT
*CHI:	yeah .
%mor:	co|yeah .
%gra:	1|0|INCROOT 2|1|PUNCT
*CHI:	the dog is pushing the car .
%mor:	det:art|the n|dog aux|be&3S part|push-PRESP det:art|the n|car .
%gra:	1|2|DET 2|4|SUBJ 3|4|AUX 4|0|ROOT 5|6|DET 6|4|OBJ 7|4|PUNCT
*CHI:	the dog is sleeping on the roof .
%mor:	det:art|the n|dog aux|be&3S part|sleep-PRESP prep|on det:art|the n|roof .
%gra:	1|2|DET 2|4|SUBJ 3|4|AUX 4|0|ROOT 5|4|JCT 6|7|DET 7|5|POBJ 8|4|PUNCT
*INV:	hm , I see .
*CHI:	<my> [/] my mommy's car .
%mor:	det:poss|my n|mommy-POSS n|car .
%gra:	1|3|DET 2|3|MOD 3|0|INCROOT 4|3|PUNCT
*INV:	where should the horse go ?
*CHI:	my mommy's car .
%mor:	det:poss|my n|mommy-POSS n|car .
%gra:	1|3|DET 2|3|MOD 3|0|INCROOT 4|3|PUNCT
*INV:	what do you want to do now ?
*CHI:	it's wet .
%mor:	pro:per|it~cop|be&3S adj|wet .
%gra:	1|2|SUBJ 2|0|ROOT 3|2|PRED 4|2|PUNCT
*CHI:	he is opening it .
%mor:	pro:sub|he aux|be&3S part|open-PRESP pro:per|it .
%gra:	1|3|SUBJ 2|3|AUX 3|0|ROOT 4|3|OBJ 5|3|PUNCT
*CHI:	<the> [/] the baby is running on the table !
%mor:	det:art|the n|baby aux|be&3S part|run-PRESP prep|on det:art|the n|table !
%gra:	1|2|DET 2|4|SUBJ 3|4|AUX 4|0|ROOT 5|4|JCT 6|7|DET 7|5|POBJ 8|4|PUNCT
*INV:	oh , what happened ?
*CHI:	the dog runs .
%mor:	det:art|the n|dog v|run-3S .
%gra:	1|2|DET 2|3|SUBJ 3|0|ROOT 4|3|PUNCT
*CHI:	he fell .
%mor:	pro:sub|he v|fall&PAST .
%gra:	1|2|SUBJ 2|0|ROOT 3|2|PUNCT
*CHI:	open it .
%mor:	v|open pro:per|it .
%gra:	1|0|ROOT 2|1|OBJ 3|1|PUNCT
*INV:	tell me about that .
*CHI:	the horse made a tower .
%mor:	det:art|the n|horse v|make&PAST det:art|a n|tower .
%gra:	1|2|DET 2|3|SUBJ 3|0|ROOT 4|5|DET 5|3|OBJ 6|3|PUNCT
*INV:	who is in the barn ?
*CHI:	me do it .
%mor:	pro:obj|me v|do pro:per|it .
%gra:	1|2|SUBJ 2|0|ROOT 3|2|OBJ 4|2|PUNCT
*CHI:	it can't go in the box .
%mor:	pro:per|it mod|can~neg|not v|go prep|in det:art|the n|box .
%gra:	1|4|SUBJ 2|4|AUX 3|2|NEG 4|0|ROOT 5|4|JCT 6|7|DET 7|5|POBJ 8|4|PUNCT
*CHI:	a cow .
%mor:	det:art|a n|cow .
%gra:	1|2|DET 2|0|INCROOT 3|2|PUNCT
*INV:	what's happening here ?
*CHI:	my turn .
%mor:	det:poss|my n|turn .
%gra:	1|2|DET 2|0|INCROOT 3|2|PUNCT
*CHI:	<go> [/] go in there .
%mor:	v|go prep|in adv|there .
%gra:	1|0|ROOT 2|1|JCT 3|2|POBJ 4|1|PUNCT
*CHI:	I want xxx .
*CHI:	that's my horse .
%mor:	pro:dem|that~cop|be&3S det:poss|my n|horse .
%gra:	1|2|SUBJ 2|0|ROOT 3|4|DET 4|2|PRED 5|2|PUNCT
*INV:	oh , what happened ?
*CHI:	my mommy's car .
%mor:	det:poss|my n|mommy-POSS n|car .
%gra:	1|3|DET 2|3|MOD 3|0|INCROOT 4|3|PUNCT
*INV:	where should the horse go ?
*CHI:	he goed in the barn !
%mor:	pro:sub|he v|go-PAST prep|in det:art|the n|barn !
%gra:	1|2|SUBJ 2|0|ROOT 3|2|JCT 4|5|DET 5|3|POBJ 6|2|PUNCT
*CHI:	<more> [/] more cows !
%mor:	qn|more n|cow-PL !
%gra:	1|2|QUANT 2|0|INCROOT 3|2|PUNCT
*CHI:	the baby cried .
%mor:	det:art|the n|baby v|cry-PAST .
%gra:	1|2|DET 2|3|SUBJ 3|0|ROOT 4|3|PUNCT
*INV:	tell me about that .
*CHI:	open it !
%mor:	v|open pro:per|it !
%gra:	1|0|ROOT 2|1|OBJ 3|1|PUNCT
*CHI:	yeah .
%mor:	co|yeah .
%gra:	1|0|INCROOT 2|1|PUNCT
*INV:	tell me about that .
*CHI:	where's the cow ?
%mor:	pro:int|where~cop|be&3S det:art|the n|cow ?
%gra:	1|2|SUBJ 2|0|ROOT 3|4|DET 4|2|PRED 5|2|PUNCT
*INV:	what do you want to do now ?
*CHI:	two [/] two mouses are hiding .
%mor:	qn|two n|mouse-PL aux|be&PRES part|hide-PRESP .
%gra:	1|2|QUANT 2|4|SUBJ 3|4|AUX 4|0|ROOT 5|4|PUNCT
*CHI:	oh no .
%mor:	co|oh co|no .
%gra:	1|2|COM 2|0|INCROOT 3|2|PUNCT
*INV:	what's happening here ?
*CHI:	&-um he is jumping .
%mor:	pro:sub|he aux|be&3S part|jump-PRESP .
%gra:	1|3|SUBJ 2|3|AUX 3|0|ROOT 4|3|PUNCT
*INV:	what's happening here ?
*CHI:	look .
%mor:	v|look .
%gra:	1|0|ROOT 2|1|PUNCT
*CHI:	it can't go in the water .
%mor:	pro:per|it mod|can~neg|not v|go prep|in det:art|the n|water .
%gra:	1|4|SUBJ 2|4|AUX 3|2|NEG 4|0|ROOT 5|4|JCT 6|7|DET 7|5|POBJ 8|4|PUNCT
*CHI:	the horse .
%mor:	det:art|the n|horse .
%gra:	1|2|DET 2|0|INCROOT 3|2|PUNCT
*INV:	where should the horse go ?
*CHI:	the baby cried .
%mor:	det:art|the n|baby v|cry-PAST .
%gra:	1|2|DET 2|3|SUBJ 3|0|ROOT 4|3|PUNCT
*INV:	where should the horse go ?
*CHI:	uh oh .
%mor:	co|uh co|oh .
%gra:	1|2|COM 2|0|INCROOT 3|2|PUNCT
*INV:	hm , I see .
*CHI:	my turn .
%mor:	det:poss|my n|turn .
%gra:	1|2|DET 2|0|INCROOT 3|2|PUNCT
*INV:	can you show me ?
*CHI:	I want my truck .
%mor:	pro:sub|I v|want det:poss|my n|truck .
%gra:	1|2|SUBJ 2|0|ROOT 3|4|DET 4|2|OBJ 5|2|PUNCT
*INV:	oh , what happened ?
*CHI:	xxx the horse !
*CHI:	oh no .
%mor:	co|oh co|no .
%gra:	1|2|COM 2|0|INCROOT 3|2|PUNCT
*CHI:	the pigs .
%mor:	det:art|the n|pig-PL .
%gra:	1|2|DET 2|0|INCROOT 3|2|PUNCT
*INV:	oh , what happened ?
*CHI:	my truck .
%mor:	det:poss|my n|truck .
%gra:	1|2|DET 2|0|INCROOT 3|2|PUNCT
*CHI:	<my> [/] my mommy is running .
%mor:	det:poss|my n|mommy aux|be&3S part|run-PRESP .
%gra:	1|2|DET 2|4|SUBJ 3|4|AUX 4|0|ROOT 5|4|PUNCT
*CHI:	the horse .
%mor:	det:art|the n|horse .
%gra:	1|2|DET 2|0|INCROOT 3|2|PUNCT
*CHI:	no .
%mor:	co|no .
%gra:	1|0|INCROOT 2|1|PUNCT
*CHI:	look at his hat !
%mor:	v|look prep|at det:poss|his n|hat !
%gra:	1|0|ROOT 2|1|JCT 3|4|DET 4|2|POBJ 5|1|PUNCT
*INV:	hm , I see .
*CHI:	&-um she jumps .
%mor:	pro:sub|she v|jump-3S .
%gra:	1|2|SUBJ 2|0|ROOT 3|2|PUNCT
*CHI:	uh oh !
%mor:	co|uh co|oh !
%gra:	1|2|COM 2|0|INCROOT 3|2|PUNCT
*INV:	and then what ?
*CHI:	the ball is broken !
%mor:	det:art|the n|ball cop|be&3S adj|broken !
%gra:	1|2|DET 2|3|SUBJ 3|0|ROOT 4|3|PRED 5|3|PUNCT
*CHI:	the [/] the dog is eating .
%mor:	det:art|the n|dog aux|be&3S part|eat-PRESP .
%gra:	1|2|DET 2|4|SUBJ 3|4|AUX 4|0|ROOT 5|4|PUNCT
*INV:	oh , what happened ?
*CHI:	he fell .
%mor:	pro:sub|he v|fall&PAST .
%gra:	1|2|SUBJ 2|0|ROOT 3|2|PUNCT
*INV:	who is in the barn ?
*CHI:	where it go ?
%mor:	pro:int|where pro:per|it v|go ?
%gra:	1|3|LINK 2|3|SUBJ 3|0|ROOT 4|3|PUNCT
*INV:	oh , what happened ?
*CHI:	&-um my mommy is driving my truck .
%mor:	det:poss|my n|mommy aux|be&3S part|drive-PRESP det:poss|my n|truck .
%gra:	1|2|DET 2|4|SUBJ 3|4|AUX 4|0|ROOT 5|6|DET 6|4|OBJ 7|4|PUNCT
*INV:	what's happening here ?
*CHI:	I am washing the cups .
%mor:	pro:sub|I aux|be&1S part|wash-PRESP det:art|the n|cup-PL .
%gra:	1|3|SUBJ 2|3|AUX 3|0|ROOT 4|5|DET 5|3|OBJ 6|3|PUNCT
*INV:	okay .
*CHI:	the dog is driving my truck .
%mor:	det:art|the n|dog aux|be&3S part|drive-PRESP det:poss|my n|truck .
%gra:	1|2|DET 2|4|SUBJ 3|4|AUX 4|0|ROOT 5|6|DET 6|4|OBJ 7|4|PUNCT
*INV:	tell me about that .
*CHI:	he's sleeping .
%mor:	pro:sub|he~aux|be&3S part|sleep-PRESP .
%gra:	1|3|SUBJ 2|3|AUX 3|0|ROOT 4|3|PUNCT
*INV:	what do you want to do now ?
*CHI:	yyy .
*CHI:	look at some milk .
%mor:	v|look prep|at qn|some n|milk .
%gra:	1|0|ROOT 2|1|JCT 3|4|QUANT 4|2|POBJ 5|1|PUNCT
*INV:	where should the horse go ?
*CHI:	a cow .
%mor:	det:art|a n|cow .
%gra:	1|2|DET 2|0|INCROOT 3|2|PUNCT
*CHI:	the baby cried .
%mor:	det:art|the n|baby v|cry-PAST .
%gra:	1|2|DET 2|3|SUBJ 3|0|ROOT 4|3|PUNCT
*INV:	what's happening here ?
*CHI:	<he> [/] he opened .
%mor:	pro:sub|he v|open-PAST .
%gra:	1|2|SUBJ 2|0|ROOT 3|2|PUNCT
*CHI:	uh [/] uh oh .
%mor:	co|uh co|oh .
%gra:	1|2|COM 2|0|INCROOT 3|2|PUNCT
*INV:	where should the horse go ?
*CHI:	a cow .
%mor:	det:art|a n|cow .
%gra:	1|2|DET 2|0|INCROOT 3|2|PUNCT
*INV:	okay .
*CHI:	the horse is sleeping .
%mor:	det:art|the n|horse aux|be&3S part|sleep-PRESP .
%gra:	1|2|DET 2|4|SUBJ 3|4|AUX 4|0|ROOT 5|4|PUNCT
*CHI:	xxx go .
*CHI:	I want the cups .
%mor:	pro:sub|I v|want det:art|the n|cup-PL .
%gra:	1|2|SUBJ 2|0|ROOT 3|4|DET 4|2|OBJ 5|2|PUNCT
*INV:	and then what ?
*CHI:	&-um that's my dog .
%mor:	pro:dem|that~cop|be&3S det:poss|my n|dog .
%gra:	1|2|SUBJ 2|0|ROOT 3|4|DET 4|2|PRED 5|2|PUNCT
*INV:	what do you want to do now ?
*CHI:	all done .
%mor:	qn|all part|do&PASTP .
%gra:	1|2|QUANT 2|0|ROOT 3|2|PUNCT
*INV:	and then what ?
*CHI:	&-um the cows are making .
%mor:	det:art|the n|cow-PL aux|be&PRES part|make-PRESP .
%gra:	1|2|DET 2|4|SUBJ 3|4|AUX 4|0|ROOT 5|4|PUNCT
*INV:	okay .
*CHI:	&-um she's running .
%mor:	pro:sub|she~aux|be&3S part|run-PRESP .
%gra:	1|3|SUBJ 2|3|AUX 3|0|ROOT 4|3|PUNCT
*INV:	where should the horse go ?
*CHI:	here .
%mor:	adv|here .
%gra:	1|0|INCROOT 2|1|PUNCT
*INV:	okay .
*CHI:	it's wet .
%mor:	pro:per|it~cop|be&3S adj|wet .
%gra:	1|2|SUBJ 2|0|ROOT 3|2|PRED 4|2|PUNCT
*CHI:	the horse .
%mor:	det:art|the n|horse .
%gra:	1|2|DET 2|0|INCROOT 3|2|PUNCT
*CHI:	the horse falled down .
%mor:	det:art|the n|horse v|fall-PAST adv|down .
%gra:	1|2|DET 2|3|SUBJ 3|0|ROOT 4|3|JCT 5|3|PUNCT
*CHI:	&-um my mommy does it !
%mor:	det:poss|my n|mommy v|do&3S pro:per|it !
%gra:	1|2|DET 2|3|SUBJ 3|0|ROOT 4|3|OBJ 5|3|PUNCT
*INV:	and then what ?
*CHI:	I did it .
%mor:	pro:sub|I v|do&PAST pro:per|it .
%gra:	1|2|SUBJ 2|0|ROOT 3|2|OBJ 4|2|PUNCT
*CHI:	I eated it .
%mor:	pro:sub|I v|eat-PAST pro:per|it .
%gra:	1|2|SUBJ 2|0|ROOT 3|2|OBJ 4|2|PUNCT
*CHI:	where's the house ?
%mor:	pro:int|where~cop|be&3S det:art|the n|house ?
%gra:	1|2|SUBJ 2|0|ROOT 3|4|DET 4|2|PRED 5|2|PUNCT
*INV:	and then what ?
*CHI:	I want the door !
%mor:	pro:sub|I v|want det:art|the n|door !
%gra:	1|2|SUBJ 2|0|ROOT 3|4|DET 4|2|OBJ 5|2|PUNCT
*CHI:	uh oh .
%mor:	co|uh co|oh .
%gra:	1|2|COM 2|0|INCROOT 3|2|PUNCT
*CHI:	you are sleeping .
%mor:	pro:per|you aux|be&PRES part|sleep-PRESP .
%gra:	1|3|SUBJ 2|3|AUX 3|0|ROOT 4|3|PUNCT
@End
`,p=e=>document.getElementById(e),$=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),J=e=>e==null?"–":e.toFixed(2);p("ver").textContent="1.0.0";const ks=[...document.querySelectorAll(".view")];function ln(){const e=(location.hash||"#start").slice(1).split("/")[0];let t=p("v-"+e)?e:"start";t==="analyze"&&!E&&(t="start"),ks.forEach(s=>s.hidden=s.id!=="v-"+t),document.querySelectorAll("nav a").forEach(s=>{const r=t==="about"?"about":"start";s.getAttribute("href")==="#"+r?s.setAttribute("aria-current","page"):s.removeAttribute("aria-current")});const n=(location.hash||"").split("/")[1],o=t==="about"&&n?document.getElementById("a-"+n):null;o?o.scrollIntoView():window.scrollTo(0,0),setTimeout(Ze,0)}addEventListener("hashchange",ln);const R={"demo-play-session.cha":Us,"farm-play-120.cha":Bt,"farm-play-120-nomor.cha":Bt.split(`
`).filter(e=>!/^%(mor|gra):/.test(e)).join(`
`)},ge={},wt=new Set,ze=new Set,Ls=[["demo-play-session.cha","Short demo","11 child utterances, with %mor"],["farm-play-120.cha","Farm play","120 child utterances, with %mor and %gra"],["farm-play-120-nomor.cha","Farm play, no %mor","try adding and checking %mor"]],bt=e=>/^%mor:/m.test(e),cn=new Set;function dn(e,t){let n=e,o=2;for(;R[n]!==void 0&&R[n]!==t;)n=e.replace(/(\.\w+)?$/,` (${o++})$1`);return R[n]=t,n}async function vt(e){return dn(e.name,await e.text())}const de=p("drop");p("startFile").addEventListener("change",async e=>{var n;const t=(n=e.target.files)==null?void 0:n[0];t&&Ne(await vt(t))});de.addEventListener("dragover",e=>{e.preventDefault(),de.classList.add("over")});de.addEventListener("dragleave",()=>de.classList.remove("over"));de.addEventListener("drop",async e=>{var n,o;e.preventDefault(),de.classList.remove("over");const t=(o=(n=e.dataTransfer)==null?void 0:n.files)==null?void 0:o[0];t&&Ne(await vt(t))});de.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),p("startFile").click())});let E="",O,B="",le="overview",Z={from:1,to:1/0};const Rs={overview:"morph",mlu:"morph",mluw:"plain",words:"plain",browns:"brown",classes:"class",ipsyn:"ipsyn",clauses:"clause",args:"arg"},un=[["overview","Overview",[]],["length","Length",[["mlu","MLU (morphemes)","%mor"],["mluw","MLU (words)",""]]],["vocab","Vocabulary",[["words","Words and VOCD",""]]],["morph","Morphology",[["browns","Brown's 14","%mor"],["classes","Word classes","%mor"]]],["syntax","Syntax",[["ipsyn","IPSyn","%mor %gra"],["clauses","Clauses","%gra"],["args","Verbs and arguments","%gra"]]]],Ms=e=>un.find(t=>t[0]===e||t[2].some(n=>n[0]===e)),hn={},Je=["noun","verb","adjective","adverb"],je=["pronoun","determiner","aux/modal","copula","preposition","conjunction","quantifier/number","negation","particle"],we={noun:"#E11D48",verb:"#EA580C",adjective:"#CA8A04",adverb:"#9D174D",pronoun:"#2563EB",determiner:"#0891B2","aux/modal":"#7C3AED",copula:"#C026D3",preposition:"#16A34A",conjunction:"#1E3A8A","quantifier/number":"#0D9488",negation:"#6366F1",particle:"#65A30D",communicator:"#64748B",onomatopoeia:"#94A3B8","child-form":"#78716C",other:"#A8A29E"},As={noun:"noun",verb:"verb",pronoun:"pron",determiner:"det","aux/modal":"aux",copula:"cop",preposition:"prep",adjective:"adj",adverb:"adv","quantifier/number":"quant",conjunction:"conj",communicator:"comm",negation:"neg",particle:"part",onomatopoeia:"onom","child-form":"child",other:"other"},Bs={"present progressive -ing":"-ing","preposition 'in'":"in","preposition 'on'":"on","regular plural -s":"plural","irregular past":"irr. past","possessive ’s":"'s","uncontractible copula":"uncontr. cop","articles (a, an, the)":"article","regular past -ed":"-ed","regular 3rd person -s":"3rd -s","irregular 3rd person":"irr. 3rd","uncontractible auxiliary":"uncontr. aux","contractible copula":"contr. cop","contractible auxiliary":"contr. aux"},Ds=()=>Rs[le];let Se=null;function oe(){var r;if(Se&&Se.m===O)return Se;const e=O.t.morDialect==="ud"?"ud":"mor",t=new Map(O.t.utterances.map(a=>[a.ord,a])),n=new Map;let o=!1,s=0;for(const a of O.rows){if(a.gem||a.speaker!==B)continue;const l=(r=t.get(a.ord))==null?void 0:r.tiers.gra;l&&(o=!0);const d=fs(a.mor,l);l&&a.mor&&!d&&s++,n.set(a.ord,{its:d,cl:d?vs(d,e):[],vb:d?Cs(d,e):[],tok:d&&a.mor?Ts(a.mor,a.tokens):a.tokens.map(()=>[])})}return Se={m:O,d:e,rows:n,hasGra:o,bad:s}}const Ve=new Map,We=()=>B+""+R[E];function Hs(){const e=We();let t=Ve.get(e);if(!t){const n={st:"run"};Ve.set(e,t=n),hs(R[E],B).then(o=>{n.st="ok",n.data=ys(o)}).catch(o=>{n.st="err",n.err=String((o==null?void 0:o.message)??o)}).finally(()=>{le==="ipsyn"&&We()===e&&(Ke(),Qe())})}return t}function pn(e){const t=O.t.utterances.map(s=>[s.lineNo,s.ord]).sort((s,r)=>s[0]-r[0]),n=s=>{let r=null;for(const[a,l]of t){if(a>s)break;r=l}return r},o=new Map;for(const s of e.rules)for(const r of s.points){const a=n(r.line);a!=null&&(r.ord=a,o.has(a)||o.set(a,[]),o.get(a).includes(s.code)||o.get(a).push(s.code))}return o}const Js={main:"main",comp:"compl.",adv:"adv.",rel:"rel.",coord:"coord."};let se="tag";const xe=new Set,js=e=>gt(R[e]).filter(t=>t.sev==="e").length;function Ee(){p("anTag").hidden=se!=="tag",p("anWork").hidden=se!=="work",se==="tag"&&St(),setTimeout(Ze,0)}function mn(e,t={}){E=e;const n=nn(R[e],e);B=as(n),Z={from:1,to:1/0},p("winSel").value="all",O=mt(n,B,Z.from,Z.to),q=null;const o=R[e];js(e)||xe.add(e),se=t.review||!xe.has(e)||!bt(o)&&!ze.has(e)||ge[e]&&!wt.has(e)?"tag":"work",$t(),Xe(),Ee()}function Ne(e,t={}){mn(e,t),location.hash!=="#analyze"?location.hash="#analyze":window.scrollTo(0,0)}function _e(){O=mt(nn(R[E],E),B,Z.from,Z.to),Xe()}function fn(){O=mt(O.t,B,Z.from,Z.to)}function Xe(){Vs(),Ke(),Qe(),setTimeout(Ze,0)}function Vs(){const e=O.t,t=e.participants.find(a=>a.code===B);p("hFile").textContent=E,p("hWho").textContent=[t==null?void 0:t.code,((t==null?void 0:t.role)??(t==null?void 0:t.name)??"").replace(/_/g," "),t==null?void 0:t.sex,t==null?void 0:t.age].filter(Boolean).join(" · "),p("hAct").textContent=(e.headers.Situation??[])[0]??(e.headers.Activities??[])[0]??"not given (@Situation)";const n=p("hMor"),o=O.needMor+O.withMor;n.className="pill "+(O.needMor===0?"info":"warn"),n.textContent=O.withMor?`%mor: ${O.withMor} of ${o} lines`+(ge[E]?" · added in your browser":""):e.morDialect==="ud"?"%mor from Batchalign (UD)":"No %mor: morpheme counts need it",p("toReview").hidden=!bt(R[E]),p("toReview").textContent=ge[E]?"Check %mor again":"Check %mor";const s=gt(R[E]).filter(a=>a.sev==="e").length;p("hChk").textContent=s?`⚠ ${s} CHAT problem${s>1?"s":""}`:"✓ No CHAT errors found",p("hChk").className="pill "+(s?"warn":"ok"),p("hChk").title=s?"Click “Check the file” in the steps to see them":"";const r=p("spk");r.innerHTML=e.participants.map(a=>`<option value="${$(a.code)}"${a.code===B?" selected":""}>${$(a.code)} · ${$((a.role??a.name??"").replace(/_/g," "))}</option>`).join(""),p("winUnit").textContent=`of ${O.total} counted`,p("winUnit").title="Utterances left out of MLU (xxx, yyy, www) do not take a place, as with CLAN's +z switch."}const Ct=()=>{const e=(O.t.languages[0]??"").toLowerCase();return e===""||e.startsWith("en")};function Ws(e,t){if(e.status!=="counted"){const o={retraced:"repeated or revised",filler:"filler",event:"sound or event",fragment:"fragment",unintelligible:"unclear",omitted:"omitted word",pause:"pause",code:"code"}[e.status]??"";return e.status==="pause"||e.status==="code"?`<span class="tk out" title="Not counted: ${o}"><u>${$(e.display)}</u></span>`:`<span class="tk out" title="Not counted: ${o}"><u>${$(e.display)}</u><small>${o}</small></span>`}const n=$(e.display);if(t==="morph"){const o=e.segments.length>1?e.segments.join("+"):e.morphemes!=null?String(e.morphemes):"";return`<span class="tk"><u>${n}</u><small>${$(o)}</small></span>`}return t==="class"&&e.lexClass?`<span class="tk cls" style="--c:${we[e.lexClass]??we.other}" title="${$(e.lexClass)}"><u>${n}</u><small>${$(As[e.lexClass]??e.lexClass)}</small></span>`:t==="brown"&&e.browns.length?`<span class="tk bm" title="Brown's: ${$(e.browns.join(", "))}"><u>${n}</u><small>${$(e.browns.map(o=>Bs[o]??o).join(", "))}</small></span>`:`<span class="tk"><u>${n}</u></span>`}function Fs(e,t,n){return n?e.replace(/<\/span>$/,`<i class="m">${t.morRaw?$(t.morRaw):"&nbsp;"}</i></span>`):e}function Ke(){var f;const e=p("optOther").checked,t=p("optMor").checked,n=Ds();let o=!1;const s=n==="clause"||n==="arg"?oe():null,r=n==="ipsyn"?Ve.get(We()):void 0,a=r!=null&&r.data?pn(r.data):null,d=`<div class="utt" style="padding-block:2px"><span class="n">#</span><span class="note" style="font-size:12px">Who</span><span class="note" style="font-size:12px">What was said</span><span class="cnt"><small>${{morph:"morphemes",clause:"clauses",arg:"verbs",ipsyn:"IPSyn items"}[n]??"words"}</small></span></div>`;p("txHead").innerHTML=d,p("tx").innerHTML=O.rows.map(m=>{if(m.gem)return`<div class="gem">${$(m.gem)}</div>`;if(m.speaker!==B)return e?`<div class="utt oth"><span class="n">${m.ord}</span><span class="sp">*${$(m.speaker)}:</span><div class="toks">${$(m.tokens.map(T=>T.display).join(" "))} ${$(m.terminator)}</div><span class="cnt"></span></div>`:"";let C=n==="morph"?m.morphemes:m.words,b=()=>null,v="";if(n==="clause"||n==="arg"){const T=s==null?void 0:s.rows.get(m.ord);if(T!=null&&T.its){const S=I=>T.its.find(P=>P.i===I);n==="clause"?(C=T.cl.length,b=(I,P)=>{const N=T.cl.find(k=>T.tok[P].includes(k.i));return N?`<span class="tk syn c-${N.kind}" title="${$(it[N.kind])}"><u>${$(I.display)}</u><small>${Js[N.kind]}</small></span>`:null}):(C=T.vb.length,b=(I,P)=>{const N=T.vb.find(L=>T.tok[P].includes(L.i));if(N)return`<span class="tk syn a-verb" title="${$(lt[N.frame])}${N.subj?"":", no subject"}"><u>${$(I.display)}</u><small>${ct[N.frame]}${N.subj?"":" · no subj"}</small></span>`;const k=T.tok[P].map(S).find(L=>L&&T.vb.some(F=>F.i===L.head)&&["SUBJ","NSUBJ","NSUBJ-PASS","OBJ","OBJ2","IOBJ"].includes(L.rel));if(k){const L=/SUBJ/.test(k.rel)?"subj":k.rel==="OBJ"?"obj":"obj 2";return`<span class="tk syn a-arg" title="${L==="subj"?"subject":L==="obj"?"object":"second object"}"><u>${$(I.display)}</u><small>${L}</small></span>`}return null})}else C=null}if(n==="ipsyn"){C=null;const T=a==null?void 0:a.get(m.ord);T&&(C=T.length,v=T.map(S=>`<span class="ipb">${$(S)}</span>`).join(""))}const w=m.inWindow&&!o?(o=!0,' id="winStart"'):"",g=(T,S)=>Fs(T.status==="counted"&&b(T,S)||Ws(T,n),T,t&&!!m.mor);return`<div class="utt${m.why&&n!=="ipsyn"?" ex":""}" data-ord="${m.ord}"${w}><span class="n">${m.ord}</span><span class="sp">*${$(m.speaker)}:</span><div class="toks">${m.tokens.map(g).join("")}<span class="tk">${$(m.terminator)}</span>${v}</div><span class="cnt">${m.why&&n!=="ipsyn"||C==null?"–":C}</span>${m.why?`<div class="why">${$(m.why)}</div>`:""}${t&&m.mor&&!m.tokens.some(T=>T.morRaw)?`<div class="mor">%mor: ${$(m.mor)}</div>`:""}</div>`}).join("");const u={plain:"The words as transcribed. Struck-through material is not counted.",morph:"Each word shows how many morphemes it adds, read from %mor (run+ing = 2). The right-hand column is the line total.",class:"Each word is underlined in its class color, read from %mor.",brown:"Highlighted words carry one of Brown's 14 morphemes.",ipsyn:"Lines that earned IPSyn points show the item codes after them. Click an example on the right to jump to its line.",clause:"Each verb that heads a clause is marked with its kind of clause, read from %gra. The right-hand column is the number of clauses.",arg:"Each main verb shows what is attached to it (V+O = verb with an object), and its subject and objects are marked, read from %gra."};p("viewNote").textContent=((f=O.r)==null?void 0:f.mlu.morphemes)==null&&(n==="morph"||n==="class"||n==="brown"||n==="ipsyn")?"This view needs %mor. Add it with the button at the top, or run MOR in CLAN.":(n==="clause"||n==="arg")&&!oe().hasGra?"This view needs %gra. See the panel on the right.":u[n];const i=new Set(O.rows.filter(m=>m.inWindow&&!m.why).flatMap(m=>m.tokens).map(m=>m.lexClass).filter(Boolean)),h=m=>`<span style="--c:${we[m]}"><i></i>${$(m)}</span>`,c=(m,C)=>{const b=C.filter(v=>i.has(v));return b.length?`<div class="lg"><b>${m}</b>${b.map(h).join("")}</div>`:""};p("legend").innerHTML=n==="class"?c("Content words",Je)+c("Function words",je)+c("Other",Object.keys(we).filter(m=>!Je.includes(m)&&!je.includes(m))):""}function Dt(e,t,n){const o=Math.min(2.4,t.lo-.2,n-.2),s=Math.max(5,t.hi+.3,n+.3),r=a=>12+(a-o)/(s-o)*376;return`<svg viewBox="0 0 400 58" style="width:100%;max-width:520px;height:58px;display:block" role="img" aria-label="${J(n)} against the reference range ${t.lo} to ${t.hi}">
  <line x1="12" x2="388" y1="24" y2="24" stroke="var(--line)" stroke-width="6" stroke-linecap="round"/>
  <rect x="${r(t.lo)}" y="18" width="${r(t.hi)-r(t.lo)}" height="12" rx="6" fill="var(--slot)"/>
  <line x1="${r(t.mean)}" x2="${r(t.mean)}" y1="14" y2="34" stroke="var(--accent)" stroke-width="2"/>
  <circle cx="${r(n)}" cy="24" r="8" fill="var(--accent)" stroke="var(--panel)" stroke-width="3"/>
  <g style="font-size:12px;fill:var(--muted)"><text x="${r(t.lo)}" y="50" text-anchor="middle">${t.lo.toFixed(2)}</text><text x="${r(t.mean)}" y="50" text-anchor="middle">mean ${t.mean}</text><text x="${r(t.hi)}" y="50" text-anchor="middle">${t.hi.toFixed(2)}</text>
  <text x="${r(n)}" y="10" text-anchor="middle" style="fill:var(--ink);font-weight:600">${J(n)}</text></g></svg>
  <p class="note" style="margin-top:0">Reference: KIDEVAL database, SALT toy play, ages ${e.label}, ${e.n} typically developing children. Shaded = their range; line = their mean.</p>`}const Ht=()=>{const e=O.t.participants.find(n=>n.code===B);return`<p class="note">No age reference shown: ${/target_child/i.test((e==null?void 0:e.role)??(e==null?void 0:e.name)??"")?O.ageMonths==null?"the child’s age is missing from the @ID line.":"reference values are built in for ages 2;8–3;0, 3;0–3;5 and 3;9–4;0 so far.":"reference values are for target children only."}</p>`},Jt=(e,t)=>`<details class="fold"><summary>${e}</summary><div>${t}</div></details>`,V=(e,t="How is this calculated?")=>{const n=Ss(e);return Jt(t,n.how)+Jt("Same thing in CLAN",`<code>${$(an(n,B,E))}</code><p>${n.clanNote}</p>`)},ce=()=>`<div class="callout warn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3 2 21h20z"/><path d="M12 10v5M12 18h.01"/></svg><div><b>This needs a %mor tier.</b> ${Ct()?'Sample Lab can add it on this computer in about a second.</div><button class="btn p sm" data-stage="tag">Add %mor</button></div>':"Run MOR in CLAN for this language, then open the tagged file.</div></div>"}`;function qs(){const e={};return me.forEach(t=>e[t]=[]),O.rows.filter(t=>t.inWindow).forEach(t=>t.tokens.forEach(n=>n.browns.forEach(o=>{var s;return(s=e[o])==null?void 0:s.push(n.surface)}))),e}const Ge={overview:()=>{const e=O.r;if(!e)return"<p>No utterances for this speaker.</p>";const t=e.totals.analyzedUtterances,n=e.mlu.morphemes,o=e.mlu.words,s=O.band,r=e.browns?me.filter(h=>e.browns[h]>0).length:null,a=e.totals.types,l=e.totals.tokens,d=[...new Set(O.overReg)],i=`A language sample was collected during ${(O.t.headers.Situation??[])[0]||"a play session"} (${O.inWindow} utterances by ${B}; ${t} analyzable). `+(n!=null?`Mean length of utterance was ${J(n)} morphemes (${J(o)} words)${s?`, ${nt(n,s.mlu)} of typically developing children aged ${s.label} in the KIDEVAL reference group (mean ${s.mlu.mean}, range ${s.mlu.lo}–${s.mlu.hi.toFixed(2)})`:""}. `:`Mean length of utterance was ${J(o)} words. `)+`${a} different words were used in ${l} words.`+(r!=null?` ${r} of Brown's 14 grammatical morphemes were observed (${me.filter(h=>e.browns[h]>0).join(", ")})${d.length?`; past tense was over-regularized (${d.join(", ")})`:""}.`:"")+(t<50?`

Because the sample is short (fewer than 50 utterances), these results should be confirmed with a longer sample.`:"");return`${t<50?`<div class="callout warn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3 2 21h20z"/><path d="M12 10v5M12 18h.01"/></svg><div><b>Small sample: ${t} utterances counted.</b> Most protocols use at least 50. Treat these numbers as a rough picture only.</div></div>`:`<div class="callout ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12l4 4L19 6"/></svg><div><b>${t} utterances counted</b>, enough for the usual 50-utterance protocols.</div></div>`}
  ${n==null&&e.totals.analyzedUtterances?ce():""}
  <p>${O.total} ${$(B)} utterances can be counted in this file${O.left?` (${O.left} more ${O.left>1?"are":"is"} left out: unclear words or no words)`:""}${O.inWindow<O.total?`; the sample window uses counted utterances ${O.from}–${O.to}`:""}. Lines that are not counted are struck through on the left. Click a number below to see how it is counted.</p>
  <div class="tiles two">
   <button class="tile" data-go="mlu"><div class="l">MLU, morphemes</div><div class="v">${J(n)}</div><div class="s">${n==null?"needs %mor":s?nt(n,s.mlu)+" for "+s.label:"no age reference"}</div></button>
   <button class="tile" data-go="mluw"><div class="l">MLU, words</div><div class="v">${J(o)}</div><div class="s">${s&&o!=null?nt(o,s.mluw)+" for "+s.label:"no age reference"}</div></button>
   <button class="tile" data-go="words"><div class="l">Different words</div><div class="v">${a}</div><div class="s">of ${l} words</div></button>
   <button class="tile" data-go="browns"><div class="l">Brown's morphemes used</div><div class="v">${r==null?"–":r+" of 14"}</div><div class="s">${r==null?"needs %mor":d.length?O.overReg.length+" over-regularized past":"no over-regularized past"}</div></button>
  </div>
  <h3>Draft summary for your report</h3>
  <p class="note">Written from the numbers. Edit it, then copy it into your report.</p>
  <textarea id="draft" aria-label="Draft summary" style="width:100%;min-height:170px;border:1px solid var(--border);border-radius:10px;padding:12px 14px;background:var(--panel);line-height:1.55;font-size:15px;resize:vertical">${$(i)}</textarea>
  <div class="btns"><button class="btn p sm" id="copyDraft">Copy text</button><button class="btn s sm" id="dlCsv">Spreadsheet (CSV)</button></div>`},mlu:()=>{var o,s;const e=O.r;if(!e)return"";if(e.mlu.morphemes==null)return ce()+V("mlu");const t=e.mlu.morphemeUtterances,n=Math.round(e.mlu.morphemes*t);return`<div class="big">${J(e.mlu.morphemes)}<small>morphemes per utterance</small></div>
  <p><span class="formula">${n} morphemes ÷ ${t} utterances = ${J(e.mlu.morphemes)}</span>The transcript is showing morphemes: each line's total is in the right-hand column, and those totals add up to ${n}. Struck-through lines and words are not counted.</p>
  <p class="note">SD ${J(e.mlu.sdMorphemes)}; shortest ${((o=e.mlu.rangeMorphemes)==null?void 0:o[0])??"–"}, longest ${((s=e.mlu.rangeMorphemes)==null?void 0:s[1])??"–"} morphemes. MLU5 (mean of the 5 longest) ${J(e.mlu.mlu5Morphemes)}.</p>
  ${O.band?Dt(O.band,O.band.mlu,e.mlu.morphemes):Ht()}
  ${V("mlu")}`},mluw:()=>{var o,s;const e=O.r;if(!e)return"";const t=e.totals.analyzedUtterances,n=Math.round((e.mlu.words??0)*t);return`<div class="big">${J(e.mlu.words)}<small>words per utterance</small></div>
  <p><span class="formula">${n} words ÷ ${t} utterances = ${J(e.mlu.words)}</span>The transcript column now counts words. A contraction such as <i>it's</i> is one word here but two morphemes in MLU.</p>
  <p class="note">SD ${J(e.mlu.sdWords)}; shortest ${((o=e.mlu.rangeWords)==null?void 0:o[0])??"–"}, longest ${((s=e.mlu.rangeWords)==null?void 0:s[1])??"–"} words.</p>
  ${O.band&&e.mlu.words!=null?Dt(O.band,O.band.mluw,e.mlu.words):Ht()}
  ${V("mluw")}`},words:()=>{const e=O.r;if(!e)return"";const t=O.vocab,n=e.diversity;return`<div class="big">${e.totals.types}<small>different words of ${e.totals.tokens}</small></div>
  <p>Type-token ratio ${J(e.totals.tokens?e.totals.types/e.totals.tokens:null)}. Different-word counts depend on sample length, so compare them only between samples of the same length, or use VOCD below.</p>
  ${V("words","How is this counted?")}
  <h3>Vocabulary diversity (VOCD)</h3>
  ${t.vocd!=null?`<div class="big" style="font-size:32px">${t.vocd.toFixed(1)}<small>D, from ${t.n} ${t.basis==="lemmas"?"%mor stems":"words"}</small></div>
  <p>Higher D means more varied vocabulary. Unlike different words, D does not grow just because the sample is longer.${t.basis==="words"?" <b>Computed on word forms</b> because this file has no %mor; CLAN’s vocd uses %mor stems, so its D will be lower. Add %mor to match CLAN.":""}${n.mattr!=null?` A second length-independent measure, MATTR (average type-token ratio in every 50-word stretch), is ${J(n.mattr)}.`:""}</p>`:`<p class="note">VOCD needs at least 50 words; this sample has ${t.n}.</p>`}
  ${V("vocd")}
  <h3>Every word, most frequent first</h3><div class="mini">${e.wordFreq.map(([o,s])=>`<span><b>${$(o)}</b>${s}</span>`).join("")}</div>`},browns:()=>{const e=O.r;if(!e)return"";if(!e.browns)return ce();const t=qs(),n=me.filter(s=>e.browns[s]>0).length,o=[...new Set(O.overReg)];return`<div class="big">${n}<small>of 14 seen at least once</small></div>
  <p>The transcript highlights each one. Seeing a form once is not mastery: Brown used 90% use in the contexts that require it.</p>
  <table class="data"><thead><tr><th>Morpheme</th><th class="num">Uses</th><th>Examples</th></tr></thead><tbody>
  ${me.map(s=>`<tr${e.browns[s]?"":' class="out"'}><td>${$(s)}</td><td class="num">${e.browns[s]||"–"}</td><td>${$([...new Set(t[s])].slice(0,6).join(", "))}</td></tr>`).join("")}</tbody></table>
  ${o.length?`<p class="note">Over-regularized past: ${$(o.join(", "))}. Check how %mor codes them: they count as past tense attempts.</p>`:""}
  ${V("browns","How is this counted?")}`},classes:()=>{const e=O.r;if(!e)return"";if(!e.lexClasses)return ce();const t=e.lexClasses,n=t.reduce((a,l)=>a+l[1],0),o=Math.max(1,...t.map(a=>a[1])),s=a=>a.map(([l,d])=>`<div class="bar" style="--c:${we[l]??we.other}"><span>${$(l)}</span><span class="t"><i style="width:${d/o*100}%"></i></span><span class="k">${d}</span></div>`).join(""),r=(a,l)=>{if(!l.length)return"";const d=l.reduce((u,i)=>u+i[1],0);return`<h4 class="grp">${a} <span class="note">${d} words, ${Math.round(d/n*100)}%</span></h4><div class="bars">${s(l)}</div>`};return`<h3>Words by class (${n} words in counted utterances)</h3>
  ${r("Content words (open class)",t.filter(a=>Je.includes(a[0])))}
  ${r("Function words (closed class)",t.filter(a=>je.includes(a[0])))}
  ${r("Other",t.filter(a=>!Je.includes(a[0])&&!je.includes(a[0])))}
  ${V("classes","How is this counted?")}`}},Ie='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3 2 21h20z"/><path d="M12 10v5M12 18h.01"/></svg>';let Fe=!1;const gn=()=>oe().d==="ud"?`<div class="callout warn">${Ie}<div><b>This needs a %gra tier.</b> Add %mor again with Stanza set to <i>Full</i>, which also writes %gra, or choose MOR.</div><button class="btn p sm" data-stage="tag">Add %mor and %gra</button></div>`:`<div class="callout warn">${Ie}<div><b>This needs a %gra tier</b> (grammatical relations). ${Ct()?'Sample Lab can add it from %mor with CLAN’s MEGRASP in a few seconds.</div><button class="btn p sm" id="addGra"'+(Fe?" disabled":"")+">"+(Fe?"Adding %gra…":"Add %gra")+"</button></div>":"Run MEGRASP in CLAN, then open the file again.</div></div>"}`;function Tt(){const e=oe();return O.rows.filter(t=>!t.gem&&t.speaker===B&&t.inWindow&&!t.why).map(t=>({r:t,s:e.rows.get(t.ord)})).filter(t=>{var n;return(n=t.s)==null?void 0:n.its})}const zs=e=>{const t=O.rows.find(n=>n.ord===e);return t?t.tokens.filter(n=>n.status==="counted").map(n=>n.display).join(" "):""},yt=(e,t=zs(e))=>`<button class="ex" data-jump="${e}" title="Show line ${e}"><b>${e}</b> ${$(t)}</button>`,wn=(e,t)=>t?Math.round(e/t*100)+"%":"–";Ge.clauses=()=>{var u;const e=oe();if(!((u=O.r)!=null&&u.mlu.morphemes)&&!e.hasGra)return ce();if(!e.hasGra)return gn()+V("clauses","How is this counted?");const t=Tt(),n=t.length;if(!n)return"<p>No utterances with %gra in the sample window.</p>";const o=Object.keys(it),s={},r={};o.forEach(i=>{s[i]=0,r[i]=[]});let a=0;const l=[0,0,0,0];for(const{r:i,s:h}of t){a+=h.cl.length,l[Math.min(3,h.cl.length)]++;for(const c of h.cl)s[c.kind]++,r[c.kind].includes(i.ord)||r[c.kind].push(i.ord)}const d=l[2]+l[3];return`<div class="big">${J(a/n)}<small>clauses per utterance (clause density)</small></div>
  <p><span class="formula">${a} clauses ÷ ${n} utterances = ${J(a/n)}</span>Each verb that heads a clause is marked in the transcript. ${d} utterances (${wn(d,n)}) have two or more clauses, that is, they are complex sentences.</p>
  ${e.bad?`<p class="note">${e.bad} utterances were skipped because their %mor and %gra do not line up. Add %gra again after editing %mor.</p>`:""}
  <table class="data"><thead><tr><th>Kind of clause</th><th class="num">Count</th><th>Examples</th></tr></thead><tbody>
  ${o.map(i=>`<tr${s[i]?"":' class="out"'}><td><span class="sw c-${i}"></span>${$(it[i])}</td><td class="num">${s[i]||"–"}</td><td>${i==="main"?"":r[i].slice(0,3).map(h=>yt(h)).join("")}</td></tr>`).join("")}</tbody></table>
  <h4 class="grp">Utterances by number of clauses</h4>
  <div class="bars">${["none (no verb)","one","two","three or more"].map((i,h)=>`<div class="bar" style="--c:var(--accent)"><span>${i}</span><span class="t"><i style="width:${l[h]/Math.max(1,...l)*100}%"></i></span><span class="k">${l[h]}</span></div>`).join("")}</div>
  ${V("clauses","How is this counted?")}`};Ge.args=()=>{var u;const e=oe();if(!((u=O.r)!=null&&u.mlu.morphemes)&&!e.hasGra)return ce();if(!e.hasGra)return gn()+V("args","How is this counted?");const t=Tt(),n=Object.keys(lt),o={};n.forEach(i=>o[i]=0);const s=new Map;let r=0,a=0;for(const{r:i,s:h}of t)for(const c of h.vb){r++,o[c.frame]++,c.subj&&a++;const f=s.get(c.lemma)??{n:0,f:{},ord:i.ord};f.n++,f.f[c.frame]=(f.f[c.frame]??0)+1,s.set(c.lemma,f)}if(!r)return"<p>No main verbs in the sample window.</p>"+V("args","How is this counted?");const l=Math.max(1,...n.map(i=>o[i])),d=[...s.entries()].sort((i,h)=>h[1].n-i[1].n||i[0].localeCompare(h[0]));return`<div class="big">${r}<small>main verbs, ${s.size} different</small></div>
  <p>Each verb in the transcript shows what it takes: V = no object, V+O = one object, V+O+O = two objects, V+clause = a clause as its complement. ${a} of ${r} verbs (${wn(a,r)}) have an overt subject; the rest are mostly imperatives, or subjects left out.</p>
  <h4 class="grp">Verbs by what they take</h4>
  <div class="bars">${n.map(i=>`<div class="bar" style="--c:var(--accent)"><span>${ct[i]} <span class="note">${$(lt[i])}</span></span><span class="t"><i style="width:${o[i]/l*100}%"></i></span><span class="k">${o[i]}</span></div>`).join("")}</div>
  <h4 class="grp">Every verb, most frequent first</h4>
  <table class="data"><thead><tr><th>Verb</th><th class="num">Uses</th><th>Frames</th><th>First use</th></tr></thead><tbody>
  ${d.map(([i,h])=>`<tr><td>${$(i)}</td><td class="num">${h.n}</td><td>${n.filter(c=>h.f[c]).map(c=>`${ct[c]}${h.f[c]>1?" ×"+h.f[c]:""}`).join(", ")}</td><td>${yt(h.ord,"")}</td></tr>`).join("")}</tbody></table>
  ${V("args","How is this counted?")}`};Ge.ipsyn=()=>{var r;const e=oe();if(!((r=O.r)!=null&&r.mlu.morphemes))return ce()+V("ipsyn");if(e.d==="ud")return`<div class="callout warn">${Ie}<div><b>IPSyn needs %mor from MOR.</b> CLAN’s IPSyn rules are written for MOR’s tags, and this %mor came from Stanza. Add %mor again with MOR to score IPSyn.</div><button class="btn p sm" data-stage="tag">Add %mor with MOR</button></div>`+V("ipsyn");if(O.total<50)return`<div class="callout warn">${Ie}<div><b>IPSyn needs 50 utterances.</b> It scores 50 different, complete utterances, and ${$(B)} has ${O.total} countable utterances in this file.</div></div>`+V("ipsyn");const t=Hs();if(t.st==="run")return'<p class="note">Scoring with CLAN’s IPSyn…</p>';if(t.st==="err"||!t.data||t.data.total==null)return`<div class="callout warn">${Ie}<div><b>IPSyn could not score this file.</b> ${t.err?$(t.err):`CLAN found fewer than 50 different, complete ${$(B)} utterances to score.`}</div></div>`+V("ipsyn");const n=t.data;pn(n);const o=a=>n.rules.filter(l=>l.code.startsWith(a)).length*2,s=dt.map(([a,l])=>{const d=n.rules.filter(u=>u.code.startsWith(a));return`<h4 class="grp">${l} <span class="note">${n.sub[a]??0} of ${o(a)}</span></h4>
  <table class="data ips"><tbody>${d.map(u=>`<tr${u.score?"":' class="out"'}><td class="code">${$(u.code)}</td><td>${$(u.name)}${u.from.length?`<div class="note">credited from ${$(u.from.join(", "))}</div>`:""}</td><td class="num"><span class="pts" aria-label="${u.score} points">${"●".repeat(u.score)}${"○".repeat(2-u.score)}</span></td><td>${[...new Set(u.points.map(i=>i.ord).filter(i=>i!=null))].map(i=>yt(i)).join("")}</td></tr>`).join("")}</tbody></table>`}).join("");return`<div class="big">${n.total}<small>IPSyn total, of ${n.rules.length*2} possible</small></div>
  <p>Scored by CLAN’s IPSyn on the first 50 different, complete ${$(B)} utterances (the sample window does not apply). Each item earns 1 point for one example and 2 for two different ones. Lines that earned points show the item codes in the transcript.</p>
  <div class="tiles four">${dt.map(([a,l])=>`<div class="tile"><div class="l">${l}</div><div class="v">${n.sub[a]??0}</div><div class="s">of ${o(a)}</div></div>`).join("")}</div>
  ${s}
  ${V("ipsyn")}`};function Qe(){var n,o,s;p("rbody").innerHTML=Ge[le]();const e=Ms(le);hn[e[0]]=le,document.querySelectorAll("#rtabs button").forEach(r=>r.setAttribute("aria-selected",String(r.dataset.g===e[0])));const t=p("rsub");t.hidden=e[2].length<2,t.innerHTML=e[2].map(([r,a,l])=>`<button role="tab" data-t="${r}" aria-selected="${r===le}">${$(a)}${l?l.split(" ").map(d=>`<i class="tier">${d}</i>`).join(""):""}</button>`).join(""),t.querySelectorAll("button").forEach(r=>r.addEventListener("click",()=>ut(r.dataset.t))),document.querySelectorAll("#rbody [data-jump]").forEach(r=>r.addEventListener("click",()=>{const a=document.querySelector(`#tx [data-ord="${r.dataset.jump}"]`);a&&(a.scrollIntoView({block:"center",behavior:"smooth"}),a.classList.remove("flash"),a.offsetWidth,a.classList.add("flash"))})),(n=p("addGra"))==null||n.addEventListener("click",()=>{const r=E,a=R[r];Fe=!0,Qe(),sn(a).then(l=>{R[r]===a&&(R[r]=l.cha.replace(/\n$/,a.endsWith(`
`)?`
`:""),Se=null)}).catch(()=>{}).finally(()=>{Fe=!1,E===r&&_e()})}),document.querySelectorAll("#rbody [data-go]").forEach(r=>r.addEventListener("click",()=>ut(r.dataset.go))),(o=p("copyDraft"))==null||o.addEventListener("click",r=>{var a;(a=navigator.clipboard)==null||a.writeText(p("draft").value),r.target.textContent="Copied"}),(s=p("dlCsv"))==null||s.addEventListener("click",_s),document.querySelectorAll("#rbody [data-stage]").forEach(r=>r.addEventListener("click",()=>{ze.delete(E),se="tag",Ee(),window.scrollTo(0,0)}))}function ut(e){le=e,Ke(),Qe()}function Ye(e,t,n="text/plain"){const o=document.createElement("a");o.href=URL.createObjectURL(new Blob([t],{type:n})),o.download=e,document.body.append(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),1e3)}function _s(){var s,r,a;const e=O.r;if(!e)return;const t=l=>`"${String(l??"").replace(/"/g,'""')}"`,n=[["File",E],["Speaker",B],["Utterances in window",O.inWindow],["Utterances counted",e.totals.analyzedUtterances],["MLU morphemes",(s=e.mlu.morphemes)==null?void 0:s.toFixed(3)],["MLU words",(r=e.mlu.words)==null?void 0:r.toFixed(3)],["Different words",e.totals.types],["Total words",e.totals.tokens],...me.map(l=>{var d;return[`Brown's: ${l}`,((d=e.browns)==null?void 0:d[l])??""]})];if(oe().hasGra){const l=Tt(),d=l.reduce((i,h)=>i+h.s.cl.length,0),u=l.flatMap(i=>i.s.vb);n.push(["Clause density",l.length?(d/l.length).toFixed(3):""],["Main verbs",u.length],["Different main verbs",new Set(u.map(i=>i.lemma)).size])}const o=Ve.get(We());((a=o==null?void 0:o.data)==null?void 0:a.total)!=null&&n.push(["IPSyn total",o.data.total],...dt.map(([l,d])=>[`IPSyn ${d}`,o.data.sub[l]??""])),Ye(E.replace(/\.\w+$/,"")+"-sample-lab.csv",n.map(([l,d])=>`${t(l)},${t(d)}`).join(`
`),"text/csv")}document.querySelectorAll("#rtabs button").forEach(e=>e.addEventListener("click",()=>{const t=un.find(n=>n[0]===e.dataset.g);ut(t[2].length?hn[t[0]]??t[2][0][0]:t[0])}));["optOther","optMor"].forEach(e=>p(e).addEventListener("change",Ke));p("spk").addEventListener("change",e=>{B=e.target.value,Z={from:1,to:1/0},p("winSel").value="all",fn(),$t(),Xe()});p("toReview").addEventListener("click",()=>{se="tag",q=null,Ee(),window.scrollTo(0,0)});p("dlFile").addEventListener("click",()=>Ye(E,R[E]));const Pe=p("winSel");function $t(){const e=Pe.value==="custom";["winFrom","winTo","winApply"].forEach(t=>p(t).disabled=!e),e||(p("winFrom").value="1",p("winTo").value=String(Pe.value==="all"?O.total:Math.min(O.total,+Pe.value)))}function ht(e,t){Z={from:Math.max(1,e|0||1),to:t},fn(),Xe();const n=document.querySelector(".pane.tx"),o=p("winStart");n&&o&&(n.scrollTop+=o.getBoundingClientRect().top-n.getBoundingClientRect().top-80)}Pe.addEventListener("change",()=>{const e=Pe.value;$t(),e==="all"?ht(1,1/0):e!=="custom"?ht(1,+e):p("winFrom").focus()});p("winApply").addEventListener("click",()=>{const e=+p("winFrom").value,t=+p("winTo").value;ht(e,t>=e?t:e)});function Ze(){const e=p("ws");if(!e||e.offsetParent===null)return;if(innerWidth<=760){e.style.height="";return}const t=e.getBoundingClientRect().top+scrollY;e.style.height=Math.max(460,innerHeight-t)+"px"}addEventListener("resize",Ze);const X=p("plain");let Ot="";function be(){const e={code:p("fCode").value,age:p("fAge").value,sex:p("fSex").value,activity:p("fAct").value,other:p("fOther").value,otherCode:p("fOtherCode").value},{cha:t,html:n,problems:o,childLines:s}=$s(X.value,e);Ot=t,p("chaOut").innerHTML=n;const r=p("issues");if(r.innerHTML="",!o.length){const a=document.createElement("li");a.className="ok",a.textContent=`No problems found. ${s} child utterances so far; aim for at least 50.`,r.append(a)}o.forEach(a=>{const l=document.createElement("li"),d=document.createElement("span");if(d.textContent=a.msg,l.append(d),a.fix){const u=document.createElement("button");u.className="btn s sm",u.textContent=a.fix.label,u.addEventListener("click",()=>{X.value=a.fix.apply(X.value),be()}),l.append(u)}r.append(l)})}p("fOther").addEventListener("change",e=>{p("fOtherCode").value=e.target.value.split("|")[0],be()});X.addEventListener("input",be);document.querySelectorAll(".form input,.form select").forEach(e=>e.addEventListener("input",be));document.querySelectorAll(".tool").forEach(e=>e.addEventListener("click",()=>{const t=X.selectionStart,n=X.selectionEnd,o=e.dataset.ins;X.value=X.value.slice(0,t)+o+X.value.slice(n),X.focus(),X.selectionStart=X.selectionEnd=t+o.length,be()}));p("dlCha").addEventListener("click",()=>Ye("new-transcript.cha",Ot));p("toAnalyze").addEventListener("click",()=>{const e=dn("new-transcript.cha",Ot);cn.add(e),Ne(e)});p("anSamples").innerHTML=Ls.map(([e,t,n])=>`<button data-sample="${$(e)}">${$(t)}<small>${$(n)}</small></button>`).join("");document.querySelectorAll("#anSamples [data-sample]").forEach(e=>e.addEventListener("click",()=>Ne(e.dataset.sample)));const $e=new Set;let q=null,He=[];function St(){const e=R[E],t=bt(e),o=xe.has(E)?!t&&!ze.has(E)?1:2:0;p("tFile").textContent=E,[p("st0"),p("st1"),p("st2"),p("st3")].forEach((a,l)=>{a.classList.toggle("done",l<o),l===o?a.setAttribute("aria-current","step"):a.removeAttribute("aria-current")}),p("chkStep").hidden=o!==0,p("tagStep").hidden=o!==1,p("revStep").hidden=o!==2;const r=Ct();p("tagChoice").hidden=!r,p("tagGo").hidden=!r,p("tagNotEng").hidden=r,o===0&&Xs(),o===2&&fe()}p("st0").addEventListener("click",()=>{xe.delete(E),St()});p("st3").addEventListener("click",()=>{p("revStep").hidden||p("revDone").click()});function Xs(){const e=gt(R[E]),t=e.filter(r=>r.sev==="e").length,n=e.length-t;p("ckSummary").innerHTML=t?`<b>${t} problem${t>1?"s":""} to fix before analysis.</b> CLAN would stop at ${t>1?"these":"this"}, and the numbers could be wrong.${n?` There ${n>1?"are":"is"} also ${n} suggestion${n>1?"s":""}.`:""}`:`<b>No errors found.</b>${n?` ${n} suggestion${n>1?"s":""} below, which you can skip.`:""}`;const o=p("ckList");o.innerHTML="";for(const r of e){const a=document.createElement("li");a.innerHTML=`<span class="sev ${r.sev}">${r.sev==="e"?"Error":"Suggestion"}</span><div><b>${$(r.title)}</b><p>${$(r.help)}</p>${r.line?`<pre>${$(r.line)}</pre>`:""}</div>`,o.append(a)}p("ckGo").disabled=t>0,p("ckAnyway").hidden=t===0;const s=cn.has(E);p("ckBack").hidden=!s,p("ckHowWrite").hidden=!s,p("ckReopenL").hidden=s,p("ckHowFile").hidden=s}const bn=()=>{xe.add(E),mn(E),window.scrollTo(0,0)};p("ckGo").addEventListener("click",bn);p("ckAnyway").addEventListener("click",bn);p("ckReopen").addEventListener("change",async e=>{var n;const t=(n=e.target.files)==null?void 0:n[0];t&&(e.target.value="",Ne(await vt(t)))});p("tagGo").addEventListener("click",async()=>{var r,a;const e=E,t=p("tagGo"),n=p("tagMsg"),o=((r=document.querySelector("input[name=tagger]:checked"))==null?void 0:r.value)??"mor",s=((a=document.querySelector("input[name=udmode]:checked"))==null?void 0:a.value)==="full";t.disabled=!0,n.textContent=o==="ud"?"Loading the Stanza models (first time only), then tagging…":"Tagging…";try{const{cha:l,ms:d}=o==="ud"?await ps(R[e],u=>n.textContent=u,s):await us(R[e]);R[e]=l,ge[e]=d,wt.delete(e),n.textContent="",E===e&&(_e(),St(),window.scrollTo(0,0))}catch(l){n.textContent="Tagging failed: "+String(l.message??l)}finally{t.disabled=!1}});p("skipTag").addEventListener("click",()=>{ze.add(E),se="work",Ee()});function fe(){var d,u,i,h;He=xs(R[E]);const e=p("revAll").checked,t=p("revOnly").checked,n=He.filter(c=>c.speaker===B&&c.cells.length),o=n.reduce((c,f)=>c+f.cells.filter(m=>m.flag).length,0),s=n.reduce((c,f)=>c+f.cells.filter(m=>m.at>=0).length,0),r=ge[E]!=null?` %mor was added in ${(ge[E]/1e3).toFixed(1)} s.`:"";p("revSummary").innerHTML=`<b>${n.length} ${$(B)} lines, ${s} words tagged.</b>${r} ${o?`<b>${o}</b> ${o>1?"entries are":"entry is"} marked to check.`:"Nothing is marked to check, but a quick skim is still worth it."} <a href="#about/mor">How the tagging works</a>`;const a=He.filter(c=>c.cells.length&&(e||c.speaker===B)&&(!t||c.cells.some(f=>f.flag)||c.misaligned));p("revList").innerHTML=a.map(c=>{const f=c.cells.map(b=>b.at<0?`<span class="cell out" title="${b.retraced?"Repeated or revised: not counted":"No %mor entry"}"><b>${$(b.word)}</b><code>&nbsp;</code></span>`:`<button class="cell${b.flag?" flag":""}${$e.has(`${c.ord}:${b.at}`)?" edited":""}" data-u="${c.ord}" data-at="${b.at}" title="${$(b.flag??"Click to correct")}"><b>${$(b.word)}</b><code>${$(b.entry)}</code></button>`).join(""),m=q&&q.ord===c.ord?c.cells.find(b=>b.at===q.at):null,C=m?`<div class="editor"><label class="note" for="edIn">%mor for <b>${$(m.word)}</b></label><input id="edIn" value="${$(m.entry)}" spellcheck="false" autocomplete="off">
      <button class="btn p sm" id="edSave">Save</button>${rt(m.entry)?`<button class="btn s sm" id="edSwap">Change to ${$(rt(m.entry).match(/(cop|aux)\|be/)[1]==="aux"?"auxiliary":"copula")}</button>`:""}<button class="btn s sm" id="edCancel">Cancel</button>
      <p id="edMsg">${$(m.flag??"")}</p></div>`:"";return`<div class="ru${c.speaker===B?"":" oth"}"><span class="n">${c.ord}</span><span class="sp">*${$(c.speaker)}:</span><div class="cells">${f}</div>${c.misaligned?'<div class="msg">This %mor line does not line up with the words, so it is left out of morpheme counts. Fix it in CLAN, or edit the file and open it again.</div>':""}${C}</div>`}).join("")||'<p class="note">No lines to show.</p>',p("revEdits").textContent=$e.size?`${$e.size} correction${$e.size>1?"s":""} made`:"",document.querySelectorAll("#revList button.cell").forEach(c=>c.addEventListener("click",()=>{q={ord:+c.dataset.u,at:+c.dataset.at},fe();const f=p("edIn");f==null||f.focus(),f==null||f.select()}));const l=c=>{if(!q)return;const f=He.find(C=>C.ord===q.ord),m=c.trim().replace(/\s+/g,"");if(!/^[^|~\s]+\|[^|\s]/.test(m)){p("edMsg").textContent="An entry looks like part-of-speech|word, for example n|dog-PL or aux|be&3S.";return}if(m!==f.items[q.at]){R[E]=Ns(R[E],f,q.at,m),$e.add(`${f.ord}:${q.at}`),_e();const C=E,b=R[C];/^%gra:/m.test(b)&&!/^%mor:.*\|\S*-(Fin|Inf|Part)/m.test(b)&&sn(b).then(v=>{R[C]===b&&(R[C]=v.cha.replace(/\n$/,b.endsWith(`
`)?`
`:""))}).catch(()=>{})}q=null,fe()};(d=p("edSave"))==null||d.addEventListener("click",()=>l(p("edIn").value)),(u=p("edSwap"))==null||u.addEventListener("click",()=>l(rt(p("edIn").value)??p("edIn").value)),(i=p("edCancel"))==null||i.addEventListener("click",()=>{q=null,fe()}),(h=p("edIn"))==null||h.addEventListener("keydown",c=>{c.key==="Enter"&&l(c.target.value),c.key==="Escape"&&(q=null,fe())})}["revAll","revOnly"].forEach(e=>p(e).addEventListener("change",()=>{q=null,fe()}));p("revDl").addEventListener("click",()=>Ye(E,R[E]));p("revDone").addEventListener("click",()=>{wt.add(E),se="work",_e(),Ee(),window.scrollTo(0,0)});p("aboutMeasures").innerHTML=rn.map(e=>`<tr><td><b>${e.label}</b></td><td>${e.how}</td><td><code>${$(an(e,"CHI","file.cha"))}</code><br><span class="note">${e.clanNote}</span></td></tr>`).join("");be();ln();
