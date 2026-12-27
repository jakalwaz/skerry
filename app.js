var G0=Object.defineProperty;var Ke=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var Fs=(n,t)=>{for(var e in t)G0(n,e,{get:t[e],enumerable:!0})};function xt(n,t,e){return Math.min(Math.max(n,t),e)}function Ut(n,t){let e=10**t;return Math.round(n*e)/e}function Ad(n){return typeof n=="object"&&n!==null}function Mn(n){if(!Array.isArray(n))return!1;for(let t of n)if(typeof t!="number"||!Number.isFinite(t))return!1;return!0}var wi=Ke(()=>{});function Zt(n){return!!n&&!Array.isArray(n)&&typeof n=="object"}function Le(n){return Number.isFinite(n)}function Ya(n){return typeof n=="function"}function Td(n,t,e){let i=n;if(t in n){let s=Object.getOwnPropertyDescriptor(n,t);if(s&&"value"in s&&s.writable){i[t]=e;return}}else{let s=Object.getPrototypeOf(n);if(s===Object.prototype||s===null){i[t]=e;return}}Object.defineProperty(n,t,{value:e,writable:!0,enumerable:!0,configurable:!0})}function us(n,t){let e=t;for(let i in e)Object.hasOwn(e,i)&&Td(n,i,e[i])}function Nn(n,...t){for(let e of t){if(e==null)continue;let i=Object(e);us(n,i);for(let s of Object.getOwnPropertySymbols(i))Object.getOwnPropertyDescriptor(i,s)?.enumerable&&Td(n,s,i[s])}return n}function V0(n){return"then"in n&&typeof n.then=="function"}function vn(n,t){let e=n["~standard"].validate(t);if(V0(e))throw Promise.resolve(e).catch(i=>{console.error("Async Standard Schema validation rejected",i)}),new TypeError("Async Standard Schema validation is not supported");return e}function It(n){return{"~standard":{version:1,vendor:"@open-spaced-repetition/srs-kit",validate:n},parse(t){let e=n(t);if(e.issues)throw new Uc(e.issues);return e.value},safeParse(t){let e=n(t);return e.issues?{success:!1,issues:e.issues}:{success:!0,data:e.value}}}}function ve(n,t){let e=vn(n,t);if(e.issues)throw new Uc(e.issues);return e.value}function X0(n){return n instanceof Date&&n.getTime()!==0&&Number.isFinite(n.getTime())}function Oc(n,t){return{map(e){return Array.from(this,i=>e(i))},[Symbol.iterator](){let e=0,i={next(){return e>=n.length?{value:void 0,done:!0}:{value:t(n[e++]),done:!1}},[Symbol.iterator](){return i}};return i}}}function Br(n,t,e){if(n.length===0){e(t);return}let i=-1,s=r=>{if(r<=i)throw new Error("Middleware next() called multiple times");if(i=r,r>=n.length){e(t);return}let a=n[r];if(!a){s(r+1);return}a(t,()=>s(r+1))};s(0)}var Fc,Uc,H0,W0,Ur,ai,Or,Us,Os,Xi=Ke(()=>{Fc=Object.freeze(Object.create(null));Uc=class Ed extends Error{issues;constructor(t){super(t.map(e=>e.message).join(`
`)),this.name="SRSSchemaError",this.issues=t,Error?.captureStackTrace?.(this,Ed)}},H0=It(n=>!Zt(n)||Object.keys(n).length>0?{issues:[{message:"Expected empty object"}]}:{value:{}}),W0=It(n=>Le(n)?{value:n}:{issues:[{message:"Expected finite number"}]});Ur=It(n=>X0(n)?{value:n}:{issues:[{message:"Expected valid Date"}]}),ai=It(n=>Le(n)&&n>0&&n<1?{value:n}:{issues:[{message:"desiredRetention must be finite and in (0, 1)"}]}),Or=It(n=>Le(n)&&n>=0?{value:n}:{issues:[{message:"elapsedDays must be finite and non-negative"}]}),Us=It(n=>Le(n)&&n>=0?{value:n}:{issues:[{message:"scheduledDays must be finite and non-negative"}]}),Os=It(n=>{if(!Zt(n))return{issues:[{message:"Expected fractional days config"}]};let t=n.fractionalDays===void 0?!1:n.fractionalDays;return typeof t!="boolean"?{issues:[{message:"Expected fractionalDays to be a boolean"}]}:{value:{fractionalDays:t}}})});function q0(n){return It(n)}function $0(n){return typeof n=="function"?q0(n):n}function Bc(n){return{schema:{time:n.schema.time,...n.schema.config?{config:n.schema.config}:{},...n.schema.card?{card:n.schema.card}:{},...n.schema.revlog?{revlog:n.schema.revlog}:{}},normalize:$0(n.normalize),defaultValue:n.defaultValue??{},create:n.create}}var Rd=Ke(()=>{Xi()});var at,Y0,Ai,Cd,Bs,de,Z0,Za,Ja=Ke(()=>{Xi();at=Object.freeze({Manual:0,Again:1,Hard:2,Good:3,Easy:4}),Y0=Object.freeze([at.Manual,at.Again,at.Hard,at.Good,at.Easy]),Ai=Object.freeze([at.Again,at.Hard,at.Good,at.Easy]),Cd=It(n=>n===at.Manual||n===at.Again||n===at.Hard||n===at.Good||n===at.Easy?{value:n}:{issues:[{message:"Expected rating"}]}),Bs=It(n=>n===at.Again||n===at.Hard||n===at.Good||n===at.Easy?{value:n}:{issues:[{message:"Expected grade"}]}),de=Object.freeze({New:0,Learning:1,Review:2,Relearning:3}),Z0=Object.freeze([de.New,de.Learning,de.Review,de.Relearning]),Za=It(n=>n===de.New||n===de.Learning||n===de.Review||n===de.Relearning?{value:n}:{issues:[{message:"Expected state"}]})});var kc,zc,ja,Id=Ke(()=>{Ja();Xi();kc=It(n=>{if(!Zt(n))return{issues:[{message:"Expected stats config object"}]};let{clearStatsOnForget:t}=n;return t===void 0?{value:{clearStatsOnForget:!0}}:typeof t!="boolean"?{issues:[{message:"Expected boolean clearStatsOnForget"}]}:{value:{clearStatsOnForget:t}}}),zc=It(n=>{if(!Zt(n))return{issues:[{message:"Expected stats object"}]};let{reps:t,lapses:e}=n;return typeof t!="number"||!Number.isSafeInteger(t)||t<0?{issues:[{message:"Expected non-negative integer reps"}]}:typeof e!="number"||!Number.isSafeInteger(e)||e<0?{issues:[{message:"Expected non-negative integer lapses"}]}:{value:{reps:t,lapses:e}}}),ja={name:Symbol("srs-kit.stats"),schema:{config:kc,card:zc},defaultValue:{card(n){if(n.operation==="forget"&&n.config.clearStatsOnForget===!1){let t=n.input;return{reps:t.reps,lapses:t.lapses}}return{reps:0,lapses:0}}},handlers:{review(n,t){t();let e=n.input.card,i=e.state,s=e.lapses,r=n.input.grade===at.Again&&i===de.Review;n.result.card.reps=e.reps+1,n.result.card.lapses=r?s+1:s},rollback(n,t){t();let e=n.input.card,i=n.input.revlog,s=i.rating===at.Again&&i.state===de.Review;n.result.card.reps=Math.max(0,e.reps-1),n.result.card.lapses=Math.max(0,e.lapses-(s?1:0))}}}});var Pd,f1,Dd=Ke(()=>{Xi();Pd=Object.freeze(["new","learning","review"]),f1=It(n=>n==="new"||n==="learning"||n==="review"?{value:n}:{issues:[{message:"Expected schedule status"}]})});function Gc(n,t){return n[t]}function Ld(n,t,e){return Object.defineProperty(n,t,{value:e,writable:!1,enumerable:!1,configurable:!1}),n}function J0(n){let{model:t,chrono:e,middlewares:i}=n,s=t.schema.config,r=e.schema,a=r.config,o=r.card,l=r.revlog,c=[],h=[],d=[],u=[];for(let _ of i){let f=_.schema;f&&(f.config&&c.push(f.config),f.cardInitInput&&h.push(f.cardInitInput),f.card&&d.push(f.card),f.revlog&&u.push(f.revlog))}let m=It(_=>{if(typeof _!="string")return{issues:[{message:"Expected scheduleStatus string"}]};let f=Pd.includes(_);for(let p of i){if(f)break;f=p.scheduleStatus?.includes(_)===!0}return f?{value:_}:{issues:[{message:"Expected known scheduleStatus"}]}}),g=(_,f)=>{let p=vn(m,_.scheduleStatus);if(p.issues)return p;let y=vn(Za,_.state);if(y.issues)return y;if(!f?.rating)return{value:{state:y.value,scheduleStatus:p.value}};let S=vn(Bs,_.rating);return S.issues?S:{value:{state:y.value,scheduleStatus:p.value,rating:S.value}}};return{config:It(_=>{if(!Zt(_))return{issues:[{message:"Expected scheduler config object"}]};let f=vn(s,_);if(f.issues)return f;let p={};if(us(p,f.value),a){let y=vn(a,_);if(y.issues)return y;us(p,y.value)}for(let y of c){let S=vn(y,_);if(S.issues)return S;us(p,S.value)}return{value:Ld(p,Nd,f.value)}}),cardInitInput:It(_=>{if(!Zt(_))return{issues:[{message:"Expected card init input object"}]};let{now:f,...p}=_,y,S;for(let v of h){let A=vn(v,p);if(A.issues)return A;let T=A.value;if(y===void 0){y=T;continue}S??={...y},us(S,T)}return{value:{input:S??y??{},now:f}}}),card:It(_=>{if(!Zt(_))return{issues:[{message:"Expected card object"}]};let f=vn(t.schema.memoryState,_);if(f.issues)return f;let p=f.value,y={...p};if(o){let v=vn(o,_);if(v.issues)return v;Nn(y,v.value)}let S=g(_);if(S.issues)return S;y.state=S.value.state,y.scheduleStatus=S.value.scheduleStatus;for(let v of d){let A=vn(v,_);if(A.issues)return A;Nn(y,A.value)}return{value:Ld(y,Vc,p)}}),revlog:It(_=>{if(!Zt(_))return{issues:[{message:"Expected revlog object"}]};let f=vn(t.schema.memoryState,_);if(f.issues)return f;let p=f.value;if(l){let S=vn(l,_);if(S.issues)return S;Nn(p,S.value)}let y=g(_,{rating:!0});if(y.issues)return y;p.scheduleStatus=y.value.scheduleStatus,p.rating=y.value.rating,p.state=y.value.state;for(let S of u){let v=vn(S,_);if(v.issues)return v;Nn(p,v.value)}return{value:p}}),scheduleStatus:m}}function e_(n){return Ya(n)?n:void 0}function n_(n){let{model:t,chrono:e,middlewares:i}=n,s=e_(e.defaultValue?.card),r=i.map(a=>a.defaultValue?.card).filter(Ya);return{newCard(a,o){let{config:l}=a,c=Object.assign(Object.create(Fc),t.defaultValue.memoryState({config:l}));c.state=de.New,c.scheduleStatus="new",s&&Object.assign(c,s({config:l,time:o,previous:null}));for(let h of r)Object.assign(c,h(a));return Object.setPrototypeOf(c,Object.prototype)}}}function s_(n){if(!n)return i_;let t=new Array(n.length),e=n.length;for(let i=n;i;i=i.parent)t[--e]=i.middleware;return t}function Ka(n){let{model:t,chrono:e}=n;function i(s){let r,a,o,l=!1,c=()=>(r??=s_(s),r),h={name:t.name,modelDef:t,chronoDef:e,get defaultValue(){return a??=n_({model:t,chrono:e,middlewares:c()}),a},get schema(){return o??=J0({model:t,chrono:e,middlewares:c()}),o},create(d){return l||(o=h.schema,a=h.defaultValue,l=!0),new t_({model:t,chrono:e,schema:o,defaultValue:a,middlewares:r,config:d.config})},use(...d){if(d.length===0)return h;let u=s,m=s?.length??0;for(let g of d)u={parent:u,middleware:g,length:++m};return i(u)}};return h}return i()}var Nd,Vc,j0,K0,Q0,t_,i_,Fd=Ke(()=>{Ja();Dd();Xi();Nd=Symbol("parsedModelConfig"),Vc=Symbol("parsedCardMemoryState");j0=.9,K0={freezeCard:!1},Q0=class{input;constructor(n){this.input=n}get card(){return this.input.card}set card(n){throw new Error("Review input card cannot be changed")}get grade(){return this.input.grade}set grade(n){throw new Error("Review input grade cannot be changed")}get now(){return this.input.now}set now(n){throw new Error("Review input now cannot be changed")}},t_=class{config;model;chrono;schedulerDefinition;defaultValue;schema;nextIntervalHandlers;reviewHandlers;reviewIntervalHandlers;rollbackHandlers;constructor(n){let{model:t,chrono:e,schema:i,defaultValue:s,middlewares:r=[]}=n;this.schedulerDefinition=Object.freeze({model:t,chrono:e}),this.schema=i,this.defaultValue=s;let a=ve(i.config,n.config);this.config=a,this.model=t.create({config:Gc(a,Nd),bypass:!0}),this.chrono=Reflect.apply(e.create,e,[{config:a}]),this.nextIntervalHandlers=r.map(o=>o.handlers?.nextInterval),this.reviewHandlers=r.map(o=>o.handlers?.review),this.reviewIntervalHandlers=this.reviewHandlers.flatMap((o,l)=>[o,this.nextIntervalHandlers[l]]),this.rollbackHandlers=r.map(o=>o.handlers?.rollback)}get definition(){return this.schedulerDefinition}createNewCard=n=>{let{now:t,input:e}=ve(this.schema.cardInitInput,n===void 0?{}:n);return this.defaultValue.newCard({operation:"newCard",config:this.config,input:e},this.parseNow(t))};newCard=this.createNewCard;forward=n=>{let{history:t}=n;if(t.length===0)return[];let e=new Array(t.length),i=n.initialCard==null?this.createNewCard({now:t[0].reviewTime}):n.initialCard,s=ve(this.schema.card,i);for(let r=0;r<t.length;r++){let a=t[r],o=a.reviewTime,l=this.prepareParsedReview(s,o,K0),c=this.parseReviewResult(this.runReview(l,a.rating,o));e[r]=c,s=c.card}return e};forget=n=>{let t=ve(this.schema.card,n.card),e=this.parseNow(n.now);return this.defaultValue.newCard({operation:"forget",config:this.config,input:t},e)};nextInterval=(n,t,e)=>{let i=ve(Bs,e.grade),s=ve(Or,e.elapsedDays),r=ve(ai,t),a=Object.freeze(ve(this.schema.card,e.card)),o=Gc(a,Vc);if(!o)throw new Error("Parsed scheduler card is missing model memory state");let l=ve(this.schedulerDefinition.model.schema.memoryState,n),c=this.createCandidate(o,s,void 0,[i,l],r),h={instance:this,config:this.config,input:Object.freeze({card:a,grade:i,desiredRetention:r}),elapsedDays:s,scheduledDays:void 0,candidate:c};return Br(this.nextIntervalHandlers,h,d=>{let u=d.candidate.step(d.input.grade);d.scheduledDays??=d.candidate.nextInterval(u,ve(ai,d.candidate.desiredRetention[d.input.grade]))}),ve(Us,h.scheduledDays)};review=n=>{let{card:t,grade:e}=n,i=ve(Bs,e),s=this.parseNow(n.now),r=this.prepareReview(t,s);return this.parseReviewResult(this.runReview(r,i,s))};preview=n=>{let t=n.card,e=this.parseNow(n.now),i=this.prepareReview(t,e);return Oc(Ai,s=>{let{card:r,revlog:a}=this.parseReviewResult(this.runReview(i,s,e));return{grade:s,card:r,revlog:a}})};rollback=n=>{let{card:t,revlog:e}=n,i=ve(this.schema.revlog,e),s=ve(this.schema.card,t),r={instance:this,config:this.config,input:{card:Object.freeze(s),revlog:Object.freeze(i)},result:{card:{}}};return Br(this.rollbackHandlers,r,a=>this.finalizeRollback(a)),this.applyRollbackChronoDefaults(r.result,i),ve(this.schema.card,r.result.card)};prepareReview(n,t){let e=ve(this.schema.card,n);return this.prepareParsedReview(e,t)}prepareParsedReview(n,t,{freezeCard:e=!0}={}){let i=Gc(n,Vc);if(!i)throw new Error("Parsed scheduler card is missing model memory state");let s=e?Object.freeze(n):n,r=ve(this.schedulerDefinition.chrono.normalize,{card:s,time:t}),a=s.state===de.New?0:this.chrono.difference(r.previous??r.current,t),o=Or.parse(a),l=this.model.forgettingCurve(i,o);return{card:s,time:r,elapsedDays:o,memoryState:i,retrievability:l,candidate:this.createCandidate(i,o,l)}}createCandidate(n,t,e,i,s=j0){let r=new Map(i?[i]:void 0),a=new Map,o=d=>{let u=r.get(d);return u===void 0&&(e??=this.model.forgettingCurve(n,t),u=this.model.step({memoryState:n,rating:d,elapsedDays:t,retrievability:e}),r.set(d,u)),a.set(u,d),u},l=d=>a.get(d),c=new Map,h=(d,u)=>{let m=c.get(d);if(m){let _=m.get(u);if(_!==void 0)return _}else m=new Map,c.set(d,m);let g=this.model.nextInterval(d,u);return m.set(u,g),g};return{desiredRetention:{[at.Again]:s,[at.Hard]:s,[at.Good]:s,[at.Easy]:s},step:o,findGrade:l,nextInterval:h}}runReview(n,t,e){let i={instance:this,config:this.config,input:new Q0({card:n.card,grade:t,now:e}),elapsedDays:n.elapsedDays,retrievability:n.retrievability,scheduledDays:void 0,candidate:n.candidate,result:{card:{},revlog:{}}};return Br(this.reviewIntervalHandlers,i,s=>{let r=s.candidate.step(s.input.grade);s.scheduledDays??=s.candidate.nextInterval(r,ve(ai,s.candidate.desiredRetention[s.input.grade])),this.finalizeReview(n,s,r)}),this.applyReviewChronoDefaults(n,i),i.result}parseReviewResult(n){return{card:ve(this.schema.card,n.card),revlog:ve(this.schema.revlog,n.revlog)}}finalizeReview(n,t,e){let{memoryState:i}=n,{grade:s}=t.input,r=t.result;return Nn(r.card,e,{state:de.Review,scheduleStatus:"review"}),Nn(r.revlog,i,{rating:s,state:n.card.state,scheduleStatus:n.card.scheduleStatus}),r}finalizeRollback(n){let t=n.result,e=n.input.revlog;return Nn(t.card,ve(this.schedulerDefinition.model.schema.memoryState,e)),t.card.state=e.state,t.card.scheduleStatus=e.scheduleStatus,t.card}applyReviewChronoDefaults(n,t){let{result:e,scheduledDays:i,input:{now:s}}=t;if(i===void 0)throw new Error("Expected scheduledDays after review middleware");let r=this.schedulerDefinition.chrono.defaultValue?.card;r&&Nn(e.card,r({config:this.config,time:this.chrono.add(s,i),previous:s}));let a=this.schedulerDefinition.chrono.defaultValue?.revlog;a&&Nn(e.revlog,a({config:this.config,time:n.time.current,previous:{previous:n.time.previous,current:s}}))}applyRollbackChronoDefaults(n,t){if(!this.schedulerDefinition.chrono.schema.card)return;let e=ve(this.schedulerDefinition.chrono.normalize,{revlog:t}),i=t.state===de.New,s=this.schedulerDefinition.chrono.defaultValue?.card?.({config:this.config,previous:i?null:e.previous,time:e.current});s&&Nn(n.card,s)}parseNow(n){return n===void 0?this.chrono.now():ve(this.schedulerDefinition.chrono.schema.time,n)}};i_=[]});var oi=Ke(()=>{Xi();Id();Ja();Fd()});var Fn,ds=Ke(()=>{wi();oi();Fn=It(n=>Ad(n)&&Le(n.stability)&&Le(n.difficulty)?{value:{stability:n.stability,difficulty:n.difficulty}}:{issues:[{message:"Expected FSRS memory state"}]})});var r_,Ot,Ti=Ke(()=>{r_=class Od extends Error{constructor(t="FSRS Error"){super(t),this.name="FSRSError",Error.captureStackTrace?.(this,Od)}},Ot=class Bd extends r_{constructor(t){super(t),this.name="FSRSValidationError",Error.captureStackTrace?.(this,Bd)}}});var zs,to,xf,li,eo,yf,vf=Ke(()=>{zs=.5,to=.2345679012345679,xf=2,li=Object.freeze({sMin:.01,sMax:36500,dMin:1,dMax:10}),eo=Object.freeze([.40255,1.18385,3.173,15.69105,7.1949,.5345,1.4604,.0046,1.54575,.1192,1.01925,1.9395,.11,.29605,2.2698,.2315,2.9898,.51655,.6621]),yf=()=>[[li.sMin,100],[li.sMin,100],[li.sMin,100],[li.sMin,100],[li.dMin,li.dMax],[.001,4],[.001,4],[.001,.75],[0,4.5],[0,.8],[.001,3.5],[.001,5],[.001,.25],[.001,.9],[0,4],[0,1],[1,6],[0,2],[0,2]]});function Af(n,t,e){let{decay:i,factor:s}=ro(n);return Ut(Math.pow(1+s*t/e,i),8)}var io,Mf,Tn,kr,bf,wf,zr,Zc,so,no,ro,Jc,Sf,jc,Kc=Ke(()=>{Ti();wi();ds();oi();io=.1542,Mf=2,Tn=Object.freeze({sMin:.001,sMax:36500,dMin:1,dMax:10}),kr=Object.freeze([.212,1.2931,2.3065,8.2956,6.4133,.8334,3.0194,.001,1.8722,.1666,.796,1.4835,.0614,.2629,1.6483,.6014,1.8729,.5425,.0912,.0658,io]),bf=(n,t=!0)=>[[Tn.sMin,100],[Tn.sMin,100],[Tn.sMin,100],[Tn.sMin,100],[Tn.dMin,Tn.dMax],[.001,4],[.001,4],[.001,.75],[0,4.5],[0,.8],[.001,3.5],[.001,5],[.001,.25],[.001,.9],[0,4],[0,1],[1,6],[0,n],[0,n],[t?.01:0,.8],[.1,.8]],wf=It(n=>typeof n=="number"&&n>=.1&&n<=.8?{value:n}:{issues:[{message:"Expected decay between 0.1 and 0.8"}]}),zr=(n,t=0,e=!0)=>{let i=bf(2,e).slice(0,n.length);if(Math.max(0,t)>1&&n.length>=19){let s=xt(n[11]||0,i[11][0],i[11][1]),r=xt(n[13]||0,i[13][0],i[13][1]),a=xt(n[14]||0,i[14][0],i[14][1]),o=-(Math.log(s)+Math.log(Math.pow(2,r)-1)+a*.3)/t,l=xt(Ut(Math.sqrt(Math.max(o,0)),8),.01,2);i[17]=[i[17][0],l],i[18]=[i[18][0],l]}return i.map(([s,r],a)=>xt(n[a]||0,s,r))},Zc=(n,t=0,e=!0)=>{let i=zr(Array.from(n),t,e);if(!(n.length===kr.length&&i.every((s,r)=>s===n[r])))throw new Ot("Expected FSRS6 weights within model bounds.");return n},so=n=>{if(!Array.isArray(n)||n.length===0)return[...kr];switch(n.length){case 21:return Array.from(n);case 19:return Array.from(n).concat([0,.5]);case 17:{let t=Array.from(n);return t[4]=+(t[5]*2+t[4]).toFixed(8),t[5]=+(Math.log(t[5]*3+1)/3).toFixed(8),t[6]=+(t[6]+.5).toFixed(8),t.concat([0,0,0,.5])}default:throw new Ot(`Invalid parameters length "${n.length}", expected 17, 19 or 21.`)}},no=It(n=>Zt(n)&&Mn(n.weights)&&typeof n.enableShortTerm=="boolean"&&typeof n.numRelearningSteps=="number"&&Number.isSafeInteger(n.numRelearningSteps)&&n.numRelearningSteps>=0?{value:{weights:n.weights,enableShortTerm:n.enableShortTerm,numRelearningSteps:n.numRelearningSteps}}:{issues:[{message:"Expected FSRS6 config"}]}),ro=n=>{let t=typeof n=="number"?-n:-n[20],e=Math.exp(Math.pow(t,-1)*Math.log(.9))-1;return{decay:t,factor:Ut(e,8)}};Jc=class{weights;enableShortTerm;bounds;decayWeight=NaN;decay=0;factor=0;forgetting_curve;constructor(n,t,e){if(this.weights=n,this.enableShortTerm=t,this.bounds=e,!Array.isArray(n)||n.length!==21)throw new Ot(`FSRS6Algorithm requires exactly 21 weights, but received ${n?.length}`);this.forgetting_curve=(i,s)=>{let{decay:r,factor:a}=this.getDecayFactor();return Ut(Math.pow(1+a*i/s,r),8)}}getDecayFactor(){let n=this.weights[20];if(n!==this.decayWeight){let{decay:t,factor:e}=ro(n);this.decayWeight=n,this.decay=t,this.factor=e}return{decay:this.decay,factor:this.factor}}init_stability(n){return xt(this.weights[n-1],this.bounds.sMin,this.bounds.sMax)}init_difficulty(n){let t=this.weights,e=t[4]-Math.exp((n-1)*t[5])+1;return Ut(e,8)}next_interval(n,t){if(!Number.isFinite(t)||t<=0||t>1)throw new Ot("Desired retention rate should be in the range (0,1]");let{decay:e,factor:i}=this.getDecayFactor();return Math.max(Math.round(n/i*(Math.pow(t,1/e)-1)),1)}linear_damping(n,t){return Ut(n*(10-t)/9,8)}next_difficulty(n,t){let e=-this.weights[6]*(t-3),i=n+this.linear_damping(e,n);return xt(this.mean_reversion(this.init_difficulty(at.Easy),i),1,10)}mean_reversion(n,t){let e=this.weights;return Ut(e[7]*n+(1-e[7])*t,8)}next_recall_stability(n,t,e,i){let s=this.weights,r=at.Hard===i?s[15]:1,a=at.Easy===i?s[16]:1;return Ut(xt(t*(1+Math.exp(s[8])*(11-n)*Math.pow(t,-s[9])*(Math.exp((1-e)*s[10])-1)*r*a),this.bounds.sMin,this.bounds.sMax),8)}next_forget_stability(n,t,e){let i=this.weights;return Ut(xt(i[11]*Math.pow(n,-i[12])*(Math.pow(t+1,i[13])-1)*Math.exp((1-e)*i[14]),this.bounds.sMin,this.bounds.sMax),8)}next_short_term_stability(n,t){let e=this.weights,i=Math.pow(n,-e[19])*Math.exp(e[17]*(t-3+e[18])),s=t>=at.Hard?Math.max(i,1):i;return Ut(xt(n*s,this.bounds.sMin,this.bounds.sMax),8)}next_state(n,t,e,i){let{difficulty:s,stability:r}=n??{difficulty:0,stability:0};if(t<0)throw new Ot(`Invalid delta_t "${t}"`);if(e<0||e>4)throw new Ot(`Invalid grade "${e}"`);if(e===at.Manual)return{difficulty:s,stability:r};let a=e;if(s===0&&r===0)return{difficulty:xt(this.init_difficulty(a),1,10),stability:this.init_stability(a)};if(s<1||r<this.bounds.sMin)throw new Ot(`Invalid memory state { difficulty: ${s}, stability: ${r} }`);let o=this.weights;i=typeof i=="number"?i:this.forgetting_curve(t,r);let l;if(t===0&&this.enableShortTerm)l=this.next_short_term_stability(r,a);else if(e===1){let c=this.next_forget_stability(s,r,i),[h,d]=[0,0];this.enableShortTerm&&(h=o[17],d=o[18]);let u=r/Math.exp(h*d);l=xt(Ut(u,8),this.bounds.sMin,c)}else l=this.next_recall_stability(s,r,i,a);return{difficulty:this.next_difficulty(s,a),stability:l}}},Sf=n=>{let t=Tn,e=new Jc(n.weights,n.enableShortTerm,Tn),i=({memoryState:o,rating:l,elapsedDays:c,retrievability:h})=>e.next_state(o,c,l,h);return{config:n,bounds:t,algorithm:e,step:i,nextInterval:(o,l)=>e.next_interval(o.stability,l),forgettingCurve:(o,l)=>e.forgetting_curve(l,o.stability),forward:({history:o,initialState:l})=>{let c=[],h=l||null;for(let d of o)h=i({memoryState:h,rating:d.rating,elapsedDays:d.deltaT}),c.push(h);return c}}},jc={name:"fsrs-6",schema:{config:no,memoryState:Fn},defaultValue:{memoryState(){return{stability:0,difficulty:0}}},create({config:n,migrate:t=!0,clip:e=!0,check:i=!0,bypass:s=!1}){if(s)return Sf(n);let r=t?so(n.weights):n.weights;e&&Array.isArray(r)&&(r=zr(r,n.numRelearningSteps,n.enableShortTerm)),i&&Zc(r,n.numRelearningSteps,n.enableShortTerm);let a=no.parse({weights:r,enableShortTerm:n.enableShortTerm,numRelearningSteps:n.numRelearningSteps});return Sf(Object.freeze(a))}}});var Lf={};Fs(Lf,{FSRS3Algorithm:()=>Cf,FSRS3Model:()=>A_,FSRS3ParameterBounds:()=>If,FSRS3_DEFAULT_WEIGHTS:()=>oo,FSRS3_MODEL_BOUNDS:()=>ao,checkFSRS3Parameters:()=>Pf,clipFSRS3Parameters:()=>sh,forgettingCurve:()=>Rf,fsrs3ConfigSchema:()=>ih,migrateFSRS3Parameters:()=>Df});function Rf(n,t){return Ut(Math.pow(.9,n/t),8)}var Cf,ao,oo,If,sh,Pf,Df,ih,Ef,A_,Nf=Ke(()=>{Ti();wi();ds();oi();Cf=class{weights;bounds;constructor(n,t){if(this.weights=n,this.bounds=t,!Array.isArray(n)||n.length!==13)throw new Ot(`FSRS3Algorithm requires exactly 13 weights, but received ${n?.length}`)}init_stability(n){let t=this.weights;return xt(t[0]+(n-1)*t[1],this.bounds.sMin,this.bounds.sMax)}init_difficulty(n){let t=this.weights;return xt(t[2]+(n-3)*t[3],this.bounds.dMin,this.bounds.dMax)}next_interval(n,t){if(!Number.isFinite(t)||t<=0||t>1)throw new Ot("Desired retention rate should be in the range (0,1]");let e=Math.log(t)/Math.log(.9);return Ut(Math.max(Math.round(n*e),1),8)}next_difficulty(n,t){let e=this.weights,i=n+e[4]*(t-3);return Ut(xt(this.mean_reversion(e[2],i),this.bounds.dMin,this.bounds.dMax),8)}mean_reversion(n,t){let e=this.weights;return Ut(e[5]*n+(1-e[5])*t,8)}next_recall_stability(n,t,e){let i=this.weights;return Ut(xt(t*(1+Math.exp(i[6])*(11-n)*Math.pow(t,i[7])*(Math.exp((1-e)*i[8])-1)),this.bounds.sMin,this.bounds.sMax),8)}next_forget_stability(n,t,e){let i=this.weights;return Ut(xt(i[9]*Math.pow(n,i[10])*Math.pow(t,i[11])*Math.exp((1-e)*i[12]),this.bounds.sMin,this.bounds.sMax),8)}forgetting_curve=Rf;next_state(n,t,e,i){let{difficulty:s,stability:r}=n??{difficulty:0,stability:0};if(t<0)throw new Ot(`Invalid delta_t "${t}"`);if(e<0||e>4)throw new Ot(`Invalid grade "${e}"`);if(e===at.Manual)return{difficulty:s,stability:r};let a=e;if(s===0&&r===0)return{difficulty:this.init_difficulty(a),stability:this.init_stability(a)};if(s<this.bounds.dMin||r<this.bounds.sMin)throw new Ot(`Invalid memory state { difficulty: ${s}, stability: ${r} }`);i=typeof i=="number"?i:this.forgetting_curve(t,r);let o=this.next_difficulty(s,a);return{difficulty:o,stability:a===at.Again?this.next_forget_stability(o,r,i):this.next_recall_stability(o,r,i)}}},ao=Object.freeze({sMin:.01,sMax:36500,dMin:1,dMax:10}),oo=Object.freeze([.9605,1.7234,4.8527,-1.1917,-1.2956,.0573,1.7352,-.1673,1.065,1.8907,-.3832,.5867,1.0721]),If=()=>[[.1,10],[.1,5],[ao.dMin,ao.dMax],[-5,-.1],[-5,-.1],[.05,.5],[0,2],[-.8,-.15],[.01,1.5],[.5,5],[-2,-.01],[.01,.9],[.01,2]],sh=n=>If().slice(0,n.length).map(([t,e],i)=>xt(n[i]??0,t,e)),Pf=n=>{let t=sh(Array.from(n));if(!(n.length===oo.length&&t.every((e,i)=>e===n[i])))throw new Ot("Expected FSRS3 weights within model bounds.");return n},Df=n=>!Array.isArray(n)||n.length===0?[...oo]:n.slice(0,oo.length),ih=It(n=>Zt(n)&&Mn(n.weights)?{value:{weights:n.weights}}:{issues:[{message:"Expected FSRS3 config"}]}),Ef=n=>{let t=ao,e=new Cf(n.weights,t),i=({memoryState:o,rating:l,elapsedDays:c,retrievability:h})=>e.next_state(o,c,l,h);return{config:n,bounds:t,algorithm:e,step:i,nextInterval:(o,l)=>e.next_interval(o.stability,l),forgettingCurve:(o,l)=>e.forgetting_curve(l,o.stability),forward:({history:o,initialState:l})=>{let c=[],h=l||null;for(let d of o)h=i({memoryState:h,rating:d.rating,elapsedDays:d.deltaT}),c.push(h);return c}}},A_={name:"fsrs-3",schema:{config:ih,memoryState:Fn},defaultValue:{memoryState(){return{stability:0,difficulty:0}}},create({config:n,migrate:t=!0,clip:e=!0,check:i=!0,bypass:s=!1}){if(s)return Ef(n);let r=t?Df(n.weights):n.weights;e&&Array.isArray(r)&&(r=sh(r)),i&&Pf(r);let a=ih.parse({weights:r});return Ef(Object.freeze(a))}}});var zf={};Fs(zf,{FSRS4Algorithm:()=>Of,FSRS4Model:()=>E_,FSRS4_DEFAULT_WEIGHTS:()=>lo,FSRS4_MODEL_BOUNDS:()=>Zn,checkFSRS4Parameters:()=>Bf,clipFSRS4Parameters:()=>ah,forgettingCurve:()=>Uf,fsrs4ConfigSchema:()=>rh,migrateFSRS4Parameters:()=>kf});function Uf(n,t){return Ut(Math.pow(1+n/(9*t),-1),8)}var Of,Zn,lo,T_,ah,Bf,kf,rh,Ff,E_,Gf=Ke(()=>{Ti();wi();ds();oi();Of=class{weights;bounds;constructor(n,t){if(this.weights=n,this.bounds=t,!Array.isArray(n)||n.length!==17)throw new Ot(`FSRS4Algorithm requires exactly 17 weights, but received ${n?.length}`)}init_stability(n){return xt(this.weights[n-1],this.bounds.sMin,this.bounds.sMax)}init_difficulty(n){let t=this.weights,e=t[4]-(n-3)*t[5];return xt(Ut(e,8),this.bounds.dMin,this.bounds.dMax)}next_interval(n,t){if(!Number.isFinite(t)||t<=0||t>1)throw new Ot("Requested retention rate should be in the range (0,1]");let e=Ut(9*(1/t-1),8);return Math.max(Math.round(n*e),1)}next_difficulty(n,t){let e=n-this.weights[6]*(t-3);return xt(this.mean_reversion(this.weights[4],e),this.bounds.dMin,this.bounds.dMax)}mean_reversion(n,t){let e=this.weights;return Ut(e[7]*n+(1-e[7])*t,8)}next_recall_stability(n,t,e,i){let s=this.weights,r=at.Hard===i?s[15]:1,a=at.Easy===i?s[16]:1;return Ut(xt(t*(1+Math.exp(s[8])*(11-n)*Math.pow(t,-s[9])*(Math.exp((1-e)*s[10])-1)*r*a),this.bounds.sMin,this.bounds.sMax),8)}next_forget_stability(n,t,e){let i=this.weights;return Ut(xt(i[11]*Math.pow(n,-i[12])*(Math.pow(t+1,i[13])-1)*Math.exp((1-e)*i[14]),this.bounds.sMin,this.bounds.sMax),8)}forgetting_curve=Uf;next_state(n,t,e,i){let{difficulty:s,stability:r}=n??{difficulty:0,stability:0};if(t<0)throw new Ot(`Invalid delta_t "${t}"`);if(e<0||e>4)throw new Ot(`Invalid grade "${e}"`);if(e===at.Manual)return{difficulty:s,stability:r};let a=e;if(s===0&&r===0)return{difficulty:this.init_difficulty(a),stability:this.init_stability(a)};if(s<this.bounds.dMin||r<this.bounds.sMin)throw new Ot(`Invalid memory state { difficulty: ${s}, stability: ${r} }`);i=typeof i=="number"?i:this.forgetting_curve(t,r);let o=a===at.Again?this.next_forget_stability(s,r,i):this.next_recall_stability(s,r,i,a);return{difficulty:this.next_difficulty(s,a),stability:o}}},Zn=Object.freeze({sMin:.01,sMax:36500,dMin:1,dMax:10}),lo=Object.freeze([.4,.9,2.3,10.9,4.93,.94,.86,.01,1.49,.14,.94,2.18,.05,.34,1.26,.29,2.61]),T_=()=>[[Zn.sMin,Zn.sMax],[Zn.sMin,Zn.sMax],[Zn.sMin,Zn.sMax],[Zn.sMin,Zn.sMax],[1,10],[.1,5],[.1,5],[0,.5],[0,3],[.1,.8],[.01,2.5],[.5,5],[.01,.2],[.01,.9],[.01,2],[0,1],[1,4]],ah=n=>T_().slice(0,n.length).map(([t,e],i)=>xt(n[i]??0,t,e)),Bf=n=>{let t=ah(Array.from(n));if(!(n.length===lo.length&&t.every((e,i)=>e===n[i])))throw new Ot("Expected FSRS4 weights within model bounds.");return n},kf=n=>!Array.isArray(n)||n.length===0?[...lo]:n.slice(0,lo.length),rh=It(n=>Zt(n)&&Mn(n.weights)?{value:{weights:n.weights}}:{issues:[{message:"Expected FSRS4 config"}]}),Ff=n=>{let t=Zn,e=new Of(n.weights,Zn),i=({memoryState:o,rating:l,elapsedDays:c,retrievability:h})=>e.next_state(o,c,l,h);return{config:n,bounds:t,algorithm:e,step:i,nextInterval:(o,l)=>e.next_interval(o.stability,l),forgettingCurve:(o,l)=>e.forgetting_curve(l,o.stability),forward:({history:o,initialState:l})=>{let c=[],h=l||null;for(let d of o)h=i({memoryState:h,rating:d.rating,elapsedDays:d.deltaT}),c.push(h);return c}}},E_={name:"fsrs-4",schema:{config:rh,memoryState:Fn},defaultValue:{memoryState(){return{stability:0,difficulty:0}}},create({config:n,migrate:t=!0,clip:e=!0,check:i=!0,bypass:s=!1}){if(s)return Ff(n);let r=t?kf(n.weights):n.weights;e&&Array.isArray(r)&&(r=ah(r)),i&&Bf(r);let a=rh.parse({weights:r});return Ff(Object.freeze(a))}}});var $f={};Fs($f,{FSRS4Dot5Algorithm:()=>Wf,FSRS4Dot5Model:()=>C_,FSRS4Dot5_DECAY:()=>lh,FSRS4Dot5_DEFAULT_WEIGHTS:()=>co,FSRS4Dot5_FACTOR:()=>ch,FSRS4Dot5_MODEL_BOUNDS:()=>qi,checkFSRS4Dot5Parameters:()=>Xf,clipFSRS4Dot5Parameters:()=>hh,forgettingCurve:()=>Hf,fsrs4Dot5ConfigSchema:()=>oh,migrateFSRS4Dot5Parameters:()=>qf});function Hf(n,t){return Ut(Math.pow(1+ch*n/t,-lh),8)}var lh,ch,qi,co,R_,Wf,hh,Xf,qf,oh,Vf,C_,Yf=Ke(()=>{Ti();wi();ds();oi();lh=.5,ch=19/81,qi=Object.freeze({sMin:.01,sMax:36500,dMin:1,dMax:10}),co=Object.freeze([.4872,1.4003,3.7145,13.8206,5.1618,1.2298,.8975,.031,1.6474,.1367,1.0461,2.1072,.0793,.3246,1.587,.2272,2.8755]),R_=()=>[[qi.sMin,100],[qi.sMin,100],[qi.sMin,100],[qi.sMin,100],[0,qi.dMax],[.01,5],[.01,5],[0,.8],[0,6],[0,.8],[.01,5],[.2,6],[.01,.4],[.01,.9],[.01,4],[0,1],[1,10]];Wf=class{weights;bounds;constructor(n,t){if(this.weights=n,this.bounds=t,!Array.isArray(n)||n.length!==17)throw new Ot(`FSRS4Dot5Algorithm requires exactly 17 weights, but received ${n?.length}`)}init_stability(n){return xt(this.weights[n-1],this.bounds.sMin,this.bounds.sMax)}init_difficulty(n){let t=this.weights,e=t[4]-(n-3)*t[5];return xt(Ut(e,8),this.bounds.dMin,this.bounds.dMax)}next_interval(n,t){if(!Number.isFinite(t)||t<=0||t>1)throw new Ot("Desired retention rate should be in the range (0,1]");let e=Ut((Math.pow(t,1/-lh)-1)/ch,8);return Math.max(Math.round(n*e),1)}next_difficulty(n,t){let e=n-this.weights[6]*(t-3);return xt(this.mean_reversion(this.weights[4],e),this.bounds.dMin,this.bounds.dMax)}mean_reversion(n,t){let e=this.weights;return Ut(e[7]*n+(1-e[7])*t,8)}next_recall_stability(n,t,e,i){let s=this.weights,r=at.Hard===i?s[15]:1,a=at.Easy===i?s[16]:1;return Ut(xt(t*(1+Math.exp(s[8])*(11-n)*Math.pow(t,-s[9])*(Math.exp((1-e)*s[10])-1)*r*a),this.bounds.sMin,this.bounds.sMax),8)}next_forget_stability(n,t,e){let i=this.weights,s=i[11]*Math.pow(n,-i[12])*(Math.pow(t+1,i[13])-1)*Math.exp((1-e)*i[14]);return Ut(xt(Math.min(s,t),this.bounds.sMin,this.bounds.sMax),8)}forgetting_curve=Hf;next_state(n,t,e,i){let{difficulty:s,stability:r}=n??{difficulty:0,stability:0};if(t<0)throw new Ot(`Invalid delta_t "${t}"`);if(e<0||e>4)throw new Ot(`Invalid grade "${e}"`);if(e===at.Manual)return{difficulty:s,stability:r};let a=e;if(s===0&&r===0)return{difficulty:this.init_difficulty(a),stability:this.init_stability(a)};if(s<this.bounds.dMin||r<this.bounds.sMin)throw new Ot(`Invalid memory state { difficulty: ${s}, stability: ${r} }`);i=typeof i=="number"?i:this.forgetting_curve(t,r);let o=e===at.Again?this.next_forget_stability(s,r,i):this.next_recall_stability(s,r,i,a);return{difficulty:this.next_difficulty(s,a),stability:o}}},hh=n=>R_().slice(0,n.length).map(([t,e],i)=>xt(n[i]||0,t,e)),Xf=n=>{let t=hh(Array.from(n));if(!(n.length===co.length&&t.every((e,i)=>e===n[i])))throw new Ot("Expected FSRS4.5 weights within model bounds.");return n},qf=n=>!Array.isArray(n)||n.length===0?[...co]:n.slice(0,co.length),oh=It(n=>Zt(n)&&Mn(n.weights)?{value:{weights:n.weights}}:{issues:[{message:"Expected FSRS4.5 config"}]}),Vf=n=>{let t=qi,e=new Wf(n.weights,qi),i=({memoryState:o,rating:l,elapsedDays:c,retrievability:h})=>e.next_state(o,c,l,h);return{config:n,bounds:t,algorithm:e,step:i,nextInterval:(o,l)=>e.next_interval(o.stability,l),forgettingCurve:(o,l)=>e.forgetting_curve(l,o.stability),forward:({history:o,initialState:l})=>{let c=[],h=l||null;for(let d of o)h=i({memoryState:h,rating:d.rating,elapsedDays:d.deltaT}),c.push(h);return c}}},C_={name:"fsrs-4dot5",schema:{config:oh,memoryState:Fn},defaultValue:{memoryState(){return{stability:0,difficulty:0}}},create({config:n,migrate:t=!0,clip:e=!0,check:i=!0,bypass:s=!1}){if(s)return Vf(n);let r=t?qf(n.weights):n.weights;e&&Array.isArray(r)&&(r=hh(r)),i&&Xf(r);let a=oh.parse({weights:r});return Vf(Object.freeze(a))}}});var tp={};Fs(tp,{FSRS5Algorithm:()=>jf,FSRS5Model:()=>I_,FSRS5_DECAY:()=>zs,FSRS5_DEFAULT_WEIGHTS:()=>eo,FSRS5_FACTOR:()=>to,FSRS5_MODEL_BOUNDS:()=>li,FSRS5_W17_W18_CEILING:()=>xf,checkFSRS5Parameters:()=>Kf,clipFSRS5Parameters:()=>dh,forgettingCurve:()=>Jf,fsrs5ConfigSchema:()=>uh,migrateFSRS5Parameters:()=>Qf});function Jf(n,t){return Ut(Math.pow(1+to*n/t,-.5),8)}var jf,dh,Kf,Qf,uh,Zf,I_,ep=Ke(()=>{Ti();wi();vf();ds();oi();jf=class{weights;enableShortTerm;bounds;constructor(n,t,e){if(this.weights=n,this.enableShortTerm=t,this.bounds=e,!Array.isArray(n)||n.length!==19)throw new Ot(`FSRS5Algorithm requires exactly 19 weights, but received ${n?.length}`)}init_stability(n){return xt(this.weights[n-1],this.bounds.sMin,this.bounds.sMax)}init_difficulty(n){let t=this.weights,e=t[4]-Math.exp((n-1)*t[5])+1;return xt(Ut(e,8),this.bounds.dMin,this.bounds.dMax)}next_interval(n,t){if(!Number.isFinite(t)||t<=0||t>1)throw new Ot("Requested retention rate should be in the range (0,1]");let e=Ut((Math.pow(t,1/-.5)-1)/to,8);return Math.max(Math.round(n*e),1)}linear_damping(n,t){return Ut(n*(10-t)/9,8)}next_difficulty(n,t){let e=-this.weights[6]*(t-3),i=n+this.linear_damping(e,n);return xt(this.mean_reversion(this.init_difficulty(at.Easy),i),this.bounds.dMin,this.bounds.dMax)}mean_reversion(n,t){let e=this.weights;return Ut(e[7]*n+(1-e[7])*t,8)}next_recall_stability(n,t,e,i){let s=this.weights,r=at.Hard===i?s[15]:1,a=at.Easy===i?s[16]:1;return Ut(xt(t*(1+Math.exp(s[8])*(11-n)*Math.pow(t,-s[9])*(Math.exp((1-e)*s[10])-1)*r*a),this.bounds.sMin,this.bounds.sMax),8)}next_forget_stability(n,t,e){let i=this.weights;return Ut(xt(i[11]*Math.pow(n,-i[12])*(Math.pow(t+1,i[13])-1)*Math.exp((1-e)*i[14]),this.bounds.sMin,this.bounds.sMax),8)}next_short_term_stability(n,t){let e=this.weights;return Ut(xt(n*Math.exp(e[17]*(t-3+e[18])),this.bounds.sMin,this.bounds.sMax),8)}forgetting_curve=Jf;next_state(n,t,e,i){let{difficulty:s,stability:r}=n??{difficulty:0,stability:0};if(t<0)throw new Ot(`Invalid delta_t "${t}"`);if(e<0||e>4)throw new Ot(`Invalid grade "${e}"`);if(e===at.Manual)return{difficulty:s,stability:r};let a=e;if(s===0&&r===0)return{difficulty:this.init_difficulty(a),stability:this.init_stability(a)};if(s<this.bounds.dMin||r<this.bounds.sMin)throw new Ot(`Invalid memory state { difficulty: ${s}, stability: ${r} }`);i=typeof i=="number"?i:this.forgetting_curve(t,r);let o;if(t===0&&this.enableShortTerm)o=this.next_short_term_stability(r,a);else if(e===at.Again){let l=this.next_forget_stability(s,r,i),[c,h]=[0,0];this.enableShortTerm&&(c=this.weights[17],h=this.weights[18]);let d=r/Math.exp(c*h);o=xt(Ut(d,8),this.bounds.sMin,l)}else o=this.next_recall_stability(s,r,i,a);return{difficulty:this.next_difficulty(s,a),stability:o}}},dh=n=>yf().slice(0,n.length).map(([t,e],i)=>xt(n[i]||0,t,e)),Kf=n=>{let t=dh(Array.from(n));if(!(n.length===eo.length&&t.every((e,i)=>e===n[i])))throw new Ot("Expected FSRS5 weights within model bounds.");return n},Qf=n=>{if(!Array.isArray(n)||n.length===0)return[...eo];if(n.length>19)return n.slice(0,19);switch(n.length){case 19:return Array.from(n);case 17:{let t=Array.from(n);return t[4]=Ut(t[5]*2+t[4],8),t[5]=Ut(Math.log(t[5]*3+1)/3,8),t[6]=Ut(t[6]+.5,8),t.concat([0,0])}default:throw new Ot(`Invalid parameters length "${n.length}", expected 17 or 19.`)}},uh=It(n=>Zt(n)&&Mn(n.weights)&&typeof n.enableShortTerm=="boolean"?{value:{weights:n.weights,enableShortTerm:n.enableShortTerm}}:{issues:[{message:"Expected FSRS5 config"}]}),Zf=n=>{let t=li,e=new jf(n.weights,n.enableShortTerm,li),i=({memoryState:o,rating:l,elapsedDays:c,retrievability:h})=>e.next_state(o,c,l,h);return{config:n,bounds:t,algorithm:e,step:i,nextInterval:(o,l)=>e.next_interval(o.stability,l),forgettingCurve:(o,l)=>e.forgetting_curve(l,o.stability),forward:({history:o,initialState:l})=>{let c=[],h=l||null;for(let d of o)h=i({memoryState:h,rating:d.rating,elapsedDays:d.deltaT}),c.push(h);return c}}},I_={name:"fsrs-5",schema:{config:uh,memoryState:Fn},defaultValue:{memoryState(){return{stability:0,difficulty:0}}},create({config:n,migrate:t=!0,clip:e=!0,check:i=!0,bypass:s=!1}){if(s)return Zf(n);let r=t?Qf(n.weights):n.weights;e&&Array.isArray(r)&&(r=dh(r)),i&&Kf(r);let a=uh.parse({weights:r,enableShortTerm:n.enableShortTerm});return Zf(Object.freeze(a))}}});var np={};Fs(np,{FSRS6Algorithm:()=>Jc,FSRS6Model:()=>jc,FSRS6_DECAY:()=>io,FSRS6_DEFAULT_WEIGHTS:()=>kr,FSRS6_MODEL_BOUNDS:()=>Tn,FSRS6_W17_W18_CEILING:()=>Mf,checkFSRS6Parameters:()=>Zc,clipFSRS6Parameters:()=>zr,computeDecayFactor:()=>ro,decaySchema:()=>wf,forgettingCurve:()=>Af,fsrs6ConfigSchema:()=>no,migrateFSRS6Parameters:()=>so});var ip=Ke(()=>{Kc()});var fp={};Fs(fp,{FSRS7Algorithm:()=>cp,FSRS7MemoryStateSchema:()=>dp,FSRS7Model:()=>B_,FSRS7ParameterBounds:()=>rp,FSRS7_DEFAULT_WEIGHTS:()=>ps,FSRS7_MODEL_BOUNDS:()=>fo,checkFSRS7Parameters:()=>hp,clipFSRS7Parameters:()=>ph,curve:()=>U_,decaySchema:()=>O_,fsrs7ConfigSchema:()=>fh,migrateFSRS7Parameters:()=>up});function op(n,t){let e=-xt(n[23]*Math.pow(t,n[33]-.3),.01,.95);return{decay:e,scale:(Math.exp(Math.min(Math.log(n[25])/e,60))-1)/t}}function lp(n,t){let e=Math.max(n,0),{decay:i,scale:s}=t,r=1+s*e;return{recall:Math.pow(r,i),derivative:i*Math.pow(r,i-1)*s}}function uo(n,t,e){let{sMin:i,sMax:s,stabilityFastMin:r,stabilityFastMax:a,dMin:o,dMax:l}=e,c=xt(t.stability,i,s),h=xt(t.stabilityFast,r,a),d=xt(t.difficulty,o,l),u=op(n,h),m=-xt(n[24],.01,.95),g=(Math.pow(n[26],1/m)-1)*Math.exp((d-5)*(n[32]-.3))/c,_=n[27]*Math.pow(h,-n[29]),f=n[28]*Math.pow(c,n[30])*Math.exp((d-5)*(n[31]-.5));return{fast:u,decay:m,scale:g,weight1:_,weight2:f,total:_+f}}function fs(n,t){let{decay:e,scale:i,weight1:s,weight2:r,total:a}=t,o=Math.max(n,0),l=lp(o,t.fast),c=1+i*o,h=Math.pow(c,e),d=e*Math.pow(c,e-1)*i;return{retrievability:(s*l.recall+r*h)/a*.99998+1e-5,derivative:(s*l.derivative+r*d)/a*.99998,fast:l.recall,slow:h,fastWeight:s,slowWeight:r,total:a}}function U_(n,t,e){return fs(t,uo(n,e,fo))}function ph(n){let t=Array.from(n);if(t.length<ps.length)return t;for(let[e,[i,s]]of rp().entries()){let r=e>0&&e<4?Math.max(i,t[e-1]):e===26?Math.max(i,t[25]):i;t[e]=xt(Number.isFinite(t[e])?t[e]:r,r,s)}return t}function hp(n){if(n.length!==ps.length||!ph(n).every((t,e)=>t===n[e]))throw new Ot("Expected FSRS7 weights within model bounds.");return n}function up(n){if(!n||n.length===0)return[...ps];if(n.length!==ps.length)throw new Ot(`Invalid parameters length "${n.length}", expected 34. FSRS-7 requires its own weights; replay review history to migrate memory states.`);return Array.from(n)}function sp(n){let t=fo,e=new cp(n.weights,t);return{config:n,bounds:t,algorithm:e,step:({memoryState:i,elapsedDays:s,rating:r,retrievability:a})=>e.next_state(i,s,r,a),nextInterval:(i,s)=>e.next_interval(i,s),forgettingCurve:(i,s)=>e.curve(s,i).retrievability,forward({history:i,initialState:s}){let r=[],a=s??null;for(let{rating:o,deltaT:l}of i)a=e.next_state(a,l,o),r.push(a);return r}}}var fo,ho,P_,D_,rp,ps,ap,L_,N_,F_,cp,O_,fh,dp,B_,pp=Ke(()=>{Ti();wi();oi();fo=Object.freeze({sMin:1e-4,sMax:36500,stabilityFastMin:1e-4,stabilityFastMax:36500,dMin:1,dMax:10}),{sMin:ho,dMin:P_,dMax:D_}=fo,rp=()=>[[ho,100/2],[ho,100],[ho,100],[ho,100],[P_,D_],[.001,4],[.1,4],[0,4],[0,1.2],[.3,3],[.01,1.5],[.1,1],[0,3.5],[0,1],[1,7],[0,4],[0,2],[.5,6],[.001,1.5],[.001,1],[0,5],[0,1],[1,7],[.01,.25],[.01,.95],[.2,.85],[.5,.99],[.01,1],[.1,1],[0,.9],[.1,1.1],[0,1],[0,.6],[0,.6]],ps=Object.freeze([.1104,2.2395,3.9221,11.7841,6.1686,.6457,3.6807,1.9795,0,1.3826,.7024,.5999,.8146,.6398,1,1.3207,.6707,3.8668,.4416,.0934,1.8631,.6162,1.0869,.1567,.0801,.2421,.9464,.1433,.7145,0,.5667,.3734,.5333,.3048]),ap=1/86400,L_=Math.log(ap),N_=1e-4,F_=.9999;cp=class{weights;bounds;logSMax;constructor(n,t){if(this.weights=n,this.bounds=t,!Array.isArray(n)||n.length!==34||!n.every(Number.isFinite))throw new Ot("FSRS7Algorithm requires exactly 34 finite weights");this.logSMax=Math.log(t.sMax)}init_stability(n){return xt(this.weights[n-1],this.bounds.sMin,this.bounds.sMax)}init_difficulty(n){let t=this.weights;return t[4]-Math.exp(t[5]*(n-1))+1}curve(n,t){return fs(n,uo(this.weights,t,this.bounds))}next_interval(n,t){let{sMin:e,sMax:i,stabilityFastMin:s,stabilityFastMax:r}=this.bounds;if(!Number.isFinite(t)||t<=0||t>=1)throw new Ot("Desired retention rate should be in the range (0,1)");let a=xt(t,N_,F_);if(a>=.9999)return 0;let o=xt(n.stability,e,i),l=xt(n.stabilityFast,s,r),c=Math.max(o,l),h=uo(this.weights,n,this.bounds),d=Math.log(c);for(let _=0;_<7;_++){d=xt(d,L_,this.logSMax);let f=xt(Math.exp(d),ap,i),{retrievability:p,derivative:y}=fs(f,h);if(d-=xt((p-a)/Math.min(y*f,-1e-12),-4,4),!Number.isFinite(d))break}let u=xt(Math.exp(d),0,i);if(Math.abs(fs(u,h).retrievability-a)<=.001)return u;let m=0,g=Math.min(Math.max(c,1),i);for(;fs(g,h).retrievability>a&&g<i;)g=Math.min(g*2,i);for(let _=0;_<50;_++){let f=(m+g)/2;fs(f,h).retrievability>a?m=f:g=f}return(m+g)/2}next_stability(n,t,e,i,s){let r=this.weights,a=r[s+3]*(Math.pow(n+1,r[s+4])-1)*Math.exp((1-e)*r[s+5]),o=Math.min(n,a);if(i===at.Again)return o;let l=i===at.Hard?r[s+6]:1,c=i===at.Easy?r[s+7]:1,h=Math.exp(r[s]-1.5)*(11-t)*Math.pow(n,-r[s+1])*(Math.exp((1-e)*r[s+2])-1)*l*c+1;return Math.max(o,n*h)}next_state(n,t,e,i){let{sMin:s,sMax:r,stabilityFastMin:a,stabilityFastMax:o,dMin:l,dMax:c}=this.bounds;if(!Number.isSafeInteger(e)||e<at.Manual||e>at.Easy)throw new Ot(`Invalid grade "${e}"`);let h=n===null?{stability:0,stabilityFast:0,difficulty:0}:n;if(e===at.Manual)return{stability:h.stability,stabilityFast:h.stabilityFast,difficulty:h.difficulty};let d=e;if(h.stability===0&&h.stabilityFast===0&&h.difficulty===0){let v=this.init_stability(d);return{stability:xt(Ut(v,8),s,r),stabilityFast:xt(Ut(v*.8,8),a,o),difficulty:xt(Ut(this.init_difficulty(d),8),l,c)}}if(h.stability<=0||h.stabilityFast<=0)throw new Ot("Invalid FSRS7 memory state: both stabilities must be positive");if(i!==void 0&&(!Number.isFinite(i)||i<=0||i>=1))throw new Ot("Retrievability should be in the range (0,1)");let u=xt(h.stability,s,r),m=xt(h.stabilityFast,a,o),g=xt(h.difficulty,l,c),_=i??fs(t,uo(this.weights,h,this.bounds)).retrievability,f=this.next_stability(u,g,_,d,7),p=this.next_stability(m,g,lp(t,op(this.weights,m)).recall,d,15);d===at.Again&&(p=Math.min(p,f*.8));let y=-this.weights[6]*(d-3);d===at.Again&&(y*=_+.1);let S=.01*this.init_difficulty(at.Easy)+.99*(g+(10-g)*y/9);return{stability:xt(Ut(f,8),s,r),stabilityFast:xt(Ut(p,8),a,o),difficulty:xt(Ut(S,8),l,c)}}};O_=It(n=>Le(n)&&n>=.01&&n<=.95?{value:n}:{issues:[{message:"Expected finite decay in the range [0.01, 0.95]"}]}),fh=It(n=>Zt(n)&&Mn(n.weights)&&n.weights.length===ps.length?{value:{weights:n.weights}}:{issues:[{message:`Expected FSRS7 config with exactly ${ps.length} finite weights`}]}),dp=It(n=>Zt(n)&&Le(n.stability)&&Le(n.stabilityFast)&&Le(n.difficulty)?{value:{stability:n.stability,stabilityFast:n.stabilityFast,difficulty:n.difficulty}}:{issues:[{message:"Expected FSRS7 memory state with finite stability, stabilityFast and difficulty"}]});B_={name:"fsrs-7",schema:{config:fh,memoryState:dp},defaultValue:{memoryState(){return{stability:0,stabilityFast:0,difficulty:0}}},create({config:n,migrate:t=!0,clip:e=!0,check:i=!0,bypass:s=!1}){if(s)return sp(n);let r=t?up(n.weights):n.weights;return e&&Array.isArray(r)&&(r=ph(r)),i&&hp(r),sp(Object.freeze(fh.parse({weights:r})))}}});wi();ds();Ti();oi();var Xc=Object.freeze([{start:2.5,end:7,factor:.15},{start:7,end:20,factor:.1},{start:20,end:Number.POSITIVE_INFINITY,factor:.05}]);function qd(n,t,e,i=Xc){let s=1;for(let l of i)s+=l.factor*Math.max(Math.min(n,l.end)-l.start,0);let r=Math.min(n,e),a=Math.max(2,Math.round(r-s)),o=Math.min(Math.round(r+s),e);return r>t&&(a=Math.max(a,t+1)),a=Math.min(a,o),{minInterval:a,maxInterval:o}}function a_(n){let t=2166136261;for(let e=0;e<n.length;e+=1)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function o_(n){let t=n>>>0;return()=>{let e=t+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var $d=n=>o_(a_(n));var l_=/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/,ks=n=>{if(typeof n!="string"||n.length<2)throw new Ot(`Invalid step value: ${n}`);let t=n.slice(-1),e=n.slice(0,-1);if(!l_.test(e))throw new Ot(`Invalid step value: ${n}`);let i=Number(e);if(!Number.isFinite(i))throw new Ot(`Invalid step value: ${n}`);let s;switch(t){case"m":s=i;break;case"h":s=i*60;break;case"d":s=i*1440;break;default:throw new Ot(`Invalid step unit: ${n}, expected m/h/d`)}if(!Number.isFinite(s)||!Number.isFinite(s*60))throw new Ot(`Invalid step value: ${n}`);return s},Yd=(n,t,e)=>{let i=t===de.Relearning||t===de.Review?n.relearningSteps:n.learningSteps,s=i.length;if(s===0||e>=s)return{};let r=i[Math.max(0,e)];if(t===de.Review)return{[at.Again]:{scheduledMinutes:ks(r),nextStep:0}};let a=ks(i[0]),o=s>1?ks(i[1]):void 0,l=o===void 0?a*1.5:(a+o)/2,c={[at.Again]:{scheduledMinutes:a,nextStep:0},[at.Hard]:{scheduledMinutes:l,nextStep:e}},h=i[e+1];if(h){let d=e===0&&o!==void 0?o:ks(h);d>0&&(c[at.Good]={scheduledMinutes:d,nextStep:e+1})}return c},Zd=Object.freeze(["1m","10m"]),Jd=Object.freeze(["10m"]);function c_(n){if(typeof n!="string")return!1;try{let t=ks(n);return Number.isFinite(t*9e4)}catch{return!1}}function kd(n){if(!Array.isArray(n)||Object.getOwnPropertyNames(n).length-1<n.length)return!1;for(let t=0;t<n.length;t++)if(!Object.hasOwn(n,t)||!c_(n[t]))return!1;return!0}var jd=It(n=>{if(!Zt(n))return{issues:[{message:"Expected learning steps config object"}]};let{enableShortTerm:t,learningSteps:e,relearningSteps:i}=n;if(typeof t!="boolean")return{issues:[{message:"Expected enableShortTerm boolean"}]};if(!kd(e))return{issues:[{message:"Expected valid learningSteps array"}]};if(!kd(i))return{issues:[{message:"Expected valid relearningSteps array"}]};let{graduatingInterval:s=1,allowModelOverride:r=!1}=n;return!Le(s)||s<=0?{issues:[{message:"Expected positive graduatingInterval days"}]}:typeof r!="boolean"?{issues:[{message:"Expected allowModelOverride boolean"}]}:{value:{enableShortTerm:t,learningSteps:e,relearningSteps:i,graduatingInterval:s,allowModelOverride:r}}}),Hc=It(n=>{if(!Zt(n))return{issues:[{message:"Expected learning step fields object"}]};let{learningStep:t}=n;return t===void 0?{value:{learningStep:0}}:typeof t!="number"||!Number.isSafeInteger(t)||t<0?{issues:[{message:"Expected non-negative integer learningStep"}]}:{value:{learningStep:t}}});var Kd=86400,Qa=n=>Math.round(n*Kd);function Qd(n,t){let e,i=n[0];for(let s=0;s<n.length;s++){let r=n[s];if(r>=1)e=Math.min(e===void 0?r:Math.max(r,e+1),t);else if(e===void 0&&s>0){let a=Math.max(r,i);i=i>0&&Qa(r)>=Qa(n[s-1])&&Qa(a)===Qa(i)?i+1/Kd:a}}return e??i}var h_=Object.freeze({coefficients:Object.freeze([-.202,9.14,-.0978,.226,-5.31,-7.44,24.1,-.375,1.81,-22.9,-5.82,22.3,1.72,-1.99,-19.4]),costWeightMin:0,costWeightMax:1024,retentionMin:.3,retentionMax:.995,bounds:Object.freeze({sMin:1e-4,sMax:36500,dMin:1,dMax:10})});function u_(n,t,e){let{bounds:i,coefficients:s}=n,r=xt(t.stability,i.sMin,i.sMax),a=xt(t.difficulty,i.dMin,i.dMax),o=Math.log(i.sMin),l=xt((Math.log(r)-o)/(Math.log(i.sMax)-o),0,1),c=xt((a-i.dMin)/(i.dMax-i.dMin),0,1),h=xt(e,n.costWeightMin,n.costWeightMax),d=Math.log1p(n.costWeightMin),u=xt((Math.log1p(h)-d)/(Math.log1p(n.costWeightMax)-d),0,1),m=[1,l,c,l*c,l*l],g=y=>m.reduce((S,v,A)=>S+s[y+A]*v,0),_=g(0)-zd(g(5))*u-zd(g(10))*u*u,f=Math.exp(-Math.abs(_)),p=_>=0?1/(1+f):f/(1+f);return xt(n.retentionMin+(n.retentionMax-n.retentionMin)*p,n.retentionMin,n.retentionMax)}function zd(n){return n>20?n:n<-20?Math.exp(n):Math.log1p(Math.exp(n))}var tf=It(n=>{if(!Zt(n)||!Mn(n.coefficients)||n.coefficients.length!==15||n.coefficients.some(e=>e<-64||e>64)||!Le(n.costWeightMin)||!Le(n.costWeightMax)||n.costWeightMin<0||n.costWeightMax<=n.costWeightMin||Math.log1p(n.costWeightMax)<=Math.log1p(n.costWeightMin)||!Le(n.retentionMin)||!Le(n.retentionMax)||n.retentionMin<=0||n.retentionMax<=n.retentionMin||n.retentionMax>=1)return{issues:[{message:"Expected valid Cost ADR policy"}]};let{bounds:t}=n;return!Zt(t)||!Le(t.sMin)||!Le(t.sMax)||!Le(t.dMin)||!Le(t.dMax)||t.sMin<=0||t.sMax<=t.sMin||Math.log(t.sMax)<=Math.log(t.sMin)||t.dMax<=t.dMin||!Number.isFinite(t.dMax-t.dMin)?{issues:[{message:"Expected valid Cost ADR bounds"}]}:{value:{coefficients:Array.from(n.coefficients),costWeightMin:n.costWeightMin,costWeightMax:n.costWeightMax,retentionMin:n.retentionMin,retentionMax:n.retentionMax,bounds:{sMin:t.sMin,sMax:t.sMax,dMin:t.dMin,dMax:t.dMax}}}}),ef=It(n=>{if(!Zt(n)||!Le(n.goalCostWeight)||n.goalCostWeight<0||n.goalCostWeight>1024)return{issues:[{message:"Expected finite goalCostWeight in [0, 1024]"}]};let t=tf["~standard"].validate(n.costAdrPolicy);return t.issues?t:{value:{costAdrPolicy:t.value,goalCostWeight:n.goalCostWeight}}}),Gd=Symbol("ts-fsrs.cost-adr.retentions"),d_={name:Symbol("ts-fsrs.cost-adr"),schema:{config:ef},handlers:{nextInterval(n,t){let{costAdrPolicy:e,goalCostWeight:i}=n.config,s=n.candidate;s[Gd]??={retentions:s.desiredRetention,lastGrade:0};let r=s[Gd];for(let a of Ai){if(a>n.input.grade)break;a<=r.lastGrade||(r.retentions[a]=u_(e,ve(Fn,s.step(a)),i),r.lastGrade=a)}t()}}},nf=It(n=>{if(!Zt(n))return{issues:[{message:"Expected desiredRetention in (0, 1)"}]};let t=n.desiredRetention,e={};if(typeof t=="number"){let i=ai.safeParse(t);if(!i.success)return{issues:[{message:"Expected desiredRetention in (0, 1)"}]};for(let s of Ai)e[s]=i.data}else{if(!Zt(t))return{issues:[{message:"Expected desiredRetention in (0, 1)"}]};for(let i of Ai){let s=ai.safeParse(t[i]);if(!s.success)return{issues:[{message:"Expected desiredRetention in (0, 1)"}]};e[i]=s.data}}return{value:{desiredRetention:e}}}),Vd=Symbol("ts-fsrs.desired-retention.injected"),sf={name:Symbol("ts-fsrs.desired-retention"),schema:{config:nf},handlers:{nextInterval(n,t){let e=n.candidate;if(n.input.desiredRetention===void 0&&!e[Vd]){for(let i of Ai)e.desiredRetention[i]=n.config.desiredRetention[i];e[Vd]=!0}t()}}};function f_(){let n=globalThis.crypto;if(typeof n?.randomUUID=="function")return n.randomUUID();let t=new Uint8Array(16);if(typeof n?.getRandomValues=="function")n.getRandomValues(t);else for(let i=0;i<t.length;i+=1)t[i]=Math.floor(Math.random()*256);t[6]=t[6]&15|64,t[8]=t[8]&63|128;let e=Array.from(t,i=>i.toString(16).padStart(2,"0")).join("");return`${e.slice(0,8)}-${e.slice(8,12)}-${e.slice(12,16)}-${e.slice(16,20)}-${e.slice(20)}`}function qc(n){if(typeof n=="string"&&n.length>0||typeof n=="number"&&Number.isFinite(n))return n}var rf=It(n=>{if(!Zt(n))return{issues:[{message:"Expected fuzzing config object"}]};let{enableFuzz:t,maximumInterval:e}=n;if(typeof t!="boolean")return{issues:[{message:"Expected enableFuzz boolean"}]};if(typeof e!="number"||!Number.isSafeInteger(e)||e<=0)return{issues:[{message:"Expected positive integer maximumInterval"}]};let i=Os["~standard"].validate(n);return i.issues?i:{value:{enableFuzz:t,maximumInterval:e,fractionalDays:i.value.fractionalDays}}}),af=It(n=>{if(!Zt(n))return{issues:[{message:"Expected fuzzing card init input object"}]};if(n.cardId===void 0)return{value:{}};let t=qc(n.cardId);return t===void 0?{issues:[{message:"Expected new card cardId"}]}:{value:{cardId:t}}}),of=It(n=>{if(!Zt(n))return{issues:[{message:"Expected card cardId"}]};let t=qc(n.cardId);if(t===void 0)return{issues:[{message:"Expected card cardId"}]};let{reps:e}=n;return typeof e!="number"||!Number.isSafeInteger(e)||e<0?{issues:[{message:"Expected non-negative integer reps"}]}:{value:{cardId:t,reps:e}}}),lf=It(n=>{if(!Zt(n))return{issues:[{message:"Expected revlog cardId"}]};let t=qc(n.cardId);return t===void 0?{issues:[{message:"Expected revlog cardId"}]}:{value:{cardId:t}}}),Hd=Symbol("ts-fsrs.fuzzing.decorator");function cf(n={}){let{fuzzingRange:t=Xc,rng:e=$d}=n;function i(s,r){if(!s.config.enableFuzz)return;let a=s.candidate;if(a[Hd])return;a[Hd]=!0;let o=a.nextInterval,l=`${s.input.card.cardId}${r}`,c;a.nextInterval=(h,d)=>{let u=o(h,d);if(u<2.5)return s.config.fractionalDays?u:Math.round(u);let{minInterval:m,maxInterval:g}=qd(u,s.elapsedDays,s.config.maximumInterval,t);return c??=e(l)(),Math.floor(c*(g-m+1)+m)}}return{name:Symbol("ts-fsrs.fuzzing"),schema:{config:rf,cardInitInput:af,card:of,revlog:lf},defaultValue:{card(s){return s.operation==="forget"?{cardId:s.input.cardId,reps:s.config.clearStatsOnForget===!1?s.input.reps:0}:{cardId:s.input.cardId??f_(),reps:0}}},handlers:{nextInterval(s,r){i(s,s.input.card.reps+1),s.config.enableFuzz&&(s.scheduledDays=void 0),r()},review(s,r){let a=s.input.card,o=a.reps+1;i(s,o),r(),s.result.card.cardId=a.cardId,s.result.card.reps??=o,s.result.revlog.cardId=a.cardId},rollback(s,r){r(),s.result.card.cardId=s.input.revlog.cardId,s.result.card.reps??=Math.max(0,s.input.card.reps-1)}}}}var hf=cf(),p_=1440,Wd=60,Xd=Symbol("ts-fsrs.learning-steps.resolved"),uf={name:Symbol("ts-fsrs.learning-steps"),schema:{config:jd,card:Hc,revlog:Hc},defaultValue:{card(){return{learningStep:0}}},handlers:{nextInterval:m_,review(n,t){let e=n.config.enableShortTerm?df(n):void 0;t();let{card:i,grade:s}=n.input,{graduatingInterval:r}=n.config,a=n.scheduledDays,o=e?.stepIntervals[s]!==void 0?e.steps[s]:void 0;n.result.revlog.learningStep=i.learningStep,n.result.card.learningStep=0,(s===at.Again&&e?.overridesStep[s]===!0||a!==void 0&&a<r)&&(n.result.card.state=__(i.state),n.result.card.scheduleStatus="learning",o&&(n.result.card.learningStep=Math.max(0,o.nextStep)))},rollback(n,t){t(),n.result.card.learningStep=n.input.revlog.learningStep}}};function m_(n,t){if(!n.config.enableShortTerm){t();return}let e=df(n);t();let{grade:i}=n.input,s=e.stepIntervals[i];return s!==void 0&&!e.overridesStep[i]&&(n.scheduledDays=s),e}function df(n){let t=n.candidate,e=t[Xd];if(e)return e;let{card:i}=n.input,{config:s}=n,r=i.state===de.Relearning||i.state===de.Review?s.relearningSteps:s.learningSteps,a=Yd(s,i.state,i.learningStep),o={};for(let h of Ai){let d=a[h];if(!d)continue;let u=Math.round(Math.max(0,d.scheduledMinutes)*Wd)/Wd;u>0&&(o[h]=u/p_)}let l={steps:a,hasSteps:r.length>0,stepIntervals:o,overridesStep:{}};t[Xd]=l;let c=t.nextInterval;return t.nextInterval=(h,d)=>{let u=t.findGrade(h);if(u===void 0)return c(h,d);let m=g_(l,u,s,()=>c(h,d)),g=l.stepIntervals[u];return l.overridesStep[u]=g!==void 0&&m!==g,m},l}function g_(n,t,{allowModelOverride:e,graduatingInterval:i},s){let r=n.stepIntervals[t];return t===at.Again?r===void 0?s():e?Math.max(r,Math.min(s(),i)):r:r===void 0?n.hasSteps?Math.max(s(),i):s():e?Math.max(r,s()):r}function __(n){return n===de.New?de.Learning:n===de.Review?de.Relearning:n}var ff=It(n=>{if(!Zt(n))return{issues:[{message:"Expected leech config object"}]};let t=n.leechThreshold===void 0?0:n.leechThreshold;return typeof t!="number"||!Number.isSafeInteger(t)||t<0?{issues:[{message:"Expected non-negative integer leechThreshold"}]}:{value:{leechThreshold:t}}}),pf=It(n=>{if(!Zt(n))return{issues:[{message:"Expected leech card fields"}]};let{lapses:t}=n;return typeof t!="number"||!Number.isSafeInteger(t)||t<0?{issues:[{message:"Expected non-negative integer lapses"}]}:{value:{lapses:t}}}),x_={name:Symbol("ts-fsrs.leech"),scheduleStatus:["suspended"],schema:{config:ff,card:pf},defaultValue:{card(n){return{lapses:n.operation==="forget"&&n.config.clearStatsOnForget===!1?n.input.lapses:0}}},handlers:{review(n,t){t();let e=n.input.card,i=e.state===de.Review&&n.input.grade===at.Again;n.result.card.lapses??=i?e.lapses+1:e.lapses;let{lapses:s}=n.result.card,{leechThreshold:r}=n.config;i&&r>0&&s%r===0&&(n.result.card.scheduleStatus="suspended")},rollback(n,t){t();let e=n.input.card,i=n.input.revlog,s=i.rating===at.Again&&i.state===de.Review;n.result.card.lapses??=Math.max(0,e.lapses-(s?1:0))}}},$c=36500,Yc=It(n=>{if(!Zt(n))return{issues:[{message:"Expected monotonic interval config"}]};let t=n.maximumInterval===void 0?$c:n.maximumInterval;return typeof t!="number"||!Number.isSafeInteger(t)||t<=0?{issues:[{message:"Expected positive integer maximumInterval"}]}:{value:{maximumInterval:t}}}),mf={name:Symbol("ts-fsrs.maximum-interval"),schema:{config:Yc},handlers:{nextInterval(n,t){t(),n.scheduledDays!==void 0&&(n.scheduledDays=Math.min(n.scheduledDays,n.config.maximumInterval))}}},gf={name:Symbol("ts-fsrs.monotonic-interval"),schema:{config:Yc},handlers:{nextInterval(n,t){let{grade:e}=n.input,i=a=>n.candidate.nextInterval(n.candidate.step(a),ve(ai,n.candidate.desiredRetention[a])),s=(...a)=>Qd(a,n.config.maximumInterval);t();let r=n.scheduledDays;switch(e){case at.Again:n.scheduledDays=s(r);break;case at.Hard:n.scheduledDays=s(i(at.Again),r);break;case at.Good:n.scheduledDays=s(i(at.Again),i(at.Hard),r);break;case at.Easy:n.scheduledDays=s(i(at.Again),i(at.Hard),i(at.Good),r)}}}},Wc=It(n=>{if(!Zt(n))return{issues:[{message:"Expected object with scheduledDays"}]};let t=Us.safeParse(n.scheduledDays);return t.success?{value:{scheduledDays:t.data}}:t}),_f={name:Symbol("ts-fsrs.scheduled-days"),schema:{config:Os,card:Wc,revlog:Wc},defaultValue:{card(){return{scheduledDays:0}}},handlers:{review(n,t){let e=n.input.card.scheduledDays;t();let i=Math.max(0,n.scheduledDays??0);n.result.card.scheduledDays=n.config.fractionalDays?i:Math.floor(i),n.result.revlog.scheduledDays=e},rollback(n,t){t(),n.result.card.scheduledDays=n.input.revlog.scheduledDays}}};Ti();Kc();oi();Rd();Xi();var eh=864e5;function Qc(n){return Ur.safeParse(n).success}function Gr(){return{issues:[{message:"Expected valid Date fields"}]}}var th=It(n=>{if(!Zt(n)||!("dueAt"in n))return Gr();let{dueAt:t,lastReviewAt:e}=n;return!Qc(t)||e!=null&&!Qc(e)?Gr():{value:{dueAt:t,lastReviewAt:e!==void 0?e:null}}}),Tf=It(n=>{if(!Zt(n)||!("reviewTime"in n))return Gr();let t=th["~standard"].validate(n);if(t.issues)return t;let{reviewTime:e}=n;if(!Qc(e))return Gr();let i=t.value;return i.reviewTime=e,{value:i}}),y_={elapsed:b_,calendar:w_},nh=Bc({schema:{config:Os,card:th,revlog:Tf,time:Ur},normalize(n){if(!Zt(n))return{issues:[{message:"Expected valid Date fields"}]};if("card"in n){let e=th["~standard"].validate(n.card);if(e.issues)return e;let i=Ur["~standard"].validate(n.time);return i.issues?i:{value:{previous:e.value.lastReviewAt,current:e.value.dueAt}}}let t=Tf["~standard"].validate(n.revlog);return t.issues?t:{value:{previous:t.value.lastReviewAt,current:t.value.dueAt}}},defaultValue:{card({previous:n,time:t}){return{dueAt:t,lastReviewAt:n??null}},revlog({time:n,previous:t}){return{dueAt:n,lastReviewAt:t?.previous??null,reviewTime:t?.current??n}}},create({config:n}){let t=n.fractionalDays?"elapsed":"calendar",e=y_[t];return{now:v_,compare:S_,difference:e,add:M_}}}),v_=()=>new Date,S_=(n,t)=>{let e=n.getTime(),i=t.getTime();return e<i?-1:e>i?1:0},M_=(n,t)=>new Date(n.getTime()+t*eh);function b_(n,t){return(t.getTime()-n.getTime())/eh}function w_(n,t){let e=Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()),i=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate());return Math.floor((i-e)/eh)}var PA=Object.freeze([at.Again,at.Hard,at.Good,at.Easy]);var k_="6.0.1";var DA=`v${k_}`,LA=Tn.sMin,NA=Tn.sMax;var z_=[sf,hf,ja,_f,uf,mf,gf];function G_(n){return Ka({model:n,chrono:nh}).use(...z_)}var mp={"FSRS-3":async()=>{let{FSRS3Model:n,migrateFSRS3Parameters:t}=await Promise.resolve().then(()=>(Nf(),Lf));return{model:n,migrateParameters:t}},"FSRS-4":async()=>{let{FSRS4Model:n,migrateFSRS4Parameters:t}=await Promise.resolve().then(()=>(Gf(),zf));return{model:n,migrateParameters:t}},"FSRS-4.5":async()=>{let{FSRS4Dot5Model:n,migrateFSRS4Dot5Parameters:t}=await Promise.resolve().then(()=>(Yf(),$f));return{model:n,migrateParameters:t}},"FSRS-5":async()=>{let{FSRS5Model:n,migrateFSRS5Parameters:t}=await Promise.resolve().then(()=>(ep(),tp));return{model:n,migrateParameters:t}},"FSRS-6":async()=>{let{FSRS6Model:n,migrateFSRS6Parameters:t}=await Promise.resolve().then(()=>(ip(),np));return{model:n,migrateParameters:t}},"FSRS-7":async()=>{let{FSRS7Model:n,migrateFSRS7Parameters:t}=await Promise.resolve().then(()=>(pp(),fp));return{model:n,migrateParameters:t}}},gp=new Map;async function V_(n){let t=n??"FSRS-7";if(!Object.hasOwn(mp,t))throw new Ot(`Unsupported FSRS version "${n}"`);let e=gp.get(t);return e||(e=mp[t]().then(({model:i,migrateParameters:s})=>({definition:G_(i),migrateParameters:s})),gp.set(t,e)),e}async function _p(n={}){let t=n.version??"FSRS-7",e=t==="FSRS-7",i=await V_(t),{weights:s,enableShortTerm:r=!0,desiredRetention:a=.9,learningSteps:o=Zd,relearningSteps:l=Jd,allowModelOverride:c=e,enableFuzz:h=!1,maximumInterval:d=$c}=n,u=i.migrateParameters(s?Array.from(s):void 0,l.length,r);return i.definition.create({config:{fractionalDays:e,weights:u,enableShortTerm:r,numRelearningSteps:l.length,desiredRetention:a,learningSteps:Array.from(o),relearningSteps:Array.from(l),graduatingInterval:n.graduatingInterval,allowModelOverride:c,enableFuzz:h,maximumInterval:d,clearStatsOnForget:n.clearStatsOnForget}})}var H_=[1,2,3,4],xp=864e5,W_=20*6e4,mh=await _p({version:"FSRS-6",desiredRetention:.9,learningSteps:["1m","10m"],relearningSteps:["10m"],maximumInterval:365,enableFuzz:!1}),X_=["new","learning","review","learning"],q_=(n,t)=>n?{stability:n.stability,difficulty:n.difficulty,state:n.state,scheduleStatus:X_[n.state],dueAt:new Date(n.due),lastReviewAt:new Date(n.last),reps:n.reps,lapses:n.lapses,scheduledDays:n.days,learningStep:n.step,cardId:"c"}:mh.newCard({now:new Date(t),cardId:"c"}),$_=n=>({stability:n.stability,difficulty:n.difficulty,state:n.state,due:n.dueAt.getTime(),last:n.lastReviewAt.getTime(),reps:n.reps,lapses:n.lapses,days:n.scheduledDays,step:n.learningStep}),gh=(n,t,e)=>$_(mh.review({card:q_(n,e),grade:t,now:new Date(e)}).card),yp=(n,t)=>H_.map(e=>gh(n,e,t).due-t),vp=(n,t)=>n?mh.model.forgettingCurve({stability:n.stability,difficulty:n.difficulty},Math.max(0,t-n.last)/xp):0;function hn(n){let t=new Date(n-144e5);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}function _h(n){let t=new Date(n-144e5);return new Date(t.getFullYear(),t.getMonth(),t.getDate()+1,4).getTime()}function ci(n,t,e=null){let i=_h(t),s=hn(t),r=[],a=[],o=0;for(let d of n.cards.values())d.sched&&d.first===s&&o++,!(e&&d.topic!==e)&&(d.sched?d.sched.due<i&&a.push(d):r.push(d));a.sort((d,u)=>d.sched.due-u.sched.due);let l=r.slice(0,Math.max(0,n.settings.perDay-o)),c=Math.max(1,Math.floor(a.length/(l.length+1))),h=[];for(;a.length||l.length;)h.push(...a.splice(0,c)),l.length&&h.push(l.shift());return h.map(d=>d.id)}function Sp(n,t,e,i){let s=e.map(r=>n.cards.get(r)).filter(Boolean).sort((r,a)=>r.sched.due-a.sched.due);return s[0]&&s[0].sched.due<=i?s[0].id:t.find(r=>n.cards.has(r))??s[0]?.id??null}var Mp=(n,t)=>n.due-t<=W_;function Vr(n){let[t,e,i]=[n/6e4,n/36e5,n/xp],s=(r,a)=>`${r} ${a}${r===1?"":"s"}`;return t<59.5?`${Math.max(1,Math.round(t))} min`:e<23?s(Math.round(e),"hour"):i<45?s(Math.max(1,Math.round(i)),"day"):i<350?s(Math.round(i/30.4),"month"):s(Math.round(i/365)||1,"year")}var Ve={cards:2e4,topics:200,field:4e3,name:80},po=["Sown","Sprouting","Rooted","Growing","Grown","Old growth"],Y_=[.9,4,10,25,45],Hs=["Unlit","Embers","Lantern","Lamp room","Lighthouse","Great light","Landmark"],Z_=[1,5,13,26,40],J_=8,j_=4,yh=()=>Array.from(crypto.getRandomValues(new Uint8Array(9)),n=>(n%36).toString(36)).join(""),Wr=(n=yh())=>({seed:n,topics:[],cards:new Map,links:[],log:[],land:[],settings:{perDay:15,light:"clock"}}),$i=n=>n?.sched?Y_.filter(t=>n.best>=t).length:-1;function K_(n){if(!n.some(e=>e.sched))return 0;let t=n.reduce((e,i)=>e+Math.min(i.best,60),0)/n.length;return 1+Z_.filter(e=>t>=e).length}var Vs=(n,t)=>String(n??"").replace(/\r\n?/g,`
`).replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g,"").trim().slice(0,t),xh=(n,t)=>n.trim().toLowerCase()===t.trim().toLowerCase(),Hr=(n,t)=>n.topics.find(e=>xh(e.name,t));function bp(n,t,e,i=null){let s=Vs(t,Ve.name).replace(/\s+/g," ")||"Loose cards",r=Hr(n,s);if(r)return[n,r.id];if(n.topics.length>=Ve.topics)throw new Error(`An island holds up to ${Ve.topics} topics. Put these cards in a topic you already have.`);let a={id:yh(),name:s,made:e,peak:0};return[{...n,topics:[...n.topics,a],land:[...n.land,{t:a.id,k:"rock",d:hn(e),...i&&{near:i}}]},a.id]}function Xr(n,t,e,i){let s=n,r=h=>{for(let[d,u]of e){let m=xh(d,h)?u:xh(u,h)?d:null,g=m&&Hr(s,m);if(g)return g.id}return null},a=new Set([...n.cards.values()].map(h=>`${h.topic}
${h.front.toLowerCase()}`)),o=new Map(n.cards),l=0,c=new Map;for(let h of t){let[d,u]=[Vs(h.front,Ve.field),Vs(h.back,Ve.field)];if(!d||!u){l++;continue}let m=c.get(h.topic);m||([s,m]=bp(s,h.topic,i,r(h.topic)),c.set(h.topic,m));let g=`${m}
${d.toLowerCase()}`;if(a.has(g)){l++;continue}if(o.size>=Ve.cards)throw new Error(`An island holds up to ${Ve.cards.toLocaleString("en")} cards. Nothing was added.`);a.add(g);let _=yh();o.set(_,{id:_,topic:m,front:d,back:u,made:i,best:0,first:null,sched:null})}s={...s,cards:o};for(let[h,d]of e){let[u,m]=[Hr(s,h),Hr(s,d)];u&&m&&(s=Sh(s,u.id,m.id))}return{state:s,added:o.size-n.cards.size,skipped:l}}var vh=(n,t,e)=>n.links.some(([i,s])=>i===t&&s===e||i===e&&s===t),Sh=(n,t,e)=>t===e||vh(n,t,e)?n:{...n,links:[...n.links,[t,e]]},wp=(n,t,e)=>({...n,links:n.links.filter(([i,s])=>!(i===t&&s===e||i===e&&s===t))});function Ap(n,t,{front:e,back:i,topic:s},r){let[a,o]=[Vs(e,Ve.field),Vs(i,Ve.field)];if(!a||!o)throw new Error("A card needs both a question and an answer.");let[l,c]=bp(n,s,r);return{...l,cards:new Map(l.cards).set(t,{...l.cards.get(t),front:a,back:o,topic:c})}}function Tp(n,t){let e=new Map(n.cards);return e.delete(t),{...n,cards:e}}function Ep(n,t,e){let i=Vs(e,Ve.name).replace(/\s+/g," ");if(!i)throw new Error("A topic needs a name.");let s=Hr(n,i);if(s&&s.id!==t)throw new Error(`There is already a topic called ${i}.`);return{...n,topics:n.topics.map(r=>r.id===t?{...r,name:i}:r)}}var Mh=(n,t,e)=>({...n,settings:{...n.settings,[t]:e}});function mo(n,t,e,i){let s=n.cards.get(t),r=gh(s.sched,e,i),a=s.sched&&e>1?(i-s.sched.last)/864e5:0,o={...s,sched:r,best:Math.max(s.best,a),first:s.first??hn(i)};return{...n,cards:new Map(n.cards).set(t,o),log:[...n.log,[i,t,e,s.topic,s.sched?s.sched.state:0]]}}function qr(n){let t=new Set(n.land.filter(c=>c.k==="card").map(c=>c.c)),e=new Map;for(let c of n.land)c.k==="day"&&e.set(`${c.t} ${c.d}`,(e.get(`${c.t} ${c.d}`)??0)+1);let i=new Map,s=[...n.land],r=new Set(n.topics.map(c=>c.id));for(let[c,h,,d]of n.log){if(!r.has(d))continue;let u=hn(c);t.has(h)||(t.add(h),s.push({t:d,k:"card",c:h,d:u}));let m=`${d} ${u}`,g=(i.get(m)??0)+1;i.set(m,g);let _=Math.min(j_,1+Math.floor(g/J_));(e.get(m)??0)<_&&(e.set(m,(e.get(m)??0)+1),s.push({t:d,k:"day",d:u}))}let a=$r(n),o=n.topics.map(c=>{let h=K_(a.get(c.id)??[]);return h>c.peak?{...c,peak:h}:c}),l=s.length>n.land.length;return!l&&o.every((c,h)=>c===n.topics[h])?n:{...n,topics:o,land:l?s:n.land}}function $r(n){let t=new Map(n.topics.map(e=>[e.id,[]]));for(let e of n.cards.values())t.get(e.topic)?.push(e);return t}var go=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]],Se=(n,t)=>`${n},${t}`,Yi=(n,t)=>go.map(([e,i])=>[n+e,t+i]),Jn=(n,t)=>(Math.abs(n.q-t.q)+Math.abs(n.r-t.r)+Math.abs(n.q+n.r-t.q-t.r))/2,_e=(n,t)=>[Math.sqrt(3)*(n+t/2),1.5*t];function Rp(n,t){let e=t/1.5,i=n/Math.sqrt(3)-e/2,[s,r]=[Math.round(i),Math.round(e)],a=Math.round(-i-e),[o,l,c]=[Math.abs(s-i),Math.abs(r-e),Math.abs(a+i+e)];return o>l&&o>c?s=-r-a:l>c&&(r=-s-a),[s+0,r+0]}var Ei=(n,t=1)=>{let e=(n*60-30)*Math.PI/180;return[Math.cos(e)*t,Math.sin(e)*t]};function xe(...n){let t=2166136261;for(let e of n)for(let i of`${e};`)t=Math.imul(t^i.charCodeAt(0),16777619);return t=Math.imul(t^t>>>15,2246822507),t=Math.imul(t^t>>>13,3266489909),((t^t>>>16)>>>0)/4294967296}function bh(n,t,e){let[i,s]=[Math.floor(t),Math.floor(e)],r=c=>c*c*(3-2*c),[a,o]=[r(t-i),r(e-s)],l=(c,h)=>xe(n,i+c,s+h);return(l(0,0)*(1-a)+l(1,0)*a)*(1-o)+(l(0,1)*(1-a)+l(1,1)*a)*o}var Cp=6,Ip=(n,t)=>{let[e,i]=_e(n.q,n.r),[s,r]=_e(t.q,t.r);return Math.atan2(r-i,s-e)};function Q_(n,t,e,i){if(!i.size)return{q:0,r:0};let s=i.get(t)??i.values().next().value,r=Cp+3,a=null,o=[...i.values()].reduce((l,c)=>{let[h,d]=_e(c.q,c.r);return[l[0]+h/i.size,l[1]+d/i.size]},[0,0]);for(let l of i.values())for(let c=l.q-r;c<=l.q+r;c++)for(let h=l.r-r;h<=l.r+r;h++){let d={q:c,r:h};if(e.has(Se(c,h))||Jn(d,l)>r)continue;let u=0,m=!1;for(let p of i.values())if(Jn(d,p)<Cp){m=!0;break}if(m)continue;for(let p of e.values())Jn(d,p)<4&&u++;let[g,_]=_e(c,h),f=-Jn(d,s)-u*.8-Math.hypot(g-o[0],(_-o[1])*1.3)*.22+xe(n,i.size,c,h)*1.6;(!a||f>a.score)&&(a={q:c,r:h,score:f})}return a}function tx(n,t,e){let{anchor:i,edge:s,topic:r,angle:a}=t,o=null;for(let[l,c]of s){if(e.has(l)){s.delete(l);continue}let[h,d]=[0,0];for(let[_,f]of Yi(c.q,c.r)){let p=e.get(Se(_,f));p&&(p.topic===r?h++:d++)}let u=Jn(c,i),m=Math.cos(Ip(i,c)-a),g=-u*(1-.42*m)+bh(n,c.q*.36+c.r*.18+50,c.r*.36+50)*7.6+h*.32+(h+d>4?4:0)-d*1.5+xe(n,l)*.5;(!o||g>o.score)&&(o={...c,score:g})}return o}function ex(n,t){for(let e=1;;e++)for(let i=-e;i<=e;i++)for(let s=-e;s<=e;s++){let r={q:n.q+i,r:n.r+s};if(Jn(r,n)===e&&!t.has(Se(r.q,r.r)))return r}}function nx(n){let t=new Map,e=[...n.values()].filter(i=>Yi(i.q,i.r).some(([s,r])=>!n.has(Se(s,r))));for(let i of e)t.set(Se(i.q,i.r),0);for(let i=1;e.length;i++){let s=[];for(let r of e)for(let[a,o]of Yi(r.q,r.r)){let l=Se(a,o);n.has(l)&&!t.has(l)&&(t.set(l,i),s.push(n.get(l)))}e=s}return t}function Pp(n,t){let e=new Map,i=new Map,s=new Map;for(let a of t){let o,l=s.get(a.t);if(l)o=tx(n,l,e)??ex(l.anchor,e);else{o=Q_(n,a.near,e,i);let c=i.size?Ip({q:0,r:0},o):xe(n,"first")*6.28;l={topic:a.t,anchor:o,angle:c,edge:new Map},s.set(a.t,l),i.set(a.t,o)}e.set(Se(o.q,o.r),{q:o.q,r:o.r,topic:a.t,kind:a.k,card:a.c??null,day:a.d});for(let[c,h]of Yi(o.q,o.r))e.has(Se(c,h))||l.edge.set(Se(c,h),{q:c,r:h})}let r=nx(e);return[...e.values()].map(a=>{let o=r.get(Se(a.q,a.r));return{...a,inland:o,high:.42+Math.min(o,7)*.4+bh(n,a.q*.5+9,a.r*.5+9)*.5+xe(n,"h",a.q,a.r)*.16+(a.kind==="rock"?.12:0)}})}function Dp(n,t,e){let i=n instanceof Map?n:new Map(n.map(a=>[Se(a.q,a.r),a])),s=[{q:t.q,r:t.r,cost:0,guess:Jn(t,e),prev:null}],r=new Map;for(;s.length;){let a=s.reduce((c,h,d)=>h.cost+h.guess<s[c].cost+s[c].guess?d:c,0),[o]=s.splice(a,1),l=Se(o.q,o.r);if(!r.has(l)){if(r.set(l,o),o.q===e.q&&o.r===e.r){let c=[];for(let h=o;h;h=h.prev)c.unshift({q:h.q,r:h.r});return c}if(r.size>6e3)break;for(let[c,h]of Yi(o.q,o.r)){if(r.has(Se(c,h)))continue;let d=i.get(Se(c,h)),u=d?(d.topic===t.topic||d.topic===e.topic?1:1.35)+Math.abs(d.high-(i.get(l)?.high??.6))*.6+(d.kind==="rock"&&!(c===e.q&&h===e.r)?2:0):1.9;s.push({q:c,r:h,cost:o.cost+u,guess:Jn({q:c,r:h},e),prev:o})}}}return[]}var wh=["heather","pine","barley","chalk","blossom","basalt","dune","birch"],Lp=["#c98bb0","#5f9e78","#e3b84f","#8fb8d4","#e08a78","#7d86b8","#d9a06a","#9cbf6a","#59a6a1","#c7787f","#b7a3cf","#b0a05a"];function Ah({seed:n,land:t,topics:e,links:i}){let s=new Map(e.map((u,m)=>[u.id,m])),r=Math.floor(xe(n,"climate")*wh.length),a=Pp(n,t).map((u,m)=>({...u,n:m,of:s.get(u.topic),stage:u.card?e[s.get(u.topic)].stages.get(u.card)??0:-1})),o=e.map((u,m)=>{let g=a.filter(_=>_.of===m);return{...u,tiles:g.length,anchor:g[0],climate:wh[(r+m*3)%wh.length],ink:Lp[m%Lp.length],known:u.cards>0||g.length>1}}).filter(u=>u.anchor),l=new Map(a.map(u=>[Se(u.q,u.r),u])),c=new Map(o.map(u=>[u.id,u])),h=i.map(([u,m])=>[c.get(u),c.get(m)]).filter(([u,m])=>u&&m&&Jn(u.anchor,m.anchor)<60).map(([u,m])=>({a:u.id,b:m.id,way:Dp(l,u.anchor,m.anchor)})).filter(u=>u.way.length>1),d=new Map(o.filter(u=>u.level===6).map(u=>[u.id,a.find(m=>m.topic===u.id&&m.kind==="day")]));return{seed:n,tiles:a,at:l,topics:o,ways:h,landmarks:d}}function Np(n){let t=$r(n),e=new Map(n.topics.map(s=>[s.id,new Set]));for(let[s,,,r]of n.log)e.get(r)?.add(hn(s));let i=n.topics.map(s=>({id:s.id,name:s.name,level:s.peak,cards:t.get(s.id).length,days:e.get(s.id).size,stages:new Map(t.get(s.id).map(r=>[r.id,Math.max(0,$i(r))]))}));return Ah({seed:n.seed,land:n.land,topics:i,links:n.links})}function _o(n,t){let e=[...n.cards.values()],i=e.filter(l=>l.sched),s=_h(t),r=n.log.filter(([l,,,,c])=>c===2&&l>t-30*864e5),a=new Map;for(let[l]of n.log)a.set(hn(l),(a.get(hn(l))??0)+1);let o=i.length?Math.min(...i.map(l=>l.sched.due)):null;return{cards:e.length,met:i.length,today:ci(n,t).length,days:a,week:Array.from({length:7},(l,c)=>i.filter(h=>(c===0||h.sched.due>=s+(c-1)*864e5)&&h.sched.due<s+c*864e5).length),recalled:i.length?i.reduce((l,c)=>l+vp(c.sched,t),0)/i.length:null,right:r.length?r.filter(([,,l])=>l>1).length/r.length:null,asked:r.length,next:o,reviews:n.log.length}}var xo=120,Th=[["Graph theory",34,1],["Recursion",26,5,"Graph theory"],["Probability",30,14],["Memory",28,22,"Recursion"],["Networks",26,34,"Graph theory"],["Logic",18,44,"Probability"],["Compilers",24,56,"Recursion"],["Databases",22,70,"Memory"],["Cryptography",16,86,"Networks"]],ix=[["Compilers","Logic"],["Databases","Networks"],["Cryptography","Probability"]];function Fp(){let n=new Date(2026,0,5,18).getTime(),t={...Wr("example3"),settings:{perDay:6,light:"clock"}},e=[],i=[];for(let r=1;r<=xo;r++){let a=n+(r-1)*864e5;for(let[o,l,c,h]of Th)c===r&&(t=Xr(t,Array.from({length:l},(d,u)=>({topic:o,front:`Example card ${u+1}`,back:"Example answer"})),h?[[o,h]]:[],a).state);r===90&&(t=Xr(t,[],ix,a).state),xe("rest",r)>.14&&(ci(t,a).slice(0,34).forEach((o,l)=>{let c=xe("grade",o.length,r,l);t=mo(t,o,c<.07?1:c<.2?2:c<.93?3:4,a+l*9e3);let h=t.cards.get(o);e.push([r,h.topic,o,$i(h)])}),t=qr(t)),i.push(new Map(t.topics.map(o=>[o.id,o.peak])))}let s=new Map(Array.from({length:xo},(r,a)=>[hn(n+a*864e5),a+1]));return r=>{let a=t.land.filter(d=>s.get(d.d)<=r),o=new Set(a.map(d=>d.t)),l=new Map(t.topics.map(d=>[d.id,new Map])),c=new Map(t.topics.map(d=>[d.id,new Set]));for(let[d,u,m,g]of e)d<=r&&(l.get(u).set(m,g),c.get(u).add(d));let h=new Map(Th.map(([d,u])=>[d,u]));return Ah({seed:t.seed,land:a,links:t.links.filter(([d,u],m)=>m<Th.length-2||r>=90||!(d&&u)),topics:t.topics.filter(d=>o.has(d.id)).map(d=>({id:d.id,name:d.name,level:i[r-1].get(d.id)??0,cards:h.get(d.name),days:c.get(d.id).size,stages:l.get(d.id)}))})}}function Up(n){let t=[];return n.split(/^```[^\n`]*\n([\s\S]*?)\n?```[ \t]*$/m).forEach((i,s)=>{if(s%2){t.push({kind:"block",text:i});return}let r=i.replace(/^\n|\n$/g,"");for(let a of r.split(/(`[^`\n]+`|\*\*[^*\n]+\*\*)/))a&&(/^`[^`]+`$/.test(a)?t.push({kind:"code",text:a.slice(1,-1)}):/^\*\*[^*]+\*\*$/.test(a)?t.push({kind:"strong",text:a.slice(2,-2)}):t.push({kind:"text",text:a}))}),t}var ms=(n,t=90)=>{let e=n.replace(/```[^\n]*|`|\*\*/g,"").replace(/\s+/g," ").trim();return e.length>t?`${e.slice(0,t-1).trimEnd()}\u2026`:e};var[Op,Yr,Bp]=["skerry","state","mine"],kp=n=>new Promise((t,e)=>{n.onsuccess=()=>t(n.result),n.onerror=()=>e(n.error)});async function zp(n){let t=indexedDB.open(Op,1);t.onupgradeneeded=()=>t.result.createObjectStore(Yr);let e=await kp(t),i=new BroadcastChannel(Op),s=()=>kp(e.transaction(Yr).objectStore(Yr).get(Bp));i.onmessage=async()=>n(await s());let r=Promise.resolve();return{load:s,save(a){return r=r.catch(()=>{}).then(()=>new Promise((o,l)=>{let c=e.transaction(Yr,"readwrite",{durability:"strict"});c.objectStore(Yr).put(a,Bp),c.oncomplete=()=>{i.postMessage("saved"),o()},c.onerror=c.onabort=()=>l(c.error)})),r}}}var Un={file:5e6,total:2e7,files:3e3,cards:1e4},sx={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:" ",times:"\xD7",rarr:"\u2192",larr:"\u2190",le:"\u2264",ge:"\u2265",ne:"\u2260",hellip:"\u2026",mdash:"\u2014",ndash:"\u2013"},rx=n=>n>0&&n<=1114111&&!(n>=55296&&n<=57343)?String.fromCodePoint(n):"";function ax(n){return n.replace(/<(script|style)\b[\s\S]*?(<\/\1\s*>|$)/gi,"").replace(/<pre\b[^>]*>([\s\S]*?)<\/pre\s*>/gi,(t,e)=>`
\`\`\`
${e.replace(/<\/?code\b[^>]*>/gi,"").trim()}
\`\`\`
`).replace(/<\/?code\b[^>]*>/gi,"`").replace(/<br\s*\/?>|<\/(div|p|li|tr|h\d)\s*>/gi,`
`).replace(/<li\b[^>]*>/gi,"- ").replace(/<\/?[a-z][^<>]*>|<!--[\s\S]*?-->/gi,"").replace(/&(#x[\da-f]{1,6}|#\d{1,7}|[a-z]+);/gi,(t,e)=>e[0]!=="#"?sx[e.toLowerCase()]??t:rx(/^#x/i.test(e)?parseInt(e.slice(2),16):Number(e.slice(1)))).replace(/\n{3,}/g,`

`).trim()}function Gp(n,t){let e=[],[i,s,r,a]=[[],"",!1,!0];for(let o=0;o<n.length;o++){let l=n[o];r?l!=='"'?s+=l:n[o+1]==='"'?(s+='"',o++):r=!1:l==='"'&&a?(r=!0,a=!1):l===t||l===`
`?(i.push(s),[s,a]=["",!0],l===`
`&&(e.push(i),i=[])):(s+=l,a=!1)}if((s||i.length)&&e.push([...i,s]),r)throw new Error("A quotation mark is opened and never closed, so the columns cannot be told apart. Close it, or remove it, and try again.");return e.filter(o=>o.some(l=>l.trim()))}var ox={tab:"	",comma:",",semicolon:";",pipe:"|",space:" ",colon:":"},Vp=n=>n.split("::").at(-1).trim();function lx(n,t){let e=new Map,i=n;for(let h;h=/^#([a-z ]+):(.*)(\n|$)/i.exec(i);i=i.slice(h[0].length))e.set(h[1].trim().toLowerCase(),h[2].trim());let s=ox[(e.get("separator")??"tab").toLowerCase()]??e.get("separator")?.[0]??"	",r=new Map([...e].filter(([h])=>h.endsWith(" column")).map(([h,d])=>[Number(d)-1,h.slice(0,-7)])),a=e.get("html")==="false"?h=>h.trim():ax,o=[],l=[],c=0;for(let h of Gp(i,s)){let d=[...r].find(([,f])=>f==="deck")?.[0],u=d!==void 0&&h[d]||e.get("deck")||t,[m,g]=h.filter((f,p)=>!r.has(p)).map(a);if(!m||!g){c++;continue}let _=u.split("::").map(f=>f.trim()).filter(Boolean);for(let f=1;f<_.length;f++)o.push([_[f-1],_[f]]);l.push({topic:Vp(u)||t,front:m,back:g})}return{cards:l,links:o,skipped:c}}var cx=/^\s*(?:[-*+]\s+|\d+[.)]\s+|>\s*)?/;function hx(n,t){let e=[],i=[],s=0,r=null,a=!1,o=()=>{r&&(r.front.trim()&&r.back?.trim()?e.push({topic:t,front:r.front.trim(),back:r.back.trim()}):s++),r=null};for(let l of n.replace(/^---\n[\s\S]*?\n---\n/,"").split(`
`)){/^\s*```/.test(l)&&(a=!a);for(let _ of l.matchAll(/\[\[([^[\]|#^]{1,200})[^[\]]*\]\]/g))i.push([t,_[1].split("/").at(-1).trim()]);let c=l.replace(/!?\[\[([^[\]|]*)(?:\|([^[\]]*))?\]\]/g,(_,f,p)=>p??f),h=_=>{r.back===null?r.front+=`
${_}`:r.back+=`
${_}`};if(a||/^\s*```/.test(l)){r&&h(c);continue}let d=c.replace(cx,""),u=/^(?:\*\*)?Q(?:uestion)?:(?:\*\*)?\s*(.*)$/i.exec(d),m=/^(?:\*\*)?A(?:nswer)?:(?:\*\*)?\s*(.*)$/i.exec(d);if(u){o(),r={front:u[1],back:null};continue}if(m&&r){r.back===null?r.back=m[1]:h(m[1]);continue}let g=/^(.*?\S)\s+:::?\s+(\S.*)$/.exec(d);if(g){o(),e.push({topic:t,front:g[1],back:g[2].replace(/\s*<!--SR:.*?-->/g,"")});continue}r&&(/^\s*$/.test(l)&&r.back!==null||/^#{1,6}\s/.test(l)?o():h(c))}return o(),{cards:e,links:i.filter(([l,c])=>l!==c),skipped:s}}function ux(n,t){let e=n.split(`
`).filter(u=>u.trim()),i=["	",";",",","|"].map(u=>({mark:u,n:e.filter(m=>m.includes(u)).length})).sort((u,m)=>m.n-u.n||(u.mark==="	"?-1:0))[0];if(!i.n||i.n<e.length*.3)return{cards:[],links:[],skipped:e.length};let s=Gp(n,i.mark),r=s[0].map(u=>u.trim().toLowerCase()),a=(...u)=>r.findIndex(m=>u.includes(m)),[o,l,c]=[a("front","question","q","term"),a("back","answer","a","definition"),a("topic","deck","category","subject")];o>=0&&l>=0?s=s.slice(1):[o,l,c]=[0,1,s.every(u=>u.length>=3)?2:-1];let h=s.map(u=>({topic:c>=0&&Vp(u[c]??"")||t,front:(u[o]??"").trim(),back:(u[l]??"").trim()})),d=h.filter(u=>u.front&&u.back);return{cards:d,links:[],skipped:h.length-d.length}}function Eh(n,t="Loose cards"){if(typeof n!="string")throw new Error("That is not text.");if(n.length>Un.file)throw new Error(`That is too long to read at once. The most is ${Un.file/1e6} million characters.`);if(n.includes("\0"))throw new Error("That does not look like a text file. Export it as plain text first.");let e=n.replace(/^\uFEFF/,"").replace(/\r\n?/g,`
`),i=/^#(separator|html|deck|notetype|tags|guid)[a-z ]*:/im.test(e.split(`
`,1)[0]),s="Anki export",r=i?lx(e,t):null;if(r||(s="notes",r=hx(e,t)),!i&&!r.cards.length){let a=ux(e,t);a.cards.length&&(s="table",r={...a,links:r.links})}if(r.cards.length>Un.cards)throw new Error(`That holds ${r.cards.length.toLocaleString("en")} cards. Bring in up to ${Un.cards.toLocaleString("en")} at a time.`);return{kind:s,...r}}function Hp(n){if(n.length>Un.files)throw new Error(`That is ${n.length} files. Choose a folder with up to ${Un.files}.`);let t=n.map(({name:i,text:s})=>{let r=i.split(/[\\/]/).at(-1).replace(/\.[^.]*$/,"").trim()||"Loose cards";try{return{name:i,...Eh(s,r)}}catch(a){return{name:i,cards:[],links:[],skipped:0,problem:a.message}}}),e=t.flatMap(i=>i.cards);if(e.length>Un.cards)throw new Error(`Those files hold ${e.length.toLocaleString("en")} cards. Bring in up to ${Un.cards.toLocaleString("en")} at a time.`);return{kind:n.length===1?t[0].kind:`${n.length} files`,cards:e,links:t.flatMap(i=>i.links),skipped:t.reduce((i,s)=>i+s.skipped,0),problems:t.filter(i=>i.problem).map(i=>`${i.name}: ${i.problem}`)}}var Rh=(n,t,e,i)=>({name:n,about:t,links:e,cards:Object.entries(i).flatMap(([s,r])=>r.map(([a,o])=>({topic:s,front:a,back:o})))}),Wp=[Rh("Data structures and algorithms","What common structures cost, and why.",[["Growth of functions","Sorting"],["Growth of functions","Hash tables"],["Trees and heaps","Sorting"]],{"Growth of functions":[["What does it mean that `f(n)` is `O(g(n))`?","There are constants `c > 0` and `n0` such that `f(n) <= c * g(n)` for all `n >= n0`. It is an upper bound on growth, not a running time."],["How does Big-Theta differ from Big-O?","Big-Theta bounds growth from above and below, so it is a tight bound. Big-O is only an upper bound."],["Put in order of growth, slowest first: `n log n`, `2^n`, `log n`, `n^2`, `n`","`log n`, `n`, `n log n`, `n^2`, `2^n`"],["How many steps does binary search take on a sorted array of `n` items, and why?","`O(log n)`. Each comparison halves what is left to search."],["What does amortized `O(1)` mean for appending to a dynamic array?","A single append may cost `O(n)` when the array is copied to a larger one, but any `n` appends cost `O(n)` together. That needs the array to grow by a constant factor each time."],["How long does this take?\n```\nfor i in 1..n:\n  j = 1\n  while j < n:\n    j = j * 2\n```","`O(n log n)`. The inner loop doubles `j`, so it runs about `log n` times, once for each of `n` outer steps."]],Sorting:[["What is the worst case of quicksort, and when does it happen?","`O(n^2)`, when each pivot leaves nearly everything on one side. Picking the first item as pivot does this on an array that is already sorted."],["What are the time and extra space of merge sort on an array?","`O(n log n)` in every case, with `O(n)` extra space in the usual version."],["What makes a sort stable?","Items with equal keys keep the order they had before."],["Why can no comparison sort beat `n log n` in the worst case?","It must tell `n!` orders apart. A decision tree with `n!` leaves has height at least `log2(n!)`, which grows as `n log n`."],["When is insertion sort a good choice?","For very short arrays, or ones that are nearly sorted. It takes `O(n + d)` time, where `d` is the number of pairs out of order."],["How can counting sort run in linear time?","It does not compare items. It counts keys from a small range of size `k`, for `O(n + k)` time."]],"Hash tables":[["What do lookups in a hash table cost, on average and at worst?","`O(1)` on average with a good hash function and a bounded load factor. `O(n)` at worst, if all keys collide in one chain."],["What is the load factor of a hash table?","The number of stored entries divided by the number of buckets."],["Name two ways to deal with collisions.","**Chaining**: each bucket holds a list of entries. **Open addressing**: look for another free slot in the table, for example by linear probing."],["If two keys are equal, what must be true of their hashes?","They must be equal too. The reverse does not hold: different keys may share a hash."],["Why not simply empty a slot when deleting with linear probing?","A search stops at an empty slot, so later entries in the same run would no longer be found. Mark the slot as deleted, or shift the later entries back."]],"Trees and heaps":[["In which order does an inorder walk visit a binary search tree?","In sorted order: left subtree, node, right subtree."],["What is the worst height of a plain binary search tree with `n` keys?","`n - 1` edges, a straight line, for example when keys are inserted in sorted order."],["What must hold at every node of a min-heap?","Its key is no larger than the keys of its children, so the smallest key is at the root."],["Where are the children of index `i` in a heap stored in an array that starts at 0?","At `2i + 1` and `2i + 2`. The parent is at `(i - 1) / 2`, rounded down."],["How long does it take to build a heap from `n` items at once?","`O(n)`, by sifting down from the last parent to the root. Most nodes are near the bottom and move only a little."],["What does an AVL tree keep true?","At every node, the heights of the two subtrees differ by at most 1. That keeps the height at `O(log n)`."]]}),Rh("Operating systems","Processes, memory and the trouble with sharing.",[["Processes and threads","Locks and races"],["Processes and threads","Virtual memory"]],{"Processes and threads":[["What do threads of one process share, and what does each have of its own?","They share the address space, including the heap, globals and code, and open files. Each has its own stack, registers and program counter."],["What does `fork()` return?","0 in the child, the process ID of the child in the parent, and -1 in the caller if it failed."],["What happens during a context switch?","The kernel saves the state of the running thread, such as its registers and program counter, and loads the saved state of another. Switching process also switches the address space."],["What is a zombie process?","One that has ended but whose exit status has not yet been read by its parent with `wait()`. It holds an entry in the process table and little else."],["What is preemptive scheduling?","The kernel can stop a running thread, usually at a timer interrupt, and give the processor to another. The thread does not have to agree."]],"Virtual memory":[["What does a page table map?","Virtual page numbers to physical frame numbers, with bits for permissions and whether the page is present."],["What is the TLB?","A small, fast cache in the processor of recent translations from virtual to physical pages. A hit avoids walking the page table."],["What happens on a page fault for a page that is on disk?","The processor traps to the kernel, which finds a free frame, reads the page from disk, updates the page table and runs the instruction again."],["With 4 KiB pages, how many bits of an address are the offset?","12, because 4 KiB is `2^12` bytes."],["What is thrashing?","The running programs need more pages than fit in memory, so the system spends most of its time moving pages in and out."]],"Locks and races":[["What is a race condition?","The result depends on the timing of threads or processes that share something, and some timings give a wrong result."],["Which four conditions must all hold for deadlock?","Mutual exclusion, hold and wait, no preemption, and circular wait. Breaking any one of them prevents it."],["Why is `count++` from two threads unsafe?","It is a read, an add and a write. Both threads can read the same value, and then one of the additions is lost."],["Why wait on a condition variable in a `while` loop and not an `if`?","After waking, the condition may be false again: another thread got there first, or the wakeup was spurious. The loop checks again."],["How does a semaphore differ from a mutex?","A semaphore is a counter that any thread may raise or lower. A mutex is held by one thread, which is the one that must release it."]]}),Rh("Networks and the web","From packets to pages.",[["TCP and UDP","HTTP"],["Names and addresses","HTTP"]],{"TCP and UDP":[["What does TCP offer that UDP does not?","A connection with reliable, ordered delivery of a stream of bytes, plus flow control and congestion control."],["Name the three messages of the TCP handshake.","`SYN` from the client, `SYN-ACK` from the server, `ACK` from the client."],["Flow control or congestion control: which protects what?","Flow control protects the receiver from being sent more than it can hold. Congestion control protects the network between."],["Why might a video call use UDP?","A late packet is useless in a live call. UDP does not hold back newer data while an old packet is sent again."],["Which four values identify a TCP connection?","Source address, source port, destination address and destination port."]],HTTP:[["What does it mean that HTTP is stateless?","Each request stands on its own. The protocol does not require the server to remember earlier ones, so state is carried by things such as cookies."],["What do the status code groups 2xx, 3xx, 4xx and 5xx mean?","2xx success, 3xx redirection, 4xx an error in the request, 5xx an error in the server."],["What does it mean that `PUT` is idempotent?","Sending the same request several times is meant to have the same effect on the server as sending it once."],["How do 401 and 403 differ?","401: you have not shown valid credentials. 403: the server understood the request but refuses it, and logging in again will not help."],["What does TLS give a connection?","Privacy, integrity, and proof of who the server is, by means of its certificate."]],"Names and addresses":[["What does DNS do?","It looks up records for names, most often the IP address that belongs to a domain name."],["How do A and AAAA records differ?","An A record holds an IPv4 address. An AAAA record holds an IPv6 address."],["How many addresses does the block `192.168.1.0/24` contain?","256. The first 24 of 32 bits are fixed, which leaves 8 bits. In ordinary use, 254 of them can be given to hosts."],["What does ARP find out?","The hardware (MAC) address that belongs to an IPv4 address on the local network."],["What does the TTL of a DNS record say?","How many seconds a resolver may keep the answer before it has to ask again."]]})];function B(n,t={},...e){let i=document.createElement(n);for(let[s,r]of Object.entries(t))r==null||r===!1||(s.startsWith("on")?i.addEventListener(s.slice(2),r):s==="value"||s==="checked"||s==="disabled"?i[s]=r:i.setAttribute(s,r===!0?"":r));return i.append(...e.flat().filter(s=>s!=null&&s!==!1)),i}function fe(n,t={},...e){let i=document.createElementNS("http://www.w3.org/2000/svg",n);for(let[s,r]of Object.entries(t))r!=null&&i.setAttribute(s,r);return i.append(...e.flat().filter(s=>s!=null)),i}var Jt=n=>document.getElementById(n),Ws=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function yo({topic:n="",front:t="",back:e="",topics:i,button:s,onSave:r,extra:a=[]}){let o=(g,_,f)=>B("label",{class:"field"},B("span",{},_),f),l=B("datalist",{id:"topic-names"},...i.map(g=>B("option",{value:g.name}))),[c,h,d]=[B("input",{value:n,maxlength:Ve.name,list:"topic-names",autocomplete:"off",required:!0,placeholder:"For example, Graph theory"}),B("textarea",{rows:3,maxlength:Ve.field,required:!0,value:t}),B("textarea",{rows:4,maxlength:Ve.field,required:!0,value:e})],u=B("p",{class:"problem",role:"alert"}),m=B("form",{class:"card-form",onsubmit:async g=>{g.preventDefault(),u.textContent="";try{await r({topic:c.value,front:h.value,back:d.value})}catch(_){u.textContent=_.message}}},l,o("topic","Topic",c),o("front","Question",h),o("back","Answer",d),B("p",{class:"quiet"},"Put `code` between backticks, or a block between lines of three. **Two stars** make text strong."),u,B("div",{class:"row"},B("button",{class:"main"},s),...a));return m.addEventListener("keydown",g=>{g.key==="Enter"&&(g.ctrlKey||g.metaKey)&&(g.preventDefault(),m.requestSubmit())}),{form:m,clear(){h.value="",d.value="",h.focus()},focus:()=>(c.value?h:c).focus()}}function Ch(n,...t){let e=Jt("dialog");return e.replaceChildren(B("h2",{},n),...t),e.open||e.showModal(),()=>e.close()}function Xp(n,t,e,i){let s=Ch(n,B("p",{},t),B("div",{class:"row"},B("button",{type:"button",class:"main",onclick:()=>{s(),i()}},e),B("button",{type:"button",onclick:()=>s()},"Cancel")))}var dx=[["write","Write"],["paste","Paste"],["files","Files"],["decks","Starter decks"]],vo=n=>`${n.toLocaleString("en")} card${n===1?"":"s"}`;function qp(n,t="write",e=""){let i=B("div",{class:"way"}),s=dx.map(([c,h])=>B("button",{type:"button","data-way":c,onclick:()=>l(c)},h));function r(c,h){let d=n.state,{state:u,added:m,skipped:g}=Xr(n.state,c,h,Date.now()),_=g?` ${vo(g)} left out, because ${g===1?"it was":"they were"} already here or had a side missing.`:"";return m?(n.commit(u),n.toast(`${vo(m)} added.${_}`,"Undo",()=>{n.state===u?(n.commit(d),n.toast("Taken out again.")):n.toast("These cards can no longer be taken out together. Delete them from their topic.")}),!0):(n.toast(`No cards added.${_}`),!1)}function a(c,h){let d=[...new Set(h.cards.map(u=>u.topic))];c.replaceChildren(...h.cards.length?[B("p",{},B("strong",{},`${vo(h.cards.length)} found`),d.length>1?` in ${d.length} topics.`:` for ${d[0]}.`,h.skipped?` ${h.skipped} line${h.skipped===1?"":"s"} skipped, because a side was missing.`:""),B("ul",{class:"peek"},...h.cards.slice(0,3).map(u=>B("li",{},B("b",{},ms(u.front)),B("span",{},ms(u.back)))))]:[B("p",{},'No cards found yet. Put one card on each line: the question, then a tab, comma or " :: ", then the answer.')],...(h.problems??[]).slice(0,5).map(u=>B("p",{class:"problem"},u)))}let o={write(){let c=yo({topic:e,topics:n.state.topics,button:"Add card",onSave:h=>{r([h],[])&&c.clear()}});return queueMicrotask(c.focus),[c.form,B("p",{class:"quiet"},"Ctrl + Enter adds the card and starts the next one.")]},paste(){let[c,h,d]=[B("textarea",{rows:6,id:"paste-text",spellcheck:"false"}),B("input",{value:e,maxlength:80,placeholder:"For lines that do not name one"}),B("div",{class:"found","aria-live":"polite"})],u=null,m=B("button",{type:"button",class:"main",disabled:!0,onclick:()=>{try{r(u.cards,u.links)&&(c.value="",g())}catch(f){d.replaceChildren(B("p",{class:"problem"},f.message))}}},"Add these cards"),g=()=>{if(u=null,d.replaceChildren(),c.value.trim())try{u=Eh(c.value,h.value.trim()||void 0),a(d,u)}catch(f){d.replaceChildren(B("p",{class:"problem"},f.message))}m.disabled=!u?.cards.length},_;for(let f of[c,h])f.addEventListener("input",()=>{clearTimeout(_),_=setTimeout(g,200)});return[B("label",{class:"field"},B("span",{},"Text, CSV, TSV or an Anki export"),c),B("label",{class:"field"},B("span",{},"Topic"),h),d,B("div",{class:"row"},m)]},files(){let c=B("div",{class:"found","aria-live":"polite"}),h=B("button",{type:"button",class:"main",hidden:!0},"Add these cards");async function d(g){h.hidden=!0;try{let _=[...g].filter(p=>/\.(md|markdown|txt|csv|tsv)$/i.test(p.name)&&!/(^|\/)\./.test(p.webkitRelativePath||p.name));if(!_.length)throw new Error("None of those are text files. Skerry reads .md, .txt, .csv and .tsv.");if(_.length>Un.files)throw new Error(`That is ${_.length} files. Choose a folder with up to ${Un.files}.`);if(_.reduce((p,y)=>p+y.size,0)>Un.total)throw new Error("Those files are more than 20 MB together. Choose fewer.");c.replaceChildren(B("p",{},`Reading ${_.length} file${_.length===1?"":"s"}\u2026`));let f=Hp(await Promise.all(_.map(async p=>({name:p.webkitRelativePath||p.name,text:await p.text()}))));a(c,f),h.hidden=!f.cards.length,h.onclick=()=>{try{r(f.cards,f.links)&&(c.replaceChildren(),h.hidden=!0)}catch(p){c.replaceChildren(B("p",{class:"problem"},p.message))}}}catch(_){c.replaceChildren(B("p",{class:"problem"},_.message))}}let u=(g,_)=>{let f=B("input",{type:"file",class:"unseen",multiple:!0,..._,onchange:()=>{d(f.files),f.value=""}});return B("label",{class:"pick"},f,g)},m=B("div",{class:"drop",ondragover:g=>{g.preventDefault(),m.classList.add("over")},ondragleave:()=>m.classList.remove("over"),ondrop:g=>{g.preventDefault(),m.classList.remove("over"),d(g.dataTransfer.files)}},u("Choose files",{accept:".md,.markdown,.txt,.csv,.tsv",id:"files-in"}),u("Choose a folder",{webkitdirectory:!0,id:"folder-in"}),B("p",{class:"quiet"},"Or drop files here."));return[m,c,h,B("h3",{},"What Skerry can read"),B("p",{},"Obsidian notes: each note is a topic. Write cards as ",B("code",{},"Question :: Answer"),", or as a line starting with ",B("code",{},"Q:")," and one starting with ",B("code",{},"A:"),". Where one note links to another, the island gets a path between them."),B("p",{},'Anki: choose Export, then "Notes in Plain Text". Tables: CSV or TSV with a question, an answer, and a topic if you like.')]},decks:()=>Wp.map(c=>B("article",{class:"deck"},B("h3",{},c.name),B("p",{},c.about," ",[...new Set(c.cards.map(h=>h.topic))].join(", "),"."),B("button",{type:"button",onclick:()=>r(c.cards,c.links)},`Add ${vo(c.cards.length)}`)))};function l(c){for(let h of s)h.setAttribute("aria-pressed",String(h.dataset.way===c));i.replaceChildren(...o[c]())}return l(t),{title:"Add cards",content:[B("div",{class:"tabs",role:"group","aria-label":"Way to add cards"},...s),i]}}var Yp=(n,t)=>JSON.stringify({app:"skerry",version:1,saved:new Date(t).toISOString(),...n,cards:[...n.cards.values()]}),En=n=>{throw new Error(`This backup cannot be used: ${n}. Your island has not been changed.`)},Zr=(n,t,e)=>(Array.isArray(n)||En(`its list of ${t} is missing`),n.length>e&&En(`it has too many ${t}`),n),Jr=n=>typeof n=="string"&&/^[a-z0-9]{1,24}$/.test(n)?n:En("an identifier in it is not valid"),nn=(n,t=0,e=9e15)=>typeof n=="number"&&Number.isFinite(n)&&n>=t&&n<=e?n:En("a number in it is missing or out of range"),Ih=(n,t)=>typeof n=="string"&&n.trim()&&n.length<=t?n:En("a piece of text in it is missing or too long"),$p=n=>typeof n=="string"&&/^\d{4}-\d\d-\d\d$/.test(n)?n:En("a date in it is not valid"),fx=n=>n===null?null:{stability:nn(n?.stability,.001,1e5),difficulty:nn(n.difficulty,1,10),state:nn(n.state,1,3),due:nn(n.due),last:nn(n.last),reps:nn(n.reps),lapses:nn(n.lapses),days:nn(n.days,0,1e5),step:nn(n.step,0,20)};function Zp(n){n.length>1e8&&En("it is too large");let t;try{t=JSON.parse(n)}catch{En("it is not a complete JSON file")}t?.app!=="skerry"&&En("it was not made by Skerry"),t.version!==1&&En("it was made by a newer version of Skerry");let e=Zr(t.topics,"topics",Ve.topics).map(o=>({id:Jr(o?.id),name:Ih(o.name,Ve.name),made:nn(o.made),peak:nn(o.peak,0,6)})),i=new Set(e.map(o=>o.id));i.size!==e.length&&En("two topics share an identifier");let s=o=>i.has(o)?o:En("it mentions a topic that is not in it"),r=new Map(Zr(t.cards,"cards",Ve.cards).map(o=>[Jr(o?.id),{id:o.id,topic:s(o.topic),front:Ih(o.front,Ve.field),back:Ih(o.back,Ve.field),made:nn(o.made),best:nn(o.best),first:o.first===null?null:$p(o.first),sched:fx(o.sched)}])),a={perDay:Math.round(nn(t.settings?.perDay,0,500)),light:["clock","day","dusk","night"].includes(t.settings.light)?t.settings.light:"clock"};return{seed:Jr(t.seed),topics:e,cards:r,settings:a,links:Zr(t.links,"links",2e4).map(o=>[s(o?.[0]),s(o[1])]),log:Zr(t.log,"reviews",2e6).map(o=>[nn(o?.[0]),Jr(o[1]),nn(o[2],1,4),s(o[3]),nn(o[4],0,3)]),land:Zr(t.land,"tiles",2e5).map(o=>({t:s(o?.t),k:["rock","card","day"].includes(o.k)?o.k:En("a tile in it has no kind"),d:$p(o.d),...o.c!==void 0&&{c:Jr(o.c)},...o.near!==void 0&&{near:s(o.near)}}))}}var So=n=>n.toLocaleString("en"),Rn=(n,t)=>`${So(n)} ${t}${n===1?"":"s"}`,Ph=60;function Dh(n,t,e=()=>{}){let i=n.state.cards.get(t),s=n.state.topics.find(o=>o.id===i.topic),r=yo({topic:s.name,front:i.front,back:i.back,topics:n.state.topics,button:"Save card",onSave:o=>{n.commit(Ap(n.state,t,o,Date.now())),a(),n.toast("Card saved."),e()},extra:[B("button",{type:"button",onclick:()=>a()},"Cancel"),B("button",{type:"button",class:"away",onclick:()=>{let o=n.state,l=Tp(n.state,t);n.commit(l),a(),n.toast("Card deleted. Its ground stays.","Undo",()=>{n.state===l&&n.commit(o)}),e()}},"Delete card")]}),a=Ch("Edit card",r.form)}function Jp(n,t){let{state:e}=n,i=e.topics.find(p=>p.id===t);if(!i)return null;let s=n.view.topics.find(p=>p.id===t),r=($r(e).get(t)??[]).sort((p,y)=>$i(y)-$i(p)),a=ci(e,Date.now(),t).length,o=r.length?r.reduce((p,y)=>p+Math.min(y.best,60),0)/r.length:0,l=B("input",{class:"title-in",value:i.name,maxlength:80,"aria-label":"Topic name",onchange:()=>{try{n.commit(Ep(n.state,t,l.value))}catch(p){l.value=i.name,n.toast(p.message)}}}),c=e.topics.filter(p=>vh(e,t,p.id)),h=e.topics.filter(p=>p.id!==t&&!c.includes(p)),d=B("select",{"aria-label":"Link to another topic",onchange:()=>{d.value&&(n.commit(Sh(n.state,t,d.value)),n.openPanel("topic",t))}},B("option",{value:""},"Link to\u2026"),...h.map(p=>B("option",{value:p.id},p.name))),u=B("ul",{class:"cards"}),m=B("button",{type:"button",onclick:()=>_(u.children.length+Ph)},"Show more"),g=r,_=p=>{u.replaceChildren(...g.slice(0,p).map(y=>B("li",{},B("button",{type:"button","data-card":y.id,onclick:()=>Dh(n,y.id,()=>n.openPanel("topic",t))},B("span",{},ms(y.front,120)),B("em",{},y.sched?po[$i(y)]:"Not studied yet"))))),m.hidden=g.length<=p};_(Ph);let f=B("input",{type:"search",placeholder:"Find a card","aria-label":"Find a card",oninput:()=>{let p=f.value.toLowerCase();g=r.filter(y=>`${y.front}
${y.back}`.toLowerCase().includes(p)),_(Ph)}});return{title:l,content:[B("p",{class:"level"},B("strong",{},Hs[i.peak]),i.peak===0?". Study its first card to light it.":`. Its cards have been remembered over gaps of ${o<1?"less than a day":Rn(Math.round(o),"day")} on average.${i.peak<6?" Longer gaps make the light grow.":" This is as far as a light can reach."}`),B("p",{},`${Rn(r.length,"card")} and ${Rn(s?.tiles??0,"tile")} of land.`),B("div",{class:"row"},B("button",{type:"button",class:"main",disabled:!a,onclick:()=>n.startStudy(t)},a?`Study ${Rn(a,"card")}`:"Nothing due here today"),B("button",{type:"button",onclick:()=>n.openPanel("add","write",i.name)},"Add cards")),B("h3",{},"Paths"),c.length?B("ul",{class:"paths"},...c.map(p=>B("li",{},B("button",{type:"button",onclick:()=>n.openPanel("topic",p.id)},p.name),B("button",{type:"button",class:"away","aria-label":`Remove the path to ${p.name}`,onclick:()=>{n.commit(wp(n.state,t,p.id)),n.openPanel("topic",t)}},"Remove")))):B("p",{class:"quiet"},"Link this topic to one it builds on, and a path joins their lights."),h.length?d:null,B("h3",{},"Cards"),r.length>8?f:null,u,m]}}function px(n,t){let i=new Date(t-144e5),s=new Date(i.getFullYear(),i.getMonth(),i.getDate()-(i.getDay()+6)%7-133,12),r=[];for(let a=0;a<140;a++){let o=new Date(s.getFullYear(),s.getMonth(),s.getDate()+a,12);if(o>i&&hn(o.getTime())!==hn(t))break;let l=n.get(hn(o.getTime()))??0,c=`${o.toLocaleDateString("en-CA",{day:"numeric",month:"long"})}: ${l?Rn(l,"review"):"no reviews"}`;r.push(B("i",{class:l?`on n${Math.min(4,1+Math.floor(l/15))}`:"",title:c}))}return B("div",{class:"calendar",role:"img","aria-label":`The last 20 weeks. You studied on ${Rn(r.filter(a=>a.className).length,"day")}.`},...r)}function jp(n){let t=Date.now(),e=_o(n.state,t);if(!e.cards)return{title:"Logbook",content:[B("p",{},"Nothing to log yet. Add some cards and study them, and this page fills in."),B("button",{type:"button",class:"main",onclick:()=>n.openPanel("add")},"Add cards")]};let i=Math.max(1,...e.week),s=a=>a===0?"Today":a===1?"Tomorrow":new Date(t-4*36e5+a*864e5).toLocaleDateString("en-CA",{weekday:"long"}),r=(a,o,l)=>[B("dt",{},a),B("dd",{},o,l?B("small",{},l):null)];return{title:"Logbook",content:[B("dl",{class:"facts"},r("Due today",Rn(e.today,"card")),r("Studied so far",`${So(e.met)} of ${Rn(e.cards,"card")}`),r("Remembered right now",e.recalled===null?"Not known yet":`About ${Math.round(e.recalled*100)}%`,e.recalled===null?null:"An estimate from your answers, over the cards you have studied."),r("Right answers",e.right===null?"Not known yet":`${Math.round(e.right*100)}%`,e.right===null?"Shown after your first reviews of cards you had already learned.":`Of ${Rn(e.asked,"review")} in the last 30 days.`),r("Days studied",So(e.days.size))),B("h3",{},"The last 20 weeks"),px(e.days,t),B("h3",{},"Reviews coming up"),B("ul",{class:"week"},...e.week.map((a,o)=>B("li",{},B("span",{},s(o)),B("i",{style:`width:${(a/i*100).toFixed(1)}%`}),B("b",{},So(a))))),B("p",{class:"quiet"},"New cards are not counted here. If you miss a day, its reviews wait for you.")]}}function Kp(n){let{settings:t}=n.state,e=B("input",{type:"number",min:0,max:500,value:t.perDay,onchange:()=>{let o=Math.min(500,Math.max(0,Math.round(Number(e.value)||0)));e.value=o,n.commit(Mh(n.state,"perDay",o))}}),i=B("select",{onchange:()=>n.commit(Mh(n.state,"light",i.value))},...[["clock","Follows your clock"],["day","Day"],["dusk","Dusk"],["night","Night"]].map(([o,l])=>B("option",{value:o,selected:o===t.light},l))),s=()=>{let o=URL.createObjectURL(new Blob([Yp(n.state,Date.now())],{type:"application/json"}));B("a",{href:o,download:`skerry-${hn(Date.now())}.json`}).click(),setTimeout(()=>URL.revokeObjectURL(o),1e4),n.toast("Backup saved to your downloads.")},r=B("input",{type:"file",class:"unseen",accept:".json,application/json",id:"restore-in",onchange:async()=>{let[o]=r.files;if(o){try{let l=Zp(await o.text()),c=()=>{n.commit(l),n.toast("Island restored."),n.closePanel(),n.home()};n.state.cards.size?Xp("Replace your island?",`The backup holds ${Rn(l.cards.size,"card")} and ${Rn(l.land.length,"tile")}. It takes the place of the ${Rn(n.state.cards.size,"card")} and ${Rn(n.state.land.length,"tile")} here now, and that cannot be undone. Save a backup first if you want to keep them.`,"Replace my island",c):c()}catch(l){n.toast(l.message)}r.value=""}}}),a=[["Space","Show the answer"],["1 2 3 4","Again, Hard, Good, Easy"],["U","Undo the last answer"],["E","Edit this card"],["S","Start studying"],["C","Switch between island and chart"],["Esc","Close, or stop studying"]];return{title:"Settings",content:[B("label",{class:"field side"},B("span",{},"New cards a day"),e),B("label",{class:"field side"},B("span",{},"Light over the sea"),i),B("h3",{},"Backup"),B("p",{},"Your cards and island are kept in this browser and nowhere else. If you clear its data, they are gone, so save a backup now and then."),B("div",{class:"row"},B("button",{type:"button",onclick:s,id:"backup"},"Save a backup"),B("label",{class:"pick"},r,"Restore a backup")),B("h3",{},"Example"),B("p",{},"See how an island grows over 120 days. It is made up, and kept apart from yours."),B("button",{type:"button",onclick:()=>n.openExample()},"Open the example island"),B("h3",{},"Keys"),B("dl",{class:"keys"},...a.flatMap(([o,l])=>[B("dt",{},...o.split(" ").map(c=>B("kbd",{},c))),B("dd",{},l)]))]}}var Hn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ii={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Im=0,hu=1,Pm=2;var Ts=1,Dm=2,Sr=3,rs=0,on=1,Wn=2,zi=0,Mr=1,wa=2,uu=3,du=4,Lm=5;var Es=100,Nm=101,Fm=102,Um=103,Om=104,Bm=200,km=201,zm=202,Gm=203,fu=204,pu=205,Vm=206,Hm=207,Wm=208,Xm=209,qm=210,$m=211,Ym=212,Zm=213,Jm=214,Jo=0,jo=1,Ko=2,ar=3,Qo=4,tl=5,el=6,nl=7,wl=0,jm=1,Km=2,yi=0,mu=1,gu=2,_u=3,xu=4,yu=5,vu=6,Su=7;var Mu=300,Gi=301,as=302,Aa=303,Ta=304,il=1e3,di=1001,sl=1002,Pe=1003,Al=1004;var bu=1005;var We=1006,Qm=1007;var Rs=1008;var wn=1009,wu=1010,Au=1011,br=1012,Tl=1013,Ln=1014,Sn=1015,pn=1016,El=1017,Rl=1018,Cs=1020,Tu=35902,Eu=35899,Ru=1021,Cu=1022,si=1023,pi=1026,vi=1027,Cl=1028,Il=1029,Si=1030,Pl=1031;var Dl=1033,Ea=33776,Ra=33777,Ca=33778,Ia=33779,Ll=35840,Nl=35841,Fl=35842,Ul=35843,Ol=36196,Bl=37492,kl=37496,zl=37488,Gl=37489,Pa=37490,Vl=37491,Hl=37808,Wl=37809,Xl=37810,ql=37811,$l=37812,Yl=37813,Zl=37814,Jl=37815,jl=37816,Kl=37817,Ql=37818,tc=37819,ec=37820,nc=37821,ic=36492,sc=36494,rc=36495,ac=36283,oc=36284,Da=36285,lc=36286;var ra=2300,rl=2301,Yo=2302,eu=2303,nu=2400,iu=2401,su=2402;var tg=3200,La=3201;var Na=0,eg=1,Vi="",Pn="srgb",aa="srgb-linear",oa="linear",me="srgb";var Zo=7680;var ng=519,ig=512,sg=513,rg=514,Iu=515,ag=516,og=517,Pu=518,Du=519,lg=35044,Lu=35048;var Fa="300 es",Bn=2e3,or=2001;function mx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var gx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gx.Float16Array=Float16Array);function _x(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function la(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cg(){let n=la("canvas");return n.style.display="block",n}var Qp={},lr=null;function Nu(...n){let t="THREE."+n.shift();lr?lr("log",t,...n):console.log(t,...n)}function hg(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function zt(...n){n=hg(n);let t="THREE."+n.shift();if(lr)lr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function kt(...n){n=hg(n);let t="THREE."+n.shift();if(lr)lr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function fi(...n){let t=n.join(" ");t in Qp||(Qp[t]=!0,zt(...n))}function ug(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var dg={[Jo]:Jo,[Ko]:el,[Qo]:Qo,[ar]:tl,[jo]:jo,[el]:Ko,[nl]:nl,[tl]:ar},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tm=1234567,ia=Math.PI/180,cr=180/Math.PI;function wr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function Qt(n,t,e){return Math.max(t,Math.min(e,n))}function Fu(n,t){return(n%t+t)%t}function xx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function yx(n,t,e){return n!==t?(e-n)/(t-n):0}function sa(n,t,e){return(1-e)*n+e*t}function vx(n,t,e,i){return sa(n,t,1-Math.exp(-e*i))}function Sx(n,t=1){return t-Math.abs(Fu(n,t*2)-t)}function Mx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function bx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function wx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ax(n,t){return n+Math.random()*(t-n)}function Tx(n){return n*(.5-Math.random())}function Ex(n){n!==void 0&&(tm=n);let t=tm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rx(n){return n*ia}function Cx(n){return n*cr}function Ix(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Px(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Ua(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Dx(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),m=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*m,o*c);break;case"YXY":n.set(l*m,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*m,o*h,o*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Uu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Uu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function pg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Uu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var cc={DEG2RAD:ia,RAD2DEG:cr,generateUUID:wr,clamp:Qt,euclideanModulo:Fu,mapLinear:xx,inverseLerp:yx,lerp:sa,damp:vx,pingpong:Sx,smoothstep:Mx,smootherstep:bx,randInt:wx,randFloat:Ax,randFloatSpread:Tx,seededRandom:Ex,degToRad:Rx,radToDeg:Cx,isPowerOfTwo:Ix,ceilPowerOfTwo:Px,floorPowerOfTwo:Ua,setQuaternionFromProperEuler:Dx,normalize:pg,denormalize:fg},Et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==m||h!==g){let f=l*u+c*m+h*g+d*_;f<0&&(u=-u,m=-m,g=-g,_=-_,f=-f);let p=1-o;if(f<.9995){let y=Math.acos(f),S=Math.sin(y);p=Math.sin(p*y)/S,o=Math.sin(o*y)/S,l=l*p+u*o,c=c*p+m*o,h=h*p+g*o,d=d*p+_*o}else{l=l*p+u*o,c=c*p+m*o,h=h*p+g*o,d=d*p+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*m-c*u,t[e+1]=l*g+h*u+c*d-o*m,t[e+2]=c*g+h*m+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"YXZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"ZXY":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"ZYX":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"YZX":this._x=u*h*d+c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d-u*m*g;break;case"XZY":this._x=u*h*d-c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d+u*m*g;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>d){let m=2*Math.sqrt(1+i-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-i-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(em.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(em.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Lh.copy(this).projectOnVector(t),this.sub(Lh)}reflect(t){return this.sub(Lh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lh=new F,em=new an,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],m=i[5],g=i[8],_=s[0],f=s[3],p=s[6],y=s[1],S=s[4],v=s[7],A=s[2],T=s[5],x=s[8];return r[0]=a*_+o*y+l*A,r[3]=a*f+o*S+l*T,r[6]=a*p+o*v+l*x,r[1]=c*_+h*y+d*A,r[4]=c*f+h*S+d*T,r[7]=c*p+h*v+d*x,r[2]=u*_+m*y+g*A,r[5]=u*f+m*S+g*T,r[8]=u*p+m*v+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,m=c*r-a*l,g=e*d+i*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=m*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nh.makeScale(t,e)),this}rotate(t){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nh.makeRotation(-t)),this}translate(t,e){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nh=new Xt,nm=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),im=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lx(){let n={enabled:!0,workingColorSpace:aa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[aa]:{primaries:t,whitePoint:i,transfer:oa,toXYZ:nm,fromXYZ:im,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:t,whitePoint:i,transfer:me,toXYZ:nm,fromXYZ:im,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),n}var ae=Lx();function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xs,al=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Xs===void 0&&(Xs=la("canvas")),Xs.width=t.width,Xs.height=t.height;let s=Xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Xs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=la("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Fi(e[i]/255)*255):e[i]=Fi(e[i]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nx=0,hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fh(s[a].image)):r.push(Fh(s[a]))}else r=Fh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Fh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?al.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Fx=0,Uh=new F,bn=class n extends ei{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=di,s=di,r=We,a=Rs,o=si,l=wn,c=n.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=wr(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uh).x}get height(){return this.source.getSize(Uh).y}get depth(){return this.source.getSize(Uh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case il:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case il:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Mu;bn.DEFAULT_ANISOTROPY=1;var ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Qt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],g=l[9],_=l[2],f=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(m+1)/2,A=(p+1)/2,T=(h+u)/4,x=(d+_)/4,w=(g+f)/4;return S>v&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=x/i):v>A?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=w/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=w/r),this.set(i,s,r,e),this}let y=Math.sqrt((f-g)*(f-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(d-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ol=class extends ei{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends ol{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ca=class extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ll=class extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var le=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,d,u,m,g,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,m,g,_,f)}set(t,e,i,s,r,a,o,l,c,h,d,u,m,g,_,f){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=m,p[7]=g,p[11]=_,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),a=1/qs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,m=l*d,g=c*h,_=c*d;e[0]=u+_*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,m=l*d,g=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,m=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-m,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,m=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+g,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,m=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ux,t,Ox)}lookAt(t,e,i){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Zi.crossVectors(i,Cn),Zi.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Zi.crossVectors(i,Cn)),Zi.normalize(),Mo.crossVectors(Cn,Zi),s[0]=Zi.x,s[4]=Mo.x,s[8]=Cn.x,s[1]=Zi.y,s[5]=Mo.y,s[9]=Cn.y,s[2]=Zi.z,s[6]=Mo.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],m=i[13],g=i[2],_=i[6],f=i[10],p=i[14],y=i[3],S=i[7],v=i[11],A=i[15],T=s[0],x=s[4],w=s[8],C=s[12],R=s[1],N=s[5],O=s[9],D=s[13],L=s[2],k=s[6],W=s[10],H=s[14],K=s[3],q=s[7],$=s[11],st=s[15];return r[0]=a*T+o*R+l*L+c*K,r[4]=a*x+o*N+l*k+c*q,r[8]=a*w+o*O+l*W+c*$,r[12]=a*C+o*D+l*H+c*st,r[1]=h*T+d*R+u*L+m*K,r[5]=h*x+d*N+u*k+m*q,r[9]=h*w+d*O+u*W+m*$,r[13]=h*C+d*D+u*H+m*st,r[2]=g*T+_*R+f*L+p*K,r[6]=g*x+_*N+f*k+p*q,r[10]=g*w+_*O+f*W+p*$,r[14]=g*C+_*D+f*H+p*st,r[3]=y*T+S*R+v*L+A*K,r[7]=y*x+S*N+v*k+A*q,r[11]=y*w+S*O+v*W+A*$,r[15]=y*C+S*D+v*H+A*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],g=t[3],_=t[7],f=t[11],p=t[15],y=l*m-c*u,S=o*m-c*d,v=o*u-l*d,A=a*m-c*h,T=a*u-l*h,x=a*d-o*h;return e*(_*y-f*S+p*v)-i*(g*y-f*A+p*T)+s*(g*S-_*A+p*x)-r*(g*v-_*T+f*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],g=t[12],_=t[13],f=t[14],p=t[15],y=e*o-i*a,S=e*l-s*a,v=e*c-r*a,A=i*l-s*o,T=i*c-r*o,x=s*c-r*l,w=h*_-d*g,C=h*f-u*g,R=h*p-m*g,N=d*f-u*_,O=d*p-m*_,D=u*p-m*f,L=y*D-S*O+v*N+A*R-T*C+x*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/L;return t[0]=(o*D-l*O+c*N)*k,t[1]=(s*O-i*D-r*N)*k,t[2]=(_*x-f*T+p*A)*k,t[3]=(u*T-d*x-m*A)*k,t[4]=(l*R-a*D-c*C)*k,t[5]=(e*D-s*R+r*C)*k,t[6]=(f*v-g*x-p*S)*k,t[7]=(h*x-u*v+m*S)*k,t[8]=(a*O-o*R+c*w)*k,t[9]=(i*R-e*O-r*w)*k,t[10]=(g*T-_*v+p*y)*k,t[11]=(d*v-h*T-m*y)*k,t[12]=(o*C-a*N-l*w)*k,t[13]=(e*N-i*C+s*w)*k,t[14]=(_*S-g*A-f*y)*k,t[15]=(h*A-d*S+u*y)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,m=r*h,g=r*d,_=a*h,f=a*d,p=o*d,y=l*c,S=l*h,v=l*d,A=i.x,T=i.y,x=i.z;return s[0]=(1-(_+p))*A,s[1]=(m+v)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(m-v)*T,s[5]=(1-(u+p))*T,s[6]=(f+y)*T,s[7]=0,s[8]=(g+S)*x,s[9]=(f-y)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=qs.set(s[0],s[1],s[2]).length(),o=qs.set(s[4],s[5],s[6]).length(),l=qs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);let c=1/a,h=1/o,d=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=d,jn.elements[9]*=d,jn.elements[10]*=d,e.setFromRotationMatrix(jn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Bn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),m=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Bn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===or)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Bn,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),m=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Bn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===or)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},qs=new F,jn=new le,Ux=new F(0,0,0),Ox=new F(1,1,1),Zi=new F,Mo=new F,Cn=new F,sm=new le,rm=new an,mi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rm.setFromEuler(this),this.setFromQuaternion(rm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bx=0,am=new F,$s=new an,Ri=new le,bo=new F,jr=new F,kx=new F,zx=new an,om=new F(1,0,0),lm=new F(0,1,0),cm=new F(0,0,1),hm={type:"added"},Gx={type:"removed"},Ys={type:"childadded",child:null},Oh={type:"childremoved",child:null},Bh=!0,kh=!0,fn=class n extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new mi,i=new an,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Xt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Bh,this.matrixWorldAutoUpdate=kh,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(om,t)}rotateY(t){return this.rotateOnAxis(lm,t)}rotateZ(t){return this.rotateOnAxis(cm,t)}translateOnAxis(t,e){return am.copy(t).applyQuaternion(this.quaternion),this.position.add(am.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(om,t)}translateY(t){return this.translateOnAxis(lm,t)}translateZ(t){return this.translateOnAxis(cm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?bo.copy(t):bo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(jr,bo,this.up):Ri.lookAt(bo,jr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Ri),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hm),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gx),Oh.child=t,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hm),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,t,kx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,zx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kh=t}};fn.DEFAULT_UP=new F(0,1,0);var Ni=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vx={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let f=e.getJointPose(_,i),p=this._getHandJoint(c,_);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&u>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ni;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},mg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},gs={h:0,s:0,l:0};function zh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Dt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=Fu(t,1),e=Qt(e,0,1),i=Qt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=zh(a,r,t+1/3),this.g=zh(a,r,t),this.b=zh(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Pn){function i(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pn){let i=mg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pn){return ae.workingToColorSpace(dn.copy(this),t),Math.round(Qt(dn.r*255,0,255))*65536+Math.round(Qt(dn.g*255,0,255))*256+Math.round(Qt(dn.b*255,0,255))}getHexString(t=Pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(dn.copy(this),e);let i=dn.r,s=dn.g,r=dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Pn){ae.workingToColorSpace(dn.copy(this),t);let e=dn.r,i=dn.g,s=dn.b;return t!==Pn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(gs),Kn.s===0&&(Kn.h=gs.h),gs.s===0&&(gs.h=Kn.h);let i=sa(Kn.h,gs.h,e),s=sa(Kn.s,gs.s,e),r=sa(Kn.l,gs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Dt;Dt.NAMES=mg;var ha=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ui=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new F,Ci=new F,Gh=new F,Ii=new F,Zs=new F,Js=new F,um=new F,Vh=new F,Hh=new F,Wh=new F,Xh=new ye,qh=new ye,$h=new ye,ua=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Qn.subVectors(s,e),Ci.subVectors(i,e),Gh.subVectors(t,e);let a=Qn.dot(Qn),o=Qn.dot(Ci),l=Qn.dot(Gh),c=Ci.dot(Ci),h=Ci.dot(Gh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,m=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Xh.setScalar(0),qh.setScalar(0),$h.setScalar(0),Xh.fromBufferAttribute(t,e),qh.fromBufferAttribute(t,i),$h.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Xh,r.x),a.addScaledVector(qh,r.y),a.addScaledVector($h,r.z),a}static isFrontFacing(t,e,i,s){return Qn.subVectors(i,e),Ci.subVectors(t,e),Qn.cross(Ci).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Qn.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Zs.subVectors(s,i),Js.subVectors(r,i),Vh.subVectors(t,i);let l=Zs.dot(Vh),c=Js.dot(Vh);if(l<=0&&c<=0)return e.copy(i);Hh.subVectors(t,s);let h=Zs.dot(Hh),d=Js.dot(Hh);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Zs,a);Wh.subVectors(t,r);let m=Zs.dot(Wh),g=Js.dot(Wh);if(g>=0&&m<=g)return e.copy(r);let _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Js,o);let f=h*g-m*d;if(f<=0&&d-h>=0&&m-g>=0)return um.subVectors(r,s),o=(d-h)/(d-h+(m-g)),e.copy(s).addScaledVector(um,o);let p=1/(f+_+u);return a=_*p,o=u*p,e.copy(i).addScaledVector(Zs,a).addScaledVector(Js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wo.copy(i.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Kr),Ao.subVectors(this.max,Kr),js.subVectors(t.a,Kr),Ks.subVectors(t.b,Kr),Qs.subVectors(t.c,Kr),!Yh(Hx,js,Ks,Qs,Ao)))return!1;Ji.subVectors(Ks,js),ji.subVectors(Qs,Ks),_s.subVectors(js,Qs);let e=[0,-Ji.z,Ji.y,0,-ji.z,ji.y,0,-_s.z,_s.y,Ji.z,0,-Ji.x,ji.z,0,-ji.x,_s.z,0,-_s.x,-Ji.y,Ji.x,0,-ji.y,ji.x,0,-_s.y,_s.x,0];return Yh(e,js,Ks,Qs,Ao)?(To.crossVectors(Ji,ji),e=[To.x,To.y,To.z],Yh(e,js,Ks,Qs,Ao)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pi=[new F,new F,new F,new F,new F,new F,new F,new F],ti=new F,wo=new gi,js=new F,Ks=new F,Qs=new F,Ji=new F,ji=new F,_s=new F,Kr=new F,Ao=new F,To=new F,xs=new F,Hx=[1,0,0,0,1,0,0,0,1];function Yh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xs.fromArray(n,r);let o=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=t.dot(xs),c=e.dot(xs),h=i.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var He=new F,Eo=new Et,Wx=0,Ue=class extends ei{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=lg,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=t!==void 0?Uu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Eo.fromBufferAttribute(this,e),Eo.applyMatrix3(t),this.setXY(e,Eo.x,Eo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pg(t,this.array)}};var fr=class extends Ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var pr=class extends Ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ie=class extends Ue{constructor(t,e,i){super(new Float32Array(t),e,i)}},Xx=new gi,Qr=new F,Zh=new F,Qi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Xx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qr.subVectors(t,this.center);let e=Qr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Qr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qr.copy(t.center).add(Zh)),this.expandByPoint(Qr.copy(t.center).sub(Zh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qx=0,On=new le,Jh=new fn,tr=new F,In=new gi,ta=new gi,hi=new F,Ro=new F,Co=new F,tn=class n extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mx(t)?pr:fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,i){return On.makeTranslation(t,e,i),this.applyMatrix4(On),this}scale(t,e,i){return On.makeScale(t,e,i),this.applyMatrix4(On),this}lookAt(t){return Jh.lookAt(t),Jh.updateMatrix(),this.applyMatrix4(Jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ie(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Ro.addVectors(this.boundingBox.min,In.min),Co.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Ro),this.boundingBox.expandByPoint(Co)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ta.setFromBufferAttribute(o),this.morphTargetsRelative?(Ro.addVectors(In.min,ta.min),Co.addVectors(In.max,ta.max),In.expandByPoint(Ro),In.expandByPoint(Co)):(In.expandByPoint(ta.min),In.expandByPoint(ta.max))}In.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)hi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(hi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hi.fromBufferAttribute(o,c),l&&(tr.fromBufferAttribute(t,c),hi.add(tr)),s=Math.max(s,i.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ue(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new F,l[C]=new F;let h=new F,d=new F,u=new F,m=new Et,g=new Et,_=new Et,f=new F,p=new F;function y(C,R,N){c[C]=c[R]=c[N]=1,h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,N),m.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,N),d.sub(h),u.sub(h),g.sub(m),_.sub(m);let O=1/(g.x*_.y-_.x*g.y);isFinite(O)&&(f.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(O),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(O),o[C].add(f),o[R].add(f),o[N].add(f),l[C].add(p),l[R].add(p),l[N].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,R=S.length;C<R;++C){let N=S[C],O=N.start,D=N.count;for(let L=O,k=Math.min(t.count,O+D);L<k;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new F,A=new F,T=new F,x=new F;function w(C){T.fromBufferAttribute(s,C),x.copy(T);let R=o[C];v.copy(R),v.sub(T.multiplyScalar(T.dot(R))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),A.crossVectors(x,R);let O=A.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,O)}for(let C=0,R=i.count;C<R;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let u=0,m=t.count;u<m;u+=3){let g=t.getX(u+0),_=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),m=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[m++]}return new Ue(u,h,d)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],m=t(u,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var jh=new F,$x=new F,Yx=new Xt,sn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=jh.subVectors(i,e).cross($x.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(jh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Yx.getNormalMatrix(t),s=this.coplanarPoint(jh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zx=0,Oi=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=Mr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=pu,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ng,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zo,this.stencilZFail=Zo,this.stencilZPass=Zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new sn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Et().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Di=new F,Kh=new F,Io=new F,Po=new F,Ss=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Kh.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),Po.copy(this.origin).sub(Kh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Io),o=Po.dot(this.direction),l=-Po.dot(Io),c=Po.lengthSq(),h=Math.abs(1-a*a),d,u,m,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,m=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Kh).addScaledVector(Io,u),m}intersectSphere(t,e){if(t.radius<0)return null;Di.subVectors(t.center,this.origin);let i=Di.dot(this.direction),s=Di.dot(Di)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,m=t.z-a.z,g=e.x-a.x,_=e.y-a.y,f=e.z-a.z,p=i.x-a.x,y=i.y-a.y,S=i.z-a.z,v=Math.abs(l),A=Math.abs(c),T=Math.abs(h),x,w,C,R,N,O,D,L,k,W,H,K;if(v>=A&&v>=T?(C=l,O=d,k=g,K=p,l>=0?(x=c,w=h,R=u,N=m,D=_,L=f,W=y,H=S):(x=h,w=c,R=m,N=u,D=f,L=_,W=S,H=y)):A>=T?(C=c,O=u,k=_,K=y,c>=0?(x=h,w=l,R=m,N=d,D=f,L=g,W=S,H=p):(x=l,w=h,R=d,N=m,D=g,L=f,W=p,H=S)):(C=h,O=m,k=f,K=S,h>=0?(x=l,w=c,R=d,N=u,D=g,L=_,W=p,H=y):(x=c,w=l,R=u,N=d,D=_,L=g,W=y,H=p)),C===0)return null;let q=x/C,$=w/C,st=1/C,Mt=R-q*O,ee=N-$*O,j=D-q*k,pt=L-$*k,bt=W-q*K,Nt=H-$*K,mt=bt*pt-Nt*j,$t=Mt*Nt-ee*bt,Oe=j*ee-pt*Mt;if(s){if(mt<0||$t<0||Oe<0)return null}else if((mt<0||$t<0||Oe<0)&&(mt>0||$t>0||Oe>0))return null;let Q=mt+$t+Oe;if(Q===0)return null;let Lt=st*(mt*O+$t*k+Oe*K);return(Q>0?Lt<0:Lt>0)?null:this.at(Lt/Q,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cl=class extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},dm=new le,ys=new Ss,Do=new Qi,fm=new F,Lo=new F,No=new F,Fo=new F,pm=new F,mm=new F,gm=new F,Uo=new Et,Oo=new Et,Bo=new Et,Qh=new ye,ko=new ye,_m=new F,zo=new F,Ne=class extends fn{constructor(t=new tn,e=new cl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ko.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Qh.fromBufferAttribute(a[c],e),o?ko.addScaledVector(Qh,d):ko.addScaledVector(Qh.sub(i),d))}i.add(ko)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(r),ys.copy(t.ray).recast(t.near),!(Do.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Do,fm)===null||ys.origin.distanceToSquared(fm)>(t.far-t.near)**2))&&(dm.copy(r).invert(),ys.copy(t.ray).applyMatrix4(dm),!(i.boundingBox!==null&&ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let f=u[g],p=a[f.materialIndex],y=Math.max(f.start,m.start),S=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let v=y,A=S;v<A;v+=3){let T=o.getX(v),x=o.getX(v+1),w=o.getX(v+2);s=Go(this,p,t,i,c,h,d,T,x,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let f=g,p=_;f<p;f+=3){let y=o.getX(f),S=o.getX(f+1),v=o.getX(f+2);s=Go(this,a,t,i,c,h,d,y,S,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let f=u[g],p=a[f.materialIndex],y=Math.max(f.start,m.start),S=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let v=y,A=S;v<A;v+=3){let T=v,x=v+1,w=v+2;s=Go(this,p,t,i,c,h,d,T,x,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let f=g,p=_;f<p;f+=3){let y=f,S=f+1,v=f+2;s=Go(this,a,t,i,c,h,d,y,S,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Jx(n,t,e,i,s,r,a,o){let l;if(t.side===on?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===rs,o),l===null)return null;zo.copy(o),zo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(zo);return c<e.near||c>e.far?null:{distance:c,point:zo.clone(),object:n}}function Go(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Lo),n.getVertexAttribute("position",l,No),n.getVertexAttribute("position",c,Fo);let h=Jx(n,t,e,i,Lo,No,Fo,_m);if(h){let d=new F;ua.getBarycoord(_m,Lo,No,Fo,d),s&&(n.getVertexAttribute("uv",o,Uo),n.getVertexAttribute("uv",l,Oo),n.getVertexAttribute("uv",c,Bo),h.uv=new Et().addScaledVector(Uo,d.x).addScaledVector(Oo,d.y).addScaledVector(Bo,d.z)),r&&(n.getVertexAttribute("uv1",o,Uo),n.getVertexAttribute("uv1",l,Oo),n.getVertexAttribute("uv1",c,Bo),h.uv1=new Et().addScaledVector(Uo,d.x).addScaledVector(Oo,d.y).addScaledVector(Bo,d.z)),a&&(n.getVertexAttribute("normal",o,pm),n.getVertexAttribute("normal",l,mm),n.getVertexAttribute("normal",c,gm),h.normal=new F().addScaledVector(pm,d.x).addScaledVector(mm,d.y).addScaledVector(gm,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};ua.getNormal(Lo,No,Fo,u.normal),h.face=u,h.barycoord=d}return h}var Ms=class extends bn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Pe,h=Pe,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class extends Ue{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},er=new le,xm=new le,Vo=[],ym=new gi,jx=new le,ea=new Ne,na=new Qi,zn=class extends Ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,jx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,er),ym.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(ym)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,er),na.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(i),t.ray.intersectsSphere(na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),xm.multiplyMatrices(i,er),ea.matrixWorld=xm,ea.raycast(t,Vo);for(let a=0,o=Vo.length;a<o;a++){let l=Vo[a];l.instanceId=r,l.object=this,e.push(l)}Vo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ms(new Float32Array(s*this.count),s,this.count,Cl,Sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vs=new Qi,Kx=new Et(.5,.5),Ho=new F,ts=class{constructor(t=new sn,e=new sn,i=new sn,s=new sn,r=new sn,a=new sn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],m=r[7],g=r[8],_=r[9],f=r[10],p=r[11],y=r[12],S=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-a,m-h,p-g,A-y).normalize(),s[1].setComponents(c+a,m+h,p+g,A+y).normalize(),s[2].setComponents(c+o,m+d,p+_,A+S).normalize(),s[3].setComponents(c-o,m-d,p-_,A-S).normalize(),i)s[4].setComponents(l,u,f,v).normalize(),s[5].setComponents(c-l,m-u,p-f,A-v).normalize();else if(s[4].setComponents(c-l,m-u,p-f,A-v).normalize(),e===Bn)s[5].setComponents(c+l,m+u,p+f,A+v).normalize();else if(e===or)s[5].setComponents(l,u,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=Kx.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ho.x=s.normal.x>0?t.max.x:t.min.x,Ho.y=s.normal.y>0?t.max.y:t.min.y,Ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vm=new le,hl=class n{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];vm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ts),i[s].setFromProjectionMatrix(vm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ts),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var da=class extends bn{constructor(t=[],e=Gi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ni=class extends bn{constructor(t,e,i=Ln,s,r,a,o=Pe,l=Pe,c,h=pi,d=1){if(h!==pi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fa=class extends ni{constructor(t,e=Ln,i=Gi,s,r,a=Pe,o=Pe,l,c=pi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pa=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_i=class n extends tn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,m=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(d,2));function g(_,f,p,y,S,v,A,T,x,w,C){let R=v/x,N=A/w,O=v/2,D=A/2,L=T/2,k=x+1,W=w+1,H=0,K=0,q=new F;for(let $=0;$<W;$++){let st=$*N-D;for(let Mt=0;Mt<k;Mt++){let ee=Mt*R-O;q[_]=ee*y,q[f]=st*S,q[p]=L,c.push(q.x,q.y,q.z),q[_]=0,q[f]=0,q[p]=T>0?1:-1,h.push(q.x,q.y,q.z),d.push(Mt/x),d.push(1-$/w),H+=1}}for(let $=0;$<w;$++)for(let st=0;st<x;st++){let Mt=u+st+k*$,ee=u+st+k*($+1),j=u+(st+1)+k*($+1),pt=u+(st+1)+k*$;l.push(Mt,ee,pt),l.push(ee,j,pt),K+=6}o.addGroup(m,K,C),m+=K,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var bs=class n extends tn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],m=[],g=0,_=[],f=i/2,p=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ie(d,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(m,2));function y(){let v=new F,A=new F,T=0,x=(e-t)/i;for(let w=0;w<=r;w++){let C=[],R=w/r,N=R*(e-t)+t;for(let O=0;O<=s;O++){let D=O/s,L=D*l+o,k=Math.sin(L),W=Math.cos(L);A.x=N*k,A.y=-R*i+f,A.z=N*W,d.push(A.x,A.y,A.z),v.set(k,x,W).normalize(),u.push(v.x,v.y,v.z),m.push(D,1-R),C.push(g++)}_.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){let R=_[C][w],N=_[C+1][w],O=_[C+1][w+1],D=_[C][w+1];(t>0||C!==0)&&(h.push(R,N,D),T+=3),(e>0||C!==r-1)&&(h.push(N,O,D),T+=3)}c.addGroup(p,T,0),p+=T}function S(v){let A=g,T=new Et,x=new F,w=0,C=v===!0?t:e,R=v===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,f*R,0),u.push(0,R,0),m.push(.5,.5),g++;let N=g;for(let O=0;O<=s;O++){let L=O/s*l+o,k=Math.cos(L),W=Math.sin(L);x.x=C*W,x.y=f*R,x.z=C*k,d.push(x.x,x.y,x.z),u.push(0,R,0),T.x=k*.5+.5,T.y=W*.5*R+.5,m.push(T.x,T.y),g++}for(let O=0;O<s;O++){let D=A+O,L=N+O;v===!0?h.push(L,L+1,D):h.push(L+1,L,D),w+=3}c.addGroup(p,w,v===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bi=class n extends bs{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ul=class n extends tn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(r.slice(),3)),this.setAttribute("uv",new Ie(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let S=new F,v=new F,A=new F;for(let T=0;T<e.length;T+=3)m(e[T+0],S),m(e[T+1],v),m(e[T+2],A),l(S,v,A,y)}function l(y,S,v,A){let T=A+1,x=[];for(let w=0;w<=T;w++){x[w]=[];let C=y.clone().lerp(v,w/T),R=S.clone().lerp(v,w/T),N=T-w;for(let O=0;O<=N;O++)O===0&&w===T?x[w][O]=C:x[w][O]=C.clone().lerp(R,O/N)}for(let w=0;w<T;w++)for(let C=0;C<2*(T-w)-1;C++){let R=Math.floor(C/2);C%2===0?(u(x[w][R+1]),u(x[w+1][R]),u(x[w][R])):(u(x[w][R+1]),u(x[w+1][R+1]),u(x[w+1][R]))}}function c(y){let S=new F;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(y),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let y=new F;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let v=f(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;a.push(v,1-A)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){let S=a[y+0],v=a[y+2],A=a[y+4],T=Math.max(S,v,A),x=Math.min(S,v,A);T>.9&&x<.1&&(S<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function m(y,S){let v=y*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function g(){let y=new F,S=new F,v=new F,A=new F,T=new Et,x=new Et,w=new Et;for(let C=0,R=0;C<r.length;C+=9,R+=6){y.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),T.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),A.copy(y).add(S).add(v).divideScalar(3);let N=f(A);_(T,R+0,y,N),_(x,R+2,S,N),_(w,R+4,v,N)}}function _(y,S,v,A){A<0&&y.x===1&&(a[S]=y.x-1),v.x===0&&v.z===0&&(a[S]=A/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var ma=class n extends ul{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ki=class n extends tn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,m=[],g=[],_=[],f=[];for(let p=0;p<h;p++){let y=p*u-a;for(let S=0;S<c;S++){let v=S*d-r;g.push(v,-y,0),_.push(0,0,1),f.push(S/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let S=y+c*p,v=y+c*(p+1),A=y+1+c*(p+1),T=y+1+c*p;m.push(S,v,T),m.push(v,A,T)}this.setIndex(m),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(_,3)),this.setAttribute("uv",new Ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var xi=class n extends tn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new F,u=new F,m=[],g=[],_=[],f=[];for(let p=0;p<=i;p++){let y=[],S=p/i,v=a+S*o,A=t*Math.cos(v),T=Math.sqrt(t*t-A*A),x=0;p===0&&a===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let C=w/e,R=s+C*r;d.x=-T*Math.cos(R),d.y=A,d.z=T*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),f.push(C+x,1-S),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let S=h[p][y+1],v=h[p][y],A=h[p+1][y],T=h[p+1][y+1];(p!==0||a>0)&&m.push(S,v,T),(p!==i-1||l<Math.PI)&&m.push(v,A,T)}this.setIndex(m),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(_,3)),this.setAttribute("uv",new Ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mr=class n extends tn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new F,m=new F,g=new F;for(let _=0;_<=i;_++){let f=a+_/i*o;for(let p=0;p<=s;p++){let y=p/s*r;m.x=(t+e*Math.cos(f))*Math.cos(y),m.y=(t+e*Math.cos(f))*Math.sin(y),m.z=e*Math.sin(f),c.push(m.x,m.y,m.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),g.subVectors(m,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let f=1;f<=s;f++){let p=(s+1)*_+f-1,y=(s+1)*(_-1)+f-1,S=(s+1)*(_-1)+f,v=(s+1)*_+f;l.push(p,y,v),l.push(y,S,v)}this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Is(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Sm(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Sm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function mn(n){let t={};for(let e=0;e<n.length;e++){let i=Is(n[e]);for(let s in i)t[s]=i[s]}return t}function Sm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ou(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var gg={clone:Is,merge:mn},ty=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ey=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ty,this.fragmentShader=ey,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=Qx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Dt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new le().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},gr=class extends Gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vn=class extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ga=class extends Oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=wl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},es=class extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dl=class extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function nr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Wo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ns=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fl=class extends ns{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case iu:r=t,o=2*e-i;break;case su:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case iu:a=t,l=2*i-e;break;case su:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),_=g*g,f=_*g,p=-u*f+2*u*_-u*g,y=(1+u)*f+(-1.5-2*u)*_+(-.5+u)*g+1,S=(-1-m)*f+(1.5+m)*_+.5*g,v=m*f-m*_;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+y*a[c+A]+S*a[l+A]+v*a[d+A];return r}},pl=class extends ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},ml=class extends ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gl=class extends ns{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(s-e),_=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*g;return r}let u=o*2,m=t-1;for(let g=0;g!==o;++g){let _=a[c+g],f=a[l+g],p=m*u+g*2,y=d[p],S=d[p+1],v=t*u+g*2,A=h[v],T=h[v+1],x=iy(i,e,y,A,s);r[g]=_g(x,_,S,T,f)}return r}};function _g(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function ny(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function iy(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=_g(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=ny(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Dn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=nr(e,this.TimeBufferType),this.values=nr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:nr(t.times,Array),values:nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Wo(t.settings)&&(i.settings={inTangents:nr(t.settings.inTangents,Array),outTangents:nr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ra:e=this.InterpolantFactoryMethodDiscrete;break;case rl:e=this.InterpolantFactoryMethodLinear;break;case Yo:e=this.InterpolantFactoryMethodSmooth;break;case eu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return Yo;case this.InterpolantFactoryMethodBezier:return eu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Wo(this.settings)&&(Mm(this.settings.inTangents,t),Mm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Wo(this.settings)&&(bm(this.settings.inTangents,t),bm(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_x(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Yo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,m=d+i;for(let g=0;g!==i;++g){let _=e[d+g];if(_!==e[u+g]||_!==e[m+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let m=0;m!==i;++m)e[u+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function bm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=rl;var is=class extends Dn{constructor(t,e,i){super(t,e,i)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=ra;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};_l.prototype.ValueTypeName="color";var xl=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};xl.prototype.ValueTypeName="number";var yl=class extends ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)an.slerpFlat(r,0,a,c-o,a,c,l);return r}},_a=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Dn{constructor(t,e,i){super(t,e,i)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=ra;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};vl.prototype.ValueTypeName="vector";var Sl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xg=new Sl,Ml=class{constructor(t){this.manager=t!==void 0?t:xg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=class extends fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xa=class extends _r{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},tu=new le,wm=new F,Am=new F,ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wm.setFromMatrixPosition(t.matrixWorld),e.position.copy(wm),Am.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Am),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){tu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(tu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===or||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(tu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xo=new F,qo=new an,ui=new F,va=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xo,qo,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,qo,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Xo,qo,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,qo,ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ki=new F,Tm=new Et,Em=new Et,rn=class extends va{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Tm,Em),e.subVectors(Em,Tm)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ia*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ru=class extends ya{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}},Sa=class extends _r{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ru}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ws=class extends va{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},au=class extends ya{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ma=class extends _r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new au}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ir=-90,sr=1,xr=class extends fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(ir,sr,t,e);s.layers=this.layers,this.add(s);let r=new rn(ir,sr,t,e);r.layers=this.layers,this.add(r);let a=new rn(ir,sr,t,e);a.layers=this.layers,this.add(a);let o=new rn(ir,sr,t,e);o.layers=this.layers,this.add(o);let l=new rn(ir,sr,t,e);l.layers=this.layers,this.add(l);let c=new rn(ir,sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},bl=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Bu="\\[\\]\\.:\\/",sy=new RegExp("["+Bu+"]","g"),ku="[^"+Bu+"]",ry="[^"+Bu.replace("\\.","")+"]",ay=/((?:WC+[\/:])*)/.source.replace("WC",ku),oy=/(WCOD+)?/.source.replace("WCOD",ry),ly=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),cy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),hy=new RegExp("^"+ay+oy+ly+cy+"$"),uy=["material","materials","bones","map"],$o=["__proto__","constructor","prototype"],ou=class{constructor(t,e,i){let s=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sy,"")}static parseTrackName(t){let e=hy.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);uy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if($o.includes(i)||$o.includes(e.objectIndex)||$o.includes(s)||$o.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=ou;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TT=new Float32Array(1);var Rm=new le,As=class{constructor(t,e,i=0,s=1/0){this.ray=new Ss(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rm),this}intersectObject(t,e=!0,i=[]){return lu(t,this,i,e),i.sort(Cm),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)lu(t[s],this,i,e);return i.sort(Cm),i}};function Cm(n,t){return n.distance-t.distance}function lu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)lu(r[a],t,e,!0)}}var yr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var cu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var ba=class extends ei{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},Li=dy();function dy(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function fy(n){Math.abs(n)>65504&&zt("DataUtils.toHalfFloat(): Value out of range."),n=Qt(n,-65504,65504),Li.floatView[0]=n;let t=Li.uint32View[0],e=t>>23&511;return Li.baseTable[e]+((t&8388607)>>Li.shiftTable[e])}function py(n){let t=n>>10;return Li.uint32View[0]=Li.mantissaTable[Li.offsetTable[t]+(n&1023)]+Li.exponentTable[t],Li.floatView[0]}var vr=class{static toHalfFloat(t){return fy(t)}static fromHalfFloat(t){return py(t)}};function zu(n,t,e,i){let s=my(i);switch(e){case Ru:return n*t;case Cl:return n*t/s.components*s.byteLength;case Il:return n*t/s.components*s.byteLength;case Si:return n*t*2/s.components*s.byteLength;case Pl:return n*t*2/s.components*s.byteLength;case Cu:return n*t*3/s.components*s.byteLength;case si:return n*t*4/s.components*s.byteLength;case Dl:return n*t*4/s.components*s.byteLength;case Ea:case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nl:case Ul:return Math.max(n,16)*Math.max(t,8)/4;case Ll:case Fl:return Math.max(n,8)*Math.max(t,8)/2;case Ol:case Bl:case zl:case Gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case kl:case Pa:case Vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case $l:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case jl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ec:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ic:case sc:case rc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ac:case oc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Da:case lc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function my(n){switch(n){case wn:case wu:return{byteLength:1,components:1};case br:case Au:case pn:return{byteLength:2,components:1};case El:case Rl:return{byteLength:2,components:4};case Ln:case Tl:case Sn:return{byteLength:4,components:1};case Tu:case Eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zg(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function My(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let m=0;for(let g=1;g<u.length;g++){let _=u[m],f=u[g];f.start<=_.start+_.count+1?_.count=Math.max(_.count,f.start+f.count-_.start):(++m,u[m]=f)}u.length=m+1;for(let g=0,_=u.length;g<_;g++){let f=u[g];n.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var by=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wy=`#ifdef USE_ALPHAHASH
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
#endif`,Ay=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ty=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ey=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ry=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cy=`#ifdef USE_AOMAP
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
#endif`,Iy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Py=`#ifdef USE_BATCHING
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
#endif`,Dy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ly=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ny=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uy=`#ifdef USE_IRIDESCENCE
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
#endif`,Oy=`#ifdef USE_BUMPMAP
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
#endif`,By=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ky=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qy=`#define PI 3.141592653589793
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
} // validated`,$y=`vec3 transformedNormal = objectNormal;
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
#endif`,Yy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ky="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tv=`#ifdef USE_ENVMAP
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
#endif`,ev=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sv=`#ifdef USE_ENVMAP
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
#endif`,rv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,av=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ov=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cv=`#ifdef USE_GRADIENTMAP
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
}`,hv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pv=`#ifdef USE_ANISOTROPY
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
#endif`,mv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_v=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yv=`PhysicalMaterial material;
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
#endif`,vv=`uniform sampler2D dfgLUT;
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
}`,Sv=`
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
#endif`,Mv=`#if defined( RE_IndirectDiffuse )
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
#endif`,bv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ev=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dv=`#if defined( USE_POINTS_UV )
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
#endif`,Lv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ov=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bv=`#ifdef USE_MORPHTARGETS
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
#endif`,kv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xv=`#ifdef USE_NORMALMAP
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
#endif`,qv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,oS=`float getShadowMask() {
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
}`,lS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cS=`#ifdef USE_SKINNING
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
#endif`,hS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uS=`#ifdef USE_SKINNING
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
#endif`,dS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gS=`#ifdef USE_TRANSMISSION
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
#endif`,_S=`#ifdef USE_TRANSMISSION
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
#endif`,xS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,MS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bS=`uniform sampler2D t2D;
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
}`,wS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AS=`uniform float backgroundBlurriness;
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
}`,TS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ES=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RS=`#include <common>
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
}`,CS=`#if DEPTH_PACKING == 3200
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
}`,IS=`#define DISTANCE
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
}`,PS=`#define DISTANCE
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
}`,DS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,LS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NS=`uniform float scale;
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
}`,FS=`uniform vec3 diffuse;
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
}`,US=`#include <common>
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
}`,OS=`uniform vec3 diffuse;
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
}`,BS=`#define LAMBERT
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
}`,kS=`#define LAMBERT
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
}`,zS=`#define MATCAP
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
}`,GS=`#define MATCAP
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
}`,VS=`#define NORMAL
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
}`,HS=`#define NORMAL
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
}`,WS=`#define PHONG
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
}`,XS=`#define PHONG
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
}`,qS=`#define STANDARD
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
}`,$S=`#define STANDARD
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
}`,YS=`#define TOON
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
}`,ZS=`#define TOON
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
}`,JS=`uniform float size;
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
}`,jS=`uniform vec3 diffuse;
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
}`,KS=`#include <common>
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
}`,QS=`uniform vec3 color;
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
}`,tM=`uniform float rotation;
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
}`,eM=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:by,alphahash_pars_fragment:wy,alphamap_fragment:Ay,alphamap_pars_fragment:Ty,alphatest_fragment:Ey,alphatest_pars_fragment:Ry,aomap_fragment:Cy,aomap_pars_fragment:Iy,batching_pars_vertex:Py,batching_vertex:Dy,begin_vertex:Ly,beginnormal_vertex:Ny,bsdfs:Fy,iridescence_fragment:Uy,bumpmap_pars_fragment:Oy,clipping_planes_fragment:By,clipping_planes_pars_fragment:ky,clipping_planes_pars_vertex:zy,clipping_planes_vertex:Gy,color_fragment:Vy,color_pars_fragment:Hy,color_pars_vertex:Wy,color_vertex:Xy,common:qy,defaultnormal_vertex:$y,displacementmap_pars_vertex:Yy,displacementmap_vertex:Zy,emissivemap_fragment:Jy,emissivemap_pars_fragment:jy,colorspace_fragment:Ky,colorspace_pars_fragment:Qy,envmap_fragment:tv,envmap_common_pars_fragment:ev,envmap_pars_fragment:nv,envmap_pars_vertex:iv,envmap_physical_pars_fragment:pv,envmap_vertex:sv,fog_vertex:rv,fog_pars_vertex:av,fog_fragment:ov,fog_pars_fragment:lv,gradientmap_pars_fragment:cv,lightmap_pars_fragment:hv,lights_lambert_fragment:uv,lights_lambert_pars_fragment:dv,lights_pars_begin:fv,lights_toon_fragment:mv,lights_toon_pars_fragment:gv,lights_phong_fragment:_v,lights_phong_pars_fragment:xv,lights_physical_fragment:yv,lights_physical_pars_fragment:vv,lights_fragment_begin:Sv,lights_fragment_maps:Mv,lights_fragment_end:bv,lightprobes_pars_fragment:wv,logdepthbuf_fragment:Av,logdepthbuf_pars_fragment:Tv,logdepthbuf_pars_vertex:Ev,logdepthbuf_vertex:Rv,map_fragment:Cv,map_pars_fragment:Iv,map_particle_fragment:Pv,map_particle_pars_fragment:Dv,metalnessmap_fragment:Lv,metalnessmap_pars_fragment:Nv,morphinstance_vertex:Fv,morphcolor_vertex:Uv,morphnormal_vertex:Ov,morphtarget_pars_vertex:Bv,morphtarget_vertex:kv,normal_fragment_begin:zv,normal_fragment_maps:Gv,normal_pars_fragment:Vv,normal_pars_vertex:Hv,normal_vertex:Wv,normalmap_pars_fragment:Xv,clearcoat_normal_fragment_begin:qv,clearcoat_normal_fragment_maps:$v,clearcoat_pars_fragment:Yv,iridescence_pars_fragment:Zv,opaque_fragment:Jv,packing:jv,premultiplied_alpha_fragment:Kv,project_vertex:Qv,dithering_fragment:tS,dithering_pars_fragment:eS,roughnessmap_fragment:nS,roughnessmap_pars_fragment:iS,shadowmap_pars_fragment:sS,shadowmap_pars_vertex:rS,shadowmap_vertex:aS,shadowmask_pars_fragment:oS,skinbase_vertex:lS,skinning_pars_vertex:cS,skinning_vertex:hS,skinnormal_vertex:uS,specularmap_fragment:dS,specularmap_pars_fragment:fS,tonemapping_fragment:pS,tonemapping_pars_fragment:mS,transmission_fragment:gS,transmission_pars_fragment:_S,uv_pars_fragment:xS,uv_pars_vertex:yS,uv_vertex:vS,worldpos_vertex:SS,background_vert:MS,background_frag:bS,backgroundCube_vert:wS,backgroundCube_frag:AS,cube_vert:TS,cube_frag:ES,depth_vert:RS,depth_frag:CS,distance_vert:IS,distance_frag:PS,equirect_vert:DS,equirect_frag:LS,linedashed_vert:NS,linedashed_frag:FS,meshbasic_vert:US,meshbasic_frag:OS,meshlambert_vert:BS,meshlambert_frag:kS,meshmatcap_vert:zS,meshmatcap_frag:GS,meshnormal_vert:VS,meshnormal_frag:HS,meshphong_vert:WS,meshphong_frag:XS,meshphysical_vert:qS,meshphysical_frag:$S,meshtoon_vert:YS,meshtoon_frag:ZS,points_vert:JS,points_frag:jS,shadow_vert:KS,shadow_frag:QS,sprite_vert:tM,sprite_frag:eM},ka=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _i(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:zi});r.uniforms.tEquirect.value=e;let a=new Ne(s,r),o=e.minFilter;return e.minFilter===Rs&&(e.minFilter=We),new xr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},dc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xr(1,10,null),this._boxMesh=new Ne(new _i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Gi||t.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=vg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fc(n,t,e){return new ka(n,{minFilter:Rs,generateMipmaps:t,type:pn,colorSpace:aa,depthBuffer:e})}function Er(n,t,e){return new Gn({name:n,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:on,blending:zi,depthTest:!1,depthWrite:!1})}function yg(n){return Er(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vg(n){return Er(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nM=256,Sg=256,iM=512,Hu=class{constructor(t){this._cubeMapGenerator=new dc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ua(6/r),16),nM),o=Math.min(2*a,Sg),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=fc(a,!1,!1),i.texture.minFilter=We);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=sM());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Gi||t.mapping===as?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ua(s),Sg),iM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function sM(){return Er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},bi={basic:{uniforms:mn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:mn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:mn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:mn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:mn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:mn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:mn([yt.points,yt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:mn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:mn([yt.common,yt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:mn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:mn([yt.sprite,yt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:mn([yt.common,yt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:mn([yt.lights,yt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};bi.physical={uniforms:mn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var hc={r:0,b:0,g:0},rM=new le,Gg=new Xt;Gg.set(-1,0,0,0,1,0,0,0,1);function aM(n,t,e,i,s,r){let a=new Dt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,m=new WeakMap,g=null;function _(A){let T=A.isScene===!0?A.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Gi||x===as||x===Aa||x===Ta)&&A.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=f(A):T=t.get(T)}return T}function f(A){let T=A.background,x=m.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},m.set(A,x));let w=A.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==w){let C=T.image;if(!(C&&(T.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new Hu(n)),x.renderTarget=g.fromTexture(T,w,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function p(A){let T=!1,x=_(A);x===null?S(a,o):x&&x.isColor&&(S(x,1),T=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(A,T){let x=_(T);x&&x.isCubeTexture?(c===void 0&&(c=new Ne(new _i(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Is(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rM.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gg),c.material.toneMapped=ae.getTransfer(x.colorSpace)!==me,(h!==x||d!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ne(new ki(2,2),new Gn({name:"BackgroundMaterial",uniforms:Is(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ae.getTransfer(x.colorSpace)!==me,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function S(A,T){A.getRGB(hc,Ou(n)),e.buffers.color.setClear(hc.r,hc.g,hc.b,T,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,T=1){a.set(A),o=T,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,S(a,o)},render:p,addToRenderList:y,dispose:v}}function oM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(N,O,D,L,k){let W=!1,H=d(N,L,D,O);r!==H&&(r=H,c(r.object)),W=m(N,L,D,k),W&&g(N,L,D,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,v(N,O,D,L),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function d(N,O,D,L){let k=L.wireframe===!0,W=i[O.id];W===void 0&&(W={},i[O.id]=W);let H=N.isInstancedMesh===!0?N.id:0,K=W[H];K===void 0&&(K={},W[H]=K);let q=K[D.id];q===void 0&&(q={},K[D.id]=q);let $=q[k];return $===void 0&&($=u(l()),q[k]=$),$}function u(N){let O=[],D=[],L=[];for(let k=0;k<e;k++)O[k]=0,D[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:L,object:N,attributes:{},index:null}}function m(N,O,D,L){let k=r.attributes,W=O.attributes,H=0,K=D.getAttributes();for(let q in K)if(K[q].location>=0){let st=k[q],Mt=W[q];if(Mt===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(Mt=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(Mt=N.instanceColor)),st===void 0||st.attribute!==Mt||Mt&&st.data!==Mt.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function g(N,O,D,L){let k={},W=O.attributes,H=0,K=D.getAttributes();for(let q in K)if(K[q].location>=0){let st=W[q];st===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(st=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(st=N.instanceColor));let Mt={};Mt.attribute=st,st&&st.data&&(Mt.data=st.data),k[q]=Mt,H++}r.attributes=k,r.attributesNum=H,r.index=L}function _(){let N=r.newAttributes;for(let O=0,D=N.length;O<D;O++)N[O]=0}function f(N){p(N,0)}function p(N,O){let D=r.newAttributes,L=r.enabledAttributes,k=r.attributeDivisors;D[N]=1,L[N]===0&&(n.enableVertexAttribArray(N),L[N]=1),k[N]!==O&&(n.vertexAttribDivisor(N,O),k[N]=O)}function y(){let N=r.newAttributes,O=r.enabledAttributes;for(let D=0,L=O.length;D<L;D++)O[D]!==N[D]&&(n.disableVertexAttribArray(D),O[D]=0)}function S(N,O,D,L,k,W,H){H===!0?n.vertexAttribIPointer(N,O,D,k,W):n.vertexAttribPointer(N,O,D,L,k,W)}function v(N,O,D,L){_();let k=L.attributes,W=D.getAttributes(),H=O.defaultAttributeValues;for(let K in W){let q=W[K];if(q.location>=0){let $=k[K];if($===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&($=N.instanceColor)),$!==void 0){let st=$.normalized,Mt=$.itemSize,ee=t.get($);if(ee===void 0)continue;let j=ee.buffer,pt=ee.type,bt=ee.bytesPerElement,Nt=pt===n.INT||pt===n.UNSIGNED_INT||$.gpuType===Tl;if($.isInterleavedBufferAttribute){let mt=$.data,$t=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Oe=$.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Q=0;Q<q.locationSize;Q++)p(q.location+Q,mt.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Q=0;Q<q.locationSize;Q++)f(q.location+Q);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Q=0;Q<q.locationSize;Q++)S(q.location+Q,Mt/q.locationSize,pt,st,$t*bt,(Oe+Mt/q.locationSize*Q)*bt,Nt)}else{if($.isInstancedBufferAttribute){for(let mt=0;mt<q.locationSize;mt++)p(q.location+mt,$.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let mt=0;mt<q.locationSize;mt++)f(q.location+mt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let mt=0;mt<q.locationSize;mt++)S(q.location+mt,Mt/q.locationSize,pt,st,Mt*bt,Mt/q.locationSize*mt*bt,Nt)}}else if(H!==void 0){let st=H[K];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(q.location,st);break;case 3:n.vertexAttrib3fv(q.location,st);break;case 4:n.vertexAttrib4fv(q.location,st);break;default:n.vertexAttrib1fv(q.location,st)}}}}y()}function A(){C();for(let N in i){let O=i[N];for(let D in O){let L=O[D];for(let k in L){let W=L[k];for(let H in W)h(W[H].object),delete W[H];delete L[k]}}delete i[N]}}function T(N){if(i[N.id]===void 0)return;let O=i[N.id];for(let D in O){let L=O[D];for(let k in L){let W=L[k];for(let H in W)h(W[H].object),delete W[H];delete L[k]}}delete i[N.id]}function x(N){for(let O in i){let D=i[O];for(let L in D){let k=D[L];if(k[N.id]===void 0)continue;let W=k[N.id];for(let H in W)h(W[H].object),delete W[H];delete k[N.id]}}}function w(N){for(let O in i){let D=i[O],L=N.isInstancedMesh===!0?N.id:0,k=D[L];if(k!==void 0){for(let W in k){let H=k[W];for(let K in H)h(H[K].object),delete H[K];delete k[W]}delete D[L],Object.keys(D).length===0&&delete i[O]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:f,disableUnusedAttributes:y}}function lM(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==si&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==wn&&x!==Sn&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,maxSamples:A,samples:T}}function hM(n){let t=this,e=null,i=0,s=!1,r=!1,a=new sn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){let g=d.clippingPlanes,_=d.clipIntersection,f=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let y=r?0:i,S=y*4,v=p.clippingState||null;l.value=v,v=h(g,u,S,m);for(let A=0;A!==S;++A)v[A]=e[A];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,m,g){let _=d!==null?d.length:0,f=null;if(_!==0){if(f=l.value,g!==!0||f===null){let p=m+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<p)&&(f=new Float32Array(p));for(let S=0,v=m;S!==_;++S,v+=4)a.copy(d[S]).applyMatrix4(y,o),a.normal.toArray(f,v),f[v+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}var Mg=256,uM=3,dM=20,Vg=256,Hg=16,fM=3,pM=new F,mM=new Dt,Tr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=pM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(mM));let f=new xr(i,s,h);return f.position.copy(o),f.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mg,Ua(t))}_fromTexture(t,e){t.mapping===Gi||t.mapping===as?this._setSize(t.image.length===0?Mg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=fc(t,!1,!1),i=Math.log2(t)-uM;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=fc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gM(),this._integrationMaterial=_M());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hg);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-fM)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Vg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function gM(){return Er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vg}u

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
	`)}function _M(){return Er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hg}},`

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
	`)}function xM(){return Er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dM}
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
	`)}function yM(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Aa||m===Ta)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new ka(g.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,g=m===Aa||m===Ta,_=m===Gi||m===as;if(g||_){let f=e.get(u),p=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Tr(n)),f=g?i.fromEquirectangular(u,f):i.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let y=u.image;return g&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Tr(n)),f=g?i.fromEquirectangular(u):i.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,m){return m===Aa?u.mapping=Gi:m===Ta&&(u.mapping=as),u}function l(u){let m=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&m++;return m===g}function c(u){let m=u.target;m.removeEventListener("dispose",c);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function vM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&fi("WebGLRenderer: "+i+" extension not supported."),s}}}function SM(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let f in _)t.update(_[f],n.ARRAY_BUFFER)}function d(g){let _=g.index,f=g.attributes.position,p=0;if(f===void 0)return;let y=_!==null?_.count:f.count-1,S=f.count>=65535?pr:fr,v=new S(Math.ceil(y/3)*6,1),A=v.array;if(_!==null){let x=_.array;p=_.version;for(let w=0,C=0;w<y;w+=3){let R=x[w+0],N=x[w+1],O=x[w+2];A[C++]=R,A[C++]=N,A[C++]=N,A[C++]=O,A[C++]=O,A[C++]=R}}else{p=f.version;for(let x=0,w=0;x<y;x+=3){let C=x+0,R=x+1,N=x+2;A[w++]=C,A[w++]=R,A[w++]=R,A[w++]=N,A[w++]=N,A[w++]=C}}v.version=p;let T=r.get(g);T&&t.remove(T),r.set(g,v)}function u(g){let _=r.get(g);if(_){let f=g.index;f!==null&&_.version<f.version&&d(g)}else d(g);return r.get(g)}function m(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function MM(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,m){m!==0&&(n.drawElementsInstanced(i,u,r,d*a,m),e.update(u,i,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,m);let _=0;for(let f=0;f<m;f++)_+=u[f];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function bM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function wM(n,t,e){let i=new WeakMap,s=new ye;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let C=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;m===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let v=o.attributes.position.count*S,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*A*4*d),x=new ca(T,v,A,d);x.type=Sn,x.needsUpdate=!0;let w=S*4;for(let R=0;R<d;R++){let N=f[R],O=p[R],D=y[R],L=v*A*4*R;for(let k=0;k<N.count;k++){let W=k*w;m===!0&&(s.fromBufferAttribute(N,k),T[L+W+0]=s.x,T[L+W+1]=s.y,T[L+W+2]=s.z,T[L+W+3]=0),g===!0&&(s.fromBufferAttribute(O,k),T[L+W+4]=s.x,T[L+W+5]=s.y,T[L+W+6]=s.z,T[L+W+7]=0),_===!0&&(s.fromBufferAttribute(D,k),T[L+W+8]=s.x,T[L+W+9]=s.y,T[L+W+10]=s.z,T[L+W+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new Et(v,A)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function AM(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var TM={[mu]:"LINEAR_TONE_MAPPING",[gu]:"REINHARD_TONE_MAPPING",[_u]:"CINEON_TONE_MAPPING",[xu]:"ACES_FILMIC_TONE_MAPPING",[vu]:"AGX_TONE_MAPPING",[Su]:"NEUTRAL_TONE_MAPPING",[yu]:"CUSTOM_TONE_MAPPING"};function EM(n,t,e,i,s,r){let a=new Qe(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new tn;h.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ie([0,2,0,0,2,0],2));let d=new gr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ne(h,d),m=new ws(-1,1,1,-1,0,1),g=null,_=null,f=!1,p,y=null,S=[],v=!1,A=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let w=0;w<S.length;w++){let C=S[w];C.setSize&&C.setSize(T,x)}},this.setEffects=function(T){S=T,v=S.length>0&&S[0].isRenderPass===!0;let x=a.width,w=a.height;S.length>0&&o===null&&(o=new Qe(x,w,{type:pn,depthBuffer:!1,stencilBuffer:!1}),l=new Qe(x,w,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&S.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new ni(x,w),r===!0&&(c.format=vi,c.type=Cs)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<S.length;R++){let N=S[R];N.setSize&&N.setSize(x,w),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(T,x){if(f||T.toneMapping===yi&&S.length===0)return!1;if(y=x,x!==null){let w=x.width,C=x.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return v===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=yi,!0},this.hasRenderPass=function(){return v},this.end=function(T){T.toneMapping=p,f=!0;let x=performance.now(),w=(x-A)/1e3;A=x;let C=a,R=o;for(let N=0;N<S.length;N++){let O=S[N];O.enabled!==!1&&(O.render(T,R,C,w),O.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(g!==T.outputColorSpace||_!==T.toneMapping){g=T.outputColorSpace,_=T.toneMapping,d.defines={},ae.getTransfer(g)===me&&(d.defines.SRGB_TRANSFER="");let N=TM[_];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,T.setRenderTarget(y),T.render(u,m),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Wg=new bn,Xg=new ni(1,1),qg=new fa(1),$g=new ca,Yg=new ll,Zg=new da,bg=[],wg=[],Ag=new Float32Array(16),Tg=new Float32Array(9),Eg=new Float32Array(4);function Rr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=bg[s];if(r===void 0&&(r=new Float32Array(s),bg[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function $e(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function mc(n,t){let e=wg[t];e===void 0&&(e=new Int32Array(t),wg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function RM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function CM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function IM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function PM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function DM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if($e(e,i))return;Eg.set(i),n.uniformMatrix2fv(this.addr,!1,Eg),Ye(e,i)}}function LM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if($e(e,i))return;Tg.set(i),n.uniformMatrix3fv(this.addr,!1,Tg),Ye(e,i)}}function NM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if($e(e,i))return;Ag.set(i),n.uniformMatrix4fv(this.addr,!1,Ag),Ye(e,i)}}function FM(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function UM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function OM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function BM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function kM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function zM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function GM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function VM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function gc(n){return n.version===0&&(n.compareFunction=Du,n.needsUpdate=!0),n}function HM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=gc(Xg):r=Wg,e.setTexture2D(t||r,s)}function WM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Yg,s)}function XM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=gc(qg):r=Zg,e.setTextureCube(t||r,s)}function qM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||$g,s)}function $M(n){switch(n){case 5126:return RM;case 35664:return CM;case 35665:return IM;case 35666:return PM;case 35674:return DM;case 35675:return LM;case 35676:return NM;case 5124:case 35670:return FM;case 35667:case 35671:return UM;case 35668:case 35672:return OM;case 35669:case 35673:return BM;case 5125:return kM;case 36294:return zM;case 36295:return GM;case 36296:return VM;case 35678:case 36198:case 36298:case 36306:case 35682:return HM;case 35679:case 36299:case 36307:return WM;case 35680:case 36300:case 36308:case 36293:return XM;case 36289:case 36303:case 36311:case 36292:return qM}}function YM(n,t){n.uniform1fv(this.addr,t)}function ZM(n,t){let e=Rr(t,this.size,2);n.uniform2fv(this.addr,e)}function JM(n,t){let e=Rr(t,this.size,3);n.uniform3fv(this.addr,e)}function jM(n,t){let e=Rr(t,this.size,4);n.uniform4fv(this.addr,e)}function KM(n,t){let e=Rr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function QM(n,t){let e=Rr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function tb(n,t){let e=Rr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function eb(n,t){n.uniform1iv(this.addr,t)}function nb(n,t){n.uniform2iv(this.addr,t)}function ib(n,t){n.uniform3iv(this.addr,t)}function sb(n,t){n.uniform4iv(this.addr,t)}function rb(n,t){n.uniform1uiv(this.addr,t)}function ab(n,t){n.uniform2uiv(this.addr,t)}function ob(n,t){n.uniform3uiv(this.addr,t)}function lb(n,t){n.uniform4uiv(this.addr,t)}function cb(n,t,e){let i=this.cache,s=t.length,r=mc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=gc(Xg):a=Wg;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function hb(n,t,e){let i=this.cache,s=t.length,r=mc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yg,r[a])}function ub(n,t,e){let i=this.cache,s=t.length,r=mc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=gc(qg):a=Zg;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function db(n,t,e){let i=this.cache,s=t.length,r=mc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$g,r[a])}function fb(n){switch(n){case 5126:return YM;case 35664:return ZM;case 35665:return JM;case 35666:return jM;case 35674:return KM;case 35675:return QM;case 35676:return tb;case 5124:case 35670:return eb;case 35667:case 35671:return nb;case 35668:case 35672:return ib;case 35669:case 35673:return sb;case 5125:return rb;case 36294:return ab;case 36295:return ob;case 36296:return lb;case 35678:case 36198:case 36298:case 36306:case 35682:return cb;case 35679:case 36299:case 36307:return hb;case 35680:case 36300:case 36308:case 36293:return ub;case 36289:case 36303:case 36311:case 36292:return db}}var Wu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=$M(e.type)}},Xu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fb(e.type)}},qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Gu=/(\w+)(\])?(\[|\.)?/g;function Rg(n,t){n.seq.push(t),n.map[t.id]=t}function pb(n,t,e){let i=n.name,s=i.length;for(Gu.lastIndex=0;;){let r=Gu.exec(i),a=Gu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rg(e,c===void 0?new Wu(o,n,t):new Xu(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new qu(o),Rg(e,d)),e=d}}}var Ar=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);pb(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Cg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var mb=37297,gb=0;function _b(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ig=new Xt;function xb(n){ae._getMatrix(Ig,ae.workingColorSpace,n);let t=`mat3( ${Ig.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case oa:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Pg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+_b(n.getShaderSource(t),o)}else return r}function yb(n,t){let e=xb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vb={[mu]:"Linear",[gu]:"Reinhard",[_u]:"Cineon",[xu]:"ACESFilmic",[vu]:"AgX",[Su]:"Neutral",[yu]:"Custom"};function Sb(n,t){let e=vb[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var uc=new F;function Mb(){ae.getLuminanceCoefficients(uc);let n=uc.x.toFixed(4),t=uc.y.toFixed(4),e=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function wb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ab(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ba(n){return n!==""}function Dg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tb=/^[ \t]*#include +<([\w\d./]+)>/gm;function $u(n){return n.replace(Tb,Eb)}function Eb(n,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $u(e)}var Rb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ng(n){return n.replace(Rb,Cb)}function Cb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fg(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ib={[Ts]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function Pb(n){return Ib[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Db={[as]:"ENVMAP_MODE_REFRACTION"};function Lb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Db[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nb={[wl]:"ENVMAP_BLENDING_MULTIPLY",[jm]:"ENVMAP_BLENDING_MIX",[Km]:"ENVMAP_BLENDING_ADD"};function Fb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Nb[n.combine]||"ENVMAP_BLENDING_NONE"}function Ub(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Pb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Lb(e),d=Fb(e),u=bb(e),m=wb(r),g=s.createProgram(),_,f,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ba).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ba).join(`
`),f.length>0&&(f+=`
`)):(_=[Fg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),f=[Fg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?te.tonemapping_pars_fragment:"",e.toneMapping!==yi?Sb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,yb("linearToOutputTexel",e.outputColorSpace),Mb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ba).join(`
`)),a=$u(a),a=Dg(a,e),a=Lg(a,e),o=$u(o),o=Dg(o,e),o=Lg(o,e),a=Ng(a),o=Ng(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",e.glslVersion===Fa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=p+_+a,S=p+f+o,v=Cg(s,s.VERTEX_SHADER,y),A=Cg(s,s.FRAGMENT_SHADER,S);s.attachShader(g,v),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(A)||"",L=N.trim(),k=O.trim(),W=D.trim(),H=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,v,A);else{let q=Pg(s,v,"vertex"),$=Pg(s,A,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+q+`
`+$)}else L!==""?zt("WebGLProgram: Program Info Log:",L):(k===""||W==="")&&(K=!1);K&&(R.diagnostics={runnable:H,programLog:L,vertexShader:{log:k,prefix:_},fragmentShader:{log:W,prefix:f}})}s.deleteShader(v),s.deleteShader(A),x=new Ar(s,g),w=Ab(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,mb)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gb++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=A,this}var Ob=0,Yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Zu(t),e.set(t,i)),i}},Zu=class{constructor(t){this.id=Ob++,this.code=t,this.usedTimes=0}};function Bb(n){return n===Si||n===Pa||n===Da}function kb(n,t,e,i,s,r){let a=new ur,o=new Yu,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,C,R,N,O){let D=R.fog,L=N.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||k,W),K=u[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&zt("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let $=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,st=$!==void 0?$.length:0,Mt=0;L.morphAttributes.position!==void 0&&(Mt=1),L.morphAttributes.normal!==void 0&&(Mt=2),L.morphAttributes.color!==void 0&&(Mt=3);let ee,j,pt,bt;if(K){let _t=bi[K];ee=_t.vertexShader,j=_t.fragmentShader}else{ee=x.vertexShader,j=x.fragmentShader;let _t=o.getVertexShaderStage(x),Kt=o.getFragmentShaderStage(x);o.update(x,_t,Kt),pt=_t.id,bt=Kt.id}let Nt=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),$t=N.isInstancedMesh===!0,Oe=N.isBatchedMesh===!0,Q=!!x.map,Lt=!!x.matcap,Pt=!!H,Bt=Pt&&H.isPMREMTexture===!0,oe=!!x.aoMap,Ht=!!x.lightMap,we=!!x.bumpMap&&x.wireframe===!1,ne=!!x.normalMap,Fe=!!x.displacementMap,ze=!!x.emissiveMap,Ee=!!x.metalnessMap,_n=!!x.roughnessMap,ge=x.anisotropy>0,U=x.clearcoat>0,xn=x.diffuseRoughness>0,Me=x.dispersion>0,De=x.retroreflectivity>0,ct=x.iridescence>0,Xe=x.sheen>0,Gt=x.transmission>0,Yt=ge&&!!x.anisotropyMap,E=U&&!!x.clearcoatMap,M=U&&!!x.clearcoatNormalMap,z=U&&!!x.clearcoatRoughnessMap,et=xn&&!!x.diffuseRoughnessMap,tt=ct&&!!x.iridescenceMap,ot=ct&&!!x.iridescenceThicknessMap,ht=Xe&&!!x.sheenColorMap,Z=Xe&&!!x.sheenRoughnessMap,J=!!x.specularMap,lt=!!x.specularColorMap,wt=!!x.specularIntensityMap,I=Gt&&!!x.transmissionMap,Y=Gt&&!!x.thicknessMap,nt=!!x.gradientMap,rt=!!x.alphaMap,ft=x.alphaTest>0,gt=!!x.alphaHash,Vt=!!x.extensions,it=yi;x.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(it=n.toneMapping);let jt=Bt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ct={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:ee,fragmentShader:j,defines:x.defines,customVertexShaderID:pt,customFragmentShaderID:bt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Oe,batchingColor:Oe&&N._colorsTexture!==null,instancing:$t,instancingColor:$t&&N.instanceColor!==null,instancingMorph:$t&&N.morphTexture!==null,outputColorSpace:Nt===null?n.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Q,matcap:Lt,envMap:Pt,envMapMode:Pt&&H.mapping,envMapPMREM:Bt,envMapMaxLod:Bt?jt.length-1:null,envMapSize:Bt?jt[0].width:null,aoMap:oe,lightMap:Ht,bumpMap:we,normalMap:ne,displacementMap:Fe,emissiveMap:ze,normalMapObjectSpace:ne&&x.normalMapType===eg,normalMapTangentSpace:ne&&x.normalMapType===Na,packedNormalMap:ne&&x.normalMapType===Na&&Bb(x.normalMap.format),metalnessMap:Ee,roughnessMap:_n,anisotropy:ge,anisotropyMap:Yt,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:M,clearcoatRoughnessMap:z,diffuseRoughness:xn,diffuseRoughnessMap:et,dispersion:Me,retroreflection:De,iridescence:ct,iridescenceMap:tt,iridescenceThicknessMap:ot,sheen:Xe,sheenColorMap:ht,sheenRoughnessMap:Z,specularMap:J,specularColorMap:lt,specularIntensityMap:wt,transmission:Gt,transmissionMap:I,thicknessMap:Y,gradientMap:nt,opaque:x.transparent===!1&&x.blending===Mr&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:ft,alphaHash:gt,combine:x.combine,mapUv:Q&&m(x.map.channel),aoMapUv:oe&&m(x.aoMap.channel),lightMapUv:Ht&&m(x.lightMap.channel),bumpMapUv:we&&m(x.bumpMap.channel),normalMapUv:ne&&m(x.normalMap.channel),displacementMapUv:Fe&&m(x.displacementMap.channel),emissiveMapUv:ze&&m(x.emissiveMap.channel),metalnessMapUv:Ee&&m(x.metalnessMap.channel),roughnessMapUv:_n&&m(x.roughnessMap.channel),anisotropyMapUv:Yt&&m(x.anisotropyMap.channel),clearcoatMapUv:E&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&m(x.sheenRoughnessMap.channel),specularMapUv:J&&m(x.specularMap.channel),specularColorMapUv:lt&&m(x.specularColorMap.channel),specularIntensityMapUv:wt&&m(x.specularIntensityMap.channel),transmissionMapUv:I&&m(x.transmissionMap.channel),thicknessMapUv:Y&&m(x.thicknessMap.channel),alphaMapUv:rt&&m(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ne||ge),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(Q||rt),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&ne===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:mt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Mt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:Q&&x.map.isVideoTexture===!0&&ae.getTransfer(x.map.colorSpace)===me,decodeVideoTextureEmissive:ze&&x.emissiveMap.isVideoTexture===!0&&ae.getTransfer(x.emissiveMap.colorSpace)===me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Wn,flipSided:x.side===on,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||Oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)w.push(C),w.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(f(w,x),p(w,x)),w.push(x.customProgramCacheKey),w.join()}function f(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let w=u[x.type],C;if(w){let R=bi[w];C=gg.clone(R.uniforms)}else C=x.uniforms;return C}function S(x,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new Ub(n,w,x,s),c.push(C),h.set(w,C)),C}function v(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:S,releaseProgram:v,releaseShaderCache:A,programs:c,dispose:T}}function zb(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Gb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ug(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Og(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,g,_,f,p){let y=n[t];return y===void 0?(y={id:u.id,object:u,geometry:m,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:f,group:p},n[t]=y):(y.id=u.id,y.object=u,y.geometry=m,y.material=g,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=f,y.group=p),t++,y}function l(u,m,g,_,f,p,y){y.reversedDepth===!0&&(f=-f);let S=o(u,m,g,_,f,p);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(u,m,g,_,f,p){let y=o(u,m,g,_,f,p);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,m){e.length>1&&e.sort(u||Gb),i.length>1&&i.sort(m||Ug),s.length>1&&s.sort(m||Ug)}function d(){for(let u=t,m=n.length;u<m;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Vb(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Og,n.set(i,[a])):s>=r.length?(a=new Og,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Hb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Dt};break;case"SpotLight":e={position:new F,direction:new F,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function Wb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Xb=0;function qb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function $b(n){let t=new Hb,e=Wb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new le,a=new le;function o(c){let h=0,d=0,u=0,m=0,g=0,_=0,f=0,p=0,y=0,S=0,v=0,A=0,T=0,x=0,w=0,C=0;c.sort(qb);for(let N=0,O=c.length;N<O;N++){let D=c[N],L=D.color,k=D.intensity,W=D.distance,H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Si?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=L.r*k,d+=L.g*k,u+=L.b*k;else if(D.isSunLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,$=e.get(D);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[g]=$,i.sunShadowMap[g]=H;let st=q.getViewportCount();for(let Mt=0;Mt<st;Mt++)i.sunShadowMatrix[_+Mt]=q.getMatrix(Mt),i.sunShadowCascade[_+Mt]=q._cascadeData[Mt];_+=st,g++}i.sun[m]=K,m++}else if(D.isDirectionalLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,$=e.get(D);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,i.directionalShadow[f]=$,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=D.shadow.matrix,A++}i.directional[f]=K,f++}else if(D.isSpotLight){let K=t.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(L).multiplyScalar(k),K.distance=W,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,i.spot[y]=K;let q=D.shadow;if(D.map&&(i.spotLightMap[w]=D.map,w++,q.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[y]=q.matrix,D.castShadow){let $=e.get(D);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=H,x++}y++}else if(D.isRectAreaLight){let K=t.get(D);K.color.copy(L).multiplyScalar(k),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),i.rectArea[S]=K,S++}else if(D.isPointLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){let q=D.shadow,$=e.get(D);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,$.shadowCameraNear=q.camera.near,$.shadowCameraFar=q.camera.far,i.pointShadow[p]=$,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=D.shadow.matrix,T++}i.point[p]=K,p++}else if(D.isHemisphereLight){let K=t.get(D);K.skyColor.copy(D.color).multiplyScalar(k),K.groundColor.copy(D.groundColor).multiplyScalar(k),i.hemi[v]=K,v++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let R=i.hash;(R.sunLength!==m||R.directionalLength!==f||R.pointLength!==p||R.spotLength!==y||R.rectAreaLength!==S||R.hemiLength!==v||R.numSunShadows!==g||R.numDirectionalShadows!==A||R.numPointShadows!==T||R.numSpotShadows!==x||R.numSpotMaps!==w)&&(i.sun.length=m,i.directional.length=f,i.spot.length=y,i.rectArea.length=S,i.point.length=p,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,R.sunLength=m,R.directionalLength=f,R.pointLength=p,R.spotLength=y,R.rectAreaLength=S,R.hemiLength=v,R.numSunShadows=g,R.numDirectionalShadows=A,R.numPointShadows=T,R.numSpotShadows=x,R.numSpotMaps=w,i.version=Xb++)}function l(c,h){let d=0,u=0,m=0,g=0,_=0,f=0,p=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let v=c[y];if(v.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(v.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let A=i.point[m];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(p),m++}else if(v.isHemisphereLight){let A=i.hemi[f];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(p),f++}}}return{setup:o,setupView:l,state:i}}function Bg(n){let t=new $b(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Yb(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Bg(n),t.set(s,[o])):r>=a.length?(o=new Bg(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Zb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jb=`uniform sampler2D shadow_pass;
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
}`,jb=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Kb=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],kg=new le,Oa=new F,Vu=new F;function Qb(n,t,e){let i=new ts,s=new Et,r=new Et,a=new ye,o=new es,l=new dl,c={},h=e.maxTextureSize,d={[rs]:on,[on]:rs,[Wn]:Wn},u=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Zb,fragmentShader:Jb}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new tn;g.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ne(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let p=this.type;this.render=function(T,x,w){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;this.type===Dm&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),O=n.state;O.setBlending(zi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=p!==this.type;D&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=T.length;L<k;L++){let W=T[L],H=W.shadow;if(H===void 0){zt("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let K=H.getFrameExtents();s.multiply(K),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,H.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Sr){if(W.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Qe(s.x,s.y,{format:Si,type:pn,minFilter:We,magFilter:We,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new ni(s.x,s.y,Sn),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=pi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Pe,H.map.depthTexture.magFilter=Pe}else W.isPointLight?(H.map=new ka(s.x),H.map.depthTexture=new fa(s.x,Ln)):(H.map=new Qe(s.x,s.y),H.map.depthTexture=new ni(s.x,s.y,Ln)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=pi,this.type===Ts?(H.map.depthTexture.compareFunction=q?Pu:Iu,H.map.depthTexture.minFilter=We,H.map.depthTexture.magFilter=We):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Pe,H.map.depthTexture.magFilter=Pe);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let $=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,w);let st=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let Mt=0;Mt<$;Mt++){let ee=H.getCamera(Mt);if(W.isPointLight){let j=H.camera,pt=H.matrix,bt=W.distance||j.far;bt!==j.far&&(j.far=bt,j.updateProjectionMatrix()),Oa.setFromMatrixPosition(W.matrixWorld),j.position.copy(Oa),Vu.copy(j.position),Vu.add(jb[Mt]),j.up.copy(Kb[Mt]),j.lookAt(Vu),j.updateMatrixWorld(),pt.makeTranslation(-Oa.x,-Oa.y,-Oa.z),kg.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H._frustum.setFromProjectionMatrix(kg,j.coordinateSystem,j.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Mt),n.clear();else{Mt===0&&(n.setRenderTarget(H.map),n.clear());let j=H.getViewport(Mt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),O.viewport(a)}i=H.getFrustum(Mt),v(x,w,ee,W,st,this.type)}H.isPointLightShadow!==!0&&this.type===Sr&&y(H,w),H.needsUpdate=!1}p=this.type,f.needsUpdate=!1,n.setRenderTarget(C,R,N)};function y(T,x){let w=t.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new Qe(s.x,s.y,{format:Si,type:pn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,w,u,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,w,m,_,null)}function S(T,x,w,C){let R=null,N=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)R=N;else if(R=w.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=R.uuid,D=x.uuid,L=c[O];L===void 0&&(L={},c[O]=L);let k=L[D];k===void 0&&(k=R.clone(),L[D]=k,x.addEventListener("dispose",A)),R=k}if(R.visible=x.visible,R.wireframe=x.wireframe,C===Sr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=n.properties.get(R);O.light=w}return R}function v(T,x,w,C,R,N){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===Sr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let L=t.update(T),k=T.material;if(Array.isArray(k)){let W=L.groups;for(let H=0,K=W.length;H<K;H++){let q=W[H],$=k[q.materialIndex];if($&&$.visible){let st=S(T,$,C,N);T.onBeforeShadow(n,T,x,w,L,st,q),n.renderBufferDirect(w,null,L,st,T,q),T.onAfterShadow(n,T,x,w,L,st,q)}}}else if(k.visible){let W=S(T,k,C,N);T.onBeforeShadow(n,T,x,w,L,W,null),n.renderBufferDirect(w,null,L,W,T,null),T.onAfterShadow(n,T,x,w,L,W,null)}}let D=T.children;for(let L=0,k=D.length;L<k;L++)v(D[L],x,w,C,R,N)}function A(T){T.target.removeEventListener("dispose",A);for(let w in c){let C=c[w],R=T.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function tw(n,t){function e(){let I=!1,Y=new ye,nt=null,rt=new ye(0,0,0,0);return{setMask:function(ft){nt!==ft&&!I&&(n.colorMask(ft,ft,ft,ft),nt=ft)},setLocked:function(ft){I=ft},setClear:function(ft,gt,Vt,it,jt){jt===!0&&(ft*=it,gt*=it,Vt*=it),Y.set(ft,gt,Vt,it),rt.equals(Y)===!1&&(n.clearColor(ft,gt,Vt,it),rt.copy(Y))},reset:function(){I=!1,nt=null,rt.set(-1,0,0,0)}}}function i(){let I=!1,Y=!1,nt=null,rt=null,ft=null;return{setReversed:function(gt){if(Y!==gt){let Vt=t.get("EXT_clip_control");gt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),Y=gt;let it=ft;ft=null,this.setClear(it)}},getReversed:function(){return Y},setTest:function(gt){gt?mt(n.DEPTH_TEST):$t(n.DEPTH_TEST)},setMask:function(gt){nt!==gt&&!I&&(n.depthMask(gt),nt=gt)},setFunc:function(gt){if(Y&&(gt=dg[gt]),rt!==gt){switch(gt){case Jo:n.depthFunc(n.NEVER);break;case jo:n.depthFunc(n.ALWAYS);break;case Ko:n.depthFunc(n.LESS);break;case ar:n.depthFunc(n.LEQUAL);break;case Qo:n.depthFunc(n.EQUAL);break;case tl:n.depthFunc(n.GEQUAL);break;case el:n.depthFunc(n.GREATER);break;case nl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=gt}},setLocked:function(gt){I=gt},setClear:function(gt){ft!==gt&&(ft=gt,Y&&(gt=1-gt),n.clearDepth(gt))},reset:function(){I=!1,nt=null,rt=null,ft=null,Y=!1}}}function s(){let I=!1,Y=null,nt=null,rt=null,ft=null,gt=null,Vt=null,it=null,jt=null;return{setTest:function(Ct){I||(Ct?mt(n.STENCIL_TEST):$t(n.STENCIL_TEST))},setMask:function(Ct){Y!==Ct&&!I&&(n.stencilMask(Ct),Y=Ct)},setFunc:function(Ct,_t,Kt){(nt!==Ct||rt!==_t||ft!==Kt)&&(n.stencilFunc(Ct,_t,Kt),nt=Ct,rt=_t,ft=Kt)},setOp:function(Ct,_t,Kt){(gt!==Ct||Vt!==_t||it!==Kt)&&(n.stencilOp(Ct,_t,Kt),gt=Ct,Vt=_t,it=Kt)},setLocked:function(Ct){I=Ct},setClear:function(Ct){jt!==Ct&&(n.clearStencil(Ct),jt=Ct)},reset:function(){I=!1,Y=null,nt=null,rt=null,ft=null,gt=null,Vt=null,it=null,jt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},m=new WeakMap,g=[],_=null,f=!1,p=null,y=null,S=null,v=null,A=null,T=null,x=null,w=new Dt(0,0,0),C=0,R=!1,N=null,O=null,D=null,L=null,k=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=K>=1):q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=K>=2);let $=null,st={},Mt=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),j=new ye().fromArray(Mt),pt=new ye().fromArray(ee);function bt(I,Y,nt,rt){let ft=new Uint8Array(4),gt=n.createTexture();n.bindTexture(I,gt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<nt;Vt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(Y+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return gt}let Nt={};Nt[n.TEXTURE_2D]=bt(n.TEXTURE_2D,n.TEXTURE_2D,1),Nt[n.TEXTURE_CUBE_MAP]=bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[n.TEXTURE_2D_ARRAY]=bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Nt[n.TEXTURE_3D]=bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(n.DEPTH_TEST),a.setFunc(ar),ne(!1),Fe(hu),mt(n.CULL_FACE),Ht(zi);function mt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function $t(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Oe(I,Y){return I===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Y&&u[n.READ_FRAMEBUFFER]===Y?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Y),u[n.DRAW_FRAMEBUFFER]=Y,u[n.READ_FRAMEBUFFER]=Y,!0):u[I]===Y?!1:(n.bindFramebuffer(I,Y),u[I]=Y,!0)}function Q(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),u[I]||null}function Lt(I,Y){let nt=g,rt=!1;if(I){nt=m.get(Y),nt===void 0&&(nt=[],m.set(Y,nt));let ft=I.textures;if(nt.length!==ft.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,Vt=ft.length;gt<Vt;gt++)nt[gt]=n.COLOR_ATTACHMENT0+gt;nt.length=ft.length,rt=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,rt=!0);rt&&n.drawBuffers(nt)}function Pt(I){return _!==I?(n.useProgram(I),_=I,!0):!1}let Bt={[Es]:n.FUNC_ADD,[Nm]:n.FUNC_SUBTRACT,[Fm]:n.FUNC_REVERSE_SUBTRACT};Bt[Um]=n.MIN,Bt[Om]=n.MAX;let oe={[Bm]:n.ZERO,[km]:n.ONE,[zm]:n.SRC_COLOR,[fu]:n.SRC_ALPHA,[qm]:n.SRC_ALPHA_SATURATE,[Wm]:n.DST_COLOR,[Vm]:n.DST_ALPHA,[Gm]:n.ONE_MINUS_SRC_COLOR,[pu]:n.ONE_MINUS_SRC_ALPHA,[Xm]:n.ONE_MINUS_DST_COLOR,[Hm]:n.ONE_MINUS_DST_ALPHA,[$m]:n.CONSTANT_COLOR,[Ym]:n.ONE_MINUS_CONSTANT_COLOR,[Zm]:n.CONSTANT_ALPHA,[Jm]:n.ONE_MINUS_CONSTANT_ALPHA};function Ht(I,Y,nt,rt,ft,gt,Vt,it,jt,Ct){if(I===zi){f===!0&&($t(n.BLEND),f=!1);return}if(f===!1&&(mt(n.BLEND),f=!0),I!==Lm){if(I!==p||Ct!==R){if((y!==Es||A!==Es)&&(n.blendEquation(n.FUNC_ADD),y=Es,A=Es),Ct)switch(I){case Mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wa:n.blendFunc(n.ONE,n.ONE);break;case uu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case du:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:kt("WebGLState: Invalid blending: ",I);break}else switch(I){case Mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uu:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case du:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",I);break}S=null,v=null,T=null,x=null,w.set(0,0,0),C=0,p=I,R=Ct}return}ft=ft||Y,gt=gt||nt,Vt=Vt||rt,(Y!==y||ft!==A)&&(n.blendEquationSeparate(Bt[Y],Bt[ft]),y=Y,A=ft),(nt!==S||rt!==v||gt!==T||Vt!==x)&&(n.blendFuncSeparate(oe[nt],oe[rt],oe[gt],oe[Vt]),S=nt,v=rt,T=gt,x=Vt),(it.equals(w)===!1||jt!==C)&&(n.blendColor(it.r,it.g,it.b,jt),w.copy(it),C=jt),p=I,R=!1}function we(I,Y){I.side===Wn?$t(n.CULL_FACE):mt(n.CULL_FACE);let nt=I.side===on;Y&&(nt=!nt),ne(nt),I.blending===Mr&&I.transparent===!1?Ht(zi):Ht(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let rt=I.stencilWrite;o.setTest(rt),rt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ee(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):$t(n.SAMPLE_ALPHA_TO_COVERAGE)}function ne(I){N!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),N=I)}function Fe(I){I!==Im?(mt(n.CULL_FACE),I!==O&&(I===hu?n.cullFace(n.BACK):I===Pm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$t(n.CULL_FACE),O=I}function ze(I){I!==D&&(H&&n.lineWidth(I),D=I)}function Ee(I,Y,nt){I?(mt(n.POLYGON_OFFSET_FILL),(L!==Y||k!==nt)&&(L=Y,k=nt,a.getReversed()&&(Y=-Y,nt=-nt),n.polygonOffset(Y,nt))):$t(n.POLYGON_OFFSET_FILL)}function _n(I){I?mt(n.SCISSOR_TEST):$t(n.SCISSOR_TEST)}function ge(I){I===void 0&&(I=n.TEXTURE0+W-1),$!==I&&(n.activeTexture(I),$=I)}function U(I,Y,nt){nt===void 0&&($===null?nt=n.TEXTURE0+W-1:nt=$);let rt=st[nt];rt===void 0&&(rt={type:void 0,texture:void 0},st[nt]=rt),(rt.type!==I||rt.texture!==Y)&&($!==nt&&(n.activeTexture(nt),$=nt),n.bindTexture(I,Y||Nt[I]),rt.type=I,rt.texture=Y)}function xn(){let I=st[$];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Me(){try{n.compressedTexImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function De(){try{n.compressedTexImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function ct(){try{n.texSubImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function Xe(){try{n.texSubImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function Gt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function Yt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function E(){try{n.texStorage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function M(){try{n.texStorage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function z(){try{n.texImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function et(){try{n.texImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function tt(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function ot(I,Y){d[I]!==Y&&(n.pixelStorei(I,Y),d[I]=Y)}function ht(I){j.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),j.copy(I))}function Z(I){pt.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),pt.copy(I))}function J(I,Y){let nt=c.get(Y);nt===void 0&&(nt=new WeakMap,c.set(Y,nt));let rt=nt.get(I);rt===void 0&&(rt=n.getUniformBlockIndex(Y,I.name),n.uniformBlockBinding(Y,rt,rt),nt.set(I,rt))}function lt(I,Y,nt){let ft=c.get(Y).get(I);l[ft]!==nt&&(n.bindBufferBase(n.UNIFORM_BUFFER,ft,nt),l[ft]=nt)}function wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,st={},u={},l={},m=new WeakMap,g=[],_=null,f=!1,p=null,y=null,S=null,v=null,A=null,T=null,x=null,w=new Dt(0,0,0),C=0,R=!1,N=null,O=null,D=null,L=null,k=null,j.set(0,0,n.canvas.width,n.canvas.height),pt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:$t,bindFramebuffer:Oe,getBoundFramebuffer:Q,drawBuffers:Lt,useProgram:Pt,setBlending:Ht,setMaterial:we,setFlipSided:ne,setCullFace:Fe,setLineWidth:ze,setPolygonOffset:Ee,setScissorTest:_n,activeTexture:ge,bindTexture:U,unbindTexture:xn,compressedTexImage2D:Me,compressedTexImage3D:De,texImage2D:z,texImage3D:et,pixelStorei:ot,getParameter:tt,updateUBOMapping:J,uniformBlockBinding:lt,texStorage2D:E,texStorage3D:M,texSubImage2D:ct,texSubImage3D:Xe,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Yt,scissor:ht,viewport:Z,reset:wt}}function ew(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,d=new Set,u,m=new WeakMap,g=new Set,_=new FinalizationRegistry(E=>g.delete(E)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,M){return f?new OffscreenCanvas(E,M):la("canvas")}function y(E,M,z){let et=1,tt=Yt(E);if((tt.width>z||tt.height>z)&&(et=z/Math.max(tt.width,tt.height)),et<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ot=Math.floor(et*tt.width),ht=Math.floor(et*tt.height);u===void 0&&(u=p(ot,ht));let Z=M?p(ot,ht):u;return Z.width=ot,Z.height=ht,Z.getContext("2d").drawImage(E,0,0,ot,ht),zt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ot+"x"+ht+")."),Z}else return"data"in E&&zt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),E;return E}function S(E){return E.type===Sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function v(E){n.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(E,M,z,et,tt,ot=!1){if(E!==null){if(n[E]!==void 0)return n[E];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ht;et&&(ht=t.get("EXT_texture_norm16"),ht||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===n.RED&&(z===n.FLOAT&&(Z=n.R32F),z===n.HALF_FLOAT&&(Z=n.R16F),z===n.UNSIGNED_BYTE&&(Z=n.R8),z===n.UNSIGNED_SHORT&&ht&&(Z=ht.R16_EXT),z===n.SHORT&&ht&&(Z=ht.R16_SNORM_EXT)),M===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.R8UI),z===n.UNSIGNED_SHORT&&(Z=n.R16UI),z===n.UNSIGNED_INT&&(Z=n.R32UI),z===n.BYTE&&(Z=n.R8I),z===n.SHORT&&(Z=n.R16I),z===n.INT&&(Z=n.R32I)),M===n.RG&&(z===n.FLOAT&&(Z=n.RG32F),z===n.HALF_FLOAT&&(Z=n.RG16F),z===n.UNSIGNED_BYTE&&(Z=n.RG8),z===n.UNSIGNED_SHORT&&ht&&(Z=ht.RG16_EXT),z===n.SHORT&&ht&&(Z=ht.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RG8UI),z===n.UNSIGNED_SHORT&&(Z=n.RG16UI),z===n.UNSIGNED_INT&&(Z=n.RG32UI),z===n.BYTE&&(Z=n.RG8I),z===n.SHORT&&(Z=n.RG16I),z===n.INT&&(Z=n.RG32I)),M===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),z===n.UNSIGNED_INT&&(Z=n.RGB32UI),z===n.BYTE&&(Z=n.RGB8I),z===n.SHORT&&(Z=n.RGB16I),z===n.INT&&(Z=n.RGB32I)),M===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),z===n.UNSIGNED_INT&&(Z=n.RGBA32UI),z===n.BYTE&&(Z=n.RGBA8I),z===n.SHORT&&(Z=n.RGBA16I),z===n.INT&&(Z=n.RGBA32I)),M===n.RGB&&(z===n.UNSIGNED_SHORT&&ht&&(Z=ht.RGB16_EXT),z===n.SHORT&&ht&&(Z=ht.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),M===n.RGBA){let J=ot?oa:ae.getTransfer(tt);z===n.FLOAT&&(Z=n.RGBA32F),z===n.HALF_FLOAT&&(Z=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Z=J===me?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ht&&(Z=ht.RGBA16_EXT),z===n.SHORT&&ht&&(Z=ht.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(E,M){let z;return E?M===null||M===Ln||M===Cs?z=n.DEPTH24_STENCIL8:M===Sn?z=n.DEPTH32F_STENCIL8:M===br&&(z=n.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ln||M===Cs?z=n.DEPTH_COMPONENT24:M===Sn?z=n.DEPTH_COMPONENT32F:M===br&&(z=n.DEPTH_COMPONENT16),z}function w(E,M){return S(E)===!0||E.isFramebufferTexture&&E.minFilter!==Pe&&E.minFilter!==We?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function C(E){let M=new WeakRef(E);i.get(E).__ref=M,g.add(M),_.register(E,M,M)}function R(E){let M=i.get(E).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function N(E){D(E.target)}function O(E){L(E.target)}function D(E){E.removeEventListener("dispose",N),R(E),W(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function L(E){E.removeEventListener("dispose",O),R(E),K(E)}function k(){for(let E of g){let M=E.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):D(M))}g.clear(),d.clear()}function W(E){let M=i.get(E);if(M.__webglInit===void 0)return;let z=E.source,et=m.get(z);if(et){let tt=et[M.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&H(E),Object.keys(et).length===0&&m.delete(z)}i.remove(E)}function H(E){let M=i.get(E);n.deleteTexture(M.__webglTexture);let z=E.source,et=m.get(z);delete et[M.__cacheKey],a.memory.textures--}function K(E){let M=i.get(E);M.__depthDisposeCallback&&M.__depthDisposeCallback();let z=E.depthTexture;if(z&&z.renderTarget===E&&D(z),E.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(M.__webglFramebuffer[tt]))for(let ot=0;ot<M.__webglFramebuffer[tt].length;ot++)n.deleteFramebuffer(M.__webglFramebuffer[tt][ot]);else n.deleteFramebuffer(M.__webglFramebuffer[tt]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[tt])}else{if(Array.isArray(M.__webglFramebuffer))for(let tt=0;tt<M.__webglFramebuffer.length;tt++)n.deleteFramebuffer(M.__webglFramebuffer[tt]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let tt=0;tt<M.__webglColorRenderbuffer.length;tt++)M.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[tt]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let et=E.textures;for(let tt=0,ot=et.length;tt<ot;tt++){let ht=i.get(et[tt]);ht.__webglTexture&&(n.deleteTexture(ht.__webglTexture),a.memory.textures--),i.remove(et[tt])}i.remove(E)}let q=0;function $(){q=0}function st(){return q}function Mt(E){q=E}function ee(){let E=q;return E>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,E}function j(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.mipmapsAutoUpdate),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function pt(E,M){let z=i.get(E);if(E.isVideoTexture&&Xe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let et=E.image;if(et===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(z,E,M);return}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+M)}function bt(E,M){let z=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){Ht(z,E,M);return}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+M)}function Nt(E,M){let z=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){Ht(z,E,M);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+M)}function mt(E,M){let z=i.get(E);if(E.version>0&&z.__version!==E.version){we(z,E,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+M)}let $t={[il]:n.REPEAT,[di]:n.CLAMP_TO_EDGE,[sl]:n.MIRRORED_REPEAT},Oe={[Pe]:n.NEAREST,[Al]:n.NEAREST_MIPMAP_NEAREST,[bu]:n.NEAREST_MIPMAP_LINEAR,[We]:n.LINEAR,[Qm]:n.LINEAR_MIPMAP_NEAREST,[Rs]:n.LINEAR_MIPMAP_LINEAR},Q={[ig]:n.NEVER,[Du]:n.ALWAYS,[sg]:n.LESS,[Iu]:n.LEQUAL,[rg]:n.EQUAL,[Pu]:n.GEQUAL,[ag]:n.GREATER,[og]:n.NOTEQUAL};function Lt(E,M){let z=M.magFilter,et=M.minFilter;if(M.type===Sn&&M.format!==pi&&M.format!==vi&&t.has("OES_texture_float_linear")===!1&&((z!==Pe||et!==Pe&&et!==Al)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Pe,et=et!==Pe&&et!==We&&M.mipmaps.length>0?Al:Pe),n.texParameteri(E,n.TEXTURE_WRAP_S,$t[M.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,$t[M.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,$t[M.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Oe[z]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Oe[et]),M.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Q[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Pe||M.minFilter!==bu&&M.minFilter!==Rs||M.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Pt(E,M){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",N),C(M));let et=M.source,tt=m.get(et);tt===void 0&&(tt={},m.set(et,tt));let ot=j(M);if(ot!==E.__cacheKey){tt[ot]===void 0&&(tt[ot]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),tt[ot].usedTimes++;let ht=tt[E.__cacheKey];ht!==void 0&&(tt[E.__cacheKey].usedTimes--,ht.usedTimes===0&&H(M)),E.__cacheKey=ot,E.__webglTexture=tt[ot].texture}return z}function Bt(E,M,z){return Math.floor(Math.floor(E/z)/M)}function oe(E,M,z,et){let ot=E.updateRanges;if(ot.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,z,et,M.data);else{ot.sort((wt,I)=>wt.start-I.start);let ht=0;for(let wt=1;wt<ot.length;wt++){let I=ot[ht],Y=ot[wt],nt=I.start+I.count,rt=Bt(Y.start,M.width,4),ft=Bt(I.start,M.width,4);Y.start<=nt+1&&rt===ft&&Bt(Y.start+Y.count-1,M.width,4)===rt?I.count=Math.max(I.count,Y.start+Y.count-I.start):(++ht,ot[ht]=Y)}ot.length=ht+1;let Z=e.getParameter(n.UNPACK_ROW_LENGTH),J=e.getParameter(n.UNPACK_SKIP_PIXELS),lt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let wt=0,I=ot.length;wt<I;wt++){let Y=ot[wt],nt=Math.floor(Y.start/4),rt=Math.ceil(Y.count/4),ft=nt%M.width,gt=Math.floor(nt/M.width),Vt=rt,it=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(n.TEXTURE_2D,0,ft,gt,Vt,it,z,et,M.data)}E.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,J),e.pixelStorei(n.UNPACK_SKIP_ROWS,lt)}}function Ht(E,M,z){let et=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(et=n.TEXTURE_3D);let tt=Pt(E,M),ot=M.source;e.bindTexture(et,E.__webglTexture,n.TEXTURE0+z);let ht=i.get(ot);if(ot.version!==ht.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let it=ae.getPrimaries(ae.workingColorSpace),jt=M.colorSpace===Vi?null:ae.getPrimaries(M.colorSpace),Ct=M.colorSpace===Vi||it===jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let J=y(M.image,!1,s.maxTextureSize);J=Gt(M,J);let lt=r.convert(M.format,M.colorSpace),wt=r.convert(M.type),I=T(M.internalFormat,lt,wt,M.normalized,M.colorSpace,M.isVideoTexture);Lt(et,M);let Y,nt=M.mipmaps,rt=M.isVideoTexture!==!0,ft=ht.__version===void 0||tt===!0,gt=ot.dataReady,Vt=w(M,J);if(M.isDepthTexture)I=x(M.format===vi,M.type),ft&&(rt?e.texStorage2D(n.TEXTURE_2D,1,I,J.width,J.height):e.texImage2D(n.TEXTURE_2D,0,I,J.width,J.height,0,lt,wt,null));else if(M.isDataTexture)if(nt.length>0){rt&&ft&&e.texStorage2D(n.TEXTURE_2D,Vt,I,nt[0].width,nt[0].height);for(let it=0,jt=nt.length;it<jt;it++)Y=nt[it],rt?gt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Y.width,Y.height,lt,wt,Y.data):e.texImage2D(n.TEXTURE_2D,it,I,Y.width,Y.height,0,lt,wt,Y.data);M.generateMipmaps=!1}else rt?(ft&&e.texStorage2D(n.TEXTURE_2D,Vt,I,J.width,J.height),gt&&oe(M,J,lt,wt)):e.texImage2D(n.TEXTURE_2D,0,I,J.width,J.height,0,lt,wt,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){rt&&ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,I,nt[0].width,nt[0].height,J.depth);for(let it=0,jt=nt.length;it<jt;it++)if(Y=nt[it],M.format!==si)if(lt!==null)if(rt){if(gt)if(M.layerUpdates.size>0){let Ct=zu(Y.width,Y.height,M.format,M.type);for(let _t of M.layerUpdates){let Kt=Y.data.subarray(_t*Ct/Y.data.BYTES_PER_ELEMENT,(_t+1)*Ct/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,_t,Y.width,Y.height,1,lt,Kt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,J.depth,lt,Y.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,I,Y.width,Y.height,J.depth,0,Y.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,J.depth,lt,wt,Y.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,I,Y.width,Y.height,J.depth,0,lt,wt,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{rt&&ft&&e.texStorage2D(n.TEXTURE_2D,Vt,I,nt[0].width,nt[0].height);for(let it=0,jt=nt.length;it<jt;it++)Y=nt[it],M.format!==si?lt!==null?rt?gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,Y.width,Y.height,lt,Y.data):e.compressedTexImage2D(n.TEXTURE_2D,it,I,Y.width,Y.height,0,Y.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?gt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Y.width,Y.height,lt,wt,Y.data):e.texImage2D(n.TEXTURE_2D,it,I,Y.width,Y.height,0,lt,wt,Y.data)}else if(M.isDataArrayTexture)if(rt){if(ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,I,J.width,J.height,J.depth),gt)if(M.layerUpdates.size>0){let it=zu(J.width,J.height,M.format,M.type);for(let jt of M.layerUpdates){let Ct=J.data.subarray(jt*it/J.data.BYTES_PER_ELEMENT,(jt+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,jt,J.width,J.height,1,lt,wt,Ct)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,lt,wt,J.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,lt,wt,J.data);else if(M.isData3DTexture)rt?(ft&&e.texStorage3D(n.TEXTURE_3D,Vt,I,J.width,J.height,J.depth),gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,lt,wt,J.data)):e.texImage3D(n.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,lt,wt,J.data);else if(M.isFramebufferTexture){if(ft)if(rt)e.texStorage2D(n.TEXTURE_2D,Vt,I,J.width,J.height);else{let it=J.width,jt=J.height;for(let Ct=0;Ct<Vt;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,I,it,jt,0,lt,wt,null),it>>=1,jt>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let it=n.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==it){it.appendChild(J),d.add(M),it.onpaint=Kt=>{let Ge=Kt.changedElements;for(let $n of d)Ge.includes($n.image)&&($n.needsUpdate=!0)},it.requestPaint();return}let jt;try{jt=it.getElementImageDefaultSize(J)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;it.requestPaint();return}let Ct=Math.ceil(jt.width),_t=Math.ceil(jt.height);if(Ct===0||_t===0)return;(ft||E.__width!==Ct||E.__height!==_t)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ct,_t,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=Ct,E.__height=_t),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:Ct,height:_t}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&ft){let it=Yt(nt[0]);e.texStorage2D(n.TEXTURE_2D,Vt,I,it.width,it.height)}for(let it=0,jt=nt.length;it<jt;it++)Y=nt[it],rt?gt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,lt,wt,Y):e.texImage2D(n.TEXTURE_2D,it,I,lt,wt,Y);M.generateMipmaps=!1}else if(rt){if(ft){let it=Yt(J);e.texStorage2D(n.TEXTURE_2D,Vt,I,it.width,it.height)}gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt,wt,J)}else e.texImage2D(n.TEXTURE_2D,0,I,lt,wt,J);S(M)&&M.mipmapsAutoUpdate===!0&&v(et),ht.__version=ot.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function we(E,M,z){if(M.image.length!==6)return;let et=Pt(E,M),tt=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+z);let ot=i.get(tt);if(tt.version!==ot.__version||et===!0){e.activeTexture(n.TEXTURE0+z);let ht=ae.getPrimaries(ae.workingColorSpace),Z=M.colorSpace===Vi?null:ae.getPrimaries(M.colorSpace),J=M.colorSpace===Vi||ht===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let lt=M.isCompressedTexture||M.image[0].isCompressedTexture,wt=M.image[0]&&M.image[0].isDataTexture,I=[];for(let _t=0;_t<6;_t++)!lt&&!wt?I[_t]=y(M.image[_t],!0,s.maxCubemapSize):I[_t]=wt?M.image[_t].image:M.image[_t],I[_t]=Gt(M,I[_t]);let Y=I[0],nt=r.convert(M.format,M.colorSpace),rt=r.convert(M.type),ft=T(M.internalFormat,nt,rt,M.normalized,M.colorSpace),gt=M.isVideoTexture!==!0,Vt=ot.__version===void 0||et===!0,it=tt.dataReady,jt=w(M,Y);Lt(n.TEXTURE_CUBE_MAP,M);let Ct;if(M.isDepthTexture){if(ft=x(M.format===vi,M.type),Vt)if(gt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ft,Y.width,Y.height);else for(let _t=0;_t<6;_t++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ft,Y.width,Y.height,0,nt,rt,null)}else if(lt){gt&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,ft,Y.width,Y.height);for(let _t=0;_t<6;_t++){Ct=I[_t].mipmaps;for(let Kt=0;Kt<Ct.length;Kt++){let Ge=Ct[Kt];M.format!==si?nt!==null?gt?it&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Kt,0,0,Ge.width,Ge.height,nt,Ge.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Kt,ft,Ge.width,Ge.height,0,Ge.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Kt,0,0,Ge.width,Ge.height,nt,rt,Ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Kt,ft,Ge.width,Ge.height,0,nt,rt,Ge.data)}}}else{if(Ct=M.mipmaps,gt&&Vt){Ct.length>0&&jt++;let _t=Yt(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,ft,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(wt){gt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,I[_t].width,I[_t].height,nt,rt,I[_t].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ft,I[_t].width,I[_t].height,0,nt,rt,I[_t].data);for(let Kt=0;Kt<Ct.length;Kt++){let $n=Ct[Kt].image[_t].image;gt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Kt+1,0,0,$n.width,$n.height,nt,rt,$n.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Kt+1,ft,$n.width,$n.height,0,nt,rt,$n.data)}}else{gt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,nt,rt,I[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ft,nt,rt,I[_t]);for(let Kt=0;Kt<Ct.length;Kt++){let Ge=Ct[Kt];gt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Kt+1,0,0,nt,rt,Ge.image[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Kt+1,ft,nt,rt,Ge.image[_t])}}}S(M)&&M.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),ot.__version=tt.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function ne(E,M,z,et,tt,ot){let ht=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),J=T(z.internalFormat,ht,Z,z.normalized,z.colorSpace),lt=i.get(M),wt=i.get(z);if(wt.__renderTarget=M,!lt.__hasExternalTextures){let I=Math.max(1,M.width>>ot),Y=Math.max(1,M.height>>ot);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,ot,J,I,Y,M.depth,0,ht,Z,null):e.texImage2D(tt,ot,J,I,Y,0,ht,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),ct(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,tt,wt.__webglTexture,0,De(M)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,tt,wt.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(E,M,z){if(n.bindRenderbuffer(n.RENDERBUFFER,E),M.depthBuffer){let et=M.depthTexture,tt=et&&et.isDepthTexture?et.type:null,ot=x(M.stencilBuffer,tt),ht=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ct(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De(M),ot,M.width,M.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,De(M),ot,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ot,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,E)}else{let et=M.textures;for(let tt=0;tt<et.length;tt++){let ot=et[tt],ht=r.convert(ot.format,ot.colorSpace),Z=r.convert(ot.type),J=T(ot.internalFormat,ht,Z,ot.normalized,ot.colorSpace);ct(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De(M),J,M.width,M.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,De(M),J,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,J,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ze(E,M,z){let et=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(M.depthTexture);tt.__renderTarget=M;let ot=et?M.depthTexture.image[0]:M.depthTexture.image;(!tt.__webglTexture||ot.width!==M.width||ot.height!==M.height)&&(ot.width=M.width,ot.height=M.height,M.depthTexture.needsUpdate=!0),et?mt(M.depthTexture,0):pt(M.depthTexture,0);let ht=tt.__webglTexture,Z=De(M),J=et?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,lt=M.depthTexture.format===vi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===pi)ct(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,J,ht,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,lt,J,ht,0);else if(M.depthTexture.format===vi)ct(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,J,ht,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,lt,J,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ee(E){let M=i.get(E),z=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let et=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),et){let tt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,et.removeEventListener("dispose",tt)};et.addEventListener("dispose",tt),M.__depthDisposeCallback=tt}M.__boundDepthTexture=et}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(z)for(let et=0;et<6;et++)ze(M.__webglFramebuffer[et],E,et);else E.texture.mipmaps.length>0?ze(M.__webglFramebuffer[0],E,0):ze(M.__webglFramebuffer,E,0);else if(z){M.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[et]),M.__webglDepthbuffer[et]===void 0)M.__webglDepthbuffer[et]=n.createRenderbuffer(),Fe(M.__webglDepthbuffer[et],E,!1);else{let tt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ot)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Fe(M.__webglDepthbuffer,E,!1);else{let tt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function _n(E,M,z){let et=i.get(E);M!==void 0&&ne(et.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Ee(E)}function ge(E){let M=E.texture,z=i.get(E),et=i.get(M);E.addEventListener("dispose",O),C(E);let tt=E.textures,ot=E.isWebGLCubeRenderTarget===!0,ht=tt.length>1;if(ht||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=M.version,a.memory.textures++),ot){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let J=0;J<M.mipmaps.length;J++)z.__webglFramebuffer[Z][J]=n.createFramebuffer()}else z.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(M.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)z.__webglFramebuffer[Z]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ht)for(let Z=0,J=tt.length;Z<J;Z++){let lt=i.get(tt[Z]);lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&ct(E)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<tt.length;Z++){let J=tt[Z];z.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let lt=r.convert(J.format,J.colorSpace),wt=r.convert(J.type),I=T(J.internalFormat,lt,wt,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),Y=De(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,I,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe(z.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ne(z.__webglFramebuffer[Z][J],E,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else ne(z.__webglFramebuffer[Z],E,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(M)?v(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let Z=0,J=tt.length;Z<J;Z++){let lt=tt[Z],wt=i.get(lt),I=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(I=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,wt.__webglTexture),Lt(I,lt),ne(z.__webglFramebuffer,E,lt,n.COLOR_ATTACHMENT0+Z,I,0),S(lt)&&v(I)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),Lt(Z,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ne(z.__webglFramebuffer[J],E,M,n.COLOR_ATTACHMENT0,Z,J);else ne(z.__webglFramebuffer,E,M,n.COLOR_ATTACHMENT0,Z,0);S(M)?v(Z):M.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Ee(E)}function U(E){let M=E.textures;for(let z=0,et=M.length;z<et;z++){let tt=M[z];if(S(tt)&&tt.mipmapsAutoUpdate===!0){let ot=A(E),ht=i.get(tt).__webglTexture;e.bindTexture(ot,ht),v(ot),e.unbindTexture()}}}let xn=[];function Me(E){if(E.samples>0){if(ct(E)===!1){let M=E.textures,z=E.width,et=E.height,tt=n.COLOR_BUFFER_BIT,ot=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=i.get(E),Z=M.length>1;if(Z)for(let lt=0;lt<M.length;lt++)e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let lt=0;lt<M.length;lt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let wt=i.get(M[lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,wt,0)}n.blitFramebuffer(0,0,z,et,0,0,z,et,tt,n.NEAREST),l===!0&&(xn.length=0,xn.push(n.COLOR_ATTACHMENT0+lt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&xn.push(ot),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let lt=0;lt<M.length;lt++){e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let wt=i.get(M[lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let M=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function De(E){return Math.min(s.maxSamples,E.samples)}function ct(E){let M=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Xe(E){let M=a.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function Gt(E,M){let z=E.colorSpace,et=E.format,tt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==aa&&z!==Vi&&(ae.getTransfer(z)===me?(et!==si||tt!==wn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",z)),M}function Yt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=$,this.getTextureUnits=st,this.setTextureUnits=Mt,this.setTexture2D=pt,this.setTexture2DArray=bt,this.setTexture3D=Nt,this.setTextureCube=mt,this.rebindTextures=_n,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=ct,this.dispose=k}function nw(n,t){function e(i,s=Vi){let r,a=ae.getTransfer(s);if(i===wn)return n.UNSIGNED_BYTE;if(i===El)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Eu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wu)return n.BYTE;if(i===Au)return n.SHORT;if(i===br)return n.UNSIGNED_SHORT;if(i===Tl)return n.INT;if(i===Ln)return n.UNSIGNED_INT;if(i===Sn)return n.FLOAT;if(i===pn)return n.HALF_FLOAT;if(i===Ru)return n.ALPHA;if(i===Cu)return n.RGB;if(i===si)return n.RGBA;if(i===pi)return n.DEPTH_COMPONENT;if(i===vi)return n.DEPTH_STENCIL;if(i===Cl)return n.RED;if(i===Il)return n.RED_INTEGER;if(i===Si)return n.RG;if(i===Pl)return n.RG_INTEGER;if(i===Dl)return n.RGBA_INTEGER;if(i===Ea||i===Ra||i===Ca||i===Ia)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ll||i===Nl||i===Fl||i===Ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ol||i===Bl||i===kl||i===zl||i===Gl||i===Pa||i===Vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ol||i===Bl)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===zl)return r.COMPRESSED_R11_EAC;if(i===Gl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Pa)return r.COMPRESSED_RG11_EAC;if(i===Vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Hl||i===Wl||i===Xl||i===ql||i===$l||i===Yl||i===Zl||i===Jl||i===jl||i===Kl||i===Ql||i===tc||i===ec||i===nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Hl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ql)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$l)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ql)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ec)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ic||i===sc||i===rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ic)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ac||i===oc||i===Da||i===lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ac)return r.COMPRESSED_RED_RGTC1_EXT;if(i===oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var iw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sw=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Gn({vertexShader:iw,fragmentShader:sw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new ki(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ju=class extends ei{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,g=null,_=typeof XRWebGLBinding<"u",f=new Ju,p={},y=e.getContextAttributes(),S=null,v=null,A=[],T=[],x=new Et,w=null,C=null,R=new rn;R.viewport=new ye;let N=new rn;N.viewport=new ye;let O=[R,N],D=new bl,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let pt=A[j];return pt===void 0&&(pt=new dr,A[j]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(j){let pt=A[j];return pt===void 0&&(pt=new dr,A[j]=pt),pt.getGripSpace()},this.getHand=function(j){let pt=A[j];return pt===void 0&&(pt=new dr,A[j]=pt),pt.getHandSpace()};function W(j){let pt=T.indexOf(j.inputSource);if(pt===-1)return;let bt=A[pt];bt!==void 0&&(bt.update(j.inputSource,j.frame,c||a),bt.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let j=0;j<A.length;j++){let pt=T[j];pt!==null&&(T[j]=null,A[j].disconnect(pt))}L=null,k=null,f.reset();for(let j in p)delete p[j];if(t.setRenderTarget(S),m=null,u=null,d=null,s=null,v=null,ee.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),C!==null){let j=C.camera;j.fov=C.fov,j.zoom=C.zoom,j.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Nt=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=y.stencil?vi:pi,Nt=y.stencil?Cs:Ln);let $t={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer($t),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Qe(u.textureWidth,u.textureHeight,{format:si,type:wn,depthTexture:new ni(u.textureWidth,u.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let bt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Qe(m.framebufferWidth,m.framebufferHeight,{format:si,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function K(j){for(let pt=0;pt<j.removed.length;pt++){let bt=j.removed[pt],Nt=T.indexOf(bt);Nt>=0&&(T[Nt]=null,A[Nt].disconnect(bt))}for(let pt=0;pt<j.added.length;pt++){let bt=j.added[pt],Nt=T.indexOf(bt);if(Nt===-1){for(let $t=0;$t<A.length;$t++)if($t>=T.length){T.push(bt),Nt=$t;break}else if(T[$t]===null){T[$t]=bt,Nt=$t;break}if(Nt===-1)break}let mt=A[Nt];mt&&mt.connect(bt)}}function q(j,pt){pt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(pt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let pt=j.near,bt=j.far;f.texture!==null&&(f.depthNear>0&&(pt=f.depthNear),f.depthFar>0&&(bt=f.depthFar)),D.near=N.near=R.near=pt,D.far=N.far=R.far=bt,(L!==D.near||k!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),L=D.near,k=D.far),D.layers.mask=j.layers.mask|6,R.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let Nt=j.parent,mt=D.cameras;q(D,Nt);for(let $t=0;$t<mt.length;$t++)q(mt[$t],Nt);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&j.isPerspectiveCamera&&(C={camera:j,fov:j.fov,zoom:j.zoom}),$(j,D,Nt)};function $(j,pt,bt){bt===null?j.matrix.copy(pt.matrixWorld):(j.matrix.copy(bt.matrixWorld),j.matrix.invert(),j.matrix.multiply(pt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(pt.projectionMatrix),j.projectionMatrixInverse.copy(pt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=cr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(j){return p[j]};let st=null;function Mt(j,pt){if(h=pt.getViewerPose(c||a),g=pt,h!==null){let bt=h.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let Nt=!1;bt.length!==D.cameras.length&&(D.cameras.length=0,Nt=!0);for(let Q=0;Q<bt.length;Q++){let Lt=bt[Q],Pt=null;if(m!==null)Pt=m.getViewport(Lt);else{let oe=d.getViewSubImage(u,Lt);Pt=oe.viewport,Q===0&&(t.setRenderTargetTextures(v,oe.colorTexture,oe.depthStencilTexture),t.setRenderTarget(v))}let Bt=O[Q];Bt===void 0&&(Bt=new rn,Bt.layers.enable(Q),Bt.viewport=new ye,O[Q]=Bt),Bt.matrix.fromArray(Lt.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(Lt.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),Q===0&&(D.matrix.copy(Bt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Nt===!0&&D.cameras.push(Bt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Q=d.getDepthInformation(bt[0]);Q&&Q.isValid&&Q.texture&&f.init(Q,s.renderState)}if(mt&&mt.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let Q=0;Q<bt.length;Q++){let Lt=bt[Q].camera;if(Lt){let Pt=p[Lt];Pt||(Pt=new pa,p[Lt]=Pt);let Bt=d.getCameraImage(Lt);Pt.sourceTexture=Bt}}}}for(let bt=0;bt<A.length;bt++){let Nt=T[bt],mt=A[bt];Nt!==null&&mt!==void 0&&mt.update(Nt,pt,c||a)}st&&st(j,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),g=null}let ee=new zg;ee.setAnimationLoop(Mt),this.setAnimationLoop=function(j){st=j},this.dispose=function(){}}},rw=new le,Jg=new Xt;Jg.set(-1,0,0,0,1,0,0,0,1);function aw(n,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function i(f,p){p.color.getRGB(f.fogColor.value,Ou(n)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,y,S,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),d(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),u(f,p),p.isMeshPhysicalMaterial&&m(f,p,v)):p.isMeshMatcapMaterial?(r(f,p),g(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),_(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,y,S):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===on&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===on&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let y=t.get(p),S=y.envMap,v=y.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(rw.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Jg),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,y,S){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*y,f.scale.value=S*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function u(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,y){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function _(f,p){let y=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ow(n,t,e,i){let s={},r={};function a(y,S){let v=S.program;i.uniformBlockBinding(y,v,s[y.id])}function o(y,S){let v=s[y.id];v===void 0&&(g(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",f));let A=S.program;i.updateUBOMapping(y,A);let T=t.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let S=n.createBuffer(),v=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,v,A),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],v=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,x=v.length;T<x;T++){let w=v[T];if(Array.isArray(w))for(let C=0,R=w.length;C<R;C++)h(w[C],T,C,A);else h(w,T,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,S,v,A){if(u(y,S,v,A)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let C=0;C<x.length;C++){let R=x[C],N=_(R,!0);d(R,y.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function d(y,S,v){typeof y=="number"||typeof y=="boolean"?S[v]=y:y.isMatrix3?(S[v]=y.elements[0],S[v+1]=y.elements[1],S[v+2]=y.elements[2],S[v+3]=0,S[v+4]=y.elements[3],S[v+5]=y.elements[4],S[v+6]=y.elements[5],S[v+7]=0,S[v+8]=y.elements[6],S[v+9]=y.elements[7],S[v+10]=y.elements[8],S[v+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-v),v):y.toArray(S,v)}function u(y,S,v,A){let T=y.value,x=S+"_"+v;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);let w=A[x],C=!1;for(let R=0;R<T.length;R++)m(T[R],w,R)===!0&&(C=!0);return C}return m(T,A,x)}function m(y,S,v){if(S[v]===void 0)return typeof y=="number"||typeof y=="boolean"?S[v]=y:ArrayBuffer.isView(y)?S[v]=y.slice():S[v]=y.clone(),!0;{let A=S[v];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return S[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function g(y){let S=y.uniforms,v=0,A=16;for(let x=0,w=S.length;x<w;x++){let C=Array.isArray(S[x])?S[x]:[S[x]];for(let R=0,N=C.length;R<N;R++){let O=C[R],D=Array.isArray(O.value)?O.value:[O.value],L=Array.isArray(S[x])||Array.isArray(O.value),k=v;for(let H=0,K=D.length;H<K;H++){let q=D[H],$=_(q,L),st=v%A,Mt=st%$.boundary,ee=st+Mt;v+=Mt,ee!==0&&A-ee<$.storage&&(v+=A-ee),H===0&&(k=v),v+=$.storage}let W=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new W((v-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}let T=v%A;return T>0&&(v+=A-T),y.__size=v,y.__cache={},this}function _(y,S){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(y){let S=y.target;S.removeEventListener("dispose",f),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var lw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function cw(){return Mi===null&&(Mi=new Ms(lw,16,16,Si,pn),Mi.name="DFG_LUT",Mi.minFilter=We,Mi.magFilter=We,Mi.wrapS=di,Mi.wrapT=di,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var pc=class{constructor(t={}){let{canvas:e=cg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=wn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=m,f=new Set([Dl,Pl,Il]),p=new Set([wn,Ln,br,Cs,El,Rl]),y=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,T=null,x=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,O=null,D=null,L=null,k=null;this._outputColorSpace=Pn;let W=0,H=0,K=null,q=-1,$=null,st=new ye,Mt=new ye,ee=null,j=new Dt(0),pt=0,bt=e.width,Nt=e.height,mt=1,$t=null,Oe=null,Q=new ye(0,0,bt,Nt),Lt=new ye(0,0,bt,Nt),Pt=!1,Bt=new ts,oe=new hl,Ht=!1,we=!1,ne=new le,Fe=new F,ze=new ye,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_n=!1;function ge(){return K===null?mt:1}let U=i;function xn(b,P){return e.getContext(b,P)}let Me,De,ct,Xe,Gt,Yt,E,M,z,et,tt,ot,ht,Z,J,lt,wt,I,Y,nt,rt,ft,gt;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",_t,!1),U===null){let P="webgl2";if(U=xn(P,b),U===null)throw xn(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(b){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),kt("WebGLRenderer: "+b.message),b}function Vt(){Me=new vM(U),Me.init(),rt=new nw(U,Me),De=new cM(U,Me,t,rt),ct=new tw(U,Me),De.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),D=U.createFramebuffer(),L=U.createFramebuffer(),k=U.createFramebuffer(),Xe=new bM(U),Gt=new zb,Yt=new ew(U,Me,ct,Gt,De,rt,Xe),E=new yM(R),M=new My(U),ft=new oM(U,M),z=new SM(U,M,Xe,ft),et=new AM(U,z,M,ft,Xe),I=new wM(U,De,Yt),J=new hM(Gt),tt=new kb(R,E,Me,De,ft,J),ot=new aw(R,Gt),ht=new Vb,Z=new Yb(Me),wt=new aM(R,E,ct,et,g,l),lt=new Qb(R,et,De),gt=new ow(U,Xe,De,ct),Y=new lM(U,Me,Xe),nt=new MM(U,Me,Xe),Xe.programs=tt.programs,R.capabilities=De,R.extensions=Me,R.properties=Gt,R.renderLists=ht,R.shadowMap=lt,R.state=ct,R.info=Xe}_!==wn&&(C=new EM(_,e.width,e.height,o,s,r));let it=new ju(R,U);this.xr=it,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=Me.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Me.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(b){b===void 0||b===mt||(mt=b,this.setSize(bt,Nt,!1))},this.getSize=function(b){return b.set(bt,Nt)},this.setSize=function(b,P,X=!0){if(it.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=b,Nt=P,e.width=Math.floor(b*mt),e.height=Math.floor(P*mt),X===!0&&(e.style.width=b+"px",e.style.height=P+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,b,P)},this.getDrawingBufferSize=function(b){return b.set(bt*mt,Nt*mt).floor()},this.setDrawingBufferSize=function(b,P,X){bt=b,Nt=P,mt=X,e.width=Math.floor(b*X),e.height=Math.floor(P*X),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,b,P)},this.setEffects=function(b){if(_===wn){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let P=0;P<b.length;P++)if(b[P].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(st)},this.getViewport=function(b){return b.copy(Q)},this.setViewport=function(b,P,X,G){b.isVector4?Q.set(b.x,b.y,b.z,b.w):Q.set(b,P,X,G),ct.viewport(st.copy(Q).multiplyScalar(ge()).round())},this.getScissor=function(b){return b.copy(Lt)},this.setScissor=function(b,P,X,G){b.isVector4?Lt.set(b.x,b.y,b.z,b.w):Lt.set(b,P,X,G),ct.scissor(Mt.copy(Lt).multiplyScalar(ge()).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(b){ct.setScissorTest(Pt=b)},this.setOpaqueSort=function(b){$t=b},this.setTransparentSort=function(b){Oe=b},this.getClearColor=function(b){return b.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(b=!0,P=!0,X=!0){let G=0;if(b){let V=!1;if(K!==null){let ut=K.texture.format;V=f.has(ut)}if(V){let ut=K.texture.type,At=p.has(ut),dt=wt.getClearColor(),St=wt.getClearAlpha(),Ft=dt.r,Wt=dt.g,re=dt.b;At?(y[0]=Ft,y[1]=Wt,y[2]=re,y[3]=St,U.clearBufferuiv(U.COLOR,0,y)):(S[0]=Ft,S[1]=Wt,S[2]=re,S[3]=St,U.clearBufferiv(U.COLOR,0,S))}else G|=U.COLOR_BUFFER_BIT}P&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),C!==null&&C.dispose(),wt.dispose(),ht.dispose(),Z.dispose(),Yt.dispose(),Gt.dispose(),E.dispose(),et.dispose(),z.dispose(),ft.dispose(),gt.dispose(),tt.dispose(),it.dispose(),it.removeEventListener("sessionstart",md),it.removeEventListener("sessionend",gd),ls.stop()};function jt(b){b.preventDefault(),Nu("WebGLRenderer: Context Lost."),N=!0}function Ct(){Nu("WebGLRenderer: Context Restored."),N=!1;let b=Xe.autoReset,P=lt.enabled,X=lt.autoUpdate,G=lt.needsUpdate,V=lt.type;Vt(),Xe.autoReset=b,lt.enabled=P,lt.autoUpdate=X,lt.needsUpdate=G,lt.type=V}function _t(b){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Kt(b){let P=b.target;P.removeEventListener("dispose",Kt),Ge(P)}function Ge(b){$n(b),Gt.remove(b)}function $n(b){let P=Gt.get(b).programs;P!==void 0&&(P.forEach(function(X){tt.releaseProgram(X)}),(b.isShaderMaterial||b.isNodeMaterial)&&tt.releaseShaderCache(b))}this.renderBufferDirect=function(b,P,X,G,V,ut){P===null&&(P=Ee);let At=V.isMesh&&V.matrixWorld.determinantAffine()<0,dt=B0(b,P,X,G,V);ct.setMaterial(G,At);let St=X.index,Ft=1;if(G.wireframe===!0){if(St=z.getWireframeAttribute(X),St===void 0)return;Ft=2}let Wt=X.drawRange,re=X.attributes.position,Rt=Wt.start*Ft,ie=(Wt.start+Wt.count)*Ft;ut!==null&&(Rt=Math.max(Rt,ut.start*Ft),ie=Math.min(ie,(ut.start+ut.count)*Ft)),St!==null?(Rt=Math.max(Rt,0),ie=Math.min(ie,St.count)):re!=null&&(Rt=Math.max(Rt,0),ie=Math.min(ie,re.count));let Be=ie-Rt;if(Be<0||Be===1/0)return;ft.setup(V,G,dt,X,St);let Ae,be=Y;if(St!==null&&(Ae=M.get(St),be=nt,be.setIndex(Ae)),V.isMesh)G.wireframe===!0?(ct.setLineWidth(G.wireframeLinewidth*ge()),be.setMode(U.LINES)):be.setMode(U.TRIANGLES);else if(V.isLine){let ln=G.linewidth;ln===void 0&&(ln=1),ct.setLineWidth(ln*ge()),V.isLineSegments?be.setMode(U.LINES):V.isLineLoop?be.setMode(U.LINE_LOOP):be.setMode(U.LINE_STRIP)}else V.isPoints?be.setMode(U.POINTS):V.isSprite&&be.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))be.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let ln=V._multiDrawStarts,Tt=V._multiDrawCounts,yn=V._multiDrawCount,ue=St?M.get(St).bytesPerElement:1,cs=Gt.get(G).currentProgram.getUniforms();for(let cn=0;cn<yn;cn++)cs.setValue(U,"_gl_DrawID",cn),be.render(ln[cn]/ue,Tt[cn])}else if(V.isInstancedMesh)be.renderInstances(Rt,Be,V.count);else if(X.isInstancedBufferGeometry){let ln=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Tt=Math.min(X.instanceCount,ln);be.renderInstances(Rt,Be,Tt)}else be.render(Rt,Be)};function pd(b,P,X,G){O!==null&&b.isNodeMaterial&&O.setObject(G,b),Ht===!0&&J.setState(b,X,!1),b.transparent===!0&&b.side===Wn&&b.forceSinglePass===!1?(b.side=on,b.needsUpdate=!0,Fr(b,P,G),b.side=rs,b.needsUpdate=!0,Fr(b,P,G),b.side=Wn):Fr(b,P,G)}this.compile=function(b,P,X=null){X===null&&(X=b),O!==null&&O.renderStart(b,P,X),T=Z.get(X),T.init(P),w.push(T),X.traverseVisible(function(V){V.isLight&&V.layers.test(P.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),b!==X&&b.traverseVisible(function(V){V.isLight&&V.layers.test(P.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),we=this.localClippingEnabled,Ht=J.init(this.clippingPlanes,we),Ht===!0&&J.setGlobalState(this.clippingPlanes,P),O!==null&&lt.render(T.state.shadowsArray,X,P);let G=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ut=V.material;if(ut)if(Array.isArray(ut))for(let At=0;At<ut.length;At++){let dt=ut[At];pd(dt,X,P,V),G.add(dt)}else pd(ut,X,P,V),G.add(ut)}),T=w.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(b,P,X=null){let G=this.compile(b,P,X);return new Promise(V=>{function ut(){if(G.forEach(function(At){let St=Gt.get(At).currentProgram;(St===void 0||St.isReady())&&G.delete(At)}),G.size===0){V(b);return}setTimeout(ut,10)}Me.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Lc=null;function U0(b){Lc&&Lc(b)}function md(){ls.stop()}function gd(){ls.start()}let ls=new zg;ls.setAnimationLoop(U0),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(b){Lc=b,it.setAnimationLoop(b),b===null?ls.stop():ls.start()},it.addEventListener("sessionstart",md),it.addEventListener("sessionend",gd),this.render=function(b,P){if(P!==void 0&&P.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(b,P);let X=it.enabled===!0&&it.isPresenting===!0,G=C!==null&&(K===null||X)&&C.begin(R,K);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(P),P=it.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,P,K),T=Z.get(b,w.length),T.init(P),T.state.textureUnits=Yt.getTextureUnits(),w.push(T),ne.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?oe.setFromArrayCamera(P):Bt.setFromProjectionMatrix(ne,Bn,P.reversedDepth),we=this.localClippingEnabled,Ht=J.init(this.clippingPlanes,we),A=ht.get(b,x.length),A.init(),x.push(A),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let At=R.xr.getDepthSensingMesh();At!==null&&Nc(At,P,-1/0,R.sortObjects)}Nc(b,P,0,R.sortObjects),A.finish(),O!==null&&O.updateLights(T.state.lightsArray),R.sortObjects===!0&&A.sort($t,Oe),_n=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,_n&&wt.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),Ht===!0&&J.beginShadows();let V=T.state.shadowsArray;if(lt.render(V,b,P),Ht===!0&&J.endShadows(),(G&&C.hasRenderPass())===!1){let At=A.opaque,dt=A.transmissive;if(T.setupLights(),P.isArrayCamera){let St=P.cameras;if(dt.length>0)for(let Ft=0,Wt=St.length;Ft<Wt;Ft++){let re=St[Ft];xd(At,dt,b,re)}_n&&wt.render(b);for(let Ft=0,Wt=St.length;Ft<Wt;Ft++){let re=St[Ft];_d(A,b,re,re.viewport)}}else dt.length>0&&xd(At,dt,b,P),_n&&wt.render(b),_d(A,b,P)}K!==null&&H===0&&(Yt.updateMultisampleRenderTarget(K),Yt.updateRenderTargetMipmap(K)),G&&C.end(R),b.isScene===!0&&b.onAfterRender(R,b,P),ft.resetDefaultState(),q=-1,$=null,w.pop(),w.length>0?(T=w[w.length-1],Yt.setTextureUnits(T.state.textureUnits),Ht===!0&&J.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,O!==null&&O.renderEnd()};function Nc(b,P,X,G){if(b.visible===!1)return;if(b.layers.test(P.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(P);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let At=P.isArrayCamera?oe:Bt;if(!b.frustumCulled||b.intersectsFrustum(At)){G&&ze.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ne);let dt=et.update(b),St=b.material;St.visible&&A.push(b,dt,St,X,ze.z,null,P)}}else if(b.isMesh||b.isLine||b.isPoints){let At=P.isArrayCamera?oe:Bt;if(!b.frustumCulled||b.intersectsFrustum(At)){let dt=et.update(b),St=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ze.copy(b.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),ze.copy(dt.boundingSphere.center)),ze.applyMatrix4(b.matrixWorld).applyMatrix4(ne)),Array.isArray(St)){let Ft=dt.groups;for(let Wt=0,re=Ft.length;Wt<re;Wt++){let Rt=Ft[Wt],ie=St[Rt.materialIndex];ie&&ie.visible&&A.push(b,dt,ie,X,ze.z,Rt,P)}}else St.visible&&A.push(b,dt,St,X,ze.z,null,P)}}}let ut=b.children;for(let At=0,dt=ut.length;At<dt;At++)Nc(ut[At],P,X,G)}function _d(b,P,X,G){let{opaque:V,transmissive:ut,transparent:At}=b;T.setupLightsView(X),Ht===!0&&J.setGlobalState(R.clippingPlanes,X),G&&ct.viewport(st.copy(G)),V.length>0&&qa(V,P,X),ut.length>0&&qa(ut,P,X),At.length>0&&qa(At,P,X),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function xd(b,P,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let Rt=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new Qe(1,1,{generateMipmaps:!0,type:Rt?pn:wn,minFilter:Rs,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let ut=T.state.transmissionRenderTarget[G.id],At=G.viewport||st;ut.setSize(At.z*R.transmissionResolutionScale,At.w*R.transmissionResolutionScale);let dt=R.getRenderTarget(),St=R.getActiveCubeFace(),Ft=R.getActiveMipmapLevel();R.setRenderTarget(ut),R.getClearColor(j),pt=R.getClearAlpha(),pt<1&&R.setClearColor(16777215,.5),R.clear(),_n&&wt.render(X);let Wt=R.toneMapping;R.toneMapping=yi;let re=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),Ht===!0&&J.setGlobalState(R.clippingPlanes,G),qa(b,X,G),Yt.updateMultisampleRenderTarget(ut),Yt.updateRenderTargetMipmap(ut),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let ie=0,Be=P.length;ie<Be;ie++){let Ae=P[ie],{object:be,geometry:ln,material:Tt,group:yn}=Ae;if(Tt.side===Wn&&be.layers.test(G.layers)){let ue=Tt.side;Tt.side=on,Tt.needsUpdate=!0,yd(be,X,G,ln,Tt,yn),Tt.side=ue,Tt.needsUpdate=!0,Rt=!0}}Rt===!0&&(Yt.updateMultisampleRenderTarget(ut),Yt.updateRenderTargetMipmap(ut))}R.setRenderTarget(dt,St,Ft),R.setClearColor(j,pt),re!==void 0&&(G.viewport=re),R.toneMapping=Wt}function qa(b,P,X){let G=P.isScene===!0?P.overrideMaterial:null;for(let V=0,ut=b.length;V<ut;V++){let At=b[V],{object:dt,geometry:St,group:Ft}=At,Wt=At.material;Wt.allowOverride===!0&&G!==null&&(Wt=G),dt.layers.test(X.layers)&&yd(dt,P,X,St,Wt,Ft)}}function yd(b,P,X,G,V,ut){O!==null&&V.isNodeMaterial&&O.setObject(b,V),b.onBeforeRender(R,P,X,G,V,ut),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(R,P,X,G,b,ut),V.transparent===!0&&V.side===Wn&&V.forceSinglePass===!1?(V.side=on,V.needsUpdate=!0,R.renderBufferDirect(X,P,G,V,b,ut),V.side=rs,V.needsUpdate=!0,R.renderBufferDirect(X,P,G,V,b,ut),V.side=Wn):R.renderBufferDirect(X,P,G,V,b,ut),b.onAfterRender(R,P,X,G,V,ut)}function vd(b){let P=0;for(let X of b)X.texture!==null&&P++;return P}function Fr(b,P,X){P.isScene!==!0&&(P=Ee);let G=Gt.get(b),V=T.state.lights,ut=T.state.shadowsArray,At=V.state.version,dt=tt.getParameters(b,V.state,ut,P,X,T.state.lightProbeGridArray),St=tt.getProgramCacheKey(dt),Ft=G.programs;G.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?P.environment:null,G.fog=P.fog;let Wt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;G.envMap=E.get(b.envMap||G.environment,Wt),G.envMapRotation=G.environment!==null&&b.envMap===null?P.environmentRotation:b.envMapRotation,Ft===void 0&&(b.addEventListener("dispose",Kt),Ft=new Map,G.programs=Ft,G.programVariants=new Map);let re=Ft.get(St);if(re!==void 0){if(G.currentProgram===re&&G.lightsStateVersion===At)return Md(b,dt),re}else dt.uniforms=tt.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,X,dt),b.onBeforeCompile(dt,R),re=tt.acquireProgram(dt,St),Ft.set(St,re),G.uniforms=dt.uniforms;let Rt=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Rt.clippingPlanes=J.uniform),Md(b,dt),G.needsLights=z0(b),G.lightsStateVersion=At,G.needsLights&&(Rt.ambientLightColor.value=V.state.ambient,Rt.sunLights.value=V.state.sun,Rt.sunLightShadows.value=V.state.sunShadow,Rt.directionalLights.value=V.state.directional,Rt.directionalLightShadows.value=V.state.directionalShadow,Rt.spotLights.value=V.state.spot,Rt.spotLightShadows.value=V.state.spotShadow,Rt.rectAreaLights.value=V.state.rectArea,Rt.ltc_1.value=V.state.rectAreaLTC1,Rt.ltc_2.value=V.state.rectAreaLTC2,Rt.pointLights.value=V.state.point,Rt.pointLightShadows.value=V.state.pointShadow,Rt.hemisphereLights.value=V.state.hemi,Rt.sunShadowMatrix.value=V.state.sunShadowMatrix,Rt.sunShadowCascade.value=V.state.sunShadowCascade,Rt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Rt.spotLightMatrix.value=V.state.spotLightMatrix,Rt.spotLightMap.value=V.state.spotLightMap,Rt.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=vd(T.state.lightProbeGridArray),G.currentProgram=re,G.uniformsList=null,re}function O0(b,P,X,G,V){let ut=Gt.get(b),At=ut.currentProgram.id+","+G+","+V,dt=ut.programVariants.get(At);return dt===void 0?(dt=Fr(b,P,X),ut.programVariants.set(At,dt)):(ut.currentProgram=dt,ut.uniformsList=null,ut.outputColorSpace=G,ut.toneMapping=V),dt}function Sd(b){if(b.uniformsList===null){let P=b.currentProgram.getUniforms();b.uniformsList=Ar.seqWithValue(P.seq,b.uniforms)}return b.uniformsList}function Md(b,P){let X=Gt.get(b);X.outputColorSpace=P.outputColorSpace,X.batching=P.batching,X.batchingColor=P.batchingColor,X.instancing=P.instancing,X.instancingColor=P.instancingColor,X.instancingMorph=P.instancingMorph,X.skinning=P.skinning,X.morphTargets=P.morphTargets,X.morphNormals=P.morphNormals,X.morphColors=P.morphColors,X.morphTargetsCount=P.morphTargetsCount,X.numClippingPlanes=P.numClippingPlanes,X.numIntersection=P.numClipIntersection,X.vertexAlphas=P.vertexAlphas,X.vertexTangents=P.vertexTangents,X.toneMapping=P.toneMapping}function B0(b,P,X,G,V){P.isScene!==!0&&(P=Ee),Yt.resetTextureUnits();let ut=P.fog,At=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?P.environment:null,dt=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ae.workingColorSpace,St=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ft=E.get(G.envMap||At,St),Wt=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,re=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Rt=!!X.morphAttributes.position,ie=!!X.morphAttributes.normal,Be=!!X.morphAttributes.color,Ae=yi;G.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ae=R.toneMapping);let be=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ln=be!==void 0?be.length:0,Tt=Gt.get(G),yn=T.state.lights;if(Ht===!0&&(we===!0||b!==$)){let Re=b===$&&G.id===q;J.setState(G,b,Re)}let ue=!1,cs=!1;G.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==yn.state.version||V.isBatchedMesh&&Tt.batching===!1||!V.isBatchedMesh&&Tt.batching===!0||V.isBatchedMesh&&Tt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Tt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Tt.instancing===!1||!V.isInstancedMesh&&Tt.instancing===!0||V.isSkinnedMesh&&Tt.skinning===!1||!V.isSkinnedMesh&&Tt.skinning===!0||V.isInstancedMesh&&Tt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Tt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Tt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Tt.instancingMorph===!1&&V.morphTexture!==null||Tt.envMap!==Ft||G.fog===!0&&Tt.fog!==ut||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==J.numPlanes||Tt.numIntersection!==J.numIntersection)||Tt.vertexAlphas!==Wt||Tt.vertexTangents!==re||Tt.morphTargets!==Rt||Tt.morphNormals!==ie||Tt.morphColors!==Be||Tt.morphTargetsCount!==ln||Tt.numLightProbeGrids!==vd(T.state.lightProbeGridArray)?ue=!0:(Tt.outputColorSpace!==dt||Tt.toneMapping!==Ae)&&(cs=!0):(ue=!0,Tt.__version=G.version);let cn=Tt.currentProgram;(ue===!0||cs===!0)&&(cn=cs===!0?O0(G,P,V,dt,Ae):Fr(G,P,V),O&&G.isNodeMaterial&&O.onUpdateProgram(G,cn,Tt));let $a=!1,Wi=!1,hs=!1,he=cn.getUniforms(),je=Tt.uniforms;if(ct.useProgram(cn.program)&&($a=!0,Wi=!0,hs=!0),G.id!==q&&(q=G.id,Wi=!0),$a||$!==b){ct.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),he.setValue(U,"projectionMatrix",b.projectionMatrix),he.setValue(U,"viewMatrix",b.matrixWorldInverse);let qe=he.map.cameraPosition;qe!==void 0&&qe.setValue(U,Fe.setFromMatrixPosition(b.matrixWorld)),De.logarithmicDepthBuffer&&he.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&he.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),$!==b&&($=b,Wi=!0,hs=!0)}if(Tt.needsLights&&(yn.state.sunShadowMap.length>0&&he.setValue(U,"sunShadowMap",yn.state.sunShadowMap,Yt),yn.state.directionalShadowMap.length>0&&he.setValue(U,"directionalShadowMap",yn.state.directionalShadowMap,Yt),yn.state.spotShadowMap.length>0&&he.setValue(U,"spotShadowMap",yn.state.spotShadowMap,Yt),yn.state.pointShadowMap.length>0&&he.setValue(U,"pointShadowMap",yn.state.pointShadowMap,Yt)),V.isSkinnedMesh){he.setOptional(U,V,"bindMatrix"),he.setOptional(U,V,"bindMatrixInverse");let Re=V.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),he.setValue(U,"boneTexture",Re.boneTexture,Yt))}V.isBatchedMesh&&(he.setOptional(U,V,"batchingTexture"),he.setValue(U,"batchingTexture",V._matricesTexture,Yt),he.setOptional(U,V,"batchingIdTexture"),he.setValue(U,"batchingIdTexture",V._indirectTexture,Yt),he.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&he.setValue(U,"batchingColorTexture",V._colorsTexture,Yt));let Yn=X.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&I.update(V,X,cn),(Wi||Tt.receiveShadow!==V.receiveShadow)&&(Tt.receiveShadow=V.receiveShadow,he.setValue(U,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&P.environment!==null&&(je.envMapIntensity.value=P.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=cw()),Wi){if(he.setValue(U,"toneMappingExposure",R.toneMappingExposure),Tt.needsLights&&k0(je,hs),ut&&G.fog===!0&&ot.refreshFogUniforms(je,ut),ot.refreshMaterialUniforms(je,G,mt,Nt,T.state.transmissionRenderTarget[b.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let Re=v,qe=0;for(let ri of T.state.lightProbeGridArray)ri.texture!==null&&(Re.textures[qe]=ri.texture,Re.min[qe]=ri.boundingBox.min,Re.max[qe]=ri.boundingBox.max,Re.resolution[qe]=ri.resolution,Re.intensity[qe]=ri.intensity,qe++);for(let ri in Re)Re[ri].length=qe;je.probesSH.value=Re.textures,je.probesMin.value=Re.min,je.probesMax.value=Re.max,je.probesResolution.value=Re.resolution,je.probesIntensity.value=Re.intensity}Ar.upload(U,Sd(Tt),je,Yt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ar.upload(U,Sd(Tt),je,Yt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&he.setValue(U,"center",V.center),he.setValue(U,"modelViewMatrix",V.modelViewMatrix),he.setValue(U,"normalMatrix",V.normalMatrix),he.setValue(U,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let Re=G.uniformsGroups;for(let qe=0,ri=Re.length;qe<ri;qe++){let wd=Re[qe];gt.update(wd,cn),gt.bind(wd,cn)}}return cn}function k0(b,P){b.ambientLightColor.needsUpdate=P,b.sunLights.needsUpdate=P,b.sunLightShadows.needsUpdate=P,b.directionalLights.needsUpdate=P,b.directionalLightShadows.needsUpdate=P,b.pointLights.needsUpdate=P,b.pointLightShadows.needsUpdate=P,b.spotLights.needsUpdate=P,b.spotLightShadows.needsUpdate=P,b.rectAreaLights.needsUpdate=P,b.hemisphereLights.needsUpdate=P}function z0(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(b,P,X){let G=Gt.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Gt.get(b.texture).__webglTexture=P,Gt.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,P){let X=Gt.get(b);X.__webglFramebuffer=P,X.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(b,P=0,X=0){K=b,W=P,H=X;let G=null,V=!1,ut=!1;if(b){let dt=Gt.get(b);if(dt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(U.FRAMEBUFFER,dt.__webglFramebuffer),st.copy(b.viewport),Mt.copy(b.scissor),ee=b.scissorTest,ct.viewport(st),ct.scissor(Mt),ct.setScissorTest(ee),q=-1;return}else if(dt.__webglFramebuffer===void 0)Yt.setupRenderTarget(b);else if(dt.__hasExternalTextures)Yt.rebindTextures(b,Gt.get(b.texture).__webglTexture,Gt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Wt=b.depthTexture;if(dt.__boundDepthTexture!==Wt){if(Wt!==null&&Gt.has(Wt)&&(b.width!==Wt.image.width||b.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(b)}}let St=b.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(ut=!0);let Ft=Gt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ft[P])?G=Ft[P][X]:G=Ft[P],V=!0):b.samples>0&&Yt.useMultisampledRTT(b)===!1?G=Gt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ft)?G=Ft[X]:G=Ft,st.copy(b.viewport),Mt.copy(b.scissor),ee=b.scissorTest}else st.copy(Q).multiplyScalar(mt).round(),Mt.copy(Lt).multiplyScalar(mt).round(),ee=Pt;if(X!==0&&(G=D),ct.bindFramebuffer(U.FRAMEBUFFER,G)&&ct.drawBuffers(b,G),ct.viewport(st),ct.scissor(Mt),ct.setScissorTest(ee),V){let dt=Gt.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+P,dt.__webglTexture,X)}else if(ut){let dt=P;for(let St=0;St<b.textures.length;St++){let Ft=Gt.get(b.textures[St]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+St,Ft.__webglTexture,X,dt)}}else if(b!==null&&X!==0){let dt=Gt.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dt.__webglTexture,X)}q=-1};function bd(b){let P=Gt.get(b);return(P.__readFormat!==b.format||P.__readType!==b.type)&&(P.__readFormat=b.format,P.__readType=b.type,P.__formatReadable=De.textureFormatReadable(b.format),P.__typeReadable=De.textureTypeReadable(b.type)),P}this.readRenderTargetPixels=function(b,P,X,G,V,ut,At,dt=0){if(!(b&&b.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Gt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At]),Array.isArray(St)&&(St=St[0]),St){let Ft=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,St);try{let Wt=b.textures[dt],re=Wt.format,Rt=Wt.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+dt);let ie=bd(Wt);if(ie.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=b.width-G&&X>=0&&X<=b.height-V&&U.readPixels(P,X,G,V,rt.convert(re),rt.convert(Rt),ut)}finally{ct.bindFramebuffer(U.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(b,P,X,G,V,ut,At,dt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Gt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At]),Array.isArray(St)&&(St=St[0]),St)if(P>=0&&P<=b.width-G&&X>=0&&X<=b.height-V){let Ft=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,St);let Wt=b.textures[dt],re=Wt.format,Rt=Wt.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+dt);let ie=bd(Wt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Be),U.bufferData(U.PIXEL_PACK_BUFFER,ut.byteLength,U.STREAM_READ),U.readPixels(P,X,G,V,rt.convert(re),rt.convert(Rt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(U.READ_FRAMEBUFFER,Ft);let Ae=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ug(U,Ae,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Be),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ut),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Be),U.deleteSync(Ae),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,P=null,X=0){let G=Math.pow(2,-X),V=Math.floor(b.image.width*G),ut=Math.floor(b.image.height*G),At=P!==null?P.x:0,dt=P!==null?P.y:0;Yt.setTexture2D(b,0),ct.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,At,dt,V,ut),ct.unbindTexture()},this.copyTextureToTexture=function(b,P,X=null,G=null,V=0,ut=0){let At,dt,St,Ft,Wt,re,Rt,ie,Be,Ae=b.isCompressedTexture?b.mipmaps[ut]:b.image;if(X!==null)At=X.max.x-X.min.x,dt=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,Ft=X.min.x,Wt=X.min.y,re=X.isBox3?X.min.z:0;else{let he=Math.pow(2,-V);At=Math.floor(b.width*he),dt=Math.floor(b.height*he),b.isDataArrayTexture?St=Ae.depth:b.isData3DTexture?St=Math.floor(Ae.depth*he):St=1,Ft=0,Wt=0,re=0}G!==null?(Rt=G.x,ie=G.y,Be=G.z):(Rt=0,ie=0,Be=0);let be=rt.convert(P.format),ln=rt.convert(P.type),Tt;P.isData3DTexture?(Yt.setTexture3D(P,0),Tt=U.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Yt.setTexture2DArray(P,0),Tt=U.TEXTURE_2D_ARRAY):(Yt.setTexture2D(P,0),Tt=U.TEXTURE_2D),ct.activeTexture(U.TEXTURE0),ct.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,P.flipY),ct.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ct.pixelStorei(U.UNPACK_ALIGNMENT,P.unpackAlignment);let yn=ct.getParameter(U.UNPACK_ROW_LENGTH),ue=ct.getParameter(U.UNPACK_IMAGE_HEIGHT),cs=ct.getParameter(U.UNPACK_SKIP_PIXELS),cn=ct.getParameter(U.UNPACK_SKIP_ROWS),$a=ct.getParameter(U.UNPACK_SKIP_IMAGES);ct.pixelStorei(U.UNPACK_ROW_LENGTH,Ae.width),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ae.height),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,Ft),ct.pixelStorei(U.UNPACK_SKIP_ROWS,Wt),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,re);let Wi=b.isDataArrayTexture||b.isData3DTexture,hs=P.isDataArrayTexture||P.isData3DTexture;if(b.isDepthTexture){let he=Gt.get(b),je=Gt.get(P),Yn=Gt.get(he.__renderTarget),Re=Gt.get(je.__renderTarget);ct.bindFramebuffer(U.READ_FRAMEBUFFER,Yn.__webglFramebuffer),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let qe=0;qe<St;qe++)Wi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gt.get(b).__webglTexture,V,re+qe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gt.get(P).__webglTexture,ut,Be+qe)),U.blitFramebuffer(Ft,Wt,Ft+At,Wt+dt,Rt,ie,Rt+At,ie+dt,U.DEPTH_BUFFER_BIT,U.NEAREST);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||Gt.has(b)){let he=Gt.get(b),je=Gt.get(P);ct.bindFramebuffer(U.READ_FRAMEBUFFER,L),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,k);for(let Yn=0;Yn<St;Yn++)Wi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,he.__webglTexture,V,re+Yn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,he.__webglTexture,V),hs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,je.__webglTexture,ut,Be+Yn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,je.__webglTexture,ut),V!==0?U.blitFramebuffer(Ft,Wt,Ft+At,Wt+dt,Rt,ie,Rt+At,ie+dt,U.COLOR_BUFFER_BIT,U.NEAREST):hs?U.copyTexSubImage3D(Tt,ut,Rt,ie,Be+Yn,Ft,Wt,At,dt):U.copyTexSubImage2D(Tt,ut,Rt,ie,Ft,Wt,At,dt);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else hs?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Tt,ut,Rt,ie,Be,At,dt,St,be,ln,Ae.data):P.isCompressedArrayTexture?U.compressedTexSubImage3D(Tt,ut,Rt,ie,Be,Ae.width,Ae.height,St,be,Ae.data):U.texSubImage3D(Tt,ut,Rt,ie,Be,At,dt,St,be,ln,Ae):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ut,Rt,ie,At,dt,be,ln,Ae.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ut,Rt,ie,Ae.width,Ae.height,be,Ae.data):U.texSubImage2D(U.TEXTURE_2D,ut,Rt,ie,At,dt,be,ln,Ae);ct.pixelStorei(U.UNPACK_ROW_LENGTH,yn),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ue),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,cs),ct.pixelStorei(U.UNPACK_SKIP_ROWS,cn),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,$a),ut===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&U.generateMipmap(Tt),ct.unbindTexture()},this.initRenderTarget=function(b){Gt.get(b).__webglFramebuffer===void 0&&Yt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Yt.setTextureCube(b,0):b.isData3DTexture?Yt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Yt.setTexture2DArray(b,0):Yt.setTexture2D(b,0),ct.unbindTexture()},this.resetState=function(){W=0,H=0,K=null,ct.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var jg={type:"change"},Qu={type:"start"},Qg={type:"end"},_c=new Ss,Kg=new sn,hw=Math.cos(70*cc.DEG2RAD),Ze=new F,An=2*Math.PI,pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ku=1e-6,xc=class extends ba{constructor(t,e=null){super(t,e),this.state=pe.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hn.ROTATE,MIDDLE:Hn.DOLLY,RIGHT:Hn.PAN},this.touches={ONE:ii.ROTATE,TWO:ii.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new an,this._lastTargetPosition=new F,this._quat=new an().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new yr,this._sphericalDelta=new yr,this._scale=1,this._panOffset=new F,this._rotateStart=new Et,this._rotateEnd=new Et,this._rotateDelta=new Et,this._panStart=new Et,this._panEnd=new Et,this._panDelta=new Et,this._dollyStart=new Et,this._dollyEnd=new Et,this._dollyDelta=new Et,this._dollyDirection=new F,this._mouse=new Et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=dw.bind(this),this._onPointerDown=uw.bind(this),this._onPointerUp=fw.bind(this),this._onContextMenu=vw.bind(this),this._onMouseWheel=gw.bind(this),this._onKeyDown=_w.bind(this),this._onTouchStart=xw.bind(this),this._onTouchMove=yw.bind(this),this._onMouseDown=pw.bind(this),this._onMouseMove=mw.bind(this),this._interceptControlDown=Sw.bind(this),this._interceptControlUp=Mw.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=pe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(jg),this.update(),this.state=pe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ze.copy(e).sub(this.target),Ze.applyQuaternion(this._quat),this._spherical.setFromVector3(Ze),this.autoRotate&&this.state===pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=An:i>Math.PI&&(i-=An),s<-Math.PI?s+=An:s>Math.PI&&(s-=An),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ze.setFromSpherical(this._spherical),Ze.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ze),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ze.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ze.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(_c.origin.copy(this.object.position),_c.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(_c.direction))<hw?this.object.lookAt(this.target):(Kg.setFromNormalAndCoplanarPoint(this.object.up,this.target),_c.intersectPlane(Kg,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ku||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ku||this._lastTargetPosition.distanceToSquared(this.target)>Ku?(this.dispatchEvent(jg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?An/60*this.autoRotateSpeed*t:An/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ze.setFromMatrixColumn(e,0),Ze.multiplyScalar(-t),this._panOffset.add(Ze)}_panUp(t,e){this.screenSpacePanning===!0?Ze.setFromMatrixColumn(e,1):(Ze.setFromMatrixColumn(e,0),Ze.crossVectors(this.object.up,Ze)),Ze.multiplyScalar(t),this._panOffset.add(Ze)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ze.copy(s).sub(this.target);let r=Ze.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(An*this._rotateDelta.x/e.clientHeight),this._rotateUp(An*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(An*this._rotateDelta.x/e.clientHeight),this._rotateUp(An*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function uw(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function dw(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function fw(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qg),this.state=pe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function pw(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Hn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=pe.DOLLY;break;case Hn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=pe.ROTATE}break;case Hn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=pe.PAN}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(Qu)}function mw(n){switch(this.state){case pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function gw(n){this.enabled===!1||this.enableZoom===!1||this.state!==pe.NONE||(n.preventDefault(),this.dispatchEvent(Qu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Qg))}function _w(n){this.enabled!==!1&&this._handleKeyDown(n)}function xw(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ii.ROTATE:if(this.enableRotate===!1){this.state=pe.NONE;break}this._handleTouchStartRotate(n),this.state=pe.TOUCH_ROTATE;break;case ii.PAN:if(this.enablePan===!1){this.state=pe.NONE;break}this._handleTouchStartPan(n),this.state=pe.TOUCH_PAN;break;default:this.state=pe.NONE}break;case 2:switch(this.touches.TWO){case ii.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=pe.TOUCH_DOLLY_PAN;break;case ii.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=pe.TOUCH_DOLLY_ROTATE;break;default:this.state=pe.NONE}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(Qu)}function yw(n){switch(this._trackPointer(n),this.state){case pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=pe.NONE}}function vw(n){this.enabled!==!1&&n.preventDefault()}function Sw(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Mw(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var td=new sn,yc=new As,Cr=new Et,ed=new F,vc=class extends xc{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:Hn.PAN,MIDDLE:Hn.DOLLY,RIGHT:Hn.ROTATE},this.touches={ONE:ii.PAN,TWO:ii.DOLLY_ROTATE},this._panWorldStart=new F}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;td.setFromNormalAndCoplanarPoint(this.object.up,this.target);let i=this.domElement.getBoundingClientRect();Cr.x=(t.clientX-i.left)/i.width*2-1,Cr.y=-((t.clientY-i.top)/i.height)*2+1,yc.setFromCamera(Cr,this.object),yc.ray.intersectPlane(td,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let i=this.domElement.getBoundingClientRect();Cr.x=(t.clientX-i.left)/i.width*2-1,Cr.y=-((t.clientY-i.top)/i.height)*2+1,yc.setFromCamera(Cr,this.object),yc.ray.intersectPlane(td,ed)&&(ed.sub(this._panWorldStart),this._panOffset.copy(ed).negate(),this.update())}};var Sc=class extends Ui{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new _i;t.deleteAttribute("uv");let e=new Vn({side:on}),i=new Vn,s=new Sa(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ne(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new zn(t,i,6),o=new fn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ne(t,Ir(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ne(t,Ir(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ne(t,Ir(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Ne(t,Ir(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new Ne(t,Ir(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let m=new Ne(t,Ir(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ir(n){return new ga({color:0,emissive:16777215,emissiveIntensity:n})}var bw=[0,0,5,9,14,20,27],t0=60,e0="varying vec2 vWay; varying float vRim; uniform float uPower; uniform vec3 uTint;";function n0(){let n={uPower:{value:1},uTint:{value:null}},t=new Bi(1,1,20,1,!0).rotateZ(Math.PI/2).translate(.5,0,0),e=new tn;e.setAttribute("position",new Ue(new Float32Array([0,0,0,1,0,-1,1,0,1]),3)),e.setAttribute("normal",new Ue(new Float32Array([0,1,0,0,1,0,0,1,0]),3));let i=(u,m)=>{let g=new zn(u,new Gn({uniforms:n,transparent:!0,depthWrite:!1,side:Wn,blending:wa,vertexShader:`${e0} void main() { vWay = vec2(position.x, position.z / max(position.x, .001)); vec4 at = modelViewMatrix * instanceMatrix * vec4(position, 1.); vec3 n = normalize(mat3(modelViewMatrix) * mat3(instanceMatrix) * (normal / vec3(1., 1., 1.))); vRim = abs(dot(n, normalize(at.xyz))); gl_Position = projectionMatrix * at; }`,fragmentShader:`${e0} void main() { ${m} gl_FragColor = vec4(uTint * a * uPower, 1.); }`}),t0*2);return g.frustumCulled=!1,g.renderOrder=4,g.count=0,g},s=i(t,"float a = pow(max(0., 1. - vWay.x), 1.6) * smoothstep(0., .75, vRim) * .42 + pow(max(0., 1. - vWay.x * 9.), 2.) * .5;"),r=i(e,"float a = pow(max(0., 1. - vWay.x), 1.3) * smoothstep(.0, .1, vWay.x) * pow(max(0., 1. - abs(vWay.y)), 1.4) * .3;"),[a,o,l,c,h]=[new le,new an,new F,new F,new F(0,1,0)];function d(u,m,g){let _=0;u.slice(0,t0).forEach((f,p)=>{let y=bw[f.level]*g;for(let S=0;S<(f.level>3?2:1);S++){let v=m*(.22+p%3*.035)*(p%2?1:-1)+p*2.1+S*Math.PI;o.setFromAxisAngle(h,v);let A=.055+f.level*.006;s.setMatrixAt(_,a.compose(l.set(f.x,f.y+.08,f.z),o,c.set(Math.max(y,.001),Math.max(y*A,.001),Math.max(y*A,.001)))),r.setMatrixAt(_,a.compose(l.set(f.x,.07,f.z),o,c.set(Math.max(y*1.15,.001),1,Math.max(y*.19,.001)))),_++}});for(let f of[s,r])f.count=_,f.instanceMatrix.needsUpdate=!0}return{air:s,sea:r,u:n,turn:d}}var Xn=384,za=9,[i0,ww]=[Math.cos(Math.PI/6),Math.sin(Math.PI/6)];function Aw(n,t){let[e,i]=[Math.abs(n),Math.abs(t)],s=Math.max(e,e*ww+i*i0)-i0;return s<.35?s:Math.hypot(Math.max(0,e-.8),Math.max(0,i-.8))*.35+s*.65}function s0(){let n=new Uint16Array(Xn*Xn*2),t=new Ms(n,Xn,Xn,Si,pn);t.minFilter=t.magFilter=We;let e={value:new ye(0,0,1,1)};function i(s,r){let a=s.map(p=>_e(p.q,p.r)),o=a.map(p=>p[0]),l=a.map(p=>p[1]),c=s.length?[Math.min(...o),Math.max(...o),Math.min(...l),Math.max(...l)]:[0,0,0,0],h=Math.max(c[1]-c[0],c[3]-c[2])/2+za+3,[d,u]=[(c[0]+c[1])/2,(c[2]+c[3])/2];e.value.set(d-h,u-h,1/(2*h),1/(2*h));let m=2*h/Xn,g=new Float32Array(Xn*Xn).fill(za),_=new Float32Array(Xn*Xn),f=(p,y,S,v)=>{let[A,T]=[Math.max(0,Math.floor((p-S-d+h)/m)),Math.min(Xn-1,Math.ceil((p+S-d+h)/m))],[x,w]=[Math.max(0,Math.floor((y-S-u+h)/m)),Math.min(Xn-1,Math.ceil((y+S-u+h)/m))];for(let C=x;C<=w;C++)for(let R=A;R<=T;R++)v(C*Xn+R,d-h+(R+.5)*m-p,u-h+(C+.5)*m-y)};a.forEach(([p,y],S)=>f(p,y,s[S].inland?1.2:za,(v,A,T)=>{let x=Aw(A,T);x<g[v]&&(g[v]=x)}));for(let p of r)f(p.x,p.z,p.reach*2.2,(y,S,v)=>{_[y]+=p.strength*Math.exp(-(S*S+v*v)/(p.reach*p.reach)*1.6)});for(let p=0;p<g.length;p++)n[p*2]=vr.toHalfFloat(g[p]),n[p*2+1]=vr.toHalfFloat(_[p]);t.needsUpdate=!0}return{draw:i,uniforms:{tField:{value:t},uFrame:e}}}var Mc=`
float hash2(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float soft2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash2(i), hash2(i + vec2(1., 0.)), f.x), mix(hash2(i + vec2(0., 1.)), hash2(i + 1.), f.x), f.y); }
float fog2(vec2 p) { return soft2(p) * .62 + soft2(p * 2.13 + 7.1) * .38; }`,Ga="float flatAt(vec2 p) { float d = distance(p, uSweep.xy); return smoothstep(0., .03, uFlat * 1.03 - d / (d + uSweep.z)); }",bc=`
uniform float uNow, uFlat; uniform vec3 uSweep;
${Ga}
float risen(float born) { if (born < 0.) return 1.; float t = clamp((uNow - born) / 1.5, 0., 1.) - 1.; return 1. + 2.2 * t * t * t + 1.2 * t * t; }
float grown(float born) { if (born < 0.) return 1.; float t = clamp((uNow - born - 1.1) / .8, 0., 1.) - 1.; return max(0., 1. + 2.7 * t * t * t + 1.7 * t * t); }`;var o0={heather:["#80607a","#5f6a40","#5b5558",0],pine:["#48663f","#66794a","#675d50",0],barley:["#c49d52","#a98b4a","#85694c",1],chalk:["#7a9455","#94a566","#dcd6c6",0],blossom:["#849c5e","#a0ae70","#74665c",0],basalt:["#5f7549","#474c4d","#3b4046",2],dune:["#e0c68d","#cfae72","#bf9c69",3],birch:["#d3dcdc","#a9b5aa","#77838d",0]},i2=Object.keys(o0);function Tw(){let[n,t,e]=[[],[],[]],i=(r,a,o,l)=>{for(let[c,h,d]of[r,a,o])n.push(c,0,h),e.push(d),t.push(...l)};for(let r=0;r<6;r++){let[a,o]=Ei(r,.985),[l,c]=Ei(r+1,.985),[h,d]=Ei(r,.93),[u,m]=Ei(r+1,.93),[g,_]=[(a+l)/1.7,(o+c)/1.7];i([0,0,2],[u,m,2],[h,d,2],[0,1,0]);for(let[f,p]of[[[[h,d,2],[u,m,2],[l,c,1],[a,o,1]],.75],[[[a,o,1],[l,c,1],[l,c,0],[a,o,0]],0]])i(f[0],f[1],f[2],[g,p,_]),i(f[0],f[2],f[3],[g,p,_])}let s=new tn;return s.setAttribute("position",new Ue(new Float32Array(n),3)),s.setAttribute("normal",new Ue(new Float32Array(t),3)),s.setAttribute("aPart",new Ue(new Float32Array(e),1)),s}var r0=`attribute float aPart; attribute vec4 aTile; ${bc}
float topOf() { float up = risen(aTile.w); return mix(mix(-1.5, aTile.x, up), aTile.x < 0. ? -3. : .04, flatAt(instanceMatrix[3].xz)); }`,a0="vec3 transformed = position; float top = topOf(); transformed.y = aPart > 1.5 ? top : aPart > .5 ? top - .055 : -3.4; transformed.xz *= mix(1., 1.05, flatAt(instanceMatrix[3].xz));";function l0(n){let t=Tw(),e=new Vn({roughness:.92,envMapIntensity:.5});e.onBeforeCompile=a=>{Object.assign(a.uniforms,n),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${r0}
attribute vec3 aTurf, aTurf2, aRock, aInk; varying vec3 vTurf, vTurf2, vRock, vInk, vAt; varying vec4 vTile; varying float vTop; varying vec3 vN; varying vec2 vMid;`).replace("#include <begin_vertex>",`${a0} vTurf = aTurf; vTurf2 = aTurf2; vRock = aRock; vInk = aInk; vTile = aTile; vTop = top; vN = normal; vMid = instanceMatrix[3].xz; vAt = (instanceMatrix * vec4(transformed, 1.)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTurf, vTurf2, vRock, vInk, vAt; varying vec4 vTile; varying float vTop; varying vec3 vN; varying vec2 vMid; uniform sampler2D tField; uniform vec4 uFrame; uniform float uFlat, uNight, uTime, uNow; uniform vec3 uLamp; uniform vec3 uPick, uSweep;
${Mc}
${Ga}`).replace("#include <color_fragment>",`float side = 1. - smoothstep(.3, .6, vN.y); float under = vTop - vAt.y; float round = atan(vN.x, vN.z); vec2 wall = vec2(dot(vAt.xz, vec2(vN.z, -vN.x)), vAt.y);
float patchy = fog2(vAt.xz * 1.15 + 4.); vec3 turf = mix(vTurf, vTurf2, smoothstep(.38, .66, patchy)); float grain = fog2(vAt.xz * 9.);
turf *= .84 + .32 * grain;
if (vTile.y > .5 && vTile.y < 1.5) turf *= .86 + .2 * smoothstep(.2, .6, abs(fract((vAt.x * .5 + vAt.z * .87) * 3.6 + grain * .1) - .5) * 2.);
if (vTile.y > 1.5 && vTile.y < 2.5) turf = mix(turf, vRock * 1.35, smoothstep(.45, .6, fog2(vAt.xz * 2.3)) * .8);
if (vTile.y > 2.5) turf *= .93 + .12 * sin((vAt.x * .8 + vAt.z * .4 + patchy * 1.6) * 13.);
turf *= .94 + .12 * vTile.z;
float joint = fract(vAt.y * 1.55 + vTile.z * 7. + floor(wall.x * 2.02 + 40.) * .37); float block = hash2(vec2(floor(vAt.y * 1.55 + vTile.z * 7. + floor(wall.x * 2.02 + 40.) * .37), vTile.z * 91. + floor(wall.x * 2.02 + 40.)));
vec3 rock = vRock * (.72 + .42 * block) * (.86 + .28 * fog2(vec2(wall.x * 5. + vTile.z * 30., vAt.y * 3.)));
rock *= mix(.55, 1., smoothstep(0., .09, joint) * smoothstep(1., .94, joint)); rock *= mix(.62, 1., smoothstep(.0, .12, abs(fract(wall.x * 2.02) - .5) * 2. > .88 ? 0. : 1.));
rock = mix(rock * vec3(.42, .5, .46), rock, smoothstep(.02, .34, vAt.y + .12 * fog2(wall * 5.)));
float lip = .1 + .15 * fog2(vec2(wall.x * 4.2 + round * 3., vTile.z * 20.)); vec3 body = mix(rock, turf * .82, smoothstep(lip + .03, lip - .02, under));
diffuseColor.rgb = vTile.x < 0. ? vRock * (.8 + .4 * patchy) : mix(turf, body, side);
vec2 lampAt = (vAt.xz - uFrame.xy) * uFrame.zw; float lamp = texture2D(tField, lampAt).g;`).replace("#include <emissivemap_fragment>",`totalEmissiveRadiance += diffuseColor.rgb * uLamp * lamp * uNight * 1.5;
float age = uNow - vTile.w; if (vTile.w >= 0.) totalEmissiveRadiance += (diffuseColor.rgb + .12) * vec3(1., .8, .45) * smoothstep(.9, 1.5, age) * smoothstep(8., 3.5, age) * .55; // new ground glows for a while
totalEmissiveRadiance += vec3(.9, .82, .5) * .3 * step(distance(vMid, uPick.xy), .1) * uPick.z;`).replace("#include <opaque_fragment>",`outgoingLight = mix(outgoingLight, vInk, flatAt(vMid));
#include <opaque_fragment>`)};let i=new es({depthPacking:La});i.onBeforeCompile=a=>{Object.assign(a.uniforms,n),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${r0}`).replace("#include <begin_vertex>",a0)};let s=null;function r(a,o){let l=Ew(a),c=[...a.tiles,...l];s?.dispose(),s?.removeFromParent(),s=new zn(t.clone(),e,c.length),s.customDepthMaterial=i,s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1;let h={aTile:new Float32Array(c.length*4),aTurf:new Float32Array(c.length*3),aTurf2:new Float32Array(c.length*3),aRock:new Float32Array(c.length*3),aInk:new Float32Array(c.length*3)},d=new Dt;c.forEach((u,m)=>{let[g,_]=_e(u.q,u.r);s.instanceMatrix.array.set([1,0,0,0,0,1,0,0,0,0,1,0,g,0,_,1],m*16);let f=a.topics[u.of],[p,y,S,v]=u.depth?["#b9a878","#b9a878",u.depth>1?"#5f8f86":"#a59f78",0]:o0[f.climate],A=u.kind==="rock"&&f.tiles===1;h.aTile.set([u.high,v,xe("shade",u.q,u.r),o.get(u.n)??-1],m*4),[[h.aTurf,A?"#7d8272":p],[h.aTurf2,A?"#5c615c":y],[h.aRock,A?"#565c60":S],[h.aInk,u.depth?"#c0dbe0":f.ink]].forEach(([T,x])=>d.set(x).toArray(T,m*3))});for(let[u,m]of Object.entries(h))s.geometry.setAttribute(u,new kn(m,u==="aTile"?4:3));return s}return{build:r}}function Ew(n){let t=new Set(n.at.keys()),e=n.tiles,i=[];for(let s=1;s<=3;s++){let r=[];for(let a of e)for(let[o,l]of Yi(a.q,a.r)){let c=Se(o,l);t.has(c)||(t.add(c),r.push({q:o,r:l,of:a.of,depth:s,high:.05-s*.42-xe("shelf",o,l)*.42}))}i.push(...r),e=r}return i}var Rw="precision highp float; in vec3 position; out vec2 at; void main() { at = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",Cw=`precision highp float; precision highp int; in vec2 at; out vec4 ink; uniform sampler2D tMap, tDepth, tShade, tGlow; uniform vec2 texel; uniform mat4 unproject; uniform float focus, blur, glow, shade, time, flatness;
#define tap(map, spot) textureLod(map, spot, 0.)
`,h0=`vec3 view(vec2 p) { vec4 v = unproject * vec4(vec3(p, tap(tDepth, p).r) * 2. - 1., 1.); return v.xyz / v.w; }
`,Iw=`${h0}
void main() {
  vec3 p = view(at); if (-p.z > 700.) { ink = vec4(1.); return; }
  vec3 l = view(at - vec2(texel.x, 0.)), r = view(at + vec2(texel.x, 0.)), d = view(at - vec2(0., texel.y)), u = view(at + vec2(0., texel.y));
  vec3 x = abs(l.z - p.z) < abs(r.z - p.z) ? p - l : r - p, y = abs(d.z - p.z) < abs(u.z - p.z) ? p - d : u - p;
  vec3 n = normalize(cross(x, y)); float spin = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2832, sum = 0.;
  float reach = clamp(.9 / -p.z * 2.2, 3. * texel.y, .09);
  for (int i = 0; i < 12; i++) {
    float a = spin + float(i) * 2.39996, s = sqrt((float(i) + .5) / 12.) * reach;
    vec3 v = view(at + vec2(cos(a) * texel.x / texel.y, sin(a)) * s) - p; float q = dot(v, v);
    sum += max(0., dot(v, n) - .03) / (q + .05) * smoothstep(1.6, .3, q);
  }
  ink = vec4(clamp(1. - sum * .13, 0., 1.), 0., 0., 1.);
}`,Pw="void main() { vec3 c = min(tap(tMap, at).rgb, vec3(6.)); float m = max(c.r, max(c.g, c.b)); ink = vec4(c * smoothstep(1.35, 2.6, m), 1.); }",Dw="void main() { vec2 h = texel * .75; ink = .25 * (tap(tMap, at + h) + tap(tMap, at - h) + tap(tMap, at + vec2(h.x, -h.y)) + tap(tMap, at + vec2(-h.x, h.y))); }",Lw="void main() { vec2 h = texel; vec4 c = tap(tMap, at) * 4.; for (int i = 0; i < 4; i++) { vec2 e = i == 0 ? vec2(h.x, 0.) : i == 1 ? vec2(-h.x, 0.) : i == 2 ? vec2(0., h.y) : vec2(0., -h.y); c += tap(tMap, at + e) * 2. + tap(tMap, at + e + e.yx) ; } ink = c / 16. + tap(tGlow, at); }",c0=`${h0}
float zone(float z) { return clamp(abs(z - focus) / focus * 2.6 - .34, 0., 1.); }
void main() {
  float z = -view(at).z; float own = zone(z); vec3 c = tap(tMap, at).rgb; float all = 1.;
#ifdef FINE
  float dark = 0., weight = 0.;
  for (int i = 0; i < 16; i++) { vec2 e = at + (vec2(i % 4, i / 4) - 1.5) * texel * 2.; float w = 1. / (1. + abs(-view(e).z - z) * 4.); dark += tap(tShade, e).r * w; weight += w; }
  float hold = mix(1., dark / weight, shade);
  if (blur > .5) for (int i = 0; i < 22; i++) {
    float a = float(i) * 2.39996, s = sqrt((float(i) + .5) / 22.); vec2 e = at + vec2(cos(a), sin(a)) * s * blur * texel;
    float ez = -view(e).z, wide = ez > z ? min(own, zone(ez)) : zone(ez); float w = smoothstep(s - .12, s + .12, wide);
    c += min(tap(tMap, e).rgb, vec3(4.)) * w; all += w;
  }
  c = c / all * hold;
#endif
  c += tap(tGlow, at).rgb * glow;
  float edge = length((at - .5) * vec2(1.1, 1.)); vec3 film = max(c, 0.) * .66 * (1. - .4 * smoothstep(.36, .84, edge));
  film = clamp(film * (2.51 * film + .03) / (film * (2.43 * film + .59) + .14), 0., 1.); // rolls whites off like film
  film = mix(vec3(dot(film, vec3(.25, .65, .1))), film, .93);
  c = mix(film, c, flatness);
  c = mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c));
  ink = vec4(c + (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)) + time)) - .5) / 255., 1.);
}`;function u0(n,t,e){let i=new ws(-1,1,1,-1,0,1),s=new Ui,r=Object.fromEntries(["tMap","tDepth","tShade","tGlow"].map(f=>[f,{value:null}]));Object.assign(r,{texel:{value:new Et},unproject:{value:new le},focus:{value:100},blur:{value:9},glow:{value:.5},shade:{value:1},time:{value:0},flatness:{value:0}});let a=(f,p={})=>new gr({glslVersion:Fa,vertexShader:Rw,fragmentShader:Cw+f,uniforms:r,defines:p,depthTest:!1,depthWrite:!1,blending:zi}),o={ao:a(Iw),bright:a(Pw),soften:a(Dw),spread:a(Lw),lens:a(c0,{FINE:""}),plain:a(c0)},l=new Ne(new ki(2,2),o.plain);l.frustumCulled=!1,s.add(l);let c={type:pn,minFilter:We,magFilter:We,depthBuffer:!1},h=new Qe(4,4,{type:pn,samples:4});h.depthTexture=new ni(4,4,Ln),h.depthTexture.minFilter=h.depthTexture.magFilter=Pe;let d=new Qe(4,4,c),u=Array.from({length:5},()=>new Qe(4,4,c)),m=Array.from({length:4},()=>new Qe(4,4,c)),g=!0;function _(f,p,y){l.material=f,r.tMap.value=y.texture,r.texel.value.set(1/y.width,1/y.height),n.setRenderTarget(p),n.render(s,i)}return{uniforms:r,set fine(f){g=f},resize(f,p){let[y,S]=[Math.max(4,Math.round(f)),Math.max(4,Math.round(p))];h.setSize(y,S),d.setSize(y>>1,S>>1),u.forEach((v,A)=>v.setSize(Math.max(2,y>>A+1),Math.max(2,S>>A+1))),m.forEach((v,A)=>v.setSize(Math.max(2,y>>A+1),Math.max(2,S>>A+1)))},render(){n.setRenderTarget(h),n.render(t,e),r.tDepth.value=h.depthTexture,r.unproject.value.copy(e.projectionMatrixInverse),g&&_(o.ao,d,h),_(o.bright,u[0],h);for(let f=1;f<u.length;f++)_(o.soften,u[f],u[f-1]);for(let f=m.length-1;f>=0;f--)r.tGlow.value=u[f].texture,_(o.spread,m[f],m[f+1]??u[f+1]);r.tShade.value=d.texture,r.tGlow.value=m[0].texture,_(g?o.lens:o.plain,null,h)}}}function f0(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new tn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,m=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,d=[];for(let u=0;u<n.length;++u){let m=n[u].index;for(let g=0;g<m.count;++g)d.push(m.getX(g)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=d0(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let m=[];for(let _=0;_<a[h].length;++_)m.push(a[h][_][u]);let g=d0(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function d0(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Sn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ue(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,m=h.count;u<m;u++)for(let g=0;g<e;g++){let _=h.getComponent(u,g);o.setComponent(u+d,g,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Nw=new Float64Array(1),l2=new Int32Array(Nw.buffer);var Fw=new Dt;function vt(n,t,{at:e=[0,0,0],turn:i=[0,0,0],size:s=[1,1,1],tip:r=t,glow:a=0}={}){let o=(n.index?n.toNonIndexed():n).scale(...s).rotateX(i[0]).rotateZ(i[2]).rotateY(i[1]);o.computeVertexNormals(),o.computeBoundingBox();let{min:l,max:c}=o.boundingBox,[h,d]=[new Dt(t),new Dt(r)],u=o.attributes.position.count,m=new Float32Array(u*3);for(let g=0;g<u;g++)Fw.copy(h).lerp(d,(o.attributes.position.getY(g)-l.y)/(c.y-l.y||1)).toArray(m,g*3);return o.translate(...e),o.setAttribute("color",new Ue(m,3)),o.setAttribute("aGlow",new Ue(new Float32Array(u).fill(a),1)),o.deleteAttribute("uv"),o}var Te=(n,t,e,i=10)=>new bs(t,n,e,i).translate(0,e/2,0),Dr=(n,t,e=7)=>new Bi(n,t,e).translate(0,t/2,0),qn=(n,t,e)=>new _i(n,t,e).translate(0,t/2,0);function Je(n,t,e=1,i=.22){let s=new ma(n,e),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=1-i/2+i*xe(t,r.getX(a).toFixed(3),r.getY(a).toFixed(3),r.getZ(a).toFixed(3));r.setXYZ(a,r.getX(a)*o,r.getY(a)*o,r.getZ(a)*o)}return s}var ke=(...n)=>f0(n.flat()),p0=(n,t,e,i="#6d5140")=>ke(vt(Te(.055,.035,.5,5),i),vt(Je(.36,n),t,{at:[0,.72,0],tip:e}),vt(Je(.25,`${n}2`),t,{at:[.22,.56,.08],tip:e}),vt(Je(.23,`${n}3`),t,{at:[-.17,.6,-.14],tip:e}),vt(Je(.2,`${n}4`),t,{at:[.02,1,.05],tip:e})),_0=(n,t,e)=>[vt(Te(t*1.45,t*1.45,.045,14),"#3c4147",{at:[0,n-.05,0]}),vt(new xi(t*.78,10,8),"#fff0c4",{at:[0,n+t*1.05,0],glow:e}),...[0,1,2,3,4,5].map(i=>vt(Te(.012,.012,t*2.1,3),"#3c4147",{at:[Math.cos(i*1.047)*t,n,Math.sin(i*1.047)*t]}))];function wc(n,t,e,i,s){let r=t*.62,a=d=>t+(r-t)*d,o=[vt(Te(t*1.35,t*1.2,.16,14),"#a9a69c",{at:[0,-.04,0]})],l=i*2+1;for(let d=0;d<l;d++)o.push(vt(Te(a(d/l),a((d+1)/l),n/l+.004,16),d%2?e:"#f4f1e8",{at:[0,.1+n*d/l,0]}));for(let d=0;d<Math.round(n*1.1);d++){let u=(d+.7)/(n*1.1);o.push(vt(qn(.09,.14,.04),"#ffdf9c",{at:[Math.sin(d*2.1)*a(u)*.97,.1+n*u,Math.cos(d*2.1)*a(u)*.97],turn:[0,d*2.1,0],glow:.7}))}let c=n+.14,h=r*.82;return o.push(vt(Te(r*1.1,r*1.55,.09,16),"#e4dfd2",{at:[0,c-.09,0]}),..._0(c+.05,h,s),vt(Dr(h*1.45,h*1.25,12),e,{at:[0,c+h*2.1,0]}),vt(new xi(h*.2,6,5),e,{at:[0,c+h*3.45,0]})),o.push(vt(new mr(r*1.5,.014,4,20),"#3c4147",{at:[0,c+.17,0],turn:[Math.PI/2,0,0]})),ke(o)}var m0="#b8392f",Ac=[.3,.46,.86,1.5,2.35,3.25,3.7],x0=[ke([0,1,2,3].map(n=>vt(Je(.2-n*.035,`cairn${n}`,0,.3),"#8b8d8a",{at:[0,.09+n*.15,0],size:[1,.55,1],tip:"#b5b5ac"}))),ke(vt(Te(.05,.03,.34,5),"#5c4a3a",{turn:[.25,0,0],at:[0,0,-.1]}),vt(Te(.05,.03,.34,5),"#5c4a3a",{turn:[-.2,2,.1],at:[.08,0,.06]}),vt(Te(.05,.03,.34,5),"#5c4a3a",{turn:[-.2,4,-.1],at:[-.08,0,.06]}),vt(Te(.1,.19,.13,8),"#33363a",{at:[0,.3,0]}),vt(Dr(.13,.28,6),"#ff9a3c",{at:[0,.4,0],tip:"#ffe08a",glow:1.4})),ke(vt(Te(.3,.27,.12,8),"#a9a69c"),vt(qn(.13,.62,.13),"#f4f1e8",{at:[0,.1,0]}),..._0(.76,.13,1.6),vt(Dr(.2,.17,8),"#2f5d6b",{at:[0,1.03,0]})),wc(1.15,.33,"#2f5d6b",0,2),wc(1.95,.4,m0,1,2.6),wc(2.8,.46,m0,2,3.4)];x0.push(ke(wc(3.2,.5,"#234a63",3,4),vt(Te(.95,.9,.12,6),"#b9b3a4",{at:[0,-.02,0]})));var g0=(n,t)=>ke(vt(qn(.62,.32,.42),n),...[-1,1].map(i=>vt(qn(.72,.045,.34),t,{turn:[i*.62,0,0],at:[0,.41,i*.125]})),...[-1,1].map(i=>vt(new bs(.21,.21,.61,3),n,{size:[.6,1,1.03],turn:[0,0,Math.PI/2],at:[0,.36,0]})).slice(0,1),vt(qn(.1,.24,.1),"#8d7f74",{at:[.2,.42,.05]}),vt(qn(.09,.19,.02),"#4d5a55",{at:[0,0,.215]}),...[-.19,.19].map(i=>vt(qn(.1,.1,.02),"#ffd88a",{at:[i,.13,.215],glow:1.1})),vt(qn(.1,.1,.02),"#ffd88a",{at:[0,.13,-.215],glow:1.1}),vt(qn(.02,.1,.1),"#ffd88a",{at:[.315,.13,0],glow:1.1})),Pr=(n,t,e,i,s=.35)=>ke(Array.from({length:n},(r,a)=>vt(new Bi(.022,t*(.7+.5*xe("b",a)),3).translate(0,t/2,0),e,{tip:i,turn:[s*(.3+xe("l",a)),a*2.4,0],at:[Math.cos(a*2.4)*.07,0,Math.sin(a*2.4)*.07]}))),nd={...Object.fromEntries(x0.map((n,t)=>[`light${t}`,n])),sprout:ke(vt(Dr(.09,.05,6),"#6b5442"),vt(Je(.055,"s1",0),"#7fae4c",{at:[.045,.13,0],size:[1.3,.6,.8],tip:"#b9da72"}),vt(Je(.055,"s2",0),"#7fae4c",{at:[-.045,.15,0],size:[1.3,.6,.8],tip:"#b9da72"}),vt(Te(.012,.01,.14,4),"#7fae4c")),pine:ke(vt(Te(.055,.04,.3,5),"#5f4636"),...[[.36,.55,.18],[.29,.5,.48],[.2,.45,.78]].map(([n,t,e],i)=>vt(Dr(n,t,8),"#274f3b",{at:[0,e,0],turn:[0,i,0],tip:"#5b8a55"}))),oak:p0("oak","#47713a","#8fb553"),blossom:p0("blossom","#d27f97","#fbdde0"),birch:ke(vt(Te(.035,.022,.95,5),"#e8e6df"),vt(Je(.27,"birch"),"#c7a64a",{at:[0,.95,0],size:[.85,1.35,.85],tip:"#efd98a"}),vt(Je(.16,"birch2"),"#c7a64a",{at:[.13,.68,.05],tip:"#efd98a"})),gorse:ke(vt(Je(.2,"g1"),"#4c6238",{at:[0,.12,0],size:[1,.75,1],tip:"#a56f97"}),vt(Je(.15,"g2"),"#5a6b3c",{at:[.2,.09,.09],tip:"#c48bb4"}),vt(Je(.13,"g3"),"#4c6238",{at:[-.13,.08,.16],tip:"#b57aa6"})),thorn:ke(vt(Te(.06,.03,.42,5),"#5d4c40",{turn:[0,0,-.25]}),vt(Je(.32,"t1"),"#57693b",{at:[.2,.55,0],size:[1.25,.6,.9],tip:"#93a358"}),vt(Je(.2,"t2"),"#57693b",{at:[.42,.66,.05],size:[1.2,.6,.9],tip:"#a5b567"})),sheaf:ke(Pr(9,.34,"#b98a35","#f3d684",.3),vt(Te(.05,.05,.03,6),"#8a6a35",{at:[0,.13,0]})),barley:Pr(8,.24,"#c0963c","#f1d47e",.22),grass:Pr(6,.17,"#5f8440","#a9c566"),marram:Pr(8,.32,"#93995a","#dcd6a0",.5),frost:Pr(5,.15,"#94a69c","#f2f6f2"),ling:Pr(6,.13,"#6d5a4d","#c98fbd",.5),stone:ke(vt(Je(.17,"st",0,.35),"#77787a",{size:[1.2,.7,1],at:[0,.06,0],tip:"#a7a8a4"}),vt(Je(.09,"st2",0,.35),"#77787a",{at:[.2,.04,.08],tip:"#a7a8a4"})),organ:ke([[0,0,.62],[.19,0,.45],[-.09,.17,.5],[.1,.17,.3],[-.1,-.16,.36],[-.19,.01,.24]].map(([n,t,e])=>vt(Te(.11,.11,e,6),"#33383d",{at:[n,-.02,t],tip:"#6c7276"}))),white:g0("#f1ede2","#5b6a70"),rust:g0("#e9dcc4","#a5503c"),sheep:ke(vt(Je(.085,"sh",1,.12),"#efece4",{at:[0,.115,0],size:[1,.85,1.35]}),vt(Je(.038,"sh2",0,.1),"#3d3a38",{at:[0,.15,.13]}),...[[1,1],[1,-1],[-1,1],[-1,-1]].map(([n,t])=>vt(Te(.011,.011,.06,3),"#3d3a38",{at:[n*.04,0,t*.065]}))),sail:ke(vt(qn(.24,.12,.72),"#8c4a34",{tip:"#b86d4a",at:[0,-.03,0]}),vt(Dr(.12,.26,4),"#8c4a34",{turn:[Math.PI/2,0,0],at:[0,.03,.34]}),vt(Te(.014,.01,.95,4),"#6b533f",{at:[0,.05,.05]}),vt(new Bi(.3,.78,3).scale(.08,1,1),"#f5efe0",{at:[0,.6,-.1]}),vt(new xi(.03,6,4),"#ffd88a",{at:[0,1.03,.05],glow:1.2})),plank:vt(qn(.3,.05,.13),"#8d7457",{tip:"#b39875"}),post:vt(Te(.028,.028,.95,5),"#6a5542",{at:[0,-.72,0]}),slab:vt(Te(.13,.12,.05,7),"#b5ae9d",{size:[1.1,1,.8],tip:"#d8d2c0"}),tree:ke(vt(Te(.2,.1,1.2,7),"#6d5140"),...[[0,1.75,0,.75],[.6,1.35,.1,.5],[-.55,1.45,.2,.52],[.1,1.35,-.6,.5],[.05,1.4,.58,.46],[.1,2.3,.05,.42]].map(([n,t,e,i],s)=>vt(Je(i,`great${s}`,2,.16),"#3f7a5c",{at:[n,t,e],tip:"#d9cf6a"})),...Array.from({length:14},(n,t)=>vt(new xi(.045,6,4),"#ffe9a8",{at:[Math.cos(t*2.4)*.85,1.15+t%5*.27,Math.sin(t*2.4)*.85],glow:1.6}))),henge:ke(Array.from({length:7},(n,t)=>{let e=t/7*6.283;return vt(qn(.22,.95+.25*xe("he",t),.13),"#7f8583",{tip:"#b3b7ae",at:[Math.cos(e)*.62,-.02,Math.sin(e)*.62],turn:[0,Math.PI/2-e,0]})}),vt(new xi(.15,12,8),"#ffe9a8",{at:[0,.55,0],glow:2}),vt(Te(.16,.1,.38,7),"#8d9189")),rings:ke(vt(Te(.32,.2,.35,8),"#b9b3a4"),vt(Te(.04,.04,.35,6),"#a8823c",{at:[0,.3,0]}),...[[0,0,0],[1.1,.4,0],[Math.PI/2,0,.4],[.6,1.9,.5]].map((n,t)=>vt(new mr(.72-t*.05,.028,6,44),"#c79a45",{turn:n,at:[0,1.35,0],tip:"#f0d083"})),vt(new xi(.17,12,8),"#ffe9a8",{at:[0,1.35,0],glow:2.2}))};var Uw={heather:["thorn","ling","white"],pine:["pine","grass","rust"],barley:["sheaf","barley","rust"],chalk:["oak","grass","white"],blossom:["blossom","grass","white"],basalt:["organ","grass","white"],dune:["thorn","marram","rust"],birch:["birch","frost","rust"]},y0=new F(0,1,0),Ow=["rings","tree","henge"];function Bw(n,t){let e=[],i=new Set(n.ways.flatMap(s=>s.way.map(r=>Se(r.q,r.r))));for(let s of n.tiles){let r=n.topics[s.of],[a,o]=_e(s.q,s.r),l=t.get(s.n)??-1,c=(...p)=>xe(n.seed,s.q,s.r,...p),h=(p,y,S,v,A=c(p,y)*6.28)=>e.push({shape:p,x:a+y,y:s.high-.01,z:o+S,turn:A,size:v,born:l,tint:.88+.24*c("tint",y)}),d=(p,y,S)=>{let v=p/y*6.283+c("a")*6.283+c("j",p)*.7,A=S*(.75+.4*c("d",p));return[Math.cos(v)*A,Math.sin(v)*A]},[u,m,g]=Uw[r.climate],_=i.has(Se(s.q,s.r));if(s.kind==="rock"){if(h(`light${r.level}`,0,0,1,0),r.level<3)for(let p=0;p<3;p++)h("stone",...d(p,3,.62),.6+c("s",p)*.6);continue}if(r.level===6&&s===n.landmarks?.get(r.id)){h(Ow[s.of%3],0,0,.95);continue}if(s.card)if(s.stage<1)_?h("sprout",.5,.35,1.2):h("sprout",0,0,1.35);else{let p=_?1:[0,1,2,2,3,4][s.stage];for(let y=0;y<p;y++)h(u,..._?d(0,1,.66):p===1?d(0,1,.12):d(y,p,.5),[0,.42,.55,.78,.95,1.12][s.stage]*(.85+.3*c("z",y)))}else if(!_&&c("house")<.13){h(g,0,0,1.05);continue}else if(!_&&["chalk","heather","blossom"].includes(r.climate)&&c("flock")<.22)for(let p=0;p<4;p++)h("sheep",...d(p,4,.42),1.1+c("w",p)*.3);else r.climate==="heather"&&c("gorse")<.6?h("gorse",...d(0,1,.4),1.1):c("stone")<.22&&h("stone",...d(0,1,.45),1);let f=r.climate==="barley"&&!s.card?13:r.climate==="basalt"?3:6;for(let p=0;p<f;p++){let[y,S]=d(p*2.3,f,.25+.55*c("r",p));(!_||Math.hypot(y,S)>.45)&&h(m,y,S,.75+c("g",p)*.6)}}for(let s of n.ways)kw(n,s,t,e);return e}function kw(n,{way:t},e,i){let s=a=>n.at.get(Se(a.q,a.r))?.high??null,r=Math.max(...[t[0],t.at(-1)].map(a=>e.get(n.at.get(Se(a.q,a.r)).n)??-1));for(let a=1;a<t.length;a++){let[o,l]=[t[a-1],t[a]],[[c,h],[d,u]]=[_e(o.q,o.r),_e(l.q,l.r)],[m,g]=[s(o),s(l)],_=Math.atan2(d-c,u-h),f=.62,p=7;for(let y=0;y<p;y++){let S=(y+.5)/p;if(a===1&&S<.42||a===t.length-1&&S>.58)continue;let v=S<.5?m:g,A={x:c+(d-c)*S,z:h+(u-h)*S,born:r,tint:.85+.3*xe("p",a,y,c)};if(v!==null)i.push({...A,shape:"slab",y:v-.02,turn:xe(a,y)*6,size:.95,x:A.x+(xe("w",a,y)-.5)*.12});else{let[T,x]=[m===null?f:m,g===null?f:g],w=m===null&&g===null?f:m===null?f+(x-f)*S*.55:T+(f-T)*(.45+.55*S);if(i.push({...A,shape:"plank",y:Math.min(w,1.4)-.02,turn:_,size:1.35}),y%3===0)for(let C of[-.2,.2])i.push({...A,shape:"post",x:A.x+Math.cos(_)*C,z:A.z-Math.sin(_)*C,y:Math.min(w,1.4)+.05,turn:0,size:1.05})}}}}function v0(n){return n.topics.map(e=>{let[i,s]=_e(e.anchor.q,e.anchor.r);return{x:i,z:s,y:e.anchor.high+Ac[e.level],reach:[0,2.4,2.8,3.4,4,4.8,5.6][e.level],strength:[0,.7,.8,.9,1,1.1,1.2][e.level],level:e.level,topic:e.id}}).filter(e=>e.level>0)}function S0(n){let t=new Vn({vertexColors:!0,roughness:.85,envMapIntensity:.45,flatShading:!1}),e=`attribute float aGlow; attribute vec4 aBorn; varying float vGlow; varying vec3 vSpot; uniform float uTime; ${bc}`,i=`vec3 transformed = position; float grow = grown(aBorn.x) * (1. - smoothstep(0., .6, flatAt(instanceMatrix[3].xz))); transformed *= max(grow, .0001);
transformed.xz += (aBorn.z > 0. ? 1. : 0.) * vec2(sin(uTime * 1.3 + aBorn.w), cos(uTime * 1.1 + aBorn.w * 1.7)) * .03 * position.y * position.y;
transformed.y -= (1. - risen(aBorn.x)) * (aBorn.y + 1.5) + flatAt(instanceMatrix[3].xz) * aBorn.y;`;t.onBeforeCompile=_=>{Object.assign(_.uniforms,n),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
${e}`).replace("#include <begin_vertex>",`${i} vGlow = aGlow; vSpot = (instanceMatrix * vec4(transformed, 1.)).xyz;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow; varying vec3 vSpot; uniform float uNight; uniform vec3 uLamp; uniform sampler2D tField; uniform vec4 uFrame;`).replace("#include <emissivemap_fragment>",`float lamp = texture2D(tField, (vSpot.xz - uFrame.xy) * uFrame.zw).g;
totalEmissiveRadiance += diffuseColor.rgb * uLamp * lamp * uNight * 1.1 * (1. - step(.01, vGlow)) + vec3(1., .74, .36) * vGlow * (.12 + uNight * 1.5);`)};let s=new es({depthPacking:La});s.onBeforeCompile=_=>{Object.assign(_.uniforms,n),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
${e}`).replace("#include <begin_vertex>",i)};let r=[],[a,o,l,c]=[new le,new an,new F,new F],h=new Set(["pine","oak","blossom","birch","thorn","barley","grass","marram","ling","frost"]),d=new Set(["barley","grass","marram","ling","frost","slab","sprout"]);function u(_,f,p){for(let S of r)S.removeFromParent(),S.dispose(),S.geometry.dispose();let y=new Map;for(let S of Bw(_,f))y.has(S.shape)||y.set(S.shape,[]),y.get(S.shape).push(S);r=[...y].map(([S,v])=>{let A=new zn(nd[S].clone(),t,v.length),T=new Float32Array(v.length*4),x=new Float32Array(v.length*3);return v.forEach((w,C)=>{A.setMatrixAt(C,a.compose(l.set(w.x,w.y,w.z),o.setFromAxisAngle(y0,w.turn),c.setScalar(w.size))),T.set([w.born,w.y/w.size,h.has(S)?1:0,w.x*.6+w.z*.4],C*4),x.fill(S.startsWith("light")?1:w.tint,C*3,C*3+3)}),A.geometry.setAttribute("aBorn",new kn(T,4)),A.instanceColor=new kn(x,3),A.customDepthMaterial=s,A.castShadow=!d.has(S),A.receiveShadow=!0,A.frustumCulled=!1,p.add(A),A})}let m=new zn(nd.sail.clone(),t,5);m.instanceMatrix.setUsage(Lu),m.geometry.setAttribute("aBorn",new kn(new Float32Array(20).map((_,f)=>f%4===0?-1:0),4)),m.customDepthMaterial=s,m.castShadow=!0,m.frustumCulled=!1;function g(_,f,p,y){for(let S=0;S<5;S++){let v=S%2?1:-1,A=S*1.9+_*.012*v*(1+S*.12),T=f+5+S*2.6;l.set(p[0]+Math.cos(A)*T,-.02+Math.sin(_*1.1+S)*.03,p[1]+Math.sin(A)*T*.86),m.setMatrixAt(S,a.compose(l,o.setFromAxisAngle(y0,-A+(v>0?0:Math.PI)),c.setScalar(Math.max(.001,1.15*(1-y)))))}m.instanceMatrix.needsUpdate=!0}return{build:u,boats:m,sail:g}}var id=[[0,46,-50,"#9db8e8",.95,"#4d6a9c","#1d2a3a",.62,"#2c6f7c","#0c2c44","#0f2338",1],[5,38,-30,"#9fb4e0",.85,"#5a719c","#232d3c",.66,"#2f7280","#0f3249","#1b3048",1],[6.6,13,62,"#ffb48a",2.3,"#a5b4cf","#5a5560",.95,"#5fa9a4","#24596d","#d9b7a8",.42],[8.5,36,48,"#ffe4c4",2.6,"#cfe2f0","#747a6c",.8,"#5fb3a3","#0f5263","#c5dcdf",0],[13,56,34,"#fff3df",2.75,"#d5e8f3","#7c8170",.84,"#62b8a6","#0e5566","#c2dde0",0],[16.5,32,-52,"#ffe0b0",3.1,"#cfdfe9","#7c7763",.86,"#5fae9c","#104e60","#d5dcd2",0],[18.6,13,-66,"#ffa264",2.7,"#b9aebf","#6a5a58",.95,"#6fae9f","#28586f","#e5b592",.4],[20,12,-76,"#c98a9c",.95,"#7684ad","#3c3d4c",.85,"#457f8c","#1a3f5a","#7c7391",.85],[21.5,42,-55,"#a3bae8",.95,"#52699a","#202b3b",.64,"#2f7480","#0d2f48","#15273d",1],[24,46,-50,"#9db8e8",.95,"#4d6a9c","#1d2a3a",.62,"#2c6f7c","#0c2c44","#0f2338",1]],M0={day:10.5,dusk:19.2,night:22.5},[zw,Gw]=[new Dt,new Dt];function sd(n){let t=Math.max(1,id.findIndex(c=>c[0]>=n)),[e,i]=[id[t-1],id[t]],s=(n-e[0])/(i[0]-e[0]),r=c=>e[c]+(i[c]-e[c])*s,a=c=>zw.set(e[c]).lerp(Gw.set(i[c]),s).clone(),[o,l]=[r(1)*Math.PI/180,r(2)*Math.PI/180];return{sun:new F(Math.sin(l)*Math.cos(o),Math.sin(o),-Math.cos(l)*Math.cos(o)*.75),color:a(3),strength:r(4),above:a(5),below:a(6),fill:r(7),shallow:a(8),deep:a(9),distance:a(10),night:r(11)}}var Va={deep:"#edf3f1",bands:[[4.6,"#dbeaeb"],[2.7,"#c0dbe0"],[1.1,"#9cc6d0"]]};function b0(n){let t={...n,uShallow:{value:new Dt},uDeep:{value:new Dt},uPaper:{value:new Dt(Va.deep)},uBands:{value:Va.bands.map(([,s])=>new Dt(s)).reverse()},uGlint:{value:1}},e=new Vn({roughness:.22,metalness:0,transparent:!0,envMapIntensity:.35});e.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAt = (modelMatrix * vec4(position, 1.)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAt; uniform sampler2D tField; uniform vec4 uFrame; uniform float uTime, uFlat, uNight, uGlint; uniform vec3 uShallow, uDeep, uPaper, uLamp, uBands[3], uSweep;
${Mc}
${Ga}
vec2 field(vec2 p) { vec2 q = (p - uFrame.xy) * uFrame.zw; vec2 e = clamp(q, 0., 1.); vec2 f = texture2D(tField, e).rg; return e == q ? f : vec2(${za.toFixed(1)}, 0.); }
float swell(vec2 p) { p = vec2(p.x * .8 + p.y * .6, p.y * .8 - p.x * .6) * vec2(.55, 1.2); return fog2(p * .32 + vec2(uTime * .07, uTime * .035)) * 1.1 + fog2(p * 1.05 - vec2(uTime * .13, -uTime * .1)) * .42 + fog2(p * 3.1 + vec2(uTime * .22, 0.)) * .13; }`).replace("#include <color_fragment>",`vec2 here = field(vAt.xz); float wob = fog2(vAt.xz * .7) * .9; float d = here.x;
float deep = smoothstep(.1, 6.8, d + wob - .3); deep = mix(deep, smoothstep(0., 1., deep), .5);
vec3 sea = mix(uShallow, uDeep, deep); sea *= .93 + .14 * fog2(vAt.xz * .06 + uTime * .01);
float line = d + (fog2(vAt.xz * 1.7 + uTime * .06) - .5) * .5;
float walk = fract(line * .62 + uTime * .075); float ring = smoothstep(.8, .97, walk) * (1. - smoothstep(.97, 1., walk)) * smoothstep(3.1, .5, line);
float torn = smoothstep(.34, .62, fog2(vAt.xz * 3.6 + uTime * .05));
float lap = smoothstep(.26 + .1 * sin(uTime * .5 + vAt.x), .02, line); float foam = clamp(ring * torn * .75 + lap * (.35 + .65 * torn), 0., 1.) * smoothstep(-.35, -.05, d);
diffuseColor.rgb = mix(sea, vec3(.93, .96, .94), foam);
diffuseColor.a = mix(mix(.6, 1., smoothstep(.2, 4.6, d + wob * .6)), 1., max(foam, flatAt(vAt.xz)));`).replace("#include <normal_fragment_maps>",`float far = smoothstep(200., 30., length(vViewPosition)); float s0 = swell(vAt.xz), e = .09;
vec3 slope = normalize(vec3(-(swell(vAt.xz + vec2(e, 0.)) - s0) / e * .23 * far, 1., -(swell(vAt.xz + vec2(0., e)) - s0) / e * .23 * far));
normal = normalize((viewMatrix * vec4(slope, 0.)).xyz);`).replace("#include <emissivemap_fragment>","float bob = .55 + .9 * smoothstep(.35, .75, swell(vAt.xz * vec2(1.4, 1.)) * .8); totalEmissiveRadiance += uLamp * here.y * uNight * .3 * bob * (1. - flatAt(vAt.xz));").replace("#include <opaque_fragment>",`vec3 shine = min(reflectedLight.directSpecular, vec3(.42)) * uGlint; outgoingLight = totalDiffuse + shine + reflectedLight.indirectSpecular + totalEmissiveRadiance;
outgoingLight = mix(outgoingLight, d < 1.1 ? uBands[0] : d < 2.7 ? uBands[1] : d < 4.6 ? uBands[2] : uPaper, flatAt(vAt.xz));
#include <opaque_fragment>`)};let i=new Ne(new ki(1600,1600).rotateX(-Math.PI/2),e);return i.receiveShadow=!0,i.renderOrder=2,{mesh:i,u:t}}var rd=24,Tc=Math.tan(rd/2*(Math.PI/180)),w0={tilt:.99,turn:-.5},Vw=n=>n*n*n*(n*(n*6-15)+10);function A0(n){let t=new pc({canvas:n,antialias:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=Ts;let e=new Ui;e.background=new Dt,e.fog=new ha(0,90,420);let i=new Tr(t);e.environment=i.fromScene(new Sc,.04).texture,i.dispose();let s=new rn(rd,1,1,1400),r=new Ma(16777215,3);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.bias=-6e-4,r.shadow.normalBias=.05,r.shadow.radius=3;let a=new xa(16777215,8947848,1);e.add(r,r.target,a);let o=s0(),l={...o.uniforms,uNow:{value:0},uTime:{value:0},uFlat:{value:0},uNight:{value:0},uLamp:{value:new Dt("#ffb765")},uPick:{value:new F},uSweep:{value:new F(0,0,10)}},[c,h,d,u,m]=[l0(l),b0(l),S0(l),n0(),u0(t,e,s)];u.u.uTint.value=new Dt("#ffdf9e");let g=new Ni;e.add(h.mesh,g,d.boats,u.air,u.sea);let _=new vc(s,n);Object.assign(_,{enableDamping:!0,dampingFactor:.09,minDistance:9,maxDistance:700,maxPolarAngle:1.32,zoomToCursor:!0,rotateSpeed:.6,keyPanSpeed:22});let[f,p,y,S,v,A,T,x,w]=[1,1,null,[],[0,0],4,0,null,sd(12)];function C(Q,Lt=new Map){y=Q;for(let[Ht,we]of Lt)Lt.set(Ht,T+we);S=v0(y),o.draw(y.tiles,S),g.clear(),y.tiles.length&&(g.add(c.build(y,Lt)),d.build(y,Lt,g));let Pt=y.tiles.map(Ht=>_e(Ht.q,Ht.r)),[Bt,oe]=[Pt.map(Ht=>Ht[0]),Pt.map(Ht=>Ht[1])];v=Pt.length?[(Math.min(...Bt)+Math.max(...Bt))/2,(Math.min(...oe)+Math.max(...oe))/2]:[0,0],A=Math.max(4.5,...Pt.map(([Ht,we])=>Math.hypot(Ht-v[0],we-v[1])+1.6)),l.uSweep.value.set(v[0],v[1],A),R()}function R(){let Q=Math.min(A+8,110);r.position.copy(w.sun).multiplyScalar(Q*2.4).add(r.target.position.set(v[0],0,v[1])),Object.assign(r.shadow.camera,{left:-Q,right:Q,top:Q,bottom:-Q,near:1,far:Q*5}),r.shadow.camera.updateProjectionMatrix()}function N(Q){w=sd(Q),r.color.copy(w.color),r.intensity=w.strength,a.color.copy(w.above),a.groundColor.copy(w.below),a.intensity=w.fill,h.u.uShallow.value.copy(w.shallow),h.u.uDeep.value.copy(w.deep),e.background.copy(w.distance),e.fog.color.copy(w.distance),e.environmentIntensity=.9-.74*w.night,l.uNight.value=w.night,h.u.uGlint.value=1-.45*w.night,m.uniforms.glow.value=.35+.35*w.night,R()}function O(Q){l.uFlat.value=Q,m.uniforms.flatness.value=Q}let D=new F,L=[0,0],k=Q=>[Q.x+Math.sin(Q.turn)*Math.sin(Q.tilt)*Q.far,Math.cos(Q.tilt)*Q.far,Q.z+Math.cos(Q.turn)*Math.sin(Q.tilt)*Q.far],W=Q=>{_.target.set(Q.x,0,Q.z),s.position.set(...k(Q)),L=[Q.ox??0,Q.oy??0],s.setViewOffset(f,p,-L[0],-L[1],f,p),s.lookAt(_.target)};function H(){let Q=s.position.clone().sub(_.target),Lt=Q.length();return{x:_.target.x,z:_.target.z,far:Lt,tilt:Math.max(5e-4,Math.acos(Math.min(1,Q.y/Lt))),turn:Math.atan2(Q.x,Q.z),ox:L[0],oy:L[1]}}let K=new rn(rd,1,1,1400);function q(Q,Lt={},{tilt:Pt=w0.tilt,turn:Bt=w0.turn}={}){let{left:oe=0,right:Ht=0,top:we=0,bottom:ne=0}=Lt,[Fe,ze]=[Math.max(120,f-oe-Ht),Math.max(100,p-we-ne)],Ee={x:Q.x,z:Q.z,tilt:Pt,turn:Bt,far:p/(2*Tc*Math.min(Fe/2/Q.r,ze/2/(Q.r*(Math.cos(Pt)*.85+.24)))),ox:(oe-Ht)/2,oy:(we-ne)/2};if(!Q.points)return{...Ee,oy:Ee.oy+(Q.y??0)*Math.sin(Pt)*p/(2*Ee.far*Tc)};K.aspect=f/p,K.updateProjectionMatrix();for(let _n=0;_n<6;_n++){K.position.set(...k(Ee)),K.lookAt(Ee.x,0,Ee.z),K.updateMatrixWorld();let ge=[1e9,-1e9,1e9,-1e9];for(let U of Q.points){D.set(...U).project(K);let[xn,Me]=[D.x*.5*f,-D.y*.5*p];ge[0]=Math.min(ge[0],xn),ge[1]=Math.max(ge[1],xn),ge[2]=Math.min(ge[2],Me),ge[3]=Math.max(ge[3],Me)}Ee.far=Math.min(700,Math.max(34,Ee.far/Math.min(Fe/(ge[1]-ge[0]),ze/(ge[3]-ge[2])))),Ee.ox=(oe-Ht)/2-(ge[0]+ge[1])/2,Ee.oy=(we-ne)/2-(ge[2]+ge[3])/2}return Ee}function $(Q,Lt=1.7){if(Lt<=0)return W(Q),x=null,Promise.resolve();let Pt=H();return[Q.ox,Q.oy]=[Q.ox??0,Q.oy??0],Pt.turn=Q.turn+Math.atan2(Math.sin(Pt.turn-Q.turn),Math.cos(Pt.turn-Q.turn)),new Promise(Bt=>{x?.done(),x={from:Pt,to:Q,t:0,seconds:Lt,done:Bt}})}_.addEventListener("start",()=>{x?.done(),x=null});function st(Q){let Lt=H();$({...Lt,far:Math.min(700,Math.max(9,Lt.far*Q))},.35)}function Mt(Q,Lt,Pt){[f,p]=[Q,Lt],t.setPixelRatio(Pt),t.setSize(f,p,!1),m.resize(f*Pt,p*Pt),m.uniforms.blur.value=Math.min(f,p)*Pt*.0095,s.aspect=f/p,s.setViewOffset(f,p,-L[0],-L[1],f,p)}function ee(Q,Lt){if(T+=Q,x){x.t=Math.min(1,x.t+Q/x.seconds);let oe=Vw(x.t),{from:Ht,to:we}=x,ne=Fe=>Ht[Fe]+(we[Fe]-Ht[Fe])*oe;if(W({x:ne("x"),z:ne("z"),far:Math.exp(Math.log(Ht.far)+(Math.log(we.far)-Math.log(Ht.far))*oe),tilt:ne("tilt"),turn:ne("turn"),ox:ne("ox"),oy:ne("oy")}),x.t>=1){let{done:Fe}=x;x=null,Fe()}}else if(_.enabled){_.update();let oe=_.target,Ht=Math.hypot(oe.x-v[0],oe.z-v[1])-A-12;if(Ht>0){let we=Math.min(1,Q*5),[ne,Fe]=[(v[0]-oe.x)*Ht*we/(Ht+A+12),(v[1]-oe.z)*Ht*we/(Ht+A+12)];oe.x+=ne,oe.z+=Fe,s.position.x+=ne,s.position.z+=Fe}}let Pt=s.position.distanceTo(_.target);s.near=Math.max(.5,Pt*.08),s.far=Pt*5+300,s.updateProjectionMatrix(),e.fog.near=Pt*1.5+20,e.fog.far=Pt*3.6+160;let Bt=l.uFlat.value;l.uNow.value=T,Lt||(l.uTime.value+=Q),m.uniforms.time.value=Lt?0:T%7,m.uniforms.focus.value=Pt,m.uniforms.shade.value=1-Bt,u.turn(S,l.uTime.value,Math.max(0,1-Bt*2.5)*Math.min(1,.25+w.night)),u.u.uPower.value=(.06+.94*w.night)*(1-Bt),d.sail(l.uTime.value,A,v,Bt),m.render()}let[j,pt,bt,Nt]=[new As,new sn(new F(0,1,0),0),new Et,new F];function mt(Q,Lt){if(!y?.tiles.length)return null;j.setFromCamera(bt.set(Q/f*2-1,1-Lt/p*2),s);for(let Pt=3.6;Pt>=0;Pt-=.12){if(pt.constant=-Pt,!j.ray.intersectPlane(pt,Nt))return null;let Bt=y.at.get(Se(...Rp(Nt.x,Nt.z)));if(Bt&&Bt.high>=Pt-.06)return Bt}return null}function $t(Q){let[Lt,Pt]=Q?_e(Q.q,Q.r):[0,0];l.uPick.value.set(Lt,Pt,Q?1:0)}function Oe(Q,Lt,Pt){return D.set(Q,Lt,Pt).project(s),D.z<1?[(D.x*.5+.5)*f,(.5-D.y*.5)*p]:null}return{controls:_,show:C,setHour:N,setFlat:O,resize:Mt,tick:ee,pick:mt,mark:$t,toScreen:Oe,aim:q,fly:$,stance:H,zoom:st,get circle(){return{x:v[0],z:v[1],r:A}},get flying(){return!!x},heightFor:Q=>p/(2*Q*Tc),get scale(){return p/(2*s.position.distanceTo(_.target)*Tc)},renderer:t,lens:m}}var ad=26,Ec=(n,t)=>`${n.toLocaleString("en")} ${t}${n===1?"":"s"}`;function T0(n,t){let e=[],i=!1;function s(a,o){n.replaceChildren(),n.classList.remove("dense"),i=!1,e=a.topics.filter(l=>l.known).map(l=>{let c=B("i",{class:"tag-line"}),h=B("button",{class:"tag",type:"button",onclick:()=>t(l.id),"aria-label":`${l.name}. ${Hs[l.level]}, ${Ec(l.cards,"card")}, ${Ec(l.days,"day")}.`},B("span",{class:"tag-name"},l.name),B("span",{class:"tag-more"},B("span",{class:"pips"},...Array.from({length:6},(d,u)=>B("i",{class:u<l.level?"on":""}))),B("span",{class:"counts"},`${Ec(l.cards,"card")}, ${Ec(l.days,"day")}`)));return n.append(c,h),{t:l,el:h,line:c,up:ad,want:ad,at:o(l),w:0,h:0}});for(let l of e)l.w=l.el.offsetWidth,l.h=l.el.offsetHeight}function r(a,o,l,{small:c,dense:h},d,u){if(n.classList.toggle("small",c),n.classList.toggle("dense",h&&!c)!==i){i=!i;for(let _ of e)_.w=_.el.offsetWidth}let m=[],g=e.map(_=>({g:_,p:a(..._.at)})).sort((_,f)=>(f.p?.[1]??0)-(_.p?.[1]??0));for(let{g:_,p:f}of g){let p=c?_.h*.55:h?_.h*.84:_.h,y=f&&f[0]>-40&&f[0]<o+40&&f[1]>0&&f[1]<l+60;if(_.el.classList.toggle("off",!y),_.line.classList.toggle("off",!y),!y)continue;let S=Math.min(Math.max(f[0],_.w/2+6),o-_.w/2-6),v=w=>m.some(C=>Math.abs(C.x-S)<(C.w+_.w)/2+4&&Math.abs(C.y-(f[1]-w-p/2))<(C.h+p)/2+3),A=ad,T=c?84:200;for(;v(A)&&A<T;)A+=6;let x=v(A)||f[1]-A-p<u;_.el.classList.toggle("off",x),_.line.classList.toggle("off",x),!x&&(_.want=A,_.up+=(_.want-_.up)*d,m.push({x:S,y:f[1]-A-p/2,w:_.w,h:p}),_.el.style.transform=`translate(${S.toFixed(1)}px, ${(f[1]-_.up).toFixed(1)}px) translate(-50%, -100%)`,_.line.style.transform=`translate(${f[0].toFixed(1)}px, ${(f[1]-_.up).toFixed(1)}px) scaleY(${Math.max(0,_.up-5).toFixed(1)})`)}}return{build:s,place:r}}var Ps="#1c3a44",os="#a3246b",Hw=[0,0,5,9,14,20,27],ce=n=>n.toFixed(2),Ww=(n,t=1.02)=>{let[e,i]=_e(n.q,n.r);return`M${go.map((s,r)=>Ei(r,t).map((a,o)=>ce(a+(o?i:e))).join(" ")).join("L")}Z`},od=(n,t)=>n.tiles.flatMap(e=>{let[i,s]=_e(e.q,e.r);return go.flatMap(([r,a],o)=>{if(!t(e,n.at.get(Se(e.q+r,e.r+a))))return[];let[[l,c],[h,d]]=[Ei(o),Ei(o+1)];return`M${ce(i+l)} ${ce(s+c)}L${ce(i+h)} ${ce(s+d)}`})}).join("");function Xw(n,t){let e=t.map(R=>_e(R.q,R.r)),i=e.length,[s,r]=e.reduce(([R,N],[O,D])=>[R+O/i,N+D/i],[0,0]),[a,o,l]=[.01,0,0];for(let[R,N]of e)a+=(R-s)**2,o+=(N-r)**2,l+=(R-s)*(N-r);let c=Math.max(-.75,Math.min(.75,.5*Math.atan2(2*l,a-o))),[h,d]=[Math.cos(c),Math.sin(c)],u=e.map(([R,N])=>[(R-s)*h+(N-r)*d,(N-r)*h-(R-s)*d]),m=u.map(R=>R[0]).sort((R,N)=>R-N),g=m[Math.floor((i-1)*.95)]-m[Math.floor((i-1)*.05)]+1.6,_=Math.sqrt(u.reduce((R,N)=>R+N[1]**2,0)/i)*2+1.2,f=Math.max(.95,Math.min(g*.94/(n.name.length*.56),_*.62,2.5)),p=R=>{let N=u.filter(O=>O[0]*R>g*.22);return N.length?N.reduce((O,D)=>O+D[1],0)/N.length:0},[y,S]=_e(n.anchor.q,n.anchor.r),v=(S-r)*h-(y-s)*d,A=Math.abs((y-s)*h+(S-r)*d)<g*.45&&Math.abs(v)<f*.95?v>0?v-f*.95:v+f*1.05:0,T=Math.max(g*.62,n.name.length*f*.42),x=Math.max(-1.6,Math.min(1.6,(p(-1)+p(1))/2))*.8,w=(R,N)=>`${ce(s+R*h-(N+A+f*.32)*d)} ${ce(r+R*d+(N+A+f*.32)*h)}`,C=(g*.86-n.name.length*f*.5)/n.name.length;return{path:`M${w(-T,x)}Q${w(0,-x)} ${w(T,x)}`,size:f,spread:Math.max(.01,Math.min(f*.42,C))}}function qw(n){let t=[],e=n.tiles.map(o=>_e(o.q,o.r));if(!e.length)return t;let[i,s,r,a]=[Math.min(...e.map(o=>o[0])),Math.max(...e.map(o=>o[0])),Math.min(...e.map(o=>o[1])),Math.max(...e.map(o=>o[1]))];for(let o=-8;o<(s-i)/5+8;o++)for(let l=-8;l<(a-r)/5+8;l++){let[c,h]=[i+(o+xe("sx",o,l)*.8)*5,r+(l+xe("sz",o,l)*.8)*5],d=Math.min(...e.map(([u,m])=>Math.hypot(u-c,m-h)));d<2.1||d>30||xe("skip",o,l)<.2||t.push(fe("text",{x:ce(c),y:ce(h)},String(Math.round(1+(d-1.4)**1.32*1.5+xe("deep",o,l)*4))))}return t}var $w=n=>{let[t,e]=_e(n.anchor.q,n.anchor.r),i=.5+n.level*.13;return fe("g",{transform:`translate(${ce(t)} ${ce(e)})`},n.level>1&&fe("circle",{r:Hw[n.level]*.62,fill:"none",stroke:os,"stroke-width":.05,"stroke-dasharray":".5 .34",opacity:.5}),n.level>0&&fe("path",{d:`M0 0C${ce(i*.9)} ${ce(-i*.35)} ${ce(i*2.1)} ${ce(-i*.9)} ${ce(i*2.2)} ${ce(-i*1.5)}C${ce(i*2)} ${ce(-i*2.1)} ${ce(i*.7)} ${ce(-i*1.2)} 0 0Z`,fill:os,opacity:.86}),fe("circle",{r:.3,fill:"#fff",stroke:Ps,"stroke-width":.12}),fe("circle",{r:.09,fill:Ps}),n.level===6&&fe("path",{d:Array.from({length:16},(s,r)=>{let a=r*Math.PI/8,o=r%2?.42:.92;return`${r?"L":"M"}${ce(Math.cos(a)*o)} ${ce(Math.sin(a)*o)}`}).join("")+"Z",fill:"none",stroke:Ps,"stroke-width":.09}))};function Yw(){let n=Array.from({length:72},(e,i)=>{let s=i*Math.PI/36,r=i%9===0?40:i%3===0?43:45.5;return`M${ce(Math.sin(s)*r)} ${ce(-Math.cos(s)*r)}L${ce(Math.sin(s)*48)} ${ce(-Math.cos(s)*48)}`}).join(""),t=(e,i,s,r)=>Array.from({length:e},(a,o)=>fe("g",{transform:`rotate(${o*360/e+r})`},fe("path",{d:`M0 ${-i}L${s} ${-s}L0 0Z`,fill:os}),fe("path",{d:`M0 ${-i}L${-s} ${-s}L0 0Z`,fill:"#fff",stroke:os,"stroke-width":.7})));return fe("svg",{class:"rose",viewBox:"-56 -66 112 122","aria-hidden":"true"},fe("circle",{r:48,fill:"none",stroke:os,"stroke-width":.8}),fe("circle",{r:38,fill:"none",stroke:os,"stroke-width":.4}),fe("path",{d:n,stroke:os,"stroke-width":.7}),...t(4,24,5,45),...t(4,37,6,0),fe("text",{y:-52,"text-anchor":"middle","font-size":13,"font-weight":700,fill:os},"N"))}function E0(n,{onOpen:t}){let e=fe("g"),i=fe("svg",{class:"sheet",role:"img","aria-label":"Chart of the island"},e);n.append(i,Yw());let s={x:0,z:0,scale:12},[r,a]=[1,1],o=()=>{e.setAttribute("transform",`translate(${ce(r/2-s.x*s.scale)} ${ce(a/2-s.z*s.scale)}) scale(${s.scale.toFixed(4)})`),e.style.setProperty("--depth",`${ce(Math.min(15,Math.max(9.5,s.scale*.9))/s.scale)}px`),e.classList.toggle("sparse",s.scale<9)};function l(_){let f=od(_,(S,v)=>!v),p=[];for(let S=-30;S<=30;S++)p.push(`M${S*10} -300V300M-300 ${S*10}H300`);let y=_.topics.map((S,v)=>_.tiles.filter(A=>A.of===v));e.replaceChildren(...Va.bands.map(([S,v])=>fe("path",{d:f,stroke:v,"stroke-width":S*2,"stroke-linecap":"round",fill:"none"})),fe("path",{d:p.join(""),stroke:Ps,"stroke-width":.035,opacity:.28}),fe("g",{class:"soundings",fill:"#4e7581"},...qw(_)),..._.topics.map((S,v)=>fe("path",{class:"land","data-topic":S.id,d:y[v].map(A=>Ww(A)).join(""),fill:S.ink,onclick:null})),fe("path",{d:od(_,(S,v)=>v&&v.of===S.of&&S.n<v.n),stroke:"#fff","stroke-width":.05,opacity:.5}),fe("path",{d:od(_,(S,v)=>v&&v.of>S.of),stroke:Ps,"stroke-width":.09,"stroke-dasharray":".26 .16",opacity:.8}),fe("path",{d:f,stroke:Ps,"stroke-width":.16,"stroke-linecap":"round"}),..._.ways.map(S=>fe("path",{d:S.way.map((v,A)=>`${A?"L":"M"}${_e(v.q,v.r).map(ce).join(" ")}`).join(""),fill:"none",stroke:Ps,"stroke-width":.13,"stroke-dasharray":".05 .3","stroke-linecap":"round","stroke-linejoin":"round"})),..._.topics.map($w),fe("g",{class:"names"},..._.topics.flatMap((S,v)=>{if(!S.known)return[];let A=Xw(S,y[v]);return[fe("path",{id:`way-${S.id}`,d:A.path,fill:"none"}),fe("text",{"font-size":ce(A.size),"letter-spacing":ce(A.spread),"stroke-width":ce(A.size*.2)},fe("textPath",{href:`#way-${S.id}`,startOffset:"50%","text-anchor":"middle"},S.name),fe("title",{},`${S.name}: ${Hs[S.level]}`))]})))}let c=_=>Math.min(90,Math.max(2.5,_));function h(_){s={..._,scale:c(_.scale)},o()}function d(_,f,p){let y=c(s.scale*p),[S,v]=[s.x+(_-r/2)/s.scale,s.z+(f-a/2)/s.scale];h({x:S-(_-r/2)/y,z:v-(f-a/2)/y,scale:y})}let u=new Map,m=0;i.addEventListener("pointerdown",_=>{i.setPointerCapture(_.pointerId),u.set(_.pointerId,[_.clientX,_.clientY]),u.size===1&&(m=0)}),i.addEventListener("pointermove",_=>{let f=u.get(_.pointerId);if(!f)return;let p=[_.clientX,_.clientY],y=[...u].find(([v])=>v!==_.pointerId)?.[1];y&&d((p[0]+y[0])/2,(p[1]+y[1])/2,Math.hypot(p[0]-y[0],p[1]-y[1])/Math.max(1,Math.hypot(f[0]-y[0],f[1]-y[1])));let S=y?.5:1;m+=Math.hypot(p[0]-f[0],p[1]-f[1]),h({...s,x:s.x-(p[0]-f[0])*S/s.scale,z:s.z-(p[1]-f[1])*S/s.scale}),u.set(_.pointerId,p)});let g=_=>{if(u.delete(_.pointerId),_.type!=="pointerup"||m>6)return;let f=document.elementsFromPoint(_.clientX,_.clientY).find(p=>p.dataset?.topic)?.dataset.topic;f&&t(f)};return i.addEventListener("pointerup",g),i.addEventListener("pointercancel",g),i.addEventListener("wheel",_=>{_.preventDefault(),d(_.clientX,_.clientY,Math.exp(-_.deltaY*.0014))},{passive:!1}),{draw:l,setFrame:h,zoom:_=>d(r/2,a/2,_),get frame(){return s},resize(_,f){[r,a]=[_,f],i.setAttribute("viewBox",`0 0 ${r} ${a}`),o()},fit(_,{left:f=0,right:p=0,top:y=0,bottom:S=0}){let v=Math.min(32,Math.min(r-f-p,a-y-S)/2/(_.r*1.04));return{x:_.x-(f-p)/2/v,z:_.z-(y-S)/2/v,scale:v}},light(_){for(let f of e.querySelectorAll(".land"))f.classList.toggle("dim",!!_&&f.dataset.topic!==_)}}}var Rc=n=>new Promise(t=>setTimeout(t,n));function R0({onTopic:n,clear:t}){let e=Jt("sea"),i=Jt("chart"),s=E0(i,{onOpen:n}),r=null;try{r=A0(e)}catch{e.hidden=!0}let a=T0(Jt("labels"),n),[o,l,c,h,d]=[null,"island",0,0,{x:0,z:0,r:5}],[u,m,g]=[1,1,performance.now()],_=(L=1500)=>{c=Math.max(c,performance.now()+L)},f=[1.75,1.25,1,.8],[p,y,S]=[0,0,0];function v(){[u,m]=[innerWidth,innerHeight],r?.resize(u,m,Math.min(devicePixelRatio,f[p])),s.resize(u,m),_()}function A(L){L>200||(S++,L>25&&y++,!(S<60)&&(y>36&&p<f.length-1&&(p++,p>1&&(r.lens.fine=!1),v()),[y,S]=[0,0]))}function T(L){requestAnimationFrame(T);let k=L-g;g=L;let W=Ws();l==="chart"&&!h||W&&L>c&&!r.flying||(!W&&!h&&A(k),r.tick(Math.min(.05,k/1e3),W),o&&a.place(r.toScreen,u,m,{small:o.topics.length>14||u<700&&o.topics.length>3||m<480,dense:o.topics.length>5&&r.scale<17},W?1:Math.min(1,k*.009),u<760&&m>480?92:m<480?46:60))}function x(L,k=new Map){o=L;let W=o.tiles.map($=>_e($.q,$.r)),H=$=>W.length?(Math.min(...W.map(st=>st[$]))+Math.max(...W.map(st=>st[$])))/2:0,[K,q]=[H(0),H(1)];d={x:K,z:q,r:Math.max(5,...W.map($=>Math.hypot($[0]-K,$[1]-q)+1.6)),points:o.tiles.flatMap(($,st)=>$.inland>1?[]:[[W[st][0],$.high+($.kind==="rock"?3:0),W[st][1]-1],[W[st][0]-1,0,W[st][1]+1],[W[st][0]+1,0,W[st][1]+1]])},r?.show(o,Ws()?new Map:k),a.build(o,$=>{let[st,Mt]=_e($.anchor.q,$.anchor.r);return[st,$.anchor.high+Ac[$.level]+.35,Mt]}),(l==="chart"||!r)&&s.draw(o),_(4e3)}function w(L){let k=new Date;r?.setHour(L==="clock"?k.getHours()+k.getMinutes()/60:M0[L]),_()}let C=L=>Ws()?0:L;function R(L=d,k=1.7,W=u<760&&m>480?{tilt:.74}:{}){return _(),l==="chart"||!r?(s.setFrame(s.fit(L,t())),Promise.resolve()):r.fly(r.aim(L,t(),W),C(k))}let N=(L,k=7,W=1.6)=>{let[H,K]=_e(L.q,L.r);return R({x:H,z:K,r:k,y:L.high+1},W,{tilt:1.02})};function O(L,k,W){return W<=0?(r.setFlat(k),Promise.resolve()):new Promise(H=>{let K=performance.now(),q=$=>{let st=Math.min(1,Math.max(0,($-K)/1e3/W));r.setFlat(L+(k-L)*st*st*(3-2*st)),st<1?requestAnimationFrame(q):H()};requestAnimationFrame(q)})}async function D(L){if(!(L===l||h||!r)){if(h++,l=L,document.body.classList.toggle("charted",L==="chart"),r.controls.enabled=!1,_(5e3),L==="chart"){s.draw(o);let k=s.fit(d,t()),W=r.fly({x:k.x,z:k.z,far:r.heightFor(k.scale),tilt:5e-4,turn:0},C(1.9));await Rc(C(600)),await Promise.all([W,O(0,1,C(1.3))]),s.setFrame(k),i.hidden=!1,await Rc(20),i.classList.add("on"),await Rc(C(700))}else{let k=s.frame;await r.fly({x:k.x,z:k.z,far:r.heightFor(k.scale),tilt:5e-4,turn:0},0),i.classList.remove("on"),await Rc(C(260));let W=r.fly(r.aim(d,t(),u<760&&m>480?{tilt:.74}:{}),C(2));await Promise.all([W,O(1,0,C(1.3))]),i.hidden=!0,r.controls.enabled=!0}h--,_()}}return addEventListener("resize",v),r?(r.controls.addEventListener("change",()=>_()),e.addEventListener("pointermove",()=>_()),v(),requestAnimationFrame(T)):(l="chart",document.body.classList.add("charted","flat"),i.hidden=!1,i.classList.add("on"),v()),{show:x,setLight:w,go:R,goTile:N,turnTo:D,chart:s,canvas:e,pick:(L,k)=>r?.pick(L,k)??null,mark:L=>{r?.mark(L),_()},zoom:L=>{l==="chart"?s.zoom(1/L):r.zoom(L),_()},get which(){return l},get solid(){return!!r},get busy(){return h>0}}}var ld=n=>Up(n).map(t=>t.kind==="block"?B("pre",{},B("code",{},t.text)):t.kind==="text"?t.text:B(t.kind,{},t.text));var Zw=["Again","Hard","Good","Easy"];function C0(n){let t=Jt("study"),e=null,i=()=>!!e;function s(g=null,_=0){let f=ci(n.state,Date.now(),g);return!f.length&&_&&(f=[...n.state.cards.values()].filter(p=>!p.sched&&(!g||p.topic===g)).slice(0,_).map(p=>p.id)),f.length?(e={queue:f,waiting:[],id:null,turned:!1,past:[],done:0},t.hidden=!1,document.body.classList.add("studying"),r(),!0):!1}function r(){let g=Sp(n.state,e.queue,e.waiting,Date.now());if(!g){d();return}e={...e,id:g,turned:!1},u(),n.lookAt(g)}function a(){e={...e,turned:!0},u()}function o(g){if(!e?.turned)return;let _=Date.now(),{id:f}=e,p={state:n.state,sit:e},y=mo(n.state,f,g,_),S=v=>v.filter(A=>A!==f);e={...e,queue:S(e.queue),waiting:Mp(y.cards.get(f).sched,_)?[...S(e.waiting),f]:S(e.waiting),past:[...e.past,p],done:e.done+1},n.keep(y),r()}function l(){let g=e?.past.at(-1);g&&(e=g.sit,n.keep(g.state),u(),n.lookAt(e.id))}function c(){let g=e.turned;Dh(n,e.id,()=>{if(e)if(e={...e,past:[]},n.state.cards.has(e.id))e.turned=g,u();else{let _=e.id;e={...e,queue:e.queue.filter(f=>f!==_),waiting:e.waiting.filter(f=>f!==_)},r()}})}function h(){e=null,t.hidden=!0,t.replaceChildren(),document.body.classList.remove("studying")}function d(){let{done:g}=e;h(),n.landfall(g)}function u(){let g=n.state.cards.get(e.id),_=n.state.topics.find(v=>v.id===g.topic),f=new Set([...e.queue,...e.waiting]).size,p=e.turned?yp(g.sched,Date.now()):[],y=g.front.length<90&&!g.front.includes("```"),S=B("div",{class:`sheet-card${e.turned?" turned":""}`,onclick:()=>{!e.turned&&!String(getSelection())&&a()}},B("p",{class:"of"},_.name),B("div",{class:`front${y?" big":""}`},...ld(g.front)),e.turned?B("div",{class:"back"},...ld(g.back)):null);t.replaceChildren(B("div",{class:"study-top"},B("p",{"aria-live":"polite"},f===1?"Last card":`${f} cards left`),B("div",{class:"row"},B("button",{type:"button",disabled:!e.past.length,onclick:l},"Undo"),B("button",{type:"button",onclick:c},"Edit"),B("button",{type:"button",onclick:d},"Stop"))),B("div",{class:"meter","aria-hidden":"true"},B("i",{style:`width:${(e.done/(e.done+f)*100).toFixed(1)}%`})),S,e.turned?B("div",{class:"grades"},...Zw.map((v,A)=>B("button",{type:"button",class:`g${A+1}`,"aria-label":`${v}, returns in ${Vr(p[A])}`,onclick:()=>o(A+1)},B("b",{},v),B("span",{},Vr(p[A]))))):B("div",{class:"grades one"},B("button",{type:"button",class:"main",onclick:a},"Show answer"))),(e.turned?t.querySelector(".g3"):t.querySelector(".grades button")).focus({preventScroll:!0})}function m(g){g.key===" "||g.key==="Enter"?e.turned?g.key===" "&&!g.target.closest?.(".study-top")&&(g.preventDefault(),o(3)):(g.preventDefault(),a()):/^[1-4]$/.test(g.key)?e.turned&&o(Number(g.key)):g.key==="u"||g.key==="z"&&(g.ctrlKey||g.metaKey)?l():g.key==="e"?(g.preventDefault(),c()):g.key==="Escape"&&d()}return{start:s,active:i,key:m,stop:h}}var Jw={add:qp,log:jp,settings:Kp,topic:Jp},se={state:null,view:null,commit:D0,keep:ud,toast:Lr,openPanel:Ls,closePanel:Ns,startStudy:dd,lookAt:Kw,landfall:Qw,home:Ds,openExample:L0},[Cc,en,Hi,cd]=[null,null,null,null],hd=null,Ha=()=>innerWidth<760&&innerHeight>480;function jw(){let n=innerHeight<480?44:innerWidth<760?150:104,t=innerWidth<760?innerWidth*.56:420;return gn.active()?Ha()?{left:0,right:0,top:10,bottom:innerHeight*.66}:{left:0,right:Math.min(innerWidth*.56,680),top:20,bottom:20}:Hi?Ha()?{left:0,right:0,top:50,bottom:innerHeight*.62}:{left:0,right:t,top:n,bottom:40}:!Jt("welcome").hidden&&!Jt("welcome").matches(".aside")?Ha()?{left:10,right:10,top:110,bottom:innerHeight*.44}:{left:Math.min(innerWidth*.36,480),right:30,top:n,bottom:60}:qt.which==="chart"?Ha()?{left:18,right:18,top:104,bottom:en?330:310}:{left:innerHeight<480?230:300,right:50,top:n-20,bottom:50}:{left:26,right:26,top:n,bottom:innerHeight<480?40:110}}var qt=R0({clear:jw,onTopic:n=>{if(en){let t=se.view.topics.find(e=>e.id===n);t&&(Xa(!0),qt.goTile(t.anchor,9))}else Ls("topic",n)}}),gn=C0(se);function ud(n){se.state=n,Cc.save(n).catch(t=>Lr(`Your last change could not be saved in this browser (${t?.message??"unknown reason"}). Save a backup from Settings.`))}function D0(n,t){let e=n.topics.length>0&&(en||se.state.topics.length!==n.topics.length);n.topics.length&&(en=null),ud(n),Wa(t),e&&!gn.active()&&qt.go()}function Wa(n){en||(se.view=Np(se.state),qt.show(se.view,n)),qt.setLight(se.state.settings.light),Nr(),Pc()}function Nr(){let{state:n}=se,t=!en&&n.topics.length>0;if(Jt("welcome").hidden=t||!!Hi,Jt("days").hidden=!en,Jt("leave-example").hidden=!n.topics.length,Jt("dock").hidden=!t||gn.active(),document.body.classList.toggle("example",!!en),!t)return;let e=ci(n,Date.now()).length,i=[...n.cards.values()].filter(r=>!r.sched).length,{next:s}=_o(n,Date.now());Jt("go").textContent=e?`Study ${e} card${e===1?"":"s"}`:i?"Study 5 new cards":"Add cards",Jt("go").onclick=()=>{e||i?dd(null,5):Ls("add")},Jt("says").textContent=e?"":s?`Nothing is due. The next review is in ${Vr(Math.max(6e4,s-Date.now()))}.`:i?"":"Your island has no cards yet."}function Pc(){let{view:n}=se,t=Jt("legend");if(t.hidden=qt.which!=="chart"||gn.active()||!n?.tiles.length,t.hidden)return;let e=n.tiles.length,i=s=>`${(s/e*100).toFixed(s/e<.1?1:0)}%`;t.replaceChildren(B("h2",{},`${e.toLocaleString("en")} tile${e===1?"":"s"} of land`),B("ul",{},...n.topics.filter(s=>s.known).sort((s,r)=>r.tiles-s.tiles).map(s=>B("li",{},B("button",{type:"button",onpointerenter:()=>qt.chart.light(s.id),onpointerleave:()=>qt.chart.light(null),onfocus:()=>qt.chart.light(s.id),onblur:()=>qt.chart.light(null),onclick:()=>{en?qt.goTile(s.anchor,9):Ls("topic",s.id)}},B("i",{style:`background:${s.ink}`}),B("span",{},s.name),B("b",{},s.tiles.toLocaleString("en")),B("small",{},i(s.tiles)))))))}async function Dc(n){if(qt.busy||!qt.solid)return;Ns(!1);let t=qt.turnTo(n);Jt("view-island").setAttribute("aria-pressed",String(n==="island")),Jt("view-chart").setAttribute("aria-pressed",String(n==="chart")),Pc(),await t}var Xa=n=>Jt("welcome").classList.toggle("aside",n);function Ds(n){return Xa(!1),qt.mark(null),qt.go(void 0,n)}function Ls(n,...t){if(gn.active()||en&&n==="topic")return;en&&se.state.topics.length&&fd();let e=Jw[n](se,...t);if(!e)return;let i=Jt("panel");Hi||(cd=document.activeElement);let[s,r]=[Hi,i.scrollTop];Hi={name:n,id:t[0]},i.className=n,i.replaceChildren(B("div",{class:"panel-head"},typeof e.title=="string"?B("h2",{},e.title):e.title,B("button",{type:"button",onclick:()=>Ns()},"Close")),...e.content.filter(Boolean)),i.hidden=!1,document.body.classList.add("paneled"),i.scrollTop=s?.name===n&&s.id===t[0]?r:0,s||i.focus({preventScroll:!0}),Nr();for(let o of document.querySelectorAll("[data-panel]"))o.setAttribute("aria-expanded",String(o.dataset.panel===n));let a=n==="topic"&&se.view.topics.find(o=>o.id===t[0])?.anchor;a?qt.goTile(a,8):s||qt.go()}function Ns(n=!0){if(Hi){Hi=null,Jt("panel").hidden=!0,document.body.classList.remove("paneled");for(let t of document.querySelectorAll("[data-panel]"))t.setAttribute("aria-expanded","false");cd?.isConnected&&cd.focus({preventScroll:!0}),Nr(),n&&Ds()}}var I0;function Lr(n,t,e){let i=Jt("toast");i.replaceChildren(B("span",{},n),...t?[B("button",{type:"button",onclick:()=>{i.hidden=!0,e()}},t)]:[]),i.hidden=!1,clearTimeout(I0),I0=setTimeout(()=>{i.hidden=!0},t?9e3:6e3)}async function dd(n=null,t=0){en&&fd(),qt.which==="chart"&&qt.solid&&await Dc("island"),Ns(!1),Jt("landfall").hidden=!0,Jt("toast").hidden=!0,gn.start(n,t)||Lr("Nothing is due right now."),Nr(),Pc()}function Kw(n){let t=se.state.cards.get(n),e=se.view.tiles.find(s=>s.card===n),i=se.view.topics.find(s=>s.id===t.topic)?.anchor;qt.mark(e??null),i&&hd!==i.topic&&(hd=i.topic,qt.goTile(i,Ha()?5:6.5,2.2))}async function Qw(n){hd=null,qt.mark(null);let t=se.state,e=qr(t),i=e.land.slice(t.land.length),s=new Map(i.map((h,d)=>[t.land.length+d,1.3+Math.min(d*.16,d/i.length*5)]));e!==t?D0(e,s):Wa();let r=e.topics.filter(h=>h.peak>(t.topics.find(d=>d.id===h.id)?.peak??0));if(!n){Ds();return}let a=[...new Set(i.map(h=>e.topics.find(d=>d.id===h.t).name))],o=h=>h.length<3?h.join(" and "):`${h.slice(0,2).join(", ")} and ${h.length-2} more`,l=Jt("landfall");l.replaceChildren(B("h2",{},i.length?`${i.length} new tile${i.length===1?"":"s"} of land`:`${n} answer${n===1?"":"s"} given`),B("p",{},i.length?`Rising on ${o(a)}.`:"Today's land for these topics is already up. Their plants grow as you remember them longer.",r.length?` The light on ${o(r.map(h=>h.name))} grew.`:""),B("button",{type:"button",onclick:()=>{l.hidden=!0,Ds()}},"Done")),l.hidden=!1;let c=se.view.tiles.slice(t.land.length);if(!c.length){Ds();return}await qt.go(t1(c),1.6),Ws()||setTimeout(()=>{!gn.active()&&!Hi&&Ds(2.6)},1400+Math.max(...s.values())*1e3)}function t1(n){let t=n.map(s=>[Math.sqrt(3)*(s.q+s.r/2),1.5*s.r]),[e,i]=[0,1].map(s=>(Math.min(...t.map(r=>r[s]))+Math.max(...t.map(r=>r[s])))/2);return{x:e,z:i,r:Math.max(7,...t.map(s=>Math.hypot(s[0]-e,s[1]-i)+3))}}function L0(n=!1){Ns(!1),en=Fp(),N0(Number(Jt("day").value)),qt.go(void 0,n?0:1.7)}function N0(n){let t=se.view?.tiles.length??0;se.view=en(n),Jt("day-says").textContent=`after ${n} of ${xo} days`,qt.show(se.view,se.view.tiles.length-t>0&&se.view.tiles.length-t<60?new Map(se.view.tiles.slice(t).map((e,i)=>[e.n,i*.02])):void 0),qt.setLight(se.state.settings.light),Nr(),Pc()}function fd(){en=null,Wa(),qt.go(void 0,0)}var Ic=null;qt.canvas.addEventListener("pointerdown",n=>{Ic=[n.clientX,n.clientY],Xa(!0)});qt.canvas.addEventListener("wheel",()=>Xa(!0),{passive:!0});qt.canvas.addEventListener("pointermove",n=>{n.pointerType==="mouse"&&!n.buttons&&!gn.active()&&F0(n.clientX,n.clientY)});qt.canvas.addEventListener("pointerleave",()=>{Jt("hint").hidden=!0,gn.active()||qt.mark(null)});qt.canvas.addEventListener("click",n=>{if(!Ic||Math.hypot(n.clientX-Ic[0],n.clientY-Ic[1])>6||gn.active())return;let t=qt.pick(n.clientX,n.clientY);t&&!en?Ls("topic",t.topic):t&&F0(n.clientX,n.clientY)});function F0(n,t){let e=qt.pick(n,t),i=Jt("hint");if(i.hidden=!e,qt.mark(e),!e)return;let s=se.view.topics[e.of],r=!en&&e.card&&se.state.cards.get(e.card);i.replaceChildren(B("b",{},r?ms(r.front):s.name),B("span",{},e.card?`${po[e.stage]}${r?`, ${s.name}`:""}`:e.kind==="rock"?"Where this topic began":`Laid on ${new Date(`${e.day}T12:00`).toLocaleDateString("en-CA",{day:"numeric",month:"long"})}`)),i.style.transform=`translate(${Math.min(n+14,innerWidth-270)}px, ${Math.min(t+16,innerHeight-70)}px)`}addEventListener("keydown",n=>{if(Jt("dialog").open||!se.state)return;let t=/^(INPUT|TEXTAREA|SELECT)$/.test(n.target.tagName);if(gn.active()){gn.key(n);return}n.key==="Escape"&&(Jt("landfall").hidden?Ns():Jt("landfall").hidden=!0),!(t||n.ctrlKey||n.metaKey||n.altKey)&&(n.key==="s"&&se.state.topics.length&&dd(null,5),n.key==="c"&&Dc(qt.which==="chart"?"island":"chart"),(n.key==="+"||n.key==="=")&&qt.zoom(.75),n.key==="-"&&qt.zoom(1.33))});for(let n of document.querySelectorAll("[data-panel]"))n.addEventListener("click",()=>Hi?.name===n.dataset.panel?Ns():Ls(n.dataset.panel));Jt("view-island").addEventListener("click",()=>Dc("island"));Jt("view-chart").addEventListener("click",()=>Dc("chart"));Jt("closer").addEventListener("click",()=>{Xa(!0),qt.zoom(.7)});Jt("wider").addEventListener("click",()=>qt.zoom(1.43));Jt("whole").addEventListener("click",()=>Ds());Jt("begin").addEventListener("click",()=>Ls("add","decks"));Jt("leave-example").addEventListener("click",()=>fd());Jt("day").addEventListener("input",()=>N0(Number(Jt("day").value)));var P0;addEventListener("resize",()=>{clearTimeout(P0),P0=setTimeout(()=>{se.state&&!gn.active()&&qt.go(void 0,.4)},250)});setInterval(()=>{se.state&&!gn.active()&&(qt.setLight(se.state.settings.light),en||Nr())},6e4);async function e1(){try{Cc=await zp(n=>{if(!n)return;let t=gn.active();t&&gn.stop(),se.state=n,Wa(),t&&Lr("Skerry was changed in another tab, so this sitting stopped here. Your answers are saved.")}),se.state=await Cc.load()??Wr()}catch(n){se.state=Wr(),Cc={save:async()=>{}},Lr(`This browser will not let Skerry keep anything (${n?.message??"storage is off"}). You can look around, but cards will be gone when you close the page.`)}if(se.state.topics.length){let n=qr(se.state);n!==se.state&&ud(n),Wa(),qt.go(void 0,0)}else L0(!0);qt.solid||Lr("This browser cannot draw in 3D, so your island is shown as a chart. Everything else works."),document.body.classList.add("ready")}e1();
