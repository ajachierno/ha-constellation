/* Constellation dashboard card. MIT License. */
function Hc(n){let e=new DataView(n);return Float32Array.from({length:n.byteLength>>1},(t,i)=>e.getInt16(i*2,!0)/32768)}function Wc(n){let e=!1,t=!1,i=!1,s=!1,r=!1,o=!1,a=!1,l,c,h=null;function m(){let f=null;e&&!t?f="connecting":e&&!i&&s?f="hearing":e&&!i&&o?f="speaking":e&&!i&&a?f="working":e&&!i&&r?f="thinking":e&&(f="ready"),f!==h&&(h=f,n(h))}function u(f){clearTimeout(l),r=f,f&&(l=setTimeout(()=>{r=!1,m()},1e4))}return{start(){e=!0,t=i=s=o=a=!1,u(!1),m()},live(){!e||t||(t=i=!0,c=setTimeout(()=>{i=!1,m()},1500),m())},setHearing(f){e&&u(s&&!f),s=f,m()},setSpeaking(f){f&&u(!1),o=f,m()},setWorking(f){e&&a&&!f&&!o&&u(!0),a=f,m()},end(){clearTimeout(c),u(!1),e=!1,m()},get phase(){return h}}}function Xc(n,e){return n<40||e<2?null:Math.min(24,Math.max(9,n/e))}function Im(n,e,t){let i=Xc(e,t);return i===null?n:n+(i-n)*.3}function Lm(n,e,t,i){let s=t+n/e;return i===null?s:Math.min(s,i)}var Nm=(n,e)=>Math.max(e,n-1.1);function qc(n){let e=15,t=null,i=[],s;function r(m){let{start:u,seconds:f,chars:g,done:x}=m.reply;if(u===null)return 1/0;let d=x&&g!==null?Xc(g,f):null;return Nm(Lm(m.at,d??e,u,x?u+f:null),u)}function o(m,u,f){m.learned||(m.learned=!0,e=Im(e,u,f))}function a(){t?.done&&t.chars!==null&&o(t,t.chars,t.seconds),c()}function l(m){let{start:u,seconds:f,text:g}=m;if(u===null)return;let x=Math.min(n.now()-u,f),d=g/f;x>0&&d>=9&&d<=24&&o(m,d*x,x)}function c(){clearTimeout(s);let m=n.now()+1e-6,u=i.filter(g=>r(g)<=m);i=i.filter(g=>!u.includes(g));for(let{what:g}of u.sort((x,d)=>r(x)-r(d)))n.show(g);let f=Math.min(...i.map(r));f<1/0&&(s=setTimeout(c,Math.max(20,(f-m)*1e3)))}function h(){let m=t;m&&(m.done=!0,a(),m.start===null&&(i=i.filter(u=>u.reply!==m))),t={start:null,seconds:0,text:0,chars:null,done:!1,learned:!1},c()}return{begin:h,get between(){return!t||t.chars!==null},sound(m,u){t&&(t.start=m-t.seconds,t.seconds+=u,c())},text(m){t&&(t.text+=m)},add(m,u){!t||i.length>=100||(i.push({what:m,at:u,reply:t}),c())},complete(m){t&&(t.chars=m,a())},finish(){t&&(t.done=!0,a())},clear(){t&&l(t),clearTimeout(s),i=[],t=null},get rate(){return e}}}var Dm=/[\p{L}\p{N}'’‘ʼ`]/u,Um=/[.;:!?—–\n]/;var Yc=new Set(["no","not","never","without","zero","0","nothing","none","neither","nor","nobody","cannot","hardly","barely","scarcely","rarely","seldom",...["is","are","was","were","ai","do","does","did","has","have","had","ca","could","wo","would"].map(Zc),...["sha","should","must","might","may","need","ought","dare"].map(Zc)]),Fm=["unable to","failed to find","free of","clear of"],Om=new Set(["but","however","although","though","except","because","just","only"]),Bm=new Set(["problem","worries","bad","doubt","rush","yet","really","quite","exactly"]),km=/^([1-9]\d*|one|two|three|four|five|six|seven|eight|nine|ten)$/,zm=/[.,:/-]/,Gm=new Set(["and","or","so","then","when","to","at","in","on","by","for","from","after","before","until","is","was"]);function Zc(n){return`${n}nt`}function $c(n){return n.toLowerCase().replace(/[’‘ʼ`]/g,"'").replace(/'s$/,"").replaceAll("'","")}var Ea=n=>n.split(/[^\p{L}\p{N}'’‘ʼ`]+/u).map($c).filter(Boolean);function Jc(n){let e=new Map;for(let{id:C,keywords:N,weak:z=[],except:I=[],evenAfterNo:R=!1,about:G}of n){for(let B of N)e.set(Ea(B).join(" "),{id:C,strong:!0,evenAfterNo:R,about:G});for(let B of z)e.set(Ea(B).join(" "),{id:C,strong:!1,evenAfterNo:R,about:G});for(let B of I)e.set(Ea(B).join(" "),null)}let t=new Set,i=1;for(let C of e.keys()){let N=C.split(" ");i=Math.max(i,N.length);for(let z=1;z<N.length;z++)t.add(N.slice(0,z).join(" "))}let s="",r=[],o=!1,a=[],l=" ",c=!1,h="",m=!1,u=!1,f=0,g=0,x=0,d=[],p=new Map,S=[],T=[],b=C=>r.slice(r.length-(f-C)).map(({text:N})=>N);function A(){for(let C=Math.min(i,r.length);C>0;C--){let N=b(f-C).join(" "),z=e.get(N);if(z===void 0)continue;let I={phrase:N,before:S.slice(0,-C).slice(-8),after:[],over:!1,about:z?.about};return{phrase:N,meaning:z,from:f-C,to:f,at:r.at(-C).at,around:I}}return null}function M(C,N){let z=N.about(N);delete C.about,delete C.off,z===!1?C.off=!0:z&&(C.about=z)}function _(C){u&&Gm.has(C)&&(o=!1),u=!1,(Om.has(C)||c&&(C==="so"||km.test(C)))&&(o=!1);let N=o;a.push(C);let z=` ${a.slice(-3).join(" ")}`;return C==="0"?(u=!m&&!o,m||(o=!0)):(Yc.has(C)||Fm.some(I=>z.endsWith(` ${I}`)))&&(o=!0),c=m=!1,N}function w(){o=u=!1,a=[];for(let C of T)C.over=!0,C.hit&&M(C.hit,C);S=[],T=[]}function O(C){Um.test(C)||C==="-"&&l===" "?w():C===","?(Yc.has(a[0]??"")&&(a.length===1||a.length===2&&Bm.has(a[1]))&&(o=!1),a=[]):l===","&&(c=!0)}function P({phrase:C,meaning:N,from:z,to:I,at:R,around:G}){if(!N)return[];let{id:B,strong:X,evenAfterNo:ee}=N;if(!ee&&r[z-(f-r.length)].denied)return[];let re={id:B,at:R,strong:X};if(G.about&&M(re,G),re.off)return[];let Pe=p.get(B);Pe||p.set(B,Pe=new Map);let V=[...Pe].some(([j,te])=>j!==C&&I-te<=12);return Pe.set(C,I),!X&&!V?[]:(G.hit=re,[re])}function D(){let C=$c(s);if(s="",!C)return[];f+=1,r=[...r,{text:C,at:x,denied:_(C)}].slice(-(3*i)),S=[...S,C].slice(-(8+i));for(let R of T)R.after.push(C),R.hit&&M(R.hit,R);T=T.filter(({after:R})=>R.length<8);let N=A();N&&(d=[...d.filter(({from:R})=>R<N.from),N]),N?.meaning?.about&&T.push(N.around);let z=R=>{for(let G=Math.max(0,f-i);G<=R.from;G++)if(t.has(b(G).join(" ")))return!0;return!1},I=d.filter(R=>!z(R));return d=d.filter(z),I.flatMap(P)}function k(){s="",c=m=!1,h="",w(),l=" ",r=[],d=[],p.clear(),f=g=0}return{push(C){let N=[];for(let z of C)h&&(/\d/.test(z)?(m=!0,u&&(o=u=!1)):(O(h),l=h),h=""),Dm.test(z)?s.length<=40&&(s||(x=g),s+=z):(N.push(...D()),zm.test(z)&&/\d/.test(l)?h=z:O(z)),l=z,g+=z.length;return N},flush(){let C=[...D(),...d.flatMap(P)];return k(),C},clear:k}}function Ra(){return URL.createObjectURL(new Blob([`"use strict";(()=>{function i(r,t=24e3){let e=r/t,o=0,n=0;return s=>{let u=[];for(let l of s){let a=1;for(;a>1e-9;){let c=Math.min(a,e-n);o+=l*c,n+=c,a-=c,n>=e-1e-9&&(u.push(o/e),o=n=0)}}return u}}function m(r){let t=new DataView(new ArrayBuffer(r.length*2));for(let e=0;e<r.length;e++){let o=Math.max(-1,Math.min(1,r[e]));t.setInt16(e*2,Math.round(o<0?o*32768:o*32767),!0)}return t.buffer}function f(r){let t=i(r),e=[];return o=>{for(let s of t(o))e.push(s);let n=[];for(;e.length>=2400;)n.push(m(e.splice(0,2400)));return n}}registerProcessor("mic",class extends AudioWorkletProcessor{encode=f(sampleRate);process(r){let t=r[0]?.[0];if(t)for(let e of this.encode(t))this.port.postMessage(e,[e]);return!0}});})();
`],{type:"text/javascript"}))}var tr=[[.5,.95],[.9,.53],[.65,.53],[.65,.06],[.35,.06],[.35,.53],[.1,.53],[.5,.95]],Kc={id:"arrow-up",label:"Arrow up",family:"data",keywords:["increased","up from","rose by","rose to","grew by","grew to"],weak:["rose","grew","higher"],outline:[{line:tr,width:.05},{fill:tr,weight:.12}],motion:{kind:"shift",seconds:2.6,y:.08}};var Qc=tr.map(([n,e])=>[n,1-e]),jc={id:"arrow-down",label:"Arrow down",family:"data",keywords:["decreased","down from","dropped","fell by","fell to","went down by","went down to","went down from"],weak:["fell","lower"],outline:[{line:Qc,width:.05},{fill:Qc,weight:.12}],motion:{kind:"shift",seconds:2.6,y:-.08}};function we([n,e],t,i){let s=i*Math.PI/180;return[n+t*Math.cos(s),e+t*Math.sin(s)]}function Ge(n,e,t,i,s){let o=[[[n+s,e+s],180],[[t-s,e+s],270],[[t-s,i-s],0],[[n+s,i-s],90]].flatMap(([a,l])=>[0,30,60,90].map(c=>we(a,s,l+c)));return[...o,o[0]]}var Re=(n,e,t)=>Array.from({length:16},(i,s)=>we([n,e],t,s*22.5));function Mi(n=0){return[{arc:[.27,.58+n,.17,100,270],width:.045},{arc:[.47,.7+n,.22,165,20],width:.045},{arc:[.72,.6+n,.19,98,-90],width:.045},{line:[[.27,.41+n],[.72,.41+n]],width:.045}]}var An=(n,e={})=>[{...e,line:n},{...e,line:n.map(([t,i])=>[1-t,i])}];var[Ca,Vm]=[.11,.79],eh=(Vm-Ca)/5,th=[0,1,2,3,4].map(n=>{let[e,t]=[Ca+n*eh,Ca+(n+1)*eh-.02];return{part:`slice${n+1}`,fill:[[.32,e],[.32,t],[.68,t],[.68,e]]}}),nh={id:"battery",label:"Battery",family:"tools",keywords:["battery","batteries","charging","battery usage"],weak:["charge","power","low"],except:["in charge","free of charge"],outline:[{line:Ge(.24,.03,.76,.87,.06),width:.045},{line:[[.4,.89],[.4,.96],[.6,.96],[.6,.89]],width:.04},...th.map(({part:n,fill:e})=>({fill:e,weight:.8,part:n}))],motion:{kind:"signal",parts:th.map(({part:n})=>n),seconds:1.8,low:.4}};var Hm=4.6,Wm=.78,ih=Array.from({length:7},(n,e)=>{let t=Wm-e*.095,i=e*.075,s={y:[[.4,0],[1.8,i],[2.7,i],[4.2,0]]};return{part:`slat${e+1}`,y:t,act:s}}),sh={id:"blinds",label:"Blinds",family:"home",keywords:["blinds","shades","curtains"],except:["shades of"],outline:[{line:[[.05,.9],[.95,.9]],width:.09,weight:1.4},{line:[[.1,.85],[.1,.09]],width:.025},{line:[[.9,.85],[.9,.09]],width:.025},{line:[[.03,.06],[.97,.06]],width:.05},...ih.map(({part:n,y:e})=>({line:[[.17,e-.02],[.19,e+.025],[.76,e+.025],[.74,e-.02],[.17,e-.02]],width:.016,part:n})),{line:[[.83,.86],[.83,.36]],width:.014},{fill:Re(.83,.33,.032),weight:2.2}],motion:{kind:"acts",seconds:Hm,acts:Object.fromEntries(ih.map(({part:n,act:e})=>[n,e]))}};var rh=[[.33,.85],[.26,.9],[.17,.92],[.09,.88],[.045,.8],[.04,.69],[.07,.56],[.11,.44],[.12,.3],[.14,.16],[.18,.08],[.23,.1],[.25,.22],[.28,.33],[.33,.37]],oh={id:"bluetooth",label:"Bluetooth",family:"home",keywords:["bluetooth","ble"],weak:["pairing"],outline:[{line:[...rh,...[...rh].reverse().slice(1).map(([n,e])=>[2*.33-n,e])],width:.055},{line:[[.13,.75],[.15,.81],[.2,.83]],width:.025},...[.13,.26].map((n,e)=>({arc:[.66,.6,n,-42,42],width:.045,weight:1.4,part:`arc${e+1}`}))],motion:{kind:"signal",parts:["arc1","arc2"],seconds:2,low:.12}};var Xm=Array.from({length:109},(n,e)=>{let t=e/108*Math.PI*2,i=.94+.09*Math.abs(Math.sin(t*9/2)),s=Math.sin(t)<0?.72:1;return[.49+.45*i*Math.cos(t),.55+.38*i*s*Math.sin(t)]}),ah=[[[.2,.72],[.27,.61],[.2,.52],[.27,.42]],[[.38,.84],[.42,.72],[.35,.64],[.41,.53],[.36,.44]],[[.56,.86],[.52,.74],[.59,.64],[.53,.52],[.6,.41]],[[.75,.76],[.69,.66],[.77,.57],[.7,.46]]],lh={id:"brain",label:"Brain",family:"data",keywords:["remembered","noted","i'll remember","i will remember"],weak:["remember"],except:["as noted","noted above"],outline:[{line:Xm,width:.045,weight:1.2},{arc:[.74,.23,.15,60,-190],ry:.11,width:.04},{line:[[.66,.24],[.86,.24]],width:.02},{line:[[.48,.27],[.55,.03],[.64,.05],[.6,.2]],width:.035},...ah.map((n,e)=>({line:n,width:.04,weight:1.4,part:`fold${e+1}`}))],motion:{kind:"signal",parts:ah.map((n,e)=>`fold${e+1}`),seconds:3.6,low:.25}};var bi=4,ch=[1,-1].flatMap(n=>[0,1,2,3,4].map(e=>{let t=(n>0?.1:1.9)+e*.06,i=n*(.32+e*.02),s={x:[[t,0],[t+1.1,i],[bi,0]],y:[[t,0],[t+.45,.1+e*2%5*.06],[t+1.15,.02],[bi,0]],glow:[[0,.55],[t,.55],[t+.25,1],[t+1.15,0],[bi-.5,0],[bi,.55]]};return n<0&&(s.glow=[[0,0],[1.2,0],[t,.6],[t+.25,1],[t+1.15,0]]),{part:`dust${n>0?"r":"l"}${e+1}`,x:.5+n*(.27+e*.03),y:.035+e%2*.03,act:s}})),qm=[-2,-1,0,1,2].map(n=>({line:[[.5+n*.035,.32],[.5+n*.075,.05]],width:.022,part:"broom"})),hh={id:"broom",label:"Broom",family:"tools",keywords:["cleaned up","cleanup","cleared out","deleted"],weak:["tidy","removed","cleared"],except:["cleared up"],outline:[{line:[[.5,.97],[.5,.42]],width:.045,part:"broom"},{line:[[.43,.42],[.57,.42],[.59,.33],[.41,.33],[.43,.42]],width:.03,part:"broom"},{line:[[.41,.32],[.31,.03],[.69,.03],[.59,.32]],width:.028,part:"broom"},...qm,...ch.map(({x:n,y:e,part:t})=>({fill:Re(n,e,.027),weight:4,part:t}))],motion:{kind:"acts",seconds:bi,acts:{broom:{turn:[[0,0],[1,17],[3,-17],[bi,0]],pivot:[.5,.97]},...Object.fromEntries(ch.map(({part:n,act:e})=>[n,e]))}},scene:{seconds:4}};var Ym=4,uh=[[.46,.9],[.34,.78],[.22,.6]].map(([n,e],t)=>{let i=.2+t*.35,s={wide:[[i,.08],[i+.9,1],[3,1],[3.9,.08]],pivot:[.1,n]};return{part:`line${t+1}`,line:[[.1,n],[e,n]],act:s}}),dh=n=>[[n,.76],[n+.03,.86],[n+.21,.86],[n+.24,.76]],fh={id:"browser",label:"Browser",family:"tools",keywords:["browser","website","web page"],weak:["tab","tabs","the site"],outline:[{line:Ge(.02,.07,.98,.93,.05),width:.035},{line:[[.03,.75],[.97,.75]],width:.022},{line:dh(.08),width:.028},{line:dh(.35),width:.028},{fill:Re(.115,.625,.032),weight:2},{line:Ge(.19,.575,.91,.675,.045),width:.022},...uh.map(({part:n,line:e})=>({line:e,width:.042,weight:1.3,part:n}))],motion:{kind:"acts",seconds:Ym,acts:Object.fromEntries(uh.map(({part:n,act:e})=>[n,e]))}};var ph={id:"bulb",label:"Light bulb",family:"home",keywords:["lights","light bulb","lamp","lamps","christmas lights","holiday lights","light is on","light is off","light is now on","light is now off"],weak:["bright","dim"],outline:[{arc:[.5,.63,.33,-55,235],width:.045,weight:1.2},{line:[[.311,.36],[.38,.27]],width:.04},{line:[[.689,.36],[.62,.27]],width:.04},{line:[[.37,.24],[.63,.24]],width:.035},{line:[[.37,.165],[.63,.165]],width:.035},{line:[[.42,.09],[.58,.09]],width:.035},{line:[[.44,.27],[.4,.58],[.46,.52],[.5,.6],[.54,.52],[.6,.58],[.56,.27]],width:.018}],motion:[{kind:"pulse",seconds:2.8,amount:.04},{kind:"flash",seconds:2.8,low:.45}]};var Zm=[.53,.36,.19].flatMap(n=>[.2,.37,.54,.71].map(e=>({line:[[e,n],[e+.09,n]],width:.075,weight:1.3}))),mh={id:"calendar",label:"Calendar",family:"time",keywords:["calendar","appointment","meeting"],weak:["event","events","date"],except:["in the event","in any event","up to date","to date","out of date"],outline:[{line:Ge(.08,.05,.92,.85,.05),width:.04},{line:[[.08,.66],[.92,.66]],width:.035},{line:[[.3,.75],[.3,.97]],width:.05,weight:1.3},{line:[[.7,.75],[.7,.97]],width:.05,weight:1.3},...Zm],motion:{kind:"sway",seconds:7,degrees:28}};var gh={id:"camera",label:"Camera",family:"home",keywords:["camera","cameras"],weak:["motion","footage"],outline:[{line:Ge(.02,.16,.98,.72,.06),width:.04},{line:[[.32,.72],[.39,.85],[.61,.85],[.68,.72]],width:.04},{arc:[.5,.44,.2,0,360],width:.04,part:"lens"},{arc:[.5,.44,.1,0,360],width:.035,part:"lens"},{line:[[.8,.62],[.88,.62]],width:.04,weight:1.4}],motion:{kind:"pulse",part:"lens",centre:[.5,.44],seconds:2,amount:.1}};var Pa=[[.25,.3],[.75,.3]].map((n,e)=>{let t=`wheel${e+1}`,i=[{arc:[...n,.115,0,360],width:.04,weight:1.2},...[0,60,120].map(s=>({line:[we(n,.08,s),we(n,.08,s+180)],width:.015,part:t}))];return{centre:n,part:t,pieces:i}}),_h={id:"car",label:"Car",family:"travel",keywords:["car","traffic jam","commute"],weak:["drive","driving","road"],except:["c drive","d drive","hard drive","drive letter","flash drive","down the road"],outline:[{line:[[.11,.3],[.02,.32],[.02,.48],[.17,.54],[.32,.76],[.66,.76],[.82,.54],[.98,.48],[.98,.32],[.89,.3]],width:.04},{line:[[.39,.3],[.61,.3]],width:.04},{line:[[.26,.55],[.36,.69],[.47,.69],[.47,.55],[.26,.55]],width:.022},{line:[[.53,.55],[.53,.69],[.63,.69],[.73,.55],[.53,.55]],width:.022},...Pa.flatMap(({pieces:n})=>n)],motion:[{kind:"hands",pivot:[.5,.3],turns:Object.fromEntries(Pa.map(({part:n})=>[n,2.4])),pivots:Object.fromEntries(Pa.map(({part:n,centre:e})=>[n,e]))},{kind:"rock",seconds:3.2,degrees:2}]};var vh=4.8,xh=.085,Ia=n=>[[0,0],[1.2,n],[3.6,-n],[vh,0]],La=.08,yh=[[.38,.13],[.78,.13]].map((n,e)=>{let t=`wheel${e+1}`,i=[{arc:[...n,xh,0,360],width:.035,weight:1.3,part:t},...[0,90].map(r=>({line:[we(n,.07,r),we(n,.07,r+180)],width:.018,part:t}))],s={x:Ia(La),turn:Ia(-La/xh*180/Math.PI),pivot:n};return{part:t,pieces:i,act:s}}),Sh={id:"cart",label:"Shopping cart",family:"money",keywords:["cart","shopping list"],weak:["orders","ordered"],outline:[{line:[[.02,.9],[.14,.9],[.32,.28],[.84,.28]],width:.045,part:"cart"},{line:[[.18,.76],[.97,.76],[.86,.4],[.29,.4]],width:.04,part:"cart"},{line:[[.23,.58],[.91,.58]],width:.02,part:"cart"},...[[.4,.42],[.58,.58],[.77,.74]].map(([n,e])=>({line:[[n,.75],[e,.41]],width:.02,part:"cart"})),...yh.flatMap(({pieces:n})=>n)],motion:{kind:"acts",seconds:vh,acts:{cart:{x:Ia(La)},...Object.fromEntries(yh.map(({part:n,act:e})=>[n,e]))}}};var Mh=[.5,.78,.42,.9,.62].map((n,e)=>{let t=.04+(e+.15)*.184,i=t+.129,s=[[t,.07],[t,n],[i,n],[i,.07]],r=`bar${e+1}`;return{part:r,pieces:[{fill:s,part:r},{line:s,width:.015,part:r}]}}),bh={id:"chart",label:"Chart",family:"data",keywords:["analytics","chart","charts","graph","graphs"],outline:[...Mh.flatMap(({pieces:n})=>n),{line:[[.02,.04],[.98,.04]],width:.025}],motion:{kind:"grow",parts:Mh.map(({part:n})=>n),base:.07,seconds:5}};var wh={id:"check",label:"Check mark",family:"good news",keywords:["finished","completed"],weak:["done","success","complete"],except:["you finished","you have finished","you've finished","you are finished","you're finished"],outline:[{line:[[.08,.5],[.38,.19],[.92,.83]],width:.11}],motion:{kind:"draw",seconds:5}};var Da=[.06,.65],Na=14,[Ah,$m]=[.88,.11];function Th(n,e,t){let i=(o,a)=>{let[l,c]=we([0,0],1,e);return[Da[0]+o*l-a*c,Da[1]+o*c+a*l]},[s,r]=[n,n+$m];return[{line:[i(0,s),i(Ah,s),i(Ah,r),i(0,r),i(0,s)],width:.022,part:t},...[.1,.32,.54,.76].map(o=>({fill:[i(o-.06,s),i(o+.05,s),i(o+.11,r),i(o,r)],weight:1.6,part:t}))]}var Eh={id:"clapperboard",label:"Clapperboard",family:"media",keywords:["filming","home movie","home movies"],weak:["film","filmed"],outline:[...Th(-.12,0,"board"),...Th(.01,Na,"arm"),{line:[[.06,.53],[.06,.04],[.94,.04],[.94,.53]],width:.04},{line:[[.07,.3],[.93,.3]],width:.025},{line:[[.38,.29],[.38,.05]],width:.025},{line:[[.66,.29],[.66,.05]],width:.025}],motion:{kind:"acts",seconds:3.2,acts:{arm:{turn:[[.6,0],[.85,-Na],[1.5,-Na],[2.4,0]],pivot:Da}}}};var wi=[.5,.5],Jm=Array.from({length:12},(n,e)=>({line:[we(wi,e%3?.375:.33,e*30),we(wi,.41,e*30)],width:.02})),Rh={id:"clock",label:"Clock",family:"time",keywords:["schedule","routine"],outline:[{arc:[...wi,.47,0,360],width:.035},...Jm,{line:[wi,[.31,.61]],width:.05,weight:1.6,part:"hour"},{line:[wi,[.777,.66]],width:.035,weight:1.6,part:"minute"}],motion:{kind:"hands",pivot:wi,turns:{minute:5,hour:60}}};var Ch={id:"cloud",label:"Cloud",family:"data",keywords:["cloud","backup","backups","synced"],weak:["sync","upload"],except:["backup plan","in sync"],outline:[...Mi(-.17),{line:[[.495,.33],[.495,.58]],width:.05,weight:1.3,part:"arrow"},{line:[[.39,.5],[.495,.61],[.6,.5]],width:.05,weight:1.3,part:"arrow"}],motion:[{kind:"bob",seconds:3.6,y:.025},{kind:"shift",part:"arrow",seconds:1.8,y:.05}]};var Ph=[.33,.47,.61].map((n,e)=>{let t=Array.from({length:25},(r,o)=>[n+.032*Math.sin(o/24*Math.PI*2.4+e),.64+o/24*.3]),i=e*1.05,s={y:[[i,0],[i+2.2,.05],[4.9,0]],high:[[i,.12],[i+1.4,1],[i+2.2,1.05],[4.9,.12]],glow:[[i,.15],[i+.7,.95],[i+1.5,.8],[i+2.2,.15]],pivot:[n,.62]};return{part:`wisp${e+1}`,line:t,act:s}}),Ih={id:"coffee",label:"Coffee",family:"home",keywords:["coffee","good morning","wake up"],outline:[{arc:[.47,.56,.29,0,360],ry:.045,width:.025},{line:[[.18,.56],[.2,.36],[.27,.22],[.36,.16],[.58,.16],[.67,.22],[.74,.36],[.76,.56]],width:.035},{arc:[.76,.41,.11,100,-112],width:.03},{arc:[.47,.13,.44,0,360],ry:.065,width:.025},...Ph.map(({line:n,part:e})=>({line:n,width:.022,weight:1.3,part:e}))],motion:{kind:"acts",seconds:4.9,acts:Object.fromEntries(Ph.map(({part:n,act:e})=>[n,e]))},scene:{seconds:4}};var Lh={id:"computer",label:"Computer",family:"tools",keywords:["server","computer","cpu","disk","cpu usage","memory usage","disk usage"],weak:["memory","pc","machine"],outline:[{line:Ge(.17,.36,.83,.86,.03),width:.035},{line:[[.16,.31],[.84,.31],[.98,.12],[.02,.12],[.16,.31]],width:.03},{line:[[.21,.265],[.79,.265]],width:.012},{line:[[.175,.225],[.825,.225]],width:.012},{line:[[.4,.165],[.6,.165]],width:.025},{line:[[.28,.72],[.62,.72]],width:.035,weight:1.3},{line:[[.28,.61],[.72,.61]],width:.035,weight:1.3},{line:[[.28,.5],[.5,.5]],width:.035,weight:1.3}],motion:{kind:"pulse",seconds:2.4,amount:.04}};var Km=4.4,Ua=[.5,.74],Nh={id:"dimmer",label:"Dimmer",family:"home",keywords:["dimmers","dimmer switch","dimmer switches"],weak:["dimmer"],outline:[{line:Ge(.29,.03,.71,.68,.05),width:.045},{line:Ge(.39,.1,.61,.61,.04),width:.022},{fill:[[.42,.44],[.58,.44],[.58,.58],[.42,.58]],weight:2,part:"slider"},{arc:[...Ua,.085,0,180],width:.04,weight:1.4,part:"glow"},...[0,36,72,108,144,180].map(n=>({line:[we(Ua,.15,n),we(Ua,.25,n)],width:.038,weight:1.4,part:"glow"}))],motion:{kind:"acts",seconds:Km,acts:{slider:{y:[[.3,-.31],[1.7,0],[3,0],[4.2,-.31]]},glow:{glow:[[.3,.12],[1.7,1],[3,1],[4.2,.12]]}}}};var Qm=[.58,.45,.32,.19].map((n,e)=>({line:[[.28,n],[e===3?.55:.72,n]],width:.03})),Dh={id:"document",label:"Document",family:"data",keywords:["document","documents","pdf","the report","the file"],weak:["report","file","page"],except:["to report"],outline:[{line:[[.15,.03],[.15,.97],[.6,.97],[.85,.73],[.85,.03],[.15,.03]],width:.04},{line:[[.6,.97],[.6,.73],[.85,.73]],width:.03},...Qm],motion:{kind:"sway",seconds:7,degrees:28}};var jm=4.4,e0=1.5,Uh=(n,e)=>[[.4,n],[1.5,e],[2.6,e],[3.9,n]],t0={wide:Uh(1,e0),pivot:[.17,.5]},Fh={id:"door-sensor",label:"Door sensor",family:"home",keywords:["door sensor","door sensors","window sensor","window sensors","contact sensor","contact sensors","door is open","door is closed","door opened"],outline:[{line:[[.11,.03],[.11,.96],[.73,.96],[.73,.03]],width:.05},{line:[[.17,.04],[.17,.9],[.52,.8],[.52,.14],[.17,.04]],width:.035,part:"door"},{fill:Re(.46,.46,.03),weight:2.2,part:"door"},{fill:[[.44,.66],[.5,.66],[.5,.78],[.44,.78]],weight:2.4,part:"door"},{fill:[[.8,.62],[.9,.62],[.9,.84],[.8,.84]],weight:2,part:"sensor"}],motion:{kind:"acts",seconds:jm,acts:{door:t0,sensor:{glow:Uh(.3,1)}}}};var n0=3,Oh=[.5,.95],Bh=(n,e=0)=>[[.2,0],[.45,n],[.85,-n],[1.25,n*.7],[1.65,-n*.45],[2.05,n*.2],[2.4,0]].map(([t,i])=>[t+e,i]),i0=[[18,52],[128,162]].map(([n,e])=>({arc:[.5,.52,.43,n,e],width:.03,part:"sound"})),kh={id:"doorbell",label:"Doorbell",family:"home",keywords:["doorbell","doorbells","someone at the door","someone is at the door"],outline:[{arc:[.5,.91,.045,0,360],width:.028,part:"bell"},{line:[[.5,.86],[.4,.83],[.33,.75],[.3,.62],[.28,.44],[.24,.34],[.17,.26],[.83,.26],[.76,.34],[.72,.44],[.7,.62],[.67,.75],[.6,.83],[.5,.86]],width:.05,part:"bell"},{fill:Re(.5,.15,.075),weight:1.8,part:"clapper"},...i0],motion:{kind:"acts",seconds:n0,acts:{bell:{turn:Bh(13),pivot:Oh},clapper:{turn:Bh(18,.1),pivot:Oh},sound:{glow:[[0,.15],[.3,.15],[.6,1],[1.5,1],[2.4,.15]]}}}};var Fa=[[.18,.82],[.82,.82],[.82,.18],[.18,.18]].map((n,e)=>{let t=`rotor${e+1}`,i=[{arc:[...n,.16,0,360],width:.025},{line:[we(n,.13,20),we(n,.13,200)],width:.03,weight:1.6,part:t},{line:[we([.5,.5],.13,135-e*90),n],width:.035}];return{centre:n,part:t,pieces:i}}),zh={id:"drone",label:"Drone",family:"travel",keywords:["drone","drones"],outline:[{line:Ge(.37,.35,.63,.65,.06),width:.035,weight:1.2},{arc:[.5,.56,.035,0,360],width:.025},...Fa.flatMap(({pieces:n})=>n)],motion:{kind:"hands",pivot:[.5,.5],turns:Object.fromEntries(Fa.map(({part:n})=>[n,1.6])),pivots:Object.fromEntries(Fa.map(({part:n,centre:e})=>[n,e]))}};var Gh={id:"drop",label:"Water drop",family:"home",keywords:["water","leak","leaking"],weak:["drip","pipe"],except:["water under the bridge"],outline:[{line:[[.238,.485],[.5,.96]],width:.05},{arc:[.5,.34,.3,151,389],width:.05},{line:[[.762,.485],[.5,.96]],width:.05},{arc:[.5,.34,.18,185,255],width:.035}],motion:{kind:"bob",seconds:3,y:.035}};var Vh={id:"envelope",label:"Envelope",family:"mail",keywords:["email","emails","inbox","mail"],weak:["message"],outline:[{line:[[.01,.8],[.01,.2],[.99,.2],[.99,.8],[.01,.8]],width:.035},{line:[[.01,.8],[.5,.42],[.99,.8]],width:.03},{line:[[.01,.2],[.36,.53]],width:.022},{line:[[.99,.2],[.64,.53]],width:.022},{line:[[.01,.8],[.5,.42],[.99,.8]],width:.025,weight:.7,part:"flap"}],motion:{kind:"flap",part:"flap",hinge:.8,seconds:3.6,degrees:60}};var Oa=[.5,.5],Hh=n=>[[.1,-24],[.2,-19],[.46,-11],[.48,0],[.46,11],[.2,19],[.1,24],[.1,-24]].map(([e,t])=>we(Oa,e,n+t)),Wh={id:"fan",label:"Ceiling fan",family:"home",keywords:["ceiling fan","ceiling fans","fan speed","fan is on","fan is off","fan is now on","fan is now off"],weak:["fan"],outline:[...[45,135,225,315].flatMap(n=>[{line:Hh(n),width:.032,part:"blades"},{fill:Hh(n),weight:.25,part:"blades"}]),{arc:[...Oa,.1,0,360],width:.035,weight:1.2},{fill:Re(.5,.5,.05),weight:2}],motion:{kind:"hands",pivot:Oa,turns:{blades:2.6}}};var ir=5.6,nr=.05,Xh=[[[.34,.65],.32,0],[[.7,.74],.25,1.1],[[.56,.36],.3,2.2]].map(([n,e,t],i)=>{let s=`burst${i+1}`,r=Array.from({length:12},(l,c)=>{let h=c*30+i*11,m=c%2?e*.78:e;return[{line:[we(n,e*.22,h),we(n,m*.8,h)],width:.012,part:s},{fill:Re(...we(n,m,h),.016),weight:7,part:s}]}).flat(),o=-(n[1]-.03)*.8,a={y:[[t,o],[t+.55,0],[t+1.5,-.01],[t+2.8,-.12],[ir,o]],wide:[[t+.45,nr],[t+1.15,1],[t+2.8,1.12],[ir,nr]],high:[[t+.45,nr],[t+1.15,1],[t+2.8,1.05],[ir,nr]],glow:[[t,0],[t+.3,.8],[t+.8,1],[t+1.7,.9],[t+2.8,0]],pivot:n};return{part:s,spokes:r,act:a}}),qh={id:"fireworks",label:"Fireworks",family:"good news",keywords:["congratulations","congrats","well done","nailed it","great news","celebrate"],weak:["awesome","amazing"],outline:Xh.flatMap(({spokes:n})=>n),motion:{kind:"acts",seconds:ir,acts:Object.fromEntries(Xh.map(({part:n,act:e})=>[n,e]))},scene:{seconds:4.6}};var s0=[[.9,.56,.032],[.84,.72,.042],[.92,.88,.055]].map(([n,e,t],i)=>({arc:[n,e,t,0,360],width:.02,weight:1.6,part:`bubble${i+1}`})),Ba=[.2,.42],Yh={kind:"bob",seconds:3.6,x:.05,y:.015},Zh={id:"fish",label:"Fish",family:"home",keywords:["aquarium","fish tank","the fish","your fish"],weak:["fish"],outline:[{arc:[.5,.42,.31,0,360],ry:.21,width:.045,part:"body"},{fill:Re(.68,.48,.034),weight:2.4,part:"body"},{arc:[.44,.42,.18,-48,48],width:.026,part:"body"},{line:[[.36,.62],[.42,.76],[.6,.74],[.58,.63]],width:.032,part:"body"},{line:[[.42,.21],[.4,.1],[.53,.2]],width:.032,part:"body"},{line:[Ba,[.04,.62],[.09,.42],[.04,.22],Ba],width:.042,part:"tail"},...s0],motion:[{kind:"acts",seconds:.9,acts:{tail:{wide:[[0,1],[.45,.55],[.9,1]],pivot:Ba}}},{...Yh,part:"body"},{...Yh,part:"tail"},{kind:"fall",parts:["bubble3","bubble2","bubble1"],seconds:3,distance:-.1}]};var[sr,rr,ka]=[.17,.83,.62],r0=[...[.48,.34,.2].map(n=>({line:[[sr,n],[rr,n]],width:.025,part:"door"})),{line:[[sr,.07],[rr,.07]],width:.05,weight:1.2,part:"door"},...[.22,.425,.63].map(n=>({fill:[[n,.52],[n+.15,.52],[n+.15,.585],[n,.585]],weight:1.5,part:"door"}))],$h={id:"garage-door",label:"Garage door",family:"home",keywords:["garage door","garage doors","overhead door","garage door is open","garage door is closed","garage door opened","garage door sensor"],outline:[{line:[[.02,.7],[.5,.95],[.98,.7]],width:.05},{line:[[.07,.7],[.07,.03]],width:.04},{line:[[.93,.7],[.93,.03]],width:.04},{line:[[sr,.03],[sr,ka],[rr,ka],[rr,.03]],width:.035},...r0],motion:{kind:"acts",seconds:5,acts:{door:{high:[[.4,1],[1.9,.12],[2.9,.12],[4.6,1]],pivot:[.5,ka]}}}};var Ai=[.5,.27],o0=[0,1,2,3,4,5,6].map(n=>({line:[we(Ai,.34,n*30),we(Ai,n%3?.375:.39,n*30)],width:.018})),Jh={id:"gauge",label:"Gauge",family:"data",keywords:["usage"],weak:["budget","spend"],outline:[{arc:[...Ai,.45,180,0],width:.05},...o0,{line:[[.03,.2],[.97,.2]],width:.025},{line:[Ai,we(Ai,.3,135)],width:.035,weight:1.6,part:"needle"},{fill:Re(.5,.27,.04),weight:2}],motion:{kind:"acts",seconds:4,acts:{needle:{turn:[[0,0],[1.6,-90],[2.2,-90],[3.8,0]],pivot:Ai}}}};var Kh=Array.from({length:8},(n,e)=>[[-13,.34],[-9,.46],[9,.46],[13,.34]].map(([t,i])=>we([.5,.5],i,e*45+t))).flat(),Qh={id:"gear",label:"Gear",family:"tools",keywords:["settings","automation","automations","configure","config"],weak:["system","setup"],outline:[{line:[...Kh,Kh[0]],width:.045},{arc:[.5,.5,.16,0,360],width:.045}],motion:{kind:"hands",pivot:[.5,.5],turns:{"":14}}};var or=6,jh=[[.72,.3,.42],[.58,.38,.22],[.66,.2,.66],[.3,-.36,.2],[.76,.32,.62],[.62,.42,.44]].map(([n,e,t],i)=>{let s=1.4+i*.22,r={x:[[s,0],[s+2.2,e],[or,0]],y:[[s,0],[s+2.2,t],[or,0]],glow:[[0,0],[s,0],[s+.4,1],[s+1.4,.9],[s+2.2,0],[or,0]]};return{part:`spark${i+1}`,x:n,act:r}}),eu={id:"gift",label:"Gift",family:"good news",keywords:["birthday","present","gift","christmas","holiday"],weak:["surprise"],except:["at present","present day","present time","be present","the present","is present","are present","was present","were present","present in","holiday mode"],outline:[{line:[[.14,.4],[.14,.03],[.86,.03],[.86,.4],[.14,.4]],width:.035},{line:[[.44,.4],[.44,.04]],width:.018},{line:[[.56,.4],[.56,.04]],width:.018},{line:[[.09,.45],[.09,.57],[.91,.57],[.91,.45],[.09,.45]],width:.03,part:"lid"},{line:[[.44,.46],[.44,.56]],width:.016,part:"lid"},{line:[[.56,.46],[.56,.56]],width:.016,part:"lid"},{line:[[.5,.59],[.38,.74],[.26,.73],[.27,.63],[.5,.59]],width:.026,part:"lid"},{line:[[.5,.59],[.62,.74],[.74,.73],[.73,.63],[.5,.59]],width:.026,part:"lid"},...jh.map(({x:n,part:e})=>({fill:Re(n,.34,.034),weight:4,part:e}))],motion:{kind:"acts",seconds:or,acts:{lid:{y:[[.9,0],[1.9,.12],[4.3,.12],[5.4,0]],turn:[[.9,0],[1.9,20],[4.3,20],[5.4,0]],pivot:[.09,.45]},...Object.fromEntries(jh.map(({part:n,act:e})=>[n,e]))}},scene:{seconds:5}};var a0=[[1.3,0],[1.6,.05],[1.95,-.05],[2.3,.05],[2.65,-.05],[3,.04],[3.35,0]],nu=5,tu=n=>({x:[[0,n*.13],[.3,n*.13],[1.2,0],[4.2,0],[nu,n*.13]],y:a0}),Tn=(n,e,t,i=1)=>({line:t,width:e,weight:i,part:n}),iu={id:"handshake",label:"Handshake",family:"money",keywords:["deal","agreed","approved","signed","contract"],weak:["agreement"],except:["a great deal","a good deal of","deal with","big deal","signed in","signed out","signed up","signed into"],outline:[Tn("left",.03,[[.02,.66],[.16,.72],[.23,.42],[.09,.36],[.02,.66]]),Tn("left",.03,[[.18,.68],[.3,.69],[.42,.74],[.54,.71],[.6,.63],[.55,.58],[.44,.62],[.36,.56]]),Tn("left",.03,[[.22,.43],[.3,.4],[.38,.31]]),Tn("right",.03,[[.98,.66],[.84,.72],[.77,.42],[.91,.36],[.98,.66]]),Tn("right",.03,[[.82,.68],[.7,.71],[.6,.69]]),Tn("right",.03,[[.78,.43],[.72,.42],[.62,.51]]),Tn("right",.026,[[.72,.42],[.66,.34],[.6,.35],[.53,.44]],1.1),Tn("right",.026,[[.61,.35],[.56,.28],[.5,.29],[.44,.39]],1.1),Tn("right",.026,[[.51,.29],[.46,.23],[.4,.25],[.35,.34]],1.1)],motion:{kind:"acts",seconds:nu,acts:{left:tu(-1),right:tu(1)}},scene:{seconds:3.8}};var su=Array.from({length:61},(n,e)=>{let t=e/60*Math.PI*2,i=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);return[.5+16*Math.sin(t)**3/34,.56+i/34]}),ru={id:"heart",label:"Heart",family:"good news",keywords:["health","heart"],except:["by heart","at heart","heart of","good health"],outline:[{line:su,width:.06},{fill:su,weight:.06}],motion:{kind:"pulse",seconds:1.3,amount:.07}};var ou={id:"hourglass",label:"Hourglass",family:"time",keywords:["waiting","pending","in progress"],weak:["wait","hold on"],except:["waiting on you","waiting for you","you waiting","you are waiting","you're waiting"],outline:[{line:[[.18,.95],[.82,.95]],width:.055},{line:[[.18,.05],[.82,.05]],width:.055},...An([[.26,.95],[.26,.78],[.465,.54],[.465,.46],[.26,.22],[.26,.05]],{width:.035}),{fill:[[.35,.74],[.65,.74],[.5,.56]],weight:.9},{fill:[[.33,.1],[.67,.1],[.67,.18],[.5,.3],[.33,.18]],weight:.9},{line:[[.5,.55],[.5,.31]],width:.012}],motion:{kind:"flip",seconds:4}};var au={id:"house",label:"House",family:"home",keywords:["garage"],weak:["house","home","door"],outline:[{line:[[.02,.5],[.5,.95],[.98,.5]],width:.05,weight:1.3},{line:[[.15,.58],[.15,.06],[.85,.06],[.85,.58]],width:.035},{line:[[.42,.06],[.42,.38],[.58,.38],[.58,.06]],width:.03},{line:[[.7,.82],[.7,.92],[.8,.92],[.8,.72]],width:.03}],motion:{kind:"sway",seconds:6,degrees:38},depth:.14};var za=(n,e,t,i)=>Mi().map(s=>{let r={width:.026,weight:1.2,part:i};if("arc"in s){let[o,a,l,c,h]=s.arc;return{...r,arc:[n+(o-.5)*t,e+(a-.6)*t,l*t,c,h]}}return"line"in s?{...r,line:s.line.map(([o,a])=>[n+(o-.5)*t,e+(a-.6)*t])}:s}),lu={id:"humidifier",label:"Humidifier",family:"home",keywords:["humidifier","diffuser","dehumidifier"],weak:["humidity","mist"],outline:[{line:[[.44,.5],[.34,.46],[.25,.36],[.22,.24],[.25,.12],[.31,.05],[.69,.05],[.75,.12],[.78,.24],[.75,.36],[.66,.46],[.56,.5],[.44,.5]],width:.045},{line:[[.27,.26],[.35,.29],[.43,.25],[.51,.29],[.59,.25],[.67,.29],[.73,.26]],width:.028},...za(.52,.6,.22,"puff1"),...za(.36,.73,.28,"puff2"),...za(.66,.83,.36,"puff3")],motion:{kind:"fall",parts:["puff3","puff2","puff1"],seconds:3.2,distance:-.12}};var cu={id:"key",label:"Key",family:"tools",keywords:["house key","spare key","car key","car keys"],weak:["key","keys"],outline:[{arc:[.24,.52,.2,0,360],width:.055},{arc:[.2,.52,.06,0,360],width:.03},{line:[[.44,.52],[.98,.52]],width:.06},{line:[[.78,.5],[.78,.35]],width:.055},{line:[[.93,.5],[.93,.31]],width:.055}],motion:{kind:"rock",seconds:2.8,degrees:18}};var tn=n=>new Set(n.split(" ")),Ga=(n,e)=>n.some(t=>e.has(t)),c0=tn("one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred"),du=n=>/^\d/.test(n)||c0.has(n),hu=tn("phone phones pc computer computers laptop laptops machine machines server servers router routers gateway gateways bridge hub hubs switch switches printer printers sensor sensors doorbell camera cameras thermostat thermostats speaker speakers tablet tablets plug plugs light lights lock locks tv device devices site sites website websites page pages vpn api app apps service services integration integrations internet wifi fi network connection link power electricity grid dashboard system systems database"),fu=tn("battery cpu memory disk temperature humidity traffic sales orders ratings rating bill bills price prices cost costs usage rate rates count score scores level levels load speed numbers errors"),h0=tn("percent percentage degrees dollars cents"),u0=tn("time times second seconds minute minutes hour hours day days week weeks month months"),d0=tn("about around nearly almost roughly over another some"),f0=tn("until when because after while since but as so then before if"),pu=tn("is are was were be been being has have had went gone going goes keeps kept started will would may might could now just still also again currently suddenly briefly completely totally apparently all both which that"),Va=tn("the a an your my our his her its their this that these those both all another every each no"),uu=tn("of on in at from for to with by about between across under over near behind inside outside via"),p0=tn("one two three four five some all both part parts most many several few each any half");function mu(n,e){let t=n.length;for(;t>0&&(pu.has(n[t-1])||t>1&&du(n[t-1]));)t--;if(t===0)return null;let i=n[t-1],s=t-1;for(;s>=0&&!Va.has(n[s])&&!uu.has(n[s]);)s--;for(;s>=0&&Va.has(n[s]);)s--;if(s<0||!uu.has(n[s]))return i;let r=n.slice(0,s);return r.length?n[s]==="of"&&p0.has(r.at(-1))?i:mu(r,e):e?null:i}function m0(n,e){let[t,i]=n;if(t==="to"||t==="from"||(t==="in"||t==="on")&&fu.has(i??"")||/^(a few|a couple of|a couple|several|some) (points|places|spots|positions)\b/.test(n.join(" "))||Ga(n.slice(0,4),h0))return!0;let s=n.findIndex(o=>!d0.has(o));if(s<0||!du(n[s]))return!1;let r=n[s+1];return r===void 0?e:!u0.has(r)}function gu({phrase:n,before:e,after:t,over:i}){if(/^(outages?|power cuts?)$/.test(n))return!0;let s=e.reduce((c,h,m)=>f0.has(h)?m+1:c,0),r=/ down$/.test(n)&&hu.has(n.split(" ")[0])?[n.split(" ")[0]]:[],o=[...e.slice(s),...r];for(;/^crash/.test(n)&&Va.has(o.at(-1)??"");)o.pop();let a=o.lastIndexOf("and");if(a>0&&Ga(o.slice(0,a),fu)&&!Ga(o.slice(0,a),pu))return!1;let l=mu(o,s===0&&e.length>=8);return l!==null&&hu.has(l)&&!m0(t,i)}var Ha=3.4,g0=[[.64,.99],[.22,.45],[.47,.45],[.34,.07],[.8,.6],[.54,.6],[.64,.99]],ar=(n,e)=>[[0,n],[.7+e,n],[.86+e,1],[1.25+e,n+(1-n)*.25],[1.4+e,n+(1-n)*.25],[1.56+e,1],[2.6+e,n]],_u={id:"lightning",label:"Lightning",family:"warning",keywords:["outage","outages","crashed","crash","power cut","power cuts","is down","are down","was down","were down","been down","still down","went down","goes down","gone down","going down","server down","site down","website down","offline","unreachable","not responding","isn't responding","aren't responding"],except:["crash course"],about:n=>gu(n)?null:!1,urgent:!0,outline:[{line:g0,width:.03,part:"edge"},{fill:[[.64,.99],[.22,.45],[.47,.45],[.54,.6]],part:"top"},{fill:[[.54,.6],[.47,.45],[.34,.07],[.8,.6]],part:"bottom"},...[[[.27,.07],[.12,.12]],[[.29,.04],[.16,.01]],[[.41,.07],[.56,.12]],[[.39,.04],[.52,.01]]].map(n=>({line:n,width:.02,weight:1.6,part:"sparks"}))],motion:{kind:"acts",seconds:Ha,acts:{edge:{glow:ar(.5,0)},top:{glow:ar(.12,0)},bottom:{glow:ar(.12,.09)},sparks:{glow:ar(0,.18),wide:[[.8,.3],[1.3,1],[1.5,.6],[2,1.1],[Ha,.3]],high:[[.8,.3],[1.3,1],[1.5,.6],[2,1.1],[Ha,.3]],pivot:[.34,.04]}}},scene:{seconds:3},tint:[255,170,60]};var xu={id:"lock",label:"Padlock",family:"home",keywords:["lock","locked","unlock","password","sign-in","security"],weak:["secure"],except:["lock in","lock it in","lock that in","locked in","security of"],outline:[{line:Ge(.18,.04,.82,.54,.06),width:.045},{arc:[.5,.34,.055,0,360],width:.035,weight:1.4},{line:[[.5,.29],[.5,.17]],width:.04,weight:1.4},{line:[[.31,.54],[.31,.68]],width:.05,part:"shackle"},{arc:[.5,.68,.19,180,0],width:.05,part:"shackle"},{line:[[.69,.68],[.69,.54]],width:.05,part:"shackle"}],motion:{kind:"shift",part:"shackle",seconds:3.4,y:.1}};var yu={id:"magnifier",label:"Magnifying glass",family:"data",keywords:["search","searching","look up"],weak:["find"],outline:[{arc:[.4,.6,.3,0,360],width:.055},{line:[[.63,.37],[.93,.07]],width:.1,weight:1.5},{arc:[.4,.6,.19,100,165],width:.035}],motion:[{kind:"bob",seconds:5,x:.06},{kind:"bob",seconds:2.5,y:.03}]};var _0=[.13,.22,.31].map((n,e)=>({arc:[.66,.55,n,-42,42],width:.04,weight:1.4,part:`arc${e+1}`})),vu={id:"megaphone",label:"Megaphone",family:"media",keywords:["announcement","announcements"],weak:["announce","announced"],outline:[{line:Ge(.03,.42,.22,.68,.04),width:.04},{line:[[.22,.66],[.62,.88],[.62,.22],[.22,.44]],width:.045},{line:[[.66,.92],[.66,.18]],width:.045},{line:[[.12,.42],[.18,.12],[.32,.12],[.28,.39]],width:.04},..._0],motion:{kind:"signal",parts:["arc1","arc2","arc3"],seconds:2.4,low:.12}};var Su=(n,e,t)=>Array.from({length:9},(i,s)=>we([n,e],s%2?t*.35:t,s*45)),Mu={id:"moon",label:"Moon",family:"time",keywords:["bedtime","goodnight","good night","the moon"],weak:["night","tonight","sleep"],except:["over the moon"],outline:[{arc:[.44,.48,.42,78.8,331.2],width:.05},{arc:[.639,.573,.34,110.2,299.8],width:.045},{line:Su(.74,.74,.13),width:.025,weight:1.2},{line:Su(.9,.48,.08),width:.02,weight:1.2}],motion:{kind:"sway",seconds:7,degrees:24}};var x0=[.17,.83],y0=[.17,.28,.39].map((n,e)=>({arc:[...x0,n,-78,-8],width:.036,weight:1.3,part:`arc${e+1}`})),bu={id:"motion-sensor",label:"Motion sensor",family:"home",keywords:["motion sensor","motion sensors","motion detected","presence sensor","presence sensors","occupancy sensor","occupancy sensors"],weak:["presence","occupancy"],outline:[{line:Ge(.03,.72,.25,.97,.05),width:.035},{fill:Re(.17,.83,.045),weight:2},...y0,{fill:Re(.77,.58,.075),weight:1.6},{line:[[.75,.47],[.72,.27]],width:.075,weight:1.4},{line:[[.72,.27],[.8,.16],[.79,.03],[.85,.03]],width:.05},{line:[[.72,.27],[.67,.14],[.56,.05]],width:.05},{line:[[.75,.45],[.85,.35],[.95,.39]],width:.04},{line:[[.75,.45],[.63,.38],[.6,.28]],width:.04}],motion:{kind:"signal",parts:["arc1","arc2","arc3"],seconds:2.4,low:.12}};var wu=(n,e)=>Array.from({length:16},(t,i)=>{let[s,r]=[.13*Math.cos(i*Math.PI/8),.09*Math.sin(i*Math.PI/8)];return[n+s*.94-r*.34,e+s*.34+r*.94]}),Au={id:"note",label:"Music note",family:"media",keywords:["music","song","playlist"],weak:["play","listen"],outline:[{fill:wu(.2,.16),weight:.9},{fill:wu(.74,.26),weight:.9},{line:[[.32,.2],[.32,.8]],width:.04},{line:[[.86,.3],[.86,.9]],width:.04},{line:[[.32,.79],[.86,.89]],width:.1,weight:1.8}],motion:{kind:"rock",seconds:3.4,degrees:11}};var Tu=n=>({line:[[.71,n],[.57,n]],width:.035,weight:1.4,part:"plug"}),Eu=(n,e)=>({line:n,width:e,part:"plug"}),Ru={id:"outlet",label:"Outlet",family:"home",keywords:["outlet","outlets","smart plug","smart plugs","plug is on","plug is off","plug is now on","plug is now off","plugs are on","plugs are off","plugs are now on","plugs are now off"],weak:["plug"],except:["news outlet","news outlets","media outlet","media outlets"],outline:[{line:Ge(.02,.1,.5,.9,.06),width:.045},{line:[[.17,.5],[.17,.7]],width:.055,weight:1.6},{line:[[.35,.5],[.35,.7]],width:.055,weight:1.6},{fill:Re(.26,.33,.055),weight:2},Eu([[.71,.36],[.71,.64],[.8,.64],[.88,.55],[.88,.45],[.8,.36],[.71,.36]],.04),Tu(.57),Tu(.43),Eu([[.88,.5],[.94,.48],[.97,.4],[.97,.24],[.94,.12]],.035)],motion:{kind:"acts",seconds:3.6,acts:{plug:{x:[[.3,0],[1.2,-.17],[2.5,-.17],[3.4,0]]}}}};var Cu={id:"package",label:"Package",family:"money",keywords:["package","delivery","delivered","shipped","your order"],weak:["order","box","arrive"],except:["in order","in that order","out of order","in what order","package deal"],outline:[{line:[[.5,.97],[.92,.75],[.92,.26],[.5,.03],[.08,.26],[.08,.75],[.5,.97]],width:.04},{line:[[.08,.75],[.5,.52],[.92,.75]],width:.035},{line:[[.5,.52],[.5,.03]],width:.035},{line:[[.255,.842],[.675,.616],[.675,.45]],width:.018},{line:[[.345,.889],[.765,.665],[.765,.5]],width:.018},{line:[[.675,.45],[.765,.5]],width:.018}],motion:{kind:"sway",seconds:7,degrees:26}};function as(n){let e=n.length-1,t=n.slice(1).map(([s,r],o)=>(r-n[o][1])/(s-n[o][0])),i=n.map((s,r)=>{let[o,a]=[t[r-1]??0,t[r]??0];return o*a>0?2*o*a/(o+a):0});return s=>{if(s<=n[0][0])return n[0][1];if(s>=n[e][0])return n[e][1];let r=0;for(;s>=n[r+1][0];)r+=1;let[o,a]=n[r],[l,c]=n[r+1],h=l-o,m=(s-o)/h,u=1-m;return a*u*u*(1+2*m)+c*m*m*(1+2*u)+h*m*u*(i[r]*u-i[r+1]*m)}}var Lu=[[.7,-.28],[1.5,-.1],[2.2,.17],[2.9,.6],[3.6,1.15]],Nu=[[.7,.16],[1.7,-.17],[2.2,-.12],[2.9,.14],[3.6,.6]],Pu=[[.7,.8],[2,.7],[3.6,.3]],Iu=Array.from({length:9},(n,e)=>{let t=.95+e*.18,i=r=>[.5+as(Lu)(r),.5+as(Nu)(r)],s={glow:[[t+.25,0],[t+.6,.85],[t+1.6,.6],[5,.15]]};return{part:`dash${e+1}`,line:[i(t),i(t+.09)],act:s}}),v0={x:Lu,y:Nu,turn:[[.7,0],[1.2,-32],[1.8,-8],[2.5,22],[3.6,18]],wide:Pu,high:Pu,glow:[[3,1],[3.6,0]]},Du={id:"paper-plane",label:"Paper plane",family:"mail",keywords:["emailed","texted","posted","submitted","email sent","text sent","message sent","message is sent","message was sent","sent a message","sent the message","sent your message","sent the email","sent a text"],weak:["send","sent","sending","reply"],except:["keep you posted","keep me posted"],outline:[{line:[[.95,.56],[.04,.88],[.3,.52],[.95,.56]],width:.035,part:"plane"},{line:[[.95,.56],[.36,.44],[.4,.16],[.53,.35],[.95,.56]],width:.035,part:"plane"},{fill:[[.95,.56],[.04,.88],[.3,.52]],weight:.12,part:"plane"},...Iu.map(({line:n,part:e})=>({line:n,width:.02,weight:3,part:e}))],motion:{kind:"acts",seconds:5,once:!0,acts:{plane:v0,...Object.fromEntries(Iu.map(({part:n,act:e})=>[n,e]))}},scene:{seconds:4,once:!0}};var Uu=([n,e])=>{let[t,i]=[n-.5,e-.4];return[.45-(t+i)*Math.SQRT1_2,.45+(t-i)*Math.SQRT1_2]},Fu=(n,e,t)=>Array.from({length:25},(i,s)=>we([.5,.1],n,e+(t-e)*s/24)),Ou=[[.99,.42],[1,.27],[.94,.18],[.72,.21],[.67,.29],[.7,.41]],S0=Ou.map(([n,e])=>[1-n,e]).reverse(),Wa=[...Fu(.56,142,38),...Ou,...Fu(.42,58,122),...S0],Bu={id:"phone",label:"Phone",family:"mail",keywords:["phone call","missed call","missed a call","text message","voicemail"],weak:["call","ring"],except:["call it","call that","call this","call them"],outline:[{line:[...Wa,Wa[0]].map(Uu),width:.045,weight:1.2},{fill:Wa.map(Uu),weight:.12},{arc:[.5,.5,.2,10,80],width:.035},{arc:[.5,.5,.36,10,80],width:.035}],motion:{kind:"rock",seconds:1.8,degrees:14}};var ku={id:"pin",label:"Map pin",family:"travel",keywords:["location","map","the address","your address","home address"],weak:["address"],except:["map out","map it out"],outline:[{arc:[.5,.66,.3,-30,210],width:.055,part:"pin"},{line:[[.24,.51],[.5,.08]],width:.055,part:"pin"},{line:[[.76,.51],[.5,.08]],width:.055,part:"pin"},{arc:[.5,.66,.12,0,360],width:.045,part:"pin"},{arc:[.5,.06,.24,0,360],ry:.045,width:.02}],motion:{kind:"shift",part:"pin",seconds:2.4,y:.035}};var zu={id:"play",label:"Play",family:"media",keywords:["video","videos"],outline:[{arc:[.5,.5,.46,0,360],width:.045},{fill:[[.38,.28],[.38,.72],[.74,.5]],weight:1.4},{line:[[.38,.28],[.38,.72],[.74,.5],[.38,.28]],width:.02}],motion:{kind:"pulse",seconds:1.8,amount:.07}};var Ti=[.36,.7],M0=24;function b0(n,e){let[t,i]=we([0,0],1,M0);return[Ti[0]+n*t+e*i,Ti[1]+n*i-e*t]}var Xa=(n,e,t=1)=>({line:n.map(([i,s])=>b0(i,s)),width:e,weight:t,part:"tag"}),Gu=(n,e,t)=>Array.from({length:13},(i,s)=>{let[r,o]=we([0,0],1,e+(t-e)*s/12);return[r*.095,n-o*.08]}),Vu={id:"price-tag",label:"Price tag",family:"money",keywords:["price drop","discount","on sale","black friday","cyber monday"],weak:["price","prices","sale"],outline:[Xa([[-.1,-.12],[.1,-.12],[.24,.04],[.24,.6],[-.24,.6],[-.24,.04],[-.1,-.12]],.045),{arc:[...Ti,.045,0,360],width:.025,weight:1.3,part:"tag"},Xa([...Gu(.26,25,270),...Gu(.42,90,-155)],.045,1.7),Xa([[0,.13],[0,.55]],.028,1.2),{line:[Ti,[.4,.86],[.5,.95],[.6,.96],[.64,.89],[.58,.8],Ti],width:.018,weight:1.2,part:"tag"}],motion:{kind:"acts",seconds:3.6,acts:{tag:{turn:[[0,0],[.9,11],[2.7,-11],[3.6,0]],pivot:Ti}}}};var ls=.4,Hu={id:"printer",label:"Printer",family:"tools",keywords:["printer","printing"],weak:["print","printed"],except:["fine print","in print"],outline:[{line:Ge(.04,.26,.96,.68,.06),width:.045},{line:[[.24,.7],[.24,.96],[.76,.96],[.76,.7]],width:.035},{line:[[.17,ls],[.83,ls]],width:.04},{fill:Re(.84,.56,.035),weight:2.2},{line:[[.24,ls],[.24,.04],[.76,.04],[.76,ls]],width:.035,part:"sheet"},{line:[[.33,.27],[.67,.27]],width:.028,part:"sheet"},{line:[[.33,.16],[.57,.16]],width:.028,part:"sheet"}],motion:{kind:"acts",seconds:4,acts:{sheet:{high:[[.2,.1],[1.7,1],[2.8,1],[3.8,.1]],pivot:[.5,ls]}}}};var Wu={id:"question",label:"Question mark",family:"warning",keywords:["not sure","don't know","unclear"],weak:["question","questions"],evenAfterNo:!0,outline:[{arc:[.5,.7,.23,170,-62],width:.09},{line:[[.608,.497],[.5,.4],[.5,.29]],width:.09},{fill:Re(.5,.11,.065),weight:1.1}],motion:{kind:"rock",seconds:3.6,degrees:10}};var w0=[.3,.42,.54,.66].map((n,e)=>{let t=e%2?.28:.34;return{line:[[n,t],[n-.035,t-.12]],width:.035,weight:1.2,part:`drop${e+1}`}}),Xu={id:"raincloud",label:"Rain cloud",family:"weather",keywords:["rain","raining","storm","thunderstorm"],weak:["wet","cloudy"],outline:[...Mi(),...w0],motion:{kind:"fall",parts:["drop1","drop3","drop2","drop4"],seconds:1.9,distance:.15}};var qu=[.4,.86],A0=[.52,.335,.15].flatMap(n=>[[.19,n],[.37,n]]),Yu={id:"rf-433",label:"Radio remote",family:"home",keywords:["433 mhz","433mhz","rf remote","radio frequency"],weak:["rf"],outline:[{line:Ge(.06,.03,.5,.64,.07),width:.045},{line:[[.4,.65],qu],width:.035},{fill:Re(.4,.86,.045),weight:2},...A0.map(([n,e])=>({fill:Re(n,e,.055),weight:1.7})),...[.16,.3,.44].map((n,e)=>({arc:[...qu,n,-58,14],width:.042,weight:1.3,part:`arc${e+1}`}))],motion:{kind:"signal",parts:["arc1","arc2","arc3"],seconds:2.4,low:.12}};var Zu={id:"robot",label:"Robot",family:"tools",keywords:["ai","robot","robots"],weak:["assistant"],outline:[{line:Ge(.14,.08,.86,.68,.09),width:.045},{fill:Re(.35,.44,.07),weight:1.1},{fill:Re(.65,.44,.07),weight:1.1},{line:[[.36,.22],[.64,.22]],width:.035},{line:[[.04,.28],[.04,.48]],width:.05},{line:[[.96,.28],[.96,.48]],width:.05},{line:[[.5,.68],[.5,.82]],width:.035},{fill:Re(.5,.89,.065),weight:1.3,part:"antenna"}],motion:[{kind:"signal",parts:["antenna"],seconds:1.8,low:.1},{kind:"pulse",part:"antenna",centre:[.5,.89],seconds:1.8,amount:.15}]};var Ku=[[1.7,0],[2.3,.05],[2.9,.24],[3.5,.6],[4.1,1.02]],$u=[[2.3,1],[4.1,.4]],Ju=[0,1,2,3,4,5].map(n=>{let e=2+n*.28,t=`puff${n+1}`,i=n%2?.045:-.045,s=.02+n*.15,r={y:[[1.7,0],[e,s*.55],[e+.45,s]],x:[[e,0],[5.4,i]],wide:[[e,.6],[5.4,1.9-n*.12]],high:[[e,.6],[5.4,1.7-n*.12]],glow:[[1.2+n*.1,0],[e+.2,.9],[5.6,.55]],pivot:[.5,.2]};return{part:t,act:r}}),T0=n=>({...n,y:Ku,wide:$u,high:$u,pivot:[.5,.6]}),Qu={id:"rocket",label:"Rocket",family:"good news",keywords:["rocket","rockets","launch","launched"],outline:[...An([[.5,.98],[.42,.88],[.385,.76],[.385,.42],[.42,.32],[.5,.32]],{width:.03,part:"ship"}),...An([[.385,.54],[.28,.4],[.28,.28],[.4,.36]],{width:.028,part:"ship"}),{arc:[.5,.7,.055,0,360],width:.022,weight:1.3,part:"ship"},{line:[[.4,.8],[.6,.8]],width:.015,part:"ship"},{fill:[[.44,.3],[.56,.3],[.54,.2],[.5,.1],[.46,.2]],weight:2.2,part:"flame"},...Ju.map(({part:n})=>({fill:Re(.5,.2,.05),weight:2,part:n})),{line:[[.16,.06],[.84,.06]],width:.035,part:"pad"},{line:[[.76,.08],[.76,.8]],width:.025,weight:.7,part:"pad"},...[.62,.42].map(n=>({line:[[.76,n],[.66,n]],width:.018,weight:.8,part:"pad"}))],motion:{kind:"acts",seconds:5.6,once:!0,acts:{ship:T0({glow:[[3.5,1],[4.1,0]]}),flame:{y:Ku,wide:[[.5,.4],[1.6,1.1],[2.3,1.2],[4.1,.5]],high:[[.5,.15],[1.5,1],[2.4,1.7],[4.1,.6]],glow:[[.3,0],[.8,.8],[1.6,1],[3.5,1],[4.1,0]],pivot:[.5,.31]},...Object.fromEntries(Ju.map(({part:n,act:e})=>[n,e])),pad:{glow:[[2.4,1],[3.6,.3]]}}},scene:{seconds:5,once:!0}};var ju=[[.17,.27],[.5,.5],[.83,.73]].map(([n,e],t)=>{let i=`cone${t+1}`,s=(e-n)*.18,r=[[n-.06+s,.7],[e-.15,.09],[e+.15,.09],[n+.06+s,.7]],o={fill:[[n-.05,.9],[n+.05,.9],[n+.08+s,.74],[n-.08+s,.74]],weight:1.8};return{part:i,pieces:[o,...[{line:r,width:.024,weight:1.1,part:i},{fill:r,weight:.35,part:i},{arc:[e,.09,.15,0,360],ry:.045,width:.024,part:i}]]}}),ed={id:"scene",label:"Lighting scene",family:"home",keywords:["lighting scene","lighting scenes","light scene","light scenes"],weak:["scene"],except:["behind the scenes","behind the scene"],outline:[{line:[[.03,.94],[.97,.94]],width:.045},...ju.flatMap(({pieces:n})=>n)],motion:{kind:"signal",parts:ju.map(({part:n})=>n),seconds:3.2,low:.15}};var sd=4.4,td=[.29,.5],qa=[.44,.35],E0=[.72,.68],nd=(n,e,t)=>{let i=[[n,.02],[e,1],[3.7,1],[sd-.05,.02]];return{wide:i,high:i,glow:[[n,0],[n+.2,1],[3.7,1],[4.2,0]],pivot:t}},id=[[1.3,1],[1.6,1.07],[2.1,1]],rd={id:"shield",label:"Shield",family:"tools",keywords:["vpn","two-factor","2fa","authenticator","firewall"],weak:["protected"],outline:[...An([[.5,.97],[.4,.9],[.27,.86],[.1,.85],[.1,.52],[.14,.36],[.23,.22],[.35,.11],[.5,.03]],{width:.055,part:"shield"}),{line:[td,qa],width:.075,weight:1.6,part:"down"},{line:[qa,E0],width:.075,weight:1.6,part:"up"}],motion:{kind:"acts",seconds:sd,acts:{shield:{wide:id,high:id},down:nd(.2,.7,td),up:nd(.65,1.35,qa)}}};var Ya=[.5,.44],od=[175,132,90,48,5].map((n,e)=>({line:[we(Ya,.33,n),we(Ya,.48,n)],width:.055,weight:1.6,part:`ray${e+1}`})),ad={id:"siren",label:"Siren",family:"home",keywords:["alarm","alarms","alarm panel","siren","armed","disarmed"],except:["alarm clock","alarm clocks","set an alarm","set your alarm","set the alarm for","alarm for","alarms for","false alarm","false alarms","cause for alarm","armed with"],outline:[{line:Ge(.2,.03,.8,.17,.04),width:.045},{line:[[.28,.18],[.28,.44]],width:.045},{line:[[.72,.18],[.72,.44]],width:.045},{arc:[...Ya,.22,0,180],width:.045},{fill:Re(.5,.42,.085),weight:1.8},{line:[[.5,.33],[.5,.18]],width:.05},...od],motion:{kind:"signal",parts:od.map(({part:n})=>n),seconds:2.4,low:.15}};var R0=[.31,.405,.5,.595,.69].map(n=>({line:[[n,.76],[n,.85]],width:.034,weight:1.3})),Za=(n,e,t)=>({line:Array.from({length:17},(i,s)=>[n+.04*Math.sin(s/16*Math.PI*2.5),.04+s/16*e]),width:.034,weight:1.3,part:t}),ld={id:"smoke-detector",label:"Smoke detector",family:"home",keywords:["smoke detector","smoke detectors","smoke alarm","smoke alarms","carbon monoxide","carbon monoxide alarm"],weak:["smoke"],outline:[{line:[[.02,.97],[.98,.97]],width:.035},{line:[[.1,.94],[.12,.89],[.88,.89],[.9,.94]],width:.04},{line:[[.18,.88],[.21,.74],[.3,.67],[.42,.65],[.58,.65],[.7,.67],[.79,.74],[.82,.88]],width:.045},...R0,{fill:Re(.5,.605,.03),weight:2.4},Za(.32,.36,"wisp1"),Za(.5,.42,"wisp2"),Za(.68,.36,"wisp3")],motion:{kind:"fall",parts:["wisp2","wisp1","wisp3"],seconds:3,distance:-.11}};var C0=[0,1,2,3,4,5].flatMap(n=>{let e=90+n*60,t={line:[[.5,.5],we([.5,.5],.48,e)],width:.03},i=[[.2,.13],[.33,.12]].map(([s,r])=>{let o=we([.5,.5],s,e);return{line:[we(o,r,e+55),o,we(o,r,e-55)],width:.022}});return[t,...i]}),cd={id:"snowflake",label:"Snowflake",family:"weather",keywords:["snow","snowing","freezing","ice","icy"],weak:["cold","winter"],except:["break the ice","on ice","ice cream","ice maker","ice cube","ice cubes"],outline:C0,motion:{kind:"hands",pivot:[.5,.5],turns:{"":24}}};var hd={id:"speaker",label:"Speaker",family:"media",keywords:["speaker","speakers","media player"],weak:["volume"],outline:[{line:Ge(.2,.02,.8,.98,.06),width:.045},{arc:[.5,.79,.1,0,360],width:.032},{fill:Re(.5,.79,.035),weight:2},{arc:[.5,.36,.215,0,360],width:.03},{arc:[.5,.36,.145,0,360],width:.028,part:"cone"},{fill:Re(.5,.36,.07),weight:1.8,part:"cone"}],motion:{kind:"pulse",seconds:.9,amount:.14,part:"cone",centre:[.5,.36]}};var ud=Array.from({length:11},(n,e)=>we([.5,.47],e%2?.2:.5,90+e*36)),dd={id:"star",label:"Star",family:"good news",keywords:["rating","ratings","stars"],weak:["rated"],outline:[{line:ud,width:.055},{fill:ud,weight:.1}],motion:{kind:"hands",pivot:[.5,.47],turns:{"":16}}};var P0=Array.from({length:10},(n,e)=>({line:[we([.5,.5],.31,e*36),we([.5,.5],.46,e*36)],width:.04,part:"rays"})),fd={id:"sun",label:"Sun",family:"weather",keywords:["sunny","sunshine"],weak:["weather","forecast","clear"],outline:[{arc:[.5,.5,.21,0,360],width:.06,weight:1.3},...P0],motion:{kind:"pulse",part:"rays",seconds:2.4,amount:.07}};var I0=[18,54,90,126,162].map(n=>({line:[we([.5,.36],.31,n),we([.5,.36],.46,n)],width:.04,part:"sun"})),pd={id:"sunrise",label:"Sunrise",family:"time",keywords:["sunrise"],weak:["morning","today","early"],outline:[{arc:[.5,.36,.22,0,180],width:.055,weight:1.2,part:"sun"},...I0,{line:[[.02,.33],[.98,.33]],width:.035},{line:[[.18,.22],[.82,.22]],width:.03},{line:[[.34,.11],[.66,.11]],width:.03}],motion:{kind:"grow",parts:["sun"],base:.36,seconds:5}};var L0=3.2,lr=(n,e)=>[[.7,n],[.95,e],[2.2,e],[2.45,n]],md={id:"switch",label:"Light switch",family:"home",keywords:["light switch","light switches","wall switch","wall switches","smart switch","smart switches","switch is on","switch is off","switch is now on","switch is now off","switches are on","switches are off","switches are now on","switches are now off"],weak:["switch"],outline:[{line:Ge(.2,.03,.8,.97,.06),width:.045},{fill:Re(.5,.88,.025),weight:2},{fill:Re(.5,.12,.025),weight:2},{line:[[.35,.21],[.65,.21],[.65,.79],[.35,.79],[.35,.21]],width:.03},{fill:[[.39,.52],[.61,.52],[.61,.75],[.39,.75]],weight:1.5,part:"on"},{fill:[[.39,.25],[.61,.25],[.61,.48],[.39,.48]],weight:1.5,part:"off"}],motion:{kind:"acts",seconds:L0,acts:{on:{high:lr(1,.7),glow:lr(1,.15),pivot:[.5,.5]},off:{high:lr(.7,1),glow:lr(.15,1),pivot:[.5,.5]}}}};var $a=[.77,.58],_d=[[{line:Ge(.1,.52,.59,.75,.02),width:.018},...[.05,.1,.07,.14,.11].map((n,e)=>({line:[[.18+e*.083,.55],[.18+e*.083,.55+n]],width:.04,weight:1.4}))],[{line:Ge(.64,.52,.9,.75,.02),width:.018},{arc:[...$a,.09,180,0],width:.026,weight:1.3},{line:[$a,we($a,.075,55)],width:.02,weight:1.4}],...[.68,.39,.1].map(n=>[{fill:[[n,.25],[n+.22,.25],[n+.22,.47],[n,.47]],weight:.9}])],gd=_d.map((n,e)=>`tile${e+1}`),xd={id:"tablet",label:"Tablet",family:"home",keywords:["tablet","tablets","kiosk","wall tablet","dashboard","dashboards"],outline:[{line:Ge(.02,.17,.98,.83,.05),width:.045,weight:1.2},..._d.flatMap((n,e)=>n.map(t=>({...t,part:gd[e]})))],motion:{kind:"signal",parts:gd,seconds:4,low:.35}};var N0=[.46,.56,.66,.76,.86].map((n,e)=>({line:[[.68,n],[e%2?.76:.82,n]],width:.022})),[Ja,yd]=[.3,.68],vd={id:"thermometer",label:"Thermometer",family:"weather",keywords:["temperature","degrees","thermostat"],weak:["heat","cooling","warm"],outline:[{arc:[.48,.2,.18,124,416],width:.035},{arc:[.48,.88,.1,0,180],width:.035},{line:[[.38,.88],[.38,.35]],width:.035},{line:[[.58,.88],[.58,.35]],width:.035},{fill:Re(.48,.2,.11)},...N0,{fill:[[.45,Ja],[.45,yd],[.51,yd],[.51,Ja]],weight:1.5,part:"level"}],motion:{kind:"acts",seconds:4.4,acts:{level:{high:[[.2,.3],[2,1],[2.6,1],[4.2,.3]],pivot:[.48,Ja]}}}};var cr=[[.68,.34],[.92,.5],[.9,.14]],Sd={id:"thread",label:"Thread",family:"home",keywords:["thread border router","thread network","thread devices","over thread"],weak:["thread"],outline:[{line:Ge(.03,.82,.53,.95,.03),width:.035},{line:Ge(.03,.05,.53,.18,.03),width:.035},{line:[[.1,.8],[.08,.5],[.1,.2]],width:.03},{line:[[.46,.8],[.48,.5],[.46,.2]],width:.03},...[.68,.56,.44,.32].map(n=>({line:[[.09,n-.03],[.47,n+.05]],width:.026})),{line:[[.47,.62],[.53,.66],[.59,.66],[.63,.61],[.63,.54],[.61,.47],[.62,.4],cr[0]],width:.026},{line:[...cr,cr[0]],width:.022},...cr.map(([n,e],t)=>({fill:Re(n,e,.065),weight:2.2,part:`node${t+1}`}))],motion:{kind:"signal",parts:["node1","node2","node3"],seconds:3,low:.25}};var Md={id:"trophy",label:"Trophy",family:"good news",keywords:["won","winner","champion","new record"],weak:["win","record"],except:["record high","record highs","record low","record lows","new record high","new record low"],outline:[{line:[[.24,.93],[.76,.93]],width:.045},{arc:[.5,.93,.26,180,360],ry:.5,width:.045},...An([[.25,.85],[.08,.85],[.07,.72],[.14,.61],[.29,.58]],{width:.035}),{line:[[.5,.43],[.5,.22]],width:.07},{line:[[.34,.2],[.66,.2]],width:.035},{line:[[.27,.07],[.27,.13],[.73,.13],[.73,.07],[.27,.07]],width:.03}],motion:{kind:"sway",seconds:7,degrees:28}};var bd={id:"tv",label:"Television",family:"media",keywords:["tv","television","movie","episode"],weak:["show"],outline:[{line:Ge(.02,.2,.98,.76,.05),width:.045},{line:Ge(.1,.27,.9,.69,.04),width:.018,weight:.7},{line:[[.3,.98],[.5,.78],[.7,.98]],width:.03},{line:[[.36,.18],[.28,.05]],width:.04},{line:[[.64,.18],[.72,.05]],width:.04},{line:[[.22,.05],[.78,.05]],width:.03}],motion:{kind:"pulse",seconds:2.4,amount:.05}};var D0=[-5,45,95].map(n=>({line:[[.84,.78],we([.84,.78],.12,n)],width:.024})),wd={id:"vacuum",label:"Robot vacuum",family:"home",keywords:["vacuum","vacuuming","robot vacuum"],outline:[{arc:[.5,.47,.4,0,360],width:.045},{arc:[.5,.47,.475,55,150],width:.05,weight:1.2},{arc:[.5,.4,.14,0,360],width:.032},{fill:Re(.5,.4,.05),weight:1.8},{line:[[.17,.68],[.83,.68]],width:.03},...D0],motion:[{kind:"rock",seconds:5,degrees:38},{kind:"bob",seconds:3.4,x:.05}]};var hr=[.5,.74],Ad={id:"valve",label:"Valve",family:"home",keywords:["valve","valves","shutoff","water main","water valve"],outline:[{line:[[.09,.32],[.32,.32],[.4,.42],[.6,.42],[.68,.32],[.91,.32]],width:.04},{line:[[.09,.12],[.32,.12],[.4,.03],[.6,.03],[.68,.12],[.91,.12]],width:.04},{line:[[.05,.04],[.05,.4]],width:.06},{line:[[.95,.04],[.95,.4]],width:.06},{line:[[.5,.43],[.5,.5]],width:.07},{arc:[...hr,.22,0,360],width:.05,part:"wheel"},...[0,60,120].map(n=>({line:[we(hr,.2,n),we(hr,.2,n+180)],width:.03,part:"wheel"})),{fill:Re(.5,.74,.055),weight:1.8,part:"wheel"}],motion:{kind:"acts",seconds:5,acts:{wheel:{turn:[[.2,0],[2,-200],[2.7,-200],[4.6,0]],pivot:hr}}}};var Td={id:"warning",label:"Warning",family:"warning",urgent:!0,keywords:["error","errors","failed","failure","failures","warning","warnings"],weak:["problem","problems"],except:["error on my part","fair warning","failed to find"],outline:[{line:[[.5,.93],[.03,.1],[.97,.1],[.5,.93]],width:.05},{line:[[.5,.66],[.5,.36]],width:.075,weight:1.8},{arc:[.5,.23,.022,0,360],width:.045,weight:2.4}],motion:{kind:"flash",seconds:1.4,low:.25},tint:[255,170,60]};var Ed={id:"wifi",label:"Wifi",family:"tools",keywords:["wifi","wi-fi","network","internet","router"],weak:["connection","online"],outline:[{fill:Re(.5,.17,.06),weight:1.2,part:"dot"},{arc:[.5,.17,.25,45,135],width:.055,weight:1.2,part:"arc1"},{arc:[.5,.17,.45,45,135],width:.055,weight:1.2,part:"arc2"},{arc:[.5,.17,.65,45,135],width:.055,weight:1.2,part:"arc3"}],motion:{kind:"signal",parts:["dot","arc1","arc2","arc3"],seconds:2.8,low:.3}};var Rd={id:"wrench",label:"Wrench",family:"tools",keywords:["wrench","repair","repairs"],weak:["tools"],outline:[{arc:[.74,.74,.22,85,365],width:.04},{line:[[.759,.959],[.72,.8],[.8,.72],[.959,.759]],width:.04},{line:[[.53,.64],[.2,.31]],width:.035},{line:[[.64,.53],[.31,.2]],width:.035},{arc:[.19,.19,.16,0,360],width:.04},{arc:[.19,.19,.07,0,360],width:.03}],motion:{kind:"rock",seconds:2.6,degrees:24}};var U0=[.62,.42],Cd=[{base:[.57,.57],turn:118},{base:[.65,.58],turn:82}],F0=([n,e],t)=>Array.from({length:25},(i,s)=>{let r=Math.PI+s/24*Math.PI*2,[o,a]=[.18*(1+Math.cos(r)),.085*Math.sin(r)],[l,c]=[Math.cos(t*Math.PI/180),Math.sin(t*Math.PI/180)];return[n+o*l-a*c,e+o*c+a*l]}),Ka=(n,e,t=1)=>({line:n,width:e,weight:t,part:"bee"}),Pd={id:"zigbee",label:"Zigbee",family:"home",keywords:["zigbee"],outline:[{arc:[...U0,.23,0,360],ry:.16,width:.04,part:"bee"},...[.5,.6,.7].map(n=>Ka([[n,.56],[n+.025,.42],[n,.28]],.045,1.2)),{fill:Re(.885,.46,.075),weight:1.8,part:"bee"},Ka([[.9,.53],[.93,.62],[.98,.64]],.018),Ka([[.39,.42],[.32,.4]],.03),...Cd.map(({base:n,turn:e},t)=>({line:F0(n,e),width:.028,part:`wing${t+1}`})),{line:[[.02,.06],[.07,.32],[.14,.08],[.2,.35],[.27,.13],[.31,.32]],width:.032}],motion:[{kind:"acts",seconds:.6,acts:Object.fromEntries(Cd.map(({base:n},e)=>[`wing${e+1}`,{high:[[0,1],[.3,.5],[.6,1]],pivot:n}]))},...["bee","wing1","wing2"].map(n=>({kind:"bob",seconds:2.4,y:.035,part:n}))]};var si=[Cu,Vu,Sh,Rh,mh,ou,pd,Mu,fd,Xu,cd,vd,au,xd,ph,xu,gh,Gh,md,Nh,Ru,Wh,hd,wd,sh,Ad,$h,ad,bu,Fh,ld,lu,kh,ed,Zh,Rd,Qh,Lh,fh,Hu,nh,Ed,rd,cu,Zu,Vh,Bu,zu,Eh,bd,Au,vu,bh,Jh,Kc,jc,yu,Dh,Ch,lh,Pd,oh,Sd,Yu,wh,Md,dd,ru,Td,Wu,_h,zh,ku,Qu,Du,Ih,qh,eu,_u,hh,iu];var Id=2400/24e3*1e3,O0=3,B0=10,k0=1e4,z0=1e4,G0=3e3,V0=.1;function Dd(){return window.isSecureContext?navigator.mediaDevices?null:"no_mic_api":"insecure"}var Ei=class extends Error{constructor(t){super(t);this.code=t}code};function H0(n){let e=n?.name;return e==="NotAllowedError"||e==="SecurityError"?new Ei("mic_refused"):new Ei(e==="NotFoundError"?"no_mic":"mic_failed")}function Qa(n){let e=n?.code??n;return e===3?"connection_lost":e==="unknown_command"?"not_configured":typeof e=="string"?e:"failed"}var Ud=n=>btoa(String.fromCharCode(...new Uint8Array(n))),W0=n=>Uint8Array.from(atob(n),e=>e.charCodeAt(0)).buffer,X0=Ud(new ArrayBuffer(2400*2));function Fd(n){let e=new Float32Array(n.fftSize);return()=>(n.getFloatTimeDomainData(e),Math.sqrt(e.reduce((t,i)=>t+i*i,0)/e.length))}async function q0(n){let e,t=new Promise(i=>e=setTimeout(i,G0));if(await Promise.race([n.resume().catch(()=>{}),t]),clearTimeout(e),n.state!=="running")throw new Ei("audio_blocked")}async function Y0(n,e,t){let i=Ra();try{await n.audioWorklet.addModule(i)}finally{URL.revokeObjectURL(i)}let s=n.createMediaStreamSource(e),r=n.createAnalyser(),o=new AudioWorkletNode(n,"mic");return o.port.onmessage=({data:a})=>t(a),s.connect(r),s.connect(o).connect(n.destination),Fd(r)}function Z0(n,e){let t=n.createAnalyser();t.connect(n.destination);let i=new Set,s=0;return{level:Fd(t),get busy(){return i.size>0},add(r){let o=n.createBuffer(1,r.length,24e3);o.copyToChannel(r,0);let a=n.createBufferSource();a.buffer=o,a.connect(t),a.onended=()=>{i.delete(a),i.size||e()};let l=s>n.currentTime?s:n.currentTime+V0;return a.start(l),i.add(a),s=l+o.duration,{at:l,seconds:o.duration}},clear(){for(let r of i)r.onended=null,r.stop();i.clear(),s=0}}}async function Od({connection:n},e,t){let i={type:"constellation/call"},s,r,o,a,l=!1,c=!1,h,m=0,u=0,f=0;function g(R){m=performance.now();try{n.sendMessage({type:"constellation/audio",call:i.id,data:R})}catch{C()}}function x(){let R=performance.now()-m;if(R>k0)return I("no_audio");if(performance.now()-f>z0)return I("mic_lost");if(u+=1,!(u<O0))for(let G=Math.min(B0,Math.floor(R/Id));G>0&&!l;G--)g(X0)}function d(R){!c||l||(u=0,f=performance.now(),g(Ud(R)))}let p=Wc(R=>R&&e.onState(R)),S=!1,T=!1,b=()=>p.setSpeaking(S||!!a?.busy),A=Jc(si),M=qc({now:()=>o?.currentTime??0,show:({id:R,off:G})=>{G||e.onShape(R)}}),_=0;function w(){M.between&&(A.clear(),_=0,M.begin())}let O=R=>R.filter(({strong:G})=>G).forEach(G=>M.add(G,G.at));function P(R){R!=="connecting"&&(c||(c=!0,m=f=performance.now(),h=setInterval(x,Id),p.live()),T=R==="working",T&&p.setWorking(!0),p.setHearing(R==="hearing"),T||p.setWorking(!1))}function D(R){switch(R.type){case"state":return P(R.state);case"audio":{let G=Hc(W0(R.data));if(!G.length||!a)return;w();let{at:B,seconds:X}=a.add(G);return M.sound(B,X),S=!0,b()}case"words":return w(),_+=R.text.length,M.text(R.text.length),O(A.push(R.text)),e.onWords(R.text);case"reply_end":return M.between||(O(A.flush()),M.complete(_),M.finish()),S=!1,b();case"interrupt":return a?.clear(),M.clear(),A.clear(),T||p.setHearing(!0),S=!1,b();case"ended":return I(R.reason)}}let k=()=>I("user"),C=()=>I("connection_lost"),N=()=>I("mic_lost");function z(){for(let R of r?.getTracks()??[])R.stop();s?.().catch(()=>{}),r=s=void 0}function I(R){l||(l=!0,z(),clearInterval(h),n.removeEventListener("disconnected",C),t?.removeEventListener("abort",k),M.clear(),a?.clear(),o&&(o.onstatechange=null,o.close().catch(()=>{})),p.end(),e.onMeters(null),e.onShape(null),e.onEnded(R))}try{if(n.addEventListener("disconnected",C),t?.addEventListener("abort",k),p.start(),!n.connected)throw new Ei("connection_lost");let R=o=new AudioContext;R.resume().catch(()=>{});let G={echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0,channelCount:1};r=await navigator.mediaDevices.getUserMedia({audio:G}).catch(B=>{throw H0(B)});for(let B of r.getTracks())B.addEventListener("ended",N),B.readyState==="ended"&&N();if(l||await q0(R),!l){let B=await Y0(R,r,d);if(!l){a=Z0(R,b),R.onstatechange=()=>{R.state!=="running"&&R.resume().catch(()=>{})},e.onMeters({voice:a.level,mic:B});let X=ee=>{if(!l)try{D(ee)}catch{I("failed")}};s=await n.subscribeMessage(X,i,{resubscribe:!1}),typeof i.id!="number"&&I("incompatible")}}}catch(R){I(Qa(R))}return l&&z(),k}var ri=["off","low","medium","high"],Bd={low:{shape:-28,call:-20},medium:{shape:-22,call:-16},high:{shape:-14,call:-12}},$0=-4,ja=n=>10**(n/20),kd={money:{pair:[523.25,659.26],level:1},time:{pair:[440,587.33],level:1},weather:{pair:[554.37,698.46],level:.9},home:{pair:[349.23,523.25],level:1},tools:{pair:[392,493.88],level:1},mail:{pair:[587.33,739.99],level:.9},media:{pair:[466.16,698.46],level:.9},data:{pair:[493.88,739.99],level:.9},"good news":{pair:[523.25,783.99],level:.9},warning:{pair:[293.66,349.23],level:.6},travel:{pair:[392,587.33],level:1}},J0={enter:{air:{from:300,to:1500,seconds:.9,attack:.5,peak:.75},notes:{starts:[.15,.4],seconds:.8,attack:.08,peak:.56}},morph:{air:{from:450,to:1100,seconds:.55,attack:.25,peak:.55},notes:{starts:[.05,.2],seconds:.5,attack:.06,peak:.45}},exit:{air:{from:1200,to:280,seconds:.8,attack:.15,peak:1.6}}},K0={starts:[0,.16],seconds:.5,attack:.03,peak:.7},Q0={ready:[523.25,783.99],ended:[783.99,523.25]},el=.08,j0=2,zd=.05,eg=.8,tg=2.5,ng=2,ig=800,Gd="constellation-sounds";function Vd(n){function e(){try{return n.storage?.getItem(Gd)??null}catch{return null}}function t(I){try{n.storage?.setItem(Gd,I)}catch{}}let i=e(),s=ri.find(I=>I===i)??"medium",r=!1,o=!1,a=!1,l=null,c=null,h,m=[],u=[],f=Bd[s==="off"?"medium":s],g=()=>ja(f.shape+(a?$0:0));function x(){for(let I of[l,c])I?.shapes.gain.setTargetAtTime(g(),I.context.currentTime,zd),I?.calls.gain.setTargetAtTime(ja(f.call),I.context.currentTime,zd)}function d(I){r!==I&&(r=I,n.onBlocked?.(I))}function p(I){let R=X=>{let ee=I.createGain();return ee.gain.value=X,ee.connect(I.destination),ee},G=I.createBuffer(1,ng*I.sampleRate,I.sampleRate),B=G.getChannelData(0);for(let X=0;X<B.length;X++)B[X]=Math.random()*2-1;return{context:I,shapes:R(g()),calls:R(ja(f.call)),noise:G,asleep:!1}}let S=0;function T(I=()=>{}){if(s==="off"||!o)return;if(l?.context.state==="running")return I(l);try{c??=p(n.makeContext())}catch{return}let R=c;if(clearTimeout(h),R.context.state==="running"&&!R.asleep)return I(R);let G=++S,B=!1,X=()=>{if(R.context.state==="running"){if(clearTimeout(ee),R.asleep=!1,d(!1),B||s==="off")return k(R);I(R)}},ee=setTimeout(()=>{B=!0,s!=="off"&&G===S&&R.context.state!=="running"&&d(!0)},ig),re=R.context.resume();R.context.state==="running"?X():re.then(X).catch(()=>{})}function b(I,R,G,B,X){let ee=I.createGain();return ee.gain.setValueAtTime(0,R),ee.gain.linearRampToValueAtTime(X,R+B),ee.gain.linearRampToValueAtTime(X*.3,R+B+(G-B)*.5),ee.gain.linearRampToValueAtTime(0,R+G),ee}function A(I,R,G,B){let X=I.createBiquadFilter();return X.type=R,X.frequency.value=G,X.Q.value=B,X}function M({context:I,noise:R},G,B){let X=I.currentTime,ee=I.createBufferSource();ee.buffer=R,ee.loop=!0;let re=A(I,"bandpass",B.from,eg);re.frequency.setValueAtTime(B.from,X),re.frequency.exponentialRampToValueAtTime(B.to,X+B.seconds),ee.connect(re).connect(b(I,X,B.seconds,B.attack,B.peak)).connect(G.out),w(G,ee,X,X+B.seconds)}function _({context:I},R,G,B,X=1){G.forEach((ee,re)=>{let Pe=I.currentTime+B.starts[re],V=I.createOscillator();V.type="triangle",V.frequency.value=ee,V.connect(A(I,"lowpass",ee*tg,.5)).connect(b(I,Pe,B.seconds,B.attack,B.peak*X)).connect(R.out),w(R,V,Pe,Pe+B.seconds)})}function w(I,R,G,B){R.start(G),R.stop(B+.02),I.sources.push(R),I.ends=Math.max(I.ends,B)}function O({context:I},R){let G=I.createGain();return G.connect(R),{out:G,sources:[],ends:0,fading:!1}}function P(I){if(I.fading)return;I.fading=!0;let R=I.out.context.currentTime;I.out.gain.setValueAtTime(1,R),I.out.gain.linearRampToValueAtTime(0,R+el),I.ends=Math.min(I.ends,R+el);for(let G of I.sources)G.stop(R+el+.02)}let D=I=>I.filter(({out:R,ends:G})=>G>R.context.currentTime);function k(I){if(I!==c)return;let{context:R}=I,G=Math.max(R.currentTime,...[...D(m),...D(u)].filter(({out:B})=>B.context===R).map(B=>B.ends));clearTimeout(h),h=setTimeout(()=>{I.asleep=!0,R.suspend().catch(()=>{})},(G-R.currentTime+.5)*1e3)}function C(I,R,G){if(m=D(m),m.length>=j0)return;for(let re of m)P(re);let B=O(I,I.shapes),{air:X,notes:ee}=J0[R];M(I,B,X),ee&&G&&_(I,B,kd[G].pair,ee,kd[G].level),m.push(B),k(I)}function N(){for(let I of[...D(m),...D(u)])P(I)}function z(I){if(s=I,t(I),N(),I==="off")return d(!1);f=Bd[I],x(),T(R=>C(R,"enter","home"))}return{get volume(){return s},cycle:()=>z(ri[(ri.indexOf(s)+1)%ri.length]),allow(){o&&!r&&c&&(c.asleep||c.context.state==="running")||(o=!0,T(k))},hush:N,hushShapes(){for(let I of D(m))P(I)},share(I){N(),l=I&&p(I)},setVoice(I){a=I,x()},shape(I,R){!n.hidden()&&!n.still()&&T(G=>C(G,I,R))},call(I){n.hidden()||T(R=>{let G=O(R,R.calls);_(R,G,Q0[I],K0),u=[...D(u),G],k(R)})}}}var Hd={connecting:"Connecting",ready:"Connected, start talking",hearing:"Listening",thinking:"Thinking",speaking:"Speaking",working:"Working"},oi={name:"Constellation",description:"Talk to your home",idle:"Tap to talk",start:"Start a call",end:"End the call"},Wd="https://github.com/ajachierno/ha-constellation",Xd=`${Wd}#readme`,qd={integrations:{label:"Open the integrations page",href:"/config/integrations/dashboard",inside:!0},settings:{label:"Open the Constellation settings",href:"/config/integrations/integration/constellation",inside:!0},microphone:{label:"How to fix this",href:`${Wd}#microphone`,inside:!1}},zn={not_configured:{text:"Constellation is not set up",link:"integrations"},not_allowed:{text:"Calls are limited to administrators"},insecure:{text:"The microphone needs a secure (https) connection",link:"microphone"},no_mic_api:{text:"This browser has no microphone access",link:"microphone"},mic_refused:{text:"Microphone access was refused",link:"microphone"},no_mic:{text:"No microphone was found. Connect one and try again."},mic_failed:{text:"The microphone could not be started. Close other apps that use it and try again."},audio_blocked:{text:"The browser did not let the sound start. Tap to try again."},too_many_requests:{text:"The last call started only just now. Try again in a moment."},max_length:{text:"The call reached the longest time allowed. Tap to start another."},silence:{text:"Nobody spoke for a while, so the call ended. Tap to start another."},daily_limit:{text:"The call minutes for today are used up. Try again tomorrow, or ask an administrator to raise the limit."},key_rejected:{text:"OpenRouter did not accept the saved key. An administrator has to enter a new one.",link:"settings"},no_realtime_access:{text:"The OpenRouter key has no access to live voice models. An administrator has to enter one that does.",link:"settings"},no_balance:{text:"The OpenRouter account is out of credit. Add credit at openrouter.ai and try again."},unreachable:{text:"Home Assistant could not get through to OpenRouter. Check the internet connection, or try again later."},upstream_closed:{text:"OpenRouter ended the call. Tap to start another."},stopped:{text:"Home Assistant stopped the call. Try again in a moment."},replaced:{text:"Another call started on this screen, so this one ended."},no_audio:{text:"No sound came from this device for a while. Keep the page open during a call, and tap to try again."},mic_lost:{text:"The microphone stopped working. Check it, then tap to try again."},incompatible:{text:"This version of Constellation does not work with this version of Home Assistant. Update Constellation."},connection_lost:{text:"The connection to Home Assistant was lost. Try again once it is back."},failed:{text:"Something went wrong with the call. Tap to try again."},broken:{text:"Something went wrong in this card. Reload the page to try again."}},Yd=n=>Object.hasOwn(zn,n)&&zn[n]||zn.failed,ai={title:"Title",accent:"Colour of the sphere",size:"Size",shapes:"Form shapes from the words of a reply",sounds:"Sounds",sizes:{small:"Small",medium:"Medium",large:"Large"},volumes:{off:"Off",low:"Low",medium:"Medium",high:"High"},accentByName:"The visual editor only takes a colour as red, green and blue. Use the code editor for any other.",notOneOf:(n,e)=>`"${n}" has to be one of: ${e.join(", ")}`};var cs={small:{height:150,units:4,rows:3},medium:{height:230,units:6,rows:4},large:{height:340,units:8,rows:6}};function Zd({size:n,sounds:e}){let t=Object.keys(cs);if(n!==void 0&&!t.includes(n))throw new Error(ai.notOneOf("size",t));if(e!==void 0&&!ri.includes(e))throw new Error(ai.notOneOf("sounds",ri))}function $d(){let n=e=>({select:{mode:"dropdown",options:Object.entries(e).map(([t,i])=>({value:t,label:i}))}});return{schema:[{name:"title",selector:{text:{}}},{name:"accent",selector:{color_rgb:{}}},{name:"size",default:"medium",selector:n(ai.sizes)},{name:"shapes",default:!0,selector:{boolean:{}}},{name:"sounds",default:"low",selector:n(ai.volumes)}],computeLabel:({name:e})=>ai[e],assertConfig({accent:e}){if(typeof e=="string")throw new Error(ai.accentByName)}}}var Rf=0,Pl=1,Cf=2;var Us=1,Pf=2,Ki=3,Kn=0,Bt=1,vn=2,pi=0,Qi=1,Fs=2,Il=3,Ll=4,If=5;var mi=100,Lf=101,Nf=102,Df=103,Uf=104,Ff=200,Of=201,Bf=202,kf=203,Nl=204,Dl=205,zf=206,Gf=207,Vf=208,Hf=209,Wf=210,Xf=211,qf=212,Yf=213,Zf=214,Vr=0,Hr=1,Wr=2,Vi=3,Xr=4,qr=5,Yr=6,Zr=7,Ul=0,$f=1,Jf=2,Sn=0,Fl=1,Ol=2,Bl=3,kl=4,zl=5,Gl=6,Vl=7;var Hl=300,Fn=301,Qn=302,Os=303,Bs=304,$r=1e3,pn=1001,Jr=1002,mt=1003,Ao=1004;var Wl=1005;var Ot=1006,Kf=1007;var gi=1008;var Yt=1009,Xl=1010,ql=1011,ji=1012,To=1013,ln=1014,Qt=1015,cn=1016,Eo=1017,Ro=1018,_i=1020,Yl=35902,Zl=35899,$l=1021,Jl=1022,hn=1023,gn=1026,Mn=1027,Kl=1028,Co=1029,jn=1030,Po=1031;var Io=1033,ks=33776,zs=33777,Gs=33778,Vs=33779,Lo=35840,No=35841,Do=35842,Uo=35843,Fo=36196,Oo=37492,Bo=37496,ko=37488,zo=37489,Hs=37490,Go=37491,Vo=37808,Ho=37809,Wo=37810,Xo=37811,qo=37812,Yo=37813,Zo=37814,$o=37815,Jo=37816,Ko=37817,Qo=37818,jo=37819,ea=37820,ta=37821,na=36492,ia=36494,sa=36495,ra=36283,oa=36284,Ws=36285,aa=36286;var _s=2300,Kr=2301,zr=2302,bl=2303,wl=2400,Al=2401,Tl=2402;var Qf=3200;var Ql=0,jf=1,On="",Wt="srgb",xs="srgb-linear",ys="linear",st="srgb";var Gr=7680;var ep=519,tp=512,np=513,ip=514,jl=515,sp=516,rp=517,ec=518,tc=519,op=35044,xi=35048;var nc="300 es",$t=2e3,vs=2001;function sg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var rg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(rg.Float16Array=Float16Array);function og(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ss(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ap(){let n=Ss("canvas");return n.style.display="block",n}var Jd={},Hi=null;function ic(...n){let e="THREE."+n.shift();Hi?Hi("log",e,...n):console.log(e,...n)}function lp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ne(...n){n=lp(n);let e="THREE."+n.shift();if(Hi)Hi("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Oe(...n){n=lp(n);let e="THREE."+n.shift();if(Hi)Hi("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function mn(...n){let e=n.join(" ");e in Jd||(Jd[e]=!0,Ne(...n))}function cp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var hp={[Vr]:Vr,[Wr]:Yr,[Xr]:Xr,[Vi]:qr,[Hr]:Hr,[Yr]:Wr,[Zr]:Zr,[qr]:Vi},_n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kd=1234567,ms=Math.PI/180,Wi=180/Math.PI;function es(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function sc(n,e){return(n%e+e)%e}function ag(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function lg(n,e,t){return n!==e?(t-n)/(e-n):0}function gs(n,e,t){return(1-t)*n+t*e}function cg(n,e,t,i){return gs(n,e,1-Math.exp(-t*i))}function hg(n,e=1){return e-Math.abs(sc(n,e*2)-e)}function ug(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function dg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function fg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function pg(n,e){return n+Math.random()*(e-n)}function mg(n){return n*(.5-Math.random())}function gg(n){n!==void 0&&(Kd=n);let e=Kd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _g(n){return n*ms}function xg(n){return n*Wi}function yg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function vg(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Xs(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Sg(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),m=r((e-i)/2),u=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*m,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*m,a*c);break;case"ZXZ":n.set(l*m,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function up(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function dp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var oc={DEG2RAD:ms,RAD2DEG:Wi,generateUUID:es,clamp:Ze,euclideanModulo:sc,mapLinear:ag,inverseLerp:lg,lerp:gs,damp:cg,pingpong:hg,smoothstep:ug,smootherstep:dg,randInt:fg,randFloat:pg,randFloatSpread:mg,seededRandom:gg,degToRad:_g,radToDeg:xg,isPowerOfTwo:yg,ceilPowerOfTwo:vg,floorPowerOfTwo:Xs,setQuaternionFromProperEuler:Sg,normalize:dp,denormalize:up},Ke=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],m=i[s+3],u=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(m!==x||l!==u||c!==f||h!==g){let d=l*u+c*f+h*g+m*x;d<0&&(u=-u,f=-f,g=-g,x=-x,d=-d);let p=1-a;if(d<.9995){let S=Math.acos(d),T=Math.sin(S);p=Math.sin(p*S)/T,a=Math.sin(a*S)/T,l=l*p+u*a,c=c*p+f*a,h=h*p+g*a,m=m*p+x*a}else{l=l*p+u*a,c=c*p+f*a,h=h*p+g*a,m=m*p+x*a;let S=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=S,c*=S,h*=S,m*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],m=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*m+l*f-c*u,e[t+1]=l*g+h*u+c*m-a*f,e[t+2]=c*g+h*f+a*u-l*m,e[t+3]=h*g-a*m-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),m=a(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*m+c*f*g,this._y=c*f*m-u*h*g,this._z=c*h*g+u*f*m,this._w=c*h*m-u*f*g;break;case"YXZ":this._x=u*h*m+c*f*g,this._y=c*f*m-u*h*g,this._z=c*h*g-u*f*m,this._w=c*h*m+u*f*g;break;case"ZXY":this._x=u*h*m-c*f*g,this._y=c*f*m+u*h*g,this._z=c*h*g+u*f*m,this._w=c*h*m-u*f*g;break;case"ZYX":this._x=u*h*m-c*f*g,this._y=c*f*m+u*h*g,this._z=c*h*g-u*f*m,this._w=c*h*m+u*f*g;break;case"YZX":this._x=u*h*m+c*f*g,this._y=c*f*m+u*h*g,this._z=c*h*g-u*f*m,this._w=c*h*m-u*f*g;break;case"XZY":this._x=u*h*m-c*f*g,this._y=c*f*m-u*h*g,this._z=c*h*g+u*f*m,this._w=c*h*m+u*f*g;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],m=t[10],u=i+a+m;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>m){let f=2*Math.sqrt(1+i-a-m);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>m){let f=2*Math.sqrt(1+a-i-m);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+m-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),m=2*(r*i-o*t);return this.x=t+l*c+o*m-a*h,this.y=i+l*h+a*c-r*m,this.z=s+l*m+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return tl.copy(this).projectOnVector(e),this.sub(tl)}reflect(e){return this.sub(tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new Y,Qd=new xn,Ve=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],m=i[7],u=i[2],f=i[5],g=i[8],x=s[0],d=s[3],p=s[6],S=s[1],T=s[4],b=s[7],A=s[2],M=s[5],_=s[8];return r[0]=o*x+a*S+l*A,r[3]=o*d+a*T+l*M,r[6]=o*p+a*b+l*_,r[1]=c*x+h*S+m*A,r[4]=c*d+h*T+m*M,r[7]=c*p+h*b+m*_,r[2]=u*x+f*S+g*A,r[5]=u*d+f*T+g*M,r[8]=u*p+f*b+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],m=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=t*m+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=m*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nl.makeScale(e,t)),this}rotate(e){return mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nl.makeRotation(-e)),this}translate(e,t){return mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nl=new Ve,jd=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ef=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mg(){let n={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===st&&(s.r=Nn(s.r),s.g=Nn(s.g),s.b=Nn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===st&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?ys:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xs]:{primaries:e,whitePoint:i,transfer:ys,toXYZ:jd,fromXYZ:ef,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:i,transfer:st,toXYZ:jd,fromXYZ:ef,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),n}var Je=Mg();function Nn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ri,Qr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ri===void 0&&(Ri=Ss("canvas")),Ri.width=e.width,Ri.height=e.height;let s=Ri.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ri}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ss("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Nn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Nn(t[i]/255)*255):t[i]=Nn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bg=0,Xi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(il(s[o].image)):r.push(il(s[o]))}else r=il(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function il(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var wg=0,sl=new Y,zt=class n extends _n{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=pn,s=pn,r=Ot,o=gi,a=hn,l=Yt,c=n.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=es(),this.name="",this.source=new Xi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sl).x}get height(){return this.source.getSize(sl).y}get depth(){return this.source.getSize(sl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $r:e.x=e.x-Math.floor(e.x);break;case pn:e.x=e.x<0?0:1;break;case Jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $r:e.y=e.y-Math.floor(e.y);break;case pn:e.y=e.y<0?0:1;break;case Jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Hl;zt.DEFAULT_ANISOTROPY=1;var dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],m=l[8],u=l[1],f=l[5],g=l[9],x=l[2],d=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(m-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(m+x)<.1&&Math.abs(g+d)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,b=(f+1)/2,A=(p+1)/2,M=(h+u)/4,_=(m+x)/4,w=(g+d)/4;return T>b&&T>A?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=M/i,r=_/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=w/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=_/r,s=w/r),this.set(i,s,r,t),this}let S=Math.sqrt((d-g)*(d-g)+(m-x)*(m-x)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(d-g)/S,this.y=(m-x)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jr=class extends _n{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new zt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends jr{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ms=class extends zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var eo=class extends zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ft=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,h,m,u,f,g,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,m,u,f,g,x,d)}set(e,t,i,s,r,o,a,l,c,h,m,u,f,g,x,d){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=m,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ci.setFromMatrixColumn(e,0).length(),r=1/Ci.setFromMatrixColumn(e,1).length(),o=1/Ci.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*m,g=a*h,x=a*m;t[0]=l*h,t[4]=-l*m,t[8]=c,t[1]=f+g*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*m,g=c*h,x=c*m;t[0]=u+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*m,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*m,g=c*h,x=c*m;t[0]=u-x*a,t[4]=-o*m,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*m,g=a*h,x=a*m;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+x,t[1]=l*m,t[5]=x*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-u*m,t[8]=g*m+f,t[1]=m,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*m+g,t[10]=u-x*m}else if(e.order==="XZY"){let u=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-m,t[8]=c*h,t[1]=u*m+x,t[5]=o*h,t[9]=f*m-g,t[2]=g*m-f,t[6]=a*h,t[10]=x*m+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ag,e,Tg)}lookAt(e,t,i){let s=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Gn.crossVectors(i,Vt),Gn.lengthSq()===0&&(Math.abs(i.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Gn.crossVectors(i,Vt)),Gn.normalize(),ur.crossVectors(Vt,Gn),s[0]=Gn.x,s[4]=ur.x,s[8]=Vt.x,s[1]=Gn.y,s[5]=ur.y,s[9]=Vt.y,s[2]=Gn.z,s[6]=ur.z,s[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],m=i[5],u=i[9],f=i[13],g=i[2],x=i[6],d=i[10],p=i[14],S=i[3],T=i[7],b=i[11],A=i[15],M=s[0],_=s[4],w=s[8],O=s[12],P=s[1],D=s[5],k=s[9],C=s[13],N=s[2],z=s[6],I=s[10],R=s[14],G=s[3],B=s[7],X=s[11],ee=s[15];return r[0]=o*M+a*P+l*N+c*G,r[4]=o*_+a*D+l*z+c*B,r[8]=o*w+a*k+l*I+c*X,r[12]=o*O+a*C+l*R+c*ee,r[1]=h*M+m*P+u*N+f*G,r[5]=h*_+m*D+u*z+f*B,r[9]=h*w+m*k+u*I+f*X,r[13]=h*O+m*C+u*R+f*ee,r[2]=g*M+x*P+d*N+p*G,r[6]=g*_+x*D+d*z+p*B,r[10]=g*w+x*k+d*I+p*X,r[14]=g*O+x*C+d*R+p*ee,r[3]=S*M+T*P+b*N+A*G,r[7]=S*_+T*D+b*z+A*B,r[11]=S*w+T*k+b*I+A*X,r[15]=S*O+T*C+b*R+A*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],m=e[6],u=e[10],f=e[14],g=e[3],x=e[7],d=e[11],p=e[15],S=l*f-c*u,T=a*f-c*m,b=a*u-l*m,A=o*f-c*h,M=o*u-l*h,_=o*m-a*h;return t*(x*S-d*T+p*b)-i*(g*S-d*A+p*M)+s*(g*T-x*A+p*_)-r*(g*b-x*M+d*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],m=e[9],u=e[10],f=e[11],g=e[12],x=e[13],d=e[14],p=e[15],S=t*a-i*o,T=t*l-s*o,b=t*c-r*o,A=i*l-s*a,M=i*c-r*a,_=s*c-r*l,w=h*x-m*g,O=h*d-u*g,P=h*p-f*g,D=m*d-u*x,k=m*p-f*x,C=u*p-f*d,N=S*C-T*k+b*D+A*P-M*O+_*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/N;return e[0]=(a*C-l*k+c*D)*z,e[1]=(s*k-i*C-r*D)*z,e[2]=(x*_-d*M+p*A)*z,e[3]=(u*M-m*_-f*A)*z,e[4]=(l*P-o*C-c*O)*z,e[5]=(t*C-s*P+r*O)*z,e[6]=(d*b-g*_-p*T)*z,e[7]=(h*_-u*b+f*T)*z,e[8]=(o*k-a*P+c*w)*z,e[9]=(i*P-t*k-r*w)*z,e[10]=(g*M-x*b+p*S)*z,e[11]=(m*b-h*M-f*S)*z,e[12]=(a*O-o*D-l*w)*z,e[13]=(t*D-i*O+s*w)*z,e[14]=(x*T-g*A-d*S)*z,e[15]=(h*A-m*T+u*S)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,m=a+a,u=r*c,f=r*h,g=r*m,x=o*h,d=o*m,p=a*m,S=l*c,T=l*h,b=l*m,A=i.x,M=i.y,_=i.z;return s[0]=(1-(x+p))*A,s[1]=(f+b)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(f-b)*M,s[5]=(1-(u+p))*M,s[6]=(d+S)*M,s[7]=0,s[8]=(g+T)*_,s[9]=(d-S)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Ci.set(s[0],s[1],s[2]).length(),a=Ci.set(s[4],s[5],s[6]).length(),l=Ci.set(s[8],s[9],s[10]).length();r<0&&(o=-o),nn.copy(this);let c=1/o,h=1/a,m=1/l;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=m,nn.elements[9]*=m,nn.elements[10]*=m,t.setFromRotationMatrix(nn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=$t,l=!1){let c=this.elements,h=2*r/(t-e),m=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===$t)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===vs)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=$t,l=!1){let c=this.elements,h=2/(t-e),m=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===$t)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===vs)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ci=new Y,nn=new ft,Ag=new Y(0,0,0),Tg=new Y(1,1,1),Gn=new Y,ur=new Y,Vt=new Y,tf=new ft,nf=new xn,Xn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],m=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return tf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nf.setFromEuler(this),this.setFromQuaternion(nf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Eg=0,sf=new Y,Pi=new xn,En=new ft,dr=new Y,hs=new Y,Rg=new Y,Cg=new xn,rf=new Y(1,0,0),of=new Y(0,1,0),af=new Y(0,0,1),lf={type:"added"},Pg={type:"removed"},Ii={type:"childadded",child:null},rl={type:"childremoved",child:null},ol=!0,al=!0,Jt=class n extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Y,t=new Xn,i=new xn,s=new Y(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Ve}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=ol,this.matrixWorldAutoUpdate=al,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.premultiply(Pi),this}rotateX(e){return this.rotateOnAxis(rf,e)}rotateY(e){return this.rotateOnAxis(of,e)}rotateZ(e){return this.rotateOnAxis(af,e)}translateOnAxis(e,t){return sf.copy(e).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rf,e)}translateY(e){return this.translateOnAxis(of,e)}translateZ(e){return this.translateOnAxis(af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?dr.copy(e):dr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(hs,dr,this.up):En.lookAt(dr,hs,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),Pi.setFromRotationMatrix(En),this.quaternion.premultiply(Pi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lf),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pg),rl.child=e,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),En.multiply(e.parent.matrixWorld)),e.applyMatrix4(En),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lf),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,e,Rg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,Cg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),m=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),m.length>0&&(i.shapes=m),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ol}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ol=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),al}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),al=e}};Jt.DEFAULT_UP=new Y(0,1,0);var Ln=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ig={type:"move"},qi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let d=t.getJointPose(x,i),p=this._getHandJoint(c,x);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=h.position.distanceTo(m.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ig)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ln;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sn={h:0,s:0,l:0},li={h:0,s:0,l:0};function ll(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Je.workingColorSpace){if(e=sc(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ll(o,r,e+1/3),this.g=ll(o,r,e),this.b=ll(o,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function i(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let i=fp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return Je.workingToColorSpace(Nt.copy(this),e),Math.round(Ze(Nt.r*255,0,255))*65536+Math.round(Ze(Nt.g*255,0,255))*256+Math.round(Ze(Nt.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Nt.copy(this),t);let i=Nt.r,s=Nt.g,r=Nt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=h<=.5?m/(o+a):m/(2-o-a),o){case i:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-i)/m+2;break;case r:l=(i-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=Wt){Je.workingToColorSpace(Nt.copy(this),e);let t=Nt.r,i=Nt.g,s=Nt.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(sn),this.setHSL(sn.h+e,sn.s+t,sn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(sn),e.getHSL(li),sn.s===0&&(sn.h=li.h),li.s===0&&(li.h=sn.h);let i=gs(sn.h,li.h,t),s=gs(sn.s,li.s,t),r=gs(sn.l,li.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new Qe;Qe.NAMES=fp;var ws=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},rn=new Y,Rn=new Y,cl=new Y,Cn=new Y,Li=new Y,Ni=new Y,cf=new Y,hl=new Y,ul=new Y,dl=new Y,fl=new dt,pl=new dt,ml=new dt,As=class n{constructor(e=new Y,t=new Y,i=new Y){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),rn.subVectors(e,t),s.cross(rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){rn.subVectors(s,t),Rn.subVectors(i,t),cl.subVectors(e,t);let o=rn.dot(rn),a=rn.dot(Rn),l=rn.dot(cl),c=Rn.dot(Rn),h=Rn.dot(cl),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;let u=1/m,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cn.x),l.addScaledVector(o,Cn.y),l.addScaledVector(a,Cn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return fl.setScalar(0),pl.setScalar(0),ml.setScalar(0),fl.fromBufferAttribute(e,t),pl.fromBufferAttribute(e,i),ml.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(fl,r.x),o.addScaledVector(pl,r.y),o.addScaledVector(ml,r.z),o}static isFrontFacing(e,t,i,s){return rn.subVectors(i,t),Rn.subVectors(e,t),rn.cross(Rn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),rn.cross(Rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Li.subVectors(s,i),Ni.subVectors(r,i),hl.subVectors(e,i);let l=Li.dot(hl),c=Ni.dot(hl);if(l<=0&&c<=0)return t.copy(i);ul.subVectors(e,s);let h=Li.dot(ul),m=Ni.dot(ul);if(h>=0&&m<=h)return t.copy(s);let u=l*m-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(Li,o);dl.subVectors(e,r);let f=Li.dot(dl),g=Ni.dot(dl);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Ni,a);let d=h*g-f*m;if(d<=0&&m-h>=0&&f-g>=0)return cf.subVectors(r,s),a=(m-h)/(m-h+(f-g)),t.copy(s).addScaledVector(cf,a);let p=1/(d+x+u);return o=x*p,a=u*p,t.copy(i).addScaledVector(Li,o).addScaledVector(Ni,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qn=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,on):on.fromBufferAttribute(r,o),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fr.copy(i.boundingBox)),fr.applyMatrix4(e.matrixWorld),this.union(fr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(us),pr.subVectors(this.max,us),Di.subVectors(e.a,us),Ui.subVectors(e.b,us),Fi.subVectors(e.c,us),!gl(Lg,Di,Ui,Fi,pr)))return!1;Vn.subVectors(Ui,Di),Hn.subVectors(Fi,Ui),ci.subVectors(Di,Fi);let t=[0,-Vn.z,Vn.y,0,-Hn.z,Hn.y,0,-ci.z,ci.y,Vn.z,0,-Vn.x,Hn.z,0,-Hn.x,ci.z,0,-ci.x,-Vn.y,Vn.x,0,-Hn.y,Hn.x,0,-ci.y,ci.x,0];return gl(t,Di,Ui,Fi,pr)?(mr.crossVectors(Vn,Hn),t=[mr.x,mr.y,mr.z],gl(t,Di,Ui,Fi,pr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pn=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],on=new Y,fr=new qn,Di=new Y,Ui=new Y,Fi=new Y,Vn=new Y,Hn=new Y,ci=new Y,us=new Y,pr=new Y,mr=new Y,hi=new Y,Lg=[1,0,0,0,1,0,0,0,1];function gl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){hi.fromArray(n,r);let a=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),l=e.dot(hi),c=t.dot(hi),h=i.dot(hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var vt=new Y,gr=new Ke,Ng=0,St=class extends _n{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ng++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=op,this.updateRanges=[],this.gpuType=Qt,this.version=0,this._normalizationScale=e!==void 0?rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXY(t,gr.x,gr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):up(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):dp(e,this.array)}};var Ts=class extends St{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Es=class extends St{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var kt=class extends St{constructor(e,t,i){super(new Float32Array(e),t,i)}},Dg=new qn,ds=new Y,_l=new Y,Yn=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Dg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);let t=ds.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ds,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(_l)),this.expandByPoint(ds.copy(e.center).sub(_l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ug=0,Zt=new ft,xl=new Jt,Oi=new Y,Ht=new qn,fs=new qn,dn=new Y,_r=new Y,xr=new Y,Gt=class n extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sg(e)?Es:Ts)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ve().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,i){return Zt.makeTranslation(e,t,i),this.applyMatrix4(Zt),this}scale(e,t,i){return Zt.makeScale(e,t,i),this.applyMatrix4(Zt),this}lookAt(e){return xl.lookAt(e),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ht.setFromBufferAttribute(r),this.morphTargetsRelative?(_r.addVectors(this.boundingBox.min,Ht.min),xr.addVectors(this.boundingBox.max,Ht.max),this.boundingBox.expandByPoint(_r),this.boundingBox.expandByPoint(xr)):(this.boundingBox.expandByPoint(Ht.min),this.boundingBox.expandByPoint(Ht.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let i=this.boundingSphere.center;if(Ht.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];fs.setFromBufferAttribute(a),this.morphTargetsRelative?(_r.addVectors(Ht.min,fs.min),xr.addVectors(Ht.max,fs.max),Ht.expandByPoint(_r),Ht.expandByPoint(xr)):(Ht.expandByPoint(fs.min),Ht.expandByPoint(fs.max))}Ht.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(Oi.fromBufferAttribute(e,c),dn.add(Oi)),s=Math.max(s,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new St(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)a[O]=new Y,l[O]=new Y;let h=new Y,m=new Y,u=new Y,f=new Ke,g=new Ke,x=new Ke,d=new Y,p=new Y;function S(O,P,D){c[O]=c[P]=c[D]=1,h.fromBufferAttribute(i,O),m.fromBufferAttribute(i,P),u.fromBufferAttribute(i,D),f.fromBufferAttribute(r,O),g.fromBufferAttribute(r,P),x.fromBufferAttribute(r,D),m.sub(h),u.sub(h),g.sub(f),x.sub(f);let k=1/(g.x*x.y-x.x*g.y);isFinite(k)&&(d.copy(m).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(k),p.copy(u).multiplyScalar(g.x).addScaledVector(m,-x.x).multiplyScalar(k),a[O].add(d),a[P].add(d),a[D].add(d),l[O].add(p),l[P].add(p),l[D].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let O=0,P=T.length;O<P;++O){let D=T[O],k=D.start,C=D.count;for(let N=k,z=Math.min(e.count,k+C);N<z;N+=3)S(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new Y,A=new Y,M=new Y,_=new Y;function w(O){M.fromBufferAttribute(s,O),_.copy(M);let P=a[O];b.copy(P),b.sub(M.multiplyScalar(M.dot(P))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),A.crossVectors(_,P);let k=A.dot(l[O])<0?-1:1;o.setXYZW(O,b.x,b.y,b.z,k)}for(let O=0,P=i.count;O<P;++O)c[O]&&w(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,h=new Y,m=new Y;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),x=e.getX(u+1),d=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,d),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,d),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,m=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,d=l.length;x<d;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new St(u,h,m)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,m=c.length;h<m;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,u=c.length;m<u;m++){let f=c[m];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],m=r[c];for(let u=0,f=m.length;u<f;u++)h.push(m[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yl=new Y,Fg=new Y,Og=new Ve,an=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=yl.subVectors(i,t).cross(Fg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(yl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Og.getNormalMatrix(e),s=this.coplanarPoint(yl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bg=0,Dn=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=es(),this.name="",this.type="Material",this.blending=Qi,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Dl,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ep,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new an().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var In=new Y,vl=new Y,yr=new Y,vr=new Y,Yi=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){vl.copy(e).add(t).multiplyScalar(.5),yr.copy(t).sub(e).normalize(),vr.copy(this.origin).sub(vl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(yr),a=vr.dot(this.direction),l=-vr.dot(yr),c=vr.lengthSq(),h=Math.abs(1-o*o),m,u,f,g;if(h>0)if(m=o*l-a,u=o*a-l,g=r*h,m>=0)if(u>=-g)if(u<=g){let x=1/h;m*=x,u*=x,f=m*(m+o*u+2*a)+u*(o*m+u+2*l)+c}else u=r,m=Math.max(0,-(o*u+a)),f=-m*m+u*(u+2*l)+c;else u=-r,m=Math.max(0,-(o*u+a)),f=-m*m+u*(u+2*l)+c;else u<=-g?(m=Math.max(0,-(-o*r+a)),u=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+u*(u+2*l)+c):u<=g?(m=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(m=Math.max(0,-(o*r+a)),u=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+u*(u+2*l)+c);else u=o>0?-r:r,m=Math.max(0,-(o*u+a)),f=-m*m+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(vl).addScaledVector(yr,u),f}intersectSphere(e,t){if(e.radius<0)return null;In.subVectors(e.center,this.origin);let i=In.dot(this.direction),s=In.dot(In)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(e.min.z-u.z)*m,l=(e.max.z-u.z)*m):(a=(e.max.z-u.z)*m,l=(e.min.z-u.z)*m),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,m=e.x-o.x,u=e.y-o.y,f=e.z-o.z,g=t.x-o.x,x=t.y-o.y,d=t.z-o.z,p=i.x-o.x,S=i.y-o.y,T=i.z-o.z,b=Math.abs(l),A=Math.abs(c),M=Math.abs(h),_,w,O,P,D,k,C,N,z,I,R,G;if(b>=A&&b>=M?(O=l,k=m,z=g,G=p,l>=0?(_=c,w=h,P=u,D=f,C=x,N=d,I=S,R=T):(_=h,w=c,P=f,D=u,C=d,N=x,I=T,R=S)):A>=M?(O=c,k=u,z=x,G=S,c>=0?(_=h,w=l,P=f,D=m,C=d,N=g,I=T,R=p):(_=l,w=h,P=m,D=f,C=g,N=d,I=p,R=T)):(O=h,k=f,z=d,G=T,h>=0?(_=l,w=c,P=m,D=u,C=g,N=x,I=p,R=S):(_=c,w=l,P=u,D=m,C=x,N=g,I=S,R=p)),O===0)return null;let B=_/O,X=w/O,ee=1/O,re=P-B*k,Pe=D-X*k,V=C-B*z,j=N-X*z,te=I-B*G,xe=R-X*G,oe=te*j-xe*V,be=re*xe-Pe*te,ze=V*Pe-j*re;if(s){if(oe<0||be<0||ze<0)return null}else if((oe<0||be<0||ze<0)&&(oe>0||be>0||ze>0))return null;let Ae=oe+be+ze;if(Ae===0)return null;let Be=ee*(oe*k+be*z+ze*G);return(Ae>0?Be<0:Be>0)?null:this.at(Be/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},to=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hf=new ft,ui=new Yi,Sr=new Yn,uf=new Y,Mr=new Y,br=new Y,wr=new Y,df=new Y,ff=new Y,pf=new Y,Ar=new Ke,Tr=new Ke,Er=new Ke,Sl=new dt,Rr=new dt,mf=new Y,Cr=new Y,yn=class extends Jt{constructor(e=new Gt,t=new to){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Rr.setScalar(0);for(let c=0,h=o.length;c<h;c++){let m=l[c];m!==0&&(Sl.fromBufferAttribute(o[c],t),a?Rr.addScaledVector(Sl,m):Rr.addScaledVector(Sl.sub(i),m))}i.add(Rr)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sr.copy(i.boundingSphere),Sr.applyMatrix4(r),ui.copy(e.ray).recast(e.near),!(Sr.containsPoint(ui.origin)===!1&&(ui.intersectSphere(Sr,uf)===null||ui.origin.distanceToSquared(uf)>(e.far-e.near)**2))&&(hf.copy(r).invert(),ui.copy(e.ray).applyMatrix4(hf),!(i.boundingBox!==null&&ui.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ui)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let d=u[g],p=o[d.materialIndex],S=Math.max(d.start,f.start),T=Math.min(a.count,Math.min(d.start+d.count,f.start+f.count));for(let b=S,A=T;b<A;b+=3){let M=a.getX(b),_=a.getX(b+1),w=a.getX(b+2);s=Pr(this,p,e,i,c,h,m,M,_,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let d=g,p=x;d<p;d+=3){let S=a.getX(d),T=a.getX(d+1),b=a.getX(d+2);s=Pr(this,o,e,i,c,h,m,S,T,b),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let d=u[g],p=o[d.materialIndex],S=Math.max(d.start,f.start),T=Math.min(l.count,Math.min(d.start+d.count,f.start+f.count));for(let b=S,A=T;b<A;b+=3){let M=b,_=b+1,w=b+2;s=Pr(this,p,e,i,c,h,m,M,_,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let d=g,p=x;d<p;d+=3){let S=d,T=d+1,b=d+2;s=Pr(this,o,e,i,c,h,m,S,T,b),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function kg(n,e,t,i,s,r,o,a){let l;if(e.side===Bt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Kn,a),l===null)return null;Cr.copy(a),Cr.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Cr);return c<t.near||c>t.far?null:{distance:c,point:Cr.clone(),object:n}}function Pr(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Mr),n.getVertexAttribute("position",l,br),n.getVertexAttribute("position",c,wr);let h=kg(n,e,t,i,Mr,br,wr,mf);if(h){let m=new Y;As.getBarycoord(mf,Mr,br,wr,m),s&&(n.getVertexAttribute("uv",a,Ar),n.getVertexAttribute("uv",l,Tr),n.getVertexAttribute("uv",c,Er),h.uv=new Ke().addScaledVector(Ar,m.x).addScaledVector(Tr,m.y).addScaledVector(Er,m.z)),r&&(n.getVertexAttribute("uv1",a,Ar),n.getVertexAttribute("uv1",l,Tr),n.getVertexAttribute("uv1",c,Er),h.uv1=new Ke().addScaledVector(Ar,m.x).addScaledVector(Tr,m.y).addScaledVector(Er,m.z)),o&&(n.getVertexAttribute("normal",a,df),n.getVertexAttribute("normal",l,ff),n.getVertexAttribute("normal",c,pf),h.normal=new Y().addScaledVector(df,m.x).addScaledVector(ff,m.y).addScaledVector(pf,m.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new Y,materialIndex:0};As.getNormal(Mr,br,wr,u.normal),h.face=u,h.barycoord=m}return h}var no=class extends zt{constructor(e=null,t=1,i=1,s,r,o,a,l,c=mt,h=mt,m,u){super(null,o,a,l,c,h,s,r,m,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=new Yn,zg=new Ke(.5,.5),Ir=new Y,fi=class{constructor(e=new an,t=new an,i=new an,s=new an,r=new an,o=new an){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$t,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],m=r[5],u=r[6],f=r[7],g=r[8],x=r[9],d=r[10],p=r[11],S=r[12],T=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-o,f-h,p-g,A-S).normalize(),s[1].setComponents(c+o,f+h,p+g,A+S).normalize(),s[2].setComponents(c+a,f+m,p+x,A+T).normalize(),s[3].setComponents(c-a,f-m,p-x,A-T).normalize(),i)s[4].setComponents(l,u,d,b).normalize(),s[5].setComponents(c-l,f-u,p-d,A-b).normalize();else if(s[4].setComponents(c-l,f-u,p-d,A-b).normalize(),t===$t)s[5].setComponents(c+l,f+u,p+d,A+b).normalize();else if(t===vs)s[5].setComponents(l,u,d,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(e){di.center.set(0,0,0);let t=zg.distanceTo(e.center);return di.radius=.7071067811865476+t,di.applyMatrix4(e.matrixWorld),this.intersectsSphere(di)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ir.x=s.normal.x>0?e.max.x:e.min.x,Ir.y=s.normal.y>0?e.max.y:e.min.y,Ir.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gf=new ft,io=class n{constructor(){this.coordinateSystem=$t,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];gf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new fi),i[s].setFromProjectionMatrix(gf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new fi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var so=class extends Dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ro=new Y,oo=new Y,_f=new ft,ps=new Yi,Lr=new Yn,Ml=new Y,xf=new Y,ao=class extends Jt{constructor(e=new Gt,t=new so){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ro.fromBufferAttribute(t,s-1),oo.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ro.distanceTo(oo);e.setAttribute("lineDistance",new kt(i,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lr.copy(i.boundingSphere),Lr.applyMatrix4(s),Lr.radius+=r,e.ray.intersectsSphere(Lr)===!1)return;_f.copy(s).invert(),ps.copy(e.ray).applyMatrix4(_f);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,d=g-1;x<d;x+=c){let p=h.getX(x),S=h.getX(x+1),T=Nr(this,e,ps,l,p,S,x);T&&t.push(T)}if(this.isLineLoop){let x=h.getX(g-1),d=h.getX(f),p=Nr(this,e,ps,l,x,d,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,d=g-1;x<d;x+=c){let p=Nr(this,e,ps,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Nr(this,e,ps,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nr(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(ro.fromBufferAttribute(a,s),oo.fromBufferAttribute(a,r),t.distanceSqToSegment(ro,oo,Ml,xf)>i)return;Ml.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ml);if(!(c<e.near||c>e.far))return{distance:c,point:xf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var yf=new Y,vf=new Y,Rs=class extends ao{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)yf.fromBufferAttribute(t,s),vf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+yf.distanceTo(vf);e.setAttribute("lineDistance",new kt(i,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var lo=class extends Dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sf=new ft,El=new Yi,Dr=new Yn,Ur=new Y,Zi=class extends Jt{constructor(e=new Gt,t=new lo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dr.copy(i.boundingSphere),Dr.applyMatrix4(s),Dr.radius+=r,e.ray.intersectsSphere(Dr)===!1)return;Sf.copy(s).invert(),El.copy(e.ray).applyMatrix4(Sf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,m=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,x=f;g<x;g++){let d=c.getX(g);Ur.fromBufferAttribute(m,d),Mf(Ur,d,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(m.count,o.start+o.count);for(let g=u,x=f;g<x;g++)Ur.fromBufferAttribute(m,g),Mf(Ur,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mf(n,e,t,i,s,r,o){let a=El.distanceSqToPoint(n);if(a<t){let l=new Y;El.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Cs=class extends zt{constructor(e=[],t=Fn,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Un=class extends zt{constructor(e,t,i=ln,s,r,o,a=mt,l=mt,c,h=gn,m=1){if(h!==gn&&h!==Mn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:m};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ps=class extends Un{constructor(e,t=ln,i=Fn,s,r,o=mt,a=mt,l,c=gn){let h={width:e,height:e,depth:1},m=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Is=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$i=class n extends Gt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],m=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(m,2));function g(x,d,p,S,T,b,A,M,_,w,O){let P=b/_,D=A/w,k=b/2,C=A/2,N=M/2,z=_+1,I=w+1,R=0,G=0,B=new Y;for(let X=0;X<I;X++){let ee=X*D-C;for(let re=0;re<z;re++){let Pe=re*P-k;B[x]=Pe*S,B[d]=ee*T,B[p]=N,c.push(B.x,B.y,B.z),B[x]=0,B[d]=0,B[p]=M>0?1:-1,h.push(B.x,B.y,B.z),m.push(re/_),m.push(1-X/w),R+=1}}for(let X=0;X<w;X++)for(let ee=0;ee<_;ee++){let re=u+ee+z*X,Pe=u+ee+z*(X+1),V=u+(ee+1)+z*(X+1),j=u+(ee+1)+z*X;l.push(re,Pe,j),l.push(Pe,V,j),G+=6}a.addGroup(f,G,O),f+=G,u+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ls=class n extends Gt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,m=e/a,u=t/l,f=[],g=[],x=[],d=[];for(let p=0;p<h;p++){let S=p*u-o;for(let T=0;T<c;T++){let b=T*m-r;g.push(b,-S,0),x.push(0,0,1),d.push(T/a),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let T=S+c*p,b=S+c*(p+1),A=S+1+c*(p+1),M=S+1+c*p;f.push(T,b,M),f.push(b,A,M)}this.setIndex(f),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function yi(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(bf(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(bf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Dt(n){let e={};for(let t=0;t<n.length;t++){let i=yi(n[t]);for(let s in i)e[s]=i[s]}return e}function bf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Gg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ac(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var pp={clone:yi,merge:Dt},Vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vg,this.fragmentShader=Hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yi(e.uniforms),this.uniformsGroups=Gg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ft().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},co=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ho=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uo=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bi(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Fr(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Zn=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fo=class extends Zn{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Al:r=e,a=2*t-i;break;case Tl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Al:o=e,l=2*i-t;break;case Tl:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),x=g*g,d=x*g,p=-u*d+2*u*x-u*g,S=(1+u)*d+(-1.5-2*u)*x+(-.5+u)*g+1,T=(-1-f)*d+(1.5+f)*x+.5*g,b=f*d-f*x;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+S*o[c+A]+T*o[l+A]+b*o[m+A];return r}},po=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),m=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*m+o[l+u]*h;return r}},mo=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},go=class extends Zn{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,m=this.outTangents;if(!h||!m){let g=(i-t)/(s-t),x=1-g;for(let d=0;d!==a;++d)r[d]=o[c+d]*x+o[l+d]*g;return r}let u=a*2,f=e-1;for(let g=0;g!==a;++g){let x=o[c+g],d=o[l+g],p=f*u+g*2,S=m[p],T=m[p+1],b=e*u+g*2,A=h[b],M=h[b+1],_=Xg(i,t,S,A,s);r[g]=mp(_,x,T,M,d)}return r}};function mp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Wg(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Xg(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=mp(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Wg(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var qt=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bi(t,this.TimeBufferType),this.values=Bi(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Bi(e.times,Array),values:Bi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Fr(e.settings)&&(i.settings={inTangents:Bi(e.settings.inTangents,Array),outTangents:Bi(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new go(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _s:t=this.InterpolantFactoryMethodDiscrete;break;case Kr:t=this.InterpolantFactoryMethodLinear;break;case zr:t=this.InterpolantFactoryMethodSmooth;break;case bl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ne("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _s;case this.InterpolantFactoryMethodLinear:return Kr;case this.InterpolantFactoryMethodSmooth:return zr;case this.InterpolantFactoryMethodBezier:return bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Fr(this.settings)&&(wf(this.settings.inTangents,e),wf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Fr(this.settings)&&(Af(this.settings.inTangents,e),Af(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Oe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Oe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&og(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zr,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let m=a*i,u=m-i,f=m+i;for(let g=0;g!==i;++g){let x=t[m+g];if(x!==t[u+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let m=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[m+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Af(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}qt.prototype.ValueTypeName="";qt.prototype.TimeBufferType=Float32Array;qt.prototype.ValueBufferType=Float32Array;qt.prototype.DefaultInterpolation=Kr;var $n=class extends qt{constructor(e,t,i){super(e,t,i)}};$n.prototype.ValueTypeName="bool";$n.prototype.ValueBufferType=Array;$n.prototype.DefaultInterpolation=_s;$n.prototype.InterpolantFactoryMethodLinear=void 0;$n.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends qt{constructor(e,t,i,s){super(e,t,i,s)}};_o.prototype.ValueTypeName="color";var xo=class extends qt{constructor(e,t,i,s){super(e,t,i,s)}};xo.prototype.ValueTypeName="number";var yo=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)xn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ns=class extends qt{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}};Ns.prototype.ValueTypeName="quaternion";Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends qt{constructor(e,t,i){super(e,t,i)}};Jn.prototype.ValueTypeName="string";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=_s;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends qt{constructor(e,t,i,s){super(e,t,i,s)}};vo.prototype.ValueTypeName="vector";var So=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,u=c.length;m<u;m+=2){let f=c[m],g=c[m+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gp=new So,Mo=class{constructor(e){this.manager=e!==void 0?e:gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=new Y,Br=new xn,fn=new Y,Ds=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=$t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Or,Br,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Or,Br,fn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Or,Br,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Or,Br,fn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Wn=new Y,Tf=new Ke,Ef=new Ke,Ft=class extends Ds{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ms*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wi*2*Math.atan(Math.tan(ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wn.x,Wn.y).multiplyScalar(-e/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wn.x,Wn.y).multiplyScalar(-e/Wn.z)}getViewSize(e,t){return this.getViewBounds(e,Tf,Ef),t.subVectors(Ef,Tf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ms*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var bo=class extends Ds{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ki=-90,zi=1,Ji=class extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(ki,zi,e,t);s.layers=this.layers,this.add(s);let r=new Ft(ki,zi,e,t);r.layers=this.layers,this.add(r);let o=new Ft(ki,zi,e,t);o.layers=this.layers,this.add(o);let a=new Ft(ki,zi,e,t);a.layers=this.layers,this.add(a);let l=new Ft(ki,zi,e,t);l.layers=this.layers,this.add(l);let c=new Ft(ki,zi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===$t)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,m=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(m,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},wo=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var lc="\\[\\]\\.:\\/",qg=new RegExp("["+lc+"]","g"),cc="[^"+lc+"]",Yg="[^"+lc.replace("\\.","")+"]",Zg=/((?:WC+[\/:])*)/.source.replace("WC",cc),$g=/(WCOD+)?/.source.replace("WCOD",Yg),Jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cc),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cc),Qg=new RegExp("^"+Zg+$g+Jg+Kg+"$"),jg=["material","materials","bones","map"],kr=["__proto__","constructor","prototype"],Rl=class{constructor(e,t,i){let s=i||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qg,"")}static parseTrackName(e){let t=Qg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);jg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(kr.includes(i)||kr.includes(t.objectIndex)||kr.includes(s)||kr.includes(r)){Oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=Rl;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bT=new Float32Array(1);var Cl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function hc(n,e,t,i){let s=e_(i);switch(t){case $l:return n*e;case Kl:return n*e/s.components*s.byteLength;case Co:return n*e/s.components*s.byteLength;case jn:return n*e*2/s.components*s.byteLength;case Po:return n*e*2/s.components*s.byteLength;case Jl:return n*e*3/s.components*s.byteLength;case hn:return n*e*4/s.components*s.byteLength;case Io:return n*e*4/s.components*s.byteLength;case ks:case zs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gs:case Vs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case No:case Uo:return Math.max(n,16)*Math.max(e,8)/4;case Lo:case Do:return Math.max(n,8)*Math.max(e,8)/2;case Fo:case Oo:case ko:case zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bo:case Hs:case Go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case qo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $o:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case jo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ea:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ta:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case na:case ia:case sa:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ra:case oa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ws:case aa:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function e_(n){switch(n){case Yt:case Xl:return{byteLength:1,components:1};case ji:case ql:case cn:return{byteLength:2,components:1};case Eo:case Ro:return{byteLength:2,components:4};case ln:case To:case Qt:return{byteLength:4,components:1};case Yl:case Zl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bp(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function n_(n){let e=new WeakMap;function t(l,c){let h=l.array,m=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,m),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let m=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,m);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){let x=u[f],d=u[g];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++f,u[f]=d)}u.length=f+1;for(let g=0,x=u.length;g<x;g++){let d=u[g];n.bufferSubData(h,d.start*m.BYTES_PER_ELEMENT,m,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=e.get(l);(!m||m.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var i_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s_=`#ifdef USE_ALPHAHASH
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
#endif`,r_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c_=`#ifdef USE_AOMAP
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
#endif`,h_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u_=`#ifdef USE_BATCHING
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
#endif`,d_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g_=`#ifdef USE_IRIDESCENCE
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
#endif`,__=`#ifdef USE_BUMPMAP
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
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,A_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,T_=`#define PI 3.141592653589793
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
} // validated`,E_=`vec3 transformedNormal = objectNormal;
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
#endif`,R_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L_="gl_FragColor = linearToOutputTexel( gl_FragColor );",N_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D_=`#ifdef USE_ENVMAP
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
#endif`,U_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,F_=`#ifdef USE_ENVMAP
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
#endif`,O_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B_=`#ifdef USE_ENVMAP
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
#endif`,k_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H_=`#ifdef USE_GRADIENTMAP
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
}`,W_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Z_=`#ifdef USE_ANISOTROPY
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
#endif`,$_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j_=`PhysicalMaterial material;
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
#endif`,ex=`uniform sampler2D dfgLUT;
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
}`,tx=`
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
#endif`,nx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ix=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ux=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dx=`#if defined( USE_POINTS_UV )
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
#endif`,fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gx=`#if defined( USE_MORPHCOLORS )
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
#endif`,_x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`#ifdef USE_MORPHTARGETS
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
#endif`,yx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ax=`#ifdef USE_NORMALMAP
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
#endif`,Tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ix=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ux=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ox=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gx=`float getShadowMask() {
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
}`,Vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xx=`#ifdef USE_SKINNING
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
#endif`,qx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$x=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jx=`#ifdef USE_TRANSMISSION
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
#endif`,Kx=`#ifdef USE_TRANSMISSION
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iy=`uniform sampler2D t2D;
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`uniform float backgroundBlurriness;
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ly=`#include <common>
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
}`,cy=`#if DEPTH_PACKING == 3200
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
}`,hy=`#define DISTANCE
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
}`,uy=`#define DISTANCE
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`uniform float scale;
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#include <common>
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
}`,_y=`uniform vec3 diffuse;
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
}`,xy=`#define LAMBERT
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
}`,yy=`#define LAMBERT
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
}`,vy=`#define MATCAP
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
}`,Sy=`#define MATCAP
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
}`,My=`#define NORMAL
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
}`,by=`#define NORMAL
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
}`,wy=`#define PHONG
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
}`,Ay=`#define PHONG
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
}`,Ty=`#define STANDARD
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
}`,Ey=`#define STANDARD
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
}`,Ry=`#define TOON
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
}`,Cy=`#define TOON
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
}`,Py=`uniform float size;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Ly=`#include <common>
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
}`,Ny=`uniform vec3 color;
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
}`,Dy=`uniform float rotation;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:i_,alphahash_pars_fragment:s_,alphamap_fragment:r_,alphamap_pars_fragment:o_,alphatest_fragment:a_,alphatest_pars_fragment:l_,aomap_fragment:c_,aomap_pars_fragment:h_,batching_pars_vertex:u_,batching_vertex:d_,begin_vertex:f_,beginnormal_vertex:p_,bsdfs:m_,iridescence_fragment:g_,bumpmap_pars_fragment:__,clipping_planes_fragment:x_,clipping_planes_pars_fragment:y_,clipping_planes_pars_vertex:v_,clipping_planes_vertex:S_,color_fragment:M_,color_pars_fragment:b_,color_pars_vertex:w_,color_vertex:A_,common:T_,defaultnormal_vertex:E_,displacementmap_pars_vertex:R_,displacementmap_vertex:C_,emissivemap_fragment:P_,emissivemap_pars_fragment:I_,colorspace_fragment:L_,colorspace_pars_fragment:N_,envmap_fragment:D_,envmap_common_pars_fragment:U_,envmap_pars_fragment:F_,envmap_pars_vertex:O_,envmap_physical_pars_fragment:Z_,envmap_vertex:B_,fog_vertex:k_,fog_pars_vertex:z_,fog_fragment:G_,fog_pars_fragment:V_,gradientmap_pars_fragment:H_,lightmap_pars_fragment:W_,lights_lambert_fragment:X_,lights_lambert_pars_fragment:q_,lights_pars_begin:Y_,lights_toon_fragment:$_,lights_toon_pars_fragment:J_,lights_phong_fragment:K_,lights_phong_pars_fragment:Q_,lights_physical_fragment:j_,lights_physical_pars_fragment:ex,lights_fragment_begin:tx,lights_fragment_maps:nx,lights_fragment_end:ix,lightprobes_pars_fragment:sx,logdepthbuf_fragment:rx,logdepthbuf_pars_fragment:ox,logdepthbuf_pars_vertex:ax,logdepthbuf_vertex:lx,map_fragment:cx,map_pars_fragment:hx,map_particle_fragment:ux,map_particle_pars_fragment:dx,metalnessmap_fragment:fx,metalnessmap_pars_fragment:px,morphinstance_vertex:mx,morphcolor_vertex:gx,morphnormal_vertex:_x,morphtarget_pars_vertex:xx,morphtarget_vertex:yx,normal_fragment_begin:vx,normal_fragment_maps:Sx,normal_pars_fragment:Mx,normal_pars_vertex:bx,normal_vertex:wx,normalmap_pars_fragment:Ax,clearcoat_normal_fragment_begin:Tx,clearcoat_normal_fragment_maps:Ex,clearcoat_pars_fragment:Rx,iridescence_pars_fragment:Cx,opaque_fragment:Px,packing:Ix,premultiplied_alpha_fragment:Lx,project_vertex:Nx,dithering_fragment:Dx,dithering_pars_fragment:Ux,roughnessmap_fragment:Fx,roughnessmap_pars_fragment:Ox,shadowmap_pars_fragment:Bx,shadowmap_pars_vertex:kx,shadowmap_vertex:zx,shadowmask_pars_fragment:Gx,skinbase_vertex:Vx,skinning_pars_vertex:Hx,skinning_vertex:Wx,skinnormal_vertex:Xx,specularmap_fragment:qx,specularmap_pars_fragment:Yx,tonemapping_fragment:Zx,tonemapping_pars_fragment:$x,transmission_fragment:Jx,transmission_pars_fragment:Kx,uv_pars_fragment:Qx,uv_pars_vertex:jx,uv_vertex:ey,worldpos_vertex:ty,background_vert:ny,background_frag:iy,backgroundCube_vert:sy,backgroundCube_frag:ry,cube_vert:oy,cube_frag:ay,depth_vert:ly,depth_frag:cy,distance_vert:hy,distance_frag:uy,equirect_vert:dy,equirect_frag:fy,linedashed_vert:py,linedashed_frag:my,meshbasic_vert:gy,meshbasic_frag:_y,meshlambert_vert:xy,meshlambert_frag:yy,meshmatcap_vert:vy,meshmatcap_frag:Sy,meshnormal_vert:My,meshnormal_frag:by,meshphong_vert:wy,meshphong_frag:Ay,meshphysical_vert:Ty,meshphysical_frag:Ey,meshtoon_vert:Ry,meshtoon_frag:Cy,points_vert:Py,points_frag:Iy,shadow_vert:Ly,shadow_frag:Ny,sprite_vert:Dy,sprite_frag:Uy},Zs=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Cs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $i(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:yi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bt,blending:pi});r.uniforms.tEquirect.value=t;let o=new yn(s,r),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=Ot),new Ji(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},ha=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ji(1,10,null),this._boxMesh=new yn(new $i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Fn||e.mapping===Qn?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_p(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_p(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ua(n,e,t){return new Zs(n,{minFilter:gi,generateMipmaps:e,type:cn,colorSpace:xs,depthBuffer:t})}function ns(n,e,t){return new Kt({name:n,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:Bt,blending:pi,depthTest:!1,depthWrite:!1})}function _p(n){return ns(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xp(n){return ns(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Fy=256,yp=256,Oy=512,fc=class{constructor(e){this._cubeMapGenerator=new ha(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Xs(6/r),16),Fy),a=Math.min(2*o,yp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=ua(o,!1,!1),i.texture.minFilter=Ot);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=By());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(m.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Fn||e.mapping===Qn?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Xs(s),yp),Oy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ua(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function By(){return ns("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _e={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},wn={basic:{uniforms:Dt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Dt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Dt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Dt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Dt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Qe(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Dt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Dt([_e.points,_e.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Dt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Dt([_e.common,_e.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Dt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Dt([_e.sprite,_e.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Dt([_e.common,_e.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Dt([_e.lights,_e.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};wn.physical={uniforms:Dt([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var la={r:0,b:0,g:0},ky=new ft,kp=new Ve;kp.set(-1,0,0,0,1,0,0,0,1);function zy(n,e,t,i,s,r){let o=new Qe(0),a=s===!0?0:1,l,c,h=null,m=0,u=null,f=new WeakMap,g=null;function x(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let _=M.mapping;(_===Fn||_===Qn||_===Os||_===Bs)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=d(A):M=e.get(M)}return M}function d(A){let M=A.background,_=f.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(A,_));let w=A.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==w){let O=M.image;if(!(O&&(M.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;g===null&&(g=new fc(n)),_.renderTarget=g.fromTexture(M,w,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function p(A){let M=!1,_=x(A);_===null?T(o,a):_&&_.isColor&&(T(_,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(A,M){let _=x(M);_&&_.isCubeTexture?(c===void 0&&(c=new yn(new $i(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:yi(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,O,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ky.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kp),c.material.toneMapped=Je.getTransfer(_.colorSpace)!==st,(h!==_||m!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,m=_.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new yn(new Ls(2,2),new Kt({name:"BackgroundMaterial",uniforms:yi(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Je.getTransfer(_.colorSpace)!==st,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||m!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,m=_.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,M){A.getRGB(la,ac(n)),t.buffers.color.setClear(la.r,la.g,la.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),a=M,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,T(o,a)},render:p,addToRenderList:S,dispose:b}}function Gy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(D,k,C,N,z){let I=!1,R=m(D,N,C,k);r!==R&&(r=R,c(r.object)),I=f(D,N,C,z),I&&g(D,N,C,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,b(D,k,C,N),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function m(D,k,C,N){let z=N.wireframe===!0,I=i[k.id];I===void 0&&(I={},i[k.id]=I);let R=D.isInstancedMesh===!0?D.id:0,G=I[R];G===void 0&&(G={},I[R]=G);let B=G[C.id];B===void 0&&(B={},G[C.id]=B);let X=B[z];return X===void 0&&(X=u(l()),B[z]=X),X}function u(D){let k=[],C=[],N=[];for(let z=0;z<t;z++)k[z]=0,C[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:C,attributeDivisors:N,object:D,attributes:{},index:null}}function f(D,k,C,N){let z=r.attributes,I=k.attributes,R=0,G=C.getAttributes();for(let B in G)if(G[B].location>=0){let ee=z[B],re=I[B];if(re===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(re=D.instanceColor)),ee===void 0||ee.attribute!==re||re&&ee.data!==re.data)return!0;R++}return r.attributesNum!==R||r.index!==N}function g(D,k,C,N){let z={},I=k.attributes,R=0,G=C.getAttributes();for(let B in G)if(G[B].location>=0){let ee=I[B];ee===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(ee=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(ee=D.instanceColor));let re={};re.attribute=ee,ee&&ee.data&&(re.data=ee.data),z[B]=re,R++}r.attributes=z,r.attributesNum=R,r.index=N}function x(){let D=r.newAttributes;for(let k=0,C=D.length;k<C;k++)D[k]=0}function d(D){p(D,0)}function p(D,k){let C=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;C[D]=1,N[D]===0&&(n.enableVertexAttribArray(D),N[D]=1),z[D]!==k&&(n.vertexAttribDivisor(D,k),z[D]=k)}function S(){let D=r.newAttributes,k=r.enabledAttributes;for(let C=0,N=k.length;C<N;C++)k[C]!==D[C]&&(n.disableVertexAttribArray(C),k[C]=0)}function T(D,k,C,N,z,I,R){R===!0?n.vertexAttribIPointer(D,k,C,z,I):n.vertexAttribPointer(D,k,C,N,z,I)}function b(D,k,C,N){x();let z=N.attributes,I=C.getAttributes(),R=k.defaultAttributeValues;for(let G in I){let B=I[G];if(B.location>=0){let X=z[G];if(X===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(X=D.instanceColor)),X!==void 0){let ee=X.normalized,re=X.itemSize,Pe=e.get(X);if(Pe===void 0)continue;let V=Pe.buffer,j=Pe.type,te=Pe.bytesPerElement,xe=j===n.INT||j===n.UNSIGNED_INT||X.gpuType===To;if(X.isInterleavedBufferAttribute){let oe=X.data,be=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,ze=X.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Ae=0;Ae<B.locationSize;Ae++)p(B.location+Ae,oe.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ae=0;Ae<B.locationSize;Ae++)d(B.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,V);for(let Ae=0;Ae<B.locationSize;Ae++)T(B.location+Ae,re/B.locationSize,j,ee,be*te,(ze+re/B.locationSize*Ae)*te,xe)}else{if(X.isInstancedBufferAttribute){for(let oe=0;oe<B.locationSize;oe++)p(B.location+oe,X.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let oe=0;oe<B.locationSize;oe++)d(B.location+oe);n.bindBuffer(n.ARRAY_BUFFER,V);for(let oe=0;oe<B.locationSize;oe++)T(B.location+oe,re/B.locationSize,j,ee,re*te,re/B.locationSize*oe*te,xe)}}else if(R!==void 0){let ee=R[G];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(B.location,ee);break;case 3:n.vertexAttrib3fv(B.location,ee);break;case 4:n.vertexAttrib4fv(B.location,ee);break;default:n.vertexAttrib1fv(B.location,ee)}}}}S()}function A(){O();for(let D in i){let k=i[D];for(let C in k){let N=k[C];for(let z in N){let I=N[z];for(let R in I)h(I[R].object),delete I[R];delete N[z]}}delete i[D]}}function M(D){if(i[D.id]===void 0)return;let k=i[D.id];for(let C in k){let N=k[C];for(let z in N){let I=N[z];for(let R in I)h(I[R].object),delete I[R];delete N[z]}}delete i[D.id]}function _(D){for(let k in i){let C=i[k];for(let N in C){let z=C[N];if(z[D.id]===void 0)continue;let I=z[D.id];for(let R in I)h(I[R].object),delete I[R];delete z[D.id]}}}function w(D){for(let k in i){let C=i[k],N=D.isInstancedMesh===!0?D.id:0,z=C[N];if(z!==void 0){for(let I in z){let R=z[I];for(let G in R)h(R[G].object),delete R[G];delete z[I]}delete C[N],Object.keys(C).length===0&&delete i[k]}}}function O(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:d,disableUnusedAttributes:S}}function Vy(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Hy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==hn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let w=_===cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Yt&&_!==Qt&&!w&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:b,maxSamples:A,samples:M}}function Wy(n){let e=this,t=null,i=0,s=!1,r=!1,o=new an,a=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let f=m.length!==0||u||i!==0||s;return s=u,i=m.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){t=h(m,u,0)},this.setState=function(m,u,f){let g=m.clippingPlanes,x=m.clipIntersection,d=m.clipShadows,p=n.get(m);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let S=r?0:i,T=S*4,b=p.clippingState||null;l.value=b,b=h(g,u,T,f);for(let A=0;A!==T;++A)b[A]=t[A];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(m,u,f,g){let x=m!==null?m.length:0,d=null;if(x!==0){if(d=l.value,g!==!0||d===null){let p=f+x*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(d===null||d.length<p)&&(d=new Float32Array(p));for(let T=0,b=f;T!==x;++T,b+=4)o.copy(m[T]).applyMatrix4(S,a),o.normal.toArray(d,b),d[b+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}var vp=256,Xy=3,qy=20,zp=256,Gp=16,Yy=3,Zy=new Y,$y=new Qe,da=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ha(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Zy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor($y));let d=new Ji(i,s,h);return d.position.copy(a),d.update(l,e),l.autoClear=m,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vp,Xs(e))}_fromTexture(e,t){e.mapping===Fn||e.mapping===Qn?this._setSize(e.image.length===0?vp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=ua(e,!1,!1),i=Math.log2(e)-Xy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ua(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Jy(),this._integrationMaterial=Ky());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Gp);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Yy)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(zp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Qy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Jy(){return ns("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zp}u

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
	`)}function Ky(){return ns("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gp}},`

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
	`)}function Qy(){return ns("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qy}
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
	`)}function jy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Os||f===Bs)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new Zs(g.height);return x.fromEquirectangularTexture(n,u),e.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Os||f===Bs,x=f===Fn||f===Qn;if(g||x){let d=t.get(u),p=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new da(n)),d=g?i.fromEquirectangular(u,d):i.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),d.texture;if(d!==void 0)return d.texture;{let S=u.image;return g&&S&&S.height>0||x&&S&&l(S)?(i===null&&(i=new da(n)),d=g?i.fromEquirectangular(u):i.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function a(u,f){return f===Os?u.mapping=Fn:f===Bs&&(u.mapping=Qn),u}function l(u){let f=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function ev(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&mn("WebGLRenderer: "+i+" extension not supported."),s}}}function tv(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let d in g.attributes)e.remove(g.attributes[d]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let d in x)e.update(x[d],n.ARRAY_BUFFER)}function m(g){let x=g.index,d=g.attributes.position,p=0;if(d===void 0)return;let S=x!==null?x.count:d.count-1,T=d.count>=65535?Es:Ts,b=new T(Math.ceil(S/3)*6,1),A=b.array;if(x!==null){let _=x.array;p=x.version;for(let w=0,O=0;w<S;w+=3){let P=_[w+0],D=_[w+1],k=_[w+2];A[O++]=P,A[O++]=D,A[O++]=D,A[O++]=k,A[O++]=k,A[O++]=P}}else{p=d.version;for(let _=0,w=0;_<S;_+=3){let O=_+0,P=_+1,D=_+2;A[w++]=O,A[w++]=P,A[w++]=P,A[w++]=D,A[w++]=D,A[w++]=O}}b.version=p;let M=r.get(g);M&&e.remove(M),r.set(g,b)}function u(g){let x=r.get(g);if(x){let d=g.index;d!==null&&x.version<d.version&&m(g)}else m(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function nv(n,e,t){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,u){n.drawElements(i,u,r,m*o),t.update(u,i,1)}function c(m,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,m*o,f),t.update(u,i,f))}function h(m,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,m,0,f);let x=0;for(let d=0;d<f;d++)x+=u[d];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function iv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Oe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function sv(n,e,t){let i=new WeakMap,s=new dt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==m){let O=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let b=a.attributes.position.count*T,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*A*4*m),_=new Ms(M,b,A,m);_.type=Qt,_.needsUpdate=!0;let w=T*4;for(let P=0;P<m;P++){let D=d[P],k=p[P],C=S[P],N=b*A*4*P;for(let z=0;z<D.count;z++){let I=z*w;f===!0&&(s.fromBufferAttribute(D,z),M[N+I+0]=s.x,M[N+I+1]=s.y,M[N+I+2]=s.z,M[N+I+3]=0),g===!0&&(s.fromBufferAttribute(k,z),M[N+I+4]=s.x,M[N+I+5]=s.y,M[N+I+6]=s.z,M[N+I+7]=0),x===!0&&(s.fromBufferAttribute(C,z),M[N+I+8]=s.x,M[N+I+9]=s.y,M[N+I+10]=s.z,M[N+I+11]=C.itemSize===4?s.w:1)}}u={count:m,texture:_,size:new Ke(b,A)},i.set(a,u),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function rv(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,m=c.geometry,u=e.get(c,m);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var ov={[Fl]:"LINEAR_TONE_MAPPING",[Ol]:"REINHARD_TONE_MAPPING",[Bl]:"CINEON_TONE_MAPPING",[kl]:"ACES_FILMIC_TONE_MAPPING",[Gl]:"AGX_TONE_MAPPING",[Vl]:"NEUTRAL_TONE_MAPPING",[zl]:"CUSTOM_TONE_MAPPING"};function av(n,e,t,i,s,r){let o=new Xt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Gt;h.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new kt([0,2,0,0,2,0],2));let m=new co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new yn(h,m),f=new bo(-1,1,1,-1,0,1),g=null,x=null,d=!1,p,S=null,T=[],b=!1,A=performance.now();this.setSize=function(M,_){o.setSize(M,_),a!==null&&a.setSize(M,_),l!==null&&l.setSize(M,_);for(let w=0;w<T.length;w++){let O=T[w];O.setSize&&O.setSize(M,_)}},this.setEffects=function(M){T=M,b=T.length>0&&T[0].isRenderPass===!0;let _=o.width,w=o.height;T.length>0&&a===null&&(a=new Xt(_,w,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new Xt(_,w,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&T.some(P=>P.needsDepthTexture===!0);O!==(o.depthTexture!==null)&&(O===!0&&c===null&&(c=new Un(_,w),r===!0&&(c.format=Mn,c.type=_i)),o.dispose(),o.depthTexture=O?c:null,o.resolveDepthBuffer=O,o.storeMultisampledDepthBuffer=O);for(let P=0;P<T.length;P++){let D=T[P];D.setSize&&D.setSize(_,w),O&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(M,_){if(d||M.toneMapping===Sn&&T.length===0)return!1;if(S=_,_!==null){let w=_.width,O=_.height;(o.width!==w||o.height!==O)&&this.setSize(w,O)}return b===!1&&M.setRenderTarget(o),p=M.toneMapping,M.toneMapping=Sn,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=p,d=!0;let _=performance.now(),w=(_-A)/1e3;A=_;let O=o,P=a;for(let D=0;D<T.length;D++){let k=T[D];k.enabled!==!1&&(k.render(M,P,O,w),k.needsSwap!==!1&&(O=P,P=P===a?l:a))}if(g!==M.outputColorSpace||x!==M.toneMapping){g=M.outputColorSpace,x=M.toneMapping,m.defines={},Je.getTransfer(g)===st&&(m.defines.SRGB_TRANSFER="");let D=ov[x];D&&(m.defines[D]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=O.texture,M.setRenderTarget(S),M.render(u,f),S=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var Vp=new zt,Hp=new Un(1,1),Wp=new Ps(1),Xp=new Ms,qp=new eo,Yp=new Cs,Sp=[],Mp=[],bp=new Float32Array(16),wp=new Float32Array(9),Ap=new Float32Array(4);function is(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Sp[s];if(r===void 0&&(r=new Float32Array(s),Sp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Tt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Et(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pa(n,e){let t=Mp[e];t===void 0&&(t=new Int32Array(e),Mp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function lv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2fv(this.addr,e),Et(t,e)}}function hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;n.uniform3fv(this.addr,e),Et(t,e)}}function uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4fv(this.addr,e),Et(t,e)}}function dv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,i))return;Ap.set(i),n.uniformMatrix2fv(this.addr,!1,Ap),Et(t,i)}}function fv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,i))return;wp.set(i),n.uniformMatrix3fv(this.addr,!1,wp),Et(t,i)}}function pv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,i))return;bp.set(i),n.uniformMatrix4fv(this.addr,!1,bp),Et(t,i)}}function mv(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2iv(this.addr,e),Et(t,e)}}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3iv(this.addr,e),Et(t,e)}}function xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4iv(this.addr,e),Et(t,e)}}function yv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2uiv(this.addr,e),Et(t,e)}}function Sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3uiv(this.addr,e),Et(t,e)}}function Mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4uiv(this.addr,e),Et(t,e)}}function ma(n){return n.version===0&&(n.compareFunction=tc,n.needsUpdate=!0),n}function bv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ma(Hp):r=Vp,t.setTexture2D(e||r,s)}function wv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||qp,s)}function Av(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ma(Wp):r=Yp,t.setTextureCube(e||r,s)}function Tv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Xp,s)}function Ev(n){switch(n){case 5126:return lv;case 35664:return cv;case 35665:return hv;case 35666:return uv;case 35674:return dv;case 35675:return fv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return _v;case 35669:case 35673:return xv;case 5125:return yv;case 36294:return vv;case 36295:return Sv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Tv}}function Rv(n,e){n.uniform1fv(this.addr,e)}function Cv(n,e){let t=is(e,this.size,2);n.uniform2fv(this.addr,t)}function Pv(n,e){let t=is(e,this.size,3);n.uniform3fv(this.addr,t)}function Iv(n,e){let t=is(e,this.size,4);n.uniform4fv(this.addr,t)}function Lv(n,e){let t=is(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Nv(n,e){let t=is(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Dv(n,e){let t=is(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Uv(n,e){n.uniform1iv(this.addr,e)}function Fv(n,e){n.uniform2iv(this.addr,e)}function Ov(n,e){n.uniform3iv(this.addr,e)}function Bv(n,e){n.uniform4iv(this.addr,e)}function kv(n,e){n.uniform1uiv(this.addr,e)}function zv(n,e){n.uniform2uiv(this.addr,e)}function Gv(n,e){n.uniform3uiv(this.addr,e)}function Vv(n,e){n.uniform4uiv(this.addr,e)}function Hv(n,e,t){let i=this.cache,s=e.length,r=pa(t,s);Tt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ma(Hp):o=Vp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Wv(n,e,t){let i=this.cache,s=e.length,r=pa(t,s);Tt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||qp,r[o])}function Xv(n,e,t){let i=this.cache,s=e.length,r=pa(t,s);Tt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ma(Wp):o=Yp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function qv(n,e,t){let i=this.cache,s=e.length,r=pa(t,s);Tt(i,r)||(n.uniform1iv(this.addr,r),Et(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Xp,r[o])}function Yv(n){switch(n){case 5126:return Rv;case 35664:return Cv;case 35665:return Pv;case 35666:return Iv;case 35674:return Lv;case 35675:return Nv;case 35676:return Dv;case 5124:case 35670:return Uv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return kv;case 36294:return zv;case 36295:return Gv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}var pc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ev(t.type)}},mc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yv(t.type)}},gc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},uc=/(\w+)(\])?(\[|\.)?/g;function Tp(n,e){n.seq.push(e),n.map[e.id]=e}function Zv(n,e,t){let i=n.name,s=i.length;for(uc.lastIndex=0;;){let r=uc.exec(i),o=uc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Tp(t,c===void 0?new pc(a,n,e):new mc(a,n,e));break}else{let m=t.map[a];m===void 0&&(m=new gc(a),Tp(t,m)),t=m}}}var ts=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Zv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Ep(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var $v=37297,Jv=0;function Kv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Rp=new Ve;function Qv(n){Je._getMatrix(Rp,Je.workingColorSpace,n);let e=`mat3( ${Rp.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(n)){case ys:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Cp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Kv(n.getShaderSource(e),a)}else return r}function jv(n,e){let t=Qv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var eS={[Fl]:"Linear",[Ol]:"Reinhard",[Bl]:"Cineon",[kl]:"ACESFilmic",[Gl]:"AgX",[Vl]:"Neutral",[zl]:"Custom"};function tS(n,e){let t=eS[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ca=new Y;function nS(){Je.getLuminanceCoefficients(ca);let n=ca.x.toFixed(4),e=ca.y.toFixed(4),t=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function sS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ys(n){return n!==""}function Pp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ip(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var oS=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(n){return n.replace(oS,aS)}function aS(n,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _c(t)}var lS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lp(n){return n.replace(lS,cS)}function cS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Np(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var hS={[Us]:"SHADOWMAP_TYPE_PCF",[Ki]:"SHADOWMAP_TYPE_VSM"};function uS(n){return hS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dS={[Qn]:"ENVMAP_MODE_REFRACTION"};function fS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":dS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pS={[Ul]:"ENVMAP_BLENDING_MULTIPLY",[$f]:"ENVMAP_BLENDING_MIX",[Jf]:"ENVMAP_BLENDING_ADD"};function mS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":pS[n.combine]||"ENVMAP_BLENDING_NONE"}function gS(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=uS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fS(t),m=mS(t),u=iS(t),f=sS(r),g=s.createProgram(),x,d,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ys).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ys).join(`
`),d.length>0&&(d+=`
`)):(x=[Np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),d=[Np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Sn?"#define TONE_MAPPING":"",t.toneMapping!==Sn?qe.tonemapping_pars_fragment:"",t.toneMapping!==Sn?tS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,jv("linearToOutputTexel",t.outputColorSpace),nS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ys).join(`
`)),o=_c(o),o=Pp(o,t),o=Ip(o,t),a=_c(a),a=Pp(a,t),a=Ip(a,t),o=Lp(o),a=Lp(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",t.glslVersion===nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=p+x+o,T=p+d+a,b=Ep(s,s.VERTEX_SHADER,S),A=Ep(s,s.FRAGMENT_SHADER,T);s.attachShader(g,b),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(P){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(b)||"",C=s.getShaderInfoLog(A)||"",N=D.trim(),z=k.trim(),I=C.trim(),R=!0,G=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(R=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,A);else{let B=Cp(s,b,"vertex"),X=Cp(s,A,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+B+`
`+X)}else N!==""?Ne("WebGLProgram: Program Info Log:",N):(z===""||I==="")&&(G=!1);G&&(P.diagnostics={runnable:R,programLog:N,vertexShader:{log:z,prefix:x},fragmentShader:{log:I,prefix:d}})}s.deleteShader(b),s.deleteShader(A),_=new ts(s,g),w=rS(s,g)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(g,$v)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=A,this}var _S=0,xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new yc(e),t.set(e,i)),i}},yc=class{constructor(e){this.id=_S++,this.code=e,this.usedTimes=0}};function xS(n){return n===jn||n===Hs||n===Ws}function yS(n,e,t,i,s,r){let o=new bs,a=new xc,l=new Set,c=[],h=new Map,m=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,w,O,P,D,k){let C=P.fog,N=D.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,R=e.get(_.envMap||z,I),G=u[_.type],B=i.precision;_.precision!==null&&(B=i.getMaxPrecision(_.precision),B!==_.precision&&Ne("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead."));let X=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ee=X!==void 0?X.length:0,re=0;N.morphAttributes.position!==void 0&&(re=1),N.morphAttributes.normal!==void 0&&(re=2),N.morphAttributes.color!==void 0&&(re=3);let Pe,V,j,te;if(G){let ge=wn[G];Pe=ge.vertexShader,V=ge.fragmentShader}else{Pe=_.vertexShader,V=_.fragmentShader;let ge=a.getVertexShaderStage(_),Xe=a.getFragmentShaderStage(_);a.update(_,ge,Xe),j=ge.id,te=Xe.id}let xe=n.getRenderTarget(),oe=n.state.buffers.depth.getReversed(),be=D.isInstancedMesh===!0,ze=D.isBatchedMesh===!0,Ae=!!_.map,Be=!!_.matcap,Ie=!!R,De=Ie&&R.isPMREMTexture===!0,rt=!!_.aoMap,tt=!!_.lightMap,xt=!!_.bumpMap&&_.wireframe===!1,je=!!_.normalMap,Rt=!!_.displacementMap,pt=!!_.emissiveMap,Mt=!!_.metalnessMap,Te=!!_.roughnessMap,nt=_.anisotropy>0,F=_.clearcoat>0,bt=_.diffuseRoughness>0,at=_.dispersion>0,ot=_.retroreflectivity>0,le=_.iridescence>0,wt=_.sheen>0,Ue=_.transmission>0,He=nt&&!!_.anisotropyMap,E=F&&!!_.clearcoatMap,y=F&&!!_.clearcoatNormalMap,H=F&&!!_.clearcoatRoughnessMap,ne=bt&&!!_.diffuseRoughnessMap,Q=le&&!!_.iridescenceMap,ce=le&&!!_.iridescenceThicknessMap,ue=wt&&!!_.sheenColorMap,J=wt&&!!_.sheenRoughnessMap,K=!!_.specularMap,he=!!_.specularColorMap,ve=!!_.specularIntensityMap,L=Ue&&!!_.transmissionMap,$=Ue&&!!_.thicknessMap,ie=!!_.gradientMap,ae=!!_.alphaMap,pe=_.alphaTest>0,me=!!_.alphaHash,Fe=!!_.extensions,se=Sn;_.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(se=n.toneMapping);let We=De?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,Ce={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:Pe,fragmentShader:V,defines:_.defines,customVertexShaderID:j,customFragmentShaderID:te,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:ze,batchingColor:ze&&D._colorsTexture!==null,instancing:be,instancingColor:be&&D.instanceColor!==null,instancingMorph:be&&D.morphTexture!==null,outputColorSpace:xe===null?n.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ae,matcap:Be,envMap:Ie,envMapMode:Ie&&R.mapping,envMapPMREM:De,envMapMaxLod:De?We.length-1:null,envMapSize:De?We[0].width:null,aoMap:rt,lightMap:tt,bumpMap:xt,normalMap:je,displacementMap:Rt,emissiveMap:pt,normalMapObjectSpace:je&&_.normalMapType===jf,normalMapTangentSpace:je&&_.normalMapType===Ql,packedNormalMap:je&&_.normalMapType===Ql&&xS(_.normalMap.format),metalnessMap:Mt,roughnessMap:Te,anisotropy:nt,anisotropyMap:He,clearcoat:F,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:H,diffuseRoughness:bt,diffuseRoughnessMap:ne,dispersion:at,retroreflection:ot,iridescence:le,iridescenceMap:Q,iridescenceThicknessMap:ce,sheen:wt,sheenColorMap:ue,sheenRoughnessMap:J,specularMap:K,specularColorMap:he,specularIntensityMap:ve,transmission:Ue,transmissionMap:L,thicknessMap:$,gradientMap:ie,opaque:_.transparent===!1&&_.blending===Qi&&_.alphaToCoverage===!1,alphaMap:ae,alphaTest:pe,alphaHash:me,combine:_.combine,mapUv:Ae&&f(_.map.channel),aoMapUv:rt&&f(_.aoMap.channel),lightMapUv:tt&&f(_.lightMap.channel),bumpMapUv:xt&&f(_.bumpMap.channel),normalMapUv:je&&f(_.normalMap.channel),displacementMapUv:Rt&&f(_.displacementMap.channel),emissiveMapUv:pt&&f(_.emissiveMap.channel),metalnessMapUv:Mt&&f(_.metalnessMap.channel),roughnessMapUv:Te&&f(_.roughnessMap.channel),anisotropyMapUv:He&&f(_.anisotropyMap.channel),clearcoatMapUv:E&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(_.sheenRoughnessMap.channel),specularMapUv:K&&f(_.specularMap.channel),specularColorMapUv:he&&f(_.specularColorMap.channel),specularIntensityMapUv:ve&&f(_.specularIntensityMap.channel),transmissionMapUv:L&&f(_.transmissionMap.channel),thicknessMapUv:$&&f(_.thicknessMap.channel),alphaMapUv:ae&&f(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(je||nt),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Ae||ae),fog:!!C,useFog:_.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&je===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:oe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:re,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Ae&&_.map.isVideoTexture===!0&&Je.getTransfer(_.map.colorSpace)===st,decodeVideoTextureEmissive:pt&&_.emissiveMap.isVideoTexture===!0&&Je.getTransfer(_.emissiveMap.colorSpace)===st,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===vn,flipSided:_.side===Bt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Fe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&_.extensions.multiDraw===!0||ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let O in _.defines)w.push(O),w.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(d(w,_),p(w,_)),w.push(_.customProgramCacheKey),w.join()}function d(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function p(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function S(_){let w=u[_.type],O;if(w){let P=wn[w];O=pp.clone(P.uniforms)}else O=_.uniforms;return O}function T(_,w){let O=h.get(w);return O!==void 0?++O.usedTimes:(O=new gS(n,w,_,s),c.push(O),h.set(w,O)),O}function b(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){a.remove(_)}function M(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:S,acquireProgram:T,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:M}}function vS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function SS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Dp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Up(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,x,d,p){let S=n[e];return S===void 0?(S={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:d,group:p},n[e]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=g,S.materialVariant=o(u),S.groupOrder=x,S.renderOrder=u.renderOrder,S.z=d,S.group=p),e++,S}function l(u,f,g,x,d,p,S){S.reversedDepth===!0&&(d=-d);let T=a(u,f,g,x,d,p);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(u,f,g,x,d,p){let S=a(u,f,g,x,d,p);g.transmission>0?i.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function h(u,f){t.length>1&&t.sort(u||SS),i.length>1&&i.sort(f||Dp),s.length>1&&s.sort(f||Dp)}function m(){for(let u=e,f=n.length;u<f;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function MS(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Up,n.set(i,[o])):s>=r.length?(o=new Up,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function bS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new Qe};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[e.id]=t,t}}}function wS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var AS=0;function TS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ES(n){let e=new bS,t=wS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new ft,o=new ft;function a(c){let h=0,m=0,u=0,f=0,g=0,x=0,d=0,p=0,S=0,T=0,b=0,A=0,M=0,_=0,w=0,O=0;c.sort(TS);for(let D=0,k=c.length;D<k;D++){let C=c[D],N=C.color,z=C.intensity,I=C.distance,R=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===jn?R=C.shadow.map.texture:R=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=N.r*z,m+=N.g*z,u+=N.b*z;else if(C.isSunLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,X=t.get(C);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[g]=X,i.sunShadowMap[g]=R;let ee=B.getViewportCount();for(let re=0;re<ee;re++)i.sunShadowMatrix[x+re]=B.getMatrix(re),i.sunShadowCascade[x+re]=B._cascadeData[re];x+=ee,g++}i.sun[f]=G,f++}else if(C.isDirectionalLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,X=t.get(C);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=R,i.directionalShadowMatrix[d]=C.shadow.matrix,A++}i.directional[d]=G,d++}else if(C.isSpotLight){let G=e.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(N).multiplyScalar(z),G.distance=I,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,i.spot[S]=G;let B=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,B.updateMatrices(C),C.castShadow&&O++),i.spotLightMatrix[S]=B.matrix,C.castShadow){let X=t.get(C);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,i.spotShadow[S]=X,i.spotShadowMap[S]=R,_++}S++}else if(C.isRectAreaLight){let G=e.get(C);G.color.copy(N).multiplyScalar(z),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),i.rectArea[T]=G,T++}else if(C.isPointLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let B=C.shadow,X=t.get(C);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,X.shadowCameraNear=B.camera.near,X.shadowCameraFar=B.camera.far,i.pointShadow[p]=X,i.pointShadowMap[p]=R,i.pointShadowMatrix[p]=C.shadow.matrix,M++}i.point[p]=G,p++}else if(C.isHemisphereLight){let G=e.get(C);G.skyColor.copy(C.color).multiplyScalar(z),G.groundColor.copy(C.groundColor).multiplyScalar(z),i.hemi[b]=G,b++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=m,i.ambient[2]=u;let P=i.hash;(P.sunLength!==f||P.directionalLength!==d||P.pointLength!==p||P.spotLength!==S||P.rectAreaLength!==T||P.hemiLength!==b||P.numSunShadows!==g||P.numDirectionalShadows!==A||P.numPointShadows!==M||P.numSpotShadows!==_||P.numSpotMaps!==w)&&(i.sun.length=f,i.directional.length=d,i.spot.length=S,i.rectArea.length=T,i.point.length=p,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-O,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=O,P.sunLength=f,P.directionalLength=d,P.pointLength=p,P.spotLength=S,P.rectAreaLength=T,P.hemiLength=b,P.numSunShadows=g,P.numDirectionalShadows=A,P.numPointShadows=M,P.numSpotShadows=_,P.numSpotMaps=w,i.version=AS++)}function l(c,h){let m=0,u=0,f=0,g=0,x=0,d=0,p=h.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){let b=c[S];if(b.isSunLight){let A=i.sun[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),m++}else if(b.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(b.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let A=i.hemi[d];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),d++}}}return{setup:a,setupView:l,state:i}}function Fp(n){let e=new ES(n),t=[],i=[],s=[];function r(m){h.camera=m,t.length=0,i.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):t.push(m)}function a(m){i.push(m)}function l(){e.setup(t),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){e.setupView(t,m)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function RS(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Fp(n),e.set(s,[a])):r>=o.length?(a=new Fp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var CS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PS=`uniform sampler2D shadow_pass;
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
}`,IS=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],LS=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Op=new ft,qs=new Y,dc=new Y;function NS(n,e,t){let i=new fi,s=new Ke,r=new Ke,o=new dt,a=new ho,l=new uo,c={},h=t.maxTextureSize,m={[Kn]:Bt,[Bt]:Kn,[vn]:vn},u=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:CS,fragmentShader:PS}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Gt;g.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new yn(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let p=this.type;this.render=function(M,_,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;this.type===Pf&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let O=n.getRenderTarget(),P=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),k=n.state;k.setBlending(pi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let C=p!==this.type;C&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(z=>z.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,z=M.length;N<z;N++){let I=M[N],R=I.shadow;if(R===void 0){Ne("WebGLShadowMap:",I,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let G=R.getFrameExtents();s.multiply(G),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,R.mapSize.y=r.y));let B=n.state.buffers.depth.getReversed();if(R.camera._reversedDepth=B,R.map===null||C===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===Ki){if(I.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new Xt(s.x,s.y,{format:jn,type:cn,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),R.map.texture.name=I.name+".shadowMap",R.map.depthTexture=new Un(s.x,s.y,Qt),R.map.depthTexture.name=I.name+".shadowMapDepth",R.map.depthTexture.format=gn,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=mt,R.map.depthTexture.magFilter=mt}else I.isPointLight?(R.map=new Zs(s.x),R.map.depthTexture=new Ps(s.x,ln)):(R.map=new Xt(s.x,s.y),R.map.depthTexture=new Un(s.x,s.y,ln)),R.map.depthTexture.name=I.name+".shadowMap",R.map.depthTexture.format=gn,this.type===Us?(R.map.depthTexture.compareFunction=B?ec:jl,R.map.depthTexture.minFilter=Ot,R.map.depthTexture.magFilter=Ot):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=mt,R.map.depthTexture.magFilter=mt);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==s.x||R.map.height!==s.y)&&R.map.setSize(s.x,s.y);let X=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();I.isPointLight!==!0&&R.updateMatrices(I,w);let ee=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:w.layers;for(let re=0;re<X;re++){let Pe=R.getCamera(re);if(I.isPointLight){let V=R.camera,j=R.matrix,te=I.distance||V.far;te!==V.far&&(V.far=te,V.updateProjectionMatrix()),qs.setFromMatrixPosition(I.matrixWorld),V.position.copy(qs),dc.copy(V.position),dc.add(IS[re]),V.up.copy(LS[re]),V.lookAt(dc),V.updateMatrixWorld(),j.makeTranslation(-qs.x,-qs.y,-qs.z),Op.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),R._frustum.setFromProjectionMatrix(Op,V.coordinateSystem,V.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)n.setRenderTarget(R.map,re),n.clear();else{re===0&&(n.setRenderTarget(R.map),n.clear());let V=R.getViewport(re);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),k.viewport(o)}i=R.getFrustum(re),b(_,w,Pe,I,ee,this.type)}R.isPointLightShadow!==!0&&this.type===Ki&&S(R,w),R.needsUpdate=!1}p=this.type,d.needsUpdate=!1,n.setRenderTarget(O,P,D)};function S(M,_){let w=e.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Xt(s.x,s.y,{format:jn,type:cn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(_,null,w,u,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(_,null,w,f,x,null)}function T(M,_,w,O){let P=null,D=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)P=D;else if(P=w.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=P.uuid,C=_.uuid,N=c[k];N===void 0&&(N={},c[k]=N);let z=N[C];z===void 0&&(z=P.clone(),N[C]=z,_.addEventListener("dispose",A)),P=z}if(P.visible=_.visible,P.wireframe=_.wireframe,O===Ki?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:m[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let k=n.properties.get(P);k.light=w}return P}function b(M,_,w,O,P,D){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Ki)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let N=e.update(M),z=M.material;if(Array.isArray(z)){let I=N.groups;for(let R=0,G=I.length;R<G;R++){let B=I[R],X=z[B.materialIndex];if(X&&X.visible){let ee=T(M,X,O,D);M.onBeforeShadow(n,M,_,w,N,ee,B),n.renderBufferDirect(w,null,N,ee,M,B),M.onAfterShadow(n,M,_,w,N,ee,B)}}}else if(z.visible){let I=T(M,z,O,D);M.onBeforeShadow(n,M,_,w,N,I,null),n.renderBufferDirect(w,null,N,I,M,null),M.onAfterShadow(n,M,_,w,N,I,null)}}let C=M.children;for(let N=0,z=C.length;N<z;N++)b(C[N],_,w,O,P,D)}function A(M){M.target.removeEventListener("dispose",A);for(let w in c){let O=c[w],P=M.target.uuid;P in O&&(O[P].dispose(),delete O[P])}}}function DS(n,e){function t(){let L=!1,$=new dt,ie=null,ae=new dt(0,0,0,0);return{setMask:function(pe){ie!==pe&&!L&&(n.colorMask(pe,pe,pe,pe),ie=pe)},setLocked:function(pe){L=pe},setClear:function(pe,me,Fe,se,We){We===!0&&(pe*=se,me*=se,Fe*=se),$.set(pe,me,Fe,se),ae.equals($)===!1&&(n.clearColor(pe,me,Fe,se),ae.copy($))},reset:function(){L=!1,ie=null,ae.set(-1,0,0,0)}}}function i(){let L=!1,$=!1,ie=null,ae=null,pe=null;return{setReversed:function(me){if($!==me){let Fe=e.get("EXT_clip_control");me?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),$=me;let se=pe;pe=null,this.setClear(se)}},getReversed:function(){return $},setTest:function(me){me?oe(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(me){ie!==me&&!L&&(n.depthMask(me),ie=me)},setFunc:function(me){if($&&(me=hp[me]),ae!==me){switch(me){case Vr:n.depthFunc(n.NEVER);break;case Hr:n.depthFunc(n.ALWAYS);break;case Wr:n.depthFunc(n.LESS);break;case Vi:n.depthFunc(n.LEQUAL);break;case Xr:n.depthFunc(n.EQUAL);break;case qr:n.depthFunc(n.GEQUAL);break;case Yr:n.depthFunc(n.GREATER);break;case Zr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=me}},setLocked:function(me){L=me},setClear:function(me){pe!==me&&(pe=me,$&&(me=1-me),n.clearDepth(me))},reset:function(){L=!1,ie=null,ae=null,pe=null,$=!1}}}function s(){let L=!1,$=null,ie=null,ae=null,pe=null,me=null,Fe=null,se=null,We=null;return{setTest:function(Ce){L||(Ce?oe(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(Ce){$!==Ce&&!L&&(n.stencilMask(Ce),$=Ce)},setFunc:function(Ce,ge,Xe){(ie!==Ce||ae!==ge||pe!==Xe)&&(n.stencilFunc(Ce,ge,Xe),ie=Ce,ae=ge,pe=Xe)},setOp:function(Ce,ge,Xe){(me!==Ce||Fe!==ge||se!==Xe)&&(n.stencilOp(Ce,ge,Xe),me=Ce,Fe=ge,se=Xe)},setLocked:function(Ce){L=Ce},setClear:function(Ce){We!==Ce&&(n.clearStencil(Ce),We=Ce)},reset:function(){L=!1,$=null,ie=null,ae=null,pe=null,me=null,Fe=null,se=null,We=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},m={},u={},f=new WeakMap,g=[],x=null,d=!1,p=null,S=null,T=null,b=null,A=null,M=null,_=null,w=new Qe(0,0,0),O=0,P=!1,D=null,k=null,C=null,N=null,z=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,G=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),R=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),R=G>=2);let X=null,ee={},re=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),V=new dt().fromArray(re),j=new dt().fromArray(Pe);function te(L,$,ie,ae){let pe=new Uint8Array(4),me=n.createTexture();n.bindTexture(L,me),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<ie;Fe++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D($+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return me}let xe={};xe[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),xe[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xe[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(n.DEPTH_TEST),o.setFunc(Vi),je(!1),Rt(Pl),oe(n.CULL_FACE),tt(pi);function oe(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function be(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function ze(L,$){return L===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===$&&u[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),u[n.DRAW_FRAMEBUFFER]=$,u[n.READ_FRAMEBUFFER]=$,!0):u[L]===$?!1:(n.bindFramebuffer(L,$),u[L]=$,!0)}function Ae(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),u[L]||null}function Be(L,$){let ie=g,ae=!1;if(L){ie=f.get($),ie===void 0&&(ie=[],f.set($,ie));let pe=L.textures;if(ie.length!==pe.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let me=0,Fe=pe.length;me<Fe;me++)ie[me]=n.COLOR_ATTACHMENT0+me;ie.length=pe.length,ae=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,ae=!0);ae&&n.drawBuffers(ie)}function Ie(L){return x!==L?(n.useProgram(L),x=L,!0):!1}let De={[mi]:n.FUNC_ADD,[Lf]:n.FUNC_SUBTRACT,[Nf]:n.FUNC_REVERSE_SUBTRACT};De[Df]=n.MIN,De[Uf]=n.MAX;let rt={[Ff]:n.ZERO,[Of]:n.ONE,[Bf]:n.SRC_COLOR,[Nl]:n.SRC_ALPHA,[Wf]:n.SRC_ALPHA_SATURATE,[Vf]:n.DST_COLOR,[zf]:n.DST_ALPHA,[kf]:n.ONE_MINUS_SRC_COLOR,[Dl]:n.ONE_MINUS_SRC_ALPHA,[Hf]:n.ONE_MINUS_DST_COLOR,[Gf]:n.ONE_MINUS_DST_ALPHA,[Xf]:n.CONSTANT_COLOR,[qf]:n.ONE_MINUS_CONSTANT_COLOR,[Yf]:n.CONSTANT_ALPHA,[Zf]:n.ONE_MINUS_CONSTANT_ALPHA};function tt(L,$,ie,ae,pe,me,Fe,se,We,Ce){if(L===pi){d===!0&&(be(n.BLEND),d=!1);return}if(d===!1&&(oe(n.BLEND),d=!0),L!==If){if(L!==p||Ce!==P){if((S!==mi||A!==mi)&&(n.blendEquation(n.FUNC_ADD),S=mi,A=mi),Ce)switch(L){case Qi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fs:n.blendFunc(n.ONE,n.ONE);break;case Il:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ll:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Oe("WebGLState: Invalid blending: ",L);break}else switch(L){case Qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Il:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ll:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",L);break}T=null,b=null,M=null,_=null,w.set(0,0,0),O=0,p=L,P=Ce}return}pe=pe||$,me=me||ie,Fe=Fe||ae,($!==S||pe!==A)&&(n.blendEquationSeparate(De[$],De[pe]),S=$,A=pe),(ie!==T||ae!==b||me!==M||Fe!==_)&&(n.blendFuncSeparate(rt[ie],rt[ae],rt[me],rt[Fe]),T=ie,b=ae,M=me,_=Fe),(se.equals(w)===!1||We!==O)&&(n.blendColor(se.r,se.g,se.b,We),w.copy(se),O=We),p=L,P=!1}function xt(L,$){L.side===vn?be(n.CULL_FACE):oe(n.CULL_FACE);let ie=L.side===Bt;$&&(ie=!ie),je(ie),L.blending===Qi&&L.transparent===!1?tt(pi):tt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ae=L.stencilWrite;a.setTest(ae),ae&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Mt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function je(L){D!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),D=L)}function Rt(L){L!==Rf?(oe(n.CULL_FACE),L!==k&&(L===Pl?n.cullFace(n.BACK):L===Cf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),k=L}function pt(L){L!==C&&(R&&n.lineWidth(L),C=L)}function Mt(L,$,ie){L?(oe(n.POLYGON_OFFSET_FILL),(N!==$||z!==ie)&&(N=$,z=ie,o.getReversed()&&($=-$,ie=-ie),n.polygonOffset($,ie))):be(n.POLYGON_OFFSET_FILL)}function Te(L){L?oe(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function nt(L){L===void 0&&(L=n.TEXTURE0+I-1),X!==L&&(n.activeTexture(L),X=L)}function F(L,$,ie){ie===void 0&&(X===null?ie=n.TEXTURE0+I-1:ie=X);let ae=ee[ie];ae===void 0&&(ae={type:void 0,texture:void 0},ee[ie]=ae),(ae.type!==L||ae.texture!==$)&&(X!==ie&&(n.activeTexture(ie),X=ie),n.bindTexture(L,$||xe[L]),ae.type=L,ae.texture=$)}function bt(){let L=ee[X];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function at(){try{n.compressedTexImage2D(...arguments)}catch(L){Oe("WebGLState:",L)}}function ot(){try{n.compressedTexImage3D(...arguments)}catch(L){Oe("WebGLState:",L)}}function le(){try{n.texSubImage2D(...arguments)}catch(L){Oe("WebGLState:",L)}}function wt(){try{n.texSubImage3D(...arguments)}catch(L){Oe("WebGLState:",L)}}function Ue(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Oe("WebGLState:",L)}}function He(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Oe("WebGLState:",L)}}function E(){try{n.texStorage2D(...arguments)}catch(L){Oe("WebGLState:",L)}}function y(){try{n.texStorage3D(...arguments)}catch(L){Oe("WebGLState:",L)}}function H(){try{n.texImage2D(...arguments)}catch(L){Oe("WebGLState:",L)}}function ne(){try{n.texImage3D(...arguments)}catch(L){Oe("WebGLState:",L)}}function Q(L){return m[L]!==void 0?m[L]:n.getParameter(L)}function ce(L,$){m[L]!==$&&(n.pixelStorei(L,$),m[L]=$)}function ue(L){V.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),V.copy(L))}function J(L){j.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),j.copy(L))}function K(L,$){let ie=c.get($);ie===void 0&&(ie=new WeakMap,c.set($,ie));let ae=ie.get(L);ae===void 0&&(ae=n.getUniformBlockIndex($,L.name),n.uniformBlockBinding($,ae,ae),ie.set(L,ae))}function he(L,$,ie){let pe=c.get($).get(L);l[pe]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,pe,ie),l[pe]=ie)}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},m={},X=null,ee={},u={},l={},f=new WeakMap,g=[],x=null,d=!1,p=null,S=null,T=null,b=null,A=null,M=null,_=null,w=new Qe(0,0,0),O=0,P=!1,D=null,k=null,C=null,N=null,z=null,V.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:be,bindFramebuffer:ze,getBoundFramebuffer:Ae,drawBuffers:Be,useProgram:Ie,setBlending:tt,setMaterial:xt,setFlipSided:je,setCullFace:Rt,setLineWidth:pt,setPolygonOffset:Mt,setScissorTest:Te,activeTexture:nt,bindTexture:F,unbindTexture:bt,compressedTexImage2D:at,compressedTexImage3D:ot,texImage2D:H,texImage3D:ne,pixelStorei:ce,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:he,texStorage2D:E,texStorage3D:y,texSubImage2D:le,texSubImage3D:wt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:He,scissor:ue,viewport:J,reset:ve}}function US(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,h=new WeakMap,m=new Set,u,f=new WeakMap,g=new Set,x=new FinalizationRegistry(E=>g.delete(E)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,y){return d?new OffscreenCanvas(E,y):Ss("canvas")}function S(E,y,H){let ne=1,Q=He(E);if((Q.width>H||Q.height>H)&&(ne=H/Math.max(Q.width,Q.height)),ne<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ce=Math.floor(ne*Q.width),ue=Math.floor(ne*Q.height);u===void 0&&(u=p(ce,ue));let J=y?p(ce,ue):u;return J.width=ce,J.height=ue,J.getContext("2d").drawImage(E,0,0,ce,ue),Ne("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ce+"x"+ue+")."),J}else return"data"in E&&Ne("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function T(E){return E.type===Qt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function b(E){n.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(E,y,H,ne,Q,ce=!1){if(E!==null){if(n[E]!==void 0)return n[E];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ue;ne&&(ue=e.get("EXT_texture_norm16"),ue||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===n.RED&&(H===n.FLOAT&&(J=n.R32F),H===n.HALF_FLOAT&&(J=n.R16F),H===n.UNSIGNED_BYTE&&(J=n.R8),H===n.UNSIGNED_SHORT&&ue&&(J=ue.R16_EXT),H===n.SHORT&&ue&&(J=ue.R16_SNORM_EXT)),y===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.R8UI),H===n.UNSIGNED_SHORT&&(J=n.R16UI),H===n.UNSIGNED_INT&&(J=n.R32UI),H===n.BYTE&&(J=n.R8I),H===n.SHORT&&(J=n.R16I),H===n.INT&&(J=n.R32I)),y===n.RG&&(H===n.FLOAT&&(J=n.RG32F),H===n.HALF_FLOAT&&(J=n.RG16F),H===n.UNSIGNED_BYTE&&(J=n.RG8),H===n.UNSIGNED_SHORT&&ue&&(J=ue.RG16_EXT),H===n.SHORT&&ue&&(J=ue.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RG8UI),H===n.UNSIGNED_SHORT&&(J=n.RG16UI),H===n.UNSIGNED_INT&&(J=n.RG32UI),H===n.BYTE&&(J=n.RG8I),H===n.SHORT&&(J=n.RG16I),H===n.INT&&(J=n.RG32I)),y===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGB8UI),H===n.UNSIGNED_SHORT&&(J=n.RGB16UI),H===n.UNSIGNED_INT&&(J=n.RGB32UI),H===n.BYTE&&(J=n.RGB8I),H===n.SHORT&&(J=n.RGB16I),H===n.INT&&(J=n.RGB32I)),y===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),H===n.UNSIGNED_INT&&(J=n.RGBA32UI),H===n.BYTE&&(J=n.RGBA8I),H===n.SHORT&&(J=n.RGBA16I),H===n.INT&&(J=n.RGBA32I)),y===n.RGB&&(H===n.UNSIGNED_SHORT&&ue&&(J=ue.RGB16_EXT),H===n.SHORT&&ue&&(J=ue.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),y===n.RGBA){let K=ce?ys:Je.getTransfer(Q);H===n.FLOAT&&(J=n.RGBA32F),H===n.HALF_FLOAT&&(J=n.RGBA16F),H===n.UNSIGNED_BYTE&&(J=K===st?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&ue&&(J=ue.RGBA16_EXT),H===n.SHORT&&ue&&(J=ue.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(E,y){let H;return E?y===null||y===ln||y===_i?H=n.DEPTH24_STENCIL8:y===Qt?H=n.DEPTH32F_STENCIL8:y===ji&&(H=n.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ln||y===_i?H=n.DEPTH_COMPONENT24:y===Qt?H=n.DEPTH_COMPONENT32F:y===ji&&(H=n.DEPTH_COMPONENT16),H}function w(E,y){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==mt&&E.minFilter!==Ot?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function O(E){let y=new WeakRef(E);i.get(E).__ref=y,g.add(y),x.register(E,y,y)}function P(E){let y=i.get(E).__ref;y!==void 0&&(g.delete(y),x.unregister(y))}function D(E){C(E.target)}function k(E){N(E.target)}function C(E){E.removeEventListener("dispose",D),P(E),I(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&m.delete(E)}function N(E){E.removeEventListener("dispose",k),P(E),G(E)}function z(){for(let E of g){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?N(y):C(y))}g.clear(),m.clear()}function I(E){let y=i.get(E);if(y.__webglInit===void 0)return;let H=E.source,ne=f.get(H);if(ne){let Q=ne[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&R(E),Object.keys(ne).length===0&&f.delete(H)}i.remove(E)}function R(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let H=E.source,ne=f.get(H);delete ne[y.__cacheKey],o.memory.textures--}function G(E){let y=i.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let H=E.depthTexture;if(H&&H.renderTarget===E&&C(H),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let ce=0;ce<y.__webglFramebuffer[Q].length;ce++)n.deleteFramebuffer(y.__webglFramebuffer[Q][ce]);else n.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)n.deleteFramebuffer(y.__webglFramebuffer[Q]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ne=E.textures;for(let Q=0,ce=ne.length;Q<ce;Q++){let ue=i.get(ne[Q]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),o.memory.textures--),i.remove(ne[Q])}i.remove(E)}let B=0;function X(){B=0}function ee(){return B}function re(E){B=E}function Pe(){let E=B;return E>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,E}function V(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function j(E,y){let H=i.get(E);if(E.isVideoTexture&&wt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&H.__version!==E.version){let ne=E.image;if(ne===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(H,E,y);return}}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+y)}function te(E,y){let H=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){tt(H,E,y);return}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+y)}function xe(E,y){let H=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){tt(H,E,y);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+y)}function oe(E,y){let H=i.get(E);if(E.version>0&&H.__version!==E.version){xt(H,E,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+y)}let be={[$r]:n.REPEAT,[pn]:n.CLAMP_TO_EDGE,[Jr]:n.MIRRORED_REPEAT},ze={[mt]:n.NEAREST,[Ao]:n.NEAREST_MIPMAP_NEAREST,[Wl]:n.NEAREST_MIPMAP_LINEAR,[Ot]:n.LINEAR,[Kf]:n.LINEAR_MIPMAP_NEAREST,[gi]:n.LINEAR_MIPMAP_LINEAR},Ae={[tp]:n.NEVER,[tc]:n.ALWAYS,[np]:n.LESS,[jl]:n.LEQUAL,[ip]:n.EQUAL,[ec]:n.GEQUAL,[sp]:n.GREATER,[rp]:n.NOTEQUAL};function Be(E,y){let H=y.magFilter,ne=y.minFilter;if(y.type===Qt&&y.format!==gn&&y.format!==Mn&&e.has("OES_texture_float_linear")===!1&&((H!==mt||ne!==mt&&ne!==Ao)&&mn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=mt,ne=ne!==mt&&ne!==Ot&&y.mipmaps.length>0?Ao:mt),n.texParameteri(E,n.TEXTURE_WRAP_S,be[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,be[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,be[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ze[H]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ze[ne]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Ae[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===mt||y.minFilter!==Wl&&y.minFilter!==gi||y.type===Qt&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Ie(E,y){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",D),O(y));let ne=y.source,Q=f.get(ne);Q===void 0&&(Q={},f.set(ne,Q));let ce=V(y);if(ce!==E.__cacheKey){Q[ce]===void 0&&(Q[ce]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[ce].usedTimes++;let ue=Q[E.__cacheKey];ue!==void 0&&(Q[E.__cacheKey].usedTimes--,ue.usedTimes===0&&R(y)),E.__cacheKey=ce,E.__webglTexture=Q[ce].texture}return H}function De(E,y,H){return Math.floor(Math.floor(E/H)/y)}function rt(E,y,H,ne){let ce=E.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,H,ne,y.data);else{ce.sort((ve,L)=>ve.start-L.start);let ue=0;for(let ve=1;ve<ce.length;ve++){let L=ce[ue],$=ce[ve],ie=L.start+L.count,ae=De($.start,y.width,4),pe=De(L.start,y.width,4);$.start<=ie+1&&ae===pe&&De($.start+$.count-1,y.width,4)===ae?L.count=Math.max(L.count,$.start+$.count-L.start):(++ue,ce[ue]=$)}ce.length=ue+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),he=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let ve=0,L=ce.length;ve<L;ve++){let $=ce[ve],ie=Math.floor($.start/4),ae=Math.ceil($.count/4),pe=ie%y.width,me=Math.floor(ie/y.width),Fe=ae,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,me),t.texSubImage2D(n.TEXTURE_2D,0,pe,me,Fe,se,H,ne,y.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,he)}}function tt(E,y,H){let ne=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ne=n.TEXTURE_3D);let Q=Ie(E,y),ce=y.source;t.bindTexture(ne,E.__webglTexture,n.TEXTURE0+H);let ue=i.get(ce);if(ce.version!==ue.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let se=Je.getPrimaries(Je.workingColorSpace),We=y.colorSpace===On?null:Je.getPrimaries(y.colorSpace),Ce=y.colorSpace===On||se===We?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let K=S(y.image,!1,s.maxTextureSize);K=Ue(y,K);let he=r.convert(y.format,y.colorSpace),ve=r.convert(y.type),L=M(y.internalFormat,he,ve,y.normalized,y.colorSpace,y.isVideoTexture);Be(ne,y);let $,ie=y.mipmaps,ae=y.isVideoTexture!==!0,pe=ue.__version===void 0||Q===!0,me=ce.dataReady,Fe=w(y,K);if(y.isDepthTexture)L=_(y.format===Mn,y.type),pe&&(ae?t.texStorage2D(n.TEXTURE_2D,1,L,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,L,K.width,K.height,0,he,ve,null));else if(y.isDataTexture)if(ie.length>0){ae&&pe&&t.texStorage2D(n.TEXTURE_2D,Fe,L,ie[0].width,ie[0].height);for(let se=0,We=ie.length;se<We;se++)$=ie[se],ae?me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,$.width,$.height,he,ve,$.data):t.texImage2D(n.TEXTURE_2D,se,L,$.width,$.height,0,he,ve,$.data);y.generateMipmaps=!1}else ae?(pe&&t.texStorage2D(n.TEXTURE_2D,Fe,L,K.width,K.height),me&&rt(y,K,he,ve)):t.texImage2D(n.TEXTURE_2D,0,L,K.width,K.height,0,he,ve,K.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ae&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,L,ie[0].width,ie[0].height,K.depth);for(let se=0,We=ie.length;se<We;se++)if($=ie[se],y.format!==hn)if(he!==null)if(ae){if(me)if(y.layerUpdates.size>0){let Ce=hc($.width,$.height,y.format,y.type);for(let ge of y.layerUpdates){let Xe=$.data.subarray(ge*Ce/$.data.BYTES_PER_ELEMENT,(ge+1)*Ce/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,ge,$.width,$.height,1,he,Xe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,$.width,$.height,K.depth,he,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,L,$.width,$.height,K.depth,0,$.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,$.width,$.height,K.depth,he,ve,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,L,$.width,$.height,K.depth,0,he,ve,$.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ae&&pe&&t.texStorage2D(n.TEXTURE_2D,Fe,L,ie[0].width,ie[0].height);for(let se=0,We=ie.length;se<We;se++)$=ie[se],y.format!==hn?he!==null?ae?me&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,$.width,$.height,he,$.data):t.compressedTexImage2D(n.TEXTURE_2D,se,L,$.width,$.height,0,$.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,$.width,$.height,he,ve,$.data):t.texImage2D(n.TEXTURE_2D,se,L,$.width,$.height,0,he,ve,$.data)}else if(y.isDataArrayTexture)if(ae){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,L,K.width,K.height,K.depth),me)if(y.layerUpdates.size>0){let se=hc(K.width,K.height,y.format,y.type);for(let We of y.layerUpdates){let Ce=K.data.subarray(We*se/K.data.BYTES_PER_ELEMENT,(We+1)*se/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,We,K.width,K.height,1,he,ve,Ce)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,he,ve,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,L,K.width,K.height,K.depth,0,he,ve,K.data);else if(y.isData3DTexture)ae?(pe&&t.texStorage3D(n.TEXTURE_3D,Fe,L,K.width,K.height,K.depth),me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,he,ve,K.data)):t.texImage3D(n.TEXTURE_3D,0,L,K.width,K.height,K.depth,0,he,ve,K.data);else if(y.isFramebufferTexture){if(pe)if(ae)t.texStorage2D(n.TEXTURE_2D,Fe,L,K.width,K.height);else{let se=K.width,We=K.height;for(let Ce=0;Ce<Fe;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,L,se,We,0,he,ve,null),se>>=1,We>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let se=n.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==se){se.appendChild(K),m.add(y),se.onpaint=Xe=>{let yt=Xe.changedElements;for(let jt of m)yt.includes(jt.image)&&(jt.needsUpdate=!0)},se.requestPaint();return}let We;try{We=se.getElementImageDefaultSize(K)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;se.requestPaint();return}let Ce=Math.ceil(We.width),ge=Math.ceil(We.height);if(Ce===0||ge===0)return;(pe||E.__width!==Ce||E.__height!==ge)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ce,ge,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=Ce,E.__height=ge),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Ce,height:ge}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ae&&pe){let se=He(ie[0]);t.texStorage2D(n.TEXTURE_2D,Fe,L,se.width,se.height)}for(let se=0,We=ie.length;se<We;se++)$=ie[se],ae?me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,he,ve,$):t.texImage2D(n.TEXTURE_2D,se,L,he,ve,$);y.generateMipmaps=!1}else if(ae){if(pe){let se=He(K);t.texStorage2D(n.TEXTURE_2D,Fe,L,se.width,se.height)}me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,ve,K)}else t.texImage2D(n.TEXTURE_2D,0,L,he,ve,K);T(y)&&y.mipmapsAutoUpdate===!0&&b(ne),ue.__version=ce.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function xt(E,y,H){if(y.image.length!==6)return;let ne=Ie(E,y),Q=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+H);let ce=i.get(Q);if(Q.version!==ce.__version||ne===!0){t.activeTexture(n.TEXTURE0+H);let ue=Je.getPrimaries(Je.workingColorSpace),J=y.colorSpace===On?null:Je.getPrimaries(y.colorSpace),K=y.colorSpace===On||ue===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let he=y.isCompressedTexture||y.image[0].isCompressedTexture,ve=y.image[0]&&y.image[0].isDataTexture,L=[];for(let ge=0;ge<6;ge++)!he&&!ve?L[ge]=S(y.image[ge],!0,s.maxCubemapSize):L[ge]=ve?y.image[ge].image:y.image[ge],L[ge]=Ue(y,L[ge]);let $=L[0],ie=r.convert(y.format,y.colorSpace),ae=r.convert(y.type),pe=M(y.internalFormat,ie,ae,y.normalized,y.colorSpace),me=y.isVideoTexture!==!0,Fe=ce.__version===void 0||ne===!0,se=Q.dataReady,We=w(y,$);Be(n.TEXTURE_CUBE_MAP,y);let Ce;if(y.isDepthTexture){if(pe=_(y.format===Mn,y.type),Fe)if(me)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,pe,$.width,$.height);else for(let ge=0;ge<6;ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pe,$.width,$.height,0,ie,ae,null)}else if(he){me&&Fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,We,pe,$.width,$.height);for(let ge=0;ge<6;ge++){Ce=L[ge].mipmaps;for(let Xe=0;Xe<Ce.length;Xe++){let yt=Ce[Xe];y.format!==hn?ie!==null?me?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,0,0,yt.width,yt.height,ie,yt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,pe,yt.width,yt.height,0,yt.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,0,0,yt.width,yt.height,ie,ae,yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,pe,yt.width,yt.height,0,ie,ae,yt.data)}}}else{if(Ce=y.mipmaps,me&&Fe){Ce.length>0&&We++;let ge=He(L[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,We,pe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(ve){me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,L[ge].width,L[ge].height,ie,ae,L[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pe,L[ge].width,L[ge].height,0,ie,ae,L[ge].data);for(let Xe=0;Xe<Ce.length;Xe++){let jt=Ce[Xe].image[ge].image;me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,0,0,jt.width,jt.height,ie,ae,jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,pe,jt.width,jt.height,0,ie,ae,jt.data)}}else{me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ie,ae,L[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pe,ie,ae,L[ge]);for(let Xe=0;Xe<Ce.length;Xe++){let yt=Ce[Xe];me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,0,0,ie,ae,yt.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,pe,ie,ae,yt.image[ge])}}}T(y)&&y.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),ce.__version=Q.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function je(E,y,H,ne,Q,ce){let ue=r.convert(H.format,H.colorSpace),J=r.convert(H.type),K=M(H.internalFormat,ue,J,H.normalized,H.colorSpace),he=i.get(y),ve=i.get(H);if(ve.__renderTarget=y,!he.__hasExternalTextures){let L=Math.max(1,y.width>>ce),$=Math.max(1,y.height>>ce);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,ce,K,L,$,y.depth,0,ue,J,null):t.texImage2D(Q,ce,K,L,$,0,ue,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),le(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,Q,ve.__webglTexture,0,ot(y)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,Q,ve.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(E,y,H){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let ne=y.depthTexture,Q=ne&&ne.isDepthTexture?ne.type:null,ce=_(y.stencilBuffer,Q),ue=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;le(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot(y),ce,y.width,y.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot(y),ce,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ce,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,E)}else{let ne=y.textures;for(let Q=0;Q<ne.length;Q++){let ce=ne[Q],ue=r.convert(ce.format,ce.colorSpace),J=r.convert(ce.type),K=M(ce.internalFormat,ue,J,ce.normalized,ce.colorSpace);le(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot(y),K,y.width,y.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot(y),K,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,K,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pt(E,y,H){let ne=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(y.depthTexture);Q.__renderTarget=y;let ce=ne?y.depthTexture.image[0]:y.depthTexture.image;(!Q.__webglTexture||ce.width!==y.width||ce.height!==y.height)&&(ce.width=y.width,ce.height=y.height,y.depthTexture.needsUpdate=!0),ne?oe(y.depthTexture,0):j(y.depthTexture,0);let ue=Q.__webglTexture,J=ot(y),K=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,he=y.depthTexture.format===Mn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===gn)le(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,K,ue,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,he,K,ue,0);else if(y.depthTexture.format===Mn)le(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,K,ue,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,he,K,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mt(E){let y=i.get(E),H=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let ne=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ne){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ne.removeEventListener("dispose",Q)};ne.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=ne}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(H)for(let ne=0;ne<6;ne++)pt(y.__webglFramebuffer[ne],E,ne);else E.texture.mipmaps.length>0?pt(y.__webglFramebuffer[0],E,0):pt(y.__webglFramebuffer,E,0);else if(H){y.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ne]),y.__webglDepthbuffer[ne]===void 0)y.__webglDepthbuffer[ne]=n.createRenderbuffer(),Rt(y.__webglDepthbuffer[ne],E,!1);else{let Q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=y.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ce)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Rt(y.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(E,y,H){let ne=i.get(E);y!==void 0&&je(ne.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Mt(E)}function nt(E){let y=E.texture,H=i.get(E),ne=i.get(y);E.addEventListener("dispose",k),O(E);let Q=E.textures,ce=E.isWebGLCubeRenderTarget===!0,ue=Q.length>1;if(ue||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=y.version,o.memory.textures++),ce){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let K=0;K<y.mipmaps.length;K++)H.__webglFramebuffer[J][K]=n.createFramebuffer()}else H.__webglFramebuffer[J]=n.createFramebuffer()}else{if(y.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)H.__webglFramebuffer[J]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ue)for(let J=0,K=Q.length;J<K;J++){let he=i.get(Q[J]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&le(E)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let K=Q[J];H.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let he=r.convert(K.format,K.colorSpace),ve=r.convert(K.type),L=M(K.internalFormat,he,ve,K.normalized,K.colorSpace,E.isXRRenderTarget===!0),$=ot(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,L,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,H.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Rt(H.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),Be(n.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)je(H.__webglFramebuffer[J][K],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else je(H.__webglFramebuffer[J],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(y)?b(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let J=0,K=Q.length;J<K;J++){let he=Q[J],ve=i.get(he),L=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(L=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,ve.__webglTexture),Be(L,he),je(H.__webglFramebuffer,E,he,n.COLOR_ATTACHMENT0+J,L,0),T(he)&&b(L)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(J=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,ne.__webglTexture),Be(J,y),y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)je(H.__webglFramebuffer[K],E,y,n.COLOR_ATTACHMENT0,J,K);else je(H.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,J,0);T(y)?b(J):y.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Mt(E)}function F(E){let y=E.textures;for(let H=0,ne=y.length;H<ne;H++){let Q=y[H];if(T(Q)&&Q.mipmapsAutoUpdate===!0){let ce=A(E),ue=i.get(Q).__webglTexture;t.bindTexture(ce,ue),b(ce),t.unbindTexture()}}}let bt=[];function at(E){if(E.samples>0){if(le(E)===!1){let y=E.textures,H=E.width,ne=E.height,Q=n.COLOR_BUFFER_BIT,ce=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(E),J=y.length>1;if(J)for(let he=0;he<y.length;he++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let he=0;he<y.length;he++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[he]);let ve=i.get(y[he]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ve,0)}n.blitFramebuffer(0,0,H,ne,0,0,H,ne,Q,n.NEAREST),l===!0&&(bt.length=0,bt.push(n.COLOR_ATTACHMENT0+he),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&bt.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let he=0;he<y.length;he++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,ue.__webglColorRenderbuffer[he]);let ve=i.get(y[he]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function ot(E){return Math.min(s.maxSamples,E.samples)}function le(E){let y=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function wt(E){let y=o.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Ue(E,y){let H=E.colorSpace,ne=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==xs&&H!==On&&(Je.getTransfer(H)===st?(ne!==hn||Q!==Yt)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",H)),y}function He(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=X,this.getTextureUnits=ee,this.setTextureUnits=re,this.setTexture2D=j,this.setTexture2DArray=te,this.setTexture3D=xe,this.setTextureCube=oe,this.rebindTextures=Te,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=je,this.useMultisampledRTT=le,this.dispose=z}function FS(n,e){function t(i,s=On){let r,o=Je.getTransfer(s);if(i===Yt)return n.UNSIGNED_BYTE;if(i===Eo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ro)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xl)return n.BYTE;if(i===ql)return n.SHORT;if(i===ji)return n.UNSIGNED_SHORT;if(i===To)return n.INT;if(i===ln)return n.UNSIGNED_INT;if(i===Qt)return n.FLOAT;if(i===cn)return n.HALF_FLOAT;if(i===$l)return n.ALPHA;if(i===Jl)return n.RGB;if(i===hn)return n.RGBA;if(i===gn)return n.DEPTH_COMPONENT;if(i===Mn)return n.DEPTH_STENCIL;if(i===Kl)return n.RED;if(i===Co)return n.RED_INTEGER;if(i===jn)return n.RG;if(i===Po)return n.RG_INTEGER;if(i===Io)return n.RGBA_INTEGER;if(i===ks||i===zs||i===Gs||i===Vs)if(o===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lo||i===No||i===Do||i===Uo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===No)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Do)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fo||i===Oo||i===Bo||i===ko||i===zo||i===Hs||i===Go)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fo||i===Oo)return o===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Bo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ko)return r.COMPRESSED_R11_EAC;if(i===zo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Hs)return r.COMPRESSED_RG11_EAC;if(i===Go)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Vo||i===Ho||i===Wo||i===Xo||i===qo||i===Yo||i===Zo||i===$o||i===Jo||i===Ko||i===Qo||i===jo||i===ea||i===ta)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ho)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$o)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ko)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ea)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ta)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===na||i===ia||i===sa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===na)return o===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ia)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ra||i===oa||i===Ws||i===aa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ra)return r.COMPRESSED_RED_RGTC1_EXT;if(i===oa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ws)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===aa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_i?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var OS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BS=`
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

}`,vc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Is(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Kt({vertexShader:OS,fragmentShader:BS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yn(new Ls(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sc=class extends _n{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,m=null,u=null,f=null,g=null,x=typeof XRWebGLBinding<"u",d=new vc,p={},S=t.getContextAttributes(),T=null,b=null,A=[],M=[],_=new Ke,w=null,O=null,P=new Ft;P.viewport=new dt;let D=new Ft;D.viewport=new dt;let k=[P,D],C=new wo,N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let j=A[V];return j===void 0&&(j=new qi,A[V]=j),j.getTargetRaySpace()},this.getControllerGrip=function(V){let j=A[V];return j===void 0&&(j=new qi,A[V]=j),j.getGripSpace()},this.getHand=function(V){let j=A[V];return j===void 0&&(j=new qi,A[V]=j),j.getHandSpace()};function I(V){let j=M.indexOf(V.inputSource);if(j===-1)return;let te=A[j];te!==void 0&&(te.update(V.inputSource,V.frame,c||o),te.dispatchEvent({type:V.type,data:V.inputSource}))}function R(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",G);for(let V=0;V<A.length;V++){let j=M[V];j!==null&&(M[V]=null,A[V].disconnect(j))}N=null,z=null,d.reset();for(let V in p)delete p[V];if(e.setRenderTarget(T),f=null,u=null,m=null,s=null,b=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),O!==null){let V=O.camera;V.fov=O.fov,V.zoom=O.zoom,V.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return m===null&&x&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",R),s.addEventListener("inputsourceschange",G),S.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,xe=null,oe=null;S.depth&&(oe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=S.stencil?Mn:gn,xe=S.stencil?_i:ln);let be={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(be),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Xt(u.textureWidth,u.textureHeight,{format:hn,type:Yt,depthTexture:new Un(u.textureWidth,u.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let te={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Xt(f.framebufferWidth,f.framebufferHeight,{format:hn,type:Yt,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pe.setContext(s),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function G(V){for(let j=0;j<V.removed.length;j++){let te=V.removed[j],xe=M.indexOf(te);xe>=0&&(M[xe]=null,A[xe].disconnect(te))}for(let j=0;j<V.added.length;j++){let te=V.added[j],xe=M.indexOf(te);if(xe===-1){for(let be=0;be<A.length;be++)if(be>=M.length){M.push(te),xe=be;break}else if(M[be]===null){M[be]=te,xe=be;break}if(xe===-1)break}let oe=A[xe];oe&&oe.connect(te)}}function B(V,j){j===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(j.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let j=V.near,te=V.far;d.texture!==null&&(d.depthNear>0&&(j=d.depthNear),d.depthFar>0&&(te=d.depthFar)),C.near=D.near=P.near=j,C.far=D.far=P.far=te,(N!==C.near||z!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,z=C.far),C.layers.mask=V.layers.mask|6,P.layers.mask=C.layers.mask&-5,D.layers.mask=C.layers.mask&-3;let xe=V.parent,oe=C.cameras;B(C,xe);for(let be=0;be<oe.length;be++)B(oe[be],xe);C.projectionMatrix.copy(P.projectionMatrix),C.projectionMatrixInverse.copy(P.projectionMatrixInverse),O===null&&V.isPerspectiveCamera&&(O={camera:V,fov:V.fov,zoom:V.zoom}),X(V,C,xe)};function X(V,j,te){te===null?V.matrix.copy(j.matrixWorld):(V.matrix.copy(te.matrixWorld),V.matrix.invert(),V.matrix.multiply(j.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(j.projectionMatrix),V.projectionMatrixInverse.copy(j.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Wi*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(C)},this.getCameraTexture=function(V){return p[V]};let ee=null;function re(V,j){if(h=j.getViewerPose(c||o),g=j,h!==null){let te=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let xe=!1;te.length!==C.cameras.length&&(C.cameras.length=0,xe=!0);for(let Ae=0;Ae<te.length;Ae++){let Be=te[Ae],Ie=null;if(f!==null)Ie=f.getViewport(Be);else{let rt=m.getViewSubImage(u,Be);Ie=rt.viewport,Ae===0&&(e.setRenderTargetTextures(b,rt.colorTexture,rt.depthStencilTexture),e.setRenderTarget(b))}let De=k[Ae];De===void 0&&(De=new Ft,De.layers.enable(Ae),De.viewport=new dt,k[Ae]=De),De.matrix.fromArray(Be.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Be.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),Ae===0&&(C.matrix.copy(De.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),xe===!0&&C.cameras.push(De)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){m=i.getBinding();let Ae=m.getDepthInformation(te[0]);Ae&&Ae.isValid&&Ae.texture&&d.init(Ae,s.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),m=i.getBinding();for(let Ae=0;Ae<te.length;Ae++){let Be=te[Ae].camera;if(Be){let Ie=p[Be];Ie||(Ie=new Is,p[Be]=Ie);let De=m.getCameraImage(Be);Ie.sourceTexture=De}}}}for(let te=0;te<A.length;te++){let xe=M[te],oe=A[te];xe!==null&&oe!==void 0&&oe.update(xe,j,c||o)}ee&&ee(V,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let Pe=new Bp;Pe.setAnimationLoop(re),this.setAnimationLoop=function(V){ee=V},this.dispose=function(){}}},kS=new ft,Zp=new Ve;Zp.set(-1,0,0,0,1,0,0,0,1);function zS(n,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function i(d,p){p.color.getRGB(d.fogColor.value,ac(n)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,S,T,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),m(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),u(d,p),p.isMeshPhysicalMaterial&&f(d,p,b)):p.isMeshMatcapMaterial?(r(d,p),g(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),x(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(o(d,p),p.isLineDashedMaterial&&a(d,p)):p.isPointsMaterial?l(d,p,S,T):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Bt&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Bt&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let S=e.get(p),T=S.envMap,b=S.envMapRotation;T&&(d.envMap.value=T,d.envMapRotation.value.setFromMatrix4(kS.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Zp),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function o(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function a(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,S,T){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*S,d.scale.value=T*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function m(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function u(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function f(d,p,S){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bt&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=S.texture,d.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,p){p.matcap&&(d.matcap.value=p.matcap)}function x(d,p){let S=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(S.matrixWorld),d.nearDistance.value=S.shadow.camera.near,d.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function GS(n,e,t,i){let s={},r={};function o(S,T){let b=T.program;i.uniformBlockBinding(S,b,s[S.id])}function a(S,T){let b=s[S.id];b===void 0&&(g(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",d));let A=T.program;i.updateUBOMapping(S,A);let M=e.render.frame;r[S.id]!==M&&(c(S),r[S.id]=M)}function l(S){let T=n.createBuffer(),b=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(S){let T=s[S.id],b=S.uniforms,A=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let M=0,_=b.length;M<_;M++){let w=b[M];if(Array.isArray(w))for(let O=0,P=w.length;O<P;O++)h(w[O],M,O,A);else h(w,M,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,T,b,A){if(u(S,T,b,A)===!0){let M=S.__offset,_=S.value;if(Array.isArray(_)){let w=0;for(let O=0;O<_.length;O++){let P=_[O],D=x(P,!0);m(P,S.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else m(_,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,S.__data)}}function m(S,T,b){typeof S=="number"||typeof S=="boolean"?T[b]=S:S.isMatrix3?(T[b]=S.elements[0],T[b+1]=S.elements[1],T[b+2]=S.elements[2],T[b+3]=0,T[b+4]=S.elements[3],T[b+5]=S.elements[4],T[b+6]=S.elements[5],T[b+7]=0,T[b+8]=S.elements[6],T[b+9]=S.elements[7],T[b+10]=S.elements[8],T[b+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-b),b):S.toArray(T,b)}function u(S,T,b,A){let M=S.value,_=T+"_"+b;if(Array.isArray(M)){A[_]===void 0&&(A[_]=[]);let w=A[_],O=!1;for(let P=0;P<M.length;P++)f(M[P],w,P)===!0&&(O=!0);return O}return f(M,A,_)}function f(S,T,b){if(T[b]===void 0)return typeof S=="number"||typeof S=="boolean"?T[b]=S:ArrayBuffer.isView(S)?T[b]=S.slice():T[b]=S.clone(),!0;{let A=T[b];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return T[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function g(S){let T=S.uniforms,b=0,A=16;for(let _=0,w=T.length;_<w;_++){let O=Array.isArray(T[_])?T[_]:[T[_]];for(let P=0,D=O.length;P<D;P++){let k=O[P],C=Array.isArray(k.value)?k.value:[k.value],N=Array.isArray(T[_])||Array.isArray(k.value),z=b;for(let R=0,G=C.length;R<G;R++){let B=C[R],X=x(B,N),ee=b%A,re=ee%X.boundary,Pe=ee+re;b+=re,Pe!==0&&A-Pe<X.storage&&(b+=A-Pe),R===0&&(z=b),b+=X.storage}let I=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new I((b-z)/Float32Array.BYTES_PER_ELEMENT),k.__offset=z}}let M=b%A;return M>0&&(b+=A-M),S.__size=b,S.__cache={},this}function x(S,T){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function d(S){let T=S.target;T.removeEventListener("dispose",d),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:p}}var VS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bn=null;function HS(){return bn===null&&(bn=new no(VS,16,16,jn,cn),bn.name="DFG_LUT",bn.minFilter=Ot,bn.magFilter=Ot,bn.wrapS=pn,bn.wrapT=pn,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}var fa=class{constructor(e={}){let{canvas:t=ap(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Yt}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=f,d=new Set([Io,Po,Co]),p=new Set([Yt,ln,ji,_i,Eo,Ro]),S=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,_=[],w=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,k=null,C=null,N=null,z=null;this._outputColorSpace=Wt;let I=0,R=0,G=null,B=-1,X=null,ee=new dt,re=new dt,Pe=null,V=new Qe(0),j=0,te=t.width,xe=t.height,oe=1,be=null,ze=null,Ae=new dt(0,0,te,xe),Be=new dt(0,0,te,xe),Ie=!1,De=new fi,rt=new io,tt=!1,xt=!1,je=new ft,Rt=new Y,pt=new dt,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function nt(){return G===null?oe:1}let F=i;function bt(v,U){return t.getContext(v,U)}let at,ot,le,wt,Ue,He,E,y,H,ne,Q,ce,ue,J,K,he,ve,L,$,ie,ae,pe,me;try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ge,!1),F===null){let U="webgl2";if(F=bt(U,v),F===null)throw bt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(v){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Oe("WebGLRenderer: "+v.message),v}function Fe(){at=new ev(F),at.init(),ae=new FS(F,at),ot=new Hy(F,at,e,ae),le=new DS(F,at),ot.reversedDepthBuffer&&u&&le.buffers.depth.setReversed(!0),C=F.createFramebuffer(),N=F.createFramebuffer(),z=F.createFramebuffer(),wt=new iv(F),Ue=new vS,He=new US(F,at,le,Ue,ot,ae,wt),E=new jy(P),y=new n_(F),pe=new Gy(F,y),H=new tv(F,y,wt,pe),ne=new rv(F,H,y,pe,wt),L=new sv(F,ot,He),K=new Wy(Ue),Q=new yS(P,E,at,ot,pe,K),ce=new zS(P,Ue),ue=new MS,J=new RS(at),ve=new zy(P,E,le,ne,g,l),he=new NS(P,ne,ot),me=new GS(F,wt,ot,le),$=new Vy(F,at,wt),ie=new nv(F,at,wt),wt.programs=Q.programs,P.capabilities=ot,P.extensions=at,P.properties=Ue,P.renderLists=ue,P.shadowMap=he,P.state=le,P.info=wt}x!==Yt&&(O=new av(x,t.width,t.height,a,s,r));let se=new Sc(P,F);this.xr=se,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let v=at.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=at.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(v){v===void 0||v===oe||(oe=v,this.setSize(te,xe,!1))},this.getSize=function(v){return v.set(te,xe)},this.setSize=function(v,U,Z=!0){if(se.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}te=v,xe=U,t.width=Math.floor(v*oe),t.height=Math.floor(U*oe),Z===!0&&(t.style.width=v+"px",t.style.height=U+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,v,U)},this.getDrawingBufferSize=function(v){return v.set(te*oe,xe*oe).floor()},this.setDrawingBufferSize=function(v,U,Z){te=v,xe=U,oe=Z,t.width=Math.floor(v*Z),t.height=Math.floor(U*Z),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,v,U)},this.setEffects=function(v){if(x===Yt){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let U=0;U<v.length;U++)if(v[U].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(ee)},this.getViewport=function(v){return v.copy(Ae)},this.setViewport=function(v,U,Z,W){v.isVector4?Ae.set(v.x,v.y,v.z,v.w):Ae.set(v,U,Z,W),le.viewport(ee.copy(Ae).multiplyScalar(nt()).round())},this.getScissor=function(v){return v.copy(Be)},this.setScissor=function(v,U,Z,W){v.isVector4?Be.set(v.x,v.y,v.z,v.w):Be.set(v,U,Z,W),le.scissor(re.copy(Be).multiplyScalar(nt()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(v){le.setScissorTest(Ie=v)},this.setOpaqueSort=function(v){be=v},this.setTransparentSort=function(v){ze=v},this.getClearColor=function(v){return v.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(v=!0,U=!0,Z=!0){let W=0;if(v){let q=!1;if(G!==null){let de=G.texture.format;q=d.has(de)}if(q){let de=G.texture.type,Se=p.has(de),fe=ve.getClearColor(),ye=ve.getClearAlpha(),Le=fe.r,ke=fe.g,$e=fe.b;Se?(S[0]=Le,S[1]=ke,S[2]=$e,S[3]=ye,F.clearBufferuiv(F.COLOR,0,S)):(T[0]=Le,T[1]=ke,T[2]=$e,T[3]=ye,F.clearBufferiv(F.COLOR,0,T))}else W|=F.COLOR_BUFFER_BIT}U&&(W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),k=v},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),O!==null&&O.dispose(),ve.dispose(),ue.dispose(),J.dispose(),He.dispose(),Ue.dispose(),E.dispose(),ne.dispose(),H.dispose(),pe.dispose(),me.dispose(),Q.dispose(),se.dispose(),se.removeEventListener("sessionstart",Nc),se.removeEventListener("sessionend",Dc),ti.stop()};function We(v){v.preventDefault(),ic("WebGLRenderer: Context Lost."),D=!0}function Ce(){ic("WebGLRenderer: Context Restored."),D=!1;let v=wt.autoReset,U=he.enabled,Z=he.autoUpdate,W=he.needsUpdate,q=he.type;Fe(),wt.autoReset=v,he.enabled=U,he.autoUpdate=Z,he.needsUpdate=W,he.type=q}function ge(v){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Xe(v){let U=v.target;U.removeEventListener("dispose",Xe),yt(U)}function yt(v){jt(v),Ue.remove(v)}function jt(v){let U=Ue.get(v).programs;U!==void 0&&(U.forEach(function(Z){Q.releaseProgram(Z)}),(v.isShaderMaterial||v.isNodeMaterial)&&Q.releaseShaderCache(v))}this.renderBufferDirect=function(v,U,Z,W,q,de){U===null&&(U=Mt);let Se=q.isMesh&&q.matrixWorld.determinantAffine()<0,fe=Rm(v,U,Z,W,q);le.setMaterial(W,Se);let ye=Z.index,Le=1;if(W.wireframe===!0){if(ye=H.getWireframeAttribute(Z),ye===void 0)return;Le=2}let ke=Z.drawRange,$e=Z.attributes.position,Ee=ke.start*Le,Ye=(ke.start+ke.count)*Le;de!==null&&(Ee=Math.max(Ee,de.start*Le),Ye=Math.min(Ye,(de.start+de.count)*Le)),ye!==null?(Ee=Math.max(Ee,0),Ye=Math.min(Ye,ye.count)):$e!=null&&(Ee=Math.max(Ee,0),Ye=Math.min(Ye,$e.count));let gt=Ye-Ee;if(gt<0||gt===1/0)return;pe.setup(q,W,fe,Z,ye);let ct,lt=$;if(ye!==null&&(ct=y.get(ye),lt=ie,lt.setIndex(ct)),q.isMesh)W.wireframe===!0?(le.setLineWidth(W.wireframeLinewidth*nt()),lt.setMode(F.LINES)):lt.setMode(F.TRIANGLES);else if(q.isLine){let Pt=W.linewidth;Pt===void 0&&(Pt=1),le.setLineWidth(Pt*nt()),q.isLineSegments?lt.setMode(F.LINES):q.isLineLoop?lt.setMode(F.LINE_LOOP):lt.setMode(F.LINE_STRIP)}else q.isPoints?lt.setMode(F.POINTS):q.isSprite&&lt.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(at.get("WEBGL_multi_draw"))lt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Pt=q._multiDrawStarts,Me=q._multiDrawCounts,Ut=q._multiDrawCount,it=ye?y.get(ye).bytesPerElement:1,ni=Ue.get(W).currentProgram.getUniforms();for(let It=0;It<Ut;It++)ni.setValue(F,"_gl_DrawID",It),lt.render(Pt[It]/it,Me[It])}else if(q.isInstancedMesh)lt.renderInstances(Ee,gt,q.count);else if(Z.isInstancedBufferGeometry){let Pt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Me=Math.min(Z.instanceCount,Pt);lt.renderInstances(Ee,gt,Me)}else lt.render(Ee,gt)};function Lc(v,U,Z,W){k!==null&&v.isNodeMaterial&&k.setObject(W,v),tt===!0&&K.setState(v,Z,!1),v.transparent===!0&&v.side===vn&&v.forceSinglePass===!1?(v.side=Bt,v.needsUpdate=!0,os(v,U,W),v.side=Kn,v.needsUpdate=!0,os(v,U,W),v.side=vn):os(v,U,W)}this.compile=function(v,U,Z=null){Z===null&&(Z=v),k!==null&&k.renderStart(v,U,Z),M=J.get(Z),M.init(U),w.push(M),Z.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),v!==Z&&v.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),k!==null&&k.updateLights(M.state.lightsArray),xt=this.localClippingEnabled,tt=K.init(this.clippingPlanes,xt),tt===!0&&K.setGlobalState(this.clippingPlanes,U),k!==null&&he.render(M.state.shadowsArray,Z,U);let W=new Set;return v.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let de=q.material;if(de)if(Array.isArray(de))for(let Se=0;Se<de.length;Se++){let fe=de[Se];Lc(fe,Z,U,q),W.add(fe)}else Lc(de,Z,U,q),W.add(de)}),M=w.pop(),k!==null&&k.renderEnd(),W},this.compileAsync=function(v,U,Z=null){let W=this.compile(v,U,Z);return new Promise(q=>{function de(){if(W.forEach(function(Se){let ye=Ue.get(Se).currentProgram;(ye===void 0||ye.isReady())&&W.delete(Se)}),W.size===0){q(v);return}setTimeout(de,10)}at.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Aa=null;function Tm(v){Aa&&Aa(v)}function Nc(){ti.stop()}function Dc(){ti.start()}let ti=new Bp;ti.setAnimationLoop(Tm),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(v){Aa=v,se.setAnimationLoop(v),v===null?ti.stop():ti.start()},se.addEventListener("sessionstart",Nc),se.addEventListener("sessionend",Dc),this.render=function(v,U){if(U!==void 0&&U.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;k!==null&&k.renderStart(v,U);let Z=se.enabled===!0&&se.isPresenting===!0,W=O!==null&&(G===null||Z)&&O.begin(P,G);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(U),U=se.getCamera()),v.isScene===!0&&v.onBeforeRender(P,v,U,G),M=J.get(v,w.length),M.init(U),M.state.textureUnits=He.getTextureUnits(),w.push(M),je.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?rt.setFromArrayCamera(U):De.setFromProjectionMatrix(je,$t,U.reversedDepth),xt=this.localClippingEnabled,tt=K.init(this.clippingPlanes,xt),A=ue.get(v,_.length),A.init(),_.push(A),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Se=P.xr.getDepthSensingMesh();Se!==null&&Ta(Se,U,-1/0,P.sortObjects)}Ta(v,U,0,P.sortObjects),A.finish(),k!==null&&k.updateLights(M.state.lightsArray),P.sortObjects===!0&&A.sort(be,ze),Te=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Te&&ve.addToRenderList(A,v),this.info.autoReset===!0&&this.info.reset(),tt===!0&&K.beginShadows();let q=M.state.shadowsArray;if(he.render(q,v,U),tt===!0&&K.endShadows(),(W&&O.hasRenderPass())===!1){let Se=A.opaque,fe=A.transmissive;if(M.setupLights(),U.isArrayCamera){let ye=U.cameras;if(fe.length>0)for(let Le=0,ke=ye.length;Le<ke;Le++){let $e=ye[Le];Fc(Se,fe,v,$e)}Te&&ve.render(v);for(let Le=0,ke=ye.length;Le<ke;Le++){let $e=ye[Le];Uc(A,v,$e,$e.viewport)}}else fe.length>0&&Fc(Se,fe,v,U),Te&&ve.render(v),Uc(A,v,U)}G!==null&&R===0&&(He.updateMultisampleRenderTarget(G),He.updateRenderTargetMipmap(G)),W&&O.end(P),v.isScene===!0&&v.onAfterRender(P,v,U),pe.resetDefaultState(),B=-1,X=null,w.pop(),w.length>0?(M=w[w.length-1],He.setTextureUnits(M.state.textureUnits),tt===!0&&K.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,k!==null&&k.renderEnd()};function Ta(v,U,Z,W){if(v.visible===!1)return;if(v.layers.test(U.layers)){if(v.isGroup)Z=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(U);else if(v.isLight)M.pushLight(v),v.castShadow&&M.pushShadow(v);else if(v.isSprite){let Se=U.isArrayCamera?rt:De;if(!v.frustumCulled||v.intersectsFrustum(Se)){W&&pt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(je);let fe=ne.update(v),ye=v.material;ye.visible&&A.push(v,fe,ye,Z,pt.z,null,U)}}else if(v.isMesh||v.isLine||v.isPoints){let Se=U.isArrayCamera?rt:De;if(!v.frustumCulled||v.intersectsFrustum(Se)){let fe=ne.update(v),ye=v.material;if(W&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),pt.copy(v.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),pt.copy(fe.boundingSphere.center)),pt.applyMatrix4(v.matrixWorld).applyMatrix4(je)),Array.isArray(ye)){let Le=fe.groups;for(let ke=0,$e=Le.length;ke<$e;ke++){let Ee=Le[ke],Ye=ye[Ee.materialIndex];Ye&&Ye.visible&&A.push(v,fe,Ye,Z,pt.z,Ee,U)}}else ye.visible&&A.push(v,fe,ye,Z,pt.z,null,U)}}}let de=v.children;for(let Se=0,fe=de.length;Se<fe;Se++)Ta(de[Se],U,Z,W)}function Uc(v,U,Z,W){let{opaque:q,transmissive:de,transparent:Se}=v;M.setupLightsView(Z),tt===!0&&K.setGlobalState(P.clippingPlanes,Z),W&&le.viewport(ee.copy(W)),q.length>0&&js(q,U,Z),de.length>0&&js(de,U,Z),Se.length>0&&js(Se,U,Z),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Fc(v,U,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let Ee=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new Xt(1,1,{generateMipmaps:!0,type:Ee?cn:Yt,minFilter:gi,samples:Math.max(4,ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let de=M.state.transmissionRenderTarget[W.id],Se=W.viewport||ee;de.setSize(Se.z*P.transmissionResolutionScale,Se.w*P.transmissionResolutionScale);let fe=P.getRenderTarget(),ye=P.getActiveCubeFace(),Le=P.getActiveMipmapLevel();P.setRenderTarget(de),P.getClearColor(V),j=P.getClearAlpha(),j<1&&P.setClearColor(16777215,.5),P.clear(),Te&&ve.render(Z);let ke=P.toneMapping;P.toneMapping=Sn;let $e=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),tt===!0&&K.setGlobalState(P.clippingPlanes,W),js(v,Z,W),He.updateMultisampleRenderTarget(de),He.updateRenderTargetMipmap(de),at.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Ye=0,gt=U.length;Ye<gt;Ye++){let ct=U[Ye],{object:lt,geometry:Pt,material:Me,group:Ut}=ct;if(Me.side===vn&&lt.layers.test(W.layers)){let it=Me.side;Me.side=Bt,Me.needsUpdate=!0,Oc(lt,Z,W,Pt,Me,Ut),Me.side=it,Me.needsUpdate=!0,Ee=!0}}Ee===!0&&(He.updateMultisampleRenderTarget(de),He.updateRenderTargetMipmap(de))}P.setRenderTarget(fe,ye,Le),P.setClearColor(V,j),$e!==void 0&&(W.viewport=$e),P.toneMapping=ke}function js(v,U,Z){let W=U.isScene===!0?U.overrideMaterial:null;for(let q=0,de=v.length;q<de;q++){let Se=v[q],{object:fe,geometry:ye,group:Le}=Se,ke=Se.material;ke.allowOverride===!0&&W!==null&&(ke=W),fe.layers.test(Z.layers)&&Oc(fe,U,Z,ye,ke,Le)}}function Oc(v,U,Z,W,q,de){k!==null&&q.isNodeMaterial&&k.setObject(v,q),v.onBeforeRender(P,U,Z,W,q,de),v.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),q.onBeforeRender(P,U,Z,W,v,de),q.transparent===!0&&q.side===vn&&q.forceSinglePass===!1?(q.side=Bt,q.needsUpdate=!0,P.renderBufferDirect(Z,U,W,q,v,de),q.side=Kn,q.needsUpdate=!0,P.renderBufferDirect(Z,U,W,q,v,de),q.side=vn):P.renderBufferDirect(Z,U,W,q,v,de),v.onAfterRender(P,U,Z,W,q,de)}function Bc(v){let U=0;for(let Z of v)Z.texture!==null&&U++;return U}function os(v,U,Z){U.isScene!==!0&&(U=Mt);let W=Ue.get(v),q=M.state.lights,de=M.state.shadowsArray,Se=q.state.version,fe=Q.getParameters(v,q.state,de,U,Z,M.state.lightProbeGridArray),ye=Q.getProgramCacheKey(fe),Le=W.programs;W.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;let ke=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;W.envMap=E.get(v.envMap||W.environment,ke),W.envMapRotation=W.environment!==null&&v.envMap===null?U.environmentRotation:v.envMapRotation,Le===void 0&&(v.addEventListener("dispose",Xe),Le=new Map,W.programs=Le,W.programVariants=new Map);let $e=Le.get(ye);if($e!==void 0){if(W.currentProgram===$e&&W.lightsStateVersion===Se)return zc(v,fe),$e}else fe.uniforms=Q.getUniforms(v),k!==null&&v.isNodeMaterial&&k.build(v,Z,fe),v.onBeforeCompile(fe,P),$e=Q.acquireProgram(fe,ye),Le.set(ye,$e),W.uniforms=fe.uniforms;let Ee=W.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ee.clippingPlanes=K.uniform),zc(v,fe),W.needsLights=Pm(v),W.lightsStateVersion=Se,W.needsLights&&(Ee.ambientLightColor.value=q.state.ambient,Ee.sunLights.value=q.state.sun,Ee.sunLightShadows.value=q.state.sunShadow,Ee.directionalLights.value=q.state.directional,Ee.directionalLightShadows.value=q.state.directionalShadow,Ee.spotLights.value=q.state.spot,Ee.spotLightShadows.value=q.state.spotShadow,Ee.rectAreaLights.value=q.state.rectArea,Ee.ltc_1.value=q.state.rectAreaLTC1,Ee.ltc_2.value=q.state.rectAreaLTC2,Ee.pointLights.value=q.state.point,Ee.pointLightShadows.value=q.state.pointShadow,Ee.hemisphereLights.value=q.state.hemi,Ee.sunShadowMatrix.value=q.state.sunShadowMatrix,Ee.sunShadowCascade.value=q.state.sunShadowCascade,Ee.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ee.spotLightMatrix.value=q.state.spotLightMatrix,Ee.spotLightMap.value=q.state.spotLightMap,Ee.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Bc(M.state.lightProbeGridArray),W.currentProgram=$e,W.uniformsList=null,$e}function Em(v,U,Z,W,q){let de=Ue.get(v),Se=de.currentProgram.id+","+W+","+q,fe=de.programVariants.get(Se);return fe===void 0?(fe=os(v,U,Z),de.programVariants.set(Se,fe)):(de.currentProgram=fe,de.uniformsList=null,de.outputColorSpace=W,de.toneMapping=q),fe}function kc(v){if(v.uniformsList===null){let U=v.currentProgram.getUniforms();v.uniformsList=ts.seqWithValue(U.seq,v.uniforms)}return v.uniformsList}function zc(v,U){let Z=Ue.get(v);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function Rm(v,U,Z,W,q){U.isScene!==!0&&(U=Mt),He.resetTextureUnits();let de=U.fog,Se=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,fe=G===null?P.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Je.workingColorSpace,ye=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Le=E.get(W.envMap||Se,ye),ke=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,$e=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ee=!!Z.morphAttributes.position,Ye=!!Z.morphAttributes.normal,gt=!!Z.morphAttributes.color,ct=Sn;W.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ct=P.toneMapping);let lt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Pt=lt!==void 0?lt.length:0,Me=Ue.get(W),Ut=M.state.lights;if(tt===!0&&(xt===!0||v!==X)){let ht=v===X&&W.id===B;K.setState(W,v,ht)}let it=!1,ni=!1;W.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==Ut.state.version||q.isBatchedMesh&&Me.batching===!1||!q.isBatchedMesh&&Me.batching===!0||q.isBatchedMesh&&Me.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Me.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Me.instancing===!1||!q.isInstancedMesh&&Me.instancing===!0||q.isSkinnedMesh&&Me.skinning===!1||!q.isSkinnedMesh&&Me.skinning===!0||q.isInstancedMesh&&Me.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Me.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Me.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Me.instancingMorph===!1&&q.morphTexture!==null||Me.envMap!==Le||W.fog===!0&&Me.fog!==de||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==K.numPlanes||Me.numIntersection!==K.numIntersection)||Me.vertexAlphas!==ke||Me.vertexTangents!==$e||Me.morphTargets!==Ee||Me.morphNormals!==Ye||Me.morphColors!==gt||Me.morphTargetsCount!==Pt||Me.numLightProbeGrids!==Bc(M.state.lightProbeGridArray)?it=!0:(Me.outputColorSpace!==fe||Me.toneMapping!==ct)&&(ni=!0):(it=!0,Me.__version=W.version);let It=Me.currentProgram;(it===!0||ni===!0)&&(It=ni===!0?Em(W,U,q,fe,ct):os(W,U,q),k&&W.isNodeMaterial&&k.onUpdateProgram(W,It,Me));let er=!1,kn=!1,ii=!1,et=It.getUniforms(),Ct=Me.uniforms;if(le.useProgram(It.program)&&(er=!0,kn=!0,ii=!0),W.id!==B&&(B=W.id,kn=!0),er||X!==v){le.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),et.setValue(F,"projectionMatrix",v.projectionMatrix),et.setValue(F,"viewMatrix",v.matrixWorldInverse);let At=et.map.cameraPosition;At!==void 0&&At.setValue(F,Rt.setFromMatrixPosition(v.matrixWorld)),ot.logarithmicDepthBuffer&&et.setValue(F,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&et.setValue(F,"isOrthographic",v.isOrthographicCamera===!0),X!==v&&(X=v,kn=!0,ii=!0)}if(Me.needsLights&&(Ut.state.sunShadowMap.length>0&&et.setValue(F,"sunShadowMap",Ut.state.sunShadowMap,He),Ut.state.directionalShadowMap.length>0&&et.setValue(F,"directionalShadowMap",Ut.state.directionalShadowMap,He),Ut.state.spotShadowMap.length>0&&et.setValue(F,"spotShadowMap",Ut.state.spotShadowMap,He),Ut.state.pointShadowMap.length>0&&et.setValue(F,"pointShadowMap",Ut.state.pointShadowMap,He)),q.isSkinnedMesh){et.setOptional(F,q,"bindMatrix"),et.setOptional(F,q,"bindMatrixInverse");let ht=q.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),et.setValue(F,"boneTexture",ht.boneTexture,He))}q.isBatchedMesh&&(et.setOptional(F,q,"batchingTexture"),et.setValue(F,"batchingTexture",q._matricesTexture,He),et.setOptional(F,q,"batchingIdTexture"),et.setValue(F,"batchingIdTexture",q._indirectTexture,He),et.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&et.setValue(F,"batchingColorTexture",q._colorsTexture,He));let en=Z.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&L.update(q,Z,It),(kn||Me.receiveShadow!==q.receiveShadow)&&(Me.receiveShadow=q.receiveShadow,et.setValue(F,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(Ct.envMapIntensity.value=U.environmentIntensity),Ct.dfgLUT!==void 0&&(Ct.dfgLUT.value=HS()),kn){if(et.setValue(F,"toneMappingExposure",P.toneMappingExposure),Me.needsLights&&Cm(Ct,ii),de&&W.fog===!0&&ce.refreshFogUniforms(Ct,de),ce.refreshMaterialUniforms(Ct,W,oe,xe,M.state.transmissionRenderTarget[v.id]),Me.needsLights&&Me.numLightProbeGrids>0){let ht=b,At=0;for(let un of M.state.lightProbeGridArray)un.texture!==null&&(ht.textures[At]=un.texture,ht.min[At]=un.boundingBox.min,ht.max[At]=un.boundingBox.max,ht.resolution[At]=un.resolution,ht.intensity[At]=un.intensity,At++);for(let un in ht)ht[un].length=At;Ct.probesSH.value=ht.textures,Ct.probesMin.value=ht.min,Ct.probesMax.value=ht.max,Ct.probesResolution.value=ht.resolution,Ct.probesIntensity.value=ht.intensity}ts.upload(F,kc(Me),Ct,He)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ts.upload(F,kc(Me),Ct,He),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&et.setValue(F,"center",q.center),et.setValue(F,"modelViewMatrix",q.modelViewMatrix),et.setValue(F,"normalMatrix",q.normalMatrix),et.setValue(F,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let ht=W.uniformsGroups;for(let At=0,un=ht.length;At<un;At++){let Vc=ht[At];me.update(Vc,It),me.bind(Vc,It)}}return It}function Cm(v,U){v.ambientLightColor.needsUpdate=U,v.sunLights.needsUpdate=U,v.sunLightShadows.needsUpdate=U,v.directionalLights.needsUpdate=U,v.directionalLightShadows.needsUpdate=U,v.pointLights.needsUpdate=U,v.pointLightShadows.needsUpdate=U,v.spotLights.needsUpdate=U,v.spotLightShadows.needsUpdate=U,v.rectAreaLights.needsUpdate=U,v.hemisphereLights.needsUpdate=U}function Pm(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(v,U,Z){let W=Ue.get(v);W.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ue.get(v.texture).__webglTexture=U,Ue.get(v.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,U){let Z=Ue.get(v);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(v,U=0,Z=0){G=v,I=U,R=Z;let W=null,q=!1,de=!1;if(v){let fe=Ue.get(v);if(fe.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(F.FRAMEBUFFER,fe.__webglFramebuffer),ee.copy(v.viewport),re.copy(v.scissor),Pe=v.scissorTest,le.viewport(ee),le.scissor(re),le.setScissorTest(Pe),B=-1;return}else if(fe.__webglFramebuffer===void 0)He.setupRenderTarget(v);else if(fe.__hasExternalTextures)He.rebindTextures(v,Ue.get(v.texture).__webglTexture,Ue.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let ke=v.depthTexture;if(fe.__boundDepthTexture!==ke){if(ke!==null&&Ue.has(ke)&&(v.width!==ke.image.width||v.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(v)}}let ye=v.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(de=!0);let Le=Ue.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Le[U])?W=Le[U][Z]:W=Le[U],q=!0):v.samples>0&&He.useMultisampledRTT(v)===!1?W=Ue.get(v).__webglMultisampledFramebuffer:Array.isArray(Le)?W=Le[Z]:W=Le,ee.copy(v.viewport),re.copy(v.scissor),Pe=v.scissorTest}else ee.copy(Ae).multiplyScalar(oe).round(),re.copy(Be).multiplyScalar(oe).round(),Pe=Ie;if(Z!==0&&(W=C),le.bindFramebuffer(F.FRAMEBUFFER,W)&&le.drawBuffers(v,W),le.viewport(ee),le.scissor(re),le.setScissorTest(Pe),q){let fe=Ue.get(v.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,fe.__webglTexture,Z)}else if(de){let fe=U;for(let ye=0;ye<v.textures.length;ye++){let Le=Ue.get(v.textures[ye]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ye,Le.__webglTexture,Z,fe)}}else if(v!==null&&Z!==0){let fe=Ue.get(v.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fe.__webglTexture,Z)}B=-1};function Gc(v){let U=Ue.get(v);return(U.__readFormat!==v.format||U.__readType!==v.type)&&(U.__readFormat=v.format,U.__readType=v.type,U.__formatReadable=ot.textureFormatReadable(v.format),U.__typeReadable=ot.textureTypeReadable(v.type)),U}this.readRenderTargetPixels=function(v,U,Z,W,q,de,Se,fe=0){if(!(v&&v.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ue.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Se!==void 0&&(ye=ye[Se]),Array.isArray(ye)&&(ye=ye[0]),ye){let Le=le.getBoundFramebuffer(F.READ_FRAMEBUFFER);le.bindFramebuffer(F.READ_FRAMEBUFFER,ye);try{let ke=v.textures[fe],$e=ke.format,Ee=ke.type;v.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+fe);let Ye=Gc(ke);if(Ye.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=v.width-W&&Z>=0&&Z<=v.height-q&&F.readPixels(U,Z,W,q,ae.convert($e),ae.convert(Ee),de)}finally{le.bindFramebuffer(F.READ_FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(v,U,Z,W,q,de,Se,fe=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ue.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Se!==void 0&&(ye=ye[Se]),Array.isArray(ye)&&(ye=ye[0]),ye)if(U>=0&&U<=v.width-W&&Z>=0&&Z<=v.height-q){let Le=le.getBoundFramebuffer(F.READ_FRAMEBUFFER);le.bindFramebuffer(F.READ_FRAMEBUFFER,ye);let ke=v.textures[fe],$e=ke.format,Ee=ke.type;v.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+fe);let Ye=Gc(ke);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,gt),F.bufferData(F.PIXEL_PACK_BUFFER,de.byteLength,F.STREAM_READ),F.readPixels(U,Z,W,q,ae.convert($e),ae.convert(Ee),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(F.READ_FRAMEBUFFER,Le);let ct=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await cp(F,ct,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,gt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,de),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(gt),F.deleteSync(ct),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,U=null,Z=0){let W=Math.pow(2,-Z),q=Math.floor(v.image.width*W),de=Math.floor(v.image.height*W),Se=U!==null?U.x:0,fe=U!==null?U.y:0;He.setTexture2D(v,0),le.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Se,fe,q,de),le.unbindTexture()},this.copyTextureToTexture=function(v,U,Z=null,W=null,q=0,de=0){let Se,fe,ye,Le,ke,$e,Ee,Ye,gt,ct=v.isCompressedTexture?v.mipmaps[de]:v.image;if(Z!==null)Se=Z.max.x-Z.min.x,fe=Z.max.y-Z.min.y,ye=Z.isBox3?Z.max.z-Z.min.z:1,Le=Z.min.x,ke=Z.min.y,$e=Z.isBox3?Z.min.z:0;else{let et=Math.pow(2,-q);Se=Math.floor(v.width*et),fe=Math.floor(v.height*et),v.isDataArrayTexture?ye=ct.depth:v.isData3DTexture?ye=Math.floor(ct.depth*et):ye=1,Le=0,ke=0,$e=0}W!==null?(Ee=W.x,Ye=W.y,gt=W.z):(Ee=0,Ye=0,gt=0);let lt=ae.convert(U.format),Pt=ae.convert(U.type),Me;U.isData3DTexture?(He.setTexture3D(U,0),Me=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(He.setTexture2DArray(U,0),Me=F.TEXTURE_2D_ARRAY):(He.setTexture2D(U,0),Me=F.TEXTURE_2D),le.activeTexture(F.TEXTURE0),le.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),le.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),le.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Ut=le.getParameter(F.UNPACK_ROW_LENGTH),it=le.getParameter(F.UNPACK_IMAGE_HEIGHT),ni=le.getParameter(F.UNPACK_SKIP_PIXELS),It=le.getParameter(F.UNPACK_SKIP_ROWS),er=le.getParameter(F.UNPACK_SKIP_IMAGES);le.pixelStorei(F.UNPACK_ROW_LENGTH,ct.width),le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ct.height),le.pixelStorei(F.UNPACK_SKIP_PIXELS,Le),le.pixelStorei(F.UNPACK_SKIP_ROWS,ke),le.pixelStorei(F.UNPACK_SKIP_IMAGES,$e);let kn=v.isDataArrayTexture||v.isData3DTexture,ii=U.isDataArrayTexture||U.isData3DTexture;if(v.isDepthTexture){let et=Ue.get(v),Ct=Ue.get(U),en=Ue.get(et.__renderTarget),ht=Ue.get(Ct.__renderTarget);le.bindFramebuffer(F.READ_FRAMEBUFFER,en.__webglFramebuffer),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let At=0;At<ye;At++)kn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ue.get(v).__webglTexture,q,$e+At),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ue.get(U).__webglTexture,de,gt+At)),F.blitFramebuffer(Le,ke,Le+Se,ke+fe,Ee,Ye,Ee+Se,Ye+fe,F.DEPTH_BUFFER_BIT,F.NEAREST);le.bindFramebuffer(F.READ_FRAMEBUFFER,null),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||v.isRenderTargetTexture||Ue.has(v)){let et=Ue.get(v),Ct=Ue.get(U);le.bindFramebuffer(F.READ_FRAMEBUFFER,N),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let en=0;en<ye;en++)kn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,et.__webglTexture,q,$e+en):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,et.__webglTexture,q),ii?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ct.__webglTexture,de,gt+en):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ct.__webglTexture,de),q!==0?F.blitFramebuffer(Le,ke,Le+Se,ke+fe,Ee,Ye,Ee+Se,Ye+fe,F.COLOR_BUFFER_BIT,F.NEAREST):ii?F.copyTexSubImage3D(Me,de,Ee,Ye,gt+en,Le,ke,Se,fe):F.copyTexSubImage2D(Me,de,Ee,Ye,Le,ke,Se,fe);le.bindFramebuffer(F.READ_FRAMEBUFFER,null),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ii?v.isDataTexture||v.isData3DTexture?F.texSubImage3D(Me,de,Ee,Ye,gt,Se,fe,ye,lt,Pt,ct.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Me,de,Ee,Ye,gt,ct.width,ct.height,ye,lt,ct.data):F.texSubImage3D(Me,de,Ee,Ye,gt,Se,fe,ye,lt,Pt,ct):v.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,de,Ee,Ye,Se,fe,lt,Pt,ct.data):v.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,de,Ee,Ye,ct.width,ct.height,lt,ct.data):F.texSubImage2D(F.TEXTURE_2D,de,Ee,Ye,Se,fe,lt,Pt,ct);le.pixelStorei(F.UNPACK_ROW_LENGTH,Ut),le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,it),le.pixelStorei(F.UNPACK_SKIP_PIXELS,ni),le.pixelStorei(F.UNPACK_SKIP_ROWS,It),le.pixelStorei(F.UNPACK_SKIP_IMAGES,er),de===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Me),le.unbindTexture()},this.initRenderTarget=function(v){Ue.get(v).__webglFramebuffer===void 0&&He.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?He.setTextureCube(v,0):v.isData3DTexture?He.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?He.setTexture2DArray(v,0):He.setTexture2D(v,0),le.unbindTexture()},this.resetState=function(){I=0,R=0,G=null,le.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var WS=[{x:0,y:1,z:0,many:5,turns:1,share:.4},{x:.8,y:-.36,z:.48,many:6,turns:2,share:.35},{x:-.6,y:-.48,z:.64,many:8,turns:2,share:.25}],XS=9;var vi=n=>n.toFixed(4),Mc=`
  uniform vec3 ripple;
  vec3 rippled(vec3 p) {
    float r = max(length(p), 0.0001);
    vec3 n = p / r;
    float sum = ${WS.map(n=>`${vi(n.share)} * sin(dot(n, vec3(${vi(n.x)}, ${vi(n.y)}, ${vi(n.z)})) * ${vi(n.many)} - ripple.z * ${vi(n.turns)})`).join(" + ")};
    return p * (1.0 + ripple.x * sum - ripple.y * (0.5 + 0.5 * sin(r * ${vi(XS)} + ripple.z * 2.0)));
  }`,qS=1.2,YS=[{at:.05,seconds:.24,strength:1},{at:.35,seconds:.26,strength:.65}],$p=.035,Jp=.22;function ZS(n){let e=n%qS;for(let{at:t,seconds:i,strength:s}of YS)if(e>t&&e<t+i)return s*Math.sin(Math.PI*(e-t)/i)**2;return 0}var $s=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i));function Kp(){let n=1,e={voice:0,mic:0},t={voice:0,mic:0},i=0,s=0,r=0;function o(a,l,c){let h=Math.min(1,Math.max(0,l||0));e[a]=$s(e[a],h,h>e[a]?14:5,c),t[a]=$s(t[a],e[a],14,c),t[a]<5e-4&&h===0&&(t[a]=0)}return{step(a,l){n=$s(n,l.free?1:0,l.free?2.5:7,a),o("voice",l.voice/.16,a),o("mic",l.mic/.08,a),i=(i+2.6*a)%(2*Math.PI),l.thinking?(s=$s(s,1,6,a),r+=a):s>0&&(s=s<.002?0:$s(s,0,12,a),r=s===0?0:r+a)},get voice(){return .06*t.voice*n},get mic(){return .03*t.mic*n},get loud(){return t.voice},get phase(){return i},get beat(){return s*n*ZS(r)}}}var JS=1.3,Qp=.9,KS=2.5,QS=20,bc=5,jS=1.5,eM=1.5,tM=6,nM=20,iM=6;function ga(n,e=()=>{},t=()=>!1){let i="sphere",s=null,r=0,o=0,a=0,l=0,c=-1/0,h=-1/0,m=null,u=!1,f=new Map,g=-1/0;function x(A,M,_){s!==null&&f.set(s,g=n()+_),i=A,s=M,d(null),o=n(),a=_,r+=1}function d(A,M=!1){m=A,u=M}function p(A){let M=A?0:Math.min(tM,e(s)?.seconds??0);return l+Math.max(eM,M)}function S(A,M){u&&!M||(c=n(),i==="sphere"||i==="exiting"?x("entering",A,1.1):i==="holding"&&n()>=p(M)?x("morphing",A,Qp):d(A,M))}function T(){let A=e(s);return A?.once?l+A.seconds:Math.min(l+QS,Math.max(l+(A?.seconds??KS),c+bc,h===null?1/0:h+jS))}function b(){d(null),s!==null&&x("exiting",null,JS)}return{cue(A,M){if(A===s){c=n(),M&&!u&&d(null);return}n()<(f.get(A)??-1/0)+nM||!M&&(s!==null||n()<g+iM)||S(A,M&&t(A))},setSpeaking(A){A?h=null:h??=n()},dropWaiting:()=>d(null),end:b,tick(){let A=n();i!=="sphere"&&i!=="holding"&&A>=o+a&&(l=o+a,i=i==="exiting"?"sphere":"holding"),i==="holding"&&(m!==null?A>=p(u)&&x("morphing",m,Qp):A>=T()&&b())},get phase(){return i},get shape(){return s},get turn(){return r},get since(){return o},get seconds(){return a}}}var _t=1.7,ss=Math.PI*2,Bn=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)},wc=(n,e)=>(1-Math.cos(n/e*ss))/2,jp=.18,em=1.6,Ac=.3,ei=256,sM=120,Tc=.12;function tm(n,e){let t=("kind"in n?[n]:n).map(o=>rM(o,e)),i=t.filter(o=>o.light),s=t.filter(o=>o.glow),{positions:r}=e;return{at:o=>{for(let a of t)a.at(o)},place:(o,a)=>{a[0]=(r[o*3]-.5)*_t,a[1]=(r[o*3+1]-.5)*_t,a[2]=r[o*3+2]*_t;for(let l of t)l.place(o,a)},light:()=>{let o=1;for(let a of i)o*=a.light();return o},glow:o=>{let a=1;for(let l of s)a*=l.glow(o);return a}}}function rM(n,{centres:e,along:t,part:i,parts:s}){let r=t.length,o=f=>{let g=f===void 0?-1:s.indexOf(f);return x=>g<0||i[x]===g},a=1,l=0,c=f=>{a=Math.cos(f),l=Math.sin(f)},h=(f,g)=>{let x=g[0];g[0]=x*a+g[2]*l,g[2]=g[2]*a-x*l},m=(f,g)=>{let x=g[0];g[0]=x*a-g[1]*l,g[1]=x*l+g[1]*a},u=(f,g,x)=>c(Math.sin(f/g*ss)*x*(Math.PI/180));switch(n.kind){case"sway":return{at:f=>u(f,n.seconds,n.degrees),place:h};case"rock":return{at:f=>u(f,n.seconds,n.degrees),place:m};case"hands":{let f=s.map(T=>n.pivots?.[T]??n.pivot),g=f.map(([T])=>(T-.5)*_t),x=f.map(([,T])=>(T-.5)*_t),d=s.map(T=>n.turns[T]??0),p=new Float64Array(s.length).fill(1),S=new Float64Array(s.length);return{at:T=>{for(let b=0;b<d.length;b++)d[b]&&(p[b]=Math.cos(T/d[b]*ss),S[b]=-Math.sin(T/d[b]*ss))},place:(T,b)=>{let A=i[T],M=b[0]-g[A],_=b[1]-x[A];b[0]=g[A]+M*p[A]-_*S[A],b[1]=x[A]+M*S[A]+_*p[A]}}}case"flap":{let f=s.indexOf(n.part),g=(n.hinge-.5)*_t;return{at:x=>c(wc(x,n.seconds)*n.degrees*(Math.PI/180)),place:(x,d)=>{if(i[x]!==f)return;let p=d[1]-g;d[1]=g+p*a+d[2]*l,d[2]=d[2]*a-p*l}}}case"pulse":{let f=1,g=o(n.part),[x,d]=(n.centre??[.5,.5]).map(p=>(p-.5)*_t);return{at:p=>{f=1+Math.sin(p/n.seconds*ss)*n.amount},place:(p,S)=>{g(p)&&(S[0]=x+(S[0]-x)*f,S[1]=d+(S[1]-d)*f,S[2]*=f)}}}case"grow":{let f=(n.base-.5)*_t,g=s.map(p=>n.parts.indexOf(p)),x=new Float64Array(s.length).fill(1),d=.5/n.parts.length;return{at:p=>{let S=p/n.seconds%1,T=1-Bn((S-5/6)*6);for(let b=0;b<g.length;b++)g[b]<0||(x[b]=jp+(1-jp)*Bn((S-g[b]*d)/(d*1.5))*T)},place:(p,S)=>{S[1]=f+(S[1]-f)*x[i[p]]}}}case"draw":{let f=Array.from(t,(S,T)=>T).sort((S,T)=>t[S]-t[T]),g=new Float32Array(ei+1),x=new Float32Array(ei+1);for(let S=0,T=0;S<=ei;S++){for(;T<r-2&&t[f[T+1]]<S/ei;)T+=1;let b=f[T],A=f[T+1],M=Math.min(1,Math.max(0,(S/ei-t[b])/(t[A]-t[b])));g[S]=e[b*2]+(e[A*2]-e[b*2])*M,x[S]=e[b*2+1]+(e[A*2+1]-e[b*2+1])*M}for(let S of[g,x])for(let T=0;T<sM;T++)for(let b=1,A=S[0];b<ei;b++){let M=S[b];S[b]=(A+2*M+S[b+1])/4,A=M}let d=(S,T)=>{let b=Math.min(1,Math.max(0,T))*ei,A=Math.min(ei-1,Math.floor(b));return S[A]+(S[A+1]-S[A])*(b-A)},p=0;return{at:S=>{let T=S/n.seconds%1;p=(1+Tc)*Bn(T/.36)*(1-Bn((T-.78)/.22))},place:(S,T)=>{let b=Tc-Math.abs(t[S]-p),A=Math.min(t[S],p)-(b>0?b*b/(4*Tc):0);A>=t[S]||(T[0]+=(d(g,A)-d(g,t[S]))*_t,T[1]+=(d(x,A)-d(x,t[S]))*_t)}}}case"flash":{let f=1;return{at:g=>{f=1-wc(g,n.seconds)*(1-n.low)},place:()=>{},light:()=>f}}case"bob":case"shift":{let f=o(n.part),[g,x]=[(n.x??0)*_t,(n.y??0)*_t],d=n.kind==="bob"?S=>Math.sin(S/n.seconds*ss):S=>wc(S,n.seconds),p=0;return{at:S=>{p=d(S)},place:(S,T)=>{f(S)&&(T[0]+=g*p,T[1]+=x*p)}}}case"flip":return{at:f=>{let g=Math.floor(f/n.seconds),x=f-g*n.seconds-(n.seconds-em);c(-Math.PI*(g+Bn(x/em)))},place:m};case"signal":{let f=s.map(d=>n.parts.indexOf(d)),g=new Float64Array(s.length).fill(1),x=n.parts.length+1;return{at:d=>{let p=d/n.seconds%1*x;for(let S=0;S<f.length;S++){if(f[S]<0)continue;let T=Math.abs((p-f[S]-.5+x*1.5)%x-x/2);g[S]=n.low+(1-n.low)*(1-Bn((T-.3)/.6))}},place:()=>{},glow:d=>g[i[d]]}}case"fall":{let f=s.map(d=>n.parts.indexOf(d)),g=new Float64Array(s.length),x=new Float64Array(s.length).fill(1);return{at:d=>{for(let p=0;p<f.length;p++){if(f[p]<0)continue;let S=Math.max(0,d/n.seconds-f[p]/n.parts.length)%1,T=Math.min(1,S/(1-Ac)),b=Bn((S-(1-Ac))/Ac);g[p]=n.distance*_t*T*T*(1-b),x[p]=T<1?1-Bn((T-.6)/.4):Bn((b-.6)/.4)}},place:(d,p)=>{p[1]-=g[i[d]]},glow:d=>x[i[d]]}}case"acts":{let f=s.map(w=>n.acts[w]??{}),g=f.map(({pivot:w})=>((w?.[0]??.5)-.5)*_t),x=f.map(({pivot:w})=>((w?.[1]??.5)-.5)*_t),d=(w,O,P=1)=>{let D=f.map(N=>N[w]&&as(N[w])),k=new Float64Array(s.length).fill(O);return{now:k,at:N=>{for(let z=0;z<k.length;z++)D[z]&&(k[z]=D[z](N)*P)}}},p=d("x",0,_t),S=d("y",0,_t),T=d("turn",0,Math.PI/180),b=d("wide",1),A=d("high",1),M=d("glow",1),_=[p,S,T,b,A,M];return{at:w=>{let O=n.once?w:w%n.seconds;for(let P of _)P.at(O)},place:(w,O)=>{let P=i[w],D=(O[0]-g[P])*b.now[P],k=(O[1]-x[P])*A.now[P],C=Math.cos(T.now[P]),N=Math.sin(T.now[P]);O[0]=g[P]+D*C-k*N+p.now[P],O[1]=x[P]+D*N+k*C+S.now[P],O[2]*=b.now[P]},glow:w=>M.now[i[w]]}}}}function Ks(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var oM=n=>[...n].reduce((e,t)=>Math.imul(e^t.charCodeAt(0),16777619),2166136261);function aM(n){if("line"in n)return n.line;if("fill"in n)return n.fill;let[e,t,i,s,r]=n.arc,o=Math.max(2,Math.ceil(Math.abs(r-s)/3));return Array.from({length:o+1},(a,l)=>{let c=(s+(r-s)*l/o)*Math.PI/180;return[e+i*Math.cos(c),t+(n.ry??i)*Math.sin(c)]})}var nm=n=>n.slice(1).map(([e,t],i)=>Math.hypot(e-n[i][0],t-n[i][1])),Js=n=>n.reduce((e,t)=>e+t,0);function lM(n){return Math.abs(Js(n.map(([e,t],i)=>{let[s,r]=n[(i+1)%n.length];return(e*r-s*t)/2})))}function cM(n,e,t){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let[o,a]=n[s],[l,c]=n[r];a>t!=c>t&&e<(l-o)*(t-a)/(c-a)+o&&(i=!i)}return i}function hM(n,e){let t=Js(n),i=n.map(o=>o/t*e),s=i.map(Math.floor),r=i.map((o,a)=>a).sort((o,a)=>i[a]-s[a]-(i[o]-s[o]));for(let o=0,a=e-Js(s);o<a;o++)s[r[o]]+=1;return s}function im(n,e,t,i){let s=e,r=1/0;for(let o=t;o<i;o++){if(o===e)continue;let a=(n[e*3]-n[o*3])**2+(n[e*3+1]-n[o*3+1])**2;a<r&&([s,r]=[o,a])}return s}var sm=n=>Math.min(1,Math.max(0,n));function rm(n,e){let t=Ks(oM(n.id)),i=n.depth??.1,s=n.outline.map(aM),r=n.outline.map((g,x)=>"fill"in g?0:Js(nm(s[x]))),o=hM(n.outline.map((g,x)=>("fill"in g?lM(g.fill)*14:r[x])*(g.weight??1)),e),a=[...new Set(n.outline.map(g=>g.part??""))],l={positions:new Float32Array(e*3),centres:new Float32Array(e*2),along:new Float32Array(e),part:new Uint8Array(e),parts:a,links:new Uint16Array},c=[],h=Js(r)||1,m=0,u=0,f=(g,x,d,p,S,T)=>{l.positions.set([sm(x),sm(d),(t()-.5)*i],u*3),l.centres.set([p,S],u*2),l.along[u]=T,l.part[u]=a.indexOf(g.part??""),u+=1};return n.outline.forEach((g,x)=>{let d=s[x],p=o[x],S=u;if("fill"in g){let A=d.map(([D])=>D),M=d.map(([,D])=>D),[_,w]=[Math.min(...A),Math.min(...M)],[O,P]=[Math.max(...A)-_,Math.max(...M)-w];for(let D=0,k=1;D<p;k++){let C=_+k*.7548776662466927%1*O,N=w+k*.5698402909980532%1*P;cM(d,C,N)&&(f(g,C,N,C,N,0),D+=1)}for(let D=S;D<u;D++){let k=im(l.positions,D,S,u);(k>D||k<D&&im(l.positions,k,S,u)!==D)&&c.push(D,k)}return}let T=nm(d),b=g.width??.035;for(let A=0,M=0,_=0;A<p;A++){let w=(A+.5)/p*r[x];for(;M<T.length-1&&_+T[M]<w;)_+=T[M++];let[O,P]=d[M],[D,k]=d[M+1],C=(w-_)/T[M],N=O+(D-O)*C,z=P+(k-P)*C,I=(A*.6180339887498949%1-.5)*b;f(g,N-(k-P)/T[M]*I,z+(D-O)/T[M]*I,N,z,(m+w)/h),A&&c.push(u-2,u-1)}m+=r[x]}),l.links=Uint16Array.from(c),l}var Ec=.32,om=.35,uM=.32,am=.12,dM=1,xa=.05,lm=.8,fM=.003,_a=n=>n<=0?0:n>=1?1:n*n*n*(n*(n*6-15)+10);function cm(n,e,t){let i=Array.from({length:n},(o,a)=>a).sort((o,a)=>e(o)-e(a)),s=Math.ceil(Math.sqrt(n)),r=[];for(let o=0;o<n;o+=s)r.push(...i.slice(o,o+s).sort((a,l)=>t(a)-t(l)));return r}function hm(n){let e=n,t=0;return{value:n,speed:0,begin(){e=this.value,t=this.speed},toward(i,s,r,o){let a=e+t*r;this.set(a+(i-a)*s,o)},set(i,s){this.speed=(i-this.value)/s,this.value=i}}}function um(n,e){let t=n.length/3,i=Float32Array.from(n),s=Float32Array.from(n),r=new Float32Array(t*3),o=new Float32Array(t*3),a=new Float32Array(t),l=Float32Array.from({length:t},Ks(7)),c=new Float64Array(3),h=new Float64Array(3),m=cm(t,V=>n[V*3],V=>n[V*3+1]),u=new Map(e.map(V=>[V.id,V])),f=new Map;function g(V){let j=f.get(V);if(j)return j;let te=u.get(V),xe=rm(te,t),oe=cm(t,Ie=>xe.positions[Ie*3],Ie=>xe.positions[Ie*3+1]),be=new Uint32Array(t),ze=new Uint16Array(t);oe.forEach((Ie,De)=>{be[m[De]]=Ie,ze[Ie]=m[De]});let Ae=xe.links.map(Ie=>ze[Ie]),Be={shape:te,places:xe.positions,mover:tm(te.motion,xe),place:be,pairs:Ae};return f.set(V,Be),Be}let x=0,d=ga(()=>x,V=>u.get(V)?.scene,V=>u.get(V)?.urgent??!1),p=0,S=!0,T=hm(0),b=hm(Ec),A=null,M=null,_=0,w=0,O=xa,P=0,D=0,k=null,C=1,N=null,z=1,I=new Float32Array(t).fill(1),R=!1;function G(){p=d.turn,s.set(i),r.set(o),M=k,P=_,D=w,M&&(B(M,_,s,-1,i),B(M,_,r,-1/O,o),B(M,_-w*O,r,1/O,r)),k=d.shape===null?null:g(d.shape),_=w=0,S=!1;for(let V=0;V<t;V++){let j=.5+.3*(s[V*3]+.5*s[V*3+1]);a[V]=Math.min(1,Math.max(0,j*.8+l[V]*.2))*om}b.begin(),T.begin(),d.shape===null?A=null:A??=Math.round(T.value/(2*Math.PI))*2*Math.PI}function B(V,j,te,xe,oe){V.mover.at(j);for(let be=0;be<t;be++){V.mover.place(V.place[be],c);for(let ze=0;ze<3;ze++)te[be*3+ze]=oe[be*3+ze]+xe*c[ze]}}let X=()=>(x-d.since)/d.seconds,ee=()=>am*(1-Math.exp((d.since-x)/am));function re(V){M||h.fill(0);let j=X(),te=ee(),xe=k,oe=Math.min(1,j),be=oe*oe*oe-oe*oe*oe*oe/2,ze=d.seconds*(be+Math.max(0,j-1));w=(ze-_)/V,_=ze,O=V,xe?.mover.at(ze);let Ae=j<1?M:null;Ae?.mover.at(P+D*d.seconds*(oe-be));for(let Be=0;Be<t;Be++){let Ie=Be*3;xe?xe.mover.place(xe.place[Be],c):(c[0]=n[Ie],c[1]=n[Ie+1],c[2]=n[Ie+2]);let De=(j-a[Be])/(1-om),rt=c[0],tt=c[1],xt=c[2];if(De<1){let je=_a(De);Ae?.mover.place(Ae.place[Be],h);let Rt=h[0]+s[Ie]+r[Ie]*te,pt=h[1]+s[Ie+1]+r[Ie+1]*te,Mt=h[2]+s[Ie+2]+r[Ie+2]*te;if(rt=Rt+(rt-Rt)*je,tt=pt+(tt-pt)*je,xt=Mt+(xt-Mt)*je,De>0){let Te=uM*16*De*De*(1-De)*(1-De),nt=rt-tt*Te;tt+=rt*Te,rt=nt}}o[Ie]=(rt-i[Ie])/V,o[Ie+1]=(tt-i[Ie+1])/V,o[Ie+2]=(xt-i[Ie+2])/V,i[Ie]=rt,i[Ie+1]=tt,i[Ie+2]=xt}b.toward(xe?0:Ec,_a(j),te,V)}function Pe(V){let j=1-Math.exp(-10*V);R=!1;for(let te=0;te<t;te++){let xe=k?k.mover.glow(k.place[te]):1;I[te]+=(xe-I[te])*j,I[te]<.998?R=!0:xe===1&&(I[te]=1)}}return{positions:i,step(V,j){V>dM&&d.end();let te=Math.min(V,xa);if(!(te>0))return;d.tick(),d.turn!==p&&G();let xe=d.phase==="sphere";x+=te,S||(re(te),xe&&(S=!0,o.fill(0))),A===null?T.set(T.value+(j+(T.speed-j)*Math.exp(-5*te))*te,te):T.toward(A,_a(X()),ee(),te),C<fM&&(N=k);let oe=N===k&&X()>.6,be=S||oe?N===null?1:lm:0;C+=(be-C)*(1-Math.exp((be?-4:-10)*te));let ze=M?M.mover.light():1,Ae=ze+((k?k.mover.light():1)-ze)*_a(X());z+=(Ae-z)*(1-Math.exp(-6*te)),(k||R)&&Pe(te)},place(V){if(!(V!==null&&!u.has(V))){if(k=N=V===null?null:g(V),k)for(let j=0;j<t;j++){let te=k.place[j]*3;i[j*3]=(k.places[te]-.5)*_t,i[j*3+1]=(k.places[te+1]-.5)*_t,i[j*3+2]=k.places[te+2]*_t}else i.set(n);T.value=0,b.value=k?0:Ec,C=k?lm:1}},cue(V,j){u.has(V)&&d.cue(V,j)},setSpeaking:d.setSpeaking,dropWaiting:d.dropWaiting,end:d.end,get resting(){return S&&d.phase==="sphere"},get phase(){return d.phase},get shape(){return d.shape},get tint(){return k?.shape.tint??null},get yaw(){return T.value},get tilt(){return b.value},get links(){return C},get pairs(){return N?.pairs??null},glows:I,get light(){return z}}}var Cc=1400,rs=500,pM=.225,gm=.62,dm=.37,mM=.44,Si=2.6,Rc=-2,gM=.7,_M=.05,va=.15,xM=.25,yM=.15,vM=.09,SM=2.5,MM=.9,bM=.45,ya=n=>n<=0?0:n>=1?1:n*n*(3-2*n),Qs=[{across:1,up:0,speed:.21,swell:.083,start:1.1,run:.05,depth:.5},{across:0,up:1,speed:.21,swell:.067,start:.3,run:-.06,depth:-.6},{across:1,up:1,speed:.17,swell:.109,start:2.6,run:.08,depth:.7},{across:1,up:-1,speed:.13,swell:.127,start:4.2,run:-.09,depth:-.4},{across:2,up:1,speed:.08,swell:.151,start:5.3,run:.11,depth:.9}],fm=.2;function wM(n,e){let t=Qs.length,i=new Float64Array(t),s=new Float64Array(t),r=new Float64Array(t),o=new Float64Array(t),a=new Float64Array(t),l=0,c=0;function h(m,u){for(let f=0;f<t;f++)i[f]=2*Math.PI*Qs[f].across/m,s[f]=2*Math.PI*Qs[f].up/u}return h(n,e),{fit:h,at(m){for(let f=0;f<t;f++){let g=Qs[f],x=va*g.speed*Math.sin(g.swell*m+g.start)/Math.hypot(i[f],s[f]);o[f]=-s[f]*x,a[f]=i[f]*x,r[f]=g.start*2+g.run*m}let u=.5+.9*Math.sin(.018*m)+.012*m;l=va*fm*Math.cos(u),c=va*fm*Math.sin(u)},flow(m,u,f,g){let x=l,d=c;for(let p=0;p<t;p++){let S=Math.cos(i[p]*m+s[p]*u+r[p]+Qs[p].depth*f);x+=o[p]*S,d+=a[p]*S}g[0]=x,g[1]=d}}}function AM(n,e){let t=e/n,i=Math.min(1,Math.max(0,(1.5-t)/(1.5-1.1)));return Math.round(rs+(Cc-rs)*(Number.isFinite(i)?i:0))}var pm=40;function _m(n=90,e=45){let t=[],i=0,s=0,r=!1;return o=>{if(r||!(o>0)||o>250||++i<=n||t.push(o)<e)return null;let a=t.sort((l,c)=>l-c)[e>>1];return t=[],i=0,s?(r=!0,AM(s,a)):(s=a,Cc)}}var mm={speaking:!1,forming:!1};function xm(n,e,t=Cc){let i=Ks(23),s=new Float32Array(t*3),r=new Float32Array(t),o=new Float32Array(t),a=new Float32Array(t),l=n,c=e;for(let b=0;b<t;b++)s[b*3]=l.left+i()*(l.right-l.left),s[b*3+1]=l.bottom+i()*(l.top-l.bottom),s[b*3+2]=i()<_M?.2+i()*(gM-.2):Rc+i()*(0-Rc),o[b]=dm+i()*(mM-dm),a[b]=.75+.25*i();let h=new Float64Array(t*2);for(let b=0;b<t;b++)h[b*2]=s[b*3],h[b*2+1]=s[b*3+1];let m=wM(l.right-l.left,l.top-l.bottom),u=new Float64Array(2),f=0,g=0,x=0,d=0,p=Math.min(rs,t),S=p;function T(b,A){let M=Math.min(Math.max(b,0)||0,xa);f+=M,g+=((A.speaking?xM:0)+yM*(A.loud??0)-g)*(1-Math.exp(-1.5*M));let _=1-Math.exp(-(A.forming?SM:MM)*M);x+=((A.forming?1:0)-x)*_,d+=(x-d)*_;let w=Math.min(t,Math.ceil(p));p+=(S-p)*(1-Math.exp(-2*M));let O=Math.max(w,Math.min(t,Math.ceil(p)));m.at(f);let P=l.right-l.left,D=l.top-l.bottom,k=P>2*c&&D>2*c;for(let C=0;C<O;C++){let N=C*3,z=h[C*2],I=h[C*2+1],R=s[N+2];m.flow(z,I,R,u);let G=Math.max(0,R/Rc),B=(1-(1-bM)*G)*(1+g)*M;z+=u[0]*B,I+=u[1]*B,k&&(z<l.left?z+=P:z>l.right&&(z-=P),I<l.bottom?I+=D:I>l.top&&(I-=D)),h[C*2]=z,h[C*2+1]=I;let X=Math.sqrt(z*z+I*I),ee=ya((X-.7)/.5)*(1-ya((X-1.3)/1.2)),re=X>0?1-vM*d*ee/X:1;s[N]=z*re,s[N+1]=I*re;let Pe=Math.min(z-l.left,l.right-z,I-l.bottom,l.top-I),V=Math.min(1,Math.sqrt(u[0]*u[0]+u[1]*u[1])/(va*.7)),j=pM*a[C]*(1-.25*G)*(.6+.4*V);j*=k?ya(Pe/c):0,R>0&&(j*=ya((X-1.25)/.3)),j*=Math.min(1,Math.max(0,(p-C)/pm)),r[C]=j}}return T(0,mm),{positions:s,lights:r,sizes:o,step:T,resize(b,A){let M=(b.right-b.left)/(l.right-l.left),_=(b.top-b.bottom)/(l.top-l.bottom);for(let w=0;w<t;w++)h[w*2]=b.left+(h[w*2]-l.left)*M,h[w*2+1]=b.bottom+(h[w*2+1]-l.bottom)*_;m.fit(b.right-b.left,b.top-b.bottom),l=b,c=A,T(0,mm)},setCount(b){S=b<t?b:t+pm},get drawn(){return Math.min(t,Math.ceil(p))}}}function Pc(n,e){let t=Math.min(n,e)*.32,i=n/2/t,s=e/2/t;return{radius:t,box:{left:-i,right:i,bottom:-s,top:s},edge:28/t,dot:Math.min(1,Math.max(.6,t/200)),sparse:n<700}}var TM=[255,170,60],EM=[255,70,60],RM=150,CM=.6,PM=.4;function Sa(n,e){switch(n){case"connecting":return TM;case"error":return EM;case"ready":return[95,235,120];case"hearing":return e.map(t=>t+(255-t)*PM);case"idle":return e.map(t=>t+(RM-t)*CM);default:return e}}var ym={idle:{spin:.072,pulse:.01,rate:1.4},connecting:{spin:.072,pulse:.05,rate:2.4,dim:.55},ready:{spin:.072,pulse:0,rate:1.4},hearing:{spin:.12,pulse:.06,rate:9},thinking:{spin:.36,pulse:0,rate:1.4},speaking:{spin:.11,pulse:.01,rate:1.4},working:{spin:.36,pulse:.02,rate:1.4},error:{spin:.048,pulse:.09,rate:1.4}},Ma=n=>1-Math.exp(-3*n);function vm(n,e,t){let i=Ma(t);return[n[0]+(e[0]-n[0])*i,n[1]+(e[1]-n[1])*i,n[2]+(e[2]-n[2])*i]}function IM(n,e=Math.random){let t=new Float32Array(n*3),i=new Float32Array(n),s=new Float32Array(n);for(let r=0;r<n;r++){let o=e()*2-1,a=e()*Math.PI*2,l=Math.pow(e(),r<n/2?1.15:.5),c=Math.sqrt(1-o*o);t.set([l*c*Math.cos(a),l*o,l*c*Math.sin(a)],r*3),i[r]=.45+e()*1.1,s[r]=e()*Math.PI*2}return{positions:t,sizes:i,phases:s}}function LM(n,e=3,t=.03){let i=n.length/3,s=new Set;for(let o=0;o<i;o++){let a=[];for(let l=0;l<i;l++){if(l===o)continue;let c=n[o*3]-n[l*3],h=n[o*3+1]-n[l*3+1],m=n[o*3+2]-n[l*3+2],u=c*c+h*h+m*m;u<t&&a.push([u,l])}a.sort((l,c)=>l[0]-c[0]);for(let[,l]of a.slice(0,e))s.add(Math.min(o,l)*i+Math.max(o,l))}let r=[...s].sort((o,a)=>o-a);return Uint16Array.from(r.flatMap(o=>[Math.floor(o/i),o%i]))}var NM=`${Mc}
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
    vDepth = ${Si} / -view.z;
    vGlow = glow;
    vTwinkle = 0.65 + 0.35 * sin(time * 2.0 + phase);
    gl_PointSize = size * vDepth * 6.0 * dpr;
    gl_Position = projectionMatrix * view;
  }`,DM=`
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
  }`,UM=`${Mc}
  attribute float glow;
  varying float vGlow;
  varying float vDepth;
  void main() {
    vGlow = glow;
    vec4 view = modelViewMatrix * vec4(rippled(position), 1.0);
    vDepth = ${Si} / -view.z;
    gl_Position = projectionMatrix * view;
  }`,FM=`
  uniform vec3 colour;
  uniform float links;
  varying float vGlow;
  varying float vDepth;
  void main() {
    gl_FragColor = vec4(colour, vGlow * links * clamp(0.16 + (vDepth - 0.7) * 0.45, 0.0, 1.0));
  }`,OM=`
  attribute float size;
  attribute float light;
  uniform float dpr;
  varying float vLight;
  void main() {
    vec4 view = modelViewMatrix * vec4(position.xy * (1.0 - position.z / ${Si}), position.z, 1.0);
    vLight = light;
    gl_PointSize = size * ${Si} / -view.z * 6.0 * dpr;
    gl_Position = projectionMatrix * view;
  }`,BM=`
  uniform vec3 colour;
  uniform float light;
  varying float vLight;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    gl_FragColor = vec4(colour, vLight * light * (1.0 - smoothstep(0.6, 1.0, d)));
  }`;function kM([n,e,t],i){i.set((n*.55+101.25)/255,(e*.55+101.25)/255,(t*.55+101.25)/255)}function Sm(n){try{return n()||0}catch{return 0}}var Mm=1100,bm=400,zM=()=>({setLook(){},setMeters(){},showShape(){},setAccent(){},resize(){},dispose(){}});function wm(n,{accent:e,reducedMotion:t,shapes:i}){let s;try{s=new fa({canvas:n,alpha:!0,antialias:!0})}catch{return zM()}let r=new ws,o=new Ft(50,1,.1,20);o.position.z=Si;let a={colour:{value:new Y},time:{value:0},ripple:{value:new Y},links:{value:1},light:{value:1},dpr:{value:1}},l=(Te,nt,F=a)=>new Kt({uniforms:F,vertexShader:Te,fragmentShader:nt,transparent:!0,blending:Fs,depthTest:!1,depthWrite:!1}),c=IM(Mm),h=um(c.positions,si),m=new St(h.positions,3).setUsage(xi),u=new St(h.glows,1).setUsage(xi),f=new Gt().setAttribute("position",m).setAttribute("glow",u).setAttribute("size",new St(c.sizes,1)).setAttribute("phase",new St(c.phases,1)),g=new Gt().setAttribute("position",m).setAttribute("glow",u),x=new St(LM(c.positions),1);g.setIndex(x);let d=null,p=new St(new Uint16Array(Mm*2),1).setUsage(xi);function S(Te){d=Te,Te&&(p.array.set(Te),p.needsUpdate=!0),g.setIndex(Te?p:x),g.setDrawRange(0,(Te??x.array).length)}let T=new Rs(g,l(UM,FM)),b=new Zi(f,l(NM,DM)),A=new Ln;A.add(T,b);let M=Pc(bm,bm),_=xm(M.box,M.edge),w=new St(_.positions,3).setUsage(xi),O=new St(_.lights,1).setUsage(xi),P=new Gt().setAttribute("position",w).setAttribute("light",O).setAttribute("size",new St(_.sizes,1)),D={colour:{value:new Y},light:{value:1},dpr:a.dpr},k=new Zi(P,l(OM,BM,D));r.add(A,k);let C=[T,b,k];for(let Te of C)Te.frustumCulled=!1;function N(){w.needsUpdate=!0,O.needsUpdate=!0,P.setDrawRange(0,_.drawn)}let z=_m(),I=rs,R=!0,G=Kp(),B={speaking:!1,forming:!1,loud:0},X={voice:0,mic:0,thinking:!1,free:!0},ee=null,re="idle",Pe=Sa(re,e),V=Pe,{spin:j,pulse:te}=ym[re],xe=0,oe=0,be=0,ze=0,Ae=!1,Be=!1,Ie,De=()=>{let Te=h.tint;return Te?[...Te]:Sa(re,e)};function rt(){let Te=xe*(1-Math.sin(oe))/2;A.scale.setScalar(1+Math.sin(oe)*te+$p*G.beat),A.rotation.set(h.tilt,h.yaw,0),h.pairs!==d&&S(h.pairs);let nt=h.light*(1-Te)*(1+Jp*G.beat);a.colour.value.set(V[0]/255,V[1]/255,V[2]/255),a.ripple.value.set(G.voice,G.mic,G.phase),a.links.value=h.links*nt,a.light.value=nt,kM(Pe,D.colour.value),D.light.value=1-gm*Te,s.render(r,o)}function tt(Te){ze=requestAnimationFrame(tt);let nt=Math.max(Te-be,0)/1e3,F=Math.min(nt,.1);be=Te;let bt=ym[re];j+=(bt.spin-j)*Ma(F),te+=(bt.pulse-te)*Ma(F),xe+=((bt.dim??0)-xe)*Ma(F),oe+=bt.rate*F,a.time.value+=F;let at=!h.resting;h.step(nt,j),at&&(m.needsUpdate=!0),u.needsUpdate=!0,X.voice=re==="speaking"?Sm(()=>ee?.voice()):0,X.mic=re==="hearing"?Sm(()=>ee?.mic()):0,X.thinking=re==="thinking",X.free=h.resting,G.step(F,X),B.speaking=re==="speaking",B.loud=G.loud,B.forming=h.phase==="entering"||h.phase==="morphing",_.step(nt,B),N();let ot=R?null:z(nt*1e3);ot!==null&&_.setCount(I=ot),Pe=vm(Pe,Sa(re,e),F),V=vm(V,De(),F),rt()}let xt=()=>!Be&&Ae&&!document.hidden;function je(){!t||!xt()||(Pe=Sa(re,e),V=De(),te=0,rt())}function Rt(){if(t)return je();let Te=xt();Te!==(ze!==0)&&(Te?(be=performance.now(),ze=requestAnimationFrame(tt)):(h.end(),cancelAnimationFrame(ze),ze=0))}function pt(Te){clearTimeout(Ie),h.place(Te),m.needsUpdate=!0,Te!==null&&(Ie=setTimeout(()=>pt(null),bc*1e3)),je()}let Mt={setLook(Te){Be||(re=Te,h.setSpeaking(re==="speaking"),re==="hearing"&&h.dropWaiting(),je())},setMeters(Te){Be||(ee=Te)},showShape(Te){Be||!i||Te!==null&&!si.some(nt=>nt.id===Te)||(t?pt(Te):Te===null?h.end():ze&&h.cue(Te,!0))},setAccent(Te){Be||(e=Te,je())},resize(Te,nt){if(!Be){if(Ae=Te>0&&nt>0,Ae){let F=Math.min(window.devicePixelRatio||1,2);s.setPixelRatio(F),s.setSize(Te,nt,!1);let{radius:bt,box:at,edge:ot,...le}=Pc(Te,nt);a.dpr.value=F*le.dot,o.aspect=Te/nt,o.fov=oc.radToDeg(2*Math.atan(nt/(2*bt*Si))),o.updateProjectionMatrix(),_.resize(at,ot),R!==le.sparse&&(R=le.sparse,_.setCount(R?rs:I)),N(),ze&&rt()}Rt()}},dispose(){if(!Be){Be=!0,cancelAnimationFrame(ze),ze=0,clearTimeout(Ie),document.removeEventListener("visibilitychange",Rt),ee=null;for(let Te of C)Te.geometry.dispose(),Te.material.dispose();s.dispose(),s.forceContextLoss()}}};return document.addEventListener("visibilitychange",Rt),Mt.resize(n.clientWidth,n.clientHeight),Mt}var GM=100,VM={entering:"enter",morphing:"morph",exiting:"exit"},Ic=new Map(si.map(n=>[n.id,n]));function Am(n,e){let t,i=Vd({makeContext:()=>t=new AudioContext,hidden:()=>document.hidden,still:e,storage:{getItem:()=>n,setItem(){}}}),s=ga(()=>performance.now()/1e3,l=>Ic.get(l)?.scene,l=>Ic.get(l)?.urgent??!1),r=0,o;function a(){s.tick(),s.turn!==r&&(r=s.turn,i.shape(VM[s.phase],Ic.get(s.shape??"")?.family??null)),clearTimeout(o),s.phase!=="sphere"&&(o=setTimeout(a,GM))}return{allow:i.allow,call:i.call,shape(l){l===null?s.end():s.cue(l,!0),a()},phase(l){i.setVoice(l==="speaking"),s.setSpeaking(l==="speaking"),l==="hearing"&&s.dropWaiting()},dispose(){clearTimeout(o),i.hush(),t?.close().catch(()=>{})}}}var HM=6e3,WM=3e4,XM=new Set(["user","silence","max_length","daily_limit","replaced"]),qM="var(--primary-color, rgb(3, 169, 244))",YM=[3,169,244],ZM=`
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
`,$M=`<style>${ZM}</style>
  <ha-card><h2 hidden></h2><button type="button"></button><p aria-live="polite"></p><a hidden></a></ha-card>
  <span class="probe" hidden></span>`,JM=(n,e)=>JSON.stringify(n)===JSON.stringify(e),ba=class extends HTMLElement{static getStubConfig(){return{}}static getConfigForm=$d;config={type:""};home;inEditor=!1;info=null;asking=!1;askLater;call=null;phase=null;message=null;meters=null;failed=!1;calmDown;orb=null;sounds=null;motion;observers=[];size={width:0,height:0};inView=!0;titleLine;button;line;link;probe;constructor(){super();let e=this.attachShadow({mode:"open"});e.innerHTML=$M,this.titleLine=e.querySelector("h2"),this.button=e.querySelector("button"),this.line=e.querySelector("p"),this.link=e.querySelector("a"),this.probe=e.querySelector(".probe"),this.button.addEventListener("click",()=>this.safely(()=>this.tap())),this.link.addEventListener("click",t=>this.safely(()=>this.follow(t)))}setConfig(e){Zd(e),this.safely(()=>{let t=this.config;this.config={...e},e.sounds!==t.sounds&&(this.dropSounds(),this.call&&this.readySounds()),this.isConnected&&(e.shapes!==t.shapes?this.showOrb():JM(e.accent,t.accent)||this.orb?.setAccent(this.accent())),this.render()})}set hass(e){this.safely(()=>{let t=this.home;this.home=e,t?.connection!==e.connection&&(t?.connection.removeEventListener("ready",this.onReady),this.isConnected&&e.connection.addEventListener("ready",this.onReady),this.ask()),t&&(t.themes!==e.themes||t.selectedTheme!==e.selectedTheme)&&requestAnimationFrame(()=>this.safely(()=>this.orb?.setAccent(this.accent())))})}get preview(){return this.inEditor}set preview(e){this.safely(()=>{e!==this.inEditor&&(this.inEditor=e,clearTimeout(this.askLater),e&&this.call?.stop(),this.ask(),this.render())})}getCardSize(){return cs[this.config.size??"medium"].units}getGridOptions(){return{columns:6,rows:cs[this.config.size??"medium"].rows,min_columns:3,min_rows:3}}connectedCallback(){this.safely(()=>{this.motion=window.matchMedia("(prefers-reduced-motion: reduce)"),this.motion.addEventListener("change",this.onMotion),this.home?.connection.addEventListener("ready",this.onReady),document.addEventListener("visibilitychange",this.onVisible),this.showOrb();let e=new ResizeObserver(i=>{this.size=i.at(-1).contentRect,this.fit()}),t=new IntersectionObserver(i=>{this.inView=i.at(-1).isIntersecting,this.fit()});this.observers=[e,t],e.observe(this.button),t.observe(this.button),this.ask(),this.render()})}disconnectedCallback(){this.safely(()=>{this.call?.stop(),clearTimeout(this.askLater),this.home?.connection.removeEventListener("ready",this.onReady),this.motion?.removeEventListener("change",this.onMotion),document.removeEventListener("visibilitychange",this.onVisible);for(let e of this.observers)e.disconnect();this.observers=[],this.inView=!0,clearTimeout(this.calmDown),this.failed=!1,this.dropSounds(),this.dropOrb()})}tap(){this.inEditor||!this.home||(this.call?this.call.stop():this.obstacle()||this.start(this.home))}start(e){let t=new AbortController,i={stop:()=>t.abort(),ready:!1};this.call=i,this.message=null,this.calm(),this.readySounds();let s=r=>{this.call===i&&this.safely(r)};Od(e,{onState:r=>s(()=>this.showPhase(i,r)),onWords:()=>{},onShape:r=>s(()=>this.showShape(r)),onMeters:r=>s(()=>this.setMeters(r)),onEnded:r=>s(()=>this.over(i,r))},t.signal).then(r=>i.stop=r)}showPhase(e,t){this.phase=t,this.sounds?.phase(t),t==="ready"&&!e.ready&&(e.ready=!0,this.sounds?.call("ready")),this.render()}showShape(e){e!==null&&(this.config.shapes===!1||!this.inView)||(this.orb?.showShape(e),this.sounds?.shape(e))}over(e,t){this.call=null,this.phase=null,this.sounds?.phase(null),e.ready&&this.sounds?.call("ended"),t==="not_configured"?this.info={configured:!1,can_start:!1}:t==="not_allowed"?this.info={configured:!0,can_start:!1}:t!=="user"&&(this.message=Yd(t)),t!=="user"&&!(e.ready&&XM.has(t))&&(this.failed=!0,this.calmDown=setTimeout(()=>{this.calm(),this.render()},HM)),this.askSoon(),this.render()}setMeters(e){this.meters=e,this.orb?.setMeters(e)}calm(){clearTimeout(this.calmDown),this.failed=!1}ask(){this.asking||this.inEditor||!this.home||this.info?.can_start||(clearTimeout(this.askLater),this.asking=!0,this.home.callWS({type:"constellation/info"}).then(e=>this.learn(e),e=>this.learn(Qa(e)==="not_configured"?{configured:!1,can_start:!1}:this.info)))}learn(e){this.safely(()=>{this.asking=!1,this.info=e,this.askSoon(),this.render()})}askSoon(){clearTimeout(this.askLater),!(this.info?.can_start||!this.isConnected||this.inEditor||document.hidden)&&(this.askLater=setTimeout(()=>this.inView&&!document.hidden?this.ask():this.askSoon(),WM))}obstacle(){if(this.inEditor)return null;if(this.info&&!this.info.configured)return zn.not_configured;if(this.info&&!this.info.can_start)return zn.not_allowed;let e=Dd();return e&&zn[e]}render(){let e=this.call?null:this.obstacle(),t=this.call||this.inEditor?null:e??this.message;this.style.setProperty("--stage",`${cs[this.config.size??"medium"].height}px`),this.titleLine.textContent=this.config.title??"",this.titleLine.hidden=!this.config.title,this.button.disabled=this.inEditor||!!e,this.button.setAttribute("aria-label",this.call?oi.end:oi.start),this.say(this.call?Hd[this.phase??"connecting"]:t?.text??oi.idle),this.line.classList.toggle("quiet",!this.call&&!t),this.showLink(t),this.orb?.setLook(this.look())}say(e){this.line.textContent!==e&&(this.line.textContent=e)}look(){return this.call?this.phase??"connecting":this.failed&&!this.inEditor?"error":"idle"}showLink(e){let t=e?.link&&qd[e.link];this.link.hidden=!t||t.inside&&this.home?.user?.is_admin===!1,t&&(this.link.textContent=t.label,this.link.href=t.href,this.link.target=t.inside?"":"_blank",this.link.rel=t.inside?"":"noopener noreferrer")}follow(e){let t=this.link.getAttribute("href");!t.startsWith("/")||e.ctrlKey||e.metaKey||e.shiftKey||(e.preventDefault(),history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}})))}showOrb(){this.dropOrb();let e=document.createElement("canvas");e.setAttribute("aria-hidden","true"),this.button.replaceChildren(e),this.orb=wm(e,{accent:this.accent(),reducedMotion:this.motion?.matches??!1,shapes:this.config.shapes!==!1}),this.orb.setMeters(this.meters),this.observers.length&&this.fit()}dropOrb(){this.button.replaceChildren(),this.orb?.dispose(),this.orb=null}readySounds(){let{sounds:e="low"}=this.config;e!=="off"&&(this.sounds??=Am(e,()=>this.motion?.matches??!1)),this.sounds?.allow(),this.sounds?.phase(this.phase)}dropSounds(){this.sounds?.dispose(),this.sounds=null}fit(){let{width:e,height:t}=this.inView?this.size:{width:0,height:0};this.orb?.resize(e,t)}accent(){let{accent:e}=this.config;if(Array.isArray(e)&&e.length===3&&e.every(Number.isFinite))return[...e];let{style:t}=this.probe;t.color="",typeof e=="string"&&(t.color=e),t.color||(t.color=qM);let i=/^rgba?\(([^)]+)\)$/.exec(getComputedStyle(this.probe).color)?.[1]?.split(/[ ,/]+/).map(Number);return i&&i.length>=3?[i[0],i[1],i[2]]:YM}onMotion=()=>this.safely(()=>{this.showOrb(),this.render()});onReady=()=>this.safely(()=>this.ask());onVisible=()=>this.safely(()=>{document.hidden||(this.ask(),this.render())});safely(e){try{e()}catch(t){console.error("constellation-card:",t);let{call:i}=this;this.call=this.phase=null,i?.stop(),this.message=zn.broken;try{this.sounds?.phase(null),this.setMeters(null),this.orb?.showShape(null),this.render()}catch{}this.say(this.message.text)}}};var wa="constellation-card";customElements.get(wa)||customElements.define(wa,ba);window.customCards??=[];window.customCards.some(({type:n})=>n===wa)||window.customCards.push({type:wa,name:oi.name,description:oi.description,preview:!0,documentationURL:Xd});export{Ra as micWorkletUrl};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
