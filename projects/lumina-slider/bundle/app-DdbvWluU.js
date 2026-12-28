(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const u of s)if(u.type==="childList")for(const f of u.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&a(f)}).observe(document,{childList:!0,subtree:!0});function i(s){const u={};return s.integrity&&(u.integrity=s.integrity),s.referrerPolicy&&(u.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?u.credentials="include":s.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function a(s){if(s.ep)return;s.ep=!0;const u=i(s);fetch(s.href,u)}})();var Bp={exports:{}},cu={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fy;function QT(){if(fy)return cu;fy=1;var l=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(a,s,u){var f=null;if(u!==void 0&&(f=""+u),s.key!==void 0&&(f=""+s.key),"key"in s){u={};for(var h in s)h!=="key"&&(u[h]=s[h])}else u=s;return s=u.ref,{$$typeof:l,type:a,key:f,ref:s!==void 0?s:null,props:u}}return cu.Fragment=t,cu.jsx=i,cu.jsxs=i,cu}var hy;function JT(){return hy||(hy=1,Bp.exports=QT()),Bp.exports}var _t=JT(),Fp={exports:{}},re={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dy;function $T(){if(dy)return re;dy=1;var l=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),f=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(b){return b===null||typeof b!="object"?null:(b=M&&b[M]||b["@@iterator"],typeof b=="function"?b:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,x={};function N(b,H,st){this.props=b,this.context=H,this.refs=x,this.updater=st||E}N.prototype.isReactComponent={},N.prototype.setState=function(b,H){if(typeof b!="object"&&typeof b!="function"&&b!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,b,H,"setState")},N.prototype.forceUpdate=function(b){this.updater.enqueueForceUpdate(this,b,"forceUpdate")};function O(){}O.prototype=N.prototype;function D(b,H,st){this.props=b,this.context=H,this.refs=x,this.updater=st||E}var P=D.prototype=new O;P.constructor=D,S(P,N.prototype),P.isPureReactComponent=!0;var B=Array.isArray;function L(){}var I={H:null,A:null,T:null,S:null},R=Object.prototype.hasOwnProperty;function w(b,H,st){var it=st.ref;return{$$typeof:l,type:b,key:H,ref:it!==void 0?it:null,props:st}}function G(b,H){return w(b.type,H,b.props)}function at(b){return typeof b=="object"&&b!==null&&b.$$typeof===l}function $(b){var H={"=":"=0",":":"=2"};return"$"+b.replace(/[=:]/g,function(st){return H[st]})}var ft=/\/+/g;function ut(b,H){return typeof b=="object"&&b!==null&&b.key!=null?$(""+b.key):H.toString(36)}function X(b){switch(b.status){case"fulfilled":return b.value;case"rejected":throw b.reason;default:switch(typeof b.status=="string"?b.then(L,L):(b.status="pending",b.then(function(H){b.status==="pending"&&(b.status="fulfilled",b.value=H)},function(H){b.status==="pending"&&(b.status="rejected",b.reason=H)})),b.status){case"fulfilled":return b.value;case"rejected":throw b.reason}}throw b}function Q(b,H,st,it,xt){var bt=typeof b;(bt==="undefined"||bt==="boolean")&&(b=null);var Ct=!1;if(b===null)Ct=!0;else switch(bt){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(b.$$typeof){case l:case t:Ct=!0;break;case _:return Ct=b._init,Q(Ct(b._payload),H,st,it,xt)}}if(Ct)return xt=xt(b),Ct=it===""?"."+ut(b,0):it,B(xt)?(st="",Ct!=null&&(st=Ct.replace(ft,"$&/")+"/"),Q(xt,H,st,"",function($t){return $t})):xt!=null&&(at(xt)&&(xt=G(xt,st+(xt.key==null||b&&b.key===xt.key?"":(""+xt.key).replace(ft,"$&/")+"/")+Ct)),H.push(xt)),1;Ct=0;var Tt=it===""?".":it+":";if(B(b))for(var Mt=0;Mt<b.length;Mt++)it=b[Mt],bt=Tt+ut(it,Mt),Ct+=Q(it,H,st,bt,xt);else if(Mt=T(b),typeof Mt=="function")for(b=Mt.call(b),Mt=0;!(it=b.next()).done;)it=it.value,bt=Tt+ut(it,Mt++),Ct+=Q(it,H,st,bt,xt);else if(bt==="object"){if(typeof b.then=="function")return Q(X(b),H,st,it,xt);throw H=String(b),Error("Objects are not valid as a React child (found: "+(H==="[object Object]"?"object with keys {"+Object.keys(b).join(", ")+"}":H)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function Y(b,H,st){if(b==null)return b;var it=[],xt=0;return Q(b,it,"","",function(bt){return H.call(st,bt,xt++)}),it}function mt(b){if(b._status===-1){var H=b._result,st=H();st.then(function(it){(b._status===0||b._status===-1)&&(b._status=1,b._result=it,st.status===void 0&&(st.status="fulfilled",st.value=it))},function(it){(b._status===0||b._status===-1)&&(b._status=2,b._result=it,st.status===void 0&&(st.status="rejected",st.reason=it))}),b._status===-1&&(b._status=0,b._result=st)}if(b._status===1)return b._result.default;throw b._result}var St=typeof reportError=="function"?reportError:function(b){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var H=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof b=="object"&&b!==null&&typeof b.message=="string"?String(b.message):String(b),error:b});if(!window.dispatchEvent(H))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",b);return}console.error(b)};function It(b){var H=I.T,st={};st.types=H!==null?H.types:null,I.T=st;try{var it=b(),xt=I.S;xt!==null&&xt(st,it),typeof it=="object"&&it!==null&&typeof it.then=="function"&&it.then(L,St)}catch(bt){St(bt)}finally{H!==null&&st.types!==null&&(H.types=st.types),I.T=H}}function Yt(b){var H=I.T;if(H!==null){var st=H.types;st===null?H.types=[b]:st.indexOf(b)===-1&&st.push(b)}else It(Yt.bind(null,b))}var he={map:Y,forEach:function(b,H,st){Y(b,function(){H.apply(this,arguments)},st)},count:function(b){var H=0;return Y(b,function(){H++}),H},toArray:function(b){return Y(b,function(H){return H})||[]},only:function(b){if(!at(b))throw Error("React.Children.only expected to receive a single React element child.");return b}};return re.Activity=g,re.Children=he,re.Component=N,re.Fragment=i,re.Profiler=s,re.PureComponent=D,re.StrictMode=a,re.Suspense=p,re.ViewTransition=v,re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,re.__COMPILER_RUNTIME={__proto__:null,c:function(b){return I.H.useMemoCache(b)}},re.addTransitionType=Yt,re.cache=function(b){return function(){return b.apply(null,arguments)}},re.cacheSignal=function(){return null},re.cloneElement=function(b,H,st){if(b==null)throw Error("The argument must be a React element, but you passed "+b+".");var it=S({},b.props),xt=b.key;if(H!=null)for(bt in H.key!==void 0&&(xt=""+H.key),H)!R.call(H,bt)||bt==="key"||bt==="__self"||bt==="__source"||bt==="ref"&&H.ref===void 0||(it[bt]=H[bt]);var bt=arguments.length-2;if(bt===1)it.children=st;else if(1<bt){for(var Ct=Array(bt),Tt=0;Tt<bt;Tt++)Ct[Tt]=arguments[Tt+2];it.children=Ct}return w(b.type,xt,it)},re.createContext=function(b){return b={$$typeof:f,_currentValue:b,_currentValue2:b,_threadCount:0,Provider:null,Consumer:null},b.Provider=b,b.Consumer={$$typeof:u,_context:b},b},re.createElement=function(b,H,st){var it,xt={},bt=null;if(H!=null)for(it in H.key!==void 0&&(bt=""+H.key),H)R.call(H,it)&&it!=="key"&&it!=="__self"&&it!=="__source"&&(xt[it]=H[it]);var Ct=arguments.length-2;if(Ct===1)xt.children=st;else if(1<Ct){for(var Tt=Array(Ct),Mt=0;Mt<Ct;Mt++)Tt[Mt]=arguments[Mt+2];xt.children=Tt}if(b&&b.defaultProps)for(it in Ct=b.defaultProps,Ct)xt[it]===void 0&&(xt[it]=Ct[it]);return w(b,bt,xt)},re.createRef=function(){return{current:null}},re.forwardRef=function(b){return{$$typeof:h,render:b}},re.isValidElement=at,re.lazy=function(b){return{$$typeof:_,_payload:{_status:-1,_result:b},_init:mt}},re.memo=function(b,H){return{$$typeof:m,type:b,compare:H===void 0?null:H}},re.startTransition=It,re.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},re.use=function(b){return I.H.use(b)},re.useActionState=function(b,H,st){return I.H.useActionState(b,H,st)},re.useCallback=function(b,H){return I.H.useCallback(b,H)},re.useContext=function(b){return I.H.useContext(b)},re.useDebugValue=function(){},re.useDeferredValue=function(b,H){return I.H.useDeferredValue(b,H)},re.useEffect=function(b,H){return I.H.useEffect(b,H)},re.useEffectEvent=function(b){return I.H.useEffectEvent(b)},re.useId=function(){return I.H.useId()},re.useImperativeHandle=function(b,H,st){return I.H.useImperativeHandle(b,H,st)},re.useInsertionEffect=function(b,H){return I.H.useInsertionEffect(b,H)},re.useLayoutEffect=function(b,H){return I.H.useLayoutEffect(b,H)},re.useMemo=function(b,H){return I.H.useMemo(b,H)},re.useOptimistic=function(b,H){return I.H.useOptimistic(b,H)},re.useReducer=function(b,H,st){return I.H.useReducer(b,H,st)},re.useRef=function(b){return I.H.useRef(b)},re.useState=function(b){return I.H.useState(b)},re.useSyncExternalStore=function(b,H,st){return I.H.useSyncExternalStore(b,H,st)},re.useTransition=function(){return I.H.useTransition()},re.version="19.3.1",re}var py;function D_(){return py||(py=1,Fp.exports=$T()),Fp.exports}var pe=D_(),Hp={exports:{}},fu={},Gp={exports:{}},Vp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var my;function tb(){return my||(my=1,(function(l){function t(X,Q){var Y=X.length;X.push(Q);t:for(;0<Y;){var mt=Y-1>>>1,St=X[mt];if(0<s(St,Q))X[mt]=Q,X[Y]=St,Y=mt;else break t}}function i(X){return X.length===0?null:X[0]}function a(X){if(X.length===0)return null;var Q=X[0],Y=X.pop();if(Y!==Q){X[0]=Y;t:for(var mt=0,St=X.length,It=St>>>1;mt<It;){var Yt=2*(mt+1)-1,he=X[Yt],b=Yt+1,H=X[b];if(0>s(he,Y))b<St&&0>s(H,he)?(X[mt]=H,X[b]=Y,mt=b):(X[mt]=he,X[Yt]=Y,mt=Yt);else if(b<St&&0>s(H,Y))X[mt]=H,X[b]=Y,mt=b;else break t}}return Q}function s(X,Q){var Y=X.sortIndex-Q.sortIndex;return Y!==0?Y:X.id-Q.id}if(l.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;l.unstable_now=function(){return u.now()}}else{var f=Date,h=f.now();l.unstable_now=function(){return f.now()-h}}var p=[],m=[],_=1,g=null,v=3,M=!1,T=!1,E=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function D(X){for(var Q=i(m);Q!==null;){if(Q.callback===null)a(m);else if(Q.startTime<=X)a(m),Q.sortIndex=Q.expirationTime,t(p,Q);else break;Q=i(m)}}function P(X){if(E=!1,D(X),!T)if(i(p)!==null)T=!0,B||(B=!0,at());else{var Q=i(m);Q!==null&&ut(P,Q.startTime-X)}}var B=!1,L=-1,I=5,R=-1;function w(){return S?!0:!(l.unstable_now()-R<I)}function G(){if(S=!1,B){var X=l.unstable_now();R=X;var Q=!0;try{t:{T=!1,E&&(E=!1,N(L),L=-1),M=!0;var Y=v;try{e:{for(D(X),g=i(p);g!==null&&!(g.expirationTime>X&&w());){var mt=g.callback;if(typeof mt=="function"){g.callback=null,v=g.priorityLevel;var St=mt(g.expirationTime<=X);if(X=l.unstable_now(),typeof St=="function"){g.callback=St,D(X),Q=!0;break e}g===i(p)&&a(p),D(X)}else a(p);g=i(p)}if(g!==null)Q=!0;else{var It=i(m);It!==null&&ut(P,It.startTime-X),Q=!1}}break t}finally{g=null,v=Y,M=!1}Q=void 0}}finally{Q?at():B=!1}}}var at;if(typeof O=="function")at=function(){O(G)};else if(typeof MessageChannel<"u"){var $=new MessageChannel,ft=$.port2;$.port1.onmessage=G,at=function(){ft.postMessage(null)}}else at=function(){x(G,0)};function ut(X,Q){L=x(function(){X(l.unstable_now())},Q)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(X){X.callback=null},l.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<X?Math.floor(1e3/X):5},l.unstable_getCurrentPriorityLevel=function(){return v},l.unstable_next=function(X){switch(v){case 1:case 2:case 3:var Q=3;break;default:Q=v}var Y=v;v=Q;try{return X()}finally{v=Y}},l.unstable_requestPaint=function(){S=!0},l.unstable_runWithPriority=function(X,Q){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var Y=v;v=X;try{return Q()}finally{v=Y}},l.unstable_scheduleCallback=function(X,Q,Y){var mt=l.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?mt+Y:mt):Y=mt,X){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=Y+St,X={id:_++,callback:Q,priorityLevel:X,startTime:Y,expirationTime:St,sortIndex:-1},Y>mt?(X.sortIndex=Y,t(m,X),i(p)===null&&X===i(m)&&(E?(N(L),L=-1):E=!0,ut(P,Y-mt))):(X.sortIndex=St,t(p,X),T||M||(T=!0,B||(B=!0,at()))),X},l.unstable_shouldYield=w,l.unstable_wrapCallback=function(X){var Q=v;return function(){var Y=v;v=Q;try{return X.apply(this,arguments)}finally{v=Y}}}})(Vp)),Vp}var _y;function eb(){return _y||(_y=1,Gp.exports=tb()),Gp.exports}var kp={exports:{}},Vn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gy;function nb(){if(gy)return Vn;gy=1;var l=D_();function t(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)g+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var a={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},s=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),f=Symbol.for("react.optimistic_key");function h(_,g,v){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:s,key:M==null?null:M===f?f:""+M,children:_,containerInfo:g,implementation:v}}var p=l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Vn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Vn.browser=function(_){return{$$typeof:u,_reason:_}},Vn.createPortal=function(_,g){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(t(299));return h(_,g,null,v)},Vn.flushSync=function(_){var g=p.T,v=a.p;try{if(p.T=null,a.p=2,_)return _()}finally{p.T=g,a.p=v,a.d.f()}},Vn.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,a.d.C(_,g))},Vn.prefetchDNS=function(_){typeof _=="string"&&a.d.D(_)},Vn.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var v=g.as,M=m(v,g.crossOrigin),T=typeof g.integrity=="string"?g.integrity:void 0,E=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;v==="style"?a.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:E}):v==="script"&&a.d.X(_,{crossOrigin:M,integrity:T,fetchPriority:E,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Vn.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var v=m(g.as,g.crossOrigin);a.d.M(_,{crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&a.d.M(_)},Vn.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var v=g.as,M=m(v,g.crossOrigin);a.d.L(_,v,{crossOrigin:M,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Vn.preloadModule=function(_,g){if(typeof _=="string")if(g){var v=m(g.as,g.crossOrigin);a.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else a.d.m(_)},Vn.requestFormReset=function(_){a.d.r(_)},Vn.unstable_batchedUpdates=function(_,g){return _(g)},Vn.useFormState=function(_,g,v){return p.H.useFormState(_,g,v)},Vn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Vn.version="19.3.1",Vn}var vy;function HS(){if(vy)return kp.exports;vy=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(t){console.error(t)}}return l(),kp.exports=nb(),kp.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xy;function ib(){if(xy)return fu;xy=1;var l=eb(),t=D_(),i=HS();function a(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)n+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){for(var n=e,r=n;r&&!r.alternate;)n=r,(n.flags&4098)!==0&&(e=n.return),r=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function f(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(u(e)!==e)throw Error(a(188))}function m(e){var n=e.alternate;if(!n){if(n=u(e),n===null)throw Error(a(188));return n!==e?null:e}for(var r=e,o=n;;){var c=r.return;if(c===null)break;var d=c.alternate;if(d===null){if(o=c.return,o!==null){r=o;continue}break}if(c.child===d.child){for(d=c.child;d;){if(d===r)return p(c),e;if(d===o)return p(c),n;d=d.sibling}throw Error(a(188))}if(r.return!==o.return)r=c,o=d;else{for(var y=!1,A=c.child;A;){if(A===r){y=!0,r=c,o=d;break}if(A===o){y=!0,o=c,r=d;break}A=A.sibling}if(!y){for(A=d.child;A;){if(A===r){y=!0,r=d,o=c;break}if(A===o){y=!0,o=d,r=c;break}A=A.sibling}if(!y)throw Error(a(189))}}if(r.alternate!==o)throw Error(a(190))}if(r.tag!==3)throw Error(a(188));return r.stateNode.current===r?e:n}function _(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=_(e),n!==null)return n;e=e.sibling}return null}function g(e,n,r,o,c,d){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&r(e,o,c,d)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&g(e.child,n,r,o,c,d))return!0;e=e.sibling}return!1}function v(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function M(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function T(e){var n=[null,null],r=v(e);return r===null||E(n,e,r.child,{foundSelf:!1}),n}function E(e,n,r,o){for(;r!==null;){if(r===n)o.foundSelf=!0;else if(r.tag===5||r.tag===27||r.tag===6){if(o.foundSelf)return e[1]=r,!0;e[0]=r}else if((r.tag!==22||r.memoizedState===null)&&E(e,n,r.child,o))return!0;r=r.sibling}return!1}function S(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(a(559))}}var x=null,N=null;function O(e,n,r){return e===r?!0:e===n?(x=e,!0):!1}function D(e,n,r){return e===r?(N=e,!1):e===n?(N!==null&&(x=e),!0):!1}function P(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function B(e,n,r){for(var o=0,c=e;c;c=r(c))o++;c=0;for(var d=n;d;d=r(d))c++;for(;0<o-c;)e=r(e),o--;for(;0<c-o;)n=r(n),c--;for(;o--;){if(e===n||n!==null&&e===n.alternate)return e;e=r(e),n=r(n)}return null}var L=Object.assign,I=Symbol.for("react.element"),R=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),at=Symbol.for("react.strict_mode"),$=Symbol.for("react.profiler"),ft=Symbol.for("react.consumer"),ut=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),Y=Symbol.for("react.suspense_list"),mt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),It=Symbol.for("react.activity"),Yt=Symbol.for("react.legacy_hidden"),he=Symbol.for("react.memo_cache_sentinel"),b=Symbol.for("react.view_transition"),H=Symbol.for("react.recoverable"),st=Symbol.iterator;function it(e){return e===null||typeof e!="object"?null:(e=st&&e[st]||e["@@iterator"],typeof e=="function"?e:null)}var xt=Symbol.for("react.client.reference");function bt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===xt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case G:return"Fragment";case $:return"Profiler";case at:return"StrictMode";case Q:return"Suspense";case Y:return"SuspenseList";case It:return"Activity";case b:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case w:return"Portal";case ut:return e.displayName||"Context";case ft:return(e._context.displayName||"Context")+".Consumer";case X:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case mt:return n=e.displayName||null,n!==null?n:bt(e.type)||"Memo";case St:n=e._payload,e=e._init;try{return bt(e(n))}catch{}}return null}var Ct=Array.isArray,Tt=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Mt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$t={pending:!1,data:null,method:null,action:null},V=[],Qe=-1;function te(e){return{current:e}}function Kt(e){0>Qe||(e.current=V[Qe],V[Qe]=null,Qe--)}function wt(e,n){Qe++,V[Qe]=e.current,e.current=n}var oe=te(null),kt=te(null),z=te(null),C=te(null);function et(e,n){switch(wt(z,n),wt(kt,e),wt(oe,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?yx(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=yx(n),e=Sx(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Kt(oe),wt(oe,e)}function vt(){Kt(oe),Kt(kt),Kt(z)}function Et(e){var n=e.memoizedState;n!==null&&(zo._currentValue=n.memoizedState,wt(C,e)),n=oe.current;var r=Sx(n,e.type);n!==r&&(wt(kt,e),wt(oe,r))}function gt(e){kt.current===e&&(Kt(oe),Kt(kt)),C.current===e&&(Kt(C),zo._currentValue=$t)}var Wt,zt;function Bt(e){if(Wt===void 0)try{throw Error()}catch(r){var n=r.stack.trim().match(/\n( *(at )?)/);Wt=n&&n[1]||"",zt=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Wt+e+zt}var ge=!1;function Rt(e,n){if(!e||ge)return"";ge=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(Nt){var W=Nt}Reflect.construct(e,[],pt)}else{try{pt.call()}catch(Nt){W=Nt}pt=!1;try{var nt=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pt=!0,new e}finally{pt&&(nt!==void 0?Object.defineProperty(e.prototype,"props",nt):delete e.prototype.props)}}}else{try{throw Error()}catch(Nt){W=Nt}(pt=e())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(Nt){if(Nt&&W&&typeof Nt.stack=="string")return[Nt.stack,W.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=o.DetermineComponentFrameRoot(),y=d[0],A=d[1];if(y&&A){var F=y.split(`
`),Z=A.split(`
`);for(c=o=0;o<F.length&&!F[o].includes("DetermineComponentFrameRoot");)o++;for(;c<Z.length&&!Z[c].includes("DetermineComponentFrameRoot");)c++;if(o===F.length||c===Z.length)for(o=F.length-1,c=Z.length-1;1<=o&&0<=c&&F[o]!==Z[c];)c--;for(;1<=o&&0<=c;o--,c--)if(F[o]!==Z[c]){if(o!==1||c!==1)do if(o--,c--,0>c||F[o]!==Z[c]){var rt=`
`+F[o].replace(" at new "," at ");return e.displayName&&rt.includes("<anonymous>")&&(rt=rt.replace("<anonymous>",e.displayName)),rt}while(1<=o&&0<=c);break}}}finally{ge=!1,Error.prepareStackTrace=r}return(r=e?e.displayName||e.name:"")?Bt(r):""}function Xt(e,n){switch(e.tag){case 26:case 27:case 5:return Bt(e.type);case 16:return Bt("Lazy");case 13:return e.child!==n&&n!==null?Bt("Suspense Fallback"):Bt("Suspense");case 19:return Bt("SuspenseList");case 0:case 15:return Rt(e.type,!1);case 11:return Rt(e.type.render,!1);case 1:return Rt(e.type,!0);case 31:return Bt("Activity");case 30:return Bt("ViewTransition");default:return""}}function ee(e){try{var n="",r=null;do n+=Xt(e,r),r=e,e=e.return;while(e);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var ie=Object.prototype.hasOwnProperty,Vt=l.unstable_scheduleCallback,_e=l.unstable_cancelCallback,le=l.unstable_shouldYield,Fe=l.unstable_requestPaint,q=l.unstable_now,Ft=l.unstable_getCurrentPriorityLevel,ht=l.unstable_ImmediatePriority,yt=l.unstable_UserBlockingPriority,Pt=l.unstable_NormalPriority,Ht=l.unstable_LowPriority,se=l.unstable_IdlePriority,tn=l.log,Rn=l.unstable_setDisableYieldValue,Te=null,Je=null;function Cn(e){if(typeof tn=="function"&&Rn(e),Je&&typeof Je.setStrictMode=="function")try{Je.setStrictMode(Te,e)}catch{}}var Xn=Math.clz32?Math.clz32:xl,qu=Math.log,wa=Math.LN2;function xl(e){return e>>>=0,e===0?32:31-(qu(e)/wa|0)|0}var is=256,as=262144,Da=4194304;function ca(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ua(e,n,r){var o=e.pendingLanes;if(o===0)return 0;var c=0,d=e.suspendedLanes,y=e.pingedLanes;e=e.warmLanes;var A=o&134217727;return A!==0?(o=A&~d,o!==0?c=ca(o):(y&=A,y!==0?c=ca(y):r||(r=A&~e,r!==0&&(c=ca(r))))):(A=o&~d,A!==0?c=ca(A):y!==0?c=ca(y):r||(r=o&~e,r!==0&&(c=ca(r)))),c===0?0:n!==0&&n!==c&&(n&d)===0&&(d=c&-c,r=n&-n,d>=r||d===32&&(r&4194048)!==0)?n:c}function cr(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function yl(e,n){(n&8)!==0&&(n|=n&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=n;0<r;){var o=31-Xn(r),c=1<<o;n|=e[o],r&=~c}return n}function hh(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Yu(){var e=Da;return Da<<=1,(Da&62914560)===0&&(Da=4194304),e}function Sl(e){for(var n=[],r=0;31>r;r++)n.push(e);return n}function rs(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function dh(e,n,r,o,c,d){var y=e.pendingLanes;e.pendingLanes=r,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=r,e.entangledLanes&=r,e.errorRecoveryDisabledLanes&=r,e.shellSuspendCounter=0;var A=e.entanglements,F=e.expirationTimes,Z=e.hiddenUpdates;for(r=y&~r;0<r;){var rt=31-Xn(r),pt=1<<rt;A[rt]=0,F[rt]=-1;var W=Z[rt];if(W!==null)for(Z[rt]=null,rt=0;rt<W.length;rt++){var nt=W[rt];nt!==null&&(nt.lane&=-536870913)}r&=~pt}o!==0&&Wu(e,o,0),d!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=d&~(y&~n))}function Wu(e,n,r){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-Xn(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|r&261930}function U(e,n){var r=e.entangledLanes|=n;for(e=e.entanglements;r;){var o=31-Xn(r),c=1<<o;c&n|e[o]&n&&(e[o]|=n),r&=~c}}function K(e,n){var r=n&-n;return r=(r&42)!==0?1:ot(r),(r&(e.suspendedLanes|n))!==0?0:r}function ot(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function lt(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function J(){var e=Mt.p;return e!==0?e:(e=window.event,e===void 0?32:ay(e.type))}function At(e,n){var r=Mt.p;try{return Mt.p=e,n()}finally{Mt.p=r}}var Ut=Math.random().toString(36).slice(2),Dt="__reactFiber$"+Ut,Lt="__reactProps$"+Ut,Jt="__reactContainer$"+Ut,ae="__reactEvents$"+Ut,Qt="__reactListeners$"+Ut,be="__reactHandles$"+Ut,we="__reactResources$"+Ut,je="__reactMarker$"+Ut,Xe="__reactLoad$"+Ut;function ve(e){delete e[Dt],delete e[Lt],delete e[Qt],delete e[be]}function jt(e){var n;if(n=e[Dt])return n;for(var r=e.parentNode;r;){if(n=r[Jt]||r[Dt]){if(r=n.alternate,n.child!==null||r!==null&&r.child!==null)for(e=Bx(e);e!==null;){if(r=e[Dt])return r;e=Bx(e)}return n}e=r,r=e.parentNode}return null}function en(e){if(e=e[Dt]||e[Jt]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Se(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(a(33))}function wn(e){var n=e[we];return n||(n=e[we]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function $e(e){e[je]=!0}function qn(e){e[Xe]=void 0}var fr=new Set,qe={};function mn(e,n){En(e,n),En(e+"Capture",n)}function En(e,n){for(qe[e]=n,e=0;e<n.length;e++)fr.add(n[e])}var zn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Pn={},Qs={};function Na(e){return ie.call(Qs,e)?!0:ie.call(Pn,e)?!1:zn.test(e)?Qs[e]=!0:(Pn[e]=!0,!1)}var De=!1;function sg(){var e=De;return De=!1,e}function ju(e,n,r){if(Na(n))if(r===null)e.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,r)}}function Zu(e,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,r)}}function La(e,n,r,o){if(o===null)e.removeAttribute(r);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(r);return}e.setAttributeNS(n,r,o)}}function vi(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function og(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function gM(e,n,r){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,d=o.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(y){r=""+y,d.call(this,y)}}),Object.defineProperty(e,n,{enumerable:o.enumerable}),{getValue:function(){return r},setValue:function(y){r=""+y},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function ph(e){if(!e._valueTracker){var n=og(e)?"checked":"value";e._valueTracker=gM(e,n,""+e[n])}}function lg(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var r=n.getValue(),o="";return e&&(o=og(e)?e.checked?"true":"false":e.value),e=o,e!==r?(n.setValue(e),!0):!1}var vM=/[\n"\\]/g;function Pi(e){return e.replace(vM,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function mh(e,n,r,o,c,d,y,A){e.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?e.type=y:e.removeAttribute("type"),n!=null?y==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+vi(n)):e.value!==""+vi(n)&&(e.value=""+vi(n)):y!=="submit"&&y!=="reset"||e.removeAttribute("value"),n!=null?y==="number"&&e.value==n?_h(e,vi(e.value)):_h(e,vi(n)):r!=null?_h(e,vi(r)):o!=null&&e.removeAttribute("value"),c==null&&d!=null&&(e.defaultChecked=!!d),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?e.name=""+vi(A):e.removeAttribute("name")}function ug(e,n,r,o,c,d,y,A){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(e.type=d),n!=null||r!=null){if(!(d!=="submit"&&d!=="reset"||n!=null)){ph(e);return}r=r!=null?""+vi(r):"",n=n!=null?""+vi(n):r,A||n===e.value||(e.value=n),e.defaultValue=n}o=o??c,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=A?e.checked:!!o,e.defaultChecked=!!o,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(e.name=y),ph(e)}function _h(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function Js(e,n,r,o){if(e=e.options,n){n={};for(var c=0;c<r.length;c++)n["$"+r[c]]=!0;for(r=0;r<e.length;r++)c=n.hasOwnProperty("$"+e[r].value),e[r].selected!==c&&(e[r].selected=c),c&&o&&(e[r].defaultSelected=!0)}else{for(r=""+vi(r),n=null,c=0;c<e.length;c++){if(e[c].value===r){e[c].selected=!0,o&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function cg(e,n,r){if(n!=null&&(n=""+vi(n),n!==e.value&&(e.value=n),r==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=r!=null?""+vi(r):""}function fg(e,n,r,o){if(n==null){if(o!=null){if(r!=null)throw Error(a(92));if(Ct(o)){if(1<o.length)throw Error(a(93));o=o[0]}r=o}r==null&&(r=""),n=r}r=vi(n),e.defaultValue=r,o=e.textContent,o===r&&o!==""&&o!==null&&(e.value=o),ph(e)}function $s(e,n){if(n){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=n;return}}e.textContent=n}var xM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function hg(e,n,r){var o=n.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,r):typeof r!="number"||r===0||xM.has(n)?n==="float"?e.cssFloat=r:e[n]=(""+r).trim():e[n]=r+"px"}function dg(e,n,r){if(n!=null&&typeof n!="object")throw Error(a(62));if(e=e.style,r!=null){for(var o in r)!r.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="",De=!0);for(var c in n)o=n[c],n.hasOwnProperty(c)&&r[c]!==o&&(hg(e,c,o),De=!0)}else for(var d in n)n.hasOwnProperty(d)&&hg(e,d,n[d])}function gh(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var yM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),SM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ku(e){return SM.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function fa(){}var vh=null;function xh(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var to=null,eo=null;function pg(e){var n=en(e);if(n&&(e=n.stateNode)){var r=e[Lt]||null;t:switch(e=n.stateNode,n.type){case"input":if(mh(e,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),n=r.name,r.type==="radio"&&n!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+Pi(""+n)+'"][type="radio"]'),n=0;n<r.length;n++){var o=r[n];if(o!==e&&o.form===e.form){var c=o[Lt]||null;if(!c)throw Error(a(90));mh(o,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<r.length;n++)o=r[n],o.form===e.form&&lg(o)}break t;case"textarea":cg(e,r.value,r.defaultValue);break t;case"select":n=r.value,n!=null&&Js(e,!!r.multiple,n,!1)}}}var yh=!1;function mg(e,n,r){if(yh)return e(n,r);yh=!0;try{var o=e(n);return o}finally{if(yh=!1,(to!==null||eo!==null)&&(Kc(),to&&(n=to,e=eo,eo=to=null,pg(n),e)))for(n=0;n<e.length;n++)pg(e[n])}}function Ml(e,n){var r=e.stateNode;if(r===null)return null;var o=r[Lt]||null;if(o===null)return null;r=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break t;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(a(231,n,typeof r));return r}var Oa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Sh=!1;if(Oa)try{var El={};Object.defineProperty(El,"passive",{get:function(){Sh=!0}}),window.addEventListener("test",El,El),window.removeEventListener("test",El,El)}catch{Sh=!1}var hr=null,Mh=null,Qu=null;function _g(){if(Qu)return Qu;var e,n=Mh,r=n.length,o,c="value"in hr?hr.value:hr.textContent,d=c.length;for(e=0;e<r&&n[e]===c[e];e++);var y=r-e;for(o=1;o<=y&&n[r-o]===c[d-o];o++);return Qu=c.slice(e,1<o?1-o:void 0)}function Ju(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function $u(){return!0}function gg(){return!1}function Jn(e){function n(r,o,c,d,y){this._reactName=r,this._targetInst=c,this.type=o,this.nativeEvent=d,this.target=y,this.currentTarget=null;for(var A in e)e.hasOwnProperty(A)&&(r=e[A],this[A]=r?r(d):d[A]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?$u:gg,this.isPropagationStopped=gg,this}return L(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=$u)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=$u)},persist:function(){},isPersistent:$u}),n}var dr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},tc=Jn(dr),Tl=L({},dr,{view:0,detail:0}),MM=Jn(Tl),Eh,Th,bl,ec=L({},Tl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ah,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==bl&&(bl&&e.type==="mousemove"?(Eh=e.screenX-bl.screenX,Th=e.screenY-bl.screenY):Th=Eh=0,bl=e),Eh)},movementY:function(e){return"movementY"in e?e.movementY:Th}}),vg=Jn(ec),EM=L({},ec,{dataTransfer:0}),TM=Jn(EM),bM=L({},Tl,{relatedTarget:0}),bh=Jn(bM),AM=L({},dr,{animationName:0,elapsedTime:0,pseudoElement:0}),RM=Jn(AM),CM=L({},dr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),wM=Jn(CM),DM=L({},dr,{data:0}),xg=Jn(DM),UM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},NM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},LM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function OM(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=LM[e])?!!n[e]:!1}function Ah(){return OM}var zM=L({},Tl,{key:function(e){if(e.key){var n=UM[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Ju(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?NM[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ah,charCode:function(e){return e.type==="keypress"?Ju(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ju(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),PM=Jn(zM),IM=L({},ec,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),yg=Jn(IM),BM=L({},dr,{submitter:0}),FM=Jn(BM),HM=L({},Tl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ah}),GM=Jn(HM),VM=L({},dr,{propertyName:0,elapsedTime:0,pseudoElement:0}),kM=Jn(VM),XM=L({},ec,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),qM=Jn(XM),YM=L({},dr,{newState:0,oldState:0,source:0}),WM=Jn(YM),jM=[9,13,27,32],Rh=Oa&&"CompositionEvent"in window,Al=null;Oa&&"documentMode"in document&&(Al=document.documentMode);var ZM=Oa&&"TextEvent"in window&&!Al,Sg=Oa&&(!Rh||Al&&8<Al&&11>=Al),Mg=" ",Eg=!1;function Tg(e,n){switch(e){case"keyup":return jM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function bg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var no=!1;function KM(e,n){switch(e){case"compositionend":return bg(n);case"keypress":return n.which!==32?null:(Eg=!0,Mg);case"textInput":return e=n.data,e===Mg&&Eg?null:e;default:return null}}function QM(e,n){if(no)return e==="compositionend"||!Rh&&Tg(e,n)?(e=_g(),Qu=Mh=hr=null,no=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Sg&&n.locale!=="ko"?null:n.data;default:return null}}var JM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ag(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!JM[e.type]:n==="textarea"}function Rg(e,n,r,o){to?eo?eo.push(o):eo=[o]:to=o,n=nf(n,"onChange"),0<n.length&&(r=new tc("onChange","change",null,r,o),e.push({event:r,listeners:n}))}var Rl=null,Cl=null;function $M(e){px(e,0)}function nc(e){var n=Se(e);if(lg(n))return e}function Cg(e,n){if(e==="change")return n}var wg=!1;if(Oa){var Ch;if(Oa){var wh="oninput"in document;if(!wh){var Dg=document.createElement("div");Dg.setAttribute("oninput","return;"),wh=typeof Dg.oninput=="function"}Ch=wh}else Ch=!1;wg=Ch&&(!document.documentMode||9<document.documentMode)}function Ug(){Rl&&(Rl.detachEvent("onpropertychange",Ng),Cl=Rl=null)}function Ng(e){if(e.propertyName==="value"&&nc(Cl)){var n=[];Rg(n,Cl,e,xh(e)),mg($M,n)}}function tE(e,n,r){e==="focusin"?(Ug(),Rl=n,Cl=r,Rl.attachEvent("onpropertychange",Ng)):e==="focusout"&&Ug()}function eE(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return nc(Cl)}function nE(e,n){if(e==="click")return nc(n)}function iE(e,n){if(e==="input"||e==="change")return nc(n)}function aE(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var xi=typeof Object.is=="function"?Object.is:aE;function wl(e,n){if(xi(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var r=Object.keys(e),o=Object.keys(n);if(r.length!==o.length)return!1;for(o=0;o<r.length;o++){var c=r[o];if(!ie.call(n,c)||!xi(e[c],n[c]))return!1}return!0}function Dh(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Lg(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Og(e,n){var r=Lg(e);e=0;for(var o;r;){if(r.nodeType===3){if(o=e+r.textContent.length,e<=n&&o>=n)return{node:r,offset:n-e};e=o}t:{for(;r;){if(r.nextSibling){r=r.nextSibling;break t}r=r.parentNode}r=void 0}r=Lg(r)}}function zg(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?zg(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Pg(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Dh(e.document);n instanceof e.HTMLIFrameElement;){try{var r=typeof n.contentWindow.location.href=="string"}catch{r=!1}if(r)e=n.contentWindow;else break;n=Dh(e.document)}return n}function Uh(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var rE=Oa&&"documentMode"in document&&11>=document.documentMode,io=null,Nh=null,Dl=null,Lh=!1;function Ig(e,n,r){var o=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;Lh||io==null||io!==Dh(o)||(o=io,"selectionStart"in o&&Uh(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Dl&&wl(Dl,o)||(Dl=o,o=nf(Nh,"onSelect"),0<o.length&&(n=new tc("onSelect","select",null,n,r),e.push({event:n,listeners:o}),n.target=io)))}function ss(e,n){var r={};return r[e.toLowerCase()]=n.toLowerCase(),r["Webkit"+e]="webkit"+n,r["Moz"+e]="moz"+n,r}var ao={animationend:ss("Animation","AnimationEnd"),animationiteration:ss("Animation","AnimationIteration"),animationstart:ss("Animation","AnimationStart"),transitionrun:ss("Transition","TransitionRun"),transitionstart:ss("Transition","TransitionStart"),transitioncancel:ss("Transition","TransitionCancel"),transitionend:ss("Transition","TransitionEnd")},Oh={},Bg={};Oa&&(Bg=document.createElement("div").style,"AnimationEvent"in window||(delete ao.animationend.animation,delete ao.animationiteration.animation,delete ao.animationstart.animation),"TransitionEvent"in window||delete ao.transitionend.transition);function os(e){if(Oh[e])return Oh[e];if(!ao[e])return e;var n=ao[e],r;for(r in n)if(n.hasOwnProperty(r)&&r in Bg)return Oh[e]=n[r];return e}var Fg=os("animationend"),Hg=os("animationiteration"),Gg=os("animationstart"),sE=os("transitionrun"),oE=os("transitionstart"),lE=os("transitioncancel"),Vg=os("transitionend"),kg=new Map,zh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");zh.push("scrollEnd");function Qi(e,n){kg.set(e,n),mn(n,[e])}var uE=0;function za(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=ea.identifierPrefix;var r=uE++;return e="_"+e+"t_"+r.toString(32)+"_",n.autoName=e}function Xg(e){if(e==null||typeof e=="string")return e;var n=null,r=bo;if(r!==null)for(var o=0;o<r.length;o++){var c=e[r[o]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??e.default}function Pa(e,n){return e=Xg(e),n=Xg(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var ic=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ii=[],ro=0,Ph=0;function ac(){for(var e=ro,n=Ph=ro=0;n<e;){var r=Ii[n];Ii[n++]=null;var o=Ii[n];Ii[n++]=null;var c=Ii[n];Ii[n++]=null;var d=Ii[n];if(Ii[n++]=null,o!==null&&c!==null){var y=o.pending;y===null?c.next=c:(c.next=y.next,y.next=c),o.pending=c}d!==0&&qg(r,c,d)}}function rc(e,n,r,o){Ii[ro++]=e,Ii[ro++]=n,Ii[ro++]=r,Ii[ro++]=o,Ph|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function Ih(e,n,r,o){return rc(e,n,r,o),sc(e)}function ls(e,n){return rc(e,null,null,n),sc(e)}function qg(e,n,r){e.lanes|=r;var o=e.alternate;o!==null&&(o.lanes|=r);for(var c=!1,d=e.return;d!==null;)d.childLanes|=r,o=d.alternate,o!==null&&(o.childLanes|=r),d.tag===22&&(e=d.stateNode,e===null||e._visibility&1||(c=!0)),e=d,d=d.return;return e.tag===3?(d=e.stateNode,c&&n!==null&&(c=31-Xn(r),e=d.hiddenUpdates,o=e[c],o===null?e[c]=[n]:o.push(n),n.lane=r|536870912),d):null}function sc(e){if(50<Jl)throw Jl=0,Zc=null,Error(a(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var so={};function cE(e,n,r,o){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ai(e,n,r,o){return new cE(e,n,r,o)}function Bh(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ia(e,n){var r=e.alternate;return r===null?(r=ai(e.tag,n,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=n,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&1206910976,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,n=e.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r.refCleanup=e.refCleanup,r}function Yg(e,n){e.flags&=1206910978;var r=e.alternate;return r===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=r.childLanes,e.lanes=r.lanes,e.child=r.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=r.memoizedProps,e.memoizedState=r.memoizedState,e.updateQueue=r.updateQueue,e.type=r.type,n=r.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function oc(e,n,r,o,c,d){var y=0;if(o=e,typeof o=="function")Bh(o)&&(y=1);else if(typeof o=="string")y=BT(e,r,oe.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(o){case It:return e=ai(31,r,n,c),e.elementType=It,e.lanes=d,e;case G:return us(r.children,c,d,n);case at:y=8,c|=24;break;case $:return e=ai(12,r,n,c|2),e.elementType=$,e.lanes=d,e;case Q:return e=ai(13,r,n,c),e.elementType=Q,e.lanes=d,e;case Y:return e=ai(19,r,n,c),e.elementType=Y,e.lanes=d,e;case Yt:case b:return e=c|32,e=ai(30,r,n,e),e.elementType=b,e.lanes=d,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case ut:y=10;break t;case ft:y=9;break t;case X:y=11;break t;case mt:y=14;break t;case St:y=16,o=null;break t}y=29,r=Error(a(130,e===null?"null":typeof e,"")),o=null}return n=ai(y,r,n,c),n.elementType=e,n.type=o,n.lanes=d,n}function us(e,n,r,o){return e=ai(7,e,o,n),e.lanes=r,e}function Fh(e,n,r){return e=ai(6,e,null,n),e.lanes=r,e}function Wg(e){var n=ai(18,null,null,0);return n.stateNode=e,n}function Hh(e,n,r){return n=ai(4,e.children!==null?e.children:[],e.key,n),n.lanes=r,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var jg=new WeakMap;function Bi(e,n){if(typeof e=="object"&&e!==null){var r=jg.get(e);return r!==void 0?r:(n={value:e,source:n,stack:ee(n)},jg.set(e,n),n)}return{value:e,source:n,stack:ee(n)}}var oo=[],lo=0,lc=null,Ul=0,Fi=[],Hi=0,pr=null,ha=1,da="";function Ba(e,n){oo[lo++]=Ul,oo[lo++]=lc,lc=e,Ul=n}function Zg(e,n,r){Fi[Hi++]=ha,Fi[Hi++]=da,Fi[Hi++]=pr,pr=e;var o=ha;e=da;var c=32-Xn(o)-1;o&=~(1<<c),r+=1;var d=32-Xn(n)+c;if(30<d){var y=c-c%5;d=(o&(1<<y)-1).toString(32),o>>=y,c-=y,ha=1<<32-Xn(n)+c|r<<c|o,da=d+e}else ha=1<<d|r<<c|o,da=e}function uc(e){e.return!==null&&(Ba(e,1),Zg(e,1,0))}function Gh(e){for(;e===lc;)lc=oo[--lo],oo[lo]=null,Ul=oo[--lo],oo[lo]=null;for(;e===pr;)pr=Fi[--Hi],Fi[Hi]=null,da=Fi[--Hi],Fi[Hi]=null,ha=Fi[--Hi],Fi[Hi]=null}function Kg(e,n){Fi[Hi++]=ha,Fi[Hi++]=da,Fi[Hi++]=pr,ha=n.id,da=n.overflow,pr=e}var Dn=null,Ze=null,me=!1,mr=null,Gi=!1,Vh=Error(a(519));function _r(e){var n=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Nl(Bi(n,e)),Vh}function Qg(e){var n=e.stateNode,r=e.type,o=e.memoizedProps;switch(n[Dt]=e,n[Lt]=o,r){case"dialog":ye("cancel",n),ye("close",n);break;case"iframe":case"object":case"embed":ye("load",n);break;case"video":case"audio":for(r=0;r<tu.length;r++)ye(tu[r],n);break;case"source":ye("error",n);break;case"img":case"image":case"link":ye("error",n),ye("load",n);break;case"details":ye("toggle",n);break;case"input":ye("invalid",n),ug(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":ye("invalid",n);break;case"textarea":ye("invalid",n),fg(n,o.value,o.defaultValue,o.children)}r=o.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||n.textContent===""+r||o.suppressHydrationWarning===!0||vx(n.textContent,r)?(o.popover!=null&&(ye("beforetoggle",n),ye("toggle",n)),o.onScroll!=null&&ye("scroll",n),o.onScrollEnd!=null&&ye("scrollend",n),o.onClick!=null&&(n.onclick=fa),n=!0):n=!1,n||_r(e,!0)}function cc(e){for(Dn=e.return;Dn;)switch(Dn.tag){case 5:case 31:case 13:Gi=!1;return;case 27:case 3:Gi=!0;return;default:Dn=Dn.return}}function uo(e){if(e!==Dn)return!1;if(!me)return cc(e),me=!0,!1;var n=e.tag,r;if((r=n!==3&&n!==27)&&((r=n===5)&&(r=e.type,r=!(r!=="form"&&r!=="button")||vp(e.type,e.memoizedProps)),r=!r),r&&Ze&&_r(e),cc(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));Ze=Ix(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));Ze=Ix(e)}else n===27?(n=Ze,Nr(e.type)?(e=Rp,Rp=null,Ze=e):Ze=n):Ze=Dn?ki(e.stateNode.nextSibling):null;return!0}function cs(){Ze=Dn=null,me=!1}function kh(){var e=mr;return e!==null&&(oi===null?oi=e:oi.push.apply(oi,e),mr=null),e}function Nl(e){mr===null?mr=[e]:mr.push(e)}var Xh=te(null),fs=null,Fa=null;function gr(e,n,r){wt(Xh,n._currentValue),n._currentValue=r}function Ha(e){e._currentValue=Xh.current,Kt(Xh)}function fc(e,n,r){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===r)break;e=e.return}}function qh(e,n,r,o){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var d=c.dependencies;if(d!==null){var y=c.child;d=d.firstContext;t:for(;d!==null;){var A=d;d=c;for(var F=0;F<n.length;F++)if(A.context===n[F]){d.lanes|=r,A=d.alternate,A!==null&&(A.lanes|=r),fc(d.return,r,e),o||(y=null);break t}d=A.next}}else if(c.tag===18){if(y=c.return,y===null)throw Error(a(341));y.lanes|=r,d=y.alternate,d!==null&&(d.lanes|=r),fc(y,r,e),y=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=r,y=c.alternate,y!==null&&(y.lanes|=r),fc(c.return,r,e),y=c.child,y=y!==null?y.sibling:null):y=c.child;if(y!==null)y.return=c;else for(y=c;y!==null;){if(y===e){y=null;break}if(c=y.sibling,c!==null){c.return=y.return,y=c;break}y=y.return}c=y}}function hs(e,n,r,o){e=null;for(var c=n,d=!1;c!==null;){if(!d){if((c.flags&524288)!==0)d=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var y=c.alternate;if(y===null)throw Error(a(387));if(y=y.memoizedProps,y!==null){var A=c.type;xi(c.pendingProps.value,y.value)||(e!==null?e.push(A):e=[A])}}else if(c===C.current){if(y=c.alternate,y===null)throw Error(a(387));y.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push(zo):e=[zo])}c=c.return}return e!==null&&qh(n,e,r,o),n.flags|=262144,e!==null}function hc(e){for(e=e.firstContext;e!==null;){if(!xi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ds(e){fs=e,Fa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function In(e){return Jg(fs,e)}function dc(e,n){return fs===null&&ds(e),Jg(e,n)}function Jg(e,n){var r=n._currentValue;if(n={context:n,memoizedValue:r,next:null},Fa===null){if(e===null)throw Error(a(308));Fa=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Fa=Fa.next=n;return r}var fE=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(r,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(r){return r()})}},hE=l.unstable_scheduleCallback,dE=l.unstable_NormalPriority,_n={$$typeof:ut,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Yh(){return{controller:new fE,data:new Map,refCount:0}}function Ll(e){e.refCount--,e.refCount===0&&hE(dE,function(){e.controller.abort()})}function $g(e,n){if((e.pendingLanes&4194048)!==0){var r=e.transitionTypes;for(r===null&&(r=e.transitionTypes=[]),e=0;e<n.length;e++){var o=n[e];r.indexOf(o)===-1&&r.push(o)}}}var Ol=null;function pE(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var zl=null,Wh=0,ps=0,co=null;function mE(e,n){if(zl===null){var r=zl=[];Wh=0,ps=up(),co={status:"pending",value:void 0,then:function(o){r.push(o)}}}return Wh++,n.then(t0,t0),n}function t0(){if(--Wh===0&&(Ol=null,zl!==null)){co!==null&&(co.status="fulfilled");var e=zl;zl=null,ps=0,co=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function _E(e,n){var r=[],o={status:"pending",value:null,reason:null,then:function(c){r.push(c)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var c=0;c<r.length;c++)(0,r[c])(n)},function(c){for(o.status="rejected",o.reason=c,c=0;c<r.length;c++)(0,r[c])(void 0)}),o}var e0=Tt.S;Tt.S=function(e,n){if(Wv=q(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&mE(e,n),Ol!==null)for(var r=wo;r!==null;)$g(r,Ol),r=r.next;if(r=e.types,r!==null){for(var o=wo;o!==null;)$g(o,r),o=o.next;if(ps!==0){o=Ol,o===null&&(o=Ol=[]);for(var c=0;c<r.length;c++){var d=r[c];o.indexOf(d)===-1&&o.push(d)}}}e0!==null&&e0(e,n)};var ms=te(null);function jh(){var e=ms.current;return e!==null?e:Ye.pooledCache}function pc(e,n){n===null?wt(ms,ms.current):wt(ms,n.pool)}function n0(){var e=jh();return e===null?null:{parent:_n._currentValue,pool:e}}var fo=Error(a(460)),Zh=Error(a(474)),mc=Error(a(542)),_c={then:function(){}};function i0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function a0(e,n,r){switch(r=e[r],r===void 0?e.push(n):r!==n&&(n.then(fa,fa),n=r),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,s0(e),e===void 0&&!("reason"in n)?Error(a(600)):e;default:if(typeof n.status=="string")n.then(fa,fa);else{if(e=Ye,e!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=o}},function(o){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,s0(e),e}throw gs=n,fo}}function _s(e){try{var n=e._init;return n(e._payload)}catch(r){throw r!==null&&typeof r=="object"&&typeof r.then=="function"?(gs=r,fo):r}}var gs=null;function r0(){if(gs===null)throw Error(a(459));var e=gs;return gs=null,e}function s0(e){if(e===fo||e===mc)throw Error(a(483))}var ho=null,Pl=0;function gc(e){var n=Pl;return Pl+=1,ho===null&&(ho=[]),a0(ho,e,n)}function vr(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function vc(e,n){throw n.$$typeof===I?Error(a(525)):(e=Object.prototype.toString.call(n),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function o0(e){function n(j,k){if(e){var tt=j.deletions;tt===null?(j.deletions=[k],j.flags|=16):tt.push(k)}}function r(j,k){if(!e)return null;for(;k!==null;)n(j,k),k=k.sibling;return null}function o(j){for(var k=new Map;j!==null;)j.key===null?k.set(j.index,j):k.set(j.key,j),j=j.sibling;return k}function c(j,k){return j=Ia(j,k),j.index=0,j.sibling=null,j}function d(j,k,tt){return j.index=tt,e?(tt=j.alternate,tt!==null?(tt=tt.index,tt<k?(j.flags|=2,k):tt):(j.flags|=134217730,k)):(j.flags|=1048576,k)}function y(j){return e&&j.alternate===null&&(j.flags|=134217730),j}function A(j,k,tt,dt){return k===null||k.tag!==6?(k=Fh(tt,j.mode,dt),k.return=j,k):(k=c(k,tt),k.return=j,k)}function F(j,k,tt,dt){var Gt=tt.type;return Gt===G?(j=rt(j,k,tt.props.children,dt,tt.key),vr(j,tt),j):k!==null&&(k.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===St&&_s(Gt)===k.type)?(k=c(k,tt.props),vr(k,tt),k.return=j,k):(k=oc(tt.type,tt.key,tt.props,null,j.mode,dt),vr(k,tt),k.return=j,k)}function Z(j,k,tt,dt){return k===null||k.tag!==4||k.stateNode.containerInfo!==tt.containerInfo||k.stateNode.implementation!==tt.implementation?(k=Hh(tt,j.mode,dt),k.return=j,k):(k=c(k,tt.children||[]),k.return=j,k)}function rt(j,k,tt,dt,Gt){return k===null||k.tag!==7?(k=us(tt,j.mode,dt,Gt),k.return=j,k):(k=c(k,tt),k.return=j,k)}function pt(j,k,tt){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=Fh(""+k,j.mode,tt),k.return=j,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case R:return tt=oc(k.type,k.key,k.props,null,j.mode,tt),vr(tt,k),tt.return=j,tt;case w:return k=Hh(k,j.mode,tt),k.return=j,k;case St:return k=_s(k),pt(j,k,tt)}if(Ct(k)||it(k))return k=us(k,j.mode,tt,null),k.return=j,k;if(typeof k.then=="function")return pt(j,gc(k),tt);if(k.$$typeof===ut)return pt(j,dc(j,k),tt);vc(j,k)}return null}function W(j,k,tt,dt){var Gt=k!==null?k.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return Gt!==null?null:A(j,k,""+tt,dt);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case R:return tt.key===Gt?F(j,k,tt,dt):null;case w:return tt.key===Gt?Z(j,k,tt,dt):null;case St:return tt=_s(tt),W(j,k,tt,dt)}if(Ct(tt)||it(tt))return Gt!==null?null:rt(j,k,tt,dt,null);if(typeof tt.then=="function")return W(j,k,gc(tt),dt);if(tt.$$typeof===ut)return W(j,k,dc(j,tt),dt);vc(j,tt)}return null}function nt(j,k,tt,dt,Gt){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return j=j.get(tt)||null,A(k,j,""+dt,Gt);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case R:return j=j.get(dt.key===null?tt:dt.key)||null,F(k,j,dt,Gt);case w:return j=j.get(dt.key===null?tt:dt.key)||null,Z(k,j,dt,Gt);case St:return dt=_s(dt),nt(j,k,tt,dt,Gt)}if(Ct(dt)||it(dt))return j=j.get(tt)||null,rt(k,j,dt,Gt,null);if(typeof dt.then=="function")return nt(j,k,tt,gc(dt),Gt);if(dt.$$typeof===ut)return nt(j,k,tt,dc(k,dt),Gt);vc(k,dt)}return null}function Nt(j,k,tt,dt){for(var Gt=null,Ee=null,Zt=k,ne=k=0,xn=null;Zt!==null&&ne<tt.length;ne++){Zt.index>ne?(xn=Zt,Zt=null):xn=Zt.sibling;var Ce=W(j,Zt,tt[ne],dt);if(Ce===null){Zt===null&&(Zt=xn);break}e&&Zt&&Ce.alternate===null&&n(j,Zt),k=d(Ce,k,ne),Ee===null?Gt=Ce:Ee.sibling=Ce,Ee=Ce,Zt=xn}if(ne===tt.length)return r(j,Zt),me&&Ba(j,ne),Gt;if(Zt===null){for(;ne<tt.length;ne++)Zt=pt(j,tt[ne],dt),Zt!==null&&(k=d(Zt,k,ne),Ee===null?Gt=Zt:Ee.sibling=Zt,Ee=Zt);return me&&Ba(j,ne),Gt}for(Zt=o(Zt);ne<tt.length;ne++)xn=nt(Zt,j,ne,tt[ne],dt),xn!==null&&(e&&(Ce=xn.alternate,Ce!==null&&Zt.delete(Ce.key===null?ne:Ce.key)),k=d(xn,k,ne),Ee===null?Gt=xn:Ee.sibling=xn,Ee=xn);return e&&Zt.forEach(function(Ir){return n(j,Ir)}),me&&Ba(j,ne),Gt}function qt(j,k,tt,dt){if(tt==null)throw Error(a(151));for(var Gt=null,Ee=null,Zt=k,ne=k=0,xn=null,Ce=tt.next();Zt!==null&&!Ce.done;ne++,Ce=tt.next()){Zt.index>ne?(xn=Zt,Zt=null):xn=Zt.sibling;var Ir=W(j,Zt,Ce.value,dt);if(Ir===null){Zt===null&&(Zt=xn);break}e&&Zt&&Ir.alternate===null&&n(j,Zt),k=d(Ir,k,ne),Ee===null?Gt=Ir:Ee.sibling=Ir,Ee=Ir,Zt=xn}if(Ce.done)return r(j,Zt),me&&Ba(j,ne),Gt;if(Zt===null){for(;!Ce.done;ne++,Ce=tt.next())Ce=pt(j,Ce.value,dt),Ce!==null&&(k=d(Ce,k,ne),Ee===null?Gt=Ce:Ee.sibling=Ce,Ee=Ce);return me&&Ba(j,ne),Gt}for(Zt=o(Zt);!Ce.done;ne++,Ce=tt.next())Ce=nt(Zt,j,ne,Ce.value,dt),Ce!==null&&(e&&(xn=Ce.alternate,xn!==null&&Zt.delete(xn.key===null?ne:xn.key)),k=d(Ce,k,ne),Ee===null?Gt=Ce:Ee.sibling=Ce,Ee=Ce);return e&&Zt.forEach(function(KT){return n(j,KT)}),me&&Ba(j,ne),Gt}function ce(j,k,tt,dt){if(typeof tt=="object"&&tt!==null&&tt.type===G&&tt.key===null&&tt.props.ref===void 0&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case R:t:{for(var Gt=tt.key;k!==null;){if(k.key===Gt){if(Gt=tt.type,Gt===G){if(k.tag===7){r(j,k.sibling),dt=c(k,tt.props.children),vr(dt,tt),dt.return=j,j=dt;break t}}else if(k.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===St&&_s(Gt)===k.type){r(j,k.sibling),dt=c(k,tt.props),vr(dt,tt),dt.return=j,j=dt;break t}r(j,k);break}else n(j,k);k=k.sibling}tt.type===G?(dt=us(tt.props.children,j.mode,dt,tt.key),vr(dt,tt),dt.return=j,j=dt):(dt=oc(tt.type,tt.key,tt.props,null,j.mode,dt),vr(dt,tt),dt.return=j,j=dt)}return y(j);case w:t:{for(Gt=tt.key;k!==null;){if(k.key===Gt)if(k.tag===4&&k.stateNode.containerInfo===tt.containerInfo&&k.stateNode.implementation===tt.implementation){r(j,k.sibling),dt=c(k,tt.children||[]),dt.return=j,j=dt;break t}else{r(j,k);break}else n(j,k);k=k.sibling}dt=Hh(tt,j.mode,dt),dt.return=j,j=dt}return y(j);case St:return tt=_s(tt),ce(j,k,tt,dt)}if(Ct(tt))return Nt(j,k,tt,dt);if(it(tt)){if(Gt=it(tt),typeof Gt!="function")throw Error(a(150));return tt=Gt.call(tt),qt(j,k,tt,dt)}if(typeof tt.then=="function")return ce(j,k,gc(tt),dt);if(tt.$$typeof===ut)return ce(j,k,dc(j,tt),dt);vc(j,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,k!==null&&k.tag===6?(r(j,k.sibling),dt=c(k,tt),dt.return=j,j=dt):(r(j,k),dt=Fh(tt,j.mode,dt),dt.return=j,j=dt),y(j)):r(j,k)}return function(j,k,tt,dt){try{Pl=0;var Gt=ce(j,k,tt,dt);return ho=null,Gt}catch(Zt){if(Zt===fo||Zt===mc)throw Zt;var Ee=ai(29,Zt,null,j.mode);return Ee.lanes=dt,Ee.return=j,Ee}finally{}}}var vs=o0(!0),l0=o0(!1),xr=!1;function Kh(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Qh(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function yr(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Sr(e,n,r){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(Le&2)!==0){var c=o.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),o.pending=n,n=sc(e),qg(e,null,r),n}return rc(e,o,n,r),sc(e)}function Il(e,n,r){if(n=n.updateQueue,n!==null&&(n=n.shared,(r&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,r|=o,n.lanes=r,U(e,r)}}function Jh(e,n){var r=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,r===o)){var c=null,d=null;if(r=r.firstBaseUpdate,r!==null){do{var y={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};d===null?c=d=y:d=d.next=y,r=r.next}while(r!==null);d===null?c=d=n:d=d.next=n}else c=d=n;r={baseState:o.baseState,firstBaseUpdate:c,lastBaseUpdate:d,shared:o.shared,callbacks:o.callbacks},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=n:e.next=n,r.lastBaseUpdate=n}var $h=!1;function Bl(){if($h){var e=co;if(e!==null)throw e}}function Fl(e,n,r,o){$h=!1;var c=e.updateQueue;xr=!1;var d=c.firstBaseUpdate,y=c.lastBaseUpdate,A=c.shared.pending;if(A!==null){c.shared.pending=null;var F=A,Z=F.next;F.next=null,y===null?d=Z:y.next=Z,y=F;var rt=e.alternate;rt!==null&&(rt=rt.updateQueue,A=rt.lastBaseUpdate,A!==y&&(A===null?rt.firstBaseUpdate=Z:A.next=Z,rt.lastBaseUpdate=F))}if(d!==null){var pt=c.baseState;y=0,rt=Z=F=null,A=d;do{var W=A.lane&-536870913,nt=W!==A.lane;if(nt?(Me&W)===W:(o&W)===W){W!==0&&W===ps&&($h=!0),rt!==null&&(rt=rt.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var Nt=e,qt=A;W=n;var ce=r;switch(qt.tag){case 1:if(Nt=qt.payload,typeof Nt=="function"){pt=Nt.call(ce,pt,W);break t}pt=Nt;break t;case 3:Nt.flags=Nt.flags&-65537|128;case 0:if(Nt=qt.payload,W=typeof Nt=="function"?Nt.call(ce,pt,W):Nt,W==null)break t;pt=L({},pt,W);break t;case 2:xr=!0}}W=A.callback,W!==null&&(e.flags|=64,nt&&(e.flags|=8192),nt=c.callbacks,nt===null?c.callbacks=[W]:nt.push(W))}else nt={lane:W,tag:A.tag,payload:A.payload,callback:A.callback,next:null},rt===null?(Z=rt=nt,F=pt):rt=rt.next=nt,y|=W;if(A=A.next,A===null){if(A=c.shared.pending,A===null)break;nt=A,A=nt.next,nt.next=null,c.lastBaseUpdate=nt,c.shared.pending=null}}while(!0);rt===null&&(F=pt),c.baseState=F,c.firstBaseUpdate=Z,c.lastBaseUpdate=rt,d===null&&(c.shared.lanes=0),Cr|=y,e.lanes=y,e.memoizedState=pt}}function u0(e,n){if(typeof e!="function")throw Error(a(191,e));e.call(n)}function c0(e,n){var r=e.callbacks;if(r!==null)for(e.callbacks=null,e=0;e<r.length;e++)u0(r[e],n)}var Mr=te(null),xc=te(0);function f0(e,n){e=qa,wt(xc,e),wt(Mr,n),qa=e|n.baseLanes}function td(){wt(xc,qa),wt(Mr,Mr.current)}function ed(){qa=xc.current,Kt(Mr),Kt(xc)}var Bn=te(null),Yn=null;function Er(e){var n=e.alternate;wt(Fn,Fn.current&1),wt(Bn,e),Yn===null&&(n===null||Mr.current!==null||n.memoizedState!==null)&&(Yn=e)}function nd(e){wt(Fn,Fn.current),wt(Bn,e),Yn===null&&(Yn=e)}function h0(e){e.tag===22?(wt(Fn,Fn.current),wt(Bn,e),Yn===null&&(Yn=e)):Tr()}function Tr(){wt(Fn,Fn.current),wt(Bn,Bn.current)}function yi(e){Kt(Bn),Yn===e&&(Yn=null),Kt(Fn)}var Fn=te(0);function Hl(e,n){wt(Bn,Bn.current),wt(Fn,n)}function id(e){Kt(Fn),Kt(Bn),Yn===e&&(Yn=null)}function yc(e){for(var n=e;n!==null;){if(n.tag===13){var r=n.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||bp(r)||Ap(r)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ga=0,ue=null,He=null,gn=null,Sc=!1,po=!1,xs=!1,Mc=0,Gl=0,mo=null,gE=0;function un(){throw Error(a(321))}function ad(e,n){if(n===null)return!1;for(var r=0;r<n.length&&r<e.length;r++)if(!xi(e[r],n[r]))return!1;return!0}function rd(e,n,r,o,c,d){return Ga=d,ue=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Tt.H=e===null||e.memoizedState===null?Z0:K0,xs=!1,d=r(o,c),xs=!1,po&&(d=p0(n,r,o,c)),d0(e),d}function d0(e){Tt.H=wc;var n=He!==null&&He.next!==null;if(Ga=0,gn=He=ue=null,Sc=!1,Gl=0,mo=null,n)throw Error(a(300));e===null||vn||(e=e.dependencies,e!==null&&hc(e)&&(vn=!0))}function p0(e,n,r,o){ue=e;var c=0;do{if(po&&(mo=null),Gl=0,po=!1,25<=c)throw Error(a(301));if(c+=1,gn=He=null,e.updateQueue!=null){var d=e.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}Tt.H=bE,d=n(r,o)}while(po);return d}function vE(){var e=Tt.H,n=e.useState()[0];return n=typeof n.then=="function"?Vl(n):n,e=e.useState()[0],(He!==null?He.memoizedState:null)!==e&&(ue.flags|=1024),n}function sd(){var e=Mc!==0;return Mc=0,e}function od(e,n,r){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~r}function ld(e){if(Sc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Sc=!1}Ga=0,gn=He=ue=null,po=!1,Gl=Mc=0,mo=null}function $n(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?ue.memoizedState=gn=e:gn=gn.next=e,gn}function hn(){if(He===null){var e=ue.alternate;e=e!==null?e.memoizedState:null}else e=He.next;var n=gn===null?ue.memoizedState:gn.next;if(n!==null)gn=n,He=e;else{if(e===null)throw ue.alternate===null?Error(a(467)):Error(a(310));He=e,e={memoizedState:He.memoizedState,baseState:He.baseState,baseQueue:He.baseQueue,queue:He.queue,next:null},gn===null?ue.memoizedState=gn=e:gn=gn.next=e}return gn}function Ec(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vl(e){var n=Gl;return Gl+=1,mo===null&&(mo=[]),e=a0(mo,e,n),n=ue,(gn===null?n.memoizedState:gn.next)===null&&(n=n.alternate,Tt.H=n===null||n.memoizedState===null?Z0:K0),e}function Tc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Vl(e);if(e.$$typeof===H)return;if(e.$$typeof===ut)return In(e)}throw Error(a(438,String(e)))}function ud(e){var n=null,r=ue.updateQueue;if(r!==null&&(n=r.memoCache),n==null){var o=ue.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),r===null&&(r=Ec(),ue.updateQueue=r),r.memoCache=n,r=n.data[n.index],r===void 0)for(r=n.data[n.index]=Array(e),o=0;o<e;o++)r[o]=he;return n.index++,r}function Va(e,n){return typeof n=="function"?n(e):n}function bc(e){var n=hn();return cd(n,He,e)}function cd(e,n,r){var o=e.queue;if(o===null)throw Error(a(311));o.lastRenderedReducer=r;var c=e.baseQueue,d=o.pending;if(d!==null){if(c!==null){var y=c.next;c.next=d.next,d.next=y}n.baseQueue=c=d,o.pending=null}if(d=e.baseState,c===null)e.memoizedState=d;else{n=c.next;var A=y=null,F=null,Z=n,rt=!1;do{var pt=Z.lane&-536870913;if(pt!==Z.lane?(Me&pt)===pt:(Ga&pt)===pt){var W=Z.revertLane;if(W===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),pt===ps&&(rt=!0);else if((Ga&W)===W){Z=Z.next,W===ps&&(rt=!0);continue}else pt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},F===null?(A=F=pt,y=d):F=F.next=pt,ue.lanes|=W,Cr|=W;pt=Z.action,xs&&r(d,pt),d=Z.hasEagerState?Z.eagerState:r(d,pt)}else W={lane:pt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},F===null?(A=F=W,y=d):F=F.next=W,ue.lanes|=pt,Cr|=pt;Z=Z.next}while(Z!==null&&Z!==n);if(F===null?y=d:F.next=A,!xi(d,e.memoizedState)&&(vn=!0,rt&&(r=co,r!==null)))throw r;e.memoizedState=d,e.baseState=y,e.baseQueue=F,o.lastRenderedState=d}return c===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function fd(e){var n=hn(),r=n.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var o=r.dispatch,c=r.pending,d=n.memoizedState;if(c!==null){r.pending=null;var y=c=c.next;do d=e(d,y.action),y=y.next;while(y!==c);xi(d,n.memoizedState)||(vn=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),r.lastRenderedState=d}return[d,o]}function m0(e,n,r){var o=ue,c=hn(),d=me;if(d){if(r===void 0)throw Error(a(407));r=r()}else r=n();var y=!xi((He||c).memoizedState,r);if(y&&(c.memoizedState=r,vn=!0),c=c.queue,pd(v0.bind(null,o,c,e),[e]),e=c.getSnapshot!==n||y||gn!==null&&(gn.memoizedState.tag&1)!==0,_o(e?9:8,{destroy:void 0},g0.bind(null,o,c,r,n),null),e){if(o.flags|=2048,Ye===null)throw Error(a(349));d||(Ga&127)!==0||_0(o,n,r)}return r}function _0(e,n,r){e.flags|=16384,e={getSnapshot:n,value:r},n=ue.updateQueue,n===null?(n=Ec(),ue.updateQueue=n,n.stores=[e]):(r=n.stores,r===null?n.stores=[e]:r.push(e))}function g0(e,n,r,o){n.value=r,n.getSnapshot=o,x0(n)&&y0(e)}function v0(e,n,r){return r(function(){x0(n)&&y0(e)})}function x0(e){var n=e.getSnapshot;e=e.value;try{var r=n();return!xi(e,r)}catch{return!0}}function y0(e){var n=ls(e,2);n!==null&&li(n,e,2)}function hd(e){var n=$n();if(typeof e=="function"){var r=e;if(e=r(),xs){Cn(!0);try{r()}finally{Cn(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Va,lastRenderedState:e},n}function S0(e,n,r,o){return e.baseState=r,cd(e,He,typeof o=="function"?o:Va)}function xE(e,n,r,o,c){if(Cc(e))throw Error(a(485));if(e=n.action,e!==null){var d={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){d.listeners.push(y)}};Tt.T!==null?r(!0):d.isTransition=!1,o(d),r=n.pending,r===null?(d.next=n.pending=d,M0(n,d)):(d.next=r.next,n.pending=r.next=d)}}function M0(e,n){var r=n.action,o=n.payload,c=e.state;if(n.isTransition){var d=Tt.T,y={};y.types=d!==null?d.types:null,Tt.T=y;try{var A=r(c,o),F=Tt.S;F!==null&&F(y,A),E0(e,n,A)}catch(Z){dd(e,n,Z)}finally{d!==null&&y.types!==null&&(d.types=y.types),Tt.T=d}}else try{d=r(c,o),E0(e,n,d)}catch(Z){dd(e,n,Z)}}function E0(e,n,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(o){T0(e,n,o)},function(o){return dd(e,n,o)}):T0(e,n,r)}function T0(e,n,r){n.status="fulfilled",n.value=r,b0(n),e.state=r,n=e.pending,n!==null&&(r=n.next,r===n?e.pending=null:(r=r.next,n.next=r,M0(e,r)))}function dd(e,n,r){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=r,b0(n),n=n.next;while(n!==o)}e.action=null}function b0(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function A0(e,n){return n}function R0(e,n){if(me){var r=Ye.formState;if(r!==null){t:{var o=ue;if(me){if(Ze){e:{for(var c=Ze,d=Gi;c.nodeType!==8;){if(!d){c=null;break e}if(c=ki(c.nextSibling),c===null){c=null;break e}}d=c.data,c=d==="F!"||d==="F"?c:null}if(c){Ze=ki(c.nextSibling),o=c.data==="F!";break t}}_r(o)}o=!1}o&&(n=r[0])}}return r=$n(),r.memoizedState=r.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:A0,lastRenderedState:n},r.queue=o,r=Y0.bind(null,ue,o),o.dispatch=r,o=hd(!1),d=xd.bind(null,ue,!1,o.queue),o=$n(),c={state:n,dispatch:null,action:e,pending:null},o.queue=c,r=xE.bind(null,ue,c,d,r),c.dispatch=r,o.memoizedState=e,[n,r,!1]}function C0(e){var n=hn();return w0(n,He,e)}function w0(e,n,r){if(n=cd(e,n,A0)[0],e=bc(Va)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=Vl(n)}catch(y){throw y===fo?mc:y}else o=n;n=hn();var c=n.queue,d=c.dispatch;return r!==n.memoizedState&&(ue.flags|=2048,_o(9,{destroy:void 0},yE.bind(null,c,r),null)),[o,d,e]}function yE(e,n){e.action=n}function D0(e){var n=hn(),r=He;if(r!==null)return w0(n,r,e);hn(),n=n.memoizedState,r=hn();var o=r.queue.dispatch;return r.memoizedState=e,[n,o,!1]}function _o(e,n,r,o){return e={tag:e,create:r,deps:o,inst:n,next:null},n=ue.updateQueue,n===null&&(n=Ec(),ue.updateQueue=n),r=n.lastEffect,r===null?n.lastEffect=e.next=e:(o=r.next,r.next=e,e.next=o,n.lastEffect=e),e}function U0(){return hn().memoizedState}function Ac(e,n,r,o){var c=$n();ue.flags|=e,c.memoizedState=_o(1|n,{destroy:void 0},r,o===void 0?null:o)}function Rc(e,n,r,o){var c=hn();o=o===void 0?null:o;var d=c.memoizedState.inst;He!==null&&o!==null&&ad(o,He.memoizedState.deps)?c.memoizedState=_o(n,d,r,o):(ue.flags|=e,c.memoizedState=_o(1|n,d,r,o))}function N0(e,n){Ac(8390656,8,e,n)}function pd(e,n){Rc(2048,8,e,n)}function SE(e){ue.flags|=4;var n=ue.updateQueue;if(n===null)n=Ec(),ue.updateQueue=n,n.events=[e];else{var r=n.events;r===null?n.events=[e]:r.push(e)}}function L0(e){var n=hn().memoizedState;return SE({ref:n,nextImpl:e}),function(){if((Le&2)!==0)throw Error(a(440));return n.impl.apply(void 0,arguments)}}function O0(e,n){return Rc(4,2,e,n)}function z0(e,n){return Rc(4,4,e,n)}function P0(e,n){if(typeof n=="function"){e=e();var r=n(e);return function(){typeof r=="function"?r():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function I0(e,n,r){r=r!=null?r.concat([e]):null,Rc(4,4,P0.bind(null,n,e),r)}function md(){}function B0(e,n){var r=hn();n=n===void 0?null:n;var o=r.memoizedState;return n!==null&&ad(n,o[1])?o[0]:(r.memoizedState=[e,n],e)}function F0(e,n){var r=hn();n=n===void 0?null:n;var o=r.memoizedState;if(n!==null&&ad(n,o[1]))return o[0];if(o=e(),xs){Cn(!0);try{e()}finally{Cn(!1)}}return r.memoizedState=[o,n],o}function _d(e,n,r){return r===void 0||(Ga&1073741824)!==0&&(Me&261930)===0?e.memoizedState=n:(e.memoizedState=r,e=Zv(),ue.lanes|=e,Cr|=e,r)}function H0(e,n,r,o){return xi(r,n)?r:Mr.current!==null?(e=_d(e,r,o),xi(e,n)||(vn=!0),e):(Ga&106)===0||(Ga&1073741824)!==0&&(Me&261930)===0?(vn=!0,e.memoizedState=r):(e=Zv(),ue.lanes|=e,Cr|=e,n)}function G0(e,n,r,o,c){var d=Mt.p;Mt.p=d!==0&&8>d?d:8;var y=Tt.T,A={};A.types=y!==null?y.types:null,Tt.T=A,xd(e,!1,n,r);try{var F=c(),Z=Tt.S;if(Z!==null&&Z(A,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var rt=_E(F,o);kl(e,n,rt,Ti(e))}else kl(e,n,o,Ti(e))}catch(pt){kl(e,n,{then:function(){},status:"rejected",reason:pt},Ti())}finally{Mt.p=d,y!==null&&A.types!==null&&(y.types=A.types),Tt.T=y}}function ME(){}function gd(e,n,r,o){if(e.tag!==5)throw Error(a(476));var c=V0(e).queue;G0(e,c,n,$t,r===null?ME:function(){return k0(e),r(o)})}function V0(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:$t,baseState:$t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Va,lastRenderedState:$t},next:null};var r={};return n.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Va,lastRenderedState:r},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function k0(e){var n=V0(e);n.next===null&&(n=e.alternate.memoizedState),kl(e,n.next.queue,{},Ti())}function vd(){return In(zo)}function X0(){return hn().memoizedState}function q0(){return hn().memoizedState}function EE(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var r=Ti();e=yr(r);var o=Sr(n,e,r);o!==null&&(li(o,n,r),Il(o,n,r)),n={cache:Yh()},e.payload=n;return}n=n.return}}function TE(e,n,r){var o=Ti();r={lane:o,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Cc(e)?W0(n,r):(r=Ih(e,n,r,o),r!==null&&(li(r,e,o),j0(r,n,o)))}function Y0(e,n,r){var o=Ti();kl(e,n,r,o)}function kl(e,n,r,o){var c={lane:o,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(Cc(e))W0(n,c);else{var d=e.alternate;if(e.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var y=n.lastRenderedState,A=d(y,r);if(c.hasEagerState=!0,c.eagerState=A,xi(A,y))return rc(e,n,c,0),Ye===null&&ac(),!1}catch{}finally{}if(r=Ih(e,n,c,o),r!==null)return li(r,e,o),j0(r,n,o),!0}return!1}function xd(e,n,r,o){if(o={lane:2,revertLane:up(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Cc(e)){if(n)throw Error(a(479))}else n=Ih(e,r,o,2),n!==null&&li(n,e,2)}function Cc(e){var n=e.alternate;return e===ue||n!==null&&n===ue}function W0(e,n){po=Sc=!0;var r=e.pending;r===null?n.next=n:(n.next=r.next,r.next=n),e.pending=n}function j0(e,n,r){if((r&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,r|=o,n.lanes=r,U(e,r)}}var wc={readContext:In,use:Tc,useCallback:un,useContext:un,useEffect:un,useImperativeHandle:un,useLayoutEffect:un,useInsertionEffect:un,useMemo:un,useReducer:un,useRef:un,useState:un,useDebugValue:un,useDeferredValue:un,useTransition:un,useSyncExternalStore:un,useId:un,useHostTransitionStatus:un,useFormState:un,useActionState:un,useOptimistic:un,useMemoCache:un,useCacheRefresh:un,useEffectEvent:un},Z0={readContext:In,use:Tc,useCallback:function(e,n){return $n().memoizedState=[e,n===void 0?null:n],e},useContext:In,useEffect:N0,useImperativeHandle:function(e,n,r){r=r!=null?r.concat([e]):null,Ac(4194308,4,P0.bind(null,n,e),r)},useLayoutEffect:function(e,n){return Ac(4194308,4,e,n)},useInsertionEffect:function(e,n){Ac(4,2,e,n)},useMemo:function(e,n){var r=$n();n=n===void 0?null:n;var o=e();if(xs){Cn(!0);try{e()}finally{Cn(!1)}}return r.memoizedState=[o,n],o},useReducer:function(e,n,r){var o=$n();if(r!==void 0){var c=r(n);if(xs){Cn(!0);try{r(n)}finally{Cn(!1)}}}else c=n;return o.memoizedState=o.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},o.queue=e,e=e.dispatch=TE.bind(null,ue,e),[o.memoizedState,e]},useRef:function(e){var n=$n();return e={current:e},n.memoizedState=e},useState:function(e){e=hd(e);var n=e.queue,r=Y0.bind(null,ue,n);return n.dispatch=r,[e.memoizedState,r]},useDebugValue:md,useDeferredValue:function(e,n){var r=$n();return _d(r,e,n)},useTransition:function(){var e=hd(!1);return e=G0.bind(null,ue,e.queue,!0,!1),$n().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,r){var o=ue,c=$n();if(me){if(r===void 0)throw Error(a(407));r=r()}else{if(r=n(),Ye===null)throw Error(a(349));(Me&127)!==0||_0(o,n,r)}c.memoizedState=r;var d={value:r,getSnapshot:n};return c.queue=d,N0(v0.bind(null,o,d,e),[e]),o.flags|=2048,_o(9,{destroy:void 0},g0.bind(null,o,d,r,n),null),r},useId:function(){var e=$n(),n=Ye.identifierPrefix;if(me){var r=da,o=ha;r=(o&~(1<<32-Xn(o)-1)).toString(32)+r,n="_"+n+"R_"+r,r=Mc++,0<r&&(n+="H"+r.toString(32)),n+="_"}else r=gE++,n="_"+n+"r_"+r.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:vd,useFormState:R0,useActionState:R0,useOptimistic:function(e){var n=$n();n.memoizedState=n.baseState=e;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=r,n=xd.bind(null,ue,!0,r),r.dispatch=n,[e,n]},useMemoCache:ud,useCacheRefresh:function(){return $n().memoizedState=EE.bind(null,ue)},useEffectEvent:function(e){var n=$n(),r={impl:e};return n.memoizedState=r,function(){if((Le&2)!==0)throw Error(a(440));return r.impl.apply(void 0,arguments)}}},K0={readContext:In,use:Tc,useCallback:B0,useContext:In,useEffect:pd,useImperativeHandle:I0,useInsertionEffect:O0,useLayoutEffect:z0,useMemo:F0,useReducer:bc,useRef:U0,useState:function(){return bc(Va)},useDebugValue:md,useDeferredValue:function(e,n){var r=hn();return H0(r,He.memoizedState,e,n)},useTransition:function(){var e=bc(Va)[0],n=hn().memoizedState;return[typeof e=="boolean"?e:Vl(e),n]},useSyncExternalStore:m0,useId:X0,useHostTransitionStatus:vd,useFormState:C0,useActionState:C0,useOptimistic:function(e,n){var r=hn();return S0(r,He,e,n)},useMemoCache:ud,useCacheRefresh:q0,useEffectEvent:L0},bE={readContext:In,use:Tc,useCallback:B0,useContext:In,useEffect:pd,useImperativeHandle:I0,useInsertionEffect:O0,useLayoutEffect:z0,useMemo:F0,useReducer:fd,useRef:U0,useState:function(){return fd(Va)},useDebugValue:md,useDeferredValue:function(e,n){var r=hn();return He===null?_d(r,e,n):H0(r,He.memoizedState,e,n)},useTransition:function(){var e=fd(Va)[0],n=hn().memoizedState;return[typeof e=="boolean"?e:Vl(e),n]},useSyncExternalStore:m0,useId:X0,useHostTransitionStatus:vd,useFormState:D0,useActionState:D0,useOptimistic:function(e,n){var r=hn();return He!==null?S0(r,He,e,n):(r.baseState=e,[e,r.queue.dispatch])},useMemoCache:ud,useCacheRefresh:q0,useEffectEvent:L0};function yd(e,n,r,o){n=e.memoizedState,r=r(o,n),r=r==null?n:L({},n,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var Sd={enqueueSetState:function(e,n,r){e=e._reactInternals;var o=Ti(),c=yr(o);c.payload=n,r!=null&&(c.callback=r),n=Sr(e,c,o),n!==null&&(li(n,e,o),Il(n,e,o))},enqueueReplaceState:function(e,n,r){e=e._reactInternals;var o=Ti(),c=yr(o);c.tag=1,c.payload=n,r!=null&&(c.callback=r),n=Sr(e,c,o),n!==null&&(li(n,e,o),Il(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var r=Ti(),o=yr(r);o.tag=2,n!=null&&(o.callback=n),n=Sr(e,o,r),n!==null&&(li(n,e,r),Il(n,e,r))}};function Q0(e,n,r,o,c,d,y){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,d,y):n.prototype&&n.prototype.isPureReactComponent?!wl(r,o)||!wl(c,d):!0}function J0(e,n,r,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(r,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(r,o),n.state!==e&&Sd.enqueueReplaceState(n,n.state,null)}function ys(e,n){var r=n;if("ref"in n){r={};for(var o in n)o!=="ref"&&(r[o]=n[o])}if(e=e.defaultProps){r===n&&(r=L({},r));for(var c in e)r[c]===void 0&&(r[c]=e[c])}return r}function $0(e){ic(e)}function tv(e){console.error(e)}function ev(e){ic(e)}function Dc(e,n){try{var r=e.onUncaughtError;r(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function nv(e,n,r){try{var o=e.onCaughtError;o(r.value,{componentStack:r.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Md(e,n,r){return r=yr(r),r.tag=3,r.payload={element:null},r.callback=function(){Dc(e,n)},r}function iv(e){return e=yr(e),e.tag=3,e}function av(e,n,r,o){var c=r.type.getDerivedStateFromError;if(typeof c=="function"){var d=o.value;e.payload=function(){return c(d)},e.callback=function(){nv(n,r,o)}}var y=r.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(e.callback=function(){nv(n,r,o),typeof c!="function"&&(wr===null?wr=new Set([this]):wr.add(this));var A=o.stack;this.componentDidCatch(o.value,{componentStack:A!==null?A:""})})}function AE(e,n,r,o,c){if(r.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=r.alternate,n!==null&&hs(n,r,c,!0),r=Bn.current,r!==null){switch(r.tag){case 31:case 13:case 19:return Yn===null?Qc():r.alternate===null&&cn===0&&(cn=3),r.flags&=-257,r.flags|=65536,r.lanes=c,o===_c?r.flags|=16384:(n=r.updateQueue,n===null?r.updateQueue=new Set([o]):n.add(o),sp(e,o,c)),!1;case 22:return r.flags|=65536,o===_c?r.flags|=16384:(n=r.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},r.updateQueue=n):(r=n.retryQueue,r===null?n.retryQueue=new Set([o]):r.add(o)),sp(e,o,c)),!1}throw Error(a(435,r.tag))}return sp(e,o,c),Qc(),!1}if(me)return n=Bn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,o!==Vh&&(e=Error(a(422),{cause:o}),Nl(Bi(e,r)))):(o!==Vh&&(n=Error(a(423),{cause:o}),Nl(Bi(n,r))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,o=Bi(o,r),c=Md(e.stateNode,o,c),Jh(e,c),cn!==4&&(cn=2)),!1;var d=Error(a(520),{cause:o});if(d=Bi(d,r),Ql===null?Ql=[d]:Ql.push(d),cn!==4&&(cn=2),n===null)return!0;o=Bi(o,r),r=n;do{switch(r.tag){case 3:return r.flags|=65536,e=c&-c,r.lanes|=e,e=Md(r.stateNode,o,e),Jh(r,e),!1;case 1:if(n=r.type,d=r.stateNode,(r.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(wr===null||!wr.has(d))))return r.flags|=65536,c&=-c,r.lanes|=c,c=iv(c),av(c,e,r,o),Jh(r,c),!1;break;case 22:if(r.memoizedState!==null)return r.flags|=65536,!1}r=r.return}while(r!==null);return!1}var Ed=Error(a(461)),vn=!1;function Tn(e,n,r,o){n.child=e===null?l0(n,null,r,o):vs(n,e.child,r,o)}function rv(e,n,r,o,c){r=r.render;var d=n.ref;if("ref"in o){var y={};for(var A in o)A!=="ref"&&(y[A]=o[A])}else y=o;return ds(n),o=rd(e,n,r,y,d,c),A=sd(),e!==null&&!vn?(od(e,n,c),ka(e,n,c)):(me&&A&&uc(n),n.flags|=1,Tn(e,n,o,c),n.child)}function sv(e,n,r,o,c){if(e===null){var d=r.type;return typeof d=="function"&&!Bh(d)&&d.defaultProps===void 0&&r.compare===null?(n.tag=15,n.type=d,ov(e,n,d,o,c)):(e=oc(r.type,null,o,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(d=e.child,!Ud(e,c)){var y=d.memoizedProps;if(r=r.compare,r=r!==null?r:wl,r(y,o)&&e.ref===n.ref)return ka(e,n,c)}return n.flags|=1,e=Ia(d,o),e.ref=n.ref,e.return=n,n.child=e}function ov(e,n,r,o,c){if(e!==null){var d=e.memoizedProps;if(wl(d,o)&&e.ref===n.ref)if(vn=!1,n.pendingProps=o=d,Ud(e,c))(e.flags&131072)!==0&&(vn=!0);else return n.lanes=e.lanes,ka(e,n,c)}return Td(e,n,r,o,c)}function lv(e,n,r,o){var c=o.children,d=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(d=d!==null?d.baseLanes|r:r,e!==null){for(o=n.child=e.child,c=0;o!==null;)c=c|o.lanes|o.childLanes,o=o.sibling;o=c&~d}else o=0,n.child=null;return uv(e,n,d,r,o)}if((r&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&pc(n,d!==null?d.cachePool:null),d!==null?f0(n,d):td(),h0(n);else return o=n.lanes=536870912,uv(e,n,d!==null?d.baseLanes|r:r,r,o)}else d!==null?(pc(n,d.cachePool),f0(n,d),Tr(),n.memoizedState=null):(e!==null&&pc(n,null),td(),Tr());return Tn(e,n,c,r),n.child}function Xl(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function uv(e,n,r,o,c){var d=jh();return d=d===null?null:{parent:_n._currentValue,pool:d},n.memoizedState={baseLanes:r,cachePool:d},e!==null&&pc(n,null),td(),h0(n),e!==null&&hs(e,n,o,!0),n.childLanes=c,null}function Uc(e,n){return n=Nc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function cv(e,n,r){return vs(n,e.child,null,r),e=Uc(n,n.pendingProps),e.flags|=2,yi(n),n.memoizedState=null,e}function RE(e,n,r){var o=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(me){if(o.mode==="hidden")return e=Uc(n,o),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Xl(null,e);if(nd(n),(e=Ze)?(e=Px(e,Gi),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:pr!==null?{id:ha,overflow:da}:null,retryLane:536870912,hydrationErrors:null},r=Wg(e),r.return=n,n.child=r,Dn=n,Ze=null)):e=null,e===null)throw _r(n);return n.lanes=536870912,null}return Uc(n,o)}var d=e.memoizedState;if(d!==null){var y=d.dehydrated;if(nd(n),c)if(n.flags&256)n.flags&=-257,n=cv(e,n,r);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(a(558));else if(vn||hs(e,n,r,!1),c=(r&e.childLanes)!==0,vn||c){if(Mr.current===null){if(o=Ye,o!==null&&(y=K(o,r),y!==0&&y!==d.retryLane))throw d.retryLane=y,ls(e,y),li(o,e,y),Ed;Qc()}n=cv(e,n,r)}else e=d.treeContext,Ze=ki(y.nextSibling),Dn=n,me=!0,mr=null,Gi=!1,e!==null&&Kg(n,e),n=Uc(n,o),n.flags|=134221824;return n}return e=Ia(e.child,{mode:o.mode,children:o.children}),e.ref=n.ref,n.child=e,e.return=n,e}function go(e,n){var r=n.ref;if(r===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(a(284));(e===null||e.ref!==r)&&(n.flags|=4194816)}}function Td(e,n,r,o,c){return ds(n),r=rd(e,n,r,o,void 0,c),o=sd(),e!==null&&!vn?(od(e,n,c),ka(e,n,c)):(me&&o&&uc(n),n.flags|=1,Tn(e,n,r,c),n.child)}function fv(e,n,r,o,c,d){return ds(n),n.updateQueue=null,r=p0(n,o,r,c),d0(e),o=sd(),e!==null&&!vn?(od(e,n,d),ka(e,n,d)):(me&&o&&uc(n),n.flags|=1,Tn(e,n,r,d),n.child)}function hv(e,n,r,o,c){if(ds(n),n.stateNode===null){var d=so,y=r.contextType;typeof y=="object"&&y!==null&&(d=In(y)),d=new r(o,d),n.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=Sd,n.stateNode=d,d._reactInternals=n,d=n.stateNode,d.props=o,d.state=n.memoizedState,d.refs={},Kh(n),y=r.contextType,d.context=typeof y=="object"&&y!==null?In(y):so,d.state=n.memoizedState,y=r.getDerivedStateFromProps,typeof y=="function"&&(yd(n,r,y,o),d.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(y=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),y!==d.state&&Sd.enqueueReplaceState(d,d.state,null),Fl(n,o,d,c),Bl(),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){d=n.stateNode;var A=n.memoizedProps,F=ys(r,A);d.props=F;var Z=d.context,rt=r.contextType;y=so,typeof rt=="object"&&rt!==null&&(y=In(rt));var pt=r.getDerivedStateFromProps;rt=typeof pt=="function"||typeof d.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,rt||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(A||Z!==y)&&J0(n,d,o,y),xr=!1;var W=n.memoizedState;d.state=W,Fl(n,o,d,c),Bl(),Z=n.memoizedState,A||W!==Z||xr?(typeof pt=="function"&&(yd(n,r,pt,o),Z=n.memoizedState),(F=xr||Q0(n,r,F,o,W,Z,y))?(rt||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=Z),d.props=o,d.state=Z,d.context=y,o=F):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{d=n.stateNode,Qh(e,n),y=n.memoizedProps,rt=ys(r,y),d.props=rt,pt=n.pendingProps,W=d.context,Z=r.contextType,F=so,typeof Z=="object"&&Z!==null&&(F=In(Z)),A=r.getDerivedStateFromProps,(Z=typeof A=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(y!==pt||W!==F)&&J0(n,d,o,F),xr=!1,W=n.memoizedState,d.state=W,Fl(n,o,d,c),Bl();var nt=n.memoizedState;y!==pt||W!==nt||xr||e!==null&&e.dependencies!==null&&hc(e.dependencies)?(typeof A=="function"&&(yd(n,r,A,o),nt=n.memoizedState),(rt=xr||Q0(n,r,rt,o,W,nt,F)||e!==null&&e.dependencies!==null&&hc(e.dependencies))?(Z||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(o,nt,F),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(o,nt,F)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||y===e.memoizedProps&&W===e.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&W===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=nt),d.props=o,d.state=nt,d.context=F,o=rt):(typeof d.componentDidUpdate!="function"||y===e.memoizedProps&&W===e.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&W===e.memoizedState||(n.flags|=1024),o=!1)}return d=o,go(e,n),o=(n.flags&128)!==0,d||o?(d=n.stateNode,r=o&&typeof r.getDerivedStateFromError!="function"?null:d.render(),n.flags|=1,e!==null&&o?(n.child=vs(n,e.child,null,c),n.child=vs(n,null,r,c)):Tn(e,n,r,c),n.memoizedState=d.state,e=n.child):e=ka(e,n,c),e}function dv(e,n,r,o){return cs(),n.flags|=256,Tn(e,n,r,o),n.child}var bd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ad(e){return{baseLanes:e,cachePool:n0()}}function Rd(e,n,r){return e=e!==null?e.childLanes&~r:0,n&&(e|=Ei),e}function pv(e,n,r){var o=n.pendingProps,c=!1,d=(n.flags&128)!==0,y;if((y=d)||(y=e!==null&&e.memoizedState===null?!1:(Fn.current&2)!==0),y&&(c=!0,n.flags&=-129),y=(n.flags&32)!==0,n.flags&=-33,e===null){if(me){if(c?Er(n):Tr(),(e=Ze)?(e=Px(e,Gi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:pr!==null?{id:ha,overflow:da}:null,retryLane:536870912,hydrationErrors:null},r=Wg(e),r.return=n,n.child=r,Dn=n,Ze=null)):e=null,e===null)throw _r(n);return Ap(e)?n.lanes=32:n.lanes=536870912,null}return d=o.children,o=o.fallback,c?(Tr(),c=n.mode,d=Nc({mode:"hidden",children:d},c),o=us(o,c,r,null),d.return=n,o.return=n,d.sibling=o,n.child=d,o=n.child,o.memoizedState=Ad(r),o.childLanes=Rd(e,y,r),n.memoizedState=bd,Xl(null,o)):(Er(n),Cd(n,d))}var A=e.memoizedState;if(A!==null){var F=A.dehydrated;if(F!==null)return CE(e,n,d,y,o,F,A,r)}return c?(Tr(),c=o.fallback,d=n.mode,A=e.child,F=A.sibling,o=Ia(A,{mode:"hidden",children:o.children}),o.subtreeFlags=A.subtreeFlags&1206910976,F!==null?c=Ia(F,c):(c=us(c,d,r,null),c.flags|=2),c.return=n,o.return=n,o.sibling=c,n.child=o,Xl(null,o),o=n.child,c=e.child.memoizedState,c===null?c=Ad(r):(d=c.cachePool,d!==null?(A=_n._currentValue,d=d.parent!==A?{parent:A,pool:A}:d):d=n0(),c={baseLanes:c.baseLanes|r,cachePool:d}),o.memoizedState=c,o.childLanes=Rd(e,y,r),n.memoizedState=bd,Xl(e.child,o)):(Er(n),r=e.child,e=r.sibling,r=Ia(r,{mode:"visible",children:o.children}),r.return=n,r.sibling=null,e!==null&&(y=n.deletions,y===null?(n.deletions=[e],n.flags|=16):y.push(e)),n.child=r,n.memoizedState=null,r)}function Cd(e,n){return n=Nc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Nc(e,n){return e=ai(22,e,null,n),e.lanes=0,e}function Lc(e,n,r){return vs(n,e.child,null,r),e=Cd(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function CE(e,n,r,o,c,d,y,A){if(r)return n.flags&256?(Er(n),n.flags&=-257,Lc(e,n,A)):n.memoizedState!==null?(Tr(),n.child=e.child,n.flags|=128,null):(Tr(),d=c.fallback,y=n.mode,c=Nc({mode:"visible",children:c.children},y),d=us(d,y,A,null),d.flags|=2,c.return=n,d.return=n,c.sibling=d,n.child=c,vs(n,e.child,null,A),c=n.child,c.memoizedState=Ad(A),c.childLanes=Rd(e,o,A),n.memoizedState=bd,Xl(null,c));if(Er(n),Ap(d)){if(o=d.nextSibling&&d.nextSibling.dataset,o)var F=o.dgst;return o=F,o!==""&&(c=Error(a(419)),c.stack="",c.digest=o,Nl({value:c,source:null,stack:null})),Lc(e,n,A)}if(vn||hs(e,n,A,!1),o=(A&e.childLanes)!==0,vn||o){if(Mr.current!==null)return Lc(e,n,A);if(o=Ye,o!==null&&(c=K(o,A),c!==0&&c!==y.retryLane))throw y.retryLane=c,ls(e,c),li(o,e,c),Ed;return bp(d)||Qc(),Lc(e,n,A)}return bp(d)?(n.flags|=192,n.child=e.child,null):(e=y.treeContext,Ze=ki(d.nextSibling),Dn=n,me=!0,mr=null,Gi=!1,e!==null&&Kg(n,e),n=Cd(n,c.children),n.flags|=134221824,n)}function mv(e,n,r){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),fc(e.return,n,r)}function _v(e){for(var n=null;e!==null;){var r=e.alternate;r!==null&&yc(r)===null&&(n=e),e=e.sibling}return n}function Oc(e,n,r,o,c,d){var y=e.memoizedState;y===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:r,tailMode:c,treeForkCount:d}:(y.isBackwards=n,y.rendering=null,y.renderingStartTime=0,y.last=o,y.tail=r,y.tailMode=c,y.treeForkCount=d)}function wd(e){var n=e.child;for(e.child=null;n!==null;){var r=n.sibling;n.sibling=e.child,e.child=n,n=r}}function Dd(e,n,r){var o=n.pendingProps,c=o.revealOrder,d=o.tail;o=o.children;var y=Fn.current;if(n.flags&128)return Hl(n,y),null;var A=(y&2)!==0;if(A?(y=y&1|2,n.flags|=128):y&=1,Hl(n,y),c==="backwards"&&e!==null?(wd(e),Tn(e,n,o,r),wd(e)):Tn(e,n,o,r),o=me?Ul:0,!A&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&mv(e,r,n);else if(e.tag===19)mv(e,r,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(c){case"backwards":r=_v(n.child),r===null?(c=n.child,n.child=null):(c=r.sibling,r.sibling=null,wd(n)),Oc(n,!0,c,null,d,o);break;case"unstable_legacy-backwards":for(r=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&yc(e)===null){n.child=c;break}e=c.sibling,c.sibling=r,r=c,c=e}Oc(n,!0,r,null,d,o);break;case"together":Oc(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:r=_v(n.child),r===null?(c=n.child,n.child=null):(c=r.sibling,r.sibling=null),Oc(n,!1,c,r,d,o)}return n.child}function gv(e,n,r){var o=n.pendingProps;return gr(n,n.type,o.value),Tn(e,n,o.children,r),n.child}function ka(e,n,r){if(e!==null&&(n.dependencies=e.dependencies),Cr|=n.lanes,(r&n.childLanes)===0)if(e!==null){if(hs(e,n,r,!1),(r&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(a(153));if(n.child!==null){for(e=n.child,r=Ia(e,e.pendingProps),n.child=r,r.return=n;e.sibling!==null;)e=e.sibling,r=r.sibling=Ia(e,e.pendingProps),r.return=n;r.sibling=null}return n.child}function Ud(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&hc(e)))}function wE(e,n,r){switch(n.tag){case 3:et(n,n.stateNode.containerInfo),gr(n,_n,e.memoizedState.cache),cs();break;case 27:case 5:Et(n);break;case 4:et(n,n.stateNode.containerInfo);break;case 10:gr(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,nd(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return Er(n),n.flags|=128,null;o=hs(e,n,r,!1);var c=n.child.childLanes;return o||(r&c)!==0?pv(e,n,r):(Er(n),e=ka(e,n,r),e!==null?e.sibling:null)}Er(n);break;case 19:if(n.flags&128)return Dd(e,n,r);if(c=(e.flags&128)!==0,o=(r&n.childLanes)!==0,o||(hs(e,n,r,!1),o=(r&n.childLanes)!==0),c){if(o)return Dd(e,n,r);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Hl(n,Fn.current),o)break;return null;case 22:return n.lanes=0,lv(e,n,r,n.pendingProps);case 24:gr(n,_n,e.memoizedState.cache)}return ka(e,n,r)}function vv(e,n,r){if(e!==null)if(e.memoizedProps!==n.pendingProps)vn=!0;else{if(!Ud(e,r)&&(n.flags&128)===0)return vn=!1,wE(e,n,r);vn=(e.flags&131072)!==0}else vn=!1,me&&(n.flags&1048576)!==0&&Zg(n,Ul,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(e=_s(n.elementType),n.type=e,typeof e=="function")Bh(e)?(o=ys(e,o),n.tag=1,n=hv(null,n,e,o,r)):(n.tag=0,n=Td(null,n,e,o,r));else{if(e!=null){var c=e.$$typeof;if(c===X){n.tag=11,n=rv(null,n,e,o,r);break t}else if(c===mt){n.tag=14,n=sv(null,n,e,o,r);break t}else if(c===ut){n.tag=10,n.type=e,n=gv(null,n,r);break t}}throw n=bt(e)||e,Error(a(306,n,""))}}return n;case 0:return Td(e,n,n.type,n.pendingProps,r);case 1:return o=n.type,c=ys(o,n.pendingProps),hv(e,n,o,c,r);case 3:t:{if(et(n,n.stateNode.containerInfo),e===null)throw Error(a(387));o=n.pendingProps;var d=n.memoizedState;c=d.element,Qh(e,n),Fl(n,o,null,r);var y=n.memoizedState;if(o=y.cache,gr(n,_n,o),o!==d.cache&&qh(n,[_n],r,!0),Bl(),o=y.element,d.isDehydrated)if(d={element:o,isDehydrated:!1,cache:y.cache},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){n=dv(e,n,o,r);break t}else if(o!==c){c=Bi(Error(a(424)),n),Nl(c),n=dv(e,n,o,r);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ze=ki(e.firstChild),Dn=n,me=!0,mr=null,Gi=!0,r=l0(n,null,o,r),n.child=r;r;)r.flags=r.flags&-3|134221824,r=r.sibling}else{if(cs(),o===c){n=ka(e,n,r);break t}Tn(e,n,o,r)}n=n.child}return n;case 26:return go(e,n),e===null?(r=kx(n.type,null,n.pendingProps,null))?n.memoizedState=r:me||(n.stateNode=Mx(n.type,n.pendingProps,z.current,n)):n.memoizedState=kx(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Et(n),e===null&&me&&(o=n.stateNode=Fx(n.type,n.pendingProps,z.current),Dn=n,Gi=!0,c=Ze,Nr(n.type)?(Rp=c,Ze=ki(o.firstChild)):Ze=c),Tn(e,n,n.pendingProps.children,r),go(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&me&&((c=o=Ze)&&(o=ET(o,n.type,n.pendingProps,Gi),o!==null?(n.stateNode=o,Dn=n,Ze=ki(o.firstChild),Gi=!1,c=!0):c=!1),c||_r(n)),Et(n),c=n.type,d=n.pendingProps,y=e!==null?e.memoizedProps:null,o=d.children,vp(c,d)?o=null:y!==null&&vp(c,y)&&(n.flags|=32),n.memoizedState!==null&&(c=rd(e,n,vE,null,null,r),zo._currentValue=c),go(e,n),Tn(e,n,o,r),n.child;case 6:return e===null&&me&&((e=r=Ze)&&(r=TT(r,n.pendingProps,Gi),r!==null?(n.stateNode=r,Dn=n,Ze=null,e=!0):e=!1),e||_r(n)),null;case 13:return pv(e,n,r);case 4:return et(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=vs(n,null,o,r):Tn(e,n,o,r),n.child;case 11:return rv(e,n,n.type,n.pendingProps,r);case 7:return o=n.pendingProps,go(e,n),Tn(e,n,o,r),n.child;case 8:return Tn(e,n,n.pendingProps.children,r),n.child;case 12:return Tn(e,n,n.pendingProps.children,r),n.child;case 10:return gv(e,n,r);case 9:return c=n.type._context,o=n.pendingProps.children,ds(n),c=In(c),o=o(c),n.flags|=1,Tn(e,n,o,r),n.child;case 14:return sv(e,n,n.type,n.pendingProps,r);case 15:return ov(e,n,n.type,n.pendingProps,r);case 19:return Dd(e,n,r);case 31:return RE(e,n,r);case 22:return lv(e,n,r,n.pendingProps);case 24:return ds(n),o=In(_n),e===null?(c=jh(),c===null&&(c=Ye,d=Yh(),c.pooledCache=d,d.refCount++,d!==null&&(c.pooledCacheLanes|=r),c=d),n.memoizedState={parent:o,cache:c},Kh(n),gr(n,_n,c)):((e.lanes&r)!==0&&(Qh(e,n),Fl(n,null,null,r),Bl()),c=e.memoizedState,d=n.memoizedState,c.parent!==o?(c={parent:o,cache:o},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),gr(n,_n,o)):(o=d.cache,gr(n,_n,o),o!==c.cache&&qh(n,[_n],r,!0))),Tn(e,n,n.pendingProps.children,r),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=e===null?18882560:18874368:me&&uc(n),e!==null&&e.memoizedProps.name!==o.name?n.flags|=4194816:go(e,n),Tn(e,n,o.children,r),n.child;case 29:throw n.pendingProps}throw Error(a(156,n.tag))}function Xa(e){e.flags|=4}function Nd(e,n,r,o,c){var d;if((d=(e.mode&32)!==0)&&(d=r===null?Wx(n,o):Wx(n,o)&&(o.src!==r.src||o.srcSet!==r.srcSet)),d){if(e.flags|=16777216,(c&335544128)===c)if(e.stateNode.complete)e.flags|=8192;else if($v())e.flags|=8192;else throw gs=_c,Zh}else e.flags&=-16777217}function xv(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!jx(n))if($v())e.flags|=8192;else throw gs=_c,Zh}function zc(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Yu():536870912,e.lanes|=n,Mo|=n)}function ql(e,n){if(!me)switch(e.tailMode){case"visible":break;case"collapsed":for(var r=e.tail,o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null;break;default:for(n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e.tail=null:r.sibling=null}}function Ke(e){var n=e.alternate!==null&&e.alternate.child===e.child,r=0,o=0;if(n)for(var c=e.child;c!==null;)r|=c.lanes|c.childLanes,o|=c.subtreeFlags&1206910976,o|=c.flags&1206910976,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)r|=c.lanes|c.childLanes,o|=c.subtreeFlags,o|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=o,e.childLanes=r,n}function DE(e,n,r){var o=n.pendingProps;switch(Gh(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(n),null;case 1:return Ke(n),null;case 3:return r=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Ha(_n),vt(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(uo(n)?Xa(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,kh())),Ke(n),null;case 26:var c=n.type,d=n.memoizedState;return e===null?(Xa(n),d!==null?(Ke(n),xv(n,d)):(Ke(n),Nd(n,c,null,o,r))):d?d!==e.memoizedState?(Xa(n),Ke(n),xv(n,d)):(Ke(n),n.flags&=-16777217):(e=e.memoizedProps,e!==o&&Xa(n),Ke(n),Nd(n,c,e,o,r)),null;case 27:if(gt(n),r=z.current,c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Xa(n);else{if(!o){if(n.stateNode===null)throw Error(a(166));return Ke(n),n.subtreeFlags&=-33554433,null}e=oe.current,uo(n)?Qg(n):(e=Fx(c,o,r),n.stateNode=e,Xa(n))}return Ke(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Xa(n);else{if(!o){if(n.stateNode===null)throw Error(a(166));return Ke(n),n.subtreeFlags&=-33554433,null}if(d=oe.current,uo(n))Qg(n);else{var y=nu(z.current);switch(d){case 1:d=y.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:d=y.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":d=y.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":d=y.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":d=y.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof o.is=="string"?y.createElement("select",{is:o.is}):y.createElement("select"),o.multiple?d.multiple=!0:o.size&&(d.size=o.size);break;default:d=typeof o.is=="string"?y.createElement(c,{is:o.is}):y.createElement(c)}}d[Dt]=n,d[Lt]=o;t:for(y=n.child;y!==null;){if(y.tag===5||y.tag===6)d.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===n)break t;for(;y.sibling===null;){if(y.return===null||y.return===n)break t;y=y.return}y.sibling.return=y.return,y=y.sibling}n.stateNode=d;t:switch(Gn(d,c,o),c){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&Xa(n)}}return Ke(n),n.subtreeFlags&=-33554433,Nd(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,r),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&Xa(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(a(166));if(e=z.current,uo(n)){if(e=n.stateNode,r=n.memoizedProps,o=null,c=Dn,c!==null)switch(c.tag){case 27:case 5:o=c.memoizedProps}e[Dt]=n,e=!!(e.nodeValue===r||o!==null&&o.suppressHydrationWarning===!0||vx(e.nodeValue,r)),e||_r(n,!0)}else e=nu(e).createTextNode(o),e[Dt]=n,n.stateNode=e}return Ke(n),null;case 31:if(r=n.memoizedState,e===null||e.memoizedState!==null){if(o=uo(n),r!==null){if(e===null){if(!o)throw Error(a(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(557));e[Dt]=n}else cs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ke(n),e=!1}else r=kh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),e=!0;if(!e)return n.flags&256?(yi(n),n):(yi(n),null);if((n.flags&128)!==0)throw Error(a(558))}return Ke(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=uo(n),o!==null&&o.dehydrated!==null){if(e===null){if(!c)throw Error(a(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(a(317));c[Dt]=n}else cs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ke(n),c=!1}else c=kh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(yi(n),n):(yi(n),null)}return yi(n),(n.flags&128)!==0?(n.lanes=r,n):(r=o!==null,e=e!==null&&e.memoizedState!==null,r&&(o=n.child,c=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(c=o.alternate.memoizedState.cachePool.pool),d=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(d=o.memoizedState.cachePool.pool),d!==c&&(o.flags|=2048)),r!==e&&r&&(n.child.flags|=8192),zc(n,n.updateQueue),Ke(n),null);case 4:return vt(),e===null&&dp(n.stateNode.containerInfo),n.flags|=67108864,Ke(n),null;case 10:return Ha(n.type),Ke(n),null;case 19:if(id(n),o=n.memoizedState,o===null)return Ke(n),null;if(c=(n.flags&128)!==0,d=o.rendering,d===null)if(c)ql(o,!1);else{if(cn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(d=yc(e),d!==null){for(n.flags|=128,ql(o,!1),e=d.updateQueue,n.updateQueue=e,zc(n,e),n.subtreeFlags=0,e=r,r=n.child;r!==null;)Yg(r,e),r=r.sibling;return Hl(n,Fn.current&1|2),me&&Ba(n,o.treeForkCount),n.child}e=e.sibling}o.tail!==null&&q()>Wc&&(n.flags|=128,c=!0,ql(o,!1),n.lanes=4194304)}else{if(!c)if(e=yc(d),e!==null){if(n.flags|=128,c=!0,e=e.updateQueue,n.updateQueue=e,zc(n,e),ql(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!d.alternate&&!me)return Ke(n),null}else 2*q()-o.renderingStartTime>Wc&&r!==536870912&&(n.flags|=128,c=!0,ql(o,!1),n.lanes=4194304);o.isBackwards?(d.sibling=n.child,n.child=d):(e=o.last,e!==null?e.sibling=d:n.child=d,o.last=d)}if(o.tail!==null){e=o.tail;t:{for(r=e;r!==null;){if(r.alternate!==null){r=!1;break t}r=r.sibling}r=!0}return o.rendering=e,o.tail=e.sibling,o.renderingStartTime=q(),e.sibling=null,d=Fn.current,d=c?d&1|2:d&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!r||me?Hl(n,d):(r=d,wt(Bn,n),wt(Fn,r),Yn===null&&(Yn=n)),me&&Ba(n,o.treeForkCount),e}return Ke(n),null;case 22:case 23:return yi(n),ed(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(r&536870912)!==0&&(n.flags&128)===0&&(Ke(n),n.subtreeFlags&6&&(n.flags|=8192)):Ke(n),r=n.updateQueue,r!==null&&zc(n,r.retryQueue),r=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==r&&(n.flags|=2048),e!==null&&Kt(ms),null;case 24:return r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ha(_n),Ke(n),null;case 25:return null;case 30:return n.flags|=33554432,Ke(n),null}throw Error(a(156,n.tag))}function UE(e,n){switch(Gh(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ha(_n),vt(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(yi(n),n.alternate===null)throw Error(a(340));cs()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(yi(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(a(340));cs()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return id(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return vt(),null;case 10:return Ha(n.type),null;case 22:case 23:return yi(n),ed(),e!==null&&Kt(ms),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ha(_n),null;case 25:return null;default:return null}}function yv(e,n){switch(Gh(n),n.tag){case 3:Ha(_n),vt();break;case 26:case 27:case 5:gt(n);break;case 4:vt();break;case 31:n.memoizedState!==null&&yi(n);break;case 13:yi(n);break;case 19:id(n);break;case 10:Ha(n.type);break;case 22:case 23:yi(n),ed(),e!==null&&Kt(ms);break;case 24:Ha(_n)}}function Yl(e,n){try{var r=n.updateQueue,o=r!==null?r.lastEffect:null;if(o!==null){var c=o.next;r=c;do{if((r.tag&e)===e){o=void 0;var d=r.create,y=r.inst;o=d(),y.destroy=o}r=r.next}while(r!==c)}}catch(A){Ie(n,n.return,A)}}function br(e,n,r){try{var o=n.updateQueue,c=o!==null?o.lastEffect:null;if(c!==null){var d=c.next;o=d;do{if((o.tag&e)===e){var y=o.inst,A=y.destroy;if(A!==void 0){y.destroy=void 0,c=n;var F=r,Z=A;try{Z()}catch(rt){Ie(c,F,rt)}}}o=o.next}while(o!==d)}}catch(rt){Ie(n,n.return,rt)}}function Sv(e){var n=e.updateQueue;if(n!==null){var r=e.stateNode;try{c0(n,r)}catch(o){Ie(e,e.return,o)}}}function Mv(e,n,r){r.props=ys(e.type,e.memoizedProps),r.state=e.memoizedState;try{r.componentWillUnmount()}catch(o){Ie(e,n,o)}}function pa(e,n){try{var r=e.ref;if(r!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:var c=e.stateNode,d=za(e.memoizedProps,c);(c.ref===null||c.ref.name!==d)&&(c.ref=wx(d)),o=c.ref;break;case 7:if(e.stateNode===null){var y=new bi(e);g(e.child,!1,ST,y,void 0,void 0),e.stateNode=y}o=e.stateNode;break;default:o=e.stateNode}typeof r=="function"?e.refCleanup=r(o):r.current=o}}catch(A){Ie(e,n,A)}}function Hn(e,n){var r=e.ref,o=e.refCleanup;if(r!==null)if(typeof o=="function")try{o()}catch(c){Ie(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(c){Ie(e,n,c)}else r.current=null}function Pc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var r=0;r<n.length;r++)zx(e.stateNode,n[r])}function Ev(e){for(var n=e.return;n!==null&&(Od(n)&&zx(e.stateNode,n.stateNode),!Ld(n));)n=n.return}function Wl(e){for(var n=e.return;n!==null&&(Od(n)&&MT(e.stateNode,n.stateNode),!Ld(n));)n=n.return}function Ld(e){return e.tag===5||e.tag===3||e.tag===27}function Od(e){return e&&e.tag===7&&e.stateNode!==null}function zd(e){var n=e.type,r=e.memoizedProps,o=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":r.autoFocus&&o.focus();break t;case"img":r.src?o.src=r.src:r.srcSet&&(o.srcset=r.srcSet)}}catch(c){Ie(e,e.return,c)}}function Pd(e,n,r){try{var o=e.stateNode;iT(o,e.type,r,n),o[Lt]=n}catch(c){Ie(e,e.return,c)}}function Tv(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Nr(e.type)||e.tag===4}function Id(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Tv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Nr(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Bd(e,n,r,o){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(c,n):(n=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,n.appendChild(c),r=r._reactRootContainer,r!=null||n.onclick!==null||(n.onclick=fa)),Pc(e,o),De=!0;else if(c!==4&&(c===27&&(Pc(e,o),o=null,Nr(e.type)&&(r=e.stateNode,n=null)),e=e.child,e!==null))for(Bd(e,n,r,o),e=e.sibling;e!==null;)Bd(e,n,r,o),e=e.sibling}function Ic(e,n,r,o){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?r.insertBefore(c,n):r.appendChild(c),Pc(e,o),De=!0;else if(c!==4&&(c===27&&(Pc(e,o),o=null,Nr(e.type)&&(r=e.stateNode)),e=e.child,e!==null))for(Ic(e,n,r,o),e=e.sibling;e!==null;)Ic(e,n,r,o),e=e.sibling}function bv(e){var n=e.stateNode,r=e.memoizedProps;try{for(var o=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Gn(n,o,r),n[Dt]=e,n[Lt]=r}catch(d){Ie(e,e.return,d)}}var Bc=!1,Si=null;function Av(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Bc=!0)}var ma=null;function Rv(){var e=ma;return ma=null,e}var ri=0;function vo(e,n,r,o,c){return ri=0,Cv(e.child,n,r,o,c)}function Cv(e,n,r,o,c){for(var d=!1;e!==null;){if(e.tag===5){var y=e.stateNode;if(o!==null){var A=Sp(y);o.push(A),A.view&&(d=!0)}else d||Sp(y).view&&(d=!0);Bc=!0,Rx(y,ri===0?n:n+"_"+ri,r),ri++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c||Cv(e.child,n,r,o,c)&&(d=!0));e=e.sibling}return d}function _a(e,n){for(;e!==null;)e.tag===5?Cx(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||_a(e.child,n)),e=e.sibling}function Fc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Fc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(a(544));var r=n.name;n=Pa(n.default,n.share),n!=="none"&&(vo(e,r,n,null,!1)||_a(e.child,!1))}e=e.sibling}}function Fd(e,n){if(e.tag===30){var r=e.stateNode,o=e.memoizedProps,c=za(o,r),d=Pa(o.default,r.paired?o.share:o.enter);d!=="none"?vo(e,c,d,null,!1)?(Fc(e),r.paired||n||Ao(e,o.onEnter)):_a(e.child,!1):Fc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Fd(e,n),e=e.sibling;else Fc(e)}function Hd(e){if(Si!==null&&Si.size!==0){var n=Si;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var r=e.memoizedProps,o=r.name;if(o!=null&&o!=="auto"){var c=n.get(o);if(c!==void 0){var d=Pa(r.default,r.share);if(d!=="none"&&(vo(e,o,d,null,!1)?(d=e.stateNode,c.paired=d,d.paired=c,Ao(e,r.onShare)):_a(e.child,!1)),n.delete(o),n.size===0)break}}}Hd(e)}e=e.sibling}}}function Gd(e){if(e.tag===30){var n=e.memoizedProps,r=za(n,e.stateNode),o=Si!==null?Si.get(r):void 0,c=Pa(n.default,o!==void 0?n.share:n.exit);c!=="none"&&(vo(e,r,c,null,!1)?o!==void 0?(c=e.stateNode,o.paired=c,c.paired=o,Si.delete(r),Ao(e,n.onShare)):Ao(e,n.onExit):_a(e.child,!1)),Si!==null&&Hd(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Gd(e),e=e.sibling;else Si!==null&&Hd(e)}function wv(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=za(n,e.stateNode);n=Pa(n.default,n.update),e.flags&=-5,n!=="none"&&vo(e,r,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&wv(e);e=e.sibling}}function Vd(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,_a(e.child,!1))}Vd(e)}e=e.sibling}}function Hc(e){if(e.tag===30)e.stateNode.paired=null,_a(e.child,!1),Vd(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Hc(e),e=e.sibling;else Vd(e)}function Dv(e){for(e=e.child;e!==null;)e.tag===30?_a(e.child,!1):(e.subtreeFlags&33554432)!==0&&Dv(e),e=e.sibling}function kd(e,n,r,o,c,d,y){for(var A=!1;n!==null;){if(n.tag===5){var F=n.stateNode;if(d!==null&&ri<d.length){var Z=d[ri],rt=Sp(F);(Z.view||rt.view)&&(A=!0);var pt;if(pt=(e.flags&4)===0)if(rt.clip)pt=!0;else{pt=Z.rect;var W=rt.rect;pt=pt.y!==W.y||pt.x!==W.x||pt.height!==W.height||pt.width!==W.width}pt&&(e.flags|=4),rt.abs?rt=!Z.abs:(Z=Z.rect,rt=rt.rect,rt=Z.height!==rt.height||Z.width!==rt.width),rt&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Rx(F,ri===0?r:r+"_"+ri,c),A&&(e.flags&4)!==0||(ma===null&&(ma=[]),ma.push(F,ri===0?o:o+"_"+ri,n.memoizedProps)),ri++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&y?e.flags|=n.flags&32:kd(e,n.child,r,o,c,d,y)&&(A=!0));n=n.sibling}return A}function Uv(e,n){for(e=e.child;e!==null;){if(e.tag===30){var r=e.memoizedProps,o=e.stateNode,c=za(r,o),d=Pa(r.default,r.update),y;y=e.memoizedState,e.memoizedState=null,o=e;var A=e.child;ri=0,c=kd(o,A,c,c,d,y,!1),(e.flags&4)!==0&&c&&Ao(e,r.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Uv(e);e=e.sibling}}var Un=!1,ze=!1,ga=!1,Xd=!1,Nv=typeof WeakSet=="function"?WeakSet:Set,Nn=null,va=!1,jl=!1,Gc=!1,qd=!1;function NE(e,n,r){if(e=e.containerInfo,_p=Po,e=Pg(e),Uh(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else t:{o=(o=e.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var d=c.anchorOffset,y=c.focusNode;c=c.focusOffset;try{o.nodeType,y.nodeType}catch{o=null;break t}var A=0,F=-1,Z=-1,rt=0,pt=0,W=e,nt=null;e:for(;;){for(var Nt;W!==o||d!==0&&W.nodeType!==3||(F=A+d),W!==y||c!==0&&W.nodeType!==3||(Z=A+c),W.nodeType===3&&(A+=W.nodeValue.length),(Nt=W.firstChild)!==null;)nt=W,W=Nt;for(;;){if(W===e)break e;if(nt===o&&++rt===d&&(F=A),nt===y&&++pt===c&&(Z=A),(Nt=W.nextSibling)!==null)break;W=nt,nt=W.parentNode}W=Nt}o=F===-1||Z===-1?null:{start:F,end:Z}}else o=null}o=o||{start:0,end:0}}else o=null;for(gp={focusedElem:e,selectionRange:o},Po=!1,r=(r&335544064)===r,Nn=n,n=r?9270:1024;Nn!==null;){if(e=Nn,r&&(o=e.deletions,o!==null))for(d=0;d<o.length;d++)r&&Gd(o[d]);if(e.alternate===null&&(e.flags&2)!==0)r&&Av(e),Vc(r);else{if(e.tag===22){if(o=e.alternate,e.memoizedState!==null){o!==null&&o.memoizedState===null&&r&&Gd(o),Vc(r);continue}else if(o!==null&&o.memoizedState!==null){r&&Av(e),Vc(r);continue}}o=e.child,(e.subtreeFlags&n)!==0&&o!==null?(o.return=e,Nn=o):(r&&wv(e),Vc(r))}}Si=null}function Vc(e){for(;Nn!==null;){var n=Nn,r=e,o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&o!==null){r=void 0,c=o.memoizedProps,o=o.memoizedState;var d=n.stateNode;try{var y=ys(n.type,c);r=d.getSnapshotBeforeUpdate(y,o),d.__reactInternalSnapshotBeforeUpdate=r}catch(A){Ie(n,n.return,A)}}break;case 3:if((c&1024)!==0){if(o=n.stateNode.containerInfo,r=o.nodeType,r===9)Tp(o);else if(r===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":Tp(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:r&&o!==null&&(r=za(o.memoizedProps,o.stateNode),c=n.memoizedProps,c=Pa(c.default,c.update),c!=="none"&&vo(o,r,c,o.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(a(163))}if(o=n.sibling,o!==null){o.return=n.return,Nn=o;break}Nn=n.return}}function Lv(e,n,r){var o=r.flags;switch(r.tag){case 0:case 11:case 15:xa(e,r),o&4&&Yl(5,r);break;case 1:if(xa(e,r),o&4)if(e=r.stateNode,n===null)try{e.componentDidMount()}catch(y){Ie(r,r.return,y)}else{var c=ys(r.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(y){Ie(r,r.return,y)}}o&64&&Sv(r),o&512&&pa(r,r.return);break;case 3:if(xa(e,r),o&64&&(e=r.updateQueue,e!==null)){if(n=null,r.child!==null)switch(r.child.tag){case 27:case 5:n=r.child.stateNode;break;case 1:n=r.child.stateNode}try{c0(e,n)}catch(y){Ie(r,r.return,y)}}break;case 27:n===null&&o&4&&bv(r);case 26:case 5:xa(e,r),n===null&&o&4&&zd(r),o&512&&pa(r,r.return);break;case 12:xa(e,r);break;case 31:xa(e,r),o&4&&Iv(e,r);break;case 13:xa(e,r),o&4&&Bv(e,r),o&64&&(e=r.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(r=XE.bind(null,r),bT(e,r))));break;case 22:if(o=r.memoizedState!==null||Un,!o){var d=n!==null&&n.memoizedState!==null||ze;n=Un,c=ze,Un=o,(ze=d)&&!c?(o=2,(r.subtreeFlags&8772)!==0&&(o|=1),ta(e,r,o)):xa(e,r),Un=n,ze=c}break;case 30:xa(e,r),o&512&&pa(r,r.return);break;case 7:o&512&&pa(r,r.return);default:xa(e,r)}}function Yd(e,n){for(e=e.child;e!==null;)Ov(e,n),e=e.sibling}function Ov(e,n){switch(e.tag){case 5:case 26:try{var r=e.stateNode;if(n){var o=r.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var c=e.stateNode,d=e.memoizedProps.style,y=d!=null&&d.hasOwnProperty("display")?d.display:null;c.style.display=y==null||typeof y=="boolean"?"":(""+y).trim()}}catch(F){Ie(e,e.return,F)}Wd(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,De=!0}catch(F){Ie(e,e.return,F)}break;case 18:try{var A=e.stateNode;n?Ax(A,!0):Ax(e.stateNode,!1)}catch(F){Ie(e,e.return,F)}break;case 22:case 23:e.memoizedState===null&&Yd(e,n);break;default:Yd(e,n)}}function Wd(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var r=e,o=n;switch(r.tag){case 4:Ov(r,o);break t;case 22:r.memoizedState===null&&Wd(r,o);break t;default:Wd(r,o)}}e=e.sibling}}function zv(e){var n=e.alternate;n!==null&&(e.alternate=null,zv(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&ve(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var nn=null,si=!1;function Ji(e,n,r){for(r=r.child;r!==null;)Pv(e,n,r),r=r.sibling}function Pv(e,n,r){if(Je&&typeof Je.onCommitFiberUnmount=="function")try{Je.onCommitFiberUnmount(Te,r)}catch{}switch(r.tag){case 26:ze||Hn(r,n),Ji(e,n,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&!ze&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:ze||Hn(r,n),Wl(r);var o=nn,c=si;Nr(r.type)&&(nn=r.stateNode,si=!1),Ji(e,n,r),Hx(r.stateNode,r.type,r.memoizedProps),nn=o,si=c;break;case 5:ze||Hn(r,n),Wl(r);case 6:if(r.tag===6&&Wl(r),o=nn,c=si,nn=null,Ji(e,n,r),nn=o,si=c,nn!==null)if(si)try{(nn.nodeType===9?nn.body:nn.nodeName==="HTML"?nn.ownerDocument.body:nn).removeChild(r.stateNode),De=!0}catch(d){Ie(r,n,d)}else try{nn.removeChild(r.stateNode),De=!0}catch(d){Ie(r,n,d)}break;case 18:nn!==null&&(si?(e=nn,bx(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,r.stateNode),Io(e)):bx(nn,r.stateNode));break;case 4:o=nn,c=si,nn=r.stateNode.containerInfo,si=!0,Ji(e,n,r),nn=o,si=c;break;case 0:case 11:case 14:case 15:br(2,r,n),ze||br(4,r,n),Ji(e,n,r);break;case 1:ze||(Hn(r,n),o=r.stateNode,typeof o.componentWillUnmount=="function"&&Mv(r,n,o)),Ji(e,n,r);break;case 21:Ji(e,n,r);break;case 22:ze=(o=ze)||r.memoizedState!==null,Ji(e,n,r),ze=o;break;case 30:Hn(r,n),Ji(e,n,r);break;case 7:ze||Hn(r,n),Ji(e,n,r);break;default:Ji(e,n,r)}}function Iv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Io(e)}catch(r){Ie(n,n.return,r)}}}function Bv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Io(e)}catch(r){Ie(n,n.return,r)}}function LE(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Nv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Nv),n;default:throw Error(a(435,e.tag))}}function kc(e,n){var r=LE(e);n.forEach(function(o){if(!r.has(o)){r.add(o);var c=qE.bind(null,e,o);o.then(c,c)}})}function ti(e,n,r){var o=n.deletions;if(o!==null)for(var c=0;c<o.length;c++){var d=o[c],y=e,A=n,F=A;t:for(;F!==null;){switch(F.tag){case 27:if(Nr(F.type)){nn=F.stateNode,si=!1;break t}break;case 5:nn=F.stateNode,si=!1;break t;case 3:case 4:nn=F.stateNode.containerInfo,si=!0;break t}F=F.return}if(nn===null)throw Error(a(160));Pv(y,A,d),nn=null,si=!1,y=d.alternate,y!==null&&(y.return=null),d.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Fv(n,e,r),n=n.sibling}var $i=null;function Fv(e,n,r){var o=e.alternate,c=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(c&4&&(o=e.updateQueue,o=o!==null?o.events:null,o!==null))for(var d=0;d<o.length;d++){var y=o[d];y.ref.impl=y.nextImpl}ti(n,e,r),ei(e),c&4&&(br(3,e,e.return),Yl(3,e),br(5,e,e.return));break;case 1:ti(n,e,r),ei(e),c&512&&(ze||o===null||Hn(o,o.return)),c&64&&Un&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(r=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=r===null?n:r.concat(n))));break;case 26:if(d=$i,ti(n,e,r),ei(e),c&512&&(ze||o===null||Hn(o,o.return)),c&4)if(c=o!==null?o.memoizedState:null,r=e.memoizedState,o===null)if(r===null)if(e.stateNode===null)if(Un)e.stateNode=Mx(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,r=e.memoizedProps,c=d.ownerDocument||d;e:switch(n){case"title":o=c.getElementsByTagName("title")[0],(!o||o[je]||o[Dt]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=c.createElement(n),c.head.insertBefore(o,c.querySelector("head > title"))),Gn(o,n,r),o[Dt]=e,$e(o),n=o;break t;case"link":if(d=Yx("link","href",c).get(n+(r.href||""))){for(y=0;y<d.length;y++)if(o=d[y],o.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&o.getAttribute("rel")===(r.rel==null?null:r.rel)&&o.getAttribute("title")===(r.title==null?null:r.title)&&o.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){d.splice(y,1);break e}}o=c.createElement(n),Gn(o,n,r),c.head.appendChild(o);break;case"meta":if(d=Yx("meta","content",c).get(n+(r.content||""))){for(y=0;y<d.length;y++)if(o=d[y],o.getAttribute("content")===(r.content==null?null:""+r.content)&&o.getAttribute("name")===(r.name==null?null:r.name)&&o.getAttribute("property")===(r.property==null?null:r.property)&&o.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&o.getAttribute("charset")===(r.charSet==null?null:r.charSet)){d.splice(y,1);break e}}o=c.createElement(n),Gn(o,n,r),c.head.appendChild(o);break;default:throw Error(a(468,n))}o[Dt]=e,$e(o),n=o}e.stateNode=n}else Un||Up(d,e.type,e.stateNode);else e.stateNode=qx(d,r,e.memoizedProps);else c!==r?(c===null?(n=o.stateNode,n===null||ze||n.parentNode.removeChild(n)):c.count--,r===null?Un||Up(d,e.type,e.stateNode):qx(d,r,e.memoizedProps)):r===null&&e.stateNode!==null&&Pd(e,e.memoizedProps,o.memoizedProps);break;case 27:ti(n,e,r),ei(e),c&512&&(ze||o===null||Hn(o,o.return)),o!==null&&c&4&&Pd(e,e.memoizedProps,o.memoizedProps);break;case 5:if(d=ga,ga=!1,ti(n,e,r),ga=d,ei(e),c&512&&(ze||o===null||Hn(o,o.return)),e.flags&32){n=e.stateNode;try{$s(n,""),De=!0}catch(rt){Ie(e,e.return,rt)}}c&4&&e.stateNode!=null&&(n=e.memoizedProps,Pd(e,n,o!==null?o.memoizedProps:n)),c&1024&&(Xd=!0);break;case 6:if(ti(n,e,r),ei(e),c&4){if(e.stateNode===null)throw Error(a(162));n=e.memoizedProps,r=e.stateNode;try{r.nodeValue=n,De=!0}catch(rt){Ie(e,e.return,rt)}}break;case 3:if(De=!1,rf=null,d=$i,$i=iu(n.containerInfo),ti(n,e,r),$i=d,ei(e),c&4&&o!==null&&o.memoizedState.isDehydrated)try{Io(n.containerInfo)}catch(rt){Ie(e,e.return,rt)}Xd&&(Xd=!1,Hv(e)),De=!1;break;case 4:c=ga,ga=Un,o=sg(),d=$i,$i=iu(e.stateNode.containerInfo),ti(n,e,r),ei(e),$i=d,De&&jl&&(Gc=!0),De=o,ga=c;break;case 12:ti(n,e,r),ei(e);break;case 31:ti(n,e,r),ei(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,kc(e,n)));break;case 13:ti(n,e,r),ei(e),e.child.flags&8192&&e.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(Yc=q()),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,kc(e,n)));break;case 22:d=e.memoizedState!==null,y=o!==null&&o.memoizedState!==null;var A=Un,F=ze,Z=ga;Un=A||d,ga=Z||d,ze=F||y,ti(n,e,r),ze=F,ga=Z,Un=A,ei(e),c&8192&&(n=e.stateNode,n._visibility=d?n._visibility&-2:n._visibility|1,!d||o===null||y||Un||ze||(n=y||ze,r=Un,o=ze,Un=d||Un,ze=n,Ar(e,2),Un=r,ze=o),!d&&ga||Yd(e,d)),c&4&&(n=e.updateQueue,n!==null&&(r=n.retryQueue,r!==null&&(n.retryQueue=null,kc(e,r))));break;case 19:ti(n,e,r),ei(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,kc(e,n)));break;case 30:c&512&&(ze||o===null||Hn(o,o.return)),c=sg(),d=jl,y=(r&335544064)===r,A=e.memoizedProps,jl=y&&Pa(A.default,A.update)!=="none",ti(n,e,r),ei(e),y&&o!==null&&De&&(e.flags|=4),jl=d,De=c;break;case 21:break;case 7:c&512&&(ze||o===null||Hn(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=e);default:ti(n,e,r),ei(e)}}function ei(e){var n=e.flags;if(n&2){try{for(var r,o=e.return;o!==null;){if(Tv(o)){r=o;break}o=o.return}o=null;for(var c=e.return;c!==null;){if(Od(c)){var d=c.stateNode;o===null?o=[d]:o.push(d)}if(Ld(c))break;c=c.return}var y=o;if(r==null)throw Error(a(160));switch(r.tag){case 27:var A=r.stateNode,F=Id(e);Ic(e,F,A,y);break;case 5:var Z=r.stateNode;r.flags&32&&($s(Z,""),r.flags&=-33);var rt=Id(e);Ic(e,rt,Z,y);break;case 3:case 4:var pt=r.stateNode.containerInfo,W=Id(e);Bd(e,W,pt,y);break;default:throw Error(a(161))}}catch(nt){Ie(e,e.return,nt)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Hv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Hv(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Po=!0,n.reset(),Po=!1),e=e.sibling}}function xo(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Gv(n,e),n=n.sibling;else Uv(n)}function Gv(e,n){var r=e.alternate;if(r===null)Fd(e,!1);else switch(e.tag){case 3:if(qd=va=!1,Rv(),xo(n,e),!va&&!Gc){if(e=ma,e!==null)for(var o=0;o<e.length;o+=3){r=e[o];var c=e[o+1];Cx(r,e[o+2]),r=r.ownerDocument.documentElement,r!==null&&r.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),qd=!0}ma=null;break;case 5:xo(n,e);break;case 4:o=va,va=!1,xo(n,e),va&&(Gc=!0),va=o;break;case 22:e.memoizedState===null&&(r.memoizedState!==null?Fd(e,!1):xo(n,e));break;case 30:o=va,c=Rv(),va=!1,xo(n,e),va&&(e.flags|=4);var d=e.memoizedProps,y=e.stateNode;n=za(d,y),y=za(r.memoizedProps,y);var A=Pa(d.default,d.update);A==="none"?n=!1:(d=r.memoizedState,r.memoizedState=null,r=e.child,ri=0,n=kd(e,r,n,y,A,d,!0),ri!==(d===null?0:d.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Ao(e,e.memoizedProps.onUpdate),ma=c):c!==null&&(c.push.apply(c,ma),ma=c),va=(e.flags&32)!==0?!0:o;break;default:xo(n,e)}}function xa(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Lv(e,n.alternate,n),n=n.sibling}function Ar(e,n){for(e=e.child;e!==null;){var r=e,o=n;switch(r.tag){case 0:case 11:case 14:case 15:br(4,r,r.return),Ar(r,o);break;case 1:Hn(r,r.return);var c=r.stateNode;typeof c.componentWillUnmount=="function"&&Mv(r,r.return,c),Ar(r,o);break;case 27:(o&2)!==0&&Hx(r.stateNode,r.type,r.memoizedProps);case 5:Hn(r,r.return),r.tag!==5&&r.tag!==27||Wl(r),Ar(r,o);break;case 6:Wl(r);break;case 26:Hn(r,r.return),c=r.stateNode,r.memoizedState!==null||c===null||ze||c.parentNode.removeChild(c),Ar(r,o);break;case 22:r.memoizedState===null&&Ar(r,o);break;case 30:Hn(r,r.return),Ar(r,o);break;case 7:Hn(r,r.return);default:Ar(r,o)}e=e.sibling}}function ta(e,n,r){for(r=(n.subtreeFlags&8772)!==0?r:r&-2,n=n.child;n!==null;){var o=n.alternate,c=e,d=n,y=d.flags,A=(r&1)!==0;switch(d.tag){case 0:case 11:case 15:ta(c,d,r),Yl(4,d);break;case 1:if(ta(c,d,r),o=d,c=o.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(rt){Ie(o,o.return,rt)}if(o=d,c=o.updateQueue,c!==null){var F=o.stateNode;try{var Z=c.shared.hiddenCallbacks;if(Z!==null)for(c.shared.hiddenCallbacks=null,c=0;c<Z.length;c++)u0(Z[c],F)}catch(rt){Ie(o,o.return,rt)}}A&&y&64&&Sv(d),pa(d,d.return);break;case 27:(r&2)!==0&&bv(d);case 5:d.tag!==5&&d.tag!==27||Ev(d),ta(c,d,r),A&&o===null&&y&4&&zd(d),pa(d,d.return);break;case 6:Ev(d);break;case 26:F=d.stateNode,d.memoizedState!==null||F===null||Un||Up(iu(F.ownerDocument),d.type,F),ta(c,d,r),A&&o===null&&y&4&&zd(d),pa(d,d.return);break;case 12:ta(c,d,r);break;case 31:ta(c,d,r),A&&y&4&&Iv(c,d);break;case 13:ta(c,d,r),A&&y&4&&Bv(c,d);break;case 22:d.memoizedState===null&&ta(c,d,r),pa(d,d.return);break;case 30:ta(c,d,r),pa(d,d.return);break;case 7:pa(d,d.return);default:ta(c,d,r)}n=n.sibling}}function jd(e,n){var r=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==r&&(e!=null&&e.refCount++,r!=null&&Ll(r))}function Zd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Ll(e))}function Vi(e,n,r,o){var c=(r&335544064)===r;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)Vv(e,n,r,o),n=n.sibling;else c&&Dv(n)}function Vv(e,n,r,o){var c=(r&335544064)===r;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Hc(n);var d=n.flags;switch(n.tag){case 0:case 11:case 15:Vi(e,n,r,o),d&2048&&Yl(9,n);break;case 1:Vi(e,n,r,o);break;case 3:Vi(e,n,r,o),c&&qd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),d&2048&&(d=null,n.alternate!==null&&(d=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==d&&(n.refCount++,d!=null&&Ll(d)));break;case 12:if(d&2048){Vi(e,n,r,o),d=n.stateNode;try{var y=n.memoizedProps,A=y.id,F=y.onPostCommit;typeof F=="function"&&F(A,n.alternate===null?"mount":"update",d.passiveEffectDuration,-0)}catch(Z){Ie(n,n.return,Z)}}else Vi(e,n,r,o);break;case 31:Vi(e,n,r,o);break;case 13:Vi(e,n,r,o);break;case 23:break;case 22:y=n.stateNode,A=n.alternate,n.memoizedState!==null?(c&&A!==null&&A.memoizedState===null&&Hc(A),y._visibility&2?Vi(e,n,r,o):Zl(e,n)):(c&&A!==null&&A.memoizedState!==null&&Hc(n),y._visibility&2?Vi(e,n,r,o):(y._visibility|=2,yo(e,n,r,o,(n.subtreeFlags&10256)!==0||!1))),d&2048&&jd(A,n);break;case 24:Vi(e,n,r,o),d&2048&&Zd(n.alternate,n);break;case 30:c&&(d=n.alternate,d!==null&&(_a(d.child,!0),_a(n.child,!0))),Vi(e,n,r,o);break;default:Vi(e,n,r,o)}}function yo(e,n,r,o,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var d=e,y=n,A=r,F=o,Z=y.flags;switch(y.tag){case 0:case 11:case 15:yo(d,y,A,F,c),Yl(8,y);break;case 23:break;case 22:var rt=y.stateNode;y.memoizedState!==null?rt._visibility&2?yo(d,y,A,F,c):Zl(d,y):(rt._visibility|=2,yo(d,y,A,F,c)),c&&Z&2048&&jd(y.alternate,y);break;case 24:yo(d,y,A,F,c),c&&Z&2048&&Zd(y.alternate,y);break;default:yo(d,y,A,F,c)}n=n.sibling}}function Zl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var r=e,o=n,c=o.flags;switch(o.tag){case 22:Zl(r,o),c&2048&&jd(o.alternate,o);break;case 24:Zl(r,o),c&2048&&Zd(o.alternate,o);break;default:Zl(r,o)}n=n.sibling}}var Ss=8192;function Ms(e,n,r){if(e.subtreeFlags&Ss)for(e=e.child;e!==null;)kv(e,n,r),e=e.sibling}function kv(e,n,r){switch(e.tag){case 26:Ms(e,n,r),e.flags&Ss&&(e.memoizedState!==null?FT(r,$i,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Kx(r,e)));break;case 5:Ms(e,n,r),e.flags&Ss&&(e=e.stateNode,(n&335544128)===n&&Kx(r,e));break;case 3:case 4:var o=$i;$i=iu(e.stateNode.containerInfo),Ms(e,n,r),$i=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=Ss,Ss=16777216,Ms(e,n,r),Ss=o):Ms(e,n,r));break;case 30:if((e.flags&Ss)!==0&&(o=e.memoizedProps.name,o!=null&&o!=="auto")){var c=e.stateNode;c.paired=null,Si===null&&(Si=new Map),Si.set(o,c)}Ms(e,n,r);break;default:Ms(e,n,r)}}function Xv(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Kl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];Nn=o,Yv(o,e)}Xv(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)qv(e),e=e.sibling}function qv(e){switch(e.tag){case 0:case 11:case 15:Kl(e),e.flags&2048&&br(9,e,e.return);break;case 3:Kl(e);break;case 12:Kl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Xc(e)):Kl(e);break;default:Kl(e)}}function Xc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];Nn=o,Yv(o,e)}Xv(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:br(8,n,n.return),Xc(n);break;case 22:r=n.stateNode,r._visibility&2&&(r._visibility&=-3,Xc(n));break;default:Xc(n)}e=e.sibling}}function Yv(e,n){for(;Nn!==null;){var r=Nn;switch(r.tag){case 0:case 11:case 15:br(8,r,n);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var o=r.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:Ll(r.memoizedState.cache)}if(o=r.child,o!==null)o.return=r,Nn=o;else t:for(r=e;Nn!==null;){o=Nn;var c=o.sibling,d=o.return;if(zv(o),o===r){Nn=null;break t}if(c!==null){c.return=d,Nn=c;break t}Nn=d}}}var OE={getCacheForType:function(e){var n=In(_n),r=n.data.get(e);return r===void 0&&(r=e(),n.data.set(e,r)),r},cacheSignal:function(){return In(_n).controller.signal}},zE=typeof WeakMap=="function"?WeakMap:Map,Le=0,Ye=null,xe=null,Me=0,Pe=0,Mi=null,Rr=!1,So=!1,Kd=!1,qa=0,cn=0,Cr=0,Es=0,qc=0,Ei=0,Mo=0,Ql=null,oi=null,Qd=!1,Yc=0,Wv=0,Wc=1/0,jc=null,wr=null,rn=0,ea=null,Ts=null,ya=0,Jd=0,$d=null,jv=null,Eo=null,To=null,bo=null,Jl=0,Zc=null;function Ti(){return(Le&2)!==0&&Me!==0?Me&-Me:Tt.T!==null?up():J()}function Zv(){if(Ei===0)if((Me&536870912)===0||me){var e=as;as<<=1,(as&3932160)===0&&(as=262144),Ei=e}else Ei=536870912;return e=Bn.current,e!==null&&(e.flags|=32),Ei}function Ao(e,n){if(n!=null){var r=e.stateNode,o=r.ref;o===null&&(o=r.ref=wx(za(e.memoizedProps,r))),To===null&&(To=[]),To.push(n.bind(null,o))}}function li(e,n,r){(e===Ye&&(Pe===2||Pe===9)||e.cancelPendingCommit!==null)&&(Ro(e,0),Dr(e,Me,Ei,!1)),rs(e,r),((Le&2)===0||e!==Ye)&&(e===Ye&&((Le&2)===0&&(Es|=r),cn===4&&Dr(e,Me,Ei,!1)),Sa(e))}function Kv(e,n,r){if((Le&6)!==0)throw Error(a(327));var o=!r&&(n&127)===0&&(n&e.expiredLanes)===0||cr(e,n),c=o?BE(e,n):ep(e,n,!0),d=o;do{if(c===0){So&&!o&&Dr(e,n,0,!1);break}else{if(r=e.current.alternate,d&&!PE(r)){c=ep(e,n,!1),d=!1;continue}if(c===2){if(d=n,e.errorRecoveryDisabledLanes&d)var y=0;else y=e.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){n=y;t:{var A=e;c=Ql;var F=A.current.memoizedState.isDehydrated;if(F&&(Ro(A,y).flags|=256),y=ep(A,y,!1),y!==2&&y!==6){if(Kd&&!F){A.errorRecoveryDisabledLanes|=d,Es|=d,c=4;break t}d=oi,oi=c,d!==null&&(oi===null?oi=d:oi.push.apply(oi,d))}c=y}if(d=!1,c!==2)continue}}if(c===1){Ro(e,0),Dr(e,n,0,!0);break}t:{switch(o=e,d=c,d){case 0:case 1:throw Error(a(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Dr(o,n,Ei,!Rr);break t;case 2:oi=null;break;case 3:case 5:break;default:throw Error(a(329))}if((n&62914560)===n&&(c=Yc+300-q(),10<c)){if(Dr(o,n,Ei,!Rr),Ua(o,0,!0)!==0)break t;ya=n,o.timeoutHandle=yp(Qv.bind(null,o,r,oi,jc,Qd,n,Ei,Es,Mo,Rr,d,"Throttled",-0,0),c);break t}Qv(o,r,oi,jc,Qd,n,Ei,Es,Mo,Rr,d,null,-0,0)}}break}while(!0);Sa(e)}function Qv(e,n,r,o,c,d,y,A,F,Z,rt,pt,W,nt){e.timeoutHandle=-1;var Nt=n.subtreeFlags,qt=(d&335544064)===d;if(pt=null,(qt||Nt&8192||(Nt&16785408)===16785408)&&(pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:fa},Si=null,kv(n,d,pt),qt&&(Nt=pt,qt=e.containerInfo,qt=(qt.nodeType===9?qt:qt.ownerDocument).__reactViewTransition,qt!=null&&(Nt.count++,Nt.waitingForViewTransition=!0,Nt=su.bind(Nt),qt.finished.then(Nt,Nt))),Nt=(d&62914560)===d?Yc-q():(d&4194048)===d?Wv-q():0,Nt=HT(pt,Nt),Nt!==null)){ya=d,e.cancelPendingCommit=Nt(rx.bind(null,e,n,d,r,o,c,y,A,F,Z,rt,pt,null,W,nt)),Dr(e,d,y,!Z);return}rx(e,n,d,r,o,c,y,A,F,Z,rt,pt)}function PE(e){for(var n=e;;){var r=n.tag;if((r===0||r===11||r===15)&&n.flags&16384&&(r=n.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var o=0;o<r.length;o++){var c=r[o],d=c.getSnapshot;c=c.value;try{if(!xi(d(),c))return!1}catch{return!1}}if(r=n.child,n.subtreeFlags&16384&&r!==null)r.return=n,n=r;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Dr(e,n,r,o){n=yl(e,n),n&=~qc,n&=~Es,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var c=n;0<c;){var d=31-Xn(c),y=1<<d;o[d]=-1,c&=~y}r!==0&&Wu(e,r,n)}function Kc(){return(Le&6)===0?($l(0),!1):!0}function tp(){if(xe!==null){if(Pe===0)var e=xe.return;else e=xe,Fa=fs=null,ld(e),ho=null,Pl=0,e=xe;for(;e!==null;)yv(e.alternate,e),e=e.return;xe=null}}function Ro(e,n){var r=e.timeoutHandle;return r!==-1&&(e.timeoutHandle=-1,sT(r)),r=e.cancelPendingCommit,r!==null&&(e.cancelPendingCommit=null,r()),ya=0,tp(),Ye=e,xe=r=Ia(e.current,null),Me=n,Pe=0,Mi=null,Rr=!1,So=cr(e,n),Kd=!1,Mo=Ei=qc=Es=Cr=cn=0,oi=Ql=null,Qd=!1,qa=yl(e,n),ac(),r}function Jv(e,n){ue=null,Tt.H=wc,n===fo||n===mc?(n=r0(),Pe=3):n===Zh?(n=r0(),Pe=4):Pe=n===Ed?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Mi=n,xe===null&&(cn=1,Dc(e,Bi(n,e.current)))}function $v(){var e=Bn.current;return e===null?!0:(Me&4194048)===Me?Yn===null:(Me&62914560)===Me||(Me&536870912)!==0?e===Yn:!1}function tx(){var e=Tt.H;return Tt.H=wc,e===null?wc:e}function ex(){var e=Tt.A;return Tt.A=OE,e}function Qc(){cn=4,Rr||(Me&4194048)!==Me&&Bn.current!==null||(So=!0),(Cr&134217727)===0&&(Es&134217727)===0||Ye===null||Dr(Ye,Me,Ei,!1)}function ep(e,n,r){var o=Le;Le|=2;var c=tx(),d=ex();(Ye!==e||Me!==n)&&(jc=null,Ro(e,n)),n=!1;var y=cn;t:do try{if(Pe!==0&&xe!==null){var A=xe,F=Mi;switch(Pe){case 8:tp(),y=6;break t;case 3:case 2:case 9:case 6:Bn.current===null&&(n=!0);var Z=Pe;if(Pe=0,Mi=null,Co(e,A,F,Z),r&&So){y=0;break t}break;default:Z=Pe,Pe=0,Mi=null,Co(e,A,F,Z)}}IE(),y=cn;break}catch(rt){Jv(e,rt)}while(!0);return n&&e.shellSuspendCounter++,Fa=fs=null,Le=o,Tt.H=c,Tt.A=d,xe===null&&(Ye=null,Me=0,ac()),y}function IE(){for(;xe!==null;)nx(xe)}function BE(e,n){var r=Le;Le|=2;var o=tx(),c=ex();Ye!==e||Me!==n?(jc=null,Wc=q()+500,Ro(e,n)):So=cr(e,n);t:do try{if(Pe!==0&&xe!==null){n=xe;var d=Mi;e:switch(Pe){case 1:Pe=0,Mi=null,Co(e,n,d,1);break;case 2:case 9:if(i0(d)){Pe=0,Mi=null,ix(n);break}n=function(){Pe!==2&&Pe!==9||Ye!==e||(Pe=7),Sa(e)},d.then(n,n);break t;case 3:Pe=7;break t;case 4:Pe=5;break t;case 7:i0(d)?(Pe=0,Mi=null,ix(n)):(Pe=0,Mi=null,Co(e,n,d,7));break;case 5:var y=null;switch(xe.tag){case 26:y=xe.memoizedState;case 5:case 27:var A=xe;if(y?jx(y):A.stateNode.complete){Pe=0,Mi=null;var F=A.sibling;if(F!==null)xe=F;else{var Z=A.return;Z!==null?(xe=Z,Jc(Z)):xe=null}break e}}Pe=0,Mi=null,Co(e,n,d,5);break;case 6:Pe=0,Mi=null,Co(e,n,d,6);break;case 8:tp(),cn=6;break t;default:throw Error(a(462))}}FE();break}catch(rt){Jv(e,rt)}while(!0);return Fa=fs=null,Tt.H=o,Tt.A=c,Le=r,xe!==null?0:(Ye=null,Me=0,ac(),cn)}function FE(){for(;xe!==null&&!le();)nx(xe)}function nx(e){var n=vv(e.alternate,e,qa);e.memoizedProps=e.pendingProps,n===null?Jc(e):xe=n}function ix(e){var n=e,r=n.alternate;switch(n.tag){case 15:case 0:n=fv(r,n,n.pendingProps,n.type,void 0,Me);break;case 11:n=fv(r,n,n.pendingProps,n.type.render,n.ref,Me);break;case 5:ld(n);var o=n;o===Dn&&(me?(cc(o),o.tag===5&&o.stateNode!=null&&(Ze=o.stateNode)):(cc(o),me=!0));default:yv(r,n),n=xe=Yg(n,qa),n=vv(r,n,qa)}e.memoizedProps=e.pendingProps,n===null?Jc(e):xe=n}function Co(e,n,r,o){Fa=fs=null,ld(n),ho=null,Pl=0;var c=n.return;try{if(AE(e,c,n,r,Me)){cn=1,Dc(e,Bi(r,e.current)),xe=null;return}}catch(d){if(c!==null)throw xe=c,d;cn=1,Dc(e,Bi(r,e.current)),xe=null;return}n.flags&32768?(me||o===1?e=!0:So||(Me&536870912)!==0?e=!1:(Rr=e=!0,(o===2||o===9||o===3||o===6)&&(o=Bn.current,o!==null&&o.tag===13&&(o.flags|=16384))),ax(n,e)):Jc(n)}function Jc(e){var n=e;do{if((n.flags&32768)!==0){ax(n,Rr);return}e=n.return;var r=DE(n.alternate,n,qa);if(r!==null){xe=r;return}if(n=n.sibling,n!==null){xe=n;return}xe=n=e}while(n!==null);cn===0&&(cn=5)}function ax(e,n){do{var r=UE(e.alternate,e);if(r!==null){r.flags&=32767,xe=r;return}if(r=e.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!n&&(e=e.sibling,e!==null)){xe=e;return}xe=e=r}while(e!==null);cn=6,xe=null}function rx(e,n,r,o,c,d,y,A,F,Z,rt,pt){e.cancelPendingCommit=null;do $c();while(rn!==0);if((Le&6)!==0)throw Error(a(327));if(n!==null){if(n===e.current)throw Error(a(177));e===Ye&&(xe=Ye=null,Me=0),Ts=n,ea=e,ya=r,$d=c,jv=o,HE(e,n,r,y,A,F,pt)}}function HE(e,n,r,o,c,d,y){var A=n.lanes|n.childLanes;if(Jd=A,A|=Ph,dh(e,r,A,o,c,d),To=null,(r&335544064)===r?(bo=pE(e),o=10262):(bo=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(e.callbackNode=null,e.callbackPriority=0,YE(Pt,function(){return rp(),null})):(e.callbackNode=null,e.callbackPriority=0),Bc=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=Tt.T,Tt.T=null,c=Mt.p,Mt.p=2,d=Le,Le|=4;try{NE(e,n,r)}finally{Le=d,Mt.p=c,Tt.T=o}}rn=1,Bc?Eo=hT(y,e.containerInfo,bo,np,ip,VE,ap,rp,GE):(np(),ip(),ap())}function GE(e){if(rn!==0){var n=ea.onRecoverableError;n(e,{componentStack:null})}}function VE(){rn===3&&(rn=0,Gv(Ts,ea),rn=4)}function np(){if(rn===1){rn=0;var e=ea,n=Ts,r=ya,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=Tt.T,Tt.T=null;var c=Mt.p;Mt.p=2;var d=Le;Le|=4;try{jl=Gc=!1,Fv(n,e,r),r=gp;var y=Pg(e.containerInfo),A=r.focusedElem,F=r.selectionRange;if(y!==A&&A&&A.ownerDocument&&zg(A.ownerDocument.documentElement,A)){if(F!==null&&Uh(A)){var Z=F.start,rt=F.end;if(rt===void 0&&(rt=Z),"selectionStart"in A)A.selectionStart=Z,A.selectionEnd=Math.min(rt,A.value.length);else{var pt=A.ownerDocument||document,W=pt&&pt.defaultView||window;if(W.getSelection){var nt=W.getSelection(),Nt=A.textContent.length,qt=Math.min(F.start,Nt),ce=F.end===void 0?qt:Math.min(F.end,Nt);!nt.extend&&qt>ce&&(y=ce,ce=qt,qt=y);var j=Og(A,qt),k=Og(A,ce);if(j&&k&&(nt.rangeCount!==1||nt.anchorNode!==j.node||nt.anchorOffset!==j.offset||nt.focusNode!==k.node||nt.focusOffset!==k.offset)){var tt=pt.createRange();tt.setStart(j.node,j.offset),nt.removeAllRanges(),qt>ce?(nt.addRange(tt),nt.extend(k.node,k.offset)):(tt.setEnd(k.node,k.offset),nt.addRange(tt))}}}}for(pt=[],nt=A;nt=nt.parentNode;)nt.nodeType===1&&pt.push({element:nt,left:nt.scrollLeft,top:nt.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<pt.length;A++){var dt=pt[A];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}Po=!!_p,gp=_p=null}finally{Le=d,Mt.p=c,Tt.T=o}}e.current=n,rn=2}}function ip(){if(rn===2){rn=0;var e=ea,n=Ts,r=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||r){r=Tt.T,Tt.T=null;var o=Mt.p;Mt.p=2;var c=Le;Le|=4;try{Lv(e,n.alternate,n)}finally{Le=c,Mt.p=o,Tt.T=r}}rn=3}}function ap(){if(rn===4||rn===3){rn=0;var e=Eo;Eo=null,Fe();var n=ea,r=Ts,o=ya,c=jv,d=(o&335544064)===o?10262:10256;if((r.subtreeFlags&d)!==0||(r.flags&d)!==0?rn=5:(rn=0,Ts=ea=null,sx(n,n.pendingLanes)),d=n.pendingLanes,d===0&&(wr=null),lt(o),r=r.stateNode,Je&&typeof Je.onCommitFiberRoot=="function")try{Je.onCommitFiberRoot(Te,r,void 0,(r.current.flags&128)===128)}catch{}if(c!==null){r=Tt.T,d=Mt.p,Mt.p=2,Tt.T=null;try{for(var y=n.onRecoverableError,A=0;A<c.length;A++){var F=c[A];y(F.value,{componentStack:F.stack})}}finally{Tt.T=r,Mt.p=d}}if(c=To,y=bo,bo=null,c!==null&&(To=null,y===null&&(y=[]),e!==null))for(F=0;F<c.length;F++)r=(0,c[F])(y),r!==void 0&&e.finished.finally(r);(ya&3)!==0&&$c(),Sa(n),d=n.pendingLanes,(o&261930)!==0&&(d&42)!==0?n===Zc?Jl++:(Jl=0,Zc=n):(Jl=0,Zc=null),$l(0)}}function sx(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Ll(n)))}function $c(){return Eo!==null&&(Eo.skipTransition(),Eo=null),np(),ip(),ap(),rp()}function rp(){if(rn!==5)return!1;var e=ea,n=Jd;Jd=0;var r=lt(ya),o=Tt.T,c=Mt.p;try{Mt.p=32>r?32:r,Tt.T=null,r=$d,$d=null;var d=ea,y=ya;if(rn=0,Ts=ea=null,ya=0,(Le&6)!==0)throw Error(a(331));var A=Le;if(Le|=4,qv(d.current),Vv(d,d.current,y,r),Le=A,$l(0,!1),Je&&typeof Je.onPostCommitFiberRoot=="function")try{Je.onPostCommitFiberRoot(Te,d)}catch{}return!0}finally{Mt.p=c,Tt.T=o,sx(e,n)}}function ox(e,n,r){n=Bi(r,n),n=Md(e.stateNode,n,2),e=Sr(e,n,2),e!==null&&(rs(e,2),Sa(e))}function Ie(e,n,r){if(e.tag===3)ox(e,e,r);else for(;n!==null;){if(n.tag===3){ox(n,e,r);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(wr===null||!wr.has(o))){e=Bi(r,e),r=iv(2),o=Sr(n,r,2),o!==null&&(av(r,o,n,e),rs(o,2),Sa(o));break}}n=n.return}}function sp(e,n,r){var o=e.pingCache;if(o===null){o=e.pingCache=new zE;var c=new Set;o.set(n,c)}else c=o.get(n),c===void 0&&(c=new Set,o.set(n,c));c.has(r)||(Kd=!0,c.add(r),e=kE.bind(null,e,n,r),n.then(e,e))}function kE(e,n,r){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&r,e.warmLanes&=~r,Ye===e&&(Me&r)===r&&((cn===4||cn===3&&(Me&62914560)===Me&&300>q()-Yc)&&(Le&2)===0?Ro(e,0):qc|=r,Mo===Me&&(Mo=0)),Sa(e)}function lx(e,n){n===0&&(n=Yu()),e=ls(e,n),e!==null&&(rs(e,n),Sa(e))}function XE(e){var n=e.memoizedState,r=0;n!==null&&(r=n.retryLane),lx(e,r)}function qE(e,n){var r=0;switch(e.tag){case 31:case 13:var o=e.stateNode,c=e.memoizedState;c!==null&&(r=c.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(a(314))}o!==null&&o.delete(n),lx(e,r)}function YE(e,n){return Vt(e,n)}var wo=null,Do=null,op=!1,tf=!1,lp=!1,Ur=0;function Sa(e){e!==Do&&e.next===null&&(Do===null?wo=Do=e:Do=Do.next=e),tf=!0,op||(op=!0,jE())}function $l(e,n){if(!lp&&tf){lp=!0;do for(var r=!1,o=wo;o!==null;){if(e!==0){var c=o.pendingLanes;if(c===0)var d=0;else{var y=o.suspendedLanes,A=o.pingedLanes;d=(1<<31-Xn(42|e)+1)-1,d&=c&~(y&~A),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(r=!0,hx(o,d))}else d=Me,d=Ua(o,o===Ye?d:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(d&3)===0||cr(o,d)||(r=!0,hx(o,d));o=o.next}while(r);lp=!1}}function WE(){ux()}function ux(){tf=op=!1;var e=0;Ur!==0&&rT()&&(e=Ur);for(var n=q(),r=null,o=wo;o!==null;){var c=o.next,d=cx(o,n);d===0?(o.next=null,r===null?wo=c:r.next=c,c===null&&(Do=r)):(r=o,(e!==0||(d&3)!==0)&&(tf=!0)),o=c}rn!==0&&rn!==5||$l(e),Ur!==0&&(Ur=0)}function cx(e,n){for(var r=e.suspendedLanes,o=e.pingedLanes,c=e.expirationTimes,d=e.pendingLanes&-62914561;0<d;){var y=31-Xn(d),A=1<<y,F=c[y];F===-1?((A&r)===0||(A&o)!==0)&&(c[y]=hh(A,n)):F<=n&&(e.expiredLanes|=A),d&=~A}if(n=Ye,r=Me,r=Ua(e,e===n?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,r===0||e===n&&(Pe===2||Pe===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&_e(o),e.callbackNode=null,e.callbackPriority=0;if((r&3)===0||cr(e,r)){if(n=r&-r,n===e.callbackPriority)return n;switch(o!==null&&_e(o),lt(r)){case 2:case 8:r=yt;break;case 32:r=Pt;break;case 268435456:r=se;break;default:r=Pt}return o=fx.bind(null,e),r=Vt(r,o),e.callbackPriority=n,e.callbackNode=r,n}return o!==null&&o!==null&&_e(o),e.callbackPriority=2,e.callbackNode=null,2}function fx(e,n){if(rn!==0&&rn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var r=e.callbackNode;if($c()&&e.callbackNode!==r)return null;var o=Me;return o=Ua(e,e===Ye?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(Kv(e,o,n),cx(e,q()),e.callbackNode!=null&&e.callbackNode===r?fx.bind(null,e):null)}function hx(e,n){if($c())return null;Kv(e,n,!0)}function jE(){oT(function(){(Le&6)!==0?Vt(ht,WE):ux()})}function up(){if(Ur===0){var e=ps;e===0&&(e=is,is<<=1,(is&261888)===0&&(is=256)),Ur=e}return Ur}function dx(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ku(e)}function ZE(e,n,r,o,c){if(n==="submit"&&r&&r.stateNode===c){var d=dx((c[Lt]||null).action),y=o.submitter;y&&(n=(n=y[Lt]||null)?dx(n.formAction):y.getAttribute("formAction"),n!==null&&(d=n,y=null));var A=new tc("action","action",null,o,c);e.push({event:A,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Ur!==0){var F=new FormData(c,y);gd(r,{pending:!0,data:F,method:c.method,action:d},null,F)}}else typeof d=="function"&&(A.preventDefault(),F=new FormData(c,y),gd(r,{pending:!0,data:F,method:c.method,action:d},d,F))},currentTarget:c}]})}}for(var cp=0;cp<zh.length;cp++){var fp=zh[cp],KE=fp.toLowerCase(),QE=fp[0].toUpperCase()+fp.slice(1);Qi(KE,"on"+QE)}Qi(Fg,"onAnimationEnd"),Qi(Hg,"onAnimationIteration"),Qi(Gg,"onAnimationStart"),Qi("dblclick","onDoubleClick"),Qi("focusin","onFocus"),Qi("focusout","onBlur"),Qi(sE,"onTransitionRun"),Qi(oE,"onTransitionStart"),Qi(lE,"onTransitionCancel"),Qi(Vg,"onTransitionEnd"),En("onMouseEnter",["mouseout","mouseover"]),En("onMouseLeave",["mouseout","mouseover"]),En("onPointerEnter",["pointerout","pointerover"]),En("onPointerLeave",["pointerout","pointerover"]),mn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),mn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),mn("onBeforeInput",["compositionend","keypress","textInput","paste"]),mn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),mn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),mn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),JE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tu));function px(e,n){n=(n&4)!==0;for(var r=0;r<e.length;r++){var o=e[r],c=o.event;o=o.listeners;t:{var d=void 0;if(n)for(var y=o.length-1;0<=y;y--){var A=o[y],F=A.instance,Z=A.currentTarget;if(A=A.listener,F!==d&&c.isPropagationStopped())break t;d=A,c.currentTarget=Z;try{d(c)}catch(rt){ic(rt)}c.currentTarget=null,d=F}else for(y=0;y<o.length;y++){if(A=o[y],F=A.instance,Z=A.currentTarget,A=A.listener,F!==d&&c.isPropagationStopped())break t;d=A,c.currentTarget=Z;try{d(c)}catch(rt){ic(rt)}c.currentTarget=null,d=F}}}}function ye(e,n){var r=n[ae];r===void 0&&(r=n[ae]=new Set);var o=e+"__bubble";r.has(o)||(mx(n,e,2,!1),r.add(o))}function hp(e,n,r){var o=0;n&&(o|=4),mx(r,e,o,n)}var ef="_reactListening"+Math.random().toString(36).slice(2);function dp(e){if(!e[ef]){e[ef]=!0,fr.forEach(function(r){r!=="selectionchange"&&(JE.has(r)||hp(r,!1,e),hp(r,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[ef]||(n[ef]=!0,hp("selectionchange",!1,n))}}function mx(e,n,r,o){switch(ay(n)){case 2:var c=XT;break;case 8:c=qT;break;default:c=Lp}r=c.bind(null,n,r,e),c=void 0,!Sh||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),o?c!==void 0?e.addEventListener(n,r,{capture:!0,passive:c}):e.addEventListener(n,r,!0):c!==void 0?e.addEventListener(n,r,{passive:c}):e.addEventListener(n,r,!1)}function pp(e,n,r,o,c){var d=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var y=o.tag;if(y===3||y===4){var A=o.stateNode.containerInfo;if(A===c)break;if(y===4)for(y=o.return;y!==null;){var F=y.tag;if((F===3||F===4)&&y.stateNode.containerInfo===c)return;y=y.return}for(;A!==null;){if(y=jt(A),y===null)return;if(F=y.tag,F===5||F===6||F===26||F===27){o=d=y;continue t}A=A.parentNode}}o=o.return}mg(function(){var Z=d,rt=xh(r),pt=[];t:{var W=kg.get(e);if(W!==void 0){var nt=tc,Nt=e;switch(e){case"keypress":if(Ju(r)===0)break t;case"keydown":case"keyup":nt=PM;break;case"focusin":Nt="focus",nt=bh;break;case"focusout":Nt="blur",nt=bh;break;case"beforeblur":case"afterblur":nt=bh;break;case"click":if(r.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":nt=vg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":nt=TM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":nt=GM;break;case Fg:case Hg:case Gg:nt=RM;break;case Vg:nt=kM;break;case"scroll":case"scrollend":nt=MM;break;case"wheel":nt=qM;break;case"copy":case"cut":case"paste":nt=wM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":nt=yg;break;case"submit":nt=FM;break;case"toggle":case"beforetoggle":nt=WM}var qt=(n&4)!==0,ce=!qt&&(e==="scroll"||e==="scrollend"),j=qt?W!==null?W+"Capture":null:W;qt=[];for(var k=Z,tt;k!==null;){var dt=k;if(tt=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||tt===null||j===null||(dt=Ml(k,j),dt!=null&&qt.push(eu(k,dt,tt))),ce)break;k=k.return}0<qt.length&&(W=new nt(W,Nt,null,r,rt),pt.push({event:W,listeners:qt}))}}if((n&7)===0){t:{if(nt=e==="mouseover"||e==="pointerover",W=e==="mouseout"||e==="pointerout",nt&&r!==vh&&(Nt=r.relatedTarget||r.fromElement)&&(jt(Nt)||Nt[Jt]))break t;(W||nt)&&(Nt=rt.window===rt?rt:(nt=rt.ownerDocument)?nt.defaultView||nt.parentWindow:window,W?(nt=r.relatedTarget||r.toElement,W=Z,nt=nt?jt(nt):null,nt!==null&&(ce=u(nt),qt=nt.tag,nt!==ce||qt!==5&&qt!==27&&qt!==6)&&(nt=null)):(W=null,nt=Z),W!==nt&&(qt=vg,dt="onMouseLeave",j="onMouseEnter",k="mouse",(e==="pointerout"||e==="pointerover")&&(qt=yg,dt="onPointerLeave",j="onPointerEnter",k="pointer"),ce=W==null?Nt:Se(W),tt=nt==null?Nt:Se(nt),Nt=new qt(dt,k+"leave",W,r,rt),Nt.target=ce,Nt.relatedTarget=tt,dt=null,jt(rt)===Z&&(qt=new qt(j,k+"enter",nt,r,rt),qt.target=tt,qt.relatedTarget=ce,dt=qt),ce=dt,qt=W&&nt?B(W,nt,$E):null,W!==null&&_x(pt,Nt,W,qt,!1),nt!==null&&ce!==null&&_x(pt,ce,nt,qt,!0)))}t:{if(W=Z?Se(Z):window,nt=W.nodeName&&W.nodeName.toLowerCase(),nt==="select"||nt==="input"&&W.type==="file")var Gt=Cg;else if(Ag(W))if(wg)Gt=iE;else{Gt=eE;var Ee=tE}else nt=W.nodeName,!nt||nt.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?Z&&gh(Z.elementType)&&(Gt=Cg):Gt=nE;if(Gt&&(Gt=Gt(e,Z))){Rg(pt,Gt,r,rt);break t}Ee&&Ee(e,W,Z)}switch(Ee=Z?Se(Z):window,e){case"focusin":(Ag(Ee)||Ee.contentEditable==="true")&&(io=Ee,Nh=Z,Dl=null);break;case"focusout":Dl=Nh=io=null;break;case"mousedown":Lh=!0;break;case"contextmenu":case"mouseup":case"dragend":Lh=!1,Ig(pt,r,rt);break;case"selectionchange":if(rE)break;case"keydown":case"keyup":Ig(pt,r,rt)}var Zt;if(Rh)t:{switch(e){case"compositionstart":var ne="onCompositionStart";break t;case"compositionend":ne="onCompositionEnd";break t;case"compositionupdate":ne="onCompositionUpdate";break t}ne=void 0}else no?Tg(e,r)&&(ne="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(ne="onCompositionStart");ne&&(Sg&&r.locale!=="ko"&&(no||ne!=="onCompositionStart"?ne==="onCompositionEnd"&&no&&(Zt=_g()):(hr=rt,Mh="value"in hr?hr.value:hr.textContent,no=!0)),Ee=nf(Z,ne),0<Ee.length&&(ne=new xg(ne,e,null,r,rt),pt.push({event:ne,listeners:Ee}),Zt?ne.data=Zt:(Zt=bg(r),Zt!==null&&(ne.data=Zt)))),(Zt=ZM?KM(e,r):QM(e,r))&&(ne=nf(Z,"onBeforeInput"),0<ne.length&&(Ee=new xg("onBeforeInput","beforeinput",null,r,rt),pt.push({event:Ee,listeners:ne}),Ee.data=Zt)),ZE(pt,e,Z,r,rt)}px(pt,n)})}function eu(e,n,r){return{instance:e,listener:n,currentTarget:r}}function nf(e,n){for(var r=n+"Capture",o=[];e!==null;){var c=e,d=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||d===null||(c=Ml(e,r),c!=null&&o.unshift(eu(e,c,d)),c=Ml(e,n),c!=null&&o.push(eu(e,c,d))),e.tag===3)return o;e=e.return}return[]}function $E(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function _x(e,n,r,o,c){for(var d=n._reactName,y=[];r!==null&&r!==o;){var A=r,F=A.alternate,Z=A.stateNode;if(A=A.tag,F!==null&&F===o)break;A!==5&&A!==26&&A!==27||Z===null||(F=Z,c?(Z=Ml(r,d),Z!=null&&y.unshift(eu(r,Z,F))):c||(Z=Ml(r,d),Z!=null&&y.push(eu(r,Z,F)))),r=r.return}y.length!==0&&e.push({event:n,listeners:y})}var tT=/\r\n?/g,eT=/\u0000|\uFFFD/g;function gx(e){return(typeof e=="string"?e:""+e).replace(tT,`
`).replace(eT,"")}function vx(e,n){return n=gx(n),gx(e)===n}function Be(e,n,r,o,c,d){switch(r){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||$s(e,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&$s(e,""+o);else return;break;case"className":Zu(e,"class",o);break;case"tabIndex":Zu(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Zu(e,r,o);break;case"style":dg(e,o,d);return;case"data":if(n!=="object"){Zu(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||r!=="href")){e.removeAttribute(r);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(r);break}o=Ku(o),e.setAttribute(r,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(r==="formAction"?(n!=="input"&&Be(e,n,"name",c.name,c,null),Be(e,n,"formEncType",c.formEncType,c,null),Be(e,n,"formMethod",c.formMethod,c,null),Be(e,n,"formTarget",c.formTarget,c,null)):(Be(e,n,"encType",c.encType,c,null),Be(e,n,"method",c.method,c,null),Be(e,n,"target",c.target,c,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(r);break}o=Ku(o),e.setAttribute(r,o);break;case"onClick":o!=null&&(e.onclick=fa);return;case"onScroll":o!=null&&ye("scroll",e);return;case"onScrollEnd":o!=null&&ye("scrollend",e);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(a(61));if(r=o.__html,r!=null){if(c.children!=null)throw Error(a(60));(d!=null?d.__html:void 0)!==r&&(e.innerHTML=r)}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}r=Ku(o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(r,o):e.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(r,""):e.removeAttribute(r);break;case"capture":case"download":o===!0?e.setAttribute(r,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(r,o):e.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(r,o):e.removeAttribute(r);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(r):e.setAttribute(r,o);break;case"popover":ye("beforetoggle",e),ye("toggle",e),ju(e,"popover",o);break;case"xlinkActuate":La(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":La(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":La(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":La(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":La(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":La(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":La(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":La(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":La(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":ju(e,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")r=yM.get(r)||r,ju(e,r,o);else return}De=!0}function mp(e,n,r,o,c,d){switch(r){case"style":dg(e,o,d);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(a(61));if(r=o.__html,r!=null){if(c.children!=null)throw Error(a(60));(d!=null?d.__html:void 0)!==r&&(e.innerHTML=r)}}break;case"children":if(typeof o=="string")$s(e,o);else if(typeof o=="number"||typeof o=="bigint")$s(e,""+o);else return;break;case"onScroll":o!=null&&ye("scroll",e);return;case"onScrollEnd":o!=null&&ye("scrollend",e);return;case"onClick":o!=null&&(e.onclick=fa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!qe.hasOwnProperty(r))t:{if(r[0]==="o"&&r[1]==="n"&&(c=r.endsWith("Capture"),d=r.slice(2,c?r.length-7:void 0),n=e[Lt]||null,n=n!=null?n[r]:null,typeof n=="function"&&e.removeEventListener(d,n,c),typeof o=="function")){typeof n!="function"&&n!==null&&(r in e?e[r]=null:e.hasAttribute(r)&&e.removeAttribute(r)),e.addEventListener(d,o,c);break t}De=!0,r in e?e[r]=o:o===!0?e.setAttribute(r,""):ju(e,r,o)}return}De=!0}function Gn(e,n,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ye("error",e),ye("load",e);var o=!1,c=!1,d;for(d in r)if(r.hasOwnProperty(d)){var y=r[d];if(y!=null)switch(d){case"src":o=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,n));default:Be(e,n,d,y,r,null)}}c&&Be(e,n,"srcSet",r.srcSet,r,null),o&&Be(e,n,"src",r.src,r,null);return;case"input":ye("invalid",e);var A=d=y=c=null,F=null,Z=null;for(o in r)if(r.hasOwnProperty(o)){var rt=r[o];if(rt!=null)switch(o){case"name":c=rt;break;case"type":y=rt;break;case"checked":F=rt;break;case"defaultChecked":Z=rt;break;case"value":d=rt;break;case"defaultValue":A=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(a(137,n));break;default:Be(e,n,o,rt,r,null)}}ug(e,d,A,F,Z,y,c,!1);return;case"select":ye("invalid",e),o=y=d=null;for(c in r)if(r.hasOwnProperty(c)&&(A=r[c],A!=null))switch(c){case"value":d=A;break;case"defaultValue":y=A;break;case"multiple":o=A;default:Be(e,n,c,A,r,null)}n=d,r=y,e.multiple=!!o,n!=null?Js(e,!!o,n,!1):r!=null&&Js(e,!!o,r,!0);return;case"textarea":ye("invalid",e),d=c=o=null;for(y in r)if(r.hasOwnProperty(y)&&(A=r[y],A!=null))switch(y){case"value":o=A;break;case"defaultValue":c=A;break;case"children":d=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(a(91));break;default:Be(e,n,y,A,r,null)}fg(e,o,c,d);return;case"option":for(F in r)if(r.hasOwnProperty(F)&&(o=r[F],o!=null))switch(F){case"selected":e.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Be(e,n,F,o,r,null)}return;case"dialog":ye("beforetoggle",e),ye("toggle",e),ye("cancel",e),ye("close",e);break;case"iframe":case"object":ye("load",e);break;case"video":case"audio":for(o=0;o<tu.length;o++)ye(tu[o],e);break;case"image":ye("error",e),ye("load",e);break;case"details":ye("toggle",e);break;case"embed":case"source":case"link":ye("error",e),ye("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in r)if(r.hasOwnProperty(Z)&&(o=r[Z],o!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,n));default:Be(e,n,Z,o,r,null)}return;default:if(gh(n)){for(rt in r)r.hasOwnProperty(rt)&&(o=r[rt],o!==void 0&&mp(e,n,rt,o,r,void 0));return}}for(A in r)r.hasOwnProperty(A)&&(o=r[A],o!=null&&Be(e,n,A,o,r,null))}var nT={};function iT(e,n,r,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,d=null,y=null,A=null,F=null,Z=null,rt=null;for(nt in r){var pt=r[nt];if(r.hasOwnProperty(nt)&&pt!=null)switch(nt){case"checked":break;case"value":break;case"defaultValue":F=pt;default:o.hasOwnProperty(nt)||Be(e,n,nt,null,o,pt)}}for(var W in o){var nt=o[W];if(pt=r[W],o.hasOwnProperty(W)&&(nt!=null||pt!=null))switch(W){case"type":nt!==pt&&(De=!0),d=nt;break;case"name":nt!==pt&&(De=!0),c=nt;break;case"checked":nt!==pt&&(De=!0),Z=nt;break;case"defaultChecked":nt!==pt&&(De=!0),rt=nt;break;case"value":nt!==pt&&(De=!0),y=nt;break;case"defaultValue":nt!==pt&&(De=!0),A=nt;break;case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(a(137,n));break;default:nt!==pt&&Be(e,n,W,nt,o,pt)}}mh(e,y,A,F,Z,rt,d,c);return;case"select":nt=y=A=W=null;for(d in r)if(F=r[d],r.hasOwnProperty(d)&&F!=null)switch(d){case"value":break;case"multiple":nt=F;default:o.hasOwnProperty(d)||Be(e,n,d,null,o,F)}for(c in o)if(d=o[c],F=r[c],o.hasOwnProperty(c)&&(d!=null||F!=null))switch(c){case"value":d!==F&&(De=!0),W=d;break;case"defaultValue":d!==F&&(De=!0),A=d;break;case"multiple":d!==F&&(De=!0),y=d;default:d!==F&&Be(e,n,c,d,o,F)}n=A,r=y,o=nt,W!=null?Js(e,!!r,W,!1):!!o!=!!r&&(n!=null?Js(e,!!r,n,!0):Js(e,!!r,r?[]:"",!1));return;case"textarea":nt=W=null;for(A in r)if(c=r[A],r.hasOwnProperty(A)&&c!=null&&!o.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Be(e,n,A,null,o,c)}for(y in o)if(c=o[y],d=r[y],o.hasOwnProperty(y)&&(c!=null||d!=null))switch(y){case"value":c!==d&&(De=!0),W=c;break;case"defaultValue":c!==d&&(De=!0),nt=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(a(91));break;default:c!==d&&Be(e,n,y,c,o,d)}cg(e,W,nt);return;case"option":for(var Nt in r)if(W=r[Nt],r.hasOwnProperty(Nt)&&W!=null&&!o.hasOwnProperty(Nt))switch(Nt){case"selected":e.selected=!1;break;default:Be(e,n,Nt,null,o,W)}for(F in o)if(W=o[F],nt=r[F],o.hasOwnProperty(F)&&W!==nt&&(W!=null||nt!=null))switch(F){case"selected":W!==nt&&(De=!0),e.selected=W&&typeof W!="function"&&typeof W!="symbol";break;default:Be(e,n,F,W,o,nt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var qt in r)W=r[qt],r.hasOwnProperty(qt)&&W!=null&&!o.hasOwnProperty(qt)&&Be(e,n,qt,null,o,W);for(Z in o)if(W=o[Z],nt=r[Z],o.hasOwnProperty(Z)&&W!==nt&&(W!=null||nt!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(a(137,n));break;default:Be(e,n,Z,W,o,nt)}return;default:if(gh(n)){for(var ce in r)W=r[ce],r.hasOwnProperty(ce)&&W!==void 0&&!o.hasOwnProperty(ce)&&mp(e,n,ce,void 0,o,W);for(rt in o)W=o[rt],nt=r[rt],!o.hasOwnProperty(rt)||W===nt||W===void 0&&nt===void 0||mp(e,n,rt,W,o,nt);return}}for(var j in r)W=r[j],r.hasOwnProperty(j)&&W!=null&&!o.hasOwnProperty(j)&&Be(e,n,j,null,o,W);for(pt in o)W=o[pt],nt=r[pt],!o.hasOwnProperty(pt)||W===nt||W==null&&nt==null||Be(e,n,pt,W,o,nt)}function xx(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function aT(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,r=performance.getEntriesByType("resource"),o=0;o<r.length;o++){var c=r[o],d=c.transferSize,y=c.initiatorType,A=c.duration;if(d&&A&&xx(y)){for(y=0,A=c.responseEnd,o+=1;o<r.length;o++){var F=r[o],Z=F.startTime;if(Z>A)break;var rt=F.transferSize,pt=F.initiatorType;rt&&xx(pt)&&(F=F.responseEnd,y+=rt*(F<A?1:(A-Z)/(F-Z)))}if(--o,n+=8*(d+y)/(c.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var _p=null,gp=null;function nu(e){return e.nodeType===9?e:e.ownerDocument}function yx(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Sx(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Mx(e,n,r,o){return r=nu(r).createElement(e),r[Dt]=o,r[Lt]=n,Gn(r,e,n),$e(r),r}function vp(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var xp=null;function rT(){var e=window.event;return e&&e.type==="popstate"?e===xp?!1:(xp=e,!0):(xp=null,!1)}var yp=typeof setTimeout=="function"?setTimeout:void 0,sT=typeof clearTimeout=="function"?clearTimeout:void 0,Ex=typeof Promise=="function"?Promise:void 0,Tx=typeof requestAnimationFrame=="function"?requestAnimationFrame:yp,oT=typeof queueMicrotask=="function"?queueMicrotask:typeof Ex<"u"?function(e){return Ex.resolve(null).then(e).catch(lT)}:yp;function lT(e){setTimeout(function(){throw e})}function Nr(e){return e==="head"}function bx(e,n){var r=n,o=0;do{var c=r.nextSibling;if(e.removeChild(r),c&&c.nodeType===8)if(r=c.data,r==="/$"||r==="/&"){if(o===0){e.removeChild(c),Io(n);return}o--}else if(r==="$"||r==="$?"||r==="$~"||r==="$!"||r==="&")o++;else if(r==="html")Cp(e.ownerDocument.documentElement);else if(r==="head"){r=e.ownerDocument.head,Cp(r);for(var d=r.firstChild;d;){var y=d.nextSibling,A=d.nodeName;d[je]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&d.rel.toLowerCase()==="stylesheet"||r.removeChild(d),d=y}}else r==="body"&&Cp(e.ownerDocument.body);r=c}while(r);Io(n)}function Ax(e,n){var r=e;e=0;do{var o=r.nextSibling;if(r.nodeType===1?n?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(n?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),o&&o.nodeType===8)if(r=o.data,r==="/$"){if(e===0)break;e--}else r!=="$"&&r!=="$?"&&r!=="$~"&&r!=="$!"||e++;r=o}while(r)}function Rx(e,n,r){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,r!=null&&(e.style.viewTransitionClass=r),r=getComputedStyle(e),r.display==="inline"){if(n=e.getClientRects(),n.length===1)var o=1;else for(var c=o=0;c<n.length;c++){var d=n[c];0<d.width&&0<d.height&&o++}o===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+r.paddingTop,e.marginBottom="-"+r.paddingBottom)}}function Cx(e,n){e=e.style,n=n.style;var r=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=r==null||typeof r=="boolean"?"":(""+r).trim(),r=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=r==null||typeof r=="boolean"?"":(""+r).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(r=n.display,e.display=r==null||typeof r=="boolean"?"":r,r=n.margin,r!=null?e.margin=r:(r=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=r==null||typeof r=="boolean"?"":r,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function uT(e,n,r){return r=r.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=r.innerHeight&&e.left<=r.innerWidth}}function Sp(e){var n=e.getBoundingClientRect(),r=getComputedStyle(e);return uT(n,r,e)}function cT(e){return e.documentElement.clientHeight}function fT(e){this.addEventListener("load",e),this.addEventListener("error",e)}function hT(e,n,r,o,c,d,y,A,F){var Z=n.nodeType===9?n:n.ownerDocument;try{var rt=Z.startViewTransition({update:function(){var W=Z.defaultView,nt=W.navigation&&W.navigation.transition,Nt=Z.fonts.status;o();var qt=[];if(Nt==="loaded"&&(cT(Z),Z.fonts.status==="loading"&&qt.push(Z.fonts.ready)),Nt=qt.length,e!==null)for(var ce=e.suspenseyImages,j=0,k=0;k<ce.length;k++){var tt=ce[k];if(!tt.complete){var dt=tt.getBoundingClientRect();if(0<dt.bottom&&0<dt.right&&dt.top<W.innerHeight&&dt.left<W.innerWidth){if(j+=Zx(tt),j>sf){qt.length=Nt;break}tt=new Promise(fT.bind(tt)),qt.push(tt)}}}if(0<qt.length)return W=Promise.race([Promise.all(qt),new Promise(function(Gt){return setTimeout(Gt,500)})]).then(c,c),(nt?Promise.allSettled([nt.finished,W]):W).then(d,d);if(c(),nt)return nt.finished.then(d,d);d()},types:r});Z.__reactViewTransition=rt;var pt=[];return rt.ready.then(function(){for(var W=Z.documentElement.getAnimations({subtree:!0}),nt=0;nt<W.length;nt++){var Nt=W[nt],qt=Nt.effect,ce=qt.pseudoElement;if(ce!=null&&ce.startsWith("::view-transition")){pt.push(Nt),Nt=qt.getKeyframes();for(var j=ce=void 0,k=!0,tt=0;tt<Nt.length;tt++){var dt=Nt[tt],Gt=dt.width;if(ce===void 0)ce=Gt;else if(ce!==Gt){k=!1;break}if(Gt=dt.height,j===void 0)j=Gt;else if(j!==Gt){k=!1;break}delete dt.width,delete dt.height,dt.transform==="none"&&delete dt.transform}k&&ce!==void 0&&j!==void 0&&(qt.setKeyframes(Nt),k=getComputedStyle(qt.target,qt.pseudoElement),k.width!==ce||k.height!==j)&&(k=Nt[0],k.width=ce,k.height=j,k=Nt[Nt.length-1],k.width=ce,k.height=j,qt.setKeyframes(Nt))}}y()},function(W){Z.__reactViewTransition===rt&&(Z.__reactViewTransition=null);try{if(typeof W=="object"&&W!==null)switch(W.name){case"InvalidStateError":(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null)}W!==null&&F(W)}finally{o(),c(),y()}}),rt.finished.finally(function(){for(var W=0;W<pt.length;W++)pt[W].cancel();Z.__reactViewTransition===rt&&(Z.__reactViewTransition=null),A()}),rt}catch{return o(),c(),y(),null}}function bs(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}bs.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:L({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},bs.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,r=e.getAnimations({subtree:!0}),o=[],c=0;c<r.length;c++){var d=r[c].effect;d!==null&&d.target===e&&d.pseudoElement===n&&o.push(r[c])}return o},bs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function wx(e){return{name:e,group:new bs("group",e),imagePair:new bs("image-pair",e),old:new bs("old",e),new:new bs("new",e)}}function bi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}bi.prototype.addEventListener=function(e,n,r){var o=null,c=null;if(!(r!=null&&typeof r!="boolean"&&(o=r.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var d=this._eventListeners;if(Ux(d,e,n,r)===-1){var y=this,A=n;r!=null&&typeof r!="boolean"&&r.once===!0&&(A=function(F){y.removeEventListener(e,n,r),typeof n=="function"?n.call(this,F):n.handleEvent(F)}),o!==null&&(c=y.removeEventListener.bind(y,e,n,r),o.addEventListener("abort",c,{once:!0}),c=o.removeEventListener.bind(o,"abort",c)),o=Uo(r),d.push({type:e,listener:n,optionsOrUseCapture:r,attachedListener:A,cleanup:c}),g(this._fragmentFiber.child,!1,dT,e,A,o)}this._eventListeners=d}};function dT(e,n,r,o){return S(e).addEventListener(n,r,o),!1}bi.prototype.removeEventListener=function(e,n,r){var o=this._eventListeners;if(o!==null&&(n=Ux(o,e,n,r),n!==-1)){var c=o[n];r=c.attachedListener;var d=c.cleanup;c=Uo(c.optionsOrUseCapture),g(this._fragmentFiber.child,!1,pT,e,r,c),o.splice(n,1),d!==null&&d()}};function pT(e,n,r,o){return S(e).removeEventListener(n,r,o),!1}function Uo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Dx(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Ux(e,n,r,o){if(e.length===0)return-1;o=Dx(o);for(var c=0;c<e.length;c++){var d=e[c];if(d.type===n&&d.listener===r&&Dx(d.optionsOrUseCapture)===o)return c}return-1}bi.prototype.dispatchEvent=function(e){var n=v(this._fragmentFiber);if(n===null)return!0;n=S(n);var r=this._eventListeners;if(r!==null&&0<r.length||!e.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(r)for(var c=0;c<r.length;c++){var d=r[c];o.addEventListener(d.type,d.attachedListener,Uo(d.optionsOrUseCapture))}if(n.appendChild(o),e=o.dispatchEvent(e),r)for(c=0;c<r.length;c++)d=r[c],o.removeEventListener(d.type,d.attachedListener,Uo(d.optionsOrUseCapture));return n.removeChild(o),e}return n.dispatchEvent(e)},bi.prototype.focus=function(e){g(this._fragmentFiber.child,!0,Nx,e,void 0,void 0)};function Nx(e,n){return e.tag===6?!1:(e=S(e),AT(e,n))}bi.prototype.focusLast=function(e){var n=[];g(this._fragmentFiber.child,!0,Mp,n,void 0,void 0);for(var r=n.length-1;0<=r&&!Nx(n[r],e);r--);};function Mp(e,n){return n.push(e),!1}bi.prototype.blur=function(){var e=v(this._fragmentFiber);e!==null&&(e=S(e),e=nu(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,mT,e,void 0,void 0))};function mT(e,n){return e.tag===6?!1:(e=S(e),e===n||e.contains(n)?(n.blur(),!0):!1)}bi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,_T,e,void 0,void 0)};function _T(e,n){return e.tag===6||(e=S(e),n.observe(e)),!1}bi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),g(this._fragmentFiber.child,!1,gT,e,void 0,void 0);for(var r=n=0;r<na.length;r++){var o=na[r];o.fragmentInstance===this&&o.observer===e?e.unobserve(o.instance):na[n++]=o}na.length=n}};function gT(e,n){return e.tag===6||(e=S(e),n.unobserve(e)),!1}var na=[],Ep=!1;function vT(e,n,r){na.push({fragmentInstance:e,observer:n,instance:r}),Ep||(Ep=!0,RT(function(){Ep=!1;var o=na;na=[];for(var c=0;c<o.length;c++){var d=o[c];d.observer.unobserve(d.instance)}}))}bi.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,xT,e,void 0,void 0),e};function xT(e,n){if(e.tag===6){e=e.stateNode;var r=e.ownerDocument.createRange();r.selectNodeContents(e),n.push.apply(n,r.getClientRects())}else e=S(e),n.push.apply(n,e.getClientRects());return!1}bi.prototype.getRootNode=function(e){var n=v(this._fragmentFiber);return n===null?this:S(n).getRootNode(e)},bi.prototype.compareDocumentPosition=function(e){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var r=[];g(this._fragmentFiber.child,!1,Mp,r,void 0,void 0);var o=S(n);if(r.length===0){if(r=o,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(r=n)}n=this._fragmentFiber;var c=o=r.compareDocumentPosition(e);return r===e?c=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(r=T(n)[1],r===null?c=Node.DOCUMENT_POSITION_PRECEDING:(e=S(r).compareDocumentPosition(e),c=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(r[0]),c=S(r[r.length-1]);var d=M(this._fragmentFiber)?n.parentElement:o;if(d==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=d.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,d=d.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var y=n.compareDocumentPosition(e),A=c.compareDocumentPosition(e),F=y&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=o&&d&&y&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===e||d&&c===e||F||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===e||!d&&c===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:y,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||yT(n,this._fragmentFiber,r[0],r[r.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function yT(e,n,r,o,c){var d=jt(c);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(r=!!d)t:{for(;d!==null;){if(d.tag===7&&(d===n||d.alternate===n)){r=!0;break t}d=d.return}r=!1}return r}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(d===null)return d=c.ownerDocument,c===d||c===d.documentElement||c===d.body;t:{for(d=n,n=v(n);d!==null;){if(!(d.tag!==5&&d.tag!==3&&d.tag!==27||d!==n&&d.alternate!==n)){d=!0;break t}d=d.return}d=!1}return d}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!d)&&!(n=d===r)&&(n=B(r,d,P),n===null?n=!1:(g(n,!0,O,d,r),d=x,x=null,n=d!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!d)&&!(n=d===o)&&(n=B(o,d,P),n===null?n=!1:(g(n,!0,D,d,o),d=x,N=x=null,n=d!==null)),n):!1}function Lx(e,n){var r=e.ownerDocument.createRange();r.selectNodeContents(e),e=r.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}bi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(a(566));var n=[];g(this._fragmentFiber.child,!1,Mp,n,void 0,void 0);var r=e!==!1;if(n.length===0){var o=T(this._fragmentFiber);if(o=r?o[1]||o[0]||v(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){e=S(o),Lx(e,r);return}if(o=S(o),o.nodeType!==9){if(o.nodeType===11){r="host"in o?o.host:null,r!==null&&r.scrollIntoView(e);return}o.scrollIntoView(e)}}for(o=r?n.length-1:0;o!==(r?-1:n.length);){var c=n[o];c.tag===6?(c=S(c),Lx(c,r)):S(c).scrollIntoView(e),o+=r?-1:1}};function ST(e,n){return e=S(e),Ox(e,n),!1}function Ox(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function zx(e,n){var r=n._eventListeners;if(r!==null)for(var o=0;o<r.length;o++){var c=r[o];e.addEventListener(c.type,c.attachedListener,Uo(c.optionsOrUseCapture))}e.nodeType!==3&&(r=n._observers,r!==null&&r.forEach(function(d){for(var y=0,A=0;A<na.length;A++){var F=na[A];(F.fragmentInstance!==n||F.observer!==d||F.instance!==e)&&(na[y++]=F)}na.length=y,d.observe(e)}),Ox(e,n))}function MT(e,n){var r=n._eventListeners;if(r!==null)for(var o=0;o<r.length;o++){var c=r[o];e.removeEventListener(c.type,c.attachedListener,Uo(c.optionsOrUseCapture))}e.nodeType!==3&&(r=n._observers,r!==null&&r.forEach(function(d){typeof d.rootMargin=="string"?vT(n,d,e):d.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Tp(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var r=n;switch(n=n.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":Tp(r),ve(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}e.removeChild(r)}}function ET(e,n,r,o){for(;e.nodeType===1;){var c=r;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[je])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(d=e.getAttribute("rel"),d==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(d!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(d=e.getAttribute("src"),(d!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&d&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var d=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===d)return e}else return e;if(e=ki(e.nextSibling),e===null)break}return null}function TT(e,n,r){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!r||(e=ki(e.nextSibling),e===null))return null;return e}function Px(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ki(e.nextSibling),e===null))return null;return e}function bp(e){return e.data==="$?"||e.data==="$~"}function Ap(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function bT(e,n){var r=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||r.readyState!=="loading")n();else{var o=function(){n(),r.removeEventListener("DOMContentLoaded",o)};r.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function ki(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Rp=null;function Ix(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"||r==="/&"){if(n===0)return ki(e.nextSibling);n--}else r!=="$"&&r!=="$!"&&r!=="$?"&&r!=="$~"&&r!=="&"||n++}e=e.nextSibling}return null}function Bx(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"||r==="$~"||r==="&"){if(n===0)return e;n--}else r!=="/$"&&r!=="/&"||n++}e=e.previousSibling}return null}function AT(e,n){function r(){o=!0}if(e.ownerDocument.activeElement===e)return!0;var o=!1;try{e.ownerDocument.addEventListener("focus",r,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",r,!0)}return o}function RT(e){Tx(function(){Tx(function(n){return e(n)})})}function Fx(e,n,r){switch(n=nu(r),e){case"html":if(e=n.documentElement,!e)throw Error(a(452));return e;case"head":if(e=n.head,!e)throw Error(a(453));return e;case"body":if(e=n.body,!e)throw Error(a(454));return e;default:throw Error(a(451))}}function Hx(e,n,r){for(var o in r){var c=r[o];r.hasOwnProperty(o)&&c!=null&&Be(e,n,o,null,nT,c)}r.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===fa&&(e.onclick=null),ve(e)}function Cp(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);ve(e)}var Xi=new Map,Gx=new Set;function iu(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ya=Mt.d;Mt.d={f:CT,r:wT,D:DT,C:UT,L:NT,m:LT,X:zT,S:OT,M:PT};function CT(){var e=Ya.f(),n=Kc();return e||n}function wT(e){var n=en(e);n!==null&&n.tag===5&&n.type==="form"?k0(n):Ya.r(e)}var No=typeof document>"u"?null:document;function Vx(e,n,r){var o=No;if(o&&typeof n=="string"&&n){var c=Pi(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof r=="string"&&(c+='[crossorigin="'+r+'"]'),Gx.has(c)||(Gx.add(c),e={rel:e,crossOrigin:r,href:n},o.querySelector(c)===null&&(n=o.createElement("link"),Gn(n,"link",e),$e(n),o.head.appendChild(n)))}}function DT(e){Ya.D(e),Vx("dns-prefetch",e,null)}function UT(e,n){Ya.C(e,n),Vx("preconnect",e,n)}function NT(e,n,r){Ya.L(e,n,r);var o=No;if(o&&e&&n){var c='link[rel="preload"][as="'+Pi(n)+'"]';n==="image"&&r&&r.imageSrcSet?(c+='[imagesrcset="'+Pi(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(c+='[imagesizes="'+Pi(r.imageSizes)+'"]')):c+='[href="'+Pi(e)+'"]';var d=c;switch(n){case"style":d=Lo(e);break;case"script":d=Oo(e)}if(!(Xi.has(d)||(e=L({rel:"preload",href:n==="image"&&r&&r.imageSrcSet?void 0:e,as:n},r),Xi.set(d,e),o.querySelector(c)!==null||n==="style"&&o.querySelector(au(d))||n==="script"&&o.querySelector(ru(d))))){var y=o.createElement("link");Gn(y,"link",e),n==="style"&&(y[Xe]=!0,y.onload=y.onerror=function(){qn(y)}),$e(y),o.head.appendChild(y)}}}function LT(e,n){Ya.m(e,n);var r=No;if(r&&e){var o=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Pi(o)+'"][href="'+Pi(e)+'"]',d=c;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=Oo(e)}if(!Xi.has(d)&&(e=L({rel:"modulepreload",href:e},n),Xi.set(d,e),r.querySelector(c)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(ru(d)))return}o=r.createElement("link"),Gn(o,"link",e),$e(o),r.head.appendChild(o)}}}function OT(e,n,r){Ya.S(e,n,r);var o=No;if(o&&e){var c=wn(o).hoistableStyles,d=Lo(e);n=n||"default";var y=c.get(d);if(!y){var A={loading:0,preload:null};if(y=o.querySelector(au(d)))A.loading=5;else{e=L({rel:"stylesheet",href:e,"data-precedence":n},r),(r=Xi.get(d))&&wp(e,r);var F=y=o.createElement("link");$e(F),Gn(F,"link",e),F._p=new Promise(function(Z,rt){F.onload=Z,F.onerror=rt}),F.addEventListener("load",function(){A.loading|=1}),F.addEventListener("error",function(){A.loading|=2}),A.loading|=4,af(y,n,o)}y={type:"stylesheet",instance:y,count:1,state:A},c.set(d,y)}}}function zT(e,n){Ya.X(e,n);var r=No;if(r&&e){var o=wn(r).hoistableScripts,c=Oo(e),d=o.get(c);d||(d=r.querySelector(ru(c)),d||(e=L({src:e,async:!0},n),(n=Xi.get(c))&&Dp(e,n),d=r.createElement("script"),$e(d),Gn(d,"link",e),r.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(c,d))}}function PT(e,n){Ya.M(e,n);var r=No;if(r&&e){var o=wn(r).hoistableScripts,c=Oo(e),d=o.get(c);d||(d=r.querySelector(ru(c)),d||(e=L({src:e,async:!0,type:"module"},n),(n=Xi.get(c))&&Dp(e,n),d=r.createElement("script"),$e(d),Gn(d,"link",e),r.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(c,d))}}function kx(e,n,r,o){var c=(c=z.current)?iu(c):null;if(!c)throw Error(a(446));switch(e){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(r=Lo(r.href),n=wn(c).hoistableStyles,o=n.get(r),o||(o={type:"style",instance:null,count:0,state:null},n.set(r,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){e=Lo(r.href);var d=wn(c).hoistableStyles,y=d.get(e);if(y||(c=c.ownerDocument||c,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(e,y),(d=c.querySelector(au(e)))?d._p||(y.instance=d,y.state.loading=5):(d=Xi.get(e),d||(d={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},Xi.set(e,d)),IT(c,e,d,y.state))),n&&o===null)throw Error(a(528,""));return y}if(n&&o!==null)throw Error(a(529,""));return null;case"script":return n=r.async,r=r.src,typeof r=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(r=Oo(r),n=wn(c).hoistableScripts,o=n.get(r),o||(o={type:"script",instance:null,count:0,state:null},n.set(r,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,e))}}function Lo(e){return'href="'+Pi(e)+'"'}function au(e){return'link[rel="stylesheet"]['+e+"]"}function Xx(e){return L({},e,{"data-precedence":e.precedence,precedence:null})}function IT(e,n,r,o){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Xe]!==!0){o.loading=1;return}}else n=e.createElement("link"),n[Xe]=!0,n.onload=n.onerror=qn.bind(null,n),Gn(n,"link",r),$e(n),e.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function Oo(e){return'[src="'+Pi(e)+'"]'}function ru(e){return"script[async]"+e}function qx(e,n,r){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+Pi(r.href)+'"]');if(o)return n.instance=o,$e(o),o;var c=L({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),$e(o),Gn(o,"style",c),af(o,r.precedence,e),n.instance=o;case"stylesheet":c=Lo(r.href);var d=e.querySelector(au(c));if(d)return n.state.loading|=4,n.instance=d,$e(d),d;o=Xx(r),(c=Xi.get(c))&&wp(o,c),d=(e.ownerDocument||e).createElement("link"),$e(d);var y=d;return y._p=new Promise(function(A,F){y.onload=A,y.onerror=F}),Gn(d,"link",o),n.state.loading|=4,af(d,r.precedence,e),n.instance=d;case"script":return d=Oo(r.src),(c=e.querySelector(ru(d)))?(n.instance=c,$e(c),c):(o=r,(c=Xi.get(d))&&(o=L({},r),Dp(o,c)),e=e.ownerDocument||e,c=e.createElement("script"),$e(c),Gn(c,"link",o),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(a(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,af(o,r.precedence,e));return n.instance}function af(e,n,r){for(var o=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=o.length?o[o.length-1]:null,d=c,y=0;y<o.length;y++){var A=o[y];if(A.dataset.precedence===n)d=A;else if(d!==c)break}d?d.parentNode.insertBefore(e,d.nextSibling):(n=r.nodeType===9?r.head:r,n.insertBefore(e,n.firstChild))}function wp(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Dp(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var rf=null;function Yx(e,n,r){if(rf===null){var o=new Map,c=rf=new Map;c.set(r,o)}else c=rf,o=c.get(r),o||(o=new Map,c.set(r,o));if(o.has(e))return o;for(o.set(e,null),r=r.getElementsByTagName(e),c=0;c<r.length;c++){var d=r[c];if(!(d[je]||d[Dt]||e==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var y=d.getAttribute(n)||"";y=e+y;var A=o.get(y);A?A.push(d):o.set(y,[d])}}return o}function Up(e,n,r){e=e.ownerDocument||e,e.head.insertBefore(r,n==="title"?e.querySelector("head > title"):null)}function BT(e,n,r){if(r===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Wx(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function jx(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Zx(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Kx(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=Zx(n),e.suspenseyImages.push(n)),e=GT.bind(e),n.decode().then(e,e))}function FT(e,n,r,o){if(r.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var c=Lo(o.href),d=n.querySelector(au(c));if(d){n=d._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=su.bind(e),n.then(e,e)),r.state.loading|=4,r.instance=d,$e(d);return}d=n.ownerDocument||n,o=Xx(o),(c=Xi.get(c))&&wp(o,c),d=d.createElement("link"),$e(d);var y=d;y._p=new Promise(function(A,F){y.onload=A,y.onerror=F}),Gn(d,"link",o),r.instance=d}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(r,n),(n=r.state.preload)&&(r.state.loading&3)===0&&(e.count++,r=su.bind(e),n.addEventListener("load",r),n.addEventListener("error",r))}}var sf=0;function HT(e,n){return e.stylesheets&&e.count===0&&lf(e,e.stylesheets),0<e.count||0<e.imgCount?function(r){var o=setTimeout(function(){if(e.stylesheets&&lf(e,e.stylesheets),e.unsuspend){var d=e.unsuspend;e.unsuspend=null,d()}},6e4+n);0<e.imgBytes&&sf===0&&(sf=62500*aT());var c=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&lf(e,e.stylesheets),e.unsuspend)){var d=e.unsuspend;e.unsuspend=null,d()}},(e.imgBytes>sf?50:800)+n);return e.unsuspend=r,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(c)}}:null}function Qx(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)lf(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function su(){this.count--,Qx(this)}function GT(){this.imgCount--,Qx(this)}var of=null;function lf(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,of=new Map,n.forEach(VT,e),of=null,su.call(e))}function VT(e,n){if(!(n.state.loading&4)){var r=of.get(e);if(r)var o=r.get(null);else{r=new Map,of.set(e,r);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<c.length;d++){var y=c[d];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(r.set(y.dataset.precedence,y),o=y)}o&&r.set(null,o)}c=n.instance,y=c.getAttribute("data-precedence"),d=r.get(y)||o,d===o&&r.set(null,c),r.set(y,c),this.count++,o=su.bind(this),c.addEventListener("load",o),c.addEventListener("error",o),d?d.parentNode.insertBefore(c,d.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var zo={$$typeof:ut,Provider:null,Consumer:null,_currentValue:$t,_currentValue2:$t,_threadCount:0};function kT(e,n,r,o,c,d,y,A,F){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Sl(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Sl(0),this.hiddenUpdates=Sl(null),this.identifierPrefix=o,this.onUncaughtError=c,this.onCaughtError=d,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.transitionTypes=null,this.incompleteTransitions=new Map}function Jx(e,n,r,o,c,d,y,A,F,Z,rt,pt){return e=new kT(e,n,r,y,F,Z,rt,pt,A),n=1,d===!0&&(n|=24),d=ai(3,null,null,n),e.current=d,d.stateNode=e,n=Yh(),n.refCount++,e.pooledCache=n,n.refCount++,d.memoizedState={element:o,isDehydrated:r,cache:n},Kh(d),e}function $x(e){return e?(e=so,e):so}function ty(e,n,r,o,c,d){c=$x(c),o.context===null?o.context=c:o.pendingContext=c,o=yr(n),o.payload={element:r},d=d===void 0?null:d,d!==null&&(o.callback=d),r=Sr(e,o,n),r!==null&&(li(r,e,n),Il(r,e,n))}function ey(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<n?r:n}}function Np(e,n){ey(e,n),(e=e.alternate)&&ey(e,n)}function ny(e){if(e.tag===13||e.tag===31){var n=ls(e,67108864);n!==null&&li(n,e,67108864),Np(e,67108864)}}function iy(e){if(e.tag===13||e.tag===31){var n=Ti();n=ot(n);var r=ls(e,n);r!==null&&li(r,e,n),Np(e,n)}}var Po=!0;function XT(e,n,r,o){var c=Tt.T;Tt.T=null;var d=Mt.p;try{Mt.p=2,Lp(e,n,r,o)}finally{Mt.p=d,Tt.T=c}}function qT(e,n,r,o){var c=Tt.T;Tt.T=null;var d=Mt.p;try{Mt.p=8,Lp(e,n,r,o)}finally{Mt.p=d,Tt.T=c}}function Lp(e,n,r,o){if(Po){var c=Op(o);if(c===null)pp(e,n,o,uf,r),ry(e,o);else if(WT(c,e,n,r,o))o.stopPropagation();else if(ry(e,o),n&4&&-1<YT.indexOf(e)){for(;c!==null;){var d=en(c);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var y=ca(d.pendingLanes);if(y!==0){var A=d;for(A.pendingLanes|=2,A.entangledLanes|=2;y;){var F=1<<31-Xn(y);A.entanglements[1]|=F,y&=~F}Sa(d),(Le&6)===0&&(Wc=q()+500,$l(0))}}break;case 31:case 13:A=ls(d,2),A!==null&&li(A,d,2),Kc(),Np(d,2)}if(d=Op(o),d===null&&pp(e,n,o,uf,r),d===c)break;c=d}c!==null&&o.stopPropagation()}else pp(e,n,o,null,r)}}function Op(e){return e=xh(e),zp(e)}var uf=null;function zp(e){if(uf=null,e=jt(e),e!==null){var n=u(e);if(n===null)e=null;else{var r=n.tag;if(r===13){if(e=f(n),e!==null)return e;e=null}else if(r===31){if(e=h(n),e!==null)return e;e=null}else if(r===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return uf=e,null}function ay(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ft()){case ht:return 2;case yt:return 8;case Pt:case Ht:return 32;case se:return 268435456;default:return 32}default:return 32}}var Pp=!1,Lr=null,Or=null,zr=null,ou=new Map,lu=new Map,Pr=[],YT="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ry(e,n){switch(e){case"focusin":case"focusout":Lr=null;break;case"dragenter":case"dragleave":Or=null;break;case"mouseover":case"mouseout":zr=null;break;case"pointerover":case"pointerout":ou.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":lu.delete(n.pointerId)}}function uu(e,n,r,o,c,d){return e===null||e.nativeEvent!==d?(e={blockedOn:n,domEventName:r,eventSystemFlags:o,nativeEvent:d,targetContainers:[c]},n!==null&&(n=en(n),n!==null&&ny(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function WT(e,n,r,o,c){switch(n){case"focusin":return Lr=uu(Lr,e,n,r,o,c),!0;case"dragenter":return Or=uu(Or,e,n,r,o,c),!0;case"mouseover":return zr=uu(zr,e,n,r,o,c),!0;case"pointerover":var d=c.pointerId;return ou.set(d,uu(ou.get(d)||null,e,n,r,o,c)),!0;case"gotpointercapture":return d=c.pointerId,lu.set(d,uu(lu.get(d)||null,e,n,r,o,c)),!0}return!1}function sy(e){var n=jt(e.target);if(n!==null){var r=u(n);if(r!==null){if(n=r.tag,n===13){if(n=f(r),n!==null){e.blockedOn=n,At(e.priority,function(){iy(r)});return}}else if(n===31){if(n=h(r),n!==null){e.blockedOn=n,At(e.priority,function(){iy(r)});return}}else if(n===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function cf(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var r=Op(e.nativeEvent);if(r===null){r=e.nativeEvent;var o=new r.constructor(r.type,r);vh=o,r.target.dispatchEvent(o),vh=null}else return n=en(r),n!==null&&ny(n),e.blockedOn=r,!1;n.shift()}return!0}function oy(e,n,r){cf(e)&&r.delete(n)}function jT(){Pp=!1,Lr!==null&&cf(Lr)&&(Lr=null),Or!==null&&cf(Or)&&(Or=null),zr!==null&&cf(zr)&&(zr=null),ou.forEach(oy),lu.forEach(oy)}function ff(e,n){e.blockedOn===n&&(e.blockedOn=null,Pp||(Pp=!0,l.unstable_scheduleCallback(l.unstable_NormalPriority,jT)))}var hf=null;function ly(e){hf!==e&&(hf=e,l.unstable_scheduleCallback(l.unstable_NormalPriority,function(){hf===e&&(hf=null);for(var n=0;n<e.length;n+=3){var r=e[n],o=e[n+1],c=e[n+2];if(typeof o!="function"){if(zp(o||r)===null)continue;break}var d=en(r);d!==null&&(e.splice(n,3),n-=3,gd(d,{pending:!0,data:c,method:r.method,action:o},o,c))}}))}function Io(e){function n(F){return ff(F,e)}Lr!==null&&ff(Lr,e),Or!==null&&ff(Or,e),zr!==null&&ff(zr,e),ou.forEach(n),lu.forEach(n);for(var r=0;r<Pr.length;r++){var o=Pr[r];o.blockedOn===e&&(o.blockedOn=null)}for(;0<Pr.length&&(r=Pr[0],r.blockedOn===null);)sy(r),r.blockedOn===null&&Pr.shift();if(r=(e.ownerDocument||e).$$reactFormReplay,r!=null)for(o=0;o<r.length;o+=3){var c=r[o],d=r[o+1],y=c[Lt]||null;if(typeof d=="function")y||ly(r);else if(y){var A=null;if(d&&d.hasAttribute("formAction")){if(c=d,y=d[Lt]||null)A=y.formAction;else if(zp(c)!==null)continue}else A=y.action;typeof A=="function"?r[o+1]=A:(r.splice(o,3),o-=3),ly(r)}}}function uy(){function e(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(y){return c=y})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),o||setTimeout(r,20)}function r(){if(!o&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,c=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(r,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Ip(e){this._internalRoot=e}df.prototype.render=Ip.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(a(409));var r=n.current,o=Ti();ty(r,o,e,n,null,null)},df.prototype.unmount=Ip.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;ty(e.current,2,null,e,null,null),Kc(),n[Jt]=null}};function df(e){this._internalRoot=e}df.prototype.unstable_scheduleHydration=function(e){if(e){var n=J();e={blockedOn:null,target:e,priority:n};for(var r=0;r<Pr.length&&n!==0&&n<Pr[r].priority;r++);Pr.splice(r,0,e),r===0&&sy(e)}};var cy=t.version;if(cy!=="19.3.1")throw Error(a(527,cy,"19.3.1"));Mt.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=m(n),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var ZT={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Tt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var pf=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!pf.isDisabled&&pf.supportsFiber)try{Te=pf.inject(ZT),Je=pf}catch{}}return fu.createRoot=function(e,n){if(!s(e))throw Error(a(299));var r=!1,o="",c=$0,d=tv,y=ev;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(y=n.onRecoverableError)),n=Jx(e,1,!1,null,null,r,o,null,c,d,y,uy),e[Jt]=n.current,dp(e),new Ip(n)},fu.hydrateRoot=function(e,n,r){if(!s(e))throw Error(a(299));var o=!1,c="",d=$0,y=tv,A=ev,F=null;return r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(c=r.identifierPrefix),r.onUncaughtError!==void 0&&(d=r.onUncaughtError),r.onCaughtError!==void 0&&(y=r.onCaughtError),r.onRecoverableError!==void 0&&(A=r.onRecoverableError),r.formState!==void 0&&(F=r.formState)),n=Jx(e,1,!0,n,r??null,o,c,F,d,y,A,uy),n.context=$x(null),r=n.current,o=Ti(),o=ot(o),c=yr(o),c.callback=null,Sr(r,c,o),r=o,n.current.lanes=r,rs(n,r),Sa(n),e[Jt]=n.current,dp(e),new df(n)},fu.version="19.3.1",fu}var yy;function ab(){if(yy)return Hp.exports;yy=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(t){console.error(t)}}return l(),Hp.exports=ib(),Hp.exports}var rb=ab();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const U_="175",sb=0,Sy=1,ob=2,GS=1,lb=2,Ja=3,Jr=0,fi=1,er=2,jr=0,nl=1,My=2,Ey=3,Ty=4,ub=5,Is=100,cb=101,fb=102,hb=103,db=104,pb=200,mb=201,_b=202,gb=203,Um=204,Nm=205,vb=206,xb=207,yb=208,Sb=209,Mb=210,Eb=211,Tb=212,bb=213,Ab=214,Lm=0,Om=1,zm=2,ol=3,Pm=4,Im=5,Bm=6,Fm=7,VS=0,Rb=1,Cb=2,Zr=0,wb=1,Db=2,Ub=3,Nb=4,Lb=5,Ob=6,zb=7,kS=300,ll=301,ul=302,Hm=303,Gm=304,sh=306,Vm=1e3,Fs=1001,km=1002,ua=1003,Pb=1004,mf=1005,ji=1006,Xp=1007,Hs=1008,rr=1009,XS=1010,qS=1011,Tu=1012,N_=1013,Ws=1014,nr=1015,Bu=1016,L_=1017,O_=1018,bu=1020,YS=35902,WS=1021,jS=1022,la=1023,ZS=1024,KS=1025,Au=1026,Ru=1027,QS=1028,z_=1029,JS=1030,P_=1031,I_=1033,Bf=33776,Ff=33777,Hf=33778,Gf=33779,Xm=35840,qm=35841,Ym=35842,Wm=35843,jm=36196,Zm=37492,Km=37496,Qm=37808,Jm=37809,$m=37810,t_=37811,e_=37812,n_=37813,i_=37814,a_=37815,r_=37816,s_=37817,o_=37818,l_=37819,u_=37820,c_=37821,Vf=36492,f_=36494,h_=36495,$S=36283,d_=36284,p_=36285,m_=36286,Ib=3200,Bb=3201,Fb=0,Hb=1,Xr="",Wi="srgb",cl="srgb-linear",Zf="linear",Ge="srgb",Bo=7680,by=519,Gb=512,Vb=513,kb=514,t1=515,Xb=516,qb=517,Yb=518,Wb=519,Ay=35044,Ry="300 es",ir=2e3,Kf=2001;class gl{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(i)===-1&&a[t].push(i)}hasEventListener(t,i){const a=this._listeners;return a===void 0?!1:a[t]!==void 0&&a[t].indexOf(i)!==-1}removeEventListener(t,i){const a=this._listeners;if(a===void 0)return;const s=a[t];if(s!==void 0){const u=s.indexOf(i);u!==-1&&s.splice(u,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const a=i[t.type];if(a!==void 0){t.target=this;const s=a.slice(0);for(let u=0,f=s.length;u<f;u++)s[u].call(this,t);t.target=null}}}const Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qp=Math.PI/180,__=180/Math.PI;function Fu(){const l=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Wn[l&255]+Wn[l>>8&255]+Wn[l>>16&255]+Wn[l>>24&255]+"-"+Wn[t&255]+Wn[t>>8&255]+"-"+Wn[t>>16&15|64]+Wn[t>>24&255]+"-"+Wn[i&63|128]+Wn[i>>8&255]+"-"+Wn[i>>16&255]+Wn[i>>24&255]+Wn[a&255]+Wn[a>>8&255]+Wn[a>>16&255]+Wn[a>>24&255]).toLowerCase()}function Ae(l,t,i){return Math.max(t,Math.min(i,l))}function jb(l,t){return(l%t+t)%t}function Yp(l,t,i){return(1-i)*l+i*t}function hu(l,t){switch(t.constructor){case Float32Array:return l;case Uint32Array:return l/4294967295;case Uint16Array:return l/65535;case Uint8Array:return l/255;case Int32Array:return Math.max(l/2147483647,-1);case Int16Array:return Math.max(l/32767,-1);case Int8Array:return Math.max(l/127,-1);default:throw new Error("Invalid component type.")}}function ui(l,t){switch(t.constructor){case Float32Array:return l;case Uint32Array:return Math.round(l*4294967295);case Uint16Array:return Math.round(l*65535);case Uint8Array:return Math.round(l*255);case Int32Array:return Math.round(l*2147483647);case Int16Array:return Math.round(l*32767);case Int8Array:return Math.round(l*127);default:throw new Error("Invalid component type.")}}class Oe{constructor(t=0,i=0){Oe.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,a=this.y,s=t.elements;return this.x=s[0]*i+s[3]*a+s[6],this.y=s[1]*i+s[4]*a+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Ae(this.x,t.x,i.x),this.y=Ae(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Ae(this.x,t,i),this.y=Ae(this.y,t,i),this}clampLength(t,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Ae(a,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const a=this.dot(t)/i;return Math.acos(Ae(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,a=this.y-t.y;return i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,a){return this.x=t.x+(i.x-t.x)*a,this.y=t.y+(i.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const a=Math.cos(i),s=Math.sin(i),u=this.x-t.x,f=this.y-t.y;return this.x=u*a-f*s+t.x,this.y=u*s+f*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(t,i,a,s,u,f,h,p,m){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,a,s,u,f,h,p,m)}set(t,i,a,s,u,f,h,p,m){const _=this.elements;return _[0]=t,_[1]=s,_[2]=h,_[3]=i,_[4]=u,_[5]=p,_[6]=a,_[7]=f,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,a=t.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],this}extractBasis(t,i,a){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const a=t.elements,s=i.elements,u=this.elements,f=a[0],h=a[3],p=a[6],m=a[1],_=a[4],g=a[7],v=a[2],M=a[5],T=a[8],E=s[0],S=s[3],x=s[6],N=s[1],O=s[4],D=s[7],P=s[2],B=s[5],L=s[8];return u[0]=f*E+h*N+p*P,u[3]=f*S+h*O+p*B,u[6]=f*x+h*D+p*L,u[1]=m*E+_*N+g*P,u[4]=m*S+_*O+g*B,u[7]=m*x+_*D+g*L,u[2]=v*E+M*N+T*P,u[5]=v*S+M*O+T*B,u[8]=v*x+M*D+T*L,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],a=t[1],s=t[2],u=t[3],f=t[4],h=t[5],p=t[6],m=t[7],_=t[8];return i*f*_-i*h*m-a*u*_+a*h*p+s*u*m-s*f*p}invert(){const t=this.elements,i=t[0],a=t[1],s=t[2],u=t[3],f=t[4],h=t[5],p=t[6],m=t[7],_=t[8],g=_*f-h*m,v=h*p-_*u,M=m*u-f*p,T=i*g+a*v+s*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/T;return t[0]=g*E,t[1]=(s*m-_*a)*E,t[2]=(h*a-s*f)*E,t[3]=v*E,t[4]=(_*i-s*p)*E,t[5]=(s*u-h*i)*E,t[6]=M*E,t[7]=(a*p-m*i)*E,t[8]=(f*i-a*u)*E,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,a,s,u,f,h){const p=Math.cos(u),m=Math.sin(u);return this.set(a*p,a*m,-a*(p*f+m*h)+f+t,-s*m,s*p,-s*(-m*f+p*h)+h+i,0,0,1),this}scale(t,i){return this.premultiply(Wp.makeScale(t,i)),this}rotate(t){return this.premultiply(Wp.makeRotation(-t)),this}translate(t,i){return this.premultiply(Wp.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),a=Math.sin(t);return this.set(i,-a,0,a,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,a=t.elements;for(let s=0;s<9;s++)if(i[s]!==a[s])return!1;return!0}fromArray(t,i=0){for(let a=0;a<9;a++)this.elements[a]=t[a+i];return this}toArray(t=[],i=0){const a=this.elements;return t[i]=a[0],t[i+1]=a[1],t[i+2]=a[2],t[i+3]=a[3],t[i+4]=a[4],t[i+5]=a[5],t[i+6]=a[6],t[i+7]=a[7],t[i+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Wp=new fe;function e1(l){for(let t=l.length-1;t>=0;--t)if(l[t]>=65535)return!0;return!1}function Cu(l){return document.createElementNS("http://www.w3.org/1999/xhtml",l)}function Zb(){const l=Cu("canvas");return l.style.display="block",l}const Cy={};function kf(l){l in Cy||(Cy[l]=!0,console.warn(l))}function Kb(l,t,i){return new Promise(function(a,s){function u(){switch(l.clientWaitSync(t,l.SYNC_FLUSH_COMMANDS_BIT,0)){case l.WAIT_FAILED:s();break;case l.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:a()}}setTimeout(u,i)})}function Qb(l){const t=l.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jb(l){const t=l.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const wy=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dy=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $b(){const l={enabled:!0,workingColorSpace:cl,spaces:{},convert:function(s,u,f){return this.enabled===!1||u===f||!u||!f||(this.spaces[u].transfer===Ge&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b)),this.spaces[u].primaries!==this.spaces[f].primaries&&(s.applyMatrix3(this.spaces[u].toXYZ),s.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===Ge&&(s.r=il(s.r),s.g=il(s.g),s.b=il(s.b))),s},fromWorkingColorSpace:function(s,u){return this.convert(s,this.workingColorSpace,u)},toWorkingColorSpace:function(s,u){return this.convert(s,u,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xr?Zf:this.spaces[s].transfer},getLuminanceCoefficients:function(s,u=this.workingColorSpace){return s.fromArray(this.spaces[u].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,u,f){return s.copy(this.spaces[u].toXYZ).multiply(this.spaces[f].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],a=[.3127,.329];return l.define({[cl]:{primaries:t,whitePoint:a,transfer:Zf,toXYZ:wy,fromXYZ:Dy,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Wi},outputColorSpaceConfig:{drawingBufferColorSpace:Wi}},[Wi]:{primaries:t,whitePoint:a,transfer:Ge,toXYZ:wy,fromXYZ:Dy,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Wi}}}),l}const Ne=$b();function ar(l){return l<.04045?l*.0773993808:Math.pow(l*.9478672986+.0521327014,2.4)}function il(l){return l<.0031308?l*12.92:1.055*Math.pow(l,.41666)-.055}let Fo;class tA{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let a;if(t instanceof HTMLCanvasElement)a=t;else{Fo===void 0&&(Fo=Cu("canvas")),Fo.width=t.width,Fo.height=t.height;const s=Fo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),a=Fo}return a.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Cu("canvas");i.width=t.width,i.height=t.height;const a=i.getContext("2d");a.drawImage(t,0,0,t.width,t.height);const s=a.getImageData(0,0,t.width,t.height),u=s.data;for(let f=0;f<u.length;f++)u[f]=ar(u[f]/255)*255;return a.putImageData(s,0,0),i}else if(t.data){const i=t.data.slice(0);for(let a=0;a<i.length;a++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[a]=Math.floor(ar(i[a]/255)*255):i[a]=ar(i[a]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let eA=0;class B_{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eA++}),this.uuid=Fu(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const a={uuid:this.uuid,url:""},s=this.data;if(s!==null){let u;if(Array.isArray(s)){u=[];for(let f=0,h=s.length;f<h;f++)s[f].isDataTexture?u.push(jp(s[f].image)):u.push(jp(s[f]))}else u=jp(s);a.url=u}return i||(t.images[this.uuid]=a),a}}function jp(l){return typeof HTMLImageElement<"u"&&l instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&l instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&l instanceof ImageBitmap?tA.getDataURL(l):l.data?{data:Array.from(l.data),width:l.width,height:l.height,type:l.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nA=0;class ii extends gl{constructor(t=ii.DEFAULT_IMAGE,i=ii.DEFAULT_MAPPING,a=Fs,s=Fs,u=ji,f=Hs,h=la,p=rr,m=ii.DEFAULT_ANISOTROPY,_=Xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nA++}),this.uuid=Fu(),this.name="",this.source=new B_(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=a,this.wrapT=s,this.magFilter=u,this.minFilter=f,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const a={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),i||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kS)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vm:t.x=t.x-Math.floor(t.x);break;case Fs:t.x=t.x<0?0:1;break;case km:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vm:t.y=t.y-Math.floor(t.y);break;case Fs:t.y=t.y<0?0:1;break;case km:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=kS;ii.DEFAULT_ANISOTROPY=1;class pn{constructor(t=0,i=0,a=0,s=1){pn.prototype.isVector4=!0,this.x=t,this.y=i,this.z=a,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,a,s){return this.x=t,this.y=i,this.z=a,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,a=this.y,s=this.z,u=this.w,f=t.elements;return this.x=f[0]*i+f[4]*a+f[8]*s+f[12]*u,this.y=f[1]*i+f[5]*a+f[9]*s+f[13]*u,this.z=f[2]*i+f[6]*a+f[10]*s+f[14]*u,this.w=f[3]*i+f[7]*a+f[11]*s+f[15]*u,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,a,s,u;const p=t.elements,m=p[0],_=p[4],g=p[8],v=p[1],M=p[5],T=p[9],E=p[2],S=p[6],x=p[10];if(Math.abs(_-v)<.01&&Math.abs(g-E)<.01&&Math.abs(T-S)<.01){if(Math.abs(_+v)<.1&&Math.abs(g+E)<.1&&Math.abs(T+S)<.1&&Math.abs(m+M+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(m+1)/2,D=(M+1)/2,P=(x+1)/2,B=(_+v)/4,L=(g+E)/4,I=(T+S)/4;return O>D&&O>P?O<.01?(a=0,s=.707106781,u=.707106781):(a=Math.sqrt(O),s=B/a,u=L/a):D>P?D<.01?(a=.707106781,s=0,u=.707106781):(s=Math.sqrt(D),a=B/s,u=I/s):P<.01?(a=.707106781,s=.707106781,u=0):(u=Math.sqrt(P),a=L/u,s=I/u),this.set(a,s,u,i),this}let N=Math.sqrt((S-T)*(S-T)+(g-E)*(g-E)+(v-_)*(v-_));return Math.abs(N)<.001&&(N=1),this.x=(S-T)/N,this.y=(g-E)/N,this.z=(v-_)/N,this.w=Math.acos((m+M+x-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Ae(this.x,t.x,i.x),this.y=Ae(this.y,t.y,i.y),this.z=Ae(this.z,t.z,i.z),this.w=Ae(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Ae(this.x,t,i),this.y=Ae(this.y,t,i),this.z=Ae(this.z,t,i),this.w=Ae(this.w,t,i),this}clampLength(t,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Ae(a,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,a){return this.x=t.x+(i.x-t.x)*a,this.y=t.y+(i.y-t.y)*a,this.z=t.z+(i.z-t.z)*a,this.w=t.w+(i.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class iA extends gl{constructor(t=1,i=1,a={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new pn(0,0,t,i),this.scissorTest=!1,this.viewport=new pn(0,0,t,i);const s={width:t,height:i,depth:1};a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ji,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},a);const u=new ii(s,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace);u.flipY=!1,u.generateMipmaps=a.generateMipmaps,u.internalFormat=a.internalFormat,this.textures=[];const f=a.count;for(let h=0;h<f;h++)this.textures[h]=u.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this._depthTexture=a.depthTexture,this.samples=a.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,a=1){if(this.width!==t||this.height!==i||this.depth!==a){this.width=t,this.height=i,this.depth=a;for(let s=0,u=this.textures.length;s<u;s++)this.textures[s].image.width=t,this.textures[s].image.height=i,this.textures[s].image.depth=a;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,a=t.textures.length;i<a;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const s=Object.assign({},t.textures[i].image);this.textures[i].source=new B_(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class js extends iA{constructor(t=1,i=1,a={}){super(t,i,a),this.isWebGLRenderTarget=!0}}class n1 extends ii{constructor(t=null,i=1,a=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:a,depth:s},this.magFilter=ua,this.minFilter=ua,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class aA extends ii{constructor(t=null,i=1,a=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:a,depth:s},this.magFilter=ua,this.minFilter=ua,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hu{constructor(t=0,i=0,a=0,s=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=a,this._w=s}static slerpFlat(t,i,a,s,u,f,h){let p=a[s+0],m=a[s+1],_=a[s+2],g=a[s+3];const v=u[f+0],M=u[f+1],T=u[f+2],E=u[f+3];if(h===0){t[i+0]=p,t[i+1]=m,t[i+2]=_,t[i+3]=g;return}if(h===1){t[i+0]=v,t[i+1]=M,t[i+2]=T,t[i+3]=E;return}if(g!==E||p!==v||m!==M||_!==T){let S=1-h;const x=p*v+m*M+_*T+g*E,N=x>=0?1:-1,O=1-x*x;if(O>Number.EPSILON){const P=Math.sqrt(O),B=Math.atan2(P,x*N);S=Math.sin(S*B)/P,h=Math.sin(h*B)/P}const D=h*N;if(p=p*S+v*D,m=m*S+M*D,_=_*S+T*D,g=g*S+E*D,S===1-h){const P=1/Math.sqrt(p*p+m*m+_*_+g*g);p*=P,m*=P,_*=P,g*=P}}t[i]=p,t[i+1]=m,t[i+2]=_,t[i+3]=g}static multiplyQuaternionsFlat(t,i,a,s,u,f){const h=a[s],p=a[s+1],m=a[s+2],_=a[s+3],g=u[f],v=u[f+1],M=u[f+2],T=u[f+3];return t[i]=h*T+_*g+p*M-m*v,t[i+1]=p*T+_*v+m*g-h*M,t[i+2]=m*T+_*M+h*v-p*g,t[i+3]=_*T-h*g-p*v-m*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,a,s){return this._x=t,this._y=i,this._z=a,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const a=t._x,s=t._y,u=t._z,f=t._order,h=Math.cos,p=Math.sin,m=h(a/2),_=h(s/2),g=h(u/2),v=p(a/2),M=p(s/2),T=p(u/2);switch(f){case"XYZ":this._x=v*_*g+m*M*T,this._y=m*M*g-v*_*T,this._z=m*_*T+v*M*g,this._w=m*_*g-v*M*T;break;case"YXZ":this._x=v*_*g+m*M*T,this._y=m*M*g-v*_*T,this._z=m*_*T-v*M*g,this._w=m*_*g+v*M*T;break;case"ZXY":this._x=v*_*g-m*M*T,this._y=m*M*g+v*_*T,this._z=m*_*T+v*M*g,this._w=m*_*g-v*M*T;break;case"ZYX":this._x=v*_*g-m*M*T,this._y=m*M*g+v*_*T,this._z=m*_*T-v*M*g,this._w=m*_*g+v*M*T;break;case"YZX":this._x=v*_*g+m*M*T,this._y=m*M*g+v*_*T,this._z=m*_*T-v*M*g,this._w=m*_*g-v*M*T;break;case"XZY":this._x=v*_*g-m*M*T,this._y=m*M*g-v*_*T,this._z=m*_*T+v*M*g,this._w=m*_*g+v*M*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const a=i/2,s=Math.sin(a);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,a=i[0],s=i[4],u=i[8],f=i[1],h=i[5],p=i[9],m=i[2],_=i[6],g=i[10],v=a+h+g;if(v>0){const M=.5/Math.sqrt(v+1);this._w=.25/M,this._x=(_-p)*M,this._y=(u-m)*M,this._z=(f-s)*M}else if(a>h&&a>g){const M=2*Math.sqrt(1+a-h-g);this._w=(_-p)/M,this._x=.25*M,this._y=(s+f)/M,this._z=(u+m)/M}else if(h>g){const M=2*Math.sqrt(1+h-a-g);this._w=(u-m)/M,this._x=(s+f)/M,this._y=.25*M,this._z=(p+_)/M}else{const M=2*Math.sqrt(1+g-a-h);this._w=(f-s)/M,this._x=(u+m)/M,this._y=(p+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let a=t.dot(i)+1;return a<Number.EPSILON?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,i){const a=this.angleTo(t);if(a===0)return this;const s=Math.min(1,i/a);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const a=t._x,s=t._y,u=t._z,f=t._w,h=i._x,p=i._y,m=i._z,_=i._w;return this._x=a*_+f*h+s*m-u*p,this._y=s*_+f*p+u*h-a*m,this._z=u*_+f*m+a*p-s*h,this._w=f*_-a*h-s*p-u*m,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const a=this._x,s=this._y,u=this._z,f=this._w;let h=f*t._w+a*t._x+s*t._y+u*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=f,this._x=a,this._y=s,this._z=u,this;const p=1-h*h;if(p<=Number.EPSILON){const M=1-i;return this._w=M*f+i*this._w,this._x=M*a+i*this._x,this._y=M*s+i*this._y,this._z=M*u+i*this._z,this.normalize(),this}const m=Math.sqrt(p),_=Math.atan2(m,h),g=Math.sin((1-i)*_)/m,v=Math.sin(i*_)/m;return this._w=f*g+this._w*v,this._x=a*g+this._x*v,this._y=s*g+this._y*v,this._z=u*g+this._z*v,this._onChangeCallback(),this}slerpQuaternions(t,i,a){return this.copy(t).slerp(i,a)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),a=Math.random(),s=Math.sqrt(1-a),u=Math.sqrt(a);return this.set(s*Math.sin(t),s*Math.cos(t),u*Math.sin(i),u*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ct{constructor(t=0,i=0,a=0){ct.prototype.isVector3=!0,this.x=t,this.y=i,this.z=a}set(t,i,a){return a===void 0&&(a=this.z),this.x=t,this.y=i,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Uy.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Uy.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,a=this.y,s=this.z,u=t.elements;return this.x=u[0]*i+u[3]*a+u[6]*s,this.y=u[1]*i+u[4]*a+u[7]*s,this.z=u[2]*i+u[5]*a+u[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,a=this.y,s=this.z,u=t.elements,f=1/(u[3]*i+u[7]*a+u[11]*s+u[15]);return this.x=(u[0]*i+u[4]*a+u[8]*s+u[12])*f,this.y=(u[1]*i+u[5]*a+u[9]*s+u[13])*f,this.z=(u[2]*i+u[6]*a+u[10]*s+u[14])*f,this}applyQuaternion(t){const i=this.x,a=this.y,s=this.z,u=t.x,f=t.y,h=t.z,p=t.w,m=2*(f*s-h*a),_=2*(h*i-u*s),g=2*(u*a-f*i);return this.x=i+p*m+f*g-h*_,this.y=a+p*_+h*m-u*g,this.z=s+p*g+u*_-f*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,a=this.y,s=this.z,u=t.elements;return this.x=u[0]*i+u[4]*a+u[8]*s,this.y=u[1]*i+u[5]*a+u[9]*s,this.z=u[2]*i+u[6]*a+u[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Ae(this.x,t.x,i.x),this.y=Ae(this.y,t.y,i.y),this.z=Ae(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Ae(this.x,t,i),this.y=Ae(this.y,t,i),this.z=Ae(this.z,t,i),this}clampLength(t,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Ae(a,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,a){return this.x=t.x+(i.x-t.x)*a,this.y=t.y+(i.y-t.y)*a,this.z=t.z+(i.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const a=t.x,s=t.y,u=t.z,f=i.x,h=i.y,p=i.z;return this.x=s*p-u*h,this.y=u*f-a*p,this.z=a*h-s*f,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const a=t.dot(this)/i;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return Zp.copy(this).projectOnVector(t),this.sub(Zp)}reflect(t){return this.sub(Zp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const a=this.dot(t)/i;return Math.acos(Ae(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,a=this.y-t.y,s=this.z-t.z;return i*i+a*a+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,a){const s=Math.sin(i)*t;return this.x=s*Math.sin(a),this.y=Math.cos(i)*t,this.z=s*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,a){return this.x=t*Math.sin(i),this.y=a,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=a,this.z=s,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,a=Math.sqrt(1-i*i);return this.x=a*Math.cos(t),this.y=i,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zp=new ct,Uy=new Hu;class Gu{constructor(t=new ct(1/0,1/0,1/0),i=new ct(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,a=t.length;i<a;i+=3)this.expandByPoint(ia.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,a=t.count;i<a;i++)this.expandByPoint(ia.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,a=t.length;i<a;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const a=ia.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const a=t.geometry;if(a!==void 0){const u=a.getAttribute("position");if(i===!0&&u!==void 0&&t.isInstancedMesh!==!0)for(let f=0,h=u.count;f<h;f++)t.isMesh===!0?t.getVertexPosition(f,ia):ia.fromBufferAttribute(u,f),ia.applyMatrix4(t.matrixWorld),this.expandByPoint(ia);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_f.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),_f.copy(a.boundingBox)),_f.applyMatrix4(t.matrixWorld),this.union(_f)}const s=t.children;for(let u=0,f=s.length;u<f;u++)this.expandByObject(s[u],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ia),ia.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,a;return t.normal.x>0?(i=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),i<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(du),gf.subVectors(this.max,du),Ho.subVectors(t.a,du),Go.subVectors(t.b,du),Vo.subVectors(t.c,du),Br.subVectors(Go,Ho),Fr.subVectors(Vo,Go),As.subVectors(Ho,Vo);let i=[0,-Br.z,Br.y,0,-Fr.z,Fr.y,0,-As.z,As.y,Br.z,0,-Br.x,Fr.z,0,-Fr.x,As.z,0,-As.x,-Br.y,Br.x,0,-Fr.y,Fr.x,0,-As.y,As.x,0];return!Kp(i,Ho,Go,Vo,gf)||(i=[1,0,0,0,1,0,0,0,1],!Kp(i,Ho,Go,Vo,gf))?!1:(vf.crossVectors(Br,Fr),i=[vf.x,vf.y,vf.z],Kp(i,Ho,Go,Vo,gf))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ia).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ia).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wa),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Wa=[new ct,new ct,new ct,new ct,new ct,new ct,new ct,new ct],ia=new ct,_f=new Gu,Ho=new ct,Go=new ct,Vo=new ct,Br=new ct,Fr=new ct,As=new ct,du=new ct,gf=new ct,vf=new ct,Rs=new ct;function Kp(l,t,i,a,s){for(let u=0,f=l.length-3;u<=f;u+=3){Rs.fromArray(l,u);const h=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),p=t.dot(Rs),m=i.dot(Rs),_=a.dot(Rs);if(Math.max(-Math.max(p,m,_),Math.min(p,m,_))>h)return!1}return!0}const rA=new Gu,pu=new ct,Qp=new ct;class F_{constructor(t=new ct,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const a=this.center;i!==void 0?a.copy(i):rA.setFromPoints(t).getCenter(a);let s=0;for(let u=0,f=t.length;u<f;u++)s=Math.max(s,a.distanceToSquared(t[u]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const a=this.center.distanceToSquared(t);return i.copy(t),a>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pu.subVectors(t,this.center);const i=pu.lengthSq();if(i>this.radius*this.radius){const a=Math.sqrt(i),s=(a-this.radius)*.5;this.center.addScaledVector(pu,s/a),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pu.copy(t.center).add(Qp)),this.expandByPoint(pu.copy(t.center).sub(Qp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ja=new ct,Jp=new ct,xf=new ct,Hr=new ct,$p=new ct,yf=new ct,tm=new ct;class sA{constructor(t=new ct,i=new ct(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ja)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const a=i.dot(this.direction);return a<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=ja.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(ja.copy(this.origin).addScaledVector(this.direction,i),ja.distanceToSquared(t))}distanceSqToSegment(t,i,a,s){Jp.copy(t).add(i).multiplyScalar(.5),xf.copy(i).sub(t).normalize(),Hr.copy(this.origin).sub(Jp);const u=t.distanceTo(i)*.5,f=-this.direction.dot(xf),h=Hr.dot(this.direction),p=-Hr.dot(xf),m=Hr.lengthSq(),_=Math.abs(1-f*f);let g,v,M,T;if(_>0)if(g=f*p-h,v=f*h-p,T=u*_,g>=0)if(v>=-T)if(v<=T){const E=1/_;g*=E,v*=E,M=g*(g+f*v+2*h)+v*(f*g+v+2*p)+m}else v=u,g=Math.max(0,-(f*v+h)),M=-g*g+v*(v+2*p)+m;else v=-u,g=Math.max(0,-(f*v+h)),M=-g*g+v*(v+2*p)+m;else v<=-T?(g=Math.max(0,-(-f*u+h)),v=g>0?-u:Math.min(Math.max(-u,-p),u),M=-g*g+v*(v+2*p)+m):v<=T?(g=0,v=Math.min(Math.max(-u,-p),u),M=v*(v+2*p)+m):(g=Math.max(0,-(f*u+h)),v=g>0?u:Math.min(Math.max(-u,-p),u),M=-g*g+v*(v+2*p)+m);else v=f>0?-u:u,g=Math.max(0,-(f*v+h)),M=-g*g+v*(v+2*p)+m;return a&&a.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Jp).addScaledVector(xf,v),M}intersectSphere(t,i){ja.subVectors(t.center,this.origin);const a=ja.dot(this.direction),s=ja.dot(ja)-a*a,u=t.radius*t.radius;if(s>u)return null;const f=Math.sqrt(u-s),h=a-f,p=a+f;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(t.normal)+t.constant)/i;return a>=0?a:null}intersectPlane(t,i){const a=this.distanceToPlane(t);return a===null?null:this.at(a,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let a,s,u,f,h,p;const m=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,v=this.origin;return m>=0?(a=(t.min.x-v.x)*m,s=(t.max.x-v.x)*m):(a=(t.max.x-v.x)*m,s=(t.min.x-v.x)*m),_>=0?(u=(t.min.y-v.y)*_,f=(t.max.y-v.y)*_):(u=(t.max.y-v.y)*_,f=(t.min.y-v.y)*_),a>f||u>s||((u>a||isNaN(a))&&(a=u),(f<s||isNaN(s))&&(s=f),g>=0?(h=(t.min.z-v.z)*g,p=(t.max.z-v.z)*g):(h=(t.max.z-v.z)*g,p=(t.min.z-v.z)*g),a>p||h>s)||((h>a||a!==a)&&(a=h),(p<s||s!==s)&&(s=p),s<0)?null:this.at(a>=0?a:s,i)}intersectsBox(t){return this.intersectBox(t,ja)!==null}intersectTriangle(t,i,a,s,u){$p.subVectors(i,t),yf.subVectors(a,t),tm.crossVectors($p,yf);let f=this.direction.dot(tm),h;if(f>0){if(s)return null;h=1}else if(f<0)h=-1,f=-f;else return null;Hr.subVectors(this.origin,t);const p=h*this.direction.dot(yf.crossVectors(Hr,yf));if(p<0)return null;const m=h*this.direction.dot($p.cross(Hr));if(m<0||p+m>f)return null;const _=-h*Hr.dot(tm);return _<0?null:this.at(_/f,u)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mn{constructor(t,i,a,s,u,f,h,p,m,_,g,v,M,T,E,S){Mn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,a,s,u,f,h,p,m,_,g,v,M,T,E,S)}set(t,i,a,s,u,f,h,p,m,_,g,v,M,T,E,S){const x=this.elements;return x[0]=t,x[4]=i,x[8]=a,x[12]=s,x[1]=u,x[5]=f,x[9]=h,x[13]=p,x[2]=m,x[6]=_,x[10]=g,x[14]=v,x[3]=M,x[7]=T,x[11]=E,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mn().fromArray(this.elements)}copy(t){const i=this.elements,a=t.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],i[9]=a[9],i[10]=a[10],i[11]=a[11],i[12]=a[12],i[13]=a[13],i[14]=a[14],i[15]=a[15],this}copyPosition(t){const i=this.elements,a=t.elements;return i[12]=a[12],i[13]=a[13],i[14]=a[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,a){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this}makeBasis(t,i,a){return this.set(t.x,i.x,a.x,0,t.y,i.y,a.y,0,t.z,i.z,a.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,a=t.elements,s=1/ko.setFromMatrixColumn(t,0).length(),u=1/ko.setFromMatrixColumn(t,1).length(),f=1/ko.setFromMatrixColumn(t,2).length();return i[0]=a[0]*s,i[1]=a[1]*s,i[2]=a[2]*s,i[3]=0,i[4]=a[4]*u,i[5]=a[5]*u,i[6]=a[6]*u,i[7]=0,i[8]=a[8]*f,i[9]=a[9]*f,i[10]=a[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,a=t.x,s=t.y,u=t.z,f=Math.cos(a),h=Math.sin(a),p=Math.cos(s),m=Math.sin(s),_=Math.cos(u),g=Math.sin(u);if(t.order==="XYZ"){const v=f*_,M=f*g,T=h*_,E=h*g;i[0]=p*_,i[4]=-p*g,i[8]=m,i[1]=M+T*m,i[5]=v-E*m,i[9]=-h*p,i[2]=E-v*m,i[6]=T+M*m,i[10]=f*p}else if(t.order==="YXZ"){const v=p*_,M=p*g,T=m*_,E=m*g;i[0]=v+E*h,i[4]=T*h-M,i[8]=f*m,i[1]=f*g,i[5]=f*_,i[9]=-h,i[2]=M*h-T,i[6]=E+v*h,i[10]=f*p}else if(t.order==="ZXY"){const v=p*_,M=p*g,T=m*_,E=m*g;i[0]=v-E*h,i[4]=-f*g,i[8]=T+M*h,i[1]=M+T*h,i[5]=f*_,i[9]=E-v*h,i[2]=-f*m,i[6]=h,i[10]=f*p}else if(t.order==="ZYX"){const v=f*_,M=f*g,T=h*_,E=h*g;i[0]=p*_,i[4]=T*m-M,i[8]=v*m+E,i[1]=p*g,i[5]=E*m+v,i[9]=M*m-T,i[2]=-m,i[6]=h*p,i[10]=f*p}else if(t.order==="YZX"){const v=f*p,M=f*m,T=h*p,E=h*m;i[0]=p*_,i[4]=E-v*g,i[8]=T*g+M,i[1]=g,i[5]=f*_,i[9]=-h*_,i[2]=-m*_,i[6]=M*g+T,i[10]=v-E*g}else if(t.order==="XZY"){const v=f*p,M=f*m,T=h*p,E=h*m;i[0]=p*_,i[4]=-g,i[8]=m*_,i[1]=v*g+E,i[5]=f*_,i[9]=M*g-T,i[2]=T*g-M,i[6]=h*_,i[10]=E*g+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(oA,t,lA)}lookAt(t,i,a){const s=this.elements;return Ai.subVectors(t,i),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),Gr.crossVectors(a,Ai),Gr.lengthSq()===0&&(Math.abs(a.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),Gr.crossVectors(a,Ai)),Gr.normalize(),Sf.crossVectors(Ai,Gr),s[0]=Gr.x,s[4]=Sf.x,s[8]=Ai.x,s[1]=Gr.y,s[5]=Sf.y,s[9]=Ai.y,s[2]=Gr.z,s[6]=Sf.z,s[10]=Ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const a=t.elements,s=i.elements,u=this.elements,f=a[0],h=a[4],p=a[8],m=a[12],_=a[1],g=a[5],v=a[9],M=a[13],T=a[2],E=a[6],S=a[10],x=a[14],N=a[3],O=a[7],D=a[11],P=a[15],B=s[0],L=s[4],I=s[8],R=s[12],w=s[1],G=s[5],at=s[9],$=s[13],ft=s[2],ut=s[6],X=s[10],Q=s[14],Y=s[3],mt=s[7],St=s[11],It=s[15];return u[0]=f*B+h*w+p*ft+m*Y,u[4]=f*L+h*G+p*ut+m*mt,u[8]=f*I+h*at+p*X+m*St,u[12]=f*R+h*$+p*Q+m*It,u[1]=_*B+g*w+v*ft+M*Y,u[5]=_*L+g*G+v*ut+M*mt,u[9]=_*I+g*at+v*X+M*St,u[13]=_*R+g*$+v*Q+M*It,u[2]=T*B+E*w+S*ft+x*Y,u[6]=T*L+E*G+S*ut+x*mt,u[10]=T*I+E*at+S*X+x*St,u[14]=T*R+E*$+S*Q+x*It,u[3]=N*B+O*w+D*ft+P*Y,u[7]=N*L+O*G+D*ut+P*mt,u[11]=N*I+O*at+D*X+P*St,u[15]=N*R+O*$+D*Q+P*It,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],a=t[4],s=t[8],u=t[12],f=t[1],h=t[5],p=t[9],m=t[13],_=t[2],g=t[6],v=t[10],M=t[14],T=t[3],E=t[7],S=t[11],x=t[15];return T*(+u*p*g-s*m*g-u*h*v+a*m*v+s*h*M-a*p*M)+E*(+i*p*M-i*m*v+u*f*v-s*f*M+s*m*_-u*p*_)+S*(+i*m*g-i*h*M-u*f*g+a*f*M+u*h*_-a*m*_)+x*(-s*h*_-i*p*g+i*h*v+s*f*g-a*f*v+a*p*_)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,a){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=i,s[14]=a),this}invert(){const t=this.elements,i=t[0],a=t[1],s=t[2],u=t[3],f=t[4],h=t[5],p=t[6],m=t[7],_=t[8],g=t[9],v=t[10],M=t[11],T=t[12],E=t[13],S=t[14],x=t[15],N=g*S*m-E*v*m+E*p*M-h*S*M-g*p*x+h*v*x,O=T*v*m-_*S*m-T*p*M+f*S*M+_*p*x-f*v*x,D=_*E*m-T*g*m+T*h*M-f*E*M-_*h*x+f*g*x,P=T*g*p-_*E*p-T*h*v+f*E*v+_*h*S-f*g*S,B=i*N+a*O+s*D+u*P;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/B;return t[0]=N*L,t[1]=(E*v*u-g*S*u-E*s*M+a*S*M+g*s*x-a*v*x)*L,t[2]=(h*S*u-E*p*u+E*s*m-a*S*m-h*s*x+a*p*x)*L,t[3]=(g*p*u-h*v*u-g*s*m+a*v*m+h*s*M-a*p*M)*L,t[4]=O*L,t[5]=(_*S*u-T*v*u+T*s*M-i*S*M-_*s*x+i*v*x)*L,t[6]=(T*p*u-f*S*u-T*s*m+i*S*m+f*s*x-i*p*x)*L,t[7]=(f*v*u-_*p*u+_*s*m-i*v*m-f*s*M+i*p*M)*L,t[8]=D*L,t[9]=(T*g*u-_*E*u-T*a*M+i*E*M+_*a*x-i*g*x)*L,t[10]=(f*E*u-T*h*u+T*a*m-i*E*m-f*a*x+i*h*x)*L,t[11]=(_*h*u-f*g*u-_*a*m+i*g*m+f*a*M-i*h*M)*L,t[12]=P*L,t[13]=(_*E*s-T*g*s+T*a*v-i*E*v-_*a*S+i*g*S)*L,t[14]=(T*h*s-f*E*s-T*a*p+i*E*p+f*a*S-i*h*S)*L,t[15]=(f*g*s-_*h*s+_*a*p-i*g*p-f*a*v+i*h*v)*L,this}scale(t){const i=this.elements,a=t.x,s=t.y,u=t.z;return i[0]*=a,i[4]*=s,i[8]*=u,i[1]*=a,i[5]*=s,i[9]*=u,i[2]*=a,i[6]*=s,i[10]*=u,i[3]*=a,i[7]*=s,i[11]*=u,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,a,s))}makeTranslation(t,i,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,a,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,i,-a,0,0,a,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),a=Math.sin(t);return this.set(i,0,a,0,0,1,0,0,-a,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),a=Math.sin(t);return this.set(i,-a,0,0,a,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const a=Math.cos(i),s=Math.sin(i),u=1-a,f=t.x,h=t.y,p=t.z,m=u*f,_=u*h;return this.set(m*f+a,m*h-s*p,m*p+s*h,0,m*h+s*p,_*h+a,_*p-s*f,0,m*p-s*h,_*p+s*f,u*p*p+a,0,0,0,0,1),this}makeScale(t,i,a){return this.set(t,0,0,0,0,i,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,i,a,s,u,f){return this.set(1,a,u,0,t,1,f,0,i,s,1,0,0,0,0,1),this}compose(t,i,a){const s=this.elements,u=i._x,f=i._y,h=i._z,p=i._w,m=u+u,_=f+f,g=h+h,v=u*m,M=u*_,T=u*g,E=f*_,S=f*g,x=h*g,N=p*m,O=p*_,D=p*g,P=a.x,B=a.y,L=a.z;return s[0]=(1-(E+x))*P,s[1]=(M+D)*P,s[2]=(T-O)*P,s[3]=0,s[4]=(M-D)*B,s[5]=(1-(v+x))*B,s[6]=(S+N)*B,s[7]=0,s[8]=(T+O)*L,s[9]=(S-N)*L,s[10]=(1-(v+E))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,i,a){const s=this.elements;let u=ko.set(s[0],s[1],s[2]).length();const f=ko.set(s[4],s[5],s[6]).length(),h=ko.set(s[8],s[9],s[10]).length();this.determinant()<0&&(u=-u),t.x=s[12],t.y=s[13],t.z=s[14],aa.copy(this);const m=1/u,_=1/f,g=1/h;return aa.elements[0]*=m,aa.elements[1]*=m,aa.elements[2]*=m,aa.elements[4]*=_,aa.elements[5]*=_,aa.elements[6]*=_,aa.elements[8]*=g,aa.elements[9]*=g,aa.elements[10]*=g,i.setFromRotationMatrix(aa),a.x=u,a.y=f,a.z=h,this}makePerspective(t,i,a,s,u,f,h=ir){const p=this.elements,m=2*u/(i-t),_=2*u/(a-s),g=(i+t)/(i-t),v=(a+s)/(a-s);let M,T;if(h===ir)M=-(f+u)/(f-u),T=-2*f*u/(f-u);else if(h===Kf)M=-f/(f-u),T=-f*u/(f-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=m,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=_,p[9]=v,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,a,s,u,f,h=ir){const p=this.elements,m=1/(i-t),_=1/(a-s),g=1/(f-u),v=(i+t)*m,M=(a+s)*_;let T,E;if(h===ir)T=(f+u)*g,E=-2*g;else if(h===Kf)T=u*g,E=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-v,p[1]=0,p[5]=2*_,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=E,p[14]=-T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,a=t.elements;for(let s=0;s<16;s++)if(i[s]!==a[s])return!1;return!0}fromArray(t,i=0){for(let a=0;a<16;a++)this.elements[a]=t[a+i];return this}toArray(t=[],i=0){const a=this.elements;return t[i]=a[0],t[i+1]=a[1],t[i+2]=a[2],t[i+3]=a[3],t[i+4]=a[4],t[i+5]=a[5],t[i+6]=a[6],t[i+7]=a[7],t[i+8]=a[8],t[i+9]=a[9],t[i+10]=a[10],t[i+11]=a[11],t[i+12]=a[12],t[i+13]=a[13],t[i+14]=a[14],t[i+15]=a[15],t}}const ko=new ct,aa=new Mn,oA=new ct(0,0,0),lA=new ct(1,1,1),Gr=new ct,Sf=new ct,Ai=new ct,Ny=new Mn,Ly=new Hu;class sr{constructor(t=0,i=0,a=0,s=sr.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=a,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,a,s=this._order){return this._x=t,this._y=i,this._z=a,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,a=!0){const s=t.elements,u=s[0],f=s[4],h=s[8],p=s[1],m=s[5],_=s[9],g=s[2],v=s[6],M=s[10];switch(i){case"XYZ":this._y=Math.asin(Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-f,u)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,u),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,M),this._z=Math.atan2(-f,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Ae(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,M),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-f,m));break;case"YZX":this._z=Math.asin(Ae(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-g,u)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-_,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,a){return Ny.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ny,i,a)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Ly.setFromEuler(this),this.setFromQuaternion(Ly,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sr.DEFAULT_ORDER="XYZ";class i1{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let uA=0;const Oy=new ct,Xo=new Hu,Za=new Mn,Mf=new ct,mu=new ct,cA=new ct,fA=new Hu,zy=new ct(1,0,0),Py=new ct(0,1,0),Iy=new ct(0,0,1),By={type:"added"},hA={type:"removed"},qo={type:"childadded",child:null},em={type:"childremoved",child:null};class Ni extends gl{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uA++}),this.uuid=Fu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ni.DEFAULT_UP.clone();const t=new ct,i=new sr,a=new Hu,s=new ct(1,1,1);function u(){a.setFromEuler(i,!1)}function f(){i.setFromQuaternion(a,void 0,!1)}i._onChange(u),a._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mn},normalMatrix:{value:new fe}}),this.matrix=new Mn,this.matrixWorld=new Mn,this.matrixAutoUpdate=Ni.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new i1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Xo.setFromAxisAngle(t,i),this.quaternion.multiply(Xo),this}rotateOnWorldAxis(t,i){return Xo.setFromAxisAngle(t,i),this.quaternion.premultiply(Xo),this}rotateX(t){return this.rotateOnAxis(zy,t)}rotateY(t){return this.rotateOnAxis(Py,t)}rotateZ(t){return this.rotateOnAxis(Iy,t)}translateOnAxis(t,i){return Oy.copy(t).applyQuaternion(this.quaternion),this.position.add(Oy.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(zy,t)}translateY(t){return this.translateOnAxis(Py,t)}translateZ(t){return this.translateOnAxis(Iy,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Za.copy(this.matrixWorld).invert())}lookAt(t,i,a){t.isVector3?Mf.copy(t):Mf.set(t,i,a);const s=this.parent;this.updateWorldMatrix(!0,!1),mu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Za.lookAt(mu,Mf,this.up):Za.lookAt(Mf,mu,this.up),this.quaternion.setFromRotationMatrix(Za),s&&(Za.extractRotation(s.matrixWorld),Xo.setFromRotationMatrix(Za),this.quaternion.premultiply(Xo.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(By),qo.child=t,this.dispatchEvent(qo),qo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(hA),em.child=t,this.dispatchEvent(em),em.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Za.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Za.multiply(t.parent.matrixWorld)),t.applyMatrix4(Za),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(By),qo.child=t,this.dispatchEvent(qo),qo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let a=0,s=this.children.length;a<s;a++){const f=this.children[a].getObjectByProperty(t,i);if(f!==void 0)return f}}getObjectsByProperty(t,i,a=[]){this[t]===i&&a.push(this);const s=this.children;for(let u=0,f=s.length;u<f;u++)s[u].getObjectsByProperty(t,i,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mu,t,cA),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mu,fA,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].updateMatrixWorld(t)}updateWorldMatrix(t,i){const a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const s=this.children;for(let u=0,f=s.length;u<f;u++)s[u].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",a={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function u(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=u(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,_=p.length;m<_;m++){const g=p[m];u(t.shapes,g)}else u(t.shapes,p)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(u(t.materials,this.material[p]));s.material=h}else s.material=u(t.materials,this.material);if(this.children.length>0){s.children=[];for(let h=0;h<this.children.length;h++)s.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];s.animations.push(u(t.animations,p))}}if(i){const h=f(t.geometries),p=f(t.materials),m=f(t.textures),_=f(t.images),g=f(t.shapes),v=f(t.skeletons),M=f(t.animations),T=f(t.nodes);h.length>0&&(a.geometries=h),p.length>0&&(a.materials=p),m.length>0&&(a.textures=m),_.length>0&&(a.images=_),g.length>0&&(a.shapes=g),v.length>0&&(a.skeletons=v),M.length>0&&(a.animations=M),T.length>0&&(a.nodes=T)}return a.object=s,a;function f(h){const p=[];for(const m in h){const _=h[m];delete _.metadata,p.push(_)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let a=0;a<t.children.length;a++){const s=t.children[a];this.add(s.clone())}return this}}Ni.DEFAULT_UP=new ct(0,1,0);Ni.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ra=new ct,Ka=new ct,nm=new ct,Qa=new ct,Yo=new ct,Wo=new ct,Fy=new ct,im=new ct,am=new ct,rm=new ct,sm=new pn,om=new pn,lm=new pn;class oa{constructor(t=new ct,i=new ct,a=new ct){this.a=t,this.b=i,this.c=a}static getNormal(t,i,a,s){s.subVectors(a,i),ra.subVectors(t,i),s.cross(ra);const u=s.lengthSq();return u>0?s.multiplyScalar(1/Math.sqrt(u)):s.set(0,0,0)}static getBarycoord(t,i,a,s,u){ra.subVectors(s,i),Ka.subVectors(a,i),nm.subVectors(t,i);const f=ra.dot(ra),h=ra.dot(Ka),p=ra.dot(nm),m=Ka.dot(Ka),_=Ka.dot(nm),g=f*m-h*h;if(g===0)return u.set(0,0,0),null;const v=1/g,M=(m*p-h*_)*v,T=(f*_-h*p)*v;return u.set(1-M-T,T,M)}static containsPoint(t,i,a,s){return this.getBarycoord(t,i,a,s,Qa)===null?!1:Qa.x>=0&&Qa.y>=0&&Qa.x+Qa.y<=1}static getInterpolation(t,i,a,s,u,f,h,p){return this.getBarycoord(t,i,a,s,Qa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Qa.x),p.addScaledVector(f,Qa.y),p.addScaledVector(h,Qa.z),p)}static getInterpolatedAttribute(t,i,a,s,u,f){return sm.setScalar(0),om.setScalar(0),lm.setScalar(0),sm.fromBufferAttribute(t,i),om.fromBufferAttribute(t,a),lm.fromBufferAttribute(t,s),f.setScalar(0),f.addScaledVector(sm,u.x),f.addScaledVector(om,u.y),f.addScaledVector(lm,u.z),f}static isFrontFacing(t,i,a,s){return ra.subVectors(a,i),Ka.subVectors(t,i),ra.cross(Ka).dot(s)<0}set(t,i,a){return this.a.copy(t),this.b.copy(i),this.c.copy(a),this}setFromPointsAndIndices(t,i,a,s){return this.a.copy(t[i]),this.b.copy(t[a]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,i,a,s){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ra.subVectors(this.c,this.b),Ka.subVectors(this.a,this.b),ra.cross(Ka).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return oa.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return oa.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,a,s,u){return oa.getInterpolation(t,this.a,this.b,this.c,i,a,s,u)}containsPoint(t){return oa.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return oa.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const a=this.a,s=this.b,u=this.c;let f,h;Yo.subVectors(s,a),Wo.subVectors(u,a),im.subVectors(t,a);const p=Yo.dot(im),m=Wo.dot(im);if(p<=0&&m<=0)return i.copy(a);am.subVectors(t,s);const _=Yo.dot(am),g=Wo.dot(am);if(_>=0&&g<=_)return i.copy(s);const v=p*g-_*m;if(v<=0&&p>=0&&_<=0)return f=p/(p-_),i.copy(a).addScaledVector(Yo,f);rm.subVectors(t,u);const M=Yo.dot(rm),T=Wo.dot(rm);if(T>=0&&M<=T)return i.copy(u);const E=M*m-p*T;if(E<=0&&m>=0&&T<=0)return h=m/(m-T),i.copy(a).addScaledVector(Wo,h);const S=_*T-M*g;if(S<=0&&g-_>=0&&M-T>=0)return Fy.subVectors(u,s),h=(g-_)/(g-_+(M-T)),i.copy(s).addScaledVector(Fy,h);const x=1/(S+E+v);return f=E*x,h=v*x,i.copy(a).addScaledVector(Yo,f).addScaledVector(Wo,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const a1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vr={h:0,s:0,l:0},Ef={h:0,s:0,l:0};function um(l,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?l+(t-l)*6*i:i<1/2?t:i<2/3?l+(t-l)*6*(2/3-i):l}class ke{constructor(t,i,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,a)}set(t,i,a){if(i===void 0&&a===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,i,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Wi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.toWorkingColorSpace(this,i),this}setRGB(t,i,a,s=Ne.workingColorSpace){return this.r=t,this.g=i,this.b=a,Ne.toWorkingColorSpace(this,s),this}setHSL(t,i,a,s=Ne.workingColorSpace){if(t=jb(t,1),i=Ae(i,0,1),a=Ae(a,0,1),i===0)this.r=this.g=this.b=a;else{const u=a<=.5?a*(1+i):a+i-a*i,f=2*a-u;this.r=um(f,u,t+1/3),this.g=um(f,u,t),this.b=um(f,u,t-1/3)}return Ne.toWorkingColorSpace(this,s),this}setStyle(t,i=Wi){function a(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let u;const f=s[1],h=s[2];switch(f){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const u=s[1],f=u.length;if(f===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Wi){const a=a1[t.toLowerCase()];return a!==void 0?this.setHex(a,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}copyLinearToSRGB(t){return this.r=il(t.r),this.g=il(t.g),this.b=il(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Wi){return Ne.fromWorkingColorSpace(jn.copy(this),t),Math.round(Ae(jn.r*255,0,255))*65536+Math.round(Ae(jn.g*255,0,255))*256+Math.round(Ae(jn.b*255,0,255))}getHexString(t=Wi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ne.workingColorSpace){Ne.fromWorkingColorSpace(jn.copy(this),i);const a=jn.r,s=jn.g,u=jn.b,f=Math.max(a,s,u),h=Math.min(a,s,u);let p,m;const _=(h+f)/2;if(h===f)p=0,m=0;else{const g=f-h;switch(m=_<=.5?g/(f+h):g/(2-f-h),f){case a:p=(s-u)/g+(s<u?6:0);break;case s:p=(u-a)/g+2;break;case u:p=(a-s)/g+4;break}p/=6}return t.h=p,t.s=m,t.l=_,t}getRGB(t,i=Ne.workingColorSpace){return Ne.fromWorkingColorSpace(jn.copy(this),i),t.r=jn.r,t.g=jn.g,t.b=jn.b,t}getStyle(t=Wi){Ne.fromWorkingColorSpace(jn.copy(this),t);const i=jn.r,a=jn.g,s=jn.b;return t!==Wi?`color(${t} ${i.toFixed(3)} ${a.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(a*255)},${Math.round(s*255)})`}offsetHSL(t,i,a){return this.getHSL(Vr),this.setHSL(Vr.h+t,Vr.s+i,Vr.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,a){return this.r=t.r+(i.r-t.r)*a,this.g=t.g+(i.g-t.g)*a,this.b=t.b+(i.b-t.b)*a,this}lerpHSL(t,i){this.getHSL(Vr),t.getHSL(Ef);const a=Yp(Vr.h,Ef.h,i),s=Yp(Vr.s,Ef.s,i),u=Yp(Vr.l,Ef.l,i);return this.setHSL(a,s,u),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,a=this.g,s=this.b,u=t.elements;return this.r=u[0]*i+u[3]*a+u[6]*s,this.g=u[1]*i+u[4]*a+u[7]*s,this.b=u[2]*i+u[5]*a+u[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jn=new ke;ke.NAMES=a1;let dA=0;class oh extends gl{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dA++}),this.uuid=Fu(),this.name="",this.type="Material",this.blending=nl,this.side=Jr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Um,this.blendDst=Nm,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=ol,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=by,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bo,this.stencilZFail=Bo,this.stencilZPass=Bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const a=t[i];if(a===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const s=this[i];if(s===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(a):s&&s.isVector3&&a&&a.isVector3?s.copy(a):this[i]=a}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const a={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==nl&&(a.blending=this.blending),this.side!==Jr&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==Um&&(a.blendSrc=this.blendSrc),this.blendDst!==Nm&&(a.blendDst=this.blendDst),this.blendEquation!==Is&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==ol&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==by&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bo&&(a.stencilFail=this.stencilFail),this.stencilZFail!==Bo&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==Bo&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function s(u){const f=[];for(const h in u){const p=u[h];delete p.metadata,f.push(p)}return f}if(i){const u=s(t.textures),f=s(t.images);u.length>0&&(a.textures=u),f.length>0&&(a.images=f)}return a}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let a=null;if(i!==null){const s=i.length;a=new Array(s);for(let u=0;u!==s;++u)a[u]=i[u].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class r1 extends oh{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sr,this.combine=VS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const yn=new ct,Tf=new Oe;let pA=0;class Ra{constructor(t,i,a=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pA++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=a,this.usage=Ay,this.updateRanges=[],this.gpuType=nr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,a){t*=this.itemSize,a*=i.itemSize;for(let s=0,u=this.itemSize;s<u;s++)this.array[t+s]=i.array[a+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,a=this.count;i<a;i++)Tf.fromBufferAttribute(this,i),Tf.applyMatrix3(t),this.setXY(i,Tf.x,Tf.y);else if(this.itemSize===3)for(let i=0,a=this.count;i<a;i++)yn.fromBufferAttribute(this,i),yn.applyMatrix3(t),this.setXYZ(i,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let i=0,a=this.count;i<a;i++)yn.fromBufferAttribute(this,i),yn.applyMatrix4(t),this.setXYZ(i,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let i=0,a=this.count;i<a;i++)yn.fromBufferAttribute(this,i),yn.applyNormalMatrix(t),this.setXYZ(i,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let i=0,a=this.count;i<a;i++)yn.fromBufferAttribute(this,i),yn.transformDirection(t),this.setXYZ(i,yn.x,yn.y,yn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let a=this.array[t*this.itemSize+i];return this.normalized&&(a=hu(a,this.array)),a}setComponent(t,i,a){return this.normalized&&(a=ui(a,this.array)),this.array[t*this.itemSize+i]=a,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=hu(i,this.array)),i}setX(t,i){return this.normalized&&(i=ui(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=hu(i,this.array)),i}setY(t,i){return this.normalized&&(i=ui(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=hu(i,this.array)),i}setZ(t,i){return this.normalized&&(i=ui(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=hu(i,this.array)),i}setW(t,i){return this.normalized&&(i=ui(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,a){return t*=this.itemSize,this.normalized&&(i=ui(i,this.array),a=ui(a,this.array)),this.array[t+0]=i,this.array[t+1]=a,this}setXYZ(t,i,a,s){return t*=this.itemSize,this.normalized&&(i=ui(i,this.array),a=ui(a,this.array),s=ui(s,this.array)),this.array[t+0]=i,this.array[t+1]=a,this.array[t+2]=s,this}setXYZW(t,i,a,s,u){return t*=this.itemSize,this.normalized&&(i=ui(i,this.array),a=ui(a,this.array),s=ui(s,this.array),u=ui(u,this.array)),this.array[t+0]=i,this.array[t+1]=a,this.array[t+2]=s,this.array[t+3]=u,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ay&&(t.usage=this.usage),t}}class s1 extends Ra{constructor(t,i,a){super(new Uint16Array(t),i,a)}}class o1 extends Ra{constructor(t,i,a){super(new Uint32Array(t),i,a)}}class Vs extends Ra{constructor(t,i,a){super(new Float32Array(t),i,a)}}let mA=0;const qi=new Mn,cm=new Ni,jo=new ct,Ri=new Gu,_u=new Gu,Ln=new ct;class Zs extends gl{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mA++}),this.uuid=Fu(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(e1(t)?o1:s1)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,a=0){this.groups.push({start:t,count:i,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const u=new fe().getNormalMatrix(t);a.applyNormalMatrix(u),a.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qi.makeRotationFromQuaternion(t),this.applyMatrix4(qi),this}rotateX(t){return qi.makeRotationX(t),this.applyMatrix4(qi),this}rotateY(t){return qi.makeRotationY(t),this.applyMatrix4(qi),this}rotateZ(t){return qi.makeRotationZ(t),this.applyMatrix4(qi),this}translate(t,i,a){return qi.makeTranslation(t,i,a),this.applyMatrix4(qi),this}scale(t,i,a){return qi.makeScale(t,i,a),this.applyMatrix4(qi),this}lookAt(t){return cm.lookAt(t),cm.updateMatrix(),this.applyMatrix4(cm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jo).negate(),this.translate(jo.x,jo.y,jo.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const a=[];for(let s=0,u=t.length;s<u;s++){const f=t[s];a.push(f.x,f.y,f.z||0)}this.setAttribute("position",new Vs(a,3))}else{const a=Math.min(t.length,i.count);for(let s=0;s<a;s++){const u=t[s];i.setXYZ(s,u.x,u.y,u.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gu);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ct(-1/0,-1/0,-1/0),new ct(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let a=0,s=i.length;a<s;a++){const u=i[a];Ri.setFromBufferAttribute(u),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new F_);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ct,1/0);return}if(t){const a=this.boundingSphere.center;if(Ri.setFromBufferAttribute(t),i)for(let u=0,f=i.length;u<f;u++){const h=i[u];_u.setFromBufferAttribute(h),this.morphTargetsRelative?(Ln.addVectors(Ri.min,_u.min),Ri.expandByPoint(Ln),Ln.addVectors(Ri.max,_u.max),Ri.expandByPoint(Ln)):(Ri.expandByPoint(_u.min),Ri.expandByPoint(_u.max))}Ri.getCenter(a);let s=0;for(let u=0,f=t.count;u<f;u++)Ln.fromBufferAttribute(t,u),s=Math.max(s,a.distanceToSquared(Ln));if(i)for(let u=0,f=i.length;u<f;u++){const h=i[u],p=this.morphTargetsRelative;for(let m=0,_=h.count;m<_;m++)Ln.fromBufferAttribute(h,m),p&&(jo.fromBufferAttribute(t,m),Ln.add(jo)),s=Math.max(s,a.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=i.position,s=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ra(new Float32Array(4*a.count),4));const f=this.getAttribute("tangent"),h=[],p=[];for(let I=0;I<a.count;I++)h[I]=new ct,p[I]=new ct;const m=new ct,_=new ct,g=new ct,v=new Oe,M=new Oe,T=new Oe,E=new ct,S=new ct;function x(I,R,w){m.fromBufferAttribute(a,I),_.fromBufferAttribute(a,R),g.fromBufferAttribute(a,w),v.fromBufferAttribute(u,I),M.fromBufferAttribute(u,R),T.fromBufferAttribute(u,w),_.sub(m),g.sub(m),M.sub(v),T.sub(v);const G=1/(M.x*T.y-T.x*M.y);isFinite(G)&&(E.copy(_).multiplyScalar(T.y).addScaledVector(g,-M.y).multiplyScalar(G),S.copy(g).multiplyScalar(M.x).addScaledVector(_,-T.x).multiplyScalar(G),h[I].add(E),h[R].add(E),h[w].add(E),p[I].add(S),p[R].add(S),p[w].add(S))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let I=0,R=N.length;I<R;++I){const w=N[I],G=w.start,at=w.count;for(let $=G,ft=G+at;$<ft;$+=3)x(t.getX($+0),t.getX($+1),t.getX($+2))}const O=new ct,D=new ct,P=new ct,B=new ct;function L(I){P.fromBufferAttribute(s,I),B.copy(P);const R=h[I];O.copy(R),O.sub(P.multiplyScalar(P.dot(R))).normalize(),D.crossVectors(B,R);const G=D.dot(p[I])<0?-1:1;f.setXYZW(I,O.x,O.y,O.z,G)}for(let I=0,R=N.length;I<R;++I){const w=N[I],G=w.start,at=w.count;for(let $=G,ft=G+at;$<ft;$+=3)L(t.getX($+0)),L(t.getX($+1)),L(t.getX($+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new Ra(new Float32Array(i.count*3),3),this.setAttribute("normal",a);else for(let v=0,M=a.count;v<M;v++)a.setXYZ(v,0,0,0);const s=new ct,u=new ct,f=new ct,h=new ct,p=new ct,m=new ct,_=new ct,g=new ct;if(t)for(let v=0,M=t.count;v<M;v+=3){const T=t.getX(v+0),E=t.getX(v+1),S=t.getX(v+2);s.fromBufferAttribute(i,T),u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,S),_.subVectors(f,u),g.subVectors(s,u),_.cross(g),h.fromBufferAttribute(a,T),p.fromBufferAttribute(a,E),m.fromBufferAttribute(a,S),h.add(_),p.add(_),m.add(_),a.setXYZ(T,h.x,h.y,h.z),a.setXYZ(E,p.x,p.y,p.z),a.setXYZ(S,m.x,m.y,m.z)}else for(let v=0,M=i.count;v<M;v+=3)s.fromBufferAttribute(i,v+0),u.fromBufferAttribute(i,v+1),f.fromBufferAttribute(i,v+2),_.subVectors(f,u),g.subVectors(s,u),_.cross(g),a.setXYZ(v+0,_.x,_.y,_.z),a.setXYZ(v+1,_.x,_.y,_.z),a.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,a=t.count;i<a;i++)Ln.fromBufferAttribute(t,i),Ln.normalize(),t.setXYZ(i,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(h,p){const m=h.array,_=h.itemSize,g=h.normalized,v=new m.constructor(p.length*_);let M=0,T=0;for(let E=0,S=p.length;E<S;E++){h.isInterleavedBufferAttribute?M=p[E]*h.data.stride+h.offset:M=p[E]*_;for(let x=0;x<_;x++)v[T++]=m[M++]}return new Ra(v,_,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Zs,a=this.index.array,s=this.attributes;for(const h in s){const p=s[h],m=t(p,a);i.setAttribute(h,m)}const u=this.morphAttributes;for(const h in u){const p=[],m=u[h];for(let _=0,g=m.length;_<g;_++){const v=m[_],M=t(v,a);p.push(M)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let h=0,p=f.length;h<p;h++){const m=f[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const a=this.attributes;for(const p in a){const m=a[p];t.data.attributes[p]=m.toJSON(t.data)}const s={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],_=[];for(let g=0,v=m.length;g<v;g++){const M=m[g];_.push(M.toJSON(t.data))}_.length>0&&(s[p]=_,u=!0)}u&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(t.data.groups=JSON.parse(JSON.stringify(f)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const a=t.index;a!==null&&this.setIndex(a.clone());const s=t.attributes;for(const m in s){const _=s[m];this.setAttribute(m,_.clone(i))}const u=t.morphAttributes;for(const m in u){const _=[],g=u[m];for(let v=0,M=g.length;v<M;v++)_.push(g[v].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=t.morphTargetsRelative;const f=t.groups;for(let m=0,_=f.length;m<_;m++){const g=f[m];this.addGroup(g.start,g.count,g.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hy=new Mn,Cs=new sA,bf=new F_,Gy=new ct,Af=new ct,Rf=new ct,Cf=new ct,fm=new ct,wf=new ct,Vy=new ct,Df=new ct;class ba extends Ni{constructor(t=new Zs,i=new r1){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,a=Object.keys(i);if(a.length>0){const s=i[a[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,f=s.length;u<f;u++){const h=s[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(t,i){const a=this.geometry,s=a.attributes.position,u=a.morphAttributes.position,f=a.morphTargetsRelative;i.fromBufferAttribute(s,t);const h=this.morphTargetInfluences;if(u&&h){wf.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const _=h[p],g=u[p];_!==0&&(fm.fromBufferAttribute(g,t),f?wf.addScaledVector(fm,_):wf.addScaledVector(fm.sub(i),_))}i.add(wf)}return i}raycast(t,i){const a=this.geometry,s=this.material,u=this.matrixWorld;s!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),bf.copy(a.boundingSphere),bf.applyMatrix4(u),Cs.copy(t.ray).recast(t.near),!(bf.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(bf,Gy)===null||Cs.origin.distanceToSquared(Gy)>(t.far-t.near)**2))&&(Hy.copy(u).invert(),Cs.copy(t.ray).applyMatrix4(Hy),!(a.boundingBox!==null&&Cs.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,i,Cs)))}_computeIntersections(t,i,a){let s;const u=this.geometry,f=this.material,h=u.index,p=u.attributes.position,m=u.attributes.uv,_=u.attributes.uv1,g=u.attributes.normal,v=u.groups,M=u.drawRange;if(h!==null)if(Array.isArray(f))for(let T=0,E=v.length;T<E;T++){const S=v[T],x=f[S.materialIndex],N=Math.max(S.start,M.start),O=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let D=N,P=O;D<P;D+=3){const B=h.getX(D),L=h.getX(D+1),I=h.getX(D+2);s=Uf(this,x,t,a,m,_,g,B,L,I),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=S.materialIndex,i.push(s))}}else{const T=Math.max(0,M.start),E=Math.min(h.count,M.start+M.count);for(let S=T,x=E;S<x;S+=3){const N=h.getX(S),O=h.getX(S+1),D=h.getX(S+2);s=Uf(this,f,t,a,m,_,g,N,O,D),s&&(s.faceIndex=Math.floor(S/3),i.push(s))}}else if(p!==void 0)if(Array.isArray(f))for(let T=0,E=v.length;T<E;T++){const S=v[T],x=f[S.materialIndex],N=Math.max(S.start,M.start),O=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let D=N,P=O;D<P;D+=3){const B=D,L=D+1,I=D+2;s=Uf(this,x,t,a,m,_,g,B,L,I),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=S.materialIndex,i.push(s))}}else{const T=Math.max(0,M.start),E=Math.min(p.count,M.start+M.count);for(let S=T,x=E;S<x;S+=3){const N=S,O=S+1,D=S+2;s=Uf(this,f,t,a,m,_,g,N,O,D),s&&(s.faceIndex=Math.floor(S/3),i.push(s))}}}}function _A(l,t,i,a,s,u,f,h){let p;if(t.side===fi?p=a.intersectTriangle(f,u,s,!0,h):p=a.intersectTriangle(s,u,f,t.side===Jr,h),p===null)return null;Df.copy(h),Df.applyMatrix4(l.matrixWorld);const m=i.ray.origin.distanceTo(Df);return m<i.near||m>i.far?null:{distance:m,point:Df.clone(),object:l}}function Uf(l,t,i,a,s,u,f,h,p,m){l.getVertexPosition(h,Af),l.getVertexPosition(p,Rf),l.getVertexPosition(m,Cf);const _=_A(l,t,i,a,Af,Rf,Cf,Vy);if(_){const g=new ct;oa.getBarycoord(Vy,Af,Rf,Cf,g),s&&(_.uv=oa.getInterpolatedAttribute(s,h,p,m,g,new Oe)),u&&(_.uv1=oa.getInterpolatedAttribute(u,h,p,m,g,new Oe)),f&&(_.normal=oa.getInterpolatedAttribute(f,h,p,m,g,new ct),_.normal.dot(a.direction)>0&&_.normal.multiplyScalar(-1));const v={a:h,b:p,c:m,normal:new ct,materialIndex:0};oa.getNormal(Af,Rf,Cf,v.normal),_.face=v,_.barycoord=g}return _}class Vu extends Zs{constructor(t=1,i=1,a=1,s=1,u=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:a,widthSegments:s,heightSegments:u,depthSegments:f};const h=this;s=Math.floor(s),u=Math.floor(u),f=Math.floor(f);const p=[],m=[],_=[],g=[];let v=0,M=0;T("z","y","x",-1,-1,a,i,t,f,u,0),T("z","y","x",1,-1,a,i,-t,f,u,1),T("x","z","y",1,1,t,a,i,s,f,2),T("x","z","y",1,-1,t,a,-i,s,f,3),T("x","y","z",1,-1,t,i,a,s,u,4),T("x","y","z",-1,-1,t,i,-a,s,u,5),this.setIndex(p),this.setAttribute("position",new Vs(m,3)),this.setAttribute("normal",new Vs(_,3)),this.setAttribute("uv",new Vs(g,2));function T(E,S,x,N,O,D,P,B,L,I,R){const w=D/L,G=P/I,at=D/2,$=P/2,ft=B/2,ut=L+1,X=I+1;let Q=0,Y=0;const mt=new ct;for(let St=0;St<X;St++){const It=St*G-$;for(let Yt=0;Yt<ut;Yt++){const he=Yt*w-at;mt[E]=he*N,mt[S]=It*O,mt[x]=ft,m.push(mt.x,mt.y,mt.z),mt[E]=0,mt[S]=0,mt[x]=B>0?1:-1,_.push(mt.x,mt.y,mt.z),g.push(Yt/L),g.push(1-St/I),Q+=1}}for(let St=0;St<I;St++)for(let It=0;It<L;It++){const Yt=v+It+ut*St,he=v+It+ut*(St+1),b=v+(It+1)+ut*(St+1),H=v+(It+1)+ut*St;p.push(Yt,he,H),p.push(he,b,H),Y+=6}h.addGroup(M,Y,R),M+=Y,v+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vu(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function fl(l){const t={};for(const i in l){t[i]={};for(const a in l[i]){const s=l[i][a];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][a]=null):t[i][a]=s.clone():Array.isArray(s)?t[i][a]=s.slice():t[i][a]=s}}return t}function ni(l){const t={};for(let i=0;i<l.length;i++){const a=fl(l[i]);for(const s in a)t[s]=a[s]}return t}function gA(l){const t=[];for(let i=0;i<l.length;i++)t.push(l[i].clone());return t}function l1(l){const t=l.getRenderTarget();return t===null?l.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}const vA={clone:fl,merge:ni};var xA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class or extends oh{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xA,this.fragmentShader=yA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fl(t.uniforms),this.uniformsGroups=gA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const s in this.uniforms){const f=this.uniforms[s].value;f&&f.isTexture?i.uniforms[s]={type:"t",value:f.toJSON(t).uuid}:f&&f.isColor?i.uniforms[s]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[s]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[s]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[s]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[s]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[s]={type:"m4",value:f.toArray()}:i.uniforms[s]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const a={};for(const s in this.extensions)this.extensions[s]===!0&&(a[s]=!0);return Object.keys(a).length>0&&(i.extensions=a),i}}class u1 extends Ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mn,this.projectionMatrix=new Mn,this.projectionMatrixInverse=new Mn,this.coordinateSystem=ir}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const kr=new ct,ky=new Oe,Xy=new Oe;class sa extends u1{constructor(t=50,i=1,a=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=s,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=__*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(qp*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return __*2*Math.atan(Math.tan(qp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,a){kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(kr.x,kr.y).multiplyScalar(-t/kr.z),kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(kr.x,kr.y).multiplyScalar(-t/kr.z)}getViewSize(t,i){return this.getViewBounds(t,ky,Xy),i.subVectors(Xy,ky)}setViewOffset(t,i,a,s,u,f){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=a,this.view.offsetY=s,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(qp*.5*this.fov)/this.zoom,a=2*i,s=this.aspect*a,u=-.5*s;const f=this.view;if(this.view!==null&&this.view.enabled){const p=f.fullWidth,m=f.fullHeight;u+=f.offsetX*s/p,i-=f.offsetY*a/m,s*=f.width/p,a*=f.height/m}const h=this.filmOffset;h!==0&&(u+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+s,i,i-a,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Zo=-90,Ko=1;class SA extends Ni{constructor(t,i,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new sa(Zo,Ko,t,i);s.layers=this.layers,this.add(s);const u=new sa(Zo,Ko,t,i);u.layers=this.layers,this.add(u);const f=new sa(Zo,Ko,t,i);f.layers=this.layers,this.add(f);const h=new sa(Zo,Ko,t,i);h.layers=this.layers,this.add(h);const p=new sa(Zo,Ko,t,i);p.layers=this.layers,this.add(p);const m=new sa(Zo,Ko,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[a,s,u,f,h,p]=i;for(const m of i)this.remove(m);if(t===ir)a.up.set(0,1,0),a.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Kf)a.up.set(0,-1,0),a.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[u,f,h,p,m,_]=this.children,g=t.getRenderTarget(),v=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;const E=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,t.setRenderTarget(a,0,s),t.render(i,u),t.setRenderTarget(a,1,s),t.render(i,f),t.setRenderTarget(a,2,s),t.render(i,h),t.setRenderTarget(a,3,s),t.render(i,p),t.setRenderTarget(a,4,s),t.render(i,m),a.texture.generateMipmaps=E,t.setRenderTarget(a,5,s),t.render(i,_),t.setRenderTarget(g,v,M),t.xr.enabled=T,a.texture.needsPMREMUpdate=!0}}class c1 extends ii{constructor(t=[],i=ll,a,s,u,f,h,p,m,_){super(t,i,a,s,u,f,h,p,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class MA extends js{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const a={width:t,height:t,depth:1},s=[a,a,a,a,a,a];this.texture=new c1(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:ji}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vu(5,5,5),u=new or({name:"CubemapFromEquirect",uniforms:fl(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:fi,blending:jr});u.uniforms.tEquirect.value=i;const f=new ba(s,u),h=i.minFilter;return i.minFilter===Hs&&(i.minFilter=ji),new SA(1,10,this).update(t,f),i.minFilter=h,f.geometry.dispose(),f.material.dispose(),this}clear(t,i=!0,a=!0,s=!0){const u=t.getRenderTarget();for(let f=0;f<6;f++)t.setRenderTarget(this,f),t.clear(i,a,s);t.setRenderTarget(u)}}class Nf extends Ni{constructor(){super(),this.isGroup=!0,this.type="Group"}}const EA={type:"move"};class hm{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nf,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nf,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ct,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ct),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nf,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ct,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ct),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const a of t.hand.values())this._getHandJoint(i,a)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,a){let s=null,u=null,f=null;const h=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){f=!0;for(const E of t.hand.values()){const S=i.getJointPose(E,a),x=this._getHandJoint(m,E);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const _=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],v=_.position.distanceTo(g.position),M=.02,T=.005;m.inputState.pinching&&v>M+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&v<=M-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(u=i.getPose(t.gripSpace,a),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(s=i.getPose(t.targetRaySpace,a),s===null&&u!==null&&(s=u),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(EA)))}return h!==null&&(h.visible=s!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=f!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const a=new Nf;a.matrixAutoUpdate=!1,a.visible=!1,t.joints[i.jointName]=a,t.add(a)}return t.joints[i.jointName]}}class TA extends Ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sr,this.environmentIntensity=1,this.environmentRotation=new sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const dm=new ct,bA=new ct,AA=new fe;class Os{constructor(t=new ct(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,a,s){return this.normal.set(t,i,a),this.constant=s,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,a){const s=dm.subVectors(a,i).cross(bA.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const a=t.delta(dm),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const u=-(t.start.dot(this.normal)+this.constant)/s;return u<0||u>1?null:i.copy(t.start).addScaledVector(a,u)}intersectsLine(t){const i=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return i<0&&a>0||a<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const a=i||AA.getNormalMatrix(t),s=this.coplanarPoint(dm).applyMatrix4(t),u=this.normal.applyMatrix3(a).normalize();return this.constant=-s.dot(u),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ws=new F_,Lf=new ct;class f1{constructor(t=new Os,i=new Os,a=new Os,s=new Os,u=new Os,f=new Os){this.planes=[t,i,a,s,u,f]}set(t,i,a,s,u,f){const h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(a),h[3].copy(s),h[4].copy(u),h[5].copy(f),this}copy(t){const i=this.planes;for(let a=0;a<6;a++)i[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,i=ir){const a=this.planes,s=t.elements,u=s[0],f=s[1],h=s[2],p=s[3],m=s[4],_=s[5],g=s[6],v=s[7],M=s[8],T=s[9],E=s[10],S=s[11],x=s[12],N=s[13],O=s[14],D=s[15];if(a[0].setComponents(p-u,v-m,S-M,D-x).normalize(),a[1].setComponents(p+u,v+m,S+M,D+x).normalize(),a[2].setComponents(p+f,v+_,S+T,D+N).normalize(),a[3].setComponents(p-f,v-_,S-T,D-N).normalize(),a[4].setComponents(p-h,v-g,S-E,D-O).normalize(),i===ir)a[5].setComponents(p+h,v+g,S+E,D+O).normalize();else if(i===Kf)a[5].setComponents(h,g,E,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ws.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){return ws.center.set(0,0,0),ws.radius=.7071067811865476,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){const i=this.planes,a=t.center,s=-t.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(a)<s)return!1;return!0}intersectsBox(t){const i=this.planes;for(let a=0;a<6;a++){const s=i[a];if(Lf.x=s.normal.x>0?t.max.x:t.min.x,Lf.y=s.normal.y>0?t.max.y:t.min.y,Lf.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lf)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let a=0;a<6;a++)if(i[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class h1 extends ii{constructor(t,i,a=Ws,s,u,f,h=ua,p=ua,m,_=Au){if(_!==Au&&_!==Ru)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,u,f,h,p,_,a,m),this.isDepthTexture=!0,this.image={width:t,height:i},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new B_(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class ku extends Zs{constructor(t=1,i=1,a=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:a,heightSegments:s};const u=t/2,f=i/2,h=Math.floor(a),p=Math.floor(s),m=h+1,_=p+1,g=t/h,v=i/p,M=[],T=[],E=[],S=[];for(let x=0;x<_;x++){const N=x*v-f;for(let O=0;O<m;O++){const D=O*g-u;T.push(D,-N,0),E.push(0,0,1),S.push(O/h),S.push(1-x/p)}}for(let x=0;x<p;x++)for(let N=0;N<h;N++){const O=N+m*x,D=N+m*(x+1),P=N+1+m*(x+1),B=N+1+m*x;M.push(O,D,B),M.push(D,P,B)}this.setIndex(M),this.setAttribute("position",new Vs(T,3)),this.setAttribute("normal",new Vs(E,3)),this.setAttribute("uv",new Vs(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ku(t.width,t.height,t.widthSegments,t.heightSegments)}}class RA extends oh{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ib,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class CA extends oh{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const qy={enabled:!1,files:{},add:function(l,t){this.enabled!==!1&&(this.files[l]=t)},get:function(l){if(this.enabled!==!1)return this.files[l]},remove:function(l){delete this.files[l]},clear:function(){this.files={}}};class wA{constructor(t,i,a){const s=this;let u=!1,f=0,h=0,p;const m=[];this.onStart=void 0,this.onLoad=t,this.onProgress=i,this.onError=a,this.itemStart=function(_){h++,u===!1&&s.onStart!==void 0&&s.onStart(_,f,h),u=!0},this.itemEnd=function(_){f++,s.onProgress!==void 0&&s.onProgress(_,f,h),f===h&&(u=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(_){s.onError!==void 0&&s.onError(_)},this.resolveURL=function(_){return p?p(_):_},this.setURLModifier=function(_){return p=_,this},this.addHandler=function(_,g){return m.push(_,g),this},this.removeHandler=function(_){const g=m.indexOf(_);return g!==-1&&m.splice(g,2),this},this.getHandler=function(_){for(let g=0,v=m.length;g<v;g+=2){const M=m[g],T=m[g+1];if(M.global&&(M.lastIndex=0),M.test(_))return T}return null}}}const DA=new wA;class H_{constructor(t){this.manager=t!==void 0?t:DA,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,i){const a=this;return new Promise(function(s,u){a.load(t,s,i,u)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}H_.DEFAULT_MATERIAL_NAME="__DEFAULT";class UA extends H_{constructor(t){super(t)}load(t,i,a,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const u=this,f=qy.get(t);if(f!==void 0)return u.manager.itemStart(t),setTimeout(function(){i&&i(f),u.manager.itemEnd(t)},0),f;const h=Cu("img");function p(){_(),qy.add(t,this),i&&i(this),u.manager.itemEnd(t)}function m(g){_(),s&&s(g),u.manager.itemError(t),u.manager.itemEnd(t)}function _(){h.removeEventListener("load",p,!1),h.removeEventListener("error",m,!1)}return h.addEventListener("load",p,!1),h.addEventListener("error",m,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),u.manager.itemStart(t),h.src=t,h}}class NA extends H_{constructor(t){super(t)}load(t,i,a,s){const u=new ii,f=new UA(this.manager);return f.setCrossOrigin(this.crossOrigin),f.setPath(this.path),f.load(t,function(h){u.image=h,u.needsUpdate=!0,i!==void 0&&i(u)},a,s),u}}class d1 extends u1{constructor(t=-1,i=1,a=1,s=-1,u=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=a,this.bottom=s,this.near=u,this.far=f,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,a,s,u,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=a,this.view.offsetY=s,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let u=a-t,f=a+t,h=s+i,p=s-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,f=u+m*this.view.width,h-=_*this.view.offsetY,p=h-_*this.view.height}this.projectionMatrix.makeOrthographic(u,f,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class LA extends sa{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function Yy(l,t,i,a){const s=OA(a);switch(i){case WS:return l*t;case ZS:return l*t;case KS:return l*t*2;case QS:return l*t/s.components*s.byteLength;case z_:return l*t/s.components*s.byteLength;case JS:return l*t*2/s.components*s.byteLength;case P_:return l*t*2/s.components*s.byteLength;case jS:return l*t*3/s.components*s.byteLength;case la:return l*t*4/s.components*s.byteLength;case I_:return l*t*4/s.components*s.byteLength;case Bf:case Ff:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*8;case Hf:case Gf:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*16;case qm:case Wm:return Math.max(l,16)*Math.max(t,8)/4;case Xm:case Ym:return Math.max(l,8)*Math.max(t,8)/2;case jm:case Zm:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*8;case Km:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*16;case Qm:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*16;case Jm:return Math.floor((l+4)/5)*Math.floor((t+3)/4)*16;case $m:return Math.floor((l+4)/5)*Math.floor((t+4)/5)*16;case t_:return Math.floor((l+5)/6)*Math.floor((t+4)/5)*16;case e_:return Math.floor((l+5)/6)*Math.floor((t+5)/6)*16;case n_:return Math.floor((l+7)/8)*Math.floor((t+4)/5)*16;case i_:return Math.floor((l+7)/8)*Math.floor((t+5)/6)*16;case a_:return Math.floor((l+7)/8)*Math.floor((t+7)/8)*16;case r_:return Math.floor((l+9)/10)*Math.floor((t+4)/5)*16;case s_:return Math.floor((l+9)/10)*Math.floor((t+5)/6)*16;case o_:return Math.floor((l+9)/10)*Math.floor((t+7)/8)*16;case l_:return Math.floor((l+9)/10)*Math.floor((t+9)/10)*16;case u_:return Math.floor((l+11)/12)*Math.floor((t+9)/10)*16;case c_:return Math.floor((l+11)/12)*Math.floor((t+11)/12)*16;case Vf:case f_:case h_:return Math.ceil(l/4)*Math.ceil(t/4)*16;case $S:case d_:return Math.ceil(l/4)*Math.ceil(t/4)*8;case p_:case m_:return Math.ceil(l/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function OA(l){switch(l){case rr:case XS:return{byteLength:1,components:1};case Tu:case qS:case Bu:return{byteLength:2,components:1};case L_:case O_:return{byteLength:2,components:4};case Ws:case N_:case nr:return{byteLength:4,components:1};case YS:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${l}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:U_}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=U_);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function p1(){let l=null,t=!1,i=null,a=null;function s(u,f){i(u,f),a=l.requestAnimationFrame(s)}return{start:function(){t!==!0&&i!==null&&(a=l.requestAnimationFrame(s),t=!0)},stop:function(){l.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(u){i=u},setContext:function(u){l=u}}}function zA(l){const t=new WeakMap;function i(h,p){const m=h.array,_=h.usage,g=m.byteLength,v=l.createBuffer();l.bindBuffer(p,v),l.bufferData(p,m,_),h.onUploadCallback();let M;if(m instanceof Float32Array)M=l.FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?M=l.HALF_FLOAT:M=l.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=l.SHORT;else if(m instanceof Uint32Array)M=l.UNSIGNED_INT;else if(m instanceof Int32Array)M=l.INT;else if(m instanceof Int8Array)M=l.BYTE;else if(m instanceof Uint8Array)M=l.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=l.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:g}}function a(h,p,m){const _=p.array,g=p.updateRanges;if(l.bindBuffer(m,h),g.length===0)l.bufferSubData(m,0,_);else{g.sort((M,T)=>M.start-T.start);let v=0;for(let M=1;M<g.length;M++){const T=g[v],E=g[M];E.start<=T.start+T.count+1?T.count=Math.max(T.count,E.start+E.count-T.start):(++v,g[v]=E)}g.length=v+1;for(let M=0,T=g.length;M<T;M++){const E=g[M];l.bufferSubData(m,E.start*_.BYTES_PER_ELEMENT,_,E.start,E.count)}p.clearUpdateRanges()}p.onUploadCallback()}function s(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=t.get(h);p&&(l.deleteBuffer(p.buffer),t.delete(h))}function f(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=t.get(h);(!_||_.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=t.get(h);if(m===void 0)t.set(h,i(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(m.buffer,h,p),m.version=h.version}}return{get:s,remove:u,update:f}}var PA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,IA=`#ifdef USE_ALPHAHASH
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
#endif`,BA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,FA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,HA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,GA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,VA=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,kA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,XA=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,qA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,YA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,WA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ZA=`#ifdef USE_IRIDESCENCE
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
#endif`,KA=`#ifdef USE_BUMPMAP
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
#endif`,QA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,JA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$A=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,n2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,i2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,a2=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,r2=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,s2=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,o2=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,l2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h2="gl_FragColor = linearToOutputTexel( gl_FragColor );",d2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,m2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_2=`#ifdef USE_ENVMAP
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
#endif`,g2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,x2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,T2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,C2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,w2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,O2=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,z2=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,P2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,I2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q2=`#if defined( USE_POINTS_UV )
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
#endif`,Y2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,K2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q2=`#ifdef USE_MORPHTARGETS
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
#endif`,J2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tR=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,eR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iR=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,aR=`#ifdef USE_NORMALMAP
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
#endif`,rR=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sR=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oR=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uR=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cR=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,fR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_R=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gR=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,vR=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,xR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,yR=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,SR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,MR=`#ifdef USE_SKINNING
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
#endif`,ER=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,TR=`#ifdef USE_SKINNING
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
#endif`,bR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,RR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,CR=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wR=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,DR=`#ifdef USE_TRANSMISSION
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
#endif`,UR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,PR=`uniform sampler2D t2D;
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
}`,IR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BR=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GR=`#include <common>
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
}`,VR=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,kR=`#define DISTANCE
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
}`,XR=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,qR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,YR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WR=`uniform float scale;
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
}`,jR=`uniform vec3 diffuse;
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
}`,ZR=`#include <common>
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
}`,KR=`uniform vec3 diffuse;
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
}`,QR=`#define LAMBERT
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
}`,JR=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$R=`#define MATCAP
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
}`,tC=`#define MATCAP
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
}`,eC=`#define NORMAL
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
}`,nC=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,iC=`#define PHONG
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
}`,aC=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,rC=`#define STANDARD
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
}`,sC=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,oC=`#define TOON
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
}`,lC=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,uC=`uniform float size;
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
}`,cC=`uniform vec3 diffuse;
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
}`,fC=`#include <common>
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
}`,hC=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dC=`uniform float rotation;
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
}`,pC=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:PA,alphahash_pars_fragment:IA,alphamap_fragment:BA,alphamap_pars_fragment:FA,alphatest_fragment:HA,alphatest_pars_fragment:GA,aomap_fragment:VA,aomap_pars_fragment:kA,batching_pars_vertex:XA,batching_vertex:qA,begin_vertex:YA,beginnormal_vertex:WA,bsdfs:jA,iridescence_fragment:ZA,bumpmap_pars_fragment:KA,clipping_planes_fragment:QA,clipping_planes_pars_fragment:JA,clipping_planes_pars_vertex:$A,clipping_planes_vertex:t2,color_fragment:e2,color_pars_fragment:n2,color_pars_vertex:i2,color_vertex:a2,common:r2,cube_uv_reflection_fragment:s2,defaultnormal_vertex:o2,displacementmap_pars_vertex:l2,displacementmap_vertex:u2,emissivemap_fragment:c2,emissivemap_pars_fragment:f2,colorspace_fragment:h2,colorspace_pars_fragment:d2,envmap_fragment:p2,envmap_common_pars_fragment:m2,envmap_pars_fragment:_2,envmap_pars_vertex:g2,envmap_physical_pars_fragment:C2,envmap_vertex:v2,fog_vertex:x2,fog_pars_vertex:y2,fog_fragment:S2,fog_pars_fragment:M2,gradientmap_pars_fragment:E2,lightmap_pars_fragment:T2,lights_lambert_fragment:b2,lights_lambert_pars_fragment:A2,lights_pars_begin:R2,lights_toon_fragment:w2,lights_toon_pars_fragment:D2,lights_phong_fragment:U2,lights_phong_pars_fragment:N2,lights_physical_fragment:L2,lights_physical_pars_fragment:O2,lights_fragment_begin:z2,lights_fragment_maps:P2,lights_fragment_end:I2,logdepthbuf_fragment:B2,logdepthbuf_pars_fragment:F2,logdepthbuf_pars_vertex:H2,logdepthbuf_vertex:G2,map_fragment:V2,map_pars_fragment:k2,map_particle_fragment:X2,map_particle_pars_fragment:q2,metalnessmap_fragment:Y2,metalnessmap_pars_fragment:W2,morphinstance_vertex:j2,morphcolor_vertex:Z2,morphnormal_vertex:K2,morphtarget_pars_vertex:Q2,morphtarget_vertex:J2,normal_fragment_begin:$2,normal_fragment_maps:tR,normal_pars_fragment:eR,normal_pars_vertex:nR,normal_vertex:iR,normalmap_pars_fragment:aR,clearcoat_normal_fragment_begin:rR,clearcoat_normal_fragment_maps:sR,clearcoat_pars_fragment:oR,iridescence_pars_fragment:lR,opaque_fragment:uR,packing:cR,premultiplied_alpha_fragment:fR,project_vertex:hR,dithering_fragment:dR,dithering_pars_fragment:pR,roughnessmap_fragment:mR,roughnessmap_pars_fragment:_R,shadowmap_pars_fragment:gR,shadowmap_pars_vertex:vR,shadowmap_vertex:xR,shadowmask_pars_fragment:yR,skinbase_vertex:SR,skinning_pars_vertex:MR,skinning_vertex:ER,skinnormal_vertex:TR,specularmap_fragment:bR,specularmap_pars_fragment:AR,tonemapping_fragment:RR,tonemapping_pars_fragment:CR,transmission_fragment:wR,transmission_pars_fragment:DR,uv_pars_fragment:UR,uv_pars_vertex:NR,uv_vertex:LR,worldpos_vertex:OR,background_vert:zR,background_frag:PR,backgroundCube_vert:IR,backgroundCube_frag:BR,cube_vert:FR,cube_frag:HR,depth_vert:GR,depth_frag:VR,distanceRGBA_vert:kR,distanceRGBA_frag:XR,equirect_vert:qR,equirect_frag:YR,linedashed_vert:WR,linedashed_frag:jR,meshbasic_vert:ZR,meshbasic_frag:KR,meshlambert_vert:QR,meshlambert_frag:JR,meshmatcap_vert:$R,meshmatcap_frag:tC,meshnormal_vert:eC,meshnormal_frag:nC,meshphong_vert:iC,meshphong_frag:aC,meshphysical_vert:rC,meshphysical_frag:sC,meshtoon_vert:oC,meshtoon_frag:lC,points_vert:uC,points_frag:cC,shadow_vert:fC,shadow_frag:hC,sprite_vert:dC,sprite_frag:pC},Ot={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Ea={basic:{uniforms:ni([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:ni([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ke(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:ni([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:ni([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:ni([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new ke(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:ni([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:ni([Ot.points,Ot.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:ni([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:ni([Ot.common,Ot.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:ni([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:ni([Ot.sprite,Ot.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:ni([Ot.common,Ot.displacementmap,{referencePosition:{value:new ct},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:ni([Ot.lights,Ot.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Ea.physical={uniforms:ni([Ea.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const Of={r:0,b:0,g:0},Ds=new sr,mC=new Mn;function _C(l,t,i,a,s,u,f){const h=new ke(0);let p=u===!0?0:1,m,_,g=null,v=0,M=null;function T(O){let D=O.isScene===!0?O.background:null;return D&&D.isTexture&&(D=(O.backgroundBlurriness>0?i:t).get(D)),D}function E(O){let D=!1;const P=T(O);P===null?x(h,p):P&&P.isColor&&(x(P,1),D=!0);const B=l.xr.getEnvironmentBlendMode();B==="additive"?a.buffers.color.setClear(0,0,0,1,f):B==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,f),(l.autoClear||D)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),l.clear(l.autoClearColor,l.autoClearDepth,l.autoClearStencil))}function S(O,D){const P=T(D);P&&(P.isCubeTexture||P.mapping===sh)?(_===void 0&&(_=new ba(new Vu(1,1,1),new or({name:"BackgroundCubeMaterial",uniforms:fl(Ea.backgroundCube.uniforms),vertexShader:Ea.backgroundCube.vertexShader,fragmentShader:Ea.backgroundCube.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(B,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(_)),Ds.copy(D.backgroundRotation),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),_.material.uniforms.envMap.value=P,_.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(mC.makeRotationFromEuler(Ds)),_.material.toneMapped=Ne.getTransfer(P.colorSpace)!==Ge,(g!==P||v!==P.version||M!==l.toneMapping)&&(_.material.needsUpdate=!0,g=P,v=P.version,M=l.toneMapping),_.layers.enableAll(),O.unshift(_,_.geometry,_.material,0,0,null)):P&&P.isTexture&&(m===void 0&&(m=new ba(new ku(2,2),new or({name:"BackgroundMaterial",uniforms:fl(Ea.background.uniforms),vertexShader:Ea.background.vertexShader,fragmentShader:Ea.background.fragmentShader,side:Jr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(m)),m.material.uniforms.t2D.value=P,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.toneMapped=Ne.getTransfer(P.colorSpace)!==Ge,P.matrixAutoUpdate===!0&&P.updateMatrix(),m.material.uniforms.uvTransform.value.copy(P.matrix),(g!==P||v!==P.version||M!==l.toneMapping)&&(m.material.needsUpdate=!0,g=P,v=P.version,M=l.toneMapping),m.layers.enableAll(),O.unshift(m,m.geometry,m.material,0,0,null))}function x(O,D){O.getRGB(Of,l1(l)),a.buffers.color.setClear(Of.r,Of.g,Of.b,D,f)}function N(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(O,D=1){h.set(O),p=D,x(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(O){p=O,x(h,p)},render:E,addToRenderList:S,dispose:N}}function gC(l,t){const i=l.getParameter(l.MAX_VERTEX_ATTRIBS),a={},s=v(null);let u=s,f=!1;function h(w,G,at,$,ft){let ut=!1;const X=g($,at,G);u!==X&&(u=X,m(u.object)),ut=M(w,$,at,ft),ut&&T(w,$,at,ft),ft!==null&&t.update(ft,l.ELEMENT_ARRAY_BUFFER),(ut||f)&&(f=!1,D(w,G,at,$),ft!==null&&l.bindBuffer(l.ELEMENT_ARRAY_BUFFER,t.get(ft).buffer))}function p(){return l.createVertexArray()}function m(w){return l.bindVertexArray(w)}function _(w){return l.deleteVertexArray(w)}function g(w,G,at){const $=at.wireframe===!0;let ft=a[w.id];ft===void 0&&(ft={},a[w.id]=ft);let ut=ft[G.id];ut===void 0&&(ut={},ft[G.id]=ut);let X=ut[$];return X===void 0&&(X=v(p()),ut[$]=X),X}function v(w){const G=[],at=[],$=[];for(let ft=0;ft<i;ft++)G[ft]=0,at[ft]=0,$[ft]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:at,attributeDivisors:$,object:w,attributes:{},index:null}}function M(w,G,at,$){const ft=u.attributes,ut=G.attributes;let X=0;const Q=at.getAttributes();for(const Y in Q)if(Q[Y].location>=0){const St=ft[Y];let It=ut[Y];if(It===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(It=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(It=w.instanceColor)),St===void 0||St.attribute!==It||It&&St.data!==It.data)return!0;X++}return u.attributesNum!==X||u.index!==$}function T(w,G,at,$){const ft={},ut=G.attributes;let X=0;const Q=at.getAttributes();for(const Y in Q)if(Q[Y].location>=0){let St=ut[Y];St===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(St=w.instanceColor));const It={};It.attribute=St,St&&St.data&&(It.data=St.data),ft[Y]=It,X++}u.attributes=ft,u.attributesNum=X,u.index=$}function E(){const w=u.newAttributes;for(let G=0,at=w.length;G<at;G++)w[G]=0}function S(w){x(w,0)}function x(w,G){const at=u.newAttributes,$=u.enabledAttributes,ft=u.attributeDivisors;at[w]=1,$[w]===0&&(l.enableVertexAttribArray(w),$[w]=1),ft[w]!==G&&(l.vertexAttribDivisor(w,G),ft[w]=G)}function N(){const w=u.newAttributes,G=u.enabledAttributes;for(let at=0,$=G.length;at<$;at++)G[at]!==w[at]&&(l.disableVertexAttribArray(at),G[at]=0)}function O(w,G,at,$,ft,ut,X){X===!0?l.vertexAttribIPointer(w,G,at,ft,ut):l.vertexAttribPointer(w,G,at,$,ft,ut)}function D(w,G,at,$){E();const ft=$.attributes,ut=at.getAttributes(),X=G.defaultAttributeValues;for(const Q in ut){const Y=ut[Q];if(Y.location>=0){let mt=ft[Q];if(mt===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(mt=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(mt=w.instanceColor)),mt!==void 0){const St=mt.normalized,It=mt.itemSize,Yt=t.get(mt);if(Yt===void 0)continue;const he=Yt.buffer,b=Yt.type,H=Yt.bytesPerElement,st=b===l.INT||b===l.UNSIGNED_INT||mt.gpuType===N_;if(mt.isInterleavedBufferAttribute){const it=mt.data,xt=it.stride,bt=mt.offset;if(it.isInstancedInterleavedBuffer){for(let Ct=0;Ct<Y.locationSize;Ct++)x(Y.location+Ct,it.meshPerAttribute);w.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ct=0;Ct<Y.locationSize;Ct++)S(Y.location+Ct);l.bindBuffer(l.ARRAY_BUFFER,he);for(let Ct=0;Ct<Y.locationSize;Ct++)O(Y.location+Ct,It/Y.locationSize,b,St,xt*H,(bt+It/Y.locationSize*Ct)*H,st)}else{if(mt.isInstancedBufferAttribute){for(let it=0;it<Y.locationSize;it++)x(Y.location+it,mt.meshPerAttribute);w.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let it=0;it<Y.locationSize;it++)S(Y.location+it);l.bindBuffer(l.ARRAY_BUFFER,he);for(let it=0;it<Y.locationSize;it++)O(Y.location+it,It/Y.locationSize,b,St,It*H,It/Y.locationSize*it*H,st)}}else if(X!==void 0){const St=X[Q];if(St!==void 0)switch(St.length){case 2:l.vertexAttrib2fv(Y.location,St);break;case 3:l.vertexAttrib3fv(Y.location,St);break;case 4:l.vertexAttrib4fv(Y.location,St);break;default:l.vertexAttrib1fv(Y.location,St)}}}}N()}function P(){I();for(const w in a){const G=a[w];for(const at in G){const $=G[at];for(const ft in $)_($[ft].object),delete $[ft];delete G[at]}delete a[w]}}function B(w){if(a[w.id]===void 0)return;const G=a[w.id];for(const at in G){const $=G[at];for(const ft in $)_($[ft].object),delete $[ft];delete G[at]}delete a[w.id]}function L(w){for(const G in a){const at=a[G];if(at[w.id]===void 0)continue;const $=at[w.id];for(const ft in $)_($[ft].object),delete $[ft];delete at[w.id]}}function I(){R(),f=!0,u!==s&&(u=s,m(u.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:h,reset:I,resetDefaultState:R,dispose:P,releaseStatesOfGeometry:B,releaseStatesOfProgram:L,initAttributes:E,enableAttribute:S,disableUnusedAttributes:N}}function vC(l,t,i){let a;function s(m){a=m}function u(m,_){l.drawArrays(a,m,_),i.update(_,a,1)}function f(m,_,g){g!==0&&(l.drawArraysInstanced(a,m,_,g),i.update(_,a,g))}function h(m,_,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,m,0,_,0,g);let M=0;for(let T=0;T<g;T++)M+=_[T];i.update(M,a,1)}function p(m,_,g,v){if(g===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<m.length;T++)f(m[T],_[T],v[T]);else{M.multiDrawArraysInstancedWEBGL(a,m,0,_,0,v,0,g);let T=0;for(let E=0;E<g;E++)T+=_[E]*v[E];i.update(T,a,1)}}this.setMode=s,this.render=u,this.renderInstances=f,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function xC(l,t,i,a){let s;function u(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");s=l.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function f(L){return!(L!==la&&a.convert(L)!==l.getParameter(l.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(L){const I=L===Bu&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==rr&&a.convert(L)!==l.getParameter(l.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==nr&&!I)}function p(L){if(L==="highp"){if(l.getShaderPrecisionFormat(l.VERTEX_SHADER,l.HIGH_FLOAT).precision>0&&l.getShaderPrecisionFormat(l.FRAGMENT_SHADER,l.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&l.getShaderPrecisionFormat(l.VERTEX_SHADER,l.MEDIUM_FLOAT).precision>0&&l.getShaderPrecisionFormat(l.FRAGMENT_SHADER,l.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=p(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const g=i.logarithmicDepthBuffer===!0,v=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),M=l.getParameter(l.MAX_TEXTURE_IMAGE_UNITS),T=l.getParameter(l.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=l.getParameter(l.MAX_TEXTURE_SIZE),S=l.getParameter(l.MAX_CUBE_MAP_TEXTURE_SIZE),x=l.getParameter(l.MAX_VERTEX_ATTRIBS),N=l.getParameter(l.MAX_VERTEX_UNIFORM_VECTORS),O=l.getParameter(l.MAX_VARYING_VECTORS),D=l.getParameter(l.MAX_FRAGMENT_UNIFORM_VECTORS),P=T>0,B=l.getParameter(l.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:f,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:g,reverseDepthBuffer:v,maxTextures:M,maxVertexTextures:T,maxTextureSize:E,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:N,maxVaryings:O,maxFragmentUniforms:D,vertexTextures:P,maxSamples:B}}function yC(l){const t=this;let i=null,a=0,s=!1,u=!1;const f=new Os,h=new fe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const M=g.length!==0||v||a!==0||s;return s=v,a=g.length,M},this.beginShadows=function(){u=!0,_(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(g,v){i=_(g,v,0)},this.setState=function(g,v,M){const T=g.clippingPlanes,E=g.clipIntersection,S=g.clipShadows,x=l.get(g);if(!s||T===null||T.length===0||u&&!S)u?_(null):m();else{const N=u?0:a,O=N*4;let D=x.clippingState||null;p.value=D,D=_(T,v,O,M);for(let P=0;P!==O;++P)D[P]=i[P];x.clippingState=D,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=N}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function _(g,v,M,T){const E=g!==null?g.length:0;let S=null;if(E!==0){if(S=p.value,T!==!0||S===null){const x=M+E*4,N=v.matrixWorldInverse;h.getNormalMatrix(N),(S===null||S.length<x)&&(S=new Float32Array(x));for(let O=0,D=M;O!==E;++O,D+=4)f.copy(g[O]).applyMatrix4(N,h),f.normal.toArray(S,D),S[D+3]=f.constant}p.value=S,p.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,S}}function SC(l){let t=new WeakMap;function i(f,h){return h===Hm?f.mapping=ll:h===Gm&&(f.mapping=ul),f}function a(f){if(f&&f.isTexture){const h=f.mapping;if(h===Hm||h===Gm)if(t.has(f)){const p=t.get(f).texture;return i(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const m=new MA(p.height);return m.fromEquirectangularTexture(l,f),t.set(f,m),f.addEventListener("dispose",s),i(m.texture,f.mapping)}else return null}}return f}function s(f){const h=f.target;h.removeEventListener("dispose",s);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function u(){t=new WeakMap}return{get:a,dispose:u}}const $o=4,Wy=[.125,.215,.35,.446,.526,.582],Bs=20,pm=new d1,jy=new ke;let mm=null,_m=0,gm=0,vm=!1;const zs=(1+Math.sqrt(5))/2,Qo=1/zs,Zy=[new ct(-zs,Qo,0),new ct(zs,Qo,0),new ct(-Qo,0,zs),new ct(Qo,0,zs),new ct(0,zs,-Qo),new ct(0,zs,Qo),new ct(-1,1,-1),new ct(1,1,-1),new ct(-1,1,1),new ct(1,1,1)],MC=new ct;class Ky{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,a=.1,s=100,u={}){const{size:f=256,position:h=MC}=u;mm=this._renderer.getRenderTarget(),_m=this._renderer.getActiveCubeFace(),gm=this._renderer.getActiveMipmapLevel(),vm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(t,a,s,p,h),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$y(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(mm,_m,gm),this._renderer.xr.enabled=vm,t.scissorTest=!1,zf(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===ll||t.mapping===ul?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),mm=this._renderer.getRenderTarget(),_m=this._renderer.getActiveCubeFace(),gm=this._renderer.getActiveMipmapLevel(),vm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=i||this._allocateTargets();return this._textureToCubeUV(t,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,a={magFilter:ji,minFilter:ji,generateMipmaps:!1,type:Bu,format:la,colorSpace:cl,depthBuffer:!1},s=Qy(t,i,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qy(t,i,a);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=EC(u)),this._blurMaterial=TC(u,t,i)}return s}_compileMaterial(t){const i=new ba(this._lodPlanes[0],t);this._renderer.compile(i,pm)}_sceneToCubeUV(t,i,a,s,u){const p=new sa(90,1,i,a),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,M=g.toneMapping;g.getClearColor(jy),g.toneMapping=Zr,g.autoClear=!1;const T=new r1({name:"PMREM.Background",side:fi,depthWrite:!1,depthTest:!1}),E=new ba(new Vu,T);let S=!1;const x=t.background;x?x.isColor&&(T.color.copy(x),t.background=null,S=!0):(T.color.copy(jy),S=!0);for(let N=0;N<6;N++){const O=N%3;O===0?(p.up.set(0,m[N],0),p.position.set(u.x,u.y,u.z),p.lookAt(u.x+_[N],u.y,u.z)):O===1?(p.up.set(0,0,m[N]),p.position.set(u.x,u.y,u.z),p.lookAt(u.x,u.y+_[N],u.z)):(p.up.set(0,m[N],0),p.position.set(u.x,u.y,u.z),p.lookAt(u.x,u.y,u.z+_[N]));const D=this._cubeSize;zf(s,O*D,N>2?D:0,D,D),g.setRenderTarget(s),S&&g.render(E,p),g.render(t,p)}E.geometry.dispose(),E.material.dispose(),g.toneMapping=M,g.autoClear=v,t.background=x}_textureToCubeUV(t,i){const a=this._renderer,s=t.mapping===ll||t.mapping===ul;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$y()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jy());const u=s?this._cubemapMaterial:this._equirectMaterial,f=new ba(this._lodPlanes[0],u),h=u.uniforms;h.envMap.value=t;const p=this._cubeSize;zf(i,0,0,3*p,2*p),a.setRenderTarget(i),a.render(f,pm)}_applyPMREM(t){const i=this._renderer,a=i.autoClear;i.autoClear=!1;const s=this._lodPlanes.length;for(let u=1;u<s;u++){const f=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),h=Zy[(s-u-1)%Zy.length];this._blur(t,u-1,u,f,h)}i.autoClear=a}_blur(t,i,a,s,u){const f=this._pingPongRenderTarget;this._halfBlur(t,f,i,a,s,"latitudinal",u),this._halfBlur(f,t,a,a,s,"longitudinal",u)}_halfBlur(t,i,a,s,u,f,h){const p=this._renderer,m=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,g=new ba(this._lodPlanes[s],m),v=m.uniforms,M=this._sizeLods[a]-1,T=isFinite(u)?Math.PI/(2*M):2*Math.PI/(2*Bs-1),E=u/T,S=isFinite(u)?1+Math.floor(_*E):Bs;S>Bs&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Bs}`);const x=[];let N=0;for(let L=0;L<Bs;++L){const I=L/E,R=Math.exp(-I*I/2);x.push(R),L===0?N+=R:L<S&&(N+=2*R)}for(let L=0;L<x.length;L++)x[L]=x[L]/N;v.envMap.value=t.texture,v.samples.value=S,v.weights.value=x,v.latitudinal.value=f==="latitudinal",h&&(v.poleAxis.value=h);const{_lodMax:O}=this;v.dTheta.value=T,v.mipInt.value=O-a;const D=this._sizeLods[s],P=3*D*(s>O-$o?s-O+$o:0),B=4*(this._cubeSize-D);zf(i,P,B,3*D,2*D),p.setRenderTarget(i),p.render(g,pm)}}function EC(l){const t=[],i=[],a=[];let s=l;const u=l-$o+1+Wy.length;for(let f=0;f<u;f++){const h=Math.pow(2,s);i.push(h);let p=1/h;f>l-$o?p=Wy[f-l+$o-1]:f===0&&(p=0),a.push(p);const m=1/(h-2),_=-m,g=1+m,v=[_,_,g,_,g,g,_,_,g,g,_,g],M=6,T=6,E=3,S=2,x=1,N=new Float32Array(E*T*M),O=new Float32Array(S*T*M),D=new Float32Array(x*T*M);for(let B=0;B<M;B++){const L=B%3*2/3-1,I=B>2?0:-1,R=[L,I,0,L+2/3,I,0,L+2/3,I+1,0,L,I,0,L+2/3,I+1,0,L,I+1,0];N.set(R,E*T*B),O.set(v,S*T*B);const w=[B,B,B,B,B,B];D.set(w,x*T*B)}const P=new Zs;P.setAttribute("position",new Ra(N,E)),P.setAttribute("uv",new Ra(O,S)),P.setAttribute("faceIndex",new Ra(D,x)),t.push(P),s>$o&&s--}return{lodPlanes:t,sizeLods:i,sigmas:a}}function Qy(l,t,i){const a=new js(l,t,i);return a.texture.mapping=sh,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function zf(l,t,i,a,s){l.viewport.set(t,i,a,s),l.scissor.set(t,i,a,s)}function TC(l,t,i){const a=new Float32Array(Bs),s=new ct(0,1,0);return new or({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${l}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:G_(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:jr,depthTest:!1,depthWrite:!1})}function Jy(){return new or({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:G_(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:jr,depthTest:!1,depthWrite:!1})}function $y(){return new or({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:G_(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jr,depthTest:!1,depthWrite:!1})}function G_(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function bC(l){let t=new WeakMap,i=null;function a(h){if(h&&h.isTexture){const p=h.mapping,m=p===Hm||p===Gm,_=p===ll||p===ul;if(m||_){let g=t.get(h);const v=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==v)return i===null&&(i=new Ky(l)),g=m?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const M=h.image;return m&&M&&M.height>0||_&&M&&s(M)?(i===null&&(i=new Ky(l)),g=m?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function s(h){let p=0;const m=6;for(let _=0;_<m;_++)h[_]!==void 0&&p++;return p===m}function u(h){const p=h.target;p.removeEventListener("dispose",u);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:f}}function AC(l){const t={};function i(a){if(t[a]!==void 0)return t[a];let s;switch(a){case"WEBGL_depth_texture":s=l.getExtension("WEBGL_depth_texture")||l.getExtension("MOZ_WEBGL_depth_texture")||l.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=l.getExtension("EXT_texture_filter_anisotropic")||l.getExtension("MOZ_EXT_texture_filter_anisotropic")||l.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=l.getExtension("WEBGL_compressed_texture_s3tc")||l.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||l.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=l.getExtension("WEBGL_compressed_texture_pvrtc")||l.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=l.getExtension(a)}return t[a]=s,s}return{has:function(a){return i(a)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(a){const s=i(a);return s===null&&kf("THREE.WebGLRenderer: "+a+" extension not supported."),s}}}function RC(l,t,i,a){const s={},u=new WeakMap;function f(g){const v=g.target;v.index!==null&&t.remove(v.index);for(const T in v.attributes)t.remove(v.attributes[T]);v.removeEventListener("dispose",f),delete s[v.id];const M=u.get(v);M&&(t.remove(M),u.delete(v)),a.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function h(g,v){return s[v.id]===!0||(v.addEventListener("dispose",f),s[v.id]=!0,i.memory.geometries++),v}function p(g){const v=g.attributes;for(const M in v)t.update(v[M],l.ARRAY_BUFFER)}function m(g){const v=[],M=g.index,T=g.attributes.position;let E=0;if(M!==null){const N=M.array;E=M.version;for(let O=0,D=N.length;O<D;O+=3){const P=N[O+0],B=N[O+1],L=N[O+2];v.push(P,B,B,L,L,P)}}else if(T!==void 0){const N=T.array;E=T.version;for(let O=0,D=N.length/3-1;O<D;O+=3){const P=O+0,B=O+1,L=O+2;v.push(P,B,B,L,L,P)}}else return;const S=new(e1(v)?o1:s1)(v,1);S.version=E;const x=u.get(g);x&&t.remove(x),u.set(g,S)}function _(g){const v=u.get(g);if(v){const M=g.index;M!==null&&v.version<M.version&&m(g)}else m(g);return u.get(g)}return{get:h,update:p,getWireframeAttribute:_}}function CC(l,t,i){let a;function s(v){a=v}let u,f;function h(v){u=v.type,f=v.bytesPerElement}function p(v,M){l.drawElements(a,M,u,v*f),i.update(M,a,1)}function m(v,M,T){T!==0&&(l.drawElementsInstanced(a,M,u,v*f,T),i.update(M,a,T))}function _(v,M,T){if(T===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,M,0,u,v,0,T);let S=0;for(let x=0;x<T;x++)S+=M[x];i.update(S,a,1)}function g(v,M,T,E){if(T===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let x=0;x<v.length;x++)m(v[x]/f,M[x],E[x]);else{S.multiDrawElementsInstancedWEBGL(a,M,0,u,v,0,E,0,T);let x=0;for(let N=0;N<T;N++)x+=M[N]*E[N];i.update(x,a,1)}}this.setMode=s,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function wC(l){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function a(u,f,h){switch(i.calls++,f){case l.TRIANGLES:i.triangles+=h*(u/3);break;case l.LINES:i.lines+=h*(u/2);break;case l.LINE_STRIP:i.lines+=h*(u-1);break;case l.LINE_LOOP:i.lines+=h*u;break;case l.POINTS:i.points+=h*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function s(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:s,update:a}}function DC(l,t,i){const a=new WeakMap,s=new pn;function u(f,h,p){const m=f.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=_!==void 0?_.length:0;let v=a.get(h);if(v===void 0||v.count!==g){let w=function(){I.dispose(),a.delete(h),h.removeEventListener("dispose",w)};var M=w;v!==void 0&&v.texture.dispose();const T=h.morphAttributes.position!==void 0,E=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],N=h.morphAttributes.normal||[],O=h.morphAttributes.color||[];let D=0;T===!0&&(D=1),E===!0&&(D=2),S===!0&&(D=3);let P=h.attributes.position.count*D,B=1;P>t.maxTextureSize&&(B=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const L=new Float32Array(P*B*4*g),I=new n1(L,P,B,g);I.type=nr,I.needsUpdate=!0;const R=D*4;for(let G=0;G<g;G++){const at=x[G],$=N[G],ft=O[G],ut=P*B*4*G;for(let X=0;X<at.count;X++){const Q=X*R;T===!0&&(s.fromBufferAttribute(at,X),L[ut+Q+0]=s.x,L[ut+Q+1]=s.y,L[ut+Q+2]=s.z,L[ut+Q+3]=0),E===!0&&(s.fromBufferAttribute($,X),L[ut+Q+4]=s.x,L[ut+Q+5]=s.y,L[ut+Q+6]=s.z,L[ut+Q+7]=0),S===!0&&(s.fromBufferAttribute(ft,X),L[ut+Q+8]=s.x,L[ut+Q+9]=s.y,L[ut+Q+10]=s.z,L[ut+Q+11]=ft.itemSize===4?s.w:1)}}v={count:g,texture:I,size:new Oe(P,B)},a.set(h,v),h.addEventListener("dispose",w)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)p.getUniforms().setValue(l,"morphTexture",f.morphTexture,i);else{let T=0;for(let S=0;S<m.length;S++)T+=m[S];const E=h.morphTargetsRelative?1:1-T;p.getUniforms().setValue(l,"morphTargetBaseInfluence",E),p.getUniforms().setValue(l,"morphTargetInfluences",m)}p.getUniforms().setValue(l,"morphTargetsTexture",v.texture,i),p.getUniforms().setValue(l,"morphTargetsTextureSize",v.size)}return{update:u}}function UC(l,t,i,a){let s=new WeakMap;function u(p){const m=a.render.frame,_=p.geometry,g=t.get(p,_);if(s.get(g)!==m&&(t.update(g),s.set(g,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),s.get(p)!==m&&(i.update(p.instanceMatrix,l.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,l.ARRAY_BUFFER),s.set(p,m))),p.isSkinnedMesh){const v=p.skeleton;s.get(v)!==m&&(v.update(),s.set(v,m))}return g}function f(){s=new WeakMap}function h(p){const m=p.target;m.removeEventListener("dispose",h),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:u,dispose:f}}const m1=new ii,tS=new h1(1,1),_1=new n1,g1=new aA,v1=new c1,eS=[],nS=[],iS=new Float32Array(16),aS=new Float32Array(9),rS=new Float32Array(4);function vl(l,t,i){const a=l[0];if(a<=0||a>0)return l;const s=t*i;let u=eS[s];if(u===void 0&&(u=new Float32Array(s),eS[s]=u),t!==0){a.toArray(u,0);for(let f=1,h=0;f!==t;++f)h+=i,l[f].toArray(u,h)}return u}function bn(l,t){if(l.length!==t.length)return!1;for(let i=0,a=l.length;i<a;i++)if(l[i]!==t[i])return!1;return!0}function An(l,t){for(let i=0,a=t.length;i<a;i++)l[i]=t[i]}function lh(l,t){let i=nS[t];i===void 0&&(i=new Int32Array(t),nS[t]=i);for(let a=0;a!==t;++a)i[a]=l.allocateTextureUnit();return i}function NC(l,t){const i=this.cache;i[0]!==t&&(l.uniform1f(this.addr,t),i[0]=t)}function LC(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(l.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(bn(i,t))return;l.uniform2fv(this.addr,t),An(i,t)}}function OC(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(l.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(l.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(bn(i,t))return;l.uniform3fv(this.addr,t),An(i,t)}}function zC(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(l.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(bn(i,t))return;l.uniform4fv(this.addr,t),An(i,t)}}function PC(l,t){const i=this.cache,a=t.elements;if(a===void 0){if(bn(i,t))return;l.uniformMatrix2fv(this.addr,!1,t),An(i,t)}else{if(bn(i,a))return;rS.set(a),l.uniformMatrix2fv(this.addr,!1,rS),An(i,a)}}function IC(l,t){const i=this.cache,a=t.elements;if(a===void 0){if(bn(i,t))return;l.uniformMatrix3fv(this.addr,!1,t),An(i,t)}else{if(bn(i,a))return;aS.set(a),l.uniformMatrix3fv(this.addr,!1,aS),An(i,a)}}function BC(l,t){const i=this.cache,a=t.elements;if(a===void 0){if(bn(i,t))return;l.uniformMatrix4fv(this.addr,!1,t),An(i,t)}else{if(bn(i,a))return;iS.set(a),l.uniformMatrix4fv(this.addr,!1,iS),An(i,a)}}function FC(l,t){const i=this.cache;i[0]!==t&&(l.uniform1i(this.addr,t),i[0]=t)}function HC(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(l.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(bn(i,t))return;l.uniform2iv(this.addr,t),An(i,t)}}function GC(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(l.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(bn(i,t))return;l.uniform3iv(this.addr,t),An(i,t)}}function VC(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(l.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(bn(i,t))return;l.uniform4iv(this.addr,t),An(i,t)}}function kC(l,t){const i=this.cache;i[0]!==t&&(l.uniform1ui(this.addr,t),i[0]=t)}function XC(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(l.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(bn(i,t))return;l.uniform2uiv(this.addr,t),An(i,t)}}function qC(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(l.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(bn(i,t))return;l.uniform3uiv(this.addr,t),An(i,t)}}function YC(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(l.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(bn(i,t))return;l.uniform4uiv(this.addr,t),An(i,t)}}function WC(l,t,i){const a=this.cache,s=i.allocateTextureUnit();a[0]!==s&&(l.uniform1i(this.addr,s),a[0]=s);let u;this.type===l.SAMPLER_2D_SHADOW?(tS.compareFunction=t1,u=tS):u=m1,i.setTexture2D(t||u,s)}function jC(l,t,i){const a=this.cache,s=i.allocateTextureUnit();a[0]!==s&&(l.uniform1i(this.addr,s),a[0]=s),i.setTexture3D(t||g1,s)}function ZC(l,t,i){const a=this.cache,s=i.allocateTextureUnit();a[0]!==s&&(l.uniform1i(this.addr,s),a[0]=s),i.setTextureCube(t||v1,s)}function KC(l,t,i){const a=this.cache,s=i.allocateTextureUnit();a[0]!==s&&(l.uniform1i(this.addr,s),a[0]=s),i.setTexture2DArray(t||_1,s)}function QC(l){switch(l){case 5126:return NC;case 35664:return LC;case 35665:return OC;case 35666:return zC;case 35674:return PC;case 35675:return IC;case 35676:return BC;case 5124:case 35670:return FC;case 35667:case 35671:return HC;case 35668:case 35672:return GC;case 35669:case 35673:return VC;case 5125:return kC;case 36294:return XC;case 36295:return qC;case 36296:return YC;case 35678:case 36198:case 36298:case 36306:case 35682:return WC;case 35679:case 36299:case 36307:return jC;case 35680:case 36300:case 36308:case 36293:return ZC;case 36289:case 36303:case 36311:case 36292:return KC}}function JC(l,t){l.uniform1fv(this.addr,t)}function $C(l,t){const i=vl(t,this.size,2);l.uniform2fv(this.addr,i)}function tw(l,t){const i=vl(t,this.size,3);l.uniform3fv(this.addr,i)}function ew(l,t){const i=vl(t,this.size,4);l.uniform4fv(this.addr,i)}function nw(l,t){const i=vl(t,this.size,4);l.uniformMatrix2fv(this.addr,!1,i)}function iw(l,t){const i=vl(t,this.size,9);l.uniformMatrix3fv(this.addr,!1,i)}function aw(l,t){const i=vl(t,this.size,16);l.uniformMatrix4fv(this.addr,!1,i)}function rw(l,t){l.uniform1iv(this.addr,t)}function sw(l,t){l.uniform2iv(this.addr,t)}function ow(l,t){l.uniform3iv(this.addr,t)}function lw(l,t){l.uniform4iv(this.addr,t)}function uw(l,t){l.uniform1uiv(this.addr,t)}function cw(l,t){l.uniform2uiv(this.addr,t)}function fw(l,t){l.uniform3uiv(this.addr,t)}function hw(l,t){l.uniform4uiv(this.addr,t)}function dw(l,t,i){const a=this.cache,s=t.length,u=lh(i,s);bn(a,u)||(l.uniform1iv(this.addr,u),An(a,u));for(let f=0;f!==s;++f)i.setTexture2D(t[f]||m1,u[f])}function pw(l,t,i){const a=this.cache,s=t.length,u=lh(i,s);bn(a,u)||(l.uniform1iv(this.addr,u),An(a,u));for(let f=0;f!==s;++f)i.setTexture3D(t[f]||g1,u[f])}function mw(l,t,i){const a=this.cache,s=t.length,u=lh(i,s);bn(a,u)||(l.uniform1iv(this.addr,u),An(a,u));for(let f=0;f!==s;++f)i.setTextureCube(t[f]||v1,u[f])}function _w(l,t,i){const a=this.cache,s=t.length,u=lh(i,s);bn(a,u)||(l.uniform1iv(this.addr,u),An(a,u));for(let f=0;f!==s;++f)i.setTexture2DArray(t[f]||_1,u[f])}function gw(l){switch(l){case 5126:return JC;case 35664:return $C;case 35665:return tw;case 35666:return ew;case 35674:return nw;case 35675:return iw;case 35676:return aw;case 5124:case 35670:return rw;case 35667:case 35671:return sw;case 35668:case 35672:return ow;case 35669:case 35673:return lw;case 5125:return uw;case 36294:return cw;case 36295:return fw;case 36296:return hw;case 35678:case 36198:case 36298:case 36306:case 35682:return dw;case 35679:case 36299:case 36307:return pw;case 35680:case 36300:case 36308:case 36293:return mw;case 36289:case 36303:case 36311:case 36292:return _w}}class vw{constructor(t,i,a){this.id=t,this.addr=a,this.cache=[],this.type=i.type,this.setValue=QC(i.type)}}class xw{constructor(t,i,a){this.id=t,this.addr=a,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=gw(i.type)}}class yw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,a){const s=this.seq;for(let u=0,f=s.length;u!==f;++u){const h=s[u];h.setValue(t,i[h.id],a)}}}const xm=/(\w+)(\])?(\[|\.)?/g;function sS(l,t){l.seq.push(t),l.map[t.id]=t}function Sw(l,t,i){const a=l.name,s=a.length;for(xm.lastIndex=0;;){const u=xm.exec(a),f=xm.lastIndex;let h=u[1];const p=u[2]==="]",m=u[3];if(p&&(h=h|0),m===void 0||m==="["&&f+2===s){sS(i,m===void 0?new vw(h,l,t):new xw(h,l,t));break}else{let g=i.map[h];g===void 0&&(g=new yw(h),sS(i,g)),i=g}}}class Xf{constructor(t,i){this.seq=[],this.map={};const a=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let s=0;s<a;++s){const u=t.getActiveUniform(i,s),f=t.getUniformLocation(i,u.name);Sw(u,f,this)}}setValue(t,i,a,s){const u=this.map[i];u!==void 0&&u.setValue(t,a,s)}setOptional(t,i,a){const s=i[a];s!==void 0&&this.setValue(t,a,s)}static upload(t,i,a,s){for(let u=0,f=i.length;u!==f;++u){const h=i[u],p=a[h.id];p.needsUpdate!==!1&&h.setValue(t,p.value,s)}}static seqWithValue(t,i){const a=[];for(let s=0,u=t.length;s!==u;++s){const f=t[s];f.id in i&&a.push(f)}return a}}function oS(l,t,i){const a=l.createShader(t);return l.shaderSource(a,i),l.compileShader(a),a}const Mw=37297;let Ew=0;function Tw(l,t){const i=l.split(`
`),a=[],s=Math.max(t-6,0),u=Math.min(t+6,i.length);for(let f=s;f<u;f++){const h=f+1;a.push(`${h===t?">":" "} ${h}: ${i[f]}`)}return a.join(`
`)}const lS=new fe;function bw(l){Ne._getMatrix(lS,Ne.workingColorSpace,l);const t=`mat3( ${lS.elements.map(i=>i.toFixed(4))} )`;switch(Ne.getTransfer(l)){case Zf:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",l),[t,"LinearTransferOETF"]}}function uS(l,t,i){const a=l.getShaderParameter(t,l.COMPILE_STATUS),s=l.getShaderInfoLog(t).trim();if(a&&s==="")return"";const u=/ERROR: 0:(\d+)/.exec(s);if(u){const f=parseInt(u[1]);return i.toUpperCase()+`

`+s+`

`+Tw(l.getShaderSource(t),f)}else return s}function Aw(l,t){const i=bw(t);return[`vec4 ${l}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Rw(l,t){let i;switch(t){case wb:i="Linear";break;case Db:i="Reinhard";break;case Ub:i="Cineon";break;case Nb:i="ACESFilmic";break;case Ob:i="AgX";break;case zb:i="Neutral";break;case Lb:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+l+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Pf=new ct;function Cw(){Ne.getLuminanceCoefficients(Pf);const l=Pf.x.toFixed(4),t=Pf.y.toFixed(4),i=Pf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${l}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ww(l){return[l.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",l.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vu).join(`
`)}function Dw(l){const t=[];for(const i in l){const a=l[i];a!==!1&&t.push("#define "+i+" "+a)}return t.join(`
`)}function Uw(l,t){const i={},a=l.getProgramParameter(t,l.ACTIVE_ATTRIBUTES);for(let s=0;s<a;s++){const u=l.getActiveAttrib(t,s),f=u.name;let h=1;u.type===l.FLOAT_MAT2&&(h=2),u.type===l.FLOAT_MAT3&&(h=3),u.type===l.FLOAT_MAT4&&(h=4),i[f]={type:u.type,location:l.getAttribLocation(t,f),locationSize:h}}return i}function vu(l){return l!==""}function cS(l,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return l.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fS(l,t){return l.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Nw=/^[ \t]*#include +<([\w\d./]+)>/gm;function g_(l){return l.replace(Nw,Ow)}const Lw=new Map;function Ow(l,t){let i=de[t];if(i===void 0){const a=Lw.get(t);if(a!==void 0)i=de[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,a);else throw new Error("Can not resolve #include <"+t+">")}return g_(i)}const zw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hS(l){return l.replace(zw,Pw)}function Pw(l,t,i,a){let s="";for(let u=parseInt(t);u<parseInt(i);u++)s+=a.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return s}function dS(l){let t=`precision ${l.precision} float;
	precision ${l.precision} int;
	precision ${l.precision} sampler2D;
	precision ${l.precision} samplerCube;
	precision ${l.precision} sampler3D;
	precision ${l.precision} sampler2DArray;
	precision ${l.precision} sampler2DShadow;
	precision ${l.precision} samplerCubeShadow;
	precision ${l.precision} sampler2DArrayShadow;
	precision ${l.precision} isampler2D;
	precision ${l.precision} isampler3D;
	precision ${l.precision} isamplerCube;
	precision ${l.precision} isampler2DArray;
	precision ${l.precision} usampler2D;
	precision ${l.precision} usampler3D;
	precision ${l.precision} usamplerCube;
	precision ${l.precision} usampler2DArray;
	`;return l.precision==="highp"?t+=`
#define HIGH_PRECISION`:l.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:l.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Iw(l){let t="SHADOWMAP_TYPE_BASIC";return l.shadowMapType===GS?t="SHADOWMAP_TYPE_PCF":l.shadowMapType===lb?t="SHADOWMAP_TYPE_PCF_SOFT":l.shadowMapType===Ja&&(t="SHADOWMAP_TYPE_VSM"),t}function Bw(l){let t="ENVMAP_TYPE_CUBE";if(l.envMap)switch(l.envMapMode){case ll:case ul:t="ENVMAP_TYPE_CUBE";break;case sh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fw(l){let t="ENVMAP_MODE_REFLECTION";if(l.envMap)switch(l.envMapMode){case ul:t="ENVMAP_MODE_REFRACTION";break}return t}function Hw(l){let t="ENVMAP_BLENDING_NONE";if(l.envMap)switch(l.combine){case VS:t="ENVMAP_BLENDING_MULTIPLY";break;case Rb:t="ENVMAP_BLENDING_MIX";break;case Cb:t="ENVMAP_BLENDING_ADD";break}return t}function Gw(l){const t=l.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,a=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:a,maxMip:i}}function Vw(l,t,i,a){const s=l.getContext(),u=i.defines;let f=i.vertexShader,h=i.fragmentShader;const p=Iw(i),m=Bw(i),_=Fw(i),g=Hw(i),v=Gw(i),M=ww(i),T=Dw(u),E=s.createProgram();let S,x,N=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(vu).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(vu).join(`
`),x.length>0&&(x+=`
`)):(S=[dS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vu).join(`
`),x=[dS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Zr?"#define TONE_MAPPING":"",i.toneMapping!==Zr?de.tonemapping_pars_fragment:"",i.toneMapping!==Zr?Rw("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Aw("linearToOutputTexel",i.outputColorSpace),Cw(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(vu).join(`
`)),f=g_(f),f=cS(f,i),f=fS(f,i),h=g_(h),h=cS(h,i),h=fS(h,i),f=hS(f),h=hS(h),i.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",i.glslVersion===Ry?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Ry?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const O=N+S+f,D=N+x+h,P=oS(s,s.VERTEX_SHADER,O),B=oS(s,s.FRAGMENT_SHADER,D);s.attachShader(E,P),s.attachShader(E,B),i.index0AttributeName!==void 0?s.bindAttribLocation(E,0,i.index0AttributeName):i.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function L(G){if(l.debug.checkShaderErrors){const at=s.getProgramInfoLog(E).trim(),$=s.getShaderInfoLog(P).trim(),ft=s.getShaderInfoLog(B).trim();let ut=!0,X=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(ut=!1,typeof l.debug.onShaderError=="function")l.debug.onShaderError(s,E,P,B);else{const Q=uS(s,P,"vertex"),Y=uS(s,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+at+`
`+Q+`
`+Y)}else at!==""?console.warn("THREE.WebGLProgram: Program Info Log:",at):($===""||ft==="")&&(X=!1);X&&(G.diagnostics={runnable:ut,programLog:at,vertexShader:{log:$,prefix:S},fragmentShader:{log:ft,prefix:x}})}s.deleteShader(P),s.deleteShader(B),I=new Xf(s,E),R=Uw(s,E)}let I;this.getUniforms=function(){return I===void 0&&L(this),I};let R;this.getAttributes=function(){return R===void 0&&L(this),R};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(E,Mw)),w},this.destroy=function(){a.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Ew++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=P,this.fragmentShader=B,this}let kw=0;class Xw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,a=t.fragmentShader,s=this._getShaderStage(i),u=this._getShaderStage(a),f=this._getShaderCacheForMaterial(t);return f.has(s)===!1&&(f.add(s),s.usedTimes++),f.has(u)===!1&&(f.add(u),u.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const a of i)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let a=i.get(t);return a===void 0&&(a=new Set,i.set(t,a)),a}_getShaderStage(t){const i=this.shaderCache;let a=i.get(t);return a===void 0&&(a=new qw(t),i.set(t,a)),a}}class qw{constructor(t){this.id=kw++,this.code=t,this.usedTimes=0}}function Yw(l,t,i,a,s,u,f){const h=new i1,p=new Xw,m=new Set,_=[],g=s.logarithmicDepthBuffer,v=s.vertexTextures;let M=s.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(R){return m.add(R),R===0?"uv":`uv${R}`}function S(R,w,G,at,$){const ft=at.fog,ut=$.geometry,X=R.isMeshStandardMaterial?at.environment:null,Q=(R.isMeshStandardMaterial?i:t).get(R.envMap||X),Y=Q&&Q.mapping===sh?Q.image.height:null,mt=T[R.type];R.precision!==null&&(M=s.getMaxPrecision(R.precision),M!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",M,"instead."));const St=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,It=St!==void 0?St.length:0;let Yt=0;ut.morphAttributes.position!==void 0&&(Yt=1),ut.morphAttributes.normal!==void 0&&(Yt=2),ut.morphAttributes.color!==void 0&&(Yt=3);let he,b,H,st;if(mt){const Te=Ea[mt];he=Te.vertexShader,b=Te.fragmentShader}else he=R.vertexShader,b=R.fragmentShader,p.update(R),H=p.getVertexShaderID(R),st=p.getFragmentShaderID(R);const it=l.getRenderTarget(),xt=l.state.buffers.depth.getReversed(),bt=$.isInstancedMesh===!0,Ct=$.isBatchedMesh===!0,Tt=!!R.map,Mt=!!R.matcap,$t=!!Q,V=!!R.aoMap,Qe=!!R.lightMap,te=!!R.bumpMap,Kt=!!R.normalMap,wt=!!R.displacementMap,oe=!!R.emissiveMap,kt=!!R.metalnessMap,z=!!R.roughnessMap,C=R.anisotropy>0,et=R.clearcoat>0,vt=R.dispersion>0,Et=R.iridescence>0,gt=R.sheen>0,Wt=R.transmission>0,zt=C&&!!R.anisotropyMap,Bt=et&&!!R.clearcoatMap,ge=et&&!!R.clearcoatNormalMap,Rt=et&&!!R.clearcoatRoughnessMap,Xt=Et&&!!R.iridescenceMap,ee=Et&&!!R.iridescenceThicknessMap,ie=gt&&!!R.sheenColorMap,Vt=gt&&!!R.sheenRoughnessMap,_e=!!R.specularMap,le=!!R.specularColorMap,Fe=!!R.specularIntensityMap,q=Wt&&!!R.transmissionMap,Ft=Wt&&!!R.thicknessMap,ht=!!R.gradientMap,yt=!!R.alphaMap,Pt=R.alphaTest>0,Ht=!!R.alphaHash,se=!!R.extensions;let tn=Zr;R.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(tn=l.toneMapping);const Rn={shaderID:mt,shaderType:R.type,shaderName:R.name,vertexShader:he,fragmentShader:b,defines:R.defines,customVertexShaderID:H,customFragmentShaderID:st,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:M,batching:Ct,batchingColor:Ct&&$._colorsTexture!==null,instancing:bt,instancingColor:bt&&$.instanceColor!==null,instancingMorph:bt&&$.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:it===null?l.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:cl,alphaToCoverage:!!R.alphaToCoverage,map:Tt,matcap:Mt,envMap:$t,envMapMode:$t&&Q.mapping,envMapCubeUVHeight:Y,aoMap:V,lightMap:Qe,bumpMap:te,normalMap:Kt,displacementMap:v&&wt,emissiveMap:oe,normalMapObjectSpace:Kt&&R.normalMapType===Hb,normalMapTangentSpace:Kt&&R.normalMapType===Fb,metalnessMap:kt,roughnessMap:z,anisotropy:C,anisotropyMap:zt,clearcoat:et,clearcoatMap:Bt,clearcoatNormalMap:ge,clearcoatRoughnessMap:Rt,dispersion:vt,iridescence:Et,iridescenceMap:Xt,iridescenceThicknessMap:ee,sheen:gt,sheenColorMap:ie,sheenRoughnessMap:Vt,specularMap:_e,specularColorMap:le,specularIntensityMap:Fe,transmission:Wt,transmissionMap:q,thicknessMap:Ft,gradientMap:ht,opaque:R.transparent===!1&&R.blending===nl&&R.alphaToCoverage===!1,alphaMap:yt,alphaTest:Pt,alphaHash:Ht,combine:R.combine,mapUv:Tt&&E(R.map.channel),aoMapUv:V&&E(R.aoMap.channel),lightMapUv:Qe&&E(R.lightMap.channel),bumpMapUv:te&&E(R.bumpMap.channel),normalMapUv:Kt&&E(R.normalMap.channel),displacementMapUv:wt&&E(R.displacementMap.channel),emissiveMapUv:oe&&E(R.emissiveMap.channel),metalnessMapUv:kt&&E(R.metalnessMap.channel),roughnessMapUv:z&&E(R.roughnessMap.channel),anisotropyMapUv:zt&&E(R.anisotropyMap.channel),clearcoatMapUv:Bt&&E(R.clearcoatMap.channel),clearcoatNormalMapUv:ge&&E(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&E(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&E(R.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&E(R.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&E(R.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&E(R.sheenRoughnessMap.channel),specularMapUv:_e&&E(R.specularMap.channel),specularColorMapUv:le&&E(R.specularColorMap.channel),specularIntensityMapUv:Fe&&E(R.specularIntensityMap.channel),transmissionMapUv:q&&E(R.transmissionMap.channel),thicknessMapUv:Ft&&E(R.thicknessMap.channel),alphaMapUv:yt&&E(R.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(Kt||C),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!ut.attributes.uv&&(Tt||yt),fog:!!ft,useFog:R.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:xt,skinning:$.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:Yt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:R.dithering,shadowMapEnabled:l.shadowMap.enabled&&G.length>0,shadowMapType:l.shadowMap.type,toneMapping:tn,decodeVideoTexture:Tt&&R.map.isVideoTexture===!0&&Ne.getTransfer(R.map.colorSpace)===Ge,decodeVideoTextureEmissive:oe&&R.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(R.emissiveMap.colorSpace)===Ge,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===er,flipSided:R.side===fi,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:se&&R.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&R.extensions.multiDraw===!0||Ct)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Rn.vertexUv1s=m.has(1),Rn.vertexUv2s=m.has(2),Rn.vertexUv3s=m.has(3),m.clear(),Rn}function x(R){const w=[];if(R.shaderID?w.push(R.shaderID):(w.push(R.customVertexShaderID),w.push(R.customFragmentShaderID)),R.defines!==void 0)for(const G in R.defines)w.push(G),w.push(R.defines[G]);return R.isRawShaderMaterial===!1&&(N(w,R),O(w,R),w.push(l.outputColorSpace)),w.push(R.customProgramCacheKey),w.join()}function N(R,w){R.push(w.precision),R.push(w.outputColorSpace),R.push(w.envMapMode),R.push(w.envMapCubeUVHeight),R.push(w.mapUv),R.push(w.alphaMapUv),R.push(w.lightMapUv),R.push(w.aoMapUv),R.push(w.bumpMapUv),R.push(w.normalMapUv),R.push(w.displacementMapUv),R.push(w.emissiveMapUv),R.push(w.metalnessMapUv),R.push(w.roughnessMapUv),R.push(w.anisotropyMapUv),R.push(w.clearcoatMapUv),R.push(w.clearcoatNormalMapUv),R.push(w.clearcoatRoughnessMapUv),R.push(w.iridescenceMapUv),R.push(w.iridescenceThicknessMapUv),R.push(w.sheenColorMapUv),R.push(w.sheenRoughnessMapUv),R.push(w.specularMapUv),R.push(w.specularColorMapUv),R.push(w.specularIntensityMapUv),R.push(w.transmissionMapUv),R.push(w.thicknessMapUv),R.push(w.combine),R.push(w.fogExp2),R.push(w.sizeAttenuation),R.push(w.morphTargetsCount),R.push(w.morphAttributeCount),R.push(w.numDirLights),R.push(w.numPointLights),R.push(w.numSpotLights),R.push(w.numSpotLightMaps),R.push(w.numHemiLights),R.push(w.numRectAreaLights),R.push(w.numDirLightShadows),R.push(w.numPointLightShadows),R.push(w.numSpotLightShadows),R.push(w.numSpotLightShadowsWithMaps),R.push(w.numLightProbes),R.push(w.shadowMapType),R.push(w.toneMapping),R.push(w.numClippingPlanes),R.push(w.numClipIntersection),R.push(w.depthPacking)}function O(R,w){h.disableAll(),w.supportsVertexTextures&&h.enable(0),w.instancing&&h.enable(1),w.instancingColor&&h.enable(2),w.instancingMorph&&h.enable(3),w.matcap&&h.enable(4),w.envMap&&h.enable(5),w.normalMapObjectSpace&&h.enable(6),w.normalMapTangentSpace&&h.enable(7),w.clearcoat&&h.enable(8),w.iridescence&&h.enable(9),w.alphaTest&&h.enable(10),w.vertexColors&&h.enable(11),w.vertexAlphas&&h.enable(12),w.vertexUv1s&&h.enable(13),w.vertexUv2s&&h.enable(14),w.vertexUv3s&&h.enable(15),w.vertexTangents&&h.enable(16),w.anisotropy&&h.enable(17),w.alphaHash&&h.enable(18),w.batching&&h.enable(19),w.dispersion&&h.enable(20),w.batchingColor&&h.enable(21),R.push(h.mask),h.disableAll(),w.fog&&h.enable(0),w.useFog&&h.enable(1),w.flatShading&&h.enable(2),w.logarithmicDepthBuffer&&h.enable(3),w.reverseDepthBuffer&&h.enable(4),w.skinning&&h.enable(5),w.morphTargets&&h.enable(6),w.morphNormals&&h.enable(7),w.morphColors&&h.enable(8),w.premultipliedAlpha&&h.enable(9),w.shadowMapEnabled&&h.enable(10),w.doubleSided&&h.enable(11),w.flipSided&&h.enable(12),w.useDepthPacking&&h.enable(13),w.dithering&&h.enable(14),w.transmission&&h.enable(15),w.sheen&&h.enable(16),w.opaque&&h.enable(17),w.pointsUvs&&h.enable(18),w.decodeVideoTexture&&h.enable(19),w.decodeVideoTextureEmissive&&h.enable(20),w.alphaToCoverage&&h.enable(21),R.push(h.mask)}function D(R){const w=T[R.type];let G;if(w){const at=Ea[w];G=vA.clone(at.uniforms)}else G=R.uniforms;return G}function P(R,w){let G;for(let at=0,$=_.length;at<$;at++){const ft=_[at];if(ft.cacheKey===w){G=ft,++G.usedTimes;break}}return G===void 0&&(G=new Vw(l,w,R,u),_.push(G)),G}function B(R){if(--R.usedTimes===0){const w=_.indexOf(R);_[w]=_[_.length-1],_.pop(),R.destroy()}}function L(R){p.remove(R)}function I(){p.dispose()}return{getParameters:S,getProgramCacheKey:x,getUniforms:D,acquireProgram:P,releaseProgram:B,releaseShaderCache:L,programs:_,dispose:I}}function Ww(){let l=new WeakMap;function t(f){return l.has(f)}function i(f){let h=l.get(f);return h===void 0&&(h={},l.set(f,h)),h}function a(f){l.delete(f)}function s(f,h,p){l.get(f)[h]=p}function u(){l=new WeakMap}return{has:t,get:i,remove:a,update:s,dispose:u}}function jw(l,t){return l.groupOrder!==t.groupOrder?l.groupOrder-t.groupOrder:l.renderOrder!==t.renderOrder?l.renderOrder-t.renderOrder:l.material.id!==t.material.id?l.material.id-t.material.id:l.z!==t.z?l.z-t.z:l.id-t.id}function pS(l,t){return l.groupOrder!==t.groupOrder?l.groupOrder-t.groupOrder:l.renderOrder!==t.renderOrder?l.renderOrder-t.renderOrder:l.z!==t.z?t.z-l.z:l.id-t.id}function mS(){const l=[];let t=0;const i=[],a=[],s=[];function u(){t=0,i.length=0,a.length=0,s.length=0}function f(g,v,M,T,E,S){let x=l[t];return x===void 0?(x={id:g.id,object:g,geometry:v,material:M,groupOrder:T,renderOrder:g.renderOrder,z:E,group:S},l[t]=x):(x.id=g.id,x.object=g,x.geometry=v,x.material=M,x.groupOrder=T,x.renderOrder=g.renderOrder,x.z=E,x.group=S),t++,x}function h(g,v,M,T,E,S){const x=f(g,v,M,T,E,S);M.transmission>0?a.push(x):M.transparent===!0?s.push(x):i.push(x)}function p(g,v,M,T,E,S){const x=f(g,v,M,T,E,S);M.transmission>0?a.unshift(x):M.transparent===!0?s.unshift(x):i.unshift(x)}function m(g,v){i.length>1&&i.sort(g||jw),a.length>1&&a.sort(v||pS),s.length>1&&s.sort(v||pS)}function _(){for(let g=t,v=l.length;g<v;g++){const M=l[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:a,transparent:s,init:u,push:h,unshift:p,finish:_,sort:m}}function Zw(){let l=new WeakMap;function t(a,s){const u=l.get(a);let f;return u===void 0?(f=new mS,l.set(a,[f])):s>=u.length?(f=new mS,u.push(f)):f=u[s],f}function i(){l=new WeakMap}return{get:t,dispose:i}}function Kw(){const l={};return{get:function(t){if(l[t.id]!==void 0)return l[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new ct,color:new ke};break;case"SpotLight":i={position:new ct,direction:new ct,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ct,color:new ke,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ct,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":i={color:new ke,position:new ct,halfWidth:new ct,halfHeight:new ct};break}return l[t.id]=i,i}}}function Qw(){const l={};return{get:function(t){if(l[t.id]!==void 0)return l[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return l[t.id]=i,i}}}let Jw=0;function $w(l,t){return(t.castShadow?2:0)-(l.castShadow?2:0)+(t.map?1:0)-(l.map?1:0)}function t3(l){const t=new Kw,i=Qw(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)a.probe.push(new ct);const s=new ct,u=new Mn,f=new Mn;function h(m){let _=0,g=0,v=0;for(let R=0;R<9;R++)a.probe[R].set(0,0,0);let M=0,T=0,E=0,S=0,x=0,N=0,O=0,D=0,P=0,B=0,L=0;m.sort($w);for(let R=0,w=m.length;R<w;R++){const G=m[R],at=G.color,$=G.intensity,ft=G.distance,ut=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)_+=at.r*$,g+=at.g*$,v+=at.b*$;else if(G.isLightProbe){for(let X=0;X<9;X++)a.probe[X].addScaledVector(G.sh.coefficients[X],$);L++}else if(G.isDirectionalLight){const X=t.get(G);if(X.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const Q=G.shadow,Y=i.get(G);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,a.directionalShadow[M]=Y,a.directionalShadowMap[M]=ut,a.directionalShadowMatrix[M]=G.shadow.matrix,N++}a.directional[M]=X,M++}else if(G.isSpotLight){const X=t.get(G);X.position.setFromMatrixPosition(G.matrixWorld),X.color.copy(at).multiplyScalar($),X.distance=ft,X.coneCos=Math.cos(G.angle),X.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),X.decay=G.decay,a.spot[E]=X;const Q=G.shadow;if(G.map&&(a.spotLightMap[P]=G.map,P++,Q.updateMatrices(G),G.castShadow&&B++),a.spotLightMatrix[E]=Q.matrix,G.castShadow){const Y=i.get(G);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,a.spotShadow[E]=Y,a.spotShadowMap[E]=ut,D++}E++}else if(G.isRectAreaLight){const X=t.get(G);X.color.copy(at).multiplyScalar($),X.halfWidth.set(G.width*.5,0,0),X.halfHeight.set(0,G.height*.5,0),a.rectArea[S]=X,S++}else if(G.isPointLight){const X=t.get(G);if(X.color.copy(G.color).multiplyScalar(G.intensity),X.distance=G.distance,X.decay=G.decay,G.castShadow){const Q=G.shadow,Y=i.get(G);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,Y.shadowCameraNear=Q.camera.near,Y.shadowCameraFar=Q.camera.far,a.pointShadow[T]=Y,a.pointShadowMap[T]=ut,a.pointShadowMatrix[T]=G.shadow.matrix,O++}a.point[T]=X,T++}else if(G.isHemisphereLight){const X=t.get(G);X.skyColor.copy(G.color).multiplyScalar($),X.groundColor.copy(G.groundColor).multiplyScalar($),a.hemi[x]=X,x++}}S>0&&(l.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Ot.LTC_FLOAT_1,a.rectAreaLTC2=Ot.LTC_FLOAT_2):(a.rectAreaLTC1=Ot.LTC_HALF_1,a.rectAreaLTC2=Ot.LTC_HALF_2)),a.ambient[0]=_,a.ambient[1]=g,a.ambient[2]=v;const I=a.hash;(I.directionalLength!==M||I.pointLength!==T||I.spotLength!==E||I.rectAreaLength!==S||I.hemiLength!==x||I.numDirectionalShadows!==N||I.numPointShadows!==O||I.numSpotShadows!==D||I.numSpotMaps!==P||I.numLightProbes!==L)&&(a.directional.length=M,a.spot.length=E,a.rectArea.length=S,a.point.length=T,a.hemi.length=x,a.directionalShadow.length=N,a.directionalShadowMap.length=N,a.pointShadow.length=O,a.pointShadowMap.length=O,a.spotShadow.length=D,a.spotShadowMap.length=D,a.directionalShadowMatrix.length=N,a.pointShadowMatrix.length=O,a.spotLightMatrix.length=D+P-B,a.spotLightMap.length=P,a.numSpotLightShadowsWithMaps=B,a.numLightProbes=L,I.directionalLength=M,I.pointLength=T,I.spotLength=E,I.rectAreaLength=S,I.hemiLength=x,I.numDirectionalShadows=N,I.numPointShadows=O,I.numSpotShadows=D,I.numSpotMaps=P,I.numLightProbes=L,a.version=Jw++)}function p(m,_){let g=0,v=0,M=0,T=0,E=0;const S=_.matrixWorldInverse;for(let x=0,N=m.length;x<N;x++){const O=m[x];if(O.isDirectionalLight){const D=a.directional[g];D.direction.setFromMatrixPosition(O.matrixWorld),s.setFromMatrixPosition(O.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(S),g++}else if(O.isSpotLight){const D=a.spot[M];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(S),D.direction.setFromMatrixPosition(O.matrixWorld),s.setFromMatrixPosition(O.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(S),M++}else if(O.isRectAreaLight){const D=a.rectArea[T];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(S),f.identity(),u.copy(O.matrixWorld),u.premultiply(S),f.extractRotation(u),D.halfWidth.set(O.width*.5,0,0),D.halfHeight.set(0,O.height*.5,0),D.halfWidth.applyMatrix4(f),D.halfHeight.applyMatrix4(f),T++}else if(O.isPointLight){const D=a.point[v];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(S),v++}else if(O.isHemisphereLight){const D=a.hemi[E];D.direction.setFromMatrixPosition(O.matrixWorld),D.direction.transformDirection(S),E++}}}return{setup:h,setupView:p,state:a}}function _S(l){const t=new t3(l),i=[],a=[];function s(_){m.camera=_,i.length=0,a.length=0}function u(_){i.push(_)}function f(_){a.push(_)}function h(){t.setup(i)}function p(_){t.setupView(i,_)}const m={lightsArray:i,shadowsArray:a,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:m,setupLights:h,setupLightsView:p,pushLight:u,pushShadow:f}}function e3(l){let t=new WeakMap;function i(s,u=0){const f=t.get(s);let h;return f===void 0?(h=new _S(l),t.set(s,[h])):u>=f.length?(h=new _S(l),f.push(h)):h=f[u],h}function a(){t=new WeakMap}return{get:i,dispose:a}}const n3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function a3(l,t,i){let a=new f1;const s=new Oe,u=new Oe,f=new pn,h=new RA({depthPacking:Bb}),p=new CA,m={},_=i.maxTextureSize,g={[Jr]:fi,[fi]:Jr,[er]:er},v=new or({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:n3,fragmentShader:i3}),M=v.clone();M.defines.HORIZONTAL_PASS=1;const T=new Zs;T.setAttribute("position",new Ra(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new ba(T,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=GS;let x=this.type;this.render=function(B,L,I){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||B.length===0)return;const R=l.getRenderTarget(),w=l.getActiveCubeFace(),G=l.getActiveMipmapLevel(),at=l.state;at.setBlending(jr),at.buffers.color.setClear(1,1,1,1),at.buffers.depth.setTest(!0),at.setScissorTest(!1);const $=x!==Ja&&this.type===Ja,ft=x===Ja&&this.type!==Ja;for(let ut=0,X=B.length;ut<X;ut++){const Q=B[ut],Y=Q.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const mt=Y.getFrameExtents();if(s.multiply(mt),u.copy(Y.mapSize),(s.x>_||s.y>_)&&(s.x>_&&(u.x=Math.floor(_/mt.x),s.x=u.x*mt.x,Y.mapSize.x=u.x),s.y>_&&(u.y=Math.floor(_/mt.y),s.y=u.y*mt.y,Y.mapSize.y=u.y)),Y.map===null||$===!0||ft===!0){const It=this.type!==Ja?{minFilter:ua,magFilter:ua}:{};Y.map!==null&&Y.map.dispose(),Y.map=new js(s.x,s.y,It),Y.map.texture.name=Q.name+".shadowMap",Y.camera.updateProjectionMatrix()}l.setRenderTarget(Y.map),l.clear();const St=Y.getViewportCount();for(let It=0;It<St;It++){const Yt=Y.getViewport(It);f.set(u.x*Yt.x,u.y*Yt.y,u.x*Yt.z,u.y*Yt.w),at.viewport(f),Y.updateMatrices(Q,It),a=Y.getFrustum(),D(L,I,Y.camera,Q,this.type)}Y.isPointLightShadow!==!0&&this.type===Ja&&N(Y,I),Y.needsUpdate=!1}x=this.type,S.needsUpdate=!1,l.setRenderTarget(R,w,G)};function N(B,L){const I=t.update(E);v.defines.VSM_SAMPLES!==B.blurSamples&&(v.defines.VSM_SAMPLES=B.blurSamples,M.defines.VSM_SAMPLES=B.blurSamples,v.needsUpdate=!0,M.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new js(s.x,s.y)),v.uniforms.shadow_pass.value=B.map.texture,v.uniforms.resolution.value=B.mapSize,v.uniforms.radius.value=B.radius,l.setRenderTarget(B.mapPass),l.clear(),l.renderBufferDirect(L,null,I,v,E,null),M.uniforms.shadow_pass.value=B.mapPass.texture,M.uniforms.resolution.value=B.mapSize,M.uniforms.radius.value=B.radius,l.setRenderTarget(B.map),l.clear(),l.renderBufferDirect(L,null,I,M,E,null)}function O(B,L,I,R){let w=null;const G=I.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(G!==void 0)w=G;else if(w=I.isPointLight===!0?p:h,l.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const at=w.uuid,$=L.uuid;let ft=m[at];ft===void 0&&(ft={},m[at]=ft);let ut=ft[$];ut===void 0&&(ut=w.clone(),ft[$]=ut,L.addEventListener("dispose",P)),w=ut}if(w.visible=L.visible,w.wireframe=L.wireframe,R===Ja?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:g[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const at=l.properties.get(w);at.light=I}return w}function D(B,L,I,R,w){if(B.visible===!1)return;if(B.layers.test(L.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&w===Ja)&&(!B.frustumCulled||a.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,B.matrixWorld);const $=t.update(B),ft=B.material;if(Array.isArray(ft)){const ut=$.groups;for(let X=0,Q=ut.length;X<Q;X++){const Y=ut[X],mt=ft[Y.materialIndex];if(mt&&mt.visible){const St=O(B,mt,R,w);B.onBeforeShadow(l,B,L,I,$,St,Y),l.renderBufferDirect(I,null,$,St,B,Y),B.onAfterShadow(l,B,L,I,$,St,Y)}}}else if(ft.visible){const ut=O(B,ft,R,w);B.onBeforeShadow(l,B,L,I,$,ut,null),l.renderBufferDirect(I,null,$,ut,B,null),B.onAfterShadow(l,B,L,I,$,ut,null)}}const at=B.children;for(let $=0,ft=at.length;$<ft;$++)D(at[$],L,I,R,w)}function P(B){B.target.removeEventListener("dispose",P);for(const I in m){const R=m[I],w=B.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}const r3={[Lm]:Om,[zm]:Bm,[Pm]:Fm,[ol]:Im,[Om]:Lm,[Bm]:zm,[Fm]:Pm,[Im]:ol};function s3(l,t){function i(){let q=!1;const Ft=new pn;let ht=null;const yt=new pn(0,0,0,0);return{setMask:function(Pt){ht!==Pt&&!q&&(l.colorMask(Pt,Pt,Pt,Pt),ht=Pt)},setLocked:function(Pt){q=Pt},setClear:function(Pt,Ht,se,tn,Rn){Rn===!0&&(Pt*=tn,Ht*=tn,se*=tn),Ft.set(Pt,Ht,se,tn),yt.equals(Ft)===!1&&(l.clearColor(Pt,Ht,se,tn),yt.copy(Ft))},reset:function(){q=!1,ht=null,yt.set(-1,0,0,0)}}}function a(){let q=!1,Ft=!1,ht=null,yt=null,Pt=null;return{setReversed:function(Ht){if(Ft!==Ht){const se=t.get("EXT_clip_control");Ht?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),Ft=Ht;const tn=Pt;Pt=null,this.setClear(tn)}},getReversed:function(){return Ft},setTest:function(Ht){Ht?it(l.DEPTH_TEST):xt(l.DEPTH_TEST)},setMask:function(Ht){ht!==Ht&&!q&&(l.depthMask(Ht),ht=Ht)},setFunc:function(Ht){if(Ft&&(Ht=r3[Ht]),yt!==Ht){switch(Ht){case Lm:l.depthFunc(l.NEVER);break;case Om:l.depthFunc(l.ALWAYS);break;case zm:l.depthFunc(l.LESS);break;case ol:l.depthFunc(l.LEQUAL);break;case Pm:l.depthFunc(l.EQUAL);break;case Im:l.depthFunc(l.GEQUAL);break;case Bm:l.depthFunc(l.GREATER);break;case Fm:l.depthFunc(l.NOTEQUAL);break;default:l.depthFunc(l.LEQUAL)}yt=Ht}},setLocked:function(Ht){q=Ht},setClear:function(Ht){Pt!==Ht&&(Ft&&(Ht=1-Ht),l.clearDepth(Ht),Pt=Ht)},reset:function(){q=!1,ht=null,yt=null,Pt=null,Ft=!1}}}function s(){let q=!1,Ft=null,ht=null,yt=null,Pt=null,Ht=null,se=null,tn=null,Rn=null;return{setTest:function(Te){q||(Te?it(l.STENCIL_TEST):xt(l.STENCIL_TEST))},setMask:function(Te){Ft!==Te&&!q&&(l.stencilMask(Te),Ft=Te)},setFunc:function(Te,Je,Cn){(ht!==Te||yt!==Je||Pt!==Cn)&&(l.stencilFunc(Te,Je,Cn),ht=Te,yt=Je,Pt=Cn)},setOp:function(Te,Je,Cn){(Ht!==Te||se!==Je||tn!==Cn)&&(l.stencilOp(Te,Je,Cn),Ht=Te,se=Je,tn=Cn)},setLocked:function(Te){q=Te},setClear:function(Te){Rn!==Te&&(l.clearStencil(Te),Rn=Te)},reset:function(){q=!1,Ft=null,ht=null,yt=null,Pt=null,Ht=null,se=null,tn=null,Rn=null}}}const u=new i,f=new a,h=new s,p=new WeakMap,m=new WeakMap;let _={},g={},v=new WeakMap,M=[],T=null,E=!1,S=null,x=null,N=null,O=null,D=null,P=null,B=null,L=new ke(0,0,0),I=0,R=!1,w=null,G=null,at=null,$=null,ft=null;const ut=l.getParameter(l.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Q=0;const Y=l.getParameter(l.VERSION);Y.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=Q>=1):Y.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=Q>=2);let mt=null,St={};const It=l.getParameter(l.SCISSOR_BOX),Yt=l.getParameter(l.VIEWPORT),he=new pn().fromArray(It),b=new pn().fromArray(Yt);function H(q,Ft,ht,yt){const Pt=new Uint8Array(4),Ht=l.createTexture();l.bindTexture(q,Ht),l.texParameteri(q,l.TEXTURE_MIN_FILTER,l.NEAREST),l.texParameteri(q,l.TEXTURE_MAG_FILTER,l.NEAREST);for(let se=0;se<ht;se++)q===l.TEXTURE_3D||q===l.TEXTURE_2D_ARRAY?l.texImage3D(Ft,0,l.RGBA,1,1,yt,0,l.RGBA,l.UNSIGNED_BYTE,Pt):l.texImage2D(Ft+se,0,l.RGBA,1,1,0,l.RGBA,l.UNSIGNED_BYTE,Pt);return Ht}const st={};st[l.TEXTURE_2D]=H(l.TEXTURE_2D,l.TEXTURE_2D,1),st[l.TEXTURE_CUBE_MAP]=H(l.TEXTURE_CUBE_MAP,l.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[l.TEXTURE_2D_ARRAY]=H(l.TEXTURE_2D_ARRAY,l.TEXTURE_2D_ARRAY,1,1),st[l.TEXTURE_3D]=H(l.TEXTURE_3D,l.TEXTURE_3D,1,1),u.setClear(0,0,0,1),f.setClear(1),h.setClear(0),it(l.DEPTH_TEST),f.setFunc(ol),te(!1),Kt(Sy),it(l.CULL_FACE),V(jr);function it(q){_[q]!==!0&&(l.enable(q),_[q]=!0)}function xt(q){_[q]!==!1&&(l.disable(q),_[q]=!1)}function bt(q,Ft){return g[q]!==Ft?(l.bindFramebuffer(q,Ft),g[q]=Ft,q===l.DRAW_FRAMEBUFFER&&(g[l.FRAMEBUFFER]=Ft),q===l.FRAMEBUFFER&&(g[l.DRAW_FRAMEBUFFER]=Ft),!0):!1}function Ct(q,Ft){let ht=M,yt=!1;if(q){ht=v.get(Ft),ht===void 0&&(ht=[],v.set(Ft,ht));const Pt=q.textures;if(ht.length!==Pt.length||ht[0]!==l.COLOR_ATTACHMENT0){for(let Ht=0,se=Pt.length;Ht<se;Ht++)ht[Ht]=l.COLOR_ATTACHMENT0+Ht;ht.length=Pt.length,yt=!0}}else ht[0]!==l.BACK&&(ht[0]=l.BACK,yt=!0);yt&&l.drawBuffers(ht)}function Tt(q){return T!==q?(l.useProgram(q),T=q,!0):!1}const Mt={[Is]:l.FUNC_ADD,[cb]:l.FUNC_SUBTRACT,[fb]:l.FUNC_REVERSE_SUBTRACT};Mt[hb]=l.MIN,Mt[db]=l.MAX;const $t={[pb]:l.ZERO,[mb]:l.ONE,[_b]:l.SRC_COLOR,[Um]:l.SRC_ALPHA,[Mb]:l.SRC_ALPHA_SATURATE,[yb]:l.DST_COLOR,[vb]:l.DST_ALPHA,[gb]:l.ONE_MINUS_SRC_COLOR,[Nm]:l.ONE_MINUS_SRC_ALPHA,[Sb]:l.ONE_MINUS_DST_COLOR,[xb]:l.ONE_MINUS_DST_ALPHA,[Eb]:l.CONSTANT_COLOR,[Tb]:l.ONE_MINUS_CONSTANT_COLOR,[bb]:l.CONSTANT_ALPHA,[Ab]:l.ONE_MINUS_CONSTANT_ALPHA};function V(q,Ft,ht,yt,Pt,Ht,se,tn,Rn,Te){if(q===jr){E===!0&&(xt(l.BLEND),E=!1);return}if(E===!1&&(it(l.BLEND),E=!0),q!==ub){if(q!==S||Te!==R){if((x!==Is||D!==Is)&&(l.blendEquation(l.FUNC_ADD),x=Is,D=Is),Te)switch(q){case nl:l.blendFuncSeparate(l.ONE,l.ONE_MINUS_SRC_ALPHA,l.ONE,l.ONE_MINUS_SRC_ALPHA);break;case My:l.blendFunc(l.ONE,l.ONE);break;case Ey:l.blendFuncSeparate(l.ZERO,l.ONE_MINUS_SRC_COLOR,l.ZERO,l.ONE);break;case Ty:l.blendFuncSeparate(l.ZERO,l.SRC_COLOR,l.ZERO,l.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case nl:l.blendFuncSeparate(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA,l.ONE,l.ONE_MINUS_SRC_ALPHA);break;case My:l.blendFunc(l.SRC_ALPHA,l.ONE);break;case Ey:l.blendFuncSeparate(l.ZERO,l.ONE_MINUS_SRC_COLOR,l.ZERO,l.ONE);break;case Ty:l.blendFunc(l.ZERO,l.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}N=null,O=null,P=null,B=null,L.set(0,0,0),I=0,S=q,R=Te}return}Pt=Pt||Ft,Ht=Ht||ht,se=se||yt,(Ft!==x||Pt!==D)&&(l.blendEquationSeparate(Mt[Ft],Mt[Pt]),x=Ft,D=Pt),(ht!==N||yt!==O||Ht!==P||se!==B)&&(l.blendFuncSeparate($t[ht],$t[yt],$t[Ht],$t[se]),N=ht,O=yt,P=Ht,B=se),(tn.equals(L)===!1||Rn!==I)&&(l.blendColor(tn.r,tn.g,tn.b,Rn),L.copy(tn),I=Rn),S=q,R=!1}function Qe(q,Ft){q.side===er?xt(l.CULL_FACE):it(l.CULL_FACE);let ht=q.side===fi;Ft&&(ht=!ht),te(ht),q.blending===nl&&q.transparent===!1?V(jr):V(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),f.setFunc(q.depthFunc),f.setTest(q.depthTest),f.setMask(q.depthWrite),u.setMask(q.colorWrite);const yt=q.stencilWrite;h.setTest(yt),yt&&(h.setMask(q.stencilWriteMask),h.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),h.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),oe(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?it(l.SAMPLE_ALPHA_TO_COVERAGE):xt(l.SAMPLE_ALPHA_TO_COVERAGE)}function te(q){w!==q&&(q?l.frontFace(l.CW):l.frontFace(l.CCW),w=q)}function Kt(q){q!==sb?(it(l.CULL_FACE),q!==G&&(q===Sy?l.cullFace(l.BACK):q===ob?l.cullFace(l.FRONT):l.cullFace(l.FRONT_AND_BACK))):xt(l.CULL_FACE),G=q}function wt(q){q!==at&&(X&&l.lineWidth(q),at=q)}function oe(q,Ft,ht){q?(it(l.POLYGON_OFFSET_FILL),($!==Ft||ft!==ht)&&(l.polygonOffset(Ft,ht),$=Ft,ft=ht)):xt(l.POLYGON_OFFSET_FILL)}function kt(q){q?it(l.SCISSOR_TEST):xt(l.SCISSOR_TEST)}function z(q){q===void 0&&(q=l.TEXTURE0+ut-1),mt!==q&&(l.activeTexture(q),mt=q)}function C(q,Ft,ht){ht===void 0&&(mt===null?ht=l.TEXTURE0+ut-1:ht=mt);let yt=St[ht];yt===void 0&&(yt={type:void 0,texture:void 0},St[ht]=yt),(yt.type!==q||yt.texture!==Ft)&&(mt!==ht&&(l.activeTexture(ht),mt=ht),l.bindTexture(q,Ft||st[q]),yt.type=q,yt.texture=Ft)}function et(){const q=St[mt];q!==void 0&&q.type!==void 0&&(l.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function vt(){try{l.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Et(){try{l.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function gt(){try{l.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Wt(){try{l.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function zt(){try{l.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Bt(){try{l.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ge(){try{l.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Rt(){try{l.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Xt(){try{l.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ee(){try{l.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ie(q){he.equals(q)===!1&&(l.scissor(q.x,q.y,q.z,q.w),he.copy(q))}function Vt(q){b.equals(q)===!1&&(l.viewport(q.x,q.y,q.z,q.w),b.copy(q))}function _e(q,Ft){let ht=m.get(Ft);ht===void 0&&(ht=new WeakMap,m.set(Ft,ht));let yt=ht.get(q);yt===void 0&&(yt=l.getUniformBlockIndex(Ft,q.name),ht.set(q,yt))}function le(q,Ft){const yt=m.get(Ft).get(q);p.get(Ft)!==yt&&(l.uniformBlockBinding(Ft,yt,q.__bindingPointIndex),p.set(Ft,yt))}function Fe(){l.disable(l.BLEND),l.disable(l.CULL_FACE),l.disable(l.DEPTH_TEST),l.disable(l.POLYGON_OFFSET_FILL),l.disable(l.SCISSOR_TEST),l.disable(l.STENCIL_TEST),l.disable(l.SAMPLE_ALPHA_TO_COVERAGE),l.blendEquation(l.FUNC_ADD),l.blendFunc(l.ONE,l.ZERO),l.blendFuncSeparate(l.ONE,l.ZERO,l.ONE,l.ZERO),l.blendColor(0,0,0,0),l.colorMask(!0,!0,!0,!0),l.clearColor(0,0,0,0),l.depthMask(!0),l.depthFunc(l.LESS),f.setReversed(!1),l.clearDepth(1),l.stencilMask(4294967295),l.stencilFunc(l.ALWAYS,0,4294967295),l.stencilOp(l.KEEP,l.KEEP,l.KEEP),l.clearStencil(0),l.cullFace(l.BACK),l.frontFace(l.CCW),l.polygonOffset(0,0),l.activeTexture(l.TEXTURE0),l.bindFramebuffer(l.FRAMEBUFFER,null),l.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),l.bindFramebuffer(l.READ_FRAMEBUFFER,null),l.useProgram(null),l.lineWidth(1),l.scissor(0,0,l.canvas.width,l.canvas.height),l.viewport(0,0,l.canvas.width,l.canvas.height),_={},mt=null,St={},g={},v=new WeakMap,M=[],T=null,E=!1,S=null,x=null,N=null,O=null,D=null,P=null,B=null,L=new ke(0,0,0),I=0,R=!1,w=null,G=null,at=null,$=null,ft=null,he.set(0,0,l.canvas.width,l.canvas.height),b.set(0,0,l.canvas.width,l.canvas.height),u.reset(),f.reset(),h.reset()}return{buffers:{color:u,depth:f,stencil:h},enable:it,disable:xt,bindFramebuffer:bt,drawBuffers:Ct,useProgram:Tt,setBlending:V,setMaterial:Qe,setFlipSided:te,setCullFace:Kt,setLineWidth:wt,setPolygonOffset:oe,setScissorTest:kt,activeTexture:z,bindTexture:C,unbindTexture:et,compressedTexImage2D:vt,compressedTexImage3D:Et,texImage2D:Xt,texImage3D:ee,updateUBOMapping:_e,uniformBlockBinding:le,texStorage2D:ge,texStorage3D:Rt,texSubImage2D:gt,texSubImage3D:Wt,compressedTexSubImage2D:zt,compressedTexSubImage3D:Bt,scissor:ie,viewport:Vt,reset:Fe}}function o3(l,t,i,a,s,u,f){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Oe,_=new WeakMap;let g;const v=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(z,C){return M?new OffscreenCanvas(z,C):Cu("canvas")}function E(z,C,et){let vt=1;const Et=kt(z);if((Et.width>et||Et.height>et)&&(vt=et/Math.max(Et.width,Et.height)),vt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const gt=Math.floor(vt*Et.width),Wt=Math.floor(vt*Et.height);g===void 0&&(g=T(gt,Wt));const zt=C?T(gt,Wt):g;return zt.width=gt,zt.height=Wt,zt.getContext("2d").drawImage(z,0,0,gt,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+gt+"x"+Wt+")."),zt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),z;return z}function S(z){return z.generateMipmaps}function x(z){l.generateMipmap(z)}function N(z){return z.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?l.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function O(z,C,et,vt,Et=!1){if(z!==null){if(l[z]!==void 0)return l[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let gt=C;if(C===l.RED&&(et===l.FLOAT&&(gt=l.R32F),et===l.HALF_FLOAT&&(gt=l.R16F),et===l.UNSIGNED_BYTE&&(gt=l.R8)),C===l.RED_INTEGER&&(et===l.UNSIGNED_BYTE&&(gt=l.R8UI),et===l.UNSIGNED_SHORT&&(gt=l.R16UI),et===l.UNSIGNED_INT&&(gt=l.R32UI),et===l.BYTE&&(gt=l.R8I),et===l.SHORT&&(gt=l.R16I),et===l.INT&&(gt=l.R32I)),C===l.RG&&(et===l.FLOAT&&(gt=l.RG32F),et===l.HALF_FLOAT&&(gt=l.RG16F),et===l.UNSIGNED_BYTE&&(gt=l.RG8)),C===l.RG_INTEGER&&(et===l.UNSIGNED_BYTE&&(gt=l.RG8UI),et===l.UNSIGNED_SHORT&&(gt=l.RG16UI),et===l.UNSIGNED_INT&&(gt=l.RG32UI),et===l.BYTE&&(gt=l.RG8I),et===l.SHORT&&(gt=l.RG16I),et===l.INT&&(gt=l.RG32I)),C===l.RGB_INTEGER&&(et===l.UNSIGNED_BYTE&&(gt=l.RGB8UI),et===l.UNSIGNED_SHORT&&(gt=l.RGB16UI),et===l.UNSIGNED_INT&&(gt=l.RGB32UI),et===l.BYTE&&(gt=l.RGB8I),et===l.SHORT&&(gt=l.RGB16I),et===l.INT&&(gt=l.RGB32I)),C===l.RGBA_INTEGER&&(et===l.UNSIGNED_BYTE&&(gt=l.RGBA8UI),et===l.UNSIGNED_SHORT&&(gt=l.RGBA16UI),et===l.UNSIGNED_INT&&(gt=l.RGBA32UI),et===l.BYTE&&(gt=l.RGBA8I),et===l.SHORT&&(gt=l.RGBA16I),et===l.INT&&(gt=l.RGBA32I)),C===l.RGB&&et===l.UNSIGNED_INT_5_9_9_9_REV&&(gt=l.RGB9_E5),C===l.RGBA){const Wt=Et?Zf:Ne.getTransfer(vt);et===l.FLOAT&&(gt=l.RGBA32F),et===l.HALF_FLOAT&&(gt=l.RGBA16F),et===l.UNSIGNED_BYTE&&(gt=Wt===Ge?l.SRGB8_ALPHA8:l.RGBA8),et===l.UNSIGNED_SHORT_4_4_4_4&&(gt=l.RGBA4),et===l.UNSIGNED_SHORT_5_5_5_1&&(gt=l.RGB5_A1)}return(gt===l.R16F||gt===l.R32F||gt===l.RG16F||gt===l.RG32F||gt===l.RGBA16F||gt===l.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function D(z,C){let et;return z?C===null||C===Ws||C===bu?et=l.DEPTH24_STENCIL8:C===nr?et=l.DEPTH32F_STENCIL8:C===Tu&&(et=l.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ws||C===bu?et=l.DEPTH_COMPONENT24:C===nr?et=l.DEPTH_COMPONENT32F:C===Tu&&(et=l.DEPTH_COMPONENT16),et}function P(z,C){return S(z)===!0||z.isFramebufferTexture&&z.minFilter!==ua&&z.minFilter!==ji?Math.log2(Math.max(C.width,C.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?C.mipmaps.length:1}function B(z){const C=z.target;C.removeEventListener("dispose",B),I(C),C.isVideoTexture&&_.delete(C)}function L(z){const C=z.target;C.removeEventListener("dispose",L),w(C)}function I(z){const C=a.get(z);if(C.__webglInit===void 0)return;const et=z.source,vt=v.get(et);if(vt){const Et=vt[C.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&R(z),Object.keys(vt).length===0&&v.delete(et)}a.remove(z)}function R(z){const C=a.get(z);l.deleteTexture(C.__webglTexture);const et=z.source,vt=v.get(et);delete vt[C.__cacheKey],f.memory.textures--}function w(z){const C=a.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),a.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(C.__webglFramebuffer[vt]))for(let Et=0;Et<C.__webglFramebuffer[vt].length;Et++)l.deleteFramebuffer(C.__webglFramebuffer[vt][Et]);else l.deleteFramebuffer(C.__webglFramebuffer[vt]);C.__webglDepthbuffer&&l.deleteRenderbuffer(C.__webglDepthbuffer[vt])}else{if(Array.isArray(C.__webglFramebuffer))for(let vt=0;vt<C.__webglFramebuffer.length;vt++)l.deleteFramebuffer(C.__webglFramebuffer[vt]);else l.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&l.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&l.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let vt=0;vt<C.__webglColorRenderbuffer.length;vt++)C.__webglColorRenderbuffer[vt]&&l.deleteRenderbuffer(C.__webglColorRenderbuffer[vt]);C.__webglDepthRenderbuffer&&l.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const et=z.textures;for(let vt=0,Et=et.length;vt<Et;vt++){const gt=a.get(et[vt]);gt.__webglTexture&&(l.deleteTexture(gt.__webglTexture),f.memory.textures--),a.remove(et[vt])}a.remove(z)}let G=0;function at(){G=0}function $(){const z=G;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),G+=1,z}function ft(z){const C=[];return C.push(z.wrapS),C.push(z.wrapT),C.push(z.wrapR||0),C.push(z.magFilter),C.push(z.minFilter),C.push(z.anisotropy),C.push(z.internalFormat),C.push(z.format),C.push(z.type),C.push(z.generateMipmaps),C.push(z.premultiplyAlpha),C.push(z.flipY),C.push(z.unpackAlignment),C.push(z.colorSpace),C.join()}function ut(z,C){const et=a.get(z);if(z.isVideoTexture&&wt(z),z.isRenderTargetTexture===!1&&z.version>0&&et.__version!==z.version){const vt=z.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{b(et,z,C);return}}i.bindTexture(l.TEXTURE_2D,et.__webglTexture,l.TEXTURE0+C)}function X(z,C){const et=a.get(z);if(z.version>0&&et.__version!==z.version){b(et,z,C);return}i.bindTexture(l.TEXTURE_2D_ARRAY,et.__webglTexture,l.TEXTURE0+C)}function Q(z,C){const et=a.get(z);if(z.version>0&&et.__version!==z.version){b(et,z,C);return}i.bindTexture(l.TEXTURE_3D,et.__webglTexture,l.TEXTURE0+C)}function Y(z,C){const et=a.get(z);if(z.version>0&&et.__version!==z.version){H(et,z,C);return}i.bindTexture(l.TEXTURE_CUBE_MAP,et.__webglTexture,l.TEXTURE0+C)}const mt={[Vm]:l.REPEAT,[Fs]:l.CLAMP_TO_EDGE,[km]:l.MIRRORED_REPEAT},St={[ua]:l.NEAREST,[Pb]:l.NEAREST_MIPMAP_NEAREST,[mf]:l.NEAREST_MIPMAP_LINEAR,[ji]:l.LINEAR,[Xp]:l.LINEAR_MIPMAP_NEAREST,[Hs]:l.LINEAR_MIPMAP_LINEAR},It={[Gb]:l.NEVER,[Wb]:l.ALWAYS,[Vb]:l.LESS,[t1]:l.LEQUAL,[kb]:l.EQUAL,[Yb]:l.GEQUAL,[Xb]:l.GREATER,[qb]:l.NOTEQUAL};function Yt(z,C){if(C.type===nr&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===ji||C.magFilter===Xp||C.magFilter===mf||C.magFilter===Hs||C.minFilter===ji||C.minFilter===Xp||C.minFilter===mf||C.minFilter===Hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),l.texParameteri(z,l.TEXTURE_WRAP_S,mt[C.wrapS]),l.texParameteri(z,l.TEXTURE_WRAP_T,mt[C.wrapT]),(z===l.TEXTURE_3D||z===l.TEXTURE_2D_ARRAY)&&l.texParameteri(z,l.TEXTURE_WRAP_R,mt[C.wrapR]),l.texParameteri(z,l.TEXTURE_MAG_FILTER,St[C.magFilter]),l.texParameteri(z,l.TEXTURE_MIN_FILTER,St[C.minFilter]),C.compareFunction&&(l.texParameteri(z,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(z,l.TEXTURE_COMPARE_FUNC,It[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ua||C.minFilter!==mf&&C.minFilter!==Hs||C.type===nr&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||a.get(C).__currentAnisotropy){const et=t.get("EXT_texture_filter_anisotropic");l.texParameterf(z,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),a.get(C).__currentAnisotropy=C.anisotropy}}}function he(z,C){let et=!1;z.__webglInit===void 0&&(z.__webglInit=!0,C.addEventListener("dispose",B));const vt=C.source;let Et=v.get(vt);Et===void 0&&(Et={},v.set(vt,Et));const gt=ft(C);if(gt!==z.__cacheKey){Et[gt]===void 0&&(Et[gt]={texture:l.createTexture(),usedTimes:0},f.memory.textures++,et=!0),Et[gt].usedTimes++;const Wt=Et[z.__cacheKey];Wt!==void 0&&(Et[z.__cacheKey].usedTimes--,Wt.usedTimes===0&&R(C)),z.__cacheKey=gt,z.__webglTexture=Et[gt].texture}return et}function b(z,C,et){let vt=l.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(vt=l.TEXTURE_2D_ARRAY),C.isData3DTexture&&(vt=l.TEXTURE_3D);const Et=he(z,C),gt=C.source;i.bindTexture(vt,z.__webglTexture,l.TEXTURE0+et);const Wt=a.get(gt);if(gt.version!==Wt.__version||Et===!0){i.activeTexture(l.TEXTURE0+et);const zt=Ne.getPrimaries(Ne.workingColorSpace),Bt=C.colorSpace===Xr?null:Ne.getPrimaries(C.colorSpace),ge=C.colorSpace===Xr||zt===Bt?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,C.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,C.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Rt=E(C.image,!1,s.maxTextureSize);Rt=oe(C,Rt);const Xt=u.convert(C.format,C.colorSpace),ee=u.convert(C.type);let ie=O(C.internalFormat,Xt,ee,C.colorSpace,C.isVideoTexture);Yt(vt,C);let Vt;const _e=C.mipmaps,le=C.isVideoTexture!==!0,Fe=Wt.__version===void 0||Et===!0,q=gt.dataReady,Ft=P(C,Rt);if(C.isDepthTexture)ie=D(C.format===Ru,C.type),Fe&&(le?i.texStorage2D(l.TEXTURE_2D,1,ie,Rt.width,Rt.height):i.texImage2D(l.TEXTURE_2D,0,ie,Rt.width,Rt.height,0,Xt,ee,null));else if(C.isDataTexture)if(_e.length>0){le&&Fe&&i.texStorage2D(l.TEXTURE_2D,Ft,ie,_e[0].width,_e[0].height);for(let ht=0,yt=_e.length;ht<yt;ht++)Vt=_e[ht],le?q&&i.texSubImage2D(l.TEXTURE_2D,ht,0,0,Vt.width,Vt.height,Xt,ee,Vt.data):i.texImage2D(l.TEXTURE_2D,ht,ie,Vt.width,Vt.height,0,Xt,ee,Vt.data);C.generateMipmaps=!1}else le?(Fe&&i.texStorage2D(l.TEXTURE_2D,Ft,ie,Rt.width,Rt.height),q&&i.texSubImage2D(l.TEXTURE_2D,0,0,0,Rt.width,Rt.height,Xt,ee,Rt.data)):i.texImage2D(l.TEXTURE_2D,0,ie,Rt.width,Rt.height,0,Xt,ee,Rt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){le&&Fe&&i.texStorage3D(l.TEXTURE_2D_ARRAY,Ft,ie,_e[0].width,_e[0].height,Rt.depth);for(let ht=0,yt=_e.length;ht<yt;ht++)if(Vt=_e[ht],C.format!==la)if(Xt!==null)if(le){if(q)if(C.layerUpdates.size>0){const Pt=Yy(Vt.width,Vt.height,C.format,C.type);for(const Ht of C.layerUpdates){const se=Vt.data.subarray(Ht*Pt/Vt.data.BYTES_PER_ELEMENT,(Ht+1)*Pt/Vt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,ht,0,0,Ht,Vt.width,Vt.height,1,Xt,se)}C.clearLayerUpdates()}else i.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,ht,0,0,0,Vt.width,Vt.height,Rt.depth,Xt,Vt.data)}else i.compressedTexImage3D(l.TEXTURE_2D_ARRAY,ht,ie,Vt.width,Vt.height,Rt.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?q&&i.texSubImage3D(l.TEXTURE_2D_ARRAY,ht,0,0,0,Vt.width,Vt.height,Rt.depth,Xt,ee,Vt.data):i.texImage3D(l.TEXTURE_2D_ARRAY,ht,ie,Vt.width,Vt.height,Rt.depth,0,Xt,ee,Vt.data)}else{le&&Fe&&i.texStorage2D(l.TEXTURE_2D,Ft,ie,_e[0].width,_e[0].height);for(let ht=0,yt=_e.length;ht<yt;ht++)Vt=_e[ht],C.format!==la?Xt!==null?le?q&&i.compressedTexSubImage2D(l.TEXTURE_2D,ht,0,0,Vt.width,Vt.height,Xt,Vt.data):i.compressedTexImage2D(l.TEXTURE_2D,ht,ie,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?q&&i.texSubImage2D(l.TEXTURE_2D,ht,0,0,Vt.width,Vt.height,Xt,ee,Vt.data):i.texImage2D(l.TEXTURE_2D,ht,ie,Vt.width,Vt.height,0,Xt,ee,Vt.data)}else if(C.isDataArrayTexture)if(le){if(Fe&&i.texStorage3D(l.TEXTURE_2D_ARRAY,Ft,ie,Rt.width,Rt.height,Rt.depth),q)if(C.layerUpdates.size>0){const ht=Yy(Rt.width,Rt.height,C.format,C.type);for(const yt of C.layerUpdates){const Pt=Rt.data.subarray(yt*ht/Rt.data.BYTES_PER_ELEMENT,(yt+1)*ht/Rt.data.BYTES_PER_ELEMENT);i.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,yt,Rt.width,Rt.height,1,Xt,ee,Pt)}C.clearLayerUpdates()}else i.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,Xt,ee,Rt.data)}else i.texImage3D(l.TEXTURE_2D_ARRAY,0,ie,Rt.width,Rt.height,Rt.depth,0,Xt,ee,Rt.data);else if(C.isData3DTexture)le?(Fe&&i.texStorage3D(l.TEXTURE_3D,Ft,ie,Rt.width,Rt.height,Rt.depth),q&&i.texSubImage3D(l.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,Xt,ee,Rt.data)):i.texImage3D(l.TEXTURE_3D,0,ie,Rt.width,Rt.height,Rt.depth,0,Xt,ee,Rt.data);else if(C.isFramebufferTexture){if(Fe)if(le)i.texStorage2D(l.TEXTURE_2D,Ft,ie,Rt.width,Rt.height);else{let ht=Rt.width,yt=Rt.height;for(let Pt=0;Pt<Ft;Pt++)i.texImage2D(l.TEXTURE_2D,Pt,ie,ht,yt,0,Xt,ee,null),ht>>=1,yt>>=1}}else if(_e.length>0){if(le&&Fe){const ht=kt(_e[0]);i.texStorage2D(l.TEXTURE_2D,Ft,ie,ht.width,ht.height)}for(let ht=0,yt=_e.length;ht<yt;ht++)Vt=_e[ht],le?q&&i.texSubImage2D(l.TEXTURE_2D,ht,0,0,Xt,ee,Vt):i.texImage2D(l.TEXTURE_2D,ht,ie,Xt,ee,Vt);C.generateMipmaps=!1}else if(le){if(Fe){const ht=kt(Rt);i.texStorage2D(l.TEXTURE_2D,Ft,ie,ht.width,ht.height)}q&&i.texSubImage2D(l.TEXTURE_2D,0,0,0,Xt,ee,Rt)}else i.texImage2D(l.TEXTURE_2D,0,ie,Xt,ee,Rt);S(C)&&x(vt),Wt.__version=gt.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function H(z,C,et){if(C.image.length!==6)return;const vt=he(z,C),Et=C.source;i.bindTexture(l.TEXTURE_CUBE_MAP,z.__webglTexture,l.TEXTURE0+et);const gt=a.get(Et);if(Et.version!==gt.__version||vt===!0){i.activeTexture(l.TEXTURE0+et);const Wt=Ne.getPrimaries(Ne.workingColorSpace),zt=C.colorSpace===Xr?null:Ne.getPrimaries(C.colorSpace),Bt=C.colorSpace===Xr||Wt===zt?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,C.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,C.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);const ge=C.isCompressedTexture||C.image[0].isCompressedTexture,Rt=C.image[0]&&C.image[0].isDataTexture,Xt=[];for(let yt=0;yt<6;yt++)!ge&&!Rt?Xt[yt]=E(C.image[yt],!0,s.maxCubemapSize):Xt[yt]=Rt?C.image[yt].image:C.image[yt],Xt[yt]=oe(C,Xt[yt]);const ee=Xt[0],ie=u.convert(C.format,C.colorSpace),Vt=u.convert(C.type),_e=O(C.internalFormat,ie,Vt,C.colorSpace),le=C.isVideoTexture!==!0,Fe=gt.__version===void 0||vt===!0,q=Et.dataReady;let Ft=P(C,ee);Yt(l.TEXTURE_CUBE_MAP,C);let ht;if(ge){le&&Fe&&i.texStorage2D(l.TEXTURE_CUBE_MAP,Ft,_e,ee.width,ee.height);for(let yt=0;yt<6;yt++){ht=Xt[yt].mipmaps;for(let Pt=0;Pt<ht.length;Pt++){const Ht=ht[Pt];C.format!==la?ie!==null?le?q&&i.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt,0,0,Ht.width,Ht.height,ie,Ht.data):i.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt,_e,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?q&&i.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt,0,0,Ht.width,Ht.height,ie,Vt,Ht.data):i.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt,_e,Ht.width,Ht.height,0,ie,Vt,Ht.data)}}}else{if(ht=C.mipmaps,le&&Fe){ht.length>0&&Ft++;const yt=kt(Xt[0]);i.texStorage2D(l.TEXTURE_CUBE_MAP,Ft,_e,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Rt){le?q&&i.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Xt[yt].width,Xt[yt].height,ie,Vt,Xt[yt].data):i.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,_e,Xt[yt].width,Xt[yt].height,0,ie,Vt,Xt[yt].data);for(let Pt=0;Pt<ht.length;Pt++){const se=ht[Pt].image[yt].image;le?q&&i.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt+1,0,0,se.width,se.height,ie,Vt,se.data):i.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt+1,_e,se.width,se.height,0,ie,Vt,se.data)}}else{le?q&&i.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,ie,Vt,Xt[yt]):i.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,_e,ie,Vt,Xt[yt]);for(let Pt=0;Pt<ht.length;Pt++){const Ht=ht[Pt];le?q&&i.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt+1,0,0,ie,Vt,Ht.image[yt]):i.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt+1,_e,ie,Vt,Ht.image[yt])}}}S(C)&&x(l.TEXTURE_CUBE_MAP),gt.__version=Et.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function st(z,C,et,vt,Et,gt){const Wt=u.convert(et.format,et.colorSpace),zt=u.convert(et.type),Bt=O(et.internalFormat,Wt,zt,et.colorSpace),ge=a.get(C),Rt=a.get(et);if(Rt.__renderTarget=C,!ge.__hasExternalTextures){const Xt=Math.max(1,C.width>>gt),ee=Math.max(1,C.height>>gt);Et===l.TEXTURE_3D||Et===l.TEXTURE_2D_ARRAY?i.texImage3D(Et,gt,Bt,Xt,ee,C.depth,0,Wt,zt,null):i.texImage2D(Et,gt,Bt,Xt,ee,0,Wt,zt,null)}i.bindFramebuffer(l.FRAMEBUFFER,z),Kt(C)?h.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,vt,Et,Rt.__webglTexture,0,te(C)):(Et===l.TEXTURE_2D||Et>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,vt,Et,Rt.__webglTexture,gt),i.bindFramebuffer(l.FRAMEBUFFER,null)}function it(z,C,et){if(l.bindRenderbuffer(l.RENDERBUFFER,z),C.depthBuffer){const vt=C.depthTexture,Et=vt&&vt.isDepthTexture?vt.type:null,gt=D(C.stencilBuffer,Et),Wt=C.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,zt=te(C);Kt(C)?h.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,zt,gt,C.width,C.height):et?l.renderbufferStorageMultisample(l.RENDERBUFFER,zt,gt,C.width,C.height):l.renderbufferStorage(l.RENDERBUFFER,gt,C.width,C.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,Wt,l.RENDERBUFFER,z)}else{const vt=C.textures;for(let Et=0;Et<vt.length;Et++){const gt=vt[Et],Wt=u.convert(gt.format,gt.colorSpace),zt=u.convert(gt.type),Bt=O(gt.internalFormat,Wt,zt,gt.colorSpace),ge=te(C);et&&Kt(C)===!1?l.renderbufferStorageMultisample(l.RENDERBUFFER,ge,Bt,C.width,C.height):Kt(C)?h.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,ge,Bt,C.width,C.height):l.renderbufferStorage(l.RENDERBUFFER,Bt,C.width,C.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function xt(z,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(l.FRAMEBUFFER,z),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const vt=a.get(C.depthTexture);vt.__renderTarget=C,(!vt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),ut(C.depthTexture,0);const Et=vt.__webglTexture,gt=te(C);if(C.depthTexture.format===Au)Kt(C)?h.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,Et,0,gt):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,Et,0);else if(C.depthTexture.format===Ru)Kt(C)?h.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,Et,0,gt):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,Et,0);else throw new Error("Unknown depthTexture format")}function bt(z){const C=a.get(z),et=z.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==z.depthTexture){const vt=z.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),vt){const Et=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,vt.removeEventListener("dispose",Et)};vt.addEventListener("dispose",Et),C.__depthDisposeCallback=Et}C.__boundDepthTexture=vt}if(z.depthTexture&&!C.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");xt(C.__webglFramebuffer,z)}else if(et){C.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(i.bindFramebuffer(l.FRAMEBUFFER,C.__webglFramebuffer[vt]),C.__webglDepthbuffer[vt]===void 0)C.__webglDepthbuffer[vt]=l.createRenderbuffer(),it(C.__webglDepthbuffer[vt],z,!1);else{const Et=z.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,gt=C.__webglDepthbuffer[vt];l.bindRenderbuffer(l.RENDERBUFFER,gt),l.framebufferRenderbuffer(l.FRAMEBUFFER,Et,l.RENDERBUFFER,gt)}}else if(i.bindFramebuffer(l.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=l.createRenderbuffer(),it(C.__webglDepthbuffer,z,!1);else{const vt=z.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,Et=C.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,Et),l.framebufferRenderbuffer(l.FRAMEBUFFER,vt,l.RENDERBUFFER,Et)}i.bindFramebuffer(l.FRAMEBUFFER,null)}function Ct(z,C,et){const vt=a.get(z);C!==void 0&&st(vt.__webglFramebuffer,z,z.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),et!==void 0&&bt(z)}function Tt(z){const C=z.texture,et=a.get(z),vt=a.get(C);z.addEventListener("dispose",L);const Et=z.textures,gt=z.isWebGLCubeRenderTarget===!0,Wt=Et.length>1;if(Wt||(vt.__webglTexture===void 0&&(vt.__webglTexture=l.createTexture()),vt.__version=C.version,f.memory.textures++),gt){et.__webglFramebuffer=[];for(let zt=0;zt<6;zt++)if(C.mipmaps&&C.mipmaps.length>0){et.__webglFramebuffer[zt]=[];for(let Bt=0;Bt<C.mipmaps.length;Bt++)et.__webglFramebuffer[zt][Bt]=l.createFramebuffer()}else et.__webglFramebuffer[zt]=l.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){et.__webglFramebuffer=[];for(let zt=0;zt<C.mipmaps.length;zt++)et.__webglFramebuffer[zt]=l.createFramebuffer()}else et.__webglFramebuffer=l.createFramebuffer();if(Wt)for(let zt=0,Bt=Et.length;zt<Bt;zt++){const ge=a.get(Et[zt]);ge.__webglTexture===void 0&&(ge.__webglTexture=l.createTexture(),f.memory.textures++)}if(z.samples>0&&Kt(z)===!1){et.__webglMultisampledFramebuffer=l.createFramebuffer(),et.__webglColorRenderbuffer=[],i.bindFramebuffer(l.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let zt=0;zt<Et.length;zt++){const Bt=Et[zt];et.__webglColorRenderbuffer[zt]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,et.__webglColorRenderbuffer[zt]);const ge=u.convert(Bt.format,Bt.colorSpace),Rt=u.convert(Bt.type),Xt=O(Bt.internalFormat,ge,Rt,Bt.colorSpace,z.isXRRenderTarget===!0),ee=te(z);l.renderbufferStorageMultisample(l.RENDERBUFFER,ee,Xt,z.width,z.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+zt,l.RENDERBUFFER,et.__webglColorRenderbuffer[zt])}l.bindRenderbuffer(l.RENDERBUFFER,null),z.depthBuffer&&(et.__webglDepthRenderbuffer=l.createRenderbuffer(),it(et.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(l.FRAMEBUFFER,null)}}if(gt){i.bindTexture(l.TEXTURE_CUBE_MAP,vt.__webglTexture),Yt(l.TEXTURE_CUBE_MAP,C);for(let zt=0;zt<6;zt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Bt=0;Bt<C.mipmaps.length;Bt++)st(et.__webglFramebuffer[zt][Bt],z,C,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Bt);else st(et.__webglFramebuffer[zt],z,C,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0);S(C)&&x(l.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Wt){for(let zt=0,Bt=Et.length;zt<Bt;zt++){const ge=Et[zt],Rt=a.get(ge);i.bindTexture(l.TEXTURE_2D,Rt.__webglTexture),Yt(l.TEXTURE_2D,ge),st(et.__webglFramebuffer,z,ge,l.COLOR_ATTACHMENT0+zt,l.TEXTURE_2D,0),S(ge)&&x(l.TEXTURE_2D)}i.unbindTexture()}else{let zt=l.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(zt=z.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),i.bindTexture(zt,vt.__webglTexture),Yt(zt,C),C.mipmaps&&C.mipmaps.length>0)for(let Bt=0;Bt<C.mipmaps.length;Bt++)st(et.__webglFramebuffer[Bt],z,C,l.COLOR_ATTACHMENT0,zt,Bt);else st(et.__webglFramebuffer,z,C,l.COLOR_ATTACHMENT0,zt,0);S(C)&&x(zt),i.unbindTexture()}z.depthBuffer&&bt(z)}function Mt(z){const C=z.textures;for(let et=0,vt=C.length;et<vt;et++){const Et=C[et];if(S(Et)){const gt=N(z),Wt=a.get(Et).__webglTexture;i.bindTexture(gt,Wt),x(gt),i.unbindTexture()}}}const $t=[],V=[];function Qe(z){if(z.samples>0){if(Kt(z)===!1){const C=z.textures,et=z.width,vt=z.height;let Et=l.COLOR_BUFFER_BIT;const gt=z.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,Wt=a.get(z),zt=C.length>1;if(zt)for(let Bt=0;Bt<C.length;Bt++)i.bindFramebuffer(l.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+Bt,l.RENDERBUFFER,null),i.bindFramebuffer(l.FRAMEBUFFER,Wt.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+Bt,l.TEXTURE_2D,null,0);i.bindFramebuffer(l.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.bindFramebuffer(l.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Bt=0;Bt<C.length;Bt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Et|=l.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Et|=l.STENCIL_BUFFER_BIT)),zt){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,Wt.__webglColorRenderbuffer[Bt]);const ge=a.get(C[Bt]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,ge,0)}l.blitFramebuffer(0,0,et,vt,0,0,et,vt,Et,l.NEAREST),p===!0&&($t.length=0,V.length=0,$t.push(l.COLOR_ATTACHMENT0+Bt),z.depthBuffer&&z.resolveDepthBuffer===!1&&($t.push(gt),V.push(gt),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,V)),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,$t))}if(i.bindFramebuffer(l.READ_FRAMEBUFFER,null),i.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),zt)for(let Bt=0;Bt<C.length;Bt++){i.bindFramebuffer(l.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+Bt,l.RENDERBUFFER,Wt.__webglColorRenderbuffer[Bt]);const ge=a.get(C[Bt]).__webglTexture;i.bindFramebuffer(l.FRAMEBUFFER,Wt.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+Bt,l.TEXTURE_2D,ge,0)}i.bindFramebuffer(l.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&p){const C=z.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[C])}}}function te(z){return Math.min(s.maxSamples,z.samples)}function Kt(z){const C=a.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function wt(z){const C=f.render.frame;_.get(z)!==C&&(_.set(z,C),z.update())}function oe(z,C){const et=z.colorSpace,vt=z.format,Et=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||et!==cl&&et!==Xr&&(Ne.getTransfer(et)===Ge?(vt!==la||Et!==rr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),C}function kt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(m.width=z.naturalWidth||z.width,m.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(m.width=z.displayWidth,m.height=z.displayHeight):(m.width=z.width,m.height=z.height),m}this.allocateTextureUnit=$,this.resetTextureUnits=at,this.setTexture2D=ut,this.setTexture2DArray=X,this.setTexture3D=Q,this.setTextureCube=Y,this.rebindTextures=Ct,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=Kt}function l3(l,t){function i(a,s=Xr){let u;const f=Ne.getTransfer(s);if(a===rr)return l.UNSIGNED_BYTE;if(a===L_)return l.UNSIGNED_SHORT_4_4_4_4;if(a===O_)return l.UNSIGNED_SHORT_5_5_5_1;if(a===YS)return l.UNSIGNED_INT_5_9_9_9_REV;if(a===XS)return l.BYTE;if(a===qS)return l.SHORT;if(a===Tu)return l.UNSIGNED_SHORT;if(a===N_)return l.INT;if(a===Ws)return l.UNSIGNED_INT;if(a===nr)return l.FLOAT;if(a===Bu)return l.HALF_FLOAT;if(a===WS)return l.ALPHA;if(a===jS)return l.RGB;if(a===la)return l.RGBA;if(a===ZS)return l.LUMINANCE;if(a===KS)return l.LUMINANCE_ALPHA;if(a===Au)return l.DEPTH_COMPONENT;if(a===Ru)return l.DEPTH_STENCIL;if(a===QS)return l.RED;if(a===z_)return l.RED_INTEGER;if(a===JS)return l.RG;if(a===P_)return l.RG_INTEGER;if(a===I_)return l.RGBA_INTEGER;if(a===Bf||a===Ff||a===Hf||a===Gf)if(f===Ge)if(u=t.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(a===Bf)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===Ff)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===Hf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Gf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=t.get("WEBGL_compressed_texture_s3tc"),u!==null){if(a===Bf)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===Ff)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===Hf)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Gf)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Xm||a===qm||a===Ym||a===Wm)if(u=t.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(a===Xm)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===qm)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Ym)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Wm)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===jm||a===Zm||a===Km)if(u=t.get("WEBGL_compressed_texture_etc"),u!==null){if(a===jm||a===Zm)return f===Ge?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(a===Km)return f===Ge?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===Qm||a===Jm||a===$m||a===t_||a===e_||a===n_||a===i_||a===a_||a===r_||a===s_||a===o_||a===l_||a===u_||a===c_)if(u=t.get("WEBGL_compressed_texture_astc"),u!==null){if(a===Qm)return f===Ge?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===Jm)return f===Ge?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===$m)return f===Ge?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===t_)return f===Ge?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===e_)return f===Ge?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===n_)return f===Ge?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===i_)return f===Ge?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===a_)return f===Ge?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===r_)return f===Ge?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===s_)return f===Ge?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===o_)return f===Ge?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===l_)return f===Ge?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===u_)return f===Ge?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===c_)return f===Ge?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===Vf||a===f_||a===h_)if(u=t.get("EXT_texture_compression_bptc"),u!==null){if(a===Vf)return f===Ge?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===f_)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===h_)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===$S||a===d_||a===p_||a===m_)if(u=t.get("EXT_texture_compression_rgtc"),u!==null){if(a===Vf)return u.COMPRESSED_RED_RGTC1_EXT;if(a===d_)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===p_)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===m_)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===bu?l.UNSIGNED_INT_24_8:l[a]!==void 0?l[a]:null}return{convert:i}}const u3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c3=`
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

}`;class f3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,a){if(this.texture===null){const s=new ii,u=t.properties.get(s);u.__webglTexture=i.texture,(i.depthNear!==a.depthNear||i.depthFar!==a.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,a=new or({vertexShader:u3,fragmentShader:c3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new ba(new ku(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class h3 extends gl{constructor(t,i){super();const a=this;let s=null,u=1,f=null,h="local-floor",p=1,m=null,_=null,g=null,v=null,M=null,T=null;const E=new f3,S=i.getContextAttributes();let x=null,N=null;const O=[],D=[],P=new Oe;let B=null;const L=new sa;L.viewport=new pn;const I=new sa;I.viewport=new pn;const R=[L,I],w=new LA;let G=null,at=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(b){let H=O[b];return H===void 0&&(H=new hm,O[b]=H),H.getTargetRaySpace()},this.getControllerGrip=function(b){let H=O[b];return H===void 0&&(H=new hm,O[b]=H),H.getGripSpace()},this.getHand=function(b){let H=O[b];return H===void 0&&(H=new hm,O[b]=H),H.getHandSpace()};function $(b){const H=D.indexOf(b.inputSource);if(H===-1)return;const st=O[H];st!==void 0&&(st.update(b.inputSource,b.frame,m||f),st.dispatchEvent({type:b.type,data:b.inputSource}))}function ft(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",ft),s.removeEventListener("inputsourceschange",ut);for(let b=0;b<O.length;b++){const H=D[b];H!==null&&(D[b]=null,O[b].disconnect(H))}G=null,at=null,E.reset(),t.setRenderTarget(x),M=null,v=null,g=null,s=null,N=null,he.stop(),a.isPresenting=!1,t.setPixelRatio(B),t.setSize(P.width,P.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(b){u=b,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(b){h=b,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||f},this.setReferenceSpace=function(b){m=b},this.getBaseLayer=function(){return v!==null?v:M},this.getBinding=function(){return g},this.getFrame=function(){return T},this.getSession=function(){return s},this.setSession=async function(b){if(s=b,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",ft),s.addEventListener("inputsourceschange",ut),S.xrCompatible!==!0&&await i.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,it=null,xt=null;S.depth&&(xt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,st=S.stencil?Ru:Au,it=S.stencil?bu:Ws);const bt={colorFormat:i.RGBA8,depthFormat:xt,scaleFactor:u};g=new XRWebGLBinding(s,i),v=g.createProjectionLayer(bt),s.updateRenderState({layers:[v]}),t.setPixelRatio(1),t.setSize(v.textureWidth,v.textureHeight,!1),N=new js(v.textureWidth,v.textureHeight,{format:la,type:rr,depthTexture:new h1(v.textureWidth,v.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const st={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:u};M=new XRWebGLLayer(s,i,st),s.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),N=new js(M.framebufferWidth,M.framebufferHeight,{format:la,type:rr,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(p),m=null,f=await s.requestReferenceSpace(h),he.setContext(s),he.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function ut(b){for(let H=0;H<b.removed.length;H++){const st=b.removed[H],it=D.indexOf(st);it>=0&&(D[it]=null,O[it].disconnect(st))}for(let H=0;H<b.added.length;H++){const st=b.added[H];let it=D.indexOf(st);if(it===-1){for(let bt=0;bt<O.length;bt++)if(bt>=D.length){D.push(st),it=bt;break}else if(D[bt]===null){D[bt]=st,it=bt;break}if(it===-1)break}const xt=O[it];xt&&xt.connect(st)}}const X=new ct,Q=new ct;function Y(b,H,st){X.setFromMatrixPosition(H.matrixWorld),Q.setFromMatrixPosition(st.matrixWorld);const it=X.distanceTo(Q),xt=H.projectionMatrix.elements,bt=st.projectionMatrix.elements,Ct=xt[14]/(xt[10]-1),Tt=xt[14]/(xt[10]+1),Mt=(xt[9]+1)/xt[5],$t=(xt[9]-1)/xt[5],V=(xt[8]-1)/xt[0],Qe=(bt[8]+1)/bt[0],te=Ct*V,Kt=Ct*Qe,wt=it/(-V+Qe),oe=wt*-V;if(H.matrixWorld.decompose(b.position,b.quaternion,b.scale),b.translateX(oe),b.translateZ(wt),b.matrixWorld.compose(b.position,b.quaternion,b.scale),b.matrixWorldInverse.copy(b.matrixWorld).invert(),xt[10]===-1)b.projectionMatrix.copy(H.projectionMatrix),b.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{const kt=Ct+wt,z=Tt+wt,C=te-oe,et=Kt+(it-oe),vt=Mt*Tt/z*kt,Et=$t*Tt/z*kt;b.projectionMatrix.makePerspective(C,et,vt,Et,kt,z),b.projectionMatrixInverse.copy(b.projectionMatrix).invert()}}function mt(b,H){H===null?b.matrixWorld.copy(b.matrix):b.matrixWorld.multiplyMatrices(H.matrixWorld,b.matrix),b.matrixWorldInverse.copy(b.matrixWorld).invert()}this.updateCamera=function(b){if(s===null)return;let H=b.near,st=b.far;E.texture!==null&&(E.depthNear>0&&(H=E.depthNear),E.depthFar>0&&(st=E.depthFar)),w.near=I.near=L.near=H,w.far=I.far=L.far=st,(G!==w.near||at!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),G=w.near,at=w.far),L.layers.mask=b.layers.mask|2,I.layers.mask=b.layers.mask|4,w.layers.mask=L.layers.mask|I.layers.mask;const it=b.parent,xt=w.cameras;mt(w,it);for(let bt=0;bt<xt.length;bt++)mt(xt[bt],it);xt.length===2?Y(w,L,I):w.projectionMatrix.copy(L.projectionMatrix),St(b,w,it)};function St(b,H,st){st===null?b.matrix.copy(H.matrixWorld):(b.matrix.copy(st.matrixWorld),b.matrix.invert(),b.matrix.multiply(H.matrixWorld)),b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(H.projectionMatrix),b.projectionMatrixInverse.copy(H.projectionMatrixInverse),b.isPerspectiveCamera&&(b.fov=__*2*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(v===null&&M===null))return p},this.setFoveation=function(b){p=b,v!==null&&(v.fixedFoveation=b),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=b)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(w)};let It=null;function Yt(b,H){if(_=H.getViewerPose(m||f),T=H,_!==null){const st=_.views;M!==null&&(t.setRenderTargetFramebuffer(N,M.framebuffer),t.setRenderTarget(N));let it=!1;st.length!==w.cameras.length&&(w.cameras.length=0,it=!0);for(let Ct=0;Ct<st.length;Ct++){const Tt=st[Ct];let Mt=null;if(M!==null)Mt=M.getViewport(Tt);else{const V=g.getViewSubImage(v,Tt);Mt=V.viewport,Ct===0&&(t.setRenderTargetTextures(N,V.colorTexture,V.depthStencilTexture),t.setRenderTarget(N))}let $t=R[Ct];$t===void 0&&($t=new sa,$t.layers.enable(Ct),$t.viewport=new pn,R[Ct]=$t),$t.matrix.fromArray(Tt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Tt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Ct===0&&(w.matrix.copy($t.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),it===!0&&w.cameras.push($t)}const xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){const Ct=g.getDepthInformation(st[0]);Ct&&Ct.isValid&&Ct.texture&&E.init(t,Ct,s.renderState)}}for(let st=0;st<O.length;st++){const it=D[st],xt=O[st];it!==null&&xt!==void 0&&xt.update(it,H,m||f)}It&&It(b,H),H.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:H}),T=null}const he=new p1;he.setAnimationLoop(Yt),this.setAnimationLoop=function(b){It=b},this.dispose=function(){}}}const Us=new sr,d3=new Mn;function p3(l,t){function i(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function a(S,x){x.color.getRGB(S.fogColor.value,l1(l)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function s(S,x,N,O,D){x.isMeshBasicMaterial||x.isMeshLambertMaterial?u(S,x):x.isMeshToonMaterial?(u(S,x),g(S,x)):x.isMeshPhongMaterial?(u(S,x),_(S,x)):x.isMeshStandardMaterial?(u(S,x),v(S,x),x.isMeshPhysicalMaterial&&M(S,x,D)):x.isMeshMatcapMaterial?(u(S,x),T(S,x)):x.isMeshDepthMaterial?u(S,x):x.isMeshDistanceMaterial?(u(S,x),E(S,x)):x.isMeshNormalMaterial?u(S,x):x.isLineBasicMaterial?(f(S,x),x.isLineDashedMaterial&&h(S,x)):x.isPointsMaterial?p(S,x,N,O):x.isSpriteMaterial?m(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function u(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,i(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===fi&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,i(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===fi&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,i(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,i(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const N=t.get(x),O=N.envMap,D=N.envMapRotation;O&&(S.envMap.value=O,Us.copy(D),Us.x*=-1,Us.y*=-1,Us.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),S.envMapRotation.value.setFromMatrix4(d3.makeRotationFromEuler(Us)),S.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,S.aoMapTransform))}function f(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform))}function h(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function p(S,x,N,O){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*N,S.scale.value=O*.5,x.map&&(S.map.value=x.map,i(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function m(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function _(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function g(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function v(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function M(S,x,N){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===fi&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=N.texture,S.transmissionSamplerSize.value.set(N.width,N.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,S.specularIntensityMapTransform))}function T(S,x){x.matcap&&(S.matcap.value=x.matcap)}function E(S,x){const N=t.get(x).light;S.referencePosition.value.setFromMatrixPosition(N.matrixWorld),S.nearDistance.value=N.shadow.camera.near,S.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:s}}function m3(l,t,i,a){let s={},u={},f=[];const h=l.getParameter(l.MAX_UNIFORM_BUFFER_BINDINGS);function p(N,O){const D=O.program;a.uniformBlockBinding(N,D)}function m(N,O){let D=s[N.id];D===void 0&&(T(N),D=_(N),s[N.id]=D,N.addEventListener("dispose",S));const P=O.program;a.updateUBOMapping(N,P);const B=t.render.frame;u[N.id]!==B&&(v(N),u[N.id]=B)}function _(N){const O=g();N.__bindingPointIndex=O;const D=l.createBuffer(),P=N.__size,B=N.usage;return l.bindBuffer(l.UNIFORM_BUFFER,D),l.bufferData(l.UNIFORM_BUFFER,P,B),l.bindBuffer(l.UNIFORM_BUFFER,null),l.bindBufferBase(l.UNIFORM_BUFFER,O,D),D}function g(){for(let N=0;N<h;N++)if(f.indexOf(N)===-1)return f.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(N){const O=s[N.id],D=N.uniforms,P=N.__cache;l.bindBuffer(l.UNIFORM_BUFFER,O);for(let B=0,L=D.length;B<L;B++){const I=Array.isArray(D[B])?D[B]:[D[B]];for(let R=0,w=I.length;R<w;R++){const G=I[R];if(M(G,B,R,P)===!0){const at=G.__offset,$=Array.isArray(G.value)?G.value:[G.value];let ft=0;for(let ut=0;ut<$.length;ut++){const X=$[ut],Q=E(X);typeof X=="number"||typeof X=="boolean"?(G.__data[0]=X,l.bufferSubData(l.UNIFORM_BUFFER,at+ft,G.__data)):X.isMatrix3?(G.__data[0]=X.elements[0],G.__data[1]=X.elements[1],G.__data[2]=X.elements[2],G.__data[3]=0,G.__data[4]=X.elements[3],G.__data[5]=X.elements[4],G.__data[6]=X.elements[5],G.__data[7]=0,G.__data[8]=X.elements[6],G.__data[9]=X.elements[7],G.__data[10]=X.elements[8],G.__data[11]=0):(X.toArray(G.__data,ft),ft+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}l.bufferSubData(l.UNIFORM_BUFFER,at,G.__data)}}}l.bindBuffer(l.UNIFORM_BUFFER,null)}function M(N,O,D,P){const B=N.value,L=O+"_"+D;if(P[L]===void 0)return typeof B=="number"||typeof B=="boolean"?P[L]=B:P[L]=B.clone(),!0;{const I=P[L];if(typeof B=="number"||typeof B=="boolean"){if(I!==B)return P[L]=B,!0}else if(I.equals(B)===!1)return I.copy(B),!0}return!1}function T(N){const O=N.uniforms;let D=0;const P=16;for(let L=0,I=O.length;L<I;L++){const R=Array.isArray(O[L])?O[L]:[O[L]];for(let w=0,G=R.length;w<G;w++){const at=R[w],$=Array.isArray(at.value)?at.value:[at.value];for(let ft=0,ut=$.length;ft<ut;ft++){const X=$[ft],Q=E(X),Y=D%P,mt=Y%Q.boundary,St=Y+mt;D+=mt,St!==0&&P-St<Q.storage&&(D+=P-St),at.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),at.__offset=D,D+=Q.storage}}}const B=D%P;return B>0&&(D+=P-B),N.__size=D,N.__cache={},this}function E(N){const O={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(O.boundary=4,O.storage=4):N.isVector2?(O.boundary=8,O.storage=8):N.isVector3||N.isColor?(O.boundary=16,O.storage=12):N.isVector4?(O.boundary=16,O.storage=16):N.isMatrix3?(O.boundary=48,O.storage=48):N.isMatrix4?(O.boundary=64,O.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),O}function S(N){const O=N.target;O.removeEventListener("dispose",S);const D=f.indexOf(O.__bindingPointIndex);f.splice(D,1),l.deleteBuffer(s[O.id]),delete s[O.id],delete u[O.id]}function x(){for(const N in s)l.deleteBuffer(s[N]);f=[],s={},u={}}return{bind:p,update:m,dispose:x}}class _3{constructor(t={}){const{canvas:i=Zb(),context:a=null,depth:s=!0,stencil:u=!1,alpha:f=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:v=!1}=t;this.isWebGLRenderer=!0;let M;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=a.getContextAttributes().alpha}else M=f;const T=new Uint32Array(4),E=new Int32Array(4);let S=null,x=null;const N=[],O=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let P=!1;this._outputColorSpace=Wi;let B=0,L=0,I=null,R=-1,w=null;const G=new pn,at=new pn;let $=null;const ft=new ke(0);let ut=0,X=i.width,Q=i.height,Y=1,mt=null,St=null;const It=new pn(0,0,X,Q),Yt=new pn(0,0,X,Q);let he=!1;const b=new f1;let H=!1,st=!1;const it=new Mn,xt=new Mn,bt=new ct,Ct=new pn,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function $t(){return I===null?Y:1}let V=a;function Qe(U,K){return i.getContext(U,K)}try{const U={alpha:!0,depth:s,stencil:u,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${U_}`),i.addEventListener("webglcontextlost",yt,!1),i.addEventListener("webglcontextrestored",Pt,!1),i.addEventListener("webglcontextcreationerror",Ht,!1),V===null){const K="webgl2";if(V=Qe(K,U),V===null)throw Qe(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let te,Kt,wt,oe,kt,z,C,et,vt,Et,gt,Wt,zt,Bt,ge,Rt,Xt,ee,ie,Vt,_e,le,Fe,q;function Ft(){te=new AC(V),te.init(),le=new l3(V,te),Kt=new xC(V,te,t,le),wt=new s3(V,te),Kt.reverseDepthBuffer&&v&&wt.buffers.depth.setReversed(!0),oe=new wC(V),kt=new Ww,z=new o3(V,te,wt,kt,Kt,le,oe),C=new SC(D),et=new bC(D),vt=new zA(V),Fe=new gC(V,vt),Et=new RC(V,vt,oe,Fe),gt=new UC(V,Et,vt,oe),ie=new DC(V,Kt,z),Rt=new yC(kt),Wt=new Yw(D,C,et,te,Kt,Fe,Rt),zt=new p3(D,kt),Bt=new Zw,ge=new e3(te),ee=new _C(D,C,et,wt,gt,M,p),Xt=new a3(D,gt,Kt),q=new m3(V,oe,Kt,wt),Vt=new vC(V,te,oe),_e=new CC(V,te,oe),oe.programs=Wt.programs,D.capabilities=Kt,D.extensions=te,D.properties=kt,D.renderLists=Bt,D.shadowMap=Xt,D.state=wt,D.info=oe}Ft();const ht=new h3(D,V);this.xr=ht,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const U=te.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=te.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(U){U!==void 0&&(Y=U,this.setSize(X,Q,!1))},this.getSize=function(U){return U.set(X,Q)},this.setSize=function(U,K,ot=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=U,Q=K,i.width=Math.floor(U*Y),i.height=Math.floor(K*Y),ot===!0&&(i.style.width=U+"px",i.style.height=K+"px"),this.setViewport(0,0,U,K)},this.getDrawingBufferSize=function(U){return U.set(X*Y,Q*Y).floor()},this.setDrawingBufferSize=function(U,K,ot){X=U,Q=K,Y=ot,i.width=Math.floor(U*ot),i.height=Math.floor(K*ot),this.setViewport(0,0,U,K)},this.getCurrentViewport=function(U){return U.copy(G)},this.getViewport=function(U){return U.copy(It)},this.setViewport=function(U,K,ot,lt){U.isVector4?It.set(U.x,U.y,U.z,U.w):It.set(U,K,ot,lt),wt.viewport(G.copy(It).multiplyScalar(Y).round())},this.getScissor=function(U){return U.copy(Yt)},this.setScissor=function(U,K,ot,lt){U.isVector4?Yt.set(U.x,U.y,U.z,U.w):Yt.set(U,K,ot,lt),wt.scissor(at.copy(Yt).multiplyScalar(Y).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(U){wt.setScissorTest(he=U)},this.setOpaqueSort=function(U){mt=U},this.setTransparentSort=function(U){St=U},this.getClearColor=function(U){return U.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(U=!0,K=!0,ot=!0){let lt=0;if(U){let J=!1;if(I!==null){const At=I.texture.format;J=At===I_||At===P_||At===z_}if(J){const At=I.texture.type,Ut=At===rr||At===Ws||At===Tu||At===bu||At===L_||At===O_,Dt=ee.getClearColor(),Lt=ee.getClearAlpha(),Jt=Dt.r,ae=Dt.g,Qt=Dt.b;Ut?(T[0]=Jt,T[1]=ae,T[2]=Qt,T[3]=Lt,V.clearBufferuiv(V.COLOR,0,T)):(E[0]=Jt,E[1]=ae,E[2]=Qt,E[3]=Lt,V.clearBufferiv(V.COLOR,0,E))}else lt|=V.COLOR_BUFFER_BIT}K&&(lt|=V.DEPTH_BUFFER_BIT),ot&&(lt|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",yt,!1),i.removeEventListener("webglcontextrestored",Pt,!1),i.removeEventListener("webglcontextcreationerror",Ht,!1),ee.dispose(),Bt.dispose(),ge.dispose(),kt.dispose(),C.dispose(),et.dispose(),gt.dispose(),Fe.dispose(),q.dispose(),Wt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Xn),ht.removeEventListener("sessionend",qu),wa.stop()};function yt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const U=oe.autoReset,K=Xt.enabled,ot=Xt.autoUpdate,lt=Xt.needsUpdate,J=Xt.type;Ft(),oe.autoReset=U,Xt.enabled=K,Xt.autoUpdate=ot,Xt.needsUpdate=lt,Xt.type=J}function Ht(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function se(U){const K=U.target;K.removeEventListener("dispose",se),tn(K)}function tn(U){Rn(U),kt.remove(U)}function Rn(U){const K=kt.get(U).programs;K!==void 0&&(K.forEach(function(ot){Wt.releaseProgram(ot)}),U.isShaderMaterial&&Wt.releaseShaderCache(U))}this.renderBufferDirect=function(U,K,ot,lt,J,At){K===null&&(K=Tt);const Ut=J.isMesh&&J.matrixWorld.determinant()<0,Dt=hh(U,K,ot,lt,J);wt.setMaterial(lt,Ut);let Lt=ot.index,Jt=1;if(lt.wireframe===!0){if(Lt=Et.getWireframeAttribute(ot),Lt===void 0)return;Jt=2}const ae=ot.drawRange,Qt=ot.attributes.position;let be=ae.start*Jt,we=(ae.start+ae.count)*Jt;At!==null&&(be=Math.max(be,At.start*Jt),we=Math.min(we,(At.start+At.count)*Jt)),Lt!==null?(be=Math.max(be,0),we=Math.min(we,Lt.count)):Qt!=null&&(be=Math.max(be,0),we=Math.min(we,Qt.count));const je=we-be;if(je<0||je===1/0)return;Fe.setup(J,lt,Dt,ot,Lt);let Xe,ve=Vt;if(Lt!==null&&(Xe=vt.get(Lt),ve=_e,ve.setIndex(Xe)),J.isMesh)lt.wireframe===!0?(wt.setLineWidth(lt.wireframeLinewidth*$t()),ve.setMode(V.LINES)):ve.setMode(V.TRIANGLES);else if(J.isLine){let jt=lt.linewidth;jt===void 0&&(jt=1),wt.setLineWidth(jt*$t()),J.isLineSegments?ve.setMode(V.LINES):J.isLineLoop?ve.setMode(V.LINE_LOOP):ve.setMode(V.LINE_STRIP)}else J.isPoints?ve.setMode(V.POINTS):J.isSprite&&ve.setMode(V.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)kf("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))ve.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const jt=J._multiDrawStarts,en=J._multiDrawCounts,Se=J._multiDrawCount,wn=Lt?vt.get(Lt).bytesPerElement:1,$e=kt.get(lt).currentProgram.getUniforms();for(let qn=0;qn<Se;qn++)$e.setValue(V,"_gl_DrawID",qn),ve.render(jt[qn]/wn,en[qn])}else if(J.isInstancedMesh)ve.renderInstances(be,je,J.count);else if(ot.isInstancedBufferGeometry){const jt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,en=Math.min(ot.instanceCount,jt);ve.renderInstances(be,je,en)}else ve.render(be,je)};function Te(U,K,ot){U.transparent===!0&&U.side===er&&U.forceSinglePass===!1?(U.side=fi,U.needsUpdate=!0,Ua(U,K,ot),U.side=Jr,U.needsUpdate=!0,Ua(U,K,ot),U.side=er):Ua(U,K,ot)}this.compile=function(U,K,ot=null){ot===null&&(ot=U),x=ge.get(ot),x.init(K),O.push(x),ot.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),U!==ot&&U.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),x.setupLights();const lt=new Set;return U.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const At=J.material;if(At)if(Array.isArray(At))for(let Ut=0;Ut<At.length;Ut++){const Dt=At[Ut];Te(Dt,ot,J),lt.add(Dt)}else Te(At,ot,J),lt.add(At)}),x=O.pop(),lt},this.compileAsync=function(U,K,ot=null){const lt=this.compile(U,K,ot);return new Promise(J=>{function At(){if(lt.forEach(function(Ut){kt.get(Ut).currentProgram.isReady()&&lt.delete(Ut)}),lt.size===0){J(U);return}setTimeout(At,10)}te.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Je=null;function Cn(U){Je&&Je(U)}function Xn(){wa.stop()}function qu(){wa.start()}const wa=new p1;wa.setAnimationLoop(Cn),typeof self<"u"&&wa.setContext(self),this.setAnimationLoop=function(U){Je=U,ht.setAnimationLoop(U),U===null?wa.stop():wa.start()},ht.addEventListener("sessionstart",Xn),ht.addEventListener("sessionend",qu),this.render=function(U,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(K),K=ht.getCamera()),U.isScene===!0&&U.onBeforeRender(D,U,K,I),x=ge.get(U,O.length),x.init(K),O.push(x),xt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),b.setFromProjectionMatrix(xt),st=this.localClippingEnabled,H=Rt.init(this.clippingPlanes,st),S=Bt.get(U,N.length),S.init(),N.push(S),ht.enabled===!0&&ht.isPresenting===!0){const At=D.xr.getDepthSensingMesh();At!==null&&xl(At,K,-1/0,D.sortObjects)}xl(U,K,0,D.sortObjects),S.finish(),D.sortObjects===!0&&S.sort(mt,St),Mt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Mt&&ee.addToRenderList(S,U),this.info.render.frame++,H===!0&&Rt.beginShadows();const ot=x.state.shadowsArray;Xt.render(ot,U,K),H===!0&&Rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=S.opaque,J=S.transmissive;if(x.setupLights(),K.isArrayCamera){const At=K.cameras;if(J.length>0)for(let Ut=0,Dt=At.length;Ut<Dt;Ut++){const Lt=At[Ut];as(lt,J,U,Lt)}Mt&&ee.render(U);for(let Ut=0,Dt=At.length;Ut<Dt;Ut++){const Lt=At[Ut];is(S,U,Lt,Lt.viewport)}}else J.length>0&&as(lt,J,U,K),Mt&&ee.render(U),is(S,U,K);I!==null&&L===0&&(z.updateMultisampleRenderTarget(I),z.updateRenderTargetMipmap(I)),U.isScene===!0&&U.onAfterRender(D,U,K),Fe.resetDefaultState(),R=-1,w=null,O.pop(),O.length>0?(x=O[O.length-1],H===!0&&Rt.setGlobalState(D.clippingPlanes,x.state.camera)):x=null,N.pop(),N.length>0?S=N[N.length-1]:S=null};function xl(U,K,ot,lt){if(U.visible===!1)return;if(U.layers.test(K.layers)){if(U.isGroup)ot=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(K);else if(U.isLight)x.pushLight(U),U.castShadow&&x.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||b.intersectsSprite(U)){lt&&Ct.setFromMatrixPosition(U.matrixWorld).applyMatrix4(xt);const Ut=gt.update(U),Dt=U.material;Dt.visible&&S.push(U,Ut,Dt,ot,Ct.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||b.intersectsObject(U))){const Ut=gt.update(U),Dt=U.material;if(lt&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Ct.copy(U.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Ct.copy(Ut.boundingSphere.center)),Ct.applyMatrix4(U.matrixWorld).applyMatrix4(xt)),Array.isArray(Dt)){const Lt=Ut.groups;for(let Jt=0,ae=Lt.length;Jt<ae;Jt++){const Qt=Lt[Jt],be=Dt[Qt.materialIndex];be&&be.visible&&S.push(U,Ut,be,ot,Ct.z,Qt)}}else Dt.visible&&S.push(U,Ut,Dt,ot,Ct.z,null)}}const At=U.children;for(let Ut=0,Dt=At.length;Ut<Dt;Ut++)xl(At[Ut],K,ot,lt)}function is(U,K,ot,lt){const J=U.opaque,At=U.transmissive,Ut=U.transparent;x.setupLightsView(ot),H===!0&&Rt.setGlobalState(D.clippingPlanes,ot),lt&&wt.viewport(G.copy(lt)),J.length>0&&Da(J,K,ot),At.length>0&&Da(At,K,ot),Ut.length>0&&Da(Ut,K,ot),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function as(U,K,ot,lt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[lt.id]===void 0&&(x.state.transmissionRenderTarget[lt.id]=new js(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Bu:rr,minFilter:Hs,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));const At=x.state.transmissionRenderTarget[lt.id],Ut=lt.viewport||G;At.setSize(Ut.z*D.transmissionResolutionScale,Ut.w*D.transmissionResolutionScale);const Dt=D.getRenderTarget();D.setRenderTarget(At),D.getClearColor(ft),ut=D.getClearAlpha(),ut<1&&D.setClearColor(16777215,.5),D.clear(),Mt&&ee.render(ot);const Lt=D.toneMapping;D.toneMapping=Zr;const Jt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),x.setupLightsView(lt),H===!0&&Rt.setGlobalState(D.clippingPlanes,lt),Da(U,ot,lt),z.updateMultisampleRenderTarget(At),z.updateRenderTargetMipmap(At),te.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Qt=0,be=K.length;Qt<be;Qt++){const we=K[Qt],je=we.object,Xe=we.geometry,ve=we.material,jt=we.group;if(ve.side===er&&je.layers.test(lt.layers)){const en=ve.side;ve.side=fi,ve.needsUpdate=!0,ca(je,ot,lt,Xe,ve,jt),ve.side=en,ve.needsUpdate=!0,ae=!0}}ae===!0&&(z.updateMultisampleRenderTarget(At),z.updateRenderTargetMipmap(At))}D.setRenderTarget(Dt),D.setClearColor(ft,ut),Jt!==void 0&&(lt.viewport=Jt),D.toneMapping=Lt}function Da(U,K,ot){const lt=K.isScene===!0?K.overrideMaterial:null;for(let J=0,At=U.length;J<At;J++){const Ut=U[J],Dt=Ut.object,Lt=Ut.geometry,Jt=Ut.group;let ae=Ut.material;ae.allowOverride===!0&&lt!==null&&(ae=lt),Dt.layers.test(ot.layers)&&ca(Dt,K,ot,Lt,ae,Jt)}}function ca(U,K,ot,lt,J,At){U.onBeforeRender(D,K,ot,lt,J,At),U.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),J.onBeforeRender(D,K,ot,lt,U,At),J.transparent===!0&&J.side===er&&J.forceSinglePass===!1?(J.side=fi,J.needsUpdate=!0,D.renderBufferDirect(ot,K,lt,J,U,At),J.side=Jr,J.needsUpdate=!0,D.renderBufferDirect(ot,K,lt,J,U,At),J.side=er):D.renderBufferDirect(ot,K,lt,J,U,At),U.onAfterRender(D,K,ot,lt,J,At)}function Ua(U,K,ot){K.isScene!==!0&&(K=Tt);const lt=kt.get(U),J=x.state.lights,At=x.state.shadowsArray,Ut=J.state.version,Dt=Wt.getParameters(U,J.state,At,K,ot),Lt=Wt.getProgramCacheKey(Dt);let Jt=lt.programs;lt.environment=U.isMeshStandardMaterial?K.environment:null,lt.fog=K.fog,lt.envMap=(U.isMeshStandardMaterial?et:C).get(U.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&U.envMap===null?K.environmentRotation:U.envMapRotation,Jt===void 0&&(U.addEventListener("dispose",se),Jt=new Map,lt.programs=Jt);let ae=Jt.get(Lt);if(ae!==void 0){if(lt.currentProgram===ae&&lt.lightsStateVersion===Ut)return yl(U,Dt),ae}else Dt.uniforms=Wt.getUniforms(U),U.onBeforeCompile(Dt,D),ae=Wt.acquireProgram(Dt,Lt),Jt.set(Lt,ae),lt.uniforms=Dt.uniforms;const Qt=lt.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Qt.clippingPlanes=Rt.uniform),yl(U,Dt),lt.needsLights=Sl(U),lt.lightsStateVersion=Ut,lt.needsLights&&(Qt.ambientLightColor.value=J.state.ambient,Qt.lightProbe.value=J.state.probe,Qt.directionalLights.value=J.state.directional,Qt.directionalLightShadows.value=J.state.directionalShadow,Qt.spotLights.value=J.state.spot,Qt.spotLightShadows.value=J.state.spotShadow,Qt.rectAreaLights.value=J.state.rectArea,Qt.ltc_1.value=J.state.rectAreaLTC1,Qt.ltc_2.value=J.state.rectAreaLTC2,Qt.pointLights.value=J.state.point,Qt.pointLightShadows.value=J.state.pointShadow,Qt.hemisphereLights.value=J.state.hemi,Qt.directionalShadowMap.value=J.state.directionalShadowMap,Qt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Qt.spotShadowMap.value=J.state.spotShadowMap,Qt.spotLightMatrix.value=J.state.spotLightMatrix,Qt.spotLightMap.value=J.state.spotLightMap,Qt.pointShadowMap.value=J.state.pointShadowMap,Qt.pointShadowMatrix.value=J.state.pointShadowMatrix),lt.currentProgram=ae,lt.uniformsList=null,ae}function cr(U){if(U.uniformsList===null){const K=U.currentProgram.getUniforms();U.uniformsList=Xf.seqWithValue(K.seq,U.uniforms)}return U.uniformsList}function yl(U,K){const ot=kt.get(U);ot.outputColorSpace=K.outputColorSpace,ot.batching=K.batching,ot.batchingColor=K.batchingColor,ot.instancing=K.instancing,ot.instancingColor=K.instancingColor,ot.instancingMorph=K.instancingMorph,ot.skinning=K.skinning,ot.morphTargets=K.morphTargets,ot.morphNormals=K.morphNormals,ot.morphColors=K.morphColors,ot.morphTargetsCount=K.morphTargetsCount,ot.numClippingPlanes=K.numClippingPlanes,ot.numIntersection=K.numClipIntersection,ot.vertexAlphas=K.vertexAlphas,ot.vertexTangents=K.vertexTangents,ot.toneMapping=K.toneMapping}function hh(U,K,ot,lt,J){K.isScene!==!0&&(K=Tt),z.resetTextureUnits();const At=K.fog,Ut=lt.isMeshStandardMaterial?K.environment:null,Dt=I===null?D.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:cl,Lt=(lt.isMeshStandardMaterial?et:C).get(lt.envMap||Ut),Jt=lt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ae=!!ot.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Qt=!!ot.morphAttributes.position,be=!!ot.morphAttributes.normal,we=!!ot.morphAttributes.color;let je=Zr;lt.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(je=D.toneMapping);const Xe=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,ve=Xe!==void 0?Xe.length:0,jt=kt.get(lt),en=x.state.lights;if(H===!0&&(st===!0||U!==w)){const zn=U===w&&lt.id===R;Rt.setState(lt,U,zn)}let Se=!1;lt.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==en.state.version||jt.outputColorSpace!==Dt||J.isBatchedMesh&&jt.batching===!1||!J.isBatchedMesh&&jt.batching===!0||J.isBatchedMesh&&jt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&jt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&jt.instancing===!1||!J.isInstancedMesh&&jt.instancing===!0||J.isSkinnedMesh&&jt.skinning===!1||!J.isSkinnedMesh&&jt.skinning===!0||J.isInstancedMesh&&jt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&jt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&jt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&jt.instancingMorph===!1&&J.morphTexture!==null||jt.envMap!==Lt||lt.fog===!0&&jt.fog!==At||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Rt.numPlanes||jt.numIntersection!==Rt.numIntersection)||jt.vertexAlphas!==Jt||jt.vertexTangents!==ae||jt.morphTargets!==Qt||jt.morphNormals!==be||jt.morphColors!==we||jt.toneMapping!==je||jt.morphTargetsCount!==ve)&&(Se=!0):(Se=!0,jt.__version=lt.version);let wn=jt.currentProgram;Se===!0&&(wn=Ua(lt,K,J));let $e=!1,qn=!1,fr=!1;const qe=wn.getUniforms(),mn=jt.uniforms;if(wt.useProgram(wn.program)&&($e=!0,qn=!0,fr=!0),lt.id!==R&&(R=lt.id,qn=!0),$e||w!==U){wt.buffers.depth.getReversed()?(it.copy(U.projectionMatrix),Qb(it),Jb(it),qe.setValue(V,"projectionMatrix",it)):qe.setValue(V,"projectionMatrix",U.projectionMatrix),qe.setValue(V,"viewMatrix",U.matrixWorldInverse);const Pn=qe.map.cameraPosition;Pn!==void 0&&Pn.setValue(V,bt.setFromMatrixPosition(U.matrixWorld)),Kt.logarithmicDepthBuffer&&qe.setValue(V,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&qe.setValue(V,"isOrthographic",U.isOrthographicCamera===!0),w!==U&&(w=U,qn=!0,fr=!0)}if(J.isSkinnedMesh){qe.setOptional(V,J,"bindMatrix"),qe.setOptional(V,J,"bindMatrixInverse");const zn=J.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),qe.setValue(V,"boneTexture",zn.boneTexture,z))}J.isBatchedMesh&&(qe.setOptional(V,J,"batchingTexture"),qe.setValue(V,"batchingTexture",J._matricesTexture,z),qe.setOptional(V,J,"batchingIdTexture"),qe.setValue(V,"batchingIdTexture",J._indirectTexture,z),qe.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&qe.setValue(V,"batchingColorTexture",J._colorsTexture,z));const En=ot.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&ie.update(J,ot,wn),(qn||jt.receiveShadow!==J.receiveShadow)&&(jt.receiveShadow=J.receiveShadow,qe.setValue(V,"receiveShadow",J.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(mn.envMap.value=Lt,mn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&K.environment!==null&&(mn.envMapIntensity.value=K.environmentIntensity),qn&&(qe.setValue(V,"toneMappingExposure",D.toneMappingExposure),jt.needsLights&&Yu(mn,fr),At&&lt.fog===!0&&zt.refreshFogUniforms(mn,At),zt.refreshMaterialUniforms(mn,lt,Y,Q,x.state.transmissionRenderTarget[U.id]),Xf.upload(V,cr(jt),mn,z)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Xf.upload(V,cr(jt),mn,z),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&qe.setValue(V,"center",J.center),qe.setValue(V,"modelViewMatrix",J.modelViewMatrix),qe.setValue(V,"normalMatrix",J.normalMatrix),qe.setValue(V,"modelMatrix",J.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const zn=lt.uniformsGroups;for(let Pn=0,Qs=zn.length;Pn<Qs;Pn++){const Na=zn[Pn];q.update(Na,wn),q.bind(Na,wn)}}return wn}function Yu(U,K){U.ambientLightColor.needsUpdate=K,U.lightProbe.needsUpdate=K,U.directionalLights.needsUpdate=K,U.directionalLightShadows.needsUpdate=K,U.pointLights.needsUpdate=K,U.pointLightShadows.needsUpdate=K,U.spotLights.needsUpdate=K,U.spotLightShadows.needsUpdate=K,U.rectAreaLights.needsUpdate=K,U.hemisphereLights.needsUpdate=K}function Sl(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(U,K,ot){const lt=kt.get(U);lt.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),kt.get(U.texture).__webglTexture=K,kt.get(U.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:ot,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,K){const ot=kt.get(U);ot.__webglFramebuffer=K,ot.__useDefaultFramebuffer=K===void 0};const rs=V.createFramebuffer();this.setRenderTarget=function(U,K=0,ot=0){I=U,B=K,L=ot;let lt=!0,J=null,At=!1,Ut=!1;if(U){const Lt=kt.get(U);if(Lt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(V.FRAMEBUFFER,null),lt=!1;else if(Lt.__webglFramebuffer===void 0)z.setupRenderTarget(U);else if(Lt.__hasExternalTextures)z.rebindTextures(U,kt.get(U.texture).__webglTexture,kt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const Qt=U.depthTexture;if(Lt.__boundDepthTexture!==Qt){if(Qt!==null&&kt.has(Qt)&&(U.width!==Qt.image.width||U.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(U)}}const Jt=U.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Ut=!0);const ae=kt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(ae[K])?J=ae[K][ot]:J=ae[K],At=!0):U.samples>0&&z.useMultisampledRTT(U)===!1?J=kt.get(U).__webglMultisampledFramebuffer:Array.isArray(ae)?J=ae[ot]:J=ae,G.copy(U.viewport),at.copy(U.scissor),$=U.scissorTest}else G.copy(It).multiplyScalar(Y).floor(),at.copy(Yt).multiplyScalar(Y).floor(),$=he;if(ot!==0&&(J=rs),wt.bindFramebuffer(V.FRAMEBUFFER,J)&&lt&&wt.drawBuffers(U,J),wt.viewport(G),wt.scissor(at),wt.setScissorTest($),At){const Lt=kt.get(U.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+K,Lt.__webglTexture,ot)}else if(Ut){const Lt=kt.get(U.texture),Jt=K;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Lt.__webglTexture,ot,Jt)}else if(U!==null&&ot!==0){const Lt=kt.get(U.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Lt.__webglTexture,ot)}R=-1},this.readRenderTargetPixels=function(U,K,ot,lt,J,At,Ut){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=kt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ut!==void 0&&(Dt=Dt[Ut]),Dt){wt.bindFramebuffer(V.FRAMEBUFFER,Dt);try{const Lt=U.texture,Jt=Lt.format,ae=Lt.type;if(!Kt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=U.width-lt&&ot>=0&&ot<=U.height-J&&V.readPixels(K,ot,lt,J,le.convert(Jt),le.convert(ae),At)}finally{const Lt=I!==null?kt.get(I).__webglFramebuffer:null;wt.bindFramebuffer(V.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(U,K,ot,lt,J,At,Ut){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=kt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ut!==void 0&&(Dt=Dt[Ut]),Dt)if(K>=0&&K<=U.width-lt&&ot>=0&&ot<=U.height-J){wt.bindFramebuffer(V.FRAMEBUFFER,Dt);const Lt=U.texture,Jt=Lt.format,ae=Lt.type;if(!Kt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Qt),V.bufferData(V.PIXEL_PACK_BUFFER,At.byteLength,V.STREAM_READ),V.readPixels(K,ot,lt,J,le.convert(Jt),le.convert(ae),0);const be=I!==null?kt.get(I).__webglFramebuffer:null;wt.bindFramebuffer(V.FRAMEBUFFER,be);const we=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Kb(V,we,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Qt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,At),V.deleteBuffer(Qt),V.deleteSync(we),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,K=null,ot=0){const lt=Math.pow(2,-ot),J=Math.floor(U.image.width*lt),At=Math.floor(U.image.height*lt),Ut=K!==null?K.x:0,Dt=K!==null?K.y:0;z.setTexture2D(U,0),V.copyTexSubImage2D(V.TEXTURE_2D,ot,0,0,Ut,Dt,J,At),wt.unbindTexture()};const dh=V.createFramebuffer(),Wu=V.createFramebuffer();this.copyTextureToTexture=function(U,K,ot=null,lt=null,J=0,At=null){At===null&&(J!==0?(kf("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=J,J=0):At=0);let Ut,Dt,Lt,Jt,ae,Qt,be,we,je;const Xe=U.isCompressedTexture?U.mipmaps[At]:U.image;if(ot!==null)Ut=ot.max.x-ot.min.x,Dt=ot.max.y-ot.min.y,Lt=ot.isBox3?ot.max.z-ot.min.z:1,Jt=ot.min.x,ae=ot.min.y,Qt=ot.isBox3?ot.min.z:0;else{const En=Math.pow(2,-J);Ut=Math.floor(Xe.width*En),Dt=Math.floor(Xe.height*En),U.isDataArrayTexture?Lt=Xe.depth:U.isData3DTexture?Lt=Math.floor(Xe.depth*En):Lt=1,Jt=0,ae=0,Qt=0}lt!==null?(be=lt.x,we=lt.y,je=lt.z):(be=0,we=0,je=0);const ve=le.convert(K.format),jt=le.convert(K.type);let en;K.isData3DTexture?(z.setTexture3D(K,0),en=V.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(z.setTexture2DArray(K,0),en=V.TEXTURE_2D_ARRAY):(z.setTexture2D(K,0),en=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,K.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,K.unpackAlignment);const Se=V.getParameter(V.UNPACK_ROW_LENGTH),wn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),$e=V.getParameter(V.UNPACK_SKIP_PIXELS),qn=V.getParameter(V.UNPACK_SKIP_ROWS),fr=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Xe.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Xe.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Jt),V.pixelStorei(V.UNPACK_SKIP_ROWS,ae),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Qt);const qe=U.isDataArrayTexture||U.isData3DTexture,mn=K.isDataArrayTexture||K.isData3DTexture;if(U.isDepthTexture){const En=kt.get(U),zn=kt.get(K),Pn=kt.get(En.__renderTarget),Qs=kt.get(zn.__renderTarget);wt.bindFramebuffer(V.READ_FRAMEBUFFER,Pn.__webglFramebuffer),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Qs.__webglFramebuffer);for(let Na=0;Na<Lt;Na++)qe&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,kt.get(U).__webglTexture,J,Qt+Na),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,kt.get(K).__webglTexture,At,je+Na)),V.blitFramebuffer(Jt,ae,Ut,Dt,be,we,Ut,Dt,V.DEPTH_BUFFER_BIT,V.NEAREST);wt.bindFramebuffer(V.READ_FRAMEBUFFER,null),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(J!==0||U.isRenderTargetTexture||kt.has(U)){const En=kt.get(U),zn=kt.get(K);wt.bindFramebuffer(V.READ_FRAMEBUFFER,dh),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Wu);for(let Pn=0;Pn<Lt;Pn++)qe?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,En.__webglTexture,J,Qt+Pn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,En.__webglTexture,J),mn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,zn.__webglTexture,At,je+Pn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,zn.__webglTexture,At),J!==0?V.blitFramebuffer(Jt,ae,Ut,Dt,be,we,Ut,Dt,V.COLOR_BUFFER_BIT,V.NEAREST):mn?V.copyTexSubImage3D(en,At,be,we,je+Pn,Jt,ae,Ut,Dt):V.copyTexSubImage2D(en,At,be,we,Jt,ae,Ut,Dt);wt.bindFramebuffer(V.READ_FRAMEBUFFER,null),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else mn?U.isDataTexture||U.isData3DTexture?V.texSubImage3D(en,At,be,we,je,Ut,Dt,Lt,ve,jt,Xe.data):K.isCompressedArrayTexture?V.compressedTexSubImage3D(en,At,be,we,je,Ut,Dt,Lt,ve,Xe.data):V.texSubImage3D(en,At,be,we,je,Ut,Dt,Lt,ve,jt,Xe):U.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,At,be,we,Ut,Dt,ve,jt,Xe.data):U.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,At,be,we,Xe.width,Xe.height,ve,Xe.data):V.texSubImage2D(V.TEXTURE_2D,At,be,we,Ut,Dt,ve,jt,Xe);V.pixelStorei(V.UNPACK_ROW_LENGTH,Se),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,wn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,$e),V.pixelStorei(V.UNPACK_SKIP_ROWS,qn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,fr),At===0&&K.generateMipmaps&&V.generateMipmap(en),wt.unbindTexture()},this.copyTextureToTexture3D=function(U,K,ot=null,lt=null,J=0){return kf('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,K,ot,lt,J)},this.initRenderTarget=function(U){kt.get(U).__webglFramebuffer===void 0&&z.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?z.setTextureCube(U,0):U.isData3DTexture?z.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?z.setTexture2DArray(U,0):z.setTexture2D(U,0),wt.unbindTexture()},this.resetState=function(){B=0,L=0,I=null,wt.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ne._getUnpackColorSpace()}}function $a(l){if(l===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return l}function x1(l,t){l.prototype=Object.create(t.prototype),l.prototype.constructor=l,l.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Li={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},wu={duration:.5,overwrite:!1,delay:0},V_,kn,an,Zi=1e8,Ve=1/Zi,v_=Math.PI*2,g3=v_/4,v3=0,y1=Math.sqrt,x3=Math.cos,y3=Math.sin,On=function(t){return typeof t=="string"},fn=function(t){return typeof t=="function"},lr=function(t){return typeof t=="number"},k_=function(t){return typeof t>"u"},Ca=function(t){return typeof t=="object"},hi=function(t){return t!==!1},X_=function(){return typeof window<"u"},If=function(t){return fn(t)||On(t)},S1=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Qn=Array.isArray,S3=/random\([^)]+\)/g,M3=/,\s*/g,gS=/(?:-?\.?\d|\.)+/gi,M1=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,tl=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,ym=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,E1=/[+-]=-?[.\d]+/,E3=/[^,'"\[\]\s]+/gi,T3=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,on,Ma,x_,q_,Oi={},Qf={},T1,b1=function(t){return(Qf=hl(t,Oi))&&_i},Y_=function(t,i){return console.warn("Invalid property",t,"set to",i,"Missing plugin? gsap.registerPlugin()")},Du=function(t,i){return!i&&console.warn(t)},A1=function(t,i){return t&&(Oi[t]=i)&&Qf&&(Qf[t]=i)||Oi},Uu=function(){return 0},b3={suppressEvents:!0,isStart:!0,kill:!1},qf={suppressEvents:!0,kill:!1},A3={suppressEvents:!0},W_={},Kr=[],y_={},R1,Ci={},Sm={},vS=30,Yf=[],j_="",Z_=function(t){var i=t[0],a,s;if(Ca(i)||fn(i)||(t=[t]),!(a=(i._gsap||{}).harness)){for(s=Yf.length;s--&&!Yf[s].targetTest(i););a=Yf[s]}for(s=t.length;s--;)t[s]&&(t[s]._gsap||(t[s]._gsap=new Z1(t[s],a)))||t.splice(s,1);return t},ks=function(t){return t._gsap||Z_(Ki(t))[0]._gsap},C1=function(t,i,a){return(a=t[i])&&fn(a)?t[i]():k_(a)&&t.getAttribute&&t.getAttribute(i)||a},di=function(t,i){return(t=t.split(",")).forEach(i)||t},dn=function(t){return Math.round(t*1e5)/1e5||0},sn=function(t){return Math.round(t*1e7)/1e7||0},al=function(t,i){var a=i.charAt(0),s=parseFloat(i.substr(2));return t=parseFloat(t),a==="+"?t+s:a==="-"?t-s:a==="*"?t*s:t/s},R3=function(t,i){for(var a=i.length,s=0;t.indexOf(i[s])<0&&++s<a;);return s<a},Jf=function(){var t=Kr.length,i=Kr.slice(0),a,s;for(y_={},Kr.length=0,a=0;a<t;a++)s=i[a],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},K_=function(t){return!!(t._initted||t._startAt||t.add)},w1=function(t,i,a,s){Kr.length&&!kn&&Jf(),t.render(i,a,!!(kn&&i<0&&K_(t))),Kr.length&&!kn&&Jf()},D1=function(t){var i=parseFloat(t);return(i||i===0)&&(t+"").match(E3).length<2?i:On(t)?t.trim():t},U1=function(t){return t},zi=function(t,i){for(var a in i)a in t||(t[a]=i[a]);return t},C3=function(t){return function(i,a){for(var s in a)s in i||s==="duration"&&t||s==="ease"||(i[s]=a[s])}},hl=function(t,i){for(var a in i)t[a]=i[a];return t},xS=function l(t,i){for(var a in i)a!=="__proto__"&&a!=="constructor"&&a!=="prototype"&&(t[a]=Ca(i[a])?l(t[a]||(t[a]={}),i[a]):i[a]);return t},$f=function(t,i){var a={},s;for(s in t)s in i||(a[s]=t[s]);return a},Su=function(t){var i=t.parent||on,a=t.keyframes?C3(Qn(t.keyframes)):zi;if(hi(t.inherit))for(;i;)a(t,i.vars.defaults),i=i.parent||i._dp;return t},w3=function(t,i){for(var a=t.length,s=a===i.length;s&&a--&&t[a]===i[a];);return a<0},N1=function(t,i,a,s,u){var f=t[s],h;if(u)for(h=i[u];f&&f[u]>h;)f=f._prev;return f?(i._next=f._next,f._next=i):(i._next=t[a],t[a]=i),i._next?i._next._prev=i:t[s]=i,i._prev=f,i.parent=i._dp=t,i},uh=function(t,i,a,s){a===void 0&&(a="_first"),s===void 0&&(s="_last");var u=i._prev,f=i._next;u?u._next=f:t[a]===i&&(t[a]=f),f?f._prev=u:t[s]===i&&(t[s]=u),i._next=i._prev=i.parent=null},$r=function(t,i){t.parent&&(!i||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Xs=function(t,i){if(t&&(!i||i._end>t._dur||i._start<0))for(var a=t;a;)a._dirty=1,a=a.parent;return t},D3=function(t){for(var i=t.parent;i&&i.parent;)i._dirty=1,i.totalDuration(),i=i.parent;return t},S_=function(t,i,a,s){return t._startAt&&(kn?t._startAt.revert(qf):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(i,!0,s))},U3=function l(t){return!t||t._ts&&l(t.parent)},yS=function(t){return t._repeat?dl(t._tTime,t=t.duration()+t._rDelay)*t:0},dl=function(t,i){var a=Math.floor(t=sn(t/i));return t&&a===t?a-1:a},th=function(t,i){return(t-i._start)*i._ts+(i._ts>=0?0:i._dirty?i.totalDuration():i._tDur)},ch=function(t){return t._end=sn(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ve)||0))},fh=function(t,i){var a=t._dp;return a&&a.smoothChildTiming&&t._ts&&(t._start=sn(a._time-(t._ts>0?i/t._ts:((t._dirty?t.totalDuration():t._tDur)-i)/-t._ts)),ch(t),a._dirty||Xs(a,t)),t},L1=function(t,i){var a;if((i._time||!i._dur&&i._initted||i._start<t._time&&(i._dur||!i.add))&&(a=th(t.rawTime(),i),(!i._dur||Xu(0,i.totalDuration(),a)-i._tTime>Ve)&&i.render(a,!0)),Xs(t,i)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(a=t;a._dp;)a.rawTime()>=0&&a.totalTime(a._tTime),a=a._dp;t._zTime=-Ve}},Ta=function(t,i,a,s){return i.parent&&$r(i),i._start=sn((lr(a)?a:!a&&eh(i)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:a||t!==on?Yi(t,a,i):t._time)+i._delay),i._end=sn(i._start+(i.totalDuration()/Math.abs(i.timeScale())||0)),N1(t,i,"_first","_last",t._sort?"_start":0),eh(i)||(t._recent=i),s||L1(t,i),t._ts<0&&fh(t,t._tTime),t},O1=function(t,i){return(Oi.ScrollTrigger||Y_("scrollTrigger",i))&&Oi.ScrollTrigger.create(i,t)},z1=function(t,i,a,s,u){if(J_(t,i,u),!t._initted)return 1;if(!a&&t._pt&&!kn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&R1!==wi.frame)return Kr.push(t),t._lazy=[u,s],1},N3=function l(t){var i=t.parent;return i&&i._ts&&i._initted&&!i._lock&&(i.rawTime()<0||l(i))},eh=function(t){var i=t.data;return i==="isFromStart"||i==="isStart"},L3=function(t,i,a,s){var u=t.ratio,f=i<0||!i&&(!t._start&&N3(t)&&!(!t._initted&&eh(t))||(t._ts<0||t._dp._ts<0)&&!eh(t))?0:1,h=t._rDelay,p=0,m,_,g;if(h&&t._repeat&&(p=Xu(0,t._tDur,i),_=dl(p,h),t._yoyo&&_&1&&(f=1-f),_!==dl(t._tTime,h)&&(u=1-f,t.vars.repeatRefresh&&t._initted&&t.invalidate())),f!==u||kn||s||t._zTime===Ve||!i&&t._zTime){if(!t._initted&&z1(t,i,s,a,p))return;for(g=t._zTime,t._zTime=i||(a?Ve:0),a||(a=i&&!g),t.ratio=f,t._from&&(f=1-f),t._time=0,t._tTime=p,m=t._pt;m;)m.r(f,m.d),m=m._next;i<0&&S_(t,i,a,!0),t._onUpdate&&!a&&Di(t,"onUpdate"),p&&t._repeat&&!a&&t.parent&&Di(t,"onRepeat"),(i>=t._tDur||i<0)&&t.ratio===f&&(f&&$r(t,1),!a&&!kn&&(Di(t,f?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=i)},O3=function(t,i,a){var s;if(a>i)for(s=t._first;s&&s._start<=a;){if(s.data==="isPause"&&s._start>i)return s;s=s._next}else for(s=t._last;s&&s._start>=a;){if(s.data==="isPause"&&s._start<i)return s;s=s._prev}},pl=function(t,i,a,s){var u=t._repeat,f=sn(i)||0,h=t._tTime/t._tDur;return h&&!s&&(t._time*=f/t._dur),t._dur=f,t._tDur=u?u<0?1e10:sn(f*(u+1)+t._rDelay*u):f,h>0&&!s&&fh(t,t._tTime=t._tDur*h),t.parent&&ch(t),a||Xs(t.parent,t),t},SS=function(t){return t instanceof ci?Xs(t):pl(t,t._dur)},z3={_start:0,endTime:Uu,totalDuration:Uu},Yi=function l(t,i,a){var s=t.labels,u=t._recent||z3,f=t.duration()>=Zi?u.endTime(!1):t._dur,h,p,m;return On(i)&&(isNaN(i)||i in s)?(p=i.charAt(0),m=i.substr(-1)==="%",h=i.indexOf("="),p==="<"||p===">"?(h>=0&&(i=i.replace(/=/,"")),(p==="<"?u._start:u.endTime(u._repeat>=0))+(parseFloat(i.substr(1))||0)*(m?(h<0?u:a).totalDuration()/100:1)):h<0?(i in s||(s[i]=f),s[i]):(p=parseFloat(i.charAt(h-1)+i.substr(h+1)),m&&a&&(p=p/100*(Qn(a)?a[0]:a).totalDuration()),h>1?l(t,i.substr(0,h-1),a)+p:f+p)):i==null?f:+i},Mu=function(t,i,a){var s=lr(i[1]),u=(s?2:1)+(t<2?0:1),f=i[u],h,p;if(s&&(f.duration=i[1]),f.parent=a,t){for(h=f,p=a;p&&!("immediateRender"in h);)h=p.vars.defaults||{},p=hi(p.vars.inherit)&&p.parent;f.immediateRender=hi(h.immediateRender),t<2?f.runBackwards=1:f.startAt=i[u-1]}return new Sn(i[0],f,i[u+1])},ns=function(t,i){return t||t===0?i(t):i},Xu=function(t,i,a){return a<t?t:a>i?i:a},Kn=function(t,i){return!On(t)||!(i=T3.exec(t))?"":i[1]},P3=function(t,i,a){return ns(a,function(s){return Xu(t,i,s)})},M_=[].slice,P1=function(t,i){return t&&Ca(t)&&"length"in t&&(!i&&!t.length||t.length-1 in t&&Ca(t[0]))&&!t.nodeType&&t!==Ma},I3=function(t,i,a){return a===void 0&&(a=[]),t.forEach(function(s){var u;return On(s)&&!i||P1(s,1)?(u=a).push.apply(u,Ki(s)):a.push(s)})||a},Ki=function(t,i,a){return an&&!i&&an.selector?an.selector(t):On(t)&&!a&&(x_||!ml())?M_.call((i||q_).querySelectorAll(t),0):Qn(t)?I3(t,a):P1(t)?M_.call(t,0):t?[t]:[]},E_=function(t){return t=Ki(t)[0]||Du("Invalid scope")||{},function(i){var a=t.current||t.nativeElement||t;return Ki(i,a.querySelectorAll?a:a===t?Du("Invalid scope")||q_.createElement("div"):t)}},I1=function(t){return t.sort(function(){return .5-Math.random()})},B1=function(t){if(fn(t))return t;var i=Ca(t)?t:{each:t},a=qs(i.ease),s=i.from||0,u=parseFloat(i.base)||0,f={},h=s>0&&s<1,p=isNaN(s)||h,m=i.axis,_=s,g=s;return On(s)?_=g={center:.5,edges:.5,end:1}[s]||0:!h&&p&&(_=s[0],g=s[1]),function(v,M,T){var E=(T||i).length,S=f[E],x,N,O,D,P,B,L,I,R;if(!S){if(R=i.grid==="auto"?0:(i.grid||[1,Zi])[1],!R){for(L=-Zi;L<(L=T[R++].getBoundingClientRect().left)&&R<E;);R<E&&R--}for(S=f[E]=[],x=p?Math.min(R,E)*_-.5:s%R,N=R===Zi?0:p?E*g/R-.5:s/R|0,L=0,I=Zi,B=0;B<E;B++)O=B%R-x,D=N-(B/R|0),S[B]=P=m?Math.abs(m==="y"?D:O):y1(O*O+D*D),P>L&&(L=P),P<I&&(I=P);s==="random"&&I1(S),S.max=L-I,S.min=I,S.v=E=(parseFloat(i.amount)||parseFloat(i.each)*(R>E?E-1:m?m==="y"?E/R:R:Math.max(R,E/R))||0)*(s==="edges"?-1:1),S.b=E<0?u-E:u,S.u=Kn(i.amount||i.each)||0,a=a&&E<0?K3(a):a}return E=(S[v]-S.min)/S.max||0,sn(S.b+(a?a(E):E)*S.v)+S.u}},T_=function(t){var i=Math.pow(10,((t+"").split(".")[1]||"").length);return function(a){var s=sn(Math.round(parseFloat(a)/t)*t*i);return(s-s%1)/i+(lr(a)?0:Kn(a))}},F1=function(t,i){var a=Qn(t),s,u;return!a&&Ca(t)&&(s=a=t.radius||Zi,t.values?(t=Ki(t.values),(u=!lr(t[0]))&&(s*=s)):t=T_(t.increment)),ns(i,a?fn(t)?function(f){return u=t(f),Math.abs(u-f)<=s?u:f}:function(f){for(var h=parseFloat(u?f.x:f),p=parseFloat(u?f.y:0),m=Zi,_=0,g=t.length,v,M;g--;)u?(v=t[g].x-h,M=t[g].y-p,v=v*v+M*M):v=Math.abs(t[g]-h),v<m&&(m=v,_=g);return _=!s||m<=s?t[_]:f,u||_===f||lr(f)?_:_+Kn(f)}:T_(t))},H1=function(t,i,a,s){return ns(Qn(t)?!i:a===!0?!!(a=0):!s,function(){return Qn(t)?t[~~(Math.random()*t.length)]:(a=a||1e-5)&&(s=a<1?Math.pow(10,(a+"").length-2):1)&&Math.floor(Math.round((t-a/2+Math.random()*(i-t+a*.99))/a)*a*s)/s})},B3=function(){for(var t=arguments.length,i=new Array(t),a=0;a<t;a++)i[a]=arguments[a];return function(s){return i.reduce(function(u,f){return f(u)},s)}},F3=function(t,i){return function(a){return t(parseFloat(a))+(i||Kn(a))}},H3=function(t,i,a){return V1(t,i,0,1,a)},G1=function(t,i,a){return ns(a,function(s){return t[~~i(s)]})},G3=function l(t,i,a){var s=i-t;return Qn(t)?G1(t,l(0,t.length),i):ns(a,function(u){return(s+(u-t)%s)%s+t})},V3=function l(t,i,a){var s=i-t,u=s*2;return Qn(t)?G1(t,l(0,t.length-1),i):ns(a,function(f){return f=(u+(f-t)%u)%u||0,t+(f>s?u-f:f)})},Nu=function(t){return t.replace(S3,function(i){var a=i.indexOf("[")+1,s=i.substring(a||7,a?i.indexOf("]"):i.length-1).split(M3);return H1(a?s:+s[0],a?0:+s[1],+s[2]||1e-5)})},V1=function(t,i,a,s,u){var f=i-t,h=s-a;return ns(u,function(p){return a+((p-t)/f*h||0)})},k3=function l(t,i,a,s){var u=isNaN(t+i)?0:function(M){return(1-M)*t+M*i};if(!u){var f=On(t),h={},p,m,_,g,v;if(a===!0&&(s=1)&&(a=null),f)t={p:t},i={p:i};else if(Qn(t)&&!Qn(i)){for(_=[],g=t.length,v=g-2,m=1;m<g;m++)_.push(l(t[m-1],t[m]));g--,u=function(T){T*=g;var E=Math.min(v,~~T);return _[E](T-E)},a=i}else s||(t=hl(Qn(t)?[]:{},t));if(!_){for(p in i)Q_.call(h,t,p,"get",i[p]);u=function(T){return eg(T,h)||(f?t.p:t)}}}return ns(a,u)},MS=function(t,i,a){var s=t.labels,u=Zi,f,h,p;for(f in s)h=s[f]-i,h<0==!!a&&h&&u>(h=Math.abs(h))&&(p=f,u=h);return p},Di=function(t,i,a){var s=t.vars,u=s[i],f=an,h=t._ctx,p,m,_;if(u)return p=s[i+"Params"],m=s.callbackScope||t,a&&Kr.length&&Jf(),h&&(an=h),_=p?u.apply(m,p):u.call(m),an=f,_},xu=function(t){return $r(t),t.scrollTrigger&&t.scrollTrigger.kill(!!kn),t.progress()<1&&Di(t,"onInterrupt"),t},el,k1=[],X1=function(t){if(t)if(t=!t.name&&t.default||t,X_()||t.headless){var i=t.name,a=fn(t),s=i&&!a&&t.init?function(){this._props=[]}:t,u={init:Uu,render:eg,add:Q_,kill:sD,modifier:rD,rawVars:0},f={targetTest:0,get:0,getSetter:tg,aliases:{},register:0};if(ml(),t!==s){if(Ci[i])return;zi(s,zi($f(t,u),f)),hl(s.prototype,hl(u,$f(t,f))),Ci[s.prop=i]=s,t.targetTest&&(Yf.push(s),W_[i]=1),i=(i==="css"?"CSS":i.charAt(0).toUpperCase()+i.substr(1))+"Plugin"}A1(i,s),t.register&&t.register(_i,s,pi)}else k1.push(t)},We=255,yu={aqua:[0,We,We],lime:[0,We,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,We],navy:[0,0,128],white:[We,We,We],olive:[128,128,0],yellow:[We,We,0],orange:[We,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[We,0,0],pink:[We,192,203],cyan:[0,We,We],transparent:[We,We,We,0]},Mm=function(t,i,a){return t+=t<0?1:t>1?-1:0,(t*6<1?i+(a-i)*t*6:t<.5?a:t*3<2?i+(a-i)*(2/3-t)*6:i)*We+.5|0},q1=function(t,i,a){var s=t?lr(t)?[t>>16,t>>8&We,t&We]:0:yu.black,u,f,h,p,m,_,g,v,M,T;if(!s){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),yu[t])s=yu[t];else if(t.charAt(0)==="#"){if(t.length<6&&(u=t.charAt(1),f=t.charAt(2),h=t.charAt(3),t="#"+u+u+f+f+h+h+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return s=parseInt(t.substr(1,6),16),[s>>16,s>>8&We,s&We,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),s=[t>>16,t>>8&We,t&We]}else if(t.substr(0,3)==="hsl"){if(s=T=t.match(gS),!i)p=+s[0]%360/360,m=+s[1]/100,_=+s[2]/100,f=_<=.5?_*(m+1):_+m-_*m,u=_*2-f,s.length>3&&(s[3]*=1),s[0]=Mm(p+1/3,u,f),s[1]=Mm(p,u,f),s[2]=Mm(p-1/3,u,f);else if(~t.indexOf("="))return s=t.match(M1),a&&s.length<4&&(s[3]=1),s}else s=t.match(gS)||yu.transparent;s=s.map(Number)}return i&&!T&&(u=s[0]/We,f=s[1]/We,h=s[2]/We,g=Math.max(u,f,h),v=Math.min(u,f,h),_=(g+v)/2,g===v?p=m=0:(M=g-v,m=_>.5?M/(2-g-v):M/(g+v),p=g===u?(f-h)/M+(f<h?6:0):g===f?(h-u)/M+2:(u-f)/M+4,p*=60),s[0]=~~(p+.5),s[1]=~~(m*100+.5),s[2]=~~(_*100+.5)),a&&s.length<4&&(s[3]=1),s},Y1=function(t){var i=[],a=[],s=-1;return t.split(Qr).forEach(function(u){var f=u.match(tl)||[];i.push.apply(i,f),a.push(s+=f.length+1)}),i.c=a,i},ES=function(t,i,a){var s="",u=(t+s).match(Qr),f=i?"hsla(":"rgba(",h=0,p,m,_,g;if(!u)return t;if(u=u.map(function(v){return(v=q1(v,i,1))&&f+(i?v[0]+","+v[1]+"%,"+v[2]+"%,"+v[3]:v.join(","))+")"}),a&&(_=Y1(t),p=a.c,p.join(s)!==_.c.join(s)))for(m=t.replace(Qr,"1").split(tl),g=m.length-1;h<g;h++)s+=m[h]+(~p.indexOf(h)?u.shift()||f+"0,0,0,0)":(_.length?_:u.length?u:a).shift());if(!m)for(m=t.split(Qr),g=m.length-1;h<g;h++)s+=m[h]+u[h];return s+m[g]},Qr=(function(){var l="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in yu)l+="|"+t+"\\b";return new RegExp(l+")","gi")})(),X3=/hsl[a]?\(/,W1=function(t){var i=t.join(" "),a;if(Qr.lastIndex=0,Qr.test(i))return a=X3.test(i),t[1]=ES(t[1],a),t[0]=ES(t[0],a,Y1(t[1])),!0},Lu,wi=(function(){var l=Date.now,t=500,i=33,a=l(),s=a,u=1e3/240,f=u,h=[],p,m,_,g,v,M,T=function E(S){var x=l()-s,N=S===!0,O,D,P,B;if((x>t||x<0)&&(a+=x-i),s+=x,P=s-a,O=P-f,(O>0||N)&&(B=++g.frame,v=P-g.time*1e3,g.time=P=P/1e3,f+=O+(O>=u?0:u-O),D=1),N||(p=m(E)),D)for(M=0;M<h.length;M++)h[M](P,v,B,S)};return g={time:0,frame:0,tick:function(){T(!0)},deltaRatio:function(S){return v/(1e3/(S||60))},wake:function(){T1&&(!x_&&X_()&&(Ma=x_=window,q_=Ma.document||{},Oi.gsap=_i,(Ma.gsapVersions||(Ma.gsapVersions=[])).push(_i.version),b1(Qf||Ma.GreenSockGlobals||!Ma.gsap&&Ma||{}),k1.forEach(X1)),_=typeof requestAnimationFrame<"u"&&requestAnimationFrame,p&&g.sleep(),m=_||function(S){return setTimeout(S,f-g.time*1e3+1|0)},Lu=1,T(2))},sleep:function(){(_?cancelAnimationFrame:clearTimeout)(p),Lu=0,m=Uu},lagSmoothing:function(S,x){t=S||1/0,i=Math.min(x||33,t)},fps:function(S){u=1e3/(S||240),f=g.time*1e3+u},add:function(S,x,N){var O=x?function(D,P,B,L){S(D,P,B,L),g.remove(O)}:S;return g.remove(S),h[N?"unshift":"push"](O),ml(),O},remove:function(S,x){~(x=h.indexOf(S))&&h.splice(x,1)&&M>=x&&M--},_listeners:h},g})(),ml=function(){return!Lu&&wi.wake()},Re={},q3=/^[\d.\-M][\d.\-,\s]/,Y3=/["']/g,W3=function(t){for(var i={},a=t.substr(1,t.length-3).split(":"),s=a[0],u=1,f=a.length,h,p,m;u<f;u++)p=a[u],h=u!==f-1?p.lastIndexOf(","):p.length,m=p.substr(0,h),i[s]=isNaN(m)?m.replace(Y3,"").trim():+m,s=p.substr(h+1).trim();return i},j3=function(t){var i=t.indexOf("(")+1,a=t.indexOf(")"),s=t.indexOf("(",i);return t.substring(i,~s&&s<a?t.indexOf(")",a+1):a)},Z3=function(t){var i=(t+"").split("("),a=Re[i[0]];return a&&i.length>1&&a.config?a.config.apply(null,~t.indexOf("{")?[W3(i[1])]:j3(t).split(",").map(D1)):Re._CE&&q3.test(t)?Re._CE("",t):a},K3=function(t){return function(i){return 1-t(1-i)}},qs=function(t,i){return t&&(fn(t)?t:Re[t]||Z3(t))||i},Ks=function(t,i,a,s){a===void 0&&(a=function(p){return 1-i(1-p)}),s===void 0&&(s=function(p){return p<.5?i(p*2)/2:1-i((1-p)*2)/2});var u={easeIn:i,easeOut:a,easeInOut:s},f;return di(t,function(h){Re[h]=Oi[h]=u,Re[f=h.toLowerCase()]=a;for(var p in u)Re[f+(p==="easeIn"?".in":p==="easeOut"?".out":".inOut")]=Re[h+"."+p]=u[p]}),u},j1=function(t){return function(i){return i<.5?(1-t(1-i*2))/2:.5+t((i-.5)*2)/2}},Em=function l(t,i,a){var s=i>=1?i:1,u=(a||(t?.3:.45))/(i<1?i:1),f=u/v_*(Math.asin(1/s)||0),h=function(_){return _===1?1:s*Math.pow(2,-10*_)*y3((_-f)*u)+1},p=t==="out"?h:t==="in"?function(m){return 1-h(1-m)}:j1(h);return u=v_/u,p.config=function(m,_){return l(t,m,_)},p},Tm=function l(t,i){i===void 0&&(i=1.70158);var a=function(f){return f?--f*f*((i+1)*f+i)+1:0},s=t==="out"?a:t==="in"?function(u){return 1-a(1-u)}:j1(a);return s.config=function(u){return l(t,u)},s};di("Linear,Quad,Cubic,Quart,Quint,Strong",function(l,t){var i=t<5?t+1:t;Ks(l+",Power"+(i-1),t?function(a){return Math.pow(a,i)}:function(a){return a},function(a){return 1-Math.pow(1-a,i)},function(a){return a<.5?Math.pow(a*2,i)/2:1-Math.pow((1-a)*2,i)/2})});Re.Linear.easeNone=Re.none=Re.Linear.easeIn;Ks("Elastic",Em("in"),Em("out"),Em());(function(l,t){var i=1/t,a=2*i,s=2.5*i,u=function(h){return h<i?l*h*h:h<a?l*Math.pow(h-1.5/t,2)+.75:h<s?l*(h-=2.25/t)*h+.9375:l*Math.pow(h-2.625/t,2)+.984375};Ks("Bounce",function(f){return 1-u(1-f)},u)})(7.5625,2.75);Ks("Expo",function(l){return Math.pow(2,10*(l-1))*l+l*l*l*l*l*l*(1-l)});Ks("Circ",function(l){return-(y1(1-l*l)-1)});Ks("Sine",function(l){return l===1?1:-x3(l*g3)+1});Ks("Back",Tm("in"),Tm("out"),Tm());Re.SteppedEase=Re.steps=Oi.SteppedEase={config:function(t,i){t===void 0&&(t=1);var a=1/t,s=t+(i?0:1),u=i?1:0,f=1-Ve;return function(h){return((s*Xu(0,f,h)|0)+u)*a}}};wu.ease=Re["quad.out"];di("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(l){return j_+=l+","+l+"Params,"});var Z1=function(t,i){this.id=v3++,t._gsap=this,this.target=t,this.harness=i,this.get=i?i.get:C1,this.set=i?i.getSetter:tg},Ou=(function(){function l(i){this.vars=i,this._delay=+i.delay||0,(this._repeat=i.repeat===1/0?-2:i.repeat||0)&&(this._rDelay=i.repeatDelay||0,this._yoyo=!!i.yoyo||!!i.yoyoEase),this._ts=1,pl(this,+i.duration,1,1),this.data=i.data,an&&(this._ctx=an,an.data.push(this)),Lu||wi.wake()}var t=l.prototype;return t.delay=function(a){return a||a===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+a-this._delay),this._delay=a,this):this._delay},t.duration=function(a){return arguments.length?this.totalDuration(this._repeat>0?a+(a+this._rDelay)*this._repeat:a):this.totalDuration()&&this._dur},t.totalDuration=function(a){return arguments.length?(this._dirty=0,pl(this,this._repeat<0?a:(a-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(a,s){if(ml(),!arguments.length)return this._tTime;var u=this._dp;if(u&&u.smoothChildTiming&&this._ts){for(fh(this,a),!u._dp||u.parent||L1(u,this);u&&u.parent;)u.parent._time!==u._start+(u._ts>=0?u._tTime/u._ts:(u.totalDuration()-u._tTime)/-u._ts)&&u.totalTime(u._tTime,!0),u=u.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&a<this._tDur||this._ts<0&&a>0||!this._tDur&&!a)&&Ta(this._dp,this,this._start-this._delay)}return(this._tTime!==a||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===Ve||!this._initted&&this._dur&&a||!a&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=a),w1(this,a,s)),this},t.time=function(a,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),a+yS(this))%(this._dur+this._rDelay)||(a?this._dur:0),s):this._time},t.totalProgress=function(a,s){return arguments.length?this.totalTime(this.totalDuration()*a,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(a,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-a:a)+yS(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(a,s){var u=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(a-1)*u,s):this._repeat?dl(this._tTime,u)+1:1},t.timeScale=function(a,s){if(!arguments.length)return this._rts===-Ve?0:this._rts;if(this._rts===a)return this;var u=this.parent&&this._ts?th(this.parent._time,this):this._tTime,f=this._rts<0;this._rts=+a||0,this._ts=this._ps||a===-Ve?0:this._rts;var h=this.totalDuration();return(f!==this._rts<0||u>0&&u<h)&&this.totalTime(Xu(-Math.abs(this._delay),h,u),s!==!1),ch(this),D3(this)},t.paused=function(a){if(!arguments.length)return this._ps;if(this._ps!==a)if(this._ps=a,a)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ml(),this._ts=this._rts;var s=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,u=this.progress()===1&&Math.abs(this._zTime)!==Ve,f;if(u)for(this._tTime-=Ve,f=this._first;f;){if(!f._dur&&f._zTime<0&&f._ts&&f._start<=s+Ve){u=!1;break}f=f._next}this.totalTime(s,u)}return this},t.startTime=function(a){if(arguments.length){this._start=sn(a);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&Ta(s,this,this._start-this._delay),this}return this._start},t.endTime=function(a){return this._start+(hi(a)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(a){var s=this.parent||this._dp;return s?a&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?th(s.rawTime(a),this):this._tTime:this._tTime},t.revert=function(a){a===void 0&&(a=A3);var s=kn;return kn=a,K_(this)&&(this.timeline&&this.timeline.revert(a),this.totalTime(-.01,a.suppressEvents)),this.data!=="nested"&&a.kill!==!1&&this.kill(),kn=s,this},t.globalTime=function(a){for(var s=this,u=arguments.length?a:s.rawTime();s;)u=s._start+u/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(a):u},t.repeat=function(a){return arguments.length?(this._repeat=a===1/0?-2:a,SS(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(a){if(arguments.length){var s=this._time;return this._rDelay=a,SS(this),s?this.time(s):this}return this._rDelay},t.yoyo=function(a){return arguments.length?(this._yoyo=a,this):this._yoyo},t.seek=function(a,s){return this.totalTime(Yi(this,a),hi(s))},t.restart=function(a,s){return this.play().totalTime(a?-this._delay:0,hi(s)),this._dur||(this._zTime=-Ve),this},t.play=function(a,s){return a!=null&&this.seek(a,s),this.reversed(!1).paused(!1)},t.reverse=function(a,s){return a!=null&&this.seek(a||this.totalDuration(),s),this.reversed(!0).paused(!1)},t.pause=function(a,s){return a!=null&&this.seek(a,s),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(a){return arguments.length?(!!a!==this.reversed()&&this.timeScale(-this._rts||(a?-Ve:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ve,this},t.isActive=function(){var a=this.parent||this._dp,s=this._start,u;return!!(!a||this._ts&&this._initted&&a.isActive()&&(u=a.rawTime(!0))>=s&&u<this.endTime(!0)-Ve)},t.eventCallback=function(a,s,u){var f=this.vars;return arguments.length>1?(s?(f[a]=s,u&&(f[a+"Params"]=u),a==="onUpdate"&&(this._onUpdate=s)):delete f[a],this):f[a]},t.then=function(a){var s=this,u=s._prom;return new Promise(function(f){var h=fn(a)?a:U1,p=function(){var _=s.then;s.then=null,u&&u(),fn(h)&&(h=h(s))&&(h.then||h===s)&&(s.then=_),f(h),s.then=_};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?p():s._prom=p})},t.kill=function(){xu(this)},l})();zi(Ou.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ve,_prom:0,_ps:!1,_rts:1});var ci=(function(l){x1(t,l);function t(a,s){var u;return a===void 0&&(a={}),u=l.call(this,a)||this,u.labels={},u.smoothChildTiming=!!a.smoothChildTiming,u.autoRemoveChildren=!!a.autoRemoveChildren,u._sort=hi(a.sortChildren),on&&Ta(a.parent||on,$a(u),s),a.reversed&&u.reverse(),a.paused&&u.paused(!0),a.scrollTrigger&&O1($a(u),a.scrollTrigger),u}var i=t.prototype;return i.to=function(s,u,f){return Mu(0,arguments,this),this},i.from=function(s,u,f){return Mu(1,arguments,this),this},i.fromTo=function(s,u,f,h){return Mu(2,arguments,this),this},i.set=function(s,u,f){return u.duration=0,u.parent=this,Su(u).repeatDelay||(u.repeat=0),u.immediateRender=!!u.immediateRender,new Sn(s,u,Yi(this,f),1),this},i.call=function(s,u,f){return Ta(this,Sn.delayedCall(0,s,u),f)},i.staggerTo=function(s,u,f,h,p,m,_){return f.duration=u,f.stagger=f.stagger||h,f.onComplete=m,f.onCompleteParams=_,f.parent=this,new Sn(s,f,Yi(this,p)),this},i.staggerFrom=function(s,u,f,h,p,m,_){return f.runBackwards=1,Su(f).immediateRender=hi(f.immediateRender),this.staggerTo(s,u,f,h,p,m,_)},i.staggerFromTo=function(s,u,f,h,p,m,_,g){return h.startAt=f,Su(h).immediateRender=hi(h.immediateRender),this.staggerTo(s,u,h,p,m,_,g)},i.render=function(s,u,f){var h=this._time,p=this._dirty?this.totalDuration():this._tDur,m=this._dur,_=s<=0?0:sn(s),g=this._zTime<0!=s<0&&(this._initted||!m),v,M,T,E,S,x,N,O,D,P,B,L;if(this!==on&&_>p&&s>=0&&(_=p),_!==this._tTime||f||g){if(h!==this._time&&m&&(_+=this._time-h,s+=this._time-h),v=_,D=this._start,O=this._ts,x=!O,g&&(m||(h=this._zTime),(s||!u)&&(this._zTime=s)),this._repeat){if(B=this._yoyo,S=m+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(S*100+s,u,f);if(v=sn(_%S),_===p?(E=this._repeat,v=m):(P=sn(_/S),E=~~P,E&&E===P&&(v=m,E--),v>m&&(v=m)),P=dl(this._tTime,S),!h&&this._tTime&&P!==E&&this._tTime-P*S-this._dur<=0&&(P=E),B&&E&1&&(v=m-v,L=1),E!==P&&!this._lock){var I=B&&P&1,R=I===(B&&E&1);if(E<P&&(I=!I),h=I?0:_%m?m:_,this._lock=1,this.render(h||(L?0:sn(E*S)),u,!m)._lock=0,this._tTime=_,!u&&this.parent&&Di(this,"onRepeat"),this.vars.repeatRefresh&&!L&&(this.invalidate()._lock=1,P=E),h&&h!==this._time||x!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(m=this._dur,p=this._tDur,R&&(this._lock=2,h=I?m:-1e-4,this.render(h,!0),this.vars.repeatRefresh&&!L&&this.invalidate()),this._lock=0,!this._ts&&!x)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(N=O3(this,sn(h),sn(v)),N&&(_-=v-(v=N._start))),this._tTime=_,this._time=v,this._act=!!O,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,h=0),!h&&_&&m&&!u&&!P&&(Di(this,"onStart"),this._tTime!==_))return this;if(v>=h&&s>=0)for(M=this._first;M;){if(T=M._next,(M._act||v>=M._start)&&M._ts&&N!==M){if(M.parent!==this)return this.render(s,u,f);if(M.render(M._ts>0?(v-M._start)*M._ts:(M._dirty?M.totalDuration():M._tDur)+(v-M._start)*M._ts,u,f),v!==this._time||!this._ts&&!x){N=0,T&&(_+=this._zTime=-Ve);break}}M=T}else{M=this._last;for(var w=s<0?s:v;M;){if(T=M._prev,(M._act||w<=M._end)&&M._ts&&N!==M){if(M.parent!==this)return this.render(s,u,f);if(M.render(M._ts>0?(w-M._start)*M._ts:(M._dirty?M.totalDuration():M._tDur)+(w-M._start)*M._ts,u,f||kn&&K_(M)),v!==this._time||!this._ts&&!x){N=0,T&&(_+=this._zTime=w?-Ve:Ve);break}}M=T}}if(N&&!u&&(this.pause(),N.render(v>=h?0:-Ve)._zTime=v>=h?1:-1,this._ts))return this._start=D,ch(this),this.render(s,u,f);this._onUpdate&&!u&&Di(this,"onUpdate",!0),(_===p&&this._tTime>=this.totalDuration()||!_&&h)&&(D===this._start||Math.abs(O)!==Math.abs(this._ts))&&(this._lock||((s||!m)&&(_===p&&this._ts>0||!_&&this._ts<0)&&$r(this,1),!u&&!(s<0&&!h)&&(_||h||!p)&&(Di(this,_===p&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(_<p&&this.timeScale()>0)&&this._prom())))}return this},i.add=function(s,u){var f=this;if(lr(u)||(u=Yi(this,u,s)),!(s instanceof Ou)){if(Qn(s))return s.forEach(function(h){return f.add(h,u)}),this;if(On(s))return this.addLabel(s,u);if(fn(s))s=Sn.delayedCall(0,s);else return this}return this!==s?Ta(this,s,u):this},i.getChildren=function(s,u,f,h){s===void 0&&(s=!0),u===void 0&&(u=!0),f===void 0&&(f=!0),h===void 0&&(h=-Zi);for(var p=[],m=this._first;m;)m._start>=h&&(m instanceof Sn?u&&p.push(m):(f&&p.push(m),s&&p.push.apply(p,m.getChildren(!0,u,f)))),m=m._next;return p},i.getById=function(s){for(var u=this.getChildren(1,1,1),f=u.length;f--;)if(u[f].vars.id===s)return u[f]},i.remove=function(s){return On(s)?this.removeLabel(s):fn(s)?this.killTweensOf(s):(s.parent===this&&uh(this,s),s===this._recent&&(this._recent=this._last),Xs(this))},i.totalTime=function(s,u){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=sn(wi.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),l.prototype.totalTime.call(this,s,u),this._forcing=0,this):this._tTime},i.addLabel=function(s,u){return this.labels[s]=Yi(this,u),this},i.removeLabel=function(s){return delete this.labels[s],this},i.addPause=function(s,u,f){var h=Sn.delayedCall(0,u||Uu,f);return h.data="isPause",this._hasPause=1,Ta(this,h,Yi(this,s))},i.removePause=function(s){var u=this._first;for(s=Yi(this,s);u;)u._start===s&&u.data==="isPause"&&$r(u),u=u._next},i.killTweensOf=function(s,u,f){for(var h=this.getTweensOf(s,f),p=h.length;p--;)qr!==h[p]&&h[p].kill(s,u);return this},i.getTweensOf=function(s,u){for(var f=[],h=Ki(s),p=this._first,m=lr(u),_;p;)p instanceof Sn?R3(p._targets,h)&&(m?(!qr||p._initted&&p._ts)&&p.globalTime(0)<=u&&p.globalTime(p.totalDuration())>u:!u||p.isActive())&&f.push(p):(_=p.getTweensOf(h,u)).length&&f.push.apply(f,_),p=p._next;return f},i.tweenTo=function(s,u){u=u||{};var f=this,h=Yi(f,s),p=u,m=p.startAt,_=p.onStart,g=p.onStartParams,v=p.immediateRender,M,T=Sn.to(f,zi({ease:u.ease||"none",lazy:!1,immediateRender:!1,time:h,overwrite:"auto",duration:u.duration||Math.abs((h-(m&&"time"in m?m.time:f._time))/f.timeScale())||Ve,onStart:function(){if(f.pause(),!M){var S=u.duration||Math.abs((h-(m&&"time"in m?m.time:f._time))/f.timeScale());T._dur!==S&&pl(T,S,0,1).render(T._time,!0,!0),M=1}_&&_.apply(T,g||[])}},u));return v?T.render(0):T},i.tweenFromTo=function(s,u,f){return this.tweenTo(u,zi({startAt:{time:Yi(this,s)}},f))},i.recent=function(){return this._recent},i.nextLabel=function(s){return s===void 0&&(s=this._time),MS(this,Yi(this,s))},i.previousLabel=function(s){return s===void 0&&(s=this._time),MS(this,Yi(this,s),1)},i.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+Ve)},i.shiftChildren=function(s,u,f){f===void 0&&(f=0);var h=this._first,p=this.labels,m;for(s=sn(s);h;)h._start>=f&&(h._start+=s,h._end+=s),h=h._next;if(u)for(m in p)p[m]>=f&&(p[m]+=s);return Xs(this)},i.invalidate=function(s){var u=this._first;for(this._lock=0;u;)u.invalidate(s),u=u._next;return l.prototype.invalidate.call(this,s)},i.clear=function(s){s===void 0&&(s=!0);for(var u=this._first,f;u;)f=u._next,this.remove(u),u=f;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),Xs(this)},i.totalDuration=function(s){var u=0,f=this,h=f._last,p=Zi,m,_,g;if(arguments.length)return f.timeScale((f._repeat<0?f.duration():f.totalDuration())/(f.reversed()?-s:s));if(f._dirty){for(g=f.parent;h;)m=h._prev,h._dirty&&h.totalDuration(),_=h._start,_>p&&f._sort&&h._ts&&!f._lock?(f._lock=1,Ta(f,h,_-h._delay,1)._lock=0):p=_,_<0&&h._ts&&(u-=_,(!g&&!f._dp||g&&g.smoothChildTiming)&&(f._start+=sn(_/f._ts),f._time-=_,f._tTime-=_),f.shiftChildren(-_,!1,-1/0),p=0),h._end>u&&h._ts&&(u=h._end),h=m;pl(f,f===on&&f._time>u?f._time:u,1,1),f._dirty=0}return f._tDur},t.updateRoot=function(s){if(on._ts&&(w1(on,th(s,on)),R1=wi.frame),wi.frame>=vS){vS+=Li.autoSleep||120;var u=on._first;if((!u||!u._ts)&&Li.autoSleep&&wi._listeners.length<2){for(;u&&!u._ts;)u=u._next;u||wi.sleep()}}},t})(Ou);zi(ci.prototype,{_lock:0,_hasPause:0,_forcing:0});var Q3=function(t,i,a,s,u,f,h){var p=new pi(this._pt,t,i,0,1,tM,null,u),m=0,_=0,g,v,M,T,E,S,x,N;for(p.b=a,p.e=s,a+="",s+="",(x=~s.indexOf("random("))&&(s=Nu(s)),f&&(N=[a,s],f(N,t,i),a=N[0],s=N[1]),v=a.match(ym)||[];g=ym.exec(s);)T=g[0],E=s.substring(m,g.index),M?M=(M+1)%5:E.substr(-5)==="rgba("&&(M=1),T!==v[_++]&&(S=parseFloat(v[_-1])||0,p._pt={_next:p._pt,p:E||_===1?E:",",s:S,c:T.charAt(1)==="="?al(S,T)-S:parseFloat(T)-S,m:M&&M<4?Math.round:0},m=ym.lastIndex);return p.c=m<s.length?s.substring(m,s.length):"",p.fp=h,(E1.test(s)||x)&&(p.e=0),this._pt=p,p},Q_=function(t,i,a,s,u,f,h,p,m,_){fn(s)&&(s=s(u||0,t,f));var g=t[i],v=a!=="get"?a:fn(g)?m?t[i.indexOf("set")||!fn(t["get"+i.substr(3)])?i:"get"+i.substr(3)](m):t[i]():g,M=fn(g)?m?nD:J1:$_,T;if(On(s)&&(~s.indexOf("random(")&&(s=Nu(s)),s.charAt(1)==="="&&(T=al(v,s)+(Kn(v)||0),(T||T===0)&&(s=T))),!_||v!==s||b_)return!isNaN(v*s)&&s!==""?(T=new pi(this._pt,t,i,+v||0,s-(v||0),typeof g=="boolean"?aD:$1,0,M),m&&(T.fp=m),h&&T.modifier(h,this,t),this._pt=T):(!g&&!(i in t)&&Y_(i,s),Q3.call(this,t,i,v,s,M,p||Li.stringFilter,m))},J3=function(t,i,a,s,u){if(fn(t)&&(t=Eu(t,u,i,a,s)),!Ca(t)||t.style&&t.nodeType||Qn(t)||S1(t))return On(t)?Eu(t,u,i,a,s):t;var f={},h;for(h in t)f[h]=Eu(t[h],u,i,a,s);return f},K1=function(t,i,a,s,u,f){var h,p,m,_;if(Ci[t]&&(h=new Ci[t]).init(u,h.rawVars?i[t]:J3(i[t],s,u,f,a),a,s,f)!==!1&&(a._pt=p=new pi(a._pt,u,t,0,1,h.render,h,0,h.priority),a!==el))for(m=a._ptLookup[a._targets.indexOf(u)],_=h._props.length;_--;)m[h._props[_]]=p;return h},qr,b_,J_=function l(t,i,a){var s=t.vars,u=s.ease,f=s.startAt,h=s.immediateRender,p=s.lazy,m=s.onUpdate,_=s.runBackwards,g=s.yoyoEase,v=s.keyframes,M=s.autoRevert,T=t._dur,E=t._startAt,S=t._targets,x=t.parent,N=x&&x.data==="nested"?x.vars.targets:S,O=t._overwrite==="auto"&&!V_,D=t.timeline,P=s.easeReverse||g,B,L,I,R,w,G,at,$,ft,ut,X,Q,Y;if(D&&(!v||!u)&&(u="none"),t._ease=qs(u,wu.ease),t._rEase=P&&(qs(P)||t._ease),t._from=!D&&!!s.runBackwards,t._from&&(t.ratio=1),!D||v&&!s.stagger){if($=S[0]?ks(S[0]).harness:0,Q=$&&s[$.prop],B=$f(s,W_),E&&(E._zTime<0&&E.progress(1),i<0&&_&&h&&!M?E.render(-1,!0):E.revert(_&&T?qf:b3),E._lazy=0),f){if($r(t._startAt=Sn.set(S,zi({data:"isStart",overwrite:!1,parent:x,immediateRender:!0,lazy:!E&&hi(p),startAt:null,delay:0,onUpdate:m&&function(){return Di(t,"onUpdate")},stagger:0},f))),t._startAt._dp=0,t._startAt._sat=t,i<0&&(kn||!h&&!M)&&t._startAt.revert(qf),h&&T&&i<=0&&a<=0){i&&(t._zTime=i);return}}else if(_&&T&&!E){if(i&&(h=!1),I=zi({overwrite:!1,data:"isFromStart",lazy:h&&!E&&hi(p),immediateRender:h,stagger:0,parent:x},B),Q&&(I[$.prop]=Q),$r(t._startAt=Sn.set(S,I)),t._startAt._dp=0,t._startAt._sat=t,i<0&&(kn?t._startAt.revert(qf):t._startAt.render(-1,!0)),t._zTime=i,!h)l(t._startAt,Ve,Ve);else if(!i)return}for(t._pt=t._ptCache=0,p=T&&hi(p)||p&&!T,L=0;L<S.length;L++){if(w=S[L],at=w._gsap||Z_(S)[L]._gsap,t._ptLookup[L]=ut={},y_[at.id]&&Kr.length&&Jf(),X=N===S?L:N.indexOf(w),$&&(ft=new $).init(w,Q||B,t,X,N)!==!1&&(t._pt=R=new pi(t._pt,w,ft.name,0,1,ft.render,ft,0,ft.priority),ft._props.forEach(function(mt){ut[mt]=R}),ft.priority&&(G=1)),!$||Q)for(I in B)Ci[I]&&(ft=K1(I,B,t,X,w,N))?ft.priority&&(G=1):ut[I]=R=Q_.call(t,w,I,"get",B[I],X,N,0,s.stringFilter);t._op&&t._op[L]&&t.kill(w,t._op[L]),O&&t._pt&&(qr=t,on.killTweensOf(w,ut,t.globalTime(i)),Y=!t.parent,qr=0),t._pt&&p&&(y_[at.id]=1)}G&&eM(t),t._onInit&&t._onInit(t)}t._onUpdate=m,t._initted=(!t._op||t._pt)&&!Y,v&&i<=0&&D.render(Zi,!0,!0)},$3=function(t,i,a,s,u,f,h,p){var m=(t._pt&&t._ptCache||(t._ptCache={}))[i],_,g,v,M;if(!m)for(m=t._ptCache[i]=[],v=t._ptLookup,M=t._targets.length;M--;){if(_=v[M][i],_&&_.d&&_.d._pt)for(_=_.d._pt;_&&_.p!==i&&_.fp!==i;)_=_._next;if(!_)return b_=1,t.vars[i]="+=0",J_(t,h),b_=0,p?Du(i+" not eligible for reset. Try splitting into individual properties"):1;m.push(_)}for(M=m.length;M--;)g=m[M],_=g._pt||g,_.s=(s||s===0)&&!u?s:_.s+(s||0)+f*_.c,_.c=a-_.s,g.e&&(g.e=dn(a)+Kn(g.e)),g.b&&(g.b=_.s+Kn(g.b))},tD=function(t,i){var a=t[0]?ks(t[0]).harness:0,s=a&&a.aliases,u,f,h,p;if(!s)return i;u=hl({},i);for(f in s)if(f in u)for(p=s[f].split(","),h=p.length;h--;)u[p[h]]=u[f];return u},eD=function(t,i,a,s){var u=i.ease||s||"power1.inOut",f,h;if(Qn(i))h=a[t]||(a[t]=[]),i.forEach(function(p,m){return h.push({t:m/(i.length-1)*100,v:p,e:u})});else for(f in i)h=a[f]||(a[f]=[]),f==="ease"||h.push({t:parseFloat(t),v:i[f],e:u})},Eu=function(t,i,a,s,u){return fn(t)?t.call(i,a,s,u):On(t)&&~t.indexOf("random(")?Nu(t):t},nh=j_+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Q1={};di(nh+",id,stagger,delay,duration,paused,scrollTrigger",function(l){return Q1[l]=1});nh=nh.split(",");var Sn=(function(l){x1(t,l);function t(a,s,u,f){var h;typeof s=="number"&&(u.duration=s,s=u,u=null),h=l.call(this,f?s:Su(s))||this;var p=h.vars,m=p.duration,_=p.delay,g=p.immediateRender,v=p.stagger,M=p.overwrite,T=p.keyframes,E=p.defaults,S=p.scrollTrigger,x=s.parent||on,N=(Qn(a)||S1(a)?lr(a[0]):"length"in s)?[a]:Ki(a),O,D,P,B,L,I,R,w;if(h._targets=N.length?Z_(N):Du("GSAP target "+a+" not found. https://gsap.com",!Li.nullTargetWarn)||[],h._ptLookup=[],h._overwrite=M,T||v||If(m)||If(_)){s=h.vars;var G=s.easeReverse||s.yoyoEase;if(O=h.timeline=new ci({data:"nested",defaults:E||{},targets:x&&x.data==="nested"?x.vars.targets:N}),O.kill(),O.parent=O._dp=$a(h),O._start=0,v||If(m)||If(_)){if(B=N.length,R=v&&B1(v),Ca(v))for(L in v)~nh.indexOf(L)&&(w||(w={}),w[L]=v[L]);for(D=0;D<B;D++)P=$f(s,Q1),P.stagger=0,G&&(P.easeReverse=G),w&&hl(P,w),I=N[D],P.duration=+Eu(m,$a(h),D,I,N),P.delay=(+Eu(_,$a(h),D,I,N)||0)-h._delay,!v&&B===1&&P.delay&&(h._delay=_=P.delay,h._start+=_,P.delay=0),O.to(I,P,R?R(D,I,N):0),O._ease=Re.none;O.duration()?m=_=0:h.timeline=0}else if(T){Su(zi(O.vars.defaults,{ease:"none"})),O._ease=qs(T.ease||s.ease||"none");var at=0,$,ft,ut;if(Qn(T))T.forEach(function(X){return O.to(N,X,">")}),O.duration();else{P={};for(L in T)L==="ease"||L==="easeEach"||eD(L,T[L],P,T.easeEach);for(L in P)for($=P[L].sort(function(X,Q){return X.t-Q.t}),at=0,D=0;D<$.length;D++)ft=$[D],ut={ease:ft.e,duration:(ft.t-(D?$[D-1].t:0))/100*m},ut[L]=ft.v,O.to(N,ut,at),at+=ut.duration;O.duration()<m&&O.to({},{duration:m-O.duration()})}}m||h.duration(m=O.duration())}else h.timeline=0;return M===!0&&!V_&&(qr=$a(h),on.killTweensOf(N),qr=0),Ta(x,$a(h),u),s.reversed&&h.reverse(),s.paused&&h.paused(!0),(g||!m&&!T&&h._start===sn(x._time)&&hi(g)&&U3($a(h))&&x.data!=="nested")&&(h._tTime=-Ve,h.render(Math.max(0,-_)||0)),S&&O1($a(h),S),h}var i=t.prototype;return i.render=function(s,u,f){var h=this._time,p=this._tDur,m=this._dur,_=s<0,g=s>p-Ve&&!_?p:s<Ve?0:s,v,M,T,E,S,x,N,O;if(!m)L3(this,s,u,f);else if(g!==this._tTime||!s||f||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==_||this._lazy){if(v=g,O=this.timeline,this._repeat){if(E=m+this._rDelay,this._repeat<-1&&_)return this.totalTime(E*100+s,u,f);if(v=sn(g%E),g===p?(T=this._repeat,v=m):(S=sn(g/E),T=~~S,T&&T===S?(v=m,T--):v>m&&(v=m)),x=this._yoyo&&T&1,x&&(v=m-v),S=dl(this._tTime,E),v===h&&!f&&this._initted&&T===S)return this._tTime=g,this;T!==S&&this.vars.repeatRefresh&&!x&&!this._lock&&v!==E&&this._initted&&(this._lock=f=1,this.render(sn(E*T),!0).invalidate()._lock=0)}if(!this._initted){if(z1(this,_?s:v,f,u,g))return this._tTime=0,this;if(h!==this._time&&!(f&&this.vars.repeatRefresh&&T!==S))return this;if(m!==this._dur)return this.render(s,u,f)}if(this._rEase){var D=v<h;if(D!==this._inv){var P=D?h:m-h;this._inv=D,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=h,this._invRecip=P?(D?-1:1)/P:0,this._invScale=D?-this.ratio:1-this.ratio,this._invEase=D?this._rEase:this._ease}this.ratio=N=this._invRatio+this._invScale*this._invEase((v-this._invTime)*this._invRecip)}else this.ratio=N=this._ease(v/m);if(this._from&&(this.ratio=N=1-N),this._tTime=g,this._time=v,!this._act&&this._ts&&(this._act=1,this._lazy=0),!h&&g&&!u&&!S&&(Di(this,"onStart"),this._tTime!==g))return this;for(M=this._pt;M;)M.r(N,M.d),M=M._next;O&&O.render(s<0?s:O._dur*O._ease(v/this._dur),u,f)||this._startAt&&(this._zTime=s),this._onUpdate&&!u&&(_&&S_(this,s,u,f),Di(this,"onUpdate")),this._repeat&&T!==S&&this.vars.onRepeat&&!u&&this.parent&&Di(this,"onRepeat"),(g===this._tDur||!g)&&this._tTime===g&&(_&&!this._onUpdate&&S_(this,s,!0,!0),(s||!m)&&(g===this._tDur&&this._ts>0||!g&&this._ts<0)&&$r(this,1),!u&&!(_&&!h)&&(g||h||x)&&(Di(this,g===p?"onComplete":"onReverseComplete",!0),this._prom&&!(g<p&&this.timeScale()>0)&&this._prom()))}return this},i.targets=function(){return this._targets},i.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),l.prototype.invalidate.call(this,s)},i.resetTo=function(s,u,f,h,p){Lu||wi.wake(),this._ts||this.play();var m=Math.min(this._dur,(this._dp._time-this._start)*this._ts),_;return this._initted||J_(this,m),_=this._ease(m/this._dur),$3(this,s,u,f,h,_,m,p)?this.resetTo(s,u,f,h,1):(fh(this,0),this.parent||N1(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},i.kill=function(s,u){if(u===void 0&&(u="all"),!s&&(!u||u==="all"))return this._lazy=this._pt=0,this.parent?xu(this):this.scrollTrigger&&this.scrollTrigger.kill(!!kn),this;if(this.timeline){var f=this.timeline.totalDuration();return this.timeline.killTweensOf(s,u,qr&&qr.vars.overwrite!==!0)._first||xu(this),this.parent&&f!==this.timeline.totalDuration()&&pl(this,this._dur*this.timeline._tDur/f,0,1),this}var h=this._targets,p=s?Ki(s):h,m=this._ptLookup,_=this._pt,g,v,M,T,E,S,x;if((!u||u==="all")&&w3(h,p))return u==="all"&&(this._pt=0),xu(this);for(g=this._op=this._op||[],u!=="all"&&(On(u)&&(E={},di(u,function(N){return E[N]=1}),u=E),u=tD(h,u)),x=h.length;x--;)if(~p.indexOf(h[x])){v=m[x],u==="all"?(g[x]=u,T=v,M={}):(M=g[x]=g[x]||{},T=u);for(E in T)S=v&&v[E],S&&((!("kill"in S.d)||S.d.kill(E)===!0)&&uh(this,S,"_pt"),delete v[E]),M!=="all"&&(M[E]=1)}return this._initted&&!this._pt&&_&&xu(this),this},t.to=function(s,u){return new t(s,u,arguments[2])},t.from=function(s,u){return Mu(1,arguments)},t.delayedCall=function(s,u,f,h){return new t(u,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:u,onReverseComplete:u,onCompleteParams:f,onReverseCompleteParams:f,callbackScope:h})},t.fromTo=function(s,u,f){return Mu(2,arguments)},t.set=function(s,u){return u.duration=0,u.repeatDelay||(u.repeat=0),new t(s,u)},t.killTweensOf=function(s,u,f){return on.killTweensOf(s,u,f)},t})(Ou);zi(Sn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});di("staggerTo,staggerFrom,staggerFromTo",function(l){Sn[l]=function(){var t=new ci,i=M_.call(arguments,0);return i.splice(l==="staggerFromTo"?5:4,0,0),t[l].apply(t,i)}});var $_=function(t,i,a){return t[i]=a},J1=function(t,i,a){return t[i](a)},nD=function(t,i,a,s){return t[i](s.fp,a)},iD=function(t,i,a){return t.setAttribute(i,a)},tg=function(t,i){return fn(t[i])?J1:k_(t[i])&&t.setAttribute?iD:$_},$1=function(t,i){return i.set(i.t,i.p,Math.round((i.s+i.c*t)*1e6)/1e6,i)},aD=function(t,i){return i.set(i.t,i.p,!!(i.s+i.c*t),i)},tM=function(t,i){var a=i._pt,s="";if(!t&&i.b)s=i.b;else if(t===1&&i.e)s=i.e;else{for(;a;)s=a.p+(a.m?a.m(a.s+a.c*t):Math.round((a.s+a.c*t)*1e4)/1e4)+s,a=a._next;s+=i.c}i.set(i.t,i.p,s,i)},eg=function(t,i){for(var a=i._pt;a;)a.r(t,a.d),a=a._next},rD=function(t,i,a,s){for(var u=this._pt,f;u;)f=u._next,u.p===s&&u.modifier(t,i,a),u=f},sD=function(t){for(var i=this._pt,a,s;i;)s=i._next,i.p===t&&!i.op||i.op===t?uh(this,i,"_pt"):i.dep||(a=1),i=s;return!a},oD=function(t,i,a,s){s.mSet(t,i,s.m.call(s.tween,a,s.mt),s)},eM=function(t){for(var i=t._pt,a,s,u,f;i;){for(a=i._next,s=u;s&&s.pr>i.pr;)s=s._next;(i._prev=s?s._prev:f)?i._prev._next=i:u=i,(i._next=s)?s._prev=i:f=i,i=a}t._pt=u},pi=(function(){function l(i,a,s,u,f,h,p,m,_){this.t=a,this.s=u,this.c=f,this.p=s,this.r=h||$1,this.d=p||this,this.set=m||$_,this.pr=_||0,this._next=i,i&&(i._prev=this)}var t=l.prototype;return t.modifier=function(a,s,u){this.mSet=this.mSet||this.set,this.set=oD,this.m=a,this.mt=u,this.tween=s},l})();di(j_+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(l){return W_[l]=1});Oi.TweenMax=Oi.TweenLite=Sn;Oi.TimelineLite=Oi.TimelineMax=ci;on=new ci({sortChildren:!1,defaults:wu,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Li.stringFilter=W1;var Ys=[],Wf={},lD=[],TS=0,uD=0,bm=function(t){return(Wf[t]||lD).map(function(i){return i()})},zu=function(){var t=Date.now(),i=[];t-TS>2&&(bm("matchMediaInit"),Ys.forEach(function(a){var s=a.queries,u=a.conditions,f,h,p,m;for(h in s)f=Ma.matchMedia(s[h]).matches,f&&(p=1),f!==u[h]&&(u[h]=f,m=1);m&&(a.revert(),p&&i.push(a))}),bm("matchMediaRevert"),i.forEach(function(a){return a.onMatch(a,function(s){return a.add(null,s)})}),TS=t,bm("matchMedia"))},nM=(function(){function l(i,a){this.selector=a&&E_(a),this.data=[],this._r=[],this.isReverted=!1,this.id=uD++,i&&this.add(i)}var t=l.prototype;return t.add=function(a,s,u){fn(a)&&(u=s,s=a,a=fn);var f=this,h=function(){var m=an,_=f.selector,g;return m&&m!==f&&m.data.push(f),u&&(f.selector=E_(u)),an=f,g=s.apply(f,arguments),fn(g)&&f._r.push(g),an=m,f.selector=_,f.isReverted=!1,g};return f.last=h,a===fn?h(f,function(p){return f.add(null,p)}):a?f[a]=h:h},t.ignore=function(a){var s=an;an=null,a(this),an=s},t.getTweens=function(){var a=[];return this.data.forEach(function(s){return s instanceof l?a.push.apply(a,s.getTweens()):s instanceof Sn&&!(s.parent&&s.parent.data==="nested")&&a.push(s)}),a},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(a,s){var u=this;if(a?(function(){for(var h=u.getTweens(),p=u.data.length,m;p--;)m=u.data[p],m.data==="isFlip"&&(m.revert(),m.getChildren(!0,!0,!1).forEach(function(_){return h.splice(h.indexOf(_),1)}));for(h.map(function(_){return{g:_._dur||_._delay||_._sat&&!_._sat.vars.immediateRender?_.globalTime(0):-1/0,t:_}}).sort(function(_,g){return g.g-_.g||-1/0}).forEach(function(_){return _.t.revert(a)}),p=u.data.length;p--;)m=u.data[p],m instanceof ci?m.data!=="nested"&&(m.scrollTrigger&&m.scrollTrigger.revert(),m.kill()):!(m instanceof Sn)&&m.revert&&m.revert(a);u._r.forEach(function(_){return _(a,u)}),u.isReverted=!0})():this.data.forEach(function(h){return h.kill&&h.kill()}),this.clear(),s){for(var f=Ys.length;f--;)Ys[f].id===this.id&&Ys.splice(f,1);this._mqs&&this._mqs.forEach(function(h){return h.removeListener?h.removeListener(zu):h.removeEventListener("change",zu)}),this._mqs=null}},t.revert=function(a){this.kill(a||{})},l})(),cD=(function(){function l(i){this.contexts=[],this.scope=i,an&&an.data.push(this)}var t=l.prototype;return t.add=function(a,s,u){Ca(a)||(a={matches:a});var f=new nM(0,u||this.scope),h=f.conditions={},p,m,_;an&&!f.selector&&(f.selector=an.selector),this.contexts.push(f),s=f.add("onMatch",s),f.queries=a;for(m in a)m==="all"?_=1:(p=Ma.matchMedia(a[m]),p&&(Ys.indexOf(f)<0&&Ys.push(f),(h[m]=p.matches)&&(_=1),p.addListener?p.addListener(zu):p.addEventListener("change",zu),(f._mqs||(f._mqs=[])).push(p)));return _&&s(f,function(g){return f.add(null,g)}),this},t.revert=function(a){this.kill(a||{})},t.kill=function(a){this.contexts.forEach(function(s){return s.kill(a,!0)})},l})(),ih={registerPlugin:function(){for(var t=arguments.length,i=new Array(t),a=0;a<t;a++)i[a]=arguments[a];i.forEach(function(s){return X1(s)})},timeline:function(t){return new ci(t)},getTweensOf:function(t,i){return on.getTweensOf(t,i)},getProperty:function(t,i,a,s){On(t)&&(t=Ki(t)[0]);var u=ks(t||{}).get,f=a?U1:D1;return a==="native"&&(a=""),t&&(i?f((Ci[i]&&Ci[i].get||u)(t,i,a,s)):function(h,p,m){return f((Ci[h]&&Ci[h].get||u)(t,h,p,m))})},quickSetter:function(t,i,a){if(t=Ki(t),t.length>1){var s=t.map(function(_){return _i.quickSetter(_,i,a)}),u=s.length;return function(_){for(var g=u;g--;)s[g](_)}}t=t[0]||{};var f=Ci[i],h=ks(t),p=h.harness&&(h.harness.aliases||{})[i]||i,m=f?function(_){var g=new f;el._pt=0,g.init(t,a?_+a:_,el,0,[t]),g.render(1,g),el._pt&&eg(1,el)}:h.set(t,p);return f?m:function(_){return m(t,p,a?_+a:_,h,1)}},quickTo:function(t,i,a){var s,u=_i.to(t,zi((s={},s[i]="+=0.1",s.paused=!0,s.stagger=0,s),a||{})),f=function(p,m,_){return u.resetTo(i,p,m,_)};return f.tween=u,f},isTweening:function(t){return on.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=qs(t.ease,wu.ease)),xS(wu,t||{})},config:function(t){return xS(Li,t||{})},registerEffect:function(t){var i=t.name,a=t.effect,s=t.plugins,u=t.defaults,f=t.extendTimeline;(s||"").split(",").forEach(function(h){return h&&!Ci[h]&&!Oi[h]&&Du(i+" effect requires "+h+" plugin.")}),Sm[i]=function(h,p,m){return a(Ki(h),zi(p||{},u),m)},f&&(ci.prototype[i]=function(h,p,m){return this.add(Sm[i](h,Ca(p)?p:(m=p)&&{},this),m)})},registerEase:function(t,i){Re[t]=qs(i)},parseEase:function(t,i){return arguments.length?qs(t,i):Re},getById:function(t){return on.getById(t)},exportRoot:function(t,i){t===void 0&&(t={});var a=new ci(t),s,u;for(a.smoothChildTiming=hi(t.smoothChildTiming),on.remove(a),a._dp=0,a._time=a._tTime=on._time,s=on._first;s;)u=s._next,(i||!(!s._dur&&s instanceof Sn&&s.vars.onComplete===s._targets[0]))&&Ta(a,s,s._start-s._delay),s=u;return Ta(on,a,0),a},context:function(t,i){return t?new nM(t,i):an},matchMedia:function(t){return new cD(t)},matchMediaRefresh:function(){return Ys.forEach(function(t){var i=t.conditions,a,s;for(s in i)i[s]&&(i[s]=!1,a=1);a&&t.revert()})||zu()},addEventListener:function(t,i){var a=Wf[t]||(Wf[t]=[]);~a.indexOf(i)||a.push(i)},removeEventListener:function(t,i){var a=Wf[t],s=a&&a.indexOf(i);s>=0&&a.splice(s,1)},utils:{wrap:G3,wrapYoyo:V3,distribute:B1,random:H1,snap:F1,normalize:H3,getUnit:Kn,clamp:P3,splitColor:q1,toArray:Ki,selector:E_,mapRange:V1,pipe:B3,unitize:F3,interpolate:k3,shuffle:I1},install:b1,effects:Sm,ticker:wi,updateRoot:ci.updateRoot,plugins:Ci,globalTimeline:on,core:{PropTween:pi,globals:A1,Tween:Sn,Timeline:ci,Animation:Ou,getCache:ks,_removeLinkedListItem:uh,reverting:function(){return kn},context:function(t){return t&&an&&(an.data.push(t),t._ctx=an),an},suppressOverwrites:function(t){return V_=t}}};di("to,from,fromTo,delayedCall,set,killTweensOf",function(l){return ih[l]=Sn[l]});wi.add(ci.updateRoot);el=ih.to({},{duration:0});var fD=function(t,i){for(var a=t._pt;a&&a.p!==i&&a.op!==i&&a.fp!==i;)a=a._next;return a},hD=function(t,i){var a=t._targets,s,u,f;for(s in i)for(u=a.length;u--;)f=t._ptLookup[u][s],f&&(f=f.d)&&(f._pt&&(f=fD(f,s)),f&&f.modifier&&f.modifier(i[s],t,a[u],s))},Am=function(t,i){return{name:t,headless:1,rawVars:1,init:function(s,u,f){f._onInit=function(h){var p,m;if(On(u)&&(p={},di(u,function(_){return p[_]=1}),u=p),i){p={};for(m in u)p[m]=i(u[m]);u=p}hD(h,u)}}}},_i=ih.registerPlugin({name:"attr",init:function(t,i,a,s,u){var f,h,p;this.tween=a;for(f in i)p=t.getAttribute(f)||"",h=this.add(t,"setAttribute",(p||0)+"",i[f],s,u,0,0,f),h.op=f,h.b=p,this._props.push(f)},render:function(t,i){for(var a=i._pt;a;)kn?a.set(a.t,a.p,a.b,a):a.r(t,a.d),a=a._next}},{name:"endArray",headless:1,init:function(t,i){for(var a=i.length;a--;)this.add(t,a,t[a]||0,i[a],0,0,0,0,0,1)}},Am("roundProps",T_),Am("modifiers"),Am("snap",F1))||ih;Sn.version=ci.version=_i.version="3.15.1";T1=1;X_()&&ml();Re.Power0;Re.Power1;Re.Power2;Re.Power3;Re.Power4;Re.Linear;Re.Quad;Re.Cubic;Re.Quart;Re.Quint;Re.Strong;Re.Elastic;Re.Back;Re.SteppedEase;Re.Bounce;Re.Sine;Re.Expo;Re.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var bS,Yr,rl,ng,Gs,AS,ig,dD=function(){return typeof window<"u"},ur={},Ps=180/Math.PI,sl=Math.PI/180,Jo=Math.atan2,RS=1e8,ag=/([A-Z])/g,pD=/(left|right|width|margin|padding|x)/i,mD=/[\s,\(]\S/,Aa={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},A_=function(t,i){return i.set(i.t,i.p,Math.round((i.s+i.c*t)*1e4)/1e4+i.u,i)},_D=function(t,i){return i.set(i.t,i.p,t===1?i.e:Math.round((i.s+i.c*t)*1e4)/1e4+i.u,i)},gD=function(t,i){return i.set(i.t,i.p,t?Math.round((i.s+i.c*t)*1e4)/1e4+i.u:i.b,i)},vD=function(t,i){return i.set(i.t,i.p,t===1?i.e:t?Math.round((i.s+i.c*t)*1e4)/1e4+i.u:i.b,i)},xD=function(t,i){var a=i.s+i.c*t;i.set(i.t,i.p,~~(a+(a<0?-.5:.5))+i.u,i)},iM=function(t,i){return i.set(i.t,i.p,t?i.e:i.b,i)},aM=function(t,i){return i.set(i.t,i.p,t!==1?i.b:i.e,i)},yD=function(t,i,a){return t.style[i]=a},SD=function(t,i,a){return t.style.setProperty(i,a)},MD=function(t,i,a){return t._gsap[i]=a},ED=function(t,i,a){return t._gsap.scaleX=t._gsap.scaleY=a},TD=function(t,i,a,s,u){var f=t._gsap;f.scaleX=f.scaleY=a,f.renderTransform(u,f)},bD=function(t,i,a,s,u){var f=t._gsap;f[i]=a,f.renderTransform(u,f)},ln="transform",mi=ln+"Origin",AD=function l(t,i){var a=this,s=this.target,u=s.style,f=s._gsap;if(t in ur&&u){if(this.tfm=this.tfm||{},t!=="transform")t=Aa[t]||t,~t.indexOf(",")?t.split(",").forEach(function(h){return a.tfm[h]=tr(s,h)}):this.tfm[t]=f.x?f[t]:tr(s,t),t===mi&&(this.tfm.zOrigin=f.zOrigin);else return Aa.transform.split(",").forEach(function(h){return l.call(a,h,i)});if(this.props.indexOf(ln)>=0)return;f.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(mi,i,"")),t=ln}(u||i)&&this.props.push(t,i,u[t])},rM=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},RD=function(){var t=this.props,i=this.target,a=i.style,s=i._gsap,u,f;for(u=0;u<t.length;u+=3)t[u+1]?t[u+1]===2?i[t[u]](t[u+2]):i[t[u]]=t[u+2]:t[u+2]?a[t[u]]=t[u+2]:a.removeProperty(t[u].substr(0,2)==="--"?t[u]:t[u].replace(ag,"-$1").toLowerCase());if(this.tfm){for(f in this.tfm)s[f]=this.tfm[f];s.svg&&(s.renderTransform(),i.setAttribute("data-svg-origin",this.svgo||"")),u=ig(),(!u||!u.isStart)&&!a[ln]&&(rM(a),s.zOrigin&&a[mi]&&(a[mi]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},sM=function(t,i){var a={target:t,props:[],revert:RD,save:AD};return t._gsap||_i.core.getCache(t),i&&t.style&&t.nodeType&&i.split(",").forEach(function(s){return a.save(s)}),a},oM,R_=function(t,i){var a=Yr.createElementNS?Yr.createElementNS((i||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Yr.createElement(t);return a&&a.style?a:Yr.createElement(t)},Ui=function l(t,i,a){var s=getComputedStyle(t);return s[i]||s.getPropertyValue(i.replace(ag,"-$1").toLowerCase())||s.getPropertyValue(i)||!a&&l(t,_l(i)||i,1)||""},CS="O,Moz,ms,Ms,Webkit".split(","),_l=function(t,i,a){var s=i||Gs,u=s.style,f=5;if(t in u&&!a)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);f--&&!(CS[f]+t in u););return f<0?null:(f===3?"ms":f>=0?CS[f]:"")+t},C_=function(){dD()&&window.document&&(bS=window,Yr=bS.document,rl=Yr.documentElement,Gs=R_("div")||{style:{}},R_("div"),ln=_l(ln),mi=ln+"Origin",Gs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",oM=!!_l("perspective"),ig=_i.core.reverting,ng=1)},wS=function(t){var i=t.ownerSVGElement,a=R_("svg",i&&i.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=t.cloneNode(!0),u;s.style.display="block",a.appendChild(s),rl.appendChild(a);try{u=s.getBBox()}catch{}return a.removeChild(s),rl.removeChild(a),u},DS=function(t,i){for(var a=i.length;a--;)if(t.hasAttribute(i[a]))return t.getAttribute(i[a])},lM=function(t){var i,a;try{i=t.getBBox()}catch{i=wS(t),a=1}return i&&(i.width||i.height)||a||(i=wS(t)),i&&!i.width&&!i.x&&!i.y?{x:+DS(t,["x","cx","x1"])||0,y:+DS(t,["y","cy","y1"])||0,width:0,height:0}:i},uM=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&lM(t))},ts=function(t,i){if(i){var a=t.style,s;i in ur&&i!==mi&&(i=ln),a.removeProperty?(s=i.substr(0,2),(s==="ms"||i.substr(0,6)==="webkit")&&(i="-"+i),a.removeProperty(s==="--"?i:i.replace(ag,"-$1").toLowerCase())):a.removeAttribute(i)}},Wr=function(t,i,a,s,u,f){var h=new pi(t._pt,i,a,0,1,f?aM:iM);return t._pt=h,h.b=s,h.e=u,t._props.push(a),h},US={deg:1,rad:1,turn:1},CD={grid:1,flex:1},es=function l(t,i,a,s){var u=parseFloat(a)||0,f=(a+"").trim().substr((u+"").length)||"px",h=Gs.style,p=pD.test(i),m=t.tagName.toLowerCase()==="svg",_=(m?"client":"offset")+(p?"Width":"Height"),g=100,v=s==="px",M=s==="%",T,E,S,x;if(s===f||!u||US[s]||US[f])return u;if(f!=="px"&&!v&&(u=l(t,i,a,"px")),x=t.getCTM&&uM(t),(M||f==="%")&&(ur[i]||~i.indexOf("adius")))return T=x?t.getBBox()[p?"width":"height"]:t[_],dn(M?u/T*g:u/100*T);if(h[p?"width":"height"]=g+(v?f:s),E=s!=="rem"&&~i.indexOf("adius")||s==="em"&&t.appendChild&&!m?t:t.parentNode,x&&(E=(t.ownerSVGElement||{}).parentNode),(!E||E===Yr||!E.appendChild)&&(E=Yr.body),S=E._gsap,S&&M&&S.width&&p&&S.time===wi.time&&!S.uncache)return dn(u/S.width*g);if(M&&(i==="height"||i==="width")){var N=t.style[i];t.style[i]=g+s,T=t[_],N?t.style[i]=N:ts(t,i)}else(M||f==="%")&&!CD[Ui(E,"display")]&&(h.position=Ui(t,"position")),E===t&&(h.position="static"),E.appendChild(Gs),T=Gs[_],E.removeChild(Gs),h.position="absolute";return p&&M&&(S=ks(E),S.time=wi.time,S.width=E[_]),dn(v?T*u/g:T&&u?g/T*u:0)},tr=function(t,i,a,s){var u;return ng||C_(),i in Aa&&i!=="transform"&&(i=Aa[i],~i.indexOf(",")&&(i=i.split(",")[0])),ur[i]&&i!=="transform"?(u=Iu(t,s),u=i!=="transformOrigin"?u[i]:u.svg?u.origin:rh(Ui(t,mi))+" "+u.zOrigin+"px"):(u=t.style[i],(!u||u==="auto"||s||~(u+"").indexOf("calc("))&&(u=ah[i]&&ah[i](t,i,a)||Ui(t,i)||C1(t,i)||(i==="opacity"?1:0))),a&&!~(u+"").trim().indexOf(" ")?es(t,i,u,a)+a:u},wD=function(t,i,a,s){if(!a||a==="none"){var u=_l(i,t,1),f=u&&Ui(t,u,1);f&&f!==a?(i=u,a=f):i==="borderColor"&&(a=Ui(t,"borderTopColor"))}var h=new pi(this._pt,t.style,i,0,1,tM),p=0,m=0,_,g,v,M,T,E,S,x,N,O,D,P;if(h.b=a,h.e=s,a+="",s+="",s.substring(0,6)==="var(--"&&(s=Ui(t,s.substring(4,s.indexOf(")")))),s==="auto"&&(E=t.style[i],t.style[i]=s,s=Ui(t,i)||s,E?t.style[i]=E:ts(t,i)),_=[a,s],W1(_),a=_[0],s=_[1],v=a.match(tl)||[],P=s.match(tl)||[],P.length){for(;g=tl.exec(s);)S=g[0],N=s.substring(p,g.index),T?T=(T+1)%5:(N.substr(-5)==="rgba("||N.substr(-5)==="hsla(")&&(T=1),S!==(E=v[m++]||"")&&(M=parseFloat(E)||0,D=E.substr((M+"").length),S.charAt(1)==="="&&(S=al(M,S)+D),x=parseFloat(S),O=S.substr((x+"").length),p=tl.lastIndex-O.length,O||(O=O||Li.units[i]||D,p===s.length&&(s+=O,h.e+=O)),D!==O&&(M=es(t,i,E,O)||0),h._pt={_next:h._pt,p:N||m===1?N:",",s:M,c:x-M,m:T&&T<4||i==="zIndex"?Math.round:0});h.c=p<s.length?s.substring(p,s.length):""}else h.r=i==="display"&&s==="none"?aM:iM;return E1.test(s)&&(h.e=0),this._pt=h,h},NS={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},DD=function(t){var i=t.split(" "),a=i[0],s=i[1]||"50%";return(a==="top"||a==="bottom"||s==="left"||s==="right")&&(t=a,a=s,s=t),i[0]=NS[a]||a,i[1]=NS[s]||s,i.join(" ")},UD=function(t,i){if(i.tween&&i.tween._time===i.tween._dur){var a=i.t,s=a.style,u=i.u,f=a._gsap,h,p,m;if(u==="all"||u===!0)s.cssText="",p=1;else for(u=u.split(","),m=u.length;--m>-1;)h=u[m],ur[h]&&(p=1,h=h==="transformOrigin"?mi:ln),ts(a,h);p&&(ts(a,ln),f&&(f.svg&&a.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",Iu(a,1),f.uncache=1,rM(s)))}},ah={clearProps:function(t,i,a,s,u){if(u.data!=="isFromStart"){var f=t._pt=new pi(t._pt,i,a,0,0,UD);return f.u=s,f.pr=-10,f.tween=u,t._props.push(a),1}}},Pu=[1,0,0,1,0,0],cM={},fM=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},LS=function(t){var i=Ui(t,ln);return fM(i)?Pu:i.substr(7).match(M1).map(dn)},rg=function(t,i){var a=t._gsap||ks(t),s=t.style,u=LS(t),f,h,p,m;return a.svg&&t.getAttribute("transform")?(p=t.transform.baseVal.consolidate().matrix,u=[p.a,p.b,p.c,p.d,p.e,p.f],u.join(",")==="1,0,0,1,0,0"?Pu:u):(u===Pu&&!t.offsetParent&&t!==rl&&!a.svg&&(p=s.display,s.display="block",f=t.parentNode,(!f||!t.offsetParent&&!t.getBoundingClientRect().width)&&(m=1,h=t.nextElementSibling,rl.appendChild(t)),u=LS(t),p?s.display=p:ts(t,"display"),m&&(h?f.insertBefore(t,h):f?f.appendChild(t):rl.removeChild(t))),i&&u.length>6?[u[0],u[1],u[4],u[5],u[12],u[13]]:u)},w_=function(t,i,a,s,u,f){var h=t._gsap,p=u||rg(t,!0),m=h.xOrigin||0,_=h.yOrigin||0,g=h.xOffset||0,v=h.yOffset||0,M=p[0],T=p[1],E=p[2],S=p[3],x=p[4],N=p[5],O=i.split(" "),D=parseFloat(O[0])||0,P=parseFloat(O[1])||0,B,L,I,R;a?p!==Pu&&(L=M*S-T*E)&&(I=D*(S/L)+P*(-E/L)+(E*N-S*x)/L,R=D*(-T/L)+P*(M/L)-(M*N-T*x)/L,D=I,P=R):(B=lM(t),D=B.x+(~O[0].indexOf("%")?D/100*B.width:D),P=B.y+(~(O[1]||O[0]).indexOf("%")?P/100*B.height:P)),s||s!==!1&&h.smooth?(x=D-m,N=P-_,h.xOffset=g+(x*M+N*E)-x,h.yOffset=v+(x*T+N*S)-N):h.xOffset=h.yOffset=0,h.xOrigin=D,h.yOrigin=P,h.smooth=!!s,h.origin=i,h.originIsAbsolute=!!a,t.style[mi]="0px 0px",f&&(Wr(f,h,"xOrigin",m,D),Wr(f,h,"yOrigin",_,P),Wr(f,h,"xOffset",g,h.xOffset),Wr(f,h,"yOffset",v,h.yOffset)),t.setAttribute("data-svg-origin",D+" "+P)},Iu=function(t,i){var a=t._gsap||new Z1(t);if("x"in a&&!i&&!a.uncache)return a;var s=t.style,u=a.scaleX<0,f="px",h="deg",p=getComputedStyle(t),m=Ui(t,mi)||"0",_,g,v,M,T,E,S,x,N,O,D,P,B,L,I,R,w,G,at,$,ft,ut,X,Q,Y,mt,St,It,Yt,he,b,H;return _=g=v=E=S=x=N=O=D=0,M=T=1,a.svg=!!(t.getCTM&&uM(t)),p.translate&&((p.translate!=="none"||p.scale!=="none"||p.rotate!=="none")&&(s[ln]=(p.translate!=="none"?"translate3d("+(p.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(p.rotate!=="none"?"rotate("+p.rotate+") ":"")+(p.scale!=="none"?"scale("+p.scale.split(" ").join(",")+") ":"")+(p[ln]!=="none"?p[ln]:"")),s.scale=s.rotate=s.translate="none"),L=rg(t,a.svg),a.svg&&(a.uncache?(Y=t.getBBox(),m=a.xOrigin-Y.x+"px "+(a.yOrigin-Y.y)+"px",Q=""):Q=!i&&t.getAttribute("data-svg-origin"),w_(t,Q||m,!!Q||a.originIsAbsolute,a.smooth!==!1,L)),P=a.xOrigin||0,B=a.yOrigin||0,L!==Pu&&(G=L[0],at=L[1],$=L[2],ft=L[3],_=ut=L[4],g=X=L[5],L.length===6?(M=Math.sqrt(G*G+at*at),T=Math.sqrt(ft*ft+$*$),E=G||at?Jo(at,G)*Ps:0,N=$||ft?Jo($,ft)*Ps+E:0,N&&(T*=Math.abs(Math.cos(N*sl))),a.svg&&(_-=P-(P*G+B*$),g-=B-(P*at+B*ft))):(H=L[6],he=L[7],St=L[8],It=L[9],Yt=L[10],b=L[11],_=L[12],g=L[13],v=L[14],I=Jo(H,Yt),S=I*Ps,I&&(R=Math.cos(-I),w=Math.sin(-I),Q=ut*R+St*w,Y=X*R+It*w,mt=H*R+Yt*w,St=ut*-w+St*R,It=X*-w+It*R,Yt=H*-w+Yt*R,b=he*-w+b*R,ut=Q,X=Y,H=mt),I=Jo(-$,Yt),x=I*Ps,I&&(R=Math.cos(-I),w=Math.sin(-I),Q=G*R-St*w,Y=at*R-It*w,mt=$*R-Yt*w,b=ft*w+b*R,G=Q,at=Y,$=mt),I=Jo(at,G),E=I*Ps,I&&(R=Math.cos(I),w=Math.sin(I),Q=G*R+at*w,Y=ut*R+X*w,at=at*R-G*w,X=X*R-ut*w,G=Q,ut=Y),S&&Math.abs(S)+Math.abs(E)>359.9&&(S=E=0,x=180-x),M=dn(Math.sqrt(G*G+at*at+$*$)),T=dn(Math.sqrt(X*X+H*H)),I=Jo(ut,X),N=Math.abs(I)>2e-4?I*Ps:0,D=b?1/(b<0?-b:b):0),a.svg&&(Q=t.getAttribute("transform"),a.forceCSS=t.setAttribute("transform","")||!fM(Ui(t,ln)),Q&&t.setAttribute("transform",Q))),Math.abs(N)>90&&Math.abs(N)<270&&(u?(M*=-1,N+=E<=0?180:-180,E+=E<=0?180:-180):(T*=-1,N+=N<=0?180:-180)),i=i||a.uncache,a.x=_-((a.xPercent=_&&(!i&&a.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-_)?-50:0)))?t.offsetWidth*a.xPercent/100:0)+f,a.y=g-((a.yPercent=g&&(!i&&a.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-g)?-50:0)))?t.offsetHeight*a.yPercent/100:0)+f,a.z=v+f,a.scaleX=dn(M),a.scaleY=dn(T),a.rotation=dn(E)+h,a.rotationX=dn(S)+h,a.rotationY=dn(x)+h,a.skewX=N+h,a.skewY=O+h,a.transformPerspective=D+f,(a.zOrigin=parseFloat(m.split(" ")[2])||!i&&a.zOrigin||0)&&(s[mi]=rh(m)),a.xOffset=a.yOffset=0,a.force3D=Li.force3D,a.renderTransform=a.svg?LD:oM?hM:ND,a.uncache=0,a},rh=function(t){return(t=t.split(" "))[0]+" "+t[1]},Rm=function(t,i,a){var s=Kn(i);return dn(parseFloat(i)+parseFloat(es(t,"x",a+"px",s)))+s},ND=function(t,i){i.z="0px",i.rotationY=i.rotationX="0deg",i.force3D=0,hM(t,i)},Ns="0deg",gu="0px",Ls=") ",hM=function(t,i){var a=i||this,s=a.xPercent,u=a.yPercent,f=a.x,h=a.y,p=a.z,m=a.rotation,_=a.rotationY,g=a.rotationX,v=a.skewX,M=a.skewY,T=a.scaleX,E=a.scaleY,S=a.transformPerspective,x=a.force3D,N=a.target,O=a.zOrigin,D="",P=x==="auto"&&t&&t!==1||x===!0;if(O&&(g!==Ns||_!==Ns)){var B=parseFloat(_)*sl,L=Math.sin(B),I=Math.cos(B),R;B=parseFloat(g)*sl,R=Math.cos(B),f=Rm(N,f,L*R*-O),h=Rm(N,h,-Math.sin(B)*-O),p=Rm(N,p,I*R*-O+O)}S!==gu&&(D+="perspective("+S+Ls),(s||u)&&(D+="translate("+s+"%, "+u+"%) "),(P||f!==gu||h!==gu||p!==gu)&&(D+=p!==gu||P?"translate3d("+f+", "+h+", "+p+") ":"translate("+f+", "+h+Ls),m!==Ns&&(D+="rotate("+m+Ls),_!==Ns&&(D+="rotateY("+_+Ls),g!==Ns&&(D+="rotateX("+g+Ls),(v!==Ns||M!==Ns)&&(D+="skew("+v+", "+M+Ls),(T!==1||E!==1)&&(D+="scale("+T+", "+E+Ls),N.style[ln]=D||"translate(0, 0)"},LD=function(t,i){var a=i||this,s=a.xPercent,u=a.yPercent,f=a.x,h=a.y,p=a.rotation,m=a.skewX,_=a.skewY,g=a.scaleX,v=a.scaleY,M=a.target,T=a.xOrigin,E=a.yOrigin,S=a.xOffset,x=a.yOffset,N=a.forceCSS,O=parseFloat(f),D=parseFloat(h),P,B,L,I,R;p=parseFloat(p),m=parseFloat(m),_=parseFloat(_),_&&(_=parseFloat(_),m+=_,p+=_),p||m?(p*=sl,m*=sl,P=Math.cos(p)*g,B=Math.sin(p)*g,L=Math.sin(p-m)*-v,I=Math.cos(p-m)*v,m&&(_*=sl,R=Math.tan(m-_),R=Math.sqrt(1+R*R),L*=R,I*=R,_&&(R=Math.tan(_),R=Math.sqrt(1+R*R),P*=R,B*=R)),P=dn(P),B=dn(B),L=dn(L),I=dn(I)):(P=g,I=v,B=L=0),(O&&!~(f+"").indexOf("px")||D&&!~(h+"").indexOf("px"))&&(O=es(M,"x",f,"px"),D=es(M,"y",h,"px")),(T||E||S||x)&&(O=dn(O+T-(T*P+E*L)+S),D=dn(D+E-(T*B+E*I)+x)),(s||u)&&(R=M.getBBox(),O=dn(O+s/100*R.width),D=dn(D+u/100*R.height)),R="matrix("+P+","+B+","+L+","+I+","+O+","+D+")",M.setAttribute("transform",R),N&&(M.style[ln]=R)},OD=function(t,i,a,s,u){var f=360,h=On(u),p=parseFloat(u)*(h&&~u.indexOf("rad")?Ps:1),m=p-s,_=s+m+"deg",g,v;return h&&(g=u.split("_")[1],g==="short"&&(m%=f,m!==m%(f/2)&&(m+=m<0?f:-f)),g==="cw"&&m<0?m=(m+f*RS)%f-~~(m/f)*f:g==="ccw"&&m>0&&(m=(m-f*RS)%f-~~(m/f)*f)),t._pt=v=new pi(t._pt,i,a,s,m,_D),v.e=_,v.u="deg",t._props.push(a),v},OS=function(t,i){for(var a in i)t[a]=i[a];return t},zD=function(t,i,a){var s=OS({},a._gsap),u="perspective,force3D,transformOrigin,svgOrigin",f=a.style,h,p,m,_,g,v,M,T;s.svg?(m=a.getAttribute("transform"),a.setAttribute("transform",""),f[ln]=i,h=Iu(a,1),ts(a,ln),a.setAttribute("transform",m)):(m=getComputedStyle(a)[ln],f[ln]=i,h=Iu(a,1),f[ln]=m);for(p in ur)m=s[p],_=h[p],m!==_&&u.indexOf(p)<0&&(M=Kn(m),T=Kn(_),g=M!==T?es(a,p,m,T):parseFloat(m),v=parseFloat(_),t._pt=new pi(t._pt,h,p,g,v-g,A_),t._pt.u=T||0,t._props.push(p));OS(h,s)};di("padding,margin,Width,Radius",function(l,t){var i="Top",a="Right",s="Bottom",u="Left",f=(t<3?[i,a,s,u]:[i+u,i+a,s+a,s+u]).map(function(h){return t<2?l+h:"border"+h+l});ah[t>1?"border"+l:l]=function(h,p,m,_,g){var v,M;if(arguments.length<4)return v=f.map(function(T){return tr(h,T,m)}),M=v.join(" "),M.split(v[0]).length===5?v[0]:M;v=(_+"").split(" "),M={},f.forEach(function(T,E){return M[T]=v[E]=v[E]||v[(E-1)/2|0]}),h.init(p,M,g)}});var dM={name:"css",register:C_,targetTest:function(t){return t.style&&t.nodeType},init:function(t,i,a,s,u){var f=this._props,h=t.style,p=a.vars.startAt,m,_,g,v,M,T,E,S,x,N,O,D,P,B,L,I,R;ng||C_(),this.styles=this.styles||sM(t),I=this.styles.props,this.tween=a;for(E in i)if(E!=="autoRound"&&(_=i[E],!(Ci[E]&&K1(E,i,a,s,t,u)))){if(M=typeof _,T=ah[E],M==="function"&&(_=_.call(a,s,t,u),M=typeof _),M==="string"&&~_.indexOf("random(")&&(_=Nu(_)),T)T(this,t,E,_,a)&&(L=1);else if(E.substr(0,2)==="--")m=(getComputedStyle(t).getPropertyValue(E)+"").trim(),_+="",Qr.lastIndex=0,Qr.test(m)||(S=Kn(m),x=Kn(_),x?S!==x&&(m=es(t,E,m,x)+x):S&&(_+=S)),this.add(h,"setProperty",m,_,s,u,0,0,E),f.push(E),I.push(E,0,h[E]);else if(M!=="undefined"){if(p&&E in p?(m=typeof p[E]=="function"?p[E].call(a,s,t,u):p[E],On(m)&&~m.indexOf("random(")&&(m=Nu(m)),Kn(m+"")||m==="auto"||(m+=Li.units[E]||Kn(tr(t,E))||""),(m+"").charAt(1)==="="&&(m=tr(t,E))):m=tr(t,E),v=parseFloat(m),N=M==="string"&&_.charAt(1)==="="&&_.substr(0,2),N&&(_=_.substr(2)),g=parseFloat(_),E in Aa&&(E==="autoAlpha"&&(v===1&&tr(t,"visibility")==="hidden"&&g&&(v=0),I.push("visibility",0,h.visibility),Wr(this,h,"visibility",v?"inherit":"hidden",g?"inherit":"hidden",!g)),E!=="scale"&&E!=="transform"&&(E=Aa[E],~E.indexOf(",")&&(E=E.split(",")[0]))),O=E in ur,O){if(this.styles.save(E),R=_,M==="string"&&_.substring(0,6)==="var(--"){if(_=Ui(t,_.substring(4,_.indexOf(")"))),_.substring(0,5)==="calc("){var w=t.style.perspective;t.style.perspective=_,_=Ui(t,"perspective"),w?t.style.perspective=w:ts(t,"perspective")}g=parseFloat(_)}if(D||(P=t._gsap,P.renderTransform&&!i.parseTransform||Iu(t,i.parseTransform),B=i.smoothOrigin!==!1&&P.smooth,D=this._pt=new pi(this._pt,h,ln,0,1,P.renderTransform,P,0,-1),D.dep=1),E==="scale")this._pt=new pi(this._pt,P,"scaleY",P.scaleY,(N?al(P.scaleY,N+g):g)-P.scaleY||0,A_),this._pt.u=0,f.push("scaleY",E),E+="X";else if(E==="transformOrigin"){I.push(mi,0,h[mi]),_=DD(_),P.svg?w_(t,_,0,B,0,this):(x=parseFloat(_.split(" ")[2])||0,x!==P.zOrigin&&Wr(this,P,"zOrigin",P.zOrigin,x),Wr(this,h,E,rh(m),rh(_)));continue}else if(E==="svgOrigin"){w_(t,_,1,B,0,this);continue}else if(E in cM){OD(this,P,E,v,N?al(v,N+_):_);continue}else if(E==="smoothOrigin"){Wr(this,P,"smooth",P.smooth,_);continue}else if(E==="force3D"){P[E]=_;continue}else if(E==="transform"){zD(this,_,t);continue}}else E in h||(E=_l(E)||E);if(O||(g||g===0)&&(v||v===0)&&!mD.test(_)&&E in h)S=(m+"").substr((v+"").length),g||(g=0),x=Kn(_)||(E in Li.units?Li.units[E]:S),S!==x&&(v=es(t,E,m,x)),this._pt=new pi(this._pt,O?P:h,E,v,(N?al(v,N+g):g)-v,!O&&(x==="px"||E==="zIndex")&&i.autoRound!==!1?xD:A_),this._pt.u=x||0,O&&R!==_?(this._pt.b=m,this._pt.e=R,this._pt.r=vD):S!==x&&x!=="%"&&(this._pt.b=m,this._pt.r=gD);else if(E in h)wD.call(this,t,E,m,N?N+_:_);else if(E in t)this.add(t,E,m||t[E],N?N+_:_,s,u);else if(E!=="parseTransform"){Y_(E,_);continue}O||(E in h?I.push(E,0,h[E]):typeof t[E]=="function"?I.push(E,2,t[E]()):I.push(E,1,m||t[E])),f.push(E)}}L&&eM(this)},render:function(t,i){if(i.tween._time||!ig())for(var a=i._pt;a;)a.r(t,a.d),a=a._next;else i.styles.revert()},get:tr,aliases:Aa,getSetter:function(t,i,a){var s=Aa[i];return s&&s.indexOf(",")<0&&(i=s),i in ur&&i!==mi&&(t._gsap.x||tr(t,"x"))?a&&AS===a?i==="scale"?ED:MD:(AS=a||{})&&(i==="scale"?TD:bD):t.style&&!k_(t.style[i])?yD:~i.indexOf("-")?SD:tg(t,i)},core:{_removeProperty:ts,_getMatrix:rg}};_i.utils.checkPrefix=_l;_i.core.getStyleSaver=sM;(function(l,t,i,a){var s=di(l+","+t+","+i,function(u){ur[u]=1});di(t,function(u){Li.units[u]="deg",cM[u]=1}),Aa[s[13]]=l+","+t,di(a,function(u){var f=u.split(":");Aa[f[1]]=s[f[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");di("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(l){Li.units[l]="px"});_i.registerPlugin(dM);var Ue=_i.registerPlugin(dM)||_i;Ue.core.Tween;/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PD=l=>l.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),ID=l=>l.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,i,a)=>a?a.toUpperCase():i.toLowerCase()),zS=l=>{const t=ID(l);return t.charAt(0).toUpperCase()+t.slice(1)},pM=(...l)=>l.filter((t,i,a)=>!!t&&t.trim()!==""&&a.indexOf(t)===i).join(" ").trim(),BD=l=>{for(const t in l)if(t.startsWith("aria-")||t==="role"||t==="title")return!0};/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var FD={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HD=pe.forwardRef(({color:l="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:a,className:s="",children:u,iconNode:f,...h},p)=>pe.createElement("svg",{ref:p,...FD,width:t,height:t,stroke:l,strokeWidth:a?Number(i)*24/Number(t):i,className:pM("lucide",s),...!u&&!BD(h)&&{"aria-hidden":"true"},...h},[...f.map(([m,_])=>pe.createElement(m,_)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gi=(l,t)=>{const i=pe.forwardRef(({className:a,...s},u)=>pe.createElement(HD,{ref:u,iconNode:t,className:pM(`lucide-${PD(zS(l))}`,`lucide-${l}`,a),...s}));return i.displayName=zS(l),i};/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GD=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],jf=gi("arrow-up-right",GD);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VD=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],PS=gi("chevron-left",VD);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kD=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],IS=gi("chevron-right",kD);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XD=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],qD=gi("clock",XD);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YD=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",key:"1ptgy4"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",key:"1sl1rz"}]],WD=gi("droplets",YD);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jD=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]],ZD=gi("flame",jD);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KD=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],mM=gi("mail",KD);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QD=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],JD=gi("pause",QD);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $D=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],tU=gi("play",$D);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eU=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],nU=gi("send",eU);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iU=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],aU=gi("sliders-horizontal",iU);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rU=[["path",{d:"m10 20-1.25-2.5L6 18",key:"18frcb"}],["path",{d:"M10 4 8.75 6.5 6 6",key:"7mghy3"}],["path",{d:"m14 20 1.25-2.5L18 18",key:"1chtki"}],["path",{d:"m14 4 1.25 2.5L18 6",key:"1b4wsy"}],["path",{d:"m17 21-3-6h-4",key:"15hhxa"}],["path",{d:"m17 3-3 6 1.5 3",key:"11697g"}],["path",{d:"M2 12h6.5L10 9",key:"kv9z4n"}],["path",{d:"m20 10-1.5 2 1.5 2",key:"1swlpi"}],["path",{d:"M22 12h-6.5L14 15",key:"1mxi28"}],["path",{d:"m4 10 1.5 2L4 14",key:"k9enpj"}],["path",{d:"m7 21 3-6-1.5-3",key:"j8hb9u"}],["path",{d:"m7 3 3 6h4",key:"1otusx"}]],sU=gi("snowflake",rU);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oU=[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"knzxuh"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"2jd2cc"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"rd2r6e"}]],lU=gi("waves",oU);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uU=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],_M=gi("x",uU),Zn={name:"Matin Nemati",handle:"@MatNemati",email:"MatNemati@gmail.com",telegram:"https://t.me/MatNemati",linkedin:"https://www.linkedin.com/in/MatNemati",avatar:"./matin-nemati.png"},cU=[{id:"ethereal-glow",indexLabel:"01",title:"Ethereal Glow",description:"A soft, radiant amber wash balancing cool studio shadow.",tag:"Study 01 · Refraction",media:"./slides/01-ethereal-glow.jpg",focusY:.34},{id:"rose-mirage",indexLabel:"02",title:"Rose Mirage",description:"Quiet motion blur and pale cyan depth framed in stillness.",tag:"Study 02 · Diffusion",media:"./slides/02-rose-mirage.jpg",focusY:.32},{id:"velvet-mystique",indexLabel:"03",title:"Velvet Mystique",description:"Silhouette held against luminous mist and warm edge flare.",tag:"Study 03 · Contrast",media:"./slides/03-velvet-mystique.jpg",focusY:.35},{id:"golden-hour",indexLabel:"04",title:"Golden Hour",description:"A fleeting diagonal beam cutting cleanly through deep charcoal.",tag:"Study 04 · Chiaroscuro",media:"./slides/04-golden-hour.jpg",focusY:.34},{id:"midnight-dreams",indexLabel:"05",title:"Midnight Dreams",description:"Overexposed prism flare softened against quiet neutral tones.",tag:"Study 05 · Chromatic",media:"./slides/05-midnight-dreams.jpg",focusY:.32},{id:"silver-light",indexLabel:"06",title:"Silver Light",description:"Cool metallic daylight cut by a fleeting vermilion halo.",tag:"Study 06 · Reflection",media:"./slides/06-silver-light.jpg",focusY:.3}],Cm={transitionDuration:2.1,autoSlideSpeed:5200,globalIntensity:1,speedMultiplier:1,distortionStrength:1,glassRefractionStrength:1,glassChromaticAberration:1,glassBubbleClarity:1,glassEdgeGlow:1,glassLiquidFlow:1,frostIntensity:1.4,frostCrystalSize:1,frostIceCoverage:1,frostTemperature:1,frostTexture:1,rippleFrequency:26,rippleAmplitude:.08,rippleWaveSpeed:1,rippleRippleCount:1,rippleDecay:1,plasmaIntensity:1.25,plasmaSpeed:.85,plasmaEnergyIntensity:.55,plasmaContrastBoost:.35,plasmaTurbulence:1,timeshiftDistortion:1.5,timeshiftBlur:1.4,timeshiftFlow:1.3,timeshiftChromatic:1.45,timeshiftTurbulence:1.25},fU=[{id:"glass",label:"Glass",note:"Bubble refraction lens"},{id:"frost",label:"Frost",note:"Crystalline ice veil"},{id:"ripple",label:"Ripple",note:"Hydrodynamic wave rings"},{id:"plasma",label:"Plasma",note:"Turbulent energy seam"},{id:"timeshift",label:"Timeshift",note:"RGB streak drift"}],wm={glass:{Subtle:{glassRefractionStrength:.6,glassChromaticAberration:.45,glassBubbleClarity:1.3,glassEdgeGlow:.65,glassLiquidFlow:.8},Default:{glassRefractionStrength:1,glassChromaticAberration:1,glassBubbleClarity:1,glassEdgeGlow:1,glassLiquidFlow:1},Crystal:{glassRefractionStrength:1.45,glassChromaticAberration:1.7,glassBubbleClarity:.72,glassEdgeGlow:1.35,glassLiquidFlow:.55},Liquid:{glassRefractionStrength:.85,glassChromaticAberration:.45,glassBubbleClarity:1.18,glassEdgeGlow:.8,glassLiquidFlow:1.75}},frost:{Light:{frostIntensity:.85,frostCrystalSize:1.3,frostIceCoverage:.7,frostTemperature:.7,frostTexture:.8},Default:{frostIntensity:1.4,frostCrystalSize:1,frostIceCoverage:1,frostTemperature:1,frostTexture:1},Heavy:{frostIntensity:2,frostCrystalSize:.75,frostIceCoverage:1.3,frostTemperature:1.4,frostTexture:1.25},Arctic:{frostIntensity:2.5,frostCrystalSize:.55,frostIceCoverage:1.6,frostTemperature:1.85,frostTexture:1.55}},ripple:{Gentle:{rippleFrequency:16,rippleAmplitude:.045,rippleWaveSpeed:.75,rippleRippleCount:.85,rippleDecay:1.25},Default:{rippleFrequency:26,rippleAmplitude:.08,rippleWaveSpeed:1,rippleRippleCount:1,rippleDecay:1},Strong:{rippleFrequency:36,rippleAmplitude:.12,rippleWaveSpeed:1.35,rippleRippleCount:1.25,rippleDecay:.82},Surge:{rippleFrequency:44,rippleAmplitude:.16,rippleWaveSpeed:1.7,rippleRippleCount:1.5,rippleDecay:.65}},plasma:{Calm:{plasmaIntensity:.8,plasmaSpeed:.55,plasmaEnergyIntensity:.25,plasmaContrastBoost:.15,plasmaTurbulence:.7},Default:{plasmaIntensity:1.25,plasmaSpeed:.85,plasmaEnergyIntensity:.55,plasmaContrastBoost:.35,plasmaTurbulence:1},Storm:{plasmaIntensity:1.75,plasmaSpeed:1.25,plasmaEnergyIntensity:.78,plasmaContrastBoost:.55,plasmaTurbulence:1.45},Vivid:{plasmaIntensity:2.25,plasmaSpeed:1.6,plasmaEnergyIntensity:.95,plasmaContrastBoost:.75,plasmaTurbulence:1.85}},timeshift:{Subtle:{timeshiftDistortion:.55,timeshiftBlur:.6,timeshiftFlow:.6,timeshiftChromatic:.45,timeshiftTurbulence:.65},Default:{timeshiftDistortion:1.5,timeshiftBlur:1.4,timeshiftFlow:1.3,timeshiftChromatic:1.45,timeshiftTurbulence:1.25},Intense:{timeshiftDistortion:2.1,timeshiftBlur:1.9,timeshiftFlow:1.8,timeshiftChromatic:2.05,timeshiftTurbulence:1.8},Dream:{timeshiftDistortion:2.6,timeshiftBlur:2.4,timeshiftFlow:2.2,timeshiftChromatic:2.4,timeshiftTurbulence:2.2}}},hU=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,dU=`
  precision highp float;

  uniform sampler2D uTexture1, uTexture2;
  uniform float uProgress;
  uniform vec2 uResolution, uTexture1Size, uTexture2Size;
  uniform float uFocus1Y, uFocus2Y;
  uniform int uEffectType;
  uniform float uGlobalIntensity, uSpeedMultiplier, uDistortionStrength;
  uniform float uGlassRefractionStrength, uGlassChromaticAberration, uGlassBubbleClarity, uGlassEdgeGlow, uGlassLiquidFlow;
  uniform float uFrostIntensity, uFrostCrystalSize, uFrostIceCoverage, uFrostTemperature, uFrostTexture;
  uniform float uRippleFrequency, uRippleAmplitude, uRippleWaveSpeed, uRippleRippleCount, uRippleDecay;
  uniform float uPlasmaIntensity, uPlasmaSpeed, uPlasmaEnergyIntensity, uPlasmaContrastBoost, uPlasmaTurbulence;
  uniform float uTimeshiftDistortion, uTimeshiftBlur, uTimeshiftFlow, uTimeshiftChromatic, uTimeshiftTurbulence;
  varying vec2 vUv;

  vec2 getCoverUV(vec2 uv, vec2 textureSize, float focusY) {
    vec2 s = uResolution / textureSize;
    float scale = max(s.x, s.y);
    vec2 scaledSize = textureSize * scale;
    float offsetX = (uResolution.x - scaledSize.x) * 0.5;
    float offsetY = (uResolution.y - scaledSize.y) * (1.0 - focusY);
    vec2 res = (uv * uResolution - vec2(offsetX, offsetY)) / scaledSize;
    return clamp(res, 0.002, 0.998);
  }

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p = p * 2.03 + vec2(17.1, 31.7);
      amp *= 0.5;
    }
    return v;
  }

  vec4 glassEffect(vec2 uv, float progress) {
    float time = progress * 5.0 * uSpeedMultiplier;
    vec2 uv1 = getCoverUV(uv, uTexture1Size, uFocus1Y);
    vec2 uv2 = getCoverUV(uv, uTexture2Size, uFocus2Y);
    float maxR = length(uResolution) * 0.85;
    float br = progress * maxR;
    vec2 p = uv * uResolution;
    vec2 c = uResolution * 0.5;
    float d = length(p - c);
    float nd = d / max(br, 0.001);
    float param = smoothstep(br + 4.0, br - 4.0, d);
    vec4 img;
    if (param > 0.0) {
      float ro = 0.075 * uGlassRefractionStrength * uDistortionStrength * uGlobalIntensity
        * pow(smoothstep(0.32 * uGlassBubbleClarity, 1.0, nd), 1.5);
      vec2 dir = (d > 0.0) ? (p - c) / d : vec2(0.0);
      vec2 distUV = uv2 - dir * ro;
      distUV += vec2(sin(time + nd * 10.0), cos(time * 0.8 + nd * 8.0))
        * 0.014 * uGlassLiquidFlow * uSpeedMultiplier * nd * param;
      float ca = 0.018 * uGlassChromaticAberration * uGlobalIntensity
        * pow(smoothstep(0.3, 1.0, nd), 1.25);
      vec2 rUV = clamp(distUV + dir * ca * 1.2, 0.002, 0.998);
      vec2 gUV = clamp(distUV + dir * ca * 0.2, 0.002, 0.998);
      vec2 bUV = clamp(distUV - dir * ca * 0.8, 0.002, 0.998);
      img = vec4(
        texture2D(uTexture2, rUV).r,
        texture2D(uTexture2, gUV).g,
        texture2D(uTexture2, bUV).b,
        1.0
      );
      if (uGlassEdgeGlow > 0.0) {
        float rim = smoothstep(0.92, 0.995, nd) * (1.0 - smoothstep(0.995, 1.015, nd));
        img.rgb += rim * vec3(1.0, 0.97, 0.92) * 0.14 * uGlassEdgeGlow * uGlobalIntensity;
      }
    } else {
      img = texture2D(uTexture2, uv2);
    }
    vec4 oldImg = texture2D(uTexture1, uv1);
    if (progress > 0.94) {
      img = mix(img, texture2D(uTexture2, uv2), (progress - 0.94) / 0.06);
    }
    return mix(oldImg, img, param);
  }

  vec4 frostEffect(vec2 uv, float progress) {
    vec2 uv1 = getCoverUV(uv, uTexture1Size, uFocus1Y);
    vec2 uv2 = getCoverUV(uv, uTexture2Size, uFocus2Y);
    vec2 p = uv * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    float n = fbm(p * (6.0 * uFrostCrystalSize));
    float fine = noise(p * (26.0 * uFrostTexture));
    float edge = smoothstep(progress * 1.35 - 0.28, progress * 1.35 + 0.04, n * 0.72 + fine * 0.28);
    float mask = 1.0 - edge;
    float frostBand = sin(clamp(progress, 0.0, 1.0) * 3.14159) * (1.0 - abs(mask - 0.5) * 1.6);
    frostBand = max(0.0, frostBand);
    vec2 jitter = (vec2(noise(p * 34.0 + 3.1), noise(p * 34.0 - 5.2)) - 0.5)
      * 0.025 * uFrostIntensity * uGlobalIntensity * frostBand;
    vec4 c1 = texture2D(uTexture1, clamp(uv1 + jitter * 0.6, 0.002, 0.998));
    vec4 c2 = texture2D(uTexture2, clamp(uv2 - jitter * 0.8, 0.002, 0.998));
    vec4 col = mix(c1, c2, mask);
    vec3 iceTint = mix(vec3(0.84, 0.94, 1.0), vec3(0.72, 0.89, 1.0), clamp(uFrostTemperature * 0.5, 0.0, 1.0));
    col.rgb = mix(col.rgb, iceTint, frostBand * 0.36 * uFrostIceCoverage);
    return col;
  }

  vec4 rippleEffect(vec2 uv, float progress) {
    vec2 uv1 = getCoverUV(uv, uTexture1Size, uFocus1Y);
    vec2 uv2 = getCoverUV(uv, uTexture2Size, uFocus2Y);
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 centered = (uv - 0.5) * vec2(aspect, 1.0);
    float dist = length(centered);
    vec2 dir = dist > 0.0001 ? centered / dist : vec2(0.0);
    float front = progress * (length(vec2(aspect, 1.0)) * 0.62);
    float env = exp(-abs(dist - front) * (4.0 * uRippleDecay));
    float wave = sin((dist - front) * uRippleFrequency * uRippleRippleCount - progress * 8.0 * uRippleWaveSpeed) * env;
    float fade = sin(clamp(progress, 0.0, 1.0) * 3.14159);
    vec2 disp = dir * wave * uRippleAmplitude * uGlobalIntensity * fade;
    float mask = smoothstep(front + 0.08, front - 0.08, dist);
    vec4 c1 = texture2D(uTexture1, clamp(uv1 + disp * 0.65, 0.002, 0.998));
    vec4 c2 = texture2D(uTexture2, clamp(uv2 - disp, 0.002, 0.998));
    vec4 col = mix(c1, c2, mask);
    col.rgb += max(0.0, wave) * 0.14 * uGlobalIntensity * fade;
    return col;
  }

  vec4 plasmaEffect(vec2 uv, float progress) {
    vec2 uv1 = getCoverUV(uv, uTexture1Size, uFocus1Y);
    vec2 uv2 = getCoverUV(uv, uTexture2Size, uFocus2Y);
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = uv * vec2(aspect, 1.0) * (3.4 * uPlasmaTurbulence);
    float t = progress * 3.2 * uPlasmaSpeed;
    float w1 = fbm(p + vec2(t * 0.5, -t * 0.4));
    float w2 = fbm(p + vec2(w1 * 1.4, -w1 * 1.1) + t * 0.3);
    float band = progress * 1.4 - 0.2;
    float mask = smoothstep(band - 0.18, band + 0.18, w2);
    float seam = 1.0 - smoothstep(0.0, 0.16, abs(w2 - band));
    float fade = sin(clamp(progress, 0.0, 1.0) * 3.14159);
    vec2 swirl = vec2(w1 - 0.5, w2 - 0.5) * 0.055 * uPlasmaIntensity * uGlobalIntensity * seam * fade;
    vec4 c1 = texture2D(uTexture1, clamp(uv1 + swirl, 0.002, 0.998));
    vec4 c2 = texture2D(uTexture2, clamp(uv2 - swirl, 0.002, 0.998));
    vec4 col = mix(c2, c1, mask);
    vec3 glow = mix(vec3(1.0, 0.46, 0.18), vec3(0.32, 0.80, 1.0), w1);
    col.rgb += glow * seam * fade * (0.55 * uPlasmaEnergyIntensity + 0.2 * uPlasmaContrastBoost);
    return col;
  }

  vec4 timeshiftEffect(vec2 uv, float progress) {
    vec2 uv1 = getCoverUV(uv, uTexture1Size, uFocus1Y);
    vec2 uv2 = getCoverUV(uv, uTexture2Size, uFocus2Y);
    float pulse = sin(clamp(progress, 0.0, 1.0) * 3.14159);
    float wave = fbm(vec2(uv.y * 5.0 * uTimeshiftTurbulence, progress * 3.0 * uTimeshiftFlow));
    float shift = (wave - 0.5) * 0.09 * uTimeshiftDistortion * uGlobalIntensity * pulse;
    float ca = 0.024 * uTimeshiftChromatic * uGlobalIntensity * pulse;
    float smear = 0.014 * uTimeshiftBlur * pulse;
    vec4 c1 = vec4(
      texture2D(uTexture1, clamp(uv1 + vec2(shift + ca, 0.0), 0.002, 0.998)).r,
      texture2D(uTexture1, clamp(uv1 + vec2(shift, 0.0), 0.002, 0.998)).g,
      texture2D(uTexture1, clamp(uv1 + vec2(shift - ca - smear, 0.0), 0.002, 0.998)).b,
      1.0
    );
    vec4 c2 = vec4(
      texture2D(uTexture2, clamp(uv2 + vec2(-shift + ca + smear, 0.0), 0.002, 0.998)).r,
      texture2D(uTexture2, clamp(uv2 + vec2(-shift, 0.0), 0.002, 0.998)).g,
      texture2D(uTexture2, clamp(uv2 + vec2(-shift - ca, 0.0), 0.002, 0.998)).b,
      1.0
    );
    float sweep = smoothstep(progress * 1.3 - 0.25, progress * 1.3 + 0.05, uv.x + (wave - 0.5) * 0.35);
    return mix(c2, c1, sweep);
  }

  void main() {
    if (uEffectType == 0) gl_FragColor = glassEffect(vUv, uProgress);
    else if (uEffectType == 1) gl_FragColor = frostEffect(vUv, uProgress);
    else if (uEffectType == 2) gl_FragColor = rippleEffect(vUv, uProgress);
    else if (uEffectType == 3) gl_FragColor = plasmaEffect(vUv, uProgress);
    else gl_FragColor = timeshiftEffect(vUv, uProgress);
  }
`,BS={glass:0,frost:1,ripple:2,plasma:3,timeshift:4};function FS({id:l,className:t}){switch(l){case"glass":return _t.jsx(WD,{className:t,"aria-hidden":"true"});case"frost":return _t.jsx(sU,{className:t,"aria-hidden":"true"});case"ripple":return _t.jsx(lU,{className:t,"aria-hidden":"true"});case"plasma":return _t.jsx(ZD,{className:t,"aria-hidden":"true"});case"timeshift":return _t.jsx(qD,{className:t,"aria-hidden":"true"})}}function pU(l,t){l.innerHTML="";const i=document.createDocumentFragment();for(const a of t){const s=document.createElement("span");s.style.display="inline-block",s.style.opacity="0",s.textContent=a===" "?" ":a,i.appendChild(s)}l.appendChild(i)}const Dm=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function mU({slides:l=cU,onOpenNotice:t}){const i=pe.useRef(null),a=pe.useRef(null),s=pe.useRef(null),u=pe.useRef(null),f=pe.useRef(null),[h,p]=pe.useState(0),[m,_]=pe.useState(0),[g,v]=pe.useState(!0),[M,T]=pe.useState(!1),[E,S]=pe.useState(!0),[x,N]=pe.useState("glass"),[O,D]=pe.useState("Default"),[P,B]=pe.useState(!1),L=pe.useRef(null),I=pe.useRef([]),R=pe.useRef(0),w=pe.useRef(!1),G=pe.useRef(g),at=pe.useRef({...Cm}),$=pe.useRef("glass"),ft=pe.useRef(0),ut=pe.useRef(null),X=pe.useRef(null);G.current=g,$.current=x;const Q=pe.useCallback((b,H)=>{const st=L.current;if(!st)return;const it=st.uniforms;for(const xt of Object.keys(H)){const bt="u"+xt.charAt(0).toUpperCase()+xt.slice(1);it[bt]&&(it[bt].value=H[xt])}it.uEffectType.value=BS[b]},[]),Y=pe.useCallback((b,H=!1)=>{const st=s.current,it=u.current,xt=f.current,bt=l[b];if(!st||!it||!xt||!bt)return;X.current&&(window.clearTimeout(X.current),X.current=null),Ue.killTweensOf(st.children),Ue.killTweensOf([it,xt]);const Ct=Dm(),Tt=()=>{pU(st,bt.title),it.textContent=bt.description,xt.textContent=bt.tag;const Mt=st.children;if(Ct){Ue.set(Mt,{opacity:1,y:0,x:0,scale:1,filter:"none",rotationX:0}),Ue.set([it,xt],{opacity:1,y:0});return}switch(Ue.set(Mt,{opacity:0}),Ue.set(it,{y:18,opacity:0}),Ue.set(xt,{y:10,opacity:0}),Ue.to(xt,{y:0,opacity:1,duration:.6,ease:"power2.out"}),b%6){case 0:Ue.set(Mt,{y:24}),Ue.to(Mt,{y:0,opacity:1,duration:.8,stagger:.028,ease:"power3.out"}),Ue.to(it,{y:0,opacity:1,duration:.8,delay:.16,ease:"power3.out"});break;case 1:Ue.set(Mt,{y:-22}),Ue.to(Mt,{y:0,opacity:1,duration:.8,stagger:.026,ease:"back.out(1.6)"}),Ue.to(it,{y:0,opacity:1,duration:.8,delay:.16,ease:"power3.out"});break;case 2:Ue.set(Mt,{filter:"blur(9px)",scale:1.35,y:0}),Ue.to(Mt,{filter:"blur(0px)",scale:1,opacity:1,duration:.9,stagger:{amount:.42,from:"random"},ease:"power2.out"}),Ue.to(it,{y:0,opacity:1,duration:.9,delay:.2,ease:"power2.out"});break;case 3:Ue.set(Mt,{scale:0,y:0}),Ue.to(Mt,{scale:1,opacity:1,duration:.65,stagger:.04,ease:"back.out(1.5)"}),Ue.to(it,{y:0,opacity:1,duration:.75,delay:.16,ease:"power3.out"});break;case 4:Ue.set(Mt,{rotationX:90,y:0,transformOrigin:"50% 50%"}),Ue.to(Mt,{rotationX:0,opacity:1,duration:.75,stagger:.032,ease:"power2.out"}),Ue.to(it,{y:0,opacity:1,duration:.75,delay:.16,ease:"power2.out"});break;default:Ue.set(Mt,{x:28,y:0}),Ue.to(Mt,{x:0,opacity:1,duration:.75,stagger:.026,ease:"power3.out"}),Ue.to(it,{y:0,opacity:1,duration:.75,delay:.16,ease:"power3.out"});break}};if(H||Ct){Tt();return}Ue.to(st.children,{y:-18,opacity:0,duration:.35,stagger:.015,ease:"power2.in"}),Ue.to([it,xt],{y:-10,opacity:0,duration:.28,ease:"power2.in"}),X.current=window.setTimeout(Tt,360)},[l]),mt=pe.useCallback((b,H=!1)=>{var $t,V,Qe;const st=l.length;if(st===0)return;const it=(b%st+st)%st;if(w.current||!H&&it===R.current)return;const xt=R.current;R.current=it,ft.current=0,_(0),p(it),Y(it);const bt=L.current,Ct=I.current[xt],Tt=I.current[it];if(!bt||!Ct||!Tt)return;if(w.current=!0,bt.uniforms.uTexture1.value=Ct,bt.uniforms.uTexture2.value=Tt,bt.uniforms.uTexture1Size.value=Ct.userData.size,bt.uniforms.uTexture2Size.value=Tt.userData.size,bt.uniforms.uFocus1Y.value=(($t=l[xt])==null?void 0:$t.focusY)??.34,bt.uniforms.uFocus2Y.value=((V=l[it])==null?void 0:V.focusY)??.34,Q($.current,at.current),Dm()){bt.uniforms.uProgress.value=0,bt.uniforms.uTexture1.value=Tt,bt.uniforms.uTexture1Size.value=Tt.userData.size,bt.uniforms.uFocus1Y.value=((Qe=l[it])==null?void 0:Qe.focusY)??.34,w.current=!1;return}Ue.killTweensOf(bt.uniforms.uProgress),Ue.fromTo(bt.uniforms.uProgress,{value:0},{value:1,duration:at.current.transitionDuration,ease:"power2.inOut",onComplete:()=>{var te;bt.uniforms.uProgress.value=0,bt.uniforms.uTexture1.value=Tt,bt.uniforms.uTexture1Size.value=Tt.userData.size,bt.uniforms.uFocus1Y.value=((te=l[it])==null?void 0:te.focusY)??.34,w.current=!1}})},[l,Y,Q]),St=b=>{N(b),$.current=b,D("Default");const H={...Cm,...wm[b].Default??{}};at.current=H,Q(b,H),mt((R.current+1)%l.length)},It=b=>{D(b);const H={...Cm,...wm[$.current][b]??{}};at.current=H,Q($.current,H),mt((R.current+1)%l.length)};pe.useEffect(()=>{var Kt,wt;const b=a.current,H=i.current;if(!b||!H)return;Y(0,!0);let st=!1,it=0,xt=null,bt=null,Ct=null,Tt=null,Mt=null;const $t=[],V=H.clientWidth||window.innerWidth,Qe=H.clientHeight||window.innerHeight;try{bt=new TA,Ct=new d1(-1,1,1,-1,0,1),xt=new _3({canvas:b,antialias:!1,alpha:!1,powerPreference:"high-performance"}),xt.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),xt.setSize(V,Qe,!1),Mt=new or({uniforms:{uTexture1:{value:null},uTexture2:{value:null},uProgress:{value:0},uResolution:{value:new Oe(V,Qe)},uTexture1Size:{value:new Oe(960,1200)},uTexture2Size:{value:new Oe(960,1200)},uFocus1Y:{value:((Kt=l[0])==null?void 0:Kt.focusY)??.34},uFocus2Y:{value:((wt=l[1])==null?void 0:wt.focusY)??.34},uEffectType:{value:BS[$.current]},uGlobalIntensity:{value:1},uSpeedMultiplier:{value:1},uDistortionStrength:{value:1},uGlassRefractionStrength:{value:1},uGlassChromaticAberration:{value:1},uGlassBubbleClarity:{value:1},uGlassEdgeGlow:{value:1},uGlassLiquidFlow:{value:1},uFrostIntensity:{value:1.4},uFrostCrystalSize:{value:1},uFrostIceCoverage:{value:1},uFrostTemperature:{value:1},uFrostTexture:{value:1},uRippleFrequency:{value:26},uRippleAmplitude:{value:.08},uRippleWaveSpeed:{value:1},uRippleRippleCount:{value:1},uRippleDecay:{value:1},uPlasmaIntensity:{value:1.25},uPlasmaSpeed:{value:.85},uPlasmaEnergyIntensity:{value:.55},uPlasmaContrastBoost:{value:.35},uPlasmaTurbulence:{value:1},uTimeshiftDistortion:{value:1.5},uTimeshiftBlur:{value:1.4},uTimeshiftFlow:{value:1.3},uTimeshiftChromatic:{value:1.45},uTimeshiftTurbulence:{value:1.25}},vertexShader:hU,fragmentShader:dU}),L.current=Mt,Tt=new ku(2,2),bt.add(new ba(Tt,Mt));const oe=new NA;Promise.all(l.map(z=>new Promise(C=>{oe.load(z.media,et=>{et.minFilter=ji,et.magFilter=ji,et.generateMipmaps=!1;const vt=et.image;et.userData={size:new Oe(vt.width||960,vt.height||1200)},C(et)},void 0,()=>C(null))}))).then(z=>{if(st){z.forEach(et=>et==null?void 0:et.dispose());return}const C=z.filter(et=>et!==null);C.length>=2&&Mt?(I.current=C,$t.push(...C),Mt.uniforms.uTexture1.value=C[0],Mt.uniforms.uTexture2.value=C[1],Mt.uniforms.uTexture1Size.value=C[0].userData.size,Mt.uniforms.uTexture2Size.value=C[1].userData.size,Q($.current,at.current),T(!0)):(S(!1),T(!0))});const kt=()=>{st||!xt||!bt||!Ct||(it=requestAnimationFrame(kt),xt.render(bt,Ct))};kt()}catch{S(!1),T(!0)}const te=()=>{if(!xt||!Mt||!H)return;const oe=H.clientWidth||window.innerWidth,kt=H.clientHeight||window.innerHeight;xt.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),xt.setSize(oe,kt,!1),Mt.uniforms.uResolution.value.set(oe,kt)};return window.addEventListener("resize",te,{passive:!0}),()=>{st=!0,cancelAnimationFrame(it),window.removeEventListener("resize",te),X.current&&window.clearTimeout(X.current),Mt&&Ue.killTweensOf(Mt.uniforms.uProgress),$t.forEach(oe=>oe.dispose()),I.current=[],Tt==null||Tt.dispose(),Mt==null||Mt.dispose(),xt==null||xt.dispose(),L.current=null}},[l,Y,Q]),pe.useEffect(()=>{if(!M||!g||Dm())return;let b=document.hidden;const H=()=>{b=document.hidden};document.addEventListener("visibilitychange",H);const st=window.setInterval(()=>{if(b||!G.current||w.current)return;const it=100/at.current.autoSlideSpeed*50,xt=Math.min(100,ft.current+it);ft.current=xt,_(xt),xt>=100&&(ft.current=0,mt((R.current+1)%l.length))},50);return()=>{window.clearInterval(st),document.removeEventListener("visibilitychange",H)}},[M,g,l.length,mt]),pe.useEffect(()=>{const b=H=>{H.target instanceof HTMLElement&&H.target.closest("input, textarea")||(H.key==="ArrowRight"?(H.preventDefault(),mt((R.current+1)%l.length)):H.key==="ArrowLeft"?(H.preventDefault(),mt((R.current-1+l.length)%l.length)):H.key===" "&&!P?H.target===document.body&&(H.preventDefault(),v(st=>!st)):H.key==="Escape"&&P&&B(!1))};return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[l.length,mt,P]);const Yt=l[h]??l[0],he=Object.keys(wm[x]??{});return _t.jsxs("main",{ref:i,className:"relative h-dvh w-full overflow-hidden bg-[#08080a] text-[#f5f3ef] select-none touch-pan-y",onPointerDown:b=>{b.target.closest("button, a, header, nav, [data-panel]")||(ut.current={x:b.clientX,y:b.clientY})},onPointerUp:b=>{const H=ut.current;if(ut.current=null,!H)return;const st=b.clientX-H.x;Math.abs(st)>48&&Math.abs(st)>Math.abs(b.clientY-H.y)&&mt(R.current+(st<0?1:-1))},children:[_t.jsx("canvas",{ref:a,className:`absolute inset-0 size-full transition-opacity duration-700 ${M&&E?"opacity-100":"opacity-0"}`,"aria-hidden":"true"}),!E&&_t.jsx("div",{className:"absolute inset-0","aria-hidden":"true",children:l.map((b,H)=>_t.jsx("img",{src:b.media,alt:"",className:`absolute inset-0 size-full object-cover transition-opacity duration-700 ${H===h?"opacity-100":"opacity-0"}`,style:{objectPosition:`50% ${b.focusY*100}%`}},b.id))}),_t.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 z-[1]",style:{background:"radial-gradient(ellipse 85% 75% at 50% 45%, rgba(8,8,10,0.08) 0%, rgba(8,8,10,0.52) 100%), linear-gradient(to bottom, rgba(8,8,10,0.52) 0%, rgba(8,8,10,0.04) 26%, rgba(8,8,10,0.22) 60%, rgba(8,8,10,0.82) 100%)"}}),_t.jsxs("header",{className:"absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-3 px-4 pb-2 pt-[max(0.9rem,env(safe-area-inset-top))] sm:px-7 sm:pt-5 lg:px-10",children:[_t.jsxs("button",{type:"button",onClick:()=>t("MatNemati — Studies in Light portfolio"),className:"flex min-h-11 items-center gap-2.5 rounded-full border border-white/15 bg-black/28 py-1 pl-1 pr-3.5 text-left backdrop-blur-md transition-colors hover:bg-black/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",children:[_t.jsx("img",{src:Zn.avatar,alt:Zn.name,className:"size-8 rounded-full border border-white/25 object-cover object-top"}),_t.jsx("span",{className:"font-[family-name:var(--font-display)] text-sm font-medium tracking-tight text-white sm:text-[15px]",children:"MatNemati"}),_t.jsx("span",{className:"hidden text-[10px] font-medium uppercase tracking-[0.22em] text-white/60 sm:inline",children:"Studies in Light"})]}),_t.jsxs("div",{className:"flex items-center gap-2",children:[_t.jsxs("button",{type:"button",onClick:()=>B(b=>!b),"aria-expanded":P,"aria-label":"Open shader controls",className:"inline-flex min-h-11 items-center gap-2 rounded-full border border-white/18 bg-black/30 px-3.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-black/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",children:[_t.jsx(FS,{id:x,className:"size-3.5 text-white/85"}),_t.jsx("span",{className:"capitalize",children:x}),_t.jsx(aU,{className:"hidden size-3.5 text-white/60 sm:block","aria-hidden":"true"})]}),_t.jsx("button",{type:"button",onClick:()=>v(b=>!b),"aria-label":g?"Pause autoplay":"Resume autoplay","aria-pressed":g,className:"inline-flex size-11 items-center justify-center rounded-full border border-white/18 bg-black/30 text-white backdrop-blur-md transition-colors hover:bg-black/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",children:g?_t.jsx(JD,{className:"size-4","aria-hidden":"true"}):_t.jsx(tU,{className:"size-4 translate-x-px","aria-hidden":"true"})}),_t.jsxs("button",{type:"button",onClick:()=>t("Project inquiry & source access"),"aria-label":"Contact Matin Nemati",className:"inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-3.5 text-xs font-semibold text-[#0b0b0d] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:px-4",children:[_t.jsx(mM,{className:"size-3.5","aria-hidden":"true"}),_t.jsx("span",{className:"hidden sm:inline",children:"Contact"})]})]})]}),P&&_t.jsxs("div",{"data-panel":!0,role:"region","aria-label":"Shader transition controls",className:"modal-panel-in fixed right-3 top-[calc(max(0.9rem,env(safe-area-inset-top))+3.4rem)] z-40 w-[min(calc(100vw-1.5rem),21rem)] rounded-2xl border border-white/15 bg-[#0e0e12]/88 p-4 text-white shadow-2xl backdrop-blur-xl sm:right-7 sm:top-[4.75rem] lg:right-10",children:[_t.jsxs("div",{className:"flex items-center justify-between pb-3",children:[_t.jsxs("div",{children:[_t.jsx("p",{className:"text-[10px] font-medium uppercase tracking-[0.22em] text-white/55",children:"GLSL Shader Engine"}),_t.jsx("p",{className:"mt-0.5 text-xs text-white/80",children:"Select a transition and preview instantly."})]}),_t.jsx("button",{type:"button",onClick:()=>B(!1),"aria-label":"Close shader controls",className:"inline-flex size-9 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",children:_t.jsx(_M,{className:"size-4","aria-hidden":"true"})})]}),_t.jsx("div",{className:"grid grid-cols-1 gap-1.5",children:fU.map(b=>{const H=x===b.id;return _t.jsxs("button",{type:"button","aria-pressed":H,onClick:()=>St(b.id),className:`flex min-h-10 items-center justify-between rounded-xl border px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${H?"border-white/40 bg-white text-[#0b0b0d]":"border-white/10 bg-white/5 text-white/90 hover:bg-white/12"}`,children:[_t.jsxs("span",{className:"inline-flex items-center gap-2.5 text-xs font-medium",children:[_t.jsx(FS,{id:b.id,className:"size-3.5"}),b.label]}),_t.jsx("span",{className:`text-[10.5px] ${H?"text-[#0b0b0d]/65":"text-white/50"}`,children:b.note})]},b.id)})}),_t.jsxs("div",{className:"mt-3.5 border-t border-white/10 pt-3",children:[_t.jsx("p",{className:"mb-2 text-[10px] font-medium uppercase tracking-[0.22em] text-white/55",children:"Intensity preset"}),_t.jsx("div",{className:"grid grid-cols-4 gap-1.5",children:he.map(b=>{const H=O===b;return _t.jsx("button",{type:"button","aria-pressed":H,onClick:()=>It(b),className:`min-h-9 rounded-lg border text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${H?"border-white bg-white/20 text-white":"border-white/10 bg-white/5 text-white/65 hover:bg-white/12 hover:text-white"}`,children:b},b)})})]})]}),_t.jsx("button",{type:"button",onClick:()=>mt((R.current-1+l.length)%l.length),"aria-label":"Previous slide",className:"absolute left-5 top-1/2 z-20 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/18 bg-black/22 text-white backdrop-blur-md transition-colors hover:bg-black/48 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 md:inline-flex lg:left-8",children:_t.jsx(PS,{className:"size-5","aria-hidden":"true"})}),_t.jsx("button",{type:"button",onClick:()=>mt((R.current+1)%l.length),"aria-label":"Next slide",className:"absolute right-5 top-1/2 z-20 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/18 bg-black/22 text-white backdrop-blur-md transition-colors hover:bg-black/48 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 md:inline-flex lg:right-8",children:_t.jsx(IS,{className:"size-5","aria-hidden":"true"})}),_t.jsx("div",{className:"pointer-events-none absolute inset-x-0 bottom-[7.8rem] z-20 px-5 sm:bottom-[8.2rem] sm:px-8 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:px-24 lg:px-28",children:_t.jsxs("div",{className:"mx-auto max-w-4xl text-left md:text-center",children:[_t.jsxs("div",{className:"mb-2.5 flex items-center gap-3 md:justify-center",children:[_t.jsxs("span",{className:"font-mono text-[11px] tracking-[0.22em] text-white/75",children:[String(h+1).padStart(2,"0")," /"," ",String(l.length).padStart(2,"0")]}),_t.jsx("span",{className:"h-px w-6 bg-white/35","aria-hidden":"true"}),_t.jsx("p",{ref:f,className:"text-[11px] font-medium uppercase tracking-[0.22em] text-white/75",children:Yt.tag})]}),_t.jsx("h1",{ref:s,className:"font-[family-name:var(--font-display)] text-[clamp(2.35rem,7.2vw,5.4rem)] font-medium leading-[1.02] tracking-[-0.02em] text-white [text-shadow:0_12px_40px_rgba(0,0,0,0.4)]"}),_t.jsx("p",{ref:u,className:"mt-3 max-w-[44ch] text-sm leading-relaxed text-white/85 sm:text-base md:mx-auto [text-shadow:0_4px_18px_rgba(0,0,0,0.5)]"}),_t.jsxs("div",{className:"pointer-events-auto mt-5 flex flex-wrap items-center gap-3 md:justify-center",children:[_t.jsxs("button",{type:"button",onClick:()=>t(`${Yt.title} full series`),className:"inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 bg-white/12 px-5 text-xs font-medium tracking-wide text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#0b0b0d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70",children:["Explore study",_t.jsx(jf,{className:"size-3.5","aria-hidden":"true"})]}),_t.jsx("button",{type:"button",onClick:()=>t("Full portfolio archive"),className:"hidden min-h-11 items-center px-2 text-xs font-medium tracking-wide text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 sm:inline-flex",children:"View shader notes"})]})]})}),_t.jsxs("nav",{"aria-label":"Slides",className:"absolute inset-x-0 bottom-0 z-30 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-7 md:pb-6 lg:px-10",children:[_t.jsx("div",{className:"mx-auto hidden max-w-[1440px] grid-cols-6 gap-4 md:grid",children:l.map((b,H)=>{const st=H===h,it=st?`${m}%`:"0%";return _t.jsxs("button",{type:"button",onClick:()=>mt(H),"aria-current":st?"true":void 0,className:"group flex flex-col gap-2 py-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-md",children:[_t.jsx("span",{className:"block h-[2px] w-full overflow-hidden rounded-full bg-white/22",children:_t.jsx("span",{className:"block h-full rounded-full bg-white transition-[width,opacity] duration-100 ease-linear",style:{width:it,opacity:st?1:0}})}),_t.jsxs("span",{className:"flex items-baseline gap-2",children:[_t.jsx("span",{className:`font-mono text-[10px] tracking-[0.16em] ${st?"text-white":"text-white/45 group-hover:text-white/75"}`,children:b.indexLabel}),_t.jsx("span",{className:`truncate text-xs font-medium tracking-tight transition-colors ${st?"text-white":"text-white/55 group-hover:text-white/90"}`,children:b.title})]})]},b.id)})}),_t.jsxs("div",{className:"flex items-center gap-2.5 md:hidden",children:[_t.jsx("button",{type:"button",onClick:()=>mt((R.current-1+l.length)%l.length),"aria-label":"Previous slide",className:"inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-md transition-colors active:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",children:_t.jsx(PS,{className:"size-4","aria-hidden":"true"})}),_t.jsxs("div",{className:"flex min-w-0 flex-1 flex-col gap-2",children:[_t.jsx("div",{className:"grid grid-cols-6 gap-1.5",children:l.map((b,H)=>{const st=H===h;return _t.jsx("button",{type:"button","aria-label":`Show slide ${b.indexLabel}: ${b.title}`,"aria-current":st?"true":void 0,onClick:()=>mt(H),className:"flex h-6 items-center",children:_t.jsx("span",{className:"block h-[2.5px] w-full overflow-hidden rounded-full bg-white/25",children:_t.jsx("span",{className:"block h-full rounded-full bg-white transition-[width] duration-100 ease-linear",style:{width:st?`${m}%`:"0%"}})})},b.id)})}),_t.jsxs("div",{className:"flex items-center justify-between gap-2 px-0.5 text-[11px]",children:[_t.jsxs("span",{className:"truncate font-medium text-white",children:[Yt.indexLabel," · ",Yt.title]}),_t.jsx("span",{className:"shrink-0 text-white/55",children:"Swipe"})]})]}),_t.jsx("button",{type:"button",onClick:()=>mt((R.current+1)%l.length),"aria-label":"Next slide",className:"inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-md transition-colors active:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",children:_t.jsx(IS,{className:"size-4","aria-hidden":"true"})})]}),_t.jsxs("div",{className:"mx-auto mt-2.5 hidden max-w-[1440px] items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-white/50 md:flex",children:[_t.jsxs("p",{children:["Sample project by ",_t.jsx("span",{className:"text-white/80",children:Zn.name})," (",Zn.handle,") · ",Zn.email]}),_t.jsxs("div",{className:"flex items-center gap-4",children:[_t.jsx("a",{href:Zn.telegram,target:"_blank",rel:"noopener noreferrer",className:"transition-colors hover:text-white",children:"Telegram"}),_t.jsx("a",{href:`mailto:${Zn.email}`,className:"transition-colors hover:text-white",children:"Email"}),_t.jsx("a",{href:Zn.linkedin,target:"_blank",rel:"noopener noreferrer",className:"transition-colors hover:text-white",children:"LinkedIn"})]})]})]})]})}var _U=HS();function gU({open:l,contextLabel:t,onClose:i}){const a=pe.useRef(null),s=pe.useRef(null);return pe.useEffect(()=>{if(!l)return;const u=requestAnimationFrame(()=>{var h;return(h=a.current)==null?void 0:h.focus({preventScroll:!0})}),f=h=>{if(h.key==="Escape"){h.preventDefault(),i();return}if(h.key!=="Tab"||!s.current)return;const p=Array.from(s.current.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')),m=p[0],_=p[p.length-1];!m||!_||(h.shiftKey&&document.activeElement===m?(h.preventDefault(),_.focus()):!h.shiftKey&&document.activeElement===_&&(h.preventDefault(),m.focus()))};return document.addEventListener("keydown",f),()=>{cancelAnimationFrame(u),document.removeEventListener("keydown",f)}},[l,i]),l?_U.createPortal(_t.jsxs("div",{ref:s,role:"dialog","aria-modal":"true","aria-labelledby":"sample-notice-title",className:"fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-6",children:[_t.jsx("div",{"aria-hidden":"true",onClick:i,className:"absolute inset-0 bg-black/65 backdrop-blur-md"}),_t.jsxs("div",{className:"modal-panel-in relative z-10 w-full max-w-md rounded-t-3xl border border-white/15 bg-[#111115]/95 p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-[#f5f3ef] shadow-2xl backdrop-blur-xl sm:rounded-2xl sm:p-7",children:[_t.jsx("button",{ref:a,type:"button",onClick:i,"aria-label":"Close notice",className:"absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",children:_t.jsx(_M,{className:"size-4","aria-hidden":"true"})}),_t.jsxs("div",{className:"flex items-center gap-3.5 pr-10",children:[_t.jsx("img",{src:Zn.avatar,alt:Zn.name,className:"size-12 rounded-full border border-white/20 object-cover object-top"}),_t.jsxs("div",{children:[_t.jsx("p",{className:"text-[11px] font-medium uppercase tracking-[0.22em] text-white/55",children:"Sample project"}),_t.jsx("h2",{id:"sample-notice-title",className:"mt-0.5 font-[family-name:var(--font-display)] text-xl font-medium tracking-tight",children:Zn.name})]})]}),_t.jsxs("p",{className:"mt-5 text-sm leading-relaxed text-white/90",children:["You are viewing a sample project created by"," ",_t.jsx("span",{className:"font-medium text-white",children:Zn.name}),t?_t.jsxs(_t.Fragment,{children:[" ","— ",_t.jsx("span",{className:"text-white/65",children:t})," has no external destination in this preview."]}):"."]}),_t.jsx("p",{className:"mt-2.5 text-[13px] leading-relaxed text-white/60",children:"For the full interactive WebGL build, source access, or a custom commission, reach out directly through any channel below."}),_t.jsxs("div",{className:"mt-6 flex flex-col gap-2.5",children:[_t.jsxs("a",{href:Zn.telegram,target:"_blank",rel:"noopener noreferrer",className:"flex min-h-11 items-center justify-between rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-[#0c0c0f] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111115]",children:[_t.jsxs("span",{className:"inline-flex items-center gap-2.5",children:[_t.jsx(nU,{className:"size-4","aria-hidden":"true"}),"Telegram · t.me/MatNemati"]}),_t.jsx(jf,{className:"size-4 opacity-70","aria-hidden":"true"})]}),_t.jsxs("a",{href:`mailto:${Zn.email}`,className:"flex min-h-11 items-center justify-between rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",children:[_t.jsxs("span",{className:"inline-flex items-center gap-2.5",children:[_t.jsx(mM,{className:"size-4 text-white/65","aria-hidden":"true"}),Zn.email]}),_t.jsx(jf,{className:"size-4 text-white/55","aria-hidden":"true"})]}),_t.jsxs("a",{href:Zn.linkedin,target:"_blank",rel:"noopener noreferrer",className:"flex min-h-11 items-center justify-between rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",children:[_t.jsxs("span",{className:"inline-flex items-center gap-2.5",children:[_t.jsx("span",{className:"inline-flex size-4 items-center justify-center rounded-[3px] border border-current text-[9px] font-bold leading-none text-white/70",children:"in"}),"LinkedIn · /in/MatNemati"]}),_t.jsx(jf,{className:"size-4 text-white/55","aria-hidden":"true"})]})]})]})]}),document.body):null}function vU(){const[l,t]=pe.useState({open:!1}),i=pe.useCallback(a=>{t({open:!0,label:a})},[]);return _t.jsxs(_t.Fragment,{children:[_t.jsx(mU,{onOpenNotice:i}),_t.jsx(gU,{open:l.open,contextLabel:l.label,onClose:()=>t({open:!1})})]})}rb.createRoot(document.getElementById("root")).render(_t.jsx(pe.StrictMode,{children:_t.jsx(vU,{})}));
