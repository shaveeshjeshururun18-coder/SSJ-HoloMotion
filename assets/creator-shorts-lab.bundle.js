var DT=Object.create;var W_=Object.defineProperty;var LT=Object.getOwnPropertyDescriptor;var UT=Object.getOwnPropertyNames;var OT=Object.getPrototypeOf,IT=Object.prototype.hasOwnProperty;var la=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var PT=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of UT(t))!IT.call(e,s)&&s!==n&&W_(e,s,{get:()=>t[s],enumerable:!(i=LT(t,s))||i.enumerable});return e};var Tl=(e,t,n)=>(n=e!=null?DT(OT(e)):{},PT(t||!e||!e.__esModule?W_(n,"default",{value:e,enumerable:!0}):n,e));var sv=la(kt=>{"use strict";var xp=Symbol.for("react.transitional.element"),BT=Symbol.for("react.portal"),zT=Symbol.for("react.fragment"),FT=Symbol.for("react.strict_mode"),HT=Symbol.for("react.profiler"),GT=Symbol.for("react.consumer"),VT=Symbol.for("react.context"),kT=Symbol.for("react.forward_ref"),XT=Symbol.for("react.suspense"),WT=Symbol.for("react.memo"),K_=Symbol.for("react.lazy"),qT=Symbol.for("react.activity"),YT=Symbol.for("react.view_transition"),q_=Symbol.iterator;function ZT(e){return e===null||typeof e!="object"?null:(e=q_&&e[q_]||e["@@iterator"],typeof e=="function"?e:null)}var Q_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},j_=Object.assign,$_={};function Vr(e,t,n){this.props=e,this.context=t,this.refs=$_,this.updater=n||Q_}Vr.prototype.isReactComponent={};Vr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Vr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function tv(){}tv.prototype=Vr.prototype;function Sp(e,t,n){this.props=e,this.context=t,this.refs=$_,this.updater=n||Q_}var Mp=Sp.prototype=new tv;Mp.constructor=Sp;j_(Mp,Vr.prototype);Mp.isPureReactComponent=!0;var Y_=Array.isArray;function yp(){}var Ue={H:null,A:null,T:null,S:null},ev=Object.prototype.hasOwnProperty;function bp(e,t,n){var i=n.ref;return{$$typeof:xp,type:e,key:t,ref:i!==void 0?i:null,props:n}}function JT(e,t){return bp(e.type,t,e.props)}function Tp(e){return typeof e=="object"&&e!==null&&e.$$typeof===xp}function KT(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Z_=/\/+/g;function vp(e,t){return typeof e=="object"&&e!==null&&e.key!=null?KT(""+e.key):t.toString(36)}function QT(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(yp,yp):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Gr(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case xp:case BT:r=!0;break;case K_:return r=e._init,Gr(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+vp(e,0):i,Y_(s)?(n="",r!=null&&(n=r.replace(Z_,"$&/")+"/"),Gr(s,t,n,"",function(c){return c})):s!=null&&(Tp(s)&&(s=JT(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(Z_,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(Y_(e))for(var l=0;l<e.length;l++)i=e[l],a=o+vp(i,l),r+=Gr(i,t,n,a,s);else if(l=ZT(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+vp(i,l++),r+=Gr(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return Gr(QT(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function Nu(e,t,n){if(e==null)return e;var i=[],s=0;return Gr(e,i,"","",function(a){return t.call(n,a,s++)}),i}function jT(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var J_=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function nv(e){var t=Ue.T,n={};n.types=t!==null?t.types:null,Ue.T=n;try{var i=e(),s=Ue.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(yp,J_)}catch(a){J_(a)}finally{t!==null&&n.types!==null&&(t.types=n.types),Ue.T=t}}function iv(e){var t=Ue.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else nv(iv.bind(null,e))}var $T={map:Nu,forEach:function(e,t,n){Nu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Nu(e,function(){t++}),t},toArray:function(e){return Nu(e,function(t){return t})||[]},only:function(e){if(!Tp(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};kt.Activity=qT;kt.Children=$T;kt.Component=Vr;kt.Fragment=zT;kt.Profiler=HT;kt.PureComponent=Sp;kt.StrictMode=FT;kt.Suspense=XT;kt.ViewTransition=YT;kt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ue;kt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ue.H.useMemoCache(e)}};kt.addTransitionType=iv;kt.cache=function(e){return function(){return e.apply(null,arguments)}};kt.cacheSignal=function(){return null};kt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=j_({},e.props),s=e.key;if(t!=null)for(a in t.key!==void 0&&(s=""+t.key),t)!ev.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(i[a]=t[a]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var r=Array(a),o=0;o<a;o++)r[o]=arguments[o+2];i.children=r}return bp(e.type,s,i)};kt.createContext=function(e){return e={$$typeof:VT,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:GT,_context:e},e};kt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)ev.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return bp(e,a,s)};kt.createRef=function(){return{current:null}};kt.forwardRef=function(e){return{$$typeof:kT,render:e}};kt.isValidElement=Tp;kt.lazy=function(e){return{$$typeof:K_,_payload:{_status:-1,_result:e},_init:jT}};kt.memo=function(e,t){return{$$typeof:WT,type:e,compare:t===void 0?null:t}};kt.startTransition=nv;kt.unstable_useCacheRefresh=function(){return Ue.H.useCacheRefresh()};kt.use=function(e){return Ue.H.use(e)};kt.useActionState=function(e,t,n){return Ue.H.useActionState(e,t,n)};kt.useCallback=function(e,t){return Ue.H.useCallback(e,t)};kt.useContext=function(e){return Ue.H.useContext(e)};kt.useDebugValue=function(){};kt.useDeferredValue=function(e,t){return Ue.H.useDeferredValue(e,t)};kt.useEffect=function(e,t){return Ue.H.useEffect(e,t)};kt.useEffectEvent=function(e){return Ue.H.useEffectEvent(e)};kt.useId=function(){return Ue.H.useId()};kt.useImperativeHandle=function(e,t,n){return Ue.H.useImperativeHandle(e,t,n)};kt.useInsertionEffect=function(e,t){return Ue.H.useInsertionEffect(e,t)};kt.useLayoutEffect=function(e,t){return Ue.H.useLayoutEffect(e,t)};kt.useMemo=function(e,t){return Ue.H.useMemo(e,t)};kt.useOptimistic=function(e,t){return Ue.H.useOptimistic(e,t)};kt.useReducer=function(e,t,n){return Ue.H.useReducer(e,t,n)};kt.useRef=function(e){return Ue.H.useRef(e)};kt.useState=function(e){return Ue.H.useState(e)};kt.useSyncExternalStore=function(e,t,n){return Ue.H.useSyncExternalStore(e,t,n)};kt.useTransition=function(){return Ue.H.useTransition()};kt.version="19.3.1"});var nr=la((lL,av)=>{"use strict";av.exports=sv()});var mv=la(He=>{"use strict";function Cp(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<Du(s,t))e[i]=t,e[n]=s,n=i;else break t}}function es(e){return e.length===0?null:e[0]}function Uu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>Du(o,n))l<s&&0>Du(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>Du(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function Du(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}He.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(rv=performance,He.unstable_now=function(){return rv.now()}):(Ep=Date,ov=Ep.now(),He.unstable_now=function(){return Ep.now()-ov});var rv,Ep,ov,Ds=[],ca=[],tE=1,Ai=null,In=3,Rp=!1,El=!1,Al=!1,Np=!1,uv=typeof setTimeout=="function"?setTimeout:null,hv=typeof clearTimeout=="function"?clearTimeout:null,lv=typeof setImmediate<"u"?setImmediate:null;function Lu(e){for(var t=es(ca);t!==null;){if(t.callback===null)Uu(ca);else if(t.startTime<=e)Uu(ca),t.sortIndex=t.expirationTime,Cp(Ds,t);else break;t=es(ca)}}function Dp(e){if(Al=!1,Lu(e),!El)if(es(Ds)!==null)El=!0,Xr||(Xr=!0,kr());else{var t=es(ca);t!==null&&Lp(Dp,t.startTime-e)}}var Xr=!1,wl=-1,fv=5,dv=-1;function pv(){return Np?!0:!(He.unstable_now()-dv<fv)}function Ap(){if(Np=!1,Xr){var e=He.unstable_now();dv=e;var t=!0;try{t:{El=!1,Al&&(Al=!1,hv(wl),wl=-1),Rp=!0;var n=In;try{e:{for(Lu(e),Ai=es(Ds);Ai!==null&&!(Ai.expirationTime>e&&pv());){var i=Ai.callback;if(typeof i=="function"){Ai.callback=null,In=Ai.priorityLevel;var s=i(Ai.expirationTime<=e);if(e=He.unstable_now(),typeof s=="function"){Ai.callback=s,Lu(e),t=!0;break e}Ai===es(Ds)&&Uu(Ds),Lu(e)}else Uu(Ds);Ai=es(Ds)}if(Ai!==null)t=!0;else{var a=es(ca);a!==null&&Lp(Dp,a.startTime-e),t=!1}}break t}finally{Ai=null,In=n,Rp=!1}t=void 0}}finally{t?kr():Xr=!1}}}var kr;typeof lv=="function"?kr=function(){lv(Ap)}:typeof MessageChannel<"u"?(wp=new MessageChannel,cv=wp.port2,wp.port1.onmessage=Ap,kr=function(){cv.postMessage(null)}):kr=function(){uv(Ap,0)};var wp,cv;function Lp(e,t){wl=uv(function(){e(He.unstable_now())},t)}He.unstable_IdlePriority=5;He.unstable_ImmediatePriority=1;He.unstable_LowPriority=4;He.unstable_NormalPriority=3;He.unstable_Profiling=null;He.unstable_UserBlockingPriority=2;He.unstable_cancelCallback=function(e){e.callback=null};He.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):fv=0<e?Math.floor(1e3/e):5};He.unstable_getCurrentPriorityLevel=function(){return In};He.unstable_next=function(e){switch(In){case 1:case 2:case 3:var t=3;break;default:t=In}var n=In;In=t;try{return e()}finally{In=n}};He.unstable_requestPaint=function(){Np=!0};He.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=In;In=e;try{return t()}finally{In=n}};He.unstable_scheduleCallback=function(e,t,n){var i=He.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:tE++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,Cp(ca,e),es(Ds)===null&&e===es(ca)&&(Al?(hv(wl),wl=-1):Al=!0,Lp(Dp,n-i))):(e.sortIndex=s,Cp(Ds,e),El||Rp||(El=!0,Xr||(Xr=!0,kr()))),e};He.unstable_shouldYield=pv;He.unstable_wrapCallback=function(e){var t=In;return function(){var n=In;In=t;try{return e.apply(this,arguments)}finally{In=n}}}});var _v=la((uL,gv)=>{"use strict";gv.exports=mv()});var xv=la(Pn=>{"use strict";var eE=nr();function yv(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ua(){}var qn={d:{f:ua,r:function(){throw Error(yv(522))},D:ua,C:ua,L:ua,m:ua,X:ua,S:ua,M:ua},p:0,findDOMNode:null},nE=Symbol.for("react.portal"),iE=Symbol.for("react.recoverable"),vv=Symbol.for("react.optimistic_key");function sE(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:nE,key:i==null?null:i===vv?vv:""+i,children:e,containerInfo:t,implementation:n}}var Cl=eE.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Ou(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Pn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=qn;Pn.browser=function(e){return{$$typeof:iE,_reason:e}};Pn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(yv(299));return sE(e,t,null,n)};Pn.flushSync=function(e){var t=Cl.T,n=qn.p;try{if(Cl.T=null,qn.p=2,e)return e()}finally{Cl.T=t,qn.p=n,qn.d.f()}};Pn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,qn.d.C(e,t))};Pn.prefetchDNS=function(e){typeof e=="string"&&qn.d.D(e)};Pn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=Ou(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?qn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&qn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Pn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Ou(t.as,t.crossOrigin);qn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&qn.d.M(e)};Pn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=Ou(n,t.crossOrigin);qn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Pn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Ou(t.as,t.crossOrigin);qn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else qn.d.m(e)};Pn.requestFormReset=function(e){qn.d.r(e)};Pn.unstable_batchedUpdates=function(e,t){return e(t)};Pn.useFormState=function(e,t,n){return Cl.H.useFormState(e,t,n)};Pn.useFormStatus=function(){return Cl.H.useHostTransitionStatus()};Pn.version="19.3.1"});var bv=la((fL,Mv)=>{"use strict";function Sv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Sv)}catch(e){console.error(e)}}Sv(),Mv.exports=xv()});var cb=la(gf=>{"use strict";var pn=_v(),lx=nr(),aE=bv();function et(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function cx(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function mc(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function ux(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function hx(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Tv(e){if(mc(e)!==e)throw Error(et(188))}function rE(e){var t=e.alternate;if(!t){if(t=mc(e),t===null)throw Error(et(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return Tv(s),e;if(a===i)return Tv(s),t;a=a.sibling}throw Error(et(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(et(189))}}if(n.alternate!==i)throw Error(et(190))}if(n.tag!==3)throw Error(et(188));return n.stateNode.current===n?e:t}function fx(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=fx(e),t!==null)return t;e=e.sibling}return null}function ri(e,t,n,i,s,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,s,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&ri(e.child,t,n,i,s,a))return!0;e=e.sibling}return!1}function br(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Ev(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function dx(e){var t=[null,null],n=br(e);return n===null||px(t,e,n.child,{foundSelf:!1}),t}function px(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&px(e,t,n.child,i))return!0;n=n.sibling}return!1}function dn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(et(559))}}var Qr=null,um=null;function oE(e,t,n){return e===n?!0:e===t?(Qr=e,!0):!1}function lE(e,t,n){return e===n?(um=e,!1):e===t?(um!==null&&(Qr=e),!0):!1}function Av(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function hm(e,t,n){for(var i=0,s=e;s;s=n(s))i++;s=0;for(var a=t;a;a=n(a))s++;for(;0<i-s;)e=n(e),i--;for(;0<s-i;)t=n(t),s--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Re=Object.assign,cE=Symbol.for("react.element"),Iu=Symbol.for("react.transitional.element"),Il=Symbol.for("react.portal"),jr=Symbol.for("react.fragment"),mx=Symbol.for("react.strict_mode"),fm=Symbol.for("react.profiler"),gx=Symbol.for("react.consumer"),os=Symbol.for("react.context"),S0=Symbol.for("react.forward_ref"),dm=Symbol.for("react.suspense"),pm=Symbol.for("react.suspense_list"),M0=Symbol.for("react.memo"),pa=Symbol.for("react.lazy"),mm=Symbol.for("react.activity"),uE=Symbol.for("react.legacy_hidden"),hE=Symbol.for("react.memo_cache_sentinel"),gm=Symbol.for("react.view_transition"),fE=Symbol.for("react.recoverable"),wv=Symbol.iterator;function Rl(e){return e===null||typeof e!="object"?null:(e=wv&&e[wv]||e["@@iterator"],typeof e=="function"?e:null)}var dE=Symbol.for("react.client.reference");function _m(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===dE?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case jr:return"Fragment";case fm:return"Profiler";case mx:return"StrictMode";case dm:return"Suspense";case pm:return"SuspenseList";case mm:return"Activity";case gm:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Il:return"Portal";case os:return e.displayName||"Context";case gx:return(e._context.displayName||"Context")+".Consumer";case S0:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case M0:return t=e.displayName||null,t!==null?t:_m(e.type)||"Memo";case pa:t=e._payload,e=e._init;try{return _m(e(t))}catch{}}return null}var Pl=Array.isArray,Bt=lx.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,me=aE.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ur={pending:!1,data:null,method:null,action:null},vm=[],$r=-1;function ps(e){return{current:e}}function Cn(e){0>$r||(e.current=vm[$r],vm[$r]=null,$r--)}function Pe(e,t){$r++,vm[$r]=e.current,e.current=t}var hs=ps(null),$l=ps(null),ba=ps(null),Sh=ps(null);function Mh(e,t){switch(Pe(ba,t),Pe($l,e),Pe(hs,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Gy(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Gy(t),e=zM(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Cn(hs),Pe(hs,e)}function xo(){Cn(hs),Cn($l),Cn(ba)}function ym(e){var t=e.memoizedState;t!==null&&(No._currentValue=t.memoizedState,Pe(Sh,e)),t=hs.current;var n=zM(t,e.type);t!==n&&(Pe($l,e),Pe(hs,n))}function bh(e){$l.current===e&&(Cn(hs),Cn($l)),Sh.current===e&&(Cn(Sh),No._currentValue=ur)}var Up,Cv;function fa(e){if(Up===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Up=t&&t[1]||"",Cv=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Up+e+Cv}var Op=!1;function Ip(e,t){if(!e||Op)return"";Op=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(m){var u=m}Reflect.construct(e,[],p)}else{try{p.call()}catch(m){u=m}p=!1;try{var f=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(f!==void 0?Object.defineProperty(e.prototype,"props",f):delete e.prototype.props)}}}else{try{throw Error()}catch(m){u=m}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(m){if(m&&u&&typeof m.stack=="string")return[m.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var d=`
`+l[i].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=i&&0<=s);break}}}finally{Op=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?fa(n):""}function pE(e,t){switch(e.tag){case 26:case 27:case 5:return fa(e.type);case 16:return fa("Lazy");case 13:return e.child!==t&&t!==null?fa("Suspense Fallback"):fa("Suspense");case 19:return fa("SuspenseList");case 0:case 15:return Ip(e.type,!1);case 11:return Ip(e.type.render,!1);case 1:return Ip(e.type,!0);case 31:return fa("Activity");case 30:return fa("ViewTransition");default:return""}}function Rv(e){try{var t="",n=null;do t+=pE(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var xm=Object.prototype.hasOwnProperty,b0=pn.unstable_scheduleCallback,Pp=pn.unstable_cancelCallback,mE=pn.unstable_shouldYield,gE=pn.unstable_requestPaint,mi=pn.unstable_now,_E=pn.unstable_getCurrentPriorityLevel,_x=pn.unstable_ImmediatePriority,vx=pn.unstable_UserBlockingPriority,Th=pn.unstable_NormalPriority,vE=pn.unstable_LowPriority,yx=pn.unstable_IdlePriority,yE=pn.log,xE=pn.unstable_setDisableYieldValue,gc=null,gi=null;function _a(e){if(typeof yE=="function"&&xE(e),gi&&typeof gi.setStrictMode=="function")try{gi.setStrictMode(gc,e)}catch{}}var _i=Math.clz32?Math.clz32:bE,SE=Math.log,ME=Math.LN2;function bE(e){return e>>>=0,e===0?32:31-(SE(e)/ME|0)|0}var Pu=256,Bu=262144,zu=4194304;function ar(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Kh(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=ar(i):(r&=o,r!==0?s=ar(r):n||(n=o&~e,n!==0&&(s=ar(n))))):(o=i&~a,o!==0?s=ar(o):r!==0?s=ar(r):n||(n=i&~e,n!==0&&(s=ar(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function _c(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function xx(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-_i(n),s=1<<i;t|=e[i],n&=~s}return t}function TE(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Sx(){var e=zu;return zu<<=1,(zu&62914560)===0&&(zu=4194304),e}function Bp(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function vc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function EE(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var d=31-_i(n),p=1<<d;o[d]=0,l[d]=-1;var u=c[d];if(u!==null)for(c[d]=null,d=0;d<u.length;d++){var f=u[d];f!==null&&(f.lane&=-536870913)}n&=~p}i!==0&&Mx(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function Mx(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-_i(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function bx(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-_i(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function Tx(e,t){var n=t&-t;return n=(n&42)!==0?1:T0(n),(n&(e.suspendedLanes|t))!==0?0:n}function T0(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function E0(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Ex(){var e=me.p;return e!==0?e:(e=window.event,e===void 0?32:rb(e.type))}function Nv(e,t){var n=me.p;try{return me.p=e,t()}finally{me.p=n}}var Xs=Math.random().toString(36).slice(2),An="__reactFiber$"+Xs,oi="__reactProps$"+Xs,Uo="__reactContainer$"+Xs,Dv="__reactEvents$"+Xs,AE="__reactListeners$"+Xs,wE="__reactHandles$"+Xs,Lv="__reactResources$"+Xs,yc="__reactMarker$"+Xs,Eh="__reactLoad$"+Xs;function Qh(e){delete e[An],delete e[oi],delete e[AE],delete e[wE]}function lr(e){var t;if(t=e[An])return t;for(var n=e.parentNode;n;){if(t=n[Uo]||n[An]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Jy(e);e!==null;){if(n=e[An])return n;e=Jy(e)}return t}e=n,n=e.parentNode}return null}function Oo(e){if(e=e[An]||e[Uo]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Bl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(et(33))}function co(e){var t=e[Lv];return t||(t=e[Lv]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function xn(e){e[yc]=!0}function Ax(e){e[Eh]=void 0}var wx=new Set,Cx={};function Tr(e,t){So(e,t),So(e+"Capture",t)}function So(e,t){for(Cx[e]=t,e=0;e<t.length;e++)wx.add(t[e])}var CE=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Uv={},Ov={};function RE(e){return xm.call(Ov,e)?!0:xm.call(Uv,e)?!1:CE.test(e)?Ov[e]=!0:(Uv[e]=!0,!1)}var he=!1;function Iv(){var e=he;return he=!1,e}function nh(e,t,n){if(RE(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Fu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Ls(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function hi(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Rx(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function NE(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,a=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Sm(e){if(!e._valueTracker){var t=Rx(e)?"checked":"value";e._valueTracker=NE(e,t,""+e[t])}}function Nx(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=Rx(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var DE=/[\n"\\]/g;function Di(e){return e.replace(DE,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Mm(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+hi(t)):e.value!==""+hi(t)&&(e.value=""+hi(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?zp(e,hi(e.value)):zp(e,hi(t)):n!=null?zp(e,hi(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+hi(o):e.removeAttribute("name")}function Dx(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){Sm(e);return}n=n!=null?""+hi(n):"",t=t!=null?""+hi(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),Sm(e)}function zp(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function uo(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+hi(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function Lx(e,t,n){if(t!=null&&(t=""+hi(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+hi(n):""}function Ux(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(et(92));if(Pl(i)){if(1<i.length)throw Error(et(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=hi(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),Sm(e)}function Mo(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var LE=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Pv(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||LE.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Ox(e,t,n){if(t!=null&&typeof t!="object")throw Error(et(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",he=!0);for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&(Pv(e,s,i),he=!0)}else for(var a in t)t.hasOwnProperty(a)&&Pv(e,a,t[a])}function A0(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var UE=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),OE=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ih(e){return OE.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ls(){}var bm=null;function w0(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var to=null,ho=null;function Bv(e){var t=Oo(e);if(t&&(e=t.stateNode)){var n=e[oi]||null;t:switch(e=t.stateNode,t.type){case"input":if(Mm(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Di(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[oi]||null;if(!s)throw Error(et(90));Mm(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&Nx(i)}break t;case"textarea":Lx(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&uo(e,!!n.multiple,t,!1)}}}var Fp=!1;function Ix(e,t,n){if(Fp)return e(t,n);Fp=!0;try{var i=e(t);return i}finally{if(Fp=!1,(to!==null||ho!==null)&&(ff(),to&&(t=to,e=ho,ho=to=null,Bv(t),e)))for(t=0;t<e.length;t++)Bv(e[t])}}function tc(e,t){var n=e.stateNode;if(n===null)return null;var i=n[oi]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(et(231,t,typeof n));return n}var zs=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Tm=!1;if(zs)try{Wr={},Object.defineProperty(Wr,"passive",{get:function(){Tm=!0}}),window.addEventListener("test",Wr,Wr),window.removeEventListener("test",Wr,Wr)}catch{Tm=!1}var Wr,va=null,C0=null,sh=null;function Px(){if(sh)return sh;var e,t=C0,n=t.length,i,s="value"in va?va.value:va.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return sh=s.slice(e,1<i?1-i:void 0)}function ah(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Hu(){return!0}function zv(){return!1}function Kn(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Hu:zv,this.isPropagationStopped=zv,this}return Re(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Hu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Hu)},persist:function(){},isPersistent:Hu}),t}var za={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jh=Kn(za),xc=Re({},za,{view:0,detail:0}),IE=Kn(xc),Hp,Gp,Nl,$h=Re({},xc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:R0,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Nl&&(Nl&&e.type==="mousemove"?(Hp=e.screenX-Nl.screenX,Gp=e.screenY-Nl.screenY):Gp=Hp=0,Nl=e),Hp)},movementY:function(e){return"movementY"in e?e.movementY:Gp}}),Fv=Kn($h),PE=Re({},$h,{dataTransfer:0}),BE=Kn(PE),zE=Re({},xc,{relatedTarget:0}),Vp=Kn(zE),FE=Re({},za,{animationName:0,elapsedTime:0,pseudoElement:0}),HE=Kn(FE),GE=Re({},za,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),VE=Kn(GE),kE=Re({},za,{data:0}),Hv=Kn(kE),XE={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},WE={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},qE={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function YE(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=qE[e])?!!t[e]:!1}function R0(){return YE}var ZE=Re({},xc,{key:function(e){if(e.key){var t=XE[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ah(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?WE[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:R0,charCode:function(e){return e.type==="keypress"?ah(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ah(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),JE=Kn(ZE),KE=Re({},$h,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Gv=Kn(KE),QE=Re({},za,{submitter:0}),jE=Kn(QE),$E=Re({},xc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:R0}),tA=Kn($E),eA=Re({},za,{propertyName:0,elapsedTime:0,pseudoElement:0}),nA=Kn(eA),iA=Re({},$h,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),sA=Kn(iA),aA=Re({},za,{newState:0,oldState:0,source:0}),rA=Kn(aA),oA=[9,13,27,32],N0=zs&&"CompositionEvent"in window,Hl=null;zs&&"documentMode"in document&&(Hl=document.documentMode);var lA=zs&&"TextEvent"in window&&!Hl,Bx=zs&&(!N0||Hl&&8<Hl&&11>=Hl),Vv=" ",kv=!1;function zx(e,t){switch(e){case"keyup":return oA.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Fx(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var eo=!1;function cA(e,t){switch(e){case"compositionend":return Fx(t);case"keypress":return t.which!==32?null:(kv=!0,Vv);case"textInput":return e=t.data,e===Vv&&kv?null:e;default:return null}}function uA(e,t){if(eo)return e==="compositionend"||!N0&&zx(e,t)?(e=Px(),sh=C0=va=null,eo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Bx&&t.locale!=="ko"?null:t.data;default:return null}}var hA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Xv(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!hA[e.type]:t==="textarea"}function Hx(e,t,n,i){to?ho?ho.push(i):ho=[i]:to=i,t=Yh(t,"onChange"),0<t.length&&(n=new jh("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Gl=null,ec=null;function fA(e){IM(e,0)}function tf(e){var t=Bl(e);if(Nx(t))return e}function Wv(e,t){if(e==="change")return t}var Gx=!1;zs&&(zs?(Vu="oninput"in document,Vu||(kp=document.createElement("div"),kp.setAttribute("oninput","return;"),Vu=typeof kp.oninput=="function"),Gu=Vu):Gu=!1,Gx=Gu&&(!document.documentMode||9<document.documentMode));var Gu,Vu,kp;function qv(){Gl&&(Gl.detachEvent("onpropertychange",Vx),ec=Gl=null)}function Vx(e){if(e.propertyName==="value"&&tf(ec)){var t=[];Hx(t,ec,e,w0(e)),Ix(fA,t)}}function dA(e,t,n){e==="focusin"?(qv(),Gl=t,ec=n,Gl.attachEvent("onpropertychange",Vx)):e==="focusout"&&qv()}function pA(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return tf(ec)}function mA(e,t){if(e==="click")return tf(t)}function gA(e,t){if(e==="input"||e==="change")return tf(t)}function _A(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var yi=typeof Object.is=="function"?Object.is:_A;function nc(e,t){if(yi(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!xm.call(t,s)||!yi(e[s],t[s]))return!1}return!0}function Em(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Yv(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Zv(e,t){var n=Yv(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=Yv(n)}}function kx(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?kx(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Xx(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Em(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Em(e.document)}return t}function D0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var vA=zs&&"documentMode"in document&&11>=document.documentMode,no=null,Am=null,Vl=null,wm=!1;function Jv(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;wm||no==null||no!==Em(i)||(i=no,"selectionStart"in i&&D0(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Vl&&nc(Vl,i)||(Vl=i,i=Yh(Am,"onSelect"),0<i.length&&(t=new jh("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=no)))}function ir(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var io={animationend:ir("Animation","AnimationEnd"),animationiteration:ir("Animation","AnimationIteration"),animationstart:ir("Animation","AnimationStart"),transitionrun:ir("Transition","TransitionRun"),transitionstart:ir("Transition","TransitionStart"),transitioncancel:ir("Transition","TransitionCancel"),transitionend:ir("Transition","TransitionEnd")},Xp={},Wx={};zs&&(Wx=document.createElement("div").style,"AnimationEvent"in window||(delete io.animationend.animation,delete io.animationiteration.animation,delete io.animationstart.animation),"TransitionEvent"in window||delete io.transitionend.transition);function Er(e){if(Xp[e])return Xp[e];if(!io[e])return e;var t=io[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Wx)return Xp[e]=t[n];return e}var qx=Er("animationend"),Yx=Er("animationiteration"),Zx=Er("animationstart"),yA=Er("transitionrun"),xA=Er("transitionstart"),SA=Er("transitioncancel"),Jx=Er("transitionend"),Kx=new Map,Cm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Cm.push("scrollEnd");function Wi(e,t){Kx.set(e,t),Tr(t,[e])}var MA=0;function Fs(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Xi.identifierPrefix;var n=MA++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Kv(e){if(e==null||typeof e=="string")return e;var t=null,n=yo;if(n!==null)for(var i=0;i<n.length;i++){var s=e[n[i]];if(s!=null){if(s==="none")return"none";t=t==null?s:t+(" "+s)}}return t??e.default}function Ws(e,t){return e=Kv(e),t=Kv(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Ah=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ci=[],so=0,L0=0;function ef(){for(var e=so,t=L0=so=0;t<e;){var n=Ci[t];Ci[t++]=null;var i=Ci[t];Ci[t++]=null;var s=Ci[t];Ci[t++]=null;var a=Ci[t];if(Ci[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&Qx(n,s,a)}}function nf(e,t,n,i){Ci[so++]=e,Ci[so++]=t,Ci[so++]=n,Ci[so++]=i,L0|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function U0(e,t,n,i){return nf(e,t,n,i),wh(e)}function Ar(e,t){return nf(e,null,null,t),wh(e)}function Qx(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-_i(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function wh(e){if(50<jl)throw jl=0,mh=null,Error(et(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ao={};function bA(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function si(e,t,n,i){return new bA(e,t,n,i)}function O0(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ps(e,t){var n=e.alternate;return n===null?(n=si(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function jx(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function rh(e,t,n,i,s,a){var r=0;if(i=e,typeof i=="function")O0(i)&&(r=1);else if(typeof i=="string")r=Jw(e,n,hs.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case mm:return e=si(31,n,t,s),e.elementType=mm,e.lanes=a,e;case jr:return hr(n.children,s,a,t);case mx:r=8,s|=24;break;case fm:return e=si(12,n,t,s|2),e.elementType=fm,e.lanes=a,e;case dm:return e=si(13,n,t,s),e.elementType=dm,e.lanes=a,e;case pm:return e=si(19,n,t,s),e.elementType=pm,e.lanes=a,e;case uE:case gm:return e=s|32,e=si(30,n,t,e),e.elementType=gm,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case os:r=10;break t;case gx:r=9;break t;case S0:r=11;break t;case M0:r=14;break t;case pa:r=16,i=null;break t}r=29,n=Error(et(130,e===null?"null":typeof e,"")),i=null}return t=si(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function hr(e,t,n,i){return e=si(7,e,i,t),e.lanes=n,e}function Wp(e,t,n){return e=si(6,e,null,t),e.lanes=n,e}function $x(e){var t=si(18,null,null,0);return t.stateNode=e,t}function qp(e,t,n){return t=si(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Qv=new WeakMap;function Li(e,t){if(typeof e=="object"&&e!==null){var n=Qv.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Rv(t)},Qv.set(e,t),t)}return{value:e,source:t,stack:Rv(t)}}var ro=[],oo=0,Ch=null,ic=0,Ri=[],Ni=0,Ua=null,cs=1,us="";function Os(e,t){ro[oo++]=ic,ro[oo++]=Ch,Ch=e,ic=t}function tS(e,t,n){Ri[Ni++]=cs,Ri[Ni++]=us,Ri[Ni++]=Ua,Ua=e;var i=cs;e=us;var s=32-_i(i)-1;i&=~(1<<s),n+=1;var a=32-_i(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,cs=1<<32-_i(t)+s|n<<s|i,us=a+e}else cs=1<<a|n<<s|i,us=e}function sf(e){e.return!==null&&(Os(e,1),tS(e,1,0))}function I0(e){for(;e===Ch;)Ch=ro[--oo],ro[oo]=null,ic=ro[--oo],ro[oo]=null;for(;e===Ua;)Ua=Ri[--Ni],Ri[Ni]=null,us=Ri[--Ni],Ri[Ni]=null,cs=Ri[--Ni],Ri[Ni]=null}function eS(e,t){Ri[Ni++]=cs,Ri[Ni++]=us,Ri[Ni++]=Ua,cs=t.id,us=t.overflow,Ua=e}var Sn=null,Ie=null,Kt=!1,Ta=null,Ui=!1,Rm=Error(et(519));function Oa(e){var t=Error(et(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw sc(Li(t,e)),Rm}function jv(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[An]=e,t[oi]=i,n){case"dialog":$t("cancel",t),$t("close",t);break;case"iframe":case"object":case"embed":$t("load",t);break;case"video":case"audio":for(n=0;n<lc.length;n++)$t(lc[n],t);break;case"source":$t("error",t);break;case"img":case"image":case"link":$t("error",t),$t("load",t);break;case"details":$t("toggle",t);break;case"input":$t("invalid",t),Dx(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":$t("invalid",t);break;case"textarea":$t("invalid",t),Ux(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||BM(t.textContent,n)?(i.popover!=null&&($t("beforetoggle",t),$t("toggle",t)),i.onScroll!=null&&$t("scroll",t),i.onScrollEnd!=null&&$t("scrollend",t),i.onClick!=null&&(t.onclick=ls),t=!0):t=!1,t||Oa(e,!0)}function Rh(e){for(Sn=e.return;Sn;)switch(Sn.tag){case 5:case 31:case 13:Ui=!1;return;case 27:case 3:Ui=!0;return;default:Sn=Sn.return}}function qr(e){if(e!==Sn)return!1;if(!Kt)return Rh(e),Kt=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||d0(e.type,e.memoizedProps)),n=!n),n&&Ie&&Oa(e),Rh(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(et(317));Ie=Zy(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(et(317));Ie=Zy(e)}else t===27?(t=Ie,Fa(e.type)?(e=_0,_0=null,Ie=e):Ie=t):Ie=Sn?Oi(e.stateNode.nextSibling):null;return!0}function mr(){Ie=Sn=null,Kt=!1}function Yp(){var e=Ta;return e!==null&&(ni===null?ni=e:ni.push.apply(ni,e),Ta=null),e}function sc(e){Ta===null?Ta=[e]:Ta.push(e)}var Nm=ps(null),wr=null,Is=null;function ya(e,t,n){Pe(Nm,t._currentValue),t._currentValue=n}function Bs(e){e._currentValue=Nm.current,Cn(Nm)}function oh(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function Dm(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),oh(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(et(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),oh(r,n,e),r=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),oh(s.return,n,e),r=s.child,r=r!==null?r.sibling:null):r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function gr(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(et(387));if(r=r.memoizedProps,r!==null){var o=s.type;yi(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===Sh.current){if(r=s.alternate,r===null)throw Error(et(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(No):e=[No])}s=s.return}return e!==null&&Dm(t,e,n,i),t.flags|=262144,e!==null}function Nh(e){for(e=e.firstContext;e!==null;){if(!yi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function _r(e){wr=e,Is=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function wn(e){return nS(wr,e)}function ku(e,t){return wr===null&&_r(e),nS(e,t)}function nS(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Is===null){if(e===null)throw Error(et(308));Is=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Is=Is.next=t;return n}var TA=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},EA=pn.unstable_scheduleCallback,AA=pn.unstable_NormalPriority,on={$$typeof:os,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function P0(){return{controller:new TA,data:new Map,refCount:0}}function Sc(e){e.refCount--,e.refCount===0&&EA(AA,function(){e.controller.abort()})}function $v(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var zl=null;function wA(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var kl=null,Lm=0,vr=0,fo=null;function CA(e,t){if(kl===null){var n=kl=[];Lm=0,vr=ug(),fo={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Lm++,t.then(ty,ty),t}function ty(){if(--Lm===0&&(zl=null,kl!==null)){fo!==null&&(fo.status="fulfilled");var e=kl;kl=null,vr=0,fo=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function RA(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var ey=Bt.S;Bt.S=function(e,t){if(xM=mi(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&CA(e,t),zl!==null)for(var n=wo;n!==null;)$v(n,zl),n=n.next;if(n=e.types,n!==null){for(var i=wo;i!==null;)$v(i,n),i=i.next;if(vr!==0){i=zl,i===null&&(i=zl=[]);for(var s=0;s<n.length;s++){var a=n[s];i.indexOf(a)===-1&&i.push(a)}}}ey!==null&&ey(e,t)};var fr=ps(null);function B0(){var e=fr.current;return e!==null?e:Ce.pooledCache}function lh(e,t){t===null?Pe(fr,fr.current):Pe(fr,t.pool)}function iS(){var e=B0();return e===null?null:{parent:on._currentValue,pool:e}}var Io=Error(et(460)),z0=Error(et(474)),af=Error(et(542)),Dh={then:function(){}};function ny(e){return e=e.status,e==="fulfilled"||e==="rejected"}function sS(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(ls,ls),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,sy(e),e===void 0&&!("reason"in t)?Error(et(600)):e;default:if(typeof t.status=="string")t.then(ls,ls);else{if(e=Ce,e!==null&&100<e.shellSuspendCounter)throw Error(et(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,sy(e),e}throw dr=t,Io}}function rr(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(dr=n,Io):n}}var dr=null;function iy(){if(dr===null)throw Error(et(459));var e=dr;return dr=null,e}function sy(e){if(e===Io||e===af)throw Error(et(483))}var po=null,ac=0;function Xu(e){var t=ac;return ac+=1,po===null&&(po=[]),sS(po,e,t)}function ha(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Wu(e,t){throw t.$$typeof===cE?Error(et(525)):(e=Object.prototype.toString.call(t),Error(et(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function aS(e){function t(h,g){if(e){var x=h.deletions;x===null?(h.deletions=[g],h.flags|=16):x.push(g)}}function n(h,g){if(!e)return null;for(;g!==null;)t(h,g),g=g.sibling;return null}function i(h){for(var g=new Map;h!==null;)h.key===null?g.set(h.index,h):g.set(h.key,h),h=h.sibling;return g}function s(h,g){return h=Ps(h,g),h.index=0,h.sibling=null,h}function a(h,g,x){return h.index=x,e?(x=h.alternate,x!==null?(x=x.index,x<g?(h.flags|=2,g):x):(h.flags|=134217730,g)):(h.flags|=1048576,g)}function r(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function o(h,g,x,y){return g===null||g.tag!==6?(g=Wp(x,h.mode,y),g.return=h,g):(g=s(g,x),g.return=h,g)}function l(h,g,x,y){var E=x.type;return E===jr?(h=d(h,g,x.props.children,y,x.key),ha(h,x),h):g!==null&&(g.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===pa&&rr(E)===g.type)?(g=s(g,x.props),ha(g,x),g.return=h,g):(g=rh(x.type,x.key,x.props,null,h.mode,y),ha(g,x),g.return=h,g)}function c(h,g,x,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==x.containerInfo||g.stateNode.implementation!==x.implementation?(g=qp(x,h.mode,y),g.return=h,g):(g=s(g,x.children||[]),g.return=h,g)}function d(h,g,x,y,E){return g===null||g.tag!==7?(g=hr(x,h.mode,y,E),g.return=h,g):(g=s(g,x),g.return=h,g)}function p(h,g,x){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=Wp(""+g,h.mode,x),g.return=h,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Iu:return x=rh(g.type,g.key,g.props,null,h.mode,x),ha(x,g),x.return=h,x;case Il:return g=qp(g,h.mode,x),g.return=h,g;case pa:return g=rr(g),p(h,g,x)}if(Pl(g)||Rl(g))return g=hr(g,h.mode,x,null),g.return=h,g;if(typeof g.then=="function")return p(h,Xu(g),x);if(g.$$typeof===os)return p(h,ku(h,g),x);Wu(h,g)}return null}function u(h,g,x,y){var E=g!==null?g.key:null;if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return E!==null?null:o(h,g,""+x,y);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Iu:return x.key===E?l(h,g,x,y):null;case Il:return x.key===E?c(h,g,x,y):null;case pa:return x=rr(x),u(h,g,x,y)}if(Pl(x)||Rl(x))return E!==null?null:d(h,g,x,y,null);if(typeof x.then=="function")return u(h,g,Xu(x),y);if(x.$$typeof===os)return u(h,g,ku(h,x),y);Wu(h,x)}return null}function f(h,g,x,y,E){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return h=h.get(x)||null,o(g,h,""+y,E);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Iu:return h=h.get(y.key===null?x:y.key)||null,l(g,h,y,E);case Il:return h=h.get(y.key===null?x:y.key)||null,c(g,h,y,E);case pa:return y=rr(y),f(h,g,x,y,E)}if(Pl(y)||Rl(y))return h=h.get(x)||null,d(g,h,y,E,null);if(typeof y.then=="function")return f(h,g,x,Xu(y),E);if(y.$$typeof===os)return f(h,g,x,ku(g,y),E);Wu(g,y)}return null}function m(h,g,x,y){for(var E=null,A=null,v=g,b=g=0,L=null;v!==null&&b<x.length;b++){v.index>b?(L=v,v=null):L=v.sibling;var C=u(h,v,x[b],y);if(C===null){v===null&&(v=L);break}e&&v&&C.alternate===null&&t(h,v),g=a(C,g,b),A===null?E=C:A.sibling=C,A=C,v=L}if(b===x.length)return n(h,v),Kt&&Os(h,b),E;if(v===null){for(;b<x.length;b++)v=p(h,x[b],y),v!==null&&(g=a(v,g,b),A===null?E=v:A.sibling=v,A=v);return Kt&&Os(h,b),E}for(v=i(v);b<x.length;b++)L=f(v,h,b,x[b],y),L!==null&&(e&&(C=L.alternate,C!==null&&v.delete(C.key===null?b:C.key)),g=a(L,g,b),A===null?E=L:A.sibling=L,A=L);return e&&v.forEach(function(D){return t(h,D)}),Kt&&Os(h,b),E}function S(h,g,x,y){if(x==null)throw Error(et(151));for(var E=null,A=null,v=g,b=g=0,L=null,C=x.next();v!==null&&!C.done;b++,C=x.next()){v.index>b?(L=v,v=null):L=v.sibling;var D=u(h,v,C.value,y);if(D===null){v===null&&(v=L);break}e&&v&&D.alternate===null&&t(h,v),g=a(D,g,b),A===null?E=D:A.sibling=D,A=D,v=L}if(C.done)return n(h,v),Kt&&Os(h,b),E;if(v===null){for(;!C.done;b++,C=x.next())C=p(h,C.value,y),C!==null&&(g=a(C,g,b),A===null?E=C:A.sibling=C,A=C);return Kt&&Os(h,b),E}for(v=i(v);!C.done;b++,C=x.next())C=f(v,h,b,C.value,y),C!==null&&(e&&(L=C.alternate,L!==null&&v.delete(L.key===null?b:L.key)),g=a(C,g,b),A===null?E=C:A.sibling=C,A=C);return e&&v.forEach(function(P){return t(h,P)}),Kt&&Os(h,b),E}function _(h,g,x,y){if(typeof x=="object"&&x!==null&&x.type===jr&&x.key===null&&x.props.ref===void 0&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Iu:t:{for(var E=x.key;g!==null;){if(g.key===E){if(E=x.type,E===jr){if(g.tag===7){n(h,g.sibling),y=s(g,x.props.children),ha(y,x),y.return=h,h=y;break t}}else if(g.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===pa&&rr(E)===g.type){n(h,g.sibling),y=s(g,x.props),ha(y,x),y.return=h,h=y;break t}n(h,g);break}else t(h,g);g=g.sibling}x.type===jr?(y=hr(x.props.children,h.mode,y,x.key),ha(y,x),y.return=h,h=y):(y=rh(x.type,x.key,x.props,null,h.mode,y),ha(y,x),y.return=h,h=y)}return r(h);case Il:t:{for(E=x.key;g!==null;){if(g.key===E)if(g.tag===4&&g.stateNode.containerInfo===x.containerInfo&&g.stateNode.implementation===x.implementation){n(h,g.sibling),y=s(g,x.children||[]),y.return=h,h=y;break t}else{n(h,g);break}else t(h,g);g=g.sibling}y=qp(x,h.mode,y),y.return=h,h=y}return r(h);case pa:return x=rr(x),_(h,g,x,y)}if(Pl(x))return m(h,g,x,y);if(Rl(x)){if(E=Rl(x),typeof E!="function")throw Error(et(150));return x=E.call(x),S(h,g,x,y)}if(typeof x.then=="function")return _(h,g,Xu(x),y);if(x.$$typeof===os)return _(h,g,ku(h,x),y);Wu(h,x)}return typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint"?(x=""+x,g!==null&&g.tag===6?(n(h,g.sibling),y=s(g,x),y.return=h,h=y):(n(h,g),y=Wp(x,h.mode,y),y.return=h,h=y),r(h)):n(h,g)}return function(h,g,x,y){try{ac=0;var E=_(h,g,x,y);return po=null,E}catch(v){if(v===Io||v===af)throw v;var A=si(29,v,null,h.mode);return A.lanes=y,A.return=h,A}}}var yr=aS(!0),rS=aS(!1),ma=!1;function F0(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Um(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ea(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Aa(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(pe&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=wh(e),Qx(e,null,n),t}return nf(e,i,t,n),wh(e)}function Xl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,bx(e,n)}}function Zp(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Om=!1;function Wl(){if(Om){var e=fo;if(e!==null)throw e}}function ql(e,t,n,i){Om=!1;var s=e.updateQueue;ma=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var d=e.alternate;d!==null&&(d=d.updateQueue,o=d.lastBaseUpdate,o!==r&&(o===null?d.firstBaseUpdate=c:o.next=c,d.lastBaseUpdate=l))}if(a!==null){var p=s.baseState;r=0,d=c=l=null,o=a;do{var u=o.lane&-536870913,f=u!==o.lane;if(f?(se&u)===u:(i&u)===u){u!==0&&u===vr&&(Om=!0),d!==null&&(d=d.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var m=e,S=o;u=t;var _=n;switch(S.tag){case 1:if(m=S.payload,typeof m=="function"){p=m.call(_,p,u);break t}p=m;break t;case 3:m.flags=m.flags&-65537|128;case 0:if(m=S.payload,u=typeof m=="function"?m.call(_,p,u):m,u==null)break t;p=Re({},p,u);break t;case 2:ma=!0}}u=o.callback,u!==null&&(e.flags|=64,f&&(e.flags|=8192),f=s.callbacks,f===null?s.callbacks=[u]:f.push(u))}else f={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(c=d=f,l=p):d=d.next=f,r|=u;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;f=o,o=f.next,f.next=null,s.lastBaseUpdate=f,s.shared.pending=null}}while(!0);d===null&&(l=p),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=d,a===null&&(s.shared.lanes=0),Ba|=r,e.lanes=r,e.memoizedState=p}}function oS(e,t){if(typeof e!="function")throw Error(et(191,e));e.call(t)}function lS(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)oS(n[e],t)}var Ia=ps(null),Lh=ps(0);function ay(e,t){e=ks,Pe(Lh,e),Pe(Ia,t),ks=e|t.baseLanes}function Im(){Pe(Lh,ks),Pe(Ia,Ia.current)}function H0(){ks=Lh.current,Cn(Ia),Cn(Lh)}var Dn=ps(null),Bn=null;function wa(e){var t=e.alternate;Pe(Rn,Rn.current&1),Pe(Dn,e),Bn===null&&(t===null||Ia.current!==null||t.memoizedState!==null)&&(Bn=e)}function Pm(e){Pe(Rn,Rn.current),Pe(Dn,e),Bn===null&&(Bn=e)}function cS(e){e.tag===22?(Pe(Rn,Rn.current),Pe(Dn,e),Bn===null&&(Bn=e)):Ca()}function Ca(){Pe(Rn,Rn.current),Pe(Dn,Dn.current)}function fi(e){Cn(Dn),Bn===e&&(Bn=null),Cn(Rn)}var Rn=ps(0);function rc(e,t){Pe(Dn,Dn.current),Pe(Rn,t)}function G0(e){Cn(Rn),Cn(Dn),Bn===e&&(Bn=null)}function Uh(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||g0(n)||pg(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Hs=0,Zt=null,Ee=null,rn=null,Oh=!1,mo=!1,xr=!1,Ih=0,oc=0,go=null,NA=0;function Ke(){throw Error(et(321))}function V0(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!yi(e[n],t[n]))return!1;return!0}function k0(e,t,n,i,s,a){return Hs=a,Zt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Bt.H=e===null||e.memoizedState===null?HS:GS,xr=!1,a=n(i,s),xr=!1,mo&&(a=hS(t,n,i,s)),uS(e),a}function uS(e){Bt.H=Ph;var t=Ee!==null&&Ee.next!==null;if(Hs=0,rn=Ee=Zt=null,Oh=!1,oc=0,go=null,t)throw Error(et(300));e===null||ln||(e=e.dependencies,e!==null&&Nh(e)&&(ln=!0))}function hS(e,t,n,i){Zt=e;var s=0;do{if(mo&&(go=null),oc=0,mo=!1,25<=s)throw Error(et(301));if(s+=1,rn=Ee=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}Bt.H=zA,a=t(n,i)}while(mo);return a}function DA(){var e=Bt.H,t=e.useState()[0];return t=typeof t.then=="function"?Mc(t):t,e=e.useState()[0],(Ee!==null?Ee.memoizedState:null)!==e&&(Zt.flags|=1024),t}function X0(){var e=Ih!==0;return Ih=0,e}function W0(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function q0(e){if(Oh){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Oh=!1}Hs=0,rn=Ee=Zt=null,mo=!1,oc=Ih=0,go=null}function Jn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?Zt.memoizedState=rn=e:rn=rn.next=e,rn}function tn(){if(Ee===null){var e=Zt.alternate;e=e!==null?e.memoizedState:null}else e=Ee.next;var t=rn===null?Zt.memoizedState:rn.next;if(t!==null)rn=t,Ee=e;else{if(e===null)throw Zt.alternate===null?Error(et(467)):Error(et(310));Ee=e,e={memoizedState:Ee.memoizedState,baseState:Ee.baseState,baseQueue:Ee.baseQueue,queue:Ee.queue,next:null},rn===null?Zt.memoizedState=rn=e:rn=rn.next=e}return rn}function rf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Mc(e){var t=oc;return oc+=1,go===null&&(go=[]),e=sS(go,e,t),t=Zt,(rn===null?t.memoizedState:rn.next)===null&&(t=t.alternate,Bt.H=t===null||t.memoizedState===null?HS:GS),e}function of(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Mc(e);if(e.$$typeof===fE)return;if(e.$$typeof===os)return wn(e)}throw Error(et(438,String(e)))}function Y0(e){var t=null,n=Zt.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Zt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=rf(),Zt.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=hE;return t.index++,n}function Gs(e,t){return typeof t=="function"?t(e):t}function ch(e){var t=tn();return Z0(t,Ee,e)}function Z0(e,t,n){var i=e.queue;if(i===null)throw Error(et(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,d=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(se&p)===p:(Hs&p)===p){var u=c.revertLane;if(u===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===vr&&(d=!0);else if((Hs&u)===u){c=c.next,u===vr&&(d=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,r=a):l=l.next=p,Zt.lanes|=u,Ba|=u;p=c.action,xr&&n(a,p),a=c.hasEagerState?c.eagerState:n(a,p)}else u={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=u,r=a):l=l.next=u,Zt.lanes|=p,Ba|=p;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!yi(a,e.memoizedState)&&(ln=!0,d&&(n=fo,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function Jp(e){var t=tn(),n=t.queue;if(n===null)throw Error(et(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);yi(a,t.memoizedState)||(ln=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function fS(e,t,n){var i=Zt,s=tn(),a=Kt;if(a){if(n===void 0)throw Error(et(407));n=n()}else n=t();var r=!yi((Ee||s).memoizedState,n);if(r&&(s.memoizedState=n,ln=!0),s=s.queue,J0(mS.bind(null,i,s,e),[e]),e=s.getSnapshot!==t||r||rn!==null&&(rn.memoizedState.tag&1)!==0,bo(e?9:8,{destroy:void 0},pS.bind(null,i,s,n,t),null),e){if(i.flags|=2048,Ce===null)throw Error(et(349));a||(Hs&127)!==0||dS(i,t,n)}return n}function dS(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Zt.updateQueue,t===null?(t=rf(),Zt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function pS(e,t,n,i){t.value=n,t.getSnapshot=i,gS(t)&&_S(e)}function mS(e,t,n){return n(function(){gS(t)&&_S(e)})}function gS(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!yi(e,n)}catch{return!0}}function _S(e){var t=Ar(e,2);t!==null&&ai(t,e,2)}function Bm(e){var t=Jn();if(typeof e=="function"){var n=e;if(e=n(),xr){_a(!0);try{n()}finally{_a(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gs,lastRenderedState:e},t}function vS(e,t,n,i){return e.baseState=n,Z0(e,Ee,typeof i=="function"?i:Gs)}function LA(e,t,n,i,s){if(cf(e))throw Error(et(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};Bt.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,yS(t,a)):(a.next=n.next,t.pending=n.next=a)}}function yS(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=Bt.T,r={};r.types=a!==null?a.types:null,Bt.T=r;try{var o=n(s,i),l=Bt.S;l!==null&&l(r,o),ry(e,t,o)}catch(c){zm(e,t,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),Bt.T=a}}else try{a=n(s,i),ry(e,t,a)}catch(c){zm(e,t,c)}}function ry(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){oy(e,t,i)},function(i){return zm(e,t,i)}):oy(e,t,n)}function oy(e,t,n){t.status="fulfilled",t.value=n,xS(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,yS(e,n)))}function zm(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,xS(t),t=t.next;while(t!==i)}e.action=null}function xS(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function SS(e,t){return t}function ly(e,t){if(Kt){var n=Ce.formState;if(n!==null){t:{var i=Zt;if(Kt){if(Ie){e:{for(var s=Ie,a=Ui;s.nodeType!==8;){if(!a){s=null;break e}if(s=Oi(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Ie=Oi(s.nextSibling),i=s.data==="F!";break t}}Oa(i)}i=!1}i&&(t=n[0])}}return n=Jn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:SS,lastRenderedState:t},n.queue=i,n=BS.bind(null,Zt,i),i.dispatch=n,i=Bm(!1),a=$0.bind(null,Zt,!1,i.queue),i=Jn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=LA.bind(null,Zt,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function cy(e){var t=tn();return MS(t,Ee,e)}function MS(e,t,n){if(t=Z0(e,t,SS)[0],e=ch(Gs)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Mc(t)}catch(r){throw r===Io?af:r}else i=t;t=tn();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(Zt.flags|=2048,bo(9,{destroy:void 0},UA.bind(null,s,n),null)),[i,a,e]}function UA(e,t){e.action=t}function uy(e){var t=tn(),n=Ee;if(n!==null)return MS(t,n,e);tn(),t=t.memoizedState,n=tn();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function bo(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Zt.updateQueue,t===null&&(t=rf(),Zt.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function bS(){return tn().memoizedState}function uh(e,t,n,i){var s=Jn();Zt.flags|=e,s.memoizedState=bo(1|t,{destroy:void 0},n,i===void 0?null:i)}function lf(e,t,n,i){var s=tn();i=i===void 0?null:i;var a=s.memoizedState.inst;Ee!==null&&i!==null&&V0(i,Ee.memoizedState.deps)?s.memoizedState=bo(t,a,n,i):(Zt.flags|=e,s.memoizedState=bo(1|t,a,n,i))}function hy(e,t){uh(8390656,8,e,t)}function J0(e,t){lf(2048,8,e,t)}function OA(e){Zt.flags|=4;var t=Zt.updateQueue;if(t===null)t=rf(),Zt.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function TS(e){var t=tn().memoizedState;return OA({ref:t,nextImpl:e}),function(){if((pe&2)!==0)throw Error(et(440));return t.impl.apply(void 0,arguments)}}function ES(e,t){return lf(4,2,e,t)}function AS(e,t){return lf(4,4,e,t)}function wS(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function CS(e,t,n){n=n!=null?n.concat([e]):null,lf(4,4,wS.bind(null,t,e),n)}function K0(){}function RS(e,t){var n=tn();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&V0(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function NS(e,t){var n=tn();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&V0(t,i[1]))return i[0];if(i=e(),xr){_a(!0);try{e()}finally{_a(!1)}}return n.memoizedState=[i,t],i}function Q0(e,t,n){return n===void 0||(Hs&1073741824)!==0&&(se&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=MM(),Zt.lanes|=e,Ba|=e,n)}function DS(e,t,n,i){return yi(n,t)?n:Ia.current!==null?(e=Q0(e,n,i),yi(e,t)||(ln=!0),e):(Hs&106)===0||(Hs&1073741824)!==0&&(se&261930)===0?(ln=!0,e.memoizedState=n):(e=MM(),Zt.lanes|=e,Ba|=e,t)}function LS(e,t,n,i,s){var a=me.p;me.p=a!==0&&8>a?a:8;var r=Bt.T,o={};o.types=r!==null?r.types:null,Bt.T=o,$0(e,!1,t,n);try{var l=s(),c=Bt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var d=RA(l,i);Yl(e,t,d,vi(e))}else Yl(e,t,i,vi(e))}catch(p){Yl(e,t,{then:function(){},status:"rejected",reason:p},vi())}finally{me.p=a,r!==null&&o.types!==null&&(r.types=o.types),Bt.T=r}}function IA(){}function Fm(e,t,n,i){if(e.tag!==5)throw Error(et(476));var s=US(e).queue;LS(e,s,t,ur,n===null?IA:function(){return OS(e),n(i)})}function US(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ur,baseState:ur,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gs,lastRenderedState:ur},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function OS(e){var t=US(e);t.next===null&&(t=e.alternate.memoizedState),Yl(e,t.next.queue,{},vi())}function j0(){return wn(No)}function IS(){return tn().memoizedState}function PS(){return tn().memoizedState}function PA(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=vi();e=Ea(n);var i=Aa(t,e,n);i!==null&&(ai(i,t,n),Xl(i,t,n)),t={cache:P0()},e.payload=t;return}t=t.return}}function BA(e,t,n){var i=vi();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},cf(e)?zS(t,n):(n=U0(e,t,n,i),n!==null&&(ai(n,e,i),FS(n,t,i)))}function BS(e,t,n){var i=vi();Yl(e,t,n,i)}function Yl(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(cf(e))zS(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,yi(o,r))return nf(e,t,s,0),Ce===null&&ef(),!1}catch{}if(n=U0(e,t,s,i),n!==null)return ai(n,e,i),FS(n,t,i),!0}return!1}function $0(e,t,n,i){if(i={lane:2,revertLane:ug(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},cf(e)){if(t)throw Error(et(479))}else t=U0(e,n,i,2),t!==null&&ai(t,e,2)}function cf(e){var t=e.alternate;return e===Zt||t!==null&&t===Zt}function zS(e,t){mo=Oh=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function FS(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,bx(e,n)}}var Ph={readContext:wn,use:of,useCallback:Ke,useContext:Ke,useEffect:Ke,useImperativeHandle:Ke,useLayoutEffect:Ke,useInsertionEffect:Ke,useMemo:Ke,useReducer:Ke,useRef:Ke,useState:Ke,useDebugValue:Ke,useDeferredValue:Ke,useTransition:Ke,useSyncExternalStore:Ke,useId:Ke,useHostTransitionStatus:Ke,useFormState:Ke,useActionState:Ke,useOptimistic:Ke,useMemoCache:Ke,useCacheRefresh:Ke,useEffectEvent:Ke},HS={readContext:wn,use:of,useCallback:function(e,t){return Jn().memoizedState=[e,t===void 0?null:t],e},useContext:wn,useEffect:hy,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,uh(4194308,4,wS.bind(null,t,e),n)},useLayoutEffect:function(e,t){return uh(4194308,4,e,t)},useInsertionEffect:function(e,t){uh(4,2,e,t)},useMemo:function(e,t){var n=Jn();t=t===void 0?null:t;var i=e();if(xr){_a(!0);try{e()}finally{_a(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Jn();if(n!==void 0){var s=n(t);if(xr){_a(!0);try{n(t)}finally{_a(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=BA.bind(null,Zt,e),[i.memoizedState,e]},useRef:function(e){var t=Jn();return e={current:e},t.memoizedState=e},useState:function(e){e=Bm(e);var t=e.queue,n=BS.bind(null,Zt,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:K0,useDeferredValue:function(e,t){var n=Jn();return Q0(n,e,t)},useTransition:function(){var e=Bm(!1);return e=LS.bind(null,Zt,e.queue,!0,!1),Jn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Zt,s=Jn();if(Kt){if(n===void 0)throw Error(et(407));n=n()}else{if(n=t(),Ce===null)throw Error(et(349));(se&127)!==0||dS(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,hy(mS.bind(null,i,a,e),[e]),i.flags|=2048,bo(9,{destroy:void 0},pS.bind(null,i,a,n,t),null),n},useId:function(){var e=Jn(),t=Ce.identifierPrefix;if(Kt){var n=us,i=cs;n=(i&~(1<<32-_i(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Ih++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=NA++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:j0,useFormState:ly,useActionState:ly,useOptimistic:function(e){var t=Jn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=$0.bind(null,Zt,!0,n),n.dispatch=t,[e,t]},useMemoCache:Y0,useCacheRefresh:function(){return Jn().memoizedState=PA.bind(null,Zt)},useEffectEvent:function(e){var t=Jn(),n={impl:e};return t.memoizedState=n,function(){if((pe&2)!==0)throw Error(et(440));return n.impl.apply(void 0,arguments)}}},GS={readContext:wn,use:of,useCallback:RS,useContext:wn,useEffect:J0,useImperativeHandle:CS,useInsertionEffect:ES,useLayoutEffect:AS,useMemo:NS,useReducer:ch,useRef:bS,useState:function(){return ch(Gs)},useDebugValue:K0,useDeferredValue:function(e,t){var n=tn();return DS(n,Ee.memoizedState,e,t)},useTransition:function(){var e=ch(Gs)[0],t=tn().memoizedState;return[typeof e=="boolean"?e:Mc(e),t]},useSyncExternalStore:fS,useId:IS,useHostTransitionStatus:j0,useFormState:cy,useActionState:cy,useOptimistic:function(e,t){var n=tn();return vS(n,Ee,e,t)},useMemoCache:Y0,useCacheRefresh:PS,useEffectEvent:TS},zA={readContext:wn,use:of,useCallback:RS,useContext:wn,useEffect:J0,useImperativeHandle:CS,useInsertionEffect:ES,useLayoutEffect:AS,useMemo:NS,useReducer:Jp,useRef:bS,useState:function(){return Jp(Gs)},useDebugValue:K0,useDeferredValue:function(e,t){var n=tn();return Ee===null?Q0(n,e,t):DS(n,Ee.memoizedState,e,t)},useTransition:function(){var e=Jp(Gs)[0],t=tn().memoizedState;return[typeof e=="boolean"?e:Mc(e),t]},useSyncExternalStore:fS,useId:IS,useHostTransitionStatus:j0,useFormState:uy,useActionState:uy,useOptimistic:function(e,t){var n=tn();return Ee!==null?vS(n,Ee,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Y0,useCacheRefresh:PS,useEffectEvent:TS};function Kp(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Re({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Hm={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=vi(),s=Ea(i);s.payload=t,n!=null&&(s.callback=n),t=Aa(e,s,i),t!==null&&(ai(t,e,i),Xl(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=vi(),s=Ea(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=Aa(e,s,i),t!==null&&(ai(t,e,i),Xl(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=vi(),i=Ea(n);i.tag=2,t!=null&&(i.callback=t),t=Aa(e,i,n),t!==null&&(ai(t,e,n),Xl(t,e,n))}};function fy(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!nc(n,i)||!nc(s,a):!0}function dy(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&Hm.enqueueReplaceState(t,t.state,null)}function Sr(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Re({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function VS(e){Ah(e)}function kS(e){console.error(e)}function XS(e){Ah(e)}function Bh(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function py(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function Gm(e,t,n){return n=Ea(n),n.tag=3,n.payload={element:null},n.callback=function(){Bh(e,t)},n}function WS(e){return e=Ea(e),e.tag=3,e}function qS(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){py(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){py(t,n,i),typeof s!="function"&&(Ra===null?Ra=new Set([this]):Ra.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function FA(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&gr(t,n,s,!0),n=Dn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Bn===null?Wh():n.alternate===null&&Qe===0&&(Qe=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===Dh?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),im(e,i,s)),!1;case 22:return n.flags|=65536,i===Dh?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),im(e,i,s)),!1}throw Error(et(435,n.tag))}return im(e,i,s),Wh(),!1}if(Kt)return t=Dn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==Rm&&(e=Error(et(422),{cause:i}),sc(Li(e,n)))):(i!==Rm&&(t=Error(et(423),{cause:i}),sc(Li(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=Li(i,n),s=Gm(e.stateNode,i,s),Zp(e,s),Qe!==4&&(Qe=2)),!1;var a=Error(et(520),{cause:i});if(a=Li(a,n),Ql===null?Ql=[a]:Ql.push(a),Qe!==4&&(Qe=2),t===null)return!0;i=Li(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=Gm(n.stateNode,i,e),Zp(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Ra===null||!Ra.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=WS(s),qS(s,e,n,i),Zp(n,s),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var tg=Error(et(461)),ln=!1;function fn(e,t,n,i){t.child=e===null?rS(t,null,n,i):yr(t,e.child,n,i)}function my(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return _r(t),i=k0(e,t,n,r,a,s),o=X0(),e!==null&&!ln?(W0(e,t,s),Vs(e,t,s)):(Kt&&o&&sf(t),t.flags|=1,fn(e,t,i,s),t.child)}function gy(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!O0(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,YS(e,t,a,i,s)):(e=rh(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!ng(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:nc,n(r,i)&&e.ref===t.ref)return Vs(e,t,s)}return t.flags|=1,e=Ps(a,i),e.ref=t.ref,e.return=t,t.child=e}function YS(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(nc(a,i)&&e.ref===t.ref)if(ln=!1,t.pendingProps=i=a,ng(e,s))(e.flags&131072)!==0&&(ln=!0);else return t.lanes=e.lanes,Vs(e,t,s)}return Vm(e,t,n,i,s)}function ZS(e,t,n,i){var s=i.children,a=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,t.child=null;return _y(e,t,a,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&lh(t,a!==null?a.cachePool:null),a!==null?ay(t,a):Im(),cS(t);else return i=t.lanes=536870912,_y(e,t,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(lh(t,a.cachePool),ay(t,a),Ca(),t.memoizedState=null):(e!==null&&lh(t,null),Im(),Ca());return fn(e,t,s,n),t.child}function Zl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function _y(e,t,n,i,s){var a=B0();return a=a===null?null:{parent:on._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&lh(t,null),Im(),cS(t),e!==null&&gr(e,t,i,!0),t.childLanes=s,null}function hh(e,t){return t=uf({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function vy(e,t,n){return yr(t,e.child,null,n),e=hh(t,t.pendingProps),e.flags|=2,fi(t),t.memoizedState=null,e}function HA(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Kt){if(i.mode==="hidden")return e=hh(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Zl(null,e);if(Pm(t),(e=Ie)?(e=ZM(e,Ui),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ua!==null?{id:cs,overflow:us}:null,retryLane:536870912,hydrationErrors:null},n=$x(e),n.return=t,t.child=n,Sn=t,Ie=null)):e=null,e===null)throw Oa(t);return t.lanes=536870912,null}return hh(t,i)}var a=e.memoizedState;if(a!==null){var r=a.dehydrated;if(Pm(t),s)if(t.flags&256)t.flags&=-257,t=vy(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(et(558));else if(ln||gr(e,t,n,!1),s=(n&e.childLanes)!==0,ln||s){if(Ia.current===null){if(i=Ce,i!==null&&(r=Tx(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,Ar(e,r),ai(i,e,r),tg;Wh()}t=vy(e,t,n)}else e=a.treeContext,Ie=Oi(r.nextSibling),Sn=t,Kt=!0,Ta=null,Ui=!1,e!==null&&eS(t,e),t=hh(t,i),t.flags|=134221824;return t}return e=Ps(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Zr(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(et(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Vm(e,t,n,i,s){return _r(t),n=k0(e,t,n,i,void 0,s),i=X0(),e!==null&&!ln?(W0(e,t,s),Vs(e,t,s)):(Kt&&i&&sf(t),t.flags|=1,fn(e,t,n,s),t.child)}function yy(e,t,n,i,s,a){return _r(t),t.updateQueue=null,n=hS(t,i,n,s),uS(e),i=X0(),e!==null&&!ln?(W0(e,t,a),Vs(e,t,a)):(Kt&&i&&sf(t),t.flags|=1,fn(e,t,n,a),t.child)}function xy(e,t,n,i,s){if(_r(t),t.stateNode===null){var a=ao,r=n.contextType;typeof r=="object"&&r!==null&&(a=wn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Hm,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},F0(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?wn(r):ao,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Kp(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&Hm.enqueueReplaceState(a,a.state,null),ql(t,i,a,s),Wl(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=Sr(n,o);a.props=l;var c=a.context,d=n.contextType;r=ao,typeof d=="object"&&d!==null&&(r=wn(d));var p=n.getDerivedStateFromProps;d=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,d||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&dy(t,a,i,r),ma=!1;var u=t.memoizedState;a.state=u,ql(t,i,a,s),Wl(),c=t.memoizedState,o||u!==c||ma?(typeof p=="function"&&(Kp(t,n,p,i),c=t.memoizedState),(l=ma||fy(t,n,l,i,u,c,r))?(d||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,Um(e,t),r=t.memoizedProps,d=Sr(n,r),a.props=d,p=t.pendingProps,u=a.context,c=n.contextType,l=ao,typeof c=="object"&&c!==null&&(l=wn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==p||u!==l)&&dy(t,a,i,l),ma=!1,u=t.memoizedState,a.state=u,ql(t,i,a,s),Wl();var f=t.memoizedState;r!==p||u!==f||ma||e!==null&&e.dependencies!==null&&Nh(e.dependencies)?(typeof o=="function"&&(Kp(t,n,o,i),f=t.memoizedState),(d=ma||fy(t,n,d,i,u,f,l)||e!==null&&e.dependencies!==null&&Nh(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,f,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,f,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=f),a.props=i,a.state=f,a.context=l,i=d):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,Zr(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=yr(t,e.child,null,s),t.child=yr(t,null,n,s)):fn(e,t,n,s),t.memoizedState=a.state,e=t.child):e=Vs(e,t,s),e}function Sy(e,t,n,i){return mr(),t.flags|=256,fn(e,t,n,i),t.child}var km={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Xm(e){return{baseLanes:e,cachePool:iS()}}function Wm(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=pi),e}function JS(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(Rn.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(Kt){if(s?wa(t):Ca(),(e=Ie)?(e=ZM(e,Ui),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ua!==null?{id:cs,overflow:us}:null,retryLane:536870912,hydrationErrors:null},n=$x(e),n.return=t,t.child=n,Sn=t,Ie=null)):e=null,e===null)throw Oa(t);return pg(e)?t.lanes=32:t.lanes=536870912,null}return a=i.children,i=i.fallback,s?(Ca(),s=t.mode,a=uf({mode:"hidden",children:a},s),i=hr(i,s,n,null),a.return=t,i.return=t,a.sibling=i,t.child=a,i=t.child,i.memoizedState=Xm(n),i.childLanes=Wm(e,r,n),t.memoizedState=km,Zl(null,i)):(wa(t),eg(t,a))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return GA(e,t,a,r,i,l,o,n)}return s?(Ca(),s=i.fallback,a=t.mode,o=e.child,l=o.sibling,i=Ps(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?s=Ps(l,s):(s=hr(s,a,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,Zl(null,i),i=t.child,s=e.child.memoizedState,s===null?s=Xm(n):(a=s.cachePool,a!==null?(o=on._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=iS(),s={baseLanes:s.baseLanes|n,cachePool:a}),i.memoizedState=s,i.childLanes=Wm(e,r,n),t.memoizedState=km,Zl(e.child,i)):(wa(t),n=e.child,e=n.sibling,n=Ps(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function eg(e,t){return t=uf({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function uf(e,t){return e=si(22,e,null,t),e.lanes=0,e}function qu(e,t,n){return yr(t,e.child,null,n),e=eg(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function GA(e,t,n,i,s,a,r,o){if(n)return t.flags&256?(wa(t),t.flags&=-257,qu(e,t,o)):t.memoizedState!==null?(Ca(),t.child=e.child,t.flags|=128,null):(Ca(),a=s.fallback,r=t.mode,s=uf({mode:"visible",children:s.children},r),a=hr(a,r,o,null),a.flags|=2,s.return=t,a.return=t,s.sibling=a,t.child=s,yr(t,e.child,null,o),s=t.child,s.memoizedState=Xm(o),s.childLanes=Wm(e,i,o),t.memoizedState=km,Zl(null,s));if(wa(t),pg(a)){if(i=a.nextSibling&&a.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(s=Error(et(419)),s.stack="",s.digest=i,sc({value:s,source:null,stack:null})),qu(e,t,o)}if(ln||gr(e,t,o,!1),i=(o&e.childLanes)!==0,ln||i){if(Ia.current!==null)return qu(e,t,o);if(i=Ce,i!==null&&(s=Tx(i,o),s!==0&&s!==r.retryLane))throw r.retryLane=s,Ar(e,s),ai(i,e,s),tg;return g0(a)||Wh(),qu(e,t,o)}return g0(a)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,Ie=Oi(a.nextSibling),Sn=t,Kt=!0,Ta=null,Ui=!1,e!==null&&eS(t,e),t=eg(t,s.children),t.flags|=134221824,t)}function My(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),oh(e.return,t,n)}function by(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Uh(n)===null&&(t=e),e=e.sibling}return t}function Yu(e,t,n,i,s,a){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function Qp(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function qm(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=Rn.current;if(t.flags&128)return rc(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,rc(t,r),s==="backwards"&&e!==null?(Qp(e),fn(e,t,i,n),Qp(e)):fn(e,t,i,n),i=Kt?ic:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&My(e,n,t);else if(e.tag===19)My(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"backwards":n=by(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null,Qp(t)),Yu(t,!0,s,null,a,i);break;case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&Uh(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Yu(t,!0,n,null,a,i);break;case"together":Yu(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=by(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),Yu(t,!1,s,n,a,i)}return t.child}function Ty(e,t,n){var i=t.pendingProps;return ya(t,t.type,i.value),fn(e,t,i.children,n),t.child}function Vs(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Ba|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(gr(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(et(153));if(t.child!==null){for(e=t.child,n=Ps(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ps(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ng(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Nh(e)))}function VA(e,t,n){switch(t.tag){case 3:Mh(t,t.stateNode.containerInfo),ya(t,on,e.memoizedState.cache),mr();break;case 27:case 5:ym(t);break;case 4:Mh(t,t.stateNode.containerInfo);break;case 10:ya(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Pm(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return wa(t),t.flags|=128,null;i=gr(e,t,n,!1);var s=t.child.childLanes;return i||(n&s)!==0?JS(e,t,n):(wa(t),e=Vs(e,t,n),e!==null?e.sibling:null)}wa(t);break;case 19:if(t.flags&128)return qm(e,t,n);if(s=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(gr(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return qm(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),rc(t,Rn.current),i)break;return null;case 22:return t.lanes=0,ZS(e,t,n,t.pendingProps);case 24:ya(t,on,e.memoizedState.cache)}return Vs(e,t,n)}function KS(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ln=!0;else{if(!ng(e,n)&&(t.flags&128)===0)return ln=!1,VA(e,t,n);ln=(e.flags&131072)!==0}else ln=!1,Kt&&(t.flags&1048576)!==0&&tS(t,ic,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=rr(t.elementType),t.type=e,typeof e=="function")O0(e)?(i=Sr(e,i),t.tag=1,t=xy(null,t,e,i,n)):(t.tag=0,t=Vm(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===S0){t.tag=11,t=my(null,t,e,i,n);break t}else if(s===M0){t.tag=14,t=gy(null,t,e,i,n);break t}else if(s===os){t.tag=10,t.type=e,t=Ty(null,t,n);break t}}throw t=_m(e)||e,Error(et(306,t,""))}}return t;case 0:return Vm(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=Sr(i,t.pendingProps),xy(e,t,i,s,n);case 3:t:{if(Mh(t,t.stateNode.containerInfo),e===null)throw Error(et(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,Um(e,t),ql(t,i,null,n);var r=t.memoizedState;if(i=r.cache,ya(t,on,i),i!==a.cache&&Dm(t,[on],n,!0),Wl(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Sy(e,t,i,n);break t}else if(i!==s){s=Li(Error(et(424)),t),sc(s),t=Sy(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ie=Oi(e.firstChild),Sn=t,Kt=!0,Ta=null,Ui=!0,n=rS(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(mr(),i===s){t=Vs(e,t,n);break t}fn(e,t,i,n)}t=t.child}return t;case 26:return Zr(e,t),e===null?(n=Qy(t.type,null,t.pendingProps,null))?t.memoizedState=n:Kt||(t.stateNode=FM(t.type,t.pendingProps,ba.current,t)):t.memoizedState=Qy(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ym(t),e===null&&Kt&&(i=t.stateNode=JM(t.type,t.pendingProps,ba.current),Sn=t,Ui=!0,s=Ie,Fa(t.type)?(_0=s,Ie=Oi(i.firstChild)):Ie=s),fn(e,t,t.pendingProps.children,n),Zr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Kt&&((s=i=Ie)&&(i=Ow(i,t.type,t.pendingProps,Ui),i!==null?(t.stateNode=i,Sn=t,Ie=Oi(i.firstChild),Ui=!1,s=!0):s=!1),s||Oa(t)),ym(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,d0(s,a)?i=null:r!==null&&d0(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=k0(e,t,DA,null,null,n),No._currentValue=s),Zr(e,t),fn(e,t,i,n),t.child;case 6:return e===null&&Kt&&((e=n=Ie)&&(n=Iw(n,t.pendingProps,Ui),n!==null?(t.stateNode=n,Sn=t,Ie=null,e=!0):e=!1),e||Oa(t)),null;case 13:return JS(e,t,n);case 4:return Mh(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=yr(t,null,i,n):fn(e,t,i,n),t.child;case 11:return my(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,Zr(e,t),fn(e,t,i,n),t.child;case 8:return fn(e,t,t.pendingProps.children,n),t.child;case 12:return fn(e,t,t.pendingProps.children,n),t.child;case 10:return Ty(e,t,n);case 9:return s=t.type._context,i=t.pendingProps.children,_r(t),s=wn(s),i=i(s),t.flags|=1,fn(e,t,i,n),t.child;case 14:return gy(e,t,t.type,t.pendingProps,n);case 15:return YS(e,t,t.type,t.pendingProps,n);case 19:return qm(e,t,n);case 31:return HA(e,t,n);case 22:return ZS(e,t,n,t.pendingProps);case 24:return _r(t),i=wn(on),e===null?(s=B0(),s===null&&(s=Ce,a=P0(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},F0(t),ya(t,on,s)):((e.lanes&n)!==0&&(Um(e,t),ql(t,null,null,n),Wl()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),ya(t,on,i)):(i=a.cache,ya(t,on,i),i!==s.cache&&Dm(t,[on],n,!0))),fn(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:Kt&&sf(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:Zr(e,t),fn(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(et(156,t.tag))}function Us(e){e.flags|=4}function jp(e,t,n,i,s){var a;if((a=(e.mode&32)!==0)&&(a=n===null?tx(t,i):tx(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(EM())e.flags|=8192;else throw dr=Dh,z0}else e.flags&=-16777217}function Ey(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!$M(t))if(EM())e.flags|=8192;else throw dr=Dh,z0}function Zu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Sx():536870912,e.lanes|=t,To|=t)}function Dl(e,t){if(!Kt)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Oe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&1206910976,i|=s.flags&1206910976,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function kA(e,t,n){var i=t.pendingProps;switch(I0(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Oe(t),null;case 1:return Oe(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Bs(on),xo(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(qr(t)?Us(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Yp())),Oe(t),null;case 26:var s=t.type,a=t.memoizedState;return e===null?(Us(t),a!==null?(Oe(t),Ey(t,a)):(Oe(t),jp(t,s,null,i,n))):a?a!==e.memoizedState?(Us(t),Oe(t),Ey(t,a)):(Oe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&Us(t),Oe(t),jp(t,s,e,i,n)),null;case 27:if(bh(t),n=ba.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Us(t);else{if(!i){if(t.stateNode===null)throw Error(et(166));return Oe(t),t.subtreeFlags&=-33554433,null}e=hs.current,qr(t)?jv(t,e):(e=JM(s,i,n),t.stateNode=e,Us(t))}return Oe(t),t.subtreeFlags&=-33554433,null;case 5:if(bh(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Us(t);else{if(!i){if(t.stateNode===null)throw Error(et(166));return Oe(t),t.subtreeFlags&=-33554433,null}if(a=hs.current,qr(t))jv(t,a);else{var r=uc(ba.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is=="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[An]=t,a[oi]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=a;t:switch(Nn(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Us(t)}}return Oe(t),t.subtreeFlags&=-33554433,jp(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Us(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(et(166));if(e=ba.current,qr(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=Sn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[An]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||BM(e.nodeValue,n)),e||Oa(t,!0)}else e=uc(e).createTextNode(i),e[An]=t,t.stateNode=e}return Oe(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=qr(t),n!==null){if(e===null){if(!i)throw Error(et(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(et(557));e[An]=t}else mr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Oe(t),e=!1}else n=Yp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(fi(t),t):(fi(t),null);if((t.flags&128)!==0)throw Error(et(558))}return Oe(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=qr(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(et(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(et(317));s[An]=t}else mr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Oe(t),s=!1}else s=Yp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(fi(t),t):(fi(t),null)}return fi(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Zu(t,t.updateQueue),Oe(t),null);case 4:return xo(),e===null&&hg(t.stateNode.containerInfo),t.flags|=67108864,Oe(t),null;case 10:return Bs(t.type),Oe(t),null;case 19:if(G0(t),i=t.memoizedState,i===null)return Oe(t),null;if(s=(t.flags&128)!==0,a=i.rendering,a===null)if(s)Dl(i,!1);else{if(Qe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=Uh(e),a!==null){for(t.flags|=128,Dl(i,!1),e=a.updateQueue,t.updateQueue=e,Zu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)jx(n,e),n=n.sibling;return rc(t,Rn.current&1|2),Kt&&Os(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&mi()>kh&&(t.flags|=128,s=!0,Dl(i,!1),t.lanes=4194304)}else{if(!s)if(e=Uh(a),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,Zu(t,e),Dl(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!a.alternate&&!Kt)return Oe(t),null}else 2*mi()-i.renderingStartTime>kh&&n!==536870912&&(t.flags|=128,s=!0,Dl(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(e=i.last,e!==null?e.sibling=a:t.child=a,i.last=a)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=mi(),e.sibling=null,a=Rn.current,a=s?a&1|2:a&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||Kt?rc(t,a):(n=a,Pe(Dn,t),Pe(Rn,n),Bn===null&&(Bn=t)),Kt&&Os(t,i.treeForkCount),e}return Oe(t),null;case 22:case 23:return fi(t),H0(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Oe(t),t.subtreeFlags&6&&(t.flags|=8192)):Oe(t),n=t.updateQueue,n!==null&&Zu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&Cn(fr),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Bs(on),Oe(t),null;case 25:return null;case 30:return t.flags|=33554432,Oe(t),null}throw Error(et(156,t.tag))}function XA(e,t){switch(I0(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Bs(on),xo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return bh(t),null;case 31:if(t.memoizedState!==null){if(fi(t),t.alternate===null)throw Error(et(340));mr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(fi(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(et(340));mr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return G0(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return xo(),null;case 10:return Bs(t.type),null;case 22:case 23:return fi(t),H0(),e!==null&&Cn(fr),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Bs(on),null;case 25:return null;default:return null}}function QS(e,t){switch(I0(t),t.tag){case 3:Bs(on),xo();break;case 26:case 27:case 5:bh(t);break;case 4:xo();break;case 31:t.memoizedState!==null&&fi(t);break;case 13:fi(t);break;case 19:G0(t);break;case 10:Bs(t.type);break;case 22:case 23:fi(t),H0(),e!==null&&Cn(fr);break;case 24:Bs(on)}}function bc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Se(t,t.return,o)}}function Pa(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(d){Se(s,l,d)}}}i=i.next}while(i!==a)}}catch(d){Se(t,t.return,d)}}function jS(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{lS(t,n)}catch(i){Se(e,e.return,i)}}}function $S(e,t,n){n.props=Sr(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Se(e,t,i)}}function as(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var s=e.stateNode,a=Fs(e.memoizedProps,s);(s.ref===null||s.ref.name!==a)&&(s.ref=kM(a)),i=s.ref;break;case 7:if(e.stateNode===null){var r=new xi(e);ri(e.child,!1,Lw,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){Se(e,t,o)}}function En(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){Se(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){Se(e,t,s)}else n.current=null}function zh(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)YM(e.stateNode,t[n])}function Ay(e){for(var t=e.return;t!==null&&(sg(t)&&YM(e.stateNode,t.stateNode),!ig(t));)t=t.return}function Jl(e){for(var t=e.return;t!==null&&(sg(t)&&Uw(e.stateNode,t.stateNode),!ig(t));)t=t.return}function ig(e){return e.tag===5||e.tag===3||e.tag===27}function sg(e){return e&&e.tag===7&&e.stateNode!==null}function Ym(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Se(e,e.return,s)}}function $p(e,t,n){try{var i=e.stateNode;pw(i,e.type,n,t),i[oi]=t}catch(s){Se(e,e.return,s)}}function tM(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Fa(e.type)||e.tag===4}function tm(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||tM(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Fa(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Zm(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(s,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(s),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ls)),zh(e,i),he=!0;else if(s!==4&&(s===27&&(zh(e,i),i=null,Fa(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Zm(e,t,n,i),e=e.sibling;e!==null;)Zm(e,t,n,i),e=e.sibling}function Fh(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?n.insertBefore(s,t):n.appendChild(s),zh(e,i),he=!0;else if(s!==4&&(s===27&&(zh(e,i),i=null,Fa(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Fh(e,t,n,i),e=e.sibling;e!==null;)Fh(e,t,n,i),e=e.sibling}function eM(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);Nn(t,i,n),t[An]=e,t[oi]=n}catch(a){Se(e,e.return,a)}}var Hh=!1,di=null;function wy(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Hh=!0)}var rs=null;function Cy(){var e=rs;return rs=null,e}var ii=0;function Po(e,t,n,i,s){return ii=0,nM(e.child,t,n,i,s)}function nM(e,t,n,i,s){for(var a=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=p0(r);i.push(o),o.view&&(a=!0)}else a||p0(r).view&&(a=!0);Hh=!0,HM(r,ii===0?t:t+"_"+ii,n),ii++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s||nM(e.child,t,n,i,s)&&(a=!0));e=e.sibling}return a}function ds(e,t){for(;e!==null;)e.tag===5?GM(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||ds(e.child,t)),e=e.sibling}function fh(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(fh(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(et(544));var n=t.name;t=Ws(t.default,t.share),t!=="none"&&(Po(e,n,t,null,!1)||ds(e.child,!1))}e=e.sibling}}function Jm(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,s=Fs(i,n),a=Ws(i.default,n.paired?i.share:i.enter);a!=="none"?Po(e,s,a,null,!1)?(fh(e),n.paired||t||Eo(e,i.onEnter)):ds(e.child,!1):fh(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Jm(e,t),e=e.sibling;else fh(e)}function Km(e){if(di!==null&&di.size!==0){var t=di;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var s=t.get(i);if(s!==void 0){var a=Ws(n.default,n.share);if(a!=="none"&&(Po(e,i,a,null,!1)?(a=e.stateNode,s.paired=a,a.paired=s,Eo(e,n.onShare)):ds(e.child,!1)),t.delete(i),t.size===0)break}}}Km(e)}e=e.sibling}}}function Qm(e){if(e.tag===30){var t=e.memoizedProps,n=Fs(t,e.stateNode),i=di!==null?di.get(n):void 0,s=Ws(t.default,i!==void 0?t.share:t.exit);s!=="none"&&(Po(e,n,s,null,!1)?i!==void 0?(s=e.stateNode,i.paired=s,s.paired=i,di.delete(n),Eo(e,t.onShare)):Eo(e,t.onExit):ds(e.child,!1)),di!==null&&Km(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Qm(e),e=e.sibling;else di!==null&&Km(e)}function iM(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Fs(t,e.stateNode);t=Ws(t.default,t.update),e.flags&=-5,t!=="none"&&Po(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&iM(e);e=e.sibling}}function jm(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,ds(e.child,!1))}jm(e)}e=e.sibling}}function dh(e){if(e.tag===30)e.stateNode.paired=null,ds(e.child,!1),jm(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)dh(e),e=e.sibling;else jm(e)}function sM(e){for(e=e.child;e!==null;)e.tag===30?ds(e.child,!1):(e.subtreeFlags&33554432)!==0&&sM(e),e=e.sibling}function ag(e,t,n,i,s,a,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(a!==null&&ii<a.length){var c=a[ii],d=p0(l);(c.view||d.view)&&(o=!0);var p;if(p=(e.flags&4)===0)if(d.clip)p=!0;else{p=c.rect;var u=d.rect;p=p.y!==u.y||p.x!==u.x||p.height!==u.height||p.width!==u.width}p&&(e.flags|=4),d.abs?d=!c.abs:(c=c.rect,d=d.rect,d=c.height!==d.height||c.width!==d.width),d&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&HM(l,ii===0?n:n+"_"+ii,s),o&&(e.flags&4)!==0||(rs===null&&(rs=[]),rs.push(l,ii===0?i:i+"_"+ii,t.memoizedProps)),ii++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:ag(e,t.child,n,i,s,a,r)&&(o=!0));t=t.sibling}return o}function aM(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,s=Fs(n,i),a=Ws(n.default,n.update);if(t){i=i.clones;var r=i===null?null:i.map(xw)}else r=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;ii=0,s=ag(i,o,s,s,a,r,!1),(e.flags&4)!==0&&s&&(t||Eo(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&aM(e,t);e=e.sibling}}var vn=!1,_e=!1,ns=!1,em=!1,Ry=typeof WeakSet=="function"?WeakSet:Set,yn=null,is=!1,Fl=!1,Gh=!1,$m=!1;function WA(e,t,n){if(e=e.containerInfo,h0=Do,e=Xx(e),D0(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var s=i.getSelection&&i.getSelection();if(s&&s.rangeCount!==0){i=s.anchorNode;var a=s.anchorOffset,r=s.focusNode;s=s.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,d=0,p=0,u=e,f=null;e:for(;;){for(var m;u!==i||a!==0&&u.nodeType!==3||(l=o+a),u!==r||s!==0&&u.nodeType!==3||(c=o+s),u.nodeType===3&&(o+=u.nodeValue.length),(m=u.firstChild)!==null;)f=u,u=m;for(;;){if(u===e)break e;if(f===i&&++d===a&&(l=o),f===r&&++p===s&&(c=o),(m=u.nextSibling)!==null)break;u=f,f=u.parentNode}u=m}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(f0={focusedElem:e,selectionRange:i},Do=!1,n=(n&335544064)===n,yn=t,t=n?9270:1024;yn!==null;){if(e=yn,n&&(i=e.deletions,i!==null))for(a=0;a<i.length;a++)n&&Qm(i[a]);if(e.alternate===null&&(e.flags&2)!==0)n&&wy(e),Ju(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&Qm(i),Ju(n);continue}else if(i!==null&&i.memoizedState!==null){n&&wy(e),Ju(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,yn=i):(n&&iM(e),Ju(n))}}di=null}function Ju(e){for(;yn!==null;){var t=yn,n=e,i=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&i!==null){n=void 0,s=i.memoizedProps,i=i.memoizedState;var a=t.stateNode;try{var r=Sr(t.type,s);n=a.getSnapshotBeforeUpdate(r,i),a.__reactInternalSnapshotBeforeUpdate=n}catch(o){Se(t,t.return,o)}}break;case 3:if((s&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)m0(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":m0(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Fs(i.memoizedProps,i.stateNode),s=t.memoizedProps,s=Ws(s.default,s.update),s!=="none"&&Po(i,n,s,i.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error(et(163))}if(i=t.sibling,i!==null){i.return=t.return,yn=i;break}yn=t.return}}function rM(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:ss(e,n),i&4&&bc(5,n);break;case 1:if(ss(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){Se(n,n.return,r)}else{var s=Sr(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Se(n,n.return,r)}}i&64&&jS(n),i&512&&as(n,n.return);break;case 3:if(ss(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{lS(e,t)}catch(r){Se(n,n.return,r)}}break;case 27:t===null&&i&4&&eM(n);case 26:case 5:ss(e,n),t===null&&i&4&&Ym(n),i&512&&as(n,n.return);break;case 12:ss(e,n);break;case 31:ss(e,n),i&4&&uM(e,n);break;case 13:ss(e,n),i&4&&hM(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=iw.bind(null,n),Pw(e,n))));break;case 22:if(i=n.memoizedState!==null||vn,!i){var a=t!==null&&t.memoizedState!==null||_e;t=vn,s=_e,vn=i,(_e=a)&&!s?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),Gi(e,n,i)):ss(e,n),vn=t,_e=s}break;case 30:ss(e,n),i&512&&as(n,n.return);break;case 7:i&512&&as(n,n.return);default:ss(e,n)}}function t0(e,t){for(e=e.child;e!==null;)oM(e,t),e=e.sibling}function oM(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var s=e.stateNode,a=e.memoizedProps.style,r=a!=null&&a.hasOwnProperty("display")?a.display:null;s.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){Se(e,e.return,l)}e0(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,he=!0}catch(l){Se(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?Wy(o,!0):Wy(e.stateNode,!1)}catch(l){Se(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&t0(e,t);break;default:t0(e,t)}}function e0(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:oM(n,i);break t;case 22:n.memoizedState===null&&e0(n,i);break t;default:e0(n,i)}}e=e.sibling}}function lM(e){var t=e.alternate;t!==null&&(e.alternate=null,lM(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Qh(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ge=null,ei=!1;function Hi(e,t,n){for(n=n.child;n!==null;)cM(e,t,n),n=n.sibling}function cM(e,t,n){if(gi&&typeof gi.onCommitFiberUnmount=="function")try{gi.onCommitFiberUnmount(gc,n)}catch{}switch(n.tag){case 26:_e||En(n,t),Hi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!_e&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:_e||En(n,t),Jl(n);var i=Ge,s=ei;Fa(n.type)&&(Ge=n.stateNode,ei=!1),Hi(e,t,n),KM(n.stateNode,n.type,n.memoizedProps),Ge=i,ei=s;break;case 5:_e||En(n,t),Jl(n);case 6:if(n.tag===6&&Jl(n),i=Ge,s=ei,Ge=null,Hi(e,t,n),Ge=i,ei=s,Ge!==null)if(ei)try{(Ge.nodeType===9?Ge.body:Ge.nodeName==="HTML"?Ge.ownerDocument.body:Ge).removeChild(n.stateNode),he=!0}catch(a){Se(n,t,a)}else try{Ge.removeChild(n.stateNode),he=!0}catch(a){Se(n,t,a)}break;case 18:Ge!==null&&(ei?(e=Ge,Xy(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Lo(e)):Xy(Ge,n.stateNode));break;case 4:i=Ge,s=ei,Ge=n.stateNode.containerInfo,ei=!0,Hi(e,t,n),Ge=i,ei=s;break;case 0:case 11:case 14:case 15:Pa(2,n,t),_e||Pa(4,n,t),Hi(e,t,n);break;case 1:_e||(En(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&$S(n,t,i)),Hi(e,t,n);break;case 21:Hi(e,t,n);break;case 22:_e=(i=_e)||n.memoizedState!==null,Hi(e,t,n),_e=i;break;case 30:En(n,t),Hi(e,t,n);break;case 7:_e||En(n,t),Hi(e,t,n);break;default:Hi(e,t,n)}}function uM(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Lo(e)}catch(n){Se(t,t.return,n)}}}function hM(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Lo(e)}catch(n){Se(t,t.return,n)}}function qA(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Ry),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Ry),t;default:throw Error(et(435,e.tag))}}function Ku(e,t){var n=qA(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=sw.bind(null,e,i);i.then(s,s)}})}function Yn(e,t,n){var i=t.deletions;if(i!==null)for(var s=0;s<i.length;s++){var a=i[s],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(Fa(l.type)){Ge=l.stateNode,ei=!1;break t}break;case 5:Ge=l.stateNode,ei=!1;break t;case 3:case 4:Ge=l.stateNode.containerInfo,ei=!0;break t}l=l.return}if(Ge===null)throw Error(et(160));cM(r,o,a),Ge=null,ei=!1,r=a.alternate,r!==null&&(r.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)fM(t,e,n),t=t.sibling}var Vi=null;function fM(e,t,n){var i=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var a=0;a<i.length;a++){var r=i[a];r.ref.impl=r.nextImpl}Yn(t,e,n),Zn(e),s&4&&(Pa(3,e,e.return),bc(3,e),Pa(5,e,e.return));break;case 1:Yn(t,e,n),Zn(e),s&512&&(_e||i===null||En(i,i.return)),s&64&&vn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=Vi,Yn(t,e,n),Zn(e),s&512&&(_e||i===null||En(i,i.return)),s&4)if(s=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(vn)e.stateNode=FM(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,s=a.ownerDocument||a;e:switch(t){case"title":i=s.getElementsByTagName("title")[0],(!i||i[yc]||i[An]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=s.createElement(t),s.head.insertBefore(i,s.querySelector("head > title"))),Nn(i,t,n),i[An]=e,xn(i),t=i;break t;case"link":if(a=$y("link","href",s).get(t+(n.href||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(r,1);break e}}i=s.createElement(t),Nn(i,t,n),s.head.appendChild(i);break;case"meta":if(a=$y("meta","content",s).get(t+(n.content||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){a.splice(r,1);break e}}i=s.createElement(t),Nn(i,t,n),s.head.appendChild(i);break;default:throw Error(et(468,t))}i[An]=e,xn(i),t=i}e.stateNode=t}else vn||v0(a,e.type,e.stateNode);else e.stateNode=jy(a,n,e.memoizedProps);else s!==n?(s===null?(t=i.stateNode,t===null||_e||t.parentNode.removeChild(t)):s.count--,n===null?vn||v0(a,e.type,e.stateNode):jy(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&$p(e,e.memoizedProps,i.memoizedProps);break;case 27:Yn(t,e,n),Zn(e),s&512&&(_e||i===null||En(i,i.return)),i!==null&&s&4&&$p(e,e.memoizedProps,i.memoizedProps);break;case 5:if(a=ns,ns=!1,Yn(t,e,n),ns=a,Zn(e),s&512&&(_e||i===null||En(i,i.return)),e.flags&32){t=e.stateNode;try{Mo(t,""),he=!0}catch(d){Se(e,e.return,d)}}s&4&&e.stateNode!=null&&(t=e.memoizedProps,$p(e,t,i!==null?i.memoizedProps:t)),s&1024&&(em=!0);break;case 6:if(Yn(t,e,n),Zn(e),s&4){if(e.stateNode===null)throw Error(et(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,he=!0}catch(d){Se(e,e.return,d)}}break;case 3:if(he=!1,_h=null,a=Vi,Vi=hc(t.containerInfo),Yn(t,e,n),Vi=a,Zn(e),s&4&&i!==null&&i.memoizedState.isDehydrated)try{Lo(t.containerInfo)}catch(d){Se(e,e.return,d)}em&&(em=!1,dM(e)),he=!1;break;case 4:s=ns,ns=vn,i=Iv(),a=Vi,Vi=hc(e.stateNode.containerInfo),Yn(t,e,n),Zn(e),Vi=a,he&&Fl&&(Gh=!0),he=i,ns=s;break;case 12:Yn(t,e,n),Zn(e);break;case 31:Yn(t,e,n),Zn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ku(e,t)));break;case 13:Yn(t,e,n),Zn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(hf=mi()),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ku(e,t)));break;case 22:a=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=vn,l=_e,c=ns;vn=o||a,ns=c||a,_e=l||r,Yn(t,e,n),_e=l,ns=c,vn=o,Zn(e),s&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||i===null||r||vn||_e||(t=r||_e,n=vn,i=_e,vn=a||vn,_e=t,da(e,2),vn=n,_e=i),!a&&ns||t0(e,a)),s&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Ku(e,n))));break;case 19:Yn(t,e,n),Zn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ku(e,t)));break;case 30:s&512&&(_e||i===null||En(i,i.return)),s=Iv(),a=Fl,r=(n&335544064)===n,o=e.memoizedProps,Fl=r&&Ws(o.default,o.update)!=="none",Yn(t,e,n),Zn(e),r&&i!==null&&he&&(e.flags|=4),Fl=a,he=s;break;case 21:break;case 7:s&512&&(_e||i===null||En(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Yn(t,e,n),Zn(e)}}function Zn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(tM(i)){n=i;break}i=i.return}i=null;for(var s=e.return;s!==null;){if(sg(s)){var a=s.stateNode;i===null?i=[a]:i.push(a)}if(ig(s))break;s=s.return}var r=i;if(n==null)throw Error(et(160));switch(n.tag){case 27:var o=n.stateNode,l=tm(e);Fh(e,l,o,r);break;case 5:var c=n.stateNode;n.flags&32&&(Mo(c,""),n.flags&=-33);var d=tm(e);Fh(e,d,c,r);break;case 3:case 4:var p=n.stateNode.containerInfo,u=tm(e);Zm(e,u,p,r);break;default:throw Error(et(161))}}catch(f){Se(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function dM(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;dM(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Do=!0,t.reset(),Do=!1),e=e.sibling}}function Yr(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)pM(t,e),t=t.sibling;else aM(t,!1)}function pM(e,t){var n=e.alternate;if(n===null)Jm(e,!1);else switch(e.tag){case 3:if($m=is=!1,Cy(),Yr(t,e),!is&&!Gh){if(e=rs,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var s=e[i+1];GM(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),$m=!0}rs=null;break;case 5:Yr(t,e);break;case 4:i=is,is=!1,Yr(t,e),is&&(Gh=!0),is=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Jm(e,!1):Yr(t,e));break;case 30:i=is,s=Cy(),is=!1,Yr(t,e),is&&(e.flags|=4);var a=e.memoizedProps,r=e.stateNode;t=Fs(a,r),r=Fs(n.memoizedProps,r);var o=Ws(a.default,a.update);o==="none"?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,ii=0,t=ag(e,n,t,r,o,a,!0),ii!==(a===null?0:a.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Eo(e,e.memoizedProps.onUpdate),rs=s):s!==null&&(s.push.apply(s,rs),rs=s),is=(e.flags&32)!==0?!0:i;break;default:Yr(t,e)}}function ss(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)rM(e,t.alternate,t),t=t.sibling}function da(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:Pa(4,n,n.return),da(n,i);break;case 1:En(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&$S(n,n.return,s),da(n,i);break;case 27:(i&2)!==0&&KM(n.stateNode,n.type,n.memoizedProps);case 5:En(n,n.return),n.tag!==5&&n.tag!==27||Jl(n),da(n,i);break;case 6:Jl(n);break;case 26:En(n,n.return),s=n.stateNode,n.memoizedState!==null||s===null||_e||s.parentNode.removeChild(s),da(n,i);break;case 22:n.memoizedState===null&&da(n,i);break;case 30:En(n,n.return),da(n,i);break;case 7:En(n,n.return);default:da(n,i)}e=e.sibling}}function Gi(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags,o=(n&1)!==0;switch(a.tag){case 0:case 11:case 15:Gi(s,a,n),bc(4,a);break;case 1:if(Gi(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(d){Se(i,i.return,d)}if(i=a,s=i.updateQueue,s!==null){var l=i.stateNode;try{var c=s.shared.hiddenCallbacks;if(c!==null)for(s.shared.hiddenCallbacks=null,s=0;s<c.length;s++)oS(c[s],l)}catch(d){Se(i,i.return,d)}}o&&r&64&&jS(a),as(a,a.return);break;case 27:(n&2)!==0&&eM(a);case 5:a.tag!==5&&a.tag!==27||Ay(a),Gi(s,a,n),o&&i===null&&r&4&&Ym(a),as(a,a.return);break;case 6:Ay(a);break;case 26:l=a.stateNode,a.memoizedState!==null||l===null||vn||v0(hc(l.ownerDocument),a.type,l),Gi(s,a,n),o&&i===null&&r&4&&Ym(a),as(a,a.return);break;case 12:Gi(s,a,n);break;case 31:Gi(s,a,n),o&&r&4&&uM(s,a);break;case 13:Gi(s,a,n),o&&r&4&&hM(s,a);break;case 22:a.memoizedState===null&&Gi(s,a,n),as(a,a.return);break;case 30:Gi(s,a,n),as(a,a.return);break;case 7:as(a,a.return);default:Gi(s,a,n)}t=t.sibling}}function rg(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Sc(n))}function og(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Sc(e))}function wi(e,t,n,i){var s=(n&335544064)===n;if(t.subtreeFlags&(s?10262:10256))for(t=t.child;t!==null;)mM(e,t,n,i),t=t.sibling;else s&&sM(t)}function mM(e,t,n,i){var s=(n&335544064)===n;s&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&dh(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:wi(e,t,n,i),a&2048&&bc(9,t);break;case 1:wi(e,t,n,i);break;case 3:wi(e,t,n,i),s&&$m&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Sc(a)));break;case 12:if(a&2048){wi(e,t,n,i),a=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(c){Se(t,t.return,c)}}else wi(e,t,n,i);break;case 31:wi(e,t,n,i);break;case 13:wi(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(s&&o!==null&&o.memoizedState===null&&dh(o),r._visibility&2?wi(e,t,n,i):Kl(e,t)):(s&&o!==null&&o.memoizedState!==null&&dh(t),r._visibility&2?wi(e,t,n,i):(r._visibility|=2,Jr(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),a&2048&&rg(o,t);break;case 24:wi(e,t,n,i),a&2048&&og(t.alternate,t);break;case 30:s&&(a=t.alternate,a!==null&&(ds(a.child,!0),ds(t.child,!0))),wi(e,t,n,i);break;default:wi(e,t,n,i)}}function Jr(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:Jr(a,r,o,l,s),bc(8,r);break;case 23:break;case 22:var d=r.stateNode;r.memoizedState!==null?d._visibility&2?Jr(a,r,o,l,s):Kl(a,r):(d._visibility|=2,Jr(a,r,o,l,s)),s&&c&2048&&rg(r.alternate,r);break;case 24:Jr(a,r,o,l,s),s&&c&2048&&og(r.alternate,r);break;default:Jr(a,r,o,l,s)}t=t.sibling}}function Kl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:Kl(n,i),s&2048&&rg(i.alternate,i);break;case 24:Kl(n,i),s&2048&&og(i.alternate,i);break;default:Kl(n,i)}t=t.sibling}}var or=8192;function sr(e,t,n){if(e.subtreeFlags&or)for(e=e.child;e!==null;)gM(e,t,n),e=e.sibling}function gM(e,t,n){switch(e.tag){case 26:sr(e,t,n),e.flags&or&&(e.memoizedState!==null?Kw(n,Vi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&ex(n,e)));break;case 5:sr(e,t,n),e.flags&or&&(e=e.stateNode,(t&335544128)===t&&ex(n,e));break;case 3:case 4:var i=Vi;Vi=hc(e.stateNode.containerInfo),sr(e,t,n),Vi=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=or,or=16777216,sr(e,t,n),or=i):sr(e,t,n));break;case 30:if((e.flags&or)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var s=e.stateNode;s.paired=null,di===null&&(di=new Map),di.set(i,s)}sr(e,t,n);break;default:sr(e,t,n)}}function _M(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ll(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];yn=i,yM(i,e)}_M(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)vM(e),e=e.sibling}function vM(e){switch(e.tag){case 0:case 11:case 15:Ll(e),e.flags&2048&&Pa(9,e,e.return);break;case 3:Ll(e);break;case 12:Ll(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,ph(e)):Ll(e);break;default:Ll(e)}}function ph(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];yn=i,yM(i,e)}_M(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Pa(8,t,t.return),ph(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,ph(t));break;default:ph(t)}e=e.sibling}}function yM(e,t){for(;yn!==null;){var n=yn;switch(n.tag){case 0:case 11:case 15:Pa(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Sc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,yn=i;else t:for(n=e;yn!==null;){i=yn;var s=i.sibling,a=i.return;if(lM(i),i===n){yn=null;break t}if(s!==null){s.return=a,yn=s;break t}yn=a}}}var YA={getCacheForType:function(e){var t=wn(on),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return wn(on).controller.signal}},ZA=typeof WeakMap=="function"?WeakMap:Map,pe=0,Ce=null,te=null,se=0,ye=0,ui=null,xa=!1,Bo=!1,lg=!1,ks=0,Qe=0,Ba=0,pr=0,Vh=0,pi=0,To=0,Ql=null,ni=null,n0=!1,hf=0,xM=0,kh=1/0,Xh=null,Ra=null,qe=0,Xi=null,Mr=null,fs=0,i0=0,s0=null,SM=null,_o=null,vo=null,yo=null,jl=0,mh=null;function vi(){return(pe&2)!==0&&se!==0?se&-se:Bt.T!==null?ug():Ex()}function MM(){if(pi===0)if((se&536870912)===0||Kt){var e=Bu;Bu<<=1,(Bu&3932160)===0&&(Bu=262144),pi=e}else pi=536870912;return e=Dn.current,e!==null&&(e.flags|=32),pi}function Eo(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=kM(Fs(e.memoizedProps,n))),vo===null&&(vo=[]),vo.push(t.bind(null,i))}}function ai(e,t,n){(e===Ce&&(ye===2||ye===9)||e.cancelPendingCommit!==null)&&(Ao(e,0),Sa(e,se,pi,!1)),vc(e,n),((pe&2)===0||e!==Ce)&&(e===Ce&&((pe&2)===0&&(pr|=n),Qe===4&&Sa(e,se,pi,!1)),ms(e))}function bM(e,t,n){if((pe&6)!==0)throw Error(et(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||_c(e,t),s=i?QA(e,t):nm(e,t,!0),a=i;do{if(s===0){Bo&&!i&&Sa(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!JA(n)){s=nm(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=Ql;var l=o.current.memoizedState.isDehydrated;if(l&&(Ao(o,r).flags|=256),r=nm(o,r,!1),r!==2&&r!==6){if(lg&&!l){o.errorRecoveryDisabledLanes|=a,pr|=a,s=4;break t}a=ni,ni=s,a!==null&&(ni===null?ni=a:ni.push.apply(ni,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Ao(e,0),Sa(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(et(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Sa(i,t,pi,!xa);break t;case 2:ni=null;break;case 3:case 5:break;default:throw Error(et(329))}if((t&62914560)===t&&(s=hf+300-mi(),10<s)){if(Sa(i,t,pi,!xa),Kh(i,0,!0)!==0)break t;fs=t,i.timeoutHandle=fg(Ny.bind(null,i,n,ni,Xh,n0,t,pi,pr,To,xa,a,"Throttled",-0,0),s);break t}Ny(i,n,ni,Xh,n0,t,pi,pr,To,xa,a,null,-0,0)}}break}while(!0);ms(e)}function Ny(e,t,n,i,s,a,r,o,l,c,d,p,u,f){e.timeoutHandle=-1;var m=t.subtreeFlags,S=(a&335544064)===a;if(p=null,(S||m&8192||(m&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ls},di=null,gM(t,a,p),S&&(m=p,S=e.containerInfo,S=(S.nodeType===9?S:S.ownerDocument).__reactViewTransition,S!=null&&(m.count++,m.waitingForViewTransition=!0,m=fc.bind(m),S.finished.then(m,m))),m=(a&62914560)===a?hf-mi():(a&4194048)===a?xM-mi():0,m=Qw(p,m),m!==null)){fs=a,e.cancelPendingCommit=m(Ly.bind(null,e,t,a,n,i,s,r,o,l,c,d,p,null,u,f)),Sa(e,a,r,!c);return}Ly(e,t,a,n,i,s,r,o,l,c,d,p)}function JA(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!yi(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Sa(e,t,n,i){t=xx(e,t),t&=~Vh,t&=~pr,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-_i(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&Mx(e,n,t)}function ff(){return(pe&6)===0?(Tc(0,!1),!1):!0}function cg(){if(te!==null){if(ye===0)var e=te.return;else e=te,Is=wr=null,q0(e),po=null,ac=0,e=te;for(;e!==null;)QS(e.alternate,e),e=e.return;te=null}}function Ao(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_w(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),fs=0,cg(),Ce=e,te=n=Ps(e.current,null),se=t,ye=0,ui=null,xa=!1,Bo=_c(e,t),lg=!1,To=pi=Vh=pr=Ba=Qe=0,ni=Ql=null,n0=!1,ks=xx(e,t),ef(),n}function TM(e,t){Zt=null,Bt.H=Ph,t===Io||t===af?(t=iy(),ye=3):t===z0?(t=iy(),ye=4):ye=t===tg?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,ui=t,te===null&&(Qe=1,Bh(e,Li(t,e.current)))}function EM(){var e=Dn.current;return e===null?!0:(se&4194048)===se?Bn===null:(se&62914560)===se||(se&536870912)!==0?e===Bn:!1}function AM(){var e=Bt.H;return Bt.H=Ph,e===null?Ph:e}function wM(){var e=Bt.A;return Bt.A=YA,e}function Wh(){Qe=4,xa||(se&4194048)!==se&&Dn.current!==null||(Bo=!0),(Ba&134217727)===0&&(pr&134217727)===0||Ce===null||Sa(Ce,se,pi,!1)}function nm(e,t,n){var i=pe;pe|=2;var s=AM(),a=wM();(Ce!==e||se!==t)&&(Xh=null,Ao(e,t)),t=!1;var r=Qe;t:do try{if(ye!==0&&te!==null){var o=te,l=ui;switch(ye){case 8:cg(),r=6;break t;case 3:case 2:case 9:case 6:Dn.current===null&&(t=!0);var c=ye;if(ye=0,ui=null,lo(e,o,l,c),n&&Bo){r=0;break t}break;default:c=ye,ye=0,ui=null,lo(e,o,l,c)}}KA(),r=Qe;break}catch(d){TM(e,d)}while(!0);return t&&e.shellSuspendCounter++,Is=wr=null,pe=i,Bt.H=s,Bt.A=a,te===null&&(Ce=null,se=0,ef()),r}function KA(){for(;te!==null;)CM(te)}function QA(e,t){var n=pe;pe|=2;var i=AM(),s=wM();Ce!==e||se!==t?(Xh=null,kh=mi()+500,Ao(e,t)):Bo=_c(e,t);t:do try{if(ye!==0&&te!==null){t=te;var a=ui;e:switch(ye){case 1:ye=0,ui=null,lo(e,t,a,1);break;case 2:case 9:if(ny(a)){ye=0,ui=null,Dy(t);break}t=function(){ye!==2&&ye!==9||Ce!==e||(ye=7),ms(e)},a.then(t,t);break t;case 3:ye=7;break t;case 4:ye=5;break t;case 7:ny(a)?(ye=0,ui=null,Dy(t)):(ye=0,ui=null,lo(e,t,a,7));break;case 5:var r=null;switch(te.tag){case 26:r=te.memoizedState;case 5:case 27:var o=te;if(r?$M(r):o.stateNode.complete){ye=0,ui=null;var l=o.sibling;if(l!==null)te=l;else{var c=o.return;c!==null?(te=c,df(c)):te=null}break e}}ye=0,ui=null,lo(e,t,a,5);break;case 6:ye=0,ui=null,lo(e,t,a,6);break;case 8:cg(),Qe=6;break t;default:throw Error(et(462))}}jA();break}catch(d){TM(e,d)}while(!0);return Is=wr=null,Bt.H=i,Bt.A=s,pe=n,te!==null?0:(Ce=null,se=0,ef(),Qe)}function jA(){for(;te!==null&&!mE();)CM(te)}function CM(e){var t=KS(e.alternate,e,ks);e.memoizedProps=e.pendingProps,t===null?df(e):te=t}function Dy(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=yy(n,t,t.pendingProps,t.type,void 0,se);break;case 11:t=yy(n,t,t.pendingProps,t.type.render,t.ref,se);break;case 5:q0(t);var i=t;i===Sn&&(Kt?(Rh(i),i.tag===5&&i.stateNode!=null&&(Ie=i.stateNode)):(Rh(i),Kt=!0));default:QS(n,t),t=te=jx(t,ks),t=KS(n,t,ks)}e.memoizedProps=e.pendingProps,t===null?df(e):te=t}function lo(e,t,n,i){Is=wr=null,q0(t),po=null,ac=0;var s=t.return;try{if(FA(e,s,t,n,se)){Qe=1,Bh(e,Li(n,e.current)),te=null;return}}catch(a){if(s!==null)throw te=s,a;Qe=1,Bh(e,Li(n,e.current)),te=null;return}t.flags&32768?(Kt||i===1?e=!0:Bo||(se&536870912)!==0?e=!1:(xa=e=!0,(i===2||i===9||i===3||i===6)&&(i=Dn.current,i!==null&&i.tag===13&&(i.flags|=16384))),RM(t,e)):df(t)}function df(e){var t=e;do{if((t.flags&32768)!==0){RM(t,xa);return}e=t.return;var n=kA(t.alternate,t,ks);if(n!==null){te=n;return}if(t=t.sibling,t!==null){te=t;return}te=t=e}while(t!==null);Qe===0&&(Qe=5)}function RM(e,t){do{var n=XA(e.alternate,e);if(n!==null){n.flags&=32767,te=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){te=e;return}te=e=n}while(e!==null);Qe=6,te=null}function Ly(e,t,n,i,s,a,r,o,l,c,d,p){e.cancelPendingCommit=null;do pf();while(qe!==0);if((pe&6)!==0)throw Error(et(327));if(t!==null){if(t===e.current)throw Error(et(177));e===Ce&&(te=Ce=null,se=0),Mr=t,Xi=e,fs=n,s0=s,SM=i,$A(e,t,n,r,o,l,p)}}function $A(e,t,n,i,s,a,r){var o=t.lanes|t.childLanes;if(i0=o,o|=L0,EE(e,n,o,i,s,a),vo=null,(n&335544064)===n?(yo=wA(e),i=10262):(yo=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,aw(Th,function(){return l0(),null})):(e.callbackNode=null,e.callbackPriority=0),Hh=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Bt.T,Bt.T=null,s=me.p,me.p=2,a=pe,pe|=4;try{WA(e,t,n)}finally{pe=a,me.p=s,Bt.T=i}}qe=1,Hh?_o=bw(r,e.containerInfo,yo,a0,r0,ew,o0,l0,tw,null,null):(a0(),r0(),o0())}function tw(e){if(qe!==0){var t=Xi.onRecoverableError;t(e,{componentStack:null})}}function ew(){qe===3&&(qe=0,pM(Mr,Xi),qe=4)}function a0(){if(qe===1){qe=0;var e=Xi,t=Mr,n=fs,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=Bt.T,Bt.T=null;var s=me.p;me.p=2;var a=pe;pe|=4;try{Fl=Gh=!1,fM(t,e,n),n=f0;var r=Xx(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&kx(o.ownerDocument.documentElement,o)){if(l!==null&&D0(o)){var c=l.start,d=l.end;if(d===void 0&&(d=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(d,o.value.length);else{var p=o.ownerDocument||document,u=p&&p.defaultView||window;if(u.getSelection){var f=u.getSelection(),m=o.textContent.length,S=Math.min(l.start,m),_=l.end===void 0?S:Math.min(l.end,m);!f.extend&&S>_&&(r=_,_=S,S=r);var h=Zv(o,S),g=Zv(o,_);if(h&&g&&(f.rangeCount!==1||f.anchorNode!==h.node||f.anchorOffset!==h.offset||f.focusNode!==g.node||f.focusOffset!==g.offset)){var x=p.createRange();x.setStart(h.node,h.offset),f.removeAllRanges(),S>_?(f.addRange(x),f.extend(g.node,g.offset)):(x.setEnd(g.node,g.offset),f.addRange(x))}}}}for(p=[],f=o;f=f.parentNode;)f.nodeType===1&&p.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var y=p[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Do=!!h0,f0=h0=null}finally{pe=a,me.p=s,Bt.T=i}}e.current=t,qe=2}}function r0(){if(qe===2){qe=0;var e=Xi,t=Mr,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Bt.T,Bt.T=null;var i=me.p;me.p=2;var s=pe;pe|=4;try{rM(e,t.alternate,t)}finally{pe=s,me.p=i,Bt.T=n}}qe=3}}function o0(){if(qe===4||qe===3){qe=0;var e=_o;_o=null,gE();var t=Xi,n=Mr,i=fs,s=SM,a=(i&335544064)===i?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?qe=5:(qe=0,Mr=Xi=null,NM(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(Ra=null),E0(i),n=n.stateNode,gi&&typeof gi.onCommitFiberRoot=="function")try{gi.onCommitFiberRoot(gc,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=Bt.T,a=me.p,me.p=2,Bt.T=null;try{for(var r=t.onRecoverableError,o=0;o<s.length;o++){var l=s[o];r(l.value,{componentStack:l.stack})}}finally{Bt.T=n,me.p=a}}if(s=vo,r=yo,yo=null,s!==null&&(vo=null,r===null&&(r=[]),e!==null))for(l=0;l<s.length;l++)n=(0,s[l])(r),n!==void 0&&e.finished.finally(n);(fs&3)!==0&&pf(),ms(t),a=t.pendingLanes,(i&261930)!==0&&(a&42)!==0?t===mh?jl++:(jl=0,mh=t):(jl=0,mh=null),Tc(0,!1)}}function NM(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Sc(t)))}function pf(){return _o!==null&&(_o.skipTransition(),_o=null),a0(),r0(),o0(),l0()}function l0(){if(qe!==5)return!1;var e=Xi,t=i0;i0=0;var n=E0(fs),i=Bt.T,s=me.p;try{me.p=32>n?32:n,Bt.T=null,n=s0,s0=null;var a=Xi,r=fs;if(qe=0,Mr=Xi=null,fs=0,(pe&6)!==0)throw Error(et(331));var o=pe;if(pe|=4,vM(a.current),mM(a,a.current,r,n),pe=o,Tc(0,!1),gi&&typeof gi.onPostCommitFiberRoot=="function")try{gi.onPostCommitFiberRoot(gc,a)}catch{}return!0}finally{me.p=s,Bt.T=i,NM(e,t)}}function Uy(e,t,n){t=Li(n,t),t=Gm(e.stateNode,t,2),e=Aa(e,t,2),e!==null&&(vc(e,2),ms(e))}function Se(e,t,n){if(e.tag===3)Uy(e,e,n);else for(;t!==null;){if(t.tag===3){Uy(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ra===null||!Ra.has(i))){e=Li(n,e),n=WS(2),i=Aa(t,n,2),i!==null&&(qS(n,i,t,e),vc(i,2),ms(i));break}}t=t.return}}function im(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new ZA;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(lg=!0,s.add(n),e=nw.bind(null,e,t,n),t.then(e,e))}function nw(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ce===e&&(se&n)===n&&((Qe===4||Qe===3&&(se&62914560)===se&&300>mi()-hf)&&(pe&2)===0?Ao(e,0):Vh|=n,To===se&&(To=0)),ms(e)}function DM(e,t){t===0&&(t=Sx()),e=Ar(e,t),e!==null&&(vc(e,t),ms(e))}function iw(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),DM(e,n)}function sw(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(et(314))}i!==null&&i.delete(t),DM(e,n)}function aw(e,t){return b0(e,t)}var wo=null,Kr=null,c0=!1,qh=!1,sm=!1,Ma=0;function ms(e){e!==Kr&&e.next===null&&(Kr===null?wo=Kr=e:Kr=Kr.next=e),qh=!0,c0||(c0=!0,ow())}function Tc(e,t){if(!sm&&qh){sm=!0;do for(var n=!1,i=wo;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-_i(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Oy(i,a))}else a=se,a=Kh(i,i===Ce?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||_c(i,a)||(n=!0,Oy(i,a));i=i.next}while(n);sm=!1}}function rw(){LM()}function LM(){qh=c0=!1;var e=0;Ma!==0&&gw()&&(e=Ma);for(var t=mi(),n=null,i=wo;i!==null;){var s=i.next,a=UM(i,t);a===0?(i.next=null,n===null?wo=s:n.next=s,s===null&&(Kr=n)):(n=i,(e!==0||(a&3)!==0)&&(qh=!0)),i=s}qe!==0&&qe!==5||Tc(e,!1),Ma!==0&&(Ma=0)}function UM(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-_i(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=TE(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=Ce,n=se,n=Kh(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(ye===2||ye===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Pp(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||_c(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&Pp(i),E0(n)){case 2:case 8:n=vx;break;case 32:n=Th;break;case 268435456:n=yx;break;default:n=Th}return i=OM.bind(null,e),n=b0(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&Pp(i),e.callbackPriority=2,e.callbackNode=null,2}function OM(e,t){if(qe!==0&&qe!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(pf()&&e.callbackNode!==n)return null;var i=se;return i=Kh(e,e===Ce?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(bM(e,i,t),UM(e,mi()),e.callbackNode!=null&&e.callbackNode===n?OM.bind(null,e):null)}function Oy(e,t){if(pf())return null;bM(e,t,!0)}function ow(){vw(function(){(pe&6)!==0?b0(_x,rw):LM()})}function ug(){if(Ma===0){var e=vr;e===0&&(e=Pu,Pu<<=1,(Pu&261888)===0&&(Pu=256)),Ma=e}return Ma}function Iy(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ih(e)}function lw(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=Iy((s[oi]||null).action),r=i.submitter;r&&(t=(t=r[oi]||null)?Iy(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new jh("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Ma!==0){var l=new FormData(s,r);Fm(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=new FormData(s,r),Fm(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Qu=0;Qu<Cm.length;Qu++)ju=Cm[Qu],Py=ju.toLowerCase(),By=ju[0].toUpperCase()+ju.slice(1),Wi(Py,"on"+By);var ju,Py,By,Qu;Wi(qx,"onAnimationEnd");Wi(Yx,"onAnimationIteration");Wi(Zx,"onAnimationStart");Wi("dblclick","onDoubleClick");Wi("focusin","onFocus");Wi("focusout","onBlur");Wi(yA,"onTransitionRun");Wi(xA,"onTransitionStart");Wi(SA,"onTransitionCancel");Wi(Jx,"onTransitionEnd");So("onMouseEnter",["mouseout","mouseover"]);So("onMouseLeave",["mouseout","mouseover"]);So("onPointerEnter",["pointerout","pointerover"]);So("onPointerLeave",["pointerout","pointerover"]);Tr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Tr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Tr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Tr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Tr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Tr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var lc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),cw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(lc));function IM(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(d){Ah(d)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(d){Ah(d)}s.currentTarget=null,a=l}}}}function $t(e,t){var n=t[Dv];n===void 0&&(n=t[Dv]=new Set);var i=e+"__bubble";n.has(i)||(PM(t,e,2,!1),n.add(i))}function am(e,t,n){var i=0;t&&(i|=4),PM(n,e,i,t)}var $u="_reactListening"+Math.random().toString(36).slice(2);function hg(e){if(!e[$u]){e[$u]=!0,wx.forEach(function(n){n!=="selectionchange"&&(cw.has(n)||am(n,!1,e),am(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[$u]||(t[$u]=!0,am("selectionchange",!1,t))}}function PM(e,t,n,i){switch(rb(t)){case 2:var s=eC;break;case 8:s=nC;break;default:s=vg}n=s.bind(null,t,n,e),s=void 0,!Tm||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function rm(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=lr(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}Ix(function(){var c=a,d=w0(n),p=[];t:{var u=Kx.get(e);if(u!==void 0){var f=jh,m=e;switch(e){case"keypress":if(ah(n)===0)break t;case"keydown":case"keyup":f=JE;break;case"focusin":m="focus",f=Vp;break;case"focusout":m="blur",f=Vp;break;case"beforeblur":case"afterblur":f=Vp;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=Fv;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=BE;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=tA;break;case qx:case Yx:case Zx:f=HE;break;case Jx:f=nA;break;case"scroll":case"scrollend":f=IE;break;case"wheel":f=sA;break;case"copy":case"cut":case"paste":f=VE;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=Gv;break;case"submit":f=jE;break;case"toggle":case"beforetoggle":f=rA}var S=(t&4)!==0,_=!S&&(e==="scroll"||e==="scrollend"),h=S?u!==null?u+"Capture":null:u;S=[];for(var g=c,x;g!==null;){var y=g;if(x=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||x===null||h===null||(y=tc(g,h),y!=null&&S.push(cc(g,y,x))),_)break;g=g.return}0<S.length&&(u=new f(u,m,null,n,d),p.push({event:u,listeners:S}))}}if((t&7)===0){t:{if(f=e==="mouseover"||e==="pointerover",u=e==="mouseout"||e==="pointerout",f&&n!==bm&&(m=n.relatedTarget||n.fromElement)&&(lr(m)||m[Uo]))break t;(u||f)&&(m=d.window===d?d:(f=d.ownerDocument)?f.defaultView||f.parentWindow:window,u?(f=n.relatedTarget||n.toElement,u=c,f=f?lr(f):null,f!==null&&(_=mc(f),S=f.tag,f!==_||S!==5&&S!==27&&S!==6)&&(f=null)):(u=null,f=c),u!==f&&(S=Fv,y="onMouseLeave",h="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(S=Gv,y="onPointerLeave",h="onPointerEnter",g="pointer"),_=u==null?m:Bl(u),x=f==null?m:Bl(f),m=new S(y,g+"leave",u,n,d),m.target=_,m.relatedTarget=x,y=null,lr(d)===c&&(S=new S(h,g+"enter",f,n,d),S.target=x,S.relatedTarget=_,y=S),_=y,S=u&&f?hm(u,f,uw):null,u!==null&&zy(p,m,u,S,!1),f!==null&&_!==null&&zy(p,_,f,S,!0)))}t:{if(u=c?Bl(c):window,f=u.nodeName&&u.nodeName.toLowerCase(),f==="select"||f==="input"&&u.type==="file")var E=Wv;else if(Xv(u))if(Gx)E=gA;else{E=pA;var A=dA}else f=u.nodeName,!f||f.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&A0(c.elementType)&&(E=Wv):E=mA;if(E&&(E=E(e,c))){Hx(p,E,n,d);break t}A&&A(e,u,c)}switch(A=c?Bl(c):window,e){case"focusin":(Xv(A)||A.contentEditable==="true")&&(no=A,Am=c,Vl=null);break;case"focusout":Vl=Am=no=null;break;case"mousedown":wm=!0;break;case"contextmenu":case"mouseup":case"dragend":wm=!1,Jv(p,n,d);break;case"selectionchange":if(vA)break;case"keydown":case"keyup":Jv(p,n,d)}var v;if(N0)t:{switch(e){case"compositionstart":var b="onCompositionStart";break t;case"compositionend":b="onCompositionEnd";break t;case"compositionupdate":b="onCompositionUpdate";break t}b=void 0}else eo?zx(e,n)&&(b="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(b="onCompositionStart");b&&(Bx&&n.locale!=="ko"&&(eo||b!=="onCompositionStart"?b==="onCompositionEnd"&&eo&&(v=Px()):(va=d,C0="value"in va?va.value:va.textContent,eo=!0)),A=Yh(c,b),0<A.length&&(b=new Hv(b,e,null,n,d),p.push({event:b,listeners:A}),v?b.data=v:(v=Fx(n),v!==null&&(b.data=v)))),(v=lA?cA(e,n):uA(e,n))&&(b=Yh(c,"onBeforeInput"),0<b.length&&(A=new Hv("onBeforeInput","beforeinput",null,n,d),p.push({event:A,listeners:b}),A.data=v)),lw(p,e,c,n,d)}IM(p,t)})}function cc(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Yh(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=tc(e,n),s!=null&&i.unshift(cc(e,s,a)),s=tc(e,t),s!=null&&i.push(cc(e,s,a))),e.tag===3)return i;e=e.return}return[]}function uw(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function zy(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=tc(n,a),c!=null&&r.unshift(cc(n,c,l))):s||(c=tc(n,a),c!=null&&r.push(cc(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var hw=/\r\n?/g,fw=/\u0000|\uFFFD/g;function Fy(e){return(typeof e=="string"?e:""+e).replace(hw,`
`).replace(fw,"")}function BM(e,t){return t=Fy(t),Fy(e)===t}function xe(e,t,n,i,s,a){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||Mo(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&Mo(e,""+i);else return;break;case"className":Fu(e,"class",i);break;case"tabIndex":Fu(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Fu(e,n,i);break;case"style":Ox(e,i,a);return;case"data":if(t!=="object"){Fu(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=ih(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&xe(e,t,"name",s.name,s,null),xe(e,t,"formEncType",s.formEncType,s,null),xe(e,t,"formMethod",s.formMethod,s,null),xe(e,t,"formTarget",s.formTarget,s,null)):(xe(e,t,"encType",s.encType,s,null),xe(e,t,"method",s.method,s,null),xe(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=ih(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=ls);return;case"onScroll":i!=null&&$t("scroll",e);return;case"onScrollEnd":i!=null&&$t("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(et(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(et(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=ih(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":$t("beforetoggle",e),$t("toggle",e),nh(e,"popover",i);break;case"xlinkActuate":Ls(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Ls(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Ls(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Ls(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Ls(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Ls(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Ls(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Ls(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Ls(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":nh(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=UE.get(n)||n,nh(e,n,i);else return}he=!0}function u0(e,t,n,i,s,a){switch(n){case"style":Ox(e,i,a);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(et(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(et(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")Mo(e,i);else if(typeof i=="number"||typeof i=="bigint")Mo(e,""+i);else return;break;case"onScroll":i!=null&&$t("scroll",e);return;case"onScrollEnd":i!=null&&$t("scrollend",e);return;case"onClick":i!=null&&(e.onclick=ls);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Cx.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),a=n.slice(2,s?n.length-7:void 0),t=e[oi]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(a,t,s),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,s);break t}he=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):nh(e,n,i)}return}he=!0}function Nn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":$t("error",e),$t("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(et(137,t));default:xe(e,t,a,r,n,null)}}s&&xe(e,t,"srcSet",n.srcSet,n,null),i&&xe(e,t,"src",n.src,n,null);return;case"input":$t("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var d=n[i];if(d!=null)switch(i){case"name":s=d;break;case"type":r=d;break;case"checked":l=d;break;case"defaultChecked":c=d;break;case"value":a=d;break;case"defaultValue":o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(et(137,t));break;default:xe(e,t,i,d,n,null)}}Dx(e,a,o,l,c,r,s,!1);return;case"select":$t("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:xe(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?uo(e,!!i,t,!1):n!=null&&uo(e,!!i,n,!0);return;case"textarea":$t("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(et(91));break;default:xe(e,t,r,o,n,null)}Ux(e,i,s,a);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":xe(e,t,l,i,n,null));return;case"dialog":$t("beforetoggle",e),$t("toggle",e),$t("cancel",e),$t("close",e);break;case"iframe":case"object":$t("load",e);break;case"video":case"audio":for(i=0;i<lc.length;i++)$t(lc[i],e);break;case"image":$t("error",e),$t("load",e);break;case"details":$t("toggle",e);break;case"embed":case"source":case"link":$t("error",e),$t("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(et(137,t));default:xe(e,t,c,i,n,null)}return;default:if(A0(t)){for(d in n)n.hasOwnProperty(d)&&(i=n[d],i!==void 0&&u0(e,t,d,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&xe(e,t,o,i,n,null))}var dw={};function pw(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,d=null;for(f in n){var p=n[f];if(n.hasOwnProperty(f)&&p!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(f)||xe(e,t,f,null,i,p)}}for(var u in i){var f=i[u];if(p=n[u],i.hasOwnProperty(u)&&(f!=null||p!=null))switch(u){case"type":f!==p&&(he=!0),a=f;break;case"name":f!==p&&(he=!0),s=f;break;case"checked":f!==p&&(he=!0),c=f;break;case"defaultChecked":f!==p&&(he=!0),d=f;break;case"value":f!==p&&(he=!0),r=f;break;case"defaultValue":f!==p&&(he=!0),o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(et(137,t));break;default:f!==p&&xe(e,t,u,f,i,p)}}Mm(e,r,o,l,c,d,a,s);return;case"select":f=r=o=u=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":f=l;default:i.hasOwnProperty(a)||xe(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":a!==l&&(he=!0),u=a;break;case"defaultValue":a!==l&&(he=!0),o=a;break;case"multiple":a!==l&&(he=!0),r=a;default:a!==l&&xe(e,t,s,a,i,l)}t=o,n=r,i=f,u!=null?uo(e,!!n,u,!1):!!i!=!!n&&(t!=null?uo(e,!!n,t,!0):uo(e,!!n,n?[]:"",!1));return;case"textarea":f=u=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:xe(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":s!==a&&(he=!0),u=s;break;case"defaultValue":s!==a&&(he=!0),f=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(et(91));break;default:s!==a&&xe(e,t,r,s,i,a)}Lx(e,u,f);return;case"option":for(var m in n)u=n[m],n.hasOwnProperty(m)&&u!=null&&!i.hasOwnProperty(m)&&(m==="selected"?e.selected=!1:xe(e,t,m,null,i,u));for(l in i)u=i[l],f=n[l],i.hasOwnProperty(l)&&u!==f&&(u!=null||f!=null)&&(l==="selected"?(u!==f&&(he=!0),e.selected=u&&typeof u!="function"&&typeof u!="symbol"):xe(e,t,l,u,i,f));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)u=n[S],n.hasOwnProperty(S)&&u!=null&&!i.hasOwnProperty(S)&&xe(e,t,S,null,i,u);for(c in i)if(u=i[c],f=n[c],i.hasOwnProperty(c)&&u!==f&&(u!=null||f!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(et(137,t));break;default:xe(e,t,c,u,i,f)}return;default:if(A0(t)){for(var _ in n)u=n[_],n.hasOwnProperty(_)&&u!==void 0&&!i.hasOwnProperty(_)&&u0(e,t,_,void 0,i,u);for(d in i)u=i[d],f=n[d],!i.hasOwnProperty(d)||u===f||u===void 0&&f===void 0||u0(e,t,d,u,i,f);return}}for(var h in n)u=n[h],n.hasOwnProperty(h)&&u!=null&&!i.hasOwnProperty(h)&&xe(e,t,h,null,i,u);for(p in i)u=i[p],f=n[p],!i.hasOwnProperty(p)||u===f||u==null&&f==null||xe(e,t,p,u,i,f)}function Hy(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function mw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],a=s.transferSize,r=s.initiatorType,o=s.duration;if(a&&o&&Hy(r)){for(r=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var d=l.transferSize,p=l.initiatorType;d&&Hy(p)&&(l=l.responseEnd,r+=d*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(a+r)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var h0=null,f0=null;function uc(e){return e.nodeType===9?e:e.ownerDocument}function Gy(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function zM(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function FM(e,t,n,i){return n=uc(n).createElement(e),n[An]=i,n[oi]=t,Nn(n,e,t),xn(n),n}function d0(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var om=null;function gw(){var e=window.event;return e&&e.type==="popstate"?e===om?!1:(om=e,!0):(om=null,!1)}var fg=typeof setTimeout=="function"?setTimeout:void 0,_w=typeof clearTimeout=="function"?clearTimeout:void 0,Vy=typeof Promise=="function"?Promise:void 0,ky=typeof requestAnimationFrame=="function"?requestAnimationFrame:fg,vw=typeof queueMicrotask=="function"?queueMicrotask:typeof Vy<"u"?function(e){return Vy.resolve(null).then(e).catch(yw)}:fg;function yw(e){setTimeout(function(){throw e})}function Fa(e){return e==="head"}function Xy(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),Lo(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")cm(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,cm(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[yc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&cm(e.ownerDocument.body);n=s}while(n);Lo(t)}function Wy(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function HM(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var s=i=0;s<t.length;s++){var a=t[s];0<a.width&&0<a.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function GM(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function VM(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function p0(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return VM(t,n,e)}function xw(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return VM(t,n,e)}function Sw(e){return e.documentElement.clientHeight}function Mw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function bw(e,t,n,i,s,a,r,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var d=c.startViewTransition({update:function(){var u=c.defaultView,f=u.navigation&&u.navigation.transition,m=c.fonts.status;i();var S=[];if(m==="loaded"&&(Sw(c),c.fonts.status==="loading"&&S.push(c.fonts.ready)),m=S.length,e!==null)for(var _=e.suspenseyImages,h=0,g=0;g<_.length;g++){var x=_[g];if(!x.complete){var y=x.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<u.innerHeight&&y.left<u.innerWidth){if(h+=tb(x),h>vh){S.length=m;break}x=new Promise(Mw.bind(x)),S.push(x)}}}if(0<S.length)return u=Promise.race([Promise.all(S),new Promise(function(E){return setTimeout(E,500)})]).then(s,s),(f?Promise.allSettled([f.finished,u]):u).then(a,a);if(s(),f)return f.finished.then(a,a);a()},types:n});c.__reactViewTransition=d;var p=[];return d.ready.then(function(){for(var u=c.documentElement.getAnimations({subtree:!0}),f=0;f<u.length;f++){var m=u[f],S=m.effect,_=S.pseudoElement;if(_!=null&&_.startsWith("::view-transition")){p.push(m),m=S.getKeyframes();for(var h=_=void 0,g=!0,x=0;x<m.length;x++){var y=m[x],E=y.width;if(_===void 0)_=E;else if(_!==E){g=!1;break}if(E=y.height,h===void 0)h=E;else if(h!==E){g=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}g&&_!==void 0&&h!==void 0&&(S.setKeyframes(m),g=getComputedStyle(S.target,S.pseudoElement),g.width!==_||g.height!==h)&&(g=m[0],g.width=_,g.height=h,g=m[m.length-1],g.width=_,g.height=h,S.setKeyframes(m))}}r()},function(u){c.__reactViewTransition===d&&(c.__reactViewTransition=null);try{typeof u=="object"&&u!==null&&u.name==="InvalidStateError"&&(u.message==="View transition was skipped because document visibility state is hidden."||u.message==="Skipping view transition because document visibility state has become hidden."||u.message==="Skipping view transition because viewport size changed."||u.message==="Transition was aborted because of invalid state")&&(u=null),u!==null&&l(u)}finally{i(),s(),r()}}),d.finished.finally(function(){for(var u=0;u<p.length;u++)p[u].cancel();c.__reactViewTransition===d&&(c.__reactViewTransition=null),o()}),d}catch{return i(),s(),r(),null}}function cr(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}cr.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Re({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};cr.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],s=0;s<n.length;s++){var a=n[s].effect;a!==null&&a.target===e&&a.pseudoElement===t&&i.push(n[s])}return i};cr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function kM(e){return{name:e,group:new cr("group",e),imagePair:new cr("image-pair",e),old:new cr("old",e),new:new cr("new",e)}}function xi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}xi.prototype.addEventListener=function(e,t,n){var i=null,s=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(XM(a,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(s=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",s,{once:!0}),s=i.removeEventListener.bind(i,"abort",s)),i=Co(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:s}),ri(this._fragmentFiber.child,!1,Tw,e,o,i)}this._eventListeners=a}};function Tw(e,t,n,i){return dn(e).addEventListener(t,n,i),!1}xi.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=XM(i,e,t,n),t!==-1)){var s=i[t];n=s.attachedListener;var a=s.cleanup;s=Co(s.optionsOrUseCapture),ri(this._fragmentFiber.child,!1,Ew,e,n,s),i.splice(t,1),a!==null&&a()}};function Ew(e,t,n,i){return dn(e).removeEventListener(t,n,i),!1}function Co(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function qy(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function XM(e,t,n,i){if(e.length===0)return-1;i=qy(i);for(var s=0;s<e.length;s++){var a=e[s];if(a.type===t&&a.listener===n&&qy(a.optionsOrUseCapture)===i)return s}return-1}xi.prototype.dispatchEvent=function(e){var t=br(this._fragmentFiber);if(t===null)return!0;t=dn(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var s=0;s<n.length;s++){var a=n[s];i.addEventListener(a.type,a.attachedListener,Co(a.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(s=0;s<n.length;s++)a=n[s],i.removeEventListener(a.type,a.attachedListener,Co(a.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};xi.prototype.focus=function(e){ri(this._fragmentFiber.child,!0,WM,e,void 0,void 0)};function WM(e,t){return e.tag===6?!1:(e=dn(e),Bw(e,t))}xi.prototype.focusLast=function(e){var t=[];ri(this._fragmentFiber.child,!0,dg,t,void 0,void 0);for(var n=t.length-1;0<=n&&!WM(t[n],e);n--);};function dg(e,t){return t.push(e),!1}xi.prototype.blur=function(){var e=br(this._fragmentFiber);e!==null&&(e=dn(e),e=uc(e).activeElement,e!==null&&ri(this._fragmentFiber.child,!1,Aw,e,void 0,void 0))};function Aw(e,t){return e.tag===6?!1:(e=dn(e),e===t||e.contains(t)?(t.blur(),!0):!1)}xi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),ri(this._fragmentFiber.child,!1,ww,e,void 0,void 0)};function ww(e,t){return e.tag===6||(e=dn(e),t.observe(e)),!1}xi.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),ri(this._fragmentFiber.child,!1,Cw,e,void 0,void 0);for(var n=t=0;n<ki.length;n++){var i=ki[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):ki[t++]=i}ki.length=t}};function Cw(e,t){return e.tag===6||(e=dn(e),t.unobserve(e)),!1}var ki=[],lm=!1;function Rw(e,t,n){ki.push({fragmentInstance:e,observer:t,instance:n}),lm||(lm=!0,zw(function(){lm=!1;var i=ki;ki=[];for(var s=0;s<i.length;s++){var a=i[s];a.observer.unobserve(a.instance)}}))}xi.prototype.getClientRects=function(){var e=[];return ri(this._fragmentFiber.child,!1,Nw,e,void 0,void 0),e};function Nw(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=dn(e),t.push.apply(t,e.getClientRects());return!1}xi.prototype.getRootNode=function(e){var t=br(this._fragmentFiber);return t===null?this:dn(t).getRootNode(e)};xi.prototype.compareDocumentPosition=function(e){var t=br(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];ri(this._fragmentFiber.child,!1,dg,n,void 0,void 0);var i=dn(t);if(n.length===0){if(n=i,Ev(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var s=i=n.compareDocumentPosition(e);return n===e?s=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=dx(t)[1],n===null?s=Node.DOCUMENT_POSITION_PRECEDING:(e=dn(n).compareDocumentPosition(e),s=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=dn(n[0]),s=dn(n[n.length-1]);var a=Ev(this._fragmentFiber)?t.parentElement:i;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=s.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&a&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||a&&s===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!a&&s===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Dw(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Dw(e,t,n,i,s){var a=lr(s);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)t:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break t}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=s.ownerDocument,s===a||s===a.documentElement||s===a.body;t:{for(a=t,t=br(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break t}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=hm(n,a,Av),t===null?t=!1:(ri(t,!0,oE,a,n),a=Qr,Qr=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===i)&&(t=hm(i,a,Av),t===null?t=!1:(ri(t,!0,lE,a,i),a=Qr,um=Qr=null,t=a!==null)),t):!1}function Yy(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}xi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(et(566));var t=[];ri(this._fragmentFiber.child,!1,dg,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=dx(this._fragmentFiber);if(i=n?i[1]||i[0]||br(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=dn(i),Yy(e,n);return}if(i=dn(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var s=t[i];s.tag===6?(s=dn(s),Yy(s,n)):dn(s).scrollIntoView(e),i+=n?-1:1}};function Lw(e,t){return e=dn(e),qM(e,t),!1}function qM(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function YM(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.addEventListener(s.type,s.attachedListener,Co(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){for(var r=0,o=0;o<ki.length;o++){var l=ki[o];(l.fragmentInstance!==t||l.observer!==a||l.instance!==e)&&(ki[r++]=l)}ki.length=r,a.observe(e)}),qM(e,t))}function Uw(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.removeEventListener(s.type,s.attachedListener,Co(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){typeof a.rootMargin=="string"?Rw(t,a,e):a.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function m0(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":m0(n),Qh(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Ow(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[yc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=Oi(e.nextSibling),e===null)break}return null}function Iw(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Oi(e.nextSibling),e===null))return null;return e}function ZM(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Oi(e.nextSibling),e===null))return null;return e}function g0(e){return e.data==="$?"||e.data==="$~"}function pg(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Pw(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Oi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var _0=null;function Zy(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Oi(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Jy(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Bw(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function zw(e){ky(function(){ky(function(t){return e(t)})})}function JM(e,t,n){switch(t=uc(n),e){case"html":if(e=t.documentElement,!e)throw Error(et(452));return e;case"head":if(e=t.head,!e)throw Error(et(453));return e;case"body":if(e=t.body,!e)throw Error(et(454));return e;default:throw Error(et(451))}}function KM(e,t,n){for(var i in n){var s=n[i];n.hasOwnProperty(i)&&s!=null&&xe(e,t,i,null,dw,s)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ls&&(e.onclick=null),Qh(e)}function cm(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Qh(e)}var Ii=new Map,Ky=new Set;function hc(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var qs=me.d;me.d={f:Fw,r:Hw,D:Gw,C:Vw,L:kw,m:Xw,X:qw,S:Ww,M:Yw};function Fw(){var e=qs.f(),t=ff();return e||t}function Hw(e){var t=Oo(e);t!==null&&t.tag===5&&t.type==="form"?OS(t):qs.r(e)}var zo=typeof document>"u"?null:document;function QM(e,t,n){var i=zo;if(i&&typeof t=="string"&&t){var s=Di(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),Ky.has(s)||(Ky.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),Nn(t,"link",e),xn(t),i.head.appendChild(t)))}}function Gw(e){qs.D(e),QM("dns-prefetch",e,null)}function Vw(e,t){qs.C(e,t),QM("preconnect",e,t)}function kw(e,t,n){qs.L(e,t,n);var i=zo;if(i&&e&&t){var s='link[rel="preload"][as="'+Di(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+Di(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+Di(n.imageSizes)+'"]')):s+='[href="'+Di(e)+'"]';var a=s;switch(t){case"style":a=Ro(e);break;case"script":a=Fo(e)}if(!(Ii.has(a)||(e=Re({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Ii.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(Ec(a))||t==="script"&&i.querySelector(Ac(a))))){var r=i.createElement("link");Nn(r,"link",e),t==="style"&&(r[Eh]=!0,r.onload=r.onerror=function(){Ax(r)}),xn(r),i.head.appendChild(r)}}}function Xw(e,t){qs.m(e,t);var n=zo;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+Di(i)+'"][href="'+Di(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Fo(e)}if(!Ii.has(a)&&(e=Re({rel:"modulepreload",href:e},t),Ii.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Ac(a)))return}i=n.createElement("link"),Nn(i,"link",e),xn(i),n.head.appendChild(i)}}}function Ww(e,t,n){qs.S(e,t,n);var i=zo;if(i&&e){var s=co(i).hoistableStyles,a=Ro(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Ec(a)))o.loading=5;else{e=Re({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Ii.get(a))&&mg(e,n);var l=r=i.createElement("link");xn(l),Nn(l,"link",e),l._p=new Promise(function(c,d){l.onload=c,l.onerror=d}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,gh(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function qw(e,t){qs.X(e,t);var n=zo;if(n&&e){var i=co(n).hoistableScripts,s=Fo(e),a=i.get(s);a||(a=n.querySelector(Ac(s)),a||(e=Re({src:e,async:!0},t),(t=Ii.get(s))&&gg(e,t),a=n.createElement("script"),xn(a),Nn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Yw(e,t){qs.M(e,t);var n=zo;if(n&&e){var i=co(n).hoistableScripts,s=Fo(e),a=i.get(s);a||(a=n.querySelector(Ac(s)),a||(e=Re({src:e,async:!0,type:"module"},t),(t=Ii.get(s))&&gg(e,t),a=n.createElement("script"),xn(a),Nn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Qy(e,t,n,i){var s=(s=ba.current)?hc(s):null;if(!s)throw Error(et(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Ro(n.href),t=co(s).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Ro(n.href);var a=co(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(Ec(e)))?a._p||(r.instance=a,r.state.loading=5):(a=Ii.get(e),a||(a={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ii.set(e,a)),Zw(s,e,a,r.state))),t&&i===null)throw Error(et(528,""));return r}if(t&&i!==null)throw Error(et(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Fo(n),t=co(s).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(et(444,e))}}function Ro(e){return'href="'+Di(e)+'"'}function Ec(e){return'link[rel="stylesheet"]['+e+"]"}function jM(e){return Re({},e,{"data-precedence":e.precedence,precedence:null})}function Zw(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Eh]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[Eh]=!0,t.onload=t.onerror=Ax.bind(null,t),Nn(t,"link",n),xn(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Fo(e){return'[src="'+Di(e)+'"]'}function Ac(e){return"script[async]"+e}function jy(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+Di(n.href)+'"]');if(i)return t.instance=i,xn(i),i;var s=Re({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),xn(i),Nn(i,"style",s),gh(i,n.precedence,e),t.instance=i;case"stylesheet":s=Ro(n.href);var a=e.querySelector(Ec(s));if(a)return t.state.loading|=4,t.instance=a,xn(a),a;i=jM(n),(s=Ii.get(s))&&mg(i,s),a=(e.ownerDocument||e).createElement("link"),xn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Nn(a,"link",i),t.state.loading|=4,gh(a,n.precedence,e),t.instance=a;case"script":return a=Fo(n.src),(s=e.querySelector(Ac(a)))?(t.instance=s,xn(s),s):(i=n,(s=Ii.get(a))&&(i=Re({},n),gg(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),xn(s),Nn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(et(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,gh(i,n.precedence,e));return t.instance}function gh(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function mg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function gg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var _h=null;function $y(e,t,n){if(_h===null){var i=new Map,s=_h=new Map;s.set(n,i)}else s=_h,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[yc]||a[An]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function v0(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Jw(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function tx(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function $M(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function tb(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function ex(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=tb(t),e.suspenseyImages.push(t)),e=jw.bind(e),t.decode().then(e,e))}function Kw(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=Ro(i.href),a=t.querySelector(Ec(s));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=fc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,xn(a);return}a=t.ownerDocument||t,i=jM(i),(s=Ii.get(s))&&mg(i,s),a=a.createElement("link"),xn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Nn(a,"link",i),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=fc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var vh=0;function Qw(e,t){return e.stylesheets&&e.count===0&&yh(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&yh(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+t);0<e.imgBytes&&vh===0&&(vh=62500*mw());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&yh(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>vh?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function eb(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)yh(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function fc(){this.count--,eb(this)}function jw(){this.imgCount--,eb(this)}var Zh=null;function yh(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Zh=new Map,t.forEach($w,e),Zh=null,fc.call(e))}function $w(e,t){if(!(t.state.loading&4)){var n=Zh.get(e);if(n)var i=n.get(null);else{n=new Map,Zh.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=fc.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var No={$$typeof:os,Provider:null,Consumer:null,_currentValue:ur,_currentValue2:ur,_threadCount:0};function tC(e,t,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Bp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Bp(0),this.hiddenUpdates=Bp(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function nb(e,t,n,i,s,a,r,o,l,c,d,p){return e=new tC(e,t,n,r,l,c,d,p,o),t=1,a===!0&&(t|=24),a=si(3,null,null,t),e.current=a,a.stateNode=e,t=P0(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},F0(a),e}function ib(e){return e?(e=ao,e):ao}function sb(e,t,n,i,s,a){s=ib(s),i.context===null?i.context=s:i.pendingContext=s,i=Ea(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=Aa(e,i,t),n!==null&&(ai(n,e,t),Xl(n,e,t))}function nx(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function _g(e,t){nx(e,t),(e=e.alternate)&&nx(e,t)}function ab(e){if(e.tag===13||e.tag===31){var t=Ar(e,67108864);t!==null&&ai(t,e,67108864),_g(e,67108864)}}function ix(e){if(e.tag===13||e.tag===31){var t=vi();t=T0(t);var n=Ar(e,t);n!==null&&ai(n,e,t),_g(e,t)}}var Do=!0;function eC(e,t,n,i){var s=Bt.T;Bt.T=null;var a=me.p;try{me.p=2,vg(e,t,n,i)}finally{me.p=a,Bt.T=s}}function nC(e,t,n,i){var s=Bt.T;Bt.T=null;var a=me.p;try{me.p=8,vg(e,t,n,i)}finally{me.p=a,Bt.T=s}}function vg(e,t,n,i){if(Do){var s=y0(i);if(s===null)rm(e,t,i,Jh,n),sx(e,i);else if(sC(s,e,t,n,i))i.stopPropagation();else if(sx(e,i),t&4&&-1<iC.indexOf(e)){for(;s!==null;){var a=Oo(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=ar(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-_i(r);o.entanglements[1]|=l,r&=~l}ms(a),(pe&6)===0&&(kh=mi()+500,Tc(0,!1))}}break;case 31:case 13:o=Ar(a,2),o!==null&&ai(o,a,2),ff(),_g(a,2)}if(a=y0(i),a===null&&rm(e,t,i,Jh,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else rm(e,t,i,null,n)}}function y0(e){return e=w0(e),yg(e)}var Jh=null;function yg(e){if(Jh=null,e=lr(e),e!==null){var t=mc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=ux(t),e!==null)return e;e=null}else if(n===31){if(e=hx(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Jh=e,null}function rb(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_E()){case _x:return 2;case vx:return 8;case Th:case vE:return 32;case yx:return 268435456;default:return 32}default:return 32}}var x0=!1,Na=null,Da=null,La=null,dc=new Map,pc=new Map,ga=[],iC="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function sx(e,t){switch(e){case"focusin":case"focusout":Na=null;break;case"dragenter":case"dragleave":Da=null;break;case"mouseover":case"mouseout":La=null;break;case"pointerover":case"pointerout":dc.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":pc.delete(t.pointerId)}}function Ul(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Oo(t),t!==null&&ab(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function sC(e,t,n,i,s){switch(t){case"focusin":return Na=Ul(Na,e,t,n,i,s),!0;case"dragenter":return Da=Ul(Da,e,t,n,i,s),!0;case"mouseover":return La=Ul(La,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return dc.set(a,Ul(dc.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,pc.set(a,Ul(pc.get(a)||null,e,t,n,i,s)),!0}return!1}function ob(e){var t=lr(e.target);if(t!==null){var n=mc(t);if(n!==null){if(t=n.tag,t===13){if(t=ux(n),t!==null){e.blockedOn=t,Nv(e.priority,function(){ix(n)});return}}else if(t===31){if(t=hx(n),t!==null){e.blockedOn=t,Nv(e.priority,function(){ix(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function xh(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=y0(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);bm=i,n.target.dispatchEvent(i),bm=null}else return t=Oo(n),t!==null&&ab(t),e.blockedOn=n,!1;t.shift()}return!0}function ax(e,t,n){xh(e)&&n.delete(t)}function aC(){x0=!1,Na!==null&&xh(Na)&&(Na=null),Da!==null&&xh(Da)&&(Da=null),La!==null&&xh(La)&&(La=null),dc.forEach(ax),pc.forEach(ax)}function th(e,t){e.blockedOn===t&&(e.blockedOn=null,x0||(x0=!0,pn.unstable_scheduleCallback(pn.unstable_NormalPriority,aC)))}var eh=null;function rx(e){eh!==e&&(eh=e,pn.unstable_scheduleCallback(pn.unstable_NormalPriority,function(){eh===e&&(eh=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(yg(i||n)===null)continue;break}var a=Oo(n);a!==null&&(e.splice(t,3),t-=3,Fm(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function Lo(e){function t(l){return th(l,e)}Na!==null&&th(Na,e),Da!==null&&th(Da,e),La!==null&&th(La,e),dc.forEach(t),pc.forEach(t);for(var n=0;n<ga.length;n++){var i=ga[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<ga.length&&(n=ga[0],n.blockedOn===null);)ob(n),n.blockedOn===null&&ga.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[oi]||null;if(typeof a=="function")r||rx(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[oi]||null)o=r.formAction;else if(yg(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),rx(n)}}}function lb(){function e(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function xg(e){this._internalRoot=e}mf.prototype.render=xg.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(et(409));var n=t.current,i=vi();sb(n,i,e,t,null,null)};mf.prototype.unmount=xg.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;sb(e.current,2,null,e,null,null),ff(),t[Uo]=null}};function mf(e){this._internalRoot=e}mf.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ex();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ga.length&&t!==0&&t<ga[n].priority;n++);ga.splice(n,0,e),n===0&&ob(e)}};var ox=lx.version;if(ox!=="19.3.1")throw Error(et(527,ox,"19.3.1"));me.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(et(188)):(e=Object.keys(e).join(","),Error(et(268,e)));return e=rE(t),e=e!==null?fx(e):null,e=e===null?null:e.stateNode,e};var rC={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Bt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ol=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ol.isDisabled&&Ol.supportsFiber))try{gc=Ol.inject(rC),gi=Ol}catch{}var Ol;gf.createRoot=function(e,t){if(!cx(e))throw Error(et(299));var n=!1,i="",s=VS,a=kS,r=XS;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=nb(e,1,!1,null,null,n,i,null,s,a,r,lb),e[Uo]=t.current,hg(e),new xg(t)};gf.hydrateRoot=function(e,t,n){if(!cx(e))throw Error(et(299));var i=!1,s="",a=VS,r=kS,o=XS,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=nb(e,1,!0,t,n??null,i,s,l,a,r,o,lb),t.context=ib(null),n=t.current,i=vi(),i=T0(i),s=Ea(i),s.callback=null,Aa(n,s,i),n=i,t.current.lanes=n,vc(t,n),ms(t),e[Uo]=t.current,hg(e),new mf(t)};gf.version="19.3.1"});var fb=la((pL,hb)=>{"use strict";function ub(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ub)}catch(e){console.error(e)}}ub(),hb.exports=cb()});var O=Tl(nr(),1),ET=Tl(fb(),1);var Ys=Object.freeze([{id:"galaxy",label:"Spiral Galaxy",shortLabel:"Galaxy",accent:"#38BDF8",secondary:"#A855F7",description:"Four-arm logarithmic spiral with luminous galactic core"},{id:"saturn",label:"Saturn Rings",shortLabel:"Saturn",accent:"#F59E0B",secondary:"#38BDF8",description:"Planetary sphere encircled by tilted Cassini particle rings"},{id:"dna",label:"DNA Helix",shortLabel:"DNA",accent:"#10B981",secondary:"#06B6D4",description:"Intertwined double helix strands linked by quantized base rungs"},{id:"arc_reactor",label:"Arc Reactor",shortLabel:"Reactor",accent:"#22D3EE",secondary:"#60A5FA",description:"Concentric palladium containment rings and 10 radial coils"},{id:"heart",label:"Cyber Heart",shortLabel:"Heart",accent:"#F43F5E",secondary:"#C084FC",description:"Volumetric 3D parametric heart shell with pulsing core"}]),Cr=Object.freeze([{id:"cyan",label:"Cyan Pulse",color:"#22D3EE",glow:"rgba(34, 211, 238, 0.75)"},{id:"violet",label:"Plasma Violet",color:"#A855F7",glow:"rgba(168, 85, 247, 0.75)"},{id:"gold",label:"Solar Gold",color:"#FBBF24",glow:"rgba(251, 191, 36, 0.75)"},{id:"emerald",label:"Emerald Laser",color:"#34D399",glow:"rgba(52, 211, 153, 0.75)"},{id:"crimson",label:"Crimson Spark",color:"#FB7185",glow:"rgba(251, 113, 133, 0.75)"}]),Rr=Object.freeze([{id:"next_shape",label:"Next Shape",shortcut:"Morph",color:"#22D3EE"},{id:"explode",label:"Burst",shortcut:"Explode",color:"#F59E0B"},{id:"toggle_draw",label:"Air Canvas",shortcut:"Draw",color:"#A855F7"},{id:"clear_ink",label:"Clear Ink",shortcut:"Wipe",color:"#FB7185"},{id:"toggle_synth",label:"Air Synth",shortcut:"Audio",color:"#34D399"},{id:"record_short",label:"9:16 Rec",shortcut:"Shorts",color:"#F43F5E"},{id:"open_trainer",label:"Train Pose",shortcut:"Custom",color:"#60A5FA"},{id:"cycle_theme",label:"VFX Theme",shortcut:"Style",color:"#C084FC"}]),wc=Object.freeze({pentatonic:{id:"pentatonic",label:"Cyber Pentatonic",semitones:[0,2,4,7,9,12,14,16,19,21,24],rootMidi:48},cyberpunk:{id:"cyberpunk",label:"Dark Phrygian",semitones:[0,1,3,5,7,8,10,12,13,15,19],rootMidi:45},dorian:{id:"dorian",label:"Dorian Space",semitones:[0,2,3,5,7,9,10,12,14,15,19],rootMidi:50},ambient:{id:"ambient",label:"Lydian Dream",semitones:[0,2,4,6,7,9,11,12,14,16,19],rootMidi:53}}),oC=["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"];function en(e,t,n,i=t){let s=Number(e);return Number.isFinite(s)?Math.max(t,Math.min(n,s)):i}function lC(e){let t=e>>>0;return function(){t|=0,t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function db(e){let t=String(e||"#22D3EE").replace("#",""),n=t.length===3?t.split("").map(s=>s+s).join(""):t.padEnd(6,"0").slice(0,6),i=Number.parseInt(n,16);return Number.isFinite(i)?[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255]:[.13,.83,.93]}function pb(e,t,n){let i=en(n,0,1,.5);return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i,e[2]+(t[2]-e[2])*i]}function Sg(e="galaxy",t=2400){let n=Math.max(64,Math.min(12e3,Math.round(Number(t)||2400))),i=Ys.find(p=>p.id===e)||Ys[0],s=new Float32Array(n*3),a=new Float32Array(n*3),o=lC({galaxy:101,saturn:202,dna:303,arc_reactor:404,heart:505}[i.id]||101),l=db(i.accent),c=db(i.secondary),d=[.96,.98,1];for(let p=0;p<n;p++){let u=p*3,f=0,m=0,S=0,_=.5,h=0;if(i.id==="galaxy"){let E=p%4,A=Math.pow(o(),.62)*3.1,v=A*1.85,b=E/4*Math.PI*2,L=(.14+A*.14)*(o()-.5),C=b+v+L;f=Math.cos(C)*A,S=Math.sin(C)*A,m=(o()-.5)*(.65/(.45+A)),_=en(A/3.1,0,1),h=A<.55?.55:0}else if(i.id==="saturn")if(p<n*.42){let y=o(),E=o(),A=y*Math.PI*2,v=Math.acos(2*E-1),b=1.12+(o()-.5)*.06;f=b*Math.sin(v)*Math.cos(A),m=b*Math.cos(v)*.92,S=b*Math.sin(v)*Math.sin(A),_=.18+Math.abs(Math.cos(v))*.25}else{let y=o()*Math.PI*2,E=o()<.55,A=E?1.55+o()*.72:2.45+o()*.85,v=Math.cos(y)*A,b=Math.sin(y)*A,L=(o()-.5)*.05,C=.42;f=v,m=L*Math.cos(C)-b*Math.sin(C),S=L*Math.sin(C)+b*Math.cos(C),_=en((A-1.55)/1.75,0,1),h=E?.12:.28}else if(i.id==="dna"){let y=n*.22;if(p<n-y){let E=p%2,A=p/(n-y)*2-1,b=A*Math.PI*2*2.6+E*Math.PI,L=1.15+(o()-.5)*.12;f=Math.cos(b)*L,S=Math.sin(b)*L,m=A*2.55+(o()-.5)*.08,_=E===0?.15:.85}else{let A=p%16/15*2-1,v=A*Math.PI*2*2.6,b=(o()*2-1)*1.12;f=Math.cos(v)*b,S=Math.sin(v)*b,m=A*2.55+(o()-.5)*.04,_=.5,h=.35}}else if(i.id==="arc_reactor"){let y=p%10,E=o()*Math.PI*2;if(y<2){let A=Math.sqrt(o())*.72;f=Math.cos(E)*A,m=Math.sin(E)*A,S=(o()-.5)*.35,_=.08,h=.6}else if(y<6){let v=Math.floor(o()*10)/10*Math.PI*2+(o()-.5)*.18,b=1.05+o()*1.15;f=Math.cos(v)*b,m=Math.sin(v)*b,S=Math.sin((b-1.05)*6)*.22+(o()-.5)*.14,_=.35+(b-1.05)*.45}else{let b=o()*Math.PI*2,L=2.42+Math.cos(b)*.26;f=Math.cos(E)*L,m=Math.sin(E)*L,S=Math.sin(b)*.26*1.25,_=.78}}else{let y=o()*Math.PI*2,E=.72+Math.pow(o(),.45)*.36,A=16*Math.pow(Math.sin(y),3),v=13*Math.cos(y)-5*Math.cos(2*y)-2*Math.cos(3*y)-Math.cos(4*y),b=(1-Math.abs(Math.sin(y))*.35)*4.8,L=(o()*2-1)*b*(1.15-E*.5);f=A/8.2*E,m=(v+1.8)/8.2*E,S=L/8.2*E,_=en(y/(Math.PI*2),0,1),h=E<.8?.32:.05}s[u]=f,s[u+1]=m,s[u+2]=S;let g=pb(l,c,_),x=h>0?pb(g,d,h):g;a[u]=x[0],a[u+1]=x[1],a[u+2]=x[2]}return{shapeId:i.id,count:n,positions:s,colors:a}}function mb({pinchSpan:e=.5,isOpenPalm:t=!1,handX:n=.5,handY:i=.5,burstEnergy:s=0,dtSec:a=.016}={}){let r=en(e,0,1,.5),o=en(n,0,1,.5),l=en(i,0,1,.5),c=en(a,.001,.25,.016),d=Math.round((.55+r*1.15)*1e3)/1e3,p=Math.max(0,en(s,0,2.5,0)-c*1.85),u=Math.round(Math.min(2.2,(t?1.15:0)+p)*1e3)/1e3;return{targetScale:d,dispersion:u,nextBurstEnergy:Math.round(p*1e3)/1e3,targetRotY:Math.round((o-.5)*Math.PI*1.35*1e3)/1e3,targetRotX:Math.round((l-.5)*Math.PI*.75*1e3)/1e3,attractor:{x:Math.round((o-.5)*5.2*1e3)/1e3,y:Math.round((.5-l)*3.6*1e3)/1e3,z:0}}}function Mg(e=[],t,{strokeId:n=null,color:i="#22D3EE",glow:s="rgba(34, 211, 238, 0.75)",width:a=5,minDistance:r=.004,maxStrokes:o=48}={}){if(!t||!Number.isFinite(Number(t.x))||!Number.isFinite(Number(t.y)))return Array.isArray(e)?e:[];let l=en(t.x,0,1,.5),c=en(t.y,0,1,.5),d=Array.isArray(e)?e.slice(-o):[],p=n||`stroke_${Date.now()}`,u=d[d.length-1];if(u&&u.id===p){let f=u.points[u.points.length-1];if(f&&Math.hypot(l-f.x,c-f.y)<r)return d;let m={...u,points:[...u.points.slice(-399),{x:l,y:c}]};return[...d.slice(0,-1),m]}return[...d,{id:p,color:String(i||"#22D3EE"),glow:String(s||"rgba(34, 211, 238, 0.75)"),width:en(a,2,18,5),points:[{x:l,y:c}]}]}function gb(e=[]){return!Array.isArray(e)||e.length===0?[]:e.slice(0,-1)}function _b({gesture:e="",holdMs:t=0,thresholdMs:n=900}={}){return String(e||"").trim().toUpperCase()==="OPEN_PALM"&&Number(t)>=Math.max(300,Number(n)||900)}function vb({centerX:e=0,centerY:t=0,pointerX:n=0,pointerY:i=0,deadzonePx:s=34,sliceCount:a=Rr.length}={}){let r=Math.max(3,Math.min(12,Math.round(Number(a)||8))),o=Number(n)-Number(e),l=Number(i)-Number(t),c=Math.hypot(o,l);if(!Number.isFinite(c)||c<Math.max(10,Number(s)||34))return{activeIndex:-1,inDeadzone:!0,angleDeg:0,distancePx:Number.isFinite(c)?Math.round(c):0};let p=((Math.atan2(l,o)*180/Math.PI+90)%360+360)%360,u=360/r;return{activeIndex:Math.floor((p+u/2)%360/u)%r,inDeadzone:!1,angleDeg:Math.round(p*10)/10,distancePx:Math.round(c)}}function cC(e){return Math.round(440*Math.pow(2,(Number(e)-69)/12)*100)/100}function uC(e){let t=Math.round(Number(e)||60),n=oC[(t%12+12)%12],i=Math.floor(t/12)-1;return`${n}${i}`}function bg({normX:e=.5,normY:t=.5,pinchSpan:n=.5,scaleId:i="pentatonic"}={}){let s=wc[i]||wc.pentatonic,a=en(e,0,1,.5),r=en(t,0,1,.5),o=en(n,0,1,.5),l=Math.min(s.semitones.length-1,Math.floor(a*s.semitones.length)),c=s.rootMidi+s.semitones[l],d=cC(c),p=uC(c),u=1-r,f=Math.round(280+Math.pow(u,1.8)*5400),m=Math.round((1.4+(1-o)*6.5)*100)/100,S=Math.round((a*2-1)*.75*100)/100,_=Math.round((1-o)*18);return{scaleId:s.id,midi:c,noteName:p,frequencyHz:d,filterCutoffHz:f,resonanceQ:m,stereoPan:S,detuneCents:_}}function _f(e={}){let t=en(e.thumb??1,0,1,1),n=en(e.index??1,0,1,1),i=en(e.middle??0,0,1,0),s=en(e.ring??0,0,1,0),a=en(e.pinky??1,0,1,1);return[.85+t*.72,.82+n*1.32,.8+i*1.36,.78+s*1.28,.76+a*1.18,.22+Math.abs(t-n)*.65+t*n*.68,.35+(t+i)*.45,.24+Math.abs(n-i)*.96,.22+Math.abs(i-s)*.78,.22+Math.abs(s-a)*.92].map(o=>Math.round(o*1e3)/1e3)}function yb({samples:e=[],elapsedMs:t=0,targetHoldMs:n=2e3}={}){let i=Math.max(400,Number(n)||2e3),s=(Array.isArray(e)?e:[]).filter(l=>Array.isArray(l)&&l.length===10),a=Math.round(en(Number(t)/i,0,1,0)*1e3)/1e3,r=a>=1&&s.length>0,o=null;if(s.length>0){o=new Array(10).fill(0);for(let l of s)for(let c=0;c<10;c++)o[c]+=Number(l[c])||0;o=o.map(l=>Math.round(l/s.length*1e3)/1e3)}return{progress:a,percent:Math.round(a*100),sampleCount:s.length,complete:r,averagedSignature:o}}function Tg({srcWidth:e=1280,srcHeight:t=720,outWidth:n=540,outHeight:i=960}={}){let s=Math.max(1,Number(e)||1280),a=Math.max(1,Number(t)||720),r=Math.max(90,Number(n)||540),o=Math.max(160,Number(i)||960),l=s/a,c=r/o,d=0,p=0,u=s,f=a;return l>c?(u=a*c,d=(s-u)/2):l<c&&(f=s/c,p=(a-f)/2),{sx:Math.round(d),sy:Math.round(p),sw:Math.round(u),sh:Math.round(f),dx:0,dy:0,dw:Math.round(r),dh:Math.round(o),aspectLabel:"9:16"}}function Cc(e=0){let t=Math.max(0,Math.floor((Number(e)||0)/1e3)),n=Math.floor(t/60),i=t%60;return`${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`}var gL=Object.freeze([{id:"copy",label:"Copy",shortcut:"Ctrl+C",action:"copy",color:"#38BDF8"},{id:"paste",label:"Paste",shortcut:"Ctrl+V",action:"paste",color:"#818CF8"},{id:"screenshot",label:"Capture",shortcut:"Win+Shift+S",action:"screenshot",color:"#F472B6"},{id:"mute",label:"Mute",shortcut:"Vol Mute",action:"mute_mic",color:"#FB7185"},{id:"desktop",label:"Desktop",shortcut:"Win+D",action:"desktop",color:"#34D399"},{id:"alttab",label:"Switch",shortcut:"Alt+Tab",action:"alttab",color:"#A78BFA"},{id:"next_slide",label:"Next Slide",shortcut:"Right",action:"next_slide",color:"#FBBF24"},{id:"undo",label:"Undo",shortcut:"Ctrl+Z",action:"undo",color:"#2DD4BF"}]),_L=Object.freeze([{id:"mute_mic",label:"Mute Mic",sub:"Audio",action:"mute_mic",accent:"#F43F5E",icon:"mic"},{id:"prev_slide",label:"Prev Slide",sub:"Slides",action:"prev_slide",accent:"#F59E0B",icon:"prev"},{id:"next_slide",label:"Next Slide",sub:"Slides",action:"next_slide",accent:"#10B981",icon:"next"},{id:"play_pause",label:"Play / Pause",sub:"Media",action:"play_pause",accent:"#6366F1",icon:"play"},{id:"screenshot",label:"Screenshot",sub:"Capture",action:"screenshot",accent:"#EC4899",icon:"cam"},{id:"desktop",label:"Show Desk",sub:"Win+D",action:"desktop",accent:"#0EA5E9",icon:"desk"},{id:"vol_down",label:"Vol -",sub:"Audio",action:"vol_down",accent:"#8B5CF6",icon:"voldown"},{id:"vol_up",label:"Vol +",sub:"Audio",action:"vol_up",accent:"#14B8A6",icon:"volup"},{id:"timer",label:"Slide Timer",sub:"Tap Start",action:"toggle_timer",accent:"#3B82F6",icon:"timer"}]),vL=Object.freeze([["1","2","3","4","5","6","7","8","9","0"],["q","w","e","r","t","y","u","i","o","p"],["a","s","d","f","g","h","j","k","l","."],["SHIFT","z","x","c","v","b","n","m","BACKSPACE"],["CLEAR","SPACE","ENTER"]]);function hC(e,t,n,i){let s=Number(e);return Number.isFinite(s)?Math.max(t,Math.min(n,s)):i}function xb(e){if(!Array.isArray(e)||e.length<21)return null;let t=e.map(o=>Array.isArray(o)?{x:Number(o[0])||0,y:Number(o[1])||0}:{x:Number(o?.x)||0,y:Number(o?.y)||0}),n=t[0],i=t[9],s=Math.max(.02,Math.hypot(i.x-n.x,i.y-n.y)),a=(o,l)=>Math.hypot(t[o].x-t[l].x,t[o].y-t[l].y)/s;return[a(4,0),a(8,0),a(12,0),a(16,0),a(20,0),a(4,8),a(4,12),a(8,12),a(12,16),a(16,20)].map(o=>Math.round(o*1e3)/1e3)}var fC=Object.freeze({rock_on:[1.12,2.08,.86,.84,1.94,1.48,.72,1.25,.24,1.18],ok_sign:[1.24,1.26,2.12,2.02,1.88,.14,1.05,.96,.34,.38],finger_gun:[1.58,2.14,.88,.82,.78,1.32,.92,1.34,.24,.22],vulcan:[1.45,2.05,2.14,2.04,1.92,1.28,1.44,.22,.84,.24]});function vf(e={}){let t=e&&typeof e=="object"?e:{},n=String(t.id||`cg_${Date.now()}`).replace(/[^a-zA-Z0-9_-]/g,"").slice(0,40)||`cg_${Date.now()}`,i=String(t.name||"Custom Pose").trim().slice(0,32)||"Custom Pose",s=String(t.action||"screenshot").trim().slice(0,40)||"screenshot",a=String(t.hotkey||"").trim().slice(0,32),r=Array.isArray(t.signature)?t.signature:[],o=r.length===10?r.map(l=>Math.round(hC(l,0,5,1)*1e3)/1e3):[...fC.ok_sign];return{id:n,name:i,action:s,hotkey:a,signature:o,createdAt:Number(t.createdAt)||Date.now()}}function Sb(e,t=[],n=.28){if(!Array.isArray(e)||e.length!==10||!Array.isArray(t)||t.length===0)return{matched:!1,gesture:null,distance:1/0,confidence:0};let i=null,s=1/0;for(let r of t){if(!r||!Array.isArray(r.signature)||r.signature.length!==10)continue;let o=0;for(let c=0;c<10;c++){let d=(Number(e[c])||0)-(Number(r.signature[c])||0);o+=d*d}let l=Math.sqrt(o/10);l<s&&(s=l,i=r)}let a=Math.max(.08,Math.min(.8,Number(n)||.28));if(i&&s<=a){let r=Math.max(0,Math.min(1,1-s/a));return{matched:!0,gesture:i,distance:Math.round(s*1e3)/1e3,confidence:Math.round(r*100)/100}}return{matched:!1,gesture:null,distance:Math.round(s*1e3)/1e3,confidence:0}}var yf=class{constructor(){this.ctx=null,this.masterGain=null,this.filter=null,this.panner=null,this.oscA=null,this.oscB=null,this.droneGain=null,this.isSynthActive=!1,this.sfxEnabled=!0}_ensureContext(){if(typeof window>"u")return null;let t=window.AudioContext||window.webkitAudioContext;return t?(this.ctx||(this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.24,this.masterGain.connect(this.ctx.destination)),this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx):null}setSfxEnabled(t){this.sfxEnabled=!!t}startSynth(t={frequencyHz:261.63,filterCutoffHz:1600,resonanceQ:3.2,stereoPan:0,detuneCents:6}){let n=this._ensureContext();if(!n)return!1;if(this.isSynthActive)return this.updateSynth(t),!0;let i=n.currentTime;return this.filter=n.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.setValueAtTime(t.filterCutoffHz||1600,i),this.filter.Q.setValueAtTime(t.resonanceQ||3.2,i),this.droneGain=n.createGain(),this.droneGain.gain.setValueAtTime(.001,i),this.droneGain.gain.exponentialRampToValueAtTime(.28,i+.14),typeof n.createStereoPanner=="function"?(this.panner=n.createStereoPanner(),this.panner.pan.setValueAtTime(t.stereoPan||0,i),this.filter.connect(this.droneGain),this.droneGain.connect(this.panner),this.panner.connect(this.masterGain)):(this.filter.connect(this.droneGain),this.droneGain.connect(this.masterGain)),this.oscA=n.createOscillator(),this.oscB=n.createOscillator(),this.oscA.type="sawtooth",this.oscB.type="triangle",this.oscA.frequency.setValueAtTime(t.frequencyHz||261.63,i),this.oscB.frequency.setValueAtTime((t.frequencyHz||261.63)*.5,i),this.oscA.detune.setValueAtTime(t.detuneCents||6,i),this.oscB.detune.setValueAtTime(-(t.detuneCents||6),i),this.oscA.connect(this.filter),this.oscB.connect(this.filter),this.oscA.start(i),this.oscB.start(i),this.isSynthActive=!0,!0}updateSynth(t){if(!this.isSynthActive||!this.ctx||!this.oscA||!this.oscB||!this.filter)return;let n=this.ctx.currentTime,i=Math.max(55,Math.min(2200,Number(t.frequencyHz)||261.63)),s=Math.max(180,Math.min(9e3,Number(t.filterCutoffHz)||1600)),a=Math.max(.5,Math.min(12,Number(t.resonanceQ)||3)),r=Math.max(0,Math.min(35,Number(t.detuneCents)||6));this.oscA.frequency.setTargetAtTime(i,n,.04),this.oscB.frequency.setTargetAtTime(i*.5,n,.04),this.oscA.detune.setTargetAtTime(r,n,.05),this.oscB.detune.setTargetAtTime(-r,n,.05),this.filter.frequency.setTargetAtTime(s,n,.04),this.filter.Q.setTargetAtTime(a,n,.05),this.panner&&this.panner.pan.setTargetAtTime(Math.max(-1,Math.min(1,Number(t.stereoPan)||0)),n,.04)}stopSynth(){if(!this.isSynthActive||!this.ctx)return;let t=this.ctx.currentTime;try{this.droneGain&&(this.droneGain.gain.cancelScheduledValues(t),this.droneGain.gain.setTargetAtTime(1e-4,t,.04));let n=this.oscA,i=this.oscB;setTimeout(()=>{try{n?.stop(),n?.disconnect()}catch{}try{i?.stop(),i?.disconnect()}catch{}},140)}catch{}this.oscA=null,this.oscB=null,this.filter=null,this.panner=null,this.droneGain=null,this.isSynthActive=!1}playGestureSfx(t="morph_chime"){if(!this.sfxEnabled)return;let n=this._ensureContext();if(!n)return;let i=n.currentTime,s=n.createOscillator(),a=n.createGain();s.connect(a),a.connect(this.masterGain),t==="pinch_click"?(s.type="sine",s.frequency.setValueAtTime(880,i),s.frequency.exponentialRampToValueAtTime(1480,i+.065),a.gain.setValueAtTime(.001,i),a.gain.linearRampToValueAtTime(.24,i+.008),a.gain.exponentialRampToValueAtTime(.001,i+.09),s.start(i),s.stop(i+.1)):t==="palm_whoosh"?(s.type="triangle",s.frequency.setValueAtTime(340,i),s.frequency.exponentialRampToValueAtTime(110,i+.24),a.gain.setValueAtTime(.001,i),a.gain.linearRampToValueAtTime(.26,i+.03),a.gain.exponentialRampToValueAtTime(.001,i+.26),s.start(i),s.stop(i+.28)):t==="record_blip"?(s.type="sine",s.frequency.setValueAtTime(660,i),s.frequency.setValueAtTime(990,i+.07),a.gain.setValueAtTime(.001,i),a.gain.linearRampToValueAtTime(.22,i+.015),a.gain.exponentialRampToValueAtTime(.001,i+.18),s.start(i),s.stop(i+.2)):t==="custom_unlock"?(s.type="triangle",s.frequency.setValueAtTime(523.25,i),s.frequency.setValueAtTime(659.25,i+.07),s.frequency.setValueAtTime(783.99,i+.14),a.gain.setValueAtTime(.001,i),a.gain.linearRampToValueAtTime(.24,i+.015),a.gain.exponentialRampToValueAtTime(.001,i+.28),s.start(i),s.stop(i+.3)):(s.type="sine",s.frequency.setValueAtTime(440,i),s.frequency.exponentialRampToValueAtTime(880,i+.16),a.gain.setValueAtTime(.001,i),a.gain.linearRampToValueAtTime(.2,i+.02),a.gain.exponentialRampToValueAtTime(.001,i+.22),s.start(i),s.stop(i+.24))}dispose(){if(this.stopSynth(),this.ctx){try{this.ctx.close()}catch{}this.ctx=null}}};var ti=Tl(nr(),1);var t1=0,e_=1,e1=2;var fu=1,n1=2,dl=3,ja=0,Ln=1,As=2,Pr=0,pl=1,du=2,n_=3,i_=4,i1=5;var Br=100,s1=101,a1=102,r1=103,o1=104,l1=200,c1=201,u1=202,h1=203,s_=204,a_=205,f1=206,d1=207,p1=208,m1=209,g1=210,_1=211,v1=212,y1=213,x1=214,Yf=0,Zf=1,Jf=2,el=3,Kf=4,Qf=5,jf=6,$f=7,Ed=0,S1=1,M1=2,ws=0,r_=1,o_=2,l_=3,pu=4,c_=5,u_=6,h_=7;var f_=300,zr=301,ml=302,Ad=303,wd=304,td=1e3,_s=1001,ed=1002,bn=1003,b1=1004;var mu=1005;var Qn=1006,Cd=1007;var na=1008;var ci=1009,d_=1010,p_=1011,gl=1012,Rd=1013,Qi=1014,zi=1015,ji=1016,Nd=1017,Dd=1018,Fr=1020,m_=35902,g_=35899,__=1021,v_=1022,$i=1023,ta=1026,ia=1027,Ld=1028,Ud=1029,$a=1030,Od=1031;var Id=1033,gu=33776,_u=33777,vu=33778,yu=33779,Pd=35840,Bd=35841,zd=35842,Fd=35843,Hd=36196,Gd=37492,Vd=37496,kd=37488,Xd=37489,xu=37490,Wd=37491,qd=37808,Yd=37809,Zd=37810,Jd=37811,Kd=37812,Qd=37813,jd=37814,$d=37815,tp=37816,ep=37817,np=37818,ip=37819,sp=37820,ap=37821,rp=36492,op=36494,lp=36495,cp=36283,up=36284,Su=36285,hp=36286;var Fc=2300,nd=2301,Wf=2302,qg=2303,Yg=2400,Zg=2401,Jg=2402;var T1=3200;var Mu=0,E1=1,sa="",Hn="srgb",Hc="srgb-linear",Gc="linear",ve="srgb";var qf=7680;var A1=519,w1=512,C1=513,R1=514,y_=515,N1=516,D1=517,x_=518,S_=519,L1=35044;var M_="300 es",Bi=2e3,nl=2001;function dC(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function pC(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Vc(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function U1(){let e=Vc("canvas");return e.style.display="block",e}var Mb={},il=null;function b_(...e){let t="THREE."+e.shift();il?il("log",t,...e):console.log(t,...e)}function O1(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function It(...e){e=O1(e);let t="THREE."+e.shift();if(il)il("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function zt(...e){e=O1(e);let t="THREE."+e.shift();if(il)il("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Pc(...e){let t=e.join(" ");t in Mb||(Mb[t]=!0,It(...e))}function I1(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var P1={[Yf]:Yf,[Jf]:jf,[Kf]:Kf,[el]:Qf,[Zf]:Zf,[jf]:Jf,[$f]:$f,[Qf]:el},ys=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bb=1234567,Bc=Math.PI/180,sl=180/Math.PI;function _l(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[e&255]+zn[e>>8&255]+zn[e>>16&255]+zn[e>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[n&63|128]+zn[n>>8&255]+"-"+zn[n>>16&255]+zn[n>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function re(e,t,n){return Math.max(t,Math.min(n,e))}function T_(e,t){return(e%t+t)%t}function mC(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function gC(e,t,n){return e!==t?(n-e)/(t-e):0}function zc(e,t,n){return(1-n)*e+n*t}function _C(e,t,n,i){return zc(e,t,1-Math.exp(-n*i))}function vC(e,t=1){return t-Math.abs(T_(e,t*2)-t)}function yC(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function xC(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function SC(e,t){return e+Math.floor(Math.random()*(t-e+1))}function MC(e,t){return e+Math.random()*(t-e)}function bC(e){return e*(.5-Math.random())}function TC(e){e!==void 0&&(bb=e);let t=bb+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function EC(e){return e*Bc}function AC(e){return e*sl}function wC(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function CC(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function E_(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function RC(e,t,n,i,s){let a=Math.cos,r=Math.sin,o=a(n/2),l=r(n/2),c=a((t+i)/2),d=r((t+i)/2),p=a((t-i)/2),u=r((t-i)/2),f=a((i-t)/2),m=r((i-t)/2);switch(s){case"XYX":e.set(o*d,l*p,l*u,o*c);break;case"YZY":e.set(l*u,o*d,l*p,o*c);break;case"ZXZ":e.set(l*p,l*u,o*d,o*c);break;case"XZX":e.set(o*d,l*m,l*f,o*c);break;case"YXY":e.set(l*f,o*d,l*m,o*c);break;case"ZYZ":e.set(l*m,l*f,o*d,o*c);break;default:It("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function A_(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function B1(e,t){if(t.constructor===Float32Array)return e;let n=A_(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function z1(e,t){if(t.constructor===Float32Array)return e;let n=A_(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var vl={DEG2RAD:Bc,RAD2DEG:sl,generateUUID:_l,clamp:re,euclideanModulo:T_,mapLinear:mC,inverseLerp:gC,lerp:zc,damp:_C,pingpong:vC,smoothstep:yC,smootherstep:xC,randInt:SC,randFloat:MC,randFloatSpread:bC,seededRandom:TC,degToRad:EC,radToDeg:AC,isPowerOfTwo:wC,ceilPowerOfTwo:CC,floorPowerOfTwo:E_,setQuaternionFromProperEuler:RC,normalize:z1,denormalize:B1},ee=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xs=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],d=i[s+2],p=i[s+3],u=a[r+0],f=a[r+1],m=a[r+2],S=a[r+3];if(p!==S||l!==u||c!==f||d!==m){let _=l*u+c*f+d*m+p*S;_<0&&(u=-u,f=-f,m=-m,S=-S,_=-_);let h=1-o;if(_<.9995){let g=Math.acos(_),x=Math.sin(g);h=Math.sin(h*g)/x,o=Math.sin(o*g)/x,l=l*h+u*o,c=c*h+f*o,d=d*h+m*o,p=p*h+S*o}else{l=l*h+u*o,c=c*h+f*o,d=d*h+m*o,p=p*h+S*o;let g=1/Math.sqrt(l*l+c*c+d*d+p*p);l*=g,c*=g,d*=g,p*=g}}t[n]=l,t[n+1]=c,t[n+2]=d,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],p=a[r],u=a[r+1],f=a[r+2],m=a[r+3];return t[n]=o*m+d*p+l*f-c*u,t[n+1]=l*m+d*u+c*p-o*f,t[n+2]=c*m+d*f+o*u-l*p,t[n+3]=d*m-o*p-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),p=o(a/2),u=l(i/2),f=l(s/2),m=l(a/2);switch(r){case"XYZ":this._x=u*d*p+c*f*m,this._y=c*f*p-u*d*m,this._z=c*d*m+u*f*p,this._w=c*d*p-u*f*m;break;case"YXZ":this._x=u*d*p+c*f*m,this._y=c*f*p-u*d*m,this._z=c*d*m-u*f*p,this._w=c*d*p+u*f*m;break;case"ZXY":this._x=u*d*p-c*f*m,this._y=c*f*p+u*d*m,this._z=c*d*m+u*f*p,this._w=c*d*p-u*f*m;break;case"ZYX":this._x=u*d*p-c*f*m,this._y=c*f*p+u*d*m,this._z=c*d*m-u*f*p,this._w=c*d*p+u*f*m;break;case"YZX":this._x=u*d*p+c*f*m,this._y=c*f*p+u*d*m,this._z=c*d*m-u*f*p,this._w=c*d*p-u*f*m;break;case"XZY":this._x=u*d*p-c*f*m,this._y=c*f*p-u*d*m,this._z=c*d*m+u*f*p,this._w=c*d*p+u*f*m;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],d=n[6],p=n[10],u=i+o+p;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(i>o&&i>p){let f=2*Math.sqrt(1+i-o-p);this._w=(d-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-i-p);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+p-i-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,d=n._w;return this._x=i*d+r*o+s*c-a*l,this._y=s*d+r*l+a*o-i*c,this._z=a*d+r*c+i*l-s*o,this._w=r*d-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,n=Math.sin(n*c)/d,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Tb.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Tb.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),d=2*(o*n-a*s),p=2*(a*i-r*n);return this.x=n+l*c+r*p-o*d,this.y=i+l*d+o*c-a*p,this.z=s+l*p+a*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Eg.copy(this).projectOnVector(t),this.sub(Eg)}reflect(t){return this.sub(Eg.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Eg=new H,Tb=new xs,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=n,d[4]=a,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],d=i[4],p=i[7],u=i[2],f=i[5],m=i[8],S=s[0],_=s[3],h=s[6],g=s[1],x=s[4],y=s[7],E=s[2],A=s[5],v=s[8];return a[0]=r*S+o*g+l*E,a[3]=r*_+o*x+l*A,a[6]=r*h+o*y+l*v,a[1]=c*S+d*g+p*E,a[4]=c*_+d*x+p*A,a[7]=c*h+d*y+p*v,a[2]=u*S+f*g+m*E,a[5]=u*_+f*x+m*A,a[8]=u*h+f*y+m*v,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return n*r*d-n*o*c-i*a*d+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],p=d*r-o*c,u=o*l-d*a,f=c*a-r*l,m=n*p+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/m;return t[0]=p*S,t[1]=(s*c-d*i)*S,t[2]=(o*i-s*r)*S,t[3]=u*S,t[4]=(d*n-s*l)*S,t[5]=(s*a-o*n)*S,t[6]=f*S,t[7]=(i*l-c*n)*S,t[8]=(r*n-i*a)*S,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return Pc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ag.makeScale(t,n)),this}rotate(t){return Pc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ag.makeRotation(-t)),this}translate(t,n){return Pc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ag.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ag=new Ht,Eb=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ab=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function NC(){let e={enabled:!0,workingColorSpace:Hc,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ve&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ve&&(s.r=tl(s.r),s.g=tl(s.g),s.b=tl(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===sa?Gc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Hc]:{primaries:t,whitePoint:i,transfer:Gc,toXYZ:Eb,fromXYZ:Ab,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:Eb,fromXYZ:Ab,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),e}var ae=NC();function $s(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function tl(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Ho,id=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ho===void 0&&(Ho=Vc("canvas")),Ho.width=t.width,Ho.height=t.height;let s=Ho.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ho}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Vc("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=$s(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor($s(n[i]/255)*255):n[i]=$s(n[i]);return{data:n,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},DC=0,al=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:DC++}),this.uuid=_l(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(wg(s[r].image)):a.push(wg(s[r]))}else a=wg(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function wg(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?id.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var LC=0,Cg=new H,jn=class e extends ys{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=_s,s=_s,a=Qn,r=na,o=$i,l=ci,c=e.DEFAULT_ANISOTROPY,d=sa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:LC++}),this.uuid=_l(),this.name="",this.source=new al(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cg).x}get height(){return this.source.getSize(Cg).y}get depth(){return this.source.getSize(Cg).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){It(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){It(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==f_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case td:t.x=t.x-Math.floor(t.x);break;case _s:t.x=t.x<0?0:1;break;case ed:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case td:t.y=t.y-Math.floor(t.y);break;case _s:t.y=t.y<0?0:1;break;case ed:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=f_;jn.DEFAULT_ANISOTROPY=1;var Ve=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],d=l[4],p=l[8],u=l[1],f=l[5],m=l[9],S=l[2],_=l[6],h=l[10];if(Math.abs(d-u)<.01&&Math.abs(p-S)<.01&&Math.abs(m-_)<.01){if(Math.abs(d+u)<.1&&Math.abs(p+S)<.1&&Math.abs(m+_)<.1&&Math.abs(c+f+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let x=(c+1)/2,y=(f+1)/2,E=(h+1)/2,A=(d+u)/4,v=(p+S)/4,b=(m+_)/4;return x>y&&x>E?x<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(x),s=A/i,a=v/i):y>E?y<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),i=A/s,a=b/s):E<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),i=v/a,s=b/a),this.set(i,s,a,n),this}let g=Math.sqrt((_-m)*(_-m)+(p-S)*(p-S)+(u-d)*(u-d));return Math.abs(g)<.001&&(g=1),this.x=(_-m)/g,this.y=(p-S)/g,this.z=(u-d)/g,this.w=Math.acos((c+f+h-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this.w=re(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this.w=re(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sd=class extends ys{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Ve(0,0,t,n),this.scissorTest=!1,this.viewport=new Ve(0,0,t,n),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new jn({width:t,height:n,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new al(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends sd{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},kc=class extends jn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ad=class extends jn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Me=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,s,a,r,o,l,c,d,p,u,f,m,S,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,d,p,u,f,m,S,_)}set(t,n,i,s,a,r,o,l,c,d,p,u,f,m,S,_){let h=this.elements;return h[0]=t,h[4]=n,h[8]=i,h[12]=s,h[1]=a,h[5]=r,h[9]=o,h[13]=l,h[2]=c,h[6]=d,h[10]=p,h[14]=u,h[3]=f,h[7]=m,h[11]=S,h[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Go.setFromMatrixColumn(t,0).length(),a=1/Go.setFromMatrixColumn(t,1).length(),r=1/Go.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let u=r*d,f=r*p,m=o*d,S=o*p;n[0]=l*d,n[4]=-l*p,n[8]=c,n[1]=f+m*c,n[5]=u-S*c,n[9]=-o*l,n[2]=S-u*c,n[6]=m+f*c,n[10]=r*l}else if(t.order==="YXZ"){let u=l*d,f=l*p,m=c*d,S=c*p;n[0]=u+S*o,n[4]=m*o-f,n[8]=r*c,n[1]=r*p,n[5]=r*d,n[9]=-o,n[2]=f*o-m,n[6]=S+u*o,n[10]=r*l}else if(t.order==="ZXY"){let u=l*d,f=l*p,m=c*d,S=c*p;n[0]=u-S*o,n[4]=-r*p,n[8]=m+f*o,n[1]=f+m*o,n[5]=r*d,n[9]=S-u*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let u=r*d,f=r*p,m=o*d,S=o*p;n[0]=l*d,n[4]=m*c-f,n[8]=u*c+S,n[1]=l*p,n[5]=S*c+u,n[9]=f*c-m,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let u=r*l,f=r*c,m=o*l,S=o*c;n[0]=l*d,n[4]=S-u*p,n[8]=m*p+f,n[1]=p,n[5]=r*d,n[9]=-o*d,n[2]=-c*d,n[6]=f*p+m,n[10]=u-S*p}else if(t.order==="XZY"){let u=r*l,f=r*c,m=o*l,S=o*c;n[0]=l*d,n[4]=-p,n[8]=c*d,n[1]=u*p+S,n[5]=r*d,n[9]=f*p-m,n[2]=m*p-f,n[6]=o*d,n[10]=S*p+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(UC,t,OC)}lookAt(t,n,i){let s=this.elements;return Si.subVectors(t,n),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),Ha.crossVectors(i,Si),Ha.lengthSq()===0&&(Math.abs(i.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),Ha.crossVectors(i,Si)),Ha.normalize(),xf.crossVectors(Si,Ha),s[0]=Ha.x,s[4]=xf.x,s[8]=Si.x,s[1]=Ha.y,s[5]=xf.y,s[9]=Si.y,s[2]=Ha.z,s[6]=xf.z,s[10]=Si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],d=i[1],p=i[5],u=i[9],f=i[13],m=i[2],S=i[6],_=i[10],h=i[14],g=i[3],x=i[7],y=i[11],E=i[15],A=s[0],v=s[4],b=s[8],L=s[12],C=s[1],D=s[5],P=s[9],W=s[13],N=s[2],q=s[6],J=s[10],X=s[14],at=s[3],Y=s[7],tt=s[11],st=s[15];return a[0]=r*A+o*C+l*N+c*at,a[4]=r*v+o*D+l*q+c*Y,a[8]=r*b+o*P+l*J+c*tt,a[12]=r*L+o*W+l*X+c*st,a[1]=d*A+p*C+u*N+f*at,a[5]=d*v+p*D+u*q+f*Y,a[9]=d*b+p*P+u*J+f*tt,a[13]=d*L+p*W+u*X+f*st,a[2]=m*A+S*C+_*N+h*at,a[6]=m*v+S*D+_*q+h*Y,a[10]=m*b+S*P+_*J+h*tt,a[14]=m*L+S*W+_*X+h*st,a[3]=g*A+x*C+y*N+E*at,a[7]=g*v+x*D+y*q+E*Y,a[11]=g*b+x*P+y*J+E*tt,a[15]=g*L+x*W+y*X+E*st,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],d=t[2],p=t[6],u=t[10],f=t[14],m=t[3],S=t[7],_=t[11],h=t[15],g=l*f-c*u,x=o*f-c*p,y=o*u-l*p,E=r*f-c*d,A=r*u-l*d,v=r*p-o*d;return n*(S*g-_*x+h*y)-i*(m*g-_*E+h*A)+s*(m*x-S*E+h*v)-a*(m*y-S*A+_*v)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return n*(r*d-o*c)-i*(a*d-o*l)+s*(a*c-r*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],p=t[9],u=t[10],f=t[11],m=t[12],S=t[13],_=t[14],h=t[15],g=n*o-i*r,x=n*l-s*r,y=n*c-a*r,E=i*l-s*o,A=i*c-a*o,v=s*c-a*l,b=d*S-p*m,L=d*_-u*m,C=d*h-f*m,D=p*_-u*S,P=p*h-f*S,W=u*h-f*_,N=g*W-x*P+y*D+E*C-A*L+v*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/N;return t[0]=(o*W-l*P+c*D)*q,t[1]=(s*P-i*W-a*D)*q,t[2]=(S*v-_*A+h*E)*q,t[3]=(u*A-p*v-f*E)*q,t[4]=(l*C-r*W-c*L)*q,t[5]=(n*W-s*C+a*L)*q,t[6]=(_*y-m*v-h*x)*q,t[7]=(d*v-u*y+f*x)*q,t[8]=(r*P-o*C+c*b)*q,t[9]=(i*C-n*P-a*b)*q,t[10]=(m*A-S*y+h*g)*q,t[11]=(p*y-d*A-f*g)*q,t[12]=(o*L-r*D-l*b)*q,t[13]=(n*D-i*L+s*b)*q,t[14]=(S*x-m*E-_*g)*q,t[15]=(d*E-p*x+u*g)*q,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,d=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*r,0,c*l-s*o,d*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,d=r+r,p=o+o,u=a*c,f=a*d,m=a*p,S=r*d,_=r*p,h=o*p,g=l*c,x=l*d,y=l*p,E=i.x,A=i.y,v=i.z;return s[0]=(1-(S+h))*E,s[1]=(f+y)*E,s[2]=(m-x)*E,s[3]=0,s[4]=(f-y)*A,s[5]=(1-(u+h))*A,s[6]=(_+g)*A,s[7]=0,s[8]=(m+x)*v,s[9]=(_-g)*v,s[10]=(1-(u+S))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let r=Go.set(s[0],s[1],s[2]).length(),o=Go.set(s[4],s[5],s[6]).length(),l=Go.set(s[8],s[9],s[10]).length();a<0&&(r=-r),qi.copy(this);let c=1/r,d=1/o,p=1/l;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=d,qi.elements[5]*=d,qi.elements[6]*=d,qi.elements[8]*=p,qi.elements[9]*=p,qi.elements[10]*=p,n.setFromRotationMatrix(qi),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,s,a,r,o=Bi,l=!1){let c=this.elements,d=2*a/(n-t),p=2*a/(i-s),u=(n+t)/(n-t),f=(i+s)/(i-s),m,S;if(l)m=a/(r-a),S=r*a/(r-a);else if(o===Bi)m=-(r+a)/(r-a),S=-2*r*a/(r-a);else if(o===nl)m=-r/(r-a),S=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Bi,l=!1){let c=this.elements,d=2/(n-t),p=2/(i-s),u=-(n+t)/(n-t),f=-(i+s)/(i-s),m,S;if(l)m=1/(r-a),S=r/(r-a);else if(o===Bi)m=-2/(r-a),S=-(r+a)/(r-a);else if(o===nl)m=-1/(r-a),S=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Go=new H,qi=new Me,UC=new H(0,0,0),OC=new H(1,1,1),Ha=new H,xf=new H,Si=new H,wb=new Me,Cb=new xs,Ss=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],d=s[9],p=s[2],u=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-re(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return wb.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wb,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Cb.setFromEuler(this),this.setFromQuaternion(Cb,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ss.DEFAULT_ORDER="XYZ";var Xc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},IC=0,Rb=new H,Vo=new xs,Zs=new Me,Sf=new H,Rc=new H,PC=new H,BC=new xs,Nb=new H(1,0,0),Db=new H(0,1,0),Lb=new H(0,0,1),Ub={type:"added"},zC={type:"removed"},ko={type:"childadded",child:null},Rg={type:"childremoved",child:null},un=class e extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:IC++}),this.uuid=_l(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new Ss,i=new xs,s=new H(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Ht}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Vo.setFromAxisAngle(t,n),this.quaternion.multiply(Vo),this}rotateOnWorldAxis(t,n){return Vo.setFromAxisAngle(t,n),this.quaternion.premultiply(Vo),this}rotateX(t){return this.rotateOnAxis(Nb,t)}rotateY(t){return this.rotateOnAxis(Db,t)}rotateZ(t){return this.rotateOnAxis(Lb,t)}translateOnAxis(t,n){return Rb.copy(t).applyQuaternion(this.quaternion),this.position.add(Rb.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Nb,t)}translateY(t){return this.translateOnAxis(Db,t)}translateZ(t){return this.translateOnAxis(Lb,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zs.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Sf.copy(t):Sf.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Rc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zs.lookAt(Rc,Sf,this.up):Zs.lookAt(Sf,Rc,this.up),this.quaternion.setFromRotationMatrix(Zs),s&&(Zs.extractRotation(s.matrixWorld),Vo.setFromRotationMatrix(Zs),this.quaternion.premultiply(Vo.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ub),ko.child=t,this.dispatchEvent(ko),ko.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(zC),Rg.child=t,this.dispatchEvent(Rg),Rg.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ub),ko.child=t,this.dispatchEvent(ko),ko.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rc,t,PC),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rc,BC,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*s,a[13]+=i-a[1]*n-a[5]*i-a[9]*s,a[14]+=s-a[2]*n-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let p=l[c];a(t.shapes,p)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),p=r(t.shapes),u=r(t.skeletons),f=r(t.animations),m=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};un.DEFAULT_UP=new H(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vs=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},FC={type:"move"},rl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let S of t.hand.values()){let _=n.getJointPose(S,i),h=this._getHandJoint(c,S);_!==null&&(h.matrix.fromArray(_.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=_.radius),h.visible=_!==null}let d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=d.position.distanceTo(p.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(FC)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new vs;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},F1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ga={h:0,s:0,l:0},Mf={h:0,s:0,l:0};function Ng(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Ft=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=ae.workingColorSpace){return this.r=t,this.g=n,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=ae.workingColorSpace){if(t=T_(t,1),n=re(n,0,1),i=re(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=Ng(r,a,t+1/3),this.g=Ng(r,a,t),this.b=Ng(r,a,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,n=Hn){function i(a){a!==void 0&&parseFloat(a)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,n);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:It("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Hn){let i=F1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}copyLinearToSRGB(t){return this.r=tl(t.r),this.g=tl(t.g),this.b=tl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Hn){return ae.workingToColorSpace(Fn.copy(this),t),Math.round(re(Fn.r*255,0,255))*65536+Math.round(re(Fn.g*255,0,255))*256+Math.round(re(Fn.b*255,0,255))}getHexString(t=Hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ae.workingColorSpace){ae.workingToColorSpace(Fn.copy(this),n);let i=Fn.r,s=Fn.g,a=Fn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,d=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=d<=.5?p/(r+o):p/(2-r-o),r){case i:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-i)/p+2;break;case a:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,n=ae.workingColorSpace){return ae.workingToColorSpace(Fn.copy(this),n),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=Hn){ae.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,i=Fn.g,s=Fn.b;return t!==Hn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Ga),this.setHSL(Ga.h+t,Ga.s+n,Ga.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Ga),t.getHSL(Mf);let i=zc(Ga.h,Mf.h,n),s=zc(Ga.s,Mf.s,n),a=zc(Ga.l,Mf.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Ft;Ft.NAMES=F1;var Wc=class e{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=n}clone(){return new e(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Or=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ss,this.environmentIntensity=1,this.environmentRotation=new Ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Yi=new H,Js=new H,Dg=new H,Ks=new H,Xo=new H,Wo=new H,Ob=new H,Lg=new H,Ug=new H,Og=new H,Ig=new Ve,Pg=new Ve,Bg=new Ve,Wa=class e{constructor(t=new H,n=new H,i=new H){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Yi.subVectors(t,n),s.cross(Yi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){Yi.subVectors(s,n),Js.subVectors(i,n),Dg.subVectors(t,n);let r=Yi.dot(Yi),o=Yi.dot(Js),l=Yi.dot(Dg),c=Js.dot(Js),d=Js.dot(Dg),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let u=1/p,f=(c*l-o*d)*u,m=(r*d-o*l)*u;return a.set(1-f-m,m,f)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Ks)===null?!1:Ks.x>=0&&Ks.y>=0&&Ks.x+Ks.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,Ks)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ks.x),l.addScaledVector(r,Ks.y),l.addScaledVector(o,Ks.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return Ig.setScalar(0),Pg.setScalar(0),Bg.setScalar(0),Ig.fromBufferAttribute(t,n),Pg.fromBufferAttribute(t,i),Bg.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ig,a.x),r.addScaledVector(Pg,a.y),r.addScaledVector(Bg,a.z),r}static isFrontFacing(t,n,i,s){return Yi.subVectors(i,n),Js.subVectors(t,n),Yi.cross(Js).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),Js.subVectors(this.a,this.b),Yi.cross(Js).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;Xo.subVectors(s,i),Wo.subVectors(a,i),Lg.subVectors(t,i);let l=Xo.dot(Lg),c=Wo.dot(Lg);if(l<=0&&c<=0)return n.copy(i);Ug.subVectors(t,s);let d=Xo.dot(Ug),p=Wo.dot(Ug);if(d>=0&&p<=d)return n.copy(s);let u=l*p-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return r=l/(l-d),n.copy(i).addScaledVector(Xo,r);Og.subVectors(t,a);let f=Xo.dot(Og),m=Wo.dot(Og);if(m>=0&&f<=m)return n.copy(a);let S=f*c-l*m;if(S<=0&&c>=0&&m<=0)return o=c/(c-m),n.copy(i).addScaledVector(Wo,o);let _=d*m-f*p;if(_<=0&&p-d>=0&&f-m>=0)return Ob.subVectors(a,s),o=(p-d)/(p-d+(f-m)),n.copy(s).addScaledVector(Ob,o);let h=1/(_+S+u);return r=S*h,o=u*h,n.copy(i).addScaledVector(Xo,r).addScaledVector(Wo,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ms=class{constructor(t=new H(1/0,1/0,1/0),n=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Zi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Zi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Zi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Zi):Zi.fromBufferAttribute(a,r),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bf.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bf.copy(i.boundingBox)),bf.applyMatrix4(t.matrixWorld),this.union(bf)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Nc),Tf.subVectors(this.max,Nc),qo.subVectors(t.a,Nc),Yo.subVectors(t.b,Nc),Zo.subVectors(t.c,Nc),Va.subVectors(Yo,qo),ka.subVectors(Zo,Yo),Nr.subVectors(qo,Zo);let n=[0,-Va.z,Va.y,0,-ka.z,ka.y,0,-Nr.z,Nr.y,Va.z,0,-Va.x,ka.z,0,-ka.x,Nr.z,0,-Nr.x,-Va.y,Va.x,0,-ka.y,ka.x,0,-Nr.y,Nr.x,0];return!zg(n,qo,Yo,Zo,Tf)||(n=[1,0,0,0,1,0,0,0,1],!zg(n,qo,Yo,Zo,Tf))?!1:(Ef.crossVectors(Va,ka),n=[Ef.x,Ef.y,Ef.z],zg(n,qo,Yo,Zo,Tf))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qs=[new H,new H,new H,new H,new H,new H,new H,new H],Zi=new H,bf=new Ms,qo=new H,Yo=new H,Zo=new H,Va=new H,ka=new H,Nr=new H,Nc=new H,Tf=new H,Ef=new H,Dr=new H;function zg(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){Dr.fromArray(e,a);let o=s.x*Math.abs(Dr.x)+s.y*Math.abs(Dr.y)+s.z*Math.abs(Dr.z),l=t.dot(Dr),c=n.dot(Dr),d=i.dot(Dr);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var cn=new H,Af=new ee,HC=0,li=class extends ys{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:HC++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=L1,this.updateRanges=[],this.gpuType=zi,this.version=0,this._normalizationScale=t!==void 0?A_(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Af.fromBufferAttribute(this,n),Af.applyMatrix3(t),this.setXY(n,Af.x,Af.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)cn.fromBufferAttribute(this,n),cn.applyMatrix3(t),this.setXYZ(n,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)cn.fromBufferAttribute(this,n),cn.applyMatrix4(t),this.setXYZ(n,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)cn.fromBufferAttribute(this,n),cn.applyNormalMatrix(t),this.setXYZ(n,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)cn.fromBufferAttribute(this,n),cn.transformDirection(t),this.setXYZ(n,cn.x,cn.y,cn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):B1(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):z1(t,this.array)}};var qc=class extends li{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Yc=class extends li{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var je=class extends li{constructor(t,n,i){super(new Float32Array(t),n,i)}},GC=new Ms,Dc=new H,Fg=new H,bs=class{constructor(t=new H,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):GC.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dc.subVectors(t,this.center);let n=Dc.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Dc,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fg.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dc.copy(t.center).add(Fg)),this.expandByPoint(Dc.copy(t.center).sub(Fg))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},VC=0,Pi=new Me,Hg=new un,Jo=new H,Mi=new Ms,Lc=new Ms,Mn=new H,$n=class e extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:VC++}),this.uuid=_l(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dC(t)?Yc:qc)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ht().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,n,i){return Pi.makeTranslation(t,n,i),this.applyMatrix4(Pi),this}scale(t,n,i){return Pi.makeScale(t,n,i),this.applyMatrix4(Pi),this}lookAt(t){return Hg.lookAt(t),Hg.updateMatrix(),this.applyMatrix4(Hg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jo).negate(),this.translate(Jo.x,Jo.y,Jo.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new je(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];Mi.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Mi.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];Lc.setFromBufferAttribute(o),this.morphTargetsRelative?(Mn.addVectors(Mi.min,Lc.min),Mi.expandByPoint(Mn),Mn.addVectors(Mi.max,Lc.max),Mi.expandByPoint(Mn)):(Mi.expandByPoint(Lc.min),Mi.expandByPoint(Lc.max))}Mi.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)Mn.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(Mn));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Mn.fromBufferAttribute(o,c),l&&(Jo.fromBufferAttribute(t,c),Mn.add(Jo)),s=Math.max(s,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new li(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new H,l[L]=new H;let d=new H,p=new H,u=new H,f=new ee,m=new ee,S=new ee,_=new H,h=new H;function g(L,C,D){c[L]=c[C]=c[D]=1,d.fromBufferAttribute(i,L),p.fromBufferAttribute(i,C),u.fromBufferAttribute(i,D),f.fromBufferAttribute(a,L),m.fromBufferAttribute(a,C),S.fromBufferAttribute(a,D),p.sub(d),u.sub(d),m.sub(f),S.sub(f);let P=1/(m.x*S.y-S.x*m.y);isFinite(P)&&(_.copy(p).multiplyScalar(S.y).addScaledVector(u,-m.y).multiplyScalar(P),h.copy(u).multiplyScalar(m.x).addScaledVector(p,-S.x).multiplyScalar(P),o[L].add(_),o[C].add(_),o[D].add(_),l[L].add(h),l[C].add(h),l[D].add(h))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let L=0,C=x.length;L<C;++L){let D=x[L],P=D.start,W=D.count;for(let N=P,q=P+W;N<q;N+=3)g(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new H,E=new H,A=new H,v=new H;function b(L){A.fromBufferAttribute(s,L),v.copy(A);let C=o[L];y.copy(C),y.sub(A.multiplyScalar(A.dot(C))).normalize(),E.crossVectors(v,C);let P=E.dot(l[L])<0?-1:1;r.setXYZW(L,y.x,y.y,y.z,P)}for(let L=0,C=i.count;L<C;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new li(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new H,a=new H,r=new H,o=new H,l=new H,c=new H,d=new H,p=new H;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),S=t.getX(u+1),_=t.getX(u+2);s.fromBufferAttribute(n,m),a.fromBufferAttribute(n,S),r.fromBufferAttribute(n,_),d.subVectors(r,a),p.subVectors(s,a),d.cross(p),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,_),o.add(d),l.add(d),c.add(d),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,f=n.count;u<f;u+=3)s.fromBufferAttribute(n,u+0),a.fromBufferAttribute(n,u+1),r.fromBufferAttribute(n,u+2),d.subVectors(r,a),p.subVectors(s,a),d.cross(p),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Mn.fromBufferAttribute(t,n),Mn.normalize(),t.setXYZ(n,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,p=o.normalized,u=new c.constructor(l.length*d),f=0,m=0;for(let S=0,_=l.length;S<_;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*d;for(let h=0;h<d;h++)u[m++]=c[f++]}return new li(u,d,p)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let d=0,p=c.length;d<p;d++){let u=c[d],f=t(u,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let p=0,u=c.length;p<u;p++){let f=c[p];d.push(f.toJSON(t.data))}d.length>0&&(s[l]=d,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(n))}let a=t.morphAttributes;for(let c in a){let d=[],p=a[c];for(let u=0,f=p.length;u<f;u++)d.push(p[u].clone(n));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,d=r.length;c<d;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gg=new H,kC=new H,XC=new Ht,Ji=class{constructor(t=new H(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Gg.subVectors(i,n).cross(kC.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(Gg),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||XC.getNormalMatrix(t),s=this.coplanarPoint(Gg).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},WC=0,Ki=class extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:WC++}),this.uuid=_l(),this.name="",this.type="Material",this.blending=pl,this.side=ja,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=s_,this.blendDst=a_,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=el,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=A1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qf,this.stencilZFail=qf,this.stencilZPass=qf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){It(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){It(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ji().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ee().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var js=new H,Vg=new H,wf=new H,Cf=new H,ol=class{constructor(t=new H,n=new H(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,js)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=js.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(js.copy(this.origin).addScaledVector(this.direction,n),js.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Vg.copy(t).add(n).multiplyScalar(.5),wf.copy(n).sub(t).normalize(),Cf.copy(this.origin).sub(Vg);let a=t.distanceTo(n)*.5,r=-this.direction.dot(wf),o=Cf.dot(this.direction),l=-Cf.dot(wf),c=Cf.lengthSq(),d=Math.abs(1-r*r),p,u,f,m;if(d>0)if(p=r*l-o,u=r*o-l,m=a*d,p>=0)if(u>=-m)if(u<=m){let S=1/d;p*=S,u*=S,f=p*(p+r*u+2*o)+u*(r*p+u+2*l)+c}else u=a,p=Math.max(0,-(r*u+o)),f=-p*p+u*(u+2*l)+c;else u=-a,p=Math.max(0,-(r*u+o)),f=-p*p+u*(u+2*l)+c;else u<=-m?(p=Math.max(0,-(-r*a+o)),u=p>0?-a:Math.min(Math.max(-a,-l),a),f=-p*p+u*(u+2*l)+c):u<=m?(p=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(p=Math.max(0,-(r*a+o)),u=p>0?a:Math.min(Math.max(-a,-l),a),f=-p*p+u*(u+2*l)+c);else u=r>0?-a:a,p=Math.max(0,-(r*u+o)),f=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Vg).addScaledVector(wf,u),f}intersectSphere(t,n){if(t.radius<0)return null;js.subVectors(t.center,this.origin);let i=js.dot(this.direction),s=js.dot(js)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(a=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(a=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,js)!==null}intersectTriangle(t,n,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,p=t.x-r.x,u=t.y-r.y,f=t.z-r.z,m=n.x-r.x,S=n.y-r.y,_=n.z-r.z,h=i.x-r.x,g=i.y-r.y,x=i.z-r.z,y=Math.abs(l),E=Math.abs(c),A=Math.abs(d),v,b,L,C,D,P,W,N,q,J,X,at;if(y>=E&&y>=A?(L=l,P=p,q=m,at=h,l>=0?(v=c,b=d,C=u,D=f,W=S,N=_,J=g,X=x):(v=d,b=c,C=f,D=u,W=_,N=S,J=x,X=g)):E>=A?(L=c,P=u,q=S,at=g,c>=0?(v=d,b=l,C=f,D=p,W=_,N=m,J=x,X=h):(v=l,b=d,C=p,D=f,W=m,N=_,J=h,X=x)):(L=d,P=f,q=_,at=x,d>=0?(v=l,b=c,C=p,D=u,W=m,N=S,J=h,X=g):(v=c,b=l,C=u,D=p,W=S,N=m,J=g,X=h)),L===0)return null;let Y=v/L,tt=b/L,st=1/L,xt=C-Y*P,Ot=D-tt*P,j=W-Y*q,dt=N-tt*q,Mt=J-Y*at,Lt=X-tt*at,gt=Mt*dt-Lt*j,Pt=xt*Lt-Ot*Mt,Ae=j*Ot-dt*xt;if(s){if(gt<0||Pt<0||Ae<0)return null}else if((gt<0||Pt<0||Ae<0)&&(gt>0||Pt>0||Ae>0))return null;let Ct=gt+Pt+Ae;if(Ct===0)return null;let Qt=st*(gt*P+Pt*q+Ae*at);return(Ct>0?Qt<0:Qt>0)?null:this.at(Qt/Ct,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ir=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ss,this.combine=Ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ib=new Me,Lr=new ol,Rf=new bs,Pb=new H,Nf=new H,Df=new H,Lf=new H,kg=new H,Uf=new H,Bb=new H,Of=new H,Ne=class extends un{constructor(t=new $n,n=new Ir){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){Uf.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let d=o[l],p=a[l];d!==0&&(kg.fromBufferAttribute(p,t),r?Uf.addScaledVector(kg,d):Uf.addScaledVector(kg.sub(n),d))}n.add(Uf)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rf.copy(i.boundingSphere),Rf.applyMatrix4(a),Lr.copy(t.ray).recast(t.near),!(Rf.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(Rf,Pb)===null||Lr.origin.distanceToSquared(Pb)>(t.far-t.near)**2))&&(Ib.copy(a).invert(),Lr.copy(t.ray).applyMatrix4(Ib),!(i.boundingBox!==null&&Lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Lr)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,p=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,S=u.length;m<S;m++){let _=u[m],h=r[_.materialIndex],g=Math.max(_.start,f.start),x=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let y=g,E=x;y<E;y+=3){let A=o.getX(y),v=o.getX(y+1),b=o.getX(y+2);s=If(this,h,t,i,c,d,p,A,v,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=_.materialIndex,n.push(s))}}else{let m=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let _=m,h=S;_<h;_+=3){let g=o.getX(_),x=o.getX(_+1),y=o.getX(_+2);s=If(this,r,t,i,c,d,p,g,x,y),s&&(s.faceIndex=Math.floor(_/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,S=u.length;m<S;m++){let _=u[m],h=r[_.materialIndex],g=Math.max(_.start,f.start),x=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let y=g,E=x;y<E;y+=3){let A=y,v=y+1,b=y+2;s=If(this,h,t,i,c,d,p,A,v,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=_.materialIndex,n.push(s))}}else{let m=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let _=m,h=S;_<h;_+=3){let g=_,x=_+1,y=_+2;s=If(this,r,t,i,c,d,p,g,x,y),s&&(s.faceIndex=Math.floor(_/3),n.push(s))}}}};function qC(e,t,n,i,s,a,r,o){let l;if(t.side===Ln?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===ja,o),l===null)return null;Of.copy(o),Of.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Of);return c<n.near||c>n.far?null:{distance:c,point:Of.clone(),object:e}}function If(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,Nf),e.getVertexPosition(l,Df),e.getVertexPosition(c,Lf);let d=qC(e,t,n,i,Nf,Df,Lf,Bb);if(d){let p=new H;Wa.getBarycoord(Bb,Nf,Df,Lf,p),s&&(d.uv=Wa.getInterpolatedAttribute(s,o,l,c,p,new ee)),a&&(d.uv1=Wa.getInterpolatedAttribute(a,o,l,c,p,new ee)),r&&(d.normal=Wa.getInterpolatedAttribute(r,o,l,c,p,new H),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new H,materialIndex:0};Wa.getNormal(Nf,Df,Lf,u.normal),d.face=u,d.barycoord=p}return d}var Zc=class extends jn{constructor(t=null,n=1,i=1,s,a,r,o,l,c=bn,d=bn,p,u){super(null,r,o,l,c,d,s,a,p,u),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jc=class extends li{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ko=new Me,zb=new Me,Pf=[],Fb=new Ms,YC=new Me,Uc=new Ne,Oc=new bs,Kc=class extends Ne{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Jc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,YC)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Ms),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ko),Fb.copy(t.boundingBox).applyMatrix4(Ko),this.boundingBox.union(Fb)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new bs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ko),Oc.copy(t.boundingSphere).applyMatrix4(Ko),this.boundingSphere.union(Oc)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=t*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(t,n){let i=this.matrixWorld,s=this.count;if(Uc.geometry=this.geometry,Uc.material=this.material,Uc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oc.copy(this.boundingSphere),Oc.applyMatrix4(i),t.ray.intersectsSphere(Oc)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Ko),zb.multiplyMatrices(i,Ko),Uc.matrixWorld=zb,Uc.raycast(t,Pf);for(let r=0,o=Pf.length;r<o;r++){let l=Pf[r];l.instanceId=a,l.object=this,n.push(l)}Pf.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new Jc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zc(new Float32Array(s*this.count),s,this.count,Ld,zi));let a=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ur=new bs,ZC=new ee(.5,.5),Bf=new H,qa=class{constructor(t=new Ji,n=new Ji,i=new Ji,s=new Ji,a=new Ji,r=new Ji){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Bi,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],d=a[4],p=a[5],u=a[6],f=a[7],m=a[8],S=a[9],_=a[10],h=a[11],g=a[12],x=a[13],y=a[14],E=a[15];if(s[0].setComponents(c-r,f-d,h-m,E-g).normalize(),s[1].setComponents(c+r,f+d,h+m,E+g).normalize(),s[2].setComponents(c+o,f+p,h+S,E+x).normalize(),s[3].setComponents(c-o,f-p,h-S,E-x).normalize(),i)s[4].setComponents(l,u,_,y).normalize(),s[5].setComponents(c-l,f-u,h-_,E-y).normalize();else if(s[4].setComponents(c-l,f-u,h-_,E-y).normalize(),n===Bi)s[5].setComponents(c+l,f+u,h+_,E+y).normalize();else if(n===nl)s[5].setComponents(l,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ur.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(t){Ur.center.set(0,0,0);let n=ZC.distanceTo(t.center);return Ur.radius=.7071067811865476+n,Ur.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Bf.x=s.normal.x>0?t.max.x:t.min.x,Bf.y=s.normal.y>0?t.max.y:t.min.y,Bf.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Bf)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hb=new Me,rd=class e{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let a=n[s];Hb.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new qa),i[s].setFromProjectionMatrix(Hb,a.coordinateSystem,a.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new qa),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}};var Qc=class extends Ki{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},od=new H,ld=new H,Gb=new Me,Ic=new ol,zf=new bs,Xg=new H,Vb=new H,cd=class extends un{constructor(t=new $n,n=new Qc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[0];for(let s=1,a=n.count;s<a;s++)od.fromBufferAttribute(n,s-1),ld.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=od.distanceTo(ld);t.setAttribute("lineDistance",new je(i,1))}else It("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zf.copy(i.boundingSphere),zf.applyMatrix4(s),zf.radius+=a,t.ray.intersectsSphere(zf)===!1)return;Gb.copy(s).invert(),Ic.copy(t.ray).applyMatrix4(Gb);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){let f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let S=f,_=m-1;S<_;S+=c){let h=d.getX(S),g=d.getX(S+1),x=Ff(this,t,Ic,l,h,g,S);x&&n.push(x)}if(this.isLineLoop){let S=d.getX(m-1),_=d.getX(f),h=Ff(this,t,Ic,l,S,_,m-1);h&&n.push(h)}}else{let f=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let S=f,_=m-1;S<_;S+=c){let h=Ff(this,t,Ic,l,S,S+1,S);h&&n.push(h)}if(this.isLineLoop){let S=Ff(this,t,Ic,l,m-1,f,m-1);S&&n.push(S)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Ff(e,t,n,i,s,a,r){let o=e.geometry.attributes.position;if(od.fromBufferAttribute(o,s),ld.fromBufferAttribute(o,a),n.distanceSqToSegment(od,ld,Xg,Vb)>i)return;Xg.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Xg);if(!(c<t.near||c>t.far))return{distance:c,point:Vb.clone().applyMatrix4(e.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:e}}var kb=new H,Xb=new H,ud=class extends cd{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[];for(let s=0,a=n.count;s<a;s+=2)kb.fromBufferAttribute(n,s),Xb.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+kb.distanceTo(Xb);t.setAttribute("lineDistance",new je(i,1))}else It("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ll=class extends Ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wb=new Me,Kg=new ol,Hf=new bs,Gf=new H,jc=class extends un{constructor(t=new $n,n=new ll){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hf.copy(i.boundingSphere),Hf.applyMatrix4(s),Hf.radius+=a,t.ray.intersectsSphere(Hf)===!1)return;Wb.copy(s).invert(),Kg.copy(t.ray).applyMatrix4(Wb);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){let u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let m=u,S=f;m<S;m++){let _=c.getX(m);Gf.fromBufferAttribute(p,_),qb(Gf,_,l,s,t,n,this)}}else{let u=Math.max(0,r.start),f=Math.min(p.count,r.start+r.count);for(let m=u,S=f;m<S;m++)Gf.fromBufferAttribute(p,m),qb(Gf,m,l,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function qb(e,t,n,i,s,a,r){let o=Kg.distanceSqToPoint(e);if(o<n){let l=new H;Kg.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}var $c=class extends jn{constructor(t=[],n=zr,i,s,a,r,o,l,c,d){super(t,n,i,s,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},tu=class extends jn{constructor(t,n,i,s,a,r,o,l,c){super(t,n,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ea=class extends jn{constructor(t,n,i=Qi,s,a,r,o=bn,l=bn,c,d=ta,p=1){if(d!==ta&&d!==ia)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:n,depth:p};super(u,s,a,r,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new al(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},eu=class extends ea{constructor(t,n=Qi,i=zr,s,a,r=bn,o=bn,l,c=ta){let d={width:t,height:t,depth:1},p=[d,d,d,d,d,d];super(t,t,n,i,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},nu=class extends jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ya=class e extends $n{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],d=[],p=[],u=0,f=0;m("z","y","x",-1,-1,i,n,t,r,a,0),m("z","y","x",1,-1,i,n,-t,r,a,1),m("x","z","y",1,1,t,i,n,s,r,2),m("x","z","y",1,-1,t,i,-n,s,r,3),m("x","y","z",1,-1,t,n,i,s,a,4),m("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(p,2));function m(S,_,h,g,x,y,E,A,v,b,L){let C=y/v,D=E/b,P=y/2,W=E/2,N=A/2,q=v+1,J=b+1,X=0,at=0,Y=new H;for(let tt=0;tt<J;tt++){let st=tt*D-W;for(let xt=0;xt<q;xt++){let Ot=xt*C-P;Y[S]=Ot*g,Y[_]=st*x,Y[h]=N,c.push(Y.x,Y.y,Y.z),Y[S]=0,Y[_]=0,Y[h]=A>0?1:-1,d.push(Y.x,Y.y,Y.z),p.push(xt/v),p.push(1-tt/b),X+=1}}for(let tt=0;tt<b;tt++)for(let st=0;st<v;st++){let xt=u+st+q*tt,Ot=u+st+q*(tt+1),j=u+(st+1)+q*(tt+1),dt=u+(st+1)+q*tt;l.push(xt,Ot,dt),l.push(Ot,j,dt),at+=6}o.addGroup(f,at,L),f+=at,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var cl=class e extends $n{constructor(t=1,n=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let d=[],p=[],u=[],f=[],m=0,S=[],_=i/2,h=0;g(),r===!1&&(t>0&&x(!0),n>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(f,2));function g(){let y=new H,E=new H,A=0,v=(n-t)/i;for(let b=0;b<=a;b++){let L=[],C=b/a,D=C*(n-t)+t;for(let P=0;P<=s;P++){let W=P/s,N=W*l+o,q=Math.sin(N),J=Math.cos(N);E.x=D*q,E.y=-C*i+_,E.z=D*J,p.push(E.x,E.y,E.z),y.set(q,v,J).normalize(),u.push(y.x,y.y,y.z),f.push(W,1-C),L.push(m++)}S.push(L)}for(let b=0;b<s;b++)for(let L=0;L<a;L++){let C=S[L][b],D=S[L+1][b],P=S[L+1][b+1],W=S[L][b+1];(t>0||L!==0)&&(d.push(C,D,W),A+=3),(n>0||L!==a-1)&&(d.push(D,P,W),A+=3)}c.addGroup(h,A,0),h+=A}function x(y){let E=m,A=new ee,v=new H,b=0,L=y===!0?t:n,C=y===!0?1:-1;for(let P=1;P<=s;P++)p.push(0,_*C,0),u.push(0,C,0),f.push(.5,.5),m++;let D=m;for(let P=0;P<=s;P++){let N=P/s*l+o,q=Math.cos(N),J=Math.sin(N);v.x=L*J,v.y=_*C,v.z=L*q,p.push(v.x,v.y,v.z),u.push(0,C,0),A.x=q*.5+.5,A.y=J*.5*C+.5,f.push(A.x,A.y),m++}for(let P=0;P<s;P++){let W=E+P,N=D+P;y===!0?d.push(N,N+1,W):d.push(N+1,N,W),b+=3}c.addGroup(h,b,y===!0?1:2),h+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var iu=class e extends $n{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,p=t/o,u=n/l,f=[],m=[],S=[],_=[];for(let h=0;h<d;h++){let g=h*u-r;for(let x=0;x<c;x++){let y=x*p-a;m.push(y,-g,0),S.push(0,0,1),_.push(x/o),_.push(1-h/l)}}for(let h=0;h<l;h++)for(let g=0;g<o;g++){let x=g+c*h,y=g+c*(h+1),E=g+1+c*(h+1),A=g+1+c*h;f.push(x,y,A),f.push(y,E,A)}this.setIndex(f),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(S,3)),this.setAttribute("uv",new je(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var Za=class e extends $n{constructor(t=1,n=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],d=[],p=[],u=new H,f=new H,m=new H;for(let S=0;S<=i;S++){let _=r+S/i*o;for(let h=0;h<=s;h++){let g=h/s*a;f.x=(t+n*Math.cos(_))*Math.cos(g),f.y=(t+n*Math.cos(_))*Math.sin(g),f.z=n*Math.sin(_),c.push(f.x,f.y,f.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),m.subVectors(f,u).normalize(),d.push(m.x,m.y,m.z),p.push(h/s),p.push(S/i)}}for(let S=1;S<=i;S++)for(let _=1;_<=s;_++){let h=(s+1)*S+_-1,g=(s+1)*(S-1)+_-1,x=(s+1)*(S-1)+_,y=(s+1)*S+_;l.push(h,g,y),l.push(g,x,y)}this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Hr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Yb(s))s.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(Yb(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[n][i]=a}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Vn(e){let t={};for(let n=0;n<e.length;n++){let i=Hr(e[n]);for(let s in i)t[s]=i[s]}return t}function Yb(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function JC(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function w_(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var H1={clone:Hr,merge:Vn},KC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,QC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ts=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=KC,this.fragmentShader=QC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hr(t.uniforms),this.uniformsGroups=JC(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[i].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Me().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hd=class extends Ts{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Es=class extends Ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mu,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var su=class extends Ki{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mu,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ss,this.combine=Ed,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fd=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=T1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dd=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Vf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ja=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pd=class extends Ja{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yg,endingEnd:Yg}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Zg:a=t,o=2*n-i;break;case Jg:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zg:r=t,l=2*i-n;break;case Jg:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,d=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*d,this._offsetNext=r*d}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-n)/(s-n),S=m*m,_=S*m,h=-u*_+2*u*S-u*m,g=(1+u)*_+(-1.5-2*u)*S+(-.5+u)*m+1,x=(-1-f)*_+(1.5+f)*S+.5*m,y=f*_-f*S;for(let E=0;E!==o;++E)a[E]=h*r[d+E]+g*r[c+E]+x*r[l+E]+y*r[p+E];return a}},md=class extends Ja{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(i-n)/(s-n),p=1-d;for(let u=0;u!==o;++u)a[u]=r[c+u]*p+r[l+u]*d;return a}},gd=class extends Ja{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_d=class extends Ja{interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let m=(i-n)/(s-n),S=1-m;for(let _=0;_!==o;++_)a[_]=r[c+_]*S+r[l+_]*m;return a}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let S=r[c+m],_=r[l+m],h=f*u+m*2,g=p[h],x=p[h+1],y=t*u+m*2,E=d[y],A=d[y+1],v=$C(i,n,g,E,s);a[m]=G1(v,S,x,A,_)}return a}};function G1(e,t,n,i,s){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*i+e*e*e*s}function jC(e,t,n,i,s){let a=1-e;return 3*a*a*(n-t)+6*a*e*(i-n)+3*e*e*(s-i)}function $C(e,t,n,i,s){let a=(e-t)/(s-t);for(let r=0;r<8;r++){let o=G1(a,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=jC(a,t,n,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var Ti=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qo(n,this.TimeBufferType),this.values=Qo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Qo(t.times,Array),values:Qo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Vf(t.settings)&&(i.settings={inTangents:Qo(t.settings.inTangents,Array),outTangents:Qo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new gd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new md(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new _d(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Fc:n=this.InterpolantFactoryMethodDiscrete;break;case nd:n=this.InterpolantFactoryMethodLinear;break;case Wf:n=this.InterpolantFactoryMethodSmooth;break;case qg:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return It("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fc;case this.InterpolantFactoryMethodLinear:return nd;case this.InterpolantFactoryMethodSmooth:return Wf;case this.InterpolantFactoryMethodBezier:return qg}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;Vf(this.settings)&&(Zb(this.settings.inTangents,t),Zb(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;Vf(this.settings)&&(Jb(this.settings.inTangents,t),Jb(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){zt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&pC(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wf,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*i,u=p-i,f=p+i;for(let m=0;m!==i;++m){let S=n[p+m];if(S!==n[u+m]||S!==n[f+m]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let p=o*i,u=r*i;for(let f=0;f!==i;++f)n[u+f]=n[p+f]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,Vf(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zb(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Jb(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=nd;var Ka=class extends Ti{constructor(t,n,i){super(t,n,i)}};Ka.prototype.ValueTypeName="bool";Ka.prototype.ValueBufferType=Array;Ka.prototype.DefaultInterpolation=Fc;Ka.prototype.InterpolantFactoryMethodLinear=void 0;Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var vd=class extends Ti{constructor(t,n,i,s){super(t,n,i,s)}};vd.prototype.ValueTypeName="color";var yd=class extends Ti{constructor(t,n,i,s){super(t,n,i,s)}};yd.prototype.ValueTypeName="number";var xd=class extends Ja{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let d=c+o;c!==d;c+=4)xs.slerpFlat(a,0,r,c-o,r,c,l);return a}},au=class extends Ti{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new xd(this.times,this.values,this.getValueSize(),t)}};au.prototype.ValueTypeName="quaternion";au.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Ti{constructor(t,n,i){super(t,n,i)}};Qa.prototype.ValueTypeName="string";Qa.prototype.ValueBufferType=Array;Qa.prototype.DefaultInterpolation=Fc;Qa.prototype.InterpolantFactoryMethodLinear=void 0;Qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Sd=class extends Ti{constructor(t,n,i,s){super(t,n,i,s)}};Sd.prototype.ValueTypeName="vector";var Md=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,a===!1&&s.onStart!==void 0&&s.onStart(d,r,o),a=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return c.push(d,p),this},this.removeHandler=function(d){let p=c.indexOf(d);return p!==-1&&c.splice(p,2),this},this.getHandler=function(d){for(let p=0,u=c.length;p<u;p+=2){let f=c[p],m=c[p+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},V1=new Md,bd=class{constructor(t){this.manager=t!==void 0?t:V1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bd.DEFAULT_MATERIAL_NAME="__DEFAULT";var ul=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},ru=class extends ul{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){let n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}},Wg=new Me,Kb=new H,Qb=new H,ou=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qa,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;Kb.setFromMatrixPosition(t.matrixWorld),n.position.copy(Kb),Qb.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Qb),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){Wg.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Wg,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===nl||t.reversedDepth?n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(Wg)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},kf=new H,Xf=new xs,gs=new H,lu=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(kf,Xf,gs),gs.x===1&&gs.y===1&&gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kf,Xf,gs.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(kf,Xf,gs),gs.x===1&&gs.y===1&&gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kf,Xf,gs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xa=new H,jb=new ee,$b=new ee,Gn=class extends lu{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=sl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sl*2*Math.atan(Math.tan(Bc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Xa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xa.x,Xa.y).multiplyScalar(-t/Xa.z),Xa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xa.x,Xa.y).multiplyScalar(-t/Xa.z)}getViewSize(t,n){return this.getViewBounds(t,jb,$b),n.subVectors($b,jb)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Bc*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var Qg=class extends ou{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}},cu=class extends ul{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Qg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},uu=class extends lu{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},jg=class extends ou{constructor(){super(new uu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hl=class extends ul{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new jg}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}};var jo=-90,$o=1,fl=class extends un{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gn(jo,$o,t,n);s.layers=this.layers,this.add(s);let a=new Gn(jo,$o,t,n);a.layers=this.layers,this.add(a);let r=new Gn(jo,$o,t,n);r.layers=this.layers,this.add(r);let o=new Gn(jo,$o,t,n);o.layers=this.layers,this.add(o);let l=new Gn(jo,$o,t,n);l.layers=this.layers,this.add(l);let c=new Gn(jo,$o,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===nl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,d]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,d),t.setRenderTarget(p,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Td=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var C_="\\[\\]\\.:\\/",tR=new RegExp("["+C_+"]","g"),R_="[^"+C_+"]",eR="[^"+C_.replace("\\.","")+"]",nR=/((?:WC+[\/:])*)/.source.replace("WC",R_),iR=/(WCOD+)?/.source.replace("WCOD",eR),sR=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",R_),aR=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",R_),rR=new RegExp("^"+nR+iR+sR+aR+"$"),oR=["material","materials","bones","map"],$g=class{constructor(t,n,i){let s=i||ze.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},ze=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tR,"")}static parseTrackName(t){let n=rR.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);oR.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=$g;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SL=new Float32Array(1);var t_=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let a=this.elements;return a[0]=t,a[2]=n,a[1]=i,a[3]=s,this}};var hu=class extends ud{constructor(t=10,n=10,i=4473924,s=8947848){i=new Ft(i),s=new Ft(s);let a=n/2,r=t/n,o=t/2,l=[],c=[];for(let u=0,f=0,m=-o;u<=n;u++,m+=r){l.push(-o,0,m,o,0,m),l.push(m,0,-o,m,0,o);let S=u===a?i:s;S.toArray(c,f),f+=3,S.toArray(c,f),f+=3,S.toArray(c,f),f+=3,S.toArray(c,f),f+=3}let d=new $n;d.setAttribute("position",new je(l,3)),d.setAttribute("color",new je(c,3));let p=new Qc({vertexColors:!0,toneMapped:!1});super(d,p),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function N_(e,t,n,i){let s=lR(i);switch(n){case __:return e*t;case Ld:return e*t/s.components*s.byteLength;case Ud:return e*t/s.components*s.byteLength;case $a:return e*t*2/s.components*s.byteLength;case Od:return e*t*2/s.components*s.byteLength;case v_:return e*t*3/s.components*s.byteLength;case $i:return e*t*4/s.components*s.byteLength;case Id:return e*t*4/s.components*s.byteLength;case gu:case _u:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case vu:case yu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Bd:case Fd:return Math.max(e,16)*Math.max(t,8)/4;case Pd:case zd:return Math.max(e,8)*Math.max(t,8)/2;case Hd:case Gd:case kd:case Xd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Vd:case xu:case Wd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case qd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Yd:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Zd:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Jd:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Kd:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Qd:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case jd:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case $d:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case tp:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ep:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case np:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ip:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case sp:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ap:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case rp:case op:case lp:return Math.ceil(e/4)*Math.ceil(t/4)*16;case cp:case up:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Su:case hp:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function lR(e){switch(e){case ci:case d_:return{byteLength:1,components:1};case gl:case p_:case ji:return{byteLength:2,components:1};case Nd:case Dd:return{byteLength:2,components:4};case Qi:case Rd:case zi:return{byteLength:4,components:1};case m_:case g_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function uT(){let e=null,t=!1,n=null,i=null;function s(a,r){i=e.requestAnimationFrame(s),n(a,r)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function uR(e){let t=new WeakMap;function n(o,l){let c=o.array,d=o.usage,p=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=e.SHORT;else if(c instanceof Uint32Array)f=e.UNSIGNED_INT;else if(c instanceof Int32Array)f=e.INT;else if(c instanceof Int8Array)f=e.BYTE;else if(c instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let d=l.array,p=l.updateRanges;if(e.bindBuffer(c,o),p.length===0)e.bufferSubData(c,0,d);else{p.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<p.length;f++){let m=p[u],S=p[f];S.start<=m.start+m.count+1?m.count=Math.max(m.count,S.start+S.count-m.start):(++u,p[u]=S)}p.length=u+1;for(let f=0,m=p.length;f<m;f++){let S=p[f];e.bufferSubData(c,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var hR=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fR=`#ifdef USE_ALPHAHASH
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
#endif`,dR=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pR=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mR=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gR=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_R=`#ifdef USE_AOMAP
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
#endif`,vR=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yR=`#ifdef USE_BATCHING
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
#endif`,xR=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,SR=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,MR=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bR=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,TR=`#ifdef USE_IRIDESCENCE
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
#endif`,ER=`#ifdef USE_BUMPMAP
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
#endif`,AR=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,CR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,RR=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,NR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,DR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,LR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,UR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,OR=`#define PI 3.141592653589793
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
} // validated`,IR=`vec3 transformedNormal = objectNormal;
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
#endif`,PR=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,BR=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zR=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,FR=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,HR="gl_FragColor = linearToOutputTexel( gl_FragColor );",GR=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,VR=`#ifdef USE_ENVMAP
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
#endif`,kR=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,XR=`#ifdef USE_ENVMAP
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
#endif`,WR=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qR=`#ifdef USE_ENVMAP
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
#endif`,YR=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ZR=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,JR=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,KR=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,QR=`#ifdef USE_GRADIENTMAP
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
}`,jR=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$R=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e2=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,n2=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,i2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o2=`PhysicalMaterial material;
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
#endif`,l2=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,c2=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,u2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,h2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f2=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,d2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x2=`#if defined( USE_POINTS_UV )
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
#endif`,S2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T2=`#if defined( USE_MORPHCOLORS )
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
#endif`,E2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A2=`#ifdef USE_MORPHTARGETS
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
#endif`,w2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U2=`#ifdef USE_NORMALMAP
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
#endif`,O2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Y2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J2=`float getShadowMask() {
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
}`,K2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q2=`#ifdef USE_SKINNING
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
#endif`,j2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$2=`#ifdef USE_SKINNING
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
#endif`,t3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s3=`#ifdef USE_TRANSMISSION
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
#endif`,a3=`#ifdef USE_TRANSMISSION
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
#endif`,r3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h3=`uniform sampler2D t2D;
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
}`,f3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d3=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g3=`#include <common>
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
}`,_3=`#if DEPTH_PACKING == 3200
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
}`,v3=`#define DISTANCE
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
}`,y3=`#define DISTANCE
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
}`,x3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M3=`uniform float scale;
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
}`,b3=`uniform vec3 diffuse;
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
}`,T3=`#include <common>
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
}`,E3=`uniform vec3 diffuse;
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
}`,A3=`#define LAMBERT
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
}`,w3=`#define LAMBERT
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
}`,C3=`#define MATCAP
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
}`,R3=`#define MATCAP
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
}`,N3=`#define NORMAL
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
}`,D3=`#define NORMAL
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
}`,L3=`#define PHONG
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
}`,U3=`#define PHONG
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
}`,O3=`#define STANDARD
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
}`,I3=`#define STANDARD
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
}`,P3=`#define TOON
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
}`,B3=`#define TOON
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
}`,z3=`uniform float size;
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
}`,F3=`uniform vec3 diffuse;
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
}`,H3=`#include <common>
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
}`,G3=`uniform vec3 color;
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
}`,V3=`uniform float rotation;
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
}`,k3=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:hR,alphahash_pars_fragment:fR,alphamap_fragment:dR,alphamap_pars_fragment:pR,alphatest_fragment:mR,alphatest_pars_fragment:gR,aomap_fragment:_R,aomap_pars_fragment:vR,batching_pars_vertex:yR,batching_vertex:xR,begin_vertex:SR,beginnormal_vertex:MR,bsdfs:bR,iridescence_fragment:TR,bumpmap_pars_fragment:ER,clipping_planes_fragment:AR,clipping_planes_pars_fragment:wR,clipping_planes_pars_vertex:CR,clipping_planes_vertex:RR,color_fragment:NR,color_pars_fragment:DR,color_pars_vertex:LR,color_vertex:UR,common:OR,defaultnormal_vertex:IR,displacementmap_pars_vertex:PR,displacementmap_vertex:BR,emissivemap_fragment:zR,emissivemap_pars_fragment:FR,colorspace_fragment:HR,colorspace_pars_fragment:GR,envmap_fragment:VR,envmap_common_pars_fragment:kR,envmap_pars_fragment:XR,envmap_pars_vertex:WR,envmap_physical_pars_fragment:n2,envmap_vertex:qR,fog_vertex:YR,fog_pars_vertex:ZR,fog_fragment:JR,fog_pars_fragment:KR,gradientmap_pars_fragment:QR,lightmap_pars_fragment:jR,lights_lambert_fragment:$R,lights_lambert_pars_fragment:t2,lights_pars_begin:e2,lights_toon_fragment:i2,lights_toon_pars_fragment:s2,lights_phong_fragment:a2,lights_phong_pars_fragment:r2,lights_physical_fragment:o2,lights_physical_pars_fragment:l2,lights_fragment_begin:c2,lights_fragment_maps:u2,lights_fragment_end:h2,lightprobes_pars_fragment:f2,logdepthbuf_fragment:d2,logdepthbuf_pars_fragment:p2,logdepthbuf_pars_vertex:m2,logdepthbuf_vertex:g2,map_fragment:_2,map_pars_fragment:v2,map_particle_fragment:y2,map_particle_pars_fragment:x2,metalnessmap_fragment:S2,metalnessmap_pars_fragment:M2,morphinstance_vertex:b2,morphcolor_vertex:T2,morphnormal_vertex:E2,morphtarget_pars_vertex:A2,morphtarget_vertex:w2,normal_fragment_begin:C2,normal_fragment_maps:R2,normal_pars_fragment:N2,normal_pars_vertex:D2,normal_vertex:L2,normalmap_pars_fragment:U2,clearcoat_normal_fragment_begin:O2,clearcoat_normal_fragment_maps:I2,clearcoat_pars_fragment:P2,iridescence_pars_fragment:B2,opaque_fragment:z2,packing:F2,premultiplied_alpha_fragment:H2,project_vertex:G2,dithering_fragment:V2,dithering_pars_fragment:k2,roughnessmap_fragment:X2,roughnessmap_pars_fragment:W2,shadowmap_pars_fragment:q2,shadowmap_pars_vertex:Y2,shadowmap_vertex:Z2,shadowmask_pars_fragment:J2,skinbase_vertex:K2,skinning_pars_vertex:Q2,skinning_vertex:j2,skinnormal_vertex:$2,specularmap_fragment:t3,specularmap_pars_fragment:e3,tonemapping_fragment:n3,tonemapping_pars_fragment:i3,transmission_fragment:s3,transmission_pars_fragment:a3,uv_pars_fragment:r3,uv_pars_vertex:o3,uv_vertex:l3,worldpos_vertex:c3,background_vert:u3,background_frag:h3,backgroundCube_vert:f3,backgroundCube_frag:d3,cube_vert:p3,cube_frag:m3,depth_vert:g3,depth_frag:_3,distance_vert:v3,distance_frag:y3,equirect_vert:x3,equirect_frag:S3,linedashed_vert:M3,linedashed_frag:b3,meshbasic_vert:T3,meshbasic_frag:E3,meshlambert_vert:A3,meshlambert_frag:w3,meshmatcap_vert:C3,meshmatcap_frag:R3,meshnormal_vert:N3,meshnormal_frag:D3,meshphong_vert:L3,meshphong_frag:U3,meshphysical_vert:O3,meshphysical_frag:I3,meshtoon_vert:P3,meshtoon_frag:B3,points_vert:z3,points_frag:F3,shadow_vert:H3,shadow_frag:G3,sprite_vert:V3,sprite_frag:k3},yt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Rs={basic:{uniforms:Vn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Vn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Vn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Vn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Vn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Vn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Vn([yt.points,yt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Vn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Vn([yt.common,yt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Vn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Vn([yt.sprite,yt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:Vn([yt.common,yt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:Vn([yt.lights,yt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Rs.physical={uniforms:Vn([Rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var fp={r:0,b:0,g:0},X3=new Me,hT=new Ht;hT.set(-1,0,0,0,1,0,0,0,1);function W3(e,t,n,i,s,a){let r=new Ft(0),o=s===!0?0:1,l,c,d=null,p=0,u=null;function f(g){let x=g.isScene===!0?g.background:null;if(x&&x.isTexture){let y=g.backgroundBlurriness>0;x=t.get(x,y)}return x}function m(g){let x=!1,y=f(g);y===null?_(r,o):y&&y.isColor&&(_(y,1),x=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(g,x){let y=f(x);y&&y.isCubeTexture?(c===void 0&&(c=new Ne(new Ya(1,1,1),new Ts({name:"BackgroundCubeMaterial",uniforms:Hr(Rs.backgroundCube.uniforms),vertexShader:Rs.backgroundCube.vertexShader,fragmentShader:Rs.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(X3.makeRotationFromEuler(x.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hT),c.material.toneMapped=ae.getTransfer(y.colorSpace)!==ve,(d!==y||p!==y.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,d=y,p=y.version,u=e.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ne(new iu(2,2),new Ts({name:"BackgroundMaterial",uniforms:Hr(Rs.background.uniforms),vertexShader:Rs.background.vertexShader,fragmentShader:Rs.background.fragmentShader,side:ja,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ae.getTransfer(y.colorSpace)!==ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||p!==y.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,d=y,p=y.version,u=e.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function _(g,x){g.getRGB(fp,w_(e)),n.buffers.color.setClear(fp.r,fp.g,fp.b,x,a)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(g,x=1){r.set(g),o=x,_(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,_(r,o)},render:m,addToRenderList:S,dispose:h}}function q3(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),a=s,r=!1;function o(D,P,W,N,q){let J=!1,X=p(D,N,W,P);a!==X&&(a=X,c(a.object)),J=f(D,N,W,q),J&&m(D,N,W,q),q!==null&&t.update(q,e.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,y(D,P,W,N),q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return e.createVertexArray()}function c(D){return e.bindVertexArray(D)}function d(D){return e.deleteVertexArray(D)}function p(D,P,W,N){let q=N.wireframe===!0,J=i[P.id];J===void 0&&(J={},i[P.id]=J);let X=D.isInstancedMesh===!0?D.id:0,at=J[X];at===void 0&&(at={},J[X]=at);let Y=at[W.id];Y===void 0&&(Y={},at[W.id]=Y);let tt=Y[q];return tt===void 0&&(tt=u(l()),Y[q]=tt),tt}function u(D){let P=[],W=[],N=[];for(let q=0;q<n;q++)P[q]=0,W[q]=0,N[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:W,attributeDivisors:N,object:D,attributes:{},index:null}}function f(D,P,W,N){let q=a.attributes,J=P.attributes,X=0,at=W.getAttributes();for(let Y in at)if(at[Y].location>=0){let st=q[Y],xt=J[Y];if(xt===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(xt=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(xt=D.instanceColor)),st===void 0||st.attribute!==xt||xt&&st.data!==xt.data)return!0;X++}return a.attributesNum!==X||a.index!==N}function m(D,P,W,N){let q={},J=P.attributes,X=0,at=W.getAttributes();for(let Y in at)if(at[Y].location>=0){let st=J[Y];st===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(st=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(st=D.instanceColor));let xt={};xt.attribute=st,st&&st.data&&(xt.data=st.data),q[Y]=xt,X++}a.attributes=q,a.attributesNum=X,a.index=N}function S(){let D=a.newAttributes;for(let P=0,W=D.length;P<W;P++)D[P]=0}function _(D){h(D,0)}function h(D,P){let W=a.newAttributes,N=a.enabledAttributes,q=a.attributeDivisors;W[D]=1,N[D]===0&&(e.enableVertexAttribArray(D),N[D]=1),q[D]!==P&&(e.vertexAttribDivisor(D,P),q[D]=P)}function g(){let D=a.newAttributes,P=a.enabledAttributes;for(let W=0,N=P.length;W<N;W++)P[W]!==D[W]&&(e.disableVertexAttribArray(W),P[W]=0)}function x(D,P,W,N,q,J,X){X===!0?e.vertexAttribIPointer(D,P,W,q,J):e.vertexAttribPointer(D,P,W,N,q,J)}function y(D,P,W,N){S();let q=N.attributes,J=W.getAttributes(),X=P.defaultAttributeValues;for(let at in J){let Y=J[at];if(Y.location>=0){let tt=q[at];if(tt===void 0&&(at==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),at==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor)),tt!==void 0){let st=tt.normalized,xt=tt.itemSize,Ot=t.get(tt);if(Ot===void 0)continue;let j=Ot.buffer,dt=Ot.type,Mt=Ot.bytesPerElement,Lt=dt===e.INT||dt===e.UNSIGNED_INT||tt.gpuType===Rd;if(tt.isInterleavedBufferAttribute){let gt=tt.data,Pt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Ae=tt.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Ct=0;Ct<Y.locationSize;Ct++)h(Y.location+Ct,gt.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Ct=0;Ct<Y.locationSize;Ct++)_(Y.location+Ct);e.bindBuffer(e.ARRAY_BUFFER,j);for(let Ct=0;Ct<Y.locationSize;Ct++)x(Y.location+Ct,xt/Y.locationSize,dt,st,Pt*Mt,(Ae+xt/Y.locationSize*Ct)*Mt,Lt)}else{if(tt.isInstancedBufferAttribute){for(let gt=0;gt<Y.locationSize;gt++)h(Y.location+gt,tt.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let gt=0;gt<Y.locationSize;gt++)_(Y.location+gt);e.bindBuffer(e.ARRAY_BUFFER,j);for(let gt=0;gt<Y.locationSize;gt++)x(Y.location+gt,xt/Y.locationSize,dt,st,xt*Mt,xt/Y.locationSize*gt*Mt,Lt)}}else if(X!==void 0){let st=X[at];if(st!==void 0)switch(st.length){case 2:e.vertexAttrib2fv(Y.location,st);break;case 3:e.vertexAttrib3fv(Y.location,st);break;case 4:e.vertexAttrib4fv(Y.location,st);break;default:e.vertexAttrib1fv(Y.location,st)}}}}g()}function E(){L();for(let D in i){let P=i[D];for(let W in P){let N=P[W];for(let q in N){let J=N[q];for(let X in J)d(J[X].object),delete J[X];delete N[q]}}delete i[D]}}function A(D){if(i[D.id]===void 0)return;let P=i[D.id];for(let W in P){let N=P[W];for(let q in N){let J=N[q];for(let X in J)d(J[X].object),delete J[X];delete N[q]}}delete i[D.id]}function v(D){for(let P in i){let W=i[P];for(let N in W){let q=W[N];if(q[D.id]===void 0)continue;let J=q[D.id];for(let X in J)d(J[X].object),delete J[X];delete q[D.id]}}}function b(D){for(let P in i){let W=i[P],N=D.isInstancedMesh===!0?D.id:0,q=W[N];if(q!==void 0){for(let J in q){let X=q[J];for(let at in X)d(X[at].object),delete X[at];delete q[J]}delete W[N],Object.keys(W).length===0&&delete i[P]}}}function L(){C(),r=!0,a!==s&&(a=s,c(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:S,enableAttribute:_,disableUnusedAttributes:g}}function Y3(e,t,n){let i;function s(l){i=l}function a(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,d){d!==0&&(e.drawArraysInstanced(i,l,c,d),n.update(c,i,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let f=0;f<d;f++)u+=c[f];n.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Z3(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){return!(v!==$i&&i.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ci&&v!==zi&&!b&&i.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",d=l(c);d!==c&&(It("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:_,maxAttributes:h,maxVertexUniforms:g,maxVaryings:x,maxFragmentUniforms:y,maxSamples:E,samples:A}}function J3(e){let t=this,n=null,i=0,s=!1,a=!1,r=new Ji,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let f=p.length!==0||u||i!==0||s;return s=u,i=p.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,u){n=d(p,u,0)},this.setState=function(p,u,f){let m=p.clippingPlanes,S=p.clipIntersection,_=p.clipShadows,h=e.get(p);if(!s||m===null||m.length===0||a&&!_)a?d(null):c();else{let g=a?0:i,x=g*4,y=h.clippingState||null;l.value=y,y=d(m,u,x,f);for(let E=0;E!==x;++E)y[E]=n[E];h.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(p,u,f,m){let S=p!==null?p.length:0,_=null;if(S!==0){if(_=l.value,m!==!0||_===null){let h=f+S*4,g=u.matrixWorldInverse;o.getNormalMatrix(g),(_===null||_.length<h)&&(_=new Float32Array(h));for(let x=0,y=f;x!==S;++x,y+=4)r.copy(p[x]).applyMatrix4(g,o),r.normal.toArray(_,y),_[y+3]=r.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,_}}var Eu=class extends bi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new $c(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ya(5,5,5),a=new Ts({name:"CubemapFromEquirect",uniforms:Hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:Pr});a.uniforms.tEquirect.value=n;let r=new Ne(s,a),o=n.minFilter;return n.minFilter===na&&(n.minFilter=Qn),new fl(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},k1=256,K3=3,Q3=20,fT=256,dT=16,j3=3,$3=new H,tN=new Ft,xl=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fl(1,10,null),this._boxMesh=new Ne(new Ya(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=$3}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),d=this._getSourceTarget(!0);n>0&&(d.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(tN));let _=new fl(i,s,d);return _.position.copy(o),_.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=S,n>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=q1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=W1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(k1,E_(t))}_fromTexture(t,n){t.mapping===zr||t.mapping===ml?this._setSize(t.image.length===0?k1:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=X1(t,!1,!1),i=Math.log2(t)-K3;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=X1(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=t,a.activeMipmapLevel=n;let r=t.width>>n;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===zr||t.mapping===ml?(this._cubemapMaterial===null&&(this._cubemapMaterial=q1()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=W1()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=eN(),this._integrationMaterial=nN());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/dT);for(let r=0;r<=i;r++){let o=e.lodToRoughness(r,i);if(r>i-j3)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(fT*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=iN());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(a,0,i)}};function X1(e,t,n){return new Eu(e,{minFilter:na,generateMipmaps:t,type:ji,colorSpace:Hc,depthBuffer:n})}function Au(e,t,n){return new Ts({name:e,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:n,side:Ln,blending:Pr,depthTest:!1,depthWrite:!1})}function eN(){return Au("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fT}u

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
	`)}function nN(){return Au("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dT}},`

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
	`)}function iN(){return Au("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q3}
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
	`)}function W1(){return Au("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function q1(){return Au("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sN(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?r(u):a(u)}function a(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ad||f===wd)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let S=new Eu(m.height);return S.fromEquirectangularTexture(e,u),t.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Ad||f===wd,S=f===zr||f===ml;if(m||S){let _=n.get(u),h=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new xl(e)),_=m?i.fromEquirectangular(u,_):i.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),_.texture;if(_!==void 0)return _.texture;{let g=u.image;return m&&g&&g.height>0||S&&g&&l(g)?(i===null&&(i=new xl(e)),_=m?i.fromEquirectangular(u):i.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),u.addEventListener("dispose",d),_.texture):null}}}return u}function o(u,f){return f===Ad?u.mapping=zr:f===wd&&(u.mapping=ml),u}function l(u){let f=0,m=6;for(let S=0;S<m;S++)u[S]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(u){let f=u.target;f.removeEventListener("dispose",d);let m=n.get(f);m!==void 0&&(n.delete(f),m.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function aN(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Pc("WebGLRenderer: "+i+" extension not supported."),s}}}function rN(e,t,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let _ in m.attributes)t.remove(m.attributes[_]);m.removeEventListener("dispose",o),delete s[m.id],r.unregister(m);let S=a.get(m);S&&(t.remove(S),a.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function c(m,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),r.register(S,S.id,S),n.memory.geometries++),S}function d(m){let S=m.attributes;for(let _ in S)t.update(S[_],e.ARRAY_BUFFER)}function p(m){let S=m.index,_=m.attributes.position,h=0;if(_===void 0)return;let g=S!==null?S.array.length:_.array.length/3-1,x=_.count>=65535?Yc:qc,y=new x(Math.ceil(g/3)*6,1),E=y.array;if(S!==null){let v=S.array;h=S.version;for(let b=0,L=0;b<g;b+=3){let C=v[b+0],D=v[b+1],P=v[b+2];E[L++]=C,E[L++]=D,E[L++]=D,E[L++]=P,E[L++]=P,E[L++]=C}}else{h=_.version;for(let v=0,b=0;v<g;v+=3){let L=v+0,C=v+1,D=v+2;E[b++]=L,E[b++]=C,E[b++]=C,E[b++]=D,E[b++]=D,E[b++]=L}}y.version=h;let A=a.get(m);A&&t.remove(A),a.set(m,y)}function u(m){let S=a.get(m);if(S){let _=m.index;_!==null&&S.version<_.version&&p(m)}else p(m);return a.get(m)}function f(){for(let m in s){let S=s[m].deref();S!==void 0&&l(S)}}return{get:c,update:d,getWireframeAttribute:u,dispose:f}}function oN(e,t,n){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,u){e.drawElements(i,u,a,p*r),n.update(u,i,1)}function c(p,u,f){f!==0&&(e.drawElementsInstanced(i,u,a,p*r,f),n.update(u,i,f))}function d(p,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,p,0,f);let S=0;for(let _=0;_<f;_++)S+=u[_];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function lN(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:zt("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function cN(e,t,n){let i=new WeakMap,s=new Ve;function a(r,o,l){let c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,u=i.get(o);if(u===void 0||u.count!==p){let L=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],x=0;f===!0&&(x=1),m===!0&&(x=2),S===!0&&(x=3);let y=o.attributes.position.count*x,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*E*4*p),v=new kc(A,y,E,p);v.type=zi,v.needsUpdate=!0;let b=x*4;for(let C=0;C<p;C++){let D=_[C],P=h[C],W=g[C],N=y*E*4*C;for(let q=0;q<D.count;q++){let J=q*b;f===!0&&(s.fromBufferAttribute(D,q),A[N+J+0]=s.x,A[N+J+1]=s.y,A[N+J+2]=s.z,A[N+J+3]=0),m===!0&&(s.fromBufferAttribute(P,q),A[N+J+4]=s.x,A[N+J+5]=s.y,A[N+J+6]=s.z,A[N+J+7]=0),S===!0&&(s.fromBufferAttribute(W,q),A[N+J+8]=s.x,A[N+J+9]=s.y,A[N+J+10]=s.z,A[N+J+11]=W.itemSize===4?s.w:1)}}u={count:p,texture:v,size:new ee(y,E)},i.set(o,u),o.addEventListener("dispose",L)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:a}}function uN(e,t,n,i,s){let a=new WeakMap;function r(c){let d=s.render.frame,p=c.geometry,u=t.get(c,p);if(a.get(u)!==d&&(t.update(u),a.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==d&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),a.set(c,d))),c.isSkinnedMesh){let f=c.skeleton;a.get(f)!==d&&(f.update(),a.set(f,d))}return u}function o(){a=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:r,dispose:o}}var hN={[r_]:"LINEAR_TONE_MAPPING",[o_]:"REINHARD_TONE_MAPPING",[l_]:"CINEON_TONE_MAPPING",[pu]:"ACES_FILMIC_TONE_MAPPING",[u_]:"AGX_TONE_MAPPING",[h_]:"NEUTRAL_TONE_MAPPING",[c_]:"CUSTOM_TONE_MAPPING"};function fN(e,t,n,i,s,a){let r=new bi(t,n,{type:e,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new $n;d.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new je([0,2,0,0,2,0],2));let p=new hd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ne(d,p),f=new uu(-1,1,1,-1,0,1),m=null,S=null,_=!1,h,g=null,x=[],y=!1;this.setSize=function(E,A){r.setSize(E,A),o!==null&&o.setSize(E,A),l!==null&&l.setSize(E,A);for(let v=0;v<x.length;v++){let b=x[v];b.setSize&&b.setSize(E,A)}},this.setEffects=function(E){x=E,y=x.length>0&&x[0].isRenderPass===!0;let A=r.width,v=r.height;x.length>0&&o===null&&(o=new bi(A,v,{type:ji,depthBuffer:!1,stencilBuffer:!1}),l=new bi(A,v,{type:ji,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&x.some(L=>L.needsDepthTexture===!0);b!==(r.depthTexture!==null)&&(b===!0&&c===null&&(c=new ea(A,v),a===!0&&(c.format=ia,c.type=Fr)),r.dispose(),r.depthTexture=b?c:null,r.resolveDepthBuffer=b,r.storeMultisampledDepthBuffer=b);for(let L=0;L<x.length;L++){let C=x[L];C.setSize&&C.setSize(A,v),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,A){if(_||E.toneMapping===ws&&x.length===0)return!1;if(g=A,A!==null){let v=A.width,b=A.height;(r.width!==v||r.height!==b)&&this.setSize(v,b)}return y===!1&&E.setRenderTarget(r),h=E.toneMapping,E.toneMapping=ws,!0},this.hasRenderPass=function(){return y},this.end=function(E,A){E.toneMapping=h,_=!0;let v=r,b=o;for(let L=0;L<x.length;L++){let C=x[L];C.enabled!==!1&&(C.render(E,b,v,A),C.needsSwap!==!1&&(v=b,b=b===o?l:o))}if(m!==E.outputColorSpace||S!==E.toneMapping){m=E.outputColorSpace,S=E.toneMapping,p.defines={},ae.getTransfer(m)===ve&&(p.defines.SRGB_TRANSFER="");let L=hN[S];L&&(p.defines[L]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(g),E.render(u,f),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),p.dispose()}}var pT=new jn,mT=new ea(1,1),gT=new eu(1),_T=new kc,vT=new ad,yT=new $c,Y1=[],Z1=[],J1=new Float32Array(16),K1=new Float32Array(9),Q1=new Float32Array(4);function Sl(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=Y1[s];if(a===void 0&&(a=new Float32Array(s),Y1[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function mn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function gn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function mp(e,t){let n=Z1[t];n===void 0&&(n=new Int32Array(t),Z1[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function dN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function pN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mn(n,t))return;e.uniform2fv(this.addr,t),gn(n,t)}}function mN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(mn(n,t))return;e.uniform3fv(this.addr,t),gn(n,t)}}function gN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mn(n,t))return;e.uniform4fv(this.addr,t),gn(n,t)}}function _N(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(mn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),gn(n,t)}else{if(mn(n,i))return;Q1.set(i),e.uniformMatrix2fv(this.addr,!1,Q1),gn(n,i)}}function vN(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(mn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),gn(n,t)}else{if(mn(n,i))return;K1.set(i),e.uniformMatrix3fv(this.addr,!1,K1),gn(n,i)}}function yN(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(mn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),gn(n,t)}else{if(mn(n,i))return;J1.set(i),e.uniformMatrix4fv(this.addr,!1,J1),gn(n,i)}}function xN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function SN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mn(n,t))return;e.uniform2iv(this.addr,t),gn(n,t)}}function MN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mn(n,t))return;e.uniform3iv(this.addr,t),gn(n,t)}}function bN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mn(n,t))return;e.uniform4iv(this.addr,t),gn(n,t)}}function TN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function EN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mn(n,t))return;e.uniform2uiv(this.addr,t),gn(n,t)}}function AN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mn(n,t))return;e.uniform3uiv(this.addr,t),gn(n,t)}}function wN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mn(n,t))return;e.uniform4uiv(this.addr,t),gn(n,t)}}function gp(e){return e.version===0&&(e.compareFunction=S_,e.needsUpdate=!0),e}function CN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?a=gp(mT):a=pT,n.setTexture2D(t||a,s)}function RN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||vT,s)}function NN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=gp(gT):a=yT,n.setTextureCube(t||a,s)}function DN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||_T,s)}function LN(e){switch(e){case 5126:return dN;case 35664:return pN;case 35665:return mN;case 35666:return gN;case 35674:return _N;case 35675:return vN;case 35676:return yN;case 5124:case 35670:return xN;case 35667:case 35671:return SN;case 35668:case 35672:return MN;case 35669:case 35673:return bN;case 5125:return TN;case 36294:return EN;case 36295:return AN;case 36296:return wN;case 35678:case 36198:case 36298:case 36306:case 35682:return CN;case 35679:case 36299:case 36307:return RN;case 35680:case 36300:case 36308:case 36293:return NN;case 36289:case 36303:case 36311:case 36292:return DN}}function UN(e,t){e.uniform1fv(this.addr,t)}function ON(e,t){let n=Sl(t,this.size,2);e.uniform2fv(this.addr,n)}function IN(e,t){let n=Sl(t,this.size,3);e.uniform3fv(this.addr,n)}function PN(e,t){let n=Sl(t,this.size,4);e.uniform4fv(this.addr,n)}function BN(e,t){let n=Sl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function zN(e,t){let n=Sl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function FN(e,t){let n=Sl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function HN(e,t){e.uniform1iv(this.addr,t)}function GN(e,t){e.uniform2iv(this.addr,t)}function VN(e,t){e.uniform3iv(this.addr,t)}function kN(e,t){e.uniform4iv(this.addr,t)}function XN(e,t){e.uniform1uiv(this.addr,t)}function WN(e,t){e.uniform2uiv(this.addr,t)}function qN(e,t){e.uniform3uiv(this.addr,t)}function YN(e,t){e.uniform4uiv(this.addr,t)}function ZN(e,t,n){let i=this.cache,s=t.length,a=mp(n,s);mn(i,a)||(e.uniform1iv(this.addr,a),gn(i,a));let r;this.type===e.SAMPLER_2D_SHADOW?r=gp(mT):r=pT;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||r,a[o])}function JN(e,t,n){let i=this.cache,s=t.length,a=mp(n,s);mn(i,a)||(e.uniform1iv(this.addr,a),gn(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||vT,a[r])}function KN(e,t,n){let i=this.cache,s=t.length,a=mp(n,s);mn(i,a)||(e.uniform1iv(this.addr,a),gn(i,a));let r;this.type===e.SAMPLER_CUBE_SHADOW?r=gp(gT):r=yT;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||r,a[o])}function QN(e,t,n){let i=this.cache,s=t.length,a=mp(n,s);mn(i,a)||(e.uniform1iv(this.addr,a),gn(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||_T,a[r])}function jN(e){switch(e){case 5126:return UN;case 35664:return ON;case 35665:return IN;case 35666:return PN;case 35674:return BN;case 35675:return zN;case 35676:return FN;case 5124:case 35670:return HN;case 35667:case 35671:return GN;case 35668:case 35672:return VN;case 35669:case 35673:return kN;case 5125:return XN;case 36294:return WN;case 36295:return qN;case 36296:return YN;case 35678:case 36198:case 36298:case 36306:case 35682:return ZN;case 35679:case 36299:case 36307:return JN;case 35680:case 36300:case 36308:case 36293:return KN;case 36289:case 36303:case 36311:case 36292:return QN}}var U_=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=LN(n.type)}},O_=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=jN(n.type)}},I_=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},D_=/(\w+)(\])?(\[|\.)?/g;function j1(e,t){e.seq.push(t),e.map[t.id]=t}function $N(e,t,n){let i=e.name,s=i.length;for(D_.lastIndex=0;;){let a=D_.exec(i),r=D_.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){j1(n,c===void 0?new U_(o,e,t):new O_(o,e,t));break}else{let p=n.map[o];p===void 0&&(p=new I_(o),j1(n,p)),n=p}}}var yl=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);$N(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function $1(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var tD=37297,eD=0;function nD(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var tT=new Ht;function iD(e){ae._getMatrix(tT,ae.workingColorSpace,e);let t=`mat3( ${tT.elements.map(n=>n.toFixed(4))} )`;switch(ae.getTransfer(e)){case Gc:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function eT(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+nD(e.getShaderSource(t),o)}else return a}function sD(e,t){let n=iD(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var aD={[r_]:"Linear",[o_]:"Reinhard",[l_]:"Cineon",[pu]:"ACESFilmic",[u_]:"AgX",[h_]:"Neutral",[c_]:"Custom"};function rD(e,t){let n=aD[t];return n===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var dp=new H;function oD(){ae.getLuminanceCoefficients(dp);let e=dp.x.toFixed(4),t=dp.y.toFixed(4),n=dp.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lD(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tu).join(`
`)}function cD(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function uD(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function Tu(e){return e!==""}function nT(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function iT(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hD=/^[ \t]*#include +<([\w\d./]+)>/gm;function P_(e){return e.replace(hD,fD)}function fD(e,t){let n=Jt[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return P_(n)}var dD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sT(e){return e.replace(dD,pD)}function pD(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function aT(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var mD={[fu]:"SHADOWMAP_TYPE_PCF",[dl]:"SHADOWMAP_TYPE_VSM"};function gD(e){return mD[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _D={[ml]:"ENVMAP_MODE_REFRACTION"};function vD(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":_D[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yD={[Ed]:"ENVMAP_BLENDING_MULTIPLY",[S1]:"ENVMAP_BLENDING_MIX",[M1]:"ENVMAP_BLENDING_ADD"};function xD(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":yD[e.combine]||"ENVMAP_BLENDING_NONE"}function SD(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=gD(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=vD(n),p=xD(n),u=lD(n),f=cD(a),m=s.createProgram(),S,_,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Tu).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Tu).join(`
`),_.length>0&&(_+=`
`)):(S=[aT(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tu).join(`
`),_=[aT(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ws?"#define TONE_MAPPING":"",n.toneMapping!==ws?Jt.tonemapping_pars_fragment:"",n.toneMapping!==ws?rD("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,sD("linearToOutputTexel",n.outputColorSpace),oD(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Tu).join(`
`)),r=P_(r),r=nT(r,n),r=iT(r,n),o=P_(o),o=nT(o,n),o=iT(o,n),r=sT(r),o=sT(o),n.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",n.glslVersion===M_?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===M_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let g=h+S+r,x=h+_+o,y=$1(s,s.VERTEX_SHADER,g),E=$1(s,s.FRAGMENT_SHADER,x);s.attachShader(m,y),s.attachShader(m,E),n.index0AttributeName!==void 0?s.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(C){if(e.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(y)||"",W=s.getShaderInfoLog(E)||"",N=D.trim(),q=P.trim(),J=W.trim(),X=!0,at=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,m,y,E);else{let Y=eT(s,y,"vertex"),tt=eT(s,E,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+Y+`
`+tt)}else N!==""?It("WebGLProgram: Program Info Log:",N):(q===""||J==="")&&(at=!1);at&&(C.diagnostics={runnable:X,programLog:N,vertexShader:{log:q,prefix:S},fragmentShader:{log:J,prefix:_}})}s.deleteShader(y),s.deleteShader(E),v=new yl(s,m),b=uD(s,m)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,tD)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=eD++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=E,this}var MD=0,B_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new z_(t),n.set(t,i)),i}},z_=class{constructor(t){this.id=MD++,this.code=t,this.usedTimes=0}};function bD(e){return e===$a||e===xu||e===Su}function TD(e,t,n,i,s,a){let r=new Xc,o=new B_,l=new Set,c=[],d=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,b,L,C,D,P){let W=C.fog,N=D.geometry,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,J=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,X=t.get(v.envMap||q,J),at=u[v.type],Y=i.precision;v.precision!==null&&(Y=i.getMaxPrecision(v.precision),Y!==v.precision&&It("WebGLProgram.getParameters:",v.precision,"not supported, using",Y,"instead."));let tt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,st=tt!==void 0?tt.length:0,xt=0;N.morphAttributes.position!==void 0&&(xt=1),N.morphAttributes.normal!==void 0&&(xt=2),N.morphAttributes.color!==void 0&&(xt=3);let Ot,j,dt,Mt;if(at){let vt=Rs[at];Ot=vt.vertexShader,j=vt.fragmentShader}else{Ot=v.vertexShader,j=v.fragmentShader;let vt=o.getVertexShaderStage(v),fe=o.getFragmentShaderStage(v);o.update(v,vt,fe),dt=vt.id,Mt=fe.id}let Lt=e.getRenderTarget(),gt=e.state.buffers.depth.getReversed(),Pt=D.isInstancedMesh===!0,Ae=D.isBatchedMesh===!0,Ct=!!v.map,Qt=!!v.matcap,oe=!!X,Gt=oe&&X.isPMREMTexture===!0,Be=!!v.aoMap,be=!!v.lightMap,Ye=!!v.bumpMap&&v.wireframe===!1,ge=!!v.normalMap,Ze=!!v.displacementMap,ce=!!v.emissiveMap,Te=!!v.metalnessMap,ke=!!v.roughnessMap,nn=v.anisotropy>0,I=v.clearcoat>0,Je=v.diffuseRoughness>0,ue=v.dispersion>0,Vt=v.retroreflectivity>0,it=v.iridescence>0,Xt=v.sheen>0,Tt=v.transmission>0,Ut=nn&&!!v.anisotropyMap,w=I&&!!v.clearcoatMap,M=I&&!!v.clearcoatNormalMap,B=I&&!!v.clearcoatRoughnessMap,rt=Je&&!!v.diffuseRoughnessMap,$=it&&!!v.iridescenceMap,ot=it&&!!v.iridescenceThicknessMap,ut=Xt&&!!v.sheenColorMap,K=Xt&&!!v.sheenRoughnessMap,Q=!!v.specularMap,nt=!!v.specularColorMap,R=!!v.specularIntensityMap,V=Tt&&!!v.transmissionMap,Z=Tt&&!!v.thicknessMap,ht=!!v.gradientMap,ct=!!v.alphaMap,ft=v.alphaTest>0,Rt=!!v.alphaHash,qt=!!v.extensions,lt=ws;v.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(lt=e.toneMapping);let Dt=Gt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Yt={shaderID:at,shaderType:v.type,shaderName:v.name,vertexShader:Ot,fragmentShader:j,defines:v.defines,customVertexShaderID:dt,customFragmentShaderID:Mt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Y,batching:Ae,batchingColor:Ae&&D._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&D.instanceColor!==null,instancingMorph:Pt&&D.morphTexture!==null,outputColorSpace:Lt===null?e.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ct,matcap:Qt,envMap:oe,envMapMode:oe&&X.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Dt.length-1:null,envMapSize:Gt?Dt[0].width:null,aoMap:Be,lightMap:be,bumpMap:Ye,normalMap:ge,displacementMap:Ze,emissiveMap:ce,normalMapObjectSpace:ge&&v.normalMapType===E1,normalMapTangentSpace:ge&&v.normalMapType===Mu,packedNormalMap:ge&&v.normalMapType===Mu&&bD(v.normalMap.format),metalnessMap:Te,roughnessMap:ke,anisotropy:nn,anisotropyMap:Ut,clearcoat:I,clearcoatMap:w,clearcoatNormalMap:M,clearcoatRoughnessMap:B,diffuseRoughness:Je,diffuseRoughnessMap:rt,dispersion:ue,retroreflection:Vt,iridescence:it,iridescenceMap:$,iridescenceThicknessMap:ot,sheen:Xt,sheenColorMap:ut,sheenRoughnessMap:K,specularMap:Q,specularColorMap:nt,specularIntensityMap:R,transmission:Tt,transmissionMap:V,thicknessMap:Z,gradientMap:ht,opaque:v.transparent===!1&&v.blending===pl&&v.alphaToCoverage===!1,alphaMap:ct,alphaTest:ft,alphaHash:Rt,combine:v.combine,mapUv:Ct&&f(v.map.channel),aoMapUv:Be&&f(v.aoMap.channel),lightMapUv:be&&f(v.lightMap.channel),bumpMapUv:Ye&&f(v.bumpMap.channel),normalMapUv:ge&&f(v.normalMap.channel),displacementMapUv:Ze&&f(v.displacementMap.channel),emissiveMapUv:ce&&f(v.emissiveMap.channel),metalnessMapUv:Te&&f(v.metalnessMap.channel),roughnessMapUv:ke&&f(v.roughnessMap.channel),anisotropyMapUv:Ut&&f(v.anisotropyMap.channel),clearcoatMapUv:w&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(v.sheenRoughnessMap.channel),specularMapUv:Q&&f(v.specularMap.channel),specularColorMapUv:nt&&f(v.specularColorMap.channel),specularIntensityMapUv:R&&f(v.specularIntensityMap.channel),transmissionMapUv:V&&f(v.transmissionMap.channel),thicknessMapUv:Z&&f(v.thicknessMap.channel),alphaMapUv:ct&&f(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ge||nn),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Ct||ct),fog:!!W,useFog:v.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&ge===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:gt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:xt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:P.filter(vt=>vt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:Ct&&v.map.isVideoTexture===!0&&ae.getTransfer(v.map.colorSpace)===ve,decodeVideoTextureEmissive:ce&&v.emissiveMap.isVideoTexture===!0&&ae.getTransfer(v.emissiveMap.colorSpace)===ve,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===As,flipSided:v.side===Ln,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:qt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&v.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function S(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)b.push(L),b.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(_(b,v),h(b,v),b.push(e.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function _(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function h(v,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function g(v){let b=u[v.type],L;if(b){let C=Rs[b];L=H1.clone(C.uniforms)}else L=v.uniforms;return L}function x(v,b){let L=d.get(b);return L!==void 0?++L.usedTimes:(L=new SD(e,b,v,s),c.push(L),d.set(b,L)),L}function y(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),d.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function A(){o.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:g,acquireProgram:x,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:A}}function ED(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function AD(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function rT(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function oT(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,S,_,h){let g=e[t];return g===void 0?(g={id:u.id,object:u,geometry:f,material:m,materialVariant:r(u),groupOrder:S,renderOrder:u.renderOrder,z:_,group:h},e[t]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=m,g.materialVariant=r(u),g.groupOrder=S,g.renderOrder=u.renderOrder,g.z=_,g.group=h),t++,g}function l(u,f,m,S,_,h,g){g.reversedDepth===!0&&(_=-_);let x=o(u,f,m,S,_,h);m.transmission>0?i.push(x):m.transparent===!0?s.push(x):n.push(x)}function c(u,f,m,S,_,h){let g=o(u,f,m,S,_,h);m.transmission>0?i.unshift(g):m.transparent===!0?s.unshift(g):n.unshift(g)}function d(u,f){n.length>1&&n.sort(u||AD),i.length>1&&i.sort(f||rT),s.length>1&&s.sort(f||rT)}function p(){for(let u=t,f=e.length;u<f;u++){let m=e[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:p,sort:d}}function wD(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new oT,e.set(i,[r])):s>=a.length?(r=new oT,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function CD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new H,color:new Ft};break;case"SpotLight":n={position:new H,direction:new H,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new H,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":n={direction:new H,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":n={color:new Ft,position:new H,halfWidth:new H,halfHeight:new H};break}return e[t.id]=n,n}}}function RD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var ND=0;function DD(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function LD(e){let t=new CD,n=RD(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,a=new Me,r=new Me;function o(c){let d=0,p=0,u=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let f=0,m=0,S=0,_=0,h=0,g=0,x=0,y=0,E=0,A=0,v=0,b=0,L=0,C=0;c.sort(DD);for(let P=0,W=c.length;P<W;P++){let N=c[P],q=N.color,J=N.intensity,X=N.distance,at=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===$a?at=N.shadow.map.texture:at=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)d+=q.r*J,p+=q.g*J,u+=q.b*J;else if(N.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(N.sh.coefficients[Y],J);C++}else if(N.isSunLight){let Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let tt=N.shadow,st=n.get(N);st.shadowIntensity=tt.intensity,st.shadowBias=tt.bias,st.shadowNormalBias=tt.normalBias,st.shadowRadius=tt.radius,st.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[m]=st,i.sunShadowMap[m]=at;let xt=tt.getViewportCount();for(let Ot=0;Ot<xt;Ot++)i.sunShadowMatrix[S+Ot]=tt.getMatrix(Ot),i.sunShadowCascade[S+Ot]=tt._cascadeData[Ot];S+=xt,m++}i.sun[f]=Y,f++}else if(N.isDirectionalLight){let Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let tt=N.shadow,st=n.get(N);st.shadowIntensity=tt.intensity,st.shadowBias=tt.bias,st.shadowNormalBias=tt.normalBias,st.shadowRadius=tt.radius,st.shadowMapSize=tt.mapSize,i.directionalShadow[_]=st,i.directionalShadowMap[_]=at,i.directionalShadowMatrix[_]=N.shadow.matrix,E++}i.directional[_]=Y,_++}else if(N.isSpotLight){let Y=t.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(q).multiplyScalar(J),Y.distance=X,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,i.spot[g]=Y;let tt=N.shadow;if(N.map&&(i.spotLightMap[b]=N.map,b++,tt.updateMatrices(N),N.castShadow&&L++),i.spotLightMatrix[g]=tt.matrix,N.castShadow){let st=n.get(N);st.shadowIntensity=tt.intensity,st.shadowBias=tt.bias,st.shadowNormalBias=tt.normalBias,st.shadowRadius=tt.radius,st.shadowMapSize=tt.mapSize,i.spotShadow[g]=st,i.spotShadowMap[g]=at,v++}g++}else if(N.isRectAreaLight){let Y=t.get(N);Y.color.copy(q).multiplyScalar(J),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),i.rectArea[x]=Y,x++}else if(N.isPointLight){let Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){let tt=N.shadow,st=n.get(N);st.shadowIntensity=tt.intensity,st.shadowBias=tt.bias,st.shadowNormalBias=tt.normalBias,st.shadowRadius=tt.radius,st.shadowMapSize=tt.mapSize,st.shadowCameraNear=tt.camera.near,st.shadowCameraFar=tt.camera.far,i.pointShadow[h]=st,i.pointShadowMap[h]=at,i.pointShadowMatrix[h]=N.shadow.matrix,A++}i.point[h]=Y,h++}else if(N.isHemisphereLight){let Y=t.get(N);Y.skyColor.copy(N.color).multiplyScalar(J),Y.groundColor.copy(N.groundColor).multiplyScalar(J),i.hemi[y]=Y,y++}}x>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=u;let D=i.hash;(D.sunLength!==f||D.directionalLength!==_||D.pointLength!==h||D.spotLength!==g||D.rectAreaLength!==x||D.hemiLength!==y||D.numSunShadows!==m||D.numDirectionalShadows!==E||D.numPointShadows!==A||D.numSpotShadows!==v||D.numSpotMaps!==b||D.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=_,i.spot.length=g,i.rectArea.length=x,i.point.length=h,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=C,D.sunLength=f,D.directionalLength=_,D.pointLength=h,D.spotLength=g,D.rectAreaLength=x,D.hemiLength=y,D.numSunShadows=m,D.numDirectionalShadows=E,D.numPointShadows=A,D.numSpotShadows=v,D.numSpotMaps=b,D.numLightProbes=C,i.version=ND++)}function l(c,d){let p=0,u=0,f=0,m=0,S=0,_=0,h=d.matrixWorldInverse;for(let g=0,x=c.length;g<x;g++){let y=c[g];if(y.isSunLight){let E=i.sun[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(h),p++}else if(y.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),u++}else if(y.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),m++}else if(y.isRectAreaLight){let E=i.rectArea[S];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(h),r.identity(),a.copy(y.matrixWorld),a.premultiply(h),r.extractRotation(a),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),S++}else if(y.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(h),f++}else if(y.isHemisphereLight){let E=i.hemi[_];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(h),_++}}}return{setup:o,setupView:l,state:i}}function lT(e){let t=new LD(e),n=[],i=[],s=[];function a(p){d.camera=p,n.length=0,i.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(n,p)}let d={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function UD(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new lT(e),t.set(s,[o])):a>=r.length?(o=new lT(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var OD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ID=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,PD=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],BD=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],cT=new Me,bu=new H,L_=new H;function zD(e,t,n){let i=new qa,s=new ee,a=new ee,r=new Ve,o=new fd,l=new dd,c={},d=n.maxTextureSize,p={[ja]:Ln,[Ln]:ja,[As]:As},u=new Ts({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:OD,fragmentShader:ID}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new $n;m.setAttribute("position",new li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ne(m,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fu;let h=this.type;this.render=function(A,v,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||A.length===0)return;this.type===n1&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fu);let L=e.getRenderTarget(),C=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),P=e.state;P.setBlending(Pr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let W=h!==this.type;W&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(q=>q.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,q=A.length;N<q;N++){let J=A[N],X=J.shadow;if(X===void 0){It("WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let at=X.getFrameExtents();s.multiply(at),a.copy(X.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/at.x),s.x=a.x*at.x,X.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/at.y),s.y=a.y*at.y,X.mapSize.y=a.y));let Y=e.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||W===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===dl){if(J.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new bi(s.x,s.y,{format:$a,type:ji,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),X.map.texture.name=J.name+".shadowMap",X.map.depthTexture=new ea(s.x,s.y,zi),X.map.depthTexture.name=J.name+".shadowMapDepth",X.map.depthTexture.format=ta,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=bn,X.map.depthTexture.magFilter=bn}else J.isPointLight?(X.map=new Eu(s.x),X.map.depthTexture=new eu(s.x,Qi)):(X.map=new bi(s.x,s.y),X.map.depthTexture=new ea(s.x,s.y,Qi)),X.map.depthTexture.name=J.name+".shadowMap",X.map.depthTexture.format=ta,this.type===fu?(X.map.depthTexture.compareFunction=Y?x_:y_,X.map.depthTexture.minFilter=Qn,X.map.depthTexture.magFilter=Qn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=bn,X.map.depthTexture.magFilter=bn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let tt=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();J.isPointLight!==!0&&X.updateMatrices(J,b);let st=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let xt=0;xt<tt;xt++){let Ot=X.getCamera(xt);if(J.isPointLight){let j=X.camera,dt=X.matrix,Mt=J.distance||j.far;Mt!==j.far&&(j.far=Mt,j.updateProjectionMatrix()),bu.setFromMatrixPosition(J.matrixWorld),j.position.copy(bu),L_.copy(j.position),L_.add(PD[xt]),j.up.copy(BD[xt]),j.lookAt(L_),j.updateMatrixWorld(),dt.makeTranslation(-bu.x,-bu.y,-bu.z),cT.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),X._frustum.setFromProjectionMatrix(cT,j.coordinateSystem,j.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)e.setRenderTarget(X.map,xt),e.clear();else{xt===0&&(e.setRenderTarget(X.map),e.clear());let j=X.getViewport(xt);r.set(a.x*j.x,a.y*j.y,a.x*j.z,a.y*j.w),P.viewport(r)}i=X.getFrustum(xt),y(v,b,Ot,J,st,this.type)}X.isPointLightShadow!==!0&&this.type===dl&&g(X,b),X.needsUpdate=!1}h=this.type,_.needsUpdate=!1,e.setRenderTarget(L,C,D)};function g(A,v){let b=t.update(S);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new bi(s.x,s.y,{format:$a,type:ji}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(v,null,b,u,S,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(v,null,b,f,S,null)}function x(A,v,b,L){let C=null,D=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)C=D;else if(C=b.isPointLight===!0?l:o,e.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let P=C.uuid,W=v.uuid,N=c[P];N===void 0&&(N={},c[P]=N);let q=N[W];q===void 0&&(q=C.clone(),N[W]=q,v.addEventListener("dispose",E)),C=q}if(C.visible=v.visible,C.wireframe=v.wireframe,L===dl?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:p[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=e.properties.get(C);P.light=b}return C}function y(A,v,b,L,C,D){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&D===dl)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let N=t.update(A),q=A.material;if(Array.isArray(q)){let J=N.groups;for(let X=0,at=J.length;X<at;X++){let Y=J[X],tt=q[Y.materialIndex];if(tt&&tt.visible){let st=x(A,tt,L,D);A.onBeforeShadow(e,A,v,b,N,st,Y),e.renderBufferDirect(b,null,N,st,A,Y),A.onAfterShadow(e,A,v,b,N,st,Y)}}}else if(q.visible){let J=x(A,q,L,D);A.onBeforeShadow(e,A,v,b,N,J,null),e.renderBufferDirect(b,null,N,J,A,null),A.onAfterShadow(e,A,v,b,N,J,null)}}let W=A.children;for(let N=0,q=W.length;N<q;N++)y(W[N],v,b,L,C,D)}function E(A){A.target.removeEventListener("dispose",E);for(let b in c){let L=c[b],C=A.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function FD(e,t){function n(){let R=!1,V=new Ve,Z=null,ht=new Ve(0,0,0,0);return{setMask:function(ct){Z!==ct&&!R&&(e.colorMask(ct,ct,ct,ct),Z=ct)},setLocked:function(ct){R=ct},setClear:function(ct,ft,Rt,qt,lt){lt===!0&&(ct*=qt,ft*=qt,Rt*=qt),V.set(ct,ft,Rt,qt),ht.equals(V)===!1&&(e.clearColor(ct,ft,Rt,qt),ht.copy(V))},reset:function(){R=!1,Z=null,ht.set(-1,0,0,0)}}}function i(){let R=!1,V=!1,Z=null,ht=null,ct=null;return{setReversed:function(ft){if(V!==ft){let Rt=t.get("EXT_clip_control");ft?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),V=ft;let qt=ct;ct=null,this.setClear(qt)}},getReversed:function(){return V},setTest:function(ft){ft?gt(e.DEPTH_TEST):Pt(e.DEPTH_TEST)},setMask:function(ft){Z!==ft&&!R&&(e.depthMask(ft),Z=ft)},setFunc:function(ft){if(V&&(ft=P1[ft]),ht!==ft){switch(ft){case Yf:e.depthFunc(e.NEVER);break;case Zf:e.depthFunc(e.ALWAYS);break;case Jf:e.depthFunc(e.LESS);break;case el:e.depthFunc(e.LEQUAL);break;case Kf:e.depthFunc(e.EQUAL);break;case Qf:e.depthFunc(e.GEQUAL);break;case jf:e.depthFunc(e.GREATER);break;case $f:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ht=ft}},setLocked:function(ft){R=ft},setClear:function(ft){ct!==ft&&(ct=ft,V&&(ft=1-ft),e.clearDepth(ft))},reset:function(){R=!1,Z=null,ht=null,ct=null,V=!1}}}function s(){let R=!1,V=null,Z=null,ht=null,ct=null,ft=null,Rt=null,qt=null,lt=null;return{setTest:function(Dt){R||(Dt?gt(e.STENCIL_TEST):Pt(e.STENCIL_TEST))},setMask:function(Dt){V!==Dt&&!R&&(e.stencilMask(Dt),V=Dt)},setFunc:function(Dt,Yt,vt){(Z!==Dt||ht!==Yt||ct!==vt)&&(e.stencilFunc(Dt,Yt,vt),Z=Dt,ht=Yt,ct=vt)},setOp:function(Dt,Yt,vt){(ft!==Dt||Rt!==Yt||qt!==vt)&&(e.stencilOp(Dt,Yt,vt),ft=Dt,Rt=Yt,qt=vt)},setLocked:function(Dt){R=Dt},setClear:function(Dt){lt!==Dt&&(e.clearStencil(Dt),lt=Dt)},reset:function(){R=!1,V=null,Z=null,ht=null,ct=null,ft=null,Rt=null,qt=null,lt=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,d={},p={},u={},f=new WeakMap,m=[],S=null,_=!1,h=null,g=null,x=null,y=null,E=null,A=null,v=null,b=new Ft(0,0,0),L=0,C=!1,D=null,P=null,W=null,N=null,q=null,J=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,at=0,Y=e.getParameter(e.VERSION);Y.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=at>=1):Y.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=at>=2);let tt=null,st={},xt=e.getParameter(e.SCISSOR_BOX),Ot=e.getParameter(e.VIEWPORT),j=new Ve().fromArray(xt),dt=new Ve().fromArray(Ot);function Mt(R,V,Z,ht){let ct=new Uint8Array(4),ft=e.createTexture();e.bindTexture(R,ft),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Rt=0;Rt<Z;Rt++)R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY?e.texImage3D(V,0,e.RGBA,1,1,ht,0,e.RGBA,e.UNSIGNED_BYTE,ct):e.texImage2D(V+Rt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ct);return ft}let Lt={};Lt[e.TEXTURE_2D]=Mt(e.TEXTURE_2D,e.TEXTURE_2D,1),Lt[e.TEXTURE_CUBE_MAP]=Mt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[e.TEXTURE_2D_ARRAY]=Mt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Lt[e.TEXTURE_3D]=Mt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),gt(e.DEPTH_TEST),r.setFunc(el),Ye(!1),ge(e_),gt(e.CULL_FACE),Be(Pr);function gt(R){d[R]!==!0&&(e.enable(R),d[R]=!0)}function Pt(R){d[R]!==!1&&(e.disable(R),d[R]=!1)}function Ae(R,V){return u[R]!==V?(e.bindFramebuffer(R,V),u[R]=V,R===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=V),R===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=V),!0):!1}function Ct(R,V){let Z=m,ht=!1;if(R){Z=f.get(V),Z===void 0&&(Z=[],f.set(V,Z));let ct=R.textures;if(Z.length!==ct.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let ft=0,Rt=ct.length;ft<Rt;ft++)Z[ft]=e.COLOR_ATTACHMENT0+ft;Z.length=ct.length,ht=!0}}else Z[0]!==e.BACK&&(Z[0]=e.BACK,ht=!0);ht&&e.drawBuffers(Z)}function Qt(R){return S!==R?(e.useProgram(R),S=R,!0):!1}let oe={[Br]:e.FUNC_ADD,[s1]:e.FUNC_SUBTRACT,[a1]:e.FUNC_REVERSE_SUBTRACT};oe[r1]=e.MIN,oe[o1]=e.MAX;let Gt={[l1]:e.ZERO,[c1]:e.ONE,[u1]:e.SRC_COLOR,[s_]:e.SRC_ALPHA,[g1]:e.SRC_ALPHA_SATURATE,[p1]:e.DST_COLOR,[f1]:e.DST_ALPHA,[h1]:e.ONE_MINUS_SRC_COLOR,[a_]:e.ONE_MINUS_SRC_ALPHA,[m1]:e.ONE_MINUS_DST_COLOR,[d1]:e.ONE_MINUS_DST_ALPHA,[_1]:e.CONSTANT_COLOR,[v1]:e.ONE_MINUS_CONSTANT_COLOR,[y1]:e.CONSTANT_ALPHA,[x1]:e.ONE_MINUS_CONSTANT_ALPHA};function Be(R,V,Z,ht,ct,ft,Rt,qt,lt,Dt){if(R===Pr){_===!0&&(Pt(e.BLEND),_=!1);return}if(_===!1&&(gt(e.BLEND),_=!0),R!==i1){if(R!==h||Dt!==C){if((g!==Br||E!==Br)&&(e.blendEquation(e.FUNC_ADD),g=Br,E=Br),Dt)switch(R){case pl:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case du:e.blendFunc(e.ONE,e.ONE);break;case n_:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case i_:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:zt("WebGLState: Invalid blending: ",R);break}else switch(R){case pl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case du:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case n_:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case i_:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",R);break}x=null,y=null,A=null,v=null,b.set(0,0,0),L=0,h=R,C=Dt}return}ct=ct||V,ft=ft||Z,Rt=Rt||ht,(V!==g||ct!==E)&&(e.blendEquationSeparate(oe[V],oe[ct]),g=V,E=ct),(Z!==x||ht!==y||ft!==A||Rt!==v)&&(e.blendFuncSeparate(Gt[Z],Gt[ht],Gt[ft],Gt[Rt]),x=Z,y=ht,A=ft,v=Rt),(qt.equals(b)===!1||lt!==L)&&(e.blendColor(qt.r,qt.g,qt.b,lt),b.copy(qt),L=lt),h=R,C=!1}function be(R,V){R.side===As?Pt(e.CULL_FACE):gt(e.CULL_FACE);let Z=R.side===Ln;V&&(Z=!Z),Ye(Z),R.blending===pl&&R.transparent===!1?Be(Pr):Be(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),r.setFunc(R.depthFunc),r.setTest(R.depthTest),r.setMask(R.depthWrite),a.setMask(R.colorWrite);let ht=R.stencilWrite;o.setTest(ht),ht&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ce(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?gt(e.SAMPLE_ALPHA_TO_COVERAGE):Pt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(R){D!==R&&(R?e.frontFace(e.CW):e.frontFace(e.CCW),D=R)}function ge(R){R!==t1?(gt(e.CULL_FACE),R!==P&&(R===e_?e.cullFace(e.BACK):R===e1?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Pt(e.CULL_FACE),P=R}function Ze(R){R!==W&&(X&&e.lineWidth(R),W=R)}function ce(R,V,Z){R?(gt(e.POLYGON_OFFSET_FILL),(N!==V||q!==Z)&&(N=V,q=Z,r.getReversed()&&(V=-V,Z=-Z),e.polygonOffset(V,Z))):Pt(e.POLYGON_OFFSET_FILL)}function Te(R){R?gt(e.SCISSOR_TEST):Pt(e.SCISSOR_TEST)}function ke(R){R===void 0&&(R=e.TEXTURE0+J-1),tt!==R&&(e.activeTexture(R),tt=R)}function nn(R,V,Z){Z===void 0&&(tt===null?Z=e.TEXTURE0+J-1:Z=tt);let ht=st[Z];ht===void 0&&(ht={type:void 0,texture:void 0},st[Z]=ht),(ht.type!==R||ht.texture!==V)&&(tt!==Z&&(e.activeTexture(Z),tt=Z),e.bindTexture(R,V||Lt[R]),ht.type=R,ht.texture=V)}function I(){let R=st[tt];R!==void 0&&R.type!==void 0&&(e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Je(){try{e.compressedTexImage2D(...arguments)}catch(R){zt("WebGLState:",R)}}function ue(){try{e.compressedTexImage3D(...arguments)}catch(R){zt("WebGLState:",R)}}function Vt(){try{e.texSubImage2D(...arguments)}catch(R){zt("WebGLState:",R)}}function it(){try{e.texSubImage3D(...arguments)}catch(R){zt("WebGLState:",R)}}function Xt(){try{e.compressedTexSubImage2D(...arguments)}catch(R){zt("WebGLState:",R)}}function Tt(){try{e.compressedTexSubImage3D(...arguments)}catch(R){zt("WebGLState:",R)}}function Ut(){try{e.texStorage2D(...arguments)}catch(R){zt("WebGLState:",R)}}function w(){try{e.texStorage3D(...arguments)}catch(R){zt("WebGLState:",R)}}function M(){try{e.texImage2D(...arguments)}catch(R){zt("WebGLState:",R)}}function B(){try{e.texImage3D(...arguments)}catch(R){zt("WebGLState:",R)}}function rt(R){return p[R]!==void 0?p[R]:e.getParameter(R)}function $(R,V){p[R]!==V&&(e.pixelStorei(R,V),p[R]=V)}function ot(R){j.equals(R)===!1&&(e.scissor(R.x,R.y,R.z,R.w),j.copy(R))}function ut(R){dt.equals(R)===!1&&(e.viewport(R.x,R.y,R.z,R.w),dt.copy(R))}function K(R,V){let Z=c.get(V);Z===void 0&&(Z=new WeakMap,c.set(V,Z));let ht=Z.get(R);ht===void 0&&(ht=e.getUniformBlockIndex(V,R.name),e.uniformBlockBinding(V,ht,ht),Z.set(R,ht))}function Q(R,V,Z){let ct=c.get(V).get(R);l[ct]!==Z&&(e.bindBufferBase(e.UNIFORM_BUFFER,ct,Z),l[ct]=Z)}function nt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},p={},tt=null,st={},u={},l={},f=new WeakMap,m=[],S=null,_=!1,h=null,g=null,x=null,y=null,E=null,A=null,v=null,b=new Ft(0,0,0),L=0,C=!1,D=null,P=null,W=null,N=null,q=null,j.set(0,0,e.canvas.width,e.canvas.height),dt.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:gt,disable:Pt,bindFramebuffer:Ae,drawBuffers:Ct,useProgram:Qt,setBlending:Be,setMaterial:be,setFlipSided:Ye,setCullFace:ge,setLineWidth:Ze,setPolygonOffset:ce,setScissorTest:Te,activeTexture:ke,bindTexture:nn,unbindTexture:I,compressedTexImage2D:Je,compressedTexImage3D:ue,texImage2D:M,texImage3D:B,pixelStorei:$,getParameter:rt,updateUBOMapping:K,uniformBlockBinding:Q,texStorage2D:Ut,texStorage3D:w,texSubImage2D:Vt,texSubImage3D:it,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Tt,scissor:ot,viewport:ut,reset:nt}}function HD(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,d=new WeakMap,p=new Set,u,f=new WeakMap,m=new Set,S=new FinalizationRegistry(w=>m.delete(w)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(w,M){return _?new OffscreenCanvas(w,M):Vc("canvas")}function g(w,M,B){let rt=1,$=Ut(w);if(($.width>B||$.height>B)&&(rt=B/Math.max($.width,$.height)),rt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ot=Math.floor(rt*$.width),ut=Math.floor(rt*$.height);u===void 0&&(u=h(ot,ut));let K=M?h(ot,ut):u;return K.width=ot,K.height=ut,K.getContext("2d").drawImage(w,0,0,ot,ut),It("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ot+"x"+ut+")."),K}else return"data"in w&&It("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),w;return w}function x(w){return w.generateMipmaps}function y(w){e.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(w,M,B,rt,$,ot=!1){if(w!==null){if(e[w]!==void 0)return e[w];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ut;rt&&(ut=t.get("EXT_texture_norm16"),ut||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===e.RED&&(B===e.FLOAT&&(K=e.R32F),B===e.HALF_FLOAT&&(K=e.R16F),B===e.UNSIGNED_BYTE&&(K=e.R8),B===e.UNSIGNED_SHORT&&ut&&(K=ut.R16_EXT),B===e.SHORT&&ut&&(K=ut.R16_SNORM_EXT)),M===e.RED_INTEGER&&(B===e.UNSIGNED_BYTE&&(K=e.R8UI),B===e.UNSIGNED_SHORT&&(K=e.R16UI),B===e.UNSIGNED_INT&&(K=e.R32UI),B===e.BYTE&&(K=e.R8I),B===e.SHORT&&(K=e.R16I),B===e.INT&&(K=e.R32I)),M===e.RG&&(B===e.FLOAT&&(K=e.RG32F),B===e.HALF_FLOAT&&(K=e.RG16F),B===e.UNSIGNED_BYTE&&(K=e.RG8),B===e.UNSIGNED_SHORT&&ut&&(K=ut.RG16_EXT),B===e.SHORT&&ut&&(K=ut.RG16_SNORM_EXT)),M===e.RG_INTEGER&&(B===e.UNSIGNED_BYTE&&(K=e.RG8UI),B===e.UNSIGNED_SHORT&&(K=e.RG16UI),B===e.UNSIGNED_INT&&(K=e.RG32UI),B===e.BYTE&&(K=e.RG8I),B===e.SHORT&&(K=e.RG16I),B===e.INT&&(K=e.RG32I)),M===e.RGB_INTEGER&&(B===e.UNSIGNED_BYTE&&(K=e.RGB8UI),B===e.UNSIGNED_SHORT&&(K=e.RGB16UI),B===e.UNSIGNED_INT&&(K=e.RGB32UI),B===e.BYTE&&(K=e.RGB8I),B===e.SHORT&&(K=e.RGB16I),B===e.INT&&(K=e.RGB32I)),M===e.RGBA_INTEGER&&(B===e.UNSIGNED_BYTE&&(K=e.RGBA8UI),B===e.UNSIGNED_SHORT&&(K=e.RGBA16UI),B===e.UNSIGNED_INT&&(K=e.RGBA32UI),B===e.BYTE&&(K=e.RGBA8I),B===e.SHORT&&(K=e.RGBA16I),B===e.INT&&(K=e.RGBA32I)),M===e.RGB&&(B===e.UNSIGNED_SHORT&&ut&&(K=ut.RGB16_EXT),B===e.SHORT&&ut&&(K=ut.RGB16_SNORM_EXT),B===e.UNSIGNED_INT_5_9_9_9_REV&&(K=e.RGB9_E5),B===e.UNSIGNED_INT_10F_11F_11F_REV&&(K=e.R11F_G11F_B10F)),M===e.RGBA){let Q=ot?Gc:ae.getTransfer($);B===e.FLOAT&&(K=e.RGBA32F),B===e.HALF_FLOAT&&(K=e.RGBA16F),B===e.UNSIGNED_BYTE&&(K=Q===ve?e.SRGB8_ALPHA8:e.RGBA8),B===e.UNSIGNED_SHORT&&ut&&(K=ut.RGBA16_EXT),B===e.SHORT&&ut&&(K=ut.RGBA16_SNORM_EXT),B===e.UNSIGNED_SHORT_4_4_4_4&&(K=e.RGBA4),B===e.UNSIGNED_SHORT_5_5_5_1&&(K=e.RGB5_A1)}return(K===e.R16F||K===e.R32F||K===e.RG16F||K===e.RG32F||K===e.RGBA16F||K===e.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(w,M){let B;return w?M===null||M===Qi||M===Fr?B=e.DEPTH24_STENCIL8:M===zi?B=e.DEPTH32F_STENCIL8:M===gl&&(B=e.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Qi||M===Fr?B=e.DEPTH_COMPONENT24:M===zi?B=e.DEPTH_COMPONENT32F:M===gl&&(B=e.DEPTH_COMPONENT16),B}function b(w,M){return x(w)===!0||w.isFramebufferTexture&&w.minFilter!==bn&&w.minFilter!==Qn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function L(w){let M=new WeakRef(w);i.get(w).__ref=M,m.add(M),S.register(w,M,M)}function C(w){let M=i.get(w).__ref;M!==void 0&&(m.delete(M),S.unregister(M))}function D(w){W(w.target)}function P(w){N(w.target)}function W(w){w.removeEventListener("dispose",D),C(w),J(w),w.isVideoTexture&&d.delete(w),w.isHTMLTexture&&p.delete(w)}function N(w){w.removeEventListener("dispose",P),C(w),at(w)}function q(){for(let w of m){let M=w.deref();M!==void 0&&(M.isRenderTarget===!0?N(M):W(M))}m.clear(),p.clear()}function J(w){let M=i.get(w);if(M.__webglInit===void 0)return;let B=w.source,rt=f.get(B);if(rt){let $=rt[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&X(w),Object.keys(rt).length===0&&f.delete(B)}i.remove(w)}function X(w){let M=i.get(w);e.deleteTexture(M.__webglTexture);let B=w.source,rt=f.get(B);delete rt[M.__cacheKey],r.memory.textures--}function at(w){let M=i.get(w);M.__depthDisposeCallback&&M.__depthDisposeCallback();let B=w.depthTexture;if(B&&B.renderTarget===w&&W(B),w.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let ot=0;ot<M.__webglFramebuffer[$].length;ot++)e.deleteFramebuffer(M.__webglFramebuffer[$][ot]);else e.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)e.deleteFramebuffer(M.__webglFramebuffer[$]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let rt=w.textures;for(let $=0,ot=rt.length;$<ot;$++){let ut=i.get(rt[$]);ut.__webglTexture&&(e.deleteTexture(ut.__webglTexture),r.memory.textures--),i.remove(rt[$])}i.remove(w)}let Y=0;function tt(){Y=0}function st(){return Y}function xt(w){Y=w}function Ot(){let w=Y;return w>=s.maxTextures&&It("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,w}function j(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.mipmapsAutoUpdate),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function dt(w,M){let B=i.get(w);if(w.isVideoTexture&&Xt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&B.__version!==w.version){let rt=w.image;if(rt===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{be(B,w,M);return}}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,B.__webglTexture,e.TEXTURE0+M)}function Mt(w,M){let B=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){be(B,w,M);return}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,B.__webglTexture,e.TEXTURE0+M)}function Lt(w,M){let B=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){be(B,w,M);return}n.bindTexture(e.TEXTURE_3D,B.__webglTexture,e.TEXTURE0+M)}function gt(w,M){let B=i.get(w);if(w.version>0&&B.__version!==w.version){Ye(B,w,M);return}n.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+M)}let Pt={[td]:e.REPEAT,[_s]:e.CLAMP_TO_EDGE,[ed]:e.MIRRORED_REPEAT},Ae={[bn]:e.NEAREST,[b1]:e.NEAREST_MIPMAP_NEAREST,[mu]:e.NEAREST_MIPMAP_LINEAR,[Qn]:e.LINEAR,[Cd]:e.LINEAR_MIPMAP_NEAREST,[na]:e.LINEAR_MIPMAP_LINEAR},Ct={[w1]:e.NEVER,[S_]:e.ALWAYS,[C1]:e.LESS,[y_]:e.LEQUAL,[R1]:e.EQUAL,[x_]:e.GEQUAL,[N1]:e.GREATER,[D1]:e.NOTEQUAL};function Qt(w,M){if(M.type===zi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Qn||M.magFilter===Cd||M.magFilter===mu||M.magFilter===na||M.minFilter===Qn||M.minFilter===Cd||M.minFilter===mu||M.minFilter===na)&&It("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(w,e.TEXTURE_WRAP_S,Pt[M.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,Pt[M.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,Pt[M.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,Ae[M.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,Ae[M.minFilter]),M.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,Ct[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===bn||M.minFilter!==mu&&M.minFilter!==na||M.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function oe(w,M){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",D),L(M));let rt=M.source,$=f.get(rt);$===void 0&&($={},f.set(rt,$));let ot=j(M);if(ot!==w.__cacheKey){$[ot]===void 0&&($[ot]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,B=!0),$[ot].usedTimes++;let ut=$[w.__cacheKey];ut!==void 0&&($[w.__cacheKey].usedTimes--,ut.usedTimes===0&&X(M)),w.__cacheKey=ot,w.__webglTexture=$[ot].texture}return B}function Gt(w,M,B){return Math.floor(Math.floor(w/B)/M)}function Be(w,M,B,rt){let ot=w.updateRanges;if(ot.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,B,rt,M.data);else{ot.sort((R,V)=>R.start-V.start);let ut=0;for(let R=1;R<ot.length;R++){let V=ot[ut],Z=ot[R],ht=V.start+V.count,ct=Gt(Z.start,M.width,4),ft=Gt(V.start,M.width,4);Z.start<=ht+1&&ct===ft&&Gt(Z.start+Z.count-1,M.width,4)===ct?V.count=Math.max(V.count,Z.start+Z.count-V.start):(++ut,ot[ut]=Z)}ot.length=ut+1;let K=n.getParameter(e.UNPACK_ROW_LENGTH),Q=n.getParameter(e.UNPACK_SKIP_PIXELS),nt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let R=0,V=ot.length;R<V;R++){let Z=ot[R],ht=Math.floor(Z.start/4),ct=Math.ceil(Z.count/4),ft=ht%M.width,Rt=Math.floor(ht/M.width),qt=ct,lt=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ft),n.pixelStorei(e.UNPACK_SKIP_ROWS,Rt),n.texSubImage2D(e.TEXTURE_2D,0,ft,Rt,qt,lt,B,rt,M.data)}w.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,K),n.pixelStorei(e.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(e.UNPACK_SKIP_ROWS,nt)}}function be(w,M,B){let rt=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(rt=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(rt=e.TEXTURE_3D);let $=oe(w,M),ot=M.source;n.bindTexture(rt,w.__webglTexture,e.TEXTURE0+B);let ut=i.get(ot);if(ot.version!==ut.__version||$===!0){if(n.activeTexture(e.TEXTURE0+B),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let lt=ae.getPrimaries(ae.workingColorSpace),Dt=M.colorSpace===sa?null:ae.getPrimaries(M.colorSpace),Yt=M.colorSpace===sa||lt===Dt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=g(M.image,!1,s.maxTextureSize);Q=Tt(M,Q);let nt=a.convert(M.format,M.colorSpace),R=a.convert(M.type),V=A(M.internalFormat,nt,R,M.normalized,M.colorSpace,M.isVideoTexture);Qt(rt,M);let Z,ht=M.mipmaps,ct=M.isVideoTexture!==!0,ft=ut.__version===void 0||$===!0,Rt=ot.dataReady,qt=b(M,Q);if(M.isDepthTexture)V=v(M.format===ia,M.type),ft&&(ct?n.texStorage2D(e.TEXTURE_2D,1,V,Q.width,Q.height):n.texImage2D(e.TEXTURE_2D,0,V,Q.width,Q.height,0,nt,R,null));else if(M.isDataTexture)if(ht.length>0){ct&&ft&&n.texStorage2D(e.TEXTURE_2D,qt,V,ht[0].width,ht[0].height);for(let lt=0,Dt=ht.length;lt<Dt;lt++)Z=ht[lt],ct?Rt&&n.texSubImage2D(e.TEXTURE_2D,lt,0,0,Z.width,Z.height,nt,R,Z.data):n.texImage2D(e.TEXTURE_2D,lt,V,Z.width,Z.height,0,nt,R,Z.data);M.generateMipmaps=!1}else ct?(ft&&n.texStorage2D(e.TEXTURE_2D,qt,V,Q.width,Q.height),Rt&&Be(M,Q,nt,R)):n.texImage2D(e.TEXTURE_2D,0,V,Q.width,Q.height,0,nt,R,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ct&&ft&&n.texStorage3D(e.TEXTURE_2D_ARRAY,qt,V,ht[0].width,ht[0].height,Q.depth);for(let lt=0,Dt=ht.length;lt<Dt;lt++)if(Z=ht[lt],M.format!==$i)if(nt!==null)if(ct){if(Rt)if(M.layerUpdates.size>0){let Yt=N_(Z.width,Z.height,M.format,M.type);for(let vt of M.layerUpdates){let fe=Z.data.subarray(vt*Yt/Z.data.BYTES_PER_ELEMENT,(vt+1)*Yt/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,lt,0,0,vt,Z.width,Z.height,1,nt,fe)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,lt,0,0,0,Z.width,Z.height,Q.depth,nt,Z.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,lt,V,Z.width,Z.height,Q.depth,0,Z.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Rt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,lt,0,0,0,Z.width,Z.height,Q.depth,nt,R,Z.data):n.texImage3D(e.TEXTURE_2D_ARRAY,lt,V,Z.width,Z.height,Q.depth,0,nt,R,Z.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ct&&ft&&n.texStorage2D(e.TEXTURE_2D,qt,V,ht[0].width,ht[0].height);for(let lt=0,Dt=ht.length;lt<Dt;lt++)Z=ht[lt],M.format!==$i?nt!==null?ct?Rt&&n.compressedTexSubImage2D(e.TEXTURE_2D,lt,0,0,Z.width,Z.height,nt,Z.data):n.compressedTexImage2D(e.TEXTURE_2D,lt,V,Z.width,Z.height,0,Z.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Rt&&n.texSubImage2D(e.TEXTURE_2D,lt,0,0,Z.width,Z.height,nt,R,Z.data):n.texImage2D(e.TEXTURE_2D,lt,V,Z.width,Z.height,0,nt,R,Z.data)}else if(M.isDataArrayTexture)if(ct){if(ft&&n.texStorage3D(e.TEXTURE_2D_ARRAY,qt,V,Q.width,Q.height,Q.depth),Rt)if(M.layerUpdates.size>0){let lt=N_(Q.width,Q.height,M.format,M.type);for(let Dt of M.layerUpdates){let Yt=Q.data.subarray(Dt*lt/Q.data.BYTES_PER_ELEMENT,(Dt+1)*lt/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Dt,Q.width,Q.height,1,nt,R,Yt)}M.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,nt,R,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,V,Q.width,Q.height,Q.depth,0,nt,R,Q.data);else if(M.isData3DTexture)ct?(ft&&n.texStorage3D(e.TEXTURE_3D,qt,V,Q.width,Q.height,Q.depth),Rt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,nt,R,Q.data)):n.texImage3D(e.TEXTURE_3D,0,V,Q.width,Q.height,Q.depth,0,nt,R,Q.data);else if(M.isFramebufferTexture){if(ft)if(ct)n.texStorage2D(e.TEXTURE_2D,qt,V,Q.width,Q.height);else{let lt=Q.width,Dt=Q.height;for(let Yt=0;Yt<qt;Yt++)n.texImage2D(e.TEXTURE_2D,Yt,V,lt,Dt,0,nt,R,null),lt>>=1,Dt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in e){let lt=e.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),Q.parentNode!==lt){lt.appendChild(Q),p.add(M),lt.onpaint=Dt=>{let Yt=Dt.changedElements;for(let vt of p)Yt.includes(vt.image)&&(vt.needsUpdate=!0)},lt.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,Q);else{let Yt=e.RGBA,vt=e.RGBA,fe=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Yt,vt,fe,Q)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ht.length>0){if(ct&&ft){let lt=Ut(ht[0]);n.texStorage2D(e.TEXTURE_2D,qt,V,lt.width,lt.height)}for(let lt=0,Dt=ht.length;lt<Dt;lt++)Z=ht[lt],ct?Rt&&n.texSubImage2D(e.TEXTURE_2D,lt,0,0,nt,R,Z):n.texImage2D(e.TEXTURE_2D,lt,V,nt,R,Z);M.generateMipmaps=!1}else if(ct){if(ft){let lt=Ut(Q);n.texStorage2D(e.TEXTURE_2D,qt,V,lt.width,lt.height)}Rt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,nt,R,Q)}else n.texImage2D(e.TEXTURE_2D,0,V,nt,R,Q);x(M)&&M.mipmapsAutoUpdate===!0&&y(rt),ut.__version=ot.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Ye(w,M,B){if(M.image.length!==6)return;let rt=oe(w,M),$=M.source;n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+B);let ot=i.get($);if($.version!==ot.__version||rt===!0){n.activeTexture(e.TEXTURE0+B);let ut=ae.getPrimaries(ae.workingColorSpace),K=M.colorSpace===sa?null:ae.getPrimaries(M.colorSpace),Q=M.colorSpace===sa||ut===K?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let nt=M.isCompressedTexture||M.image[0].isCompressedTexture,R=M.image[0]&&M.image[0].isDataTexture,V=[];for(let vt=0;vt<6;vt++)!nt&&!R?V[vt]=g(M.image[vt],!0,s.maxCubemapSize):V[vt]=R?M.image[vt].image:M.image[vt],V[vt]=Tt(M,V[vt]);let Z=V[0],ht=a.convert(M.format,M.colorSpace),ct=a.convert(M.type),ft=A(M.internalFormat,ht,ct,M.normalized,M.colorSpace),Rt=M.isVideoTexture!==!0,qt=ot.__version===void 0||rt===!0,lt=$.dataReady,Dt=b(M,Z);Qt(e.TEXTURE_CUBE_MAP,M);let Yt;if(M.isDepthTexture){if(ft=v(M.format===ia,M.type),qt)if(Rt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ft,Z.width,Z.height);else for(let vt=0;vt<6;vt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ft,Z.width,Z.height,0,ht,ct,null)}else if(nt){Rt&&qt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Dt,ft,Z.width,Z.height);for(let vt=0;vt<6;vt++){Yt=V[vt].mipmaps;for(let fe=0;fe<Yt.length;fe++){let sn=Yt[fe];M.format!==$i?ht!==null?Rt?lt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe,0,0,sn.width,sn.height,ht,sn.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe,ft,sn.width,sn.height,0,sn.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?lt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe,0,0,sn.width,sn.height,ht,ct,sn.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe,ft,sn.width,sn.height,0,ht,ct,sn.data)}}}else{if(Yt=M.mipmaps,Rt&&qt){Yt.length>0&&Dt++;let vt=Ut(V[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Dt,ft,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(R){Rt?lt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,V[vt].width,V[vt].height,ht,ct,V[vt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ft,V[vt].width,V[vt].height,0,ht,ct,V[vt].data);for(let fe=0;fe<Yt.length;fe++){let ts=Yt[fe].image[vt].image;Rt?lt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe+1,0,0,ts.width,ts.height,ht,ct,ts.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe+1,ft,ts.width,ts.height,0,ht,ct,ts.data)}}else{Rt?lt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ht,ct,V[vt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ft,ht,ct,V[vt]);for(let fe=0;fe<Yt.length;fe++){let sn=Yt[fe];Rt?lt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe+1,0,0,ht,ct,sn.image[vt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe+1,ft,ht,ct,sn.image[vt])}}}x(M)&&M.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),ot.__version=$.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function ge(w,M,B,rt,$,ot){let ut=a.convert(B.format,B.colorSpace),K=a.convert(B.type),Q=A(B.internalFormat,ut,K,B.normalized,B.colorSpace),nt=i.get(M),R=i.get(B);if(R.__renderTarget=M,!nt.__hasExternalTextures){let V=Math.max(1,M.width>>ot),Z=Math.max(1,M.height>>ot);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?n.texImage3D($,ot,Q,V,Z,M.depth,0,ut,K,null):n.texImage2D($,ot,Q,V,Z,0,ut,K,null)}n.bindFramebuffer(e.FRAMEBUFFER,w),it(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,rt,$,R.__webglTexture,0,Vt(M)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,rt,$,R.__webglTexture,ot),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ze(w,M,B){if(e.bindRenderbuffer(e.RENDERBUFFER,w),M.depthBuffer){let rt=M.depthTexture,$=rt&&rt.isDepthTexture?rt.type:null,ot=v(M.stencilBuffer,$),ut=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;it(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Vt(M),ot,M.width,M.height):B?e.renderbufferStorageMultisample(e.RENDERBUFFER,Vt(M),ot,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,ot,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ut,e.RENDERBUFFER,w)}else{let rt=M.textures;for(let $=0;$<rt.length;$++){let ot=rt[$],ut=a.convert(ot.format,ot.colorSpace),K=a.convert(ot.type),Q=A(ot.internalFormat,ut,K,ot.normalized,ot.colorSpace);it(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Vt(M),Q,M.width,M.height):B?e.renderbufferStorageMultisample(e.RENDERBUFFER,Vt(M),Q,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,Q,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ce(w,M,B){let rt=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(M.depthTexture);$.__renderTarget=M;let ot=rt?M.depthTexture.image[0]:M.depthTexture.image;(!$.__webglTexture||ot.width!==M.width||ot.height!==M.height)&&(ot.width=M.width,ot.height=M.height,M.depthTexture.needsUpdate=!0),rt?gt(M.depthTexture,0):dt(M.depthTexture,0);let ut=$.__webglTexture,K=Vt(M),Q=rt?e.TEXTURE_CUBE_MAP_POSITIVE_X+B:e.TEXTURE_2D,nt=M.depthTexture.format===ia?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===ta)it(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,nt,Q,ut,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,nt,Q,ut,0);else if(M.depthTexture.format===ia)it(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,nt,Q,ut,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,nt,Q,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(w){let M=i.get(w),B=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let rt=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),rt){let $=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,rt.removeEventListener("dispose",$)};rt.addEventListener("dispose",$),M.__depthDisposeCallback=$}M.__boundDepthTexture=rt}if(w.depthTexture&&!M.__autoAllocateDepthBuffer)if(B)for(let rt=0;rt<6;rt++)ce(M.__webglFramebuffer[rt],w,rt);else w.texture.mipmaps.length>0?ce(M.__webglFramebuffer[0],w,0):ce(M.__webglFramebuffer,w,0);else if(B){M.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[rt]),M.__webglDepthbuffer[rt]===void 0)M.__webglDepthbuffer[rt]=e.createRenderbuffer(),Ze(M.__webglDepthbuffer[rt],w,!1);else{let $=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer[rt];e.bindRenderbuffer(e.RENDERBUFFER,ot),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,ot)}}else if(w.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),Ze(M.__webglDepthbuffer,w,!1);else{let $=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ot),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,ot)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ke(w,M,B){let rt=i.get(w);M!==void 0&&ge(rt.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),B!==void 0&&Te(w)}function nn(w){let M=w.texture,B=i.get(w),rt=i.get(M);w.addEventListener("dispose",P),L(w);let $=w.textures,ot=w.isWebGLCubeRenderTarget===!0,ut=$.length>1;if(ut||(rt.__webglTexture===void 0&&(rt.__webglTexture=e.createTexture()),rt.__version=M.version,r.memory.textures++),ot){B.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){B.__webglFramebuffer[K]=[];for(let Q=0;Q<M.mipmaps.length;Q++)B.__webglFramebuffer[K][Q]=e.createFramebuffer()}else B.__webglFramebuffer[K]=e.createFramebuffer()}else{if(M.mipmaps.length>0){B.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)B.__webglFramebuffer[K]=e.createFramebuffer()}else B.__webglFramebuffer=e.createFramebuffer();if(ut)for(let K=0,Q=$.length;K<Q;K++){let nt=i.get($[K]);nt.__webglTexture===void 0&&(nt.__webglTexture=e.createTexture(),r.memory.textures++)}if(w.samples>0&&it(w)===!1){B.__webglMultisampledFramebuffer=e.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let K=0;K<$.length;K++){let Q=$[K];B.__webglColorRenderbuffer[K]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,B.__webglColorRenderbuffer[K]);let nt=a.convert(Q.format,Q.colorSpace),R=a.convert(Q.type),V=A(Q.internalFormat,nt,R,Q.normalized,Q.colorSpace,w.isXRRenderTarget===!0),Z=Vt(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,Z,V,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.RENDERBUFFER,B.__webglColorRenderbuffer[K])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=e.createRenderbuffer(),Ze(B.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ot){n.bindTexture(e.TEXTURE_CUBE_MAP,rt.__webglTexture),Qt(e.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)ge(B.__webglFramebuffer[K][Q],w,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else ge(B.__webglFramebuffer[K],w,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);x(M)?y(e.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}else if(ut){for(let K=0,Q=$.length;K<Q;K++){let nt=$[K],R=i.get(nt),V=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(V=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(V,R.__webglTexture),Qt(V,nt),ge(B.__webglFramebuffer,w,nt,e.COLOR_ATTACHMENT0+K,V,0),x(nt)&&y(V)}n.unbindTexture()}else{let K=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(K=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(K,rt.__webglTexture),Qt(K,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)ge(B.__webglFramebuffer[Q],w,M,e.COLOR_ATTACHMENT0,K,Q);else ge(B.__webglFramebuffer,w,M,e.COLOR_ATTACHMENT0,K,0);x(M)?y(K):M.mipmaps.length>0&&e.texParameteri(K,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}w.depthBuffer&&Te(w)}function I(w){let M=w.textures;for(let B=0,rt=M.length;B<rt;B++){let $=M[B];if(x($)&&$.mipmapsAutoUpdate===!0){let ot=E(w),ut=i.get($).__webglTexture;n.bindTexture(ot,ut),y(ot),n.unbindTexture()}}}let Je=[];function ue(w){if(w.samples>0){if(it(w)===!1){let M=w.textures,B=w.width,rt=w.height,$=e.COLOR_BUFFER_BIT,ot=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ut=i.get(w),K=M.length>1;if(K)for(let nt=0;nt<M.length;nt++)n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+nt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+nt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let nt=0;nt<M.length;nt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),K){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ut.__webglColorRenderbuffer[nt]);let R=i.get(M[nt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,R,0)}e.blitFramebuffer(0,0,B,rt,0,0,B,rt,$,e.NEAREST),l===!0&&(Je.length=0,Je.push(e.COLOR_ATTACHMENT0+nt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Je.push(ot),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Je))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),K)for(let nt=0;nt<M.length;nt++){n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+nt,e.RENDERBUFFER,ut.__webglColorRenderbuffer[nt]);let R=i.get(M[nt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+nt,e.TEXTURE_2D,R,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let M=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function Vt(w){return Math.min(s.maxSamples,w.samples)}function it(w){let M=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Xt(w){let M=r.render.frame;d.get(w)!==M&&(d.set(w,M),w.update())}function Tt(w,M){let B=w.colorSpace,rt=w.format,$=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==Hc&&B!==sa&&(ae.getTransfer(B)===ve?(rt!==$i||$!==ci)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",B)),M}function Ut(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=tt,this.getTextureUnits=st,this.setTextureUnits=xt,this.setTexture2D=dt,this.setTexture2DArray=Mt,this.setTexture3D=Lt,this.setTextureCube=gt,this.rebindTextures=ke,this.setupRenderTarget=nn,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=it,this.dispose=q}function GD(e,t){function n(i,s=sa){let a,r=ae.getTransfer(s);if(i===ci)return e.UNSIGNED_BYTE;if(i===Nd)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Dd)return e.UNSIGNED_SHORT_5_5_5_1;if(i===m_)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===g_)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===d_)return e.BYTE;if(i===p_)return e.SHORT;if(i===gl)return e.UNSIGNED_SHORT;if(i===Rd)return e.INT;if(i===Qi)return e.UNSIGNED_INT;if(i===zi)return e.FLOAT;if(i===ji)return e.HALF_FLOAT;if(i===__)return e.ALPHA;if(i===v_)return e.RGB;if(i===$i)return e.RGBA;if(i===ta)return e.DEPTH_COMPONENT;if(i===ia)return e.DEPTH_STENCIL;if(i===Ld)return e.RED;if(i===Ud)return e.RED_INTEGER;if(i===$a)return e.RG;if(i===Od)return e.RG_INTEGER;if(i===Id)return e.RGBA_INTEGER;if(i===gu||i===_u||i===vu||i===yu)if(r===ve)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===gu)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_u)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===gu)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_u)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vu)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yu)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pd||i===Bd||i===zd||i===Fd)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Pd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hd||i===Gd||i===Vd||i===kd||i===Xd||i===xu||i===Wd)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Hd||i===Gd)return r===ve?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Vd)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===kd)return a.COMPRESSED_R11_EAC;if(i===Xd)return a.COMPRESSED_SIGNED_R11_EAC;if(i===xu)return a.COMPRESSED_RG11_EAC;if(i===Wd)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===qd||i===Yd||i===Zd||i===Jd||i===Kd||i===Qd||i===jd||i===$d||i===tp||i===ep||i===np||i===ip||i===sp||i===ap)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===qd)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yd)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zd)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jd)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kd)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qd)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jd)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$d)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tp)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ep)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===np)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ip)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sp)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ap)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rp||i===op||i===lp)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===rp)return r===ve?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===op)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lp)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cp||i===up||i===Su||i===hp)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===cp)return a.COMPRESSED_RED_RGTC1_EXT;if(i===up)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Su)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hp)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var VD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kD=`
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

}`,F_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new nu(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Ts({vertexShader:VD,fragmentShader:kD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ne(new iu(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},H_=class extends ys{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,p=null,u=null,f=null,m=null,S=typeof XRWebGLBinding<"u",_=new F_,h={},g=n.getContextAttributes(),x=null,y=null,E=[],A=[],v=new ee,b=null,L=null,C=new Gn;C.viewport=new Ve;let D=new Gn;D.viewport=new Ve;let P=[C,D],W=new Td,N=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let dt=E[j];return dt===void 0&&(dt=new rl,E[j]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(j){let dt=E[j];return dt===void 0&&(dt=new rl,E[j]=dt),dt.getGripSpace()},this.getHand=function(j){let dt=E[j];return dt===void 0&&(dt=new rl,E[j]=dt),dt.getHandSpace()};function J(j){let dt=A.indexOf(j.inputSource);if(dt===-1)return;let Mt=E[dt];Mt!==void 0&&(Mt.update(j.inputSource,j.frame,c||r),Mt.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",at);for(let j=0;j<E.length;j++){let dt=A[j];dt!==null&&(A[j]=null,E[j].disconnect(dt))}N=null,q=null,_.reset();for(let j in h)delete h[j];if(t.setRenderTarget(x),f=null,u=null,p=null,s=null,y=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),L!==null){let j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,i.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,n)),p},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",X),s.addEventListener("inputsourceschange",at),g.xrCompatible!==!0&&await n.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Lt=null,gt=null;g.depth&&(gt=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Mt=g.stencil?ia:ta,Lt=g.stencil?Fr:Qi);let Pt={colorFormat:n.RGBA8,depthFormat:gt,scaleFactor:a};p=this.getBinding(),u=p.createProjectionLayer(Pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new bi(u.textureWidth,u.textureHeight,{format:$i,type:ci,depthTexture:new ea(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,n,Mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new bi(f.framebufferWidth,f.framebufferHeight,{format:$i,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function at(j){for(let dt=0;dt<j.removed.length;dt++){let Mt=j.removed[dt],Lt=A.indexOf(Mt);Lt>=0&&(A[Lt]=null,E[Lt].disconnect(Mt))}for(let dt=0;dt<j.added.length;dt++){let Mt=j.added[dt],Lt=A.indexOf(Mt);if(Lt===-1){for(let Pt=0;Pt<E.length;Pt++)if(Pt>=A.length){A.push(Mt),Lt=Pt;break}else if(A[Pt]===null){A[Pt]=Mt,Lt=Pt;break}if(Lt===-1)break}let gt=E[Lt];gt&&gt.connect(Mt)}}function Y(j,dt){dt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(dt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let dt=j.near,Mt=j.far;_.texture!==null&&(_.depthNear>0&&(dt=_.depthNear),_.depthFar>0&&(Mt=_.depthFar)),W.near=D.near=C.near=dt,W.far=D.far=C.far=Mt,(N!==W.near||q!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),N=W.near,q=W.far),W.layers.mask=j.layers.mask|6,C.layers.mask=W.layers.mask&-5,D.layers.mask=W.layers.mask&-3;let Lt=j.parent,gt=W.cameras;Y(W,Lt);for(let Pt=0;Pt<gt.length;Pt++)Y(gt[Pt],Lt);W.projectionMatrix.copy(C.projectionMatrix),W.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),tt(j,W,Lt)};function tt(j,dt,Mt){Mt===null?j.matrix.copy(dt.matrixWorld):(j.matrix.copy(Mt.matrixWorld),j.matrix.invert(),j.matrix.multiply(dt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(dt.projectionMatrix),j.projectionMatrixInverse.copy(dt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=sl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(W)},this.getCameraTexture=function(j){return h[j]};let st=null;function xt(j,dt){if(d=dt.getViewerPose(c||r),m=dt,d!==null){let Mt=d.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Lt=!1;Mt.length!==W.cameras.length&&(W.cameras.length=0,Lt=!0);for(let Ct=0;Ct<Mt.length;Ct++){let Qt=Mt[Ct],oe=null;if(f!==null)oe=f.getViewport(Qt);else{let Be=p.getViewSubImage(u,Qt);oe=Be.viewport,Ct===0&&(t.setRenderTargetTextures(y,Be.colorTexture,Be.depthStencilTexture),t.setRenderTarget(y))}let Gt=P[Ct];Gt===void 0&&(Gt=new Gn,Gt.layers.enable(Ct),Gt.viewport=new Ve,P[Ct]=Gt),Gt.matrix.fromArray(Qt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Qt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(oe.x,oe.y,oe.width,oe.height),Ct===0&&(W.matrix.copy(Gt.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Lt===!0&&W.cameras.push(Gt)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=i.getBinding();let Ct=p.getDepthInformation(Mt[0]);Ct&&Ct.isValid&&Ct.texture&&_.init(Ct,s.renderState)}if(gt&&gt.includes("camera-access")&&S){t.state.unbindTexture(),p=i.getBinding();for(let Ct=0;Ct<Mt.length;Ct++){let Qt=Mt[Ct].camera;if(Qt){let oe=h[Qt];oe||(oe=new nu,h[Qt]=oe);let Gt=p.getCameraImage(Qt);oe.sourceTexture=Gt}}}}for(let Mt=0;Mt<E.length;Mt++){let Lt=A[Mt],gt=E[Mt];Lt!==null&&gt!==void 0&&gt.update(Lt,dt,c||r)}st&&st(j,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),m=null}let Ot=new uT;Ot.setAnimationLoop(xt),this.setAnimationLoop=function(j){st=j},this.dispose=function(){}}},XD=new Me,xT=new Ht;xT.set(-1,0,0,0,1,0,0,0,1);function WD(e,t){function n(_,h){_.matrixAutoUpdate===!0&&_.updateMatrix(),h.value.copy(_.matrix)}function i(_,h){h.color.getRGB(_.fogColor.value,w_(e)),h.isFog?(_.fogNear.value=h.near,_.fogFar.value=h.far):h.isFogExp2&&(_.fogDensity.value=h.density)}function s(_,h,g,x,y){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?a(_,h):h.isMeshLambertMaterial?(a(_,h),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(a(_,h),p(_,h)):h.isMeshPhongMaterial?(a(_,h),d(_,h),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(a(_,h),u(_,h),h.isMeshPhysicalMaterial&&f(_,h,y)):h.isMeshMatcapMaterial?(a(_,h),m(_,h)):h.isMeshDepthMaterial?a(_,h):h.isMeshDistanceMaterial?(a(_,h),S(_,h)):h.isMeshNormalMaterial?a(_,h):h.isLineBasicMaterial?(r(_,h),h.isLineDashedMaterial&&o(_,h)):h.isPointsMaterial?l(_,h,g,x):h.isSpriteMaterial?c(_,h):h.isShadowMaterial?(_.color.value.copy(h.color),_.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(_,h){_.opacity.value=h.opacity,h.color&&_.diffuse.value.copy(h.color),h.emissive&&_.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(_.map.value=h.map,n(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,n(h.alphaMap,_.alphaMapTransform)),h.bumpMap&&(_.bumpMap.value=h.bumpMap,n(h.bumpMap,_.bumpMapTransform),_.bumpScale.value=h.bumpScale,h.side===Ln&&(_.bumpScale.value*=-1)),h.normalMap&&(_.normalMap.value=h.normalMap,n(h.normalMap,_.normalMapTransform),_.normalScale.value.copy(h.normalScale),h.side===Ln&&_.normalScale.value.negate()),h.displacementMap&&(_.displacementMap.value=h.displacementMap,n(h.displacementMap,_.displacementMapTransform),_.displacementScale.value=h.displacementScale,_.displacementBias.value=h.displacementBias),h.emissiveMap&&(_.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,_.emissiveMapTransform)),h.specularMap&&(_.specularMap.value=h.specularMap,n(h.specularMap,_.specularMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest);let g=t.get(h),x=g.envMap,y=g.envMapRotation;x&&(_.envMap.value=x,_.envMapRotation.value.setFromMatrix4(XD.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(xT),_.reflectivity.value=h.reflectivity,_.ior.value=h.ior,_.refractionRatio.value=h.refractionRatio),h.lightMap&&(_.lightMap.value=h.lightMap,_.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,_.lightMapTransform)),h.aoMap&&(_.aoMap.value=h.aoMap,_.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,_.aoMapTransform))}function r(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,h.map&&(_.map.value=h.map,n(h.map,_.mapTransform))}function o(_,h){_.dashSize.value=h.dashSize,_.totalSize.value=h.dashSize+h.gapSize,_.scale.value=h.scale}function l(_,h,g,x){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.size.value=h.size*g,_.scale.value=x*.5,h.map&&(_.map.value=h.map,n(h.map,_.uvTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,n(h.alphaMap,_.alphaMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function c(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.rotation.value=h.rotation,h.map&&(_.map.value=h.map,n(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,n(h.alphaMap,_.alphaMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function d(_,h){_.specular.value.copy(h.specular),_.shininess.value=Math.max(h.shininess,1e-4)}function p(_,h){h.gradientMap&&(_.gradientMap.value=h.gradientMap)}function u(_,h){_.metalness.value=h.metalness,h.metalnessMap&&(_.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,_.metalnessMapTransform)),_.roughness.value=h.roughness,h.roughnessMap&&(_.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,_.roughnessMapTransform)),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)}function f(_,h,g){_.ior.value=h.ior,h.diffuseRoughness>0&&(_.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),h.sheen>0&&(_.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),_.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(_.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,_.sheenColorMapTransform)),h.sheenRoughnessMap&&(_.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,_.sheenRoughnessMapTransform))),h.clearcoat>0&&(_.clearcoat.value=h.clearcoat,_.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(_.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,_.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(_.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ln&&_.clearcoatNormalScale.value.negate())),h.dispersion>0&&(_.dispersion.value=h.dispersion),h.retroreflectivity>0&&(_.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(_.iridescence.value=h.iridescence,_.iridescenceIOR.value=h.iridescenceIOR,_.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(_.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,_.iridescenceMapTransform)),h.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),h.transmission>0&&(_.transmission.value=h.transmission,_.transmissionSamplerMap.value=g.texture,_.transmissionSamplerSize.value.set(g.width,g.height),h.transmissionMap&&(_.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,_.transmissionMapTransform)),_.thickness.value=h.thickness,h.thicknessMap&&(_.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=h.attenuationDistance,_.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(_.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(_.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=h.specularIntensity,_.specularColor.value.copy(h.specularColor),h.specularColorMap&&(_.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,_.specularColorMapTransform)),h.specularIntensityMap&&(_.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,h){h.matcap&&(_.matcap.value=h.matcap)}function S(_,h){let g=t.get(h).light;_.referencePosition.value.setFromMatrixPosition(g.matrixWorld),_.nearDistance.value=g.shadow.camera.near,_.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function qD(e,t,n,i){let s={},a={};function r(g,x){let y=x.program;i.uniformBlockBinding(g,y,s[g.id])}function o(g,x){let y=s[g.id];y===void 0&&(m(g),y=l(g),s[g.id]=y,g.addEventListener("dispose",_));let E=x.program;i.updateUBOMapping(g,E);let A=t.render.frame;a[g.id]!==A&&(c(g),a[g.id]=A)}function l(g){let x=e.createBuffer(),y=g.__size,E=g.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,y,E),e.bindBuffer(e.UNIFORM_BUFFER,null),x}function c(g){let x=s[g.id],y=g.uniforms,E=g.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let A=0,v=y.length;A<v;A++){let b=y[A];if(Array.isArray(b))for(let L=0,C=b.length;L<C;L++)d(b[L],A,L,E);else d(b,A,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(g,x,y,E){if(u(g,x,y,E)===!0){let A=g.__offset,v=g.value;if(Array.isArray(v)){let b=0;for(let L=0;L<v.length;L++){let C=v[L],D=S(C,!0);p(C,g.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,g.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,g.__data)}}function p(g,x,y){typeof g=="number"||typeof g=="boolean"?x[y]=g:g.isMatrix3?(x[y]=g.elements[0],x[y+1]=g.elements[1],x[y+2]=g.elements[2],x[y+3]=0,x[y+4]=g.elements[3],x[y+5]=g.elements[4],x[y+6]=g.elements[5],x[y+7]=0,x[y+8]=g.elements[6],x[y+9]=g.elements[7],x[y+10]=g.elements[8],x[y+11]=0):ArrayBuffer.isView(g)?x.set(g.subarray(0,x.length-y),y):g.toArray(x,y)}function u(g,x,y,E){let A=g.value,v=x+"_"+y;if(Array.isArray(A)){E[v]===void 0&&(E[v]=[]);let b=E[v],L=!1;for(let C=0;C<A.length;C++)f(A[C],b,C)===!0&&(L=!0);return L}return f(A,E,v)}function f(g,x,y){if(x[y]===void 0)return typeof g=="number"||typeof g=="boolean"?x[y]=g:ArrayBuffer.isView(g)?x[y]=g.slice():x[y]=g.clone(),!0;{let E=x[y];if(typeof g=="number"||typeof g=="boolean"){if(E!==g)return x[y]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(E.equals(g)===!1)return E.copy(g),!0}}return!1}function m(g){let x=g.uniforms,y=0,E=16;for(let v=0,b=x.length;v<b;v++){let L=Array.isArray(x[v])?x[v]:[x[v]];for(let C=0,D=L.length;C<D;C++){let P=L[C],W=Array.isArray(P.value)?P.value:[P.value],N=Array.isArray(x[v])||Array.isArray(P.value),q=y;for(let X=0,at=W.length;X<at;X++){let Y=W[X],tt=S(Y,N),st=y%E,xt=st%tt.boundary,Ot=st+xt;y+=xt,Ot!==0&&E-Ot<tt.storage&&(y+=E-Ot),X===0&&(q=y),y+=tt.storage}let J=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new J((y-q)/Float32Array.BYTES_PER_ELEMENT),P.__offset=q}}let A=y%E;return A>0&&(y+=E-A),g.__size=y,g.__cache={},this}function S(g,x){let y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=16,y.storage=48):g.isMatrix4?(y.boundary=16,y.storage=64):g.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(y.boundary=16,y.storage=g.byteLength):It("WebGLRenderer: Unsupported uniform value type.",g),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function _(g){let x=g.target;x.removeEventListener("dispose",_),e.deleteBuffer(s[x.id]),delete s[x.id],delete a[x.id]}function h(){for(let g in s)e.deleteBuffer(s[g]);s={},a={}}return{bind:r,update:o,dispose:h}}var YD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cs=null;function ZD(){return Cs===null&&(Cs=new Zc(YD,16,16,$a,ji),Cs.name="DFG_LUT",Cs.minFilter=Qn,Cs.magFilter=Qn,Cs.wrapS=_s,Cs.wrapT=_s,Cs.generateMipmaps=!1,Cs.needsUpdate=!0),Cs}var pp=class{constructor(t={}){let{canvas:n=U1(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ci}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;let S=f,_=new Set([Id,Od,Ud]),h=new Set([ci,Qi,gl,Fr,Nd,Dd]),g=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,A=null,v=[],b=[],L=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ws,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,P=null,W=null,N=null,q=null;this._outputColorSpace=Hn;let J=0,X=0,at=null,Y=-1,tt=null,st=new Ve,xt=new Ve,Ot=null,j=new Ft(0),dt=0,Mt=n.width,Lt=n.height,gt=1,Pt=null,Ae=null,Ct=new Ve(0,0,Mt,Lt),Qt=new Ve(0,0,Mt,Lt),oe=!1,Gt=new qa,Be=new rd,be=!1,Ye=!1,ge=new Me,Ze=new H,ce=new Ve,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function nn(){return at===null?gt:1}let I=i;function Je(T,U){return n.getContext(T,U)}let ue,Vt,it,Xt,Tt,Ut,w,M,B,rt,$,ot,ut,K,Q,nt,R,V,Z,ht,ct,ft,Rt;try{let T={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",Dt,!1),n.addEventListener("webglcontextrestored",Yt,!1),n.addEventListener("webglcontextcreationerror",vt,!1),I===null){let U="webgl2";if(I=Je(U,T),I===null)throw Je(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(T){throw n.removeEventListener("webglcontextlost",Dt,!1),n.removeEventListener("webglcontextrestored",Yt,!1),n.removeEventListener("webglcontextcreationerror",vt,!1),zt("WebGLRenderer: "+T.message),T}function qt(){ue=new aN(I),ue.init(),ct=new GD(I,ue),Vt=new Z3(I,ue,t,ct),it=new FD(I,ue),Vt.reversedDepthBuffer&&u&&it.buffers.depth.setReversed(!0),W=I.createFramebuffer(),N=I.createFramebuffer(),q=I.createFramebuffer(),Xt=new lN(I),Tt=new ED,Ut=new HD(I,ue,it,Tt,Vt,ct,Xt),w=new sN(C),M=new uR(I),ft=new q3(I,M),B=new rN(I,M,Xt,ft),rt=new uN(I,B,M,ft,Xt),V=new cN(I,Vt,Ut),Q=new J3(Tt),$=new TD(C,w,ue,Vt,ft,Q),ot=new WD(C,Tt),ut=new wD,K=new UD(ue),R=new W3(C,w,it,rt,m,l),nt=new zD(C,rt,Vt),Rt=new qD(I,Xt,Vt,it),Z=new Y3(I,ue,Xt),ht=new oN(I,ue,Xt),Xt.programs=$.programs,C.capabilities=Vt,C.extensions=ue,C.properties=Tt,C.renderLists=ut,C.shadowMap=nt,C.state=it,C.info=Xt}S!==ci&&(L=new fN(S,n.width,n.height,o,s,a));let lt=new H_(C,I);this.xr=lt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=ue.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ue.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(T){T!==void 0&&(gt=T,this.setSize(Mt,Lt,!1))},this.getSize=function(T){return T.set(Mt,Lt)},this.setSize=function(T,U,k=!0){if(lt.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=T,Lt=U,n.width=Math.floor(T*gt),n.height=Math.floor(U*gt),k===!0&&(n.style.width=T+"px",n.style.height=U+"px"),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(Mt*gt,Lt*gt).floor()},this.setDrawingBufferSize=function(T,U,k){Mt=T,Lt=U,gt=k,n.width=Math.floor(T*k),n.height=Math.floor(U*k),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(S===ci){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(st)},this.getViewport=function(T){return T.copy(Ct)},this.setViewport=function(T,U,k,z){T.isVector4?Ct.set(T.x,T.y,T.z,T.w):Ct.set(T,U,k,z),it.viewport(st.copy(Ct).multiplyScalar(nn()).round())},this.getScissor=function(T){return T.copy(Qt)},this.setScissor=function(T,U,k,z){T.isVector4?Qt.set(T.x,T.y,T.z,T.w):Qt.set(T,U,k,z),it.scissor(xt.copy(Qt).multiplyScalar(nn()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(T){it.setScissorTest(oe=T)},this.setOpaqueSort=function(T){Pt=T},this.setTransparentSort=function(T){Ae=T},this.getClearColor=function(T){return T.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,k=!0){let z=0;if(T){let F=!1;if(at!==null){let _t=at.texture.format;F=_.has(_t)}if(F){let _t=at.texture.type,Et=h.has(_t),mt=R.getClearColor(),St=R.getClearAlpha(),Nt=mt.r,Wt=mt.g,ne=mt.b;Et?(g[0]=Nt,g[1]=Wt,g[2]=ne,g[3]=St,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Nt,x[1]=Wt,x[2]=ne,x[3]=St,I.clearBufferiv(I.COLOR,0,x))}else z|=I.COLOR_BUFFER_BIT}U&&(z|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&I.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),P=T},this.dispose=function(){n.removeEventListener("webglcontextlost",Dt,!1),n.removeEventListener("webglcontextrestored",Yt,!1),n.removeEventListener("webglcontextcreationerror",vt,!1),R.dispose(),ut.dispose(),K.dispose(),Ut.dispose(),Tt.dispose(),w.dispose(),rt.dispose(),B.dispose(),ft.dispose(),Rt.dispose(),$.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",pt),lt.removeEventListener("sessionend",bt),jt.stop()};function Dt(T){T.preventDefault(),b_("WebGLRenderer: Context Lost."),D=!0}function Yt(){b_("WebGLRenderer: Context Restored."),D=!1;let T=Xt.autoReset,U=nt.enabled,k=nt.autoUpdate,z=nt.needsUpdate,F=nt.type;qt(),Xt.autoReset=T,nt.enabled=U,nt.autoUpdate=k,nt.needsUpdate=z,nt.type=F}function vt(T){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function fe(T){let U=T.target;U.removeEventListener("dispose",fe),sn(U)}function sn(T){ts(T),Tt.remove(T)}function ts(T){let U=Tt.get(T).programs;U!==void 0&&(U.forEach(function(k){$.releaseProgram(k)}),T.isShaderMaterial&&$.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,k,z,F,_t){U===null&&(U=Te);let Et=F.isMesh&&F.matrixWorld.determinantAffine()<0,mt=CT(T,U,k,z,F);it.setMaterial(z,Et);let St=k.index,Nt=1;if(z.wireframe===!0){if(St=B.getWireframeAttribute(k),St===void 0)return;Nt=2}let Wt=k.drawRange,ne=k.attributes.position,At=Wt.start*Nt,ie=(Wt.start+Wt.count)*Nt;_t!==null&&(At=Math.max(At,_t.start*Nt),ie=Math.min(ie,(_t.start+_t.count)*Nt)),St!==null?(At=Math.max(At,0),ie=Math.min(ie,St.count)):ne!=null&&(At=Math.max(At,0),ie=Math.min(ie,ne.count));let an=ie-At;if(an<0||an===1/0)return;ft.setup(F,z,mt,k,St);let Le,we=Z;if(St!==null&&(Le=M.get(St),we=ht,we.setIndex(Le)),F.isMesh)z.wireframe===!0?(it.setLineWidth(z.wireframeLinewidth*nn()),we.setMode(I.LINES)):we.setMode(I.TRIANGLES);else if(F.isLine){let Un=z.linewidth;Un===void 0&&(Un=1),it.setLineWidth(Un*nn()),F.isLineSegments?we.setMode(I.LINES):F.isLineLoop?we.setMode(I.LINE_LOOP):we.setMode(I.LINE_STRIP)}else F.isPoints?we.setMode(I.POINTS):F.isSprite&&we.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))we.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Un=F._multiDrawStarts,wt=F._multiDrawCounts,Wn=F._multiDrawCount,de=St?M.get(St).bytesPerElement:1,tr=Tt.get(z).currentProgram.getUniforms();for(let On=0;On<Wn;On++)tr.setValue(I,"_gl_DrawID",On),we.render(Un[On]/de,wt[On])}else if(F.isInstancedMesh)we.renderInstances(At,an,F.count);else if(k.isInstancedBufferGeometry){let Un=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,wt=Math.min(k.instanceCount,Un);we.renderInstances(At,an,wt)}else we.render(At,an)};function Ei(T,U,k,z){P!==null&&T.isNodeMaterial&&P.setObject(z,T),be===!0&&Q.setState(T,k,!1),T.transparent===!0&&T.side===As&&T.forceSinglePass===!1?(T.side=Ln,T.needsUpdate=!0,bl(T,U,z),T.side=ja,T.needsUpdate=!0,bl(T,U,z),T.side=As):bl(T,U,z)}this.compile=function(T,U,k=null){k===null&&(k=T),P!==null&&P.renderStart(T,U,k),A=K.get(k),A.init(U),b.push(A),k.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(A.pushLight(F),F.castShadow&&A.pushShadow(F))}),T!==k&&T.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(A.pushLight(F),F.castShadow&&A.pushShadow(F))}),A.setupLights(),P!==null&&P.updateLights(A.state.lightsArray),Ye=this.localClippingEnabled,be=Q.init(this.clippingPlanes,Ye),be===!0&&Q.setGlobalState(this.clippingPlanes,U),P!==null&&nt.render(A.state.shadowsArray,k,U);let z=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let _t=F.material;if(_t)if(Array.isArray(_t))for(let Et=0;Et<_t.length;Et++){let mt=_t[Et];Ei(mt,k,U,F),z.add(mt)}else Ei(_t,k,U,F),z.add(_t)}),A=b.pop(),P!==null&&P.renderEnd(),z},this.compileAsync=function(T,U,k=null){let z=this.compile(T,U,k);return new Promise(F=>{function _t(){if(z.forEach(function(Et){let St=Tt.get(Et).currentProgram;(St===void 0||St.isReady())&&z.delete(Et)}),z.size===0){F(T);return}setTimeout(_t,10)}ue.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Xn=null;function G(T){Xn&&Xn(T)}function pt(){jt.stop()}function bt(){jt.start()}let jt=new uT;jt.setAnimationLoop(G),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(T){Xn=T,lt.setAnimationLoop(T),T===null?jt.stop():jt.start()},lt.addEventListener("sessionstart",pt),lt.addEventListener("sessionend",bt),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;P!==null&&P.renderStart(T,U);let k=lt.enabled===!0&&lt.isPresenting===!0,z=L!==null&&(at===null||k)&&L.begin(C,at);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(U),U=lt.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,U,at),A=K.get(T,b.length),A.init(U),A.state.textureUnits=Ut.getTextureUnits(),b.push(A),ge.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Be.setFromArrayCamera(U):Gt.setFromProjectionMatrix(ge,Bi,U.reversedDepth),Ye=this.localClippingEnabled,be=Q.init(this.clippingPlanes,Ye),E=ut.get(T,v.length),E.init(),v.push(E),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Et=C.xr.getDepthSensingMesh();Et!==null&&hn(Et,U,-1/0,C.sortObjects)}hn(T,U,0,C.sortObjects),E.finish(),P!==null&&P.updateLights(A.state.lightsArray),C.sortObjects===!0&&E.sort(Pt,Ae),ke=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,ke&&R.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),be===!0&&Q.beginShadows();let F=A.state.shadowsArray;if(nt.render(F,T,U),be===!0&&Q.endShadows(),(z&&L.hasRenderPass())===!1){let Et=E.opaque,mt=E.transmissive;if(A.setupLights(),U.isArrayCamera){let St=U.cameras;if(mt.length>0)for(let Nt=0,Wt=St.length;Nt<Wt;Nt++){let ne=St[Nt];Fe(Et,mt,T,ne)}ke&&R.render(T);for(let Nt=0,Wt=St.length;Nt<Wt;Nt++){let ne=St[Nt];$e(E,T,ne,ne.viewport)}}else mt.length>0&&Fe(Et,mt,T,U),ke&&R.render(T),$e(E,T,U)}at!==null&&X===0&&(Ut.updateMultisampleRenderTarget(at),Ut.updateRenderTargetMipmap(at)),z&&L.end(C),T.isScene===!0&&T.onAfterRender(C,T,U),ft.resetDefaultState(),Y=-1,tt=null,b.pop(),b.length>0?(A=b[b.length-1],Ut.setTextureUnits(A.state.textureUnits),be===!0&&Q.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,P!==null&&P.renderEnd()};function hn(T,U,k,z){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)k=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){let Et=U.isArrayCamera?Be:Gt;if(!T.frustumCulled||T.intersectsFrustum(Et)){z&&ce.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ge);let mt=rt.update(T),St=T.material;St.visible&&E.push(T,mt,St,k,ce.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Et=U.isArrayCamera?Be:Gt;if(!T.frustumCulled||T.intersectsFrustum(Et)){let mt=rt.update(T),St=T.material;if(z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ce.copy(T.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),ce.copy(mt.boundingSphere.center)),ce.applyMatrix4(T.matrixWorld).applyMatrix4(ge)),Array.isArray(St)){let Nt=mt.groups;for(let Wt=0,ne=Nt.length;Wt<ne;Wt++){let At=Nt[Wt],ie=St[At.materialIndex];ie&&ie.visible&&E.push(T,mt,ie,k,ce.z,At,U)}}else St.visible&&E.push(T,mt,St,k,ce.z,null,U)}}}let _t=T.children;for(let Et=0,mt=_t.length;Et<mt;Et++)hn(_t[Et],U,k,z)}function $e(T,U,k,z){let{opaque:F,transmissive:_t,transparent:Et}=T;A.setupLightsView(k),be===!0&&Q.setGlobalState(C.clippingPlanes,k),z&&it.viewport(st.copy(z)),F.length>0&&De(F,U,k),_t.length>0&&De(_t,U,k),Et.length>0&&De(Et,U,k),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function Fe(T,U,k,z){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[z.id]===void 0){let At=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[z.id]=new bi(1,1,{generateMipmaps:!0,type:At?ji:ci,minFilter:na,samples:Math.max(4,Vt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let _t=A.state.transmissionRenderTarget[z.id],Et=z.viewport||st;_t.setSize(Et.z*C.transmissionResolutionScale,Et.w*C.transmissionResolutionScale);let mt=C.getRenderTarget(),St=C.getActiveCubeFace(),Nt=C.getActiveMipmapLevel();C.setRenderTarget(_t),C.getClearColor(j),dt=C.getClearAlpha(),dt<1&&C.setClearColor(16777215,.5),C.clear(),ke&&R.render(k);let Wt=C.toneMapping;C.toneMapping=ws;let ne=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),A.setupLightsView(z),be===!0&&Q.setGlobalState(C.clippingPlanes,z),De(T,k,z),Ut.updateMultisampleRenderTarget(_t),Ut.updateRenderTargetMipmap(_t),ue.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let ie=0,an=U.length;ie<an;ie++){let Le=U[ie],{object:we,geometry:Un,material:wt,group:Wn}=Le;if(wt.side===As&&we.layers.test(z.layers)){let de=wt.side;wt.side=Ln,wt.needsUpdate=!0,ra(we,k,z,Un,wt,Wn),wt.side=de,wt.needsUpdate=!0,At=!0}}At===!0&&(Ut.updateMultisampleRenderTarget(_t),Ut.updateRenderTargetMipmap(_t))}C.setRenderTarget(mt,St,Nt),C.setClearColor(j,dt),ne!==void 0&&(z.viewport=ne),C.toneMapping=Wt}function De(T,U,k){let z=U.isScene===!0?U.overrideMaterial:null;for(let F=0,_t=T.length;F<_t;F++){let Et=T[F],{object:mt,geometry:St,group:Nt}=Et,Wt=Et.material;Wt.allowOverride===!0&&z!==null&&(Wt=z),mt.layers.test(k.layers)&&ra(mt,U,k,St,Wt,Nt)}}function ra(T,U,k,z,F,_t){P!==null&&F.isNodeMaterial&&P.setObject(T,F),T.onBeforeRender(C,U,k,z,F,_t),T.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(C,U,k,z,T,_t),F.transparent===!0&&F.side===As&&F.forceSinglePass===!1?(F.side=Ln,F.needsUpdate=!0,C.renderBufferDirect(k,U,z,F,T,_t),F.side=ja,F.needsUpdate=!0,C.renderBufferDirect(k,U,z,F,T,_t),F.side=As):C.renderBufferDirect(k,U,z,F,T,_t),T.onAfterRender(C,U,k,z,F,_t)}function Xe(T){let U=0;for(let k of T)k.texture!==null&&U++;return U}function bl(T,U,k){U.isScene!==!0&&(U=Te);let z=Tt.get(T),F=A.state.lights,_t=A.state.shadowsArray,Et=F.state.version,mt=$.getParameters(T,F.state,_t,U,k,A.state.lightProbeGridArray),St=$.getProgramCacheKey(mt),Nt=z.programs;z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;let Wt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;z.envMap=w.get(T.envMap||z.environment,Wt),z.envMapRotation=z.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Nt===void 0&&(T.addEventListener("dispose",fe),Nt=new Map,z.programs=Nt,z.programVariants=new Map);let ne=Nt.get(St);if(ne!==void 0){if(z.currentProgram===ne&&z.lightsStateVersion===Et)return V_(T,mt),ne}else mt.uniforms=$.getUniforms(T),P!==null&&T.isNodeMaterial&&P.build(T,k,mt),T.onBeforeCompile(mt,C),ne=$.acquireProgram(mt,St),Nt.set(St,ne),z.uniforms=mt.uniforms;let At=z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(At.clippingPlanes=Q.uniform),V_(T,mt),z.needsLights=NT(T),z.lightsStateVersion=Et,z.needsLights&&(At.ambientLightColor.value=F.state.ambient,At.lightProbe.value=F.state.probe,At.sunLights.value=F.state.sun,At.sunLightShadows.value=F.state.sunShadow,At.directionalLights.value=F.state.directional,At.directionalLightShadows.value=F.state.directionalShadow,At.spotLights.value=F.state.spot,At.spotLightShadows.value=F.state.spotShadow,At.rectAreaLights.value=F.state.rectArea,At.ltc_1.value=F.state.rectAreaLTC1,At.ltc_2.value=F.state.rectAreaLTC2,At.pointLights.value=F.state.point,At.pointLightShadows.value=F.state.pointShadow,At.hemisphereLights.value=F.state.hemi,At.sunShadowMatrix.value=F.state.sunShadowMatrix,At.sunShadowCascade.value=F.state.sunShadowCascade,At.directionalShadowMatrix.value=F.state.directionalShadowMatrix,At.spotLightMatrix.value=F.state.spotLightMatrix,At.spotLightMap.value=F.state.spotLightMap,At.pointShadowMatrix.value=F.state.pointShadowMatrix),z.numLightProbeGrids=Xe(A.state.lightProbeGridArray),z.currentProgram=ne,z.uniformsList=null,ne}function wT(T,U,k,z,F){let _t=Tt.get(T),Et=_t.currentProgram.id+","+z+","+F,mt=_t.programVariants.get(Et);return mt===void 0?(mt=bl(T,U,k),_t.programVariants.set(Et,mt)):(_t.currentProgram=mt,_t.uniformsList=null,_t.outputColorSpace=z,_t.toneMapping=F),mt}function G_(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=yl.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function V_(T,U){let k=Tt.get(T);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function CT(T,U,k,z,F){U.isScene!==!0&&(U=Te),Ut.resetTextureUnits();let _t=U.fog,Et=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,mt=at===null?C.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ae.workingColorSpace,St=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Nt=w.get(z.envMap||Et,St),Wt=z.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,ne=!!k.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),At=!!k.morphAttributes.position,ie=!!k.morphAttributes.normal,an=!!k.morphAttributes.color,Le=ws;z.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Le=C.toneMapping);let we=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Un=we!==void 0?we.length:0,wt=Tt.get(z),Wn=A.state.lights;if(be===!0&&(Ye===!0||T!==tt)){let We=T===tt&&z.id===Y;Q.setState(z,T,We)}let de=!1,tr=!1;z.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Wn.state.version||F.isBatchedMesh&&wt.batching===!1||!F.isBatchedMesh&&wt.batching===!0||F.isBatchedMesh&&wt.batchingColor===!0&&F._colorsTexture===null||F.isBatchedMesh&&wt.batchingColor===!1&&F._colorsTexture!==null||F.isInstancedMesh&&wt.instancing===!1||!F.isInstancedMesh&&wt.instancing===!0||F.isSkinnedMesh&&wt.skinning===!1||!F.isSkinnedMesh&&wt.skinning===!0||F.isInstancedMesh&&wt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&wt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&wt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&wt.instancingMorph===!1&&F.morphTexture!==null||wt.envMap!==Nt||z.fog===!0&&wt.fog!==_t||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Q.numPlanes||wt.numIntersection!==Q.numIntersection)||wt.vertexAlphas!==Wt||wt.vertexTangents!==ne||wt.morphTargets!==At||wt.morphNormals!==ie||wt.morphColors!==an||wt.morphTargetsCount!==Un||wt.numLightProbeGrids!==Xe(A.state.lightProbeGridArray)?de=!0:(wt.outputColorSpace!==mt||wt.toneMapping!==Le)&&(tr=!0):(de=!0,wt.__version=z.version);let On=wt.currentProgram;(de===!0||tr===!0)&&(On=tr===!0?wT(z,U,F,mt,Le):bl(z,U,F),P&&z.isNodeMaterial&&P.onUpdateProgram(z,On,wt));let Ru=!1,oa=!1,er=!1,le=On.getUniforms(),Tn=wt.uniforms;if(it.useProgram(On.program)&&(Ru=!0,oa=!0,er=!0),z.id!==Y&&(Y=z.id,oa=!0),Ru||tt!==T){it.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),le.setValue(I,"projectionMatrix",T.projectionMatrix),le.setValue(I,"viewMatrix",T.matrixWorldInverse);let _n=le.map.cameraPosition;_n!==void 0&&_n.setValue(I,Ze.setFromMatrixPosition(T.matrixWorld)),Vt.logarithmicDepthBuffer&&le.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&le.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),tt!==T&&(tt=T,oa=!0,er=!0)}if(wt.needsLights&&(Wn.state.sunShadowMap.length>0&&le.setValue(I,"sunShadowMap",Wn.state.sunShadowMap,Ut),Wn.state.directionalShadowMap.length>0&&le.setValue(I,"directionalShadowMap",Wn.state.directionalShadowMap,Ut),Wn.state.spotShadowMap.length>0&&le.setValue(I,"spotShadowMap",Wn.state.spotShadowMap,Ut),Wn.state.pointShadowMap.length>0&&le.setValue(I,"pointShadowMap",Wn.state.pointShadowMap,Ut)),F.isSkinnedMesh){le.setOptional(I,F,"bindMatrix"),le.setOptional(I,F,"bindMatrixInverse");let We=F.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),le.setValue(I,"boneTexture",We.boneTexture,Ut))}F.isBatchedMesh&&(le.setOptional(I,F,"batchingTexture"),le.setValue(I,"batchingTexture",F._matricesTexture,Ut),le.setOptional(I,F,"batchingIdTexture"),le.setValue(I,"batchingIdTexture",F._indirectTexture,Ut),le.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&le.setValue(I,"batchingColorTexture",F._colorsTexture,Ut));let Fi=k.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&V.update(F,k,On),(oa||wt.receiveShadow!==F.receiveShadow)&&(wt.receiveShadow=F.receiveShadow,le.setValue(I,"receiveShadow",F.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(Tn.envMapIntensity.value=U.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=ZD()),oa){if(le.setValue(I,"toneMappingExposure",C.toneMappingExposure),wt.needsLights&&RT(Tn,er),_t&&z.fog===!0&&ot.refreshFogUniforms(Tn,_t),ot.refreshMaterialUniforms(Tn,z,gt,Lt,A.state.transmissionRenderTarget[T.id]),wt.needsLights&&wt.numLightProbeGrids>0){let We=y,_n=0;for(let Ns of A.state.lightProbeGridArray)Ns.texture!==null&&(We.textures[_n]=Ns.texture,We.min[_n]=Ns.boundingBox.min,We.max[_n]=Ns.boundingBox.max,We.resolution[_n]=Ns.resolution,_n++);for(let Ns in We)We[Ns].length=_n;Tn.probesSH.value=We.textures,Tn.probesMin.value=We.min,Tn.probesMax.value=We.max,Tn.probesResolution.value=We.resolution}yl.upload(I,G_(wt),Tn,Ut)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(yl.upload(I,G_(wt),Tn,Ut),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&le.setValue(I,"center",F.center),le.setValue(I,"modelViewMatrix",F.modelViewMatrix),le.setValue(I,"normalMatrix",F.normalMatrix),le.setValue(I,"modelMatrix",F.matrixWorld),z.uniformsGroups!==void 0){let We=z.uniformsGroups;for(let _n=0,Ns=We.length;_n<Ns;_n++){let X_=We[_n];Rt.update(X_,On),Rt.bind(X_,On)}}return On}function RT(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function NT(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(T,U,k){let z=Tt.get(T);z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Tt.get(T.texture).__webglTexture=U,Tt.get(T.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:k,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let k=Tt.get(T);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,k=0){at=T,J=U,X=k;let z=null,F=!1,_t=!1;if(T){let mt=Tt.get(T);if(mt.__useDefaultFramebuffer!==void 0){it.bindFramebuffer(I.FRAMEBUFFER,mt.__webglFramebuffer),st.copy(T.viewport),xt.copy(T.scissor),Ot=T.scissorTest,it.viewport(st),it.scissor(xt),it.setScissorTest(Ot),Y=-1;return}else if(mt.__webglFramebuffer===void 0)Ut.setupRenderTarget(T);else if(mt.__hasExternalTextures)Ut.rebindTextures(T,Tt.get(T.texture).__webglTexture,Tt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Wt=T.depthTexture;if(mt.__boundDepthTexture!==Wt){if(Wt!==null&&Tt.has(Wt)&&(T.width!==Wt.image.width||T.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(T)}}let St=T.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(_t=!0);let Nt=Tt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Nt[U])?z=Nt[U][k]:z=Nt[U],F=!0):T.samples>0&&Ut.useMultisampledRTT(T)===!1?z=Tt.get(T).__webglMultisampledFramebuffer:Array.isArray(Nt)?z=Nt[k]:z=Nt,st.copy(T.viewport),xt.copy(T.scissor),Ot=T.scissorTest}else st.copy(Ct).multiplyScalar(gt).floor(),xt.copy(Qt).multiplyScalar(gt).floor(),Ot=oe;if(k!==0&&(z=W),it.bindFramebuffer(I.FRAMEBUFFER,z)&&it.drawBuffers(T,z),it.viewport(st),it.scissor(xt),it.setScissorTest(Ot),F){let mt=Tt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,mt.__webglTexture,k)}else if(_t){let mt=U;for(let St=0;St<T.textures.length;St++){let Nt=Tt.get(T.textures[St]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+St,Nt.__webglTexture,k,mt)}}else if(T!==null&&k!==0){let mt=Tt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,mt.__webglTexture,k)}Y=-1};function k_(T){let U=Tt.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=Vt.textureFormatReadable(T.format),U.__typeReadable=Vt.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,k,z,F,_t,Et,mt=0){if(!(T&&T.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et],Array.isArray(St)&&(St=St[0])),St){it.bindFramebuffer(I.FRAMEBUFFER,St);try{let Nt=T.textures[mt],Wt=Nt.format,ne=Nt.type;T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+mt);let At=k_(Nt);if(At.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-z&&k>=0&&k<=T.height-F&&I.readPixels(U,k,z,F,ct.convert(Wt),ct.convert(ne),_t)}finally{let Nt=at!==null?Tt.get(at).__webglFramebuffer:null;it.bindFramebuffer(I.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(T,U,k,z,F,_t,Et,mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et],Array.isArray(St)&&(St=St[0])),St)if(U>=0&&U<=T.width-z&&k>=0&&k<=T.height-F){it.bindFramebuffer(I.FRAMEBUFFER,St);let Nt=T.textures[mt],Wt=Nt.format,ne=Nt.type;T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+mt);let At=k_(Nt);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ie),I.bufferData(I.PIXEL_PACK_BUFFER,_t.byteLength,I.STREAM_READ),I.readPixels(U,k,z,F,ct.convert(Wt),ct.convert(ne),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let an=at!==null?Tt.get(at).__webglFramebuffer:null;it.bindFramebuffer(I.FRAMEBUFFER,an);let Le=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await I1(I,Le,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ie),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,_t),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(ie),I.deleteSync(Le),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,k=0){let z=Math.pow(2,-k),F=Math.floor(T.image.width*z),_t=Math.floor(T.image.height*z),Et=U!==null?U.x:0,mt=U!==null?U.y:0;Ut.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,k,0,0,Et,mt,F,_t),it.unbindTexture()},this.copyTextureToTexture=function(T,U,k=null,z=null,F=0,_t=0){let Et,mt,St,Nt,Wt,ne,At,ie,an,Le=T.isCompressedTexture?T.mipmaps[_t]:T.image;if(k!==null)Et=k.max.x-k.min.x,mt=k.max.y-k.min.y,St=k.isBox3?k.max.z-k.min.z:1,Nt=k.min.x,Wt=k.min.y,ne=k.isBox3?k.min.z:0;else{let le=Math.pow(2,-F);Et=Math.floor(Le.width*le),mt=Math.floor(Le.height*le),T.isDataArrayTexture?St=Le.depth:T.isData3DTexture?St=Math.floor(Le.depth*le):St=1,Nt=0,Wt=0,ne=0}z!==null?(At=z.x,ie=z.y,an=z.z):(At=0,ie=0,an=0);let we=ct.convert(U.format),Un=ct.convert(U.type),wt;U.isData3DTexture?(Ut.setTexture3D(U,0),wt=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ut.setTexture2DArray(U,0),wt=I.TEXTURE_2D_ARRAY):(Ut.setTexture2D(U,0),wt=I.TEXTURE_2D),it.activeTexture(I.TEXTURE0),it.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),it.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),it.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);let Wn=it.getParameter(I.UNPACK_ROW_LENGTH),de=it.getParameter(I.UNPACK_IMAGE_HEIGHT),tr=it.getParameter(I.UNPACK_SKIP_PIXELS),On=it.getParameter(I.UNPACK_SKIP_ROWS),Ru=it.getParameter(I.UNPACK_SKIP_IMAGES);it.pixelStorei(I.UNPACK_ROW_LENGTH,Le.width),it.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Le.height),it.pixelStorei(I.UNPACK_SKIP_PIXELS,Nt),it.pixelStorei(I.UNPACK_SKIP_ROWS,Wt),it.pixelStorei(I.UNPACK_SKIP_IMAGES,ne);let oa=T.isDataArrayTexture||T.isData3DTexture,er=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let le=Tt.get(T),Tn=Tt.get(U),Fi=Tt.get(le.__renderTarget),We=Tt.get(Tn.__renderTarget);it.bindFramebuffer(I.READ_FRAMEBUFFER,Fi.__webglFramebuffer),it.bindFramebuffer(I.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let _n=0;_n<St;_n++)oa&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tt.get(T).__webglTexture,F,ne+_n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tt.get(U).__webglTexture,_t,an+_n)),I.blitFramebuffer(Nt,Wt,Nt+Et,Wt+mt,At,ie,At+Et,ie+mt,I.DEPTH_BUFFER_BIT,I.NEAREST);it.bindFramebuffer(I.READ_FRAMEBUFFER,null),it.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(F!==0||T.isRenderTargetTexture||Tt.has(T)){let le=Tt.get(T),Tn=Tt.get(U);it.bindFramebuffer(I.READ_FRAMEBUFFER,N),it.bindFramebuffer(I.DRAW_FRAMEBUFFER,q);for(let Fi=0;Fi<St;Fi++)oa?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,le.__webglTexture,F,ne+Fi):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,le.__webglTexture,F),er?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tn.__webglTexture,_t,an+Fi):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Tn.__webglTexture,_t),F!==0?I.blitFramebuffer(Nt,Wt,Nt+Et,Wt+mt,At,ie,At+Et,ie+mt,I.COLOR_BUFFER_BIT,I.NEAREST):er?I.copyTexSubImage3D(wt,_t,At,ie,an+Fi,Nt,Wt,Et,mt):I.copyTexSubImage2D(wt,_t,At,ie,Nt,Wt,Et,mt);it.bindFramebuffer(I.READ_FRAMEBUFFER,null),it.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else er?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(wt,_t,At,ie,an,Et,mt,St,we,Un,Le.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(wt,_t,At,ie,an,Et,mt,St,we,Le.data):I.texSubImage3D(wt,_t,At,ie,an,Et,mt,St,we,Un,Le):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,_t,At,ie,Et,mt,we,Un,Le.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,_t,At,ie,Le.width,Le.height,we,Le.data):I.texSubImage2D(I.TEXTURE_2D,_t,At,ie,Et,mt,we,Un,Le);it.pixelStorei(I.UNPACK_ROW_LENGTH,Wn),it.pixelStorei(I.UNPACK_IMAGE_HEIGHT,de),it.pixelStorei(I.UNPACK_SKIP_PIXELS,tr),it.pixelStorei(I.UNPACK_SKIP_ROWS,On),it.pixelStorei(I.UNPACK_SKIP_IMAGES,Ru),_t===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&I.generateMipmap(wt),it.unbindTexture()},this.initRenderTarget=function(T){Tt.get(T).__webglFramebuffer===void 0&&Ut.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ut.setTextureCube(T,0):T.isData3DTexture?Ut.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ut.setTexture2DArray(T,0):Ut.setTexture2D(T,0),it.unbindTexture()},this.resetState=function(){J=0,X=0,at=null,it.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),n.unpackColorSpace=ae._getUnpackColorSpace()}};var _p=class extends Or{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ya;t.deleteAttribute("uv");let n=new Es({side:Ln}),i=new Es,s=new cu(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let a=new Ne(t,n);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let r=new Kc(t,i,6),o=new un;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let l=new Ne(t,Ml(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ne(t,Ml(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let d=new Ne(t,Ml(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let p=new Ne(t,Ml(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let u=new Ne(t,Ml(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new Ne(t,Ml(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(n=>{n.isMesh&&(t.add(n.geometry),t.add(n.material))});for(let n of t)n.dispose()}};function Ml(e){return new su({color:0,emissive:16777215,emissiveIntensity:e})}var wu=2200;function KD(){let t=document.createElement("canvas");t.width=64,t.height=64;let n=t.getContext("2d"),i=n.createRadialGradient(64/2,64/2,1,64/2,64/2,64/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.28,"rgba(255,255,255,0.88)"),i.addColorStop(.65,"rgba(180,220,255,0.28)"),i.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=i,n.fillRect(0,0,64,64);let s=new tu(t);return s.colorSpace=Hn,s}function QD(){try{let e=document.createElement("canvas").getContext("webgl2");if(!e)return!0;let t=e.getExtension("WEBGL_debug_renderer_info"),n=t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER,i=String(e.getParameter(n)||"");return e.getExtension("WEBGL_lose_context")?.loseContext(),/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(i)}catch{return!0}}function ST({shapeId:e="galaxy",pinchSpan:t=.52,isOpenPalm:n=!1,burstTrigger:i=0,handX:s=.5,handY:a=.5,isDark:r=!0,active:o=!0,canvasExportRef:l=null,onPointerInteract:c=null}){let d=(0,ti.useRef)(null),[p,u]=(0,ti.useState)(!1),f=(0,ti.useRef)({shapeId:e,pinchSpan:t,isOpenPalm:n,handX:s,handY:a,isDark:r,active:o,burstEnergy:0,lastBurstTrigger:i,pointerDown:!1,pointerX:.5,pointerY:.5}),m=(0,ti.useRef)({shapeId:null,positions:null,colors:null}),S=(0,ti.useRef)(null);(0,ti.useEffect)(()=>{let h=f.current,g=!h.active&&o;if(h.pinchSpan=t,h.isOpenPalm=n,h.handX=s,h.handY=a,h.isDark=r,h.active=o,i!==h.lastBurstTrigger&&(h.lastBurstTrigger=i,h.burstEnergy=1.75),h.shapeId!==e){h.shapeId=e;let x=Sg(e,wu);m.current=x}g&&typeof S.current=="function"&&S.current()},[e,t,n,i,s,a,r,o]),(0,ti.useEffect)(()=>{let h=d.current;if(!h)return;let g=QD(),x;try{x=new pp({antialias:!g,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0})}catch{u(!0);return}x.outputColorSpace=Hn,x.toneMapping=pu,x.toneMappingExposure=1.12,x.setPixelRatio(g?1:Math.min(window.devicePixelRatio||1,2)),x.shadowMap.enabled=!1;let y=x.domElement;y.style.width="100%",y.style.height="100%",y.style.display="block",y.setAttribute("data-testid","hologram-webgl-canvas"),h.innerHTML="",h.appendChild(y),l&&(l.current=y);let E=new Or,A=new Ft("#090517"),v=new Ft("#0F172A");E.background=f.current.isDark?A.clone():v.clone(),E.fog=new Wc(E.background.getHex(),.055);let b=new Gn(50,16/9,.1,60);b.position.set(0,.55,7.6),b.lookAt(0,0,0);let L=null;try{let Vt=new xl(x);L=Vt.fromScene(new _p,.04).texture,E.environment=L,Vt.dispose()}catch{}let C=new ru(9684477,1973067,.9);E.add(C);let D=new hl(16773595,1.45);D.position.set(5,6,5),E.add(D);let P=new hl(3718648,1);P.position.set(-5,-2,-4),E.add(P);let W=new vs;W.position.set(0,-2.65,0);let N=new Es({color:1976635,metalness:.72,roughness:.34}),q=new Es({color:3718648,emissive:959977,emissiveIntensity:.65,metalness:.4,roughness:.22}),J=new Es({color:6809849,emissive:2282478,emissiveIntensity:.95,metalness:.15,roughness:.12}),X=new Ne(new cl(1.45,1.72,.22,32),N),at=new Ne(new Za(1.18,.055,12,48),q);at.rotation.x=Math.PI/2,at.position.y=.12;let Y=new Ne(new cl(.68,.78,.08,28),J);Y.position.y=.12;let tt=new Ne(new Za(1.62,.028,10,48),N);tt.rotation.x=Math.PI/2,tt.position.y=.04,W.add(X,at,Y,tt),E.add(W);let st=new hu(16,20,3718648,1976635);st.position.y=-2.78,st.material.transparent=!0,st.material.opacity=.22,E.add(st);let xt=Sg(f.current.shapeId,wu);m.current=xt;let Ot=new Float32Array(xt.positions),j=new Float32Array(xt.colors),dt=new Float32Array(wu*3);for(let Vt=0;Vt<wu;Vt++){let it=Vt*3,Xt=Ot[it]||.1,Tt=Ot[it+1]||.1,Ut=Ot[it+2]||.1,w=Math.hypot(Xt,Tt,Ut)||1;dt[it]=Xt/w,dt[it+1]=Tt/w,dt[it+2]=Ut/w}let Mt=new $n,Lt=new li(Ot,3),gt=new li(j,3);Mt.setAttribute("position",Lt),Mt.setAttribute("color",gt);let Pt=KD(),Ae=new ll({size:.145,map:Pt,vertexColors:!0,transparent:!0,opacity:.94,depthWrite:!1,blending:du,sizeAttenuation:!0}),Ct=new vs,Qt=new jc(Mt,Ae);Ct.add(Qt);let oe=new Ne(new Za(3.25,.012,8,64),new Ir({color:3718648,transparent:!0,opacity:.22}));oe.rotation.x=Math.PI*.42;let Gt=new Ne(new Za(3.55,.01,8,64),new Ir({color:11032055,transparent:!0,opacity:.18}));Gt.rotation.x=Math.PI*.62,Gt.rotation.y=Math.PI*.25,Ct.add(oe,Gt),E.add(Ct);let Be=()=>{let Vt=Math.max(240,h.clientWidth||640),it=Math.max(200,h.clientHeight||400);b.aspect=Vt/it,b.updateProjectionMatrix(),x.setSize(Vt,it,!1)};Be();let be=typeof ResizeObserver<"u"?new ResizeObserver(Be):null;be&&be.observe(h);let Ye=Vt=>{Vt.preventDefault(),u(!0)},ge=()=>{u(!1)};y.addEventListener("webglcontextlost",Ye,!1),y.addEventListener("webglcontextrestored",ge,!1),g||x.compile(E,b);let Ze=!1,ce=0,Te=performance.now(),ke=1,nn=0,I=0;function Je(Vt){let it=x.getContext();if(!it||typeof it.fenceSync!="function"){ce=window.setTimeout(Vt,90);return}let Xt=it.fenceSync(it.SYNC_GPU_COMMANDS_COMPLETE,0);it.flush();let Tt=()=>{if(Ze){Xt&&it.deleteSync(Xt);return}(Xt&&it.getSyncParameter(Xt,it.SYNC_STATUS))===it.UNSIGNALED?ce=window.setTimeout(Tt,8):(Xt&&it.deleteSync(Xt),ce=window.setTimeout(Vt,85))};ce=window.setTimeout(Tt,8)}function ue(){if(Ze)return;let Vt=performance.now(),it=Math.min(.08,Math.max(.004,(Vt-Te)/1e3));Te=Vt;let Xt=f.current;if(!Xt.active||document.hidden){ce=window.setTimeout(ue,220);return}let Tt=Xt.pointerDown?Xt.pointerX:Xt.handX,Ut=Xt.pointerDown?Xt.pointerY:Xt.handY,w=mb({pinchSpan:Xt.pinchSpan,isOpenPalm:Xt.isOpenPalm,handX:Tt,handY:Ut,burstEnergy:Xt.burstEnergy,dtSec:it});Xt.burstEnergy=w.nextBurstEnergy;let M=1-Math.exp(-5.4*it),B=1-Math.exp(-4.2*it);ke=vl.damp(ke,w.targetScale,6,it),nn=vl.damp(nn,w.dispersion,5.2,it);let rt=m.current.positions,$=m.current.colors,ot=Lt.array,ut=gt.array,K=Vt*.0014;for(let Q=0;Q<wu;Q++){let nt=Q*3,R=nn*(1.25+Q%7*.16),V=Math.sin(K+Q*.03)*.035,Z=rt[nt]*ke+dt[nt]*R,ht=rt[nt+1]*ke+dt[nt+1]*R+V,ct=rt[nt+2]*ke+dt[nt+2]*R;ot[nt]+=(Z-ot[nt])*M,ot[nt+1]+=(ht-ot[nt+1])*M,ot[nt+2]+=(ct-ot[nt+2])*M,ut[nt]+=($[nt]-ut[nt])*B,ut[nt+1]+=($[nt+1]-ut[nt+1])*B,ut[nt+2]+=($[nt+2]-ut[nt+2])*B}Lt.needsUpdate=!0,gt.needsUpdate=!0,I+=it*.28,Ct.rotation.y=vl.damp(Ct.rotation.y,I+w.targetRotY,4.5,it),Ct.rotation.x=vl.damp(Ct.rotation.x,w.targetRotX*.7,4.5,it),oe.rotation.z+=it*.35,Gt.rotation.z-=it*.26,at.rotation.z-=it*.5,x.render(E,b),g?Je(ue):ce=requestAnimationFrame(ue)}return S.current=()=>{Ze||(cancelAnimationFrame(ce),clearTimeout(ce),Be(),Te=performance.now(),ue())},ue(),()=>{Ze=!0,S.current=null,cancelAnimationFrame(ce),clearTimeout(ce),be&&be.disconnect(),y.removeEventListener("webglcontextlost",Ye),y.removeEventListener("webglcontextrestored",ge),l&&l.current===y&&(l.current=null),Mt.dispose(),Ae.dispose(),Pt.dispose(),N.dispose(),q.dispose(),J.dispose(),L&&L.dispose(),x.dispose()}},[]);let _=h=>{let g=h.currentTarget.getBoundingClientRect(),x=Math.max(0,Math.min(1,(h.clientX-g.left)/Math.max(1,g.width))),y=Math.max(0,Math.min(1,(h.clientY-g.top)/Math.max(1,g.height)));f.current.pointerX=x,f.current.pointerY=y,c&&c({nx:x,ny:y,down:f.current.pointerDown})};return p?ti.default.createElement("div",{className:"w-full h-full flex flex-col items-center justify-center bg-[#090517] text-slate-200 p-6 text-center","data-testid":"hologram-fallback"},ti.default.createElement("p",{className:"font-display font-bold text-base"},"3D Hologram Preview Standby"),ti.default.createElement("p",{className:"text-xs opacity-70 mt-1 max-w-sm"},"WebGL context is temporarily unavailable on this display adapter. Air Canvas, Radial Menu, and Air Synth remain fully active.")):ti.default.createElement("div",{ref:d,"data-testid":"hologram-viewport","data-shape":e,className:"w-full h-full relative cursor-grab active:cursor-grabbing select-none",onPointerDown:h=>{f.current.pointerDown=!0,_(h)},onPointerMove:_,onPointerUp:()=>{f.current.pointerDown=!1},onPointerLeave:()=>{f.current.pointerDown=!1}})}var aa=Tl(nr(),1);function MT({strokes:e=[],enabled:t=!1,paletteId:n="cyan",brushWidth:i=5,pointerPos:s=null,canvasRefExternal:a=null,onDrawPoint:r,onStrokeEnd:o}){let l=(0,aa.useRef)(null),c=(0,aa.useRef)(!1),d=(0,aa.useRef)(null),p=Cr.find(f=>f.id===n)||Cr[0];(0,aa.useEffect)(()=>{let f=l.current;if(!f)return;a&&(a.current=f);let m=()=>{let _=f.parentElement;if(!_)return;let h=Math.max(240,_.clientWidth),g=Math.max(200,_.clientHeight);(f.width!==h||f.height!==g)&&(f.width=h,f.height=g)};m();let S=typeof ResizeObserver<"u"?new ResizeObserver(m):null;return S&&f.parentElement&&S.observe(f.parentElement),()=>{S&&S.disconnect(),a&&a.current===f&&(a.current=null)}},[a]),(0,aa.useEffect)(()=>{let f=l.current;if(!f)return;let m=f.getContext("2d");if(!m)return;let S=f.width,_=f.height;m.clearRect(0,0,S,_);for(let h of e){if(!h||!Array.isArray(h.points)||h.points.length===0)continue;m.save(),m.lineCap="round",m.lineJoin="round",m.strokeStyle=h.color||"#22D3EE",m.shadowColor=h.glow||h.color||"#22D3EE",m.shadowBlur=14,m.lineWidth=h.width||5;let g=h.points;if(m.beginPath(),g.length===1){let x=g[0].x*S,y=g[0].y*_;m.arc(x,y,(h.width||5)*.55,0,Math.PI*2),m.fillStyle=h.color||"#22D3EE",m.fill()}else{m.moveTo(g[0].x*S,g[0].y*_);for(let y=1;y<g.length-1;y++){let E=(g[y].x+g[y+1].x)*.5*S,A=(g[y].y+g[y+1].y)*.5*_;m.quadraticCurveTo(g[y].x*S,g[y].y*_,E,A)}let x=g[g.length-1];m.lineTo(x.x*S,x.y*_),m.stroke(),m.shadowBlur=0,m.strokeStyle="rgba(255,255,255,0.62)",m.lineWidth=Math.max(1.2,(h.width||5)*.34),m.stroke()}m.restore()}if(t&&s&&Number.isFinite(s.x)&&Number.isFinite(s.y)){let h=s.x*S,g=s.y*_;m.save(),m.beginPath(),m.arc(h,g,i+5,0,Math.PI*2),m.strokeStyle=p.color,m.lineWidth=1.6,m.shadowColor=p.glow,m.shadowBlur=10,m.stroke(),m.beginPath(),m.arc(h,g,2.5,0,Math.PI*2),m.fillStyle="#FFFFFF",m.fill(),m.restore()}},[e,t,s,i,p]);let u=f=>{let m=l.current;if(!m||!r)return;let S=m.getBoundingClientRect(),_=Math.max(0,Math.min(1,(f.clientX-S.left)/Math.max(1,S.width))),h=Math.max(0,Math.min(1,(f.clientY-S.top)/Math.max(1,S.height)));r({x:_,y:h},d.current)};return aa.default.createElement("canvas",{ref:l,"data-testid":"air-canvas-overlay","data-air-draw-active":t?"1":"0","data-stroke-count":e.length,className:`absolute inset-0 w-full h-full z-10 ${t?"pointer-events-auto cursor-crosshair":"pointer-events-none"}`,onPointerDown:f=>{!t||f.button!==0||(f.stopPropagation(),c.current=!0,d.current=`stroke_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,f.currentTarget.setPointerCapture?.(f.pointerId),u(f))},onPointerMove:f=>{!t||!c.current||(f.stopPropagation(),u(f))},onPointerUp:f=>{c.current&&(c.current=!1,d.current=null,f.currentTarget.releasePointerCapture?.(f.pointerId),o?.())},onPointerCancel:()=>{c.current=!1,d.current=null}})}var kn=Tl(nr(),1);function Cu(e,t,n,i){let s=(i-90)*Math.PI/180;return{x:e+n*Math.cos(s),y:t+n*Math.sin(s)}}function jD(e,t,n,i,s,a){let r=Cu(e,t,i,s),o=Cu(e,t,i,a),l=Cu(e,t,n,a),c=Cu(e,t,n,s),d=a-s>180?1:0;return[`M ${r.x.toFixed(1)} ${r.y.toFixed(1)}`,`A ${i} ${i} 0 ${d} 1 ${o.x.toFixed(1)} ${o.y.toFixed(1)}`,`L ${l.x.toFixed(1)} ${l.y.toFixed(1)}`,`A ${n} ${n} 0 ${d} 0 ${c.x.toFixed(1)} ${c.y.toFixed(1)}`,"Z"].join(" ")}function bT({open:e=!1,onClose:t,onSelectAction:n}){let[i,s]=(0,kn.useState)(-1);if((0,kn.useEffect)(()=>{if(!e){s(-1);return}let p=u=>{if(u.key==="Escape")u.preventDefault(),t?.();else if(/^[1-8]$/.test(u.key)){let f=Number(u.key)-1,m=Rr[f];m&&(n?.(m.id),t?.())}};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[e,t,n]),!e)return null;let a=320,r=a/2,o=a/2,l=360/Rr.length,c=i>=0?Rr[i]:null;return kn.default.createElement("div",{role:"dialog","aria-label":"VisionOS Spatial Radial Wheel","data-testid":"shorts-radial-wheel",className:"absolute inset-0 z-30 flex items-center justify-center pb-16 bg-[#060312]/65",onClick:p=>{p.target===p.currentTarget&&t?.()}},kn.default.createElement("div",{className:"relative w-[320px] h-[320px] select-none",onPointerMove:p=>{let u=p.currentTarget.getBoundingClientRect(),f=vb({centerX:u.left+u.width/2,centerY:u.top+u.height/2,pointerX:p.clientX,pointerY:p.clientY,deadzonePx:38,sliceCount:Rr.length});s(f.activeIndex)},onPointerLeave:()=>s(-1)},kn.default.createElement("svg",{viewBox:`0 0 ${a} ${a}`,className:"w-full h-full drop-shadow-[0_18px_40px_rgba(0,0,0,0.65)]"},kn.default.createElement("circle",{cx:r,cy:o,r:"154",fill:"rgba(12, 8, 28, 0.88)",stroke:"rgba(255,255,255,0.14)",strokeWidth:"1.5"}),Rr.map((p,u)=>{let f=u*l-l/2,m=f+l,S=u*l,_=i===u,h=jD(r,o,56,_?150:144,f+1.2,m-1.2),g=Cu(r,o,104,S);return kn.default.createElement("g",{key:p.id,role:"button",tabIndex:0,"aria-label":`${p.label} (${p.shortcut})`,"data-testid":`radial-slice-${p.id}`,className:"cursor-pointer",onClick:()=>{n?.(p.id),t?.()},onKeyDown:x=>{(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),n?.(p.id),t?.())}},kn.default.createElement("path",{d:h,fill:_?p.color:"rgba(28, 18, 56, 0.92)",fillOpacity:_?.32:.9,stroke:_?p.color:"rgba(255,255,255,0.14)",strokeWidth:_?2.2:1.1}),kn.default.createElement("text",{x:g.x,y:g.y-3,textAnchor:"middle",fill:_?"#FFFFFF":"#E2E8F0",fontSize:"11",fontWeight:"700",fontFamily:"Plus Jakarta Sans, sans-serif",pointerEvents:"none"},p.label),kn.default.createElement("text",{x:g.x,y:g.y+11,textAnchor:"middle",fill:p.color,fontSize:"9.5",fontWeight:"600",fontFamily:"ui-monospace, monospace",pointerEvents:"none"},u+1," \xB7 ",p.shortcut))})),kn.default.createElement("button",{type:"button",onClick:t,"aria-label":"Close radial wheel","data-testid":"radial-wheel-close",className:"absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[98px] h-[98px] rounded-full bg-[#110926] border-2 border-cyan-400/50 text-center flex flex-col items-center justify-center px-2 cursor-pointer hover:border-cyan-300 transition-colors"},kn.default.createElement("span",{className:"text-[11px] font-bold text-white leading-tight"},c?c.label:"Radial HUD"),kn.default.createElement("span",{className:"text-[9.5px] font-mono text-cyan-300 mt-0.5"},c?"Click to Run":"Keys 1\u20138 \xB7 Esc"))))}var AT="ssj_shorts_custom_gestures_v1",$D=[{id:"next_shape",label:"Morph Next 3D Shape"},{id:"explode",label:"Trigger Particle Explosion"},{id:"toggle_draw",label:"Toggle Air Canvas Ink"},{id:"toggle_synth",label:"Toggle Air Synth Drone"},{id:"record_short",label:"Start / Stop 9:16 Recorder"},{id:"screenshot",label:"Save Snapshot PNG"}],tL=[{id:"victory",label:"Peace Boost",fingers:{thumb:0,index:1,middle:1,ring:0,pinky:0}},{id:"rock",label:"Rock Sign",fingers:{thumb:1,index:1,middle:0,ring:0,pinky:1}},{id:"shaka",label:"Shaka Wave",fingers:{thumb:1,index:0,middle:0,ring:0,pinky:1}},{id:"vulcan",label:"Vulcan Split",fingers:{thumb:1,index:1,middle:1,ring:1,pinky:1}}],eL=[vf({id:"cg_seed_rock_morph",name:"Rock Morph",action:"next_shape",hotkey:"Alt+1",signature:_f({thumb:1,index:1,middle:0,ring:0,pinky:1})})];function TT(){if(typeof document>"u")return!0;let e=document.documentElement;if(e.getAttribute("data-software-theme")==="light")return!1;let n=e.getAttribute("data-theme");return n==="light"?!1:n==="dark"?!0:e.classList.contains("dark")}function nL(){let[e,t]=(0,O.useState)(TT);return(0,O.useEffect)(()=>{if(typeof document>"u"||typeof MutationObserver>"u")return;let n=document.documentElement,i=()=>t(TT());i();let s=new MutationObserver(i);return s.observe(n,{attributes:!0,attributeFilter:["class","data-theme","data-software-theme"]}),()=>s.disconnect()},[]),e}function iL(){try{let e=localStorage.getItem(AT);if(e){let t=JSON.parse(e);if(Array.isArray(t)&&t.length>0)return t.map(n=>vf(n))}}catch{}return eL}function sL(){let e=nL(),[t,n]=(0,O.useState)(()=>{if(typeof document>"u")return!0;let G=document.getElementById("shorts-lab-panel");return G?!G.classList.contains("hidden"):!0}),[i,s]=(0,O.useState)("galaxy"),[a,r]=(0,O.useState)(.54),[o,l]=(0,O.useState)(!1),[c,d]=(0,O.useState)(0),[p,u]=(0,O.useState)({x:.5,y:.5}),[f,m]=(0,O.useState)("IDLE"),[S,_]=(0,O.useState)(!1),[h,g]=(0,O.useState)(!1),[x,y]=(0,O.useState)("cyan"),[E,A]=(0,O.useState)(5),[v,b]=(0,O.useState)([]),[L,C]=(0,O.useState)(!1),D=(0,O.useRef)(null),[P,W]=(0,O.useState)(!1),[N,q]=(0,O.useState)(!0),[J,X]=(0,O.useState)("pentatonic"),[at,Y]=(0,O.useState)({x:.45,y:.42}),[tt,st]=(0,O.useState)("synth"),[xt,Ot]=(0,O.useState)(iL),[j,dt]=(0,O.useState)(""),[Mt,Lt]=(0,O.useState)("explode"),[gt,Pt]=(0,O.useState)({thumb:1,index:1,middle:1,ring:0,pinky:0}),[Ae,Ct]=(0,O.useState)(""),[Qt,oe]=(0,O.useState)({active:!1,progress:0,percent:0}),[Gt,Be]=(0,O.useState)(null),be=(0,O.useRef)(null),Ye=(0,O.useRef)(null),ge=(0,O.useRef)([]),[Ze,ce]=(0,O.useState)(!1),[Te,ke]=(0,O.useState)(!1),[nn,I]=(0,O.useState)(0),[Je,ue]=(0,O.useState)(""),[Vt,it]=(0,O.useState)(0),[Xt,Tt]=(0,O.useState)(""),Ut=(0,O.useRef)(null),w=(0,O.useRef)(null),M=(0,O.useRef)(0),B=(0,O.useRef)(null),rt=(0,O.useRef)([]),$=(0,O.useRef)(0),ot=(0,O.useRef)(0),ut=(0,O.useRef)(null),K=(0,O.useRef)({token:"",ts:0}),Q=(0,O.useMemo)(()=>Ys.find(G=>G.id===i)||Ys[0],[i]),nt=(0,O.useMemo)(()=>Cr.find(G=>G.id===x)||Cr[0],[x]),R=(0,O.useMemo)(()=>bg({normX:at.x,normY:at.y,pinchSpan:a,scaleId:J}),[at.x,at.y,a,J]);(0,O.useEffect)(()=>(D.current=new yf,()=>{clearInterval(Ye.current),clearInterval(M.current),D.current?.dispose()}),[]),(0,O.useEffect)(()=>{D.current?.setSfxEnabled(N)},[N]),(0,O.useEffect)(()=>{P&&D.current?.updateSynth(R)},[P,R]),(0,O.useEffect)(()=>{try{localStorage.setItem(AT,JSON.stringify(xt))}catch{}},[xt]),(0,O.useEffect)(()=>{if(typeof document>"u")return;let G=document.getElementById("shorts-lab-panel");if(!G)return;let pt=()=>n(!G.classList.contains("hidden"));pt();let bt=new MutationObserver(pt);return bt.observe(G,{attributes:!0,attributeFilter:["class"]}),()=>bt.disconnect()},[]),(0,O.useEffect)(()=>()=>{Je&&URL.revokeObjectURL(Je)},[Je]);let V=(0,O.useCallback)((G,pt="success",bt="")=>{typeof window<"u"&&typeof window.showStudioToast=="function"&&window.showStudioToast(G,pt,bt)},[]),Z=(0,O.useCallback)(()=>{s(G=>{let pt=Ys.findIndex(jt=>jt.id===G),bt=Ys[(pt+1)%Ys.length];return V(`Hologram: ${bt.label}`,"success",bt.description),bt.id}),D.current?.playGestureSfx("morph_chime")},[V]),ht=(0,O.useCallback)(()=>{d(G=>G+1),D.current?.playGestureSfx("palm_whoosh"),V("Particle Burst Fired","success","Radial dispersion wave active")},[V]),ct=(0,O.useCallback)(()=>{W(G=>{let pt=!G;return pt?(D.current?.startSynth(R),V("Air Synth Live","success",`${wc[J]?.label||"Scale"} armed`)):(D.current?.stopSynth(),V("Air Synth Muted","warn")),pt})},[V,J,R]),ft=(0,O.useCallback)(()=>{let G=Ut.current,pt=w.current,bt=G?.width||pt?.width||960,jt=G?.height||pt?.height||540,hn=document.createElement("canvas");hn.width=bt,hn.height=jt;let $e=hn.getContext("2d");if(!$e)return;$e.fillStyle="#090517",$e.fillRect(0,0,bt,jt),G&&$e.drawImage(G,0,0,bt,jt),pt&&$e.drawImage(pt,0,0,bt,jt);let Fe=hn.toDataURL("image/png"),De=document.createElement("a");De.href=Fe,De.download=`ssj-holomotion-${i}-${Date.now()}.png`,De.click(),D.current?.playGestureSfx("pinch_click"),V("Snapshot Saved","success","PNG exported with 3D Hologram + Air Canvas")},[V,i]),Rt=(0,O.useCallback)(()=>{clearInterval(M.current),M.current=0;let G=B.current;if(G&&G.state!=="inactive")try{typeof G.requestData=="function"&&G.requestData(),G.stop()}catch{}B.current=null,ke(!1),D.current?.playGestureSfx("record_blip")},[]),qt=(0,O.useCallback)(()=>{ce(!0),st("recorder"),Tt("");let G=document.createElement("canvas");G.width=540,G.height=960,G.style.cssText="position:fixed;left:-9999px;top:-9999px;width:2px;height:2px;opacity:0.01;pointer-events:none;",document.body.appendChild(G);let pt=G.getContext("2d");if(!pt){G.remove(),Tt("Canvas 2D context unavailable.");return}let bt=()=>{let Fe=Ut.current,De=w.current;if(pt.fillStyle="#090517",pt.fillRect(0,0,540,960),Fe&&Fe.width>0&&Fe.height>0){let Xe=Tg({srcWidth:Fe.width,srcHeight:Fe.height,outWidth:540,outHeight:960});pt.drawImage(Fe,Xe.sx,Xe.sy,Xe.sw,Xe.sh,Xe.dx,Xe.dy,Xe.dw,Xe.dh)}if(De&&De.width>0&&De.height>0){let Xe=Tg({srcWidth:De.width,srcHeight:De.height,outWidth:540,outHeight:960});pt.drawImage(De,Xe.sx,Xe.sy,Xe.sw,Xe.sh,Xe.dx,Xe.dy,Xe.dw,Xe.dh)}pt.strokeStyle="rgba(34, 211, 238, 0.58)",pt.lineWidth=3,pt.strokeRect(18,18,504,924),pt.fillStyle="rgba(9, 5, 23, 0.78)",pt.fillRect(28,32,244,42),pt.fillStyle="#E2E8F0",pt.font='bold 14px "Plus Jakarta Sans", sans-serif',pt.fillText("SSJ HOLOMOTION \xB7 SHORTS",42,58);let ra=Date.now()-$.current;pt.fillStyle="rgba(9, 5, 23, 0.82)",pt.fillRect(28,882,484,46),pt.fillStyle="#22D3EE",pt.font="bold 13px monospace",pt.fillText(`SHAPE: ${i.toUpperCase()}  \xB7  GESTURE: ${f}  \xB7  ${Cc(ra)}`,42,910)};if($.current=Date.now(),I(0),bt(),clearInterval(M.current),M.current=window.setInterval(()=>{bt(),I(Date.now()-$.current)},50),typeof G.captureStream!="function"||typeof MediaRecorder>"u"){ke(!0),Tt("Live 9:16 preview active; browser MediaRecorder unavailable for WebM export.");return}let jt=G.captureStream(24),$e=["video/webm;codecs=vp8","video/webm","video/webm;codecs=vp9"].find(Fe=>MediaRecorder.isTypeSupported?.(Fe))||"";rt.current=[];try{let Fe=$e?new MediaRecorder(jt,{mimeType:$e}):new MediaRecorder(jt);Fe.ondataavailable=De=>{De.data&&De.data.size>0&&rt.current.push(De.data)},Fe.onstop=()=>{let De=new Blob(rt.current,{type:$e||"video/webm"});if(De.size>0){let ra=URL.createObjectURL(De);ue(Xe=>(Xe&&URL.revokeObjectURL(Xe),ra)),it(Math.max(1,Math.round(De.size/1024))),V("9:16 Shorts Clip Ready","success",`${Math.max(1,Math.round(De.size/1024))} KB WebM ready to download`)}jt.getTracks().forEach(ra=>ra.stop()),G.remove()},Fe.start(150),B.current=Fe,ke(!0),D.current?.playGestureSfx("record_blip"),V("Recording 9:16 Short","success","Compositing 3D Hologram + Air Canvas + HUD")}catch{ke(!1),clearInterval(M.current),G.remove(),Tt("Could not initialize MediaRecorder on this browser.")}},[f,V,i]),lt=(0,O.useCallback)(()=>{Te?Rt():qt()},[Te,qt,Rt]),Dt=(0,O.useCallback)(G=>{G==="next_shape"?Z():G==="explode"?ht():G==="toggle_draw"?(g(pt=>{let bt=!pt;return V(bt?"Air Canvas Armed":"Air Canvas Standby",bt?"success":"warn"),bt}),D.current?.playGestureSfx("pinch_click")):G==="clear_ink"?(b([]),D.current?.playGestureSfx("palm_whoosh"),V("Air Canvas Cleared","success")):G==="toggle_synth"?ct():G==="record_short"?lt():G==="open_trainer"?(st("trainer"),V("Gesture Trainer Ready","success","Hold any pose for 2 seconds to save")):G==="cycle_theme"?(typeof window<"u"&&typeof window.cycleVisualTheme=="function"?window.cycleVisualTheme():V("VFX Theme Cycled","success"),D.current?.playGestureSfx("morph_chime")):G==="screenshot"&&ft()},[Z,ft,ct,V,lt,ht]);(0,O.useEffect)(()=>{let G=pt=>{t&&pt.altKey&&(pt.key==="r"||pt.key==="R")&&(pt.preventDefault(),C(bt=>!bt))};return window.addEventListener("keydown",G),()=>window.removeEventListener("keydown",G)},[t]),(0,O.useEffect)(()=>{let G=pt=>{let bt=pt?.detail;if(!bt)return;let jt=String(bt.gesture||"IDLE").toUpperCase();m(jt),Number.isFinite(bt.handX)&&Number.isFinite(bt.handY)&&(u({x:bt.handX,y:bt.handY}),P&&Y({x:bt.handX,y:bt.handY})),Number.isFinite(bt.pinchSpan)&&r(bt.pinchSpan),l(jt==="OPEN_PALM"),Array.isArray(bt.landmarks)&&bt.landmarks.length>=21&&(be.current=bt.landmarks);let hn=Date.now();jt!=="IDLE"&&jt!=="STOPPED"&&(jt!==K.current.token||hn-K.current.ts>650)&&(K.current={token:jt,ts:hn},jt==="PINCH_INDEX"||jt==="PINCH_MIDDLE"?D.current?.playGestureSfx("pinch_click"):jt==="OPEN_PALM"&&D.current?.playGestureSfx("palm_whoosh")),h&&Number.isFinite(bt.handX)&&Number.isFinite(bt.handY)&&(jt==="PINCH_INDEX"||jt==="POINT"?(ut.current||(ut.current=`hand_${hn}`),b($e=>Mg($e,{x:bt.handX,y:bt.handY},{strokeId:ut.current,color:nt.color,glow:nt.glow,width:E}))):ut.current=null,jt==="OPEN_PALM"?(ot.current||(ot.current=hn),_b({gesture:jt,holdMs:hn-ot.current})&&(b([]),ot.current=0,D.current?.playGestureSfx("palm_whoosh"),V("Open-Palm Wipe","success","Air Canvas cleared"))):ot.current=0)};return window.addEventListener("ssj:shorts-telemetry",G),window.SSJShortsLab={setShape:pt=>s(pt),openRadial:(pt=!0)=>C(!!pt),setAirDraw:(pt=!0)=>g(!!pt),setInspectorTab:pt=>st(pt),triggerBurst:ht,getState:()=>({shapeId:i,airDrawEnabled:h,strokeCount:v.length,radialOpen:L,synthEnabled:P,customGestureCount:xt.length,isRecording:Te,verticalGuide:Ze})},()=>window.removeEventListener("ssj:shorts-telemetry",G)},[nt.color,nt.glow,h,E,xt.length,Te,V,L,i,v.length,P,ht,Ze]);let Yt=()=>{let G=j.trim();if(!G){Ct("Enter a name for your custom gesture before capturing.");return}if(Ct(""),Qt.active)return;ge.current=[];let pt=Date.now(),bt=2e3;oe({active:!0,progress:0,percent:0}),D.current?.playGestureSfx("pinch_click"),Ye.current=setInterval(()=>{let hn=(be.current?xb(be.current):null)||_f(gt);ge.current.push(hn);let $e=yb({samples:ge.current,elapsedMs:Date.now()-pt,targetHoldMs:bt});if(oe({active:!$e.complete,progress:$e.progress,percent:$e.percent}),$e.complete&&$e.averagedSignature){clearInterval(Ye.current),Ye.current=null;let Fe=vf({id:`cg_${Date.now()}`,name:G,action:Mt,hotkey:"Custom Hold",signature:$e.averagedSignature});Ot(De=>[Fe,...De.slice(0,15)]),dt(""),Be({name:Fe.name,confidence:1,action:Fe.action}),D.current?.playGestureSfx("custom_unlock"),V(`Gesture "${Fe.name}" Saved`,"success","21-point signature locked"),fetch("/api/custom_gestures",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Fe)}).catch(()=>{})}},100)},vt=G=>{let pt=G?G.signature:_f(gt),bt=Sb(pt,xt,.34);bt.matched&&bt.gesture?(Be({name:bt.gesture.name,confidence:bt.confidence,action:bt.gesture.action}),Dt(bt.gesture.action)):(Be({name:"No Saved Match",confidence:0,action:""}),V("No Matching Custom Pose","warn","Adjust fingers or capture this pose first"))},fe=G=>{Ot(pt=>pt.filter(bt=>bt.id!==G)),fetch(`/api/custom_gestures?id=${encodeURIComponent(G)}`,{method:"DELETE"}).catch(()=>{})},sn=(0,O.useCallback)((G,pt)=>{u(G),b(bt=>Mg(bt,G,{strokeId:pt,color:nt.color,glow:nt.glow,width:E}))},[nt.color,nt.glow,E]),ts=e?"studio-card text-slate-100":"studio-card text-slate-900",Ei=e?"bg-[#1a1133] border-white/15 text-slate-100":"bg-slate-100 border-slate-300 text-slate-900",Xn=e?"text-slate-300":"text-slate-600";return O.default.createElement("div",{"data-testid":"creator-shorts-lab",className:"w-full space-y-4"},O.default.createElement("div",{className:"flex flex-wrap items-center justify-between gap-3"},O.default.createElement("div",null,O.default.createElement("h1",{className:"font-display font-bold text-lg sm:text-xl tracking-tight text-ink dark:text-white"},"Creator Shorts Lab"),O.default.createElement("p",{className:`text-xs mt-0.5 ${Xn}`},"3D Hologram Particles \xB7 Air Canvas \xB7 VisionOS Radial Wheel \xB7 Air Synth \xB7 Custom Pose Trainer \xB7 9:16 Recorder")),O.default.createElement("div",{className:"flex flex-wrap items-center gap-2"},O.default.createElement("button",{type:"button","data-testid":"shorts-btn-radial",onClick:()=>C(!0),className:"studio-ctrl-btn !py-1.5 !px-3 !text-xs whitespace-nowrap"},"Radial Wheel (Alt+R)"),O.default.createElement("button",{type:"button","data-testid":"shorts-btn-vertical-frame","aria-pressed":Ze,onClick:()=>ce(G=>!G),className:`studio-ctrl-btn !py-1.5 !px-3 !text-xs whitespace-nowrap ${Ze?"is-active":""}`},Ze?"9:16 Frame: ON":"9:16 Preview"),O.default.createElement("button",{type:"button","data-testid":"shorts-btn-record-top",onClick:lt,className:`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${Te?"bg-rose-600 text-white hover:bg-rose-500":"bg-cyan-500 text-slate-950 hover:bg-cyan-400"}`},Te?`Stop Rec \xB7 ${Cc(nn)}`:"Record 9:16 Short"))),O.default.createElement("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"},O.default.createElement("div",{className:"lg:col-span-8 xl:col-span-9 flex flex-col"},O.default.createElement("div",{"data-testid":"shorts-stage-container",onContextMenu:G=>{G.preventDefault(),C(!0)},className:"relative w-full h-[500px] sm:h-[560px] rounded-2xl overflow-hidden border border-white/15 bg-[#090517]"},O.default.createElement(ST,{shapeId:i,pinchSpan:a,isOpenPalm:o,burstTrigger:c,handX:p.x,handY:p.y,isDark:e,active:t,canvasExportRef:Ut,onPointerInteract:({nx:G,ny:pt,down:bt})=>{bt&&(u({x:G,y:pt}),P&&Y({x:G,y:pt}))}}),O.default.createElement(MT,{strokes:v,enabled:h,paletteId:x,brushWidth:E,pointerPos:p,canvasRefExternal:w,onDrawPoint:sn}),Ze&&O.default.createElement("div",{"data-testid":"shorts-vertical-frame-overlay","aria-hidden":"true",className:"pointer-events-none absolute inset-0 z-15 flex items-center justify-center"},O.default.createElement("div",{className:"h-[92%] aspect-[9/16] rounded-xl border-2 border-cyan-400/80 shadow-[0_0_0_9999px_rgba(4,2,12,0.52)] relative"},O.default.createElement("div",{className:"absolute top-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-cyan-200"},O.default.createElement("span",null,"9:16 SHORTS CROP"),O.default.createElement("span",null,Te?`REC ${Cc(nn)}`:"READY")))),O.default.createElement("div",{className:"pointer-events-none absolute top-3 left-3 z-20 rounded-lg bg-[#0d0720]/90 border border-white/15 px-3 py-1.5 text-[11px] font-mono text-slate-200 flex items-center gap-2"},O.default.createElement("span",{className:"font-semibold text-cyan-300"},Q.label),O.default.createElement("span",{className:"opacity-45","aria-hidden":"true"},"\xB7"),O.default.createElement("span",null,h?`Air Ink (${v.length})`:"Drag to Orbit"),O.default.createElement("span",{className:"opacity-45","aria-hidden":"true"},"\xB7"),O.default.createElement("span",{className:"tabular-nums"},"Scale ",Math.round((.55+a*1.15)*100),"%")),O.default.createElement("div",{className:"absolute bottom-3 left-1/2 -translate-x-1/2 z-20 w-[min(94%,780px)] flex flex-col items-center"},O.default.createElement("button",{type:"button","data-testid":"shorts-dock-toggle",onClick:()=>_(G=>!G),className:"mb-1.5 px-3 py-0.5 rounded-t-md rounded-b-sm bg-[#0f0824]/95 border border-white/15 text-[10.5px] font-medium text-slate-200 hover:text-white cursor-pointer"},S?"Show Stage Controls":"Hide Controls"),!S&&O.default.createElement("div",{className:"w-full rounded-xl bg-[#0e0822]/95 border border-white/15 px-3 py-2.5 space-y-2 shadow-2xl"},O.default.createElement("div",{className:"flex flex-wrap items-center justify-between gap-2"},O.default.createElement("div",{className:"flex flex-wrap items-center gap-1",role:"group","aria-label":"Hologram Shapes"},Ys.map(G=>{let pt=G.id===i;return O.default.createElement("button",{key:G.id,type:"button","data-testid":`shape-btn-${G.id}`,"aria-pressed":pt,onClick:()=>{s(G.id),D.current?.playGestureSfx("morph_chime")},className:`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${pt?"bg-cyan-400 text-slate-950":"bg-white/8 text-slate-200 hover:bg-white/15"}`},G.shortLabel)})),O.default.createElement("div",{className:"flex items-center gap-2"},O.default.createElement("label",{className:"flex items-center gap-1.5 text-[11px] font-mono text-slate-300"},O.default.createElement("span",null,"Pinch"),O.default.createElement("input",{type:"range","aria-label":"Pinch scale",min:"0",max:"1",step:"0.02",value:a,onChange:G=>r(Number(G.target.value)),className:"w-20 accent-cyan-400 cursor-pointer"})),O.default.createElement("button",{type:"button","data-testid":"shorts-btn-explode",onClick:ht,className:"px-2.5 py-1 rounded-md bg-amber-400/20 border border-amber-400/50 text-amber-200 hover:bg-amber-400/30 text-[11px] font-semibold cursor-pointer whitespace-nowrap"},"Explode Burst"))),O.default.createElement("div",{className:"flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-white/10"},O.default.createElement("div",{className:"flex flex-wrap items-center gap-1.5"},O.default.createElement("button",{type:"button","data-testid":"shorts-btn-air-draw","aria-pressed":h,onClick:()=>Dt("toggle_draw"),className:`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer whitespace-nowrap ${h?"bg-purple-500 text-white":"bg-white/8 text-slate-200 hover:bg-white/15"}`},h?"Air Canvas: Drawing":"Enable Air Canvas"),O.default.createElement("div",{className:"flex items-center gap-1 ml-1",role:"group","aria-label":"Neon Ink Palette"},Cr.map(G=>O.default.createElement("button",{key:G.id,type:"button","aria-label":`Ink color ${G.label}`,"data-testid":`ink-color-${G.id}`,onClick:()=>{y(G.id),g(!0)},className:`w-5 h-5 rounded-full cursor-pointer transition-transform ${x===G.id?"ring-2 ring-white scale-110":"opacity-80 hover:opacity-100"}`,style:{backgroundColor:G.color}}))),O.default.createElement("input",{type:"range","aria-label":"Ink brush thickness",min:"2",max:"14",step:"1",value:E,onChange:G=>A(Number(G.target.value)),className:"w-16 accent-purple-400 cursor-pointer ml-1"})),O.default.createElement("div",{className:"flex items-center gap-1.5"},O.default.createElement("button",{type:"button","data-testid":"shorts-btn-undo-ink",onClick:()=>b(G=>gb(G)),disabled:v.length===0,className:"px-2 py-1 rounded-md bg-white/8 text-slate-200 hover:bg-white/15 disabled:opacity-40 text-[11px] font-medium cursor-pointer"},"Undo"),O.default.createElement("button",{type:"button","data-testid":"shorts-btn-clear-ink",onClick:()=>Dt("clear_ink"),disabled:v.length===0,className:"px-2 py-1 rounded-md bg-white/8 text-slate-200 hover:bg-white/15 disabled:opacity-40 text-[11px] font-medium cursor-pointer"},"Clear"),O.default.createElement("button",{type:"button","data-testid":"shorts-btn-save-png",onClick:ft,className:"px-2.5 py-1 rounded-md bg-emerald-500/20 border border-emerald-400/45 text-emerald-200 hover:bg-emerald-500/30 text-[11px] font-semibold cursor-pointer whitespace-nowrap"},"Save PNG"))))),O.default.createElement(bT,{open:L,onClose:()=>C(!1),onSelectAction:Dt}))),O.default.createElement("aside",{className:`lg:col-span-4 xl:col-span-3 rounded-2xl border p-4 flex flex-col gap-3.5 ${ts}`},O.default.createElement("div",{className:`grid grid-cols-3 gap-1 p-1 rounded-xl border ${Ei}`,role:"tablist","aria-label":"Creator Lab Tools"},[{id:"synth",label:"Air Synth"},{id:"trainer",label:"Trainer"},{id:"recorder",label:"9:16 Rec"}].map(G=>{let pt=tt===G.id;return O.default.createElement("button",{key:G.id,type:"button",role:"tab","aria-selected":pt,"data-testid":`inspector-tab-${G.id}`,onClick:()=>st(G.id),className:`py-1.5 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${pt?e?"bg-cyan-400 text-slate-950 shadow-sm":"bg-slate-900 text-white shadow-sm":e?"text-slate-300 hover:text-white hover:bg-white/10":"text-slate-700 hover:text-slate-950 hover:bg-black/5"}`},G.label)})),tt==="synth"&&O.default.createElement("div",{"data-testid":"panel-air-synth",className:"space-y-3.5 flex-1 flex flex-col"},O.default.createElement("div",{className:"flex items-center justify-between gap-2"},O.default.createElement("div",null,O.default.createElement("h2",{className:"font-display font-bold text-sm"},"Air Synth & SFX"),O.default.createElement("p",{className:`text-[11px] ${Xn}`},"Hand X controls pitch \xB7 Y sweeps filter")),O.default.createElement("button",{type:"button","data-testid":"synth-toggle-btn","aria-pressed":P,onClick:ct,className:`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${P?"bg-emerald-500 text-slate-950":e?"bg-white/10 text-white hover:bg-white/15":"bg-slate-900 text-white hover:bg-slate-800"}`},P?"Synth: ON":"Start Synth")),O.default.createElement("div",{"data-testid":"synth-xy-pad",role:"slider",tabIndex:0,"aria-label":"Air Synth Pitch and Filter Pad","aria-valuetext":`${R.noteName} at ${R.filterCutoffHz} Hz`,className:"relative h-36 rounded-xl border border-cyan-400/30 bg-[#0b061d] overflow-hidden cursor-crosshair select-none",onPointerDown:G=>{let pt=G.currentTarget.getBoundingClientRect(),bt=Math.max(0,Math.min(1,(G.clientX-pt.left)/pt.width)),jt=Math.max(0,Math.min(1,(G.clientY-pt.top)/pt.height));Y({x:bt,y:jt});let hn=bg({normX:bt,normY:jt,pinchSpan:a,scaleId:J});W(!0),D.current?.startSynth(hn)},onPointerMove:G=>{if(G.buttons!==1)return;let pt=G.currentTarget.getBoundingClientRect(),bt=Math.max(0,Math.min(1,(G.clientX-pt.left)/pt.width)),jt=Math.max(0,Math.min(1,(G.clientY-pt.top)/pt.height));Y({x:bt,y:jt})}},O.default.createElement("div",{className:"absolute inset-0 opacity-25",style:{backgroundImage:"linear-gradient(to right, rgba(34,211,238,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,85,247,0.28) 1px, transparent 1px)",backgroundSize:"20% 25%"}}),O.default.createElement("div",{className:"absolute w-5 h-5 -ml-2.5 -mt-2.5 rounded-full border-2 border-cyan-300 bg-cyan-400/40 pointer-events-none",style:{left:`${at.x*100}%`,top:`${at.y*100}%`}}),O.default.createElement("div",{className:"absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[11px] font-mono text-cyan-200 pointer-events-none tabular-nums"},O.default.createElement("span",{"data-testid":"synth-note-readout"},R.noteName," \xB7 ",Math.round(R.frequencyHz)," Hz"),O.default.createElement("span",null,"LPF ",R.filterCutoffHz," Hz"))),O.default.createElement("div",{className:"space-y-1.5"},O.default.createElement("label",{htmlFor:"shorts-synth-scale",className:"text-xs font-semibold block"},"Musical Scale"),O.default.createElement("select",{id:"shorts-synth-scale","data-testid":"synth-scale-select",value:J,onChange:G=>X(G.target.value),className:`w-full rounded-lg border px-2.5 py-1.5 text-xs font-medium ${Ei}`},Object.values(wc).map(G=>O.default.createElement("option",{key:G.id,value:G.id},G.label)))),O.default.createElement("div",{className:"pt-2 border-t border-black/10 dark:border-white/10 space-y-2"},O.default.createElement("div",{className:"flex items-center justify-between"},O.default.createElement("span",{className:"text-xs font-semibold"},"Sci-Fi Gesture SFX"),O.default.createElement("button",{type:"button",onClick:()=>q(G=>!G),className:`text-[11px] font-mono font-semibold cursor-pointer ${N?"text-emerald-500":Xn}`},N?"Auto SFX: ON":"Auto SFX: OFF")),O.default.createElement("div",{className:"grid grid-cols-2 gap-1.5"},[{id:"pinch_click",label:"Pinch Snap"},{id:"palm_whoosh",label:"Palm Burst"},{id:"morph_chime",label:"Holo Morph"},{id:"custom_unlock",label:"Pose Unlock"}].map(G=>O.default.createElement("button",{key:G.id,type:"button",onClick:()=>D.current?.playGestureSfx(G.id),className:`py-1.5 px-2.5 rounded-lg border text-[11px] font-medium cursor-pointer transition-colors ${Ei} hover:border-cyan-400/60`},G.label))))),tt==="trainer"&&O.default.createElement("div",{"data-testid":"panel-gesture-trainer",className:"space-y-3 flex-1 flex flex-col"},O.default.createElement("div",null,O.default.createElement("h2",{className:"font-display font-bold text-sm"},"Custom Gesture Trainer"),O.default.createElement("p",{className:`text-[11px] ${Xn}`},"Hold a pose for 2 seconds to lock its 21-point signature.")),O.default.createElement("div",{className:"space-y-2"},O.default.createElement("div",null,O.default.createElement("label",{htmlFor:"custom-pose-name",className:"text-[11px] font-semibold block mb-1"},"Gesture Name"),O.default.createElement("input",{id:"custom-pose-name","data-testid":"trainer-name-input",type:"text",maxLength:28,placeholder:"e.g. Victory Burst",value:j,onChange:G=>{dt(G.target.value),Ae&&Ct("")},className:`w-full rounded-lg border px-2.5 py-1.5 text-xs ${Ei}`}),Ae&&O.default.createElement("p",{role:"alert",className:"text-[11px] text-rose-400 mt-1"},Ae)),O.default.createElement("div",null,O.default.createElement("label",{htmlFor:"custom-pose-action",className:"text-[11px] font-semibold block mb-1"},"Bound Studio Action"),O.default.createElement("select",{id:"custom-pose-action","data-testid":"trainer-action-select",value:Mt,onChange:G=>Lt(G.target.value),className:`w-full rounded-lg border px-2.5 py-1.5 text-xs ${Ei}`},$D.map(G=>O.default.createElement("option",{key:G.id,value:G.id},G.label)))),O.default.createElement("div",{className:`rounded-xl border p-2.5 space-y-2 ${Ei}`},O.default.createElement("div",{className:"flex items-center justify-between"},O.default.createElement("span",{className:"text-[11px] font-semibold"},"Pose Signature (Live or Manual)"),O.default.createElement("div",{className:"flex items-center gap-1"},tL.slice(0,2).map(G=>O.default.createElement("button",{key:G.id,type:"button",onClick:()=>{Pt(G.fingers),j||dt(G.label)},className:"text-[10px] font-mono underline opacity-80 hover:opacity-100 cursor-pointer"},G.label)))),O.default.createElement("div",{className:"grid grid-cols-5 gap-1"},["thumb","index","middle","ring","pinky"].map(G=>{let pt=gt[G]>=.5;return O.default.createElement("button",{key:G,type:"button","aria-pressed":pt,onClick:()=>Pt(bt=>({...bt,[G]:bt[G]>=.5?0:1})),className:`py-1 rounded text-[10px] font-semibold capitalize cursor-pointer border ${pt?"bg-cyan-400/20 border-cyan-400 text-cyan-400":"border-black/15 dark:border-white/15 opacity-60"}`},G.slice(0,3))}))),O.default.createElement("div",{className:"flex items-center gap-2"},O.default.createElement("button",{type:"button","data-testid":"trainer-capture-btn",onClick:Yt,disabled:Qt.active,className:"flex-1 py-2 px-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 disabled:opacity-60 text-slate-950 font-semibold text-xs cursor-pointer transition-colors"},Qt.active?`Holding\u2026 ${Qt.percent}%`:"Hold 2s & Save Pose"),O.default.createElement("button",{type:"button","data-testid":"trainer-test-btn",onClick:()=>vt(null),className:`py-2 px-2.5 rounded-lg border text-xs font-semibold cursor-pointer ${Ei}`},"Test")),Qt.active&&O.default.createElement("div",{className:"w-full h-1.5 rounded-full bg-black/20 dark:bg-white/10 overflow-hidden"},O.default.createElement("div",{className:"h-full bg-cyan-400 transition-all duration-100",style:{width:`${Qt.percent}%`}})),Gt&&O.default.createElement("div",{className:"text-[11px] font-mono text-emerald-500"},"Matched: ",O.default.createElement("strong",null,Gt.name)," (",Math.round(Gt.confidence*100),"%)")),O.default.createElement("div",{className:"pt-2 border-t border-black/10 dark:border-white/10 space-y-1.5 overflow-y-auto max-h-44"},O.default.createElement("div",{className:"flex items-center justify-between text-[11px]"},O.default.createElement("span",{className:"font-semibold"},"Saved Poses"),O.default.createElement("span",{className:`font-mono ${Xn}`,"data-testid":"trainer-saved-count"},xt.length," saved")),xt.length===0?O.default.createElement("p",{className:`text-xs py-2 ${Xn}`},"No custom poses saved yet."):xt.map(G=>O.default.createElement("div",{key:G.id,className:`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-xs ${Ei}`},O.default.createElement("div",{className:"min-w-0"},O.default.createElement("div",{className:"font-semibold truncate"},G.name),O.default.createElement("div",{className:`text-[10.5px] font-mono truncate ${Xn}`},G.action)),O.default.createElement("div",{className:"flex items-center gap-1 shrink-0"},O.default.createElement("button",{type:"button",onClick:()=>vt(G),className:"px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 text-[10.5px] font-semibold cursor-pointer"},"Run"),O.default.createElement("button",{type:"button","aria-label":`Delete ${G.name}`,onClick:()=>fe(G.id),className:"px-1.5 py-0.5 rounded text-rose-400 hover:bg-rose-500/15 text-[10.5px] font-semibold cursor-pointer"},"Remove")))))),tt==="recorder"&&O.default.createElement("div",{"data-testid":"panel-shorts-recorder",className:"space-y-3.5 flex-1 flex flex-col"},O.default.createElement("div",null,O.default.createElement("h2",{className:"font-display font-bold text-sm"},"9:16 Shorts Clip Recorder"),O.default.createElement("p",{className:`text-[11px] ${Xn}`},"Exports a vertical 540\xD7960 WebM combining the 3D Hologram, Air Canvas ink, and live HUD badge.")),O.default.createElement("div",{className:`rounded-xl border p-3 space-y-2.5 ${Ei}`},O.default.createElement("div",{className:"flex items-center justify-between text-xs font-mono tabular-nums"},O.default.createElement("span",null,"Status"),O.default.createElement("span",{"data-testid":"recorder-status-text",className:Te?"text-rose-400 font-bold":"text-emerald-500 font-semibold"},Te?`RECORDING ${Cc(nn)}`:Je?"CLIP READY":"STANDBY")),O.default.createElement("div",{className:"flex items-center justify-between text-xs font-mono"},O.default.createElement("span",null,"Aspect Ratio"),O.default.createElement("span",null,"9:16 Vertical (540\xD7960)")),O.default.createElement("button",{type:"button","data-testid":"recorder-main-btn",onClick:lt,className:`w-full py-2 px-3 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${Te?"bg-rose-600 text-white hover:bg-rose-500":"bg-cyan-500 text-slate-950 hover:bg-cyan-400"}`},Te?"Stop & Build WebM Clip":"Start 9:16 Capture"),Xt&&O.default.createElement("p",{className:`text-[11px] ${Xn}`},Xt)),Je?O.default.createElement("div",{"data-testid":"recorder-clip-ready",className:"space-y-2"},O.default.createElement("video",{src:Je,controls:!0,playsInline:!0,muted:!0,className:"w-full max-h-52 rounded-xl border border-white/15 bg-black object-contain"}),O.default.createElement("div",{className:"flex items-center justify-between gap-2"},O.default.createElement("span",{className:`text-[11px] font-mono ${Xn}`},Vt," KB \xB7 WebM"),O.default.createElement("a",{href:Je,download:`ssj-holomotion-short-${Date.now()}.webm`,"data-testid":"recorder-download-link",className:"px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400"},"Download Short"))):O.default.createElement("div",{className:`flex-1 rounded-xl border border-dashed p-4 flex flex-col items-center justify-center text-center text-xs ${Xn} border-black/15 dark:border-white/15`},O.default.createElement("p",{className:"font-semibold"},"No clip recorded yet"),O.default.createElement("p",{className:"text-[11px] mt-1"},"Hit Start 9:16 Capture, morph shapes or draw in mid-air, then stop to download."))))))}function aL(e="creator-shorts-lab-root"){let t=typeof e=="string"?document.getElementById(e):e;if(!t||t.dataset.shortsLabMounted==="1")return;t.dataset.shortsLabMounted="1",(0,ET.createRoot)(t).render(O.default.createElement(sL))}if(typeof document<"u"){let e=()=>aL("creator-shorts-lab-root");document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e,{once:!0}):e()}export{sL as CreatorShortsLab,aL as mountCreatorShortsLab};
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
