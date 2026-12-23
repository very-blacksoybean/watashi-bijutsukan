(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(){if(typeof crypto.randomUUID==`function`)return crypto.randomUUID();let e=crypto.getRandomValues(new Uint8Array(16));e[6]=e[6]&15|64,e[8]=e[8]&63|128;let t=Array.from(e,e=>e.toString(16).padStart(2,`0`));return`${t.slice(0,4).join(``)}-${t.slice(4,6).join(``)}-${t.slice(6,8).join(``)}-${t.slice(8,10).join(``)}-${t.slice(10).join(``)}`}function t(e){if(!e.cover)return e;let t=new Set(e.placements.map(e=>e.id)),n=[];for(let r of e.cover)t.has(r)&&!n.includes(r)&&n.push(r);let r=n.slice(0,3);if(r.length===e.cover.length&&r.every((t,n)=>t===e.cover[n]))return e;let{cover:i,...a}=e;return r.length>0?{...a,cover:r}:a}function n(e,n){let{cover:r,...i}=e;return n&&n.length>0?t({...i,cover:n.slice(0,3)}):i}function r(e,t,n=3){let r=e.placements.filter(t);if(e.cover&&e.cover.length>0){let t=[];for(let i of e.cover){let e=r.find(e=>e.id===i);if(e&&!t.includes(e)&&t.push(e),t.length>=n)break}if(t.length>0)return t}return r.slice(0,n)}var i=(e,t)=>t.some(t=>e instanceof t),a,o;function s(){return a||=[IDBIndex,IDBObjectStore,IDBCursor,IDBDatabase,IDBTransaction]}function c(){return o||=[`advance`,`continue`,`continuePrimaryKey`].map(e=>IDBCursor.prototype[e])}var l=new WeakMap,u=new WeakMap,d=new WeakMap;function f(e){let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`success`,i),e.removeEventListener(`error`,a)},i=()=>{t(v(e.result)),r()},a=()=>{n(e.error),r()};e.addEventListener(`success`,i),e.addEventListener(`error`,a)});return d.set(t,e),t}function p(e){if(l.has(e))return;let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`complete`,i),e.removeEventListener(`error`,a),e.removeEventListener(`abort`,a)},i=()=>{t(),r()},a=()=>{n(e.error||new DOMException(`AbortError`,`AbortError`)),r()};e.addEventListener(`complete`,i),e.addEventListener(`error`,a),e.addEventListener(`abort`,a)});l.set(e,t)}var m={get(e,t,n){if(e instanceof IDBTransaction){if(t===`done`)return l.get(e);if(t===`store`)return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return v(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t===`done`||t===`store`)||t in e}};function h(e){m=e(m)}function g(e){return c().includes(e)?function(...t){return e.apply(y(this),t),v(this.request)}:function(...t){return v(e.apply(y(this),t))}}function _(e){return typeof e==`function`?g(e):(e instanceof IDBTransaction&&p(e),i(e,s())?new Proxy(e,m):e)}function v(e){if(e instanceof IDBRequest)return f(e);if(u.has(e))return u.get(e);let t=_(e);return Object.is(t,e)||(u.set(e,t),d.set(t,e)),t}var y=e=>d.get(e);function b(e,t,{blocked:n,upgrade:r,blocking:i,terminated:a}={}){let o=indexedDB.open(e,t),s=v(o);return r&&o.addEventListener(`upgradeneeded`,e=>{r(v(o.result),e.oldVersion,e.newVersion,v(o.transaction),e)}),n&&o.addEventListener(`blocked`,e=>n(e.oldVersion,e.newVersion,e)),s.then(e=>{a&&e.addEventListener(`close`,()=>a()),i&&e.addEventListener(`versionchange`,e=>i(e.oldVersion,e.newVersion,e))}).catch(()=>{}),s}var x=[`get`,`getKey`,`getAll`,`getAllKeys`,`count`],S=[`put`,`add`,`delete`,`clear`],C={};function w(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t==`string`))return;if(C[t])return C[t];let n=t.replace(/FromIndex$/,``),r=t!==n,i=S.includes(n);return!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||x.includes(n))?void 0:C[t]=async function(e,...t){let a=this.transaction(e,i?`readwrite`:`readonly`),o=a.store;return r&&(o=o.index(t.shift())),(await Promise.all([o[n](...t),i&&a.done]))[0]}}h(e=>({...e,get:(t,n,r)=>w(t,n)||e.get(t,n,r),has:(t,n)=>!!w(t,n)||e.has(t,n)}));var T=[`advance`,`continue`,`continuePrimaryKey`],E={},D=new WeakMap,O=new WeakMap,k={get(e,t){if(!T.includes(t))return e[t];let n=E[t];return n||=E[t]=function(...e){D.set(this,O.get(this)[t](...e))}}};async function*A(...e){let t=this;if(t instanceof IDBCursor||(t=await t.openCursor(...e)),!t)return;t=t;let n=new Proxy(t,k);for(O.set(n,t),d.set(n,y(t));t;)yield n,t=await(D.get(n)||t.continue()),D.delete(n)}function j(e,t){return t===Symbol.asyncIterator&&i(e,[IDBIndex,IDBObjectStore,IDBCursor])||t===`iterate`&&i(e,[IDBIndex,IDBObjectStore])}h(e=>({...e,get(t,n,r){return j(t,n)?A:e.get(t,n,r)},has(t,n){return j(t,n)||e.has(t,n)}}));var ee=`watashi-bijutsukan`,M=2,N=class extends Error{constructor(e=`この端末の保存先がいっぱいです`){super(e),this.name=`StorageFullError`}},P=class extends Error{constructor(e=`この画像は読み込めませんでした`){super(e),this.name=`ImageDecodeError`}};function F(e){return e instanceof N?e:e&&typeof e==`object`&&e.name===`QuotaExceededError`?new N:e}var te=`この端末のデータは、新しい版のアプリで保存されています。いま開いているのは古い版のため、開けません。写真と展示室は消えていません。ページを読み込み直すか、最新の版を開いてください。`,ne=`端末にデータを保存できませんでした。ページを読み込み直して、もう一度お試しください。`,re=e=>e&&typeof e==`object`&&typeof e.name==`string`?e.name:``;function ie(e){return re(e)===`VersionError`}var ae=new Set([`StorageFullError`,`DbBlockedError`,`SharedImageInUseError`,`ShareError`,`ImageDecodeError`]),oe=new Set([`VersionError`,`QuotaExceededError`,`InvalidStateError`,`UnknownError`,`NotFoundError`,`AbortError`,`TransactionInactiveError`,`DataError`,`ConstraintError`,`ReadOnlyError`,`DataCloneError`,`SecurityError`]);function se(e){return e instanceof N||e instanceof ce||oe.has(re(e))}function I(e){let t=F(e);if(ie(t))return te;if(t&&typeof t==`object`){let e=t;if(typeof e.message==`string`&&e.message!==``&&(ae.has(re(t))||/[぀-ヿ㐀-鿿]/.test(e.message)))return e.message}return ne}var ce=class extends Error{constructor(e=`別のタブやウィンドウで わたし美術館 が開いています。そちらを閉じてから、もう一度開いてください。`){super(e),this.name=`DbBlockedError`}},le=5e3,ue=null,de=!1,fe=new Set;function pe(){let e=b(ee,M,{upgrade(e){let t=t=>e.objectStoreNames.contains(t);t(`museums`)||e.createObjectStore(`museums`,{keyPath:`id`}),t(`images`)||e.createObjectStore(`images`,{keyPath:`id`}),t(`blobs`)||e.createObjectStore(`blobs`),t(`outbox`)||e.createObjectStore(`outbox`,{autoIncrement:!0}).createIndex(`museumLocalId`,`museumLocalId`),t(`identity`)||e.createObjectStore(`identity`)},blocked(){de=!0;for(let e of[...fe])e()},blocking(t,n,r){try{r.target.close()}catch{}ue===e&&(ue=null)},terminated(){ue===e&&(ue=null)}}),t=()=>{de=!1};return e.then(t,()=>{t(),ue===e&&(ue=null)}),e}function L(){let e=ue??=pe();return new Promise((t,n)=>{let r,i=()=>{r??=setTimeout(()=>{a(),n(new ce)},le)},a=()=>{clearTimeout(r),fe.delete(i)};fe.add(i),de&&i(),e.then(e=>{a(),t(e)},e=>{a(),n(e)})})}async function me(){try{return await navigator.storage?.persist?.()??!1}catch{return!1}}function he(e){if(typeof e!=`string`)return null;let t=e.trim().replace(/\/+$/,``);return t===``?null:t}function ge(e){return e!==null}var _e=he(`https://watashi-bijutsukan-server.blacksoybeans.workers.dev`),ve=ge(_e),ye=0,be=(e=0)=>ye=Math.max(Date.now(),ye+1,e);async function R(t,n,r){let i=be(),a={id:e(),name:t.trim()||`わたし美術館`,layoutId:n,createdAt:i,updatedAt:i,schema:1,placements:[],...r?{theme:{floor:r.floor,wall:r.wall}}:{}};try{await(await L()).put(`museums`,a)}catch(e){throw F(e)}return a}async function xe(t,n,r,i,a={}){let o=(await L()).transaction(`museums`,`readwrite`),s=o.done;s.catch(()=>{});try{let c=o.objectStore(`museums`);if(t(await c.getAll()))return await s,null;let l=be(),u={id:e(),name:n.trim()||`わたし美術館`,layoutId:r,createdAt:l,updatedAt:l,schema:1,placements:[],...i?{theme:{floor:i.floor,wall:i.wall}}:{},...a};return await c.put(u),await s,u}catch(e){try{o.abort()}catch{}throw await s.catch(()=>{}),F(e)}}async function Se(){return(await(await L()).getAll(`museums`)).sort((e,t)=>t.updatedAt-e.updatedAt)}async function z(e){return(await L()).get(`museums`,e)}async function B(e){let t=(await L()).transaction([`museums`,`outbox`,`images`,`blobs`],`readwrite`),n=t.done;n.catch(()=>{});try{let r=await t.objectStore(`museums`).get(e);if(r?.remote&&ve)throw new Ce;let i=[],a=e=>{e.catch(()=>{}),i.push(e)};if(r?.remote){let n=t.objectStore(`outbox`);for(let t of await n.index(`museumLocalId`).getAllKeys(e))a(n.delete(t));let i=(await t.objectStore(`museums`).getAll()).filter(t=>t.id!==e),o=new Set(i.flatMap(e=>e.placements.map(e=>e.imageId))),s=t.objectStore(`images`),c=new Set(r.placements.map(e=>e.imageId));for(let n of await s.getAll())if(n.remote&&!o.has(n.id)&&(c.has(n.id)||n.remote.museumId===e)){a(s.delete(n.id));for(let e of[`full`,`tex`,`thumb`])a(t.objectStore(`blobs`).delete(`${n.id}:${e}`))}}a(t.objectStore(`museums`).delete(e)),await Promise.all([...i,n])}catch(e){try{t.abort()}catch{}throw await n.catch(()=>{}),F(e)}}var Ce=class extends Error{constructor(){super(`共有の展示室は、ここからは削除できません。共有をやめてから削除してください。`),this.name=`SharedMuseumError`}},V=(e=0)=>be(e);async function H(e){let t=[],n=await Te(e,t);for(let e of t)await De(e.id,{dropImageIds:await we(e)});return n}async function we(e){let t=await L(),n=new Set;for(let r of e.placements)if(!n.has(r.imageId)&&(await t.get(`images`,r.imageId))?.remote){for(let e of[`full`,`tex`,`thumb`])if(!await t.get(`blobs`,`${r.imageId}:${e}`)){n.add(r.imageId);break}}return n}async function Te(e,t){let n=(await L()).transaction([`museums`,`images`,`blobs`,`outbox`],`readwrite`),r=n.done;r.catch(()=>{});try{let i=await n.objectStore(`museums`).getAll(),a=e?[]:i.filter(e=>e.remote?.state===`live`&&e.remote.role===`owner`);t.push(...a);let o=i.filter(t=>t.remote&&(e?e.includes(t.id):t.remote.state===`live`&&t.remote.role!==`owner`));if(t.push(...e?[]:i.filter(e=>e.remote?.state===`sharing`||e.remote?.state===`stopping`)),o.length===0&&a.length===0&&t.length===0)return await r,0;let s=new Set(o.map(e=>e.id)),c=new Set;for(let e of i)if(!s.has(e.id))for(let t of e.placements)c.add(t.imageId);let l=n.objectStore(`images`),u=await l.getAll(),d=new Map(u.filter(e=>e.remote).map(e=>[e.id,e])),f=new Set;for(let e of o)for(let t of e.placements)d.has(t.imageId)&&f.add(t.imageId);for(let e of d.values())s.has(e.remote.museumId)&&f.add(e.id);let p=n.objectStore(`blobs`),m=[],h=e=>{e.catch(()=>{}),m.push(e)};for(let e of f)if(!c.has(e)){h(l.delete(e));for(let t of[`full`,`tex`,`thumb`])h(p.delete(`${e}:${t}`))}let g=n.objectStore(`outbox`);for(let e of s)for(let t of await g.index(`museumLocalId`).getAllKeys(e))h(g.delete(t));for(let e of s)h(n.objectStore(`museums`).delete(e));return await Promise.all([...m,r]),o.length}catch(e){try{n.abort()}catch{}throw await r.catch(()=>{}),F(e)}}async function Ee(e,t,n=!0){let r=(await L()).transaction(`museums`,`readwrite`),i=r.done;i.catch(()=>{});try{let a=r.objectStore(`museums`),o=await a.get(e);if(!o){await i;return}let s=t(o);if(!s||s===o)return await i,o;let c=n?{...s,updatedAt:be(o.updatedAt+1)}:s;return await a.put(c),await i,c}catch(e){try{r.abort()}catch{}throw await i.catch(()=>{}),F(e)}}async function De(e,n={}){let r=(await L()).transaction([`museums`,`images`,`blobs`,`outbox`],`readwrite`),i=r.done;i.catch(()=>{});try{let a=r.objectStore(`museums`),o=await a.get(e);if(!o){await i;return}let s=[],c=e=>{e.catch(()=>{}),s.push(e)},{remote:l,...u}=o,d=o.placements.filter(e=>!n.dropImageIds?.has(e.imageId)),f={...t({...u,placements:d}),placements:d.map(e=>{let{addedBy:t,addedByName:n,sent:r,...i}=e;return i}),updatedAt:be(o.updatedAt+1)};c(a.put(f));let p=r.objectStore(`outbox`);for(let t of await p.index(`museumLocalId`).getAllKeys(e))c(p.delete(t));let m=new Set(d.map(e=>e.imageId)),h=new Set;for(let t of await a.getAll())if(t.id!==e)for(let e of t.placements)h.add(e.imageId);let g=r.objectStore(`images`),_=r.objectStore(`blobs`);for(let t of await g.getAll())if(t.remote?.museumId===e){if(m.has(t.id)||h.has(t.id)){let{remote:e,...n}=t;c(g.put({...n,name:t.name||`共有の写真`}))}else{c(g.delete(t.id));for(let e of[`full`,`tex`,`thumb`])c(_.delete(`${t.id}:${e}`))}}return await Promise.all([...s,i]),f}catch(e){try{r.abort()}catch{}throw await i.catch(()=>{}),F(e)}}var Oe=`保存データを読み込めませんでした`,ke=`保存データを読み込めなかったため、この美術館を開けませんでした`,Ae=`この美術館は見つかりませんでした`;function je(e){return ie(e)?{text:I(e),button:`読み込み直す`,reload:!0}:e instanceof ce?{text:e.message,button:`もう一度試す`,reload:!1}:null}function Me(e){return ie(e)?{text:I(e),button:`読み込み直す`,reload:!0}:{text:Oe,button:`読み込み直す`,reload:!1}}function Ne(e,t,n){let r=Math.max(e,t),i=r>n?n/r:1;return{w:Math.max(1,Math.round(e*i)),h:Math.max(1,Math.round(t*i))}}var Pe=.85;function Fe(e,t){if(typeof OffscreenCanvas<`u`)return new OffscreenCanvas(e,t);let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function Ie(e){let t=e.getContext(`2d`);if(!t)throw new P;return t.imageSmoothingEnabled=!0,t.imageSmoothingQuality=`high`,t}var Le=e=>{e.width=0,e.height=0};function Re(e,t=Pe){return`convertToBlob`in e?e.convertToBlob({type:`image/jpeg`,quality:t}):new Promise((n,r)=>e.toBlob(e=>e?n(e):r(new P),`image/jpeg`,t))}async function ze(e,t){for(let n of t)try{return await n(e)}catch{}throw new P}var Be=async e=>{let t=await createImageBitmap(e,{imageOrientation:`from-image`});return{source:t,width:t.width,height:t.height,release:()=>t.close()}},Ve=async e=>{let t=await createImageBitmap(e);return{source:t,width:t.width,height:t.height,release:()=>t.close()}},He=async e=>{let t=URL.createObjectURL(e);try{let e=new Image;if(e.src=t,await e.decode(),!e.naturalWidth||!e.naturalHeight)throw new P;return{source:e,width:e.naturalWidth,height:e.naturalHeight,release:()=>URL.revokeObjectURL(t)}}catch(e){throw URL.revokeObjectURL(t),e}};async function Ue(e,t,n=Pe){let{w:r,h:i}=Ne(e.width,e.height,t),a=e.source,o=e.width,s=e.height,c=null;try{for(;o>r*2||s>i*2;){let e=Math.max(r,Math.ceil(o/2)),t=Math.max(i,Math.ceil(s/2)),n=Fe(e,t);Ie(n).drawImage(a,0,0,e,t),c&&Le(c),c=n,a=n,o=e,s=t}let e=Fe(r,i);try{let t=Ie(e);return t.fillStyle=`#fff`,t.fillRect(0,0,r,i),t.drawImage(a,0,0,r,i),await Re(e,n)}finally{Le(e)}}finally{c&&Le(c)}}var We=async e=>{let t=await ze(e,[Be,Ve,He]);try{let e=await Ue(t,2048),n=await Ue(t,1024),r=await Ue(t,256);return{width:t.width,height:t.height,full:e,tex:n,thumb:r}}finally{t.release()}},Ge=async(e,t,n)=>{let r=await ze(e,[Be,Ve,He]);try{return await Ue(r,t,n)}finally{r.release()}};function Ke(){let e=[];return{pending:e,track(t){t.catch(()=>{}),e.push(t)}}}var qe=0;async function Je(t,n,r=We){try{let i=await r(t),a={id:e(),name:n,width:i.width,height:i.height,addedAt:qe=Math.max(Date.now(),qe+1)},o=(await L()).transaction([`images`,`blobs`],`readwrite`),s=o.done;s.catch(()=>{});let c=Ke();try{c.track(o.objectStore(`images`).put(a));let e=o.objectStore(`blobs`);c.track(e.put(i.full,`${a.id}:full`)),c.track(e.put(i.tex,`${a.id}:tex`)),c.track(e.put(i.thumb,`${a.id}:thumb`))}catch(e){try{o.abort()}catch{}throw await s.catch(()=>{}),e}return await Promise.all([...c.pending,s]),a}catch(e){throw F(e)}}async function Ye(){return(await(await L()).getAll(`images`)).sort((e,t)=>t.addedAt-e.addedAt)}async function Xe(){return(await Ye()).filter(e=>!e.remote)}async function Ze(e,t){return(await L()).get(`blobs`,`${e}:${t}`)}async function Qe(){let e=await(await L()).getAll(`museums`),t=new Map;for(let n of e)for(let e of n.placements)t.set(e.imageId,(t.get(e.imageId)??0)+1);return t}async function $e(){let e=await(await L()).getAll(`museums`),t=new Set;if(!ve)return t;for(let n of e)if(n.remote)for(let e of n.placements)t.add(e.imageId);return t}var et=`共有している展示室で使われています。展示室から外してから消してください。`,tt=class extends Error{constructor(){super(et),this.name=`SharedImageInUseError`}};async function nt(e){let n=(await L()).transaction([`images`,`blobs`,`museums`],`readwrite`),r=n.done;r.catch(()=>{});let i=Ke(),a=0;try{let r=n.objectStore(`museums`),o=await r.getAll();if(ve&&o.some(t=>t.remote&&t.placements.some(t=>t.imageId===e)))throw new tt;i.track(n.objectStore(`images`).delete(e));let s=n.objectStore(`blobs`);for(let t of[`full`,`tex`,`thumb`])i.track(s.delete(`${e}:${t}`));for(let n of o){let o=n.placements.filter(t=>t.imageId!==e);o.length!==n.placements.length&&(a+=n.placements.length-o.length,i.track(r.put({...t({...n,placements:o}),updatedAt:Math.max(Date.now(),n.updatedAt+1)})))}}catch(e){try{n.abort()}catch{}throw await r.catch(()=>{}),e instanceof tt?e:F(e)}try{await Promise.all([...i.pending,r])}catch(e){throw F(e)}return a}async function rt(e,t){if(t.length===0)return;let n=(await L()).transaction(`images`,`readwrite`),r=n.done;r.catch(()=>{});try{let i=n.objectStore(`images`),a=[];for(let n of t){if(await i.get(n.id)!==void 0)continue;let t={id:n.id,name:``,width:n.width,height:n.height,addedAt:qe=Math.max(Date.now(),qe+1),remote:{museumId:e,have:[]}},r=i.put(t);r.catch(()=>{}),a.push(r)}await Promise.all([...a,r])}catch(e){try{n.abort()}catch{}throw await r.catch(()=>{}),F(e)}}async function it(e,t,n){let r=(await L()).transaction([`images`,`blobs`],`readwrite`),i=r.done;i.catch(()=>{});try{let a=Ke(),o=r.objectStore(`images`),s=await o.get(e);if(!s){await i;return}a.track(r.objectStore(`blobs`).put(new Blob([n],{type:`image/jpeg`}),`${e}:${t}`)),s.remote&&!s.remote.have.includes(t)&&a.track(o.put({...s,remote:{...s.remote,have:[...s.remote.have,t]}})),await Promise.all([...a.pending,i])}catch(e){try{r.abort()}catch{}throw await i.catch(()=>{}),F(e)}}async function at(e){return(await L()).get(`images`,e)}var ot={id:`single-room`,name:`小さな一室`,capacity:12,ceiling:3.2,rooms:[{id:`r1`,min:{x:0,z:0},max:{x:8,z:6}}],doors:[],walls:[{id:`r1-n`,a:{x:0,z:0},b:{x:8,z:0},openings:[]},{id:`r1-e`,a:{x:8,z:0},b:{x:8,z:6},openings:[]},{id:`r1-s`,a:{x:8,z:6},b:{x:0,z:6},openings:[]},{id:`r1-w`,a:{x:0,z:6},b:{x:0,z:0},openings:[]}],entry:{pos:{x:4,z:5},yaw:0}},st={id:`corridor`,name:`回廊`,capacity:30,ceiling:3.2,rooms:[{id:`n`,min:{x:0,z:0},max:{x:14,z:3}},{id:`s`,min:{x:0,z:11},max:{x:14,z:14}},{id:`w`,min:{x:0,z:3},max:{x:3,z:11}},{id:`e`,min:{x:11,z:3},max:{x:14,z:11}}],doors:[{id:`w-n`,rooms:[`w`,`n`],center:{x:1.5,z:3},width:3},{id:`n-e`,rooms:[`n`,`e`],center:{x:12.5,z:3},width:3},{id:`e-s`,rooms:[`e`,`s`],center:{x:12.5,z:11},width:3},{id:`s-w`,rooms:[`s`,`w`],center:{x:1.5,z:11},width:3}],walls:[{id:`outer-n`,a:{x:0,z:0},b:{x:14,z:0},openings:[]},{id:`outer-e`,a:{x:14,z:0},b:{x:14,z:14},openings:[]},{id:`outer-s`,a:{x:14,z:14},b:{x:0,z:14},openings:[]},{id:`outer-w`,a:{x:0,z:14},b:{x:0,z:0},openings:[]},{id:`court-n`,a:{x:11,z:3},b:{x:3,z:3},openings:[]},{id:`court-e`,a:{x:11,z:11},b:{x:11,z:3},openings:[]},{id:`court-s`,a:{x:3,z:11},b:{x:11,z:11},openings:[]},{id:`court-w`,a:{x:3,z:3},b:{x:3,z:11},openings:[]}],entry:{pos:{x:1.5,z:12.5},yaw:0}},ct=[{from:2,to:4}],lt={"single-room":ot,corridor:st,"three-rooms":{id:`three-rooms`,name:`三つの部屋`,capacity:40,ceiling:3.2,rooms:[{id:`a`,min:{x:0,z:0},max:{x:8,z:6}},{id:`b`,min:{x:8,z:0},max:{x:16,z:6}},{id:`c`,min:{x:16,z:0},max:{x:24,z:6}}],doors:[{id:`a-b`,rooms:[`a`,`b`],center:{x:8,z:3},width:2},{id:`b-c`,rooms:[`b`,`c`],center:{x:16,z:3},width:2}],walls:[{id:`a-n`,a:{x:0,z:0},b:{x:8,z:0},openings:[]},{id:`a-e`,a:{x:8,z:0},b:{x:8,z:6},openings:ct},{id:`a-s`,a:{x:8,z:6},b:{x:0,z:6},openings:[]},{id:`a-w`,a:{x:0,z:6},b:{x:0,z:0},openings:[]},{id:`b-n`,a:{x:8,z:0},b:{x:16,z:0},openings:[]},{id:`b-e`,a:{x:16,z:0},b:{x:16,z:6},openings:ct},{id:`b-s`,a:{x:16,z:6},b:{x:8,z:6},openings:[]},{id:`b-w`,a:{x:8,z:6},b:{x:8,z:0},openings:ct},{id:`c-n`,a:{x:16,z:0},b:{x:24,z:0},openings:[]},{id:`c-e`,a:{x:24,z:0},b:{x:24,z:6},openings:[]},{id:`c-s`,a:{x:24,z:6},b:{x:16,z:6},openings:[]},{id:`c-w`,a:{x:16,z:6},b:{x:16,z:0},openings:ct}],entry:{pos:{x:4,z:5},yaw:0}}};function ut(e){return lt[e]}var dt={floor:`wood`,wall:`white`},ft=[`wood`,`marble`,`stone`,`concrete`],pt=[`white`,`grey`,`black`,`concrete`],mt={wood:`木目`,marble:`大理石`,stone:`石タイル`,concrete:`コンクリート`},ht={white:`白`,grey:`グレー`,black:`黒`,concrete:`打ちっぱなし`};function gt(e){let t=e.theme;return{floor:ft.includes(t?.floor)?t.floor:dt.floor,wall:pt.includes(t?.wall)?t.wall:dt.wall}}var _t={side:.45,up:.9,down:null},vt={side:.38,up:.38,down:.12},yt={white:{wall:`#e6e0d6`,ceiling:`#f9f7f2`,baseboard:`#cfc7ba`,poolPeak:.4,shadowPeak:.16,pool:_t,poolColor:`#ffffff`,defaultFrame:`black`,signFace:`#3a3027`,signSide:`#1f1913`,signShadow:.22,ceilBody:`#aba598`,ceilGlow:`#ffd9a0`,ceilGlowPeak:.2},grey:{wall:`#8f8f8c`,ceiling:`#c4c4c0`,baseboard:`#6a6a67`,poolPeak:.3,shadowPeak:.2,pool:vt,poolColor:`#fff6e8`,defaultFrame:`black`,signFace:`#26221d`,signSide:`#141210`,signShadow:.22,ceilBody:`#6a6862`,ceilGlow:`#ffd9a0`,ceilGlowPeak:.24},black:{wall:`#1f1f21`,ceiling:`#2a2a2c`,baseboard:`#4a4a4e`,poolPeak:.34,shadowPeak:.1,pool:vt,poolColor:`#fff0dc`,defaultFrame:`gold`,signFace:`#c9a85c`,signSide:`#7a6230`,signShadow:.35,ceilBody:`#4c4c50`,ceilGlow:`#ffcf8a`,ceilGlowPeak:.2},concrete:{wall:`#b4b2ad`,ceiling:`#d6d4cf`,baseboard:`#8c8a85`,poolPeak:.28,shadowPeak:.2,pool:_t,poolColor:`#fff3e0`,defaultFrame:`black`,signFace:`#2e2a25`,signSide:`#181512`,signShadow:.22,ceilBody:`#77746d`,ceilGlow:`#ffd9a0`,ceilGlowPeak:.22}};function bt(e){return yt[e]}function xt(e){return e===`wood`?`#c4c4c4`:`#ffffff`}var St=1e3,Ct=1001,wt=1002,Tt=1003,Et=1004,Dt=1005,Ot=1006,kt=1007,At=1008,jt=1009,Mt=1010,Nt=1011,Pt=1012,Ft=1013,It=1014,Lt=1015,Rt=1016,zt=1017,Bt=1018,Vt=1020,Ht=35902,Ut=35899,Wt=1021,Gt=1022,Kt=1023,qt=1026,Jt=1027,Yt=1028,Xt=1029,Zt=1030,Qt=1031,$t=1033,en=33776,tn=33777,nn=33778,rn=33779,an=35840,on=35841,sn=35842,cn=35843,ln=36196,un=37492,dn=37496,fn=37488,pn=37489,mn=37490,hn=37491,gn=37808,_n=37809,vn=37810,yn=37811,bn=37812,xn=37813,Sn=37814,Cn=37815,wn=37816,Tn=37817,En=37818,Dn=37819,On=37820,kn=37821,An=36492,jn=36494,Mn=36495,Nn=36283,Pn=36284,Fn=36285,In=36286,Ln=2300,Rn=2301,zn=2302,Bn=2303,Vn=2400,Hn=2401,Un=2402,Wn=3200,Gn=`srgb`,Kn=`srgb-linear`,qn=`linear`,Jn=`srgb`,Yn=7680,Xn=35044,Zn=2e3;function Qn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function $n(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function er(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function tr(){let e=er(`canvas`);return e.style.display=`block`,e}var nr={};function rr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ir(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=ir(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=ir(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ar(...e){let t=e.join(` `);t in nr||(nr[t]=!0,U(...e))}function or(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var sr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},cr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},lr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ur=Math.PI/180,dr=180/Math.PI;function fr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(lr[e&255]+lr[e>>8&255]+lr[e>>16&255]+lr[e>>24&255]+`-`+lr[t&255]+lr[t>>8&255]+`-`+lr[t>>16&15|64]+lr[t>>24&255]+`-`+lr[n&63|128]+lr[n>>8&255]+`-`+lr[n>>16&255]+lr[n>>24&255]+lr[r&255]+lr[r>>8&255]+lr[r>>16&255]+lr[r>>24&255]).toLowerCase()}function pr(e,t,n){return Math.max(t,Math.min(n,e))}function mr(e,t){return(e%t+t)%t}function hr(e,t,n){return(1-n)*e+n*t}function gr(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function _r(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vr(e,t){if(t.constructor===Float32Array)return e;let n=_r(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function yr(e,t){if(t.constructor===Float32Array)return e;let n=_r(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var br=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pr(this.x,e.x,t.x),this.y=pr(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pr(this.x,e,t),this.y=pr(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pr(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pr(this.x,e.x,t.x),this.y=pr(this.y,e.y,t.y),this.z=pr(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pr(this.x,e,t),this.y=pr(this.y,e,t),this.z=pr(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sr.copy(this).projectOnVector(e),this.sub(Sr)}reflect(e){return this.sub(Sr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sr=new G,Cr=new xr,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ar(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(wr.makeScale(e,t)),this}rotate(e){return ar(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(wr.makeRotation(-e)),this}translate(e,t){return ar(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(wr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wr=new K,Tr=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Er=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dr(){let e={enabled:!0,workingColorSpace:Kn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=kr(e.r),e.g=kr(e.g),e.b=kr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ar(e.r),e.g=Ar(e.g),e.b=Ar(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?qn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Kn]:{primaries:t,whitePoint:r,transfer:qn,toXYZ:Tr,fromXYZ:Er,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:t,whitePoint:r,transfer:Jn,toXYZ:Tr,fromXYZ:Er,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),e}var Or=Dr();function kr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ar(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var jr,Mr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{jr===void 0&&(jr=er(`canvas`)),jr.width=e.width,jr.height=e.height;let t=jr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=jr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=er(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=kr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(kr(t[e]/255)*255):t[e]=kr(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Nr=0,Pr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nr++}),this.uuid=fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Fr(r[t].image)):e.push(Fr(r[t]))}else e=Fr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Fr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Mr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var Ir=0,Lr=new G,Rr=class e extends cr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Ct,i=Ct,a=Ot,o=At,s=Kt,c=jt,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ir++}),this.uuid=fr(),this.name=``,this.source=new Pr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new br(0,0),this.repeat=new br(1,1),this.center=new br(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lr).x}get height(){return this.source.getSize(Lr).y}get depth(){return this.source.getSize(Lr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case St:e.x-=Math.floor(e.x);break;case Ct:e.x=e.x<0?0:1;break;case wt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case St:e.y-=Math.floor(e.y);break;case Ct:e.y=e.y<0?0:1;break;case wt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rr.DEFAULT_IMAGE=null,Rr.DEFAULT_MAPPING=300,Rr.DEFAULT_ANISOTROPY=1;var zr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pr(this.x,e.x,t.x),this.y=pr(this.y,e.y,t.y),this.z=pr(this.z,e.z,t.z),this.w=pr(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pr(this.x,e,t),this.y=pr(this.y,e,t),this.z=pr(this.z,e,t),this.w=pr(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Br=class extends cr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new zr(0,0,e,t),this.scissorTest=!1,this.viewport=new zr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Rr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Pr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Vr=class extends Br{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hr=class extends Rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Ct,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ur=class extends Rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Ct,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Wr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Gr.setFromMatrixColumn(e,0).length(),i=1/Gr.setFromMatrixColumn(e,1).length(),a=1/Gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qr,e,Jr)}lookAt(e,t,n){let r=this.elements;return Zr.subVectors(e,t),Zr.lengthSq()===0&&(Zr.z=1),Zr.normalize(),Yr.crossVectors(n,Zr),Yr.lengthSq()===0&&(Math.abs(n.z)===1?Zr.x+=1e-4:Zr.z+=1e-4,Zr.normalize(),Yr.crossVectors(n,Zr)),Yr.normalize(),Xr.crossVectors(Zr,Yr),r[0]=Yr.x,r[4]=Xr.x,r[8]=Zr.x,r[1]=Yr.y,r[5]=Xr.y,r[9]=Zr.y,r[2]=Yr.z,r[6]=Xr.z,r[10]=Zr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*ee+c*F,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*ee+f*F,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*ee+g*F,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*ee+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Gr.set(r[0],r[1],r[2]).length(),o=Gr.set(r[4],r[5],r[6]).length(),s=Gr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Kr.copy(this);let c=1/a,l=1/o,u=1/s;return Kr.elements[0]*=c,Kr.elements[1]*=c,Kr.elements[2]*=c,Kr.elements[4]*=l,Kr.elements[5]*=l,Kr.elements[6]*=l,Kr.elements[8]*=u,Kr.elements[9]*=u,Kr.elements[10]*=u,t.setFromRotationMatrix(Kr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Zn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Zn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gr=new G,Kr=new Wr,qr=new G(0,0,0),Jr=new G(1,1,1),Yr=new G,Xr=new G,Zr=new G,Qr=new Wr,$r=new xr,ei=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(pr(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-pr(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(pr(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-pr(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(pr(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-pr(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $r.setFromEuler(this),this.setFromQuaternion($r,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER=`XYZ`;var ti=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ni=0,ri=new G,ii=new xr,ai=new Wr,oi=new G,si=new G,ci=new G,li=new xr,ui=new G(1,0,0),di=new G(0,1,0),fi=new G(0,0,1),pi={type:`added`},mi={type:`removed`},hi={type:`childadded`,child:null},gi={type:`childremoved`,child:null},_i=class e extends cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ni++}),this.uuid=fr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new ei,r=new xr,i=new G(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Wr},normalMatrix:{value:new K}}),this.matrix=new Wr,this.matrixWorld=new Wr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ti,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.multiply(ii),this}rotateOnWorldAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.premultiply(ii),this}rotateX(e){return this.rotateOnAxis(ui,e)}rotateY(e){return this.rotateOnAxis(di,e)}rotateZ(e){return this.rotateOnAxis(fi,e)}translateOnAxis(e,t){return ri.copy(e).applyQuaternion(this.quaternion),this.position.add(ri.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ui,e)}translateY(e){return this.translateOnAxis(di,e)}translateZ(e){return this.translateOnAxis(fi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oi.copy(e):oi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),si.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(si,oi,this.up):ai.lookAt(oi,si,this.up),this.quaternion.setFromRotationMatrix(ai),r&&(ai.extractRotation(r.matrixWorld),ii.setFromRotationMatrix(ai),this.quaternion.premultiply(ii.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(W(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mi),gi.child=e,this.dispatchEvent(gi),gi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(si,e,ci),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(si,li,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};_i.DEFAULT_UP=new G(0,1,0),_i.DEFAULT_MATRIX_AUTO_UPDATE=!0,_i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vi=class extends _i{constructor(){super(),this.isGroup=!0,this.type=`Group`}},yi={type:`move`},bi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Si={h:0,s:0,l:0},Ci={h:0,s:0,l:0};function wi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Or.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Or.workingColorSpace){return this.r=e,this.g=t,this.b=n,Or.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Or.workingColorSpace){if(e=mr(e,1),t=pr(t,0,1),n=pr(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wi(i,r,e+1/3),this.g=wi(i,r,e),this.b=wi(i,r,e-1/3)}return Or.colorSpaceToWorking(this,r),this}setStyle(e,t=Gn){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gn){let n=xi[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gn){return Or.workingToColorSpace(Ti.copy(this),e),Math.round(pr(Ti.r*255,0,255))*65536+Math.round(pr(Ti.g*255,0,255))*256+Math.round(pr(Ti.b*255,0,255))}getHexString(e=Gn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Or.workingColorSpace){Or.workingToColorSpace(Ti.copy(this),t);let n=Ti.r,r=Ti.g,i=Ti.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Or.workingColorSpace){return Or.workingToColorSpace(Ti.copy(this),t),e.r=Ti.r,e.g=Ti.g,e.b=Ti.b,e}getStyle(e=Gn){Or.workingToColorSpace(Ti.copy(this),e);let t=Ti.r,n=Ti.g,r=Ti.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Ci);let n=hr(Si.h,Ci.h,t),r=hr(Si.s,Ci.s,t),i=hr(Si.l,Ci.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ti=new q;q.NAMES=xi;var Ei=class extends _i{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Di=new G,Oi=new G,ki=new G,Ai=new G,ji=new G,Mi=new G,Ni=new G,Pi=new G,Fi=new G,Ii=new G,Li=new zr,Ri=new zr,zi=new zr,Bi=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Di.subVectors(e,t),r.cross(Di);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Di.subVectors(r,t),Oi.subVectors(n,t),ki.subVectors(e,t);let a=Di.dot(Di),o=Di.dot(Oi),s=Di.dot(ki),c=Oi.dot(Oi),l=Oi.dot(ki),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ai)!==null&&Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ai)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ai.x),s.addScaledVector(a,Ai.y),s.addScaledVector(o,Ai.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Li.setScalar(0),Ri.setScalar(0),zi.setScalar(0),Li.fromBufferAttribute(e,t),Ri.fromBufferAttribute(e,n),zi.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Li,i.x),a.addScaledVector(Ri,i.y),a.addScaledVector(zi,i.z),a}static isFrontFacing(e,t,n,r){return Di.subVectors(n,t),Oi.subVectors(e,t),Di.cross(Oi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),Di.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ji.subVectors(r,n),Mi.subVectors(i,n),Pi.subVectors(e,n);let s=ji.dot(Pi),c=Mi.dot(Pi);if(s<=0&&c<=0)return t.copy(n);Fi.subVectors(e,r);let l=ji.dot(Fi),u=Mi.dot(Fi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ji,a);Ii.subVectors(e,i);let f=ji.dot(Ii),p=Mi.dot(Ii);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Mi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ni.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ni,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ji,a).addScaledVector(Mi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vi=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ui):Ui.fromBufferAttribute(r,t),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Wi.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Wi.copy(e.boundingBox)),Wi.applyMatrix4(e.matrixWorld),this.union(Wi)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zi),Qi.subVectors(this.max,Zi),Gi.subVectors(e.a,Zi),Ki.subVectors(e.b,Zi),qi.subVectors(e.c,Zi),Ji.subVectors(Ki,Gi),Yi.subVectors(qi,Ki),Xi.subVectors(Gi,qi);let t=[0,-Ji.z,Ji.y,0,-Yi.z,Yi.y,0,-Xi.z,Xi.y,Ji.z,0,-Ji.x,Yi.z,0,-Yi.x,Xi.z,0,-Xi.x,-Ji.y,Ji.x,0,-Yi.y,Yi.x,0,-Xi.y,Xi.x,0];return!ta(t,Gi,Ki,qi,Qi)||(t=[1,0,0,0,1,0,0,0,1],!ta(t,Gi,Ki,qi,Qi))?!1:($i.crossVectors(Ji,Yi),t=[$i.x,$i.y,$i.z],ta(t,Gi,Ki,qi,Qi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hi=[new G,new G,new G,new G,new G,new G,new G,new G],Ui=new G,Wi=new Vi,Gi=new G,Ki=new G,qi=new G,Ji=new G,Yi=new G,Xi=new G,Zi=new G,Qi=new G,$i=new G,ea=new G;function ta(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ea.fromArray(e,a);let o=i.x*Math.abs(ea.x)+i.y*Math.abs(ea.y)+i.z*Math.abs(ea.z),s=t.dot(ea),c=n.dot(ea),l=r.dot(ea);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var na=new G,ra=new br,ia=0,aa=class extends cr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ia++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Xn,this.updateRanges=[],this.gpuType=Lt,this.version=0,this._normalizationScale=e===void 0?void 0:_r(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXYZ(t,na.x,na.y,na.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)na.fromBufferAttribute(this,t),na.applyMatrix4(e),this.setXYZ(t,na.x,na.y,na.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)na.fromBufferAttribute(this,t),na.applyNormalMatrix(e),this.setXYZ(t,na.x,na.y,na.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)na.fromBufferAttribute(this,t),na.transformDirection(e),this.setXYZ(t,na.x,na.y,na.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?vr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yr(e,this.array):Math.round(e*t)}},oa=class extends aa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},sa=class extends aa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ca=class extends aa{constructor(e,t,n){super(new Float32Array(e),t,n)}},la=new Vi,ua=new G,da=new G,fa=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?la.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);let t=ua.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ua,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(da.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(da)),this.expandByPoint(ua.copy(e.center).sub(da))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pa=0,ma=new Wr,ha=new _i,ga=new G,_a=new Vi,va=new Vi,ya=new G,ba=class e extends cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pa++}),this.uuid=fr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Qn(e)?sa:oa)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ma.makeRotationFromQuaternion(e),this.applyMatrix4(ma),this}rotateX(e){return ma.makeRotationX(e),this.applyMatrix4(ma),this}rotateY(e){return ma.makeRotationY(e),this.applyMatrix4(ma),this}rotateZ(e){return ma.makeRotationZ(e),this.applyMatrix4(ma),this}translate(e,t,n){return ma.makeTranslation(e,t,n),this.applyMatrix4(ma),this}scale(e,t,n){return ma.makeScale(e,t,n),this.applyMatrix4(ma),this}lookAt(e){return ha.lookAt(e),ha.updateMatrix(),this.applyMatrix4(ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ga).negate(),this.translate(ga.x,ga.y,ga.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ca(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_a.setFromBufferAttribute(n),this.morphTargetsRelative?(ya.addVectors(this.boundingBox.min,_a.min),this.boundingBox.expandByPoint(ya),ya.addVectors(this.boundingBox.max,_a.max),this.boundingBox.expandByPoint(ya)):(this.boundingBox.expandByPoint(_a.min),this.boundingBox.expandByPoint(_a.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(_a.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];va.setFromBufferAttribute(n),this.morphTargetsRelative?(ya.addVectors(_a.min,va.min),_a.expandByPoint(ya),ya.addVectors(_a.max,va.max),_a.expandByPoint(ya)):(_a.expandByPoint(va.min),_a.expandByPoint(va.max))}_a.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ya.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ya));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ya.fromBufferAttribute(a,t),o&&(ga.fromBufferAttribute(e,t),ya.add(ga)),r=Math.max(r,n.distanceToSquared(ya))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new aa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new br,p=new br,m=new br,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new aa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ya.fromBufferAttribute(e,t),ya.normalize(),e.setXYZ(t,ya.x,ya.y,ya.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new aa(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xa=new G,Sa=new G,Ca=new K,wa=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xa.subVectors(n,t).cross(Sa.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xa),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ca.getNormalMatrix(e),r=this.coplanarPoint(xa).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ta=0,Ea=class extends cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ta++}),this.uuid=fr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yn,this.stencilZFail=Yn,this.stencilZPass=Yn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wa().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new br().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new br().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Da=new G,Oa=new G,ka=new G,Aa=new G,ja=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Da)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Da.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Da.copy(this.origin).addScaledVector(this.direction,t),Da.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Oa.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),Aa.copy(this.origin).sub(Oa);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ka),o=Aa.dot(this.direction),s=-Aa.dot(ka),c=Aa.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Oa).addScaledVector(ka,d),f}intersectSphere(e,t){if(e.radius<0)return null;Da.subVectors(e.center,this.origin);let n=Da.dot(this.direction),r=Da.dot(Da)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Da)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,te=T-N*D,ne=E-P*D,re=O-N*A,ie=k-P*A,ae=j-N*M,oe=ee-P*M,se=ae*ie-oe*re,I=te*oe-ne*ae,ce=re*ne-ie*te;if(r){if(se<0||I<0||ce<0)return null}else if((se<0||I<0||ce<0)&&(se>0||I>0||ce>0))return null;let le=se+I+ce;if(le===0)return null;let ue=F*(se*D+I*A+ce*M);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ma=class extends Ea{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Na=new Wr,Pa=new ja,Fa=new fa,Ia=new G,La=new G,Ra=new G,za=new G,Ba=new G,Va=new G,Ha=new G,Ua=new G,Wa=class extends _i{constructor(e=new ba,t=new Ma){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Va.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ba.fromBufferAttribute(s,e),a?Va.addScaledVector(Ba,r):Va.addScaledVector(Ba.sub(t),r))}t.add(Va)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(i),Pa.copy(e.ray).recast(e.near),Fa.containsPoint(Pa.origin)===!1&&(Pa.intersectSphere(Fa,Ia)===null||Pa.origin.distanceToSquared(Ia)>(e.far-e.near)**2)||(Na.copy(i).invert(),Pa.copy(e.ray).applyMatrix4(Na),(n.boundingBox===null||Pa.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Pa)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ka(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ka(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ka(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ka(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ga(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ua.copy(s),Ua.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ua);return l<n.near||l>n.far?null:{distance:l,point:Ua.clone(),object:e}}function Ka(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,La),e.getVertexPosition(c,Ra),e.getVertexPosition(l,za);let u=Ga(e,t,n,r,La,Ra,za,Ha);if(u){let e=new G;Bi.getBarycoord(Ha,La,Ra,za,e),i&&(u.uv=Bi.getInterpolatedAttribute(i,s,c,l,e,new br)),a&&(u.uv1=Bi.getInterpolatedAttribute(a,s,c,l,e,new br)),o&&(u.normal=Bi.getInterpolatedAttribute(o,s,c,l,e,new G),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new G,materialIndex:0};Bi.getNormal(La,Ra,za,t.normal),u.face=t,u.barycoord=e}return u}var qa=class extends Rr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Tt,l=Tt,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ja=class extends aa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ya=new Wr,Xa=new Wr,Za=[],Qa=new Vi,$a=new Wr,eo=new Wa,to=new fa,no=class extends Wa{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ja(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,$a)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ya),Qa.copy(e.boundingBox).applyMatrix4(Ya),this.boundingBox.union(Qa)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ya),to.copy(e.boundingSphere).applyMatrix4(Ya),this.boundingSphere.union(to)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(n),e.ray.intersectsSphere(to)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ya),Xa.multiplyMatrices(n,Ya),eo.matrixWorld=Xa,eo.raycast(e,Za);for(let e=0,n=Za.length;e<n;e++){let n=Za[e];n.instanceId=i,n.object=this,t.push(n)}Za.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ja(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new qa(new Float32Array(r*this.count),r,this.count,Yt,Lt));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ro=new fa,io=new br(.5,.5),ao=new G,oo=class{constructor(e=new wa,t=new wa,n=new wa,r=new wa,i=new wa,a=new wa){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ro.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ro.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ro)}intersectsSprite(e){return ro.center.set(0,0,0),ro.radius=.7071067811865476+io.distanceTo(e.center),ro.applyMatrix4(e.matrixWorld),this.intersectsSphere(ro)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ao.x=r.normal.x>0?e.max.x:e.min.x,ao.y=r.normal.y>0?e.max.y:e.min.y,ao.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},so=new Wr,co=class e{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];so.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new oo),n[e].setFromProjectionMatrix(so,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new oo),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},lo=class extends Ea{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},uo=new G,fo=new G,po=new Wr,mo=new ja,ho=new fa,go=new G,_o=new G,vo=class extends _i{constructor(e=new ba,t=new lo){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)uo.fromBufferAttribute(t,e-1),fo.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=uo.distanceTo(fo);e.setAttribute(`lineDistance`,new ca(n,1))}else U(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),ho.radius+=i,e.ray.intersectsSphere(ho)===!1)return;po.copy(r).invert(),mo.copy(e.ray).applyMatrix4(po);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=yo(this,e,mo,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=yo(this,e,mo,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=yo(this,e,mo,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=yo(this,e,mo,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function yo(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(uo.fromBufferAttribute(s,i),fo.fromBufferAttribute(s,a),n.distanceSqToSegment(uo,fo,go,_o)>r)return;go.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(go);if(!(c<t.near||c>t.far))return{distance:c,point:_o.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var bo=class extends vo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},xo=class extends Rr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},So=class extends Rr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Co=class extends Rr{constructor(e,t,n=It,r,i,a,o=Tt,s=Tt,c,l=qt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wo=class extends Co{constructor(e,t=It,n=301,r,i,a=Tt,o=Tt,s,c=qt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},To=class extends Rr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Eo=class e extends ba{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ca(c,3)),this.setAttribute(`normal`,new ca(l,3)),this.setAttribute(`uv`,new ca(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Do=class e extends ba{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new br;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ca(a,3)),this.setAttribute(`normal`,new ca(o,3)),this.setAttribute(`uv`,new ca(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Oo=class e extends ba{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new ca(u,3)),this.setAttribute(`normal`,new ca(d,3)),this.setAttribute(`uv`,new ca(f,2));function _(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new br,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ko=class e extends ba{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ca(p,3)),this.setAttribute(`normal`,new ca(m,3)),this.setAttribute(`uv`,new ca(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ao(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Mo(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Mo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function jo(e){let t={};for(let n=0;n<e.length;n++){let r=Ao(e[n]);for(let e in r)t[e]=r[e]}return t}function Mo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function No(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Po(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Or.workingColorSpace}var Fo={clone:Ao,merge:jo},Io=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ro=class extends Ea{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Io,this.fragmentShader=Lo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ao(e.uniforms),this.uniformsGroups=No(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new br().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new zr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Wr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},zo=class extends Ro{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Bo=class extends Ea{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new br(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vo=class extends Ea{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Wn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ho=class extends Ea{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Uo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Wo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Go=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ko=class extends Go{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vn,endingEnd:Vn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hn:i=e,o=2*t-n;break;case Un:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Hn:a=e,s=2*n-t;break;case Un:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},qo=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Jo=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Yo=class extends Go{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Qo(n,t,g,y,r);i[p]=Xo(x,o,_,b,m)}return i}};function Xo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Zo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Qo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Xo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Zo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var $o=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Uo(t,this.TimeBufferType),this.values=Uo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Uo(e.times,Array),values:Uo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Wo(e.settings)&&(n.settings={inTangents:Uo(e.settings.inTangents,Array),outTangents:Uo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Yo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ln:t=this.InterpolantFactoryMethodDiscrete;break;case Rn:t=this.InterpolantFactoryMethodLinear;break;case zn:t=this.InterpolantFactoryMethodSmooth;break;case Bn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ln;case this.InterpolantFactoryMethodLinear:return Rn;case this.InterpolantFactoryMethodSmooth:return zn;case this.InterpolantFactoryMethodBezier:return Bn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Wo(this.settings)&&(es(this.settings.inTangents,e),es(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Wo(this.settings)&&(ts(this.settings.inTangents,e),ts(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&$n(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===zn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Wo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function es(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ts(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}$o.prototype.ValueTypeName=``,$o.prototype.TimeBufferType=Float32Array,$o.prototype.ValueBufferType=Float32Array,$o.prototype.DefaultInterpolation=Rn;var ns=class extends $o{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName=`bool`,ns.prototype.ValueBufferType=Array,ns.prototype.DefaultInterpolation=Ln,ns.prototype.InterpolantFactoryMethodLinear=void 0,ns.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}};rs.prototype.ValueTypeName=`color`;var is=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}};is.prototype.ValueTypeName=`number`;var as=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)xr.slerpFlat(i,0,a,c-o,a,c,s);return i}},os=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new as(this.times,this.values,this.getValueSize(),e)}};os.prototype.ValueTypeName=`quaternion`,os.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends $o{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName=`string`,ss.prototype.ValueBufferType=Array,ss.prototype.DefaultInterpolation=Ln,ss.prototype.InterpolantFactoryMethodLinear=void 0,ss.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}};cs.prototype.ValueTypeName=`vector`;var ls=class extends _i{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},us=class extends ls{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(_i.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ds=new G,fs=new xr,ps=new G,ms=class extends _i{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Wr,this.projectionMatrix=new Wr,this.projectionMatrixInverse=new Wr,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ds,fs,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ds,fs,ps.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ds,fs,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ds,fs,ps.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hs=new G,gs=new br,_s=new br,vs=class extends ms{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,gs,_s),t.subVectors(_s,gs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ur*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ys=class extends ms{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bs=class extends ls{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},xs=-90,Ss=1,Cs=class extends _i{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vs(xs,Ss,e,t);r.layers=this.layers,this.add(r);let i=new vs(xs,Ss,e,t);i.layers=this.layers,this.add(i);let a=new vs(xs,Ss,e,t);a.layers=this.layers,this.add(a);let o=new vs(xs,Ss,e,t);o.layers=this.layers,this.add(o);let s=new vs(xs,Ss,e,t);s.layers=this.layers,this.add(s);let c=new vs(xs,Ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ws=class extends vs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ts=`\\[\\]\\.:\\/`,Es=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ds=`[^\\[\\]\\.:\\/]`,Os=`[^`+Ts.replace(`\\.`,``)+`]`,ks=`((?:WC+[\\/:])*)`.replace(`WC`,Ds),As=`(WCOD+)?`.replace(`WCOD`,Os),js=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ds),Ms=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ds),Ns=RegExp(`^`+ks+As+js+Ms+`$`),Ps=[`material`,`materials`,`bones`,`map`],Fs=class{constructor(e,t,n){let r=n||Is.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Is=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Es,``)}static parseTrackName(e){let t=Ns.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ps.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Is.Composite=Fs,Is.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Is.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Is.prototype.GetterByBindingType=[Is.prototype._getValue_direct,Is.prototype._getValue_array,Is.prototype._getValue_arrayElement,Is.prototype._getValue_toArray],Is.prototype.SetterByBindingTypeAndVersioning=[[Is.prototype._setValue_direct,Is.prototype._setValue_direct_setNeedsUpdate,Is.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Is.prototype._setValue_array,Is.prototype._setValue_array_setNeedsUpdate,Is.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Is.prototype._setValue_arrayElement,Is.prototype._setValue_arrayElement_setNeedsUpdate,Is.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Is.prototype._setValue_fromArray,Is.prototype._setValue_fromArray_setNeedsUpdate,Is.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ls=new Wr,Rs=class{constructor(e,t,n=0,r=1/0){this.ray=new ja(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ti,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):W(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Ls.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ls),this}intersectObject(e,t=!0,n=[]){return Bs(e,this,n,t),n.sort(zs),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Bs(e[r],this,n,t);return n.sort(zs),n}};function zs(e,t){return e.distance-t.distance}function Bs(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Bs(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Vs(e,t,n,r){let i=Hs(r);switch(n){case Wt:return e*t;case Yt:case Xt:return e*t/i.components*i.byteLength;case Zt:case Qt:return e*t*2/i.components*i.byteLength;case Gt:return e*t*3/i.components*i.byteLength;case Kt:case $t:return e*t*4/i.components*i.byteLength;case en:case tn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case nn:case rn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case on:case cn:return Math.max(e,16)*Math.max(t,8)/4;case an:case sn:return Math.max(e,8)*Math.max(t,8)/2;case ln:case un:case fn:case pn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case dn:case mn:case hn:case gn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _n:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case vn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case yn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case bn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case xn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Sn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Cn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case wn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Tn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case En:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Dn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case On:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case kn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case An:case jn:case Mn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Nn:case Pn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Fn:case In:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Hs(e){switch(e){case jt:case Mt:return{byteLength:1,components:1};case Pt:case Nt:case Rt:return{byteLength:2,components:1};case zt:case Bt:return{byteLength:2,components:4};case It:case Ft:case Lt:return{byteLength:4,components:1};case Ht:case Ut:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Us(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ws(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Y={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new br(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new br(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},Gs={basic:{uniforms:jo([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:jo([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:jo([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:jo([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:jo([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new q(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:jo([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:jo([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:jo([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:jo([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:jo([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:jo([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:jo([Y.common,Y.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:jo([Y.lights,Y.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};Gs.physical={uniforms:jo([Gs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new br(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new br},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new br},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var Ks={r:0,b:0,g:0},qs=new Wr,Js=new K;Js.set(-1,0,0,0,1,0,0,0,1);function Ys(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Wa(new Eo(1,1,1),new Ro({name:`BackgroundCubeMaterial`,uniforms:Ao(Gs.backgroundCube.uniforms),vertexShader:Gs.backgroundCube.vertexShader,fragmentShader:Gs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(qs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Js),l.material.toneMapped=Or.getTransfer(i.colorSpace)!==Jn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Wa(new ko(2,2),new Ro({name:`BackgroundMaterial`,uniforms:Ao(Gs.background.uniforms),vertexShader:Gs.background.vertexShader,fragmentShader:Gs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Or.getTransfer(i.colorSpace)!==Jn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ks,Po(e)),n.buffers.color.setClear(Ks.r,Ks.g,Ks.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Xs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Zs(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Qs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(U(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function $s(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wa,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ec=class extends Vr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Eo(5,5,5),i=new Ro({name:`CubemapFromEquirect`,uniforms:Ao(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Wa(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ot),new Cs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},tc=256,nc=3,rc=20,ic=256,ac=16,oc=3,sc=new G,cc=new q,lc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cs(1,10,null),this._boxMesh=new Wa(new Eo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=sc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(cc));let h=new Cs(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tc,gr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?tc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=uc(e,!1,!1),n=Math.log2(e)-nc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=gc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fc(),this._integrationMaterial=pc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ac);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-oc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ic*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function uc(e,t,n){return new ec(e,{minFilter:At,generateMipmaps:t,type:Rt,colorSpace:Kn,depthBuffer:n})}function dc(e,t,n){return new Ro({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function fc(){return dc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ic}u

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
	`)}function pc(){return dc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ac}},`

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
	`)}function mc(){return dc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rc}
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
	`)}function hc(){return dc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function gc(){return dc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _c(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ec(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new lc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new lc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function vc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ar(`WebGLRenderer: `+e+` extension not supported.`),t}}}function yc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?sa:oa)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function bc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function xc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Sc(e,t,n){let r=new WeakMap,i=new zr;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Hr(h,p,m,u);g.type=Lt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new br(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Cc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var wc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Tc(e,t,n,r,i,a){let o=new Vr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ba;u.setAttribute(`position`,new ca([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ca([0,2,0,0,2,0],2));let d=new zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Wa(u,d),p=new ys(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Vr(t,n,{type:Rt,depthBuffer:!1,stencilBuffer:!1}),c=new Vr(t,n,{type:Rt,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Co(t,n),a===!0&&(l.format=Jt,l.type=Vt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Or.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=wc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Ec=new Rr,Dc=new Co(1,1),Oc=new wo(1),kc=new Hr,Ac=new Ur,jc=new xo,Mc=[],Nc=[],Pc=new Float32Array(16),Fc=new Float32Array(9),Ic=new Float32Array(4);function Lc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Mc[i];if(a===void 0&&(a=new Float32Array(i),Mc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Rc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function zc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Bc(e,t){let n=Nc[t];n===void 0&&(n=new Int32Array(t),Nc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Vc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Rc(n,t))return;e.uniform2fv(this.addr,t),zc(n,t)}}function Uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Rc(n,t))return;e.uniform3fv(this.addr,t),zc(n,t)}}function Wc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Rc(n,t))return;e.uniform4fv(this.addr,t),zc(n,t)}}function Gc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Rc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),zc(n,t)}else{if(Rc(n,r))return;Ic.set(r),e.uniformMatrix2fv(this.addr,!1,Ic),zc(n,r)}}function Kc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Rc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),zc(n,t)}else{if(Rc(n,r))return;Fc.set(r),e.uniformMatrix3fv(this.addr,!1,Fc),zc(n,r)}}function qc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Rc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),zc(n,t)}else{if(Rc(n,r))return;Pc.set(r),e.uniformMatrix4fv(this.addr,!1,Pc),zc(n,r)}}function Jc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Rc(n,t))return;e.uniform2iv(this.addr,t),zc(n,t)}}function Xc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Rc(n,t))return;e.uniform3iv(this.addr,t),zc(n,t)}}function Zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Rc(n,t))return;e.uniform4iv(this.addr,t),zc(n,t)}}function Qc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function $c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Rc(n,t))return;e.uniform2uiv(this.addr,t),zc(n,t)}}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Rc(n,t))return;e.uniform3uiv(this.addr,t),zc(n,t)}}function tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Rc(n,t))return;e.uniform4uiv(this.addr,t),zc(n,t)}}function nl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function rl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?nl(Dc):Ec,n.setTexture2D(t||a,i)}function il(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ac,i)}function al(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?nl(Oc):jc,n.setTextureCube(t||a,i)}function ol(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||kc,i)}function sl(e){switch(e){case 5126:return Vc;case 35664:return Hc;case 35665:return Uc;case 35666:return Wc;case 35674:return Gc;case 35675:return Kc;case 35676:return qc;case 5124:case 35670:return Jc;case 35667:case 35671:return Yc;case 35668:case 35672:return Xc;case 35669:case 35673:return Zc;case 5125:return Qc;case 36294:return $c;case 36295:return el;case 36296:return tl;case 35678:case 36198:case 36298:case 36306:case 35682:return rl;case 35679:case 36299:case 36307:return il;case 35680:case 36300:case 36308:case 36293:return al;case 36289:case 36303:case 36311:case 36292:return ol}}function cl(e,t){e.uniform1fv(this.addr,t)}function ll(e,t){let n=Lc(t,this.size,2);e.uniform2fv(this.addr,n)}function ul(e,t){let n=Lc(t,this.size,3);e.uniform3fv(this.addr,n)}function dl(e,t){let n=Lc(t,this.size,4);e.uniform4fv(this.addr,n)}function fl(e,t){let n=Lc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function pl(e,t){let n=Lc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ml(e,t){let n=Lc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function hl(e,t){e.uniform1iv(this.addr,t)}function gl(e,t){e.uniform2iv(this.addr,t)}function _l(e,t){e.uniform3iv(this.addr,t)}function vl(e,t){e.uniform4iv(this.addr,t)}function yl(e,t){e.uniform1uiv(this.addr,t)}function bl(e,t){e.uniform2uiv(this.addr,t)}function xl(e,t){e.uniform3uiv(this.addr,t)}function Sl(e,t){e.uniform4uiv(this.addr,t)}function Cl(e,t,n){let r=this.cache,i=t.length,a=Bc(n,i);Rc(r,a)||(e.uniform1iv(this.addr,a),zc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?nl(Dc):Ec;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function wl(e,t,n){let r=this.cache,i=t.length,a=Bc(n,i);Rc(r,a)||(e.uniform1iv(this.addr,a),zc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ac,a[e])}function Tl(e,t,n){let r=this.cache,i=t.length,a=Bc(n,i);Rc(r,a)||(e.uniform1iv(this.addr,a),zc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?nl(Oc):jc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function El(e,t,n){let r=this.cache,i=t.length,a=Bc(n,i);Rc(r,a)||(e.uniform1iv(this.addr,a),zc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||kc,a[e])}function Dl(e){switch(e){case 5126:return cl;case 35664:return ll;case 35665:return ul;case 35666:return dl;case 35674:return fl;case 35675:return pl;case 35676:return ml;case 5124:case 35670:return hl;case 35667:case 35671:return gl;case 35668:case 35672:return _l;case 35669:case 35673:return vl;case 5125:return yl;case 36294:return bl;case 36295:return xl;case 36296:return Sl;case 35678:case 36198:case 36298:case 36306:case 35682:return Cl;case 35679:case 36299:case 36307:return wl;case 35680:case 36300:case 36308:case 36293:return Tl;case 36289:case 36303:case 36311:case 36292:return El}}var Ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sl(t.type)}},kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dl(t.type)}},Al=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},jl=/(\w+)(\])?(\[|\.)?/g;function Ml(e,t){e.seq.push(t),e.map[t.id]=t}function Nl(e,t,n){let r=e.name,i=r.length;for(jl.lastIndex=0;;){let a=jl.exec(r),o=jl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ml(n,l===void 0?new Ol(s,e,t):new kl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Al(s),Ml(n,e)),n=e}}}var Pl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Nl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Fl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Il=37297,Ll=0;function Rl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var zl=new K;function Bl(e){Or._getMatrix(zl,Or.workingColorSpace,e);let t=`mat3( ${zl.elements.map(e=>e.toFixed(4))} )`;switch(Or.getTransfer(e)){case qn:return[t,`LinearTransferOETF`];case Jn:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Vl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Rl(e.getShaderSource(t),r)}return i}function Hl(e,t){let n=Bl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Ul={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Wl(e,t){let n=Ul[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Gl=new G;function Kl(){return Or.getLuminanceCoefficients(Gl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Gl.x.toFixed(4)}, ${Gl.y.toFixed(4)}, ${Gl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function ql(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Xl).join(`
`)}function Jl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Yl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Xl(e){return e!==``}function Zl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ql(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $l=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(e){return e.replace($l,tu)}function tu(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return eu(n)}var nu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ru(e){return e.replace(nu,iu)}function iu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function au(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ou={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function su(e){return ou[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var cu={302:`ENVMAP_MODE_REFRACTION`};function lu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:cu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var uu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function du(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:uu[e.combine]||`ENVMAP_BLENDING_NONE`}function fu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=su(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=lu(n),d=du(n),f=ql(n),p=Jl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Xl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Xl).join(`
`),g.length>0&&(g+=`
`)):(h=[au(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Xl).join(`
`),g=[au(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:Wl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,Hl(`linearToOutputTexel`,n.outputColorSpace),Kl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Xl).join(`
`)),o=eu(o),o=Zl(o,n),o=Ql(o,n),s=eu(s),s=Zl(s,n),s=Ql(s,n),o=ru(o),s=ru(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Fl(i,i.VERTEX_SHADER,v),x=Fl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Vl(i,b,`vertex`),n=Vl(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Pl(i,m),w=Yl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Il)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ll++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var pu=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hu(e),t.set(e,n)),n}},hu=class{constructor(e){this.id=pu++,this.code=e,this.usedTimes=0}};function gu(e){return e===1030||e===37490||e===36285}function _u(e,t,n,r,i,a){let o=new ti,s=new mu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Gs[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,N=!!i.map,P=!!i.matcap,F=!!b,te=F&&b.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,I=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,L=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=le&&!!i.anisotropyMap,_e=ue&&!!i.clearcoatMap,ve=ue&&!!i.clearcoatNormalMap,ye=ue&&!!i.clearcoatRoughnessMap,be=de&&!!i.diffuseRoughnessMap,R=L&&!!i.iridescenceMap,xe=L&&!!i.iridescenceThicknessMap,Se=me&&!!i.sheenColorMap,z=me&&!!i.sheenRoughnessMap,B=!!i.specularMap,Ce=!!i.specularColorMap,V=!!i.specularIntensityMap,H=he&&!!i.transmissionMap,we=he&&!!i.thicknessMap,Te=!!i.gradientMap,Ee=!!i.alphaMap,De=i.alphaTest>0,Oe=!!i.alphaHash,ke=!!i.extensions,Ae=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ae=e.toneMapping);let je=te?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Me={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Or.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:P,envMap:F,envMapMode:F&&b.mapping,envMapPMREM:te,envMapMaxLod:te?je.length-1:null,envMapSize:te?je[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&gu(i.normalMap.format),metalnessMap:I,roughnessMap:ce,anisotropy:le,anisotropyMap:ge,clearcoat:ue,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:de,diffuseRoughnessMap:be,dispersion:fe,retroreflection:pe,iridescence:L,iridescenceMap:R,iridescenceThicknessMap:xe,sheen:me,sheenColorMap:Se,sheenRoughnessMap:z,specularMap:B,specularColorMap:Ce,specularIntensityMap:V,transmission:he,transmissionMap:H,thicknessMap:we,gradientMap:Te,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ee,alphaTest:De,alphaHash:Oe,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:I&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:R&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:z&&p(i.sheenRoughnessMap.channel),specularMapUv:B&&p(i.specularMap.channel),specularColorMapUv:Ce&&p(i.specularColorMap.channel),specularIntensityMapUv:V&&p(i.specularIntensityMap.channel),transmissionMapUv:H&&p(i.transmissionMap.channel),thicknessMapUv:we&&p(i.thicknessMap.channel),alphaMapUv:Ee&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ae||le),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(N||Ee),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ae,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&Or.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&Or.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ke&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ke&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Gs[t];n=Fo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new fu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function vu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function yu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function bu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||yu),r.length>1&&r.sort(t||bu),i.length>1&&i.sort(t||bu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Su(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new xu,e.set(t,[i])):n>=r.length?(i=new xu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Cu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new q};break;case`SpotLight`:n={position:new G,direction:new G,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function wu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new br};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new br,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Tu=0;function Eu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Du(e){let t=new Cu,n=wu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new Wr,o=new Wr;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Eu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Tu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Ou(e){let t=new Du(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function ku(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ou(e),t.set(n,[a])):r>=i.length?(a=new Ou(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Au=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ju=`uniform sampler2D shadow_pass;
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
}`,Mu=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Nu=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Pu=new Wr,Fu=new G,Iu=new G;function Lu(e,t,n){let r=new oo,i=new br,a=new br,o=new zr,s=new Vo,c=new Ho,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Ro({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new br},radius:{value:4}},vertexShader:Au,fragmentShader:ju}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ba;m.setAttribute(`position`,new aa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Wa(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){U(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Vr(i.x,i.y,{format:Zt,type:Rt,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Co(i.x,i.y,Lt),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=qt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Tt,d.map.depthTexture.magFilter=Tt}else l.isPointLight?(d.map=new ec(i.x),d.map.depthTexture=new wo(i.x,It)):(d.map=new Vr(i.x,i.y),d.map.depthTexture=new Co(i.x,i.y,It)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=qt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Ot,d.map.depthTexture.magFilter=Ot):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Tt,d.map.depthTexture.magFilter=Tt);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Fu.setFromMatrixPosition(l.matrixWorld),e.position.copy(Fu),Iu.copy(e.position),Iu.add(Mu[t]),e.up.copy(Nu[t]),e.lookAt(Iu),e.updateMatrixWorld(),n.makeTranslation(-Fu.x,-Fu.y,-Fu.z),Pu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Pu,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Vr(i.x,i.y,{format:Zt,type:Rt}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ru(e,t){function n(){let t=!1,n=new zr,r=null,i=new zr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=sr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),M=N>=1);let F=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new zr().fromArray(ne),ae=new zr().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),I(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),I(e.CULL_FACE),L(0);function I(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ce(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function L(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ce(e.BLEND),g=!1);else if(g===!1&&(I(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(fe[n],fe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function me(t,n){t.side===2?ce(e.CULL_FACE):I(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?L(0):L(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ge(t){t===0?ce(e.CULL_FACE):(I(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function _e(t){t!==k&&(M&&e.lineWidth(t),k=t)}function ve(t,n,r){t?(I(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function ye(t){t?I(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+ee-1),F!==t&&(e.activeTexture(t),F=t)}function R(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+ee-1:F);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function xe(){let t=te[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Se(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function z(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function B(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ce(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function V(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function H(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function we(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Te(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ee(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function De(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Oe(t){return d[t]===void 0?e.getParameter(t):d[t]}function ke(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ae(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function je(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function Me(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ne(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,te={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:I,disable:ce,bindFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:L,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:ye,activeTexture:be,bindTexture:R,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:z,texImage2D:Ee,texImage3D:De,pixelStorei:ke,getParameter:Oe,updateUBOMapping:Me,uniformBlockBinding:Ne,texStorage2D:we,texStorage3D:Te,texSubImage2D:B,texSubImage3D:Ce,compressedTexSubImage2D:V,compressedTexSubImage3D:H,scissor:Ae,viewport:je,reset:Pe}}function zu(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new br,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):er(`canvas`)}function v(e,t,n){let r=1,i=ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?qn:Or.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let N=0;function P(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function F(t,i){let a=r.get(t);if(t.isVideoTexture&&ge(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ne={[St]:e.REPEAT,[Ct]:e.CLAMP_TO_EDGE,[wt]:e.MIRRORED_REPEAT},re={[Tt]:e.NEAREST,[Et]:e.NEAREST_MIPMAP_NEAREST,[Dt]:e.NEAREST_MIPMAP_LINEAR,[Ot]:e.LINEAR,[kt]:e.LINEAR_MIPMAP_NEAREST,[At]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&U(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=P(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function I(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Or.getPrimaries(Or.workingColorSpace),r=o.colorSpace===``?null:Or.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=_e(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Jt,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&I(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Vs(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Vs(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=ve(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=ve(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Or.getPrimaries(Or.workingColorSpace),r=o.colorSpace===``?null:Or.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=_e(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);ae(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Jt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ve(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,me(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;he(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);he(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):F(i.depthTexture,0);let u=c.__webglTexture,d=me(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let L=[];function me(e){return Math.min(i.maxSamples,e.samples)}function he(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ge(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Or.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=N;return e>=i.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=F,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&he(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=me(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),de(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),ue(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(he(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(L.length=0,L.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&L.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,L))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=he,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Bu(e,t){function n(n,r=``){let i,a=Or.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Vu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hu=`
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

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new To(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ro({vertexShader:Vu,fragmentShader:Hu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wa(new ko(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wu=class extends cr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Uu,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new br,C=null,w=null,T=new vs;T.viewport=new zr;let E=new vs;E.viewport=new zr;let D=[T,E],O=new ws,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new bi,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new bi,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new bi,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Jt:qt,a=_.stencil?Vt:It);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Vr(d.textureWidth,d.textureHeight,{format:Kt,type:jt,depthTexture:new Co(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Vr(f.framebufferWidth,f.framebufferHeight,{format:Kt,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;N(O,i);for(let e=0;e<a.length;e++)N(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),P(e,O,i)};function P(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=dr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null;function te(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new vs,o.layers.enable(n),o.viewport=new zr,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new To,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ne=new Us;ne.setAnimationLoop(te),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},Gu=new Wr,Ku=new K;Ku.set(-1,0,0,0,1,0,0,0,1);function qu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Po(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Gu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ku),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ju(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Yu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xu=null;function Zu(){return Xu===null&&(Xu=new qa(Yu,16,16,Zt,Rt),Xu.name=`DFG_LUT`,Xu.minFilter=Ot,Xu.magFilter=Ot,Xu.wrapS=Ct,Xu.wrapT=Ct,Xu.generateMipmaps=!1,Xu.needsUpdate=!0),Xu}var Qu=class{constructor(e={}){let{canvas:t=tr(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=jt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([$t,Qt,Xt]),g=new Set([jt,It,Pt,Vt,zt,Bt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Gn;let j=0,ee=0,M=null,N=-1,P=null,F=new zr,te=new zr,ne=null,re=new q(0),ie=0,ae=t.width,oe=t.height,se=1,I=null,ce=null,le=new zr(0,0,ae,oe),ue=new zr(0,0,ae,oe),de=!1,fe=new oo,pe=new co,L=!1,me=!1,he=new Wr,ge=new G,_e=new zr,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function be(){return M===null?se:1}let R=n;function xe(e,n){return t.getContext(e,n)}let Se,z,B,Ce,V,H,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Ue,!1),t.addEventListener(`webglcontextrestored`,We,!1),t.addEventListener(`webglcontextcreationerror`,Ge,!1),R===null){let t=`webgl2`;if(R=xe(t,e),R===null)throw xe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ve()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ue,!1),t.removeEventListener(`webglcontextrestored`,We,!1),t.removeEventListener(`webglcontextcreationerror`,Ge,!1),W(`WebGLRenderer: `+e.message),e}function Ve(){Se=new vc(R),Se.init(),Re=new Bu(R,Se),z=new Qs(R,Se,e,Re),B=new Ru(R,Se),z.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),Ce=new xc(R),V=new vu,H=new zu(R,Se,B,V,z,Re,Ce),we=new _c(T),Te=new Ws(R),ze=new Xs(R,Te),Ee=new yc(R,Te,Ce,ze),De=new Cc(R,Ee,Te,ze,Ce),Fe=new Sc(R,z,H),Me=new $s(V),Oe=new _u(T,we,Se,z,ze,Me),ke=new qu(T,V),Ae=new Su,je=new ku(Se),Pe=new Ys(T,we,B,De,p,s),Ne=new Lu(T,De,z),Be=new Ju(R,Ce,z,B),Ie=new Zs(R,Se,Ce),Le=new bc(R,Se,Ce),Ce.programs=Oe.programs,T.capabilities=z,T.extensions=Se,T.properties=V,T.renderLists=Ae,T.shadowMap=Ne,T.state=B,T.info=Ce}m!==1009&&(w=new Tc(m,t.width,t.height,o,r,i));let He=new Wu(T,R);this.xr=He,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(e){e!==void 0&&(se=e,this.setSize(ae,oe,!1))},this.getSize=function(e){return e.set(ae,oe)},this.setSize=function(e,n,r=!0){He.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,oe=n,t.width=Math.floor(e*se),t.height=Math.floor(n*se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*se,oe*se).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,oe=n,se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),B.viewport(F.copy(le).multiplyScalar(be()).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),B.scissor(te.copy(ue).multiplyScalar(be()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){B.setScissorTest(de=e)},this.setOpaqueSort=function(e){I=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Pe.getClearColor(),r=Pe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ue,!1),t.removeEventListener(`webglcontextrestored`,We,!1),t.removeEventListener(`webglcontextcreationerror`,Ge,!1),Pe.dispose(),Ae.dispose(),je.dispose(),H.dispose(),V.dispose(),we.dispose(),De.dispose(),Ee.dispose(),ze.dispose(),Be.dispose(),Oe.dispose(),He.dispose(),He.removeEventListener(`sessionstart`,Qe),He.removeEventListener(`sessionend`,$e),et.stop()};function Ue(e){e.preventDefault(),rr(`WebGLRenderer: Context Lost.`),E=!0}function We(){rr(`WebGLRenderer: Context Restored.`),E=!1;let e=Ce.autoReset,t=Ne.enabled,n=Ne.autoUpdate,r=Ne.needsUpdate,i=Ne.type;Ve(),Ce.autoReset=e,Ne.enabled=t,Ne.autoUpdate=n,Ne.needsUpdate=r,Ne.type=i}function Ge(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ke(e){let t=e.target;t.removeEventListener(`dispose`,Ke),qe(t)}function qe(e){Je(e),V.remove(e)}function Je(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){Oe.releaseProgram(e)}),e.isShaderMaterial&&Oe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ve);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=dt(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ee.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ze.setup(i,r,s,n,c);let h,g=Ie;if(c!==null&&(h=Te.get(c),g=Le,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*be()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*be()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Se.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Te.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ye(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),L===!0&&Me.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,st(e,t,r),e.side=0,e.needsUpdate=!0,st(e,t,r),e.side=2):st(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=je.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),me=this.localClippingEnabled,L=Me.init(this.clippingPlanes,me),L===!0&&Me.setGlobalState(this.clippingPlanes,t),D!==null&&Ne.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ye(o,n,t,e),r.add(o)}else Ye(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Se.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Xe=null;function Ze(e){Xe&&Xe(e)}function Qe(){et.stop()}function $e(){et.start()}let et=new Us;et.setAnimationLoop(Ze),typeof self<`u`&&et.setContext(self),this.setAnimationLoop=function(e){Xe=e,He.setAnimationLoop(e),e===null?et.stop():et.start()},He.addEventListener(`sessionstart`,Qe),He.addEventListener(`sessionend`,$e),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=He.enabled===!0&&He.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),He.enabled===!0&&He.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(He.cameraAutoUpdate===!0&&He.updateCamera(t),t=He.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=je.get(e,C.length),x.init(t),x.state.textureUnits=H.getTextureUnits(),C.push(x),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):fe.setFromProjectionMatrix(he,Zn,t.reversedDepth),me=this.localClippingEnabled,L=Me.init(this.clippingPlanes,me),b=Ae.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,He.enabled===!0&&He.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&tt(e,t,-1/0,T.sortObjects)}tt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(I,ce),ye=He.enabled===!1||He.isPresenting===!1||He.hasDepthSensing()===!1,ye&&Pe.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),L===!0&&Me.beginShadows();let i=x.state.shadowsArray;if(Ne.render(i,e,t),L===!0&&Me.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)rt(n,r,e,i[t]);ye&&Pe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];nt(b,e,n,n.viewport)}}else r.length>0&&rt(n,r,e,t),ye&&Pe.render(e),nt(b,e,t)}M!==null&&ee===0&&(H.updateMultisampleRenderTarget(M),H.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ze.resetDefaultState(),N=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],H.setTextureUnits(x.state.textureUnits),L===!0&&Me.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function tt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(he);let i=De.update(e),a=e.material;a.visible&&b.push(e,i,a,n,_e.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=De.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),_e.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(he)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,_e.z,s,t)}}else a.visible&&b.push(e,i,a,n,_e.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)tt(i[e],t,n,r)}function nt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),L===!0&&Me.setGlobalState(T.clippingPlanes,n),r&&B.viewport(F.copy(r)),i.length>0&&it(i,t,n),a.length>0&&it(a,t,n),o.length>0&&it(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function rt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Se.has(`EXT_color_buffer_half_float`)||Se.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Vr(1,1,{generateMipmaps:!0,type:e?Rt:jt,minFilter:At,samples:Math.max(4,z.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Or.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||F;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),ie=T.getClearAlpha(),ie<1&&T.setClearColor(0xffffff,.5),T.clear(),ye&&Pe.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),L===!0&&Me.setGlobalState(T.clippingPlanes,r),it(e,n,r),H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a),Se.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,at(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function it(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&at(o,t,n,s,l,c)}}function at(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ot(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function st(e,t,n){t.isScene!==!0&&(t=ve);let r=V.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Oe.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Oe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=we.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ke),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ut(e,s),d}else s.uniforms=Oe.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Oe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Me.uniform),ut(e,s),r.needsLights=pt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ot(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ct(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=st(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function lt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Pl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ut(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function dt(e,t,n,r,i){t.isScene!==!0&&(t=ve),H.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Or.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=we.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),b=x.state.lights;if(L===!0&&(me===!0||e!==P)){let t=e===P&&r.id===N;Me.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Me.numPlanes||v.numIntersection!==Me.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ot(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?ct(r,t,i,s,h):st(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(B.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==N&&(N=r.id,O=!0),E||P!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,ge.setFromMatrixPosition(e.matrixWorld)),z.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,H),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,H),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,H),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,H)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,H))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,H),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,H),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,H));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Fe.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Zu()),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&ft(j,k),a&&r.fog===!0&&ke.refreshFogUniforms(j,a),ke.refreshMaterialUniforms(j,r,se,oe,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Pl.upload(R,lt(v),j,H)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Pl.upload(R,lt(v),j,H),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Be.update(n,w),Be.bind(n,w)}}return w}function ft(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function pt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest,B.viewport(F),B.scissor(te),B.setScissorTest(ne),N=-1;return}if(o.__webglFramebuffer===void 0)H.setupRenderTarget(e);else if(o.__hasExternalTextures)H.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);H.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&H.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest}else F.copy(le).multiplyScalar(se).floor(),te.copy(ue).multiplyScalar(se).floor(),ne=de;if(n!==0&&(r=O),B.bindFramebuffer(R.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(F),B.scissor(te),B.setScissorTest(ne),i){let r=V.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}N=-1};function mt(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=z.textureFormatReadable(e.format),t.__typeReadable=z.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){B.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=mt(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,Re.convert(c),Re.convert(l),a)}finally{let e=M===null?null:V.get(M).__webglFramebuffer;B.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=mt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,Re.convert(l),Re.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=M===null?null:V.get(M).__webglFramebuffer;B.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await or(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;H.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Re.convert(t.format),_=Re.convert(t.type),v;t.isData3DTexture?(H.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(H.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(H.setTexture2D(t,0),v=R.TEXTURE_2D),B.activeTexture(R.TEXTURE0),B.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(R.UNPACK_ROW_LENGTH),b=B.getParameter(R.UNPACK_IMAGE_HEIGHT),x=B.getParameter(R.UNPACK_SKIP_PIXELS),S=B.getParameter(R.UNPACK_SKIP_ROWS),C=B.getParameter(R.UNPACK_SKIP_IMAGES);B.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(R.UNPACK_SKIP_PIXELS,l),B.pixelStorei(R.UNPACK_SKIP_ROWS,u),B.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);B.bindFramebuffer(R.READ_FRAMEBUFFER,null),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(R.READ_FRAMEBUFFER,k),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);B.bindFramebuffer(R.READ_FRAMEBUFFER,null),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(R.UNPACK_ROW_LENGTH,y),B.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(R.UNPACK_SKIP_PIXELS,x),B.pixelStorei(R.UNPACK_SKIP_ROWS,S),B.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&H.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?H.setTextureCube(e,0):e.isData3DTexture?H.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?H.setTexture2DArray(e,0):H.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,B.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Or._getDrawingBufferColorSpace(e),t.unpackColorSpace=Or._getUnpackColorSpace()}},$u=.08,ed=.01,td=.1,nd=.4,rd=.16;function id(e,t,n){let r=0,i=e;for(let e of t)e.to<=n?r=Math.max(r,e.to):e.from>=n&&(i=Math.min(i,e.from));return{u0:r,u1:i}}function ad(e,t,n,r,i,a=0,o=_t){let s=(r,i,a,o)=>{let s=Math.max(e.u0,r),c=Math.min(e.u1,i),l=Math.max(td,a),u=Math.min(t-.01,o);return c-s<.05||u-l<.04?null:{x:(s+c)/2-n.u,y:(l+u)/2-n.v,w:c-s,h:u-l}},c=n.v+i/2,l=n.v-i/2-a;return{pool:o.down===null?s(n.u-r/2-o.side,n.u+r/2+o.side,c-.1,c+o.up):s(n.u-r/2-a-o.side,n.u+r/2+a+o.side,l-o.down,c+a+o.up),shadow:s(n.u-r/2-a,n.u+r/2+a,l-$u,l+ed)}}function od(e){if(e>=1)return 0;let t=Math.max(0,e);return Math.exp(-4*t*t)*(1-t*t*t*t)}function sd(e,t){let n=(e,t,n)=>e+(t-e)*n,r=Math.min(1,Math.max(0,t)),i=r<.35?n(1,.5,r/.35):n(.5,0,(r-.35)/.65),a=Math.min(e,1-e);return i*(a>=.12?1:Math.max(0,a)/.12)}function cd(e,t,n=[255,255,255]){let r=new Uint8Array(e*e*4);for(let i=0;i<e;i++){let a=1-(i+.5)/e;for(let o=0;o<e;o++){let s=(i*e+o)*4;r[s]=n[0],r[s+1]=n[1],r[s+2]=n[2],r[s+3]=Math.round(255*Math.min(1,Math.max(0,t((o+.5)/e,a))))}}let i=new qa(r,e,e,Kt,jt);return i.colorSpace=Gn,i.magFilter=Ot,i.minFilter=Ot,i.generateMipmaps=!1,i.wrapS=i.wrapT=Ct,i.needsUpdate=!0,i}function ld(){return cd(128,(e,t)=>od(Math.hypot(e-.5,t-.5)*2))}function ud(){return cd(128,(e,t)=>sd(e,t),[0,0,0])}var dd=class{geometry=new ko(1,1);poolTex=ld();shadowTex=ud();poolMat=new Ma({map:this.poolTex,transparent:!0,opacity:nd,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});shadowMat=new Ma({map:this.shadowTex,transparent:!0,opacity:rd,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});setLook(e){this.poolMat.opacity=e.poolPeak,this.poolMat.color.set(e.poolColor),this.shadowMat.opacity=e.shadowPeak}mesh(e){let t=new Wa(this.geometry,e===`pool`?this.poolMat:this.shadowMat);return t.userData.shared=!0,t.raycast=()=>{},t}dispose(){this.geometry.dispose(),this.poolMat.dispose(),this.shadowMat.dispose(),this.poolTex.dispose(),this.shadowTex.dispose()}};function fd(e,t){if(typeof document>`u`)return null;let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`,{alpha:!1});return r?{canvas:n,g:r}:null}function pd(e,t){if(!e)return null;let n=new So(e.canvas);return n.colorSpace=Gn,n.wrapS=n.wrapT=St,n.anisotropy=t,n}function md(e){if(!e)return;let t=e.image;e.dispose(),t&&typeof t.width==`number`&&(t.width=0,t.height=0)}function hd(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function gd(e,t,n,r,i,a){let o=e.createRadialGradient(t,n,0,t,n,r);o.addColorStop(0,`rgba(${i},${a.toFixed(3)})`),o.addColorStop(1,`rgba(${i},0)`),e.fillStyle=o,e.fillRect(t-r,n-r,r*2,r*2)}function _d(e,t,n,r,i,a,o){for(let s of[-t,0,t])for(let c of[-t,0,t]){let l=n+s,u=r+c;l+i<0||l-i>t||u+i<0||u-i>t||gd(e,l,u,i,a,o)}}function vd(e,t,n,r,i,a){e.fillStyle=`rgba(${i},${a})`;for(let i=0;i<r;i++)e.fillRect(Math.floor(n()*t),Math.floor(n()*t),1,1)}function yd(e){return e===`wood`?2:e===`concrete`?3:2.4}function bd(e){return e===`marble`?.2:e===`wood`?.05:.12}function xd(e){e.fillStyle=`#a58a5c`,e.fillRect(0,0,256,256);for(let t=0;t<8;t++){e.fillStyle=`hsl(30, 38%, ${52+t*37%9}%)`,e.fillRect(0,t*32,256,32),e.strokeStyle=`rgba(90, 55, 25, 0.18)`,e.lineWidth=1;for(let n=0;n<6;n++){let r=t*32+(n*5+t*3)%32+.5;e.beginPath(),e.moveTo(0,r),e.lineTo(256,r),e.stroke()}e.fillStyle=`rgba(60, 35, 15, 0.45)`,e.fillRect(0,t*32,256,1.5),e.fillRect(t*97%256,t*32,1.5,32)}}function Sd(e){let t=1024,n=hd(7101);e.fillStyle=`#ece8e0`,e.fillRect(0,0,t,t);let r=(t,i,a,o,s,c)=>{for(let l=0;l<o;l++){let u=(l+.5)/o,d=Math.sin(Math.PI*u);a+=(n()-.5)*.7;let f=7+n()*9,p=t+Math.cos(a)*f,m=i+Math.sin(a)*f,h=s*(.45+.9*n())*(.4+.6*d),g=c*d*(.6+.6*n());e.lineCap=`round`,e.strokeStyle=`rgba(118,112,106,${(g*.3).toFixed(3)})`,e.lineWidth=h*4,e.beginPath(),e.moveTo(t,i),e.lineTo(p,m),e.stroke(),e.strokeStyle=`rgba(108,102,96,${g.toFixed(3)})`,e.lineWidth=h,e.beginPath(),e.moveTo(t,i),e.lineTo(p,m),e.stroke(),o>10&&l>3&&l<o-3&&n()<.12&&r(t,i,a+(n()<.5?-1:1)*(.5+n()*.5),4+Math.floor(n()*4),s*.6,c*.8),t=p,i=m}};for(let t=0;t<4;t++)for(let i=0;i<4;i++){let a=i*256,o=t*256;e.save(),e.beginPath(),e.rect(a,o,256,256),e.clip(),e.fillStyle=`hsl(40, 24%, ${(90.5+n()*3).toFixed(1)}%)`,e.fillRect(a,o,256,256);for(let t=0;t<3;t++)gd(e,a+n()*256,o+n()*256,60+n()*80,n()<.5?`125,116,106`:`255,252,246`,.04+n()*.03);let s=Math.floor(n()*4),c=Math.PI*(.2+n()*.25)*(n()<.5?1:-1)+Math.PI/2;for(let e=0;e<s;e++){let e=16+Math.floor(n()*18);r(a+n()*256,o-4+n()*256*.5,c+(n()-.5)*.3,e,.9+n()*1.1,.12+n()*.07)}e.restore(),e.fillStyle=`rgba(128,120,110,0.5)`,e.fillRect(a,o,256,1),e.fillRect(a,o,1,256)}}function Cd(e){let t=1024,n=hd(7202);e.fillStyle=`#4d4a47`,e.fillRect(0,0,t,t);for(let r=0;r<4;r++)for(let i=0;i<4;i++){let a=i*256,o=r*256;e.save(),e.beginPath(),e.rect(a,o,256,256),e.clip(),e.fillStyle=`hsl(30, 4%, ${(28+n()*3.5).toFixed(1)}%)`,e.fillRect(a,o,256,256);for(let t=0;t<3;t++)gd(e,a+n()*256,o+n()*256,60+n()*70,`210,204,196`,.045);for(let t=0;t<2;t++)gd(e,a+n()*256,o+n()*256,50+n()*60,`10,10,10`,.07);vd(e,t,n,90,`255,255,255`,.05),vd(e,t,n,90,`0,0,0`,.1),e.restore(),e.fillStyle=`rgba(12,11,10,0.65)`,e.fillRect(a,o,256,2),e.fillRect(a,o,2,256),e.fillStyle=`rgba(255,255,255,0.05)`,e.fillRect(a,o+2,256,1),e.fillRect(a+2,o,1,256)}}function wd(e){let t=1024,n=hd(7303);e.fillStyle=`#aaa8a3`,e.fillRect(0,0,t,t);for(let r=0;r<46;r++){let r=n()<.5;_d(e,t,n()*t,n()*t,80+n()*140,r?`236,234,228`:`90,88,84`,.04+n()*.05)}vd(e,t,n,260,`0,0,0`,.05),vd(e,t,n,260,`255,255,255`,.05),e.fillStyle=`rgba(70,68,64,0.4)`;for(let n of[0,t/2])e.fillRect(n,0,2,t),e.fillRect(0,n,t,2)}function Td(e,t,n){let r=e===`wood`?256:1024,i=t??r,a=i/(n??r),o=fd(i,i);return o?(a!==1&&o.g.scale(a,a),{wood:xd,marble:Sd,stone:Cd,concrete:wd}[e](o.g),o):null}function Ed(e,t,n){return Td(e,t,n)?.canvas??null}function Dd(e){return{wood:`#9e7a52`,marble:`#e2ded6`,stone:`#4a4744`,concrete:`#a09e99`}[e]}function Od(e,t=4){return pd(Td(e),t)}var kd=2.4;function Ad(e){let t=hd(7404);e.fillStyle=`#f6f5f2`,e.fillRect(0,0,512,512);for(let n=0;n<26;n++)_d(e,512,t()*512,t()*512,40+t()*80,`110,106,100`,.03+t()*.04);e.strokeStyle=`rgba(90,86,80,0.03)`,e.lineWidth=1;for(let n=0;n<14;n++){let n=t()*512;e.beginPath(),e.moveTo(0,n),e.lineTo(512,n+(t()-.5)*6),e.stroke()}vd(e,512,t,160,`0,0,0`,.06),e.fillStyle=`rgba(70,66,60,0.35)`,e.fillRect(0,0,2,512),e.fillRect(256,0,2,512),e.fillRect(0,0,512,2);for(let t=0;t<4;t++)for(let n=0;n<4;n++){let r=64+t*128,i=64+n*128;e.beginPath(),e.arc(r,i,6.5,0,Math.PI*2),e.fillStyle=`rgba(60,56,52,0.32)`,e.fill(),e.beginPath(),e.arc(r,i,8.5,0,Math.PI*2),e.strokeStyle=`rgba(255,255,255,0.35)`,e.lineWidth=1.5,e.stroke()}}function jd(e,t=512){if(e!==`concrete`)return null;let n=fd(t,t);return n&&(t!==512&&n.g.scale(t/512,t/512),Ad(n.g)),n}function Md(e,t){return jd(e,t)?.canvas??null}function Nd(e,t=4){return e===`concrete`?pd(jd(e),t):null}function Pd(){return ld()}function X(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}function Z(e,t,n){let r=X(`button`,e,t);return r.type=`button`,r.addEventListener(`click`,n),r}function Fd(e,t){let n=X(`header`,`page-head`),r=X(`span`,`page-orn`);return r.setAttribute(`aria-hidden`,`true`),n.append(Z(`btn link back page-back`,`← もどる`,t),X(`h1`,`title page-title`,e),r),n}function Id(){return document.getElementById(`ui`)}var Ld=0;function Q(e){let t=Id(),n=t.querySelector(`:scope > .toast`);n||(n=X(`div`,`toast`),n.setAttribute(`role`,`status`),t.appendChild(n)),n.textContent=e,n.classList.add(`show`),clearTimeout(Ld),Ld=window.setTimeout(()=>n.classList.remove(`show`),2500)}function Rd(e,t=()=>performance.now()){let n=t(),r=!1;e.addEventListener(`pointerdown`,()=>{r=!0},!0),e.addEventListener(`click`,e=>{!r&&(e.detail>0||t()-n<350)&&(e.stopPropagation(),e.preventDefault())},!0)}function zd(e,t){let n=!1,r=!1,i=new Set;e.addEventListener(`pointerdown`,t=>{i.add(t.pointerId),i.size>1&&(r=!0),n=t.target===e});let a=(a,o)=>{i.delete(a.pointerId);let s=o&&n&&!r&&a.target===e;n=!1,i.size===0&&(r=!1),s&&t()};e.addEventListener(`pointerup`,e=>a(e,!0)),e.addEventListener(`pointercancel`,e=>a(e,!1))}function Bd(e=document){let t=e=>{e.preventDefault()},n=e=>{e.touches.length>1&&e.preventDefault()},r={passive:!1},i=[`gesturestart`,`gesturechange`,`gestureend`];for(let n of i)e.addEventListener(n,t,r);return e.addEventListener(`touchmove`,n,r),()=>{for(let n of i)e.removeEventListener(n,t);e.removeEventListener(`touchmove`,n)}}var Vd=128,Hd=new Map;function Ud(e,t,n){let r=Hd.get(e);if(r)return r;try{let r=t();if(!r)return null;let i=document.createElement(`canvas`);i.width=i.height=Vd;let a=i.getContext(`2d`);if(!a)return null;a.fillStyle=n,a.fillRect(0,0,Vd,Vd),a.globalCompositeOperation=`multiply`,a.drawImage(r,0,0);let o=i.toDataURL();return Hd.set(e,o),o}catch{return null}}function Wd(e){return{image:Ud(`f:`+e,()=>Ed(e,Vd,e===`wood`?256:512),xt(e))??void 0,color:`#c9c3b8`}}function Gd(e){let t=bt(e).wall;return e===`concrete`?{image:Ud(`w:`+e,()=>Md(e,Vd),t)??void 0,color:t}:{color:t}}function Kd(e,t,n){let r=X(`button`,`swatch`);r.type=`button`;let i=X(`span`,`swatch-img`);return i.style.backgroundColor=t.color,t.image&&(i.style.backgroundImage=`url(${t.image})`),r.append(i,X(`span`,`swatch-label`,e)),r.addEventListener(`click`,n),r}function qd(e,t){let n=gt({theme:e}),r={},i={},a=X(`div`,`swatch-row`),o=X(`div`,`swatch-row`);for(let e of ft)r[e]=Kd(mt[e],Wd(e),()=>u({...n,floor:e})),a.appendChild(r[e]);for(let e of pt)i[e]=Kd(ht[e],Gd(e),()=>u({...n,wall:e})),o.appendChild(i[e]);let s=X(`div`,`interior`),c=(e,t)=>{let n=X(`div`,`interior-group`);return n.append(X(`div`,`interior-title`,e),t),n};s.append(c(`床`,a),c(`壁`,o));function l(){for(let e of ft)r[e].setAttribute(`aria-pressed`,String(n.floor===e));for(let e of pt)i[e].setAttribute(`aria-pressed`,String(n.wall===e))}function u(e){(e.floor!==n.floor||e.wall!==n.wall)&&(n=e,l(),t(e))}return l(),{el:s,set(e){n=gt({theme:e}),l()}}}function Jd(e){let t=!1,n=X(`div`,`sheet-backdrop light`),r=X(`div`,`sheet interior-sheet`);r.setAttribute(`role`,`dialog`),r.setAttribute(`aria-label`,`内装を選ぶ`);let i=X(`div`,`sheet-head`);i.append(X(`span`,`sheet-title`,`内装`),Z(`chip sheet-close`,`閉じる`,()=>d()));let a=X(`div`,`sign-row`),o=X(`div`,`seg sign-toggle`);o.setAttribute(`role`,`group`),o.setAttribute(`aria-label`,`館名サイン`);let s={on:Z(`seg-item`,`表示`,()=>u(!0)),off:Z(`seg-item`,`非表示`,()=>u(!1))};o.append(s.on,s.off),a.append(X(`span`,`interior-title`,`館名サイン`),o);let c=e.sign;function l(){s.on.setAttribute(`aria-pressed`,String(c)),s.off.setAttribute(`aria-pressed`,String(!c))}function u(t){t!==c&&(c=t,l(),e.onSign(t))}l(),r.append(i,qd(e.theme,e.onChange).el,a),n.appendChild(r),Rd(n),zd(n,()=>d()),Id().appendChild(n);function d(){t||(t=!0,n.remove(),e.onClose?.())}return{close:d}}function Yd(e){let n=!1,r=[],i=e.museum.placements.filter(t=>e.images.has(t.imageId)),a=(t(e.museum).cover??[]).filter(e=>i.some(t=>t.id===e)),o=new Map,s=X(`div`,`sheet-backdrop`),c=X(`div`,`sheet cover-sheet`);c.setAttribute(`role`,`dialog`),c.setAttribute(`aria-label`,`表紙を選ぶ`);let l=X(`div`,`sheet-head`);if(l.append(X(`span`,`sheet-title`,i.length>0?`表紙に出す作品（3枚まで）`:`表紙を選ぶ`),Z(`chip sheet-close`,`閉じる`,()=>m())),c.appendChild(l),i.length===0)c.appendChild(X(`p`,`thumbs-empty cover-empty`,`まだ作品がありません`));else{let t=X(`div`,`thumbs cover-grid`);for(let a of i){let i=X(`button`,`thumb cover-item`);i.type=`button`;let s=X(`span`,`cover-order`);s.hidden=!0;let c=a.title.trim()||e.images.get(a.imageId)?.name||`作品`;i.setAttribute(`aria-label`,c),i.append(s);let l=X(`div`,`cover-cell`);l.append(i),a.title.trim()&&l.append(X(`span`,`cover-title`,a.title.trim())),t.appendChild(l),o.set(a.id,{btn:i,badge:s}),i.addEventListener(`click`,()=>d(a.id)),Ze(a.imageId,`thumb`).then(e=>{if(n||!e)return;let t=URL.createObjectURL(e);r.push(t);let a=document.createElement(`img`);a.src=t,a.alt=``,a.draggable=!1,i.prepend(a)}).catch(()=>{})}let s=X(`div`,`cover-foot`);s.append(Z(`btn cover-auto`,`おまかせに戻す`,()=>{a.length=0,u(),p(void 0)}),Z(`btn primary cover-ok`,`決定`,()=>void p(a.length>0?[...a]:void 0))),c.append(t,s),u()}s.appendChild(c),Rd(s),zd(s,()=>m()),Id().appendChild(s);function u(){for(let[e,t]of o){let n=a.indexOf(e);t.btn.setAttribute(`aria-pressed`,String(n>=0)),t.badge.hidden=n<0,t.badge.textContent=n>=0?String(n+1):``}}function d(e){let t=a.indexOf(e);if(t>=0)a.splice(t,1);else if(a.length>=3){Q(`3枚までです`);return}else a.push(e);u()}let f=!1;async function p(t){if(!(f||n)){f=!0;try{await e.onSave(t)}finally{m()}}}function m(){if(!n){n=!0;for(let e of r)URL.revokeObjectURL(e);r.length=0,s.remove()}}return{close:m}}var Xd=`http://www.w3.org/2000/svg`;function Zd(){let e=[];e.push({d:`M8 131 H232 V139 H8 Z`,delay:0}),e.push({d:`M16 124 H224 V131`,delay:.08}),e.push({d:`M24 118 H216 V124`,delay:.16});for(let t=0;t<6;t++){let n=34+t*34.4,r=.2+t*.05;e.push({d:`M${n-9} 52 H${n+9} V58 H${n+6} V112 H${n+9} V118 H${n-9} V112 H${n-6} V58 H${n-9} Z`,delay:r}),e.push({d:`M${n-2} 62 V108 M${n+2} 62 V108`,delay:r+.1})}return e.push({d:`M14 40 H226 V52 H14 Z`,delay:.5}),e.push({d:`M14 46 H226`,delay:.56}),e.push({d:`M20 40 L120 8 L220 40`,delay:.6}),e.push({d:`M38 36 L120 13 L202 36`,delay:.66}),e.push({d:`M114 30 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0`,delay:.7}),e}function Qd(){let e=document.createElementNS(Xd,`svg`);e.setAttribute(`viewBox`,`0 0 240 142`),e.setAttribute(`class`,`hero-facade`),e.setAttribute(`aria-hidden`,`true`);for(let{d:t,delay:n}of Zd()){let r=document.createElementNS(Xd,`path`);r.setAttribute(`d`,t),r.setAttribute(`pathLength`,`1`),r.setAttribute(`class`,`hero-line`),r.style.setProperty(`--d`,`${n}s`),e.appendChild(r)}return e}function $d(){let e=X(`header`,`hero`),t=X(`div`,`hero-light`);t.setAttribute(`aria-hidden`,`true`);let n=X(`div`,`hero-mark`);n.appendChild(Qd());let r=X(`div`,`hero-text`);r.append(X(`h1`,`hero-title`,`わたし美術館`),X(`p`,`hero-sub`,`― わたしだけの展示室 ―`));let i=X(`div`,`hero-slot`);return e.append(t,n,r,i),{el:e,slot:i,setTall:t=>e.classList.toggle(`tall`,t)}}var ef=e=>e.visibility===`public`,tf=e=>e.remote?.role===`owner`||e.remote?.role===`deputy`,nf=e=>!e.remote||tf(e)||!ef(e)&&e.curatorsCanEdit!==!1,rf=e=>!e.remote||tf(e)||e.allowSave!==!1,af=`application/vnd.watashi.photo-frame`,of=new Uint8Array([87,66,80,49]);function sf(e){let t=new Uint8Array(new ArrayBuffer(4));return new DataView(t.buffer).setUint32(0,e),t}function cf(e,t){let n=new TextEncoder().encode(JSON.stringify({id:e.id,width:e.width,height:e.height}));return new Blob([of,sf(n.length),n,sf(t.full.size),t.full,sf(t.tex.size),t.tex,sf(t.thumb.size),t.thumb],{type:af})}var lf=`通信できませんでした。電波の良いところでもう一度お試しください。`,uf=`合言葉が違います。`,df=`うまくいきませんでした。しばらくしてからもう一度お試しください。`,ff=`混み合っています。しばらくしてからもう一度お試しください。`,pf=15e3,mf=6e4,$=class extends Error{code;status;retryAfterMs;constructor(e,t,n){super(t),this.code=e,this.status=n,this.name=`ShareError`}};function hf(e){return e instanceof $?e.message:se(e)?I(e):lf}var gf=e=>/[぀-ヿ㐀-鿿]/.test(e);function _f(e){if(!e)return;let t=e.trim(),n=/^\d+$/.test(t)?Number(t)*1e3:Date.parse(t)-Date.now();if(!(!Number.isFinite(n)||n<=0))return n=Math.min(n,36e5)}function vf(e){try{let t=JSON.parse(e);if(t&&typeof t==`object`){let e=typeof t.error==`string`?t.error:typeof t.code==`string`?t.code:null;if(e!==null&&typeof t.message==`string`)return{error:e,message:e===`bad_code`&&!gf(t.message)?uf:t.message};if(e===`bad_code`)return{error:e,message:uf}}}catch{}return null}function yf(e){return xf(e)}function bf(e){return xf({...e,key:()=>Promise.reject(new $(`offline`,lf,0))})}function xf(e){let t=e.base.replace(/\/+$/,``),n=e.fetch??((e,t)=>fetch(e,t));async function r(r){let i=r.auth===!1?r.bearer??null:await(r.purpose?e.key(r.purpose):e.key()),a={};i!==null&&(a.Authorization=`Bearer ${i}`);let o;r.form?o=r.form:r.blob?(a[`Content-Type`]=r.blob.type,o=r.blob):r.body!==void 0&&(a[`Content-Type`]=`application/json`,o=JSON.stringify(r.body));let s=r.expect??`json`,c=new AbortController,l=setTimeout(()=>c.abort(),r.timeoutMs??pf);try{let l={method:r.method,headers:a,body:o,signal:c.signal};s===`json`&&(l.cache=`no-store`);let u=await n(`${t}${r.path}`,l);if(!u.ok){let t=vf(await u.text()),n=_f(u.headers.get(`Retry-After`)),r=(e,t)=>{let r=new $(e,t,u.status);return n!==void 0&&(r.retryAfterMs=n),r};throw t?(t.error===`unauthorized`&&i!==null&&e.onUnauthorized?.(i),t.error===`storage_full`?r(`storage_full`,gf(t.message)?t.message:df):u.status>=500?r(`server`,gf(t.message)?t.message:df):u.status===429&&t.error!==`daily_limit`&&t.error!==`rate_limited`?r(`rate_limited`,gf(t.message)?t.message:ff):r(t.error,t.message)):u.status===429?r(`rate_limited`,ff):u.status>=500?r(`server`,df):new $(`offline`,lf,u.status)}if(s===`blob`){if(!(u.headers.get(`Content-Type`)??``).toLowerCase().startsWith(`image/`))throw new $(`offline`,lf,u.status);return await u.blob()}let d=await u.text();try{return JSON.parse(d)}catch{throw new $(`offline`,lf,u.status)}}catch(e){throw e instanceof $?e:new $(`offline`,lf,0)}finally{clearTimeout(l)}}let i=(e,t,n,i={})=>r({method:e,path:t,body:n,...i}),a=e=>`/v1/museums/${encodeURIComponent(e)}`,o=e=>`/v1/public/${encodeURIComponent(e)}`,s=async(e,t)=>i(`POST`,e,t,{auth:!1}),c=e=>`/v1/admin/museums/${encodeURIComponent(e)}`;return{session:e=>i(`POST`,`/v1/session`,e?{purpose:e}:void 0),handover:()=>i(`POST`,`/v1/handover`),claimHandover:e=>i(`POST`,`/v1/handover/claim`,{code:e}),revokeOthers:()=>i(`POST`,`/v1/devices/revoke-others`),listMuseums:()=>i(`GET`,`/v1/museums`),createMuseum:e=>i(`POST`,`/v1/museums`,e),checkCreateCode:e=>i(`POST`,`/v1/create-code/check`,{createCode:e}),getMuseum:e=>i(`GET`,a(e)),changes:(e,t)=>i(`GET`,`${a(e)}/changes?since=${Number.isSafeInteger(t)&&t>0?t:0}`),patchMuseum:(e,t)=>i(`PATCH`,a(e),t),deleteMuseum:async e=>{await i(`DELETE`,a(e))},async uploadImage(e,t,n){let i=`${a(e)}/images`;try{await r({method:`POST`,path:i,blob:cf(t,n),timeoutMs:mf})}catch(e){if(!(e instanceof $&&e.code===`invalid`&&e.status===400))throw e;let a=new FormData;a.append(`meta`,JSON.stringify({id:t.id,width:t.width,height:t.height}));for(let e of[`full`,`tex`,`thumb`])a.append(e,n[e],`${e}.jpg`);await r({method:`POST`,path:i,form:a,timeoutMs:mf})}},deleteImage:async(e,t)=>{await i(`DELETE`,`${a(e)}/images/${encodeURIComponent(t)}`)},imageBlob:(e,t,n)=>r({method:`GET`,path:`${a(e)}/images/${encodeURIComponent(t)}/${n}`,expect:`blob`,timeoutMs:mf}),putPlacement:(e,t)=>i(`PUT`,`${a(e)}/placements/${encodeURIComponent(t.id)}`,{imageId:t.imageId,wallId:t.wallId,u:t.u,v:t.v,width:t.width,frame:t.frame,title:t.title,caption:t.caption}),deletePlacement:(e,t)=>i(`DELETE`,`${a(e)}/placements/${encodeURIComponent(t)}`),createInvite:e=>i(`POST`,`${a(e)}/invite`),revokeInvite:async e=>{await i(`DELETE`,`${a(e)}/invite`)},previewInvite:e=>i(`POST`,`/v1/invites/preview`,{token:e},{auth:!1}),joinInvite:(e,t)=>i(`POST`,`/v1/invites/join`,{token:e,name:t}),patchMember:(e,t,n)=>i(`PATCH`,`${a(e)}/members/${encodeURIComponent(t)}`,n),transferMuseum:(e,t)=>i(`POST`,`${a(e)}/transfer`,{userId:t}),likeMuseum:e=>i(`PUT`,`${a(e)}/like`),unlikeMuseum:e=>i(`DELETE`,`${a(e)}/like`),publicLink:e=>i(`GET`,`${a(e)}/public-link`),publicMuseum:async t=>{let n=e.peekKey?await e.peekKey().catch(()=>null):null;return i(`GET`,o(t),void 0,{auth:!1,bearer:n})},publicImageBlob:(e,t,n)=>r({method:`GET`,path:`${o(e)}/images/${encodeURIComponent(t)}/${n}`,auth:!1,expect:`blob`,timeoutMs:mf}),likePublic:e=>i(`PUT`,`${o(e)}/like`,void 0,{purpose:`visitor`}),unlikePublic:e=>i(`DELETE`,`${o(e)}/like`,void 0,{purpose:`visitor`}),removeMember:(e,t)=>i(`DELETE`,`${a(e)}/members/${encodeURIComponent(t)}`),reportPublic:async(e,t)=>{await s(`${o(e)}/report`,{reason:t.reason,detail:t.detail})},adminOverview:e=>s(`/v1/admin/overview`,{code:e}),adminBlock:async(e,t,n)=>{await s(`${c(t)}/block`,{code:e,blocked:n})},adminDelete:async(e,t)=>{await s(`${c(t)}/delete`,{code:e})},adminCloseReport:async(e,t)=>{await s(`/v1/admin/reports/${encodeURIComponent(t)}/close`,{code:e})}}}var Sf=`この端末の登録は外されました`,Cf=`me`,wf={status:`none`};function Tf(e,t){switch(t.type){case`created`:return e.status===`none`?{...e,status:`pending`,key:t.key}:e;case`registered`:return e.status===`pending`?{...e,status:`active`}:e;case`unauthorized`:return e.status===`active`&&e.key===t.key?{...e,status:`revoked`}:e;case`recovered`:return e.status===`revoked`&&e.key===t.key?{...e,status:`active`}:e;case`claimBegan`:return{...e,next:t.key};case`claimFailed`:{let{next:t,...n}=e;return n}case`claimed`:{if(!e.next)return e;let{next:t,createCode:n,...r}=e;return{...r,key:t,status:`pending`}}case`startedOver`:return{status:`pending`,key:t.key,...e.name===void 0?{}:{name:e.name}}}}function Ef(e){let t=``;for(let n of e)t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}function Df(e=e=>crypto.getRandomValues(new Uint8Array(e))){return Ef(e(32))}var Of=RegExp(`[\0--\u2028\u2029]`);function kf(e){let t=e.trim(),n=[...t].length;return n<1||n>20?{ok:!1,message:`表示名は 1〜20 文字で入力してください。`}:Of.test(t)?{ok:!1,message:`表示名に使えない文字が含まれています。`}:{ok:!0,value:t}}var Af=()=>new $(`storage`,`この端末に合鍵を保存できませんでした。ブラウザの保存領域を確認してください。`,0),jf=e=>{let t=globalThis.navigator?.locks;return t?t.request(`watashi-identity`,e):e()},Mf=e=>e instanceof $&&e.code!==`offline`&&e.code!==`server`;function Nf(e){let{store:t}=e,n=e.lock??jf,r=Promise.resolve(),i=e=>{let t=r.then(()=>n(e),()=>n(e));return r=t.catch(()=>{}),t},a=null,o=e=>a===null?e:Tf(e,{type:`unauthorized`,key:a});async function s(e){try{return await t.update(e)}catch{throw Af()}}async function c(){try{await e.onIdentityChanged?.()}catch{}}async function l(t,n){let r=t.key;return await(n?e.register(r,n):e.register(r)),s(e=>e.status===`pending`&&e.key===r?Tf(e,{type:`registered`}):e)}async function u(){let n=await t.load();if(n.next===void 0)return;let r=n.next,i=await e.probe(r);i!==`unknown`&&(i===`registered`?(await s(e=>e.next===r?Tf(e,{type:`claimed`}):e)).key===r&&(a=null,await c()):await s(e=>e.next===r?Tf(e,{type:`claimFailed`}):e))}let d=()=>new $(`unauthorized`,Sf,401);return{deviceKey:n=>i(async()=>{await u().catch(()=>{});let r=o(await t.load());if(r.status===`revoked`||r.status===`none`&&(r=await s(t=>t.status===`none`?Tf(t,{type:`created`,key:Df(e.random)}):t),r.status===`revoked`))throw d();return r.status===`pending`&&(r=await l(r,n)),r.key}),registeredKey:async()=>{let e=o(await t.load());return e.status===`active`&&e.key?e.key:null},hasIdentity:async()=>{let e=o(await t.load());return(e.status===`pending`||e.status===`active`)&&!!e.key},status:async()=>o(await t.load()).status,defaultName:async()=>(await t.load()).name??``,setDefaultName:e=>i(async()=>{let t=kf(e);if(!t.ok)throw Error(t.message);await s(e=>({...e,name:t.value}))}),createCode:async()=>(await t.load()).createCode,setCreateCode:e=>i(async()=>{await s(t=>t.createCode===e?t:{...t,createCode:e})}),forgetCreateCode:()=>i(async()=>{await s(e=>{if(e.createCode===void 0)return e;let{createCode:t,...n}=e;return n})}),markRevoked:e=>(a=e,i(async()=>{try{await t.update(t=>Tf(t,{type:`unauthorized`,key:e}))}catch{}})),recheck:()=>i(async()=>{let n=await t.load();if(o(n).status!==`revoked`||!n.key)return o(n).status===`revoked`?`revoked`:`active`;let r=n.key,i=await e.probe(r);return i===`unknown`?`unknown`:i===`unregistered`?`revoked`:(await s(e=>Tf(e,{type:`recovered`,key:r})),a=null,`active`)}),claimWithCode:t=>i(async()=>{await u().catch(()=>{});let n=Df(e.random);await s(e=>Tf(e,{type:`claimBegan`,key:n}));try{await e.claim(n,t)}catch(e){throw Mf(e)&&await s(e=>e.next===n?Tf(e,{type:`claimFailed`}):e).catch(()=>{}),e}let r=await s(e=>e.next===n?Tf(e,{type:`claimed`}):e);a=null,await c();try{await l(r)}catch{}}),startOver:()=>i(async()=>{let t=Df(e.random),n=await s(e=>Tf(e,{type:`startedOver`,key:t}));a=null,await c();try{await l(n)}catch{}}),settleClaim:()=>i(u)}}function Pf(e,t){return async(n,r)=>{await yf({base:e(),...t?{fetch:t}:{},key:async()=>n}).session(r)}}function Ff(e,t,n){return yf({base:t,...n?{fetch:n}:{},key:e.deviceKey,peekKey:e.registeredKey,onUnauthorized:t=>{e.markRevoked(t)}})}var If={async load(){return await(await L()).get(`identity`,Cf)??wf},async update(e){let t=(await L()).transaction(`identity`,`readwrite`),n=t.done;n.catch(()=>{});try{let r=t.objectStore(`identity`),i=await r.get(Cf)??wf,a=e(i);return a!==i&&await r.put(a,Cf),await n,a}catch(e){try{t.abort()}catch{}throw await n.catch(()=>{}),e}}};function Lf(){if(_e===null)throw Error(`共有の裏方が設定されていません`);return _e}var Rf=Nf({store:If,register:Pf(Lf),claim:async(e,t)=>{await yf({base:Lf(),key:async()=>e}).claimHandover(t)},probe:async e=>{try{return await yf({base:Lf(),key:async()=>e}).listMuseums(),`registered`}catch(e){return e instanceof $&&e.code===`unauthorized`?`unregistered`:`unknown`}},onIdentityChanged:()=>H().then(()=>{})}),zf=Rf.deviceKey;Rf.registeredKey,Rf.hasIdentity;var Bf=Rf.status,Vf=Rf.defaultName,Hf=Rf.markRevoked,Uf=Rf.recheck,Wf=Rf.setDefaultName,Gf=Rf.createCode,Kf=Rf.setCreateCode,qf=Rf.forgetCreateCode,Jf=Rf.claimWithCode,Yf=Rf.startOver,Xf=Rf.settleClaim,Zf=null;function Qf(){return Zf??=Ff(Rf,Lf())}var $f={invite:[`owner`,`deputy`],rename:[`owner`,`deputy`],cover:[`owner`,`deputy`],removeMember:[`owner`,`deputy`],promote:[`owner`],transfer:[`owner`],stopSharing:[`owner`],leave:[`deputy`,`curator`],removeAnyWork:[`owner`,`deputy`]};function ep(e,t){return $f[t].includes(e)}function tp(e,t,n){return ep(e,`removeAnyWork`)?!0:e===`curator`&&n.addedBy!==void 0&&n.addedBy===t}function np(e){switch(e){case`owner`:return`館長`;case`deputy`:return`副館長`;case`curator`:return`学芸員`}}function rp(e,t){return!ep(e,`removeMember`)||t===`owner`?!1:e===`owner`||t===`curator`}function ip(e,t){return ep(e,`promote`)?t===`curator`?{to:`deputy`,label:`副館長にする`}:t===`deputy`?{to:`curator`,label:`学芸員に戻す`}:null:null}function ap(e,t){return ep(e,`transfer`)&&t!==`owner`}function op(e,t){return`${e.split(`#`)[0]}#/join/${t}`}function sp(e,t){return`${e.split(`#`)[0]}#/s/${t}`}function cp(e,t){let n=t!==`curator`,r=ef(e),i=e=>e===!1?`オフ`:`オン`;return[{label:`公開範囲`,value:r?`全体公開`:`限定公開`,editable:n,locked:!1},{label:`招待した人も飾れる`,value:r?`オフ`:i(e.curatorsCanEdit),editable:n&&!r,locked:n&&r},{label:`展示品の保存ボタンを出す`,value:i(e.allowSave),editable:n,locked:!1}]}var lp=`このリンクを知っている人は、学芸員として参加できます。信頼できる人にだけ送ってください。`;function up(e){return e.curatorsCanEdit===!1||ef(e)?{button:`鑑賞に招く`,note:`招待リンクを送ると、受け取った人がこの展示室を見られます（7 日間有効・20 人まで）。`,linkNote:`このリンクを知っている人は、この展示室に参加して見ることができます。信頼できる人にだけ送ってください。`,share:`『${e.name}』に招待します`}:{button:`学芸員として招く`,note:`招待リンクを送ると、受け取った人が学芸員として参加できます（7 日間有効・20 人まで）。`,linkNote:lp,share:`『${e.name}』に学芸員として招待します`}}function dp(e){let t=new Date(e);return`${t.getMonth()+1}月${t.getDate()}日まで`}var fp=`招待リンクをもう一度開いてください。`,pp=`この招待は使えません。館長に新しい招待を頼んでください。`,mp=`この展示室は学芸員がいっぱいです。`,hp=`この展示室の学芸員ではなくなったか、展示室がなくなりました。`,gp=`この端末の登録が外されているため、いまは飾れません。設定を開いて確認してください。`;function _p(e,t){return e&&t?gp:null}function vp(e){if(e instanceof $){if(e.code===`not_found`||e.code===`gone`)return pp;if(e.code===`full`)return mp;if(e.code===`unauthorized`)return Sf}return hf(e)}function yp(e){if(e instanceof $){if(e.code===`not_found`)return hp;if(e.code===`unauthorized`)return Sf}return hf(e)}var bp={w:160,h:100},xp={w:160,h:68},Sp=.62,Cp=.86,wp=.05,Tp=.5;function Ep(e,t){return r(e,e=>t.has(e.imageId),3)}var Dp=e=>Number.isFinite(e)&&e>0?Math.min(5,Math.max(.2,e)):1;function Op(e,t){let n=t.h/2,r=e.slice(0,3).map(Dp);if(r.length===0)return{items:[],cy:n};let i=t.w*wp,a=r.reduce((e,t)=>e+t,0),o=Math.min(t.h*Sp,(t.w*Cp-i*(r.length-1))/a,t.w*Tp/Math.max(...r)),s=a*o+i*(r.length-1),c=(t.w-s)/2;return{items:r.map(e=>{let t={x:c,w:e*o,h:o};return c+=e*o+i,t}),cy:n}}function kp(e){let t=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e.trim());if(!t)return`light`;let[n,r,i]=[t[1],t[2],t[3]].map(e=>parseInt(e,16));return(.299*n+.587*r+.114*i)/255<.5?`dark`:`light`}var Ap=[`none`,`black`,`wood`,`gold`,`white-mat`];function jp(e){return`pv-frame-${Ap.includes(e)?e:`black`}`}function Mp(e,t){return t&&!!e.remote&&(e.remote.state===`live`||e.remote.state===`sharing`||e.remote.state===`stopping`)}var Np=`まだ招待していません`,Pp=`共有の準備が途中です`,Fp=`共有をやめています…`;function Ip(e){return e<=1?Np:`学芸員 ${e}人`}function Lp(e,t,n=!1){if(!Mp(e,t))return null;let r=e.remote.state,i=n&&r===`live`&&e.placements?e.placements.length:e.remote.works;return{tag:!0,extra:r===`sharing`?Pp:r===`stopping`?Fp:Ip(e.remote.members),...r===`live`&&typeof i==`number`&&Number.isInteger(i)&&i>=0?{works:i}:{}}}function Rp(e,t){if(!Mp(e,t))return t&&!e.remote?[`rename`,`cover`,`share`,`delete`]:[`rename`,`cover`,`delete`];let{role:n,state:r,id:i}=e.remote;if(r===`stopping`)return[`stopresume`];let a=[];return ep(n,`rename`)&&a.push(`rename`),ep(n,`cover`)&&a.push(`cover`),r===`sharing`&&a.push(`resume`),r===`live`&&a.push(`crew`),r===`live`&&ep(n,`leave`)&&a.push(`leave`),ep(n,`stopSharing`)&&a.push(`stop`),a}function zp(e,t){return Mp(e,t)&&e.remote.state===`live`}var Bp=`わたしの展示室`,Vp=`招かれた展示室`,Hp=`♡した展示室`,Up=`見られなくなりました`;function Wp(e){let t=[],n=[];for(let r of e)(r.remote&&r.remote.role!==`owner`?n:t).push(r);return{mine:t,invited:n}}function Gp(e){return Math.hypot(e.b.x-e.a.x,e.b.z-e.a.z)}function Kp(e){let t=Gp(e);return{x:-(e.b.z-e.a.z)/t+0,z:(e.b.x-e.a.x)/t+0}}function qp(e,t,n){let r=Gp(e);return{x:e.a.x+(e.b.x-e.a.x)/r*t+0,y:n+0,z:e.a.z+(e.b.z-e.a.z)/r*t+0}}function Jp(e,t){let n=Gp(e),r=t.x-e.a.x,i=t.z-e.a.z,a=Kp(e);return{u:(r*(e.b.x-e.a.x)+i*(e.b.z-e.a.z))/n+0,dist:r*a.x+i*a.z+0}}function Yp(e,t,n){let r=Kp(e),i=n.x*r.x+n.z*r.z;if(i>=-1e-9)return null;let a=((e.a.x-t.x)*r.x+(e.a.z-t.z)*r.z)/i;return a<=0?null:{u:Jp(e,{x:t.x+n.x*a,z:t.z+n.z*a}).u,v:t.y+n.y*a}}var Xp=2.4;function Zp(e,t,n,r){let i=null,a=1/0;for(let o of e){let e=Kp(o),s=r.x*e.x+r.z*e.z;if(s>=-1e-9)continue;let c=((o.a.x-n.x)*e.x+(o.a.z-n.z)*e.z)/s;if(c<=0||c>=a)continue;let l=Jp(o,{x:n.x+r.x*c,z:n.z+r.z*c}).u,u=n.y+r.y*c;l<0||l>Gp(o)||u<0||u>t||u<Xp&&o.openings.some(e=>l>e.from&&l<e.to)||(i={wall:o,u:l,v:u},a=c)}return i}var Qp=.3,$p=2.5,em=.1,tm=.3,nm=.2,rm=.2;function im(e,t){let n=t>=1?e:e/t;return e/n*Math.min(Math.max(n,Qp),$p)}function am(e){return e>=1?1:e}function om(e,t){let n=e.width/2,r=e.width/t/2;return{u0:e.u-n,u1:e.u+n,v0:e.v-r,v1:e.v+r}}function sm(e,t,n,r,i){let a=r.width,o=a/i,s=tm+o/2,c=t-nm-o/2;if(s>c)return null;let l=Math.min(Math.max(r.v,s),c),u=e.openings.map(e=>[e.from,e.to]);for(let e of n)e.v1<=l-o/2||e.v0>=l+o/2||u.push([e.u0-rm,e.u1+rm]);u.sort((e,t)=>e[0]-t[0]);let d=[],f=em,p=Gp(e)-em;for(let[e,t]of u)e>f&&d.push([f,Math.min(e,p)]),f=Math.max(f,t);f<p&&d.push([f,p]);let m=null;for(let[e,t]of d){if(t-e<a)continue;let n=Math.min(Math.max(r.u,e+a/2),t-a/2);(m===null||Math.abs(n-r.u)<Math.abs(m-r.u))&&(m=n)}return m===null?null:{u:m,v:l}}var cm=.06,lm=.3,um=.16,dm=.16;function fm(e,t,n,r){let i=om(t,n),a=i.v0,o=i.v0+um,s=(t,n)=>t<0||n>Gp(e)||e.openings.some(e=>t<e.to&&n>e.from)?!1:!r.some(e=>a<e.v1&&o>e.v0&&t<e.u1+.08&&n>e.u0-.08),c=i.u1+dm;if(s(c,c+.3))return`right`;let l=i.u0-dm;return s(l-.3,l)?`left`:`right`}function pm(e){let{pos:t,yaw:n}=e.entry,r=-Math.sin(n),i=-Math.cos(n),a=null;for(let n of e.walls){let e=Kp(n),o=r*e.x+i*e.z;if(o>=-1e-9)continue;let s=((n.a.x-t.x)*e.x+(n.a.z-t.z)*e.z)/o;if(s<=1e-6)continue;let{u:c}=Jp(n,{x:t.x+r*s,z:t.z+i*s});c<0||c>Gp(n)||n.openings.some(e=>c>e.from&&c<e.to)||(!a||s<a.t)&&(a={wall:n,u:c,t:s})}return a&&{wall:a.wall,u:a.u}}var mm=.25,hm=.25,gm=.2,_m=.1,vm=.9;function ym(e){let t=e.openings.map(e=>[e.from-gm,e.to+gm]);for(let n of e.works)n.v1<=e.v0||n.v0>=e.v1||t.push([n.u0-hm,n.u1+hm]);t.sort((e,t)=>e[0]-t[0]);let n=[],r=mm,i=e.wallLength-mm;for(let[e,a]of t)e>r&&n.push([r,Math.min(e,i)]),r=Math.max(r,a);r<i&&n.push([r,i]);let a=n.filter(([t,n])=>n-t>=e.width+_m);if(a.length===0)return null;let o=null;for(let t of e.works)(!o||Math.abs((t.u0+t.u1)/2-e.hitU)<Math.abs((o.u0+o.u1)/2-e.hitU))&&(o=t);if(!o){let t=e.hitU-vm,n=null;for(let[r,i]of a){let a=Math.min(Math.max(t,r+e.width/2),i-e.width/2);(n===null||Math.abs(a-t)<Math.abs(n-t))&&(n=a)}return n}let s=o.u0-hm,c=null;for(let[t,n]of a){let r=Math.min(n,s);r-e.width>=t-1e-9&&(c===null||r>c)&&(c=r)}if(c!==null)return c-e.width/2;let l=o.u1+hm,u=null;for(let[t,n]of a){let r=Math.max(t,l);r+e.width<=n+1e-9&&(u===null||r<u)&&(u=r)}return u===null?null:u+e.width/2}var bm=2.4,xm=.5,Sm=.25,Cm=.18,wm=.1;function Tm(e){return om(e,e.aspect)}function Em(e){let t=Tm(e);return{u0:t.u0-e.margin,u1:t.u1+e.margin,v0:t.v0-e.margin,v1:t.v1+e.margin}}function Dm(e,t){let n=Tm(e),r=Math.min(dm,e.margin+cm);return t===`right`?{u0:n.u1+r,u1:n.u1+r+lm,v0:n.v0,v1:n.v0+um}:{u0:n.u0-r-lm,u1:n.u0-r,v0:n.v0,v1:n.v0+um}}function Om(e,t,n=[]){let r=new Map;for(let i of t){let a=t.filter(e=>e.id!==i.id).map(Tm);r.set(i.id,fm(e,i,i.aspect,[...a,...n]))}return r}function km(e,t){let n=Om(e,t);return t.map(e=>{let t=Em(e);if(!e.label)return t;let r=Dm(e,n.get(e.id)??`right`);return{u0:Math.min(t.u0,r.u0),u1:Math.max(t.u1,r.u1),v0:Math.min(t.v0,r.v0),v1:Math.max(t.v1,r.v1)}})}function Am(e){return ym({wallLength:Gp(e.wall),openings:e.wall.openings,hitU:e.hitU,works:km(e.wall,e.works),width:e.width,v0:e.v0,v1:e.v1})}function jm(e,t,n,r){return{u0:e-n/2,u1:e+n/2,v0:t-r/2,v1:t+r/2}}function Mm(e,t,n,r){let{width:i,height:a}=n,o=Gp(e),s=xm+a/2,c=t-Sm-a/2,l=mm+i/2,u=o-mm-i/2;if(l>u)return null;let d=t=>{let n=[[l,u]];if(t-a/2<2.4)for(let t of e.openings){let e=t.from-gm-i/2,r=t.to+gm+i/2;n=n.flatMap(([t,n])=>{if(r<=t||e>=n)return[[t,n]];let i=[];return e>t&&i.push([t,e]),r<n&&i.push([r,n]),i})}let o=null;for(let[e,t]of n){if(t<e)continue;let n=Math.min(t,Math.max(e,r.u));(o===null||Math.abs(n-r.u)<Math.abs(o-r.u))&&(o=n)}return o===null?null:{u:o,v:t}},f=s>c?(s+c)/2:Math.min(c,Math.max(s,r.v)),p=[d(f)],m=bm+a/2;f-a/2<2.4&&m<=c&&m>=s&&p.push(d(m));let h=null,g=1/0;for(let e of p){if(!e)continue;let t=Math.hypot(e.u-r.u,e.v-r.v);t<g&&(h=e,g=t)}return h}function Nm(e,t,n,r=!0){let i=r?Cm:0,a=r?wm:0;return t>=e.u0-i&&t<=e.u1+i&&n>=e.v0-a&&n<=e.v1+a}function Pm(e){let t=e;return t&&typeof t.u==`number`&&typeof t.v==`number`&&Number.isFinite(t.u)&&Number.isFinite(t.v)?{u:t.u,v:t.v}:null}var Fm=[`none`,`black`,`wood`,`gold`,`white-mat`],Im=[`wood`,`marble`,`stone`,`concrete`],Lm=[`white`,`grey`,`black`,`concrete`],Rm=e=>typeof e==`string`&&Object.prototype.hasOwnProperty.call(lt,e),zm=(e,t)=>typeof e==`string`?e.slice(0,t):``,Bm=(e,t,n)=>Math.min(n,Math.max(t,e)),Vm=e=>typeof e==`number`&&Number.isFinite(e);function Hm(e,t,n){if(!e||typeof e!=`object`)return null;let r=zm(e.id,100),i=zm(e.imageId,100);if(r===``||i===``)return null;let a=t.walls.find(t=>t.id===e.wallId);if(!a||!Vm(e.u)||!Vm(e.v)||!Vm(e.width))return null;let o=zm(e.addedBy,100),s=Fm.includes(e.frame)?e.frame:`black`;return{id:r,imageId:i,wallId:a.id,u:Bm(e.u,0,Gp(a)),v:Bm(e.v,0,t.ceiling),width:im(Math.abs(e.width),1),frame:s,title:zm(e.title,40),caption:zm(e.caption,100),addedBy:o,addedByName:zm(n?.get(o)??e.addedByName,20),sent:!0}}function Um(e){if(e===void 0)return;let t=Pm(e);return t&&t.u>=0&&t.u<=100&&t.v>=0&&t.v<=10?t:null}function Wm(e){if(!e||typeof e!=`object`||!Rm(e.layoutId))return null;let t=e.theme??{};return{name:zm(e.name,30)||`わたし美術館`,layoutId:e.layoutId,theme:{floor:Im.includes(t.floor)?t.floor:`wood`,wall:Lm.includes(t.wall)?t.wall:`white`},sign:e.sign!==!1,...e.signPos===void 0?{}:{signPos:Um(e.signPos)},cover:Array.isArray(e.cover)?e.cover.filter(e=>typeof e==`string`).slice(0,3).map(e=>e.slice(0,100)):[],visibility:e.visibility===`public`?`public`:`members`,curatorsCanEdit:e.curatorsCanEdit!==!1,allowSave:e.allowSave!==!1}}var Gm=[`owner`,`deputy`,`curator`],Km=(e,t)=>typeof e==`number`&&Number.isInteger(e)&&e>=0&&e<=1e6?e:t;function qm(e){if(!e||typeof e!=`object`)return null;let t=e,n=zm(t.id,100);if(n===``||!Rm(t.layoutId)||!Gm.includes(t.role))return null;let r=t.theme??{},i=t.likes,a=t.liked;return{id:n,name:zm(t.name,30)||`わたし美術館`,layoutId:t.layoutId,role:t.role,theme:{floor:Im.includes(r.floor)?r.floor:`wood`,wall:Lm.includes(r.wall)?r.wall:`white`},sign:t.sign!==!1,memberCount:Km(t.memberCount,1),workCount:Km(t.workCount,0),cover:[],seq:Km(t.seq,0),...typeof i==`number`&&Number.isInteger(i)&&i>=0?{likes:i}:{},...typeof a==`boolean`?{liked:a}:{},...t.visibility===void 0?{}:{visibility:t.visibility===`public`?`public`:`members`}}}function Jm(e){return Array.isArray(e)?e.some(e=>{if(!e||typeof e!=`object`)return!1;let t=e;return zm(t.id,100)!==``&&Gm.includes(t.role)&&!Rm(t.layoutId)}):!1}function Ym(e){if(!Array.isArray(e))return null;let t=[];for(let n of e)try{let e=qm(n);e&&t.push(e)}catch{}return t}function Xm(e){if(!Array.isArray(e))return[];let t=e=>typeof e==`number`&&Number.isInteger(e)&&e>=1&&e<=1e4,n=[];for(let r of e)r&&typeof r==`object`&&typeof r.id==`string`&&r.id!==``&&r.id.length<=100&&t(r.width)&&t(r.height)&&n.push({id:r.id,width:r.width,height:r.height});return n}var Zm=`通信できるときにお試しください`,Qm=`少し時間をおいてお試しください`;function $m(e,t){let n={};return typeof e==`number`&&Number.isFinite(e)&&Number.isInteger(e)&&e>=0&&(n.likes=e),typeof t==`boolean`&&(n.liked=t),n}function eh(e,t){let n=$m(e,t);return n.likes!==void 0&&n.liked!==void 0?{likes:n.likes,liked:n.liked}:null}var th=e=>({likes:$m(e?.likes,void 0).likes??0,liked:e?.liked===!0});function nh(e,t){let n={...e};return t.likes!==void 0&&(n.likes=t.likes),t.liked!==void 0&&(n.liked=t.liked),n}var rh=new Map,ih=e=>{let t=rh.get(e);return t||(t={mark:0,busy:0},rh.set(e,t)),t};function ah(e){let t=ih(e);t.mark++,t.busy++}function oh(e){let t=ih(e);t.mark++,t.busy=Math.max(0,t.busy-1)}var sh=e=>ih(e).mark,ch=(e,t)=>{let n=ih(e);return n.busy===0&&n.mark===t},lh=e=>({...e,epoch:0,inflight:null});function uh(e){if(e.inflight)return{state:e,send:null};let t=!e.liked;return{state:{likes:Math.max(0,e.likes+(t?1:-1)),liked:t,epoch:e.epoch+1,inflight:{likes:e.likes,liked:e.liked}},send:t?`like`:`unlike`}}var dh=(e,t)=>({...t,epoch:e.epoch+1,inflight:null}),fh=e=>e.inflight?{...e.inflight,epoch:e.epoch+1,inflight:null}:e;function ph(e,t,n){return e.inflight||n<e.epoch||t.likes===e.likes&&t.liked===e.liked?e:{...e,...t}}function mh(e){if(e instanceof $){if(e.code===`rate_limited`||e.code===`daily_limit`)return Qm;if(e.code===`not_found`||e.code===`unauthorized`||e.code===`forbidden`)return null}return Zm}function hh(e,t){let n=e.remote;if(!t||!n||n.state!==`live`)return null;let r=th(n);return r.likes>=1?{text:String(r.likes),liked:r.liked}:null}var gh={floor:`wood`,wall:`white`},_h=(e,t)=>e.sent===!0||e.addedBy!==void 0&&!t.has(e.id);function vh(e,t,n){return Hm(e,ut(t),n)}function yh(e,t){return e.imageId===t.imageId&&e.wallId===t.wallId&&e.u===t.u&&e.v===t.v&&e.width===t.width&&e.frame===t.frame&&e.title===t.title&&e.caption===t.caption&&e.addedBy===t.addedBy}var bh=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]);function xh(e){return new Map(e.map(e=>[e.userId,e.name]))}function Sh(e){return Wm(e)}function Ch(e){return{...e.visibility===`public`?{visibility:`public`}:{},...e.curatorsCanEdit?{}:{curatorsCanEdit:!1},...e.allowSave?{}:{allowSave:!1}}}var wh=(e,t)=>(e.visibility??`members`)===(t.visibility??`members`)&&(e.curatorsCanEdit??!0)===(t.curatorsCanEdit??!0)&&(e.allowSave??!0)===(t.allowSave??!0);function Th(e,t){let n=Sh(t);if(!n)return e;let r=Ch(n);if(wh(e,r))return e;let{visibility:i,curatorsCanEdit:a,allowSave:o,...s}=e;return{...s,...r}}function Eh(e,t,n){let r=new Set(t.placements.map(e=>e.id)),i=new Set(n.flatMap(e=>e.kind===`put`?[e.placement.id]:[])),a=e.placements.filter(e=>!r.has(e.id)&&!i.has(e.id)&&_h(e,i)).map(e=>({id:e.id,deleted:!0,seq:t.seq}));return{seq:t.seq,role:t.role,placements:[...t.placements,...a],images:t.images.map(e=>({id:e.id,width:e.width,height:e.height})),museum:t.museum,members:t.members,...t.likes===void 0?{}:{likes:t.likes},...t.liked===void 0?{}:{liked:t.liked}}}function Dh(e,t,n){let r={museum:e,added:[],removed:[],changed:[],settings:!1,dropPending:[]},i=e.remote;if(!i||t.seq<i.seq)return r;let a=new Set,o=new Set,s=new Set;for(let e of n)if(e.kind===`put`)a.add(e.placement.id);else if(e.kind===`delete`)o.add(e.placementId);else if(e.kind===`settings`)for(let t of Object.keys(e.patch))s.add(t);let c=t.members?xh(t.members):void 0,l=t.museum?Sh(t.museum):null,u=l?.layoutId??e.layoutId,d=ut(u).capacity,f=new Map(e.placements.map(e=>[e.id,e])),p=[],m=[],h=[],g=[];for(let e of t.placements){if(`deleted`in e&&e.deleted){f.delete(e.id)&&m.push(e.id),(a.has(e.id)||o.has(e.id))&&g.push(e.id);continue}let t=e;if(o.has(t.id)||a.has(t.id))continue;let n=vh(t,u,c);if(!n)continue;let r=f.get(n.id);if(r)yh(r,n)?r.addedByName!==n.addedByName&&f.set(n.id,n):(f.set(n.id,n),h.push(n.id));else{if(f.size>=d)continue;f.set(n.id,n),p.push(n)}}if(c)for(let[e,t]of f){if(a.has(e)||!t.addedBy)continue;let n=c.get(t.addedBy);n!==void 0&&n!==t.addedByName&&(f.set(e,{...t,addedByName:n}),t.addedByName&&!p.some(t=>t.id===e)&&!h.includes(e)&&h.push(e))}let _=!1,{name:v,theme:y,sign:b,layoutId:x}={name:e.name,theme:e.theme,sign:e.sign,layoutId:e.layoutId},S=e.cover,C=e.signPos,w={...e.visibility===void 0?{}:{visibility:e.visibility},...e.curatorsCanEdit===void 0?{}:{curatorsCanEdit:e.curatorsCanEdit},...e.allowSave===void 0?{}:{allowSave:e.allowSave}};if(l){let e=l;if(!s.has(`name`)&&e.name!==v&&(v=e.name,_=!0),!s.has(`theme`)){let t=y??gh;(t.floor!==e.theme.floor||t.wall!==e.theme.wall)&&(y=e.theme,_=!0)}if(!s.has(`sign`)&&e.sign!==(b??!0)&&(b=e.sign,_=!0),!s.has(`cover`)&&!bh(e.cover,S??[])&&(S=e.cover.length>0?e.cover:void 0,_=!0),e.signPos!==void 0&&!s.has(`signPos`)){let t=e.signPos??void 0;(t?.u!==C?.u||t?.v!==C?.v)&&(C=t,_=!0)}e.layoutId!==x&&(x=e.layoutId)}if(m.length>0&&S&&!s.has(`cover`)){let e=S.filter(e=>f.has(e));bh(e,S)||(S=e.length>0?e:void 0,_=!0)}if(l){let e=Ch(l);wh(e,w)||(w=e,_=!0)}let{cover:T,signPos:E,visibility:D,curatorsCanEdit:O,allowSave:k,...A}=e;return{museum:{...A,name:v,layoutId:x,...w,...y?{theme:y}:{},...b===void 0?{}:{sign:b},...S?{cover:S}:{},...C?{signPos:C}:{},placements:[...f.values()],remote:nh({...i,seq:t.seq,role:t.role,members:t.members?t.members.length:i.members},$m(t.likes,t.liked))},added:p,removed:m,changed:h,settings:_,dropPending:g}}function Oh(e,t,n=new Set){switch(t.kind){case`put`:return{remove:e.filter(e=>e.op.kind===`put`&&e.op.placement.id===t.placement.id).map(e=>e.key),add:[t]};case`delete`:{let r=e.filter(e=>e.op.kind===`put`&&e.op.placement.id===t.placementId),i=r.map(e=>e.key);if(r.length>0&&!n.has(t.placementId)){let t=new Set(i),n=new Set(e.filter(e=>!t.has(e.key)&&e.op.kind===`put`).map(e=>e.op.placement.imageId));for(let t of r){let r=t.op.placement.imageId;if(!n.has(r))for(let t of e)t.op.kind===`image`&&t.op.imageId===r&&!i.includes(t.key)&&i.push(t.key)}return{remove:i,add:[]}}return{remove:i,add:e.some(e=>e.op.kind===`delete`&&e.op.placementId===t.placementId)?[]:[t]}}case`settings`:{let n=e.filter(e=>e.op.kind===`settings`),r=Object.assign({},...n.map(e=>e.op.patch),t.patch);return{remove:n.map(e=>e.key),add:[{kind:`settings`,patch:r}]}}case`image`:return{remove:[],add:e.some(e=>e.op.kind===`image`&&e.op.imageId===t.imageId)?[]:[t]}}}function kh(e){let t=[...e].sort((e,t)=>e.key-t.key);for(let e of t.filter(e=>e.op.kind===`image`)){let n=e.op.imageId,r=t.indexOf(e),i=t.findIndex(e=>e.op.kind===`put`&&e.op.placement.imageId===n);i>=0&&i<r&&(t.splice(r,1),t.splice(i,0,e))}return t}async function Ah(e,t){let n=[],r=await e.index(`museumLocalId`).openCursor(t);for(;r;)n.push({key:r.primaryKey,op:r.value.op}),r=await r.continue();return n}var jh=(e,t)=>{let n=new Set(t.flatMap(e=>e.kind===`put`?[e.placement.id]:[]));return new Set((e?.placements??[]).filter(e=>_h(e,n)).map(e=>e.id))};function Mh(e,t){return Nh(e,(e,n)=>t(e,n),!0)}async function Nh(e,t,n){let r=(await L()).transaction([`museums`,`outbox`],`readwrite`),i=r.done;i.catch(()=>{});try{let a=r.objectStore(`museums`),o=r.objectStore(`outbox`),s=await a.get(e);if(!s&&n){await i;return}let c=kh(await Ah(o,e)),l=t(s,c.map(e=>e.op));if(!l)return await i,s;let u=jh(s,c.map(e=>e.op)),d=[],f=e=>{e.catch(()=>{}),d.push(e)},p=s;if(l.museum&&l.museum!==s&&(p=l.touch===!1?l.museum:{...l.museum,updatedAt:V((s?.updatedAt??0)+1)},f(a.put(p))),l.dropPlacements&&l.dropPlacements.length>0){let e=new Set(l.dropPlacements),t=c.filter(t=>t.op.kind===`put`&&e.has(t.op.placement.id)||t.op.kind===`delete`&&e.has(t.op.placementId));for(let e of t)f(o.delete(e.key));let n=new Set(t.map(e=>e.key));c=c.filter(e=>!n.has(e.key))}for(let t of l.ops??[]){let n=Oh(c,t,u),r=new Set(n.remove);for(let e of n.remove)f(o.delete(e));c=c.filter(e=>!r.has(e.key));for(let t of n.add){let n=await o.add({museumLocalId:e,op:t,at:Date.now()});c=kh([...c,{key:n,op:t}])}}return await Promise.all([...d,i]),p}catch(e){try{r.abort()}catch{}throw await i.catch(()=>{}),F(e)}}function Ph(e,t,n=[]){return Mh(e,e=>{let r=t(e);return!r||r===e?null:{museum:r,ops:e.remote?.state===`live`?typeof n==`function`?n(e,r):n:[]}})}async function Fh(e,t){await Nh(e,()=>({ops:[t]}),!1)}async function Ih(e){return kh(await Ah((await L()).transaction(`outbox`,`readonly`).objectStore(`outbox`),e))}async function Lh(e){let t=(await L()).transaction(`outbox`,`readwrite`),n=await t.objectStore(`outbox`).getKey(e)!==void 0;return n&&await t.objectStore(`outbox`).delete(e),await t.done,n}async function Rh(e,t){let n=(await L()).transaction(`outbox`,`readwrite`),r=await n.objectStore(`outbox`).get(e);if(!r)return await n.done,null;let i={...r,failCount:(r.failCount??0)+1,firstFailAt:r.firstFailAt??t};return await n.objectStore(`outbox`).put(i,e),await n.done,{count:i.failCount,first:i.firstFailAt}}var zh=new Map;function Bh(e,t,n,r={}){let i=`${t}:${n}`,a=zh.get(i);if(a)return a;let o=(async()=>{let i=await Ze(t,n);if(i)return i;if(!e.remote)return;let a;try{a=await(r.api??Qf()).imageBlob(e.remote.id,t,n)}catch(e){try{r.report?.(e)}catch{}return}return await it(t,n,a),a})().finally(()=>{zh.delete(i)});return zh.set(i,o),o}async function Vh(e){let t=new Set((await Ih(e.id)).flatMap(e=>e.op.kind===`put`?[e.op.placement.id]:[])),n=new Set;for(let r of e.placements)if(_h(r,t)&&!n.has(r.imageId)){for(let e of[`full`,`tex`,`thumb`])if(!await Ze(r.imageId,e)){n.add(r.imageId);break}}return n}var Hh=0xf8000,Uh=[{maxLong:2048,quality:.75},{maxLong:1600,quality:.7},{maxLong:1280,quality:.6},{maxLong:1024,quality:.5},{maxLong:800,quality:.45}],Wh={maxLong:768,quality:.5},Gh=e=>e.full.size+e.tex.size+e.thumb.size;async function Kh(e,t,n=Hh){if(Gh(e)<=n)return e;try{let r=e.full;for(let i of Uh){let a=await t(e.full,i.maxLong,i.quality);a.size<r.size&&(r=a);let o={...e,full:a};if(Gh(o)<=n)return o}let i=await t(e.tex,Wh.maxLong,Wh.quality),a={full:r,tex:i.size<e.tex.size?i:e.tex,thumb:e.thumb};return Gh(a)<=n?a:null}catch{return null}}var qh=`オフライン：変更は後で送られます`,Jh=`預け先の保管庫がいっぱいです`,Yh=`この端末の保存先がいっぱいです`,Xh=`端末のデータを読み書きできませんでした。ページを読み込み直してください`,Zh=`本日の利用上限に達しました`,Qh=`混み合っています。変更は後で送られます`,$h=`うまくいきませんでした。変更は後で送られます`,eg=`この展示室の学芸員ではなくなったか、展示室がなくなりました`,tg=`預け先に展示室が見つかりませんでした。展示室はこの端末に残しました（共有はやめた状態です）`,ng=`大きすぎて送れない写真があります。その作品はこの端末だけに残り、未共有です`,rg=`他の人が外した作品への変更は反映されませんでした`,ig=`この展示室は今、館長と副館長だけが飾れます`,ag=`権限がないため、変更は取り消されました`,og=`一部の変更を反映できませんでした`,sg=new Map,cg=`何度試しても送れない変更があったため、その変更をあきらめて、最新の内容に合わせました。作品はこの端末に残しています`,lg=`作品を掛けられませんでした。もう一度お試しください。`,ug={offline:qh,rate_limited:Qh,daily_limit:Zh,storage_full:Jh,device_full:Yh,device:Xh,server:$h},dg=async()=>{await Hf(await zf())},fg=new Map;function pg(e,t={}){let n=fg.get(e);if(n)return n.queued||=new Promise(e=>{n.waiter={deps:t,resolve:e}}),n.queued;let r={};return fg.set(e,r),new Promise(n=>{(async()=>{for(n(await hg(e,t));;){let t=r.waiter;if(!t){fg.delete(e);return}r.waiter=void 0,r.queued=void 0,t.resolve(await hg(e,t.deps))}})()})}function mg(e){return e instanceof $?e:e instanceof N?new $(`device_full`,Yh,0):se(e)?new $(`device`,I(e),0):new $(`server`,df,0)}async function hg(e,t){let n=globalThis.navigator?.locks;return n?n.request(`watashi-sync-`+e,{ifAvailable:!0},async n=>n?gg(e,t):{changed:!1,notes:[],lost:!1,skipped:!0}):gg(e,t)}async function gg(e,t){let n={changed:!1,notes:[],lost:!1};try{await bg(e,t,n)}catch(e){if(e instanceof _g)return n;n.error=mg(e);let t=ug[n.error.code]??(n.error.code===`storage`?`預け先の保管庫がいっぱいです`:void 0);t&&!n.notes.includes(t)&&n.notes.push(t)}return n}var _g=class extends Error{},vg=(e,t)=>{e.notes.includes(t)||e.notes.push(t)},yg=[`full`,`tex`,`thumb`];async function bg(e,n,r){if(await Bf()===`revoked`){r.error=new $(`unauthorized`,Sf,401);return}let i=await z(e);if(!i?.remote||i.remote.state!==`live`)return;let a=n.api??Qf(),o=i.remote.id,s=new Set,c=sh(e),l=!1,u=async()=>{try{await(n.onUnauthorized??dg)()}catch{}},d=async()=>{if(i.remote?.role===`owner`){let t=await z(e);throw await De(e,{dropImageIds:t?await Vh(t):new Set}),r.lost=!0,r.changed=!0,vg(r,tg),new _g}throw await H([e]),r.lost=!0,r.changed=!0,vg(r,eg),new _g},f=async n=>{await Ee(e,e=>e.placements.some(e=>e.id===n)?t({...e,placements:e.placements.filter(e=>e.id!==n)}):null)&&(r.changed=!0)},p=async(e,t)=>{let r=await at(e),i=await Promise.all(yg.map(t=>Ze(e,t)));if(!r||i.some(e=>!e)){if(t)throw new $(`invalid`,`写真が端末に見つかりません。`,0);return}let c=await Kh({full:i[0],tex:i[1],thumb:i[2]},n.reencode??Ge);if(!c)throw new $(`too_big`,ng,0);try{await a.uploadImage(o,{id:e,width:r.width,height:r.height},c)}catch(e){throw e instanceof $&&(e.code===`too_big`||e.status===413)?new $(`too_big`,ng,0):e}s.add(e)},m=async(e,t)=>{if(s.has(e)&&!t.some(t=>t.kind===`put`&&t.placement.imageId===e))try{await a.deleteImage(o,e)}catch{}},h=async t=>{let n=!1;return await Ee(e,e=>{let r=e.remote?.me;if(!r)return null;let i=e.placements.findIndex(e=>e.id===t.id);if(i<0||e.placements[i].sent)return null;n=!0;let a=[...e.placements];return a[i]={...a[i],sent:!0,...a[i].addedBy===void 0?{addedBy:r}:{}},{...e,placements:a}},!1),n},g=async(t,n=ng)=>{await Ee(e,e=>{let n=e.placements.findIndex(e=>e.id===t);if(n<0)return null;let{addedBy:r,addedByName:i,sent:a,...o}=e.placements[n],s=[...e.placements];return s[n]=o,{...e,placements:s}},!1),r.changed=!0,vg(r,n)},_=new Set,v=n.pullOnly?[]:await Ih(e);for(let t=0;t<v.length;t++){let{key:s,op:c}=v[t],y=v.slice(t+1).map(e=>e.op),b=!1;try{if(c.kind===`put`&&_.has(c.placement.imageId)){await g(c.placement.id),await Lh(s);continue}if(c.kind===`image`)await p(c.imageId,!1);else if(c.kind===`put`){b=await h(c.placement);try{await a.putPlacement(o,c.placement)}catch(e){if(!(e instanceof $)||e.code!==`image_missing`)throw e;await p(c.placement.imageId,!0),await a.putPlacement(o,c.placement)}}else if(c.kind===`delete`)try{await a.deletePlacement(o,c.placementId)}catch(e){if(!(e instanceof $)||e.code!==`gone`)throw e}else await a.patchMuseum(o,c.patch)}catch(t){let p=mg(t),h=p.code;if(h===`too_big`){c.kind===`image`?(_.add(c.imageId),vg(r,ng)):c.kind===`put`&&(_.add(c.placement.imageId),await g(c.placement.id)),await Lh(s);continue}if(h===`not_found`){let t=await z(e);try{await a.changes(o,t?.remote?.seq??0)}catch(e){let t=mg(e);if(t.code===`not_found`)return d();if(t.code===`unauthorized`)throw r.error=t,await u(),new _g;h=t.code,r.error=t}if(h===`not_found`){if(c.kind===`delete`){await Lh(s);continue}h=`invalid`}}if(h===`unauthorized`)throw r.error=p,await u(),new _g;if(h===`server`&&p.status===500){let e=(n.now??Date.now)(),t=await Rh(s,e).catch(()=>null);if(t&&t.count>=20&&e-t.first>=864e5){await Lh(s),c.kind===`put`?await g(c.placement.id,cg):vg(r,cg),l=!0;continue}}if(ug[h]&&!(h===`offline`&&p.status>=400&&p.status<500&&p.status!==429))throw r.error??=p,vg(r,ug[h]),new _g;if(![`capacity`,`gone`,`forbidden`,`invalid`,`image_missing`].includes(h)){let e=(sg.get(s)??0)+1;if(e<5)throw sg.set(s,e),r.error??=p,new _g;sg.delete(s),await Lh(s),l=!0,vg(r,og);continue}if(await Lh(s),h===`capacity`&&c.kind===`put`)await f(c.placement.id),vg(r,`この展示室は${ut(i.layoutId).capacity}枚までです`),await m(c.placement.imageId,y);else if(h===`gone`)c.kind===`put`&&(await f(c.placement.id),vg(r,rg),await m(c.placement.imageId,y));else if(h===`forbidden`||h===`invalid`||h===`image_missing`){c.kind===`put`&&await m(c.placement.imageId,y);let e=h===`forbidden`&&p.message.trim().replace(/。$/,``)===`この展示室は今、館長と副館長だけが飾れます`;c.kind===`image`?vg(r,e?ig:og):(l=!0,h===`forbidden`?vg(r,e?ig:ag):vg(r,c.kind===`put`&&b?lg:og))}continue}if(sg.delete(s),!await Lh(s)&&c.kind===`put`){let t=await Ih(e);!((await z(e))?.placements??[]).some(e=>e.id===c.placement.id)&&!t.some(e=>e.op.kind===`put`&&e.op.placement.id===c.placement.id||e.op.kind===`delete`&&e.op.placementId===c.placement.id)&&await Fh(e,{kind:`delete`,placementId:c.placement.id})}}let y=await z(e);if(!y?.remote)return;let b,x,S=y.remote.seq===0;try{l||S?b=await a.getMuseum(o):x=await a.changes(o,y.remote.seq)}catch(t){let n=mg(t);if(n.code===`not_found`)return d();if(r.error=n,n.code===`unauthorized`)throw await u(),new _g;let i=await Ih(e);throw ug[n.code]&&i.length>0&&vg(r,ug[n.code]),new _g}let C=eh((b??x).likes,(b??x).liked);C&&(r.likes=C),await rt(e,Xm(b?b.images:x.images));let w,T,E=await Mh(e,(t,n)=>{if(T=t,!t.remote)return null;let r=b?Eh(t,b,n):x,{likes:i,liked:a,...o}=r,s=Dh(t,ch(e,c)?r:o,n);w=s;let l=b&&s.museum.remote?{...s.museum,remote:{...s.museum.remote,me:b.me}}:s.museum;if(l.remote?.state===`live`){let e=new Set(n.flatMap(e=>e.kind===`put`?[e.placement.id]:[])),t=l.placements.filter(t=>e.has(t.id)||_h(t,e)).length;l.remote.works!==t&&(l={...l,remote:{...l.remote,works:t}})}return{museum:l,touch:!1,dropPlacements:s.dropPending}});if(!E||!w||!T)return;let D=w;(D.added.length>0||D.removed.length>0||D.changed.length>0||D.settings||E.remote?.role!==T.remote?.role||E.remote?.members!==T.remote?.members)&&(r.changed=!0,await Ee(e,e=>({...e}),!0)),S||xg(r,D,T,E.remote?.me??``,b!==void 0)}function xg(e,t,n,r,i){let a=(t,n)=>{let r=new Map;for(let e of t)r.set(e,(r.get(e)??0)+1);for(let[t,i]of r)vg(e,n(t,i))};a(t.added.filter(e=>e.addedBy!==r).map(e=>e.addedByName??``),(e,t)=>`${e===``?`誰か`:e}さんが作品を${t>1?`${t}点`:``}追加しました`),i||a(t.removed.map(e=>n.placements.find(t=>t.id===e)).filter(e=>!!e).map(e=>e.addedBy===r?`\0me`:e.addedByName??``),(e,t)=>{let n=t>1?`作品が${t}点外されました`:`作品が外されました`;return e===`\0me`?`あなたの${n}`:e===``?n:`${e}さんの${n}`})}var Sg=`写真が大きすぎて送れませんでした。`,Cg=e=>e>0?`${e}枚は大きすぎて送れませんでした。その作品はこの端末だけに残ります（未共有）。`:``,wg=new Map,Tg=e=>wg.get(e)??0,Eg=e=>e instanceof $&&e.code===`too_big`,Dg=e=>e>0?`${e}枚は送れませんでした。その作品はこの端末だけに残ります（未共有）。`:``,Og=new Map,kg=e=>Og.get(e)??0,Ag=e=>e instanceof $&&e.code===`invalid`,jg=`合言葉を入力してください。`,Mg=`合言葉が変わったようです。新しい合言葉を入力してください。`;async function Ng(e,t,n){let r=(e??``).trim(),i=await n.createCode(),a=r||i||``;try{await t.checkCreateCode(a)}catch(e){throw e instanceof $&&e.code===`bad_code`&&a===``?new $(`bad_code`,jg,e.status):e instanceof $&&e.code===`bad_code`&&r===``&&i?(await n.forgetCreateCode(),new $(`bad_code`,Mg,e.status)):e}return a!==``&&a!==i&&await n.setCreateCode(a),a}var Pg=`通信できませんでした。電波の良いところで「続きから再開」を押してください。`,Fg=`預け先の保管庫がいっぱいで、写真を送れません。`,Ig=`この端末の保存先がいっぱいです。空きを作ってから、続きから再開してください。`,Lg=`本日の送信の上限に達しました。明日、続きから再開できます。`,Rg=`共有できる展示室の数の上限に達しています。`,zg=`この端末の登録は外されています。設定で、引き継ぎコードを入力するか、新しく始めてください。`,Bg=`この展示室が見つかりません。`;function Vg(e){if(!(e instanceof $))return se(e)?I(e):Pg;switch(e.code){case`offline`:return Pg;case`storage_full`:return Fg;case`device_full`:return Ig;case`daily_limit`:return Lg;case`full`:return/[぀-ヿ㐀-鿿]/.test(e.message)?e.message:Rg;case`unauthorized`:return zg;default:return e.message}}function Hg(e){switch(e.phase){case`creating`:return`展示室を用意しています…`;case`images`:return`写真を送っています ${e.done} / ${e.total}`;case`placements`:return`作品を並べています…`;case`finishing`:return`仕上げています…`}}function Ug(e){let t=e.total>0?Math.min(1,Math.max(0,e.done/e.total)):0;switch(e.phase){case`creating`:return .05;case`images`:return .1+.7*t;case`placements`:return .8+.15*t;case`finishing`:return .97}}function Wg(e){return e instanceof $?e:e instanceof N?new $(`device_full`,Ig,0):se(e)?new $(`device`,I(e),0):new $(`server`,df,0)}var Gg=new Map,Kg=new Set;function qg(e){return Kg.add(e),()=>{Kg.delete(e)}}var Jg=e=>Gg.has(e),Yg=e=>Gg.get(e)?.last;function Xg(e,t){let n=Gg.get(e);return n?(n.listeners.add(t),t(n.last),n.promise):null}function Zg(e,t,n,r={}){let i=Xg(e,n);if(i)return i;let a={listeners:new Set([n]),last:{done:0,total:0,phase:`creating`},promise:Promise.resolve()},o=t=>{a.last=t;for(let e of[...a.listeners])try{e(t)}catch{}for(let n of[...Kg])try{n({localId:e,progress:t})}catch{}},s=(t,n=!1)=>{Gg.delete(e);for(let r of[...Kg])try{r({localId:e,progress:null,...t?{error:t}:{flipped:n}})}catch{}};return a.promise=(async()=>{let n;try{n=await o_(e,t,o,r)}catch(e){let t=Wg(e);throw s(t),t}s(void 0,n)})(),Gg.set(e,a),a.promise}var Qg=[`full`,`tex`,`thumb`],$g={floor:`wood`,wall:`white`};async function e_(e){let t=await at(e);if(!t)return null;for(let t of Qg)if(!await Ze(e,t))return null;return{id:e,width:t.width,height:t.height}}var t_=new Map,n_=(e,t)=>{let n=globalThis.navigator?.locks;return n?n.request(e,t):t()};function r_(e,t){let n=`watashi-create-${e}`,r=(t_.get(e)??Promise.resolve()).then(()=>n_(n,t),()=>n_(n,t)),i=r.catch(()=>{});return t_.set(e,i),i.then(()=>{t_.get(e)===i&&t_.delete(e)}),r}async function i_(e,t,n,r=``){return r_(e,async()=>{let i=await z(e);if(!i)throw new $(`invalid`,Bg,0);if(i.remote&&i.remote.id!==``)return i.remote.id;let a=i.remote?.creating!==void 0,o=a?i:await Ee(e,e=>e.remote?null:{...e,remote:{id:``,role:`owner`,seq:0,me:``,members:1,state:`sharing`,creating:{name:e.name,layoutId:e.layoutId}}},!1),s=o?.remote?.creating;if(!o||!s)throw new $(`invalid`,Bg,0);let c;if(a){let e=new Set((await Se()).flatMap(e=>e.remote&&e.remote.id!==``?[e.remote.id]:[]));c=(await n.listMuseums()).find(t=>t.role===`owner`&&t.workCount===0&&t.name===s.name&&t.layoutId===s.layoutId&&!e.has(t.id))?.id}if(c===void 0)try{c=(await n.createMuseum({name:s.name,layoutId:s.layoutId,theme:{...i.theme??$g},sign:i.sign!==!1,displayName:t,createCode:r})).id}catch(t){throw t instanceof $&&t.code!==`offline`&&t.code!==`server`&&await Ee(e,e=>{if(e.remote?.id!==``)return null;let{remote:t,...n}=e;return n},!1).catch(()=>{}),t}let l=c,u=await Ee(e,e=>e.remote?.id===``?{...e,remote:{id:l,role:`owner`,seq:0,me:``,members:1,state:`sharing`,uploaded:[]}}:null,!1);if(!u)throw new $(`invalid`,Bg,0);return u.remote.id})}var a_=(e,t)=>e.imageId===t.imageId&&e.wallId===t.wallId&&e.u===t.u&&e.v===t.v&&e.width===t.width&&e.frame===t.frame&&e.title===t.title&&e.caption===t.caption;async function o_(e,t,n,r){let i=r.identity??{status:Bf,deviceKey:zf,defaultName:Vf,setDefaultName:Wf,createCode:Gf,setCreateCode:Kf,forgetCreateCode:qf};n({done:0,total:0,phase:`creating`});let a=await z(e);if(!a)throw new $(`invalid`,Bg,0);if(a.remote?.state===`live`)return!1;if(a.remote&&a.remote.state!==`sharing`)throw new $(`invalid`,Bg,0);if(await i.status()===`revoked`)throw new $(`unauthorized`,Sf,401);let o=t,s=!a.remote||a.remote.id===``;if(s){let e=kf(t);if(!e.ok)throw new $(`invalid`,e.message,0);o=e.value}await i.deviceKey(),s&&await i.defaultName()===``&&await i.setDefaultName(o);let c=r.api??Qf(),l;if(s){let t=await Ng(r.createCode,c,i);try{l=await i_(e,o,c,t)}catch(e){throw e instanceof $&&e.code===`bad_code`?(await i.forgetCreateCode().catch(()=>{}),new $(`bad_code`,Mg,e.status)):e}}else l=a.remote.id;let u=new Map,d=async e=>(u.has(e)||u.set(e,await e_(e)),u.get(e)),f=new Set((await z(e))?.remote?.uploaded??a.remote?.uploaded??[]),p=new Set,m=new Map,h,g=[],_=null,v=new Set,y=new Set,b=new Set,x=async e=>{let t=await d(e),n=await Promise.all(Qg.map(t=>Ze(e,t))),i=await Kh({full:n[0],tex:n[1],thumb:n[2]},r.reencode??Ge);if(!i)throw new $(`too_big`,Sg,0);try{await c.uploadImage(l,{id:e,width:t.width,height:t.height},i)}catch(e){throw e instanceof $&&(e.code===`too_big`||e.status===413)?new $(`too_big`,Sg,0):e}},S=(e,t,n=`big`)=>{(n===`big`?y:b).add(t);for(let n of e.placements)n.imageId===t&&v.add(n.id)},C=e=>y.has(e)||b.has(e);for(let t=0;t<6;t++){let r=await z(e);if(!r)throw new $(`invalid`,Bg,0);let i=[];for(let e of r.placements)p.has(e.id)||v.has(e.id)||(await d(e.imageId)?i.push(e):v.add(e.id));if(t===0||i.length>0){let t=[...new Set(r.placements.filter(e=>!v.has(e.id)).map(e=>e.imageId))],a=t.filter(e=>f.has(e)).length;n({done:a,total:t.length,phase:`images`});for(let i of t)if(!(f.has(i)||C(i))){try{await x(i)}catch(e){if(Eg(e)||Ag(e)){S(r,i,Eg(e)?`big`:`refused`),n({done:++a,total:t.length,phase:`images`});continue}throw e}f.add(i),await Ee(e,e=>e.remote?{...e,remote:{...e.remote,uploaded:[...f]}}:null,!1),n({done:++a,total:t.length,phase:`images`})}n({done:0,total:i.length,phase:`placements`});let o=0;for(let e of i)if(!v.has(e.id)){try{await c.putPlacement(l,e)}catch(t){if(!(t instanceof $)||t.code!==`image_missing`)throw t;try{await x(e.imageId)}catch(t){if(Eg(t)||Ag(t)){S(r,e.imageId,Eg(t)?`big`:`refused`);continue}throw t}await c.putPlacement(l,e)}p.add(e.id),m.set(e.id,e),n({done:++o,total:i.length,phase:`placements`})}}n({done:0,total:0,phase:`finishing`});let a=(r.cover??[]).filter(e=>p.has(e));await c.patchMuseum(l,{name:r.name,...a.length>0?{cover:a}:{},signPos:r.signPos??null}),h=r.name,_=r.signPos??null,a.length>0&&(g=a);let s=await c.getMuseum(l),u=new Map(s.members.map(e=>[e.userId,e.name])),w=new Set(s.placements.map(e=>e.id)),T=!1;if(await Mh(e,e=>{if(e.remote?.id!==l||e.placements.some(e=>!p.has(e.id)&&!v.has(e.id)))return null;T=!0;let{uploaded:t,creating:n,...r}=e.remote,i=new Set(e.placements.map(e=>e.id)),a=e.placements.map(e=>w.has(e.id)&&!e.sent?{...e,sent:!0,addedBy:e.addedBy??s.me,addedByName:e.addedByName??u.get(s.me)??o}:e),c=[...[...w].filter(e=>!i.has(e)).map(e=>({kind:`delete`,placementId:e})),...a.filter(e=>{let t=m.get(e.id);return t!==void 0&&!a_(t,e)}).map(e=>({kind:`put`,placement:e}))],d={};e.name!==h&&(d.name=e.name),((e.signPos?.u??null)!==(_?.u??null)||(e.signPos?.v??null)!==(_?.v??null))&&(d.signPos=e.signPos??null);let f=(e.cover??[]).filter(e=>p.has(e));return(f.length!==g.length||f.some((e,t)=>e!==g[t]))&&(d.cover=f),Object.keys(d).length>0&&c.push({kind:`settings`,patch:d}),{touch:!1,museum:{...e,placements:a,remote:{...r,role:s.role,seq:s.seq,me:s.me,members:s.members.length,state:`live`}},ops:c}}),T)return wg.set(e,y.size),Og.set(e,b.size),await pg(e,{api:c}),!0;if(!await z(e))throw new $(`invalid`,Bg,0)}throw new $(`server`,df,0)}var s_=`写真を取り込めませんでした。共有はそのままです。電波の良いところでもう一度お試しください。`,c_=`この端末の保存先がいっぱいで、写真を取り込めませんでした。共有はそのままです。空きを作ってからもう一度お試しください。`,l_=3,u_=3,d_=`別のウィンドウで同期しているため、最新の内容を取り込めませんでした。共有はそのままです。少し待ってからもう一度お試しください。`,f_=`共有をやめるのが途中です。「共有をやめるのを続ける」から、もう一度進めてください。`,p_=`送信が終わってからお試しください。`,m_=`共有をやめるのを取りやめました。共有はそのままです。`,h_=e=>`${e}枚の写真は取り戻せませんでした。その写真の作品は、端末の展示室から外れます。それでも共有をやめますか？`,g_=e=>`送れていない変更が${e}件あります。送らないまま共有をやめます。`,__=[`full`,`tex`,`thumb`];async function v_(e,t=()=>{},n={}){if(Jg(e))throw new $(`busy`,p_,0);let r=await z(e);if(!r?.remote)throw new $(`invalid`,hp,0);let i=n.api??Qf(),a=n.ensureImage??Bh,o=r.remote.id;if(o===``){await De(e);return}let s=r.remote.state===`stopping`;if(r.remote.state===`live`||s){try{await i.changes(o,r.remote.seq)}catch(t){if(t instanceof $&&t.code===`not_found`){let t=await Vh(r);if(t.size>0&&!await n.confirmMissing?.(t.size))throw new $(`cancelled`,m_,0);await De(e,{dropImageIds:t});return}if(s)throw t}if(s){if(n.localOnly)throw new $(`pending`,f_,0);await Ee(e,e=>e.remote?.state===`stopping`?{...e,remote:{...e.remote,state:`live`}}:null,!1)}t({phase:`syncing`,done:0,total:0});let a=await pg(e,{api:i});for(let t=0;a.skipped&&t<u_;t++)await(n.pause??(e=>new Promise(t=>setTimeout(t,e))))(400*(t+1)),a=await pg(e,{api:i});if(a.skipped)throw new $(`busy`,d_,0);if(a.lost){if(!(await z(e))?.remote)return;throw new $(`not_found`,hp,404)}if(a.error){if(a.error.code!==`server`||(await Ih(e)).length===0)throw a.error;let t=await pg(e,{api:i,pullOnly:!0});if(t.skipped)throw new $(`busy`,d_,0);if(t.lost){if(!(await z(e))?.remote)return;throw new $(`not_found`,hp,404)}if(t.error)throw t.error}}let c=await z(e);if(!c?.remote)throw new $(`invalid`,hp,0);let l=new Set((await Ih(e)).flatMap(e=>e.op.kind===`put`?[e.op.placement.id]:[])),u=[...new Set(c.placements.filter(e=>_h(e,l)).map(e=>e.imageId))],d=0,f=new Set;t({phase:`photos`,done:d,total:u.length});for(let e of u){for(let t of __){let n;try{n=await a(c,e,t,{api:i})}catch(e){if(e instanceof N)throw new $(`storage_full`,c_,0);n=void 0}if(n)continue;let r=!1;try{await i.imageBlob(o,e,t)}catch(e){r=e instanceof $&&e.code===`not_found`}if(!r)throw new $(`photos`,s_,0);f.add(e);break}t({phase:`photos`,done:++d,total:u.length})}if(f.size>0&&!await n.confirmMissing?.(f.size))throw new $(`cancelled`,m_,0);let p=(await Ih(e)).length;if(p>0&&!await n.confirmUnsent?.(p))throw new $(`cancelled`,m_,0);await Ee(e,e=>e.remote&&e.remote.state!==`stopping`?{...e,remote:{...e.remote,state:`stopping`}}:null,!1),t({phase:`deleting`,done:0,total:0});try{await i.deleteMuseum(o)}catch(t){if(!(t instanceof $&&t.code===`not_found`)){let n=r.remote.state===`stopping`?`live`:r.remote.state;throw t instanceof $&&t.code!==`offline`&&t.code!==`server`&&await Ee(e,e=>e.remote?.state===`stopping`?{...e,remote:{...e.remote,state:n}}:null,!1).catch(()=>{}),t}}let m;for(let t=0;t<l_;t++)try{await De(e,{dropImageIds:f});return}catch(e){m=e,await(n.pause??(e=>new Promise(t=>setTimeout(t,e))))(150*(t+1))}throw m}async function y_(e,t={}){if(Jg(e))throw new $(`busy`,p_,0);let n=await z(e);if(!n?.remote||n.remote.id===``)throw new $(`invalid`,hp,0);let r=t.api??Qf(),i=n.remote.me||(await r.session()).userId;try{await r.removeMember(n.remote.id,i)}catch(e){if(!(e instanceof $)||e.code!==`not_found`)throw e}await H([e])}async function b_(e={}){let t=!1,n;try{n=await Se()}catch{return!1}for(let r of n)if(!(r.remote?.state!==`stopping`||Jg(r.id)))try{await v_(r.id,()=>{},{...e,localOnly:!0}),t=!0}catch{}return t}var x_=`一部の展示室は、新しい版のアプリで作られているため、まだ開けません。アプリを最新にしてください。`,S_=!1,C_=!1;function w_(){let e=S_&&!C_?x_:``;return e&&(C_=!0),S_=!1,e}function T_(e,t){let n=e.remote?.id===``?e.remote.creating:void 0;return n!==void 0&&t.role===`owner`&&t.workCount===0&&n.name===t.name&&n.layoutId===t.layoutId}function E_(e,t){if(!Array.isArray(t))return{create:[],check:[]};let n=new Set(e.flatMap(e=>e.remote?[e.remote.id]:[])),r=new Set(t.map(e=>e.id));return{create:t.filter(t=>Rm(t.layoutId)&&!n.has(t.id)&&!e.some(e=>T_(e,t))),check:e.filter(e=>e.remote?.state===`live`&&!r.has(e.remote.id)).map(e=>e.id)}}function D_(e,t){if(!Array.isArray(t))return[];let n=new Map(t.map(e=>[e.id,e])),r=[];for(let t of e){let e=t.remote?.state===`live`?n.get(t.remote.id):void 0;if(!e)continue;let i=$m(e.likes,e.liked),a=th(t.remote),o={likes:i.likes??a.likes,liked:i.liked??a.liked};i.likes===void 0&&i.liked===void 0||o.likes===a.likes&&o.liked===a.liked&&t.remote.likes!==void 0||r.push({id:t.id,...o})}return r}function O_(e,t){if(!Array.isArray(t))return[];let n=new Map(t.map(e=>[e.id,e])),r=[];for(let t of e){let e=t.remote?.state===`live`?n.get(t.remote.id):void 0;e&&(t.remote.works!==e.workCount||t.remote.members!==e.memberCount)&&r.push({id:t.id,works:e.workCount,members:e.memberCount})}return r}function k_(e,t){if(!Array.isArray(t))return[];let n=new Map(t.map(e=>[e.id,e])),r=[];for(let t of e){let e=t.remote?.state===`live`?n.get(t.remote.id):void 0;e?.visibility!==void 0&&e.visibility!==(t.visibility??`members`)&&r.push({id:t.id,visibility:e.visibility})}return r}function A_(e,t){let{visibility:n,...r}=e;return t===`public`?{...r,visibility:`public`}:r}function j_(e){return xe(t=>t.some(t=>t.remote?.id===e.id||T_(t,e)),e.name,e.layoutId,e.theme,{sign:e.sign,...e.visibility===`public`?{visibility:`public`}:{},remote:nh({id:e.id,role:e.role,seq:0,me:``,members:e.memberCount,works:e.workCount,state:`live`},$m(e.likes,e.liked))})}var M_=null;function N_(e={}){return M_??=P_(e).catch(()=>!1).finally(()=>{M_=null})}async function P_(e){if(!ve||await Bf()!==`active`)return!1;let t=e.api??Qf(),n=await b_({api:t}).catch(()=>!1),r;try{let e=await t.listMuseums();Jm(e)&&(S_=!0),r=Ym(e)}catch{return n}if(r===null)return n;let i=await Se(),{create:a,check:o}=E_(i,r),s=!1;for(let e of D_(i,r))await Ee(e.id,t=>t.remote?.state===`live`?{...t,remote:nh(t.remote,e)}:null,!1).catch(()=>void 0)&&(s=!0);for(let e of O_(i,r))await Ee(e.id,t=>t.remote?.state===`live`?{...t,remote:{...t.remote,works:e.works,members:e.members}}:null,!1).catch(()=>void 0)&&(s=!0);for(let e of k_(i,r))await Ee(e.id,t=>t.remote?.state===`live`&&(t.visibility??`members`)!==e.visibility?A_(t,e.visibility):null,!1).catch(()=>void 0)&&(s=!0);let c=[...o];for(let e of a){let t=await j_(e);t&&c.push(t.id)}let l=n||s||c.length>o.length;for(let e of c){let n=await pg(e,{api:t});(n.changed||n.lost)&&(l=!0)}return l}var F_=[`storage`,`install`,`coach`,`tip`],I_=class{current=null;pending=[];get isOpen(){return this.current!==null}add(e){return this.pending.push(e),this.pump(),()=>this.cancel(e)}cancel(e){let t=this.pending.indexOf(e);if(t>=0){this.pending.splice(t,1);return}let n=this.current;if(n&&n.n===e){n.finished=!0,this.current=null;try{n.close?.()}finally{this.pump()}}}pump(){for(;!this.current&&this.pending.length>0;){let e=0;for(let t=1;t<this.pending.length;t++)F_.indexOf(this.pending[t].kind)<F_.indexOf(this.pending[e].kind)&&(e=t);let[t]=this.pending.splice(e,1),n={n:t,finished:!1,close:null};this.current=n,n.close=t.show(()=>{n.finished||(n.finished=!0,this.current===n&&(this.current=null),this.pump())})}}};function L_(e,t,n){return r=>e()?t(r):(n?.(),r(),()=>{})}function R_(){try{return window.localStorage}catch{return null}}var z_=new WeakMap,B_=new Set;function V_(e){if(!e)return B_;let t=z_.get(e);return t||(t=new Set,z_.set(e,t)),t}function H_(e,t){let n=t??R_();try{if(!n)throw Error(`no storage`);return n.getItem(e)===null&&(n.setItem(e,`1`),!0)}catch{let t=V_(n);return!t.has(e)&&(t.add(e),!0)}}function U_(e,t,n){let r=n??R_();if(!r)return!1;try{let n=Number(r.getItem(e)),i=Number.isFinite(n)&&n>0?n:0;return i>=t?!1:(r.setItem(e,String(i+1)),!0)}catch{return!1}}function W_(){try{return navigator.standalone===!0||window.matchMedia?.(`(display-mode: standalone)`).matches===!0}catch{return!1}}function G_(e=navigator.userAgent,t=navigator.platform,n=navigator.maxTouchPoints){return/iPhone|iPad|iPod/.test(e)||t===`MacIntel`&&n>1}var K_=`写真はこの端末のブラウザの中だけに保存され、外には送られません。ブラウザのデータを消すと美術館も消えます。`;function q_(e){return e?`共有ボタン → “ホーム画面に追加”`:`ブラウザのメニューから“ホーム画面に追加”`}function J_(e=G_()){return`ホーム画面に追加しておくと、美術館が消えにくくなります。${q_(e)}`}var Y_=`wb.notice.storage`,X_=`http://www.w3.org/2000/svg`;function Z_(e,t){let n=document.createElementNS(X_,e);for(let[e,r]of Object.entries(t))n.setAttribute(e,r);return n}function Q_(e,t,n,r){let i=X(`div`,`notice-backdrop`),a=X(`div`,t);a.setAttribute(`role`,`alertdialog`),a.setAttribute(`aria-modal`,`true`),a.setAttribute(`aria-label`,e);let o=!1,s=()=>{o||(o=!0,i.remove())},c=X(`div`,`notice-body`);return c.append(...n),a.append(c,Z(`btn primary notice-ok`,`わかりました`,()=>{o||(s(),r?.())})),i.appendChild(a),Rd(i),Id().appendChild(i),s}function $_(e,t){return Q_(`お知らせ`,`notice`,[X(`p`,`notice-text`,e)],t)}var e1=`wb.notice.owner-tip`,t1=`機種変更に備えて、設定で引き継ぎコードを控えるか、誰かを副館長にしておくと安心です。`;function n1(e){let t=Z_(`svg`,{viewBox:`0 0 32 32`,class:`coach-icon`,"aria-hidden":`true`}),n={fill:`none`,stroke:`currentColor`,"stroke-width":`1.4`,"stroke-linecap":`round`,"stroke-linejoin":`round`},r={class:`coach-gold`,fill:`none`,"stroke-width":`1.6`,"stroke-linecap":`round`,"stroke-linejoin":`round`};return e===`wall`?t.append(Z_(`rect`,{x:`4`,y:`5`,width:`24`,height:`22`,rx:`1.5`,...n}),Z_(`circle`,{cx:`16`,cy:`16`,r:`6.5`,...r}),Z_(`path`,{d:`M16 12.8v6.4M12.8 16h6.4`,...r})):t.append(Z_(`rect`,{x:`7`,y:`7`,width:`18`,height:`18`,rx:`1`,...n}),Z_(`path`,{d:`M10 21l4.5-5 3 3 2-2 2.5 4`,...n}),Z_(`path`,{d:`M4 10V4h6M28 22v6h-6`,...r})),t}function r1(e){let t=(e,t)=>{let n=X(`div`,`coach-row`),[r,i]=t.split(` → `),a=X(`span`,`coach-text`);return a.append(X(`span`,`coach-part`,`${r} →`),` `,X(`span`,`coach-part`,i)),n.append(n1(e),a),n};return Q_(`飾りかた`,`notice coach`,[X(`h2`,`coach-title`,`飾りかた`),t(`wall`,`壁をタップ → 写真を選んで飾る`),t(`art`,`作品をタップ → 位置・大きさ・額縁を変える`)],e)}var i1=new I_,a1=`2026年12月24日 制定`,o1=[{kind:`lead`,title:`はじめにお読みください`,text:`共有した写真の流出や消失、写っている人の肖像権・個人情報などをめぐるトラブルについて、運営者は責任を負いません（詳しくは第6条）。写真の共有は、ご自身の判断と責任で行ってください。`},{kind:`article`,text:`第1条（このサービスについて）`},{kind:`list`,items:[`この規約は、とても黒豆（以下「運営者」といいます）が提供するウェブサービス「わたし美術館」（以下「本サービス」といいます）の利用条件を定めるものです。本サービスは個人が運営しています。`,`本サービスを利用する方（以下「利用者」といいます）は、この規約に同意したうえで利用するものとします。`,`本サービスは無料で利用できます。`]},{kind:`article`,text:`第2条（写真の保存場所）`},{kind:`list`,items:[`共有していない展示室の写真とデータは、利用者の端末のブラウザの中だけに保存され、運営者のサーバーには送られません。`,`端末の中のデータは、ブラウザのデータの消去、端末の故障や機種変更などで失われることがあります。運営者はこれを復元できません。`,`展示室を共有すると、その展示室の写真とデータに限り、運営者が利用する外部のクラウドサービス（Cloudflare）に保存されます。`,`本サービスが保存するのは縮小した写真です。元の写真は、利用者が自分で保管してください。`]},{kind:`article`,text:`第3条（共有と公開の範囲）`},{kind:`list`,items:[`共有した展示室は、初めは「限定公開」で、館長が招いた人だけが見られます。`,`館長と副館長は、展示室を「全体公開」にできます。全体公開の展示室は、鑑賞用リンクを知っている人なら誰でも、登録なしで見ることができます。`,`展示室を誰に見せるか、誰を招くか、鑑賞用リンクを誰に伝えるかは、館長と副館長が自分の責任で決めるものとします。`,`「保存」ボタンを出さない設定にしても、見た人が画面の撮影（スクリーンショット）などで写真を手元に残すことは防げません。鑑賞用リンクが、伝えた相手から別の人へ転送されることも防げません。`,`一度見られた写真や保存された写真は、展示室を限定公開に戻したり、写真を外したりしても、相手の手元から消すことはできません。`]},{kind:`article`,text:`第4条（写真の権利と、写っている人への配慮）`},{kind:`list`,items:[`共有した写真の著作権は、その写真を飾った利用者または正当な権利者に残り、運営者は取得しません。`,`利用者は、自分で撮った写真、または権利を持つ人の了解を得た写真だけを共有できます。`,`利用者は運営者に対し、本サービスで写真を表示し届けるために必要な範囲（保存、縮小、送信）で、共有した写真を無償で利用することを許諾します。運営者は、共有された写真をこの目的以外に使わず、第三者に販売せず、AIの学習用データとして利用または提供しません。`,`人が写っている写真を共有するときは、写っている本人の了解を得てください。本人が未成年の場合は、保護者の了解も得てください。了解を得る責任は、その写真を飾った利用者にあります。`,`本サービスは、共有する写真から位置情報（Exif）を取り除きます。ただし、写り込んだ風景、建物、表札などから、撮影した場所や住まいが分かることがあります。知られたくない場所が分かる写真は、共有する前に利用者自身で確認してください。`]},{kind:`article`,text:`第5条（飾れないもの）`},{kind:`text`,text:`共有する展示室には、次のものを飾ることができません。`},{kind:`list`,items:[`法令に違反するもの、他人の著作権、肖像権、プライバシーその他の権利を侵害するもの`,`本人の了解なく撮影された写真（盗撮）`,`性的な写真や画像、および18歳未満の人物の肌の露出が多い写真`,`他人の住所、連絡先、身分証など、個人を特定できる情報が読み取れるもの`,`特定の人を傷つけ、またはおとしめる目的のもの`,`そのほか、運営者が不適切と合理的に判断するもの`]},{kind:`text`,text:`また、本サービスやサーバーに過度な負荷をかける行為、不正にアクセスする行為、共有された写真を機械的に集める行為はできません。`},{kind:`text`,text:`運営者は、この規約に反する写真や展示室を、事前に知らせることなく非公開または削除できます。`},{kind:`article`,text:`第6条（流出・消失と責任の範囲）`},{kind:`list`,items:[`写真を共有した時点で、その写真は招いた人（全体公開の場合は鑑賞用リンクを知っているすべての人）が見られる状態になります。知られて困る写真や、写っている人の了解を得ていない写真は、共有しないでください。`,`運営者は、共有された写真を守るために合理的な範囲で対策をします。ただし、本サービスは個人が外部の無料のクラウドサービスを使って運営しており、不正アクセス、障害、設定の誤り、リンクの転送、見た人による保存や撮影などによって写真が流出し、または広まらないことを保証できません。`,`共有した写真について、写っている人の肖像権やプライバシー、個人情報、著作権などをめぐって第三者との間で問題が起きた場合、その写真を飾った利用者が自分の責任で解決するものとし、運営者は責任を負いません。`,`運営者は、本サービスが止まらないこと、不具合がないこと、写真やデータが失われないことを保証しません。運営者はバックアップを保証せず、失われたデータを復元する義務を負いません。`,`運営者は、本サービスの利用によって利用者に生じた損害（写真の流出や消失によるものを含みます）について、運営者の故意または重大な過失による場合を除き、責任を負いません。`]},{kind:`article`,text:`第7条（共有のやめ方、サービスの終了とデータ）`},{kind:`list`,items:[`利用者は、いつでも写真を外し、または展示室の共有をやめることができます。サーバーから写真が消えるまで、しばらく時間がかかることがあります。`,`運営者は、本サービスの内容を変更し、保守や障害などのために一時的に止めることがあります。`,`運営者は、本サービスまたは共有の機能を終了することがあります。終了する場合、できる限り10日前までに本サービス上で知らせます。ただし、運営者の病気や事故、外部サービスの停止など、知らせることができない事情がある場合を除きます。`,`終了後、運営者はサーバーにある写真とデータを30日以内に削除し、その後の返還には応じられません。`]},{kind:`article`,text:`第8条（規約の変更）`},{kind:`list`,items:[`運営者は、必要がある場合、合理的な範囲でこの規約を変更することができます。`,`変更するときは、変更後の内容と適用を始める日を、事前に本サービス上で知らせます。適用を始めた日以後に本サービスを利用した方は、変更後の規約に同意したものとみなします。`]},{kind:`article`,text:`第9条（準拠法、管轄、連絡先）`},{kind:`list`,items:[`この規約の準拠法は日本法とします。`,`本サービスに関する紛争は、運営者の住所地を管轄する裁判所を第一審の専属的合意管轄裁判所とします。`,`本サービスについての連絡は、メール（very.blacksoybean@gmail.com）で受け付けます。個人による運営のため、返信に日数がかかることがあります。`]}],s1=`プライバシーについて`,c1=`2026年12月24日 制定`,l1=[{kind:`lead`,title:`はじめに`,text:`本サービスには会員登録がなく、運営者は利用者の本名やメールアドレスを取得しません（保存するのは、利用者が決めた表示名だけです）。共有していない展示室の写真は、利用者の端末の外に出ません。共有した展示室の写真に限り、運営者のサーバーに保存されます。広告やアクセス解析は入れていません。`},{kind:`article`,text:`第1条（共有していない展示室）`},{kind:`list`,items:[`公開範囲が「自分だけ」の展示室と写真は、利用者の端末のブラウザの中だけに保存されます。`,`これらは、運営者にも、ほかの人にも送られません。`]},{kind:`article`,text:`第2条（共有したときに保存するもの）`},{kind:`text`,text:`公開範囲を「限定公開」または「全体公開」にした展示室について、運営者は次のものをサーバーに保存します。`},{kind:`list`,items:[`展示室の名前、間取り、内装`,`飾った写真（送る前に縮小し、撮影場所などの付帯情報（Exif）を取り除きます）`,`作品の題名と説明`,`利用者が入力した表示名`,`端末を見分けるための合鍵（本サービスが自動で作るランダムな文字列です。サーバーには、元に戻せない形に変えたものだけを保存します）`,`♡を押した記録`]},{kind:`article`,text:`第3条（保存しないもの）`},{kind:`text`,text:`運営者は、次のものを取得せず、保存しません。`},{kind:`list`,items:[`氏名、メールアドレス、電話番号、パスワード（本サービスには会員登録がありません）`,`写真に付いていた位置情報`,`広告やアクセス解析のための記録（本サービスには入れていません。Cookie も使いません）`]},{kind:`article`,text:`第4条（接続元（IP アドレス））`},{kind:`list`,items:[`運営者は、使いすぎやいたずらを防ぐため、接続元ごとに操作の回数を数えて記録します。`,`この記録は、写真や表示名と結び付けません。`]},{kind:`article`,text:`第5条（通報）`},{kind:`list`,items:[`全体公開の展示室が通報されたとき、運営者が保存するのは、選ばれた理由と、書かれた説明だけです。`,`通報した人の名前、連絡先、端末の情報は記録しません。`]},{kind:`article`,text:`第6条（端末に保存するもの）`},{kind:`list`,items:[`本サービスは、展示室と写真、合鍵、表示名、♡した展示室の一覧、利用規約に同意した記録を、利用者の端末のブラウザの保存領域に保存します。`,`ブラウザで本サービスのデータを消去すると、これらはすべて失われます。共有していない展示室は、運営者も復元できません。`]},{kind:`article`,text:`第7条（見ることができる人）`},{kind:`list`,items:[`限定公開の展示室は、館長が招いた人が見ることができます。`,`全体公開の展示室は、鑑賞用リンクを知っている人なら誰でも見ることができます。`,`運営者は、本サービスを動かす立場上、サーバーに保存されたものを見ることができます。運営者がこれを見るのは、通報への対応や不具合の調査など、必要な場合に限ります。`,`運営者は、保存したものを第三者に販売せず、提供しません。ただし、法令に基づいて求められた場合を除きます。`]},{kind:`article`,text:`第8条（利用している外部のサービス）`},{kind:`list`,items:[`運営者は、写真とデータの保存に外部のクラウドサービス（Cloudflare）を、本サービスの配信に GitHub Pages を利用しています。`,`これらのサービスが、それぞれの方針に基づいて接続の記録を取ることがあります。`]},{kind:`article`,text:`第9条（消去）`},{kind:`list`,items:[`館長が「共有をやめる」を行うと、その展示室の写真と記録はサーバーから消去されます。`,`招かれた展示室から「抜ける」を行うと、その利用者の参加の記録が消去されます。その利用者が飾った作品は、展示室に残ります。`,`すでに見た人の手元に残ったもの（保存された写真や画面の撮影など）は、消去できません。`]},{kind:`article`,text:`第10条（問い合わせ、内容の変更）`},{kind:`list`,items:[`この説明についての問い合わせは、利用規約に記載の連絡先で受け付けます。`,`内容を変更したときは、本サービス上で知らせます。`]}],u1=`利用規約`,d1=`写真を上げると、利用規約に同意したものとみなします`;function f1(e,t){return m1(e,t,u1,o1,a1,{label:s1,to:{name:`privacy`}})}function p1(e,t){return m1(e,t,s1,l1,c1,{label:u1,to:{name:`terms`}})}function m1(e,t,n,r,i,a){let o=X(`main`,`screen themed terms-screen`);e.appendChild(o);let s=X(`div`,`page-body`),c=X(`section`,`set-card terms-card`);for(let e of r)if(e.kind===`lead`){let t=X(`div`,`terms-lead`);t.append(X(`p`,`terms-lead-title`,e.title),X(`p`,`terms-text`,e.text)),c.appendChild(t)}else if(e.kind===`article`)c.appendChild(X(`h2`,`terms-article`,e.text));else if(e.kind===`text`)c.appendChild(X(`p`,`terms-text`,e.text));else{let t=X(`ol`,`terms-list`);for(let n of e.items)t.appendChild(X(`li`,`terms-text`,n));c.appendChild(t)}c.appendChild(X(`p`,`set-note terms-date`,i));let l=X(`button`,`btn link terms-other`,`${a.label}を読む`);return l.type=`button`,l.addEventListener(`click`,()=>t(a.to)),s.append(c,l),o.append(Fd(n,()=>t({name:`home`})),s),()=>o.remove()}function h1(e){let t=X(`p`,`set-note terms-notice`),n=X(`a`,`terms-notice-link`,u1);return n.href=`#/terms`,e?n.addEventListener(`click`,t=>{t.preventDefault(),e()}):(n.target=`_blank`,n.rel=`noopener`),t.append(`${d1}　`,n),t}var g1=`wb.consent.terms`,_1=[`共有した写真は、招いた人やリンクを知っている人が見られます。`,`写っている人の了解を得た写真だけを飾ってください。`],v1=`利用規約に同意して続ける`,y1=`やめる`,b1=new Set,x1=()=>{try{return window.localStorage}catch{return null}};function S1(e=x1(),t=a1){if(b1.has(t))return!0;try{return e?.getItem(g1)===t}catch{return!1}}function C1(e=x1(),t=a1){b1.add(t);try{e?.setItem(g1,t)}catch{}}function w1(e){if(S1()){e();return}let t=X(`div`,`notice-backdrop`),n=X(`div`,`notice consent`);n.setAttribute(`role`,`alertdialog`),n.setAttribute(`aria-modal`,`true`),n.setAttribute(`aria-label`,`利用規約への同意`);let r=X(`div`,`notice-body`);for(let e of _1)r.appendChild(X(`p`,`notice-text`,e));let i=X(`a`,`consent-terms`,`利用規約を読む`);i.href=`#/terms`,i.target=`_blank`,i.rel=`noopener`,r.appendChild(i);let a=!1,o=()=>{a||(a=!0,t.remove())};n.append(r,Z(`btn primary consent-ok`,v1,()=>{a||(o(),C1(),e())}),Z(`btn consent-no`,y1,o)),t.appendChild(n),Rd(t),Id().appendChild(t)}var T1=`共有をやめれば、置き場所から消せます。`,E1=`この展示室の写真がネット上の置き場所に送られます。送り終わると全体公開になり、リンクを知っている人は誰でも見られます。`,D1=`共有を始めました`,O1=`共有を始める`,k1=`この預け先で展示室を共有するための合言葉です（館長になる人だけが入力します）。`,A1=!1;function j1(){A1||(A1=!0,qg(e=>{e.progress===null&&!e.error&&e.flipped&&i1.add({kind:`tip`,show:L_(()=>H_(e1),e=>$_(t1,e))})}))}function M1(e){let t=e.museum.id,n=!1,r=``,i=null,a=X(`div`,`sheet-backdrop`),o=X(`div`,`sheet share-sheet`);o.setAttribute(`role`,`dialog`),o.setAttribute(`aria-label`,O1);let s=X(`div`,`sheet-head`);s.append(X(`span`,`sheet-title`,O1),Z(`chip sheet-close`,`閉じる`,()=>v()));let c=X(`div`,`share-body`);o.append(s,c),a.appendChild(o),Rd(a),zd(a,()=>v()),Id().appendChild(a);let l=(e,t)=>X(`p`,e,t),u=()=>!e.museum.remote||e.museum.remote.id===``;function d(e,t=!1){t&&(()=>{if(n||i)return;let t=X(`input`,`name-input share-code`);t.type=`text`,t.autocomplete=`off`,t.autocapitalize=`off`,t.spellcheck=!1,t.maxLength=64,t.setAttribute(`aria-label`,`合言葉`);let r=X(`label`,`share-field`);r.append(X(`span`,`field-label`,`合言葉`),t,X(`span`,`share-small share-code-note`,k1)),e.replaceChildren(r),i=t})()}function f(t=``,a=!1){i=null;let o=X(`input`,`name-input share-name`);o.type=`text`,o.autocomplete=`off`,o.maxLength=40,o.placeholder=`例：いろは`,o.setAttribute(`aria-label`,`あなたの表示名`);let s=!1;o.addEventListener(`input`,()=>{s=!0}),r&&(o.value=r,s=!0),Vf().then(e=>{!n&&!s&&e&&(o.value=e)}).catch(()=>{});let u=l(`share-msg error`,t);u.setAttribute(`role`,`alert`);let f=Z(`btn primary share-go`,`共有を始める`,()=>{let e=kf(o.value);e.ok?(u.textContent=``,w1(()=>{n||_(e.value,i?.value??``)})):u.textContent=e.message}),m=X(`label`,`share-field`);m.append(X(`span`,`field-label`,`あなたの表示名`),o);let h=X(`div`,`share-code-slot`),g=h1(()=>{v(),e.onTerms()});c.replaceChildren(l(`share-text`,e.explain??`この展示室の写真がネット上の置き場所に送られます。見られるのは、あなたが招待した人だけです。`),l(`share-small`,T1),m,h,u,g,f),d(h,a),p(f,u)}async function p(t,r){let i=``;try{i=await Bf()}catch{return}n||i!==`revoked`||(t.disabled=!0,r.textContent=zg,c.appendChild(Z(`btn link`,`設定を開く`,()=>{v(),e.onSettings()})))}function m(e,t){let n=l(t?`share-msg error`:`share-text`,e);t&&n.setAttribute(`role`,`alert`);let a=Z(`btn primary share-go`,`続きから再開`,()=>{_(r,i?.value??``)});i=null;let o=X(`div`,`share-code-slot`);c.replaceChildren(n,o,a),u()&&d(o),p(a,n)}function h(){let e=[l(`share-text share-done`,D1)],n=Cg(Tg(t));n&&e.push(l(`share-msg share-toobig`,n));let r=Dg(kg(t));r&&e.push(l(`share-msg share-refused`,r)),c.replaceChildren(...e)}function g(){let e=l(`share-text`,Hg({done:0,total:0,phase:`creating`}));e.setAttribute(`role`,`status`);let t=X(`div`,`share-bar`);t.setAttribute(`aria-hidden`,`true`);let r=X(`div`,`share-bar-fill`);return t.appendChild(r),c.replaceChildren(e,t),t=>{n||(e.textContent=Hg(t),r.style.width=`${Math.round(Ug(t)*100)}%`)}}async function _(i,a=``){r=i;let o=g();o({done:0,total:0,phase:`creating`});try{if(!i)try{i=await Vf()}catch{i=``}await Zg(t,i,o,a.trim()===``?{}:{createCode:a}),n||h(),e.onDone?.()}catch(e){if(n)return;e instanceof $&&e.code===`bad_code`?f(e.message,!0):m(Vg(e),!0)}}Jg(t)?Xg(t,g())?.then(()=>{n||h(),e.onDone?.()}).catch(e=>{n||m(Vg(e),!0)}):e.museum.remote?.state===`sharing`?e.autoResume?_(``):m(`共有の準備が途中です。続きから送ります。`,!1):f();function v(){n||(n=!0,a.remove())}return{close:v,isOpen:()=>!n}}var N1=`この展示室から抜けました`,P1=`共有をやめました。この端末には今の展示室が残ります。`,F1=[`自分だけ：この端末の中だけで楽しみます。写真は端末の外に出ません。`,`限定公開：あなたが招待した人だけが見られます。`,`全体公開：リンクを知っている人は誰でも見られます。`],I1=`限定公開・全体公開を選ぶと、この展示室の写真がネット上の置き場所に送られます（共有）。あとから「共有をやめる」で、置き場所から消して「自分だけ」に戻せます。`,L1=`全体公開のあいだは、上の鑑賞用リンクを渡してください。招待リンクは、限定公開のときに使えます。`,R1=`外しました。これまでの招待リンクは使えなくなりました。`;function z1(e){switch(e.phase){case`syncing`:return`最新の内容を取り込んでいます…`;case`photos`:return`写真を取り込んでいます ${e.done} / ${e.total}`;case`deleting`:return`預け先から消しています…`}}async function B1(e,t=Q){if(!window.confirm(`『${e.name}』から抜けますか？あなたが掛けた作品は展示室に残ります。あなたのホームからは見えなくなります。`))return!1;try{await y_(e.id)}catch(e){return t(yp(e)),!1}return t(N1,!0),!0}async function V1(e,t=Q){if(!window.confirm(`預け先から展示室と写真を消します。あなたの端末には今の展示室が残ります。ほかの学芸員の端末からは見えなくなります。`))return!1;try{await v_(e.id,e=>t(z1(e),!0),{confirmMissing:e=>window.confirm(h_(e)),confirmUnsent:e=>window.confirm(g_(e))})}catch(e){return t(e instanceof $?e.message:hf(e)),!1}return t(P1,!0),!0}function H1(e,t,n){let r=X(`main`,`screen themed crew-screen`);e.appendChild(r);let i=X(`div`,`page-body`);r.append(Fd(`設定`,()=>t({name:`home`})),i);let a=!0,o=0,s=null,c,l=null,u=!1,d=!1,f=!1,p=null,m=null,h=e=>{t({name:`home`},!0),Q(e)},g=()=>{let e=X(`p`,`set-msg error crew-msg`);return e.setAttribute(`role`,`status`),e.hidden=!0,{el:e,set(t,n=!1){e.textContent=t,e.hidden=t===``,e.classList.toggle(`error`,!n),e.classList.toggle(`ok`,n)}}},_=(e,...t)=>{let n=X(`section`,`set-card crew-card`);return n.append(X(`h2`,`section`,e),...t.filter(e=>e!==null)),n},v=(e,t=``)=>X(`p`,`set-note ${t}`.trim(),e),y=()=>location.href.split(`#`)[0];async function b(e,t){if(d)return!1;d=!0,e.set(``);try{await t()}catch(t){if(d=!1,!a)return!1;if(t instanceof $&&t.code===`not_found`){let e=await pg(n).catch(()=>null);return e?.lost?(h(e.notes[0]??`この展示室の学芸員ではなくなったか、展示室がなくなりました`),!1):(a&&await x(),!1)}return e.set(yp(t)),!1}return d=!1,a&&(await x(),pg(n).catch(()=>{})),!0}async function x(e=!1){let t=++o;try{c=await z(n)}catch{c=void 0}if(!a||t!==o)return;if(!c){h(`この展示室は見つかりませんでした`);return}if(!c.remote){C(c);return}if(c.remote.state===`stopping`){S(c);return}if(c.remote.state!==`live`||c.remote.id===``){w(c);return}try{s=await Qf().getMuseum(c.remote.id)}catch(r){if(!a||t!==o)return;if(r instanceof $&&r.code===`not_found`){await pg(n),h(eg);return}if(e&&f)return;let s=g();s.set(yp(r)),f=!1,i.replaceChildren(_(`設定`,s.el,Z(`btn primary crew-retry`,`もう一度試す`,()=>void x())));return}if(!a||t!==o)return;let r=s,l=c,u=c.remote.id;try{await Ee(n,e=>e.remote?.id===u?Th(e,r.museum):null,!1),c=await z(n)}catch{c=Th(l,r.museum)}if(!a||t!==o)return;if(!c?.remote||c.remote.id!==u){h(`この展示室は見つかりませんでした`);return}let d=m;if(m=null,c.visibility===`public`&&ep(s.role,`invite`)){try{m=(await Qf().publicLink(c.remote.id)).token}catch{m=e?d:null}if(!a||t!==o)return}E()}function S(e){let t=g(),n=Z(`btn primary crew-stopresume`,`共有をやめるのを続ける`,async()=>{if(d)return;d=!0,n.disabled=!0;let r=await V1(e,(e,n)=>t.set(e,n));d=!1,a&&(r?h(P1):n.disabled=!1)});i.replaceChildren(_(`共有をやめています…`,v(`前回「共有をやめる」の途中で止まりました。続きから済ませると、この端末には今の展示室が残ります。`,`crew-stopping`),n,t.el)),b_().then(e=>{e&&a&&h(P1)}).catch(()=>{})}function C(e){f=!1;let n=g(),r=X(`div`,`seg crew-vis crew-vis-local`),o=(e,t,n,r)=>{let i=Z(`seg-item ${t}`,e,r);return i.setAttribute(`aria-pressed`,String(n)),i},s=n=>{d||p?.isOpen()||(!n||window.confirm(`リンクを知っている人は誰でもこの展示室を見られるようになります。招待した人は飾れなくなります。全体公開にしますか？`))&&(j1(),p=M1({museum:e,onSettings:()=>t({name:`settings`}),onTerms:()=>t({name:`terms`}),...n?{explain:E1}:{},onDone:()=>{a&&T(n)}}))};r.append(o(`自分だけ`,`crew-vis-local-only`,!0,()=>{}),o(`限定公開`,`crew-vis-members`,!1,()=>s(!1)),o(`全体公開`,`crew-vis-public`,!1,()=>s(!0)));let c=X(`div`,`crew-setting crew-setting-vis`);c.append(X(`span`,`crew-setting-label`,`公開範囲`),r);let l=X(`ul`,`crew-local-notes`);for(let e of F1)l.appendChild(X(`li`,`set-note`,e));i.replaceChildren(_(`この展示室の公開と権限`,c,l,v(I1),n.el))}function w(e){f=!1;let n=Z(`btn primary crew-resume`,`続きから再開`,()=>{p?.isOpen()||(j1(),p=M1({museum:e,autoResume:!0,onSettings:()=>t({name:`settings`}),onTerms:()=>t({name:`terms`}),onDone:()=>{a&&T(!1)}}))});i.replaceChildren(_(`共有の準備中`,v(`この展示室の写真を、ネット上の置き場所に送っている途中です。終わると、ここで公開範囲や招待を設定できます。`),n))}async function T(e){if(await x(),!a||!e||!c?.remote||c.remote.state!==`live`)return;let t=c.remote.id;try{let e={visibility:`public`,curatorsCanEdit:!1};await Qf().patchMuseum(t,e),await Ee(n,t=>({...t,...e}),!1)}catch(e){a&&Q(`全体公開にできませんでした（限定公開のままです）。${yp(e)}`)}a&&(await x(),pg(n).catch(()=>{}))}function E(){if(!s||!c)return;let e=s,t=e.role,n=e.me,r={owner:0,deputy:1,curator:2},o=[...e.members].sort((e,t)=>r[e.role]-r[t.role]||e.joinedAt-t.joinedAt),l=[O(c,t)],u=g(),p=X(`ul`,`crew-list`);for(let e of o)p.appendChild(D(e,t,n,u));l.push(_(`学芸員（${o.length}人）`,p,u.el)),ep(t,`invite`)&&l.push(c.visibility===`public`?_(`招待`,v(L1,`crew-invite-off`)):A(c));let m=g(),y=[];if(ep(t,`leave`)?y.push(Z(`btn crew-leave`,`この展示室から抜ける`,async()=>{if(!c||d)return;d=!0;let e=await B1(c,(e,t)=>m.set(e,t));d=!1,e&&a&&h(N1)})):o.length>1&&y.push(v(`館長は抜けられません。抜けるには、先に「館長を譲る」で館長を代わってもらってください。`,`crew-note`)),ep(t,`stopSharing`)){let e=Z(`btn link danger-link crew-stop`,`共有をやめる`,async()=>{if(!c||d)return;d=!0,e.disabled=!0;let t=await V1(c,(e,t)=>m.set(e,t));d=!1,a&&(t?h(P1):e.disabled=!1)});y.push(e)}y.length>0&&l.push(_(`この展示室`,...y,m.el)),i.replaceChildren(...l),f=!0}function D(e,t,n,r){let i=X(`li`,`crew-row`);i.dataset.userId=e.userId,i.dataset.role=e.role;let a=X(`span`,`crew-who`);a.append(X(`span`,`crew-name`,e.name),X(`span`,`crew-badge crew-badge-${e.role}`,np(e.role))),e.userId===n&&a.append(X(`span`,`crew-me`,`あなた`));let o=X(`span`,`crew-acts`);if(e.userId===n)o.append(Z(`btn link crew-rename`,`名前を変える`,()=>{let t=window.prompt(`新しい表示名`,e.name);if(t===null)return;let i=kf(t);i.ok?i.value!==e.name&&b(r,async()=>{await Qf().patchMember(c.remote.id,n,{name:i.value})}):r.set(i.message)}));else{let n=ip(t,e.role);n&&o.append(Z(`btn link crew-role ${n.to===`deputy`?`crew-promote`:`crew-demote`}`,n.label,()=>{b(r,async()=>{await Qf().patchMember(c.remote.id,e.userId,{role:n.to})})})),ap(t,e.role)&&o.append(Z(`btn link crew-transfer`,`館長を譲る`,()=>{window.confirm(`館長を「${e.name}」さんに譲ります。あなたは副館長になり、展示室を消す（共有をやめる）ことはできなくなります。よろしいですか？`)&&b(r,async()=>{await Qf().transferMuseum(c.remote.id,e.userId)})})),rp(t,e.role)&&o.append(Z(`btn link danger-link crew-remove`,`外す`,()=>{window.confirm(`「${e.name}」さんを外しますか？招待リンクも使えなくなります。`)&&b(r,async()=>{await Qf().removeMember(c.remote.id,e.userId),u=!0,l=null})}))}return i.append(a,o),i}function O(e,t){let r=g(),i=cp(e,t),a=i[0].editable,o=e.remote.id,s=e.visibility===`public`,c=e=>{b(r,async()=>{await Qf().patchMuseum(o,e),await Ee(n,t=>({...t,...e}),!1)})},l=[],u=(e,t,n)=>{let r=X(`div`,`crew-setting ${n}`);return r.append(X(`span`,`crew-setting-label`,e.label),t??X(`span`,`crew-setting-value`,e.value)),r},d=null;if(a){let e=X(`div`,`seg crew-vis`),t=e=>{e===`public`!==s&&(e===`public`?window.confirm(`リンクを知っている人は誰でもこの展示室を見られるようになります。招待した人は飾れなくなります。全体公開にしますか？`):window.confirm(`限定公開に戻すと、これまでの鑑賞用リンクは使えなくなります。すでに見た人の端末に残った写真までは消せません。限定公開に戻しますか？`))&&c(e===`public`?{visibility:`public`,curatorsCanEdit:!1}:{visibility:e})},n=(e,n,r,i)=>{let a=Z(`seg-item ${n}`,e,()=>t(i));return a.setAttribute(`aria-pressed`,String(r)),a};e.append(n(`限定公開`,`crew-vis-members`,!s,`members`),n(`全体公開`,`crew-vis-public`,s,`public`)),d=e}l.push(u(i[0],d,`crew-setting-vis`)),a&&s&&l.push(...k(e,r));let f=(e,t,n)=>{let r=e.value===`オン`,i=a?Z(`btn crew-switch ${t}`,e.value,()=>c({[n]:!r})):null;i?.setAttribute(`role`,`switch`),i?.setAttribute(`aria-checked`,String(r)),i&&e.locked&&(i.disabled=!0,i.setAttribute(`aria-disabled`,`true`)),l.push(u(e,i,`crew-setting-${n}`)),e.locked&&l.push(X(`p`,`set-note crew-can-edit-note`,`全体公開の展示室では、招待した人は飾れません。`))};f(i[1],`crew-can-edit`,`curatorsCanEdit`),f(i[2],`crew-allow-save`,`allowSave`);let p=_(`この展示室の公開と権限`,...l,r.el);return p.classList.add(`crew-settings`),p}function k(e,t){let n=X(`div`,`crew-public`);if(n.append(X(`p`,`set-note crew-public-label`,`鑑賞用リンク`)),!m)return n.append(Z(`btn crew-public-fetch`,`リンクを表示する`,()=>{b(t,async()=>{m=(await Qf().publicLink(e.remote.id)).token})})),[n];let r=sp(y(),m),i=X(`input`,`name-input crew-link-input crew-public-link-input`);i.type=`text`,i.readOnly=!0,i.value=r,i.setAttribute(`aria-label`,`鑑賞用リンク`),i.addEventListener(`focus`,()=>i.select());let a=X(`div`,`crew-link-actions`);return a.append(Z(`btn crew-public-copy`,`コピー`,async()=>{try{await navigator.clipboard.writeText(r),Q(`コピーしました`)}catch{i.focus(),i.select(),Q(`コピーできませんでした。リンクを選んでコピーしてください`)}})),typeof navigator.share==`function`&&a.append(Z(`btn crew-public-share`,`共有する`,()=>{navigator.share({title:e.name,text:`『${e.name}』を公開しています`,url:r}).catch(()=>{})})),n.append(i,a,v(`このリンクを知っている人は誰でも、登録なしでこの展示室を見て♡を押せます。`)),[n]}function A(e){let t=g(),n=[],r=up(e),i=(n,r)=>Z(`btn ${r===`crew-invite-new`||r===`crew-after-remove`?`primary `:``}${r}`,n,()=>{b(t,async()=>{l=await Qf().createInvite(e.remote.id),u=!1})});if(u&&(n.push(v(R1,`crew-removed`)),l||n.push(i(`新しい招待リンクを作る`,`crew-after-remove`))),!l)u||(n.push(v(r.note)),n.push(i(r.button,`crew-invite-new`)));else{let i=op(y(),l.token),a=X(`input`,`name-input crew-link-input`);a.type=`text`,a.readOnly=!0,a.value=i,a.setAttribute(`aria-label`,`招待リンク`),a.addEventListener(`focus`,()=>a.select());let o=X(`div`,`crew-link-actions`);o.append(Z(`btn crew-copy`,`コピー`,async()=>{try{await navigator.clipboard.writeText(i),Q(`コピーしました`)}catch{a.focus(),a.select(),Q(`コピーできませんでした。リンクを選んでコピーしてください`)}})),typeof navigator.share==`function`&&o.append(Z(`btn crew-share`,`共有する`,()=>{navigator.share({title:e.name,text:r.share,url:i}).catch(()=>{})})),n.push(a,o,X(`p`,`set-note crew-expiry`,`有効期限：${dp(l.expiresAt)}`),v(r.linkNote),Z(`btn crew-reissue`,`無効にして作り直す`,()=>{b(t,async()=>{l=await Qf().createInvite(e.remote.id)})}),Z(`btn link danger-link crew-revoke`,`無効にする`,()=>{b(t,async()=>{await Qf().revokeInvite(e.remote.id),l=null})}))}return _(`招待`,...n,t.el)}let j=()=>{document.visibilityState===`visible`&&a&&!d&&x(!0)};return document.addEventListener(`visibilitychange`,j),x(),()=>{a=!1,o++,document.removeEventListener(`visibilitychange`,j),p?.close(),p=null,r.remove()}}var U1=`http://www.w3.org/2000/svg`;function W1(e,t){let n=document.createElementNS(U1,`svg`);n.setAttribute(`viewBox`,`0 0 24 24`),n.setAttribute(`class`,e+(t?` is-filled`:``)),n.setAttribute(`aria-hidden`,`true`),n.setAttribute(`focusable`,`false`);let r=document.createElementNS(U1,`path`);return r.setAttribute(`d`,`M12 20.6 C5.2 15.2 3 12.2 3 8.9 C3 6.3 5 4.4 7.4 4.4 C9.3 4.4 11 5.5 12 7.3 C13 5.5 14.7 4.4 16.6 4.4 C19 4.4 21 6.3 21 8.9 C21 12.2 18.8 15.2 12 20.6 Z`),r.setAttribute(`stroke`,`currentColor`),r.setAttribute(`stroke-width`,`1.7`),r.setAttribute(`stroke-linejoin`,`round`),r.setAttribute(`class`,`heart-shape`),n.appendChild(r),n}function G1(e,t){e.classList.toggle(`is-filled`,t)}var K1=`wb.favorites`,q1=3,J1=60,Y1=/^[A-Za-z0-9_-]{22}$/,X1=/^[0-9a-f-]{36}$/i,Z1=[`none`,`black`,`wood`,`gold`,`white-mat`],Q1=()=>{try{return window.localStorage}catch{return null}},$1=e=>typeof e==`number`&&Number.isFinite(e)&&e>=0?Math.floor(e):0;function e0(e){if(typeof e!=`object`||!e)return null;let t=e;if(typeof t.token!=`string`||!Y1.test(t.token)||typeof t.name!=`string`||typeof t.layoutId!=`string`||!(t.layoutId in lt))return null;let n=(Array.isArray(t.picks)?t.picks:[]).flatMap(e=>{if(typeof e!=`object`||!e)return[];let t=e;if(typeof t.imageId!=`string`||!X1.test(t.imageId))return[];let n=typeof t.aspect==`number`&&Number.isFinite(t.aspect)&&t.aspect>0?t.aspect:1;return[{imageId:t.imageId,frame:Z1.includes(t.frame)?t.frame:`none`,aspect:n}]}).slice(0,q1);return{token:t.token,name:t.name.slice(0,J1),layoutId:t.layoutId,theme:gt({theme:t.theme}),works:$1(t.works),picks:n,likes:$1(t.likes),at:$1(t.at)}}function t0(e=Q1()){let t;try{t=JSON.parse(e?.getItem(`wb.favorites`)??`[]`)}catch{return[]}if(!Array.isArray(t))return[];let n=new Set;return t.flatMap(e=>{let t=e0(e);return!t||n.has(t.token)?[]:(n.add(t.token),[t])}).slice(0,60)}var n0=(e,t)=>{try{t?.setItem(K1,JSON.stringify(e.slice(0,60)))}catch{}};function r0(e,t=Q1()){return t0(t).some(t=>t.token===e)}function i0(e,t=Q1()){let n=t0(t),r=n.findIndex(t=>t.token===e.token);r>=0?n[r]={...e,at:n[r].at}:n.unshift(e),n0(n,t)}function a0(e,t=Q1()){let n=t0(t);n.some(t=>t.token===e)&&n0(n.filter(t=>t.token!==e),t)}function o0(e,t,n,r,i){let a=new Map(n.map(e=>[e.id,e])),o=t.placements.filter(e=>a.has(e.imageId)).slice(0,q1).map(e=>{let t=a.get(e.imageId);return{imageId:e.imageId,frame:e.frame,aspect:t.height>0?t.width/t.height:1}});return{token:e,name:t.name.slice(0,J1),layoutId:t.layoutId,theme:gt(t),works:t.placements.length,picks:o,likes:$1(r),at:i}}function s0(e){let t=e.picks.map((e,t)=>({id:`fav-${t}`,imageId:e.imageId,wallId:``,u:0,v:0,width:1,frame:e.frame,title:``,caption:``})),n=new Map(e.picks.map(e=>[e.imageId,{id:e.imageId,name:``,width:Math.round(e.aspect*1e3),height:1e3,addedAt:0}]));return{museum:{id:`public:${e.token}`,name:e.name,layoutId:e.layoutId,createdAt:0,updatedAt:0,schema:1,placements:t,theme:e.theme,visibility:`public`},images:n}}var c0=`v2.0`,l0=6;function u0(e,t){let r=X(`main`,`screen home`);e.appendChild(r);let i=!0,a=null,o=null,s=null,c=null,l=0,u=null,d=null,f=null,p=new Map,m=!0,h=new Set,g=()=>{s?.remove(),s=null,c=null},_=(e,t,n)=>{n.classList.add(`floating`),r.appendChild(n);let i=t.getBoundingClientRect(),a=n.offsetWidth,o=n.offsetHeight,l=Math.max(8,Math.min(i.right-a,window.innerWidth-a-8)),u=i.bottom+6;n.style.left=`${l}px`,n.style.top=`${u+o<=window.innerHeight-8?u:Math.max(8,i.top-o-6)}px`,s=n,c=e},v=()=>{s&&g()};r.addEventListener(`scroll`,v,!0),window.addEventListener(`resize`,v);let y=e=>{s&&!s.contains(e.target)&&g()};document.addEventListener(`click`,y);let b=()=>{for(let e of h)URL.revokeObjectURL(e);h.clear()},x=null,S=e=>{typeof IntersectionObserver<`u`&&(x??=new IntersectionObserver(e=>{for(let t of e)t.target.classList.toggle(`offscreen`,!t.isIntersecting)}),x.observe(e))},C=()=>{x?.disconnect(),x=null};async function w(){let e=++l,n,s=new Map;try{n=await Se()}catch(t){if(!i||e!==l)return;g(),b(),C(),p.clear(),m=!1;let n=Me(t);a?.el.remove(),a=null,o?.remove(),o=X(`div`,`home-body home-load-failed`),o.append(X(`p`,`lead`,n.text),Z(`btn primary home-retry`,n.button,()=>{n.reload?location.reload():w()}),X(`p`,`home-version`,c0)),r.appendChild(o);return}try{for(let e of await Ye())s.set(e.id,e)}catch{s=new Map}let c=new Set;if(ve){for(let e of n)if(e.remote?.state===`live`)try{(await Ih(e.id)).length>0&&c.add(e.id)}catch{}}if(!i||e!==l)return;let u=ve?t0():[];g(),b(),C(),p.clear();let d=m;if(m=!1,a||(a=$d(),r.appendChild(a.el)),a.setTall(n.length===0&&u.length===0),a.slot.replaceChildren(),o?.remove(),o=X(`div`,`home-body`),r.appendChild(o),n.length===0&&u.length===0){a.slot.append(X(`p`,`lead`,`最初の美術館を作りましょう`),Z(`btn primary`,`＋ 新しい展示室を作る`,()=>t({name:`create`}))),o.appendChild(Z(`btn link`,`取り込み済みの写真`,()=>t({name:`library`}))),ve&&o.appendChild(E()),o.append(T(),X(`p`,`home-version`,c0));return}let{mine:f,invited:h}=Wp(n),_=[],v=0,y=(e,t,n)=>{if(n.length===0)return;let r=X(`section`,`shelf ${e}`),i=X(`ul`,`cards shelf-row`);i.append(...n),r.append(X(`h2`,`shelf-title`,t),i),_.push(r)};y(`shelf-mine`,Bp,f.map(t=>D(t,v++,s,d,e,c.has(t.id)))),y(`shelf-invited`,Vp,h.map(t=>D(t,v++,s,d,e,c.has(t.id)))),y(`shelf-liked`,Hp,u.map(t=>O(t,v++,d,e))),a.el.classList.toggle(`compact`,_.length>=2);let x=X(`div`,`home-actions`);x.append(Z(`btn primary`,`＋ 新しい展示室を作る`,()=>t({name:`create`})),Z(`btn link`,`取り込み済みの写真`,()=>t({name:`library`}))),ve&&x.appendChild(E()),o.append(..._,x,T(),X(`p`,`home-version`,c0))}function T(){let e=X(`div`,`home-terms`);return e.append(Z(`btn link`,u1,()=>t({name:`terms`})),Z(`btn link home-privacy`,s1,()=>t({name:`privacy`}))),e}function E(){return Z(`btn link`,`設定`,()=>t({name:`settings`}))}function D(e,n,r,i,a,o){let s=gt(e),l=bt(s.wall).wall,u=X(`li`,`card`+(i&&n<l0?` enter`:``));u.dataset.tone=kp(l),u.style.setProperty(`--i`,String(n));let d=X(`button`,`card-main`);d.type=`button`;let f=Lp(e,ve,o),m=X(`span`,`card-meta`,k(e,`${lt[e.layoutId]?.name??``} ・ ${f?.works??e.placements.length}枚`,f?.extra));f&&p.set(e.id,m),d.append(ee(e,s,l,n,r,a),X(`span`,`card-name`,e.name),m),d.addEventListener(`click`,()=>t({name:`visit`,museumId:e.id,mode:`view`}));let h=hh(e,ve);if(h){let e=X(`span`,`card-likes`);e.setAttribute(`aria-label`,`いいね ${h.text}件${h.liked?`（付けています）`:``}`),e.append(W1(`card-heart`,h.liked),X(`span`,`card-likes-n`,h.text)),d.appendChild(e)}u.appendChild(d),f?.tag&&(u.appendChild(X(`span`,`card-tag`,`共有`)),ef(e)&&u.appendChild(X(`span`,`card-tag card-tag-public`,`全体公開`)));let v=Rp(e,ve);if(v.length===0)return S(u),u;let y=Z(`card-more`,`…`,()=>{let n=c===u;if(g(),n)return;let i=X(`div`,`menu`);for(let n of v)n===`rename`?i.appendChild(Z(`menu-item`,`名前を変える`,()=>{g(),P(e)})):n===`cover`?i.appendChild(Z(`menu-item`,`表紙を選ぶ`,()=>{g(),te(e,r)})):n===`share`?i.appendChild(Z(`menu-item menu-crew`,`設定`,()=>{g(),t({name:`crew`,museumId:e.id})})):n===`resume`?i.appendChild(Z(`menu-item`,`続きから再開`,()=>{g(),A(e,!0)})):n===`crew`?i.appendChild(Z(`menu-item menu-crew`,`設定`,()=>{g(),t({name:`crew`,museumId:e.id})})):n===`leave`?i.appendChild(Z(`menu-item menu-leave`,`この展示室から抜ける`,()=>{g(),ne(e)})):n===`stopresume`?i.appendChild(Z(`menu-item danger menu-stopresume`,`共有をやめるのを続ける`,()=>{g(),re(e)})):n===`stop`?i.appendChild(Z(`menu-item danger menu-stop`,`共有をやめる`,()=>{g(),re(e)})):i.appendChild(Z(`menu-item danger`,`削除`,()=>{g(),ie(e)}));_(u,y,i)});return y.setAttribute(`aria-label`,`${e.name} のメニュー`),y.addEventListener(`click`,e=>e.stopPropagation()),u.appendChild(y),S(u),u}function O(e,n,r,i){let{museum:a,images:o}=s0(e),s=gt(a),l=bt(s.wall).wall,u=X(`li`,`card card-fav`+(r&&n<l0?` enter`:``));u.dataset.tone=kp(l),u.style.setProperty(`--i`,String(n));let d=X(`button`,`card-main`);d.type=`button`;let f=X(`span`,`card-meta`,`${lt[e.layoutId]?.name??``} ・ ${e.works}枚`);d.append(ee(a,s,l,n,o,i,()=>{f.textContent=Up}),X(`span`,`card-name`,e.name),f),d.addEventListener(`click`,()=>t({name:`public`,token:e.token}));let p=X(`span`,`card-likes`);p.setAttribute(`aria-label`,`いいね ${e.likes}件（付けています）`),p.append(W1(`card-heart`,!0),X(`span`,`card-likes-n`,String(Math.max(1,e.likes)))),d.appendChild(p),u.appendChild(d);let m=Z(`card-more`,`…`,()=>{let t=c===u;if(g(),t)return;let n=X(`div`,`menu`);n.appendChild(Z(`menu-item menu-unlike`,`♡を外す`,()=>{g(),a0(e.token),Qf().unlikePublic(e.token).catch(()=>{}),w()})),_(u,m,n)});return m.setAttribute(`aria-label`,`${e.name} のメニュー`),m.addEventListener(`click`,e=>e.stopPropagation()),u.appendChild(m),S(u),u}function k(e,t,n){if(n===void 0)return t;let r=Yg(e.id);return r?Hg(r):`${t} ・ ${n}`}function A(e,n){d?.close(),d=M1({museum:e,autoResume:n,onSettings:()=>t({name:`settings`}),onTerms:()=>t({name:`terms`})})}function j(e){if(i){if(e.progress){let t=p.get(e.localId);t&&(t.textContent=Hg(e.progress))}else{if(e.error&&!d?.isOpen()&&Q(Vg(e.error)),e.flipped&&!d?.isOpen()){let t=Cg(Tg(e.localId));t&&Q(t);let n=Dg(kg(e.localId));n&&Q(n)}w()}}}function ee(e,t,n,r,i,a,o){let s=X(`span`,`card-stage`),c=X(`span`,`card-wall`);if(c.style.backgroundColor=n,t.wall===`concrete`){let e=Gd(`concrete`);e.image&&(c.style.backgroundImage=`url(${e.image})`)}let l=X(`span`,`card-baseboard`);l.style.backgroundColor=bt(t.wall).baseboard;let u=X(`span`,`card-floor`),d=Wd(t.floor);u.style.backgroundColor=d.color,d.image&&(u.style.backgroundImage=`url(${d.image})`),s.append(c,X(`span`,`card-vignette`),l,u);let f=Ep(e,i),p=X(`span`,`card-row`);if(p.style.animationDuration=`${20+r*7%11}s`,p.style.animationDelay=`${-(r*5%13)}s`,f.length>0){let{items:t,cy:n}=Op(f.map(e=>M(e,i)),xp);f.forEach((r,i)=>{let s=t[i],c=X(`span`,`pv`);c.style.left=`${s.x/bp.w*100}%`,c.style.width=`${s.w/bp.w*100}%`,c.style.top=`${n/bp.h*100}%`,c.style.aspectRatio=String(s.w/s.h);let l=X(`span`,`pv-frame ${jp(r.frame)}`),u=X(`img`,`pv-img`);u.alt=``,u.decoding=`async`,u.draggable=!1,l.appendChild(u),c.append(X(`span`,`pv-pool`),l,X(`span`,`pv-shadow`)),p.appendChild(c),N(e,r.imageId,u,a,o)})}else{let t=X(`span`,`pv-empty`);e.placements.length===0&&t.appendChild(X(`span`,`pv-empty-text`,`まだ作品がありません`)),t.style.top=`${xp.h/2/bp.h*100}%`,p.appendChild(t)}return s.append(p,X(`span`,`card-scrim`)),s}function M(e,t){let n=t.get(e.imageId);return n&&n.height>0?n.width/n.height:1}async function N(e,t,n,r,a){let o;if(e.id.startsWith(`public:`))try{o=await Qf().publicImageBlob(e.id.slice(7),t,`thumb`)}catch(e){i&&r===l&&e instanceof $&&e.code===`not_found`&&a?.();return}else try{o=ve&&e.remote?await Bh(e,t,`thumb`):await Ze(t,`thumb`)}catch{return}if(!o||!i||r!==l)return;let s=URL.createObjectURL(o);h.add(s),n.addEventListener(`load`,()=>n.classList.add(`in`),{once:!0}),n.src=s}async function P(e){let t=window.prompt(`新しい名前`,e.name);if(t===null)return;let n=t.trim().slice(0,30);if(!n||n===e.name)return;let r=null;try{let t=await z(e.id);t&&zp(t,ve)?(await Ph(t.id,e=>({...e,name:n}),[{kind:`settings`,patch:{name:n}}]),r=t):t&&await Ee(t.id,e=>({...e,name:n}))}catch(e){Q(I(e))}await w(),r&&F(r)}function F(e){e.remote?.state===`live`&&pg(e.id).then(e=>{i&&(e.changed||e.lost)&&w()})}function te(e,t){u?.close(),u=Yd({museum:e,images:t,onSave:async t=>{let r=null;try{let i=await z(e.id);if(i&&zp(i,ve)){let e=new Set((await Ih(i.id)).flatMap(e=>e.op.kind===`put`?[e.op.placement.id]:[])),a=new Set(i.placements.filter(t=>_h(t,e)).map(e=>e.id)),o={cover:(t??[]).filter(e=>a.has(e))};await Ph(i.id,e=>n(e,t),[{kind:`settings`,patch:o}]),r=i}else i&&await Ee(i.id,e=>n(e,t))}catch(e){Q(I(e))}await w(),r&&F(r)}})}async function ne(e){await B1(e)&&await w()}async function re(e){await V1(e),i&&await w()}async function ie(e){if(window.confirm(`『${e.name}』を削除しますか？写真は取り込み済みに残ります`)){try{await B(e.id)}catch(e){Q(I(e))}await w()}}return w(),ve&&(j1(),f=qg(j),N_().then(e=>{if(!i)return;let t=w_();t&&Q(t),e&&w()})),()=>{i=!1,f?.(),d?.close(),u?.close(),document.removeEventListener(`click`,y),r.removeEventListener(`scroll`,v,!0),window.removeEventListener(`resize`,v),b(),C(),r.remove()}}var d0=e=>String(Math.round(e*1e3)/1e3);function f0(e){let t=Math.hypot(e.b.x-e.a.x,e.b.z-e.a.z);if(t===0)return[];let n=(e.b.x-e.a.x)/t,r=(e.b.z-e.a.z)/t,i=t=>({x:e.a.x+n*t,z:e.a.z+r*t}),a=[...e.openings].sort((e,t)=>e.from-t.from),o=[],s=0;for(let e of a){let n=Math.max(0,e.from),r=Math.min(t,e.to);n>s&&o.push([i(s),i(n)]),s=Math.max(s,r)}return s<t&&o.push([i(s),i(t)]),o}function p0(e,t=.4){let n=1/0,r=1/0,i=-1/0,a=-1/0;for(let t of e.rooms)n=Math.min(n,t.min.x),r=Math.min(r,t.min.z),i=Math.max(i,t.max.x),a=Math.max(a,t.max.z);let o=e.rooms.map(e=>`M${d0(e.min.x)} ${d0(e.min.z)}H${d0(e.max.x)}V${d0(e.max.z)}H${d0(e.min.x)}Z`).join(``),s=e.walls.flatMap(f0).map(([e,t])=>`M${d0(e.x)} ${d0(e.z)}L${d0(t.x)} ${d0(t.z)}`).join(``);return{viewBox:`${d0(n-t)} ${d0(r-t)} ${d0(i-n+t*2)} ${d0(a-r+t*2)}`,roomsD:o,wallsD:s}}var m0=`http://www.w3.org/2000/svg`;function h0(e){let t=p0(e),n=document.createElementNS(m0,`svg`);n.setAttribute(`viewBox`,t.viewBox),n.setAttribute(`class`,`plan`),n.setAttribute(`aria-hidden`,`true`);let r=document.createElementNS(m0,`path`);r.setAttribute(`d`,t.roomsD),r.setAttribute(`class`,`plan-floor`);let i=document.createElementNS(m0,`path`);return i.setAttribute(`d`,t.wallsD),i.setAttribute(`class`,`plan-walls`),n.append(r,i),n}function g0(e,t){let n=X(`main`,`screen themed create`);e.appendChild(n);let r=X(`div`,`page-body`),i=X(`input`,`name-input`);i.type=`text`,i.maxLength=30,i.placeholder=`わたし美術館`,i.setAttribute(`aria-label`,`美術館の名前`);let a=`single-room`,o={},s=X(`div`,`layout-grid`);for(let e of Object.values(lt)){let t=X(`button`,`layout-card`);t.type=`button`,t.append(h0(e),X(`span`,`layout-name`,e.name),X(`span`,`layout-cap`,`${e.capacity}枚まで`)),t.addEventListener(`click`,()=>c(e.id)),o[e.id]=t,s.appendChild(t)}function c(e){a=e;for(let[t,n]of Object.entries(o))n.setAttribute(`aria-pressed`,String(t===e))}c(a);let l={...dt},u=qd(l,e=>{l=e}),d=!1,f=null,p=Z(`btn primary`,`この間取りで作る`,async()=>{if(!d){d=!0,p.disabled=!0;try{let e=await R(i.value.slice(0,30),a,l),n=()=>t({name:`visit`,museumId:e.id,mode:`edit`},!0);f=i1.add({kind:`storage`,show:L_(()=>H_(Y_),e=>$_(K_,()=>{e(),n()}),n)})}catch(e){Q(I(e)),d=!1,p.disabled=!1}}});return n.append(Fd(`新しい美術館`,()=>t({name:`home`})),r),r.append(X(`label`,`field-label`,`名前`),i,X(`h2`,`section`,`間取り`),s,X(`h2`,`section`,`内装`),u.el,p),()=>{f?.(),n.remove()}}var _0=e=>`${e}枚は共有中の展示室で使われているので消せません`;function v0(e,t){let n=X(`main`,`screen themed library`);e.appendChild(n);let r=!0,i=[],a=0,o=new Set,s=new Map,c=new Set,l=()=>{for(let e of i)URL.revokeObjectURL(e);i=[]};async function u(){let e=++a,i;try{[i,s,c]=await Promise.all([Xe(),Qe(),$e()])}catch{r&&e===a&&Q(`保存データを読み込めませんでした`);return}if(!r||e!==a)return;for(let e of[...o])i.some(t=>t.id===e)||o.delete(e);l(),n.replaceChildren();let u=X(`div`,`page-body`);if(n.append(Fd(`取り込み済みの写真`,()=>t({name:`home`})),u),i.length===0){u.appendChild(X(`p`,`lead`,`まだ写真がありません。展示室の壁をタップして写真を追加できます`));return}u.appendChild(X(`p`,`lib-count`,`${i.length}枚`));let f=X(`div`,`thumbs lib-grid`),m=Z(`btn primary lib-delete`,`削除`,()=>void p(i)),h=()=>{m.disabled=o.size===0,m.textContent=o.size?`選んだ${o.size}枚を削除`:`削除`};for(let t of i)f.appendChild(d(t,e,h));h(),u.append(f,m)}function d(e,t,n){let l=X(`button`,`thumb lib-thumb`);return l.type=`button`,l.setAttribute(`aria-label`,e.name),l.setAttribute(`aria-pressed`,String(o.has(e.id))),l.addEventListener(`click`,()=>{o.has(e.id)?o.delete(e.id):o.add(e.id),l.setAttribute(`aria-pressed`,String(o.has(e.id))),n()}),(s.get(e.id)??0)>0&&l.appendChild(X(`span`,`lib-badge`,c.has(e.id)?`共有中`:`展示中`)),Ze(e.id,`thumb`).then(e=>{if(!r||t!==a||!e)return;let n=URL.createObjectURL(e);i.push(n);let o=document.createElement(`img`);o.src=n,o.alt=``,o.draggable=!1,l.prepend(o)}).catch(()=>{}),l}let f=!1;async function p(e){if(f||o.size===0)return;let t=e.filter(e=>o.has(e.id)).map(e=>e.id),n=t.filter(e=>c.has(e)),r=t.filter(e=>!c.has(e));if(r.length===0){Q(_0(n.length));return}let i=r.filter(e=>(s.get(e)??0)>0).length,a=i>0?`選んだ写真のうち${i}枚は展示中です。掛かっている作品も外れます。削除しますか？`:`選んだ${r.length}枚の写真を削除しますか？`;if(window.confirm(a)){f=!0;try{for(let e of r)await nt(e),o.delete(e);n.length>0&&Q(_0(n.length))}catch(e){Q(I(e))}f=!1,await u()}}return u(),()=>{r=!1,l(),n.remove()}}var y0=6e5,b0=`引き継ぎコードは英数字 10 文字です。もう一度ご確認ください。`;function x0(e){return e.normalize(`NFKC`).toUpperCase().replace(/[\s\-‐-―ー－]/g,``)}function S0(e){let t=x0(e);return t.length!==10||[...t].some(e=>!`ABCDEFGHJKMNPQRSTUVWXYZ23456789`.includes(e))?null:t}function C0(e){return[e.slice(0,5),e.slice(5)]}function w0(e){let t=Math.max(0,Math.ceil(e/1e3)),n=Math.floor(t/60),r=t%60;return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`}function T0(e,t){let n=e-t;return n>0&&n<=6e5?n:y0}function E0(e,t){let n=X(`main`,`screen themed settings`);e.appendChild(n);let r=!0,i=0,a=0,o=!1,s=null,c=()=>{clearInterval(a),a=0},l=(e,...t)=>{let n=X(`section`,`set-card`);return n.append(X(`h2`,`section`,e),...t.filter(e=>e!==null)),n},u=e=>X(`p`,`set-note`,e),d=e=>{let t=X(`p`,`set-msg ${e}`);return t.setAttribute(`role`,e===`error`?`alert`:`status`),t.hidden=!0,{el:t,set(e){t.textContent=e,t.hidden=e===``}}};async function f(e,t){t.set(hf(e)),await Bf()===`revoked`&&p()}async function p(){let e=++i,a,s=``;try{await Xf().catch(()=>{}),[a,s]=await Promise.all([Bf(),Vf()])}catch{r&&e===i&&Q(`保存データを読み込めませんでした`);return}if(!r||e!==i)return;c(),n.replaceChildren();let l=X(`div`,`page-body`);if(n.append(Fd(`設定`,()=>t({name:`home`})),l),a===`revoked`){l.append(m(),...o?[_(a)]:[]);return}let u=a===`pending`||a===`active`;u||l.appendChild(X(`p`,`lead set-lead`,`共有の合鍵は、はじめて展示室を共有する（または招待で参加する）ときに作られます。`)),l.append(h(s),g(u),_(a),v(u))}function m(){let e=d(`error`),t=Z(`btn primary`,`引き継ぎコードを入力する`,()=>{o=!0,p()}),n=Z(`btn settings-recheck`,`もう一度確かめる`,async()=>{n.disabled=!0,e.set(``);try{let t=await Uf();if(t===`active`){Q(`この端末の登録は有効でした`),p();return}e.set(t===`revoked`?`この端末の登録は、やはり外されています。引き継ぎコードを入力するか、新しく始めてください。`:lf)}catch(t){e.set(hf(t))}n.disabled=!1}),r=Z(`btn link`,`新しく始める`,async()=>{if(window.confirm(`この端末の古い登録を捨てて、新しい人として始めます。あなたが館長の展示室は、共有していない展示室としてこの端末に残ります（ほかの人の作品の写真が端末に無いぶんは外れます）。副館長・学芸員として参加している展示室は、この端末から見えなくなります。あなたが取り込んだ写真は「取り込み済みの写真」に残ります。よろしいですか？`)){r.disabled=!0;try{await Yf(),o=!1,Q(`新しく始めました`)}catch(t){e.set(hf(t))}r.disabled=!1,p()}}),i=l(`この端末の登録`,X(`p`,`set-alert`,Sf),u(`ほかの端末から「ほかの端末をすべて外す」が行われました。以前の登録に戻るには、元の端末で発行した引き継ぎコードを入力してください。`),X(`div`,`set-actions`),e.el);return i.querySelector(`.set-actions`).append(t,n,r),i}function h(e){let t=X(`input`,`name-input set-name`);t.type=`text`,t.value=e,t.placeholder=`例：いろは`,t.autocomplete=`off`,t.setAttribute(`aria-label`,`既定の表示名`);let n=d(`error`),r=d(`ok`),i=e,a=!1,o=async()=>{let e=t.value;if(e.trim()===i||a){e.trim()===i&&n.set(``);return}let o=kf(e);if(r.set(``),!o.ok)n.set(o.message);else{a=!0;try{await Wf(o.value),i=o.value,t.value=o.value,n.set(``),r.set(`保存しました`)}catch(e){n.set(I(e))}a=!1}};return t.addEventListener(`blur`,()=>void o()),t.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),t.blur())}),t.addEventListener(`input`,()=>{r.set(``)}),l(`表示名（既定）`,t,u(`共有する展示室で、あなたの作品に添えられる名前です（1〜20 文字）。展示室ごとにあとから変えられます。`),n.el,r.el)}function g(e){let t=d(`error`),n=X(`div`,`hv-out`);n.hidden=!0;let i=Z(`btn primary`,`引き継ぎコードを発行`,async()=>{i.disabled=!0,t.set(``);try{let e=await Qf().handover();if(!r)return;s={code:e.code,startedAt:performance.now(),remaining:T0(e.expiresAt,Date.now())},o()}catch(e){r&&await f(e,t)}r&&(i.disabled=!1)});i.disabled=!e;function o(){if(c(),n.replaceChildren(),!s){n.hidden=!0;return}let e=s,[t,r]=C0(e.code),i=X(`p`,`hv-code`);i.setAttribute(`aria-label`,`引き継ぎコード ${e.code.split(``).join(` `)}`),i.append(X(`span`,`hv-grp`,t),X(`span`,`hv-grp`,r));let o=X(`p`,`hv-left`),l=Z(`btn`,`コードをコピー`,async()=>{try{await navigator.clipboard.writeText(e.code),Q(`コピーしました`)}catch{Q(`コピーできませんでした。コードを見ながら入力してください`)}}),d=()=>{let t=e.remaining-(performance.now()-e.startedAt);t<=0?(c(),s=null,n.replaceChildren(X(`p`,`set-note`,`有効期限が切れました。もう一度発行してください。`))):o.textContent=`有効期限 あと ${w0(t)}`};n.append(i,o,l,u(`新しい端末の「引き継ぎコードを入力」に入れてください。1 回だけ使えます。コードは人に見せないでください。`)),n.hidden=!1,d(),a=window.setInterval(d,1e3)}return s&&o(),l(`機種変更・引き継ぎ`,u(`今の端末で発行したコードを、新しい端末に入力すると、共有の展示室をそのまま引き継げます。`),i,u(`新しいコードを発行すると、前のコードは使えなくなります。`),n,t.el)}function _(e){let t=X(`input`,`name-input set-code`);t.type=`text`,t.placeholder=`ABCDE-FGHJK`,t.autocomplete=`off`,t.autocapitalize=`characters`,t.spellcheck=!1,t.setAttribute(`aria-label`,`引き継ぎコード`);let n=d(`error`),i=Z(`btn primary`,`このコードで引き継ぐ`,async()=>{n.set(``);let a=S0(t.value);if(!a)n.set(b0);else if(e!==`active`||window.confirm(`この端末は、コードの持ち主として使うようになります。いまこの端末にある、あなたが館長の展示室は、共有していない展示室としてこの端末に残ります。副館長・学芸員として参加している展示室は、この端末からは開けなくなります（ほかの端末で同じ登録を使っていない場合は、元に戻せません）。よろしいですか？`)){i.disabled=!0;try{await Jf(a),o=!1,Q(`引き継ぎました`),t.value=``,r&&p();return}catch(e){r&&n.set(hf(e))}r&&(i.disabled=!1)}});return t.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),i.click())}),l(`引き継ぎコードを入力`,t,u(`スペースやハイフン、小文字のままでも入力できます。コードの期限は 10 分です。`),i,n.el)}function v(e){let t=d(`error`),n=Z(`btn link danger-link`,`ほかの端末をすべて外す`,async()=>{if(window.confirm(`この端末以外の、あなたの登録をすべて外します。外された端末では共有の展示室が開けなくなり、元に戻すには引き継ぎコードが必要です。発行済みの未使用のコードも使えなくなります。よろしいですか？`)){n.disabled=!0,t.set(``);try{await Qf().revokeOthers(),Q(`ほかの端末を外しました`)}catch(e){r&&await f(e,t)}r&&(n.disabled=!1)}});return n.disabled=!e,l(`この端末`,u(`機種変更のあとや、端末をなくしたときに使います。`),n,t.el)}return p(),()=>{r=!1,c(),n.remove()}}var D0=[{id:`rights`,label:`写真や作品が無断で使われている`},{id:`privacy`,label:`人の顔や個人の情報が写っている`},{id:`sexual`,label:`性的・暴力的な内容がある`},{id:`other`,label:`その他`}],O0=`この展示室を通報する`,k0=`運営者が内容を確かめ、必要なら公開を止めます。あなたの名前や連絡先は送られません。`,A0=`通報を送りました。ありがとうございます。`;function j0(e){return D0.find(t=>t.id===e)?.label??e}function M0(e,t){let n=D0.find(t=>t.id===e);if(!n)return null;let r=[...t.replace(/\s+/g,` `).trim()].slice(0,500).join(``);return{reason:n.id,detail:r}}function N0(e){let t=X(`div`,`notice-backdrop`),n=X(`div`,`notice report`);n.setAttribute(`role`,`dialog`),n.setAttribute(`aria-modal`,`true`),n.setAttribute(`aria-label`,O0);let r=X(`div`,`notice-body`);r.append(X(`p`,`report-title`,O0),X(`p`,`set-note`,k0));let i=X(`div`,`report-reasons`);i.setAttribute(`role`,`radiogroup`);let a=null,o=D0.map(e=>{let t=Z(`btn report-reason`,e.label,()=>{a=e.id,m()});return t.setAttribute(`role`,`radio`),i.appendChild(t),{id:e.id,el:t}}),s=X(`textarea`,`name-input report-detail`);s.maxLength=500,s.rows=3,s.placeholder=`くわしい内容（なくても送れます）`,s.setAttribute(`aria-label`,`くわしい内容`);let c=X(`p`,`set-alert report-msg`);c.setAttribute(`role`,`alert`),c.hidden=!0,r.append(i,s,c);let l=!1,u=!1,d=()=>{l||(l=!0,t.remove())},f=Z(`btn primary report-send`,`通報を送る`,()=>{let t=M0(a,s.value);!t||u||l||(u=!0,m(),c.hidden=!0,e(t).then(()=>{d(),Q(A0)},e=>{u=!1,c.textContent=hf(e),c.hidden=!1,m()}))}),p=Z(`btn report-cancel`,`やめる`,()=>{u||d()});function m(){for(let e of o)e.el.setAttribute(`aria-checked`,String(e.id===a));f.disabled=a===null||u,f.textContent=u?`送っています…`:`通報を送る`,p.disabled=u}m(),n.append(r,f,p),t.appendChild(n),Rd(t),Id().appendChild(t)}var P0=`運営者の窓口`,F0=`運営者の窓口は、まだ用意されていません（裏方に合言葉が設定されていません）。`;function I0(e){if(!Number.isFinite(e)||e<=0)return`0 MB`;if(e<1048576)return`${Math.max(1,Math.round(e/1024))} KB`;let t=e/1048576;return t<10?`${t.toFixed(1)} MB`:`${Math.round(t)} MB`}function L0(e){return e.blocked?`公開停止中（運営者が止めた）`:e.visibility===`public`?`全体公開`:`限定公開`}function R0(e){let t=new Date(e);if(Number.isNaN(t.getTime()))return``;let n=e=>String(e).padStart(2,`0`);return`${t.getFullYear()}/${n(t.getMonth()+1)}/${n(t.getDate())} ${n(t.getHours())}:${n(t.getMinutes())}`}function z0(e){let t=e&&typeof e==`object`?e:{},n=e=>typeof e==`string`?e:``,r=e=>typeof e==`number`&&Number.isFinite(e)&&e>=0?e:0,i=e=>Array.isArray(e)?e.filter(e=>e&&typeof e==`object`):[],a=i(t.reports).filter(e=>typeof e.id==`string`&&e.id!==``).map(e=>({id:n(e.id),museumId:n(e.museumId),museumName:n(e.museumName),reason:n(e.reason),detail:n(e.detail),createdAt:r(e.createdAt),museumExists:e.museumExists===!0})),o=i(t.museums).filter(e=>typeof e.id==`string`&&e.id!==``).map(e=>({id:n(e.id),name:n(e.name),owner:n(e.owner),visibility:n(e.visibility),blocked:e.blocked===!0,publicToken:typeof e.publicToken==`string`&&/^[A-Za-z0-9_-]{22}$/.test(e.publicToken)?e.publicToken:null,members:r(e.members),works:r(e.works),bytes:r(e.bytes),likes:r(e.likes),openReports:r(e.openReports),createdAt:r(e.createdAt),updatedAt:r(e.updatedAt)})),s=t.totals&&typeof t.totals==`object`?t.totals:{};return{reports:a,museums:o,totals:{museums:r(s.museums),bytes:r(s.bytes)}}}function B0(e){return`『${e}』を削除しますか？\n作品・写真・学芸員の登録がすべて消え、元に戻せません。`}function V0(e){return`『${e}』の全体公開を止めますか？\n限定公開に戻り、鑑賞用リンクは使えなくなります。館長は、運営者が解くまで全体公開に戻せません。`}function H0(e,t,n=_e===null?null:bf({base:_e})){let r=X(`main`,`screen themed admin-screen`);e.appendChild(r);let i=X(`div`,`page-body`);r.append(Fd(P0,()=>t({name:`home`})),i);let a=!0,o=``,s=!1,c=e=>{let t=X(`p`,`set-alert`,e);return t.setAttribute(`role`,`alert`),t};function l(e){o=``;let t=X(`section`,`set-card admin-login`);t.append(X(`h2`,`section`,`合言葉`),X(`p`,`set-note`,`運営者だけが知っている合言葉を入れてください。合言葉はこの端末に保存されません。`));let n=X(`input`,`name-input admin-code`);n.type=`password`,n.autocomplete=`off`,n.setAttribute(`autocapitalize`,`none`),n.setAttribute(`aria-label`,`運営者の合言葉`);let r=Z(`btn primary admin-open`,`開く`,()=>{n.value.trim()!==``&&u(n.value)});n.addEventListener(`keydown`,e=>{e.key===`Enter`&&r.click()}),t.append(n),e&&t.append(c(e)),t.append(r),i.replaceChildren(t)}async function u(e){if(n&&!s){s=!0;try{let t=z0(await n.adminOverview(e));if(!a)return;o=e,m(t)}catch(e){if(!a)return;e instanceof $&&e.code===`not_found`?l(F0):o===``||e instanceof $&&(e.code===`bad_code`||e.status===429)?l(hf(e)):Q(hf(e))}finally{s=!1}}}async function d(e,t){if(!n||s||o===``)return;s=!0;let r=!1;try{await e(n,o),r=!0}catch(e){a&&Q(hf(e))}finally{s=!1}a&&(r&&Q(t),await u(o))}let f=e=>{let t=X(`a`,`btn admin-view`,`見る`);return t.href=`#/s/${e}`,t.target=`_blank`,t.rel=`noopener`,t};function p(e){let t=X(`div`,`admin-actions`);return e.publicToken&&e.visibility===`public`&&t.append(f(e.publicToken)),e.blocked?t.append(Z(`btn admin-unblock`,`公開停止を解く`,()=>void d((t,n)=>t.adminBlock(n,e.id,!1),`公開停止を解きました（公開に戻すのは館長です）`))):t.append(Z(`btn admin-block`,`公開を止める`,()=>{window.confirm(V0(e.name))&&d((t,n)=>t.adminBlock(n,e.id,!0),`全体公開を止めました`)})),t.append(Z(`btn admin-delete`,`削除`,()=>{window.confirm(B0(e.name))&&d((t,n)=>t.adminDelete(n,e.id),`削除しました`)})),t}function m(e){let t=new Map(e.museums.map(e=>[e.id,e])),n=X(`section`,`set-card admin-totals`);n.append(X(`h2`,`section`,`全体`),X(`p`,`admin-line`,`展示室 ${e.totals.museums} 室・写真の合計 ${I0(e.totals.bytes)}`),Z(`btn admin-reload`,`読み直す`,()=>void u(o)));let r=X(`section`,`set-card admin-reports`);r.append(X(`h2`,`section`,`通報（未対応 ${e.reports.length} 件）`)),e.reports.length===0&&r.append(X(`p`,`set-note`,`未対応の通報はありません。`));for(let n of e.reports){let e=X(`div`,`admin-item`),i=t.get(n.museumId);e.append(X(`p`,`admin-name`,`『${n.museumName}』`),X(`p`,`admin-line`,`${j0(n.reason)}　${R0(n.createdAt)}`)),n.detail&&e.append(X(`p`,`admin-detail`,n.detail)),n.museumExists?i&&e.append(X(`p`,`set-note`,`いまの状態：${L0(i)}`)):e.append(X(`p`,`set-note`,`この展示室は、もうありません。`));let a=i?p(i):X(`div`,`admin-actions`);a.append(Z(`btn admin-close`,`済みにする`,()=>void d((e,t)=>e.adminCloseReport(t,n.id),`通報を済みにしました`))),e.append(a),r.append(e)}let a=X(`section`,`set-card admin-museums`);a.append(X(`h2`,`section`,`展示室（${e.museums.length} 室）`)),e.museums.length===0&&a.append(X(`p`,`set-note`,`共有されている展示室はありません。`));for(let t of e.museums){let e=X(`div`,`admin-item`);e.append(X(`p`,`admin-name`,`『${t.name}』`),X(`p`,`admin-line`,`館長：${t.owner||`（名前なし）`}　${L0(t)}`),X(`p`,`set-note`,`作品 ${t.works} 点・${I0(t.bytes)}・♡ ${t.likes}・登録 ${t.members} 人・通報 ${t.openReports} 件・更新 ${R0(t.updatedAt)}`),p(t)),a.append(e)}i.replaceChildren(n,r,a)}return n?l():i.replaceChildren(c(`このビルドには共有の機能がありません。`)),()=>{a=!1,o=``,r.remove()}}function U0(e,t={}){return(t.api??Qf()).previewInvite(e)}async function W0(e,t,n={}){let r=n.api??Qf(),{museumId:i}=await r.joinInvite(e,t);await Vf().catch(()=>`x`)===``&&await Wf(t).catch(()=>{});let a=(await r.listMuseums()).find(e=>e.id===i);if(!a)throw new $(`not_found`,pp,404);await j_(a);let o=(await Se()).find(e=>e.remote?.id===i);if(!o)throw new $(`server`,`うまくいきませんでした。しばらくしてからもう一度お試しください。`,0);return o.remote.state===`left`&&await Ee(o.id,e=>e.remote?{...e,remote:{...e.remote,state:`live`,seq:0,role:a.role}}:null,!1),await pg(o.id,{api:r}),o.id}var G0;function K0(e){G0=e}var q0=`招待`;function J0(e,t){let n=X(`main`,`screen themed join-screen`);e.appendChild(n);let r=X(`div`,`page-body`);n.append(Fd(q0,()=>t({name:`home`})),r);let i=!0,a=G0,o=(...e)=>{let t=X(`section`,`set-card join-card`);return t.append(...e),r.replaceChildren(t),t},s=()=>Z(`btn primary join-home`,`ホームへ`,()=>t({name:`home`},!0));function c(e){let t=X(`p`,`set-alert join-bad`,e);t.setAttribute(`role`,`alert`),o(t,s())}async function l(){if(!a){c(fp);return}let e=X(`p`,`set-note join-wait`,`招待を確かめています…`);e.setAttribute(`role`,`status`),o(e);let t;try{t=await U0(a)}catch(e){if(!i)return;let t=vp(e);if(t===`この招待は使えません。館長に新しい招待を頼んでください。`){c(t);return}let n=X(`p`,`set-msg error join-msg`,t);n.setAttribute(`role`,`alert`),o(n,Z(`btn primary join-retry`,`もう一度試す`,()=>void l()));return}i&&await u(a,t)}async function u(e,n){let a=X(`p`,`lead join-lead`);a.append(`『${n.museumName}』に学芸員として招かれています`,X(`br`),`（館長：${n.ownerName}）`);let s=X(`input`,`name-input join-name`);s.type=`text`,s.autocomplete=`off`,s.maxLength=40,s.placeholder=`例：いろは`,s.setAttribute(`aria-label`,`あなたの表示名`);let l=!1;s.addEventListener(`input`,()=>{l=!0}),Vf().then(e=>{i&&!l&&e&&(s.value=e)}).catch(()=>{});let u=X(`label`,`share-field`);u.append(X(`span`,`field-label`,`あなたの表示名`),s);let d=X(`p`,`set-msg error join-msg`);d.setAttribute(`role`,`alert`),d.hidden=!0;let f=e=>{d.textContent=e,d.hidden=e===``},p=Z(`btn primary join-go`,`参加する`,async()=>{let r=kf(s.value);if(!r.ok)f(r.message);else{f(``),p.disabled=!0;try{let a=await W0(e,r.value);if(!i)return;G0=void 0,Q(`『${n.museumName}』に参加しました`),t({name:`visit`,museumId:a,mode:`view`},!0);return}catch(e){if(!i)return;let t=vp(e);if(t===`この招待は使えません。館長に新しい招待を頼んでください。`){c(t);return}f(t)}p.disabled=!1}});s.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),p.click())}),o(a,u,d,h1(),p);let m=``;try{m=await Bf()}catch{return}i&&m===`revoked`&&(p.disabled=!0,f(Sf),r.firstElementChild?.append(Z(`btn link`,`設定を開く`,()=>t({name:`settings`}))))}return l(),()=>{i=!1,n.remove()}}var Y0=.4,X0=e=>({x:e.x+0,z:e.z+0});function Z0(e,t){return e.rooms.find(e=>t.x>=e.min.x&&t.x<=e.max.x&&t.z>=e.min.z&&t.z<=e.max.z)??null}function Q0(e,t){let n=(e,t,n)=>t>n?(t+n)/2:Math.min(Math.max(e,t),n);return{x:n(t.x,e.min.x+Y0,e.max.x-Y0),z:n(t.z,e.min.z+Y0,e.max.z-Y0)}}function $0(e,t){let n=null,r=1/0;for(let i of e.rooms){let e=Q0(i,t),a=Math.hypot(e.x-t.x,e.z-t.z);a<r&&(r=a,n=e)}return X0(n??t)}function ev(e,t,n){let r=$0(e,n),i=Z0(e,t)??Z0(e,$0(e,t)),a=Z0(e,r);if(!i||!a)return[];if(i.id===a.id)return[r];let o=[{key:`start`,room:i.id,pos:t,cost:0,prev:null}],s=new Set,c=null;for(;o.length;){o.sort((e,t)=>e.cost-t.cost);let t=o.shift();if(!s.has(t.key)){if(s.add(t.key),t.room===a.id){let e=t.cost+Math.hypot(r.x-t.pos.x,r.z-t.pos.z);(!c||e<c.total)&&(c={node:t,total:e})}for(let n of e.doors){let e=n.rooms[0]===t.room?n.rooms[1]:n.rooms[1]===t.room?n.rooms[0]:null;if(e===null)continue;let r=`${n.id}>${e}`;if(s.has(r))continue;let i=t.cost+Math.hypot(n.center.x-t.pos.x,n.center.z-t.pos.z);o.push({key:r,room:e,pos:n.center,cost:i,prev:t})}}}if(!c)return[];let l=[];for(let e=c.node;e&&e.prev;e=e.prev)l.unshift(X0(e.pos));return[...l,r]}function tv(e,t,n,r,i){let a=Kp(t),o=n.u1-n.u0,s=n.v1-n.v0,c=Math.tan(r/2),l=c*i,u=Math.max(Math.max(s/2/c,o/2/l)*1.15,.6),d=qp(t,(n.u0+n.u1)/2,0);return{pos:$0(e,{x:d.x+a.x*u,z:d.z+a.z*u}),yaw:Math.atan2(a.x,a.z)+0}}function nv(e,t,n){let r=X0(e),i=n,a=0;for(;a<t.length;){let e=t[a],n=Math.hypot(e.x-r.x,e.z-r.z);if(n<=i){r=X0(e),i-=n,a++;continue}let o=i/n;r=X0({x:r.x+(e.x-r.x)*o,z:r.z+(e.z-r.z)*o});break}return{pos:r,path:t.slice(a)}}var rv=.1,iv=.2,av=1e-9,ov=e=>Math.round(e*1e9)/1e9;function sv(e,t){for(let n of e.rooms)if(t.x>=n.min.x+.4-av&&t.x<=n.max.x-.4+av&&t.z>=n.min.z+.4-av&&t.z<=n.max.z-.4+av)return!0;for(let n of e.doors){let r=e.rooms.find(e=>e.id===n.rooms[0]),i=e.rooms.find(e=>e.id===n.rooms[1]);if(!r||!i)continue;let a=Math.min(r.max.x,i.max.x)-Math.max(r.min.x,i.min.x)<Math.min(r.max.z,i.max.z)-Math.max(r.min.z,i.min.z)?`x`:`z`,o=a===`x`?`z`:`x`;if(Math.abs(t[a]-n.center[a])<=.45000000100000004&&Math.abs(t[o]-n.center[o])<=n.width/2-iv+av)return!0}return!1}function cv(e,t,n){let r=sv(e,t)?t:$0(e,t),i=Math.hypot(n.x-r.x,n.z-r.z),a=Math.ceil(i/rv-av),o=X0(r);for(let t=1;t<=a;t++){let s=t===a?n:{x:ov(r.x+(n.x-r.x)*t*rv/i),z:ov(r.z+(n.z-r.z)*t*rv/i)};if(!sv(e,s))break;o=X0(s)}return o}function lv(e,t){let n=0,r=e;for(let e of t)n+=Math.hypot(e.x-r.x,e.z-r.z),r=e;return n}function uv(e,t,n){let r=e,i=n;for(let e of t){let t=Math.hypot(e.x-r.x,e.z-r.z);if(t>=i){if(t===0)return X0(e);let n=i/t;return X0({x:r.x+(e.x-r.x)*n,z:r.z+(e.z-r.z)*n})}i-=t,r=e}return X0(r)}var dv=1.5,fv=.2,pv=.3,mv=.15;function hv(e,t,n,r){let i=-r.z,a=r.x,o=t.x-n.x,s=t.z-n.z,c=Math.hypot(o,s),l=Math.abs(o*i+s*a);if(l<fv||c<pv)return null;for(let i of[1,.5]){let a=Math.min(dv,l)*i,o={x:n.x+r.x*a,z:n.z+r.z*a},s=(2*c+Math.hypot(o.x-t.x,o.z-t.z)+Math.hypot(n.x-o.x,n.z-o.z))/3,u=Math.max(4,Math.ceil(s/mv)),d=[],f=!0;for(let r=1;r<=u&&f;r++){if(r===u){d.push(X0(n));break}let i=r/u,a=(1-i)*(1-i),s=2*(1-i)*i,c=i*i,l=X0({x:a*t.x+s*o.x+c*n.x,z:a*t.z+s*o.z+c*n.z});sv(e,l)?d.push(l):f=!1}if(f)return d}return null}function gv(e,t,n,r,i){let a=ev(e,t,n);if(a.length===0)return a;let o=a[a.length-1],s=a.length>=2?a[a.length-2]:t,c=(a.length===1&&i?wv(e,t,o,r,i):null)??hv(e,s,o,r);return c?[...a.slice(0,-1),...c]:a}var _v=2.6,vv=3.2,yv=.6,bv=1.4,xv=.6,Sv=1.8;function Cv(e,t,n=_v){let r=null;for(let i of e.walls){let{u:e,dist:a}=Jp(i,t);a<=0||a>n||e<0||e>Gp(i)||(!r||a<r.dist)&&(r={wall:i,normal:Kp(i),dist:a})}return r}function wv(e,t,n,r,i){let a=-r.z,o=r.x,s=t.x-n.x,c=t.z-n.z,l=Math.hypot(s,c),u=Math.abs(s*a+c*o);if(u<fv||l<pv||Jp(i.wall,n).dist>2.6)return null;let d=Math.min(bv,Math.max(yv,l*xv)),f=Math.min(Sv,.8+l*.5),p=Math.min(Math.max(i.dist+d,f),Math.max(i.dist,vv))-i.dist;if(p<.1)return null;for(let a of[1,.5]){let o=p/.6*a,s=Math.min(dv,u)*a,c={x:t.x+i.normal.x*o,z:t.z+i.normal.z*o},d={x:n.x+r.x*s,z:n.z+r.z*s},f=(l+Math.hypot(c.x-t.x,c.z-t.z)+Math.hypot(d.x-c.x,d.z-c.z)+Math.hypot(n.x-d.x,n.z-d.z))/2,m=Math.max(6,Math.ceil(f/mv)),h=[],g=!0;for(let r=1;r<=m&&g;r++){if(r===m){h.push(X0(n));break}let i=r/m,a=1-i,o=a*a*a,s=3*a*a*i,l=3*a*i*i,u=i*i*i,f=X0({x:o*t.x+s*c.x+l*d.x+u*n.x,z:o*t.z+s*c.z+l*d.z+u*n.z});sv(e,f)?h.push(f):g=!1}if(g)return h}return null}var Tv=3.5,Ev=4.2;function Dv(e,t){return e<=0?1:t/Math.max(e,40)}function Ov(e,t,n){let r=e=>e?.kind===`art`&&e.placementId===n;return n!==null&&(r(e)||t.some(r))?n:e?.kind===`art`?e.placementId:null}function kv(e){return e>0?Math.min(6,Math.max(-6,Math.log2(e)*Tv))+0:-6}function Av(e){return e.mode===`edit`&&e.target===`art`&&e.isSelected?`resize`:e.mode===`view`&&e.target===`art`&&e.ratio>=1.12?e.isFront||e.nearerThanStand?`open-viewer`:`approach`:e.ratio>1.12||e.ratio<1/1.12?`dolly`:`none`}var jv=Math.cos(Math.PI/3);function Mv(e,t,n,r){let i=Z0(e,r.pos),a=Z0(e,n);if(!i||!a||i.id!==a.id||Jp(t,r.pos).dist>Jp(t,n).dist)return!1;let o=Kp(t),s=-Math.sin(r.yaw),c=-Math.cos(r.yaw);return-(s*o.x+c*o.z)>=jv}function Nv(e,t){return e<=1.01&&t<=.8}function Pv(e,t,n,r){let i=kv(r);return cv(e,t,{x:t.x-Math.sin(n)*i,z:t.z-Math.cos(n)*i})}function Fv(e,t,n){let r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i);return a<=n?{x:t.x,z:t.z}:{x:e.x+r/a*n,z:e.z+i/a*n}}function Iv(e,t){return Math.hypot(t.x-e.x,t.y-e.y)<=8&&t.t-e.t<=500}function Lv(e,t){return Math.hypot(t.x-e.x,t.y-e.y)>8}var Rv=class{el;camera;targets;wallLookup;onTap=()=>{};onDrag=()=>{};onTouchStart=()=>{};onDragStart=()=>!1;onDragMove=()=>{};onDragEnd=()=>{};onPinchStart=()=>{};onPinch=()=>{};onPinchEnd=()=>{};down=null;last={x:0,y:0};activeId=null;invalid=!1;pts=new Map;pinch=null;downHit=null;claimed=null;ray=new Rs;constructor(e,t,n,r){this.el=e,this.camera=t,this.targets=n,this.wallLookup=r,e.style.touchAction=`none`,e.addEventListener(`pointerdown`,this.handleDown),e.addEventListener(`pointermove`,this.handleMove),e.addEventListener(`pointerup`,this.handleUp),e.addEventListener(`pointercancel`,this.handleCancel)}dispose(){this.el.removeEventListener(`pointerdown`,this.handleDown),this.el.removeEventListener(`pointermove`,this.handleMove),this.el.removeEventListener(`pointerup`,this.handleUp),this.el.removeEventListener(`pointercancel`,this.handleCancel)}dropStale(){let e=this.pinch,t=this.claimed===!0;for(let e of this.pts.keys())try{this.el.releasePointerCapture(e)}catch{}this.pts.clear(),this.pinch=null,this.activeId=null,this.down=null,this.invalid=!1,this.claimed=null,this.downHit=null,e?this.onPinchEnd(e.ratio):t&&this.onDragEnd()}handleDown=e=>{if(e.pointerType===`touch`&&e.isPrimary===!0&&this.pts.size>0&&this.dropStale(),this.pts.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.activeId!==null&&e.pointerId!==this.activeId){let t=this.pinch===null&&!this.invalid&&this.pts.size===2?this.pts.get(this.activeId):void 0;if(this.invalid=!0,!t)return;this.claimed===!0&&this.onDragEnd();try{this.el.setPointerCapture(e.pointerId)}catch{}this.pinch={ids:[this.activeId,e.pointerId],startDist:this.spread([this.activeId,e.pointerId]),ratio:1},this.onPinchStart(this.pick((t.x+e.clientX)/2,(t.y+e.clientY)/2),[this.pick(t.x,t.y),this.pick(e.clientX,e.clientY)])}else{this.activeId=e.pointerId,this.invalid=!1,this.down={x:e.clientX,y:e.clientY,t:e.timeStamp},this.last={x:e.clientX,y:e.clientY},this.claimed=null,this.downHit=this.pickAt(e.clientX,e.clientY);try{this.el.setPointerCapture(e.pointerId)}catch{}this.onTouchStart()}};handleMove=e=>{if(this.pts.has(e.pointerId)&&this.pts.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pinch){this.pinch.ids.includes(e.pointerId)&&(this.pinch.ratio=Dv(this.pinch.startDist,this.spread(this.pinch.ids)),this.onPinch(this.pinch.ratio));return}if(e.pointerId!==this.activeId||this.invalid)return;let t=e.clientX-this.last.x,n=e.clientY-this.last.y;this.last={x:e.clientX,y:e.clientY},t===0&&n===0||this.claimed===null&&(this.down&&!Lv(this.down,this.last)||(this.claimed=this.downHit?this.onDragStart(this.downHit.hit,this.rayAt(e.clientX,e.clientY).clone()):!1,!this.claimed))||(this.claimed?this.onDragMove(this.rayAt(e.clientX,e.clientY).clone()):this.onDrag(t,n))};releaseMulti(e){if(!this.pinch&&!(this.invalid&&this.pts.size>0))return!1;this.pts.delete(e.pointerId);try{this.el.releasePointerCapture(e.pointerId)}catch{}if(this.pinch?.ids.includes(e.pointerId)){let e=this.pinch.ratio;this.pinch=null,this.onPinchEnd(e)}return this.pts.size===0&&(this.activeId=null,this.down=null,this.invalid=!1,this.claimed=null,this.downHit=null),!0}spread(e){let t=this.pts.get(e[0]),n=this.pts.get(e[1]);return t&&n?Math.hypot(t.x-n.x,t.y-n.y):0}handleUp=e=>{if(this.releaseMulti(e)||(this.pts.delete(e.pointerId),e.pointerId!==this.activeId))return;let t=this.down,n=!this.invalid,r=this.claimed===!0,i=this.claimed===!1;if(this.reset(e.pointerId),r){this.onDragEnd();return}if(!t||!n||i)return;let a={x:e.clientX,y:e.clientY,t:e.timeStamp};if(Iv(t,a)){let e=this.el.getBoundingClientRect();this.onTap(this.pick(a.x,a.y),e.width>0?(a.x-e.left)/e.width:.5)}};handleCancel=e=>{if(this.releaseMulti(e)||(this.pts.delete(e.pointerId),e.pointerId!==this.activeId))return;let t=this.claimed===!0;this.reset(e.pointerId),t&&this.onDragEnd()};reset(e){try{this.el.releasePointerCapture(e)}catch{}this.activeId=null,this.down=null,this.invalid=!1,this.claimed=null,this.downHit=null}rayAt(e,t){let n=this.el.getBoundingClientRect(),r=new br((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1);return this.ray.setFromCamera(r,this.camera),this.ray.ray}pick(e,t){return this.rayAt(e,t),zv(this.ray,this.targets(),this.wallLookup)}pickAt(e,t){return{hit:this.pick(e,t),ray:this.ray.ray.clone()}}};function zv(e,t,n){let r=e.intersectObjects(t,!0),i=r[0],a=i?.object.userData.wallId;if(a){let e=i.distance;i=r.find(t=>t.object.userData.placementId&&t.object.userData.artWallId===a&&t.distance<=e+.1)??i}if(!i)return null;let o=i.object.userData;if(o.placementId){let e=o.artWallId?n(o.artWallId):void 0;return e?{kind:`art`,placementId:o.placementId,wallId:e.id,u:Jp(e,{x:i.point.x,z:i.point.z}).u,v:i.point.y}:{kind:`art`,placementId:o.placementId}}if(o.wallId){let e=n(o.wallId);return e?{kind:`wall`,wallId:o.wallId,u:Jp(e,{x:i.point.x,z:i.point.z}).u,v:i.point.y}:null}return{kind:`floor`,point:{x:i.point.x,z:i.point.z}}}function Bv(e){let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function Vv(e){let t=Math.min(1,Math.max(0,e)),n=0,r=1;for(let e=0;e<40;e++){let e=(n+r)/2;Bv(e)<t?n=e:r=e}return(n+r)/2}function Hv(e,t,n){return e*(1-Bv(t/n))}var Uv=1.5,Wv=Math.PI/3;function Gv(e,t){return!e||e.pos.x!==t.pos.x||e.pos.z!==t.pos.z||e.yaw!==t.yaw||e.pitch!==t.pitch||(e.off?.x??0)!==(t.off?.x??0)||(e.off?.y??0)!==(t.off?.y??0)||(e.off?.z??0)!==(t.off?.z??0)}var Kv=Math.PI*2;function qv(e){return e-Kv*Math.floor((e+Math.PI)/Kv)}function Jv(e,t,n){let r=Math.max(-Wv,Math.min(Wv,e.pitch+n));return{pos:{...e.pos},yaw:qv(e.yaw+t),pitch:r}}function Yv(e,t){return qv(t-e)}var Xv=1.6,Zv=3.5,Qv=.4,$v=.18,ey=.2,ty=40*Math.PI/180;function ny(e,t,n,r=Xv,i=Zv){let a=Math.sign(t)*Math.min(r,Math.sqrt(2*i*Qv*Math.abs(t)),Math.abs(t)/$v),o=e+Math.max(-i*n,Math.min(i*n,a-e)),s=o*n;return Math.abs(s)>Math.abs(t)&&Math.sign(s)===Math.sign(t)&&(s=t,o=t/n),{step:s,vel:o}}function ry(e,t,n){return e+Yv(e,t)*Math.min(1,Math.max(0,n))}var iy=class{yawVel=0;pitchVel=0;stopT=-1;stopYaw=0;stopPitch=0;get turning(){return this.yawVel!==0||this.pitchVel!==0}get stopping(){return this.stopT>=0}resume(){this.stopT=-1}update(e,t,n,r){if(t<=0)return!1;this.stopT=-1;let i=!0;if(n===null)this.yawVel=this.decay(this.yawVel,t),e.yaw=Yv(0,e.yaw+this.yawVel*t),this.yawVel!==0&&(i=!1);else{let r=Yv(e.yaw,n),a=ny(this.yawVel,r,t);this.yawVel=a.vel,Math.abs(r-a.step)<3e-4&&Math.abs(a.vel)<.01?(e.yaw=Yv(0,n),this.yawVel=0):(e.yaw=Yv(0,e.yaw+a.step),i=!1)}if(r===null)this.pitchVel=this.decay(this.pitchVel,t),e.pitch=ay(e.pitch+this.pitchVel*t),this.pitchVel!==0&&(i=!1);else{let n=ay(r)-e.pitch,a=ny(this.pitchVel,n,t);this.pitchVel=a.vel,Math.abs(n-a.step)<3e-4&&Math.abs(a.vel)<.01?(e.pitch=ay(r),this.pitchVel=0):(e.pitch=ay(e.pitch+a.step),i=!1)}return i}decay(e,t){let n=Zv*t;return Math.abs(e)<=n?0:e-Math.sign(e)*n}beginStop(){this.stopT>=0||(this.stopT=0,this.stopYaw=this.yawVel,this.stopPitch=this.pitchVel)}stopStep(e,t){if(this.stopT<0)return!0;if(t<=0)return!1;this.stopT+=t;let n=Math.min(1,this.stopT/ey);return this.yawVel=Hv(this.stopYaw,this.stopT,ey),this.pitchVel=Hv(this.stopPitch,this.stopT,ey),e.yaw=Yv(0,e.yaw+this.yawVel*t),e.pitch=ay(e.pitch+this.pitchVel*t),n>=1&&(this.yawVel=0,this.pitchVel=0,this.stopT=-1,!0)}};function ay(e){return Math.max(-Wv,Math.min(Wv,e))}var oy=.05;function sy(e,t,n=Uv){let r=Math.atan2(e-n,Math.max(t,oy));return Math.max(-ty,Math.min(ty,r))}var cy=1.4,ly=.4,uy=.6,dy=.2,fy=.4,py={speed:cy,accelS:ly,brakeM:uy},my={speed:2.8,accelS:.8,brakeM:1.5};function hy(e,t=py){let n=t.brakeM;if(e>=n)return t.speed;if(e<=0)return 0;let r=0,i=1;for(let t=0;t<40;t++){let t=(r+i)/2;2*n*(t*t*t-t*t*t*t/2)<e?r=t:i=t}return t.speed*Bv((r+i)/2)}var gy=class{speed=0;t=0;stopT=-1;stopV0=0;stopDur=dy;gait=py;downV0=0;downT=0;begin(e=py){this.gait=e,this.stopT=-1,this.t=Vv(Math.min(1,this.speed/e.speed))*e.accelS,this.downV0=this.speed>e.speed?this.speed:0,this.downT=0}step(e,t,n=1){if(e<=0)return 0;this.t+=e;let r=this.gait,i=r.speed*Bv(this.t/r.accelS),a=hy(t,r);this.downV0>0&&(this.downT+=e,i=r.speed+(this.downV0-r.speed)*(1-Bv(this.downT/fy)),a=hy(t,{speed:i,accelS:r.accelS,brakeM:r.brakeM*(i/r.speed)}),this.downT>=fy&&(this.downV0=0));let o=Math.min(i,a)*Math.min(1,Math.max(0,n)),s=Math.min(o*e,Math.max(0,t));return this.speed=s/e,s}finish(){this.speed=0,this.t=0,this.stopT=-1,this.downV0=0}beginStop(){if(this.stopT>=0)return;this.stopT=0,this.stopV0=this.speed;let e=this.speed/cy;this.stopDur=e>1?dy*e*1.02:dy,this.downV0=0}get stopping(){return this.stopT>=0}get stoppingFast(){return this.stopT>=0&&this.stopV0>1.4}get resting(){return this.speed===0}stopStep(e,t){if(this.stopT<0||e<=0)return 0;this.stopT+=e;let n=Hv(this.stopV0,this.stopT,this.stopDur),r=Math.min(n*e,Math.max(0,t));return this.stopT>=this.stopDur||n<=0?(this.speed=0,this.t=0,this.stopT=-1,r):(this.speed=r/e,r)}},_y=1,vy=.8,yy=.25,by=class{goal=null;aim(e,t,n){let r=(e.x-t.x)*n.x+(e.z-t.z)*n.z,i=t.x+n.x*r-e.x,a=t.z+n.z*r-e.z;Math.hypot(i,a)>vy&&(i=0,a=0);let o={x:i,y:t.y-Uv,z:a};return this.goal={stand:{...e},normal:{...n},reach:r,off:o},o}wanted(e){let t=this.goal;if(!t)return{x:0,y:0,z:0};let n=e.x-t.stand.x,r=e.z-t.stand.z,i=Math.max(0,n*t.normal.x+r*t.normal.z),a=Math.abs(n*t.normal.z-r*t.normal.x),o=1-Bv(Math.hypot(i,a)/_y);return{x:t.off.x*o,y:t.off.y*o,z:t.off.z*o}}update(e,t){let n=this.wanted(e.pos),r=e.off??{x:0,y:0,z:0},i=n.x-r.x,a=n.y-r.y,o=n.z-r.z,s=Math.hypot(i,a,o);if(s===0)return!0;let c=Math.max(s*(1-Math.exp(-6*t)),yy*t);if(c>=s)return e.off=n,!0;let l=c/s;return e.off={x:r.x+i*l,y:r.y+a*l,z:r.z+o*l},!1}},xy=1.2,Sy=.25,Cy=.5,wy=80*Math.PI/180,Ty=140*Math.PI/180,Ey=class{L;view;onArrive=null;alignLook=null;onWalkStart=null;onStop=null;onStandReached=null;path=[];stand=null;phase=`idle`;pending=null;reached=!1;pace=new gy;gaze=new iy;lift=new by;blend=0;startPitch=0;lastPathYaw=null;lastWorkYaw=0;constructor(e,t){this.L=e,this.view=t}get moving(){return this.phase!==`idle`}get standReached(){return this.reached}walkTo(e,t=py){this.onWalkStart?.(),this.holdRetap()?(this.pending={kind:`to`,p:e,gait:t},this.reached=!1):(this.pending=null,this.begin(ev(this.L,this.view.pos,e),null,t))}holdRetap(){return this.phase===`stopping`&&this.pace.stoppingFast&&this.pace.speed>.75}walkToStand(e,t,n){this.onWalkStart?.();let r=Math.atan2(n.x,n.z)+0;this.holdRetap()?(this.pending={kind:`stand`,pos:e,target:t,normal:n},this.reached=!1):(this.pending=null,this.beginStand(e,t,n)),this.alignLook?.(r)}beginStand(e,t,n){let r=Z0(this.L,e)?.id??null;this.lift.aim(e,t,n);let i=gv(this.L,this.view.pos,e,n,Cv(this.L,this.view.pos));this.begin(i,{target:t,roomId:r,finalYaw:Math.atan2(n.x,n.z)+0})}releasePending(){let e=this.pending;e&&(this.pending=null,e.kind===`to`?this.begin(ev(this.L,this.view.pos,e.p),null,e.gait):this.beginStand(e.pos,e.target,e.normal))}begin(e,t,n=py){this.path=e,this.stand=t,this.phase=`walk`,this.reached=!1,this.pace.begin(n),this.gaze.resume(),this.lastPathYaw=null,this.startPitch=this.view.pitch,this.lastWorkYaw=t?t.finalYaw:0;let r=Z0(this.L,this.view.pos)?.id??null;this.blend=t&&r!==null&&r===t.roomId?1:0,e.length===0&&!t&&(this.phase=`idle`)}stop(){this.pending?(this.pending=null,this.onStop?.()):this.phase!==`idle`&&this.phase!==`stopping`&&(this.onStop?.(),this.pace.speed===0&&!this.gaze.turning?this.finishStop():(this.phase=`stopping`,this.pace.beginStop(),this.gaze.beginStop()))}finishStop(){this.pending=null,this.phase=`idle`,this.path=[],this.stand=null,this.pace.finish()}update(e){if(e<=0)return;let t=this.lift.update(this.view,e);if(this.phase===`idle`)return;let n=this.view;if(this.phase===`stopping`){let t=nv(n.pos,this.path,this.pace.stopStep(e,lv(n.pos,this.path)));if(n.pos=t.pos,this.path=t.path,this.pending&&(!this.pace.stopping||this.pace.speed<=.75)){this.releasePending();return}let r=this.alignLook?!0:this.gaze.stopStep(n,e);!this.pace.stopping&&r&&this.finishStop();return}let r=!this.alignLook;if(this.phase===`settle`&&!r)this.phase=`idle`,this.arrive();else{if(this.phase===`walk`){this.trackPath();let t=r?this.turnFactor():1,i=nv(n.pos,this.path,this.pace.step(e,lv(n.pos,this.path),t));n.pos=i.pos,this.path=i.path,this.path.length===0&&(this.pace.finish(),this.phase=r?`settle`:`idle`,this.stand&&(this.reached=!0,r||this.onStandReached?.()),this.phase===`idle`&&this.arrive())}if(r&&(this.phase===`walk`||this.phase===`settle`)){let r=this.phase===`settle`;r?this.blend=1:this.stand&&(this.blend=Math.min(1,this.blend+(this.inWorkRoom()?e/Cy:0)));let{yaw:i,pitch:a}=this.targets(),o=this.gaze.update(n,e,i,a);r&&o&&t&&(this.phase=`idle`,this.arrive())}}}arrive(){let e=this.stand!==null;this.stand=null,e&&this.onArrive?.()}inWorkRoom(){return this.stand!==null&&Z0(this.L,this.view.pos)?.id===this.stand.roomId}trackPath(){let e=this.view.pos,t=uv(e,this.path,xy);Math.hypot(t.x-e.x,t.z-e.z)>Sy&&(this.lastPathYaw=Dy(e,t))}turnFactor(){return this.lastPathYaw===null?1:1-(1-(1-.85*Bv((Math.abs(Yv(this.view.yaw,this.lastPathYaw))-wy)/(Ty-wy))))*(1-Bv(this.blend))}targets(){let e=this.stand;if(!e)return{yaw:this.lastPathYaw,pitch:null};let t=this.view.off,n={x:this.view.pos.x+(t?.x??0),z:this.view.pos.z+(t?.z??0)},r=e.target.x-n.x,i=e.target.z-n.z,a=Math.hypot(r,i);a>.05&&(this.lastWorkYaw=Dy(n,e.target));let o=Bv(this.blend),s=this.lastPathYaw===null?this.lastWorkYaw:ry(this.lastPathYaw,this.lastWorkYaw,o),c=sy(e.target.y,a,Uv+(t?.y??0));return{yaw:s,pitch:this.startPitch+(c-this.startPitch)*o}}};function Dy(e,t){return Math.atan2(-(t.x-e.x),-(t.z-e.z))+0}var Oy=1.5,ky=.05;function Ay(e,t,n,r){let i=Kp(t),a=qp(t,n,0),o=Z0(e,{x:a.x+i.x*ky,z:a.z+i.z*ky});if(!o)return null;let s=Math.abs(i.x)>Math.abs(i.z)?o.max.x-o.min.x:o.max.z-o.min.z,c=Math.min(Oy,s/2),l=Q0(o,{x:a.x+i.x*c,z:a.z+i.z*c});return Math.hypot(r.x-a.x,r.z-a.z)<=Math.hypot(l.x-a.x,l.z-a.z)||Math.hypot(l.x-r.x,l.z-r.z)<.3?null:l}var jy=.005;function My(e,t){return{dYaw:e*jy,dPitch:t*jy}}var Ny=Math.PI/180,Py={calm:{tau:.22,deadband:.6*Ny,gain:.85},normal:{tau:.12,deadband:.3*Ny,gain:1},brisk:{tau:.06,deadband:0,gain:1}},Fy={calm:`おだやか`,normal:`ふつう`,brisk:`きびきび`},Iy=`wb.gyro.comfort`;function Ly(){try{return typeof window>`u`?void 0:window.localStorage}catch{return}}function Ry(e=Ly()){try{let t=e?.getItem(Iy);return t===`calm`||t===`normal`||t===`brisk`?t:`calm`}catch{return`calm`}}function zy(e,t=Ly()){try{t?.setItem(Iy,e)}catch{}}function By(e,t,n){let r=t-e;return Math.abs(r)<=n?e:t-Math.sign(r)*n}var Vy=Math.PI/180,Hy=1e3,Uy=.5*Math.PI/180,Wy=.4,Gy=`wb.look`;function Ky(){if(typeof window>`u`||typeof DeviceOrientationEvent>`u`||window.isSecureContext===!1)return Promise.resolve(`unsupported`);let e=DeviceOrientationEvent.requestPermission;if(typeof e==`function`){let t;try{t=e.call(DeviceOrientationEvent)}catch{return Promise.resolve(`denied`)}return t.then(e=>e===`granted`?`granted`:`denied`,()=>`denied`)}return new Promise(e=>{let t=t=>{clearTimeout(r),window.removeEventListener(`deviceorientation`,n),e(t)},n=e=>{(e.alpha!==null||e.beta!==null||e.gamma!==null)&&t(`granted`)},r=setTimeout(()=>t(`unsupported`),Hy);window.addEventListener(`deviceorientation`,n)})}var qy=new G(0,0,1),Jy=new xr(-Math.sqrt(.5),0,0,Math.sqrt(.5));function Yy(e,t,n,r){let i=new xr().setFromEuler(new ei(t*Vy,e*Vy,-n*Vy,`YXZ`));i.multiply(Jy),i.multiply(new xr().setFromAxisAngle(qy,-r*Vy));let a=new G(0,0,-1).applyQuaternion(i);return{yaw:Math.atan2(-a.x,-a.z),pitch:Math.asin(Math.max(-1,Math.min(1,a.y)))}}function Xy(){let e=window.screen?.orientation?.angle;if(typeof e==`number`)return e;let t=window.orientation;return typeof t==`number`?t:0}var Zy=class{view;comfort;win;base=0;devOrigin=0;heldYaw=0;heldPitch=0;devYaw=0;devPitch=0;rawYaw=0;rawPitch=0;haveSample=!1;alignTarget=null;alignDeadline=null;alignVel=0;pitchOffset=0;pitchRate=0;on=!1;constructor(e,t=Py.calm,n=typeof window>`u`?null:window){this.view=e,this.comfort=t,this.win=n}listener=e=>this.handle(e);get active(){return this.on}get aligning(){return this.alignTarget!==null||this.alignVel!==0}start(){this.on||(this.on=!0,this.haveSample=!1,this.alignTarget=null,this.alignVel=0,this.win?.addEventListener(`deviceorientation`,this.listener))}stop(){this.on&&(this.on=!1,this.alignTarget=null,this.alignVel=0,this.win?.removeEventListener(`deviceorientation`,this.listener))}handle(e){e.alpha!==null&&e.beta!==null&&e.gamma!==null&&this.onOrientation(e.alpha,e.beta,e.gamma,Xy())}onOrientation(e,t,n,r){let i=Yy(e,t,n,r);this.rawYaw=i.yaw,this.rawPitch=i.pitch,this.haveSample||(this.haveSample=!0,this.heldYaw=this.devYaw=this.devOrigin=i.yaw,this.heldPitch=this.devPitch=i.pitch,this.base=this.view.yaw,this.pitchOffset=this.view.pitch-this.comfort.gain*i.pitch,this.pitchRate=Math.abs(this.pitchOffset)/Wy)}setComfort(e){this.haveSample&&(this.base=this.yawNow()-e.gain*(this.devYaw-this.devOrigin),this.pitchOffset=this.view.pitch-e.gain*this.devPitch,this.pitchRate=Math.abs(this.pitchOffset)/Wy),this.comfort=e}yawNow(){return this.base+this.comfort.gain*(this.devYaw-this.devOrigin)}update(e){if(!this.on||!this.haveSample||e<=0)return;let{tau:t,deadband:n,gain:r}=this.comfort;this.heldYaw+=By(0,Yv(this.heldYaw,this.rawYaw),n),this.heldPitch=By(this.heldPitch,this.rawPitch,n);let i=t>0?1-Math.exp(-e/t):1;if(this.devYaw+=i*(this.heldYaw-this.devYaw),this.devPitch+=i*(this.heldPitch-this.devPitch),this.alignTarget!==null){let t=Yv(this.yawNow(),this.alignTarget),n=ny(this.alignVel,t,e);this.base+=n.step,this.alignVel=n.vel,(Math.abs(t-n.step)<Uy||this.alignDeadline!==null&&(this.alignDeadline-=e)<=0)&&(this.alignTarget=null)}else if(this.alignVel!==0){let t=Zv*e;this.alignVel=Math.abs(this.alignVel)<=t?0:this.alignVel-Math.sign(this.alignVel)*t,this.base+=this.alignVel*e}this.alignTarget===null&&(this.alignDeadline=null);let a=Math.abs(this.pitchOffset);a>0&&(this.pitchOffset=a<=this.pitchRate*e?0:this.pitchOffset-Math.sign(this.pitchOffset)*this.pitchRate*e),this.view.yaw=Yv(0,this.yawNow()),this.view.pitch=Math.max(-Wv,Math.min(Wv,r*this.devPitch+this.pitchOffset))}nudge(e){this.alignTarget=null,this.alignVel=0,this.haveSample?this.base+=e:this.view.yaw=Yv(0,this.view.yaw+e)}cancelAlign(){this.alignTarget=null}alignTo(e){this.alignTarget=e,this.alignDeadline=null}endAlignSoon(e=1){this.alignTarget!==null&&(this.alignDeadline=e)}};function Qy(e){return e.mode===`edit`&&e.placements===0&&!e.overlayOpen}function $y(e){return e.mode===`edit`&&!e.entering}var e2=1.1,t2=1.6,n2=1.2,r2=.8,i2=.5,a2=.8,o2=(e,t,n)=>Math.min(n,Math.max(t,e));function s2(e,t){let n=e.rooms.find(e=>e.id===t.rooms[0]),r=e.rooms.find(e=>e.id===t.rooms[1]),i=!0;n&&r&&(i=Math.min(n.max.x,r.max.x)-Math.max(n.min.x,r.min.x)<Math.min(n.max.z,r.max.z)-Math.max(n.min.z,r.min.z));let a=t.width/2+i2;return i?{x0:t.center.x-a2,x1:t.center.x+a2,z0:t.center.z-a,z1:t.center.z+a}:{x0:t.center.x-a,x1:t.center.x+a,z0:t.center.z-a2,z1:t.center.z+a2}}function c2(e){let t=e.max.x-e.min.x,n=e.max.z-e.min.z,r=t>=n?`x`:`z`,i=Math.max(t,n),a=Math.min(t,n),o=Math.max(r2,i-2),s=Math.max(2,Math.round(o/n2)+1),c=Array.from({length:s},(e,t)=>-o/2+o*t/(s-1)),l=o2(a*.22,e2,t2),u=a<4?[a/2]:[l,a-l],d={x:(e.min.x+e.max.x)/2,z:(e.min.z+e.max.z)/2};return u.map(t=>r===`x`?{room:e.id,x:d.x,z:e.min.z+t,length:o,axis:r,heads:c}:{room:e.id,x:e.min.x+t,z:d.z,length:o,axis:r,heads:c})}function l2(e){let t=e.doors.map(t=>s2(e,t)),n=(e,n)=>t.some(t=>e>=t.x0&&e<=t.x1&&n>=t.z0&&n<=t.z1),r=[];for(let i of e.rooms)for(let e of c2(i)){let i=t=>e.axis===`x`?{x:e.x+t,z:e.z}:{x:e.x,z:e.z+t},a=u2(e);t.some(e=>a.x1>=e.x0&&a.x0<=e.x1&&a.z1>=e.z0&&a.z0<=e.z1)||r.push({...e,heads:e.heads.filter(e=>!n(i(e).x,i(e).z))})}return r}function u2(e,t=0){let n=(e.axis===`x`?e.length:0)/2+t/2,r=(e.axis===`z`?e.length:0)/2+t/2;return{x0:e.x-n,x1:e.x+n,z0:e.z-r,z1:e.z+r}}var d2=.04,f2=.03,p2=.034,m2=.075,h2=.026,g2=1.9,_2=`#fff1cf`,v2=class{group=new vi;railCount;headCount;geos=[];meshes=[];body=new Ma({color:8947848});lens=new Ma({color:_2});glow;glowTex=ld();disposed=!1;constructor(e,t){this.glow=new Ma({map:this.glowTex,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});let n=l2(e);this.railCount=n.length,this.headCount=n.reduce((e,t)=>e+t.heads.length,0);let r=e.ceiling,i=new _i,a=(e,t,n,r)=>{if(this.geos.push(e),n===0)return;let a=new no(e,t,n);for(let e=0;e<n;e++)i.position.set(0,0,0),i.rotation.set(0,0,0),i.scale.set(1,1,1),r(e),i.updateMatrix(),a.setMatrixAt(e,i.matrix);a.instanceMatrix.needsUpdate=!0,a.frustumCulled=!1,a.raycast=()=>{},a.userData.ceilingLight=!0,this.meshes.push(a),this.group.add(a)},o=[];for(let e of n)for(let t of e.heads)o.push(e.axis===`x`?{x:e.x+t,z:e.z}:{x:e.x,z:e.z+t});a(new Eo(1,f2,d2),this.body,n.length,e=>{let t=n[e];i.position.set(t.x,r-f2/2,t.z),i.rotation.y=t.axis===`z`?Math.PI/2:0,i.scale.set(t.length,1,1)}),a(new Oo(p2*.75,p2,m2,14),this.body,o.length,e=>{i.position.set(o[e].x,r-f2-m2/2,o[e].z)}),a(new Do(h2,14),this.lens,o.length,e=>{i.position.set(o[e].x,r-f2-m2-.002,o[e].z),i.rotation.x=Math.PI/2}),a(new ko(g2,g2),this.glow,o.length,e=>{i.position.set(o[e].x,r-.004,o[e].z),i.rotation.x=Math.PI/2}),this.group.userData.ceilingLights=!0,this.setLook(t)}setLook(e){this.disposed||(this.body.color.set(e.ceilBody),this.glow.color.set(e.ceilGlow),this.glow.opacity=e.ceilGlowPeak)}dispose(){if(!this.disposed){this.disposed=!0;for(let e of this.meshes)e.dispose();for(let e of this.geos)e.dispose();this.body.dispose(),this.lens.dispose(),this.glow.dispose(),md(this.glowTex),this.group.removeFromParent()}}},y2=2.4;function b2(e,t,n,r,i,a){let o=new ko(n-t,i-r),s=o.attributes.uv;for(let e=0;e<s.count;e++)s.setXY(e,(t+s.getX(e)*(n-t))/kd,(r+s.getY(e)*(i-r))/kd);let c=new Wa(o,a),l=qp(e,(t+n)/2,(r+i)/2),u=Kp(e);return c.position.set(l.x,l.y,l.z),c.rotation.y=Math.atan2(u.x,u.z),c.userData.wallId=e.id,c}var x2=.1,S2=.02;function C2(e,t,n,r){let i=new Wa(new Eo(n-t,x2,S2),r),a=qp(e,(t+n)/2,x2/2),o=Kp(e);return i.position.set(a.x+o.x*S2/2,a.y,a.z+o.z*S2/2),i.rotation.y=Math.atan2(o.x,o.z),i.raycast=()=>{},i}function w2(e,t,n,r){let i=e.attributes.position,a=e.attributes.uv;for(let e=0;e<a.count;e++)a.setXY(e,(i.getX(e)/t+.5)*(t/r),(i.getY(e)/n+.5)*(n/r))}function T2(e,t,n=4){let r=gt({theme:t}),i=new Ei;i.background=new q(0xf2efe9),i.add(new bs(0xffffff,1.8)),i.add(new us(0xffffff,0xcfc4b4,1.1));let a=bt(r.wall),o=new Ma({color:a.wall,side:0}),s=new Ma({color:a.ceiling,side:0}),c=new Ma({color:a.baseboard}),l=new Bo({side:0}),u=Pd(),d=new Ma({map:u,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),f=new ko(1,1),p=[f],m=[];for(let t of e.walls){let n=Gp(t),r=[...t.openings].sort((e,t)=>e.from-t.from),a=[],s=0;for(let t of r)t.from>s&&a.push([s,t.from,0,e.ceiling]),a.push([t.from,t.to,y2,e.ceiling]),s=t.to;s<n&&a.push([s,n,0,e.ceiling]);for(let[e,n,r,s]of a){let a=b2(t,e,n,r,s,o);if(p.push(a.geometry),m.push(a),i.add(a),r===0){let r=C2(t,e,n,c);p.push(r.geometry),i.add(r)}}}let h=[],g=[];for(let t of e.rooms){let n=t.max.x-t.min.x,r=t.max.z-t.min.z,a=(t.min.x+t.max.x)/2,o=(t.min.z+t.max.z)/2,c=new ko(n,r);g.push({g:c,sx:n,sz:r});let u=new Wa(c,l);u.rotation.x=-Math.PI/2,u.position.set(a,0,o),u.userData.roomId=t.id,h.push(u),i.add(u);let m=new Wa(f,d);m.rotation.x=-Math.PI/2,m.position.set(a,.004,o),m.scale.set(n*.8,r*.45,1),m.raycast=()=>{},m.userData.sheen=!0,i.add(m);let _=new ko(n,r),v=new Wa(_,s);v.rotation.x=Math.PI/2,v.position.set(a,e.ceiling,o),i.add(v),p.push(c,_)}let _=new v2(e,a);i.add(_.group);let v=null,y=null,b=null,x=null;function S(e){r=gt({theme:e});let t=bt(r.wall);if(o.color.set(t.wall),s.color.set(t.ceiling),c.color.set(t.baseboard),_.setLook(t),l.color.set(xt(r.floor)),x!==r.wall){let e=y;y=Nd(r.wall,n),o.map=y,o.needsUpdate=!0,md(e),x=r.wall}if(b!==r.floor){let e=v;v=Od(r.floor,n),l.map=v,l.needsUpdate=!0,md(e);for(let e of g)w2(e.g,e.sx,e.sz,yd(r.floor)),e.g.attributes.uv.needsUpdate=!0;b=r.floor}v||l.color.set(Dd(r.floor)),d.opacity=bd(r.floor)}return S(r),{scene:i,wallMeshes:m,floorMeshes:h,applyTheme:S,dispose(){for(let e of p)e.dispose();o.dispose(),s.dispose(),c.dispose(),l.dispose(),d.dispose(),_.dispose(),md(v),md(y),md(u),v=y=null,i.clear()}}}var E2={gold:{k:.055,min:.035,max:.085},wood:{k:.045,min:.03,max:.07},black:{k:.03,min:.02,max:.045},"white-mat":{k:.018,min:.012,max:.025}},D2=(e,t,n)=>Math.min(n,Math.max(t,e));function O2(e,t){let n=E2[e]??E2.black;return D2(n.k*t,n.min,n.max)}function k2(e){return D2(.07*e,.04,.07)}function A2(e,t,n){if(e===`none`)return 0;let r=Math.max(t,n);return e===`white-mat`?k2(r)+O2(e,r):O2(e,r)}function j2(e){return .028+.006*D2((e-.012)/(.085-.012),0,1)}var M2=.01;function N2(e){return .7*j2(e)-M2}var P2=.004;function F2(e,t,n){if(e===`none`)return .001;let r=O2(e,Math.max(t,n));return e===`white-mat`?N2(r)-P2:N2(r)}var I2=[`outer`,`crest`,`crest-hl`,`cove`,`step`,`lip`,`lip-hl`,`inner`];function L2(e){let t=j2(e),n=.78*e,r=n+.055*e,i=.2*e;return[{t:e,z:0,v:0},{t:e,z:t,v:.12},{t:r,z:t,v:.4},{t:n,z:t,v:.47},{t:i,z:.55*t,v:.8},{t:i,z:.7*t,v:.84},{t:i*.45,z:.7*t,v:.9},{t:0,z:.7*t,v:.96},{t:0,z:N2(e),v:1}]}var R2={top:{o:[0,1],a:[1,0]},bottom:{o:[0,-1],a:[1,0]},left:{o:[-1,0],a:[0,1]},right:{o:[1,0],a:[0,1]}},z2=(()=>{let e=[-.35,.8,.55],t=Math.hypot(e[0],e[1],e[2]);return[e[0]/t,e[1]/t,e[2]/t]})(),B2={top:.06,left:.02,right:-.02,bottom:-.06};function V2(e,t){return D2(.55+.65*(e[0]*z2[0]+e[1]*z2[1]+e[2]*z2[2])+B2[t],.28,1)}var H2=.5;function U2(e,t){let n=t.t-e.t,r=t.z-e.z,i=Math.hypot(n,r)||1;return[r/i,-n/i]}function W2(e,t,n){let r=V2(t,n);switch(e){case`cove`:return[r,r*.5];case`step`:return[r*.55,r*.55];case`crest-hl`:case`lip-hl`:{let e=Math.min(1,r*1.15+.08);return[e,e]}default:return[r,r]}}function G2(e,t,n,r){let{o:i,a}=R2[e],o=i[0]===0?n:t,s=a[0]===0?n:t,c=L2(r),l={positions:[],normals:[],uvs:[],colors:[],indices:[]},u=(e,t)=>{let n=t*(s+e.t),r=o+e.t;return[i[0]*r+a[0]*n,i[1]*r+a[1]*n,e.z]};for(let t=0;t<c.length-1;t++){let n=c[t],r=c[t+1],[a,o]=U2(n,r),d=[i[0]*a,i[1]*a,o],[f,p]=W2(I2[t],d,e),m=[[n,-1,f],[n,1,f],[r,1,p],[r,-1,p]],h=l.positions.length/3,g=m.map(([e,t])=>u(e,t));for(let e=0;e<4;e++){let[t,n,r]=m[e];l.positions.push(...g[e]),l.normals.push(...d),l.uvs.push(n*(s+t.t)/H2,t.v),l.colors.push(r,r,r)}let _=[g[1][0]-g[0][0],g[1][1]-g[0][1],g[1][2]-g[0][2]],v=[g[2][0]-g[0][0],g[2][1]-g[0][1],g[2][2]-g[0][2]],y=[_[1]*v[2]-_[2]*v[1],_[2]*v[0]-_[0]*v[2],_[0]*v[1]-_[1]*v[0]],b=y[0]*d[0]+y[1]*d[1]+y[2]*d[2]<0;l.indices.push(...b?[h,h+2,h+1,h,h+3,h+2]:[h,h+1,h+2,h,h+2,h+3])}return l}function K2(e){let t=[],n=[],r=[],i=[],a=[];for(let o of e){let e=t.length/3;t.push(...o.positions),n.push(...o.normals),r.push(...o.uvs),i.push(...o.colors),a.push(...o.indices.map(t=>t+e))}let o=new ba;return o.setAttribute(`position`,new ca(t,3)),o.setAttribute(`normal`,new ca(n,3)),o.setAttribute(`uv`,new ca(r,2)),o.setAttribute(`color`,new ca(i,3)),o.setIndex(a),o}function q2(e,t,n){return K2([`top`,`bottom`,`left`,`right`].map(r=>G2(r,e/2,t/2,n)))}var J2=.97,Y2={top:.76,left:.84,right:.99,bottom:1};function X2(e,t,n,r){let i=P2,a=e/2+n,o=t/2+n,s=e/2+i,c=t/2+i,l=e/2,u=t/2,d=r-P2,f=[],p=(e,t,n)=>{let r={positions:[],normals:[],uvs:[],colors:[],indices:[0,1,2,0,2,3]};for(let i of e)r.positions.push(...i),r.normals.push(...t),r.uvs.push(i[0],i[1]),r.colors.push(n,n,n);let i=[e[1][0]-e[0][0],e[1][1]-e[0][1],e[1][2]-e[0][2]],a=[e[2][0]-e[0][0],e[2][1]-e[0][1],e[2][2]-e[0][2]],o=[i[1]*a[2]-i[2]*a[1],i[2]*a[0]-i[0]*a[2],i[0]*a[1]-i[1]*a[0]];o[0]*t[0]+o[1]*t[1]+o[2]*t[2]<0&&(r.indices=[0,2,1,0,3,2]),f.push(r)},m=[0,0,1];p([[-a,o,r],[a,o,r],[s,c,r],[-s,c,r]],m,J2),p([[-s,-c,r],[s,-c,r],[a,-o,r],[-a,-o,r]],m,J2),p([[-a,-o,r],[-s,-c,r],[-s,c,r],[-a,o,r]],m,J2),p([[s,-c,r],[a,-o,r],[a,o,r],[s,c,r]],m,J2);let h=Math.SQRT1_2;return p([[-s,c,r],[s,c,r],[l,u,d],[-l,u,d]],[0,-h,h],Y2.top),p([[-l,-u,d],[l,-u,d],[s,-c,r],[-s,-c,r]],[0,h,h],Y2.bottom),p([[-s,-c,r],[-l,-u,d],[-l,u,d],[-s,c,r]],[h,0,h],Y2.left),p([[l,-u,d],[s,-c,r],[s,c,r],[l,u,d]],[-h,0,h],Y2.right),K2(f)}function Z2(e,t,n,r=.25){let i=.015*Math.max(e,t),a=-e/2,o=e/2,s=t/2,c=-t/2,l=[],u=[],d=[],f=(e,t)=>{let r=l.length/3;e.forEach(([e,r],i)=>{l.push(e,r,n),u.push(0,0,0,t[i])}),d.push(r,r+1,r+2,r,r+2,r+3)};f([[a,s],[a+i,s-i],[o,s-i],[o,s]],[r,0,0,r]),f([[a,s],[a,c],[a+i,c],[a+i,s-i]],[r,r,0,0]);let p=new ba;return p.setAttribute(`position`,new ca(l,3)),p.setAttribute(`color`,new ca(u,4)),p.setIndex(d),p}var Q2={gold:0xa8843a,wood:4862498,black:1447446,matframe:2500138},$2={gold:[[0,`#8c6c2e`],[.12,`#96752f`],[.13,`#a8843a`],[.38,`#b08c40`],[.4,`#d3b970`],[.43,`#e6cf8a`],[.47,`#e6cf8a`],[.48,`#b8923f`],[.62,`#a8843a`],[.8,`#6f5524`],[.84,`#7a5f28`],[.85,`#c0a050`],[.9,`#d6bb70`],[.93,`#e6cf8a`],[.96,`#e6cf8a`],[.965,`#8a6a2b`],[1,`#7d5f25`]],wood:[[0,`#3e2a1d`],[.12,`#432d1f`],[.13,`#4a3222`],[.38,`#52382a`],[.4,`#6a4c36`],[.47,`#7a5a3e`],[.48,`#4f3626`],[.8,`#35241a`],[.84,`#3a281c`],[.85,`#563b2a`],[.9,`#654633`],[.96,`#7a5a3e`],[.965,`#3e2a1d`],[1,`#33231a`]],black:[[0,`#101010`],[.12,`#131313`],[.14,`#1c1c1c`],[.26,`#2a2a2a`],[.38,`#1c1c1c`],[.4,`#3a3a3a`],[.47,`#3a3a3a`],[.48,`#161616`],[.8,`#0e0e0e`],[.84,`#8a6d2e`],[.85,`#b99a50`],[.9,`#d0b468`],[.93,`#e6cf8a`],[.96,`#e6cf8a`],[.965,`#6f5524`],[1,`#1a1a1a`]],matframe:[[0,`#1e1e21`],[.12,`#212124`],[.13,`#26262a`],[.38,`#303034`],[.4,`#5a5a60`],[.47,`#5a5a60`],[.48,`#232326`],[.8,`#18181b`],[.84,`#2c2c30`],[.9,`#3c3c41`],[.96,`#5a5a60`],[.965,`#1e1e21`],[1,`#1a1a1d`]]},e4=256,t4=128;function n4(e,t){let n=e.createLinearGradient(0,t4,0,0);for(let[e,r]of t)n.addColorStop(e,r);e.fillStyle=n,e.fillRect(0,0,e4,t4)}function r4(e,t,n,r,i,a,o=0,s=1){for(let c=0;c<n;c++){let n=Math.floor((1-(o+t()*(s-o)))*t4);e.fillStyle=`rgba(${r},${(i+t()*(a-i)).toFixed(3)})`,e.fillRect(0,n,e4,1+Math.floor(t()*2))}}function i4(e,t){let n=hd({gold:8101,wood:8102,black:8103,matframe:8104}[e]);if(t.fillStyle=`#000`,t.fillRect(0,0,e4,t4),n4(t,$2[e]),e===`gold`){r4(t,n,70,`255,236,170`,.03,.07),r4(t,n,60,`70,48,14`,.04,.09);for(let e=0;e<260;e++)t.fillStyle=`rgba(${n()<.5?`255,232,160`:`80,56,18`},${(.05+n()*.07).toFixed(3)})`,t.fillRect(Math.floor(n()*e4),Math.floor(n()*t4),2+Math.floor(n()*5),1)}else e===`wood`?(r4(t,n,110,`255,214,170`,.03,.09),r4(t,n,110,`20,10,4`,.06,.16)):e===`black`?r4(t,n,20,`255,255,255`,.02,.04,.12,.4):r4(t,n,20,`255,255,255`,.015,.03,.12,.4)}function a4(e,t=4){let n=fd(e4,t4);if(!n)return null;i4(e,n.g);let r=new So(n.canvas);return r.colorSpace=Gn,r.wrapS=St,r.wrapT=Ct,r.anisotropy=t,r}var o4=0xf6f3ec,s4=class{mats=new Map;textures=[];mat(e,t){let n=this.mats.get(e);return n||(n=t(),this.mats.set(e,n)),n}finish(e){return this.mat(e,()=>{let t=a4(e);return this.textures.push(t),new Ma({vertexColors:!0,map:t,color:t?0xffffff:Q2[e]})})}mesh(e,t){let n=new Wa(e,t);return n.userData.sharedMaterial=!0,n}build(e,t,n){let r=new vi;if(r.name=`frame:${e}`,e===`none`)return r;let i=Math.max(t,n),a=O2(e,i);if(e===`white-mat`){let e=k2(i),o=this.mat(`mat`,()=>new Ma({vertexColors:!0,color:o4}));return r.add(this.mesh(X2(t,n,e,N2(a)),o),this.mesh(q2(t+e*2,n+e*2,a),this.finish(`matframe`))),r}return r.add(this.mesh(q2(t,n,a),this.finish(e))),r}innerShadow(e,t,n,r){if(e===`none`)return null;let i=this.mat(`inner`,()=>new Ma({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),a=this.mesh(Z2(t,n,r+4e-4),i);return a.raycast=()=>{},a.userData.innerShadow=!0,a}dispose(){for(let e of this.mats.values())e.dispose();this.mats.clear();for(let e of this.textures)md(e);this.textures=[]}},c4=`"Hiragino Mincho ProN", "Yu Mincho", "YuMincho", "Noto Serif JP", serif`,l4=1e3;function u4(e,t,n,r){let i=[],a=``;for(let r of Array.from(e))r===`
`?(i.push(a),a=``):a&&n(a+r)>t?(i.push(a),a=r):a+=r;if((a||i.length===0)&&i.push(a),i.length<=r)return i;let o=i[r-1];for(;o&&n(o+`…`)>t;)o=Array.from(o).slice(0,-1).join(``);return[...i.slice(0,r-1),o+`…`]}function d4(e,t){let n=Math.round(lm*l4),r=Math.round(um*l4),i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`,{alpha:!1});a.fillStyle=`#fbfaf6`,a.fillRect(0,0,n,r),a.strokeStyle=`#cfcabd`,a.lineWidth=3,a.strokeRect(1.5,1.5,n-3,r-3),a.fillStyle=`#2b2b2b`,a.textBaseline=`top`;let o=14;if(e){a.font=`600 30px ${c4}`;for(let t of u4(e,n-28,e=>a.measureText(e).width,2))a.fillText(t,14,o),o+=36;o+=4}if(t){a.font=`500 22px ${c4}`;let e=Math.max(1,Math.floor((r-14-o)/27));for(let r of u4(t,n-28,e=>a.measureText(e).width,e))a.fillText(r,14,o),o+=27}let s=new So(i);return s.colorSpace=Gn,s}var f4=.02,p4=.04,m4=-.015,h4=e=>e*e*(3-2*e);function g4(){return typeof requestAnimationFrame==`function`?{now:()=>performance.now(),raf:e=>{requestAnimationFrame(()=>e())}}:null}var _4=class extends Error{constructor(){super(`image gone`),this.name=`ImageGoneError`}},v4=2e4,y4=3e5;async function b4(e){let t=URL.createObjectURL(e);try{let e=new Image;e.src=t,await e.decode();let n=new Rr(e);return n.colorSpace=Gn,n.anisotropy=4,n.needsUpdate=!0,n}finally{URL.revokeObjectURL(t)}}function x4(e,t,n,r){return e.imageId===n.imageId&&e.wallId===n.wallId&&e.width===n.width&&e.frame===n.frame&&t===r}var S4=class{scene;L;loadTex;makeTexture;makePlaque;clock;meshes=[];onChange=()=>{};entries=new Map;highlighted=null;disposed=!1;frames=new s4;decor=new dd;poolShape=_t;signSpot=null;loading=new Set;fading=new Set;leaving=new Set;ticking=!1;misses=new Map;constructor(e,t,n,r=b4,i=d4,a=g4()){this.scene=e,this.L=t,this.loadTex=n,this.makeTexture=r,this.makePlaque=i,this.clock=a}sync(e,t,n={}){if(this.disposed)return;let r=n.fade===!0&&this.clock!==null,i=new Set,a=new Map,o=[];for(let n of e){let e=t.get(n.imageId),r=e&&e.height>0?e.width/e.height:1;a.set(n.id,r),o.push({id:n.id,wallId:n.wallId,rect:om(n,r)})}for(let t of e)try{i.add(t.id);let e=a.get(t.id),n=this.sideFor(t,e,o),s=this.entries.get(t.id),c=r&&s!==void 0&&(s.placement.u!==t.u||s.placement.v!==t.v);if(s&&!c&&x4(s.placement,s.aspect,t,e)){s.placement=t,this.place(s),this.setPlaque(s,n);continue}this.entries.delete(t.id);let l=s&&s.placement.imageId===t.imageId?s.tex:null;s&&(l&&(s.tex=null),r?this.leave(s):this.remove(s)),this.add(t,e,l,n,r)}catch{this.entries.delete(t.id)}for(let[e,t]of[...this.entries])i.has(e)||(this.entries.delete(e),r?this.leave(t):this.remove(t));this.rebuildMeshes(),this.highlight(this.highlighted)}setSignSpot(e,t){if(this.disposed)return;this.signSpot=e&&t?{wallId:e,rect:t}:null;let n=[...this.entries.values()].map(e=>({id:e.placement.id,wallId:e.placement.wallId,rect:om(e.placement,e.aspect)}));for(let e of this.entries.values())this.setPlaque(e,this.sideFor(e.placement,e.aspect,n));this.onChange()}highlight(e){this.highlighted=e;for(let[t,n]of this.entries)n.outline.visible=t===e;this.onChange()}setLook(e){if(!this.disposed){this.decor.setLook(e),this.poolShape=e.pool??_t;for(let e of this.entries.values())this.place(e);this.onChange()}}whenSettled(){return Promise.all([...this.loading]).then(()=>void 0)}nowMs(){return this.clock?this.clock.now():Date.now()}noteMiss(e,t){let n=(this.misses.get(e)?.fails??0)+1;this.misses.set(e,{fails:n,gone:t,retryAt:this.nowMs()+Math.min(v4*2**(n-1),y4)})}retryMissing(){if(!this.disposed)for(let e of this.entries.values()){if(e.tex||e.loading||e.dead)continue;let t=this.misses.get(e.placement.imageId);if(t&&(t.gone||this.nowMs()<t.retryAt))continue;let n=this.loadTexture(e);this.loading.add(n),n.finally(()=>this.loading.delete(n))}}dispose(){this.disposed=!0;for(let e of this.leaving)this.remove(e);this.leaving.clear(),this.fading.clear();for(let e of this.entries.values())this.remove(e);this.entries.clear(),this.meshes.length=0,this.frames.dispose(),this.decor.dispose()}sideFor(e,t,n){let r=this.L.walls.find(t=>t.id===e.wallId);if(!r)return`right`;let i=n.filter(t=>t.wallId===e.wallId&&t.id!==e.id).map(e=>e.rect);return this.signSpot&&this.signSpot.wallId===e.wallId&&i.push(this.signSpot.rect),fm(r,e,t,i)}add(e,t,n,r,i=!1){let a=this.L.walls.find(t=>t.id===e.wallId),o=e.width,s=e.width/t,c=new vi,l=new Ma({color:n?0xffffff:0x9a9a9a,map:n}),u=new Wa(new ko(o,s),l);u.position.z=F2(e.frame,o,s);let d=this.frames.build(e.frame,o,s),f=this.buildOutline(o,s,A2(e.frame,o,s));c.add(d,u,f);let p=[];c.traverse(e=>{e.isMesh&&p.push(e)});for(let t of p)t.userData.placementId=e.id,t.userData.artWallId=e.wallId;let m=this.frames.innerShadow(e.frame,o,s,u.position.z);m&&c.add(m);let h=this.decor.mesh(`pool`),g=this.decor.mesh(`shadow`);if(h.position.z=m4,g.position.z=-.013999999999999999,c.add(h,g),a){let e=Kp(a);c.rotation.y=Math.atan2(e.x,e.z),this.scene.add(c)}let _={placement:e,aspect:t,group:c,leaves:p,picture:u,outline:f,tex:n,plaque:null,pool:h,shadow:g,dead:!1,loading:!1,level:1,fade:null};this.place(_),this.entries.set(e.id,_),this.setPlaque(_,r),i&&a&&this.startFade(_,0,1,void 0);let v=n?void 0:this.misses.get(e.imageId);if(!n&&!(v&&(v.gone||this.nowMs()<v.retryAt))){let e=this.loadTexture(_);this.loading.add(e),e.finally(()=>this.loading.delete(e))}}place(e){let t=e.placement,n=this.L.walls.find(e=>e.id===t.wallId);if(!n)return;let r=qp(n,t.u,t.v),i=Kp(n);e.group.position.set(r.x+i.x*f4,r.y,r.z+i.z*f4);let a=ad(id(Gp(n),n.openings,t.u),this.L.ceiling,t,t.width,t.width/e.aspect,A2(t.frame,t.width,t.width/e.aspect),this.poolShape);for(let[t,n]of[[e.pool,a.pool],[e.shadow,a.shadow]])t.visible=n!==null,n&&(t.position.x=n.x,t.position.y=n.y,t.scale.set(n.w,n.h,1))}setPlaque(e,t){let{title:n,caption:r}=e.placement,i=n||r?JSON.stringify([t,n,r]):``;if((e.plaque?.key??``)===i||(this.dropPlaque(e),!i))return;let a=this.makePlaque(n,r),o=new Wa(new ko(lm,um),new Ma({map:a})),s=e.placement.width,c=s/e.aspect,l=Math.min(dm,A2(e.placement.frame,s,c)+cm);o.position.set((t===`right`?1:-1)*(s/2+l+lm/2),-c/2+um/2,.004),o.raycast=()=>{},e.group.add(o),e.plaque={mesh:o,key:i}}dropPlaque(e){if(!e.plaque)return;let t=e.plaque.mesh;e.group.remove(t),t.geometry.dispose();let n=t.material;n.map?.dispose(),n.dispose(),e.plaque=null}buildOutline(e,t,n){let r=e/2+n+p4,i=t/2+n+p4,a=new bo(new ba().setFromPoints([new G(-r,-i,.05),new G(r,-i,.05),new G(r,i,.05),new G(-r,i,.05)]),new lo({color:0xffc83d}));return a.visible=!1,a.raycast=()=>{},a}async loadTexture(e){let t=null;e.loading=!0;try{let n=await this.loadTex(e.placement.imageId);if(!n||e.dead||this.disposed){n||e.dead||this.disposed||this.noteMiss(e.placement.imageId,!1);return}t=await this.makeTexture(n)}catch(t){!e.dead&&!this.disposed&&this.noteMiss(e.placement.imageId,t instanceof _4);return}finally{e.loading=!1}if(this.misses.delete(e.placement.imageId),e.dead||this.disposed){t.dispose();return}e.tex=t;let n=e.picture.material;n.map=t,n.color.set(0xffffff),n.needsUpdate=!0,this.onChange()}fadeMats(e){let t=[];return e.group.traverse(e=>{let n=e;if(!n.isMesh||!n.material||e.isLine)return;let r=n.material;if(n.userData.sharedMaterial===!0||n.userData.shared===!0){let e=r.clone();t.push({mat:e,base:e.opacity,transparent:e.transparent,mesh:n,orig:r}),n.material=e}else t.push({mat:r,base:r.opacity,transparent:r.transparent})}),t}applyLevel(e){for(let t of e.fade?.mats??[])t.mat.opacity=t.base*e.level,t.mat.transparent=!0,t.mat.needsUpdate=!0}endFade(e){for(let t of e.fade?.mats??[])t.mesh&&t.orig?(t.mesh.material=t.orig,t.mat.dispose()):(t.mat.opacity=t.base,t.mat.transparent=t.transparent,t.mat.needsUpdate=!0);e.fade=null,e.level=1}startFade(e,t,n,r){this.clock?(e.fade={mats:e.fade?.mats??this.fadeMats(e),from:t,to:n,start:this.clock.now(),done:r},e.level=t,this.applyLevel(e),this.fading.add(e),this.ticking||(this.ticking=!0,this.clock.raf(()=>this.tick())),this.onChange()):r?.()}leave(e){this.leaving.add(e),this.startFade(e,e.level,0,()=>{this.leaving.delete(e),this.remove(e)})}tick(){if(this.ticking=!1,this.disposed||!this.clock)return;let e=this.clock.now();for(let t of[...this.fading]){let n=t.fade;if(!n){this.fading.delete(t);continue}let r=Math.min(1,(e-n.start)/300);t.level=n.from+(n.to-n.from)*h4(r),r>=1?(this.fading.delete(t),n.to===1&&this.endFade(t),n.done?.()):this.applyLevel(t)}this.onChange(),this.fading.size>0&&(this.ticking=!0,this.clock.raf(()=>this.tick()))}remove(e){e.dead=!0,this.fading.delete(e);for(let t of e.fade?.mats??[])t.mesh&&t.mat.dispose();e.fade=null,this.dropPlaque(e),this.scene.remove(e.group),e.group.traverse(e=>{let t=e;t.geometry&&!t.userData.shared&&(t.geometry.dispose(),t.userData.sharedMaterial||t.material.dispose())}),e.tex?.dispose(),e.tex=null}rebuildMeshes(){this.meshes.length=0;for(let e of this.entries.values())e.group.parent&&this.meshes.push(...e.leaves)}},C4=1.9,w4=.09,T4=.24,E4=1.65,D4=new Set(Array.from(`ー〜～－-—―…()（）「」『』[]【】〈〉《》:：`)),O4=new Set([`、`,`。`]),k4=/[A-Za-z0-9]+(?:[ .,'&-][A-Za-z0-9]+)*/y,A4=e=>Math.max(1,Math.ceil(e.length*.5));function j4(e){let t=Array.from(e.trim()),n=[],r=0;for(;r<t.length;){k4.lastIndex=0;let e=t.slice(r).join(``),i=k4.exec(e);if(i&&i.index===0){n.push({text:i[0],run:!0}),r+=Array.from(i[0]).length;continue}let a=t[r++];a!==` `&&n.push({text:a===`　`?``:a,run:!1})}return n}var M4=e=>e.reduce((e,t)=>e+(t.run?A4(t.text):1),0);function N4(e){let t=j4(e);if(M4(t)>21){for(;t.length>0&&M4(t)+1>21;){let e=t.pop();e.run&&e.text.length>1&&t.push({text:e.text.slice(0,-1),run:!0})}t.push({text:`…`,run:!1})}let n=[],r=0;for(let e of t){let t=e.run?A4(e.text):1,i=O4.has(e.text);n.push({text:e.text,rotate:e.run||D4.has(e.text),dx:i?.55:0,dy:i?-.55:0,row:r,span:t}),r+=t}return{cells:n,count:r}}function P4(e,t){let n=Math.max(1,e),r=Math.min(T4,Math.max(w4,C4/n)),i=r*n,a=.5+i/2,o=t-.25-i/2,s=Math.min(o,Math.max(a,E4));return{cell:r,height:i,width:r*1.1,centerY:s}}var F4=.07,I4=.06,L4=.022,R4=.018,z4=.002,B4=.006,V4=-.008,H4=1.02;function U4(e,t,n){return e.filter(e=>e.wallId===t).map(e=>{let t=n.get(e.imageId),r=t&&t.height>0?t.width/t.height:1;return{id:e.id,u:e.u,v:e.v,width:e.width,aspect:r,margin:A2(e.frame,e.width,e.width/r),label:!!(e.title||e.caption)}})}var W4=2048,G4=.2,K4=.5;function q4(e){return e?{alphaTest:G4,alphaToCoverage:!0}:{alphaTest:K4,alphaToCoverage:!1}}function J4(e){let t=Math.max(1,Math.round(e.height/e.cell)),n=Math.max(1,Math.min(256,Math.floor(W4/t)));return{w:Math.max(1,Math.round(n*e.width/e.cell)),h:n*t}}function Y4(e,t,n){let{canvas:r,g:i}=e,a=r.width,o=r.height;i.fillStyle=`#000`,i.fillRect(0,0,a,o),i.fillStyle=`#fff`,i.textAlign=`center`,i.textBaseline=`middle`;for(let e of t.cells){if(!e.text)continue;let t=a/2+e.dx*n,r=(e.row+e.span/2+e.dy)*n,o=e.text.length>1||/^[A-Za-z0-9]$/.test(e.text);i.font=`700 ${Math.round(n*(o?.74:.84))}px ${c4}`,i.save(),i.translate(t,r),e.rotate&&i.rotate(Math.PI/2);let s=i.measureText?.(e.text),c=e.span*n*.94,l=s?.width;e.rotate&&typeof l==`number`&&l>c&&i.scale(c/l,1);let u=0,d=0;if(e.rotate){let e=Z4(s);e&&(u=-e.x,d=-e.y)}else if(e.dx===0&&e.dy===0){if(X4.has(e.text))u=.1*n,d=-.1*n;else{let e=Z4(s),t=.06*Math.round(n*.84);e&&(u=-Math.max(-t,Math.min(t,e.x)),d=-Math.max(-t,Math.min(t,e.y)))}}i.fillText(e.text,u,d),i.restore()}}var X4=new Set(Array.from(`ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ`));function Z4(e){if(!e)return null;let{actualBoundingBoxLeft:t,actualBoundingBoxRight:n,actualBoundingBoxAscent:r,actualBoundingBoxDescent:i}=e;return![t,n,r,i].every(e=>typeof e==`number`&&Number.isFinite(e))||t+n<=0||r+i<=0?null:{x:(n-t)/2,y:(i-r)/2}}var Q4=class{scene;L;onChange=()=>{};onSpot=()=>{};target;metrics;group=null;geo=null;tex=null;face=null;sides=[];shadow=null;outline=null;enabled=!0;manual=null;selected=!1;placements=[];images=new Map;disposed=!1;constructor(e,t,n,r,i=fd,a=1,o=!1){this.scene=e,this.L=t;let s=N4(n);if(this.metrics=P4(s.count,t.ceiling),this.target=pm(t),!this.target||s.cells.length===0)return;let c=J4(this.metrics),l=i(c.w,c.h);if(!l)return;Y4(l,s,c.h/s.count);let u=new So(l.canvas);u.minFilter=At,u.magFilter=Ot,u.generateMipmaps=!0,u.anisotropy=a,u.wrapS=u.wrapT=Ct,this.tex=u;let d=new ko(this.metrics.width,this.metrics.height);this.geo=d;let f=q4(o),p=e=>new Ma({color:0,alphaMap:u,alphaTest:f.alphaTest,alphaToCoverage:f.alphaToCoverage,polygonOffset:!0,polygonOffsetFactor:e,polygonOffsetUnits:e});this.face=p(-10);for(let e=0;e<6;e++)this.sides.push(p(-3-e));this.shadow=new Ma({color:0,alphaMap:u,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});let m=new vi,h=(e,t,n=0,r=0,i=1,a=0)=>{let o=new Wa(d,e);o.position.set(n,r,t),o.scale.set(i,i,1),o.renderOrder=a,o.raycast=()=>{},o.userData.sign=!0,m.add(o)};h(this.shadow,z4,B4,V4,H4,1);for(let e=0;e<6;e++)h(this.sides[e],L4-R4*(6-e)/6,0,0,1,2+e);h(this.face,L4,0,0,1,20);let g=Kp(this.target.wall);m.rotation.y=Math.atan2(g.x,g.z);let _=this.metrics.width/2+F4,v=this.metrics.height/2+I4,y=new bo(new ba().setFromPoints([new G(-_,-v,.05),new G(_,-v,.05),new G(_,v,.05),new G(-_,v,.05)]),new lo({color:0xffc83d}));y.visible=!1,y.raycast=()=>{},m.add(y),this.outline=y,m.visible=!1,this.group=m,e.add(m),this.setLook(r)}setLook(e){if(!this.face||this.sides.length===0||!this.shadow||this.disposed)return;let t=bt(e);this.face.color.set(t.signFace);for(let e of this.sides)e.color.set(t.signSide);this.shadow.opacity=t.signShadow,this.shadow.alphaTest=t.signShadow*.5,this.shadow.needsUpdate=!0,this.onChange()}setEnabled(e){this.enabled!==e&&(this.enabled=e,this.refresh())}sync(e,t){this.placements=e,this.images=t,this.refresh()}get visible(){return!!this.group?.visible}get spot(){return this.group?.visible?this.lastPos?.u??null:null}get isManual(){return this.manual!==null}lastPos=null;placed(){let e=this.target,t=this.lastPos;return!this.group?.visible||!e||!t?null:{wallId:e.wall.id,wall:e.wall,u:t.u,v:t.v,width:this.metrics.width,height:this.metrics.height}}setManual(e){this.manual=Pm(e),this.refresh()}clamp(e){let t=this.target;return t?Mm(t.wall,this.L.ceiling,{width:this.metrics.width,height:this.metrics.height},e):null}setSelected(e){this.selected!==e&&(this.selected=e,this.paintOutline(),this.onChange())}paintOutline(){this.outline&&(this.outline.visible=this.selected&&!!this.group?.visible)}refresh(){let e=this.group,t=this.target;if(!e||!t||this.disposed)return;let n=this.metrics,r=null;if(this.enabled&&(r=this.manual?this.clamp(this.manual):null,!r)){let e=Am({wall:t.wall,hitU:t.u,works:U4(this.placements,t.wall.id,this.images),width:n.width,v0:n.centerY-n.height/2,v1:n.centerY+n.height/2});r=e===null?null:{u:e,v:n.centerY}}let i=e.visible,a=this.lastPos;if(this.lastPos=r,e.visible=r!==null,r){let n=qp(t.wall,r.u,r.v);e.position.set(n.x,n.y,n.z)}this.paintOutline(),(i!==e.visible||a?.u!==r?.u||a?.v!==r?.v)&&(this.onChange(),this.onSpot(r?t.wall.id:null,r?jm(r.u,r.v,n.width,n.height):null))}dispose(){if(!this.disposed){this.disposed=!0,this.group&&this.scene.remove(this.group),this.geo?.dispose(),this.outline&&(this.outline.geometry.dispose(),this.outline.material.dispose()),this.face?.dispose();for(let e of this.sides)e.dispose();this.shadow?.dispose(),md(this.tex)}}},$4=(e,t)=>e.imageId===t.imageId&&e.wallId===t.wallId&&e.u===t.u&&e.v===t.v&&e.width===t.width&&e.frame===t.frame&&e.title===t.title&&e.caption===t.caption,e3=e=>({floor:e.theme?.floor??`wood`,wall:e.theme?.wall??`white`});function t3(e,t){let n=new Map(e.placements.map(e=>[e.id,e])),r=new Set(t.placements.map(e=>e.id)),i={add:t.placements.filter(e=>!n.has(e.id)),update:t.placements.filter(e=>{let t=n.get(e.id);return t!==void 0&&!$4(t,e)}),remove:e.placements.filter(e=>!r.has(e.id)).map(e=>e.id)},a=e3(e),o=e3(t);return(a.floor!==o.floor||a.wall!==o.wall)&&(i.theme=o),e.sign!==!1!=(t.sign!==!1)&&(i.sign=t.sign!==!1),n3(e.signPos,t.signPos)||(i.signPos=t.signPos?{u:t.signPos.u,v:t.signPos.v}:null),i}var n3=(e,t)=>e===t||e!==void 0&&t!==void 0&&e.u===t.u&&e.v===t.v,r3=e=>e.add.length===0&&e.update.length===0&&e.remove.length===0&&e.theme===void 0&&e.sign===void 0&&e.signPos===void 0,i3=(e,t)=>({...e,...t.sent?{sent:!0}:{},...t.addedBy===void 0?{}:{addedBy:t.addedBy},...t.addedByName===void 0?{}:{addedByName:t.addedByName}});function a3(e,n){let r=new Map(e.placements.map(e=>[e.id,e])),i=!1;for(let e of n.remove)r.delete(e)&&(i=!0);for(let e of n.update){let t=r.get(e.id);t&&(r.set(e.id,i3(e,t)),i=!0)}for(let e of n.add)r.has(e.id)||(r.set(e.id,e),i=!0);let a=i?{...e,placements:[...r.values()]}:e;if(n.remove.length>0&&i&&(a=t(a)),n.theme&&(a={...a,theme:n.theme},i=!0),n.sign!==void 0&&(a={...a,sign:n.sign},i=!0),n.signPos!==void 0){if(n.signPos)n3(a.signPos,n.signPos)||(a={...a,signPos:n.signPos},i=!0);else if(a.signPos){let{signPos:e,...t}=a;a=t,i=!0}}return i?a:e}function o3(e,t,n){let r=[],i=new Map(t.placements.map(e=>[e.id,e])),a=new Map(e.placements.map(e=>[e.id,e]));for(let e of n.remove)a.has(e)&&r.push({kind:`delete`,placementId:e});for(let t of n.add){let n=i.get(t.id);n&&!a.has(t.id)&&(e.placements.some(e=>e.imageId===t.imageId&&e.addedBy!==void 0)||r.push({kind:`image`,imageId:t.imageId}),r.push({kind:`put`,placement:n}))}for(let e of n.update){let t=i.get(e.id);t&&a.has(e.id)&&r.push({kind:`put`,placement:t})}let o={};return n.theme&&(o.theme=n.theme),n.sign!==void 0&&(o.sign=n.sign),n.signPos!==void 0&&(o.signPos=n.signPos),Object.keys(o).length>0&&r.push({kind:`settings`,patch:o}),r}var s3=3e5,c3=1500;function l3(e,t){return Math.min(e*2**Math.max(0,t),Math.max(e,s3))}var u3={hidden:()=>typeof document<`u`&&document.hidden===!0,subscribe(e){return typeof document>`u`?()=>{}:(document.addEventListener(`visibilitychange`,e),window.addEventListener(`online`,e),()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`online`,e)})}};function d3(e,t={},n={}){let r=t.intervalMs??2e4,i=n.sync??(e=>pg(e)),a=n.visibility??u3,o=!1,s=null,c=null,l=null,u=0,d=0,f=null,p=null,m=null,h=()=>{s!==null&&(clearTimeout(s),s=null)},g=()=>{h(),o&&!a.hidden()&&(s=setTimeout(()=>{s=null,v.now()},Math.max(l3(r,u),d)))};async function _(){let t=null;try{t=await i(e)}catch{u++}if(t&&(u=t.error?u+1:0),d=t?.error?.retryAfterMs??0,o){if(t)try{v.onUpdate?.(t)}catch{}t?.lost?(o=!1,h()):g()}}let v={onUpdate:null,start(){o||(o=!0,l=a.subscribe(()=>{a.hidden()?h():v.now()}),a.hidden()||v.now())},stop(){o=!1,h(),c!==null&&(clearTimeout(c),c=null),l?.(),l=null},now(){return o?(h(),f?m??=f.then(()=>(m=null,v.now())):p??=Promise.resolve().then(()=>{if(p=null,o)return f=_().finally(()=>{f=null})})):Promise.resolve()},poke(){o&&(c!==null&&clearTimeout(c),c=setTimeout(()=>{c=null,v.now()},c3))}};return v}var f3=new Set([Jh,Yh,Xh,Zh,Qh,$h]);function p3(e){let t={offline:!1,trouble:[],events:[]};for(let n of e)n===`オフライン：変更は後で送られます`?t.offline=!0:f3.has(n)?t.trouble.push(n):t.events.push(n);return t}function m3(e,t=2){let n=[...new Set(e)];return n.length<=t?n.join(`／`):`${n.slice(0,t).join(`／`)}／ほか${n.length-t}件`}function h3(){let e=new Set;return{next(t){let n=p3(t.notes);t.error||e.clear();let r=n.trouble.filter(t=>!e.has(t));for(let t of n.trouble)e.add(t);return{offline:n.offline||t.error?.code===`offline`,toast:m3([...r,...n.events])}}}}var g3=(e,t)=>e.imageId===t.imageId&&e.wallId===t.wallId&&e.u===t.u&&e.v===t.v&&e.width===t.width&&e.frame===t.frame&&e.title===t.title&&e.caption===t.caption&&e.addedBy===t.addedBy&&e.addedByName===t.addedByName;function _3(e,t,n){let r=new Map(e.placements.map(e=>[e.id,e])),i=[],a=[],o=new Set;for(let e of t.placements){if(n.gone?.has(e.id))continue;o.add(e.id);let t=r.get(e.id);a.push(n.hold.has(e.id)&&t?t.addedBy===void 0&&e.addedBy!==void 0||!t.sent&&e.sent?{...t,...t.addedBy===void 0&&e.addedBy!==void 0?{addedBy:e.addedBy,...e.addedByName===void 0?{}:{addedByName:e.addedByName}}:{},...e.sent?{sent:!0}:{}}:t:e)}for(let t of e.placements)o.has(t.id)||n.gone?.has(t.id)||!n.hold.has(t.id)||(n.fresh?.has(t.id)?a.push(t):i.push(t.id));let s={...t,placements:a},c=n.keepTheme?e.theme:t.theme,l=n.keepSign?e.sign:t.sign,u=n.keepSignPos?e.signPos:t.signPos;delete s.theme,delete s.sign,delete s.signPos,c&&(s.theme=c),l!==void 0&&(s.sign=l),u&&(s.signPos=u);let d=!v3(e,s);return{museum:d?s:e,removedHeld:i,changed:d}}function v3(e,t){if(e.name!==t.name||e.layoutId!==t.layoutId||e.sign!==!1!=(t.sign!==!1)||(e.theme?.floor??`wood`)!==(t.theme?.floor??`wood`)||(e.theme?.wall??`white`)!==(t.theme?.wall??`white`)||e.signPos?.u!==t.signPos?.u||e.signPos?.v!==t.signPos?.v||e.remote?.role!==t.remote?.role||e.remote?.members!==t.remote?.members||e.remote?.state!==t.remote?.state||e.placements.length!==t.placements.length)return!1;let n=new Map(e.placements.map(e=>[e.id,e]));return t.placements.every(e=>{let t=n.get(e.id);return t!==void 0&&g3(t,e)})}function y3(e,t){let n=new Set;if(!e||e.remote?.state!==`live`)return n;for(let r of e.placements)!t.has(r.id)&&!_h(r,t)&&n.add(r.id);return n}function b3(e){let t=!1,n=[],r=X(`div`,`sheet-backdrop`),i=X(`div`,`sheet`);i.setAttribute(`role`,`dialog`),i.setAttribute(`aria-label`,`写真を選ぶ`);let a=X(`div`,`sheet-head`),o=Z(`chip sheet-close`,`閉じる`,()=>d());a.append(X(`span`,`sheet-title`,`写真を選ぶ`),o);let s=document.createElement(`input`);s.type=`file`,s.accept=`image/*`,s.multiple=!0,s.className=`sheet-file`;let c=X(`label`,`btn primary sheet-add`),l=X(`span`,void 0,`写真を追加`);c.append(l,s);let u=X(`div`,`thumbs`);i.append(a,c,u),r.appendChild(i),Rd(r),zd(r,()=>d()),Id().appendChild(r);function d(){if(!t){t=!0;for(let e of n)URL.revokeObjectURL(e);n.length=0,r.remove(),e.onClose?.()}}function f(n){t||(e.onPick(n),d())}async function p(){let r;try{r=await Xe()}catch{t||e.onMessage(`保存データを読み込めませんでした`);return}if(!t){if(r.length===0)u.appendChild(X(`p`,`thumbs-empty`,`まだ写真がありません。「写真を追加」から選んでください`));else for(let e of r){let r=X(`button`,`thumb`);r.type=`button`,r.setAttribute(`aria-label`,e.name),r.addEventListener(`click`,()=>f(e)),u.appendChild(r),Ze(e.id,`thumb`).then(e=>{if(t||!e)return;let i=URL.createObjectURL(e);n.push(i);let a=document.createElement(`img`);a.src=i,a.alt=``,a.draggable=!1,r.appendChild(a)}).catch(()=>{})}}}async function m(n){s.disabled=!0,l.textContent=`取り込み中…`;let r=!0;for(let t of n)try{let e=await Je(t,t.name);r&&(r=!1,f(e))}catch(n){if(n instanceof N){e.onMessage(`保存容量がいっぱいです。取り込み済みの写真を減らしてください`);break}e.onMessage(n instanceof P?`この画像は読み込めませんでした（${t.name}）`:`保存できませんでした（${t.name}）`)}t||(s.disabled=!1,l.textContent=`写真を追加`)}return s.addEventListener(`change`,()=>{let e=Array.from(s.files??[]);s.value=``,e.length&&m(e)}),p(),{close:d}}var x3={canRemove:!0,byline:``,unshared:!1},S3=`未共有（この端末だけ）`,C3=[[`none`,`なし`],[`black`,`黒`],[`wood`,`木`],[`gold`,`金`],[`white-mat`,`白マット`]],w3=(e,t)=>t>=1?e.width:e.width/t;function T3(e,t,n,r=x3){let i=!1,a=e.id,o=X(`div`,`edit-panel`);o.setAttribute(`role`,`dialog`),o.setAttribute(`aria-label`,`作品の調整`);let s=X(`div`,`panel-row`),c=X(`span`,`panel-label`,`大きさ`),l=X(`span`,`panel-value`),u=document.createElement(`input`);u.type=`range`,u.className=`panel-slider`,u.min=String(Qp),u.max=String($p),u.step=`0.05`,u.setAttribute(`aria-label`,`大きさ（長辺）`);let d=Z(`chip panel-close`,`閉じる`,()=>n.onClose());s.append(c,u,l,d);let f=X(`div`,`panel-frames`);f.setAttribute(`role`,`group`),f.setAttribute(`aria-label`,`額縁`);let p=new Map;for(let[e,t]of C3){let r=Z(`panel-frame`,t,()=>n.onFrame(e));p.set(e,r),f.appendChild(r)}let m=document.createElement(`input`);m.type=`text`,m.className=`panel-text`,m.maxLength=40,m.placeholder=`題名`,m.setAttribute(`aria-label`,`題名`);let h=document.createElement(`input`);h.type=`text`,h.className=`panel-text`,h.maxLength=100,h.placeholder=`ひとこと`,h.setAttribute(`aria-label`,`ひとこと`);let g=()=>n.onText(m.value,h.value);m.addEventListener(`change`,g),h.addEventListener(`change`,g);for(let e of[m,h])e.addEventListener(`keydown`,e=>e.stopPropagation()),e.addEventListener(`keyup`,e=>e.stopPropagation());let _=Z(`btn panel-remove`,`外す`,()=>n.onRemove()),v=X(`div`,`panel-texts`);v.append(m,h);let y=X(`div`,`panel-row panel-foot`),b=X(`span`,`panel-byline`),x=X(`span`,`panel-unshared`,S3);y.append(b,x,_),o.append(s,f,v,y),u.addEventListener(`input`,()=>{l.textContent=`${Number(u.value).toFixed(2)}m`,n.onResize(Number(u.value),!1)}),u.addEventListener(`change`,()=>n.onResize(Number(u.value),!0));function S(e){_.hidden=!e.canRemove,b.textContent=e.byline,b.hidden=e.byline===``,x.hidden=!e.unshared}let C=r;function w(e,t){S(C);let n=e.id!==a;a=e.id;let r=w3(e,t);(n||document.activeElement!==u)&&(u.value=String(r)),l.textContent=`${r.toFixed(2)}m`;for(let[t,n]of p)n.setAttribute(`aria-pressed`,String(e.frame===t));(n||document.activeElement!==m)&&(m.value=e.title),(n||document.activeElement!==h)&&(h.value=e.caption)}return w(e,t),Rd(o),Id().appendChild(o),{close(){i||(i=!0,o.remove())},update(e,t,n){i||(n&&(C=n),w(e,t))},text:()=>({title:m.value,caption:h.value})}}function E3(e,t){let n=!1,r=X(`div`,`sign-panel`);r.setAttribute(`role`,`dialog`),r.setAttribute(`aria-label`,`館名サインの調整`);let i=X(`span`,`sign-panel-label`,`館名サイン`),a=Z(`btn sign-reset`,`もとの位置に戻す`,()=>{a.disabled||t.onReset()}),o=Z(`chip sign-close`,`閉じる`,()=>t.onClose());r.append(i,a,o);let s=e=>{a.disabled=!e};return s(e),Rd(r),Id().appendChild(r),{close(){n||(n=!0,r.remove())},update(e){n||s(e)}}}function D3(e,t,n,r){return e.placements.filter(e=>e.wallId===t&&e.id!==r).map(e=>{let t=n.get(e.imageId);return om(e,t&&t.height>0?t.width/t.height:1)})}function O3(e,t){return e.placements.length>=t.capacity}var k3=e=>`この展示室は${e.capacity}枚までです`;function A3(t,n,r,i,a,o=new Map([[r.id,r]])){if(O3(t,n))return{ok:!1,reason:`full-museum`};let s=n.walls.find(e=>e.id===i);if(!s)return{ok:!1,reason:`full-wall`};let c=r.width/r.height,l=am(c),u=sm(s,n.ceiling,D3(t,i,o),{u:a,v:1.5,width:l},c);if(!u)return{ok:!1,reason:`full-wall`};let d={id:e(),imageId:r.id,wallId:i,u:u.u,v:u.v,width:l,frame:bt(gt(t).wall).defaultFrame,title:``,caption:``};return{ok:!0,museum:{...t,placements:[...t.placements,d]},placement:d}}function j3(e,t){let n=t.get(e.imageId);return n&&n.height>0?n.width/n.height:1}function M3(e,t,n,r,i,a,o){let s=e.placements.find(e=>e.id===r),c=o??s?.wallId,l=s&&t.walls.find(e=>e.id===c);if(!s||!l)return e;let u=j3(s,n),d=sm(l,t.ceiling,D3(e,l.id,n,r),{u:i,v:a,width:s.width},u);return!d||l.id===s.wallId&&d.u===s.u&&d.v===s.v?e:{...e,placements:e.placements.map(e=>e.id===r?{...e,wallId:l.id,u:d.u,v:d.v}:e)}}function N3(e,t,n,r,i){let a=e.placements.find(e=>e.id===r),o=a&&t.walls.find(e=>e.id===a.wallId);if(!a||!o)return e;let s=j3(a,n),c=im(i,s),l=sm(o,t.ceiling,D3(e,a.wallId,n,r),{u:a.u,v:a.v,width:c},s);return!l||l.u===a.u&&l.v===a.v&&c===a.width?e:{...e,placements:e.placements.map(e=>e.id===r?{...e,u:l.u,v:l.v,width:c}:e)}}function P3(e,t,n){return e.placements.some(e=>e.id===t)?{...e,placements:e.placements.map(e=>e.id===t?{...e,...n}:e)}:e}function F3(e,n){return e.placements.some(e=>e.id===n)?t({...e,placements:e.placements.filter(e=>e.id!==n)}):e}var I3=`wb.notice.first-hang`,L3=40,R3=100;function z3(e,t,n){let r=t.slice(0,L3),i=n.slice(0,R3);return r===e.title&&i===e.caption?null:{title:r,caption:i}}var B3=(e,t)=>e.imageId===t.imageId&&e.wallId===t.wallId&&e.u===t.u&&e.v===t.v&&e.width===t.width&&e.frame===t.frame&&e.title===t.title&&e.caption===t.caption;function V3(e,t){let{signPos:n,...r}=e;return t?{...r,signPos:{u:t.u,v:t.v}}:r}var H3=class{host;onArtTap=()=>{};museum;base;remoteBusy=!1;remoteAgain=!1;images=new Map;picker=null;closeNotice=null;panel=null;interior=null;selectedId=null;drag=null;remoteHeld=new Map;remoteSign=null;signSelected=!1;signPanel=null;signDrag=null;pinchBase=null;disposed=!1;queue=Promise.resolve();constructor(e){this.host=e,this.museum=e.museum,this.base=e.museum}held=!1;entering=!1;coaching=!1;get modal(){return this.picker!==null||this.held||this.entering||this.coaching||this.closeNotice!==null||this.interior!==null}get placementCount(){return this.museum.placements.length}get selection(){return this.selectedId}get works(){return this.museum.placements}lookup(e){let t=this.museum.placements.find(t=>t.id===e);return t&&{placement:t,aspect:this.aspectOf(t)}}async init(){try{for(let e of this.host.images??await Ye())this.images.set(e.id,e)}catch{this.host.toast(`保存データを読み込めませんでした`)}this.disposed||this.syncScene()}onTap(e){if(this.modal||this.disposed)return;if(e?.kind===`art`&&this.host.mode()===`edit`&&this.signAt(e)){this.selectSign();return}if(e?.kind===`art`){this.host.mode()===`edit`?this.select(e.placementId):this.onArtTap(e.placementId);return}if(e?.kind===`wall`&&this.host.mode()===`edit`&&this.signAt(e)){this.selectSign();return}if(this.selectedId||this.signSelected){this.deselect();return}if(e?.kind!==`wall`||this.host.mode()!==`edit`)return;let{wallId:t,u:n}=e,r=this.host.canHang?.();if(r){this.host.toast(r);return}if(O3(this.museum,this.host.L)){this.host.toast(k3(this.host.L));return}let i=()=>{this.modal||this.disposed||(this.picker=b3({onPick:e=>{this.queue=this.queue.then(()=>this.place(e,t,n))},onMessage:e=>this.host.toast(e),onClose:()=>{this.picker=null}}))};this.museum.remote&&this.host.beforeShare?this.host.beforeShare(i):i()}openInterior(){this.modal||this.disposed||(this.deselect(),this.interior=Jd({theme:gt(this.museum),sign:this.museum.sign!==!1,onChange:e=>this.setTheme(e),onSign:e=>this.setSign(e),onClose:()=>{this.interior=null}}))}syncScene(e=!1){e?this.host.art.sync(this.museum.placements,this.images,{fade:!0}):this.host.art.sync(this.museum.placements,this.images),this.drag||this.host.onPlacements?.(this.museum.placements,this.images)}setSign(e){this.disposed||this.museum.sign!==!1===e||(this.museum={...this.museum,sign:e},this.host.applySign?.(e),this.persist())}setTheme(e){if(this.disposed)return;let t=gt(this.museum);(t.floor!==e.floor||t.wall!==e.wall)&&(this.museum={...this.museum,theme:e},this.host.applyTheme?.(e),this.persist())}deselect(e=!0){e&&this.flushText(),this.deselectSign(),this.flushPinch(),(this.drag?.moved||this.pinchBase?.changed)&&this.persist();let t=this.drag!==null;this.selectedId=null,this.drag=null,this.pinchBase=null,t&&this.host.onPlacements?.(this.museum.placements,this.images),this.host.art.highlight(null),this.panel?.close(),this.panel=null,this.museum.remote?.state===`live`&&this.applyRemote()}dragStart(e,t){if(this.picker||this.disposed||this.host.mode()!==`edit`)return!1;if(this.signSelected)return this.signDragStart(e,t);if(e?.kind!==`art`||e.placementId!==this.selectedId)return!1;let n=this.selected(),r=n&&this.host.L.walls.find(e=>e.id===n.wallId),i=n&&r&&Yp(r,t.origin,t.direction);return!n||!i?!1:(this.drag={grabU:n.u-i.u,grabV:n.v-i.v,moved:!1,startU:n.u,startV:n.v,startWall:n.wallId},!0)}dragMove(e){if(this.signDrag){this.signDragMove(e);return}let t=this.drag&&this.selected(),n=t&&Zp(this.host.L.walls,this.host.L.ceiling,e.origin,e.direction);if(this.drag&&t&&n&&n.wall.id!==t.wallId){this.apply(M3(this.museum,this.host.L,this.images,t.id,n.u+this.drag.grabU,n.v+this.drag.grabV,n.wall.id))&&(this.drag.moved=!0);return}let r=this.drag&&this.selected(),i=r&&this.host.L.walls.find(e=>e.id===r.wallId),a=r&&i&&Yp(i,e.origin,e.direction);this.drag&&r&&a&&this.apply(M3(this.museum,this.host.L,this.images,r.id,a.u+this.drag.grabU,a.v+this.drag.grabV))&&(this.drag.moved=!0)}dragEnd(){if(this.signDrag){this.signDragEnd();return}let e=this.drag,t=e?this.selected():void 0,n=t?this.remoteHeld.get(t.id):void 0;this.remoteHeld.clear(),e?.moved&&t&&(t.wallId!==e.startWall||t.u!==e.startU||t.v!==e.startV)?(n&&(this.base={...this.base,placements:this.base.placements.map(e=>e.id===n.id?n:e)}),this.persist()):n&&t&&this.adoptRemoteWork(t,n),this.drag=null,e?.moved&&this.host.onPlacements?.(this.museum.placements,this.images)}adoptRemoteWork(e,t){let n=this.base.placements.find(t=>t.id===e.id);if(!n||!B3(n,e))return;let r={...this.museum,placements:this.museum.placements.map(n=>n.id===e.id?t:n)};this.base={...this.base,placements:this.base.placements.map(n=>n.id===e.id?t:n)},this.museum=r,this.syncScene(!0);let i=this.selected();i&&this.panel?.update(i,this.aspectOf(i),this.infoFor(i))}signAt(e){let t=this.host.sign?.placed();return!t||e.kind===`floor`||e.wallId!==t.wallId||e.u===void 0||e.v===void 0?!1:Nm(jm(t.u,t.v,t.width,t.height),e.u,e.v,e.kind===`wall`)}selectSign(){let e=this.host.sign;if(!e||this.signSelected||!e.placed())return;let t=this.host.canHang?.();t?this.host.toast(t):(this.deselect(),this.signSelected=!0,e.setSelected(!0),this.signPanel=E3(e.isManual,{onReset:()=>this.resetSign(),onClose:()=>this.deselect()}))}deselectSign(){(this.signSelected||this.signDrag)&&(this.endSignDrag(),this.signSelected=!1,this.host.sign?.setSelected(!1),this.signPanel?.close(),this.signPanel=null)}signDragStart(e,t){let n=this.host.sign?.placed();if(!n||!e||!this.signAt(e))return!1;let r=Yp(n.wall,t.origin,t.direction);return r?(this.remoteSign=null,this.signDrag={grabU:n.u-r.u,grabV:n.v-r.v,moved:!1,startU:n.u,startV:n.v},!0):!1}signDragMove(e){let t=this.host.sign,n=this.signDrag,r=t?.placed(),i=r&&Yp(r.wall,e.origin,e.direction);if(!t||!n||!r||!i)return;let a=t.clamp({u:i.u+n.grabU,v:i.v+n.grabV});!a||a.u===r.u&&a.v===r.v||(t.setManual(a),n.moved=!0,this.signPanel?.update(!0))}signDragEnd(){this.endSignDrag()}endSignDrag(){let e=this.signDrag;if(!e)return;let t=this.remoteSign;this.signDrag=null,this.remoteSign=null;let n=this.host.sign?.placed();e.moved&&n&&(n.u!==e.startU||n.v!==e.startV)?(t&&(this.base=V3(this.base,t.pos??void 0)),this.commitSignPos()):t&&this.applyRemote()}commitSignPos(){let e=this.host.sign?.placed();if(!e)return;let t=e=>Math.round(e*1e3)/1e3;this.museum={...this.museum,signPos:{u:t(e.u),v:t(e.v)}},this.persist()}resetSign(){let e=this.host.sign;if(e&&this.signSelected){if(this.signDrag=null,e.setManual(null),this.museum.signPos){let{signPos:e,...t}=this.museum;this.museum=t,this.persist()}this.signPanel?.update(!1)}}pinchResizeStart(){let e=this.selected();return!e||this.picker||this.disposed||this.host.mode()!==`edit`?!1:(this.pinchBase={id:e.id,width:e.width,changed:!1,pending:null},!0)}pinchResize(e){this.pinchBase&&(this.pinchBase.pending=e)}flushPinch(){let e=this.pinchBase,t=this.selected();if(!e||e.pending===null)return;let n=e.pending;if(e.pending=null,!t||t.id!==e.id)return;this.apply(N3(this.museum,this.host.L,this.images,t.id,e.width*n))&&(e.changed=!0);let r=this.selected();r&&this.panel?.update(r,this.aspectOf(r),this.infoFor(r))}pinchResizeEnd(){this.flushPinch();let e=this.pinchBase;this.pinchBase=null,e?.changed&&this.persist()}dispose(){this.disposed=!0,this.picker?.close(),this.picker=null,this.interior?.close(),this.interior=null,this.closeNotice?.(),this.closeNotice=null,this.deselect(),this.host.art.dispose()}flushText(){let e=this.selected(),t=this.panel?.text(),n=e&&t&&z3(e,t.title,t.caption);n&&e&&this.apply(P3(this.museum,e.id,n))&&this.persist()}selected(){return this.museum.placements.find(e=>e.id===this.selectedId)}aspectOf(e){let t=this.images.get(e.imageId);return t&&t.height>0?t.width/t.height:1}select(e){let t=this.museum.placements.find(t=>t.id===e);t&&(this.deselectSign(),e!==this.selectedId&&this.flushText(),this.selectedId=e,this.drag=null,this.host.art.highlight(e),this.panel?this.panel.update(t,this.aspectOf(t),this.infoFor(t)):this.panel=T3(t,this.aspectOf(t),{onResize:(e,t)=>this.resize(e,t),onFrame:e=>this.edit(t=>P3(t,this.selectedId??``,{frame:e})),onText:(e,t)=>this.edit(n=>P3(n,this.selectedId??``,{title:e.slice(0,L3),caption:t.slice(0,R3)})),onRemove:()=>{let e=this.selectedId,t=this.selected();e&&t&&this.canRemove(t)&&(this.deselect(!1),this.apply(F3(this.museum,e))&&this.persist())},onClose:()=>this.deselect()},this.infoFor(t)))}resize(e,t){let n=this.selected();if(!n)return;let r=this.aspectOf(n);if(this.apply(N3(this.museum,this.host.L,this.images,n.id,r>=1?e:e*r)),!t)return;this.persist();let i=this.selected();i&&this.panel?.update(i,r,this.infoFor(i))}edit(e){this.apply(e(this.museum))&&this.persist();let t=this.selected();t&&this.panel?.update(t,this.aspectOf(t),this.infoFor(t))}apply(e){return e!==this.museum&&(this.museum=e,this.syncScene(),!0)}persist(){this.queue=this.queue.then(async()=>{let e=this.museum,t=t3(this.base,e);if(!r3(t))try{let n=await Ph(e.id,e=>a3(e,t),(e,n)=>ve?o3(e,n,t):[]);this.base=V3({...this.base,placements:e.placements,theme:e.theme,sign:e.sign},e.signPos),n&&(this.museum={...this.museum,updatedAt:n.updatedAt,...n.remote?{remote:n.remote}:{}}),this.disposed||this.host.onSaved?.()}catch(e){this.disposed||this.host.toast(I(e))}})}canRemove(e){let t=this.museum.remote;return!t||tp(t.role,t.me,e)}stampOrigin(e){let t=this.museum.remote;if(!t||t.state===`left`||!t.me)return e;let n=this.museum.placements.find(e=>e.addedBy===t.me&&e.addedByName)?.addedByName;return{...e,addedBy:t.me,...n?{addedByName:n}:{}}}infoFor(e){let t=this.museum.remote;if(!t||t.state===`left`)return x3;let n=e.addedByName?`${e.addedByName}さんが追加`:e.addedBy!==void 0&&e.addedBy===t.me?`あなたが追加`:``;return{canRemove:this.canRemove(e),byline:n,unshared:this.host.unsharedIds?.().has(e.id)===!0}}async applyRemote(){if(!this.disposed){if(this.remoteBusy)this.remoteAgain=!0;else{this.remoteBusy=!0;try{do{if(this.remoteAgain=!1,await this.queue,this.disposed)return;let[e,t]=await Promise.all([z(this.museum.id),Ye().catch(()=>null)]);if(this.disposed||!e)return;this.takeRemote(e,t)}while(this.remoteAgain&&!this.disposed)}catch{}finally{this.remoteBusy=!1}}}}takeRemote(e,t){if(t)for(let e of t)this.images.set(e.id,e);let n=t3(this.base,this.museum),r=new Set(n.add.map(e=>e.id)),i=new Set([...r,...n.update.map(e=>e.id)]);this.selectedId&&i.add(this.selectedId);let a=new Set(n.remove),o=this.museum;if(this.signDrag&&(this.remoteSign={pos:e.signPos?{u:e.signPos.u,v:e.signPos.v}:null}),this.drag&&this.selectedId){let t=e.placements.find(e=>e.id===this.selectedId);t&&this.remoteHeld.set(t.id,t)}let s=_3(o,e,{hold:i,fresh:r,gone:a,keepTheme:n.theme!==void 0,keepSign:n.sign!==void 0,keepSignPos:n.signPos!==void 0||this.signDrag!==null});if(!s.changed)return;let c=new Map(this.base.placements.map(e=>[e.id,e])),l=[];for(let e of s.museum.placements)r.has(e.id)||l.push(i.has(e.id)&&c.has(e.id)?c.get(e.id):e);for(let e of a){let t=c.get(e);t&&l.push(t)}let u=n.theme!==void 0,d=n.sign!==void 0,f=n.signPos!==void 0||this.signDrag!==null;this.base=V3({...s.museum,placements:l,theme:u?this.base.theme:s.museum.theme,sign:d?this.base.sign:s.museum.sign},f?this.base.signPos:s.museum.signPos),this.museum=s.museum;let p=gt(o),m=gt(this.museum);(p.floor!==m.floor||p.wall!==m.wall)&&this.host.applyTheme?.(m),o.sign!==!1!=(this.museum.sign!==!1)&&this.host.applySign?.(this.museum.sign!==!1),(o.signPos?.u!==this.museum.signPos?.u||o.signPos?.v!==this.museum.signPos?.v)&&(this.host.sign?.setManual(this.museum.signPos??null),this.signPanel?.update(this.host.sign?.isManual??!1)),this.syncScene(!0),o.name!==this.museum.name&&this.host.onRenamed?.(this.museum.name);let h=new Set(this.museum.placements.map(e=>e.id)),g=o.placements.filter(e=>!h.has(e.id)).map(e=>e.id);this.selectedId&&!h.has(this.selectedId)&&(this.drag=null,this.pinchBase=null,this.selectedId=null,this.host.art.highlight(null),this.panel?.close(),this.panel=null,this.host.toast(`この作品は外されました`));let _=this.selected();_&&this.panel?.update(_,this.aspectOf(_),this.infoFor(_)),g.length>0&&this.host.onRemoved?.(g)}async place(e,t,n){if(this.disposed)return;let r=this.host.canHang?.();if(r){this.host.toast(r);return}this.images.set(e.id,e);let i=A3(this.museum,this.host.L,e,t,n,this.images);if(!i.ok){this.host.toast(i.reason===`full-wall`?`この壁にはもう掛けられません`:k3(this.host.L));return}let a=this.stampOrigin(i.placement);this.apply(a===i.placement?i.museum:{...i.museum,placements:i.museum.placements.map(e=>e.id===a.id?a:e)}),this.persist(),this.firstHang()}firstHang(){if(this.disposed)return;if(W_()){me();return}let e=!1,t=i1.add({kind:`install`,show:L_(()=>H_(I3)?(me(),!0):!1,t=>$_(J_(),()=>{e=!0,this.closeNotice=null,t()}),()=>{e=!0,this.closeNotice=null})});e||(this.closeNotice=t)}};function U3(e){let t=lh(e.initial),n=!1,r=X(`button`,`chip like-btn`);r.type=`button`,r.setAttribute(`aria-label`,`いいね`);let i=W1(`like-icon`,t.liked),a=X(`span`,`like-count`,String(t.likes));r.append(i,a);let o=()=>{r.setAttribute(`aria-pressed`,String(t.liked)),G1(i,t.liked),a.textContent=String(t.likes)};return o(),r.addEventListener(`click`,()=>{if(n||r.disabled)return;let i=uh(t);i.send&&(t=i.state,o(),e.onStarted?.(),(i.send===`like`?e.api.likeMuseum(e.remoteId):e.api.unlikeMuseum(e.remoteId)).then(r=>{let i={likes:r.likes,liked:r.liked};n||(t=dh(t,i),o()),e.save(i),e.onFinished?.()},r=>{if(e.onFinished?.(),n)return;t=fh(t),o();let i=mh(r);i&&e.toast(i)}))}),{el:r,epoch:()=>t.epoch,fromServer(e,n){let r=ph(t,e,n);r!==t&&(t=r,o())},setDisabled(e){r.disabled=e},dispose(){n=!0}}}var W3=60,G3=e=>String(e).padStart(2,`0`);function K3(e,t){let n=e=>e.replace(/^[\s.]+|[\s.]+$/g,``),r=n(e.replace(/[\\/:*?"<>|\u0000-\u001f\u007f]/g,``));return(r=n([...r].slice(0,W3).join(``)))?`${r}.jpg`:`わたし美術館-${t.getFullYear()}${G3(t.getMonth()+1)}${G3(t.getDate())}-${G3(t.getHours())}${G3(t.getMinutes())}.jpg`}function q3(e,t){return e&&t}var J3=3e4,Y3={set:(e,t)=>setTimeout(e,t),clear:e=>clearTimeout(e)};function X3(e=Y3,t=J3){let n=null,r=()=>{n&&=(e.clear(n.timer),null)};return{enter(){if(n)return null;let i={timer:void 0};return n=i,i.timer=e.set(()=>{n===i&&(n=null)},t),()=>{n===i&&r()}},reset:r}}var Z3=X3();async function Q3(e,t,n,r=Z3){let i=r.enter();if(i)try{let r=new File([e],t,{type:`image/jpeg`});n.canShare([r])?await n.share(r):(n.download(e,t),n.toast(`保存しました`))}catch(e){e?.name!==`AbortError`&&n.toast(`保存できませんでした`)}finally{i()}}function $3(e,t,n,r){let i=Math.min(6,Math.max(1,e.scale*t)),a=i/e.scale;return a===1?e:{scale:i,x:n-(n-e.x)*a+0,y:r-(r-e.y)*a+0}}function e6(e,t,n,r,i){if(e.scale<=1)return{scale:e.scale,x:0,y:0};let a=r.w*e.scale/2,o=r.h*e.scale/2,s=(e,t)=>Math.min(t,Math.max(-t,e))+0;return{scale:e.scale,x:s(e.x+t,a),y:s(e.y+n,o)}}function t6(e,t,n,r,i){return Math.hypot(i.x-r.x,i.y-r.y)>8||i.t-r.t>500?!1:Math.abs(e.x-t.x)>=n.w*t.scale/2||Math.abs(e.y-t.y)>=n.h*t.scale/2}function n6(e,t,n,r){let i=Math.max(1,t.h-n-r),a=Math.min(t.w*.96/e.w,i*.96/e.h);return{w:e.w*a,h:e.h*a,cy:n+i/2}}function r6(e,t){return!e||t}function i6(e,t){return $3(e,t,0,0)}var a6={canShare:e=>q3(typeof navigator.share==`function`&&typeof navigator.canShare==`function`&&navigator.canShare({files:e}),typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches),share:e=>navigator.share({files:[e]}),download(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,r.style.display=`none`,document.body.appendChild(r),r.click(),r.remove(),window.setTimeout(()=>URL.revokeObjectURL(n),3e4)},toast:Q};function o6(){let e=`http://www.w3.org/2000/svg`,t=document.createElementNS(e,`svg`);t.setAttribute(`viewBox`,`0 0 24 24`),t.setAttribute(`width`,`18`),t.setAttribute(`height`,`18`),t.setAttribute(`fill`,`none`),t.setAttribute(`stroke`,`currentColor`),t.setAttribute(`stroke-width`,`2`),t.setAttribute(`stroke-linecap`,`round`),t.setAttribute(`stroke-linejoin`,`round`),t.setAttribute(`aria-hidden`,`true`);let n=document.createElementNS(e,`path`);return n.setAttribute(`d`,`M12 4v11M7 10.5l5 5 5-5M5 20h14`),t.appendChild(n),t}var s6=200,c6=2.5,l6=500,u6=300,d6=10,f6=40;function p6(e){let t=X(`div`,`viewer`);t.setAttribute(`role`,`dialog`),t.setAttribute(`aria-modal`,`true`);let n=X(`div`,`viewer-stage`),r=X(`div`,`viewer-foot`);e.title&&r.appendChild(X(`div`,`viewer-title`,e.title)),e.caption&&r.appendChild(X(`div`,`viewer-caption`,e.caption));let i=Z(`chip viewer-close`,`×`,()=>O());i.setAttribute(`aria-label`,`閉じる`),t.append(n,r,i);let a=null,o=X3();if(e.image&&e.canSave!==!1){let n=e.image;a=X(`button`,`chip viewer-save`),a.type=`button`,a.append(o6(),X(`span`,`viewer-save-label`,`保存`)),a.addEventListener(`click`,()=>{Q3(n,K3(e.title,new Date),a6,o)}),t.appendChild(a)}if(e.onReport){let n=e.onReport,r=Z(`viewer-report`,`通報`,()=>n());r.setAttribute(`aria-label`,`この展示室を通報する`),t.appendChild(r)}Rd(t);let s=null,c=null,l={scale:1,x:0,y:0},u={w:0,h:0},d=0,f=!1,p=()=>({w:n.clientWidth||window.innerWidth,h:n.clientHeight||window.innerHeight});d=p().h/2;let m=()=>{c&&(c.style.transform=`translate(-50%, -50%) translate(${l.x}px, ${l.y}px) scale(${l.scale})`)},h=()=>{if(!c||!c.naturalWidth)return;let e=p(),t=Math.max(i.getBoundingClientRect().bottom,a?.getBoundingClientRect().bottom??0,0)+4,n=r.offsetHeight+4,o=n6({w:c.naturalWidth,h:c.naturalHeight},e,t,n);u={w:o.w,h:o.h},d=o.cy,c.style.top=`${d}px`,c.style.width=`${u.w}px`,c.style.height=`${u.h}px`,l=e6(l,0,0,u,e),m()};e.image?(s=URL.createObjectURL(e.image),c=document.createElement(`img`),c.className=`viewer-img`,c.alt=e.title,c.draggable=!1,c.addEventListener(`load`,()=>{f=!0,h()}),c.addEventListener(`error`,()=>{f=!0}),c.src=s,n.appendChild(c)):n.appendChild(X(`p`,`viewer-missing`,`この写真は見つかりません`));let g=new Map,_=null,v=null,y=null,b=null,x=(e,t)=>({x:e-p().w/2,y:t-d}),S=()=>{let e=[...g.values()];return{x:e.reduce((e,t)=>e+t.x,0)/e.length,y:e.reduce((e,t)=>e+t.y,0)/e.length}},C=()=>{let[e,t]=[...g.values()];return Math.hypot(e.x-t.x,e.y-t.y)};n.addEventListener(`pointerdown`,e=>{if(!v){g.set(e.pointerId,{x:e.clientX,y:e.clientY});try{n.setPointerCapture(e.pointerId)}catch{}y=g.size===1?{x:e.clientX,y:e.clientY,t:e.timeStamp}:null,g.size===2&&(_={dist:C(),scale:l.scale})}}),n.addEventListener(`pointermove`,e=>{let t=g.get(e.pointerId);if(!t||!c)return;let n=g.size===2?{c:S(),d:C()}:null;g.set(e.pointerId,{x:e.clientX,y:e.clientY});let r=p();if(n){let e=S(),t=C();if(n.d>0){let r=x(e.x,e.y);l=$3(l,t/n.d,r.x,r.y)}l=e6(l,e.x-n.c.x,e.y-n.c.y,u,r)}else g.size===1&&(l=e6(l,e.clientX-t.x,e.clientY-t.y,u,r));m()});let w=(e,t)=>{if(!g.has(e.pointerId))return;let r=g.size===2&&_?{ratio:Dv(_.dist,C()),scale:_.scale}:null;g.delete(e.pointerId),g.size<2&&(_=null);try{n.releasePointerCapture(e.pointerId)}catch{}let i=y;if(y=null,!t&&r&&Nv(r.scale,r.ratio)){O();return}if(t||!i||g.size>0)return;let a={x:e.clientX,y:e.clientY,t:e.timeStamp};if(r6(!!c,f)&&t6(x(i.x,i.y),l,u,i,a)){O();return}if(!c)return;if(Math.hypot(e.clientX-i.x,e.clientY-i.y)>d6||e.timeStamp-i.t>l6){b=null;return}let o=a;if(b&&o.t-b.t<=u6&&Math.hypot(o.x-b.x,o.y-b.y)<=f6){b=null;let e=x(o.x,o.y);l=l.scale>1?{scale:1,x:0,y:0}:$3(l,c6,e.x,e.y),l=e6(l,0,0,u,p()),m()}else b=o};n.addEventListener(`pointerup`,e=>w(e,!1)),n.addEventListener(`pointercancel`,e=>w(e,!0));let T=e=>e.preventDefault();t.addEventListener(`touchmove`,T,{passive:!1}),t.addEventListener(`wheel`,T,{passive:!1});for(let e of[`gesturestart`,`gesturechange`,`gestureend`])t.addEventListener(e,T);let E=e=>{e.key===`Escape`&&O()};document.addEventListener(`keydown`,E),window.addEventListener(`resize`,h),Id().appendChild(t),requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.add(`show`)));let D=!1;function O(){D||(D=!0,o.reset(),document.removeEventListener(`keydown`,E),window.removeEventListener(`resize`,h),t.classList.remove(`show`),t.style.pointerEvents=`none`,s&&=(URL.revokeObjectURL(s),null),e.onClose(),window.setTimeout(()=>t.remove(),s6))}return{close:O,pinchBy(e){!D&&c&&(v??={...l},l=e6(i6(v,e),0,0,u,p()),m())},pinchDone(){v=null}}}function m6(e,t){return e===t?`view`:`walk`}var h6=class{front=null;pending=null;dragged=0;anchor=null;get id(){return this.front}get pendingId(){return this.pending}walkingTo(e){this.front=null,this.pending=e,this.anchor=null}arrived(){this.pending&&(this.front=this.pending),this.pending=null,this.anchor=null}clear(){this.front=null,this.pending=null,this.anchor=null}reanchor(){this.anchor=null}look(e,t){this.front&&(this.anchor?Math.hypot(Yv(this.anchor.yaw,e),t-this.anchor.pitch)>.25&&this.clear():this.anchor={yaw:e,pitch:t})}gestureStart(){this.dragged=0}drag(e,t){let n=My(e,t);this.dragged+=Math.hypot(n.dYaw,n.dPitch),this.dragged>.05&&this.clear()}},g6=class{host;front=new h6;opening=!1;stepping=!1;disposed=!1;viewer=null;viewingId=null;pinch=null;constructor(e){this.host=e,e.walker.onArrive=()=>{this.front.arrived(),this.front.id&&U_(`wb.hint.closeup`,3)&&e.toast(`もう一度タップでじっくり`)}}get canStep(){return this.front.id!==null||this.stepping&&this.front.pendingId!==null}step(e){let t=this.front.id??(this.stepping?this.front.pendingId:null),n=t!==null&&!this.opening?this.host.neighbour?.(t,e)??null:null;return n===null||!this.host.lookup(n)?!1:(this.walk(n),this.stepping=this.front.pendingId===n,this.stepping)}tap(e){this.stepping=!1;let t=this.host.lookup(e);!t||this.opening?this.front.clear():m6(this.front.id,e)===`view`?this.view(t.placement):this.front.pendingId===e&&this.host.walker.standReached?(this.host.walker.stop?.(),this.front.arrived(),this.view(t.placement)):this.walk(e)}walk(e){let t=this.host.lookup(e),n=t&&this.stand(t);if(!t||!n)return;this.front.walkingTo(e);let r=om(t.placement,t.aspect),i=qp(n.wall,(r.u0+r.u1)/2,(r.v0+r.v1)/2);this.host.walker.walkToStand(n.stand.pos,i,Kp(n.wall))}stand(e){let{L:t,camera:n}=this.host,r=t.walls.find(t=>t.id===e.placement.wallId);return r?{wall:r,stand:tv(t,r,om(e.placement,e.aspect),n.fov*Math.PI/180,n.aspect)}:null}nearerThanStand(e,t){let n=this.host.lookup(e),r=n&&this.stand(n);return!!r&&Mv(this.host.L,r.wall,r.stand.pos,t)}openByPinch(e,t){let n=this.host.lookup(e);n&&!this.opening&&(this.front.id!==e&&(this.front.walkingTo(e),this.front.arrived()),this.pinch={base:t,ratio:t},this.view(n.placement))}pinchBy(e){this.pinch&&(this.pinch.ratio=e,this.viewer?.pinchBy(e/this.pinch.base))}pinchDone(){this.pinch=null,this.viewer?.pinchDone()}async view(e){this.opening=!0,this.host.hold(!0);try{let t;try{t=await(this.host.loadFull??(e=>Ze(e,`full`)))(e.imageId)}catch{t=void 0}if(this.disposed){this.opening=!1;return}if(!this.host.lookup(e.id)){this.opening=!1,this.host.hold(!1),this.host.toast(`この作品は外されました`);return}let n=p6({image:t,title:e.title,caption:e.caption,canSave:this.host.canSave??!0,onReport:this.host.onReport,onClose:()=>{this.opening=!1,this.viewer=null,this.viewingId=null,this.host.hold(!1)}});this.viewer=n,this.viewingId=e.id,this.pinch&&n.pinchBy(this.pinch.ratio/this.pinch.base)}catch(e){throw this.opening=!1,this.host.hold(!1),e}}closeIfShowing(e){return!this.viewer||this.viewingId===null||!e.includes(this.viewingId)?!1:(this.viewer.close(),this.host.toast(`この作品は外されました`),!0)}dispose(){this.disposed=!0,this.viewer?.close()}},_6=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z)<1e-6;function v6(e){let t=[];for(let n of e.walls){let e=Gp(n),r=Kp(n),i=e=>{let t=qp(n,e,0);return{x:t.x,z:t.z}},a=0;for(let e of[...n.openings].sort((e,t)=>e.from-t.from))e.from>a&&t.push({wall:n,from:a,to:e.from,start:i(a),end:i(e.from),normal:r,whole:!1}),a=Math.max(a,e.to);a<e&&t.push({wall:n,from:a,to:e,start:i(a),end:i(e),normal:r,whole:!0})}return t}function y6(e,t){let n=e.filter(e=>e!==t&&_6(e.start,t.end)),r=e=>e.normal.x*t.normal.x+e.normal.z*t.normal.z;return(t.whole?n.find(e=>Math.abs(r(e))<.5):n.find(e=>r(e)<-.5))??null}function b6(e){let t=v6(e),n=new Set,r=[];for(let e of t){if(n.has(e))continue;let i=[];for(let r=e;r&&!n.has(r);r=y6(t,r))n.add(r),i.push(r);r.push(i)}return r}function x6(e,t){let n=1/0,r=0,i=0;for(let a of e){let e=a.to-a.from,o=a.end.x-a.start.x,s=a.end.z-a.start.z,c=e>0?Math.min(1,Math.max(0,((t.x-a.start.x)*o+(t.z-a.start.z)*s)/(e*e))):0,l=Math.hypot(t.x-(a.start.x+o*c),t.z-(a.start.z+s*c));l<n&&(n=l,r=i+e*c),i+=e}return r}function S6(e,t){let n=b6(e);if(n.length===0)return[];let r=e=>e.reduce((e,t)=>e+(t.to-t.from),0),i=n.reduce((e,t)=>r(t)>r(e)?t:e),a=[];for(let r of t){let t=n.findIndex(e=>e.some(e=>e.wall.id===r.wallId)),o=e.walls.find(e=>e.id===r.wallId);if(t<0||!o)continue;let s=qp(o,r.u,0);a.push({p:r,at:x6(i,{x:s.x,z:s.z}),side:n[t]===i?0:1+t,u:r.u})}return a.sort((e,t)=>e.at-t.at||e.side-t.side||(e.side===0?e.u-t.u:t.u-e.u)||t.p.v-e.p.v||(e.p.id<t.p.id?-1:+(e.p.id>t.p.id))).map(e=>e.p)}function C6(e,t,n,r){let i=S6(e,t),a=i.findIndex(e=>e.id===n);return a<0||i.length<2?null:i[(a+r+i.length)%i.length].id}function w6(e){return e<.15?-1:+(e>.85)}var T6=1200,E6=2e3,D6=[.45,.05,.25,1],O6=4e3,k6=60;function A6(e){if(e.visitStartedAt===null)return null;let t=Math.min(e.sceneReadyAt??1/0,e.visitStartedAt+O6),n=Math.min(e.texturesReadyAt??1/0,e.visitStartedAt+T6);return Math.max(t,n,e.shownAt+350)}function j6(e,t){let n=A6(e);return n===null?null:Math.max(0,n-t)}function M6(e,t=D6){let n=Math.min(1,Math.max(0,e)),[r,i,a,o]=t,s=3*r,c=3*(a-r)-s,l=1-s-c,u=3*i,d=3*(o-i)-u,f=1-u-d,p=e=>((l*e+c)*e+s)*e,m=e=>((f*e+d)*e+u)*e,h=0,g=1,_=n;for(let e=0;e<40;e++){let e=p(_);if(Math.abs(e-n)<1e-7)break;e<n?h=_:g=_,_=(h+g)/2}return m(_)}function N6(e){return 68+-8*M6(e)}function P6(e,t){return e?null:N6(t)}function F6(){try{return window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches===!0}catch{return!1}}var I6=()=>performance.now();function L6(e){let t=F6(),n=X(`div`,`entrance`);n.setAttribute(`aria-hidden`,`true`);let r=X(`div`,`entrance-glow`),i=X(`div`,`entrance-frame`),a=X(`div`,`entrance-doors`),o=e=>{let t=X(`div`,`door-leaf door-${e}`);return t.append(X(`div`,`door-panel door-panel-top`),X(`div`,`door-panel door-panel-bottom`),X(`div`,`door-handle`)),t},s=o(`left`),c=o(`right`);a.append(s,c),n.style.setProperty(`--opening`,`${E6}ms`),n.append(r,a,X(`div`,`entrance-threshold`),i),e.appendChild(n);let l={shownAt:I6(),visitStartedAt:null,sceneReadyAt:null,texturesReadyAt:null},u=null,d=!1,f=!1,p=0,m=0,h=new Set,g=[];function _(e,t,n){let r=!1,i=()=>{r||d||(r=!0,s(),n())},a=t=>{t.target===e&&i()},o=window.setTimeout(i,t+k6);h.add(o);let s=()=>{e.removeEventListener(`transitionend`,a),clearTimeout(o),h.delete(o)};e.addEventListener(`transitionend`,a),g.push(s)}function v(){if(d)return;let e=u;x(),e?.onDone()}function y(){if(f||d)return;f=!0,n.classList.add(`opening`);let e=I6(),r=n=>{if(d)return;let i=Math.min(1,(n-e)/E6),a=P6(t,i);a!==null&&u?.onFov(a),i<1&&(m=requestAnimationFrame(r))};m=requestAnimationFrame(r),_(s,E6,()=>{cancelAnimationFrame(m),t||u?.onFov(60),n.classList.add(`gone`),_(n,200,v)})}function b(){if(d||f||!u)return;clearTimeout(p);let e=j6(l,I6());e!==null&&(e<=0?y():(p=window.setTimeout(b,e),h.add(p)))}function x(){if(!d){d=!0,clearTimeout(p),cancelAnimationFrame(m);for(let e of h)clearTimeout(e);h.clear();for(let e of g.splice(0))e();n.remove()}}return{el:n,reduced:t,setWall(e){n.style.setProperty(`--entrance-wall`,e)},start(e){u=e,l.visitStartedAt=I6(),b()},sceneReady(){l.sceneReadyAt??=I6(),b()},texturesReady(){l.texturesReadyAt??=I6(),b()},remove:x}}var R6=.1,z6=4;function B6(e,t,n,r=60){let i=new Qu({canvas:e,antialias:!0});i.shadowMap.enabled=!1,i.setPixelRatio(Math.min(window.devicePixelRatio,2));let a=T2(t,n,Math.min(8,Math.max(1,i.capabilities.getMaxAnisotropy()))),o=new vs(r,1,.05,100);o.rotation.order=`YXZ`;let s={pos:{...t.entry.pos},yaw:t.entry.yaw,pitch:0},c=[],l=0,u=0,d=0,f=()=>{let e=window.innerWidth,t=window.innerHeight;l=e,u=t,d=window.devicePixelRatio,i.setPixelRatio(Math.min(window.devicePixelRatio,2)),i.setSize(e,t,!1),o.aspect=e/t,o.updateProjectionMatrix(),p=!0},p=!0,m=z6,h=null,g=()=>{p=!0},_=e=>{o.fov=e,o.updateProjectionMatrix(),p=!0},v=()=>{document.hidden||(p=!0)};window.addEventListener(`resize`,f),window.addEventListener(`orientationchange`,f),document.addEventListener(`visibilitychange`,v),window.addEventListener(`pageshow`,g),e.addEventListener(`webglcontextrestored`,g),f();let y=performance.now(),b=0,x=e=>{let t=Math.max(0,Math.min((e-y)/1e3,R6));y=e,(window.innerWidth!==l||window.innerHeight!==u||window.devicePixelRatio!==d)&&f();for(let e of c)e(t);o.position.set(s.pos.x+(s.off?.x??0),Uv+(s.off?.y??0),s.pos.z+(s.off?.z??0)),o.rotation.set(s.pitch,s.yaw,0),(p||m>0||Gv(h,s))&&(i.render(a.scene,o),h={pos:{...s.pos},yaw:s.yaw,pitch:s.pitch,off:s.off&&{...s.off}},p=!1,m>0&&m--),b=requestAnimationFrame(x)};return b=requestAnimationFrame(x),{view:s,camera:o,renderer:i,ms:a,onFrame(e){c.push(e)},invalidate:g,setFov:_,dispose(){cancelAnimationFrame(b),c.length=0,window.removeEventListener(`resize`,f),window.removeEventListener(`orientationchange`,f),document.removeEventListener(`visibilitychange`,v),window.removeEventListener(`pageshow`,g),e.removeEventListener(`webglcontextrestored`,g),a.dispose(),i.dispose(),i.forceContextLoss()}}}function V6(e){let t=document.createElement(`canvas`);return t.id=e.id,t.style.display=`none`,e.replaceWith(t),t}function H6(){try{return window.localStorage.getItem(Gy)}catch{return null}}function U6(e){try{window.localStorage.setItem(Gy,e)}catch{}}function W6(e,t,n,r,i,a,o,s){let c=s?.visitor,l=e=>!c&&nf(e),u=ut(n.layoutId);e.style.display=`block`;let d,f=!1;try{d=B6(e,u,gt(n),a&&!a.reduced?68:60)}catch(t){throw V6(e),t}let p=[()=>{d.dispose(),V6(e)}],m=()=>{f=!0;for(let e of p.splice(0).reverse())try{e()}catch{}};try{let s=new Ey(u,d.view),h=Ry(),g=new Zy(d.view,Py[h]);p.push(()=>g.stop());let _=null;s.onStop=()=>g.cancelAlign(),s.onStandReached=()=>g.endAlignSoon(),s.onWalkStart=()=>{g.cancelAlign(),_=null};let v=!1,y=new Rv(e,d.camera,()=>[...d.ms.wallMeshes,...d.ms.floorMeshes,...T.meshes],e=>u.walls.find(t=>t.id===e));p.push(()=>y.dispose());let b=!1,x=!c&&ve&&n.remote?.state===`live`,S=!1,C=null;x&&Bf().then(e=>{S=e===`revoked`,C?.setDisabled(S)}).catch(()=>{});let w=e=>async t=>{if(c)return c.loadImage(t,e);if(!x)return Ze(t,e);let r=!1;try{let i=await Bh(n,t,e,{report:e=>{r=e instanceof $&&e.code===`not_found`}});if(!i&&r)throw new _4;return i}catch(e){if(e instanceof _4)throw e;e instanceof N&&!b&&(b=!0,Q(`この端末の保存先がいっぱいで、写真を取り込めません`));return}},T=new S4(d.ms.scene,u,w(`tex`));T.onChange=()=>d.invalidate(),T.setLook(bt(gt(n).wall));let E=new Q4(d.ms.scene,u,n.name,gt(n).wall,void 0,Math.min(8,Math.max(1,d.renderer.capabilities.getMaxAnisotropy())),d.renderer.getContextAttributes()?.antialias===!0);E.onChange=()=>d.invalidate(),E.onSpot=(e,t)=>T.setSignSpot(e,t),E.setEnabled(n.sign!==!1),E.setManual(n.signPos??null),p.push(()=>E.dispose());let D=null,O=()=>{},k=new Set,A=new H3({museum:n,L:u,art:T,mode:()=>Oe.mode,toast:Q,images:c?.images.map(e=>({id:e.id,name:``,width:e.width,height:e.height,addedAt:0})),applyTheme:e=>{d.ms.applyTheme(e),T.setLook(bt(e.wall)),E.setLook(e.wall),d.invalidate()},onPlacements:(e,t)=>E.sync(e,t),applySign:e=>E.setEnabled(e),onRenamed:e=>O(e),onSaved:()=>D?.poke(),onRemoved:e=>{P.closeIfShowing(e)},unsharedIds:()=>k,canHang:()=>_p(x,S),beforeShare:e=>w1(e),sign:E});p.push(()=>A.dispose());let j=!1,ee=()=>{if(f||j||!$y({mode:Oe.mode,entering:A.entering}))return;j=!0;let e=i1.add({kind:`coach`,show:e=>{if(!H_(`wb.notice.coach`))return e(),()=>{};A.coaching=!0;let t=r1(()=>{A.coaching=!1,e()});return()=>{A.coaching=!1,t()}}});p.push(e)};a?(A.entering=!0,p.push(()=>a.remove()),a.start({onFov:e=>d.setFov(e),onDone:()=>{A.entering=!1,d.invalidate(),ee(),Te()}}),A.init().catch(()=>{}).then(()=>(a.sceneReady(),T.whenSettled())).catch(()=>{}).then(()=>a.texturesReady())):(A.init(),queueMicrotask(ee),queueMicrotask(Te));let M=n,P=new g6({L:u,walker:s,camera:d.camera,get canSave(){return c?c.allowSave:rf(M)},get onReport(){return c?.report},loadFull:async e=>await w(`full`)(e)??w(`tex`)(e),lookup:e=>A.lookup(e),neighbour:(e,t)=>C6(u,A.works,e,t),hold:e=>{A.held=e},toast:Q});p.push(()=>P.dispose()),A.onArtTap=e=>P.tap(e),y.onDrag=(e,t)=>{if(A.modal)return;if(g.active){P.front.drag(e,0),g.nudge(My(e,0).dYaw);return}P.front.drag(e,t);let{dYaw:n,dPitch:r}=My(e,t),i=Jv(d.view,n,r);d.view.yaw=i.yaw,d.view.pitch=i.pitch},y.onDragStart=(e,t)=>A.dragStart(e,t),y.onDragMove=e=>A.dragMove(e),y.onDragEnd=()=>A.dragEnd(),y.onTouchStart=()=>{A.modal||(P.front.gestureStart(),s.moving&&s.stop())},y.onTap=(e,t)=>{if(A.modal)return;let n=Oe.mode===`view`&&P.front.id!==null?w6(t):0;if(!(n!==0&&P.step(n))){if(A.onTap(e),e?.kind===`floor`)P.front.clear(),s.walkTo(e.point);else if(e?.kind===`wall`&&Oe.mode===`view`){let t=P.front.id===null?void 0:A.lookup(P.front.id),n=u.walls.find(t=>t.id===e.wallId);if(t&&n){let r=qp(n,e.u,0),i=d.view.yaw,a=(r.x-d.view.pos.x)*Math.cos(i)-(r.z-d.view.pos.z)*Math.sin(i);if(!(t.placement.wallId===e.wallId&&Math.abs(e.u-t.placement.u)<t.placement.width/2)&&P.step(a>0?1:-1))return}let r=u.walls.find(t=>t.id===e.wallId),i=r&&Ay(u,r,e.u,d.view.pos);i&&(P.front.clear(),s.walkTo(i,my))}}};let F=null;y.onPinchStart=(e,t)=>{F=null,A.modal||(s.stop(),_=null,F={hit:e,fingers:t,intent:`none`,start:{...d.view.pos},yaw:d.view.yaw,lastRatio:1})},y.onPinch=e=>{let t=F;if(t){if(t.lastRatio=e,t.intent===`open-viewer`)P.pinchBy(e);else if(!A.modal){if(t.intent===`none`){let n=Ov(t.hit,t.fingers,Oe.mode===`edit`?A.selection:null),r=Av({mode:Oe.mode,ratio:e,target:n?`art`:`other`,isFront:n!==null&&P.front.id===n,isSelected:n!==null&&A.selection===n,nearerThanStand:n!==null&&P.front.id!==n&&P.nearerThanStand(n,d.view)});if(r===`none`)return;if(r===`approach`&&n){t.intent=r,P.tap(n);return}if(r===`open-viewer`&&n){t.intent=r,P.openByPinch(n,e);return}if(r===`dolly`&&(t.intent=r,t.yaw=d.view.yaw,g.cancelAlign()),r===`resize`&&A.pinchResizeStart()&&(t.intent=r),t.intent===`none`)return}t.intent===`dolly`?_=Pv(u,t.start,t.yaw,e):t.intent===`resize`&&A.pinchResize(e)}}},y.onPinchEnd=()=>{let e=F;F=null,_=null,e?.intent===`open-viewer`?P.pinchDone():e?.intent===`resize`?A.pinchResizeEnd():e?.intent===`dolly`&&e.lastRatio>1&&Oe.mode===`view`&&U_(`wb.hint.fastwalk`,2)&&Q(`壁をタップすると、早めに進めます`)};let te=e=>{if(e.preventDefault(),A.modal||F)return;let t=e.deltaMode===1?.15:e.ctrlKey?.04:.004,n=Math.max(-6,Math.min(6,-e.deltaY*t));if(n===0)return;s.stop(),g.cancelAlign();let r=_??d.view.pos,i=d.view.yaw;_=cv(u,d.view.pos,{x:r.x-Math.sin(i)*n,z:r.z-Math.cos(i)*n})};e.addEventListener(`wheel`,te,{passive:!1}),p.push(()=>{e.removeEventListener(`wheel`,te)}),d.onFrame(e=>{if(s.update(e),g.update(e),A.flushPinch(),_){if(A.modal||s.moving)_=null;else{let t=d.view.pos,n=Fv(t,_,Ev*e);(n.x!==t.x||n.z!==t.z)&&(d.view.pos=n,P.front.clear()),n.x===_.x&&n.z===_.z&&(_=null)}}let t=A.modal;t!==v&&P.front.reanchor(),v=t,g.active&&!g.aligning&&!t&&P.front.look(d.view.yaw,d.view.pitch)});let ne=X(`div`,`visit-chrome`),re=Z(`chip home`,`⌂`,i);re.setAttribute(`aria-label`,`ホームへ`);let ie=X(`div`,`seg`);ie.setAttribute(`role`,`group`);let ae={view:Z(`seg-item`,`鑑賞`,()=>ke(`view`)),edit:Z(`seg-item`,`飾る`,()=>ke(`edit`))};ie.append(ae.view,ae.edit);let oe={swipe:Z(`seg-item`,`スワイプ`,()=>me(!1)),gyro:Z(`seg-item`,`かざす`,()=>me(!0))},se=X(`div`,`seg look`);se.setAttribute(`role`,`group`),se.setAttribute(`aria-label`,`見回し方`),se.append(oe.swipe,oe.gyro),H6()===`gyro`&&(oe.gyro.classList.add(`last`),oe.gyro.setAttribute(`aria-label`,`かざす（前回の選択）`));let I={},ce=X(`div`,`seg comfort`);ce.setAttribute(`role`,`group`),ce.setAttribute(`aria-label`,`かざす感度`);let le=X(`div`,`comfort-row`);le.hidden=!0,le.append(X(`span`,`comfort-label`,`感度`),ce);for(let e of[`calm`,`normal`,`brisk`])I[e]=Z(`seg-item`,Fy[e],()=>de(e)),ce.appendChild(I[e]);function ue(){for(let e of Object.keys(I))I[e].setAttribute(`aria-pressed`,String(h===e))}function de(e){h=e,g.setComfort(Py[e]),zy(e),ue()}function fe(){oe.swipe.setAttribute(`aria-pressed`,String(!g.active)),oe.gyro.setAttribute(`aria-pressed`,String(g.active)),le.hidden=!g.active}ue();let pe=!1,L=!1;function me(e){pe=e,e?g.active||L||(L=!0,Ky().then(e=>{L=!1,!f&&pe&&(e===`granted`?(g.start(),s.alignLook=e=>g.alignTo(e),U6(`gyro`),fe()):(pe=!1,Q(e===`denied`?`センサーの使用が許可されませんでした。スワイプで見回せます`:`この端末では“かざす”が使えません`),g.stop(),s.alignLook=null,fe()))})):(g.stop(),s.alignLook=null,U6(`swipe`),fe())}fe();let he=X(`div`,`visit-bar`),ge=X(`span`,`visit-name`,n.name);O=e=>{ge.textContent=e},c?he.append(re,ge,se):he.append(re,ge,ie,se);let _e=Z(`chip interior`,`内装`,()=>A.openInterior());_e.setAttribute(`aria-label`,`内装を選ぶ`);let ye=X(`div`,`visit-row2`);if(c){C=U3({initial:c.likes,remoteId:``,toast:Q,save:()=>{},api:{likeMuseum:()=>c.like(),unlikeMuseum:()=>c.unlike()}}),ye.appendChild(C.el);let e=C;p.push(()=>e.dispose())}else if(x&&n.remote){let e=n.remote.id;C=U3({initial:th(n.remote),api:Qf(),remoteId:e,toast:Q,onStarted:()=>ah(n.id),onFinished:()=>oh(n.id),save:e=>{Ee(n.id,t=>t.remote?.state===`live`?{...t,remote:nh(t.remote,e)}:null,!1).catch(()=>{})}}),C.setDisabled(S),ye.appendChild(C.el);let t=C;p.push(()=>t.dispose())}let be=X(`span`,`public-badge`,`全体公開中`);be.hidden=!0,ye.append(_e,be,le);let R=X(`div`,`hang-cue`,`＋ 壁をタップして飾る`);R.setAttribute(`aria-hidden`,`true`),R.hidden=!0;let xe=X(`div`,`visit-status`,`オフライン：変更は後で送られます`);xe.setAttribute(`role`,`status`),xe.hidden=!0;let Se=[[-1,`prev`,`‹`,`左の作品へ`],[1,`next`,`›`,`右の作品へ`]].map(([e,t,n,r])=>{let i=Z(`chip front-nav ${t}`,n,()=>{A.modal||P.step(e)});return i.setAttribute(`aria-label`,r),i.hidden=!0,i});ne.append(he,ye,xe,R,...Se),t.appendChild(ne),p.push(()=>ne.remove());let B=h3(),Ce=!1,V=()=>{},H=async()=>{try{let[e,t]=await Promise.all([z(n.id),Ih(n.id)]);if(f)return;k=y3(e,new Set(t.flatMap(e=>e.op.kind===`put`?[e.op.placement.id]:[]))),e&&V(e)}catch{}},we=e=>{if(f)return;if(e.lost){i(),Q(eg);return}let t=B.next(e);xe.hidden=!t.offline,t.toast&&Q(t.toast),e.error?.code===`unauthorized`&&(S=!0,C?.setDisabled(!0)),e.likes&&C?.fromServer(e.likes,e.likeEpoch??0),e.error?.code===`unauthorized`&&!Ce&&(Ce=!0,Q(e.error.message)),H(),A.applyRemote().then(()=>{!e.error&&!f&&T.retryMissing()})};function Te(){if(!x||D||f)return;let e=d3(n.id,{},{sync:async e=>{let t=C?.epoch()??0;return{...await pg(e),likeEpoch:t}}});D=e,e.onUpdate=we,p.push(()=>{e.stop()}),o instanceof Promise?o.then(e=>we(e)).catch(()=>{}):o&&o.notes.length>0&&we(o),e.start()}let De=[],Oe={mode:r===`edit`&&!l(n)?`view`:r,onModeChange(e){De.push(e)},toast:Q};function ke(e){if(!(Oe.mode===e||e===`edit`&&!l(M))){Oe.mode=e,Ae(),P.front.clear(),e===`edit`?ee():A.deselect();for(let t of De)t(e)}}function Ae(){for(let e of Object.keys(ae))ae[e].setAttribute(`aria-pressed`,String(Oe.mode===e));let e=l(M);ae.edit.hidden=!e,_e.hidden=Oe.mode!==`edit`||!e,be.hidden=Oe.mode!==`edit`||!e||!ef(M)}return V=e=>{M=e,!l(M)&&Oe.mode===`edit`&&ke(`view`),Ae()},Ae(),d.onFrame(()=>{let e=Qy({mode:Oe.mode,placements:A.placementCount,overlayOpen:A.modal});R.hidden===e&&(R.hidden=!e);let t=Oe.mode===`view`&&!A.modal&&A.placementCount>1&&P.canStep;for(let e of Se)e.hidden===t&&(e.hidden=!t)}),{ui:Oe,dispose(){De.length=0,m()}}}catch(e){throw m(),e}}var G6=`この美術館は関係者限定です`,K6=`この美術館は、お使いの版のアプリでは開けません。アプリを新しくしてからお試しください。`;function q6(e,t){let n=Wm({id:``,...t.museum,cover:[],visibility:`public`,curatorsCanEdit:!0,settingsSeq:0,membersSeq:0});if(!n)throw new $(`unsupported`,K6,0);let r=ut(n.layoutId),i=(Array.isArray(t.placements)?t.placements:[]).flatMap(e=>{let t=Hm(e,r);if(!t)return[];let{id:n,imageId:i,wallId:a,u:o,v:s,width:c,frame:l,title:u,caption:d}=t;return[{id:n,imageId:i,wallId:a,u:o,v:s,width:c,frame:l,title:u,caption:d}]});return{id:`public:${e}`,name:n.name,layoutId:n.layoutId,createdAt:0,updatedAt:0,schema:1,placements:i,theme:n.theme,sign:n.sign,...n.signPos?{signPos:n.signPos}:{},visibility:`public`,allowSave:n.allowSave}}function J6(e,t,n){return{loadImage:async(n,r)=>{try{return await e.publicImageBlob(t,n,r)}catch{return}},likes:{likes:typeof n.likes==`number`&&Number.isInteger(n.likes)&&n.likes>=0?n.likes:0,liked:n.liked===!0},like:()=>e.likePublic(t),unlike:()=>e.unlikePublic(t),allowSave:n.museum.allowSave!==!1,images:Xm(n.images)}}function Y6(e,t,n,r={save:e=>i0(e),remove:e=>a0(e)},i=()=>Date.now()){let a=a=>r.save(o0(t,n,e.images,a,i()));return e.likes.liked?a(e.likes.likes):r.remove(t),{...e,like:async()=>{let t=await e.like();return t.liked&&a(t.likes),t},unlike:async()=>{let n=await e.unlike();return n.liked||r.remove(t),n}}}function X6(e,t){let n=t,r=!1;return async t=>{if(!(t||r||e.now()-n<6e4)){r=!0,n=e.now();try{await e.read()}catch(t){t instanceof $&&t.code===`not_found`&&e.onPrivate()}finally{r=!1}}}}function Z6(e,t,n,r,i){let a=!0,o=null,s=null,c=null,l=null,u=()=>{c?.remove(),c=null},d=(t,i,a=!1)=>{u();let o=X(`main`,`screen themed join-screen`),s=X(`div`,`page-body`),l=X(`section`,`set-card join-card public-gate`),d=X(`p`,`set-alert join-bad`,t);d.setAttribute(`role`,`alert`),l.append(d),i&&l.append(Z(`btn primary join-retry public-gate-retry`,`もう一度試す`,()=>void f())),a&&r&&r0(r)&&l.append(Z(`btn public-gate-forget`,`♡した展示室から外す`,()=>{a0(r),n({name:`home`},!0)})),l.append(Z(i?`btn join-home public-gate-home`:`btn primary join-home public-gate-home`,`ホームへ`,()=>n({name:`home`},!0))),s.append(l),o.append(Fd(`鑑賞`,()=>n({name:`home`})),s),e.appendChild(o),c=o};async function f(){if(u(),!r){d(G6,!1);return}s?.remove();let c=L6(e);s=c;let l,f;try{let e=Qf(),t=await e.publicMuseum(r);if(l=q6(r,t),f=Y6(J6(e,r,t),r,l),_e!==null){let e=bf({base:_e});f.report=()=>N0(t=>e.reportPublic(r,t))}}catch(e){if(!a)return;c.remove(),s=null,e instanceof $&&(e.code===`not_found`||e.code===`invalid`)?d(G6,!1,!0):e instanceof $&&e.code===`offline`?d(lf,!0):d(hf(e),!0);return}if(!a)c.remove();else{c.setWall(bt(gt(l).wall).wall),i.onVisit(!0);try{o=W6(t(),e,l,`view`,()=>n({name:`home`}),c,void 0,{visitor:f}).dispose}catch{c.remove(),s=null,i.onVisit(!1),n({name:`home`},!0),Q(`この端末では美術館を表示できませんでした`);return}p(r)}}function p(e){if(l?.(),l=null,_e===null)return;let t=yf({base:_e,key:()=>Promise.reject(new $(`offline`,lf,0))}),n=X6({now:()=>Date.now(),read:()=>t.publicMuseum(e),onPrivate:m},Date.now()),r=()=>{n(document.hidden)};document.addEventListener(`visibilitychange`,r),l=()=>document.removeEventListener(`visibilitychange`,r)}function m(){a&&o&&(l?.(),l=null,o(),o=null,s?.remove(),s=null,i.onVisit(!1),d(G6,!1))}return f(),()=>{a=!1,l?.(),l=null,o?.(),o=null,s?.remove(),s=null,u()}}function Q6(e){let t=!1,n=!1,r=null,i,a=()=>{clearTimeout(i),t&&e.unmount(),t=!1,n=!1,r=null};return{leave(){return n&&a(),r||=(t=!0,e.mount(),e.setOn(!0),new Promise(e=>{i=setTimeout(e,200)}))},settle(){t&&!n&&(n=!0,e.setOn(!1),clearTimeout(i),i=setTimeout(a,200))},release:a}}var $6=/^[A-Za-z0-9_-]{22}$/;function eb(e,t=ve){let n=e.replace(/^#/,``);if(n===`/new`)return{name:`create`};if(n===`/library`)return{name:`library`};if(n===`/terms`)return{name:`terms`};if(n===`/privacy`)return{name:`privacy`};if(n===`/settings`&&t)return{name:`settings`};if(t){if(n===`/admin`)return{name:`admin`};let e=/^\/join(?:\/(.*))?$/.exec(n);if(e)return $6.test(e[1]??``)?{name:`join`,invite:e[1]}:{name:`join`};let t=/^\/s(?:\/(.*))?$/.exec(n);if(t)return $6.test(t[1]??``)?{name:`public`,token:t[1]}:{name:`public`};let r=/^\/crew\/([^/?]+)$/.exec(n);if(r)try{return{name:`crew`,museumId:decodeURIComponent(r[1])}}catch{return{name:`home`}}}let r=/^\/m\/([^/?]+)$/.exec(n);if(r){let e;try{e=decodeURIComponent(r[1])}catch{return{name:`home`}}return{name:`visit`,museumId:e,mode:`view`}}return{name:`home`}}function tb(e){switch(e.name){case`home`:return`#/`;case`create`:return`#/new`;case`library`:return`#/library`;case`settings`:return`#/settings`;case`terms`:return`#/terms`;case`privacy`:return`#/privacy`;case`admin`:return`#/admin`;case`join`:return`#/join`;case`public`:return e.token?`#/s/${e.token}`:`#/s`;case`crew`:return`#/crew/${encodeURIComponent(e.museumId)}`;case`visit`:return`#/m/${encodeURIComponent(e.museumId)}`}}function nb(e){return e.name===`join`?{screen:{name:`join`},invite:e.invite}:{screen:e,invite:void 0}}function rb(e,t=ve){return nb(eb(e,t))}var ib=2500,ab=()=>document.getElementById(`scene`),ob=Id();ab().style.display=`none`;var sb=null,cb=0,lb=!1,ub=Q6({mount(){let e=X(`div`,`leave-fade`);ob.appendChild(e),e.offsetWidth},setOn:e=>ob.querySelector(`:scope > .leave-fade`)?.classList.toggle(`on`,e),unmount:()=>ob.querySelector(`:scope > .leave-fade`)?.remove()}),db=null;function fb(e,t=!1){let n=tb(e);t?history.replaceState(e,``,n):history.pushState(e,``,n),pb(e)}async function pb(e){let t=++cb,n=!1;if(lb&&e.name!==`visit`&&e.name!==`public`){if(await ub.leave(),t!==cb)return;n=!0}switch(sb?.(),sb=null,db?.(),db=null,n||ub.release(),e.name,lb=e.name===`visit`,document.body.classList.toggle(`in-visit`,e.name===`visit`),e.name===`visit`&&(db=Bd()),e.name){case`home`:sb=u0(ob,fb);break;case`create`:sb=g0(ob,fb);break;case`library`:sb=v0(ob,fb);break;case`settings`:sb=E0(ob,fb);break;case`terms`:sb=f1(ob,fb);break;case`privacy`:sb=p1(ob,fb);break;case`admin`:sb=H0(ob,fb);break;case`join`:sb=J0(ob,fb);break;case`public`:sb=Z6(ob,ab,fb,e.token,{onVisit:e=>{lb=e,document.body.classList.toggle(`in-visit`,e),db?.(),db=e?Bd():null}});break;case`crew`:sb=H1(ob,fb,e.museumId);break;case`visit`:{let n=L6(ob);sb=()=>n.remove();let r,i=!1;try{r=await z(e.museumId)}catch{r=void 0,i=!0}if(t!==cb)return;if(!r){n.remove(),lb=!1,fb({name:`home`},!0),Q(i?ke:Ae);return}let a;if(ve&&r.remote?.state===`live`){let i=pg(r.id),o=0,s=await Promise.race([i,new Promise(e=>{o=window.setTimeout(()=>e(null),ib)})]).catch(()=>null);if(window.clearTimeout(o),t!==cb)return;if(s?.lost){n.remove(),lb=!1,fb({name:`home`},!0),Q(s.notes[0]??`この展示室の学芸員ではなくなったか、展示室がなくなりました`);return}if(s){a=s;try{r=await z(e.museumId)??r}catch{}if(t!==cb)return}else a=i}n.setWall(bt(gt(r).wall).wall);try{sb=W6(ab(),ob,r,e.mode,()=>fb({name:`home`}),n,a).dispose}catch{n.remove(),lb=!1,fb({name:`home`},!0),Q(`この端末では美術館を表示できませんでした`)}break}}n&&ub.settle()}function mb(){let{screen:e,invite:t}=rb(location.hash);return K0(t),(t!==void 0||e.name===`join`)&&history.replaceState(e,``,tb(e)),e}var hb=!1;window.addEventListener(`popstate`,e=>{hb&&pb(e.state??mb())});var{screen:gb,invite:_b}=rb(location.hash);K0(_b),history.replaceState(gb,``,tb(gb));async function vb(){try{await L()}catch(e){let t=je(e);if(t){let e=X(`main`,`screen blocked-card`);e.style.cssText=`position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;text-align:center;background:var(--bg, #f6efe2);z-index:50`,e.append(X(`p`,`lead`,t.text),Z(`btn primary blocked-retry`,t.button,()=>{t.reload?location.reload():(e.remove(),vb())})),ob.appendChild(e);return}}hb=!0,pb(gb)}vb();