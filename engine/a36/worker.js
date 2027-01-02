/*! @banou/ponyfill
MIT License

Copyright (c) 2026 Banou

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
var e=/* @__PURE__ */ new WeakMap,t=e=>{navigator.userAgent.includes(`Firefox/`)?e.submit([]):e.onSubmittedWorkDone().catch(()=>{})},n=(n,r)=>{let i=e.get(n)??{open:0};e.set(n,i),clearTimeout(i.timer),i.open++;let a=performance.now(),o=()=>{t(n),i.timer=setTimeout(o,Math.max(1,(performance.now()-a)/10))};return i.timer=setTimeout(o,1),r.finally(()=>{--i.open===0&&clearTimeout(i.timer)})},r=(e,t,r,i,a)=>n(t,e.mapAsync(r,i,a)),i=e=>n(e,e.onSubmittedWorkDone()),a,o=(e,t)=>{let n=e.power===`low-power`?`low-power`:`default`,r=e.displayPower==="default"?`default`:n;a={on:e.on===!0,power:n,displayPower:r,post:t,stage:0,submit:0,notes:/* @__PURE__ */ new Map}},s=()=>a?.on===!0,c=(e=`scan`)=>(e===`display`?a?.displayPower:a?.power)??`default`,l=e=>Array.from(new Uint8Array(e),e=>e.toString(16).padStart(2,`0`)).join(``),u=e=>{let t=e.buffer instanceof ArrayBuffer?e:e.slice();return crypto.subtle.digest(`SHA-256`,t).then(l)},d=e=>{let t=e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength),n=2654435769^t.length,r=2246822507^t.length;for(let e=0;e<t.length;e++)n=Math.imul(n^t[e],16777619),r=Math.imul(r^t[e],1540483477),r^=r>>>15;return n=Math.imul(n^n>>>16,2246822507)^Math.imul(r,3266489909),r=Math.imul(r^r>>>13,3266489909)^n,(n>>>0).toString(16).padStart(8,`0`)+(r>>>0).toString(16).padStart(8,`0`)},f=e=>Object.prototype.toString.call(e).slice(8,-1),p=e=>{let t=/* @__PURE__ */ new Set,n=e=>Object.is(e,-0)?`{"$n":"-0"}`:Number.isFinite(e)?JSON.stringify(e):`{"$n":"${String(e)}"}`,r=e=>{if(e===null)return`null`;if(e===void 0)return`{"$undefined":true}`;if(typeof e==`number`)return n(e);if(typeof e==`string`||typeof e==`boolean`)return JSON.stringify(e);if(typeof e==`bigint`)return`{"$bigint":"${e}"}`;if(typeof e!=`object`)throw TypeError(`a ${typeof e} has no canonical text`);let i=f(e);if(i.startsWith(`GPU`))return`{"$gpu":${JSON.stringify(i)}}`;if(e instanceof ArrayBuffer)return`{"$ArrayBuffer":{"n":${e.byteLength},"h64":"${d(e)}"}}`;if(ArrayBuffer.isView(e)){if(e instanceof DataView)return`{"$DataView":{"n":${e.byteLength},"h64":"${d(e)}"}}`;let t=e;return`{"$${i}":${t.length>64?`{"n":${t.length},"h64":"${d(e)}"}`:`[${Array.from(t,e=>r(e)).join(`,`)}]`}}`}if(t.has(e))throw TypeError(`a cycle has no canonical text`);t.add(e);try{if(Array.isArray(e))return`[${e.map(e=>r(e)).join(`,`)}]`;if(e instanceof Map)return`{"$Map":[${[...e].map(([e,t])=>[r(e),r(t)]).sort((e,t)=>e[0]<t[0]?-1:+(e[0]>t[0])).map(([e,t])=>`[${e},${t}]`).join(`,`)}]}`;if(e instanceof Set)return`{"$Set":[${[...e].map(e=>r(e)).sort().join(`,`)}]}`;let t=Object.keys(e).sort();for(let e of t)if(e.startsWith(`$`))throw TypeError(`the key ${e} could be read as a mark of the canonical text`);return`{${t.map(t=>`${JSON.stringify(t)}:${r(e[t])}`).join(`,`)}}`}finally{t.delete(e)}};return r(e)},m=(e,t)=>{let n=a;if(!n?.on)return;let r=++n.stage,i;try{i=p(t)}catch(e){i=`{"$error":${JSON.stringify(String(e))}}`}let o=performance.now();u(new TextEncoder().encode(i)).then(e=>e,e=>`unhashed: ${String(e)}`).then(t=>n.post({type:`diagnostic-stage`,seq:r,stage:e,hash:t,text:i,at:o}))},h=()=>{a?.notes.clear()},g=async(e,t,n)=>{let i=[];for(let a of t){let t=n??a.size,o=e.createBuffer({size:t,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),s=e.createCommandEncoder();s.copyBufferToBuffer(a,0,o,0,t),e.queue.submit([s.finish()]),await r(o,e.queue,GPUMapMode.READ),i.push(o.getMappedRange().slice(0)),o.unmap(),o.destroy()}return i},_=async(e,t)=>{let n=[];for(let r of t)n.push(await u(new Uint8Array((await g(e,[r]))[0])));return n},v=`data:application/wasm;base64,AGFzbQEAAAABBwFgAn9/AX8DAgEABQUBAQGAIAcRAgZtZW1vcnkCAARzYW1lAAAKaAFmAgJ/AXsDQCACIABqIQMgBCAC/QAEACAD/QAEAP1RIAL9AAQQIAP9AAQQ/VH9UCAC/QAEICAD/QAEIP1RIAL9AAQwIAP9AAQw/VH9UP1Q/VAhBCACQcAAaiICIAFJDQALIAT9U0UL`,y=Math.fround,b=(e,t)=>{if(!Number.isInteger(t)||t<0)throw RangeError(`a whole power is asked, not ${t}`);let n=1;for(let r=0;r<t;r++)n*=e;return n},x=1920,S=1080,C=x*S,w=x/2*(S/2),T=.001,E=.005,D=[1,2,4,8],O=(e,t)=>{let n=y(e*2/(t-1)-1);return Math.min(t-1,Math.max(y(y(y(n+1)/2)*(t-1)),0))},k=(e,t)=>y(e/t),A=e=>{let t=[...e].sort((e,t)=>e-t),n=t.length>>1;return t.length%2?t[n]:(t[n-1]+t[n])/2},j=e=>{let t=Math.round(e);return t-e===.5&&t%2!=0?t-1:t},M=(e,t=12)=>{let n=Math.max(e-3,0),r=n/(t-1),i=[...new Set(Array.from({length:t},(e,i)=>j(i===t-1?n:i*r)))];return{starts:i,picks:[...new Set(i.flatMap(e=>[e,e+1]).filter(t=>t<e-1))].sort((e,t)=>e-t)}},N=e=>Math.max(...D.filter(t=>t===1||Math.trunc((e-1)/t)>=24)),P=65283,F=[.299,.587,.114],I=[.2126,.7152,.0722],L=(e,t)=>(e===`I420`||e===`I420A`||e===`I422`||e===`I444`)&&t===`bt709`?I:F,R=Float32Array.from({length:256},(e,t)=>y(t/255)),z,B=()=>z??=Float32Array.from({length:65536},(e,t)=>t*y(1/65535)),V=e=>{if(e.length!==65536)return 0;let t=y(1/65535);for(let n=0;n<e.length;n++)if(!Object.is(e[n],y(n*t)))return 0;return t},H=y(P/65535),U=(e,t=!1)=>t?new Float32Array([...I.map(e=>y(e)*y(1/65535)),1,0,1,0,0]):new Float32Array([...e,H,0,0,0,0]),W=x*S*4,G=({row:e,offsets:t})=>{let[n,r,i]=e,a=[[n,r,i],[-n/(2*(1-i)),-r/(2*(1-i)),(1-i)/(2*(1-i))],[(1-n)/(2*(1-n)),-r/(2*(1-n)),-i/(2*(1-n))]],o=[[1,0,1.5748],[1,-.13397432/.7152,-.33480248/.7152],[1,1.8556,0]],s=((e,t)=>e.map(e=>t[0].map((n,r)=>e.reduce((e,n,i)=>e+n*t[i][r],0))))(o,a),c=[t[0]/219,t[1]/224,t[2]/224],l=o.map(e=>e.reduce((e,t,n)=>e+t*c[n],0));return{m:s.map(e=>e.map(y)),o:l.map(y)}},K={width:x,height:S},q=({width:e,height:t},n=8)=>{let r=Math.ceil(e/2),i=Math.ceil(t/2),a=e*t,o=a+r*i,s=(o+r*i)*(n===10?2:1);if(!Number.isInteger(e)||!Number.isInteger(t)||e<1||t<1||e>65535||t>65535||s>134217728)throw Error(`Invalid video dimensions or decoded picture exceeds the 128 MiB upload limit.`);return{stride:r,rows:i,u:a,v:o,bytes:s}},J=e=>({width:e.codedWidth??1920,height:e.codedHeight??1080}),Y=(e,t,n)=>{let r=Math.max(e,Math.round(t*n)),i=Math.max(t,Math.round(e/n));if(!(r<=65535&&i<=65535&&n>0))throw Error(`Invalid video display dimensions.`);return r===e&&i===t?{}:{displayAspectWidth:r,displayAspectHeight:i}},X=e=>{let t=J(e),n=e.displayAspectWidth??t.width,r=e.displayAspectHeight??t.height,i=n*r,a=Math.min(8192/Math.max(n,r),i<=8388608?1:Math.sqrt(8294400/i));return{width:Math.max(1,Math.floor(n*a)),height:Math.max(1,Math.floor(r*a))}},Z=e=>Math.ceil(e/32)*32,ee=e=>({width:Math.ceil(e.width/2),height:Math.ceil(e.height/2)}),te=e=>e.width*e.height>x*S,ne=(e,t=K)=>e.width<=t.width&&e.height<=t.height&&(2*e.width<=t.width||2*e.height<=t.height),re=()=>({decode:0,copy:0,check:0,luma:0,wall:0,frames:0,reads:0}),ie={format:`RGBA`,colorSpace:`srgb`},ae=q(K).bytes,oe,se=(e=ae,t=!1)=>{if(!(oe===null||!Number.isInteger(e)||e<1||e>134217728))try{if(!oe){let e=Uint8Array.from(atob(v.split(`,`)[1]),e=>e.charCodeAt(0));oe=new WebAssembly.Module(e)}let{memory:n,same:r}=new WebAssembly.Instance(oe).exports,i=Math.ceil(e/64)*64,a=t?Math.min(i,1048576):i,o=Math.ceil((a+i)/65536);o>1&&n.grow(o-1);let s=new Uint8Array(n.buffer,0,Math.min(a,e));return{first:s,second:new Uint8Array(n.buffer,a,e),matches:t=>{if(t.byteLength!==e)return!1;if(a===i)return t!==s&&s.set(t),r(a,i)===1;for(let n=0;n<e;n+=a){let e=t.subarray(n,n+a);s.set(e);let o=Math.min(a,i-n);if(e.length<o&&s.fill(0,e.length,o),!r(a+n,o))return!1}return!0}}}catch{oe=null;return}},ce=e=>e===`bt709`||e===`smpte170m`||e===`bt470bg`,le=e=>{let{width:t,height:n}=J(e),{u:r,v:i,stride:a,bytes:o}=q({width:t,height:n}),s=[{offset:0,stride:t},{offset:r,stride:a},{offset:i,stride:a}];return{bytes:o,copy:async(r,i)=>{let{matrix:a,fullRange:o,transfer:c,primaries:l}=r.colorSpace;if(r.format!==`I420`||!ce(a)||o!==!1||c!=null&&!ce(c)||l!=null&&!ce(l)||r.visibleRect?.width!==t||r.visibleRect.height!==n||(r.displayWidth!==t||r.displayHeight!==n)&&(!e.displayAspectWidth||!e.displayAspectHeight||Math.abs(r.displayWidth-r.displayHeight*e.displayAspectWidth/e.displayAspectHeight)>1))throw Error(`Expected limited range SDR I420 matching the video dimensions.`);let u=await r.copyTo(i,{layout:s});if(u.length!==3||s.some((e,t)=>u[t]?.offset!==e.offset||u[t]?.stride!==e.stride))throw Error(`unexpected I420 layout`);return u}}},ue=(e,t)=>{if(e.byteLength!==t.byteLength)return!1;let n=new Uint32Array(e.buffer,e.byteOffset,Math.floor(e.byteLength/4)),r=n.length,i=new Uint32Array(t.buffer,t.byteOffset,r);for(let e=0;e<r;e++)if(n[e]!==i[e])return!1;for(let n=r*4;n<e.byteLength;n++)if(e[n]!==t[n])return!1;return!0},de=8,fe=-1,pe=e=>t=>new Promise((n,r)=>{let i=()=>r(e.reason);e.aborted?i():e.addEventListener(`abort`,i,{once:!0}),t.then(n,r).then(()=>e.removeEventListener(`abort`,i))}),me=()=>{let e=new AbortController,{signal:t}=e,n=/* @__PURE__ */ new Set;return{signal:t,untilClosed:e=>new Promise((r,i)=>{t.aborted?i(t.reason):n.add(i);let a=e=>{n.delete(i),i(e)};try{e.then(e=>{n.delete(i),r(e)},a)}catch(e){a(e)}}),abort:()=>{e.abort();for(let e of n)e(t.reason);n.clear()}}},he=e=>{let t=new Int32Array(e.units.length).fill(-1);return e.units.forEach((n,r)=>{if(!(n.n>=0&&n.n<e.units.length&&t[n.n]===-1))throw Error(`unit ${r} shows frame ${n.n}: the frames must run over 0 .. ${e.units.length-1}, each once`);t[n.n]=r}),{keyBefore:n=>{for(let r=t[n];r>=0;r--)if(e.units[r].key&&e.units[r].n<=n)return r;throw Error(`no key frame before frame ${n}`)},unitOf:t}},ge=(e,t,n,r)=>{if(!e.stamps||!t.stamps||!Number.isInteger(n)||n<0||n>r||t.config!==e.config)throw Error(`Different packet stream.`);for(let i=n;i<r;i++)if(e.stamps[i]!==t.stamps[i-n])throw Error(`Changed decoder lookahead.`)},_e=e=>{if(!e.stamps)return;let t=/* @__PURE__ */ new Map;for(let n=0;n<e.units.length;n++){let r=e.stamps[n];if(!Number.isSafeInteger(r)||r<0||t.has(r))throw Error(`Invalid packet timestamp.`);t.set(r,e.units[n].n)}return t},ve=(e,t={},n=`rgba`)=>{let{signal:r,untilClosed:i,abort:a}=me(),o=he(e),s=_e(e),c=e=>o.keyBefore(e),l=t.check??`again`,u=t.tries??3,d=t.flushed??`refuse`,f=n===`i420`?le(e.config):void 0,p=f?.bytes??W,m=f?.copy??((e,t)=>e.copyTo(t,ie)),h=t.display||t.borrow,g=t.simd&&f&&l===`again`&&!t.observe?se(p,!h):void 0,_=g?.second??new Uint8Array(p),v=()=>{g=void 0,_=new Uint8Array(p)},y=[],b,x=()=>y.pop()??new Uint8Array(p),S=[],C=/* @__PURE__ */ new WeakSet,w=!1,T=[],E=[],D=()=>{let e=E;E=[];for(let t of e)t()},O=()=>new Promise(e=>{E.push(e)}),k=()=>{let t=new VideoDecoder({output:e=>{r.aborted||t!==A?e.close():(w&&C.add(e),S.push(e)),D()},error:e=>{t===A&&T.push(`${e.name}: ${e.message}`),D()}});try{return t.addEventListener(`dequeue`,D),t.configure(e.config),t}catch(e){throw t.state!==`closed`&&t.close(),e}},A=k(),j=0,M=-1,N=!0,P=!1,F=!1,R=()=>{for(let e of S.splice(0))e.close();(P||A.state!==`configured`)&&(A.state!==`closed`&&A.close(),A=k()),T.length=0,P=!1,j=0,M=-1,N=!0},z=(t,n)=>{if(r.throwIfAborted(),b&&n)throw Error(`The verified first picture left the window.`);ge(e,t,n,j),o=he(t),s=_e(t),e=t,j-=n,M-=n},B=()=>!r.aborted&&!T.length&&A.state===`configured`,V=async()=>{for(;B()&&!S.length&&A.decodeQueueSize>0;)await O();B()&&!S.length&&await i(new Promise(e=>setTimeout(e,0)))},H=async(n,a,u,p,E,D,k=!1)=>{let z=new Set(n),H=c(n[0]);r.throwIfAborted(),(a||N||n[0]<=M||j<H)&&(R(),j=e.units[H].n===n[0]&&n[0]>0?c(n[0]-1):H,F=e.units[j].n===n[0]);let U,W=0,G=async(e=!0)=>{if(!U)return;let a=U;U=void 0;let o=e&&(!t.ordered||a.n===n[W]),s;try{if(l===`again`&&o){let e=t.gate?.();e&&await i(e);let n=performance.now();try{await i(m(a.frame,_)),o=g?g.matches(a.data):ue(a.data,_),s=_,D.check+=performance.now()-n}catch{g&&!r.aborted&&v(),o=!1}}}finally{a.frame.close()}r.throwIfAborted();let c=t.observe?.(a.n,a.data,a.row,o,s);c&&await i(c),r.throwIfAborted(),o?(g&&!a.borrowed&&(a.verified=s),await i(p(a)),W++):E(a.n),!a.borrowed&&b!==a&&y.push(a.data)},K=async e=>{let n=s&&e.timestamp!==fe?s.get(e.timestamp):e.timestamp;if(n===void 0)throw Error(`Unexpected decoded timestamp.`);if(M=Math.max(M,n),D.frames++,await G(),r.throwIfAborted(),!z.has(n)){(u||n===fe)&&await i(m(e,_).catch(()=>void 0));return}z.delete(n);let a=t.gate?.();a&&await i(a);let o=h?g?.first:void 0,c=o??x(),p=performance.now();try{await i(m(e,c))}catch{r.throwIfAborted(),o?v():y.push(c),E(n);return}D.copy+=performance.now()-p,D.reads++;let b={format:e.format,matrix:f?`bt709`:e.colorSpace.matrix,...f&&{native:!0}},S={frame:e,borrowed:!!o,data:c,row:f?I:L(e.format,e.colorSpace.matrix),n,kind:b};if(d===`refuse`&&C.has(e)){let e=t.observe?.(n,c,S.row,!1,void 0,!0);e&&await i(e),o||y.push(c),E(n,!0);return}U=S,l===`none`&&await G()},q=async()=>{let e=S.shift();try{await K(e)}finally{U?.frame!==e&&e.close()}},J=async()=>{if(r.throwIfAborted(),A.decodeQueueSize>=de){let e=performance.now();await O(),D.decode+=performance.now()-e;return}let t=e.units[j],n=await i(e.data(j));B()&&(F&&=(A.decode(new EncodedVideoChunk({type:`key`,timestamp:fe,data:n})),!1),A.decode(new EncodedVideoChunk({type:t.key?`key`:`delta`,timestamp:e.stamps?.[j]??t.n,data:n})),j++,P=!0,N=!1)};try{let t=Math.min(e.units.length,Math.max(...n.map(e=>o.unitOf[e]))+48);for(;z.size&&(S.length||j<t)&&B();){for(;S.length&&z.size;)await q();z.size&&j<t&&await J()}let a=async()=>{let e=performance.now();for(;B()&&A.decodeQueueSize>0;)for(await O();S.length;)await q();for(r.throwIfAborted(),w=!0,await i(A.flush().catch(e=>{T.push(`flush ${e.name}: ${e.message}`)})),w=!1,D.decode+=performance.now()-e;S.length;)await q();N=!0};if(z.size&&B()){if(k)for(;B()&&z.size&&(await V(),S.length);)await q();else await a()}if(U){let t=Math.min(e.units.length,j+48);for(;!S.length&&j<t&&B()&&!N;)await J();!S.length&&B()&&!N&&await(k?V():a()),await G(S.length>0||N&&B())}}finally{U&&=(U.frame.close(),U.borrowed||y.push(U.data),E(U.n),void 0)}B()||(N=!0);for(let e of z)E(e)};return{range:async(e,n,a,o=re())=>{if(r.throwIfAborted(),b){let o=b;if(e!==o.n||e>n)throw Error(`Unexpected start of a verified scan.`);let s=t.gate?.();s&&await i(s),r.throwIfAborted(),b=void 0,await i(a(e,o.data,o.row,o.kind,o)),r.throwIfAborted(),B()||(N=!0),e++,y.push(o.data)}let s=[],c=/* @__PURE__ */ new Set,l=Array.from({length:n-e+1},(t,n)=>e+n),d=0;for(let e=0;e<u&&l.length&&!l.some(e=>c.has(e));e++){let t=[];d++,await H(l,e>0,e>0,e=>a(e.n,e.data,e.row,e.kind,e.borrowed?void 0:e),(e,n)=>{t.push(e),n&&c.add(e)},o),r.throwIfAborted(),s.push(...t),l=t.sort((e,t)=>e-t)}return{verdict:l.length?`refused`:`frames`,rejected:s,failed:l,passes:d,flushed:[...c].sort((e,t)=>e-t)}},close:()=>{if(!r.aborted){b=void 0,a(),D();for(let e of S.splice(0))e.close();A.state!==`closed`&&A.close()}},untilClosed:i,slide:z,probe:async(e,n)=>{if(r.throwIfAborted(),P||b)throw Error(`Cannot probe an active decoder.`);return await H([e],!1,!1,async e=>{b=e},()=>{},re(),n?.prefix),r.throwIfAborted(),!b||n?.prefix&&(!B()||!S.length||s?.get(S[0].timestamp)!==e+1)?!1:(n&&(t={...t,gate:n.gate},n.simd&&(g=se(p,!0),_=g?.second??_)),!0)},covered:(t,n)=>{let r=e.units.length-48;if(j>r||t<0||n<t||n>=o.unitOf.length)return!1;for(let e=t;e<=n;e++)if(o.unitOf[e]+48>r)return!1;return!0}}},ye=(...e)=>{let{range:t,close:n,untilClosed:r,slide:i,covered:a}=ve(...e);return{range:t,close:n,untilClosed:r,slide:i,covered:a}},be=async(e,t,n,r)=>{if(n?.throwIfAborted(),!e.config.codec?.startsWith(`avc1.`)||!e.config.codedWidth||!e.config.codedHeight)return;let i=e.config.hardwareAcceleration===`prefer-software`?e.config:{...e.config,hardwareAcceleration:`prefer-software`},a={...e,config:i},o,s=()=>o?.close();try{let c=VideoDecoder.isConfigSupported(i),l=await(n?pe(n)(c):c);if(n?.throwIfAborted(),!l.supported)return;let u=ve(a,{ordered:!0},`i420`);o=u,n?.addEventListener(`abort`,s,{once:!0});let d=t===0&&e.stamps&&i===e.config?r:void 0;if(r?.prefix&&!d)return;r?.prefix||d?.configured?.();let f=await u.probe(t,d);return n?.throwIfAborted(),f?(d&&(d.keep(u),o=void 0),a):void 0}catch{n?.throwIfAborted();return}finally{n?.removeEventListener(`abort`,s),s()}},xe=[1001/24e3,1/23.976],Se=(e,t)=>t?Se(t,e%t):Math.abs(e),Ce=(e,t)=>{let n=e[0]*t[1],r=e[1]*t[0],i=Se(n,r);return[n/i,r/i]},we=e=>Ce([24,1],[e,1]),Te=we(60),Ee=(e,[,t]=Te)=>e%t===0,De=([e,t])=>[t===5&&e%2==0?2:1,t],Oe=(e=Te)=>e[1]===5&&e[0]%2==1,ke=(e,[t,n]=Te)=>e*t/n,Ae=(e,t)=>Math.min(t-1,Math.floor(e+.5)),je=(e,t,n,r)=>Array.from({length:n},(n,i)=>ke(t+i,r)-e),Me=(e,t)=>{let n=Math.min(Math.max(Math.floor(e),0),t-1),r=Math.min(Math.max(Math.floor(e)+1,0),t-1);return n===r?[n]:[n,r]},Ne=(e,t)=>Math.max(1,e)*(te(X(t.config))?5:3),Pe=268435456,Fe=480,Ie=2160,Le=[...xe,1/24],Re=(e,t,n,r=60)=>({track:e,zero:n,groups:[],pending:[],bytes:0,next:0,steps:[...Le],complete:!1,fromStart:t===0,pictureRate:r,slowUntil:{}}),ze=(e,t=e.pictureRate)=>{let n=(t===40||t===120)&&e.slowUntil[t];return n&&performance.now()<n?t===40?30:60:t},Be=(e,t,n,r)=>{let i=-1;for(let a of e){let e=Math.round((a-t)/n);if(!Number.isFinite(a)||e<=i||Math.abs(a-t-e*n)>r)return!1;i=e}return!0},Ve=e=>{let t=e.pending;if(!t.length)return;let n=t[0];n.open&&e.origin===void 0&&(t=t.filter(e=>e.time>=n.time),t.length!==e.pending.length&&(e.bytes-=e.pending.filter(e=>e.time<n.time).reduce((e,t)=>e+t.data.byteLength,0),e.fromStart=!1));let r=t.map(e=>({...e,n:0})),i=[...r].sort((e,t)=>e.time-t.time);if(!n.open&&i[0]!==r[0])throw Error(`Leading pictures at a random access point.`);let a=i.map((t,n)=>(t.n=e.next+n,t.time)),o=e.origin??a[0];e.origin===void 0&&Math.abs(o)>=.1&&(e.fromStart=!1);let s=.0011+1/e.track.timescale,c=e.steps.filter(t=>a.every((n,r)=>Number.isFinite(n)&&Math.abs(n-o-(e.next+r)*t)<=s));if(!c.length){if(n.open&&e.origin===void 0&&e.steps.some(e=>Be(a,o,e,s))){e.bytes-=t.reduce((e,t)=>e+t.data.byteLength,0),e.fromStart=!1,e.pending=[];return}throw Error(`The video does not have a continuous 24 fps timeline.`)}let l=r.reduce((e,t)=>e+t.data.byteLength,0);e.groups.push({first:e.next,last:e.next+t.length-1,samples:r,times:a,bytes:l}),e.origin=o,e.next+=t.length,e.steps=c,e.pending=[]},He=(e,t,n=!1)=>{if(e.complete)throw Error(`No more samples after end of stream.`);for(let n of t){if(n.key)Ve(e);else if(!e.pending.length){e.fromStart=!1;continue}if(e.bytes+=n.data.byteLength,e.pending.push(n),e.pending.length>Fe)throw Error(`No usable random access point in twenty seconds.`);for(;e.groups.length&&(e.bytes>268435456||e.next+e.pending.length-e.groups[0].samples[0].n>Ie);)e.bytes-=e.groups.shift().bytes;if(e.bytes>268435456)throw Error(`A single decode group exceeds the compressed video budget.`)}n&&(Ve(e),e.complete=!0);let r=e.groups[0];if(r&&r.samples[0].n>r.first){let t=r.samples[0].n;e.groups[0]={...r,first:t,times:r.times.slice(t-r.first),samples:r.samples.filter(e=>e.n>=t)}}},Ue=16777216,We=1440,Ge=(e,t)=>{if(!e.complete)return[];let n=e.groups.findIndex(e=>Math.abs(e.times[0]-t.from)<=.025);if(n<0)return[];let r=e.groups.slice(n);if(r[0].samples[0].open||e.next-r[0].first>We)return[];let i=r.at(-1).times.at(-1);return!e.steps.some(e=>Math.abs(i+e-t.to)<=.025)||r.reduce((e,t)=>e+t.bytes,0)>Ue?[]:r.flatMap(e=>e.samples)},Ke=(e,t)=>{let n=e.data,r=t.data,i=n.byteLength;if(e.time!==t.time||e.key!==t.key||!!e.open!=!!t.open||i!==r.byteLength)return!1;if(!i)return!0;let a=new DataView(n.buffer,n.byteOffset,i),o=new DataView(r.buffer,r.byteOffset,i),s=0;for(;s+4<=i;s+=4)if(a.getUint32(s)!==o.getUint32(s))return!1;for(;s<i;s++)if(n[s]!==r[s])return!1;return!0},qe=(e,t)=>{if(e.complete||!e.pending.length||!t[0]?.key||t[0].open||t.length>We||t.reduce((e,t)=>e+t.data.byteLength,0)>Ue)return!1;let n=[...e.groups.flatMap(e=>e.samples),...e.pending],r=n.findIndex(e=>e.key&&e.time===t[0].time),i=r<0?0:n.length-r;if(i>t.length)return!1;for(let e=0;e<i;e++)if(!Ke(n[r+e],t[e]))return!1;let a=i?t.slice(i-e.pending.length,i):e.pending.slice(),o={...e,groups:e.groups.slice(),pending:a};try{He(o,t.slice(i),!0)}catch{return!1}return Object.assign(e,o),!0},Je=e=>e.pending[0]?.key&&!e.pending[0].open&&e.track.config.codec.startsWith(`avc1.`)?e.pending.length:0,Ye=e=>!e.fromStart&&e.steps.length>1&&e.steps.includes(1/24),Xe=(e,t)=>{let n=e.next-1-t.last;return e.complete||n>=48?!0:Ye(e)?!1:!!e.planes||n+Je(e)>=48},Ze=(e,t)=>Xe(e,t)||!Ye(e)&&!t.samples[0].open&&t.samples[0].n===t.first&&e.next-t.first>=96,Qe=(e,t)=>{let n=Je(e);return n>0&&(e.fromStart||e.steps.length===1)&&!t.samples[0].open&&t.samples[0].n===t.first&&e.next-t.first+n>=32},$e=(e,t)=>{let{groups:n}=e,r=1,i=n.length-1;if(!n.length||!(t>=n[0].first&&t<e.next))return-1;if(t<=n[0].last)return 0;for(;r<=i;){let e=r+i>>>1,a=n[e];if(a.last<t)r=e+1;else if(a.first>t)i=e-1;else return e}return-1},et=(e,t,n=!e.planes)=>{let r=t.last;if(n){for(let n of e.groups)if(!(n.first<=r)){if(n.last-t.first>=120||!Xe(e,n))break;r=n.last}}return r},tt=(e,t,n,r=!1)=>{let i=$e(e,t);if(i<0||t>n)return;let a=n<=e.groups[i].last?i:$e(e,n);if(a<i||(e.groups[i].samples[0].n>t&&i--,i<0))return;let o=e.groups[i].first,s=a;if(r||!e.planes)for(;s+1<e.groups.length&&e.groups[s].last<n+48;)s++;let c=e.groups[i].samples.slice();for(let t=i+1;t<=s;t++)c.push(...e.groups[t].samples);let l=n+48+1-e.next,u=l>0&&!e.planes?Je(e):0;if(u&&(l<=u||r===`prefix`))for(let t of e.pending.slice(0,l))c.push({...t,n:o+c.length});else if(l>0&&e.complete&&!e.planes&&e.track.config.codec.startsWith(`avc1.`)){let e=c.findLast(e=>e.key&&!e.open);if(e){let t=Math.min(l,Math.floor(Pe/e.data.byteLength));for(let n=0;n<t;n++)c.push({...e,n:o+c.length})}}let d={config:e.track.config,planes:e.planes,depth:e.track.depth,units:c.map(e=>({n:e.n-o,key:e.key})),data:async e=>c[e].data};if(r){let t=t=>Math.round((t-e.origin)*1e6),n=t(e.groups[s].times.at(-1)),r=e.next-o;d.stamps=c.map((i,a)=>e.complete&&a>=r?n+(a-r+1):t(i.time))}return{feed:d,base:o,samples:c}},nt=(e,t)=>{let n=$e(e,t);if(n<0)return;let r=e.groups[n];return r.times[t-r.first]},rt=e=>{if(e.fromStart||e.origin===void 0)return 0;if(e.offset!==void 0)return e.offset;let t=e.origin-(e.zero??0),n=1/0,r=0;for(let i of e.steps){let e=Math.round(t/i),a=Math.abs(t-e*i);a<n&&(n=a,r=e)}if(!Number.isSafeInteger(r*10))throw Error(`Invalid source frame position.`);return e.offset=Math.max(0,r),e.offset},it=(e,t,[n,r]=Te)=>{if(t<0)return;let i=2*n,a=2*r,o=r/5,s=rt(e),c=s+e.next;if(i*t>=c*a)return;let l=Math.floor((i*t+r)/a),u=e.complete?Math.min(c-1,l):l,d=u-s,f=$e(e,d);if(f<0)return;let p=e.groups[f],m=d-p.first,h=p.times[m];if(h===void 0)return;let g=p.times[m+1]??nt(e,d+1)??h+e.steps[0];if(u===0||e.complete&&u===c-1){let s=Math.max(0,Math.ceil((a*u-r)/i)),l=Math.ceil((a*(u+1)-(e.complete&&u===c-1?0:r))/i),f=e=>e===l?g:h+(e-s)/(l-s)*(g-h);return{from:f(t),to:f(t+1),frame:d,at:f(t),until:f(t+1)+(n+o)/a*(g-h)}}let _=i*t+r-a*u,v=e=>h+(_+e)/a*(g-h),y=v(-n);return{from:_<i?h:y,to:_>=a-i?g:v(n),frame:d,at:y,until:v(i+o)}},at=(e,t,n,r,i,a,o)=>{let s=t-n;if(s<0||s>=r)return;let c=i.has(s);if(c&&!a?.has(s))return;let l=t=>it(e,t,o?.step),u=l(t);if(!u)return;let{from:d,to:f,frame:p}=u,m=!c&&(s>0?!i.has(s-1):!!o?.continuation),h=!c&&(s+1<r?!i.has(s+1):o?.continues!==void 0),g=0,_=0;for(let e of i)e<g||e>=s||(_=Math.max(_,e+1),a?.has(e)||(g=e+1));let v=l(n+g),y=_===g?v:l(n+_);if(!v||!y)return;let b=g===0?o?.continuation:void 0,x=h?s+1<r?Math.min(u.until,l(t+1)?.to??f):o.continues:f;return{from:d,to:f,frame:p,at:m?u.at:d,until:x,notBefore:b?.notBefore??v.from,sourceOnly:c,holdEnd:_===g?b?.holdEnd:y.from}},ot=(e,t,n)=>{t.nextStep=void 0,n.previousStep=void 0;let r=new Set(t.moved?.held?.map(e=>e.k));if(r.has(t.outputs-1))return;let i=at(e,t.first+t.outputs-1,t.first,t.outputs,r,t.sourceHolds,t),a=it(e,n.first,n.step);if(!i||i.to!==a?.from)return;n.continuation={notBefore:i.notBefore,holdEnd:i.holdEnd};let o=ke(t.first+t.outputs-1,t.step);Number.isInteger(o)||(n.previousStep=Math.floor(o));let s=0;for(;n.moved?.held?.[s]?.k===s;)s++;if(s)n.sourceHolds=/* @__PURE__ */ new Set([...Array(s).keys(),...n.sourceHolds??[]]);else{t.continues=Math.min(it(e,n.first-1,n.step).until,a.to);let r=ke(n.first,n.step);Number.isInteger(r)||(t.nextStep=Math.floor(r))}},st=({first:e,last:t,base:n},r)=>{let i=2*r.length+1,a=new Uint8Array(r.reduce((e,t)=>e+t.data.byteLength,i*4)),o=new Uint32Array(a.buffer,0,i),s=o.byteLength;for(let e=0;e<r.length;e++){let t=r[e],i=t.n-n;if(!Number.isInteger(i)||i<0||i>=r.length)throw Error(`Invalid packet position.`);o[2*e]=s,o[2*e+1]=2*i+Number(t.key),a.set(t.data,s),s+=t.data.byteLength}return o[i-1]=s,{type:`decode`,first:e,last:t,base:n,index:o}},ct=(e,t=8)=>{let n=Math.floor(32*q(K).bytes/q(e,t).bytes);return Math.max(1,Math.min(32,n))},lt=(e,t,n)=>{let r=[],i,a=n,o,s=async({first:n,last:s,base:c,index:l,boundary:u})=>{let d=[];for(let e=1;e<l.length;e+=2){let t=l[e];d.push({n:t>>>1,key:!!(t&1)})}let f=!1,p=!1,m=n-c,h={config:{codec:``},units:d,data:async e=>(e===u&&(f=!0),new Uint8Array(l.buffer,l[2*e],l[2*e+2]-l[2*e]))},g=async(e,n,s,l)=>{p=!0,!a&&!r.length&&await new Promise(e=>{i=e}),r.length||a--;let d=r.pop()??new Uint8Array(n.length+(s?.length??0)+(l?.length??0));d.set(n),s&&l&&(d.set(s,n.length),d.set(l,n.length+s.length)),t({type:`frame`,n:e+c,data:d},[d.buffer]),p=!1,m=e+1,m===u&&await new Promise(e=>{o=e})},_=(e,t)=>g(e,t);try{let t=e(h,{onPlanes:g});try{if((await t.range(m,s-c,_)).verdict!==`frames`)throw Error(`Incomplete portable decode.`)}finally{t.close()}}catch(t){if(u!==void 0&&f&&!p&&m<u){let t=e({...h,units:d.slice(0,u)},{onPlanes:g});try{if((await t.range(m,u-1,_)).verdict!==`frames`)throw Error(`Incomplete portable decode.`)}finally{t.close()}}throw t}};return e=>{e.type===`return`?(r.push(e.data),i?.(),i=void 0):e.type===`continue`?(o?.(),o=void 0):s(e).catch(e=>t({type:`error`,reason:e instanceof Error?e.message:`Video decode failed.`},[]))}},ut=(e,t,n=!1)=>{let{worker:r}=e,{signal:i,abort:a,untilClosed:o}=me(),{first:s,last:c,base:l}=t,u=[],d,f,p=s,m=0,h=()=>{d?.(),d=void 0},g=e=>{f=Error(e),h()};r.onmessage=({data:t})=>{if(t.type===`error`)return g(t.reason);if(t.n!==p+u.length||t.n>c)return g(`Unexpected decoded frame.`);u.push({...t,decoder:e}),h()},r.onerror=r.onmessageerror=()=>g(`The background video decoder could not run.`);let _=0,v=t.packets;if(n){for(_=s-l;_>0&&(!v[_].key||v[_].n>s);)_--;let e=c+1-l;for(;e<v.length&&!v[e].key;)e++;(_||e<v.length)&&(v=v.slice(_,e))}let y=st({first:s,last:c,base:l+_},v);t.boundary!==void 0&&(y.boundary=t.boundary),r.postMessage(y,[y.index.buffer]);let b=(e,{gate:t})=>({range:async(a,s,h)=>{if(i.throwIfAborted(),a+l<p||!n&&a+l!==p||s+l>c||s<a)throw Error(`Video pictures must be read in order.`);for(let n=p-l;n<=s;n++){let s=t?.();if(s&&await o(s),!f&&!u.length){await o(new Promise(e=>{d=e})),i.throwIfAborted();let e=!f&&t?.();e&&await o(e)}if(i.throwIfAborted(),f)throw f;let c=u.shift();p++,n>=a&&await o(h(n,c.data,I,{native:!0,format:`I420`,matrix:`bt709`,depth:e.depth},c));let{data:l}=c;l.length&&r.postMessage({type:`return`,data:l},[l.buffer]),m++}return{verdict:`frames`,rejected:[],failed:[],passes:1,flushed:[]}},untilClosed:o,close:a,buffered:e=>n&&!t&&!i.aborted&&!f&&u[0]?.n===e+l}),x=e=>m>=e-s+1;return{reader:b,decoder:e,base:l,abort:a,consumed:x,finished:()=>x(c)&&!f}},dt=(e,t,n,r,i)=>(a,o)=>{let{signal:s,abort:c,untilClosed:l}=me(),u,d;return{range:async(c,l,f,p)=>{if(s.throwIfAborted(),!d)try{u=e(),d=ut({worker:u,loan:0},{base:t,packets:n,first:c+t,last:r},!0).reader(a,o)}catch{u?.terminate(),u=void 0,d=i(a,o)}return d.range(c,l,f,p)},close:()=>{s.aborted||(c(),d?.close(),u?.terminate())},untilClosed:l,buffered:e=>!s.aborted&&!!d?.buffered?.(e)}},ft=(e,t,n,r=ct(J(e.track.config),e.track.depth))=>{let i=[],a=/* @__PURE__ */ new Map,o,s=!1,c=(e,t)=>{e.worker.terminate(),t?.lost(e)};return{advance:(l,u)=>{let d=e.groups[0]?.first??e.next;for(let[t,n]of a){let r=n.base>=d&&e.groups.includes(t);if(t.first>=l&&r)continue;a.delete(t);let s=o;if(o=void 0,s?.first===l&&r&&e.groups.includes(s)&&n.consumed(t.last)){a.set(s,n),n.decoder.worker.postMessage({type:`continue`});continue}n.abort(),n.finished()?i.push(n.decoder):c(n.decoder,u)}if(!s){for(let[r,d]of e.groups.entries()){if(a.size>=n||!Xe(e,d))break;if(d.first<l||a.has(d))continue;let f=d.samples[0].n>d.first;if(f&&!r)continue;let p;try{p=i.pop()??{worker:t(),loan:0};let s=f?e.groups[r-1]:void 0,c=e.groups[r+1];n===1&&!f&&c&&c.samples[0].open&&c.samples[0].n>c.first&&Xe(e,c)&&(o=c);let l=s?s.samples.concat(d.samples):o?d.samples.concat(o.samples):d.samples;a.set(d,ut(p,{first:d.first,last:o?.last??d.last,base:s?.first??d.first,packets:l,boundary:o&&d.samples.length}))}catch{o=void 0,p&&c(p,u),s=!0;break}}for(let[e,{decoder:t}]of a){let n=e.last-e.first+1-r;for(let e of u?.lend(t,n)??[])t.worker.postMessage({type:`return`,data:e},[e.buffer])}}},rest:e=>{for(let t of i.splice(0))c(t,e)},close:()=>{o=void 0,s=!0;for(let e of a.values())e.abort(),c(e.decoder);a.clear();for(let e of i.splice(0))c(e)},forGroup:e=>{let t=a.get(e);return!t||!o?t?.reader:(n,r)=>{let i=t.reader(n,r),{signal:a,abort:o,untilClosed:s}=me();return{range:async(t,n,r,o)=>{if(a.throwIfAborted(),n>=e.samples.length)throw Error(`Video pictures must be read in order.`);return i.range(t,n,r,o)},close:()=>{a.aborted||(o(),t.consumed(e.last)||i.close())},untilClosed:e=>s(i.untilClosed(e))}}}}},pt=(e,t,n,r,{width:i,height:a})=>{let o=()=>8,s={environ_get:()=>0,environ_sizes_get:(e,t)=>{let n=new DataView(c.memory.buffer);return n.setUint32(e,0,!0),n.setUint32(t,0,!0),0},clock_time_get:(e,t,n)=>(new DataView(c.memory.buffer).setBigUint64(n,BigInt(Math.floor(performance.now()*1e6)),!0),0),proc_exit:()=>{throw Error(`The video decoder stopped.`)},fd_read:o,fd_write:o,fd_close:o,fd_seek:o,fd_prestat_get:o,fd_prestat_dir_name:o,fd_fdstat_get:o,fd_fdstat_set_flags:o,path_open:o},c=new WebAssembly.Instance(e,{wasi_snapshot_preview1:s}).exports;c._initialize();let l=c.description(t.byteLength,Number(n),r);if(!l)throw Error(`Invalid video configuration.`);if(new Uint8Array(c.memory.buffer,l,t.byteLength).set(t),c.dimensions){if(c.dimensions(i,a))throw Error(`Could not allocate the decoded video picture.`)}else if(i!==K.width||a!==K.height)throw Error(`Update the Cadence video decoder to support this picture size.`);if(c.start())throw Error(`Could not start the video decoder.`);return c},mt=e=>new Promise(t=>{if(!e||typeof MessageChannel>`u`){setTimeout(t,0);return}let{port1:n,port2:r}=new MessageChannel;n.onmessage=()=>{n.close(),r.close(),t()},r.postMessage(0)}),ht=(e,t,n=!1,r=8,i)=>{let a=[],o=i;return(s,c)=>{let l=i??J(s.config);if(o??=l,l.width!==o.width||l.height!==o.height)throw Error(`Video dimensions changed within the stream.`);let{bytes:u,u:d,v:f}=q(o,r),p=d*(r===10?2:1),m=(f-d)*(r===10?2:1),h=he(s),g=e=>h.keyBefore(e),{signal:_,abort:v,untilClosed:y}=me(),b=()=>pt(e,t,n,r,l),x=a.pop()??b(),S=-1,C=-1,w=!1,T=!1,E=0,D=!1;return{range:async(e,t,n,a)=>{if(_.throwIfAborted(),T)throw Error(`Overlapping video reads.`);let o=g(e);if(t<e||t>=s.units.length)throw Error(`Invalid video range.`);T=!0;try{let l=x??=b(),d=l.plane&&c.onPlanes;(S<o||e<=C)&&(l.reset(),E=0,S=o,C=s.units[o].n-1,w=!1);let f=i?0:performance.now();for(;C<t;){!i&&performance.now()-f>8&&(await y(mt(D)),D=!D,f=performance.now());let t=c.gate?.();t&&await y(t),_.throwIfAborted();let o=a?performance.now():0,h=l.receive(e+E,Number(!!d));if(h===-1){if(w)throw Error(`Incomplete video decode.`);if(S===s.units.length){if(l.send(-1,0))throw Error(`Could not finish the video decode.`);w=!0}else{let e=s.units[S],t=await y(s.data(S++));_.throwIfAborted();let n=ArrayBuffer.isView(t)?new Uint8Array(t.buffer,t.byteOffset,t.byteLength):new Uint8Array(t),r=l.input(n.length);if(!r)throw Error(`Invalid video packet size.`);if(new Uint8Array(l.memory.buffer,r,n.length).set(n),l.send(e.n+E,Number(e.key)))throw Error(`The video decoder rejected a packet.`)}a&&(a.decode+=performance.now()-o);continue}if(h===-3)throw Error(`Live conversion requires limited range SDR 4:2:0 video.`);if(h===-6)throw Error(`Decoded video dimensions differ from the track.`);if(h<0)throw Error(`The video decoder rejected a picture.`);let g=h-E;if(g!==C+1||g<0)throw Error(`The video decoder did not return consecutive pictures.`);if(C=g,a&&(a.frames++,a.decode+=performance.now()-o),g<e)continue;let v=l.picture();if(a&&a.reads++,v){let e=new Uint8Array(l.memory.buffer,v,u);await y(n(g,e,I,{format:`I420`,matrix:`bt709`,native:!0,depth:r}))}else{if(!d)throw Error(`Missing decoded picture.`);let e=(e,t)=>{let n=l.plane(e);if(!n)throw Error(`Missing decoded plane.`);return new Uint8Array(l.memory.buffer,n,t)};await y(d(g,e(0,p),e(1,m),e(2,m)))}}return{verdict:`frames`,rejected:[],failed:[],passes:1,flushed:[]}}catch(e){throw x=void 0,S=-1,e}finally{T=!1}},close:()=>{_.aborted||(v(),x&&!T&&S>=0&&a.length<3&&(x.reset(),a.push(x)),x=void 0)},untilClosed:y,slide:(e,t)=>{if(_.throwIfAborted(),T)throw Error(`Overlapping video reads.`);ge(s,e,t,S),h=he(e),s=e,S=w?-1:S-t,C-=t,E+=t}}}},gt=async(e,t,n=8)=>{if(!(t.description instanceof Uint8Array))throw Error(`Missing video configuration.`);let r=await fetch(e);if(!r.ok)throw Error(`Could not load the video decoder.`);let i=typeof WebAssembly.compileStreaming==`function`&&r.headers.get(`content-type`)===`application/wasm`?await WebAssembly.compileStreaming(r):await WebAssembly.compile(await r.arrayBuffer()),a=J(t);if((a.width!==K.width||a.height!==K.height)&&!WebAssembly.Module.exports(i).some(e=>e.name===`dimensions`&&e.kind===`function`))throw Error(`Update the Cadence video decoder to support this picture size.`);return{module:i,description:t.description,hevc:!t.codec.startsWith(`avc1.`),depth:n,size:a}},_t=e=>{let t={};for(let n in e){let r=e[n];typeof r!=`function`&&(t[n]=r)}return t},vt=e=>_t(e.info),yt=class extends Error{},bt=async e=>navigator.gpu.requestAdapter(e==="default"?{}:{powerPreference:e}),xt=async(e,t=[],n)=>{let r=n===void 0?await bt(e):n;if(!r)throw new yt(`no adapter for ${e}`);let i=vt(r);if(i.isFallbackAdapter)throw Error(`fallback adapter for ${e}: ${JSON.stringify(i)}`);let a=r.features.has(`timestamp-query`),o={};for(let e of t)o[e]=r.limits[e];let s=await r.requestDevice({requiredFeatures:a?[`timestamp-query`]:[],requiredLimits:o}),c=[];return s.addEventListener(`uncapturederror`,e=>c.push(e.error.message)),s.lost.then(e=>c.push(`device lost: ${e.reason} ${e.message}`)),{power:e,adapter:r,device:s,info:i,features:[...r.features].sort(),limits:_t(r.limits),timestamps:a,uncaptured:c}},St=/* @__PURE__ */ new WeakMap,Ct=async(e,t,n)=>e.createShaderModule({label:t,code:n}),wt=async(e,t,n)=>{try{let n=(await e.getCompilationInfo()).messages.filter(e=>e.type!==`info`);if(n.length)throw Error(`${t}: ${n.map(e=>`${e.type} ${e.lineNum}:${e.linePos} ${e.message}`).join(`; `)}`);return e}catch(e){throw n.failure={reason:e},e}},Tt=(e,t,n)=>{let r=St.get(e);r||(r=/* @__PURE__ */ new Map,St.set(e,r));let i=r.get(n);if(i)return i;let a=Ct(e,t,n),o={source:a,checked:a.then(e=>wt(e,t,o)),entries:/* @__PURE__ */ new Map};return r.set(n,o),o.checked.catch(()=>r.delete(n)),o},Et=(e,t,n)=>Tt(e,t,n).checked,Dt=4,Ot=/* @__PURE__ */ new WeakMap,kt=async(e,t,n)=>{let r=Ot.get(e)??{free:Dt,waiting:[]};Ot.set(e,r),r.free?r.free--:await new Promise(e=>r.waiting.push(e));try{if(n?.failure)throw n.failure.reason;return await e.createComputePipelineAsync(t)}finally{let e=r.waiting.shift();e?e():r.free++}},At=(e,t,n,r={},i=`main`)=>{let a=Tt(e,t,n),{source:o,checked:s,entries:c}=a,l=`${i} ${JSON.stringify(r)}`,u=c.get(l);if(u)return u;let d=o.then(n=>kt(e,{label:t,layout:`auto`,compute:{module:n,entryPoint:i,constants:r}},a)),f=Promise.allSettled([s,d]).then(([e,t])=>{if(e.status===`rejected`)throw e.reason;if(t.status===`rejected`)throw t.reason;return t.value});return c.set(l,f),f.catch(()=>c.delete(l)),f},jt=e=>{let t=/* @__PURE__ */ new WeakMap;return(n,...r)=>{let i=t.get(n)??/* @__PURE__ */ new Map,a=JSON.stringify(r);t.set(n,i);let o=i.get(a);if(o)return o;let s=e(n,...r);return i.set(a,s),s.catch(()=>i.delete(a)),s}},Mt=async e=>Object.fromEntries(await Promise.all(Object.entries(e).map(async([e,t])=>[e,await t]))),Nt=(e,t)=>Mt(Object.fromEntries(e.map(e=>[e,t(e)]))),Pt=/* @__PURE__ */ new WeakMap,Ft=(e,t,n,r=0)=>{let i=r===0?Pt.get(t):void 0;i||(i=t.getBindGroupLayout(r),r===0&&Pt.set(t,i));let a=[];for(let e=0;e<n.length;e++){let t=n[e];t!==void 0&&a.push({binding:e,resource:t instanceof GPUBuffer?{buffer:t}:t})}return e.createBindGroup({layout:i,entries:a})},It=(e,t,n)=>{try{return e.queue.writeBuffer(t,0,n.buffer,n.byteOffset,n.byteLength),t}catch(e){throw t.destroy(),e}},Q=(e,t,n=0)=>{let r=typeof t==`number`?t:t.byteLength,i=e.createBuffer({size:Math.max(16,Math.ceil(r/4)*4),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC|n});return typeof t==`number`?i:It(e,i,t)},Lt=(e,t)=>It(e,e.createBuffer({size:Math.max(16,Math.ceil(t.byteLength/16)*16),usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),t),Rt=.066,zt=(e,t=64,n=1)=>{let i=e.createQuerySet({type:`timestamp`,count:2*t}),a=e.createBuffer({size:256*t,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),o=Array.from({length:t},()=>e.createBuffer({size:16*n,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST})),s=Array.from({length:t}),c=0,l=(e,n,r)=>{for(let s=0;s<r;){let c=(n+s)%t,l=Math.min(r-s,t-c);e.resolveQuerySet(i,2*c,2*l,a,256*c),e.copyBufferToBuffer(a,256*c,o[n],16*s,16*l),s+=l}},u=(e,t)=>[e[2*t],e[2*t+1]],d=(n,i,a)=>{let c=o[n],l=16*i,u=r(c,e.queue,GPUMapMode.READ,0,l).then(()=>{try{return a(new BigUint64Array(c.getMappedRange(0,l)))}finally{c.unmap()}}),d=()=>{for(let e=0;e<i;e++)s[(n+e)%t]=void 0},f=u.then(d,d);for(let e=0;e<i;e++)s[(n+e)%t]=f;return u},f=e=>({writes:{querySet:i,beginningOfPassWriteIndex:2*e,endOfPassWriteIndex:2*e+1},encode:t=>l(t,e,1),read:()=>d(e,1,e=>u(e,0))});return{take:async()=>{let e=c;return c=(c+1)%t,await s[e],f(e)},takeNow:()=>{if(s[c])return;let e=c;return c=(c+1)%t,f(e)},together:(e,t)=>{let n=t[0].writes.beginningOfPassWriteIndex/2;return l(e,n,t.length),()=>d(n,t.length,e=>e.slice()).then(e=>t.map((t,n)=>u(e,n)))},destroy:async()=>{await Promise.all(s.filter(e=>e!==void 0));for(let e of o)e.destroy();a.destroy(),i.destroy()}}},Bt=e=>{let t=atob(e),n=new DataView(new ArrayBuffer(t.length));for(let e=0;e<t.length;e++)n.setUint8(e,t.charCodeAt(e));return Float32Array.from({length:t.length/4},(e,t)=>n.getFloat32(4*t,!0))},Vt=(e,t)=>{let n=new Float32Array(2*e),r=e/2;n.set(t.subarray(0,r));for(let e=1;e<4;e++){let i=r+2*(e-1);n.set(t.subarray(i,i+2),r*e);for(let t=r*e+2;t<r*(e+1);t+=2)n[t]=n[t-r+1],n[t+1]=-n[t-r]}return n},Ht=(e,t)=>Float32Array.from({length:e.length/t},(n,r)=>e[(r-r%2)*t+r%2]),Ut=Vt(960,Bt(`AACAPwAAAICZ/n8/63bWu2P6fz++dVa8XvN/P9bWoLyL6X8/CnHWvOncfz9yBAa9ec1/P+fOIL07u38/mJc7vS+mfz86Xla9Vo5/P4Micb2vc38/E/KFvTpWfz9tUZO9+TV/PyqvoL3sEn8/IwuuvRLtfj8zZbu9bcR+Pza9yL39mH4/BRPWvcFqfj97ZuO9vDl+P3K38L3tBX4/xgX+vVXPfT+oqAW+9JV9P/dMDL7LWX0/u+8SvtsafT/jkBm+Jdl8P1swIL6olHw/Es4mvmdNfD/1aS2+YQN8P/EDNL6Ytns/85s6vgxnez/qMUG+vhR7P8LFR76wv3o/aVdOvuJnej/N5lS+VA16P9xzW74JsHk/gv5hvgBQeT+uhmi+PO14P00Mb769h3g/TY91voQfeD+cD3y+k7R3P5NGgb7qRnc/7oOEvovWdj/Vv4e+d2N2Pz76ir6w7XU/ITOOvjZ1dT92apG+C/p0PzGglL4wfHQ/TNSXvqf7cz+9Bpu+cXhzP3o3nr6P8nI/e2ahvgNqcj+3k6S+z95xPyW/p770UHE/vOiqvnPAcD9zEK6+Ty1wP0E2sb6Il28/Hlq0viD/bj8BfLe+GmRuP+Gbur52xm0/tLm9vjcmbT9z1cC+XoNsPxXvw77u3Ws/kQbHvuc1az/eG8q+S4tqP/Muzb4d3mk/yT/Qvl8uaT9WTtO+EnxoP5Ja1r45x2c/dGTZvtQPZz/za9y+51VmPwhx3750mWU/qnPivnzaZD/Qc+W+ARlkP3Fx6L4GVWM/h2zrvo2OYj8HZe6+mMVhP+pa8b4p+mA/J070vkIsYD+3Pve+5ltfP5As+r4XiV4/qxf9vtezXT8AAAC/KdxcP8NyAb8PAlw/G+QCv4slWz8DVAS/oEZaP3fCBb9QZVk/dC8Hv56BWD/2mgi/jJtXP/gECr8ds1Y/d20Lv1PIVT9u1Ay/MdtUP9o5Dr+661M/tp0Pv+/5Uj8AABG/1AVSP7JgEr9sD1E/yr8Tv7gWUD9CHRW/vRtPPxh5Fr98Hk4/SNMXv/geTT/NKxm/NR1MP6SCGr80GUs/ytcbv/oSSj86Kx2/iApJP/F8Hr/h/0c/68wfvwrzRj8kGyG/A+RFP5lnIr/R0kQ/RrIjv3e/Qz8o+yS/96lCPzpCJr9VkkE/eocnv5N4QD/jyii/tVw/P3MMKr+9Pj4/JUwrv7AePT/2iSy/j/w7P+PFLb9f2Do/6P8uvyOyOT8BODC/3Ik4PyxuMb+QXzc/ZaIyv0IzNj+p1DO/8wQ1P/MENb+p1DM/QjM2v2WiMj+QXze/LG4xP9yJOL8BODA/I7I5v+j/Lj9f2Dq/48UtP4/8O7/2iSw/sB49vyVMKz+9Pj6/cwwqP7VcP7/jyig/k3hAv3qHJz9VkkG/OkImP/epQr8o+yQ/d79Dv0ayIz/R0kS/mWciPwPkRb8kGyE/CvNGv+vMHz/h/0e/8XweP4gKSb86Kx0/+hJKv8rXGz80GUu/pIIaPzUdTL/NKxk/+B5Nv0jTFz98Hk6/GHkWP70bT79CHRU/uBZQv8q/Ez9sD1G/smASP9QFUr8AABE/7/lSv7adDz+661O/2jkOPzHbVL9u1Aw/U8hVv3dtCz8ds1a/+AQKP4ybV7/2mgg/noFYv3QvBz9QZVm/d8IFP6BGWr8DVAQ/iyVbvxvkAj8PAly/w3IBPyncXL8AAAA/17Ndv6sX/T4XiV6/kCz6PuZbX7+3Pvc+QixgvydO9D4p+mC/6lrxPpjFYb8HZe4+jY5iv4ds6z4GVWO/cXHoPgEZZL/Qc+U+fNpkv6pz4j50mWW/CHHfPudVZr/za9w+1A9nv3Rk2T45x2e/klrWPhJ8aL9WTtM+Xy5pv8k/0D4d3mm/8y7NPkuLar/eG8o+5zVrv5EGxz7u3Wu/Fe/DPl6DbL9z1cA+NyZtv7S5vT52xm2/4Zu6Phpkbr8BfLc+IP9uvx5atD6Il2+/QTaxPk8tcL9zEK4+c8Bwv7zoqj70UHG/Jb+nPs/ecb+3k6Q+A2pyv3tmoT6P8nK/ejeePnF4c7+9Bps+p/tzv0zUlz4wfHS/MaCUPgv6dL92apE+NnV1vyEzjj6w7XW/PvqKPndjdr/Vv4c+i9Z2v+6DhD7qRne/k0aBPpO0d7+cD3w+hB94v02PdT69h3i/TQxvPjzteL+uhmg+AFB5v4L+YT4JsHm/3HNbPlQNer/N5lQ+4md6v2lXTj6wv3q/wsVHPr4Ue7/qMUE+DGd7v/ObOj6Ytnu/8QM0PmEDfL/1aS0+Z018vxLOJj6olHy/WzAgPiXZfL/jkBk+2xp9v7vvEj7LWX2/90wMPvSVfb+oqAU+Vc99v8YF/j3tBX6/crfwPbw5fr97ZuM9wWp+vwUT1j39mH6/Nr3IPW3Efr8zZbs9Eu1+vyMLrj3sEn+/Kq+gPfk1f79tUZM9OlZ/vxPyhT2vc3+/gyJxPVaOf786XlY9L6Z/v5iXOz07u3+/584gPXnNf79yBAY96dx/vwpx1jyL6X+/1tagPF7zf7++dVY8Y/p/v+t21juZ/n+/TEyjJQAAgL8AAIC/TEwjpsrJU6UAAIA/`)),Wt=Vt(540,Bt(`AACAPwAAAICQ+38/2KE+vEHufz+Knr68FNh/P8byDr0IuX8/U5E+vSCRfz9GKW69XGB/P3vcjr2+Jn8/YJ+mvUjkfj9/XL69/Zh+PwUT1r3eRH4/H8LtvfDnfT9+tAK+NYJ9P2WDDr6xE30/W00avmecfD/4ESa+XBx8P9TQMb6Vk3s/hok9vhUCez+mO0m+4md6P83mVL4BxXk/k4pgvngZeT+RJmy+TWV4P2C6d76GqHc/zKKBvirjdj/qY4e+PxV2P1cgjb7NPnU/4NeSvttfdD9Ripi+cXhzP3o3nr6WiHI/Jt+jvlSQcT8lgam+so9wP0Qdr766hm8/UbO0vnV1bj8aQ7q+7FttP2/Mv74pOmw/H0/FvjYQaz/4ysq+Hd5pP8k/0L7qo2g/Y63VvqZhZz+VE9u+XhdmPy9y4L4cxWQ/AsnlvuxqYz/eF+u+2ghiP5Re8L7znmA/9Zz1vkMtXz/T0vq+17NdPwAAAL+8Mlw/J5ICv/+pWj/HHwW/rhlZP8qoB7/XgVc/GS0Kv4fiVT+frAy/zjtUP0QnD7+6jVI/85wRv1rYUD+XDRS/vRtPPxh5Fr/yV00/Y98YvwmNSz9hQBu/E7tJP/6bHb8e4kc/JPIfvzwCRj+/QiK/fRtEP7uNJL/yLUI/AtMmv605QD+BEim/vT4+PyVMK782PTw/2H8tvyk1Oj+IrS+/pyY4PyLVMb/EETY/kfYzv5H2Mz/EETa/ItUxP6cmOL+IrS8/KTU6v9h/LT82PTy/JUwrP70+Pr+BEik/rTlAvwLTJj/yLUK/u40kP30bRL+/QiI/PAJGvyTyHz8e4ke//psdPxO7Sb9hQBs/CY1Lv2PfGD/yV02/GHkWP70bT7+XDRQ/WthQv/OcET+6jVK/RCcPP847VL+frAw/h+JVvxktCj/XgVe/yqgHP64ZWb/HHwU//6lavyeSAj+8Mly/AAAAP9ezXb/T0vo+Qy1fv/Wc9T7znmC/lF7wPtoIYr/eF+s+7GpjvwLJ5T4cxWS/L3LgPl4XZr+VE9s+pmFnv2Ot1T7qo2i/yT/QPh3eab/4yso+NhBrvx9PxT4pOmy/b8y/Puxbbb8aQ7o+dXVuv1GztD66hm+/RB2vPrKPcL8lgak+VJBxvybfoz6WiHK/ejeePnF4c79Ripg+2190v+DXkj7NPnW/VyCNPj8Vdr/qY4c+KuN2v8yigT6GqHe/YLp3Pk1leL+RJmw+eBl5v5OKYD4BxXm/zeZUPuJner+mO0k+FQJ7v4aJPT6Vk3u/1NAxPlwcfL/4ESY+Z5x8v1tNGj6xE32/ZYMOPjWCfb9+tAI+8Od9vx/C7T3eRH6/BRPWPf2Yfr9/XL49SOR+v2Cfpj2+Jn+/e9yOPVxgf79GKW49IJF/v1ORPj0IuX+/xvIOPRTYf7+Knr48Qe5/v9ihPjyQ+3+/MjGNJAAAgL8AAIC/MjENpcrJU6UAAIA/`)),Gt={960:Ut,540:Wt,480:Ht(Ut,2),270:Ht(Wt,2),240:Ht(Ut,4),135:Ht(Wt,4),256:Vt(256,Bt(`AACAPwAAAIBD7H8/sArJvA+xfz8w+0i9bU5/PwWplr1txH4/Nr3IvSQTfj9zsvq9rDp9P4NAFr4oO3w/ohAvvr4Uez/CxUe+ncd5PxNcYL74U3g/zM94vge6dj+Tjoi+C/p0PzGglL5HFHM/5ZqgvggJcT/UfKy+nthuPypEuL5eg2w/Fe/DvqcJaj/Ke8++2GtnP4Do2r5ZqmQ/dTPmvpjFYT/qWvG+Bb5ePydd/L4alFs/PZwDv1NIWD+b9Qi/MdtUP9o5Dr89TVE/KmgTvwKfTT/Afxi/EtFJP9F/Hb8D5EU/mWciv3DYQT9WNie/+a49P0rrK79CaDk/u4Uwv/MENT/zBDW/u4UwP0JoOb9K6ys/+a49v1Y2Jz9w2EG/mWciPwPkRb/Rfx0/EtFJv8B/GD8Cn02/KmgTPz1NUb/aOQ4/MdtUv5v1CD9TSFi/PZwDPxqUW78nXfw+Bb5ev+pa8T6YxWG/dTPmPlmqZL+A6No+2Gtnv8p7zz6nCWq/Fe/DPl6DbL8qRLg+nthuv9R8rD4ICXG/5ZqgPkcUc78xoJQ+C/p0v5OOiD4Huna/zM94PvhTeL8TXGA+ncd5v8LFRz6+FHu/ohAvPig7fL+DQBY+rDp9v3Oy+j0kE36/Nr3IPW3Efr8FqZY9bU5/vzD7SD0PsX+/sArJPEPsf78yMY0kAACAvwAAgL8yMQ2lyslTpQAAgD8=`))},Kt={960:Bt(`AAAAAAAANDcAADQ4AJDKOAAINDkApIw5AIjKOQDSCToAAjQ6AM5jOgCcjDoAIKo6AHLKOgCT7ToAwAk7gB0eO4DhMzuAC0s7AJtjO4CQfTuAdYw7gNWaO8DnqTsArLk7QCLKO4BK2zuAJO07wK//OyB2CTzgbBM8ALwdPIBjKDwgYzM8wLo+PGBqSjzAcVY84NBiPGCHbzxglXw8UP2EPIDbizwg5ZI8MBqaPIB6oTwgBqk84LywPLCeuDyAq8A8MOPIPLBF0Tzg0tk8sIriPBBt6zzQefQ88LD9PCCJAz3YTgg9kCkNPUAZEj3QHRc9QDccPXhlIT1oqCY9CAAsPUhsMT0Q7TY9WII8PRAsQj0o6kc9kLxNPTijUz0Qnlk9AK1fPfjPZT3wBmw92FFyPZCweD0QI389oNSCPYwhhj08eIk9rNiMPdBCkD2ctpM9DDSXPRi7mj2sS549xOWhPVSJpT1UNqk9vOysPXissD2MdbQ94Ee4PWwjvD0sCMA9DPbDPQjtxz0U7cs9IPbPPSQI1D0YI9g96EbcPZBz4D0AqeQ9LOfoPQwu7T2QffE9sNX1PVw2+j2In/49lIgBPpjFAz7IBgY+IkwIPpyVCj4w4ww+2jQPPpCKET5M5BM+CkIWPsCjGD5qCRs+AHMdPnzgHz7WUSI+CMckPgpAJz7WvCk+Zj0sPrDBLj6wSTE+XtUzPrRkNj6m9zg+Mo47PkwoPj7yxUA+GmdDPrwLRj7Ss0g+Ul9LPjgOTj56wFA+EHZTPvQuVj4e61g+hqpbPiZtXj70MmE+6PtjPvzHZj4ml2k+YGlsPqI+bz7gFnI+GPJ0Pj7Qdz5OsXo+OJV9Pv89gD7JsoE+9SiDPoKghD5oGYY+ppOHPjYPiT4WjIo+QAqMPrCJjT5jCo8+UoyQPnwPkj7ak5M+ahmVPiWglj4KKJg+FLGZPjw7mz6Bxpw+3FKePkrgnz7GbqE+Tv6iPtqOpD5nIKY+8rKnPnRGqT7r2qo+UHCsPqIGrj7ana8+9DWxPuzOsj68aLQ+YwO2Ptietz4aO7k+Idi6Pux1vD50FL4+uLO/PrBTwT5W9MI+qpXEPqQ3xj5B2sc+e33JPlAhyz66xcw+smrOPjgQ0D5CttE+0VzTPtsD1T5gq9Y+WVPYPsD72T6UpNs+zE3dPmj33j5foeA+sEviPlL24z5GoeU+g0znPgT46D7Io+o+xk/sPv777T5mqO8+/lTxPr0B8z6jrvQ+qFv2PscI+D7+tfk+RWP7PpsQ/T73vf4+rDUAP10MAT8J4wE/sbkCP1CQAz/mZgQ/bz0FP+sTBj9V6gY/qsAHP+uWCD8TbQk/IUMKPxEZCz/j7gs/ksQMPx+aDT+Fbw4/wkQPP9UZED+57hA/b8MRP/KXEj9BbBM/WUAUPzkUFT/e5xU/RLsWP2qOFz9OYRg/7jMZP0cGGj9X2Bo/G6obP5F7HD+4TB0/ix0ePwruHj8yvh8/AY4gP3RdIT+JLCI/PvsiP5DJIz9/lyQ/BmUlPyQyJj/W/iY/G8snP/CWKD9SYik/QS0qP7j3Kj+3wSs/OossP0BULT/GHC4/zOQuP02sLz9IczA/uzkxP6L/MT/+xDI/yokzPwdOND+wETU/wtQ1Pz6XNj8hWTc/Zxo4PxDbOD8Ymzk/gFo6P0IZOz9e1zs/05Q8P5xRPT+4DT4/Jsk+P+WDPz/wPUA/RvdAP+evQT/NZ0I/+B5DP2jVQz8Zi0Q/CEBFPzT0RT+ep0Y/PlpHPxYMSD8kvUg/Zm1JP9gcSj96y0o/SXlLP0YmTD9q0kw/tn1NPysoTj/C0U4/enpPP1QiUD9OyVA/Ym9RP5IUUj/cuFI/PFxTP7L+Uz86oFQ/10BVP4LgVT88f1Y/BB1XP9W5Vz+wVVg/kvBYP3uKWT9nI1o/VbtaP0ZSWz806Fs/IH1cPwcRXT/qo10/xDVeP5bGXj9dVl8/GOVfP8RyYD9i/2A/74phP2kVYj/PnmI/ICdjP1uuYz98NGQ/hLlkP3A9ZT9AwGU/8UFmP4LCZj/0QWc/QsBnP2s9aD9xuWg/TzRpPwWuaT+SJmo/9Z1qPywUaz80iWs/EP1rP7pvbD804Ww/fFFtP5DAbT9wLm4/GJtuP4oGbz/FcG8/xdlvP4pBcD8VqHA/Yg1xP3BxcT9A1HE/0DVyPx6Wcj8q9XI/81JzP3evcz+2CnQ/rmR0P1+9dD/HFHU/5mp1P7u/dT9EE3Y/gWV2P3G2dj8UBnc/Z1R3P2qhdz8e7Xc/gDd4P4+AeD9MyHg/tA55P8hTeT+Il3k/8Nl5PwIbej+9Wno/H5l6PynWej/YEXs/Lkx7PymFez/IvHs/DPN7P/InfD98W3w/p418P3S+fD/i7Xw/8Bt9P59IfT/tc30/2519P2bGfT+Q7X0/WBN+P743fj/AWn4/Xnx+P5mcfj9wu34/4th+P+70fj+XD38/2ih/P7ZAfz8tV38/Pmx/P+h/fz8skn8/CKN/P36yfz+MwH8/M81/P3LYfz9K4n8/uup/P8Lxfz9i938/mvt/P2v+fz/T/38/0/9/P2v+fz+a+38/Yvd/P8Lxfz+66n8/SuJ/P3LYfz8zzX8/jMB/P36yfz8Io38/LJJ/P+h/fz8+bH8/LVd/P7ZAfz/aKH8/lw9/P+/0fj/i2H4/cLt+P5mcfj9efH4/wFp+P743fj9YE34/kO19P2bGfT/anX0/7nN9P59IfT/wG30/4u18P3S+fD+mjXw/e1t8P/InfD8L83s/yLx7PymFez8uTHs/2BF7PyjWej8gmXo/vFp6PwIbej/w2Xk/iJd5P8hTeT+0Dnk/TMh4P46AeD9/N3g/Hu13P2qhdz9mVHc/FAZ3P3K2dj+AZXY/RBN2P7q/dT/manU/xhR1P169dD+uZHQ/tQp0P3avcz/yUnM/KvVyPx6Wcj/QNXI/QNRxP3BxcT9hDXE/FKhwP4pBcD/E2W8/xHBvP4oGbz8Ym24/bi5uP5DAbT98UW0/NOFsP7pvbD8P/Ws/NIlrPyoUaz/0nWo/kiZqPwSuaT9ONGk/cLloP2w9aD9AwGc/8kFnP4LCZj/wQWY/P8BlP3A9ZT+EuWQ/ezRkP1quYz8gJ2M/zp5iP2gVYj/uimE/Yv9gP8NyYD8W5V8/XFZfP5bGXj/DNV4/6aNdPwgRXT8efVw/M+hbP0RSWz9Wu1o/ZiNaP3qKWT+S8Fg/rlVYP9S5Vz8DHVc/PH9WP4LgVT/WQFU/O6BUP7D+Uz87XFM/27hSP5IUUj9ib1E/TslQP1MiUD96ek8/wNFOPyooTj+3fU0/atJMP0YmTD9IeUs/eMtKP9ccSj9lbUk/JL1IPxcMSD8/Wkc/mqdGPzP0RT8HQEU/GItEP2jVQz/5HkM/zmdCP+SvQT9E90A/7j1AP+SDPz8nyT4/uQ0+P5xRPT/QlDw/XNc7P0AZOz9+Wjo/GJs5PxDbOD9oGjg/Hlk3PzyXNj/B1DU/rhE1PwZOND/LiTM//8QyP6D/MT+4OTE/RnMwP0ysLz/M5C4/xxwuP0FULT84iyw/tMErP7b3Kj8/LSo/UmIpP/CWKD8byyc/1/4mPyIyJj8EZSU/fpckP5DJIz8++yI/iiwiP3VdIT/+jSA/ML4fPwnuHj+KHR4/t0wdP5J7HD8cqhs/VNgaP0UGGj/tMxk/TmEYP2qOFz9EuxY/3ucVPzYUFT9YQBQ/QGwTP/GXEj9uwxE/uu4QP9UZED/ARA8/g28OPx6aDT+SxAw/4+4LPxIZCz8hQwo/EG0JP+mWCD+pwAc/U+oGP+oTBj9wPQU/52YEP06QAz+uuQI/B+MBP1sMAT+sNQA/+L3+PpwQ/T5AY/s++bX5PsQI+D6lW/Y+oq70Pr4B8z7/VPE+YKjvPvj77T7DT+w+xaPqPgP46D6CTOc+R6HlPk324z6rS+I+XKHgPmX33j7LTd0+k6TbPsH72T5aU9g+W6vWPtgD1T7OXNM+QbbRPjcQ0D6zas4+u8XMPkwhyz54fck+PtrHPqM3xj6plcQ+V/TCPrFTwT6zs78+chS+Pup1vD4g2Lo+GDu5Ptietz5kA7Y+uGi0PujOsj7yNbE+2J2vPqIGrj5ScKw+7NqqPm9GqT7usqc+ZCCmPtiOpD5M/qI+x26hPkzgnz7XUp4+fMacPjo7mz4SsZk+CiiYPiaglj5qGZU+1ZOTPngPkj5PjJA+YAqPPq+JjT5ACow+GIyKPjIPiT6ik4c+ZhmGPn+ghD70KIM+yLKBPgA+gD4+lX0+RLF6PjjQdz4U8nQ+3hZyPqA+bz5gaWw+KpdpPvTHZj7i+2M+8DJhPiRtXj6Gqls+IOtYPvguVj4IdlM+csBQPjIOTj5QX0s+0LNIPrwLRj4cZ0M+6sVAPkYoPj4sjjs+pPc4PrJkNj5g1TM+tEkxPqrBLj5gPSw+0rwpPghAJz4GxyQ+1lEiPn7gHz74ch0+ZAkbPryjGD4GQhY+SuQTPpCKET7cNA8+KuMMPpaVCj4eTAg+xgYGPpbFAz6UiAE+iJ/+PUw2+j2k1fU9iH3xPQgu7T0s5+g9AKnkPZBz4D3YRtw9DCPYPRwI1D0c9s89EO3LPQjtxz0Q9sM9HAjAPWAjvD3UR7g9hHW0PXissD287Kw9WDapPViJpT245aE9pEuePRC7mj0MNJc9nLaTPdBCkD2w2Iw9NHiJPYQhhj2c1II9CCN/PZCweD3YUXI9+AZsPejPZT3wrF89AJ5ZPTCjUz2QvE09MOpHPRgsQj1Igjw9AO02PThsMT0AACw9aKgmPXhlIT1INxw9wB0XPTAZEj2IKQ090E4IPRiJAz3wsP080Hn0PPBs6zygiuI80NLZPKBF0Twg48g8gKvAPLCeuDzAvLA8EAapPHB6oTwgGpo8IOWSPIDbizxQ/YQ8QJV8PECHbzzA0GI8wHFWPGBqSjzAuj48IGMzPIBjKDzgux08wGwTPAB2CTyAr/87gCTtO4BK2zuAIso7wKu5O4DnqTtA1Zo7gHWMO4CQfTsAm2M7gAtLOwDhMzuAHR47AMAJOwCS7ToAcso6ACCqOgCcjDoAzmM6AAA0OgDSCToAiMo5AKSMOQAINDkAkMo4AAA0OAAANDcAAAAA`),540:Bt(`AAAAAACADjgAeA45AEigOQB2DjoAlF46ADygOgAR2joAYw47ACw0OwBjXjtAg4Y7AAqgO0DFuzsAtNk7ANX5O6ATDjzAVCA8YK0zPKAcSDwAol08oDx0PND1hTwwV5I88EGfPKC1rDzQsbo8ADbJPLBB2DxQ1Oc8UO33PCBGBD042Aw9qKwVPSjDHj1YGyg98LQxPaCPOz0Aq0U9uAZQPYCiWj3gfWU9iJhwPRDyez0IxYM9FLCJPfS5jz1w4pU9WCmcPXCOoj2AEak9TLKvPZxwtj00TL090ETEPTxayz0wjNI9dNrZPcRE4T3cyug9eGzwPVgp+D2aAAA+5PkDPmYACD7+Eww+hDQQPtZhFD7Qmxg+SOIcPhw1IT4klCU+OP8pPjJ2Lj7q+DI+OIc3PvIgPD7yxUA+DHZFPhgxSj7q9k4+WsdTPjqiWD5gh10+onZiPtJvZz7Gcmw+UH9xPkKVdj5utHs+VW6APuMGgz7Ko4U+8kSIPkbqij6rk40+DEGQPk/ykj5ep5U+IGCYPnwcmz5c3J0+pJ+gPj9moz4SMKY+Bv2oPv/Mqz7ln64+onWxPhlOtD4zKbc+1ga6PujmvD5Oyb8+8q3CPreUxT6Efcg+QGjLPtBUzj4bQ9E+BjPUPnYk1z5TF9o+ggvdPucA4D5q9+I+7u7lPlzn6D6W4Os+hdruPgvV8T4Q0PQ+ecv3PirH+j4Lw/0+f18AP3bdAT9cWwM/JNkEP8FWBj8m1Ac/RVEJPxHOCj98Sgw/e8YNP/5BDz/6vBA/YDcSPyWxEz86KhU/kaIWPyAaGD/YkBk/rQYbP5F7HD937x0/U2IfPxfUID+3RCI/JrQjP1YiJT88jyY/y/onP/ZkKT+wzSo/7DQsP6CaLT+8/i4/N2EwPwLCMT8TITM/XH40P9LZNT9nMzc/Eos4P8TgOT91NDs/FIY8P5vVPT/4Ij8/Jm5APxS3QT+6/UI/CkJEP/yDRT+Aw0Y/kQBIPx47ST8ic0o/jKhLP1bbTD9yC04/2jhPP31jUD9Wi1E/WLBSP3vSUz+y8VQ/9g1WPzonVz93PVg/oVBZP7FgWj+bbVs/WHdcP9x9XT8hgV4/G4FfP8R9YD8Qd2E/+mxiP3ZfYz9+TmQ/BzplPwsiZj+CBmc/ZOdnP6jEaD9Hnmk/OnRqP3hGaz/8FGw/vN9sP7SmbT/aaW4/KilvP5zkbz8pnHA/y09xP3z/cT82q3I/81JzP6z2cz9elnQ/ADJ1P5DJdT8GXXY/Xux2P5J3dz+g/nc/gIF4PzAAeT+penk/6fB5P+piej+r0Ho/JTp7P1afez86AHw/zlx8Pw61fD/4CH0/iFh9P7yjfT+Q6n0/BC1+PxRrfj++pH4/ANp+P9gKfz9GN38/Rl9/P9iCfz/7oX8/rbx/P+3Sfz+75H8/FvJ/P/76fz9y/38/cv9/P/76fz8W8n8/u+R/P+3Sfz+svH8/+qF/P9iCfz9GX38/Rjd/P9gKfz8A2n4/vqR+PxRrfj8ELX4/kOp9P7qjfT+HWH0/9gh9Pw61fD/NXHw/OgB8P1Wfez8kOns/qtB6P+piej/o8Hk/qHp5Py4AeT+AgXg/n/53P5J3dz9d7HY/BV12P4/JdT8AMnU/XpZ0P6z2cz/yUnM/NqtyP3z/cT/KT3E/KJxwP5vkbz8qKW8/2mluP7SmbT+832w//BRsP3hGaz86dGo/Rp5pP6jEaD9i52c/ggZnPwoiZj8GOmU/e05kP3RfYz/4bGI/D3dhP8J9YD8agV8/HoFeP9t9XT9Wd1w/mm1bP65gWj+gUFk/dD1YPzgnVz/zDVY/sPFUP3rSUz9XsFI/VItRP35jUD/YOE8/cgtOP1TbTD+MqEs/IHNKPx07ST+OAEg/gMNGP/qDRT8IQkQ/tv1CPxS3QT8kbkA/9yI/P5jVPT8Vhjw/dDQ7P8PgOT8Qizg/aDM3P9DZNT9afjQ/ECEzPwLCMT82YTA/uv4uP5yaLT/sNCw/rs0qP/RkKT/I+ic/PI8mP1UiJT8ktCM/tEQiPxfUID9SYh8/de8dP5J7HD+tBhs/15AZPx4aGD+SohY/OCoVPyKxEz9dNxI/+bwQP/1BDz94xg0/eUoMPxDOCj9DUQk/JNQHP75WBj8k2QQ/W1sDP3TdAT98XwA/CsP9PijH+j50y/c+CdD0PgrV8T6C2u4+kuDrPlXn6D7u7uU+Z/fiPuIA4D56C90+UhfaPnQk1z4BM9Q+FEPRPtBUzj4+aMs+gH3IPrCUxT7xrcI+TMm/PuLmvD7WBro+Mim3PhZOtD6cdbE+5p+uPvzMqz4A/ag+DDCmPj5moz6in6A+V9ydPnYcmz4fYJg+W6eVPkrykj4FQZA+qpONPkLqij7uRIg+xKOFPuIGgz5SboA+ZrR7PjaVdj5Of3E+wnJsPspvZz6WdmI+YIddPjSiWD5Sx1M+4PZOPhYxSj4IdkU+6sVAPuggPD42hzc+5PgyPip2Lj4s/yk+IJQlPhY1IT5A4hw+0JsYPtRhFD5+NBA+9hMMPmYACD7i+QM+lAAAPkgp+D14bPA91MroPbhE4T1k2tk9MIzSPTRayz3IRMQ9JEy9PZxwtj1Isq89dBGpPWCOoj1YKZw9bOKVPei5jz0EsIk9CMWDPQDyez14mHA9yH1lPXiiWj2wBlA96KpFPYCPOz3wtDE9UBsoPRjDHj2YrBU9ONgMPRhGBD1A7fc8INTnPKBB2DzwNck8sLG6PKC1rDzgQZ88IFeSPMD1hTygPHQ8AKJdPKAcSDxArTM8wFQgPKATDjzA1Pk7wLPZO0DFuzsACqA7AIOGOwBjXjsALDQ7gGIOOwAQ2joAPKA6AJReOgB2DjoASKA5AHgOOQCADjgAAAAA`),480:Bt(`AAAAAABgNDgAaDQ5APTKOQBiNDoA54w6AN/KOgAKCjuAQTQ7ABVkO4DAjDtAQqo7QI7KOwCj7Ttgvwk8IBAePKDCMzwg1ko8gEljPMAbfTzQJYw8EGyaPOBfqTygALk8sE3JPFBG2jyw6es8IDf+POiWCD1oZhI9sIkcPVAAJz3AyTE9kOU8PUhTSD1oElQ9YCJgPbCCbD3IMnk9EBmDPQzAiT0UjpA93IKXPRCenj1g36U9gEatPRjTtD3UhLw9WFvEPVhWzD1wddQ9RLjcPXwe5T24p+09mFP2Pbgh/z3aCAQ+lpEIPtwqDT521BE+Mo4WPtpXGz42MSA+EholPjYSKj5qGS8+ci80PhxUOT4mhz4+XMhDPn4XST5SdE4+nN5TPh5WWT6a2l4+0mtkPooJaj6As28+dGl1PiYrez4ofIA+XmiDPhBahj4eUYk+Z02MPshOjz4gVZI+S2CVPipwmD6YhJs+dJ2ePpq6oT7m26Q+NwGoPmgqqz5TV64+2oexPtS7tD4g87c+mC27Phhrvj58q8E+ne7EPlo0yD6LfMs+DcfOProT0j5tYtU+ALPYPk8F3D4yWd8+hq7iPiUF5j7pXOk+rLXsPkkP8D6aafM+dsT2Pr0f+j5Fe/0+dWsAP0MZAj/5xgM/hXQFP9MhBz/Qzgg/ansKP44nDD8q0w0/KX4PP3koET8I0hI/wnoUP5YiFj9wyRc/Pm8ZP+4TGz9stxw/plkeP4r6Hz8EmiE/BDgjP3jUJD9MbyY/bggoP82fKT9XNSs/+MgsP6JaLj9B6i8/xHcxPxgDMz8ujDQ/8hI2P1aXNz9GGTk/s5g6P4oVPD+9jz0/Nwc/P+x7QD/K7UE/wlxDP8DIRD+4MUY/mJdHP1H6SD/SWUo/DrZLP/QOTT90ZE4/grZPPwwFUT8EUFI/WpdTPwTbVD/wGlY/EldXP1yPWD++w1k/LPRaP5ggXD/2SF0/OG1eP1CNXz80qWA/1sBhPynUYj8i42M/s+1kP9TzZT929WY/kPJnPxbraD/83mk/Oc5qP8K4az+Lnmw/jH9tP7pbbj8MM28/eAVwP/TScD94m3E/+15yP3Udcz/c1nM/Kot0P1U6dT9W5HU/Jol2P74odz8Ww3c/Jlh4P+vneD9ccnk/c/d5Pyt3ej9+8Xo/ZmZ7P+DVez/kP3w/cKR8P34DfT8MXX0/ErF9P5D/fT+BSH4/4ot+P7DJfj/oAX8/iDR/P45hfz/4iH8/wqp/P+7Gfz953X8/Yu5/P6j5fz9M/38/TP9/P6j5fz9i7n8/ed1/P+7Gfz/Cqn8/94h/P45hfz+INH8/6AF/P7DJfj/ii34/gUh+P5D/fT8SsX0/C119P34DfT9wpHw/5D98P+DVez9mZns/ffF6Pyp3ej9y93k/W3J5P+rneD8mWHg/FcN3P70odz8miXY/VuR1P1Q6dT8qi3Q/3NZzP3Qdcz/6XnI/d5txP/LScD92BXA/CzNvP7pbbj+Lf20/ip5sP8C4az84zmo//N5pPxXraD+P8mc/dvVmP9LzZT+y7WQ/IONjPyfUYj/UwGE/M6lgP1CNXz82bV4/9UhdP5ggXD8r9Fo/vMNZP1qPWD8SV1c/8BpWPwPbVD9Zl1M/AVBSPwgFUT9+tk8/cmROP/EOTT8Mtks/0FlKP076SD+Vl0c/tTFGP77IRD/CXEM/y+1BP+17QD84Bz8/u489P4kVPD+xmDo/RRk5P1SXNz/xEjY/LIw0PxcDMz/CdzE/QOovP6FaLj/3yCw/VDUrP8ufKT9sCCg/SW8mP3XUJD8COCM/ApohP4b6Hz+iWR4/aLccP+oTGz87bxk/bckXP5MiFj/DehQ/CNISP3koET8ofg8/KdMNP44nDD9qewo/z84IP9IhBz+EdAU/+MYDP0IZAj90awA/Qnv9Prof+j5zxPY+lWnzPkQP8D6ntew+5FzpPiAF5j6BruI+LFnfPkgF3D76stg+ZmLVPrQT0j4Gx84+hHzLPlM0yD6e7sQ+e6vBPhhrvj6YLbs+H/O3PtS7tD7Yh7E+UleuPmUqqz40Aag+5NukPpe6oT5xnZ4+loSbPidwmD5IYJU+HFWSPsROjz5jTYw+GlGJPgxahj5aaIM+JHyAPhorez5oaXU+dLNvPn4Jaj7Ga2Q+jtpePhBWWT6c3lM+UnROPn4XST5ayEM+Joc+PhpUOT5yLzQ+ZhkvPjISKj4OGiU+MjEgPtZXGz4ujhY+ctQRPtYqDT6SkQg+1ggEPqwh/z2MU/Y9rKftPXAe5T04uNw9YHXUPUhWzD1MW8Q9xIS8PQjTtD1wRq09UN+lPQCenj3cgpc9FI6QPQzAiT0MGYM9wDJ5PaiCbD1YImA9YBJUPUhTSD2I5Tw9uMkxPUAAJz2oiRw9YGYSPdiWCD0QN/48oOnrPDBG2jygTck8kAC5PMBfqTzwa5o8wCWMPKAbfTxgSWM8ANZKPIDCMzzgDx48QL8JPICi7TtAjso7QEKqO4DAjDuAFGQ7gEE0OwAKCjsA38o6AOeMOgBiNDoA9Mo5AGg0OQBgNDgAAAAA`),270:Bt(`AAAAAAAADzkA/g46ANWgOoDqDjsAN187QKKgO8CC2jugmg484Fc0PCB0XjzAdIY8oNifPFBiuzzQDdk8ENf4PNBcDT1gWB89uFsyPTBkRj3wbls9GHlxPcg/hD2MP5A9LLqcPfCtqT0EGbc9iPnEPYxN0z0UE+I9CEjxPSh1AD7cewg+ArcQPnQlGT4ExiE+fpcqPqaYMz48yDw+9CRGPoKtTz6QYFk+xDxjPr5AbT4Ya3c+Mt2APpoWhj4IYYs+v7uQPgImlj4Mn5s+HCahPmq6pj4yW6w+pgeyPgC/tz5vgL0+KkvDPl0eyT48+c4+8trUPrHC2j6hr+A+86DmPs6V7D5fjfI+0ob4Pk+B/j4CPgI/CzsFP1o3CD+CMgs/GywOP7gjET/yGBQ/XAsXP4/6GT8g5hw/qc0fP8CwIj//jiU//2coP1o7Kz+sCC4/kM8wP6OPMz+CSDY/zfk4PyOjOz8jRD4/ctxAP7NrQz+J8UU/mG1IP4zfSj8LR00/vqNPP1L1UT90O1Q/0nVWPxykWD8Hxlo/RNtcP4jjXj+L3mA/CMxiP7irZD9afWY/qUBoP2r1aT9gm2s/TTJtP/q5bj8wMnA/vJpxP2jzcj8IPHQ/bHR1P2mcdj/Us3c/iLp4P2CweT84lXo/8mh7P3ArfD+W3Hw/THx9P3wKfj8Qh34/+vF+PyhLfz+Qkn8/Jsh/P+Trfz/E/X8/xP1/P+Trfz8myH8/kJJ/PyhLfz/68X4/EId+P3wKfj9MfH0/ltx8P3ArfD/yaHs/OJV6P1+weT+Iung/1LN3P2icdj9sdHU/CDx0P2jzcj+7mnE/MDJwP/q5bj9MMm0/XptrP2r1aT+qQGg/WH1mP7irZD8IzGI/jN5gP4fjXj9C21w/B8ZaPx2kWD/SdVY/cztUP1L1UT+8o08/CkdNP43fSj+YbUg/iPFFP7RrQz9y3EA/JEQ+PySjOz/M+Tg/gkg2P6GPMz+PzzA/rQguP1g7Kz/+Zyg/AI8lP76wIj+ozR8/IeYcP436GT9cCxc/7xgUP7gjET8cLA4/gTILP1k3CD8MOwU/AD4CP1CB/j7Nhvg+Xo3yPs+V7D7uoOY+oK/gPrLC2j7v2tQ+O/nOPmAeyT4nS8M+cIC9Pvu+tz6lB7I+M1usPmi6pj4cJqE+D5+bPgAmlj7Au5A+BGGLPpgWhj4y3YA+EGt3PrxAbT7IPGM+jGBZPoKtTz74JEY+OMg8PqaYMz54lyo+AsYhPnYlGT7+thA+3HsIPip1AD4ASPE9FBPiPZRN0z2E+cQ9BBm3PeitqT0supw9kD+QPcA/hD0YeXE9+G5bPSBkRj24WzI9UFgfPdBcDT0g1/g8wA3ZPEBiuzyw2J88sHSGPCB0XjwAWDQ8gJoOPMCC2jsAoqA7gDZfO4DqDjsA1KA6AP4OOgAADzkAAAAA`),240:Bt(`AAAAAAAoNTkAIjU6ALjLOoACNTtAV407AGfLO6BSCjyggjQ8IDxkPEC7jDwwFKo8wCPKPDDk7DywJwk9YC8dPZCFMj2AJkk9MA5hPWg4ej1UUIo9KCGYPUCMpj0Ij7U93CbFPfhQ1T2ECuY9iFD3PfqPBD7Sug0+LCcXPlzTID6uvSo+YOQ0PqhFPz6u30k+krBUPmi2Xz5C72o+IFl2Pv74gD7m24Y+PNSMPvPgkj76AJk+ODOfPpZ2pT75yas+QiyyPk+cuD7+GL8+KaHFPqczzD5Rz9I++HLZPnId4D6PzeY+IYLtPvk59D7m8/o+XdcAP6A0BD8kkQc/UuwKP5BFDj9JnBE/5O8UP8o/GD9nixs/JNIeP20TIj+vTiU/VoMoP9SwKz+W1i4/DvQxP7EINT/xEzg/RhU7PyYMPj8M+EA/dNhDP9qsRj/AdEk/py9MPxPdTj+MfFE/mQ1UP8mPVj+oAlk/xmVbP7q4XT8Y+18/eyxiP4BMZD/GWmY/8FZoP6VAaj+NF2w/VtttP66Lbz9MKHE/5LByPzAldD/yhHU/6M92P9oFeD+OJnk/1DF6P3wnez9ZB3w/RdF8PxyFfT++In4/D6p+P/cafz9idX8/QLl/P4bmfz8s/X8/LP1/P4bmfz9BuX8/YnV/P/cafz8Pqn4/viJ+PxyFfT9F0Xw/WQd8P3wnez/UMXo/jiZ5P9oFeD/oz3Y/8oR1PzIldD/ksHI/TChxP6+Lbz9W220/jhdsP6VAaj/wVmg/xlpmP4BMZD98LGI/GPtfP7q4XT/GZVs/qAJZP8qPVj+aDVQ/jHxRPxTdTj+oL0w/wHRJP9usRj902EM/DPhAPyYMPj9GFTs/8hM4P7IINT8Q9DE/l9YuP9WwKz9Ygyg/sE4lP28TIj8m0h4/aYsbP80/GD/m7xQ/TJwRP5NFDj9Q7Ao/I5EHP540BD9c1wA/5fP6Pvg59D4ggu0+js3mPnAd4D74ctk+UM/SPqgzzD4qocU+ABm/PlCcuD5CLLI++smrPpd2pT45M58++wCZPvbgkj4/1Iw+6NuGPgH5gD4kWXY+SO9qPnC2Xz6YsFQ+tN9JPrBFPz5o5DQ+tr0qPmTTID4oJxc+zroNPviPBD6EUPc9gArmPfhQ1T3YJsU9CI+1PUCMpj0oIZg9VFCKPWg4ej0wDmE9gCZJPZCFMj1gLx09uCcJPUDk7DzQI8o8QBSqPFC7jDxAPGQ8wII0PMBSCjwAZ8s7gFeNOwADNTsAuMs6ACQ1OgAoNTkAAAAA`),135:Bt(`AAAAAAAQEDqA+w87QNWhO8CqDzwAHGA8kAihPICp2jw4aA49CKwzPTgLXT1EN4U9NN6dPYxsuD1c09Q9qALzPbp0CT7kOho+ZsorPloZPj5yHVE+AMxkPugZeT7k/YY+6rKRPgSmnD4G0ac+py2zPoS1vj4gYso+6CzWPjgP4j5hAu4+q//5PioAAz/P/gg/ZfgOP43pFD/wzho/PqUgPyxpJj99Fyw//6wxP4wmNz8OgTw/hrlBPwHNRj+juEs/qnlQP2YNVT9HcVk/0aJdP6ufYT+VZWU/bvJoPzpEbD8YWW8/TC9yP0DFdD98GXc/tCp5P7z3ej+Qf3w/VcF9P1a8fj8EcH8//Nt/PwAAgD/8238/BHB/P1a8fj9VwX0/kH98P7z3ej+0Knk/fRl3P0DFdD9ML3I/GFlvPzlEbD9u8mg/lGVlP6yfYT/Sol0/RnFZP2YNVT+peVA/pLhLPwLNRj+EuUE/DoE8P4wmNz/9rDE/fRcsPy1pJj8/pSA/784aP4zpFD9l+A4/zv4IPyoAAz+s//k+ZALuPjUP4j7mLNY+ImLKPoG1vj6mLbM+BtGnPv+lnD7ospE+4/2GPu4ZeT74y2Q+cB1RPloZPj5eyis+4joaPrp0CT6wAvM9VNPUPYxsuD043p09PDeFPTALXT0IrDM9QGgOPXCp2jyQCKE8ABxgPKCqDzwA1aE7gPsPOwAQEDoAAAAA`),256:Bt(`AAAAAAAoHzkAIB86APiyOoAGHzuAXXg7ALmyOwAa8zvgox48IJtIPGBsdzwwiJU8kL+xPOBX0DxgTPE8AEwKPZgaHT0QDzE9UCZGPRhdXD3gr3M9jA2GPXjNkj24FaA9POStPeA2vD1oC8s9iF/aPeAw6j3wfPo9oKAFPpI9Dj4AFBc+hCIgPrZnKT4o4jI+XpA8PtxwRj4UglA+dMJaPmowZT5Sym8+jI56PrO9gj6YR4g+GOSNPlKSkz5oUZk+dCCfPo7+pD7M6qo+QuSwPgXqtj4k+7w+rhbDPq47yT4yac8+Qp7VPunZ2z4vG+I+GmHoPrCq7j739vQ+9kT7PtnJAD8Y8QM/uRcHP0A9Cj8wYQ0/C4MQP1aiEz+UvhY/SNcZP/jrHD8q/B8/YwcjPysNJj8IDSk/hAYsPyn5Lj+A5DE/F8g0P3mjNz83djo/3T89PwAAQD8wtkI/AGJFPwoDSD/hmEo/IiNNP2ShTz9GE1I/aHhUP2jQVj/rGlk/lFdbPwqGXT/4pV8/CLdhP+q4Yz9Kq2U/3o1nP1pgaT91Ims/6tNsP3V0bj/UA3A/zIFxPyDucj+XSHQ/+5B1PxrHdj/C6nc/yPt4PwH6eT9E5Xo/br17P1yCfD/wM30/ENJ9P6Fcfj+P034/xjZ/PzmGfz/awX8/n+l/P4T9fz+E/X8/n+l/P9rBfz85hn8/xjZ/P4/Tfj+iXH4/ENJ9P/EzfT9cgnw/br17P0Tlej8B+nk/yft4P8Pqdz8ax3Y//JB1P5hIdD8h7nI/zYFxP9YDcD91dG4/6tNsP3Yiaz9aYGk/341nP0qrZT/quGM/CrdhP/mlXz8Mhl0/lFdbP+waWT9q0FY/aHhUP0YTUj9moU8/IiNNP+KYSj8MA0g/AmJFPzC2Qj///z8/4D89Pzh2Oj96ozc/Gsg0P4LkMT8p+S4/hwYsPwoNKT8rDSY/YwcjPyz8Hz/66xw/SNcZP5a+Fj9YohM/DIMQPzNhDT9CPQo/uhcHPxfxAz/cyQA/+UT7Pvj29D62qu4+HWHoPjAb4j7o2ds+R57VPjRpzz6uO8k+shbDPif7vD4G6rY+SOSwPs/qqj6O/qQ+ciCfPm1RmT5VkpM+F+SNPpxHiD62vYI+jI56Pl7Kbz5yMGU+eMJaPhKCUD7kcEY+ZJA8PijiMj6+Zyk+iCIgPgAUFz6SPQ4+pKAFPvh8+j3cMOo9lF/aPXALyz3gNrw9SOStPcAVoD14zZI9iA2GPfCvcz0gXVw9UCZGPSgPMT2gGh09AEwKPYBM8TzwV9A8kL+xPDCIlTyAbHc8QJtIPOCjHjxAGvM7QLmyO4BdeDsABx87APiyOgAgHzoAKB85AAAAAA==`)},qt={0:1,"-0.05":.951229453086853,"-0.025":.9753099083900452,"0.025":1.0253151655197144,"0.05":1.0512710809707642},Jt={"0.7":Bt(`AACAP52MuD6vR4o8AGLXOA==`),"1.5":Bt(`AACAPyD9TD9PfdI+VZUKPjIC6jxkW307`),3:Bt(`AACAP2Yqcj8g/Uw/mEUbP0990j4wVn8+VZUKPq2chj0yAuo8ggI2PA==`)},Yt=(()=>{let e=[{r0:0,h:540,c0:0,w:960,count:4,least:.02}];for(let t=0;t<7;t++)e.push({r0:Math.floor(t*540/8),h:135,c0:0,w:960,count:3,least:.03});for(let t=0;t<7;t++)e.push({r0:0,h:540,c0:Math.floor(t*960/8),w:240,count:3,least:.03});for(let t=0;t<3;t++)for(let n=0;n<3;n++)e.push({r0:t*540/4,h:270,c0:n*960/4,w:480,count:2,least:.04});return e})();Yt.flatMap(e=>Array.from({length:e.count},()=>e.least)).length;var Xt=e=>{let t=Kt[e];if(!t)throw RangeError(`no Hann window of length ${e} is baked (tools/bake.ts LENGTHS)`);return new Float32Array(t)},Zt=`
















































override W: u32 = 1920u;
override H: u32 = 1080u;
override FULL_LUMA: bool = false;



fn prod(a: f32, b: f32, zero: f32) -> f32 {
  return fma(a, b, zero);
}



fn div(a: f32, b: f32) -> f32 {
  let q = a / b;
  var best = q;
  var err = abs(fma(-q, b, a));
  for (var k = -3; k <= 3; k++) {
    if (k == 0) { continue; }
    let bits = bitcast<i32>(q) + k;
    let c = bitcast<f32>(bits);
    let e = abs(fma(-c, b, a));
    if (e < err || (e == err && (bits & 1) == 0)) {
      best = c;
      err = e;
    }
  }
  return best;
}


fn luma16(rg: u32, ba: u32, weights: vec3f, z: f32) -> f32 {
  let red = prod(f32(rg & 65535u), weights.x, z);
  let green = prod(f32(rg >> 16u), weights.y, z);
  let blue = prod(f32(ba & 65535u), weights.z, z);
  
  return fma(1.0 + z, fma(1.0 + z, red, green), blue);
}


fn half(x: f32) -> u32 {
  let b = bitcast<u32>(x);
  if (b < 0x38800000u) { return u32(round(x * 16777216.0)); }
  return ((b + 0xfffu + ((b >> 13u) & 1u)) >> 13u) - (112u << 10u);
}

fn wordAt(i: u32) -> u32 { return select(i >> 1u, i, FULL_LUMA); }

fn luma(word: u32, i: u32) -> f32 {
  if (FULL_LUMA) { return unpack2x16float(half(bitcast<f32>(word))).x; }
  let pair = unpack2x16float(word);
  return select(pair.x, pair.y, (i & 1u) == 1u);
}




fn samplePosition(i: i32, d: vec2f, end: f32, zero: f32) -> f32 {
  let a = f32(2 * i) - end;
  let sum = fma(2.0, d.x, a);
  let tail = fma(2.0, d.y, fma(2.0, d.x, a - sum));
  let q = clamp(sum / end, -1.0, 1.0);
  
  let r = fma(-q, end, sum) + tail;
  let h = r / end;
  let g = q + clamp(fma(1.0 / end, fma(-h, end, r), h), -1.0, 1.0);
  
  let shifted = fma(1.0 + zero, clamp(g, -1.0, 1.0), 1.0);
  return prod(shifted, end * 0.5, zero);
}


struct Bi { x0: u32, y0: u32, x1: u32, y1: u32, nw: f32, ne: f32, sw: f32, se: f32 }

fn bi(ix: f32, iy: f32) -> Bi {
  let fx = floor(ix);
  let fy = floor(iy);
  let ex = fx + 1.0;
  let ey = fy + 1.0;
  let x0 = u32(fx);
  let y0 = u32(fy);
  return Bi(x0, y0, min(x0 + 1u, W - 1u), min(y0 + 1u, H - 1u),
    (ex - ix) * (ey - iy), (ix - fx) * (ey - iy), (ex - ix) * (iy - fy), (ix - fx) * (iy - fy));
}



fn mix4(b: Bi, nw: f32, ne: f32, sw: f32, se: f32, zero: f32) -> f32 {
  var acc = prod(nw, b.nw, zero);
  acc = fma(ne, b.ne, acc);
  acc = fma(sw, b.sw, acc);
  return fma(se, b.se, acc);
}








fn pin(x: f32, z: f32) -> f32 { return bitcast<f32>(bitcast<u32>(x) | bitcast<u32>(z)); }
fn pmul(a: f32, b: f32, z: f32) -> f32 { return pin(a * b, z); }
fn padd(a: f32, b: f32, z: f32) -> f32 { return pin(a + b, z); }
fn pin3(x: vec3f, z: f32) -> vec3f { return bitcast<vec3f>(bitcast<vec3u>(x) | vec3u(bitcast<u32>(z))); }
fn pin4(x: vec4f, z: f32) -> vec4f { return bitcast<vec4f>(bitcast<vec4u>(x) | vec4u(bitcast<u32>(z))); }


struct Two { hi: f32, lo: f32 }


fn twoSumP(a: f32, b: f32, z: f32) -> Two {
  let s = padd(a, b, z);
  let bv = padd(s, -a, z);
  let av = padd(s, -bv, z);
  return Two(s, padd(padd(a, -av, z), padd(b, -bv, z), z));
}


fn splitP(a: f32, z: f32) -> Two {
  let c = pmul(4097.0, a, z);
  let hi = padd(c, -padd(c, -a, z), z);
  return Two(hi, padd(a, -hi, z));
}


fn twoProdS(a: f32, b: f32, sb: Two, z: f32) -> Two {
  let p = pmul(a, b, z);
  let x = splitP(a, z);
  let e = padd(padd(padd(padd(pmul(x.hi, sb.hi, z), -p, z), pmul(x.hi, sb.lo, z), z), pmul(x.lo, sb.hi, z), z), pmul(x.lo, sb.lo, z), z);
  return Two(p, e);
}



fn twoProdP(a: f32, b: f32, z: f32) -> Two { return twoProdS(a, b, splitP(b, z), z); }




fn inverseOf(m: f32, z: f32) -> f32 {
  var y = padd(pmul(padd(pmul(bitcast<f32>(0x3ea57eb5u), m, z), bitcast<f32>(0xbfba2e8cu), z), m, z), bitcast<f32>(0x4007c1f0u), z);
  y = padd(y, pmul(y, padd(1.0, -pmul(m, y, z), z), z), z);
  return padd(y, pmul(y, padd(1.0, -pmul(m, y, z), z), z), z);
}




fn prcp(b: f32, z: f32) -> f32 {
  let u = bitcast<u32>(b);
  let e = (u >> 23u) & 0xffu;
  let yb = bitcast<u32>(inverseOf(bitcast<f32>((u & 0x7fffffu) | 0x3f800000u), z));
  let ex = i32(yb >> 23u) - (i32(e) - 127);
  let sign = u & 0x80000000u;
  var out = sign | (u32(ex) << 23u) | (yb & 0x7fffffu);
  if (e == 0u) {
    out = sign | 0x7f800000u;
  } else if (e == 255u) {
    if ((u & 0x7fffffu) != 0u) { out = 0x7fc00000u; } else { out = sign; }
  } else if (ex <= 0) {
    out = sign;
  }
  return bitcast<f32>(out);
}


fn divN(a: f32, b: f32, z: f32) -> f32 { return pmul(a, prcp(b, z), z); }








fn divCR(a: f32, b: f32, z: f32) -> f32 {
  let ua = bitcast<u32>(a);
  let ub = bitcast<u32>(b);
  let A = (ua & 0x7fffffu) | 0x800000u;
  let B = (ub & 0x7fffffu) | 0x800000u;
  let under = u32(A < B);
  let mb = bitcast<f32>(B | 0x3f800000u);
  var Q = u32(pmul(bitcast<f32>(((150u + under) << 23u) | (ua & 0x7fffffu)), inverseOf(mb, z), z));
  let R = i32((A << (23u + under)) - Q * B);
  let half = i32(B >> 1u);
  let more = half + i32(B);
  Q = Q + u32(R > half) + u32(R > more) - u32(R < -half) - u32(R < -more);
  let ea = (ua >> 23u) & 0xffu;
  let eb = (ub >> 23u) & 0xffu;
  let sign = (ua ^ ub) & 0x80000000u;
  let ex = i32(ea) - i32(eb) + 127 - i32(under);
  var out = sign | ((u32(ex - 1) << 23u) + Q);
  if (ex >= 255) { out = sign | 0x7f800000u; } else if (ex <= 0) { out = sign; }
  if (ea == 0u || ea == 255u || eb == 0u || eb == 255u) {
    let aNaN = ea == 255u && (ua & 0x7fffffu) != 0u;
    let bNaN = eb == 255u && (ub & 0x7fffffu) != 0u;
    if (aNaN || bNaN || (ea == 255u && eb == 255u) || (ea == 0u && eb == 0u)) {
      out = 0x7fc00000u;
    } else if (ea == 255u || eb == 0u) {
      out = sign | 0x7f800000u;
    } else {
      out = sign;
    }
  }
  return bitcast<f32>(out);
}







fn divOdd(s: f32, n: u32) -> f32 {
  let b = bitcast<u32>(s);
  let e = (b >> 23u) & 0xffu;
  let sign = b & 0x80000000u;
  let k = countTrailingZeros(n);
  let o = n >> min(k, 31u);
  let L = 32u - countLeadingZeros(o);
  let m = (b & 0x7fffffu) | 0x800000u;
  var sh = L;
  if (m >= (o << (24u - L))) { sh = L - 1u; }
  var q: u32;
  if (o < 256u) {
    q = ((m << sh) + (o >> 1u)) / o;
  } else {
    let rb = (m % o) << sh;
    q = ((m / o) << sh) + rb / o + u32(2u * (rb % o) > o);
  }
  let ex = i32(e) - i32(sh) - i32(k) - 1 + i32(q >> 23u);
  var out = sign | (u32(ex) << 23u) | (q & 0x7fffffu);
  if (ex <= 0 || e == 0u) { out = sign; }
  if (e == 255u) { out = b; }
  if (n == 0u) {
    if (e == 0u || (e == 255u && (b & 0x7fffffu) != 0u)) { out = 0x7fc00000u; } else { out = sign | 0x7f800000u; }
  }
  return bitcast<f32>(out);
}








fn pinSqrt(x: f32, z: f32) -> f32 {
  let b = bitcast<u32>(x);
  let e = (b >> 23u) & 0xffu;
  let frac = b & 0x7fffffu;
  var X = frac | 0x800000u;
  var E = i32(e) - 127;
  if (e == 0u) {
    let lz = countLeadingZeros(frac) - 8u;
    X = frac << lz;
    E = -126 - i32(lz);
  }
  let p = u32(E & 1);
  let mx = bitcast<f32>(((127u + p) << 23u) | (X & 0x7fffffu));
  var y = bitcast<f32>(0x5f375a86u - (bitcast<u32>(mx) >> 1u));
  let hx = pmul(0.5, mx, z);
  for (var k = 0; k < 2; k++) { y = pmul(y, padd(1.5, -pmul(hx, pmul(y, y, z), z), z), z); }
  let s0 = pmul(mx, y, z);
  let s = padd(s0, pmul(pmul(0.5, y, z), padd(mx, -pmul(s0, s0, z), z), z), z);
  var C = (clamp(bitcast<u32>(s), 0x3f800000u, 0x3fffffffu) & 0x7fffffu) | 0x800000u;
  let R = i32((X << (23u + p)) - C * C);
  C = C + u32(R > i32(C)) - u32(R <= -i32(C));
  var out = (u32(127 + (E >> 1u)) << 23u) | (C & 0x7fffffu);
  if ((b & 0x7fffffffu) == 0u) {
    out = b;
  } else if ((b >> 31u) == 1u) {
    out = 0x7fc00000u;
  } else if (e == 255u) {
    out = b;
  }
  return bitcast<f32>(out);
}


fn roundOddP(a: f32, b: f32, z: f32) -> f32 {
  let s = twoSumP(a, b, z);
  let u = bitcast<u32>(s.hi);
  var out = u;
  if (s.lo != 0.0 && (u & 1u) == 0u) {
    if ((s.lo > 0.0) == (s.hi > 0.0)) { out = u + 1u; } else { out = u - 1u; }
  }
  return bitcast<f32>(out);
}




fn fmaExact(a: f32, b: f32, c: f32, z: f32) -> f32 {
  let p = twoProdP(a, b, z);
  let t = twoSumP(c, p.hi, z);
  return padd(t.hi, roundOddP(t.lo, p.lo, z), z);
}





fn fmaP(a: f32, b: f32, c: f32, z: f32) -> f32 { return pin(fma(a, b, c), z); }









fn samplePositionP(i: i32, d: vec2f, end: f32, inv: f32, z: f32) -> f32 {
  let a = padd(f32(2 * i), -end, z);
  let sum = padd(padd(d.x, d.x, z), a, z);
  let tail = padd(padd(d.y, d.y, z), padd(padd(d.x, d.x, z), padd(a, -sum, z), z), z);
  let q = clamp(divCR(sum, end, z), -1.0, 1.0);
  let t = twoProdP(q, end, z);
  let r = padd(padd(padd(sum, -t.hi, z), -t.lo, z), tail, z);
  let h = divCR(r, end, z);
  let u = twoProdP(h, end, z);
  let inner = padd(padd(r, -u.hi, z), -u.lo, z);
  let g = padd(q, clamp(fmaExact(inv, inner, h, z), -1.0, 1.0), z);
  return pmul(padd(clamp(g, -1.0, 1.0), 1.0, z), pmul(end, 0.5, z), z);
}




fn wholeP(n: u32, z: f32) -> f32 { return padd(bitcast<f32>(0x4b000000u | n), -8388608.0, z); }





fn luma16P(rg: u32, ba: u32, weights: vec3f, z: f32) -> f32 {
  let red = pmul(wholeP(rg & 65535u, z), weights.x, z);
  let green = pmul(wholeP(rg >> 16u, z), weights.y, z);
  let blue = pmul(wholeP(ba & 65535u, z), weights.z, z);
  return padd(padd(red, green, z), blue, z);
}




fn biP(ix: f32, iy: f32, z: f32) -> Bi {
  let fx = floor(ix);
  let fy = floor(iy);
  let x0 = u32(fx);
  let y0 = u32(fy);
  let west = padd(padd(fx, 1.0, z), -ix, z);
  let east = padd(ix, -fx, z);
  let north = padd(padd(fy, 1.0, z), -iy, z);
  let south = padd(iy, -fy, z);
  return Bi(x0, y0, min(x0 + 1u, W - 1u), min(y0 + 1u, H - 1u), pmul(west, north, z), pmul(east, north, z), pmul(west, south, z),
    pmul(east, south, z));
}





fn mix4P(b: Bi, nw: f32, ne: f32, sw: f32, se: f32, z: f32) -> f32 {
  var acc = pmul(nw, b.nw, z);
  acc = fmaP(ne, b.ne, acc, z);
  acc = fmaP(sw, b.sw, acc, z);
  return fmaP(se, b.se, acc, z);
}




fn halfP(x: f32, z: f32) -> u32 {
  let b = bitcast<u32>(x);
  if (b < 0x38800000u) { return u32(round(pmul(x, 16777216.0, z))); }
  return ((b + 0xfffu + ((b >> 13u) & 1u)) >> 13u) - (112u << 10u);
}



fn lumaP(word: u32, i: u32, z: f32) -> f32 {
  if (FULL_LUMA) { return unpack2x16float(halfP(bitcast<f32>(word), z)).x; }
  let pair = unpack2x16float(word);
  if ((i & 1u) == 1u) { return pair.y; }
  return pair.x;
}
`,Qt=`














override N: u32 = 960u;


override LANES: u32 = 64u;

struct Batch { h: u32, w: u32, bins: u32, mapW: u32, inverse: u32, zero: f32, scale: f32, tiny: f32 }


struct Item { map: u32, r0: u32, c0: u32, mean: u32, a: u32, b: u32, out: u32, p0: u32 }

@group(0) @binding(0) var<uniform> batch: Batch;
@group(0) @binding(1) var<storage, read> items: array<Item>;
@group(0) @binding(2) var<storage, read> perm: array<u32>;      
@group(0) @binding(3) var<storage, read> tw: array<vec2f>;      
@group(0) @binding(4) var<storage, read> maps: array<f32>;      
@group(0) @binding(5) var<storage, read> means: array<f32>;     
@group(0) @binding(6) var<storage, read> hannH: array<f32>;     
@group(0) @binding(7) var<storage, read> hannW: array<f32>;     



@group(0) @binding(8) var<storage, read_write> spec: array<vec4f>;
@group(0) @binding(9) var<storage, read> specA: array<vec4f>;   
@group(0) @binding(10) var<storage, read> specB: array<vec4f>;  
@group(0) @binding(11) var<storage, read_write> surface: array<f32>;  


var<workgroup> lines: array<vec4f, N>;

fn pairs() -> u32 { return (batch.bins + 1u) / 2u; }



fn cmul(a: vec2f, b: vec2f, z: f32) -> vec2f {
  return vec2f(padd(pmul(a.x, b.x, z), -pmul(a.y, b.y, z), z), padd(pmul(a.x, b.y, z), pmul(a.y, b.x, z), z));
}



struct Products { p: vec4f, q: vec4f }
fn products(a: vec4f, b: vec2f, z: f32) -> Products {
  let q = pin4(a.yxwz * b.y, z);
  return Products(pin4(a * b.x, z), vec4f(-q.x, q.y, -q.z, q.w));
}
fn on(a: Products, z: f32) -> vec4f { return pin4(a.p + a.q, z); }
fn back(a: Products, z: f32) -> vec4f { return pin4(a.p - a.q, z); }
fn turn(a: vec4f, b: vec2f, z: f32) -> vec4f { return on(products(a, b, z), z); }

fn twiddle(k: u32, inverse: bool) -> vec2f {
  let t = tw[k];
  return select(t, vec2f(t.x, -t.y), inverse);
}


fn sumTwo(a: vec4f, b: vec4f, z: f32) -> vec4f { return pin4(a + b, z); }

fn sumThree(a: vec4f, b: vec4f, c: vec4f, z: f32) -> vec4f { return sumTwo(sumTwo(a, b, z), c, z); }

fn sumFive(a: vec4f, b: vec4f, c: vec4f, d: vec4f, e: vec4f, z: f32) -> vec4f {
  return sumTwo(sumTwo(sumThree(a, b, c, z), d, z), e, z);
}


struct Halves { a: vec4f, b: vec4f }
fn halves(a: vec4f, b: vec4f, half: f32, z: f32) -> Halves {
  let q = pin4(b.yxwz * half, z);
  return Halves(sumTwo(a, b, z), sumTwo(a, sumTwo(-b, vec4f(-q.x, q.y, -q.z, q.w), z), z));
}

fn storeFour(at: u32, m: u32, u: Halves, v: Halves, k: u32, inverse: bool, z: f32) {
  let half = twiddle(N / 2u, inverse).y;
  var c = v.a;
  if (m > 1u) { c = turn(c, twiddle(k, inverse), z); }
  let x = halves(u.a, c, half, z);
  let y = halves(u.b, turn(v.b, twiddle(k + N / 4u, inverse), z), half, z);
  lines[at] = x.a;
  lines[at + m] = y.a;
  lines[at + 2u * m] = x.b;
  lines[at + 3u * m] = y.b;
}





fn radixTwoThree(li: u32, inverse: bool, start: u32) {
  let z = batch.zero;
  let half = twiddle(N / 2u, inverse).y;
  var rest = N / start;
  var m = start;
  
  while (rest % 4u == 0u) {
    rest /= 4u;
    for (var g = li; g < N / 4u; g += LANES) {
      let j = g & (m - 1u);
      let at = 4u * g - 3u * j;
      var b = lines[at + m];
      var d = lines[at + 3u * m];
      if (m > 1u) {
        let w = twiddle(2u * j * rest, inverse);
        b = turn(b, w, z);
        d = turn(d, w, z);
      }
      let u = halves(lines[at], b, half, z);
      let v = halves(lines[at + 2u * m], d, half, z);
      storeFour(at, m, u, v, j * rest, inverse, z);
    }
    workgroupBarrier();
    m *= 4u;
  }
  if (rest % 2u == 0u) {
    rest /= 2u;
    for (var g = li; g < N / 2u; g += LANES) {
      let j = g & (m - 1u);
      let at = 2u * g - j;
      var b = lines[at + m];
      if (m > 1u) { b = turn(b, twiddle(j * rest, inverse), z); }
      let x = halves(lines[at], b, half, z);
      lines[at] = x.a;
      lines[at + m] = x.b;
    }
    workgroupBarrier();
    m *= 2u;
  }
  while (rest > 1u && rest % 3u == 0u) {
    rest /= 3u;
    let w1 = twiddle(N / 3u, inverse);
    for (var g = li; g < N / 3u; g += LANES) {
      let j = g % m;
      let at = 3u * g - 2u * j;
      let a = lines[at];
      let b = turn(lines[at + m], twiddle(j * rest, inverse), z);
      let c = turn(lines[at + 2u * m], twiddle(2u * j * rest, inverse), z);
      let b1 = products(b, w1, z);
      let c1 = products(c, w1, z);
      lines[at] = sumThree(a, b, c, z);
      lines[at + m] = sumThree(a, on(b1, z), back(c1, z), z);
      lines[at + 2u * m] = sumThree(a, back(b1, z), on(c1, z), z);
    }
    workgroupBarrier();
    m *= 3u;
  }
}


struct Five { a: vec4f, b: vec4f, c: vec4f, d: vec4f, e: vec4f }
fn finishFive(j: u32, inverse: bool, lowBins: bool) -> Five {
  let stride = N / 5u;
  let z = batch.zero;
  let w1 = twiddle(stride, inverse);
  let w2 = twiddle(2u * stride, inverse);
  let a = lines[j];
  let b = turn(lines[j + stride], twiddle(j, inverse), z);
  let c = turn(lines[j + 2u * stride], twiddle(2u * j, inverse), z);
  let d = turn(lines[j + 3u * stride], twiddle(3u * j, inverse), z);
  let e = turn(lines[j + 4u * stride], twiddle(4u * j, inverse), z);
  let b1 = products(b, w1, z);
  let b2 = products(b, w2, z);
  let c1 = products(c, w1, z);
  let c2 = products(c, w2, z);
  let d1 = products(d, w1, z);
  let d2 = products(d, w2, z);
  let e1 = products(e, w1, z);
  let e2 = products(e, w2, z);
  var f: Five;
  f.a = sumFive(a, b, c, d, e, z);
  f.b = sumFive(a, on(b1, z), on(c2, z), back(d2, z), back(e1, z), z);
  f.c = sumFive(a, on(b2, z), back(c1, z), on(d1, z), back(e2, z), z);
  if (!lowBins) {
    f.d = sumFive(a, back(b2, z), on(c1, z), back(d1, z), on(e2, z), z);
    f.e = sumFive(a, back(b1, z), back(c2, z), on(d2, z), on(e1, z), z);
  }
  return f;
}

fn transform(li: u32, inverse: bool) {
  radixTwoThree(li, inverse, 1u);
  if (N % 5u == 0u) {
    let stride = N / 5u;
    for (var g = li; g < stride; g += LANES) {
      let f = finishFive(g, inverse, false);
      lines[g] = f.a;
      lines[g + stride] = f.b;
      lines[g + 2u * stride] = f.c;
      lines[g + 3u * stride] = f.d;
      lines[g + 4u * stride] = f.e;
    }
    workgroupBarrier();
  }
}



@group(0) @binding(8) var<storage, read_write> binsOut: array<vec2f>;
fn storeBin(first: u32, next: u32, i: u32, v: vec4f) {
  let at = 2u * (first + (i / 2u) * batch.h) + (i % 2u);
  binsOut[at] = v.xy;
  if (next != 0u) { binsOut[at + 2u] = v.zw; }
}





fn windowedAt(row: u32, next: u32, x: u32, hy: vec2f, mean: f32, z: f32) -> vec4f {
  let hw = hannW[x];
  return vec4f(pmul(padd(maps[row + x], -mean, z), pmul(hy.x, hw, z), z), z,
    pmul(padd(maps[row + next * batch.mapW + x], -mean, z), pmul(hy.y, hw, z), z), z);
}



@compute @workgroup_size(LANES)
fn rowsForward(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) li: u32) {
  let y = 2u * wg.x;
  let next = min(y + 1u, batch.h - 1u) - y;
  let it = items[wg.y];
  let z = batch.zero;
  let mean = means[it.mean];
  let hy = vec2f(hannH[y], hannH[y + next]);
  let row = it.map + (it.r0 + y) * batch.mapW + it.c0;
  for (var g = li; g < N / 4u; g += LANES) {
    let x = perm[4u * g];
    let a = windowedAt(row, next, x, hy, mean, z);
    let b = windowedAt(row, next, x + N / 2u, hy, mean, z);
    let c = windowedAt(row, next, x + N / 4u, hy, mean, z);
    let d = windowedAt(row, next, x + 3u * (N / 4u), hy, mean, z);
    let half = twiddle(N / 2u, false).y;
    storeFour(4u * g, 1u, halves(a, b, half, z), halves(c, d, half, z), 0u, false, z);
  }
  workgroupBarrier();
  radixTwoThree(li, false, 4u);
  let first = it.out * pairs() * batch.h + y;
  let stride = N / 5u;
  for (var g = li; g < stride; g += LANES) {
    let f = finishFive(g, false, true);
    storeBin(first, next, g, f.a);
    storeBin(first, next, g + stride, f.b);
    if (g + 2u * stride < 2u * pairs()) { storeBin(first, next, g + 2u * stride, f.c); }
  }
}


@compute @workgroup_size(LANES)
fn cols(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) li: u32) {
  let first = (items[wg.y].out * pairs() + wg.x) * batch.h;
  for (var i = li; i < N; i += LANES) { lines[i] = spec[first + perm[i]]; }
  workgroupBarrier();
  transform(li, batch.inverse == 1u);
  for (var i = li; i < N; i += LANES) { spec[first + i] = lines[i]; }
}




fn cross(fa: vec2f, fb: vec2f, z: f32) -> vec2f {
  let c = cmul(fb, vec2f(fa.x, -fa.y), z);
  let mag = padd(pinSqrt(padd(pmul(c.x, c.x, z), pmul(c.y, c.y, z), z), z), batch.tiny, z);
  let inv = divCR(1.0, mag, z);
  return vec2f(pmul(c.x, inv, z), pmul(c.y, inv, z));
}


@compute @workgroup_size(LANES)
fn crossCols(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) li: u32) {
  let it = items[wg.y];
  let z = batch.zero;
  let firstA = (it.a * pairs() + wg.x) * batch.h;
  let firstB = (it.b * pairs() + wg.x) * batch.h;
  for (var i = li; i < N; i += LANES) {
    let a = specA[firstA + perm[i]];
    let b = specB[firstB + perm[i]];
    lines[i] = vec4f(cross(a.xy, b.xy, z), cross(a.zw, b.zw, z));
  }
  workgroupBarrier();
  transform(li, batch.inverse == 1u);
  for (var i = li; i < N; i += LANES) { spec[(it.out * batch.h + i) * pairs() + wg.x] = lines[i]; }
}



@compute @workgroup_size(LANES)
fn scaleColumns(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) li: u32) {
  let it = items[wg.y];
  let z = batch.zero;
  let firstA = (it.a * pairs() + wg.x) * batch.h;
  let firstB = (it.b * pairs() + wg.x) * batch.h;
  for (var i = li; i < N; i += LANES) { lines[i] = specB[firstB + perm[i]]; }
  workgroupBarrier();
  transform(li, false);
  var bins: array<vec4f, 5>;
  for (var k = 0u; k < 5u; k++) {
    let i = li + k * LANES;
    if (i < N) {
      let y = perm[i];
      let a = specA[firstA + y];
      let b = lines[y];
      bins[k] = vec4f(cross(a.xy, b.xy, z), cross(a.zw, b.zw, z));
    }
  }
  workgroupBarrier();
  for (var k = 0u; k < 5u; k++) {
    let i = li + k * LANES;
    if (i < N) { lines[i] = bins[k]; }
  }
  workgroupBarrier();
  transform(li, true);
  for (var i = li; i < N; i += LANES) { spec[(it.out * batch.h + i) * pairs() + wg.x] = lines[i]; }
}

fn storeReal(at: u32, next: u32, v: vec4f) {
  surface[at] = pmul(v.x, batch.scale, batch.zero);
  if (next != 0u) { surface[at + N] = pmul(v.z, batch.scale, batch.zero); }
}

fn mirroredAt(row: u32, next: u32, k: u32) -> vec4f {
  let mirrored = k >= batch.bins;
  let x = select(k, N - k, mirrored);
  let a = spec[row + x / 2u];
  let b = spec[row + next * pairs() + x / 2u];
  let v = select(vec4f(a.xy, b.xy), vec4f(a.zw, b.zw), x % 2u == 1u);
  return select(v, vec4f(v.x, -v.y, v.z, -v.w), mirrored);
}

fn inversePair(row: u32, next: u32, li: u32) {
  let z = batch.zero;
  for (var g = li; g < N / 4u; g += LANES) {
    let x = perm[4u * g];
    let a = mirroredAt(row, next, x);
    let b = mirroredAt(row, next, x + N / 2u);
    let c = mirroredAt(row, next, x + N / 4u);
    let d = mirroredAt(row, next, x + 3u * (N / 4u));
    let half = twiddle(N / 2u, true).y;
    storeFour(4u * g, 1u, halves(a, b, half, z), halves(c, d, half, z), 0u, true, z);
  }
  workgroupBarrier();
  radixTwoThree(li, true, 4u);
}


@compute @workgroup_size(LANES)
fn rowsInverse(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) li: u32) {
  let y = 2u * wg.x;
  let next = min(y + 1u, batch.h - 1u) - y;
  let it = items[wg.y];
  let row = (it.out * batch.h + y) * pairs();
  inversePair(row, next, li);
  let out = (it.out * batch.h + y) * N;
  let stride = N / 5u;
  for (var g = li; g < stride; g += LANES) {
    let f = finishFive(g, true, false);
    storeReal(out + g, next, f.a);
    storeReal(out + g + stride, next, f.b);
    storeReal(out + g + 2u * stride, next, f.c);
    storeReal(out + g + 3u * stride, next, f.d);
    storeReal(out + g + 4u * stride, next, f.e);
  }
}








var<workgroup> rowSums: array<f32, 540>;

fn four(i: u32) -> vec4f { return vec4f(maps[i], maps[i + 1u], maps[i + 2u], maps[i + 3u]); }

@compute @workgroup_size(256)
fn windowMeans(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) li: u32) {
  let it = items[wg.x];
  let z = batch.zero;
  for (var y = li; y < batch.h; y += 256u) {
    let row = it.map + (it.r0 + y) * batch.mapW + it.c0;
    var s = z;
    for (var x = 0u; x < batch.w; x += 16u) {
      let a = four(row + x);
      let b = four(row + x + 4u);
      let c = four(row + x + 8u);
      let d = four(row + x + 12u);
      s = padd(padd(padd(padd(s, a.x, z), a.y, z), a.z, z), a.w, z);
      s = padd(padd(padd(padd(s, b.x, z), b.y, z), b.z, z), b.w, z);
      s = padd(padd(padd(padd(s, c.x, z), c.y, z), c.z, z), c.w, z);
      s = padd(padd(padd(padd(s, d.x, z), d.y, z), d.z, z), d.w, z);
    }
    rowSums[y] = s;
  }
  workgroupBarrier();
  if (li == 0u) {
    var s = z;
    
    var y = 0u;
    while (y + 8u <= batch.h) {
      let a = vec4f(rowSums[y], rowSums[y + 1u], rowSums[y + 2u], rowSums[y + 3u]);
      let b = vec4f(rowSums[y + 4u], rowSums[y + 5u], rowSums[y + 6u], rowSums[y + 7u]);
      s = padd(padd(padd(padd(s, a.x, z), a.y, z), a.z, z), a.w, z);
      s = padd(padd(padd(padd(s, b.x, z), b.y, z), b.z, z), b.w, z);
      y += 8u;
    }
    for (; y < batch.h; y++) { s = padd(s, rowSums[y], z); }
    surface[it.mean] = divOdd(s, batch.h * batch.w);
  }
}



@group(0) @binding(11) var<storage, read_write> rowPeaks: array<vec2u>;
@group(0) @binding(12) var<storage, read_write> zoomSlots: array<vec4f>;
var<workgroup> scaleMaxima: array<vec2u, 64>;

fn betterScale(a: vec2u, b: vec2u) -> vec2u {
  let x = bitcast<f32>(a.x);
  let y = bitcast<f32>(b.x);
  return select(a, b, y > x || (y == x && b.y < a.y));
}

fn scaleMaximum(li: u32, best: vec2u) {
  scaleMaxima[li] = best;
  workgroupBarrier();
  for (var s = 32u; s > 0u; s >>= 1u) {
    if (li < s) { scaleMaxima[li] = betterScale(scaleMaxima[li], scaleMaxima[li + s]); }
    workgroupBarrier();
  }
}

fn realPair(v: vec4f) -> vec2f {
  return vec2f(pmul(v.x, batch.scale, batch.zero), pmul(v.z, batch.scale, batch.zero));
}

@compute @workgroup_size(64)
fn scaleRows(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) li: u32) {
  let y = 2u * wg.x;
  inversePair((wg.y * batch.h + y) * pairs(), 1u, li);
  let stride = N / 5u;
  var best = vec2u(bitcast<u32>(-3.0e38f), 0xffffffffu);
  for (var g = li; g < stride; g += LANES) {
    let f = finishFive(g, true, false);
    let a = realPair(f.a);
    let b = realPair(f.b);
    let c = realPair(f.c);
    let d = realPair(f.d);
    let e = realPair(f.e);
    let hi = max(max(max(a, b), max(c, d)), e);
    let value = max(hi.x, hi.y);
    let top = hi.x >= hi.y;
    let mask = vec4f(value) == select(vec4f(a.y, b.y, c.y, d.y), vec4f(a.x, b.x, c.x, d.x), top);
    let offset = countTrailingZeros(16u | dot(vec4u(mask), vec4u(1u, 2u, 4u, 8u)));
    let index = (y + select(1u, 0u, top)) * N + g + offset * stride;
    best = betterScale(best, vec2u(bitcast<u32>(value), index));
  }
  scaleMaximum(li, best);
  if (li == 0u) { rowPeaks[wg.y * (batch.h / 2u) + wg.x] = scaleMaxima[0]; }
}

fn finalPair(x: u32) -> vec2f {
  let stride = N / 5u;
  let f = finishFive(x % stride, true, false);
  switch (x / stride) {
    case 0u: { return realPair(f.a); }
    case 1u: { return realPair(f.b); }
    case 2u: { return realPair(f.c); }
    case 3u: { return realPair(f.d); }
    default: { return realPair(f.e); }
  }
}

@compute @workgroup_size(64)
fn scalePeak(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) li: u32) {
  let rows = batch.h / 2u;
  var best = rowPeaks[wg.x * rows + li];
  for (var part = li + LANES; part < rows; part += LANES) {
    best = betterScale(best, rowPeaks[wg.x * rows + part]);
  }
  scaleMaximum(li, best);
  let peak = scaleMaxima[0];
  let x = peak.y % N;
  let y = peak.y / N;
  let above = (y + batch.h - 1u) % batch.h;
  let below = (y + 1u) % batch.h;
  let row = wg.x * batch.h;
  
  inversePair((row + min(above, below)) * pairs(), max(above, below) - min(above, below), li);
  var vertical = vec2f(0.0);
  if (li == 0u) {
    let v = finalPair(x);
    vertical = select(v.yx, v, above < below);
  }
  workgroupBarrier();
  inversePair((row + y) * pairs(), 0u, li);
  if (li == 0u) {
    let lo = finalPair((x + N - 1u) % N).x;
    let hi = finalPair((x + 1u) % N).x;
    let centre = finalPair(x).x;
    let dx = peakAxis(x, lo, centre, hi, 480.0, 240.0, -1.0e-9, batch.zero);
    let dy = peakAxis(y, vertical.x, centre, vertical.y, 270.0, 135.0, -1.0e-9, batch.zero);
    let far = abs(dx) > 160.0 || abs(dy) > 90.0;
    zoomSlots[64u + wg.x] = vec4f(dx, dy, select(centre, -1.0, far), 0.0);
  }
}
`,$t=`










struct Size { w: u32, h: u32, count: u32, zero: f32, first: u32, p0: u32, p1: u32, p2: u32 }   

@group(0) @binding(0) var<storage, read> frame: array<u32>;   
@group(0) @binding(1) var<storage, read> src: array<f32>;     
@group(0) @binding(1) var<storage, read> fours: array<vec4f>; 
@group(0) @binding(2) var<storage, read_write> dst: array<f32>;
@group(0) @binding(3) var<uniform> size: Size;
@group(0) @binding(4) var<storage, read> places: array<f32>;  



fn frameAt(x: u32, y: u32) -> f32 {
  let i = y * W + x;
  let pair = unpack2x16float(frame[i >> 1u]);
  return select(pair.x, pair.y, (i & 1u) == 1u);
}


@compute @workgroup_size(16, 16)
fn halveFrame(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= W / 2u || g.y >= H / 2u) { return; }
  let z = size.zero;
  let x = 2u * g.x;
  let y = 2u * g.y;
  let s = padd(padd(padd(frameAt(x, y), frameAt(x + 1u, y), z), frameAt(x, y + 1u), z), frameAt(x + 1u, y + 1u), z);
  dst[g.y * (W / 2u) + g.x] = pmul(s, 0.25, z);
}


@compute @workgroup_size(16, 16)
fn halveMap(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= size.w || g.y >= size.h) { return; }
  let z = size.zero;
  let w2 = 2u * size.w;
  let i = 2u * g.y * w2 + 2u * g.x;
  let s = padd(padd(padd(src[i], src[i + 1u], z), src[i + w2], z), src[i + w2 + 1u], z);
  dst[g.y * size.w + g.x] = pmul(s, 0.25, z);
}



@compute @workgroup_size(4, 16)
fn highpass(@builtin(global_invocation_id) g: vec3u) {
  let stride = size.w / 4u;
  if (g.x >= stride || g.y >= size.h) { return; }
  let z = size.zero;
  let r0 = max(g.y, 4u) - 4u;
  let r1 = min(g.y + 4u, size.h - 1u);
  var s = vec4f(z);
  for (var r = r0; r <= r1; r++) {
    let i = r * stride + g.x;
    var a = vec4f(0.0);
    var c = vec4f(0.0);
    if (g.x > 0u) { a = fours[i - 1u]; }
    let b = fours[i];
    if (g.x + 1u < stride) { c = fours[i + 1u]; }
    s = pin4(s + a, z);
    s = pin4(s + vec4f(a.yzw, b.x), z);
    s = pin4(s + vec4f(a.zw, b.xy), z);
    s = pin4(s + vec4f(a.w, b.xyz), z);
    s = pin4(s + b, z);
    s = pin4(s + vec4f(b.yzw, c.x), z);
    s = pin4(s + vec4f(b.zw, c.xy), z);
    s = pin4(s + vec4f(b.w, c.xyz), z);
    s = pin4(s + c, z);
  }
  let i = g.y * stride + g.x;
  let own = fours[i];
  
  if (g.x > 0u && g.x + 1u < stride && r1 - r0 == 8u) {
    for (var k = 0u; k < 4u; k++) { dst[4u * i + k] = padd(own[k], -divOdd(s[k], 81u), z); }
    return;
  }
  for (var k = 0u; k < 4u; k++) {
    let x = 4u * g.x + k;
    let cols = min(x + 4u, size.w - 1u) - (max(x, 4u) - 4u) + 1u;
    dst[4u * i + k] = padd(own[k], -divOdd(s[k], (r1 - r0 + 1u) * cols), z);
  }
}


fn mean3(x: u32, y: u32, z: f32) -> f32 {
  let r0 = max(i32(y) - 1, 0);
  let r1 = min(i32(y) + 1, i32(H) - 1);
  let c0 = max(i32(x) - 1, 0);
  let c1 = min(i32(x) + 1, i32(W) - 1);
  var s = z;
  for (var r = r0; r <= r1; r++) {
    for (var c = c0; c <= c1; c++) {
      s = padd(s, frameAt(u32(c), u32(r)), z);
    }
  }
  return divOdd(s, u32((r1 - r0 + 1) * (c1 - c0 + 1)));
}

@compute @workgroup_size(16, 16)
fn means(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= W || g.y >= H) { return; }
  dst[g.y * W + g.x] = mean3(g.x, g.y, size.zero);
}



fn bilinear(w: u32, h: u32, ix: f32, iy: f32, z: f32) -> f32 {
  let fx = floor(ix);
  let fy = floor(iy);
  let x0 = u32(fx);
  let y0 = u32(fy);
  let x1 = min(x0 + 1u, w - 1u);
  let y1 = min(y0 + 1u, h - 1u);
  let ex = padd(fx, 1.0, z);
  let ey = padd(fy, 1.0, z);
  let west = padd(ex, -ix, z);
  let east = padd(ix, -fx, z);
  let north = padd(ey, -iy, z);
  let south = padd(iy, -fy, z);
  var acc = pmul(src[y0 * w + x0], pmul(west, north, z), z);
  acc = fmaP(src[y0 * w + x1], pmul(east, north, z), acc, z);
  acc = fmaP(src[y1 * w + x0], pmul(west, south, z), acc, z);
  return fmaP(src[y1 * w + x1], pmul(east, south, z), acc, z);
}


@compute @workgroup_size(16, 4)
fn zoomed(@builtin(global_invocation_id) g: vec3u) {
  let x = g.x * 4u;
  if (x >= size.w || g.y >= size.h) { return; }
  let j = g.z + size.first;
  let ix = j * size.w + x;
  let iy = places[size.count * size.w + j * size.h + g.y];
  let at = (j * size.h + g.y) * size.w + x;
  dst[at] = bilinear(size.w, size.h, places[ix], iy, size.zero);
  dst[at + 1u] = bilinear(size.w, size.h, places[ix + 1u], iy, size.zero);
  dst[at + 2u] = bilinear(size.w, size.h, places[ix + 2u], iy, size.zero);
  dst[at + 3u] = bilinear(size.w, size.h, places[ix + 3u], iy, size.zero);
}
`,en=`

fn peakAxis(at: u32, lo: f32, mid: f32, hi: f32, extent: f32, half: f32, tiny: f32, z: f32) -> f32 {
  let d = padd(padd(lo, -pmul(2.0, mid, z), z), hi, z);
  let delta = clamp(divCR(padd(lo, -hi, z), min(pmul(2.0, d, z), tiny), z), -0.5, 0.5);
  var t = padd(padd(wholeP(at, z), delta, z), half, z);
  if (t >= extent) { t = padd(t, -extent, z); }
  return padd(t, -half, z);
}
`,tn=`











const TILE: u32 = 2048u;
const LANES: u32 = 256u;
const RUN: u32 = TILE / LANES;
const MOST: u32 = 4u;


struct Peaks { h: u32, w: u32, count: u32, tiles: u32, zero: f32, tiny: f32, halfW: f32, halfH: f32, thirdW: f32, thirdH: f32, p0: u32, p1: u32 }

struct Item { surface: u32, slot: u32, p0: u32, p1: u32 }

@group(0) @binding(0) var<uniform> peaks: Peaks;
@group(0) @binding(1) var<storage, read> items: array<Item>;
@group(0) @binding(2) var<storage, read> surface: array<f32>;
@group(0) @binding(2) var<storage, read> fours: array<vec4f>;        
@group(0) @binding(3) var<storage, read_write> best: array<vec2u>;   
@group(0) @binding(4) var<storage, read_write> slots: array<vec4f>;  

struct Four { h: vec4f, i: vec4u }
const EMPTY = Four(vec4f(-3.0e38), vec4u(0xffffffffu));
var<workgroup> heights: array<vec4f, 256>;
var<workgroup> indices: array<vec4u, 256>;

fn better(v: f32, i: u32, u: f32, j: u32) -> bool {
  return v > u || (v == u && i < j);
}


fn compare(a: vec2f, i: vec2u, b: vec2f, j: vec2u) -> Four {
  let useB = (b > a) | ((b == a) & (j < i));
  return Four(vec4f(select(a, b, useB), select(b, a, useB)), vec4u(select(i, j, useB), select(j, i, useB)));
}


fn finish(p: Four) -> Four {
  let q = compare(p.h.xy, p.i.xy, p.h.zw, p.i.zw);
  let s = compare(q.h.xz, q.i.xz, q.h.yw, q.i.yw);
  return Four(s.h.xzyw, s.i.xzyw);
}

fn order(v: vec4f, first: u32) -> Four {
  let i = vec4u(first) + vec4u(0u, 1u, 2u, 3u);
  
  let p = compare(v.xz, i.xz, v.yw, i.yw);
  return finish(Four(p.h.xzwy, p.i.xzwy));
}


fn combine(a: Four, b: Four) -> Four {
  let h = b.h.wzyx;
  let i = b.i.wzyx;
  let useB = (h > a.h) | ((h == a.h) & (i < a.i));
  return finish(Four(select(a.h, h, useB), select(a.i, i, useB)));
}

fn reduce(li: u32) {
  for (var s = LANES / 2u; s > 0u; s = s / 2u) {
    if (li < s) {
      let j = li + s;
      if (peaks.count == 1u) {
        if (better(heights[j].x, indices[j].x, heights[li].x, indices[li].x)) {
          heights[li].x = heights[j].x;
          indices[li].x = indices[j].x;
        }
      } else {
        let q = combine(Four(heights[li], indices[li]), Four(heights[j], indices[j]));
        heights[li] = q.h;
        indices[li] = q.i;
      }
    }
    workgroupBarrier();
  }
}

fn at(base: u32, y: i32, x: i32) -> f32 {
  let h = i32(peaks.h);
  let w = i32(peaks.w);
  let row = select(select(y, y + h, y < 0), y - h, y >= h);
  let col = select(select(x, x + w, x < 0), x - w, x >= w);
  return surface[base + u32(row) * peaks.w + u32(col)];
}


fn widest(a: vec4f, b: vec4f, c: vec4f) -> vec4f {
  return max(max(max(vec4f(a.zw, b.xy), vec4f(a.w, b.xyz)), b), max(vec4f(b.yzw, c.x), vec4f(b.zw, c.xy)));
}

@compute @workgroup_size(256)
fn tiles(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) li: u32) {
  let it = items[wg.y];
  let size = peaks.h * peaks.w;
  var picked = EMPTY;
  
  let first = wg.x * TILE + li * RUN;
  if (first < size) {
    let base = it.surface * (size / 4u);
    let first4 = base + first / 4u;
    let own = array<vec4f, 2>(fours[first4], fours[first4 + 1u]);
    let hi = max(own[0], own[1]);
    let v = max(max(hi.x, hi.y), max(hi.z, hi.w));
    if (peaks.count == 1u && v > -1.0) {
      
      let same = dot(vec4u(own[0] == vec4f(v)), vec4u(1u, 2u, 4u, 8u)) + dot(vec4u(own[1] == vec4f(v)), vec4u(16u, 32u, 64u, 128u));
      picked.h.x = v;
      picked.i.x = first + firstTrailingBit(same);
    } else {
      let y = first / peaks.w;
      let x = first % peaks.w;
      let stride = peaks.w / 4u;
      let row = base + y * stride;
      let cols = vec4u(select(x, peaks.w, x == 0u) - 4u, x, x + 4u, select(x + 8u, 0u, x + 8u == peaks.w)) / 4u;
      
      var m = array<vec4f, 4>(fours[row + cols.x], own[0], own[1], fours[row + cols.w]);
      for (var d = 1u; d < 5u; d++) {
        let near = base + ((y + select(d, peaks.h + d - 5u, d > 2u)) % peaks.h) * stride;
        for (var c = 0u; c < 4u; c++) { m[c] = max(m[c], fours[near + cols[c]]); }
      }
      let a = select(own[0], vec4f(-1.0), own[0] < widest(m[0], m[1], m[2]));
      let b = select(own[1], vec4f(-1.0), own[1] < widest(m[1], m[2], m[3]));
      picked = combine(order(a, first), order(b, first + 4u));
    }
  }
  heights[li] = picked.h;
  indices[li] = picked.i;
  workgroupBarrier();
  reduce(li);
  if (li == 0u) {
    for (var r = 0u; r < peaks.count; r++) {
      best[(wg.y * peaks.tiles + wg.x) * MOST + r] = vec2u(bitcast<u32>(heights[0][r]), indices[0][r]);
    }
  }
}

@compute @workgroup_size(256)
fn merge(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) li: u32) {
  let it = items[wg.x];
  var picked = EMPTY;
  
  if (li < peaks.tiles) {
    for (var r = 0u; r < peaks.count; r++) {
      let b = best[(wg.x * peaks.tiles + li) * MOST + r];
      picked.h[r] = bitcast<f32>(b.x);
      picked.i[r] = b.y;
    }
  }
  heights[li] = picked.h;
  indices[li] = picked.i;
  workgroupBarrier();
  reduce(li);
  if (li == 0u) {
    let base = it.surface * peaks.h * peaks.w;
    let z = peaks.zero;
    let w = wholeP(peaks.w, z);
    let h = wholeP(peaks.h, z);
    for (var r = 0u; r < peaks.count; r++) {
      let i = indices[0][r];
      let ys = i32(i / peaks.w);
      let xs = i32(i % peaks.w);
      let centre = at(base, ys, xs);
      let dx = peakAxis(u32(xs), at(base, ys, xs - 1), centre, at(base, ys, xs + 1), w, peaks.halfW, peaks.tiny, z);
      let dy = peakAxis(u32(ys), at(base, ys - 1, xs), centre, at(base, ys + 1, xs), h, peaks.halfH, peaks.tiny, z);
      let far = abs(dx) > peaks.thirdW || abs(dy) > peaks.thirdH;
      slots[it.slot + r] = vec4f(dx, dy, select(heights[0][r], -1.0, far), 0.0);
    }
  }
}
`,nn=e=>{let t=[];for(let n of[2,3,5])for(;e%n===0;)t.push(n),e/=n;if(e!==1)throw Error(`a length that is not 2^a 3^b 5^c`);return t},rn=e=>{let t=nn(e),n=new Uint32Array(e),r=1;for(let i of t){let t=e/(r*i);for(let e=1;e<i;e++)for(let i=0;i<r;i++)n[e*r+i]=n[i]+e*t;r*=i}return n},an=e=>{let t=Gt[e];if(!t)throw RangeError(`no twiddles of length ${e} are baked (tools/bake.ts LENGTHS)`);return new Float32Array(t)},on=[{h:540,w:960},{h:135,w:960},{h:540,w:240},{h:270,w:480}],sn=(e,t)=>on.findIndex(n=>n.h===e&&n.w===t);Yt.map((e,t)=>({shape:sn(e.h,e.w),slot:Yt.slice(0,t).filter(t=>t.h===e.h&&t.w===e.w).length}));var cn=e=>Math.ceil(e/2),ln=e=>e/2+1,un=(e,t)=>e*cn(ln(t))*16,dn=[Zt,en,Qt].join(`
`);Zt+``+$t,[Zt,en,tn].join(`
`);var fn=(e,t,n,r=``)=>{let i=t===`windowMeans`?{}:{N:n,LANES:n<540?64:128};return At(e,`${r}${t} ${n}`,dn,i,t)},pn=`






const SH: u32 = 270u;
const SW: u32 = 480u;
const LH: u32 = 135u;
const LW: u32 = 240u;
const GH: u32 = 16u;
const GW: u32 = 30u;
const BLOCKS: u32 = 480u;
const SMALL_WORDS: u32 = 194400u;  
const LUMA: u32 = 32400u;


const MOST: u32 = 148u;


const OFFER: u32 = 456u;
const TOPS: u32 = 304u;
const TOP: f32 = 0.9;

const REACH: i32 = 43;
const SIDE: i32 = 87;

struct Params {
  slot: u32, other: u32, out: u32, p0: u32,
  zero: f32, flat2: f32, least: f32, two: f32,
  w0: f32, w1: f32, w2: f32, gain: f32,
  far: i32, p1: u32, p2: u32, p3: u32,
  
  r0: vec4f, r1: vec4f, r2: vec4f, o: vec4f,
}

@group(0) @binding(0) var<uniform> pr: Params;
@group(0) @binding(1) var<storage, read_write> small: array<u32>;     
@group(0) @binding(2) var<storage, read_write> lumas: array<f32>;     
@group(0) @binding(3) var<storage, read_write> info: array<u32>;      
@group(0) @binding(4) var<storage, read> input: array<u32>;           
@group(0) @binding(4) var<storage, read> pairs: array<vec4u>;         
@group(0) @binding(5) var<storage, read> unit: array<f32>;            
@group(0) @binding(6) var<storage, read_write> thumb: array<f32>;     
@group(0) @binding(7) var<storage, read> surface: array<vec4f>;       
@group(0) @binding(8) var<storage, read_write> offered: array<i32>;   
@group(0) @binding(9) var<storage, read_write> okBits: array<atomic<u32>>;  
@group(0) @binding(10) var<storage, read_write> scores: array<f32>;   
@group(0) @binding(11) var<storage, read> places: array<f32>;         
@group(0) @binding(12) var<storage, read_write> out: array<f32>;      

const INFO: u32 = 624u;  


fn smallCode(slot: u32, ch: u32, y: u32, x: u32) -> u32 {
  let i = (ch * SH + y) * SW + x;
  let w = small[slot * SMALL_WORDS + (i >> 1u)];
  return select(w & 0xffffu, w >> 16u, (i & 1u) == 1u);
}

fn smallAt(slot: u32, ch: u32, y: u32, x: u32) -> f32 { return f32(smallCode(slot, ch, y, x)); }



@compute @workgroup_size(16, 16)
fn smallFull(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= SW / 2u || g.y >= SH) { return; }
  var sums = array<vec3u, 2>();
  for (var k = 0u; k < 16u; k++) {
    let p = pairs[(4u * g.y + k / 4u) * 960u + 4u * g.x + k % 4u];
    sums[(k >> 1u) & 1u] += vec3u(p.x & 0xffffu, p.x >> 16u, p.y & 0xffffu) + vec3u(p.z & 0xffffu, p.z >> 16u, p.w & 0xffffu);
  }
  var words = vec3u(0u);
  for (var h = 0u; h < 2u; h++) { words |= vec3u(round(vec3f(sums[h]) * 0.0625)) << vec3u(16u * h); }
  for (var ch = 0u; ch < 3u; ch++) {
    small[pr.slot * SMALL_WORDS + (ch * SH + g.y) * (SW / 2u) + g.x] = words[ch];
  }
}



@compute @workgroup_size(16, 16)
fn smallRgba(@builtin(global_invocation_id) g: vec3u) {
  let x2 = g.x;
  if (x2 >= SW / 2u || g.y >= SH) { return; }
  let y = g.y;
  let z = pr.zero;
  var words = vec3u(0u);
  for (var h = 0u; h < 2u; h++) {
    let x = 2u * x2 + h;
    var s = vec3f(0.0);
    for (var dy = 0u; dy < 4u; dy++) {
      for (var dx = 0u; dx < 4u; dx++) {
        let p = input[(4u * y + dy) * 1920u + 4u * x + dx];
        let u = vec3f(unit[p & 0xffu], unit[(p >> 8u) & 0xffu], unit[(p >> 16u) & 0xffu]);
        let r = prod(pr.r0.x, u.r, z) + prod(pr.r0.y, u.g, z) + prod(pr.r0.z, u.b, z) + pr.o.x;
        let gg = prod(pr.r1.x, u.r, z) + prod(pr.r1.y, u.g, z) + prod(pr.r1.z, u.b, z) + pr.o.y;
        let b = prod(pr.r2.x, u.r, z) + prod(pr.r2.y, u.g, z) + prod(pr.r2.z, u.b, z) + pr.o.z;
        let v = clamp(vec3f(r, gg, b), vec3f(0.0), vec3f(1.0));
        s = s + vec3f(prod(prod(v.r, pr.gain, z), 65535.0, z), prod(prod(v.g, pr.gain, z), 65535.0, z), prod(prod(v.b, pr.gain, z), 65535.0, z));
      }
    }
    words = words | (vec3u(round(s * 0.0625)) << vec3u(16u * h));
  }
  for (var ch = 0u; ch < 3u; ch++) {
    small[pr.slot * SMALL_WORDS + (ch * SH + y) * (SW / 2u) + x2] = words[ch];
  }
}




@compute @workgroup_size(16, 16)
fn lumaHalf(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= LW || g.y >= LH) { return; }
  let z = pr.zero;
  
  var s = z;
  for (var dy = 0u; dy < 2u; dy++) {
    for (var dx = 0u; dx < 2u; dx++) {
      let y = 2u * g.y + dy;
      let x = 2u * g.x + dx;
      let rg = smallCode(pr.slot, 0u, y, x) | (smallCode(pr.slot, 1u, y, x) << 16u);
      s = padd(s, luma16P(rg, smallCode(pr.slot, 2u, y, x), vec3f(pr.w0, pr.w1, pr.w2), z), z);
    }
  }
  thumb[g.y * LW + g.x] = pmul(s, 0.25, z);
}



var<workgroup> halo: array<f32, 576>;

@compute @workgroup_size(16, 16)
fn highpass(@builtin(global_invocation_id) g: vec3u, @builtin(local_invocation_id) l: vec3u) {
  for (var i = l.y * 16u + l.x; i < 576u; i += 256u) {
    let x = g.x - l.x + (i % 24u) - 4u;
    let y = g.y - l.y + (i / 24u) - 4u;
    var v = 0.0;
    if (x < LW && y < LH) { v = thumb[y * LW + x]; }
    halo[i] = v;
  }
  workgroupBarrier();
  if (g.x >= LW || g.y >= LH) { return; }
  var s = 0.0;
  for (var r = 0u; r < 9u; r++) {
    for (var c = 0u; c < 9u; c++) { s = s + halo[(l.y + r) * 24u + l.x + c]; }
  }
  let w = 1u + min(4u, g.x) + min(4u, LW - 1u - g.x);
  let h = 1u + min(4u, g.y) + min(4u, LH - 1u - g.y);
  let m = div(s, wholeP(w * h, pr.zero));
  lumas[pr.slot * LUMA + g.y * LW + g.x] = halo[(l.y + 4u) * 24u + l.x + 4u] - m;
}


@compute @workgroup_size(64)
fn textured(@builtin(global_invocation_id) g: vec3u) {
  let b = g.x;
  if (b >= BLOCKS) { return; }
  let z = pr.zero;
  let by = (b / GW) * 8u;
  let bx = (b % GW) * 8u;
  var s = 0.0;
  var s2 = 0.0;
  for (var dy = 0u; dy < 8u; dy++) {
    for (var dx = 0u; dx < 8u; dx++) {
      let v = lumas[pr.slot * LUMA + (by + dy) * LW + bx + dx];
      s = s + v;
      s2 = s2 + prod(v, v, z);
    }
  }
  let m = s * 0.015625;
  let var2 = s2 * 0.015625 - prod(m, m, z);
  info[pr.slot * INFO + b] = select(0u, 1u, var2 > pr.flat2);
}


fn thumbnail(ch: u32, xThumb: u32, y: u32) -> u32 {
  
  
  let x = 5u * xThumb;
  var sum = 0u;
  for (var dy = 0u; dy < 5u; dy++) {
    let at = pr.slot * SMALL_WORDS + ((ch * SH + 5u * y + dy) * SW + x) / 2u;
    let a = small[at];
    let b = small[at + 1u];
    let c = small[at + 2u];
    let outer = select(a & 65535u, c >> 16u, (x & 1u) != 0u);
    sum += (a >> 16u) + (b & 65535u) + (b >> 16u) + (c & 65535u) + outer;
  }
  
  
  let code = (sum + 3212u) / 6425u;
  thumb[LUMA + (ch * 54u + y) * 96u + xThumb] = wholeP(code, pr.zero);
  return code;
}



var<workgroup> codes: array<u32, 32>;

@compute @workgroup_size(32)
fn layoutCells(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) lane: u32) {
  let i = wg.x;
  let ch = i / 48u;
  let cy = (i % 48u) / 8u;
  let cx = i % 8u;
  var sum = 0u;
  for (var k = lane; k < 108u; k += 32u) { sum += thumbnail(ch, 12u * cx + k % 12u, 9u * cy + k / 12u); }
  codes[lane] = sum;
  workgroupBarrier();
  if (lane == 0u) {
    var total = 0u;
    for (var k = 0u; k < 32u; k++) { total += codes[k]; }
    let s = wholeP(total, pr.zero);
    var code = divOdd(divOdd(s, 9u), 12u);
    
    if (total == 0u) { code = div(div(pr.zero, 9.0 + pr.zero), 12.0 + pr.zero); }
    info[pr.slot * INFO + BLOCKS + i] = bitcast<u32>(code);
  }
}



@compute @workgroup_size(64)
fn cells(@builtin(global_invocation_id) g: vec3u) {
  let i = g.x;
  if (i >= 192u) { return; }
  if (i >= 144u) {
    
    let c = i - 144u;
    let cy = c / 8u;
    let cx = c % 8u;
    var s = 0.0;
    for (var y = 45u * cy; y < 45u * cy + 45u; y++) {
      for (var x = 60u * cx; x < 60u * cx + 60u; x++) {
        s = s + select(0.0, f32(input[(y / 16u) * GW + x / 16u]), y < 256u);
      }
    }
    let share = div(div(s, 45.0 + pr.zero), 60.0 + pr.zero);
    out[144u + c] = share;
    return;
  }
  let ch = i / 48u;
  let cy = (i % 48u) / 8u;
  let cx = i % 8u;
  var s = 0.0;
  var m = 0.0;
  for (var y = 45u * cy; y < 45u * cy + 45u; y++) {
    for (var x = 60u * cx; x < 60u * cx + 60u; x++) {
      let on = select(0.0, f32(input[(y / 16u) * GW + x / 16u]), y < 256u);
      s = s + smallAt(pr.slot, ch, y, x) * on;
      m = m + on;
    }
  }
  let pooled = div(div(s, 45.0 + pr.zero), 60.0 + pr.zero);
  let share = div(div(m, 45.0 + pr.zero), 60.0 + pr.zero);
  out[i] = div(div(pooled, max(share, 1e-6)), 257.0 + pr.zero);
}





var<workgroup> bestV: array<f32, 768>;
var<workgroup> bestI: array<i32, 768>;
var<workgroup> seen: array<u32, 237>;

fn better(v: f32, i: i32, w: f32, j: i32) -> bool {
  return v > w || (v == w && i < j);
}

fn heightAt(i: u32) -> f32 { return surface[i / 4u][i % 4u]; }



const LISTS: u32 = 16u;
@compute @workgroup_size(256)
fn partialPeaks(@builtin(local_invocation_index) li: u32, @builtin(workgroup_id) wg: vec3u) {
  var v = array<f32, 3>(-3.0e38, -3.0e38, -3.0e38);
  var k = array<i32, 3>(0x7fffffff, 0x7fffffff, 0x7fffffff);

  let stride = LW / 4u;
  for (var p = li + 256u * wg.x; p < LUMA / 4u; p += LISTS * 256u) {
    let row = p / stride;
    let col = p % stride;
    
    var a = vec4f(-3.0e38);
    var b = a;
    var c = a;
    for (var r = max(row, 2u) - 2u; r <= min(row + 2u, LH - 1u); r++) {
      let at = r * stride + col;
      if (col > 0u) { a = max(a, surface[at - 1u]); }
      b = max(b, surface[at]);
      if (col + 1u < stride) { c = max(c, surface[at + 1u]); }
    }
    let most = max(max(max(vec4f(a.zw, b.xy), vec4f(a.w, b.xyz)), b), max(vec4f(b.yzw, c.x), vec4f(b.zw, c.xy)));
    let own = surface[p];
    let heights = select(own, vec4f(-1.0), own < most);
    for (var e = 0u; e < 4u; e++) {
      let h = heights[e];
      let i = i32(4u * p + e);
      if (better(h, i, v[2], k[2])) {
        v[2] = h; k[2] = i;
        if (better(v[2], k[2], v[1], k[1])) {
          let tv = v[1]; let tk = k[1]; v[1] = v[2]; k[1] = k[2]; v[2] = tv; k[2] = tk;
          if (better(v[1], k[1], v[0], k[0])) {
            let uv = v[0]; let uk = k[0]; v[0] = v[1]; k[0] = k[1]; v[1] = uv; k[1] = uk;
          }
        }
      }
    }
  }
  for (var q = 0u; q < 3u; q++) { bestV[3u * li + q] = v[q]; bestI[3u * li + q] = k[q]; }
  workgroupBarrier();
  for (var halfSize = 128u; halfSize > 0u; halfSize >>= 1u) {
    if (li < halfSize) {
      var left = 3u * li;
      var right = 3u * (li + halfSize);
      for (var q = 0u; q < 3u; q++) {
        if (better(bestV[right], bestI[right], bestV[left], bestI[left])) {
          v[q] = bestV[right]; k[q] = bestI[right]; right++;
        } else {
          v[q] = bestV[left]; k[q] = bestI[left]; left++;
        }
      }
      for (var q = 0u; q < 3u; q++) { bestV[3u * li + q] = v[q]; bestI[3u * li + q] = k[q]; }
    }
    workgroupBarrier();
  }
  if (li == 0u) {
    let at = pr.out * OFFER + wg.x * 6u;
    for (var i = 0u; i < 3u; i++) {
      offered[at + i] = bitcast<i32>(v[i]);
      offered[at + 3u + i] = k[i];
    }
  }
}

@compute @workgroup_size(256)
fn peaks(@builtin(local_invocation_index) li: u32) {
  if (li < 237u) { seen[li] = 0u; }
  workgroupBarrier();
  if (li != 0u) { return; }
  var tv = array<f32, 3>(-3.0e38, -3.0e38, -3.0e38);
  var tk = array<i32, 3>(0x7fffffff, 0x7fffffff, 0x7fffffff);
  
  for (var q = 0u; q < 3u * LISTS; q++) {
    let at = pr.out * OFFER + 6u * (q / 3u) + q % 3u;
    let h = bitcast<f32>(offered[at]);
    let i = offered[at + 3u];
    if (better(h, i, tv[2], tk[2])) {
      tv[2] = h; tk[2] = i;
      if (better(tv[2], tk[2], tv[1], tk[1])) {
        let a = tv[1]; let b = tk[1]; tv[1] = tv[2]; tk[1] = tk[2]; tv[2] = a; tk[2] = b;
        if (better(tv[1], tk[1], tv[0], tk[0])) {
          let c = tv[0]; let d = tk[0]; tv[0] = tv[1]; tk[0] = tk[1]; tv[1] = c; tk[1] = d;
        }
      }
    }
  }
  let o = i32(pr.out * OFFER);
  
  
  for (var round2 = 0; round2 < 2; round2++) {
    for (var q = 0u; q < 2u; q++) {
      if (tv[q] == tv[q + 1u] && tk[q] < tk[q + 1u]) {
        let a = tv[q]; let b = tk[q]; tv[q] = tv[q + 1u]; tk[q] = tk[q + 1u]; tv[q + 1u] = a; tk[q + 1u] = b;
      }
    }
  }
  var found = 0;
  var tops = 0;
  let t0 = o + i32(TOPS) + 1;
  for (var q = 0u; q < 3u; q++) {
    let i = tk[q];
    let py = i / i32(LW);
    let px = i % i32(LW);
    let dy = (py + i32(LH) / 2) % i32(LH) - i32(LH) / 2;
    let dx = (px + i32(LW) / 2) % i32(LW) - i32(LW) / 2;
    if (max(abs(dy), abs(dx)) <= pr.far) {
      offered[o + 2 + 2 * found] = dy;
      offered[o + 3 + 2 * found] = dx;
      found++;
      
      let least = TOP * heightAt(u32(i));
      for (var u = -2; u <= 2; u++) {
        for (var w = -2; w <= 2; w++) {
          let yy = (py + u + i32(LH)) % i32(LH);
          let xx = (px + w + i32(LW)) % i32(LW);
          if (heightAt(u32(yy) * LW + u32(xx)) >= least) {
            offered[t0 + 2 * tops] = dy + u;
            offered[t0 + 1 + 2 * tops] = dx + w;
            tops++;
          }
        }
      }
    }
  }
  offered[o + i32(TOPS)] = tops;
  var shifts = 0;
  for (var q = 0; q < found + tops; q++) {
    var cy: i32;
    var cx: i32;
    if (q < found) {
      cy = offered[o + 2 + 2 * q];
      cx = offered[o + 3 + 2 * q];
    } else {
      cy = offered[t0 + 2 * (q - found)];
      cx = offered[t0 + 1 + 2 * (q - found)];
    }
    for (var ry = -1; ry <= 1; ry++) {
      for (var rx = -1; rx <= 1; rx++) {
        let sy = cy + ry;
        let sx = cx + rx;
        let bit = u32((sy + REACH) * SIDE + sx + REACH);
        if ((seen[bit / 32u] & (1u << (bit % 32u))) == 0u) {
          seen[bit / 32u] |= 1u << (bit % 32u);
          offered[o + 8 + 2 * shifts] = sy;
          offered[o + 9 + 2 * shifts] = sx;
          shifts++;
        }
      }
    }
  }
  let zero = u32(REACH * SIDE + REACH);
  if ((seen[zero / 32u] & (1u << (zero % 32u))) == 0u) { offered[o + 8 + 2 * shifts] = 0; offered[o + 9 + 2 * shifts] = 0; shifts++; }
  offered[o + 0] = shifts;
  offered[o + 1] = found;
}



fn moved(y: i32, x: i32) -> f32 {
  let yy = u32(clamp(y, 0, i32(LH) - 1));
  let xx = u32(clamp(x, 0, i32(LW) - 1));
  return lumas[pr.other * LUMA + yy * LW + xx];
}

@compute @workgroup_size(64)
fn blockScores(@builtin(global_invocation_id) g: vec3u) {
  let b = g.x;
  let s = g.y;
  let o = pr.out * OFFER;
  if (b >= BLOCKS || i32(s) >= offered[o]) { return; }
  let z = pr.zero;
  let dy = offered[o + 8u + 2u * s];
  let dx = offered[o + 9u + 2u * s];
  let by = (b / GW) * 8u;
  let bx = (b % GW) * 8u;
  var sa = 0.0; var sb = 0.0; var saa = 0.0; var sbb = 0.0; var sab = 0.0;
  for (var ry = 0u; ry < 8u; ry++) {
    for (var rx = 0u; rx < 8u; rx++) {
      let a = lumas[pr.slot * LUMA + (by + ry) * LW + bx + rx];
      let m = moved(i32(by + ry) + dy, i32(bx + rx) + dx);
      sa = sa + a;
      sb = sb + m;
      saa = saa + prod(a, a, z);
      sbb = sbb + prod(m, m, z);
      sab = sab + prod(a, m, z);
    }
  }
  let ma = sa * 0.015625;
  let mb = sb * 0.015625;
  let va = max(saa * 0.015625 - prod(ma, ma, z), 0.0);
  let vb = max(sbb * 0.015625 - prod(mb, mb, z), 0.0);
  let score = div(sab * 0.015625 - prod(ma, mb, z), max(pinSqrt(prod(va, vb, z), z), 1e-12));
  scores[(pr.out * MOST + s) * BLOCKS + b] = score;
  if (score >= pr.least) { atomicOr(&okBits[(pr.out * MOST + s) * 15u + b / 32u], 1u << (b % 32u)); }
}


@compute @workgroup_size(64)
fn two(@builtin(global_invocation_id) g: vec3u) {
  let b = g.x;
  if (b >= BLOCKS) { return; }
  let z = pr.zero;
  let by = (b / GW) * 8u;
  let bx = (b % GW) * 8u;
  var sxx = 0.0; var syy = 0.0; var sxy = 0.0;
  for (var ry = 0u; ry < 8u; ry++) {
    for (var rx = 0u; rx < 8u; rx++) {
      let y = by + ry;
      let x = bx + rx;
      var gy = 0.0;
      var gx = 0.0;
      if (y >= 1u && y + 1u < LH) { gy = (lumas[pr.slot * LUMA + (y + 1u) * LW + x] - lumas[pr.slot * LUMA + (y - 1u) * LW + x]) * 0.5; }
      if (x >= 1u && x + 1u < LW) { gx = (lumas[pr.slot * LUMA + y * LW + x + 1u] - lumas[pr.slot * LUMA + y * LW + x - 1u]) * 0.5; }
      sxx = sxx + prod(gx, gx, z);
      syy = syy + prod(gy, gy, z);
      sxy = sxy + prod(gx, gy, z);
    }
  }
  let a = sxx * 0.015625;
  let bb = syy * 0.015625;
  let c = sxy * 0.015625;
  let m = (a + bb) * 0.5;
  let h = (a - bb) * 0.5;
  let root = pinSqrt(prod(h, h, z) + prod(c, c, z), z);
  out[pr.out * BLOCKS + b] = div(m - root, max(m + root, 1e-12));
}



fn at(y: u32, x: u32) -> f32 { return lumas[pr.slot * LUMA + y * LW + x]; }

@compute @workgroup_size(16, 16)
fn zoomed(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= LW || g.y >= LH) { return; }
  let z = pr.zero;
  let ix = places[g.x];
  let iy = places[LW + g.y];
  let fx = floor(ix);
  let fy = floor(iy);
  let x0 = u32(fx);
  let y0 = u32(fy);
  let x1 = min(x0 + 1u, LW - 1u);
  let y1 = min(y0 + 1u, LH - 1u);
  let ex = fx + 1.0;
  let ey = fy + 1.0;
  var acc = prod(at(y0, x0), (ex - ix) * (ey - iy), z);
  acc = fma(at(y0, x1), (ix - fx) * (ey - iy), acc);
  acc = fma(at(y1, x0), (ex - ix) * (iy - fy), acc);
  acc = fma(at(y1, x1), (ix - fx) * (iy - fy), acc);
  lumas[pr.out * LUMA + g.y * LW + g.x] = acc;
}
`,$={SMALL:[270,480],BLOCK:8,PEAKS:3,TOP:.9,FAR:40,FLAT:2/255,MATCH:.8,CUT:.75,TELLS:.1,AROUND:9,ZOOMS:[-.05,-.025,.025,.05],TWO:.05,GOES:.12,BEFORE:.1,REACH:3,MOVES:40,CELLS:[6,8],CODES:12,LAID:.25,TRAIL:12,STEADY:6,HITS:2,COVER:[.1,.75],HOLD:.25,CALM:6,STAYS:.6,LUMA:[.2126,.7152,.0722]},mn=Math.floor(135/$.BLOCK),hn=Math.floor(240/$.BLOCK),gn=mn*hn,_n=Math.fround,vn=e=>{let t=_n(2/(e-1)),n=Math.floor(e/2);return Float32Array.from({length:e},(r,i)=>_n(i<n?-1+t*i:1-t*(e-i-1)))},yn=e=>{let t=qt[String(e)];if(t===void 0)throw RangeError(`no zoom of scale ${e} is baked (tools/bake.ts SCALES)`);return{cols:vn(240).map(e=>_n(e*t)),rows:vn(135).map(e=>_n(e*t))}},bn=e=>{let t=(e,t)=>Math.min(t-1,Math.max(_n(_n(_n(e+1)/2)*(t-1)),0)),{cols:n,rows:r}=yn(e);return Float32Array.from([...n.map(e=>t(e,240)),...r.map(e=>t(e,135))])},xn=$.LUMA.map(e=>_n(_n(e)/65535)),Sn=(e,t)=>_n(e*_n(1/t)),Cn=e=>{let t=0;for(let n=0;n<e.length;n++)t+=e[n];return t},wn=(e,t)=>{let n=new Uint8Array(gn);for(let r=0;r<gn;r++)n[r]=e[r]&t[r];return n},Tn=e=>{let t=new Uint8Array(gn);for(let n=0;n<gn;n++)t[n]=1-e[n];return t},En=(e,t)=>e[0]===t[0]&&e[1]===t[1],Dn=e=>[-1,0,1].flatMap(t=>[-1,0,1].map(n=>[e[0]+t,e[1]+n])),On=(e,t)=>e.findIndex(e=>En(e,t)),kn=gn/32,An=/* @__PURE__ */ new Uint32Array(16),jn=new Uint8Array(An.buffer);for(let e=0;e<An.length;e++)for(let t=0;t<4;t++)jn[4*e+t]=e>>t&1;var Mn=(e,t)=>{let n=new Uint32Array(kn),r=t?.length??e.length/kn;for(let i=0;i<r;i++){let r=(t?t[i]:i)*kn;if(r<0||r+kn>e.length)throw Error(`Missing cut measurement`);for(let t=0;t<kn;t++)n[t]|=e[r+t]}return n},Nn=e=>{let t=new Uint32Array(gn/4);for(let n=0;n<kn;n++){let r=e[n];for(let e=0;e<8;e++,r>>>=4)t[8*n+e]=An[r&15]}return new Uint8Array(t.buffer)},Pn=({ok:e,offered:t})=>Mn(e,[On(t,[0,0])]),Fn=({ok:e,offered:t},[n,r])=>{let i=[];for(let e=-1;e<=1;e++)for(let a=-1;a<=1;a++){let o=r+a,s=n+e,c=0;for(;c<t.length&&(t[c][0]!==s||t[c][1]!==o);)c++;if(c===t.length)throw Error(`Missing cut measurement`);i.push(c)}return Mn(e,i)},In=(e,t=1)=>{let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=(128-t)*16843009,i=new Uint32Array(kn);for(let e=0;e<kn;e++){let t=0;for(let i=0;i<8;i++){let a=n.getUint32(32*e+4*i,!0)+r>>>7&16843009;t|=Math.imul(a,16909320)>>>24<<4*i}i[e]=t}return i},Ln=e=>(e-=e>>>1&1431655765,e=(e&858993459)+(e>>>2&858993459),Math.imul(e+(e>>>4)&252645135,16843009)>>>24),Rn=(e,t=e)=>{let n=0;for(let r=0;r<kn;r++)n+=Ln(e[r]&t[r]);return n},zn=(e,t)=>{let n=Pn(e);for(let e=0;e<kn;e++)n[e]=t[e]&~n[e];return n},Bn=(e,t=1)=>{let{peaks:n,ok:r,tells:i}=e,a=In(i),o=zn(e,a),s=Mn(r),c=0,l=0;for(let e=0;e<kn;e++)c+=Ln(a[e]),s[e]=a[e]&~s[e],l+=Ln(s[e]);let u=Sn(c,gn),d=l/Math.max(c,1),f=0,p=-1,m=null,h;for(let t of n){let r=t[0]===0&&t[1]===0;if(r&&t!==n[0])continue;let i=Fn(e,t);if(t===n[0]&&(f=Rn(a,i)/Math.max(c,1)),r)continue;let s=Rn(o,i);s>p&&(m=t,h=i,p=s)}if(h)for(let e=0;e<kn;e++)h[e]&=o[e];let g=h?Nn(h):null,_=Nn(s);return{pair:{...Vn(),tells:u,unexplained:d,cut:u>=$.TELLS&&d>=$.CUT,back:t,lead:n[0]??null,led:f},step:{shift:m,moved:g,tells:i,missed:_}}},Vn=()=>({tells:0,unexplained:0,cut:!1,back:1,alone:null,lead:null,led:0,x:null,motion:null,before:null,at:null,layout:null,cover:null,since:null,lost:null,calm:null,kept:null}),Hn=(e,t)=>{let n=Cn(e);return(n-Rn(In(e),Mn(t)))/Math.max(n,1)},Un=(e,t,n)=>{let r=[0,...$.ZOOMS],i=n[0],a=zn(i,In(e)),o=In(t);for(let e=0;e<kn;e++)o[e]&=a[e];let s=Mn(i.ok),c=s,l=-1,u=-1,d=null;for(let e=0;e<n.length;e++){let t=n[e];if(e){let e=Mn(t.ok),n=Rn(a,e);n>l&&(l=n,c=e)}for(let n of t.peaks){let i=Rn(o,Fn(t,n));i>u&&(u=i,d=[r[e],n[0],n[1]])}}for(let e=0;e<kn;e++)s[e]|=c[e];return{x:Rn(s,o)/Math.max(Rn(a),1),motion:d}},Wn=async(e,t,n)=>{let r=zn(e,In(e.tells)),i=Rn(r);if(i<$.MOVES)return null;let a=Dn([t[1],t[2]]),o=t[0]===0?a.map(t=>On(e.offered,t)):void 0;return Rn(r,o&&o.every(e=>e>=0)?Mn(e.ok,o):Mn(await n(a)))/i},Gn=(e,t)=>{let n=$.CELLS[0]*$.CELLS[1],r=0;for(let i=0;i<n;i++){let a=0;for(let r=0;r<3;r++)a=Math.max(a,Math.abs(_n(e[r*n+i]-t[r*n+i])));a<=$.CODES&&r++}return Sn(r,n)},Kn=(e,t,n)=>{let r=$.CELLS[0]*$.CELLS[1],i=0,a=0;for(let o=0;o<r;o++){let s=0;for(let t=0;t<3;t++)s=Math.max(s,Math.abs(_n(e[t*r+o]-n[t*r+o])));s<=$.CODES&&t[o]&&i++,a+=t[o]}return _n(i/Math.max(a,1))},qn=(1n<<64n)-1n,Jn=11400714785074694791n,Yn=14029467366897019727n,Xn=2870177450012600261n,Zn=e=>BigInt.asUintN(64,BigInt(e===-1?-2:e)),Qn=e=>{let t=Xn;for(let n of e)t=t+Zn(n)*Yn&qn,t=(t<<31n|t>>33n)&qn,t=t*Jn&qn;return t=t+(BigInt(e.length)^2870177450013471926n)&qn,t===qn?1546275796n:t},$n=e=>{let t=Array(8).fill(void 0),n=0,r=(e,t,n)=>{let r=BigInt(e.length-1),i=t.hash,a=t.hash&r;for(;;){let o=a+9n<=r?9:0;for(let r=0;r<=o;r++){let i=Number(a)+r,o=e[i];if(!o)return e[i]=t,!0;if(n&&o.hash===t.hash&&o.key.every((e,n)=>e===t.key[n]))return!1}i>>=5n,a=a*5n+1n+i&r}};for(let i of e)if(r(t,{key:i,hash:Qn(i)},!0)&&(n++,n*5>=(t.length-1)*3)){let e=8;for(;e<=n*4;)e*=2;let i=Array(e).fill(void 0);for(let e of t)e&&r(i,e,!1);t=i}return t.filter(e=>e!==void 0).map(e=>e.key)},er=e=>{let t=(e,t)=>e!==null&&Math.max(Math.abs(e[0]-t[0]),Math.abs(e[1]-t[1]))<=1,n=[],r=n=>{let r=0;for(let i of e)t(i.shift,n)&&r++;return r},i=0,a,o=!1;for(let{shift:t}of e){if(!t||n.some(e=>En(e,t)))continue;n.push(t);let e=r(t);e>i?(a=t,i=e,o=!1):e===i&&(o=!0)}if(!a||i<$.STEADY)return null;o&&(a=$n(n).find(e=>r(e)===i));let s=new Uint32Array(gn/4),c=new Uint8Array(s.buffer);for(let n of e){if(!t(n.shift,a))continue;let e=n.moved;if(e.byteOffset%4)for(let t=0;t<gn;t++)c[t]+=e[t];else{let t=new Uint32Array(e.buffer,e.byteOffset,s.length);for(let e=0;e<s.length;e++)s[e]+=t[e]}}let l=In(c,$.HITS),u=new Uint32Array(mn),d=(1<<hn)-1;for(let e=0;e<kn;e++)u[e]|=l[e]<<2*e&d,u[e+1]=l[e]>>>hn-2*e;for(let e=0;e<mn;e++){let t=u[e];u[e]=(t|t<<1|t>>>1)&d}let f=u[0]|u[1];for(let e=0;e<kn;e++){let t=u[e]|u[e+1]|(e+2<mn?u[e+2]:0);l[e]=f>>>2*e|t<<hn-2*e,f=t}let p=Sn(Rn(l),gn);return $.COVER[0]<=p&&p<=$.COVER[1]?Nn(l):null},tr=()=>({n:0,prev:null,last:null,since:0,held:[],behind:[],trail:[],calm:0,stage:null}),nr=async(e,t,n,r)=>{let i=t-e.back,a=await r.layout(i,t);if(r.decisionsOnly&&a<$.LAID)return{...e,layout:a};let{x:o,motion:s}=await r.motion(i,t),c=null,l=null;for(let e=0;e<(s!==null&&o>=$.GOES?$.REACH:0)&&n.has(i-e-1);e++)if((c=await r.share(i-e-1,i-e,s))!==null){l=e+1;break}let u=o>=$.GOES&&c!==null&&c>=$.BEFORE&&a>=$.LAID;return{...e,cut:!u,x:o,motion:s,before:c,at:l,layout:a}},rr=async(e,t,n,r,i,a,o)=>{let s=r.n,{tells:c,missed:l}=s===t-1?i:(await o.judge(s,t,1)).step,u=Cn(wn(c,n)),d=Cn(n),f=u>=$.TELLS*d?Cn(wn(l,n))/u:Math.min(await o.alone(s,t,n),await o.alone(t,s,n)),p=null;if(f>=$.CUT&&a>=$.CALM&&(!o.decisionsOnly||!e.cut&&e.x===null)){let e=await o.cells(s,n),r=await o.cells(t,n);p=Kn(e.colours,e.weights,r.colours)}let m=e.cut||e.x===null&&p!==null&&p<$.STAYS;return{...e,cut:m,cover:1-d/gn,since:t-s,lost:f,calm:a,kept:p}},ir=async(e,t)=>{let{n,prev:r,last:i,since:a,held:o,behind:s,trail:c,calm:l,stage:u}=e,d=await t.frame(n),f=Sn(Cn(d),gn),p=null,m=null;if(r!==null&&({pair:p,step:m}=await t.judge(r,n,1)),p&&p.tells<$.TELLS&&f>=$.TELLS&&i!==null&&(a>1&&(p=(await t.judge(i,n,a)).pair),p.tells<$.TELLS)){let e=[await t.alone(i,n),await t.alone(n,i)];p={...p,cut:Math.min(...e)>=$.CUT,alone:e}}n&&p.cut&&p.alone===null&&(p=await nr(p,n,/* @__PURE__ */ new Set([...o,...s]),t));let h=c.length>=$.STEADY?er(c):null,g=h&&Tn(h),_=g?Cn(wn(d,g)):0,v=g?Cn(g):0,y=g!==null&&_>=$.TELLS*v;y&&u!==null&&(p=await rr(p,n,g,u,m,l,t));let b=g===null||y&&(p.lost===null||p.lost>=$.HOLD)?0:l+1,x=y?{n,own:d}:g===null?null:u,S=n?[...c,m].slice(-$.TRAIL):c,C=[...o.filter(e=>e>n-4),n],w=f>=$.TELLS,T={n:n+1,prev:n,last:w?n:i,since:w?1:a+1,held:C,behind:w?C:s,trail:S,calm:b,stage:x};return t.keep([.../* @__PURE__ */ new Set([...T.held,...T.behind,...T.last===null?[]:[T.last],...T.stage?[T.stage.n]:[]])]),{state:T,pair:p,cut:n===0||p.cut,rich:f}},ar=194400,or=32400,sr=624,cr=121,lr=20,ur=lr,dr=24,fr=148,pr=456,mr=304,hr=$.ZOOMS.length,gr=async(e,t)=>{let n=Zt+`
`+pn,r=[`lumaHalf`,`highpass`,`textured`,`layoutCells`,`partialPeaks`,`peaks`,`blockScores`],i=[`smallFull`,`smallRgba`,`cells`,`two`,`zoomed`],a=[...r,...t?[]:i],o=t=>At(e,`cuts ${t}`,n,{},t),s=Object.fromEntries(a.map(e=>[e,o(e)])),c=(t,n)=>fn(e,t,n,`cuts `),{pipes:l,ff:u}=await Mt({pipes:Mt(s),ff:Mt({means:c(`windowMeans`,240),rows:c(`rowsForward`,240),cols:c(`cols`,135),cross:c(`crossCols`,135),inverse:c(`rowsInverse`,240)})});return{names:a,pipes:l,ff:u,make:o}},_r=async(e,t=!1,n,a)=>{let{device:o}=e,{names:s,pipes:c,ff:l,make:u}=await gr(o,n),d={small:Q(o,dr*ar*4),lumas:Q(o,dr*or*4),info:Q(o,dr*sr*4),input:void 0,scene:Q(o,2040),unit:n?void 0:Q(o,R),thumb:Q(o,(or+15552)*4),surface:Q(o,or*4),offered:Q(o,hr*pr*4),okBits:Q(o,hr*fr*15*4),scores:Q(o,hr*fr*gn*4),out:Q(o,4096),spec:Q(o,dr*un(135,240)),cross:Q(o,un(135,240)),means:Q(o,96),perm240:Q(o,rn(240)),tw240:Q(o,an(240)),hann240:Q(o,Xt(240)),perm135:Q(o,rn(135)),tw135:Q(o,an(135)),hann135:Q(o,Xt(135)),places:$.ZOOMS.map(e=>Q(o,bn(e)))},f=()=>d.input??=Q(o,8294400),p=e.timestamps?zt(o):void 0,m={frames:0,submits:0,reads:0,gpu:{},wall:{},longestSubmit:0,longestGpu:0},h={shifts:0,tops:0,measured:0,over28:0},g=/* @__PURE__ */ new Map,_=(e,t,n)=>{let r=t&&g.get(t);if(!r)return n();let i=r.get(e);return i||(i=n(),r.set(e,i)),i},v=/* @__PURE__ */ new Map,y=(e,t=0,n=0,r)=>{let i=`${e} ${t} ${n} ${r?JSON.stringify(r):``}`;if(!v.has(i)){let a=/* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(128));[e,t,n].forEach((e,t)=>a.setUint32(4*t,e,!0)),[0,_n($.FLAT*$.FLAT),_n($.MATCH),_n($.TWO),...xn,_n(65283/65535)].forEach((e,t)=>a.setFloat32(16+4*t,e,!0)),a.setInt32(48,$.FAR,!0);let{m:s,o:c}=r?G(r):{m:[[0,0,0],[0,0,0],[0,0,0]],o:[0,0,0]};[...s[0],0,...s[1],0,...s[2],0,...c,0].forEach((e,t)=>a.setFloat32(64+4*t,e,!0));let l=Lt(o,new Uint8Array(a.buffer));v.set(i,l),r||g.set(l,/* @__PURE__ */ new Map)}return v.get(i)},b={smallFull:[1,4],smallRgba:[1,4,5],lumaHalf:[1,6],highpass:[2,6],textured:[2,3],layoutCells:[1,3,6],cells:[1,4,12],partialPeaks:[7,8],peaks:[7,8],blockScores:[2,8,9,10],two:[2,12],zoomed:[2,11]},x=new Map(s.map(e=>[c[e],e])),S=!1,C=async e=>{if(S)throw Error(`Closed`);let t=c[e]??await u(e);return c[e]=t,x.set(t,e),t},w=(e,t,n,r)=>{let i=x.get(e),a=/* @__PURE__ */ new Set([0,...b[i]]),o=i===`cells`?d.scene:a.has(4)?r??f():void 0;return[t,d.small,d.lumas,d.info,o,d.unit,d.thumb,d.surface,d.offered,d.okBits,d.scores,n,d.out].map((e,t)=>a.has(t)?e:void 0)},T=(e,t,n,r,i=1,a,s)=>{e.setPipeline(t);let c=a||s?void 0:n;e.setBindGroup(0,_(t,c,()=>Ft(o,t,w(t,n,a,s)))),e.dispatchWorkgroups(r,i)},E=e=>{let t=/* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(32));return[135,240,cr,240,+!!e].forEach((e,n)=>t.setUint32(4*n,e,!0)),t.setFloat32(20,0,!0),t.setFloat32(24,_n(1/32400),!0),t.setFloat32(28,_n(1e-12),!0),Lt(o,new Uint8Array(t.buffer))},D=E(!1),O=E(!0),k=/* @__PURE__ */ new Map,A=(e,t,n,r,i)=>{let a=`${e} ${t} ${n} ${r} ${i}`;if(!k.has(a)){let s=Q(o,Uint32Array.from([e,0,0,t,n,r,i,0]));k.set(a,s),g.set(s,/* @__PURE__ */ new Map)}return k.get(a)},j=(e,t,n,r,i=1)=>{e.setPipeline(t),e.setBindGroup(0,_(t,n[1],()=>Ft(o,t,n))),e.dispatchWorkgroups(r,i)},M=(e,t)=>{let n=A(t*or,t,0,0,t);j(e,l.means,[D,n,void 0,void 0,d.lumas,void 0,void 0,void 0,void 0,void 0,void 0,d.means],1),j(e,l.rows,[D,n,d.perm240,d.tw240,d.lumas,d.means,d.hann135,d.hann240,d.spec],cn(135)),j(e,l.cols,[D,n,d.perm135,d.tw135,void 0,void 0,void 0,void 0,d.spec],cn(cr))},N=(e,t)=>{let n=y(0,0,t);T(e,c.partialPeaks,n,16),T(e,c.peaks,n,1)},P=(e,t,n,r,i=!1)=>{if(!i){let i=A(0,0,t,n,0);j(e,l.cross,[O,i,d.perm135,d.tw135,void 0,void 0,void 0,void 0,d.cross,d.spec,d.spec],cn(cr)),j(e,l.inverse,[O,i,d.perm240,d.tw240,void 0,void 0,void 0,void 0,d.cross,void 0,void 0,d.surface],cn(135)),N(e,r)}T(e,c.blockScores,y(t,n,r),Math.ceil(gn/64),fr)},F=13200,I=GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST,L,z=/* @__PURE__ */ new Set,B=(e,i)=>{if(i?.throwIfAborted(),L||S||!Number.isInteger(e)||e<1||e>6)throw Error(`Unexpected cut batch.`);if(!n||p||t)return;let a=o.createBuffer({size:e*F,usage:I}),s=[],c=!1,l=()=>{c||(c=!0,L?.buffer===a&&(L=void 0),z.delete(u),i?.removeEventListener(`abort`,d),a.destroy())},u=e=>{for(let t of s)t.reject(e);l()},d=()=>u(i.reason),f=async()=>{try{if(!s.length||(await r(a,o.queue,GPUMapMode.READ),c))return;let e=a.getMappedRange();m.reads++;for(let t=0;t<s.length;t++)s[t].resolve(e.slice(t*F,(t+1)*F))}catch(e){u(e)}finally{l()}},h=()=>{L?.buffer===a&&(L=void 0,f())};return L={count:e,buffer:a,answers:s,end:h},z.add(u),i?.addEventListener(`abort`,d,{once:!0}),{end:h,cancel:u}},V=()=>L?.end(),H=(e,t,n,a=p?.takeNow())=>{let s=performance.now(),c=o.createCommandEncoder();c.clearBuffer(d.okBits);let l=c.beginComputePass(a?{timestampWrites:a.writes}:void 0);t(l,c),l.end(),a?.encode(c);let u=n.reduce((e,[,,t])=>e+t,0),f=e===`frame`?L:void 0;if(f&&u!==F)throw Error(`Unexpected cut result size.`);let h=f?.buffer??(u?o.createBuffer({size:u,usage:I}):void 0),g,_;try{let e=f?f.answers.length*F:0;for(let[t,r,i]of n)c.copyBufferToBuffer(t,r,h,e,i),e+=i;if(o.queue.submit([c.finish()]),m.submits++,g=a?.read(),f){let e=Promise.withResolvers();_=e.promise,f.answers.push(e),f.answers.length===f.count&&f.end()}else _=h?r(h,o.queue,GPUMapMode.READ).then(()=>{let e=h.getMappedRange().slice(0);return m.reads++,e}).finally(()=>h.destroy()):i(o.queue).then(()=>/* @__PURE__ */ new ArrayBuffer(0))}catch(e){throw f||h?.destroy(),e}return _.then(async t=>{let n=performance.now()-s;if(m.wall[e]=(m.wall[e]??0)+n,m.longestSubmit=Math.max(m.longestSubmit,n),g){let[t,n]=await g;if(n>=t){let r=Number(n-t)/1e6;m.gpu[e]=(m.gpu[e]??0)+r,m.longestGpu=Math.max(m.longestGpu,r)}}return t})},U=async(e,t,n)=>{let r=!S&&a?.();if(r&&await r,S)throw Error(`Closed`);return H(e,t,n)},W=/* @__PURE__ */ new Map,K=Array.from({length:lr},(e,t)=>19-t),q=/* @__PURE__ */ new Map,J=/* @__PURE__ */ new Map,Y=/* @__PURE__ */ new Map,X,Z=(e,t)=>{let n=t*pr,r=e[n],i=e[n+1],a=e[n+mr];if(r>fr||a>75)throw Error(`the cut finder offered ${r} shifts and ${a} tops: over ${fr} and 75`);h.shifts=Math.max(h.shifts,r),h.tops=Math.max(h.tops,a),h.measured++,r>28&&h.over28++;let o=Array.from({length:i},(t,r)=>[e[n+2+2*r],e[n+3+2*r]]),s=Array.from({length:r},(t,r)=>[e[n+8+2*r],e[n+9+2*r]]);return{peaks:o,tops:Array.from({length:a},(t,r)=>[e[n+mr+1+2*r],e[n+mr+2+2*r]]),offered:s}},ee=(e,t,n)=>e.subarray(t*fr*15,(t*fr+n)*15),te=(e,t)=>{let n=new Uint32Array(q.get(e).buffer),r=new Uint32Array(q.get(t).buffer),i=new Uint32Array(gn/4);for(let e=0;e<gn/4;e++)i[e]=n[e]&r[e];return new Uint8Array(i.buffer)},ne=(e,t,n=1)=>({offered:new Int32Array(e,t,n*pr),bits:new Uint32Array(e,t+n*pr*4,n*fr*15)}),re=(e=1)=>[[d.offered,0,e*pr*4],[d.okBits,0,e*fr*15*4]],ie={luma:/* @__PURE__ */ new Float32Array,surface:/* @__PURE__ */ new Float32Array,scores:/* @__PURE__ */ new Float32Array,own:/* @__PURE__ */ new Uint8Array,measured:void 0},ae=/* @__PURE__ */ new Map,oe=(e,r)=>{if(S)throw Error(`Closed`);if(n&&r.kind!==n)throw Error(`Expected a native cut writer.`);let i=K.at(-1);if(i===void 0)throw Error(`the cut finder holds too many frames`);if(r.kind===`rgba`)o.queue.writeBuffer(f(),0,r.bytes);else if(r.kind===`card`){let e=o.createCommandEncoder(),t=f();e.copyBufferToBuffer(r.buffer,0,t,0,Math.min(r.buffer.size,t.size)),o.queue.submit([e.finish()])}else r.kind===`small`?o.queue.writeBuffer(d.small,i*ar*4,r.data):r.kind===`luma`&&o.queue.writeBuffer(d.lumas,i*or*4,r.data);let a=r.kind===`rgba`||r.kind===`card`,s=y(i,0,0,a?r.repair:void 0),l=W.get(e-1),u=[[d.info,i*sr*4,sr*4],...re()];t&&u.push([d.lumas,i*or*4,or*4],[d.surface,0,or*4],[d.scores,0,fr*gn*4]);let p=H(`frame`,e=>{r.kind===`planes`&&r.encode(e,d.small,s),a&&T(e,c.smallRgba,s,15,17),r.kind===`rgba16`&&T(e,c.smallFull,s,15,17,void 0,r.buffer),r.kind!==`luma`&&(T(e,c.lumaHalf,s,15,9),T(e,c.highpass,s,15,9)),T(e,c.textured,s,Math.ceil(gn/64)),r.kind!==`luma`&&T(e,c.layoutCells,s,144),M(e,i),l!==void 0&&P(e,l,i,0)},u);K.pop(),W.set(e,i),p.catch(()=>void 0),ae.set(e,{paired:l!==void 0,answer:p})},se=async e=>{X&&=(oe(e,X),void 0);let n=ae.get(e);if(!n)throw Error(`frame ${e} was not given`);ae.delete(e);let r=await n.answer;m.frames++;let i=new Uint32Array(r,0,sr),a=new Uint8Array(i.subarray(0,gn));q.set(e,a),J.set(e,new Float32Array(i.buffer.slice(gn*4,sr*4)));let o=ne(r,sr*4);if(t){let e=13200;ie.luma=new Float32Array(r.slice(e,e+or*4)),ie.surface=new Float32Array(r.slice(e+or*4,e+2*or*4)),ie.scores=new Float32Array(r.slice(e+2*or*4,e+2*or*4+fr*gn*4))}if(ie.own=a,ie.measured=void 0,n.paired){let{peaks:t,tops:n,offered:r}=Z(o.offered,0);ie.measured={peaks:t,tops:n,offered:r,ok:ee(o.bits,0,r.length),tells:te(e-1,e)},Y.set(`${e-1} ${e}`,ie.measured)}return a},ce=async(e,t,n)=>{let r=`${e} ${t}`;if(!Y.has(r)){let i=await U(n,n=>P(n,W.get(e),W.get(t),0),re()),a=ne(i,0),{peaks:o,tops:s,offered:c}=Z(a.offered,0);Y.set(r,{peaks:o,tops:s,offered:c,ok:ee(a.bits,0,c.length),tells:te(e,t)})}return Y.get(r)},le=(e,t)=>o.queue.writeBuffer(d.offered,e*pr*4,Int32Array.from([t.length,0,0,0,0,0,0,0,...t.flat()]));return{ops:{frame:se,judge:async(e,t,n)=>Bn(await ce(e,t,`judge`),n),alone:async(e,t,n)=>{let r=await ce(e,t,`alone`);return Hn(n?q.get(e).map((e,t)=>e&n[t]):q.get(e),r.ok)},motion:async(e,t)=>{let n=await ce(e,t,`motion`),[r,i]=await Promise.all([C(`two`),C(`zoomed`)]),a=W.get(e),o=W.get(t),s=await U(`motion`,e=>{T(e,r,y(a,0,0),Math.ceil(gn/64)),T(e,r,y(o,0,1),Math.ceil(gn/64)),$.ZOOMS.forEach((t,n)=>{T(e,i,y(o,0,ur+n),15,9,d.places[n]),M(e,ur+n),P(e,a,ur+n,n)})},[...re(hr),[d.out,0,2*gn*4]]),c=ne(s,0,hr),l=new Float32Array(s,(hr*pr+hr*fr*15)*4,2*gn),u=new Uint8Array(gn).map((e,t)=>+(Math.min(l[t],l[gn+t])>=_n($.TWO))),f=Array.from({length:hr},(e,t)=>{let{peaks:n,offered:r}=Z(c.offered,t);return{peaks:n,offered:r,ok:ee(c.bits,t,r.length)}});return Un(n.tells,u,[n,...f])},share:async(e,t,n)=>Wn(await ce(e,t,`share`),n,async r=>{let i=W.get(e),a=W.get(t),o=$.ZOOMS.findIndex(e=>e===n[0]),s=o<0?void 0:await C(`zoomed`),c=await U(`share`,e=>{le(0,r),s&&T(e,s,y(a,0,ur+o),15,9,d.places[o]),P(e,i,o<0?a:ur+o,0,!0)},[[d.okBits,0,r.length*15*4]]);return new Uint32Array(c)}),layout:async(e,t)=>Gn(J.get(e),J.get(t)),cells:async(e,t)=>{let n=await C(`cells`),r=await U(`cells`,r=>{o.queue.writeBuffer(d.scene,0,Uint32Array.from(t)),T(r,n,y(W.get(e)),3)},[[d.out,0,768]]),i=new Float32Array(r);return{colours:i.slice(0,144),weights:Uint8Array.from(i.subarray(144,192),e=>+(e>=.5))}},keep:e=>{let t=new Set(e);for(let[e,n]of W)t.has(e)||ae.has(e)||(W.delete(e),q.delete(e),J.delete(e),K.push(n));for(let e of Y.keys()){let[n,r]=e.split(` `).map(Number);(!t.has(n)||!t.has(r))&&Y.delete(e)}}},give:e=>{X=e},frameGroup:B,flushFrames:V,send:oe,forget:()=>{if(ae.size)throw Error(`the cut finder forgets frames whose answers are not read`);for(let e of W.values())K.push(e);W.clear(),q.clear(),J.clear(),Y.clear(),ie.measured=void 0,X=void 0},destroy:()=>{if(!S){S=!0;for(let e of z)e(new DOMException(`Closed`,`AbortError`));ae.clear(),g.clear();for(let e of Object.values(d))for(let t of Array.isArray(e)?e:[e])t?.destroy();for(let e of[...v.values(),...k.values(),D,O])e.destroy();p?.destroy()}},stats:m,last:ie,peek:{cells:e=>J.get(e),thumb:async()=>new Float32Array(await U(`peek`,()=>void 0,[[d.thumb,or*4,62208]])),offer:async e=>Z(new Int32Array(await U(`peek`,t=>{o.queue.writeBuffer(d.surface,0,e),N(t,0)},[[d.offered,0,pr*4]])),0),small:async e=>new Uint16Array(await U(`peek`,()=>void 0,[[d.small,W.get(e)*ar*4,ar*4]])),two:async e=>{let t=await C(`two`);return new Float32Array(await U(`peek`,n=>T(n,t,y(W.get(e),0,0),Math.ceil(gn/64)),[[d.out,0,gn*4]]))},zoomed:async(e,t)=>{let n=await C(`zoomed`);return new Float32Array(await U(`peek`,r=>T(r,n,y(W.get(e),0,ur+t),15,9,d.places[t]),[[d.lumas,(ur+t)*or*4,or*4]]))}},largest:h}},vr=async(e,t=!1,n,r,i=!1)=>{let a=await _r(e,t,r,n);a.ops.decisionsOnly=i&&!t;let o=tr(),s=0,c=0,l=0,u,d=Promise.resolve(),f=()=>{l--};return{push:e=>{if(l>=6)throw Error(`the cut finder was given more than 6 frames ahead`);let t=c;a.send(t,e),c++,l++;let r=d.then(async()=>{let e=n?.();e&&await e;let r=await ir(o,a.ops);o=r.state;let i=s+t,c=r.cut&&t>0,l;return c&&(u&&(l={frames:[u.at,i-1],whole:u.whole}),u={at:i,whole:!0}),{n:i,cut:r.cut,found:c,pair:r.pair,rich:r.rich,finished:l}});return r.then(f,f),d=r,r},frameGroup:a.frameGroup,restart:(e,t=!1)=>{if(l)throw Error(`the cut finder restarted with frames not answered: await idle() first`);a.forget(),o=tr(),s=e,c=0,u={at:e,whole:t}},idle:async()=>{a.flushFrames(),await d.catch(()=>void 0)},end:e=>u===void 0?void 0:{frames:[u.at,e],whole:u.whole},waiting:()=>l,stats:a.stats,last:a.last,largest:a.largest,destroy:a.destroy}},yr=async(e,t,n,i=t.size)=>{await r(t,e.queue,GPUMapMode.READ,0,i);let a=performance.now();try{let e=n?.();return e&&await e,{ready:a,data:t.getMappedRange(0,i)}}catch(e){throw t.unmap(),e}},br=()=>new Promise(e=>{let{port1:t,port2:n}=new MessageChannel;t.onmessage=()=>{t.close(),e()},n.postMessage(0)}),xr=[1,0,0,0,1,0,0,0,1],Sr=(e,t)=>{if(!e.matrices)return[...xr];let n=e.matrices.subarray(9*t,9*t+9),r=[];for(let e=0;e<n.length;e++)r.push(n[e]);return r},Cr=([e,t])=>[[0,0],[t-1,0],[0,e-1],[t-1,e-1]],wr=(e,[t,n])=>{let r=e[6]*t+e[7]*n+e[8];return[(e[0]*t+e[1]*n+e[2])/r,(e[3]*t+e[4]*n+e[5])/r]},Tr=(e,t)=>{let n=0;for(let r=0;r<e.length;r++)n=Math.max(n,Math.abs(e[r]-t[r]));return n},Er=(e,t)=>Math.max(...Cr(t).map(t=>{let[n,r]=wr(e,t),i=n-t[0],a=r-t[1];return i*i+a*a})),Dr=(e,t=e.length)=>{for(let n=0;n<t;n++){let r=n;for(let i=n+1;i<t;i++)Math.abs(e[i][n])>Math.abs(e[r][n])&&(r=i);if(e[r][n]===0)throw Error(`singular matrix`);[e[n],e[r]]=[e[r],e[n]];for(let r=n+1;r<t;r++){let i=e[r][n]/e[n][n];if(i!==0)for(let a=n;a<=t;a++)e[r][a]=e[r][a]-i*e[n][a]}}let n=[];for(let r=t-1;r>=0;r--){let i=e[r][t];for(let a=r+1;a<t;a++)i-=e[r][a]*n[a];n[r]=i/e[r][r]}return n},Or=(e,t,n,r)=>{if(e[3]===0&&e[6]===0&&e[7]===0&&e[0]&&e[4]&&e[8]){let i=r/e[8],a=(n-e[5]*i)/e[4];return[(t-e[1]*a-e[2]*i)/e[0],a,i]}return Dr([[e[0],e[1],e[2],t],[e[3],e[4],e[5],n],[e[6],e[7],e[8],r]])},kr=(e,t)=>t.map(([t,n])=>{let r=Or(e,t,n,1);return[r[0]/r[2],r[1]/r[2]]}),Ar=(e,t)=>{if(e[6]===0&&e[7]===0&&e[8]===1&&e[0]&&Math.abs(e[3])<=Math.abs(e[0])){let n=e[3]/e[0],r=n===0?e[4]:e[4]-n*e[1],i=n===0?e[5]:e[5]-n*e[2];if(r){let a=[];for(let[o,s]of t){let t=((n===0?s:s-n*o)-i)/r;a.push((o-e[1]*t-e[2])/e[0],t)}return a}}return kr(e,t).flat()},jr=(e,t)=>{let n=[];e.forEach(([e,r],i)=>{let[a,o]=t[i];n.push([e,r,1,0,0,0,-a*e,-a*r,a],[0,0,0,e,r,1,-o*e,-o*r,o])});let r=Dr(n);return r.push(1),r},Mr=/* @__PURE__ */ new WeakMap,Nr=(e,t)=>{if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(!Object.is(e[n],t[n]))return!1;return!0},Pr=(e,t)=>{for(let n=9*t;n<9*t+9;n++)if(!Object.is(e[n],e[n-9]))return!1;return!0},Fr=(e,t)=>{if(!e.matrices)return[[0,e.frames-1]];let[n,r]=e.size,i=Mr.get(e);if(i&&i.h===n&&i.w===r&&i.frames===e.frames&&Nr(i.data,e.matrices))return i.held;let a=Cr(e.size),o=[],s=0,c;for(let n=0;n<e.frames;n++){if(n&&Pr(e.matrices,n))continue;let r=Ar(Sr(e,n),a);(!c||Tr(r,c)>.001)&&(c&&o.push([s,n-1]),s=n,c=r,t?.push(r))}return c&&o.push([s,e.frames-1]),Mr.set(e,{h:n,w:r,frames:e.frames,data:e.matrices.slice(),held:o}),o},Ir=e=>Fr(e).map(([e,t])=>[e,t]),Lr=(e,t)=>{let n=[],r=[];return e.forEach(([i,a],o)=>{if(a-i+1>4){let s=o?Math.min(e[o-1][1]-e[o-1][0],3):0,c=o+1<e.length?Math.min(e[o+1][1]-e[o+1][0],3):0;n.push(i+s/2,a-c/2),r.push(t(i,o),t(i,o))}else n.push((i+a)/2),r.push(t(i,o))}),{times:n,values:r}},Rr=e=>Lr(Fr(e),t=>Sr(e,t)),zr=e=>e>0?1:e<0?-1:0,Br=(e,t,n,r)=>{let i=((2*e+t)*n-e*r)/(e+t);return zr(i)===zr(n)?zr(n)!==zr(r)&&Math.abs(i)>3*Math.abs(n)?3*n:i:0},Vr=(e,t,n,r)=>{if(zr(r)!==zr(n)||r===0||n===0)return 0;let i=2*t+e,a=t+2*e;return 1/((i/n+a/r)/(i+a))},Hr=(e,t,n,r,i)=>{let a=0+r*1,o=i;return a+=n*o,o*=i,a+=t*o,o*=i,a+e*o},Ur=(e,t)=>{let n=e.length,r=[],i=[];for(let a=0;a<n-1;a++)r.push(e[a+1]-e[a]),i.push((t[a+1]-t[a])/r[a]);let a=[];if(n===2)a[0]=a[1]=i[0];else{for(let e=1;e<n-1;e++)a[e]=Vr(r[e-1],r[e],i[e-1],i[e]);a[0]=Br(r[0],r[1],i[0],i[1]),a[n-1]=Br(r[n-2],r[n-3],i[n-2],i[n-3])}let o=[[],[],[],[]];for(let e=0;e<n-1;e++){let n=(a[e]+a[e+1]-2*i[e])/r[e];o[0].push(n/r[e]),o[1].push((i[e]-a[e])/r[e]-n),o[2].push(a[e]),o[3].push(t[e])}return o},Wr=(e,t)=>{let n=0,r=e.length-1;for(;n+1<r;){let i=n+r>>1;t<e[i]?r=i:n=i}return n},Gr=(e,t,n)=>{let r=0+e[2][t]*1,i=n;return r+=2*e[1][t]*i,i*=n,r+3*e[0][t]*i},Kr=e=>{let{times:t,values:n}=Rr(e),r=e.model===`identity`||e.model===`translation`,i=n.map(t=>r?[t[2],t[5]]:Ar(t,Cr(e.size)));return{times:t,values:n,plain:r,cs:t.length>1?i[0].map((e,n)=>Ur(t,i.map(e=>e[n]))):[]}},qr=(e,t,n=Kr(e),r=.5)=>{let{times:i,values:a,plain:o,cs:s}=n;if(i.length===1)return[...a[0]];let c=Math.min(Math.max(t,i[0]),i[i.length-1]),l=Math.min(Math.max(t,-r),e.frames-1+r)-c,u=Wr(i,c),d=c-i[u],f=s.map(e=>Hr(e[0][u],e[1][u],e[2][u],e[3][u],d)+l*Gr(e,u,d));if(o)return[1,0,f[0],0,1,f[1],0,0,1];let p=Cr(e.size);return jr([[f[0],f[1]],[f[2],f[3]],[f[4],f[5]],[f[6],f[7]]],p)},Jr=(e,t)=>{let n=[];for(let r=0;r<3;r++)for(let i=0;i<3;i++){let a=0;for(let n=0;n<3;n++)a+=e[3*r+n]*t[3*n+i];n.push(a)}return n},Yr=e=>{let t=Or(e,1,0,0),n=Or(e,0,1,0),r=Or(e,0,0,1);return[t[0],n[0],r[0],t[1],n[1],r[1],t[2],n[2],r[2]]},Xr=(e,t,n)=>Jr(Sr(e,t),Yr(n)),Zr=e=>e.map(t=>t/e[8]),Qr=(e,t=1e-9)=>Math.max(Math.abs(e[0]-1),Math.abs(e[1]),Math.abs(e[3]),Math.abs(e[4]-1),Math.abs(e[6]),Math.abs(e[7]))<=t,$r=e=>e.every((e,t)=>Math.abs(e-xr[t])<=1e-6+1e-5*Math.abs(xr[t])),ei=e=>{let t=Math.PI*e,n=t*t,r=1;for(let e=20;e>=2;e-=2)r=1-n*r/(e*(e+1));return r},ti=(e,t=0,n=1)=>{if(e===0)return 1;let r=Math.round(e),i=e-r;return(r%2?-i:i)/e*(i===t?n:ei(i))},ni=e=>ti(e),ri=(e,t=ni)=>{let n=e-Math.round(e),r=ei(n),i=[],a=0;for(let o=-3;o<=4;o++){let s=e-o,c=Math.abs(s)<4?(t===ni?ti(s,n,r):t(s))*t(s/4):0;i.push(c),a+=c}for(let e=0;e<i.length;e++)i[e]=i[e]/a;return i},ii=e=>new Float32Array(ri(e)),ai=e=>{let t=Math.floor(e+1e-7),n=Math.max(e-t,0);return{d:e,base:t,frac:n,whole:n<1e-7}},oi=.01,si=((e,t)=>{let n=t<256||e<256?0:Math.floor((t-256)/128)+1,r=t<256||e<256?0:Math.floor((e-256)/128)+1;return{rows:n,cols:r,tiles:n*r,origin:e=>[e%r*128,Math.floor(e/r)*128]}})(x,S),ci=si.rows,li=si.cols,ui=si.tiles;(ci-1)*128+256;var di=li;cn(129),un(256,256),3*ui,2*ui,(()=>{let e=0;for(;y(e/65536)<y(oi);)e++;return e})();var fi=(e,t,n=1)=>t>=2*n&&e(t-2*n)===e(t-n)&&e(t-1)!==e(t),pi=(e,t=1)=>{let n=[],r=t=>e[t];for(let i=0;i<e.length;i++)fi(r,i,t)&&n.push(i);return n},mi=.01,hi=.1,gi=(e,t)=>{let n=e*b(2,t+1);if(!Number.isInteger(n)||n%2==0)return e.toFixed(t);let r=Math.floor(e*b(10,t));return((r%2==0?r:r+1)/b(10,t)).toFixed(t)},_i=(e,t)=>`${gi(e*100,t)}%`,vi=e=>`${Number((e*100).toPrecision(12))}%`,yi=e=>{if(!e.length)return 0;let t=e[0],n=0;for(let r=1;r<e.length;r++){let i=e[r],a=t+i;n+=Math.abs(t)>=Math.abs(i)?t-a+i:i-a+t,t=a}return n!==0&&Number.isFinite(n)?t+n:t},bi=[{key:`blob`,bound:100,says:e=>`a patch of ${e} made up pixels in a 15 px window, over 100`},{key:`stuck blob`,bound:100,says:e=>`a patch of ${e} pixels held in place though the frames show them moving, in a 15 px window, over 100`},{key:`torn twice`,bound:16,says:e=>`a tear of ${e} pixels held in place though a frame shows them moving and nothing near them holds, in a 15 px window of two outputs within 24 frames, over 16`},{key:`torn blob`,bound:64,says:e=>`a tear of ${e} pixels held in place though a frame shows them moving and nothing near them holds, in a 15 px window of one output, over 64`},{key:`carried lasting`,bound:50,says:e=>`a drawing of ${e} pixels moved though the frames show it holding still, in a 15 px window, over 50 in two frame pairs or more`},{key:`border blob`,bound:16,says:e=>`a moving picture torn at its edge: ${e} pixels that no other frame shows, in a 15 px window, over 16`}],xi=(e,t=hi)=>`${_i(e,1)} of the motions are taken back by the next frame, over ${vi(t)}`,Si=e=>`made up ${_i(e,2)} of the frame, over ${_i(mi,1)}`,Ci=e=>`it changes ${_i(e,2)} of the picture, under ${_i(E,1)}: nothing to gain`,wi=`layers are switched off: the held drawing is not tried under layers`,Ti={tears:[],twice:0,peak:/* @__PURE__ */ new Map,lasting:0},Ei=(e,t,n,r)=>{let{peak:i,lasting:a,tears:o,twice:s}=e,c=r[`carried blob`];if(c>(i.get(n)??a)){let e=new Map(i);e.set(n,c);for(let[e,t]of i)Math.abs(e-n)>=2&&(a=Math.max(a,Math.min(c,t)));for(let[t,n]of e)n<=a&&e.delete(t);i=e}let l=r[`torn blob`],u=o[0];return u&&t-u[0]>24&&(o=[]),l>s&&(o.length&&(s=Math.min(l,o[0][1])),l>s?o=[[t,l]]:o[0][1]===s&&(o=[])),{tears:o,twice:s,peak:i,lasting:a}},Di=(e,t,n)=>({t:e,"made up":t[`made up`],moved:t.moved,repetition:t.repetition,blob:t.blob,ghost:t.ghost,"ghost blob":t[`ghost blob`],stuck:t.stuck,"stuck blob":t[`stuck blob`],"torn blob":t[`torn blob`],"torn twice":n.twice,"carried blob":t[`carried blob`],"carried lasting":n.lasting,"border blob":t[`border blob`],"held back":t[`held back`],"held back twice":t[`held back twice`]}),Oi=(e,t,n,r)=>{let i=0,a=0,o=0,s=0,c=0;for(let t of e)i=Math.max(i,t.blob),a=Math.max(a,t[`stuck blob`]),o=Math.max(o,t[`torn blob`]),s=Math.max(s,t[`carried blob`]),c=Math.max(c,t[`border blob`]);let l=t=>yi(e.map(e=>e[t]))/Math.max(e.length,1);return{"made up":l(`made up`),moved:l(`moved`),dragged:n/Math.max(r,1),judged:r,blob:i,"stuck blob":a,"torn blob":o,"torn twice":t.twice,"carried blob":s,"carried lasting":t.lasting,"border blob":c}},ki=[`edge`,`blob`,`stuck`,`torn`,`carried`,`dragged`],Ai={edge:`skip`,blob:`skip`,stuck:`skip`,torn:`skip`,carried:`skip`,dragged:`skip`,edgeDeep:8,heldShare:.5,dragEverywhere:!1},ji={...Ai,edgeDeep:16,dragEverywhere:!0,dragTwice:!0,noStepBack:!0},Mi=e=>({...Ai,...Object.fromEntries(ki.map(t=>[t,e])),heldShare:1/0}),Ni=e=>ki.some(t=>e[t]===`skip`),Pi=[`left`,`right`,`top`,`bottom`],Fi=(e,t,n)=>{if(!e)return;let[r,i,a]=e.bare;if(r>15&&a>=n)return`${r} pixels in a 15 px square at the frame's edge (${i} in all, ${a} px deep) that no frame of the shot shows, in one output, over 15`;let o,s;for(let r of e.pieces)r.depth<n||!(r.mismatch>1*t)||(r.searched===!1?(!s||r.mismatch>s.mismatch)&&(s=r):r.reading!==null&&r.reading>1&&(!o||r.reading>o.reading)&&(o=r));if(!o&&s){let e=s;return`a frame filled in at the ${Pi[e.side]} edge, ${e.depth} px deep, does not match the frame it continues at the seam (${e.mismatch} codes, over ${Number(gi(1*t,3))})`}return o&&`a frame filled in at the ${Pi[o.side]} edge, ${o.depth} px deep, sits ${gi(o.reading,1)} px off the frame it continues at the seam, in one output, over ${gi(1,1)} px`},Ii={blob:`blob`,"stuck blob":`stuck`,"torn twice":`torn`,"torn blob":`torn`,"carried lasting":`carried`,"border blob":`torn`},Li=[{check:`blob`,key:`blob`,bound:100,says:e=>`a patch of ${e} made up pixels in a 15 px window of this output, over 100`},{check:`stuck`,key:`stuck blob`,bound:100,says:e=>`a patch of ${e} pixels held in place though the frames show them moving, in a 15 px window of this output, over 100`},{check:`torn`,key:`torn blob`,bound:64,says:e=>`a tear of ${e} pixels held in place though a frame shows them moving and nothing near them holds, in a 15 px window of this output, over 64`},{check:`torn`,key:`torn twice`,bound:16,says:e=>`a tear of ${e} pixels held in place though a frame shows them moving, in a 15 px window of this output and of one shown within 24 frames, over 16`},{check:`carried`,key:`carried blob`,bound:50,says:e=>`a drawing of ${e} pixels moved though the frames show it holding still, in a 15 px window of this output, over 50`},{check:`torn`,key:`border blob`,bound:16,says:e=>`a moving picture torn at its edge: ${e} pixels that no other frame shows, in a 15 px window of this output, over 16`}],Ri=(e,t,n)=>`${e} has ${_i(t,2)} unsupported pixels, over ${vi(n)}`,zi=(e,t)=>Math.fround(e[`made up`])>Math.fround(t)?{check:`blob`,why:Ri(`frame`,e[`made up`],t)}:void 0,Bi=(e,t)=>{for(let n of bi){let r=Ii[n.key];if(t[r]===`shot`){if(r===`blob`&&t.frameErrorShare!==void 0){let n=`t`in e&&zi(e,t.frameErrorShare);if(n)return n}else if(e[n.key]>n.bound)return{check:r,why:n.says(e[n.key])}}}},Vi=(e,t,n)=>{for(let r of n)if(r.check===`blob`&&t.frameErrorShare!==void 0){let n=zi(e,t.frameErrorShare);if(n)return n}else if(e[r.key]>r.bound)return{check:r.check,why:r.says(e[r.key])}},Hi=(e,t,n=hi)=>t>=10&&e/t>n?`${e} of the ${t} motions at this change of frame are taken back by the next frame, over ${vi(n)}`:void 0,Ui=(e,t,n)=>`${e} of its ${t} outputs between source frames held, over ${vi(n)}`,Wi=e=>e===Math.floor(e),Gi=(e,t)=>e.fault!==void 0&&!Ni(t)&&!(t.torn===`keep`&&Wi(e.t)&&!e.drag&&!e.pairFault),Ki=(e,t,n)=>{let r=r=>Yi(e,t,n,r);if(n.dragged!==`skip`)return r(!1);if(n.dragEverywhere)return r(!0);let i=r(!1);return i.verdict===`moved`&&i.scores.judged>=50&&i.scores.dragged>(n.reversedShare??.1)?r(!0):i},qi=(e,t,n,r,i)=>{let a=Cr(e.size),o=Sr(e,Ae(i,e.frames)),s=qr(e,r,t);return kr(qr(e,n,t),a).some((e,t)=>{let[r,c]=a[t],[l,u]=wr(s,e),[d,f]=wr(o,e),[p,m]=i===n?[l-d,u-f]:[d-r,f-c],h=p*(l-r)+m*(u-c);return h<-1e-6&&h*h>.25*((l-r)*(l-r)+(u-c)*(u-c))})},Ji=(e,t)=>{if(e.model!==`translation`||t<1||t+2>=e.frames)return!1;let n=Sr(e,t),r=Sr(e,t+1),i=r[2]-n[2],a=r[5]-n[5],o=(e,t)=>{let n=t[2]-e[2],r=t[5]-e[5],o=Math.sqrt(n*n+r*r);return o>=1&&i*n+a*r<-1*o};return o(Sr(e,t-1),n)&&o(r,Sr(e,t+2))},Yi=({count:e,tau:t=0,tracks:n,lead:r=0,retained:i},a,o,s)=>{let c=Ni(o)||!!i?.size,l=n?.[r],u=Li.filter(e=>o[e.check]===`skip`),d=bi.some(({key:e})=>o[Ii[e]]===`shot`),f=a.map(t=>Ae(t.t,e)),p=/* @__PURE__ */ new Map;if(s)for(let e of pi(f)){let{drag:t,fault:n}=a[e];p.set(e,t&&!n?Hi(t[0],t[1],o.reversedShare):void 0)}let m=l&&(o.dragTwice||o.noStepBack)?Ir(l).filter(([e,t])=>e<t&&t-e<4):[],h=e=>{if(!p.get(e))return!1;let[t,n]=a[e].drag;return 2*t>n},g=(t,n)=>{if(t!==0&&t!==e-2||o.carried!==`skip`||m.some(([e,n])=>e<=t&&t<n))return!1;let r=/* @__PURE__ */ new Set,i=/* @__PURE__ */ new Set;a.forEach(({t:e,counts:n,fault:a},o)=>{e<=t||t+1<=e||(r.add(f[o]),a===void 0&&n&&n[`carried blob`]>50&&i.add(f[o]))});let[s,c]=a[n].drag;return i.size>=(s===c?1:r.size)},_=m.filter(([t,n])=>t!==0&&n!==e-1?!1:h(f.indexOf(t===0?n+1:t))),v=/* @__PURE__ */ new Map;if(o.dragTwice){let t=/* @__PURE__ */ new Set,n=[...p.keys()].filter(e=>p.get(e)||!m.some(([t,n])=>t<f[e]&&f[e]<=n));n.forEach((e,r)=>{let i=n[r-1];if(i===void 0||!p.get(i)||!p.get(e))return;let o=a[i].drag,s=a[e].drag;(f[e]===f[i]+1||2*(o[0]+s[0])>o[1]+s[1])&&t.add(i).add(e)});for(let[n,r]of p){if(!r||t.has(n))continue;let i=f[n-1];if(l&&h(n)){for(let e=Math.ceil(a[n-1].t)-1;e<=i;e++)Ji(l,e)&&v.set(e,r);g(i,n)&&v.set(i,r).set(i===0?-1:e-1,r)}p.set(n,void 0)}}let y=[],b=[],x=[],S=Ti,C=0,w=0,T,E,D,O=[],k,A=e=>{b.push(e),e.row&&y.push(e.row)},j=(e,t,n)=>{for(let r of e)A({k:r.k,t:r.t,check:t,why:n,row:r.row})};for(let e=0;e<a.length;e++){let n=a[e],r=n.t,c=f[e];if(n.drag&&!n.fault&&(C+=n.drag[0],w+=n.drag[1]),p.has(e)){let t=p.get(e),n=f[e-1];if(k=t===void 0?void 0:{m:n,why:t},t!==void 0){let e=O.length;for(;e&&O[e-1].n===n;)e--;e<O.length&&(S=O[e].from,j(O.splice(e),`dragged`,t),x.length=e)}}let l=Fi(n.edge,t,o.edgeDeep);if(l&&o.edge===`shot`&&(T??=l),Gi(n,o))throw Error(`the output at ${r}: ${n.fault}`);let m=n.fault??i?.get(e),h=m===void 0?void 0:{check:n.fault===void 0?`retained`:`fault`,why:m};if(Wi(r)){h?A({k:e,t:r,...h}):l&&o.edge===`skip`&&A({k:e,t:r,check:`edge`,why:l});continue}let g=n.counts;if(!g)throw Error(`no counts for the output at ${r}`);let _=Ei(S,r,c,g),y=Di(r,g,_);if(d&&(D=Bi(y,o)),D||T){x.push(y),S=_,E=e;break}let b=k&&(c===k.m||c===k.m+1)?k.why:v.get(Math.floor(r)),M=h??(l&&o.edge===`skip`?{check:`edge`,why:l}:void 0)??(u.length?Vi(y,o,u):void 0)??(b?{check:`dragged`,why:b}:void 0);if(M){A({k:e,t:r,...M,row:y});continue}x.push(y),(s||o.noStepBack)&&O.push({k:e,t:r,n:c,c:g,row:y,from:S}),S=_}if(o.noStepBack&&l&&E===void 0&&(b.length||_.length)){let e=Kr(l),t=new Set(b.map(e=>e.k)),n=(e,n)=>{if(t.size===b.length)return;let r=[...t].slice(b.length);j(O.filter(e=>t.has(e.k)),e,n),O=O.filter(e=>!t.has(e.k)),x=O.map(e=>e.row),S=O.reduce((e,t)=>Ei(e,t.t,t.n,t.c),Ti);for(let t of r)Wi(a[t].t)&&A({k:t,t:a[t].t,check:e,why:n})};for(let[n,r]of _){let i=n===0,o=(n+r)/2;a.forEach(({t:n},r)=>{t.has(r)||(i?n>=o:n<=o)||Er(Xr(l,f[r],qr(l,n,e)),l.size)>.25&&t.add(r)})}n(`dragged`,`the picture would extend a step that most of the moving detail reverses`);for(let n of t)for(let r of[n-1,n+1]){let i=a[Math.min(r,n)],o=a[Math.max(r,n)];i&&o&&!t.has(r)&&qi(l,e,i.t,o.t,a[n].t)&&t.add(r)}n(`back`,`the picture would step back between this output and a held one beside it`)}b.sort((e,t)=>e.t-t.t);let M=Oi(x,S,C,w),N=y.length,P=x.length+N,F=c&&N?yi([...x,...y].map(e=>e[`made up`]))/P:M[`made up`],I=c?P:x.length,L=I?(0+M.moved*x.length)/I:void 0,R=0;if(b.length){let e=new Set(b.map(e=>e.t)),t=0;for(let n of a)t=e.has(n.t)||t&&Wi(n.t)?t+1:0,R=Math.max(R,t)}let z=o.shotErrorShare===void 0?F>.01?Si(F):void 0:Math.fround(F)>Math.fround(o.shotErrorShare)?Ri(`shot`,F,o.shotErrorShare):void 0,[B,V]=D?[D.check,D.why]:o.dragged===`shot`&&M.judged>=50&&M.dragged>(o.reversedShare??.1)?[`dragged`,xi(M.dragged,o.reversedShare)]:z?[void 0,z]:T?[`edge`,T]:[void 0,void 0];if(E!==void 0&&V===void 0)throw Error(`the stop fired and the scores pass`);let H=V===void 0&&P>0&&N/P>o.heldShare,U=V??(H?Ui(N,P,o.heldShare):void 0)??(L!==void 0&&L<.005?Ci(L):void 0),W={stop:E===void 0?void 0:x.length-1,at:E,refuse:B,rows:x,scores:M,held:b,aside:y,run:R,local:s,fell:H};if(U===void 0)return{verdict:`moved`,why:`moved`,lines:[],...W};let G=[`moved ruled out: ${U}`,...M[`carried lasting`]>50?[wi]:[]];return{verdict:`repeat`,why:`refused: ${U}`,lines:G,...W}},Xi=Mi(`shot`),Zi=Mi(`skip`),Qi=(e,t)=>{if(t===`whole`){let t=Qi(e,Xi);if(t.verdict!==`moved`)return t;let{held:n}=Ki(e,e.inputs,Zi);return n.length?{verdict:`repeat`,why:`refused: ${n.length===1?`an output`:`${n.length} outputs`} a check finds wrong, the first: ${n[0].why}`,held:[]}:t}let n=e.inputs.find(e=>Gi(e,t));if(n)return{verdict:`repeat`,why:`refused: the output at ${n.t}: ${n.fault}`,held:[]};let{verdict:r,why:i,held:a}=Ki(e,e.inputs,t);return{verdict:r,why:i,held:a}},$i={CELL:4,SEED:.004,CHAIN:3,SUPPORT:.001,WEAK:5e-4,GAP:4,STILL:8,AGREE_GAP:10,RATIO:.8,KEEP:.9,SLIVER:.1,POINTS:518400},ea=/* @__PURE__ */ Error(`Invalid matrix entry.`),ta=e=>{if(e[0]===1&&e[4]===1&&e[8]===1&&e[1]===0&&e[3]===0&&e[6]===0&&e[7]===0&&Number.isFinite(e[2])&&Number.isFinite(e[5]))return[1,0,0-e[2],0,1,0-e[5],0,0,1];let t=[[e[0],e[1],e[2],1,0,0],[e[3],e[4],e[5],0,1,0],[e[6],e[7],e[8],0,0,1]];for(let e=0;e<3;e++){let n=e;for(let r=e+1;r<3;r++)Math.abs(t[r][e])>Math.abs(t[n][e])&&(n=r);[t[e],t[n]]=[t[n],t[e]];let r=t[e][e];if(r===0||!Number.isFinite(r))throw ea;for(let n=0;n<6;n++)t[e][n]=t[e][n]/r;for(let n=0;n<3;n++){if(n===e)continue;let r=t[n][e];for(let i=0;i<6;i++)t[n][i]=t[n][i]-r*t[e][i]}}return[t[0][3],t[0][4],t[0][5],t[1][3],t[1][4],t[1][5],t[2][3],t[2][4],t[2][5]]},na=(e,t)=>{let n=[];for(let r=0;r<9;r+=3)for(let i=0;i<3;i++)n.push(e[r]*t[i]+e[r+1]*t[3+i]+e[r+2]*t[6+i]);return n},ra=(e,t)=>{let n=(t-1)/2,r=[t,0,n,0,t,n,0,0,1],i=t===.125||t===.5||t===2?[1/t,0,(0-n)/t,0,1/t,(0-n)/t,0,0,1]:ta(r);return na(na(r,e),i)},ia=`






const LANES = 128u;
const PER = 8u;
const BLOCK = LANES * PER;

alias NormalSums = array<vec4f, 5>;




var<workgroup> cells: array<vec4f, BLOCK>;
const LEFT_OUT = vec4f(0.0, 0.0, -1.0, 0.0);



fn slotOf(k: u32) -> u32 { return k ^ ((k >> 3u) & 7u); }


fn addTranslation(s: ptr<function, NormalSums>, x: f32, y: f32, w: f32, r: f32, z: f32) {
  let a = pmul(x, w, z);
  let b = pmul(y, w, z);
  (*s)[0] = pin4((*s)[0] + vec4f(pmul(a, x, z), pmul(a, y, z), a, pmul(b, y, z)), z);
  (*s)[1] = pin4((*s)[1] + vec4f(b, w, 0.0, 0.0), z);
  (*s)[3].w = padd((*s)[3].w, pmul(a, r, z), z);
  (*s)[4] = pin4((*s)[4] + pin4(vec4f(b, w, 0.0, 0.0) * vec4f(r), z), z);
}


fn addSimilarity(s: ptr<function, NormalSums>, x: f32, y: f32, u: f32, v: f32, w: f32, r: f32, z: f32) {
  let scale = padd(pmul(x, u, z), pmul(y, v, z), z);
  let rotation = padd(pmul(y, u, z), -pmul(x, v, z), z);
  let a = pmul(x, w, z);
  let b = pmul(y, w, z);
  let c = pmul(scale, w, z);
  let d = pmul(rotation, w, z);
  (*s)[0] = pin4((*s)[0] + pin4(vec4f(a) * vec4f(x, y, scale, rotation), z), z);
  (*s)[1] = pin4((*s)[1] + vec4f(a, pin3(vec3f(b) * vec3f(y, scale, rotation), z)), z);
  (*s)[2] = pin4((*s)[2] + vec4f(b, pmul(c, scale, z), pmul(c, rotation, z), c), z);
  (*s)[3] = pin4((*s)[3] + vec4f(pmul(d, rotation, z), d, w, pmul(a, r, z)), z);
  (*s)[4] = pin4((*s)[4] + pin4(vec4f(b, c, d, w) * vec4f(r), z), z);
}



fn sumFour(k: u32, step: u32, z: f32) -> vec4f {
  let even = pin4(cells[k] + cells[k + 2u * step], z);
  let odd = pin4(cells[k + step] + cells[k + 3u * step], z);
  return pin4(even + odd, z);
}

fn sumEight(k: u32, step: u32, z: f32) -> vec4f {
  return pin4(sumFour(k, 2u * step, z) + sumFour(k + step, 2u * step, z), z);
}

fn writeNormal(s: NormalSums, lane: u32, offset: u32, z: f32) {
  workgroupBarrier();
  for (var k = 0u; k < 5u; k++) { cells[5u * lane + k] = s[k]; }
  workgroupBarrier();
  if (lane < 80u) { cells[lane] = sumEight(lane, 80u, z); }
  workgroupBarrier();
  if (lane < 20u) { cells[lane] = sumFour(lane, 20u, z); }
  workgroupBarrier();
  if (lane < 5u) {
    let sum = sumFour(lane, 5u, z);
    for (var i = 0u; i < 4u; i++) { partial[offset + 4u * lane + i] = sum[i]; }
  }
}
`;ra(ta([.999982599445375,-3511974633532521e-20,1.735008742563133,3511974633532521e-20,.999982599445375,-.0805093411728483,0,0,1]),.5/4);var aa=`


const W: u32 = 1920u;
const H: u32 = 1080u;
const SMALL_W: u32 = 240u;
const SMALL_PLANE: u32 = 240u * 270u;

fn srgbToLin(v: f32) -> f32 {
  let c = clamp(v, 0.0, 1.0);
  return select(pow((c + 0.055) / 1.055, 2.4), c / 12.92, c <= 0.04045);
}

fn srgbToLin3(c: vec3f) -> vec3f {
  return vec3f(srgbToLin(c.r), srgbToLin(c.g), srgbToLin(c.b));
}

fn linToBt709(l: f32) -> f32 {
  let v = max(l, 0.0);
  return select(1.099 * pow(v, 0.45) - 0.099, 4.5 * v, v < 0.018);
}

fn calRgb(c: vec3f, mode: u32) -> vec3f {
  let clamped = clamp(c, vec3f(0.0), vec3f(1.0));
  if (mode == 0u) {
    return clamped;
  }
  let lin = srgbToLin3(clamped);
  if (mode == 1u) {
    return pow(max(lin, vec3f(0.0)), vec3f(1.0 / 1.961));
  }
  if (mode == 2u) {
    return vec3f(linToBt709(lin.r), linToBt709(lin.g), linToBt709(lin.b));
  }
  return pow(max(lin, vec3f(0.0)), vec3f(1.0 / 2.2));
}

fn luma709(rgb: vec3f) -> f32 {
  return clamp(dot(rgb, vec3f(0.2126, 0.7152, 0.0722)), 0.0, 1.0);
}

fn sampleCal(tex: texture_external, samp: sampler, x: u32, y: u32, mode: u32) -> vec3f {
  let uv = (vec2f(f32(x), f32(y)) + 0.5) / vec2f(f32(W), f32(H));
  return calRgb(textureSampleBaseClampToEdge(tex, samp, uv).rgb, mode);
}

fn mean16(s: vec3u) -> vec3u {
  return (s + vec3u(7u) + ((s >> vec3u(4u)) & vec3u(1u))) >> vec3u(4u);
}

@group(0) @binding(0) var extTex: texture_external;
@group(0) @binding(1) var extSamp: sampler;
@group(0) @binding(2) var<storage, read_write> small: array<u32>;
@group(0) @binding(3) var<storage, read_write> frame: array<u32>;
@group(0) @binding(4) var<uniform> cutSlot: u32;
@group(0) @binding(5) var<uniform> calP: vec4u;

var<workgroup> sums: array<vec3u, 64>;

@compute @workgroup_size(16, 4)
fn extCutScan(@builtin(global_invocation_id) g: vec3u, @builtin(local_invocation_index) li: u32) {
  let x0 = g.x * 4u;
  let y0 = g.y * 2u;
  let mode = calP.x;
  var acc = vec3u(0u);

  for (var dy = 0u; dy < 2u; dy++) {
    let y = y0 + dy;
    let c0 = sampleCal(extTex, extSamp, x0, y, mode);
    let c1 = sampleCal(extTex, extSamp, x0 + 1u, y, mode);
    let c2 = sampleCal(extTex, extSamp, x0 + 2u, y, mode);
    let c3 = sampleCal(extTex, extSamp, x0 + 3u, y, mode);
    let rowBase = (y * W + x0) >> 1u;
    frame[rowBase] = pack2x16float(vec2f(luma709(c0), luma709(c1)));
    frame[rowBase + 1u] = pack2x16float(vec2f(luma709(c2), luma709(c3)));
    acc += vec3u(clamp(c0 * 65535.0 + 0.5, vec3f(0.0), vec3f(65535.0)));
    acc += vec3u(clamp(c1 * 65535.0 + 0.5, vec3f(0.0), vec3f(65535.0)));
    acc += vec3u(clamp(c2 * 65535.0 + 0.5, vec3f(0.0), vec3f(65535.0)));
    acc += vec3u(clamp(c3 * 65535.0 + 0.5, vec3f(0.0), vec3f(65535.0)));
  }

  sums[li] = acc;
  workgroupBarrier();
  if ((g.x & 1u) != 0u || (g.y & 1u) != 0u) { return; }
  let a = sums[li] + sums[li + 16u];
  let b = sums[li + 1u] + sums[li + 17u];
  let v = mean16(a) | (mean16(b) << vec3u(16u));
  let at = cutSlot * 3u * SMALL_PLANE + (g.y >> 1u) * SMALL_W + (g.x >> 1u);
  small[at] = v.x;
  small[at + SMALL_PLANE] = v.y;
  small[at + 2u * SMALL_PLANE] = v.z;
}

@group(0) @binding(0) var verTex: texture_external;
@group(0) @binding(1) var verSamp: sampler;
@group(0) @binding(2) var<storage, read> verFrame: array<u32>;
@group(0) @binding(3) var<storage, read_write> errOut: array<atomic<u32>>;
@group(0) @binding(4) var<uniform> verCalP: vec4u;

@compute @workgroup_size(16, 16)
fn extVerify(@builtin(global_invocation_id) gid: vec3u) {
  let x = gid.x * 4u + 1u;
  let y = gid.y * 4u + 1u;
  if (x >= W || y >= H) { return; }
  let y2 = luma709(sampleCal(verTex, verSamp, x, y, verCalP.x));
  let i = y * W + x;
  let pair = unpack2x16float(verFrame[i >> 1u]);
  let y1 = select(pair.x, pair.y, (x & 1u) != 0u);
  if (abs(y2 - y1) > (2.0 / 255.0)) {
    atomicAdd(&errOut[0], 1u);
  }
}

@group(0) @binding(0) var calTex: texture_external;
@group(0) @binding(1) var calSamp: sampler;
@group(0) @binding(2) var<storage, read_write> calOut: array<vec4f>;

@compute @workgroup_size(16, 16)
fn extCalSample(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= 60u || gid.y >= 34u) { return; }
  let x = gid.x * 32u + 16u;
  let y = gid.y * 32u + 16u;
  let uv = (vec2f(f32(x), f32(y)) + 0.5) / vec2f(f32(W), f32(H));
  calOut[gid.y * 60u + gid.x] = textureSampleBaseClampToEdge(calTex, calSamp, uv);
}
`,oa=8,sa=-1,ca=60,la=34,ua=2040,da=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,fa=e=>e<.018?4.5*e:1.099*e**.45-.099,pa=(e,t)=>{let n=Math.max(0,Math.min(1,e));if(t===0||n===0||n===1)return n;let r=da(n);return t===1?r**(1/1.961):t===2?fa(r):r**(1/2.2)},ma=(e,t)=>t?Math.max(0,Math.min(1,e/255)):Math.max(0,Math.min(1,(e-16)/219)),ha=(e,t)=>{let n=Math.min(t.length,Math.floor(e.length/4));if(n<=0)return{mode:0,mae:999};let r=0,i=1/0;for(let a=0;a<4&&i!==0;a++){let o=0;for(let r=0;r<n;r++){let s=r*4,c=pa(e[s],a),l=e[s+1]===e[s]?c:pa(e[s+1],a),u=e[s+2]===e[s+1]?l:pa(e[s+2],a),d=Math.max(0,Math.min(1,.2126*c+.7152*l+.0722*u));if(o+=Math.abs(d-t[r])*255,o/n>=i)break}if(a===0&&!Number.isFinite(o))return{mode:0,mae:1/0};let s=o/n;s<i&&(i=s,r=a)}return{mode:r,mae:i}},ga=(e,t,n)=>e===`iec61966-2-1`?0:e===`bt709`&&!t?/Mac OS X|Macintosh/i.test(n)?1:2:0,_a=(e,t,n,r)=>{if(typeof VideoDecoder>`u`)return!1;let i=e.codec??``;if(i.startsWith(`avc1.`)){if(!r||n===`nvidia`)return!1}else if(n!==`apple`||!(i.startsWith(`hvc1.`)||i.startsWith(`hev1.`)))return!1;return t.width>960&&t.height>540&&!te(t)},va=async(e,t,n,r)=>{if(!_a(e,t,n,r))return;let i={...e};delete i.hardwareAcceleration;try{return(await VideoDecoder.isConfigSupported(i)).supported?i:void 0}catch{return}},ya=e=>{if(!e.stamps)return;let t=/* @__PURE__ */ new Map;for(let n=0;n<e.units.length;n++){let r=e.stamps[n];if(!Number.isSafeInteger(r)||r<0||t.has(r))throw Error(`Invalid packet timestamp.`);t.set(r,e.units[n].n)}return t},ba=async(e,t,n,i)=>{let{device:a}=e,{signal:o}=i;o?.throwIfAborted();let s=Promise.all([At(a,`ext cutScan`,aa,{},`extCutScan`),At(a,`ext verify`,aa,{},`extVerify`),At(a,`ext calSample`,aa,{},`extCalSample`)]),[c,l,u]=await(o?pe(o)(s):s);o?.throwIfAborted();let{signal:d,untilClosed:f,abort:p}=me(),m=a.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),h=/* @__PURE__ */ new Uint32Array(4),g=t.config.codec.startsWith(`avc1.`),{width:_,height:v}=J(t.config),{displayAspectWidth:y,displayAspectHeight:b}=t.config,C=/* @__PURE__ */ Error(`Unexpected picture in the external scan.`),w,T,E=!1,D=0,O=he(t),k=ya(t),A=[],j=[],M=[],N=()=>{let e=M;M=[];for(let t of e)t()},P=()=>new Promise(e=>{M.push(e)}),F=()=>{let e=new VideoDecoder({output:t=>{d.aborted||e!==I?t.close():A.push(t),N()},error:t=>{e===I&&j.push(`${t.name}: ${t.message}`),N()}});try{return e.addEventListener(`dequeue`,N),e.configure(n),e}catch(t){throw e.state!==`closed`&&e.close(),t}},I=F(),L=[],R=()=>{if(!d.aborted){o?.removeEventListener(`abort`,R),p(),N();for(let e of A.splice(0))e.close();I.state!==`closed`&&I.close();for(let e of L)e.destroy()}},z=(e,t)=>{let n=a.createBuffer({size:e,usage:t});return L.push(n),n},B,V,H,U,W;try{B=z(16,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),V=z(ua*16,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC),H=z(ua*16,GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST),U=z(4,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST),W=z(4,GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST),o?.throwIfAborted()}catch(e){throw R(),e}o?.addEventListener(`abort`,R,{once:!0});let G=0,K=-1,q=!0,Y=!1,X=!1,Z=()=>{for(let e of A.splice(0))e.close();(Y||I.state!==`configured`)&&(I.state!==`closed`&&I.close(),I=F()),j.length=0,Y=!1,G=0,K=-1,q=!0},ee=()=>!d.aborted&&!j.length&&I.state===`configured`,te=async e=>{let t=e.format;if(t===`NV12`||t===`I420`){let t=a.importExternalTexture({source:e}),n=a.createCommandEncoder(),i=n.beginComputePass();i.setPipeline(u),i.setBindGroup(0,Ft(a,u,[t,m,V])),i.dispatchWorkgroups(4,3),i.end(),n.copyBufferToBuffer(V,0,H,0,ua*16),a.queue.submit([n.finish()]);let o=new Uint8Array(e.allocationSize()),[s]=await Promise.all([f(e.copyTo(o)),f(r(H,a.queue,GPUMapMode.READ))]);d.throwIfAborted();let c;try{c=new Float32Array(H.getMappedRange().slice(0))}finally{H.unmap()}let l=s[0].stride,p=s[0].offset,h=e.visibleRect?.width??e.codedWidth,g=e.visibleRect?.height??e.codedHeight,_=e.colorSpace.fullRange===!0,v=new Float32Array(ua);for(let e=0;e<la;e++){let t=Math.min(g-1,Math.floor((e*32+16)*g/S));for(let n=0;n<ca;n++){let r=Math.min(h-1,Math.floor((n*32+16)*h/x)),i=o[p+t*l+r];v[e*ca+n]=ma(i,_)}}let y=ha(c,v);if(!Number.isFinite(y.mae)||y.mae>=2)throw Error(`Zero-copy luma calibration MAE too high: ${y.mae.toFixed(2)}`);D=y.mode}else{let t=typeof navigator<`u`?navigator.userAgent:``;D=ga(e.colorSpace.transfer,e.colorSpace.fullRange,t)}h[0]=D,a.queue.writeBuffer(B,0,h),w=e.colorSpace,T=t,E=!0},ne=e=>{let{visibleRect:t,displayWidth:n,displayHeight:r,colorSpace:i}=e;if(t?.width!==_||t.height!==v||(n!==_||r!==v)&&(!y||!b||Math.abs(n-r*y/b)>1))throw C;let a=i.transfer;if(a===`pq`||a===`hlg`||w&&(w.transfer!==a||w.fullRange!==i.fullRange||w.matrix!==i.matrix||w.primaries!==i.primaries||T!==e.format))throw C},ie=e=>{try{let t=a.importExternalTexture({source:e.frame}),n=a.createCommandEncoder(),r=n.beginComputePass();r.setPipeline(l),r.setBindGroup(0,Ft(a,l,[t,m,e.luma,U,B])),r.dispatchWorkgroups(Math.ceil(x/64),Math.ceil(S/64)),r.end(),a.queue.submit([n.finish()])}finally{e.frame.close()}};return{range:async(e,n)=>{d.throwIfAborted();let o=re(),s=performance.now(),l=Array.from({length:n-e+1},(t,n)=>e+n),u=new Set(l),p=[],h=/* @__PURE__ */ new Map,_,v=()=>{for(let e of h.values())e.destroy();h.clear()},y=(t,r=[])=>(v(),{first:e,last:n,verdict:`refused`,luma:[],rgba:/* @__PURE__ */ new Map,rejected:t,failed:t,passes:1,flushed:r,ms:o}),b=async()=>{if(d.throwIfAborted(),I.decodeQueueSize>=oa){let e=performance.now();await P(),o.decode+=performance.now()-e;return}let e=t.units[G],n=await f(t.data(G));ee()&&(X&&=(I.decode(new EncodedVideoChunk({type:`key`,timestamp:sa,data:n})),!1),I.decode(new EncodedVideoChunk({type:e.key?`key`:`delta`,timestamp:t.stamps?.[G]??e.n,data:n})),G++,Y=!0,q=!1)},w=async(e,n)=>{let r=k&&e.timestamp!==sa?k.get(e.timestamp):e.timestamp;if(r===void 0||!Number.isSafeInteger(r)||r<sa||r>=t.units.length)throw C;if(K=Math.max(K,r),o.frames++,_){let e=i.gate?.();e&&await f(e),d.throwIfAborted();let t=_;_=void 0,ie(t)}if(!u.has(r))return;if(n&&g){p.push(r);return}ne(e),u.delete(r);let s=i.gate?.();s&&await f(s),d.throwIfAborted(),E||await te(e),d.throwIfAborted();let l=performance.now(),v=Q(a,x*S*2);h.set(r,v);let y=a.importExternalTexture({source:e}),b={format:e.format,matrix:`bt709`,native:!0,depth:t.depth};i.onCut(r,(e,t,n)=>{e.setPipeline(c),e.setBindGroup(0,Ft(a,c,[y,m,t,v,n,B])),e.dispatchWorkgroups(x/64,S/8)},b),o.luma+=performance.now()-l,o.reads++,_={n:r,frame:e,luma:v}},T=async(e=!1)=>{let t=A.shift();try{await w(t,e)}finally{_?.frame!==t&&t.close()}},D=async()=>{let e=performance.now();for(;ee()&&I.decodeQueueSize>0;)for(await P();A.length;)await T();if(d.throwIfAborted(),ee()){for(await f(I.flush().catch(e=>{j.push(`flush ${e.name}: ${e.message}`)})),o.decode+=performance.now()-e;A.length;)await T(!0);q=!0}};try{let i=O.keyBefore(e);(q||e<=K||G<i)&&(Z(),G=t.units[i].n===e&&e>0?O.keyBefore(e-1):i,X=g&&t.units[G].n===e);let c=a.createCommandEncoder();c.clearBuffer(U,0,4),a.queue.submit([c.finish()]);let m=Math.min(t.units.length,Math.max(...l.map(e=>O.unitOf[e]))+48);for(;u.size&&(A.length||G<m)&&ee();){for(;A.length&&u.size;)await T();u.size&&G<m&&await b()}if(u.size&&ee()&&await D(),_&&!q){let e=Math.min(t.units.length,G+48);for(;!A.length&&G<e&&ee();)await b();!A.length&&ee()&&await D()}if(d.throwIfAborted(),_){let e=_;_=void 0,ie(e)}if(!ee())throw q=!0,v(),Error(j[0]??`Hardware video decode failed.`);let x=a.createCommandEncoder();x.copyBufferToBuffer(U,0,W,0,4),a.queue.submit([x.finish()]),await f(r(W,a.queue,GPUMapMode.READ)),d.throwIfAborted();let S=0;try{S=new Uint32Array(W.getMappedRange())[0]}finally{W.unmap()}return o.wall=performance.now()-s,S>0?y(l):u.size?y([...u],p):{first:e,last:n,verdict:`frames`,luma:l.map(e=>h.get(e)),rgba:/* @__PURE__ */ new Map,rejected:[],failed:[],passes:1,flushed:[],ms:o}}catch(e){if(_&&=(_.frame.close(),void 0),R(),e===C)return y(l);throw v(),e}},close:R,slide:(e,n)=>{d.throwIfAborted(),ge(t,e,n,G),O=he(e),k=ya(e),t=e,G-=n,K-=n},covered:(e,n)=>{let r=t.units.length-48;if(G>r||e<0||n<e||n>=O.unitOf.length)return!1;for(let t=e;t<=n;t++)if(O.unitOf[t]+48>r)return!1;return!0},planes:void 0,buffered:void 0}},xa=`




@group(0) @binding(0) var<storage, read> planes: array<u32>;
@group(0) @binding(1) var<storage, read_write> rgb: array<vec2u>;
@group(0) @binding(1) var cells: texture_storage_2d<rg32uint, write>;
struct Row { weights: vec3f, gain: f32, zero: f32 }
@group(0) @binding(2) var<uniform> lumaRow: Row;
@group(0) @binding(3) var<storage, read_write> links: array<vec4u>;
@group(0) @binding(3) var<storage, read_write> frame: array<u32>;
override TEN: bool = false;

fn sampleAt(i: u32) -> i32 {
  if (TEN) { return i32((planes[i >> 1u] >> (16u * (i & 1u))) & 1023u); }
  return i32((planes[i >> 2u] >> (8u * (i & 3u))) & 255u);
}

fn uv(x: u32, row: i32) -> vec2i {
  let stride = (W + 1u) / 2u;
  let rows = (H + 1u) / 2u;
  let i = W * H + u32(clamp(row, 0, i32(rows) - 1)) * stride + x;
  return vec2i(sampleAt(i), sampleAt(i + stride * rows));
}


fn chroma(x: u32, y: u32) -> vec2i {
  let row = i32(y / 2u);
  let step = select(-1, 1, (y & 1u) != 0u);
  let a = uv(x, row - step);
  let b = uv(x, row);
  let c = uv(x, row + step);
  let d = uv(x, row + 2 * step);
  return filteredUV(a, b, c, d, y, TEN);
}

fn pixel(y: i32, colour: vec3i) -> vec2u {
  let c = rgbCodes(y, colour);
  return vec2u(c.r | (c.g << 16u), c.b | 0xffff0000u);
}

fn colours(y: vec2i, pair: vec2i) -> vec4u {
  let colour = uvColour(pair);
  return vec4u(pixel(y.x, colour), pixel(y.y, colour));
}

fn convertPair(g: vec3u, i: u32) -> vec4u {
  let y = vec2i(sampleAt(i), sampleAt(i + 1u)) * select(4, 1, TEN);
  return colours(y, chroma(g.x, g.y));
}


fn packedRow(i: u32, last: u32, chromaCode: i32) -> u32 {
  let scale = select(4u, 1u, TEN);
  return (u32(sampleAt(i)) * scale) | ((u32(sampleAt(last)) * scale) << 10u) | ((u32(chromaCode) * scale) << 20u);
}

@compute @workgroup_size(16, 16)
fn pack420(@builtin(global_invocation_id) g: vec3u) {
  let x = 2u * g.x;
  let y = 2u * g.y;
  if (x >= W || y >= H) { return; }
  let pair = uv(g.x, i32(g.y));
  let next = select(0u, 1u, x + 1u < W);
  let a = y * W + x;
  let b = min(y + 1u, H - 1u) * W + x;
  textureStore(cells, g.xy, vec4u(packedRow(a, a + next, pair.x), packedRow(b, b + next, pair.y), 0u, 0u));
}



fn reducedCode(i: u32, stride: u32) -> u32 {
  let sum = sampleAt(i) + sampleAt(i + 1u) + sampleAt(i + stride) + sampleAt(i + stride + 1u);
  return u32(select(sum, (sum + 2) >> 2u, TEN));
}

@compute @workgroup_size(16, 16)
fn halfCells(@builtin(global_invocation_id) g: vec3u) {
  let x = 2u * g.x;
  let y = 2u * g.y;
  if (x >= W || y >= H) { return; }
  let a = 4u * y * W + 2u * x;
  let b = a + 4u * W;
  let u = 4u * W * H + y * W + x;
  let first = reducedCode(a, 2u * W) | (reducedCode(a + 2u, 2u * W) << 10u) | (reducedCode(u, W) << 20u);
  let other = reducedCode(b, 2u * W) | (reducedCode(b + 2u, 2u * W) << 10u) | (reducedCode(u + W * H, W) << 20u);
  textureStore(cells, g.xy, vec4u(first, other, 0u, 0u));
}

fn storePair(i: u32, p: vec4u) {
  rgb[i] = p.xy;
  rgb[i + 1u] = p.zw;
}

@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) g: vec3u) {
  if (2u * g.x >= W || g.y >= H) { return; }
  let i = g.y * W + 2u * g.x;
  let at = g.y * ((W + 31u) & ~31u) + 2u * g.x;
  let pair = convertPair(g, i);
  rgb[at] = pair.xy;
  if (2u * g.x + 1u < W) { rgb[at + 1u] = pair.zw; }
}

fn storeLuma(i: u32, p: vec4u) {
  let u = luma16P(p.x, p.y, lumaRow.weights, lumaRow.zero);
  let v = luma16P(p.z, p.w, lumaRow.weights, lumaRow.zero);
  let a = half(u);
  let b = half(v);
  frame[i >> 1u] = a | (b << 16u);
  if (arrayLength(&frame) == W * H) {
    
    
    let x = select(bitcast<u32>(u), ((p.x & 7u) << 5u) | ((p.x >> 12u) & 16u) | (p.y & 15u), a < 256u);
    let y = select(bitcast<u32>(v), ((p.z & 7u) << 5u) | ((p.z >> 12u) & 16u) | (p.w & 15u), b < 256u);
    frame[(W * H + i) >> 1u] = (x & 65535u) | (y << 16u);
  }
}


@compute @workgroup_size(16, 16)
fn scan(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= W / 2u || g.y >= H) { return; }
  let i = g.y * W + 2u * g.x;
  let p = convertPair(g, i);
  storePair(i, p);
  storeLuma(i, p);
}

@group(0) @binding(1) var<storage, read_write> small: array<u32>;
@group(0) @binding(4) var<uniform> cutSlot: u32;



fn split(word: u32) -> vec2i {
  let high = word >> select(8u, 16u, TEN);
  return vec2i(vec2u(word, high) & vec2u(select(255u, 1023u, TEN)));
}

fn uvPair(x: u32, row: i32) -> vec4i {
  let i = W * H + u32(clamp(row, 0, i32(H / 2u) - 1)) * (W / 2u) + x;
  let shift = select(2u, 1u, TEN);
  let lane = select((x & 2u) * 8u, 0u, TEN);
  let a = split(planes[i >> shift] >> lane);
  let b = split(planes[(i + W * H / 4u) >> shift] >> lane);
  return vec4i(a.x, b.x, a.y, b.y);
}

fn fourY(i: u32) -> vec4i {
  if (TEN) { return vec4i(split(planes[i / 2u]), split(planes[i / 2u + 1u])); }
  let a = planes[i / 4u];
  return vec4i(split(a), split(a >> 16u)) * 4;
}

struct Block { topLeft: vec4u, topRight: vec4u, bottomLeft: vec4u, bottomRight: vec4u }

fn convertBlock(g: vec3u, i: u32) -> Block {
  let x = g.x * 2u;
  let y = g.y * 2u;
  let row = i32(g.y);
  let a = uvPair(x, row - 2);
  let b = uvPair(x, row - 1);
  let c = uvPair(x, row);
  let d = uvPair(x, row + 1);
  let e = uvPair(x, row + 2);
  let top = fourY(i);
  let bottom = fourY(i + W);
  return Block(
    colours(top.xy, filteredUV(d.xy, c.xy, b.xy, a.xy, y, TEN)),
    colours(top.zw, filteredUV(d.zw, c.zw, b.zw, a.zw, y, TEN)),
    colours(bottom.xy, filteredUV(b.xy, c.xy, d.xy, e.xy, y + 1u, TEN)),
    colours(bottom.zw, filteredUV(b.zw, c.zw, d.zw, e.zw, y + 1u, TEN)),
  );
}

fn cutSum(p: vec4u, i: u32) -> vec3u {
  storeLuma(i, p);
  return vec3u(p.x & 65535u, p.x >> 16u, p.y & 65535u) + vec3u(p.z & 65535u, p.z >> 16u, p.w & 65535u);
}


fn mean16(s: vec3u) -> vec3u {
  return (s + vec3u(7u) + ((s >> vec3u(4u)) & vec3u(1u))) >> vec3u(4u);
}



var<workgroup> sums: array<vec3u, 64>;
@compute @workgroup_size(16, 4)
fn cutScan(@builtin(global_invocation_id) g: vec3u, @builtin(local_invocation_index) i: u32) {
  let k = g.y * 2u * W + g.x * 4u;
  let p = convertBlock(g, k);
  sums[i] = cutSum(p.topLeft, k) + cutSum(p.topRight, k + 2u)
          + cutSum(p.bottomLeft, k + W) + cutSum(p.bottomRight, k + W + 2u);
  workgroupBarrier();
  if (g.x % 2u != 0u || g.y % 2u != 0u) { return; }
  let a = sums[i] + sums[i + 16u];
  let b = sums[i + 1u] + sums[i + 17u];
  let v = mean16(a) | (mean16(b) << vec3u(16u));
  let plane = (W / 8u) * (H / 4u);
  let at = cutSlot * 3u * plane + (g.y / 2u) * (W / 8u) + g.x / 2u;
  small[at] = v.x;
  small[at + plane] = v.y;
  small[at + 2u * plane] = v.z;
}


fn linkPair(p: vec4u) -> vec2u {
  let a = luma16P(p.x, p.y, lumaRow.weights, lumaRow.zero);
  let b = luma16P(p.z, p.w, lumaRow.weights, lumaRow.zero);
  return bitcast<vec2u>(vec2f(a, b));
}

fn restoreValue(h: u32, extra: u32) -> u32 {
  if (h < 256u) {
    if (h == 0u) { return 0u; }
    let rg = (extra >> 5u) | ((extra & 16u) << 12u);
    return bitcast<u32>(luma16P(rg, extra & 15u, lumaRow.weights, lumaRow.zero));
  }
  
  
  let sub = pmul(wholeP(h, lumaRow.zero), 0.000000059604644775390625, lumaRow.zero);
  let approx = select((h + (112u << 10u)) << 13u, bitcast<u32>(sub), h < 1024u);
  return approx + ((extra + 32768u - approx) & 65535u) - 32768u;
}

fn restored(i: u32) -> vec2u {
  let h = planes[i];
  let extra = planes[W * H / 2u + i];
  return vec2u(restoreValue(h & 65535u, extra & 65535u), restoreValue(h >> 16u, extra >> 16u));
}

@compute @workgroup_size(8, 8)
fn linkLuma(@builtin(global_invocation_id) g: vec3u) {
  if (4u * g.x >= W || 2u * g.y >= H) { return; }
  let k = g.y * 2u * W + g.x * 4u;
  
  
  if (arrayLength(&planes) == W * H) {
    links[k / 4u] = vec4u(restored(k / 2u), restored(k / 2u + 1u));
    links[(k + W) / 4u] = vec4u(restored((k + W) / 2u), restored((k + W) / 2u + 1u));
    return;
  }
  let p = convertBlock(g, k);
  links[k / 4u] = vec4u(linkPair(p.topLeft), linkPair(p.topRight));
  links[(k + W) / 4u] = vec4u(linkPair(p.bottomLeft), linkPair(p.bottomRight));
}
`,Sa=`

fn filteredUV(a: vec2i, b: vec2i, c: vec2i, d: vec2i, y: u32, ten: bool) -> vec2i {
  var sum = -346 * a + 3572 * b + 985 * c - 115 * d;
  if (y == 0u) { sum = 4432 * b - 336 * a; }
  if (y == 2u) { sum = -336 * a + 3473 * b + 959 * c; }
  return (sum >> vec2u(select(3u, 5u, ten))) - vec2i(65536);
}

fn uvColour(pair: vec2i) -> vec3i {
  return vec3i(14686 * pair.y, -1747 * pair.x - 4366 * pair.y, 17305 * pair.x);
}


fn rgbCodes(y10: i32, colour: vec3i) -> vec3u {
  let y = (y10 - 512) * (9539 * 128);
  let scaled = ((vec3i(y) + colour) >> vec3u(14u)) + vec3i(33387);
  return vec3u(clamp(scaled, vec3i(0), vec3i(65535)));
}
`,Ca=`

override SW: u32;
override SH: u32;
override DW: u32;
override DH: u32;
override TEN: bool;
@group(0) @binding(0) var<storage, read> raw: array<u32>;
@group(0) @binding(1) var<storage, read> taps: array<u32>;
@group(0) @binding(2) var<storage, read_write> resized: array<u32>;

fn code(i: u32) -> u32 {
  if (TEN) { return (raw[i / 2u] >> (16u * (i % 2u))) & 1023u; }
  return ((raw[i / 4u] >> (8u * (i % 4u))) & 255u) * 4u;
}

fn filtered(i: u32) -> u32 {
  let chroma = i >= DW * DH;
  let cw = (DW + 1u) / 2u;
  let uv = cw * ((DH + 1u) / 2u);
  let third = i >= DW * DH + uv;
  let offset = select(0u, DW * DH + select(0u, uv, third), chroma);
  let w = select(DW, cw, chroma);
  let origin = select(0u, DW + DH, chroma);
  let x = origin + (i - offset) % w;
  let y = origin + w + (i - offset) / w;
  let stride = select(SW, (SW + 1u) / 2u, chroma);
  let base = select(0u, SW * SH + select(0u, stride * ((SH + 1u) / 2u), third), chroma);
  var sum = 0u;
  for (var b = taps[y]; b < taps[y + 1u]; b++) {
    let row = base + (taps[b] & 65535u) * stride;
    var line = 0u;
    for (var a = taps[x]; a < taps[x + 1u]; a++) {
      line += code(row + (taps[a] & 65535u)) * (taps[a] >> 16u);
    }
    sum += line * (taps[b] >> 16u);
  }
  return (sum + 2097152u) >> 22u;
}

@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) g: vec3u) {
  let i = 2u * g.x;
  let count = DW * DH + 2u * ((DW + 1u) / 2u) * ((DH + 1u) / 2u);
  if (i >= count) { return; }
  var word = filtered(i);
  if (i + 1u < count) { word |= filtered(i + 1u) << 16u; }
  resized[g.x] = word;
}
`,wa=(e,t,n=!1)=>{let r=q(e),i=q(t),a=[[e.width,t.width],[e.height,t.height],[r.stride,i.stride],[r.rows,i.rows]],o=Array(a.reduce((e,[,t])=>e+t,1)),s=0,c=(e,t)=>{t&&o.push(t<<16|e)};for(let[e,t]of a)for(let r=0;r<t;r++)if(o[s++]=o.length,e<=t){let i=Math.max(0,Math.min(e-1,(r+.5)*e/t-.5)),a=Math.floor(i),o=i-a;if(n&&t>=2*e){let t=a>0?Math.round(2048*(1-o)*(1-o)*(1-o)/6):0,n=a+1<e?Math.round(2048*(5+o*(-3+o*(-3+2*o)))/6):2048,r=a+2<e?Math.round(2048*o*o*o/6):0;c(a-1,t),c(a,n-t),c(a+1,2048-n-r),c(a+2,r);continue}let s=Math.round(o*2048);c(a,2048-s),c(a+1,s)}else{let n=0;for(let i=Math.floor(r*e/t);i*t<(r+1)*e;i++){let a=Math.min(e,(i+1)*t-r*e),o=Math.round(a*2048/e);c(i,o-n),n=o}}return o[s]=o.length,Uint32Array.from(o)},Ta=(e,t,n,r)=>At(e,`scale I420`,Ca,{SW:t.width,SH:t.height,DW:n.width,DH:n.height,TEN:+(r===10)}),Ea=(e,t,n,r,i,a)=>{let o=q(n,10),s=Q(e,wa(t,n)),c;try{c=Ft(e,r,[i,s,a])}catch(e){throw s.destroy(),e}let l=(e,t)=>{e.setPipeline(r),e.setBindGroup(0,t),e.dispatchWorkgroups(Math.ceil(o.bytes/4/256))},u=(t,n=a)=>l(t,n===a?c:Ft(e,r,[i,s,n])),d,f;return{encode:u,foreground:ne(t,n)?o=>{d??=Q(e,wa(t,n,!0)),f??=Ft(e,r,[i,d,a]),l(o,f)}:void 0,destroy:()=>{s.destroy(),d?.destroy()}}},Da=4194304,Oa=3,ka=(e,t,n)=>{let{queue:r}=e,i=n&&t>=Da/2&&t<Da,a=Q(e,i?Da:t),o=t-t%4,s=/* @__PURE__ */ new Uint8Array(4),c=(e,n)=>{o&&r.writeBuffer(n,0,e.buffer,e.byteOffset,o),o<t&&(s.set(e.subarray(o)),r.writeBuffer(n,o,s))},l=i?Oa:0,u=1/0,d=0,f=0,p=!1,m,h=(e,n=a,i)=>{if(e.byteLength!==t)throw Error(`incomplete I420 frame`);if(l){let t=performance.now();c(e,n),u=Math.min(u,performance.now()-t),l--,u<.2?l=0:l||(p=!0);return}if(!p){c(e,n);return}let s=!m&&i&&i.byteLength===t&&i.buffer.byteLength===Da&&i.byteOffset%256==0&&t===o;!s&&!m&&(m=new Uint8Array(Da),d=f=0);let h=d>0&&d<=Oa,g=h?performance.now():0;if(s?r.writeBuffer(n,0,i.buffer):(m.set(e),r.writeBuffer(n,0,m)),h&&(f+=performance.now()-g,d===Oa&&f*2>=Oa*u&&(p=!1,m=void 0)),d++,s)return{buffer:n,offset:i.byteOffset,size:t}};return{buffer:a,write:h,keep:(n,r,i)=>{let a=p?Da:Math.max(16,Math.ceil(t/4)*4);if(!(r>=a)||n.byteLength!==t)return;let o=Q(e,a);try{return h(n,o,i)??{buffer:o}}catch(e){throw o.destroy(),e}}}},Aa=[Zt,Sa,xa].join(`
`),ja=(e,t,n=8)=>At(e,`I420 cuts and luma`,Aa,{TEN:+(n===10||t.width!==1920||t.height!==1080)},`cutScan`),Ma=(e,{width:t,height:n},r,i)=>{let a=i&&e.width===2*t&&e.height===2*n&&t%2==0&&n%2==0,o=!a&&(e.width!==t||e.height!==n);return{scaled:o,constants:{TEN:r===10||o?1:0,...t!==1920||n!==1080?{W:t,H:n}:{}},halve:a}},Na=(e,t,n)=>At(e,`I420 cells`,Aa,t,n?`halfCells`:`pack420`),Pa=async(e,t,n,r=8)=>{let{scaled:i,constants:a,halve:o}=Ma(t,n,r,!0);await Promise.all([Na(e,a,o),i&&Ta(e,t,n,r)])},Fa=async(e,t,n,r,i,a)=>{let{width:o,height:s}=r,c=i===`cells`,{bytes:l}=q(n,t),{scaled:u,constants:d,halve:f}=Ma(n,r,t,c),p=()=>At(e,`I420 to float32 luma`,Aa,d,`linkLuma`),[m,h,g,_]=await Promise.all([c?Na(e,d,f):i===`cuts`?ja(e,n,t):At(e,`I420 to RGB`,Aa,d),i===`scan`?At(e,`I420 to RGB and luma`,Aa,d,`scan`):void 0,i===`link`?p():void 0,u?Ta(e,n,r,t):void 0]);a?.throwIfAborted();let v=i===`scan`||i===`cuts`||i===`link`,{buffer:y,write:b,keep:x}=ka(e,l,v&&!u),S=y,C,w,T=()=>{S!==y&&S.destroy(),y.destroy(),C?.destroy()};try{v&&(C=Lt(e,U(I,!0))),_&&(S=Q(e,q(r,10).bytes),w=Ea(e,n,r,_,y,S))}catch(e){throw T(),e}let E=c?ee(r).height:s;return{pipe:m,fused:h,row:C,link:p,linked:g,input:S,bytes:l,resize:w,write:b,keep:x,submit:(t,n,r,i=w?.encode,a)=>{t&&b(t);let s=a??e.createCommandEncoder(),c=s.beginComputePass();t&&i?.(c),c.setPipeline(n),c.setBindGroup(0,r),c.dispatchWorkgroups(Math.ceil(o/32),Math.ceil(E/16)),c.end(),a||e.queue.submit([s.finish()])},destroy:()=>{w?.destroy(),T()}}},Ia=async(e,t=8,n,r)=>{let{pipe:i,input:a,row:o,resize:s,write:c,keep:l,destroy:u}=await Fa(e.device,t,n,K,`cuts`,r);return{prepare:(t,n,r,u)=>{let d=(!s&&n.size===8294400?u?.retain(n,e=>l(t,e,r)):void 0)??c(t,void 0,r)??a;return(t,r,a)=>{s?.encode(t),t.setPipeline(i),t.setBindGroup(0,Ft(e.device,i,[d,r,o,n,a])),t.dispatchWorkgroups(x/64,S/8)}},destroy:u}},La=async(e,t=8,n,r,i)=>{let{input:a,pipe:o,submit:s,destroy:c}=await Fa(e.device,t,n,r,`cells`,i),l=/* @__PURE__ */ new WeakMap;return{pack:(t,n)=>{let r=l.get(n);r||(r=Ft(e.device,o,[a,n]),l.set(n,r)),s(t,o,r)},destroy:c}},Ra=async(e,t=8,n=!1,r=K,i=K,a)=>{let{device:o}=e,{width:s,height:c}=i;if(n&&(s!==1920||c!==1080))throw Error(`The scan needs the analysis grid.`);let{pipe:l,fused:u,row:d,link:f,linked:p,input:m,bytes:h,resize:g,write:_,keep:v,submit:y,destroy:b}=await Fa(o,t,r,i,n===`float32`?`link`:n?`scan`:`rgb`,a),x=Z(s)*c*8,S,C,w=n===`float32`&&!g?/* @__PURE__ */ new Map:void 0,T=0,E=(e,t=0)=>{if(!w)return;let n=w.get(e);if(typeof n==`number`)t=n,w.delete(e);else if(n)return n;if(t<=T)return;let r=v(e,t-T);return r&&(w.set(e,r),T+=r.buffer.size),r},D=()=>S??=Q(o,x),O=n&&g&&h>m.size?e=>{let t=Q(o,m.size);try{_(e);let n=o.createCommandEncoder(),r=n.beginComputePass();return g.encode(r,t),r.end(),o.queue.submit([n.finish()]),{convert:e=>{if(e.size!==x)throw Error(`incorrect RGBA16 buffer size`);y(void 0,l,Ft(o,l,[t,e]))},destroy:()=>t.destroy()}}catch(e){throw t.destroy(),e}}:void 0;return{convert:(e,t=D(),n,r)=>{if(t.size!==x)throw Error(`incorrect RGBA16 buffer size`);let i=E(e);if(n){if(!u||n.size!==4147200)throw Error(`invalid I420 scan destination`);y(e,u,Ft(o,u,[m,t,d,n]),g?.encode,r)}else if(i)y(void 0,l,Ft(o,l,[i,t]),void 0,r);else{let n=t===S?C??=Ft(o,l,[m,t]):Ft(o,l,[m,t]);y(e,l,n,g?.encode,r)}return t},foreground:n&&g?.foreground?(e,t=D())=>{if(t.size!==x)throw Error(`incorrect RGBA16 buffer size`);return y(e,l,Ft(o,l,[m,t]),g.foreground),t}:void 0,retain:O,link:d&&(async()=>{let e=p??await f();return(t,n,r=0,i)=>{if(n.size!==8294400)throw Error(`invalid I420 link destination`);if(i){if(!w||i.frame.size!==n.size||i.frame===n||w.has(t))throw Error(`invalid I420 scan handoff`);y(void 0,e,Ft(o,e,[i.frame,void 0,d,n])),i.raw?w.set(t,i.raw):r>T&&w.set(t,r);return}let a=E(t,r);y(a?void 0:t,e,Ft(o,e,[a??m,void 0,d,n]))}}),destroy:()=>{if(b(),S?.destroy(),w)for(let e of w.values())typeof e!=`number`&&e.buffer.destroy();w?.clear()}}},za=y(24/255),Ba=y(P/65535),Va=y(65535/P),Ha=e=>{let t=ai(e);return{...t,w:t.whole?/* @__PURE__ */ new Float32Array(8):ii(t.frac)}},Ua=e=>{let t=Zr(e);return{r:t,translation:Qr(t),x:Ha(t[2]),y:Ha(t[5]),e:Float32Array.from([t[0]-1,t[1],t[2],t[3],t[4]-1,t[5],t[6],t[7]])}},Wa=(e,t=K)=>({n:e,t:e,other:void 0,leadTrack:0,lead:Ua(xr),rect:[0,t.width,0,t.height],own:0,candidates:[],readings:[],samples:[xr]}),Ga=e=>e[1]===0&&e[3]===0&&e[6]===0&&e[7]===0,Ka=(e,t)=>(e[0]*t+e[2])/e[8],qa=(e,t)=>(e[4]*t+e[5])/e[8],Ja=(e,[t,n],r=0)=>{let i=1e-6+r,a=(e,t)=>{let n=t=>t>=-i&&t<=e-1+i,r=0,a=e;for(;r<a&&!n(t(r));)r++;for(;a>r&&!n(t(a-1));)a--;return[r,a]},[o,s]=a(n,t=>Ka(e,t)),[c,l]=a(t,t=>qa(e,t));return o===s||c===l?[0,0,0,0]:[o,s,c,l]},Ya=(e,t)=>e[0]===e[1]||e[0]>=t[0]&&e[1]<=t[1]&&e[2]>=t[2]&&e[3]<=t[3],Xa=(e,t,n,r,i=new Float32Array(e))=>{if(t===1&&r===1&&e>1&&Number.isFinite(n)){let t=0,r=e;for(;t<e&&t+n<-.5;)i[t++]=-1;for(;r>t&&r-1+n>e-.5;)i[--r]=-1;let a=e-1;t<r&&t+n<0&&(i[t++]=0),r>t&&r-1+n>a&&(i[--r]=a);for(let e=t;e<r;e++)i[e]=(e+n)*2/a-1;for(let e=t;e<r;e++)i[e]=y(i[e]+1)/2*a}else for(let a=0;a<e;a++){let o=(t*a+n)/r;i[a]=o>=-.5&&o<=e-.5?O(o,e):-1}return i},Za=(e,[t,n],r)=>{if(r&&r.length<n+t)throw Error(`insufficient position storage`);return{xs:Xa(n,e[0],e[2],e[8],r?.subarray(0,n)),ys:Xa(t,e[4],e[5],e[8],r?.subarray(n,n+t))}},Qa=(e,[t,n])=>{let r=Yr(e),i=(e,t)=>{let n=r[6]*e+r[7]*t+r[8];return[(r[0]*e+r[1]*t+r[2])/n,(r[3]*e+r[4]*t+r[5])/n,n]},a=i(0,0),o=i(n-1,0),s=i(0,t-1),c=i(n-1,t-1);if([a,o,s,c].some(e=>!(e[2]>0))||!(a[0]<o[0]&&s[0]<c[0]&&a[1]<s[1]&&o[1]<c[1]))return;let l=Math.max(0,Math.ceil(Math.max(a[0],s[0])+2)),u=Math.min(n,Math.floor(Math.min(o[0],c[0])-2)+1),d=Math.max(0,Math.ceil(Math.max(a[1],o[1])+2)),f=Math.min(t,Math.floor(Math.min(s[1],c[1])-2)+1);return l<u&&d<f?[l,u,d,f]:void 0},$a=(e,[t,n],r)=>{if(r&&r.length<3*(n+t))throw Error(`insufficient side storage`);let i=r?r.subarray(0,3*n):new Float32Array(3*n),a=r?r.subarray(3*n,3*(n+t)):new Float32Array(3*t);for(let t=0;t<n;t++){let r=Ka(e,t),a=-r,o=r-(n-1),s=Math.max(a,o),c=y(s),l=3*t;i[l]=c,i[l+1]=y(s-c),i[l+2]=a>=o?0:1}for(let n=0;n<t;n++){let r=qa(e,n),i=-r,o=r-(t-1),s=Math.max(i,o),c=y(s),l=3*n;a[l]=c,a[l+1]=y(s-c),a[l+2]=i>=o?2:3}return{x:i,y:a}},eo=(e,[t,n])=>{let r=1.5,i=1e-6,a=n-1,o=t-1,s=[0,0,0,0],c=()=>s.reduce((e,t,n)=>t>i&&t<r?e|1<<n:e,0),l=(t,n)=>e[6]*t+e[7]*n+e[8],u=(t,n,r,c=!1)=>{let u=l(t,n),d=(e[0]*t+e[1]*n+e[2])/u,f=(e[3]*t+e[4]*n+e[5])/u,p=Math.max(-d,d-a),m=Math.max(-f,f-o),h=p>=m?d<0?0:1:f<0?2:3;if(c&&h!==r)return!1;let g=Math.max(p,m);return g>s[h]&&(s[h]=g),h!==r&&(r===0?-d:r===1?d-a:r===2?-f:f-o)>i},d=(t,n)=>e[t]*l(0,n)-e[6]*(e[t+1]*n+e[t+2]),f=(t,n)=>e[t+1]*l(n,0)-e[7]*(e[t]*n+e[t+2]),p=Math.min(l(0,0),l(a,0),l(0,o),l(a,o)),m=p>0&&d(0,0)>=0&&d(0,o)>=0&&f(3,0)>=0&&f(3,a)>=0;if(m&&Ga(e)){let t=a>>1,n=o>>1,r=Ka(e,t),i=qa(e,n);if(r>=0&&r<=a&&i>=0&&i<=o)return u(0,n,0),u(a,n,1),u(t,0,2),u(t,o,3),c()}if(m&&t>=1&&n>=1&&Number.isInteger(t)&&Number.isInteger(n)&&Number.isFinite(p)){let t=(e,t)=>{if(t<=i)return!0;let n=e<2?o:a;for(let c of[Math.floor(n/2),0,n])if(e<2?u(e?a:0,c,e,!0):u(c,e===2?0:o,e,!0),s[e]>=r||s[e]>i&&t<r)return!0;return!1},n=(n,r,i)=>{let s=e[n]*a,c=e[n+1]*o,l=e[n+2];return t(r,-(Math.min(0,s)+Math.min(0,c)+l)/p)&&t(r+1,(Math.max(0,s)+Math.max(0,c)+l)/p-i)};if(n(0,0,a)&&n(3,2,o))return c();s.fill(0)}if(m){let e=[0,o].every(e=>d(0,e)>Math.abs(d(3,e))),i=[0,a].every(e=>f(3,e)>Math.abs(f(0,e)));for(let a=0;a<4;a++){let o=a<2,c=o?t:n,l=o?n:t;for(let t=0;t<c&&s[a]<r;t++)for(let n=0;n<l;n++){let r=a%2?l-1-n:n;if(!u(o?r:t,o?t:r,a)||(o?e:i))break}}}else for(let e=0;e<t;e++)for(let t=0;t<n;t++)u(t,e,-1);return c()},to=([e,t],n)=>{if(!n||n.width===t&&n.height===e)return;let r=n.width/t,i=n.height/e,a=[r,0,(r-1)/2,0,i,(i-1)/2,0,0,1],o=Yr(a);return{size:[n.height,n.width],project:e=>e[8]===1&&Qr(e,0)?[1,0,r*e[2],0,1,i*e[5],0,0,1]:Jr(Jr(a,e),o)}},no=(e,t,n)=>{let{tracks:r,lead:i,tau:a,zone:o}=e.moved,s=n&&to(r[i].size,n);return{tracks:r,lead:i,tau:a,curves:r.map(e=>Kr(e)),count:e.frames[1]-e.frames[0]+1,...t&&{fill:t},...s&&{grid:s},...o&&{zone:o}}},ro=({tracks:e,lead:t,count:n,grid:r,zone:i},a,o=a)=>{if(!i)return;let s=e[t],c=Yr(Sr(s,a)),l=[];for(let e of o>a?[1,-1]:[-1,1])for(let t=a+e;t>=0&&t<n&&Math.abs(t-a)<=6;t+=e){let e=Jr(Sr(s,t),c);if(!(Er(e,s.size)<1)){l.push({m:t,judge:Ua(r?r.project(e):e)});break}}return l.length?{zone:i,beside:l}:void 0},io=(e,t,n)=>e.map((e,r)=>qr(e,n,t[r])),ao=/* @__PURE__ */ new WeakMap,oo=({e},[t,n])=>{let r=r=>Math.abs(e[r])*n+Math.abs(e[r+1])*t,i=r(6);return r(0)+Math.abs(e[2])+n*i<1e-8&&r(3)+Math.abs(e[5])+t*i<1e-8},so=({e},[t,n])=>{let r=n-1,i=t-1,a=t=>Math.abs(e[t])*r+Math.abs(e[t+1])*i,o=a(6);if(!(n>=1&&t>=1&&n<=4096&&t<=4096&&o<=.01&&a(0)+Math.abs(e[2])+r*o<=64&&a(3)+Math.abs(e[5])+i*o<=64))return;let s=0;for(let t of[0,r])for(let n of[0,i]){let a=1+e[6]*t+e[7]*n,o=(t+e[0]*t+e[1]*n+e[2])/a,c=(n+e[3]*t+e[4]*n+e[5])/a;o<=.01&&(s|=1),o>=r-.01&&(s|=2),c<=.01&&(s|=4),c>=i-.01&&(s|=8)}return s},co=(e,t,n=!1,r)=>{let i=e.readingsOnly&&!n&&r!==void 0,{tracks:a,lead:o,curves:s,count:c,grid:l}=e,u=l?.size??a[0].size,d=Ae(t,c),f=Me(t,c),p=io(a,s,t),m=l?p.map(l.project):p,h=l?(e,t)=>l.project(Sr(e,t)):Sr,g=a[o],_=m.map(Yr),v=h(g,d),y=Jr(v,_[o]),b=Ua(y),x=Ga(y)?Ja(y,u):void 0,S=i&&e.measureEdge&&!x,C=S&&b.translation&&oo(b,u),w=x||C?void 0:Qa(y,u),T=S&&w&&!b.translation?so(b,u):void 0,E=C||T===0,D=!E&&(!x||x[0]!==0||x[1]!==u[1]||x[2]!==0||x[3]!==u[0]),O=D&&e.fill===`own`?eo(y,u):0,k=e.readingsOnly&&!n&&O&&x&&y[0]===1&&y[4]===1&&y[8]===1&&(y[2]===0||O&(y[2]<0?1:2))&&(y[5]===0||O&(y[5]<0?4:8)),A=[];for(let e=Math.max(0,d-12);e<=d+12&&e<c;e++)e!==d&&Math.abs(e-t)<=12&&A.push(e);A.sort((e,n)=>Math.abs(e-t)-Math.abs(n-t)||e-n);let j,M=ao.get(e);(!M||M.n!==d)&&(M={n:d,entries:/* @__PURE__ */ new Map,identity:M?.identity},ao.set(e,M));let N=[],P=T!==void 0&&(T&~O)===0,F=k||C||P?[]:void 0;for(let t of A){let a=h(g,t),s=Jr(a,_[o]),c=Ga(s)?Ja(s,u):void 0,l=e.measureEdge&&c?Ja(s,u,.5):void 0,f=l??c,p=f&&x&&Ya(f,x);if(n||!p){if(F){j??=Yr(v),F.push({m:t});continue}let e=M.entries.get(t);if(!e){j??=Yr(v);let n=Jr(a,j);e={judge:Ua(n)},Ga(n)&&(i&&r!==d?e.positionMatrix=n:e.positions=Za(n,u)),e.positionMatrix||M.entries.set(t,e)}N.push({m:t,move:Ua(s),rect:c,...l&&{reach:l},...e})}}let I=[];for(let e of f)a.forEach((t,n)=>{let r=e===d&&n===o,a=r?y:Jr(h(t,e),_[n]),s=$r(a),c,l;Ga(a)&&(s&&a.every((e,t)=>e===xr[t])?c=M.identity??=Za(xr,u):i?l=a:c=Za(a,u)),I.push({frame:e,track:n,a,stands:s,kind:e===d?`own`:s?`stands`:`carried`,move:r?b:Ua(a),positions:c,...l&&{positionMatrix:l}})});let L=ro(e,d,t);for(let e of L?.beside??[])e.move=Ua(Jr(h(g,e.m),_[o]));return{t,n:d,other:f.find(e=>e!==d),lead:b,leadTrack:o,own:O,measureEdge:e.measureEdge,rect:E?[0,u[1],0,u[0]]:x,...x&&D&&(i?{sideMatrix:y}:{sides:$a(y,u)}),...w&&!E&&{inner:w},...T!==void 0&&!E&&{projectedSides:T},candidates:N,...F&&{borderHistory:F},readings:I,...L&&{kept:L},samples:m}},lo=.25,uo=1.4302966531242027,fo=Object.freeze({off:{open:0,bell:!1},light:{open:.25,bell:!1},sphinx30:{open:.7275,bell:!0}}),po=e=>{let t=Math.PI*uo*(2*e-1),n=t*t,r=1,i=1;for(let e=1;e<=18;e++)i=-i*n/(2*e*(2*e+3)),r+=i;return r},mo=/* @__PURE__ */ new Map,ho=(e,t)=>{let n=t?e:-e,r=mo.get(n);return r||(r=Object.freeze(Array.from({length:e},(n,r)=>t?po((r+.5)/e):1)),mo.set(n,r)),r},go=(e,t,n)=>{let{open:r,bell:i}=fo[n];if(!r||t>e.count-.5)return;let{tracks:a,lead:o,curves:s,count:c,grid:l}=e,u=a[o],d=l?.size??u.size,f=s[o],p=e=>qr(u,t+r*(e-.5),f,1),m=f.plain&&f.times.length>1,h=(e,t)=>{let n=m&&Number.isFinite(e[2])&&Number.isFinite(e[5])&&Number.isFinite(t[2])&&Number.isFinite(t[5])?[1,0,0+(e[2]-t[2]),0,1,0+(e[5]-t[5]),0,0,1]:Jr(e,Yr(t));return l?l.project(n):n},g=Array.from({length:9},(e,t)=>p(t/8)),_=8*Math.sqrt(Math.max(...g.slice(1).map((e,t)=>Er(h(e,g[t]),d))));if(_<lo)return;let v=Math.min(128,Math.max(4,Math.ceil(2*_))),y=g[4],b=Ae(t,c),x=ro(e,b,t)?.beside[0],S=0;return{steps:Array.from({length:v},(e,t)=>{let n=h(y,p((t+.5)/v));return m&&!x&&(S=Math.max(S,Math.abs(n[2]),Math.abs(n[5]))),n}),weights:ho(v,i),margin:S<Math.min(...d)?Math.ceil(S):0,stands:x?x.m>b?16:1:0}},_o=`


var<workgroup> shiftTile: array<vec3f, 529>;
var<workgroup> shiftCols: array<vec3f, 368>;

fn tilePair(k: u32) -> array<Range, 2> {
  return rangePair(shiftTile[k], shiftTile[k + 1u], shiftTile[k + 2u], shiftTile[k + 3u]);
}



fn tileCorners(b: Bi, base: vec2i) -> Corners {
  let q = vec2i(i32(b.x0), i32(b.y0)) - base + vec2i(3);
  if (any(q < vec2i(1)) || any(q > vec2i(20))) { return Corners(); }
  let k = u32(q.y - 1) * 23u + u32(q.x - 1);
  return Corners(true, ranges4(b, tilePair(k), tilePair(k + 23u), tilePair(k + 46u), tilePair(k + 69u)));
}

fn shiftProduct(v: vec3f, w: f32, z: f32) -> vec3f {
  
  return vec3f(fmaP(v.x, w, z, z), fmaP(v.y, w, z, z), fmaP(v.z, w, z, z));
}

fn shiftRows(base: vec2i, whole: bool, l: u32, z: f32) {
  
  for (var i = l; i < 23u * 32u; i += 256u) {
    let x = i % 32u;
    let y = i / 32u;
    if (x < 23u) { shiftTile[y * 23u + x] = shiftPixel(base.x + i32(x) - 3, base.y + i32(y) - 3); }
  }
  workgroupBarrier();
  for (var k = l; k < 368u; k += 256u) {
    if (whole) {
      shiftCols[k] = shiftTile[k + 23u * 3u];
      continue;
    }
    var v = shiftProduct(shiftTile[k], shiftY(0u), z);
    for (var j = 1u; j < 8u; j++) {
      v = pin3(v + shiftProduct(shiftTile[k + 23u * j], shiftY(j), z), z);
    }
    shiftCols[k] = v;
  }
  workgroupBarrier();
}

fn shiftColumn(l: u32, whole: bool, z: f32) -> vec3f {
  let k = l / 16u * 23u + l % 16u;
  if (whole) { return shiftCols[k + 3u]; }
  var v = shiftProduct(shiftCols[k], shiftX(0u), z);
  for (var j = 1u; j < 8u; j++) {
    v = pin3(v + shiftProduct(shiftCols[k + j], shiftX(j), z), z);
  }
  return v;
}
`,vo=`


struct View { width: u32, height: u32, x0: u32, y0: u32, colour: u32 }

@group(0) @binding(1) var<uniform> view: View;

@vertex
fn vertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  let x = f32((i << 1u) & 2u) * 2.0 - 1.0;
  let y = f32(i & 2u) * 2.0 - 1.0;
  return vec4f(x, y, 0.0, 1.0);
}

fn displayColour(c: u32, colour: u32) -> vec4f {
  let rgb = vec3f(f32(c & 255u), f32((c >> 8u) & 255u), f32((c >> 16u) & 255u)) / 255.0;
  if (colour == 0u) { return vec4f(rgb, 1.0); }

  
  let low = vec3f(0.40 / 219.0, 0.51 / 224.0, 0.49 / 224.0);
  if (colour == 3u || colour == 4u) {
    var v = rgb;
    if (colour == 4u) {
      let r = low.x + 1.5748 * low.z;
      let b = low.x + 1.8556 * low.y;
      v = max(v - vec3f(r, (low.x - 0.2126 * r - 0.0722 * b) / 0.7152, b), vec3f(0.0));
    }
    let linear = pow(v, vec3f(1.96));
    let high = 1.055 * pow(linear, vec3f(1.0 / 2.4)) - 0.055;
    return vec4f(select(high, 12.92 * linear, linear <= vec3f(0.0031308)), 1.0);
  }

  
  let luma = dot(rgb, vec3f(0.2126, 0.7152, 0.0722));
  var p = vec3f(luma, (rgb.b - luma) / 1.8556, (rgb.r - luma) / 1.5748);
  if (colour == 2u) { p -= low; }
  let r = p.x + 1.402 * p.z;
  let b = p.x + 1.772 * p.y;
  return vec4f(r, (p.x - 0.299 * r - 0.114 * b) / 0.587, b, 1.0);
}
`,yo=`@group(0) @binding(0) var<storage, read> pixelCodes: array<u32>;

@fragment
fn fragment(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let x = u32(at.x) + view.x0;
  let y = u32(at.y) + view.y0;
  let c = pixelCodes[y * view.width + x];
  return displayColour(c, view.colour);
}
`,bo=`


fn finalPixel(x: u32, y: u32) -> vec3f {
  let axis = plan.flags & 6u;
  if (axis == 0u) { return moved[y * W + x].rgb; }
  let v = axis == 4u;
  let m = plan.lead;
  let col = u32(clamp(i32(x) + m.baseX, 0, i32(W) - 1));
  let row = u32(clamp(i32(y) + select(0, m.baseY, m.wholeY != 0u), 0, i32(H) - 1));
  let origin = select(row * W, col, v);
  let stride = select(1u, W, v);
  let last = i32(select(W, H, v)) - 1;
  let base = i32(select(x, y, v)) + select(m.baseX, m.baseY, v);
  if (v && m.wholeY != 0u) { return moved[row * W + col].rgb; }
  let z = vec3f(plan.zero);
  var sum = fma(moved[origin + u32(clamp(base - 3, 0, last)) * stride].rgb, vec3f(select(m.wx[0], m.wy[0], v)), z);
  for (var k = 1; k < 8; k++) {
    let p = origin + u32(clamp(base + k - 3, 0, last)) * stride;
    sum = sum + fma(moved[p].rgb, vec3f(select(m.wx[k], m.wy[k], v)), z);
  }
  return sum;
}

fn written(x: u32, y: u32) -> vec3f {
  if (shows(plan.lead, i32(x), i32(y))) { return clamp(finalPixel(x, y), vec3f(0.0), vec3f(1.0)); }
  return sideN[y * W + x].rgb;
}
`,xo=`
struct LivePlan { zero: f32, rest: array<u32, 5>, flags: u32, sidesAt: u32, lead: Move }

@group(0) @binding(3) var<storage, read> plan: LivePlan;
@group(0) @binding(0) var<storage, read> moved: array<vec4f>;
@group(0) @binding(4) var<storage, read> sideN: array<vec4f>;


@fragment
fn live(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let x = u32(at.x) + view.x0;
  let y = u32(at.y) + view.y0;
  return displayColour(codes4(written(x, y)), view.colour);
}
`,So=`

struct Colour { r0: vec4f, r1: vec4f, r2: vec4f, o: vec4f, gain: f32, display: f32, zero: f32, unit16: f32 }





struct Move {
  kind: u32, wholeY: u32, wholeX: u32, known: u32,
  
  
  baseY: i32, baseX: i32, x0: i32, x1: i32, y0: i32, y1: i32, inner: u32, own: u32,
  wy: array<f32, 8>, wx: array<f32, 8>, e: array<f32, 8>,
}

@group(0) @binding(2) var<uniform> colour: Colour;



fn displaced(e: array<f32, 8>, x: i32, y: i32, z: f32) -> vec2f {
  let fx = f32(x);
  let fy = f32(y);
  let q = fma(e[6], fx, z) + fma(e[7], fy, z);
  let d = 1.0 + q;
  let nx = (fma(e[0], fx, z) + fma(e[1], fy, z)) + e[2] - fma(fx, q, z);
  let ny = (fma(e[3], fx, z) + fma(e[4], fy, z)) + e[5] - fma(fy, q, z);
  return vec2f(nx / d, ny / d);
}


fn shows(m: Move, x: i32, y: i32) -> bool {
  if (m.known == 1u) { return x >= m.x0 && x < m.x1 && y >= m.y0 && y < m.y1; }
  let d = displaced(m.e, x, y, plan.zero);
  return d.x >= -f32(x) - 1e-6 && d.x <= f32(i32(W) - 1 - x) + 1e-6 && d.y >= -f32(y) - 1e-6 && d.y <= f32(i32(H) - 1 - y) + 1e-6;
}

fn code(w: f32, z: f32) -> u32 {
  return u32(round(fma(clamp(fma(w, colour.display, z), 0.0, 1.0), 255.0, z)));
}

fn codes4(w: vec3f) -> u32 {
  let z = colour.zero;
  return code(w.r, z) | (code(w.g, z) << 8u) | (code(w.b, z) << 16u) | (255u << 24u);
}
`,Co=`struct Range { lo: vec3f, hi: vec3f }
struct Corners { ready: bool, values: array<Range, 4> }



fn rangePair(a: vec3f, b: vec3f, c: vec3f, d: vec3f) -> array<Range, 2> {
  let l = min(b, c);
  let h = max(b, c);
  return array<Range, 2>(Range(min(l, a), max(h, a)), Range(min(l, d), max(h, d)));
}

fn twoRanges(layer: u32, x: i32, y: i32) -> array<Range, 2> {
  return rangePair(texel(layer, x - 1, y), texel(layer, x, y), texel(layer, x + 1, y), texel(layer, x + 2, y));
}

fn joinedRange(a: Range, b: Range) -> Range {
  return Range(min(a.lo, b.lo), max(a.hi, b.hi));
}



fn ranges4(b: Bi, top: array<Range, 2>, middle0: array<Range, 2>, middle1: array<Range, 2>, bottom: array<Range, 2>) -> array<Range, 4> {
  let l = joinedRange(middle0[0], middle1[0]);
  let r = joinedRange(middle0[1], middle1[1]);
  let nw = joinedRange(top[0], l);
  var ne = joinedRange(top[1], r);
  var sw = joinedRange(bottom[0], l);
  var se = joinedRange(bottom[1], r);
  if (b.x1 == b.x0) { ne = nw; se = sw; }
  if (b.y1 == b.y0) { sw = nw; se = ne; }
  return array<Range, 4>(nw, ne, sw, se);
}


fn sampledRange(layer: u32, b: Bi, z: f32, cached: Corners) -> Range {
  var r = cached.values;
  if (!cached.ready) { r = imageCorners(layer, b); }
  let lo = vec3f(mix4(b, r[0].lo.r, r[1].lo.r, r[2].lo.r, r[3].lo.r, z), mix4(b, r[0].lo.g, r[1].lo.g, r[2].lo.g, r[3].lo.g, z), mix4(b, r[0].lo.b, r[1].lo.b, r[2].lo.b, r[3].lo.b, z));
  let hi = vec3f(mix4(b, r[0].hi.r, r[1].hi.r, r[2].hi.r, r[3].hi.r, z), mix4(b, r[0].hi.g, r[1].hi.g, r[2].hi.g, r[3].hi.g, z), mix4(b, r[0].hi.b, r[1].hi.b, r[2].hi.b, r[3].hi.b, z));
  return Range(lo, hi);
}

fn imageCorners(layer: u32, b: Bi) -> array<Range, 4> {
  let x = i32(b.x0);
  let y = i32(b.y0);
  return ranges4(b, twoRanges(layer, x, y - 1), twoRanges(layer, x, y),
    twoRanges(layer, x, y + 1), twoRanges(layer, x, y + 2));
}
`,wo=`






override REFERENCE: bool = false;
override PACKED_420: bool = false;
const INF: f32 = 3.0e38;




struct Candidate { layer: u32, m: i32, separable: u32, pos: u32, mv: Move, judge: Move }


struct Reading { layer: u32, kind: u32, lead: u32, separable: u32, pos: u32, pad0: u32, pad1: u32, pad2: u32, mv: Move }
struct Plan {
  
  
  zero: f32, tau: f32, near: f32, layer: u32, candidates: u32, readings: u32, flags: u32, sidesAt: u32,
  
  
  lead: Move,
  candidate: array<Candidate, CANDIDATES>,
  reading: array<Reading, READINGS>,
  
  
  beside: array<Candidate, 2>,
  zone: array<u32, 256>,
  
  positions: array<f32>,
}

@group(0) @binding(0) var store: texture_2d_array<u32>;
@group(0) @binding(1) var<storage, read> table: array<f32>;
@group(0) @binding(3) var<storage, read> plan: Plan;
@group(0) @binding(5) var<storage, read_write> src: array<vec4f>;      

@group(0) @binding(5) var<storage, read_write> reaches: array<atomic<u32>>;
@group(0) @binding(6) var<storage, read_write> dst: array<vec4f>;      
@group(0) @binding(7) var<storage, read_write> moved: array<vec4f>;    
@group(0) @binding(8) var<storage, read_write> sideV: array<vec4f>;    
@group(0) @binding(9) var<storage, read_write> sideN: array<vec4f>;    


@group(0) @binding(10) var<storage, read_write> out: array<atomic<u32>>;

fn cx(x: i32) -> i32 { return clamp(x, 0, i32(W) - 1); }
fn cy(y: i32) -> i32 { return clamp(y, 0, i32(H) - 1); }

fn cellAt(layer: u32, x: i32, y: i32) -> vec2u {
  return textureLoad(store, vec2i(x, clamp(y, 0, i32((H - 1u) / 2u))), layer, 0).xy;
}

fn unpack420(layer: u32, x: i32, y: i32) -> vec3u {
  let column = x / 2;
  let row = y / 2;
  let step = select(-1, 1, (y & 1) != 0);
  let a = cellAt(layer, column, row - step);
  let b = cellAt(layer, column, row);
  let c = cellAt(layer, column, row + step);
  let d = cellAt(layer, column, row + 2 * step);
  let shift = vec2u(20u);
  let uv = filteredUV(vec2i(a >> shift), vec2i(b >> shift), vec2i(c >> shift), vec2i(d >> shift), u32(y), true);
  let code = (b[y & 1] >> (10u * u32(x & 1))) & 1023u;
  return rgbCodes(i32(code), uvColour(uv));
}


fn texel(layer: u32, x: i32, y: i32) -> vec3f {
  var p: vec3u;
  if (PACKED_420) { p = unpack420(layer, cx(x), cy(y)); }
  else { p = textureLoad(store, vec2i(cx(x), cy(y)), layer, 0).rgb; }
  if (REFERENCE) {
    if (colour.unit16 > 0.0) { return fma(vec3f(p.rgb), vec3f(colour.unit16), vec3f(colour.zero)); }
    return vec3f(table[p.r], table[p.g], table[p.b]);
  }
  let z = colour.zero;
  let u = vec3f(table[p.r], table[p.g], table[p.b]);
  let r = prod(colour.r0.x, u.r, z) + prod(colour.r0.y, u.g, z) + prod(colour.r0.z, u.b, z) + colour.o.x;
  let g = prod(colour.r1.x, u.r, z) + prod(colour.r1.y, u.g, z) + prod(colour.r1.z, u.b, z) + colour.o.y;
  let b = prod(colour.r2.x, u.r, z) + prod(colour.r2.y, u.g, z) + prod(colour.r2.z, u.b, z) + colour.o.z;
  let v = clamp(vec3f(r, g, b), vec3f(0.0), vec3f(1.0));
  return vec3f(prod(v.r, colour.gain, z), prod(v.g, colour.gain, z), prod(v.b, colour.gain, z));
}

fn prod3(a: vec3f, b: f32, z: f32) -> vec3f { return vec3f(prod(a.r, b, z), prod(a.g, b, z), prod(a.b, b, z)); }

fn pic(x: i32, y: i32) -> vec3f {
  return src[u32(cy(y)) * W + u32(cx(x))].rgb;
}



@compute @workgroup_size(16, 16)
fn prepare(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= W || g.y >= H) { return; }
  dst[g.y * W + g.x] = vec4f(texel(plan.layer, i32(g.x), i32(g.y)), 0.0);
}


@compute @workgroup_size(16, 16)
fn rows(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= W || g.y >= H) { return; }
  let z = plan.zero;
  let x = i32(g.x);
  let base = i32(g.y) + plan.lead.baseY;
  var acc: vec3f;
  if (plan.lead.wholeY == 1u) {
    acc = pic(x, base);
  } else {
    acc = prod3(pic(x, base - 3), plan.lead.wy[0], z);
    for (var k = 1; k < 8; k++) { acc = acc + prod3(pic(x, base + k - 3), plan.lead.wy[k], z); }
  }
  dst[g.y * W + g.x] = vec4f(acc, 0.0);
}


@compute @workgroup_size(16, 16)
fn columns(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= W || g.y >= H) { return; }
  let z = plan.zero;
  let y = i32(g.y);
  let base = i32(g.x) + plan.lead.baseX;
  var acc: vec3f;
  if (plan.lead.wholeX == 1u) {
    acc = pic(base, y);
  } else {
    acc = prod3(pic(base - 3, y), plan.lead.wx[0], z);
    for (var k = 1; k < 8; k++) { acc = acc + prod3(pic(base + k - 3, y), plan.lead.wx[k], z); }
  }
  dst[g.y * W + g.x] = vec4f(acc, 0.0);
}



fn preciseTaps(d: vec2f, whole: f32) -> array<f32, 8> {
  let bin = min(1023u, u32((d.x - whole) * 1024.0));
  let centre = fma(1.0 / 1024.0, f32(bin) + 0.5, whole);
  let delta = fma(-1.0, centre, d.x);
  let t = fma(1.0, delta, d.y);
  let tail = fma(1.0, fma(-1.0, t, delta), d.y);
  let base = select(256u, 65536u, REFERENCE) + 48u * bin;
  var w: array<f32, 8>;
  for (var k = 0u; k < 8u; k++) {
    let at = base + 6u * k;
    let value = table[at];
    let slope = table[at + 2u];
    let line = fma(t, slope, value);
    let err = fma(t, slope, fma(-1.0, line, value));
    let curve = fma(t, table[at + 5u], table[at + 4u]);
    let correction = fma(t, fma(t, curve, table[at + 3u]), fma(tail, slope, err));
    w[k] = fma(1.0, line, fma(1.0, correction, table[at + 1u]));
  }
  return w;
}



fn addPair(a: vec2f, b: vec2f) -> vec2f {
  let big = abs(a.x) >= abs(b.x);
  let hi = fma(1.0, a.x, b.x);
  let residual = fma(1.0, select(a.x, b.x, big), fma(-1.0, hi, select(b.x, a.x, big)));
  return vec2f(hi, fma(1.0, residual, fma(1.0, a.y, b.y)));
}

fn mulPair(a: vec2f, x: f32, z: f32) -> vec2f {
  let hi = prod(a.x, x, z);
  return vec2f(hi, fma(a.y, x, fma(a.x, x, -hi)));
}

fn projectAxis(m: Move, x: f32, y: f32, q: vec2f, j: u32, i: f32) -> vec2f {
  let z = plan.zero;
  let a = mulPair(vec2f(m.e[j], m.wy[j]), x, z);
  let b = mulPair(vec2f(m.e[j + 1u], m.wy[j + 1u]), y, z);
  let c = vec2f(m.e[j + 2u], m.wy[j + 2u]);
  let n = addPair(addPair(a, b), addPair(c, mulPair(q, -i, z)));
  let t = n.x / (1.0 + q.x);
  let rem = addPair(addPair(n, vec2f(-t, 0.0)), mulPair(q, -t, z));
  return vec2f(t, (rem.x + rem.y) / (1.0 + q.x));
}

fn projected(m: Move, x: i32, y: i32) -> vec4f {
  let z = plan.zero;
  if (m.kind == 0u) {
    let d = displaced(m.e, x, y, z);
    return vec4f(d.x, 0.0, d.y, 0.0);
  }
  let fx = f32(x);
  let fy = f32(y);
  let q = addPair(mulPair(vec2f(m.e[6], m.wy[6]), fx, z), mulPair(vec2f(m.e[7], m.wy[7]), fy, z));
  return vec4f(projectAxis(m, fx, fy, q, 0u, fx), projectAxis(m, fx, fy, q, 3u, fy));
}

struct Position { x: f32, y: f32, valid: bool }

fn readPosition(m: Move, x: i32, y: i32) -> Position {
  let d = projected(m, x, y);
  let sx = f32(x) + d.x;
  let sy = f32(y) + d.z;
  let valid = sx >= -0.5 && sx <= f32(W) - 0.5 && sy >= -0.5 && sy <= f32(H) - 0.5;
  let ix = samplePosition(x, d.xy, f32(W - 1u), plan.zero);
  let iy = samplePosition(y, d.zw, f32(H - 1u), plan.zero);
  return Position(ix, iy, valid);
}


struct Kernel { wx: array<f32, 8>, wy: array<f32, 8>, bx: i32, by: i32 }

fn kernelOf(m: Move, x: i32, y: i32) -> Kernel {
  let d = projected(m, x, y);
  let fx = floor(d.x);
  let fy = floor(d.z);
  return Kernel(preciseTaps(d.xy, fx), preciseTaps(d.zw, fy), x + i32(fx), y + i32(fy));
}

fn sum3(a: vec3f, b: vec3f, z: f32) -> vec3f {
  return fma(vec3f(1.0 + z), a, b);
}


fn sum8(v: array<vec3f, 8>, z: f32) -> vec3f {
  let even = sum3(sum3(v[0], v[4], z), sum3(v[2], v[6], z), z);
  let odd = sum3(sum3(v[1], v[5], z), sum3(v[3], v[7], z), z);
  return sum3(even, odd, z);
}



fn general(layer: u32, m: Move, x: i32, y: i32) -> vec3f {
  let z = plan.zero;
  let q = kernelOf(m, x, y);
  var acc = vec3f(0.0);
  for (var k = 0; k < 8; k++) {
    var v: array<vec3f, 8>;
    for (var j = 0; j < 8; j++) { v[j] = prod3(texel(layer, q.bx + j - 3, q.by + k - 3), q.wx[j], z); }
    acc = sum3(acc, prod3(sum8(v, z), q.wy[k], z), z);
  }
  return acc;
}


fn generalP(q: Kernel) -> vec3f {
  let z = plan.zero;
  var acc = vec3f(0.0);
  for (var k = 0; k < 8; k++) {
    var v: array<vec3f, 8>;
    for (var j = 0; j < 8; j++) { v[j] = prod3(pic(q.bx + j - 3, q.by + k - 3), q.wx[j], z); }
    acc = sum3(acc, prod3(sum8(v, z), q.wy[k], z), z);
  }
  return acc;
}



var<workgroup> zoomTile: array<vec3f, 625>;

@compute @workgroup_size(16, 16)
fn zoom(@builtin(global_invocation_id) g: vec3u, @builtin(local_invocation_index) l: u32, @builtin(workgroup_id) w: vec3u) {
  let point = vec2i(w.xy * 16u);
  let base = point + vec2i(floor(projected(plan.lead, point.x, point.y).xz)) - vec2i(4);
  for (var i = l; i < 625u; i += 256u) {
    zoomTile[i] = pic(base.x + i32(i % 25u), base.y + i32(i / 25u));
  }
  workgroupBarrier();
  if (g.x >= W || g.y >= H) { return; }
  let q = kernelOf(plan.lead, i32(g.x), i32(g.y));
  let pos = vec2i(q.bx - 3, q.by - 3) - base;
  let index = g.y * W + g.x;
  if (any(pos < vec2i(0)) || any(pos > vec2i(17))) {
    dst[index] = vec4f(generalP(q), 0.0);
    return;
  }
  
  let z = plan.zero;
  var acc = vec3f(0.0);
  for (var k = 0; k < 8; k++) {
    let i = u32((pos.y + k) * 25 + pos.x);
    let s0 = sum3(prod3(zoomTile[i], q.wx[0], z), prod3(zoomTile[i + 4u], q.wx[4], z), z);
    let s1 = sum3(prod3(zoomTile[i + 1u], q.wx[1], z), prod3(zoomTile[i + 5u], q.wx[5], z), z);
    let s2 = sum3(prod3(zoomTile[i + 2u], q.wx[2], z), prod3(zoomTile[i + 6u], q.wx[6], z), z);
    let s3 = sum3(prod3(zoomTile[i + 3u], q.wx[3], z), prod3(zoomTile[i + 7u], q.wx[7], z), z);
    let v = sum3(sum3(s0, s2, z), sum3(s1, s3, z), z);
    acc = sum3(acc, prod3(v, q.wy[k], z), z);
  }
  dst[index] = vec4f(acc, 0.0);
}


fn movedAt(layer: u32, m: Move, x: i32, y: i32) -> vec3f {
  if (m.kind == 1u) { return general(layer, m, x, y); }
  let z = plan.zero;
  let by = y + m.baseY;
  let bx = x + m.baseX;
  var acc: vec3f;
  let columns = select(8, 1, m.wholeX == 1u);
  for (var k = 0; k < columns; k++) {
    let c = select(bx + k - 3, bx, m.wholeX == 1u);
    var col: vec3f;
    if (m.wholeY == 1u) {
      col = texel(layer, c, by);
    } else {
      col = prod3(texel(layer, c, by - 3), m.wy[0], z);
      for (var j = 1; j < 8; j++) { col = col + prod3(texel(layer, c, by + j - 3), m.wy[j], z); }
    }
    if (m.wholeX == 1u) { acc = col; } else if (k == 0) { acc = prod3(col, m.wx[0], z); } else { acc = acc + prod3(col, m.wx[k], z); }
  }
  return acc;
}











const STANDS: u32 = 1u;
const UNSURE: u32 = 2u;
const MARKS: f32 = 1024.0;



const FARTHEST: f32 = 24.0;

fn inZone(x: i32, y: i32) -> bool {
  if (x < 0 || y < 0 || x >= i32(W) || y >= i32(H)) { return false; }
  let block = (2u * u32(y) + 1u) * 540u / H / 16u * 120u + (2u * u32(x) + 1u) * 960u / W / 16u;
  return ((plan.zone[block >> 5u] >> (block & 31u)) & 1u) != 0u;
}


fn change(a: vec3f, b: vec3f) -> f32 {
  let d = a - b;
  let most = select(d.r, d.g, abs(d.g) > abs(d.r));
  return select(most, d.b, abs(d.b) > abs(most));
}


fn changeAt(v: vec3f, layer: u32, x: i32, y: i32, d: vec2f, beyond: f32) -> f32 {
  let at = vec2f(f32(x), f32(y)) + d;
  if (at.x < 0.0 || at.y < 0.0 || at.x > f32(W - 1u) || at.y > f32(H - 1u)) { return beyond; }
  let whole = floor(d);
  let f = d - whole;
  let bx = x + i32(whole.x);
  let by = y + i32(whole.y);
  let above = mix(texel(layer, bx, by), texel(layer, bx + 1, by), f.x);
  let below = mix(texel(layer, bx, by + 1), texel(layer, bx + 1, by + 1), f.x);
  return change(v, mix(above, below, f.y));
}


fn pack2(a: vec2f) -> f32 {
  let part = floor(min(abs(a), vec2f(1.0)) * 1000.0) + select(vec2f(0.0), vec2f(1024.0), a < vec2f(0.0));
  return part.x * 2048.0 + part.y;
}
fn unpack2(word: f32) -> vec2f {
  let first = floor(word / 2048.0);
  let part = vec2f(first, word - first * 2048.0);
  return select(part, 1024.0 - part, part >= vec2f(1024.0)) / 1000.0;
}

@compute @workgroup_size(16, 16)
fn compare(@builtin(global_invocation_id) g: vec3u) {
  let x = i32(g.x);
  let y = i32(g.y);
  if (!inZone(x, y)) { return; }
  let z = plan.zero;
  let own = pic(x, y);
  var v: vec4f;
  for (var k = 0u; k < 2u; k++) {
    let m = plan.beside[k].m;
    if (m == 0) { continue; }
    let layer = plan.beside[k].layer;
    let other = texel(layer, x, y);
    let on = displaced(plan.beside[k].judge.e, x, y, z);
    let back = -displaced(plan.beside[k].judge.e, x - i32(round(on.x)), y - i32(round(on.y)), z);
    let at = select(0u, 2u, m > 0);
    
    
    v[at] = pack2(vec2f(change(own, other), changeAt(own, layer, x, y, on, LEVEL)));
    v[at + 1u] = abs(changeAt(other, plan.layer, x, y, back, 1.0));
  }
  dst[g.y * W + g.x] = v;
}

@compute @workgroup_size(16, 16)
fn label(@builtin(global_invocation_id) g: vec3u) {
  let x = i32(g.x);
  let y = i32(g.y);
  if (!inZone(x, y)) { return; }
  
  var here: array<vec3f, 2>;
  var mean: array<vec3f, 2>;
  var signed: array<vec2f, 2>;
  var count = 0.0;
  for (var j = -1; j <= 1; j++) {
    for (var i = -1; i <= 1; i++) {
      if (!inZone(x + i, y + j)) { continue; }
      let v = dst[u32(y + j) * W + u32(x + i)];
      count += 1.0;
      for (var k = 0u; k < 2u; k++) {
        let both = unpack2(v[2u * k]);
        let d = vec3f(abs(both), v[2u * k + 1u]);
        mean[k] += d;
        signed[k] += both;
        if (i == 0 && j == 0) { here[k] = d; }
      }
    }
  }
  var bits = 0u;
  for (var k = 0u; k < 2u; k++) {
    let d = mean[k] / count;
    bits |= verdict(here[k].x, here[k].y, d.x, d.y) << (4u * k);
    bits |= verdict(here[k].x, here[k].z, d.x, d.z) << (4u * k + 2u);
    
    
    let far = select(d.xy, abs(signed[k]) / count, W > 1920u || H > 1080u);
    atomicAdd(&out[UNLIKE + k], bitcast<u32>(select(-1, 7, min(far.x, far.y) > 1.5 * LEVEL)));
  }
  src[g.y * W + g.x].a = f32(bits) / MARKS;
}

fn verdict(place: f32, step: f32, meanPlace: f32, meanStep: f32) -> u32 {
  if (min(place, step) > plan.near) { return UNSURE; }
  return select(0u, STANDS, meanPlace <= meanStep);
}

fn marksAt(x: i32, y: i32, shift: u32) -> u32 {
  if (x < 0 || y < 0 || x >= i32(W) || y >= i32(H)) { return 0u; }
  return (u32(src[u32(y) * W + u32(x)].a * MARKS) >> shift) & 3u;
}


fn marksNear(x: i32, y: i32, shift: u32) -> u32 {
  var found = 0u;
  for (var j = -1; j <= 1; j++) {
    for (var i = -1; i <= 1; i++) { found |= marksAt(x + i, y + j, shift); }
  }
  return found;
}



fn covered(x: i32, y: i32, shift: u32) -> bool {
  let found = marksNear(x, y, shift);
  if (found != UNSURE) { return found != 0u; }
  for (var j = -6; j <= 6; j += 2) {
    for (var i = -6; i <= 6; i += 2) {
      if ((marksAt(x + i, y + j, shift) & STANDS) != 0u) { return true; }
    }
  }
  return false;
}






@compute @workgroup_size(16, 16)
fn keep(@builtin(global_invocation_id) g: vec3u) {
  let x = i32(g.x);
  let y = i32(g.y);
  let near0 = plan.beside[0].m;
  if (near0 == 0 || !inZone(x, y) || !shows(plan.lead, x, y)) { return; }
  let z = plan.zero;
  let i = g.y * W + g.x;
  let own = src[i];
  let shift = select(0u, 4u, near0 > 0);
  let d = displaced(plan.lead.e, x, y, z);
  let step = length(displaced(plan.beside[0].judge.e, x, y, z));
  let led = abs(change(moved[i].rgb, own.rgb));
  var value = own.rgb;
  var doubt = step > FARTHEST && led > 4.0 * LEVEL;
  if ((marksAt(x, y, shift) & STANDS) == 0u) {
    if (!covered(x + i32(round(d.x)), y + i32(round(d.y)), shift)) { return; }
    var found = false;
    for (var k = 0u; k < 2u && !found; k++) {
      let m = plan.beside[k].m;
      if (m == 0 || bitcast<i32>(atomicLoad(&out[UNLIKE + u32(m > 0)])) > 0) { continue; }
      let e = displaced(plan.beside[k].mv.e, x, y, z);
      let bx = x + i32(round(e.x));
      let by = y + i32(round(e.y));
      if (bx < 0 || by < 0 || bx >= i32(W) || by >= i32(H) || marksNear(bx, by, select(2u, 6u, m > 0)) != 0u) { continue; }
      value = movedAt(plan.beside[k].layer, plan.beside[k].mv, x, y);
      found = true;
    }
    if (!found) {
      let part = min(1.0, (length(d) - 0.5) / clamp(step, 0.001, 3.0));
      doubt = doubt || abs(change(own.rgb, texel(plan.beside[0].layer, x, y))) * part > 4.0 * LEVEL;
    }
  }
  moved[i] = vec4f(value, select(1.0, -1.0, doubt) * (1.0 + led));
}




fn border(i: u32) -> vec2i {
  let L = plan.lead;
  if (L.known == 0u && L.inner == 0u) {
    if (i >= W * H) { return vec2i(-1); }
    return vec2i(i32(i % W), i32(i / W));
  }
  let w = i32(W);
  let h = i32(H);
  var j = i32(i);
  let top = w * L.y0;
  if (j < top) { return vec2i(j % w, j / w); }
  j -= top;
  let bottom = w * (h - L.y1);
  if (j < bottom) { return vec2i(j % w, L.y1 + j / w); }
  j -= bottom;
  let rowsBetween = L.y1 - L.y0;
  let left = L.x0 * rowsBetween;
  if (j < left) { return vec2i(j % L.x0, L.y0 + j / L.x0); }
  j -= left;
  let right = (w - L.x1) * rowsBetween;
  if (j < right) { return vec2i(L.x1 + j % (w - L.x1), L.y0 + j / (w - L.x1)); }
  return vec2i(-1);
}


struct Miss { miss: f32, low: vec3f, high: vec3f }

fn missOf(r: Reading, v: vec3f, x: i32, y: i32) -> Miss {
  let z = plan.zero;
  var ix: f32;
  var iy: f32;
  var valid: bool;
  if (r.separable == 1u) {
    ix = plan.positions[r.pos + u32(x)];
    iy = plan.positions[r.pos + W + u32(y)];
    valid = ix >= 0.0 && iy >= 0.0;
  } else {
    let p = readPosition(r.mv, x, y);
    valid = p.valid;
    ix = p.x;
    iy = p.y;
  }
  if (!valid) { return Miss(INF, v, v); }
  let bounds = sampledRange(r.layer, bi(ix, iy), z, Corners());
  var m3: vec3f;
  if (r.lead == 1u) {
    m3 = finalPixel(u32(x), u32(y));
  } else {
    m3 = movedAt(r.layer, r.mv, x, y);
  }
  let low = min(bounds.lo, m3) - vec3f(plan.tau);
  let high = max(bounds.hi, m3) + vec3f(plan.tau);
  let d = max(low - v, vec3f(0.0)) + max(v - high, vec3f(0.0));
  return Miss(max(max(d.r, d.g), d.b), low, high);
}














const RING: i32 = 8;
const OFF: f32 = 24.0 / 255.0;   
const LEVEL: f32 = 4.0 / 255.0;
const FIXED: f32 = 16384.0;
const LEFT_OPEN: u32 = 64u;
const BARE: u32 = 128u;
const OFFSETS: u32 = 25u;
const UNLIKE: u32 = 9u;
const TALLY: u32 = 12u + 4u * 4u * OFFSETS;

fn tallyAt(o: u32, s: u32) -> u32 { return 12u + 4u * (4u * o + s); }
fn offsetOf(k: Candidate) -> u32 { return u32(k.m + 12); }
fn keepsEdge(s: u32) -> bool { return (plan.lead.own & (1u << s)) != 0u; }
fn measureEdge() -> bool { return (plan.lead.own & 16u) != 0u; }


fn atLeast(ah: f32, al: f32, bh: f32, bl: f32) -> bool { return ah > bh || (ah == bh && al >= bl); }


fn pastHalf(x: i32, y: i32) -> bool {
  if ((plan.flags & 1u) != 0u) {
    let cx = plan.sidesAt + 3u * u32(x);
    let cy = plan.sidesAt + 3u * W + 3u * u32(y);
    return !atLeast(0.5, 0.0, plan.positions[cx], plan.positions[cx + 1u]) ||
           !atLeast(0.5, 0.0, plan.positions[cy], plan.positions[cy + 1u]);
  }
  let d = displaced(plan.lead.e, x, y, plan.zero);
  return d.x < -f32(x) - 0.5 || d.x > f32(i32(W) - 1 - x) + 0.5 ||
         d.y < -f32(y) - 0.5 || d.y > f32(i32(H) - 1 - y) + 0.5;
}

fn withinHalf(k: Candidate, x: i32, y: i32) -> bool {
  if (k.judge.known == 1u) { return shows(k.judge, x, y); }
  let d = displaced(k.mv.e, x, y, plan.zero);
  let e = 0.500001;
  return d.x >= -f32(x) - e && d.x <= f32(i32(W) - 1 - x) + e &&
         d.y >= -f32(y) - e && d.y <= f32(i32(H) - 1 - y) + e;
}


fn sideOf(x: i32, y: i32) -> u32 {
  if ((plan.flags & 1u) != 0u) {
    let cx3 = plan.sidesAt + 3u * u32(x);
    let cy3 = plan.sidesAt + 3u * W + 3u * u32(y);
    if (atLeast(plan.positions[cx3], plan.positions[cx3 + 1u], plan.positions[cy3], plan.positions[cy3 + 1u])) { return u32(plan.positions[cx3 + 2u]); }
    return u32(plan.positions[cy3 + 2u]);
  }
  let d = displaced(plan.lead.e, x, y, plan.zero);
  let sx = f32(x) + d.x;
  let sy = f32(y) + d.y;
  let past = array<f32, 4>(-sx, sx - f32(W - 1u), -sy, sy - f32(H - 1u));
  var best = 0u;
  for (var k = 1u; k < 4u; k++) { if (past[k] > past[best]) { best = k; } }
  return best;
}




fn accepted(o: u32, s: u32) -> bool {
  let at = tallyAt(o, s);
  let count = bitcast<i32>(atomicLoad(&out[at]));
  let off = bitcast<i32>(atomicLoad(&out[at + 1u]));
  let lift = abs(f32(bitcast<i32>(atomicLoad(&out[at + 2u]))));
  return !(5 * off > count || lift > FIXED * LEVEL * f32(count));
}

fn bareAt(x: i32, y: i32) -> bool {
  if (!pastHalf(x, y)) { return false; }
  let s = sideOf(x, y);
  for (var c = 0u; c < plan.candidates; c++) {
    let k = plan.candidate[c];
    if (withinHalf(k, x, y) && accepted(offsetOf(k), s)) { return false; }
  }
  return true;
}



fn alongEdge(x: i32, y: i32, vertical: bool) -> i32 {
  if ((plan.flags & 1u) != 0u) {
    let at = plan.sidesAt + 3u * select(u32(x), W + u32(y), vertical);
    let far = (u32(plan.positions[at + 2u]) & 1u) != 0u;
    let signOf = select(-1.0, 1.0, far);
    let hi = signOf * plan.positions[at];
    let lo = signOf * plan.positions[at + 1u];
    let base = select(0, i32(select(W, H, vertical)) - 1, far);
    return base + i32(floor(hi)) - select(0, 1, hi == floor(hi) && lo < 0.0);
  }
  let d = displaced(plan.lead.e, x, y, plan.zero);
  return select(x, y, vertical) + i32(floor(select(d.x, d.y, vertical)));
}

fn reachPiece(at: u32, depth: u32) {
  if (atomicMax(&reaches[at], depth) == 0u) {
    atomicAdd(&reaches[(plan.lead.own >> 5u) & 2047u], 1u);
  }
}

fn reachOf(x: i32, y: i32, came: u32) {
  let s = sideOf(x, y);
  let length = select(W, H, s < 2u);
  let along = alongEdge(x, y, s < 2u);
  if (along < 0 || u32(along) >= length) { return; }
  let depth = u32(min(min(x + 1, i32(W) - x), min(y + 1, i32(H) - y)));
  let at = (plan.lead.own >> 16u) * 4u + ((came - 52u) * 4u + s) * 30u;
  let piece = u32(along) / 64u;
  reachPiece(at + piece, depth);
  
  let last = (length - 1u) / 64u;
  if (piece != last && u32(along) >= length - 64u) { reachPiece(at + last, depth); }
}

fn ringDepth(s: u32) -> u32 { return min(u32(RING), select(H, W, s < 2u)); }
fn ringCount(s: u32) -> u32 { return ringDepth(s) * select(W, H, s < 2u); }
fn ringPixel(s: u32, i: u32) -> vec2i {
  let r = ringDepth(s);
  if (s == 0u) { return vec2i(i32(i % r), i32(i / r)); }
  if (s == 1u) { return vec2i(i32(W - r + i % r), i32(i / r)); }
  if (s == 2u) { return vec2i(i32(i % W), i32(i / W)); }
  return vec2i(i32(i % W), i32(H - r + i / W));
}


@compute @workgroup_size(256)
fn clearTally(@builtin(global_invocation_id) g: vec3u) {
  if (g.x < TALLY) { atomicStore(&out[g.x], 0u); }
}


@compute @workgroup_size(1)
fn clearRefused() { atomicStore(&out[4], 0u); }

var<workgroup> wneed: array<atomic<u32>, 4>;
var<workgroup> wrefused: atomic<u32>;


@compute @workgroup_size(256)
fn need(@builtin(global_invocation_id) g: vec3u, @builtin(local_invocation_index) l: u32) {
  
  if ((plan.flags & 8u) != 0u && g.x == 0u && g.y == 0u) { atomicStore(&out[4], 0u); }
  if (l < 4u) { atomicStore(&wneed[l], 0u); }
  workgroupBarrier();
  let p = border(g.x + g.y * 65535u * 256u);
  if (p.x >= 0 && !shows(plan.lead, p.x, p.y)) {
    let s = sideOf(p.x, p.y);
    if (!keepsEdge(s)) {
      var bits = 0u;
      for (var c = 0u; c < plan.candidates; c++) {
        let k = plan.candidate[c];
        if (measureEdge()) {
          if (withinHalf(k, p.x, p.y)) { bits |= 1u << offsetOf(k); }
        } else if (shows(k.mv, p.x, p.y)) { bits |= 1u << offsetOf(k); }
      }
      if (bits != 0u) { atomicOr(&wneed[s], bits); }
    }
  }
  workgroupBarrier();
  if (l < 4u) {
    let b = atomicLoad(&wneed[l]);
    if (b != 0u) { atomicOr(&out[l], b); }
  }
}

var<workgroup> wcount: array<u32, 256>;
var<workgroup> woff: array<u32, 256>;
var<workgroup> wlift: array<f32, 256>;



@compute @workgroup_size(256)
fn judge(@builtin(workgroup_id) w: vec3u, @builtin(local_invocation_index) l: u32) {
  var c = w.y / 4u;
  var s = w.y % 4u;
  if ((plan.flags & 8u) != 0u) {
    c = w.y;
    var remaining = plan.flags >> 4u;
    for (var k = 0u; k < w.z; k++) { remaining &= remaining - 1u; }
    s = firstTrailingBit(remaining);
  }
  let i = w.x * 256u + l;
  
  let o = select(0u, offsetOf(plan.candidate[min(c, CANDIDATES - 1u)]), c < plan.candidates);
  let asked = c < plan.candidates && w.x * 256u < ringCount(s) && ((atomicLoad(&out[s]) & ~atomicLoad(&out[5u + s])) & (1u << o)) != 0u;
  var inside = 0u;
  var off = 0u;
  var lift = 0.0;
  if (asked && i < ringCount(s)) {
    let q = ringPixel(s, i);
    let k = plan.candidate[c];
    let z = plan.zero;
    var ix: f32;
    var iy: f32;
    var valid: bool;
    if (k.separable == 1u) {
      ix = plan.positions[k.pos + u32(q.x)];
      iy = plan.positions[k.pos + W + u32(q.y)];
      valid = ix >= 0.0 && iy >= 0.0;
    } else {
      let p = readPosition(k.judge, q.x, q.y);
      valid = p.valid;
      ix = p.x;
      iy = p.y;
    }
    if (valid) {
      let bounds = sampledRange(k.layer, bi(ix, iy), z, Corners());
      let v = texel(plan.layer, q.x, q.y);
      let above = max(v - bounds.hi, vec3f(0.0));
      let below = max(bounds.lo - v, vec3f(0.0));
      let sum = above + below;
      inside = 1u;
      off = select(0u, 1u, max(max(sum.r, sum.g), sum.b) > OFF);
      let d3 = above - below;
      lift = ((d3.r + d3.g) + d3.b) * (1.0 / 3.0);
    }
  }
  wcount[l] = inside;
  woff[l] = off;
  wlift[l] = lift;
  workgroupBarrier();
  for (var step = 128u; step > 0u; step >>= 1u) {
    if (l < step) {
      wcount[l] += wcount[l + step];
      woff[l] += woff[l + step];
      wlift[l] += wlift[l + step];
    }
    workgroupBarrier();
  }
  if (asked && l == 0u) {
    let at = tallyAt(o, s);
    atomicAdd(&out[at], wcount[0]);
    atomicAdd(&out[at + 1u], woff[0]);
    atomicAdd(&out[at + 2u], bitcast<u32>(i32(round(wlift[0] * FIXED))));
  }
}



@compute @workgroup_size(256)
fn fill(@builtin(global_invocation_id) g: vec3u, @builtin(local_invocation_index) l: u32) {
  if (l == 0u) { atomicStore(&wrefused, 0u); }
  workgroupBarrier();
  let p = border(g.x + g.y * 65535u * 256u);
  if (p.x >= 0 && !shows(plan.lead, p.x, p.y)) {
    let s = sideOf(p.x, p.y);
    let i = u32(p.y) * W + u32(p.x);
    if (keepsEdge(s)) {
      
      sideV[i] = vec4f(finalPixel(u32(p.x), u32(p.y)), 0.0);
    } else {
      var v = vec3f(0.0);
      var came = 0u;
      var refused = 0u;
      for (var c = 0u; c < plan.candidates; c++) {
        let k = plan.candidate[c];
        if (!shows(k.mv, p.x, p.y)) { continue; }
        if (accepted(offsetOf(k), s)) {
          v = movedAt(k.layer, k.mv, p.x, p.y);
          came = u32(k.m + 64);
          break;
        }
        refused |= 1u << offsetOf(k);
      }
      if (refused != 0u) { atomicOr(&wrefused, refused); }
      sideV[i] = vec4f(v, bitcast<f32>(select(came << 8u, LEFT_OPEN, came == 0u)));
    }
  }
  workgroupBarrier();
  if (l == 0u) {
    let r = atomicLoad(&wrefused);
    if (r != 0u) { atomicOr(&out[4], r); }
  }
  
  if (g.x == 0u && g.y == 0u) {
    for (var k = 0u; k < 4u; k++) { atomicOr(&out[5u + k], atomicLoad(&out[k])); }
  }
}

const TOLD: u32 = 1u;
const BAD: u32 = 2u;
const GHOST: u32 = 4u;
const CLOSE: u32 = 8u;
const FITS: u32 = 16u;
const MISSING: u32 = 32u;



@compute @workgroup_size(256)
fn borderA(@builtin(global_invocation_id) g: vec3u) {
  let alone = (plan.flags >> 3u) == 1u;
  if (alone && g.x == 0u && g.y == 0u) { atomicStore(&out[4], 0u); }
  let p = border(g.x + g.y * 65535u * 256u);
  if (p.x < 0 || shows(plan.lead, p.x, p.y)) { return; }
  var filled: vec4f;
  if (!alone) { filled = sideV[u32(p.y) * W + u32(p.x)]; }
  else if (keepsEdge(sideOf(p.x, p.y))) { filled = vec4f(finalPixel(u32(p.x), u32(p.y)), 0.0); }
  else { filled.a = bitcast<f32>(LEFT_OPEN); }
  var v = filled.rgb;
  var came = bitcast<u32>(filled.a) >> 8u;
  var bare = false;
  if ((bitcast<u32>(filled.a) & LEFT_OPEN) != 0u) {
    bare = measureEdge() && bareAt(p.x, p.y);
    
    came = 0u;
    v = texel(plan.layer, p.x, p.y);
    if (!alone) {
      let refused = atomicLoad(&out[4]);
      for (var c = 0u; c < plan.candidates; c++) {
        if ((refused & (1u << offsetOf(plan.candidate[c]))) != 0u && shows(plan.candidate[c].mv, p.x, p.y)) {
          v = finalPixel(u32(p.x), u32(p.y));
          break;
        }
      }
    }
  }
  if (came != 0u && (plan.lead.own >> 16u) != 0u) { reachOf(p.x, p.y, came); }
  v = clamp(v, vec3f(0.0), vec3f(1.0));
  var offOwn = INF;
  var offStands = INF;
  var offCarried = INF;
  var off = INF;
  var lo = v;
  var hi = v;
  
  for (var half = 0u; half < 2u; half++) {
    for (var j = 0u; j < plan.readings; j++) {
      let r = plan.reading[j];
      if ((half == 0u) != (r.kind == 0u)) { continue; }
      let m = missOf(r, v, p.x, p.y);
      if (r.kind == 0u) { offOwn = min(offOwn, m.miss); }
      if (r.kind == 1u) { offStands = min(offStands, m.miss); }
      if (r.kind == 2u) { offCarried = min(offCarried, m.miss); }
      if (r.kind != 1u && m.miss < off) {
        off = m.miss;
        lo = m.low;
        hi = m.high;
      }
    }
  }
  let bad = min(min(offOwn, offStands), offCarried) > 0.0;
  let ghost = offOwn > 0.0 && offStands == 0.0 && offCarried > 0.0;
  var flags = (came << 8u) | MISSING;
  if (bare) { flags |= BARE; }
  if (off == 0.0) { flags |= TOLD; }
  if (bad) { flags |= BAD; }
  if (ghost) { flags |= GHOST; }
  if (off <= plan.near) { flags |= CLOSE; }
  let i = u32(p.y) * W + u32(p.x);
  sideV[i] = vec4f(v, bitcast<f32>(flags));
  sideN[i] = vec4f(clamp(v, lo, hi), 0.0);
}




@compute @workgroup_size(256)
fn borderB(@builtin(global_invocation_id) g: vec3u) {
  let p = border(g.x + g.y * 65535u * 256u);
  if (p.x < 0 || shows(plan.lead, p.x, p.y)) { return; }
  let i = u32(p.y) * W + u32(p.x);
  let own = sideV[i];
  let flags = bitcast<u32>(own.a);
  let v = own.rgb;
  let near = sideN[i].rgb;
  var held = v;
  if ((flags & (BAD | GHOST)) != 0u) { held = texel(plan.layer, p.x, p.y); }
  var written = held;
  var fits = 0u;
  if ((flags & BAD) != 0u && (flags & CLOSE) != 0u) {
    var s = vec3f(0.0);
    var c = 0.0;
    for (var dy = -1; dy <= 1; dy++) {
      for (var dx = -1; dx <= 1; dx++) {
        let qx = p.x + dx;
        let qy = p.y + dy;
        if (qx < 0 || qx >= i32(W) || qy < 0 || qy >= i32(H)) { continue; }
        let q = u32(qy) * W + u32(qx);
        var image: vec3f;
        var told: f32;
        if (shows(plan.lead, qx, qy)) {
          image = clamp(finalPixel(u32(qx), u32(qy)), vec3f(0.0), vec3f(1.0));
          told = 1.0;
        } else {
          image = sideV[q].rgb;
          told = select(0.0, 1.0, (bitcast<u32>(sideV[q].a) & TOLD) != 0u);
        }
        s = s + image * told;
        c = c + told;
      }
    }
    if (c > 0.0) {
      let cc = div(c, 9.0);
      let around = vec3f(div(div(s.r, 9.0), cc), div(div(s.g, 9.0), cc), div(div(s.b, 9.0), cc));
      let a = abs(near - around);
      let b = abs(held - around);
      if (max(max(a.r, a.g), a.b) < max(max(b.r, b.g), b.b)) {
        written = near;
        fits = FITS;
      }
    }
  }
  sideN[i] = vec4f(written, bitcast<f32>(fits));
}



fn u16of(w: f32, z: f32) -> u32 { return u32(round(prod(clamp(w, 0.0, 1.0), 65535.0, z))); }


@compute @workgroup_size(16, 16)
fn codes(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= W || g.y >= H) { return; }
  atomicStore(&out[g.y * W + g.x], codes4(written(g.x, g.y)));
}


@compute @workgroup_size(16, 16)
fn repeated(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= W || g.y >= H) { return; }
  atomicStore(&out[g.y * W + g.x], codes4(src[g.y * W + g.x].rgb));
}


override REPEAT: bool = false;
@compute @workgroup_size(16, 16)
fn u16s(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= W || g.y >= H) { return; }
  let z = colour.zero;
  var w: vec3f;
  if (REPEAT) { w = src[g.y * W + g.x].rgb; } else { w = written(g.x, g.y); }
  atomicStore(&out[2u * (g.y * W + g.x)], u16of(w.r, z) | (u16of(w.g, z) << 16u));
  atomicStore(&out[2u * (g.y * W + g.x) + 1u], u16of(w.b, z));
}
`,To=`




struct Step { r0: vec4f, r1: vec4f, r2: vec4f }
struct Way { count: u32, width: u32, stands: u32, margin: u32, steps: array<Step, MOST_STEPS> }

@group(0) @binding(0) var<uniform> way: Way;

@group(0) @binding(2) var picture: texture_2d<f32>;
@group(0) @binding(3) var between: sampler;

@group(0) @binding(4) var<storage, read> prepared: array<vec4f>;


@fragment
fn mark(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let marks = u32(prepared[u32(at.y) * way.width + u32(at.x)].a * 1024.0);
  return vec4f(select(1.0, 0.0, (marks & way.stands) != 0u));
}

fn encoded(light: vec3f) -> vec4f {
  return vec4f(select(1.055 * pow(light, vec3f(1.0 / 2.4)) - 0.055, 12.92 * light, light <= vec3f(0.0031308)), 1.0);
}

fn weighted(q: vec3f, size: vec2f, step: Step) -> vec4f {
  let d = dot(step.r2.xyz, q);
  if (!(d > 0.0)) { return vec4f(0.0); }
  let p = vec2f(dot(step.r0.xyz, q), dot(step.r1.xyz, q)) / d;
  if (!(all(p >= vec2f(-0.5)) && all(p <= size - 0.5))) { return vec4f(0.0); }
  let read = textureSampleLevel(picture, between, (p + 0.5) / size, 0.0);
  return select(vec4f(0.0), vec4f(read.rgb, 1.0) * step.r0.w, read.a > 0.998);
}

fn shifted(at: vec2f, size: vec2f, k: u32) -> vec4f {
  let step = way.steps[k];
  let p = at + vec2f(step.r0.z, step.r1.z);
  return vec4f(textureSampleLevel(picture, between, p / size, 0.0).rgb, 1.0) * step.r0.w;
}

@fragment
fn smear(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let size = vec2f(textureDimensions(picture));
  let edge = min(at.xy, size - at.xy);
  var sum = vec4f(0.0);
  
  if (way.margin > 0u && all(edge >= vec2f(f32(way.margin)))) {
    var k = 0u;
    for (; k + 3u < way.count; k += 4u) {
      sum += shifted(at.xy, size, k);
      sum += shifted(at.xy, size, k + 1u);
      sum += shifted(at.xy, size, k + 2u);
      sum += shifted(at.xy, size, k + 3u);
    }
    for (; k < way.count; k++) { sum += shifted(at.xy, size, k); }
    return encoded(sum.rgb / sum.a);
  }
  let own = textureLoad(picture, vec2i(at.xy), 0);
  if (own.a != 1.0) { return encoded(own.rgb); }
  let q = vec3f(at.xy - 0.5, 1.0);
  if (all(edge < vec2f(12.0)) && way.count >= 32u) {
    
    
    for (var k = 0u; k < way.count * 8u; k++) {
      let t = (f32(k) + 0.5) / 8.0 - 0.5;
      let j = min(u32(max(0.0, t)), way.count - 2u);
      let a = way.steps[j];
      let b = way.steps[j + 1u];
      let u = t - f32(j);
      var r0 = mix(a.r0, b.r0, u);
      
      if (u < 0.0 && a.r0.w < b.r0.w) { r0.w = a.r0.w * (1.0 + 2.0 * u); }
      if (u > 1.0 && b.r0.w < a.r0.w) { r0.w = b.r0.w * (3.0 - 2.0 * u); }
      sum += weighted(q, size, Step(r0, mix(a.r1, b.r1, u), mix(a.r2, b.r2, u)));
    }
  } else {
    for (var k = 0u; k < way.count; k++) {
      sum += weighted(q, size, way.steps[k]);
    }
  }
  if (sum.a <= 0.0) { return encoded(own.rgb); }
  return encoded(sum.rgb / sum.a);
}
`,Eo=18,Do=24,Oo=[Zt,So,bo,Co,`const READINGS: u32 = ${Eo}u; const CANDIDATES: u32 = ${Do}u;`,Sa,wo].join(`
`),ko=[vo,yo].join(`
`),Ao=({width:e,height:t})=>[`const W: u32 = ${e}u; const H: u32 = ${t}u;`,So,bo,vo,xo].join(`
`),jo=[`const MOST_STEPS: u32 = 128u;`,vo,To].join(`
`),Mo=`
fn codeA(x: u32, y: u32) -> vec3f {
  let i = y * W + x;
  if (TAB) { return codeOf(fa[i], 0u); }
  return codeOf(fa[2u * i], fa[2u * i + 1u]);
}
fn codeC(x: u32, y: u32) -> vec3f {
  let i = y * W + x;
  if (TAB) { return codeOf(fc[i], 0u); }
  return codeOf(fc[2u * i], fc[2u * i + 1u]);
}
`,No=`












const INF: f32 = 3.0e38;
const CW: u32 = 48u;      
const CH: u32 = 27u;

struct U {
  thr: f32, thr2: f32, thr4: f32, off: f32,
  zero: f32, y0: u32, rows: u32, slot: u32,
  back: u32, front: u32, side: u32, at: u32,      
  mv: u32, grid: u32, p0: u32, p1: u32,
}

@group(0) @binding(0) var<uniform> u: U;
@group(0) @binding(1) var<storage, read> table: array<f32>;          
@group(0) @binding(2) var<storage, read> fa: array<u32>;             
@group(0) @binding(3) var<storage, read> fc: array<u32>;             
@group(0) @binding(4) var<storage, read> plan: array<f32>;           
@group(0) @binding(5) var<storage, read_write> tmp: array<vec4f>;    
@group(0) @binding(6) var<storage, read_write> warped: array<vec4f>; 
@group(0) @binding(7) var<storage, read_write> diff: array<vec4f>;   
@group(0) @binding(8) var<storage, read_write> cells: array<f32>;    
@group(0) @binding(9) var<storage, read> grid: array<f32>;           
@group(0) @binding(10) var<storage, read_write> masks: array<u32>;   
@group(0) @binding(11) var<storage, read_write> counts: array<atomic<u32>>;
@group(0) @binding(12) var<storage, read_write> list: array<u32>;    
@group(0) @binding(13) var<storage, read_write> rows: array<u32>;    

fn cxi(x: i32) -> u32 { return u32(clamp(x, 0, i32(W) - 1)); }
fn cyi(y: i32) -> u32 { return u32(clamp(y, 0, i32(H) - 1)); }




override TAB: bool = false;
override UNIT16: f32 = 0.0;

fn codeOf(rg: u32, ba: u32) -> vec3f {
  if (TAB) {
    let p = rg;
    let c = vec3f(table[p & 0xffu], table[(p >> 8u) & 0xffu], table[(p >> 16u) & 0xffu]);
    let z = u.zero;
    let r = prod(table[256u], c.r, z) + prod(table[257u], c.g, z) + prod(table[258u], c.b, z) + table[265u];
    let g = prod(table[259u], c.r, z) + prod(table[260u], c.g, z) + prod(table[261u], c.b, z) + table[266u];
    let b = prod(table[262u], c.r, z) + prod(table[263u], c.g, z) + prod(table[264u], c.b, z) + table[267u];
    let v = clamp(vec3f(r, g, b), vec3f(0.0), vec3f(1.0));
    return vec3f(prod(v.r, table[268u], z), prod(v.g, table[268u], z), prod(v.b, table[268u], z));
  }
  if (UNIT16 > 0.0) {
    let c = vec3f(f32(rg & 0xffffu), f32(rg >> 16u), f32(ba & 0xffffu));
    return fma(c, vec3f(UNIT16), vec3f(u.zero));
  }
  return vec3f(table[rg & 0xffffu], table[rg >> 16u], table[ba & 0xffffu]);
}
fn texA(x: i32, y: i32) -> vec3f { return codeA(cxi(x), cyi(y)); }
fn texC(x: i32, y: i32) -> vec3f { return codeC(cxi(x), cyi(y)); }

fn word(at: u32) -> u32 { return bitcast<u32>(plan[at]); }
fn iword(at: u32) -> i32 { return bitcast<i32>(plan[at]); }
fn prod3(a: vec3f, b: f32, z: f32) -> vec3f { return vec3f(prod(a.r, b, z), prod(a.g, b, z), prod(a.b, b, z)); }
fn amax3(v: vec3f) -> f32 { return max(max(v.r, v.g), v.b); }




fn kindOf(o: u32) -> u32 { return word(o); }
fn posAt(o: u32) -> u32 { return word(o + 29u); }
fn placesOf(o: u32) -> u32 { return word(o + 30u); }


fn displaced(o: u32, x: i32, y: i32) -> vec2f {
  let z = u.zero;
  let fx = f32(x);
  let fy = f32(y);
  let e = o + 21u;
  let q = prod(plan[e + 6u], fx, z) + prod(plan[e + 7u], fy, z);
  let d = 1.0 + q;
  let nx = (prod(plan[e], fx, z) + prod(plan[e + 1u], fy, z)) + plan[e + 2u] - prod(fx, q, z);
  let ny = (prod(plan[e + 3u], fx, z) + prod(plan[e + 4u], fy, z)) + plan[e + 5u] - prod(fy, q, z);
  return vec2f(nx / d, ny / d);
}



struct Place { ix: f32, iy: f32, inside: bool }
fn placeOf(o: u32, x: i32, y: i32, dx: i32, dy: i32) -> Place {
  if (placesOf(o) == 0u) {
    let p = posAt(o);
    let ix = plan[p + u32(dx + 1) * W + u32(x)];
    let iy = plan[p + 3u * W + u32(dy + 1) * H + u32(y)];
    let inside = plan[p + 3u * W + 3u * H + u32(x)] > 0.5 && plan[p + 4u * W + 3u * H + u32(y)] > 0.5;
    return Place(ix, iy, inside);
  }
  let d = displaced(o, x, y);
  let sx = f32(x) + d.x + 0.25 * f32(dx);
  let sy = f32(y) + d.y + 0.25 * f32(dy);
  let inside = sx >= -0.5 && sx <= f32(W) - 0.5 && sy >= -0.5 && sy <= f32(H) - 0.5;
  let ix = samplePosition(x, vec2f(d.x + 0.25 * f32(dx), 0.0), f32(W - 1u), u.zero);
  let iy = samplePosition(y, vec2f(d.y + 0.25 * f32(dy), 0.0), f32(H - 1u), u.zero);
  return Place(ix, iy, inside);
}


fn bilinear(p: Place) -> vec3f {
  let b = bi(p.ix, p.iy);
  let z = u.zero;
  let nw = codeC(b.x0, b.y0);
  let ne = codeC(b.x1, b.y0);
  let sw = codeC(b.x0, b.y1);
  let se = codeC(b.x1, b.y1);
  return vec3f(mix4(b, nw.r, ne.r, sw.r, se.r, z), mix4(b, nw.g, ne.g, sw.g, se.g, z), mix4(b, nw.b, ne.b, sw.b, se.b, z));
}


fn texel(layer: u32, x: i32, y: i32) -> vec3f {
  if (layer == 1u) { return texA(x, y); }
  return texC(x, y);
}



fn roughRange(bounds: Range, a: vec3f) -> f32 {
  return amax3(max(bounds.lo - a, vec3f(0.0)) + max(a - bounds.hi, vec3f(0.0)));
}

fn roughAgainst(layer: u32, p: Place, a: vec3f) -> f32 {
  return roughRange(sampledRange(layer, bi(p.ix, p.iy), u.zero, Corners()), a);
}

fn rough(p: Place, a: vec3f) -> f32 {
  return roughAgainst(0u, p, a);
}


fn sinc(x: f32) -> f32 {
  if (x == 0.0) { return 1.0; }
  let n = round(x);
  let r = (x - n) * 3.14159265358979;
  let r2 = r * r;
  let s = r * fma(r2, fma(r2, fma(r2, fma(r2, fma(r2, -2.5052108e-8, 2.7557319e-6), -1.9841270e-4), 8.3333333e-3), -1.6666667e-1), 1.0);
  let sgn = 1.0 - 2.0 * f32(i32(abs(n)) & 1);
  return sgn * s / (x * 3.14159265358979);
}
fn taps(frac: f32) -> array<f32, 8> {
  var w: array<f32, 8>;
  var sum = 0.0;
  for (var k = 0; k < 8; k++) {
    let x = frac - f32(k - 3);
    w[k] = select(0.0, sinc(x) * sinc(x * 0.25), abs(x) < 4.0);
    sum = sum + w[k];
  }
  for (var k = 0; k < 8; k++) { w[k] = w[k] / sum; }
  return w;
}



fn warpGeneral(o: u32, x: i32, y: i32) -> vec3f {
  let z = u.zero;
  let d = displaced(o, x, y);
  let fx = floor(d.x);
  let fy = floor(d.y);
  let wx = taps(d.x - fx);
  let wy = taps(d.y - fy);
  let bx = x + i32(fx);
  let by = y + i32(fy);
  var acc = vec3f(0.0);
  for (var k = 0; k < 8; k++) {
    var row: vec3f;
    for (var j = 0; j < 8; j++) {
      let v = texC(bx + j - 3, by + k - 3);
      if (j == 0) { row = prod3(v, wx[0], z); } else { row = row + prod3(v, wx[j], z); }
    }
    acc = acc + prod3(row, wy[k], z);
  }
  return acc;
}

fn warpVertical(o: u32, x: i32, y: i32) -> vec3f {
  let z = u.zero;
  let base = y + iword(o + 3u);
  if (word(o + 1u) == 1u) { return texC(x, base); }
  var acc = prod3(texC(x, base - 3), plan[o + 5u], z);
  for (var k = 1; k < 8; k++) { acc = acc + prod3(texC(x, base + k - 3), plan[o + 5u + u32(k)], z); }
  return acc;
}

fn warpTranslation(o: u32, x: i32, y: i32) -> vec3f {
  let z = u.zero;
  let base = x + iword(o + 4u);
  if (word(o + 2u) == 1u) { return warpVertical(o, base, y); }
  var acc = prod3(warpVertical(o, base - 3, y), plan[o + 13u], z);
  for (var k = 1; k < 8; k++) {
    acc = pin3(acc + prod3(warpVertical(o, base + k - 3, y), plan[o + 13u + u32(k)], z), z);
  }
  return acc;
}


@compute @workgroup_size(16, 16)
fn warpRows(@builtin(global_invocation_id) g: vec3u) {
  let y = g.y + u.y0;
  if (g.x >= W || y >= H || g.y >= u.rows) { return; }
  if (kindOf(u.mv) == 1u) {
    warped[u.slot * W * H + y * W + g.x] = vec4f(warpGeneral(u.mv, i32(g.x), i32(y)), 0.0);
  } else {
    tmp[y * W + g.x] = vec4f(warpVertical(u.mv, i32(g.x), i32(y)), 0.0);
  }
}


fn shiftedColumn(o: u32, x: u32, y: u32) -> vec3f {
  let z = u.zero;
  let base = i32(x) + iword(o + 4u);
  var acc: vec3f;
  if (word(o + 2u) == 1u) {
    acc = tmp[y * W + cxi(base)].rgb;
  } else {
    acc = prod3(tmp[y * W + cxi(base - 3)].rgb, plan[o + 13u], z);
    for (var k = 1; k < 8; k++) { acc = acc + prod3(tmp[y * W + cxi(base + k - 3)].rgb, plan[o + 13u + u32(k)], z); }
  }
  return acc;
}

@compute @workgroup_size(16, 16)
fn warpColumns(@builtin(global_invocation_id) g: vec3u) {
  let y = g.y + u.y0;
  if (g.x >= W || y >= H || g.y >= u.rows) { return; }
  warped[u.slot * W * H + y * W + g.x] = vec4f(shiftedColumn(u.mv, g.x, y), 0.0);
}


fn lightSample(o: u32, slot: u32, x: u32, y: u32) -> vec3f {
  if (kindOf(o) == 0u && word(o + 1u) == 1u && word(o + 2u) == 1u) {
    return texC(i32(x) + iword(o + 4u), i32(y) + iword(o + 3u));
  }
  return warped[slot * W * H + y * W + x].rgb;
}



@compute @workgroup_size(16, 16)
fn noiseDiff(@builtin(global_invocation_id) g: vec3u) {
  let y = g.y + u.y0;
  if (g.x >= W || y >= H || g.y >= u.rows) { return; }
  let p = placeOf(u.mv, i32(g.x), i32(y), 0, 0);
  let d = amax3(abs(warped[y * W + g.x].rgb - texA(i32(g.x), i32(y))));
  diff[y * W + g.x] = vec4f(d, 0.0, 0.0, select(0.0, 1.0, p.inside));
}


const SEGS: u32 = 16u;
@compute @workgroup_size(64)
fn rowCounts(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= H * SEGS) { return; }
  let y = g.x / SEGS;
  let width = (W + SEGS - 1u) / SEGS;
  let x0 = (g.x % SEGS) * width;
  var c = 0u;
  for (var x = x0; x < min(x0 + width, W); x++) { c += select(0u, 1u, diff[y * W + x].w > 0.5); }
  
  rows[g.x] = c + 1u;
}
@compute @workgroup_size(64)
fn rowScan(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= H) { return; }
  let n = H * SEGS;
  var total = 0u;
  var complete = true;
  for (var k = 0u; k < SEGS; k++) {
    let i = g.x * SEGS + k;
    let c = rows[i];
    rows[i] = 0u;
    rows[n + i] = total;
    complete = complete && c > 0u;
    total += max(c, 1u) - 1u;
  }
  rows[2u * n + g.x] = select(0u, total + 1u, complete);
}
@compute @workgroup_size(1)
fn scanRows() {
  let n = H * SEGS;
  var total = 0u;
  var complete = true;
  for (var y = 0u; y < H; y++) {
    let c = rows[2u * n + y];
    rows[2u * n + y] = 0u;
    rows[2u * n + H + y] = total;
    complete = complete && c > 0u;
    total += max(c, 1u) - 1u;
  }
  rows[2u * n + 2u * H + u.slot] = select(0u, total, complete);
}
@compute @workgroup_size(64)
fn listRows(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= H * SEGS || rows[2u * H * (SEGS + 1u) + u.slot] == 0u) { return; }
  let y = g.x / SEGS;
  let width = (W + SEGS - 1u) / SEGS;
  let x0 = (g.x % SEGS) * width;
  let n = H * SEGS;
  var rank = rows[2u * n + H + y] + rows[n + g.x];
  for (var x = x0; x < min(x0 + width, W); x++) {
    let v = diff[y * W + x];
    if (v.w > 0.5) {
      
      if (rank % 7u == 0u) { list[u.at + rank / 7u] = bitcast<u32>(v.x) + u.p0; }
      rank++;
    }
  }
}


@compute @workgroup_size(256)
fn noiseSample(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= u.rows) { return; }
  let s = u.y0 + g.x;
  if (s == 0u) { rows[2u * H * (SEGS + 1u) + u.slot] = u.grid; }
  let rank = 7u * s;
  let x = i32(u.back + rank % u.side);
  let y = i32(u.front + rank / u.side);
  var w: vec3f;
  if (kindOf(u.mv) == 1u) { w = warpGeneral(u.mv, x, y); }
  else { w = warpTranslation(u.mv, x, y); }
  let d = amax3(abs(pin3(w - texA(x, y), u.zero)));
  list[u.at + s] = bitcast<u32>(d) + 1u;
}


@compute @workgroup_size(1)
fn noiseRanks(@builtin(workgroup_id) g: vec3u) {
  let at = 2u * H * (SEGS + 1u) + g.x;
  let inside = rows[at];
  rows[at] = 0u;
  let count = (inside + 6u) / 7u;
  let first = 4u * g.x;
  atomicStore(&counts[first], 0u);
  atomicStore(&counts[first + 1u], 3u * count / 10u);
  atomicStore(&counts[first + 2u], count);
  atomicStore(&counts[first + 3u], inside);
}



@compute @workgroup_size(16, 16)
fn lightDiff(@builtin(global_invocation_id) g: vec3u) {
  let y = g.y + u.y0;
  if (g.x >= W || y >= H || g.y >= u.rows) { return; }
  let x = i32(g.x);
  let a = texA(x, i32(y));
  let pb = placeOf(u.back, x, i32(y), 0, 0);
  let pf = placeOf(u.front, x, i32(y), 0, 0);
  let rb = rough(pb, a);
  let rf = rough(pf, a);
  let i = y * W + g.x;
  let nearer = select(lightSample(u.back, 0u, g.x, y), lightSample(u.front, 1u, g.x, y), rf < rb);
  let ok = min(rb, rf) < u.thr4 && pb.inside && pf.inside;
  
  let tag = f32(u.slot);
  diff[i] = vec4f(nearer - a, select(-tag, max(1.0, tag), ok));
}


var<workgroup> sorted: array<f32, 2048>;
var<workgroup> many: atomic<u32>;
var<workgroup> signs: atomic<u32>;
var<workgroup> totals: vec3u;
var<workgroup> bins: array<atomic<u32>, 256>;
var<workgroup> blocks: array<atomic<u32>, 16>;
var<workgroup> chosen: vec2u;



const SETTLED: u32 = 1600u;



fn cellRank(li: u32, rank: u32, data: array<f32, 7>, members: u32, negative: bool, drop: u32) -> vec2u {
  let flip = select(0u, 0xffffffffu, negative);
  var best = vec2u(0u, rank);
  for (var round = 0u; round < 4u; round++) {
    let shift = 24u - 8u * round;
    
    var first = 256u;
    var sum = 0u;
    atomicStore(&bins[li], 0u);
    if (li < 16u) { atomicStore(&blocks[li], 0u); }
    workgroupBarrier();
    for (var k = 0u; k < 7u; k++) {
      let v = data[k];
      let key = (bitcast<u32>(v) << drop) ^ flip;
      let bin = (key ^ best.x) >> shift;
      if (((members >> k) & 1u) != 0u && bin < 256u) {
        let hit = 1u | ((key & 65535u) << 11u);
        if (first == 256u) { first = bin; }
        if (first == bin) { sum += hit; } else { atomicAdd(&bins[bin], hit); }
      }
    }
    if (first < 256u) { atomicAdd(&bins[first], sum); }
    workgroupBarrier();
    let count = atomicLoad(&bins[li]) & 2047u;
    if (count > 0u) { atomicAdd(&blocks[li >> 4u], count); }
    workgroupBarrier();
    if (li == 0u) {
      var k = best.y;
      chosen = vec2u(0u, 0xffffffffu);
      for (var b = 0u; b < 16u; b++) {
        let group = atomicLoad(&blocks[b]);
        if (k >= group) { k -= group; continue; }
        for (var i = b * 16u; i < b * 16u + 16u; i++) {
          let packed = atomicLoad(&bins[i]);
          let n = packed & 2047u;
          if (k < n) {
            chosen = vec2u(best.x | (i << shift), k);
            if (n == 1u && shift <= 16u) {
              chosen = vec2u(chosen.x | (packed >> 11u), SETTLED);
            } else if (shift == 8u || (shift == 16u && n <= 32u)) {
              
              
              
              let knownByte = select(0u, i * n * 256u, shift == 8u);
              let tail = ((packed >> 11u) - knownByte) & 0x1fffffu;
              let last = (1u << shift) - 1u;
              if (tail < n - k) { chosen.y = SETTLED; }
              if (n * last - tail <= k) { chosen = vec2u(chosen.x | last, SETTLED); }
            }
            break;
          }
          k -= n;
        }
        break;
      }
    }
    best = workgroupUniformLoad(&chosen);
    if (best.y == SETTLED) { return vec2u(best.x, 0u); }
  }
  return best;
}

@compute @workgroup_size(256)
fn cellMedians(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) li: u32) {
  
  let ch = wg.x % 3u;
  let cell = wg.x - ch + wg.y + u.y0 * CW;
  let cx = cell % CW;
  let cy = cell / CW;
  if (li == 0u) { atomicStore(&many, 0u); atomicStore(&signs, 0u); }
  if (li < 8u) { atomicStore(&blocks[li], 0u); }
  workgroupBarrier();
  var mine = 0u;
  var sides = 0u;
  var members = 0u;
  var wide = false;
  var data: array<f32, 7>;
  for (var k = 0u; k < 7u; k++) {
    let s = li + k * 256u;
    var v = INF;
    if (s < 1600u) {
      let d = diff[(cy * 40u + s / 40u) * W + cx * 40u + s % 40u];
      if (u.slot != 0u && abs(d.w) != f32(u.slot)) { mine += 1601u; }
      if (d.w > 0.5) {
        v = d[ch];
        mine++;
        let raw = bitcast<u32>(v);
        
        if (v != 0.0) {
          let atBit = select(0u, 16u, v > 0.0) + select(0u, 8u, (raw & 0x7fffffffu) >= 0x3c000000u);
          let bit = 1u << atBit;
          sides += bit;
          members |= bit << k;
        }
        wide = wide || (v != 0.0 && ((raw >> 28u) & 7u) != 3u);
        if (raw == 0x80000000u) { atomicOr(&signs, 0x80000000u); }
        if (!(abs(v) < INF)) { mine += 1601u; }
      }
    }
    data[k] = v;
  }
  
  atomicAdd(&many, mine | select(0u, 1u << 23u, wide));
  
  if (sides != 0u) { atomicAdd(&blocks[li & 7u], sides); }
  workgroupBarrier();
  if (li == 0u) {
    var small = 0u;
    var large = 0u;
    for (var i = 0u; i < 8u; i++) {
      let part = atomicLoad(&blocks[i]);
      small += part & 0x00ff00ffu;
      large += (part >> 8u) & 0x00ff00ffu;
    }
    totals = vec3u(atomicLoad(&many), (small + large) | atomicLoad(&signs), large);
  }
  let stats = workgroupUniformLoad(&totals);
  let n = stats.x & 0x7fffffu;
  if (n > 1600u) { return; }
  let at = u.at + 2u * (ch * CH * CW + cell);
  let rank = (max(n, 1u) - 1u) / 2u;
  let zero = (stats.y & 65535u) <= rank && (stats.y >> 16u) < n - rank;
  if (n <= 320u || zero) {
    if (li == 0u) {
      cells[at] = select(INF, 0.0, n > 0u);
      cells[at + 1u] = f32(n);
    }
    return;
  }
  if ((stats.y & 0x80000000u) == 0u) {
    let negative = (stats.y & 65535u) > rank;
    
    let cut = select(n - (stats.z >> 16u), stats.z & 65535u, negative);
    let upper = rank >= cut;
    let lower = select(select(n - (stats.y >> 16u), 0u, negative), cut, upper);
    let atBit = select(16u, 0u, negative) + select(0u, 8u, negative != upper);
    let drop = select(4u, 0u, stats.x != n);
    let best = cellRank(li, rank - lower, data, members >> atBit, negative, drop);
    if (li == 0u && best.y < n) {
      let prefix = select(0u, select(0x30000000u, 0xb0000000u, negative), drop != 0u);
      let bits = (best.x ^ select(0u, 0xffffffffu, negative)) >> drop;
      cells[at] = bitcast<f32>(prefix | bits);
      cells[at + 1u] = f32(n);
    }
    return;
  }
  for (var i = 0u; i < 7u; i++) { sorted[li + i * 256u] = data[i]; }
  sorted[li + 7u * 256u] = INF;
  workgroupBarrier();
  
  for (var size = 2u; size <= 2048u; size = size * 2u) {
    for (var stride = size / 2u; stride > 0u; stride = stride / 2u) {
      for (var t = li; t < 1024u; t += 256u) {
        let i = 2u * t - (t & (stride - 1u));
        let j = i + stride;
        let up = (i & size) == 0u;
        let a = sorted[i];
        let b = sorted[j];
        if ((a > b) == up) {
          sorted[i] = b;
          sorted[j] = a;
        }
      }
      workgroupBarrier();
    }
  }
  if (li == 0u) {
    cells[at] = sorted[rank];
    cells[at + 1u] = f32(n);
  }
}






fn field(at: u32, x: u32, y: u32) -> vec3f {
  let scale = 0.025 + u.zero;
  let sy = max(fma(scale, f32(y) + 0.5, -0.5), 0.0);
  let sx = max(fma(scale, f32(x) + 0.5, -0.5), 0.0);
  let h1 = u32(sy);
  let w1 = u32(sx);
  let hp = select(0u, 1u, h1 < CH - 1u);
  let wp = select(0u, 1u, w1 < CW - 1u);
  let l1h = sy - f32(h1);
  let l0h = 1.0 - l1h;
  let l1w = sx - f32(w1);
  let l0w = 1.0 - l1w;
  var out: vec3f;
  for (var c = 0u; c < 3u; c++) {
    let o = at + c * CH * CW;
    let v00 = grid[o + h1 * CW + w1];
    let v01 = grid[o + h1 * CW + w1 + wp];
    let v10 = grid[o + (h1 + hp) * CW + w1];
    let v11 = grid[o + (h1 + hp) * CW + w1 + wp];
    out[c] = fma(l0h, fma(l0w, v00, l1w * v01), l1h * fma(l0w, v10, l1w * v11));
  }
  return out;
}

fn ranged(o: u32, x: i32, y: i32, p: Place, centre: vec3f) -> Range {
  var lo = centre;
  var hi = centre;
  
  let a = placeOf(o, x, y, -1, -1);
  let c = placeOf(o, x, y, 1, 1);
  let xx = vec3f(a.ix, p.ix, c.ix);
  let yy = vec3f(a.iy, p.iy, c.iy);
  for (var dy = 0; dy < 3; dy++) {
    for (var dx = 0; dx < 3; dx++) {
      if (dx == 1 && dy == 1) { continue; }
      let s = bilinear(Place(xx[dx], yy[dy], true));
      lo = min(lo, s);
      hi = max(hi, s);
    }
  }
  return Range(lo, hi);
}



fn missAt(o: u32, x: i32, y: i32, p: Place, centre: vec3f, lit: vec3f) -> f32 {
  let known = amax3(abs(centre - lit));
  if (known < u.thr) { return known; }
  return roughRange(ranged(o, x, y, p, centre), lit);
}

fn pairMask(g: vec3u, y: u32, withOff: bool) -> u32 {
  let x = i32(g.x);
  let a = texA(x, i32(y));
  let pb = placeOf(u.back, x, i32(y), 0, 0);
  let pf = placeOf(u.front, x, i32(y), 0, 0);
  let inside = pb.inside && pf.inside;
  let off = withOff && rough(pf, a) > u.off;
  
  let flags = select(0u, 4u, inside) | select(0u, 8u, off);
  if (!inside) { return flags; }
  let behind = bilinear(pb);
  let ahead = bilinear(pf);
  let tells = amax3(abs(ahead - behind)) > u.thr2;
  if (!tells) {
    
    
    let z = u.zero;
    if (withOff && u.p0 != 0u && amax3(abs(pin3(a - ahead, z))) < u.thr && amax3(abs(pin3(a - behind, z))) < u.thr) {
      let halfway = bilinear(Place(pmul(padd(pb.ix, pf.ix, z), 0.5, z), pmul(padd(pb.iy, pf.iy, z), 0.5, z), true));
      
      
      let contrast = select(u.off, pmul(u.off, 1.0 / 3.0, z), u.p0 == 2u);
      if (amax3(abs(pin3(halfway - ahead, z))) > max(u.thr2, contrast)) { return flags | 16u; }
    }
    return flags;
  }
  let lit = a + field(u.grid, g.x, y);
  let rb = missAt(u.back, x, i32(y), pb, behind, lit);
  let rf = missAt(u.front, x, i32(y), pf, ahead, lit);
  let proven = rf < u.thr && rb >= u.thr;
  let follows = rb < u.thr && rf >= u.thr;
  return flags | select(0u, 1u, proven) | select(0u, 2u, follows);
}

@compute @workgroup_size(16, 16)
fn pairBits(@builtin(global_invocation_id) g: vec3u) {
  let y = g.y + u.y0;
  if (g.x >= W || y >= H || g.y >= u.rows) { return; }
  masks[u.side * W * H + y * W + g.x] = pairMask(g, y, true);
}






var<workgroup> red: array<vec4u, 256>;
@compute @workgroup_size(16, 16)
fn frontCounts(@builtin(global_invocation_id) g: vec3u, @builtin(local_invocation_index) li: u32) {
  let y = g.y + u.y0;
  var c: array<u32, 16>;
  if (g.x < W && y < H && g.y < u.rows) {
    let i = y * W + g.x;
    let p = masks[i];
    let n = masks[W * H + i];
    
    let ahead = (p & 1u) != 0u || (n & 1u) != 0u || (p & n & 16u) != 0u;
    for (var k = 0u; k < 4u; k++) {
      let once = ((p & 2u) != 0u && (k & 1u) != 0u) || ((n & 2u) != 0u && (k & 2u) != 0u);
      c[k] = select(0u, 1u, ahead && !once);
    }
    let pn = (n & 1u) != 0u;
    let pp = (p & 1u) != 0u;
    c[4] = select(0u, 1u, pn && (p & 4u) != 0u && (p & 8u) != 0u);
    c[5] = select(0u, 1u, pn && (p & 4u) != 0u);
    c[6] = select(0u, 1u, pp && (n & 4u) != 0u && (n & 8u) != 0u);
    c[7] = select(0u, 1u, pp && (n & 4u) != 0u);
    c[8] = (p >> 2u) & 1u;
    c[9] = (n >> 2u) & 1u;
    c[10] = p & 1u;
    c[11] = n & 1u;
    c[12] = (p >> 1u) & 1u;
    c[13] = (n >> 1u) & 1u;
    c[14] = (p >> 3u) & 1u;
    c[15] = (n >> 3u) & 1u;
  }
  
  
  red[li] = vec4u(c[0], c[1], c[2], c[3]) | (vec4u(c[4], c[5], c[6], c[7]) << vec4u(8u)) |
    (vec4u(c[8], c[9], c[10], c[11]) << vec4u(16u)) | (vec4u(c[12], c[13], c[14], c[15]) << vec4u(24u));
  workgroupBarrier();
  for (var s = 128u; s >= 2u; s /= 2u) {
    if (li < s) { red[li] += red[li + s]; }
    workgroupBarrier();
  }
  if (li < 16u) {
    let shift = 8u * (li / 4u);
    let k = li % 4u;
    let total = ((red[0][k] >> shift) & 255u) + ((red[1][k] >> shift) & 255u);
    if (total != 0u) { atomicAdd(&counts[u.at + li], total); }
  }
}
`,Po=`














@group(0) @binding(14) var<storage, read_write> hold: array<u32>;          
@group(0) @binding(16) var hstore: texture_2d_array<u32>;                  
@group(0) @binding(17) var<storage, read_write> hres: array<atomic<u32>>;  

override HOLDS: u32;
override TAG: u32;

const SENT: u32 = 0u;
const TOLD_RAN: u32 = 32u;
const TOLD: u32 = 16u;


fn stored(layer: u32, x: u32, y: u32) -> vec3f {
  let p = textureLoad(hstore, vec2i(i32(x), i32(y)), layer, 0);
  if (TAB) { return codeOf(p.r | (p.g << 8u) | (p.b << 16u), 0u); }
  return codeOf(p.r | (p.g << 16u), p.b);
}
fn codeA(x: u32, y: u32) -> vec3f { return stored(u.at & 255u, x, y); }
fn codeC(x: u32, y: u32) -> vec3f { return stored(u.at >> 8u, x, y); }

var<workgroup> hcount: atomic<u32>;

fn shiftPixel(x: i32, y: i32) -> vec3f { return texC(x, y); }
fn shiftX(j: u32) -> f32 { return plan[u.back + 13u + j]; }
fn shiftY(j: u32) -> f32 { return plan[u.back + 5u + j]; }




fn light(g: vec3u, l: u32, w: vec3u, shifted: bool) {
  if (l == 0u) { atomicStore(&hcount, 0u); }
  workgroupBarrier();
  let base = vec2i(w.xy * 16u) + vec2i(iword(u.back + 4u), i32(u.y0) + iword(u.back + 3u));
  if (shifted) {
    shiftRows(base, word(u.back + 1u) == 1u, l, u.zero);
  }
  let y = g.y + u.y0;
  if (g.x < W && y < H && g.y < u.rows) {
    let x = i32(g.x);
    let a = texA(x, i32(y));
    let pb = placeOf(u.back, x, i32(y), 0, 0);
    let pf = placeOf(u.front, x, i32(y), 0, 0);
    let b = bi(pb.ix, pb.iy);
    var corners: Corners;
    if (shifted) { corners = tileCorners(b, base); }
    let rb = roughRange(sampledRange(0u, b, u.zero, corners), a);
    
    let save = shifted && u.p0 != 0u;
    var rf = 0.0;
    if (save || rb > 0.0) { rf = rough(pf, a); }
    let i = y * W + g.x;
    
    
    if (shifted && u.grid != 0u) { tmp[i] = vec4f(a, 0.0); }
    let ok = min(rb, rf) < u.thr4 && pb.inside && pf.inside;
    var nearer = a;
    if (save) {
      let still = texC(x, i32(y));
      let motion = shiftColumn(l, word(u.back + 2u) == 1u, u.zero);
      if (ok) { nearer = select(motion, still, rf < rb); }
      
      
      let changed = amax3(abs(pin3(motion - still, u.zero))) > u.thr2;
      let info = select(0u, 1u, changed) | select(0u, 2u, rb > u.thr)
        | select(0u, 4u, !pb.inside) | select(0u, 8u, rf > u.thr);
      if (u.side == 0u) { hold[i] = info; }
      else if (u.p0 == 2u) {
        
        
        let before = hold[i];
        let sure0 = before == 9u;
        let sure1 = info == 9u;
        let may0 = sure0 || (before & 12u) == 12u;
        let may1 = sure1 || (info & 12u) == 12u;
        let deny0 = (before & 5u) == 1u && !sure0;
        let deny1 = (info & 5u) == 1u && !sure1;
        let lone = (sure0 || sure1) && !deny0 && !deny1;
        hold[i] = select(0u, 1u, sure0 && sure1) | select(0u, 2u, may0 && may1)
          | select(0u, 4u, lone) | select(0u, 8u, before == 3u || info == 3u);
      } else { hold[i] |= info << 4u; }
    } else if (ok) {
      if (rf < rb) { nearer = texC(x, i32(y)); }
      else if (shifted) { nearer = shiftColumn(l, word(u.back + 2u) == 1u, u.zero); }
      else if (kindOf(u.back) == 0u) { nearer = shiftedColumn(u.back, g.x, y); }
      else { nearer = tmp[i].rgb; }
    }
    
    let tag = f32(u.slot + select(0u, 1u, rb > u.thr));
    diff[i] = vec4f(nearer - a, select(-tag, tag, ok));
    if (ok) { atomicAdd(&hcount, 1u); }
  }
  workgroupBarrier();
  if (l == 0u) {
    let c = atomicLoad(&hcount);
    if (c != 0u) { atomicAdd(&hres[u.p1 + 2u * u.side + 1u], c); }
    if (w.x == 0u && w.y == 0u) { atomicAdd(&hres[u.p1 + 2u * u.side], u.rows); }
  }
}

@compute @workgroup_size(16, 16)
fn holdsLight(@builtin(global_invocation_id) g: vec3u, @builtin(local_invocation_index) l: u32, @builtin(workgroup_id) w: vec3u) {
  light(g, l, w, false);
}

@compute @workgroup_size(16, 16)
fn holdsShift(@builtin(global_invocation_id) g: vec3u, @builtin(local_invocation_index) l: u32, @builtin(workgroup_id) w: vec3u) {
  light(g, l, w, true);
}






@group(0) @binding(18) var<storage, read_write> hgrid: array<f32>;
const GRID_CELLS: u32 = CW * CH;
var<workgroup> gv: array<f32, GRID_CELLS>;
var<workgroup> gsum: atomic<u32>;
var<workgroup> gcounts: vec4u;
var<workgroup> gzero: u32;

@compute @workgroup_size(256)
fn holdsGrid(@builtin(workgroup_id) w: vec3u, @builtin(local_invocation_index) l: u32) {
  let ch = 3u * w.y + w.x;
  if (l == 0u) { atomicStore(&gsum, 0u); }
  if (l < 8u) { atomicStore(&blocks[l], 0u); }
  workgroupBarrier();
  var data: array<f32, 7>;
  var valid = 0u;
  var below = 0u;
  var above = 0u;
  var minusZero = 0u;
  var sum = 0u;
  for (var i = 0u; i < 6u; i++) {
    let k = l + i * 256u;
    if (k < GRID_CELLS) {
      let at = u.at + 2u * (ch * GRID_CELLS + k);
      let count = cells[at + 1u];
      let v = cells[at];
      let ok = count > 320.0;
      gv[k] = select(INF, v, ok);
      if (ok) {
        data[i] = v;
        let bit = 1u << i;
        valid |= bit;
        if (v < 0.0) { below |= bit; }
        if (v > 0.0) { above |= bit; }
        if (bitcast<u32>(v) == 0x80000000u) { minusZero = 1u << 24u; }
      }
      
      
      let validCell = select(abs(v) < INF, v == INF, count == 0.0);
      let bad = u.p0 != 0u && !(validCell && count >= 0.0 && count <= 1600.0 && count == floor(count));
      sum += select(u32(count), W * H + 1u, bad);
    }
  }
  atomicAdd(&gsum, sum);
  
  let part = countOneBits(valid) | (countOneBits(below) << 8u) | (countOneBits(above) << 16u) | minusZero;
  atomicAdd(&blocks[l & 7u], part);
  workgroupBarrier();
  if (l == 0u) {
    var counts4 = vec4u(0u);
    for (var i = 0u; i < 8u; i++) {
      let p = atomicLoad(&blocks[i]);
      counts4 += vec4u(p, p >> 8u, p >> 16u, p >> 24u) & vec4u(255u);
    }
    gcounts = counts4;
  }
  let stats = workgroupUniformLoad(&gcounts);
  let m = stats.x;
  if (m < GRID_CELLS) {
    var whole = 0.0;
    if (m != 0u) {
      let rank = (m - 1u) / 2u;
      let negative = rank < stats.y;
      let positiveAt = m - stats.z;
      if (negative || rank >= positiveAt) {
        let members = select(above, below, negative);
        let offset = select(positiveAt, 0u, negative);
        let best = cellRank(l, rank - offset, data, members, negative, 0u);
        whole = bitcast<f32>(best.x ^ select(0u, 0xffffffffu, negative));
      } else if (stats.w != 0u) {
        
        if (l == 0u) {
          var left = rank - stats.y;
          for (var k = 0u; k < GRID_CELLS; k++) {
            let v = gv[k];
            if (v != 0.0) { continue; }
            if (left == 0u) { gzero = bitcast<u32>(v); break; }
            left--;
          }
        }
        whole = bitcast<f32>(workgroupUniformLoad(&gzero));
      }
    }
    for (var i = 0u; i < 6u; i++) {
      let k = l + i * 256u;
      if (k < GRID_CELLS && (valid & (1u << i)) == 0u) { gv[k] = whole; }
    }
  }
  workgroupBarrier();
  for (var k = l; k < GRID_CELLS; k += 256u) {
    let x = i32(k % CW);
    let y = i32(k / CW);
    var nine: array<f32, 9>;
    for (var dy = -1; dy <= 1; dy++) {
      for (var dx = -1; dx <= 1; dx++) {
        nine[(dy + 1) * 3 + dx + 1] = gv[u32(clamp(y + dy, 0, i32(CH) - 1)) * CW + u32(clamp(x + dx, 0, i32(CW) - 1))];
      }
    }
    var mid = 0.0;
    for (var a = 0u; a < 9u; a++) {
      var rank = 0u;
      for (var b = 0u; b < 9u; b++) {
        if (nine[b] < nine[a] || (nine[b] == nine[a] && b < a)) { rank++; }
      }
      if (rank == 4u) { mid = nine[a]; }
    }
    hgrid[u.grid + ch * GRID_CELLS + k] = mid;
  }
  if (l == 0u) {
    let at = u.p1 + 8u + 4u * (u.side + w.y);
    atomicAdd(&hres[at + w.x], atomicLoad(&gsum));
    atomicAdd(&hres[at + 3u], 1u);
  }
}



@compute @workgroup_size(16, 16)
fn holdsPair(@builtin(global_invocation_id) g: vec3u) {
  let y = g.y + u.y0;
  if (g.x >= W || y >= H || g.y >= u.rows) { return; }
  if (g.x == 0u && g.y == 0u) { atomicAdd(&hres[u.p1 + 4u + u.side], u.rows); }
  let i = y * W + g.x;
  let tag = abs(diff[i].w);
  var told = tag == f32(u.slot + 1u);
  if (!told && tag != f32(u.slot)) { return; }
  
  
  var first = 0u;
  if (u.side == 1u) {
    first = (masks[i] >> 8u) & 255u;
    if ((first & TOLD_RAN) != 0u && ((first & TOLD) == 0u || (first & 2u) != 0u)) { told = false; }
  }
  if (told && u.p0 > 0u) {
    let x = i32(g.x);
    let a = texA(x, i32(y));
    for (var k = 0u; k < u.p0; k++) {
      if (!(rough(placeOf(u.mv + 32u * k, x, i32(y), 0, 0), a) > u.thr)) { told = false; break; }
    }
  }
  var word = TOLD_RAN;
  if (told) { word |= TOLD | pairMask(g, y, false); }
  masks[i] = (first | (word << (8u * u.side))) << 8u;
}



var<workgroup> keptWords: array<atomic<u32>, 16>;

@compute @workgroup_size(256)
fn holdsBits(@builtin(local_invocation_index) l: u32, @builtin(workgroup_id) w: vec3u) {
  if (l == 0u) { atomicStore(&hcount, 0u); }
  if (l < 16u) { atomicStore(&keptWords[l], 0u); }
  workgroupBarrier();
  let y0 = w.y * 16u;
  let b = l & 31u;
  let x = w.x * 32u + b;
  for (var row = l >> 5u; row < 16u; row += 8u) {
    let y = y0 + row;
    if (y >= u.rows) { continue; }
    let i = (u.y0 + y) * W + x;
    var both = TOLD;
    var either = 0u;
    let pair = masks[i] >> 8u;
    for (var s = 0u; s < 2u; s++) {
      if (((u.side >> s) & 1u) != 0u) {
        let m = pair >> (8u * s);
        if ((m & TOLD_RAN) == 0u) { atomicAdd(&hcount, 1u); }
        both &= m;
        either |= m;
      }
    }
    masks[i] = SENT;
    if ((either & 3u) == 1u && both != 0u) { atomicOr(&keptWords[row], 1u << b); }
  }
  workgroupBarrier();
  if (l < 16u && y0 + l < u.rows) {
    hold[HOLDS + (u.y0 + y0 + l) * (W / 32u) + w.x] = atomicLoad(&keptWords[l]);
  }
  if (l == 0u) {
    let c = atomicLoad(&hcount);
    if (c != 0u) { atomicAdd(&hres[u.p1 + 7u], c); }
    if (w.x == 0u && w.y == 0u) {
      atomicAdd(&hres[u.p1 + 6u], u.rows);
      hold[TAG] = u.at;
    }
  }
}
`,Fo=.03,Io=({pixels:e,lasting:t})=>e>2e3||t>256,Lo=e=>{let t=Math.min(8,e.frames-1),n=-1/0;for(let r=0;r+t<e.frames;r++)n=Math.max(n,Er(Jr(Sr(e,r+t),Yr(Sr(e,r))),e.size));return(n===-1/0?n:Math.sqrt(n))/t},Ro=(e,t)=>{if(t<=0)return 0;let n=e.slice(0,t),r=t>>1;for(let e=0;e<t;e++)if(Number.isNaN(n[e])||Object.is(n[e],-0))return n.sort(),t&1?n[r]:.5*(n[r-1]+n[r]);let i=zo(n,r);if(t&1)return i;let a=n[0];for(let e=1;e<r;e++)a=Math.max(a,n[e]);return .5*(a+i)},zo=(e,t)=>{let n=0,r=e.length-1;for(;n<r;){let i=n+r>>1,a=e[n],o=e[i],s=e[r],c=a<o?o<s?o:a<s?s:a:a<s?a:o<s?s:o,l=n,u=r;for(;l<=u;){for(;e[l]<c;)l++;for(;e[u]>c;)u--;if(l<=u){let t=e[l];e[l]=e[u],e[u]=t,l++,u--}}if(t<=u)r=u;else if(t>=l)n=l;else return e[t]}return e[t]},Bo=24/255,Vo=3888,Ho=(e,t,n)=>Jr(e(n),Yr(e(t))),Uo=e=>{let t=Ir(e),n=[],r=Math.min(Math.max(4,Math.ceil(e.frames/30)),e.frames-1),i=Math.min(t.at(-1)[0]+r,e.frames-1),a=(t,n)=>Er(Ho(t=>Sr(e,t),t,n),e.size)>=2.5**2;for(let e=r,t=0;e<=i;e++){if(e<i&&(e<t+r||!a(t,e)))continue;let o=e-r;for(;o>=0&&!a(o,e);)o--;o<0||(n.push([o,e]),t=e)}if(e.model===`translation`)return n;let o=(e,n)=>t.filter(([t])=>t>e&&t<=n).length;return n.map(([e,t],r)=>{for(;r>0&&o(e,t)<4;)e=n[--r][0];return[e,t]})},Wo=(e,t)=>e&&t&&t[0]<e[1]+4,Go=e=>e.reduce((t,n,r)=>{let i=e[r+1];return i&&(i[1]-n[0]>=12||!Wo(e[r-1],n)||!Wo(i,e[r+2]))?t|1<<r:t},0),Ko=e=>[2,3,4].map(t=>e.reduce((n,r,i)=>{let a=e[i+t-1];return a&&a[1]-r[0]>=(Wo(e[i-1],r)&&Wo(a,e[i+t])?16:12)?n|1<<i:n},0)),qo=[Zt,Co,No].join(`
`);qo+``+Mo,[qo,_o,Po].join(`
`),Math.ceil(x*S/7);var Jo=e=>{let t=x/16,n=Math.ceil(S/16),r=/* @__PURE__ */ new Uint32Array(256);for(let i=0;i<n;i++)for(let a=0;a<t;a++){let o=i*t+a;if(e[o>>5]>>>(o&31)&1)for(let e=Math.max(0,i-1);e<=Math.min(n-1,i+1);e++)for(let n=Math.max(0,a-1);n<=Math.min(t-1,a+1);n++)r[e*t+n>>5]|=1<<(e*t+n&31)}return r},Yo=4*(x+S),Xo=1024,Zo=Xo*8*6,Qo,$o=e=>ri(e,ni),es=()=>{if(Qo)return Qo;let e=new Float32Array(Zo),t=.25/Xo;for(let n=0;n<Xo;n++){let r=(n+.5)/Xo,i=$o(r-2*t),a=$o(r-t),o=$o(r),s=$o(r+t),c=$o(r+2*t);for(let r=0;r<8;r++){let l=6*(8*n+r),u=o[r],d=s[r]-a[r],f=c[r]-i[r],p=(8*d-f)/(12*t);e[l]=u,e[l+1]=u-e[l],e[l+2]=p,e[l+3]=p-e[l+2],e[l+4]=(16*(s[r]+a[r])-30*u-i[r]-c[r])/(24*t*t),e[l+5]=(f-2*d)/(12*t*t*t)}}return Qo=e,e},ts=e=>te(e)?25:32,ns=76,rs=44+Do*ns,is=rs+Eo*44,as=is+152,os=as+256,ss=({width:e,height:t})=>{let n=e+t;return{POSITIONS:n,POSITION_WORDS:(Eo+Do+3)*n}},cs=412,ls=(e,t,n,r,i,a,o,s=0)=>{let c=!i.translation;if(e[r]=+!!c,e[r+1]=+!!i.y.whole,e[r+2]=+!!i.x.whole,e[r+3]=+!!a,n[r+4]=i.y.base,n[r+5]=i.x.base,a?n.set(a,r+6):o&&(n.set(o,r+6),e[r+10]=1),e[r+11]=s,c)for(let e=0;e<8;e++)t[r+12+e]=i.r[e]-+(e===0||e===4)-i.e[e];else t.set(i.y.w,r+12);t.set(i.x.w,r+20),t.set(i.e,r+28)},us=[`prepare`,`rows`,`columns`,`zoom`,`clearTally`,`clearRefused`,`need`,`judge`,`fill`,`borderA`,`borderB`,`compare`,`label`,`keep`],ds=us.filter(e=>e!==`clearRefused`),fs=[...us,`codes`,`repeated`,`u16s`,`u16s:repeat`],ps=jt(async(e,t,n)=>{let r=t!==`tab`,i=n.width===K.width&&n.height===K.height?{}:{W:n.width,H:n.height};(t===`i420`||t===`display`)&&(i.PACKED_420=1);let a=e.createBindGroupLayout({entries:[{binding:0,visibility:4,texture:{sampleType:`uint`,viewDimension:`2d-array`}},{binding:1,visibility:4,buffer:{type:`read-only-storage`}},{binding:2,visibility:4,buffer:{type:`uniform`}},{binding:3,visibility:4,buffer:{type:`read-only-storage`}},...[5,6,7,8,9,10].map(e=>({binding:e,visibility:4,buffer:{type:`storage`}}))]}),o=await Et(e,`render.wgsl`,Oo),s=e.createPipelineLayout({bindGroupLayouts:[a]});return{layout:a,pipes:await Nt(t===`display`?ds:fs,t=>{let[n,a]=t.split(`:`);return kt(e,{label:t,layout:s,compute:{module:o,entryPoint:n,constants:{REFERENCE:+!!r,...i,...a&&{REPEAT:1}}}})})}}),ms=async(e,t,n)=>{let{inStore:r,forget:i,putCells:a,prepare:o,outputDirect:s,destroy:c,sides:l}=await hs(e,`display`,B(),2,t,n);return{inStore:r,forget:i,putCells:a,prepare:o,outputDirect:s,destroy:c,prepared:l.P}},hs=async(e,t,n,r,i,a)=>{let o=t===`display`?`i420`:t,{device:s}=e,{width:c,height:l}=i,{POSITIONS:u,POSITION_WORDS:d}=ss(i),f=[l,c],p=Math.ceil(8*Math.max(c,l)/256),m=o!==`tab`;if(!Number.isInteger(r)||r<1)throw Error(`render: ${r} plan slots`);let h=m?n:R;if(h?.length!==(m?65536:256))throw Error(`render: the table of values has the wrong length`);let{layout:g,pipes:_}=await ps(s,t,i);a?.();let v=m?8:4,y=ts(i),{width:b,height:x}=o===`i420`?ee(i):i,S=s.createTexture({size:[b,x,y],format:o===`i420`?`rg32uint`:m?`rgba16uint`:`rgba8uint`,usage:6|(o===`i420`?8:0)}),C=S.createView({dimension:`2d-array`}),w=new Int32Array(y).fill(-1),T=(e,t=140)=>s.createBuffer({size:Math.max(16,Math.ceil(e/16)*16),usage:t}),E=es(),D=V(h),O=T(h.byteLength+E.byteLength);s.queue.writeBuffer(O,0,h),s.queue.writeBuffer(O,h.byteLength,E);let k=T(80,72),A=()=>T(c*l*16),j=A(),M=A(),N=A(),P=o===`i420`?M:A(),F=A(),I=Array.from({length:6},()=>T(16)),L=Array.from({length:r},()=>({plan:T((os+d)*4),job:0,groups:/* @__PURE__ */ new Map})),z=T(cs*4),B=new Float32Array(d),H=/* @__PURE__ */ new ArrayBuffer(os*4),U=new Uint32Array(H),W=new Float32Array(H),K=new Int32Array(H),q=0,J=0,Y=[O,k,j,M,N,...P===M?[]:[P],F,z,...I,...L.map(e=>e.plan)],X=b*x*y*v+Y.reduce((e,t)=>e+t.size,0),Z=!1,te=()=>{if(Z)throw Error(`render: the engine was destroyed`)},ne=e=>{te();let t=/* @__PURE__ */ new Float32Array(20);if(e&&!m){let{m:n,o:r}=G(e);t.set([...n[0],0,...n[1],0,...n[2],0,...r,0])}t.set([Ba,Va,0,D],16),s.queue.writeBuffer(k,0,t)};ne(void 0);let re=(e,t)=>{te();let n=e%y;s.queue.writeTexture({texture:S,origin:[0,0,n]},t,{bytesPerRow:b*v,rowsPerImage:x},[b,x,1]),w[n]=e},ie=(e,t)=>{te();let n=e%y,r=s.createCommandEncoder(),i=Math.ceil(b*v/256)*256;w[n]=-1;let a=typeof t==`function`?t(r):t;r.copyBufferToTexture({buffer:a,bytesPerRow:i,rowsPerImage:x},{texture:S,origin:[0,0,n]},[b,x,1]),s.queue.submit([r.finish()]),w[n]=e},ae=[],oe=(e,t)=>{if(te(),o!==`i420`)throw Error(`render: packed cells require I420 history`);let n=e%y,r=ae[n]??=S.createView({dimension:`2d`,baseArrayLayer:n,arrayLayerCount:1});w[n]=-1,t(r),w[n]=e},se=()=>w.fill(-1),ce=e=>{let t=e%y;if(w[t]!==e)throw Error(`render: frame ${e} is not in the store (layer ${t} holds ${w[t]})`);return t},le=e=>e.lead.translation&&e.lead.x.whole&&e.lead.y.whole&&e.lead.x.base===0&&e.lead.y.base===0,ue=e=>o===`i420`&&!e.kept&&e.lead.translation&&!le(e)?e.lead.x.whole?4:2:0,de=e=>le(e)||ue(e)!==0&&(e.lead.x.whole||e.lead.y.whole)?j:N,fe=(e,t,n=0,i=0,a=0,o=!1,l=t?.kept,d=0)=>{te();let p=L[q];if(q=(q+1)%r,p.job=++J,t&&(t.candidates.length+(t.borderHistory?.length??0)>Do||t.readings.length>Eo))throw Error(`render: too many candidates or readings`);let m=l?os:t?o?44:rs+t.readings.length*44:4;if(U.fill(0,0,m),W[1]=n,W[2]=za,U[3]=ce(i+e),l?.beside.forEach((t,n)=>{let r=is+n*ns;U[r]=ce(i+t.m),K[r+1]=t.m-e,t.move&&ls(U,W,K,r+4,t.move),ls(U,W,K,r+4+36,t.judge)}),l&&U.set(l.zone,as),t){if(t.borderHistory)for(let{m:e}of t.borderHistory)ce(i+e);if(U[6]=ue(t)|d,U[4]=t.candidates.length,U[5]=t.readings.length,ls(U,W,K,8,t.lead,t.rect,t.inner,t.own|(t.measureEdge?16:0)|a),o)return s.queue.writeBuffer(p.plan,0,H,0,m*4),{plan:p.plan,slot:p,job:p.job};let e=/* @__PURE__ */ new Map,n=0,r=(t,{positions:r,positionMatrix:i})=>{if(!r&&!i)return;U[t]=1;let a=r&&e.get(r);U[t+1]=a??n,a===void 0&&(r?(B.set(r.xs,n),B.set(r.ys,n+c),e.set(r,n)):Za(i,f,B.subarray(n)),n+=u)};t.candidates.forEach((e,n)=>{let a=44+n*ns;U[a]=ce(i+e.m),K[a+1]=e.m-t.n,r(a+2,e),ls(U,W,K,a+4,e.move,e.rect),ls(U,W,K,a+4+36,e.judge,e.reach)}),t.readings.forEach((e,n)=>{let a=rs+n*44;U[a]=ce(i+e.frame),U[a+1]=e.kind===`own`?0:e.kind===`stands`?1:2,U[a+2]=+(e.frame===t.n&&e.track===t.leadTrack),r(a+3,e),ls(U,W,K,a+8,e.move)}),(t.sides||t.sideMatrix)&&(U[6]|=1,U[7]=n,t.sides?(B.set(t.sides.x,n),B.set(t.sides.y,n+3*c)):$a(t.sideMatrix,f,B.subarray(n)),n+=3*u),n&&s.queue.writeBuffer(p.plan,os*4,B,0,n)}return s.queue.writeBuffer(p.plan,0,H,0,m*4),{plan:p.plan,slot:p,job:p.job}},pe=e=>{if(te(),e.slot.job!==e.job)throw Error(`render: more than ${r} jobs written before this one was encoded: its plan slot holds a later one's`)},me=(e,t)=>s.createBindGroup({layout:g,entries:[{binding:0,resource:C},{binding:1,resource:{buffer:O}},{binding:2,resource:{buffer:k}},{binding:3,resource:{buffer:e.plan}},...[t.src,t.dst,t.moved,t.v,t.n,t.out].map((e,t)=>({binding:5+t,resource:{buffer:e??I[t]}}))]}),he=e=>(t,n)=>{let r=e.slot.groups.get(t);return(!r||r.src!==n.src)&&(r={src:n.src,bind:me(e,n)},e.slot.groups.set(t,r)),r.bind},ge=(e,t,n,r)=>{e.setPipeline(_[t]),e.setBindGroup(0,n),e.dispatchWorkgroups(...r)},_e=[Math.ceil(c/16),Math.ceil(l/16)],ve=(e,t=0,n,r=!1)=>{let i=fe(e,void 0,0,t,0,!1,n),a=he(i),o=!r&&a(`prepare`,{dst:j}),s=a(`clear`,{out:z}),c=n?a(`marks`,{src:j,dst:M,out:z}):void 0;return e=>{if(pe(i),o&&ge(e,`prepare`,o,_e),ge(e,`clearTally`,s,[Math.ceil(cs/256)]),c)for(let t of[`compare`,`label`])ge(e,t,c,_e)}},ye=(e,t,n,r=0)=>xe(e,t,n,r).job,be=(e,t=!1)=>{if(!e.candidates.length&&!t)return 0;let n=e.projectedSides??15,r=e.sideMatrix;if(r&&e.rect&&!e.sides&&r[8]&&Number.isFinite(r[8])){let e=Ka(r,0),t=Ka(r,c-1),i=qa(r,0),a=qa(r,l-1);Number.isFinite(e)&&Number.isFinite(t)&&Number.isFinite(i)&&Number.isFinite(a)&&(n=Number(Math.min(e,t)<0)|Number(Math.max(e,t)>c-1)<<1|Number(Math.min(i,a)<0)<<2|Number(Math.max(i,a)>l-1)<<3)}return n&~e.own},xe=(e,n,r,i=0,a,o)=>{let s=r!==`gate`&&r!==`display`,u=0;if(a){let{at:e,counter:t}=a;if(!(e>0&&e<262144&&e%4==0&&Number.isInteger(t)&&t>=0&&t<2048))throw Error(`render: invalid reach addresses ${e}, ${t}`);u=e/4<<16|t<<5}let d=e.rect??e.inner,f=d?c*l-(d[1]-d[0])*(d[3]-d[2]):c*l;if(r===`gate`&&!f){for(let t of e.candidates)ce(i+t.m);for(let t of e.readings)ce(i+t.frame)}let m=t===`display`&&r===`display`,h=(r===`gate`||m)&&f?be(e):void 0,g=h===void 0?0:8|h<<4,_=m&&h===0&&!e.measureEdge&&!e.candidates.length&&e.rect&&e.sideMatrix&&!e.sides&&(!e.own||be(e,!0)===0)?{...e,own:e.own?15:0,sideMatrix:void 0}:e,v=fe(e.n,_,n,i,u,!s&&f===0,e.kept,g),y=he(v),b=[],x=de(e),S=r===`gate`&&e.lead.translation&&!e.lead.x.whole&&!e.lead.y.whole?o:void 0;if(x!==j&&!S&&(e.lead.translation?ue(e)||!s&&e.lead.x.whole&&e.lead.x.base===0?b.push([`rows`,y(`move`,{src:j,dst:N}),_e]):!s&&e.lead.y.whole&&e.lead.y.base===0?b.push([`columns`,y(`move`,{src:j,dst:N}),_e]):b.push([`rows`,y(`rows`,{src:j,dst:M}),_e],[`columns`,y(`columns`,{src:M,dst:N}),_e]):b.push([`zoom`,y(`move`,{src:j,dst:N}),_e])),f){let t=y(x===j?`stillBorder`:`border`,{src:a?.buffer,moved:x,v:P,n:F,out:z}),n=[Math.ceil(f/256)];if(h===void 0&&b.push([`clearRefused`,t,[1]]),h!==0){if(b.push([`need`,t,n]),h===void 0){let n=s?Do:e.candidates.length;n&&b.push([`judge`,t,[p,n*4]])}else{let n=0;for(let e=h;e;e&=e-1)n++;let r=h&3?Math.min(8,c)*l:0,i=h&12?Math.min(8,l)*c:0;b.push([`judge`,t,[Math.ceil(Math.max(r,i)/256),e.candidates.length,n]])}b.push([`fill`,t,n])}b.push([`borderA`,t,n]),r!==`gate`&&b.push([`borderB`,t,n])}return e.kept&&x!==j&&b.push([`keep`,y(`keep`,{src:j,moved:x,out:z}),_e]),s&&b.push([`codes`,me(v,{moved:x,v:P,n:F,out:r}),_e]),{job:[e=>{pe(v),S?.(e,v.plan);for(let[t,n,r]of b)ge(e,t,n,r)},1],plan:v.plan,current:()=>pe(v),moved:x,compute:!!S||b.length>0||ue(e)!==0}};return{put:re,putFromCard:ie,putCells:oe,inStore:w,forget:se,prepare:ve,output:ye,outputOn:xe,outputDirect:(e,t,n=0)=>{let r=xe(e,t,`display`,n);return{...r,job:r.compute?r.job:void 0,colour:k,sideN:F}},u16:(e,t,n=0)=>{let r=fe(e.n,e,0,n),i=de(e),a=me(r,{moved:i,v:P,n:F,out:t});return e=>{pe(r),ge(e,`u16s`,a,_e)}},repeated:(e,t,n=!1,r=0)=>{let i=fe(e,void 0,0,r),a=me(i,{src:j,out:t});return e=>{pe(i),ge(e,n?`u16s:repeat`:`repeated`,a,_e)}},setColour:ne,destroy:()=>{if(!Z){Z=!0;for(let e of Y)e.destroy();S.destroy()}},sides:{v:P,n:F,moved:N,tmp:M,P:j,tally:z,store:C,table:O,colour:k,unit16:D},movedOf:de,layerOf:ce,buffer:T,source:o,bytes:X,slots:r}},gs={bt709:0,bt601:1,"bt601-truncated":2,"bt709-srgb":3,"bt709-srgb-truncated":4},_s=(e,t,...n)=>{let r=e.beginRenderPass({colorAttachments:[{view:t,loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,1]}]});for(let[e,t]of n)r.setPipeline(e),r.setBindGroup(0,t),r.draw(3);r.end()},vs=jt(async(e,t)=>{let n=await Et(e,`smear.wgsl`,jo),r=(r,i)=>e.createRenderPipelineAsync({layout:`auto`,vertex:{module:n,entryPoint:`vertex`},fragment:{module:n,entryPoint:r,targets:[{format:t,writeMask:i}]},primitive:{topology:`triangle-list`}});return Promise.all([r(`smear`,15),r(`mark`,8)])}),ys=async e=>{let{device:t}=e,n=navigator.gpu.getPreferredCanvasFormat(),[r,i]=await vs(t,n);return(e,a)=>bs(t,e,a,n,r,i)},bs=(e,t,n,r,i,a)=>{let o=`${r}-srgb`,s=e.createTexture({size:[t.width,t.height],format:r,viewFormats:[o],usage:20}),c,l=()=>{s.destroy(),c?.destroy()};try{let r=c=e.createBuffer({size:6160,usage:72}),u=(t,n)=>[t,e.createBindGroup({layout:t.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:r}},...n.map(([e,t])=>({binding:e,resource:t}))]})],d=u(i,[[2,s.createView({format:o})],[3,e.createSampler({magFilter:`linear`,minFilter:`linear`})]]),f=u(a,[[4,{buffer:n}]]),p=/* @__PURE__ */ new Float32Array(1540),m=new Uint32Array(p.buffer,0,4);return{picture:s.createView(),marks:f,encode:(n,i,{steps:a,weights:o,stands:s,margin:c})=>{m.set([a.length,t.width,s,c]);for(let e=0;e<a.length;e++){let t=a[e],n=4+12*e;p[n]=t[0],p[n+1]=t[1],p[n+2]=t[2],p[n+3]=o[e],p[n+4]=t[3],p[n+5]=t[4],p[n+6]=t[5],p[n+7]=0,p[n+8]=t[6],p[n+9]=t[7],p[n+10]=t[8],p[n+11]=0}e.queue.writeBuffer(r,0,p,0,4+12*a.length),_s(n,i,d)},destroy:l}}catch(e){throw l(),e}},xs=async(e,t,n,r,i=K,a)=>{let{device:o}=e,s=t.getContext(`webgpu`),c=navigator.gpu.getPreferredCanvasFormat(),l=()=>s.configure({device:o,format:c,colorSpace:n,alphaMode:`opaque`}),u=await Et(o,`draw.wgsl`,r?Ao(i):ko),d=await o.createRenderPipelineAsync({layout:`auto`,vertex:{module:u,entryPoint:`vertex`},fragment:{module:u,entryPoint:r?`live`:`fragment`,targets:[{format:c}]},primitive:{topology:`triangle-list`}});a?.();let f=d.getBindGroupLayout(0);l();let p;try{p=o.createBuffer({size:32,usage:72})}catch(e){throw s.unconfigure(),e}let m=e=>o.createBindGroup({layout:f,entries:[{binding:1,resource:{buffer:p}},...e.map(([e,t])=>({binding:e,resource:{buffer:t}}))]}),h;return{encode:(e,t,n,r,a,c)=>{if(s.getConfiguration?.()===null&&l(),!h||h[2]!==n||h[3]!==r||h[4]!==gs[a]){let e=new Uint32Array([i.width,i.height,n,r,gs[a]]);o.queue.writeBuffer(p,0,e),h=e}let u=s.getCurrentTexture().createView();_s(e,c?.by.picture??u,[d,t],...c?.stands?[c.by.marks]:[]),c?.by.encode(e,u,c)},bind:m,format:c,destroy:()=>{p.destroy(),s.unconfigure()}}},Ss=async(e,t,n=K,r)=>{let i=await xs(e,t,`srgb`,!0,n,r),a=/* @__PURE__ */ new WeakMap;return{encode:(e,t,n=`bt709`,r)=>{t.current();let o=a.get(t.plan);o||(o=/* @__PURE__ */ new Map,a.set(t.plan,o));let s=o.get(t.moved);s||(s=i.bind([[0,t.moved],[2,t.colour],[3,t.plan],[4,t.sideN]]),o.set(t.moved,s)),i.encode(e,s,0,0,n,r)},format:i.format,destroy:i.destroy}},Cs=40,ws=x+S;Cs+ws,Cs+x+S,x*S+x*S/32+64+ws+4+ws,32+Yo,2*Vo;var Ts=Math.ceil(Math.max(x,S)/64);100*Ts,[0,1,2,3].map(e=>{let t=e<2?S:x;return Array.from({length:Math.ceil(t/64)},(e,n)=>Math.min(n*64,t-64))});var Es=e=>{let t=Jt[String(e)];if(!t)throw RangeError(`no blur of sigma ${e} is baked (tools/bake.ts SIGMAS)`);let n=new Float32Array(t),r=y(n[0]+2*n.subarray(1).reduce((e,t)=>e+t,0));return n.map(e=>e/r)},Ds=4*Ts,Os=[.7,1.5,3].map(Es);Float32Array.from({length:40},(e,t)=>Os[t%4]?.[t>>2]??0);var ks={bad:0,ghost:1,apart:2,stuck:3,torn:4,carried:5,bare:6};1<<ks.bad|1<<ks.ghost|1<<ks.stuck|1<<ks.torn|1<<ks.carried|1<<ks.bare;var As=e=>2048+e*16;(e=>As(16)+e*13)(32),24576*Ds,3*di;var js=e=>{if(e.length<2)return e[0];let t=e.slice();if(e.length>16||e.includes(NaN))t.sort((e,t)=>e-t);else for(let e=1;e<t.length;e++){let n=t[e],r=e;for(;r&&t[r-1]>n;)t[r]=t[r-1],r--;t[r]=n}return t[t.length>>1]},Ms=(e,t=!1)=>{let n=e.seen??[e.ms];if(Fs(`masks`,e.rows,js(n),1080)+.066<=1)return!0;if(!t)return!1;if(!e.told)return!(n.length>1&&Math.min(...n)>1);let r=Ps(`masks`,e.rows),i=0;for(let[t,n]of e.told)if(t===e.rows||r<=2.25*t){if(!(n>1))return!0;i++}return i<2},Ns=[`follows`,`heldRows`,`heldColumns`,`masks`,`stuck`,`rows`,`windows`,`patches`,`detail`,`warpRows`,`holdsLight`,`holdsShift`,`pairBits`,`holdsBits`],Ps=(e,t)=>Ns.includes(e.split(` `)[0])?16*Math.ceil(t/16):t,Fs=(e,t,n,r)=>t===r?n:Is(t,n,Ps(e,r)),Is=(e,t,n)=>(t+Rt)*n/e-Rt;$i.CHAIN,(e=>{let t=[],n=e.length,r=e[0].length,i=e.map(e=>[...e]);for(let e=0;e<r;e++){let a=0;for(let t=e;t<n;t++)a+=i[t][e]*i[t][e];if(a=Math.sqrt(a),a===0)continue;let o=i[e][e]>0?-a:a,s=Array.from({length:n},(t,n)=>n<e?0:i[n][e]);s[e]=s[e]-o;let c=s.reduce((e,t)=>e+t*t,0);if(c!==0){for(let t=e;t<r;t++){let r=0;for(let a=e;a<n;a++)r+=s[a]*i[a][t];for(let a=e;a<n;a++)i[a][t]=i[a][t]-2*r/c*s[a]}t.push({k:e,v:s,vv:c})}}return e=>{for(let{k:r,v:i,vv:a}of t){let t=0;for(let a=r;a<n;a++)t+=i[a]*e[a];let o=2*t/a;for(let t=r;t<n;t++)e[t]=e[t]-o*i[t]}let a=Array.from({length:r},()=>0);for(let t=r-1;t>=0;t--){let n=e[t];for(let e=t+1;e<r;e++)n-=i[t][e]*a[e];a[t]=n/i[t][t]}return a}})([[0,0],[1919,0],[0,1079],[1919,1079]].flatMap(([e,t])=>[[e,-t,1,0],[t,e,0,1]]));var Ls=`









struct Params { four: f32, tau: f32, tau2: f32, inv: f32, zero: f32, slot: u32, p0: u32, p1: u32 }

const PW: u32 = 960u;
const CELL: u32 = 4u;

@group(0) @binding(0) var<storage, read> a: array<u32>;
@group(0) @binding(1) var<storage, read> b: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var<storage, read> xs: array<f32>;            
@group(0) @binding(4) var<storage, read_write> counts: array<atomic<u32>>;
@group(0) @binding(5) var<storage, read_write> failures: array<atomic<u32>>;
@group(0) @binding(6) var<storage, read_write> r0: array<f32>;

var<workgroup> found: atomic<u32>;

fn residual(g: vec3u) -> f32 {
  let x = 2u * g.x;
  let y = 2u * g.y;
  return outside(lumaA(x, y, params.zero), xs[x], xs[W + y], params.zero);
}

@compute @workgroup_size(64, 4)
fn residuals(@builtin(global_invocation_id) g: vec3u) {
  r0[g.y * PW + g.x] = residual(g);
}

@compute @workgroup_size(64, 4)
fn reading(@builtin(global_invocation_id) g: vec3u, @builtin(local_invocation_index) li: u32) {
  if (li == 0u) { atomicStore(&found, 0u); }
  let r = residual(g);
  workgroupBarrier();
  if (r > params.four) { atomicAdd(&found, 1u); }
  workgroupBarrier();
  if (li == 0u) {
    let n = atomicLoad(&found);
    if (n > 0u) { atomicAdd(&counts[params.slot], n); }
  }
}



var<workgroup> terms: array<f32, 256>;
var<workgroup> misses: array<u32, 256>;
var<workgroup> over: atomic<u32>;

fn countCells(r: f32, li: u32) -> f32 {
  if (li == 0u) {
    atomicStore(&found, 0u);
    atomicStore(&over, 0u);
  }
  let z = params.zero;
  let q = pmul(r, params.inv, z);
  terms[li] = divCR(pmul(r, r, z), padd(1.0, pmul(q, q, z), z), z);
  misses[li] = u32(r > params.tau);
  workgroupBarrier();
  var energy = z;
  if (li < 16u) {
    var sum = z;
    var failed = 0u;
    for (var dy = 0u; dy < CELL; dy++) {
      for (var dx = 0u; dx < CELL; dx++) {
        let i = dy * 64u + li * CELL + dx;
        sum = padd(sum, terms[i], z);
        failed += misses[i];
      }
    }
    energy = padd(sum, params.tau2, z);
    let n = select(failed, CELL * CELL, energy > pmul(2.0, params.tau2, z));
    if (n > 0u) { atomicAdd(&found, n); }
    if (failed > 0u) { atomicAdd(&over, failed); }
  }
  workgroupBarrier();
  if (li == 0u) {
    let n = atomicLoad(&found);
    let failed = atomicLoad(&over);
    if (n > 0u) { atomicAdd(&counts[params.slot], n); }
    if (failed > 0u) { atomicAdd(&failures[params.slot], failed); }
  }
  return energy;
}

@compute @workgroup_size(64, 4)
fn bound(@builtin(global_invocation_id) g: vec3u, @builtin(local_invocation_index) li: u32) {
  countCells(residual(g), li);
}
`,Rs=`





fn lumaA(x: u32, y: u32, z: f32) -> f32 {
  let i = y * W + x;
  return lumaP(a[wordAt(i)], i, z);
}
fn lumaB(x: u32, y: u32, z: f32) -> f32 {
  let i = y * W + x;
  return lumaP(b[wordAt(i)], i, z);
}



fn neighbours(first: u32, second: u32, end: u32) -> vec4u {
  let low = max(first, 1u) - 1u;
  return vec4u(low, first, second, select(min(second + 1u, end - 1u), low, first == second));
}

fn rowRanges(x: vec4u, y: u32, z: f32) -> vec4f {
  let left = lumaB(x.x, y, z);
  let u = lumaB(x.y, y, z);
  let v = lumaB(x.z, y, z);
  let right = lumaB(x.w, y, z);
  let edges = vec2f(left, right);
  return vec4f(min(edges, vec2f(min(u, v))), max(edges, vec2f(max(u, v))));
}



fn outside(a: f32, ix: f32, iy: f32, zero: f32) -> f32 {
  let b = biP(ix, iy, zero);
  let x = neighbours(b.x0, b.x1, W);
  let y = neighbours(b.y0, b.y1, H);
  let n = rowRanges(x, y.x, zero);
  let a0 = rowRanges(x, y.y, zero);
  let a1 = rowRanges(x, y.z, zero);
  let s = rowRanges(x, y.w, zero);
  let low = min(a0.xy, a1.xy);
  let high = max(a0.zw, a1.zw);
  let lows = min(vec4f(low, low), vec4f(n.xy, s.xy));
  let highs = max(vec4f(high, high), vec4f(n.zw, s.zw));
  let lo = mix4P(b, lows.x, lows.y, lows.z, lows.w, zero);
  let hi = mix4P(b, highs.x, highs.y, highs.z, highs.w, zero);
  return padd(max(padd(lo, -a, zero), 0.0), max(padd(a, -hi, zero), 0.0), zero);
}
`;[Zt,ia,`










struct Call {
  w: u32, h: u32, model: u32, every: u32,      
  weighted: u32, jobs: u32, blocks: u32, p0: u32,   
  s: f32, cx: f32, cy: f32, invS: f32,
  zero: f32, damp: f32, tiny: f32, p1: f32,
}
struct Iter { inv: f32, it: u32, first: u32, p1: u32 }   
struct Job { six0: vec4f, six1: vec4f }   

@group(0) @binding(0) var<uniform> call: Call;
@group(0) @binding(1) var<uniform> iter: Iter;
@group(0) @binding(2) var<storage, read> la: array<f32>;      
@group(0) @binding(3) var<storage, read> lb: array<f32>;      
@group(0) @binding(4) var<storage, read> points: array<u32>;  
@group(0) @binding(5) var<storage, read> mask: array<u32>;    
@group(0) @binding(6) var<storage, read_write> jobs: array<Job>;
@group(0) @binding(7) var<storage, read_write> partial: array<f32>;  
@group(0) @binding(8) var<storage, read> header: array<u32>;        


fn current(j: u32) -> Job {
  var job = jobs[j];
  if (iter.it == 0u) { job.six1.z = 0.0; }
  return job;
}





fn cubicFar(x: f32, z: f32) -> f32 {
  return padd(pmul(padd(pmul(padd(pmul(-0.75, x, z), 3.75, z), x, z), -6.0, z), x, z), 3.0, z);
}
fn cubicNear(x: f32, z: f32) -> f32 {
  return padd(pmul(pmul(padd(pmul(1.25, x, z), -2.25, z), x, z), x, z), 1.0, z);
}
fn weights(t: f32, z: f32) -> vec4f {
  return vec4f(cubicFar(padd(t, 1.0, z), z), cubicNear(t, z), cubicNear(padd(1.0, -t, z), z), cubicFar(padd(2.0, -t, z), z));
}

fn line(taps: vec4f, w: vec4f, z: f32) -> f32 {
  let q = pin4(taps * w, z);
  return padd(padd(padd(q.x, q.y, z), q.z, z), q.w, z);
}





fn bicubic(sx: f32, sy: f32) -> vec3f {
  let z = call.zero;
  let x0 = floor(sx);
  let y0 = floor(sy);
  let wx = weights(padd(sx, -x0, z), z);
  let wy = weights(padd(sy, -y0, z), z);
  let last = vec2i(i32(call.w), i32(call.h)) - 1;
  let xs = i32(x0) + vec4i(-1, 0, 1, 2);
  let ys = i32(y0) + vec4i(-1, 0, 1, 2);
  let x = vec4u(clamp(xs, vec4i(0), vec4i(last.x)));
  let y = vec4u(clamp(ys, vec4i(0), vec4i(last.y))) * call.w;
  
  let beside = vec2u(clamp(xs.xw + vec2i(-1, 1), vec2i(0), vec2i(last.x)));
  let around = vec2u(clamp(ys.xw + vec2i(-1, 1), vec2i(0), vec2i(last.y))) * call.w;
  let above = vec4f(lb[around.x + x.x], lb[around.x + x.y], lb[around.x + x.z], lb[around.x + x.w]);
  let r0 = vec4f(lb[y.x + x.x], lb[y.x + x.y], lb[y.x + x.z], lb[y.x + x.w]);
  let r1 = vec4f(lb[y.y + x.x], lb[y.y + x.y], lb[y.y + x.z], lb[y.y + x.w]);
  let r2 = vec4f(lb[y.z + x.x], lb[y.z + x.y], lb[y.z + x.z], lb[y.z + x.w]);
  let r3 = vec4f(lb[y.w + x.x], lb[y.w + x.y], lb[y.w + x.z], lb[y.w + x.w]);
  let below = vec4f(lb[around.y + x.x], lb[around.y + x.y], lb[around.y + x.z], lb[around.y + x.w]);
  let left = vec4f(lb[y.x + beside.x], lb[y.y + beside.x], lb[y.z + beside.x], lb[y.w + beside.x]);
  let right = vec4f(lb[y.x + beside.y], lb[y.y + beside.y], lb[y.z + beside.y], lb[y.w + beside.y]);
  
  let inX = (xs > vec4i(0)) & (xs < vec4i(last.x));
  let inY = (ys > vec4i(0)) & (ys < vec4i(last.y));
  let dx0 = across(vec4f(left.x, r0.xyz), vec4f(r0.yzw, right.x), inX, z);
  let dx1 = across(vec4f(left.y, r1.xyz), vec4f(r1.yzw, right.y), inX, z);
  let dx2 = across(vec4f(left.z, r2.xyz), vec4f(r2.yzw, right.z), inX, z);
  let dx3 = across(vec4f(left.w, r3.xyz), vec4f(r3.yzw, right.w), inX, z);
  let dy0 = across(above, r1, vec4<bool>(inY.x), z);
  let dy1 = across(r0, r2, vec4<bool>(inY.y), z);
  let dy2 = across(r1, r3, vec4<bool>(inY.z), z);
  let dy3 = across(r2, below, vec4<bool>(inY.w), z);
  return vec3f(
    line(vec4f(line(r0, wx, z), line(r1, wx, z), line(r2, wx, z), line(r3, wx, z)), wy, z),
    line(vec4f(line(dx0, wx, z), line(dx1, wx, z), line(dx2, wx, z), line(dx3, wx, z)), wy, z),
    line(vec4f(line(dy0, wx, z), line(dy1, wx, z), line(dy2, wx, z), line(dy3, wx, z)), wy, z));
}

fn across(a: vec4f, b: vec4f, inside: vec4<bool>, z: f32) -> vec4f {
  return select(vec4f(0.0), pin4(pin4(b - a, z) * 0.5, z), inside);
}


fn rowBits(p: u32, x: u32) -> u32 {
  let left = select(p - 1u, p, x == 0u);
  let right = select(p + 1u, p, x + 1u == call.w);
  return (1u << (mask[left] >> 28u)) | (1u << (mask[p] >> 28u)) | (1u << (mask[right] >> 28u));
}

fn nearby(p: u32) -> u32 {
  let x = p % call.w;
  let above = select(p - call.w, p, p < call.w);
  let below = select(p + call.w, p, p + call.w >= call.w * call.h);
  return (rowBits(above, x) | rowBits(p, x) | rowBits(below, x)) >> 1u;
}


fn pointAt(i: u32) -> u32 {
  if (call.weighted != 0u) { return mask[i] >> 13u; }
  return i * call.every;
}

fn placeOf(job: Job, p: u32, z: f32) -> vec2f {
  
  let row = select(p / 960u, p / 480u, call.w == 480u);
  let x = wholeP(p - row * call.w, z);
  let y = wholeP(row, z);
  let u = pmul(padd(x, -call.cx, z), call.invS, z);
  let v = pmul(padd(y, -call.cy, z), call.invS, z);
  return vec2f(padd(padd(pmul(job.six0.x, u, z), pmul(job.six0.y, v, z), z), job.six0.z, z),
    padd(padd(pmul(job.six0.w, u, z), pmul(job.six1.x, v, z), z), job.six1.y, z));
}
fn termOf(job: Job, i: u32, z: f32) -> vec4f {
  if (call.weighted != 0u && (((mask[i] & 0x1fffu) >> u32(job.six1.w)) & 1u) == 0u) { return LEFT_OUT; }
  let p = pointAt(i);
  let at = placeOf(job, p, z);
  let sx = padd(pmul(call.s, at.x, z), call.cx, z);
  let sy = padd(pmul(call.s, at.y, z), call.cy, z);
  let valid = sx >= 0.0 && sx <= wholeP(call.w - 1u, z) && sy >= 0.0 && sy <= wholeP(call.h - 1u, z);
  let b = bicubic(sx, sy);
  let r = padd(padd(b.x, job.six1.z, z), -la[p], z);
  let q = pmul(r, iter.inv, z);
  let g = padd(1.0, pmul(q, q, z), z);
  return vec4f(b.yz, divCR(select(0.0, 1.0, valid), pmul(g, g, z), z), r);
}

@compute @workgroup_size(128)
fn sums(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) li: u32) {
  let job = current(wg.y);
  let z = call.zero;
  let n = select(header[2], (call.w * call.h + call.every - 1u) / call.every, call.every > 0u);
  let first = (wg.x + iter.first) * BLOCK;
  let count = min(BLOCK, n - min(first, n));
  for (var k = li; k < count; k += LANES) { cells[slotOf(k)] = termOf(job, first + k, z); }
  workgroupBarrier();
  var mine: NormalSums;
  for (var k = li * PER; k < min(count, li * PER + PER); k++) {
    let t = cells[slotOf(k)];
    if (t.z < 0.0) { continue; }
    if (call.model == 1u) {
      let at = placeOf(job, pointAt(first + k), z);
      addSimilarity(&mine, t.x, t.y, at.x, at.y, t.z, t.w, z);
    } else {
      addTranslation(&mine, t.x, t.y, t.z, t.w, z);
    }
  }
  writeNormal(mine, li, (wg.y * call.blocks + wg.x + iter.first) * 20u, z);
}


fn diagonalAt(i: u32, m: u32) -> u32 { return i * (2u * m - i + 1u) / 2u; }

var<workgroup> totals: array<f32, 20>;
var<workgroup> hs: array<array<f32, 5>, 5>;
var<workgroup> scales: array<f32, 5>;
var<workgroup> rhs: array<f32, 5>;

@compute @workgroup_size(32)
fn solve(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) li: u32) {
  let j = wg.x;
  let z = call.zero;
  
  if (li < 20u) {
    var s = z;
    var b = 0u;
    while (b + 8u <= call.blocks) {
      let at = (j * call.blocks + b) * 20u + li;
      let value0 = partial[at];
      let value1 = partial[at + 20u];
      let value2 = partial[at + 40u];
      let value3 = partial[at + 60u];
      let value4 = partial[at + 80u];
      let value5 = partial[at + 100u];
      let value6 = partial[at + 120u];
      let value7 = partial[at + 140u];
      s = padd(s, value0, z);
      s = padd(s, value1, z);
      s = padd(s, value2, z);
      s = padd(s, value3, z);
      s = padd(s, value4, z);
      s = padd(s, value5, z);
      s = padd(s, value6, z);
      s = padd(s, value7, z);
      b += 8u;
    }
    for (; b < call.blocks; b++) { s = padd(s, partial[(j * call.blocks + b) * 20u + li], z); }
    totals[li] = s;
  }
  workgroupBarrier();
  let m = select(3u, 5u, call.model == 1u);
  if (li < m) {
    var mean = z;
    for (var a = 0u; a < m; a++) {
      mean = padd(mean, totals[diagonalAt(a, m)], z);
    }
    mean = divOdd(mean, m);
    let add = padd(pmul(call.damp, mean, z), call.tiny, z);
    let diag = padd(totals[diagonalAt(li, m)], add, z);
    hs[li][li] = diag;
    let scale = divCR(1.0, pinSqrt(diag, z), z);
    scales[li] = scale;
    rhs[li] = pmul(totals[15u + li], scale, z);
  }
  workgroupBarrier();
  
  let row = li / 5u;
  let col = li % 5u;
  if (row < m && col <= row) {
    let k = diagonalAt(col, m) + row - col;
    var value = totals[k];
    if (row == col) { value = hs[row][col]; }
    hs[row][col] = pmul(pmul(value, scales[row], z), scales[col], z);
  }
  workgroupBarrier();
  
  
  for (var c = 0u; c < m; c++) {
    var v = z;
    let a = li;
    if (a >= c && a < m) {
      if (c > 0u) { rhs[a] = padd(rhs[a], -pmul(hs[a][c - 1u], rhs[c - 1u], z), z); }
      v = hs[a][c];
      for (var e = 0u; e < c; e++) { v = padd(v, -pmul(hs[a][e], hs[c][e], z), z); }
      if (a == c) { hs[c][c] = pinSqrt(max(v, 1e-30), z); }
    }
    workgroupBarrier();
    if (a >= c && a < m) {
      let q = divCR(select(v, rhs[a], a == c), hs[c][c], z);
      if (a == c) { rhs[c] = q; } else { hs[a][c] = q; }
    }
    workgroupBarrier();
  }
  
  if (li != 0u) { return; }
  var step: array<f32, 5>;
  
  for (var ai = 0u; ai < 5u; ai++) {
    let a = 4u - ai;
    if (a >= m) { continue; }
    var v = rhs[a];
    for (var e = a + 1u; e < m; e++) { v = padd(v, -pmul(hs[e][a], step[e], z), z); }
    step[a] = divCR(v, hs[a][a], z);
  }
  
  
  let dx = -pmul(step[0], scales[0], z);
  let dy = -pmul(step[1], scales[1], z);
  let third = -pmul(step[2], scales[2], z);
  var job = current(j);
  let q0 = pmul(dx, call.invS, z);
  let q1 = pmul(dy, call.invS, z);
  if (call.model == 1u) {
    let rotation = -pmul(step[3], scales[3], z);
    let brightness = -pmul(step[4], scales[4], z);
    let e = padd(1.0, pmul(third, call.invS, z), z);
    let r = pmul(rotation, call.invS, z);
    let a = job.six0.x; let b = job.six0.y; let tx = job.six0.z; let c = job.six0.w; let dd = job.six1.x; let ty = job.six1.y;
    job.six0 = vec4f(padd(pmul(e, a, z), -pmul(r, c, z), z), padd(pmul(e, b, z), -pmul(r, dd, z), z),
      padd(padd(pmul(e, tx, z), -pmul(r, ty, z), z), q0, z), padd(pmul(r, a, z), pmul(e, c, z), z));
    job.six1 = vec4f(padd(pmul(r, b, z), pmul(e, dd, z), z), padd(padd(pmul(r, tx, z), pmul(e, ty, z), z), q1, z),
      padd(job.six1.z, brightness, z), job.six1.w);
  } else {
    job.six0.z = padd(job.six0.z, q0, z);
    job.six1.y = padd(job.six1.y, q1, z);
    job.six1.z = padd(job.six1.z, third, z);
  }
  jobs[j] = job;
}




struct Union { bits: u32, p0: u32, p1: u32, p2: u32 }
@group(0) @binding(9) var<uniform> unite: Union;
@group(0) @binding(10) var<storage, read_write> marks: array<u32>;    
@group(0) @binding(11) var<storage, read_write> rows: array<u32>;     
@group(0) @binding(12) var<storage, read_write> chosen: array<u32>;
@group(0) @binding(13) var<storage, read_write> head: array<u32>;     

const PACKED = 8u;
const SEGMENTS = 16u;

@compute @workgroup_size(16, 16)
fn clearUnion(@builtin(global_invocation_id) g: vec3u) {
  let w = call.w / PACKED;
  if (g.x < w && g.y < call.h) { marks[g.y * w + g.x] = 0u; }
}



fn member(x: u32, top: u32, middle: u32, bottom: u32) -> u32 {
  let above = 1u << (mask[top + x] >> 28u);
  let here = 1u << (mask[middle + x] >> 28u);
  let below = 1u << (mask[bottom + x] >> 28u);
  return min(1u, ((above | here | below) >> 1u) & unite.bits);
}

@compute @workgroup_size(16, 16)
fn uniteJobs(@builtin(global_invocation_id) g: vec3u) {
  let w = call.w / PACKED;
  if (g.x >= w || g.y >= call.h) { return; }
  let x = g.x * PACKED;
  let top = (max(1u, g.y) - 1u) * call.w;
  let middle = g.y * call.w;
  let bottom = min(call.h - 1u, g.y + 1u) * call.w;
  let at = g.y * w + g.x;
  var bits = 0u;
  for (var i = 0u; i < PACKED; i++) { bits |= member(x + i, top, middle, bottom) << i; }
  
  let left = member(max(x, 1u) - 1u, top, middle, bottom);
  let right = member(min(x + PACKED, call.w - 1u), top, middle, bottom);
  bits = (bits | (bits << 1u) | (bits >> 1u) | left | (right << (PACKED - 1u))) & ((1u << PACKED) - 1u);
  marks[at] |= bits;
}



var<workgroup> counts: array<u32, 64>;

@compute @workgroup_size(64)
fn rowCounts(@builtin(global_invocation_id) g: vec3u, @builtin(local_invocation_index) li: u32) {
  let w = call.w / PACKED;
  let part = g.x % SEGMENTS;
  let y = g.x / SEGMENTS;
  let span = (w + SEGMENTS - 1u) / SEGMENTS;
  var count = 0u;
  if (y < call.h) {
    for (var x = part * span; x < min(w, (part + 1u) * span); x++) {
      count += countOneBits(marks[y * w + x]);
    }
  }
  counts[li] = count;
  workgroupBarrier();
  if (y >= call.h) { return; }
  var rank = 0u;
  for (var i = li - part; i < li; i++) { rank += counts[i]; }
  rows[2u * call.h + g.x] = rank;
  if (part == SEGMENTS - 1u) { rows[y] = rank + count; }
}

@compute @workgroup_size(64)
fn scan(@builtin(local_invocation_index) li: u32) {
  
  let span = (call.h + 63u) / 64u;
  let first = li * span;
  let end = min(first + span, call.h);
  var count = 0u;
  for (var y = first; y < end; y++) {
    rows[call.h + y] = count;
    count += rows[y];
  }
  counts[li] = count;
  workgroupBarrier();
  var rank = 0u;
  for (var i = 0u; i < li; i++) { rank += counts[i]; }
  for (var y = first; y < end; y++) { rows[call.h + y] += rank; }
  if (li == 63u) {
    let total = rank + count;
    let k = max(1u, total / 65536u);
    head[0] = total;
    head[1] = k;
    head[2] = (total + k - 1u) / k;
  }
}

@compute @workgroup_size(64)
fn listRows(@builtin(global_invocation_id) g: vec3u) {
  let part = g.x % SEGMENTS;
  let y = g.x / SEGMENTS;
  if (y >= call.h) { return; }
  let k = head[1];
  let w = call.w / PACKED;
  let span = (w + SEGMENTS - 1u) / SEGMENTS;
  
  var rank = rows[call.h + y] + rows[2u * call.h + g.x];
  var dest = (rank + k - 1u) / k;
  for (var x = part * span; x < min(w, (part + 1u) * span); x++) {
    var bits = marks[y * w + x];
    while (bits != 0u) {
      if (rank == dest * k) {
        chosen[dest] = y * call.w + x * PACKED + firstTrailingBit(bits);
        dest++;
      }
      bits &= bits - 1u;
      rank++;
    }
  }
}



@group(0) @binding(14) var<storage, read_write> cands: array<vec4f>;
@group(0) @binding(15) var<storage, read> which: array<u32>;

@compute @workgroup_size(64)
fn load(@builtin(global_invocation_id) g: vec3u) {
  
  if (g.x < header[2]) {
    let p = points[g.x];
    
    marks[g.x] = (p << 13u) | (nearby(p) & 0x1fffu);
  }
  if (g.x >= call.jobs) { return; }
  let k = which[g.x] & 0xffffu;
  let s1 = cands[2u * k + 1u];
  jobs[g.x] = Job(cands[2u * k], vec4f(s1.x, s1.y, 0.0, wholeP(which[g.x] >> 16u, call.zero)));
}

@compute @workgroup_size(64)
fn store(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= call.jobs) { return; }
  let k = which[g.x] & 0xffffu;
  let s1 = cands[2u * k + 1u];
  cands[2u * k] = jobs[g.x].six0;
  cands[2u * k + 1u] = vec4f(jobs[g.x].six1.x, jobs[g.x].six1.y, s1.z, s1.w);
}
`].join(`
`),Rs+``;var zs=.9,Bs=e=>e.flatMap(e=>Array.from({length:e.b-e.a},()=>k(e.candidates[0].support,w)>=zs));Math.ceil(C/7),y(4/255);var Vs=e=>{let t=[Zt,Rs,Ls].join(`
`);return Mt({reading:At(e,`reading`,t,{},`reading`),bound:At(e,`bound`,t,{},`bound`)})},Hs=async(e,t,n,r=!1)=>{await Promise.all([gr(e,`planes`),r?void 0:Vs(e),ja(e,t,n)])},Us=async(e,t,n,r,i)=>{let a=gr(e,`planes`),o=r.catch(()=>void 0).then(r=>r||i?.aborted?void 0:ja(e,t,n));await Promise.all([a,o])},Ws=`





struct Row { r: f32, g: f32, b: f32, gain: f32, zero: f32, words: f32 }

@group(0) @binding(0) var<storage, read> rgba: array<u32>;
@group(0) @binding(1) var<storage, read> unit: array<f32>;   
@group(0) @binding(2) var<uniform> row: Row;
@group(0) @binding(3) var<storage, read_write> frame: array<u32>;

fn lumaAt(i: u32) -> u32 {
  if (row.words != 0.0) { return half(luma16(rgba[2u * i], rgba[2u * i + 1u], vec3f(row.r, row.g, row.b), row.zero)); }
  let p = rgba[i];
  let s = prod(row.r, unit[p & 0xffu], row.zero) + prod(row.g, unit[(p >> 8u) & 0xffu], row.zero) + prod(row.b, unit[(p >> 16u) & 0xffu], row.zero);
  return half(prod(row.gain, s, row.zero));
}

@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) g: vec3u) {
  let i = g.x + g.y * 65535u * 256u;
  if (i >= W * H / 2u) { return; }
  frame[i] = lumaAt(2u * i) | (lumaAt(2u * i + 1u) << 16u);
}
`,Gs=async(e,t,n={})=>{let{device:r}=e,{signal:a}=n;a?.throwIfAborted();let o=n.luma!==!1,s=n.display;if(s&&(o||!n.native))throw Error(`Display reads cannot supply analysis buffers.`);if(s&&n.onCard)throw Error(`A display frame needs one destination.`);let c=!!n.native&&o&&!n.separate,{onCut:l}=n,u=n.luma===`float32`;if(u&&(!c||l))throw Error(`Direct linking needs a native colour source.`);if(l&&(!c||n.onCard))throw Error(`A cut reader needs native luma alone.`);let d=o&&!c?await At(r,`rgba`,Zt+`
`+Ws):void 0;a?.throwIfAborted();let f=(n.native&&t.planes?void 0:ye(t,n,n.native?`i420`:`rgba`))??t.planes(t,n),p=!1,m=()=>{p||(p=!0,a?.removeEventListener(`abort`,m),f.close())};a?.addEventListener(`abort`,m,{once:!0});let h,g,_,v,y,b,C=/* @__PURE__ */ new Map,w=()=>{m(),h?.destroy(),g?.destroy(),_?.destroy(),v?.destroy(),v=void 0;for(let e of[y,b,...C.values()])e?.destroy()};try{a?.throwIfAborted();let i=J(t.config);s?h=await La(e,t.depth,i,s,a):l?g=await Ia(e,t.depth,i,a):n.native&&(_=await Ra(e,t.depth,u?`float32`:c,i,void 0,a)),a?.throwIfAborted(),d&&(y=Q(r,R)),!_&&(d||n.onCard)&&(b=Q(r,W))}catch(e){throw w(),e}let T=e=>{let t=e.join();return C.has(t)||C.set(t,Lt(r,U(e,!!_))),C.get(t)},E=d&&((e,t,n)=>{let i=r.createCommandEncoder(),a=i.beginComputePass();a.setPipeline(d),a.setBindGroup(0,Ft(r,d,[e,y,T(t),n])),a.dispatchWorkgroups(4050,1),a.end(),r.queue.submit([i.finish()])});return{range:async(d,p,m,y)=>{let C=m===`draw`||m===`gate`,w=C?`card`:m??(()=>!1);if(u&&w!==`float32`&&w!==`card`)throw Error(`Direct linking cannot read scout luma.`);if(m===`gate`&&(!u||!e.timestamps))throw Error(`Queued uploads need timed native checks.`);if(l&&m!==void 0)throw Error(`A cut reader cannot retain full frames.`);if(m===`draw`&&(d!==p||!n.native||o))throw Error(`draw needs one native display frame`);if(y&&(!u||w!==`card`))throw Error(`A history upload needs a direct native picture.`);if(w===`card`&&!y&&!n.onCard&&!s)throw Error(`card range needs an onCard consumer`);let T=re(),D=performance.now(),O;if(w===`float32`){if(!_?.link)throw Error(`float32 range needs a native scan source`);O=await f.untilClosed(_.link())}let k=/* @__PURE__ */ new Map,A=/* @__PURE__ */ new Map,j=()=>{for(let e of k.values())e.destroy();for(let e of A.values())e.destroy()},M=D,N=()=>performance.now()-M>=2&&n.playing?.()!==!1,P=async()=>{await f.untilClosed(br());let e=n.gate?.();e&&await f.untilClosed(e),M=performance.now()},F,I=l&&n.groupCuts?.(p-d+1,a);try{if(F=await f.range(d,p,async(e,i,u,d,f)=>{if(a?.throwIfAborted(),n.into?.(e,i,u,d,f),w!==`card`&&!o)return;let p=performance.now();if(y&&_){y(e,e=>_.convert(i,void 0,void 0,e),d),T.luma+=performance.now()-p,N()&&await P();return}if(h&&s){s.put(e,d,e=>h.pack(i,e)),T.luma+=performance.now()-p;return}let m=w===`card`?void 0:O?v??n.spareLuma32?.pop()??Q(r,8294400):Q(r,x*S*(l&&n.capture?.extend()?4:2));if(m){if(v=void 0,k.get(e)?.destroy(),k.set(e,m),g&&l){l(e,g.prepare(i,m,f?.verified,n.capture),d),T.luma+=performance.now()-p;return}if(O){let r=n.keepInputBytes??0,a=(r>0||n.scanned?.size)&&t.holds?.(e,i),o=a?n.scanned?.get(e):void 0;O(i,m,a?r:0,o),o&&(n.scanned.delete(e),v=o.frame),T.luma+=performance.now()-p;return}}let C=_?_.convert(i,void 0,c?m:void 0):b;if(_||r.queue.writeBuffer(C,0,i),typeof w==`function`&&(E?.(C,u,m),w(e))){let t=r.createTexture({size:[x,S],format:_?`rgba16uint`:`rgba8unorm`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_SRC});if(A.set(e,t),_){let e=r.createCommandEncoder();e.copyBufferToTexture({buffer:C,bytesPerRow:x*8},{texture:t},[x,S]),r.queue.submit([e.finish()])}else r.queue.writeTexture({texture:t},i,{bytesPerRow:x*4},[x,S])}T.luma+=performance.now()-p,n.onCard?.(e,C,d)},T),I?.end(),!C||F.verdict!==`frames`){let e=performance.now();await f.untilClosed(i(r.queue)),T.luma+=performance.now()-e}else y&&N()&&await P()}catch(e){throw I?.cancel(e),j(),e}T.wall=performance.now()-D;let{verdict:L,rejected:R,failed:z,passes:B,flushed:V}=F;return L===`refused`?(j(),{first:d,last:p,verdict:L,luma:[],rgba:/* @__PURE__ */ new Map,rejected:R,failed:z,passes:B,flushed:V,ms:T}):{first:d,last:p,verdict:L,luma:k.size?Array.from({length:p-d+1},(e,t)=>k.get(d+t)):[],rgba:A,rejected:R,failed:z,passes:B,flushed:V,ms:T}},close:w,planes:_&&{read:f.range,convert:_.convert,foreground:_.foreground,retain:_.retain},slide:f.slide,buffered:f.buffered,covered:f.covered}},Ks=({faults:e,outputs:t})=>!e?.some(([e,,n])=>n===`pair`||t[e]?.[0]!==0);x*S*4;var qs=`


override tiledVotes: bool = false;

struct GateParams {
  
  
  
  inv0: vec4f,
  inv1: vec4f,
  
  dims: vec4u,
}

struct PyrParams {
  srcW: u32,
  srcH: u32,
  dstW: u32,
  dstH: u32,
}

@group(0) @binding(0) var<storage, read> lumaSrc: array<u32>;
@group(0) @binding(1) var dstTex: texture_storage_2d<rgba8unorm, write>;


fn readLuma1080(x: u32, y: u32) -> f32 {
  let i = y * 1920u + x;
  let pair = unpack2x16float(lumaSrc[i >> 1u]);
  return select(pair.x, pair.y, (i & 1u) != 0u);
}

@compute @workgroup_size(16, 16)
fn lumaTo540(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= 960u || gid.y >= 540u) { return; }
  let sx = gid.x * 2u;
  let sy = gid.y * 2u;
  let a = readLuma1080(sx, sy);
  let b = readLuma1080(sx + 1u, sy);
  let c = readLuma1080(sx, sy + 1u);
  let d = readLuma1080(sx + 1u, sy + 1u);
  let y = clamp((a + b + c + d) * 0.25, 0.0, 1.0);
  textureStore(dstTex, gid.xy, vec4f(y, y, y, 1.0));
}

@group(0) @binding(0) var pyrSrc: texture_2d<f32>;
@group(0) @binding(1) var pyrDst: texture_storage_2d<rgba8unorm, write>;
@group(0) @binding(2) var<uniform> pyrP: PyrParams;

@compute @workgroup_size(16, 16)
fn pyrDown(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= pyrP.dstW || gid.y >= pyrP.dstH) { return; }
  let maxS = vec2i(i32(pyrP.srcW) - 1, i32(pyrP.srcH) - 1);
  let bx = i32(gid.x) * 2;
  let by = i32(gid.y) * 2;
  let p00 = textureLoad(pyrSrc, clamp(vec2i(bx, by), vec2i(0), maxS), 0).x;
  let p10 = textureLoad(pyrSrc, clamp(vec2i(bx + 1, by), vec2i(0), maxS), 0).x;
  let p01 = textureLoad(pyrSrc, clamp(vec2i(bx, by + 1), vec2i(0), maxS), 0).x;
  let p11 = textureLoad(pyrSrc, clamp(vec2i(bx + 1, by + 1), vec2i(0), maxS), 0).x;
  let y = (p00 + p10 + p01 + p11) * 0.25;
  textureStore(pyrDst, gid.xy, vec4f(y, y, y, 1.0));
}


@group(0) @binding(0) var normSrc: texture_2d<f32>;
@group(0) @binding(1) var normDst: texture_storage_2d<rgba8unorm, write>;
@group(0) @binding(2) var<uniform> normP: PyrParams;

var<workgroup> normTile: array<f32, 1380>;  

fn contrastCode(center: f32, sum: f32, sumSq: f32) -> vec4f {
  let mean = sum * (1.0 / 225.0);
  let sigma = sqrt(max(0.0, sumSq * (1.0 / 225.0) - mean * mean));
  let v = clamp((center - mean) / max(sigma, 0.015) * 0.22 + 0.5, 0.0, 1.0);
  return vec4f(v, v, v, 1.0);
}

@compute @workgroup_size(16, 16)
fn contrastNorm(@builtin(global_invocation_id) gid: vec3u, @builtin(local_invocation_id) lid: vec3u, @builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) li: u32) {
  let maxC = vec2i(i32(normP.dstW) - 1, i32(normP.dstH) - 1);
  let base = vec2i(wid.xy * vec2u(32u, 16u)) - vec2i(7, 7);
  for (var k = li; k < 1380u; k += 256u) {
    let tx = i32(k % 46u);
    let ty = i32(k / 46u);
    normTile[k] = textureLoad(normSrc, clamp(base + vec2i(tx, ty), vec2i(0), maxC), 0).x;
  }
  workgroupBarrier();
  let x = lid.x * 2u;
  let p = vec2u(gid.x * 2u, gid.y);
  if (p.x >= normP.dstW || p.y >= normP.dstH) { return; }
  
  var sum = vec2f(0.0);
  var sumSq = vec2f(0.0);
  for (var dy = 0u; dy < 15u; dy++) {
    let row = (lid.y + dy) * 46u + x;
    var previous = normTile[row];
    for (var dx = 0u; dx < 15u; dx++) {
      let value = vec2f(previous, normTile[row + dx + 1u]);
      sum += value;
      sumSq += value * value;
      previous = value.y;
    }
  }
  let center = (lid.y + 7u) * 46u + x + 7u;
  textureStore(normDst, p, contrastCode(normTile[center], sum.x, sumSq.x));
  if (p.x + 1u < normP.dstW) {
    textureStore(normDst, p + vec2u(1u, 0u), contrastCode(normTile[center + 1u], sum.y, sumSq.y));
  }
}



@group(0) @binding(0) var cornerImg: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> outCorners: array<vec4f>;

var<workgroup> cLuma: array<f32, 1296>; 
var<workgroup> cBestScore: array<f32, 256>;
var<workgroup> cBestPos: array<vec2f, 256>;

fn shLuma(x: i32, y: i32) -> f32 {
  return cLuma[y * 36 + x];
}

fn shiTomasiAt(lx: i32, ly: i32) -> f32 {
  var ixx = 0.0;
  var iyy = 0.0;
  var ixy = 0.0;
  for (var oy = -1; oy <= 1; oy++) {
    for (var ox = -1; ox <= 1; ox++) {
      let cx = lx + ox;
      let cy = ly + oy;
      let p00 = shLuma(cx - 1, cy - 1);
      let p10 = shLuma(cx,     cy - 1);
      let p20 = shLuma(cx + 1, cy - 1);
      let p01 = shLuma(cx - 1, cy);
      let p21 = shLuma(cx + 1, cy);
      let p02 = shLuma(cx - 1, cy + 1);
      let p12 = shLuma(cx,     cy + 1);
      let p22 = shLuma(cx + 1, cy + 1);
      let gx = ((p20 + 2.0 * p21 + p22) - (p00 + 2.0 * p01 + p02)) * 0.25;
      let gy = ((p02 + 2.0 * p12 + p22) - (p00 + 2.0 * p10 + p20)) * 0.25;
      ixx += gx * gx;
      iyy += gy * gy;
      ixy += gx * gy;
    }
  }
  let tr = ixx + iyy;
  let diff = ixx - iyy;
  let disc = sqrt(max(0.0, diff * diff + 4.0 * ixy * ixy));
  return 0.5 * (tr - disc);
}

@compute @workgroup_size(16, 16)
fn harrisBuckets(@builtin(local_invocation_id) lid: vec3u, @builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) li: u32) {
  let maxC = vec2i(959, 539);
  let base = vec2i(wid.xy * 32u) - vec2i(2, 2);
  for (var k = li; k < 1296u; k += 256u) {
    let tx = i32(k % 36u);
    let ty = i32(k / 36u);
    cLuma[k] = textureLoad(cornerImg, clamp(base + vec2i(tx, ty), vec2i(0), maxC), 0).x;
  }
  workgroupBarrier();

  var bestS = -1.0;
  var bestP = vec2f(0.0);
  for (var sy = 0; sy < 2; sy++) {
    for (var sx = 0; sx < 2; sx++) {
      let px = i32(lid.x) * 2 + sx;
      let py = i32(lid.y) * 2 + sy;
      let gx = i32(wid.x) * 32 + px;
      let gy = i32(wid.y) * 32 + py;
      if (gx >= 4 && gx < 956 && gy >= 4 && gy < 536) {
        let s = shiTomasiAt(px + 2, py + 2);
        if (s > bestS) {
          bestS = s;
          bestP = vec2f(f32(gx), f32(gy));
        }
      }
    }
  }
  cBestScore[li] = bestS;
  cBestPos[li] = bestP;
  workgroupBarrier();

  
  for (var stride = 64u; stride > 0u; stride >>= 1u) {
    let sub = li & 127u;
    if (sub < stride) {
      let other = li + stride;
      if (cBestScore[other] > cBestScore[li]) {
        cBestScore[li] = cBestScore[other];
        cBestPos[li] = cBestPos[other];
      }
    }
    workgroupBarrier();
  }

  let tileIdx = wid.y * 30u + wid.x;
  if (li == 0u) {
    let ok = select(0.0, 1.0, cBestScore[0] > 0.0005);
    outCorners[tileIdx * 2u] = vec4f(cBestPos[0], cBestScore[0], ok);
  }
  if (li == 128u) {
    let ok = select(0.0, 1.0, cBestScore[128] > 0.0005);
    outCorners[tileIdx * 2u + 1u] = vec4f(cBestPos[128], cBestScore[128], ok);
  }
}



@group(0) @binding(0) var prev0: texture_2d<f32>;
@group(0) @binding(1) var prev1: texture_2d<f32>;
@group(0) @binding(2) var prev2: texture_2d<f32>;
@group(0) @binding(3) var prev3: texture_2d<f32>;
@group(0) @binding(4) var curr0: texture_2d<f32>;
@group(0) @binding(5) var curr1: texture_2d<f32>;
@group(0) @binding(6) var curr2: texture_2d<f32>;
@group(0) @binding(7) var curr3: texture_2d<f32>;
struct LkParams {
  initDx: f32,
  initDy: f32,
  pad0: f32,
  pad1: f32,
}

@group(0) @binding(8) var lkSamp: sampler;
@group(0) @binding(9) var<storage, read> lkPts: array<vec4f>;
@group(0) @binding(10) var<storage, read_write> lkFlows: array<vec4f>;
@group(0) @binding(11) var<uniform> lkP: LkParams;

var<workgroup> lkPatch: array<vec4f, 32>;
var<workgroup> lkMean: array<f32, 32>;
var<workgroup> lkResidual: array<vec2f, 32>;
var<workgroup> lkCurP: vec2f;
var<workgroup> lkFwdP: vec2f;
var<workgroup> lkValid: f32;

fn sampleLv(isCurr: bool, lv: u32, p: vec2f) -> f32 {
  let dims = select(
    select(
      select(vec2f(120.0, 68.0), vec2f(240.0, 135.0), lv == 2u),
      vec2f(480.0, 270.0),
      lv == 1u
    ),
    vec2f(960.0, 540.0),
    lv == 0u
  );
  let uv = (p + 0.5) / dims;
  if (!isCurr) {
    if (lv == 0u) { return textureSampleLevel(prev0, lkSamp, uv, 0.0).x; }
    if (lv == 1u) { return textureSampleLevel(prev1, lkSamp, uv, 0.0).x; }
    if (lv == 2u) { return textureSampleLevel(prev2, lkSamp, uv, 0.0).x; }
    return textureSampleLevel(prev3, lkSamp, uv, 0.0).x;
  } else {
    if (lv == 0u) { return textureSampleLevel(curr0, lkSamp, uv, 0.0).x; }
    if (lv == 1u) { return textureSampleLevel(curr1, lkSamp, uv, 0.0).x; }
    if (lv == 2u) { return textureSampleLevel(curr2, lkSamp, uv, 0.0).x; }
    return textureSampleLevel(curr3, lkSamp, uv, 0.0).x;
  }
}



fn reducePatch(li: u32) {
  workgroupBarrier();
  if (li < 16u) { lkPatch[li] += lkPatch[li + 16u]; }
  workgroupBarrier();
  if (li < 8u) { lkPatch[li] += lkPatch[li + 8u]; }
  workgroupBarrier();
  if (li < 4u) { lkPatch[li] += lkPatch[li + 4u]; }
  workgroupBarrier();
  if (li < 2u) { lkPatch[li] += lkPatch[li + 2u]; }
  workgroupBarrier();
  if (li < 1u) { lkPatch[li] += lkPatch[li + 1u]; }
  workgroupBarrier();
}

fn reduceMean(li: u32) {
  workgroupBarrier();
  if (li < 16u) { lkMean[li] += lkMean[li + 16u]; }
  workgroupBarrier();
  if (li < 8u) { lkMean[li] += lkMean[li + 8u]; }
  workgroupBarrier();
  if (li < 4u) { lkMean[li] += lkMean[li + 4u]; }
  workgroupBarrier();
  if (li < 2u) { lkMean[li] += lkMean[li + 2u]; }
  workgroupBarrier();
  if (li < 1u) { lkMean[li] += lkMean[li + 1u]; }
  workgroupBarrier();
}

fn reduceResidual(li: u32) {
  workgroupBarrier();
  if (li < 16u) { lkResidual[li] += lkResidual[li + 16u]; }
  workgroupBarrier();
  if (li < 8u) { lkResidual[li] += lkResidual[li + 8u]; }
  workgroupBarrier();
  if (li < 4u) { lkResidual[li] += lkResidual[li + 4u]; }
  workgroupBarrier();
  if (li < 2u) { lkResidual[li] += lkResidual[li + 2u]; }
  workgroupBarrier();
  if (li < 1u) { lkResidual[li] += lkResidual[li + 1u]; }
  workgroupBarrier();
}

fn runDir(pStart: vec2f, pInit: vec2f, forward: bool, li: u32) -> vec3f {
  var solved = 0.0;
  if (li == 0u) { lkCurP = pInit; }
  workgroupBarrier();
  let isActive = li < 25u;
  let dx = f32(i32(li % 5u) - 2);
  let dy = f32(i32(li / 5u) - 2);
  let off = vec2f(dx, dy);

  for (var ilv = 0u; ilv < 4u; ilv++) {
    let lv = 3u - ilv;
    let scale = f32(1u << lv);
    let q0 = pStart / scale;
    let invS = 1.0 / scale;
    var i0 = 0.0;
    var ix = 0.0;
    var iy = 0.0;
    var gxx = 0.0;
    var gyy = 0.0;
    var gxy = 0.0;
    if (isActive) {
      i0 = sampleLv(!forward, lv, q0 + off);
      ix = (sampleLv(!forward, lv, q0 + off + vec2f(1.0, 0.0)) - sampleLv(!forward, lv, q0 + off - vec2f(1.0, 0.0))) * 0.5;
      iy = (sampleLv(!forward, lv, q0 + off + vec2f(0.0, 1.0)) - sampleLv(!forward, lv, q0 + off - vec2f(0.0, 1.0))) * 0.5;
      gxx = ix * ix;
      gyy = iy * iy;
      gxy = ix * iy;
    }
    
    
    lkPatch[li] = vec4f(gxx, gyy, gxy, i0);
    reducePatch(li);
    let h = workgroupUniformLoad(&lkPatch[0]);
    let mean0 = h.w * (1.0 / 25.0);
    let det = h.x * h.y - h.z * h.z;
    if (!(det > 1e-6)) { continue; }
    solved = 1.0;
    let iters = select(6, 7, lv == 0u);
    for (var it = 0; it < iters; it++) {
      let q1 = lkCurP * invS;
      var i1 = 0.0;
      if (isActive) {
        i1 = sampleLv(forward, lv, q1 + off);
      }
      lkMean[li] = select(0.0, i1, isActive);
      reduceMean(li);
      let mean1 = lkMean[0] * (1.0 / 25.0);
      var bx = 0.0;
      var by = 0.0;
      if (isActive) {
        let dt = (i0 - mean0) - (i1 - mean1);
        bx = ix * dt;
        by = iy * dt;
      }
      lkResidual[li] = vec2f(bx, by);
      reduceResidual(li);
      if (li == 0u) {
        let b = lkResidual[0];
        let ux = (h.y * b.x - h.z * b.y) / det;
        let uy = (-h.z * b.x + h.x * b.y) / det;
        let step = clamp(vec2f(ux, uy), vec2f(-4.0), vec2f(4.0)) * scale;
        lkCurP = clamp(lkCurP + step, vec2f(0.0), vec2f(959.0, 539.0));
      }
      workgroupBarrier();
    }
  }
  return vec3f(lkCurP, solved);
}

@compute @workgroup_size(32)
fn pyrlkFB(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) li: u32) {
  let idx = wid.x;
  let pt = lkPts[idx];
  if (pt.w < 0.5) {
    if (li == 0u) { lkFlows[idx] = vec4f(0.0); }
    return;
  }
  let p0 = pt.xy;
  let pInit = clamp(p0 + vec2f(lkP.initDx, lkP.initDy), vec2f(0.0), vec2f(959.0, 539.0));
  let p1 = runDir(p0, pInit, true, li);
  if (li == 0u) { lkFwdP = p1.xy; }
  workgroupBarrier();
  let pb = runDir(lkFwdP, p0, false, li);
  if (li == 0u) {
    let err = length(p0 - pb.xy);
    let inb = lkFwdP.x >= 1.0 && lkFwdP.x < 959.0 && lkFwdP.y >= 1.0 && lkFwdP.y < 539.0;
    
    
    let ok = inb && p1.z > 0.0 && pb.z > 0.0 && err < 0.55;
    
    
    lkFlows[idx] = vec4f(lkFwdP - p0, p0.x, select(0.0, p0.y, ok));
  }
}


@group(0) @binding(0) var gPrev: texture_2d<f32>;
@group(0) @binding(1) var gCurr: texture_2d<f32>;
@group(0) @binding(2) var gSamp: sampler;
@group(0) @binding(3) var<uniform> gp: GateParams;
struct TileMeans {
  offsets: array<vec4f, 510>,
  flat: array<vec2f, 510>,
}
@group(0) @binding(4) var<storage, read_write> tileMeans: TileMeans;

var<workgroup> tmAcc: array<vec4f, 256>;
var<workgroup> tmFirst: vec4f;


var<workgroup> meanPixels: array<f32, 1089>;

@compute @workgroup_size(16, 16)
fn tileMean540(@builtin(local_invocation_id) lid: vec3u, @builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) li: u32) {
  var dw = 0.0;
  var ds = 0.0;
  var vc = 0.0;
  var diffs = array<f32, 4>(0.0, 0.0, 0.0, 0.0);
  var flats = array<f32, 4>(0.0, 0.0, 0.0, 0.0);
  let wF = f32(gp.dims.x);
  let hF = f32(gp.dims.y);
  if (tiledVotes) {
    for (var i = li; i < 1089u; i += 256u) {
      let p = vec2f(wid.xy * 32u + vec2u(i % 33u, i / 33u)) + 0.5;
      meanPixels[i] = textureSampleLevel(gCurr, gSamp, p / vec2f(wF, hF), 0.0).x;
    }
    workgroupBarrier();
  }
  for (var sy = 0u; sy < 2u; sy++) {
    for (var sx = 0u; sx < 2u; sx++) {
      let k = sy * 2u + sx;
      let x = wid.x * 32u + lid.x * 2u + sx;
      let y = wid.y * 32u + lid.y * 2u + sy;
      if (x < gp.dims.x && y < gp.dims.y) {
        let p = vec2f(f32(x), f32(y)) + 0.5;
        let uvC = p / vec2f(wF, hF);
        let wp = vec2f(gp.inv0.x * p.x + gp.inv0.y * p.y + gp.inv0.z, gp.inv1.x * p.x + gp.inv1.y * p.y + gp.inv1.z);
        let pixel = (2u * lid.y + sy) * 33u + 2u * lid.x + sx;
        var c: f32;
        if (tiledVotes) { c = meanPixels[pixel]; }
        else { c = textureSampleLevel(gCurr, gSamp, uvC, 0.0).x; }
        let s = textureSampleLevel(gPrev, gSamp, uvC, 0.0).x;
        ds += c - s;
        if (wp.x >= 2.5 && wp.x < wF - 2.5 && wp.y >= 2.5 && wp.y < hF - 2.5) {
          let w = textureSampleLevel(gPrev, gSamp, wp / vec2f(wF, hF), 0.0).x;
          let diff = c - w;
          dw += diff;
          vc += 1.0;
          diffs[k] = diff;
          
          var cr: f32;
          var cd: f32;
          if (tiledVotes) {
            cr = meanPixels[pixel + 1u];
            cd = meanPixels[pixel + 33u];
          } else {
            cr = textureSampleLevel(gCurr, gSamp, (p + vec2f(1.0, 0.0)) / vec2f(wF, hF), 0.0).x;
            cd = textureSampleLevel(gCurr, gSamp, (p + vec2f(0.0, 1.0)) / vec2f(wF, hF), 0.0).x;
          }
          if (abs(cr - c) + abs(cd - c) < 0.025) {
            flats[k] = 1.0;
          }
        }
      }
    }
  }
  tmAcc[li] = vec4f(dw, ds, vc, 0.0);
  workgroupBarrier();
  for (var stride = 128u; stride > 0u; stride >>= 1u) {
    if (li < stride) { tmAcc[li] += tmAcc[li + stride]; }
    workgroupBarrier();
  }
  if (li == 0u) { tmFirst = tmAcc[0]; }
  workgroupBarrier();
  let tileDelta = select(0.0, tmFirst.x / tmFirst.z, tmFirst.z > 16.0);
  var fa = 0.0;
  var fc = 0.0;
  for (var k = 0u; k < 4u; k++) {
    fa += flats[k] * abs(diffs[k] - tileDelta);
    fc += flats[k];
  }
  tmAcc[li] = vec4f(fa, fc, 0.0, 0.0);
  workgroupBarrier();
  for (var stride = 128u; stride > 0u; stride >>= 1u) {
    if (li < stride) { tmAcc[li] += tmAcc[li + stride]; }
    workgroupBarrier();
  }
  if (li == 0u) {
    let tIdx = wid.y * 30u + wid.x;
    
    let size = min(vec2u(32u), gp.dims.xy - wid.xy * 32u);
    tileMeans.offsets[tIdx] = vec4f(tmFirst.xyz, f32(size.x * size.y));
    tileMeans.flat[tIdx] = tmAcc[0].xy;
  }
}




@group(0) @binding(0) var gPrev2: texture_2d<f32>;
@group(0) @binding(1) var gCurr2: texture_2d<f32>;
@group(0) @binding(2) var gSamp2: sampler;
@group(0) @binding(3) var<uniform> gp2: GateParams;
@group(0) @binding(4) var<storage, read> tileMeansIn: TileMeans;
@group(0) @binding(5) var<storage, read> prevStatBits: array<u32>;
@group(0) @binding(6) var<storage, read_write> currStatBits: array<u32>;
@group(0) @binding(7) var<storage, read_write> outBlocks: array<u32>;
@group(0) @binding(8) var<storage, read> prevUnsupBits: array<u32>;
@group(0) @binding(9) var<storage, read_write> currUnsupBits: array<u32>;

var<workgroup> wTile: array<f32, 324>; 
var<workgroup> cTile: array<f32, 324>; 
var<workgroup> sTile: array<f32, 324>; 

var<workgroup> red0: array<vec4u, 256>; 
var<workgroup> redBoth: array<u32, 256>; 
var<workgroup> wgStatOk: array<u32, 256>;
var<workgroup> wgUnsupOk: array<u32, 256>;



var<workgroup> gateFlags: array<u32, 256>;
var<workgroup> gateParts: array<vec3u, 32>;
var<workgroup> wordCounts: array<u32, 8>;



fn nearbyUnsupported(x: u32, y: u32) -> u32 {
  let column = x >> 4u;
  let bit = x & 15u;
  let mask = (7u << bit) >> 1u;
  var hit = 0u;
  for (var row = y - 1u; row <= y + 1u; row++) {
    let word = ((row >> 4u) * 60u + column) * 8u + ((row & 15u) >> 1u);
    let shift = (row & 1u) * 16u;
    hit |= (prevUnsupBits[word] >> shift) & 65535u & mask;
    if (bit == 0u) {
      hit |= (prevUnsupBits[word - 8u] >> (shift + 15u)) & 1u;
    } else if (bit == 15u) {
      hit |= (prevUnsupBits[word + 8u] >> shift) & 1u;
    }
  }
  return min(hit, 1u);
}

fn smoothedOffset(tx: i32, ty: i32) -> vec2f {
  var sw = 0.0;
  var ss = 0.0;
  var vc = 0.0;
  var sc = 0.0;
  for (var oy = -1; oy <= 1; oy++) {
    let yy = clamp(ty + oy, 0, 16);
    for (var ox = -1; ox <= 1; ox++) {
      let xx = clamp(tx + ox, 0, 29);
      let m = tileMeansIn.offsets[u32(yy * 30 + xx)];
      sw += m.x;
      ss += m.y;
      vc += m.z;
      sc += m.w;
    }
  }
  return vec2f(select(0.0, sw / vc, vc > 16.0), ss / sc);
}

@compute @workgroup_size(16, 16)
fn gate540(@builtin(global_invocation_id) gid: vec3u, @builtin(local_invocation_id) lid: vec3u, @builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) li: u32) {
  let wF = f32(gp2.dims.x);
  let hF = f32(gp2.dims.y);
  let base = vec2i(wid.xy * 16u) - vec2i(1, 1);
  let offs = smoothedOffset(i32(wid.x >> 1u), i32(wid.y >> 1u));
  let deltaL = offs.x;
  let deltaS = offs.y;

  for (var k = li; k < 324u; k += 256u) {
    let tx = i32(k % 18u);
    let ty = i32(k / 18u);
    let p = vec2f(base + vec2i(tx, ty)) + 0.5;
    let wp = vec2f(gp2.inv0.x * p.x + gp2.inv0.y * p.y + gp2.inv0.z, gp2.inv1.x * p.x + gp2.inv1.y * p.y + gp2.inv1.z);
    wTile[k] = textureSampleLevel(gPrev2, gSamp2, wp / vec2f(wF, hF), 0.0).x + deltaL;
    if (tiledVotes) { cTile[k] = textureSampleLevel(gCurr2, gSamp2, p / vec2f(wF, hF), 0.0).x; }
    sTile[k] = textureSampleLevel(gPrev2, gSamp2, p / vec2f(wF, hF), 0.0).x + deltaS;
  }
  workgroupBarrier();

  let wgIdx = wid.y * 60u + wid.x;
  var isSt3 = 0u;
  var isUnsup = 0u;
  var isBothUnsup = 0u;
  var isChanged = 0u;
  var isValid = 0u;
  var esOkFlag = 0u;

  if (gid.x < gp2.dims.x && gid.y < gp2.dims.y) {
    let p = vec2f(gid.xy) + 0.5;
    let wp = vec2f(gp2.inv0.x * p.x + gp2.inv0.y * p.y + gp2.inv0.z, gp2.inv1.x * p.x + gp2.inv1.y * p.y + gp2.inv1.z);
    let valid = wp.x >= 2.5 && wp.x < wF - 2.5 && wp.y >= 2.5 && wp.y < hF - 2.5;
    let lx = lid.x + 1u;
    let ly = lid.y + 1u;
    let rU = (ly - 1u) * 18u;
    let rC = ly * 18u;
    let rD = (ly + 1u) * 18u;
    var c: f32;
    if (tiledVotes) { c = cTile[rC + lx]; }
    else { c = textureSampleLevel(gCurr2, gSamp2, p / vec2f(wF, hF), 0.0).x; }

    
    let wc = wTile[rC + lx];
    let wl = wTile[rC + lx - 1u];
    let wr = wTile[rC + lx + 1u];
    let wu = wTile[rU + lx];
    let wd = wTile[rD + lx];
    let wul = wTile[rU + lx - 1u];
    let wur = wTile[rU + lx + 1u];
    let wdl = wTile[rD + lx - 1u];
    let wdr = wTile[rD + lx + 1u];
    let whl = 0.5 * (wc + wl);
    let whr = 0.5 * (wc + wr);
    let whu = 0.5 * (wc + wu);
    let whd = 0.5 * (wc + wd);
    let wqul = 0.25 * (wc + wl + wu + wul);
    let wqur = 0.25 * (wc + wr + wu + wur);
    let wqdl = 0.25 * (wc + wl + wd + wdl);
    let wqdr = 0.25 * (wc + wr + wd + wdr);
    var loW = min(wc, min(min(whl, whr), min(whu, whd)));
    loW = min(loW, min(min(wqul, wqur), min(wqdl, wqdr)));
    var hiW = max(wc, max(max(whl, whr), max(whu, whd)));
    hiW = max(hiW, max(max(wqul, wqur), max(wqdl, wqdr)));

    
    let sc = sTile[rC + lx];
    let sl = sTile[rC + lx - 1u];
    let sr = sTile[rC + lx + 1u];
    let su = sTile[rU + lx];
    let sd = sTile[rD + lx];
    let sul = sTile[rU + lx - 1u];
    let sur = sTile[rU + lx + 1u];
    let sdl = sTile[rD + lx - 1u];
    let sdr = sTile[rD + lx + 1u];
    let shl = 0.5 * (sc + sl);
    let shr = 0.5 * (sc + sr);
    let shu = 0.5 * (sc + su);
    let shd = 0.5 * (sc + sd);
    let squl = 0.25 * (sc + sl + su + sul);
    let squr = 0.25 * (sc + sr + su + sur);
    let sqdl = 0.25 * (sc + sl + sd + sdl);
    let sqdr = 0.25 * (sc + sr + sd + sdr);
    var loS = min(sc, min(min(shl, shr), min(shu, shd)));
    loS = min(loS, min(min(squl, squr), min(sqdl, sqdr)));
    var hiS = max(sc, max(max(shl, shr), max(shu, shd)));
    hiS = max(hiS, max(max(squl, squr), max(sqdl, sqdr)));

    let tau = gp2.inv1.w; 
    let emMargin = max(3.0 / 255.0, 1.5 * tau);
    let emBadThr = max(7.0 / 255.0, 3.0 * tau);
    let chgThr = max(3.5 / 255.0, 2.2 * tau);
    let okThr = max(4.5 / 255.0, 2.0 * tau);
    let em = max(0.0, max(c - (hiW + emMargin), (loW - emMargin) - c));
    let esHalf = max(0.0, max(c - hiS, loS - c));
    let es = max(0.0, max(c - (hiS + emMargin), (loS - emMargin) - c));

    let gxS = sr - sl;
    let gyS = sd - su;
    let gradS = sqrt(gxS * gxS + gyS * gyS) * 0.5;
    var cr: f32;
    var cl: f32;
    var cd: f32;
    var cu: f32;
    if (tiledVotes) {
      cr = cTile[rC + lx + 1u];
      cl = cTile[rC + lx - 1u];
      cd = cTile[rD + lx];
      cu = cTile[rU + lx];
    } else {
      cr = textureSampleLevel(gCurr2, gSamp2, (p + vec2f(1.0, 0.0)) / vec2f(wF, hF), 0.0).x;
      cl = textureSampleLevel(gCurr2, gSamp2, (p - vec2f(1.0, 0.0)) / vec2f(wF, hF), 0.0).x;
      cd = textureSampleLevel(gCurr2, gSamp2, (p + vec2f(0.0, 1.0)) / vec2f(wF, hF), 0.0).x;
      cu = textureSampleLevel(gCurr2, gSamp2, (p - vec2f(0.0, 1.0)) / vec2f(wF, hF), 0.0).x;
    }
    let gradC = sqrt((cr - cl) * (cr - cl) + (cd - cu) * (cd - cu)) * 0.5;
    let edgeHi = max(gradS, gradC) > (14.0 / 255.0);

    let esOk = es <= okThr;
    if (esOk && gradC > (14.0 / 255.0)) { esOkFlag = 1u; }
    if (valid) {
      isValid = 1u;
      if (esHalf > chgThr) { isChanged = 1u; }
      if (em > emBadThr) {
        isUnsup = 1u;
        if (gp2.dims.z != 0u) {
          let previous = vec2u(round(wp - 0.5));
          isBothUnsup = nearbyUnsupported(previous.x, previous.y);
        }
      }
      let moved = gp2.inv0.w > 0.5;
      if (moved && edgeHi && esOk && em > es + (10.0 / 255.0) && gp2.dims.z != 0u) {
        let word = prevStatBits[wgIdx * 8u + (li >> 5u)];
        if (((word >> (li & 31u)) & 1u) != 0u) {
          isSt3 = 1u;
        }
      }
    }
  }

  storeGate(wgIdx, li, isSt3, isUnsup, isBothUnsup, isChanged, isValid, esOkFlag);
}



fn writeCounts(tileIndex: u32, marks: vec3u, pixels: vec2u) {
  outBlocks[2u * tileIndex] = marks.x | (marks.y << 11u) | (marks.z << 22u);
  outBlocks[2u * tileIndex + 1u] = pixels.x | (pixels.y << 16u);
}

fn storeGate(tileIndex: u32, li: u32, still: u32, unsupported: u32, both: u32, changed: u32, valid: u32, stationary: u32) {
  if (!tiledVotes) {
    wgStatOk[li] = stationary;
    wgUnsupOk[li] = unsupported;
    red0[li] = vec4u(still, unsupported, changed, valid);
    redBoth[li] = both;
    workgroupBarrier();

    if (li < 8u) {
      var maskS = 0u;
      var maskU = 0u;
      let baseI = li * 32u;
      for (var b = 0u; b < 32u; b++) {
        maskS |= (wgStatOk[baseI + b] << b);
        maskU |= (wgUnsupOk[baseI + b] << b);
      }
      currStatBits[tileIndex * 8u + li] = maskS;
      currUnsupBits[tileIndex * 8u + li] = maskU;
    }

    for (var stride = 128u; stride > 0u; stride >>= 1u) {
      if (li < stride) {
        red0[li] += red0[li + stride];
        redBoth[li] += redBoth[li + stride];
      }
      workgroupBarrier();
    }
    if (li == 0u) {
      writeCounts(tileIndex, vec3u(red0[0].xy, redBoth[0]), red0[0].zw);
    }
    return;
  }

  gateFlags[li] = still | (unsupported << 6u) | (both << 12u) |
    (changed << 18u) | (valid << 24u) | (stationary << 30u);
  workgroupBarrier();
  
  if (li < 32u) {
    let word = li / 4u;
    var total = 0u;
    var maskS = 0u;
    var maskU = 0u;
    for (var i = li % 4u; i < 32u; i += 4u) {
      let v = gateFlags[word * 32u + i];
      total += v & 0x3fffffffu;
      maskS |= (v >> 30u) << i;
      maskU |= ((v >> 6u) & 1u) << i;
    }
    gateParts[li] = vec3u(total, maskS, maskU);
  }
  workgroupBarrier();
  if (li < 8u) {
    var count = 0u;
    var region = vec2u(0u);
    for (var i = 0u; i < 4u; i++) {
      let part = gateParts[li * 4u + i];
      count += part.x;
      region |= part.yz;
    }
    wordCounts[li] = count;
    currStatBits[tileIndex * 8u + li] = region.x;
    currUnsupBits[tileIndex * 8u + li] = region.y;
  }
  workgroupBarrier();
  
  if (li == 0u) {
    var first = vec3u(0u);
    var last = vec2u(0u);
    for (var i = 0u; i < 8u; i++) {
      let w = wordCounts[i];
      first += (vec3u(w) >> vec3u(0u, 6u, 12u)) & vec3u(63u);
      last += (vec2u(w) >> vec2u(18u, 24u)) & vec2u(63u);
    }
    writeCounts(tileIndex, first, last);
  }
}


@group(0) @binding(0) var<storage, read> stillA: array<u32>;
@group(0) @binding(1) var<storage, read> stillB: array<u32>;
@group(0) @binding(2) var<storage, read_write> stillOut: array<atomic<u32>>;
@group(0) @binding(3) var<uniform> stillP: vec4u;

var<workgroup> stAcc: array<u32, 256>;

fn readStillA(x: u32, y: u32) -> f32 {
  let i = y * 1920u + x;
  let pair = unpack2x16float(stillA[i >> 1u]);
  return select(pair.x, pair.y, (i & 1u) != 0u);
}

fn readStillB(x: u32, y: u32) -> f32 {
  let i = y * 1920u + x;
  let pair = unpack2x16float(stillB[i >> 1u]);
  return select(pair.x, pair.y, (i & 1u) != 0u);
}

@compute @workgroup_size(16, 16)
fn still1080(@builtin(global_invocation_id) gid: vec3u, @builtin(local_invocation_index) li: u32) {
  var hit = 0u;
  if (gid.x < 958u && gid.y < 538u) {
    let x = gid.x * 2u + 1u;
    let y = gid.y * 2u + 1u;
    let a = readStillA(x, y);
    var loB = 10.0;
    var hiB = -10.0;
    for (var dy = -1; dy <= 1; dy++) {
      let py = u32(i32(y) + dy);
      for (var dx = -1; dx <= 1; dx++) {
        let px = u32(i32(x) + dx);
        let b = readStillB(px, py);
        loB = min(loB, b);
        hiB = max(hiB, b);
      }
    }
    let d = max(0.0, max(a - hiB, loB - a));
    hit = select(0u, 1u, d > (3.0 / 255.0));
  }
  stAcc[li] = hit;
  workgroupBarrier();
  for (var stride = 128u; stride > 0u; stride >>= 1u) {
    if (li < stride) { stAcc[li] += stAcc[li + stride]; }
    workgroupBarrier();
  }
  if (li == 0u && stAcc[0] != 0u) {
    atomicAdd(&stillOut[stillP.x], stAcc[0]);
  }
}


struct GraphicMarkParams {
  fwd0: vec4f,
  fwd1: vec4f,
  inv0: vec4f,
  inv1: vec4f,
  info: vec4u,
}

struct GraphicCountParams {
  at: u32,
  back: u32,
  front: u32,
  side: u32,
}

@group(0) @binding(0) var<storage, read> gmLumaA: array<u32>;
@group(0) @binding(1) var<storage, read> gmLumaB: array<u32>;
@group(0) @binding(2) var<storage, read_write> gmList: array<u32>;
@group(0) @binding(3) var<uniform> gmP: GraphicMarkParams;

fn readGmA(x: u32, y: u32) -> f32 {
  let i = y * 1920u + x;
  let pair = unpack2x16float(gmLumaA[i >> 1u]);
  return select(pair.x, pair.y, (i & 1u) != 0u);
}

fn readGmB(x: u32, y: u32) -> f32 {
  let i = y * 1920u + x;
  let pair = unpack2x16float(gmLumaB[i >> 1u]);
  return select(pair.x, pair.y, (i & 1u) != 0u);
}

fn shape1(own: f32, l: f32, r: f32, u: f32, d: f32) -> vec4f {
  return vec4f(r - l, d - u, own - 0.5 * (l + r), own - 0.5 * (u + d));
}

fn roughGmB(tx: f32, ty: f32, refVal: f32) -> f32 {
  let cx = i32(round(tx));
  let cy = i32(round(ty));
  var lo = 10.0;
  var hi = -10.0;
  for (var dy = -1; dy <= 1; dy++) {
    let py = u32(cy + dy);
    for (var dx = -1; dx <= 1; dx++) {
      let px = u32(cx + dx);
      let v = readGmB(px, py);
      lo = min(lo, v);
      hi = max(hi, v);
    }
  }
  return max(0.0, max(refVal - hi, lo - refVal));
}

fn roughGmA(bx: f32, by: f32, refVal: f32) -> f32 {
  let cx = i32(round(bx));
  let cy = i32(round(by));
  var lo = 10.0;
  var hi = -10.0;
  for (var dy = -1; dy <= 1; dy++) {
    let py = u32(cy + dy);
    for (var dx = -1; dx <= 1; dx++) {
      let px = u32(cx + dx);
      let v = readGmA(px, py);
      lo = min(lo, v);
      hi = max(hi, v);
    }
  }
  return max(0.0, max(refVal - hi, lo - refVal));
}

@compute @workgroup_size(16, 16)
fn markGraphic1080(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x < 1u || gid.x >= 1919u || gid.y < 1u || gid.y >= 1079u) { return; }
  let x = gid.x;
  let y = gid.y;
  let own = readGmA(x, y);
  let other = readGmB(x, y);
  let sa = shape1(own, readGmA(x - 1u, y), readGmA(x + 1u, y), readGmA(x, y - 1u), readGmA(x, y + 1u));
  let sb = shape1(other, readGmB(x - 1u, y), readGmB(x + 1u, y), readGmB(x, y - 1u), readGmB(x, y + 1u));
  let aa = dot(sa, sa);
  let bb = dot(sb, sb);
  let ab = dot(sa, sb);
  let off = gmP.fwd0.w;
  if (min(aa, bb) <= off * off || ab * abs(ab) < 0.9 * aa * bb) { return; }
  let xf = f32(x);
  let yf = f32(y);
  let apart = abs(own - other);
  let tx = gmP.fwd0.x * xf + gmP.fwd0.y * yf + gmP.fwd0.z;
  let ty = gmP.fwd1.x * xf + gmP.fwd1.y * yf + gmP.fwd1.z;
  var mark = tx >= 1.5 && tx <= 1917.5 && ty >= 1.5 && ty <= 1077.5 && (roughGmB(tx, ty, own) - apart) > off;
  if (!mark) {
    let bx = gmP.inv0.x * xf + gmP.inv0.y * yf + gmP.inv0.z;
    let by = gmP.inv1.x * xf + gmP.inv1.y * yf + gmP.inv1.z;
    mark = bx >= 1.5 && bx <= 1917.5 && by >= 1.5 && by <= 1077.5 && (roughGmA(bx, by, other) - apart) > off;
  }
  if (mark) {
    gmList[y * 1920u + x] |= (1u << gmP.info.x);
  }
}

@group(0) @binding(0) var<storage, read> gcList: array<u32>;
@group(0) @binding(1) var<storage, read_write> gcCounts: array<atomic<u32>>;
@group(0) @binding(2) var<uniform> gcP: GraphicCountParams;

var<workgroup> gcFound: atomic<u32>;
var<workgroup> gcLast: atomic<u32>;

@compute @workgroup_size(16, 16)
fn countGraphic1080(@builtin(global_invocation_id) gid: vec3u, @builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) li: u32) {
  if (li == 0u) {
    atomicStore(&gcFound, 0u);
    atomicStore(&gcLast, 0u);
  }
  workgroupBarrier();
  if (gid.x < 1920u && gid.y < 1080u) {
    let word = gcList[gid.y * 1920u + gid.x];
    let two = word & (word >> 1u);
    let three = two & (two >> 1u);
    if (select((two & gcP.at) | three, word, gcP.at == 0u) != 0u) { atomicAdd(&gcFound, 1u); }
    if (((two & gcP.back) | (three & gcP.front) | (three & (three >> 1u) & gcP.side)) != 0u) { atomicAdd(&gcLast, 1u); }
  }
  workgroupBarrier();
  if (li == 0u) {
    let pixels = atomicLoad(&gcFound);
    if (pixels > 13u) {
      let block = wid.y * 120u + wid.x;
      atomicAdd(&gcCounts[0], pixels);
      atomicOr(&gcCounts[2u + (block >> 5u)], 1u << (block & 31u));
    }
    let lng = atomicLoad(&gcLast);
    if (lng > 13u) { atomicAdd(&gcCounts[1], lng); }
  }
}


struct PeriodicParams {
  prev0: vec4f,
  prev1: vec4f,
  next0: vec4f,
  next1: vec4f,
  info: vec4u,
}

@group(0) @binding(0) var<storage, read> perPrev: array<u32>;
@group(0) @binding(1) var<storage, read> perCurr: array<u32>;
@group(0) @binding(2) var<storage, read> perNext: array<u32>;
@group(0) @binding(3) var<storage, read_write> perCounts: array<atomic<u32>>;
@group(0) @binding(4) var<uniform> perU: PeriodicParams;

var<workgroup> perRed: array<vec3u, 256>;

fn readPerPrev(x: u32, y: u32) -> f32 {
  let i = y * 1920u + x;
  let pair = unpack2x16float(perPrev[i >> 1u]);
  return select(pair.x, pair.y, (i & 1u) != 0u);
}

fn readPerCurr(x: u32, y: u32) -> f32 {
  let i = y * 1920u + x;
  let pair = unpack2x16float(perCurr[i >> 1u]);
  return select(pair.x, pair.y, (i & 1u) != 0u);
}

fn readPerNext(x: u32, y: u32) -> f32 {
  let i = y * 1920u + x;
  let pair = unpack2x16float(perNext[i >> 1u]);
  return select(pair.x, pair.y, (i & 1u) != 0u);
}

fn biPerPrev(fx: f32, fy: f32) -> f32 {
  let x = clamp(fx, 0.0, 1919.0);
  let y = clamp(fy, 0.0, 1079.0);
  let x0 = min(u32(floor(x)), 1918u);
  let y0 = min(u32(floor(y)), 1078u);
  let tx = x - f32(x0);
  let ty = y - f32(y0);
  let v00 = readPerPrev(x0, y0);
  let v10 = readPerPrev(x0 + 1u, y0);
  let v01 = readPerPrev(x0, y0 + 1u);
  let v11 = readPerPrev(x0 + 1u, y0 + 1u);
  return mix(mix(v00, v10, tx), mix(v01, v11, tx), ty);
}

fn biPerNext(fx: f32, fy: f32) -> f32 {
  let x = clamp(fx, 0.0, 1919.0);
  let y = clamp(fy, 0.0, 1079.0);
  let x0 = min(u32(floor(x)), 1918u);
  let y0 = min(u32(floor(y)), 1078u);
  let tx = x - f32(x0);
  let ty = y - f32(y0);
  let v00 = readPerNext(x0, y0);
  let v10 = readPerNext(x0 + 1u, y0);
  let v01 = readPerNext(x0, y0 + 1u);
  let v11 = readPerNext(x0 + 1u, y0 + 1u);
  return mix(mix(v00, v10, tx), mix(v01, v11, tx), ty);
}

fn rough025Prev(fx: f32, fy: f32, a: f32) -> f32 {
  var lo = 10.0;
  var hi = -10.0;
  for (var oy = -1; oy <= 1; oy++) {
    let sy = fy + 0.25 * f32(oy);
    for (var ox = -1; ox <= 1; ox++) {
      let v = biPerPrev(fx + 0.25 * f32(ox), sy);
      lo = min(lo, v);
      hi = max(hi, v);
    }
  }
  return max(0.0, max(a - hi, lo - a));
}

fn rough025Next(fx: f32, fy: f32, a: f32) -> f32 {
  var lo = 10.0;
  var hi = -10.0;
  for (var oy = -1; oy <= 1; oy++) {
    let sy = fy + 0.25 * f32(oy);
    for (var ox = -1; ox <= 1; ox++) {
      let v = biPerNext(fx + 0.25 * f32(ox), sy);
      lo = min(lo, v);
      hi = max(hi, v);
    }
  }
  return max(0.0, max(a - hi, lo - a));
}

@compute @workgroup_size(16, 16)
fn periodic1080(@builtin(global_invocation_id) gid: vec3u, @builtin(local_invocation_index) li: u32) {
  var isPer = 0u;
  var isStat = 0u;
  var isValid = 0u;
  if (gid.x < 958u && gid.y < 538u) {
    let x = gid.x * 2u + 1u;
    let y = gid.y * 2u + 1u;
    let xf = f32(x);
    let yf = f32(y);
    let px = perU.prev0.x * xf + perU.prev0.y * yf + perU.prev0.z;
    let py = perU.prev1.x * xf + perU.prev1.y * yf + perU.prev1.z;
    let nx = perU.next0.x * xf + perU.next0.y * yf + perU.next0.z;
    let ny = perU.next1.x * xf + perU.next1.y * yf + perU.next1.z;
    if (px >= 2.0 && px <= 1917.0 && py >= 2.0 && py <= 1077.0 && nx >= 2.0 && nx <= 1917.0 && ny >= 2.0 && ny <= 1077.0) {
      isValid = 1u;
      let a = readPerCurr(x, y);
      let sPrev = readPerPrev(x, y);
      let sNext = readPerNext(x, y);
      let thr = perU.prev0.w;
      let perThr = perU.prev1.w;
      if (abs(a - sPrev) < thr && abs(a - sNext) < thr) {
        let wPrev = biPerPrev(px, py);
        let wNext = biPerNext(nx, ny);
        if (abs(a - wPrev) < thr && abs(a - wNext) < thr) {
          let hPrev = biPerPrev(0.5 * (xf + px), 0.5 * (yf + py));
          let hNext = biPerNext(0.5 * (xf + nx), 0.5 * (yf + ny));
          if (abs(hPrev - sPrev) > perThr && abs(hNext - sNext) > perThr) {
            isPer = 1u;
          }
        } else {
          let provP = abs(a - wPrev) > 2.0 * thr && rough025Prev(px, py, a) >= thr;
          let provN = abs(a - wNext) > 2.0 * thr && rough025Next(nx, ny, a) >= thr;
          if (provP || provN) {
            isStat = 1u;
          }
        }
      }
    }
  }
  perRed[li] = vec3u(isPer, isStat, isValid);
  workgroupBarrier();
  for (var stride = 128u; stride > 0u; stride >>= 1u) {
    if (li < stride) { perRed[li] += perRed[li + stride]; }
    workgroupBarrier();
  }
  if (li == 0u) {
    let base = perU.info.x * 4u;
    if (perRed[0].x != 0u) { atomicAdd(&perCounts[base], perRed[0].x); }
    if (perRed[0].y != 0u) { atomicAdd(&perCounts[base + 1u], perRed[0].y); }
    if (perRed[0].z != 0u) { atomicAdd(&perCounts[base + 2u], perRed[0].z); }
  }
}
`,Js=960,Ys=540,Xs=[[960,540],[480,270],[240,135],[120,68]],Zs=30,Qs=17,$s=1020,ec=60,tc=34,nc=16320,rc=8160,ic=4080,ac=16320,oc=$s*16,sc=oc,cc=36720,lc=.1494,uc=958,dc=538,fc=2e-4,pc=`the sampled colours show too little motion`,mc=([e,t,n,r,i,a],o)=>[e,t,o*n+(1-e-t)/2,r,i,o*a+(1-i-r)/2],hc=([e,t,n,r,i,a])=>{let o=e*i-t*r;if(Math.abs(o)<1e-12)return[1,0,0,0,1,0];let s=1/o;return[i*s,-t*s,(t*a-i*n)*s,-r*s,e*s,(r*n-e*a)*s]},gc=(e,t)=>[e[0]*t[0]+e[1]*t[3],e[0]*t[1]+e[1]*t[4],e[0]*t[2]+e[1]*t[5]+e[2],e[3]*t[0]+e[4]*t[3],e[3]*t[1]+e[4]*t[4],e[3]*t[2]+e[4]*t[5]+e[5]],_c=e=>{let t=0;for(let[n,r]of[[0,0],[Js,0],[0,Ys],[Js,Ys]]){let i=e[0]*n+e[1]*r+e[2]-n,a=e[3]*n+e[4]*r+e[5]-r,o=i*i+a*a;o>t&&(t=o)}return Math.sqrt(t)*2},vc=(e,t,n,r)=>{let i=!(t&1),a=t>>1,o=e,s=n,c=0,l=8*t;for(;t>1;){if(l<t){let e=o.subarray(c,c+t).sort();return i?.5*(e[a-1]+e[a]):e[a]}l-=t;let e=o[c],u=o[c+(t>>1)],d=o[c+t-1],f=e<u?u<d?u:e<d?d:e:e<d?e:u<d?d:u,p=0,m=t-1;for(let e=c;e<c+t;e++){let t=o[e];s[p]=t,s[m]=t,p+=Number(t<f),m-=Number(t>f)}if(a<p)c=0,t=p;else if(a>m&&(!i||a>m+1))a-=m+1,t-=m+1,c=m+1;else if(i&&a===p){let e=s[0];for(let t=1;t<p;t++)e=Math.max(e,s[t]);return .5*(e+f)}else if(i&&a===m+1){let e=s[a];for(let n=a+1;n<t;n++)e=Math.min(e,s[n]);return .5*(f+e)}else return f;o=s,s=o===n?r:n}return o[c]},yc=(e,t,n,r,i,a=.75)=>{let o=new Float32Array(i),s=new Float32Array(i),c=1/0,l=-1/0,u=1/0,d=-1/0;for(let a=0;a<i;a++)o[a]=n[a]-e[a],s[a]=r[a]-t[a],c=Math.min(c,o[a]),l=Math.max(l,o[a]),u=Math.min(u,s[a]),d=Math.max(d,s[a]);let f=a*a,p=Math.max(1,Math.floor(i/80)),m=l-c,h=d-u,g=m*m+h*h,_=g<=.35*.35&&g<=f,v=new Float32Array(i),y=new Float32Array(i),b=Number.isFinite(g),x=_?o[0]:b&&vc(o,i,v,y)||Ro(o,i),S=_?s[0]:b&&vc(s,i,v,y)||Ro(s,i),C=x,w=S,T=0,E=0,D=i<=$s&&a>=.1&&a<=1&&Number.isFinite(g),O=new Uint32Array(Math.ceil(i/4)),k=0,A=0,j=0,M=0,N=0,P=.1*a,F=0,I=0,L=0;if(!_)for(let e=0;e<i;e++){let t=o[e]-x,n=s[e]-S,r=t*t+n*n,i=r<=f,c=i?Math.sqrt(r):a;if(i||T++,E+=c,k!==O.length){if(r>.5*f)O[k++]=e;else if(r===0)j++;else{let e=t/c,r=n/c;A+=c,M+=e,N+=r;let i=.5/(c+P);F+=i*e*e,I+=i*e*r,L+=i*r*r}}}let R=i-T,z=D&&T*10>i&&j*2<i;if(z)for(let e=0;e<i;e+=4*p){let t=e+p<i?e+p:e,n=e+2*p<i?e+2*p:e,r=e+3*p<i?e+3*p:e,a=o[e],c=s[e],l=o[t],u=s[t],d=o[n],m=s[n],h=o[r],g=s[r],_=0,y=0,b=0,x=0;for(let e=0;e<i;e++){let t=o[e],n=s[e],r=t-a,i=n-c;_+=Number(r*r+i*i<=f);let p=t-l,v=n-u;y+=Number(p*p+v*v<=f);let S=t-d,C=n-m;b+=Number(S*S+C*C<=f);let w=t-h,T=n-g;x+=Number(w*w+T*T<=f)}v[e]=_,v[t]=y,v[n]=b,v[r]=x,R=Math.max(R,_,y,b,x)}candidates:for(let e=_?i:0;e<i;e+=p){if(z&&v[e]<R)continue;let t=o[e],n=s[e];if(t===C&&n===w)continue;if(T<=k){let e=0,r=0;for(let i=0;i<k;i++){let a=O[i],c=o[a]-t,l=s[a]-n,u=c*c+l*l;if(u<=f)r+=Math.sqrt(u);else if(++e>T)continue candidates}if(D&&e===T){let o=t-x,s=n-S,c=Math.sqrt(o*o+s*s),l=o*o*L-2*o*s*I+s*s*F,u=A+j*c-o*M-s*N+(c<=P?l:P/c*l);if(c<=2*a&&e*a+r+u>E+i*a*1e-9)continue}}let r=0,c=0;for(let e=0;e<i;e++){let i=o[e]-t,l=s[e]-n,u=i*i+l*l;if(u<=f)c+=Math.sqrt(u);else{if(++r>T)continue candidates;c+=a}}(r<T||r===T&&c<E)&&(T=r,E=c,C=t,w=n)}for(let e=0;e<3;e++){let e=0,t=0,n=0;for(let r=0;r<i;r++){let i=o[r]-C,a=s[r]-w,c=i*i+a*a;if(c<=f){let i=c<=.35*.35?1:.35/Math.sqrt(c);e+=o[r]*i,t+=s[r]*i,n+=i}}n>0&&(C=e/n,w=t/n)}let B=new Uint8Array(i),V=0,H=0;for(let e=0;e<i;e++){let t=o[e]-C,n=s[e]-w,r=t*t+n*n;r<=f?(B[e]=1,v[V++]=Math.sqrt(r),H+=r):(B[e]=0,H+=f)}return{m:[1,0,C,0,1,w],mask:B,inliers:V,medErr:V>0?vc(v,V,y,o):99,sumSq:H}},bc=e=>{for(let t=0;t<4;t++){let n=t;for(let r=t+1;r<4;r++)Math.abs(e[r][t])>Math.abs(e[n][t])&&(n=r);if(Math.abs(e[n][t])<1e-12)return;let r=e[t];e[t]=e[n],e[n]=r;let i=e[t][t];for(let n=t+1;n<4;n++){let r=e[n][t]/i;if(r!==0)for(let i=t;i<=4;i++)e[n][i]=e[n][i]-r*e[t][i]}}let t=[0,0,0,0];for(let n=3;n>=0;n--){let r=e[n][4];for(let i=n+1;i<4;i++)r-=e[n][i]*t[i];t[n]=r/e[n][n]}return t},xc=(e,t,n,r,i,a=.75,o,s)=>{if(i<12)return;let c=a*a,l=i-11,u,d=new Uint32Array(i),f=Js*.5,p=Ys*.5,m=s?.m[2]??0,h=s?.m[5]??0,g=i;if(s&&a===.75&&s.inliers>=.75*i&&Math.abs(m)<=Js&&Math.abs(h)<=Ys){let a=0;for(let o=0;o<i;o++){let i=e[o],s=t[o],c=i+m-n[o],l=s+h-r[o];c*c+l*l<=.09&&i>=0&&i<=Js&&s>=0&&s<=Ys?d[--g]=o:d[a++]=o}}else for(let e=0;e<i;e++)d[e]=e;let _=Math.min(160,Math.floor(i*(i-1)/2)),v=!1,y=0,b=0,x=0,S=0,C=(a,o,s,d,f,p)=>{for(;f<i&&p<l;){let u=Math.min(i,f+l-p);for(;f<u;f++){let i=a*e[f]-o*t[f]+s-n[f],l=o*e[f]+a*t[f]+d-r[f];p+=Number(!(i*i+l*l<=c))}}p<l&&(l=p,u=[a,-o,s,o,a,d])},w=Math.max(1,Math.floor(i/17)),T=Math.max(1,Math.floor(i/2));candidates:for(let a=0;a<_&&l>0;a++){let o=a*w%i,s=(o+T+a*7%Math.max(1,i-1))%i;if(o===s)continue;let _=e[s]-e[o],E=t[s]-t[o],D=_*_+E*E;if(D<400)continue;let O=n[s]-n[o],k=r[s]-r[o],A=(_*O+E*k)/D,j=(_*k-E*O)/D,M=Math.sqrt(A*A+j*j);if(Math.abs(M-1)>.15||A<0||Math.abs(j)>M*lc)continue;let N=n[o]-(A*e[o]-j*t[o]),P=r[o]-(j*e[o]+A*t[o]),F=0;if(a>=4&&l*3>=i){if(!v){v=!0,y=A,b=j,x=N,S=P;continue}let i=0,a=l;for(let o=0;o<a;o++){let a=e[o],s=t[o],l=n[o],u=r[o],d=y*a-b*s+x-l,f=b*a+y*s+S-u;i+=Number(!(d*d+f*f<=c));let p=A*a-j*s+N-l,m=j*a+A*s+P-u;F+=Number(!(p*p+m*m<=c))}C(y,b,x,S,a,i),C(A,j,N,P,a,F),v=!1;continue}{for(;F<l;){let i=d[F],a=A*e[i]-j*t[i]+N-n[i],o=j*e[i]+A*t[i]+P-r[i];if(a*a+o*o<=c)break;F++}if(F>=l)continue;let a=i;if(g<i){let e=A-1,t=N-m+f*e-p*j,n=P-h+p*e+f*j;Math.sqrt(t*t+n*n)+Math.sqrt(303300*(e*e+j*j))<=.449&&(a=g)}for(let i=F+1;i<a;i++){let a=d[i],o=A*e[a]-j*t[a]+N-n[a],s=j*e[a]+A*t[a]+P-r[a];if(!(o*o+s*s<=c)){if(++F>=l)continue candidates;i>=g||(d[i]=d[F-1],d[F-1]=a)}}}l=F,u=[A,-j,N,j,A,P]}if(v&&C(y,b,x,S,0,0),!u)return;let E=u;for(let a=0;a<2;a++){let a=0,o=0,s=0,l=0,u=0,d=0,m=0,h=0,g=0,_=0;for(let v=0;v<i;v++){let i=e[v],y=t[v],b=E[0]*i+E[1]*y+E[2]-n[v],x=E[3]*i+E[4]*y+E[5]-r[v],S=b*b+x*x;if(S<=c){_++;let e=S<=.35*.35?1:.35/Math.sqrt(S),t=i-f,c=y-p,b=n[v]-f,x=r[v]-p,C=t*t+c*c;a+=e*C,o+=e*t,s+=e*c,l+=-e*c,u+=e,d+=e*(t*b+c*x),m+=e*(-c*b+t*x),h+=e*b,g+=e*x}}if(_<12)return;let v=bc([[a,0,o,s,d],[0,a,l,o,m],[o,l,u,0,h],[s,o,0,u,g]]);if(!v)return;let y=v[0],b=v[1],x=v[2]+f-y*f+b*p,S=v[3]+p-b*f-y*p;E=[y,-b,x,b,y,S]}let D=Math.sqrt(E[0]*E[0]+E[3]*E[3]),O=Math.abs(D-1);if(O>.15||E[0]<0||Math.abs(E[3])>D*lc)return;let k=E[3]/D;if(o!==void 0&&!(O>o||Math.abs(k)>o))return;let A=new Uint8Array(i),j=new Float32Array(i),M=0,N=0;for(let a=0;a<i;a++){let i=E[0]*e[a]+E[1]*t[a]+E[2]-n[a],o=E[3]*e[a]+E[4]*t[a]+E[5]-r[a],s=i*i+o*o;s<=c?(A[a]=1,j[M++]=Math.sqrt(s),N+=s):(A[a]=0,N+=c)}if(!(M<12))return{m:E,mask:A,inliers:M,scale:D,sinAngle:k,medErr:Ro(j,M),sumSq:N}},Sc=(e,t,n,r=!1)=>e>=(n?.008:.012)||n&&!r&&e+t>=.008?`layers are switched off: stationary detail holds still over one moving track`:void 0,Cc=(e,t,n,r,i,a)=>{if(e.lowCorners||e.isSim||e.inl<.75||e.step1080<10||t<6)return!1;let o=0,s=0,c=Js,l=0,u=Ys,d=0,f=Js,p=0,m=Ys,h=0;for(let g=0;g<t;g++){let t=n[g],_=r[g],v=i[g]-t,y=a[g]-_,b=v*v+y*y;if(!(b>=1&&16*b<=e.step1080*e.step1080))continue;o++;let x=-(v*e.dx1080+y*e.dy1080);x>0&&x*x>=56.25*b&&(s++,f=Math.min(f,Math.max(c,t)),p=Math.max(p,Math.min(l,t)),m=Math.min(m,Math.max(u,_)),h=Math.max(h,Math.min(d,_)),c=Math.min(c,t),l=Math.max(l,t),u=Math.min(u,_),d=Math.max(d,_))}return s>=6&&s*2>o&&p-f>=64&&h-m>=64},wc=`no moving track was found`,Tc=e=>Math.round(e.ok*e.inl),Ec=(e,t)=>e<120||t<Math.max(40,Math.floor(.45*e)),Dc=(e,t,n,r,i)=>(n!==0||r!==0)&&!Ec(e,t)&&i&&i.inliers>=40&&Math.abs(i.m[2]-n)<=4&&Math.abs(i.m[5]-r)<=4?i.inliers:0,Oc=(e,t,n)=>{let r=0,i=0;for(let a=0;a<=t.length;a++){let o=t[a];if(o&&o.cornerStep1080<=1/64&&o.inl>=.9&&o.ok>=40&&!o.lowCorners&&n[a].changedShare<fc){let t=e[9*(a+1)+2]-e[9*r+2],n=e[9*(a+1)+5]-e[9*r+5];i=Math.max(i,t*t+n*n);continue}let s=(t[r-1]?.cornerStep1080??0)>=2,c=(o?.cornerStep1080??0)>=2;if(a-r>=4&&i<=1/1024&&(s||c)&&(!s||r<2||t[r-2].cornerStep1080>1/64)&&(!c||a+1===t.length||t[a+1].cornerStep1080>1/64))for(let t=r+1;t<=a;t++)e[9*t+2]=e[9*r+2],e[9*t+5]=e[9*r+5];r=a+1,i=0}},kc=e=>e.changedShare>=.02&&e.changedShare<.35,Ac=(e,t)=>!e.lowCorners&&e.inl>=.75&&Tc(e)>=20&&e.cornerStep1080<.15&&t.changedShare<.001,jc=(e,t,n,r)=>{if(n<2||n+2>=e.length||e.length!==t.length)return!1;let i=e[n],a=t[n];if(i.lowCorners||i.opposed||!(i.cornerStep1080<=150&&a.emShare>=.02&&kc(a)))return!1;if(i.isSim){if(r?.[0]!==0||r[1]!==0||!(i.inl<.25&&i.cornerStep1080>=12&&i.dragRatio>.5))return!1;for(let r=n-2;r<=n+2;r++){if(r===n)continue;let i=e[r];if(i.lowCorners||i.opposed||!(i.inl>=.75&&Tc(i)>=20&&i.cornerStep1080<1.5&&t[r].changedShare<.02))return!1}return!0}if(i.secRigid||!(i.cornerStep1080>=1.5&&i.inl<.15&&Tc(i)<8))return!1;for(let r=1;r<=2;r++)if(!Ac(e[n-r],t[n-r])||!Ac(e[n+r],t[n+r]))return!1;let o=n=>n>=0&&n<e.length&&!e[n].lowCorners&&e[n].cornerStep1080<.45&&kc(t[n]);return o(n-3)||o(n+3)},Mc=(e,t,n)=>{if(n>=1.2)return!0;let r=e[t];for(let n=t-1;n>=Math.max(0,t-2);n--)r=gc(r,e[n]);return _c(r)>=.7},Nc=(e,t)=>Math.fround(e)>Math.fround(t)?`layers are switched off: independent motion over ${vi(t)}`:`layers are switched off: motion outside the camera track`,Pc=(e,t,n)=>{let r=e[n],i=e[n+1];return r&&i&&r.step1080>=75&&i.step1080>=75&&!r.isSim&&!i.isSim&&t[n].emWin*3>1024&&t[n+1].emWin*3>1024&&t[n+1].bothWin>128&&r.dx1080*i.dx1080+r.dy1080*i.dy1080>=.9*r.step1080*i.step1080},Fc=(e,t,n,r,i,a,o=0,s=[0,t.length],c=!1)=>{let l=t.length,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0,S=0,C=/* @__PURE__ */ new Map,w=[],D=[],O=[],k=[];for(let e=0;e<l;e++){let r=t[e],i=n[e];if(r.opposed&&e>s[0]&&e<s[1]){let n=t[e-1];n.opposed&&n.dx1080*r.dx1080+n.dy1080*r.dy1080>0&&u++}r.lowCorners&&p++;let a=r.lowCorners&&i.changedShare>=.35;if(a&&d++,b=Math.max(b,r.cornerStep1080),x=Math.max(x,i.changedShare),k.push(i.changedShare),S+=i.bothUnsupShare,r.cornerStep1080>=.5&&_++,r.cornerStep1080>=.5&&(D.push(i.emShare),e>0&&O.push(i.bothUnsupShare)),r.cornerStep1080<.45&&v++,r.cornerStep1080>=1.5&&w.push(r.inl),e>0){let n=t[e-1].cornerStep1080;(n<.45&&r.cornerStep1080>=1.2||n>=1.2&&r.cornerStep1080<.45)&&y++}(i.emWin>100||r.cornerStep1080>=.5)&&h++;let o=r.cornerStep1080>=.8&&r.secRigid&&i.emWin>100&&i.bothUnsupShare>=.015;o&&m++;let c=r.cornerStep1080>=.8&&i.st3Win>100;c&&g++;let l=r.cornerStep1080>=10&&i.emWin>512&&i.emShare>=.03,T=r.cornerStep1080>=10&&i.bothWin>512&&(r.secRigid||t[e-1]?.secRigid&&n[e-1].bothWin>512||t[e+1]?.secRigid&&n[e+1].bothWin>512),E=r.step1080>=75&&(Pc(t,n,e-1)||Pc(t,n,e)),A=r.inl<.6,j=A&&i.bothWin>180,M=r.dragRatio>.35&&r.dragJudged>=10&&i.emWin>120;(r.redraw||a||r.cornerStep1080>150||o||c||j||M)&&f++;let N=[];if(r.cornerStep1080>150&&N.push(`jump`),(o||T||l&&r.secRigid&&A)&&N.push(`secondary`),c&&N.push(`carried`),(j||l&&r.inl<.15||E)&&N.push(`blob`),M&&N.push(`dragged`),r.redraw||a){let t=r.redraw?`unverified camera step on a redraw`:`unverified camera step at a cut`;C.set(e,{why:t,required:!0,flags:N})}else N.length&&C.set(e,{why:`fast gate flagged pair`,flags:N})}let A=l>0?_/l:0,j=l>0?v/l:0,M=l>1?y/(l-1):0,N=w.length?w.slice().sort((e,t)=>e-t)[w.length>>1]:1,P=l>0?g/l:0,F=l>0?C.size/l:0,I=l>0?S/l:0,L=D.slice().sort((e,t)=>e-t),R=L.length?L[L.length>>1]:0,z=L.length?L[Math.min(L.length-1,Math.floor(.75*L.length))]:0,B=O.slice().sort((e,t)=>e-t),V=B.length>>1,H=B.length?B.length&1?B[V]:.5*(B[V-1]+B[V]):0,U=B.length?B[Math.min(B.length-1,Math.floor(.75*B.length))]:0,W=k.slice().sort((e,t)=>e-t),G=W.length?W[Math.min(W.length-1,Math.floor(.75*W.length))]:0,K=Math.min(5,Math.max(2,Math.ceil(.3*Math.max(1,h)))),q=l>0?i/l:0,J=a===void 0?x<T:a<fc,Y,X=!1,Z=c?E:Fo;if(e<5)Y=`short`;else if(d>=Math.max(1,Math.floor(.15*l)))Y=`cuts`;else if(r<.5||l>=10&&_<2||A<.08&&b<2&&m===0&&P<.25)Y=`still camera`;else if(J)Y=pc;else if(M>.45&&j>.35&&N<.82||M>.25&&j>.3&&N<.85)Y=`stepped animation`;else if(w.length>=1&&(N<.55&&!(H<.004&&R<.005&&z<.02&&j<.3&&P<.05&&(q>=.5||b>=5))||N<.65&&z>=.02))Y=wc;else if(O.length>=1&&H>=.016||o===0&&D.length>=3&&R>=.022&&N<.95){let e=Math.max(H,R);Math.fround(e)>=Math.fround(I)&&(I=e),Y=Nc(I,Z),X=!0}else m>=K&&(m/Math.max(1,h)>=.25||m>=.12*l)?Y=`stationary detail contradicts the camera motion`:2*f>l&&(Y=`over half held`);let ee=!Y;!Y&&u>=6&&2*u>s[1]-s[0]?(Y=`foreground moves against the camera`,X=!0):!Y&&Math.fround(I)>=Math.fround(Z)&&(Y=Nc(I,Z),X=!0);let te={count:e,nPairs:l,fastest:Number(r.toFixed(3)),maxChangedShare:Number(x.toFixed(5)),p75ChangedShare:Number(G.toFixed(5)),medMovingEmShare:Number(R.toFixed(5)),p75MovingEmShare:Number(z.toFixed(5)),medMovingBothShare:Number(H.toFixed(5)),p75MovingBothShare:Number(U.toFixed(5)),secHits:m,activePairs:h,st3BadFrac:Number(P.toFixed(4)),medJumpInl:Number(N.toFixed(4)),steppedRatio:Number(M.toFixed(4)),restFrac:Number(j.toFixed(4)),heldFrac:Number(F.toFixed(4)),simFrac:Number(q.toFixed(4)),cuts:d,rawLowCorners:p,maxStill1080Share:Number((a??x).toFixed(6)),graphicPixels:0,zoneBlocks:0,refuse:Y??null};return{refuse:Y,checkPeriodic:ee,isLayersRefusal:X,independentShare:I,heldPairs:C,secHits:m,activePairs:h,diag:te}},Ic=e=>Xs.map(([t,n])=>e.createTexture({size:[t,n],format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING})),Lc=e=>[e[0],e[1],e[2],e[3],e[4],e[5],0,0,1],Rc=({device:e,adapter:t})=>{let n=t?.info,r=n?.vendor===`amd`&&(n.architecture===`rdna-2`||n.architecture===`rdna-3`),i={tiledVotes:Number(r)};return Promise.all([At(e,`fast lumaTo540`,qs,{},`lumaTo540`),At(e,`fast pyrDown`,qs,{},`pyrDown`),At(e,`fast contrastNorm`,qs,{},`contrastNorm`),At(e,`fast harrisBuckets`,qs,{},`harrisBuckets`),At(e,`fast pyrlkFB`,qs,{},`pyrlkFB`),At(e,`fast tileMean540`,qs,i,`tileMean540`),At(e,`fast gate540`,qs,i,`gate540`),At(e,`fast still1080`,qs,{},`still1080`),At(e,`fast markGraphic1080`,qs,{},`markGraphic1080`),At(e,`fast countGraphic1080`,qs,{},`countGraphic1080`),At(e,`fast periodic1080`,qs,{},`periodic1080`)])},zc=async(e,t)=>{let{device:n}=e,[r,i,a,o,s,c,l,u,d,f,p]=await Rc(e),m=n.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),h=Ic(n),g=Ic(n),_=Ic(n),v=Ic(n),y=h.map(e=>e.createView()),b=g.map(e=>e.createView()),C=_.map(e=>e.createView()),w=v.map(e=>e.createView()),T=[1,2,3].map(e=>Lt(n,new Uint32Array([Xs[e-1][0],Xs[e-1][1],Xs[e][0],Xs[e][1]]))),E=Lt(n,new Uint32Array([Js,Ys,Js,Ys])),D=n.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),O=/* @__PURE__ */ new Float32Array(4),k=Q(n,oc),A=Q(n,oc),j=n.createBuffer({size:cc,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),M=Q(n,12240),N=Q(n,nc*4),P=Q(n,nc*4),F=Q(n,nc*4),I=Q(n,nc*4),L=Q(n,ac),R=n.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),z=/* @__PURE__ */ new ArrayBuffer(48),B=new Float32Array(z),V=new Uint32Array(z),H=n.createBuffer({size:32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST}),U=Array.from({length:8},(e,t)=>Lt(n,new Uint32Array([t,0,0,0]))),W=n.createBuffer({size:x*S*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),G=n.createBuffer({size:1032,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST}),K=n.createBuffer({size:1032,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),q=Array.from({length:30},()=>n.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})),J=n.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),Y=/* @__PURE__ */ new ArrayBuffer(80),X=new Float32Array(Y),Z=new Uint32Array(Y),ee=/* @__PURE__ */ new Uint32Array(4),te=n.createBuffer({size:64,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST}),ne=n.createBuffer({size:64,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),re=Array.from({length:4},()=>n.createBuffer({size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})),ie=/* @__PURE__ */ new ArrayBuffer(80),ae=new Float32Array(ie),oe=new Uint32Array(ie),se=async e=>{let{data:r}=await yr(n,e,t);try{return new Uint32Array(r.slice(0))}finally{e.unmap()}},ce=(e,t)=>{for(let r=1;r<=3;r++){let a=e.beginComputePass();a.setPipeline(i),a.setBindGroup(0,Ft(n,i,[t[r-1],t[r],T[r-1]])),a.dispatchWorkgroups(Math.ceil(Xs[r][0]/16),Math.ceil(Xs[r][1]/16)),a.end()}},le=(e,t,i)=>{let a=e.beginComputePass();a.setPipeline(r),a.setBindGroup(0,Ft(n,r,[t,i[0]])),a.dispatchWorkgroups(Math.ceil(Js/16),Math.ceil(Ys/16)),a.end()},ue=(e,t,n)=>{le(e,t,n),ce(e,n)},de=(e,t,r)=>{let i=e.beginComputePass();i.setPipeline(a),i.setBindGroup(0,Ft(n,a,[t,r[0],E])),i.dispatchWorkgroups(Math.ceil(Js/32),Math.ceil(Ys/16)),i.end(),ce(e,r)},fe=(e,t)=>{let r=e.beginComputePass();r.setPipeline(o),r.setBindGroup(0,Ft(n,o,[t,k])),r.dispatchWorkgroups(Zs,Qs),r.end()},pe=(e,t,r,i=0,a=0)=>{O[0]=i,O[1]=a,O[2]=0,O[3]=0,n.queue.writeBuffer(D,0,O);let o=e.beginComputePass();o.setPipeline(s),o.setBindGroup(0,Ft(n,s,[t[0],t[1],t[2],t[3],r[0],r[1],r[2],r[3],m,k,A,D])),o.dispatchWorkgroups($s),o.end(),e.copyBufferToBuffer(A,0,j,0,oc)},me=(e,t,r,i,a,o,s,u,d,f,p)=>{let h=mc(i,1);B[0]=h[0],B[1]=h[1],B[2]=h[2],B[3]=+!!a,B[4]=h[3],B[5]=h[4],B[6]=h[5],B[7]=o,V[8]=Js,V[9]=Ys,V[10]=+!!p,V[11]=0,n.queue.writeBuffer(R,0,z);let g=e.beginComputePass();g.setPipeline(c),g.setBindGroup(0,Ft(n,c,[t,r,m,R,M])),g.dispatchWorkgroups(Zs,Qs),g.end();let _=e.beginComputePass();_.setPipeline(l),_.setBindGroup(0,Ft(n,l,[t,r,m,R,M,s,u,L,d,f])),_.dispatchWorkgroups(ec,tc),_.end(),e.copyBufferToBuffer(L,0,j,sc,ac),e.copyBufferToBuffer(M,rc,j,32640,ic)},he=e=>{let t=new Uint32Array(e,sc,ac/4),n=new Float32Array(e,32640,ic/4),r=/* @__PURE__ */ new Uint16Array(2040),i=0,a=0,o=0,s=0,c=0,l=0,u=0;for(let e=0;e<tc;e++){let n=0,d=0;for(let l=0;l<ec;l++){let u=e*ec+l,f=t[2*u];if(r[u]=f&2047,s+=f>>>11&2047,c+=f>>>22,d+=t[2*u+1],e===0)continue;let p=f+t[2*(u-ec)],m=p+n;i=Math.max(i,m&2047),a=Math.max(a,m>>>11&2047),o=Math.max(o,Math.floor(m/4194304)),n=p}l+=d&65535,u+=d>>>16}let d=0,f=0;for(let e=0;e<510;e++)d+=n[e*2],f+=n[e*2+1];let p=f>500?Math.min(7/255,Math.max(1.8/255,d/f*2.5)):2/255;return{st3Win:i,emWin:a,bothWin:o,emShare:u>0?s/u:0,bothUnsupShare:u>0?c/u:0,changedShare:u>0?l/u:0,tauNext:p,st3Blocks:r}},ge=(e,t,n,r,i)=>{let a=0,o=0;for(let s=0;s<$s;s++){let c=s*4;e[c+2]>0&&(a++,e[c+3]>0&&(t[o]=e[c+2],n[o]=e[c+3],r[o]=e[c+2]+e[c],i[o]=e[c+3]+e[c+1],o++))}return{init:a,ok:o}},_e;return{analyze:async(e,r,i,a,o=!1,s=r.frames,c)=>{let l=performance.now(),m=e.length,h=m-1,g=_e;_e=void 0;let _=e=>({verdict:`repeat`,why:e,pairs:0,stats:{msTotal:performance.now()-l,fadeFallbacks:0,simPairs:0,cuts:0,secHits:0,activePairs:0,heldPairs:0}});if(h<1)return _(`too short`);if(m<5)return _(a()?`short`:`already playing`);let v=new Float32Array($s),T=new Float32Array($s),E=new Float32Array($s),D=new Float32Array($s),O=new Float32Array($s),k=new Float32Array($s),A=new Float32Array($s),M=new Float32Array($s),L=new Float32Array($s),R=new Float32Array($s),z=new Float32Array($s),B=new Float32Array($s),V=[],ce=[],ve=[],ye=r.frames[1]-s[1],be=m-2*ye,xe=g&&g.first===r.frames[0]&&g.next===s[0]&&g.mats.length<=h&&g.mats.length<be&&e.slice(0,g.mats.length+1).every((e,t)=>g.frames.get(e)===t)?g:void 0,Se=xe?Math.min(xe.mats.length,h-1):0,Ce=0,we=-1,Te=0,Ee=1.5/255,De=0,Oe=0,Ae=0,je=0,Me=0,Ne=e=>{let t=he(e);ve.push(t),Ee=t.tauNext},Pe=0,Fe=Math.min(8,h),Ie=t=>{t.clearBuffer(H,0,32);for(let r=0;r<Fe;r++){let i=Math.round(r*(h-1)/(Fe-1)),a=t.beginComputePass();a.setPipeline(u),a.setBindGroup(0,Ft(n,u,[e[i],e[i+1],H,U[r]])),a.dispatchWorkgroups(Math.ceil(uc/16),Math.ceil(dc/16)),a.end()}t.copyBufferToBuffer(H,0,j,sc,32)},Le=async(e,r)=>{n.queue.submit([e.finish()]);let{data:i}=await yr(n,j,t,r===`gate`?cc:r===`opening`?16352:sc);try{if(r===`opening`){let e=new Uint32Array(i,sc,Fe),t=0;for(let n of e)t=Math.max(t,n);Pe=t/(uc*dc)}r===`gate`&&Ne(i);let e=new Float32Array(i,0,oc/4);return r===`retry`?ge(e,O,k,A,M):ge(e,v,T,E,D)}finally{j.unmap()}},Re=e=>({verdict:`repeat`,why:`already playing`,pairs:e,stats:{msTotal:performance.now()-l,fadeFallbacks:Ce,simPairs:Te,cuts:0,secHits:0,activePairs:0,heldPairs:0}}),ze=n.createCommandEncoder();ue(ze,e[0],y);for(let i=0;i<h;i++){let o=t?.();if(o&&await o,!a())return Re(i);let s=i&1?b:y,l=i&1?y:b,u=i&1?w:C,d=i&1?C:w,f=i&1?P:N,p=i&1?N:P,m=i&1?I:F,h=i&1?F:I,g=c?.get(r.frames[0]+i+1),x=De>=80&&Oe>=.45&&Ae>=12,S=g?g[1]*4:0,j=g?g[0]*4:0,H=(S!==0||j!==0)&&(!x||Math.max(Math.abs(S-je),Math.abs(j-Me))>=8),U=H?S:x?je:0,W=H?j:x?Me:0;ue(ze,e[i+1],l),fe(ze,s[0]),pe(ze,s,l,U,W),i===0&&Ie(ze);let{init:G,ok:K}=await Le(ze,i===0?`opening`:ve.length<i?`gate`:`flow`);if(i===0&&Pe<fc)return _(a()?pc:`already playing`);let q=!1,J=K>=6?yc(v,T,E,D,K,.75):void 0,Y=Dc(G,K,S,j,J);if((H||x)&&K<60){let e=t?.();if(e&&await e,!a())return Re(i+1);let r=n.createCommandEncoder();pe(r,s,l);let{init:o,ok:c}=await Le(r,`retry`),u=c>K&&c>=6?yc(O,k,A,M,c,.75):void 0;c>K&&(u?.inliers??0)>=Y&&(v.set(O.subarray(0,c)),T.set(k.subarray(0,c)),E.set(A.subarray(0,c)),D.set(M.subarray(0,c)),G=o,K=c,J=u,Y=Dc(G,K,S,j,J))}if(Ec(G,K)||J&&J.medErr>.25&&Y<.75*K){let e=t?.();if(e&&await e,!a())return Re(i+1);let r=n.createCommandEncoder();we!==i&&de(r,s[0],u),de(r,l[0],d),we=i+1,fe(r,u[0]),pe(r,u,d,S,j);let{init:o,ok:c}=await Le(r,`retry`),f=c>=6?yc(O,k,A,M,c,.75):void 0;f&&f.inliers>=Y&&(c>K*1.15&&c>=20||c>=30&&J&&f.medErr<J.medErr*.75)&&(v.set(O.subarray(0,c)),T.set(k.subarray(0,c)),E.set(A.subarray(0,c)),D.set(M.subarray(0,c)),G=o,K=c,J=f,q=!0,Ce++)}let X=K<Math.max(8,Math.floor(.06*Math.max(1,G))),Z=[1,0,0,0,1,0],ee=0,te=!1,ne=0,re=0;if(!X&&K>=6){let e=J??yc(v,T,E,D,K,.75);Z=e.m,ee=e.inliers/Math.max(1,K);let t=xc(v,T,E,D,K,.75,25e-5,e);t&&t.inliers>=Math.max(20,Math.floor(.75*e.inliers))&&(t.inliers>e.inliers+Math.max(8,Math.floor(.05*K))||t.medErr<.7*Math.max(e.medErr,.02)&&t.inliers>=e.inliers-4||e.inliers>=40&&t.inliers>=e.inliers-2&&e.sumSq>.04*K&&t.sumSq<.72*e.sumSq)&&(Z=t.m,ee=t.inliers/Math.max(1,K),te=!0,Te++)}let ie=Js*.5,ae=Ys*.5,oe=Z[0]*ie+Z[1]*ae+Z[2]-ie,se=Z[3]*ie+Z[4]*ae+Z[5]-ae,he=oe*2,ge=se*2,_e=Math.sqrt(he*he+ge*ge),ye=_c(Z);De=K,Oe=ee,Ae=_e,je=oe,Me=se;let be=!1,ke=0;if(!X&&K>=6&&ye>=.8){for(let e=0;e<K;e++){let t=Z[0]*v[e]+Z[1]*T[e]+Z[2]-E[e],n=Z[3]*v[e]+Z[4]*T[e]+Z[5]-D[e];t*t+n*n>.2025&&(L[ke]=v[e],R[ke]=T[e],z[ke]=E[e],B[ke]=D[e],ke++)}let e=Math.max(15,Math.floor(.04*K));if(ke>=16&&ke>=e){let t=yc(L,R,z,B,ke,.45),n=0,r=0;for(let e=0;e<ke;e++)n+=L[e],r+=R[e];n/=ke,r/=ke;let i=Z[0]*n+Z[1]*r+Z[2]-n,a=Z[3]*n+Z[4]*r+Z[5]-r,o=(t.m[2]-i)*2,s=(t.m[5]-a)*2,c=Math.sqrt(o*o+s*s);be=t.inliers>=e&&c>=1.2&&t.medErr<=.3}}if(!X&&K>=6&&ye>=1.5)for(let e=0;e<K;e++){let t=E[e]-v[e],n=D[e]-T[e],r=Z[0]*v[e]+Z[1]*T[e]+Z[2]-v[e],i=Z[3]*v[e]+Z[4]*T[e]+Z[5]-T[e],a=r*r+i*i;a>=.5625&&(re++,t*r+n*i<.25*a&&ne++)}let Ne=re>=10?ne/re:0;V.push(Z);let Fe=Mc(V,i,ye),Be={ok:K,normalized:q,dx1080:he,dy1080:ge,step1080:_e,cornerStep1080:ye,inl:ee,dragRatio:Ne,dragJudged:re,lowCorners:X,isSim:te,secRigid:be};if(Be.opposed=Cc(Be,ke,L,R,z,B),ce.push(Be),ze=n.createCommandEncoder(),xe&&i>=2&&i+1<Se&&K===xe.fits[i].ok&&ee===xe.fits[i].inl&&[i-2,i-1,i].every(e=>V[e].every((t,n)=>Object.is(t,xe.mats[e][n])))){for(ve.push(xe.counts[i]);i+1<Se;){i++;let e=xe.fits[i];V.push(xe.mats[i]),ce.push(e),ve.push(xe.counts[i]),e.isSim&&Te++,e.normalized&&Ce++}let t=ce[i];De=t.ok,Oe=t.inl,Ae=t.step1080,je=t.dx1080/2,Me=t.dy1080/2,Ee=ve[i].tauNext;let n=!(i&1),r=n?y:b,a=n?b:y;le(ze,e[i],r),ue(ze,e[i+1],a),me(ze,r[0],a[0],hc(V[i]),!1,ve[i-1].tauNext,n?N:P,n?P:N,n?F:I,n?I:F,!1);continue}me(ze,s[0],l[0],hc(Z),Fe,Ee,f,p,m,h,i>0)}let Be=t?.();if(Be&&await Be,!a())return Re(h);n.queue.submit([ze.finish()]);let{data:Ve}=await yr(n,j,t);try{Ne(Ve)}finally{j.unmap()}if(ye>0&&be>=0&&a()){let t=/* @__PURE__ */ new WeakMap;for(let n=be;n<m;n++)t.set(e[n],n-be);_e={first:r.frames[0]+be,next:s[1]+1,frames:t,mats:V.slice(be),fits:ce.slice(be),counts:ve.slice(be)}}let He=async()=>{let i=ve.slice(),c=new Float64Array(9*m),l=[1,0,0,0,1,0,0,0,1];c.set(l,0);let u=!1,p=0;for(let e=0;e<h;e++){let t=V[e];ce[e].isSim&&(u=!0),ce[e].cornerStep1080>p&&(p=ce[e].cornerStep1080),l=Jr(Lc(mc(t,2)),l),c.set(l,(e+1)*9)}let g=u?`similarity`:p<.05?`identity`:`translation`;g===`translation`&&p>=2&&Oc(c,ce,ve);let _={model:g,support:1,size:[S,x],frames:m,...g!==`identity`&&{matrices:c}},v=Lo(_),y=0,b=0,C;if(v>=.5&&_.matrices&&h>=4&&Pe>=fc){let r=Uo(_).slice(0,30);if(r.length>0){let o=t?.();if(o&&await o,!a())return;for(let e=0;e<r.length;e++){let[t,i]=r[e],a=Ho(e=>Sr(_,e),t,i),o=Ho(e=>Sr(_,e),i,t);X[0]=a[0],X[1]=a[1],X[2]=a[2],X[3]=Bo,X[4]=a[3],X[5]=a[4],X[6]=a[5],X[7]=0,X[8]=o[0],X[9]=o[1],X[10]=o[2],X[11]=0,X[12]=o[3],X[13]=o[4],X[14]=o[5],X[15]=0,Z[16]=e,Z[17]=0,Z[18]=0,Z[19]=0,n.queue.writeBuffer(q[e],0,Y)}let[s,c,l]=Ko(r);ee[0]=Go(r),ee[1]=s,ee[2]=c,ee[3]=l,n.queue.writeBuffer(J,0,ee);let u=n.createCommandEncoder();u.clearBuffer(W),u.clearBuffer(G);let p=Math.ceil(x/16),m=Math.ceil(S/16);for(let t=0;t<r.length;t++){let[i,a]=r[t],o=u.beginComputePass();o.setPipeline(d),o.setBindGroup(0,Ft(n,d,[e[i],e[a],W,q[t]])),o.dispatchWorkgroups(p,m),o.end()}let h=u.beginComputePass();h.setPipeline(f),h.setBindGroup(0,Ft(n,f,[W,G,J])),h.dispatchWorkgroups(p,m),h.end(),u.copyBufferToBuffer(G,0,K,0,1032),n.queue.submit([u.finish()]);let g=await se(K),v=g[0],w=g[1];if(y=v,Io({pixels:v,lasting:w})){C=Jo(g.slice(2,258));for(let e=0;e<C.length;e++){let t=C[e];for(;t;)t&=t-1,b++}let e=[];for(let t=0;t<tc;t++)for(let n=0;n<ec;n++){let r=2*(t*120+n),i=r+120;(C[r>>5]>>>(r&31)|C[i>>5]>>>(i&31))&3&&e.push(t*ec+n)}let t=/* @__PURE__ */ new Uint16Array(2040);for(let n=0;n<i.length;n++){let r=i[n];if(r.st3Win===0)continue;t.set(r.st3Blocks);for(let n of e)t[n]=0;let a=0;for(let e=1;e<tc;e++){let n=0;for(let r=0;r<ec;r++){let i=e*ec+r,o=t[i]+t[i-ec];a=Math.max(a,o+n),n=o}}i[n]={...r,st3Win:a}}}}}let w=[s[0]-r.frames[0],s[1]-r.frames[0]],T=Fc(m,ce,i,v,Te,Pe,b,w,o);return T.diag.graphicPixels=y,T.diag.zoneBlocks=b,{track:_,fastest:v,decided:T,gateRes:i,zone:C,zoneBlocks:b}},Ue=await He();if(!Ue)return Re(h);let We=!1;if(Ue.decided.refuse===wc){let i=[];for(let e=2;e+2<h;e++)jc(ce,ve,e,c?.get(r.frames[0]+e+1))&&i.push(e);if(i.length){We=!0;for(let e of i)ce[e].isSim&&Te--,V[e]=[1,0,0,0,1,0],ce[e]={...ce[e],redraw:!0,lowCorners:!0,isSim:!1,dx1080:0,dy1080:0,step1080:0,cornerStep1080:0,dragRatio:0,dragJudged:0,secRigid:!1,opposed:!1};let r=-1;for(let o of i){let i=r+1!==o,s=Math.min(h-1,o+2);for(let r=i?o-1:o;r<=s;r++){let i=t?.();if(i&&await i,!a())return Re(h);let s=!(r&1),c=s?y:b,l=s?b:y,u=n.createCommandEncoder();if(r<o&&le(u,e[r],c),le(u,e[r+1],l),me(u,c[0],l[0],hc(V[r]),Mc(V,r,ce[r].cornerStep1080),ve[r-1].tauNext,s?N:P,s?P:N,s?F:I,s?I:F,r>=o),n.queue.submit([u.finish()]),r<o)continue;let{data:d}=await yr(n,j,t);try{ve[r]=he(d)}finally{j.unmap()}}r=s}if(Ee=ve[h-1].tauNext,!a()||(Ue=await He(),!Ue))return Re(h)}}let{track:Ge,fastest:Ke,decided:qe,gateRes:Je,zone:Ye,zoneBlocks:Xe}=Ue;if(qe.checkPeriodic&&Ke>=.5&&Ge.matrices&&h>=4){let r=[];for(let e=1;e<m-1;e++)ce[e-1].cornerStep1080>=1&&ce[e].cornerStep1080>=1&&r.push(e);if(r.length>0){let i=t?.();if(i&&await i,!a())return Re(h);let s=Math.min(4,r.length),c=[],l=/* @__PURE__ */ new Set;for(let e=0;e<s;e++){let t=s===1?r[0]:r[Math.round(e*(r.length-1)/(s-1))];l.has(t)||(l.add(t),c.push(t))}let u=Math.min(5/255,Math.max(2/255,Ee)),d=Math.max(2*u,.018);for(let e=0;e<c.length;e++){let t=c[e],r=Ho(e=>Sr(Ge,e),t,t-1),i=Ho(e=>Sr(Ge,e),t,t+1);ae[0]=r[0],ae[1]=r[1],ae[2]=r[2],ae[3]=u,ae[4]=r[3],ae[5]=r[4],ae[6]=r[5],ae[7]=d,ae[8]=i[0],ae[9]=i[1],ae[10]=i[2],ae[11]=0,ae[12]=i[3],ae[13]=i[4],ae[14]=i[5],ae[15]=0,oe[16]=e,oe[17]=0,oe[18]=0,oe[19]=0,n.queue.writeBuffer(re[e],0,ie)}let f=n.createCommandEncoder();f.clearBuffer(te,0,64);for(let t=0;t<c.length;t++){let r=c[t],i=f.beginComputePass();i.setPipeline(p),i.setBindGroup(0,Ft(n,p,[e[r-1],e[r],e[r+1],te,re[t]])),i.dispatchWorkgroups(Math.ceil(uc/16),Math.ceil(dc/16)),i.end()}f.copyBufferToBuffer(te,0,ne,0,64),n.queue.submit([f.finish()]);let m=await se(ne),g=new Float32Array(c.length),_=new Float32Array(c.length),v=0;for(let e=0;e<c.length;e++){let t=e*4,n=m[t+2];n>0&&(g[v]=m[t]/n,_[v]=m[t+1]/n,v++)}let y=Ro(g,v),b=Ro(_,v),x=Sc(y,b,o,Xe>0);x&&(qe.refuse=x,qe.isLayersRefusal=!0,qe.diag.refuse=x,qe.independentShare=Math.max(qe.independentShare,y+(o&&Xe===0?b:0)))}}let Ze=e=>({verdict:qe.refuse?`repeat`:`moved`,why:qe.refuse??`moved`,...e&&{shot:e},independentShare:qe.independentShare,...qe.refuse&&{autoRefusal:qe.refuse},pairs:h,track:Ge,diag:qe.diag,stats:{msTotal:performance.now()-l,fadeFallbacks:Ce,simPairs:Te,cuts:qe.diag.cuts,secHits:qe.secHits,activePairs:qe.activePairs,heldPairs:qe.heldPairs.size}}),Qe=!We&&qe.isLayersRefusal&&Ke>=.6;if(qe.refuse&&!Qe)return Ze();let $e=r.frames[0]+i,et=e=>ke(r.first+e,r.step)-$e,tt=[],nt=[];for(let e=0;e<r.outputs;e++){let t=et(e);if(t===Math.floor(t))nt.push([0]);else{let n=Math.min(h-1,Math.max(0,Math.floor(t))),r=Je[n];nt.push([[r.bothUnsupShare,r.changedShare,Math.round(r.bothWin*4),0,0,Math.round(r.st3Win*4),0]]);let i=qe.heldPairs.get(n);i&&tt.push({k:e,t,...i})}}if(tt.length){let e=tt.length,t=new Set(tt.map(e=>e.k)),n=Kr(Ge);for(let e of tt)for(let i of[e.k-1,e.k+1]){if(i<0||i>=r.outputs||t.has(i))continue;let a=et(i);qi(Ge,n,Math.min(e.t,a),Math.max(e.t,a),e.t)&&(t.add(i),tt.push({k:i,t:a,why:`the picture would step back beside a held drawing`}))}tt.length>e&&tt.sort((e,t)=>e.k-t.k)}let rt={tau:Ee*255,outputs:nt,changes:[],directPairs:!0};return Ze({frames:r.frames,first:r.first,outputs:r.outputs,step:r.step,verdict:`moved`,moved:{tracks:[Ge],lead:0,tau:Ee,held:tt,readings:rt,...Ye&&{zone:Ye}}})},destroy:()=>{_e=void 0;for(let e of[...h,...g,..._,...v])e.destroy();for(let e of T)e.destroy();E.destroy(),D.destroy(),k.destroy(),A.destroy(),j.destroy(),M.destroy(),N.destroy(),P.destroy(),F.destroy(),I.destroy(),L.destroy(),R.destroy(),H.destroy();for(let e of U)e.destroy();W.destroy(),G.destroy(),K.destroy();for(let e of q)e.destroy();J.destroy(),te.destroy(),ne.destroy();for(let e of re)e.destroy()}}},Bc=e=>{throw Error(`record: ${e}`)},Vc=(e,t,n)=>{let r=t.map(e=>Ae(e,n)),i=/* @__PURE__ */ new Map;for(let e of pi(r))i.set(r[e-1],e);let a=/* @__PURE__ */ new Map,o=/* @__PURE__ */ new Map;for(let t of e.faults??[])o.set(t[0],t);for(let[t,n,r]of e.changes){let e=i.get(t);e===void 0&&Bc(`no output closes the change from frame ${t}`),a.has(e)&&Bc(`two changes close at output ${e}`),o.has(e)&&Bc(`a change and a fault at output ${e}`),a.set(e,[r,n])}return t.map((t,n)=>{let[r,i,s]=e.outputs[n],c=t===Math.floor(t);c&&r!==0&&Bc(`output ${n} at ${t} shows a source frame and has counts`),!c&&r===0&&Bc(`output ${n} at ${t} lies between source frames and has no counts`);let l=r===0?void 0:{"made up":r[0],moved:r[1],repetition:0,blob:r[2],ghost:0,"ghost blob":0,stuck:0,"stuck blob":r[3],"torn blob":r[4],"carried blob":r[5],"border blob":r[6],"held back":0,"held back twice":0},u=i||s?.length?{bare:i||[0,0,0],pieces:(s??[]).map(([t,n,r,i])=>({side:t,depth:n,reading:r,mismatch:i,...e.seam===`unsearched`&&{searched:!1}}))}:void 0,d={t},f=o.get(n);return f&&(d.fault=f[1],f[2]===`pair`&&(d.pairFault=!0)),a.has(n)&&(d.drag=a.get(n)),l&&(d.counts=l),u&&(d.edge=u),d})},Hc=(e,t,n,r=Te)=>{let[i,a]=r,o=Math.max(0,Math.ceil((2*e-1)*a/(2*i)));return{first:o,outputs:Math.ceil((2*t+(t===n-1?2:1))*a/(2*i))-o}},Uc=(e,t,n,r,i=e)=>(a,o)=>(s,c)=>{let{signal:l,abort:u,untilClosed:d}=me(),f,p=()=>{f?.close(),f=void 0};return{range:async(u,m,h,g)=>{if(l.throwIfAborted(),u>m||u+a<e||m+a>t)throw Error(`Read outside the checked shot.`);let _;if(u+a<i){if(!n(i))throw Error(`The checked picture expired.`);if(f??=o?.(i-1)?.(s,c),!f)throw Error(`Missing decoder for the start of the checked shot.`);if(_=await d(f.range(u,Math.min(m,i-a-1),h,g)),_.verdict!==`frames`||m+a<i)return _;u=i-a}r&&f&&p();for(let e=u;e<=m;e++){let t=c.gate?.();t&&await d(t),l.throwIfAborted();let i=n(e+a);if(!i)throw Error(`The checked picture expired.`);await d(h(e,i,I,{native:!0,format:`I420`,matrix:`bt709`,depth:s.depth})),r?.(e+a)}return _??{verdict:`frames`,rejected:[],failed:[],passes:0,flushed:[]}},close:()=>{u(),p()},untilClosed:d,buffered:o=>{let s=o+a;return!r||c.gate||l.aborted||s<e||s>t?!1:s<i?!!n(i)&&!!f?.buffered?.(o):!!n(s)}}},Wc=201326592,Gc=(e,t=671088640,n=120,r=n)=>{let i=Math.min(r,Math.floor(t/e));if(i<1)throw Error(`No room for a decoded picture.`);let a=Math.max(1,Math.min(12,Math.floor(i/4))),o=Math.min(32,Math.floor(Wc/e)),s=/* @__PURE__ */ new Map,c=[],l,u=()=>(l&&c.length===l.end-l.first&&(l=void 0),c.pop()),d=0,f=0,p=0,m=()=>i-s.size-d-f-p,h=(e=1)=>e<=m(),g=(t,n=o)=>{let r=[];for(;t.loan<Math.min(o,n)&&h();t.loan++,f++)r.push(u()??new Uint8Array(e));return r},_=e=>{f-=e.loan,e.loan=0},v,y=(e,t=e)=>v&&e<v.end&&t>=v.first,b=()=>{if(v){for(let e=v.first;e<v.end;e++){let t=s.get(e);t&&(s.delete(e),c.push(t))}v=void 0}},x=(t,n,r)=>{if(t.length!==e)throw Error(`Unexpected size of a decoded picture.`);if(n&&(n.data!==t||t.buffer.byteLength!==e))throw Error(`Expected an exclusive frame buffer.`);let i=r??u(),a=!i&&!h()&&n?.decoder?.loan?n.decoder:void 0;a&&(a.loan--,f--);let o=i??new Uint8Array(a?0:e);if(n){let e=n.data;return n.data=o,e}return o.set(t),o},S=(e,t,n)=>{v&&(y(e)||!s.has(e)&&s.size+d>=i)&&b();let r=s.get(e),a=s.keys().next().value,o=!r&&a!==void 0&&s.size+d>=i;o&&(r=s.get(a));let c=x(t,n,r);o&&s.delete(a),s.set(e,c)},C=e=>s.get(e),w=(e,t)=>Math.max(e,t+1-(i-a-d)),T=(e,t,n=!1)=>{let r=Math.max(e,t+1-m());if(r>t||!n&&r>e)return;let i=r===e&&l?.first===e&&l.end===t+1,o=i?c.splice(0,t-e+1):[];i&&(l=void 0,p+=o.length);let s=e+o.length;return{put:(e,n,i)=>{if(e!==s||e>t||!h())throw Error(`Unexpected picture on a second look.`);s++,!(e<r)&&(o.push(x(n,i)),p++)},source:(n,i)=>{if(o.length!==t-r+1)throw Error(`Incomplete pictures on a second look.`);let a=e=>o[e-r],s=Uc(e,t,a,void 0,r)(i,()=>n.planes);return{...n,holds:(e,t)=>a(e+i)===t,planes:s}},release:()=>{for(p-=o.length;o.length&&c.length<a;)c.push(o.pop());o.length=0},take:(n=!1)=>{let i=w(r,t);if(o.length!==t-r+1||i>t||!n&&i>e)return;let a=/* @__PURE__ */ new Map;for(let e=i;e<=t;e++)a.set(e,o[e-r]);return p-=o.length,o.length=0,A(i,t,a,e)},cached:i}},E=(e,t)=>{if(t<e||t-e+1>i)return!1;for(let n=e;n<=t;n++)if(!C(n))return!1;return!0},D=(e,t,n,r)=>{let i=(e,n)=>C(e+t)===n;if(E(n,r))return{...e,holds:i,planes:Uc(n,r,C)(t)};let a=e.planes;if(!a||!C(r))return e;let o=r;for(;o>n&&C(o-1);)o--;let c=Uc(n,r,C)(t),l=!1,u=(r,i)=>{if(o===n)return c(r,i);let u=a(e,i),d=c(r,i),f=async(e,r,i,a)=>{if(e+t>=o)return d.range(e,r,i,a);let c=o-t,f=/* @__PURE__ */ new Map,p=await u.range(e,Math.min(r,c-1),async(e,r,a,s,c)=>{if(l||=h(o-n),!l)return i(e,r,a,s,c);await i(e,r,a,s);let u=e+t;u>=n&&u<o&&!C(u)&&h(f.size+1)&&f.set(u,x(r,c))},a);if(p.verdict!==`frames`)return p;r>=c&&await d.range(c,r,i,a);for(let[e,t]of f)y(e)&&b(),s.set(e,t);for(;o>n&&C(o-1);)o--;return p};return{...u,range:f,close:()=>{u.close(),d.close()}}};return{...e,holds:i,planes:u}},O=(e,t,n=i)=>d+t-e+1<=n-a&&E(e,t),k=(e,t,n=!1)=>{let r=n?w(e,t):e;if(!O(r,t))return;let i=/* @__PURE__ */ new Map;for(let e=r;e<=t;e++)i.set(e,C(e)),s.delete(e);return y(r,t)&&b(),A(r,t,i,e)},A=(e,t,n,r=e)=>{d+=n.size;let i=e;return{pictures:Uc(r,t,e=>n.get(e),e=>{for(;i<=e;)c.length<a&&c.push(n.get(i)),n.delete(i++),d--},e),whole:e===r,release:()=>{i=t+1,d-=n.size,n.clear()}}},j=(e,t)=>{if(!O(e,t,Math.min(n,i)))return;let r={first:e,end:t+1};return v=r,()=>{if(v!==r)return;let n=k(e,t);return n||b(),n}},M=(e,t)=>{v?.end!==e&&(v=void 0);let r=v?.first??e;if(!v&&t!==void 0&&t<e){let r=n-(e-t);r>=0&&c.length>r&&E(t,e-1)&&(c.length=r)}let i=c.length,a=t;for(let[e,t]of s)e<r&&(s.delete(e),c.length<n&&h(c.length+1)&&(a=a===e?e+1:void 0,c.push(t)));l=t!==void 0&&t<e&&a===e?{first:t,end:e}:void 0,l&&i&&c.unshift(...c.splice(i))},N=()=>{l=void 0,c.length>a&&(c.length=a)};return{put:S,source:D,has:e=>s.has(e),complete:E,take:k,offer:j,advance:M,trim:()=>{b(),N()},trimSpare:N,clear:()=>{v=void 0,l=void 0,s.clear(),c.length=0},lend:g,lost:_,revisit:T}},Kc=36,qc=12,Jc=(e,t,n,r,i=Kc,a=qc)=>{let o=e+t*i;if(n<o)return;let s=o+i+a>n+1;if(s&&!r)return;let c=s?n:o+i-1;return{shot:e,index:t,frames:[Math.max(e,o-a),s?c:c+a],core:[o,c],final:s,end:s&&r===`end`}},Yc=([e,t],n,r,i)=>Hc(e+n,t+n,r?t+n+1:1/0,i),Xc=(e,t,n)=>{let[r,i]=t.frames,{step:a}=e,o=Yc(t.frames,n,t.end,a),s=e.moved;if(e.verdict!==`moved`||!s?.tracks[s.lead]||e.frames[0]!==r||e.frames[1]!==i||o.first!==e.first||o.outputs!==e.outputs||s.tracks.some(e=>e.frames!==i-r+1))return;let{first:c,outputs:l}=Yc(t.core,n,t.end,a),u=[],d=-1;for(let t of s.held??[]){if(!Number.isInteger(t.k)||t.k<=d||t.k>=o.outputs||t.t!==ke(e.first+t.k,a)-(r+n))return;d=t.k;let i=e.first+t.k-c;i>=0&&i<l&&u.push({...t,k:i})}return{frames:e.frames,first:c,outputs:l,step:a,verdict:`moved`,moved:{tracks:s.tracks,lead:s.lead,tau:s.tau,held:u,zone:s.zone}}},Zc=(e,t,n)=>e.final?0:Yc([e.core[1],e.core[1]],t,!1,n).outputs,Qc=(e,t,n)=>{let{first:r,outputs:i,step:a,moved:o}=e,s=r+i-Zc(t,n,a),c=o?.tracks[o.lead];if(!c||s===r+i)return s;let l=t=>ke(t,a)-(e.frames[0]+n),u=Kr(c);for(;s>r&&qi(c,u,l(s-1),l(s),l(s));)s--;return s},$c=(e,t,[n,r])=>{let i=0;for(let a of[0,n-1])for(let n of[0,r-1]){let r=(e,t)=>(e[t]*n+e[t+1]*a+e[t+2])/(e[6]*n+e[7]*a+e[8]),o=r(e,0)-r(t,0),s=r(e,3)-r(t,3),c=Math.sqrt(o*o+s*s);if(!Number.isFinite(c))throw Error(`Invalid position at a long shot boundary.`);i=Math.max(i,c)}return i},el=(e,t,n)=>{let r=e.moved,i=r.tracks[r.lead],a=e.frames[0],o=Kr(i);return{at:e=>{let r=ke(e,n)-(a+t);return Xr(i,Ae(r,i.frames),qr(i,r,o))},move:e=>Jr(Sr(i,e+1-a),Yr(Sr(i,e-a))),size:i.size}},tl=(e,t,n,r,i=!1)=>{if(!e?.moved||!t?.moved)return{frame:n,held:[]};let[a,o]=e.step??Te,[s,c]=t.step??Te,l=o===c&&s%a===0?s/a:1,u=l>1?e.step:t.step,d=el(e,r,u),f=el(t,r,u),{first:p,outputs:m}=Yc([n-1,n],r,!1,u),h=0,g=[];for(let e=p;e<p+m;e++)Ee(e,u)||(e%l===0&&g.push(e/l),h=Math.max(h,$c(d.at(e),f.at(e),d.size)));let _={frame:n,apart:h,held:h>1?g:[]};if(i){let n=0;for(let r=t.frames[0];r<e.frames[1];r++)n=Math.max(n,$c(d.move(r),f.move(r),d.size));_.steps=n}return _},nl=(e,t,n)=>{if(!t.held.length||!e.moved)return e;let r=e.moved,i=new Map(r.held?.map(e=>[e.k,e]));for(let r of t.held){let t=r-e.first;t<0||t>=e.outputs||i.has(t)||i.set(t,{k:t,t:ke(r,e.step)-(e.frames[0]+n),why:`motions disagree at the join`})}return{...e,moved:{...r,held:[...i.values()].sort((e,t)=>e.k-t.k)}}},rl=6e4,il=12,al={linked:1.3,checked:1.05},ol=4/3,sl=e=>{let t=N(e);return Math.ceil(e/t)-1+(t>1?M(e).picks.length:0)},cl=(e,t)=>{let n=Bs(t),{picks:r}=M(e);return Array.from({length:e-1},(e,t)=>!n[t]||r.includes(t)).filter(Boolean).length},ll=e=>{let t={read:[],pair:[],linked:[],checked:[],fast:[]},n=/* @__PURE__ */ new Set([`linked`,`checked`]),r=n=>{let i=t[n].filter(t=>e()-t.at<rl);if(i.length)return A(i.map(e=>e.each));if(n!==`linked`&&n!==`checked`)return;let a=r(`pair`);return a===void 0?void 0:a*al[n]};return{took:(i,a,o,s=!0)=>{if(!(o>=(i===`linked`||i===`checked`?1:il))||!Number.isFinite(o)||!(a>0)||!Number.isFinite(a)||(s?n.delete(i):n.has(i)))return;let c={at:e(),each:a/o};(s||c.each>(r(i)??1/0))&&(t[i]=[...t[i],c].slice(-3))},pan:(e,t,n=!1)=>{let i=r(`fast`);if(i!==void 0){let n=i*e*(t?2:1);return{linked:n,checked:n}}let a=r(`pair`),o=r(`linked`),s=r(`checked`);if(a===void 0||o===void 0||s===void 0)return;let c=(t?a*cl(e,t)+(o+s)*e:0)+a*sl(e)+o*e;return{linked:c,checked:c+s*e*(n?ol:1)}},lead:e=>{let t=r(`read`);if(t===void 0)return;let n=r(`fast`);if(n!==void 0)return{read:t,pan:(t+n)*e};let i=r(`pair`)??0;return{read:t,pan:(t+(r(`linked`)??i*al.linked))*e+i*sl(e)}}}},ul=e=>e===void 0?void 0:e/100,dl=e=>e===`keep`?1:typeof e==`object`?ul(e.independentPercent):void 0,fl=e=>e===`strict`?`whole`:e===`keep`?{...Mi(`keep`),shotErrorShare:1,noStepBack:!0}:{edge:e.edge??ji.edge,blob:e.blob??ji.blob,stuck:e.stuck??ji.stuck,torn:e.torn??ji.torn,carried:e.carried??ji.carried,dragged:e.dragged??ji.dragged,edgeDeep:e.edgeDepth??ji.edgeDeep,heldShare:e.fallback===!1?1/0:ul(e.heldPercent)??ji.heldShare,dragEverywhere:e.dragEverywhere??ji.dragEverywhere,dragTwice:ji.dragTwice,noStepBack:ji.noStepBack,frameErrorShare:ul(e.frameErrorPercent),shotErrorShare:ul(e.shotErrorPercent),reversedShare:ul(e.reversedPercent)},pl=(e,[t,n])=>{let{first:r,outputs:i,moved:a,step:[o,s]=Te}=e;if(s!==n)throw RangeError(`The requested rate uses a different timing grid.`);let c=Math.ceil(t/o);if(c===1)return e;let l=Math.ceil(r/c),u=a?.held?.filter(e=>(r+e.k)%c===0).map(e=>({...e,k:(r+e.k)/c-l}));return{...e,step:[o*c,s],first:l,outputs:Math.ceil((r+i)/c)-l,...a&&{moved:{...a,held:u}}}},ml=({frames:[e,t],first:n,outputs:r,step:i},a,{readings:o,tracks:s,lead:c},l,u)=>{let d=t-e+1,f=Vc(o,je(e+a,n,r,i),d),{verdict:p,why:m,held:h}=Qi({count:d,tau:o.tau??0,tracks:s,lead:c,inputs:f,retained:u},l);return{verdict:p,why:m,held:h.map(({k:e,t,why:n})=>({k:e,t,why:n}))}},hl=(e,t)=>{let n=e.moved??e.tried;if(!Oe(e.step)||n?.readings?.outputs.length!==e.outputs||!Ks(n.readings))return;let{outputs:r,directPairs:i,faults:a}=n.readings,o=i?n.readings.changes:n.readings.changes60;if(!o)return;let s=pl(e,Te),c=t=>(e.first+t)%2==0,l={...n,readings:{...n.readings,changes:o,outputs:r.filter((e,t)=>c(t)),faults:a?.filter(([e])=>c(e)).map(([t,n])=>[(e.first+t)/2-s.first,n])}},u=new Map(s.moved?.held?.filter(e=>i||e.required).map(e=>[e.k,e])),{verdict:d,why:f,held:p}=ml(s,t,l,ji,new Map([...u].map(([e,t])=>[e,t.why])));return{...s,verdict:d,why:f,moved:{...l,held:p.map(e=>u.get(e.k)??e)},tried:l}},gl=(e,t,n)=>{if(n===`original`)return{reason:`original mode`};if(e.verdict===`layers`)return{reason:`layers are switched off`};let r=dl(n);if(r===void 0&&e.autoRefusal)return{reason:e.autoRefusal};if(r!==void 0&&e.independentShare!==void 0&&Math.fround(e.independentShare)>Math.fround(r))return{reason:`${_i(e.independentShare,2)} independent motion, over ${vi(r)}`};let i=e.verdict===`moved`?e.moved:e.tried;if(i?.tracks.some(e=>e.model===`homography`))return{reason:`unsupported transform`};let{frames:a,first:o,outputs:s,step:c}=e;if(!i?.readings||i.readings.outputs.length!==s||!s)return{reason:`incomplete motion check`};let{readings:l,tracks:u,lead:d,tau:f,zone:p}=i,m=e.moved?.held;if((n===`auto`||n===`strict`)&&e.verdict!==`moved`)return{reason:e.why??`shot refused`};if(n===`strict`&&m?.length)return{reason:m[0].why};if(n!==`auto`){let r=/* @__PURE__ */ new Map;for(let e of m??[])if(e.required&&r.set(e.k,e.why),typeof n==`object`)for(let t of e.flags??[]){if(t===`blob`&&n.frameErrorPercent!==void 0)continue;let i=t===`jump`||t===`secondary`?`skip`:n[t]??`skip`;if(i===`shot`)return{reason:e.why};i===`skip`&&r.set(e.k,e.why)}let i=ml(e,t,{readings:l,tracks:u,lead:d},fl(n),r);if(i.verdict!==`moved`)return{reason:i.why};m=i.held}return{reason:`moved`,shot:{frames:a,first:o,outputs:s,step:c,verdict:`moved`,moved:{tracks:u,lead:d,tau:f,held:m,zone:p}}}},_l=(e,t,n,r,i,a=!1)=>{let o=pl(e,i);if(o===e&&!a&&t?.moved?.readings?.directPairs&&o.moved?.held?.length){let e=r===`auto`||r===`original`?ji:fl(r);if(e!==`whole`){let{first:t,outputs:n}=o,r=(o.step??Te)[1],i=n-(Math.ceil((t+n)/r)-Math.ceil(t/r)),a=o.moved.held.filter(e=>!Ee(t+e.k,o.step)).length;if(i&&a/i>e.heldShare)return{reason:Ui(a,i,e.heldShare)}}}if(!t||o===e&&!a)return{shot:o};let s=o.moved,c=(t.moved??t.tried)?.readings,[l,u]=o.step??Te,[d,f]=t.step??Te,p=l*f/(u*d),m=o.first*p-t.first;if(!s||!c||c.outputs.length!==t.outputs||!Number.isInteger(p)||p<1||m<0||m+(o.outputs-1)*p>=t.outputs)return{reason:`incomplete motion check`};let h;if(Oe(e.step)&&u===5&&l%2==0){let e=hl(t,n);if(!e)return{reason:`incomplete motion check`};let i=gl(e,n,r);if(!i.shot)return{reason:i.reason};h=i.shot}let g=Array.from({length:o.outputs},(e,t)=>c.outputs[m+t*p]),_=/* @__PURE__ */ new Map;for(let e of s.held??[])_.has(e.k)||_.set(e.k,e.why);if(h)for(let e of h.moved?.held??[]){let t=(h.first+e.k)*2/l-o.first;Number.isInteger(t)&&t>=0&&t<o.outputs&&!_.has(t)&&_.set(t,e.why)}let v=[];for(let[e,...t]of c.faults??[]){let n=(e-m)/p;Number.isInteger(n)&&n>=0&&n<o.outputs&&v.push([n,...t])}let y=r===`auto`||r===`original`?ji:fl(r),b=ml(o,n,{tracks:s.tracks,lead:s.lead,readings:{...c,outputs:g,changes:[],faults:v}},y,_);return b.verdict===`moved`?{shot:{...o,moved:{...s,held:b.held}}}:{reason:b.why}},vl=(e,t,n)=>{let r=gl(e,t,n),i=r.shot?void 0:hl(e,t),a=i&&gl(i,t,n);return a?.shot?a:r},yl=(e,t,n)=>vl(e,t,n).shot,bl=e=>{let t=e.moved?.held;if(!t?.length)return e;if(t.length===e.outputs)return;let n=new Set(t.map(e=>e.k)),r=0,i=e.outputs-1;for(;n.has(r);)n.delete(r++);for(;n.has(i);)n.delete(i--);return n.size?{...e,sourceHolds:n}:e},xl=168;x*S*4;var Sl=({pair:e,cut:t})=>{if(t||e?.back!==1||!e.lead)return;let{lead:n,tells:r,led:i,unexplained:a}=e,o=Math.max(Math.abs(n[0]),Math.abs(n[1]));if(o===0)return r>=.5&&i>=.9?n:void 0;if(o>=6&&r>=.1&&i>=.25&&2*i+a>1)return n},Cl=async(e,t,n)=>{let r=J(t.track.config),i=!s()&&c()===c(`display`)?va(t.track.config,r,e.adapter?.info.vendor,!t.planes):void 0,a=i&&n.signal?pe(n.signal)(i):i,[o,l,d]=await Promise.allSettled([void 0,a?Us(e.device,r,t.track.depth,a,n.signal):Hs(e.device,r,t.track.depth,!0),a]);if(n.signal?.throwIfAborted(),o.status===`rejected`)throw o.reason;if(o.value&&!o.value.exact)throw Error(o.value.why??`The motion arithmetic check failed.`);if(l.status===`rejected`)throw l.reason;let f=d.status===`fulfilled`?d.value:void 0,p=await vr({...e,timestamps:!1},!1,n.yield,`planes`,!s()),g,v=!1,y=t.planes?2:1,{bytes:b}=q(r,t.track.depth),x=Gc(b,y*640*1024*1024,y*120,t.planes?void 0:xl+12),S=ll(()=>performance.now()),C=!1,w=()=>{let{paused:e,playing:t,background:r,ended:i,mode:a}=n.head();return e&&!t&&!r&&!i&&a!==`original`},T=-1,E=!1,D=[],O,k,A={luma:[],colour:[]},j=()=>{for(let e of[A.luma,A.colour]){for(let t of e)t.destroy();e.length=0}},M=/* @__PURE__ */ new Map,N=/* @__PURE__ */ new Map,P=/* @__PURE__ */ new Map,F,I=/* @__PURE__ */ new Map,L=()=>{for(let e of I.values())e.buffer.destroy();I.clear()},R=()=>{L(),j();for(let e of D)e.destroy();D=[],O=void 0,E=!1},z=e=>{if(!e||!O)return R();let t=e.final?e.frames[1]+1:e.core[1]+1-qc;for(let e of D.splice(0,t-O.from))e.destroy();O.from=t},B=(e,r,i)=>{let a=nt(t,i?.core[0]??e),o=nt(t,i?.core[1]??r);if(a===void 0||o===void 0)return;let s=i?i.end:t.complete&&r===t.next-1,c=t.fromStart&&i?.core[0]===0&&n.head().rate<=1,l=s?Math.max(a,o-1):Math.max(a,Math.min(a+2,(a+o)/2,o-1));return{start:a,last:o,final:s,deadline:s||c?l:a,latest:l}},V=(e,t,r,i,a=!1)=>{let o=B(e,t,r),{time:s,rate:c,playing:l}=n.head();if(!o||l&&s>=o.deadline)return!1;let u=t-e+1,d=l&&u>3?S.pan(u,i,a):void 0;if(!d)return!a||!l;let f=e=>(e-s)/c*1e3;return d.linked<=f(o.deadline)&&d.checked<=f(o.latest)&&(!a||d.checked+(S.lead(xl)?.pan??1/0)<=f(o.last))},H=async({frames:[e,n],whole:r},i)=>{let a=t=>({first:e,last:n,reason:t});if(!r||i&&nt(t,i.shot)===void 0)return a(`partial shot`);if(E)return a(`long shot`);let o=i&&O?e-O.from:0,s=i?D.slice(o,o+n-e+1):D;return o<0||s.length!==n-e+1?a(i?`piece frames missing`:`long shot`):U(e,n,s,()=>z(i),i)},U=async(i,a,o,c,l,u,d)=>{let f=u?.closer,p=e=>({first:i,last:a,reason:e}),h=e=>({...p(e),late:!0}),v=B(i,a,l),y=tt(t,i,a);if(!v||!y)return p(`outside the buffer`);let{start:b,final:C,latest:w}=v,{deadline:T}=v,E=!1,D=()=>{let{time:e,playing:t,pieces:r,rate:i}=n.head(),a=!C&&i>1?b:T;return E||=!n.active()||!!l&&!r||t&&e>=a,!E};if(!D())return h(`already playing`);if(!V(i,a,l,f))return h(`not enough time`);let k=l&&O?O.pictureRate:t.pictureRate,A=we(ze(t,k)),j=Oe(A)&&V(i,a,l,f,!0),N=Oe(A)&&!j?Te:De(A),{epoch:F}=n.head(),I=a-i+1,L=(...e)=>{!u&&n.head().epoch===F&&S.took(...e)};if(s()){let t=[],n=u?u.hashes:M;for(let e=i;e<=a;e++)t.push(await(n?.get(e)?.catch(e=>`unhashed: ${String(e)}`)??`missing`));m(`planes`,{frames:t}),m(`luma16`,{frames:await _(e.device,o)})}let R=rt(t),z=l?Yc(l.frames,R,C,N):Hc(i+R,a+R,t.next+R,N),H={frames:[i,a],...z,step:N},U=(e,r)=>{let o=yl(e,R,`auto`),{playing:s,time:c,rate:d}=n.head(),f=b<c+Ne(d,t.track),p=t.planes||C||s&&f,m=f&&u?.revisit,h=!!t.planes&&C&&f,g=m?()=>m.take(h):()=>x.take(i,a,h&&!u);return{first:i,last:a,pictureRate:k,reason:o?`moved`:r,shot:o,checked:e,independentShare:e.independentShare,take:!l&&p?g:void 0,offer:!l&&!p&&!s?()=>x.offer(i,a):void 0}};{if(o.length<2)return c(y.base),p(`one frame`);if(!g&&I<5)return c(y.base),ie.signal.throwIfAborted(),D()?{...p(`short`),independentShare:void 0}:h(`already playing`);g??=await zc(e,()=>{ie.signal.throwIfAborted();let e=n.yield();return e&&pe(ie.signal)(e)});let t=performance.now(),i=await g.analyze(o,H,R,D,r.width<=960||r.height<=540,l?.core,P),a=performance.now();return c(y.base),ie.signal.throwIfAborted(),L(`fast`,a-t,I,i.pairs===I-1&&i.why!==`already playing`),s()&&(i.diag&&m(`fast-diag`,i.diag),i.track&&m(`tracks`,{tracks:[{model:i.track.model,support:i.track.support,size:i.track.size,frames:i.track.frames,...i.track.matrices&&{matrices:Array.from(i.track.matrices)}}]}),i.diag&&m(`plan`,{lead:0,frames:H.frames,first:H.first,outputs:H.outputs})),D()?i.shot?U({...i.shot,independentShare:i.independentShare,autoRefusal:i.autoRefusal},i.why):{...p(i.why),independentShare:i.independentShare,...i.why===`already playing`&&{late:!0}}:h(`already playing`)}},W=([e,n],r,i)=>{s()&&(h(),F=void 0,m(`shot`,{a:e,b:n,count:n-e+1,whole:r,start:nt(t,i?.core[0]??e)??null,...i&&{piece:i}}),m(`cuts`,Array.from({length:n-e+2},(t,n)=>N.get(e+n)??null)))},G=e=>{s()&&(m(`held`,{outputs:e.shot?.outputs??null,held:e.shot?.moved?.held??null,gate:F??null}),m(`decision`,{first:e.first,last:e.last,reason:e.reason,independentShare:e.independentShare??null,converted:!!e.shot,held:e.shot?.moved?.held?.length??null}))},K=async(e,r)=>{let i=n.reported??0;if(r&&O&&r.core[1]<i&&!s()){O.done++,z(r),x.advance(O.from);return}if(!r&&e.frames[0]<i){e.frames[1]>=i&&n.active()&&n.decision({first:i,last:e.frames[1],reason:`partial shot`}),R(),x.advance(e.frames[1]+1);return}W(e.frames,e.whole,r);let a;try{let i=n.yield();if(i&&await i,!n.active())return;let o=await H(e,r);r&&O&&(o.first=r.core[0],o.last=r.core[1],o.pictureRate=O.pictureRate,o.piece={...r,shotStart:O.shotStart},O.done++,o.shot&&O.moved++,s()&&(r.index&&m(`joint`,tl(O.previous,o.shot,o.first,rt(t),!0)),O.previous=o.shot,r.final&&m(`long`,{first:O.shot,last:o.last,pieces:O.done,moved:O.moved}))),G(o),n.active()&&(n.decision(o),!r&&!re&&(o.late||o.closer)&&(a=o.first))}finally{z(r);let t=r&&O?O.from:e.frames[1]+1;if(s()){for(let e of M.keys())e<t&&M.delete(e);for(let e of N.keys())e<t&&N.delete(e)}x.advance(t,a)}},Y=async(e,t,r)=>{for(;n.active();){if(!n.head().pieces||E){j();for(let e of D.splice(0))e.destroy();if(E=!0,x.advance(t+1),x.trim(),r){let i=e.shot+e.done*Kc;n.decision({first:i,last:t,reason:`long shot`,piece:{index:e.done,shot:e.shot,shotStart:e.shotStart,final:!0,end:r===`end`,frames:[i,t],core:[i,t]}})}return}let i=Jc(e.shot,e.done,t,r);if(!i||(await K({frames:i.frames,whole:!0},i),i.final))return}},X=async e=>{if(!O)return K(e);let[n,r]=e.frames;try{if(n!==O.shot||!e.whole)throw Error(`Unexpected long shot boundary.`);await Y(O,r,t.complete&&r===t.next-1?`end`:`cut`)}finally{R()}},Z=0,ee=[],te,ne=!1,re=!1,ie=new AbortController,ae=e=>(ie.signal.aborted&&(e.close(),ie.signal.throwIfAborted()),e),oe=e=>{e&&ie.abort(new DOMException(`Closed`,`AbortError`)),re=!0,L(),j(),te?.close(),te=void 0,ne=!1,x.trim()},se=(e,n,r)=>{if(e+Z!==T||!r.native||(r.depth??8)!==(t.track.depth??8))throw Error(`The decoder did not supply consecutive native frames of the expected depth.`);T++;let i=p.push({kind:`planes`,encode:n});i.catch(()=>void 0),ee.push(i)},ce=r=>Gs(e,r,{native:!0,ordered:!0,simd:n.simd,gate:n.yield,signal:ie.signal,into:(e,r,i,a,o)=>{s()&&M.set(e+Z,u(r)),x.put(e+Z,r,o);let c=nt(t,e+Z);c!==void 0&&n.sample?.(c,r)},capture:void 0,groupCuts:s()?void 0:p.frameGroup,onCut:se}),le=(t,r)=>ba(e,t,f,{signal:ie.signal,ordered:!0,gate:()=>{if(!r.clean)return n.yield();r.clean=!1;let e=n.yield();if(e)return e.then(()=>{r.clean=!0});r.clean=!0},onCut:(e,t,i)=>{let a=r.clean;r.clean=!1,se(e,t,i),a&&n.releaseProbe?.()}}),ue=async({first:e,last:t,cut:n},r)=>{if(r&&n?.finished&&(s()&&N.set(n.n,n),await X(n.finished)),R(),T=-1,!r)throw Error(`Cannot verify the decoded frames at ${e}..${t}.`)},de,fe=async(r,i,a=r.last,o=!1)=>{ie.signal.throwIfAborted();let c=!!f&&!v&&!s()&&!i&&!o,l=(!t.planes||c)&&!i,u=r.first===0?de:void 0;if(o&&u?.refusal)return;if(de=void 0,u?.refusal)return ue(u.refusal,t.complete);let d=tt(t,r.first,a,o?`prefix`:l);if(!d)return oe();if(i&&(d.feed.planes=i),te&&(ne!==c||!l||!u&&T!==r.first)&&oe(),re=!1,!u&&T!==r.first){R(),x.clear(),T=r.first;let e=T===0&&t.fromStart;p.restart(T,e),P?.clear(),k=void 0,E=!e,s()&&(N.clear(),M.clear())}if(P){let e=t.groups[0]?.first??t.next;for(let t of P.keys()){if(t>e)break;P.delete(t)}}let m=l&&!te&&!c&&n.probe?.(r,d.feed);m&&(d.feed.planes=()=>m);let h={clean:c&&!te},_,y=e=>{if(!h.clean||re||ie.signal.aborted||!n.active())throw e;let t=_;return _=void 0,t?.close(),v=!0,de=u,fe(r,i,a,o)};try{_=ae(te??await(c?le(d.feed,h):ce(d.feed)))}catch(e){return y(e)}try{te&&(te=void 0,ne=!1,_.slide(d.feed,d.base-Z));let i=u?.epoch??n.head().epoch,f=u?.reading??0;for(Z=d.base;T<=a&&n.active();){let r=T,c=Math.min(a,r+6-1);if(o&&(!w()||c>=360||c-r+1!==6||!_.covered?.(r-Z,c-Z)))break;ee=[];let l=performance.now(),u;try{u=await _.range(r-Z,c-Z)}catch(e){return y(e)}if(u.verdict!==`frames`){L();let e=await Promise.allSettled(ee);await p.idle();let n=e.find(e=>e.status===`rejected`);if(n)throw R(),T=-1,n.reason;let a=e[0],s={first:r,last:c,cut:a?.status===`fulfilled`&&a.value.n===r?a.value:void 0};if(o&&u.flushed?.length){de={epoch:i,reading:f,refusal:s};return}return await ue(s,t.complete&&!!u.flushed?.length)}let d=0;try{let r=await Promise.all(ee);if(r.length!==u.luma.length||T!==c+1)throw Error(`Incomplete cut scan.`);f+=performance.now()-l,!C&&!g&&u.luma.length>=4&&n.active()&&!s()&&(C=!0,Rc(e).catch(()=>{}));for(let e of r){if(s()&&N.set(e.n,e),e.finished&&await X(e.finished),!n.active())return;let i=u.luma[d++];if(!O&&(D.length===360||D.length>=Kc+qc&&n.head().pieces)){let r=e.n-D.length,i=n.head().pieces?nt(t,r):void 0;i===void 0?(R(),E=!0):O={shot:r,shotStart:i,pictureRate:n.unfinished?.shot===r?n.unfinished.pictureRate:t.pictureRate,from:r,done:0,moved:0}}if((!k||e.finished)&&(k={first:e.n,through:e.n-1}),(O||E)&&k.through<e.n&&(k.through=r.find(t=>t.n>e.n&&t.finished)?.finished?.frames[1]??c),E)x.advance(e.n+1),x.trim(),i.destroy();else{if(D.push(i),P){let t=Sl(e);t&&P.set(e.n,t)}O&&await Y(O,e.n)}}}finally{for(let e of u.luma.slice(d))e.destroy()}}if(o)return de={epoch:i,reading:f},!re&&n.active()&&(te=_,ne=c),w()?void 0:`interrupted`;if(n.head().epoch===i&&S.took(`read`,f,T-r.first),t.complete&&T===t.next&&n.active()){let e=p.end(T-1);e&&await X(e)}else l&&!re&&n.active()&&(te=_,ne=c)}catch(e){throw L(),e}finally{j(),_!==te&&_?.close(),n.active()||L()}},me=()=>D.length&&V(T-D.length,T-1)?void 0:S.lead(xl),he=(e,t,r)=>n.active()&&D.length+t-e+1<=360&&V(e,t,void 0,r);return{scan:fe,lead:me,ready:he,again:async(r,i,a,o)=>{let c=he(r,i,a)?tt(t,r,i):void 0;if(!c)return;L(),W([r,i],!0);let l=[],d=x.revisit(r,i,!!t.planes&&!!a),f=s()?/* @__PURE__ */ new Map:void 0,p=()=>{for(let e of l.splice(0))e.destroy()};try{let t=d?.cached?d.source(c.feed,c.base):c.feed,m=d?.cached?void 0:d,h=ae(await Gs(e,t,{native:!0,ordered:!0,simd:n.simd,gate:n.yield,signal:ie.signal,into:m||f?(e,t,n,r,i)=>{let a=e+c.base;s()&&f?.set(a,u(t)),m?.put(a,t,i)}:void 0}));try{for(let e=r;e<=i;e+=6){let t=await h.range(e-c.base,Math.min(i,e+6-1)-c.base);if(l.push(...t.luma),t.verdict!==`frames`||!he(r,i,a))return}}finally{h.close()}let g=await U(r,i,l,p,void 0,{closer:a,revisit:d,hashes:f});return G(g),o?.(g),g}finally{p(),d?.release()}},pause:oe,trimSpare:x.trimSpare,loans:x,destroy:async()=>{oe(`dispose`),await p.idle(),g?.destroy(),R(),x.clear(),p.destroy()},get extActive(){return!!f&&!v&&!s()},get verifiedRange(){if(!k||k.first>k.through)return;let e=O&&{shot:O.shot,shotStart:O.shotStart,pictureRate:O.pictureRate};return{...k,parent:e}}}},wl=e=>{throw Error(`Cadence cannot use this stream. ${e}`)},Tl=(e,t)=>String.fromCharCode(e.getUint8(t),e.getUint8(t+1),e.getUint8(t+2),e.getUint8(t+3)),El=e=>{let t=[``,`A`,`B`,`C`][e[1]>>6],n=e[1]>>5&1?`H`:`L`,r=e[1]&31,i=0;for(let t=0;t<32;t++)e[2+(t>>3)]&128>>(t&7)&&(i|=1<<t);let a=Array.from(e.subarray(6,12));for(;a.length>1&&a.at(-1)===0;)a.pop();return`hev1.${t}${r}.${(i>>>0).toString(16).toUpperCase()}.${n}${e[12]}.${a.map(e=>e.toString(16).toUpperCase()).join(`.`)}`},Dl=e=>((e.length<4||e[0]!==1)&&wl(`Incomplete or unknown AVC configuration.`),`avc1.${[e[1],e[2],e[3]].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`),Ol=(e,t)=>{let n=Number(e.getBigUint64(t));return Number.isSafeInteger(n)||wl(`Invalid MP4 offset or time.`),n},kl=(e,t)=>{e.body+t>e.end&&wl(`Incomplete ${e.type} box.`)},Al=(e,t,n=0)=>{let r=t?.end??e.byteLength,i=[];for(let a=(t?.body??0)+n;a<r;){r-a<8&&wl(`Incomplete MP4 header.`);let t=e.getUint32(a),n=a+(t===1?16:8);n>r&&wl(`Incomplete MP4 size.`);let o=t===0?r:a+(t===1?Ol(e,a+8):t);(o<n||o>r)&&wl(`Invalid MP4 box length.`),i.length>=4096&&wl(`Too many MP4 boxes.`),i.push({type:Tl(e,a+4),start:a,body:n,end:o}),a=o}return i},jl=(e,t)=>{let n=e.filter(e=>e.type===t);return n.length!==1&&wl(`Expected one ${t} box.`),n[0]},Ml=(e,t,n)=>jl(Al(e,t),n),Nl=(e,t)=>{kl(t,4);let n=e.getUint8(t.body);return n>1&&wl(`Unsupported ${t.type} version.`),n},Pl=(e,t)=>{let n=Nl(e,t)?20:12;return kl(t,n+4),e.getUint32(t.body+n)},Fl=(e,t,n,r,i)=>{let a=Nl(e,t)?52:40;kl(t,a+44),[65536,0,0,0,65536,0,0,0,1<<30].some((n,r)=>e.getUint32(t.body+a+4*r)!==n)&&wl(`Unsupported video display transform.`);let o=e.getUint32(t.body+a+36)/65536,s=e.getUint32(t.body+a+40)/65536,c,l=!1;for(let t of n)if(t.type===`pasp`){kl(t,8);let n=e.getUint32(t.body),r=e.getUint32(t.body+4);(!n||!r||c!==void 0)&&wl(`Invalid video pixel aspect ratio.`),c=n/r}else if(t.type===`colr`){kl(t,10);let n=Tl(e,t.body);n===`nclx`?(kl(t,11),e.getUint8(t.body+10)&128&&wl(`Full range colour is unsupported.`)):n!==`nclc`&&wl(`Unsupported video colour profile.`);for(let n of[4,6,8]){let r=e.getUint16(t.body+n);[1,2,5,6].includes(r)||wl(`Live conversion requires SDR BT.709 or BT.601 colour.`),n===8&&(r===5||r===6)&&(l=!0)}}else[`clap`,`sinf`,`dvcC`,`dvvC`,`mdcv`,`clli`].includes(t.type)&&wl(`Unsupported ${t.type} video metadata.`);(!o||!s)&&wl(`Invalid video display dimensions.`);let u=c===void 0?o*i/s:r*c;return(u<.5||u>65535||c!==void 0&&(o!==r||s!==i)&&Math.abs(u-o*i/s)>1)&&wl(`Inconsistent video display dimensions.`),{...Y(r,i,u/i),...l&&{colorSpace:{matrix:`smpte170m`,fullRange:!1}}}},Il=e=>{let t=new DataView(e),n=Al(t,jl(Al(t),`moov`)),r=jl(n.filter(e=>{if(e.type!==`trak`)return!1;let n=Ml(t,Ml(t,e,`mdia`),`hdlr`);return kl(n,12),Tl(t,n.body+8)===`vide`}),`trak`),i=Ml(t,r,`tkhd`),a=Pl(t,i),o=Ml(t,r,`mdia`),s=Pl(t,Ml(t,o,`mdhd`));(!a||s<1e3||Al(t,r).some(e=>e.type===`edts`))&&wl(`Unsupported track timeline.`);let c=Ml(t,Ml(t,Ml(t,o,`minf`),`stbl`),`stsd`);kl(c,8),t.getUint32(c.body+4)!==1&&wl(`Expected a single video format.`);let l=Al(t,c,8);l.length!==1&&wl(`Expected one video entry.`);let[u]=l;if(!u||![`avc1`,`hvc1`,`hev1`].includes(u.type))return wl(`Live conversion requires H.264 or HEVC video.`);kl(u,78);let d=t.getUint16(u.body+24),f=t.getUint16(u.body+26),p=Al(t,u,78),m=u.type!==`avc1`,h=jl(p,m?`hvcC`:`avcC`);kl(h,m?23:7);let g=new Uint8Array(e.slice(h.body,h.end)),_=m?(g[17]&7)+8:8;if(_!==8&&_!==10||m&&(g[0]!==1||(g[16]&3)!=1||(g[18]&7)+8!==_))return wl(`Expected 8 or 10 bit 4:2:0 video.`);let v=m?El(g):Dl(g);try{q({width:d,height:f},_)}catch(e){return wl(e.message)}let y={codec:v,description:g,hardwareAcceleration:`prefer-software`,codedWidth:d,codedHeight:f,...Fl(t,i,p,d,f)},b=(g[m?21:4]&3)+1,x=jl(Al(t,jl(n,`mvex`)).filter(e=>e.type===`trex`&&(kl(e,24),t.getUint32(e.body+4)===a)),`trex`);return t.getUint32(x.body+8)!==1&&wl(`Unknown sample description.`),{id:a,timescale:s,config:y,defaults:{duration:t.getUint32(x.body+12),size:t.getUint32(x.body+16),flags:t.getUint32(x.body+20)},lengthSize:b,depth:_}},Ll=(e,t,n)=>{for(let r=0;r+t<e.length;){let i=0;for(let n=0;n<t;n++)i=256*i+e[r++];if((!i||r+i>e.length)&&wl(`Incomplete video access unit.`),n){let t=e[r]>>1&63;if(t===19||t===20)return`closed`;if(t===21)return`open`}else if((e[r]&31)==5)return`closed`;r+=i}},Rl=(e,t,n)=>()=>(kl(t,n+4),n+=4,e.getUint32(t.body+n-4)),zl=(e,t,n)=>{let r=n;for(let i=0;i<t.length;){let a=t[i];a.key&&(r=n&&!!a.open);let o=a.data.byteOffset,s=o+a.data.byteLength,c=i+1;for(;!r&&c<t.length&&!t[c].key&&t[c].data.byteOffset===s;)s+=t[c++].data.byteLength;let l=e.slice(o,s);for(;i<c;i++){let e=t[i];e.data=new Uint8Array(l,e.data.byteOffset-o,e.data.byteLength)}}},Bl=(e,t,n,r=!0)=>{Number.isFinite(n)||wl(`Invalid playback offset.`);let i=new DataView(t),a=Al(i),o=[],s=a.filter(e=>e.type===`mdat`),c=!e.config.codec.startsWith(`avc1.`),l=t.byteLength;for(let r of a)if(r.type===`moof`)for(let a of Al(i,r)){if(a.type!==`traf`)continue;let u=Al(i,a),d=Rl(i,jl(u,`tfhd`),0),f=d()&16777215;if(d()!==e.id)continue;u.some(e=>e.type===`senc`)&&wl(`Encrypted video cannot be converted.`);let p=f&1?d()*2**32+d():r.start;f&2&&d()!==1&&wl(`Video format changed.`);let m=f&8?d():e.defaults.duration,h=f&16?d():e.defaults.size,g=f&32?d():e.defaults.flags,_=jl(u,`tfdt`),v=Nl(i,_);kl(_,v?12:8);let y=v?Ol(i,_.body+4):i.getUint32(_.body+4),b=p;for(let r of u){if(r.type!==`trun`)continue;let a=Nl(i,r)===1,u=Rl(i,r,0),d=u()&16777215,f=u();f+o.length>4096&&wl(`Too many frames in a single append.`),d&1&&(b=p+(u()|0));let _=d&4?u():g;if(!f)continue;let v=s.find(e=>b>=e.body&&b<e.end);for(let r=0;r<f;r++){let i=d&256?u():m,s=d&512?u():h,f=d&1024?u():r===0?_:g,p=d&2048?u():0,x=y+(a?p|0:p);(!i||!s||s>l||!Number.isSafeInteger(x)||!v||b+s>v.end)&&wl(`Incomplete video sample.`);let S=new Uint8Array(t,b,s),C=f&65536?void 0:Ll(S,e.lengthSize,c),w=n+x/e.timescale;o.push(C===`open`?{time:w,key:!0,open:!0,data:S}:{time:w,key:!!C,data:S}),b+=s,l-=s,y+=i}}}return zl(t,o,c&&r),o},Vl=class extends Error{},Hl=(e,t,n)=>{let r=Math.min(t-1,e+12);if(!(n>=r))return{first:Math.max(n+1,e-12),last:r}},Ul=(e,t)=>{let n=t+1;for(;n>0&&e[(n-1)%e.length]===n-1;)n--;return n===0?0:n+12},Wl=async(e,t=K,n,r=!1,a=!1,o,s=()=>!0)=>{o?.throwIfAborted();let c=new AbortController,l=te(t),u=Array.from({length:a?5:l?2:1},()=>new OffscreenCanvas(t.width,t.height)),d=()=>{o?.throwIfAborted(),c.signal.throwIfAborted()},f=u.map(n=>Ss(e,n,t,d)),p=ms(e,t,d),m=Promise.all([Promise.all(f),p]),[h,g]=await(o?pe(o)(m):m).catch(e=>{c.abort();for(let e of[...f,p])e.then(e=>e.destroy(),()=>{});throw e}),_=!0,v,y,b=()=>{y?.close(),y=void 0};return{begin:async(o,d,f,p=!1)=>{b(),g.forget();let[m,x]=d.frames,S=tt(o,m,x,p);if(!S||!d.moved)return;let C=S.feed.planes,w=e=>n&&!p&&C?dt(n,S.base,S.samples,e,C):C;S.feed.planes=f?f(S.base,w):w(x);let T=S.base,E=S.feed.units,D=0,O=m+rt(o),k=e=>({...no(e,`own`,t),readingsOnly:!0}),A=k(d),j=new Set(d.moved.held?.map(e=>e.k)),M=d.sourceHolds,N,P=[],F=await Gs(e,S.feed,{native:!0,luma:!1,simd:r,signal:c.signal,into:(e,t)=>{let n=N?.(e+T,t);n&&P.push(n)},display:{...t,put:(e,t,n)=>{if(!t.native||(t.depth??8)!==(o.track.depth??8))throw Error(`The renderer did not receive matching native colour.`);g.putCells(e+T-m,n)}}});y=F;let I=-1,L=-1,R=-1,z=[],B,V=e=>{let[t,n]=e.frames;if(!p||f||F!==y||!F.slide||!e.moved||t<=d.frames[0]||t>m+I)return!1;let r=Math.floor(ke(d.first+d.outputs-1,d.step)+.5);if(Math.floor(ke(e.first,e.step)+.5)!==r+1)return!1;let i=tt(o,t,n,!0);if(!i)return!1;let a=i.base-T;return E[a]?.key?(F.slide(i.feed,a),E=i.feed.units,T=i.base,D=t-m,d=e,A=k(e),j=new Set(e.moved.held?.map(e=>e.k)),M=e.sourceHolds,B=void 0,z=[],R=L=-1,!0):!1},H=(e,t=!1)=>{if(F===y&&e.moved?.tracks===A.tracks&&(t||e.first===d.first&&e.outputs===d.outputs&&ke(1,e.step)===ke(1,d.step)))return B=void 0,z=t&&a?z.filter(({k:e,blurred:t})=>e%2==0&&!t).map(e=>({...e,k:e.k/2})):[],d=e,j=new Set(e.moved.held?.map(e=>e.k)),M=e.sourceHolds,R=L=-1,Math.max(0,Ul(g.inStore,I)-D)},U=async(e,t)=>{let n=Hl(e,A.count,I-D);if(!n)return;let r=t&&n.first===n.last?`draw`:`card`,i=m+D-T;try{if((await F.range(i+n.first,i+n.last,r)).verdict!==`frames`)throw new Vl(`The player could not verify the pictures needed for this shot.`);if(I=D+n.last,F===y)for(let e of P)e()}finally{P.length=0}},W=e=>(a?e*(d.step??Te)[0]:e-(B??=e))%u.length,G=async(t,n,r=0,a)=>{let{n:o}=t,s=L===o?void 0:g.prepare(o,D,ro(A,o)),c=g.outputDirect(t,A.tau,D),l=e.device.createCommandEncoder();if(s||c.job){let e=l.beginComputePass();for(let t of[s,c.job])t&&(typeof t==`function`?t:t[0])(e);e.end()}if(L=o,h[r].encode(l,c,n,a),e.device.queue.submit([l.finish()]),await i(e.device.queue),_=!1,e.uncaptured.length)throw Error(e.uncaptured[0]);return!c.compute},K=e=>ke(e,d.step)-(O+D),q=e=>{let[t,n]=d.step??Te,r=e+O+D;if(d.previousStep===r||d.nextStep===r)return!0;let i=Math.min(d.pendingTail??d.first+d.outputs,Math.ceil((r+1)*n/t));for(let e=Math.max(d.first,Math.floor(r*n/t)+1);e<i;e++)if(!j.has(e-d.first))return!0;return!1},J=()=>F===y&&s(),Y=async(n,r)=>{let{open:i}=fo[r];if(!i||Ee(n,d.step)&&j.has(n-d.first))return;let a=K(n),o=[a-i/2,a+i/2].every(e=>q(Math.floor(e)))?go(A,a,r):void 0;if(o&&!v){let n=await ys(e);if(!J())return;v??=n(t,g.prepared)}return o&&v&&{...o,by:v}},X=e=>{let t=e+1<d.first+d.outputs?Ae(K(e+1),A.count):A.count;return co(A,K(e),!1,t)},Z=(e,n,r,i,a)=>{let o=r?Wa(n,t):X(e);return G(o,i,W(e),a).then(e=>({unmoved:e,blurred:!!a}),e=>({error:e}))},ee=async(e,t,n)=>{if(n!==`off`&&(!v||p&&e+6>=d.first+d.outputs))return!1;let r=at(o,e,d.first,d.outputs,j,M,d),i=Ae(K(e),A.count);if(!r||r.frame!==i+m+D)return!1;let a=Hl(i,A.count,I-D);if(a&&(l&&(n!==`off`||z.some(e=>e.blurred))||a.first!==a.last||!F.buffered?.(m+D-T+a.first)||(await U(i,!0),!J())))return!1;let s=n===`off`?void 0:await Y(e,n);return J()?(z.push({k:e,colour:t,copy:r.sourceOnly,blurred:!!s,ready:Z(e,i,r.sourceOnly,t,s)}),!0):!1};return{prime:async(e,t)=>{if(F!==y||!s(!0)||e<d.first||e>=d.first+d.outputs)return;let n=Ae(K(e),A.count);if(N=t,await U(n,!1),!_||F!==y||!s(!0))return;let r=K(e),i=e+1<d.first+d.outputs&&Ae(K(e+1),A.count)===n,a=Number.isInteger(r)?i?X(e+1):co(A,r+.4,!1,n+1):X(e);await G(a,`bt709`)},draw:async(e,t=`bt709`,n=`off`)=>{if(!J()||e<=R||e<d.first||e>=d.first+d.outputs)return;R=e;let r=at(o,e,d.first,d.outputs,j,M,d),i=Ae(K(e),A.count);if(!r||r.frame!==i+m+D||(await U(i,!0),!J()))return;for(;z[0]&&z[0].k<e;)z.shift();(z[0]?.k!==e||z[0].colour!==t)&&(z=[]);let s=z.shift(),c=s&&s.copy===r.sourceOnly&&!(s.blurred&&n===`off`&&Ee(e,d.step))?s:void 0,f=c||n===`off`?void 0:await Y(e,n);if(!J())return;let h=c?.ready??Z(e,i,r.sourceOnly,t,f),g=a||l&&!p?Math.min(d.first+d.outputs,e+u.length):0;for(let r=e+1+z.length;r<g&&await ee(r,t,n);)r++;let _=await h;if(`error`in _)throw _.error;if(J())return{...r,unmoved:_.unmoved,blurred:_.blurred,image:u[W(e)].transferToImageBitmap()}},resume:H,follow:V,close:()=>{F===y&&b()}}},destroy:()=>{c.abort(),b();for(let e of h)e.destroy();v?.destroy(),g.destroy()}}},Gl=64,Kl=36,ql=512,Jl=(e,t,n)=>Math.floor((e+.5)*n/t),Yl=(e,t,n)=>{let r=/* @__PURE__ */ new Uint32Array(9216),i=0;for(let a=0;a<2304;a++){let o=a*137%2304,s=Jl(o%Gl,Gl,e),c=Jl(Math.floor(o/Gl),Kl,t),l=s>>1,u=c>>1;if(!l||!u||l+1>=n.stride||u+1>=n.rows)continue;let d=u*n.stride+l;r[i++]=o,r[i++]=c*e+s,r[i++]=n.u+d,r[i++]=n.v+d}return{w:e,h:t,indices:r.subarray(0,i)}},Xl,Zl=(e,t,n,r=K)=>{let{width:i,height:a}=r,o=q(r,n);if(t.length!==o.bytes)return;let s=n===10?4:1,c=n===10?new Uint16Array(t.buffer,t.byteOffset,t.length/2):t,l=new Uint16Array(ql),u=new Uint16Array(ql),d=0,f=0,p=1/0,m=-1/0,h=3*s,g=(e,t,n)=>Math.abs(c[e-1]-n)<=h&&Math.abs(c[e+1]-n)<=h&&Math.abs(c[e-t]-n)<=h&&Math.abs(c[e+t]-n)<=h;(Xl?.w!==i||Xl.h!==a)&&(Xl=Yl(i,a,o));let _=Xl.indices;for(let e=0;e<_.length&&d<ql;e+=4){let t=_[e],n=_[e+1],r=_[e+2],a=_[e+3],h=c[n],v=c[r],y=c[a],b=Math.abs(v-128*s)+Math.abs(y-128*s),x=b<=2*s;if((x?f>=ql||h<40*s||h>200*s:b<18*s)||!g(n,i,h)||!g(r,o.stride,v)||!g(a,o.stride,y))continue;let S=x?u:l,C=x?f:d;S[C]=t,S[C+1]=h,S[C+2]=v,S[C+3]=y,x?(f+=4,p=Math.min(p,h),m=Math.max(m,h)):d+=4}return d<48?f<48||m-p<24*s?void 0:{type:`swatch`,time:e,depth:n,width:Gl,height:Kl,codes:f===ql?u:u.slice(0,f),neutral:!0}:{type:`swatch`,time:e,depth:n,width:Gl,height:Kl,codes:d===ql?l:l.slice(0,d)}},Ql=async(e,t)=>{let n,i,a;try{let{displayWidth:o,displayHeight:s}=t;if(!e||!o||!s||o*s>35389440)return;let c=o*4,l;e.pushErrorScope(`validation`);try{n=e.createTexture({size:[o,s],format:`rgba8unorm`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.COPY_SRC|GPUTextureUsage.RENDER_ATTACHMENT}),e.queue.copyExternalImageToTexture({source:t},{texture:n},[o,s]),i=e.createBuffer({size:c*Kl,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});let r=e.createCommandEncoder();for(let e=0;e<Kl;e++)r.copyTextureToBuffer({texture:n,origin:[0,Jl(e,Kl,s)]},{buffer:i,offset:e*c},[o,1]);e.queue.submit([r.finish()])}finally{l=e.popErrorScope().then(e=>!e,()=>!1)}let u=r(i,e.queue,GPUMapMode.READ),d=new Promise(e=>{a=setTimeout(()=>e(!1),500)});if(!await Promise.race([Promise.all([l,u]).then(([e])=>e),d]))return;let f=new Uint32Array(i.getMappedRange()),p=/* @__PURE__ */ new Uint32Array(2304);for(let e=0;e<Kl;e++)for(let t=0;t<Gl;t++)p[e*Gl+t]=f[e*o+Jl(t,Gl,o)];return new Uint8ClampedArray(p.buffer)}catch{return}finally{clearTimeout(a),t.close(),i?.destroy(),n?.destroy()}},$l=e=>e.piece?.shot??e.first,eu=(e,t,n)=>t.pendingTail??t.first+t.outputs-(e.piece&&e.tail!==`draw`?Zc(e.piece,rt(n),t.step):0),tu=(e,t,{step:n})=>e.tail===`wait`||e.tail===`cut`&&!Ee(t,n),nu=({step:[e,t]=Te})=>t*Math.ceil(2/e),ru=e=>{e.pixels?.release(),e.pixels=void 0,e.claim=void 0},iu=(e,t,n)=>{let r=t.first,i=t.first+t.outputs;for(;r<i;){let a=Math.floor((r+i)/2),o=it(e,a,t.step);o&&o.to>n?i=a:r=a+1}return r},au=(e,t,n)=>{let r=t.first+t.outputs,[,i]=t.step??Te,a=new Set(t.moved?.held?.map(e=>e.k));for(let o=i*Math.ceil(iu(e,t,n)/i);o<r;o+=i){let r=it(e,o,t.step);if(r&&r.from>=n&&!a.has(o-t.first))return o}return r},ou=({rate:e,bufferMs:t=300,time:n,joined:r,recovering:i},a)=>{let o=Math.max(t,Math.min(300,80*e));return a&&n>=a.start&&(r===$l(a)?i&&(o=Math.max(180,o)):o=Math.min(300,Math.max(180,o))),o/1e3*Math.min(1,e)},su=(e,t,n,r,i)=>{let a=.08*r.rate,o=au(e,n,r.time+a);if(t.lateEpoch!==r.epoch||r.time-i<=a)return o;let s=nu(n),c=o+s,l=c-n.first;if(l+s>n.outputs||n.moved?.held?.some(e=>e.k>=l&&e.k<l+s))return o;let u=it(e,o,n.step),d=it(e,c,n.step),f=ou(r,t);return!u||!d||d.from>r.time+f||d.from-u.from>ou(r)-f?o:c},cu=6,lu=({step:[e,t]=Te})=>24*t/e,uu=(e,t)=>{let n=e&&lu(e);return n&&(n!==60||t!==60)?{effectivePictureRate:n}:{}},du=(e,t)=>{let n=e.checked??e.standard??e.deferred?.span;if(!n)return!1;let[r,i]=n.step??Te;return 24*i%(r*t)==0},fu=6e4,pu=(e,t,n)=>(e.falling=t<n/2&&t<(e.lead??-1/0)?(e.falling??0)+1:0,e.lead=t,e.falling>1),mu=(e,t,n,r)=>{let[i,a]=t.step??Te,o=[i+1,a],s=Math.floor((n-1)*i/o[0])+1,c=!!t.sourceHolds?.has(n-t.first-1),l=it(e,s,o);return{afterCopy:c,slot:l,next:c&&l&&l.to<=r?s+1:s}},hu=(e,t,n,r,i)=>{let a=n.moved?.tracks[n.moved.lead];if(!a||!t.core||!t.checked)return i;let o=rt(e),s=n.frames[0]+o,[c,l]=n.step??Te,u=_l(t.core,t.checked,o,r,[c+1,l]).shot;if(!u||!(u.moved?.held?.length||n.sourceHolds?.size))return i;let d=new Set(u.moved?.held?.map(e=>u.first+e.k)),f=Kr(a);for(;i>n.first&&i<n.first+n.outputs;){let t=it(e,i,n.step);if(!t)break;let{next:r,afterCopy:o}=mu(e,n,i,t.from);if(r>=u.first+u.outputs)break;let c=d.has(r);if(c&&(it(e,r,u.step)?.from??0)>t.from){i++;continue}if(o===c)break;let l=ke(i-1,n.step)-s,p=ke(r,u.step)-s;if(!qi(a,f,l,p,o?l:p))break;i++}return i},gu=`checking buffered pictures`,_u=`unverified pictures`,vu=`skipped to keep up`,yu=[2,3,1,3,2,1,3,1],bu=[2,1,2,1,3,3,3,1],xu=e=>e.groups[0]?.samples[0].n??e.next,Su=e=>e.track.config.colorSpace?.matrix===`smpte170m`?`bt601`:`bt709`,Cu=(e,t,n,r,i)=>{let{plan:a,source:o}=t,{time:s,epoch:c,rate:l,background:u,ended:d,playing:f,mode:p}=r;if(!e.planes||u||d||a.first<i||s<=a.start||s>=a.end)return;if(!n&&(!f||p===`original`))return t;if(n!==a||!a.selected)return;let m=o.resume(a.selected);if(m===void 0)return;let h=nt(e,a.first+m);if(!(h===void 0||h>s+ou(r)))return{plan:a,source:o,k:au(e,a.selected,Math.max(h,s+.08*l)),epoch:c,join:!0}},wu=(e,t)=>{let n,r,i,a,o=!1,l=e=>ht(e.module,e.description,e.hevc,e.depth),u=0,d=0,f=!1,p=!1,h={type:`clock`,epoch:0,time:0,playing:!1,rate:1,mode:`auto`,revision:0},g=0,_,v=new AbortController,y=c(),b=c(`display`),x=b!==y,S,C,w=0,T=0,E=!0,D=e=>!f&&!h.colour&&h.sampleColour!==!1&&e>=w&&e>=h.time+(h.paused?.5/24:.1),O=(t,n,r)=>{T<2&&(!r||r.neutral)&&(E=!1);let i=(E?bu[T%bu.length]:yu[T%yu.length])+(T<48?0:8);T++,w=n+(i-.5)/24,r&&e({...r,matrix:Su(t)},[r.codes.buffer])},k,A=-1,j=-1,M,N=0,P=0,F,I=!1,L,R,z=()=>{L?.controller.abort(),L=void 0,R?.reader.close(),R=void 0},B=(e,t)=>{if(R){if(R.group!==e){z();return}try{R.reader.slide(t,0);let{reader:e}=R;return R=void 0,e}catch(e){throw z(),e}}},V,H,U=!1,W=0,G,K,q,Y=()=>q?.promise,Z=()=>{if(f)throw Error(`Closed`);if(!(h.ended||I))return(q??K)?.promise.then(Z)},ee=/* @__PURE__ */ new Set,ne=[],re=!1,ie,ae=(t,n=!1)=>{let r=t?.prepared;if(t&&r)for(;r.length;){let{start:i,picture:a}=r[0],o=n||!h.playing||h.epoch!==a.epoch||a.until<=h.time;if(!o&&i>h.time+ou(h,t.plan))break;r.shift(),o?a.image.close():e(a,[a.image])}},oe=e=>{let t=dl(h.mode);return e.deferred&&t!==void 0&&Math.fround(e.deferred.share)<=Math.fround(t)},se=(e,t,n,r)=>{e.tail=r?`cut`:`draw`;let i=e.selected;if(!i||!e.core)return;if(!r){i.pendingTail=void 0;return}let a=[];for(let n=eu(e,e.core,t);n<e.core.first+e.core.outputs;n++)Ee(n,e.core.step)||a.push(n);let o=rt(t);e.core=nl(e.core,{frame:n,held:a},o);let s=_l(e.core,e.checked,o,h.mode,i.step??Te,!0),c=s.shot&&bl(s.shot);if(e.selected=c,!c){e.reason=s.reason??`repeated frame holds`;return}i.continuation&&(c.continuation=i.continuation,c.previousStep=i.previousStep,i.sourceHolds&&(c.sourceHolds=/* @__PURE__ */ new Set([...i.sourceHolds,...c.sourceHolds??[]]))),G?.plan===e&&G.epoch===h.epoch&&G.source.resume(c)},ce=(e,t,n)=>{let{mode:r}=h,i=rt(t),a=r!==`auto`&&e.checked?vl(e.checked,i,r):void 0,o=r===`auto`?e.standard:a?.shot;e.reason=a?.reason??(r===`original`?`original mode`:e.autoReason);let s=ze(t,e.pictureRate),c=we(s);e.reducedUntil=(e.pictureRate===40||e.pictureRate===120)&&s!==e.pictureRate?t.slowUntil[e.pictureRate]:void 0;let l=o,u;if(e.piece){let t=e.piece;e.tail=t.final?`draw`:`wait`,e.disputedHead=!1,l=h.pieces&&o?Xc(o,t,i):void 0,h.pieces?o&&!l&&(e.reason=`incomplete long-shot plan`):e.reason=`long-shot analysis off`}let d=l&&_l(l,e.checked,i,r,c);if(e.selected=d?.shot&&bl(d.shot),e.piece){let a=e.piece;if(n?.piece?.shot===a.shot&&n.piece.index+1===a.index){let o=tl(n.selected&&n.core,e.selected&&e.unverified!==h.epoch?l:void 0,a.core[0],i);se(n,t,o.frame,o.held.length>0),e.disputedHead=o.held.length>0,o.held.length?l&&(l=nl(l,o,i),d=_l(l,e.checked,i,r,c,!0),e.selected=d.shot&&bl(d.shot)):u=n.selected}e.selected&&e.tail===`wait`&&(e.selected={...e.selected,pendingTail:Qc(e.selected,a,i)})}if(e.core=l,l&&!e.selected&&(e.reason=d?.reason??`repeated frame holds`),oe(e)){let t=e.failedRecheck;e.reason=h.ended||e.end<=h.time?`already playing`:t?.epoch===h.epoch?t.reason:gu}e.unverified===h.epoch?(e.selected=void 0,e.reason=_u):e.unverified=void 0,u&&e.selected&&ot(t,u,e.selected),e.selectedEpoch=h.epoch,e.revision=h.revision,re=!0},le,ue=e=>{if(!le)return;let{gpu:t,plan:n,expires:r,timer:i}=le;if(le=void 0,clearTimeout(i),e===n&&performance.now()<r&&!t.uncaptured.length)return t;_e(t)},de,fe=()=>{de?.device.destroy(),de=void 0},me=()=>{f=!0,z(),ae(G,!0),q?.resolve(),K?.resolve(),k?.close(),_?.pause(`dispose`),v.abort(),G?.source.close(),H?.destroy();for(let e of ne)ru(e);ue(),fe();for(let e of ee)e.device.destroy();ee.clear()},he=(t,n)=>{f||(me(),e({type:`original`,reason:String(t instanceof Error?t.message:t).split(`
`)[0].slice(0,240),...n&&{final:n}}))},ge=async(e,t=y)=>{ue(),fe();let n;if(e){let{signal:r,request:i}=e,a=pe(r);n=await a(i),n===null&&!r.aborted&&(n=await a(bt(t))),r.throwIfAborted()}let r=await(n===void 0?xt(t):xt(t,[],n));if(s()&&m(`adapter`,{asked:t,info:r.info,features:r.features,timestamps:r.timestamps,limits:r.limits}),f||e?.signal.aborted)throw r.device.destroy(),Error(`Closed`);return ee.add(r),r.device.lost.then(()=>{ee.has(r)&&he(`The graphics device was lost.`)}),r.device.addEventListener(`uncapturederror`,({error:e})=>{ee.has(r)&&he(`The graphics device reported an error: ${e.message}`)}),r},_e=e=>{e&&ee.delete(e)&&e.device.destroy()},ve=(e,t)=>{let r=!1,i=!1,a=async()=>{i=!0;try{for(;r&&n&&!f;)r=!1,await e(n)}catch(e){he(e)}finally{i=!1,t?.()}};return()=>{!f&&n&&(r=!0,i||a())}},ye=async(e,t)=>{try{return{value:await t}}catch(t){if(!(t instanceof Vl))throw t;ae(e,!0),e.source.close(),G===e&&(G=void 0);let{plan:n}=e;ru(n),n.partial=void 0,n.unverified=e.epoch,n.selected=void 0,n.reason=_u,re=!0,je()}},xe=e=>(K??=Promise.withResolvers(),e()),Se=(e,t)=>{let{time:n,epoch:r,revision:i}=h,a=xu(e),o;for(let s of ne){let c=s.deferred&&(s.selectedEpoch!==r||s.reason===gu&&s.end<=n),l=s.unverified!==void 0&&s.unverified!==r;if(s.first<a)continue;let u=s.selectedEpoch!==r,d=s.sent===r||s.partial?.epoch===r,f=!d&&!s.piece&&(G?.plan!==s||G.epoch!==r),p=f&&h.playing&&s.reducedUntil!==void 0&&performance.now()>=s.reducedUntil,m=f&&s.pictureRate!==e.pictureRate&&(s.start>n||u)&&du(s,e.pictureRate);m&&(s.pictureRate=e.pictureRate),(!d&&s.pictureRate===t||m||p||s.revision!==i||c||l||s.piece&&u)&&ce(s,e,o),o=s}},Ce=(e,t)=>ne.find(n=>n.selected&&n.sent!==h.epoch&&n.first>=e&&n.end>h.time&&n.start<h.time+t),De=(e=!1)=>!f&&(h.playing||e&&!!h.paused)&&!h.background&&!h.ended&&h.mode!==`original`&&G?.epoch===h.epoch,Oe=(e=!1)=>De(e)&&!!G&&h.time<(e?G.plan.end:G.plan.selected?.continues??G.plan.end),ke=e=>(t,n)=>{if(!G||!Oe(!0)||h.colour)return;let{epoch:r}=G,i=nt(e,t);if(i===void 0||!D(i))return;let a=Zl(i,n,e.track.depth??8,J(e.track.config));return()=>{G?.epoch===r&&Oe(!0)&&D(i)&&(O(e,i,a),a&&(G.colourOfferedUntil=i))}},Ae=(t,n=!1)=>{re=!1;let r=ne.flatMap(e=>{let{start:n,end:r,selected:i,piece:a}=e;if(!i)return[];let o=i.moved?.held?.map(e=>e.k)??[];if(a&&e.tail!==`draw`){let n=eu(e,i,t)-i.first;for(let t=n;t<i.outputs;t++)tu(e,i.first+t,i)&&!o.includes(t)&&o.push(t);o.sort((e,t)=>e-t)}return[{start:n,end:r,outputs:i.outputs,heldOutputs:o,...uu(i,t.pictureRate),...a&&{piece:a.index}}]}),i=ne.map(({start:e,end:t,selected:n,reason:r,independentShare:i,piece:a})=>({start:e,end:t,converted:!!n,reason:r,...a&&{piece:a.index},...i!==void 0&&{independentPercent:i*100}}));e({type:`plans`,revision:h.revision,plans:r,decisions:i,...n&&{settled:!0}})},je=ve(async t=>{let{time:n,epoch:i,rate:a,mode:o}=h,s=xu(t);Se(t);let c=Ne(a,t.track),l=h.background||h.ended,u=te(X(t.track.config)),d=b==="default"&&t.fromStart&&n===0,p=h.paused&&(u||d),m=(h.playing||p||le)&&!l&&o!==`original`?Ce(s,c):void 0;le&&le.plan!==m&&ue();let _=m&&(h.playing||p&&m.start>=n&&(u||m.first===0))?m:void 0;if(G&&(G.epoch!==i||G.plan!==_)){let e=G.plan,r=G.prepared?.[0]?.start??(e.selected&&it(t,G.k,e.selected.step)?.from)??1/0;ae(G,!0);let a=G.epoch===i&&e.sent===i&&e.tail===`draw`&&e.piece&&_?.piece&&_.selected&&e.piece.shot===_.piece.shot&&e.piece.index+1===_.piece.index&&G.source.follow(_.selected)&&_?.selected?{plan:_,epoch:i,source:G.source,colour:G.colour,notBefore:_.selected.continuation&&G.notBefore,join:h.joined!==$l(_),k:iu(t,_.selected,n)}:Cu(t,G,_,h,s);if(!a){if(G.epoch===i&&_&&_.first<G.plan.first&&G.colour){let{colour:e,offeredUntil:t}=G;G.plan.partial={epoch:i,from:r,colour:e,offeredUntil:t}}G.source.close(),ru(G.plan)}G=a}for(;ne.length&&ne[0].first<s;)ru(ne.shift()),re=!0;re&&Ae(t);for(let e of ne)e.pixels&&(l||e.end<=n||!e.selected&&e!==G?.plan)&&ru(e);if((l||H&&!_&&!G&&Math.abs(n-W)>=c)&&(H?.destroy(),H=void 0,_e(C),C=void 0),!_?.selected)return;W=n;let y=_.selected,x=lu(y),S=$l(_),w=_.piece?eu(_,y,t):y.first+y.outputs,T=nu(y),E=_.tail===`wait`?w:y.first+y.outputs;await xe(async()=>{let s=_.pictureRate===120;if(H&&!G&&U!==s&&(H.destroy(),H=void 0),!H){if(C??=ue(_)??await ge(void 0,b),f)return;let e=X(t.track.config);if(Pa(C.device,J(t.track.config),e,t.track.depth).catch(()=>{}),H=await Wl(C,e,V,!t.planes&&!!r,s,v.signal,Oe),U=s,f){H.destroy();return}}if(h.epoch!==i)return;if(!G){_.pixels??=_.claim?.(),_.claim=void 0;let e=await H.begin(t,y,_.pixels?.pictures,!!_.piece);if(!e)return;if(f||h.epoch!==i){e.close();return}let r=_.partial?.epoch===i?_.partial:void 0;_.partial=void 0;let a=h.sampleColour&&!h.colour,o=a?Math.max(n,h.time):n;if(G={plan:_,epoch:i,source:e,join:o>_.start&&(!_.piece||h.joined!==S),...r,k:iu(t,y,Math.max(o,r?.from??o))},Oe(!0)&&(a||_.start>h.time||G.join||p)){let n=a?e.prime(G.k,ke(t)):e.prime(G.k);if(!await ye(G,n))return}h.epoch===i&&G.join&&!r&&(G.k=su(t,_,y,h,n))}if(!h.playing||h.epoch!==i)return;let c=G.colourOfferedUntil,l=h.sampleColour&&c!==void 0&&c>h.time&&(h.sampledThrough===void 0||h.sampledThrough<c);if(!(!G.colour&&!h.colour&&(h.measuringColour||l)&&(G.colourBy??=n+.8*Math.min(1,a),h.time<G.colourBy))){for(;G.k<E&&De();){let n=G.k,r=it(t,n,y.step),a=ou(h,_),s=h.time+a,c=r&&r.from>s,l=h.joined===S?!!_.piece||u||_.pixels?.whole:u&&!_.piece&&!G.join&&h.time<=_.start;if(c&&(!l||h.recovering||(G.prepared?.length??0)>=T||r.from>s+2/24*Math.min(1,h.rate)))break;if(r&&h.time<_.end&&(x===120||x===40)&&(G.reduceAt===void 0?Ee(n,y.step):n>=G.reduceAt)){let e=performance.now(),i=r.from-h.time-(e-g)/1e3*h.rate;if(G.reduceAt!==void 0||pu(G,i,a)){let{slot:a,afterCopy:s,next:c}=mu(t,y,n,r.from);if(G.reduceAt===void 0){let e=n+1<E&&h.joined===S&&i>=.08*h.rate&&a&&(s?a.from>r.from:y.sourceHolds?.has(n-y.first)&&a.at>r.from);G.reduceAt=hu(t,_,y,o,e?n+1:n)}if(n>=G.reduceAt){t.slowUntil[x]=e+fu,Se(t,x),_.selected&&(G.source.resume(_.selected,!0),G.k=c,G.resumed={k:G.k,end:r.from,afterCopy:s});return}}}if(r&&h.time>_.start&&h.joined!==S&&(G.offeredUntil===void 0||h.time>=G.offeredUntil)){let e=h.time+.03*h.rate;if(r.to<=h.time||r.from<e){let r=G.offeredUntil===void 0?e:h.time+Math.max(.08*h.rate,G.retryLead??0),i=au(t,y,r);if(i>n&&i<y.first+y.outputs){G.k=i;continue}}}if(G.k++,!r||r.to<=h.time||n>=w&&tu(_,n,y))continue;G.colour??=h.colour??Su(t);let d=h.time,f=n>w&&tu(_,n-1,y)||n+1>=w&&tu(_,n+1,y),p=_.disputedHead&&r.frame===_.piece.core[0]||f||h.compares&&(h.joined!==S||h.recovering)?`off`:h.motionBlur??`off`,m=await ye(G,G.source.draw(n,G.colour,p));if(!m)return;let v=m.value;if(!v)continue;n>w&&tu(_,n-1,y)&&(G.notBefore=v.from),n+1>=w&&tu(_,n+1,y)&&(v.until=v.to);let b=!v.sourceOnly&&Ee(n,y.step);if(b&&(G.offeredUntil=v.until,G.retryLead=v.until<=h.time?Math.min(h.time-d,ou(h,_)):0),!Oe()||v.until<=h.time){v.image.close();continue}let C=G.resumed,{from:D,at:O,holdEnd:k}=v;C?.afterCopy?(k=Math.max(C.end,k??0),n===C.k&&!v.sourceOnly&&(O=D=Math.max(D,k))):C?.k===n&&!v.sourceOnly&&(D=Math.min(D,C.end));let A={type:`picture`,epoch:i,...(x!==60||t.pictureRate!==60)&&{pictureRate:x},from:D,to:v.to,at:O,until:v.until,notBefore:G.notBefore??=v.notBefore,image:v.image,sourceOnly:v.sourceOnly,holdEnd:k,join:{shot:S,pts:b&&!(h.compares&&v.blurred)?nt(t,r.frame)??null:null,...b&&v.blurred&&{blurred:!0},...b&&!v.blurred&&v.unmoved&&{unmoved:!0},...!v.sourceOnly&&!G.join&&r.frame===S&&{cut:_.start}}};c&&r.from>h.time+ou(h,_)?(G.prepared??=[]).push({start:r.from,picture:A}):e(A,[v.image])}G.k>=E&&!G.prepared?.length&&_.tail!==`wait`&&De()&&(_.sent=i,je())}})},()=>{K?.resolve(),K=void 0,ie===`plans`&&n&&!f&&!q&&!h.ended&&(ie=void 0,Ae(n,!0))}),Me=()=>{if(!_||I)return;let e=_.verifiedRange;F&&e&&e.first>=F.shot&&e.first<=F.through?F.through=Math.max(F.through,e.through):e?.parent&&e.parent.shot>=N&&(F={...e.parent,through:e.through}),I=!0,_.pause(`dispose`),K&&=(K.resolve(),Promise.withResolvers()),q&&=(q.resolve(),Promise.withResolvers())},Pe=async()=>{let e=h.epoch;p=d>0&&!!n?.complete&&d===n.next,p||(d=P),M=void 0,k?.close(),k=void 0,await _?.destroy(),I=!1,_=void 0;let t=S;if(S=void 0,!f&&t&&p&&n&&e===h.epoch&&!h.ended&&!h.background&&h.mode!==`original`){if(!x&&h.paused&&!C&&!K&&!t.uncaptured.length&&!te(X(n.track.config))){let e=Ce(xu(n),Ne(h.rate,n.track));if(e){let r=1e3*Ne(1,n.track);le={gpu:t,plan:e,expires:performance.now()+r,timer:setTimeout(()=>ue(),r)}}}if(h.playing&&C){let n=ne.find(t=>!t.piece&&t.start<=h.time&&h.time<t.end&&(t.sent===e||t===G?.plan&&G.epoch===e));n&&n.end-h.time<=5*h.rate&&(ee.delete(t),de={device:t.device,start:n.start,end:n.end})}}t&&!le&&!de&&_e(t),!p&&n&&a&&(n.planes=l(a))},Fe=async e=>{},Ie=(e,t,n)=>{e.piece||ce(e,t),e.selected&&e.end>h.time&&!h.background&&!h.ended&&(h.playing&&h.time>e.start&&(e.lateEpoch=h.epoch),e.pixels=n.take?.(),e.claim=n.offer?.())},Le=(e,t)=>ne.find(n=>n.missed&&!!n.missed.closer===t&&n.missed.tried!==h.epoch&&n.end-h.time>=1&&n.first>=xu(e)&&_?.ready(n.first,n.missed.last,n.missed.closer)),Be=async(e,t=!1)=>{let n=Le(e,t);return!n?.missed||!_?!1:(n.missed.tried=h.epoch,k&&d===e.next&&(h.paused||e.complete)&&(k.advance(d,_.loans),k.rest(_.loans)),await _.again(n.first,n.missed.last,n.missed.closer,r=>{f||!ne.includes(n)||t&&r.late||(r.late||(n.missed=r.closer&&{last:r.last,closer:r.closer}),Object.assign(n,{pictureRate:r.pictureRate??e.pictureRate,standard:r.shot,checked:r.checked,autoReason:r.reason,independentShare:r.independentShare,deferred:r.deferred}),Ie(n,e,r),je())}),!0)},Ve=e=>{let t=e.groups.find(e=>e.first>=d),{time:n,rate:r,playing:i}=h;if(t&&(t.first<N||M!==void 0&&t.first===0))return t;let a=t&&i?_?.lead():void 0;if(!t||!a)return t;let o=t.times[0],s=a.pan/1e3*r,c=n+s-o,l=a.read/1e3/e.steps[0]*r;if(c<=s/5||c*l<=cu*(1-l))return t;let u=e.groups.filter(n=>n.first>t.first&&Xe(e,n)),f=u.find(e=>e.times[0]>=n+s)??u.at(-1);return!f||e.complete&&e.groups.at(-1).times.at(-1)-f.times[0]<s?t:(ne.push({pictureRate:e.pictureRate,first:t.first,start:ne.at(-1)?.end??e.groups[0].times[0],end:f.times[0],autoReason:vu,reason:vu}),je(),d=f.first,N=d,F=void 0,P=d,f)},Ue=e=>{let t=e.groups.find((e,t)=>e.first>=d&&(t>0||e.samples[0].n===e.first));if(!t&&e.complete)throw Error(`No complete video group was available.`);return t},We=e=>{let t=bt(y);return t.catch(()=>{}),{signal:e,request:t}},Ke=async n=>{if(I&&await Pe(),f||q)return;if(h.ended){_&&await Pe();return}let c=()=>ne.some(e=>e.missed&&e.first>=xu(n));if(!_&&p&&!c())return Fe(n);let u;if(!_&&!p&&!a){let e=Ue(n),{config:c,depth:d}=n.track,p=te(J(c)),m=typeof VideoDecoder==`function`&&c.codec.startsWith(`avc1.`),g=m&&p?r:void 0;if(!e){!i&&r&&n.pending.length&&(p||!m)&&(i=gt(r,c,d),i.catch(()=>{}));return}let _=m&&!g&&!Ze(n,e);if(_&&(p||n.next+n.pending.length===j||A===e.first||!Qe(n,e)))return;let v=async()=>{_&&(A=e.first);let{feed:t,base:i}=tt(n,e.first,e.last,_?`prefix`:!p),a=new AbortController,{signal:o}=a;L={group:e,controller:a,prefix:_};try{let a=await be(t,e.first-i,o,p?void 0:{prefix:_,simd:!!r,gate:Z,configured:()=>{_||N||e.samples[0].open||o.aborted||q||f||h.ended||s()||!navigator.gpu||(u=We(o))},keep:t=>{o.aborted||f||q||h.ended||!n.groups.includes(e)?t.close():R={group:e,reader:t}}});if(!o.aborted&&(a||!_))return!!a}catch(e){if(!o.aborted&&!_)throw e}finally{u||(L=void 0)}},y;if(g)try{y=await(i??=gt(g,c,d))}catch(t){if(await Y(),f||q||h.ended||!n.groups.includes(e)||!Ze(n,e))return;let r=await v();if(r===void 0)return;if(!r)throw t}else{let e=m&&await v();if(e===void 0)return;if(!e){if(await Y(),f||h.ended)return;if(!r)throw Error(`The original colour planes are unavailable. This video needs the optional decoder.`);y=await(i??=gt(r,c,d))}}if(await Y(),f||h.ended)return;if(y){let e=y;a=e,o=!0,n.planes=l(e),p&&t&&(V=()=>t(e))}}if(!_){if(o&&!u){let e=Ue(n);if(!e)return;if(!s()&&navigator.gpu){let t=new AbortController;L={group:e,controller:t,prefix:!1},u=We(t.signal)}}if(!u){let e=R?.group??n.groups.find(e=>e.last>=d)??n.groups[0];if(!e)return;L={group:e,controller:new AbortController,prefix:!1}}let i=u?.signal??L?.controller.signal;if(i?.aborted)return;let c=a;try{S=await ge(u)}catch(e){if(f)return;if(i?.aborted)return Pe();if(u||!(e instanceof yt))throw e;if(await Y(),f)return;if(h.ended)return Pe();S=await ge()}if(f)return;if(h.ended||i?.aborted)return Pe();if(f)return;if(h.ended||i?.aborted||(c&&t&&!p&&i&&!s()&&!_a(n.track.config,J(n.track.config),S.adapter?.info.vendor,!1)&&(k=ft(n,()=>t(c),navigator.hardwareConcurrency>=6?2:1),i.addEventListener(`abort`,k.close,{once:!0}),k.advance(d)),_=await Cl(S,n,{signal:i,simd:!n.planes&&!!r,probe:B,releaseProbe:z,reported:N,unfinished:F,active:()=>!f&&!h.ended&&!I,head:()=>h,yield:Z,sample:(e,t)=>{D(e)&&O(n,e,Zl(e,t,n.track.depth??8,J(n.track.config)))},decision:t=>{let r=xu(n),i=Math.max(N,t.first),a=Math.max(i,r);if(I||t.last<a)return;if(t.first<a||t.piece&&t.piece.shot<r){let{last:e,piece:n,pictureRate:r}=t;t={first:a,last:e,pictureRate:r,reason:`partial shot`,piece:n&&{...n,frames:[a,e],core:[a,e]}}}let o=nt(n,t.first),s=nt(n,t.last);if(f||o===void 0||s===void 0)return;if(F&&!t.piece&&!t.shot&&i>=F.shot&&(i===N||i<=F.through)){let{shot:e,shotStart:r,pictureRate:i}=F,a=F.index===void 0?Math.floor(Math.max(0,Math.min(t.first,t.last+1-qc)-e)/Kc):F.index+1;t={...t,pictureRate:i,piece:{shot:e,shotStart:r,index:a,frames:[t.first,t.last],core:[t.first,t.last],final:!0,end:n.complete&&t.last===n.next-1}}}let c=nt(n,t.last+1)??s+n.steps[0],l=t.piece&&t.shot?Xc(t.shot,t.piece,rt(n)):t.shot,u=t.pictureRate??n.pictureRate,d=l&&_l(l,t.checked,rt(n),`auto`,we(ze(n,u))),p=d?.shot,m=p?.moved?.held?.map(e=>e.k)??[];e({type:`shot`,start:o,end:c,converted:!!p,reason:d?.reason??(t.shot&&!p?`incomplete long-shot plan`:t.reason),...uu(p,n.pictureRate),outputs:p?.outputs??0,held:m.length,heldOutputs:m,...t.piece&&{piece:{index:t.piece.index,final:t.piece.final,shotStart:t.piece.shotStart}}});let h={pictureRate:u,first:t.piece?.frames[0]??t.first,piece:t.piece,standard:t.shot,checked:t.checked,start:o,end:c,autoReason:t.reason,reason:t.reason,independentShare:t.independentShare,deferred:t.deferred};(t.late||t.closer)&&!h.piece&&(h.missed={last:t.last,closer:t.closer}),Ie(h,n,t),ne.push(h),N=t.last+1,F=t.piece&&!t.piece.final?{shot:t.piece.shot,shotStart:t.piece.shotStart,index:t.piece.index,pictureRate:u,through:t.piece.frames[1]}:void 0,je()}}).catch(e=>{if(!i?.aborted||i.reason!==e)throw e}),k&&i?.removeEventListener(`abort`,k.close),L=void 0,!_||!f&&i?.aborted))return Pe();o=!1,!f&&!h.ended&&!p&&e({type:`ready`,decoder:n.planes?`wasm`:`webcodecs`})}for(;!f&&!q&&!h.ended&&!I&&!(dl(h.mode)!==void 0&&(await Fe(n),f||q||h.ended));){if(await Be(n))continue;if(I)break;let e=Ve(n);if(!e||!Xe(n,e)){let t=n.next+n.pending.length;if(e?.first===0&&h.paused&&!h.playing&&h.mode!==`original`&&!s()&&n.fromStart&&!n.planes&&n.groups.length===1&&!te(J(n.track.config))&&t>=Math.max(95,M??0)+6&&Qe(n,e)){M=t,await _.scan(e,void 0,e.last,!0)===`interrupted`&&(M=0);continue}if(await Be(n,!0))continue;break}if(!k&&!_.extActive&&a&&t&&!p){let e=a;k=ft(n,()=>t(e),navigator.hardwareConcurrency>=6?2:1)}k?.advance(d,_.loans);let r=et(n,e,!n.planes||_.extActive);if(await _.scan(e,k?.forGroup(e),r),I)break;M=void 0,d=r+1}let m=n.complete&&d===n.next;!f&&(I||h.ended||m&&!c())?await Pe():!f&&!q&&(k?.advance(d,_.loans),(h.paused||m)&&(_.trimSpare(),k?.rest(_.loans)))},Je=ve(async e=>{ie===`plans`&&(ie=`scan`);try{await Ke(e)}catch(e){if(!I||!(e instanceof Error&&e.name===`AbortError`))throw e;await Pe()}},()=>{ie===`scan`&&!f&&!q&&!h.ended&&n?.complete&&d===n.next&&(ie=`plans`,je())});return{handle:t=>{if(t.type===`surface`){let{frame:n,time:r}=t;if(f){n.close();return}Ql((x?C:S??C)?.device,n).then(t=>{f||e({type:`surface`,time:r,grid:t},t?[t.buffer]:[])});return}if(!f)try{if(t.type===`start`){if(n)throw Error(`A new run needs a new worker.`);u=t.pts,r=t.decoderUrl,n=Re(Il(t.init),t.from,t.zero,t.pictureRate)}else if(t.type===`picture-rate`)n&&n.pictureRate!==t.pictureRate&&(n.pictureRate=t.pictureRate,je());else if(t.type===`give-end`){let r=n?Ge(n,t):[];me();let i=t.packed?r:r.map(e=>e.data.byteLength===e.data.buffer.byteLength?e:{...e,data:e.data.slice()});e({type:`saved-end`,samples:i},[...new Set(i.map(e=>e.data.buffer))])}else if(t.type===`clock`){let e=!!q||h.ended||t.epoch!==h.epoch&&ne.some(e=>e.missed||e.deferred&&dl(t.mode)!==void 0),n=!!_&&!!t.paused&&(!h.paused||h.mode===`original`&&t.mode!==`original`);le&&(t.epoch!==h.epoch||t.ended||t.background||t.mode===`original`||!t.playing&&!t.paused)&&ue(),de&&(t.time<de.start||t.time>=de.end||t.epoch!==h.epoch||!t.playing||t.ended||t.background||t.mode===`original`||t.rate!==h.rate)&&fe(),h=t,g=performance.now(),(h.background||h.ended)&&z(),h.ended&&Me(),ae(G),h.background&&!h.ended?(q||_?.pause(),q??=Promise.withResolvers()):(q?.resolve(),q=void 0),je(),(e||n||h.ended)&&Je()}else if(n){let r=n.origin===void 0;if(t.type===`restore-end`){let r=t.samples.reduce((e,t)=>e+t.data.byteLength,0),i=qe(n,t.samples);if(e({type:`received`,bytes:r}),!i)return}else{let i=t.type===`fragment`?Bl(n.track,t.data,u,r):[];He(n,i,t.type===`end`),t.type===`fragment`&&e({type:`received`,bytes:t.data.byteLength})}M!==void 0&&n.groups[0]?.first!==0&&(j=n.next+n.pending.length,Me());let i=L?.group??R?.group;i&&(!n.groups.includes(i)||L?.prefix&&Ze(n,i))&&z(),r&&n.fromStart&&n.origin!==void 0&&e({type:`origin`,time:n.origin}),ne.length&&ne[0].first<xu(n)&&je(),t.type===`end`&&t.confirm&&(ie=`scan`),Je()}}catch(e){he(e,!0)}},fail:he}},Tu=e=>{let t=new Worker(import.meta.url,{type:`module`,name:`Cadence decoder`});try{return t.postMessage({type:`decoder`,decoder:e}),t}catch(e){throw t.terminate(),e}},Eu=self;Eu.onmessage=({data:e})=>{if(e.type===`diagnostic-stages`)o(e,e=>Eu.postMessage(e,[]));else if(e.type===`decoder`){let{module:t,description:n,hevc:r,depth:i,size:a}=e.decoder,o=self,s=lt(ht(t,n,r,i,a),(e,t)=>o.postMessage(e,t),ct(a,i));o.onmessage=e=>s(e.data)}else{let t=self,{handle:n,fail:r}=wu((e,n=[])=>t.postMessage(e,n),Tu);t.onmessage=e=>n(e.data),self.addEventListener(`unhandledrejection`,e=>r(e.reason)),n(e)}};