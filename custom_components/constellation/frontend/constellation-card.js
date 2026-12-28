/* Constellation dashboard card. MIT License. */
function mu(i){let e=new DataView(i);return Float32Array.from({length:i.byteLength>>1},(t,n)=>e.getInt16(n*2,!0)/32768)}function gu(i){let e=!1,t=!1,n=!1,r=!1,s=!1,o=!1,a=!1,l,c,h=null;function p(){let u=null;e&&!t?u="connecting":e&&!n&&r?u="hearing":e&&!n&&o?u="speaking":e&&!n&&a?u="working":e&&!n&&s?u="thinking":e&&(u="ready"),u!==h&&(h=u,i(h))}function d(u){clearTimeout(l),s=u,u&&(l=setTimeout(()=>{s=!1,p()},1e4))}return{start(){e=!0,t=n=r=o=a=!1,d(!1),p()},live(){!e||t||(t=n=!0,c=setTimeout(()=>{n=!1,p()},1500),p())},setHearing(u){e&&d(r&&!u),r=u,p()},setSpeaking(u){u&&d(!1),o=u,p()},setWorking(u){e&&a&&!u&&!o&&d(!0),a=u,p()},end(){clearTimeout(c),d(!1),e=!1,p()},get phase(){return h}}}function wu(i,e){return i<40||e<2?null:Math.min(24,Math.max(9,i/e))}function Tv(i,e,t){let n=wu(e,t);return n===null?i:i+(n-i)*.3}function Ev(i,e,t,n){let r=t+i/e;return n===null?r:Math.min(r,n)}var Pv=(i,e)=>Math.max(e,i-1.1);function yu(i){let e=15,t=null,n=[],r;function s(p){let{start:d,seconds:u,chars:f,done:y}=p.reply;if(d===null)return 1/0;let m=y&&f!==null?wu(f,u):null;return Pv(Ev(p.at,m??e,d,y?d+u:null),d)}function o(p,d,u){p.learned||(p.learned=!0,e=Tv(e,d,u))}function a(){t?.done&&t.chars!==null&&o(t,t.chars,t.seconds),c()}function l(p){let{start:d,seconds:u,text:f}=p;if(d===null)return;let y=Math.min(i.now()-d,u),m=f/u;y>0&&m>=9&&m<=24&&o(p,m*y,y)}function c(){clearTimeout(r);let p=i.now()+1e-6,d=n.filter(f=>s(f)<=p);n=n.filter(f=>!d.includes(f));for(let{what:f}of d.sort((y,m)=>s(y)-s(m)))i.show(f);let u=Math.min(...n.map(s));u<1/0&&(r=setTimeout(c,Math.max(20,(u-p)*1e3)))}function h(){let p=t;p&&(p.done=!0,a(),p.start===null&&(n=n.filter(d=>d.reply!==p))),t={start:null,seconds:0,text:0,chars:null,done:!1,learned:!1},c()}return{begin:h,get between(){return!t||t.chars!==null},sound(p,d){t&&(t.start=p-t.seconds,t.seconds+=d,c())},text(p){t&&(t.text+=p)},add(p,d){!t||n.length>=100||(n.push({what:p,at:d,reply:t}),c())},complete(p){t&&(t.chars=p,a())},finish(){t&&(t.done=!0,a())},clear(){t&&l(t),clearTimeout(r),n=[],t=null},get rate(){return e}}}var Rv=/[\p{L}\p{N}'’‘ʼ`]/u,Cv=/[.;:!?—–\n]/;var _u=new Set(["no","not","never","without","zero","0","nothing","none","neither","nor","nobody","cannot","hardly","barely","scarcely","rarely","seldom",...["is","are","was","were","ai","do","does","did","has","have","had","ca","could","wo","would"].map(bu),...["sha","should","must","might","may","need","ought","dare"].map(bu)]),kv=["unable to","failed to find","free of","clear of"],Iv=new Set(["but","however","although","though","except","because","just","only"]),Lv=new Set(["problem","worries","bad","doubt","rush","yet","really","quite","exactly"]),Dv=/^([1-9]\d*|one|two|three|four|five|six|seven|eight|nine|ten)$/,Nv=/[.,:/-]/,Uv=new Set(["and","or","so","then","when","to","at","in","on","by","for","from","after","before","until","is","was"]);function bu(i){return`${i}nt`}function xu(i){return i.toLowerCase().replace(/[’‘ʼ`]/g,"'").replace(/'s$/,"").replaceAll("'","")}var Gl=i=>i.split(/[^\p{L}\p{N}'’‘ʼ`]+/u).map(xu).filter(Boolean);function vu(i){let e=new Map;for(let{id:C,keywords:N,weak:X=[],except:L=[],evenAfterNo:R=!1,about:H}of i){for(let G of N)e.set(Gl(G).join(" "),{id:C,strong:!0,evenAfterNo:R,about:H});for(let G of X)e.set(Gl(G).join(" "),{id:C,strong:!1,evenAfterNo:R,about:H});for(let G of L)e.set(Gl(G).join(" "),null)}let t=new Set,n=1;for(let C of e.keys()){let N=C.split(" ");n=Math.max(n,N.length);for(let X=1;X<N.length;X++)t.add(N.slice(0,X).join(" "))}let r="",s=[],o=!1,a=[],l=" ",c=!1,h="",p=!1,d=!1,u=0,f=0,y=0,m=[],g=new Map,x=[],E=[],S=C=>s.slice(s.length-(u-C)).map(({text:N})=>N);function A(){for(let C=Math.min(n,s.length);C>0;C--){let N=S(u-C).join(" "),X=e.get(N);if(X===void 0)continue;let L={phrase:N,before:x.slice(0,-C).slice(-8),after:[],over:!1,about:X?.about};return{phrase:N,meaning:X,from:u-C,to:u,at:s.at(-C).at,around:L}}return null}function v(C,N){let X=N.about(N);delete C.about,delete C.off,X===!1?C.off=!0:X&&(C.about=X)}function w(C){d&&Uv.has(C)&&(o=!1),d=!1,(Iv.has(C)||c&&(C==="so"||Dv.test(C)))&&(o=!1);let N=o;a.push(C);let X=` ${a.slice(-3).join(" ")}`;return C==="0"?(d=!p&&!o,p||(o=!0)):(_u.has(C)||kv.some(L=>X.endsWith(` ${L}`)))&&(o=!0),c=p=!1,N}function M(){o=d=!1,a=[];for(let C of E)C.over=!0,C.hit&&v(C.hit,C);x=[],E=[]}function z(C){Cv.test(C)||C==="-"&&l===" "?M():C===","?(_u.has(a[0]??"")&&(a.length===1||a.length===2&&Lv.has(a[1]))&&(o=!1),a=[]):l===","&&(c=!0)}function k({phrase:C,meaning:N,from:X,to:L,at:R,around:H}){if(!N)return[];let{id:G,strong:Z,evenAfterNo:re}=N;if(!re&&s[X-(u-s.length)].denied)return[];let ce={id:G,at:R,strong:Z};if(H.about&&v(ce,H),ce.off)return[];let Ie=g.get(G);Ie||g.set(G,Ie=new Map);let Y=[...Ie].some(([ne,se])=>ne!==C&&L-se<=12);return Ie.set(C,L),!Z&&!Y?[]:(H.hit=ce,[ce])}function U(){let C=xu(r);if(r="",!C)return[];u+=1,s=[...s,{text:C,at:y,denied:w(C)}].slice(-(3*n)),x=[...x,C].slice(-(8+n));for(let R of E)R.after.push(C),R.hit&&v(R.hit,R);E=E.filter(({after:R})=>R.length<8);let N=A();N&&(m=[...m.filter(({from:R})=>R<N.from),N]),N?.meaning?.about&&E.push(N.around);let X=R=>{for(let H=Math.max(0,u-n);H<=R.from;H++)if(t.has(S(H).join(" ")))return!0;return!1},L=m.filter(R=>!X(R));return m=m.filter(X),L.flatMap(k)}function V(){r="",c=p=!1,h="",M(),l=" ",s=[],m=[],g.clear(),u=f=0}return{push(C){let N=[];for(let X of C)h&&(/\d/.test(X)?(p=!0,d&&(o=d=!1)):(z(h),l=h),h=""),Rv.test(X)?r.length<=40&&(r||(y=f),r+=X):(N.push(...U()),Nv.test(X)&&/\d/.test(l)?h=X:z(X)),l=X,f+=X.length;return N},flush(){let C=[...U(),...m.flatMap(k)];return V(),C},clear:V}}function Vl(){return URL.createObjectURL(new Blob([`"use strict";(()=>{function i(r,t=24e3){let e=r/t,o=0,n=0;return s=>{let u=[];for(let l of s){let a=1;for(;a>1e-9;){let c=Math.min(a,e-n);o+=l*c,n+=c,a-=c,n>=e-1e-9&&(u.push(o/e),o=n=0)}}return u}}function m(r){let t=new DataView(new ArrayBuffer(r.length*2));for(let e=0;e<r.length;e++){let o=Math.max(-1,Math.min(1,r[e]));t.setInt16(e*2,Math.round(o<0?o*32768:o*32767),!0)}return t.buffer}function f(r){let t=i(r),e=[];return o=>{for(let s of t(o))e.push(s);let n=[];for(;e.length>=2400;)n.push(m(e.splice(0,2400)));return n}}registerProcessor("mic",class extends AudioWorkletProcessor{encode=f(sampleRate);process(r){let t=r[0]?.[0];if(t)for(let e of this.encode(t))this.port.postMessage(e,[e]);return!0}});})();
`],{type:"text/javascript"}))}function I([i,e],t,n){let r=n*Math.PI/180;return[i+t*Math.cos(r),e+t*Math.sin(r)]}function O(i,e,t,n,r){let o=[[[i+r,e+r],180],[[t-r,e+r],270],[[t-r,n-r],0],[[i+r,n-r],90]].flatMap(([a,l])=>[0,30,60,90].map(c=>I(a,r,l+c)));return[...o,o[0]]}var T=(i,e,t)=>Array.from({length:16},(n,r)=>I([i,e],t,r*22.5));function _i(i=0){return[{arc:[.27,.58+i,.17,100,270],width:.045},{arc:[.47,.7+i,.22,165,20],width:.045},{arc:[.72,.6+i,.19,98,-90],width:.045},{line:[[.27,.41+i],[.72,.41+i]],width:.045}]}var W=(i,e={})=>[{...e,line:i},{...e,line:i.map(([t,n])=>[1-t,n])}];var Ov=[.2,.4,.6,.8].map((i,e)=>({line:Array.from({length:15},(t,n)=>[i+.035*Math.sin(n/14*Math.PI*3),.42-n*.0225]),width:.035,part:`air${e+1}`})),Su={id:"air-conditioner",label:"Air conditioner",family:"home",keywords:["air conditioner","air conditioners","air conditioning","ac unit","mini split","hvac","the ac","heat pump"],weak:["ac"],outline:[{line:O(.03,.52,.97,.92,.07),width:.045},{line:[[.03,.665],[.97,.665]],width:.028},{line:[[.14,.592],[.86,.592]],width:.035},{line:[[.12,.81],[.46,.81]],width:.022},{line:[[.12,.745],[.46,.745]],width:.022},{fill:T(.85,.79,.028)},...Ov],motion:{kind:"fall",parts:["air1","air3","air2","air4"],seconds:2.8,distance:.08}};var Fv=[.36,.5,.64].map((i,e)=>({line:Array.from({length:11},(t,n)=>[i+.028*Math.sin(n/10*Math.PI*2),.78+n*.019]),width:.03,part:`air${e+1}`})),Mu={id:"air-purifier",label:"Air purifier",family:"home",keywords:["air purifier","air purifiers","purifier","air quality","air filter","air filters","hepa filter","clean air"],outline:[{line:O(.22,.05,.78,.7,.1),width:.045},...[.33,.415,.5,.585,.67].map(i=>({line:[[i,.13],[i,.31]],width:.028})),{line:[[.39,.42],[.38,.52],[.44,.6],[.52,.62],[.62,.62],[.62,.52],[.58,.44],[.5,.4],[.39,.42]],width:.028},{line:[[.34,.37],[.54,.55]],width:.022},...Fv],motion:{kind:"fall",parts:["air1","air3","air2"],seconds:3,distance:-.08}};var Au=([i,e])=>[.54+(i+e)*Math.SQRT1_2,.54+(e-i)*Math.SQRT1_2],Tu=[[0,.56],[.04,.52],[.065,.42],[.065,.17],[.47,-.08],[.47,-.17],[.065,-.05],[.05,-.32],[.18,-.42],[.18,-.49],[0,-.44]],Eu={id:"airplane",label:"Airplane",family:"travel",keywords:["airplane","airplanes","plane","planes","flight","flights","airport","airline"],weak:["boarding","landing"],except:["flights of stairs"],outline:[{line:Tu.map(Au),width:.042},{line:Tu.map(([i,e])=>Au([-i,e])),width:.042}],motion:[{kind:"shift",seconds:4,x:.05,y:.05},{kind:"rock",seconds:4.6,degrees:5}]};var Rn=[.5,.43],_o=.33,Pu=I(Rn,_o+.07,130),Bv=[...Array.from({length:13},(i,e)=>I(Pu,.15,40+e*15)),I(Pu,.15,40)],Ru={id:"alarm-clock",label:"Alarm clock",family:"time",keywords:["wake-up alarm","wake-up time","wake me","wake you","morning alarm","alarm is set","snooze"],outline:[{arc:[...Rn,_o,0,360],width:.048,weight:1.2},...W(Bv,{width:.042}),{line:[[.5,.76],[.5,.91]],width:.032},{line:[[.44,.92],[.56,.92]],width:.045},...W([I(Rn,_o,235),I(Rn,_o+.13,235)],{width:.048}),{line:[Rn,[.5,.65]],width:.036},{line:[Rn,[.64,.36]],width:.036},{fill:T(...Rn,.03),weight:1.6}],motion:{kind:"rock",seconds:.5,degrees:5}};var Xl=[[.23,.22],[.77,.22]].map((i,e)=>{let t=`wheel${e+1}`,n=[{arc:[...i,.1,0,360],width:.04,weight:1.2},...[0,60,120].map(r=>({line:[I(i,.065,r),I(i,.065,r+180)],width:.015,part:t}))];return{centre:i,part:t,pieces:n}}),[zv,Gv,Ni,Nt]=[.32,.53,.14,.045],Cu=[[-Nt,Ni],[Nt,Ni],[Nt,Nt],[Ni,Nt],[Ni,-Nt],[Nt,-Nt],[Nt,-Ni],[-Nt,-Ni],[-Nt,-Nt],[-Ni,-Nt],[-Ni,Nt],[-Nt,Nt],[-Nt,Ni]].map(([i,e])=>[zv+i,Gv+e]),ku={id:"ambulance",label:"Ambulance",family:"travel",keywords:["ambulance","ambulances","paramedic","paramedics","first responders"],outline:[{line:[[.1,.22],[.02,.22],[.02,.76],[.68,.76],[.84,.52],[.98,.45],[.98,.22],[.9,.22]],width:.042},{line:[[.36,.22],[.64,.22]],width:.042},{line:Cu,width:.03,weight:1.3},{fill:Cu,weight:.5},{line:[[.58,.5],[.58,.67],[.66,.67],[.77,.5],[.58,.5]],width:.026},{line:[[.46,.76],[.46,.85],[.58,.85],[.58,.76]],width:.034,weight:1.2,part:"light"},...[[[.4,.88],[.33,.93]],[[.52,.91],[.52,.99]],[[.64,.88],[.71,.93]]].map(i=>({line:i,width:.026,weight:1.3,part:"rays"})),...Xl.flatMap(({pieces:i})=>i)],motion:[{kind:"hands",pivot:[.5,.22],turns:Object.fromEntries(Xl.map(({part:i})=>[i,1.6])),pivots:Object.fromEntries(Xl.map(({part:i,centre:e})=>[i,e]))},{kind:"signal",parts:["light","rays"],seconds:1,low:.15}]};var Iu={id:"anchor",label:"Anchor",family:"travel",keywords:["anchor","anchors","harbor","marina","nautical"],except:["news anchor","anchor text","wall anchor","wall anchors"],outline:[{arc:[.5,.87,.085,0,360],width:.045,weight:1.2},{line:[[.5,.785],[.5,.06]],width:.055,weight:1.2},{line:[[.29,.67],[.71,.67]],width:.055,weight:1.2},{arc:[.5,.42,.37,195,345],width:.055,weight:1.2},...W([[.04,.27],[.11,.46],[.27,.33],[.04,.27]],{width:.03}),...W([[.41,.12],[.5,.04]],{width:.04})],motion:{kind:"rock",seconds:3.4,degrees:12}};var Vv=[.17,.29,.41].flatMap((i,e)=>[{arc:[.5,.7,i,-38,38],width:.04,part:`arc${e+1}`},{arc:[.5,.7,i,142,218],width:.04,part:`arc${e+1}`}]),Lu={id:"antenna",label:"Antenna",family:"tools",keywords:["antenna","antennas","cell tower","cell service","radio tower","broadcast","signal strength"],weak:["signal"],outline:[{fill:T(.5,.7,.055),weight:1.5},...W([[.49,.63],[.27,.04]],{width:.042}),{line:[[.42,.44],[.58,.44]],width:.03},{line:[[.35,.25],[.65,.25]],width:.03},{line:[[.42,.44],[.65,.25],[.27,.04]],width:.024},...Vv],motion:{kind:"signal",parts:["arc1","arc2","arc3"],seconds:2.4,low:.12}};var Du={id:"apple",label:"Apple",family:"home",keywords:["apples","an apple","apple pie","apple juice","piece of fruit","fruit","fruits"],weak:["apple"],except:["apple tv","apple music","apple home","apple homekit","an apple tv","an apple watch","an apple device"],outline:[...W([[.5,.68],[.56,.72],[.64,.75],[.73,.745],[.81,.71],[.87,.64],[.9,.54],[.89,.42],[.85,.29],[.79,.18],[.72,.1],[.64,.055],[.57,.055],[.5,.085]],{width:.045}),{line:[[.5,.67],[.505,.78],[.47,.9]],width:.036},{line:[[.52,.79],[.56,.88],[.64,.94],[.77,.95],[.73,.86],[.65,.8],[.52,.79]],width:.032},{line:[[.21,.56],[.2,.46],[.23,.35]],width:.028}],motion:{kind:"rock",seconds:3.2,degrees:10}};var bo=[[.5,.95],[.9,.53],[.65,.53],[.65,.06],[.35,.06],[.35,.53],[.1,.53],[.5,.95]],Nu={id:"arrow-up",label:"Arrow up",family:"data",keywords:["increased","up from","rose by","rose to","grew by","grew to"],weak:["rose","grew","higher"],outline:[{line:bo,width:.05},{fill:bo,weight:.12}],motion:{kind:"shift",seconds:2.6,y:.08}};var Uu=bo.map(([i,e])=>[i,1-e]),Ou={id:"arrow-down",label:"Arrow down",family:"data",keywords:["decreased","down from","dropped","fell by","fell to","went down by","went down to","went down from"],weak:["fell","lower"],outline:[{line:Uu,width:.05},{fill:Uu,weight:.12}],motion:{kind:"shift",seconds:2.6,y:-.08}};var Fu={id:"at-sign",label:"At sign",family:"mail",keywords:["email address","email addresses","at sign","username","mentioned you","contact details"],outline:[{arc:[.49,.5,.18,0,360],width:.07},{line:[[.67,.69],[.67,.42]],width:.07},{arc:[.798,.42,.128,180,360],width:.065},{arc:[.5,.5,.433,-10.6,302],width:.07}],motion:{kind:"sway",seconds:4,degrees:22}};var xo=[.5,.5],Bu=(i,e)=>{let[t,n]=[e*Math.PI/180,i*Math.PI/180],[r,s]=[.45*Math.cos(t),.17*Math.sin(t)];return[xo[0]+r*Math.cos(n)-s*Math.sin(n),xo[1]+r*Math.sin(n)+s*Math.cos(n)]},Xv=[[270,0],[30,0],[150,0]].flatMap(([i,e])=>[{line:Array.from({length:61},(t,n)=>Bu(i,n*6)),width:.032,part:"orbits"},{fill:T(...Bu(i,e),.042),weight:1.8,part:"orbits"}]),zu={id:"atom",label:"Atom",family:"data",keywords:["atom","atoms","nuclear","physics","molecule","molecules","electrons","quantum"],outline:[...Xv,{fill:T(...xo,.07),weight:1.8}],motion:{kind:"hands",pivot:xo,turns:{orbits:9}}};var[Hl,Yl]=[[.5,.37],[.5,.8]];function Gu(i,e,t){let n=Math.asin((i-e)/(Yl[1]-Hl[1]))*180/Math.PI;return[{arc:[...Hl,i,180-n,360+n],width:t},{arc:[...Yl,e,n,180-n],width:t},...W([I(Hl,i,n),I(Yl,e,n)],{width:t})]}var Vu={id:"avocado",label:"Avocado",family:"home",keywords:["avocado","avocados","guacamole","avocado toast"],outline:[...Gu(.33,.155,.045),...Gu(.25,.08,.024),{arc:[.5,.36,.14,0,360],width:.042,weight:1.3,part:"stone"},{arc:[.5,.36,.075,100,170],width:.026,part:"stone"}],motion:[{kind:"rock",seconds:3.4,degrees:9},{kind:"pulse",part:"stone",centre:[.5,.36],seconds:2.4,amount:.07}]};var[Xu,Hu]=[Math.cos(-Math.PI/6),Math.sin(-Math.PI/6)],vo=i=>i.map(([e,t])=>[.5+(e*Xu-t*Hu)*.86,.44+(e*Hu+t*Xu)*.86]),Yu={id:"axe",label:"Axe",family:"tools",keywords:["axe","axes","hatchet","chop wood","chopping wood","split wood","lumberjack"],weak:["chop"],outline:[{line:vo([[-.045,.12],[-.045,-.42],[-.07,-.52],[.07,-.52],[.045,-.42],[.045,.12]]),width:.04},{line:vo([[-.045,.4],[-.045,.5],[.045,.5],[.045,.4]]),width:.04},{line:vo([[.12,.4],[-.08,.4],[-.2,.44],[-.32,.54],[-.38,.4],[-.4,.26],[-.38,.12],[-.32,-.02],[-.2,.08],[-.08,.12],[.12,.12],[.12,.4]]),width:.048,weight:1.2},{line:vo([[-.26,.42],[-.31,.26],[-.26,.1]]),width:.022}],motion:{kind:"rock",seconds:2.2,degrees:18}};var Wu={id:"baby",label:"Baby",family:"home",keywords:["baby","babies","baby monitor","newborn","toddler","diaper","diapers"],except:["baby steps","baby carrots"],outline:[{arc:[.5,.45,.37,0,360],width:.045},{arc:[.13,.45,.09,75,285],width:.036},{arc:[.87,.45,.09,-105,105],width:.036},{line:[[.53,.7],[.46,.76],[.44,.87]],width:.034},{arc:[.525,.87,.085,180,-80],width:.034},{fill:T(.34,.52,.045),weight:2},{fill:T(.66,.52,.045),weight:2},{arc:[.5,.35,.14,0,360],ry:.075,width:.032},{arc:[.5,.21,.07,0,360],width:.026}],motion:{kind:"rock",seconds:3,degrees:11}};var[Hv,Yv]=[.5,.65],Wv=Array.from({length:49},(i,e)=>{let t=e*Math.PI/24-Math.PI/2,n=Math.sin(t);return[Hv+.285*Math.cos(t)*(1+.1*n),Yv+.32*n]}),qv=Array.from({length:17},(i,e)=>[.5+.035*Math.sin(e*Math.PI/6),.265-e*.0148]),qu={id:"balloon",label:"Balloon",family:"good news",keywords:["balloon","balloons","birthday party","birthday balloons","helium"],outline:[{line:Wv,width:.045,weight:1.2},{line:[[.5,.33],[.45,.27],[.55,.27],[.5,.33]],width:.028},{line:qv,width:.024},{arc:[.5,.66,.19,110,165],ry:.22,width:.032}],motion:[{kind:"bob",seconds:3.6,y:.03},{kind:"rock",seconds:4.4,degrees:6}]};var $u={id:"banana",label:"Banana",family:"home",keywords:["banana","bananas","banana bread","smoothie","smoothies"],outline:[{line:[[.8,.95],[.82,.83],[.89,.72],[.93,.58],[.91,.43],[.84,.29],[.73,.18],[.59,.1],[.43,.065],[.27,.07],[.14,.11],[.06,.17],[.07,.23],[.14,.25],[.28,.27],[.42,.32],[.54,.4],[.62,.5],[.67,.62],[.69,.74],[.7,.84],[.69,.94],[.8,.95]],width:.045},{line:[[.76,.8],[.8,.66],[.79,.52],[.73,.39],[.62,.28],[.48,.2],[.33,.165],[.16,.175]],width:.026}],motion:{kind:"rock",seconds:3.2,degrees:13}};var Zu=Math.SQRT1_2,or=(i,e)=>[.5+(i-e)*Zu,.5+(i+e)*Zu],[Ju,ar]=[.36,.16],Ku=[0,1].flatMap(i=>Array.from({length:13},(e,t)=>{let n=(t*15-90+i*180)*Math.PI/180;return or((i?-Ju:Ju)+ar*Math.cos(n),ar*Math.sin(n))})),$v=[[-.06,-.06],[.06,-.06],[-.06,.06],[.06,.06]].map(([i,e])=>({fill:T(...or(i,e),.024),weight:2.4})),ju={id:"bandage",label:"Bandage",family:"home",keywords:["bandage","bandages","band-aid","band-aids","first aid","first aid kit","injury","injured"],outline:[{line:[...Ku,Ku[0]],width:.045},{line:[or(-.16,-ar),or(-.16,ar)],width:.036},{line:[or(.16,-ar),or(.16,ar)],width:.036},...$v],motion:{kind:"rock",seconds:3.4,degrees:12}};var Zv=[.2,.4,.6,.8].map((i,e)=>({line:[[i-.035,.22],[i-.035,.53],[i+.035,.53],[i+.035,.22],[i-.035,.22]],width:.026,part:`column${e+1}`})),Qu={id:"bank",label:"Bank",family:"money",keywords:["bank","banks","bank account","bank accounts","credit union","mortgage"],except:["power bank","river bank","bank holiday","blood bank"],outline:[{line:[[.5,.96],[.04,.68],[.04,.6],[.96,.6],[.96,.68],[.5,.96]],width:.042},{arc:[.5,.79,.034,20,270],width:.024,weight:1.6},{arc:[.5,.722,.034,90,-160],width:.024,weight:1.6},{line:[[.5,.86],[.5,.65]],width:.018,weight:1.4},...Zv,{line:[[.09,.16],[.91,.16]],width:.042},{line:[[.03,.06],[.97,.06]],width:.05}],motion:{kind:"sway",seconds:6,degrees:32},depth:.14};var Jv=[[.19,.045],[.27,.02],[.35,.05],[.44,.02],[.51,.02],[.6,.055],[.68,.02],[.75,.02],[.82,.04]].map(([i,e])=>({line:[[i,.22],[i,.78]],width:e})),ep={id:"barcode",label:"Barcode",family:"data",keywords:["barcode","barcodes","bar code","scan the code","scan the label","serial number","model number"],weak:["scan","scanned"],outline:[...Jv,{line:[[.04,.72],[.04,.92],[.24,.92]],width:.036},{line:[[.76,.92],[.96,.92],[.96,.72]],width:.036},{line:[[.96,.28],[.96,.08],[.76,.08]],width:.036},{line:[[.24,.08],[.04,.08],[.04,.28]],width:.036},{line:[[.04,.5],[.96,.5]],width:.026,weight:1.4,part:"beam"}],motion:{kind:"bob",part:"beam",seconds:2.8,y:.24}};var tp=(i,e,t)=>[{arc:[...i,.42,e-48,e+48],width:.028},...[-34,-20.4,-6.8,6.8,20.4,34].map(n=>({line:[I(i,.365,e+n+7*t),I(i,.42,e+n),I(i,.475,e+n+7*t)],width:.02}))],ip={id:"baseball",label:"Baseball",family:"good news",keywords:["baseball","baseball game","softball","home run","world series","little league","mlb"],outline:[{arc:[.5,.5,.45,0,360],width:.045},...tp([-.1,.5],0,1),...tp([1.1,.5],180,-1)],motion:{kind:"hands",pivot:[.5,.5],turns:{"":6}}};var np={id:"basket",label:"Basket",family:"home",keywords:["basket","baskets","laundry basket","hamper","picnic","picnics","groceries","grocery","farmers market"],outline:[{arc:[.5,.55,.36,0,180],ry:.41,width:.045},{line:O(.03,.45,.97,.56,.04),width:.042},{line:[[.09,.45],[.19,.04],[.81,.04],[.91,.45]],width:.045},{line:[[.13,.31],[.87,.31]],width:.024},{line:[[.16,.18],[.84,.18]],width:.024},{line:[[.3,.45],[.35,.04]],width:.024},{line:[[.5,.45],[.5,.04]],width:.024},{line:[[.7,.45],[.65,.04]],width:.024}],motion:{kind:"rock",seconds:3,degrees:9}};var rp={id:"basketball",label:"Basketball",family:"good news",keywords:["basketball","basketball game","nba","slam dunk","march madness"],outline:[{arc:[.5,.5,.45,0,360],width:.045},{line:[[.5,.05],[.5,.95]],width:.032},{line:[[.05,.5],[.95,.5]],width:.032},{arc:[1.05,.5,.4,126,234],width:.032},{arc:[-.05,.5,.4,54,-54],width:.032}],motion:[{kind:"hands",pivot:[.5,.5],turns:{"":9}},{kind:"bob",seconds:1.4,y:.04}]};var lr=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},So=[.2,.8],sp=[lr([[.41,.58],[.32,.66],So]),lr([So,[.08,.64],[.02,.38]]),lr([[.02,.38],[.1,.46],[.17,.35]]),lr([[.17,.35],[.25,.42],[.31,.3]]),lr([[.31,.3],[.36,.38],[.41,.38]])],op=[[So,[.17,.35]],[So,[.31,.3]]],ap={id:"bat",label:"Bat",family:"home",keywords:["bats","bat in the attic","vampire bat","bat house"],weak:["bat"],except:["baseball bat","baseball bats"],outline:[{line:lr([[.41,.6],[.4,.42],[.5,.24],[.6,.42],[.59,.6]]),width:.038},{line:[[.41,.6],[.39,.84],[.46,.75],[.54,.75],[.61,.84],[.59,.6]],width:.038},{fill:T(.46,.66,.02),weight:2.6},{fill:T(.54,.66,.02),weight:2.6},{line:[[.45,.59],[.47,.54],[.49,.59],[.51,.59],[.53,.54],[.55,.59]],width:.016},...sp.map(i=>({line:i,width:.04,part:"left"})),...op.map(i=>({line:i,width:.02,part:"left"})),...sp.map(i=>({line:i.map(([e,t])=>[1-e,t]),width:.04,part:"right"})),...op.map(i=>({line:i.map(([e,t])=>[1-e,t]),width:.02,part:"right"}))],motion:[{kind:"flap",part:"left",hinge:.58,seconds:1.2,degrees:55},{kind:"flap",part:"right",hinge:.58,seconds:1.2,degrees:55},{kind:"bob",seconds:2.4,y:.03}]};var Kv=[[.3,.62,.05],[.44,.7,.065],[.58,.62,.045]].map(([i,e,t],n)=>({arc:[i,e,t,0,360],width:.022,weight:1.3,part:`bubble${n+1}`})),lp={id:"bathtub",label:"Bathtub",family:"home",keywords:["bathtub","bathtubs","bath","baths","bubble bath","bath time","the tub"],except:["bird bath","bath towel","bath towels","bath mat"],outline:[{line:[[.03,.5],[.97,.5]],width:.055},{line:[[.08,.5],[.1,.36],[.15,.26],[.23,.2],[.32,.18],[.68,.18],[.77,.2],[.85,.26],[.9,.36],[.92,.5]],width:.05},{line:[[.25,.18],[.2,.07]],width:.05},{line:[[.75,.18],[.8,.07]],width:.05},{line:[[.88,.5],[.88,.8]],width:.045},{arc:[.79,.8,.09,0,180],width:.045},{line:[[.7,.8],[.7,.74]],width:.045},...Kv],motion:{kind:"fall",parts:["bubble1","bubble3","bubble2"],seconds:3.2,distance:-.14}};var[Wl,jv]=[.11,.79],cp=(jv-Wl)/5,hp=[0,1,2,3,4].map(i=>{let[e,t]=[Wl+i*cp,Wl+(i+1)*cp-.02];return{part:`slice${i+1}`,fill:[[.32,e],[.32,t],[.68,t],[.68,e]]}}),dp={id:"battery",label:"Battery",family:"tools",keywords:["battery","batteries","charging","battery usage"],weak:["charge","power","low"],except:["in charge","free of charge"],outline:[{line:O(.24,.03,.76,.87,.06),width:.045},{line:[[.4,.89],[.4,.96],[.6,.96],[.6,.89]],width:.04},...hp.map(({part:i,fill:e})=>({fill:e,weight:.8,part:i}))],motion:{kind:"signal",parts:hp.map(({part:i})=>i),seconds:1.8,low:.4}};var up={id:"bed",label:"Bed",family:"home",keywords:["in bed","your bed","make the bed","bed is","go to bed","mattress","duvet","pillow","pillows"],weak:["bed","beds","bedroom","bedrooms"],outline:[{line:[[.12,.5],[.12,.82],[.16,.88],[.22,.9],[.78,.9],[.84,.88],[.88,.82],[.88,.5]],width:.045},{line:O(.2,.54,.47,.72,.06),width:.035},{line:O(.53,.54,.8,.72,.06),width:.035},{line:[[.12,.5],[.88,.5],[.96,.24],[.04,.24],[.12,.5]],width:.045},{line:[[.09,.4],[.91,.4]],width:.028},...W([[.04,.24],[.04,.09]],{width:.045}),{line:[[.04,.15],[.96,.15]],width:.035}],motion:{kind:"pulse",seconds:4.2,amount:.05}};var rs=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},pp={id:"bee",label:"Bee",family:"home",keywords:["bee","bees","beehive","bumblebee","honey bee","honey bees","wasp","wasps"],outline:[{arc:[.5,.4,.17,0,360],ry:.27,width:.042},{arc:[.5,.76,.11,0,360],ry:.095,width:.038},{line:[[.36,.52],[.64,.52]],width:.05},{line:[[.34,.4],[.66,.4]],width:.05},{line:[[.37,.28],[.63,.28]],width:.05},{line:[[.5,.13],[.5,.03]],width:.03},...W(rs([[.45,.85],[.42,.94],[.33,.97]]),{width:.022}),{line:rs([[.37,.58],[.2,.76],[.06,.76],[.03,.62],[.16,.52],[.35,.5]]),width:.034,part:"left"},{line:rs([[.34,.46],[.16,.44],[.07,.34],[.14,.24],[.26,.28],[.35,.4]]),width:.03,part:"left"},{line:rs([[.63,.58],[.8,.76],[.94,.76],[.97,.62],[.84,.52],[.65,.5]]),width:.034,part:"right"},{line:rs([[.66,.46],[.84,.44],[.93,.34],[.86,.24],[.74,.28],[.65,.4]]),width:.03,part:"right"}],motion:[{kind:"pulse",part:"left",centre:[.36,.5],seconds:.5,amount:.07},{kind:"pulse",part:"right",centre:[.64,.5],seconds:.5,amount:.07},{kind:"bob",seconds:2.6,x:.02,y:.02}]};var Qv=[[.29,.2],[.41,.36],[.53,.24]].map(([i,e],t)=>({arc:[i,e,.032,0,360],width:.02,weight:1.4,part:`bubble${t+1}`})),fp={id:"beer",label:"Beer",family:"good news",keywords:["beer","beers","brewery","pint of beer","lager","ale"],weak:["pint","pints"],outline:[{line:[[.13,.62],[.13,.1],[.17,.06],[.65,.06],[.69,.1],[.69,.62]],width:.045},{line:[[.69,.54],[.82,.54],[.89,.5],[.92,.43],[.92,.29],[.89,.22],[.82,.18],[.69,.18]],width:.045},{arc:[.18,.72,.11,95,270],width:.04},{arc:[.31,.81,.125,25,175],width:.04},{arc:[.52,.81,.115,0,150],width:.04},{arc:[.65,.72,.11,-90,90],width:.04},{line:[[.18,.61],[.28,.61],[.29,.52],[.33,.49],[.37,.52],[.38,.61],[.65,.61]],width:.036},...Qv],motion:{kind:"fall",parts:["bubble2","bubble1","bubble3"],seconds:2.6,distance:-.1}};var mp={id:"bell",label:"Notification bell",family:"mail",keywords:["notification","notifications","reminder","reminders","remind you","notify you","notified"],weak:["remind","notify","bell"],outline:[{arc:[.46,.6,.25,0,180],width:.055},{line:[[.21,.6],[.2,.42],[.15,.31],[.06,.22],[.86,.22],[.77,.31],[.72,.42],[.71,.6]],width:.055},{line:[[.46,.86],[.46,.94]],width:.06,weight:1.3},{arc:[.46,.17,.11,190,350],width:.05,weight:1.3},{fill:T(.84,.82,.115),weight:.9,part:"dot"},{arc:[.84,.82,.115,0,360],width:.025,part:"dot"}],motion:[{kind:"rock",seconds:1.6,degrees:12},{kind:"pulse",part:"dot",centre:[.84,.82],seconds:1.6,amount:.16}]};var Mo=[.23,.33],ql=[.77,.33],$l=[.46,.33],gp=(i,e)=>[{arc:[...i,.21,0,360],width:.038},...[0,45,90,135].map(t=>({line:[I(i,.18,t),I(i,.18,t+180)],width:.012,weight:.7,part:e}))],wp={id:"bicycle",label:"Bicycle",family:"travel",keywords:["bicycle","bicycles","bike","bikes","bike ride","cycling"],except:["exercise bike"],outline:[...gp(Mo,"wheel1"),...gp(ql,"wheel2"),{line:[Mo,[.37,.64],[.67,.64],$l,Mo],width:.036},{line:[$l,[.35,.72]],width:.036},{line:[[.26,.73],[.44,.73]],width:.05},{line:[ql,[.65,.78],[.76,.81],[.81,.75]],width:.036},{arc:[...$l,.05,0,360],width:.026}],motion:{kind:"hands",pivot:[.5,.33],turns:{wheel1:2.6,wheel2:2.6},pivots:{wheel1:Mo,wheel2:ql}}};var Ao=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},yp={id:"bird",label:"Bird",family:"home",keywords:["bird","birds","bird feeder","birdhouse","parrot","parakeet"],outline:[{line:Ao([[.83,.77],[.74,.88],[.6,.87],[.5,.75],[.38,.62],[.22,.52],[.03,.46]]),width:.042},{line:[[.03,.46],[.06,.34],[.24,.38]],width:.042},{line:Ao([[.24,.38],[.36,.27],[.54,.23],[.72,.32],[.82,.5],[.84,.66]]),width:.042},{line:[[.83,.77],[.98,.7],[.84,.66]],width:.036},{fill:T(.71,.75,.032),weight:2.4},{line:Ao([[.64,.56],[.5,.56],[.36,.48],[.22,.42],[.36,.36],[.54,.38]],!0),width:.03,part:"wing"},{line:[[.48,.23],[.48,.09]],width:.026},{line:[[.6,.25],[.6,.09]],width:.026},{line:Ao([[.2,.06],[.5,.085],[.88,.06]]),width:.036}],motion:[{kind:"flap",part:"wing",hinge:.55,seconds:1.6,degrees:50},{kind:"rock",seconds:3.2,degrees:5}]};var eS=4.6,tS=.78,_p=Array.from({length:7},(i,e)=>{let t=tS-e*.095,n=e*.075,r={y:[[.4,0],[1.8,n],[2.7,n],[4.2,0]]};return{part:`slat${e+1}`,y:t,act:r}}),bp={id:"blinds",label:"Blinds",family:"home",keywords:["blinds","shades","curtains"],except:["shades of"],outline:[{line:[[.05,.9],[.95,.9]],width:.09,weight:1.4},{line:[[.1,.85],[.1,.09]],width:.025},{line:[[.9,.85],[.9,.09]],width:.025},{line:[[.03,.06],[.97,.06]],width:.05},..._p.map(({part:i,y:e})=>({line:[[.17,e-.02],[.19,e+.025],[.76,e+.025],[.74,e-.02],[.17,e-.02]],width:.016,part:i})),{line:[[.83,.86],[.83,.36]],width:.014},{fill:T(.83,.33,.032),weight:2.2}],motion:{kind:"acts",seconds:eS,acts:Object.fromEntries(_p.map(({part:i,act:e})=>[i,e]))}};var xp=[[.33,.85],[.26,.9],[.17,.92],[.09,.88],[.045,.8],[.04,.69],[.07,.56],[.11,.44],[.12,.3],[.14,.16],[.18,.08],[.23,.1],[.25,.22],[.28,.33],[.33,.37]],vp={id:"bluetooth",label:"Bluetooth",family:"home",keywords:["bluetooth","ble"],weak:["pairing"],outline:[{line:[...xp,...[...xp].reverse().slice(1).map(([i,e])=>[2*.33-i,e])],width:.055},{line:[[.13,.75],[.15,.81],[.2,.83]],width:.025},...[.13,.26].map((i,e)=>({arc:[.66,.6,i,-42,42],width:.045,weight:1.4,part:`arc${e+1}`}))],motion:{kind:"signal",parts:["arc1","arc2"],seconds:2,low:.12}};var Sp=(i,e,t)=>Array.from({length:33},(n,r)=>{let s=e+(t-e)*r/32;return[s,i+.022*Math.sin(s*26)]}),Mp={id:"boat",label:"Boat",family:"travel",keywords:["boat","boats","cruise ship","ferry","yacht","motorboat","boating"],weak:["ship","ships","cruise"],outline:[{line:[[.16,.2],[.04,.46],[.96,.46],[.8,.2]],width:.045,part:"ship"},{line:[[.16,.46],[.16,.62],[.76,.62],[.82,.46]],width:.036,part:"ship"},{line:[[.26,.62],[.26,.76],[.62,.76],[.66,.62]],width:.036,part:"ship"},{line:[[.36,.76],[.34,.95],[.5,.95],[.5,.76]],width:.036,part:"ship"},{line:[[.35,.87],[.5,.87]],width:.025,part:"ship"},...[.28,.42,.56,.69].map(i=>({fill:T(i,.54,.024),weight:1.6,part:"ship"})),{line:Sp(.17,.02,.98),width:.03,part:"sea1"},{line:Sp(.06,.14,.86),width:.025,part:"sea2"}],motion:[{kind:"bob",seconds:3,y:.025,part:"ship"},{kind:"bob",seconds:3.6,x:.02,part:"sea1"},{kind:"bob",seconds:3,x:.04,part:"sea2"}]};var To=35,ss=(i,e)=>I(I([.5,.5],i,To),e,To+90),iS=[[-.36,.1,-11,228],[-.36,-.1,132,371],[.36,.1,-48,191],[.36,-.1,169,408]],Ap={id:"bone",label:"Bone",family:"home",keywords:["bone","bones","dog bone","dog treat","dog treats"],except:["bone dry"],outline:[...iS.map(([i,e,t,n])=>({arc:[...ss(i,e),.135,t+To,n+To],width:.045})),{line:[ss(-.23,.075),ss(.23,.075)],width:.045},{line:[ss(-.23,-.075),ss(.23,-.075)],width:.045}],motion:{kind:"rock",seconds:2.6,degrees:14}};var Tp=[[.5,.77],[.44,.82],[.35,.85],[.25,.85],[.14,.83],[.05,.79]],nS=.58,rS=[...Tp,...[...Tp].reverse().map(([i,e])=>[i,e-nS])],sS=[.13,.25,.37].flatMap((i,e)=>W([[.41,.83-i],[.35,.848-i],[.25,.85-i],[.15,.83-i]],{width:.024,part:`line${e+1}`})),Ep={id:"book",label:"Open book",family:"home",keywords:["book","books","audiobook","audiobooks","bedtime story","chapter","library book","recipe book","novel"],except:["book a","book an","book the","book it","book your","book me","book us","book now"],outline:[...W(rS,{width:.042,weight:1.2}),{line:[[.5,.77],[.5,.19]],width:.036},...sS,...W([[.05,.13],[.25,.17],[.4,.15],[.5,.1]],{width:.03})],motion:{kind:"signal",parts:["line1","line2","line3"],seconds:3,low:.3}};var Pp=[[.2,.05],[.2,.88],[.22,.93],[.27,.95],[.73,.95],[.78,.93],[.8,.88],[.8,.05],[.5,.29],[.2,.05]],Rp={id:"bookmark",label:"Bookmark",family:"data",keywords:["bookmark","bookmarks","bookmarked","saved for later","save it for later","reading list","where you left off"],outline:[{line:Pp,width:.06},{fill:Pp,weight:.12}],motion:{kind:"shift",seconds:2.8,y:-.06}};var Ui=(i,e,t,n)=>({line:[[i,e],[i,e+n],[i+t,e+n],[i+t,e]],width:.028}),Cp={id:"bookshelf",label:"Bookshelf",family:"home",keywords:["bookshelf","bookshelves","bookcase","bookcases","shelf","shelves"],except:["shelf life"],outline:[{line:[[.1,.04],[.1,.96],[.9,.96],[.9,.04]],width:.05},...[.1,.39,.68].map(i=>({line:[[.1,i],[.9,i]],width:.045})),Ui(.18,.68,.09,.2),Ui(.27,.68,.08,.16),Ui(.35,.68,.1,.2),{line:[[.56,.71],[.48,.87],[.55,.9],[.63,.74]],width:.028},Ui(.42,.39,.09,.16),Ui(.51,.39,.1,.2),Ui(.61,.39,.08,.17),Ui(.69,.39,.11,.2),Ui(.18,.1,.11,.2),Ui(.29,.1,.09,.17),{line:[[.52,.12],[.52,.18],[.8,.18],[.8,.12]],width:.028},{line:[[.56,.18],[.56,.25],[.77,.25],[.77,.18]],width:.028}],motion:{kind:"sway",seconds:7,degrees:28},depth:.14};var kp={id:"bottle",label:"Bottle",family:"home",keywords:["bottle","bottles","water bottle","soda","ketchup","olive oil","shampoo"],outline:[{line:O(.41,.86,.59,.96,.02),width:.036},...W([[.43,.86],[.43,.7],[.4,.62],[.33,.55],[.29,.47],[.28,.4],[.28,.1],[.3,.06],[.34,.04],[.5,.04]],{width:.045}),{line:[[.28,.38],[.72,.38]],width:.03},{line:[[.28,.17],[.72,.17]],width:.03},{line:[[.38,.31],[.62,.31]],width:.022},{line:[[.42,.24],[.58,.24]],width:.022}],motion:{kind:"rock",seconds:3.2,degrees:12}};var Cn=.72,Ip=[[0,.97],[.05,.955],[.08,.91],[.08,.85],[.055,.76],[.05,.68],[.075,.58],[.13,.45],[.155,.33],[.14,.2],[.09,.05]],Lp={id:"bowling",label:"Bowling",family:"good news",keywords:["bowling","bowling alley","bowling ball","bowling night","bowling league"],outline:[{line:[...Ip.map(([i,e])=>[Cn-i,e]).reverse(),...Ip.slice(1).map(([i,e])=>[Cn+i,e]),[Cn-.09,.05]],width:.042},{line:[[Cn-.05,.74],[Cn+.05,.74]],width:.026},{line:[[Cn-.05,.67],[Cn+.05,.67]],width:.026},{arc:[.28,.29,.24,0,360],width:.042,part:"ball"},{fill:T(.24,.41,.026),weight:2.4,part:"ball"},{fill:T(.33,.41,.026),weight:2.4,part:"ball"},{fill:T(.3,.32,.03),weight:2.4,part:"ball"}],motion:[{kind:"hands",pivot:[.28,.29],turns:{ball:3}},{kind:"rock",seconds:3,degrees:3}]};var oS=Array.from({length:109},(i,e)=>{let t=e/108*Math.PI*2,n=.94+.09*Math.abs(Math.sin(t*9/2)),r=Math.sin(t)<0?.72:1;return[.49+.45*n*Math.cos(t),.55+.38*n*r*Math.sin(t)]}),Dp=[[[.2,.72],[.27,.61],[.2,.52],[.27,.42]],[[.38,.84],[.42,.72],[.35,.64],[.41,.53],[.36,.44]],[[.56,.86],[.52,.74],[.59,.64],[.53,.52],[.6,.41]],[[.75,.76],[.69,.66],[.77,.57],[.7,.46]]],Np={id:"brain",label:"Brain",family:"data",keywords:["remembered","noted","i'll remember","i will remember"],weak:["remember"],except:["as noted","noted above"],outline:[{line:oS,width:.045,weight:1.2},{arc:[.74,.23,.15,60,-190],ry:.11,width:.04},{line:[[.66,.24],[.86,.24]],width:.02},{line:[[.48,.27],[.55,.03],[.64,.05],[.6,.2]],width:.035},...Dp.map((i,e)=>({line:i,width:.04,weight:1.4,part:`fold${e+1}`}))],motion:{kind:"signal",parts:Dp.map((i,e)=>`fold${e+1}`),seconds:3.6,low:.25}};var Up={id:"bread",label:"Bread",family:"home",keywords:["bread","loaf","loaf of bread","toast","toaster","sandwich","sandwiches","bakery"],outline:[{line:[[.12,.15],[.49,.15],[.49,.47],[.55,.54],[.57,.63],[.54,.72],[.47,.79],[.38,.82],[.23,.82],[.14,.79],[.07,.72],[.04,.63],[.06,.54],[.12,.47],[.12,.15]],width:.045},{line:[[.38,.82],[.77,.82],[.86,.79],[.93,.72],[.96,.63],[.94,.54],[.88,.47],[.88,.15],[.49,.15]],width:.045},{line:[[.59,.82],[.67,.76],[.7,.66]],width:.028},{line:[[.73,.82],[.81,.76],[.84,.66]],width:.028},{line:[[.21,.6],[.24,.63]],width:.026},{line:[[.35,.5],[.38,.53]],width:.026},{line:[[.25,.32],[.28,.35]],width:.026}],motion:{kind:"bob",seconds:3,y:.03}};var[Eo,Fp,Op]=[.36,.86,.46],cr=.26,Bp=i=>Op+(Fp-Op)*((i-.5)/(.5-cr))**2,aS=Array.from({length:17},(i,e)=>{let t=cr+(1-cr*2)*e/16;return[t,Bp(t)]}),zp={id:"bridge",label:"Bridge",family:"travel",keywords:["bridge","bridges","suspension bridge","toll"],except:["zigbee bridge","hue bridge","matter bridge","network bridge","homekit bridge","lutron bridge","smart bridge","bridge mode","bridge the gap","death toll"],outline:[{line:[[.02,Eo],[.98,Eo]],width:.05,weight:1.2},...W([[cr,.14],[cr,.9]],{width:.055,weight:1.3}),{line:aS,width:.03},...W([[cr,Fp],[.16,.6],[.02,.42]],{width:.03}),...[.34,.42,.5,.58,.66].map(i=>({line:[[i,Eo],[i,Bp(i)]],width:.018})),...W([[.16,Eo],[.16,.6]],{width:.018}),{line:Array.from({length:33},(i,e)=>[.04+.92*e/32,.1+.02*Math.sin(e*.8)]),width:.026,part:"water"}],motion:[{kind:"bob",seconds:3.4,x:.03,part:"water"},{kind:"sway",seconds:7,degrees:22}]};var Gp={id:"briefcase",label:"Briefcase",family:"travel",keywords:["briefcase","workday","work day","at work","business trip","job interview","coworker","coworkers"],weak:["office","business","job"],outline:[{line:O(.05,.12,.95,.72,.07),width:.048},{line:[[.34,.72],[.34,.83],[.38,.88],[.62,.88],[.66,.83],[.66,.72]],width:.048},{line:[[.05,.46],[.42,.4]],width:.034},{line:[[.95,.46],[.58,.4]],width:.034},{line:O(.42,.33,.58,.47,.025),width:.034,weight:1.3}],motion:{kind:"rock",seconds:3,degrees:7}};var hr=4,Vp=[1,-1].flatMap(i=>[0,1,2,3,4].map(e=>{let t=(i>0?.1:1.9)+e*.06,n=i*(.32+e*.02),r={x:[[t,0],[t+1.1,n],[hr,0]],y:[[t,0],[t+.45,.1+e*2%5*.06],[t+1.15,.02],[hr,0]],glow:[[0,.55],[t,.55],[t+.25,1],[t+1.15,0],[hr-.5,0],[hr,.55]]};return i<0&&(r.glow=[[0,0],[1.2,0],[t,.6],[t+.25,1],[t+1.15,0]]),{part:`dust${i>0?"r":"l"}${e+1}`,x:.5+i*(.27+e*.03),y:.035+e%2*.03,act:r}})),lS=[-2,-1,0,1,2].map(i=>({line:[[.5+i*.035,.32],[.5+i*.075,.05]],width:.022,part:"broom"})),Xp={id:"broom",label:"Broom",family:"tools",keywords:["cleaned up","cleanup","cleared out","deleted"],weak:["tidy","removed","cleared"],except:["cleared up"],outline:[{line:[[.5,.97],[.5,.42]],width:.045,part:"broom"},{line:[[.43,.42],[.57,.42],[.59,.33],[.41,.33],[.43,.42]],width:.03,part:"broom"},{line:[[.41,.32],[.31,.03],[.69,.03],[.59,.32]],width:.028,part:"broom"},...lS,...Vp.map(({x:i,y:e,part:t})=>({fill:T(i,e,.027),weight:4,part:t}))],motion:{kind:"acts",seconds:hr,acts:{broom:{turn:[[0,0],[1,17],[3,-17],[hr,0]],pivot:[.5,.97]},...Object.fromEntries(Vp.map(({part:i,act:e})=>[i,e]))}},scene:{seconds:4}};var cS=4,Hp=[[.46,.9],[.34,.78],[.22,.6]].map(([i,e],t)=>{let n=.2+t*.35,r={wide:[[n,.08],[n+.9,1],[3,1],[3.9,.08]],pivot:[.1,i]};return{part:`line${t+1}`,line:[[.1,i],[e,i]],act:r}}),Yp=i=>[[i,.76],[i+.03,.86],[i+.21,.86],[i+.24,.76]],Wp={id:"browser",label:"Browser",family:"tools",keywords:["browser","website","web page"],weak:["tab","tabs","the site"],outline:[{line:O(.02,.07,.98,.93,.05),width:.035},{line:[[.03,.75],[.97,.75]],width:.022},{line:Yp(.08),width:.028},{line:Yp(.35),width:.028},{fill:T(.115,.625,.032),weight:2},{line:O(.19,.575,.91,.675,.045),width:.022},...Hp.map(({part:i,line:e})=>({line:e,width:.042,weight:1.3,part:i}))],motion:{kind:"acts",seconds:cS,acts:Object.fromEntries(Hp.map(({part:i,act:e})=>[i,e]))}};var qp={id:"bucket",label:"Bucket",family:"home",keywords:["bucket","buckets","pail","mop","mopping","mop the floor","car wash","wash the car"],except:["bucket list"],outline:[{arc:[.5,.62,.39,0,360],ry:.09,width:.042},{line:[[.11,.62],[.21,.1]],width:.048},{line:[[.89,.62],[.79,.1]],width:.048},{arc:[.5,.1,.29,180,360],ry:.065,width:.045},{arc:[.5,.42,.35,188,352],ry:.08,width:.022},{arc:[.5,.62,.39,0,180],ry:.34,width:.03},{line:[[.41,.955],[.59,.955]],width:.06,weight:1.3},{fill:T(.11,.62,.035)},{fill:T(.89,.62,.035)}],motion:{kind:"rock",seconds:2.6,degrees:12}};var $p={id:"bulb",label:"Light bulb",family:"home",keywords:["lights","light bulb","lamp","lamps","christmas lights","holiday lights","light is on","light is off","light is now on","light is now off"],weak:["bright","dim"],outline:[{arc:[.5,.63,.33,-55,235],width:.045,weight:1.2},{line:[[.311,.36],[.38,.27]],width:.04},{line:[[.689,.36],[.62,.27]],width:.04},{line:[[.37,.24],[.63,.24]],width:.035},{line:[[.37,.165],[.63,.165]],width:.035},{line:[[.42,.09],[.58,.09]],width:.035},{line:[[.44,.27],[.4,.58],[.46,.52],[.5,.6],[.54,.52],[.6,.58],[.56,.27]],width:.018}],motion:[{kind:"pulse",seconds:2.8,amount:.04},{kind:"flash",seconds:2.8,low:.45}]};var hS=[[.32,.72],[.46,.8],[.56,.69],[.69,.75]].map(([i,e])=>({line:[[i-.02,e-.012],[i+.02,e+.012]],width:.026,weight:1.4,part:"top"})),dS=Array.from({length:41},(i,e)=>[.08+e*.021,.485+.028*Math.cos(e/40*Math.PI*10)]),Zp={id:"burger",label:"Burger",family:"home",keywords:["burger","burgers","hamburger","hamburgers","cheeseburger","cheeseburgers"],outline:[{arc:[.5,.58,.41,0,180],ry:.33,width:.045,part:"top"},{line:[[.09,.58],[.91,.58]],width:.04,part:"top"},...hS,{line:dS,width:.03},{line:O(.08,.29,.92,.41,.055),width:.04},{line:[[.1,.22],[.9,.22],[.89,.15],[.85,.1],[.78,.07],[.22,.07],[.15,.1],[.11,.15],[.1,.22]],width:.042}],motion:{kind:"shift",part:"top",seconds:3,y:.06}};var Zl=[[.24,.24],[.7,.24]].map((i,e)=>{let t=`wheel${e+1}`,n=[{arc:[...i,.1,0,360],width:.04,weight:1.2},...[0,60,120].map(r=>({line:[I(i,.065,r),I(i,.065,r+180)],width:.015,part:t}))];return{centre:i,part:t,pieces:n}}),Jp={id:"bus",label:"Bus",family:"travel",keywords:["bus","buses","school bus","bus stop","public transit","public transport"],outline:[{line:[[.11,.24],[.02,.24],[.02,.78],[.07,.84],[.93,.84],[.98,.78],[.98,.24],[.83,.24]],width:.042},{line:[[.37,.24],[.57,.24]],width:.042},...[.08,.265,.45,.635].map(i=>({line:[[i,.54],[i,.74],[i+.13,.74],[i+.13,.54],[i,.54]],width:.024})),{line:[[.83,.24],[.83,.74],[.91,.74],[.91,.24]],width:.024},{line:[[.02,.44],[.83,.44]],width:.022},...Zl.flatMap(({pieces:i})=>i)],motion:[{kind:"hands",pivot:[.5,.24],turns:Object.fromEntries(Zl.map(({part:i})=>[i,2.4])),pivots:Object.fromEntries(Zl.map(({part:i,centre:e})=>[i,e]))},{kind:"bob",seconds:1.6,y:.012}]};var Jl=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},Kp={id:"butterfly",label:"Butterfly",family:"home",keywords:["butterfly","butterflies","moth","moths"],outline:[{arc:[.5,.48,.035,0,360],ry:.24,width:.03},...W(Jl([[.49,.72],[.45,.86],[.36,.95]]),{width:.022}),...W(Jl([[.46,.6],[.3,.82],[.1,.88],[.03,.74],[.09,.56],[.26,.48],[.46,.5]]),{width:.042}),...W(Jl([[.46,.48],[.28,.46],[.14,.34],[.16,.16],[.28,.08],[.4,.2],[.47,.38]]),{width:.042}),{arc:[.18,.7,.06,0,360],width:.024},{arc:[.82,.7,.06,0,360],width:.024},{arc:[.28,.26,.045,0,360],width:.024},{arc:[.72,.26,.045,0,360],width:.024}],motion:[{kind:"sway",seconds:1.8,degrees:50},{kind:"bob",seconds:3.6,y:.03}]};var os=(i,e,t,n)=>Array.from({length:9},(r,s)=>I(i,e,t+(n-t)*s/8)),jp=i=>[[.39,.32+i],...os([.25,.44+i],.12,270,180),...os([.19,.64+i],.06,180,0),...os([.29,.48+i],.04,180,270),[.39,.44+i]],uS=i=>i.map(([e,t])=>[1-e,t]),pS=[[.5,.8],[.45,.66],[.55,.62],[.47,.48],[.54,.34],[.46,.22]].map(([i,e])=>({line:[[i,e-.025],[i,e+.025]],width:.022,weight:1.4})),Qp={id:"cactus",label:"Cactus",family:"home",keywords:["cactus","cacti","cactuses","succulent","succulents","the desert"],outline:[{line:[[.39,.05],...jp(0),...os([.5,.85],.11,180,90)],width:.044},{line:[[.61,.05],...uS(jp(.1)),...os([.5,.85],.11,0,90)],width:.044},...pS,{line:[[.12,.05],[.88,.05]],width:.038}],motion:{kind:"sway",seconds:6,degrees:30}};var fS=[.32,.5,.68].flatMap((i,e)=>[{line:[[i,.61],[i,.76]],width:.034},{line:[[i,.81],[i-.03,.85],[i-.022,.89],[i,.95],[i+.022,.89],[i+.03,.85],[i,.81]],width:.022,weight:1.5,part:`flame${e+1}`}]),mS=Array.from({length:61},(i,e)=>[.13+e/60*.74,.42-.055*Math.abs(Math.sin(e/60*Math.PI*5))]),ef={id:"cake",label:"Cake",family:"good news",keywords:["cake","cakes","birthday cake","dessert","desserts"],weak:[],except:["piece of cake","icing on the cake","takes the cake"],outline:[{line:[[.13,.1],[.13,.54],[.15,.58],[.19,.6],[.81,.6],[.85,.58],[.87,.54],[.87,.1]],width:.045},{line:mS,width:.034},{line:[[.13,.22],[.87,.22]],width:.022},{line:[[.04,.08],[.96,.08]],width:.045},...fS],motion:{kind:"signal",parts:["flame1","flame3","flame2"],seconds:2.2,low:.4}};var gS={"1,0":"key1","2,2":"key2","0,1":"key3","2,3":"key4"},wS=[.52,.395,.27,.145].flatMap((i,e)=>[.31,.5,.69].map((t,n)=>{let r=gS[`${n},${e}`];return{line:[[t-.03,i],[t+.03,i]],width:.06,weight:1.6,...r?{part:r}:{}}})),tf={id:"calculator",label:"Calculator",family:"data",keywords:["calculator","calculate","calculated","calculation","calculations","multiplied by","divided by","square root","math"],weak:["equals","sum"],outline:[{line:O(.16,.03,.84,.97,.07),width:.045},{line:O(.27,.67,.73,.86,.025),width:.032},...wS],motion:{kind:"signal",parts:["key1","key2","key3","key4"],seconds:2.8,low:.35}};var yS=[.53,.36,.19].flatMap(i=>[.2,.37,.54,.71].map(e=>({line:[[e,i],[e+.09,i]],width:.075,weight:1.3}))),nf={id:"calendar",label:"Calendar",family:"time",keywords:["calendar","appointment","meeting"],weak:["event","events","date"],except:["in the event","in any event","up to date","to date","out of date"],outline:[{line:O(.08,.05,.92,.85,.05),width:.04},{line:[[.08,.66],[.92,.66]],width:.035},{line:[[.3,.75],[.3,.97]],width:.05,weight:1.3},{line:[[.7,.75],[.7,.97]],width:.05,weight:1.3},...yS],motion:{kind:"sway",seconds:7,degrees:28}};var rf={id:"camera",label:"Camera",family:"home",keywords:["camera","cameras"],weak:["motion","footage"],outline:[{line:O(.02,.16,.98,.72,.06),width:.04},{line:[[.32,.72],[.39,.85],[.61,.85],[.68,.72]],width:.04},{arc:[.5,.44,.2,0,360],width:.04,part:"lens"},{arc:[.5,.44,.1,0,360],width:.035,part:"lens"},{line:[[.8,.62],[.88,.62]],width:.04,weight:1.4}],motion:{kind:"pulse",part:"lens",centre:[.5,.44],seconds:2,amount:.1}};var sn=(i,e,t,n)=>Array.from({length:13},(r,s)=>{let[o,a]=[s/12,1-s/12],l=c=>a**3*i[c]+3*a*a*o*e[c]+3*a*o*o*t[c]+o**3*n[c];return[l(0),l(1)]}),sf=i=>i.map(([e,t])=>[1-e,t]),_S=[[.08,.03],[.94,.21],[.92,.32],[.06,.14],[.08,.03]],bS=[[.227,.175],[.06,.21],[.08,.32],[.5,.232]],xS=[[.5,.118],[.92,.03],[.94,.14],[.773,.175]],of={id:"campfire",label:"Campfire",family:"home",keywords:["campfire","campfires","bonfire","fire pit","firewood","marshmallows","smores"],outline:[{line:_S,width:.038},{line:bS,width:.038},{line:xS,width:.038},{line:sn([.32,.36],[.16,.46],[.22,.6],[.25,.72]),width:.044,part:"fire"},{line:sn([.25,.72],[.33,.68],[.36,.64],[.37,.58]),width:.04,part:"fire"},{line:sn([.37,.58],[.4,.72],[.5,.82],[.48,.98]),width:.044,part:"fire"},{line:sn([.48,.98],[.6,.88],[.65,.74],[.63,.6]),width:.044,part:"fire"},{line:sf(sn([.25,.74],[.33,.7],[.36,.66],[.37,.6])),width:.04,part:"fire"},{line:sf(sn([.32,.36],[.16,.46],[.22,.62],[.25,.74])),width:.044,part:"fire"},{line:sn([.44,.36],[.36,.46],[.48,.52],[.5,.64]),width:.03,part:"heart"},{line:sn([.5,.64],[.6,.54],[.64,.44],[.56,.36]),width:.03,part:"heart"}],motion:[{kind:"pulse",part:"fire",centre:[.5,.36],seconds:1.3,amount:.04},{kind:"pulse",part:"heart",centre:[.5,.36],seconds:.9,amount:.12}]};var af={id:"candle",label:"Candle",family:"home",keywords:["candle","candles","candlelight","candle light","scented candle"],outline:[{line:[[.34,.2],[.34,.6],[.66,.6],[.66,.2]],width:.042},{line:[[.34,.6],[.4,.53],[.44,.44],[.48,.44],[.51,.53],[.56,.5],[.6,.53],[.66,.6]],width:.026},{line:[[.5,.6],[.5,.7]],width:.026},{line:[[.5,.98],[.56,.88],[.595,.79],[.575,.715],[.5,.68],[.425,.715],[.405,.79],[.44,.88],[.5,.98]],width:.036,weight:1.4,part:"flame"},{line:O(.12,.12,.8,.2,.035),width:.036},{line:[[.24,.12],[.3,.04],[.62,.04],[.68,.12]],width:.036},{arc:[.87,.18,.075,0,360],width:.032}],motion:[{kind:"pulse",part:"flame",centre:[.5,.68],seconds:1.3,amount:.09},{kind:"bob",part:"flame",seconds:2.1,x:.008}]};var Kl=[[.25,.3],[.75,.3]].map((i,e)=>{let t=`wheel${e+1}`,n=[{arc:[...i,.115,0,360],width:.04,weight:1.2},...[0,60,120].map(r=>({line:[I(i,.08,r),I(i,.08,r+180)],width:.015,part:t}))];return{centre:i,part:t,pieces:n}}),lf={id:"car",label:"Car",family:"travel",keywords:["car","traffic jam","commute"],weak:["drive","driving","road"],except:["c drive","d drive","hard drive","drive letter","flash drive","down the road"],outline:[{line:[[.11,.3],[.02,.32],[.02,.48],[.17,.54],[.32,.76],[.66,.76],[.82,.54],[.98,.48],[.98,.32],[.89,.3]],width:.04},{line:[[.39,.3],[.61,.3]],width:.04},{line:[[.26,.55],[.36,.69],[.47,.69],[.47,.55],[.26,.55]],width:.022},{line:[[.53,.55],[.53,.69],[.63,.69],[.73,.55],[.53,.55]],width:.022},...Kl.flatMap(({pieces:i})=>i)],motion:[{kind:"hands",pivot:[.5,.3],turns:Object.fromEntries(Kl.map(({part:i})=>[i,2.4])),pivots:Object.fromEntries(Kl.map(({part:i,centre:e})=>[i,e]))},{kind:"rock",seconds:3.2,degrees:2}]};var cf={id:"carrot",label:"Carrot",family:"home",keywords:["carrot","carrots","vegetable","vegetables","veggies"],except:["carrot and stick"],outline:[{line:[[.06,.06],[.2,.36],[.32,.58],[.39,.66],[.48,.7],[.58,.68],[.66,.61],[.69,.51],[.67,.42],[.6,.34],[.38,.21],[.06,.06]],width:.045},{line:[[.27,.49],[.37,.42]],width:.028},{line:[[.42,.24],[.35,.31]],width:.028},{line:[[.55,.32],[.47,.41]],width:.028},{line:[[.6,.66],[.52,.76],[.5,.87],[.55,.95],[.62,.88],[.64,.77],[.6,.66]],width:.034,part:"leaves"},{line:[[.62,.64],[.69,.77],[.79,.86],[.91,.89],[.88,.77],[.78,.68],[.62,.64]],width:.034,part:"leaves"},{line:[[.66,.6],[.77,.63],[.88,.61],[.95,.54],[.87,.48],[.76,.51],[.66,.6]],width:.034,part:"leaves"}],motion:{kind:"rock",seconds:3,degrees:11}};var uf=4.8,hf=.085,jl=i=>[[0,0],[1.2,i],[3.6,-i],[uf,0]],Ql=.08,df=[[.38,.13],[.78,.13]].map((i,e)=>{let t=`wheel${e+1}`,n=[{arc:[...i,hf,0,360],width:.035,weight:1.3,part:t},...[0,90].map(s=>({line:[I(i,.07,s),I(i,.07,s+180)],width:.018,part:t}))],r={x:jl(Ql),turn:jl(-Ql/hf*180/Math.PI),pivot:i};return{part:t,pieces:n,act:r}}),pf={id:"cart",label:"Shopping cart",family:"money",keywords:["cart","shopping list"],weak:["orders","ordered"],outline:[{line:[[.02,.9],[.14,.9],[.32,.28],[.84,.28]],width:.045,part:"cart"},{line:[[.18,.76],[.97,.76],[.86,.4],[.29,.4]],width:.04,part:"cart"},{line:[[.23,.58],[.91,.58]],width:.02,part:"cart"},...[[.4,.42],[.58,.58],[.77,.74]].map(([i,e])=>({line:[[i,.75],[e,.41]],width:.02,part:"cart"})),...df.flatMap(({pieces:i})=>i)],motion:{kind:"acts",seconds:uf,acts:{cart:{x:jl(Ql)},...Object.fromEntries(df.map(({part:i,act:e})=>[i,e]))}}};var ff={id:"castle",label:"Castle",family:"travel",keywords:["castle","castles","fortress","kingdom","medieval","palace"],outline:[...W([[.08,.05],[.08,.56],[.03,.62],[.03,.76],[.1,.76],[.1,.69],[.16,.69],[.16,.76],[.23,.76],[.23,.69],[.29,.69],[.29,.76],[.36,.76],[.36,.62],[.31,.56],[.31,.05]],{width:.036}),{line:[[.36,.52],[.41,.52],[.41,.45],[.47,.45],[.47,.52],[.53,.52],[.53,.45],[.59,.45],[.59,.52],[.64,.52]],width:.034},{line:[[.05,.05],[.95,.05]],width:.04},{line:[[.41,.05],[.41,.22]],width:.034},{arc:[.5,.22,.09,0,180],width:.034},{line:[[.59,.22],[.59,.05]],width:.034},...W([[.195,.36],[.195,.48]],{width:.045,weight:1.3}),...W([[.195,.69],[.195,.96]],{width:.024}),{line:[[.195,.96],[.36,.905],[.195,.85]],width:.026,weight:1.2,part:"flag1"},{line:[[.805,.96],[.97,.905],[.805,.85]],width:.026,weight:1.2,part:"flag2"}],motion:[{kind:"pulse",part:"flag1",centre:[.195,.905],seconds:1.3,amount:.14},{kind:"pulse",part:"flag2",centre:[.805,.905],seconds:1.5,amount:.14},{kind:"sway",seconds:7,degrees:22}]};var mf=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},gf={id:"cat",label:"Cat",family:"home",keywords:["cat","cats","kitten","kittens","kitty","litter box","cat food"],except:["cat 5","cat 6"],outline:[{arc:[.5,.46,.35,160,380],ry:.36,width:.042},{line:[[.171,.583],[.15,.95],[.38,.79],[.62,.79],[.85,.95],[.829,.583]],width:.042},...W([[.22,.72],[.215,.84],[.29,.79]],{width:.02}),...W(mf([[.27,.53],[.35,.6],[.43,.52],[.35,.47]],!0),{width:.022}),{fill:[[.35,.59],[.375,.535],[.35,.48],[.325,.535]],weight:2.4},{fill:[[.65,.59],[.675,.535],[.65,.48],[.625,.535]],weight:2.4},{fill:[[.45,.4],[.55,.4],[.5,.34]],weight:2},{line:mf([[.38,.27],[.44,.24],[.5,.33],[.56,.24],[.62,.27]]),width:.024},...W([[.29,.38],[.02,.44]],{width:.018}),...W([[.29,.32],[.04,.26]],{width:.018})],motion:{kind:"rock",seconds:4.4,degrees:7}};var wf={id:"chair",label:"Chair",family:"home",keywords:["chair","chairs","armchair","armchairs","dining chair","dining chairs"],weak:["dining room"],except:["chair lift","chair of","committee chair"],outline:[...W([[.26,.47],[.24,.95]],{width:.05}),{line:[[.24,.91],[.76,.91]],width:.055},{line:[[.25,.76],[.75,.76]],width:.04},{line:[[.255,.61],[.745,.61]],width:.04},{line:[[.26,.47],[.74,.47],[.86,.35],[.14,.35],[.26,.47]],width:.05},...W([[.17,.35],[.15,.04]],{width:.05}),...W([[.32,.35],[.31,.14]],{width:.036})],motion:{kind:"sway",seconds:6,degrees:38},depth:.14};var vS=(i,e)=>[[i,e+.13],[i+.035,e+.05],[i,e],[i-.035,e+.05],[i,e+.13]],SS=[[.09,.42],[.29,.42]],yf={id:"chandelier",label:"Chandelier",family:"home",keywords:["chandelier","chandeliers","dining room light","dining room lights","pendant light","pendant lights"],outline:[{line:[[.4,.97],[.6,.97]],width:.045},{line:[[.5,.97],[.5,.72]],width:.026},{line:[[.5,.72],[.56,.62],[.53,.46],[.57,.3],[.5,.18],[.43,.3],[.47,.46],[.44,.62],[.5,.72]],width:.034},{fill:T(.5,.1,.035)},{arc:[.27,.38,.18,180,340],ry:.18,width:.036},{arc:[.73,.38,.18,200,360],ry:.18,width:.036},{arc:[.37,.38,.08,180,330],ry:.09,width:.03},{arc:[.63,.38,.08,210,360],ry:.09,width:.03},...SS.flatMap(([i,e],t)=>[...W([[i-.055,e-.03],[i+.055,e-.03]],{width:.035}),...W([[i,e-.03],[i,e+.11]],{width:.045}),...W(vS(i,e+.15),{width:.026,weight:1.3,part:`flame${t+1}`})])],motion:[{kind:"sway",seconds:6,degrees:24},{kind:"signal",parts:["flame1","flame2"],seconds:2.4,low:.45}]};var _f=[.5,.78,.42,.9,.62].map((i,e)=>{let t=.04+(e+.15)*.184,n=t+.129,r=[[t,.07],[t,i],[n,i],[n,.07]],s=`bar${e+1}`;return{part:s,pieces:[{fill:r,part:s},{line:r,width:.015,part:s}]}}),bf={id:"chart",label:"Chart",family:"data",keywords:["analytics","chart","charts","graph","graphs"],outline:[..._f.flatMap(({pieces:i})=>i),{line:[[.02,.04],[.98,.04]],width:.025}],motion:{kind:"grow",parts:_f.map(({part:i})=>i),base:.07,seconds:5}};var xf={id:"check",label:"Check mark",family:"good news",keywords:["finished","completed"],weak:["done","success","complete"],except:["you finished","you have finished","you've finished","you are finished","you're finished"],outline:[{line:[[.08,.5],[.38,.19],[.92,.83]],width:.11}],motion:{kind:"draw",seconds:5}};var vf={id:"cheese",label:"Cheese",family:"home",keywords:["cheese","cheeses","cheddar","mozzarella","parmesan"],outline:[{line:[[.05,.48],[.62,.86],[.75,.81],[.86,.72],[.92,.61],[.95,.48],[.05,.48]],width:.042},{line:[[.05,.48],[.05,.12],[.95,.12],[.95,.48]],width:.045},{arc:[.28,.29,.075,0,360],width:.032},{arc:[.54,.34,.055,0,360],width:.03},{arc:[.76,.25,.085,0,360],width:.032},{arc:[.66,.64,.075,0,360],ry:.05,width:.028}],motion:{kind:"sway",seconds:6,degrees:30}};var Sf={id:"cherry",label:"Cherries",family:"home",keywords:["cherry","cherries","cherry pie","berries","strawberry","strawberries","blueberries"],except:["cherry pick","cherry picked","cherry picking"],outline:[{arc:[.27,.26,.2,0,360],width:.045},{arc:[.73,.21,.17,0,360],width:.045},{line:[[.28,.42],[.32,.6],[.41,.78],[.54,.93]],width:.034},{line:[[.72,.35],[.7,.55],[.64,.74],[.54,.93]],width:.034},{line:[[.54,.93],[.66,.96],[.79,.93],[.89,.84],[.94,.71],[.81,.72],[.69,.77],[.6,.84],[.54,.93]],width:.034},{arc:[.27,.26,.11,110,175],width:.026},{arc:[.73,.21,.09,110,175],width:.026}],motion:{kind:"rock",seconds:2.8,degrees:12}};var MS=[[.74,.21],[.78,.36],[.785,.52],[.75,.67],[.68,.79],[.58,.87],[.52,.97],[.46,.87],[.36,.81],[.3,.71],[.18,.55],[.17,.46],[.23,.4],[.31,.43],[.38,.49],[.5,.51],[.5,.43],[.4,.34],[.31,.27],[.28,.21]],Mf={id:"chess",label:"Chess knight",family:"home",keywords:["chess","chess game","chess board","chessboard","checkmate","chess move","chess piece"],outline:[{line:MS,width:.045,weight:1.3},{line:O(.18,.04,.84,.17,.04),width:.045},{line:[[.28,.21],[.74,.21]],width:.03},{fill:T(.42,.7,.032),weight:2},{line:[[.58,.78],[.65,.67],[.68,.53],[.67,.38]],width:.026}],motion:{kind:"sway",seconds:5,degrees:34}};var dr=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},Af={id:"chicken",label:"Chicken",family:"home",keywords:["chickens","henhouse","hen","hens","rooster","roosters"],outline:[{line:dr([[.78,.76],[.7,.83],[.59,.78],[.54,.64],[.42,.54],[.28,.58]]),width:.042},{line:dr([[.28,.58],[.24,.72],[.12,.82]]),width:.042},{line:dr([[.12,.82],[.12,.72],[.03,.68]]),width:.042},{line:dr([[.03,.68],[.08,.58],[.04,.5],[.1,.36],[.24,.23],[.44,.18],[.64,.23],[.76,.38],[.79,.54],[.8,.66]]),width:.042},{line:[[.78,.76],[.93,.7],[.8,.66]],width:.036},{line:dr([[.59,.8],[.55,.92],[.64,.9],[.69,.98],[.74,.9],[.82,.91],[.76,.8]]),width:.032},{arc:[.85,.57,.04,0,360],ry:.06,width:.026},{fill:T(.7,.72,.028),weight:2.4},{line:dr([[.58,.44],[.42,.44],[.24,.46],[.3,.33],[.46,.3]],!0),width:.03,part:"wing"},{line:[[.4,.18],[.4,.04],[.5,.04]],width:.028},{line:[[.55,.19],[.55,.04],[.65,.04]],width:.028}],motion:[{kind:"flap",part:"wing",hinge:.45,seconds:1.4,degrees:45},{kind:"rock",seconds:1.8,degrees:6}]};var Tf={id:"chicken-wing",label:"Chicken wing",family:"home",keywords:["chicken wing","chicken wings","hot wings","wings order","fried chicken","chicken","drumstick","drumsticks"],except:["chicken coop","chicken pox"],outline:[{line:[[.35,.4],[.34,.52],[.36,.66],[.42,.79],[.52,.89],[.65,.94],[.78,.92],[.88,.85],[.94,.74],[.94,.61],[.88,.49],[.78,.4],[.65,.35],[.52,.33],[.41,.34],[.35,.4]],width:.045},{line:[[.35,.4],[.2,.25]],width:.038},{line:[[.41,.34],[.26,.19]],width:.038},{arc:[.13,.22,.075,25,270],width:.038},{arc:[.22,.13,.075,180,425],width:.038},{line:[[.84,.72],[.8,.79],[.73,.83],[.65,.84]],width:.028},{line:[[.47,.5],[.51,.46]],width:.026},{line:[[.61,.5],[.65,.46]],width:.026},{line:[[.5,.65],[.54,.61]],width:.026}],motion:{kind:"rock",seconds:2.8,degrees:14}};var Ef={id:"chili",label:"Chili pepper",family:"home",keywords:["chili","chilis","chili pepper","chili peppers","hot sauce","spicy","jalapeno","jalapenos","salsa"],outline:[{line:[[.88,.69],[.89,.56],[.85,.42],[.76,.29],[.63,.18],[.47,.1],[.29,.06],[.05,.08],[.22,.15],[.36,.24],[.46,.36],[.51,.5],[.54,.61],[.58,.7]],width:.045},{line:[[.55,.68],[.62,.79],[.73,.82],[.85,.79],[.92,.67],[.83,.71],[.75,.66],[.66,.71],[.55,.68]],width:.036},{line:[[.73,.82],[.75,.89],[.82,.95]],width:.045},{line:[[.79,.56],[.75,.43],[.66,.32],[.55,.23]],width:.028}],motion:{kind:"rock",seconds:2.6,degrees:14}};var AS=[.32,.44,.56,.68].flatMap(i=>[{line:[[i,.8],[i,.95]],width:.036,part:"top"},{line:[[.8,i],[.95,i]],width:.036,part:"right"},{line:[[i,.2],[i,.05]],width:.036,part:"bottom"},{line:[[.2,i],[.05,i]],width:.036,part:"left"}]),Pf={id:"chip",label:"Computer chip",family:"data",keywords:["processor","processors","microchip","computer chip","graphics card","gpu","firmware","esp32"],outline:[{line:O(.2,.2,.8,.8,.05),width:.045},{line:O(.35,.35,.65,.65,.03),width:.03},...AS],motion:{kind:"signal",parts:["top","right","bottom","left"],seconds:2.4,low:.25}};var Rf=Array.from({length:11},(i,e)=>I([.5,.89],e%2?.045:.1,90+e*36)),TS=[[.47,.65],[.38,.46],[.59,.49],[.28,.23],[.5,.28],[.7,.22]].map(([i,e],t)=>({fill:T(i,e,.036),weight:2.6,part:`light${t%3+1}`})),Cf={id:"christmas-tree",label:"Christmas tree",family:"home",keywords:["christmas tree","christmas trees","tree lights","the tree is on","the tree is off","christmas eve","ornaments"],outline:[...W([[.5,.81],[.33,.58],[.41,.58],[.21,.36],[.31,.36],[.09,.13],[.5,.13]],{width:.045}),{line:[[.42,.13],[.42,.03],[.58,.03],[.58,.13]],width:.04},{line:Rf,width:.022,weight:1.3},{fill:Rf,weight:1},...TS],motion:{kind:"signal",parts:["light1","light2","light3"],seconds:2.4,low:.15}};var Po=18*Math.PI/180,ES=i=>i.map(([e,t])=>[.47+e*Math.cos(Po)-t*Math.sin(Po),.43+e*Math.sin(Po)+t*Math.cos(Po)]),kn=(i,e)=>Array.from({length:9},(t,n)=>[i-.055*Math.cos(n*Math.PI/8),e+.055*Math.sin(n*Math.PI/8)]),In=(i,e,t)=>({line:ES(i),width:e,part:t}),kf={id:"clap",label:"Clapping hands",family:"good news",keywords:["round of applause","applause","clap","clapping","bravo","proud of you"],outline:[In([[-.2,.18],...kn(-.145,.2),...kn(-.035,.27),...kn(.075,.25),...kn(.185,.16),[.24,-.16],[.18,-.28],[.12,-.36],[-.08,-.36],[-.12,-.28],[-.28,-.12],[-.35,.02],[-.31,.07],[-.26,.05],[-.2,-.04],[-.2,.18]],.038,"front"),In([[-.09,.2],[-.09,0]],.028,"front"),In([[.02,.25],[.02,0]],.028,"front"),In([[.13,.17],[.13,0]],.028,"front"),In([[.15,.29],...kn(.215,.35),[.27,.35],...kn(.325,.29),[.38,.27],...kn(.435,.17),[.49,-.1],[.42,-.24],[.3,-.32]],.036,"back"),In([[.27,.34],[.27,.22]],.028,"back"),In([[.38,.27],[.38,.06]],.028,"back"),{line:[[.12,.66],[.02,.7]],width:.034,part:"ray1"},{line:[[.2,.79],[.11,.88]],width:.034,part:"ray2"},{line:[[.34,.85],[.31,.97]],width:.034,part:"ray3"}],motion:[{kind:"shift",part:"front",seconds:.9,x:-.05},{kind:"shift",part:"back",seconds:.9,x:.05}]};var tc=[.06,.65],ec=14,[If,PS]=[.88,.11];function Lf(i,e,t){let n=(o,a)=>{let[l,c]=I([0,0],1,e);return[tc[0]+o*l-a*c,tc[1]+o*c+a*l]},[r,s]=[i,i+PS];return[{line:[n(0,r),n(If,r),n(If,s),n(0,s),n(0,r)],width:.022,part:t},...[.1,.32,.54,.76].map(o=>({fill:[n(o-.06,r),n(o+.05,r),n(o+.11,s),n(o,s)],weight:1.6,part:t}))]}var Df={id:"clapperboard",label:"Clapperboard",family:"media",keywords:["filming","home movie","home movies"],weak:["film","filmed"],outline:[...Lf(-.12,0,"board"),...Lf(.01,ec,"arm"),{line:[[.06,.53],[.06,.04],[.94,.04],[.94,.53]],width:.04},{line:[[.07,.3],[.93,.3]],width:.025},{line:[[.38,.29],[.38,.05]],width:.025},{line:[[.66,.29],[.66,.05]],width:.025}],motion:{kind:"acts",seconds:3.2,acts:{arm:{turn:[[.6,0],[.85,-ec],[1.5,-ec],[2.4,0]],pivot:tc}}}};var RS=[.6,.41,.22].flatMap((i,e)=>[{line:[[.24,i],[.3,i-.06],[.4,i+.07]],width:.032,part:`row${e+1}`},{line:[[.5,i],[.75,i]],width:.032,part:`row${e+1}`}]),Nf={id:"clipboard",label:"Clipboard",family:"data",keywords:["clipboard","checklist","checklists","to-do list","chore list","inspection","inspections"],outline:[{line:[[.32,.85],[.12,.85],[.12,.03],[.88,.03],[.88,.85],[.68,.85]],width:.045},{line:[[.32,.77],[.32,.89],[.41,.89],[.43,.97],[.57,.97],[.59,.89],[.68,.89],[.68,.77],[.32,.77]],width:.04},...RS],motion:{kind:"signal",parts:["row1","row2","row3"],seconds:3.2,low:.3}};var ur=[.5,.5],CS=Array.from({length:12},(i,e)=>({line:[I(ur,e%3?.375:.33,e*30),I(ur,.41,e*30)],width:.02})),Uf={id:"clock",label:"Clock",family:"time",keywords:["schedule","routine"],outline:[{arc:[...ur,.47,0,360],width:.035},...CS,{line:[ur,[.31,.61]],width:.05,weight:1.6,part:"hour"},{line:[ur,[.777,.66]],width:.035,weight:1.6,part:"minute"}],motion:{kind:"hands",pivot:ur,turns:{minute:5,hour:60}}};var Of={id:"cloud",label:"Cloud",family:"data",keywords:["cloud","backup","backups","synced"],weak:["sync","upload"],except:["backup plan","in sync"],outline:[..._i(-.17),{line:[[.495,.33],[.495,.58]],width:.05,weight:1.3,part:"arrow"},{line:[[.39,.5],[.495,.61],[.6,.5]],width:.05,weight:1.3,part:"arrow"}],motion:[{kind:"bob",seconds:3.6,y:.025},{kind:"shift",part:"arrow",seconds:1.8,y:.05}]};var Ff={id:"cocktail",label:"Cocktail",family:"good news",keywords:["cocktail","cocktails","martini","margarita","mojito","happy hour"],weak:["drink","drinks"],outline:[{line:[[.5,.4],[.09,.84],[.91,.84],[.5,.4]],width:.045},{line:[[.22,.7],[.78,.7]],width:.024},{line:[[.5,.4],[.5,.08]],width:.042},{line:[[.27,.06],[.73,.06]],width:.045},{line:[[.44,.52],[.74,.97]],width:.024,part:"olive"},{arc:[.527,.65,.075,0,360],width:.03,part:"olive"},{fill:T(.527,.65,.025),weight:2,part:"olive"}],motion:[{kind:"rock",seconds:3.6,degrees:7},{kind:"bob",seconds:2.4,x:.02,part:"olive"}]};var Bf=[.33,.47,.61].map((i,e)=>{let t=Array.from({length:25},(s,o)=>[i+.032*Math.sin(o/24*Math.PI*2.4+e),.64+o/24*.3]),n=e*1.05,r={y:[[n,0],[n+2.2,.05],[4.9,0]],high:[[n,.12],[n+1.4,1],[n+2.2,1.05],[4.9,.12]],glow:[[n,.15],[n+.7,.95],[n+1.5,.8],[n+2.2,.15]],pivot:[i,.62]};return{part:`wisp${e+1}`,line:t,act:r}}),zf={id:"coffee",label:"Coffee",family:"home",keywords:["coffee","good morning","wake up"],outline:[{arc:[.47,.56,.29,0,360],ry:.045,width:.025},{line:[[.18,.56],[.2,.36],[.27,.22],[.36,.16],[.58,.16],[.67,.22],[.74,.36],[.76,.56]],width:.035},{arc:[.76,.41,.11,100,-112],width:.03},{arc:[.47,.13,.44,0,360],ry:.065,width:.025},...Bf.map(({line:i,part:e})=>({line:i,width:.022,weight:1.3,part:e}))],motion:{kind:"acts",seconds:4.9,acts:Object.fromEntries(Bf.map(({part:i,act:e})=>[i,e]))},scene:{seconds:4}};var Gf={id:"coin",label:"Coin",family:"money",keywords:["coin","coins","cash","money","dollar","dollars"],weak:["cents","cost","costs"],outline:[{arc:[.5,.5,.45,0,360],width:.05},{arc:[.5,.5,.36,0,360],width:.02},{arc:[.5,.585,.105,25,270],ry:.085,width:.045,weight:1.3},{arc:[.5,.415,.105,90,-155],ry:.085,width:.045,weight:1.3},{line:[[.5,.74],[.5,.26]],width:.034}],motion:{kind:"sway",seconds:3.2,degrees:60}};var ic=[.27,.27],as=(i,e)=>{let[t,n]=I(ic,.2,i);return[[t,n],[t+e*Math.SQRT1_2,n+e*Math.SQRT1_2]]},Vf={id:"comet",label:"Comet",family:"data",keywords:["comet","comets","meteor","meteors","meteor shower","asteroid","asteroids"],outline:[{arc:[...ic,.2,0,360],width:.048},{fill:T(...ic,.09)},{line:as(135,.62),width:.044,part:"tail1"},{line:as(90,.4),width:.034,part:"tail2"},{line:as(45,.72),width:.044,part:"tail1"},{line:as(0,.4),width:.034,part:"tail2"},{line:as(-45,.62),width:.044,part:"tail1"}],motion:[{kind:"bob",seconds:3,x:-.03,y:-.03},{kind:"signal",parts:["tail1","tail2"],seconds:1.4,low:.35}]};var on=[.5,.5],Ro=58,[nc,kS,rc,sc]=[I(on,.29,Ro),I(on,.29,Ro+180),I(on,.085,Ro+90),I(on,.085,Ro-90)],IS=[0,90,180,270].map(i=>({line:[I(on,.36,i),I(on,.45,i)],width:.034})),Xf={id:"compass",label:"Compass",family:"travel",keywords:["compass","northeast","northwest","southeast","southwest","heading north","heading south","facing north","facing south"],outline:[{arc:[...on,.46,0,360],width:.048},...IS,{line:[nc,rc,kS,sc,nc],width:.034,part:"needle"},{line:[rc,sc],width:.024,part:"needle"},{fill:[nc,rc,sc],weight:1.4,part:"needle"}],motion:{kind:"hands",pivot:on,turns:{needle:9}}};var Hf={id:"computer",label:"Computer",family:"tools",keywords:["server","computer","cpu","disk","cpu usage","memory usage","disk usage"],weak:["memory","pc","machine"],outline:[{line:O(.17,.36,.83,.86,.03),width:.035},{line:[[.16,.31],[.84,.31],[.98,.12],[.02,.12],[.16,.31]],width:.03},{line:[[.21,.265],[.79,.265]],width:.012},{line:[[.175,.225],[.825,.225]],width:.012},{line:[[.4,.165],[.6,.165]],width:.025},{line:[[.28,.72],[.62,.72]],width:.035,weight:1.3},{line:[[.28,.61],[.72,.61]],width:.035,weight:1.3},{line:[[.28,.5],[.5,.5]],width:.035,weight:1.3}],motion:{kind:"pulse",seconds:2.4,amount:.04}};var Yf={id:"computer-mouse",label:"Computer mouse",family:"data",keywords:["computer mouse","wireless mouse","mouse pointer","mouse cursor","mouse button","trackpad"],outline:[{arc:[.5,.47,.26,0,180],ry:.27,width:.045},{line:[[.24,.47],[.24,.31]],width:.045},{arc:[.5,.31,.26,180,360],ry:.27,width:.045},{line:[[.76,.31],[.76,.47]],width:.045},{line:[[.24,.43],[.76,.43]],width:.032},{line:[[.5,.74],[.5,.67]],width:.028},{line:O(.46,.51,.54,.67,.035),width:.028,weight:1.4},{arc:[.6,.74,.1,180,90],width:.036},{arc:[.6,.94,.1,270,360],width:.036}],motion:[{kind:"bob",seconds:3.2,x:.07},{kind:"bob",seconds:4.8,y:.03}]};var LS=[[.3,.62,.05],[.5,.52,.045],[.27,.36,.042],[.48,.25,.05],[.69,.38,.045],[.44,.76,.035]].map(([i,e,t])=>({fill:T(i,e,t),weight:1.3})),DS=[[.82,.78,.03],[.93,.83,.026],[.79,.92,.024]].map(([i,e,t],n)=>({fill:T(i,e,t),weight:1.6,part:`crumb${n+1}`})),Wf={id:"cookie",label:"Cookie",family:"home",keywords:["cookie","cookies","biscuit","biscuits","chocolate chip"],weak:["snack","snacks"],except:["browser cookies","accept cookies","cookie settings","cookie policy","clear cookies","tracking cookies"],outline:[{arc:[.47,.47,.42,74,376],width:.045},{arc:[.623,.807,.077,119,299],width:.04},{arc:[.7,.7,.057,135,315],width:.04},{arc:[.807,.623,.077,151,331],width:.04},...LS,...DS],motion:{kind:"fall",parts:["crumb1","crumb3","crumb2"],seconds:2.8,distance:.12}};var NS=[.27,.5,.73].map((i,e)=>({line:Array.from({length:13},(t,n)=>[i+.025*Math.sin(n/12*Math.PI*2),.79+n/12*.16]),width:.026,part:`steam${e+1}`})),qf={id:"cooking-pot",label:"Cooking pot",family:"home",keywords:["cooking","recipe","recipes","simmer","simmering","boil","boiling","soup","stew","slow cooker"],weak:["cook","pot"],outline:[{line:[[.17,.49],[.17,.16],[.19,.1],[.25,.06],[.75,.06],[.81,.1],[.83,.16],[.83,.49]],width:.045},{line:[[.11,.49],[.89,.49]],width:.042},{line:[[.17,.38],[.08,.38],[.04,.35],[.04,.29],[.08,.26],[.17,.26]],width:.038},{line:[[.83,.38],[.92,.38],[.96,.35],[.96,.29],[.92,.26],[.83,.26]],width:.038},{arc:[.5,.53,.33,0,180],ry:.13,width:.04,part:"lid"},{arc:[.5,.7,.04,0,360],width:.032,part:"lid"},...NS],motion:[{kind:"bob",seconds:.9,y:.012,part:"lid"},{kind:"fall",parts:["steam2","steam1","steam3"],seconds:2.8,distance:-.05}]};var ls=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},$f={id:"cow",label:"Cow",family:"home",keywords:["cow","cows","cattle","calf","dairy farm"],outline:[{line:ls([[.27,.36],[.3,.52],[.3,.7],[.4,.82],[.6,.82],[.7,.7],[.7,.52],[.73,.36]]),width:.042},{arc:[.5,.23,.28,0,360],ry:.18,width:.042},{fill:T(.4,.24,.036),weight:2},{fill:T(.6,.24,.036),weight:2},{fill:T(.4,.56,.034),weight:2.4},{fill:T(.6,.56,.034),weight:2.4},...W(ls([[.33,.77],[.2,.82],[.18,.97]]),{width:.034}),...W(ls([[.18,.97],[.27,.89],[.4,.83]]),{width:.034}),...W(ls([[.3,.7],[.16,.72],[.03,.62],[.13,.53],[.29,.57]]),{width:.038}),{line:ls([[.52,.82],[.52,.62],[.55,.47],[.7,.45]]),width:.026}],motion:{kind:"rock",seconds:3.6,degrees:7}};var US=[.14,.34,.54,.74].map(i=>({line:[[i,.42],[i+.12,.42]],width:.034})),Zf={id:"credit-card",label:"Credit card",family:"money",keywords:["credit card","credit cards","debit card","gift card","payment","payments","subscription","subscriptions"],weak:["paid","charged"],outline:[{line:O(.04,.19,.96,.81,.07),width:.045},{line:[[.06,.64],[.94,.64]],width:.1,weight:1.6},...US,{line:[[.14,.31],[.4,.31]],width:.026}],motion:{kind:"sway",seconds:3.6,degrees:35}};var OS=[[.36,.77],[.52,.71],[.68,.77]].flatMap(([i,e])=>[{line:[[i,.9],[i,e]],width:.018,part:"mobile"},{arc:[i,e-.035,.035,0,360],width:.026,weight:1.4,part:"mobile"}]),FS=[.23,.365,.5,.635,.77].map(i=>({line:[[i,.51],[i,.2]],width:.032})),Jf={id:"crib",label:"Crib",family:"home",keywords:["crib","cribs","nursery","baby monitors","cradle","bassinet"],outline:[...W([[.08,.06],[.08,.62]],{width:.055}),{line:[[.08,.51],[.92,.51]],width:.05},{line:[[.08,.2],[.92,.2]],width:.05},...FS,{line:[[.08,.62],[.08,.84],[.11,.92],[.18,.95],[.52,.95],[.52,.9]],width:.03},{line:[[.36,.9],[.68,.9]],width:.028,part:"mobile"},...OS],motion:{kind:"bob",part:"mobile",seconds:3.4,x:.05}};var Kf={id:"cross",label:"Cross mark",family:"warning",keywords:["cancelled","canceled","declined","rejected","denied","incorrect"],weak:["wrong","invalid"],outline:[{line:[[.13,.87],[.87,.13]],width:.12},{line:[[.87,.87],[.13,.13]],width:.12}],motion:{kind:"pulse",seconds:2.8,amount:.05}};var BS=[[.07,.7],[.5,.84],[.93,.7]],jf={id:"crown",label:"Crown",family:"good news",keywords:["crown","crowns","crowned","royal","royalty","the king","the queen","king charles","princess"],except:["crown molding","crown moulding","dental crown"],outline:[{line:[[.17,.32],[.07,.65],[.31,.48],[.5,.78],[.69,.48],[.93,.65],[.83,.32]],width:.048,weight:1.3},{line:[[.17,.32],[.83,.32],[.81,.14],[.19,.14],[.17,.32]],width:.042},...BS.map(([i,e])=>({fill:T(i,e,.052),weight:1.6})),...[.32,.5,.68].map((i,e)=>({fill:T(i,.23,.035),weight:1.8,part:`jewel${e+1}`}))],motion:[{kind:"signal",parts:["jewel1","jewel2","jewel3"],seconds:1.8,low:.3},{kind:"sway",seconds:6,degrees:26}]};var Qf={id:"cupcake",label:"Cupcake",family:"good news",keywords:["cupcake","cupcakes","muffin","muffins","frosting"],outline:[{line:[[.2,.4],[.29,.05],[.71,.05],[.8,.4]],width:.045},...W([[.35,.37],[.39,.09]],{width:.024}),{line:[[.5,.37],[.5,.09]],width:.024},{line:[[.21,.4],[.79,.4]],width:.04},{arc:[.21,.485,.085,100,270],width:.042},{arc:[.79,.485,.085,80,-90],width:.042},{line:[[.2,.57],[.44,.52],[.72,.56]],width:.026},{arc:[.3,.635,.07,100,260],width:.042},{arc:[.7,.635,.07,80,-80],width:.042},{line:[[.29,.705],[.48,.665],[.64,.7]],width:.026},{line:[[.29,.705],[.33,.77],[.41,.82]],width:.042},{line:[[.71,.705],[.67,.77],[.59,.82]],width:.042},{arc:[.5,.875,.085,0,360],width:.036}],motion:{kind:"bob",seconds:3,y:.03}};var em=[{line:[[.47,.88],[.45,.72],[.38,.56],[.27,.44],[.18,.38]],width:.04},{line:[[.18,.38],[.28,.26],[.33,.05],[.07,.05],[.07,.88]],width:.04},{line:[[.34,.88],[.32,.7],[.25,.54],[.16,.42]],width:.024},{line:[[.21,.88],[.2,.7],[.15,.54]],width:.024},{line:[[.15,.33],[.2,.2],[.21,.05]],width:.024},{line:[[.06,.41],[.19,.36]],width:.055}],tm={id:"curtain",label:"Curtains",family:"home",keywords:["curtain","drapes","curtain rod","curtains open","curtains closed","open the curtains","close the curtains","curtains are open","curtains are closed"],outline:[{line:[[.04,.92],[.96,.92]],width:.045},{arc:[.03,.92,.025,0,360],width:.03},{arc:[.97,.92,.025,0,360],width:.03},...em.map(i=>({...i,part:"left"})),...em.map(({line:i,width:e})=>({line:i.map(([t,n])=>[1-t,n]),width:e,part:"right"}))],motion:[{kind:"bob",part:"left",seconds:3.6,x:.018},{kind:"bob",part:"right",seconds:3.6,x:-.018}]};var zS=[.14,.27,.4].map(i=>({line:[[i,.95],[i,.68]],width:.036,part:"fork"})),im={id:"cutlery",label:"Knife and fork",family:"home",keywords:["dinner","lunch","restaurant","restaurants","meal","meals","supper","time to eat","cutlery","silverware"],outline:[...zS,{line:[[.14,.68],[.15,.61],[.19,.56],[.27,.54],[.35,.56],[.39,.61],[.4,.68]],width:.04,part:"fork"},{line:[[.27,.54],[.27,.05]],width:.05,weight:1.2,part:"fork"},{line:[[.68,.42],[.68,.95],[.76,.9],[.82,.79],[.85,.65],[.85,.42],[.68,.42]],width:.04,part:"knife"},{line:[[.72,.42],[.72,.05]],width:.05,weight:1.2,part:"knife"}],motion:[{kind:"shift",part:"fork",seconds:2.8,x:.05},{kind:"shift",part:"knife",seconds:2.8,x:-.05}]};var GS=[.18,.4,.62].map((i,e)=>({arc:[.5,i,.36,180,360],ry:.13,width:.042,part:`band${e+1}`})),nm={id:"database",label:"Database",family:"data",keywords:["database","databases","recorder","hard drives","disk space","storage space"],weak:["storage"],outline:[{arc:[.5,.83,.36,0,360],ry:.13,width:.042},...W([[.14,.83],[.14,.18]],{width:.042}),...GS],motion:{kind:"signal",parts:["band1","band2","band3"],seconds:2.8,low:.25}};var VS=[[.36,.33],[.43,.43],[.5,.53]].map(([i,e])=>({line:[[i,.68],[e,.6]],width:.022,part:"light"})),rm={id:"desk",label:"Desk",family:"home",keywords:["standing desk","at your desk","desk is","desks","workspace","home office"],weak:["desk"],outline:[{line:[[.03,.5],[.97,.5]],width:.06},{line:[[.1,.5],[.1,.06]],width:.05},{line:[[.58,.5],[.58,.06],[.91,.06],[.91,.5]],width:.045},{line:[[.58,.355],[.91,.355]],width:.03},{line:[[.58,.21],[.91,.21]],width:.03},...[.43,.283,.135].map(i=>({line:[[.7,i],[.79,i]],width:.032})),{line:[[.12,.54],[.28,.54]],width:.04},{line:[[.2,.54],[.16,.74],[.36,.9]],width:.035},{line:[[.36,.9],[.31,.72],[.55,.72],[.45,.88],[.36,.9]],width:.035},...VS,{line:[[.66,.53],[.66,.78],[.74,.78],[.74,.53]],width:.03},{line:[[.74,.72],[.82,.72],[.82,.53]],width:.03}],motion:{kind:"signal",parts:["light"],seconds:2.8,low:.25}};var sm={id:"diamond",label:"Diamond",family:"money",keywords:["diamond","diamonds","gem","gems","gemstone","precious","luxury","priceless"],except:["baseball diamond","hidden gem"],outline:[{line:[[.5,.07],[.03,.62],[.22,.89],[.78,.89],[.97,.62],[.5,.07]],width:.05},{line:[[.03,.62],[.97,.62]],width:.03},{line:[[.22,.89],[.33,.62],[.5,.89],[.67,.62],[.78,.89]],width:.026},{line:[[.33,.62],[.5,.07],[.67,.62]],width:.026}],motion:[{kind:"sway",seconds:5,degrees:34},{kind:"flash",seconds:2.5,low:.5}]};var Co=[.5,.5],ac=.46,om=i=>I(Co,ac,30+i*60),oc=(i,e,t)=>{let[n,r]=I([0,0],ac,i),[s,o]=I([0,0],ac,e);return t.map(([a,l])=>({fill:T(0,0,.115).map(([c,h])=>[Co[0]+(a+c)*n+(l+h)*s,Co[1]+(a+c)*r+(l+h)*o]),weight:1.2}))},am={id:"dice",label:"Dice",family:"home",keywords:["dice","roll a die","board game","board games","game night","monopoly","yahtzee","random number"],outline:[{line:[0,1,2,3,4,5,6].map(om),width:.045,weight:1.2},...[0,2,4].map(i=>({line:[Co,om(i)],width:.036})),...oc(30,150,[[.5,.5]]),...oc(150,270,[[.27,.27],[.73,.73]]),...oc(30,270,[[.23,.77],[.5,.5],[.77,.23]])],motion:{kind:"flip",seconds:3.6}};var XS=4.4,lc=[.5,.74],lm={id:"dimmer",label:"Dimmer",family:"home",keywords:["dimmers","dimmer switch","dimmer switches"],weak:["dimmer"],outline:[{line:O(.29,.03,.71,.68,.05),width:.045},{line:O(.39,.1,.61,.61,.04),width:.022},{fill:[[.42,.44],[.58,.44],[.58,.58],[.42,.58]],weight:2,part:"slider"},{arc:[...lc,.085,0,180],width:.04,weight:1.4,part:"glow"},...[0,36,72,108,144,180].map(i=>({line:[I(lc,.15,i),I(lc,.25,i)],width:.038,weight:1.4,part:"glow"}))],motion:{kind:"acts",seconds:XS,acts:{slider:{y:[[.3,-.31],[1.7,0],[3,0],[4.2,-.31]]},glow:{glow:[[.3,.12],[1.7,1],[3,1],[4.2,.12]]}}}};var ko=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},cm={id:"dinosaur",label:"Dinosaur",family:"home",keywords:["dinosaur","dinosaurs","jurassic"],outline:[{line:ko([[.97,.82],[.9,.9],[.8,.93],[.7,.86],[.66,.7],[.6,.56],[.46,.57],[.32,.5],[.2,.36],[.02,.3]]),width:.042},{line:ko([[.97,.82],[.9,.79],[.81,.78],[.78,.66],[.79,.5],[.76,.36]]),width:.042},{line:[[.76,.36],[.76,.08],[.63,.08],[.62,.24]],width:.042},{line:ko([[.62,.24],[.52,.21],[.42,.24]]),width:.042},{line:[[.42,.24],[.42,.08],[.29,.08],[.28,.27]],width:.042},{line:ko([[.28,.27],[.16,.22],[.02,.3]]),width:.042},{fill:T(.83,.86,.022),weight:2.6},{fill:T(.42,.45,.022),weight:1.6},{fill:T(.52,.4,.022),weight:1.6},{fill:T(.62,.45,.022),weight:1.6}],motion:{kind:"rock",seconds:3.6,degrees:5}};var HS=[.29,.5,.71].flatMap(i=>[{arc:[i,.38,.085,0,360],width:.03},{arc:[i,.38,.04,0,360],width:.02}]),YS=[.29,.5,.71].map(i=>({line:[[i-.07,.65],[i-.05,.78],[i+.05,.78],[i+.07,.65]],width:.03})),WS=[.29,.395,.5,.605,.71].map((i,e)=>({line:[[i,.56],[i,.51]],width:.026,weight:1.4,part:`spray${e+1}`})),hm={id:"dishwasher",label:"Dishwasher",family:"home",keywords:["dishwasher","dishwashers","dishes","dirty dishes","clean dishes","rinse cycle"],except:["side dishes","satellite dishes"],outline:[{line:[[.12,.2],[.12,.95],[.88,.95],[.88,.2]],width:.045},{line:[[.12,.86],[.88,.86]],width:.03},{line:[[.12,.2],[.88,.2],[.97,.05],[.03,.05],[.12,.2]],width:.045},{line:[[.18,.62],[.82,.62]],width:.028},{line:[[.18,.27],[.82,.27]],width:.028},...HS,...YS,...WS],motion:{kind:"fall",parts:["spray2","spray5","spray1","spray4","spray3"],seconds:1.8,distance:.05}};var[Io,pm]=[.04,.96],cc=i=>.25*Math.cos((i-Io)/(pm-Io)*Math.PI*3),dm=i=>Array.from({length:47},(e,t)=>{let n=Io+(pm-Io)*t/46;return[.5+i*cc(n),n]}),um=[.07,.28,.347,.414,.586,.653,.72,.93].map((i,e)=>({line:[[.5-cc(i),i],[.5+cc(i),i]],width:.026,part:`rung${e+1}`})),fm={id:"dna",label:"Dna",family:"data",keywords:["dna","genes","genetic","genetics","ancestry","genome"],weak:["gene"],outline:[{line:dm(1),width:.05},{line:dm(-1),width:.05},...um],motion:[{kind:"sway",seconds:4,degrees:40},{kind:"signal",parts:um.map(({part:i})=>i),seconds:3.2,low:.35}]};var qS=[.58,.45,.32,.19].map((i,e)=>({line:[[.28,i],[e===3?.55:.72,i]],width:.03})),mm={id:"document",label:"Document",family:"data",keywords:["document","documents","pdf","the report","the file"],weak:["report","file","page"],except:["to report"],outline:[{line:[[.15,.03],[.15,.97],[.6,.97],[.85,.73],[.85,.03],[.15,.03]],width:.04},{line:[[.6,.97],[.6,.73],[.85,.73]],width:.03},...qS],motion:{kind:"sway",seconds:7,degrees:28}};var Lo=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},gm={id:"dog",label:"Dog",family:"home",keywords:["dog","dogs","puppy","puppies","dog walk","dog food"],except:["dog days"],outline:[{arc:[.5,.52,.27,0,360],ry:.36,width:.042},...W(Lo([[.36,.84],[.2,.87],[.07,.68],[.05,.42],[.14,.32],[.22,.44],[.27,.68]]),{width:.042}),{fill:T(.4,.6,.036),weight:2.2},{fill:T(.6,.6,.036),weight:2.2},{fill:Lo([[.41,.46],[.5,.48],[.59,.46],[.5,.37]],!0),weight:1.8},{line:[[.5,.38],[.5,.31]],width:.026},{line:Lo([[.35,.34],[.42,.28],[.5,.31],[.58,.28],[.65,.34]]),width:.028},{line:Lo([[.44,.28],[.44,.1],[.5,.04],[.56,.1],[.56,.28]]),width:.028,part:"tongue"}],motion:[{kind:"rock",seconds:3,degrees:7},{kind:"bob",part:"tongue",seconds:.9,y:.012}]};var cs=[.5,.5],$S=Array.from({length:73},(i,e)=>I(cs,.335+.026*Math.sin(e/72*Math.PI*14),e*5)),ZS=[[15,.23,60],[55,.27,170],[95,.23,20],[140,.26,100],[180,.23,150],[225,.27,30],[265,.23,120],[320,.26,80]].map(([i,e,t])=>{let n=I(cs,e,i);return{line:[I(n,.026,t),I(n,.026,t+180)],width:.026,weight:1.3}}),wm={id:"donut",label:"Donut",family:"home",keywords:["donut","donuts","doughnut","doughnuts","bagel","bagels"],outline:[{arc:[...cs,.44,0,360],width:.045},{arc:[...cs,.14,0,360],width:.042},{line:$S,width:.03},...ZS],motion:{kind:"hands",pivot:cs,turns:{"":16}}};var ym={id:"door",label:"Door",family:"home",keywords:["door is shut","door is ajar","door was left open","close the door","shut the door","door knob","door handle","doorway","doorstep"],outline:[{line:[[.22,.05],[.22,.96],[.78,.96],[.78,.05]],width:.055},{line:[[.12,.05],[.88,.05]],width:.055},{line:O(.32,.56,.46,.86,.02),width:.028},{line:O(.54,.56,.68,.86,.02),width:.028},{line:O(.32,.14,.46,.38,.02),width:.028},{line:O(.54,.14,.68,.38,.02),width:.028},{fill:T(.68,.47,.038),weight:2}],motion:{kind:"sway",seconds:6,degrees:38}};var JS=4.4,KS=1.5,_m=(i,e)=>[[.4,i],[1.5,e],[2.6,e],[3.9,i]],jS={wide:_m(1,KS),pivot:[.17,.5]},bm={id:"door-sensor",label:"Door sensor",family:"home",keywords:["door sensor","door sensors","window sensor","window sensors","contact sensor","contact sensors","door is open","door is closed","door opened"],outline:[{line:[[.11,.03],[.11,.96],[.73,.96],[.73,.03]],width:.05},{line:[[.17,.04],[.17,.9],[.52,.8],[.52,.14],[.17,.04]],width:.035,part:"door"},{fill:T(.46,.46,.03),weight:2.2,part:"door"},{fill:[[.44,.66],[.5,.66],[.5,.78],[.44,.78]],weight:2.4,part:"door"},{fill:[[.8,.62],[.9,.62],[.9,.84],[.8,.84]],weight:2,part:"sensor"}],motion:{kind:"acts",seconds:JS,acts:{door:jS,sensor:{glow:_m(.3,1)}}}};var QS=3,xm=[.5,.95],vm=(i,e=0)=>[[.2,0],[.45,i],[.85,-i],[1.25,i*.7],[1.65,-i*.45],[2.05,i*.2],[2.4,0]].map(([t,n])=>[t+e,n]),e4=[[18,52],[128,162]].map(([i,e])=>({arc:[.5,.52,.43,i,e],width:.03,part:"sound"})),Sm={id:"doorbell",label:"Doorbell",family:"home",keywords:["doorbell","doorbells","someone at the door","someone is at the door"],outline:[{arc:[.5,.91,.045,0,360],width:.028,part:"bell"},{line:[[.5,.86],[.4,.83],[.33,.75],[.3,.62],[.28,.44],[.24,.34],[.17,.26],[.83,.26],[.76,.34],[.72,.44],[.7,.62],[.67,.75],[.6,.83],[.5,.86]],width:.05,part:"bell"},{fill:T(.5,.15,.075),weight:1.8,part:"clapper"},...e4],motion:{kind:"acts",seconds:QS,acts:{bell:{turn:vm(13),pivot:xm},clapper:{turn:vm(18,.1),pivot:xm},sound:{glow:[[0,.15],[.3,.15],[.6,1],[1.5,1],[2.4,.15]]}}}};var Mm={id:"download",label:"Download",family:"data",keywords:["download","downloads","downloaded","downloading","software update","firmware update","install","installed","installing"],outline:[{line:[[.5,.95],[.5,.36]],width:.055,part:"arrow"},{line:[[.28,.57],[.5,.35],[.72,.57]],width:.055,part:"arrow"},{line:[[.08,.34],[.08,.13],[.13,.08],[.87,.08],[.92,.13],[.92,.34]],width:.055}],motion:{kind:"shift",part:"arrow",seconds:2,y:-.11}};var an=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},Am={id:"dragon",label:"Dragon",family:"home",keywords:["dragon","dragons"],outline:[{line:an([[.97,.7],[.93,.77],[.84,.78],[.76,.85]]),width:.04},{line:[[.76,.85],[.6,.97],[.67,.8]],width:.034},{line:an([[.67,.8],[.61,.66],[.6,.52],[.5,.42],[.36,.38],[.25,.27],[.15,.25]]),width:.04},{line:an([[.97,.7],[.88,.67],[.77,.67],[.74,.56],[.78,.42],[.72,.27]]),width:.04},{line:[[.72,.27],[.74,.05],[.62,.05],[.6,.2]],width:.038},{line:[[.6,.2],[.46,.2]],width:.038},{line:[[.46,.2],[.46,.05],[.34,.05],[.33,.19]],width:.038},{line:an([[.33,.19],[.24,.15],[.15,.17]]),width:.038},{line:[[.15,.25],[.17,.35],[.01,.21],[.17,.07],[.15,.17]],width:.034},{line:[[.64,.75],[.53,.74],[.61,.66]],width:.026},{line:[[.61,.66],[.51,.62],[.6,.55]],width:.026},{line:an([[.5,.43],[.44,.64],[.36,.9]]),width:.038,part:"wing"},{line:an([[.36,.9],[.18,.84],[.02,.66]]),width:.038,part:"wing"},{line:an([[.02,.66],[.11,.66],[.15,.54]]),width:.034,part:"wing"},{line:an([[.15,.54],[.24,.58],[.29,.45]]),width:.034,part:"wing"},{line:[[.36,.9],[.15,.54]],width:.02,part:"wing"},{line:[[.36,.9],[.29,.45]],width:.02,part:"wing"},{fill:T(.8,.75,.022),weight:2.6}],motion:[{kind:"flap",part:"wing",hinge:.44,seconds:1.8,degrees:35},{kind:"bob",seconds:3.6,y:.02}]};var Tm={id:"drill",label:"Power drill",family:"tools",keywords:["power drill","cordless drill","electric drill","drill bit","drill bits","drill a hole","drilling"],weak:["drill"],except:["fire drill"],outline:[{line:O(.03,.6,.56,.9,.08),width:.045},{line:[[.12,.8],[.3,.8]],width:.024},{line:[[.12,.72],[.3,.72]],width:.024},{line:[[.56,.86],[.7,.81],[.7,.69],[.56,.64]],width:.04},{line:[[.7,.785],[.93,.785],[.98,.75],[.93,.715],[.7,.715]],width:.022,weight:1.3},{line:[[.76,.715],[.8,.785]],width:.02},{line:[[.85,.715],[.89,.785]],width:.02},{line:[[.13,.6],[.1,.26]],width:.045},{line:[[.35,.6],[.31,.26]],width:.045},{line:[[.35,.56],[.42,.53],[.4,.45],[.335,.45]],width:.03},{line:O(.03,.08,.46,.26,.04),width:.045}],motion:{kind:"bob",seconds:1.4,x:.035}};var hc=[[.18,.82],[.82,.82],[.82,.18],[.18,.18]].map((i,e)=>{let t=`rotor${e+1}`,n=[{arc:[...i,.16,0,360],width:.025},{line:[I(i,.13,20),I(i,.13,200)],width:.03,weight:1.6,part:t},{line:[I([.5,.5],.13,135-e*90),i],width:.035}];return{centre:i,part:t,pieces:n}}),Em={id:"drone",label:"Drone",family:"travel",keywords:["drone","drones"],outline:[{line:O(.37,.35,.63,.65,.06),width:.035,weight:1.2},{arc:[.5,.56,.035,0,360],width:.025},...hc.flatMap(({pieces:i})=>i)],motion:{kind:"hands",pivot:[.5,.5],turns:Object.fromEntries(hc.map(({part:i})=>[i,1.6])),pivots:Object.fromEntries(hc.map(({part:i,centre:e})=>[i,e]))}};var Pm={id:"drop",label:"Water drop",family:"home",keywords:["water","leak","leaking"],weak:["drip","pipe"],except:["water under the bridge"],outline:[{line:[[.238,.485],[.5,.96]],width:.05},{arc:[.5,.34,.3,151,389],width:.05},{line:[[.762,.485],[.5,.96]],width:.05},{arc:[.5,.34,.18,185,255],width:.035}],motion:{kind:"bob",seconds:3,y:.035}};var[dc,uc,Do,No]=[.4,.12,.54,.18],t4=(i,e)=>{let[t,n]=I([0,0],1,e);return[.5+dc*t,i+uc*n]},i4=[180,202,225,247,270,292,315,337,360].map((i,e)=>t4(e%2?No:Do,i)),Rm={id:"drum",label:"Drum",family:"media",keywords:["drums","drum kit","drum set","drummer","drumming","drum roll","drumroll","percussion"],weak:["drum"],outline:[{arc:[.5,Do,dc,0,360],ry:uc,width:.042,weight:1.2},{arc:[.5,No,dc,180,360],ry:uc,width:.042},{line:[[.1,Do],[.1,No]],width:.042},{line:[[.9,Do],[.9,No]],width:.042},{line:i4,width:.024},{line:[[.08,.94],[.4,.62]],width:.036,part:"left"},{fill:T(.41,.61,.036),weight:1.6,part:"left"},{line:[[.92,.94],[.6,.62]],width:.036,part:"right"},{fill:T(.59,.61,.036),weight:1.6,part:"right"}],motion:[{kind:"shift",part:"left",seconds:.8,y:.05},{kind:"shift",part:"right",seconds:1.2,y:.05}]};var Uo=[.5,.32],n4=[.28,.5,.72].map((i,e)=>({line:[0,1,2,3,4,5,6,7,8].map(t=>[i+.03*Math.sin(t*Math.PI/4),.77+t*.023]),width:.034,part:`heat${e+1}`})),r4=[[-.045,.1],[-.15,.05],[-.115,-.02],[-.075,0],[-.075,-.12],[.075,-.12],[.075,0],[.115,-.02],[.15,.05],[.045,.1],[0,.07],[-.045,.1]].map(([i,e])=>[Uo[0]+i,Uo[1]+e]),Cm={id:"dryer",label:"Dryer",family:"home",keywords:["dryer","dryers","tumble dryer","clothes dryer","drying cycle","lint trap","lint filter"],except:["hair dryer","hair dryers","blow dryer"],outline:[{line:O(.1,.03,.9,.71,.05),width:.045},{arc:[...Uo,.23,0,360],width:.05},{arc:[.8,.62,.03,0,360],width:.026},{line:[[.18,.62],[.32,.62]],width:.03},{line:r4,width:.028,weight:1.3,part:"shirt"},...n4],motion:[{kind:"hands",pivot:Uo,turns:{shirt:3.2}},{kind:"fall",parts:["heat1","heat3","heat2"],seconds:2.8,distance:-.06}]};var pr=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},km={id:"duck",label:"Duck",family:"home",keywords:["duck","ducks","duckling","ducklings","rubber duck"],except:["duck tape"],outline:[{line:pr([[.46,.55],[.44,.72],[.52,.88],[.66,.91],[.77,.82],[.79,.7],[.74,.58]]),width:.042},{line:pr([[.46,.55],[.34,.5],[.18,.54],[.03,.64]]),width:.042},{line:pr([[.03,.64],[.05,.42],[.18,.24],[.42,.17],[.68,.2],[.83,.34],[.82,.5],[.74,.58]]),width:.042},{line:pr([[.78,.79],[.88,.76],[.98,.73],[.95,.66],[.79,.66]]),width:.036},{fill:T(.65,.77,.032),weight:2.4},{line:pr([[.62,.43],[.44,.45],[.24,.42],[.36,.3],[.54,.3]],!0),width:.03},{line:pr([[.02,.09],[.14,.05],[.26,.09],[.38,.05],[.5,.09],[.62,.05],[.74,.09],[.86,.05],[.98,.09]]),width:.028}],motion:[{kind:"rock",seconds:2.8,degrees:6},{kind:"bob",seconds:2.8,y:.02}]};var Im={id:"dumbbell",label:"Dumbbell",family:"good news",keywords:["dumbbell","dumbbells","workout","workouts","the gym","home gym","lifting weights","strength training"],outline:[...W(O(.2,.18,.34,.82,.04),{width:.045}),...W(O(.07,.29,.2,.71,.04),{width:.045}),...W([[.02,.5],[.07,.5]],{width:.06}),{line:[[.34,.55],[.66,.55]],width:.036},{line:[[.34,.45],[.66,.45]],width:.036}],motion:[{kind:"shift",seconds:2.2,y:.09},{kind:"rock",seconds:4.4,degrees:6}]};var Dm=.46,Oo=i=>{let e=(i-.5)/Dm;return .355*Math.sqrt(Math.max(0,1-e*e))*(1-.17*e)},s4=Array.from({length:73},(i,e)=>{let t=e/72*Math.PI*2,n=.5+Dm*Math.cos(t);return[.5+Math.sign(Math.sin(t))*Oo(n),n]}),Lm=i=>({line:[[.5-Oo(i),i],[.5+Oo(i),i]],width:.028}),o4=Array.from({length:9},(i,e)=>[.5+(e/4-1)*Oo(.48),e%2?.54:.42]),Nm={id:"easter-egg",label:"Easter egg",family:"good news",keywords:["easter egg","easter eggs","easter","egg hunt","easter bunny","easter sunday"],outline:[{line:s4,width:.05},Lm(.62),{line:o4,width:.035},Lm(.34),...[[.5,.79],[.38,.71],[.62,.71],[.32,.23],[.5,.2],[.68,.23]].map(([i,e])=>({fill:T(i,e,.036),weight:2}))],motion:{kind:"rock",seconds:2.4,degrees:14}};var a4=Array.from({length:73},(i,e)=>{let t=e/72*Math.PI*2,n=.4+.035*Math.sin(t*3+.6)+.025*Math.sin(t*5+2);return[.5+n*1.06*Math.cos(t),.5+n*.92*Math.sin(t)]}),Um={id:"egg",label:"Fried egg",family:"home",keywords:["egg","eggs","omelette","omelet","breakfast","brunch"],except:["egg timer"],outline:[{line:a4,width:.045},{arc:[.47,.52,.18,0,360],width:.042,weight:1.3,part:"yolk"},{arc:[.47,.52,.1,100,170],width:.028,part:"yolk"}],motion:{kind:"pulse",part:"yolk",centre:[.47,.52],seconds:2.4,amount:.09}};var[l4,c4]=[.5,.56],Om={id:"electric-meter",label:"Electric meter",family:"data",keywords:["electric meter","electricity meter","power meter","energy meter","smart meter","electric bill","electricity","kilowatt hours","kilowatts","energy use"],weak:["meter","watts"],outline:[{line:O(.09,.16,.91,.96,.06),width:.042},{arc:[l4,c4,.34,0,360],width:.042},{line:O(.27,.6,.73,.74,.015),width:.03},...[.385,.5,.615].map(i=>({line:[[i,.6],[i,.74]],width:.022})),{line:[[.54,.54],[.43,.4],[.51,.4],[.46,.28],[.58,.44],[.5,.44],[.54,.54]],width:.028,weight:1.4,part:"bolt"},{line:[[.42,.16],[.42,.02]],width:.038},{line:[[.58,.16],[.58,.02]],width:.038}],motion:{kind:"signal",parts:["bolt"],seconds:1.8,low:.2}};var Fo=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},Fm={id:"elephant",label:"Elephant",family:"home",keywords:["elephant","elephants"],except:["elephant in the room"],outline:[{line:Fo([[.33,.78],[.41,.88],[.59,.88],[.67,.78]]),width:.042},...W(Fo([[.33,.78],[.2,.9],[.06,.82],[.03,.6],[.1,.4],[.24,.36],[.34,.5]]),{width:.042}),{line:Fo([[.33,.78],[.32,.62],[.37,.47],[.41,.34],[.42,.2],[.49,.07],[.63,.04],[.74,.12],[.75,.21]]),width:.042},{line:Fo([[.67,.78],[.68,.62],[.63,.47],[.58,.34],[.56,.22],[.6,.16],[.65,.22]]),width:.042},{line:[[.75,.21],[.65,.22]],width:.036},{line:[[.43,.38],[.57,.38]],width:.02},{line:[[.44,.3],[.56,.3]],width:.02},{line:[[.45,.22],[.55,.22]],width:.02},{fill:T(.41,.63,.03),weight:2.4},{fill:T(.59,.63,.03),weight:2.4}],motion:{kind:"sway",seconds:4,degrees:26}};var Bm={id:"envelope",label:"Envelope",family:"mail",keywords:["email","emails","inbox","mail"],weak:["message"],outline:[{line:[[.01,.8],[.01,.2],[.99,.2],[.99,.8],[.01,.8]],width:.035},{line:[[.01,.8],[.5,.42],[.99,.8]],width:.03},{line:[[.01,.2],[.36,.53]],width:.022},{line:[[.99,.2],[.64,.53]],width:.022},{line:[[.01,.8],[.5,.42],[.99,.8]],width:.025,weight:.7,part:"flap"}],motion:{kind:"flap",part:"flap",hinge:.8,seconds:3.6,degrees:60}};var zm={id:"ev-charger",label:"Car charger",family:"travel",keywords:["ev charger","ev chargers","car charger","charging station","charging stations","electric car","electric vehicle","electric cars","charge the car"],weak:["ev"],outline:[{line:O(.1,.06,.58,.95,.08),width:.045},{line:[[.03,.05],[.65,.05]],width:.045},{line:O(.19,.72,.49,.86,.02),width:.025},{line:[[.39,.64],[.22,.39],[.34,.39],[.29,.18],[.46,.45],[.34,.45],[.39,.64]],width:.032,weight:1.4,part:"bolt"},{line:[[.58,.46],[.62,.46]],width:.032},{arc:[.62,.4,.06,90,0],width:.032},{line:[[.68,.4],[.68,.26]],width:.032},{arc:[.765,.26,.085,180,360],width:.032},{line:[[.85,.26],[.85,.52]],width:.032},{line:[[.77,.72],[.77,.6],[.81,.52],[.89,.52],[.93,.6],[.93,.72],[.77,.72]],width:.032},{line:[[.81,.72],[.81,.82]],width:.032},{line:[[.89,.72],[.89,.82]],width:.032}],motion:{kind:"signal",parts:["bolt"],seconds:2,low:.25}};var Gm=[[.42,.34],[.34,.84],[.36,.91],[.42,.95],[.58,.95],[.64,.91],[.66,.84],[.58,.34],[.42,.34]],Vm={id:"exclamation",label:"Exclamation mark",family:"warning",keywords:["important","heads up","attention","urgent","exclamation mark","exclamation point"],except:["not important"],outline:[{line:Gm,width:.05},{fill:Gm,weight:.3},{arc:[.5,.14,.095,0,360],width:.05},{fill:T(.5,.14,.095),weight:.4}],motion:[{kind:"pulse",seconds:1.6,amount:.07},{kind:"flash",seconds:1.6,low:.45}]};var h4=[55,90,125].map(i=>({line:[I([.5,.2],.59,i),I([.5,.2],.7,i)],width:.034})),Xm={id:"eye",label:"Eye",family:"home",keywords:["eyes","eye doctor","eye exam","eyesight","optometrist","contact lenses","eye drops"],weak:["eye"],except:["keep an eye","keeping an eye","eye on","eyes on","eye out","eyes peeled"],outline:[{arc:[.5,.2,.52,148,32],width:.045},{arc:[.5,.751,.52,212,328],width:.045},...h4,{arc:[.5,.476,.155,0,360],width:.036,part:"iris"},{fill:T(.5,.476,.07),weight:1.4,part:"iris"}],motion:{kind:"bob",part:"iris",seconds:3.6,x:.09}};var Hm={id:"factory",label:"Factory",family:"travel",keywords:["factory","factories","manufacturing","manufacturer","power plant","industrial","warehouse"],except:["factory reset","factory settings","factory default","factory defaults"],outline:[{line:[[.05,.05],[.09,.74],[.23,.74],[.26,.36]],width:.042},{line:[[.08,.63],[.24,.63]],width:.026},{line:[[.26,.36],[.49,.56],[.49,.36],[.72,.56],[.72,.36],[.95,.56],[.95,.05]],width:.042},{line:[[.02,.05],[.98,.05]],width:.045},...[.34,.54,.74].map(i=>({line:[[i,.16],[i,.27],[i+.11,.27],[i+.11,.16],[i,.16]],width:.026})),{fill:T(.2,.83,.04),weight:1.5,part:"puff1"},{fill:T(.31,.89,.055),weight:1.2,part:"puff2"},{fill:T(.46,.92,.068),part:"puff3"}],motion:{kind:"signal",parts:["puff1","puff2","puff3"],seconds:2.6,low:.15}};function pc(i,e,t,n){let r=o=>o.map(([a,l])=>[i+a*e,.05+l*e]),s=t?[[-.08,.72],[.08,.72],[.2,.28],[.08,.28],[.08,0],[-.08,0],[-.08,.28],[-.2,.28],[-.08,.72]]:[[-.15,.72],[.15,.72],[.17,.4],[.1,.36],[.1,0],[0,0],[0,.3],[0,0],[-.1,0],[-.1,.36],[-.17,.4],[-.15,.72]];return[{arc:[i,.05+.88*e,.1*e,0,360],width:.036,part:n},{line:r(s),width:.036,part:n}]}var Ym={id:"family",label:"Family",family:"home",keywords:["the family","your family","whole family","family members","family dinner","family time","everyone is home","the kids","your kids","your parents"],outline:[...pc(.19,.92,!1,"dad"),...pc(.8,.88,!0,"mum"),...pc(.5,.54,!1,"child")],motion:{kind:"bob",part:"child",seconds:1.4,y:.03}};var fc=[.5,.5],Wm=i=>[[.1,-24],[.2,-19],[.46,-11],[.48,0],[.46,11],[.2,19],[.1,24],[.1,-24]].map(([e,t])=>I(fc,e,i+t)),qm={id:"fan",label:"Ceiling fan",family:"home",keywords:["ceiling fan","ceiling fans","fan speed","fan is on","fan is off","fan is now on","fan is now off"],weak:["fan"],outline:[...[45,135,225,315].flatMap(i=>[{line:Wm(i),width:.032,part:"blades"},{fill:Wm(i),weight:.25,part:"blades"}]),{arc:[...fc,.1,0,360],width:.035,weight:1.2},{fill:T(.5,.5,.05),weight:2}],motion:{kind:"hands",pivot:fc,turns:{blades:2.6}}};var $m={id:"faucet",label:"Faucet",family:"home",keywords:["faucet","faucets","sink","sinks","kitchen tap","tap water","tap is running","spigot"],weak:["tap","taps"],except:["heat sink"],outline:[{line:[[.28,.14],[.28,.64]],width:.04},{arc:[.55,.64,.27,180,0],width:.04},{line:[[.82,.64],[.82,.52],[.68,.52],[.68,.64]],width:.04},{arc:[.55,.64,.13,0,180],width:.04},{line:[[.42,.64],[.42,.14]],width:.04},{line:[[.18,.1],[.52,.1]],width:.06},{line:[[.28,.34],[.17,.34],[.09,.52]],width:.05},{line:[[.75,.43],[.71,.35],[.685,.29],[.69,.25],[.715,.22],[.75,.21],[.785,.22],[.81,.25],[.815,.29],[.79,.35],[.75,.43]],width:.03,weight:1.4,part:"drop"}],motion:{kind:"fall",parts:["drop"],seconds:1.8,distance:.16}};var mc=[.12,.31,.5,.69,.88],Zm={id:"fence",label:"Fence",family:"home",keywords:["fence","fences","picket fence","backyard","back yard","front yard"],weak:["yard"],except:["on the fence"],outline:[...mc.map((i,e)=>({line:[[i-.06,.1],[i-.06,.74],[i,.88],[i+.06,.74],[i+.06,.1],[i-.06,.1]],width:.036,part:`post${e+1}`})),...mc.slice(1).flatMap(i=>[.28,.58].map(e=>({line:[[i-.13,e],[i-.06,e]],width:.045}))),{line:[[.01,.28],[.06,.28]],width:.045},{line:[[.01,.58],[.06,.58]],width:.045},{line:[[.94,.28],[.99,.28]],width:.045},{line:[[.94,.58],[.99,.58]],width:.045}],motion:{kind:"grow",parts:mc.map((i,e)=>`post${e+1}`),base:.1,seconds:5}};var Bo=(i,e,t,n)=>({line:[[.5-i*.94,e],...Array.from({length:19},(r,s)=>{let o=(180-s*10)*Math.PI/180;return[.5+i*Math.cos(o),.56+i*1.05*Math.sin(o)]}),[.5+i*.94,t]],width:.036,part:`ridge${n}`}),Jm={id:"fingerprint",label:"Fingerprint",family:"data",keywords:["fingerprint","fingerprints","fingerprint reader","biometric","touch id","passkey","passkeys"],outline:[{line:[[.5,.58],[.5,.3]],width:.036,part:"ridge1"},Bo(.1,.12,.2,1),Bo(.2,.18,.1,2),Bo(.3,.26,.17,3),Bo(.4,.4,.32,4),{line:[[.5,.2],[.49,.05]],width:.036,part:"ridge2"}],motion:{kind:"signal",parts:["ridge1","ridge2","ridge3","ridge4"],seconds:2.6,low:.25}};var gc=[[.2,.2],[.78,.2]].map((i,e)=>{let t=`wheel${e+1}`,n=[{arc:[...i,.1,0,360],width:.04,weight:1.2},...[0,60,120].map(r=>({line:[I(i,.065,r),I(i,.065,r+180)],width:.015,part:t}))];return{centre:i,part:t,pieces:n}}),fr=(i,e)=>[.08+i*.94-e*.34,.555+i*.34+e*.94],Km={id:"fire-truck",label:"Fire truck",family:"travel",keywords:["fire truck","fire trucks","fire engine","firetruck","fire department","firefighter","firefighters","fire station"],outline:[{line:[[.07,.2],[.02,.2],[.02,.5],[.58,.5]],width:.042},{line:[[.58,.2],[.58,.64],[.92,.64],[.98,.42],[.98,.2],[.91,.2]],width:.042},{line:[[.33,.2],[.65,.2]],width:.042},{line:[[.67,.42],[.67,.56],[.86,.56],[.9,.42],[.67,.42]],width:.026},{arc:[.44,.35,.075,0,360],width:.026},{fill:T(.44,.35,.025),weight:1.4},{line:[fr(0,0),fr(.92,0)],width:.034,weight:1.2},{line:[fr(0,.12),fr(.92,.12)],width:.034,weight:1.2},...[.08,.23,.38,.53,.68,.83].map(i=>({line:[fr(i,0),fr(i,.12)],width:.024})),{line:[[.14,.5],[.14,.6]],width:.05},{fill:[[.76,.66],[.76,.73],[.87,.73],[.87,.66]],weight:2,part:"light"},...gc.flatMap(({pieces:i})=>i)],motion:[{kind:"hands",pivot:[.5,.2],turns:Object.fromEntries(gc.map(({part:i})=>[i,1.8])),pivots:Object.fromEntries(gc.map(({part:i,centre:e})=>[i,e]))},{kind:"signal",parts:["light"],seconds:.9,low:.1}]};var jm={id:"fireplace",label:"Fireplace",family:"home",keywords:["fireplace","fireplaces","chimney","log fire","wood stove","hearth"],outline:[{line:[[.04,.92],[.96,.92],[.96,.8],[.04,.8],[.04,.92]],width:.045},{line:[[.11,.8],[.11,.07]],width:.045},{line:[[.89,.8],[.89,.07]],width:.045},{line:[[.03,.07],[.97,.07]],width:.05},{line:[[.24,.07],[.24,.5]],width:.035},{arc:[.5,.5,.26,180,0],ry:.19,width:.035},{line:[[.76,.5],[.76,.07]],width:.035},{line:[[.42,.21],[.36,.28],[.36,.37],[.41,.45],[.44,.39],[.48,.48],[.52,.58],[.57,.48],[.59,.41],[.62,.44],[.64,.36],[.63,.27],[.58,.21]],width:.035,weight:1.4,part:"fire"},{line:[[.47,.22],[.46,.29],[.51,.38],[.55,.29],[.54,.22]],width:.026,weight:1.2,part:"fire"},{line:[[.33,.12],[.67,.18]],width:.045},{line:[[.33,.18],[.67,.12]],width:.045}],motion:{kind:"pulse",part:"fire",centre:[.5,.2],seconds:1.1,amount:.12}};var Go=5.6,zo=.05,Qm=[[[.34,.65],.32,0],[[.7,.74],.25,1.1],[[.56,.36],.3,2.2]].map(([i,e,t],n)=>{let r=`burst${n+1}`,s=Array.from({length:12},(l,c)=>{let h=c*30+n*11,p=c%2?e*.78:e;return[{line:[I(i,e*.22,h),I(i,p*.8,h)],width:.012,part:r},{fill:T(...I(i,p,h),.016),weight:7,part:r}]}).flat(),o=-(i[1]-.03)*.8,a={y:[[t,o],[t+.55,0],[t+1.5,-.01],[t+2.8,-.12],[Go,o]],wide:[[t+.45,zo],[t+1.15,1],[t+2.8,1.12],[Go,zo]],high:[[t+.45,zo],[t+1.15,1],[t+2.8,1.05],[Go,zo]],glow:[[t,0],[t+.3,.8],[t+.8,1],[t+1.7,.9],[t+2.8,0]],pivot:i};return{part:r,spokes:s,act:a}}),eg={id:"fireworks",label:"Fireworks",family:"good news",keywords:["congratulations","congrats","well done","nailed it","great news","celebrate"],weak:["awesome","amazing"],outline:Qm.flatMap(({spokes:i})=>i),motion:{kind:"acts",seconds:Go,acts:Object.fromEntries(Qm.map(({part:i,act:e})=>[i,e]))},scene:{seconds:4.6}};var d4=[[.9,.56,.032],[.84,.72,.042],[.92,.88,.055]].map(([i,e,t],n)=>({arc:[i,e,t,0,360],width:.02,weight:1.6,part:`bubble${n+1}`})),wc=[.2,.42],tg={kind:"bob",seconds:3.6,x:.05,y:.015},ig={id:"fish",label:"Fish",family:"home",keywords:["aquarium","fish tank","the fish","your fish"],weak:["fish"],outline:[{arc:[.5,.42,.31,0,360],ry:.21,width:.045,part:"body"},{fill:T(.68,.48,.034),weight:2.4,part:"body"},{arc:[.44,.42,.18,-48,48],width:.026,part:"body"},{line:[[.36,.62],[.42,.76],[.6,.74],[.58,.63]],width:.032,part:"body"},{line:[[.42,.21],[.4,.1],[.53,.2]],width:.032,part:"body"},{line:[wc,[.04,.62],[.09,.42],[.04,.22],wc],width:.042,part:"tail"},...d4],motion:[{kind:"acts",seconds:.9,acts:{tail:{wide:[[0,1],[.45,.55],[.9,1]],pivot:wc}}},{...tg,part:"body"},{...tg,part:"tail"},{kind:"fall",parts:["bubble3","bubble2","bubble1"],seconds:3,distance:-.1}]};var ng={id:"fishing-rod",label:"Fishing rod",family:"good news",keywords:["fishing","fishing rod","fishing trip","fishing pole","fishing license","go fishing"],outline:[{line:[[.05,.08],[.24,.34]],width:.07,weight:1.5},{line:[[.24,.34],[.44,.62],[.58,.79],[.7,.9],[.82,.94]],width:.034},{arc:[.33,.27,.085,0,360],width:.034},{line:[[.33,.27],[.43,.17],[.48,.17]],width:.028},{line:[[.82,.94],[.82,.62]],width:.014,weight:1.4},{arc:[.82,.55,.065,0,360],width:.032},{line:[[.755,.55],[.885,.55]],width:.024},{line:[[.82,.48],[.82,.2]],width:.03},{arc:[.73,.2,.09,0,-180],width:.034,weight:1.2},{line:[[.64,.2],[.64,.29],[.7,.22]],width:.028}],motion:{kind:"rock",seconds:2.8,degrees:7}};var rg=i=>Array.from({length:25},(e,t)=>[.18+t/24*.76,i+.055*Math.sin(t/24*Math.PI*2)]),sg=[...rg(.83),...rg(.4).reverse()],og={id:"flag",label:"Flag",family:"travel",keywords:["flag","flags","flagged","flagpole","finish line","memorial day","independence day"],outline:[{line:[[.15,.03],[.15,.91]],width:.05},{fill:T(.15,.945,.045),weight:1.8},{line:sg,width:.045},{fill:sg,weight:.1},{line:[[.4,.8],[.4,.51]],width:.018},{line:[[.7,.72],[.7,.42]],width:.018}],motion:[{kind:"rock",seconds:3.2,degrees:6},{kind:"sway",seconds:4.2,degrees:22}]};var Oi=(i,e,t,n)=>Array.from({length:13},(r,s)=>{let[o,a]=[s/12,1-s/12],l=c=>a**3*i[c]+3*a*a*o*e[c]+3*a*o*o*t[c]+o**3*n[c];return[l(0),l(1)]}),ag={id:"flame",label:"Flame",family:"home",keywords:["fire","flame","flames","furnace","pilot light","gas stove","wildfire","wildfires"],weak:["burning"],except:["fire tv","fire up","fire off","fire stick","fire tablet","fire sale"],outline:[{line:Oi([.5,.03],[.26,.03],[.12,.2],[.14,.4]),width:.048},{line:Oi([.14,.4],[.15,.54],[.23,.6],[.23,.74]),width:.048},{line:Oi([.23,.74],[.31,.7],[.36,.62],[.37,.53]),width:.044},{line:Oi([.37,.53],[.46,.68],[.48,.84],[.42,.98]),width:.048},{line:Oi([.42,.98],[.66,.86],[.88,.64],[.87,.38]),width:.048},{line:Oi([.87,.38],[.86,.18],[.72,.03],[.5,.03]),width:.048},{line:Oi([.51,.11],[.3,.11],[.3,.32],[.53,.5]),width:.034,part:"heart"},{line:Oi([.53,.5],[.54,.38],[.69,.36],[.69,.25]),width:.034,part:"heart"},{line:Oi([.69,.25],[.69,.16],[.61,.11],[.51,.11]),width:.034,part:"heart"}],motion:[{kind:"pulse",part:"heart",centre:[.51,.11],seconds:1.1,amount:.12},{kind:"rock",seconds:2.3,degrees:4},{kind:"flash",seconds:1.7,low:.65}]};var mr=i=>{let[e,t]=[Math.cos(Math.PI/6),Math.sin(Math.PI/6)];return i.map(([n,r])=>[.5+(n-.5)*e-(r-.5)*t,.5+(n-.5)*t+(r-.5)*e])},lg=[[.64,.7],[.5,.5],[.36,.3]].map(([i,e],t)=>({line:mr([[.77,i],[.94,e]]),width:.036,part:`ray${t+1}`})),cg={id:"flashlight",label:"Flashlight",family:"tools",keywords:["flashlight","flashlights","torch","torches","headlamp"],outline:[{line:mr([[0,.42],[.42,.42],[.42,.58],[0,.58],[0,.42]]),width:.042},{line:mr([[.06,.42],[.06,.58]]),width:.026},{line:mr([[.42,.42],[.55,.32],[.68,.32],[.68,.68],[.55,.68],[.42,.58]]),width:.042},{line:mr([[.56,.32],[.56,.68]]),width:.028},{line:mr([[.19,.5],[.3,.5]]),width:.05},...lg],motion:{kind:"signal",parts:lg.map((i,e)=>`ray${e+1}`),seconds:2.2,low:.2}};var u4=[[.42,.2,.035],[.6,.24,.045],[.5,.33,.03]].map(([i,e,t],n)=>({arc:[i,e,t,0,360],width:.024,weight:1.5,part:`bubble${n+1}`})),hg={id:"flask",label:"Flask",family:"data",keywords:["chemistry","chemical","chemicals","science","experiment","experiments","laboratory","beaker"],outline:[{line:[[.32,.95],[.68,.95]],width:.05},{line:[[.39,.95],[.39,.62],[.12,.15],[.12,.09],[.18,.05],[.82,.05],[.88,.09],[.88,.15],[.61,.62],[.61,.95]],width:.045},{line:[[.27,.41],[.37,.44],[.5,.41],[.63,.38],[.73,.41]],width:.032},...u4],motion:{kind:"fall",parts:["bubble1","bubble3","bubble2"],seconds:2.6,distance:-.12}};var yc=[.5,.68],p4=Array.from({length:6},(i,e)=>{let t=90+e*60;return{arc:[...I(yc,.185,t),.092,t-150,t+150],width:.04}}),dg={id:"flower",label:"Flower",family:"home",keywords:["flower","flowers","bouquet","roses","tulips","in bloom","pollen"],weak:["spring","bloom"],outline:[...p4,{arc:[...yc,.07,0,360],width:.035},{fill:T(...yc,.04)},{line:[[.5,.4],[.5,.03]],width:.042},{line:[[.5,.1],[.62,.13],[.73,.21],[.79,.32],[.66,.3],[.56,.22],[.5,.1]],width:.032},{line:[[.5,.06],[.38,.08],[.27,.15],[.21,.26],[.34,.25],[.44,.18],[.5,.06]],width:.032}],motion:{kind:"rock",seconds:3.6,degrees:7}};var ug={id:"fog",label:"Fog",family:"weather",keywords:["fog","foggy","misty","haze","hazy","low visibility"],except:["fog has cleared","fog cleared","fog has lifted","fog lifted"],outline:[..._i(.06),{line:[[.06,.34],[.62,.34]],width:.045,part:"bank1"},{line:[[.76,.34],[.94,.34]],width:.045,part:"bank1"},{line:[[.1,.21],[.26,.21]],width:.045,part:"bank2"},{line:[[.4,.21],[.93,.21]],width:.045,part:"bank2"},{line:[[.18,.08],[.74,.08]],width:.045,part:"bank1"}],motion:[{kind:"bob",part:"bank1",seconds:4.4,x:.05},{kind:"bob",part:"bank2",seconds:4.4,x:-.05}]};var pg={id:"folder",label:"Folder",family:"data",keywords:["folder","folders","directory","filing cabinet","my files","your files"],outline:[{line:[[.04,.13],[.04,.82],[.08,.86],[.34,.86],[.43,.75],[.84,.75],[.87,.72],[.87,.58]],width:.045},{line:[[.04,.13],[.17,.58],[.98,.58],[.86,.13],[.04,.13]],width:.045,part:"front"}],motion:{kind:"flap",part:"front",hinge:.13,seconds:3.6,degrees:40}};var fg=[.55,.79],mg={id:"fridge",label:"Fridge",family:"home",keywords:["fridge","fridges","refrigerator","refrigerators","freezer is","freezer door","freezer temperature","leftovers"],weak:["freezer","freezers"],outline:[{line:O(.2,.09,.8,.96,.07),width:.05},{line:[[.2,.62],[.8,.62]],width:.04},{line:[[.31,.7],[.31,.84]],width:.045},{line:[[.31,.3],[.31,.53]],width:.045},{line:[[.3,.09],[.3,.03]],width:.05},{line:[[.7,.09],[.7,.03]],width:.05},...[0,60,120].map(i=>({line:[I(fg,.085,i+30),I(fg,.085,i+210)],width:.024}))],motion:{kind:"sway",seconds:7,degrees:28},depth:.18};var f4=[[.2,.52,.77,-.05],[.32,.47,.92,-.03],[.45,.45,.83,0],[.57,.47,.95,.03],[.69,.51,.8,.06]].map(([i,e,t,n],r)=>({line:[[i,e],[i+n,t],[i+n+.1,t],[i+.1,e]],width:.034,...r%2?{part:"tall"}:{}})),gg={id:"fries",label:"Fries",family:"home",keywords:["fries","french fries","fast food","takeout","air fryer"],outline:[{line:[[.13,.56],[.23,.05],[.77,.05],[.87,.56],[.77,.49],[.64,.445],[.5,.43],[.36,.445],[.23,.49],[.13,.56]],width:.045},...f4],motion:{kind:"shift",part:"tall",seconds:2.6,y:.04}};var m4=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},wg={id:"frog",label:"Frog",family:"home",keywords:["frog","frogs","toad","toads","tadpole","tadpoles"],outline:[{arc:[.5,.42,.45,137,403],ry:.32,width:.044},{arc:[.5,.42,.45,73,107],ry:.32,width:.044},{arc:[.25,.75,.14,0,360],width:.04},{arc:[.75,.75,.14,0,360],width:.04},{fill:T(.26,.75,.056),weight:1.8},{fill:T(.74,.75,.056),weight:1.8},{line:m4([[.17,.42],[.31,.29],[.5,.25],[.69,.29],[.83,.42]]),width:.036},{fill:T(.46,.5,.016),weight:2.4},{fill:T(.54,.5,.016),weight:2.4}],motion:{kind:"bob",seconds:1.6,y:.035}};var yg={id:"fuel-pump",label:"Fuel pump",family:"travel",keywords:["gas station","gas stations","gas price","gas prices","fuel","gasoline","gas tank","diesel","fill up the tank"],outline:[{line:[[.14,.07],[.14,.88],[.2,.94],[.54,.94],[.6,.88],[.6,.07]],width:.045},{line:[[.05,.05],[.69,.05]],width:.05},{line:O(.23,.62,.51,.84,.02),width:.03},{line:[[.37,.5],[.3,.37]],width:.026},{line:[[.37,.5],[.44,.37]],width:.026},{arc:[.37,.33,.08,150,390],width:.026},{line:[[.6,.46],[.7,.46],[.73,.43],[.73,.24]],width:.036},{arc:[.81,.24,.08,180,360],width:.036},{line:[[.89,.24],[.89,.68],[.72,.86]],width:.036},{line:[[.89,.68],[.79,.68],[.79,.78]],width:.03}],motion:{kind:"pulse",seconds:2.8,amount:.05}};var _g={id:"funnel",label:"Funnel",family:"data",keywords:["funnel","funnels","narrow it down","narrowed it down","filtered out","filter out"],weak:["filter","filtered"],outline:[{arc:[.5,.86,.44,0,360],ry:.1,width:.042},{line:[[.06,.86],[.42,.46],[.42,.24]],width:.045},{line:[[.94,.86],[.58,.46],[.58,.3]],width:.045},{line:[[.42,.24],[.58,.3]],width:.04},{line:[[.5,.18],[.5,.13]],width:.05,weight:1.5,part:"drop1"},{line:[[.5,.07],[.5,.02]],width:.05,weight:1.5,part:"drop2"}],motion:{kind:"fall",parts:["drop2","drop1"],seconds:1.8,distance:.1}};var g4=i=>i.flatMap((e,t)=>{let n=i[t+1];if(!n)return[e];let r=i[t-1]??e,s=i[t+2]??n;return[0,.25,.5,.75].map(o=>{let a=l=>e[l]+.5*o*(n[l]-r[l]+o*(2*r[l]-5*e[l]+4*n[l]-s[l]+o*(3*(e[l]-n[l])+s[l]-r[l])));return[a(0),a(1)]})}),w4=[[.72,.68],[.8,.6],[.72,.52],[.64,.6]].map(([i,e],t)=>({fill:T(i,e,.034),weight:1.6,part:`button${t+1}`})),bg={id:"game-controller",label:"Game controller",family:"media",keywords:["game controller","video game","video games","gaming","gamer","game console","xbox","playstation","nintendo","nintendo switch"],weak:["controller"],outline:[...W(g4([[.5,.77],[.36,.77],[.29,.81],[.18,.79],[.1,.68],[.04,.45],[.03,.27],[.09,.18],[.18,.21],[.29,.36],[.4,.39],[.5,.39]]),{width:.045,weight:1.2}),{line:[[.28,.51],[.28,.69]],width:.05},{line:[[.19,.6],[.37,.6]],width:.05},...w4,{line:[[.46,.66],[.54,.66]],width:.028}],motion:{kind:"signal",parts:["button1","button2","button3","button4"],seconds:1.8,low:.3}};var[Vo,Xo,_c]=[.17,.83,.62],y4=[...[.48,.34,.2].map(i=>({line:[[Vo,i],[Xo,i]],width:.025,part:"door"})),{line:[[Vo,.07],[Xo,.07]],width:.05,weight:1.2,part:"door"},...[.22,.425,.63].map(i=>({fill:[[i,.52],[i+.15,.52],[i+.15,.585],[i,.585]],weight:1.5,part:"door"}))],xg={id:"garage-door",label:"Garage door",family:"home",keywords:["garage door","garage doors","overhead door","garage door is open","garage door is closed","garage door opened","garage door sensor"],outline:[{line:[[.02,.7],[.5,.95],[.98,.7]],width:.05},{line:[[.07,.7],[.07,.03]],width:.04},{line:[[.93,.7],[.93,.03]],width:.04},{line:[[Vo,.03],[Vo,_c],[Xo,_c],[Xo,.03]],width:.035},...y4],motion:{kind:"acts",seconds:5,acts:{door:{high:[[.4,1],[1.9,.12],[2.9,.12],[4.6,1]],pivot:[.5,_c]}}}};var vg=i=>.58+.26*Math.sin((i-.2)/.27*Math.PI/2),_4=Array.from({length:10},(i,e)=>[.2+e*.03,vg(.2+e*.03)]),Sg={id:"gate",label:"Gate",family:"home",keywords:["front gate","back gate","side gate","garden gate","driveway gate","gate is open","gate is closed","gate opened","the gate"],weak:["gate","gates"],outline:[...W(O(.03,.06,.14,.76,.01),{width:.035}),{arc:[.085,.83,.05,0,360],width:.03},{arc:[.915,.83,.05,0,360],width:.03},...W([[.2,.12],[.2,.58],..._4,[.47,.12],[.2,.12]],{width:.035}),...[.29,.38].flatMap(i=>W([[i,.12],[i,vg(i)]],{width:.025})),...W([[.2,.36],[.47,.36]],{width:.025}),...[.2,.5].flatMap(i=>W([[.14,i],[.2,i]],{width:.03}))],motion:{kind:"sway",seconds:6,degrees:36}};var gr=[.5,.27],b4=[0,1,2,3,4,5,6].map(i=>({line:[I(gr,.34,i*30),I(gr,i%3?.375:.39,i*30)],width:.018})),Mg={id:"gauge",label:"Gauge",family:"data",keywords:["usage"],weak:["budget","spend"],outline:[{arc:[...gr,.45,180,0],width:.05},...b4,{line:[[.03,.2],[.97,.2]],width:.025},{line:[gr,I(gr,.3,135)],width:.035,weight:1.6,part:"needle"},{fill:T(.5,.27,.04),weight:2}],motion:{kind:"acts",seconds:4,acts:{needle:{turn:[[0,0],[1.6,-90],[2.2,-90],[3.8,0]],pivot:gr}}}};var Ag=Array.from({length:8},(i,e)=>[[-13,.34],[-9,.46],[9,.46],[13,.34]].map(([t,n])=>I([.5,.5],n,e*45+t))).flat(),Tg={id:"gear",label:"Gear",family:"tools",keywords:["settings","automation","automations","configure","config"],weak:["system","setup"],outline:[{line:[...Ag,Ag[0]],width:.045},{arc:[.5,.5,.16,0,360],width:.045}],motion:{kind:"hands",pivot:[.5,.5],turns:{"":14}}};var Ho=[.28,.42],Eg={id:"generator",label:"Generator",family:"tools",keywords:["generator","generators","backup generator","backup power","standby power"],outline:[{line:O(.04,.18,.96,.84,.08),width:.045},{line:[[.04,.62],[.96,.62]],width:.032},{line:[[.42,.84],[.42,.93],[.58,.93],[.58,.84]],width:.036},{arc:[...Ho,.13,0,360],width:.034},...[0,60,120].map(i=>({line:[I(Ho,.09,i),I(Ho,.09,i+180)],width:.022,part:"starter"})),{line:[[.71,.58],[.58,.41],[.69,.41],[.65,.24],[.8,.45],[.69,.45],[.71,.58]],width:.03,weight:1.3,part:"bolt"},{line:[[.16,.73],[.84,.73]],width:.022},{arc:[.22,.12,.085,0,360],width:.042},{fill:T(.22,.12,.025)},{line:[[.72,.18],[.72,.05],[.86,.05],[.86,.18]],width:.04}],motion:[{kind:"hands",pivot:Ho,turns:{starter:1.8}},{kind:"bob",seconds:.45,y:.005}]};var x4=Array.from({length:37},(i,e)=>[.15+e/36*.7,.11-.065*Math.cos(e/36*Math.PI*6)]),Pg={id:"ghost",label:"Ghost",family:"home",keywords:["ghost","ghosts","haunted","haunted house","spooky","scary movie","boo"],outline:[{arc:[.5,.61,.35,0,180],width:.05},{line:[[.15,.61],...x4,[.85,.61]],width:.05},{fill:T(.37,.64,.065),weight:1.4},{fill:T(.63,.64,.065),weight:1.4},{arc:[.5,.45,.06,0,360],ry:.08,width:.035,weight:1.3}],motion:[{kind:"bob",seconds:3.4,y:.04},{kind:"rock",seconds:4.6,degrees:6}]};var Yo=6,Rg=[[.72,.3,.42],[.58,.38,.22],[.66,.2,.66],[.3,-.36,.2],[.76,.32,.62],[.62,.42,.44]].map(([i,e,t],n)=>{let r=1.4+n*.22,s={x:[[r,0],[r+2.2,e],[Yo,0]],y:[[r,0],[r+2.2,t],[Yo,0]],glow:[[0,0],[r,0],[r+.4,1],[r+1.4,.9],[r+2.2,0],[Yo,0]]};return{part:`spark${n+1}`,x:i,act:s}}),Cg={id:"gift",label:"Gift",family:"good news",keywords:["birthday","present","gift","christmas","holiday"],weak:["surprise"],except:["at present","present day","present time","be present","the present","is present","are present","was present","were present","present in","holiday mode"],outline:[{line:[[.14,.4],[.14,.03],[.86,.03],[.86,.4],[.14,.4]],width:.035},{line:[[.44,.4],[.44,.04]],width:.018},{line:[[.56,.4],[.56,.04]],width:.018},{line:[[.09,.45],[.09,.57],[.91,.57],[.91,.45],[.09,.45]],width:.03,part:"lid"},{line:[[.44,.46],[.44,.56]],width:.016,part:"lid"},{line:[[.56,.46],[.56,.56]],width:.016,part:"lid"},{line:[[.5,.59],[.38,.74],[.26,.73],[.27,.63],[.5,.59]],width:.026,part:"lid"},{line:[[.5,.59],[.62,.74],[.74,.73],[.73,.63],[.5,.59]],width:.026,part:"lid"},...Rg.map(({x:i,part:e})=>({fill:T(i,.34,.034),weight:4,part:e}))],motion:{kind:"acts",seconds:Yo,acts:{lid:{y:[[.9,0],[1.9,.12],[4.3,.12],[5.4,0]],turn:[[.9,0],[1.9,20],[4.3,20],[5.4,0]],pivot:[.09,.45]},...Object.fromEntries(Rg.map(({part:i,act:e})=>[i,e]))}},scene:{seconds:5}};var kg={id:"glasses",label:"Glasses",family:"home",keywords:["sunglasses","reading glasses","eyeglasses","your glasses","my glasses"],outline:[{arc:[.27,.38,.19,0,360],width:.055},{arc:[.73,.38,.19,0,360],width:.055},{arc:[.5,.4,.07,15,165],width:.05},...W([[.09,.43],[.04,.5],[.13,.74],[.18,.78],[.25,.76]],{width:.045}),...[.27,.73].map(i=>({arc:[i,.38,.11,105,160],width:.025,weight:1.4}))],motion:{kind:"sway",seconds:5.5,degrees:30}};var Ig={id:"globe",label:"Globe",family:"travel",keywords:["globe","the earth","planet earth","around the world","in the world","worldwide","geography","continent","continents"],weak:["earth","world","global"],outline:[{arc:[.52,.6,.32,0,360],width:.046},{arc:[.52,.6,.14,0,360],ry:.32,width:.026},{line:[[.2,.6],[.84,.6]],width:.026},{line:[[.25,.77],[.79,.77]],width:.026},{line:[[.25,.43],[.79,.43]],width:.026},{arc:[.52,.6,.4,115,290],width:.036},{line:[[.52,.2],[.52,.06]],width:.042},{line:[[.3,.05],[.74,.05]],width:.048}],motion:{kind:"sway",seconds:5,degrees:36}};var Lg={id:"golf",label:"Golf",family:"good news",keywords:["golf","golfing","golf course","tee time","hole in one","round of golf","driving range"],outline:[{arc:[.5,.2,.47,0,360],ry:.15,width:.04},{arc:[.36,.23,.09,0,360],ry:.035,width:.028},{line:[[.36,.23],[.36,.96]],width:.04},{line:[[.36,.95],[.8,.8],[.36,.64]],width:.042},{arc:[.72,.24,.06,0,360],width:.036,weight:1.6,part:"ball"}],motion:{kind:"shift",part:"ball",seconds:3,x:-.36}};var Dg={id:"graduation-cap",label:"Graduation cap",family:"good news",keywords:["graduation","graduate","graduated","graduation cap","diploma","college","university"],outline:[{line:[[.5,.88],[.96,.67],[.5,.46],[.04,.67],[.5,.88]],width:.045,weight:1.3},{line:[[.23,.57],[.23,.31]],width:.042},{arc:[.5,.31,.27,180,360],ry:.13,width:.042},{line:[[.77,.31],[.77,.57]],width:.042},{fill:T(.5,.67,.032),weight:2},{line:[[.5,.67],[.9,.6],[.9,.34]],width:.024},{line:[[.9,.34],[.855,.16],[.945,.16],[.9,.34]],width:.03}],motion:{kind:"bob",seconds:2.6,y:.045}};var v4=[4,3,2,1].flatMap((i,e)=>Array.from({length:i},(t,n)=>({arc:[.5+(n-(i-1)/2)*.205,.62-e*.172,.09,0,360],width:.034}))),Ng={id:"grapes",label:"Grapes",family:"home",keywords:["grape","grapes","grape juice","raisins","vineyard"],outline:[...v4,{line:[[.5,.73],[.5,.86],[.45,.96]],width:.038},{line:[[.51,.77],[.57,.88],[.68,.95],[.84,.94],[.8,.82],[.68,.76],[.51,.77]],width:.034}],motion:{kind:"rock",seconds:3.2,degrees:10}};var S4=[.36,.5,.64].map((i,e)=>({line:Array.from({length:9},(t,n)=>[i+.022*Math.sin(n/8*Math.PI*2),.85+n*.0165]),width:.024,part:`wisp${e+1}`})),Ug={id:"grill",label:"Grill",family:"home",keywords:["grill","grills","grilling","barbecue","barbecues","bbq","cookout","charcoal"],outline:[{arc:[.5,.52,.36,0,180],ry:.22,width:.045},{line:[[.44,.74],[.44,.785],[.56,.785],[.56,.74]],width:.028},{line:[[.09,.51],[.91,.51]],width:.04},{arc:[.5,.5,.36,180,360],ry:.25,width:.045},{line:[[.33,.27],[.18,.04]],width:.04},{line:[[.67,.27],[.79,.09]],width:.04},{line:[[.255,.155],[.745,.155]],width:.025},{arc:[.79,.09,.065,0,360],width:.035},...S4],motion:{kind:"fall",parts:["wisp1","wisp3","wisp2"],seconds:3,distance:-.08}};var Wo=42*Math.PI/180,_t=(i,e)=>[.14+i*Math.sin(Wo)+e*Math.cos(Wo),.095+i*Math.cos(Wo)-e*Math.sin(Wo)],M4=i=>i.flatMap((e,t)=>{let n=i[t+1];if(!n)return[e];let r=i[t-1]??e,s=i[t+2]??n;return[0,.25,.5,.75].map(o=>{let a=l=>e[l]+.5*o*(n[l]-r[l]+o*(2*r[l]-5*e[l]+4*n[l]-s[l]+o*(3*(e[l]-n[l])+s[l]-r[l])));return[a(0),a(1)]})}),A4=[[0,0],[.015,.11],[.08,.195],[.18,.215],[.27,.175],[.34,.135],[.42,.155],[.5,.15],[.555,.09],[.565,.03]],Og=i=>({line:M4(A4.map(([e,t])=>_t(e,t*i))),width:.042,weight:1.2}),Fg={id:"guitar",label:"Guitar",family:"media",keywords:["guitar","guitars","guitar lesson","guitar lessons","guitarist","ukulele","rock music","country music"],outline:[Og(1),Og(-1),{arc:[..._t(.37,0),.065,0,360],width:.03},{line:[_t(.15,-.08),_t(.15,.08)],width:.04},{line:[_t(.565,-.032),_t(.96,-.032)],width:.028},{line:[_t(.565,.032),_t(.96,.032)],width:.028},{line:[_t(.96,-.032),_t(.98,-.055),_t(1.12,-.06),_t(1.12,.06),_t(.98,.055),_t(.96,.032),_t(.96,-.032)],width:.03},...[1.01,1.08].flatMap(i=>[{line:[_t(i,-.06),_t(i,-.1)],width:.028},{line:[_t(i,.06),_t(i,.1)],width:.028}]),{line:[_t(.15,0),_t(.96,0)],width:.015}],motion:{kind:"rock",seconds:3,degrees:9}};var T4=[[.24,.3],[.5,.32],[.76,.3],[.37,.12],[.63,.12]].map(([i,e],t)=>({arc:[i,e,.055,0,360],width:.036,weight:1.3,part:`stone${t+1}`})),Bg={id:"hail",label:"Hail",family:"weather",keywords:["hail","hailing","hailstorm","hailstones","sleet","freezing rain","wintry mix"],outline:[..._i(.07),...T4],motion:{kind:"fall",parts:["stone1","stone5","stone2","stone4","stone3"],seconds:1.8,distance:.09}};var[zg,Gg]=[Math.cos(Math.PI/6),Math.sin(Math.PI/6)],qo=i=>i.map(([e,t])=>[.55+(e*zg-t*Gg)*.96,.46+(e*Gg+t*zg)*.96]),Vg={id:"hammer",label:"Hammer",family:"tools",keywords:["hammer","hammers","hammering","handyman","hang the picture","hang a picture"],weak:["nail","nails"],outline:[{line:qo([[.3,.17],[.3,.45],[.18,.45],[.15,.41],[-.05,.41],[-.17,.39],[-.28,.32],[-.36,.19],[-.25,.25],[-.15,.26],[-.06,.22],[.15,.22],[.18,.17],[.3,.17]]),width:.045,weight:1.2},{line:qo([[-.04,.22],[-.04,-.12]]),width:.04},{line:qo([[.08,.22],[.08,-.12]]),width:.04},{line:qo(O(-.055,-.5,.095,-.12,.05)),width:.045}],motion:{kind:"rock",seconds:1.8,degrees:18}};var E4=[[1.3,0],[1.6,.05],[1.95,-.05],[2.3,.05],[2.65,-.05],[3,.04],[3.35,0]],Hg=5,Xg=i=>({x:[[0,i*.13],[.3,i*.13],[1.2,0],[4.2,0],[Hg,i*.13]],y:E4}),Fi=(i,e,t,n=1)=>({line:t,width:e,weight:n,part:i}),Yg={id:"handshake",label:"Handshake",family:"money",keywords:["deal","agreed","approved","signed","contract"],weak:["agreement"],except:["a great deal","a good deal of","deal with","big deal","signed in","signed out","signed up","signed into"],outline:[Fi("left",.03,[[.02,.66],[.16,.72],[.23,.42],[.09,.36],[.02,.66]]),Fi("left",.03,[[.18,.68],[.3,.69],[.42,.74],[.54,.71],[.6,.63],[.55,.58],[.44,.62],[.36,.56]]),Fi("left",.03,[[.22,.43],[.3,.4],[.38,.31]]),Fi("right",.03,[[.98,.66],[.84,.72],[.77,.42],[.91,.36],[.98,.66]]),Fi("right",.03,[[.82,.68],[.7,.71],[.6,.69]]),Fi("right",.03,[[.78,.43],[.72,.42],[.62,.51]]),Fi("right",.026,[[.72,.42],[.66,.34],[.6,.35],[.53,.44]],1.1),Fi("right",.026,[[.61,.35],[.56,.28],[.5,.29],[.44,.39]],1.1),Fi("right",.026,[[.51,.29],[.46,.23],[.4,.25],[.35,.34]],1.1)],motion:{kind:"acts",seconds:Hg,acts:{left:Xg(-1),right:Xg(1)}},scene:{seconds:3.8}};var Wg={id:"hashtag",label:"Hashtag",family:"data",keywords:["hashtag","hashtags","trending","pound sign","social media"],outline:[{line:[[.3,.07],[.42,.93]],width:.08},{line:[[.6,.07],[.72,.93]],width:.08},{line:[[.1,.65],[.94,.65]],width:.08},{line:[[.06,.35],[.9,.35]],width:.08}],motion:{kind:"rock",seconds:3.6,degrees:7}};var qg={id:"hat",label:"Top hat",family:"home",keywords:["hat","hats","top hat","hat and gloves"],except:["hat trick","hats off","at the drop of a hat"],outline:[{arc:[.5,.86,.29,0,360],ry:.06,width:.04},{line:[[.21,.86],[.27,.6],[.28,.27]],width:.045},{line:[[.79,.86],[.73,.6],[.72,.27]],width:.045},{arc:[.5,.43,.22,180,360],ry:.05,width:.03},{arc:[.5,.29,.22,180,360],ry:.05,width:.04},{arc:[.5,.25,.47,119,421],ry:.13,width:.045}],motion:[{kind:"shift",seconds:3,y:.05},{kind:"rock",seconds:3,degrees:8}]};var $g={id:"headphones",label:"Headphones",family:"media",keywords:["headphones","headphone","headset","headsets","earbuds","earphones","airpods","noise cancelling"],outline:[{arc:[.5,.5,.41,0,180],width:.055,weight:1.2},{arc:[.5,.5,.33,25,155],width:.022},...W([[.09,.5],[.09,.4]],{width:.055}),...W(O(.05,.08,.22,.42,.06),{width:.042,weight:1.2}),...W([[.29,.12],[.29,.38]],{width:.055})],motion:{kind:"rock",seconds:1.6,degrees:7}};var Zg=Array.from({length:61},(i,e)=>{let t=e/60*Math.PI*2,n=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);return[.5+16*Math.sin(t)**3/34,.56+n/34]}),Jg={id:"heart",label:"Heart",family:"good news",keywords:["health","heart"],except:["by heart","at heart","heart of","good health"],outline:[{line:Zg,width:.06},{fill:Zg,weight:.06}],motion:{kind:"pulse",seconds:1.3,amount:.07}};var Kg={id:"heartbeat",label:"Heartbeat",family:"data",keywords:["heartbeat","blood pressure","beats per minute","resting heart rate"],weak:["pulse","bpm"],outline:[{line:[[.03,.46],[.2,.46],[.27,.57],[.34,.46],[.4,.46],[.49,.92],[.59,.1],[.66,.46],[.73,.46],[.8,.59],[.87,.46],[.97,.46]],width:.05}],motion:{kind:"pulse",seconds:1.1,amount:.05}};var $o=[.885,.62],jg={id:"helicopter",label:"Helicopter",family:"travel",keywords:["helicopter","helicopters","chopper"],outline:[{arc:[.34,.44,.25,35,325],ry:.2,width:.042},{line:[[.545,.555],[.79,.6]],width:.036},{line:[[.545,.325],[.81,.55]],width:.036},{line:[[.35,.6],[.35,.42],[.12,.42]],width:.026},{line:[[.38,.64],[.38,.79]],width:.036},{line:[[.02,.8],[.74,.8]],width:.04,weight:1.4,part:"rotor"},...[0,90].map(i=>({line:[I($o,.07,i+30),I($o,.07,i+210)],width:.024,weight:1.4,part:"tail"})),{arc:[...$o,.1,0,360],width:.03,weight:1.2},{line:[[.24,.26],[.2,.13]],width:.026},{line:[[.44,.26],[.48,.13]],width:.026},{line:[[.05,.18],[.1,.13],[.62,.13]],width:.036}],motion:[{kind:"hands",pivot:$o,turns:{tail:.9}},{kind:"pulse",part:"rotor",centre:[.38,.8],seconds:.6,amount:.25},{kind:"bob",seconds:3,y:.03}]};var Qg={id:"hiking-boot",label:"Hiking boot",family:"travel",keywords:["hike","hikes","hiking","hiking trail","hiking boots","hiking boot","nature walk"],except:["price hike","price hikes","rate hike","rate hikes"],outline:[{line:[[.12,.24],[.13,.46],[.1,.88],[.5,.92],[.52,.64],[.6,.54],[.8,.47],[.91,.38],[.93,.24]],width:.042},{line:[[.11,.77],[.51,.8]],width:.028},{line:[[.07,.24],[.96,.24],[.95,.15],[.86,.15],[.83,.08],[.73,.08],[.7,.15],[.63,.15],[.6,.08],[.5,.08],[.47,.15],[.4,.15],[.37,.08],[.1,.08],[.07,.24]],width:.036},...[[.36,.68,.53,.71],[.36,.58,.55,.62],[.4,.48,.61,.54],[.49,.4,.7,.51]].map(([i,e,t,n])=>({line:[[i,e],[t,n]],width:.03})),{arc:[.94,.24,.22,122,180],width:.028}],motion:{kind:"rock",seconds:1.8,degrees:9}};var Zo=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},ew={id:"horse",label:"Horse",family:"home",keywords:["horse","horses","pony","ponies","horseback","horse riding"],outline:[{line:Zo([[.5,.83],[.4,.75],[.29,.58],[.16,.42],[.1,.3],[.15,.2],[.26,.2],[.34,.28],[.46,.35],[.57,.42]]),width:.042},{line:Zo([[.57,.42],[.57,.3],[.5,.17],[.42,.05]]),width:.042},{line:[[.5,.83],[.52,.97],[.62,.85]],width:.038},{line:Zo([[.62,.85],[.76,.74],[.86,.54],[.9,.3],[.9,.05]]),width:.042},...[[[.6,.83],[.62,.72],[.57,.62]],[[.71,.77],[.73,.64],[.66,.53]],[[.8,.65],[.81,.5],[.73,.39]],[[.87,.48],[.86,.34],[.77,.23]]].map(i=>({line:Zo(i),width:.028})),{fill:T(.42,.62,.032),weight:2.4},{fill:T(.18,.31,.02),weight:2.4}],motion:{kind:"rock",seconds:2.8,degrees:8}};var[P4,R4]=[.38,.47],C4=Array.from({length:121},(i,e)=>{let t=(-90+(120-e)*9)*(Math.PI/180),n=.13+e/120*.23;return[P4+n*Math.cos(t),R4+n*Math.sin(t)]}),k4=[[-.09,.2],[0,.23],[.09,.2]].map(([i,e],t)=>({line:[[.86+i*.4,.7+e*.2],[.86+i,.7+e]],width:.026,part:`spray${t+1}`})),tw={id:"hose",label:"Garden hose",family:"home",keywords:["hose","hoses","garden hose","watering the garden","water the garden","water the plants"],outline:[{line:C4,width:.045,weight:1.1},{line:[[.38,.11],[.76,.11]],width:.045},{arc:[.76,.21,.1,-90,0],width:.045},{line:[[.86,.21],[.86,.42]],width:.045},{line:[[.81,.42],[.91,.42],[.89,.58],[.93,.66],[.79,.66],[.83,.58],[.81,.42]],width:.032},...k4],motion:{kind:"signal",parts:["spray1","spray2","spray3"],seconds:1.8,low:.2}};var[nw,rw,Bi,Ut]=[.5,.72,.14,.048],iw=[[-Ut,Bi],[Ut,Bi],[Ut,Ut],[Bi,Ut],[Bi,-Ut],[Ut,-Ut],[Ut,-Bi],[-Ut,-Bi],[-Ut,-Ut],[-Bi,-Ut],[-Bi,Ut],[-Ut,Ut],[-Ut,Bi]].map(([i,e])=>[nw+i,rw+e]),sw={id:"hospital",label:"Hospital",family:"travel",keywords:["hospital","hospitals","emergency room","urgent care","clinic","surgery"],outline:[{line:[[.27,.05],[.27,.95],[.73,.95],[.73,.05]],width:.042},...W([[.27,.56],[.04,.56],[.04,.05]],{width:.042}),{line:[[.02,.05],[.98,.05]],width:.042},{line:iw,width:.032,weight:1.3,part:"cross"},{fill:iw,weight:.6,part:"cross"},{line:[[.41,.05],[.41,.28],[.59,.28],[.59,.05]],width:.032},{line:[[.5,.05],[.5,.28]],width:.02},...[.38,.18].flatMap(i=>W([[.11,i],[.11,i+.09],[.2,i+.09],[.2,i],[.11,i]],{width:.024}))],motion:{kind:"pulse",part:"cross",centre:[nw,rw],seconds:1.6,amount:.14}};var ow={id:"hot-air-balloon",label:"Hot air balloon",family:"travel",keywords:["hot air balloon","hot air balloons","balloon ride","balloon festival"],outline:[{arc:[.5,.65,.33,-30,210],width:.045},{line:[[.214,.485],[.4,.27],[.6,.27],[.786,.485]],width:.042},{arc:[.5,.65,.14,-25,205],ry:.33,width:.026},{line:[[.373,.51],[.46,.27]],width:.026},{line:[[.627,.51],[.54,.27]],width:.026},{line:[[.41,.27],[.42,.16]],width:.018},{line:[[.59,.27],[.58,.16]],width:.018},{line:[[.4,.16],[.6,.16],[.58,.02],[.42,.02],[.4,.16]],width:.036,weight:1.2},{line:[[.41,.09],[.59,.09]],width:.018}],motion:[{kind:"bob",seconds:4.4,y:.035},{kind:"rock",seconds:5.6,degrees:4}]};var Jo=24*Math.PI/180,Ko=i=>i.map(([e,t])=>[.5+(e-.5)*Math.cos(Jo)-(t-.5)*Math.sin(Jo),.5+(e-.5)*Math.sin(Jo)+(t-.5)*Math.cos(Jo)]),I4=Array.from({length:49},(i,e)=>[.13+e/48*.74,.5+.042*Math.sin(e/48*Math.PI*9)]),aw={id:"hot-dog",label:"Hot dog",family:"home",keywords:["hot dog","hot dogs","sausage","sausages"],outline:[{line:Ko(O(0,.405,1,.595,.094)),width:.042},{line:Ko(I4),width:.034,weight:1.2},{line:Ko([[.07,.61],[.09,.67],[.14,.72],[.22,.745],[.78,.745],[.86,.72],[.91,.67],[.93,.61]]),width:.045},{line:Ko([[.07,.39],[.09,.33],[.14,.28],[.22,.255],[.78,.255],[.86,.28],[.91,.33],[.93,.39]]),width:.045}],motion:{kind:"rock",seconds:3.2,degrees:11}};var L4=[[.08,.66],[.5,.72],[.92,.66]].map(([i,e],t)=>({line:Array.from({length:13},(n,r)=>[i+.03*Math.sin(r*Math.PI/6),e+r*.019]),width:.034,part:`steam${t+1}`})),D4=[.29,.71].flatMap(i=>[{arc:[i,.84,.075,0,360],width:.036},{arc:[i,.62,.125,4,176],ry:.11,width:.036}]),N4=[[.3,.51,.03],[.44,.46,.035],[.57,.53,.03],[.7,.48,.035]].map(([i,e,t])=>({arc:[i,e,t,0,360],width:.02,part:"bubbles"})),U4=[.24,.41,.59,.76].map(i=>{let e=.13*Math.sqrt(1-((i-.5)/.45)**2);return{line:[[i,.5-e],[i,.18-e]],width:.026}}),lw={id:"hot-tub",label:"Hot tub",family:"home",keywords:["hot tub","hot tubs","jacuzzi","whirlpool","the spa","sauna"],outline:[{arc:[.5,.5,.45,0,360],ry:.13,width:.045},{line:[[.05,.5],[.05,.18]],width:.045},{line:[[.95,.5],[.95,.18]],width:.045},{arc:[.5,.18,.45,180,360],ry:.13,width:.045},...U4,...D4,...N4,...L4],motion:[{kind:"fall",parts:["steam1","steam3","steam2"],seconds:3.2,distance:-.08},{kind:"bob",part:"bubbles",seconds:1.4,y:.015}]};var cw={id:"hourglass",label:"Hourglass",family:"time",keywords:["waiting","pending","in progress"],weak:["wait","hold on"],except:["waiting on you","waiting for you","you waiting","you are waiting","you're waiting"],outline:[{line:[[.18,.95],[.82,.95]],width:.055},{line:[[.18,.05],[.82,.05]],width:.055},...W([[.26,.95],[.26,.78],[.465,.54],[.465,.46],[.26,.22],[.26,.05]],{width:.035}),{fill:[[.35,.74],[.65,.74],[.5,.56]],weight:.9},{fill:[[.33,.1],[.67,.1],[.67,.18],[.5,.3],[.33,.18]],weight:.9},{line:[[.5,.55],[.5,.31]],width:.012}],motion:{kind:"flip",seconds:4}};var hw={id:"house",label:"House",family:"home",keywords:["garage"],weak:["house","home","door"],outline:[{line:[[.02,.5],[.5,.95],[.98,.5]],width:.05,weight:1.3},{line:[[.15,.58],[.15,.06],[.85,.06],[.85,.58]],width:.035},{line:[[.42,.06],[.42,.38],[.58,.38],[.58,.06]],width:.03},{line:[[.7,.82],[.7,.92],[.8,.92],[.8,.72]],width:.03}],motion:{kind:"sway",seconds:6,degrees:38},depth:.14};var bc=(i,e,t,n)=>_i().map(r=>{let s={width:.026,weight:1.2,part:n};if("arc"in r){let[o,a,l,c,h]=r.arc;return{...s,arc:[i+(o-.5)*t,e+(a-.6)*t,l*t,c,h]}}return"line"in r?{...s,line:r.line.map(([o,a])=>[i+(o-.5)*t,e+(a-.6)*t])}:r}),dw={id:"humidifier",label:"Humidifier",family:"home",keywords:["humidifier","diffuser","dehumidifier"],weak:["humidity","mist"],outline:[{line:[[.44,.5],[.34,.46],[.25,.36],[.22,.24],[.25,.12],[.31,.05],[.69,.05],[.75,.12],[.78,.24],[.75,.36],[.66,.46],[.56,.5],[.44,.5]],width:.045},{line:[[.27,.26],[.35,.29],[.43,.25],[.51,.29],[.59,.25],[.67,.29],[.73,.26]],width:.028},...bc(.52,.6,.22,"puff1"),...bc(.36,.73,.28,"puff2"),...bc(.66,.83,.36,"puff3")],motion:{kind:"fall",parts:["puff3","puff2","puff1"],seconds:3.2,distance:-.12}};var jo=[.5,.5],xc=i=>({line:Array.from({length:31},(e,t)=>I(jo,.19+.29*(t/30)**1.2,i-t*5.6)),width:.05}),uw={id:"hurricane",label:"Hurricane",family:"weather",keywords:["hurricane","hurricanes","hurricane season","tropical storm","cyclone","typhoon","landfall"],outline:[{arc:[...jo,.19,0,360],width:.046},{arc:[...jo,.075,0,360],width:.034},xc(90),xc(210),xc(330)],motion:{kind:"hands",pivot:jo,turns:{"":-7}}};var pw={id:"ice-cream",label:"Ice cream",family:"good news",keywords:["ice creams","ice cream cone","some ice cream","the ice cream","scoop of ice cream","gelato","sundae","popsicle","popsicles"],outline:[{line:[[.25,.49],[.5,.03],[.75,.49]],width:.045},{line:[[.33,.36],[.57,.48]],width:.022},{line:[[.41,.21],[.7,.4]],width:.022},{line:[[.67,.36],[.43,.48]],width:.022},{line:[[.59,.21],[.3,.4]],width:.022},{arc:[.5,.67,.28,-14,194],width:.045},{arc:[.255,.555,.065,110,330],width:.038},{arc:[.41,.545,.085,200,340],width:.038},{arc:[.58,.545,.085,200,340],width:.038},{arc:[.745,.555,.065,210,430],width:.038},{arc:[.5,.67,.18,110,165],width:.026}],motion:{kind:"rock",seconds:3.2,degrees:11}};var hs=.8,O4=[[.07,.25,.42],[.25,.47,.14],[.47,.63,.5],[.63,.81,.27],[.81,.93,.55]].map(([i,e,t])=>{let n=(i+e)/2,r=(e-i)*.2,s=hs-(hs-t)*.45;return{line:[[i,hs],[n-r,s],[n,t],[n+r,s],[e,hs]],width:.036}}),fw={id:"icicle",label:"Icicle",family:"weather",keywords:["icicle","icicles","ice dam","ice dams","ice storm","frozen pipe","below freezing"],outline:[{line:O(.03,hs,.97,.96,.05),width:.044},...O4,{line:[[.36,.1],[.335,.05],[.36,.025],[.385,.05],[.36,.1]],width:.026,weight:1.6,part:"drop"}],motion:{kind:"fall",parts:["drop"],seconds:2.4,distance:.12}};var F4=Array.from({length:73},(i,e)=>{let t=e/72*Math.PI*2+Math.PI/2,n=1+Math.sin(t)**2;return[.5+.45*Math.cos(t)/n,.5+.62*Math.sin(t)*Math.cos(t)/n]}),mw={id:"infinity",label:"Infinity",family:"data",keywords:["infinity","infinite","infinitely","endless","unlimited"],weak:["forever"],outline:[{line:F4,width:.085}],motion:{kind:"pulse",seconds:2.8,amount:.05}};var gw={id:"key",label:"Key",family:"tools",keywords:["house key","spare key","car key","car keys"],weak:["key","keys"],outline:[{arc:[.24,.52,.2,0,360],width:.055},{arc:[.2,.52,.06,0,360],width:.03},{line:[[.44,.52],[.98,.52]],width:.06},{line:[[.78,.5],[.78,.35]],width:.055},{line:[[.93,.5],[.93,.31]],width:.055}],motion:{kind:"rock",seconds:2.8,degrees:18}};var ww=["key1","key2","key3","key4","key5"],B4=[.67,.55,.43].flatMap((i,e)=>Array.from({length:7},(t,n)=>{let r=.155+n*.115;return{line:[[r-.027,i],[r+.027,i]],width:.055,weight:1.6,part:ww[(n*3+e*2)%5]}})),yw={id:"keyboard",label:"Keyboard",family:"data",keywords:["keyboard","keyboards","keypad","typing","typed"],weak:["type"],outline:[{line:O(.04,.2,.96,.78,.07),width:.042},...B4,{line:[[.3,.31],[.7,.31]],width:.05,weight:1.4}],motion:{kind:"signal",parts:ww,seconds:2,low:.35}};var[vc,_w,Sc,bw]=[[.8,.97],[.93,.56],[.46,.4],[.4,.84]],z4=i=>i.flatMap((e,t)=>{let n=i[t+1];if(!n)return[e];let r=i[t-1]??e,s=i[t+2]??n;return[0,.25,.5,.75].map(o=>{let a=l=>e[l]+.5*o*(n[l]-r[l]+o*(2*r[l]-5*e[l]+4*n[l]-s[l]+o*(3*(e[l]-n[l])+s[l]-r[l])));return[a(0),a(1)]})}),xw=(i,e)=>({line:[[i,e],[i-.085,e+.05],[i-.085,e-.05],[i,e],[i+.085,e+.05],[i+.085,e-.05],[i,e]],width:.024}),vw={id:"kite",label:"Kite",family:"weather",keywords:["kite","kites","fly a kite","flying a kite","kite flying","kite weather"],outline:[{line:[vc,_w,Sc,bw,vc],width:.046,weight:1.3},{line:[vc,Sc],width:.026},{line:[bw,_w],width:.026},{line:z4([Sc,[.43,.33],[.35,.27],[.24,.27],[.15,.21],[.15,.12],[.07,.04]]),width:.028},xw(.37,.28),xw(.155,.14)],motion:[{kind:"bob",seconds:3.4,x:.02,y:.02},{kind:"rock",seconds:2.6,degrees:8}]};var[Aw,Tw]=[[[.13,.03],[.49,.97]],[[.51,.03],[.79,.97]]],Sw=([i,e],t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t],Mw=[.12,.27,.42,.57,.72,.87].map((i,e)=>({line:[Sw(Aw,i),Sw(Tw,i)],width:.035,part:`rung${e+1}`})),Ew={id:"ladder",label:"Ladder",family:"tools",keywords:["ladder","ladders","stepladder","step ladder","clean the gutters","gutters"],weak:["climb","roof"],outline:[{line:Aw,width:.05},{line:Tw,width:.05},...Mw],motion:{kind:"signal",parts:Mw.map(({part:i})=>i),seconds:3,low:.35}};var Pw=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},Rw={id:"ladybug",label:"Ladybug",family:"home",keywords:["ladybug","ladybugs","ladybird","ladybirds","beetle","beetles"],outline:[{arc:[.5,.4,.33,0,360],ry:.36,width:.044},{arc:[.5,.72,.16,8,172],ry:.14,width:.042},{line:Pw([[.27,.66],[.5,.59],[.73,.66]]),width:.034},{line:[[.5,.59],[.5,.05]],width:.032},...[[.34,.48,.05],[.37,.28,.055],[.66,.48,.05],[.63,.28,.055]].map(([i,e,t])=>({fill:T(i,e,t),weight:1.2})),...W(Pw([[.44,.85],[.4,.94],[.31,.97]]),{width:.024}),...W([[.21,.56],[.09,.62],[.05,.72]],{width:.032}),...W([[.17,.4],[.03,.4]],{width:.032}),...W([[.21,.23],[.09,.18],[.05,.08]],{width:.032})],motion:{kind:"rock",seconds:2.4,degrees:9}};var Cw={id:"lantern",label:"Lantern",family:"home",keywords:["lanterns","camping lantern","paper lantern","oil lamp"],weak:["lantern"],outline:[{line:O(.22,.03,.78,.15,.03),width:.042},{arc:[.5,.37,.22,-62,62],ry:.25,width:.035},{arc:[.5,.37,.22,118,242],ry:.25,width:.035},{line:[[.32,.6],[.68,.6],[.6,.72],[.4,.72],[.32,.6]],width:.038},{line:[[.43,.72],[.43,.78],[.57,.78],[.57,.72]],width:.032},...W([[.25,.15],[.17,.22],[.17,.56],[.25,.64],[.35,.65]],{width:.034}),{arc:[.5,.58,.33,0,180],ry:.39,width:.026},{line:[[.5,.5],[.555,.39],[.565,.32],[.54,.26],[.5,.24],[.46,.26],[.435,.32],[.445,.39],[.5,.5]],width:.032,weight:1.4,part:"flame"},{line:[[.5,.24],[.5,.15]],width:.03}],motion:[{kind:"rock",seconds:3.4,degrees:9},{kind:"pulse",part:"flame",centre:[.5,.24],seconds:1.3,amount:.1}]};var kw={id:"laptop",label:"Laptop",family:"data",keywords:["laptop","laptops","macbook","chromebook","notebook computer"],outline:[{line:O(.15,.36,.85,.86,.05),width:.045,part:"lid"},{line:[[.27,.72],[.55,.72]],width:.026,part:"lid"},{line:[[.27,.61],[.7,.61]],width:.026,part:"lid"},{line:[[.27,.5],[.46,.5]],width:.026,part:"lid"},{line:[[.15,.33],[.03,.14],[.97,.14],[.85,.33],[.15,.33]],width:.042},{line:[[.41,.15],[.44,.22],[.56,.22],[.59,.15]],width:.024}],motion:{kind:"flap",part:"lid",hinge:.35,seconds:4.4,degrees:55}};var Iw={id:"laugh",label:"Laughing face",family:"good news",keywords:["haha","ha ha","that's funny","that's hilarious","that's a good one","laugh","laughing","joke","jokes"],outline:[{arc:[.5,.5,.45,0,360],width:.045},{line:[[.22,.7],[.4,.62],[.22,.54]],width:.04},{line:[[.78,.7],[.6,.62],[.78,.54]],width:.04},{line:[[.23,.45],[.77,.45]],width:.042},{arc:[.5,.45,.27,180,360],width:.042},{line:[[.27,.37],[.73,.37]],width:.02},{arc:[.5,.18,.12,25,155],width:.022}],motion:[{kind:"bob",seconds:.7,y:.02},{kind:"rock",seconds:2.4,degrees:8}]};var Lw=(i,e,t)=>[{arc:[...i,e,0,360],width:.042,part:t},{fill:T(...i,.03),part:t},...[45,135].map(n=>({line:[I(i,e,n),I(i,e,n+180)],width:.02,part:t}))],[Dw,Nw]=[[.38,.19],[.85,.16]],Uw={id:"lawn-mower",label:"Lawn mower",family:"home",keywords:["lawn mower","lawn mowers","lawnmower","mower","mowing","mow the lawn","mow the grass","cut the grass","robot mower"],weak:["lawn","mow"],outline:[...Lw(Dw,.14,"rear"),...Lw(Nw,.11,"front"),{line:[[.53,.19],[.73,.19]],width:.04},{line:[[.3,.34],[.36,.42],[.86,.42],[.95,.3]],width:.045},{line:O(.5,.42,.78,.6,.03),width:.038},{line:[[.56,.66],[.72,.66]],width:.04},{line:[[.64,.6],[.64,.66]],width:.03},{line:[[.56,.51],[.72,.51]],width:.022},{line:[[.38,.42],[.14,.9],[.03,.93]],width:.042},{line:[[.21,.76],[.29,.6]],width:.06}],motion:[{kind:"hands",pivot:Dw,pivots:{front:Nw},turns:{rear:2.4,front:1.9}},{kind:"bob",seconds:4,x:.02}]};var[Qo,Ow]=[[.2,.2],[.95,.95]],ea=(i,e)=>[Qo[0]+(Ow[0]-Qo[0])*i-e*Math.SQRT1_2,Qo[1]+(Ow[1]-Qo[1])*i+e*Math.SQRT1_2],Bw=i=>.31*Math.sin(Math.PI*i**.75),Fw=i=>({line:Array.from({length:21},(e,t)=>ea(t/20,i*Bw(t/20))),width:.045}),G4=[.2,.4,.6].flatMap(i=>[1,-1].map(e=>({line:[ea(i,0),ea(i+.14,e*Bw(i+.14)*.72)],width:.024}))),zw={id:"leaf",label:"Leaf",family:"home",keywords:["leaf","leaves are","fallen leaves","rake the leaves","autumn","eco mode","foliage"],except:["leaf through","new leaf"],outline:[Fw(1),Fw(-1),{line:[[.05,.05],ea(.86,0)],width:.034},...G4],motion:[{kind:"rock",seconds:3.4,degrees:10},{kind:"bob",seconds:5,x:.03}]};var Ln=[.71,.28],ta=28*Math.PI/180,V4=Array.from({length:91},(i,e)=>{let t=(e*4-60)*Math.PI/180,r=(.34+.085*Math.abs(Math.cos(t))**40)*Math.cos(t),s=.26*Math.sin(t);return[.44+r*Math.cos(ta)-s*Math.sin(ta),.62+r*Math.sin(ta)+s*Math.cos(ta)]}).filter(([i,e])=>Math.hypot(i-Ln[0],e-Ln[1])>.29),X4=Array.from({length:8},(i,e)=>({line:[I(Ln,.03,e*45+22),I(Ln,.18,e*45+22)],width:.024})),Gw={id:"lemon",label:"Lemon",family:"home",keywords:["lemon","lemons","lemonade","lime","limes","citrus"],outline:[{line:V4,width:.045},{arc:[...Ln,.25,0,360],width:.042,part:"slice"},{arc:[...Ln,.185,0,360],width:.022,part:"slice"},...X4.map(i=>({...i,part:"slice"}))],motion:{kind:"hands",pivot:Ln,turns:{slice:9}}};var Mc=.075,Vw=(i,e,t,n)=>Array.from({length:13},(r,s)=>I(i,e,t+(n-t)*s/12)),Xw=i=>[[.05,.8+i],...Vw([.73,.65],.15+i,90,-90),...Vw([.27,.35],.15-i,90,270),[.95,.2+i]],Hw=[[.18,.8],[.42,.8],[.66,.8],[.7,.5],[.5,.5],[.3,.5],[.34,.2],[.58,.2],[.82,.2]],Yw={id:"light-strip",label:"Light strip",family:"home",keywords:["light strip","light strips","led strip","led strips","strip light","strip lights","led lights","string lights","under cabinet lights"],outline:[{line:[...Xw(Mc),...Xw(-Mc).reverse(),[.05,.8+Mc]],width:.032},...Hw.map(([i,e],t)=>({line:O(i-.028,e-.028,i+.028,e+.028,.01),width:.03,weight:1.4,part:`led${t+1}`}))],motion:{kind:"signal",parts:Hw.map((i,e)=>`led${e+1}`),seconds:3.2,low:.2}};var ln=i=>.155-(i-.1)*.12,Ww=(i,e)=>({fill:[[.5-ln(i),i],[.5+ln(i),i],[.5+ln(e),e],[.5-ln(e),e]],weight:.8}),qw={id:"lighthouse",label:"Lighthouse",family:"travel",keywords:["lighthouse","lighthouses","coast","coastline","shoreline"],except:["coast is clear"],outline:[{line:[[.5-ln(.1),.1],[.5-ln(.64),.64]],width:.04},{line:[[.5+ln(.1),.1],[.5+ln(.64),.64]],width:.04},Ww(.18,.31),Ww(.43,.55),{line:[[.36,.65],[.64,.65]],width:.042},{line:[[.42,.65],[.42,.81],[.58,.81],[.58,.65]],width:.03},{line:[[.37,.81],[.5,.96],[.63,.81],[.37,.81]],width:.036},{fill:T(.5,.73,.04),weight:2},{line:[[.34,.75],[.03,.87]],width:.034,weight:1.2,part:"left"},{line:[[.34,.71],[.03,.59]],width:.034,weight:1.2,part:"left"},{line:[[.66,.75],[.97,.87]],width:.034,weight:1.2,part:"right"},{line:[[.66,.71],[.97,.59]],width:.034,weight:1.2,part:"right"},{line:[[.1,.04],[.2,.1],[.8,.1],[.9,.04]],width:.042}],motion:{kind:"signal",parts:["left","right"],seconds:3,low:.08}};var ci=i=>new Set(i.split(" ")),Ac=(i,e)=>i.some(t=>e.has(t)),Y4=ci("one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred"),Jw=i=>/^\d/.test(i)||Y4.has(i),$w=ci("phone phones pc computer computers laptop laptops machine machines server servers router routers gateway gateways bridge hub hubs switch switches printer printers sensor sensors doorbell camera cameras thermostat thermostats speaker speakers tablet tablets plug plugs light lights lock locks tv device devices site sites website websites page pages vpn api app apps service services integration integrations internet wifi fi network connection link power electricity grid dashboard system systems database"),Kw=ci("battery cpu memory disk temperature humidity traffic sales orders ratings rating bill bills price prices cost costs usage rate rates count score scores level levels load speed numbers errors"),W4=ci("percent percentage degrees dollars cents"),q4=ci("time times second seconds minute minutes hour hours day days week weeks month months"),$4=ci("about around nearly almost roughly over another some"),Z4=ci("until when because after while since but as so then before if"),jw=ci("is are was were be been being has have had went gone going goes keeps kept started will would may might could now just still also again currently suddenly briefly completely totally apparently all both which that"),Tc=ci("the a an your my our his her its their this that these those both all another every each no"),Zw=ci("of on in at from for to with by about between across under over near behind inside outside via"),J4=ci("one two three four five some all both part parts most many several few each any half");function Qw(i,e){let t=i.length;for(;t>0&&(jw.has(i[t-1])||t>1&&Jw(i[t-1]));)t--;if(t===0)return null;let n=i[t-1],r=t-1;for(;r>=0&&!Tc.has(i[r])&&!Zw.has(i[r]);)r--;for(;r>=0&&Tc.has(i[r]);)r--;if(r<0||!Zw.has(i[r]))return n;let s=i.slice(0,r);return s.length?i[r]==="of"&&J4.has(s.at(-1))?n:Qw(s,e):e?null:n}function K4(i,e){let[t,n]=i;if(t==="to"||t==="from"||(t==="in"||t==="on")&&Kw.has(n??"")||/^(a few|a couple of|a couple|several|some) (points|places|spots|positions)\b/.test(i.join(" "))||Ac(i.slice(0,4),W4))return!0;let r=i.findIndex(o=>!$4.has(o));if(r<0||!Jw(i[r]))return!1;let s=i[r+1];return s===void 0?e:!q4.has(s)}function e1({phrase:i,before:e,after:t,over:n}){if(/^(outages?|power cuts?)$/.test(i))return!0;let r=e.reduce((c,h,p)=>Z4.has(h)?p+1:c,0),s=/ down$/.test(i)&&$w.has(i.split(" ")[0])?[i.split(" ")[0]]:[],o=[...e.slice(r),...s];for(;/^crash/.test(i)&&Tc.has(o.at(-1)??"");)o.pop();let a=o.lastIndexOf("and");if(a>0&&Ac(o.slice(0,a),Kw)&&!Ac(o.slice(0,a),jw))return!1;let l=Qw(o,r===0&&e.length>=8);return l!==null&&$w.has(l)&&!K4(t,n)}var Ec=3.4,j4=[[.64,.99],[.22,.45],[.47,.45],[.34,.07],[.8,.6],[.54,.6],[.64,.99]],ia=(i,e)=>[[0,i],[.7+e,i],[.86+e,1],[1.25+e,i+(1-i)*.25],[1.4+e,i+(1-i)*.25],[1.56+e,1],[2.6+e,i]],t1={id:"lightning",label:"Lightning",family:"warning",keywords:["outage","outages","crashed","crash","power cut","power cuts","is down","are down","was down","were down","been down","still down","went down","goes down","gone down","going down","server down","site down","website down","offline","unreachable","not responding","isn't responding","aren't responding"],except:["crash course"],about:i=>e1(i)?null:!1,urgent:!0,outline:[{line:j4,width:.03,part:"edge"},{fill:[[.64,.99],[.22,.45],[.47,.45],[.54,.6]],part:"top"},{fill:[[.54,.6],[.47,.45],[.34,.07],[.8,.6]],part:"bottom"},...[[[.27,.07],[.12,.12]],[[.29,.04],[.16,.01]],[[.41,.07],[.56,.12]],[[.39,.04],[.52,.01]]].map(i=>({line:i,width:.02,weight:1.6,part:"sparks"}))],motion:{kind:"acts",seconds:Ec,acts:{edge:{glow:ia(.5,0)},top:{glow:ia(.12,0)},bottom:{glow:ia(.12,.09)},sparks:{glow:ia(0,.18),wide:[[.8,.3],[1.3,1],[1.5,.6],[2,1.1],[Ec,.3]],high:[[.8,.3],[1.3,1],[1.5,.6],[2,1.1],[Ec,.3]],pivot:[.34,.04]}}},scene:{seconds:3},tint:[255,170,60]};var Pc=.17,na=([i,e])=>[.5+(i-e)*Math.SQRT1_2,.5+(i+e)*Math.SQRT1_2],i1=[[.1,-Pc],...Array.from({length:13},(i,e)=>I([.36,0],Pc,-90+e*15)),[.1,Pc]],n1={id:"link",label:"Chain link",family:"data",keywords:["the link","a link","this link","links","url","web address","linked"],weak:["link"],outline:[{line:i1.map(na),width:.075,part:"upper"},{line:i1.map(([i,e])=>na([-i,e])),width:.075,part:"lower"},{line:[na([-.21,0]),na([.21,0])],width:.075}],motion:[{kind:"shift",part:"upper",seconds:2.8,x:.03,y:.03},{kind:"shift",part:"lower",seconds:2.8,x:-.03,y:-.03}]};var r1={id:"lock",label:"Padlock",family:"home",keywords:["lock","locked","unlock","password","sign-in","security"],weak:["secure"],except:["lock in","lock it in","lock that in","locked in","security of"],outline:[{line:O(.18,.04,.82,.54,.06),width:.045},{arc:[.5,.34,.055,0,360],width:.035,weight:1.4},{line:[[.5,.29],[.5,.17]],width:.04,weight:1.4},{line:[[.31,.54],[.31,.68]],width:.05,part:"shackle"},{arc:[.5,.68,.19,180,0],width:.05,part:"shackle"},{line:[[.69,.68],[.69,.54]],width:.05,part:"shackle"}],motion:{kind:"shift",part:"shackle",seconds:3.4,y:.1}};var Q4=[.64,.66],eM=Array.from({length:11},(i,e)=>I(Q4,e%2?.115:.27,45+e*36)),ra=(i,e,t,n)=>({line:Array.from({length:9},(r,s)=>I([i,e],s%2?t*.3:t,90+s*45)),width:.024,weight:1.4,part:n}),s1={id:"magic-wand",label:"Magic wand",family:"good news",keywords:["magic wand","magic","magic trick","magic tricks","magical","magician","wizard","abracadabra","make a wish"],outline:[{line:eM,width:.044,weight:1.3},{line:[[.51,.59],[.04,.11],[.11,.04],[.58,.52]],width:.034},ra(.22,.7,.11,"glint1"),ra(.84,.23,.11,"glint2"),ra(.36,.91,.065,"glint3"),ra(.6,.18,.065,"glint3")],motion:[{kind:"signal",parts:["glint1","glint2","glint3"],seconds:1.8,low:.15},{kind:"rock",seconds:2.4,degrees:10}]};var o1={id:"magnet",label:"Magnet",family:"tools",keywords:["magnet","magnets","magnetic","magnetism","magnetic field"],weak:["attract","attracts"],outline:[{arc:[.5,.41,.38,180,360],width:.045},{arc:[.5,.41,.17,180,360],width:.04},{line:[[.12,.41],[.12,.76],[.33,.76],[.33,.41]],width:.045},{line:[[.88,.41],[.88,.76],[.67,.76],[.67,.41]],width:.045},{line:[[.12,.59],[.33,.59]],width:.03},{line:[[.67,.59],[.88,.59]],width:.03},{fill:[[.14,.61],[.14,.74],[.31,.74],[.31,.61]],weight:.6},{fill:[[.69,.61],[.69,.74],[.86,.74],[.86,.61]],weight:.6},...[.225,.775].flatMap(i=>[{line:[[i,.85],[i,.98]],width:.03,part:"pull"},{line:[[i-.09,.85],[i-.15,.95]],width:.03,part:"pull"},{line:[[i+.09,.85],[i+.15,.95]],width:.03,part:"pull"}])],motion:{kind:"signal",parts:["pull"],seconds:1.6,low:.2}};var a1={id:"magnifier",label:"Magnifying glass",family:"data",keywords:["search","searching","look up"],weak:["find"],outline:[{arc:[.4,.6,.3,0,360],width:.055},{line:[[.63,.37],[.93,.07]],width:.1,weight:1.5},{arc:[.4,.6,.19,100,165],width:.035}],motion:[{kind:"bob",seconds:5,x:.06},{kind:"bob",seconds:2.5,y:.03}]};var l1={id:"mailbox",label:"Mailbox",family:"mail",keywords:["mailbox","mailboxes","letterbox","mail carrier","mailman","mail has arrived","mail was delivered"],except:["voice mailbox","mailbox is full"],outline:[{line:[[.05,.38],[.05,.64]],width:.045},{arc:[.2,.64,.15,0,180],width:.045},{line:[[.35,.64],[.35,.38]],width:.045},{line:[[.16,.6],[.24,.6]],width:.04},{line:[[.2,.79],[.8,.79]],width:.045},{arc:[.8,.64,.15,0,90],width:.045},{line:[[.95,.64],[.95,.38],[.05,.38]],width:.045},{line:[[.43,.38],[.43,.04]],width:.045},{line:[[.57,.38],[.57,.04]],width:.045},{line:[[.66,.58],[.66,.96],[.84,.96],[.84,.86],[.66,.86]],width:.04,part:"flag"}],motion:{kind:"flap",part:"flag",hinge:.58,seconds:3.6,degrees:60}};var tM=[[[.13,.36],[.18,.44]],[[.23,.5],[.3,.52]],[[.37,.5],[.43,.45]],[[.49,.41],[.56,.4]],[[.62,.43],[.67,.49]]],c1=tM.map((i,e)=>({line:i,width:.036,weight:1.5,part:`dash${e+1}`})),h1={id:"map",label:"Folded map",family:"travel",keywords:["maps","road map","directions","route","routes","navigation","navigate","detour"],except:["in both directions","follow the directions","package directions"],outline:[{line:[[.03,.75],[.34,.87],[.66,.75],[.97,.87],[.97,.25],[.66,.13],[.34,.25],[.03,.13],[.03,.75]],width:.042},{line:[[.34,.87],[.34,.25]],width:.024},{line:[[.66,.75],[.66,.13]],width:.024},...c1,{line:[[.75,.52],[.87,.68]],width:.042,weight:1.5,part:"cross"},{line:[[.75,.68],[.87,.52]],width:.042,weight:1.5,part:"cross"}],motion:{kind:"signal",parts:[...c1.map(({part:i})=>i),"cross"],seconds:3.6,low:.2}};var d1=[.5,.31],iM=Array.from({length:11},(i,e)=>I(d1,e%2?.068:.155,90+e*36)),u1={id:"medal",label:"Medal",family:"good news",keywords:["medal","medals","gold medal","silver medal","bronze medal","olympics","olympic"],outline:[{arc:[...d1,.28,0,360],width:.048,weight:1.2},{line:iM,width:.03},...W([[.36,.6],[.14,.97],[.34,.97],[.5,.7]],{width:.04}),...W([[.45,.6],[.24,.96]],{width:.02})],motion:{kind:"rock",seconds:3,degrees:9}};var nM=[.13,.22,.31].map((i,e)=>({arc:[.66,.55,i,-42,42],width:.04,weight:1.4,part:`arc${e+1}`})),p1={id:"megaphone",label:"Megaphone",family:"media",keywords:["announcement","announcements"],weak:["announce","announced"],outline:[{line:O(.03,.42,.22,.68,.04),width:.04},{line:[[.22,.66],[.62,.88],[.62,.22],[.22,.44]],width:.045},{line:[[.66,.92],[.66,.18]],width:.045},{line:[[.12,.42],[.18,.12],[.32,.12],[.28,.39]],width:.04},...nM],motion:{kind:"signal",parts:["arc1","arc2","arc3"],seconds:2.4,low:.12}};var f1=Array.from({length:26},(i,e)=>e<13?I([.5,.8],.17,e*15):I([.5,.55],.17,e*15-15)),m1={id:"microphone",label:"Microphone",family:"media",keywords:["microphone","microphones","mic","karaoke","podcast","podcasts","voice recording","sing along"],outline:[{line:[...f1,f1[0]],width:.045,weight:1.2,part:"head"},...[.79,.69,.59].map(i=>({line:[[.42,i],[.58,i]],width:.026,part:"head"})),{line:[[.2,.64],[.2,.53]],width:.045},{arc:[.5,.53,.3,180,360],width:.045},{line:[[.8,.53],[.8,.64]],width:.045},{line:[[.5,.23],[.5,.05]],width:.045},{line:[[.31,.05],[.69,.05]],width:.045}],motion:{kind:"pulse",part:"head",centre:[.5,.675],seconds:1.4,amount:.05}};var g1={id:"microscope",label:"Microscope",family:"data",keywords:["microscope","microscopes","bacteria","germs","virus","viruses","biology","lab results","lab test"],outline:[{line:[[.16,.05],[.86,.05]],width:.05},{arc:[.46,.4,.32,82,-68],width:.05},{line:[[.58,.1],[.58,.05]],width:.05},{line:[[.18,.24],[.54,.24]],width:.042},{line:O(.27,.46,.47,.84,.03),width:.042,part:"tube"},{line:[[.31,.93],[.43,.93]],width:.05,part:"tube"},{line:[[.37,.84],[.37,.93]],width:.05,part:"tube"},{line:[[.32,.46],[.34,.35],[.4,.35],[.42,.46]],width:.034,part:"tube"}],motion:{kind:"shift",part:"tube",seconds:3.4,y:-.05}};var rM=[.29,.43].map((i,e)=>({line:[0,1,2,3,4,5,6].map(t=>[i+.018*Math.sin(t*Math.PI/3),.49+t*.025]),width:.022,part:`steam${e+1}`})),w1={id:"microwave",label:"Microwave",family:"home",keywords:["microwave","microwaves","microwave oven","microwaved"],outline:[{line:O(.03,.2,.97,.82,.06),width:.045},{line:[[.17,.2],[.17,.14]],width:.05},{line:[[.83,.2],[.83,.14]],width:.05},{line:O(.11,.28,.61,.74,.05),width:.032},{line:[[.2,.36],[.52,.36]],width:.028},{arc:[.36,.46,.11,180,360],ry:.09,width:.03},{line:[[.23,.46],[.49,.46]],width:.028},...rM,{line:[[.69,.2],[.69,.82]],width:.028},{line:O(.75,.64,.91,.74,.015),width:.022},...[.54,.43,.32].flatMap(i=>[.78,.88].map(e=>({fill:T(e,i,.028),weight:1.4})))],motion:{kind:"fall",parts:["steam1","steam2"],seconds:2.4,distance:-.05}};var y1=[[.06,.38],[.94,.38],[.94,.62],[.06,.62],[.06,.38]],_1={id:"minus",label:"Minus sign",family:"data",keywords:["minus","minus sign","subtract","subtracted","deducted","taken off"],except:["plus or minus"],outline:[{line:y1,width:.05},{fill:y1,weight:.12}],motion:{kind:"pulse",seconds:2.2,amount:.07}};var b1={id:"mirror",label:"Mirror",family:"home",keywords:["mirror","mirrors","smart mirror","your reflection"],except:["mirror your","mirror the","mirror my","wing mirror","rear view mirror"],outline:[{arc:[.5,.57,.27,0,360],ry:.38,width:.05},{arc:[.5,.57,.2,0,360],ry:.31,width:.022},...W([[.23,.57],[.14,.57],[.14,.12]],{width:.045}),{line:[[.14,.12],[.86,.12]],width:.045},...W([[.05,.04],[.14,.12],[.23,.04]],{width:.045}),{line:[[.39,.56],[.55,.76]],width:.032,part:"glint"},{line:[[.44,.45],[.61,.66]],width:.032,part:"glint"}],motion:{kind:"bob",part:"glint",seconds:3.2,x:.045}};var x1=(i,e,t)=>Array.from({length:9},(n,r)=>I([i,e],r%2?t*.35:t,r*45)),v1={id:"moon",label:"Moon",family:"time",keywords:["bedtime","goodnight","good night","the moon"],weak:["night","tonight","sleep"],except:["over the moon"],outline:[{arc:[.44,.48,.42,78.8,331.2],width:.05},{arc:[.639,.573,.34,110.2,299.8],width:.045},{line:x1(.74,.74,.13),width:.025,weight:1.2},{line:x1(.9,.48,.08),width:.02,weight:1.2}],motion:{kind:"sway",seconds:7,degrees:24}};var sM=[.17,.83],oM=[.17,.28,.39].map((i,e)=>({arc:[...sM,i,-78,-8],width:.036,weight:1.3,part:`arc${e+1}`})),S1={id:"motion-sensor",label:"Motion sensor",family:"home",keywords:["motion sensor","motion sensors","motion detected","presence sensor","presence sensors","occupancy sensor","occupancy sensors"],weak:["presence","occupancy"],outline:[{line:O(.03,.72,.25,.97,.05),width:.035},{fill:T(.17,.83,.045),weight:2},...oM,{fill:T(.77,.58,.075),weight:1.6},{line:[[.75,.47],[.72,.27]],width:.075,weight:1.4},{line:[[.72,.27],[.8,.16],[.79,.03],[.85,.03]],width:.05},{line:[[.72,.27],[.67,.14],[.56,.05]],width:.05},{line:[[.75,.45],[.85,.35],[.95,.39]],width:.04},{line:[[.75,.45],[.63,.38],[.6,.28]],width:.04}],motion:{kind:"signal",parts:["arc1","arc2","arc3"],seconds:2.4,low:.12}};var Rc=[[.2,.32],[.8,.32]].map((i,e)=>{let t=`wheel${e+1}`,n=[{arc:[...i,.18,0,360],width:.045,weight:1.2},...[0,45,90,135].map(r=>({line:[I(i,.14,r),I(i,.14,r+180)],width:.012,part:t}))];return{centre:i,part:t,pieces:n}}),M1={id:"motorcycle",label:"Motorcycle",family:"travel",keywords:["motorcycle","motorcycles","motorbike","motorbikes","dirt bike"],outline:[...Rc.flatMap(({pieces:i})=>i),{line:[[.8,.32],[.65,.74],[.54,.79]],width:.036},{fill:T(.73,.68,.045),weight:1.4},{line:[[.4,.57],[.44,.66],[.56,.68],[.65,.6],[.6,.54],[.4,.57]],width:.034},{line:[[.4,.57],[.26,.57],[.1,.66]],width:.055,weight:1.3},{line:[[.2,.32],[.42,.32],[.34,.55]],width:.03},{line:[[.62,.55],[.57,.28],[.42,.28]],width:.03},{arc:[.49,.4,.075,0,360],width:.03},{line:[[.5,.22],[.24,.2],[.05,.24]],width:.032}],motion:[{kind:"hands",pivot:[.5,.32],turns:Object.fromEntries(Rc.map(({part:i})=>[i,2])),pivots:Object.fromEntries(Rc.map(({part:i,centre:e})=>[i,e]))},{kind:"rock",seconds:3,degrees:4}]};var A1={id:"mountain",label:"Mountain",family:"travel",keywords:["mountain","mountains","ski trip","elevation","the summit"],weak:["peak","trail"],outline:[{line:[[.02,.12],[.4,.9],[.78,.12]],width:.048},{line:[[.605,.48],[.71,.66],[.98,.12]],width:.042},{line:[[.02,.12],[.98,.12]],width:.042},{line:[[.273,.64],[.335,.57],[.4,.65],[.465,.57],[.527,.64]],width:.032},{line:[[.65,.54],[.71,.49],[.77,.54]],width:.028}],motion:{kind:"sway",seconds:7,degrees:26}};var ds=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},T1={id:"mouse",label:"Mouse",family:"home",keywords:["mice","mouse trap","mouse traps","mousetrap","field mouse","rodent","rodents"],weak:["mouse"],outline:[{line:ds([[.97,.28],[.86,.42],[.74,.52]]),width:.042},{line:ds([[.52,.58],[.36,.57],[.23,.45],[.2,.28],[.27,.17]]),width:.042},{line:ds([[.27,.17],[.6,.16],[.86,.18],[.97,.28]]),width:.042},{arc:[.62,.62,.135,0,360],width:.042},{arc:[.62,.62,.07,0,360],width:.02},{fill:T(.8,.37,.028),weight:2.4},{fill:T(.96,.28,.026),weight:2.4},{line:[[.85,.27],[.72,.31]],width:.016},{line:[[.85,.24],[.72,.22]],width:.016},{line:ds([[.44,.17],[.38,.28],[.44,.38],[.54,.36]]),width:.026},{line:ds([[.21,.24],[.09,.24],[.03,.38],[.12,.52],[.1,.68],[.03,.76]]),width:.032}],motion:[{kind:"bob",seconds:1.8,x:.025},{kind:"rock",seconds:1.8,degrees:3}]};var E1={id:"mushroom",label:"Mushroom",family:"home",keywords:["mushroom","mushrooms","toadstool","fungus","portobello","shiitake"],outline:[{arc:[.5,.5,.46,0,180],ry:.45,width:.048},{arc:[.5,.5,.46,180,360],ry:.09,width:.044},{arc:[.48,.76,.085,0,360],width:.032},{arc:[.24,.6,.06,0,360],width:.03},{arc:[.73,.61,.07,0,360],width:.03},...W([[.39,.4],[.39,.25],[.34,.13],[.36,.06],[.42,.04],[.5,.04]],{width:.044})],motion:{kind:"rock",seconds:3.2,degrees:7}};var P1=(i,e)=>Array.from({length:16},(t,n)=>{let[r,s]=[.13*Math.cos(n*Math.PI/8),.09*Math.sin(n*Math.PI/8)];return[i+r*.94-s*.34,e+r*.34+s*.94]}),R1={id:"note",label:"Music note",family:"media",keywords:["music","song","playlist"],weak:["play","listen"],outline:[{fill:P1(.2,.16),weight:.9},{fill:P1(.74,.26),weight:.9},{line:[[.32,.2],[.32,.8]],width:.04},{line:[[.86,.3],[.86,.9]],width:.04},{line:[[.32,.79],[.86,.89]],width:.1,weight:1.8}],motion:{kind:"rock",seconds:3.4,degrees:11}};var aM=[.62,.54,.17,.09].map(i=>({line:[[.37,i-.025],[.63,i+.025]],width:.026})),C1={id:"nut-and-bolt",label:"Nut and bolt",family:"tools",keywords:["nut and bolt","nuts and bolts","lug nut","lug nuts","hardware store","tighten the bolts","loose bolt"],weak:["bolt","bolts"],outline:[{line:[[.2,.76],[.2,.92],[.27,.97],[.73,.97],[.8,.92],[.8,.76],[.2,.76]],width:.045},{line:[[.38,.76],[.38,.95]],width:.028},{line:[[.62,.76],[.62,.95]],width:.028},{line:[[.37,.76],[.37,.46]],width:.04},{line:[[.63,.76],[.63,.46]],width:.04},{line:[[.37,.24],[.37,.06],[.41,.02],[.59,.02],[.63,.06],[.63,.24]],width:.04},...aM,{line:[[.17,.27],[.17,.43],[.22,.46],[.78,.46],[.83,.43],[.83,.27],[.78,.24],[.22,.24],[.17,.27]],width:.045,part:"nut"},{line:[[.37,.24],[.37,.46]],width:.028,part:"nut"},{line:[[.63,.24],[.63,.46]],width:.028,part:"nut"}],motion:{kind:"shift",part:"nut",seconds:3.2,y:.08}};var k1=i=>({line:[[.71,i],[.57,i]],width:.035,weight:1.4,part:"plug"}),I1=(i,e)=>({line:i,width:e,part:"plug"}),L1={id:"outlet",label:"Outlet",family:"home",keywords:["outlet","outlets","smart plug","smart plugs","plug is on","plug is off","plug is now on","plug is now off","plugs are on","plugs are off","plugs are now on","plugs are now off"],weak:["plug"],except:["news outlet","news outlets","media outlet","media outlets"],outline:[{line:O(.02,.1,.5,.9,.06),width:.045},{line:[[.17,.5],[.17,.7]],width:.055,weight:1.6},{line:[[.35,.5],[.35,.7]],width:.055,weight:1.6},{fill:T(.26,.33,.055),weight:2},I1([[.71,.36],[.71,.64],[.8,.64],[.88,.55],[.88,.45],[.8,.36],[.71,.36]],.04),k1(.57),k1(.43),I1([[.88,.5],[.94,.48],[.97,.4],[.97,.24],[.94,.12]],.035)],motion:{kind:"acts",seconds:3.6,acts:{plug:{x:[[.3,0],[1.2,-.17],[2.5,-.17],[3.4,0]]}}}};var lM=[.34,.5,.66].map((i,e)=>({line:[0,1,2,3,4,5,6,7,8].map(t=>[i+.025*Math.sin(t*Math.PI/4),.24+t*.026]),width:.028,part:`heat${e+1}`})),D1={id:"oven",label:"Oven",family:"home",keywords:["oven","ovens","preheat","preheated","preheating","bake","baking","roasting"],except:["baking soda","baking powder","oven mitt","oven mitts"],outline:[{line:O(.06,.05,.94,.95,.05),width:.045},{line:[[.06,.76],[.94,.76]],width:.035},...[.17,.29,.71,.83].map(i=>({fill:T(i,.855,.036),weight:1.4})),{line:O(.39,.81,.61,.9,.015),width:.022},{line:[[.18,.66],[.82,.66]],width:.055},{line:O(.18,.15,.82,.54,.05),width:.035},...lM],motion:{kind:"fall",parts:["heat1","heat3","heat2"],seconds:2.8,distance:-.05}};var Cc=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},N1={id:"owl",label:"Owl",family:"home",keywords:["owl","owls"],outline:[{line:Cc([[.18,.95],[.32,.86],[.5,.83],[.68,.86],[.82,.95]]),width:.042},{line:Cc([[.18,.95],[.16,.7],[.16,.44],[.28,.2],[.5,.12],[.72,.2],[.84,.44],[.84,.7],[.82,.95]]),width:.042},{arc:[.35,.66,.14,0,360],width:.034},{arc:[.65,.66,.14,0,360],width:.034},{fill:T(.35,.66,.052),weight:1.8},{fill:T(.65,.66,.052),weight:1.8},{fill:[[.45,.57],[.55,.57],[.5,.45]],weight:1.8},...W(Cc([[.17,.48],[.29,.42],[.32,.3],[.29,.2]]),{width:.028}),...[[.42,.37],[.58,.37],[.5,.29],[.42,.21],[.58,.21]].map(([i,e])=>({line:[[i-.035,e+.025],[i,e],[i+.035,e+.025]],width:.02})),{line:[[.05,.08],[.95,.08]],width:.04}],motion:{kind:"sway",seconds:5,degrees:26}};var U1={id:"package",label:"Package",family:"money",keywords:["package","delivery","delivered","shipped","your order"],weak:["order","box","arrive"],except:["in order","in that order","out of order","in what order","package deal"],outline:[{line:[[.5,.97],[.92,.75],[.92,.26],[.5,.03],[.08,.26],[.08,.75],[.5,.97]],width:.04},{line:[[.08,.75],[.5,.52],[.92,.75]],width:.035},{line:[[.5,.52],[.5,.03]],width:.035},{line:[[.255,.842],[.675,.616],[.675,.45]],width:.018},{line:[[.345,.889],[.765,.665],[.765,.5]],width:.018},{line:[[.675,.45],[.765,.5]],width:.018}],motion:{kind:"sway",seconds:7,degrees:26}};var O1={id:"paint-roller",label:"Paint roller",family:"tools",keywords:["paint roller","paint the walls","paint the room","repaint","repainting","fresh coat","coat of paint","renovation","renovations"],outline:[{line:O(.05,.7,.79,.96,.05),width:.045},{line:[[.16,.83],[.44,.83]],width:.022},{line:[[.79,.83],[.95,.83],[.95,.54],[.45,.54],[.45,.4]],width:.04},{line:O(.37,.03,.53,.4,.05),width:.045}],motion:{kind:"bob",seconds:2.6,y:.06}};var[F1,B1]=[Math.cos(-Math.PI/6),Math.sin(-Math.PI/6)],wr=i=>i.map(([e,t])=>[.5+e*F1-t*B1,.525+e*B1+t*F1]),z1={id:"paintbrush",label:"Paintbrush",family:"tools",keywords:["paintbrush","paint brush","paintbrushes","painted"],weak:["paint","brush"],outline:[{line:wr([[-.14,.1],[-.06,.18],[-.045,.28],[-.065,.42],[-.05,.5],[0,.53],[.05,.5],[.065,.42],[.045,.28],[.06,.18],[.14,.1]]),width:.042},{line:wr([[-.2,.1],[.2,.1],[.2,-.08],[-.2,-.08],[-.2,.1]]),width:.04},{line:wr([[-.19,-.08],[-.21,-.45],[-.1,-.475],[0,-.48],[.1,-.475],[.21,-.45],[.19,-.08]]),width:.04},{line:wr([[-.095,-.16],[-.1,-.38]]),width:.022},{line:wr([[0,-.16],[0,-.42]]),width:.022},{line:wr([[.095,-.16],[.1,-.38]]),width:.022}],motion:{kind:"rock",seconds:2.6,degrees:16}};var cM=i=>i.flatMap((e,t)=>{let n=i[t+1];if(!n)return[e];let r=i[t-1]??e,s=i[t+2]??n;return[0,.25,.5,.75].map(o=>{let a=l=>e[l]+.5*o*(n[l]-r[l]+o*(2*r[l]-5*e[l]+4*n[l]-s[l]+o*(3*(e[l]-n[l])+s[l]-r[l])));return[a(0),a(1)]})}),G1=[[.2,.42],[.25,.64],[.45,.77],[.67,.73],[.79,.57]],V1={id:"palette",label:"Paint palette",family:"home",keywords:["painting","paintings","painter","paint colors","artist","artwork","art project","watercolor","color palette"],outline:[{line:cM([[.52,.08],[.33,.1],[.14,.22],[.04,.42],[.08,.66],[.25,.85],[.5,.92],[.75,.86],[.92,.7],[.96,.52],[.88,.39],[.74,.36],[.63,.33],[.6,.24],[.61,.14],[.52,.08]]),width:.045,weight:1.3},{arc:[.41,.26,.07,0,360],width:.032},...G1.map(([i,e],t)=>({fill:T(i,e,.062),weight:1.1,part:`paint${t+1}`}))],motion:{kind:"signal",parts:G1.map((i,e)=>`paint${e+1}`),seconds:3,low:.35}};var X1=[.54,.68],sa=(i,e,t)=>Array.from({length:13},(n,r)=>{let[s,o]=[r/12,1-r/12],a=l=>o*o*i[l]+2*o*s*e[l]+s*s*t[l];return[a(0),a(1)]}),yr=(i,e,t)=>({line:[...sa(X1,i,e),...sa(e,t,X1).slice(1)],width:.036}),H1={id:"palm-tree",label:"Palm tree",family:"travel",keywords:["palm tree","palm trees","tropical","hawaii","vacation","coconut","coconuts"],weak:["palm","island"],except:["kitchen island","island lights","island light"],outline:[yr([.3,.92],[.05,.6],[.3,.74]),yr([.42,1.08],[.18,.9],[.42,.86]),yr([.66,1.1],[.88,.9],[.66,.84]),yr([.8,.92],[.98,.56],[.78,.74]),yr([.38,.68],[.27,.4],[.46,.52]),yr([.74,.68],[.78,.38],[.64,.52]),{line:sa([.51,.62],[.5,.3],[.36,.06]),width:.036},{line:sa([.58,.62],[.6,.3],[.5,.06]),width:.036},{arc:[.45,.04,.38,0,180],ry:.07,width:.036}],motion:{kind:"rock",seconds:4.4,degrees:6}};function us(i){let e=i.length-1,t=i.slice(1).map(([r,s],o)=>(s-i[o][1])/(r-i[o][0])),n=i.map((r,s)=>{let[o,a]=[t[s-1]??0,t[s]??0];return o*a>0?2*o*a/(o+a):0});return r=>{if(r<=i[0][0])return i[0][1];if(r>=i[e][0])return i[e][1];let s=0;for(;r>=i[s+1][0];)s+=1;let[o,a]=i[s],[l,c]=i[s+1],h=l-o,p=(r-o)/h,d=1-p;return a*d*d*(1+2*p)+c*p*p*(1+2*d)+h*p*d*(n[s]*d-n[s+1]*p)}}var q1=[[.7,-.28],[1.5,-.1],[2.2,.17],[2.9,.6],[3.6,1.15]],$1=[[.7,.16],[1.7,-.17],[2.2,-.12],[2.9,.14],[3.6,.6]],Y1=[[.7,.8],[2,.7],[3.6,.3]],W1=Array.from({length:9},(i,e)=>{let t=.95+e*.18,n=s=>[.5+us(q1)(s),.5+us($1)(s)],r={glow:[[t+.25,0],[t+.6,.85],[t+1.6,.6],[5,.15]]};return{part:`dash${e+1}`,line:[n(t),n(t+.09)],act:r}}),hM={x:q1,y:$1,turn:[[.7,0],[1.2,-32],[1.8,-8],[2.5,22],[3.6,18]],wide:Y1,high:Y1,glow:[[3,1],[3.6,0]]},Z1={id:"paper-plane",label:"Paper plane",family:"mail",keywords:["emailed","texted","posted","submitted","email sent","text sent","message sent","message is sent","message was sent","sent a message","sent the message","sent your message","sent the email","sent a text"],weak:["send","sent","sending","reply"],except:["keep you posted","keep me posted"],outline:[{line:[[.95,.56],[.04,.88],[.3,.52],[.95,.56]],width:.035,part:"plane"},{line:[[.95,.56],[.36,.44],[.4,.16],[.53,.35],[.95,.56]],width:.035,part:"plane"},{fill:[[.95,.56],[.04,.88],[.3,.52]],weight:.12,part:"plane"},...W1.map(({line:i,part:e})=>({line:i,width:.02,weight:3,part:e}))],motion:{kind:"acts",seconds:5,once:!0,acts:{plane:hM,...Object.fromEntries(W1.map(({part:i,act:e})=>[i,e]))}},scene:{seconds:4,once:!0}};var kc=(i,e,t,n)=>Array.from({length:13},(r,s)=>I(i,e,t+(n-t)*s/12)),[J1,K1]=[Math.cos(-Math.PI/7),Math.sin(-Math.PI/7)],dM=i=>i.map(([e,t])=>[.5+e*J1-t*K1,.5+e*K1+t*J1]),j1={id:"paperclip",label:"Paperclip",family:"mail",keywords:["paperclip","paper clip","paper clips","attachment","attachments","attached file","attached a file"],weak:["attached","attach"],outline:[{line:dM([[-.21,.16],...kc([0,-.28],.21,180,360),...kc([.045,.32],.165,0,180),...kc([-.005,-.2],.115,180,360),[.11,.2]]),width:.05}],motion:{kind:"rock",seconds:3.6,degrees:7}};var Q1={id:"parking",label:"Parking sign",family:"travel",keywords:["parking","parking lot","parking spot","parking space","parking garage","parked","parking ticket"],outline:[{line:O(.05,.05,.95,.95,.13),width:.05},{line:[[.37,.2],[.37,.8],[.54,.8]],width:.1,weight:1.7},{arc:[.54,.635,.165,90,-90],width:.1,weight:1.7},{line:[[.54,.47],[.37,.47]],width:.1,weight:1.7}],motion:{kind:"sway",seconds:6,degrees:36}};var Ic=[.05,.05],e2=Math.SQRT1_2,zi=(i,e)=>[Ic[0]+(i+e)*e2,Ic[1]+(i-e)*e2],Lc=.56,uM=Array.from({length:33},(i,e)=>zi(Lc+.065*Math.cos(e*Math.PI/16),.215*Math.sin(e*Math.PI/16))),t2={id:"party-popper",label:"Party popper",family:"good news",keywords:["party","parties","party popper","confetti","hooray","woohoo","party time"],except:["third party","third parties","first party","party of","political party"],outline:[{line:[zi(Lc,-.215),Ic,zi(Lc,.215)],width:.045,weight:1.2},{line:uM,width:.036},{line:[zi(.2,-.077),zi(.225,0),zi(.2,.077)],width:.026},{line:[zi(.37,-.142),zi(.41,0),zi(.37,.142)],width:.026},{line:[[.4,.62],[.47,.69],[.4,.77],[.47,.85],[.41,.94]],width:.03,part:"streamers"},{line:[[.62,.4],[.69,.47],[.77,.4],[.85,.47],[.94,.41]],width:.03,part:"streamers"},{line:[[.56,.56],[.66,.6],[.67,.7],[.77,.73],[.79,.83],[.89,.86]],width:.03,part:"streamers"},{fill:T(.6,.86,.034),weight:2,part:"bits1"},{fill:T(.9,.62,.034),weight:2,part:"bits1"},{fill:T(.25,.74,.034),weight:2,part:"bits2"},{fill:T(.75,.24,.034),weight:2,part:"bits2"},{line:[[.71,.93],[.77,.97]],width:.034,weight:1.6,part:"bits2"},{line:[[.22,.89],[.28,.93]],width:.034,weight:1.6,part:"bits1"},{line:[[.91,.2],[.94,.27]],width:.034,weight:1.6,part:"bits1"}],motion:[{kind:"signal",parts:["streamers","bits1","bits2"],seconds:1.8,low:.25},{kind:"rock",seconds:1.8,degrees:5}]};var i2={id:"passport",label:"Passport",family:"travel",keywords:["passport","passports","visa application","travel visa","customs","abroad","overseas"],outline:[{line:O(.16,.03,.84,.97,.07),width:.045},{line:[[.25,.04],[.25,.96]],width:.02},{arc:[.545,.6,.2,0,360],width:.032},{arc:[.545,.6,.085,0,360],ry:.2,width:.02,part:"globe"},{line:[[.345,.6],[.745,.6]],width:.02},{line:[[.375,.7],[.715,.7]],width:.016},{line:[[.375,.5],[.715,.5]],width:.016},{line:[[.36,.25],[.73,.25]],width:.042,weight:1.3},{line:[[.43,.15],[.66,.15]],width:.028}],motion:{kind:"sway",seconds:6,degrees:34}};var pM=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},n2=pM([[.5,.52],[.36,.44],[.24,.28],[.22,.14],[.34,.07],[.5,.12],[.66,.07],[.78,.14],[.76,.28],[.64,.44]],!0),fM=[[.13,.54,.09,.12],[.36,.78,.1,.14],[.64,.78,.1,.14],[.87,.54,.09,.12]],r2={id:"paw",label:"Paw print",family:"home",keywords:["paw","paws","paw print","paw prints","pet","pets","the vet","veterinarian","pet door"],outline:[{line:n2,width:.042},{fill:n2,weight:.2},...fM.flatMap(([i,e,t,n])=>[{arc:[i,e,t,0,360],ry:n,width:.04}])],motion:{kind:"pulse",seconds:2,amount:.07}};var ps=[.5,.5],s2={id:"peace",label:"Peace sign",family:"good news",keywords:["peace","peaceful","peace and quiet","peace sign"],except:["peace of mind"],outline:[{arc:[...ps,.44,0,360],width:.07},{line:[[.5,.94],[.5,.06]],width:.065},{line:[ps,I(ps,.44,225)],width:.065},{line:[ps,I(ps,.44,315)],width:.065}],motion:{kind:"sway",seconds:6,degrees:34}};var o2=Math.SQRT1_2,gt=(i,e)=>[.13+(i+e)*o2,.13+(i-e)*o2],Dt=.105,a2={id:"pencil",label:"Pencil",family:"tools",keywords:["pencil","pencils","pen and paper","handwriting","homework","sketch","write down","wrote down"],except:["pencil in","pencil it in","pencil you in","pencil that in"],outline:[{line:[gt(.23,-Dt),gt(1.05,-Dt),gt(1.05,Dt),gt(.23,Dt)],width:.044,weight:1.2,part:"pencil"},{line:[gt(.23,-Dt),gt(0,0),gt(.23,Dt)],width:.044,part:"pencil"},{line:[gt(.23,-Dt),gt(.27,-Dt/2),gt(.23,0),gt(.27,Dt/2),gt(.23,Dt)],width:.026,part:"pencil"},{fill:[gt(0,0),gt(.085,-.036),gt(.085,.036)],weight:3,part:"pencil"},{line:[gt(.27,-Dt/3),gt(.83,-Dt/3)],width:.02,part:"pencil"},{line:[gt(.27,Dt/3),gt(.83,Dt/3)],width:.02,part:"pencil"},{line:[gt(.83,-Dt),gt(.83,Dt)],width:.028,part:"pencil"},{line:[gt(.91,-Dt),gt(.91,Dt)],width:.028,part:"pencil"},{line:[[.13,.07],[.94,.07]],width:.034}],motion:{kind:"bob",part:"pencil",seconds:1.4,x:.03}};var oa=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},l2={id:"penguin",label:"Penguin",family:"home",keywords:["penguin","penguins"],outline:[{line:oa([[.5,.97],[.35,.9],[.3,.74],[.25,.56],[.22,.32],[.32,.14],[.5,.1],[.68,.14],[.78,.32],[.75,.56],[.7,.74],[.65,.9]],!0),width:.042},{line:oa([[.5,.82],[.42,.86],[.36,.76],[.4,.62],[.32,.42],[.35,.24],[.5,.18],[.65,.24],[.68,.42],[.6,.62],[.64,.76],[.58,.86]],!0),width:.026},{fill:T(.435,.76,.026),weight:2.4},{fill:T(.565,.76,.026),weight:2.4},{fill:[[.44,.7],[.56,.7],[.5,.61]],weight:1.8},...W(oa([[.27,.62],[.14,.48],[.08,.3],[.15,.29],[.22,.38]]),{width:.038}),...W(oa([[.44,.1],[.42,.03],[.24,.03],[.3,.12]]),{width:.036})],motion:{kind:"rock",seconds:1.8,degrees:9}};var c2={id:"percent",label:"Percent sign",family:"data",keywords:["percentage","percentages","percent sign","interest rate","interest rates"],weak:["percent"],outline:[{line:[[.2,.07],[.8,.93]],width:.08},{arc:[.24,.74,.17,0,360],width:.075,part:"top"},{arc:[.76,.26,.17,0,360],width:.075,part:"bottom"}],motion:{kind:"signal",parts:["top","bottom"],seconds:2.6,low:.4}};var h2={id:"person",label:"Person",family:"home",keywords:["person detected","a person","someone is at","a visitor","visitors","houseguest","house guest","contact info"],weak:["person","someone"],outline:[{arc:[.5,.86,.1,0,360],width:.042},{line:[[.36,.71],[.64,.71],[.71,.68],[.74,.61],[.74,.38],[.7,.35],[.66,.38],[.66,.58],[.63,.58],[.63,.06],[.59,.03],[.565,.03],[.535,.06],[.535,.36],[.465,.36],[.465,.06],[.435,.03],[.41,.03],[.37,.06],[.37,.58],[.34,.58],[.34,.38],[.3,.35],[.26,.38],[.26,.61],[.29,.68],[.36,.71]],width:.036}],motion:{kind:"sway",seconds:6,degrees:32}};var d2=([i,e])=>{let[t,n]=[i-.5,e-.4];return[.45-(t+n)*Math.SQRT1_2,.45+(t-n)*Math.SQRT1_2]},u2=(i,e,t)=>Array.from({length:25},(n,r)=>I([.5,.1],i,e+(t-e)*r/24)),p2=[[.99,.42],[1,.27],[.94,.18],[.72,.21],[.67,.29],[.7,.41]],mM=p2.map(([i,e])=>[1-i,e]).reverse(),Dc=[...u2(.56,142,38),...p2,...u2(.42,58,122),...mM],f2={id:"phone",label:"Phone",family:"mail",keywords:["phone call","missed call","missed a call","text message","voicemail"],weak:["call","ring"],except:["call it","call that","call this","call them"],outline:[{line:[...Dc,Dc[0]].map(d2),width:.045,weight:1.2},{fill:Dc.map(d2),weight:.12},{arc:[.5,.5,.2,10,80],width:.035},{arc:[.5,.5,.36,10,80],width:.035}],motion:{kind:"rock",seconds:1.8,degrees:14}};var[fs,w2,m2,aa]=[.03,.97,.18,.82],Uc=(w2-fs)/7,Nc=.46,g2=[1,2,4,5,6].map((i,e)=>({x:fs+i*Uc,part:`black${e+1}`})),y2={id:"piano",label:"Piano",family:"media",keywords:["piano","pianos","pianist","piano lesson","piano lessons","piano music","jazz"],outline:[{line:O(fs,m2,w2,aa,.035),width:.042},...[1,2,3,4,5,6].map(i=>({line:[[fs+i*Uc,m2],[fs+i*Uc,i===3?aa:Nc]],width:.022})),...g2.flatMap(({x:i,part:e})=>{let t=[[i-.038,aa],[i-.038,Nc],[i+.038,Nc],[i+.038,aa]];return[{fill:t,weight:.6,part:e},{line:t,width:.02,part:e}]})],motion:{kind:"signal",parts:g2.map(({part:i})=>i),seconds:2.4,low:.4}};var _r=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},_2={id:"pig",label:"Pig",family:"home",keywords:["pig","pigs","piglet","piglets"],except:["guinea pig","guinea pigs"],outline:[{arc:[.5,.45,.4,0,360],ry:.39,width:.044},...W(_r([[.42,.84],[.28,.93],[.1,.9]]),{width:.042}),...W(_r([[.1,.9],[.09,.74],[.17,.59]]),{width:.042}),...W(_r([[.17,.59],[.32,.69],[.42,.84]]),{width:.036}),{arc:[.5,.4,.17,0,360],ry:.125,width:.04},{fill:_r([[.44,.45],[.465,.4],[.44,.35],[.415,.4]],!0),weight:2.4},{fill:_r([[.56,.45],[.585,.4],[.56,.35],[.535,.4]],!0),weight:2.4},{fill:T(.32,.58,.034),weight:2.4},{fill:T(.68,.58,.034),weight:2.4},{line:_r([[.38,.22],[.5,.175],[.62,.22]]),width:.028}],motion:{kind:"rock",seconds:3,degrees:8}};var b2={id:"piggy-bank",label:"Piggy bank",family:"money",keywords:["piggy bank","savings","savings account","save money","saving money","saved money","allowance"],outline:[{arc:[.48,.42,.33,0,360],ry:.25,width:.045,weight:1.1},{line:[[.78,.52],[.93,.5],[.93,.32],[.78,.31]],width:.042},{line:[[.58,.65],[.72,.77],[.73,.58]],width:.038},{fill:T(.69,.48,.03),weight:2.4},{line:[[.28,.22],[.28,.06],[.39,.06],[.4,.18]],width:.042},{line:[[.57,.18],[.58,.06],[.69,.06],[.69,.23]],width:.042},{arc:[.1,.5,.055,-40,250],width:.03},{line:[[.35,.6],[.51,.6]],width:.035,weight:1.4},{arc:[.43,.86,.09,0,360],width:.036,weight:1.3,part:"coin"},{line:[[.43,.9],[.43,.82]],width:.026,weight:1.3,part:"coin"}],motion:{kind:"fall",parts:["coin"],seconds:2.2,distance:.2}};var Gi=45,ms=.19,x2=I([.5,.5],.29,Gi+180),gM=I([.5,.5],.29,Gi),Oc=(i,e)=>[I([.5,.5],ms,e-90),...Array.from({length:13},(t,n)=>I(i,ms,e-90+n*15)),I([.5,.5],ms,e+90)],v2={id:"pill",label:"Pill",family:"home",keywords:["pill","pills","medication","medications","medicine","prescription","prescriptions","vitamins","pharmacy"],weak:["dose"],outline:[{line:Oc(x2,Gi+180),width:.045},{line:Oc(gM,Gi),width:.045},{line:[I([.5,.5],ms,Gi+90),I([.5,.5],ms,Gi-90)],width:.04},{fill:Oc(x2,Gi+180),weight:.35},{line:[I([.57,.57],.1,Gi+90),I([.72,.72],.1,Gi+90)],width:.028}],motion:{kind:"rock",seconds:3.2,degrees:16}};var S2={id:"pin",label:"Map pin",family:"travel",keywords:["location","map","the address","your address","home address"],weak:["address"],except:["map out","map it out"],outline:[{arc:[.5,.66,.3,-30,210],width:.055,part:"pin"},{line:[[.24,.51],[.5,.08]],width:.055,part:"pin"},{line:[[.76,.51],[.5,.08]],width:.055,part:"pin"},{arc:[.5,.66,.12,0,360],width:.045,part:"pin"},{arc:[.5,.06,.24,0,360],ry:.045,width:.02}],motion:{kind:"shift",part:"pin",seconds:2.4,y:.035}};var M2={id:"pine-tree",label:"Pine tree",family:"home",keywords:["pine tree","pine trees","evergreen","evergreens","forest","the woods"],outline:[...W([[.5,.98],[.3,.71],[.4,.71],[.2,.46],[.34,.46],[.1,.18],[.5,.18]],{width:.046}),...W([[.43,.18],[.43,.03],[.5,.03]],{width:.042})],motion:{kind:"sway",seconds:6,degrees:34}};var A2={id:"pipe",label:"Pipe",family:"home",keywords:["pipes","plumbing","plumber","water pipe","water pipes","drain pipe","frozen pipes","burst pipe"],outline:[{line:O(.03,.54,.12,.94,.02),width:.036},{line:[[.12,.86],[.48,.86]],width:.045},{arc:[.48,.56,.3,90,0],width:.045},{line:[[.12,.62],[.48,.62]],width:.045},{arc:[.48,.56,.06,90,0],width:.045},{line:[[.78,.56],[.78,.36]],width:.045},{line:[[.54,.56],[.54,.36]],width:.045},{line:O(.46,.27,.86,.36,.02),width:.036},{line:[[.36,.62],[.36,.86]],width:.026},{line:[[.54,.5],[.78,.5]],width:.026},{line:[[.66,.21],[.705,.12],[.69,.06],[.66,.045],[.63,.06],[.615,.12],[.66,.21]],width:.03,weight:1.3,part:"drip"}],motion:{kind:"fall",parts:["drip"],seconds:1.8,distance:.1}};var Dn=[.5,.05],wM=[[.39,.6,.08],[.62,.55,.08],[.49,.33,.07]].map(([i,e,t])=>({arc:[i,e,t,0,360],width:.028})),T2={id:"pizza",label:"Pizza",family:"home",keywords:["pizza","pizzas","pizza night","pepperoni"],outline:[{line:[I(Dn,.73,119),Dn,I(Dn,.73,61)],width:.042},{arc:[...Dn,.73,61,119],width:.035},{arc:[...Dn,.875,62,118],width:.045},{arc:[...I(Dn,.802,118.5),.073,118,298],width:.042},{arc:[...I(Dn,.802,61.5),.073,62,-118],width:.042},...wM],motion:{kind:"rock",seconds:3.4,degrees:10}};var la=20*Math.PI/180;function E2(i,e){let t=e*Math.PI/180,[n,r]=[i*Math.cos(t),i*.3*Math.sin(t)];return[.5+n*Math.cos(la)-r*Math.sin(la),.5+n*Math.sin(la)+r*Math.cos(la)]}var yM=(i,e)=>{let t=r=>{let[s,o]=E2(i,r);return Math.hypot(s-.5,o-.5)<.29000000000000004};return{line:Array.from({length:121},(r,s)=>90+s*3).filter(r=>r%360>180||!t(r)).map(r=>E2(i,r)),width:e}},P2={id:"planet",label:"Planet",family:"data",keywords:["planet","planets","saturn","jupiter","solar system","outer space","astronomy","venus"],outline:[{arc:[.5,.5,.27,0,360],width:.046},yM(.49,.042),...[[.16,.82,.07],[.84,.16,.06]].flatMap(([i,e,t])=>[{line:[[i-t,e],[i+t,e]],width:.024},{line:[[i,e-t],[i,e+t]],width:.024}])],motion:{kind:"rock",seconds:5,degrees:10}};var R2={id:"play",label:"Play",family:"media",keywords:["video","videos"],outline:[{arc:[.5,.5,.46,0,360],width:.045},{fill:[[.38,.28],[.38,.72],[.74,.5]],weight:1.4},{line:[[.38,.28],[.38,.72],[.74,.5],[.38,.28]],width:.02}],motion:{kind:"pulse",seconds:1.8,amount:.07}};var _M=(i,e,t)=>[[0,.6],[.16,.34],[.42,.1],[.5,-.1],[.42,-.28],[.24,-.32],[.06,-.2],[.15,-.55],[-.15,-.55],[-.06,-.2],[-.24,-.32],[-.42,-.28],[-.5,-.1],[-.42,.1],[-.16,.34]].map(([n,r])=>[i+n*t,e+r*t]),[L2,D2]=[.64,.43],Fc=_M(L2,D2,.3),C2=[[.415,.65],[.46,.77],[.505,.65]],k2=[[.435,.69],[.485,.69]],I2=i=>i.map(([e,t])=>[2*L2-e,2*D2-t]),N2={id:"playing-cards",label:"Playing cards",family:"home",keywords:["playing cards","card game","card games","deck of cards","poker","poker night","blackjack","solitaire","casino"],outline:[{line:O(.36,.04,.92,.82,.05),width:.042,weight:1.2},{line:[[.62,.86],[.59,.95],[.55,.965],[.11,.855],[.08,.81],[.24,.15],[.28,.11],[.33,.115]],width:.036},{fill:Fc,weight:.8},{line:[...Fc,Fc[0]],width:.02},{line:C2,width:.022,weight:1.3},{line:k2,width:.018},{line:I2(C2),width:.022,weight:1.3},{line:I2(k2),width:.018}],motion:{kind:"sway",seconds:5,degrees:30}};var U2={id:"plug",label:"Plug",family:"tools",keywords:["unplug","unplugged","plugged in","power cord","charger","chargers"],outline:[...W([[.36,.68],[.36,.95]],{width:.06,weight:1.2}),{line:[[.16,.68],[.84,.68]],width:.055},{line:[[.23,.68],[.23,.5]],width:.05},{line:[[.77,.68],[.77,.5]],width:.05},{arc:[.5,.5,.27,180,360],width:.05},{line:[[.5,.23],[.5,.03]],width:.055}],motion:{kind:"shift",seconds:2.6,y:.06}};var O2=[[.38,.06],[.62,.06],[.62,.38],[.94,.38],[.94,.62],[.62,.62],[.62,.94],[.38,.94],[.38,.62],[.06,.62],[.06,.38],[.38,.38],[.38,.06]],F2={id:"plus",label:"Plus sign",family:"data",keywords:["added","plus sign","add another","in addition"],weak:["plus","add","extra"],except:["added up","added bonus"],outline:[{line:O2,width:.05},{fill:O2,weight:.12}],motion:{kind:"pulse",seconds:2.2,amount:.07}};var Bc=[[.24,.2],[.76,.2]].map((i,e)=>{let t=`wheel${e+1}`,n=[{arc:[...i,.11,0,360],width:.04,weight:1.2},...[0,60,120].map(r=>({line:[I(i,.075,r),I(i,.075,r+180)],width:.015,part:t}))];return{centre:i,part:t,pieces:n}}),bM=Array.from({length:11},(i,e)=>I([.5,.33],e%2?.045:.1,90+e*36)),B2={id:"police-car",label:"Police car",family:"travel",keywords:["police","police car","police cars","police officer","cops","speeding ticket","squad car"],outline:[{line:[[.1,.2],[.02,.22],[.02,.42],[.17,.47],[.31,.68],[.67,.68],[.82,.47],[.98,.42],[.98,.22],[.9,.2]],width:.042},{line:[[.38,.2],[.62,.2]],width:.042},{line:[[.26,.48],[.35,.61],[.47,.61],[.47,.48],[.26,.48]],width:.024},{line:[[.53,.48],[.53,.61],[.64,.61],[.73,.48],[.53,.48]],width:.024},{line:bM,width:.022,weight:1.3},{line:O(.35,.72,.49,.81,.02),width:.03,weight:1.3,part:"left"},{line:[[.32,.84],[.24,.89]],width:.028,weight:1.4,part:"left"},{line:[[.4,.88],[.37,.97]],width:.028,weight:1.4,part:"left"},{line:O(.51,.72,.65,.81,.02),width:.03,weight:1.3,part:"right"},{line:[[.68,.84],[.76,.89]],width:.028,weight:1.4,part:"right"},{line:[[.6,.88],[.63,.97]],width:.028,weight:1.4,part:"right"},...Bc.flatMap(({pieces:i})=>i)],motion:[{kind:"hands",pivot:[.5,.2],turns:Object.fromEntries(Bc.map(({part:i})=>[i,1.6])),pivots:Object.fromEntries(Bc.map(({part:i,centre:e})=>[i,e]))},{kind:"signal",parts:["left","right"],seconds:1,low:.12}]};var xM=[.34,.21,.08].map((i,e)=>({line:Array.from({length:41},(t,n)=>[.06+n*.022,i+.032*Math.sin(n*Math.PI/5+e*Math.PI)]),width:.045,part:`wave${e+1}`})),z2={id:"pool",label:"Swimming pool",family:"home",keywords:["swimming pool","swimming pools","the pool","your pool","pool pump","pool heater","pool temperature"],weak:["pool"],except:["the pool table"],outline:[{line:[[.36,.42],[.36,.8]],width:.05},{arc:[.26,.8,.1,0,180],width:.05},{line:[[.16,.8],[.16,.74]],width:.05},{line:[[.72,.42],[.72,.8]],width:.05},{arc:[.62,.8,.1,0,180],width:.05},{line:[[.52,.8],[.52,.74]],width:.05},{line:[[.36,.66],[.72,.66]],width:.042},{line:[[.36,.5],[.72,.5]],width:.042},...xM],motion:[{kind:"bob",part:"wave1",seconds:3.2,x:.04},{kind:"bob",part:"wave2",seconds:3.2,x:-.04},{kind:"bob",part:"wave3",seconds:3.2,x:.04}]};var vM=[[.25,.6,.085,60,250],[.37,.68,.09,40,190],[.52,.72,.09,10,165],[.65,.67,.085,-10,130],[.76,.6,.08,-70,110]].map(i=>({arc:i,width:.036})),SM=[[.3,.87],[.54,.91],[.76,.84]].flatMap(([i,e],t)=>[90,210,330].map(n=>({arc:[i+.028*Math.cos(n*Math.PI/180),e+.028*Math.sin(n*Math.PI/180),.032,n-110,n+110],width:.022,part:`pop${t+1}`}))),G2={id:"popcorn",label:"Popcorn",family:"media",keywords:["popcorn","movie night","movie snacks"],outline:[{line:[[.18,.52],[.27,.04],[.73,.04],[.82,.52],[.18,.52]],width:.045},...W([[.34,.51],[.38,.05]],{width:.03}),{line:[[.5,.51],[.5,.05]],width:.03},...vM,{arc:[.44,.6,.06,20,200],width:.026},{arc:[.6,.58,.055,0,170],width:.026},...SM],motion:{kind:"fall",parts:["pop2","pop1","pop3"],seconds:1.8,distance:-.05}};var V2={id:"power-button",label:"Power button",family:"tools",keywords:["power button","power cycle","reboot","rebooted","rebooting","restart","restarted","restarting","shut down","standby"],outline:[{arc:[.5,.45,.4,122,418],width:.06},{line:[[.5,.95],[.5,.48]],width:.06,weight:1.2}],motion:[{kind:"pulse",seconds:2.6,amount:.05},{kind:"flash",seconds:2.6,low:.35}]};var X2=[.35,.59,.83],H2={id:"power-strip",label:"Power strip",family:"home",keywords:["power strip","power strips","surge protector","surge protectors","extension cord","extension cords"],outline:[{line:O(.03,.08,.97,.5,.07),width:.045},...X2.flatMap((i,e)=>[{line:O(i-.09,.15,i+.09,.43,.04),width:.022},{line:[[i-.035,.3],[i-.035,.37]],width:.034,weight:1.3,part:`socket${e+1}`},{line:[[i+.035,.3],[i+.035,.37]],width:.034,weight:1.3,part:`socket${e+1}`},{fill:T(i,.215,.028),part:`socket${e+1}`}]),{line:O(.1,.19,.185,.39,.02),width:.028},{line:[[.15,.5],[.15,.66]],width:.036},{arc:[.27,.66,.12,180,90],width:.036},{line:[[.27,.78],[.56,.78]],width:.036},{line:[[.56,.74],[.63,.68],[.76,.68],[.76,.88],[.63,.88],[.56,.82],[.56,.74]],width:.036},{line:[[.76,.735],[.88,.735]],width:.032},{line:[[.76,.825],[.88,.825]],width:.032}],motion:{kind:"signal",parts:X2.map((i,e)=>`socket${e+1}`),seconds:2.4,low:.3}};var br=[.36,.7],MM=24;function AM(i,e){let[t,n]=I([0,0],1,MM);return[br[0]+i*t+e*n,br[1]+i*n-e*t]}var zc=(i,e,t=1)=>({line:i.map(([n,r])=>AM(n,r)),width:e,weight:t,part:"tag"}),Y2=(i,e,t)=>Array.from({length:13},(n,r)=>{let[s,o]=I([0,0],1,e+(t-e)*r/12);return[s*.095,i-o*.08]}),W2={id:"price-tag",label:"Price tag",family:"money",keywords:["price drop","discount","on sale","black friday","cyber monday"],weak:["price","prices","sale"],outline:[zc([[-.1,-.12],[.1,-.12],[.24,.04],[.24,.6],[-.24,.6],[-.24,.04],[-.1,-.12]],.045),{arc:[...br,.045,0,360],width:.025,weight:1.3,part:"tag"},zc([...Y2(.26,25,270),...Y2(.42,90,-155)],.045,1.7),zc([[0,.13],[0,.55]],.028,1.2),{line:[br,[.4,.86],[.5,.95],[.6,.96],[.64,.89],[.58,.8],br],width:.018,weight:1.2,part:"tag"}],motion:{kind:"acts",seconds:3.6,acts:{tag:{turn:[[0,0],[.9,11],[2.7,-11],[3.6,0]],pivot:br}}}};var gs=.4,q2={id:"printer",label:"Printer",family:"tools",keywords:["printer","printing"],weak:["print","printed"],except:["fine print","in print"],outline:[{line:O(.04,.26,.96,.68,.06),width:.045},{line:[[.24,.7],[.24,.96],[.76,.96],[.76,.7]],width:.035},{line:[[.17,gs],[.83,gs]],width:.04},{fill:T(.84,.56,.035),weight:2.2},{line:[[.24,gs],[.24,.04],[.76,.04],[.76,gs]],width:.035,part:"sheet"},{line:[[.33,.27],[.67,.27]],width:.028,part:"sheet"},{line:[[.33,.16],[.57,.16]],width:.028,part:"sheet"}],motion:{kind:"acts",seconds:4,acts:{sheet:{high:[[.2,.1],[1.7,1],[2.8,1],[3.8,.1]],pivot:[.5,gs]}}}};var Gc=[[.25,.45],[.43,.45],[.34,.61],[.25,.45]],$2=[[.23,.35],[.34,.29],[.38,.34],[.44,.27],[.56,.27],[.62,.34],[.66,.29],[.77,.35],[.7,.2],[.59,.15],[.54,.2],[.46,.2],[.41,.15],[.31,.2],[.23,.35]],Z2={id:"pumpkin",label:"Pumpkin",family:"home",keywords:["pumpkin","pumpkins","halloween","jack-o'-lantern","trick or treat","trick or treaters","pumpkin spice"],outline:[{arc:[.5,.41,.47,0,360],ry:.36,width:.05},...[[112,248],[-68,68]].map(([i,e])=>({arc:[.5,.41,.36,i,e],ry:.35,width:.026})),{line:[[.44,.78],[.43,.88],[.36,.96],[.48,.97],[.55,.88],[.56,.78]],width:.036},...W(Gc,{width:.025,part:"face"}),{fill:Gc,weight:.8,part:"face"},{fill:Gc.map(([i,e])=>[1-i,e]),weight:.8,part:"face"},{line:$2,width:.022,part:"face"},{fill:$2,weight:.6,part:"face"}],motion:[{kind:"signal",parts:["face"],seconds:1.7,low:.4},{kind:"rock",seconds:3.6,degrees:6}]};var[Nn,Un,ca]=[.06,.75,.405],TM=.105,ha=(i,e,t)=>Array.from({length:15},(n,r)=>I(i,TM,e+(t-e)*r/14)),EM=[[Nn,Un],...ha([ca,Un+.085],235,-55),[Un,Un],...ha([Un+.085,ca],145,-145),[Un,Nn],...ha([ca,Nn+.085],-55,235),[Nn,Nn],...ha([Nn+.085,ca],-145,145),[Nn,Un]],J2={id:"puzzle",label:"Puzzle piece",family:"home",keywords:["puzzle","puzzles","puzzle piece","jigsaw","jigsaw puzzle","crossword","sudoku","riddle","riddles"],outline:[{line:EM,width:.05}],motion:{kind:"rock",seconds:3.2,degrees:14}};var K2=(i,e,t)=>[[i,e],[i+t,e],[i+t,e+t],[i,e+t],[i,e]],PM=[[.06,.62],[.62,.62],[.06,.06]].flatMap(([i,e])=>[{line:K2(i,e,.32),width:.046},{fill:K2(i+.1,e+.1,.12),weight:.9}]),RM=[[.49,.49,.92],[.49,.49,.71],[.08,.2,.5],[.34,.49,.5],[.64,.71,.5],[.92,.92,.5],[.49,.56,.36],[.78,.85,.36],[.63,.7,.22],[.92,.92,.22],[.49,.49,.15],[.63,.63,.08],[.78,.92,.08]].map(([i,e,t],n)=>({line:[[i-.03,t],[e+.03,t]],width:.06,weight:1.5,part:`run${n%4+1}`})),j2={id:"qr-code",label:"Qr code",family:"data",keywords:["qr code","qr codes","pairing code"],outline:[...PM,...RM],motion:{kind:"signal",parts:["run1","run2","run3","run4"],seconds:2.8,low:.35}};var Q2={id:"question",label:"Question mark",family:"warning",keywords:["not sure","don't know","unclear"],weak:["question","questions"],evenAfterNo:!0,outline:[{arc:[.5,.7,.23,170,-62],width:.09},{line:[[.608,.497],[.5,.4],[.5,.29]],width:.09},{fill:T(.5,.11,.065),weight:1.1}],motion:{kind:"rock",seconds:3.6,degrees:10}};var Vc=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},ey={id:"rabbit",label:"Rabbit",family:"home",keywords:["rabbit","rabbits","bunny","bunnies"],outline:[{arc:[.5,.3,.29,113,427],ry:.26,width:.042},...W(Vc([[.385,.54],[.27,.72],[.24,.9],[.31,.98],[.41,.88],[.47,.7],[.48,.555]]),{width:.042}),...W(Vc([[.41,.62],[.35,.76],[.31,.88]]),{width:.024}),{line:[[.48,.555],[.52,.555]],width:.042},{fill:T(.39,.36,.034),weight:2.4},{fill:T(.61,.36,.034),weight:2.4},{fill:[[.455,.285],[.545,.285],[.5,.235]],weight:2.2},{line:Vc([[.4,.19],[.45,.17],[.5,.23],[.55,.17],[.6,.19]]),width:.022},{line:[[.465,.17],[.465,.1],[.535,.1],[.535,.17]],width:.02},...W([[.32,.25],[.1,.29]],{width:.016}),...W([[.32,.21],[.12,.16]],{width:.016})],motion:{kind:"bob",seconds:1.4,y:.03}};var ty=[.22,.37,.52,.67,.82],CM=[.32,.52,.72].map((i,e)=>({line:Array.from({length:11},(t,n)=>[i+.03*Math.sin(n/10*Math.PI*2),.76+n*.021]),width:.03,part:`heat${e+1}`})),iy={id:"radiator",label:"Radiator",family:"home",keywords:["radiator","radiators","space heater","space heaters","baseboard heater","underfloor heating","central heating"],weak:["heater","heating"],outline:[...ty.map(i=>({line:O(i-.055,.14,i+.055,.68,.054),width:.035})),...ty.slice(1).flatMap(i=>[.25,.57].map(e=>({line:[[i-.095,e],[i-.055,e]],width:.035}))),{line:[[.22,.14],[.22,.05]],width:.04},{line:[[.82,.14],[.82,.05]],width:.04},{line:[[.165,.25],[.07,.25],[.07,.05]],width:.035},{line:[[.07,.25],[.07,.36]],width:.06},...CM],motion:{kind:"fall",parts:["heat1","heat3","heat2"],seconds:3,distance:-.08}};var da=[.29,.3],ny={id:"radio",label:"Radio",family:"media",keywords:["the radio","radio station","radio stations","internet radio","fm radio","am radio","radio show","talk radio"],weak:["radio"],outline:[{line:O(.04,.06,.96,.64,.07),width:.045,weight:1.2},{line:[[.2,.64],[.8,.92]],width:.032},{fill:T(.81,.925,.032),weight:1.8},{arc:[...da,.16,0,360],width:.034},{arc:[...da,.09,0,360],width:.026,part:"cone"},{fill:T(...da,.035),weight:1.8,part:"cone"},{line:O(.54,.4,.88,.53,.02),width:.026},{line:[[.66,.42],[.66,.51]],width:.03,part:"needle"},...[.61,.81].map(i=>({arc:[i,.23,.065,0,360],width:.03}))],motion:[{kind:"pulse",part:"cone",centre:da,seconds:.9,amount:.14},{kind:"shift",part:"needle",seconds:3.6,x:.13}]};var kM=[.46,.37,.28].map((i,e)=>({arc:[.5,.39,i,180,0],width:.045,part:`band${e+1}`})),ry=i=>[{arc:[i-.1,.2,.075,100,270],width:.038},{arc:[i,.24,.09,165,15],width:.038},{arc:[i+.1,.2,.075,80,-90],width:.038},{line:[[i-.1,.125],[i+.1,.125]],width:.038}],sy={id:"rainbow",label:"Rainbow",family:"weather",keywords:["rainbow","rainbows","rainbow mode","color loop"],outline:[...kM,...ry(.18),...ry(.82)],motion:{kind:"signal",parts:["band3","band2","band1"],seconds:3,low:.35}};var IM=[.3,.42,.54,.66].map((i,e)=>{let t=e%2?.28:.34;return{line:[[i,t],[i-.035,t-.12]],width:.035,weight:1.2,part:`drop${e+1}`}}),oy={id:"raincloud",label:"Rain cloud",family:"weather",keywords:["rain","raining","storm","thunderstorm"],weak:["wet","cloudy"],outline:[..._i(),...IM],motion:{kind:"fall",parts:["drop1","drop3","drop2","drop4"],seconds:1.9,distance:.15}};var LM=Array.from({length:9},(i,e)=>[.82-e*.08,e%2?.13:.05]),ay={id:"receipt",label:"Receipt",family:"money",keywords:["receipt","receipts","invoice","invoices","water bill","bills","refund","expenses"],weak:["bill","total"],except:["buffalo bills"],outline:[{line:[[.18,.05],[.18,.95],[.82,.95],...LM],width:.045},{line:[[.3,.8],[.7,.8]],width:.034},{line:[[.3,.65],[.52,.65]],width:.026},{line:[[.62,.65],[.7,.65]],width:.026},{line:[[.3,.53],[.48,.53]],width:.026},{line:[[.62,.53],[.7,.53]],width:.026},{line:[[.3,.41],[.7,.41]],width:.018},{line:[[.3,.29],[.44,.29]],width:.04},{line:[[.57,.29],[.7,.29]],width:.04}],motion:{kind:"bob",seconds:3.4,y:.03}};var ly=[.5,.42],Xc=i=>I(ly,.56,90-i*120),ws=([i,e],[t,n],r)=>[i+(t-i)*r,e+(n-e)*r],DM=i=>{let[e,t,n]=[Xc(i-1),Xc(i),Xc(i+1)],r=ws(t,n,.34),s=ws(t,n,.51),[o,a]=[(s[1]-r[1])*.72,(r[0]-s[0])*.72],l=[[r[0]+o,r[1]+a],s,[r[0]-o,r[1]-a],[r[0]+o,r[1]+a]];return[{line:[ws(e,t,.62),ws(e,t,.84),ws(t,n,.16),r],width:.085,weight:1.3,part:"arrows"},{line:l,width:.03,part:"arrows"},{fill:l,weight:.8,part:"arrows"}]},cy={id:"recycle",label:"Recycling",family:"home",keywords:["recycle","recycling","recycled","recycling bin","recycling day"],outline:[0,1,2].flatMap(DM),motion:{kind:"hands",pivot:ly,turns:{arrows:9}}};var hy={id:"remote-control",label:"Remote control",family:"media",keywords:["remote control","remote controls","tv remote","the remote","remotes","universal remote"],weak:["remote"],except:["remote work","remote access"],outline:[{line:O(.29,.02,.71,.8,.09),width:.045},{fill:T(.5,.72,.035),weight:1.4},{arc:[.5,.55,.115,0,360],width:.034},{fill:T(.5,.55,.035)},...[.34,.23,.12].flatMap(i=>[.4,.5,.6].map(e=>({fill:T(e,i,.027),weight:1.4}))),{arc:[.5,.74,.15,48,132],width:.034,part:"arc1"},{arc:[.5,.74,.235,48,132],width:.034,part:"arc2"}],motion:{kind:"signal",parts:["arc1","arc2"],seconds:1.8,low:.12}};var dy=[.4,.86],NM=[.52,.335,.15].flatMap(i=>[[.19,i],[.37,i]]),uy={id:"rf-433",label:"Radio remote",family:"home",keywords:["433 mhz","433mhz","rf remote","radio frequency"],weak:["rf"],outline:[{line:O(.06,.03,.5,.64,.07),width:.045},{line:[[.4,.65],dy],width:.035},{fill:T(.4,.86,.045),weight:2},...NM.map(([i,e])=>({fill:T(i,e,.055),weight:1.7})),...[.16,.3,.44].map((i,e)=>({arc:[...dy,i,-58,14],width:.042,weight:1.3,part:`arc${e+1}`}))],motion:{kind:"signal",parts:["arc1","arc2","arc3"],seconds:2.4,low:.12}};var Yc=[.5,.65],Hc=12,UM=Array.from({length:Hc*6+1},(i,e)=>{let t=e/(Hc*6)*360;return I(Yc,.27+.05*Math.abs(Math.sin(t*Hc*Math.PI/360)),t)}),py=Array.from({length:11},(i,e)=>I(Yc,e%2?.052:.12,90+e*36)),fy={id:"ribbon",label:"Award ribbon",family:"good news",keywords:["ribbon","ribbons","blue ribbon","rosette","first prize","runner up","best in show"],outline:[{line:UM,width:.042},{arc:[...Yc,.19,0,360],width:.028},{line:py,width:.02},{fill:py,weight:.8},...W([[.31,.4],[.2,.05],[.33,.12],[.42,.03],[.5,.32]],{width:.042})],motion:{kind:"rock",seconds:3.2,degrees:9}};var my={id:"ring",label:"Diamond ring",family:"good news",keywords:["wedding ring","engagement ring","wedding","weddings","engaged","engagement","proposal","jewelry"],weak:["married"],outline:[{arc:[.5,.34,.31,0,360],width:.04},{arc:[.5,.34,.235,0,360],width:.025},{line:[[.5,.64],[.28,.84],[.38,.97],[.62,.97],[.72,.84],[.5,.64]],width:.038,weight:1.3,part:"stone"},{line:[[.28,.84],[.72,.84]],width:.022,part:"stone"},{line:[[.38,.97],[.42,.84],[.5,.66],[.58,.84],[.62,.97]],width:.018,part:"stone"}],motion:[{kind:"sway",seconds:5.5,degrees:34},{kind:"signal",parts:["stone"],seconds:2.4,low:.4}]};var gy=[[.62,.55,.018],[.48,.38,.03],[.3,.12,.048]].map(([i,e,t],n)=>({fill:[[.5-t*.7,i],[.5+t*.7,i],[.5+t,e],[.5-t,e]],weight:2.4,part:`mark${n+1}`})),wy={id:"road",label:"Road",family:"travel",keywords:["roads","highway","highways","freeway","interstate","road trip","road closure","traffic","pothole"],outline:[...W([[.04,.05],[.45,.68]],{width:.05,weight:1.3}),...W([[.02,.68],[.45,.68]],{width:.03}),...gy,{line:[[.06,.68],[.23,.9],[.38,.7]],width:.03},{arc:[.66,.68,.13,0,180],width:.03}],motion:{kind:"signal",parts:gy.map(({part:i})=>i),seconds:1.8,low:.15}};var yy={id:"robot",label:"Robot",family:"tools",keywords:["ai","robot","robots"],weak:["assistant"],outline:[{line:O(.14,.08,.86,.68,.09),width:.045},{fill:T(.35,.44,.07),weight:1.1},{fill:T(.65,.44,.07),weight:1.1},{line:[[.36,.22],[.64,.22]],width:.035},{line:[[.04,.28],[.04,.48]],width:.05},{line:[[.96,.28],[.96,.48]],width:.05},{line:[[.5,.68],[.5,.82]],width:.035},{fill:T(.5,.89,.065),weight:1.3,part:"antenna"}],motion:[{kind:"signal",parts:["antenna"],seconds:1.8,low:.1},{kind:"pulse",part:"antenna",centre:[.5,.89],seconds:1.8,amount:.15}]};var xy=[[1.7,0],[2.3,.05],[2.9,.24],[3.5,.6],[4.1,1.02]],_y=[[2.3,1],[4.1,.4]],by=[0,1,2,3,4,5].map(i=>{let e=2+i*.28,t=`puff${i+1}`,n=i%2?.045:-.045,r=.02+i*.15,s={y:[[1.7,0],[e,r*.55],[e+.45,r]],x:[[e,0],[5.4,n]],wide:[[e,.6],[5.4,1.9-i*.12]],high:[[e,.6],[5.4,1.7-i*.12]],glow:[[1.2+i*.1,0],[e+.2,.9],[5.6,.55]],pivot:[.5,.2]};return{part:t,act:s}}),OM=i=>({...i,y:xy,wide:_y,high:_y,pivot:[.5,.6]}),vy={id:"rocket",label:"Rocket",family:"good news",keywords:["rocket","rockets","launch","launched"],outline:[...W([[.5,.98],[.42,.88],[.385,.76],[.385,.42],[.42,.32],[.5,.32]],{width:.03,part:"ship"}),...W([[.385,.54],[.28,.4],[.28,.28],[.4,.36]],{width:.028,part:"ship"}),{arc:[.5,.7,.055,0,360],width:.022,weight:1.3,part:"ship"},{line:[[.4,.8],[.6,.8]],width:.015,part:"ship"},{fill:[[.44,.3],[.56,.3],[.54,.2],[.5,.1],[.46,.2]],weight:2.2,part:"flame"},...by.map(({part:i})=>({fill:T(.5,.2,.05),weight:2,part:i})),{line:[[.16,.06],[.84,.06]],width:.035,part:"pad"},{line:[[.76,.08],[.76,.8]],width:.025,weight:.7,part:"pad"},...[.62,.42].map(i=>({line:[[.76,i],[.66,i]],width:.018,weight:.8,part:"pad"}))],motion:{kind:"acts",seconds:5.6,once:!0,acts:{ship:OM({glow:[[3.5,1],[4.1,0]]}),flame:{y:xy,wide:[[.5,.4],[1.6,1.1],[2.3,1.2],[4.1,.5]],high:[[.5,.15],[1.5,1],[2.4,1.7],[4.1,.6]],glow:[[.3,0],[.8,.8],[1.6,1],[3.5,1],[4.1,0]],pivot:[.5,.31]},...Object.fromEntries(by.map(({part:i,act:e})=>[i,e])),pad:{glow:[[2.4,1],[3.6,.3]]}}},scene:{seconds:5,once:!0}};var FM=[.24,.38,.52].map((i,e)=>({fill:T(i,.22,.032),weight:2,part:`led${e+1}`})),Sy={id:"router",label:"Router",family:"tools",keywords:["routers","modem","access point","access points","mesh router"],outline:[{line:O(.06,.08,.94,.36,.07),width:.045},...W([[.2,.36],[.13,.88]],{width:.05}),...FM,{line:[[.68,.22],[.82,.22]],width:.03},{fill:T(.5,.5,.035),weight:1.6,part:"dot"},{arc:[.5,.5,.16,42,138],width:.04,part:"arc1"},{arc:[.5,.5,.3,42,138],width:.04,part:"arc2"}],motion:{kind:"signal",parts:["led1","led2","led3","dot","arc1","arc2"],seconds:3,low:.25}};var My=Math.SQRT1_2,Ay=i=>i.map(([e,t])=>[.5+(e-t)*My,.5+(e+t)*My]),[ys,On]=[.54,.13],BM=Array.from({length:11},(i,e)=>{let t=-.45+e*.09;return{line:Ay([[t,On],[t,On-(e%2?.14:.08)]]),width:.024}}),Ty={id:"ruler",label:"Ruler",family:"tools",keywords:["ruler","rulers","inches","centimeters","centimetres","millimeters","millimetres","how long is it"],weak:["length","inch"],except:["inches of snow","inches of rain"],outline:[{line:Ay([[-ys,-On],[ys,-On],[ys,On],[-ys,On],[-ys,-On]]),width:.042},...BM],motion:{kind:"rock",seconds:3,degrees:12}};var Ey={id:"runner",label:"Runner",family:"good news",keywords:["go for a run","morning run","evening run","jogging","jog","marathon","treadmill"],except:["jog your memory","jog my memory"],outline:[{arc:[.69,.86,.09,0,360],width:.045},{line:[[.6,.71],[.47,.42]],width:.06,weight:1.4},{line:[[.6,.71],[.74,.53],[.91,.61]],width:.05},{line:[[.6,.71],[.39,.7],[.29,.53]],width:.05},{line:[[.47,.42],[.69,.33],[.63,.06],[.73,.06]],width:.055},{line:[[.47,.42],[.37,.2],[.1,.2],[.09,.28]],width:.055},{line:[[.06,.8],[.32,.8]],width:.026,part:"wind1"},{line:[[.04,.62],[.2,.62]],width:.026,part:"wind2"},{line:[[.06,.44],[.3,.44]],width:.026,part:"wind3"}],motion:[{kind:"signal",parts:["wind1","wind2","wind3"],seconds:1.2,low:.2},{kind:"bob",seconds:.8,y:.025}]};var Py={id:"sad-face",label:"Sad face",family:"warning",keywords:["sorry to hear","sorry for your loss","that's too bad","that's a shame","feeling sad","feeling down"],outline:[{arc:[.5,.5,.45,0,360],width:.045},{fill:T(.34,.55,.05),weight:2},{fill:T(.66,.55,.05),weight:2},{line:[[.22,.66],[.4,.74]],width:.032},{line:[[.78,.66],[.6,.74]],width:.032},{arc:[.5,.16,.2,35,145],width:.045,weight:1.3},{line:[[.75,.47],[.71,.39],[.72,.35],[.75,.335],[.78,.35],[.79,.39],[.75,.47]],width:.022,weight:1.6,part:"tear"}],motion:{kind:"fall",parts:["tear"],seconds:2.8,distance:.12}};var xr=[.47,.54],Ry={id:"safe",label:"Safe",family:"money",keywords:["the safe","gun safe","wall safe","safe is locked","safe is open","vault","strongbox","valuables"],except:["the safe side","the safe choice","the safe bet","the safest"],outline:[{line:O(.04,.12,.96,.96,.06),width:.05},{line:O(.14,.22,.86,.86,.03),width:.03},{arc:[...xr,.15,0,360],width:.038,part:"wheel"},...[90,210,330].flatMap(i=>[{line:[xr,I(xr,.22,i)],width:.034,part:"wheel"},{fill:T(...I(xr,.225,i),.03),part:"wheel"}]),{fill:T(...xr,.045),part:"wheel"},{line:[[.8,.7],[.8,.78]],width:.045},{line:[[.8,.3],[.8,.38]],width:.045},{line:[[.16,.12],[.16,.05],[.28,.05],[.28,.12]],width:.038},{line:[[.72,.12],[.72,.05],[.84,.05],[.84,.12]],width:.038}],motion:{kind:"hands",pivot:xr,turns:{wheel:5}}};var zM=(i,e,t)=>Array.from({length:33},(n,r)=>{let s=e+(t-e)*r/32;return[s,i+.02*Math.sin(s*26)]}),Cy={id:"sailboat",label:"Sailboat",family:"travel",keywords:["sailboat","sailboats","sailing","sail","sails","regatta"],outline:[{line:[[.48,.32],[.48,.98]],width:.036,part:"boat"},{line:[[.54,.94],[.9,.4],[.54,.4],[.54,.94]],width:.036,part:"boat"},{line:[[.42,.84],[.14,.4],[.42,.4],[.42,.84]],width:.036,part:"boat"},{line:[[.08,.32],[.92,.32],[.78,.15],[.22,.15],[.08,.32]],width:.045,part:"boat"},{line:zM(.05,.06,.94),width:.03,part:"sea"}],motion:[{kind:"bob",seconds:3,x:.03,part:"sea"},{kind:"rock",seconds:4,degrees:7}]};var ky={id:"santa-hat",label:"Santa hat",family:"good news",keywords:["santa","santa claus","santa hat","father christmas","north pole","ho ho ho","reindeer"],outline:[{line:O(.04,.09,.78,.28,.09),width:.045},{line:[[.11,.28],[.13,.42],[.19,.58],[.28,.72],[.39,.82],[.51,.87],[.63,.86],[.73,.8],[.81,.7],[.86,.58],[.87,.51]],width:.045},{line:[[.79,.49],[.75,.56],[.7,.61],[.63,.64]],width:.04},{line:[[.63,.64],[.67,.53],[.7,.4],[.71,.28]],width:.04},{arc:[.86,.41,.095,0,360],width:.045,weight:1.2},{fill:T(.86,.41,.09),weight:.6}],motion:{kind:"rock",seconds:2.8,degrees:11}};var Ly=([i,e])=>{let t=-45*Math.PI/180;return[.52+i*Math.cos(t)-e*Math.sin(t),.52+i*Math.sin(t)+e*Math.cos(t)]},Fn=(i,e)=>({line:i.map(Ly),width:e}),ua=(i,e,t,n,r,s)=>{let[o,a]=Ly([0,i]);return{arc:[o,a,e,t+-45,n+-45],width:r,...s?{part:s}:{}}},Iy=i=>[Fn([[.2,-.11],[.2,.11],[.54,.11],[.54,-.11],[.2,-.11]].map(([e,t])=>[e*i,t]),.034),Fn([[.313*i,-.11],[.313*i,.11]],.02),Fn([[.427*i,-.11],[.427*i,.11]],.02),Fn([[.2*i,0],[.54*i,0]],.02),Fn([[.1*i,0],[.2*i,0]],.04)],Dy={id:"satellite",label:"Satellite",family:"travel",keywords:["satellite","satellites","space station","orbit","orbiting"],except:["voice satellite","voice satellites","assist satellite","assist satellites"],outline:[Fn([[-.1,-.13],[-.1,.15],[.1,.15],[.1,-.13],[-.1,-.13]],.04),...Iy(1),...Iy(-1),ua(-.28,.13,0,180,.036),Fn([[-.13,-.28],[.13,-.28]],.026),ua(-.28,.12,235,305,.032,"beam1"),ua(-.28,.2,235,305,.032,"beam2"),ua(-.28,.28,235,305,.032,"beam3")],motion:[{kind:"signal",parts:["beam1","beam2","beam3"],seconds:2.2,low:.12},{kind:"bob",seconds:5,x:.02,y:.02}]};var Ny=Math.SQRT1_2,Wc=(i,e)=>[.4+(i-e)*Ny,.56+(i+e)*Ny],pa=Wc(.16,0),Uy=Array.from({length:25},(i,e)=>{let t=(90+e*7.5)*Math.PI/180;return Wc(.22*Math.cos(t),.38*Math.sin(t))}),Oy={id:"satellite-dish",label:"Satellite dish",family:"tools",keywords:["satellite dish","starlink","satellite internet"],outline:[{line:[...Uy,Uy[0]],width:.045,weight:1.1},{line:[Wc(0,0),pa],width:.034},{fill:T(...pa,.04),weight:1.8},{line:[[.27,.38],[.16,.05]],width:.042},{line:[[.33,.36],[.5,.05]],width:.042},{line:[[.08,.05],[.58,.05]],width:.045},{arc:[...pa,.17,5,85],width:.04,part:"arc1"},{arc:[...pa,.29,5,85],width:.04,part:"arc2"}],motion:{kind:"signal",parts:["arc1","arc2"],seconds:2.4,low:.12}};var[fa,ma]=[[.3,.3],[.97,.46]],GM=Array.from({length:9},(i,e)=>{let t=(n,r)=>[fa[0]+(ma[0]-fa[0])*n,fa[1]+(ma[1]-fa[1])*n+r];return[t(e/9,0),t((e+.5)/9,-.07)]}).flat(),Fy={id:"saw",label:"Hand saw",family:"tools",keywords:["hand saw","handsaw","table saw","circular saw","chainsaw","chain saw","sawdust","woodworking","lumber"],outline:[{line:[[.3,.7],[.97,.6],ma],width:.04},{line:[...GM,ma],width:.03},{line:[[.3,.74],[.3,.3],[.32,.22],[.24,.24],[.14,.2],[.05,.24],[.09,.34],[.07,.48],[.03,.62],[.05,.74],[.14,.79],[.3,.74]],width:.05},{line:[[.2,.66],[.21,.36],[.17,.33],[.15,.36],[.15,.5],[.12,.62],[.15,.67],[.2,.66]],width:.03}],motion:{kind:"bob",seconds:1.8,x:.06,y:.012}};var Bn=[.5,.33],VM=Array.from({length:8},(i,e)=>({line:[I(Bn,.14,e*45),I(Bn,.175,e*45)],width:.02})),By={id:"scale",label:"Scale",family:"home",keywords:["kitchen scale","bathroom scale","smart scale","your weight","body weight","weigh","weighs","weighed"],weak:["scale","weight","pounds"],outline:[{line:[[.08,.94],[.92,.94]],width:.045},{line:[[.08,.94],[.16,.82],[.28,.76],[.72,.76],[.84,.82],[.92,.94]],width:.042},{line:[[.5,.76],[.5,.65]],width:.06},{line:[[.27,.64],[.73,.64],[.86,.05],[.14,.05],[.27,.64]],width:.045},{arc:[...Bn,.2,0,360],width:.032},...VM,{line:[Bn,I(Bn,.14,60)],width:.034,weight:1.6,part:"needle"},{fill:T(...Bn,.028),weight:1.6}],motion:{kind:"hands",pivot:Bn,turns:{needle:4}}};var zy=[[.17,.27],[.5,.5],[.83,.73]].map(([i,e],t)=>{let n=`cone${t+1}`,r=(e-i)*.18,s=[[i-.06+r,.7],[e-.15,.09],[e+.15,.09],[i+.06+r,.7]],o={fill:[[i-.05,.9],[i+.05,.9],[i+.08+r,.74],[i-.08+r,.74]],weight:1.8};return{part:n,pieces:[o,...[{line:s,width:.024,weight:1.1,part:n},{fill:s,weight:.35,part:n},{arc:[e,.09,.15,0,360],ry:.045,width:.024,part:n}]]}}),Gy={id:"scene",label:"Lighting scene",family:"home",keywords:["lighting scene","lighting scenes","light scene","light scenes"],weak:["scene"],except:["behind the scenes","behind the scene"],outline:[{line:[[.03,.94],[.97,.94]],width:.045},...zy.flatMap(({pieces:i})=>i)],motion:{kind:"signal",parts:zy.map(({part:i})=>i),seconds:3.2,low:.15}};var Vy={id:"school",label:"School",family:"travel",keywords:["school","schools","classroom","kindergarten","preschool","field trip"],weak:["class","classes","teacher","teachers"],except:["old school"],outline:[{line:[[.02,.05],[.98,.05]],width:.042},...W([[.3,.42],[.05,.42],[.05,.05]],{width:.042}),{line:[[.3,.05],[.3,.52]],width:.036},{line:[[.7,.05],[.7,.52]],width:.036},{line:[[.23,.48],[.5,.7],[.77,.48]],width:.045,weight:1.2},{arc:[.5,.45,.085,0,360],width:.028,weight:1.2},{line:[[.5,.5],[.5,.45],[.54,.45]],width:.02,weight:1.3},{line:[[.41,.05],[.41,.26],[.59,.26],[.59,.05]],width:.032},{line:[[.5,.05],[.5,.26]],width:.02},...W([[.12,.17],[.12,.31],[.23,.31],[.23,.17],[.12,.17]],{width:.024}),...W([[.12,.24],[.23,.24]],{width:.016}),{line:[[.5,.7],[.5,.97]],width:.028},{line:[[.5,.97],[.7,.95],[.7,.83],[.5,.84]],width:.028,weight:1.2,part:"flag"}],motion:{kind:"pulse",part:"flag",centre:[.5,.9],seconds:1.5,amount:.12}};var Xy={id:"scissors",label:"Scissors",family:"tools",keywords:["scissors","haircut","haircuts","hair appointment","barber","coupon","coupons"],weak:["trim","snip"],outline:[...W([[.345,.31],[.54,.54],[.8,.97],[.76,.72],[.62,.48],[.405,.25]],{width:.038}),{arc:[.27,.18,.15,0,360],width:.05},{arc:[.73,.18,.15,0,360],width:.05},{fill:T(.5,.43,.03),weight:2}],motion:{kind:"rock",seconds:2.4,degrees:12}};var qc=[[.17,.15],[.83,.15]].map((i,e)=>{let t=`wheel${e+1}`,n=[{arc:[...i,.11,0,360],width:.042,weight:1.2},...[0,60,120].map(r=>({line:[I(i,.075,r),I(i,.075,r+180)],width:.015,part:t}))];return{centre:i,part:t,pieces:n}}),Hy={id:"scooter",label:"Scooter",family:"travel",keywords:["scooter","scooters","electric scooter","kick scooter"],outline:[...qc.flatMap(({pieces:i})=>i),{line:[[.04,.26],[.13,.31],[.25,.28],[.32,.17],[.62,.17],[.78,.4]],width:.05,weight:1.4},{line:[[.83,.15],[.68,.92]],width:.045,weight:1.3},{line:[[.5,.88],[.68,.92],[.77,.95]],width:.055,weight:1.4}],motion:[{kind:"hands",pivot:[.5,.15],turns:Object.fromEntries(qc.map(({part:i})=>[i,1.8])),pivots:Object.fromEntries(qc.map(({part:i,centre:e})=>[i,e]))},{kind:"rock",seconds:3.2,degrees:4}]};var Yy=Math.SQRT1_2,vr=i=>i.map(([e,t])=>[.5+(e+t)*Yy,.5+(t-e)*Yy]),Wy={id:"screwdriver",label:"Screwdriver",family:"tools",keywords:["screwdriver","screwdrivers","phillips head","flathead","tighten the screws","loose screw"],weak:["screw","screws"],outline:[{line:vr(O(-.115,.1,.115,.56,.08)),width:.045},{line:vr([[-.035,.2],[-.035,.46]]),width:.022},{line:vr([[.035,.2],[.035,.46]]),width:.022},{line:vr([[-.07,.1],[-.05,.02],[.05,.02],[.07,.1]]),width:.04},{line:vr([[0,.02],[0,-.42]]),width:.05,weight:1.4},{line:vr([[-.02,-.42],[-.06,-.51],[-.045,-.61],[.045,-.61],[.06,-.51],[.02,-.42]]),width:.035}],motion:{kind:"rock",seconds:2.6,degrees:16}};var _s=[.5,.48],qy=(i,e,t,n)=>Array.from({length:13},(r,s)=>{let[o,a]=[s/12,1-s/12],l=c=>a**3*i[c]+3*a*a*o*e[c]+3*a*o*o*t[c]+o**3*n[c];return[l(0),l(1)]}),$y=(i,e,t,n)=>[{line:[...qy(_s,...e,i),...qy(i,...t,_s).slice(1)],width:.044,part:"leaves"},{line:[_s,n],width:.026,part:"leaves"}],Zy={id:"seedling",label:"Seedling",family:"home",keywords:["seedling","seedlings","plants","houseplant","houseplants","garden","gardening","sprout","soil moisture","seeds"],weak:["plant","soil"],outline:[...$y([.95,.93],[[.48,.78],[.74,.87]],[[.92,.6],[.82,.46]],[.76,.74]),...$y([.06,.8],[[.5,.7],[.26,.77]],[[.1,.52],[.2,.42]],[.26,.65]),{line:[_s,[.5,.16]],width:.046},{arc:[.5,.05,.36,0,180],ry:.13,width:.042},{line:[[.08,.05],[.92,.05]],width:.042}],motion:{kind:"pulse",part:"leaves",centre:_s,seconds:3,amount:.07}};var XM=[.06,.37,.68].flatMap((i,e)=>[{line:O(.08,i,.92,i+.26,.05),width:.04},{fill:T(.21,i+.13,.035),weight:2,part:`led${e+1}`},{fill:T(.33,i+.13,.035),weight:2,part:`led${e+1}`},{line:[[.56,i+.09],[.8,i+.09]],width:.022},{line:[[.56,i+.17],[.8,i+.17]],width:.022}]),Jy={id:"server",label:"Server",family:"data",keywords:["servers","home server","media server","plex","plex server","server rack","data center","nas"],outline:XM,motion:{kind:"signal",parts:["led3","led2","led1"],seconds:2.2,low:.2}};var Zc=[.5,.55],$c=i=>{let e=i*Math.PI/180;return{line:Array.from({length:41},(t,n)=>{let r=n/40*Math.PI*2+Math.PI,s=16*Math.sin(r)**3*.0125,o=.03+(17+13*Math.cos(r)-5*Math.cos(2*r)-2*Math.cos(3*r)-Math.cos(4*r))*.0125;return[Zc[0]+s*Math.cos(e)+o*Math.sin(e),Zc[1]-s*Math.sin(e)+o*Math.cos(e)]}),width:.05}},Ky={id:"shamrock",label:"Shamrock",family:"good news",keywords:["shamrock","shamrocks","clover","four leaf clover","st. patrick's day","saint patrick's day","good luck","lucky"],outline:[$c(0),$c(120),$c(-120),{line:[Zc,[.51,.35],[.54,.2],[.62,.05]],width:.05}],motion:{kind:"rock",seconds:3.4,degrees:11}};var bi=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},jy={id:"shark",label:"Shark",family:"home",keywords:["shark","sharks","shark attack"],except:["shark vacuum","shark robot","shark tank"],outline:[{line:bi([[.98,.52],[.84,.62],[.66,.66]]),width:.042},{line:bi([[.66,.66],[.56,.78],[.42,.88]]),width:.042},{line:bi([[.42,.88],[.45,.76],[.43,.65]]),width:.042},{line:bi([[.43,.65],[.28,.58],[.17,.5]]),width:.042},{line:bi([[.17,.5],[.12,.66],[.02,.79]]),width:.042,part:"tail"},{line:bi([[.02,.79],[.07,.5],[.03,.26]]),width:.042,part:"tail"},{line:bi([[.03,.26],[.12,.33],[.17,.42]]),width:.042,part:"tail"},{line:bi([[.17,.42],[.32,.35],[.52,.31],[.74,.32],[.83,.37]]),width:.042},{line:bi([[.98,.52],[.93,.45],[.88,.43]]),width:.042},{line:[[.83,.37],[.72,.44],[.88,.43]],width:.028},{line:[[.62,.32],[.44,.12],[.46,.32]],width:.038},...[0,1,2].map(i=>({line:bi([[.6-i*.06,.55],[.575-i*.06,.48],[.6-i*.06,.41]]),width:.022})),{fill:T(.79,.54,.026),weight:2.4}],motion:[{kind:"sway",seconds:3,degrees:24},{kind:"bob",seconds:4,x:.02}]};var Qy={id:"shed",label:"Shed",family:"home",keywords:["shed","sheds","tool shed","garden shed","the shed"],except:["shed light","shed some light","sheds light","shed a tear"],outline:[{line:[[.03,.64],[.97,.86],[.97,.94],[.03,.72],[.03,.64]],width:.038},{line:[[.12,.66],[.12,.06],[.88,.06],[.88,.84]],width:.045},{line:[[.46,.06],[.46,.6],[.78,.6],[.78,.06]],width:.035},{line:[[.46,.48],[.78,.48]],width:.026},{line:[[.46,.18],[.78,.18]],width:.026},{line:[[.46,.18],[.78,.48]],width:.026},{fill:T(.72,.33,.022)},{line:[[.19,.36],[.19,.55],[.38,.55],[.38,.36],[.19,.36]],width:.03},{line:[[.285,.36],[.285,.55]],width:.02},...[.16,.26].map(i=>({line:[[.12,i],[.46,i]],width:.018}))],motion:{kind:"sway",seconds:6,degrees:34},depth:.14};var n3=4.4,e3=[.29,.5],Jc=[.44,.35],HM=[.72,.68],t3=(i,e,t)=>{let n=[[i,.02],[e,1],[3.7,1],[n3-.05,.02]];return{wide:n,high:n,glow:[[i,0],[i+.2,1],[3.7,1],[4.2,0]],pivot:t}},i3=[[1.3,1],[1.6,1.07],[2.1,1]],r3={id:"shield",label:"Shield",family:"tools",keywords:["vpn","two-factor","2fa","authenticator","firewall"],weak:["protected"],outline:[...W([[.5,.97],[.4,.9],[.27,.86],[.1,.85],[.1,.52],[.14,.36],[.23,.22],[.35,.11],[.5,.03]],{width:.055,part:"shield"}),{line:[e3,Jc],width:.075,weight:1.6,part:"down"},{line:[Jc,HM],width:.075,weight:1.6,part:"up"}],motion:{kind:"acts",seconds:n3,acts:{shield:{wide:i3,high:i3},down:t3(.2,.7,e3),up:t3(.65,1.35,Jc)}}};var s3={id:"shirt",label:"Shirt",family:"home",keywords:["shirt","shirts","t-shirt","t-shirts","clothes","clothing","outfit","what to wear","wardrobe"],weak:["wear"],outline:[...W([[.36,.92],[.24,.87],[.03,.66],[.17,.51],[.27,.6],[.27,.06],[.5,.06]],{width:.05}),{arc:[.5,.92,.14,180,360],ry:.13,width:.045},{arc:[.5,.92,.14,180,360],ry:.06,width:.02},...W([[.08,.72],[.22,.57]],{width:.018}),{line:[[.28,.12],[.72,.12]],width:.018}],motion:{kind:"sway",seconds:5.5,degrees:30}};var YM=[[.43,.63],[.52,.56],[.61,.5]].map(([i,e])=>({line:[[i-.05,e-.09],[i+.03,e+.05]],width:.028,weight:1.4})),o3={id:"shoe",label:"Shoe",family:"home",keywords:["shoe","shoes","sneakers","running shoes","boots","your steps","steps today"],outline:[{line:O(.03,.17,.97,.3,.06),width:.04},{line:[[.07,.3],[.06,.45],[.07,.6],[.1,.7],[.15,.71],[.2,.64],[.27,.62],[.33,.66],[.38,.77],[.43,.74],[.51,.64],[.62,.55],[.75,.49],[.86,.46],[.92,.41],[.95,.3]],width:.048},...YM,{line:[[.76,.48],[.73,.42],[.73,.31]],width:.028},{line:[[.22,.31],[.25,.42],[.33,.5]],width:.028}],motion:{kind:"rock",seconds:1.8,degrees:10}};var a3={id:"shopping-bag",label:"Shopping bag",family:"money",keywords:["shopping bag","shopping bags","shopping","shopping trip","the mall","purchase","purchases","purchased"],weak:["bag","bags","bought"],outline:[{line:[[.1,.03],[.17,.7],[.83,.7],[.9,.03],[.1,.03]],width:.048},{line:[[.33,.56],[.33,.8]],width:.036},{arc:[.5,.8,.17,180,0],width:.036},{line:[[.67,.8],[.67,.56]],width:.036},{arc:[.33,.54,.025,0,360],width:.025},{arc:[.67,.54,.025,0,360],width:.025}],motion:{kind:"rock",seconds:2.8,degrees:9}};var[l3,c3]=[Math.cos(-Math.PI/5),Math.sin(-Math.PI/5)],ga=i=>i.map(([e,t])=>[.5+(e*l3-t*c3)*.95,.5+(e*c3+t*l3)*.95]),h3={id:"shovel",label:"Shovel",family:"tools",keywords:["shovel","shovels","shoveling","shovelling","snow shovel","spade","digging"],weak:["dig"],outline:[{line:ga([[0,.4],[-.1,.48],[-.1,.56],[.1,.56],[.1,.48],[0,.4]]),width:.042},{line:ga([[0,.4],[0,-.06]]),width:.055,weight:1.3},{line:ga([[-.17,-.06],[.17,-.06],[.175,-.28],[.13,-.42],[.07,-.51],[0,-.58],[-.07,-.51],[-.13,-.42],[-.175,-.28],[-.17,-.06]]),width:.048,weight:1.2},{line:ga([[0,-.06],[0,-.28]]),width:.03}],motion:{kind:"rock",seconds:2.6,degrees:14}};var WM=[.42,.28,.14].map((i,e)=>[-1.5,-.5,.5,1.5].map(t=>{let n=.4+t*(.13+e*.02);return{line:[[n,i],[n+t*.01,i-.08]],width:.032,part:`row${e+1}`}})),d3={id:"shower",label:"Shower",family:"home",keywords:["the shower","your shower","take a shower","hot shower","shower head","showerhead","showering"],weak:["shower","bathroom"],except:[],outline:[{line:[[.9,.06],[.9,.8]],width:.05},{arc:[.77,.8,.13,0,90],width:.05},{line:[[.77,.93],[.4,.93],[.4,.74]],width:.05},{arc:[.4,.52,.26,0,180],ry:.22,width:.045},{line:[[.12,.52],[.68,.52]],width:.05},...WM.flat()],motion:{kind:"fall",parts:["row3","row2","row1"],seconds:1.6,distance:.1}};var Kc=[.5,.44],u3=[175,132,90,48,5].map((i,e)=>({line:[I(Kc,.33,i),I(Kc,.48,i)],width:.055,weight:1.6,part:`ray${e+1}`})),p3={id:"siren",label:"Siren",family:"home",keywords:["alarm","alarms","alarm panel","siren","armed","disarmed"],except:["alarm clock","alarm clocks","set an alarm","set your alarm","set the alarm for","alarm for","alarms for","false alarm","false alarms","cause for alarm","armed with"],outline:[{line:O(.2,.03,.8,.17,.04),width:.045},{line:[[.28,.18],[.28,.44]],width:.045},{line:[[.72,.18],[.72,.44]],width:.045},{arc:[...Kc,.22,0,180],width:.045},{fill:T(.5,.42,.085),weight:1.8},{line:[[.5,.33],[.5,.18]],width:.05},...u3],motion:{kind:"signal",parts:u3.map(({part:i})=>i),seconds:2.4,low:.15}};var jc=[[.27,.41],[.73,.41]],f3={id:"skateboard",label:"Skateboard",family:"good news",keywords:["skateboard","skateboards","skateboarding","skate park","skatepark"],outline:[{line:[[.04,.68],[.17,.56],[.83,.56],[.96,.68],[.95,.74],[.91,.73],[.8,.63],[.2,.63],[.09,.73],[.05,.74],[.04,.68]],width:.036},...jc.flatMap((i,e)=>[{line:[[i[0]-.08,.56],[i[0],.47],[i[0]+.08,.56]],width:.034},{arc:[...i,.085,0,360],width:.042,weight:1.2},...[0,60,120].map(t=>({line:[I(i,.06,t),I(i,.06,t+180)],width:.015,part:`wheel${e+1}`}))])],motion:[{kind:"hands",pivot:[.5,.41],turns:{wheel1:1.8,wheel2:1.8},pivots:{wheel1:jc[0],wheel2:jc[1]}},{kind:"rock",seconds:2.6,degrees:9}]};var m3={id:"skull",label:"Skull",family:"warning",keywords:["skull","skulls","skeleton","poison","poisonous","toxic","deadly"],outline:[{arc:[.5,.59,.37,-38,218],width:.05},...W([[.208,.362],[.24,.27],[.3,.23],[.3,.05],[.5,.05]],{width:.05}),...[.4,.5,.6].map(i=>({line:[[i,.06],[i,.19]],width:.026,weight:1.3})),...[.34,.66].flatMap(i=>[{fill:T(i,.55,.105),weight:.6},{arc:[i,.55,.105,0,360],width:.025}]),{line:[[.5,.43],[.445,.33],[.555,.33],[.5,.43]],width:.026,weight:1.4}],motion:{kind:"rock",seconds:2.8,degrees:9}};var Qc=(i,e,t,n,r)=>({line:[[i,e+t],[i+t*.92,e+t],[i,e],[i+t*.92,e]],width:n,part:r}),g3={id:"sleep",label:"Sleep",family:"time",keywords:["asleep","sleeping","fell asleep","sleep well","sleep tight","sweet dreams","nap","naps","nap time","sleepy","snoring"],outline:[Qc(.06,.05,.4,.062,"z1"),Qc(.51,.42,.26,.05,"z2"),Qc(.78,.79,.17,.038,"z3")],motion:[{kind:"signal",parts:["z1","z2","z3"],seconds:2.7,low:.2},{kind:"bob",seconds:3.6,y:.02}]};var eh=[.5,.5],w3={id:"smartwatch",label:"Smartwatch",family:"time",keywords:["smartwatch","smart watch","apple watch","galaxy watch","fitness tracker","step count","your watch"],outline:[{line:O(.2,.23,.8,.77,.12),width:.05,weight:1.2},{line:[[.3,.77],[.35,.97],[.65,.97],[.7,.77]],width:.042},{line:[[.3,.23],[.35,.03],[.65,.03],[.7,.23]],width:.042},{line:[[.86,.45],[.86,.57]],width:.05},{line:[eh,[.39,.56]],width:.042,weight:1.5,part:"hour"},{line:[eh,[.6,.66]],width:.034,weight:1.5,part:"minute"}],motion:{kind:"hands",pivot:eh,turns:{minute:4,hour:48}}};var y3={id:"smile",label:"Smile",family:"good news",keywords:["glad to hear","happy to hear","that's great","that's wonderful","so happy for you","smile","smiling"],outline:[{arc:[.5,.5,.45,0,360],width:.045},{fill:T(.34,.61,.055),weight:2},{fill:T(.66,.61,.055),weight:2},{arc:[.5,.47,.25,195,345],width:.045,weight:1.3}],motion:{kind:"rock",seconds:2.8,degrees:10}};var qM=[.31,.405,.5,.595,.69].map(i=>({line:[[i,.76],[i,.85]],width:.034,weight:1.3})),th=(i,e,t)=>({line:Array.from({length:17},(n,r)=>[i+.04*Math.sin(r/16*Math.PI*2.5),.04+r/16*e]),width:.034,weight:1.3,part:t}),_3={id:"smoke-detector",label:"Smoke detector",family:"home",keywords:["smoke detector","smoke detectors","smoke alarm","smoke alarms","carbon monoxide","carbon monoxide alarm"],weak:["smoke"],outline:[{line:[[.02,.97],[.98,.97]],width:.035},{line:[[.1,.94],[.12,.89],[.88,.89],[.9,.94]],width:.04},{line:[[.18,.88],[.21,.74],[.3,.67],[.42,.65],[.58,.65],[.7,.67],[.79,.74],[.82,.88]],width:.045},...qM,{fill:T(.5,.605,.03),weight:2.4},th(.32,.36,"wisp1"),th(.5,.42,"wisp2"),th(.68,.36,"wisp3")],motion:{kind:"fall",parts:["wisp2","wisp1","wisp3"],seconds:3,distance:-.11}};var ih=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},$M=Array.from({length:61},(i,e)=>I([.42,.5],.03+e/60*.3,150-e*15.5)),b3={id:"snail",label:"Snail",family:"home",keywords:["snail","snails","slug","slugs"],except:["snail mail"],outline:[{line:$M,width:.042},{line:ih([[.21,.27],[.03,.13],[.2,.1],[.5,.1],[.74,.12],[.88,.24],[.95,.44],[.9,.54],[.81,.5],[.74,.36]]),width:.042},{line:ih([[.84,.53],[.8,.64],[.79,.76]]),width:.028},{line:ih([[.92,.53],[.95,.63],[.95,.74]]),width:.028},{fill:T(.79,.78,.03),weight:2},{fill:T(.95,.76,.03),weight:2}],motion:{kind:"bob",seconds:5,x:.04}};var v3=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},bs=v3([[.97,.24],[.84,.12],[.6,.1],[.34,.12],[.18,.24],[.3,.38],[.54,.4],[.78,.46],[.86,.62],[.74,.77],[.54,.82],[.35,.83]]),x3=i=>bs.map(([e,t],n)=>{let[r,s]=bs[Math.max(0,n-1)],[o,a]=bs[Math.min(bs.length-1,n+1)],l=i*.06*Math.min(1,n/18)/Math.hypot(o-r,a-s);return[e-(a-s)*l,t+(o-r)*l]}),S3={id:"snake",label:"Snake",family:"home",keywords:["snake","snakes","rattlesnake"],outline:[{line:x3(1),width:.036},{line:x3(-1),width:.036},{line:v3([[.35,.89],[.24,.93],[.12,.87],[.1,.78],[.2,.71],[.35,.77]]),width:.036},{fill:T(.22,.85,.026),weight:2.4},{line:[[.1,.8],[.03,.76],[.01,.8]],width:.018,part:"tongue"},{line:[[.03,.76],[.02,.7]],width:.018,part:"tongue"},...[16,21,26,31,36,41].map(i=>({fill:T(...bs[i],.016),weight:1.6}))],motion:[{kind:"sway",seconds:4,degrees:24},{kind:"shift",part:"tongue",seconds:1,x:.05}]};var ZM=[0,1,2,3,4,5].flatMap(i=>{let e=90+i*60,t={line:[[.5,.5],I([.5,.5],.48,e)],width:.03},n=[[.2,.13],[.33,.12]].map(([r,s])=>{let o=I([.5,.5],r,e);return{line:[I(o,s,e+55),o,I(o,s,e-55)],width:.022}});return[t,...n]}),M3={id:"snowflake",label:"Snowflake",family:"weather",keywords:["snow","snowing","freezing","ice","icy"],weak:["cold","winter"],except:["break the ice","on ice","ice cream","ice maker","ice cube","ice cubes"],outline:ZM,motion:{kind:"hands",pivot:[.5,.5],turns:{"":24}}};var A3={id:"snowman",label:"Snowman",family:"weather",keywords:["snowman","snowmen","build a snowman","snow day","snowball","snowballs"],outline:[{arc:[.5,.25,.23,0,360],width:.046},{arc:[.5,.61,.155,0,360],width:.044},{line:[[.29,.76],[.71,.76]],width:.044},{line:[[.38,.77],[.38,.97],[.62,.97],[.62,.77]],width:.042},{fill:T(.445,.65,.022),weight:2.5},{fill:T(.555,.65,.022),weight:2.5},{line:[[.49,.615],[.6,.585],[.49,.565]],width:.024},{fill:T(.5,.35,.024),weight:2.5},{fill:T(.5,.24,.024),weight:2.5},{line:[[.31,.38],[.08,.54]],width:.032},{line:[[.17,.48],[.16,.6]],width:.026},{line:[[.69,.38],[.92,.54]],width:.032},{line:[[.83,.48],[.84,.6]],width:.026}],motion:{kind:"rock",seconds:3,degrees:7}};var rh=[.5,.5],T3=[90,162,234,306,18],Bt=(i,e)=>I(rh,i,e),nh=T3.map(i=>Bt(.15,i)),E3={id:"soccer-ball",label:"Soccer ball",family:"good news",keywords:["soccer","soccer ball","soccer game","soccer practice","world cup","premier league"],outline:[{arc:[...rh,.46,0,360],width:.042},{fill:nh},{line:[...nh,nh[0]],width:.028},...T3.flatMap(i=>[{line:[Bt(.15,i),Bt(.31,i)],width:.028},{fill:[Bt(.31,i),Bt(.37,i+18),Bt(.45,i+14),Bt(.46,i),Bt(.45,i-14),Bt(.37,i-18)]},{line:[Bt(.45,i-14),Bt(.37,i-18),Bt(.31,i),Bt(.37,i+18),Bt(.45,i+14)],width:.024},{line:[Bt(.37,i+18),Bt(.37,i+54)],width:.024}])],motion:{kind:"hands",pivot:rh,turns:{"":7}}};var P3={id:"sofa",label:"Sofa",family:"home",keywords:["sofa","sofas","couch","couches","loveseat"],weak:["living room","family room"],outline:[{line:[[.14,.6],[.14,.75],[.17,.81],[.23,.84],[.77,.84],[.83,.81],[.86,.75],[.86,.6]],width:.045},{line:[[.5,.84],[.5,.5]],width:.028},{line:O(.03,.22,.22,.6,.08),width:.045},{line:O(.78,.22,.97,.6,.08),width:.045},{line:[[.22,.5],[.78,.5]],width:.035},{line:[[.22,.36],[.78,.36]],width:.035},{line:[[.5,.5],[.5,.36]],width:.028},{line:[[.22,.22],[.78,.22]],width:.045},...W([[.12,.22],[.12,.13]],{width:.045})],motion:{kind:"sway",seconds:7,degrees:26},depth:.16};var wa=[.18,.83],Vi=(i,e)=>[.05+i*.68+e*.22,.2+e*.44],JM=Array.from({length:8},(i,e)=>({line:[I(wa,.115,e*45),I(wa,.16,e*45)],width:.024,part:"sun"})),R3={id:"solar-panel",label:"Solar panel",family:"home",keywords:["solar","solar panel","solar panels","solar power","solar production","solar energy","inverter"],outline:[{line:[Vi(0,0),Vi(1,0),Vi(1,1),Vi(0,1),Vi(0,0)],width:.042},...[.25,.5,.75].map(i=>({line:[Vi(i,0),Vi(i,1)],width:.022})),...[1/3,2/3].map(i=>({line:[Vi(0,i),Vi(1,i)],width:.022})),{line:[[.42,.2],[.42,.05]],width:.045},{line:[[.26,.05],[.58,.05]],width:.04},{arc:[...wa,.075,0,360],width:.035,part:"sun"},...JM],motion:{kind:"pulse",part:"sun",centre:wa,seconds:2.2,amount:.12}};var C3={id:"speaker",label:"Speaker",family:"media",keywords:["speaker","speakers","media player"],weak:["volume"],outline:[{line:O(.2,.02,.8,.98,.06),width:.045},{arc:[.5,.79,.1,0,360],width:.032},{fill:T(.5,.79,.035),weight:2},{arc:[.5,.36,.215,0,360],width:.03},{arc:[.5,.36,.145,0,360],width:.028,part:"cone"},{fill:T(.5,.36,.07),weight:1.8,part:"cone"}],motion:{kind:"pulse",seconds:.9,amount:.14,part:"cone",centre:[.5,.36]}};var ya=(i,e)=>[0,22.5,45,67.5,90].map(t=>I(i,.14,e+t)),KM=[[.24,.3],[.2,.06],[.46,.3],...ya([.82,.44],270),...ya([.82,.78],0),...ya([.18,.78],90),...ya([.18,.44],180),[.24,.3]],jM=[.28,.5,.72].map((i,e)=>({fill:T(i,.61,.055),weight:1.8,part:`dot${e+1}`})),k3={id:"speech-bubble",label:"Speech bubble",family:"mail",keywords:["chat","chats","chatting","conversation","conversations","comment","comments"],weak:["talking","speaking"],except:["no comment"],outline:[{line:KM,width:.05},...jM],motion:{kind:"signal",parts:["dot1","dot2","dot3"],seconds:1.8,low:.2}};var I3={id:"spider",label:"Spider",family:"home",keywords:["spider","spiders","spider web","spider webs","cobweb","cobwebs","tarantula"],outline:[{line:[[.5,.99],[.5,.7]],width:.018},{arc:[.5,.51,.16,0,360],ry:.19,width:.042},{arc:[.5,.22,.1,0,360],width:.04},{fill:T(.46,.19,.022),weight:2.4},{fill:T(.54,.19,.022),weight:2.4},{line:[[.44,.58],[.5,.51],[.44,.44],[.56,.44],[.5,.51],[.56,.58],[.44,.58]],width:.022},...W([[.38,.4],[.2,.68],[.1,.92]],{width:.03}),...W([[.39,.34],[.14,.52],[.03,.72]],{width:.03}),...W([[.4,.28],[.14,.34],[.04,.16]],{width:.03}),...W([[.42,.22],[.25,.2],[.2,.03]],{width:.03})],motion:{kind:"bob",seconds:3.4,y:.04}};var L3=[.5,.36],QM=[.12,.28,.44].flatMap((i,e)=>[22,56,90,124,158].map(t=>({line:[I(L3,i,t),I(L3,i+.085,t)],width:.042,part:`ring${e+1}`}))),D3={id:"sprinkler",label:"Sprinkler",family:"home",keywords:["sprinkler","sprinklers","irrigation","sprinkler system","watering the lawn","water the lawn","sprinkler zone"],outline:[...QM,{line:O(.39,.25,.61,.38,.025),width:.04},{line:[[.44,.25],[.44,.07]],width:.038},{line:[[.56,.25],[.56,.07]],width:.038},{line:[[.04,.07],[.96,.07]],width:.042},...W([[.08,.07],[.12,.19],[.17,.07],[.22,.24],[.27,.07],[.31,.17],[.35,.07]],{width:.026})],motion:{kind:"signal",parts:["ring1","ring2","ring3"],seconds:2.2,low:.25}};var[xs,Sr,_a,ba]=[.05,.06,.18,.115],N3=Array.from({length:5},(i,e)=>({line:[[xs+e*_a,Sr+e*ba],[xs+e*_a,Sr+(e+1)*ba],[xs+(e+1)*_a,Sr+(e+1)*ba]],width:.05,part:`step${e+1}`})),e6=[0,2,4].map(i=>{let e=xs+(i+.5)*_a,t=Sr+(i+1)*ba;return{line:[[e,t],[e,t+.28]],width:.032}}),U3={id:"stairs",label:"Stairs",family:"home",keywords:["staircase","stairway","stairwell","flight of stairs","up the stairs","down the stairs","on the stairs"],weak:["stairs","upstairs","downstairs"],outline:[...N3,{line:[[.95,.635],[.95,Sr],[xs,Sr]],width:.035},...e6,{line:[[.14,.455],[.86,.915]],width:.045}],motion:{kind:"signal",parts:N3.map(({part:i})=>i),seconds:3,low:.35}};var O3=Array.from({length:11},(i,e)=>I([.5,.47],e%2?.2:.5,90+e*36)),F3={id:"star",label:"Star",family:"good news",keywords:["rating","ratings","stars"],weak:["rated"],outline:[{line:O3,width:.055},{fill:O3,weight:.1}],motion:{kind:"hands",pivot:[.5,.47],turns:{"":16}}};var B3={id:"stethoscope",label:"Stethoscope",family:"home",keywords:["doctor","doctors","doctor's appointment","checkup","nurse","physician","stethoscope"],outline:[{line:[[.23,.94],[.12,.94],[.12,.66]],width:.045},{arc:[.33,.66,.21,180,360],width:.045},{line:[[.54,.66],[.54,.94],[.43,.94]],width:.045},{line:[[.33,.45],[.33,.27]],width:.045},{arc:[.555,.27,.225,180,360],width:.045},{line:[[.78,.27],[.78,.43]],width:.045},{arc:[.78,.55,.12,0,360],width:.045,weight:1.2,part:"chest"},{fill:T(.78,.55,.05),weight:1.6,part:"chest"}],motion:{kind:"pulse",part:"chest",centre:[.78,.55],seconds:1.6,amount:.18}};var z3=i=>Array.from({length:9},(e,t)=>I([.5,.5],i,22.5+t*45)),vs=(i,e)=>({line:e.map(([t,n])=>[i+t*.125,.39+n*.22]),width:.036,weight:1.5}),G3={id:"stop-sign",label:"Stop sign",family:"warning",keywords:["stop sign","stop signs","halted","come to a stop","came to a stop","emergency stop"],weak:["halt","stopped","blocked"],outline:[{line:z3(.5),width:.045},{line:z3(.425),width:.018},vs(.155,[[1,.88],[.75,1],[.25,1],[0,.88],[0,.65],[.2,.52],[.8,.48],[1,.35],[1,.12],[.75,0],[.25,0],[0,.12]]),vs(.34,[[0,1],[1,1]]),vs(.34,[[.5,1],[.5,0]]),vs(.53,[[.3,0],[0,.2],[0,.8],[.3,1],[.7,1],[1,.8],[1,.2],[.7,0],[.3,0]]),vs(.725,[[0,0],[0,1],[.7,1],[1,.88],[1,.58],[.7,.45],[0,.45]])],motion:{kind:"flash",seconds:2,low:.45}};var Xi=[.5,.42],t6=Array.from({length:8},(i,e)=>({line:[I(Xi,e%2?.29:.26,e*45),I(Xi,.32,e*45)],width:.026})),V3={id:"stopwatch",label:"Stopwatch",family:"time",keywords:["stopwatch","stop watch","lap time","lap times","personal best","split time"],weak:["elapsed","lap"],outline:[{arc:[...Xi,.39,0,360],width:.05},...t6,{line:[[.5,.82],[.5,.93]],width:.06},{line:[[.39,.955],[.61,.955]],width:.06,weight:1.3},{line:[I(Xi,.4,48),I(Xi,.49,48)],width:.06},{line:[Xi,I(Xi,.25,60)],width:.04,weight:1.8,part:"hand"},{fill:T(...Xi,.035),weight:2}],motion:{kind:"hands",pivot:Xi,turns:{hand:3}}};var[xa,sh,Ss]=[.05,.18,.62],i6=[0,1,2,3,4].map(i=>({arc:[xa+sh*(i+.5),Ss,sh/2,180,360],width:.034,weight:1.2})),n6=[1,2,3,4].map(i=>({line:[[.14+.144*i,.9],[xa+sh*i,Ss]],width:.024})),X3={id:"store",label:"Store",family:"travel",keywords:["store","stores","grocery store","supermarket","shop","shops"],except:["app store","play store","store it in","store them in","in store for","add-on store","shop vac"],outline:[{line:[[xa,Ss],[.14,.9],[.86,.9],[.95,Ss],[xa,Ss]],width:.04},...i6,...n6,{line:[[.11,.52],[.11,.06],[.89,.06],[.89,.52]],width:.042},{line:[[.59,.06],[.59,.42],[.79,.42],[.79,.06]],width:.032},{line:[[.64,.22],[.64,.27]],width:.03,weight:1.6},{line:[[.2,.18],[.2,.42],[.49,.42],[.49,.18],[.2,.18]],width:.03}],motion:{kind:"sway",seconds:6,degrees:32},depth:.14};var r6=[[.29,.73],[.71,.73],[.71,.4],[.29,.4]].flatMap(([i,e],t)=>[{arc:[i,e,.13,0,360],width:.035,part:`burner${t+1}`},{arc:[i,e,.06,0,360],width:.028,part:`burner${t+1}`}]),s6=[.26,.42,.58,.74].map(i=>({arc:[i,.13,.03,0,360],width:.028,weight:1.3})),H3={id:"stove",label:"Stove",family:"home",keywords:["stove","stoves","stovetop","cooktop","burner","burners","hob"],weak:["kitchen"],except:["back burner"],outline:[{line:O(.05,.04,.95,.95,.07),width:.045},{line:[[.05,.22],[.95,.22]],width:.028},...r6,...s6],motion:{kind:"signal",parts:["burner1","burner2","burner3","burner4"],seconds:3.6,low:.35}};var Y3={id:"submarine",label:"Submarine",family:"travel",keywords:["submarine","submarines","periscope","underwater"],outline:[{arc:[.54,.34,.42,0,360],ry:.2,width:.045},{line:[[.42,.53],[.45,.7],[.66,.7],[.69,.52]],width:.04},{line:[[.56,.7],[.56,.9],[.68,.9]],width:.04},...[.36,.55,.74].map(i=>({arc:[i,.36,.055,0,360],width:.028,weight:1.2})),{fill:[[.12,.34],[.03,.5],[.08,.5],[.12,.34]],weight:1.4,part:"screw"},{line:[[.12,.34],[.03,.48],[.09,.51],[.12,.34],[.09,.17],[.03,.2],[.12,.34]],width:.026,part:"screw"},{arc:[.27,.66,.035,0,360],width:.02,part:"bubble1"},{arc:[.18,.76,.045,0,360],width:.02,part:"bubble2"},{arc:[.3,.88,.03,0,360],width:.02,part:"bubble3"},{fill:T(.68,.9,.03),weight:1.4}],motion:[{kind:"fall",parts:["bubble3","bubble2","bubble1"],seconds:3,distance:-.08},{kind:"pulse",part:"screw",centre:[.12,.34],seconds:.7,amount:.12},{kind:"bob",seconds:4,y:.02}]};var W3={id:"suitcase",label:"Suitcase",family:"travel",keywords:["suitcase","suitcases","luggage","baggage","vacations","pack your bags","packing list","carry-on"],weak:["trip","travel","packing"],outline:[{line:O(.19,.11,.81,.7,.07),width:.045},{line:[[.36,.7],[.36,.95],[.64,.95],[.64,.7]],width:.036},...[.34,.5,.66].map(i=>({line:[[i,.21],[i,.6]],width:.028})),...[.3,.7].map(i=>({fill:T(i,.055,.042),weight:1.6}))],motion:{kind:"rock",seconds:2.8,degrees:9}};var o6=Array.from({length:10},(i,e)=>({line:[I([.5,.5],.31,e*36),I([.5,.5],.46,e*36)],width:.04,part:"rays"})),q3={id:"sun",label:"Sun",family:"weather",keywords:["sunny","sunshine"],weak:["weather","forecast","clear"],outline:[{arc:[.5,.5,.21,0,360],width:.06,weight:1.3},...o6],motion:{kind:"pulse",part:"rays",seconds:2.4,amount:.07}};var a6=[18,54,90,126,162].map(i=>({line:[I([.5,.36],.31,i),I([.5,.36],.46,i)],width:.04,part:"sun"})),$3={id:"sunrise",label:"Sunrise",family:"time",keywords:["sunrise"],weak:["morning","today","early"],outline:[{arc:[.5,.36,.22,0,180],width:.055,weight:1.2,part:"sun"},...a6,{line:[[.02,.33],[.98,.33]],width:.035},{line:[[.18,.22],[.82,.22]],width:.03},{line:[[.34,.11],[.66,.11]],width:.03}],motion:{kind:"grow",parts:["sun"],base:.36,seconds:5}};var ah=[.5,.4],l6=[15,45,135,165].map(i=>({line:[I(ah,.32,i),I(ah,.45,i)],width:.04})),oh=(i,e,t)=>({line:Array.from({length:41},(n,r)=>{let s=e+(t-e)*r/40;return[s,i+.025*Math.cos((s-.5)/.24*2*Math.PI)]}),width:.036,part:"water"}),Z3={id:"sunset",label:"Sunset",family:"time",keywords:["sunset","sunsets","sundown","dusk","twilight","golden hour"],weak:["evening"],outline:[{arc:[...ah,.23,0,180],width:.052,weight:1.2},...l6,{line:[[.5,.97],[.5,.73]],width:.042,part:"arrow"},{line:[[.41,.81],[.5,.72],[.59,.81]],width:.042,part:"arrow"},oh(.34,.03,.97),oh(.21,.15,.85),oh(.09,.29,.71)],motion:[{kind:"shift",part:"arrow",seconds:2.4,y:-.05},{kind:"bob",part:"water",seconds:4,x:.03}]};var c6=[.2,.31,.67,.78].map(i=>({line:[[i+.05,.71],[i+.01,.62],[i-.02,.53]],width:.026})),J3={id:"sushi",label:"Sushi",family:"home",keywords:["sushi","sushi roll","sushi rolls","sashimi","chopsticks"],outline:[...W([[.39,.78],[.3,.77],[.21,.74],[.13,.68],[.07,.58],[.04,.47],[.05,.43],[.1,.42],[.22,.45],[.39,.47]],{width:.045}),...c6,...W([[.13,.42],[.11,.33],[.13,.25],[.19,.2],[.39,.2]],{width:.042}),{line:O(.39,.17,.61,.82,.03),width:.045},{line:[[.21,.33],[.25,.35]],width:.026},{line:[[.31,.27],[.34,.3]],width:.026},{line:[[.67,.35],[.71,.33]],width:.026},{line:[[.76,.28],[.8,.3]],width:.026}],motion:{kind:"bob",seconds:3,y:.035}};var h6=i=>Array.from({length:49},(e,t)=>[.04+t/48*.92,i+.035*Math.cos(t/48*Math.PI*6)]),K3={id:"swimmer",label:"Swimmer",family:"good news",keywords:["swim","swimming"],outline:[{arc:[.76,.55,.095,0,360],width:.045},{line:[[.08,.42],[.34,.49],[.58,.58]],width:.06},{line:[[.58,.58],[.4,.79],[.68,.87]],width:.06},...[.29,.14].map((i,e)=>({line:h6(i),width:.042,part:`wave${e+1}`}))],motion:[{kind:"bob",part:"wave1",seconds:2.6,x:.03},{kind:"bob",part:"wave2",seconds:3.4,x:-.03}]};var d6=3.2,va=(i,e)=>[[.7,i],[.95,e],[2.2,e],[2.45,i]],j3={id:"switch",label:"Light switch",family:"home",keywords:["light switch","light switches","wall switch","wall switches","smart switch","smart switches","switch is on","switch is off","switch is now on","switch is now off","switches are on","switches are off","switches are now on","switches are now off"],weak:["switch"],outline:[{line:O(.2,.03,.8,.97,.06),width:.045},{fill:T(.5,.88,.025),weight:2},{fill:T(.5,.12,.025),weight:2},{line:[[.35,.21],[.65,.21],[.65,.79],[.35,.79],[.35,.21]],width:.03},{fill:[[.39,.52],[.61,.52],[.61,.75],[.39,.75]],weight:1.5,part:"on"},{fill:[[.39,.25],[.61,.25],[.61,.48],[.39,.48]],weight:1.5,part:"off"}],motion:{kind:"acts",seconds:d6,acts:{on:{high:va(1,.7),glow:va(1,.15),pivot:[.5,.5]},off:{high:va(.7,1),glow:va(.15,1),pivot:[.5,.5]}}}};var lh=[.5,.5],Q3=.38,e_=i=>{let e=I(lh,Q3,i);return[{arc:[...lh,Q3,i+142,i],width:.055,part:"arrows"},{line:[I(e,.2,i+58),e,I(e,.2,i+148)],width:.055,part:"arrows"}]},t_={id:"sync",label:"Sync",family:"data",keywords:["syncing","refresh","refreshed","refreshing","reload","reloaded","reloading","updating"],weak:["update","updated","updates"],outline:[...e_(15),...e_(195)],motion:{kind:"hands",pivot:lh,turns:{arrows:3}}};var i_=Math.SQRT1_2,bt=(i,e)=>[.5+(i-e)*i_,.5+(i+e)*i_],u6=[-.17,-.07,.03].map(i=>({line:[bt(i,.12),bt(i,.04)],width:.024})),n_={id:"syringe",label:"Syringe",family:"home",keywords:["vaccine","vaccines","vaccination","flu shot","booster shot","insulin","injection","syringe"],outline:[{line:[bt(-.28,-.12),bt(.22,-.12),bt(.22,.12),bt(-.28,.12),bt(-.28,-.12)],width:.042},{line:[bt(.22,-.19),bt(.22,.19)],width:.045},{line:[bt(-.28,-.05),bt(-.36,-.04),bt(-.36,.04),bt(-.28,.05)],width:.03},{line:[bt(-.36,0),bt(-.63,0)],width:.024,weight:1.4},...u6,{line:[bt(.12,-.11),bt(.12,.11)],width:.045,part:"plunger"},{line:[bt(.12,0),bt(.5,0)],width:.042,part:"plunger"},{line:[bt(.5,-.12),bt(.5,.12)],width:.05,part:"plunger"}],motion:{kind:"shift",part:"plunger",seconds:3.4,x:-.13,y:-.13}};var ch=[.77,.58],s_=[[{line:O(.1,.52,.59,.75,.02),width:.018},...[.05,.1,.07,.14,.11].map((i,e)=>({line:[[.18+e*.083,.55],[.18+e*.083,.55+i]],width:.04,weight:1.4}))],[{line:O(.64,.52,.9,.75,.02),width:.018},{arc:[...ch,.09,180,0],width:.026,weight:1.3},{line:[ch,I(ch,.075,55)],width:.02,weight:1.4}],...[.68,.39,.1].map(i=>[{fill:[[i,.25],[i+.22,.25],[i+.22,.47],[i,.47]],weight:.9}])],r_=s_.map((i,e)=>`tile${e+1}`),o_={id:"tablet",label:"Tablet",family:"home",keywords:["tablet","tablets","kiosk","wall tablet","dashboard","dashboards"],outline:[{line:O(.02,.17,.98,.83,.05),width:.045,weight:1.2},...s_.flatMap((i,e)=>i.map(t=>({...t,part:r_[e]})))],motion:{kind:"signal",parts:r_,seconds:4,low:.35}};var a_=[.5,.25],p6=[34,62,90,118,146].map(i=>({arc:[...I(a_,.4,i),.115,i-100,i+100],width:.034})),f6=[[.33,.36],[.5,.49],[.66,.35]].map(([i,e])=>({line:[[i-.025,e],[i+.025,e+.015]],width:.026})),l_={id:"taco",label:"Taco",family:"home",keywords:["taco","tacos","taco night","taco tuesday","burrito","burritos"],outline:[{arc:[...a_,.41,0,180],width:.045},{line:[[.09,.25],[.1,.21],[.14,.19],[.86,.19],[.9,.21],[.91,.25]],width:.045},...p6,...f6],motion:{kind:"rock",seconds:3.2,degrees:10}};var m6=[.71,.78,.85,.92].map((i,e)=>({line:[[i,.29],[i,e%2?.2:.235]],width:.02,part:"tape"})),c_={id:"tape-measure",label:"Tape measure",family:"tools",keywords:["tape measure","measuring tape","measurement","measurements","square feet","square footage"],weak:["measure","measured","dimensions"],outline:[{line:[[.03,.15],[.64,.15],[.64,.56]],width:.048},{arc:[.335,.56,.305,0,180],width:.048},{line:[[.03,.56],[.03,.15]],width:.048},{arc:[.335,.53,.16,0,360],width:.035},{line:[[.64,.29],[.97,.29],[.97,.08]],width:.036,part:"tape"},{line:[[.64,.15],[.97,.15]],width:.03,part:"tape"},...m6],motion:{kind:"shift",part:"tape",seconds:2.8,x:-.12}};var h_={id:"target",label:"Target",family:"good news",keywords:["your goal","goals","on target","bullseye","step goal","daily goal"],weak:["target","goal","aim"],outline:[{arc:[.44,.44,.41,0,360],width:.05},{arc:[.44,.44,.25,0,360],width:.045},{fill:T(.44,.44,.085),weight:1.2},{line:[[.44,.44],[.84,.84]],width:.04,weight:1.6,part:"arrow"},{line:[[.84,.84],[.84,.97],[.72,.85],[.72,.72],[.85,.72],[.97,.84],[.84,.84]],width:.03,weight:1.4,part:"arrow"}],motion:{kind:"shift",part:"arrow",seconds:2.6,x:.03,y:.03}};var g6=[[[.29,.92],[.39,.92]],[[.34,.92],[.34,.81]],[[.42,.81],[.47,.92],[.52,.81]],[[.44,.845],[.5,.845]],[[.55,.92],[.64,.81]],[[.64,.92],[.55,.81]],[[.7,.92],[.7,.81]]],d_={id:"taxi",label:"Taxi",family:"travel",keywords:["taxi","taxis","cab ride","uber","lyft","rideshare","ride share"],outline:[{line:O(.23,.755,.77,.975,.03),width:.028,part:"sign"},...g6.map(i=>({line:i,width:.022,weight:1.5,part:"sign"})),{line:[[.17,.46],[.27,.7],[.73,.7],[.83,.46]],width:.042},{line:O(.07,.17,.93,.46,.07),width:.045},...[.22,.78].map(i=>({arc:[i,.33,.06,0,360],width:.032,weight:1.2})),...[.37,.3].map(i=>({line:[[.38,i],[.62,i]],width:.024})),...W([[.13,.17],[.13,.05],[.28,.05],[.28,.17]],{width:.04}),...W([[.2,.54],[.07,.56],[.07,.63],[.17,.63]],{width:.026})],motion:[{kind:"signal",parts:["sign"],seconds:2.4,low:.35},{kind:"bob",seconds:1.8,y:.012}]};var u_={id:"teapot",label:"Teapot",family:"home",keywords:["tea","cup of tea","teapot","kettle","iced tea","green tea"],outline:[{arc:[.52,.4,.29,118,422],ry:.27,width:.045},{line:[[.38,.1],[.66,.1]],width:.042},{line:[[.35,.64],[.69,.64]],width:.036},{arc:[.52,.64,.15,0,180],ry:.11,width:.036},{arc:[.52,.8,.045,0,360],width:.032},{line:[[.24,.46],[.17,.5],[.13,.58],[.1,.68],[.03,.7]],width:.038},{line:[[.29,.24],[.17,.29],[.08,.42],[.05,.56],[.03,.7]],width:.038},{line:[[.77,.54],[.84,.6],[.91,.58],[.95,.5],[.94,.39],[.88,.3],[.78,.26]],width:.042}],motion:{kind:"rock",seconds:3.4,degrees:13}};var p_=i=>{let e=n=>.5+i*n,t=(n,r)=>i===1?[n,r]:[180-n,180-r];return[{arc:[e(.19),.88,.09,...t(-55,170)],width:.04},{fill:T(e(.085),.74,.026),weight:2},{line:[[e(.17),.5],[e(.25),.485],[e(.32),.44],[e(.365),.385],[e(.375),.335],[e(.35),.3],[e(.31),.3],[e(.24),.35]],width:.04},{arc:[e(.23),.14,.115,0,360],width:.04},{fill:T(e(.23),.14,.04),weight:1.2}]},f_={id:"teddy-bear",label:"Teddy bear",family:"home",keywords:["teddy bear","teddy bears","teddy","stuffed animal","stuffed animals","toys","toy box","playroom"],outline:[{arc:[.5,.71,.225,0,360],ry:.205,width:.044,weight:1.2},...p_(1),...p_(-1),{arc:[.5,.635,.085,0,360],ry:.065,width:.026},{fill:T(.5,.66,.027),weight:1.8},{arc:[.5,.3,.235,58,-20],ry:.24,width:.042},{arc:[.5,.3,.235,122,200],ry:.24,width:.042},{arc:[.5,.3,.235,242,298],ry:.24,width:.042}],motion:{kind:"rock",seconds:2.8,degrees:8}};var[hh,dh,m_]=[.33,.25,Math.SQRT1_2],xi=(i,e)=>[.36-(i-e)*m_,.64+(i+e)*m_],w6=Array.from({length:37},(i,e)=>{let t=e*Math.PI/18;return xi(hh*Math.cos(t),dh*Math.sin(t))}),y6=[-.15,-.05,.05,.15].flatMap(i=>{let e=hh*Math.sqrt(1-(i/dh)**2),t=dh*Math.sqrt(1-(i*1.4/hh)**2);return[{line:[xi(-e,i),xi(e,i)],width:.012},{line:[xi(i*1.4,-t),xi(i*1.4,t)],width:.012}]}),g_={id:"tennis",label:"Tennis",family:"good news",keywords:["tennis","tennis match","tennis court","tennis ball","tennis racket","wimbledon","pickleball"],outline:[{line:w6,width:.042},...y6,{line:[xi(-.29,.12),xi(-.45,0),xi(-.29,-.12)],width:.032},{line:[xi(-.45,0),xi(-.76,0)],width:.07,weight:1.6},{arc:[.83,.78,.11,0,360],width:.034,part:"ball"},{arc:[.94,.89,.12,185,265],width:.02,part:"ball"}],motion:[{kind:"shift",part:"ball",seconds:1.8,x:-.08,y:-.04},{kind:"rock",seconds:3.6,degrees:6}]};var w_={id:"tent",label:"Tent",family:"travel",keywords:["tent","tents","camping","campsite","campground","camping trip","sleeping bag"],outline:[{line:[[.06,.14],[.4,.87]],width:.046},{line:[[.32,.87],[.66,.14]],width:.046},{line:[[.36,.785],[.74,.7],[.96,.14]],width:.044},{line:[[.02,.14],[.98,.14]],width:.042},{line:[[.36,.6],[.24,.14]],width:.034},{line:[[.36,.6],[.41,.36],[.48,.14]],width:.034},{line:[[.36,.6],[.36,.14]],width:.022}],motion:{kind:"sway",seconds:6,degrees:30}};var _6=[.46,.56,.66,.76,.86].map((i,e)=>({line:[[.68,i],[e%2?.76:.82,i]],width:.022})),[uh,y_]=[.3,.68],__={id:"thermometer",label:"Thermometer",family:"weather",keywords:["temperature","degrees","thermostat"],weak:["heat","cooling","warm"],outline:[{arc:[.48,.2,.18,124,416],width:.035},{arc:[.48,.88,.1,0,180],width:.035},{line:[[.38,.88],[.38,.35]],width:.035},{line:[[.58,.88],[.58,.35]],width:.035},{fill:T(.48,.2,.11)},..._6,{fill:[[.45,uh],[.45,y_],[.51,y_],[.51,uh]],weight:1.5,part:"level"}],motion:{kind:"acts",seconds:4.4,acts:{level:{high:[[.2,.3],[2,1],[2.6,1],[4.2,.3]],pivot:[.48,uh]}}}};var ph=[.5,.5],b6=Array.from({length:13},(i,e)=>({line:[I(ph,.3,225-e*22.5),I(ph,.37,225-e*22.5)],width:.022})),b_={id:"thermostat",label:"Thermostat",family:"home",keywords:["thermostats","smart thermostat","thermostat schedule","set point","setpoint","heating schedule","heat mode","cool mode"],outline:[{arc:[...ph,.47,0,360],width:.05},...b6,{line:[[.39,.55],[.5,.66],[.61,.55]],width:.045,part:"warmer"},{line:[[.39,.45],[.5,.34],[.61,.45]],width:.045,part:"cooler"},{fill:T(.5,.17,.03)}],motion:{kind:"signal",parts:["warmer","cooler"],seconds:3,low:.3}};var x6=Array.from({length:81},(i,e)=>{let t=e/80*Math.PI*2,n=1+.2*Math.abs(Math.sin(t*8/2))**.8;return[.53+.36*n*Math.cos(t),.63+.27*n*Math.sin(t)]}),x_={id:"thought-bubble",label:"Thought bubble",family:"data",keywords:["thinking","let me think","thought about","thinking about","wondering","imagine","dream","dreams"],weak:["idea","ideas"],outline:[{line:x6,width:.05,part:"cloud"},{arc:[.24,.22,.075,0,360],width:.04,weight:1.4,part:"puff2"},{arc:[.1,.07,.04,0,360],width:.032,weight:1.6,part:"puff1"}],motion:{kind:"signal",parts:["puff1","puff2","cloud"],seconds:3.2,low:.35}};var Sa=[[.68,.34],[.92,.5],[.9,.14]],v_={id:"thread",label:"Thread",family:"home",keywords:["thread border router","thread network","thread devices","over thread"],weak:["thread"],outline:[{line:O(.03,.82,.53,.95,.03),width:.035},{line:O(.03,.05,.53,.18,.03),width:.035},{line:[[.1,.8],[.08,.5],[.1,.2]],width:.03},{line:[[.46,.8],[.48,.5],[.46,.2]],width:.03},...[.68,.56,.44,.32].map(i=>({line:[[.09,i-.03],[.47,i+.05]],width:.026})),{line:[[.47,.62],[.53,.66],[.59,.66],[.63,.61],[.63,.54],[.61,.47],[.62,.4],Sa[0]],width:.026},{line:[...Sa,Sa[0]],width:.022},...Sa.map(([i,e],t)=>({fill:T(i,e,.065),weight:2.2,part:`node${t+1}`}))],motion:{kind:"signal",parts:["node1","node2","node3"],seconds:3,low:.25}};var S_=[.47,.59,.71,.83],M_={id:"thumbs-down",label:"Thumbs down",family:"warning",keywords:["thumbs down","bad idea","terrible idea","bad reviews"],except:["not a bad idea"],outline:[{line:O(.05,.4,.23,.9,.03),width:.04},{line:[[.23,.45],[.34,.43],[.44,.26],[.45,.11],[.5,.06],[.57,.07],[.62,.14],[.62,.26],[.58,.41],[.87,.41]],width:.042},...S_.map(i=>({arc:[.87,i,.06,-90,90],width:.042})),...S_.slice(1).map(i=>({line:[[.64,i-.06],[.87,i-.06]],width:.028})),{line:[[.87,.89],[.4,.89],[.23,.84]],width:.042}],motion:{kind:"shift",seconds:2.4,y:-.05}};var A_=[.53,.41,.29,.17],T_={id:"thumbs-up",label:"Thumbs up",family:"good news",keywords:["thumbs up","sounds good","good job","great job","nice work","you got it"],outline:[{line:O(.05,.1,.23,.6,.03),width:.04},{line:[[.23,.55],[.34,.57],[.44,.74],[.45,.89],[.5,.94],[.57,.93],[.62,.86],[.62,.74],[.58,.59],[.87,.59]],width:.042},...A_.map(i=>({arc:[.87,i,.06,-90,90],width:.042})),...A_.slice(1).map(i=>({line:[[.64,i+.06],[.87,i+.06]],width:.028})),{line:[[.87,.11],[.4,.11],[.23,.16]],width:.042}],motion:{kind:"shift",seconds:2.4,y:.05}};var v6=18,Hi=(i,e)=>I([.5,.5],Math.hypot(i,e),Math.atan2(e,i)*180/Math.PI+v6),[zn,Ms,S6]=[.43,.235,.075],E_=(i,e)=>Array.from({length:9},(t,n)=>{let[r,s]=I([0,0],S6,e+n*22.5);return Hi(i+r,s)}),P_=.17,M6=Array.from({length:11},(i,e)=>{let[t,n]=I([0,0],e%2?.055:.13,90+e*36);return Hi(-.12+t,n-.005)}),R_={id:"ticket",label:"Ticket",family:"travel",keywords:["ticket","tickets","concert","concerts","movie tickets","concert tickets","raffle","lottery ticket","box office"],except:["support ticket"],outline:[{line:[Hi(-zn,Ms),Hi(zn,Ms),...E_(zn,90),Hi(zn,-Ms),Hi(-zn,-Ms),...E_(-zn,-90),Hi(-zn,Ms)],width:.045,weight:1.3},...[.15,.05,-.05,-.15].map(i=>({line:[Hi(P_,i+.025),Hi(P_,i-.025)],width:.028})),{line:M6,width:.03}],motion:{kind:"rock",seconds:3,degrees:8}};var C_={id:"toilet",label:"Toilet",family:"home",keywords:["toilet","toilets","toilet seat","flush","flushed","flushing","restroom"],except:["toilet paper"],outline:[{line:[[.13,.86],[.16,.5],[.38,.5],[.38,.86]],width:.045},{line:[[.09,.89],[.42,.89]],width:.06},{line:[[.25,.76],[.33,.76]],width:.035},{line:O(.36,.46,.93,.54,.035),width:.035},{line:[[.88,.46],[.86,.36],[.79,.28],[.7,.23],[.67,.17],[.7,.07],[.28,.07],[.3,.2],[.27,.34],[.2,.5]],width:.05}],motion:{kind:"sway",seconds:7,degrees:28},depth:.16};var k_={id:"toolbox",label:"Toolbox",family:"tools",keywords:["toolbox","tool box","toolkit","tool kit","tool chest","power tools","hand tools"],outline:[{line:[[.04,.52],[.04,.09],[.96,.09],[.96,.52]],width:.045},{line:[[.04,.52],[.96,.52]],width:.035},{line:O(.2,.42,.32,.6,.02),width:.03},{line:O(.68,.42,.8,.6,.02),width:.03},{line:[[.04,.52],[.04,.62],[.14,.74],[.86,.74],[.96,.62],[.96,.52]],width:.045,part:"lid"},{line:[[.32,.74],[.32,.87],[.36,.91],[.64,.91],[.68,.87],[.68,.74]],width:.05,part:"lid"}],motion:{kind:"shift",part:"lid",seconds:3.4,y:.08}};var A6=[[.5,.85],[.33,.93],[.16,.85],[.11,.66],[.18,.46],[.23,.24],[.31,.06],[.39,.2],[.5,.4],[.61,.2],[.69,.06],[.77,.24],[.82,.46],[.89,.66],[.84,.85],[.67,.93]],T6=i=>{let e=i.length,t=i.flatMap((n,r)=>{let[s,o,a]=[i[(r+e-1)%e],i[(r+1)%e],i[(r+2)%e]],l=(c,h)=>.5*(2*n[c]+(o[c]-s[c])*h+(2*s[c]-5*n[c]+4*o[c]-a[c])*h**2+(3*n[c]-s[c]-3*o[c]+a[c])*h**3);return[0,.25,.5,.75].map(c=>[l(0,c),l(1,c)])});return[...t,t[0]]},I_={id:"tooth",label:"Tooth",family:"home",keywords:["tooth","teeth","dentist","dental","orthodontist","toothache"],outline:[{line:T6(A6),width:.048},{arc:[.36,.68,.13,95,185],width:.032}],motion:{kind:"rock",seconds:3,degrees:9}};var E6=[[.5,.88,.44],[.53,.72,.34],[.55,.57,.25],[.52,.43,.175],[.47,.3,.115],[.44,.18,.07]].map(([i,e,t],n)=>({arc:[i,e,t,n?180:0,360],ry:t*.22,width:.045-n*.003,part:n%2?"odd":"even"})),L_={id:"tornado",label:"Tornado",family:"weather",keywords:["tornado","tornadoes","tornado warning","tornado watch","twister","funnel cloud","whirlwind"],outline:[...E6,{line:[[.44,.15],[.42,.05]],width:.035,part:"even"},{line:[[.24,.05],[.33,.1]],width:.028},{line:[[.62,.05],[.53,.1]],width:.028}],motion:[{kind:"bob",part:"odd",seconds:1.5,x:.035},{kind:"bob",part:"even",seconds:1.5,x:-.035}]};var D_=[[.28,.31,.25,12],[.82,.2,.14,8]].map(([i,e,t,n],r)=>{let s=`wheel${r+1}`,o=[i,e],a=[{arc:[i,e,t-.02,0,360],width:.04,weight:1.2},{arc:[i,e,t*.42,0,360],width:.026},...Array.from({length:n},(l,c)=>{let h=c*360/n;return{line:[I(o,t-.02,h),I(o,t+.025,h-6)],width:.03,part:s}}),{line:[I(o,t*.42,45),I(o,t*.42,225)],width:.018,part:s}];return{centre:o,part:s,pieces:a}}),N_={id:"tractor",label:"Tractor",family:"travel",keywords:["tractor","tractors","farm","farms","farmer","farmers","harvest"],outline:[...D_.flatMap(({pieces:i})=>i),{line:[[.12,.9],[.58,.9]],width:.045},{line:[[.18,.9],[.18,.61]],width:.034},{arc:[.28,.31,.32,40,122],width:.036},{line:[[.51,.9],[.56,.59]],width:.034},{line:[[.5,.59],[.9,.57],[.94,.52],[.94,.39]],width:.042},{line:[[.55,.3],[.64,.3]],width:.042},...[.48,.41].map(i=>({line:[[.7,i],[.86,i]],width:.02})),{line:[[.76,.58],[.76,.76]],width:.036},{fill:T(.78,.83,.028),weight:1.6,part:"puff1"},{fill:T(.84,.9,.036),weight:1.3,part:"puff2"}],motion:[{kind:"hands",pivot:[.5,.3],turns:{wheel1:7,wheel2:4},pivots:Object.fromEntries(D_.map(({part:i,centre:e})=>[i,e]))},{kind:"signal",parts:["puff1","puff2"],seconds:1.4,low:.15}]};var U_=[.8,.54,.28].map((i,e)=>({y:i,part:`lamp${e+1}`})),O_={id:"traffic-light",label:"Traffic light",family:"travel",keywords:["traffic light","traffic lights","stoplight","stop light","red light","green light","yellow light"],outline:[{line:O(.32,.12,.68,.97,.07),width:.042},...U_.flatMap(({y:i,part:e})=>[{arc:[.5,i,.095,0,360],width:.028,part:e},{fill:T(.5,i,.065),weight:.8,part:e},...W([[.32,i+.07],[.17,i+.07],[.22,i-.05],[.32,i-.07]],{width:.026})]),{line:[[.5,.12],[.5,.02]],width:.06}],motion:{kind:"signal",parts:U_.map(({part:i})=>i),seconds:4.2,low:.2}};var fh=[[.21,.2,.14],[.52,.16,.1],[.76,.16,.1]].map(([i,e,t],n)=>{let r=`wheel${n+1}`,s=[i,e],o=[{arc:[i,e,t,0,360],width:.035,weight:1.2},...[0,60,120].map(a=>({line:[I(s,t-.03,a),I(s,t-.03,a+180)],width:.015,part:r}))];return{centre:s,part:r,pieces:o}}),F_={id:"train",label:"Train",family:"travel",keywords:["train","trains","railway","railroad","train station","subway","locomotive"],except:["train of thought","train for","train your","to train"],outline:[{line:[[.06,.34],[.06,.74],[.38,.74],[.38,.32]],width:.04},{line:[[.02,.76],[.43,.76]],width:.045},{line:[[.13,.5],[.13,.65],[.3,.65],[.3,.5],[.13,.5]],width:.022},{line:[[.38,.6],[.84,.6],[.88,.54],[.88,.32],[.38,.32]],width:.04},{line:[[.88,.32],[.98,.08],[.88,.08]],width:.03},{line:[[.7,.6],[.67,.78],[.83,.78],[.8,.6]],width:.035},{arc:[.54,.6,.055,0,180],width:.028},...fh.flatMap(({pieces:i})=>i),{fill:T(.72,.86,.035),weight:1.4,part:"puff1"},{fill:T(.62,.91,.045),weight:1.2,part:"puff2"},{fill:T(.48,.93,.055),part:"puff3"}],motion:[{kind:"hands",pivot:[.5,.16],turns:Object.fromEntries(fh.map(({part:i})=>[i,2.4])),pivots:Object.fromEntries(fh.map(({part:i,centre:e})=>[i,e]))},{kind:"signal",parts:["puff1","puff2","puff3"],seconds:1.8,low:.2}]};var B_={id:"trash-can",label:"Trash can",family:"home",keywords:["trash","trash can","trash cans","garbage","garbage can","rubbish","bin day","wastebasket"],outline:[{line:[[.12,.79],[.88,.79]],width:.06,part:"lid"},{line:[[.38,.79],[.38,.9],[.62,.9],[.62,.79]],width:.045,part:"lid"},{line:[[.19,.7],[.26,.05],[.74,.05],[.81,.7],[.19,.7]],width:.05},...[[.36,.385],[.5,.5],[.64,.615]].map(([i,e])=>({line:[[i,.58],[e,.17]],width:.036}))],motion:{kind:"shift",part:"lid",seconds:2.6,y:.07}};var P6=[.5,.63],R6=Array.from({length:7},(i,e)=>{let t=90+e*360/7;return{arc:[...I(P6,.235,t),.13,t-78,t+78],width:.045}}),z_={id:"tree",label:"Tree",family:"home",keywords:["tree","trees","orchard","oak"],except:["family tree","tree topper"],outline:[...R6,...W([[.44,.29],[.43,.13],[.35,.04]],{width:.042}),{line:[[.5,.36],[.5,.62]],width:.028},{line:[[.38,.6],[.5,.46],[.62,.66]],width:.028},{line:[[.16,.04],[.84,.04]],width:.035}],motion:{kind:"rock",seconds:4.6,degrees:4}};var G_={id:"trophy",label:"Trophy",family:"good news",keywords:["won","winner","champion","new record"],weak:["win","record"],except:["record high","record highs","record low","record lows","new record high","new record low"],outline:[{line:[[.24,.93],[.76,.93]],width:.045},{arc:[.5,.93,.26,180,360],ry:.5,width:.045},...W([[.25,.85],[.08,.85],[.07,.72],[.14,.61],[.29,.58]],{width:.035}),{line:[[.5,.43],[.5,.22]],width:.07},{line:[[.34,.2],[.66,.2]],width:.035},{line:[[.27,.07],[.27,.13],[.73,.13],[.73,.07],[.27,.07]],width:.03}],motion:{kind:"sway",seconds:7,degrees:28}};var mh=[[.15,.25],[.37,.25],[.82,.25]].map((i,e)=>{let t=`wheel${e+1}`,n=[{arc:[...i,.088,0,360],width:.036,weight:1.2},...[0,60,120].map(r=>({line:[I(i,.055,r),I(i,.055,r+180)],width:.014,part:t}))];return{centre:i,part:t,pieces:n}}),V_={id:"truck",label:"Truck",family:"travel",keywords:["truck","trucks","pickup truck","delivery truck","moving truck","garbage truck","delivery van"],outline:[{line:[[.02,.36],[.02,.84],[.6,.84],[.6,.36],[.02,.36]],width:.042},{line:[[.6,.36],[.98,.36],[.98,.52],[.92,.56],[.84,.72],[.66,.72],[.66,.36]],width:.04},{line:[[.73,.55],[.73,.65],[.81,.65],[.86,.55],[.73,.55]],width:.022},...[.17,.31,.45].map(i=>({line:[[i,.44],[i,.76]],width:.018,weight:.8})),...mh.flatMap(({pieces:i})=>i)],motion:[{kind:"hands",pivot:[.5,.25],turns:Object.fromEntries(mh.map(({part:i})=>[i,2.4])),pivots:Object.fromEntries(mh.map(({part:i,centre:e})=>[i,e]))},{kind:"bob",seconds:1.8,y:.012}]};var X_=[.36,.47,.58],H_=[[.12,.03],[.62,.035],[.74,.055],[.83,.095],[.9,.16],[.94,.25]],cn=.56,Y_={id:"trumpet",label:"Trumpet",family:"media",keywords:["trumpet","trumpets","trumpeter","trombone","brass band","marching band","fanfare","saxophone"],outline:[{line:H_.map(([i,e])=>[i,cn+e]),width:.036},{line:H_.map(([i,e])=>[i,cn-e]),width:.036},{arc:[.94,cn,.035,0,360],ry:.25,width:.036},{line:[[.12,cn+.03],[.04,cn+.06],[.04,cn-.06],[.12,cn-.03]],width:.036},{line:O(.2,.27,.74,cn-.03,.12),width:.036},...X_.flatMap((i,e)=>[{line:[[i,.68],[i,.2]],width:.05},{line:[[i,.68],[i,.78]],width:.022,part:`button${e+1}`},{line:[[i-.03,.79],[i+.03,.79]],width:.036,part:`button${e+1}`}])],motion:X_.map((i,e)=>({kind:"shift",part:`button${e+1}`,seconds:[1.1,1.6,.8][e],y:-.06}))};var W_=[.5,.45],C6=i=>({line:[[.24,-8],[.38,-13],[.45,-11],[.485,-5],[.485,5],[.45,11],[.38,13],[.24,8]].map(([e,t])=>I(W_,e,i+t)),width:.032,part:"tail"}),q_={id:"turkey",label:"Turkey",family:"home",keywords:["turkey","turkeys","thanksgiving","thanksgiving dinner","roast turkey"],except:["turkey sandwich","cold turkey","in turkey","to turkey"],outline:[...[-15,15,45,75,105,135,165,195].map(C6),...W([[.5,.7],[.44,.685],[.4,.64],[.395,.58],[.42,.51],[.36,.46],[.3,.38],[.285,.28],[.32,.19],[.4,.14],[.5,.125]],{width:.042}),{fill:T(.46,.635,.019),weight:4},{fill:T(.54,.635,.019),weight:4},{fill:[[.455,.59],[.545,.59],[.5,.52]],weight:3},{line:[[.52,.53],[.55,.47],[.52,.42],[.5,.46],[.51,.53]],width:.022,weight:1.4},...W([[.36,.4],[.4,.29],[.36,.21]],{width:.026}),...W([[.43,.13],[.43,.04],[.36,.03]],{width:.03,weight:1.3})],motion:{kind:"pulse",part:"tail",centre:W_,seconds:2.4,amount:.05}};var gh=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},$_={id:"turtle",label:"Turtle",family:"home",keywords:["turtle","turtles","tortoise","tortoises"],outline:[{arc:[.44,.34,.37,0,180],ry:.42,width:.045},{line:[[.05,.34],[.83,.34]],width:.045},{line:[[.34,.42],[.27,.54],[.34,.66],[.54,.66],[.61,.54],[.54,.42],[.34,.42]],width:.026},{line:[[.27,.54],[.12,.54]],width:.022},{line:[[.61,.54],[.76,.54]],width:.022},{line:gh([[.79,.46],[.84,.57],[.93,.58],[.98,.49],[.93,.4],[.82,.35]]),width:.04,part:"head"},{fill:T(.9,.51,.024),weight:2.4,part:"head"},{line:gh([[.15,.33],[.14,.2],[.22,.17],[.31,.2],[.32,.33]]),width:.04},{line:gh([[.56,.33],[.57,.2],[.66,.17],[.74,.2],[.73,.33]]),width:.04},{line:[[.07,.34],[.01,.26],[.13,.29]],width:.03}],motion:[{kind:"shift",part:"head",seconds:3.6,x:-.04},{kind:"rock",seconds:3.2,degrees:3}]};var Z_={id:"tv",label:"Television",family:"media",keywords:["tv","television","movie","episode"],weak:["show"],outline:[{line:O(.02,.2,.98,.76,.05),width:.045},{line:O(.1,.27,.9,.69,.04),width:.018,weight:.7},{line:[[.3,.98],[.5,.78],[.7,.98]],width:.03},{line:[[.36,.18],[.28,.05]],width:.04},{line:[[.64,.18],[.72,.05]],width:.04},{line:[[.22,.05],[.78,.05]],width:.03}],motion:{kind:"pulse",seconds:2.4,amount:.05}};var k6=[.195,.5,.805].map(i=>({arc:[i,.47,.1525,180,0],ry:.07,width:.036})),J_={id:"umbrella",label:"Umbrella",family:"weather",keywords:["umbrella","umbrellas","raincoat","rain gear"],outline:[{arc:[.5,.47,.4575,0,180],ry:.44,width:.048},...k6,...W([[.5,.91],[.41,.8],[.36,.64],[.3475,.47]],{width:.026}),{line:[[.5,.91],[.5,.98]],width:.04},{line:[[.5,.54],[.5,.13]],width:.042},{arc:[.41,.13,.09,0,-180],width:.042}],motion:{kind:"rock",seconds:3.6,degrees:9}};var Ma=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},I6=[[.92,.72,.06],[.2,.92,.055]].flatMap(([i,e,t],n)=>[{line:[[i-t,e],[i+t,e]],width:.02,part:`sparkle${n+1}`},{line:[[i,e-t],[i,e+t]],width:.02,part:`sparkle${n+1}`}]),K_={id:"unicorn",label:"Unicorn",family:"home",keywords:["unicorn","unicorns"],outline:[{line:Ma([[.48,.74],[.58,.68],[.7,.52],[.83,.38],[.89,.27],[.84,.17],[.73,.17],[.65,.25],[.54,.31],[.43,.38]]),width:.042},{line:Ma([[.43,.38],[.43,.26],[.5,.14],[.57,.04]]),width:.042},{line:[[.48,.74],[.44,.89],[.36,.76]],width:.036},{line:[[.52,.74],[.82,.98],[.62,.65]],width:.034},{line:[[.6,.805],[.67,.72]],width:.02},{line:[[.67,.86],[.72,.8]],width:.02},{line:Ma([[.36,.76],[.22,.76],[.17,.65],[.08,.58],[.12,.45],[.04,.34],[.11,.22],[.08,.05]]),width:.042},{line:Ma([[.42,.72],[.31,.65],[.32,.54],[.22,.46],[.27,.34],[.19,.24],[.22,.12]]),width:.028},{fill:T(.56,.55,.032),weight:2.4},{fill:T(.81,.28,.02),weight:2.4},...I6],motion:[{kind:"rock",seconds:3.2,degrees:7},{kind:"signal",parts:["sparkle1","sparkle2"],seconds:1.8,low:.2}]};var j_={id:"usb",label:"Usb",family:"data",keywords:["usb","usb stick","usb port","usb cable","usb drive","flash drives","thumb drive","dongle"],outline:[{arc:[.5,.13,.09,0,360],width:.045},{fill:T(.5,.13,.05)},{line:[[.5,.22],[.5,.8]],width:.05},{line:[[.5,.97],[.4,.8],[.6,.8],[.5,.97]],width:.04},{line:[[.5,.28],[.24,.43],[.24,.56]],width:.045},{arc:[.24,.63,.07,0,360],width:.04},{line:[[.5,.38],[.76,.52],[.76,.64]],width:.045},{line:[[.69,.64],[.83,.64],[.83,.78],[.69,.78],[.69,.64]],width:.04}],motion:{kind:"pulse",seconds:2.8,amount:.05}};var L6=[-5,45,95].map(i=>({line:[[.84,.78],I([.84,.78],.12,i)],width:.024})),Q_={id:"vacuum",label:"Robot vacuum",family:"home",keywords:["vacuum","vacuuming","robot vacuum"],outline:[{arc:[.5,.47,.4,0,360],width:.045},{arc:[.5,.47,.475,55,150],width:.05,weight:1.2},{arc:[.5,.4,.14,0,360],width:.032},{fill:T(.5,.4,.05),weight:1.8},{line:[[.17,.68],[.83,.68]],width:.03},...L6],motion:[{kind:"rock",seconds:5,degrees:38},{kind:"bob",seconds:3.4,x:.05}]};var Aa=[.5,.74],eb={id:"valve",label:"Valve",family:"home",keywords:["valve","valves","shutoff","water main","water valve"],outline:[{line:[[.09,.32],[.32,.32],[.4,.42],[.6,.42],[.68,.32],[.91,.32]],width:.04},{line:[[.09,.12],[.32,.12],[.4,.03],[.6,.03],[.68,.12],[.91,.12]],width:.04},{line:[[.05,.04],[.05,.4]],width:.06},{line:[[.95,.04],[.95,.4]],width:.06},{line:[[.5,.43],[.5,.5]],width:.07},{arc:[...Aa,.22,0,360],width:.05,part:"wheel"},...[0,60,120].map(i=>({line:[I(Aa,.2,i),I(Aa,.2,i+180)],width:.03,part:"wheel"})),{fill:T(.5,.74,.055),weight:1.8,part:"wheel"}],motion:{kind:"acts",seconds:5,acts:{wheel:{turn:[[.2,0],[2,-200],[2.7,-200],[4.6,0]],pivot:Aa}}}};var ib=i=>i.flatMap((e,t)=>{let n=i[t+1];if(!n)return[e];let r=i[t-1]??e,s=i[t+2]??n;return[0,.25,.5,.75].map(o=>{let a=l=>e[l]+.5*o*(n[l]-r[l]+o*(2*r[l]-5*e[l]+4*n[l]-s[l]+o*(3*(e[l]-n[l])+s[l]-r[l])));return[a(0),a(1)]})}),tb=i=>{let e=t=>ib(t.map(([n,r])=>[.38+i*n,r]));return[{line:e([[0,.04],[.13,.05],[.22,.12],[.235,.2],[.2,.275],[.21,.305]]),width:.04},{line:e([[.21,.305],[.145,.34],[.135,.39],[.185,.445]]),width:.04},{line:e([[.185,.445],[.175,.475],[.19,.54],[.14,.61],[.03,.63]]),width:.04},{line:e([[.065,.42],[.09,.425],[.085,.37],[.1,.3],[.125,.3]]),width:.02}]},nb={id:"violin",label:"Violin",family:"media",keywords:["violin","violins","violinist","fiddle","cello","orchestra","symphony","classical music"],outline:[...tb(1),...tb(-1),{line:[[.35,.46],[.358,.86],[.402,.86],[.41000000000000003,.46],[.35,.46]],width:.026},{line:[[.345,.24],[.365,.1],[.395,.1],[.41500000000000004,.24],[.345,.24]],width:.022},{arc:[.38,.92,.045,0,360],width:.03},{line:[[.28,.84],[.48,.84]],width:.028},{line:[[.29000000000000004,.79],[.47,.79]],width:.028},{line:ib([[.74,.05],[.8,.5],[.9,.96]]),width:.032,part:"bow"},{line:[[.74,.05],[.81,.07],[.94,.93],[.9,.96]],width:.018,part:"bow"}],motion:{kind:"bob",part:"bow",seconds:2.2,y:.035}};var rb={id:"volcano",label:"Volcano",family:"travel",keywords:["volcano","volcanoes","volcanic","eruption","erupted","lava","lava lamp"],outline:[...W([[.03,.05],[.2,.22],[.31,.4],[.37,.58]],{width:.046}),{line:[[.03,.05],[.97,.05]],width:.04},{arc:[.5,.58,.13,0,360],ry:.035,width:.034},{line:[[.4,.55],[.38,.38],[.44,.33],[.48,.42],[.53,.24],[.59,.28],[.6,.55]],width:.032},{line:[[.5,.64],[.5,.94]],width:.042,part:"middle"},{arc:[.34,.72,.115,0,165],width:.038,part:"sides"},{arc:[.66,.72,.115,180,15],width:.038,part:"sides"},...W([[.2,.67],[.18,.6]],{width:.036,part:"sides"}),...W([[.37,.96],[.36,.95]],{width:.045,weight:8,part:"middle"})],motion:{kind:"signal",parts:["middle","sides"],seconds:2,low:.25}};var sb={id:"wallet",label:"Wallet",family:"money",keywords:["wallet","wallets","purse","bank balance","account balance","paycheck"],weak:["balance"],outline:[{line:O(.05,.1,.89,.7,.07),width:.045},{line:[[.95,.3],[.67,.3],[.61,.34],[.59,.4],[.61,.46],[.67,.5],[.95,.5],[.95,.3]],width:.04},{fill:T(.7,.4,.032),weight:2},{line:[[.16,.7],[.16,.9],[.76,.9],[.76,.7]],width:.036,part:"notes"},{line:[[.25,.8],[.67,.8]],width:.024,part:"notes"}],motion:{kind:"shift",part:"notes",seconds:3,y:.06}};var ob={id:"warning",label:"Warning",family:"warning",urgent:!0,keywords:["error","errors","failed","failure","failures","warning","warnings"],weak:["problem","problems"],except:["error on my part","fair warning","failed to find"],outline:[{line:[[.5,.93],[.03,.1],[.97,.1],[.5,.93]],width:.05},{line:[[.5,.66],[.5,.36]],width:.075,weight:1.8},{arc:[.5,.23,.022,0,360],width:.045,weight:2.4}],motion:{kind:"flash",seconds:1.4,low:.25},tint:[255,170,60]};var[wh,yh,D6]=[.5,.4,.27],N6=Array.from({length:17},(i,e)=>[wh-.19+e*.02375,yh-.02+.03*Math.sin(e*Math.PI/4)]),U6=[[.42,.51,.03],[.55,.54,.04],[.5,.28,.03],[.61,.31,.022]].map(([i,e,t],n)=>({arc:[i,e,t,0,360],width:.02,weight:1.3,part:`bubble${n+1}`})),ab={id:"washing-machine",label:"Washing machine",family:"home",keywords:["washing machine","washing machines","washer","washers","laundry","wash cycle","spin cycle","load of washing"],except:["pressure washer","power washer","laundry room"],outline:[{line:O(.09,.04,.91,.96,.06),width:.045},{line:[[.09,.77],[.91,.77]],width:.032},{line:O(.17,.82,.42,.91,.02),width:.024},{arc:[.77,.865,.045,0,360],width:.028},{arc:[wh,yh,D6,0,360],width:.05},{arc:[wh,yh,.2,0,360],width:.022},{line:N6,width:.034,weight:1.3,part:"water"},...U6],motion:[{kind:"bob",seconds:1.8,y:.02,part:"water"},{kind:"fall",parts:["bubble3","bubble1","bubble4","bubble2"],seconds:2.4,distance:-.05}]};var lb={id:"water-heater",label:"Water heater",family:"home",keywords:["water heater","water heaters","hot water","hot water tank","boiler","tankless heater"],outline:[{line:O(.25,.09,.75,.86,.1),width:.045},{line:[[.25,.72],[.75,.72]],width:.025},{line:[[.39,.86],[.39,.97],[.2,.97]],width:.045},{line:[[.61,.86],[.61,.97],[.8,.97]],width:.045},{line:[[.35,.09],[.35,.03]],width:.045},{line:[[.65,.09],[.65,.03]],width:.045},{line:[[.5,.58],[.6,.45],[.645,.35],[.62,.25],[.56,.195],[.5,.18],[.44,.195],[.38,.25],[.355,.35],[.4,.44],[.44,.4],[.47,.48],[.5,.58]],width:.035,weight:1.3,part:"flame"},{line:[[.5,.36],[.55,.28],[.5,.235],[.45,.28],[.5,.36]],width:.022,part:"flame"}],motion:{kind:"pulse",part:"flame",centre:[.5,.2],seconds:1.4,amount:.12}};var cb=[.5,.74],O6=[[.3,.62],[.43,.57],[.57,.57],[.7,.62],[.38,.44],[.5,.4],[.62,.44]].map(([i,e])=>({line:[[i,e+.022],[i,e-.022]],width:.032,weight:1.5})),hb={id:"watermelon",label:"Watermelon",family:"home",keywords:["watermelon","watermelons","melon","melons"],outline:[{line:[[.04,.74],[.96,.74]],width:.042},{arc:[...cb,.46,180,360],ry:.56,width:.048},{arc:[...cb,.375,180,360],ry:.465,width:.026},...O6],motion:{kind:"rock",seconds:3,degrees:13}};var As=(i,e,t,n)=>Array.from({length:15},(r,s)=>{let[o,a]=[s/14,1-s/14],l=c=>a**3*i[c]+3*a*a*o*e[c]+3*a*o*o*t[c]+o**3*n[c];return[l(0),l(1)]}),db=(i,e,t)=>({line:Array.from({length:33},(n,r)=>{let s=e+(t-e)*r/32;return[s,i+.025*Math.sin(s/.32*2*Math.PI)]}),width:.036,part:"swell"}),ub={id:"wave",label:"Ocean wave",family:"travel",keywords:["ocean","beach","surf","surfing","waves","the sea","high tide","low tide","ocean sounds"],weak:["wave","tide"],except:["heat waves","sound waves"],outline:[{line:As([.02,.28],[.26,.3],[.2,.92],[.6,.92]),width:.048,part:"crest"},{line:As([.6,.92],[.84,.92],[.98,.74],[.9,.56]),width:.048,part:"crest"},{line:As([.9,.56],[.84,.74],[.62,.76],[.55,.6]),width:.042,part:"crest"},{line:As([.55,.6],[.47,.42],[.62,.28],[.98,.28]),width:.048,part:"crest"},{line:As([.24,.36],[.33,.44],[.33,.68],[.5,.78]),width:.026,part:"crest"},db(.17,.04,.96),db(.07,.14,.86)],motion:[{kind:"bob",part:"crest",seconds:3.6,y:.03},{kind:"bob",part:"swell",seconds:3.6,x:.03}]};var F6=[[.36,.76],[.48,.86],[.6,.83],[.72,.71]],B6=.06,pb={id:"waving-hand",label:"Waving hand",family:"good news",keywords:["hello there","hi there","goodbye","good bye","bye for now","see you later","see you soon","welcome back","nice to meet you"],outline:[...F6.map(([i,e])=>({arc:[i,e,B6,0,180],width:.04})),{line:[[.42,.86],[.42,.52]],width:.034},{line:[[.54,.86],[.54,.52]],width:.034},{line:[[.66,.83],[.66,.52]],width:.034},{line:[[.78,.71],[.78,.32],[.74,.2],[.68,.13],[.68,.04],[.42,.04],[.42,.13]],width:.04},{line:[[.3,.76],[.3,.42],[.2,.52],[.13,.54],[.08,.49],[.1,.42],[.3,.2],[.42,.13]],width:.04},{arc:[.52,.45,.46,18,42],width:.026},{arc:[.52,.45,.46,132,156],width:.026}],motion:{kind:"rock",seconds:1.3,degrees:16}};var hn=(i,e=!1)=>{let t=i.length,n=s=>e?i[(s+t)%t]:i[Math.min(t-1,Math.max(0,s))];return[...Array.from({length:(e?t:t-1)*6},(s,o)=>{let[a,l]=[Math.floor(o/6),o%6/6],c=h=>{let[p,d,u,f]=[n(a-1)[h],n(a)[h],n(a+1)[h],n(a+2)[h]];return d+l/2*(u-p+l*(2*p-5*d+4*u-f+l*(3*(d-u)+f-p)))};return[c(0),c(1)]}),n(e?0:t-1)]},fb={id:"whale",label:"Whale",family:"home",keywords:["whale","whales","whale song","whale sounds"],outline:[{line:hn([[.04,.34],[.08,.52],[.24,.62],[.44,.6],[.6,.45],[.73,.4],[.82,.55]]),width:.044},{line:hn([[.04,.34],[.1,.17],[.28,.08],[.52,.08],[.76,.18],[.88,.36],[.89,.54]]),width:.044},{line:hn([[.82,.55],[.7,.62],[.67,.76],[.78,.75],[.86,.66]]),width:.042},{line:hn([[.89,.54],[.98,.62],[.98,.77],[.91,.74],[.86,.66]]),width:.042},{line:hn([[.05,.3],[.18,.28],[.32,.33]]),width:.03},{fill:T(.27,.42,.028),weight:2.4},{line:hn([[.44,.24],[.5,.14],[.6,.17],[.56,.26]]),width:.028},{line:[[.28,.7],[.28,.84]],width:.032,part:"spout"},{line:hn([[.28,.84],[.22,.95],[.12,.92],[.12,.82]]),width:.032,part:"spout"},{line:hn([[.28,.84],[.34,.95],[.44,.92],[.44,.82]]),width:.032,part:"spout"}],motion:[{kind:"rock",seconds:4,degrees:5},{kind:"pulse",part:"spout",centre:[.28,.7],seconds:1.6,amount:.12}]};var mb={id:"wifi",label:"Wifi",family:"tools",keywords:["wifi","wi-fi","network","internet","router"],weak:["connection","online"],outline:[{fill:T(.5,.17,.06),weight:1.2,part:"dot"},{arc:[.5,.17,.25,45,135],width:.055,weight:1.2,part:"arc1"},{arc:[.5,.17,.45,45,135],width:.055,weight:1.2,part:"arc2"},{arc:[.5,.17,.65,45,135],width:.055,weight:1.2,part:"arc3"}],motion:{kind:"signal",parts:["dot","arc1","arc2","arc3"],seconds:2.8,low:.3}};function _h(i,e,t,n,r){let s=[t,e+n*r],o=Array.from({length:27},(a,l)=>I(s,n,r*(-90+l*10)));return{line:[[i,e],...o],width:.048}}var gb={id:"wind",label:"Wind",family:"weather",keywords:["wind","winds","windy","breeze","breezy","gusts","gusty","wind speed"],weak:["blowing"],except:["wind down","wind up","winds down","winds up"],outline:[_h(.1,.62,.45,.15,1),_h(.03,.47,.82,.14,1),_h(.16,.32,.6,.13,-1)],motion:{kind:"bob",seconds:3.2,x:.04}};var wb={id:"window",label:"Window",family:"home",keywords:["window is open","windows are open","window is closed","windows are closed","open window","close the window","close the windows","window pane","window sill"],weak:["window","windows"],except:["time window"],outline:[{line:[[.14,.17],[.14,.95],[.86,.95],[.86,.17]],width:.055},{line:[[.5,.95],[.5,.17]],width:.04},{line:[[.14,.56],[.86,.56]],width:.04},{line:[[.04,.17],[.96,.17],[.96,.07],[.04,.07],[.04,.17]],width:.04},{line:[[.23,.68],[.41,.86]],width:.026,part:"glint"},{line:[[.32,.66],[.42,.76]],width:.026,part:"glint"},{line:[[.59,.29],[.77,.47]],width:.026,part:"glint"},{line:[[.68,.27],[.78,.37]],width:.026,part:"glint"}],motion:[{kind:"sway",seconds:7,degrees:26},{kind:"signal",parts:["glint"],seconds:3.4,low:.3}]};var yb={id:"wine-glass",label:"Wine glass",family:"good news",keywords:["wine","wines","wine glass","glass of wine","bottle of wine","red wine","white wine","champagne","prosecco"],outline:[{arc:[.5,.92,.2,0,360],ry:.035,width:.028},...W([[.3,.92],[.265,.81],[.25,.69]],{width:.042}),{arc:[.5,.69,.25,180,360],ry:.27,width:.042},{arc:[.5,.7,.245,0,360],ry:.04,width:.028},{line:[[.5,.42],[.5,.1]],width:.04},{arc:[.5,.08,.22,0,360],ry:.04,width:.034}],motion:{kind:"rock",seconds:3.4,degrees:11}};var _b={id:"wink",label:"Winking face",family:"good news",keywords:["just kidding","only joking","our little secret","between you and me","wink"],outline:[{arc:[.5,.5,.45,0,360],width:.045},{fill:T(.33,.58,.058),weight:2},{arc:[.33,.63,.12,40,140],width:.03},{line:[[.56,.58],[.8,.58]],width:.05,weight:1.4},{arc:[.53,.46,.23,215,355],width:.045,weight:1.3}],motion:{kind:"rock",seconds:2.4,degrees:12}};var bb={id:"wrench",label:"Wrench",family:"tools",keywords:["wrench","repair","repairs"],weak:["tools"],outline:[{arc:[.74,.74,.22,85,365],width:.04},{line:[[.759,.959],[.72,.8],[.8,.72],[.959,.759]],width:.04},{line:[[.53,.64],[.2,.31]],width:.035},{line:[[.64,.53],[.31,.2]],width:.035},{arc:[.19,.19,.16,0,360],width:.04},{arc:[.19,.19,.07,0,360],width:.03}],motion:{kind:"rock",seconds:2.6,degrees:24}};var bh=[.5,.5],vh=.45,Gn=vh/2,xh=(i,e,t,n)=>Array.from({length:19},(r,s)=>I(i,e,t+(n-t)*s/18)),vb=[...xh([.5,.5-Gn],Gn,270,90),...xh([.5,.5+Gn],Gn,270,450).slice(1)],xb=T(.5,.5+Gn,.07),z6=[...xh(bh,vh,90,270),...vb.slice(1),...xb.slice(4),...xb.slice(0,5)],Sb={id:"yin-yang",label:"Yin and yang",family:"data",keywords:["yin and yang","yin yang","in balance","harmony","well balanced"],outline:[{arc:[...bh,vh,0,360],width:.045,part:"all"},{line:vb,width:.035,part:"all"},{fill:z6,weight:.4,part:"all"},{arc:[.5,.5+Gn,.07,0,360],width:.025,part:"all"},{fill:T(.5,.5-Gn,.07),weight:1,part:"all"}],motion:{kind:"hands",pivot:bh,turns:{all:9}}};var Mb={id:"yoga",label:"Yoga",family:"good news",keywords:["yoga","meditation","meditate","mindfulness","deep breath","breathing exercise","stretching","pilates"],outline:[{arc:[.5,.84,.1,0,360],width:.045},{line:[[.5,.68],[.5,.36]],width:.07,weight:1.5},...W([[.5,.66],[.35,.62],[.24,.44],[.13,.33]],{width:.048}),...W([[.5,.36],[.3,.32],[.08,.2],[.12,.14],[.36,.14],[.62,.23]],{width:.05})],motion:[{kind:"pulse",seconds:4.8,amount:.05},{kind:"bob",seconds:4.8,y:.02}]};var G6=[.62,.42],Ab=[{base:[.57,.57],turn:118},{base:[.65,.58],turn:82}],V6=([i,e],t)=>Array.from({length:25},(n,r)=>{let s=Math.PI+r/24*Math.PI*2,[o,a]=[.18*(1+Math.cos(s)),.085*Math.sin(s)],[l,c]=[Math.cos(t*Math.PI/180),Math.sin(t*Math.PI/180)];return[i+o*l-a*c,e+o*c+a*l]}),Sh=(i,e,t=1)=>({line:i,width:e,weight:t,part:"bee"}),Tb={id:"zigbee",label:"Zigbee",family:"home",keywords:["zigbee"],outline:[{arc:[...G6,.23,0,360],ry:.16,width:.04,part:"bee"},...[.5,.6,.7].map(i=>Sh([[i,.56],[i+.025,.42],[i,.28]],.045,1.2)),{fill:T(.885,.46,.075),weight:1.8,part:"bee"},Sh([[.9,.53],[.93,.62],[.98,.64]],.018),Sh([[.39,.42],[.32,.4]],.03),...Ab.map(({base:i,turn:e},t)=>({line:V6(i,e),width:.028,part:`wing${t+1}`})),{line:[[.02,.06],[.07,.32],[.14,.08],[.2,.35],[.27,.13],[.31,.32]],width:.032}],motion:[{kind:"acts",seconds:.6,acts:Object.fromEntries(Ab.map(({base:i},e)=>[`wing${e+1}`,{high:[[0,1],[.3,.5],[.6,1]],pivot:i}]))},...["bee","wing1","wing2"].map(i=>({kind:"bob",seconds:2.4,y:.035,part:i}))]};var Vn=[U1,W2,pf,Uf,nf,cw,$3,v1,q3,oy,M3,__,hw,o_,$p,r1,rf,Pm,j3,lm,L1,qm,C3,Q_,bp,eb,xg,p3,S1,bm,_3,dw,Sm,Gy,ig,bb,Tg,Hf,Wp,q2,dp,mb,r3,gw,yy,Bm,f2,R2,Df,Z_,R1,p1,bf,Mg,Nu,Ou,a1,mm,Of,Np,Tb,vp,v_,uy,xf,G_,F3,Jg,ob,Q2,lf,Em,S2,vy,Z1,zf,eg,Cg,t1,Xp,Yg,P3,up,lp,d3,C_,$m,H3,D1,mg,w1,ab,Cm,hm,wb,ym,U3,jm,wf,rm,b1,B_,Cp,Jf,z2,lw,l1,Sg,Ug,Su,iy,lb,b_,R3,zm,D3,Uw,Zm,Qy,tw,Yw,af,Cw,cg,hy,Mu,Ry,tm,yf,H2,Eg,Om,A2,z_,dg,zw,gb,ug,L_,sy,J_,A1,ub,rb,Qp,E1,ag,of,w_,P2,Vf,Ig,uw,A3,Xf,Z3,Bg,fw,M2,H1,Zy,gm,gf,yp,ew,r2,Ap,Kp,pp,I3,S3,$_,ey,N1,km,Af,$f,_2,wg,cm,jy,fb,Fm,l2,ap,T1,Am,K_,b3,Rw,T2,Zp,l_,yb,fp,Ff,ef,Qf,Wf,pw,Du,$u,cf,Um,Up,vf,Tf,gg,aw,G2,wm,qf,im,u_,kp,Gw,Ef,J3,Sf,Ng,hb,Vu,y3,Py,Iw,_b,T_,M_,pb,kf,h2,Ym,Wu,Ey,wp,Im,Mb,E3,rp,ip,g_,Lg,Lp,K3,f3,Qg,ng,Fg,y2,Rm,m1,$g,bg,am,Mf,N2,J2,qu,t2,jf,u1,Ep,a2,V1,Dg,g3,Ru,vw,f_,s1,R_,ny,nb,Y_,Eu,F_,Jp,Mp,V_,M1,jg,O_,yg,h1,W3,Iu,i2,Dy,Hy,d_,ku,Km,B2,N_,Cy,Y3,ow,zp,qw,ff,sw,Vy,X3,Qu,Hm,wy,Q1,Sy,Jy,nm,Pf,j_,yw,Yf,kw,w3,g1,hg,zu,fm,v2,n_,B3,Kg,I_,Xm,ju,By,Gf,Zf,sb,b2,ay,Gp,Oy,Lu,j2,Jm,Mm,t_,V2,U2,Vg,Fy,Wy,Ew,O1,k_,o1,Xy,j1,pg,Nf,Ty,tf,V3,_g,a3,np,ep,c_,Tm,Yu,h3,z1,qp,C1,cy,mw,F2,_1,Kf,Wg,c2,Fu,n1,og,mp,Rp,h_,k3,x_,Vm,G3,Sb,s2,kg,qg,s3,o3,my,sm,m3,Pg,Z2,Cf,ky,q_,Nm,Ky,fy];var Eb=2400/24e3*1e3,X6=3,H6=10,Y6=1e4,W6=1e4,q6=3e3,$6=.1;function Cb(){return window.isSecureContext?navigator.mediaDevices?null:"no_mic_api":"insecure"}var Mr=class extends Error{constructor(t){super(t);this.code=t}code};function Z6(i){let e=i?.name;return e==="NotAllowedError"||e==="SecurityError"?new Mr("mic_refused"):new Mr(e==="NotFoundError"?"no_mic":"mic_failed")}function Mh(i){let e=i?.code??i;return e===3?"connection_lost":e==="unknown_command"?"not_configured":typeof e=="string"?e:"failed"}var kb=i=>btoa(String.fromCharCode(...new Uint8Array(i))),J6=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)).buffer,K6=kb(new ArrayBuffer(2400*2));function Ib(i){let e=new Float32Array(i.fftSize);return()=>(i.getFloatTimeDomainData(e),Math.sqrt(e.reduce((t,n)=>t+n*n,0)/e.length))}async function j6(i){let e,t=new Promise(n=>e=setTimeout(n,q6));if(await Promise.race([i.resume().catch(()=>{}),t]),clearTimeout(e),i.state!=="running")throw new Mr("audio_blocked")}async function Q6(i,e,t){let n=Vl();try{await i.audioWorklet.addModule(n)}finally{URL.revokeObjectURL(n)}let r=i.createMediaStreamSource(e),s=i.createAnalyser(),o=new AudioWorkletNode(i,"mic");return o.port.onmessage=({data:a})=>t(a),r.connect(s),r.connect(o).connect(i.destination),Ib(s)}function eA(i,e){let t=i.createAnalyser();t.connect(i.destination);let n=new Set,r=0;return{level:Ib(t),get busy(){return n.size>0},add(s){let o=i.createBuffer(1,s.length,24e3);o.copyToChannel(s,0);let a=i.createBufferSource();a.buffer=o,a.connect(t),a.onended=()=>{n.delete(a),n.size||e()};let l=r>i.currentTime?r:i.currentTime+$6;return a.start(l),n.add(a),r=l+o.duration,{at:l,seconds:o.duration}},clear(){for(let s of n)s.onended=null,s.stop();n.clear(),r=0}}}async function Lb({connection:i},e,t){let n={type:"constellation/call"},r,s,o,a,l=!1,c=!1,h,p=0,d=0,u=0;function f(R){p=performance.now();let H=typeof n.id=="number"?{call:n.id}:{};try{i.sendMessage({type:"constellation/audio",...H,data:R})}catch{C()}}function y(){let R=performance.now()-p;if(R>Y6)return L("no_audio");if(performance.now()-u>W6)return L("mic_lost");if(d+=1,!(d<X6))for(let H=Math.min(H6,Math.floor(R/Eb));H>0&&!l;H--)f(K6)}function m(R){!c||l||(d=0,u=performance.now(),f(kb(R)))}let g=gu(R=>R&&e.onState(R)),x=!1,E=!1,S=()=>g.setSpeaking(x||!!a?.busy),A=vu(Vn),v=yu({now:()=>o?.currentTime??0,show:({id:R,off:H})=>{H||e.onShape(R)}}),w=0;function M(){v.between&&(A.clear(),w=0,v.begin())}let z=R=>R.filter(({strong:H})=>H).forEach(H=>v.add(H,H.at));function k(R){R!=="connecting"&&(c||(c=!0,p=u=performance.now(),h=setInterval(y,Eb),g.live()),E=R==="working",E&&g.setWorking(!0),g.setHearing(R==="hearing"),E||g.setWorking(!1))}function U(R){switch(R.type){case"state":return k(R.state);case"audio":{let H=mu(J6(R.data));if(!H.length||!a)return;M();let{at:G,seconds:Z}=a.add(H);return v.sound(G,Z),x=!0,S()}case"words":return M(),w+=R.text.length,v.text(R.text.length),z(A.push(R.text)),e.onWords(R.text);case"reply_end":return v.between||(z(A.flush()),v.complete(w),v.finish()),x=!1,S();case"interrupt":return a?.clear(),v.clear(),A.clear(),E||g.setHearing(!0),x=!1,S();case"ended":return L(R.reason)}}let V=()=>L("user"),C=()=>L("connection_lost"),N=()=>L("mic_lost");function X(){for(let R of s?.getTracks()??[])R.stop();r?.().catch(()=>{}),s=r=void 0}function L(R){l||(l=!0,X(),clearInterval(h),i.removeEventListener("disconnected",C),t?.removeEventListener("abort",V),v.clear(),a?.clear(),o&&(o.onstatechange=null,o.close().catch(()=>{})),g.end(),e.onMeters(null),e.onShape(null),e.onEnded(R))}try{if(i.addEventListener("disconnected",C),t?.addEventListener("abort",V),g.start(),!i.connected)throw new Mr("connection_lost");let R=o=new AudioContext;R.resume().catch(()=>{});let H={echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0,channelCount:1};s=await navigator.mediaDevices.getUserMedia({audio:H}).catch(G=>{throw Z6(G)});for(let G of s.getTracks())G.addEventListener("ended",N),G.readyState==="ended"&&N();if(l||await j6(R),!l){let G=await Q6(R,s,m);if(!l){a=eA(R,S),R.onstatechange=()=>{R.state!=="running"&&R.resume().catch(()=>{})},e.onMeters({voice:a.level,mic:G});let Z=re=>{if(!l)try{U(re)}catch{L("failed")}};r=await i.subscribeMessage(Z,n,{resubscribe:!1})}}}catch(R){L(Mh(R))}return l&&X(),V}var Xn=["off","low","medium","high"],Db={low:{shape:-28,call:-20},medium:{shape:-22,call:-16},high:{shape:-14,call:-12}},tA=-4,Ah=i=>10**(i/20),Nb={money:{pair:[523.25,659.26],level:1},time:{pair:[440,587.33],level:1},weather:{pair:[554.37,698.46],level:.9},home:{pair:[349.23,523.25],level:1},tools:{pair:[392,493.88],level:1},mail:{pair:[587.33,739.99],level:.9},media:{pair:[466.16,698.46],level:.9},data:{pair:[493.88,739.99],level:.9},"good news":{pair:[523.25,783.99],level:.9},warning:{pair:[293.66,349.23],level:.6},travel:{pair:[392,587.33],level:1}},iA={enter:{air:{from:300,to:1500,seconds:.9,attack:.5,peak:.75},notes:{starts:[.15,.4],seconds:.8,attack:.08,peak:.56}},morph:{air:{from:450,to:1100,seconds:.55,attack:.25,peak:.55},notes:{starts:[.05,.2],seconds:.5,attack:.06,peak:.45}},exit:{air:{from:1200,to:280,seconds:.8,attack:.15,peak:1.6}}},nA={starts:[0,.16],seconds:.5,attack:.03,peak:.7},rA={ready:[523.25,783.99],ended:[783.99,523.25]},Th=.08,sA=2,Ub=.05,oA=.8,aA=2.5,lA=2,cA=800,Ob="constellation-sounds";function Fb(i){function e(){try{return i.storage?.getItem(Ob)??null}catch{return null}}function t(L){try{i.storage?.setItem(Ob,L)}catch{}}let n=e(),r=Xn.find(L=>L===n)??"medium",s=!1,o=!1,a=!1,l=null,c=null,h,p=[],d=[],u=Db[r==="off"?"medium":r],f=()=>Ah(u.shape+(a?tA:0));function y(){for(let L of[l,c])L?.shapes.gain.setTargetAtTime(f(),L.context.currentTime,Ub),L?.calls.gain.setTargetAtTime(Ah(u.call),L.context.currentTime,Ub)}function m(L){s!==L&&(s=L,i.onBlocked?.(L))}function g(L){let R=Z=>{let re=L.createGain();return re.gain.value=Z,re.connect(L.destination),re},H=L.createBuffer(1,lA*L.sampleRate,L.sampleRate),G=H.getChannelData(0);for(let Z=0;Z<G.length;Z++)G[Z]=Math.random()*2-1;return{context:L,shapes:R(f()),calls:R(Ah(u.call)),noise:H,asleep:!1}}let x=0;function E(L=()=>{}){if(r==="off"||!o)return;if(l?.context.state==="running")return L(l);try{c??=g(i.makeContext())}catch{return}let R=c;if(clearTimeout(h),R.context.state==="running"&&!R.asleep)return L(R);let H=++x,G=!1,Z=()=>{if(R.context.state==="running"){if(clearTimeout(re),R.asleep=!1,m(!1),G||r==="off")return V(R);L(R)}},re=setTimeout(()=>{G=!0,r!=="off"&&H===x&&R.context.state!=="running"&&m(!0)},cA),ce=R.context.resume();R.context.state==="running"?Z():ce.then(Z).catch(()=>{})}function S(L,R,H,G,Z){let re=L.createGain();return re.gain.setValueAtTime(0,R),re.gain.linearRampToValueAtTime(Z,R+G),re.gain.linearRampToValueAtTime(Z*.3,R+G+(H-G)*.5),re.gain.linearRampToValueAtTime(0,R+H),re}function A(L,R,H,G){let Z=L.createBiquadFilter();return Z.type=R,Z.frequency.value=H,Z.Q.value=G,Z}function v({context:L,noise:R},H,G){let Z=L.currentTime,re=L.createBufferSource();re.buffer=R,re.loop=!0;let ce=A(L,"bandpass",G.from,oA);ce.frequency.setValueAtTime(G.from,Z),ce.frequency.exponentialRampToValueAtTime(G.to,Z+G.seconds),re.connect(ce).connect(S(L,Z,G.seconds,G.attack,G.peak)).connect(H.out),M(H,re,Z,Z+G.seconds)}function w({context:L},R,H,G,Z=1){H.forEach((re,ce)=>{let Ie=L.currentTime+G.starts[ce],Y=L.createOscillator();Y.type="triangle",Y.frequency.value=re,Y.connect(A(L,"lowpass",re*aA,.5)).connect(S(L,Ie,G.seconds,G.attack,G.peak*Z)).connect(R.out),M(R,Y,Ie,Ie+G.seconds)})}function M(L,R,H,G){R.start(H),R.stop(G+.02),L.sources.push(R),L.ends=Math.max(L.ends,G)}function z({context:L},R){let H=L.createGain();return H.connect(R),{out:H,sources:[],ends:0,fading:!1}}function k(L){if(L.fading)return;L.fading=!0;let R=L.out.context.currentTime;L.out.gain.setValueAtTime(1,R),L.out.gain.linearRampToValueAtTime(0,R+Th),L.ends=Math.min(L.ends,R+Th);for(let H of L.sources)H.stop(R+Th+.02)}let U=L=>L.filter(({out:R,ends:H})=>H>R.context.currentTime);function V(L){if(L!==c)return;let{context:R}=L,H=Math.max(R.currentTime,...[...U(p),...U(d)].filter(({out:G})=>G.context===R).map(G=>G.ends));clearTimeout(h),h=setTimeout(()=>{L.asleep=!0,R.suspend().catch(()=>{})},(H-R.currentTime+.5)*1e3)}function C(L,R,H){if(p=U(p),p.length>=sA)return;for(let ce of p)k(ce);let G=z(L,L.shapes),{air:Z,notes:re}=iA[R];v(L,G,Z),re&&H&&w(L,G,Nb[H].pair,re,Nb[H].level),p.push(G),V(L)}function N(){for(let L of[...U(p),...U(d)])k(L)}function X(L){if(r=L,t(L),N(),L==="off")return m(!1);u=Db[L],y(),E(R=>C(R,"enter","home"))}return{get volume(){return r},cycle:()=>X(Xn[(Xn.indexOf(r)+1)%Xn.length]),allow(){o&&!s&&c&&(c.asleep||c.context.state==="running")||(o=!0,E(V))},hush:N,hushShapes(){for(let L of U(p))k(L)},share(L){N(),l=L&&g(L)},setVoice(L){a=L,y()},shape(L,R){!i.hidden()&&!i.still()&&E(H=>C(H,L,R))},call(L){i.hidden()||E(R=>{let H=z(R,R.calls);w(R,H,rA[L],nA),d=[...U(d),H],V(R)})}}}var Bb={connecting:"Connecting",ready:"Connected, start talking",hearing:"Listening",thinking:"Thinking",speaking:"Speaking",working:"Working"},Hn={name:"Constellation",description:"Talk to your home",idle:"Tap to talk",start:"Start a call",end:"End the call"},zb="https://github.com/ajachierno/ha-constellation",Gb=`${zb}#readme`,Vb={integrations:{label:"Open the integrations page",href:"/config/integrations/dashboard",inside:!0},settings:{label:"Open the Constellation settings",href:"/config/integrations/integration/constellation",inside:!0},microphone:{label:"How to fix this",href:`${zb}#microphone`,inside:!1}},dn={not_configured:{text:"Constellation is not set up",link:"integrations"},not_allowed:{text:"Calls are limited to administrators"},insecure:{text:"The microphone needs a secure (https) connection",link:"microphone"},no_mic_api:{text:"This browser has no microphone access",link:"microphone"},mic_refused:{text:"Microphone access was refused",link:"microphone"},no_mic:{text:"No microphone was found. Connect one and try again."},mic_failed:{text:"The microphone could not be started. Close other apps that use it and try again."},audio_blocked:{text:"The browser did not let the sound start. Tap to try again."},too_many_requests:{text:"A call started only just now, or too many are running. Try again in a moment."},max_length:{text:"The call reached the longest time allowed. Tap to start another."},silence:{text:"Nobody spoke for a while, so the call ended. Tap to start another."},daily_limit:{text:"The call minutes for today are used up. Try again tomorrow, or ask an administrator to raise the limit."},key_rejected:{text:"OpenRouter did not accept the saved key. An administrator has to enter a new one.",link:"settings"},no_realtime_access:{text:"The OpenRouter key has no access to live voice models. An administrator has to enter one that does.",link:"settings"},no_balance:{text:"The OpenRouter account is out of credit. Add credit at openrouter.ai and try again."},unreachable:{text:"Home Assistant could not get through to OpenRouter. Check the internet connection, or try again later."},busy:{text:"OpenRouter is busy right now. Try again in a moment."},upstream_closed:{text:"OpenRouter ended the call. Tap to start another."},stopped:{text:"Home Assistant stopped the call. Try again in a moment."},replaced:{text:"Another call started on this screen, so this one ended."},no_audio:{text:"No sound came from this device for a while. Keep the page open during a call, and tap to try again."},mic_lost:{text:"The microphone stopped working. Check it, then tap to try again."},connection_lost:{text:"The connection to Home Assistant was lost. Try again once it is back."},failed:{text:"Something went wrong with the call. Tap to try again."},broken:{text:"Something went wrong in this card. Reload the page to try again."}},Xb=i=>Object.hasOwn(dn,i)&&dn[i]||dn.failed,Yn={title:"Title",accent:"Colour of the sphere",size:"Size",shapes:"Form shapes from the words of a reply",sounds:"Sounds",sizes:{small:"Small",medium:"Medium",large:"Large"},volumes:{off:"Off",low:"Low",medium:"Medium",high:"High"},accentByName:"The visual editor only takes a colour as red, green and blue. Use the code editor for any other.",notOneOf:(i,e)=>`"${i}" has to be one of: ${e.join(", ")}`};var Ts={small:{height:150,units:4,rows:3},medium:{height:230,units:6,rows:4},large:{height:340,units:8,rows:6}};function Hb({size:i,sounds:e}){let t=Object.keys(Ts);if(i!==void 0&&!t.includes(i))throw new Error(Yn.notOneOf("size",t));if(e!==void 0&&!Xn.includes(e))throw new Error(Yn.notOneOf("sounds",Xn))}function Yb(){let i=e=>({select:{mode:"dropdown",options:Object.entries(e).map(([t,n])=>({value:t,label:n}))}});return{schema:[{name:"title",selector:{text:{}}},{name:"accent",selector:{color_rgb:{}}},{name:"size",default:"medium",selector:i(Yn.sizes)},{name:"shapes",default:!0,selector:{boolean:{}}},{name:"sounds",default:"low",selector:i(Yn.volumes)}],computeLabel:({name:e})=>Yn[e],assertConfig({accent:e}){if(typeof e=="string")throw new Error(Yn.accentByName)}}}var Sx=0,id=1,Mx=2;var js=1,Ax=2,$r=3,vn=0,Wt=1,Ci=2,jn=0,Zr=1,Qs=2,nd=3,rd=4,Tx=5;var Qn=100,Ex=101,Px=102,Rx=103,Cx=104,kx=200,Ix=201,Lx=202,Dx=203,sd=204,od=205,Nx=206,Ux=207,Ox=208,Fx=209,Bx=210,zx=211,Gx=212,Vx=213,Xx=214,n0=0,r0=1,s0=2,Br=3,o0=4,a0=5,l0=6,c0=7,ad=0,Hx=1,Yx=2,ki=0,ld=1,cd=2,hd=3,dd=4,ud=5,pd=6,fd=7;var md=300,en=301,Sn=302,eo=303,to=304,h0=1e3,Mi=1001,d0=1002,wt=1003,B0=1004;var gd=1005;var Yt=1006,Wx=1007;var er=1008;var ti=1009,wd=1010,yd=1011,Jr=1012,z0=1013,mi=1014,oi=1015,gi=1016,G0=1017,V0=1018,tr=1020,_d=35902,bd=35899,xd=1021,vd=1022,wi=1023,Ti=1026,Ii=1027,Sd=1028,X0=1029,Mn=1030,H0=1031;var Y0=1033,io=33776,no=33777,ro=33778,so=33779,W0=35840,q0=35841,$0=35842,Z0=35843,J0=36196,K0=37492,j0=37496,Q0=37488,el=37489,oo=37490,tl=37491,il=37808,nl=37809,rl=37810,sl=37811,ol=37812,al=37813,ll=37814,cl=37815,hl=37816,dl=37817,ul=37818,pl=37819,fl=37820,ml=37821,gl=36492,wl=36494,yl=36495,_l=36283,bl=36284,ao=36285,xl=36286;var Ds=2300,u0=2301,t0=2302,Zh=2303,Jh=2400,Kh=2401,jh=2402;var qx=3200;var Md=0,$x=1,tn="",jt="srgb",Ns="srgb-linear",Us="linear",st="srgb";var i0=7680;var Zx=519,Jx=512,Kx=513,jx=514,Ad=515,Qx=516,e5=517,Td=518,Ed=519,t5=35044,ir=35048;var Pd="300 es",ni=2e3,Os=2001;function hA(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var dA={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(dA.Float16Array=Float16Array);function uA(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function i5(){let i=Fs("canvas");return i.style.display="block",i}var Wb={},zr=null;function Rd(...i){let e="THREE."+i.shift();zr?zr("log",e,...i):console.log(e,...i)}function n5(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){i=n5(i);let e="THREE."+i.shift();if(zr)zr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Be(...i){i=n5(i);let e="THREE."+i.shift();if(zr)zr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ai(...i){let e=i.join(" ");e in Wb||(Wb[e]=!0,Ne(...i))}function r5(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var s5={[n0]:n0,[s0]:l0,[o0]:o0,[Br]:a0,[r0]:r0,[l0]:s0,[c0]:c0,[a0]:Br},Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qb=1234567,Is=Math.PI/180,Gr=180/Math.PI;function Kr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Cd(i,e){return(i%e+e)%e}function pA(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function fA(i,e,t){return i!==e?(t-i)/(e-i):0}function Ls(i,e,t){return(1-t)*i+t*e}function mA(i,e,t,n){return Ls(i,e,1-Math.exp(-t*n))}function gA(i,e=1){return e-Math.abs(Cd(i,e*2)-e)}function wA(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function yA(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _A(i,e){return i+Math.floor(Math.random()*(e-i+1))}function bA(i,e){return i+Math.random()*(e-i)}function xA(i){return i*(.5-Math.random())}function vA(i){i!==void 0&&(qb=i);let e=qb+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function SA(i){return i*Is}function MA(i){return i*Gr}function AA(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function TA(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function lo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function EA(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),p=s((e-n)/2),d=o((e-n)/2),u=s((n-e)/2),f=o((n-e)/2);switch(r){case"XYX":i.set(a*h,l*p,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*p,a*c);break;case"ZXZ":i.set(l*p,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*f,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*f,a*c);break;case"ZYZ":i.set(l*f,l*u,a*h,a*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function kd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function o5(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=kd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function a5(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=kd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Id={DEG2RAD:Is,RAD2DEG:Gr,generateUUID:Kr,clamp:Ze,euclideanModulo:Cd,mapLinear:pA,inverseLerp:fA,lerp:Ls,damp:mA,pingpong:gA,smoothstep:wA,smootherstep:yA,randInt:_A,randFloat:bA,randFloatSpread:xA,seededRandom:vA,degToRad:SA,radToDeg:MA,isPowerOfTwo:AA,ceilPowerOfTwo:TA,floorPowerOfTwo:lo,setQuaternionFromProperEuler:EA,normalize:a5,denormalize:o5},je=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],p=n[r+3],d=s[o+0],u=s[o+1],f=s[o+2],y=s[o+3];if(p!==y||l!==d||c!==u||h!==f){let m=l*d+c*u+h*f+p*y;m<0&&(d=-d,u=-u,f=-f,y=-y,m=-m);let g=1-a;if(m<.9995){let x=Math.acos(m),E=Math.sin(x);g=Math.sin(g*x)/E,a=Math.sin(a*x)/E,l=l*g+d*a,c=c*g+u*a,h=h*g+f*a,p=p*g+y*a}else{l=l*g+d*a,c=c*g+u*a,h=h*g+f*a,p=p*g+y*a;let x=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=x,c*=x,h*=x,p*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],p=s[o],d=s[o+1],u=s[o+2],f=s[o+3];return e[t]=a*f+h*p+l*u-c*d,e[t+1]=l*f+h*d+c*p-a*u,e[t+2]=c*f+h*u+a*d-l*p,e[t+3]=h*f-a*p-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),p=a(s/2),d=l(n/2),u=l(r/2),f=l(s/2);switch(o){case"XYZ":this._x=d*h*p+c*u*f,this._y=c*u*p-d*h*f,this._z=c*h*f+d*u*p,this._w=c*h*p-d*u*f;break;case"YXZ":this._x=d*h*p+c*u*f,this._y=c*u*p-d*h*f,this._z=c*h*f-d*u*p,this._w=c*h*p+d*u*f;break;case"ZXY":this._x=d*h*p-c*u*f,this._y=c*u*p+d*h*f,this._z=c*h*f+d*u*p,this._w=c*h*p-d*u*f;break;case"ZYX":this._x=d*h*p-c*u*f,this._y=c*u*p+d*h*f,this._z=c*h*f-d*u*p,this._w=c*h*p+d*u*f;break;case"YZX":this._x=d*h*p+c*u*f,this._y=c*u*p+d*h*f,this._z=c*h*f-d*u*p,this._w=c*h*p-d*u*f;break;case"XZY":this._x=d*h*p-c*u*f,this._y=c*u*p-d*h*f,this._z=c*h*f+d*u*p,this._w=c*h*p+d*u*f;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],p=t[10],d=n+a+p;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(o-r)*u}else if(n>a&&n>p){let u=2*Math.sqrt(1+n-a-p);this._w=(h-l)/u,this._x=.25*u,this._y=(r+o)/u,this._z=(s+c)/u}else if(a>p){let u=2*Math.sqrt(1+a-n-p);this._w=(s-c)/u,this._x=(r+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-n-a);this._w=(o-r)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($b.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($b.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),p=2*(s*n-o*t);return this.x=t+l*c+o*p-a*h,this.y=n+l*h+a*c-s*p,this.z=r+l*p+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Eh.copy(this).projectOnVector(e),this.sub(Eh)}reflect(e){return this.sub(Eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Eh=new K,$b=new Pi,Xe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],p=n[7],d=n[2],u=n[5],f=n[8],y=r[0],m=r[3],g=r[6],x=r[1],E=r[4],S=r[7],A=r[2],v=r[5],w=r[8];return s[0]=o*y+a*x+l*A,s[3]=o*m+a*E+l*v,s[6]=o*g+a*S+l*w,s[1]=c*y+h*x+p*A,s[4]=c*m+h*E+p*v,s[7]=c*g+h*S+p*w,s[2]=d*y+u*x+f*A,s[5]=d*m+u*E+f*v,s[8]=d*g+u*S+f*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],p=h*o-a*c,d=a*l-h*s,u=c*s-o*l,f=t*p+n*d+r*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return e[0]=p*y,e[1]=(r*c-h*n)*y,e[2]=(a*n-r*o)*y,e[3]=d*y,e[4]=(h*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=u*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ph.makeScale(e,t)),this}rotate(e){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ph.makeRotation(-e)),this}translate(e,t){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ph.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ph=new Xe,Zb=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jb=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function PA(){let i={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===st&&(r.r=Ki(r.r),r.g=Ki(r.g),r.b=Ki(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===st&&(r.r=Fr(r.r),r.g=Fr(r.g),r.b=Fr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===tn?Us:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ns]:{primaries:e,whitePoint:n,transfer:Us,toXYZ:Zb,fromXYZ:Jb,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:n,transfer:st,toXYZ:Zb,fromXYZ:Jb,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),i}var Ke=PA();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ar,p0=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ar===void 0&&(Ar=Fs("canvas")),Ar.width=e.width,Ar.height=e.height;let r=Ar.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ki(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},RA=0,Vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:RA++}),this.uuid=Kr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Rh(r[o].image)):s.push(Rh(r[o]))}else s=Rh(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Rh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?p0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var CA=0,Ch=new K,$t=class i extends Ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mi,r=Mi,s=Yt,o=er,a=wi,l=ti,c=i.DEFAULT_ANISOTROPY,h=tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:CA++}),this.uuid=Kr(),this.name="",this.source=new Vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ch).x}get height(){return this.source.getSize(Ch).y}get depth(){return this.source.getSize(Ch).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==md)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case h0:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case d0:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case h0:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case d0:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=md;$t.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],p=l[8],d=l[1],u=l[5],f=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-y)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+y)<.1&&Math.abs(f+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,S=(u+1)/2,A=(g+1)/2,v=(h+d)/4,w=(p+y)/4,M=(f+m)/4;return E>S&&E>A?E<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(E),r=v/n,s=w/n):S>A?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=v/r,s=M/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=w/s,r=M/s),this.set(n,r,s,t),this}let x=Math.sqrt((m-f)*(m-f)+(p-y)*(p-y)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(p-y)/x,this.z=(d-h)/x,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},f0=class extends Ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new $t({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Vr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends f0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Bs=class extends $t{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wt,this.minFilter=wt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var m0=class extends $t{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wt,this.minFilter=wt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ft=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,a,l,c,h,p,d,u,f,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,p,d,u,f,y,m)}set(e,t,n,r,s,o,a,l,c,h,p,d,u,f,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=d,g[3]=u,g[7]=f,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Tr.setFromMatrixColumn(e,0).length(),s=1/Tr.setFromMatrixColumn(e,1).length(),o=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let d=o*h,u=o*p,f=a*h,y=a*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=u+f*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=f+u*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,u=l*p,f=c*h,y=c*p;t[0]=d+y*a,t[4]=f*a-u,t[8]=o*c,t[1]=o*p,t[5]=o*h,t[9]=-a,t[2]=u*a-f,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,u=l*p,f=c*h,y=c*p;t[0]=d-y*a,t[4]=-o*p,t[8]=f+u*a,t[1]=u+f*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,u=o*p,f=a*h,y=a*p;t[0]=l*h,t[4]=f*c-u,t[8]=d*c+y,t[1]=l*p,t[5]=y*c+d,t[9]=u*c-f,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,u=o*c,f=a*l,y=a*c;t[0]=l*h,t[4]=y-d*p,t[8]=f*p+u,t[1]=p,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*p+f,t[10]=d-y*p}else if(e.order==="XZY"){let d=o*l,u=o*c,f=a*l,y=a*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=d*p+y,t[5]=o*h,t[9]=u*p-f,t[2]=f*p-u,t[6]=a*h,t[10]=y*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kA,e,IA)}lookAt(e,t,n){let r=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),un.crossVectors(n,Jt),un.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),un.crossVectors(n,Jt)),un.normalize(),Ta.crossVectors(Jt,un),r[0]=un.x,r[4]=Ta.x,r[8]=Jt.x,r[1]=un.y,r[5]=Ta.y,r[9]=Jt.y,r[2]=un.z,r[6]=Ta.z,r[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],p=n[5],d=n[9],u=n[13],f=n[2],y=n[6],m=n[10],g=n[14],x=n[3],E=n[7],S=n[11],A=n[15],v=r[0],w=r[4],M=r[8],z=r[12],k=r[1],U=r[5],V=r[9],C=r[13],N=r[2],X=r[6],L=r[10],R=r[14],H=r[3],G=r[7],Z=r[11],re=r[15];return s[0]=o*v+a*k+l*N+c*H,s[4]=o*w+a*U+l*X+c*G,s[8]=o*M+a*V+l*L+c*Z,s[12]=o*z+a*C+l*R+c*re,s[1]=h*v+p*k+d*N+u*H,s[5]=h*w+p*U+d*X+u*G,s[9]=h*M+p*V+d*L+u*Z,s[13]=h*z+p*C+d*R+u*re,s[2]=f*v+y*k+m*N+g*H,s[6]=f*w+y*U+m*X+g*G,s[10]=f*M+y*V+m*L+g*Z,s[14]=f*z+y*C+m*R+g*re,s[3]=x*v+E*k+S*N+A*H,s[7]=x*w+E*U+S*X+A*G,s[11]=x*M+E*V+S*L+A*Z,s[15]=x*z+E*C+S*R+A*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],p=e[6],d=e[10],u=e[14],f=e[3],y=e[7],m=e[11],g=e[15],x=l*u-c*d,E=a*u-c*p,S=a*d-l*p,A=o*u-c*h,v=o*d-l*h,w=o*p-a*h;return t*(y*x-m*E+g*S)-n*(f*x-m*A+g*v)+r*(f*E-y*A+g*w)-s*(f*S-y*v+m*w)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(s*h-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],p=e[9],d=e[10],u=e[11],f=e[12],y=e[13],m=e[14],g=e[15],x=t*a-n*o,E=t*l-r*o,S=t*c-s*o,A=n*l-r*a,v=n*c-s*a,w=r*c-s*l,M=h*y-p*f,z=h*m-d*f,k=h*g-u*f,U=p*m-d*y,V=p*g-u*y,C=d*g-u*m,N=x*C-E*V+S*U+A*k-v*z+w*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/N;return e[0]=(a*C-l*V+c*U)*X,e[1]=(r*V-n*C-s*U)*X,e[2]=(y*w-m*v+g*A)*X,e[3]=(d*v-p*w-u*A)*X,e[4]=(l*k-o*C-c*z)*X,e[5]=(t*C-r*k+s*z)*X,e[6]=(m*S-f*w-g*E)*X,e[7]=(h*w-d*S+u*E)*X,e[8]=(o*V-a*k+c*M)*X,e[9]=(n*k-t*V-s*M)*X,e[10]=(f*v-y*S+g*x)*X,e[11]=(p*S-h*v-u*x)*X,e[12]=(a*z-o*U-l*M)*X,e[13]=(t*U-n*z+r*M)*X,e[14]=(y*E-f*A-m*x)*X,e[15]=(h*A-p*E+d*x)*X,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,p=a+a,d=s*c,u=s*h,f=s*p,y=o*h,m=o*p,g=a*p,x=l*c,E=l*h,S=l*p,A=n.x,v=n.y,w=n.z;return r[0]=(1-(y+g))*A,r[1]=(u+S)*A,r[2]=(f-E)*A,r[3]=0,r[4]=(u-S)*v,r[5]=(1-(d+g))*v,r[6]=(m+x)*v,r[7]=0,r[8]=(f+E)*w,r[9]=(m-x)*w,r[10]=(1-(d+y))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=Tr.set(r[0],r[1],r[2]).length(),a=Tr.set(r[4],r[5],r[6]).length(),l=Tr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),hi.copy(this);let c=1/o,h=1/a,p=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=p,hi.elements[9]*=p,hi.elements[10]*=p,t.setFromRotationMatrix(hi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=ni,l=!1){let c=this.elements,h=2*s/(t-e),p=2*s/(n-r),d=(t+e)/(t-e),u=(n+r)/(n-r),f,y;if(l)f=s/(o-s),y=o*s/(o-s);else if(a===ni)f=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Os)f=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=ni,l=!1){let c=this.elements,h=2/(t-e),p=2/(n-r),d=-(t+e)/(t-e),u=-(n+r)/(n-r),f,y;if(l)f=1/(o-s),y=o/(o-s);else if(a===ni)f=-2/(o-s),y=-(o+s)/(o-s);else if(a===Os)f=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Tr=new K,hi=new ft,kA=new K(0,0,0),IA=new K(1,1,1),un=new K,Ta=new K,Jt=new K,Kb=new ft,jb=new Pi,gn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],p=r[2],d=r[6],u=r[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ze(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kb.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kb,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jb.setFromEuler(this),this.setFromQuaternion(jb,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},LA=0,Qb=new K,Er=new Pi,Yi=new ft,Ea=new K,Es=new K,DA=new K,NA=new Pi,ex=new K(1,0,0),tx=new K(0,1,0),ix=new K(0,0,1),nx={type:"added"},UA={type:"removed"},Pr={type:"childadded",child:null},kh={type:"childremoved",child:null},Ih=!0,Lh=!0,ri=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:LA++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new K,t=new gn,n=new Pi,r=new K(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new Xe}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Ih,this.matrixWorldAutoUpdate=Lh,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(ex,e)}rotateY(e){return this.rotateOnAxis(tx,e)}rotateZ(e){return this.rotateOnAxis(ix,e)}translateOnAxis(e,t){return Qb.copy(e).applyQuaternion(this.quaternion),this.position.add(Qb.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ex,e)}translateY(e){return this.translateOnAxis(tx,e)}translateZ(e){return this.translateOnAxis(ix,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ea.copy(e):Ea.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Es,Ea,this.up):Yi.lookAt(Ea,Es,this.up),this.quaternion.setFromRotationMatrix(Yi),r&&(Yi.extractRotation(r.matrixWorld),Er.setFromRotationMatrix(Yi),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nx),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(UA),kh.child=e,this.dispatchEvent(kh),kh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nx),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,DA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,NA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),p=o(e.shapes),d=o(e.skeletons),u=o(e.animations),f=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),f.length>0&&(n.nodes=f)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ih}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ih=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lh=e}};ri.DEFAULT_UP=new K(0,1,0);var Ji=class extends ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},OA={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),u=.02,f=.005;c.inputState.pinching&&d>u+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(OA)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ji;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},l5={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Wn={h:0,s:0,l:0};function Dh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ke.workingColorSpace){if(e=Cd(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Dh(o,s,e+1/3),this.g=Dh(o,s,e),this.b=Dh(o,s,e-1/3)}return Ke.colorSpaceToWorking(this,r),this}setStyle(e,t=jt){function n(s){s!==void 0&&parseFloat(s)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let n=l5[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=Fr(e.r),this.g=Fr(e.g),this.b=Fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return Ke.workingToColorSpace(Gt.copy(this),e),Math.round(Ze(Gt.r*255,0,255))*65536+Math.round(Ze(Gt.g*255,0,255))*256+Math.round(Ze(Gt.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Gt.copy(this),t);let n=Gt.r,r=Gt.g,s=Gt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case n:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-n)/p+2;break;case s:l=(n-r)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=jt){Ke.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,n=Gt.g,r=Gt.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Wn),di.s===0&&(di.h=Wn.h),Wn.s===0&&(Wn.h=di.h);let n=Ls(di.h,Wn.h,t),r=Ls(di.s,Wn.s,t),s=Ls(di.l,Wn.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new Qe;Qe.NAMES=l5;var Gs=class extends ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new K,Wi=new K,Nh=new K,qi=new K,Rr=new K,Cr=new K,rx=new K,Uh=new K,Oh=new K,Fh=new K,Bh=new pt,zh=new pt,Gh=new pt,Vs=class i{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ui.subVectors(e,t),r.cross(ui);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ui.subVectors(r,t),Wi.subVectors(n,t),Nh.subVectors(e,t);let o=ui.dot(ui),a=ui.dot(Wi),l=ui.dot(Nh),c=Wi.dot(Wi),h=Wi.dot(Nh),p=o*c-a*a;if(p===0)return s.set(0,0,0),null;let d=1/p,u=(c*l-a*h)*d,f=(o*h-a*l)*d;return s.set(1-u-f,f,u)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Bh.setScalar(0),zh.setScalar(0),Gh.setScalar(0),Bh.fromBufferAttribute(e,t),zh.fromBufferAttribute(e,n),Gh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Bh,s.x),o.addScaledVector(zh,s.y),o.addScaledVector(Gh,s.z),o}static isFrontFacing(e,t,n,r){return ui.subVectors(n,t),Wi.subVectors(e,t),ui.cross(Wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),ui.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Rr.subVectors(r,n),Cr.subVectors(s,n),Uh.subVectors(e,n);let l=Rr.dot(Uh),c=Cr.dot(Uh);if(l<=0&&c<=0)return t.copy(n);Oh.subVectors(e,r);let h=Rr.dot(Oh),p=Cr.dot(Oh);if(h>=0&&p<=h)return t.copy(r);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Rr,o);Fh.subVectors(e,s);let u=Rr.dot(Fh),f=Cr.dot(Fh);if(f>=0&&u<=f)return t.copy(s);let y=u*c-l*f;if(y<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(Cr,a);let m=h*f-u*p;if(m<=0&&p-h>=0&&u-f>=0)return rx.subVectors(s,r),a=(p-h)/(p-h+(u-f)),t.copy(r).addScaledVector(rx,a);let g=1/(m+y+d);return o=y*g,a=d*g,t.copy(n).addScaledVector(Rr,o).addScaledVector(Cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wn=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(s,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(e.matrixWorld),this.union(Pa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ps),Ra.subVectors(this.max,Ps),kr.subVectors(e.a,Ps),Ir.subVectors(e.b,Ps),Lr.subVectors(e.c,Ps),!Vh(FA,kr,Ir,Lr,Ra)))return!1;pn.subVectors(Ir,kr),fn.subVectors(Lr,Ir),qn.subVectors(kr,Lr);let t=[0,-pn.z,pn.y,0,-fn.z,fn.y,0,-qn.z,qn.y,pn.z,0,-pn.x,fn.z,0,-fn.x,qn.z,0,-qn.x,-pn.y,pn.x,0,-fn.y,fn.x,0,-qn.y,qn.x,0];return Vh(t,kr,Ir,Lr,Ra)?(Ca.crossVectors(pn,fn),t=[Ca.x,Ca.y,Ca.z],Vh(t,kr,Ir,Lr,Ra)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new K,new K,new K,new K,new K,new K,new K,new K],pi=new K,Pa=new wn,kr=new K,Ir=new K,Lr=new K,pn=new K,fn=new K,qn=new K,Ps=new K,Ra=new K,Ca=new K,$n=new K,FA=[1,0,0,0,1,0,0,0,1];function Vh(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){$n.fromArray(i,s);let a=r.x*Math.abs($n.x)+r.y*Math.abs($n.y)+r.z*Math.abs($n.z),l=e.dot($n),c=t.dot($n),h=n.dot($n);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Mt=new K,ka=new je,BA=0,At=class extends Ei{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:BA++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=t5,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=e!==void 0?kd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ka.fromBufferAttribute(this,t),ka.applyMatrix3(e),this.setXY(t,ka.x,ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):o5(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):a5(e,this.array)}};var Xs=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Hs=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qt=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},zA=new wn,Rs=new K,Xh=new K,yn=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zA.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);let t=Rs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Rs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(Xh)),this.expandByPoint(Rs.copy(e.center).sub(Xh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},GA=0,ii=new ft,Hh=new ri,Dr=new K,Kt=new wn,Cs=new wn,vi=new K,Ia=new K,La=new K,Zt=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:GA++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hA(e)?Hs:Xs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return Hh.lookAt(e),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Kt.setFromBufferAttribute(s),this.morphTargetsRelative?(Ia.addVectors(this.boundingBox.min,Kt.min),La.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Ia),this.boundingBox.expandByPoint(La)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ia.addVectors(Kt.min,Cs.min),La.addVectors(Kt.max,Cs.max),Kt.expandByPoint(Ia),Kt.expandByPoint(La)):(Kt.expandByPoint(Cs.min),Kt.expandByPoint(Cs.max))}Kt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)vi.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(vi));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vi.fromBufferAttribute(a,c),l&&(Dr.fromBufferAttribute(e,c),vi.add(Dr)),r=Math.max(r,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)a[z]=new K,l[z]=new K;let h=new K,p=new K,d=new K,u=new je,f=new je,y=new je,m=new K,g=new K;function x(z,k,U){c[z]=c[k]=c[U]=1,h.fromBufferAttribute(n,z),p.fromBufferAttribute(n,k),d.fromBufferAttribute(n,U),u.fromBufferAttribute(s,z),f.fromBufferAttribute(s,k),y.fromBufferAttribute(s,U),p.sub(h),d.sub(h),f.sub(u),y.sub(u);let V=1/(f.x*y.y-y.x*f.y);isFinite(V)&&(m.copy(p).multiplyScalar(y.y).addScaledVector(d,-f.y).multiplyScalar(V),g.copy(d).multiplyScalar(f.x).addScaledVector(p,-y.x).multiplyScalar(V),a[z].add(m),a[k].add(m),a[U].add(m),l[z].add(g),l[k].add(g),l[U].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let z=0,k=E.length;z<k;++z){let U=E[z],V=U.start,C=U.count;for(let N=V,X=Math.min(e.count,V+C);N<X;N+=3)x(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new K,A=new K,v=new K,w=new K;function M(z){v.fromBufferAttribute(r,z),w.copy(v);let k=a[z];S.copy(k),S.sub(v.multiplyScalar(v.dot(k))).normalize(),S.lengthSq()===0&&(Math.abs(w.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(w,S).normalize()),A.crossVectors(w,k);let V=A.dot(l[z])<0?-1:1;o.setXYZW(z,S.x,S.y,S.z,V)}for(let z=0,k=n.count;z<k;++z)c[z]&&M(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let r=new K,s=new K,o=new K,a=new K,l=new K,c=new K,h=new K,p=new K;if(e)for(let d=0,u=e.count;d<u;d+=3){let f=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,s),p.subVectors(r,s),h.cross(p),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),p.subVectors(r,s),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vi.fromBufferAttribute(e,t),vi.normalize(),e.setXYZ(t,vi.x,vi.y,vi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,p=a.normalized,d=new c.constructor(l.length*h),u=0,f=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?u=l[y]*a.data.stride+a.offset:u=l[y]*h;for(let g=0;g<h;g++)d[f++]=c[u++]}return new At(d,h,p)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,p=c.length;h<p;h++){let d=c[h],u=e(d,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let u=c[p];h.push(u.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],p=s[c];for(let d=0,u=p.length;d<u;d++)h.push(p[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yh=new K,VA=new K,XA=new Xe,fi=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Yh.subVectors(n,t).cross(VA.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Yh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||XA.getNormalMatrix(e),r=this.coplanarPoint(Yh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},HA=0,ji=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:HA++}),this.uuid=Kr(),this.name="",this.type="Material",this.blending=Zr,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sd,this.blendDst=od,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=i0,this.stencilZFail=i0,this.stencilZPass=i0,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zi=new K,Wh=new K,Da=new K,Na=new K,Hr=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Wh.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),Na.copy(this.origin).sub(Wh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Da),a=Na.dot(this.direction),l=-Na.dot(Da),c=Na.lengthSq(),h=Math.abs(1-o*o),p,d,u,f;if(h>0)if(p=o*l-a,d=o*a-l,f=s*h,p>=0)if(d>=-f)if(d<=f){let y=1/h;p*=y,d*=y,u=p*(p+o*d+2*a)+d*(o*p+d+2*l)+c}else d=s,p=Math.max(0,-(o*d+a)),u=-p*p+d*(d+2*l)+c;else d=-s,p=Math.max(0,-(o*d+a)),u=-p*p+d*(d+2*l)+c;else d<=-f?(p=Math.max(0,-(-o*s+a)),d=p>0?-s:Math.min(Math.max(-s,-l),s),u=-p*p+d*(d+2*l)+c):d<=f?(p=0,d=Math.min(Math.max(-s,-l),s),u=d*(d+2*l)+c):(p=Math.max(0,-(o*s+a)),d=p>0?s:Math.min(Math.max(-s,-l),s),u=-p*p+d*(d+2*l)+c);else d=o>0?-s:s,p=Math.max(0,-(o*d+a)),u=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Wh).addScaledVector(Da,d),u}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),r=Zi.dot(Zi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),p>=0?(a=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(a=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=e.x-o.x,d=e.y-o.y,u=e.z-o.z,f=t.x-o.x,y=t.y-o.y,m=t.z-o.z,g=n.x-o.x,x=n.y-o.y,E=n.z-o.z,S=Math.abs(l),A=Math.abs(c),v=Math.abs(h),w,M,z,k,U,V,C,N,X,L,R,H;if(S>=A&&S>=v?(z=l,V=p,X=f,H=g,l>=0?(w=c,M=h,k=d,U=u,C=y,N=m,L=x,R=E):(w=h,M=c,k=u,U=d,C=m,N=y,L=E,R=x)):A>=v?(z=c,V=d,X=y,H=x,c>=0?(w=h,M=l,k=u,U=p,C=m,N=f,L=E,R=g):(w=l,M=h,k=p,U=u,C=f,N=m,L=g,R=E)):(z=h,V=u,X=m,H=E,h>=0?(w=l,M=c,k=p,U=d,C=f,N=y,L=g,R=x):(w=c,M=l,k=d,U=p,C=y,N=f,L=x,R=g)),z===0)return null;let G=w/z,Z=M/z,re=1/z,ce=k-G*V,Ie=U-Z*V,Y=C-G*X,ne=N-Z*X,se=L-G*H,ve=R-Z*H,he=se*ne-ve*Y,Ee=ce*ve-Ie*se,Ve=Y*Ie-ne*ce;if(r){if(he<0||Ee<0||Ve<0)return null}else if((he<0||Ee<0||Ve<0)&&(he>0||Ee>0||Ve>0))return null;let Pe=he+Ee+Ve;if(Pe===0)return null;let ze=re*(he*V+Ee*X+Ve*H);return(Pe>0?ze<0:ze>0)?null:this.at(ze/Pe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},g0=class extends ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=ad,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sx=new ft,Zn=new Hr,Ua=new yn,ox=new K,Oa=new K,Fa=new K,Ba=new K,ax=new K,lx=new K,cx=new K,za=new je,Ga=new je,Va=new je,qh=new pt,Xa=new pt,hx=new K,Ha=new K,Ri=class extends ri{constructor(e=new Zt,t=new g0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){Xa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let p=l[c];p!==0&&(qh.fromBufferAttribute(o[c],t),a?Xa.addScaledVector(qh,p):Xa.addScaledVector(qh.sub(n),p))}n.add(Xa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Zn.copy(e.ray).recast(e.near),!(Ua.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(Ua,ox)===null||Zn.origin.distanceToSquared(ox)>(e.far-e.near)**2))&&(sx.copy(s).invert(),Zn.copy(e.ray).applyMatrix4(sx),!(n.boundingBox!==null&&Zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zn)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,d=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,y=d.length;f<y;f++){let m=d[f],g=o[m.materialIndex],x=Math.max(m.start,u.start),E=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let S=x,A=E;S<A;S+=3){let v=a.getX(S),w=a.getX(S+1),M=a.getX(S+2);r=Ya(this,g,e,n,c,h,p,v,w,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let f=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let m=f,g=y;m<g;m+=3){let x=a.getX(m),E=a.getX(m+1),S=a.getX(m+2);r=Ya(this,o,e,n,c,h,p,x,E,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,y=d.length;f<y;f++){let m=d[f],g=o[m.materialIndex],x=Math.max(m.start,u.start),E=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let S=x,A=E;S<A;S+=3){let v=S,w=S+1,M=S+2;r=Ya(this,g,e,n,c,h,p,v,w,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let f=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let m=f,g=y;m<g;m+=3){let x=m,E=m+1,S=m+2;r=Ya(this,o,e,n,c,h,p,x,E,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function YA(i,e,t,n,r,s,o,a){let l;if(e.side===Wt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===vn,a),l===null)return null;Ha.copy(a),Ha.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ha);return c<t.near||c>t.far?null:{distance:c,point:Ha.clone(),object:i}}function Ya(i,e,t,n,r,s,o,a,l,c){i.getVertexAttribute("position",a,Oa),i.getVertexAttribute("position",l,Fa),i.getVertexAttribute("position",c,Ba);let h=YA(i,e,t,n,Oa,Fa,Ba,hx);if(h){let p=new K;Vs.getBarycoord(hx,Oa,Fa,Ba,p),r&&(i.getVertexAttribute("uv",a,za),i.getVertexAttribute("uv",l,Ga),i.getVertexAttribute("uv",c,Va),h.uv=new je().addScaledVector(za,p.x).addScaledVector(Ga,p.y).addScaledVector(Va,p.z)),s&&(i.getVertexAttribute("uv1",a,za),i.getVertexAttribute("uv1",l,Ga),i.getVertexAttribute("uv1",c,Va),h.uv1=new je().addScaledVector(za,p.x).addScaledVector(Ga,p.y).addScaledVector(Va,p.z)),o&&(i.getVertexAttribute("normal",a,ax),i.getVertexAttribute("normal",l,lx),i.getVertexAttribute("normal",c,cx),h.normal=new K().addScaledVector(ax,p.x).addScaledVector(lx,p.y).addScaledVector(cx,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new K,materialIndex:0};Vs.getNormal(Oa,Fa,Ba,d.normal),h.face=d,h.barycoord=p}return h}var w0=class extends $t{constructor(e=null,t=1,n=1,r,s,o,a,l,c=wt,h=wt,p,d){super(null,o,a,l,c,h,r,s,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=new yn,WA=new je(.5,.5),Wa=new K,Kn=class{constructor(e=new fi,t=new fi,n=new fi,r=new fi,s=new fi,o=new fi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],p=s[5],d=s[6],u=s[7],f=s[8],y=s[9],m=s[10],g=s[11],x=s[12],E=s[13],S=s[14],A=s[15];if(r[0].setComponents(c-o,u-h,g-f,A-x).normalize(),r[1].setComponents(c+o,u+h,g+f,A+x).normalize(),r[2].setComponents(c+a,u+p,g+y,A+E).normalize(),r[3].setComponents(c-a,u-p,g-y,A-E).normalize(),n)r[4].setComponents(l,d,m,S).normalize(),r[5].setComponents(c-l,u-d,g-m,A-S).normalize();else if(r[4].setComponents(c-l,u-d,g-m,A-S).normalize(),t===ni)r[5].setComponents(c+l,u+d,g+m,A+S).normalize();else if(t===Os)r[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(e){Jn.center.set(0,0,0);let t=WA.distanceTo(e.center);return Jn.radius=.7071067811865476+t,Jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Wa.x=r.normal.x>0?e.max.x:e.min.x,Wa.y=r.normal.y>0?e.max.y:e.min.y,Wa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dx=new ft,y0=class i{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];dx.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Kn),n[r].setFromProjectionMatrix(dx,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Kn),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var _0=class extends ji{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},b0=new K,x0=new K,ux=new ft,ks=new Hr,qa=new yn,$h=new K,px=new K,v0=class extends ri{constructor(e=new Zt,t=new _0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)b0.fromBufferAttribute(t,r-1),x0.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=b0.distanceTo(x0);e.setAttribute("lineDistance",new qt(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),qa.radius+=s,e.ray.intersectsSphere(qa)===!1)return;ux.copy(r).invert(),ks.copy(e.ray).applyMatrix4(ux);let a=s/r.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let y=u,m=f-1;y<m;y+=c){let g=h.getX(y),x=h.getX(y+1),E=$a(this,e,ks,l,g,x,y);E&&t.push(E)}if(this.isLineLoop){let y=h.getX(f-1),m=h.getX(u),g=$a(this,e,ks,l,y,m,f-1);g&&t.push(g)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let y=u,m=f-1;y<m;y+=c){let g=$a(this,e,ks,l,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=$a(this,e,ks,l,f-1,u,f-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function $a(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(b0.fromBufferAttribute(a,r),x0.fromBufferAttribute(a,s),t.distanceSqToSegment(b0,x0,$h,px)>n)return;$h.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($h);if(!(c<e.near||c>e.far))return{distance:c,point:px.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var fx=new K,mx=new K,Ys=class extends v0{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)fx.fromBufferAttribute(t,r),mx.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+fx.distanceTo(mx);e.setAttribute("lineDistance",new qt(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var S0=class extends ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gx=new ft,Qh=new Hr,Za=new yn,Ja=new K,Yr=class extends ri{constructor(e=new Zt,t=new S0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),Za.radius+=s,e.ray.intersectsSphere(Za)===!1)return;gx.copy(r).invert(),Qh.copy(e.ray).applyMatrix4(gx);let a=s/r.getMaxScaleOnAxis(),l=a*a,c=n.index,p=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let f=d,y=u;f<y;f++){let m=c.getX(f);Ja.fromBufferAttribute(p,m),wx(Ja,m,l,r,e,t,this)}}else{let d=Math.max(0,o.start),u=Math.min(p.count,o.start+o.count);for(let f=d,y=u;f<y;f++)Ja.fromBufferAttribute(p,f),wx(Ja,f,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function wx(i,e,t,n,r,s,o){let a=Qh.distanceSqToPoint(i);if(a<t){let l=new K;Qh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ws=class extends $t{constructor(e=[],t=en,n,r,s,o,a,l,c,h){super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Qi=class extends $t{constructor(e,t,n=mi,r,s,o,a=wt,l=wt,c,h=Ti,p=1){if(h!==Ti&&h!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qs=class extends Qi{constructor(e,t=mi,n=en,r,s,o=wt,a=wt,l,c=Ti){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,r,s,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$s=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wr=class i extends Zt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],p=[],d=0,u=0;f("z","y","x",-1,-1,n,t,e,o,s,0),f("z","y","x",1,-1,n,t,-e,o,s,1),f("x","z","y",1,1,e,n,t,r,o,2),f("x","z","y",1,-1,e,n,-t,r,o,3),f("x","y","z",1,-1,e,t,n,r,s,4),f("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(p,2));function f(y,m,g,x,E,S,A,v,w,M,z){let k=S/w,U=A/M,V=S/2,C=A/2,N=v/2,X=w+1,L=M+1,R=0,H=0,G=new K;for(let Z=0;Z<L;Z++){let re=Z*U-C;for(let ce=0;ce<X;ce++){let Ie=ce*k-V;G[y]=Ie*x,G[m]=re*E,G[g]=N,c.push(G.x,G.y,G.z),G[y]=0,G[m]=0,G[g]=v>0?1:-1,h.push(G.x,G.y,G.z),p.push(ce/w),p.push(1-Z/M),R+=1}}for(let Z=0;Z<M;Z++)for(let re=0;re<w;re++){let ce=d+re+X*Z,Ie=d+re+X*(Z+1),Y=d+(re+1)+X*(Z+1),ne=d+(re+1)+X*Z;l.push(ce,Ie,ne),l.push(Ie,Y,ne),H+=6}a.addGroup(u,H,z),u+=H,d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Zs=class i extends Zt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,p=e/a,d=t/l,u=[],f=[],y=[],m=[];for(let g=0;g<h;g++){let x=g*d-o;for(let E=0;E<c;E++){let S=E*p-s;f.push(S,-x,0),y.push(0,0,1),m.push(E/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let E=x+c*g,S=x+c*(g+1),A=x+1+c*(g+1),v=x+1+c*g;u.push(E,S,v),u.push(S,A,v)}this.setIndex(u),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(y,3)),this.setAttribute("uv",new qt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function nr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(yx(r))r.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(yx(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Vt(i){let e={};for(let t=0;t<i.length;t++){let n=nr(i[t]);for(let r in n)e[r]=n[r]}return e}function yx(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qA(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ld(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var c5={clone:nr,merge:Vt},$A=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ZA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$A,this.fragmentShader=ZA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=qA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(r.value);break;case"v2":this.uniforms[n].value=new je().fromArray(r.value);break;case"v3":this.uniforms[n].value=new K().fromArray(r.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},M0=class extends si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var A0=class extends ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},T0=class extends ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Nr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var _n=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];i:{e:{let o;t:{n:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break i}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},E0=class extends _n{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kh:s=e,a=2*t-n;break;case jh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kh:o=e,l=2*n-t;break;case jh:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,u=this._weightNext,f=(n-t)/(r-t),y=f*f,m=y*f,g=-d*m+2*d*y-d*f,x=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*f+1,E=(-1-u)*m+(1.5+u)*y+.5*f,S=u*m-u*y;for(let A=0;A!==a;++A)s[A]=g*o[h+A]+x*o[c+A]+E*o[l+A]+S*o[p+A];return s}},P0=class extends _n{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),p=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*p+o[l+d]*h;return s}},R0=class extends _n{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},C0=class extends _n{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let f=(n-t)/(r-t),y=1-f;for(let m=0;m!==a;++m)s[m]=o[c+m]*y+o[l+m]*f;return s}let d=a*2,u=e-1;for(let f=0;f!==a;++f){let y=o[c+f],m=o[l+f],g=u*d+f*2,x=p[g],E=p[g+1],S=e*d+f*2,A=h[S],v=h[S+1],w=KA(n,t,x,A,r);s[f]=h5(w,y,E,v,m)}return s}};function h5(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function JA(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function KA(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let a=h5(s,e,t,n,r)-i;if(Math.abs(a)<1e-10)break;let l=JA(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var ei=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nr(t,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Nr(e.times,Array),values:Nr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Ka(e.settings)&&(n.settings={inTangents:Nr(e.settings.inTangents,Array),outTangents:Nr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new R0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new P0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new E0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new C0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ds:t=this.InterpolantFactoryMethodDiscrete;break;case u0:t=this.InterpolantFactoryMethodLinear;break;case t0:t=this.InterpolantFactoryMethodSmooth;break;case Zh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ds;case this.InterpolantFactoryMethodLinear:return u0;case this.InterpolantFactoryMethodSmooth:return t0;case this.InterpolantFactoryMethodBezier:return Zh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ka(this.settings)&&(_x(this.settings.inTangents,e),_x(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ka(this.settings)&&(bx(this.settings.inTangents,e),bx(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Be("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&uA(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){Be("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===t0,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let p=a*n,d=p-n,u=p+n;for(let f=0;f!==n;++f){let y=t[p+f];if(y!==t[d+f]||y!==t[u+f]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let p=a*n,d=o*n;for(let u=0;u!==n;++u)t[d+u]=t[p+u]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ka(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function _x(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function bx(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=u0;var bn=class extends ei{constructor(e,t,n){super(e,t,n)}};bn.prototype.ValueTypeName="bool";bn.prototype.ValueBufferType=Array;bn.prototype.DefaultInterpolation=Ds;bn.prototype.InterpolantFactoryMethodLinear=void 0;bn.prototype.InterpolantFactoryMethodSmooth=void 0;var k0=class extends ei{constructor(e,t,n,r){super(e,t,n,r)}};k0.prototype.ValueTypeName="color";var I0=class extends ei{constructor(e,t,n,r){super(e,t,n,r)}};I0.prototype.ValueTypeName="number";var L0=class extends _n{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)Pi.slerpFlat(s,0,o,c-a,o,c,l);return s}},Js=class extends ei{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new L0(this.times,this.values,this.getValueSize(),e)}};Js.prototype.ValueTypeName="quaternion";Js.prototype.InterpolantFactoryMethodSmooth=void 0;var xn=class extends ei{constructor(e,t,n){super(e,t,n)}};xn.prototype.ValueTypeName="string";xn.prototype.ValueBufferType=Array;xn.prototype.DefaultInterpolation=Ds;xn.prototype.InterpolantFactoryMethodLinear=void 0;xn.prototype.InterpolantFactoryMethodSmooth=void 0;var D0=class extends ei{constructor(e,t,n,r){super(e,t,n,r)}};D0.prototype.ValueTypeName="vector";var N0=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let u=c[p],f=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},d5=new N0,U0=class{constructor(e){this.manager=e!==void 0?e:d5,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};U0.DEFAULT_MATERIAL_NAME="__DEFAULT";var ja=new K,Qa=new Pi,Si=new K,Ks=class extends ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ja,Qa,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,Si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ja,Qa,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,Si.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},mn=new K,xx=new je,vx=new je,Ht=class extends Ks{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mn.x,mn.y).multiplyScalar(-e/mn.z),mn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mn.x,mn.y).multiplyScalar(-e/mn.z)}getViewSize(e,t){return this.getViewBounds(e,xx,vx),t.subVectors(vx,xx)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Is*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var O0=class extends Ks{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ur=-90,Or=1,qr=class extends ri{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ht(Ur,Or,e,t);r.layers=this.layers,this.add(r);let s=new Ht(Ur,Or,e,t);s.layers=this.layers,this.add(s);let o=new Ht(Ur,Or,e,t);o.layers=this.layers,this.add(o);let a=new Ht(Ur,Or,e,t);a.layers=this.layers,this.add(a);let l=new Ht(Ur,Or,e,t);l.layers=this.layers,this.add(l);let c=new Ht(Ur,Or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,d,u),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},F0=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Dd="\\[\\]\\.:\\/",jA=new RegExp("["+Dd+"]","g"),Nd="[^"+Dd+"]",QA="[^"+Dd.replace("\\.","")+"]",eT=/((?:WC+[\/:])*)/.source.replace("WC",Nd),tT=/(WCOD+)?/.source.replace("WCOD",QA),iT=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nd),nT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nd),rT=new RegExp("^"+eT+tT+iT+nT+"$"),sT=["material","materials","bones","map"],e0=["__proto__","constructor","prototype"],ed=class{constructor(e,t,n){let r=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jA,"")}static parseTrackName(e){let t=rT.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);sT.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(e0.includes(n)||e0.includes(t.objectIndex)||e0.includes(r)||e0.includes(s)){Be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){Be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=ed;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fZ=new Float32Array(1);var td=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};function Ud(i,e,t,n){let r=oT(n);switch(t){case xd:return i*e;case Sd:return i*e/r.components*r.byteLength;case X0:return i*e/r.components*r.byteLength;case Mn:return i*e*2/r.components*r.byteLength;case H0:return i*e*2/r.components*r.byteLength;case vd:return i*e*3/r.components*r.byteLength;case wi:return i*e*4/r.components*r.byteLength;case Y0:return i*e*4/r.components*r.byteLength;case io:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ro:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case q0:case Z0:return Math.max(i,16)*Math.max(e,8)/4;case W0:case $0:return Math.max(i,8)*Math.max(e,8)/2;case J0:case K0:case Q0:case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case j0:case oo:case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case gl:case wl:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _l:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ao:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function oT(i){switch(i){case ti:case wd:return{byteLength:1,components:1};case Jr:case yd:case gi:return{byteLength:2,components:1};case G0:case V0:return{byteLength:2,components:4};case mi:case z0:case oi:return{byteLength:4,components:1};case _d:case bd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function L5(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function lT(i){let e=new WeakMap;function t(l,c){let h=l.array,p=l.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,p),l.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=i.HALF_FLOAT;else if(h instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let p=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,p);else{d.sort(r);let u=0;for(let f=1;f<d.length;f++){let y=d[u],m=d[f];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++u,d[u]=m)}d.length=u+1;for(let f=0,y=d.length;f<y;f++){let m=d[f];i.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:o,update:a}}var cT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hT=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,dT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mT=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,gT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wT=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,yT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_T=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xT=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,vT=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ST=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,MT=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,AT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,TT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ET=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,PT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,RT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,CT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,IT=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,LT=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,DT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,NT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,UT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,OT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,FT="gl_FragColor = linearToOutputTexel( gl_FragColor );",BT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,GT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,VT=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,XT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,HT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,YT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,WT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$T=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ZT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,JT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,KT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jT=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,QT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,eE=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,tE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iE=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rE=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,oE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,aE=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hE=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,dE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,yE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_E=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vE=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,SE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ME=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,AE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,EE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,PE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,IE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,LE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,DE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,NE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,UE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,OE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,FE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,BE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,GE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,VE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,XE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,HE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,YE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,WE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,qE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$E=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ZE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,JE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,KE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,jE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,QE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e8=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t8=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,i8=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,n8=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,r8=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,s8=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,o8=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,a8=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l8=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c8=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h8=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d8=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u8=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p8=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f8=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,m8=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,g8=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,w8=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,y8=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_8=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b8=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,x8=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,v8=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,S8=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M8=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A8=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T8=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,E8=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P8=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,R8=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,C8=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k8=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I8=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,L8=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D8=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,N8=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U8=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,O8=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,F8=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B8=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,z8=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,G8=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qe={alphahash_fragment:cT,alphahash_pars_fragment:hT,alphamap_fragment:dT,alphamap_pars_fragment:uT,alphatest_fragment:pT,alphatest_pars_fragment:fT,aomap_fragment:mT,aomap_pars_fragment:gT,batching_pars_vertex:wT,batching_vertex:yT,begin_vertex:_T,beginnormal_vertex:bT,bsdfs:xT,iridescence_fragment:vT,bumpmap_pars_fragment:ST,clipping_planes_fragment:MT,clipping_planes_pars_fragment:AT,clipping_planes_pars_vertex:TT,clipping_planes_vertex:ET,color_fragment:PT,color_pars_fragment:RT,color_pars_vertex:CT,color_vertex:kT,common:IT,defaultnormal_vertex:LT,displacementmap_pars_vertex:DT,displacementmap_vertex:NT,emissivemap_fragment:UT,emissivemap_pars_fragment:OT,colorspace_fragment:FT,colorspace_pars_fragment:BT,envmap_fragment:zT,envmap_common_pars_fragment:GT,envmap_pars_fragment:VT,envmap_pars_vertex:XT,envmap_physical_pars_fragment:eE,envmap_vertex:HT,fog_vertex:YT,fog_pars_vertex:WT,fog_fragment:qT,fog_pars_fragment:$T,gradientmap_pars_fragment:ZT,lightmap_pars_fragment:JT,lights_lambert_fragment:KT,lights_lambert_pars_fragment:jT,lights_pars_begin:QT,lights_toon_fragment:tE,lights_toon_pars_fragment:iE,lights_phong_fragment:nE,lights_phong_pars_fragment:rE,lights_physical_fragment:sE,lights_physical_pars_fragment:oE,lights_fragment_begin:aE,lights_fragment_maps:lE,lights_fragment_end:cE,lightprobes_pars_fragment:hE,logdepthbuf_fragment:dE,logdepthbuf_pars_fragment:uE,logdepthbuf_pars_vertex:pE,logdepthbuf_vertex:fE,map_fragment:mE,map_pars_fragment:gE,map_particle_fragment:wE,map_particle_pars_fragment:yE,metalnessmap_fragment:_E,metalnessmap_pars_fragment:bE,morphinstance_vertex:xE,morphcolor_vertex:vE,morphnormal_vertex:SE,morphtarget_pars_vertex:ME,morphtarget_vertex:AE,normal_fragment_begin:TE,normal_fragment_maps:EE,normal_pars_fragment:PE,normal_pars_vertex:RE,normal_vertex:CE,normalmap_pars_fragment:kE,clearcoat_normal_fragment_begin:IE,clearcoat_normal_fragment_maps:LE,clearcoat_pars_fragment:DE,iridescence_pars_fragment:NE,opaque_fragment:UE,packing:OE,premultiplied_alpha_fragment:FE,project_vertex:BE,dithering_fragment:zE,dithering_pars_fragment:GE,roughnessmap_fragment:VE,roughnessmap_pars_fragment:XE,shadowmap_pars_fragment:HE,shadowmap_pars_vertex:YE,shadowmap_vertex:WE,shadowmask_pars_fragment:qE,skinbase_vertex:$E,skinning_pars_vertex:ZE,skinning_vertex:JE,skinnormal_vertex:KE,specularmap_fragment:jE,specularmap_pars_fragment:QE,tonemapping_fragment:e8,tonemapping_pars_fragment:t8,transmission_fragment:i8,transmission_pars_fragment:n8,uv_pars_fragment:r8,uv_pars_vertex:s8,uv_vertex:o8,worldpos_vertex:a8,background_vert:l8,background_frag:c8,backgroundCube_vert:h8,backgroundCube_frag:d8,cube_vert:u8,cube_frag:p8,depth_vert:f8,depth_frag:m8,distance_vert:g8,distance_frag:w8,equirect_vert:y8,equirect_frag:_8,linedashed_vert:b8,linedashed_frag:x8,meshbasic_vert:v8,meshbasic_frag:S8,meshlambert_vert:M8,meshlambert_frag:A8,meshmatcap_vert:T8,meshmatcap_frag:E8,meshnormal_vert:P8,meshnormal_frag:R8,meshphong_vert:C8,meshphong_frag:k8,meshphysical_vert:I8,meshphysical_frag:L8,meshtoon_vert:D8,meshtoon_frag:N8,points_vert:U8,points_frag:O8,shadow_vert:F8,shadow_frag:B8,sprite_vert:z8,sprite_frag:G8},uo=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ws(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Wr(5,5,5),s=new si({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:jn});s.uniforms.tEquirect.value=t;let o=new Ri(r,s),a=t.minFilter;return t.minFilter===er&&(t.minFilter=Yt),new qr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Ml=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new qr(1,10,null),this._boxMesh=new Ri(new Wr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===en||e.mapping===Sn?(this._cubemapMaterial===null&&(this._cubemapMaterial=p5(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=u5(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=p5(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=u5(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Al(i,e,t){return new uo(i,{minFilter:er,generateMipmaps:e,type:gi,colorSpace:Ns,depthBuffer:t})}function Qr(i,e,t){return new si({name:i,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:Wt,blending:jn,depthTest:!1,depthWrite:!1})}function u5(i){return Qr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function p5(i){return Qr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var V8=256,f5=256,X8=512,Bd=class{constructor(e){this._cubeMapGenerator=new Ml(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(lo(6/s),16),V8),a=Math.min(2*o,f5),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Al(o,!1,!1),n.texture.minFilter=Yt);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=H8());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(p.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===en||e.mapping===Sn?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(lo(r),f5),X8);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Al(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function H8(){return Qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var xe={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Di={basic:{uniforms:Vt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Vt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Vt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Vt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Vt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Qe(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Vt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Vt([xe.points,xe.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Vt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Vt([xe.common,xe.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Vt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Vt([xe.sprite,xe.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Vt([xe.common,xe.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Vt([xe.lights,xe.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Di.physical={uniforms:Vt([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var vl={r:0,b:0,g:0},Y8=new ft,D5=new Xe;D5.set(-1,0,0,0,1,0,0,0,1);function W8(i,e,t,n,r,s){let o=new Qe(0),a=r===!0?0:1,l,c,h=null,p=0,d=null,u=new WeakMap,f=null;function y(A){let v=A.isScene===!0?A.background:null;if(v&&v.isTexture){let w=v.mapping;(w===en||w===Sn||w===eo||w===to)&&A.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=m(A):v=e.get(v)}return v}function m(A){let v=A.background,w=u.get(A);w===void 0&&(w={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){w.texture.removeEventListener("dispose",w.onTextureDispose),w.texture=null,w.renderTarget.dispose(),w.renderTarget=null}},u.set(A,w));let M=A.backgroundBlurriness;if(w.texture!==v||w.version!==v.pmremVersion||w.blurriness!==M){let z=v.image;if(!(z&&(v.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;f===null&&(f=new Bd(i)),w.renderTarget=f.fromTexture(v,M,w.renderTarget),w.texture!==v&&(w.texture!==null&&w.texture.removeEventListener("dispose",w.onTextureDispose),v.addEventListener("dispose",w.onTextureDispose),w.texture=v),w.version=v.pmremVersion,w.blurriness=M}return w.renderTarget.texture}function g(A){let v=!1,w=y(A);w===null?E(o,a):w&&w.isColor&&(E(w,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(A,v){let w=y(v);w&&w.isCubeTexture?(c===void 0&&(c=new Ri(new Wr(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:nr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,z,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Y8.makeRotationFromEuler(v.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(D5),c.material.toneMapped=Ke.getTransfer(w.colorSpace)!==st,(h!==w||p!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,p=w.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Ri(new Zs(2,2),new si({name:"BackgroundMaterial",uniforms:nr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(w.colorSpace)!==st,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||p!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,p=w.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,v){A.getRGB(vl,Ld(i)),t.buffers.color.setClear(vl.r,vl.g,vl.b,v,s)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(A,v=1){o.set(A),a=v,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,E(o,a)},render:g,addToRenderList:x,dispose:S}}function q8(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(U,V,C,N,X){let L=!1,R=p(U,N,C,V);s!==R&&(s=R,c(s.object)),L=u(U,N,C,X),L&&f(U,N,C,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,S(U,V,C,N),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function p(U,V,C,N){let X=N.wireframe===!0,L=n[V.id];L===void 0&&(L={},n[V.id]=L);let R=U.isInstancedMesh===!0?U.id:0,H=L[R];H===void 0&&(H={},L[R]=H);let G=H[C.id];G===void 0&&(G={},H[C.id]=G);let Z=G[X];return Z===void 0&&(Z=d(l()),G[X]=Z),Z}function d(U){let V=[],C=[],N=[];for(let X=0;X<t;X++)V[X]=0,C[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:C,attributeDivisors:N,object:U,attributes:{},index:null}}function u(U,V,C,N){let X=s.attributes,L=V.attributes,R=0,H=C.getAttributes();for(let G in H)if(H[G].location>=0){let re=X[G],ce=L[G];if(ce===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(ce=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(ce=U.instanceColor)),re===void 0||re.attribute!==ce||ce&&re.data!==ce.data)return!0;R++}return s.attributesNum!==R||s.index!==N}function f(U,V,C,N){let X={},L=V.attributes,R=0,H=C.getAttributes();for(let G in H)if(H[G].location>=0){let re=L[G];re===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(re=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(re=U.instanceColor));let ce={};ce.attribute=re,re&&re.data&&(ce.data=re.data),X[G]=ce,R++}s.attributes=X,s.attributesNum=R,s.index=N}function y(){let U=s.newAttributes;for(let V=0,C=U.length;V<C;V++)U[V]=0}function m(U){g(U,0)}function g(U,V){let C=s.newAttributes,N=s.enabledAttributes,X=s.attributeDivisors;C[U]=1,N[U]===0&&(i.enableVertexAttribArray(U),N[U]=1),X[U]!==V&&(i.vertexAttribDivisor(U,V),X[U]=V)}function x(){let U=s.newAttributes,V=s.enabledAttributes;for(let C=0,N=V.length;C<N;C++)V[C]!==U[C]&&(i.disableVertexAttribArray(C),V[C]=0)}function E(U,V,C,N,X,L,R){R===!0?i.vertexAttribIPointer(U,V,C,X,L):i.vertexAttribPointer(U,V,C,N,X,L)}function S(U,V,C,N){y();let X=N.attributes,L=C.getAttributes(),R=V.defaultAttributeValues;for(let H in L){let G=L[H];if(G.location>=0){let Z=X[H];if(Z===void 0&&(H==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),H==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor)),Z!==void 0){let re=Z.normalized,ce=Z.itemSize,Ie=e.get(Z);if(Ie===void 0)continue;let Y=Ie.buffer,ne=Ie.type,se=Ie.bytesPerElement,ve=ne===i.INT||ne===i.UNSIGNED_INT||Z.gpuType===z0;if(Z.isInterleavedBufferAttribute){let he=Z.data,Ee=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Ve=Z.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Pe=0;Pe<G.locationSize;Pe++)g(G.location+Pe,he.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Pe=0;Pe<G.locationSize;Pe++)m(G.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Pe=0;Pe<G.locationSize;Pe++)E(G.location+Pe,ce/G.locationSize,ne,re,Ee*se,(Ve+ce/G.locationSize*Pe)*se,ve)}else{if(Z.isInstancedBufferAttribute){for(let he=0;he<G.locationSize;he++)g(G.location+he,Z.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let he=0;he<G.locationSize;he++)m(G.location+he);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let he=0;he<G.locationSize;he++)E(G.location+he,ce/G.locationSize,ne,re,ce*se,ce/G.locationSize*he*se,ve)}}else if(R!==void 0){let re=R[H];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(G.location,re);break;case 3:i.vertexAttrib3fv(G.location,re);break;case 4:i.vertexAttrib4fv(G.location,re);break;default:i.vertexAttrib1fv(G.location,re)}}}}x()}function A(){z();for(let U in n){let V=n[U];for(let C in V){let N=V[C];for(let X in N){let L=N[X];for(let R in L)h(L[R].object),delete L[R];delete N[X]}}delete n[U]}}function v(U){if(n[U.id]===void 0)return;let V=n[U.id];for(let C in V){let N=V[C];for(let X in N){let L=N[X];for(let R in L)h(L[R].object),delete L[R];delete N[X]}}delete n[U.id]}function w(U){for(let V in n){let C=n[V];for(let N in C){let X=C[N];if(X[U.id]===void 0)continue;let L=X[U.id];for(let R in L)h(L[R].object),delete L[R];delete X[U.id]}}}function M(U){for(let V in n){let C=n[V],N=U.isInstancedMesh===!0?U.id:0,X=C[N];if(X!==void 0){for(let L in X){let R=X[L];for(let H in R)h(R[H].object),delete R[H];delete X[L]}delete C[N],Object.keys(C).length===0&&delete n[V]}}}function z(){k(),o=!0,s!==r&&(s=r,c(s.object))}function k(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:z,resetDefaultState:k,dispose:A,releaseStatesOfGeometry:v,releaseStatesOfObject:M,releaseStatesOfProgram:w,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function $8(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Z8(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==wi&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let M=w===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==ti&&w!==oi&&!M&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:f,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:S,maxSamples:A,samples:v}}function J8(i){let e=this,t=null,n=0,r=!1,s=!1,o=new fi,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let u=p.length!==0||d||n!==0||r;return r=d,n=p.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,u){let f=p.clippingPlanes,y=p.clipIntersection,m=p.clipShadows,g=i.get(p);if(!r||f===null||f.length===0||s&&!m)s?h(null):c();else{let x=s?0:n,E=x*4,S=g.clippingState||null;l.value=S,S=h(f,d,E,u);for(let A=0;A!==E;++A)S[A]=t[A];g.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,d,u,f){let y=p!==null?p.length:0,m=null;if(y!==0){if(m=l.value,f!==!0||m===null){let g=u+y*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,S=u;E!==y;++E,S+=4)o.copy(p[E]).applyMatrix4(x,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var m5=256,K8=3,j8=20,N5=256,U5=16,Q8=3,eP=new K,tP=new Qe,Tl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ml(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=eP}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,f=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(tP));let m=new qr(n,r,h);return m.position.copy(a),m.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=f,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(m5,lo(e))}_fromTexture(e,t){e.mapping===en||e.mapping===Sn?this._setSize(e.image.length===0?m5:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Al(e,!1,!1),n=Math.log2(e)-K8;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Al(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=iP(),this._integrationMaterial=nP());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/U5);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Q8)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(N5*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rP());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function iP(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${N5}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function nP(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:U5}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rP(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${j8}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function sP(i){let e=new WeakMap,t=new WeakMap,n=null;function r(d,u=!1){return d==null?null:u?o(d):s(d)}function s(d){if(d&&d.isTexture){let u=d.mapping;if(u===eo||u===to)if(e.has(d)){let f=e.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let y=new uo(f.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,f=u===eo||u===to,y=u===en||u===Sn;if(f||y){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Tl(i)),m=f?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return f&&x&&x.height>0||y&&x&&l(x)?(n===null&&(n=new Tl(i)),m=f?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,u){return u===eo?d.mapping=en:u===to&&(d.mapping=Sn),d}function l(d){let u=0,f=6;for(let y=0;y<f;y++)d[y]!==void 0&&u++;return u===f}function c(d){let u=d.target;u.removeEventListener("dispose",c);let f=e.get(u);f!==void 0&&(e.delete(u),f.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:p}}function oP(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ai("WebGLRenderer: "+n+" extension not supported."),r}}}function aP(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(f=>delete r[f]);function a(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete r[f.id],o.unregister(f);let y=s.get(f);y&&(e.remove(y),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(f){let y=f.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function p(f){let y=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let x=y!==null?y.count:m.count-1,E=m.count>=65535?Hs:Xs,S=new E(Math.ceil(x/3)*6,1),A=S.array;if(y!==null){let w=y.array;g=y.version;for(let M=0,z=0;M<x;M+=3){let k=w[M+0],U=w[M+1],V=w[M+2];A[z++]=k,A[z++]=U,A[z++]=U,A[z++]=V,A[z++]=V,A[z++]=k}}else{g=m.version;for(let w=0,M=0;w<x;w+=3){let z=w+0,k=w+1,U=w+2;A[M++]=z,A[M++]=k,A[M++]=k,A[M++]=U,A[M++]=U,A[M++]=z}}S.version=g;let v=s.get(f);v&&e.remove(v),s.set(f,S)}function d(f){let y=s.get(f);if(y){let m=f.index;m!==null&&y.version<m.version&&p(f)}else p(f);return s.get(f)}function u(){for(let f in r){let y=r[f].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function lP(i,e,t){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,s,p*o),t.update(d,n,1)}function c(p,d,u){u!==0&&(i.drawElementsInstanced(n,d,s,p*o,u),t.update(d,n,u))}function h(p,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,p,0,u);let y=0;for(let m=0;m<u;m++)y+=d[m];t.update(y,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function cP(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:Be("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function hP(i,e,t){let n=new WeakMap,r=new pt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==p){let z=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",z)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],E=0;u===!0&&(E=1),f===!0&&(E=2),y===!0&&(E=3);let S=a.attributes.position.count*E,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let v=new Float32Array(S*A*4*p),w=new Bs(v,S,A,p);w.type=oi,w.needsUpdate=!0;let M=E*4;for(let k=0;k<p;k++){let U=m[k],V=g[k],C=x[k],N=S*A*4*k;for(let X=0;X<U.count;X++){let L=X*M;u===!0&&(r.fromBufferAttribute(U,X),v[N+L+0]=r.x,v[N+L+1]=r.y,v[N+L+2]=r.z,v[N+L+3]=0),f===!0&&(r.fromBufferAttribute(V,X),v[N+L+4]=r.x,v[N+L+5]=r.y,v[N+L+6]=r.z,v[N+L+7]=0),y===!0&&(r.fromBufferAttribute(C,X),v[N+L+8]=r.x,v[N+L+9]=r.y,v[N+L+10]=r.z,v[N+L+11]=C.itemSize===4?r.w:1)}}d={count:p,texture:w,size:new je(S,A)},n.set(a,d),a.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let f=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function dP(i,e,t,n,r){let s=new WeakMap;function o(c){let h=r.render.frame,p=c.geometry,d=e.get(c,p);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return d}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var uP={[ld]:"LINEAR_TONE_MAPPING",[cd]:"REINHARD_TONE_MAPPING",[hd]:"CINEON_TONE_MAPPING",[dd]:"ACES_FILMIC_TONE_MAPPING",[pd]:"AGX_TONE_MAPPING",[fd]:"NEUTRAL_TONE_MAPPING",[ud]:"CUSTOM_TONE_MAPPING"};function pP(i,e,t,n,r,s){let o=new Qt(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Zt;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let p=new M0({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ri(h,p),u=new O0(-1,1,1,-1,0,1),f=null,y=null,m=!1,g,x=null,E=[],S=!1,A=performance.now();this.setSize=function(v,w){o.setSize(v,w),a!==null&&a.setSize(v,w),l!==null&&l.setSize(v,w);for(let M=0;M<E.length;M++){let z=E[M];z.setSize&&z.setSize(v,w)}},this.setEffects=function(v){E=v,S=E.length>0&&E[0].isRenderPass===!0;let w=o.width,M=o.height;E.length>0&&a===null&&(a=new Qt(w,M,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new Qt(w,M,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let z=r===!0&&E.some(k=>k.needsDepthTexture===!0);z!==(o.depthTexture!==null)&&(z===!0&&c===null&&(c=new Qi(w,M),s===!0&&(c.format=Ii,c.type=tr)),o.dispose(),o.depthTexture=z?c:null,o.resolveDepthBuffer=z,o.storeMultisampledDepthBuffer=z);for(let k=0;k<E.length;k++){let U=E[k];U.setSize&&U.setSize(w,M),z&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(v,w){if(m||v.toneMapping===ki&&E.length===0)return!1;if(x=w,w!==null){let M=w.width,z=w.height;(o.width!==M||o.height!==z)&&this.setSize(M,z)}return S===!1&&v.setRenderTarget(o),g=v.toneMapping,v.toneMapping=ki,!0},this.hasRenderPass=function(){return S},this.end=function(v){v.toneMapping=g,m=!0;let w=performance.now(),M=(w-A)/1e3;A=w;let z=o,k=a;for(let U=0;U<E.length;U++){let V=E[U];V.enabled!==!1&&(V.render(v,k,z,M),V.needsSwap!==!1&&(z=k,k=k===a?l:a))}if(f!==v.outputColorSpace||y!==v.toneMapping){f=v.outputColorSpace,y=v.toneMapping,p.defines={},Ke.getTransfer(f)===st&&(p.defines.SRGB_TRANSFER="");let U=uP[y];U&&(p.defines[U]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=z.texture,v.setRenderTarget(x),v.render(d,u),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var O5=new $t,F5=new Qi(1,1),B5=new qs(1),z5=new Bs,G5=new m0,V5=new Ws,g5=[],w5=[],y5=new Float32Array(16),_5=new Float32Array(9),b5=new Float32Array(4);function es(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=g5[r];if(s===void 0&&(s=new Float32Array(r),g5[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pl(i,e){let t=w5[e];t===void 0&&(t=new Int32Array(e),w5[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fP(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mP(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function gP(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function wP(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function yP(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ct(t,n))return;b5.set(n),i.uniformMatrix2fv(this.addr,!1,b5),kt(t,n)}}function _P(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ct(t,n))return;_5.set(n),i.uniformMatrix3fv(this.addr,!1,_5),kt(t,n)}}function bP(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ct(t,n))return;y5.set(n),i.uniformMatrix4fv(this.addr,!1,y5),kt(t,n)}}function xP(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vP(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function SP(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function MP(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function AP(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function TP(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function EP(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function PP(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function Rl(i){return i.version===0&&(i.compareFunction=Ed,i.needsUpdate=!0),i}function RP(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Rl(F5):s=O5,t.setTexture2D(e||s,r)}function CP(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||G5,r)}function kP(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Rl(B5):s=V5,t.setTextureCube(e||s,r)}function IP(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||z5,r)}function LP(i){switch(i){case 5126:return fP;case 35664:return mP;case 35665:return gP;case 35666:return wP;case 35674:return yP;case 35675:return _P;case 35676:return bP;case 5124:case 35670:return xP;case 35667:case 35671:return vP;case 35668:case 35672:return SP;case 35669:case 35673:return MP;case 5125:return AP;case 36294:return TP;case 36295:return EP;case 36296:return PP;case 35678:case 36198:case 36298:case 36306:case 35682:return RP;case 35679:case 36299:case 36307:return CP;case 35680:case 36300:case 36308:case 36293:return kP;case 36289:case 36303:case 36311:case 36292:return IP}}function DP(i,e){i.uniform1fv(this.addr,e)}function NP(i,e){let t=es(e,this.size,2);i.uniform2fv(this.addr,t)}function UP(i,e){let t=es(e,this.size,3);i.uniform3fv(this.addr,t)}function OP(i,e){let t=es(e,this.size,4);i.uniform4fv(this.addr,t)}function FP(i,e){let t=es(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function BP(i,e){let t=es(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zP(i,e){let t=es(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function GP(i,e){i.uniform1iv(this.addr,e)}function VP(i,e){i.uniform2iv(this.addr,e)}function XP(i,e){i.uniform3iv(this.addr,e)}function HP(i,e){i.uniform4iv(this.addr,e)}function YP(i,e){i.uniform1uiv(this.addr,e)}function WP(i,e){i.uniform2uiv(this.addr,e)}function qP(i,e){i.uniform3uiv(this.addr,e)}function $P(i,e){i.uniform4uiv(this.addr,e)}function ZP(i,e,t){let n=this.cache,r=e.length,s=Pl(t,r);Ct(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Rl(F5):o=O5;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function JP(i,e,t){let n=this.cache,r=e.length,s=Pl(t,r);Ct(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||G5,s[o])}function KP(i,e,t){let n=this.cache,r=e.length,s=Pl(t,r);Ct(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Rl(B5):o=V5;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function jP(i,e,t){let n=this.cache,r=e.length,s=Pl(t,r);Ct(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||z5,s[o])}function QP(i){switch(i){case 5126:return DP;case 35664:return NP;case 35665:return UP;case 35666:return OP;case 35674:return FP;case 35675:return BP;case 35676:return zP;case 5124:case 35670:return GP;case 35667:case 35671:return VP;case 35668:case 35672:return XP;case 35669:case 35673:return HP;case 5125:return YP;case 36294:return WP;case 36295:return qP;case 36296:return $P;case 35678:case 36198:case 36298:case 36306:case 35682:return ZP;case 35679:case 36299:case 36307:return JP;case 35680:case 36300:case 36308:case 36293:return KP;case 36289:case 36303:case 36311:case 36292:return jP}}var zd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=LP(t.type)}},Gd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=QP(t.type)}},Vd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Od=/(\w+)(\])?(\[|\.)?/g;function x5(i,e){i.seq.push(e),i.map[e.id]=e}function eR(i,e,t){let n=i.name,r=n.length;for(Od.lastIndex=0;;){let s=Od.exec(n),o=Od.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){x5(t,c===void 0?new zd(a,i,e):new Gd(a,i,e));break}else{let p=t.map[a];p===void 0&&(p=new Vd(a),x5(t,p)),t=p}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);eR(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function v5(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var tR=37297,iR=0;function nR(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var S5=new Xe;function rR(i){Ke._getMatrix(S5,Ke.workingColorSpace,i);let e=`mat3( ${S5.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case Us:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function M5(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+nR(i.getShaderSource(e),a)}else return s}function sR(i,e){let t=rR(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var oR={[ld]:"Linear",[cd]:"Reinhard",[hd]:"Cineon",[dd]:"ACESFilmic",[pd]:"AgX",[fd]:"Neutral",[ud]:"Custom"};function aR(i,e){let t=oR[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sl=new K;function lR(){Ke.getLuminanceCoefficients(Sl);let i=Sl.x.toFixed(4),e=Sl.y.toFixed(4),t=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cR(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function hR(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dR(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ho(i){return i!==""}function A5(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function T5(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xd(i){return i.replace(uR,pR)}function pR(i,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xd(t)}var fR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E5(i){return i.replace(fR,mR)}function mR(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function P5(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var gR={[js]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function wR(i){return gR[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yR={[Sn]:"ENVMAP_MODE_REFRACTION"};function _R(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":yR[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bR={[ad]:"ENVMAP_BLENDING_MULTIPLY",[Hx]:"ENVMAP_BLENDING_MIX",[Yx]:"ENVMAP_BLENDING_ADD"};function xR(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bR[i.combine]||"ENVMAP_BLENDING_NONE"}function vR(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=wR(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_R(t),p=xR(t),d=cR(t),u=hR(s),f=r.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ho).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ho).join(`
`),m.length>0&&(m+=`
`)):(y=[P5(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),m=[P5(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?qe.tonemapping_pars_fragment:"",t.toneMapping!==ki?aR("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,sR("linearToOutputTexel",t.outputColorSpace),lR(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),o=Xd(o),o=A5(o,t),o=T5(o,t),a=Xd(a),a=A5(a,t),a=T5(a,t),o=E5(o),a=E5(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+y+o,E=g+m+a,S=v5(r,r.VERTEX_SHADER,x),A=v5(r,r.FRAGMENT_SHADER,E);r.attachShader(f,S),r.attachShader(f,A),t.index0AttributeName!==void 0?r.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(f,0,"position"),r.linkProgram(f);function v(k){if(i.debug.checkShaderErrors){let U=r.getProgramInfoLog(f)||"",V=r.getShaderInfoLog(S)||"",C=r.getShaderInfoLog(A)||"",N=U.trim(),X=V.trim(),L=C.trim(),R=!0,H=!0;if(r.getProgramParameter(f,r.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,f,S,A);else{let G=M5(r,S,"vertex"),Z=M5(r,A,"fragment");Be("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(f,r.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+N+`
`+G+`
`+Z)}else N!==""?Ne("WebGLProgram: Program Info Log:",N):(X===""||L==="")&&(H=!1);H&&(k.diagnostics={runnable:R,programLog:N,vertexShader:{log:X,prefix:y},fragmentShader:{log:L,prefix:m}})}r.deleteShader(S),r.deleteShader(A),w=new jr(r,f),M=dR(r,f)}let w;this.getUniforms=function(){return w===void 0&&v(this),w};let M;this.getAttributes=function(){return M===void 0&&v(this),M};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(f,tR)),z},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=iR++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=S,this.fragmentShader=A,this}var SR=0,Hd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yd(e),t.set(e,n)),n}},Yd=class{constructor(e){this.id=SR++,this.code=e,this.usedTimes=0}};function MR(i){return i===Mn||i===oo||i===ao}function AR(i,e,t,n,r,s){let o=new zs,a=new Hd,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(w){return l.add(w),w===0?"uv":`uv${w}`}function f(w,M,z,k,U,V){let C=k.fog,N=U.geometry,X=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,L=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,R=e.get(w.envMap||X,L),H=d[w.type],G=n.precision;w.precision!==null&&(G=n.getMaxPrecision(w.precision),G!==w.precision&&Ne("WebGLProgram.getParameters:",w.precision,"not supported, using",G,"instead."));let Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,re=Z!==void 0?Z.length:0,ce=0;N.morphAttributes.position!==void 0&&(ce=1),N.morphAttributes.normal!==void 0&&(ce=2),N.morphAttributes.color!==void 0&&(ce=3);let Ie,Y,ne,se;if(H){let be=Di[H];Ie=be.vertexShader,Y=be.fragmentShader}else{Ie=w.vertexShader,Y=w.fragmentShader;let be=a.getVertexShaderStage(w),We=a.getFragmentShaderStage(w);a.update(w,be,We),ne=be.id,se=We.id}let ve=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),Ee=U.isInstancedMesh===!0,Ve=U.isBatchedMesh===!0,Pe=!!w.map,ze=!!w.matcap,Le=!!R,Ue=Le&&R.isPMREMTexture===!0,ot=!!w.aoMap,it=!!w.lightMap,vt=!!w.bumpMap&&w.wireframe===!1,et=!!w.normalMap,It=!!w.displacementMap,mt=!!w.emissiveMap,Tt=!!w.metalnessMap,Re=!!w.roughnessMap,nt=w.anisotropy>0,B=w.clearcoat>0,Et=w.diffuseRoughness>0,lt=w.dispersion>0,at=w.retroreflectivity>0,ue=w.iridescence>0,Pt=w.sheen>0,Oe=w.transmission>0,He=nt&&!!w.anisotropyMap,P=B&&!!w.clearcoatMap,_=B&&!!w.clearcoatNormalMap,q=B&&!!w.clearcoatRoughnessMap,oe=Et&&!!w.diffuseRoughnessMap,ie=ue&&!!w.iridescenceMap,pe=ue&&!!w.iridescenceThicknessMap,me=Pt&&!!w.sheenColorMap,ee=Pt&&!!w.sheenRoughnessMap,te=!!w.specularMap,fe=!!w.specularColorMap,Me=!!w.specularIntensityMap,D=Oe&&!!w.transmissionMap,Q=Oe&&!!w.thicknessMap,ae=!!w.gradientMap,de=!!w.alphaMap,ye=w.alphaTest>0,_e=!!w.alphaHash,Fe=!!w.extensions,le=ki;w.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(le=i.toneMapping);let Ye=Ue?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,ke={shaderID:H,shaderType:w.type,shaderName:w.name,vertexShader:Ie,fragmentShader:Y,defines:w.defines,customVertexShaderID:ne,customFragmentShaderID:se,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:G,batching:Ve,batchingColor:Ve&&U._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&U.instanceColor!==null,instancingMorph:Ee&&U.morphTexture!==null,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:Pe,matcap:ze,envMap:Le,envMapMode:Le&&R.mapping,envMapPMREM:Ue,envMapMaxLod:Ue?Ye.length-1:null,envMapSize:Ue?Ye[0].width:null,aoMap:ot,lightMap:it,bumpMap:vt,normalMap:et,displacementMap:It,emissiveMap:mt,normalMapObjectSpace:et&&w.normalMapType===$x,normalMapTangentSpace:et&&w.normalMapType===Md,packedNormalMap:et&&w.normalMapType===Md&&MR(w.normalMap.format),metalnessMap:Tt,roughnessMap:Re,anisotropy:nt,anisotropyMap:He,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:_,clearcoatRoughnessMap:q,diffuseRoughness:Et,diffuseRoughnessMap:oe,dispersion:lt,retroreflection:at,iridescence:ue,iridescenceMap:ie,iridescenceThicknessMap:pe,sheen:Pt,sheenColorMap:me,sheenRoughnessMap:ee,specularMap:te,specularColorMap:fe,specularIntensityMap:Me,transmission:Oe,transmissionMap:D,thicknessMap:Q,gradientMap:ae,opaque:w.transparent===!1&&w.blending===Zr&&w.alphaToCoverage===!1,alphaMap:de,alphaTest:ye,alphaHash:_e,combine:w.combine,mapUv:Pe&&u(w.map.channel),aoMapUv:ot&&u(w.aoMap.channel),lightMapUv:it&&u(w.lightMap.channel),bumpMapUv:vt&&u(w.bumpMap.channel),normalMapUv:et&&u(w.normalMap.channel),displacementMapUv:It&&u(w.displacementMap.channel),emissiveMapUv:mt&&u(w.emissiveMap.channel),metalnessMapUv:Tt&&u(w.metalnessMap.channel),roughnessMapUv:Re&&u(w.roughnessMap.channel),anisotropyMapUv:He&&u(w.anisotropyMap.channel),clearcoatMapUv:P&&u(w.clearcoatMap.channel),clearcoatNormalMapUv:_&&u(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&u(w.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&u(w.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&u(w.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&u(w.iridescenceThicknessMap.channel),sheenColorMapUv:me&&u(w.sheenColorMap.channel),sheenRoughnessMapUv:ee&&u(w.sheenRoughnessMap.channel),specularMapUv:te&&u(w.specularMap.channel),specularColorMapUv:fe&&u(w.specularColorMap.channel),specularIntensityMapUv:Me&&u(w.specularIntensityMap.channel),transmissionMapUv:D&&u(w.transmissionMap.channel),thicknessMapUv:Q&&u(w.thicknessMap.channel),alphaMapUv:de&&u(w.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(et||nt),vertexNormals:!!N.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(Pe||de),fog:!!C,useFog:w.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||N.attributes.normal===void 0&&et===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:he,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ce,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(be=>be.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Pe&&w.map.isVideoTexture===!0&&Ke.getTransfer(w.map.colorSpace)===st,decodeVideoTextureEmissive:mt&&w.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(w.emissiveMap.colorSpace)===st,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ci,flipSided:w.side===Wt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Fe&&w.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&w.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function y(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let z in w.defines)M.push(z),M.push(w.defines[z]);return w.isRawShaderMaterial===!1&&(m(M,w),g(M,w)),M.push(w.customProgramCacheKey),M.join()}function m(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapPMREM),w.push(M.envMapMaxLod),w.push(M.envMapSize),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.diffuseRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.numSunLights),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numSunLightShadows),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbeGrids),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function g(w,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),w.push(o.mask)}function x(w){let M=d[w.type],z;if(M){let k=Di[M];z=c5.clone(k.uniforms)}else z=w.uniforms;return z}function E(w,M){let z=h.get(M);return z!==void 0?++z.usedTimes:(z=new vR(i,M,w,r),c.push(z),h.set(M,z)),z}function S(w){if(--w.usedTimes===0){let M=c.indexOf(w);c[M]=c[c.length-1],c.pop(),h.delete(w.cacheKey),w.destroy()}}function A(w){a.remove(w)}function v(){a.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:x,acquireProgram:E,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:v}}function TR(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function ER(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function R5(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function C5(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,f,y,m,g){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:u,material:f,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:g},i[e]=x):(x.id=d.id,x.object=d,x.geometry=u,x.material=f,x.materialVariant=o(d),x.groupOrder=y,x.renderOrder=d.renderOrder,x.z=m,x.group=g),e++,x}function l(d,u,f,y,m,g,x){x.reversedDepth===!0&&(m=-m);let E=a(d,u,f,y,m,g);f.transmission>0?n.push(E):f.transparent===!0?r.push(E):t.push(E)}function c(d,u,f,y,m,g){let x=a(d,u,f,y,m,g);f.transmission>0?n.unshift(x):f.transparent===!0?r.unshift(x):t.unshift(x)}function h(d,u){t.length>1&&t.sort(d||ER),n.length>1&&n.sort(u||R5),r.length>1&&r.sort(u||R5)}function p(){for(let d=e,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:p,sort:h}}function PR(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new C5,i.set(n,[o])):r>=s.length?(o=new C5,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function RR(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new Qe};break;case"SpotLight":t={position:new K,direction:new K,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new K,halfWidth:new K,halfHeight:new K};break}return i[e.id]=t,t}}}function CR(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var kR=0;function IR(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function LR(i){let e=new RR,t=CR(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new K,s=new ft,o=new ft;function a(c){let h=0,p=0,d=0,u=0,f=0,y=0,m=0,g=0,x=0,E=0,S=0,A=0,v=0,w=0,M=0,z=0;c.sort(IR);for(let U=0,V=c.length;U<V;U++){let C=c[U],N=C.color,X=C.intensity,L=C.distance,R=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Mn?R=C.shadow.map.texture:R=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=N.r*X,p+=N.g*X,d+=N.b*X;else if(C.isSunLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,Z=t.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[f]=Z,n.sunShadowMap[f]=R;let re=G.getViewportCount();for(let ce=0;ce<re;ce++)n.sunShadowMatrix[y+ce]=G.getMatrix(ce),n.sunShadowCascade[y+ce]=G._cascadeData[ce];y+=re,f++}n.sun[u]=H,u++}else if(C.isDirectionalLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,Z=t.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=R,n.directionalShadowMatrix[m]=C.shadow.matrix,A++}n.directional[m]=H,m++}else if(C.isSpotLight){let H=e.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(N).multiplyScalar(X),H.distance=L,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[x]=H;let G=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,G.updateMatrices(C),C.castShadow&&z++),n.spotLightMatrix[x]=G.matrix,C.castShadow){let Z=t.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=R,w++}x++}else if(C.isRectAreaLight){let H=e.get(C);H.color.copy(N).multiplyScalar(X),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[E]=H,E++}else if(C.isPointLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let G=C.shadow,Z=t.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,Z.shadowCameraNear=G.camera.near,Z.shadowCameraFar=G.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=R,n.pointShadowMatrix[g]=C.shadow.matrix,v++}n.point[g]=H,g++}else if(C.isHemisphereLight){let H=e.get(C);H.skyColor.copy(C.color).multiplyScalar(X),H.groundColor.copy(C.groundColor).multiplyScalar(X),n.hemi[S]=H,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let k=n.hash;(k.sunLength!==u||k.directionalLength!==m||k.pointLength!==g||k.spotLength!==x||k.rectAreaLength!==E||k.hemiLength!==S||k.numSunShadows!==f||k.numDirectionalShadows!==A||k.numPointShadows!==v||k.numSpotShadows!==w||k.numSpotMaps!==M)&&(n.sun.length=u,n.directional.length=m,n.spot.length=x,n.rectArea.length=E,n.point.length=g,n.hemi.length=S,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+M-z,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=z,k.sunLength=u,k.directionalLength=m,k.pointLength=g,k.spotLength=x,k.rectAreaLength=E,k.hemiLength=S,k.numSunShadows=f,k.numDirectionalShadows=A,k.numPointShadows=v,k.numSpotShadows=w,k.numSpotMaps=M,n.version=kR++)}function l(c,h){let p=0,d=0,u=0,f=0,y=0,m=0,g=h.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let S=c[x];if(S.isSunLight){let A=n.sun[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),p++}else if(S.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(g),d++}else if(S.isSpotLight){let A=n.spot[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(g),f++}else if(S.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),o.identity(),s.copy(S.matrixWorld),s.premultiply(g),o.extractRotation(s),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){let A=n.point[u];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),u++}else if(S.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function k5(i){let e=new LR(i),t=[],n=[],r=[];function s(p){h.camera=p,t.length=0,n.length=0,r.length=0}function o(p){p.isLightProbeGrid?r.push(p):t.push(p)}function a(p){n.push(p)}function l(){e.setup(t),r.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function DR(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new k5(i),e.set(r,[a])):s>=o.length?(a=new k5(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var NR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,OR=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],FR=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],I5=new ft,co=new K,Fd=new K;function BR(i,e,t){let n=new Kn,r=new je,s=new je,o=new pt,a=new A0,l=new T0,c={},h=t.maxTextureSize,p={[vn]:Wt,[Wt]:vn,[Ci]:Ci},d=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:NR,fragmentShader:UR}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let f=new Zt;f.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ri(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=js;let g=this.type;this.render=function(v,w,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===Ax&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=js);let z=i.getRenderTarget(),k=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),V=i.state;V.setBlending(jn),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let C=g!==this.type;C&&w.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(X=>X.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,X=v.length;N<X;N++){let L=v[N],R=L.shadow;if(R===void 0){Ne("WebGLShadowMap:",L,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;r.copy(R.mapSize);let H=R.getFrameExtents();r.multiply(H),s.copy(R.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/H.x),r.x=s.x*H.x,R.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/H.y),r.y=s.y*H.y,R.mapSize.y=s.y));let G=i.state.buffers.depth.getReversed();if(R.camera._reversedDepth=G,R.map===null||C===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===$r){if(L.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new Qt(r.x,r.y,{format:Mn,type:gi,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),R.map.texture.name=L.name+".shadowMap",R.map.depthTexture=new Qi(r.x,r.y,oi),R.map.depthTexture.name=L.name+".shadowMapDepth",R.map.depthTexture.format=Ti,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=wt,R.map.depthTexture.magFilter=wt}else L.isPointLight?(R.map=new uo(r.x),R.map.depthTexture=new qs(r.x,mi)):(R.map=new Qt(r.x,r.y),R.map.depthTexture=new Qi(r.x,r.y,mi)),R.map.depthTexture.name=L.name+".shadowMap",R.map.depthTexture.format=Ti,this.type===js?(R.map.depthTexture.compareFunction=G?Td:Ad,R.map.depthTexture.minFilter=Yt,R.map.depthTexture.magFilter=Yt):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=wt,R.map.depthTexture.magFilter=wt);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==r.x||R.map.height!==r.y)&&R.map.setSize(r.x,r.y);let Z=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();L.isPointLight!==!0&&R.updateMatrices(L,M);let re=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:M.layers;for(let ce=0;ce<Z;ce++){let Ie=R.getCamera(ce);if(L.isPointLight){let Y=R.camera,ne=R.matrix,se=L.distance||Y.far;se!==Y.far&&(Y.far=se,Y.updateProjectionMatrix()),co.setFromMatrixPosition(L.matrixWorld),Y.position.copy(co),Fd.copy(Y.position),Fd.add(OR[ce]),Y.up.copy(FR[ce]),Y.lookAt(Fd),Y.updateMatrixWorld(),ne.makeTranslation(-co.x,-co.y,-co.z),I5.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),R._frustum.setFromProjectionMatrix(I5,Y.coordinateSystem,Y.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)i.setRenderTarget(R.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(R.map),i.clear());let Y=R.getViewport(ce);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),V.viewport(o)}n=R.getFrustum(ce),S(w,M,Ie,L,re,this.type)}R.isPointLightShadow!==!0&&this.type===$r&&x(R,M),R.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(z,k,U)};function x(v,w){let M=e.update(y);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,u.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),v.mapPass===null?v.mapPass=new Qt(r.x,r.y,{format:Mn,type:gi}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(w,null,M,d,y,null),u.uniforms.shadow_pass.value=v.mapPass.texture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(w,null,M,u,y,null)}function E(v,w,M,z){let k=null,U=M.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(U!==void 0)k=U;else if(k=M.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let V=k.uuid,C=w.uuid,N=c[V];N===void 0&&(N={},c[V]=N);let X=N[C];X===void 0&&(X=k.clone(),N[C]=X,w.addEventListener("dispose",A)),k=X}if(k.visible=w.visible,k.wireframe=w.wireframe,z===$r?k.side=w.shadowSide!==null?w.shadowSide:w.side:k.side=w.shadowSide!==null?w.shadowSide:p[w.side],k.alphaMap=w.alphaMap,k.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,k.map=w.map,k.clipShadows=w.clipShadows,k.clippingPlanes=w.clippingPlanes,k.clipIntersection=w.clipIntersection,k.displacementMap=w.displacementMap,k.displacementScale=w.displacementScale,k.displacementBias=w.displacementBias,k.wireframeLinewidth=w.wireframeLinewidth,k.linewidth=w.linewidth,M.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let V=i.properties.get(k);V.light=M}return k}function S(v,w,M,z,k,U){if(v.visible===!1)return;if(v.layers.test(k)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&U===$r)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,v.matrixWorld);let N=e.update(v),X=v.material;if(Array.isArray(X)){let L=N.groups;for(let R=0,H=L.length;R<H;R++){let G=L[R],Z=X[G.materialIndex];if(Z&&Z.visible){let re=E(v,Z,z,U);v.onBeforeShadow(i,v,w,M,N,re,G),i.renderBufferDirect(M,null,N,re,v,G),v.onAfterShadow(i,v,w,M,N,re,G)}}}else if(X.visible){let L=E(v,X,z,U);v.onBeforeShadow(i,v,w,M,N,L,null),i.renderBufferDirect(M,null,N,L,v,null),v.onAfterShadow(i,v,w,M,N,L,null)}}let C=v.children;for(let N=0,X=C.length;N<X;N++)S(C[N],w,M,z,k,U)}function A(v){v.target.removeEventListener("dispose",A);for(let M in c){let z=c[M],k=v.target.uuid;k in z&&(z[k].dispose(),delete z[k])}}}function zR(i,e){function t(){let D=!1,Q=new pt,ae=null,de=new pt(0,0,0,0);return{setMask:function(ye){ae!==ye&&!D&&(i.colorMask(ye,ye,ye,ye),ae=ye)},setLocked:function(ye){D=ye},setClear:function(ye,_e,Fe,le,Ye){Ye===!0&&(ye*=le,_e*=le,Fe*=le),Q.set(ye,_e,Fe,le),de.equals(Q)===!1&&(i.clearColor(ye,_e,Fe,le),de.copy(Q))},reset:function(){D=!1,ae=null,de.set(-1,0,0,0)}}}function n(){let D=!1,Q=!1,ae=null,de=null,ye=null;return{setReversed:function(_e){if(Q!==_e){let Fe=e.get("EXT_clip_control");_e?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),Q=_e;let le=ye;ye=null,this.setClear(le)}},getReversed:function(){return Q},setTest:function(_e){_e?he(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(_e){ae!==_e&&!D&&(i.depthMask(_e),ae=_e)},setFunc:function(_e){if(Q&&(_e=s5[_e]),de!==_e){switch(_e){case n0:i.depthFunc(i.NEVER);break;case r0:i.depthFunc(i.ALWAYS);break;case s0:i.depthFunc(i.LESS);break;case Br:i.depthFunc(i.LEQUAL);break;case o0:i.depthFunc(i.EQUAL);break;case a0:i.depthFunc(i.GEQUAL);break;case l0:i.depthFunc(i.GREATER);break;case c0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=_e}},setLocked:function(_e){D=_e},setClear:function(_e){ye!==_e&&(ye=_e,Q&&(_e=1-_e),i.clearDepth(_e))},reset:function(){D=!1,ae=null,de=null,ye=null,Q=!1}}}function r(){let D=!1,Q=null,ae=null,de=null,ye=null,_e=null,Fe=null,le=null,Ye=null;return{setTest:function(ke){D||(ke?he(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(ke){Q!==ke&&!D&&(i.stencilMask(ke),Q=ke)},setFunc:function(ke,be,We){(ae!==ke||de!==be||ye!==We)&&(i.stencilFunc(ke,be,We),ae=ke,de=be,ye=We)},setOp:function(ke,be,We){(_e!==ke||Fe!==be||le!==We)&&(i.stencilOp(ke,be,We),_e=ke,Fe=be,le=We)},setLocked:function(ke){D=ke},setClear:function(ke){Ye!==ke&&(i.clearStencil(ke),Ye=ke)},reset:function(){D=!1,Q=null,ae=null,de=null,ye=null,_e=null,Fe=null,le=null,Ye=null}}}let s=new t,o=new n,a=new r,l={},c=new WeakMap,h={},p={},d={},u=new WeakMap,f=[],y=null,m=!1,g=null,x=null,E=null,S=null,A=null,v=null,w=null,M=new Qe(0,0,0),z=0,k=!1,U=null,V=null,C=null,N=null,X=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,H=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),R=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),R=H>=2);let Z=null,re={},ce=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),Y=new pt().fromArray(ce),ne=new pt().fromArray(Ie);function se(D,Q,ae,de){let ye=new Uint8Array(4),_e=i.createTexture();i.bindTexture(D,_e),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<ae;Fe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(Q+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return _e}let ve={};ve[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(i.DEPTH_TEST),o.setFunc(Br),et(!1),It(id),he(i.CULL_FACE),it(jn);function he(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Ee(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ve(D,Q){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Q&&d[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),d[i.DRAW_FRAMEBUFFER]=Q,d[i.READ_FRAMEBUFFER]=Q,!0):d[D]===Q?!1:(i.bindFramebuffer(D,Q),d[D]=Q,!0)}function Pe(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function ze(D,Q){let ae=f,de=!1;if(D){ae=u.get(Q),ae===void 0&&(ae=[],u.set(Q,ae));let ye=D.textures;if(ae.length!==ye.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Fe=ye.length;_e<Fe;_e++)ae[_e]=i.COLOR_ATTACHMENT0+_e;ae.length=ye.length,de=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,de=!0);de&&i.drawBuffers(ae)}function Le(D){return y!==D?(i.useProgram(D),y=D,!0):!1}let Ue={[Qn]:i.FUNC_ADD,[Ex]:i.FUNC_SUBTRACT,[Px]:i.FUNC_REVERSE_SUBTRACT};Ue[Rx]=i.MIN,Ue[Cx]=i.MAX;let ot={[kx]:i.ZERO,[Ix]:i.ONE,[Lx]:i.SRC_COLOR,[sd]:i.SRC_ALPHA,[Bx]:i.SRC_ALPHA_SATURATE,[Ox]:i.DST_COLOR,[Nx]:i.DST_ALPHA,[Dx]:i.ONE_MINUS_SRC_COLOR,[od]:i.ONE_MINUS_SRC_ALPHA,[Fx]:i.ONE_MINUS_DST_COLOR,[Ux]:i.ONE_MINUS_DST_ALPHA,[zx]:i.CONSTANT_COLOR,[Gx]:i.ONE_MINUS_CONSTANT_COLOR,[Vx]:i.CONSTANT_ALPHA,[Xx]:i.ONE_MINUS_CONSTANT_ALPHA};function it(D,Q,ae,de,ye,_e,Fe,le,Ye,ke){if(D===jn){m===!0&&(Ee(i.BLEND),m=!1);return}if(m===!1&&(he(i.BLEND),m=!0),D!==Tx){if(D!==g||ke!==k){if((x!==Qn||A!==Qn)&&(i.blendEquation(i.FUNC_ADD),x=Qn,A=Qn),ke)switch(D){case Zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qs:i.blendFunc(i.ONE,i.ONE);break;case nd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Be("WebGLState: Invalid blending: ",D);break}else switch(D){case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nd:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rd:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",D);break}E=null,S=null,v=null,w=null,M.set(0,0,0),z=0,g=D,k=ke}return}ye=ye||Q,_e=_e||ae,Fe=Fe||de,(Q!==x||ye!==A)&&(i.blendEquationSeparate(Ue[Q],Ue[ye]),x=Q,A=ye),(ae!==E||de!==S||_e!==v||Fe!==w)&&(i.blendFuncSeparate(ot[ae],ot[de],ot[_e],ot[Fe]),E=ae,S=de,v=_e,w=Fe),(le.equals(M)===!1||Ye!==z)&&(i.blendColor(le.r,le.g,le.b,Ye),M.copy(le),z=Ye),g=D,k=!1}function vt(D,Q){D.side===Ci?Ee(i.CULL_FACE):he(i.CULL_FACE);let ae=D.side===Wt;Q&&(ae=!ae),et(ae),D.blending===Zr&&D.transparent===!1?it(jn):it(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let de=D.stencilWrite;a.setTest(de),de&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Tt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(D){U!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),U=D)}function It(D){D!==Sx?(he(i.CULL_FACE),D!==V&&(D===id?i.cullFace(i.BACK):D===Mx?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),V=D}function mt(D){D!==C&&(R&&i.lineWidth(D),C=D)}function Tt(D,Q,ae){D?(he(i.POLYGON_OFFSET_FILL),(N!==Q||X!==ae)&&(N=Q,X=ae,o.getReversed()&&(Q=-Q,ae=-ae),i.polygonOffset(Q,ae))):Ee(i.POLYGON_OFFSET_FILL)}function Re(D){D?he(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function nt(D){D===void 0&&(D=i.TEXTURE0+L-1),Z!==D&&(i.activeTexture(D),Z=D)}function B(D,Q,ae){ae===void 0&&(Z===null?ae=i.TEXTURE0+L-1:ae=Z);let de=re[ae];de===void 0&&(de={type:void 0,texture:void 0},re[ae]=de),(de.type!==D||de.texture!==Q)&&(Z!==ae&&(i.activeTexture(ae),Z=ae),i.bindTexture(D,Q||ve[D]),de.type=D,de.texture=Q)}function Et(){let D=re[Z];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function lt(){try{i.compressedTexImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function ue(){try{i.texSubImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function P(){try{i.texStorage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function _(){try{i.texStorage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function q(){try{i.texImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function oe(){try{i.texImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function ie(D){return p[D]!==void 0?p[D]:i.getParameter(D)}function pe(D,Q){p[D]!==Q&&(i.pixelStorei(D,Q),p[D]=Q)}function me(D){Y.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Y.copy(D))}function ee(D){ne.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ne.copy(D))}function te(D,Q){let ae=c.get(Q);ae===void 0&&(ae=new WeakMap,c.set(Q,ae));let de=ae.get(D);de===void 0&&(de=i.getUniformBlockIndex(Q,D.name),i.uniformBlockBinding(Q,de,de),ae.set(D,de))}function fe(D,Q,ae){let ye=c.get(Q).get(D);l[ye]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,ae),l[ye]=ae)}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},Z=null,re={},d={},l={},u=new WeakMap,f=[],y=null,m=!1,g=null,x=null,E=null,S=null,A=null,v=null,w=null,M=new Qe(0,0,0),z=0,k=!1,U=null,V=null,C=null,N=null,X=null,Y.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:he,disable:Ee,bindFramebuffer:Ve,getBoundFramebuffer:Pe,drawBuffers:ze,useProgram:Le,setBlending:it,setMaterial:vt,setFlipSided:et,setCullFace:It,setLineWidth:mt,setPolygonOffset:Tt,setScissorTest:Re,activeTexture:nt,bindTexture:B,unbindTexture:Et,compressedTexImage2D:lt,compressedTexImage3D:at,texImage2D:q,texImage3D:oe,pixelStorei:pe,getParameter:ie,updateUBOMapping:te,uniformBlockBinding:fe,texStorage2D:P,texStorage3D:_,texSubImage2D:ue,texSubImage3D:Pt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:He,scissor:me,viewport:ee,reset:Me}}function GR(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,h=new WeakMap,p=new Set,d,u=new WeakMap,f=new Set,y=new FinalizationRegistry(P=>f.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,_){return m?new OffscreenCanvas(P,_):Fs("canvas")}function x(P,_,q){let oe=1,ie=He(P);if((ie.width>q||ie.height>q)&&(oe=q/Math.max(ie.width,ie.height)),oe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let pe=Math.floor(oe*ie.width),me=Math.floor(oe*ie.height);d===void 0&&(d=g(pe,me));let ee=_?g(pe,me):d;return ee.width=pe,ee.height=me,ee.getContext("2d").drawImage(P,0,0,pe,me),Ne("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+pe+"x"+me+")."),ee}else return"data"in P&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function E(P){return P.type===oi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function S(P){i.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(P,_,q,oe,ie,pe=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let me;oe&&(me=e.get("EXT_texture_norm16"),me||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=_;if(_===i.RED&&(q===i.FLOAT&&(ee=i.R32F),q===i.HALF_FLOAT&&(ee=i.R16F),q===i.UNSIGNED_BYTE&&(ee=i.R8),q===i.UNSIGNED_SHORT&&me&&(ee=me.R16_EXT),q===i.SHORT&&me&&(ee=me.R16_SNORM_EXT)),_===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.R8UI),q===i.UNSIGNED_SHORT&&(ee=i.R16UI),q===i.UNSIGNED_INT&&(ee=i.R32UI),q===i.BYTE&&(ee=i.R8I),q===i.SHORT&&(ee=i.R16I),q===i.INT&&(ee=i.R32I)),_===i.RG&&(q===i.FLOAT&&(ee=i.RG32F),q===i.HALF_FLOAT&&(ee=i.RG16F),q===i.UNSIGNED_BYTE&&(ee=i.RG8),q===i.UNSIGNED_SHORT&&me&&(ee=me.RG16_EXT),q===i.SHORT&&me&&(ee=me.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RG8UI),q===i.UNSIGNED_SHORT&&(ee=i.RG16UI),q===i.UNSIGNED_INT&&(ee=i.RG32UI),q===i.BYTE&&(ee=i.RG8I),q===i.SHORT&&(ee=i.RG16I),q===i.INT&&(ee=i.RG32I)),_===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),q===i.UNSIGNED_INT&&(ee=i.RGB32UI),q===i.BYTE&&(ee=i.RGB8I),q===i.SHORT&&(ee=i.RGB16I),q===i.INT&&(ee=i.RGB32I)),_===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),q===i.UNSIGNED_INT&&(ee=i.RGBA32UI),q===i.BYTE&&(ee=i.RGBA8I),q===i.SHORT&&(ee=i.RGBA16I),q===i.INT&&(ee=i.RGBA32I)),_===i.RGB&&(q===i.UNSIGNED_SHORT&&me&&(ee=me.RGB16_EXT),q===i.SHORT&&me&&(ee=me.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),_===i.RGBA){let te=pe?Us:Ke.getTransfer(ie);q===i.FLOAT&&(ee=i.RGBA32F),q===i.HALF_FLOAT&&(ee=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ee=te===st?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&me&&(ee=me.RGBA16_EXT),q===i.SHORT&&me&&(ee=me.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function w(P,_){let q;return P?_===null||_===mi||_===tr?q=i.DEPTH24_STENCIL8:_===oi?q=i.DEPTH32F_STENCIL8:_===Jr&&(q=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===mi||_===tr?q=i.DEPTH_COMPONENT24:_===oi?q=i.DEPTH_COMPONENT32F:_===Jr&&(q=i.DEPTH_COMPONENT16),q}function M(P,_){return E(P)===!0||P.isFramebufferTexture&&P.minFilter!==wt&&P.minFilter!==Yt?Math.log2(Math.max(_.width,_.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?_.mipmaps.length:1}function z(P){let _=new WeakRef(P);n.get(P).__ref=_,f.add(_),y.register(P,_,_)}function k(P){let _=n.get(P).__ref;_!==void 0&&(f.delete(_),y.unregister(_))}function U(P){C(P.target)}function V(P){N(P.target)}function C(P){P.removeEventListener("dispose",U),k(P),L(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&p.delete(P)}function N(P){P.removeEventListener("dispose",V),k(P),H(P)}function X(){for(let P of f){let _=P.deref();_!==void 0&&(_.isRenderTarget===!0?N(_):C(_))}f.clear(),p.clear()}function L(P){let _=n.get(P);if(_.__webglInit===void 0)return;let q=P.source,oe=u.get(q);if(oe){let ie=oe[_.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&R(P),Object.keys(oe).length===0&&u.delete(q)}n.remove(P)}function R(P){let _=n.get(P);i.deleteTexture(_.__webglTexture);let q=P.source,oe=u.get(q);delete oe[_.__cacheKey],o.memory.textures--}function H(P){let _=n.get(P);_.__depthDisposeCallback&&_.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&C(q),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(_.__webglFramebuffer[ie]))for(let pe=0;pe<_.__webglFramebuffer[ie].length;pe++)i.deleteFramebuffer(_.__webglFramebuffer[ie][pe]);else i.deleteFramebuffer(_.__webglFramebuffer[ie]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[ie])}else{if(Array.isArray(_.__webglFramebuffer))for(let ie=0;ie<_.__webglFramebuffer.length;ie++)i.deleteFramebuffer(_.__webglFramebuffer[ie]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ie=0;ie<_.__webglColorRenderbuffer.length;ie++)_.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[ie]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let oe=P.textures;for(let ie=0,pe=oe.length;ie<pe;ie++){let me=n.get(oe[ie]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),o.memory.textures--),n.remove(oe[ie])}n.remove(P)}let G=0;function Z(){G=0}function re(){return G}function ce(P){G=P}function Ie(){let P=G;return P>=r.maxTextures&&Ne("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,P}function Y(P){let _=[];return _.push(P.wrapS),_.push(P.wrapT),_.push(P.wrapR||0),_.push(P.magFilter),_.push(P.minFilter),_.push(P.anisotropy),_.push(P.internalFormat),_.push(P.format),_.push(P.type),_.push(P.generateMipmaps),_.push(P.mipmapsAutoUpdate),_.push(P.premultiplyAlpha),_.push(P.flipY),_.push(P.unpackAlignment),_.push(P.colorSpace),_.join()}function ne(P,_){let q=n.get(P);if(P.isVideoTexture&&Pt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let oe=P.image;if(oe===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{it(q,P,_);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+_)}function se(P,_){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){it(q,P,_);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+_)}function ve(P,_){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){it(q,P,_);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+_)}function he(P,_){let q=n.get(P);if(P.version>0&&q.__version!==P.version){vt(q,P,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+_)}let Ee={[h0]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[d0]:i.MIRRORED_REPEAT},Ve={[wt]:i.NEAREST,[B0]:i.NEAREST_MIPMAP_NEAREST,[gd]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[Wx]:i.LINEAR_MIPMAP_NEAREST,[er]:i.LINEAR_MIPMAP_LINEAR},Pe={[Jx]:i.NEVER,[Ed]:i.ALWAYS,[Kx]:i.LESS,[Ad]:i.LEQUAL,[jx]:i.EQUAL,[Td]:i.GEQUAL,[Qx]:i.GREATER,[e5]:i.NOTEQUAL};function ze(P,_){let q=_.magFilter,oe=_.minFilter;if(_.type===oi&&_.format!==Ti&&_.format!==Ii&&e.has("OES_texture_float_linear")===!1&&((q!==wt||oe!==wt&&oe!==B0)&&Ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=wt,oe=oe!==wt&&oe!==Yt&&_.mipmaps.length>0?B0:wt),i.texParameteri(P,i.TEXTURE_WRAP_S,Ee[_.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ee[_.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ee[_.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ve[q]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ve[oe]),_.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Pe[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===wt||_.minFilter!==gd&&_.minFilter!==er||_.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Le(P,_){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,_.addEventListener("dispose",U),z(_));let oe=_.source,ie=u.get(oe);ie===void 0&&(ie={},u.set(oe,ie));let pe=Y(_);if(pe!==P.__cacheKey){ie[pe]===void 0&&(ie[pe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ie[pe].usedTimes++;let me=ie[P.__cacheKey];me!==void 0&&(ie[P.__cacheKey].usedTimes--,me.usedTimes===0&&R(_)),P.__cacheKey=pe,P.__webglTexture=ie[pe].texture}return q}function Ue(P,_,q){return Math.floor(Math.floor(P/q)/_)}function ot(P,_,q,oe){let pe=P.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,q,oe,_.data);else{pe.sort((Me,D)=>Me.start-D.start);let me=0;for(let Me=1;Me<pe.length;Me++){let D=pe[me],Q=pe[Me],ae=D.start+D.count,de=Ue(Q.start,_.width,4),ye=Ue(D.start,_.width,4);Q.start<=ae+1&&de===ye&&Ue(Q.start+Q.count-1,_.width,4)===de?D.count=Math.max(D.count,Q.start+Q.count-D.start):(++me,pe[me]=Q)}pe.length=me+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Me=0,D=pe.length;Me<D;Me++){let Q=pe[Me],ae=Math.floor(Q.start/4),de=Math.ceil(Q.count/4),ye=ae%_.width,_e=Math.floor(ae/_.width),Fe=de,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(i.TEXTURE_2D,0,ye,_e,Fe,le,q,oe,_.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function it(P,_,q){let oe=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(oe=i.TEXTURE_3D);let ie=Le(P,_),pe=_.source;t.bindTexture(oe,P.__webglTexture,i.TEXTURE0+q);let me=n.get(pe);if(pe.version!==me.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let le=Ke.getPrimaries(Ke.workingColorSpace),Ye=_.colorSpace===tn?null:Ke.getPrimaries(_.colorSpace),ke=_.colorSpace===tn||le===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let te=x(_.image,!1,r.maxTextureSize);te=Oe(_,te);let fe=s.convert(_.format,_.colorSpace),Me=s.convert(_.type),D=v(_.internalFormat,fe,Me,_.normalized,_.colorSpace,_.isVideoTexture);ze(oe,_);let Q,ae=_.mipmaps,de=_.isVideoTexture!==!0,ye=me.__version===void 0||ie===!0,_e=pe.dataReady,Fe=M(_,te);if(_.isDepthTexture)D=w(_.format===Ii,_.type),ye&&(de?t.texStorage2D(i.TEXTURE_2D,1,D,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,D,te.width,te.height,0,fe,Me,null));else if(_.isDataTexture)if(ae.length>0){de&&ye&&t.texStorage2D(i.TEXTURE_2D,Fe,D,ae[0].width,ae[0].height);for(let le=0,Ye=ae.length;le<Ye;le++)Q=ae[le],de?_e&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Q.width,Q.height,fe,Me,Q.data):t.texImage2D(i.TEXTURE_2D,le,D,Q.width,Q.height,0,fe,Me,Q.data);_.generateMipmaps=!1}else de?(ye&&t.texStorage2D(i.TEXTURE_2D,Fe,D,te.width,te.height),_e&&ot(_,te,fe,Me)):t.texImage2D(i.TEXTURE_2D,0,D,te.width,te.height,0,fe,Me,te.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){de&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,D,ae[0].width,ae[0].height,te.depth);for(let le=0,Ye=ae.length;le<Ye;le++)if(Q=ae[le],_.format!==wi)if(fe!==null)if(de){if(_e)if(_.layerUpdates.size>0){let ke=Ud(Q.width,Q.height,_.format,_.type);for(let be of _.layerUpdates){let We=Q.data.subarray(be*ke/Q.data.BYTES_PER_ELEMENT,(be+1)*ke/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,be,Q.width,Q.height,1,fe,We)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Q.width,Q.height,te.depth,fe,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,D,Q.width,Q.height,te.depth,0,Q.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Q.width,Q.height,te.depth,fe,Me,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,D,Q.width,Q.height,te.depth,0,fe,Me,Q.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{de&&ye&&t.texStorage2D(i.TEXTURE_2D,Fe,D,ae[0].width,ae[0].height);for(let le=0,Ye=ae.length;le<Ye;le++)Q=ae[le],_.format!==wi?fe!==null?de?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Q.width,Q.height,fe,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,le,D,Q.width,Q.height,0,Q.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?_e&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Q.width,Q.height,fe,Me,Q.data):t.texImage2D(i.TEXTURE_2D,le,D,Q.width,Q.height,0,fe,Me,Q.data)}else if(_.isDataArrayTexture)if(de){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,D,te.width,te.height,te.depth),_e)if(_.layerUpdates.size>0){let le=Ud(te.width,te.height,_.format,_.type);for(let Ye of _.layerUpdates){let ke=te.data.subarray(Ye*le/te.data.BYTES_PER_ELEMENT,(Ye+1)*le/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ye,te.width,te.height,1,fe,Me,ke)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,Me,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,te.width,te.height,te.depth,0,fe,Me,te.data);else if(_.isData3DTexture)de?(ye&&t.texStorage3D(i.TEXTURE_3D,Fe,D,te.width,te.height,te.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,Me,te.data)):t.texImage3D(i.TEXTURE_3D,0,D,te.width,te.height,te.depth,0,fe,Me,te.data);else if(_.isFramebufferTexture){if(ye)if(de)t.texStorage2D(i.TEXTURE_2D,Fe,D,te.width,te.height);else{let le=te.width,Ye=te.height;for(let ke=0;ke<Fe;ke++)t.texImage2D(i.TEXTURE_2D,ke,D,le,Ye,0,fe,Me,null),le>>=1,Ye>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==le){le.appendChild(te),p.add(_),le.onpaint=We=>{let St=We.changedElements;for(let ai of p)St.includes(ai.image)&&(ai.needsUpdate=!0)},le.requestPaint();return}let Ye;try{Ye=le.getElementImageDefaultSize(te)}catch(We){if(We.name!=="InvalidStateError")throw We;le.requestPaint();return}let ke=Math.ceil(Ye.width),be=Math.ceil(Ye.height);if(ke===0||be===0)return;(ye||P.__width!==ke||P.__height!==be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ke,be,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=ke,P.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:ke,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(de&&ye){let le=He(ae[0]);t.texStorage2D(i.TEXTURE_2D,Fe,D,le.width,le.height)}for(let le=0,Ye=ae.length;le<Ye;le++)Q=ae[le],de?_e&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,fe,Me,Q):t.texImage2D(i.TEXTURE_2D,le,D,fe,Me,Q);_.generateMipmaps=!1}else if(de){if(ye){let le=He(te);t.texStorage2D(i.TEXTURE_2D,Fe,D,le.width,le.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Me,te)}else t.texImage2D(i.TEXTURE_2D,0,D,fe,Me,te);E(_)&&_.mipmapsAutoUpdate===!0&&S(oe),me.__version=pe.version,_.onUpdate&&_.onUpdate(_)}P.__version=_.version}function vt(P,_,q){if(_.image.length!==6)return;let oe=Le(P,_),ie=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+q);let pe=n.get(ie);if(ie.version!==pe.__version||oe===!0){t.activeTexture(i.TEXTURE0+q);let me=Ke.getPrimaries(Ke.workingColorSpace),ee=_.colorSpace===tn?null:Ke.getPrimaries(_.colorSpace),te=_.colorSpace===tn||me===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let fe=_.isCompressedTexture||_.image[0].isCompressedTexture,Me=_.image[0]&&_.image[0].isDataTexture,D=[];for(let be=0;be<6;be++)!fe&&!Me?D[be]=x(_.image[be],!0,r.maxCubemapSize):D[be]=Me?_.image[be].image:_.image[be],D[be]=Oe(_,D[be]);let Q=D[0],ae=s.convert(_.format,_.colorSpace),de=s.convert(_.type),ye=v(_.internalFormat,ae,de,_.normalized,_.colorSpace),_e=_.isVideoTexture!==!0,Fe=pe.__version===void 0||oe===!0,le=ie.dataReady,Ye=M(_,Q);ze(i.TEXTURE_CUBE_MAP,_);let ke;if(_.isDepthTexture){if(ye=w(_.format===Ii,_.type),Fe)if(_e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,Q.width,Q.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ye,Q.width,Q.height,0,ae,de,null)}else if(fe){_e&&Fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,ye,Q.width,Q.height);for(let be=0;be<6;be++){ke=D[be].mipmaps;for(let We=0;We<ke.length;We++){let St=ke[We];_.format!==wi?ae!==null?_e?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,We,0,0,St.width,St.height,ae,St.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,We,ye,St.width,St.height,0,St.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,We,0,0,St.width,St.height,ae,de,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,We,ye,St.width,St.height,0,ae,de,St.data)}}}else{if(ke=_.mipmaps,_e&&Fe){ke.length>0&&Ye++;let be=He(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,ye,be.width,be.height)}for(let be=0;be<6;be++)if(Me){_e?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,D[be].width,D[be].height,ae,de,D[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ye,D[be].width,D[be].height,0,ae,de,D[be].data);for(let We=0;We<ke.length;We++){let ai=ke[We].image[be].image;_e?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,We+1,0,0,ai.width,ai.height,ae,de,ai.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,We+1,ye,ai.width,ai.height,0,ae,de,ai.data)}}else{_e?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ae,de,D[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ye,ae,de,D[be]);for(let We=0;We<ke.length;We++){let St=ke[We];_e?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,We+1,0,0,ae,de,St.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,We+1,ye,ae,de,St.image[be])}}}E(_)&&_.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),pe.__version=ie.version,_.onUpdate&&_.onUpdate(_)}P.__version=_.version}function et(P,_,q,oe,ie,pe){let me=s.convert(q.format,q.colorSpace),ee=s.convert(q.type),te=v(q.internalFormat,me,ee,q.normalized,q.colorSpace),fe=n.get(_),Me=n.get(q);if(Me.__renderTarget=_,!fe.__hasExternalTextures){let D=Math.max(1,_.width>>pe),Q=Math.max(1,_.height>>pe);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,pe,te,D,Q,_.depth,0,me,ee,null):t.texImage2D(ie,pe,te,D,Q,0,me,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ue(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ie,Me.__webglTexture,0,at(_)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,ie,Me.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function It(P,_,q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),_.depthBuffer){let oe=_.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,pe=w(_.stencilBuffer,ie),me=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(_),pe,_.width,_.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(_),pe,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,pe,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,P)}else{let oe=_.textures;for(let ie=0;ie<oe.length;ie++){let pe=oe[ie],me=s.convert(pe.format,pe.colorSpace),ee=s.convert(pe.type),te=v(pe.internalFormat,me,ee,pe.normalized,pe.colorSpace);ue(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(_),te,_.width,_.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(_),te,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,te,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(P,_,q){let oe=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(_.depthTexture);ie.__renderTarget=_;let pe=oe?_.depthTexture.image[0]:_.depthTexture.image;(!ie.__webglTexture||pe.width!==_.width||pe.height!==_.height)&&(pe.width=_.width,pe.height=_.height,_.depthTexture.needsUpdate=!0),oe?he(_.depthTexture,0):ne(_.depthTexture,0);let me=ie.__webglTexture,ee=at(_),te=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,fe=_.depthTexture.format===Ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Ti)ue(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,te,me,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,fe,te,me,0);else if(_.depthTexture.format===Ii)ue(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,te,me,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,fe,te,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(P){let _=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==P.depthTexture){let oe=P.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),oe){let ie=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),_.__depthDisposeCallback=ie}_.__boundDepthTexture=oe}if(P.depthTexture&&!_.__autoAllocateDepthBuffer)if(q)for(let oe=0;oe<6;oe++)mt(_.__webglFramebuffer[oe],P,oe);else P.texture.mipmaps.length>0?mt(_.__webglFramebuffer[0],P,0):mt(_.__webglFramebuffer,P,0);else if(q){_.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[oe]),_.__webglDepthbuffer[oe]===void 0)_.__webglDepthbuffer[oe]=i.createRenderbuffer(),It(_.__webglDepthbuffer[oe],P,!1);else{let ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=_.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,pe)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),It(_.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(P,_,q){let oe=n.get(P);_!==void 0&&et(oe.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Tt(P)}function nt(P){let _=P.texture,q=n.get(P),oe=n.get(_);P.addEventListener("dispose",V),z(P);let ie=P.textures,pe=P.isWebGLCubeRenderTarget===!0,me=ie.length>1;if(me||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=_.version,o.memory.textures++),pe){q.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(_.mipmaps.length>0){q.__webglFramebuffer[ee]=[];for(let te=0;te<_.mipmaps.length;te++)q.__webglFramebuffer[ee][te]=i.createFramebuffer()}else q.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(_.mipmaps.length>0){q.__webglFramebuffer=[];for(let ee=0;ee<_.mipmaps.length;ee++)q.__webglFramebuffer[ee]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(me)for(let ee=0,te=ie.length;ee<te;ee++){let fe=n.get(ie[ee]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ue(P)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){let te=ie[ee];q.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ee]);let fe=s.convert(te.format,te.colorSpace),Me=s.convert(te.type),D=v(te.internalFormat,fe,Me,te.normalized,te.colorSpace,P.isXRRenderTarget===!0),Q=at(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,D,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,q.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),It(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),ze(i.TEXTURE_CUBE_MAP,_);for(let ee=0;ee<6;ee++)if(_.mipmaps.length>0)for(let te=0;te<_.mipmaps.length;te++)et(q.__webglFramebuffer[ee][te],P,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else et(q.__webglFramebuffer[ee],P,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);E(_)?S(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(me){for(let ee=0,te=ie.length;ee<te;ee++){let fe=ie[ee],Me=n.get(fe),D=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Me.__webglTexture),ze(D,fe),et(q.__webglFramebuffer,P,fe,i.COLOR_ATTACHMENT0+ee,D,0),E(fe)&&S(D)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,oe.__webglTexture),ze(ee,_),_.mipmaps.length>0)for(let te=0;te<_.mipmaps.length;te++)et(q.__webglFramebuffer[te],P,_,i.COLOR_ATTACHMENT0,ee,te);else et(q.__webglFramebuffer,P,_,i.COLOR_ATTACHMENT0,ee,0);E(_)?S(ee):_.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Tt(P)}function B(P){let _=P.textures;for(let q=0,oe=_.length;q<oe;q++){let ie=_[q];if(E(ie)&&ie.mipmapsAutoUpdate===!0){let pe=A(P),me=n.get(ie).__webglTexture;t.bindTexture(pe,me),S(pe),t.unbindTexture()}}}let Et=[];function lt(P){if(P.samples>0){if(ue(P)===!1){let _=P.textures,q=P.width,oe=P.height,ie=i.COLOR_BUFFER_BIT,pe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(P),ee=_.length>1;if(ee)for(let fe=0;fe<_.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let fe=0;fe<_.length;fe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let Me=n.get(_[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Me,0)}i.blitFramebuffer(0,0,q,oe,0,0,q,oe,ie,i.NEAREST),l===!0&&(Et.length=0,Et.push(i.COLOR_ATTACHMENT0+fe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Et.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let fe=0;fe<_.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let Me=n.get(_[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let _=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function at(P){return Math.min(r.maxSamples,P.samples)}function ue(P){let _=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Pt(P){let _=o.render.frame;h.get(P)!==_&&(h.set(P,_),P.update())}function Oe(P,_){let q=P.colorSpace,oe=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Ns&&q!==tn&&(Ke.getTransfer(q)===st?(oe!==wi||ie!==ti)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",q)),_}function He(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=Z,this.getTextureUnits=re,this.setTextureUnits=ce,this.setTexture2D=ne,this.setTexture2DArray=se,this.setTexture3D=ve,this.setTextureCube=he,this.rebindTextures=Re,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=ue,this.dispose=X}function VR(i,e){function t(n,r=tn){let s,o=Ke.getTransfer(r);if(n===ti)return i.UNSIGNED_BYTE;if(n===G0)return i.UNSIGNED_SHORT_4_4_4_4;if(n===V0)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_d)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wd)return i.BYTE;if(n===yd)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===z0)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===gi)return i.HALF_FLOAT;if(n===xd)return i.ALPHA;if(n===vd)return i.RGB;if(n===wi)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===Sd)return i.RED;if(n===X0)return i.RED_INTEGER;if(n===Mn)return i.RG;if(n===H0)return i.RG_INTEGER;if(n===Y0)return i.RGBA_INTEGER;if(n===io||n===no||n===ro||n===so)if(o===st)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===io)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===io)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===W0||n===q0||n===$0||n===Z0)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===W0)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===q0)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$0)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Z0)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===J0||n===K0||n===j0||n===Q0||n===el||n===oo||n===tl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===J0||n===K0)return o===st?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===j0)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Q0)return s.COMPRESSED_R11_EAC;if(n===el)return s.COMPRESSED_SIGNED_R11_EAC;if(n===oo)return s.COMPRESSED_RG11_EAC;if(n===tl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===il||n===nl||n===rl||n===sl||n===ol||n===al||n===ll||n===cl||n===hl||n===dl||n===ul||n===pl||n===fl||n===ml)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===il)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ll)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ml)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gl||n===wl||n===yl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===gl)return o===st?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===bl||n===ao||n===xl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===_l)return s.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var XR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,HR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Wd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $s(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new si({vertexShader:XR,fragmentShader:HR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ri(new Zs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qd=class extends Ei{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,d=null,u=null,f=null,y=typeof XRWebGLBinding<"u",m=new Wd,g={},x=t.getContextAttributes(),E=null,S=null,A=[],v=[],w=new je,M=null,z=null,k=new Ht;k.viewport=new pt;let U=new Ht;U.viewport=new pt;let V=[k,U],C=new F0,N=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=A[Y];return ne===void 0&&(ne=new Xr,A[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=A[Y];return ne===void 0&&(ne=new Xr,A[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=A[Y];return ne===void 0&&(ne=new Xr,A[Y]=ne),ne.getHandSpace()};function L(Y){let ne=v.indexOf(Y.inputSource);if(ne===-1)return;let se=A[ne];se!==void 0&&(se.update(Y.inputSource,Y.frame,c||o),se.dispatchEvent({type:Y.type,data:Y.inputSource}))}function R(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",R),r.removeEventListener("inputsourceschange",H);for(let Y=0;Y<A.length;Y++){let ne=v[Y];ne!==null&&(v[Y]=null,A[Y].disconnect(ne))}N=null,X=null,m.reset();for(let Y in g)delete g[Y];if(e.setRenderTarget(E),u=null,d=null,p=null,r=null,S=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(w.width,w.height,!1),z!==null){let Y=z.camera;Y.fov=z.fov,Y.zoom=z.zoom,Y.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",R),r.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(w),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ve=null,he=null;x.depth&&(he=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=x.stencil?Ii:Ti,ve=x.stencil?tr:mi);let Ee={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};p=this.getBinding(),d=p.createProjectionLayer(Ee),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Qt(d.textureWidth,d.textureHeight,{format:wi,type:ti,depthTexture:new Qi(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let se={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new Qt(u.framebufferWidth,u.framebufferHeight,{format:wi,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ie.setContext(r),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Y){for(let ne=0;ne<Y.removed.length;ne++){let se=Y.removed[ne],ve=v.indexOf(se);ve>=0&&(v[ve]=null,A[ve].disconnect(se))}for(let ne=0;ne<Y.added.length;ne++){let se=Y.added[ne],ve=v.indexOf(se);if(ve===-1){for(let Ee=0;Ee<A.length;Ee++)if(Ee>=v.length){v.push(se),ve=Ee;break}else if(v[Ee]===null){v[Ee]=se,ve=Ee;break}if(ve===-1)break}let he=A[ve];he&&he.connect(se)}}function G(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ne=Y.near,se=Y.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(se=m.depthFar)),C.near=U.near=k.near=ne,C.far=U.far=k.far=se,(N!==C.near||X!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,X=C.far),C.layers.mask=Y.layers.mask|6,k.layers.mask=C.layers.mask&-5,U.layers.mask=C.layers.mask&-3;let ve=Y.parent,he=C.cameras;G(C,ve);for(let Ee=0;Ee<he.length;Ee++)G(he[Ee],ve);C.projectionMatrix.copy(k.projectionMatrix),C.projectionMatrixInverse.copy(k.projectionMatrixInverse),z===null&&Y.isPerspectiveCamera&&(z={camera:Y,fov:Y.fov,zoom:Y.zoom}),Z(Y,C,ve)};function Z(Y,ne,se){se===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(se.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Gr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(Y){return g[Y]};let re=null;function ce(Y,ne){if(h=ne.getViewerPose(c||o),f=ne,h!==null){let se=h.views;u!==null&&(e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S));let ve=!1;se.length!==C.cameras.length&&(C.cameras.length=0,ve=!0);for(let Pe=0;Pe<se.length;Pe++){let ze=se[Pe],Le=null;if(u!==null)Le=u.getViewport(ze);else{let ot=p.getViewSubImage(d,ze);Le=ot.viewport,Pe===0&&(e.setRenderTargetTextures(S,ot.colorTexture,ot.depthStencilTexture),e.setRenderTarget(S))}let Ue=V[Pe];Ue===void 0&&(Ue=new Ht,Ue.layers.enable(Pe),Ue.viewport=new pt,V[Pe]=Ue),Ue.matrix.fromArray(ze.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(ze.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Le.x,Le.y,Le.width,Le.height),Pe===0&&(C.matrix.copy(Ue.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ve===!0&&C.cameras.push(Ue)}let he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){p=n.getBinding();let Pe=p.getDepthInformation(se[0]);Pe&&Pe.isValid&&Pe.texture&&m.init(Pe,r.renderState)}if(he&&he.includes("camera-access")&&y){e.state.unbindTexture(),p=n.getBinding();for(let Pe=0;Pe<se.length;Pe++){let ze=se[Pe].camera;if(ze){let Le=g[ze];Le||(Le=new $s,g[ze]=Le);let Ue=p.getCameraImage(ze);Le.sourceTexture=Ue}}}}for(let se=0;se<A.length;se++){let ve=v[se],he=A[se];ve!==null&&he!==void 0&&he.update(ve,ne,c||o)}re&&re(Y,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),f=null}let Ie=new L5;Ie.setAnimationLoop(ce),this.setAnimationLoop=function(Y){re=Y},this.dispose=function(){}}},YR=new ft,X5=new Xe;X5.set(-1,0,0,0,1,0,0,0,1);function WR(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ld(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,x,E,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),p(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&u(m,g,S)):g.isMeshMatcapMaterial?(s(m,g),f(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),y(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Wt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Wt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=e.get(g),E=x.envMap,S=x.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(YR.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(X5),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=E*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Wt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function qR(i,e,t,n){let r={},s={};function o(x,E){let S=E.program;n.uniformBlockBinding(x,S,r[x.id])}function a(x,E){let S=r[x.id];S===void 0&&(f(x),S=l(x),r[x.id]=S,x.addEventListener("dispose",m));let A=E.program;n.updateUBOMapping(x,A);let v=e.render.frame;s[x.id]!==v&&(c(x),s[x.id]=v)}function l(x){let E=i.createBuffer(),S=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(x){let E=r[x.id],S=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let v=0,w=S.length;v<w;v++){let M=S[v];if(Array.isArray(M))for(let z=0,k=M.length;z<k;z++)h(M[z],v,z,A);else h(M,v,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,E,S,A){if(d(x,E,S,A)===!0){let v=x.__offset,w=x.value;if(Array.isArray(w)){let M=0;for(let z=0;z<w.length;z++){let k=w[z],U=y(k,!0);p(k,x.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(w,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,x.__data)}}function p(x,E,S){typeof x=="number"||typeof x=="boolean"?E[S]=x:x.isMatrix3?(E[S]=x.elements[0],E[S+1]=x.elements[1],E[S+2]=x.elements[2],E[S+3]=0,E[S+4]=x.elements[3],E[S+5]=x.elements[4],E[S+6]=x.elements[5],E[S+7]=0,E[S+8]=x.elements[6],E[S+9]=x.elements[7],E[S+10]=x.elements[8],E[S+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-S),S):x.toArray(E,S)}function d(x,E,S,A){let v=x.value,w=E+"_"+S;if(Array.isArray(v)){A[w]===void 0&&(A[w]=[]);let M=A[w],z=!1;for(let k=0;k<v.length;k++)u(v[k],M,k)===!0&&(z=!0);return z}return u(v,A,w)}function u(x,E,S){if(E[S]===void 0)return typeof x=="number"||typeof x=="boolean"?E[S]=x:ArrayBuffer.isView(x)?E[S]=x.slice():E[S]=x.clone(),!0;{let A=E[S];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return E[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function f(x){let E=x.uniforms,S=0,A=16;for(let w=0,M=E.length;w<M;w++){let z=Array.isArray(E[w])?E[w]:[E[w]];for(let k=0,U=z.length;k<U;k++){let V=z[k],C=Array.isArray(V.value)?V.value:[V.value],N=Array.isArray(E[w])||Array.isArray(V.value),X=S;for(let R=0,H=C.length;R<H;R++){let G=C[R],Z=y(G,N),re=S%A,ce=re%Z.boundary,Ie=re+ce;S+=ce,Ie!==0&&A-Ie<Z.storage&&(S+=A-Ie),R===0&&(X=S),S+=Z.storage}let L=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new L((S-X)/Float32Array.BYTES_PER_ELEMENT),V.__offset=X}}let v=S%A;return v>0&&(S+=A-v),x.__size=S,x.__cache={},this}function y(x,E){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(x){let E=x.target;E.removeEventListener("dispose",m),i.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function g(){for(let x in r)i.deleteBuffer(r[x]);r={},s={}}return{bind:o,update:a,dispose:g}}var $R=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function ZR(){return Li===null&&(Li=new w0($R,16,16,Mn,gi),Li.name="DFG_LUT",Li.minFilter=Yt,Li.magFilter=Yt,Li.wrapS=Mi,Li.wrapT=Mi,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var El=class{constructor(e={}){let{canvas:t=i5(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ti}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let y=u,m=new Set([Y0,H0,X0]),g=new Set([ti,mi,Jr,tr,G0,V0]),x=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,v=null,w=[],M=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,U=!1,V=null,C=null,N=null,X=null;this._outputColorSpace=jt;let L=0,R=0,H=null,G=-1,Z=null,re=new pt,ce=new pt,Ie=null,Y=new Qe(0),ne=0,se=t.width,ve=t.height,he=1,Ee=null,Ve=null,Pe=new pt(0,0,se,ve),ze=new pt(0,0,se,ve),Le=!1,Ue=new Kn,ot=new y0,it=!1,vt=!1,et=new ft,It=new K,mt=new pt,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function nt(){return H===null?he:1}let B=n;function Et(b,F){return t.getContext(b,F)}let lt,at,ue,Pt,Oe,He,P,_,q,oe,ie,pe,me,ee,te,fe,Me,D,Q,ae,de,ye,_e;try{let b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",be,!1),B===null){let F="webgl2";if(B=Et(F,b),B===null)throw Et(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(b){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Be("WebGLRenderer: "+b.message),b}function Fe(){lt=new oP(B),lt.init(),de=new VR(B,lt),at=new Z8(B,lt,e,de),ue=new zR(B,lt),at.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),C=B.createFramebuffer(),N=B.createFramebuffer(),X=B.createFramebuffer(),Pt=new cP(B),Oe=new TR,He=new GR(B,lt,ue,Oe,at,de,Pt),P=new sP(k),_=new lT(B),ye=new q8(B,_),q=new aP(B,_,Pt,ye),oe=new dP(B,q,_,ye,Pt),D=new hP(B,at,He),te=new J8(Oe),ie=new AR(k,P,lt,at,ye,te),pe=new WR(k,Oe),me=new PR,ee=new DR(lt),Me=new W8(k,P,ue,oe,f,l),fe=new BR(k,oe,at),_e=new qR(B,Pt,at,ue),Q=new $8(B,lt,Pt),ae=new lP(B,lt,Pt),Pt.programs=ie.programs,k.capabilities=at,k.extensions=lt,k.properties=Oe,k.renderLists=me,k.shadowMap=fe,k.state=ue,k.info=Pt}y!==ti&&(z=new pP(y,t.width,t.height,a,r,s));let le=new qd(k,B);this.xr=le,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let b=lt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=lt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(b){b===void 0||b===he||(he=b,this.setSize(se,ve,!1))},this.getSize=function(b){return b.set(se,ve)},this.setSize=function(b,F,j=!0){if(le.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}se=b,ve=F,t.width=Math.floor(b*he),t.height=Math.floor(F*he),j===!0&&(t.style.width=b+"px",t.style.height=F+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(se*he,ve*he).floor()},this.setDrawingBufferSize=function(b,F,j){se=b,ve=F,he=j,t.width=Math.floor(b*j),t.height=Math.floor(F*j),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(y===ti){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(re)},this.getViewport=function(b){return b.copy(Pe)},this.setViewport=function(b,F,j,$){b.isVector4?Pe.set(b.x,b.y,b.z,b.w):Pe.set(b,F,j,$),ue.viewport(re.copy(Pe).multiplyScalar(nt()).round())},this.getScissor=function(b){return b.copy(ze)},this.setScissor=function(b,F,j,$){b.isVector4?ze.set(b.x,b.y,b.z,b.w):ze.set(b,F,j,$),ue.scissor(ce.copy(ze).multiplyScalar(nt()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(b){ue.setScissorTest(Le=b)},this.setOpaqueSort=function(b){Ee=b},this.setTransparentSort=function(b){Ve=b},this.getClearColor=function(b){return b.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,j=!0){let $=0;if(b){let J=!1;if(H!==null){let ge=H.texture.format;J=m.has(ge)}if(J){let ge=H.texture.type,Ae=g.has(ge),we=Me.getClearColor(),Se=Me.getClearAlpha(),De=we.r,Ge=we.g,Je=we.b;Ae?(x[0]=De,x[1]=Ge,x[2]=Je,x[3]=Se,B.clearBufferuiv(B.COLOR,0,x)):(E[0]=De,E[1]=Ge,E[2]=Je,E[3]=Se,B.clearBufferiv(B.COLOR,0,E))}else $|=B.COLOR_BUFFER_BIT}F&&($|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),V=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",be,!1),z!==null&&z.dispose(),Me.dispose(),me.dispose(),ee.dispose(),He.dispose(),Oe.dispose(),P.dispose(),oe.dispose(),q.dispose(),ye.dispose(),_e.dispose(),ie.dispose(),le.dispose(),le.removeEventListener("sessionstart",su),le.removeEventListener("sessionend",ou),Tn.stop()};function Ye(b){b.preventDefault(),Rd("WebGLRenderer: Context Lost."),U=!0}function ke(){Rd("WebGLRenderer: Context Restored."),U=!1;let b=Pt.autoReset,F=fe.enabled,j=fe.autoUpdate,$=fe.needsUpdate,J=fe.type;Fe(),Pt.autoReset=b,fe.enabled=F,fe.autoUpdate=j,fe.needsUpdate=$,fe.type=J}function be(b){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function We(b){let F=b.target;F.removeEventListener("dispose",We),St(F)}function St(b){ai(b),Oe.remove(b)}function ai(b){let F=Oe.get(b).programs;F!==void 0&&(F.forEach(function(j){ie.releaseProgram(j)}),(b.isShaderMaterial||b.isNodeMaterial)&&ie.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,j,$,J,ge){F===null&&(F=Tt);let Ae=J.isMesh&&J.matrixWorld.determinantAffine()<0,we=Sv(b,F,j,$,J);ue.setMaterial($,Ae);let Se=j.index,De=1;if($.wireframe===!0){if(Se=q.getWireframeAttribute(j),Se===void 0)return;De=2}let Ge=j.drawRange,Je=j.attributes.position,Ce=Ge.start*De,$e=(Ge.start+Ge.count)*De;ge!==null&&(Ce=Math.max(Ce,ge.start*De),$e=Math.min($e,(ge.start+ge.count)*De)),Se!==null?(Ce=Math.max(Ce,0),$e=Math.min($e,Se.count)):Je!=null&&(Ce=Math.max(Ce,0),$e=Math.min($e,Je.count));let yt=$e-Ce;if(yt<0||yt===1/0)return;ye.setup(J,$,we,j,Se);let ht,ct=Q;if(Se!==null&&(ht=_.get(Se),ct=ae,ct.setIndex(ht)),J.isMesh)$.wireframe===!0?(ue.setLineWidth($.wireframeLinewidth*nt()),ct.setMode(B.LINES)):ct.setMode(B.TRIANGLES);else if(J.isLine){let Ot=$.linewidth;Ot===void 0&&(Ot=1),ue.setLineWidth(Ot*nt()),J.isLineSegments?ct.setMode(B.LINES):J.isLineLoop?ct.setMode(B.LINE_LOOP):ct.setMode(B.LINE_STRIP)}else J.isPoints?ct.setMode(B.POINTS):J.isSprite&&ct.setMode(B.TRIANGLES);if(J.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))ct.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ot=J._multiDrawStarts,Te=J._multiDrawCounts,Xt=J._multiDrawCount,rt=Se?_.get(Se).bytesPerElement:1,En=Oe.get($).currentProgram.getUniforms();for(let Ft=0;Ft<Xt;Ft++)En.setValue(B,"_gl_DrawID",Ft),ct.render(Ot[Ft]/rt,Te[Ft])}else if(J.isInstancedMesh)ct.renderInstances(Ce,yt,J.count);else if(j.isInstancedBufferGeometry){let Ot=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Te=Math.min(j.instanceCount,Ot);ct.renderInstances(Ce,yt,Te)}else ct.render(Ce,yt)};function ru(b,F,j,$){V!==null&&b.isNodeMaterial&&V.setObject($,b),it===!0&&te.setState(b,j,!1),b.transparent===!0&&b.side===Ci&&b.forceSinglePass===!1?(b.side=Wt,b.needsUpdate=!0,ns(b,F,$),b.side=vn,b.needsUpdate=!0,ns(b,F,$),b.side=Ci):ns(b,F,$)}this.compile=function(b,F,j=null){j===null&&(j=b),V!==null&&V.renderStart(b,F,j),v=ee.get(j),v.init(F),M.push(v),j.traverseVisible(function(J){J.isLight&&J.layers.test(F.layers)&&(v.pushLight(J),J.castShadow&&v.pushShadow(J))}),b!==j&&b.traverseVisible(function(J){J.isLight&&J.layers.test(F.layers)&&(v.pushLight(J),J.castShadow&&v.pushShadow(J))}),v.setupLights(),V!==null&&V.updateLights(v.state.lightsArray),vt=this.localClippingEnabled,it=te.init(this.clippingPlanes,vt),it===!0&&te.setGlobalState(this.clippingPlanes,F),V!==null&&fe.render(v.state.shadowsArray,j,F);let $=new Set;return b.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ge=J.material;if(ge)if(Array.isArray(ge))for(let Ae=0;Ae<ge.length;Ae++){let we=ge[Ae];ru(we,j,F,J),$.add(we)}else ru(ge,j,F,J),$.add(ge)}),v=M.pop(),V!==null&&V.renderEnd(),$},this.compileAsync=function(b,F,j=null){let $=this.compile(b,F,j);return new Promise(J=>{function ge(){if($.forEach(function(Ae){let Se=Oe.get(Ae).currentProgram;(Se===void 0||Se.isReady())&&$.delete(Ae)}),$.size===0){J(b);return}setTimeout(ge,10)}lt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Bl=null;function xv(b){Bl&&Bl(b)}function su(){Tn.stop()}function ou(){Tn.start()}let Tn=new L5;Tn.setAnimationLoop(xv),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(b){Bl=b,le.setAnimationLoop(b),b===null?Tn.stop():Tn.start()},le.addEventListener("sessionstart",su),le.addEventListener("sessionend",ou),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;V!==null&&V.renderStart(b,F);let j=le.enabled===!0&&le.isPresenting===!0,$=z!==null&&(H===null||j)&&z.begin(k,H);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(F),F=le.getCamera()),b.isScene===!0&&b.onBeforeRender(k,b,F,H),v=ee.get(b,M.length),v.init(F),v.state.textureUnits=He.getTextureUnits(),M.push(v),et.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ot.setFromArrayCamera(F):Ue.setFromProjectionMatrix(et,ni,F.reversedDepth),vt=this.localClippingEnabled,it=te.init(this.clippingPlanes,vt),A=me.get(b,w.length),A.init(),w.push(A),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Ae=k.xr.getDepthSensingMesh();Ae!==null&&zl(Ae,F,-1/0,k.sortObjects)}zl(b,F,0,k.sortObjects),A.finish(),V!==null&&V.updateLights(v.state.lightsArray),k.sortObjects===!0&&A.sort(Ee,Ve),Re=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Re&&Me.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),it===!0&&te.beginShadows();let J=v.state.shadowsArray;if(fe.render(J,b,F),it===!0&&te.endShadows(),($&&z.hasRenderPass())===!1){let Ae=A.opaque,we=A.transmissive;if(v.setupLights(),F.isArrayCamera){let Se=F.cameras;if(we.length>0)for(let De=0,Ge=Se.length;De<Ge;De++){let Je=Se[De];lu(Ae,we,b,Je)}Re&&Me.render(b);for(let De=0,Ge=Se.length;De<Ge;De++){let Je=Se[De];au(A,b,Je,Je.viewport)}}else we.length>0&&lu(Ae,we,b,F),Re&&Me.render(b),au(A,b,F)}H!==null&&R===0&&(He.updateMultisampleRenderTarget(H),He.updateRenderTargetMipmap(H)),$&&z.end(k),b.isScene===!0&&b.onAfterRender(k,b,F),ye.resetDefaultState(),G=-1,Z=null,M.pop(),M.length>0?(v=M[M.length-1],He.setTextureUnits(v.state.textureUnits),it===!0&&te.setGlobalState(k.clippingPlanes,v.state.camera)):v=null,w.pop(),w.length>0?A=w[w.length-1]:A=null,V!==null&&V.renderEnd()};function zl(b,F,j,$){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)v.pushLight(b),b.castShadow&&v.pushShadow(b);else if(b.isSprite){let Ae=F.isArrayCamera?ot:Ue;if(!b.frustumCulled||b.intersectsFrustum(Ae)){$&&mt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(et);let we=oe.update(b),Se=b.material;Se.visible&&A.push(b,we,Se,j,mt.z,null,F)}}else if(b.isMesh||b.isLine||b.isPoints){let Ae=F.isArrayCamera?ot:Ue;if(!b.frustumCulled||b.intersectsFrustum(Ae)){let we=oe.update(b),Se=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),mt.copy(b.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),mt.copy(we.boundingSphere.center)),mt.applyMatrix4(b.matrixWorld).applyMatrix4(et)),Array.isArray(Se)){let De=we.groups;for(let Ge=0,Je=De.length;Ge<Je;Ge++){let Ce=De[Ge],$e=Se[Ce.materialIndex];$e&&$e.visible&&A.push(b,we,$e,j,mt.z,Ce,F)}}else Se.visible&&A.push(b,we,Se,j,mt.z,null,F)}}}let ge=b.children;for(let Ae=0,we=ge.length;Ae<we;Ae++)zl(ge[Ae],F,j,$)}function au(b,F,j,$){let{opaque:J,transmissive:ge,transparent:Ae}=b;v.setupLightsView(j),it===!0&&te.setGlobalState(k.clippingPlanes,j),$&&ue.viewport(re.copy($)),J.length>0&&wo(J,F,j),ge.length>0&&wo(ge,F,j),Ae.length>0&&wo(Ae,F,j),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function lu(b,F,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[$.id]===void 0){let Ce=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[$.id]=new Qt(1,1,{generateMipmaps:!0,type:Ce?gi:ti,minFilter:er,samples:Math.max(4,at.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let ge=v.state.transmissionRenderTarget[$.id],Ae=$.viewport||re;ge.setSize(Ae.z*k.transmissionResolutionScale,Ae.w*k.transmissionResolutionScale);let we=k.getRenderTarget(),Se=k.getActiveCubeFace(),De=k.getActiveMipmapLevel();k.setRenderTarget(ge),k.getClearColor(Y),ne=k.getClearAlpha(),ne<1&&k.setClearColor(16777215,.5),k.clear(),Re&&Me.render(j);let Ge=k.toneMapping;k.toneMapping=ki;let Je=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),v.setupLightsView($),it===!0&&te.setGlobalState(k.clippingPlanes,$),wo(b,j,$),He.updateMultisampleRenderTarget(ge),He.updateRenderTargetMipmap(ge),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let $e=0,yt=F.length;$e<yt;$e++){let ht=F[$e],{object:ct,geometry:Ot,material:Te,group:Xt}=ht;if(Te.side===Ci&&ct.layers.test($.layers)){let rt=Te.side;Te.side=Wt,Te.needsUpdate=!0,cu(ct,j,$,Ot,Te,Xt),Te.side=rt,Te.needsUpdate=!0,Ce=!0}}Ce===!0&&(He.updateMultisampleRenderTarget(ge),He.updateRenderTargetMipmap(ge))}k.setRenderTarget(we,Se,De),k.setClearColor(Y,ne),Je!==void 0&&($.viewport=Je),k.toneMapping=Ge}function wo(b,F,j){let $=F.isScene===!0?F.overrideMaterial:null;for(let J=0,ge=b.length;J<ge;J++){let Ae=b[J],{object:we,geometry:Se,group:De}=Ae,Ge=Ae.material;Ge.allowOverride===!0&&$!==null&&(Ge=$),we.layers.test(j.layers)&&cu(we,F,j,Se,Ge,De)}}function cu(b,F,j,$,J,ge){V!==null&&J.isNodeMaterial&&V.setObject(b,J),b.onBeforeRender(k,F,j,$,J,ge),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),J.onBeforeRender(k,F,j,$,b,ge),J.transparent===!0&&J.side===Ci&&J.forceSinglePass===!1?(J.side=Wt,J.needsUpdate=!0,k.renderBufferDirect(j,F,$,J,b,ge),J.side=vn,J.needsUpdate=!0,k.renderBufferDirect(j,F,$,J,b,ge),J.side=Ci):k.renderBufferDirect(j,F,$,J,b,ge),b.onAfterRender(k,F,j,$,J,ge)}function hu(b){let F=0;for(let j of b)j.texture!==null&&F++;return F}function ns(b,F,j){F.isScene!==!0&&(F=Tt);let $=Oe.get(b),J=v.state.lights,ge=v.state.shadowsArray,Ae=J.state.version,we=ie.getParameters(b,J.state,ge,F,j,v.state.lightProbeGridArray),Se=ie.getProgramCacheKey(we),De=$.programs;$.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,$.fog=F.fog;let Ge=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;$.envMap=P.get(b.envMap||$.environment,Ge),$.envMapRotation=$.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,De===void 0&&(b.addEventListener("dispose",We),De=new Map,$.programs=De,$.programVariants=new Map);let Je=De.get(Se);if(Je!==void 0){if($.currentProgram===Je&&$.lightsStateVersion===Ae)return uu(b,we),Je}else we.uniforms=ie.getUniforms(b),V!==null&&b.isNodeMaterial&&V.build(b,j,we),b.onBeforeCompile(we,k),Je=ie.acquireProgram(we,Se),De.set(Se,Je),$.uniforms=we.uniforms;let Ce=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ce.clippingPlanes=te.uniform),uu(b,we),$.needsLights=Av(b),$.lightsStateVersion=Ae,$.needsLights&&(Ce.ambientLightColor.value=J.state.ambient,Ce.sunLights.value=J.state.sun,Ce.sunLightShadows.value=J.state.sunShadow,Ce.directionalLights.value=J.state.directional,Ce.directionalLightShadows.value=J.state.directionalShadow,Ce.spotLights.value=J.state.spot,Ce.spotLightShadows.value=J.state.spotShadow,Ce.rectAreaLights.value=J.state.rectArea,Ce.ltc_1.value=J.state.rectAreaLTC1,Ce.ltc_2.value=J.state.rectAreaLTC2,Ce.pointLights.value=J.state.point,Ce.pointLightShadows.value=J.state.pointShadow,Ce.hemisphereLights.value=J.state.hemi,Ce.sunShadowMatrix.value=J.state.sunShadowMatrix,Ce.sunShadowCascade.value=J.state.sunShadowCascade,Ce.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ce.spotLightMatrix.value=J.state.spotLightMatrix,Ce.spotLightMap.value=J.state.spotLightMap,Ce.pointShadowMatrix.value=J.state.pointShadowMatrix),$.numLightProbeGrids=hu(v.state.lightProbeGridArray),$.currentProgram=Je,$.uniformsList=null,Je}function vv(b,F,j,$,J){let ge=Oe.get(b),Ae=ge.currentProgram.id+","+$+","+J,we=ge.programVariants.get(Ae);return we===void 0?(we=ns(b,F,j),ge.programVariants.set(Ae,we)):(ge.currentProgram=we,ge.uniformsList=null,ge.outputColorSpace=$,ge.toneMapping=J),we}function du(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=jr.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function uu(b,F){let j=Oe.get(b);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function Sv(b,F,j,$,J){F.isScene!==!0&&(F=Tt),He.resetTextureUnits();let ge=F.fog,Ae=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?F.environment:null,we=H===null?k.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ke.workingColorSpace,Se=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,De=P.get($.envMap||Ae,Se),Ge=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Je=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ce=!!j.morphAttributes.position,$e=!!j.morphAttributes.normal,yt=!!j.morphAttributes.color,ht=ki;$.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(ht=k.toneMapping);let ct=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ot=ct!==void 0?ct.length:0,Te=Oe.get($),Xt=v.state.lights;if(it===!0&&(vt===!0||b!==Z)){let dt=b===Z&&$.id===G;te.setState($,b,dt)}let rt=!1,En=!1;$.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Xt.state.version||J.isBatchedMesh&&Te.batching===!1||!J.isBatchedMesh&&Te.batching===!0||J.isBatchedMesh&&Te.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Te.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Te.instancing===!1||!J.isInstancedMesh&&Te.instancing===!0||J.isSkinnedMesh&&Te.skinning===!1||!J.isSkinnedMesh&&Te.skinning===!0||J.isInstancedMesh&&Te.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Te.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Te.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Te.instancingMorph===!1&&J.morphTexture!==null||Te.envMap!==De||$.fog===!0&&Te.fog!==ge||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==te.numPlanes||Te.numIntersection!==te.numIntersection)||Te.vertexAlphas!==Ge||Te.vertexTangents!==Je||Te.morphTargets!==Ce||Te.morphNormals!==$e||Te.morphColors!==yt||Te.morphTargetsCount!==Ot||Te.numLightProbeGrids!==hu(v.state.lightProbeGridArray)?rt=!0:(Te.outputColorSpace!==we||Te.toneMapping!==ht)&&(En=!0):(rt=!0,Te.__version=$.version);let Ft=Te.currentProgram;(rt===!0||En===!0)&&(Ft=En===!0?vv($,F,J,we,ht):ns($,F,J),V&&$.isNodeMaterial&&V.onUpdateProgram($,Ft,Te));let yo=!1,rn=!1,Pn=!1,tt=Ft.getUniforms(),Lt=Te.uniforms;if(ue.useProgram(Ft.program)&&(yo=!0,rn=!0,Pn=!0),$.id!==G&&(G=$.id,rn=!0),yo||Z!==b){ue.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),tt.setValue(B,"projectionMatrix",b.projectionMatrix),tt.setValue(B,"viewMatrix",b.matrixWorldInverse);let Rt=tt.map.cameraPosition;Rt!==void 0&&Rt.setValue(B,It.setFromMatrixPosition(b.matrixWorld)),at.logarithmicDepthBuffer&&tt.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&tt.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),Z!==b&&(Z=b,rn=!0,Pn=!0)}if(Te.needsLights&&(Xt.state.sunShadowMap.length>0&&tt.setValue(B,"sunShadowMap",Xt.state.sunShadowMap,He),Xt.state.directionalShadowMap.length>0&&tt.setValue(B,"directionalShadowMap",Xt.state.directionalShadowMap,He),Xt.state.spotShadowMap.length>0&&tt.setValue(B,"spotShadowMap",Xt.state.spotShadowMap,He),Xt.state.pointShadowMap.length>0&&tt.setValue(B,"pointShadowMap",Xt.state.pointShadowMap,He)),J.isSkinnedMesh){tt.setOptional(B,J,"bindMatrix"),tt.setOptional(B,J,"bindMatrixInverse");let dt=J.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),tt.setValue(B,"boneTexture",dt.boneTexture,He))}J.isBatchedMesh&&(tt.setOptional(B,J,"batchingTexture"),tt.setValue(B,"batchingTexture",J._matricesTexture,He),tt.setOptional(B,J,"batchingIdTexture"),tt.setValue(B,"batchingIdTexture",J._indirectTexture,He),tt.setOptional(B,J,"batchingColorTexture"),J._colorsTexture!==null&&tt.setValue(B,"batchingColorTexture",J._colorsTexture,He));let li=j.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&D.update(J,j,Ft),(rn||Te.receiveShadow!==J.receiveShadow)&&(Te.receiveShadow=J.receiveShadow,tt.setValue(B,"receiveShadow",J.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&F.environment!==null&&(Lt.envMapIntensity.value=F.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=ZR()),rn){if(tt.setValue(B,"toneMappingExposure",k.toneMappingExposure),Te.needsLights&&Mv(Lt,Pn),ge&&$.fog===!0&&pe.refreshFogUniforms(Lt,ge),pe.refreshMaterialUniforms(Lt,$,he,ve,v.state.transmissionRenderTarget[b.id]),Te.needsLights&&Te.numLightProbeGrids>0){let dt=S,Rt=0;for(let yi of v.state.lightProbeGridArray)yi.texture!==null&&(dt.textures[Rt]=yi.texture,dt.min[Rt]=yi.boundingBox.min,dt.max[Rt]=yi.boundingBox.max,dt.resolution[Rt]=yi.resolution,dt.intensity[Rt]=yi.intensity,Rt++);for(let yi in dt)dt[yi].length=Rt;Lt.probesSH.value=dt.textures,Lt.probesMin.value=dt.min,Lt.probesMax.value=dt.max,Lt.probesResolution.value=dt.resolution,Lt.probesIntensity.value=dt.intensity}jr.upload(B,du(Te),Lt,He)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(jr.upload(B,du(Te),Lt,He),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&tt.setValue(B,"center",J.center),tt.setValue(B,"modelViewMatrix",J.modelViewMatrix),tt.setValue(B,"normalMatrix",J.normalMatrix),tt.setValue(B,"modelMatrix",J.matrixWorld),$.uniformsGroups!==void 0){let dt=$.uniformsGroups;for(let Rt=0,yi=dt.length;Rt<yi;Rt++){let fu=dt[Rt];_e.update(fu,Ft),_e.bind(fu,Ft)}}return Ft}function Mv(b,F){b.ambientLightColor.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function Av(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(b,F,j){let $=Oe.get(b);$.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Oe.get(b.texture).__webglTexture=F,Oe.get(b.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let j=Oe.get(b);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,j=0){H=b,L=F,R=j;let $=null,J=!1,ge=!1;if(b){let we=Oe.get(b);if(we.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(B.FRAMEBUFFER,we.__webglFramebuffer),re.copy(b.viewport),ce.copy(b.scissor),Ie=b.scissorTest,ue.viewport(re),ue.scissor(ce),ue.setScissorTest(Ie),G=-1;return}else if(we.__webglFramebuffer===void 0)He.setupRenderTarget(b);else if(we.__hasExternalTextures)He.rebindTextures(b,Oe.get(b.texture).__webglTexture,Oe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ge=b.depthTexture;if(we.__boundDepthTexture!==Ge){if(Ge!==null&&Oe.has(Ge)&&(b.width!==Ge.image.width||b.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(b)}}let Se=b.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ge=!0);let De=Oe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(De[F])?$=De[F][j]:$=De[F],J=!0):b.samples>0&&He.useMultisampledRTT(b)===!1?$=Oe.get(b).__webglMultisampledFramebuffer:Array.isArray(De)?$=De[j]:$=De,re.copy(b.viewport),ce.copy(b.scissor),Ie=b.scissorTest}else re.copy(Pe).multiplyScalar(he).round(),ce.copy(ze).multiplyScalar(he).round(),Ie=Le;if(j!==0&&($=C),ue.bindFramebuffer(B.FRAMEBUFFER,$)&&ue.drawBuffers(b,$),ue.viewport(re),ue.scissor(ce),ue.setScissorTest(Ie),J){let we=Oe.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,we.__webglTexture,j)}else if(ge){let we=F;for(let Se=0;Se<b.textures.length;Se++){let De=Oe.get(b.textures[Se]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Se,De.__webglTexture,j,we)}}else if(b!==null&&j!==0){let we=Oe.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,we.__webglTexture,j)}G=-1};function pu(b){let F=Oe.get(b);return(F.__readFormat!==b.format||F.__readType!==b.type)&&(F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=at.textureFormatReadable(b.format),F.__typeReadable=at.textureTypeReadable(b.type)),F}this.readRenderTargetPixels=function(b,F,j,$,J,ge,Ae,we=0){if(!(b&&b.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Oe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ae!==void 0&&(Se=Se[Ae]),Array.isArray(Se)&&(Se=Se[0]),Se){let De=ue.getBoundFramebuffer(B.READ_FRAMEBUFFER);ue.bindFramebuffer(B.READ_FRAMEBUFFER,Se);try{let Ge=b.textures[we],Je=Ge.format,Ce=Ge.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+we);let $e=pu(Ge);if($e.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-$&&j>=0&&j<=b.height-J&&B.readPixels(F,j,$,J,de.convert(Je),de.convert(Ce),ge)}finally{ue.bindFramebuffer(B.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(b,F,j,$,J,ge,Ae,we=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Oe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ae!==void 0&&(Se=Se[Ae]),Array.isArray(Se)&&(Se=Se[0]),Se)if(F>=0&&F<=b.width-$&&j>=0&&j<=b.height-J){let De=ue.getBoundFramebuffer(B.READ_FRAMEBUFFER);ue.bindFramebuffer(B.READ_FRAMEBUFFER,Se);let Ge=b.textures[we],Je=Ge.format,Ce=Ge.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+we);let $e=pu(Ge);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,yt),B.bufferData(B.PIXEL_PACK_BUFFER,ge.byteLength,B.STREAM_READ),B.readPixels(F,j,$,J,de.convert(Je),de.convert(Ce),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(B.READ_FRAMEBUFFER,De);let ht=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await r5(B,ht,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,yt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ge),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(yt),B.deleteSync(ht),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,j=0){let $=Math.pow(2,-j),J=Math.floor(b.image.width*$),ge=Math.floor(b.image.height*$),Ae=F!==null?F.x:0,we=F!==null?F.y:0;He.setTexture2D(b,0),ue.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,Ae,we,J,ge),ue.unbindTexture()},this.copyTextureToTexture=function(b,F,j=null,$=null,J=0,ge=0){let Ae,we,Se,De,Ge,Je,Ce,$e,yt,ht=b.isCompressedTexture?b.mipmaps[ge]:b.image;if(j!==null)Ae=j.max.x-j.min.x,we=j.max.y-j.min.y,Se=j.isBox3?j.max.z-j.min.z:1,De=j.min.x,Ge=j.min.y,Je=j.isBox3?j.min.z:0;else{let tt=Math.pow(2,-J);Ae=Math.floor(b.width*tt),we=Math.floor(b.height*tt),b.isDataArrayTexture?Se=ht.depth:b.isData3DTexture?Se=Math.floor(ht.depth*tt):Se=1,De=0,Ge=0,Je=0}$!==null?(Ce=$.x,$e=$.y,yt=$.z):(Ce=0,$e=0,yt=0);let ct=de.convert(F.format),Ot=de.convert(F.type),Te;F.isData3DTexture?(He.setTexture3D(F,0),Te=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(He.setTexture2DArray(F,0),Te=B.TEXTURE_2D_ARRAY):(He.setTexture2D(F,0),Te=B.TEXTURE_2D),ue.activeTexture(B.TEXTURE0),ue.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),ue.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ue.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let Xt=ue.getParameter(B.UNPACK_ROW_LENGTH),rt=ue.getParameter(B.UNPACK_IMAGE_HEIGHT),En=ue.getParameter(B.UNPACK_SKIP_PIXELS),Ft=ue.getParameter(B.UNPACK_SKIP_ROWS),yo=ue.getParameter(B.UNPACK_SKIP_IMAGES);ue.pixelStorei(B.UNPACK_ROW_LENGTH,ht.width),ue.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ht.height),ue.pixelStorei(B.UNPACK_SKIP_PIXELS,De),ue.pixelStorei(B.UNPACK_SKIP_ROWS,Ge),ue.pixelStorei(B.UNPACK_SKIP_IMAGES,Je);let rn=b.isDataArrayTexture||b.isData3DTexture,Pn=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let tt=Oe.get(b),Lt=Oe.get(F),li=Oe.get(tt.__renderTarget),dt=Oe.get(Lt.__renderTarget);ue.bindFramebuffer(B.READ_FRAMEBUFFER,li.__webglFramebuffer),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Rt=0;Rt<Se;Rt++)rn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Oe.get(b).__webglTexture,J,Je+Rt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Oe.get(F).__webglTexture,ge,yt+Rt)),B.blitFramebuffer(De,Ge,De+Ae,Ge+we,Ce,$e,Ce+Ae,$e+we,B.DEPTH_BUFFER_BIT,B.NEAREST);ue.bindFramebuffer(B.READ_FRAMEBUFFER,null),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(J!==0||b.isRenderTargetTexture||Oe.has(b)){let tt=Oe.get(b),Lt=Oe.get(F);ue.bindFramebuffer(B.READ_FRAMEBUFFER,N),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,X);for(let li=0;li<Se;li++)rn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,tt.__webglTexture,J,Je+li):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,tt.__webglTexture,J),Pn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Lt.__webglTexture,ge,yt+li):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Lt.__webglTexture,ge),J!==0?B.blitFramebuffer(De,Ge,De+Ae,Ge+we,Ce,$e,Ce+Ae,$e+we,B.COLOR_BUFFER_BIT,B.NEAREST):Pn?B.copyTexSubImage3D(Te,ge,Ce,$e,yt+li,De,Ge,Ae,we):B.copyTexSubImage2D(Te,ge,Ce,$e,De,Ge,Ae,we);ue.bindFramebuffer(B.READ_FRAMEBUFFER,null),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Pn?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(Te,ge,Ce,$e,yt,Ae,we,Se,ct,Ot,ht.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Te,ge,Ce,$e,yt,ht.width,ht.height,Se,ct,ht.data):B.texSubImage3D(Te,ge,Ce,$e,yt,Ae,we,Se,ct,Ot,ht):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ge,Ce,$e,Ae,we,ct,Ot,ht.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ge,Ce,$e,ht.width,ht.height,ct,ht.data):B.texSubImage2D(B.TEXTURE_2D,ge,Ce,$e,Ae,we,ct,Ot,ht);ue.pixelStorei(B.UNPACK_ROW_LENGTH,Xt),ue.pixelStorei(B.UNPACK_IMAGE_HEIGHT,rt),ue.pixelStorei(B.UNPACK_SKIP_PIXELS,En),ue.pixelStorei(B.UNPACK_SKIP_ROWS,Ft),ue.pixelStorei(B.UNPACK_SKIP_IMAGES,yo),ge===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Te),ue.unbindTexture()},this.initRenderTarget=function(b){Oe.get(b).__webglFramebuffer===void 0&&He.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?He.setTextureCube(b,0):b.isData3DTexture?He.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?He.setTexture2DArray(b,0):He.setTexture2D(b,0),ue.unbindTexture()},this.resetState=function(){L=0,R=0,H=null,ue.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var JR=[{x:0,y:1,z:0,many:5,turns:1,share:.4},{x:.8,y:-.36,z:.48,many:6,turns:2,share:.35},{x:-.6,y:-.48,z:.64,many:8,turns:2,share:.25}],KR=9;var rr=i=>i.toFixed(4),$d=`
  uniform vec3 ripple;
  vec3 rippled(vec3 p) {
    float r = max(length(p), 0.0001);
    vec3 n = p / r;
    float sum = ${JR.map(i=>`${rr(i.share)} * sin(dot(n, vec3(${rr(i.x)}, ${rr(i.y)}, ${rr(i.z)})) * ${rr(i.many)} - ripple.z * ${rr(i.turns)})`).join(" + ")};
    return p * (1.0 + ripple.x * sum - ripple.y * (0.5 + 0.5 * sin(r * ${rr(KR)} + ripple.z * 2.0)));
  }`,jR=1.2,QR=[{at:.05,seconds:.24,strength:1},{at:.35,seconds:.26,strength:.65}],H5=.035,Y5=.22;function eC(i){let e=i%jR;for(let{at:t,seconds:n,strength:r}of QR)if(e>t&&e<t+n)return r*Math.sin(Math.PI*(e-t)/n)**2;return 0}var po=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n));function W5(){let i=1,e={voice:0,mic:0},t={voice:0,mic:0},n=0,r=0,s=0;function o(a,l,c){let h=Math.min(1,Math.max(0,l||0));e[a]=po(e[a],h,h>e[a]?14:5,c),t[a]=po(t[a],e[a],14,c),t[a]<5e-4&&h===0&&(t[a]=0)}return{step(a,l){i=po(i,l.free?1:0,l.free?2.5:7,a),o("voice",l.voice/.16,a),o("mic",l.mic/.08,a),n=(n+2.6*a)%(2*Math.PI),l.thinking?(r=po(r,1,6,a),s+=a):r>0&&(r=r<.002?0:po(r,0,12,a),s=r===0?0:s+a)},get voice(){return .06*t.voice*i},get mic(){return .03*t.mic*i},get loud(){return t.voice},get phase(){return n},get beat(){return r*i*eC(s)}}}var iC=1.3,q5=.9,nC=2.5,rC=20,Zd=5,sC=1.5,oC=1.5,aC=6,lC=20,cC=6;function Cl(i,e=()=>{},t=()=>!1){let n="sphere",r=null,s=0,o=0,a=0,l=0,c=-1/0,h=-1/0,p=null,d=!1,u=new Map,f=-1/0;function y(A,v,w){r!==null&&u.set(r,f=i()+w),n=A,r=v,m(null),o=i(),a=w,s+=1}function m(A,v=!1){p=A,d=v}function g(A){let v=A?0:Math.min(aC,e(r)?.seconds??0);return l+Math.max(oC,v)}function x(A,v){d&&!v||(c=i(),n==="sphere"||n==="exiting"?y("entering",A,1.1):n==="holding"&&i()>=g(v)?y("morphing",A,q5):m(A,v))}function E(){let A=e(r);return A?.once?l+A.seconds:Math.min(l+rC,Math.max(l+(A?.seconds??nC),c+Zd,h===null?1/0:h+sC))}function S(){m(null),r!==null&&y("exiting",null,iC)}return{cue(A,v){if(A===r){c=i(),v&&!d&&m(null);return}i()<(u.get(A)??-1/0)+lC||!v&&(r!==null||i()<f+cC)||x(A,v&&t(A))},setSpeaking(A){A?h=null:h??=i()},dropWaiting:()=>m(null),end:S,tick(){let A=i();n!=="sphere"&&n!=="holding"&&A>=o+a&&(l=o+a,n=n==="exiting"?"sphere":"holding"),n==="holding"&&(p!==null?A>=g(d)&&y("morphing",p,q5):A>=E()&&S())},get phase(){return n},get shape(){return r},get turn(){return s},get since(){return o},get seconds(){return a}}}var xt=1.7,ts=Math.PI*2,nn=i=>{let e=Math.min(1,Math.max(0,i));return e*e*(3-2*e)},Jd=(i,e)=>(1-Math.cos(i/e*ts))/2,$5=.18,Z5=1.6,Kd=.3,An=256,hC=120,jd=.12;function J5(i,e){let t=("kind"in i?[i]:i).map(o=>dC(o,e)),n=t.filter(o=>o.light),r=t.filter(o=>o.glow),{positions:s}=e;return{at:o=>{for(let a of t)a.at(o)},place:(o,a)=>{a[0]=(s[o*3]-.5)*xt,a[1]=(s[o*3+1]-.5)*xt,a[2]=s[o*3+2]*xt;for(let l of t)l.place(o,a)},light:()=>{let o=1;for(let a of n)o*=a.light();return o},glow:o=>{let a=1;for(let l of r)a*=l.glow(o);return a}}}function dC(i,{centres:e,along:t,part:n,parts:r}){let s=t.length,o=u=>{let f=u===void 0?-1:r.indexOf(u);return y=>f<0||n[y]===f},a=1,l=0,c=u=>{a=Math.cos(u),l=Math.sin(u)},h=(u,f)=>{let y=f[0];f[0]=y*a+f[2]*l,f[2]=f[2]*a-y*l},p=(u,f)=>{let y=f[0];f[0]=y*a-f[1]*l,f[1]=y*l+f[1]*a},d=(u,f,y)=>c(Math.sin(u/f*ts)*y*(Math.PI/180));switch(i.kind){case"sway":return{at:u=>d(u,i.seconds,i.degrees),place:h};case"rock":return{at:u=>d(u,i.seconds,i.degrees),place:p};case"hands":{let u=r.map(E=>i.pivots?.[E]??i.pivot),f=u.map(([E])=>(E-.5)*xt),y=u.map(([,E])=>(E-.5)*xt),m=r.map(E=>i.turns[E]??0),g=new Float64Array(r.length).fill(1),x=new Float64Array(r.length);return{at:E=>{for(let S=0;S<m.length;S++)m[S]&&(g[S]=Math.cos(E/m[S]*ts),x[S]=-Math.sin(E/m[S]*ts))},place:(E,S)=>{let A=n[E],v=S[0]-f[A],w=S[1]-y[A];S[0]=f[A]+v*g[A]-w*x[A],S[1]=y[A]+v*x[A]+w*g[A]}}}case"flap":{let u=r.indexOf(i.part),f=(i.hinge-.5)*xt;return{at:y=>c(Jd(y,i.seconds)*i.degrees*(Math.PI/180)),place:(y,m)=>{if(n[y]!==u)return;let g=m[1]-f;m[1]=f+g*a+m[2]*l,m[2]=m[2]*a-g*l}}}case"pulse":{let u=1,f=o(i.part),[y,m]=(i.centre??[.5,.5]).map(g=>(g-.5)*xt);return{at:g=>{u=1+Math.sin(g/i.seconds*ts)*i.amount},place:(g,x)=>{f(g)&&(x[0]=y+(x[0]-y)*u,x[1]=m+(x[1]-m)*u,x[2]*=u)}}}case"grow":{let u=(i.base-.5)*xt,f=r.map(g=>i.parts.indexOf(g)),y=new Float64Array(r.length).fill(1),m=.5/i.parts.length;return{at:g=>{let x=g/i.seconds%1,E=1-nn((x-5/6)*6);for(let S=0;S<f.length;S++)f[S]<0||(y[S]=$5+(1-$5)*nn((x-f[S]*m)/(m*1.5))*E)},place:(g,x)=>{x[1]=u+(x[1]-u)*y[n[g]]}}}case"draw":{let u=Array.from(t,(x,E)=>E).sort((x,E)=>t[x]-t[E]),f=new Float32Array(An+1),y=new Float32Array(An+1);for(let x=0,E=0;x<=An;x++){for(;E<s-2&&t[u[E+1]]<x/An;)E+=1;let S=u[E],A=u[E+1],v=Math.min(1,Math.max(0,(x/An-t[S])/(t[A]-t[S])));f[x]=e[S*2]+(e[A*2]-e[S*2])*v,y[x]=e[S*2+1]+(e[A*2+1]-e[S*2+1])*v}for(let x of[f,y])for(let E=0;E<hC;E++)for(let S=1,A=x[0];S<An;S++){let v=x[S];x[S]=(A+2*v+x[S+1])/4,A=v}let m=(x,E)=>{let S=Math.min(1,Math.max(0,E))*An,A=Math.min(An-1,Math.floor(S));return x[A]+(x[A+1]-x[A])*(S-A)},g=0;return{at:x=>{let E=x/i.seconds%1;g=(1+jd)*nn(E/.36)*(1-nn((E-.78)/.22))},place:(x,E)=>{let S=jd-Math.abs(t[x]-g),A=Math.min(t[x],g)-(S>0?S*S/(4*jd):0);A>=t[x]||(E[0]+=(m(f,A)-m(f,t[x]))*xt,E[1]+=(m(y,A)-m(y,t[x]))*xt)}}}case"flash":{let u=1;return{at:f=>{u=1-Jd(f,i.seconds)*(1-i.low)},place:()=>{},light:()=>u}}case"bob":case"shift":{let u=o(i.part),[f,y]=[(i.x??0)*xt,(i.y??0)*xt],m=i.kind==="bob"?x=>Math.sin(x/i.seconds*ts):x=>Jd(x,i.seconds),g=0;return{at:x=>{g=m(x)},place:(x,E)=>{u(x)&&(E[0]+=f*g,E[1]+=y*g)}}}case"flip":return{at:u=>{let f=Math.floor(u/i.seconds),y=u-f*i.seconds-(i.seconds-Z5);c(-Math.PI*(f+nn(y/Z5)))},place:p};case"signal":{let u=r.map(m=>i.parts.indexOf(m)),f=new Float64Array(r.length).fill(1),y=i.parts.length+1;return{at:m=>{let g=m/i.seconds%1*y;for(let x=0;x<u.length;x++){if(u[x]<0)continue;let E=Math.abs((g-u[x]-.5+y*1.5)%y-y/2);f[x]=i.low+(1-i.low)*(1-nn((E-.3)/.6))}},place:()=>{},glow:m=>f[n[m]]}}case"fall":{let u=r.map(m=>i.parts.indexOf(m)),f=new Float64Array(r.length),y=new Float64Array(r.length).fill(1);return{at:m=>{for(let g=0;g<u.length;g++){if(u[g]<0)continue;let x=Math.max(0,m/i.seconds-u[g]/i.parts.length)%1,E=Math.min(1,x/(1-Kd)),S=nn((x-(1-Kd))/Kd);f[g]=i.distance*xt*E*E*(1-S),y[g]=E<1?1-nn((E-.6)/.4):nn((S-.6)/.4)}},place:(m,g)=>{g[1]-=f[n[m]]},glow:m=>y[n[m]]}}case"acts":{let u=r.map(M=>i.acts[M]??{}),f=u.map(({pivot:M})=>((M?.[0]??.5)-.5)*xt),y=u.map(({pivot:M})=>((M?.[1]??.5)-.5)*xt),m=(M,z,k=1)=>{let U=u.map(N=>N[M]&&us(N[M])),V=new Float64Array(r.length).fill(z);return{now:V,at:N=>{for(let X=0;X<V.length;X++)U[X]&&(V[X]=U[X](N)*k)}}},g=m("x",0,xt),x=m("y",0,xt),E=m("turn",0,Math.PI/180),S=m("wide",1),A=m("high",1),v=m("glow",1),w=[g,x,E,S,A,v];return{at:M=>{let z=i.once?M:M%i.seconds;for(let k of w)k.at(z)},place:(M,z)=>{let k=n[M],U=(z[0]-f[k])*S.now[k],V=(z[1]-y[k])*A.now[k],C=Math.cos(E.now[k]),N=Math.sin(E.now[k]);z[0]=f[k]+U*C-V*N+g.now[k],z[1]=y[k]+U*N+V*C+x.now[k],z[2]*=S.now[k]},glow:M=>v.now[n[M]]}}}}function mo(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var uC=i=>[...i].reduce((e,t)=>Math.imul(e^t.charCodeAt(0),16777619),2166136261);function pC(i){if("line"in i)return i.line;if("fill"in i)return i.fill;let[e,t,n,r,s]=i.arc,o=Math.max(2,Math.ceil(Math.abs(s-r)/3));return Array.from({length:o+1},(a,l)=>{let c=(r+(s-r)*l/o)*Math.PI/180;return[e+n*Math.cos(c),t+(i.ry??n)*Math.sin(c)]})}var K5=i=>i.slice(1).map(([e,t],n)=>Math.hypot(e-i[n][0],t-i[n][1])),fo=i=>i.reduce((e,t)=>e+t,0);function fC(i){return Math.abs(fo(i.map(([e,t],n)=>{let[r,s]=i[(n+1)%i.length];return(e*s-r*t)/2})))}function mC(i,e,t){let n=!1;for(let r=0,s=i.length-1;r<i.length;s=r++){let[o,a]=i[r],[l,c]=i[s];a>t!=c>t&&e<(l-o)*(t-a)/(c-a)+o&&(n=!n)}return n}function gC(i,e){let t=fo(i),n=i.map(o=>o/t*e),r=n.map(Math.floor),s=n.map((o,a)=>a).sort((o,a)=>n[a]-r[a]-(n[o]-r[o]));for(let o=0,a=e-fo(r);o<a;o++)r[s[o]]+=1;return r}function j5(i,e,t,n){let r=e,s=1/0;for(let o=t;o<n;o++){if(o===e)continue;let a=(i[e*3]-i[o*3])**2+(i[e*3+1]-i[o*3+1])**2;a<s&&([r,s]=[o,a])}return r}var Q5=i=>Math.min(1,Math.max(0,i));function ev(i,e){let t=mo(uC(i.id)),n=i.depth??.1,r=i.outline.map(pC),s=i.outline.map((f,y)=>"fill"in f?0:fo(K5(r[y]))),o=gC(i.outline.map((f,y)=>("fill"in f?fC(f.fill)*14:s[y])*(f.weight??1)),e),a=[...new Set(i.outline.map(f=>f.part??""))],l={positions:new Float32Array(e*3),centres:new Float32Array(e*2),along:new Float32Array(e),part:new Uint8Array(e),parts:a,links:new Uint16Array},c=[],h=fo(s)||1,p=0,d=0,u=(f,y,m,g,x,E)=>{l.positions.set([Q5(y),Q5(m),(t()-.5)*n],d*3),l.centres.set([g,x],d*2),l.along[d]=E,l.part[d]=a.indexOf(f.part??""),d+=1};return i.outline.forEach((f,y)=>{let m=r[y],g=o[y],x=d;if("fill"in f){let A=m.map(([U])=>U),v=m.map(([,U])=>U),[w,M]=[Math.min(...A),Math.min(...v)],[z,k]=[Math.max(...A)-w,Math.max(...v)-M];for(let U=0,V=1;U<g;V++){let C=w+V*.7548776662466927%1*z,N=M+V*.5698402909980532%1*k;mC(m,C,N)&&(u(f,C,N,C,N,0),U+=1)}for(let U=x;U<d;U++){let V=j5(l.positions,U,x,d);(V>U||V<U&&j5(l.positions,V,x,d)!==U)&&c.push(U,V)}return}let E=K5(m),S=f.width??.035;for(let A=0,v=0,w=0;A<g;A++){let M=(A+.5)/g*s[y];for(;v<E.length-1&&w+E[v]<M;)w+=E[v++];let[z,k]=m[v],[U,V]=m[v+1],C=(M-w)/E[v],N=z+(U-z)*C,X=k+(V-k)*C,L=(A*.6180339887498949%1-.5)*S;u(f,N-(V-k)/E[v]*L,X+(U-z)/E[v]*L,N,X,(p+M)/h),A&&c.push(d-2,d-1)}p+=s[y]}),l.links=Uint16Array.from(c),l}var Qd=.32,tv=.35,wC=.32,iv=.12,yC=1,Il=.05,nv=.8,_C=.003,kl=i=>i<=0?0:i>=1?1:i*i*i*(i*(i*6-15)+10);function rv(i,e,t){let n=Array.from({length:i},(o,a)=>a).sort((o,a)=>e(o)-e(a)),r=Math.ceil(Math.sqrt(i)),s=[];for(let o=0;o<i;o+=r)s.push(...n.slice(o,o+r).sort((a,l)=>t(a)-t(l)));return s}function sv(i){let e=i,t=0;return{value:i,speed:0,begin(){e=this.value,t=this.speed},toward(n,r,s,o){let a=e+t*s;this.set(a+(n-a)*r,o)},set(n,r){this.speed=(n-this.value)/r,this.value=n}}}function ov(i,e){let t=i.length/3,n=Float32Array.from(i),r=Float32Array.from(i),s=new Float32Array(t*3),o=new Float32Array(t*3),a=new Float32Array(t),l=Float32Array.from({length:t},mo(7)),c=new Float64Array(3),h=new Float64Array(3),p=rv(t,Y=>i[Y*3],Y=>i[Y*3+1]),d=new Map(e.map(Y=>[Y.id,Y])),u=new Map;function f(Y){let ne=u.get(Y);if(ne)return ne;let se=d.get(Y),ve=ev(se,t),he=rv(t,Le=>ve.positions[Le*3],Le=>ve.positions[Le*3+1]),Ee=new Uint32Array(t),Ve=new Uint16Array(t);he.forEach((Le,Ue)=>{Ee[p[Ue]]=Le,Ve[Le]=p[Ue]});let Pe=ve.links.map(Le=>Ve[Le]),ze={shape:se,places:ve.positions,mover:J5(se.motion,ve),place:Ee,pairs:Pe};return u.set(Y,ze),ze}let y=0,m=Cl(()=>y,Y=>d.get(Y)?.scene,Y=>d.get(Y)?.urgent??!1),g=0,x=!0,E=sv(0),S=sv(Qd),A=null,v=null,w=0,M=0,z=Il,k=0,U=0,V=null,C=1,N=null,X=1,L=new Float32Array(t).fill(1),R=!1;function H(){g=m.turn,r.set(n),s.set(o),v=V,k=w,U=M,v&&(G(v,w,r,-1,n),G(v,w,s,-1/z,o),G(v,w-M*z,s,1/z,s)),V=m.shape===null?null:f(m.shape),w=M=0,x=!1;for(let Y=0;Y<t;Y++){let ne=.5+.3*(r[Y*3]+.5*r[Y*3+1]);a[Y]=Math.min(1,Math.max(0,ne*.8+l[Y]*.2))*tv}S.begin(),E.begin(),m.shape===null?A=null:A??=Math.round(E.value/(2*Math.PI))*2*Math.PI}function G(Y,ne,se,ve,he){Y.mover.at(ne);for(let Ee=0;Ee<t;Ee++){Y.mover.place(Y.place[Ee],c);for(let Ve=0;Ve<3;Ve++)se[Ee*3+Ve]=he[Ee*3+Ve]+ve*c[Ve]}}let Z=()=>(y-m.since)/m.seconds,re=()=>iv*(1-Math.exp((m.since-y)/iv));function ce(Y){v||h.fill(0);let ne=Z(),se=re(),ve=V,he=Math.min(1,ne),Ee=he*he*he-he*he*he*he/2,Ve=m.seconds*(Ee+Math.max(0,ne-1));M=(Ve-w)/Y,w=Ve,z=Y,ve?.mover.at(Ve);let Pe=ne<1?v:null;Pe?.mover.at(k+U*m.seconds*(he-Ee));for(let ze=0;ze<t;ze++){let Le=ze*3;ve?ve.mover.place(ve.place[ze],c):(c[0]=i[Le],c[1]=i[Le+1],c[2]=i[Le+2]);let Ue=(ne-a[ze])/(1-tv),ot=c[0],it=c[1],vt=c[2];if(Ue<1){let et=kl(Ue);Pe?.mover.place(Pe.place[ze],h);let It=h[0]+r[Le]+s[Le]*se,mt=h[1]+r[Le+1]+s[Le+1]*se,Tt=h[2]+r[Le+2]+s[Le+2]*se;if(ot=It+(ot-It)*et,it=mt+(it-mt)*et,vt=Tt+(vt-Tt)*et,Ue>0){let Re=wC*16*Ue*Ue*(1-Ue)*(1-Ue),nt=ot-it*Re;it+=ot*Re,ot=nt}}o[Le]=(ot-n[Le])/Y,o[Le+1]=(it-n[Le+1])/Y,o[Le+2]=(vt-n[Le+2])/Y,n[Le]=ot,n[Le+1]=it,n[Le+2]=vt}S.toward(ve?0:Qd,kl(ne),se,Y)}function Ie(Y){let ne=1-Math.exp(-10*Y);R=!1;for(let se=0;se<t;se++){let ve=V?V.mover.glow(V.place[se]):1;L[se]+=(ve-L[se])*ne,L[se]<.998?R=!0:ve===1&&(L[se]=1)}}return{positions:n,step(Y,ne){Y>yC&&m.end();let se=Math.min(Y,Il);if(!(se>0))return;m.tick(),m.turn!==g&&H();let ve=m.phase==="sphere";y+=se,x||(ce(se),ve&&(x=!0,o.fill(0))),A===null?E.set(E.value+(ne+(E.speed-ne)*Math.exp(-5*se))*se,se):E.toward(A,kl(Z()),re(),se),C<_C&&(N=V);let he=N===V&&Z()>.6,Ee=x||he?N===null?1:nv:0;C+=(Ee-C)*(1-Math.exp((Ee?-4:-10)*se));let Ve=v?v.mover.light():1,Pe=Ve+((V?V.mover.light():1)-Ve)*kl(Z());X+=(Pe-X)*(1-Math.exp(-6*se)),(V||R)&&Ie(se)},place(Y){if(!(Y!==null&&!d.has(Y))){if(V=N=Y===null?null:f(Y),V)for(let ne=0;ne<t;ne++){let se=V.place[ne]*3;n[ne*3]=(V.places[se]-.5)*xt,n[ne*3+1]=(V.places[se+1]-.5)*xt,n[ne*3+2]=V.places[se+2]*xt}else n.set(i);E.value=0,S.value=V?0:Qd,C=V?nv:1}},cue(Y,ne){d.has(Y)&&m.cue(Y,ne)},setSpeaking:m.setSpeaking,dropWaiting:m.dropWaiting,end:m.end,get resting(){return x&&m.phase==="sphere"},get phase(){return m.phase},get shape(){return m.shape},get tint(){return V?.shape.tint??null},get yaw(){return E.value},get tilt(){return S.value},get links(){return C},get pairs(){return N?.pairs??null},glows:L,get light(){return X}}}var tu=1400,is=500,bC=.225,dv=.62,av=.37,xC=.44,sr=2.6,eu=-2,vC=.7,SC=.05,Dl=.15,MC=.25,AC=.15,TC=.09,EC=2.5,PC=.9,RC=.45,Ll=i=>i<=0?0:i>=1?1:i*i*(3-2*i),go=[{across:1,up:0,speed:.21,swell:.083,start:1.1,run:.05,depth:.5},{across:0,up:1,speed:.21,swell:.067,start:.3,run:-.06,depth:-.6},{across:1,up:1,speed:.17,swell:.109,start:2.6,run:.08,depth:.7},{across:1,up:-1,speed:.13,swell:.127,start:4.2,run:-.09,depth:-.4},{across:2,up:1,speed:.08,swell:.151,start:5.3,run:.11,depth:.9}],lv=.2;function CC(i,e){let t=go.length,n=new Float64Array(t),r=new Float64Array(t),s=new Float64Array(t),o=new Float64Array(t),a=new Float64Array(t),l=0,c=0;function h(p,d){for(let u=0;u<t;u++)n[u]=2*Math.PI*go[u].across/p,r[u]=2*Math.PI*go[u].up/d}return h(i,e),{fit:h,at(p){for(let u=0;u<t;u++){let f=go[u],y=Dl*f.speed*Math.sin(f.swell*p+f.start)/Math.hypot(n[u],r[u]);o[u]=-r[u]*y,a[u]=n[u]*y,s[u]=f.start*2+f.run*p}let d=.5+.9*Math.sin(.018*p)+.012*p;l=Dl*lv*Math.cos(d),c=Dl*lv*Math.sin(d)},flow(p,d,u,f){let y=l,m=c;for(let g=0;g<t;g++){let x=Math.cos(n[g]*p+r[g]*d+s[g]+go[g].depth*u);y+=o[g]*x,m+=a[g]*x}f[0]=y,f[1]=m}}}function kC(i,e){let t=e/i,n=Math.min(1,Math.max(0,(1.5-t)/(1.5-1.1)));return Math.round(is+(tu-is)*(Number.isFinite(n)?n:0))}var cv=40;function uv(i=90,e=45){let t=[],n=0,r=0,s=!1;return o=>{if(s||!(o>0)||o>250||++n<=i||t.push(o)<e)return null;let a=t.sort((l,c)=>l-c)[e>>1];return t=[],n=0,r?(s=!0,kC(r,a)):(r=a,tu)}}var hv={speaking:!1,forming:!1};function pv(i,e,t=tu){let n=mo(23),r=new Float32Array(t*3),s=new Float32Array(t),o=new Float32Array(t),a=new Float32Array(t),l=i,c=e;for(let S=0;S<t;S++)r[S*3]=l.left+n()*(l.right-l.left),r[S*3+1]=l.bottom+n()*(l.top-l.bottom),r[S*3+2]=n()<SC?.2+n()*(vC-.2):eu+n()*(0-eu),o[S]=av+n()*(xC-av),a[S]=.75+.25*n();let h=new Float64Array(t*2);for(let S=0;S<t;S++)h[S*2]=r[S*3],h[S*2+1]=r[S*3+1];let p=CC(l.right-l.left,l.top-l.bottom),d=new Float64Array(2),u=0,f=0,y=0,m=0,g=Math.min(is,t),x=g;function E(S,A){let v=Math.min(Math.max(S,0)||0,Il);u+=v,f+=((A.speaking?MC:0)+AC*(A.loud??0)-f)*(1-Math.exp(-1.5*v));let w=1-Math.exp(-(A.forming?EC:PC)*v);y+=((A.forming?1:0)-y)*w,m+=(y-m)*w;let M=Math.min(t,Math.ceil(g));g+=(x-g)*(1-Math.exp(-2*v));let z=Math.max(M,Math.min(t,Math.ceil(g)));p.at(u);let k=l.right-l.left,U=l.top-l.bottom,V=k>2*c&&U>2*c;for(let C=0;C<z;C++){let N=C*3,X=h[C*2],L=h[C*2+1],R=r[N+2];p.flow(X,L,R,d);let H=Math.max(0,R/eu),G=(1-(1-RC)*H)*(1+f)*v;X+=d[0]*G,L+=d[1]*G,V&&(X<l.left?X+=k:X>l.right&&(X-=k),L<l.bottom?L+=U:L>l.top&&(L-=U)),h[C*2]=X,h[C*2+1]=L;let Z=Math.sqrt(X*X+L*L),re=Ll((Z-.7)/.5)*(1-Ll((Z-1.3)/1.2)),ce=Z>0?1-TC*m*re/Z:1;r[N]=X*ce,r[N+1]=L*ce;let Ie=Math.min(X-l.left,l.right-X,L-l.bottom,l.top-L),Y=Math.min(1,Math.sqrt(d[0]*d[0]+d[1]*d[1])/(Dl*.7)),ne=bC*a[C]*(1-.25*H)*(.6+.4*Y);ne*=V?Ll(Ie/c):0,R>0&&(ne*=Ll((Z-1.25)/.3)),ne*=Math.min(1,Math.max(0,(g-C)/cv)),s[C]=ne}}return E(0,hv),{positions:r,lights:s,sizes:o,step:E,resize(S,A){let v=(S.right-S.left)/(l.right-l.left),w=(S.top-S.bottom)/(l.top-l.bottom);for(let M=0;M<t;M++)h[M*2]=S.left+(h[M*2]-l.left)*v,h[M*2+1]=S.bottom+(h[M*2+1]-l.bottom)*w;p.fit(S.right-S.left,S.top-S.bottom),l=S,c=A,E(0,hv)},setCount(S){x=S<t?S:t+cv},get drawn(){return Math.min(t,Math.ceil(g))}}}function iu(i,e){let t=Math.min(i,e)*.32,n=i/2/t,r=e/2/t;return{radius:t,box:{left:-n,right:n,bottom:-r,top:r},edge:28/t,dot:Math.min(1,Math.max(.6,t/200)),sparse:i<700}}var IC=[255,170,60],LC=[255,70,60],DC=150,NC=.6,UC=.4;function Nl(i,e){switch(i){case"connecting":return IC;case"error":return LC;case"ready":return[95,235,120];case"hearing":return e.map(t=>t+(255-t)*UC);case"idle":return e.map(t=>t+(DC-t)*NC);default:return e}}var fv={idle:{spin:.072,pulse:.01,rate:1.4},connecting:{spin:.072,pulse:.05,rate:2.4,dim:.55},ready:{spin:.072,pulse:0,rate:1.4},hearing:{spin:.12,pulse:.06,rate:9},thinking:{spin:.36,pulse:0,rate:1.4},speaking:{spin:.11,pulse:.01,rate:1.4},working:{spin:.36,pulse:.02,rate:1.4},error:{spin:.048,pulse:.09,rate:1.4}},Ul=i=>1-Math.exp(-3*i);function mv(i,e,t){let n=Ul(t);return[i[0]+(e[0]-i[0])*n,i[1]+(e[1]-i[1])*n,i[2]+(e[2]-i[2])*n]}function OC(i,e=Math.random){let t=new Float32Array(i*3),n=new Float32Array(i),r=new Float32Array(i);for(let s=0;s<i;s++){let o=e()*2-1,a=e()*Math.PI*2,l=Math.pow(e(),s<i/2?1.15:.5),c=Math.sqrt(1-o*o);t.set([l*c*Math.cos(a),l*o,l*c*Math.sin(a)],s*3),n[s]=.45+e()*1.1,r[s]=e()*Math.PI*2}return{positions:t,sizes:n,phases:r}}function FC(i,e=3,t=.03){let n=i.length/3,r=new Set;for(let o=0;o<n;o++){let a=[];for(let l=0;l<n;l++){if(l===o)continue;let c=i[o*3]-i[l*3],h=i[o*3+1]-i[l*3+1],p=i[o*3+2]-i[l*3+2],d=c*c+h*h+p*p;d<t&&a.push([d,l])}a.sort((l,c)=>l[0]-c[0]);for(let[,l]of a.slice(0,e))r.add(Math.min(o,l)*n+Math.max(o,l))}let s=[...r].sort((o,a)=>o-a);return Uint16Array.from(s.flatMap(o=>[Math.floor(o/n),o%n]))}var BC=`${$d}
  attribute float size;
  attribute float phase;
  attribute float glow;
  uniform float time;
  uniform float dpr;
  varying float vGlow;
  varying float vDepth;
  varying float vTwinkle;
  void main() {
    vec4 view = modelViewMatrix * vec4(rippled(position), 1.0);
    vDepth = ${sr} / -view.z;
    vGlow = glow;
    vTwinkle = 0.65 + 0.35 * sin(time * 2.0 + phase);
    gl_PointSize = size * vDepth * 6.0 * dpr;
    gl_Position = projectionMatrix * view;
  }`,zC=`
  uniform vec3 colour;
  uniform float light;
  varying float vGlow;
  varying float vDepth;
  varying float vTwinkle;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    if (d > 1.0) discard;
    float halo = 0.10 * (1.0 - smoothstep(0.7, 1.0, d));
    float dot = 0.85 * min(1.0, vDepth) * (1.0 - smoothstep(0.34, 0.46, d));
    float centre = 0.45 * (1.0 - smoothstep(0.12, 0.24, d));
    vec3 tint = mix(colour, vec3(1.0), centre / (centre + dot + 0.0001));
    gl_FragColor = vec4(tint, (halo + dot + centre) * vTwinkle * light * vGlow);
  }`,GC=`${$d}
  attribute float glow;
  varying float vGlow;
  varying float vDepth;
  void main() {
    vGlow = glow;
    vec4 view = modelViewMatrix * vec4(rippled(position), 1.0);
    vDepth = ${sr} / -view.z;
    gl_Position = projectionMatrix * view;
  }`,VC=`
  uniform vec3 colour;
  uniform float links;
  varying float vGlow;
  varying float vDepth;
  void main() {
    gl_FragColor = vec4(colour, vGlow * links * clamp(0.16 + (vDepth - 0.7) * 0.45, 0.0, 1.0));
  }`,XC=`
  attribute float size;
  attribute float light;
  uniform float dpr;
  varying float vLight;
  void main() {
    vec4 view = modelViewMatrix * vec4(position.xy * (1.0 - position.z / ${sr}), position.z, 1.0);
    vLight = light;
    gl_PointSize = size * ${sr} / -view.z * 6.0 * dpr;
    gl_Position = projectionMatrix * view;
  }`,HC=`
  uniform vec3 colour;
  uniform float light;
  varying float vLight;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    gl_FragColor = vec4(colour, vLight * light * (1.0 - smoothstep(0.6, 1.0, d)));
  }`;function YC([i,e,t],n){n.set((i*.55+101.25)/255,(e*.55+101.25)/255,(t*.55+101.25)/255)}function gv(i){try{return i()||0}catch{return 0}}var wv=1100,yv=400,WC=()=>({setLook(){},setMeters(){},showShape(){},setAccent(){},resize(){},dispose(){}});function _v(i,{accent:e,reducedMotion:t,shapes:n}){let r;try{r=new El({canvas:i,alpha:!0,antialias:!0})}catch{return WC()}let s=new Gs,o=new Ht(50,1,.1,20);o.position.z=sr;let a={colour:{value:new K},time:{value:0},ripple:{value:new K},links:{value:1},light:{value:1},dpr:{value:1}},l=(Re,nt,B=a)=>new si({uniforms:B,vertexShader:Re,fragmentShader:nt,transparent:!0,blending:Qs,depthTest:!1,depthWrite:!1}),c=OC(wv),h=ov(c.positions,Vn),p=new At(h.positions,3).setUsage(ir),d=new At(h.glows,1).setUsage(ir),u=new Zt().setAttribute("position",p).setAttribute("glow",d).setAttribute("size",new At(c.sizes,1)).setAttribute("phase",new At(c.phases,1)),f=new Zt().setAttribute("position",p).setAttribute("glow",d),y=new At(FC(c.positions),1);f.setIndex(y);let m=null,g=new At(new Uint16Array(wv*2),1).setUsage(ir);function x(Re){m=Re,Re&&(g.array.set(Re),g.needsUpdate=!0),f.setIndex(Re?g:y),f.setDrawRange(0,(Re??y.array).length)}let E=new Ys(f,l(GC,VC)),S=new Yr(u,l(BC,zC)),A=new Ji;A.add(E,S);let v=iu(yv,yv),w=pv(v.box,v.edge),M=new At(w.positions,3).setUsage(ir),z=new At(w.lights,1).setUsage(ir),k=new Zt().setAttribute("position",M).setAttribute("light",z).setAttribute("size",new At(w.sizes,1)),U={colour:{value:new K},light:{value:1},dpr:a.dpr},V=new Yr(k,l(XC,HC,U));s.add(A,V);let C=[E,S,V];for(let Re of C)Re.frustumCulled=!1;function N(){M.needsUpdate=!0,z.needsUpdate=!0,k.setDrawRange(0,w.drawn)}let X=uv(),L=is,R=!0,H=W5(),G={speaking:!1,forming:!1,loud:0},Z={voice:0,mic:0,thinking:!1,free:!0},re=null,ce="idle",Ie=Nl(ce,e),Y=Ie,{spin:ne,pulse:se}=fv[ce],ve=0,he=0,Ee=0,Ve=0,Pe=!1,ze=!1,Le,Ue=()=>{let Re=h.tint;return Re?[...Re]:Nl(ce,e)};function ot(){let Re=ve*(1-Math.sin(he))/2;A.scale.setScalar(1+Math.sin(he)*se+H5*H.beat),A.rotation.set(h.tilt,h.yaw,0),h.pairs!==m&&x(h.pairs);let nt=h.light*(1-Re)*(1+Y5*H.beat);a.colour.value.set(Y[0]/255,Y[1]/255,Y[2]/255),a.ripple.value.set(H.voice,H.mic,H.phase),a.links.value=h.links*nt,a.light.value=nt,YC(Ie,U.colour.value),U.light.value=1-dv*Re,r.render(s,o)}function it(Re){Ve=requestAnimationFrame(it);let nt=Math.max(Re-Ee,0)/1e3,B=Math.min(nt,.1);Ee=Re;let Et=fv[ce];ne+=(Et.spin-ne)*Ul(B),se+=(Et.pulse-se)*Ul(B),ve+=((Et.dim??0)-ve)*Ul(B),he+=Et.rate*B,a.time.value+=B;let lt=!h.resting;h.step(nt,ne),lt&&(p.needsUpdate=!0),d.needsUpdate=!0,Z.voice=ce==="speaking"?gv(()=>re?.voice()):0,Z.mic=ce==="hearing"?gv(()=>re?.mic()):0,Z.thinking=ce==="thinking",Z.free=h.resting,H.step(B,Z),G.speaking=ce==="speaking",G.loud=H.loud,G.forming=h.phase==="entering"||h.phase==="morphing",w.step(nt,G),N();let at=R?null:X(nt*1e3);at!==null&&w.setCount(L=at),Ie=mv(Ie,Nl(ce,e),B),Y=mv(Y,Ue(),B),ot()}let vt=()=>!ze&&Pe&&!document.hidden;function et(){!t||!vt()||(Ie=Nl(ce,e),Y=Ue(),se=0,ot())}function It(){if(t)return et();let Re=vt();Re!==(Ve!==0)&&(Re?(Ee=performance.now(),Ve=requestAnimationFrame(it)):(h.end(),cancelAnimationFrame(Ve),Ve=0))}function mt(Re){clearTimeout(Le),h.place(Re),p.needsUpdate=!0,Re!==null&&(Le=setTimeout(()=>mt(null),Zd*1e3)),et()}let Tt={setLook(Re){ze||(ce=Re,h.setSpeaking(ce==="speaking"),ce==="hearing"&&h.dropWaiting(),et())},setMeters(Re){ze||(re=Re)},showShape(Re){ze||!n||Re!==null&&!Vn.some(nt=>nt.id===Re)||(t?mt(Re):Re===null?h.end():Ve&&h.cue(Re,!0))},setAccent(Re){ze||(e=Re,et())},resize(Re,nt){if(!ze){if(Pe=Re>0&&nt>0,Pe){let B=Math.min(window.devicePixelRatio||1,2);r.setPixelRatio(B),r.setSize(Re,nt,!1);let{radius:Et,box:lt,edge:at,...ue}=iu(Re,nt);a.dpr.value=B*ue.dot,o.aspect=Re/nt,o.fov=Id.radToDeg(2*Math.atan(nt/(2*Et*sr))),o.updateProjectionMatrix(),w.resize(lt,at),R!==ue.sparse&&(R=ue.sparse,w.setCount(R?is:L)),N(),Ve&&ot()}It()}},dispose(){if(!ze){ze=!0,cancelAnimationFrame(Ve),Ve=0,clearTimeout(Le),document.removeEventListener("visibilitychange",It),re=null;for(let Re of C)Re.geometry.dispose(),Re.material.dispose();r.dispose(),r.forceContextLoss()}}};return document.addEventListener("visibilitychange",It),Tt.resize(i.clientWidth,i.clientHeight),Tt}var qC=100,$C={entering:"enter",morphing:"morph",exiting:"exit"},nu=new Map(Vn.map(i=>[i.id,i]));function bv(i,e){let t,n=Fb({makeContext:()=>t=new AudioContext,hidden:()=>document.hidden,still:e,storage:{getItem:()=>i,setItem(){}}}),r=Cl(()=>performance.now()/1e3,l=>nu.get(l)?.scene,l=>nu.get(l)?.urgent??!1),s=0,o;function a(){r.tick(),r.turn!==s&&(s=r.turn,n.shape($C[r.phase],nu.get(r.shape??"")?.family??null)),clearTimeout(o),r.phase!=="sphere"&&(o=setTimeout(a,qC))}return{allow:n.allow,call:n.call,shape(l){l===null?r.end():r.cue(l,!0),a()},phase(l){n.setVoice(l==="speaking"),r.setSpeaking(l==="speaking"),l==="hearing"&&r.dropWaiting()},dispose(){clearTimeout(o),n.hush(),t?.close().catch(()=>{})}}}var ZC=6e3,JC=3e4,KC=new Set(["user","silence","max_length","daily_limit","replaced"]),jC="var(--primary-color, rgb(3, 169, 244))",QC=[3,169,244],ek=`
  :host { display: block; height: 100%; }
  [hidden] { display: none !important; }
  ha-card { display: flex; flex-direction: column; height: 100%; box-sizing: border-box; overflow: hidden; text-align: center; }
  h2 {
    margin: 0; padding: 12px 16px 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    color: var(--ha-card-header-color, var(--primary-text-color)); font-size: 1.1em; font-weight: 500;
  }
  button {
    position: relative; flex: 1 1 var(--stage); min-height: 80px; width: 100%; margin: 0; padding: 0; border: 0;
    border-radius: var(--ha-card-border-radius, 12px); background: none; color: inherit; font: inherit; cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  button:disabled { cursor: default; }
  button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -4px; }
  canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  p { margin: 0; padding: 0 16px 14px; color: var(--primary-text-color); line-height: 1.35; }
  p.quiet { color: var(--secondary-text-color); }
  a { padding: 0 16px 14px; margin-top: -8px; color: var(--primary-color); }
`,tk=`<style>${ek}</style>
  <ha-card><h2 hidden></h2><button type="button"></button><p aria-live="polite"></p><a hidden></a></ha-card>
  <span class="probe" hidden></span>`,ik=(i,e)=>JSON.stringify(i)===JSON.stringify(e),Ol=class extends HTMLElement{static getStubConfig(){return{}}static getConfigForm=Yb;config={type:""};home;inEditor=!1;info=null;asking=!1;askLater;call=null;phase=null;message=null;meters=null;failed=!1;calmDown;orb=null;sounds=null;motion;observers=[];size={width:0,height:0};inView=!0;titleLine;button;line;link;probe;constructor(){super();let e=this.attachShadow({mode:"open"});e.innerHTML=tk,this.titleLine=e.querySelector("h2"),this.button=e.querySelector("button"),this.line=e.querySelector("p"),this.link=e.querySelector("a"),this.probe=e.querySelector(".probe"),this.button.addEventListener("click",()=>this.safely(()=>this.tap())),this.link.addEventListener("click",t=>this.safely(()=>this.follow(t)))}setConfig(e){Hb(e),this.safely(()=>{let t=this.config;this.config={...e},e.sounds!==t.sounds&&(this.dropSounds(),this.call&&this.readySounds()),this.isConnected&&(e.shapes!==t.shapes?this.showOrb():ik(e.accent,t.accent)||this.orb?.setAccent(this.accent())),this.render()})}set hass(e){this.safely(()=>{let t=this.home;this.home=e,t?.connection!==e.connection&&(t?.connection.removeEventListener("ready",this.onReady),this.isConnected&&e.connection.addEventListener("ready",this.onReady),this.ask()),t&&(t.themes!==e.themes||t.selectedTheme!==e.selectedTheme)&&requestAnimationFrame(()=>this.safely(()=>this.orb?.setAccent(this.accent())))})}get preview(){return this.inEditor}set preview(e){this.safely(()=>{e!==this.inEditor&&(this.inEditor=e,clearTimeout(this.askLater),e&&this.call?.stop(),this.ask(),this.render())})}getCardSize(){return Ts[this.config.size??"medium"].units}getGridOptions(){return{columns:6,rows:Ts[this.config.size??"medium"].rows,min_columns:3,min_rows:3}}connectedCallback(){this.safely(()=>{this.motion=window.matchMedia("(prefers-reduced-motion: reduce)"),this.motion.addEventListener("change",this.onMotion),this.home?.connection.addEventListener("ready",this.onReady),document.addEventListener("visibilitychange",this.onVisible),this.showOrb();let e=new ResizeObserver(n=>{this.size=n.at(-1).contentRect,this.fit()}),t=new IntersectionObserver(n=>{this.inView=n.at(-1).isIntersecting,this.fit()});this.observers=[e,t],e.observe(this.button),t.observe(this.button),this.ask(),this.render()})}disconnectedCallback(){this.safely(()=>{this.call?.stop(),clearTimeout(this.askLater),this.home?.connection.removeEventListener("ready",this.onReady),this.motion?.removeEventListener("change",this.onMotion),document.removeEventListener("visibilitychange",this.onVisible);for(let e of this.observers)e.disconnect();this.observers=[],this.inView=!0,clearTimeout(this.calmDown),this.failed=!1,this.dropSounds(),this.dropOrb()})}tap(){this.inEditor||!this.home||(this.call?this.call.stop():this.obstacle()||this.start(this.home))}start(e){let t=new AbortController,n={stop:()=>t.abort(),ready:!1};this.call=n,this.message=null,this.calm(),this.readySounds();let r=s=>{this.call===n&&this.safely(s)};Lb(e,{onState:s=>r(()=>this.showPhase(n,s)),onWords:()=>{},onShape:s=>r(()=>this.showShape(s)),onMeters:s=>r(()=>this.setMeters(s)),onEnded:s=>r(()=>this.over(n,s))},t.signal).then(s=>n.stop=s)}showPhase(e,t){this.phase=t,this.sounds?.phase(t),t==="ready"&&!e.ready&&(e.ready=!0,this.sounds?.call("ready")),this.render()}showShape(e){e!==null&&(this.config.shapes===!1||!this.inView)||(this.orb?.showShape(e),this.sounds?.shape(e))}over(e,t){this.call=null,this.phase=null,this.sounds?.phase(null),e.ready&&this.sounds?.call("ended"),t==="not_configured"?this.info={configured:!1,can_start:!1}:t==="not_allowed"?this.info={configured:!0,can_start:!1}:t!=="user"&&(this.message=Xb(t)),t!=="user"&&!(e.ready&&KC.has(t))&&(this.failed=!0,this.calmDown=setTimeout(()=>{this.calm(),this.render()},ZC)),this.askSoon(),this.render()}setMeters(e){this.meters=e,this.orb?.setMeters(e)}calm(){clearTimeout(this.calmDown),this.failed=!1}ask(){this.asking||this.inEditor||!this.home||this.info?.can_start||(clearTimeout(this.askLater),this.asking=!0,this.home.callWS({type:"constellation/info"}).then(e=>this.learn(e),e=>this.learn(Mh(e)==="not_configured"?{configured:!1,can_start:!1}:this.info)))}learn(e){this.safely(()=>{this.asking=!1,this.info=e,this.askSoon(),this.render()})}askSoon(){clearTimeout(this.askLater),!(this.info?.can_start||!this.isConnected||this.inEditor||document.hidden)&&(this.askLater=setTimeout(()=>this.inView&&!document.hidden?this.ask():this.askSoon(),JC))}obstacle(){if(this.inEditor)return null;if(this.info&&!this.info.configured)return dn.not_configured;if(this.info&&!this.info.can_start)return dn.not_allowed;let e=Cb();return e&&dn[e]}render(){let e=this.call?null:this.obstacle(),t=this.call||this.inEditor?null:e??this.message;this.style.setProperty("--stage",`${Ts[this.config.size??"medium"].height}px`),this.titleLine.textContent=this.config.title??"",this.titleLine.hidden=!this.config.title,this.button.disabled=this.inEditor||!!e,this.button.setAttribute("aria-label",this.call?Hn.end:Hn.start),this.say(this.call?Bb[this.phase??"connecting"]:t?.text??Hn.idle),this.line.classList.toggle("quiet",!this.call&&!t),this.showLink(t),this.orb?.setLook(this.look())}say(e){this.line.textContent!==e&&(this.line.textContent=e)}look(){return this.call?this.phase??"connecting":this.failed&&!this.inEditor?"error":"idle"}showLink(e){let t=e?.link&&Vb[e.link];this.link.hidden=!t||t.inside&&this.home?.user?.is_admin===!1,t&&(this.link.textContent=t.label,this.link.href=t.href,this.link.target=t.inside?"":"_blank",this.link.rel=t.inside?"":"noopener noreferrer")}follow(e){let t=this.link.getAttribute("href");!t.startsWith("/")||e.ctrlKey||e.metaKey||e.shiftKey||(e.preventDefault(),history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}})))}showOrb(){this.dropOrb();let e=document.createElement("canvas");e.setAttribute("aria-hidden","true"),this.button.replaceChildren(e),this.orb=_v(e,{accent:this.accent(),reducedMotion:this.motion?.matches??!1,shapes:this.config.shapes!==!1}),this.orb.setMeters(this.meters),this.observers.length&&this.fit()}dropOrb(){this.button.replaceChildren(),this.orb?.dispose(),this.orb=null}readySounds(){let{sounds:e="low"}=this.config;e!=="off"&&(this.sounds??=bv(e,()=>this.motion?.matches??!1)),this.sounds?.allow(),this.sounds?.phase(this.phase)}dropSounds(){this.sounds?.dispose(),this.sounds=null}fit(){let{width:e,height:t}=this.inView?this.size:{width:0,height:0};this.orb?.resize(e,t)}accent(){let{accent:e}=this.config;if(Array.isArray(e)&&e.length===3&&e.every(Number.isFinite))return[...e];let{style:t}=this.probe;t.color="",typeof e=="string"&&(t.color=e),t.color||(t.color=jC);let n=/^rgba?\(([^)]+)\)$/.exec(getComputedStyle(this.probe).color)?.[1]?.split(/[ ,/]+/).map(Number);return n&&n.length>=3?[n[0],n[1],n[2]]:QC}onMotion=()=>this.safely(()=>{this.showOrb(),this.render()});onReady=()=>this.safely(()=>this.ask());onVisible=()=>this.safely(()=>{document.hidden||(this.ask(),this.render())});safely(e){try{e()}catch(t){console.error("constellation-card:",t);let{call:n}=this;this.call=this.phase=null,n?.stop(),this.message=dn.broken;try{this.sounds?.phase(null),this.setMeters(null),this.orb?.showShape(null),this.render()}catch{}this.say(this.message.text)}}};var Fl="constellation-card";customElements.get(Fl)||customElements.define(Fl,Ol);window.customCards??=[];window.customCards.some(({type:i})=>i===Fl)||window.customCards.push({type:Fl,name:Hn.name,description:Hn.description,preview:!0,documentationURL:Gb});export{Vl as micWorkletUrl};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
