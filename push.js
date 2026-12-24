(()=>{var nn=Object.defineProperty,rn=Object.defineProperties;var on=Object.getOwnPropertyDescriptors;var Le=Object.getOwnPropertySymbols;var sn=Object.prototype.hasOwnProperty,an=Object.prototype.propertyIsEnumerable;var $e=(e,t,n)=>t in e?nn(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,h=(e,t)=>{for(var n in t||(t={}))sn.call(t,n)&&$e(e,n,t[n]);if(Le)for(var n of Le(t))an.call(t,n)&&$e(e,n,t[n]);return e},y=(e,t)=>rn(e,on(t));var He=()=>{};var Ue=function(e){let t=[],n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===55296&&r+1<e.length&&(e.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(e.charCodeAt(++r)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t},cn=function(e){let t=[],n=0,r=0;for(;n<e.length;){let i=e[n++];if(i<128)t[r++]=String.fromCharCode(i);else if(i>191&&i<224){let o=e[n++];t[r++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){let o=e[n++],s=e[n++],a=e[n++],c=((i&7)<<18|(o&63)<<12|(s&63)<<6|a&63)-65536;t[r++]=String.fromCharCode(55296+(c>>10)),t[r++]=String.fromCharCode(56320+(c&1023))}else{let o=e[n++],s=e[n++];t[r++]=String.fromCharCode((i&15)<<12|(o&63)<<6|s&63)}}return t.join("")},Ve={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(e,t){if(!Array.isArray(e))throw Error("encodeByteArray takes an array as a parameter");this.init_();let n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<e.length;i+=3){let o=e[i],s=i+1<e.length,a=s?e[i+1]:0,c=i+2<e.length,u=c?e[i+2]:0,f=o>>2,P=(o&3)<<4|a>>4,V=(a&15)<<2|u>>6,W=u&63;c||(W=64,s||(V=64)),r.push(n[f],n[P],n[V],n[W])}return r.join("")},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(Ue(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):cn(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();let n=t?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<e.length;){let o=n[e.charAt(i++)],a=i<e.length?n[e.charAt(i)]:0;++i;let u=i<e.length?n[e.charAt(i)]:64;++i;let P=i<e.length?n[e.charAt(i)]:64;if(++i,o==null||a==null||u==null||P==null)throw new ne;let V=o<<2|a>>4;if(r.push(V),u!==64){let W=a<<4&240|u>>2;if(r.push(W),P!==64){let tn=u<<6&192|P;r.push(tn)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}},ne=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},fn=function(e){let t=Ue(e);return Ve.encodeByteArray(t,!0)},re=function(e){return fn(e).replace(/\./g,"")},We=function(e){try{return Ve.decodeString(e,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};function un(){if(typeof self!="undefined")return self;if(typeof window!="undefined")return window;if(typeof global!="undefined")return global;throw new Error("Unable to locate global object.")}var dn=()=>un().__FIREBASE_DEFAULTS__,ln=()=>{if(typeof process=="undefined"||typeof process.env=="undefined")return;let e=process.env.__FIREBASE_DEFAULTS__;if(e)return JSON.parse(e)},hn=()=>{if(typeof document=="undefined")return;let e;try{e=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch(n){return}let t=e&&We(e[1]);return t&&JSON.parse(t)},pn=()=>{try{return He()||dn()||ln()||hn()}catch(e){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);return}};var ie=()=>{var e;return(e=pn())==null?void 0:e.config};var K=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,n)=>{this.resolve=t,this.reject=n})}wrapCallback(t){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(n):t(n,r))}}};function z(){try{return typeof indexedDB=="object"}catch(e){return!1}}function q(){return new Promise((e,t)=>{try{let n=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(r),e(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var o;t(((o=i.error)==null?void 0:o.message)||"")}}catch(n){t(n)}})}function Ke(){return!(typeof navigator=="undefined"||!navigator.cookieEnabled)}var gn="FirebaseError",_=class e extends Error{constructor(t,n,r){super(n),this.code=t,this.customData=r,this.name=gn,Object.setPrototypeOf(this,e.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,E.prototype.create)}},E=class{constructor(t,n,r){this.service=t,this.serviceName=n,this.errors=r}create(t,...n){let r=n[0]||{},i=`${this.service}/${t}`,o=this.errors[t],s=o?bn(o,r):"Error",a=`${this.serviceName}: ${s} (${i}).`;return new _(i,a,r)}};function bn(e,t){try{let n=0,r="";for(;n<e.length;){let i=e.indexOf("{$",n);if(i===-1){r+=e.substring(n);break}let o=e.indexOf("}",i+2);if(o===-1){r+=e.substring(n);break}let s=e.substring(i+2,o),a=t[s];r+=e.substring(n,i)+(a!=null?String(a):`<${s}?>`),n=o+1}return r}catch(n){return e}}function G(e,t){if(e===t)return!0;let n=Object.keys(e),r=Object.keys(t);for(let i of n){if(!r.includes(i))return!1;let o=e[i],s=t[i];if(je(o)&&je(s)){if(!G(o,s))return!1}else if(o!==s)return!1}for(let i of r)if(!n.includes(i))return!1;return!0}function je(e){return e!==null&&typeof e=="object"}var oo=14400*1e3;function J(e){return e&&e._delegate?e._delegate:e}var p=class{constructor(t,n,r){this.name=t,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}};var T="[DEFAULT]";var oe=class{constructor(t,n){this.name=t,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){let n=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(n)){let r=new K;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:n});i&&r.resolve(i)}catch(i){}}return this.instancesDeferred.get(n).promise}getImmediate(t){var i;let n=this.normalizeInstanceIdentifier(t==null?void 0:t.identifier),r=(i=t==null?void 0:t.optional)!=null?i:!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(o){if(r)return null;throw o}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error(`Mismatching Component ${t.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=t,!!this.shouldAutoInitialize()){if(wn(t))try{this.getOrInitializeService({instanceIdentifier:T})}catch(n){}for(let[n,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(n);try{let o=this.getOrInitializeService({instanceIdentifier:i});r.resolve(o)}catch(o){}}}}clearInstance(t=T){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){let t=Array.from(this.instances.values());await Promise.all([...t.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...t.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=T){return this.instances.has(t)}getOptions(t=T){return this.instancesOptions.get(t)||{}}initialize(t={}){let{options:n={}}=t,r=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:n});for(let[o,s]of this.instancesDeferred.entries()){let a=this.normalizeInstanceIdentifier(o);r===a&&s.resolve(i)}return i}onInit(t,n){var s;let r=this.normalizeInstanceIdentifier(n),i=(s=this.onInitCallbacks.get(r))!=null?s:new Set;i.add(t),this.onInitCallbacks.set(r,i);let o=this.instances.get(r);return o&&t(o,r),()=>{i.delete(t)}}invokeOnInitCallbacks(t,n){let r=this.onInitCallbacks.get(n);if(r)for(let i of r)try{i(t,n)}catch(o){}}getOrInitializeService({instanceIdentifier:t,options:n={}}){let r=this.instances.get(t);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:mn(t),options:n}),this.instances.set(t,r),this.instancesOptions.set(t,n),this.invokeOnInitCallbacks(r,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,r)}catch(i){}return r||null}normalizeInstanceIdentifier(t=T){return this.component?this.component.multipleInstances?t:T:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function mn(e){return e===T?void 0:e}function wn(e){return e.instantiationMode==="EAGER"}var Y=class{constructor(t){this.name=t,this.providers=new Map}addComponent(t){let n=this.getProvider(t.name);if(n.isComponentSet())throw new Error(`Component ${t.name} has already been registered with ${this.name}`);n.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);let n=new oe(t,this);return this.providers.set(t,n),n}getProviders(){return Array.from(this.providers.values())}};var yn=[],l;(function(e){e[e.DEBUG=0]="DEBUG",e[e.VERBOSE=1]="VERBOSE",e[e.INFO=2]="INFO",e[e.WARN=3]="WARN",e[e.ERROR=4]="ERROR",e[e.SILENT=5]="SILENT"})(l||(l={}));var _n={debug:l.DEBUG,verbose:l.VERBOSE,info:l.INFO,warn:l.WARN,error:l.ERROR,silent:l.SILENT},En=l.INFO,In={[l.DEBUG]:"log",[l.VERBOSE]:"log",[l.INFO]:"info",[l.WARN]:"warn",[l.ERROR]:"error"},Sn=(e,t,...n)=>{if(t<e.logLevel)return;let r=new Date().toISOString(),i=In[t];if(i)console[i](`[${r}]  ${e.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`)},X=class{constructor(t){this.name=t,this._logLevel=En,this._logHandler=Sn,this._userLogHandler=null,yn.push(this)}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in l))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?_n[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,l.DEBUG,...t),this._logHandler(this,l.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,l.VERBOSE,...t),this._logHandler(this,l.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,l.INFO,...t),this._logHandler(this,l.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,l.WARN,...t),this._logHandler(this,l.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,l.ERROR,...t),this._logHandler(this,l.ERROR,...t)}};var vn=(e,t)=>t.some(n=>e instanceof n),ze,qe;function An(){return ze||(ze=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Tn(){return qe||(qe=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Ge=new WeakMap,ae=new WeakMap,Je=new WeakMap,se=new WeakMap,fe=new WeakMap;function Dn(e){let t=new Promise((n,r)=>{let i=()=>{e.removeEventListener("success",o),e.removeEventListener("error",s)},o=()=>{n(g(e.result)),i()},s=()=>{r(e.error),i()};e.addEventListener("success",o),e.addEventListener("error",s)});return t.then(n=>{n instanceof IDBCursor&&Ge.set(n,e)}).catch(()=>{}),fe.set(t,e),t}function Cn(e){if(ae.has(e))return;let t=new Promise((n,r)=>{let i=()=>{e.removeEventListener("complete",o),e.removeEventListener("error",s),e.removeEventListener("abort",s)},o=()=>{n(),i()},s=()=>{r(e.error||new DOMException("AbortError","AbortError")),i()};e.addEventListener("complete",o),e.addEventListener("error",s),e.addEventListener("abort",s)});ae.set(e,t)}var ce={get(e,t,n){if(e instanceof IDBTransaction){if(t==="done")return ae.get(e);if(t==="objectStoreNames")return e.objectStoreNames||Je.get(e);if(t==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return g(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in e}};function Ye(e){ce=e(ce)}function kn(e){return e===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...n){let r=e.call(Q(this),t,...n);return Je.set(r,t.sort?t.sort():[t]),g(r)}:Tn().includes(e)?function(...t){return e.apply(Q(this),t),g(Ge.get(this))}:function(...t){return g(e.apply(Q(this),t))}}function On(e){return typeof e=="function"?kn(e):(e instanceof IDBTransaction&&Cn(e),vn(e,An())?new Proxy(e,ce):e)}function g(e){if(e instanceof IDBRequest)return Dn(e);if(se.has(e))return se.get(e);let t=On(e);return t!==e&&(se.set(e,t),fe.set(t,e)),t}var Q=e=>fe.get(e);function D(e,t,{blocked:n,upgrade:r,blocking:i,terminated:o}={}){let s=indexedDB.open(e,t),a=g(s);return r&&s.addEventListener("upgradeneeded",c=>{r(g(s.result),c.oldVersion,c.newVersion,g(s.transaction),c)}),n&&s.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),a.then(c=>{o&&c.addEventListener("close",()=>o()),i&&c.addEventListener("versionchange",u=>i(u.oldVersion,u.newVersion,u))}).catch(()=>{}),a}function F(e,{blocked:t}={}){let n=indexedDB.deleteDatabase(e);return t&&n.addEventListener("blocked",r=>t(r.oldVersion,r)),g(n).then(()=>{})}var Rn=["get","getKey","getAll","getAllKeys","count"],Nn=["put","add","delete","clear"],ue=new Map;function Xe(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t=="string"))return;if(ue.get(t))return ue.get(t);let n=t.replace(/FromIndex$/,""),r=t!==n,i=Nn.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||Rn.includes(n)))return;let o=async function(s,...a){let c=this.transaction(s,i?"readwrite":"readonly"),u=c.store;return r&&(u=u.index(a.shift())),(await Promise.all([u[n](...a),i&&c.done]))[0]};return ue.set(t,o),o}Ye(e=>y(h({},e),{get:(t,n,r)=>Xe(t,n)||e.get(t,n,r),has:(t,n)=>!!Xe(t,n)||e.has(t,n)}));var le=class{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(xn(n)){let r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}};function xn(e){let t=e.getComponent();return(t==null?void 0:t.type)==="VERSION"}var he="@firebase/app",Qe="0.16.2";var S=new X("@firebase/app"),Mn="@firebase/app-compat",Bn="@firebase/analytics-compat",Pn="@firebase/analytics",Fn="@firebase/app-check-compat",Ln="@firebase/app-check",$n="@firebase/auth",Hn="@firebase/auth-compat",jn="@firebase/database",Un="@firebase/data-connect",Vn="@firebase/database-compat",Wn="@firebase/functions",Kn="@firebase/functions-compat",zn="@firebase/installations",qn="@firebase/installations-compat",Gn="@firebase/messaging",Jn="@firebase/messaging-compat",Yn="@firebase/performance",Xn="@firebase/performance-compat",Qn="@firebase/remote-config",Zn="@firebase/remote-config-compat",er="@firebase/storage",tr="@firebase/storage-compat",nr="@firebase/firestore",rr="@firebase/ai",ir="@firebase/firestore-compat",or="firebase";var pe="[DEFAULT]",sr={[he]:"fire-core",[Mn]:"fire-core-compat",[Pn]:"fire-analytics",[Bn]:"fire-analytics-compat",[Ln]:"fire-app-check",[Fn]:"fire-app-check-compat",[$n]:"fire-auth",[Hn]:"fire-auth-compat",[jn]:"fire-rtdb",[Un]:"fire-data-connect",[Vn]:"fire-rtdb-compat",[Wn]:"fire-fn",[Kn]:"fire-fn-compat",[zn]:"fire-iid",[qn]:"fire-iid-compat",[Gn]:"fire-fcm",[Jn]:"fire-fcm-compat",[Yn]:"fire-perf",[Xn]:"fire-perf-compat",[Qn]:"fire-rc",[Zn]:"fire-rc-compat",[er]:"fire-gcs",[tr]:"fire-gcs-compat",[nr]:"fire-fst",[ir]:"fire-fst-compat",[rr]:"fire-vertex","fire-js":"fire-js",[or]:"fire-js-all"};var Z=new Map,ar=new Map,ge=new Map;function Ze(e,t){try{e.container.addComponent(t)}catch(n){S.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`,n)}}function v(e){let t=e.name;if(ge.has(t))return S.debug(`There were multiple attempts to register component ${t}.`),!1;ge.set(t,e);for(let n of Z.values())Ze(n,e);for(let n of ar.values())Ze(n,e);return!0}function $(e,t){let n=e.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),e.container.getProvider(t)}var cr={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},I=new E("app","Firebase",cr);var be=class{constructor(t,n,r){this._isDeleted=!1,this._options=h({},t),this._config=h({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new p("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(t){this.checkDestroyed(),this._automaticDataCollectionEnabled=t}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(t){this._isDeleted=t}checkDestroyed(){if(this.isDeleted)throw I.create("app-deleted",{appName:this._name})}};function ye(e,t={}){let n=e;typeof t!="object"&&(t={name:t});let r=h({name:pe,automaticDataCollectionEnabled:!0},t),i=r.name;if(typeof i!="string"||!i)throw I.create("bad-app-name",{appName:String(i)});if(n||(n=ie()),!n)throw I.create("no-options");let o=Z.get(i);if(o)if(G(n,o.options)){if(G(r,o.config))return o;throw I.create("duplicate-app",{appName:i,mismatchedParam:"config",oldValue:JSON.stringify(o.config),newValue:JSON.stringify(r)})}else throw I.create("duplicate-app",{appName:i,mismatchedParam:"options",oldValue:JSON.stringify(o.options),newValue:JSON.stringify(n)});let s=new Y(i);for(let c of ge.values())s.addComponent(c);let a=new be(n,r,s);return Z.set(i,a),a}function _e(e=pe){let t=Z.get(e);if(!t&&e===pe&&ie())return ye();if(!t)throw I.create("no-app",{appName:e});return t}function b(e,t,n){var s;let r=(s=sr[e])!=null?s:e;n&&(r+=`-${n}`);let i=r.match(/\s|\//),o=t.match(/\s|\//);if(i||o){let a=[`Unable to register library "${r}" with version "${t}":`];i&&a.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&o&&a.push("and"),o&&a.push(`version name "${t}" contains illegal characters (whitespace or "/")`),S.warn(a.join(" "));return}v(new p(`${r}-version`,()=>({library:r,version:t}),"VERSION"))}var fr="firebase-heartbeat-database",ur=1,L="firebase-heartbeat-store",de=null;function rt(){return de||(de=D(fr,ur,{upgrade:(e,t)=>{switch(t){case 0:try{e.createObjectStore(L)}catch(n){console.warn(n)}}}}).catch(e=>{throw I.create("idb-open",{originalErrorMessage:e.message})})),de}async function dr(e){try{let n=(await rt()).transaction(L),r=await n.objectStore(L).get(it(e));return await n.done,r}catch(t){if(t instanceof _)S.warn(t.message);else{let n=I.create("idb-get",{originalErrorMessage:t==null?void 0:t.message});S.warn(n.message)}}}async function et(e,t){try{let r=(await rt()).transaction(L,"readwrite");await r.objectStore(L).put(t,it(e)),await r.done}catch(n){if(n instanceof _)S.warn(n.message);else{let r=I.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});S.warn(r.message)}}}function it(e){return`${e.name}!${e.options.appId}`}var lr=1024,hr=30,me=class{constructor(t){this.container=t,this._heartbeatsCache=null;let n=this.container.getProvider("app").getImmediate();this._storage=new we(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var t,n;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),o=tt();if(((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===o||this._heartbeatsCache.heartbeats.some(s=>s.date===o))return;if(this._heartbeatsCache.heartbeats.push({date:o,agent:i}),this._heartbeatsCache.heartbeats.length>hr){let s=gr(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){S.warn(r)}}async getHeartbeatsHeader(){var t;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let n=tt(),{heartbeatsToSend:r,unsentEntries:i}=pr(this._heartbeatsCache.heartbeats),o=re(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),o}catch(n){return S.warn(n),""}}};function tt(){return new Date().toISOString().substring(0,10)}function pr(e,t=lr){let n=[],r=e.slice();for(let i of e){let o=n.find(s=>s.agent===i.agent);if(o){if(o.dates.push(i.date),nt(n)>t){o.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),nt(n)>t){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}var we=class{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return z()?q().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let n=await dr(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){var r;if(await this._canUseIndexedDBPromise){let i=await this.read();return et(this.app,{lastSentHeartbeatDate:(r=t.lastSentHeartbeatDate)!=null?r:i.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){var r;if(await this._canUseIndexedDBPromise){let i=await this.read();return et(this.app,{lastSentHeartbeatDate:(r=t.lastSentHeartbeatDate)!=null?r:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...t.heartbeats]})}else return}};function nt(e){return re(JSON.stringify({version:2,heartbeats:e})).length}function gr(e){if(e.length===0)return-1;let t=0,n=e[0].date;for(let r=1;r<e.length;r++)e[r].date<n&&(n=e[r].date,t=r);return t}function br(e){v(new p("platform-logger",t=>new le(t),"PRIVATE")),v(new p("heartbeat",t=>new me(t),"PRIVATE")),b(he,Qe,e),b(he,Qe,"esm2020"),b("fire-js","")}br("");var mr="firebase",wr="12.19.0";b(mr,wr,"app");var at="@firebase/installations",ve="0.6.24";var ct=1e4,ft=`w:${ve}`,ut="FIS_v2",yr="https://firebaseinstallations.googleapis.com/v1",_r=3600*1e3,Er="installations",Ir="Installations";var Sr={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},k=new E(Er,Ir,Sr);function dt(e){return e instanceof _&&e.code.includes("request-failed")}function lt({projectId:e}){return`${yr}/projects/${e}/installations`}function ht(e){return{token:e.token,requestStatus:2,expiresIn:Ar(e.expiresIn),creationTime:Date.now()}}async function pt(e,t){let r=(await t.json()).error;return k.create("request-failed",{requestName:e,serverCode:r.code,serverMessage:r.message,serverStatus:r.status})}function gt({apiKey:e}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":e})}function vr(e,{refreshToken:t}){let n=gt(e);return n.append("Authorization",Tr(t)),n}async function bt(e){let t=await e();return t.status>=500&&t.status<600?e():t}function Ar(e){return Number(e.replace("s","000"))}function Tr(e){return`${ut} ${e}`}async function Dr({appConfig:e,heartbeatServiceProvider:t},{fid:n}){let r=lt(e),i=gt(e),o=t.getImmediate({optional:!0});if(o){let u=await o.getHeartbeatsHeader();u&&i.append("x-firebase-client",u)}let s={fid:n,authVersion:ut,appId:e.appId,sdkVersion:ft},a={method:"POST",headers:i,body:JSON.stringify(s)},c=await bt(()=>fetch(r,a));if(c.ok){let u=await c.json();return{fid:u.fid||n,registrationStatus:2,refreshToken:u.refreshToken,authToken:ht(u.authToken)}}else throw await pt("Create Installation",c)}function mt(e){return new Promise(t=>{setTimeout(t,e)})}function Cr(e){return btoa(String.fromCharCode(...e)).replace(/\+/g,"-").replace(/\//g,"_")}var kr=/^[cdef][\w-]{21}$/,Se="";function Or(){try{let e=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(e),e[0]=112+e[0]%16;let n=Rr(e);return kr.test(n)?n:Se}catch(e){return Se}}function Rr(e){return Cr(e).substr(0,22)}function N(e){return`${e.appName}!${e.appId}`}var R=new Map;function wt(e,t){let n=N(e);yt(n,t),Mr(n,t)}function Nr(e,t){_t();let n=N(e),r=R.get(n);r||(r=new Set,R.set(n,r)),r.add(t)}function xr(e,t){let n=N(e),r=R.get(n);r&&(r.delete(t),r.size===0&&R.delete(n),Et())}function yt(e,t){let n=R.get(e);if(n)for(let r of n)r(t)}function Mr(e,t){let n=_t();n&&n.postMessage({key:e,fid:t}),Et()}var C=null;function _t(){return!C&&"BroadcastChannel"in self&&(C=new BroadcastChannel("[Firebase] FID Change"),C.onmessage=e=>{yt(e.data.key,e.data.fid)}),C}function Et(){R.size===0&&C&&(C.close(),C=null)}var Br="firebase-installations-database",Pr=1,O="firebase-installations-store",Ee=null;function Ae(){return Ee||(Ee=D(Br,Pr,{upgrade:(e,t)=>{t===0&&e.createObjectStore(O)}})),Ee}async function ee(e,t){let n=N(e),i=(await Ae()).transaction(O,"readwrite"),o=i.objectStore(O),s=await o.get(n);return await o.put(t,n),await i.done,(!s||s.fid!==t.fid)&&wt(e,t.fid),t}async function It(e){let t=N(e),r=(await Ae()).transaction(O,"readwrite");await r.objectStore(O).delete(t),await r.done}async function te(e,t){let n=N(e),i=(await Ae()).transaction(O,"readwrite"),o=i.objectStore(O),s=await o.get(n),a=t(s);return a===void 0?await o.delete(n):await o.put(a,n),await i.done,a&&(!s||s.fid!==a.fid)&&wt(e,a.fid),a}async function Te(e){let t,n=await te(e.appConfig,r=>{let i=Fr(r),o=Lr(e,i);return t=o.registrationPromise,o.installationEntry});return n.fid===Se?{installationEntry:await t}:{installationEntry:n,registrationPromise:t}}function Fr(e){let t=e||{fid:Or(),registrationStatus:0};return St(t)}function Lr(e,t){if(t.registrationStatus===0){if(!navigator.onLine){let i=Promise.reject(k.create("app-offline"));return{installationEntry:t,registrationPromise:i}}let n={fid:t.fid,registrationStatus:1,registrationTime:Date.now()},r=$r(e,n);return{installationEntry:n,registrationPromise:r}}else return t.registrationStatus===1?{installationEntry:t,registrationPromise:Hr(e)}:{installationEntry:t}}async function $r(e,t){try{let n=await Dr(e,t);return ee(e.appConfig,n)}catch(n){throw dt(n)&&n.customData.serverCode===409?await It(e.appConfig):await ee(e.appConfig,{fid:t.fid,registrationStatus:0}),n}}async function Hr(e){let t=await ot(e.appConfig);for(;t.registrationStatus===1;)await mt(100),t=await ot(e.appConfig);if(t.registrationStatus===0){let{installationEntry:n,registrationPromise:r}=await Te(e);return r||n}return t}function ot(e){return te(e,t=>{if(!t)throw k.create("installation-not-found");return St(t)})}function St(e){return jr(e)?{fid:e.fid,registrationStatus:0}:e}function jr(e){return e.registrationStatus===1&&e.registrationTime+ct<Date.now()}async function Ur({appConfig:e,heartbeatServiceProvider:t},n){let r=Vr(e,n),i=vr(e,n),o=t.getImmediate({optional:!0});if(o){let u=await o.getHeartbeatsHeader();u&&i.append("x-firebase-client",u)}let s={installation:{sdkVersion:ft,appId:e.appId}},a={method:"POST",headers:i,body:JSON.stringify(s)},c=await bt(()=>fetch(r,a));if(c.ok){let u=await c.json();return ht(u)}else throw await pt("Generate Auth Token",c)}function Vr(e,{fid:t}){return`${lt(e)}/${t}/authTokens:generate`}async function De(e,t=!1){let n,r=await te(e.appConfig,o=>{if(!vt(o))throw k.create("not-registered");let s=o.authToken;if(!t&&zr(s))return o;if(s.requestStatus===1)return n=Wr(e,t),o;{if(!navigator.onLine)throw k.create("app-offline");let a=Gr(o);return n=Kr(e,a),a}});return n?await n:r.authToken}async function Wr(e,t){let n=await st(e.appConfig);for(;n.authToken.requestStatus===1;)await mt(100),n=await st(e.appConfig);let r=n.authToken;return r.requestStatus===0?De(e,t):r}function st(e){return te(e,t=>{if(!vt(t))throw k.create("not-registered");let n=t.authToken;return Jr(n)?y(h({},t),{authToken:{requestStatus:0}}):t})}async function Kr(e,t){try{let n=await Ur(e,t),r=y(h({},t),{authToken:n});return await ee(e.appConfig,r),n}catch(n){if(dt(n)&&(n.customData.serverCode===401||n.customData.serverCode===404))await It(e.appConfig);else{let r=y(h({},t),{authToken:{requestStatus:0}});await ee(e.appConfig,r)}throw n}}function vt(e){return e!==void 0&&e.registrationStatus===2}function zr(e){return e.requestStatus===2&&!qr(e)}function qr(e){let t=Date.now();return t<e.creationTime||e.creationTime+e.expiresIn<t+_r}function Gr(e){let t={requestStatus:1,requestTime:Date.now()};return y(h({},e),{authToken:t})}function Jr(e){return e.requestStatus===1&&e.requestTime+ct<Date.now()}async function Yr(e){let t=e,{installationEntry:n,registrationPromise:r}=await Te(t);return r?r.catch(console.error):De(t).catch(console.error),n.fid}async function Xr(e,t=!1){let n=e;return await Qr(n),(await De(n,t)).token}async function Qr(e){let{registrationPromise:t}=await Te(e);t&&await t}function At(e,t){let{appConfig:n}=e;return Nr(n,t),()=>{xr(n,t)}}function Zr(e){if(!e||!e.options)throw Ie("App Configuration");if(!e.name)throw Ie("App Name");let t=["projectId","apiKey","appId"];for(let n of t)if(!e.options[n])throw Ie(n);return{appName:e.name,projectId:e.options.projectId,apiKey:e.options.apiKey,appId:e.options.appId}}function Ie(e){return k.create("missing-app-config-values",{valueName:e})}var Tt="installations",ei="installations-internal",ti=e=>{let t=e.getProvider("app").getImmediate(),n=Zr(t),r=$(t,"heartbeat");return{app:t,appConfig:n,heartbeatServiceProvider:r,_delete:()=>Promise.resolve()}},ni=e=>{let t=e.getProvider("app").getImmediate(),n=$(t,Tt).getImmediate();return{getId:()=>Yr(n),getToken:i=>Xr(n,i)}};function ri(){v(new p(Tt,ti,"PUBLIC")),v(new p(ei,ni,"PRIVATE"))}ri();b(at,ve);b(at,ve,"esm2020");var ii="/firebase-messaging-sw.js",oi="/firebase-cloud-messaging-push-scope",$t="BDOU99-h67HcA6JeFXHbSNMu7e2yNNu3RzoMj8TM4W88jITfq7ZmPvIM1Iv-4_l2LxQcYwhqby2xGpWwzjfAnG4",si="https://fcmregistrations.googleapis.com/v1",Ht="google.c.a.c_id",ai="google.c.a.c_l",ci="google.c.a.ts",fi="google.c.a.e",Dt=1e4,Ct;(function(e){e[e.DATA_MESSAGE=1]="DATA_MESSAGE",e[e.DISPLAY_NOTIFICATION=3]="DISPLAY_NOTIFICATION"})(Ct||(Ct={}));var x;(function(e){e.PUSH_RECEIVED="push-received",e.NOTIFICATION_CLICKED="notification-clicked",e.FID_REGISTERED="fid-registered"})(x||(x={}));function m(e){let t=new Uint8Array(e);return btoa(String.fromCharCode(...t)).replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_")}function jt(e){let t="=".repeat((4-e.length%4)%4),n=(e+t).replace(/\-/g,"+").replace(/_/g,"/"),r=atob(n),i=new Uint8Array(r.length);for(let o=0;o<r.length;++o)i[o]=r.charCodeAt(o);return i}var Ce="fcm_token_details_db",ui=5,kt="fcm_token_object_Store";async function di(e){if("databases"in indexedDB&&!(await indexedDB.databases()).map(o=>o.name).includes(Ce))return null;let t=null;return(await D(Ce,ui,{upgrade:async(r,i,o,s)=>{var u;if(i<2||!r.objectStoreNames.contains(kt))return;let a=s.objectStore(kt),c=await a.index("fcmSenderId").get(e);if(await a.clear(),!!c){if(i===2){let f=c;if(!f.auth||!f.p256dh||!f.endpoint)return;t={token:f.fcmToken,createTime:(u=f.createTime)!=null?u:Date.now(),subscriptionOptions:{auth:f.auth,p256dh:f.p256dh,endpoint:f.endpoint,swScope:f.swScope,vapidKey:typeof f.vapidKey=="string"?f.vapidKey:m(f.vapidKey)}}}else if(i===3){let f=c;t={token:f.fcmToken,createTime:f.createTime,subscriptionOptions:{auth:m(f.auth),p256dh:m(f.p256dh),endpoint:f.endpoint,swScope:f.swScope,vapidKey:m(f.vapidKey)}}}else if(i===4){let f=c;t={token:f.fcmToken,createTime:f.createTime,subscriptionOptions:{auth:m(f.auth),p256dh:m(f.p256dh),endpoint:f.endpoint,swScope:f.swScope,vapidKey:m(f.vapidKey)}}}}}})).close(),await F(Ce),await F("fcm_vapid_details_db"),await F("undefined"),li(t)?t:null}function li(e){if(!e||!e.subscriptionOptions)return!1;let{subscriptionOptions:t}=e;return typeof e.createTime=="number"&&e.createTime>0&&typeof e.token=="string"&&e.token.length>0&&typeof t.auth=="string"&&t.auth.length>0&&typeof t.p256dh=="string"&&t.p256dh.length>0&&typeof t.endpoint=="string"&&t.endpoint.length>0&&typeof t.swScope=="string"&&t.swScope.length>0&&typeof t.vapidKey=="string"&&t.vapidKey.length>0}var hi={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"only-available-in-window":"This method is available in a Window context.","only-available-in-sw":"This method is available in a service worker context.","permission-default":"The notification permission was not granted and dismissed instead.","permission-blocked":"The notification permission was not granted and blocked instead.","unsupported-browser":"This browser doesn't support the API's required to use the Firebase SDK.","indexed-db-unsupported":"This browser doesn't support indexedDb.open() (ex. Safari iFrame, Firefox Private Browsing, etc)","failed-service-worker-registration":"We are unable to register the default service worker. {$browserErrorMessage}","token-subscribe-failed":"A problem occurred while subscribing the user to FCM: {$errorInfo}","token-subscribe-no-token":"FCM returned no token when subscribing the user to push.","fid-registration-failed":"A problem occurred while creating an FCM registration via FID: {$errorInfo}","fid-unregister-failed":"A problem occurred while unregistering the FCM registration via FID: {$errorInfo}","fid-registration-idb-schema-unavailable":"Unable to read or persist FID registration metadata because the messaging IndexedDB schema is unavailable (for example, the database could not be upgraded to the latest version).","token-unsubscribe-failed":"A problem occurred while unsubscribing the user from FCM: {$errorInfo}","token-update-failed":"A problem occurred while updating the user from FCM: {$errorInfo}","token-update-no-token":"FCM returned no token when updating the user to push.","use-sw-after-get-token":"The useServiceWorker() method may only be called once and must be called before calling getToken() to ensure your service worker is used.","invalid-sw-registration":"The input to useServiceWorker() must be a ServiceWorkerRegistration.","invalid-bg-handler":"The input to setBackgroundMessageHandler() must be a function.","invalid-vapid-key":"The public VAPID key must be a string.","use-vapid-key-after-get-token":"The usePublicVapidKey() method may only be called once and must be called before calling getToken() to ensure your VAPID key is used.","invalid-on-registered-handler":"No onRegistered callback handler was provided or registered. Implement onRegistered() before register()."},d=new E("messaging","Messaging",hi);var Ot="firebase-messaging-database",Rt=2,A="firebase-messaging-store",w="firebase-messaging-fid-registration-store",pi={openDB:D,deleteDB:F},Nt=pi,H=null;function gi(e,t,n){switch(t){case 0:if(e.createObjectStore(A),n===1)break;case 1:n===2&&e.createObjectStore(w)}}function xt(e){return{upgrade:(t,n)=>{gi(t,n,e)},blocked:()=>{},blocking:(t,n,r)=>{var i;H=null,(i=r.target)==null||i.close()},terminated:()=>{H=null}}}function M(){return H||(H=Nt.openDB(Ot,Rt,xt(2)).catch(()=>Nt.openDB(Ot,Rt-1,xt(1)))),H}function Ut(e,t){return e.objectStoreNames.contains(t)}function Ne(e){if(!Ut(e,w))throw d.create("fid-registration-idb-schema-unavailable")}async function Vt(e){let t=B(e),r=await(await M()).transaction(A).objectStore(A).get(t);if(r)return r;{let i=await di(e.appConfig.senderId);if(i)return await xe(e,i),i}}async function xe(e,t){let n=B(e),r=await M(),i=[A],o=Ut(r,w);o&&i.push(w);let s=r.transaction(i,"readwrite");return await s.objectStore(A).put(t,n),o&&await s.objectStore(w).delete(n),await s.done,t}async function bi(e){let t=B(e),r=(await M()).transaction(A,"readwrite");await r.objectStore(A).delete(t),await r.done}async function Me(e){let t=B(e),n=await M();return Ne(n),await n.transaction(w).objectStore(w).get(t)}async function mi(e,t){let n=B(e),r=await M();Ne(r);let i=r.transaction([A,w],"readwrite");return await i.objectStore(w).put(t,n),await i.objectStore(A).delete(n),await i.done,t}async function wi(e){let t=B(e),n=await M();Ne(n);let r=n.transaction(w,"readwrite");await r.objectStore(w).delete(t),await r.done}function B({appConfig:e}){return e.appId}var Mt="@firebase/messaging",Oe="0.13.3";var yi=3,_i=1e3;async function Ei(e,t){let n=await U(e),r=Be(t,e.appConfig.appName,!1),i={method:"POST",headers:n,body:JSON.stringify(r)},o;try{o=await(await fetch(j(e.appConfig),i)).json()}catch(s){throw d.create("token-subscribe-failed",{errorInfo:s==null?void 0:s.toString()})}if(o.error){let s=o.error.message;throw d.create("token-subscribe-failed",{errorInfo:s})}if(!o.token)throw d.create("token-subscribe-no-token");return o.token}async function Ii(e,t){var c,u;let n=await U(e),r=Be(t,e.appConfig.appName,!0),i={method:"POST",headers:n,body:JSON.stringify(r)},o;try{o=await Di(()=>fetch(j(e.appConfig),i),yi,_i)}catch(f){throw d.create("fid-registration-failed",{errorInfo:f==null?void 0:f.toString()})}if(o.ok)return{responseFid:await vi(o)};let s;try{s=await o.json()}catch(f){throw d.create("fid-registration-failed",{errorInfo:o.statusText})}let a=(u=(c=s.error)==null?void 0:c.message)!=null?u:o.statusText;throw d.create("fid-registration-failed",{errorInfo:a})}async function Si(e,t){var o,s;let r={method:"DELETE",headers:await U(e)},i;try{i=await fetch(`${j(e.appConfig)}/${t}`,r)}catch(a){throw d.create("fid-unregister-failed",{errorInfo:a==null?void 0:a.toString()})}if(!i.ok)try{throw(s=(o=(await i.json()).error)==null?void 0:o.message)!=null?s:i.statusText}catch(a){throw d.create("fid-unregister-failed",{errorInfo:typeof a=="string"&&a||i.statusText||(a==null?void 0:a.toString())})}}async function vi(e){let t=await e.text();if(!t.trim())throw d.create("fid-registration-failed",{errorInfo:"CreateRegistration succeeded but response body is empty"});let n;try{n=JSON.parse(t)}catch(i){throw d.create("fid-registration-failed",{errorInfo:"CreateRegistration succeeded but response body is not valid JSON"})}let r=n.name;if(typeof r!="string"||r.length===0)throw d.create("fid-registration-failed",{errorInfo:"CreateRegistration succeeded but response did not include a non-empty name"});return Ai(r)}var Bt="/registrations/";function Ai(e){let t=e.indexOf(Bt);if(t!==-1){let n=e.slice(t+Bt.length);if(n.length>0)return n}throw d.create("fid-registration-failed",{errorInfo:"CreateRegistration succeeded but response name is not a valid registration resource name"})}async function Ti(e,t){let n=await U(e),r=Be(t.subscriptionOptions,e.appConfig.appName,!1),i={method:"PATCH",headers:n,body:JSON.stringify(r)},o;try{o=await(await fetch(`${j(e.appConfig)}/${t.token}`,i)).json()}catch(s){throw d.create("token-update-failed",{errorInfo:s==null?void 0:s.toString()})}if(o.error){let s=o.error.message;throw d.create("token-update-failed",{errorInfo:s})}if(!o.token)throw d.create("token-update-no-token");return o.token}async function Wt(e,t){let r={method:"DELETE",headers:await U(e)};try{let o=await(await fetch(`${j(e.appConfig)}/${t}`,r)).json();if(o.error){let s=o.error.message;throw d.create("token-unsubscribe-failed",{errorInfo:s})}}catch(i){throw d.create("token-unsubscribe-failed",{errorInfo:i==null?void 0:i.toString()})}}async function Di(e,t,n){let r;for(let i=0;i<t;i++)try{return await e()}catch(o){if(r=o,i<t-1){let s=n*Math.pow(2,i);await new Promise(a=>setTimeout(a,s))}}throw r}function j({projectId:e}){return`${si}/projects/${e}/registrations`}async function U({appConfig:e,installations:t}){let n=await t.getToken();return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":e.apiKey,"x-goog-firebase-installations-auth":`FIS ${n}`})}function Ci(e,t){var n,r;try{if(/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(e))return new URL(e).host}catch(i){}try{if(typeof self!="undefined"&&((n=self.location)!=null&&n.href))return new URL(e,self.location.origin).host}catch(i){}return typeof self!="undefined"&&((r=self.location)!=null&&r.host)?self.location.host:t}function Be({p256dh:e,auth:t,endpoint:n,vapidKey:r,swScope:i},o,s){let a={web:{origin:Ci(i,o),endpoint:n,auth:t,p256dh:e}};return s&&(a.fcm_sdk_version=Oe),r!==$t&&(a.web.applicationPubKey=r),a}var ki=10080*60*1e3;async function Oi(e){let t=await Bi(e.swRegistration,e.vapidKey),n={vapidKey:e.vapidKey,swScope:e.swRegistration.scope,endpoint:t.endpoint,auth:m(t.getKey("auth")),p256dh:m(t.getKey("p256dh"))},r=await Vt(e.firebaseDependencies);if(r){if(Pi(r.subscriptionOptions,n))return Date.now()>=r.createTime+ki?Mi(e,{token:r.token,createTime:Date.now(),subscriptionOptions:n}):r.token;try{await Wt(e.firebaseDependencies,r.token)}catch(i){console.warn(i)}return Pt(e.firebaseDependencies,n)}else return Pt(e.firebaseDependencies,n)}async function Ri(e,t){await Wt(e.firebaseDependencies,t.token),await bi(e.firebaseDependencies),await Kt(e.firebaseDependencies)}async function Ni(e){let t=await Me(e.firebaseDependencies).catch(()=>{}),n=t==null?void 0:t.fid;n&&await Si(e.firebaseDependencies,n),await Kt(e.firebaseDependencies),n&&Li(e,n)}async function xi(e){let t=await Vt(e.firebaseDependencies);t?await Ri(e,t):await Ni(e);let n=await e.swRegistration.pushManager.getSubscription();return n?n.unsubscribe():!0}async function Mi(e,t){try{let n=await Ti(e.firebaseDependencies,t),r=y(h({},t),{token:n,createTime:Date.now()});return await xe(e.firebaseDependencies,r),n}catch(n){throw n}}async function Pt(e,t){let r={token:await Ei(e,t),createTime:Date.now(),subscriptionOptions:t};return await xe(e,r),r.token}async function Bi(e,t){let n=await e.pushManager.getSubscription();return n||e.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:jt(t)})}function Pi(e,t){let n=t.vapidKey===e.vapidKey,r=t.endpoint===e.endpoint,i=t.auth===e.auth,o=t.p256dh===e.p256dh;return n&&r&&i&&o}async function Kt(e){try{await wi(e)}catch(t){}}function Fi(e,t){let n=e.onRegisteredHandler;n&&(typeof n=="function"?n(t):n.next(t))}function Li(e,t){let n=e.onUnregisteredHandler;n&&(typeof n=="function"?n(t):n.next(t))}async function zt(e){try{e.swRegistration=await navigator.serviceWorker.register(ii,{scope:oi}),e.swRegistration.update().catch(()=>{}),await $i(e.swRegistration)}catch(t){throw d.create("failed-service-worker-registration",{browserErrorMessage:t==null?void 0:t.message})}}async function $i(e){return new Promise((t,n)=>{let r=setTimeout(()=>n(new Error(`Service worker not registered after ${Dt} ms`)),Dt),i=e.installing||e.waiting;e.active?(clearTimeout(r),t()):i?i.onstatechange=o=>{var s;((s=o.target)==null?void 0:s.state)==="activated"&&(i.onstatechange=null,clearTimeout(r),t())}:(clearTimeout(r),n(new Error("No incoming service worker found.")))})}async function qt(e,t){if(!t&&!e.swRegistration&&await zt(e),!(!t&&e.swRegistration)){if(!(t instanceof ServiceWorkerRegistration))throw d.create("invalid-sw-registration");e.swRegistration=t}}async function Gt(e,t){t?e.vapidKey=t:e.vapidKey||(e.vapidKey=$t)}var Ft=3;async function Hi(e,t){let n=await ji(e.swRegistration,e.vapidKey),r={vapidKey:e.vapidKey,swScope:e.swRegistration.scope,endpoint:n.endpoint,auth:m(n.getKey("auth")),p256dh:m(n.getKey("p256dh"))},i=e.firebaseDependencies.installations;for(let o=0;o<Ft;o++){let{responseFid:s}=await Ii(e.firebaseDependencies,r);if(s===t)return;o<Ft-1&&await i.getToken(!0)}throw d.create("fid-registration-failed",{errorInfo:"CreateRegistration response FID does not match Firebase Installation ID"})}async function ji(e,t){let n=await e.pushManager.getSubscription();return n||e.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:jt(t)})}var Ui=10080*60*1e3;async function Jt(e,t){if(!navigator)throw d.create("only-available-in-window");if(Notification.permission==="default"&&await Notification.requestPermission(),Notification.permission!=="granted")throw d.create("permission-blocked");if(!e.onRegisteredHandler)throw d.create("invalid-on-registered-handler");await Gt(e,t==null?void 0:t.vapidKey),await qt(e,t==null?void 0:t.serviceWorkerRegistration);let n=e._registerNotifyChain.catch(()=>{});return e._registerNotifyChain=n.then(async()=>{let r=await e.firebaseDependencies.installations.getId(),i=await Me(e.firebaseDependencies),o=Date.now();if((!i||i.fid!==r||o>=i.lastRegisterTime+Ui)&&(await Hi(e,r),await mi(e.firebaseDependencies,{fid:r,lastRegisterTime:o,vapidKey:e.vapidKey})),!e.onRegisteredHandler)throw d.create("invalid-on-registered-handler");Fi(e,r)}),e._registerNotifyChain}function Vi(e,t){return At(t,()=>{(async()=>!e.onRegisteredHandler||!await Me(e.firebaseDependencies)||await Jt(e).catch(()=>{}))()})}function Lt(e){let t={from:e.from,collapseKey:e.collapse_key,messageId:e.fcmMessageId};return Wi(t,e),Ki(t,e),zi(t,e),t}function Wi(e,t){if(!t.notification)return;e.notification={};let n=t.notification.title;n&&(e.notification.title=n);let r=t.notification.body;r&&(e.notification.body=r);let i=t.notification.image;i&&(e.notification.image=i);let o=t.notification.icon;o&&(e.notification.icon=o)}function Ki(e,t){t.data&&(e.data=t.data)}function zi(e,t){var i,o,s,a,c;if(!t.fcmOptions&&!((i=t.notification)!=null&&i.click_action))return;e.fcmOptions={};let n=(a=(o=t.fcmOptions)==null?void 0:o.link)!=null?a:(s=t.notification)==null?void 0:s.click_action;n&&(e.fcmOptions.link=n);let r=(c=t.fcmOptions)==null?void 0:c.analytics_label;r&&(e.fcmOptions.analyticsLabel=r)}function qi(e){return typeof e=="object"&&!!e&&Ht in e}function Gi(e){if(!e||!e.options)throw ke("App Configuration Object");if(!e.name)throw ke("App Name");let t=["projectId","apiKey","appId","messagingSenderId"],{options:n}=e;for(let r of t)if(!n[r])throw ke(r);return{appName:e.name,projectId:n.projectId,apiKey:n.apiKey,appId:n.appId,senderId:n.messagingSenderId}}function ke(e){return d.create("missing-app-config-values",{valueName:e})}var Re=class{constructor(t,n,r){this.deliveryMetricsExportedToBigQueryEnabled=!1,this.onBackgroundMessageHandler=null,this.onMessageHandler=null,this.onRegisteredHandler=null,this.onUnregisteredHandler=null,this._registerNotifyChain=Promise.resolve(),this._fidChangeUnsubscribe=null,this.logEvents=[],this.logQueue={state:"stopped"};let i=Gi(t);this.firebaseDependencies={app:t,appConfig:i,installations:n,analyticsProvider:r}}_delete(){return this._fidChangeUnsubscribe&&(this._fidChangeUnsubscribe(),this._fidChangeUnsubscribe=null),this.logQueue.state==="scheduled"&&clearTimeout(this.logQueue.timerId),this.logQueue={state:"stopped"},Promise.resolve()}};async function Yt(e,t){if(!navigator)throw d.create("only-available-in-window");if(Notification.permission==="default"&&await Notification.requestPermission(),Notification.permission!=="granted")throw d.create("permission-blocked");return await Gt(e,t==null?void 0:t.vapidKey),await qt(e,t==null?void 0:t.serviceWorkerRegistration),Oi(e)}async function Ji(e,t,n){let r=Yi(t);(await e.firebaseDependencies.analyticsProvider.get()).logEvent(r,{message_id:n[Ht],message_name:n[ai],message_time:n[ci],message_device_time:Math.floor(Date.now()/1e3)})}function Yi(e){switch(e){case x.NOTIFICATION_CLICKED:return"notification_open";case x.PUSH_RECEIVED:return"notification_foreground";default:throw new Error}}async function Xi(e,t){let n=t.data;if(!n.isFirebaseMessaging)return;if(e.onMessageHandler&&n.messageType===x.PUSH_RECEIVED&&(typeof e.onMessageHandler=="function"?e.onMessageHandler(Lt(n)):e.onMessageHandler.next(Lt(n))),e.onRegisteredHandler&&n.messageType===x.FID_REGISTERED){let i=n.fid;typeof e.onRegisteredHandler=="function"?e.onRegisteredHandler(i):e.onRegisteredHandler.next(i)}let r=n.data;qi(r)&&r[fi]==="1"&&await Ji(e,n.messageType,r)}var Qi=e=>{let t=new Re(e.getProvider("app").getImmediate(),e.getProvider("installations-internal").getImmediate(),e.getProvider("analytics-internal"));return navigator.serviceWorker.addEventListener("message",n=>Xi(t,n)),t._fidChangeUnsubscribe=Vi(t,e.getProvider("installations").getImmediate()),t},Zi=e=>{let t=e.getProvider("messaging").getImmediate();return{getToken:r=>Yt(t,r),register:r=>Jt(t,r)}};function eo(){v(new p("messaging",Qi,"PUBLIC")),v(new p("messaging-internal",Zi,"PRIVATE")),b(Mt,Oe),b(Mt,Oe,"esm2020")}async function Pe(){try{await q()}catch(e){return!1}return typeof window!="undefined"&&z()&&Ke()&&"serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window&&"fetch"in window&&ServiceWorkerRegistration.prototype.hasOwnProperty("showNotification")&&PushSubscription.prototype.hasOwnProperty("getKey")}async function to(e){if(!navigator)throw d.create("only-available-in-window");return e.swRegistration||await zt(e),xi(e)}function Xt(e=_e()){return Pe().then(t=>{if(!t)throw d.create("unsupported-browser")},t=>{throw d.create("indexed-db-unsupported")}),$(J(e),"messaging").getImmediate()}async function Qt(e,t){return e=J(e),Yt(e,t)}function Zt(e){return e=J(e),to(e)}eo();var Fe=null;function en(e){return Fe||(Fe=Xt(ye(e,"bb"))),Fe}window.BBPush={supported:()=>Pe(),token:(e,t,n)=>Qt(en(e),{vapidKey:t,serviceWorkerRegistration:n}),remove:e=>Zt(en(e))};})();
/*! Bundled license information:

@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/logger/dist/esm/index.esm.js:
@firebase/messaging/dist/esm/index.esm.js:
@firebase/messaging/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
@firebase/component/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/installations/dist/esm/index.esm.js:
@firebase/installations/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
firebase/app/dist/esm/index.esm.js:
@firebase/messaging/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/installations/dist/esm/index.esm.js:
@firebase/installations/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/messaging/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except
   * in compliance with the License. You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software distributed under the License
   * is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express
   * or implied. See the License for the specific language governing permissions and limitations under
   * the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2026 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/messaging/dist/esm/index.esm.js:
@firebase/messaging/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2026 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
