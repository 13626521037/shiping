var Gl=typeof global=="object"&&global&&global.Object===Object&&global,Zc=typeof self=="object"&&self&&self.Object===Object&&self,Ze=Gl||Zc||Function("return this")(),ze=Ze.Symbol,es=Object.prototype,Xc=es.hasOwnProperty,Jc=es.toString,Ht=ze?ze.toStringTag:void 0;function Gc(e){var n=Xc.call(e,Ht),t=e[Ht];try{e[Ht]=void 0;var r=!0}catch{}var a=Jc.call(e);return r&&(n?e[Ht]=t:delete e[Ht]),a}var eu=Object.prototype,nu=eu.toString;function tu(e){return nu.call(e)}var ru="[object Null]",au="[object Undefined]",Ri=ze?ze.toStringTag:void 0;function Nn(e){return e==null?e===void 0?au:ru:Ri&&Ri in Object(e)?Gc(e):tu(e)}function ln(e){return e!=null&&typeof e=="object"}var ou="[object Symbol]";function Gr(e){return typeof e=="symbol"||ln(e)&&Nn(e)==ou}function Ao(e,n){for(var t=-1,r=e==null?0:e.length,a=Array(r);++t<r;)a[t]=n(e[t],t,e);return a}var Oe=Array.isArray,Pi=ze?ze.prototype:void 0,Di=Pi?Pi.toString:void 0;function ns(e){if(typeof e=="string")return e;if(Oe(e))return Ao(e,ns)+"";if(Gr(e))return Di?Di.call(e):"";var n=e+"";return n=="0"&&1/e==-1/0?"-0":n}var iu=/\s/;function lu(e){for(var n=e.length;n--&&iu.test(e.charAt(n)););return n}var su=/^\s+/;function du(e){return e&&e.slice(0,lu(e)+1).replace(su,"")}function Te(e){var n=typeof e;return e!=null&&(n=="object"||n=="function")}var Mi=NaN,pu=/^[-+]0x[0-9a-f]+$/i,cu=/^0b[01]+$/i,uu=/^0o[0-7]+$/i,fu=parseInt;function Qt(e){if(typeof e=="number")return e;if(Gr(e))return Mi;if(Te(e)){var n=typeof e.valueOf=="function"?e.valueOf():e;e=Te(n)?n+"":n}if(typeof e!="string")return e===0?e:+e;e=du(e);var t=cu.test(e);return t||uu.test(e)?fu(e.slice(2),t?2:8):pu.test(e)?Mi:+e}function mo(e){return e}var yu="[object AsyncFunction]",hu="[object Function]",Au="[object GeneratorFunction]",mu="[object Proxy]";function bo(e){if(!Te(e))return!1;var n=Nn(e);return n==hu||n==Au||n==yu||n==mu}var Ta=Ze["__core-js_shared__"],_i=function(){var e=/[^.]+$/.exec(Ta&&Ta.keys&&Ta.keys.IE_PROTO||"");return e?"Symbol(src)_1."+e:""}();function bu(e){return!!_i&&_i in e}var gu=Function.prototype,vu=gu.toString;function $n(e){if(e!=null){try{return vu.call(e)}catch{}try{return e+""}catch{}}return""}var xu=/[\\^$.*+?()[\]{}|]/g,wu=/^\[object .+?Constructor\]$/,Eu=Function.prototype,Cu=Object.prototype,ku=Eu.toString,Su=Cu.hasOwnProperty,Bu=RegExp("^"+ku.call(Su).replace(xu,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$");function Ou(e){if(!Te(e)||bu(e))return!1;var n=bo(e)?Bu:wu;return n.test($n(e))}function Tu(e,n){return e==null?void 0:e[n]}function Un(e,n){var t=Tu(e,n);return Ou(t)?t:void 0}var Na=Un(Ze,"WeakMap"),qi=Object.create,Iu=function(){function e(){}return function(n){if(!Te(n))return{};if(qi)return qi(n);e.prototype=n;var t=new e;return e.prototype=void 0,t}}();function Lu(e,n,t){switch(t.length){case 0:return e.call(n);case 1:return e.call(n,t[0]);case 2:return e.call(n,t[0],t[1]);case 3:return e.call(n,t[0],t[1],t[2])}return e.apply(n,t)}function Ru(){}function ts(e,n){var t=-1,r=e.length;for(n||(n=Array(r));++t<r;)n[t]=e[t];return n}var Pu=800,Du=16,Mu=Date.now;function _u(e){var n=0,t=0;return function(){var r=Mu(),a=Du-(r-t);if(t=r,a>0){if(++n>=Pu)return arguments[0]}else n=0;return e.apply(void 0,arguments)}}function qu(e){return function(){return e}}var Wr=function(){try{var e=Un(Object,"defineProperty");return e({},"",{}),e}catch{}}(),Fu=Wr?function(e,n){return Wr(e,"toString",{configurable:!0,enumerable:!1,value:qu(n),writable:!0})}:mo,rs=_u(Fu);function ju(e,n){for(var t=-1,r=e==null?0:e.length;++t<r&&n(e[t],t,e)!==!1;);return e}function as(e,n,t,r){for(var a=e.length,s=t+(r?1:-1);r?s--:++s<a;)if(n(e[s],s,e))return s;return-1}function zu(e){return e!==e}function Nu(e,n,t){for(var r=t-1,a=e.length;++r<a;)if(e[r]===n)return r;return-1}function $u(e,n,t){return n===n?Nu(e,n,t):as(e,zu,t)}function Uu(e,n){var t=e==null?0:e.length;return!!t&&$u(e,n,0)>-1}var Hu=9007199254740991,Yu=/^(?:0|[1-9]\d*)$/;function ea(e,n){var t=typeof e;return n=n??Hu,!!n&&(t=="number"||t!="symbol"&&Yu.test(e))&&e>-1&&e%1==0&&e<n}function go(e,n,t){n=="__proto__"&&Wr?Wr(e,n,{configurable:!0,enumerable:!0,value:t,writable:!0}):e[n]=t}function sr(e,n){return e===n||e!==e&&n!==n}var Wu=Object.prototype,Ku=Wu.hasOwnProperty;function vo(e,n,t){var r=e[n];(!(Ku.call(e,n)&&sr(r,t))||t===void 0&&!(n in e))&&go(e,n,t)}function ct(e,n,t,r){var a=!t;t||(t={});for(var s=-1,l=n.length;++s<l;){var c=n[s],f=void 0;f===void 0&&(f=e[c]),a?go(t,c,f):vo(t,c,f)}return t}var Fi=Math.max;function os(e,n,t){return n=Fi(n===void 0?e.length-1:n,0),function(){for(var r=arguments,a=-1,s=Fi(r.length-n,0),l=Array(s);++a<s;)l[a]=r[n+a];a=-1;for(var c=Array(n+1);++a<n;)c[a]=r[a];return c[n]=t(l),Lu(e,this,c)}}function is(e,n){return rs(os(e,n,mo),e+"")}var Qu=9007199254740991;function xo(e){return typeof e=="number"&&e>-1&&e%1==0&&e<=Qu}function ut(e){return e!=null&&xo(e.length)&&!bo(e)}function Vu(e,n,t){if(!Te(t))return!1;var r=typeof n;return(r=="number"?ut(t)&&ea(n,t.length):r=="string"&&n in t)?sr(t[n],e):!1}function Zu(e){return is(function(n,t){var r=-1,a=t.length,s=a>1?t[a-1]:void 0,l=a>2?t[2]:void 0;for(s=e.length>3&&typeof s=="function"?(a--,s):void 0,l&&Vu(t[0],t[1],l)&&(s=a<3?void 0:s,a=1),n=Object(n);++r<a;){var c=t[r];c&&e(n,c,r,s)}return n})}var Xu=Object.prototype;function wo(e){var n=e&&e.constructor,t=typeof n=="function"&&n.prototype||Xu;return e===t}function Ju(e,n){for(var t=-1,r=Array(e);++t<e;)r[t]=n(t);return r}var Gu="[object Arguments]";function ji(e){return ln(e)&&Nn(e)==Gu}var ls=Object.prototype,ef=ls.hasOwnProperty,nf=ls.propertyIsEnumerable,Gt=ji(function(){return arguments}())?ji:function(e){return ln(e)&&ef.call(e,"callee")&&!nf.call(e,"callee")};function tf(){return!1}var ss=typeof exports=="object"&&exports&&!exports.nodeType&&exports,zi=ss&&typeof module=="object"&&module&&!module.nodeType&&module,rf=zi&&zi.exports===ss,Ni=rf?Ze.Buffer:void 0,af=Ni?Ni.isBuffer:void 0,er=af||tf,of="[object Arguments]",lf="[object Array]",sf="[object Boolean]",df="[object Date]",pf="[object Error]",cf="[object Function]",uf="[object Map]",ff="[object Number]",yf="[object Object]",hf="[object RegExp]",Af="[object Set]",mf="[object String]",bf="[object WeakMap]",gf="[object ArrayBuffer]",vf="[object DataView]",xf="[object Float32Array]",wf="[object Float64Array]",Ef="[object Int8Array]",Cf="[object Int16Array]",kf="[object Int32Array]",Sf="[object Uint8Array]",Bf="[object Uint8ClampedArray]",Of="[object Uint16Array]",Tf="[object Uint32Array]",fe={};fe[xf]=fe[wf]=fe[Ef]=fe[Cf]=fe[kf]=fe[Sf]=fe[Bf]=fe[Of]=fe[Tf]=!0;fe[of]=fe[lf]=fe[gf]=fe[sf]=fe[vf]=fe[df]=fe[pf]=fe[cf]=fe[uf]=fe[ff]=fe[yf]=fe[hf]=fe[Af]=fe[mf]=fe[bf]=!1;function If(e){return ln(e)&&xo(e.length)&&!!fe[Nn(e)]}function Eo(e){return function(n){return e(n)}}var ds=typeof exports=="object"&&exports&&!exports.nodeType&&exports,Vt=ds&&typeof module=="object"&&module&&!module.nodeType&&module,Lf=Vt&&Vt.exports===ds,Ia=Lf&&Gl.process,tt=function(){try{var e=Vt&&Vt.require&&Vt.require("util").types;return e||Ia&&Ia.binding&&Ia.binding("util")}catch{}}(),$i=tt&&tt.isTypedArray,Co=$i?Eo($i):If,Rf=Object.prototype,Pf=Rf.hasOwnProperty;function ps(e,n){var t=Oe(e),r=!t&&Gt(e),a=!t&&!r&&er(e),s=!t&&!r&&!a&&Co(e),l=t||r||a||s,c=l?Ju(e.length,String):[],f=c.length;for(var m in e)(n||Pf.call(e,m))&&!(l&&(m=="length"||a&&(m=="offset"||m=="parent")||s&&(m=="buffer"||m=="byteLength"||m=="byteOffset")||ea(m,f)))&&c.push(m);return c}function cs(e,n){return function(t){return e(n(t))}}var Df=cs(Object.keys,Object),Mf=Object.prototype,_f=Mf.hasOwnProperty;function qf(e){if(!wo(e))return Df(e);var n=[];for(var t in Object(e))_f.call(e,t)&&t!="constructor"&&n.push(t);return n}function dr(e){return ut(e)?ps(e):qf(e)}function Ff(e){var n=[];if(e!=null)for(var t in Object(e))n.push(t);return n}var jf=Object.prototype,zf=jf.hasOwnProperty;function Nf(e){if(!Te(e))return Ff(e);var n=wo(e),t=[];for(var r in e)r=="constructor"&&(n||!zf.call(e,r))||t.push(r);return t}function pr(e){return ut(e)?ps(e,!0):Nf(e)}var $f=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,Uf=/^\w*$/;function ko(e,n){if(Oe(e))return!1;var t=typeof e;return t=="number"||t=="symbol"||t=="boolean"||e==null||Gr(e)?!0:Uf.test(e)||!$f.test(e)||n!=null&&e in Object(n)}var nr=Un(Object,"create");function Hf(){this.__data__=nr?nr(null):{},this.size=0}function Yf(e){var n=this.has(e)&&delete this.__data__[e];return this.size-=n?1:0,n}var Wf="__lodash_hash_undefined__",Kf=Object.prototype,Qf=Kf.hasOwnProperty;function Vf(e){var n=this.__data__;if(nr){var t=n[e];return t===Wf?void 0:t}return Qf.call(n,e)?n[e]:void 0}var Zf=Object.prototype,Xf=Zf.hasOwnProperty;function Jf(e){var n=this.__data__;return nr?n[e]!==void 0:Xf.call(n,e)}var Gf="__lodash_hash_undefined__";function ey(e,n){var t=this.__data__;return this.size+=this.has(e)?0:1,t[e]=nr&&n===void 0?Gf:n,this}function qn(e){var n=-1,t=e==null?0:e.length;for(this.clear();++n<t;){var r=e[n];this.set(r[0],r[1])}}qn.prototype.clear=Hf;qn.prototype.delete=Yf;qn.prototype.get=Vf;qn.prototype.has=Jf;qn.prototype.set=ey;function ny(){this.__data__=[],this.size=0}function na(e,n){for(var t=e.length;t--;)if(sr(e[t][0],n))return t;return-1}var ty=Array.prototype,ry=ty.splice;function ay(e){var n=this.__data__,t=na(n,e);if(t<0)return!1;var r=n.length-1;return t==r?n.pop():ry.call(n,t,1),--this.size,!0}function oy(e){var n=this.__data__,t=na(n,e);return t<0?void 0:n[t][1]}function iy(e){return na(this.__data__,e)>-1}function ly(e,n){var t=this.__data__,r=na(t,e);return r<0?(++this.size,t.push([e,n])):t[r][1]=n,this}function An(e){var n=-1,t=e==null?0:e.length;for(this.clear();++n<t;){var r=e[n];this.set(r[0],r[1])}}An.prototype.clear=ny;An.prototype.delete=ay;An.prototype.get=oy;An.prototype.has=iy;An.prototype.set=ly;var tr=Un(Ze,"Map");function sy(){this.size=0,this.__data__={hash:new qn,map:new(tr||An),string:new qn}}function dy(e){var n=typeof e;return n=="string"||n=="number"||n=="symbol"||n=="boolean"?e!=="__proto__":e===null}function ta(e,n){var t=e.__data__;return dy(n)?t[typeof n=="string"?"string":"hash"]:t.map}function py(e){var n=ta(this,e).delete(e);return this.size-=n?1:0,n}function cy(e){return ta(this,e).get(e)}function uy(e){return ta(this,e).has(e)}function fy(e,n){var t=ta(this,e),r=t.size;return t.set(e,n),this.size+=t.size==r?0:1,this}function mn(e){var n=-1,t=e==null?0:e.length;for(this.clear();++n<t;){var r=e[n];this.set(r[0],r[1])}}mn.prototype.clear=sy;mn.prototype.delete=py;mn.prototype.get=cy;mn.prototype.has=uy;mn.prototype.set=fy;var yy="Expected a function";function So(e,n){if(typeof e!="function"||n!=null&&typeof n!="function")throw new TypeError(yy);var t=function(){var r=arguments,a=n?n.apply(this,r):r[0],s=t.cache;if(s.has(a))return s.get(a);var l=e.apply(this,r);return t.cache=s.set(a,l)||s,l};return t.cache=new(So.Cache||mn),t}So.Cache=mn;var hy=500;function Ay(e){var n=So(e,function(r){return t.size===hy&&t.clear(),r}),t=n.cache;return n}var my=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,by=/\\(\\)?/g,gy=Ay(function(e){var n=[];return e.charCodeAt(0)===46&&n.push(""),e.replace(my,function(t,r,a,s){n.push(a?s.replace(by,"$1"):r||t)}),n});function vy(e){return e==null?"":ns(e)}function ft(e,n){return Oe(e)?e:ko(e,n)?[e]:gy(vy(e))}function yt(e){if(typeof e=="string"||Gr(e))return e;var n=e+"";return n=="0"&&1/e==-1/0?"-0":n}function ra(e,n){n=ft(n,e);for(var t=0,r=n.length;e!=null&&t<r;)e=e[yt(n[t++])];return t&&t==r?e:void 0}function xy(e,n,t){var r=e==null?void 0:ra(e,n);return r===void 0?t:r}function Bo(e,n){for(var t=-1,r=n.length,a=e.length;++t<r;)e[a+t]=n[t];return e}var Ui=ze?ze.isConcatSpreadable:void 0;function wy(e){return Oe(e)||Gt(e)||!!(Ui&&e&&e[Ui])}function cr(e,n,t,r,a){var s=-1,l=e.length;for(t||(t=wy),a||(a=[]);++s<l;){var c=e[s];n>0&&t(c)?n>1?cr(c,n-1,t,r,a):Bo(a,c):r||(a[a.length]=c)}return a}function Ey(e){var n=e==null?0:e.length;return n?cr(e,1):[]}function us(e){return rs(os(e,void 0,Ey),e+"")}var Oo=cs(Object.getPrototypeOf,Object),Cy="[object Object]",ky=Function.prototype,Sy=Object.prototype,fs=ky.toString,By=Sy.hasOwnProperty,Oy=fs.call(Object);function ys(e){if(!ln(e)||Nn(e)!=Cy)return!1;var n=Oo(e);if(n===null)return!0;var t=By.call(n,"constructor")&&n.constructor;return typeof t=="function"&&t instanceof t&&fs.call(t)==Oy}function Ty(e,n,t){var r=-1,a=e.length;n<0&&(n=-n>a?0:a+n),t=t>a?a:t,t<0&&(t+=a),a=n>t?0:t-n>>>0,n>>>=0;for(var s=Array(a);++r<a;)s[r]=e[r+n];return s}function Qv(){if(!arguments.length)return[];var e=arguments[0];return Oe(e)?e:[e]}function Iy(e,n,t){return e===e&&(t!==void 0&&(e=e<=t?e:t),n!==void 0&&(e=e>=n?e:n)),e}function Vv(e,n,t){return t===void 0&&(t=n,n=void 0),t!==void 0&&(t=Qt(t),t=t===t?t:0),n!==void 0&&(n=Qt(n),n=n===n?n:0),Iy(Qt(e),n,t)}function Ly(){this.__data__=new An,this.size=0}function Ry(e){var n=this.__data__,t=n.delete(e);return this.size=n.size,t}function Py(e){return this.__data__.get(e)}function Dy(e){return this.__data__.has(e)}var My=200;function _y(e,n){var t=this.__data__;if(t instanceof An){var r=t.__data__;if(!tr||r.length<My-1)return r.push([e,n]),this.size=++t.size,this;t=this.__data__=new mn(r)}return t.set(e,n),this.size=t.size,this}function Ke(e){var n=this.__data__=new An(e);this.size=n.size}Ke.prototype.clear=Ly;Ke.prototype.delete=Ry;Ke.prototype.get=Py;Ke.prototype.has=Dy;Ke.prototype.set=_y;function qy(e,n){return e&&ct(n,dr(n),e)}function Fy(e,n){return e&&ct(n,pr(n),e)}var hs=typeof exports=="object"&&exports&&!exports.nodeType&&exports,Hi=hs&&typeof module=="object"&&module&&!module.nodeType&&module,jy=Hi&&Hi.exports===hs,Yi=jy?Ze.Buffer:void 0,Wi=Yi?Yi.allocUnsafe:void 0;function As(e,n){if(n)return e.slice();var t=e.length,r=Wi?Wi(t):new e.constructor(t);return e.copy(r),r}function zy(e,n){for(var t=-1,r=e==null?0:e.length,a=0,s=[];++t<r;){var l=e[t];n(l,t,e)&&(s[a++]=l)}return s}function ms(){return[]}var Ny=Object.prototype,$y=Ny.propertyIsEnumerable,Ki=Object.getOwnPropertySymbols,To=Ki?function(e){return e==null?[]:(e=Object(e),zy(Ki(e),function(n){return $y.call(e,n)}))}:ms;function Uy(e,n){return ct(e,To(e),n)}var Hy=Object.getOwnPropertySymbols,bs=Hy?function(e){for(var n=[];e;)Bo(n,To(e)),e=Oo(e);return n}:ms;function Yy(e,n){return ct(e,bs(e),n)}function gs(e,n,t){var r=n(e);return Oe(e)?r:Bo(r,t(e))}function $a(e){return gs(e,dr,To)}function vs(e){return gs(e,pr,bs)}var Ua=Un(Ze,"DataView"),Ha=Un(Ze,"Promise"),Gn=Un(Ze,"Set"),Qi="[object Map]",Wy="[object Object]",Vi="[object Promise]",Zi="[object Set]",Xi="[object WeakMap]",Ji="[object DataView]",Ky=$n(Ua),Qy=$n(tr),Vy=$n(Ha),Zy=$n(Gn),Xy=$n(Na),We=Nn;(Ua&&We(new Ua(new ArrayBuffer(1)))!=Ji||tr&&We(new tr)!=Qi||Ha&&We(Ha.resolve())!=Vi||Gn&&We(new Gn)!=Zi||Na&&We(new Na)!=Xi)&&(We=function(e){var n=Nn(e),t=n==Wy?e.constructor:void 0,r=t?$n(t):"";if(r)switch(r){case Ky:return Ji;case Qy:return Qi;case Vy:return Vi;case Zy:return Zi;case Xy:return Xi}return n});var Jy=Object.prototype,Gy=Jy.hasOwnProperty;function eh(e){var n=e.length,t=new e.constructor(n);return n&&typeof e[0]=="string"&&Gy.call(e,"index")&&(t.index=e.index,t.input=e.input),t}var Kr=Ze.Uint8Array;function Io(e){var n=new e.constructor(e.byteLength);return new Kr(n).set(new Kr(e)),n}function nh(e,n){var t=n?Io(e.buffer):e.buffer;return new e.constructor(t,e.byteOffset,e.byteLength)}var th=/\w*$/;function rh(e){var n=new e.constructor(e.source,th.exec(e));return n.lastIndex=e.lastIndex,n}var Gi=ze?ze.prototype:void 0,el=Gi?Gi.valueOf:void 0;function ah(e){return el?Object(el.call(e)):{}}function xs(e,n){var t=n?Io(e.buffer):e.buffer;return new e.constructor(t,e.byteOffset,e.length)}var oh="[object Boolean]",ih="[object Date]",lh="[object Map]",sh="[object Number]",dh="[object RegExp]",ph="[object Set]",ch="[object String]",uh="[object Symbol]",fh="[object ArrayBuffer]",yh="[object DataView]",hh="[object Float32Array]",Ah="[object Float64Array]",mh="[object Int8Array]",bh="[object Int16Array]",gh="[object Int32Array]",vh="[object Uint8Array]",xh="[object Uint8ClampedArray]",wh="[object Uint16Array]",Eh="[object Uint32Array]";function Ch(e,n,t){var r=e.constructor;switch(n){case fh:return Io(e);case oh:case ih:return new r(+e);case yh:return nh(e,t);case hh:case Ah:case mh:case bh:case gh:case vh:case xh:case wh:case Eh:return xs(e,t);case lh:return new r;case sh:case ch:return new r(e);case dh:return rh(e);case ph:return new r;case uh:return ah(e)}}function ws(e){return typeof e.constructor=="function"&&!wo(e)?Iu(Oo(e)):{}}var kh="[object Map]";function Sh(e){return ln(e)&&We(e)==kh}var nl=tt&&tt.isMap,Bh=nl?Eo(nl):Sh,Oh="[object Set]";function Th(e){return ln(e)&&We(e)==Oh}var tl=tt&&tt.isSet,Ih=tl?Eo(tl):Th,Lh=1,Rh=2,Ph=4,Es="[object Arguments]",Dh="[object Array]",Mh="[object Boolean]",_h="[object Date]",qh="[object Error]",Cs="[object Function]",Fh="[object GeneratorFunction]",jh="[object Map]",zh="[object Number]",ks="[object Object]",Nh="[object RegExp]",$h="[object Set]",Uh="[object String]",Hh="[object Symbol]",Yh="[object WeakMap]",Wh="[object ArrayBuffer]",Kh="[object DataView]",Qh="[object Float32Array]",Vh="[object Float64Array]",Zh="[object Int8Array]",Xh="[object Int16Array]",Jh="[object Int32Array]",Gh="[object Uint8Array]",eA="[object Uint8ClampedArray]",nA="[object Uint16Array]",tA="[object Uint32Array]",ue={};ue[Es]=ue[Dh]=ue[Wh]=ue[Kh]=ue[Mh]=ue[_h]=ue[Qh]=ue[Vh]=ue[Zh]=ue[Xh]=ue[Jh]=ue[jh]=ue[zh]=ue[ks]=ue[Nh]=ue[$h]=ue[Uh]=ue[Hh]=ue[Gh]=ue[eA]=ue[nA]=ue[tA]=!0;ue[qh]=ue[Cs]=ue[Yh]=!1;function et(e,n,t,r,a,s){var l,c=n&Lh,f=n&Rh,m=n&Ph;if(t&&(l=a?t(e,r,a,s):t(e)),l!==void 0)return l;if(!Te(e))return e;var b=Oe(e);if(b){if(l=eh(e),!c)return ts(e,l)}else{var g=We(e),h=g==Cs||g==Fh;if(er(e))return As(e,c);if(g==ks||g==Es||h&&!a){if(l=f||h?{}:ws(e),!c)return f?Yy(e,Fy(l,e)):Uy(e,qy(l,e))}else{if(!ue[g])return a?e:{};l=Ch(e,g,c)}}s||(s=new Ke);var S=s.get(e);if(S)return S;s.set(e,l),Ih(e)?e.forEach(function(E){l.add(et(E,n,t,E,e,s))}):Bh(e)&&e.forEach(function(E,k){l.set(k,et(E,n,t,k,e,s))});var C=m?f?vs:$a:f?pr:dr,w=b?void 0:C(e);return ju(w||e,function(E,k){w&&(k=E,E=e[k]),vo(l,k,et(E,n,t,k,e,s))}),l}var rA=4;function Zv(e){return et(e,rA)}var aA=1,oA=4;function Xv(e){return et(e,aA|oA)}var iA="__lodash_hash_undefined__";function lA(e){return this.__data__.set(e,iA),this}function sA(e){return this.__data__.has(e)}function rr(e){var n=-1,t=e==null?0:e.length;for(this.__data__=new mn;++n<t;)this.add(e[n])}rr.prototype.add=rr.prototype.push=lA;rr.prototype.has=sA;function dA(e,n){for(var t=-1,r=e==null?0:e.length;++t<r;)if(n(e[t],t,e))return!0;return!1}function Ss(e,n){return e.has(n)}var pA=1,cA=2;function Bs(e,n,t,r,a,s){var l=t&pA,c=e.length,f=n.length;if(c!=f&&!(l&&f>c))return!1;var m=s.get(e),b=s.get(n);if(m&&b)return m==n&&b==e;var g=-1,h=!0,S=t&cA?new rr:void 0;for(s.set(e,n),s.set(n,e);++g<c;){var C=e[g],w=n[g];if(r)var E=l?r(w,C,g,n,e,s):r(C,w,g,e,n,s);if(E!==void 0){if(E)continue;h=!1;break}if(S){if(!dA(n,function(k,B){if(!Ss(S,B)&&(C===k||a(C,k,t,r,s)))return S.push(B)})){h=!1;break}}else if(!(C===w||a(C,w,t,r,s))){h=!1;break}}return s.delete(e),s.delete(n),h}function uA(e){var n=-1,t=Array(e.size);return e.forEach(function(r,a){t[++n]=[a,r]}),t}function Lo(e){var n=-1,t=Array(e.size);return e.forEach(function(r){t[++n]=r}),t}var fA=1,yA=2,hA="[object Boolean]",AA="[object Date]",mA="[object Error]",bA="[object Map]",gA="[object Number]",vA="[object RegExp]",xA="[object Set]",wA="[object String]",EA="[object Symbol]",CA="[object ArrayBuffer]",kA="[object DataView]",rl=ze?ze.prototype:void 0,La=rl?rl.valueOf:void 0;function SA(e,n,t,r,a,s,l){switch(t){case kA:if(e.byteLength!=n.byteLength||e.byteOffset!=n.byteOffset)return!1;e=e.buffer,n=n.buffer;case CA:return!(e.byteLength!=n.byteLength||!s(new Kr(e),new Kr(n)));case hA:case AA:case gA:return sr(+e,+n);case mA:return e.name==n.name&&e.message==n.message;case vA:case wA:return e==n+"";case bA:var c=uA;case xA:var f=r&fA;if(c||(c=Lo),e.size!=n.size&&!f)return!1;var m=l.get(e);if(m)return m==n;r|=yA,l.set(e,n);var b=Bs(c(e),c(n),r,a,s,l);return l.delete(e),b;case EA:if(La)return La.call(e)==La.call(n)}return!1}var BA=1,OA=Object.prototype,TA=OA.hasOwnProperty;function IA(e,n,t,r,a,s){var l=t&BA,c=$a(e),f=c.length,m=$a(n),b=m.length;if(f!=b&&!l)return!1;for(var g=f;g--;){var h=c[g];if(!(l?h in n:TA.call(n,h)))return!1}var S=s.get(e),C=s.get(n);if(S&&C)return S==n&&C==e;var w=!0;s.set(e,n),s.set(n,e);for(var E=l;++g<f;){h=c[g];var k=e[h],B=n[h];if(r)var O=l?r(B,k,h,n,e,s):r(k,B,h,e,n,s);if(!(O===void 0?k===B||a(k,B,t,r,s):O)){w=!1;break}E||(E=h=="constructor")}if(w&&!E){var I=e.constructor,_=n.constructor;I!=_&&"constructor"in e&&"constructor"in n&&!(typeof I=="function"&&I instanceof I&&typeof _=="function"&&_ instanceof _)&&(w=!1)}return s.delete(e),s.delete(n),w}var LA=1,al="[object Arguments]",ol="[object Array]",Lr="[object Object]",RA=Object.prototype,il=RA.hasOwnProperty;function PA(e,n,t,r,a,s){var l=Oe(e),c=Oe(n),f=l?ol:We(e),m=c?ol:We(n);f=f==al?Lr:f,m=m==al?Lr:m;var b=f==Lr,g=m==Lr,h=f==m;if(h&&er(e)){if(!er(n))return!1;l=!0,b=!1}if(h&&!b)return s||(s=new Ke),l||Co(e)?Bs(e,n,t,r,a,s):SA(e,n,f,t,r,a,s);if(!(t&LA)){var S=b&&il.call(e,"__wrapped__"),C=g&&il.call(n,"__wrapped__");if(S||C){var w=S?e.value():e,E=C?n.value():n;return s||(s=new Ke),a(w,E,t,r,s)}}return h?(s||(s=new Ke),IA(e,n,t,r,a,s)):!1}function aa(e,n,t,r,a){return e===n?!0:e==null||n==null||!ln(e)&&!ln(n)?e!==e&&n!==n:PA(e,n,t,r,aa,a)}var DA=1,MA=2;function _A(e,n,t,r){var a=t.length,s=a;if(e==null)return!s;for(e=Object(e);a--;){var l=t[a];if(l[2]?l[1]!==e[l[0]]:!(l[0]in e))return!1}for(;++a<s;){l=t[a];var c=l[0],f=e[c],m=l[1];if(l[2]){if(f===void 0&&!(c in e))return!1}else{var b=new Ke,g;if(!(g===void 0?aa(m,f,DA|MA,r,b):g))return!1}}return!0}function Os(e){return e===e&&!Te(e)}function qA(e){for(var n=dr(e),t=n.length;t--;){var r=n[t],a=e[r];n[t]=[r,a,Os(a)]}return n}function Ts(e,n){return function(t){return t==null?!1:t[e]===n&&(n!==void 0||e in Object(t))}}function FA(e){var n=qA(e);return n.length==1&&n[0][2]?Ts(n[0][0],n[0][1]):function(t){return t===e||_A(t,e,n)}}function jA(e,n){return e!=null&&n in Object(e)}function zA(e,n,t){n=ft(n,e);for(var r=-1,a=n.length,s=!1;++r<a;){var l=yt(n[r]);if(!(s=e!=null&&t(e,l)))break;e=e[l]}return s||++r!=a?s:(a=e==null?0:e.length,!!a&&xo(a)&&ea(l,a)&&(Oe(e)||Gt(e)))}function Is(e,n){return e!=null&&zA(e,n,jA)}var NA=1,$A=2;function UA(e,n){return ko(e)&&Os(n)?Ts(yt(e),n):function(t){var r=xy(t,e);return r===void 0&&r===n?Is(t,e):aa(n,r,NA|$A)}}function HA(e){return function(n){return n==null?void 0:n[e]}}function YA(e){return function(n){return ra(n,e)}}function WA(e){return ko(e)?HA(yt(e)):YA(e)}function Ls(e){return typeof e=="function"?e:e==null?mo:typeof e=="object"?Oe(e)?UA(e[0],e[1]):FA(e):WA(e)}function KA(e){return function(n,t,r){for(var a=-1,s=Object(n),l=r(n),c=l.length;c--;){var f=l[++a];if(t(s[f],f,s)===!1)break}return n}}var Rs=KA();function QA(e,n){return e&&Rs(e,n,dr)}function VA(e,n){return function(t,r){if(t==null)return t;if(!ut(t))return e(t,r);for(var a=t.length,s=-1,l=Object(t);++s<a&&r(l[s],s,l)!==!1;);return t}}var ZA=VA(QA),Ra=function(){return Ze.Date.now()},XA="Expected a function",JA=Math.max,GA=Math.min;function em(e,n,t){var r,a,s,l,c,f,m=0,b=!1,g=!1,h=!0;if(typeof e!="function")throw new TypeError(XA);n=Qt(n)||0,Te(t)&&(b=!!t.leading,g="maxWait"in t,s=g?JA(Qt(t.maxWait)||0,n):s,h="trailing"in t?!!t.trailing:h);function S(F){var Y=r,Z=a;return r=a=void 0,m=F,l=e.apply(Z,Y),l}function C(F){return m=F,c=setTimeout(k,n),b?S(F):l}function w(F){var Y=F-f,Z=F-m,te=n-Y;return g?GA(te,s-Z):te}function E(F){var Y=F-f,Z=F-m;return f===void 0||Y>=n||Y<0||g&&Z>=s}function k(){var F=Ra();if(E(F))return B(F);c=setTimeout(k,w(F))}function B(F){return c=void 0,h&&r?S(F):(r=a=void 0,l)}function O(){c!==void 0&&clearTimeout(c),m=0,r=f=a=c=void 0}function I(){return c===void 0?l:B(Ra())}function _(){var F=Ra(),Y=E(F);if(r=arguments,a=this,f=F,Y){if(c===void 0)return C(f);if(g)return clearTimeout(c),c=setTimeout(k,n),S(f)}return c===void 0&&(c=setTimeout(k,n)),l}return _.cancel=O,_.flush=I,_}function Ya(e,n,t){(t!==void 0&&!sr(e[n],t)||t===void 0&&!(n in e))&&go(e,n,t)}function Ps(e){return ln(e)&&ut(e)}function Wa(e,n){if(!(n==="constructor"&&typeof e[n]=="function")&&n!="__proto__")return e[n]}function nm(e){return ct(e,pr(e))}function tm(e,n,t,r,a,s,l){var c=Wa(e,t),f=Wa(n,t),m=l.get(f);if(m){Ya(e,t,m);return}var b=s?s(c,f,t+"",e,n,l):void 0,g=b===void 0;if(g){var h=Oe(f),S=!h&&er(f),C=!h&&!S&&Co(f);b=f,h||S||C?Oe(c)?b=c:Ps(c)?b=ts(c):S?(g=!1,b=As(f,!0)):C?(g=!1,b=xs(f,!0)):b=[]:ys(f)||Gt(f)?(b=c,Gt(c)?b=nm(c):(!Te(c)||bo(c))&&(b=ws(f))):g=!1}g&&(l.set(f,b),a(b,f,r,s,l),l.delete(f)),Ya(e,t,b)}function Ds(e,n,t,r,a){e!==n&&Rs(n,function(s,l){if(a||(a=new Ke),Te(s))tm(e,n,l,t,Ds,r,a);else{var c=r?r(Wa(e,l),s,l+"",e,n,a):void 0;c===void 0&&(c=s),Ya(e,l,c)}},pr)}function rm(e){var n=e==null?0:e.length;return n?e[n-1]:void 0}function Jv(e,n,t){var r=e==null?0:e.length;if(!r)return-1;var a=r-1;return as(e,Ls(n),a,!0)}function am(e,n){var t=-1,r=ut(e)?Array(e.length):[];return ZA(e,function(a,s,l){r[++t]=n(a,s,l)}),r}function om(e,n){var t=Oe(e)?Ao:am;return t(e,Ls(n))}function Gv(e,n){return cr(om(e,n),1)}var im=1/0;function e1(e){var n=e==null?0:e.length;return n?cr(e,im):[]}function n1(e){for(var n=-1,t=e==null?0:e.length,r={};++n<t;){var a=e[n];r[a[0]]=a[1]}return r}function lm(e,n){return n.length<2?e:ra(e,Ty(n,0,-1))}function t1(e,n){return aa(e,n)}function r1(e){return e==null}function a1(e){return e===null}function o1(e){return e===void 0}var i1=Zu(function(e,n,t){Ds(e,n,t)}),sm=Object.prototype,dm=sm.hasOwnProperty;function pm(e,n){n=ft(n,e);var t=-1,r=n.length;if(!r)return!0;for(var a=e==null||typeof e!="object"&&typeof e!="function";++t<r;){var s=n[t];if(typeof s=="string"){if(s==="__proto__"&&!dm.call(e,"__proto__"))return!1;if(s==="constructor"&&t+1<r&&typeof n[t+1]=="string"&&n[t+1]==="prototype"){if(a&&t===0)continue;return!1}}}var l=lm(e,n);return l==null||delete l[yt(rm(n))]}function cm(e){return ys(e)?void 0:e}var um=1,fm=2,ym=4,l1=us(function(e,n){var t={};if(e==null)return t;var r=!1;n=Ao(n,function(s){return s=ft(s,e),r||(r=s.length>1),s}),ct(e,vs(e),t),r&&(t=et(t,um|fm|ym,cm));for(var a=n.length;a--;)pm(t,n[a]);return t});function Ms(e,n,t,r){if(!Te(e))return e;n=ft(n,e);for(var a=-1,s=n.length,l=s-1,c=e;c!=null&&++a<s;){var f=yt(n[a]),m=t;if(f==="__proto__"||f==="constructor"||f==="prototype")return e;if(a!=l){var b=c[f];m=void 0,m===void 0&&(m=Te(b)?b:ea(n[a+1])?[]:{})}vo(c,f,m),c=c[f]}return e}function hm(e,n,t){for(var r=-1,a=n.length,s={};++r<a;){var l=n[r],c=ra(e,l);t(c,l)&&Ms(s,ft(l,e),c)}return s}function Am(e,n){return hm(e,n,function(t,r){return Is(e,r)})}var s1=us(function(e,n){return e==null?{}:Am(e,n)});function d1(e,n,t){return e==null?e:Ms(e,n,t)}var mm="Expected a function";function p1(e,n,t){var r=!0,a=!0;if(typeof e!="function")throw new TypeError(mm);return Te(t)&&(r="leading"in t?!!t.leading:r,a="trailing"in t?!!t.trailing:a),em(e,n,{leading:r,maxWait:n,trailing:a})}var bm=1/0,gm=Gn&&1/Lo(new Gn([,-0]))[1]==bm?function(e){return new Gn(e)}:Ru,vm=200;function xm(e,n,t){var r=-1,a=Uu,s=e.length,l=!0,c=[],f=c;if(s>=vm){var m=gm(e);if(m)return Lo(m);l=!1,a=Ss,f=new rr}else f=c;e:for(;++r<s;){var b=e[r],g=b;if(b=b!==0?b:0,l&&g===g){for(var h=f.length;h--;)if(f[h]===g)continue e;c.push(b)}else a(f,g,t)||(f!==c&&f.push(g),c.push(b))}return c}var c1=is(function(e){return xm(cr(e,1,Ps,!0))}),Re="top",Ne="bottom",$e="right",Pe="left",Ro="auto",ur=[Re,Ne,$e,Pe],rt="start",ar="end",wm="clippingParents",_s="viewport",Yt="popper",Em="reference",ll=ur.reduce(function(e,n){return e.concat([n+"-"+rt,n+"-"+ar])},[]),qs=[].concat(ur,[Ro]).reduce(function(e,n){return e.concat([n,n+"-"+rt,n+"-"+ar])},[]),Cm="beforeRead",km="read",Sm="afterRead",Bm="beforeMain",Om="main",Tm="afterMain",Im="beforeWrite",Lm="write",Rm="afterWrite",Pm=[Cm,km,Sm,Bm,Om,Tm,Im,Lm,Rm];function sn(e){return e?(e.nodeName||"").toLowerCase():null}function Xe(e){if(e==null)return window;if(e.toString()!=="[object Window]"){var n=e.ownerDocument;return n&&n.defaultView||window}return e}function at(e){var n=Xe(e).Element;return e instanceof n||e instanceof Element}function je(e){var n=Xe(e).HTMLElement;return e instanceof n||e instanceof HTMLElement}function Po(e){if(typeof ShadowRoot>"u")return!1;var n=Xe(e).ShadowRoot;return e instanceof n||e instanceof ShadowRoot}function Dm(e){var n=e.state;Object.keys(n.elements).forEach(function(t){var r=n.styles[t]||{},a=n.attributes[t]||{},s=n.elements[t];!je(s)||!sn(s)||(Object.assign(s.style,r),Object.keys(a).forEach(function(l){var c=a[l];c===!1?s.removeAttribute(l):s.setAttribute(l,c===!0?"":c)}))})}function Mm(e){var n=e.state,t={popper:{position:n.options.strategy,left:"0",top:"0",margin:"0"},arrow:{position:"absolute"},reference:{}};return Object.assign(n.elements.popper.style,t.popper),n.styles=t,n.elements.arrow&&Object.assign(n.elements.arrow.style,t.arrow),function(){Object.keys(n.elements).forEach(function(r){var a=n.elements[r],s=n.attributes[r]||{},l=Object.keys(n.styles.hasOwnProperty(r)?n.styles[r]:t[r]),c=l.reduce(function(f,m){return f[m]="",f},{});!je(a)||!sn(a)||(Object.assign(a.style,c),Object.keys(s).forEach(function(f){a.removeAttribute(f)}))})}}var Fs={name:"applyStyles",enabled:!0,phase:"write",fn:Dm,effect:Mm,requires:["computeStyles"]};function an(e){return e.split("-")[0]}var Dn=Math.max,Qr=Math.min,ot=Math.round;function it(e,n){n===void 0&&(n=!1);var t=e.getBoundingClientRect(),r=1,a=1;if(je(e)&&n){var s=e.offsetHeight,l=e.offsetWidth;l>0&&(r=ot(t.width)/l||1),s>0&&(a=ot(t.height)/s||1)}return{width:t.width/r,height:t.height/a,top:t.top/a,right:t.right/r,bottom:t.bottom/a,left:t.left/r,x:t.left/r,y:t.top/a}}function Do(e){var n=it(e),t=e.offsetWidth,r=e.offsetHeight;return Math.abs(n.width-t)<=1&&(t=n.width),Math.abs(n.height-r)<=1&&(r=n.height),{x:e.offsetLeft,y:e.offsetTop,width:t,height:r}}function js(e,n){var t=n.getRootNode&&n.getRootNode();if(e.contains(n))return!0;if(t&&Po(t)){var r=n;do{if(r&&e.isSameNode(r))return!0;r=r.parentNode||r.host}while(r)}return!1}function hn(e){return Xe(e).getComputedStyle(e)}function _m(e){return["table","td","th"].indexOf(sn(e))>=0}function Sn(e){return((at(e)?e.ownerDocument:e.document)||window.document).documentElement}function oa(e){return sn(e)==="html"?e:e.assignedSlot||e.parentNode||(Po(e)?e.host:null)||Sn(e)}function sl(e){return!je(e)||hn(e).position==="fixed"?null:e.offsetParent}function qm(e){var n=navigator.userAgent.toLowerCase().indexOf("firefox")!==-1,t=navigator.userAgent.indexOf("Trident")!==-1;if(t&&je(e)){var r=hn(e);if(r.position==="fixed")return null}var a=oa(e);for(Po(a)&&(a=a.host);je(a)&&["html","body"].indexOf(sn(a))<0;){var s=hn(a);if(s.transform!=="none"||s.perspective!=="none"||s.contain==="paint"||["transform","perspective"].indexOf(s.willChange)!==-1||n&&s.willChange==="filter"||n&&s.filter&&s.filter!=="none")return a;a=a.parentNode}return null}function fr(e){for(var n=Xe(e),t=sl(e);t&&_m(t)&&hn(t).position==="static";)t=sl(t);return t&&(sn(t)==="html"||sn(t)==="body"&&hn(t).position==="static")?n:t||qm(e)||n}function Mo(e){return["top","bottom"].indexOf(e)>=0?"x":"y"}function Zt(e,n,t){return Dn(e,Qr(n,t))}function Fm(e,n,t){var r=Zt(e,n,t);return r>t?t:r}function zs(){return{top:0,right:0,bottom:0,left:0}}function Ns(e){return Object.assign({},zs(),e)}function $s(e,n){return n.reduce(function(t,r){return t[r]=e,t},{})}var jm=function(e,n){return e=typeof e=="function"?e(Object.assign({},n.rects,{placement:n.placement})):e,Ns(typeof e!="number"?e:$s(e,ur))};function zm(e){var n,t=e.state,r=e.name,a=e.options,s=t.elements.arrow,l=t.modifiersData.popperOffsets,c=an(t.placement),f=Mo(c),m=[Pe,$e].indexOf(c)>=0,b=m?"height":"width";if(!(!s||!l)){var g=jm(a.padding,t),h=Do(s),S=f==="y"?Re:Pe,C=f==="y"?Ne:$e,w=t.rects.reference[b]+t.rects.reference[f]-l[f]-t.rects.popper[b],E=l[f]-t.rects.reference[f],k=fr(s),B=k?f==="y"?k.clientHeight||0:k.clientWidth||0:0,O=w/2-E/2,I=g[S],_=B-h[b]-g[C],F=B/2-h[b]/2+O,Y=Zt(I,F,_),Z=f;t.modifiersData[r]=(n={},n[Z]=Y,n.centerOffset=Y-F,n)}}function Nm(e){var n=e.state,t=e.options,r=t.element,a=r===void 0?"[data-popper-arrow]":r;a!=null&&(typeof a=="string"&&(a=n.elements.popper.querySelector(a),!a)||!js(n.elements.popper,a)||(n.elements.arrow=a))}var $m={name:"arrow",enabled:!0,phase:"main",fn:zm,effect:Nm,requires:["popperOffsets"],requiresIfExists:["preventOverflow"]};function lt(e){return e.split("-")[1]}var Um={top:"auto",right:"auto",bottom:"auto",left:"auto"};function Hm(e){var n=e.x,t=e.y,r=window,a=r.devicePixelRatio||1;return{x:ot(n*a)/a||0,y:ot(t*a)/a||0}}function dl(e){var n,t=e.popper,r=e.popperRect,a=e.placement,s=e.variation,l=e.offsets,c=e.position,f=e.gpuAcceleration,m=e.adaptive,b=e.roundOffsets,g=e.isFixed,h=l.x,S=h===void 0?0:h,C=l.y,w=C===void 0?0:C,E=typeof b=="function"?b({x:S,y:w}):{x:S,y:w};S=E.x,w=E.y;var k=l.hasOwnProperty("x"),B=l.hasOwnProperty("y"),O=Pe,I=Re,_=window;if(m){var F=fr(t),Y="clientHeight",Z="clientWidth";if(F===Xe(t)&&(F=Sn(t),hn(F).position!=="static"&&c==="absolute"&&(Y="scrollHeight",Z="scrollWidth")),F=F,a===Re||(a===Pe||a===$e)&&s===ar){I=Ne;var te=g&&F===_&&_.visualViewport?_.visualViewport.height:F[Y];w-=te-r.height,w*=f?1:-1}if(a===Pe||(a===Re||a===Ne)&&s===ar){O=$e;var H=g&&F===_&&_.visualViewport?_.visualViewport.width:F[Z];S-=H-r.width,S*=f?1:-1}}var Q=Object.assign({position:c},m&&Um),ne=b===!0?Hm({x:S,y:w}):{x:S,y:w};if(S=ne.x,w=ne.y,f){var ee;return Object.assign({},Q,(ee={},ee[I]=B?"0":"",ee[O]=k?"0":"",ee.transform=(_.devicePixelRatio||1)<=1?"translate("+S+"px, "+w+"px)":"translate3d("+S+"px, "+w+"px, 0)",ee))}return Object.assign({},Q,(n={},n[I]=B?w+"px":"",n[O]=k?S+"px":"",n.transform="",n))}function Ym(e){var n=e.state,t=e.options,r=t.gpuAcceleration,a=r===void 0?!0:r,s=t.adaptive,l=s===void 0?!0:s,c=t.roundOffsets,f=c===void 0?!0:c,m={placement:an(n.placement),variation:lt(n.placement),popper:n.elements.popper,popperRect:n.rects.popper,gpuAcceleration:a,isFixed:n.options.strategy==="fixed"};n.modifiersData.popperOffsets!=null&&(n.styles.popper=Object.assign({},n.styles.popper,dl(Object.assign({},m,{offsets:n.modifiersData.popperOffsets,position:n.options.strategy,adaptive:l,roundOffsets:f})))),n.modifiersData.arrow!=null&&(n.styles.arrow=Object.assign({},n.styles.arrow,dl(Object.assign({},m,{offsets:n.modifiersData.arrow,position:"absolute",adaptive:!1,roundOffsets:f})))),n.attributes.popper=Object.assign({},n.attributes.popper,{"data-popper-placement":n.placement})}var Us={name:"computeStyles",enabled:!0,phase:"beforeWrite",fn:Ym,data:{}},Rr={passive:!0};function Wm(e){var n=e.state,t=e.instance,r=e.options,a=r.scroll,s=a===void 0?!0:a,l=r.resize,c=l===void 0?!0:l,f=Xe(n.elements.popper),m=[].concat(n.scrollParents.reference,n.scrollParents.popper);return s&&m.forEach(function(b){b.addEventListener("scroll",t.update,Rr)}),c&&f.addEventListener("resize",t.update,Rr),function(){s&&m.forEach(function(b){b.removeEventListener("scroll",t.update,Rr)}),c&&f.removeEventListener("resize",t.update,Rr)}}var Hs={name:"eventListeners",enabled:!0,phase:"write",fn:function(){},effect:Wm,data:{}},Km={left:"right",right:"left",bottom:"top",top:"bottom"};function Fr(e){return e.replace(/left|right|bottom|top/g,function(n){return Km[n]})}var Qm={start:"end",end:"start"};function pl(e){return e.replace(/start|end/g,function(n){return Qm[n]})}function _o(e){var n=Xe(e),t=n.pageXOffset,r=n.pageYOffset;return{scrollLeft:t,scrollTop:r}}function qo(e){return it(Sn(e)).left+_o(e).scrollLeft}function Vm(e){var n=Xe(e),t=Sn(e),r=n.visualViewport,a=t.clientWidth,s=t.clientHeight,l=0,c=0;return r&&(a=r.width,s=r.height,/^((?!chrome|android).)*safari/i.test(navigator.userAgent)||(l=r.offsetLeft,c=r.offsetTop)),{width:a,height:s,x:l+qo(e),y:c}}function Zm(e){var n,t=Sn(e),r=_o(e),a=(n=e.ownerDocument)==null?void 0:n.body,s=Dn(t.scrollWidth,t.clientWidth,a?a.scrollWidth:0,a?a.clientWidth:0),l=Dn(t.scrollHeight,t.clientHeight,a?a.scrollHeight:0,a?a.clientHeight:0),c=-r.scrollLeft+qo(e),f=-r.scrollTop;return hn(a||t).direction==="rtl"&&(c+=Dn(t.clientWidth,a?a.clientWidth:0)-s),{width:s,height:l,x:c,y:f}}function Fo(e){var n=hn(e),t=n.overflow,r=n.overflowX,a=n.overflowY;return/auto|scroll|overlay|hidden/.test(t+a+r)}function Ys(e){return["html","body","#document"].indexOf(sn(e))>=0?e.ownerDocument.body:je(e)&&Fo(e)?e:Ys(oa(e))}function Xt(e,n){var t;n===void 0&&(n=[]);var r=Ys(e),a=r===((t=e.ownerDocument)==null?void 0:t.body),s=Xe(r),l=a?[s].concat(s.visualViewport||[],Fo(r)?r:[]):r,c=n.concat(l);return a?c:c.concat(Xt(oa(l)))}function Ka(e){return Object.assign({},e,{left:e.x,top:e.y,right:e.x+e.width,bottom:e.y+e.height})}function Xm(e){var n=it(e);return n.top=n.top+e.clientTop,n.left=n.left+e.clientLeft,n.bottom=n.top+e.clientHeight,n.right=n.left+e.clientWidth,n.width=e.clientWidth,n.height=e.clientHeight,n.x=n.left,n.y=n.top,n}function cl(e,n){return n===_s?Ka(Vm(e)):at(n)?Xm(n):Ka(Zm(Sn(e)))}function Jm(e){var n=Xt(oa(e)),t=["absolute","fixed"].indexOf(hn(e).position)>=0,r=t&&je(e)?fr(e):e;return at(r)?n.filter(function(a){return at(a)&&js(a,r)&&sn(a)!=="body"}):[]}function Gm(e,n,t){var r=n==="clippingParents"?Jm(e):[].concat(n),a=[].concat(r,[t]),s=a[0],l=a.reduce(function(c,f){var m=cl(e,f);return c.top=Dn(m.top,c.top),c.right=Qr(m.right,c.right),c.bottom=Qr(m.bottom,c.bottom),c.left=Dn(m.left,c.left),c},cl(e,s));return l.width=l.right-l.left,l.height=l.bottom-l.top,l.x=l.left,l.y=l.top,l}function Ws(e){var n=e.reference,t=e.element,r=e.placement,a=r?an(r):null,s=r?lt(r):null,l=n.x+n.width/2-t.width/2,c=n.y+n.height/2-t.height/2,f;switch(a){case Re:f={x:l,y:n.y-t.height};break;case Ne:f={x:l,y:n.y+n.height};break;case $e:f={x:n.x+n.width,y:c};break;case Pe:f={x:n.x-t.width,y:c};break;default:f={x:n.x,y:n.y}}var m=a?Mo(a):null;if(m!=null){var b=m==="y"?"height":"width";switch(s){case rt:f[m]=f[m]-(n[b]/2-t[b]/2);break;case ar:f[m]=f[m]+(n[b]/2-t[b]/2);break}}return f}function or(e,n){n===void 0&&(n={});var t=n,r=t.placement,a=r===void 0?e.placement:r,s=t.boundary,l=s===void 0?wm:s,c=t.rootBoundary,f=c===void 0?_s:c,m=t.elementContext,b=m===void 0?Yt:m,g=t.altBoundary,h=g===void 0?!1:g,S=t.padding,C=S===void 0?0:S,w=Ns(typeof C!="number"?C:$s(C,ur)),E=b===Yt?Em:Yt,k=e.rects.popper,B=e.elements[h?E:b],O=Gm(at(B)?B:B.contextElement||Sn(e.elements.popper),l,f),I=it(e.elements.reference),_=Ws({reference:I,element:k,placement:a}),F=Ka(Object.assign({},k,_)),Y=b===Yt?F:I,Z={top:O.top-Y.top+w.top,bottom:Y.bottom-O.bottom+w.bottom,left:O.left-Y.left+w.left,right:Y.right-O.right+w.right},te=e.modifiersData.offset;if(b===Yt&&te){var H=te[a];Object.keys(Z).forEach(function(Q){var ne=[$e,Ne].indexOf(Q)>=0?1:-1,ee=[Re,Ne].indexOf(Q)>=0?"y":"x";Z[Q]+=H[ee]*ne})}return Z}function e0(e,n){n===void 0&&(n={});var t=n,r=t.placement,a=t.boundary,s=t.rootBoundary,l=t.padding,c=t.flipVariations,f=t.allowedAutoPlacements,m=f===void 0?qs:f,b=lt(r),g=b?c?ll:ll.filter(function(C){return lt(C)===b}):ur,h=g.filter(function(C){return m.indexOf(C)>=0});h.length===0&&(h=g);var S=h.reduce(function(C,w){return C[w]=or(e,{placement:w,boundary:a,rootBoundary:s,padding:l})[an(w)],C},{});return Object.keys(S).sort(function(C,w){return S[C]-S[w]})}function n0(e){if(an(e)===Ro)return[];var n=Fr(e);return[pl(e),n,pl(n)]}function t0(e){var n=e.state,t=e.options,r=e.name;if(!n.modifiersData[r]._skip){for(var a=t.mainAxis,s=a===void 0?!0:a,l=t.altAxis,c=l===void 0?!0:l,f=t.fallbackPlacements,m=t.padding,b=t.boundary,g=t.rootBoundary,h=t.altBoundary,S=t.flipVariations,C=S===void 0?!0:S,w=t.allowedAutoPlacements,E=n.options.placement,k=an(E),B=k===E,O=f||(B||!C?[Fr(E)]:n0(E)),I=[E].concat(O).reduce(function(se,de){return se.concat(an(de)===Ro?e0(n,{placement:de,boundary:b,rootBoundary:g,padding:m,flipVariations:C,allowedAutoPlacements:w}):de)},[]),_=n.rects.reference,F=n.rects.popper,Y=new Map,Z=!0,te=I[0],H=0;H<I.length;H++){var Q=I[H],ne=an(Q),ee=lt(Q)===rt,z=[Re,Ne].indexOf(ne)>=0,j=z?"width":"height",D=or(n,{placement:Q,boundary:b,rootBoundary:g,altBoundary:h,padding:m}),N=z?ee?$e:Pe:ee?Ne:Re;_[j]>F[j]&&(N=Fr(N));var q=Fr(N),P=[];if(s&&P.push(D[ne]<=0),c&&P.push(D[N]<=0,D[q]<=0),P.every(function(se){return se})){te=Q,Z=!1;break}Y.set(Q,P)}if(Z)for(var J=C?3:1,G=function(se){var de=I.find(function(ye){var be=Y.get(ye);if(be)return be.slice(0,se).every(function(Ae){return Ae})});if(de)return te=de,"break"},ae=J;ae>0;ae--){var le=G(ae);if(le==="break")break}n.placement!==te&&(n.modifiersData[r]._skip=!0,n.placement=te,n.reset=!0)}}var r0={name:"flip",enabled:!0,phase:"main",fn:t0,requiresIfExists:["offset"],data:{_skip:!1}};function ul(e,n,t){return t===void 0&&(t={x:0,y:0}),{top:e.top-n.height-t.y,right:e.right-n.width+t.x,bottom:e.bottom-n.height+t.y,left:e.left-n.width-t.x}}function fl(e){return[Re,$e,Ne,Pe].some(function(n){return e[n]>=0})}function a0(e){var n=e.state,t=e.name,r=n.rects.reference,a=n.rects.popper,s=n.modifiersData.preventOverflow,l=or(n,{elementContext:"reference"}),c=or(n,{altBoundary:!0}),f=ul(l,r),m=ul(c,a,s),b=fl(f),g=fl(m);n.modifiersData[t]={referenceClippingOffsets:f,popperEscapeOffsets:m,isReferenceHidden:b,hasPopperEscaped:g},n.attributes.popper=Object.assign({},n.attributes.popper,{"data-popper-reference-hidden":b,"data-popper-escaped":g})}var o0={name:"hide",enabled:!0,phase:"main",requiresIfExists:["preventOverflow"],fn:a0};function i0(e,n,t){var r=an(e),a=[Pe,Re].indexOf(r)>=0?-1:1,s=typeof t=="function"?t(Object.assign({},n,{placement:e})):t,l=s[0],c=s[1];return l=l||0,c=(c||0)*a,[Pe,$e].indexOf(r)>=0?{x:c,y:l}:{x:l,y:c}}function l0(e){var n=e.state,t=e.options,r=e.name,a=t.offset,s=a===void 0?[0,0]:a,l=qs.reduce(function(b,g){return b[g]=i0(g,n.rects,s),b},{}),c=l[n.placement],f=c.x,m=c.y;n.modifiersData.popperOffsets!=null&&(n.modifiersData.popperOffsets.x+=f,n.modifiersData.popperOffsets.y+=m),n.modifiersData[r]=l}var s0={name:"offset",enabled:!0,phase:"main",requires:["popperOffsets"],fn:l0};function d0(e){var n=e.state,t=e.name;n.modifiersData[t]=Ws({reference:n.rects.reference,element:n.rects.popper,placement:n.placement})}var Ks={name:"popperOffsets",enabled:!0,phase:"read",fn:d0,data:{}};function p0(e){return e==="x"?"y":"x"}function c0(e){var n=e.state,t=e.options,r=e.name,a=t.mainAxis,s=a===void 0?!0:a,l=t.altAxis,c=l===void 0?!1:l,f=t.boundary,m=t.rootBoundary,b=t.altBoundary,g=t.padding,h=t.tether,S=h===void 0?!0:h,C=t.tetherOffset,w=C===void 0?0:C,E=or(n,{boundary:f,rootBoundary:m,padding:g,altBoundary:b}),k=an(n.placement),B=lt(n.placement),O=!B,I=Mo(k),_=p0(I),F=n.modifiersData.popperOffsets,Y=n.rects.reference,Z=n.rects.popper,te=typeof w=="function"?w(Object.assign({},n.rects,{placement:n.placement})):w,H=typeof te=="number"?{mainAxis:te,altAxis:te}:Object.assign({mainAxis:0,altAxis:0},te),Q=n.modifiersData.offset?n.modifiersData.offset[n.placement]:null,ne={x:0,y:0};if(F){if(s){var ee,z=I==="y"?Re:Pe,j=I==="y"?Ne:$e,D=I==="y"?"height":"width",N=F[I],q=N+E[z],P=N-E[j],J=S?-Z[D]/2:0,G=B===rt?Y[D]:Z[D],ae=B===rt?-Z[D]:-Y[D],le=n.elements.arrow,se=S&&le?Do(le):{width:0,height:0},de=n.modifiersData["arrow#persistent"]?n.modifiersData["arrow#persistent"].padding:zs(),ye=de[z],be=de[j],Ae=Zt(0,Y[D],se[D]),Ce=O?Y[D]/2-J-Ae-ye-H.mainAxis:G-Ae-ye-H.mainAxis,he=O?-Y[D]/2+J+Ae+be+H.mainAxis:ae+Ae+be+H.mainAxis,ke=n.elements.arrow&&fr(n.elements.arrow),ve=ke?I==="y"?ke.clientTop||0:ke.clientLeft||0:0,Ie=(ee=Q==null?void 0:Q[I])!=null?ee:0,Ge=N+Ce-Ie-ve,Ue=N+he-Ie,bn=Zt(S?Qr(q,Ge):q,N,S?Dn(P,Ue):P);F[I]=bn,ne[I]=bn-N}if(c){var gn,Bn=I==="x"?Re:Pe,On=I==="x"?Ne:$e,en=F[_],nn=_==="y"?"height":"width",bt=en+E[Bn],Hn=en-E[On],Yn=[Re,Pe].indexOf(k)!==-1,gt=(gn=Q==null?void 0:Q[_])!=null?gn:0,vt=Yn?bt:en-Y[nn]-Z[nn]-gt+H.altAxis,xr=Yn?en+Y[nn]+Z[nn]-gt-H.altAxis:Hn,wr=S&&Yn?Fm(vt,en,xr):Zt(S?vt:bt,en,S?xr:Hn);F[_]=wr,ne[_]=wr-en}n.modifiersData[r]=ne}}var u0={name:"preventOverflow",enabled:!0,phase:"main",fn:c0,requiresIfExists:["offset"]};function f0(e){return{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}}function y0(e){return e===Xe(e)||!je(e)?_o(e):f0(e)}function h0(e){var n=e.getBoundingClientRect(),t=ot(n.width)/e.offsetWidth||1,r=ot(n.height)/e.offsetHeight||1;return t!==1||r!==1}function A0(e,n,t){t===void 0&&(t=!1);var r=je(n),a=je(n)&&h0(n),s=Sn(n),l=it(e,a),c={scrollLeft:0,scrollTop:0},f={x:0,y:0};return(r||!r&&!t)&&((sn(n)!=="body"||Fo(s))&&(c=y0(n)),je(n)?(f=it(n,!0),f.x+=n.clientLeft,f.y+=n.clientTop):s&&(f.x=qo(s))),{x:l.left+c.scrollLeft-f.x,y:l.top+c.scrollTop-f.y,width:l.width,height:l.height}}function m0(e){var n=new Map,t=new Set,r=[];e.forEach(function(s){n.set(s.name,s)});function a(s){t.add(s.name);var l=[].concat(s.requires||[],s.requiresIfExists||[]);l.forEach(function(c){if(!t.has(c)){var f=n.get(c);f&&a(f)}}),r.push(s)}return e.forEach(function(s){t.has(s.name)||a(s)}),r}function b0(e){var n=m0(e);return Pm.reduce(function(t,r){return t.concat(n.filter(function(a){return a.phase===r}))},[])}function g0(e){var n;return function(){return n||(n=new Promise(function(t){Promise.resolve().then(function(){n=void 0,t(e())})})),n}}function v0(e){var n=e.reduce(function(t,r){var a=t[r.name];return t[r.name]=a?Object.assign({},a,r,{options:Object.assign({},a.options,r.options),data:Object.assign({},a.data,r.data)}):r,t},{});return Object.keys(n).map(function(t){return n[t]})}var yl={placement:"bottom",modifiers:[],strategy:"absolute"};function hl(){for(var e=arguments.length,n=new Array(e),t=0;t<e;t++)n[t]=arguments[t];return!n.some(function(r){return!(r&&typeof r.getBoundingClientRect=="function")})}function jo(e){e===void 0&&(e={});var n=e,t=n.defaultModifiers,r=t===void 0?[]:t,a=n.defaultOptions,s=a===void 0?yl:a;return function(l,c,f){f===void 0&&(f=s);var m={placement:"bottom",orderedModifiers:[],options:Object.assign({},yl,s),modifiersData:{},elements:{reference:l,popper:c},attributes:{},styles:{}},b=[],g=!1,h={state:m,setOptions:function(w){var E=typeof w=="function"?w(m.options):w;C(),m.options=Object.assign({},s,m.options,E),m.scrollParents={reference:at(l)?Xt(l):l.contextElement?Xt(l.contextElement):[],popper:Xt(c)};var k=b0(v0([].concat(r,m.options.modifiers)));return m.orderedModifiers=k.filter(function(B){return B.enabled}),S(),h.update()},forceUpdate:function(){if(!g){var w=m.elements,E=w.reference,k=w.popper;if(hl(E,k)){m.rects={reference:A0(E,fr(k),m.options.strategy==="fixed"),popper:Do(k)},m.reset=!1,m.placement=m.options.placement,m.orderedModifiers.forEach(function(Z){return m.modifiersData[Z.name]=Object.assign({},Z.data)});for(var B=0;B<m.orderedModifiers.length;B++){if(m.reset===!0){m.reset=!1,B=-1;continue}var O=m.orderedModifiers[B],I=O.fn,_=O.options,F=_===void 0?{}:_,Y=O.name;typeof I=="function"&&(m=I({state:m,options:F,name:Y,instance:h})||m)}}}},update:g0(function(){return new Promise(function(w){h.forceUpdate(),w(m)})}),destroy:function(){C(),g=!0}};if(!hl(l,c))return h;h.setOptions(f).then(function(w){!g&&f.onFirstUpdate&&f.onFirstUpdate(w)});function S(){m.orderedModifiers.forEach(function(w){var E=w.name,k=w.options,B=k===void 0?{}:k,O=w.effect;if(typeof O=="function"){var I=O({state:m,name:E,instance:h,options:B}),_=function(){};b.push(I||_)}})}function C(){b.forEach(function(w){return w()}),b=[]}return h}}jo();var x0=[Hs,Ks,Us,Fs];jo({defaultModifiers:x0});var w0=[Hs,Ks,Us,Fs,s0,r0,u0,$m,o0],u1=jo({defaultModifiers:w0});function Se(e,n){E0(e)&&(e="100%");var t=C0(e);return e=n===360?e:Math.min(n,Math.max(0,parseFloat(e))),t&&(e=parseInt(String(e*n),10)/100),Math.abs(e-n)<1e-6?1:(n===360?e=(e<0?e%n+n:e%n)/parseFloat(String(n)):e=e%n/parseFloat(String(n)),e)}function Pr(e){return Math.min(1,Math.max(0,e))}function E0(e){return typeof e=="string"&&e.indexOf(".")!==-1&&parseFloat(e)===1}function C0(e){return typeof e=="string"&&e.indexOf("%")!==-1}function Qs(e){return e=parseFloat(e),(isNaN(e)||e<0||e>1)&&(e=1),e}function Dr(e){return e<=1?"".concat(Number(e)*100,"%"):e}function Ln(e){return e.length===1?"0"+e:String(e)}function k0(e,n,t){return{r:Se(e,255)*255,g:Se(n,255)*255,b:Se(t,255)*255}}function Al(e,n,t){e=Se(e,255),n=Se(n,255),t=Se(t,255);var r=Math.max(e,n,t),a=Math.min(e,n,t),s=0,l=0,c=(r+a)/2;if(r===a)l=0,s=0;else{var f=r-a;switch(l=c>.5?f/(2-r-a):f/(r+a),r){case e:s=(n-t)/f+(n<t?6:0);break;case n:s=(t-e)/f+2;break;case t:s=(e-n)/f+4;break}s/=6}return{h:s,s:l,l:c}}function Pa(e,n,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?e+(n-e)*(6*t):t<1/2?n:t<2/3?e+(n-e)*(2/3-t)*6:e}function S0(e,n,t){var r,a,s;if(e=Se(e,360),n=Se(n,100),t=Se(t,100),n===0)a=t,s=t,r=t;else{var l=t<.5?t*(1+n):t+n-t*n,c=2*t-l;r=Pa(c,l,e+1/3),a=Pa(c,l,e),s=Pa(c,l,e-1/3)}return{r:r*255,g:a*255,b:s*255}}function ml(e,n,t){e=Se(e,255),n=Se(n,255),t=Se(t,255);var r=Math.max(e,n,t),a=Math.min(e,n,t),s=0,l=r,c=r-a,f=r===0?0:c/r;if(r===a)s=0;else{switch(r){case e:s=(n-t)/c+(n<t?6:0);break;case n:s=(t-e)/c+2;break;case t:s=(e-n)/c+4;break}s/=6}return{h:s,s:f,v:l}}function B0(e,n,t){e=Se(e,360)*6,n=Se(n,100),t=Se(t,100);var r=Math.floor(e),a=e-r,s=t*(1-n),l=t*(1-a*n),c=t*(1-(1-a)*n),f=r%6,m=[t,l,s,s,c,t][f],b=[c,t,t,l,s,s][f],g=[s,s,c,t,t,l][f];return{r:m*255,g:b*255,b:g*255}}function bl(e,n,t,r){var a=[Ln(Math.round(e).toString(16)),Ln(Math.round(n).toString(16)),Ln(Math.round(t).toString(16))];return r&&a[0].startsWith(a[0].charAt(1))&&a[1].startsWith(a[1].charAt(1))&&a[2].startsWith(a[2].charAt(1))?a[0].charAt(0)+a[1].charAt(0)+a[2].charAt(0):a.join("")}function O0(e,n,t,r,a){var s=[Ln(Math.round(e).toString(16)),Ln(Math.round(n).toString(16)),Ln(Math.round(t).toString(16)),Ln(T0(r))];return a&&s[0].startsWith(s[0].charAt(1))&&s[1].startsWith(s[1].charAt(1))&&s[2].startsWith(s[2].charAt(1))&&s[3].startsWith(s[3].charAt(1))?s[0].charAt(0)+s[1].charAt(0)+s[2].charAt(0)+s[3].charAt(0):s.join("")}function T0(e){return Math.round(parseFloat(e)*255).toString(16)}function gl(e){return _e(e)/255}function _e(e){return parseInt(e,16)}function I0(e){return{r:e>>16,g:(e&65280)>>8,b:e&255}}var Qa={aliceblue:"#f0f8ff",antiquewhite:"#faebd7",aqua:"#00ffff",aquamarine:"#7fffd4",azure:"#f0ffff",beige:"#f5f5dc",bisque:"#ffe4c4",black:"#000000",blanchedalmond:"#ffebcd",blue:"#0000ff",blueviolet:"#8a2be2",brown:"#a52a2a",burlywood:"#deb887",cadetblue:"#5f9ea0",chartreuse:"#7fff00",chocolate:"#d2691e",coral:"#ff7f50",cornflowerblue:"#6495ed",cornsilk:"#fff8dc",crimson:"#dc143c",cyan:"#00ffff",darkblue:"#00008b",darkcyan:"#008b8b",darkgoldenrod:"#b8860b",darkgray:"#a9a9a9",darkgreen:"#006400",darkgrey:"#a9a9a9",darkkhaki:"#bdb76b",darkmagenta:"#8b008b",darkolivegreen:"#556b2f",darkorange:"#ff8c00",darkorchid:"#9932cc",darkred:"#8b0000",darksalmon:"#e9967a",darkseagreen:"#8fbc8f",darkslateblue:"#483d8b",darkslategray:"#2f4f4f",darkslategrey:"#2f4f4f",darkturquoise:"#00ced1",darkviolet:"#9400d3",deeppink:"#ff1493",deepskyblue:"#00bfff",dimgray:"#696969",dimgrey:"#696969",dodgerblue:"#1e90ff",firebrick:"#b22222",floralwhite:"#fffaf0",forestgreen:"#228b22",fuchsia:"#ff00ff",gainsboro:"#dcdcdc",ghostwhite:"#f8f8ff",goldenrod:"#daa520",gold:"#ffd700",gray:"#808080",green:"#008000",greenyellow:"#adff2f",grey:"#808080",honeydew:"#f0fff0",hotpink:"#ff69b4",indianred:"#cd5c5c",indigo:"#4b0082",ivory:"#fffff0",khaki:"#f0e68c",lavenderblush:"#fff0f5",lavender:"#e6e6fa",lawngreen:"#7cfc00",lemonchiffon:"#fffacd",lightblue:"#add8e6",lightcoral:"#f08080",lightcyan:"#e0ffff",lightgoldenrodyellow:"#fafad2",lightgray:"#d3d3d3",lightgreen:"#90ee90",lightgrey:"#d3d3d3",lightpink:"#ffb6c1",lightsalmon:"#ffa07a",lightseagreen:"#20b2aa",lightskyblue:"#87cefa",lightslategray:"#778899",lightslategrey:"#778899",lightsteelblue:"#b0c4de",lightyellow:"#ffffe0",lime:"#00ff00",limegreen:"#32cd32",linen:"#faf0e6",magenta:"#ff00ff",maroon:"#800000",mediumaquamarine:"#66cdaa",mediumblue:"#0000cd",mediumorchid:"#ba55d3",mediumpurple:"#9370db",mediumseagreen:"#3cb371",mediumslateblue:"#7b68ee",mediumspringgreen:"#00fa9a",mediumturquoise:"#48d1cc",mediumvioletred:"#c71585",midnightblue:"#191970",mintcream:"#f5fffa",mistyrose:"#ffe4e1",moccasin:"#ffe4b5",navajowhite:"#ffdead",navy:"#000080",oldlace:"#fdf5e6",olive:"#808000",olivedrab:"#6b8e23",orange:"#ffa500",orangered:"#ff4500",orchid:"#da70d6",palegoldenrod:"#eee8aa",palegreen:"#98fb98",paleturquoise:"#afeeee",palevioletred:"#db7093",papayawhip:"#ffefd5",peachpuff:"#ffdab9",peru:"#cd853f",pink:"#ffc0cb",plum:"#dda0dd",powderblue:"#b0e0e6",purple:"#800080",rebeccapurple:"#663399",red:"#ff0000",rosybrown:"#bc8f8f",royalblue:"#4169e1",saddlebrown:"#8b4513",salmon:"#fa8072",sandybrown:"#f4a460",seagreen:"#2e8b57",seashell:"#fff5ee",sienna:"#a0522d",silver:"#c0c0c0",skyblue:"#87ceeb",slateblue:"#6a5acd",slategray:"#708090",slategrey:"#708090",snow:"#fffafa",springgreen:"#00ff7f",steelblue:"#4682b4",tan:"#d2b48c",teal:"#008080",thistle:"#d8bfd8",tomato:"#ff6347",turquoise:"#40e0d0",violet:"#ee82ee",wheat:"#f5deb3",white:"#ffffff",whitesmoke:"#f5f5f5",yellow:"#ffff00",yellowgreen:"#9acd32"};function L0(e){var n={r:0,g:0,b:0},t=1,r=null,a=null,s=null,l=!1,c=!1;return typeof e=="string"&&(e=D0(e)),typeof e=="object"&&(yn(e.r)&&yn(e.g)&&yn(e.b)?(n=k0(e.r,e.g,e.b),l=!0,c=String(e.r).substr(-1)==="%"?"prgb":"rgb"):yn(e.h)&&yn(e.s)&&yn(e.v)?(r=Dr(e.s),a=Dr(e.v),n=B0(e.h,r,a),l=!0,c="hsv"):yn(e.h)&&yn(e.s)&&yn(e.l)&&(r=Dr(e.s),s=Dr(e.l),n=S0(e.h,r,s),l=!0,c="hsl"),Object.prototype.hasOwnProperty.call(e,"a")&&(t=e.a)),t=Qs(t),{ok:l,format:e.format||c,r:Math.min(255,Math.max(n.r,0)),g:Math.min(255,Math.max(n.g,0)),b:Math.min(255,Math.max(n.b,0)),a:t}}var R0="[-\\+]?\\d+%?",P0="[-\\+]?\\d*\\.\\d+%?",En="(?:".concat(P0,")|(?:").concat(R0,")"),Da="[\\s|\\(]+(".concat(En,")[,|\\s]+(").concat(En,")[,|\\s]+(").concat(En,")\\s*\\)?"),Ma="[\\s|\\(]+(".concat(En,")[,|\\s]+(").concat(En,")[,|\\s]+(").concat(En,")[,|\\s]+(").concat(En,")\\s*\\)?"),Ye={CSS_UNIT:new RegExp(En),rgb:new RegExp("rgb"+Da),rgba:new RegExp("rgba"+Ma),hsl:new RegExp("hsl"+Da),hsla:new RegExp("hsla"+Ma),hsv:new RegExp("hsv"+Da),hsva:new RegExp("hsva"+Ma),hex3:/^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,hex6:/^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,hex4:/^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,hex8:/^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/};function D0(e){if(e=e.trim().toLowerCase(),e.length===0)return!1;var n=!1;if(Qa[e])e=Qa[e],n=!0;else if(e==="transparent")return{r:0,g:0,b:0,a:0,format:"name"};var t=Ye.rgb.exec(e);return t?{r:t[1],g:t[2],b:t[3]}:(t=Ye.rgba.exec(e),t?{r:t[1],g:t[2],b:t[3],a:t[4]}:(t=Ye.hsl.exec(e),t?{h:t[1],s:t[2],l:t[3]}:(t=Ye.hsla.exec(e),t?{h:t[1],s:t[2],l:t[3],a:t[4]}:(t=Ye.hsv.exec(e),t?{h:t[1],s:t[2],v:t[3]}:(t=Ye.hsva.exec(e),t?{h:t[1],s:t[2],v:t[3],a:t[4]}:(t=Ye.hex8.exec(e),t?{r:_e(t[1]),g:_e(t[2]),b:_e(t[3]),a:gl(t[4]),format:n?"name":"hex8"}:(t=Ye.hex6.exec(e),t?{r:_e(t[1]),g:_e(t[2]),b:_e(t[3]),format:n?"name":"hex"}:(t=Ye.hex4.exec(e),t?{r:_e(t[1]+t[1]),g:_e(t[2]+t[2]),b:_e(t[3]+t[3]),a:gl(t[4]+t[4]),format:n?"name":"hex8"}:(t=Ye.hex3.exec(e),t?{r:_e(t[1]+t[1]),g:_e(t[2]+t[2]),b:_e(t[3]+t[3]),format:n?"name":"hex"}:!1)))))))))}function yn(e){return!!Ye.CSS_UNIT.exec(String(e))}var f1=function(){function e(n,t){n===void 0&&(n=""),t===void 0&&(t={});var r;if(n instanceof e)return n;typeof n=="number"&&(n=I0(n)),this.originalInput=n;var a=L0(n);this.originalInput=n,this.r=a.r,this.g=a.g,this.b=a.b,this.a=a.a,this.roundA=Math.round(100*this.a)/100,this.format=(r=t.format)!==null&&r!==void 0?r:a.format,this.gradientType=t.gradientType,this.r<1&&(this.r=Math.round(this.r)),this.g<1&&(this.g=Math.round(this.g)),this.b<1&&(this.b=Math.round(this.b)),this.isValid=a.ok}return e.prototype.isDark=function(){return this.getBrightness()<128},e.prototype.isLight=function(){return!this.isDark()},e.prototype.getBrightness=function(){var n=this.toRgb();return(n.r*299+n.g*587+n.b*114)/1e3},e.prototype.getLuminance=function(){var n=this.toRgb(),t,r,a,s=n.r/255,l=n.g/255,c=n.b/255;return s<=.03928?t=s/12.92:t=Math.pow((s+.055)/1.055,2.4),l<=.03928?r=l/12.92:r=Math.pow((l+.055)/1.055,2.4),c<=.03928?a=c/12.92:a=Math.pow((c+.055)/1.055,2.4),.2126*t+.7152*r+.0722*a},e.prototype.getAlpha=function(){return this.a},e.prototype.setAlpha=function(n){return this.a=Qs(n),this.roundA=Math.round(100*this.a)/100,this},e.prototype.isMonochrome=function(){var n=this.toHsl().s;return n===0},e.prototype.toHsv=function(){var n=ml(this.r,this.g,this.b);return{h:n.h*360,s:n.s,v:n.v,a:this.a}},e.prototype.toHsvString=function(){var n=ml(this.r,this.g,this.b),t=Math.round(n.h*360),r=Math.round(n.s*100),a=Math.round(n.v*100);return this.a===1?"hsv(".concat(t,", ").concat(r,"%, ").concat(a,"%)"):"hsva(".concat(t,", ").concat(r,"%, ").concat(a,"%, ").concat(this.roundA,")")},e.prototype.toHsl=function(){var n=Al(this.r,this.g,this.b);return{h:n.h*360,s:n.s,l:n.l,a:this.a}},e.prototype.toHslString=function(){var n=Al(this.r,this.g,this.b),t=Math.round(n.h*360),r=Math.round(n.s*100),a=Math.round(n.l*100);return this.a===1?"hsl(".concat(t,", ").concat(r,"%, ").concat(a,"%)"):"hsla(".concat(t,", ").concat(r,"%, ").concat(a,"%, ").concat(this.roundA,")")},e.prototype.toHex=function(n){return n===void 0&&(n=!1),bl(this.r,this.g,this.b,n)},e.prototype.toHexString=function(n){return n===void 0&&(n=!1),"#"+this.toHex(n)},e.prototype.toHex8=function(n){return n===void 0&&(n=!1),O0(this.r,this.g,this.b,this.a,n)},e.prototype.toHex8String=function(n){return n===void 0&&(n=!1),"#"+this.toHex8(n)},e.prototype.toHexShortString=function(n){return n===void 0&&(n=!1),this.a===1?this.toHexString(n):this.toHex8String(n)},e.prototype.toRgb=function(){return{r:Math.round(this.r),g:Math.round(this.g),b:Math.round(this.b),a:this.a}},e.prototype.toRgbString=function(){var n=Math.round(this.r),t=Math.round(this.g),r=Math.round(this.b);return this.a===1?"rgb(".concat(n,", ").concat(t,", ").concat(r,")"):"rgba(".concat(n,", ").concat(t,", ").concat(r,", ").concat(this.roundA,")")},e.prototype.toPercentageRgb=function(){var n=function(t){return"".concat(Math.round(Se(t,255)*100),"%")};return{r:n(this.r),g:n(this.g),b:n(this.b),a:this.a}},e.prototype.toPercentageRgbString=function(){var n=function(t){return Math.round(Se(t,255)*100)};return this.a===1?"rgb(".concat(n(this.r),"%, ").concat(n(this.g),"%, ").concat(n(this.b),"%)"):"rgba(".concat(n(this.r),"%, ").concat(n(this.g),"%, ").concat(n(this.b),"%, ").concat(this.roundA,")")},e.prototype.toName=function(){if(this.a===0)return"transparent";if(this.a<1)return!1;for(var n="#"+bl(this.r,this.g,this.b,!1),t=0,r=Object.entries(Qa);t<r.length;t++){var a=r[t],s=a[0],l=a[1];if(n===l)return s}return!1},e.prototype.toString=function(n){var t=!!n;n=n??this.format;var r=!1,a=this.a<1&&this.a>=0,s=!t&&a&&(n.startsWith("hex")||n==="name");return s?n==="name"&&this.a===0?this.toName():this.toRgbString():(n==="rgb"&&(r=this.toRgbString()),n==="prgb"&&(r=this.toPercentageRgbString()),(n==="hex"||n==="hex6")&&(r=this.toHexString()),n==="hex3"&&(r=this.toHexString(!0)),n==="hex4"&&(r=this.toHex8String(!0)),n==="hex8"&&(r=this.toHex8String()),n==="name"&&(r=this.toName()),n==="hsl"&&(r=this.toHslString()),n==="hsv"&&(r=this.toHsvString()),r||this.toHexString())},e.prototype.toNumber=function(){return(Math.round(this.r)<<16)+(Math.round(this.g)<<8)+Math.round(this.b)},e.prototype.clone=function(){return new e(this.toString())},e.prototype.lighten=function(n){n===void 0&&(n=10);var t=this.toHsl();return t.l+=n/100,t.l=Pr(t.l),new e(t)},e.prototype.brighten=function(n){n===void 0&&(n=10);var t=this.toRgb();return t.r=Math.max(0,Math.min(255,t.r-Math.round(255*-(n/100)))),t.g=Math.max(0,Math.min(255,t.g-Math.round(255*-(n/100)))),t.b=Math.max(0,Math.min(255,t.b-Math.round(255*-(n/100)))),new e(t)},e.prototype.darken=function(n){n===void 0&&(n=10);var t=this.toHsl();return t.l-=n/100,t.l=Pr(t.l),new e(t)},e.prototype.tint=function(n){return n===void 0&&(n=10),this.mix("white",n)},e.prototype.shade=function(n){return n===void 0&&(n=10),this.mix("black",n)},e.prototype.desaturate=function(n){n===void 0&&(n=10);var t=this.toHsl();return t.s-=n/100,t.s=Pr(t.s),new e(t)},e.prototype.saturate=function(n){n===void 0&&(n=10);var t=this.toHsl();return t.s+=n/100,t.s=Pr(t.s),new e(t)},e.prototype.greyscale=function(){return this.desaturate(100)},e.prototype.spin=function(n){var t=this.toHsl(),r=(t.h+n)%360;return t.h=r<0?360+r:r,new e(t)},e.prototype.mix=function(n,t){t===void 0&&(t=50);var r=this.toRgb(),a=new e(n).toRgb(),s=t/100,l={r:(a.r-r.r)*s+r.r,g:(a.g-r.g)*s+r.g,b:(a.b-r.b)*s+r.b,a:(a.a-r.a)*s+r.a};return new e(l)},e.prototype.analogous=function(n,t){n===void 0&&(n=6),t===void 0&&(t=30);var r=this.toHsl(),a=360/t,s=[this];for(r.h=(r.h-(a*n>>1)+720)%360;--n;)r.h=(r.h+a)%360,s.push(new e(r));return s},e.prototype.complement=function(){var n=this.toHsl();return n.h=(n.h+180)%360,new e(n)},e.prototype.monochromatic=function(n){n===void 0&&(n=6);for(var t=this.toHsv(),r=t.h,a=t.s,s=t.v,l=[],c=1/n;n--;)l.push(new e({h:r,s:a,v:s})),s=(s+c)%1;return l},e.prototype.splitcomplement=function(){var n=this.toHsl(),t=n.h;return[this,new e({h:(t+72)%360,s:n.s,l:n.l}),new e({h:(t+216)%360,s:n.s,l:n.l})]},e.prototype.onBackground=function(n){var t=this.toRgb(),r=new e(n).toRgb(),a=t.a+r.a*(1-t.a);return new e({r:(t.r*t.a+r.r*r.a*(1-t.a))/a,g:(t.g*t.a+r.g*r.a*(1-t.a))/a,b:(t.b*t.a+r.b*r.a*(1-t.a))/a,a})},e.prototype.triad=function(){return this.polyad(3)},e.prototype.tetrad=function(){return this.polyad(4)},e.prototype.polyad=function(n){for(var t=this.toHsl(),r=t.h,a=[this],s=360/n,l=1;l<n;l++)a.push(new e({h:(r+l*s)%360,s:t.s,l:t.l}));return a},e.prototype.equals=function(n){return this.toRgbString()===new e(n).toRgbString()},e}(),pn=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function cn(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Vs={exports:{}};(function(e,n){(function(t,r){e.exports=r()})(pn,function(){var t=1e3,r=6e4,a=36e5,s="millisecond",l="second",c="minute",f="hour",m="day",b="week",g="month",h="quarter",S="year",C="date",w="Invalid Date",E=/^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,k=/\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,B={name:"en",weekdays:"Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),months:"January_February_March_April_May_June_July_August_September_October_November_December".split("_"),ordinal:function(z){var j=["th","st","nd","rd"],D=z%100;return"["+z+(j[(D-20)%10]||j[D]||j[0])+"]"}},O=function(z,j,D){var N=String(z);return!N||N.length>=j?z:""+Array(j+1-N.length).join(D)+z},I={s:O,z:function(z){var j=-z.utcOffset(),D=Math.abs(j),N=Math.floor(D/60),q=D%60;return(j<=0?"+":"-")+O(N,2,"0")+":"+O(q,2,"0")},m:function z(j,D){if(j.date()<D.date())return-z(D,j);var N=12*(D.year()-j.year())+(D.month()-j.month()),q=j.clone().add(N,g),P=D-q<0,J=j.clone().add(N+(P?-1:1),g);return+(-(N+(D-q)/(P?q-J:J-q))||0)},a:function(z){return z<0?Math.ceil(z)||0:Math.floor(z)},p:function(z){return{M:g,y:S,w:b,d:m,D:C,h:f,m:c,s:l,ms:s,Q:h}[z]||String(z||"").toLowerCase().replace(/s$/,"")},u:function(z){return z===void 0}},_="en",F={};F[_]=B;var Y="$isDayjsObject",Z=function(z){return z instanceof ne||!(!z||!z[Y])},te=function z(j,D,N){var q;if(!j)return _;if(typeof j=="string"){var P=j.toLowerCase();F[P]&&(q=P),D&&(F[P]=D,q=P);var J=j.split("-");if(!q&&J.length>1)return z(J[0])}else{var G=j.name;F[G]=j,q=G}return!N&&q&&(_=q),q||!N&&_},H=function(z,j){if(Z(z))return z.clone();var D=typeof j=="object"?j:{};return D.date=z,D.args=arguments,new ne(D)},Q=I;Q.l=te,Q.i=Z,Q.w=function(z,j){return H(z,{locale:j.$L,utc:j.$u,x:j.$x,$offset:j.$offset})};var ne=function(){function z(D){this.$L=te(D.locale,null,!0),this.parse(D),this.$x=this.$x||D.x||{},this[Y]=!0}var j=z.prototype;return j.parse=function(D){this.$d=function(N){var q=N.date,P=N.utc;if(q===null)return new Date(NaN);if(Q.u(q))return new Date;if(q instanceof Date)return new Date(q);if(typeof q=="string"&&!/Z$/i.test(q)){var J=q.match(E);if(J){var G=J[2]-1||0,ae=(J[7]||"0").substring(0,3);return P?new Date(Date.UTC(J[1],G,J[3]||1,J[4]||0,J[5]||0,J[6]||0,ae)):new Date(J[1],G,J[3]||1,J[4]||0,J[5]||0,J[6]||0,ae)}}return new Date(q)}(D),this.init()},j.init=function(){var D=this.$d;this.$y=D.getFullYear(),this.$M=D.getMonth(),this.$D=D.getDate(),this.$W=D.getDay(),this.$H=D.getHours(),this.$m=D.getMinutes(),this.$s=D.getSeconds(),this.$ms=D.getMilliseconds()},j.$utils=function(){return Q},j.isValid=function(){return this.$d.toString()!==w},j.isSame=function(D,N){var q=H(D);return this.startOf(N)<=q&&q<=this.endOf(N)},j.isAfter=function(D,N){return H(D)<this.startOf(N)},j.isBefore=function(D,N){return this.endOf(N)<H(D)},j.$g=function(D,N,q){return Q.u(D)?this[N]:this.set(q,D)},j.unix=function(){return Math.floor(this.valueOf()/1e3)},j.valueOf=function(){return this.$d.getTime()},j.startOf=function(D,N){var q=this,P=!!Q.u(N)||N,J=Q.p(D),G=function(Ce,he){var ke=Q.w(q.$u?Date.UTC(q.$y,he,Ce):new Date(q.$y,he,Ce),q);return P?ke:ke.endOf(m)},ae=function(Ce,he){return Q.w(q.toDate()[Ce].apply(q.toDate("s"),(P?[0,0,0,0]:[23,59,59,999]).slice(he)),q)},le=this.$W,se=this.$M,de=this.$D,ye="set"+(this.$u?"UTC":"");switch(J){case S:return P?G(1,0):G(31,11);case g:return P?G(1,se):G(0,se+1);case b:var be=this.$locale().weekStart||0,Ae=(le<be?le+7:le)-be;return G(P?de-Ae:de+(6-Ae),se);case m:case C:return ae(ye+"Hours",0);case f:return ae(ye+"Minutes",1);case c:return ae(ye+"Seconds",2);case l:return ae(ye+"Milliseconds",3);default:return this.clone()}},j.endOf=function(D){return this.startOf(D,!1)},j.$set=function(D,N){var q,P=Q.p(D),J="set"+(this.$u?"UTC":""),G=(q={},q[m]=J+"Date",q[C]=J+"Date",q[g]=J+"Month",q[S]=J+"FullYear",q[f]=J+"Hours",q[c]=J+"Minutes",q[l]=J+"Seconds",q[s]=J+"Milliseconds",q)[P],ae=P===m?this.$D+(N-this.$W):N;if(P===g||P===S){var le=this.clone().set(C,1);le.$d[G](ae),le.init(),this.$d=le.set(C,Math.min(this.$D,le.daysInMonth())).$d}else G&&this.$d[G](ae);return this.init(),this},j.set=function(D,N){return this.clone().$set(D,N)},j.get=function(D){return this[Q.p(D)]()},j.add=function(D,N){var q,P=this;D=Number(D);var J=Q.p(N),G=function(se){var de=H(P);return Q.w(de.date(de.date()+Math.round(se*D)),P)};if(J===g)return this.set(g,this.$M+D);if(J===S)return this.set(S,this.$y+D);if(J===m)return G(1);if(J===b)return G(7);var ae=(q={},q[c]=r,q[f]=a,q[l]=t,q)[J]||1,le=this.$d.getTime()+D*ae;return Q.w(le,this)},j.subtract=function(D,N){return this.add(-1*D,N)},j.format=function(D){var N=this,q=this.$locale();if(!this.isValid())return q.invalidDate||w;var P=D||"YYYY-MM-DDTHH:mm:ssZ",J=Q.z(this),G=this.$H,ae=this.$m,le=this.$M,se=q.weekdays,de=q.months,ye=q.meridiem,be=function(he,ke,ve,Ie){return he&&(he[ke]||he(N,P))||ve[ke].slice(0,Ie)},Ae=function(he){return Q.s(G%12||12,he,"0")},Ce=ye||function(he,ke,ve){var Ie=he<12?"AM":"PM";return ve?Ie.toLowerCase():Ie};return P.replace(k,function(he,ke){return ke||function(ve){switch(ve){case"YY":return String(N.$y).slice(-2);case"YYYY":return Q.s(N.$y,4,"0");case"M":return le+1;case"MM":return Q.s(le+1,2,"0");case"MMM":return be(q.monthsShort,le,de,3);case"MMMM":return be(de,le);case"D":return N.$D;case"DD":return Q.s(N.$D,2,"0");case"d":return String(N.$W);case"dd":return be(q.weekdaysMin,N.$W,se,2);case"ddd":return be(q.weekdaysShort,N.$W,se,3);case"dddd":return se[N.$W];case"H":return String(G);case"HH":return Q.s(G,2,"0");case"h":return Ae(1);case"hh":return Ae(2);case"a":return Ce(G,ae,!0);case"A":return Ce(G,ae,!1);case"m":return String(ae);case"mm":return Q.s(ae,2,"0");case"s":return String(N.$s);case"ss":return Q.s(N.$s,2,"0");case"SSS":return Q.s(N.$ms,3,"0");case"Z":return J}return null}(he)||J.replace(":","")})},j.utcOffset=function(){return 15*-Math.round(this.$d.getTimezoneOffset()/15)},j.diff=function(D,N,q){var P,J=this,G=Q.p(N),ae=H(D),le=(ae.utcOffset()-this.utcOffset())*r,se=this-ae,de=function(){return Q.m(J,ae)};switch(G){case S:P=de()/12;break;case g:P=de();break;case h:P=de()/3;break;case b:P=(se-le)/6048e5;break;case m:P=(se-le)/864e5;break;case f:P=se/a;break;case c:P=se/r;break;case l:P=se/t;break;default:P=se}return q?P:Q.a(P)},j.daysInMonth=function(){return this.endOf(g).$D},j.$locale=function(){return F[this.$L]},j.locale=function(D,N){if(!D)return this.$L;var q=this.clone(),P=te(D,N,!0);return P&&(q.$L=P),q},j.clone=function(){return Q.w(this.$d,this)},j.toDate=function(){return new Date(this.valueOf())},j.toJSON=function(){return this.isValid()?this.toISOString():null},j.toISOString=function(){return this.$d.toISOString()},j.toString=function(){return this.$d.toUTCString()},z}(),ee=ne.prototype;return H.prototype=ee,[["$ms",s],["$s",l],["$m",c],["$H",f],["$W",m],["$M",g],["$y",S],["$D",C]].forEach(function(z){ee[z[1]]=function(j){return this.$g(j,z[0],z[1])}}),H.extend=function(z,j){return z.$i||(z(j,ne,H),z.$i=!0),H},H.locale=te,H.isDayjs=Z,H.unix=function(z){return H(1e3*z)},H.en=F[_],H.Ls=F,H.p={},H})})(Vs);var M0=Vs.exports;const y1=cn(M0);var Zs={exports:{}};(function(e,n){(function(t,r){e.exports=r()})(pn,function(){return function(t,r,a){var s=r.prototype,l=function(g){return g&&(g.indexOf?g:g.s)},c=function(g,h,S,C,w){var E=g.name?g:g.$locale(),k=l(E[h]),B=l(E[S]),O=k||B.map(function(_){return _.slice(0,C)});if(!w)return O;var I=E.weekStart;return O.map(function(_,F){return O[(F+(I||0))%7]})},f=function(){return a.Ls[a.locale()]},m=function(g,h){return g.formats[h]||function(S){return S.replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g,function(C,w,E){return w||E.slice(1)})}(g.formats[h.toUpperCase()])},b=function(){var g=this;return{months:function(h){return h?h.format("MMMM"):c(g,"months")},monthsShort:function(h){return h?h.format("MMM"):c(g,"monthsShort","months",3)},firstDayOfWeek:function(){return g.$locale().weekStart||0},weekdays:function(h){return h?h.format("dddd"):c(g,"weekdays")},weekdaysMin:function(h){return h?h.format("dd"):c(g,"weekdaysMin","weekdays",2)},weekdaysShort:function(h){return h?h.format("ddd"):c(g,"weekdaysShort","weekdays",3)},longDateFormat:function(h){return m(g.$locale(),h)},meridiem:this.$locale().meridiem,ordinal:this.$locale().ordinal}};s.localeData=function(){return b.bind(this)()},a.localeData=function(){var g=f();return{firstDayOfWeek:function(){return g.weekStart||0},weekdays:function(){return a.weekdays()},weekdaysShort:function(){return a.weekdaysShort()},weekdaysMin:function(){return a.weekdaysMin()},months:function(){return a.months()},monthsShort:function(){return a.monthsShort()},longDateFormat:function(h){return m(g,h)},meridiem:g.meridiem,ordinal:g.ordinal}},a.months=function(){return c(f(),"months")},a.monthsShort=function(){return c(f(),"monthsShort","months",3)},a.weekdays=function(g){return c(f(),"weekdays",null,null,g)},a.weekdaysShort=function(g){return c(f(),"weekdaysShort","weekdays",3,g)},a.weekdaysMin=function(g){return c(f(),"weekdaysMin","weekdays",2,g)}}})})(Zs);var _0=Zs.exports;const h1=cn(_0);var Xs={exports:{}};(function(e,n){(function(t,r){e.exports=r()})(pn,function(){var t={LTS:"h:mm:ss A",LT:"h:mm A",L:"MM/DD/YYYY",LL:"MMMM D, YYYY",LLL:"MMMM D, YYYY h:mm A",LLLL:"dddd, MMMM D, YYYY h:mm A"},r=/(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|Q|YYYY|YY?|ww?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g,a=/\d/,s=/\d\d/,l=/\d\d?/,c=/\d*[^-_:/,()\s\d]+/,f={},m=function(E){return(E=+E)+(E>68?1900:2e3)},b=function(E){return function(k){this[E]=+k}},g=[/[+-]\d\d:?(\d\d)?|Z/,function(E){(this.zone||(this.zone={})).offset=function(k){if(!k||k==="Z")return 0;var B=k.match(/([+-]|\d\d)/g),O=60*B[1]+(+B[2]||0);return O===0?0:B[0]==="+"?-O:O}(E)}],h=function(E){var k=f[E];return k&&(k.indexOf?k:k.s.concat(k.f))},S=function(E,k){var B,O=f.meridiem;if(O){for(var I=1;I<=24;I+=1)if(E.indexOf(O(I,0,k))>-1){B=I>12;break}}else B=E===(k?"pm":"PM");return B},C={A:[c,function(E){this.afternoon=S(E,!1)}],a:[c,function(E){this.afternoon=S(E,!0)}],Q:[a,function(E){this.month=3*(E-1)+1}],S:[a,function(E){this.milliseconds=100*+E}],SS:[s,function(E){this.milliseconds=10*+E}],SSS:[/\d{3}/,function(E){this.milliseconds=+E}],s:[l,b("seconds")],ss:[l,b("seconds")],m:[l,b("minutes")],mm:[l,b("minutes")],H:[l,b("hours")],h:[l,b("hours")],HH:[l,b("hours")],hh:[l,b("hours")],D:[l,b("day")],DD:[s,b("day")],Do:[c,function(E){var k=f.ordinal,B=E.match(/\d+/);if(this.day=B[0],k)for(var O=1;O<=31;O+=1)k(O).replace(/\[|\]/g,"")===E&&(this.day=O)}],w:[l,b("week")],ww:[s,b("week")],M:[l,b("month")],MM:[s,b("month")],MMM:[c,function(E){var k=h("months"),B=(h("monthsShort")||k.map(function(O){return O.slice(0,3)})).indexOf(E)+1;if(B<1)throw new Error;this.month=B%12||B}],MMMM:[c,function(E){var k=h("months").indexOf(E)+1;if(k<1)throw new Error;this.month=k%12||k}],Y:[/[+-]?\d+/,b("year")],YY:[s,function(E){this.year=m(E)}],YYYY:[/\d{4}/,b("year")],Z:g,ZZ:g};function w(E){var k,B;k=E,B=f&&f.formats;for(var O=(E=k.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g,function(H,Q,ne){var ee=ne&&ne.toUpperCase();return Q||B[ne]||t[ne]||B[ee].replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g,function(z,j,D){return j||D.slice(1)})})).match(r),I=O.length,_=0;_<I;_+=1){var F=O[_],Y=C[F],Z=Y&&Y[0],te=Y&&Y[1];O[_]=te?{regex:Z,parser:te}:F.replace(/^\[|\]$/g,"")}return function(H){for(var Q={},ne=0,ee=0;ne<I;ne+=1){var z=O[ne];if(typeof z=="string")ee+=z.length;else{var j=z.regex,D=z.parser,N=H.slice(ee),q=j.exec(N)[0];D.call(Q,q),H=H.replace(q,"")}}return function(P){var J=P.afternoon;if(J!==void 0){var G=P.hours;J?G<12&&(P.hours+=12):G===12&&(P.hours=0),delete P.afternoon}}(Q),Q}}return function(E,k,B){B.p.customParseFormat=!0,E&&E.parseTwoDigitYear&&(m=E.parseTwoDigitYear);var O=k.prototype,I=O.parse;O.parse=function(_){var F=_.date,Y=_.utc,Z=_.args;this.$u=Y;var te=Z[1];if(typeof te=="string"){var H=Z[2]===!0,Q=Z[3]===!0,ne=H||Q,ee=Z[2];Q&&(ee=Z[2]),f=this.$locale(),!H&&ee&&(f=B.Ls[ee]),this.$d=function(N,q,P,J){try{if(["x","X"].indexOf(q)>-1)return new Date((q==="X"?1e3:1)*N);var G=w(q)(N),ae=G.year,le=G.month,se=G.day,de=G.hours,ye=G.minutes,be=G.seconds,Ae=G.milliseconds,Ce=G.zone,he=G.week,ke=new Date,ve=se||(ae||le?1:ke.getDate()),Ie=ae||ke.getFullYear(),Ge=0;ae&&!le||(Ge=le>0?le-1:ke.getMonth());var Ue,bn=de||0,gn=ye||0,Bn=be||0,On=Ae||0;return Ce?new Date(Date.UTC(Ie,Ge,ve,bn,gn,Bn,On+60*Ce.offset*1e3)):P?new Date(Date.UTC(Ie,Ge,ve,bn,gn,Bn,On)):(Ue=new Date(Ie,Ge,ve,bn,gn,Bn,On),he&&(Ue=J(Ue).week(he).toDate()),Ue)}catch{return new Date("")}}(F,te,Y,B),this.init(),ee&&ee!==!0&&(this.$L=this.locale(ee).$L),ne&&F!=this.format(te)&&(this.$d=new Date("")),f={}}else if(te instanceof Array)for(var z=te.length,j=1;j<=z;j+=1){Z[1]=te[j-1];var D=B.apply(this,Z);if(D.isValid()){this.$d=D.$d,this.$L=D.$L,this.init();break}j===z&&(this.$d=new Date(""))}else I.call(this,_)}}})})(Xs);var q0=Xs.exports;const A1=cn(q0);var Js={exports:{}};(function(e,n){(function(t,r){e.exports=r()})(pn,function(){return function(t,r){var a=r.prototype,s=a.format;a.format=function(l){var c=this,f=this.$locale();if(!this.isValid())return s.bind(this)(l);var m=this.$utils(),b=(l||"YYYY-MM-DDTHH:mm:ssZ").replace(/\[([^\]]+)]|Q|wo|ww|w|WW|W|zzz|z|gggg|GGGG|Do|X|x|k{1,2}|S/g,function(g){switch(g){case"Q":return Math.ceil((c.$M+1)/3);case"Do":return f.ordinal(c.$D);case"gggg":return c.weekYear();case"GGGG":return c.isoWeekYear();case"wo":return f.ordinal(c.week(),"W");case"w":case"ww":return m.s(c.week(),g==="w"?1:2,"0");case"W":case"WW":return m.s(c.isoWeek(),g==="W"?1:2,"0");case"k":case"kk":return m.s(String(c.$H===0?24:c.$H),g==="k"?1:2,"0");case"X":return Math.floor(c.$d.getTime()/1e3);case"x":return c.$d.getTime();case"z":return"["+c.offsetName()+"]";case"zzz":return"["+c.offsetName("long")+"]";default:return g}});return s.bind(this)(b)}}})})(Js);var F0=Js.exports;const m1=cn(F0);var Gs={exports:{}};(function(e,n){(function(t,r){e.exports=r()})(pn,function(){var t="week",r="year";return function(a,s,l){var c=s.prototype;c.week=function(f){if(f===void 0&&(f=null),f!==null)return this.add(7*(f-this.week()),"day");var m=this.$locale().yearStart||1;if(this.month()===11&&this.date()>25){var b=l(this).startOf(r).add(1,r).date(m),g=l(this).endOf(t);if(b.isBefore(g))return 1}var h=l(this).startOf(r).date(m).startOf(t).subtract(1,"millisecond"),S=this.diff(h,t,!0);return S<0?l(this).startOf("week").week():Math.ceil(S)},c.weeks=function(f){return f===void 0&&(f=null),this.week(f)}}})})(Gs);var j0=Gs.exports;const b1=cn(j0);var ed={exports:{}};(function(e,n){(function(t,r){e.exports=r()})(pn,function(){return function(t,r){r.prototype.weekYear=function(){var a=this.month(),s=this.week(),l=this.year();return s===1&&a===11?l+1:a===0&&s>=52?l-1:l}}})})(ed);var z0=ed.exports;const g1=cn(z0);var nd={exports:{}};(function(e,n){(function(t,r){e.exports=r()})(pn,function(){return function(t,r,a){r.prototype.dayOfYear=function(s){var l=Math.round((a(this).startOf("day")-a(this).startOf("year"))/864e5)+1;return s==null?l:this.add(s-l,"day")}}})})(nd);var N0=nd.exports;const v1=cn(N0);var td={exports:{}};(function(e,n){(function(t,r){e.exports=r()})(pn,function(){return function(t,r){r.prototype.isSameOrAfter=function(a,s){return this.isSame(a,s)||this.isAfter(a,s)}}})})(td);var $0=td.exports;const x1=cn($0);var rd={exports:{}};(function(e,n){(function(t,r){e.exports=r()})(pn,function(){return function(t,r){r.prototype.isSameOrBefore=function(a,s){return this.isSame(a,s)||this.isBefore(a,s)}}})})(rd);var U0=rd.exports;const w1=cn(U0);function Rn(){return Rn=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},Rn.apply(this,arguments)}function H0(e,n){e.prototype=Object.create(n.prototype),e.prototype.constructor=e,ir(e,n)}function Va(e){return Va=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},Va(e)}function ir(e,n){return ir=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(r,a){return r.__proto__=a,r},ir(e,n)}function Y0(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch{return!1}}function jr(e,n,t){return Y0()?jr=Reflect.construct.bind():jr=function(a,s,l){var c=[null];c.push.apply(c,s);var f=Function.bind.apply(a,c),m=new f;return l&&ir(m,l.prototype),m},jr.apply(null,arguments)}function W0(e){return Function.toString.call(e).indexOf("[native code]")!==-1}function Za(e){var n=typeof Map=="function"?new Map:void 0;return Za=function(r){if(r===null||!W0(r))return r;if(typeof r!="function")throw new TypeError("Super expression must either be null or a function");if(typeof n<"u"){if(n.has(r))return n.get(r);n.set(r,a)}function a(){return jr(r,arguments,Va(this).constructor)}return a.prototype=Object.create(r.prototype,{constructor:{value:a,enumerable:!1,writable:!0,configurable:!0}}),ir(a,r)},Za(e)}var K0=/%[sdj%]/g,Q0=function(){};function Xa(e){if(!e||!e.length)return null;var n={};return e.forEach(function(t){var r=t.field;n[r]=n[r]||[],n[r].push(t)}),n}function qe(e){for(var n=arguments.length,t=new Array(n>1?n-1:0),r=1;r<n;r++)t[r-1]=arguments[r];var a=0,s=t.length;if(typeof e=="function")return e.apply(null,t);if(typeof e=="string"){var l=e.replace(K0,function(c){if(c==="%%")return"%";if(a>=s)return c;switch(c){case"%s":return String(t[a++]);case"%d":return Number(t[a++]);case"%j":try{return JSON.stringify(t[a++])}catch{return"[Circular]"}break;default:return c}});return l}return e}function V0(e){return e==="string"||e==="url"||e==="hex"||e==="email"||e==="date"||e==="pattern"}function Ee(e,n){return!!(e==null||n==="array"&&Array.isArray(e)&&!e.length||V0(n)&&typeof e=="string"&&!e)}function Z0(e,n,t){var r=[],a=0,s=e.length;function l(c){r.push.apply(r,c||[]),a++,a===s&&t(r)}e.forEach(function(c){n(c,l)})}function vl(e,n,t){var r=0,a=e.length;function s(l){if(l&&l.length){t(l);return}var c=r;r=r+1,c<a?n(e[c],s):t([])}s([])}function X0(e){var n=[];return Object.keys(e).forEach(function(t){n.push.apply(n,e[t]||[])}),n}var xl=function(e){H0(n,e);function n(t,r){var a;return a=e.call(this,"Async Validation Error")||this,a.errors=t,a.fields=r,a}return n}(Za(Error));function J0(e,n,t,r,a){if(n.first){var s=new Promise(function(h,S){var C=function(k){return r(k),k.length?S(new xl(k,Xa(k))):h(a)},w=X0(e);vl(w,t,C)});return s.catch(function(h){return h}),s}var l=n.firstFields===!0?Object.keys(e):n.firstFields||[],c=Object.keys(e),f=c.length,m=0,b=[],g=new Promise(function(h,S){var C=function(E){if(b.push.apply(b,E),m++,m===f)return r(b),b.length?S(new xl(b,Xa(b))):h(a)};c.length||(r(b),h(a)),c.forEach(function(w){var E=e[w];l.indexOf(w)!==-1?vl(E,t,C):Z0(E,t,C)})});return g.catch(function(h){return h}),g}function G0(e){return!!(e&&e.message!==void 0)}function eb(e,n){for(var t=e,r=0;r<n.length;r++){if(t==null)return t;t=t[n[r]]}return t}function wl(e,n){return function(t){var r;return e.fullFields?r=eb(n,e.fullFields):r=n[t.field||e.fullField],G0(t)?(t.field=t.field||e.fullField,t.fieldValue=r,t):{message:typeof t=="function"?t():t,fieldValue:r,field:t.field||e.fullField}}}function El(e,n){if(n){for(var t in n)if(n.hasOwnProperty(t)){var r=n[t];typeof r=="object"&&typeof e[t]=="object"?e[t]=Rn({},e[t],r):e[t]=r}}return e}var ad=function(n,t,r,a,s,l){n.required&&(!r.hasOwnProperty(n.field)||Ee(t,l||n.type))&&a.push(qe(s.messages.required,n.fullField))},nb=function(n,t,r,a,s){(/^\s+$/.test(t)||t==="")&&a.push(qe(s.messages.whitespace,n.fullField))},Mr,tb=function(){if(Mr)return Mr;var e="[a-fA-F\\d:]",n=function(I){return I&&I.includeBoundaries?"(?:(?<=\\s|^)(?="+e+")|(?<="+e+")(?=\\s|$))":""},t="(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}",r="[a-fA-F\\d]{1,4}",a=(`
(?:
(?:`+r+":){7}(?:"+r+`|:)|                                    // 1:2:3:4:5:6:7::  1:2:3:4:5:6:7:8
(?:`+r+":){6}(?:"+t+"|:"+r+`|:)|                             // 1:2:3:4:5:6::    1:2:3:4:5:6::8   1:2:3:4:5:6::8  1:2:3:4:5:6::1.2.3.4
(?:`+r+":){5}(?::"+t+"|(?::"+r+`){1,2}|:)|                   // 1:2:3:4:5::      1:2:3:4:5::7:8   1:2:3:4:5::8    1:2:3:4:5::7:1.2.3.4
(?:`+r+":){4}(?:(?::"+r+"){0,1}:"+t+"|(?::"+r+`){1,3}|:)| // 1:2:3:4::        1:2:3:4::6:7:8   1:2:3:4::8      1:2:3:4::6:7:1.2.3.4
(?:`+r+":){3}(?:(?::"+r+"){0,2}:"+t+"|(?::"+r+`){1,4}|:)| // 1:2:3::          1:2:3::5:6:7:8   1:2:3::8        1:2:3::5:6:7:1.2.3.4
(?:`+r+":){2}(?:(?::"+r+"){0,3}:"+t+"|(?::"+r+`){1,5}|:)| // 1:2::            1:2::4:5:6:7:8   1:2::8          1:2::4:5:6:7:1.2.3.4
(?:`+r+":){1}(?:(?::"+r+"){0,4}:"+t+"|(?::"+r+`){1,6}|:)| // 1::              1::3:4:5:6:7:8   1::8            1::3:4:5:6:7:1.2.3.4
(?::(?:(?::`+r+"){0,5}:"+t+"|(?::"+r+`){1,7}|:))             // ::2:3:4:5:6:7:8  ::2:3:4:5:6:7:8  ::8             ::1.2.3.4
)(?:%[0-9a-zA-Z]{1,})?                                             // %eth0            %1
`).replace(/\s*\/\/.*$/gm,"").replace(/\n/g,"").trim(),s=new RegExp("(?:^"+t+"$)|(?:^"+a+"$)"),l=new RegExp("^"+t+"$"),c=new RegExp("^"+a+"$"),f=function(I){return I&&I.exact?s:new RegExp("(?:"+n(I)+t+n(I)+")|(?:"+n(I)+a+n(I)+")","g")};f.v4=function(O){return O&&O.exact?l:new RegExp(""+n(O)+t+n(O),"g")},f.v6=function(O){return O&&O.exact?c:new RegExp(""+n(O)+a+n(O),"g")};var m="(?:(?:[a-z]+:)?//)",b="(?:\\S+(?::\\S*)?@)?",g=f.v4().source,h=f.v6().source,S="(?:(?:[a-z\\u00a1-\\uffff0-9][-_]*)*[a-z\\u00a1-\\uffff0-9]+)",C="(?:\\.(?:[a-z\\u00a1-\\uffff0-9]-*)*[a-z\\u00a1-\\uffff0-9]+)*",w="(?:\\.(?:[a-z\\u00a1-\\uffff]{2,}))",E="(?::\\d{2,5})?",k='(?:[/?#][^\\s"]*)?',B="(?:"+m+"|www\\.)"+b+"(?:localhost|"+g+"|"+h+"|"+S+C+w+")"+E+k;return Mr=new RegExp("(?:^"+B+"$)","i"),Mr},Cl={email:/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+\.)+[a-zA-Z\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]{2,}))$/,hex:/^#?([a-f0-9]{6}|[a-f0-9]{3})$/i},Kt={integer:function(n){return Kt.number(n)&&parseInt(n,10)===n},float:function(n){return Kt.number(n)&&!Kt.integer(n)},array:function(n){return Array.isArray(n)},regexp:function(n){if(n instanceof RegExp)return!0;try{return!!new RegExp(n)}catch{return!1}},date:function(n){return typeof n.getTime=="function"&&typeof n.getMonth=="function"&&typeof n.getYear=="function"&&!isNaN(n.getTime())},number:function(n){return isNaN(n)?!1:typeof n=="number"},object:function(n){return typeof n=="object"&&!Kt.array(n)},method:function(n){return typeof n=="function"},email:function(n){return typeof n=="string"&&n.length<=320&&!!n.match(Cl.email)},url:function(n){return typeof n=="string"&&n.length<=2048&&!!n.match(tb())},hex:function(n){return typeof n=="string"&&!!n.match(Cl.hex)}},rb=function(n,t,r,a,s){if(n.required&&t===void 0){ad(n,t,r,a,s);return}var l=["integer","float","array","regexp","object","method","email","number","date","url","hex"],c=n.type;l.indexOf(c)>-1?Kt[c](t)||a.push(qe(s.messages.types[c],n.fullField,n.type)):c&&typeof t!==n.type&&a.push(qe(s.messages.types[c],n.fullField,n.type))},ab=function(n,t,r,a,s){var l=typeof n.len=="number",c=typeof n.min=="number",f=typeof n.max=="number",m=/[\uD800-\uDBFF][\uDC00-\uDFFF]/g,b=t,g=null,h=typeof t=="number",S=typeof t=="string",C=Array.isArray(t);if(h?g="number":S?g="string":C&&(g="array"),!g)return!1;C&&(b=t.length),S&&(b=t.replace(m,"_").length),l?b!==n.len&&a.push(qe(s.messages[g].len,n.fullField,n.len)):c&&!f&&b<n.min?a.push(qe(s.messages[g].min,n.fullField,n.min)):f&&!c&&b>n.max?a.push(qe(s.messages[g].max,n.fullField,n.max)):c&&f&&(b<n.min||b>n.max)&&a.push(qe(s.messages[g].range,n.fullField,n.min,n.max))},Jn="enum",ob=function(n,t,r,a,s){n[Jn]=Array.isArray(n[Jn])?n[Jn]:[],n[Jn].indexOf(t)===-1&&a.push(qe(s.messages[Jn],n.fullField,n[Jn].join(", ")))},ib=function(n,t,r,a,s){if(n.pattern){if(n.pattern instanceof RegExp)n.pattern.lastIndex=0,n.pattern.test(t)||a.push(qe(s.messages.pattern.mismatch,n.fullField,t,n.pattern));else if(typeof n.pattern=="string"){var l=new RegExp(n.pattern);l.test(t)||a.push(qe(s.messages.pattern.mismatch,n.fullField,t,n.pattern))}}},ie={required:ad,whitespace:nb,type:rb,range:ab,enum:ob,pattern:ib},lb=function(n,t,r,a,s){var l=[],c=n.required||!n.required&&a.hasOwnProperty(n.field);if(c){if(Ee(t,"string")&&!n.required)return r();ie.required(n,t,a,l,s,"string"),Ee(t,"string")||(ie.type(n,t,a,l,s),ie.range(n,t,a,l,s),ie.pattern(n,t,a,l,s),n.whitespace===!0&&ie.whitespace(n,t,a,l,s))}r(l)},sb=function(n,t,r,a,s){var l=[],c=n.required||!n.required&&a.hasOwnProperty(n.field);if(c){if(Ee(t)&&!n.required)return r();ie.required(n,t,a,l,s),t!==void 0&&ie.type(n,t,a,l,s)}r(l)},db=function(n,t,r,a,s){var l=[],c=n.required||!n.required&&a.hasOwnProperty(n.field);if(c){if(t===""&&(t=void 0),Ee(t)&&!n.required)return r();ie.required(n,t,a,l,s),t!==void 0&&(ie.type(n,t,a,l,s),ie.range(n,t,a,l,s))}r(l)},pb=function(n,t,r,a,s){var l=[],c=n.required||!n.required&&a.hasOwnProperty(n.field);if(c){if(Ee(t)&&!n.required)return r();ie.required(n,t,a,l,s),t!==void 0&&ie.type(n,t,a,l,s)}r(l)},cb=function(n,t,r,a,s){var l=[],c=n.required||!n.required&&a.hasOwnProperty(n.field);if(c){if(Ee(t)&&!n.required)return r();ie.required(n,t,a,l,s),Ee(t)||ie.type(n,t,a,l,s)}r(l)},ub=function(n,t,r,a,s){var l=[],c=n.required||!n.required&&a.hasOwnProperty(n.field);if(c){if(Ee(t)&&!n.required)return r();ie.required(n,t,a,l,s),t!==void 0&&(ie.type(n,t,a,l,s),ie.range(n,t,a,l,s))}r(l)},fb=function(n,t,r,a,s){var l=[],c=n.required||!n.required&&a.hasOwnProperty(n.field);if(c){if(Ee(t)&&!n.required)return r();ie.required(n,t,a,l,s),t!==void 0&&(ie.type(n,t,a,l,s),ie.range(n,t,a,l,s))}r(l)},yb=function(n,t,r,a,s){var l=[],c=n.required||!n.required&&a.hasOwnProperty(n.field);if(c){if(t==null&&!n.required)return r();ie.required(n,t,a,l,s,"array"),t!=null&&(ie.type(n,t,a,l,s),ie.range(n,t,a,l,s))}r(l)},hb=function(n,t,r,a,s){var l=[],c=n.required||!n.required&&a.hasOwnProperty(n.field);if(c){if(Ee(t)&&!n.required)return r();ie.required(n,t,a,l,s),t!==void 0&&ie.type(n,t,a,l,s)}r(l)},Ab="enum",mb=function(n,t,r,a,s){var l=[],c=n.required||!n.required&&a.hasOwnProperty(n.field);if(c){if(Ee(t)&&!n.required)return r();ie.required(n,t,a,l,s),t!==void 0&&ie[Ab](n,t,a,l,s)}r(l)},bb=function(n,t,r,a,s){var l=[],c=n.required||!n.required&&a.hasOwnProperty(n.field);if(c){if(Ee(t,"string")&&!n.required)return r();ie.required(n,t,a,l,s),Ee(t,"string")||ie.pattern(n,t,a,l,s)}r(l)},gb=function(n,t,r,a,s){var l=[],c=n.required||!n.required&&a.hasOwnProperty(n.field);if(c){if(Ee(t,"date")&&!n.required)return r();if(ie.required(n,t,a,l,s),!Ee(t,"date")){var f;t instanceof Date?f=t:f=new Date(t),ie.type(n,f,a,l,s),f&&ie.range(n,f.getTime(),a,l,s)}}r(l)},vb=function(n,t,r,a,s){var l=[],c=Array.isArray(t)?"array":typeof t;ie.required(n,t,a,l,s,c),r(l)},_a=function(n,t,r,a,s){var l=n.type,c=[],f=n.required||!n.required&&a.hasOwnProperty(n.field);if(f){if(Ee(t,l)&&!n.required)return r();ie.required(n,t,a,c,s,l),Ee(t,l)||ie.type(n,t,a,c,s)}r(c)},xb=function(n,t,r,a,s){var l=[],c=n.required||!n.required&&a.hasOwnProperty(n.field);if(c){if(Ee(t)&&!n.required)return r();ie.required(n,t,a,l,s)}r(l)},Jt={string:lb,method:sb,number:db,boolean:pb,regexp:cb,integer:ub,float:fb,array:yb,object:hb,enum:mb,pattern:bb,date:gb,url:_a,hex:_a,email:_a,required:vb,any:xb};function Ja(){return{default:"Validation error on field %s",required:"%s is required",enum:"%s must be one of %s",whitespace:"%s cannot be empty",date:{format:"%s date %s is invalid for format %s",parse:"%s date could not be parsed, %s is invalid ",invalid:"%s date %s is invalid"},types:{string:"%s is not a %s",method:"%s is not a %s (function)",array:"%s is not an %s",object:"%s is not an %s",number:"%s is not a %s",date:"%s is not a %s",boolean:"%s is not a %s",integer:"%s is not an %s",float:"%s is not a %s",regexp:"%s is not a valid %s",email:"%s is not a valid %s",url:"%s is not a valid %s",hex:"%s is not a valid %s"},string:{len:"%s must be exactly %s characters",min:"%s must be at least %s characters",max:"%s cannot be longer than %s characters",range:"%s must be between %s and %s characters"},number:{len:"%s must equal %s",min:"%s cannot be less than %s",max:"%s cannot be greater than %s",range:"%s must be between %s and %s"},array:{len:"%s must be exactly %s in length",min:"%s cannot be less than %s in length",max:"%s cannot be greater than %s in length",range:"%s must be between %s and %s in length"},pattern:{mismatch:"%s value %s does not match pattern %s"},clone:function(){var n=JSON.parse(JSON.stringify(this));return n.clone=this.clone,n}}}var Ga=Ja(),ia=function(){function e(t){this.rules=null,this._messages=Ga,this.define(t)}var n=e.prototype;return n.define=function(r){var a=this;if(!r)throw new Error("Cannot configure a schema with no rules");if(typeof r!="object"||Array.isArray(r))throw new Error("Rules must be an object");this.rules={},Object.keys(r).forEach(function(s){var l=r[s];a.rules[s]=Array.isArray(l)?l:[l]})},n.messages=function(r){return r&&(this._messages=El(Ja(),r)),this._messages},n.validate=function(r,a,s){var l=this;a===void 0&&(a={}),s===void 0&&(s=function(){});var c=r,f=a,m=s;if(typeof f=="function"&&(m=f,f={}),!this.rules||Object.keys(this.rules).length===0)return m&&m(null,c),Promise.resolve(c);function b(w){var E=[],k={};function B(I){if(Array.isArray(I)){var _;E=(_=E).concat.apply(_,I)}else E.push(I)}for(var O=0;O<w.length;O++)B(w[O]);E.length?(k=Xa(E),m(E,k)):m(null,c)}if(f.messages){var g=this.messages();g===Ga&&(g=Ja()),El(g,f.messages),f.messages=g}else f.messages=this.messages();var h={},S=f.keys||Object.keys(this.rules);S.forEach(function(w){var E=l.rules[w],k=c[w];E.forEach(function(B){var O=B;typeof O.transform=="function"&&(c===r&&(c=Rn({},c)),k=c[w]=O.transform(k)),typeof O=="function"?O={validator:O}:O=Rn({},O),O.validator=l.getValidationMethod(O),O.validator&&(O.field=w,O.fullField=O.fullField||w,O.type=l.getType(O),h[w]=h[w]||[],h[w].push({rule:O,value:k,source:c,field:w}))})});var C={};return J0(h,f,function(w,E){var k=w.rule,B=(k.type==="object"||k.type==="array")&&(typeof k.fields=="object"||typeof k.defaultField=="object");B=B&&(k.required||!k.required&&w.value),k.field=w.field;function O(F,Y){return Rn({},Y,{fullField:k.fullField+"."+F,fullFields:k.fullFields?[].concat(k.fullFields,[F]):[F]})}function I(F){F===void 0&&(F=[]);var Y=Array.isArray(F)?F:[F];!f.suppressWarning&&Y.length&&e.warning("async-validator:",Y),Y.length&&k.message!==void 0&&(Y=[].concat(k.message));var Z=Y.map(wl(k,c));if(f.first&&Z.length)return C[k.field]=1,E(Z);if(!B)E(Z);else{if(k.required&&!w.value)return k.message!==void 0?Z=[].concat(k.message).map(wl(k,c)):f.error&&(Z=[f.error(k,qe(f.messages.required,k.field))]),E(Z);var te={};k.defaultField&&Object.keys(w.value).map(function(ne){te[ne]=k.defaultField}),te=Rn({},te,w.rule.fields);var H={};Object.keys(te).forEach(function(ne){var ee=te[ne],z=Array.isArray(ee)?ee:[ee];H[ne]=z.map(O.bind(null,ne))});var Q=new e(H);Q.messages(f.messages),w.rule.options&&(w.rule.options.messages=f.messages,w.rule.options.error=f.error),Q.validate(w.value,w.rule.options||f,function(ne){var ee=[];Z&&Z.length&&ee.push.apply(ee,Z),ne&&ne.length&&ee.push.apply(ee,ne),E(ee.length?ee:null)})}}var _;if(k.asyncValidator)_=k.asyncValidator(k,w.value,I,w.source,f);else if(k.validator){try{_=k.validator(k,w.value,I,w.source,f)}catch(F){console.error==null||console.error(F),f.suppressValidatorError||setTimeout(function(){throw F},0),I(F.message)}_===!0?I():_===!1?I(typeof k.message=="function"?k.message(k.fullField||k.field):k.message||(k.fullField||k.field)+" fails"):_ instanceof Array?I(_):_ instanceof Error&&I(_.message)}_&&_.then&&_.then(function(){return I()},function(F){return I(F)})},function(w){b(w)},c)},n.getType=function(r){if(r.type===void 0&&r.pattern instanceof RegExp&&(r.type="pattern"),typeof r.validator!="function"&&r.type&&!Jt.hasOwnProperty(r.type))throw new Error(qe("Unknown rule type %s",r.type));return r.type||"string"},n.getValidationMethod=function(r){if(typeof r.validator=="function")return r.validator;var a=Object.keys(r),s=a.indexOf("message");return s!==-1&&a.splice(s,1),a.length===1&&a[0]==="required"?Jt.required:Jt[this.getType(r)]||void 0},e}();ia.register=function(n,t){if(typeof t!="function")throw new Error("Cannot register a validator by type, validator is not a function");Jt[n]=t};ia.warning=Q0;ia.messages=Ga;ia.validators=Jt;var kl=Number.isNaN||function(n){return typeof n=="number"&&n!==n};function wb(e,n){return!!(e===n||kl(e)&&kl(n))}function Eb(e,n){if(e.length!==n.length)return!1;for(var t=0;t<e.length;t++)if(!wb(e[t],n[t]))return!1;return!0}function E1(e,n){n===void 0&&(n=Eb);var t=null;function r(){for(var a=[],s=0;s<arguments.length;s++)a[s]=arguments[s];if(t&&t.lastThis===this&&n(a,t.lastArgs))return t.lastResult;var l=e.apply(this,a);return t={lastResult:l,lastArgs:a,lastThis:this},l}return r.clear=function(){t=null},r}var Sl=!1,In,eo,no,zr,Nr,od,$r,to,ro,ao,id,oo,io,ld,sd;function Le(){if(!Sl){Sl=!0;var e=navigator.userAgent,n=/(?:MSIE.(\d+\.\d+))|(?:(?:Firefox|GranParadiso|Iceweasel).(\d+\.\d+))|(?:Opera(?:.+Version.|.)(\d+\.\d+))|(?:AppleWebKit.(\d+(?:\.\d+)?))|(?:Trident\/\d+\.\d+.*rv:(\d+\.\d+))/.exec(e),t=/(Mac OS X)|(Windows)|(Linux)/.exec(e);if(oo=/\b(iPhone|iP[ao]d)/.exec(e),io=/\b(iP[ao]d)/.exec(e),ao=/Android/i.exec(e),ld=/FBAN\/\w+;/i.exec(e),sd=/Mobile/i.exec(e),id=!!/Win64/.exec(e),n){In=n[1]?parseFloat(n[1]):n[5]?parseFloat(n[5]):NaN,In&&document&&document.documentMode&&(In=document.documentMode);var r=/(?:Trident\/(\d+.\d+))/.exec(e);od=r?parseFloat(r[1])+4:In,eo=n[2]?parseFloat(n[2]):NaN,no=n[3]?parseFloat(n[3]):NaN,zr=n[4]?parseFloat(n[4]):NaN,zr?(n=/(?:Chrome\/(\d+\.\d+))/.exec(e),Nr=n&&n[1]?parseFloat(n[1]):NaN):Nr=NaN}else In=eo=no=Nr=zr=NaN;if(t){if(t[1]){var a=/(?:Mac OS X (\d+(?:[._]\d+)?))/.exec(e);$r=a?parseFloat(a[1].replace("_",".")):!0}else $r=!1;to=!!t[2],ro=!!t[3]}else $r=to=ro=!1}}var lo={ie:function(){return Le()||In},ieCompatibilityMode:function(){return Le()||od>In},ie64:function(){return lo.ie()&&id},firefox:function(){return Le()||eo},opera:function(){return Le()||no},webkit:function(){return Le()||zr},safari:function(){return lo.webkit()},chrome:function(){return Le()||Nr},windows:function(){return Le()||to},osx:function(){return Le()||$r},linux:function(){return Le()||ro},iphone:function(){return Le()||oo},mobile:function(){return Le()||oo||io||ao||sd},nativeApp:function(){return Le()||ld},android:function(){return Le()||ao},ipad:function(){return Le()||io}},Cb=lo,kb=!!(typeof window<"u"&&window.document&&window.document.createElement),Sb={canUseDOM:kb},dd=Sb,pd;dd.canUseDOM&&(pd=document.implementation&&document.implementation.hasFeature&&document.implementation.hasFeature("","")!==!0);function Bb(e,n){if(!dd.canUseDOM||n&&!("addEventListener"in document))return!1;var t="on"+e,r=t in document;if(!r){var a=document.createElement("div");a.setAttribute(t,"return;"),r=typeof a[t]=="function"}return!r&&pd&&e==="wheel"&&(r=document.implementation.hasFeature("Events.wheel","3.0")),r}var Ob=Bb,Bl=10,Ol=40,Tl=800;function cd(e){var n=0,t=0,r=0,a=0;return"detail"in e&&(t=e.detail),"wheelDelta"in e&&(t=-e.wheelDelta/120),"wheelDeltaY"in e&&(t=-e.wheelDeltaY/120),"wheelDeltaX"in e&&(n=-e.wheelDeltaX/120),"axis"in e&&e.axis===e.HORIZONTAL_AXIS&&(n=t,t=0),r=n*Bl,a=t*Bl,"deltaY"in e&&(a=e.deltaY),"deltaX"in e&&(r=e.deltaX),(r||a)&&e.deltaMode&&(e.deltaMode==1?(r*=Ol,a*=Ol):(r*=Tl,a*=Tl)),r&&!n&&(n=r<1?-1:1),a&&!t&&(t=a<1?-1:1),{spinX:n,spinY:t,pixelX:r,pixelY:a}}cd.getEventType=function(){return Cb.firefox()?"DOMMouseScroll":Ob("wheel")?"wheel":"mousewheel"};var C1=cd;/**
* Checks if an event is supported in the current execution environment.
*
* NOTE: This will not work correctly for non-generic events such as `change`,
* `reset`, `load`, `error`, and `select`.
*
* Borrows from Modernizr.
*
* @param {string} eventNameSuffix Event name, e.g. "click".
* @param {?boolean} capture Check if the capture phase is supported.
* @return {boolean} True if the event is supported.
* @internal
* @license Modernizr 3.0.0pre (Custom Build) | MIT
*/const st=Math.min,Mn=Math.max,Vr=Math.round,_r=Math.floor,on=e=>({x:e,y:e}),Tb={left:"right",right:"left",bottom:"top",top:"bottom"},Ib={start:"end",end:"start"};function so(e,n,t){return Mn(e,st(n,t))}function yr(e,n){return typeof e=="function"?e(n):e}function Fn(e){return e.split("-")[0]}function hr(e){return e.split("-")[1]}function ud(e){return e==="x"?"y":"x"}function zo(e){return e==="y"?"height":"width"}const Lb=new Set(["top","bottom"]);function Cn(e){return Lb.has(Fn(e))?"y":"x"}function No(e){return ud(Cn(e))}function Rb(e,n,t){t===void 0&&(t=!1);const r=hr(e),a=No(e),s=zo(a);let l=a==="x"?r===(t?"end":"start")?"right":"left":r==="start"?"bottom":"top";return n.reference[s]>n.floating[s]&&(l=Zr(l)),[l,Zr(l)]}function Pb(e){const n=Zr(e);return[po(e),n,po(n)]}function po(e){return e.replace(/start|end/g,n=>Ib[n])}const Il=["left","right"],Ll=["right","left"],Db=["top","bottom"],Mb=["bottom","top"];function _b(e,n,t){switch(e){case"top":case"bottom":return t?n?Ll:Il:n?Il:Ll;case"left":case"right":return n?Db:Mb;default:return[]}}function qb(e,n,t,r){const a=hr(e);let s=_b(Fn(e),t==="start",r);return a&&(s=s.map(l=>l+"-"+a),n&&(s=s.concat(s.map(po)))),s}function Zr(e){return e.replace(/left|right|bottom|top/g,n=>Tb[n])}function Fb(e){return{top:0,right:0,bottom:0,left:0,...e}}function fd(e){return typeof e!="number"?Fb(e):{top:e,right:e,bottom:e,left:e}}function Xr(e){const{x:n,y:t,width:r,height:a}=e;return{width:r,height:a,top:t,left:n,right:n+r,bottom:t+a,x:n,y:t}}function Rl(e,n,t){let{reference:r,floating:a}=e;const s=Cn(n),l=No(n),c=zo(l),f=Fn(n),m=s==="y",b=r.x+r.width/2-a.width/2,g=r.y+r.height/2-a.height/2,h=r[c]/2-a[c]/2;let S;switch(f){case"top":S={x:b,y:r.y-a.height};break;case"bottom":S={x:b,y:r.y+r.height};break;case"right":S={x:r.x+r.width,y:g};break;case"left":S={x:r.x-a.width,y:g};break;default:S={x:r.x,y:r.y}}switch(hr(n)){case"start":S[l]-=h*(t&&m?-1:1);break;case"end":S[l]+=h*(t&&m?-1:1);break}return S}const jb=async(e,n,t)=>{const{placement:r="bottom",strategy:a="absolute",middleware:s=[],platform:l}=t,c=s.filter(Boolean),f=await(l.isRTL==null?void 0:l.isRTL(n));let m=await l.getElementRects({reference:e,floating:n,strategy:a}),{x:b,y:g}=Rl(m,r,f),h=r,S={},C=0;for(let w=0;w<c.length;w++){const{name:E,fn:k}=c[w],{x:B,y:O,data:I,reset:_}=await k({x:b,y:g,initialPlacement:r,placement:h,strategy:a,middlewareData:S,rects:m,platform:l,elements:{reference:e,floating:n}});b=B??b,g=O??g,S={...S,[E]:{...S[E],...I}},_&&C<=50&&(C++,typeof _=="object"&&(_.placement&&(h=_.placement),_.rects&&(m=_.rects===!0?await l.getElementRects({reference:e,floating:n,strategy:a}):_.rects),{x:b,y:g}=Rl(m,h,f)),w=-1)}return{x:b,y:g,placement:h,strategy:a,middlewareData:S}};async function $o(e,n){var t;n===void 0&&(n={});const{x:r,y:a,platform:s,rects:l,elements:c,strategy:f}=e,{boundary:m="clippingAncestors",rootBoundary:b="viewport",elementContext:g="floating",altBoundary:h=!1,padding:S=0}=yr(n,e),C=fd(S),E=c[h?g==="floating"?"reference":"floating":g],k=Xr(await s.getClippingRect({element:(t=await(s.isElement==null?void 0:s.isElement(E)))==null||t?E:E.contextElement||await(s.getDocumentElement==null?void 0:s.getDocumentElement(c.floating)),boundary:m,rootBoundary:b,strategy:f})),B=g==="floating"?{x:r,y:a,width:l.floating.width,height:l.floating.height}:l.reference,O=await(s.getOffsetParent==null?void 0:s.getOffsetParent(c.floating)),I=await(s.isElement==null?void 0:s.isElement(O))?await(s.getScale==null?void 0:s.getScale(O))||{x:1,y:1}:{x:1,y:1},_=Xr(s.convertOffsetParentRelativeRectToViewportRelativeRect?await s.convertOffsetParentRelativeRectToViewportRelativeRect({elements:c,rect:B,offsetParent:O,strategy:f}):B);return{top:(k.top-_.top+C.top)/I.y,bottom:(_.bottom-k.bottom+C.bottom)/I.y,left:(k.left-_.left+C.left)/I.x,right:(_.right-k.right+C.right)/I.x}}const zb=e=>({name:"arrow",options:e,async fn(n){const{x:t,y:r,placement:a,rects:s,platform:l,elements:c,middlewareData:f}=n,{element:m,padding:b=0}=yr(e,n)||{};if(m==null)return{};const g=fd(b),h={x:t,y:r},S=No(a),C=zo(S),w=await l.getDimensions(m),E=S==="y",k=E?"top":"left",B=E?"bottom":"right",O=E?"clientHeight":"clientWidth",I=s.reference[C]+s.reference[S]-h[S]-s.floating[C],_=h[S]-s.reference[S],F=await(l.getOffsetParent==null?void 0:l.getOffsetParent(m));let Y=F?F[O]:0;(!Y||!await(l.isElement==null?void 0:l.isElement(F)))&&(Y=c.floating[O]||s.floating[C]);const Z=I/2-_/2,te=Y/2-w[C]/2-1,H=st(g[k],te),Q=st(g[B],te),ne=H,ee=Y-w[C]-Q,z=Y/2-w[C]/2+Z,j=so(ne,z,ee),D=!f.arrow&&hr(a)!=null&&z!==j&&s.reference[C]/2-(z<ne?H:Q)-w[C]/2<0,N=D?z<ne?z-ne:z-ee:0;return{[S]:h[S]+N,data:{[S]:j,centerOffset:z-j-N,...D&&{alignmentOffset:N}},reset:D}}}),Nb=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(n){var t,r;const{placement:a,middlewareData:s,rects:l,initialPlacement:c,platform:f,elements:m}=n,{mainAxis:b=!0,crossAxis:g=!0,fallbackPlacements:h,fallbackStrategy:S="bestFit",fallbackAxisSideDirection:C="none",flipAlignment:w=!0,...E}=yr(e,n);if((t=s.arrow)!=null&&t.alignmentOffset)return{};const k=Fn(a),B=Cn(c),O=Fn(c)===c,I=await(f.isRTL==null?void 0:f.isRTL(m.floating)),_=h||(O||!w?[Zr(c)]:Pb(c)),F=C!=="none";!h&&F&&_.push(...qb(c,w,C,I));const Y=[c,..._],Z=await $o(n,E),te=[];let H=((r=s.flip)==null?void 0:r.overflows)||[];if(b&&te.push(Z[k]),g){const z=Rb(a,l,I);te.push(Z[z[0]],Z[z[1]])}if(H=[...H,{placement:a,overflows:te}],!te.every(z=>z<=0)){var Q,ne;const z=(((Q=s.flip)==null?void 0:Q.index)||0)+1,j=Y[z];if(j&&(!(g==="alignment"?B!==Cn(j):!1)||H.every(q=>Cn(q.placement)===B?q.overflows[0]>0:!0)))return{data:{index:z,overflows:H},reset:{placement:j}};let D=(ne=H.filter(N=>N.overflows[0]<=0).sort((N,q)=>N.overflows[1]-q.overflows[1])[0])==null?void 0:ne.placement;if(!D)switch(S){case"bestFit":{var ee;const N=(ee=H.filter(q=>{if(F){const P=Cn(q.placement);return P===B||P==="y"}return!0}).map(q=>[q.placement,q.overflows.filter(P=>P>0).reduce((P,J)=>P+J,0)]).sort((q,P)=>q[1]-P[1])[0])==null?void 0:ee[0];N&&(D=N);break}case"initialPlacement":D=c;break}if(a!==D)return{reset:{placement:D}}}return{}}}},$b=new Set(["left","top"]);async function Ub(e,n){const{placement:t,platform:r,elements:a}=e,s=await(r.isRTL==null?void 0:r.isRTL(a.floating)),l=Fn(t),c=hr(t),f=Cn(t)==="y",m=$b.has(l)?-1:1,b=s&&f?-1:1,g=yr(n,e);let{mainAxis:h,crossAxis:S,alignmentAxis:C}=typeof g=="number"?{mainAxis:g,crossAxis:0,alignmentAxis:null}:{mainAxis:g.mainAxis||0,crossAxis:g.crossAxis||0,alignmentAxis:g.alignmentAxis};return c&&typeof C=="number"&&(S=c==="end"?C*-1:C),f?{x:S*b,y:h*m}:{x:h*m,y:S*b}}const Hb=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(n){var t,r;const{x:a,y:s,placement:l,middlewareData:c}=n,f=await Ub(n,e);return l===((t=c.offset)==null?void 0:t.placement)&&(r=c.arrow)!=null&&r.alignmentOffset?{}:{x:a+f.x,y:s+f.y,data:{...f,placement:l}}}}},Yb=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(n){const{x:t,y:r,placement:a}=n,{mainAxis:s=!0,crossAxis:l=!1,limiter:c={fn:E=>{let{x:k,y:B}=E;return{x:k,y:B}}},...f}=yr(e,n),m={x:t,y:r},b=await $o(n,f),g=Cn(Fn(a)),h=ud(g);let S=m[h],C=m[g];if(s){const E=h==="y"?"top":"left",k=h==="y"?"bottom":"right",B=S+b[E],O=S-b[k];S=so(B,S,O)}if(l){const E=g==="y"?"top":"left",k=g==="y"?"bottom":"right",B=C+b[E],O=C-b[k];C=so(B,C,O)}const w=c.fn({...n,[h]:S,[g]:C});return{...w,data:{x:w.x-t,y:w.y-r,enabled:{[h]:s,[g]:l}}}}}};function la(){return typeof window<"u"}function ht(e){return yd(e)?(e.nodeName||"").toLowerCase():"#document"}function Fe(e){var n;return(e==null||(n=e.ownerDocument)==null?void 0:n.defaultView)||window}function un(e){var n;return(n=(yd(e)?e.ownerDocument:e.document)||window.document)==null?void 0:n.documentElement}function yd(e){return la()?e instanceof Node||e instanceof Fe(e).Node:!1}function Qe(e){return la()?e instanceof Element||e instanceof Fe(e).Element:!1}function dn(e){return la()?e instanceof HTMLElement||e instanceof Fe(e).HTMLElement:!1}function Pl(e){return!la()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Fe(e).ShadowRoot}const Wb=new Set(["inline","contents"]);function Ar(e){const{overflow:n,overflowX:t,overflowY:r,display:a}=Ve(e);return/auto|scroll|overlay|hidden|clip/.test(n+r+t)&&!Wb.has(a)}const Kb=new Set(["table","td","th"]);function Qb(e){return Kb.has(ht(e))}const Vb=[":popover-open",":modal"];function sa(e){return Vb.some(n=>{try{return e.matches(n)}catch{return!1}})}const Zb=["transform","translate","scale","rotate","perspective"],Xb=["transform","translate","scale","rotate","perspective","filter"],Jb=["paint","layout","strict","content"];function Uo(e){const n=Ho(),t=Qe(e)?Ve(e):e;return Zb.some(r=>t[r]?t[r]!=="none":!1)||(t.containerType?t.containerType!=="normal":!1)||!n&&(t.backdropFilter?t.backdropFilter!=="none":!1)||!n&&(t.filter?t.filter!=="none":!1)||Xb.some(r=>(t.willChange||"").includes(r))||Jb.some(r=>(t.contain||"").includes(r))}function Gb(e){let n=kn(e);for(;dn(n)&&!dt(n);){if(Uo(n))return n;if(sa(n))return null;n=kn(n)}return null}function Ho(){return typeof CSS>"u"||!CSS.supports?!1:CSS.supports("-webkit-backdrop-filter","none")}const eg=new Set(["html","body","#document"]);function dt(e){return eg.has(ht(e))}function Ve(e){return Fe(e).getComputedStyle(e)}function da(e){return Qe(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function kn(e){if(ht(e)==="html")return e;const n=e.assignedSlot||e.parentNode||Pl(e)&&e.host||un(e);return Pl(n)?n.host:n}function hd(e){const n=kn(e);return dt(n)?e.ownerDocument?e.ownerDocument.body:e.body:dn(n)&&Ar(n)?n:hd(n)}function lr(e,n,t){var r;n===void 0&&(n=[]),t===void 0&&(t=!0);const a=hd(e),s=a===((r=e.ownerDocument)==null?void 0:r.body),l=Fe(a);if(s){const c=co(l);return n.concat(l,l.visualViewport||[],Ar(a)?a:[],c&&t?lr(c):[])}return n.concat(a,lr(a,[],t))}function co(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function Ad(e){const n=Ve(e);let t=parseFloat(n.width)||0,r=parseFloat(n.height)||0;const a=dn(e),s=a?e.offsetWidth:t,l=a?e.offsetHeight:r,c=Vr(t)!==s||Vr(r)!==l;return c&&(t=s,r=l),{width:t,height:r,$:c}}function Yo(e){return Qe(e)?e:e.contextElement}function nt(e){const n=Yo(e);if(!dn(n))return on(1);const t=n.getBoundingClientRect(),{width:r,height:a,$:s}=Ad(n);let l=(s?Vr(t.width):t.width)/r,c=(s?Vr(t.height):t.height)/a;return(!l||!Number.isFinite(l))&&(l=1),(!c||!Number.isFinite(c))&&(c=1),{x:l,y:c}}const ng=on(0);function md(e){const n=Fe(e);return!Ho()||!n.visualViewport?ng:{x:n.visualViewport.offsetLeft,y:n.visualViewport.offsetTop}}function tg(e,n,t){return n===void 0&&(n=!1),!t||n&&t!==Fe(e)?!1:n}function jn(e,n,t,r){n===void 0&&(n=!1),t===void 0&&(t=!1);const a=e.getBoundingClientRect(),s=Yo(e);let l=on(1);n&&(r?Qe(r)&&(l=nt(r)):l=nt(e));const c=tg(s,t,r)?md(s):on(0);let f=(a.left+c.x)/l.x,m=(a.top+c.y)/l.y,b=a.width/l.x,g=a.height/l.y;if(s){const h=Fe(s),S=r&&Qe(r)?Fe(r):r;let C=h,w=co(C);for(;w&&r&&S!==C;){const E=nt(w),k=w.getBoundingClientRect(),B=Ve(w),O=k.left+(w.clientLeft+parseFloat(B.paddingLeft))*E.x,I=k.top+(w.clientTop+parseFloat(B.paddingTop))*E.y;f*=E.x,m*=E.y,b*=E.x,g*=E.y,f+=O,m+=I,C=Fe(w),w=co(C)}}return Xr({width:b,height:g,x:f,y:m})}function pa(e,n){const t=da(e).scrollLeft;return n?n.left+t:jn(un(e)).left+t}function bd(e,n){const t=e.getBoundingClientRect(),r=t.left+n.scrollLeft-pa(e,t),a=t.top+n.scrollTop;return{x:r,y:a}}function rg(e){let{elements:n,rect:t,offsetParent:r,strategy:a}=e;const s=a==="fixed",l=un(r),c=n?sa(n.floating):!1;if(r===l||c&&s)return t;let f={scrollLeft:0,scrollTop:0},m=on(1);const b=on(0),g=dn(r);if((g||!g&&!s)&&((ht(r)!=="body"||Ar(l))&&(f=da(r)),dn(r))){const S=jn(r);m=nt(r),b.x=S.x+r.clientLeft,b.y=S.y+r.clientTop}const h=l&&!g&&!s?bd(l,f):on(0);return{width:t.width*m.x,height:t.height*m.y,x:t.x*m.x-f.scrollLeft*m.x+b.x+h.x,y:t.y*m.y-f.scrollTop*m.y+b.y+h.y}}function ag(e){return Array.from(e.getClientRects())}function og(e){const n=un(e),t=da(e),r=e.ownerDocument.body,a=Mn(n.scrollWidth,n.clientWidth,r.scrollWidth,r.clientWidth),s=Mn(n.scrollHeight,n.clientHeight,r.scrollHeight,r.clientHeight);let l=-t.scrollLeft+pa(e);const c=-t.scrollTop;return Ve(r).direction==="rtl"&&(l+=Mn(n.clientWidth,r.clientWidth)-a),{width:a,height:s,x:l,y:c}}const Dl=25;function ig(e,n){const t=Fe(e),r=un(e),a=t.visualViewport;let s=r.clientWidth,l=r.clientHeight,c=0,f=0;if(a){s=a.width,l=a.height;const b=Ho();(!b||b&&n==="fixed")&&(c=a.offsetLeft,f=a.offsetTop)}const m=pa(r);if(m<=0){const b=r.ownerDocument,g=b.body,h=getComputedStyle(g),S=b.compatMode==="CSS1Compat"&&parseFloat(h.marginLeft)+parseFloat(h.marginRight)||0,C=Math.abs(r.clientWidth-g.clientWidth-S);C<=Dl&&(s-=C)}else m<=Dl&&(s+=m);return{width:s,height:l,x:c,y:f}}const lg=new Set(["absolute","fixed"]);function sg(e,n){const t=jn(e,!0,n==="fixed"),r=t.top+e.clientTop,a=t.left+e.clientLeft,s=dn(e)?nt(e):on(1),l=e.clientWidth*s.x,c=e.clientHeight*s.y,f=a*s.x,m=r*s.y;return{width:l,height:c,x:f,y:m}}function Ml(e,n,t){let r;if(n==="viewport")r=ig(e,t);else if(n==="document")r=og(un(e));else if(Qe(n))r=sg(n,t);else{const a=md(e);r={x:n.x-a.x,y:n.y-a.y,width:n.width,height:n.height}}return Xr(r)}function gd(e,n){const t=kn(e);return t===n||!Qe(t)||dt(t)?!1:Ve(t).position==="fixed"||gd(t,n)}function dg(e,n){const t=n.get(e);if(t)return t;let r=lr(e,[],!1).filter(c=>Qe(c)&&ht(c)!=="body"),a=null;const s=Ve(e).position==="fixed";let l=s?kn(e):e;for(;Qe(l)&&!dt(l);){const c=Ve(l),f=Uo(l);!f&&c.position==="fixed"&&(a=null),(s?!f&&!a:!f&&c.position==="static"&&!!a&&lg.has(a.position)||Ar(l)&&!f&&gd(e,l))?r=r.filter(b=>b!==l):a=c,l=kn(l)}return n.set(e,r),r}function pg(e){let{element:n,boundary:t,rootBoundary:r,strategy:a}=e;const l=[...t==="clippingAncestors"?sa(n)?[]:dg(n,this._c):[].concat(t),r],c=l[0],f=l.reduce((m,b)=>{const g=Ml(n,b,a);return m.top=Mn(g.top,m.top),m.right=st(g.right,m.right),m.bottom=st(g.bottom,m.bottom),m.left=Mn(g.left,m.left),m},Ml(n,c,a));return{width:f.right-f.left,height:f.bottom-f.top,x:f.left,y:f.top}}function cg(e){const{width:n,height:t}=Ad(e);return{width:n,height:t}}function ug(e,n,t){const r=dn(n),a=un(n),s=t==="fixed",l=jn(e,!0,s,n);let c={scrollLeft:0,scrollTop:0};const f=on(0);function m(){f.x=pa(a)}if(r||!r&&!s)if((ht(n)!=="body"||Ar(a))&&(c=da(n)),r){const S=jn(n,!0,s,n);f.x=S.x+n.clientLeft,f.y=S.y+n.clientTop}else a&&m();s&&!r&&a&&m();const b=a&&!r&&!s?bd(a,c):on(0),g=l.left+c.scrollLeft-f.x-b.x,h=l.top+c.scrollTop-f.y-b.y;return{x:g,y:h,width:l.width,height:l.height}}function qa(e){return Ve(e).position==="static"}function _l(e,n){if(!dn(e)||Ve(e).position==="fixed")return null;if(n)return n(e);let t=e.offsetParent;return un(e)===t&&(t=t.ownerDocument.body),t}function vd(e,n){const t=Fe(e);if(sa(e))return t;if(!dn(e)){let a=kn(e);for(;a&&!dt(a);){if(Qe(a)&&!qa(a))return a;a=kn(a)}return t}let r=_l(e,n);for(;r&&Qb(r)&&qa(r);)r=_l(r,n);return r&&dt(r)&&qa(r)&&!Uo(r)?t:r||Gb(e)||t}const fg=async function(e){const n=this.getOffsetParent||vd,t=this.getDimensions,r=await t(e.floating);return{reference:ug(e.reference,await n(e.floating),e.strategy),floating:{x:0,y:0,width:r.width,height:r.height}}};function yg(e){return Ve(e).direction==="rtl"}const hg={convertOffsetParentRelativeRectToViewportRelativeRect:rg,getDocumentElement:un,getClippingRect:pg,getOffsetParent:vd,getElementRects:fg,getClientRects:ag,getDimensions:cg,getScale:nt,isElement:Qe,isRTL:yg};function xd(e,n){return e.x===n.x&&e.y===n.y&&e.width===n.width&&e.height===n.height}function Ag(e,n){let t=null,r;const a=un(e);function s(){var c;clearTimeout(r),(c=t)==null||c.disconnect(),t=null}function l(c,f){c===void 0&&(c=!1),f===void 0&&(f=1),s();const m=e.getBoundingClientRect(),{left:b,top:g,width:h,height:S}=m;if(c||n(),!h||!S)return;const C=_r(g),w=_r(a.clientWidth-(b+h)),E=_r(a.clientHeight-(g+S)),k=_r(b),O={rootMargin:-C+"px "+-w+"px "+-E+"px "+-k+"px",threshold:Mn(0,st(1,f))||1};let I=!0;function _(F){const Y=F[0].intersectionRatio;if(Y!==f){if(!I)return l();Y?l(!1,Y):r=setTimeout(()=>{l(!1,1e-7)},1e3)}Y===1&&!xd(m,e.getBoundingClientRect())&&l(),I=!1}try{t=new IntersectionObserver(_,{...O,root:a.ownerDocument})}catch{t=new IntersectionObserver(_,O)}t.observe(e)}return l(!0),s}function k1(e,n,t,r){r===void 0&&(r={});const{ancestorScroll:a=!0,ancestorResize:s=!0,elementResize:l=typeof ResizeObserver=="function",layoutShift:c=typeof IntersectionObserver=="function",animationFrame:f=!1}=r,m=Yo(e),b=a||s?[...m?lr(m):[],...lr(n)]:[];b.forEach(k=>{a&&k.addEventListener("scroll",t,{passive:!0}),s&&k.addEventListener("resize",t)});const g=m&&c?Ag(m,t):null;let h=-1,S=null;l&&(S=new ResizeObserver(k=>{let[B]=k;B&&B.target===m&&S&&(S.unobserve(n),cancelAnimationFrame(h),h=requestAnimationFrame(()=>{var O;(O=S)==null||O.observe(n)})),t()}),m&&!f&&S.observe(m),S.observe(n));let C,w=f?jn(e):null;f&&E();function E(){const k=jn(e);w&&!xd(w,k)&&t(),w=k,C=requestAnimationFrame(E)}return t(),()=>{var k;b.forEach(B=>{a&&B.removeEventListener("scroll",t),s&&B.removeEventListener("resize",t)}),g==null||g(),(k=S)==null||k.disconnect(),S=null,f&&cancelAnimationFrame(C)}}const S1=$o,B1=Hb,O1=Yb,T1=Nb,I1=zb,L1=(e,n,t)=>{const r=new Map,a={platform:hg,...t},s={...a.platform,_c:r};return jb(e,n,{...a,platform:s})};function wd(e,n){return function(){return e.apply(n,arguments)}}const{toString:mg}=Object.prototype,{getPrototypeOf:Wo}=Object,{iterator:ca,toStringTag:Ed}=Symbol,ua=(e=>n=>{const t=mg.call(n);return e[t]||(e[t]=t.slice(8,-1).toLowerCase())})(Object.create(null)),Je=e=>(e=e.toLowerCase(),n=>ua(n)===e),fa=e=>n=>typeof n===e,{isArray:At}=Array,pt=fa("undefined");function mr(e){return e!==null&&!pt(e)&&e.constructor!==null&&!pt(e.constructor)&&De(e.constructor.isBuffer)&&e.constructor.isBuffer(e)}const Cd=Je("ArrayBuffer");function bg(e){let n;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?n=ArrayBuffer.isView(e):n=e&&e.buffer&&Cd(e.buffer),n}const gg=fa("string"),De=fa("function"),kd=fa("number"),br=e=>e!==null&&typeof e=="object",vg=e=>e===!0||e===!1,Ur=e=>{if(ua(e)!=="object")return!1;const n=Wo(e);return(n===null||n===Object.prototype||Object.getPrototypeOf(n)===null)&&!(Ed in e)&&!(ca in e)},xg=e=>{if(!br(e)||mr(e))return!1;try{return Object.keys(e).length===0&&Object.getPrototypeOf(e)===Object.prototype}catch{return!1}},wg=Je("Date"),Eg=Je("File"),Cg=Je("Blob"),kg=Je("FileList"),Sg=e=>br(e)&&De(e.pipe),Bg=e=>{let n;return e&&(typeof FormData=="function"&&e instanceof FormData||De(e.append)&&((n=ua(e))==="formdata"||n==="object"&&De(e.toString)&&e.toString()==="[object FormData]"))},Og=Je("URLSearchParams"),[Tg,Ig,Lg,Rg]=["ReadableStream","Request","Response","Headers"].map(Je),Pg=e=>e.trim?e.trim():e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function gr(e,n,{allOwnKeys:t=!1}={}){if(e===null||typeof e>"u")return;let r,a;if(typeof e!="object"&&(e=[e]),At(e))for(r=0,a=e.length;r<a;r++)n.call(null,e[r],r,e);else{if(mr(e))return;const s=t?Object.getOwnPropertyNames(e):Object.keys(e),l=s.length;let c;for(r=0;r<l;r++)c=s[r],n.call(null,e[c],c,e)}}function Sd(e,n){if(mr(e))return null;n=n.toLowerCase();const t=Object.keys(e);let r=t.length,a;for(;r-- >0;)if(a=t[r],n===a.toLowerCase())return a;return null}const Pn=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,Bd=e=>!pt(e)&&e!==Pn;function uo(){const{caseless:e,skipUndefined:n}=Bd(this)&&this||{},t={},r=(a,s)=>{const l=e&&Sd(t,s)||s;Ur(t[l])&&Ur(a)?t[l]=uo(t[l],a):Ur(a)?t[l]=uo({},a):At(a)?t[l]=a.slice():(!n||!pt(a))&&(t[l]=a)};for(let a=0,s=arguments.length;a<s;a++)arguments[a]&&gr(arguments[a],r);return t}const Dg=(e,n,t,{allOwnKeys:r}={})=>(gr(n,(a,s)=>{t&&De(a)?e[s]=wd(a,t):e[s]=a},{allOwnKeys:r}),e),Mg=e=>(e.charCodeAt(0)===65279&&(e=e.slice(1)),e),_g=(e,n,t,r)=>{e.prototype=Object.create(n.prototype,r),e.prototype.constructor=e,Object.defineProperty(e,"super",{value:n.prototype}),t&&Object.assign(e.prototype,t)},qg=(e,n,t,r)=>{let a,s,l;const c={};if(n=n||{},e==null)return n;do{for(a=Object.getOwnPropertyNames(e),s=a.length;s-- >0;)l=a[s],(!r||r(l,e,n))&&!c[l]&&(n[l]=e[l],c[l]=!0);e=t!==!1&&Wo(e)}while(e&&(!t||t(e,n))&&e!==Object.prototype);return n},Fg=(e,n,t)=>{e=String(e),(t===void 0||t>e.length)&&(t=e.length),t-=n.length;const r=e.indexOf(n,t);return r!==-1&&r===t},jg=e=>{if(!e)return null;if(At(e))return e;let n=e.length;if(!kd(n))return null;const t=new Array(n);for(;n-- >0;)t[n]=e[n];return t},zg=(e=>n=>e&&n instanceof e)(typeof Uint8Array<"u"&&Wo(Uint8Array)),Ng=(e,n)=>{const r=(e&&e[ca]).call(e);let a;for(;(a=r.next())&&!a.done;){const s=a.value;n.call(e,s[0],s[1])}},$g=(e,n)=>{let t;const r=[];for(;(t=e.exec(n))!==null;)r.push(t);return r},Ug=Je("HTMLFormElement"),Hg=e=>e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(t,r,a){return r.toUpperCase()+a}),ql=(({hasOwnProperty:e})=>(n,t)=>e.call(n,t))(Object.prototype),Yg=Je("RegExp"),Od=(e,n)=>{const t=Object.getOwnPropertyDescriptors(e),r={};gr(t,(a,s)=>{let l;(l=n(a,s,e))!==!1&&(r[s]=l||a)}),Object.defineProperties(e,r)},Wg=e=>{Od(e,(n,t)=>{if(De(e)&&["arguments","caller","callee"].indexOf(t)!==-1)return!1;const r=e[t];if(De(r)){if(n.enumerable=!1,"writable"in n){n.writable=!1;return}n.set||(n.set=()=>{throw Error("Can not rewrite read-only method '"+t+"'")})}})},Kg=(e,n)=>{const t={},r=a=>{a.forEach(s=>{t[s]=!0})};return At(e)?r(e):r(String(e).split(n)),t},Qg=()=>{},Vg=(e,n)=>e!=null&&Number.isFinite(e=+e)?e:n;function Zg(e){return!!(e&&De(e.append)&&e[Ed]==="FormData"&&e[ca])}const Xg=e=>{const n=new Array(10),t=(r,a)=>{if(br(r)){if(n.indexOf(r)>=0)return;if(mr(r))return r;if(!("toJSON"in r)){n[a]=r;const s=At(r)?[]:{};return gr(r,(l,c)=>{const f=t(l,a+1);!pt(f)&&(s[c]=f)}),n[a]=void 0,s}}return r};return t(e,0)},Jg=Je("AsyncFunction"),Gg=e=>e&&(br(e)||De(e))&&De(e.then)&&De(e.catch),Td=((e,n)=>e?setImmediate:n?((t,r)=>(Pn.addEventListener("message",({source:a,data:s})=>{a===Pn&&s===t&&r.length&&r.shift()()},!1),a=>{r.push(a),Pn.postMessage(t,"*")}))(`axios@${Math.random()}`,[]):t=>setTimeout(t))(typeof setImmediate=="function",De(Pn.postMessage)),ev=typeof queueMicrotask<"u"?queueMicrotask.bind(Pn):typeof process<"u"&&process.nextTick||Td,nv=e=>e!=null&&De(e[ca]),L={isArray:At,isArrayBuffer:Cd,isBuffer:mr,isFormData:Bg,isArrayBufferView:bg,isString:gg,isNumber:kd,isBoolean:vg,isObject:br,isPlainObject:Ur,isEmptyObject:xg,isReadableStream:Tg,isRequest:Ig,isResponse:Lg,isHeaders:Rg,isUndefined:pt,isDate:wg,isFile:Eg,isBlob:Cg,isRegExp:Yg,isFunction:De,isStream:Sg,isURLSearchParams:Og,isTypedArray:zg,isFileList:kg,forEach:gr,merge:uo,extend:Dg,trim:Pg,stripBOM:Mg,inherits:_g,toFlatObject:qg,kindOf:ua,kindOfTest:Je,endsWith:Fg,toArray:jg,forEachEntry:Ng,matchAll:$g,isHTMLForm:Ug,hasOwnProperty:ql,hasOwnProp:ql,reduceDescriptors:Od,freezeMethods:Wg,toObjectSet:Kg,toCamelCase:Hg,noop:Qg,toFiniteNumber:Vg,findKey:Sd,global:Pn,isContextDefined:Bd,isSpecCompliantForm:Zg,toJSONObject:Xg,isAsyncFn:Jg,isThenable:Gg,setImmediate:Td,asap:ev,isIterable:nv};function oe(e,n,t,r,a){Error.call(this),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack,this.message=e,this.name="AxiosError",n&&(this.code=n),t&&(this.config=t),r&&(this.request=r),a&&(this.response=a,this.status=a.status?a.status:null)}L.inherits(oe,Error,{toJSON:function(){return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:L.toJSONObject(this.config),code:this.code,status:this.status}}});const Id=oe.prototype,Ld={};["ERR_BAD_OPTION_VALUE","ERR_BAD_OPTION","ECONNABORTED","ETIMEDOUT","ERR_NETWORK","ERR_FR_TOO_MANY_REDIRECTS","ERR_DEPRECATED","ERR_BAD_RESPONSE","ERR_BAD_REQUEST","ERR_CANCELED","ERR_NOT_SUPPORT","ERR_INVALID_URL"].forEach(e=>{Ld[e]={value:e}});Object.defineProperties(oe,Ld);Object.defineProperty(Id,"isAxiosError",{value:!0});oe.from=(e,n,t,r,a,s)=>{const l=Object.create(Id);L.toFlatObject(e,l,function(b){return b!==Error.prototype},m=>m!=="isAxiosError");const c=e&&e.message?e.message:"Error",f=n==null&&e?e.code:n;return oe.call(l,c,f,t,r,a),e&&l.cause==null&&Object.defineProperty(l,"cause",{value:e,configurable:!0}),l.name=e&&e.name||"Error",s&&Object.assign(l,s),l};const tv=null;function fo(e){return L.isPlainObject(e)||L.isArray(e)}function Rd(e){return L.endsWith(e,"[]")?e.slice(0,-2):e}function Fl(e,n,t){return e?e.concat(n).map(function(a,s){return a=Rd(a),!t&&s?"["+a+"]":a}).join(t?".":""):n}function rv(e){return L.isArray(e)&&!e.some(fo)}const av=L.toFlatObject(L,{},null,function(n){return/^is[A-Z]/.test(n)});function ya(e,n,t){if(!L.isObject(e))throw new TypeError("target must be an object");n=n||new FormData,t=L.toFlatObject(t,{metaTokens:!0,dots:!1,indexes:!1},!1,function(w,E){return!L.isUndefined(E[w])});const r=t.metaTokens,a=t.visitor||b,s=t.dots,l=t.indexes,f=(t.Blob||typeof Blob<"u"&&Blob)&&L.isSpecCompliantForm(n);if(!L.isFunction(a))throw new TypeError("visitor must be a function");function m(C){if(C===null)return"";if(L.isDate(C))return C.toISOString();if(L.isBoolean(C))return C.toString();if(!f&&L.isBlob(C))throw new oe("Blob is not supported. Use a Buffer instead.");return L.isArrayBuffer(C)||L.isTypedArray(C)?f&&typeof Blob=="function"?new Blob([C]):Buffer.from(C):C}function b(C,w,E){let k=C;if(C&&!E&&typeof C=="object"){if(L.endsWith(w,"{}"))w=r?w:w.slice(0,-2),C=JSON.stringify(C);else if(L.isArray(C)&&rv(C)||(L.isFileList(C)||L.endsWith(w,"[]"))&&(k=L.toArray(C)))return w=Rd(w),k.forEach(function(O,I){!(L.isUndefined(O)||O===null)&&n.append(l===!0?Fl([w],I,s):l===null?w:w+"[]",m(O))}),!1}return fo(C)?!0:(n.append(Fl(E,w,s),m(C)),!1)}const g=[],h=Object.assign(av,{defaultVisitor:b,convertValue:m,isVisitable:fo});function S(C,w){if(!L.isUndefined(C)){if(g.indexOf(C)!==-1)throw Error("Circular reference detected in "+w.join("."));g.push(C),L.forEach(C,function(k,B){(!(L.isUndefined(k)||k===null)&&a.call(n,k,L.isString(B)?B.trim():B,w,h))===!0&&S(k,w?w.concat(B):[B])}),g.pop()}}if(!L.isObject(e))throw new TypeError("data must be an object");return S(e),n}function jl(e){const n={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+","%00":"\0"};return encodeURIComponent(e).replace(/[!'()~]|%20|%00/g,function(r){return n[r]})}function Ko(e,n){this._pairs=[],e&&ya(e,this,n)}const Pd=Ko.prototype;Pd.append=function(n,t){this._pairs.push([n,t])};Pd.toString=function(n){const t=n?function(r){return n.call(this,r,jl)}:jl;return this._pairs.map(function(a){return t(a[0])+"="+t(a[1])},"").join("&")};function ov(e){return encodeURIComponent(e).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function Dd(e,n,t){if(!n)return e;const r=t&&t.encode||ov;L.isFunction(t)&&(t={serialize:t});const a=t&&t.serialize;let s;if(a?s=a(n,t):s=L.isURLSearchParams(n)?n.toString():new Ko(n,t).toString(r),s){const l=e.indexOf("#");l!==-1&&(e=e.slice(0,l)),e+=(e.indexOf("?")===-1?"?":"&")+s}return e}class zl{constructor(){this.handlers=[]}use(n,t,r){return this.handlers.push({fulfilled:n,rejected:t,synchronous:r?r.synchronous:!1,runWhen:r?r.runWhen:null}),this.handlers.length-1}eject(n){this.handlers[n]&&(this.handlers[n]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(n){L.forEach(this.handlers,function(r){r!==null&&n(r)})}}const Md={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1},iv=typeof URLSearchParams<"u"?URLSearchParams:Ko,lv=typeof FormData<"u"?FormData:null,sv=typeof Blob<"u"?Blob:null,dv={isBrowser:!0,classes:{URLSearchParams:iv,FormData:lv,Blob:sv},protocols:["http","https","file","blob","url","data"]},Qo=typeof window<"u"&&typeof document<"u",yo=typeof navigator=="object"&&navigator||void 0,pv=Qo&&(!yo||["ReactNative","NativeScript","NS"].indexOf(yo.product)<0),cv=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",uv=Qo&&window.location.href||"http://localhost",fv=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:Qo,hasStandardBrowserEnv:pv,hasStandardBrowserWebWorkerEnv:cv,navigator:yo,origin:uv},Symbol.toStringTag,{value:"Module"})),Be={...fv,...dv};function yv(e,n){return ya(e,new Be.classes.URLSearchParams,{visitor:function(t,r,a,s){return Be.isNode&&L.isBuffer(t)?(this.append(r,t.toString("base64")),!1):s.defaultVisitor.apply(this,arguments)},...n})}function hv(e){return L.matchAll(/\w+|\[(\w*)]/g,e).map(n=>n[0]==="[]"?"":n[1]||n[0])}function Av(e){const n={},t=Object.keys(e);let r;const a=t.length;let s;for(r=0;r<a;r++)s=t[r],n[s]=e[s];return n}function _d(e){function n(t,r,a,s){let l=t[s++];if(l==="__proto__")return!0;const c=Number.isFinite(+l),f=s>=t.length;return l=!l&&L.isArray(a)?a.length:l,f?(L.hasOwnProp(a,l)?a[l]=[a[l],r]:a[l]=r,!c):((!a[l]||!L.isObject(a[l]))&&(a[l]=[]),n(t,r,a[l],s)&&L.isArray(a[l])&&(a[l]=Av(a[l])),!c)}if(L.isFormData(e)&&L.isFunction(e.entries)){const t={};return L.forEachEntry(e,(r,a)=>{n(hv(r),a,t,0)}),t}return null}function mv(e,n,t){if(L.isString(e))try{return(n||JSON.parse)(e),L.trim(e)}catch(r){if(r.name!=="SyntaxError")throw r}return(t||JSON.stringify)(e)}const vr={transitional:Md,adapter:["xhr","http","fetch"],transformRequest:[function(n,t){const r=t.getContentType()||"",a=r.indexOf("application/json")>-1,s=L.isObject(n);if(s&&L.isHTMLForm(n)&&(n=new FormData(n)),L.isFormData(n))return a?JSON.stringify(_d(n)):n;if(L.isArrayBuffer(n)||L.isBuffer(n)||L.isStream(n)||L.isFile(n)||L.isBlob(n)||L.isReadableStream(n))return n;if(L.isArrayBufferView(n))return n.buffer;if(L.isURLSearchParams(n))return t.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),n.toString();let c;if(s){if(r.indexOf("application/x-www-form-urlencoded")>-1)return yv(n,this.formSerializer).toString();if((c=L.isFileList(n))||r.indexOf("multipart/form-data")>-1){const f=this.env&&this.env.FormData;return ya(c?{"files[]":n}:n,f&&new f,this.formSerializer)}}return s||a?(t.setContentType("application/json",!1),mv(n)):n}],transformResponse:[function(n){const t=this.transitional||vr.transitional,r=t&&t.forcedJSONParsing,a=this.responseType==="json";if(L.isResponse(n)||L.isReadableStream(n))return n;if(n&&L.isString(n)&&(r&&!this.responseType||a)){const l=!(t&&t.silentJSONParsing)&&a;try{return JSON.parse(n,this.parseReviver)}catch(c){if(l)throw c.name==="SyntaxError"?oe.from(c,oe.ERR_BAD_RESPONSE,this,null,this.response):c}}return n}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:Be.classes.FormData,Blob:Be.classes.Blob},validateStatus:function(n){return n>=200&&n<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};L.forEach(["delete","get","head","post","put","patch"],e=>{vr.headers[e]={}});const bv=L.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),gv=e=>{const n={};let t,r,a;return e&&e.split(`
`).forEach(function(l){a=l.indexOf(":"),t=l.substring(0,a).trim().toLowerCase(),r=l.substring(a+1).trim(),!(!t||n[t]&&bv[t])&&(t==="set-cookie"?n[t]?n[t].push(r):n[t]=[r]:n[t]=n[t]?n[t]+", "+r:r)}),n},Nl=Symbol("internals");function Wt(e){return e&&String(e).trim().toLowerCase()}function Hr(e){return e===!1||e==null?e:L.isArray(e)?e.map(Hr):String(e)}function vv(e){const n=Object.create(null),t=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let r;for(;r=t.exec(e);)n[r[1]]=r[2];return n}const xv=e=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());function Fa(e,n,t,r,a){if(L.isFunction(r))return r.call(this,n,t);if(a&&(n=t),!!L.isString(n)){if(L.isString(r))return n.indexOf(r)!==-1;if(L.isRegExp(r))return r.test(n)}}function wv(e){return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(n,t,r)=>t.toUpperCase()+r)}function Ev(e,n){const t=L.toCamelCase(" "+n);["get","set","has"].forEach(r=>{Object.defineProperty(e,r+t,{value:function(a,s,l){return this[r].call(this,n,a,s,l)},configurable:!0})})}let Me=class{constructor(n){n&&this.set(n)}set(n,t,r){const a=this;function s(c,f,m){const b=Wt(f);if(!b)throw new Error("header name must be a non-empty string");const g=L.findKey(a,b);(!g||a[g]===void 0||m===!0||m===void 0&&a[g]!==!1)&&(a[g||f]=Hr(c))}const l=(c,f)=>L.forEach(c,(m,b)=>s(m,b,f));if(L.isPlainObject(n)||n instanceof this.constructor)l(n,t);else if(L.isString(n)&&(n=n.trim())&&!xv(n))l(gv(n),t);else if(L.isObject(n)&&L.isIterable(n)){let c={},f,m;for(const b of n){if(!L.isArray(b))throw TypeError("Object iterator must return a key-value pair");c[m=b[0]]=(f=c[m])?L.isArray(f)?[...f,b[1]]:[f,b[1]]:b[1]}l(c,t)}else n!=null&&s(t,n,r);return this}get(n,t){if(n=Wt(n),n){const r=L.findKey(this,n);if(r){const a=this[r];if(!t)return a;if(t===!0)return vv(a);if(L.isFunction(t))return t.call(this,a,r);if(L.isRegExp(t))return t.exec(a);throw new TypeError("parser must be boolean|regexp|function")}}}has(n,t){if(n=Wt(n),n){const r=L.findKey(this,n);return!!(r&&this[r]!==void 0&&(!t||Fa(this,this[r],r,t)))}return!1}delete(n,t){const r=this;let a=!1;function s(l){if(l=Wt(l),l){const c=L.findKey(r,l);c&&(!t||Fa(r,r[c],c,t))&&(delete r[c],a=!0)}}return L.isArray(n)?n.forEach(s):s(n),a}clear(n){const t=Object.keys(this);let r=t.length,a=!1;for(;r--;){const s=t[r];(!n||Fa(this,this[s],s,n,!0))&&(delete this[s],a=!0)}return a}normalize(n){const t=this,r={};return L.forEach(this,(a,s)=>{const l=L.findKey(r,s);if(l){t[l]=Hr(a),delete t[s];return}const c=n?wv(s):String(s).trim();c!==s&&delete t[s],t[c]=Hr(a),r[c]=!0}),this}concat(...n){return this.constructor.concat(this,...n)}toJSON(n){const t=Object.create(null);return L.forEach(this,(r,a)=>{r!=null&&r!==!1&&(t[a]=n&&L.isArray(r)?r.join(", "):r)}),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([n,t])=>n+": "+t).join(`
`)}getSetCookie(){return this.get("set-cookie")||[]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(n){return n instanceof this?n:new this(n)}static concat(n,...t){const r=new this(n);return t.forEach(a=>r.set(a)),r}static accessor(n){const r=(this[Nl]=this[Nl]={accessors:{}}).accessors,a=this.prototype;function s(l){const c=Wt(l);r[c]||(Ev(a,l),r[c]=!0)}return L.isArray(n)?n.forEach(s):s(n),this}};Me.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);L.reduceDescriptors(Me.prototype,({value:e},n)=>{let t=n[0].toUpperCase()+n.slice(1);return{get:()=>e,set(r){this[t]=r}}});L.freezeMethods(Me);function ja(e,n){const t=this||vr,r=n||t,a=Me.from(r.headers);let s=r.data;return L.forEach(e,function(c){s=c.call(t,s,a.normalize(),n?n.status:void 0)}),a.normalize(),s}function qd(e){return!!(e&&e.__CANCEL__)}function mt(e,n,t){oe.call(this,e??"canceled",oe.ERR_CANCELED,n,t),this.name="CanceledError"}L.inherits(mt,oe,{__CANCEL__:!0});function Fd(e,n,t){const r=t.config.validateStatus;!t.status||!r||r(t.status)?e(t):n(new oe("Request failed with status code "+t.status,[oe.ERR_BAD_REQUEST,oe.ERR_BAD_RESPONSE][Math.floor(t.status/100)-4],t.config,t.request,t))}function Cv(e){const n=/^([-+\w]{1,25})(:?\/\/|:)/.exec(e);return n&&n[1]||""}function kv(e,n){e=e||10;const t=new Array(e),r=new Array(e);let a=0,s=0,l;return n=n!==void 0?n:1e3,function(f){const m=Date.now(),b=r[s];l||(l=m),t[a]=f,r[a]=m;let g=s,h=0;for(;g!==a;)h+=t[g++],g=g%e;if(a=(a+1)%e,a===s&&(s=(s+1)%e),m-l<n)return;const S=b&&m-b;return S?Math.round(h*1e3/S):void 0}}function Sv(e,n){let t=0,r=1e3/n,a,s;const l=(m,b=Date.now())=>{t=b,a=null,s&&(clearTimeout(s),s=null),e(...m)};return[(...m)=>{const b=Date.now(),g=b-t;g>=r?l(m,b):(a=m,s||(s=setTimeout(()=>{s=null,l(a)},r-g)))},()=>a&&l(a)]}const Jr=(e,n,t=3)=>{let r=0;const a=kv(50,250);return Sv(s=>{const l=s.loaded,c=s.lengthComputable?s.total:void 0,f=l-r,m=a(f),b=l<=c;r=l;const g={loaded:l,total:c,progress:c?l/c:void 0,bytes:f,rate:m||void 0,estimated:m&&c&&b?(c-l)/m:void 0,event:s,lengthComputable:c!=null,[n?"download":"upload"]:!0};e(g)},t)},$l=(e,n)=>{const t=e!=null;return[r=>n[0]({lengthComputable:t,total:e,loaded:r}),n[1]]},Ul=e=>(...n)=>L.asap(()=>e(...n)),Bv=Be.hasStandardBrowserEnv?((e,n)=>t=>(t=new URL(t,Be.origin),e.protocol===t.protocol&&e.host===t.host&&(n||e.port===t.port)))(new URL(Be.origin),Be.navigator&&/(msie|trident)/i.test(Be.navigator.userAgent)):()=>!0,Ov=Be.hasStandardBrowserEnv?{write(e,n,t,r,a,s,l){if(typeof document>"u")return;const c=[`${e}=${encodeURIComponent(n)}`];L.isNumber(t)&&c.push(`expires=${new Date(t).toUTCString()}`),L.isString(r)&&c.push(`path=${r}`),L.isString(a)&&c.push(`domain=${a}`),s===!0&&c.push("secure"),L.isString(l)&&c.push(`SameSite=${l}`),document.cookie=c.join("; ")},read(e){if(typeof document>"u")return null;const n=document.cookie.match(new RegExp("(?:^|; )"+e+"=([^;]*)"));return n?decodeURIComponent(n[1]):null},remove(e){this.write(e,"",Date.now()-864e5,"/")}}:{write(){},read(){return null},remove(){}};function Tv(e){return/^([a-z][a-z\d+\-.]*:)?\/\//i.test(e)}function Iv(e,n){return n?e.replace(/\/?\/$/,"")+"/"+n.replace(/^\/+/,""):e}function jd(e,n,t){let r=!Tv(n);return e&&(r||t==!1)?Iv(e,n):n}const Hl=e=>e instanceof Me?{...e}:e;function zn(e,n){n=n||{};const t={};function r(m,b,g,h){return L.isPlainObject(m)&&L.isPlainObject(b)?L.merge.call({caseless:h},m,b):L.isPlainObject(b)?L.merge({},b):L.isArray(b)?b.slice():b}function a(m,b,g,h){if(L.isUndefined(b)){if(!L.isUndefined(m))return r(void 0,m,g,h)}else return r(m,b,g,h)}function s(m,b){if(!L.isUndefined(b))return r(void 0,b)}function l(m,b){if(L.isUndefined(b)){if(!L.isUndefined(m))return r(void 0,m)}else return r(void 0,b)}function c(m,b,g){if(g in n)return r(m,b);if(g in e)return r(void 0,m)}const f={url:s,method:s,data:s,baseURL:l,transformRequest:l,transformResponse:l,paramsSerializer:l,timeout:l,timeoutMessage:l,withCredentials:l,withXSRFToken:l,adapter:l,responseType:l,xsrfCookieName:l,xsrfHeaderName:l,onUploadProgress:l,onDownloadProgress:l,decompress:l,maxContentLength:l,maxBodyLength:l,beforeRedirect:l,transport:l,httpAgent:l,httpsAgent:l,cancelToken:l,socketPath:l,responseEncoding:l,validateStatus:c,headers:(m,b,g)=>a(Hl(m),Hl(b),g,!0)};return L.forEach(Object.keys({...e,...n}),function(b){const g=f[b]||a,h=g(e[b],n[b],b);L.isUndefined(h)&&g!==c||(t[b]=h)}),t}const zd=e=>{const n=zn({},e);let{data:t,withXSRFToken:r,xsrfHeaderName:a,xsrfCookieName:s,headers:l,auth:c}=n;if(n.headers=l=Me.from(l),n.url=Dd(jd(n.baseURL,n.url,n.allowAbsoluteUrls),e.params,e.paramsSerializer),c&&l.set("Authorization","Basic "+btoa((c.username||"")+":"+(c.password?unescape(encodeURIComponent(c.password)):""))),L.isFormData(t)){if(Be.hasStandardBrowserEnv||Be.hasStandardBrowserWebWorkerEnv)l.setContentType(void 0);else if(L.isFunction(t.getHeaders)){const f=t.getHeaders(),m=["content-type","content-length"];Object.entries(f).forEach(([b,g])=>{m.includes(b.toLowerCase())&&l.set(b,g)})}}if(Be.hasStandardBrowserEnv&&(r&&L.isFunction(r)&&(r=r(n)),r||r!==!1&&Bv(n.url))){const f=a&&s&&Ov.read(s);f&&l.set(a,f)}return n},Lv=typeof XMLHttpRequest<"u",Rv=Lv&&function(e){return new Promise(function(t,r){const a=zd(e);let s=a.data;const l=Me.from(a.headers).normalize();let{responseType:c,onUploadProgress:f,onDownloadProgress:m}=a,b,g,h,S,C;function w(){S&&S(),C&&C(),a.cancelToken&&a.cancelToken.unsubscribe(b),a.signal&&a.signal.removeEventListener("abort",b)}let E=new XMLHttpRequest;E.open(a.method.toUpperCase(),a.url,!0),E.timeout=a.timeout;function k(){if(!E)return;const O=Me.from("getAllResponseHeaders"in E&&E.getAllResponseHeaders()),_={data:!c||c==="text"||c==="json"?E.responseText:E.response,status:E.status,statusText:E.statusText,headers:O,config:e,request:E};Fd(function(Y){t(Y),w()},function(Y){r(Y),w()},_),E=null}"onloadend"in E?E.onloadend=k:E.onreadystatechange=function(){!E||E.readyState!==4||E.status===0&&!(E.responseURL&&E.responseURL.indexOf("file:")===0)||setTimeout(k)},E.onabort=function(){E&&(r(new oe("Request aborted",oe.ECONNABORTED,e,E)),E=null)},E.onerror=function(I){const _=I&&I.message?I.message:"Network Error",F=new oe(_,oe.ERR_NETWORK,e,E);F.event=I||null,r(F),E=null},E.ontimeout=function(){let I=a.timeout?"timeout of "+a.timeout+"ms exceeded":"timeout exceeded";const _=a.transitional||Md;a.timeoutErrorMessage&&(I=a.timeoutErrorMessage),r(new oe(I,_.clarifyTimeoutError?oe.ETIMEDOUT:oe.ECONNABORTED,e,E)),E=null},s===void 0&&l.setContentType(null),"setRequestHeader"in E&&L.forEach(l.toJSON(),function(I,_){E.setRequestHeader(_,I)}),L.isUndefined(a.withCredentials)||(E.withCredentials=!!a.withCredentials),c&&c!=="json"&&(E.responseType=a.responseType),m&&([h,C]=Jr(m,!0),E.addEventListener("progress",h)),f&&E.upload&&([g,S]=Jr(f),E.upload.addEventListener("progress",g),E.upload.addEventListener("loadend",S)),(a.cancelToken||a.signal)&&(b=O=>{E&&(r(!O||O.type?new mt(null,e,E):O),E.abort(),E=null)},a.cancelToken&&a.cancelToken.subscribe(b),a.signal&&(a.signal.aborted?b():a.signal.addEventListener("abort",b)));const B=Cv(a.url);if(B&&Be.protocols.indexOf(B)===-1){r(new oe("Unsupported protocol "+B+":",oe.ERR_BAD_REQUEST,e));return}E.send(s||null)})},Pv=(e,n)=>{const{length:t}=e=e?e.filter(Boolean):[];if(n||t){let r=new AbortController,a;const s=function(m){if(!a){a=!0,c();const b=m instanceof Error?m:this.reason;r.abort(b instanceof oe?b:new mt(b instanceof Error?b.message:b))}};let l=n&&setTimeout(()=>{l=null,s(new oe(`timeout ${n} of ms exceeded`,oe.ETIMEDOUT))},n);const c=()=>{e&&(l&&clearTimeout(l),l=null,e.forEach(m=>{m.unsubscribe?m.unsubscribe(s):m.removeEventListener("abort",s)}),e=null)};e.forEach(m=>m.addEventListener("abort",s));const{signal:f}=r;return f.unsubscribe=()=>L.asap(c),f}},Dv=function*(e,n){let t=e.byteLength;if(t<n){yield e;return}let r=0,a;for(;r<t;)a=r+n,yield e.slice(r,a),r=a},Mv=async function*(e,n){for await(const t of _v(e))yield*Dv(t,n)},_v=async function*(e){if(e[Symbol.asyncIterator]){yield*e;return}const n=e.getReader();try{for(;;){const{done:t,value:r}=await n.read();if(t)break;yield r}}finally{await n.cancel()}},Yl=(e,n,t,r)=>{const a=Mv(e,n);let s=0,l,c=f=>{l||(l=!0,r&&r(f))};return new ReadableStream({async pull(f){try{const{done:m,value:b}=await a.next();if(m){c(),f.close();return}let g=b.byteLength;if(t){let h=s+=g;t(h)}f.enqueue(new Uint8Array(b))}catch(m){throw c(m),m}},cancel(f){return c(f),a.return()}},{highWaterMark:2})},Wl=64*1024,{isFunction:qr}=L,qv=(({Request:e,Response:n})=>({Request:e,Response:n}))(L.global),{ReadableStream:Kl,TextEncoder:Ql}=L.global,Vl=(e,...n)=>{try{return!!e(...n)}catch{return!1}},Fv=e=>{e=L.merge.call({skipUndefined:!0},qv,e);const{fetch:n,Request:t,Response:r}=e,a=n?qr(n):typeof fetch=="function",s=qr(t),l=qr(r);if(!a)return!1;const c=a&&qr(Kl),f=a&&(typeof Ql=="function"?(C=>w=>C.encode(w))(new Ql):async C=>new Uint8Array(await new t(C).arrayBuffer())),m=s&&c&&Vl(()=>{let C=!1;const w=new t(Be.origin,{body:new Kl,method:"POST",get duplex(){return C=!0,"half"}}).headers.has("Content-Type");return C&&!w}),b=l&&c&&Vl(()=>L.isReadableStream(new r("").body)),g={stream:b&&(C=>C.body)};a&&["text","arrayBuffer","blob","formData","stream"].forEach(C=>{!g[C]&&(g[C]=(w,E)=>{let k=w&&w[C];if(k)return k.call(w);throw new oe(`Response type '${C}' is not supported`,oe.ERR_NOT_SUPPORT,E)})});const h=async C=>{if(C==null)return 0;if(L.isBlob(C))return C.size;if(L.isSpecCompliantForm(C))return(await new t(Be.origin,{method:"POST",body:C}).arrayBuffer()).byteLength;if(L.isArrayBufferView(C)||L.isArrayBuffer(C))return C.byteLength;if(L.isURLSearchParams(C)&&(C=C+""),L.isString(C))return(await f(C)).byteLength},S=async(C,w)=>{const E=L.toFiniteNumber(C.getContentLength());return E??h(w)};return async C=>{let{url:w,method:E,data:k,signal:B,cancelToken:O,timeout:I,onDownloadProgress:_,onUploadProgress:F,responseType:Y,headers:Z,withCredentials:te="same-origin",fetchOptions:H}=zd(C),Q=n||fetch;Y=Y?(Y+"").toLowerCase():"text";let ne=Pv([B,O&&O.toAbortSignal()],I),ee=null;const z=ne&&ne.unsubscribe&&(()=>{ne.unsubscribe()});let j;try{if(F&&m&&E!=="get"&&E!=="head"&&(j=await S(Z,k))!==0){let G=new t(w,{method:"POST",body:k,duplex:"half"}),ae;if(L.isFormData(k)&&(ae=G.headers.get("content-type"))&&Z.setContentType(ae),G.body){const[le,se]=$l(j,Jr(Ul(F)));k=Yl(G.body,Wl,le,se)}}L.isString(te)||(te=te?"include":"omit");const D=s&&"credentials"in t.prototype,N={...H,signal:ne,method:E.toUpperCase(),headers:Z.normalize().toJSON(),body:k,duplex:"half",credentials:D?te:void 0};ee=s&&new t(w,N);let q=await(s?Q(ee,H):Q(w,N));const P=b&&(Y==="stream"||Y==="response");if(b&&(_||P&&z)){const G={};["status","statusText","headers"].forEach(de=>{G[de]=q[de]});const ae=L.toFiniteNumber(q.headers.get("content-length")),[le,se]=_&&$l(ae,Jr(Ul(_),!0))||[];q=new r(Yl(q.body,Wl,le,()=>{se&&se(),z&&z()}),G)}Y=Y||"text";let J=await g[L.findKey(g,Y)||"text"](q,C);return!P&&z&&z(),await new Promise((G,ae)=>{Fd(G,ae,{data:J,headers:Me.from(q.headers),status:q.status,statusText:q.statusText,config:C,request:ee})})}catch(D){throw z&&z(),D&&D.name==="TypeError"&&/Load failed|fetch/i.test(D.message)?Object.assign(new oe("Network Error",oe.ERR_NETWORK,C,ee),{cause:D.cause||D}):oe.from(D,D&&D.code,C,ee)}}},jv=new Map,Nd=e=>{let n=e&&e.env||{};const{fetch:t,Request:r,Response:a}=n,s=[r,a,t];let l=s.length,c=l,f,m,b=jv;for(;c--;)f=s[c],m=b.get(f),m===void 0&&b.set(f,m=c?new Map:Fv(n)),b=m;return m};Nd();const Vo={http:tv,xhr:Rv,fetch:{get:Nd}};L.forEach(Vo,(e,n)=>{if(e){try{Object.defineProperty(e,"name",{value:n})}catch{}Object.defineProperty(e,"adapterName",{value:n})}});const Zl=e=>`- ${e}`,zv=e=>L.isFunction(e)||e===null||e===!1;function Nv(e,n){e=L.isArray(e)?e:[e];const{length:t}=e;let r,a;const s={};for(let l=0;l<t;l++){r=e[l];let c;if(a=r,!zv(r)&&(a=Vo[(c=String(r)).toLowerCase()],a===void 0))throw new oe(`Unknown adapter '${c}'`);if(a&&(L.isFunction(a)||(a=a.get(n))))break;s[c||"#"+l]=a}if(!a){const l=Object.entries(s).map(([f,m])=>`adapter ${f} `+(m===!1?"is not supported by the environment":"is not available in the build"));let c=t?l.length>1?`since :
`+l.map(Zl).join(`
`):" "+Zl(l[0]):"as no adapter specified";throw new oe("There is no suitable adapter to dispatch the request "+c,"ERR_NOT_SUPPORT")}return a}const $d={getAdapter:Nv,adapters:Vo};function za(e){if(e.cancelToken&&e.cancelToken.throwIfRequested(),e.signal&&e.signal.aborted)throw new mt(null,e)}function Xl(e){return za(e),e.headers=Me.from(e.headers),e.data=ja.call(e,e.transformRequest),["post","put","patch"].indexOf(e.method)!==-1&&e.headers.setContentType("application/x-www-form-urlencoded",!1),$d.getAdapter(e.adapter||vr.adapter,e)(e).then(function(r){return za(e),r.data=ja.call(e,e.transformResponse,r),r.headers=Me.from(r.headers),r},function(r){return qd(r)||(za(e),r&&r.response&&(r.response.data=ja.call(e,e.transformResponse,r.response),r.response.headers=Me.from(r.response.headers))),Promise.reject(r)})}const Ud="1.13.2",ha={};["object","boolean","number","function","string","symbol"].forEach((e,n)=>{ha[e]=function(r){return typeof r===e||"a"+(n<1?"n ":" ")+e}});const Jl={};ha.transitional=function(n,t,r){function a(s,l){return"[Axios v"+Ud+"] Transitional option '"+s+"'"+l+(r?". "+r:"")}return(s,l,c)=>{if(n===!1)throw new oe(a(l," has been removed"+(t?" in "+t:"")),oe.ERR_DEPRECATED);return t&&!Jl[l]&&(Jl[l]=!0,console.warn(a(l," has been deprecated since v"+t+" and will be removed in the near future"))),n?n(s,l,c):!0}};ha.spelling=function(n){return(t,r)=>(console.warn(`${r} is likely a misspelling of ${n}`),!0)};function $v(e,n,t){if(typeof e!="object")throw new oe("options must be an object",oe.ERR_BAD_OPTION_VALUE);const r=Object.keys(e);let a=r.length;for(;a-- >0;){const s=r[a],l=n[s];if(l){const c=e[s],f=c===void 0||l(c,s,e);if(f!==!0)throw new oe("option "+s+" must be "+f,oe.ERR_BAD_OPTION_VALUE);continue}if(t!==!0)throw new oe("Unknown option "+s,oe.ERR_BAD_OPTION)}}const Yr={assertOptions:$v,validators:ha},rn=Yr.validators;let _n=class{constructor(n){this.defaults=n||{},this.interceptors={request:new zl,response:new zl}}async request(n,t){try{return await this._request(n,t)}catch(r){if(r instanceof Error){let a={};Error.captureStackTrace?Error.captureStackTrace(a):a=new Error;const s=a.stack?a.stack.replace(/^.+\n/,""):"";try{r.stack?s&&!String(r.stack).endsWith(s.replace(/^.+\n.+\n/,""))&&(r.stack+=`
`+s):r.stack=s}catch{}}throw r}}_request(n,t){typeof n=="string"?(t=t||{},t.url=n):t=n||{},t=zn(this.defaults,t);const{transitional:r,paramsSerializer:a,headers:s}=t;r!==void 0&&Yr.assertOptions(r,{silentJSONParsing:rn.transitional(rn.boolean),forcedJSONParsing:rn.transitional(rn.boolean),clarifyTimeoutError:rn.transitional(rn.boolean)},!1),a!=null&&(L.isFunction(a)?t.paramsSerializer={serialize:a}:Yr.assertOptions(a,{encode:rn.function,serialize:rn.function},!0)),t.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:t.allowAbsoluteUrls=!0),Yr.assertOptions(t,{baseUrl:rn.spelling("baseURL"),withXsrfToken:rn.spelling("withXSRFToken")},!0),t.method=(t.method||this.defaults.method||"get").toLowerCase();let l=s&&L.merge(s.common,s[t.method]);s&&L.forEach(["delete","get","head","post","put","patch","common"],C=>{delete s[C]}),t.headers=Me.concat(l,s);const c=[];let f=!0;this.interceptors.request.forEach(function(w){typeof w.runWhen=="function"&&w.runWhen(t)===!1||(f=f&&w.synchronous,c.unshift(w.fulfilled,w.rejected))});const m=[];this.interceptors.response.forEach(function(w){m.push(w.fulfilled,w.rejected)});let b,g=0,h;if(!f){const C=[Xl.bind(this),void 0];for(C.unshift(...c),C.push(...m),h=C.length,b=Promise.resolve(t);g<h;)b=b.then(C[g++],C[g++]);return b}h=c.length;let S=t;for(;g<h;){const C=c[g++],w=c[g++];try{S=C(S)}catch(E){w.call(this,E);break}}try{b=Xl.call(this,S)}catch(C){return Promise.reject(C)}for(g=0,h=m.length;g<h;)b=b.then(m[g++],m[g++]);return b}getUri(n){n=zn(this.defaults,n);const t=jd(n.baseURL,n.url,n.allowAbsoluteUrls);return Dd(t,n.params,n.paramsSerializer)}};L.forEach(["delete","get","head","options"],function(n){_n.prototype[n]=function(t,r){return this.request(zn(r||{},{method:n,url:t,data:(r||{}).data}))}});L.forEach(["post","put","patch"],function(n){function t(r){return function(s,l,c){return this.request(zn(c||{},{method:n,headers:r?{"Content-Type":"multipart/form-data"}:{},url:s,data:l}))}}_n.prototype[n]=t(),_n.prototype[n+"Form"]=t(!0)});let Uv=class Hd{constructor(n){if(typeof n!="function")throw new TypeError("executor must be a function.");let t;this.promise=new Promise(function(s){t=s});const r=this;this.promise.then(a=>{if(!r._listeners)return;let s=r._listeners.length;for(;s-- >0;)r._listeners[s](a);r._listeners=null}),this.promise.then=a=>{let s;const l=new Promise(c=>{r.subscribe(c),s=c}).then(a);return l.cancel=function(){r.unsubscribe(s)},l},n(function(s,l,c){r.reason||(r.reason=new mt(s,l,c),t(r.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(n){if(this.reason){n(this.reason);return}this._listeners?this._listeners.push(n):this._listeners=[n]}unsubscribe(n){if(!this._listeners)return;const t=this._listeners.indexOf(n);t!==-1&&this._listeners.splice(t,1)}toAbortSignal(){const n=new AbortController,t=r=>{n.abort(r)};return this.subscribe(t),n.signal.unsubscribe=()=>this.unsubscribe(t),n.signal}static source(){let n;return{token:new Hd(function(a){n=a}),cancel:n}}};function Hv(e){return function(t){return e.apply(null,t)}}function Yv(e){return L.isObject(e)&&e.isAxiosError===!0}const ho={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(ho).forEach(([e,n])=>{ho[n]=e});function Yd(e){const n=new _n(e),t=wd(_n.prototype.request,n);return L.extend(t,_n.prototype,n,{allOwnKeys:!0}),L.extend(t,n,null,{allOwnKeys:!0}),t.create=function(a){return Yd(zn(e,a))},t}const ge=Yd(vr);ge.Axios=_n;ge.CanceledError=mt;ge.CancelToken=Uv;ge.isCancel=qd;ge.VERSION=Ud;ge.toFormData=ya;ge.AxiosError=oe;ge.Cancel=ge.CanceledError;ge.all=function(n){return Promise.all(n)};ge.spread=Hv;ge.isAxiosError=Yv;ge.mergeConfig=zn;ge.AxiosHeaders=Me;ge.formToJSON=e=>_d(L.isHTMLForm(e)?new FormData(e):e);ge.getAdapter=$d.getAdapter;ge.HttpStatusCode=ho;ge.default=ge;const{Axios:D1,AxiosError:M1,CanceledError:_1,isCancel:q1,CancelToken:F1,VERSION:j1,all:z1,Cancel:N1,isAxiosError:$1,spread:U1,toFormData:H1,AxiosHeaders:Y1,HttpStatusCode:W1,formToJSON:K1,getAdapter:Q1,mergeConfig:V1}=ge;var Wd={exports:{}};(function(e,n){(function(t,r){e.exports=r()})(self,()=>(()=>{var t={916:(l,c,f)=>{var m=f(471);l.exports=function(b){var g,h="",S=(b=b||{}).video,C=b.options,w=m.$escape,E=b.tran,k=b.icons,B=b.index,O=m.$each;return b.$value,b.$index,h+=`<div class="dplayer-mask"></div>
<div class="dplayer-video-wrap">
    `,g=f(568)(S),h+=g,h+=`
    `,C.logo&&(h+=`
    <div class="dplayer-logo">
        <img src="`,h+=w(C.logo),h+=`">
    </div>
    `),h+=`
    <div class="dplayer-danmaku"`,C.danmaku&&C.danmaku.bottom&&(h+=' style="margin-bottom:',h+=w(C.danmaku.bottom),h+='"'),h+=`>
        <div class="dplayer-danmaku-item dplayer-danmaku-item--demo"></div>
    </div>
    <div class="dplayer-subtitle"></div>
    <div class="dplayer-bezel">
        <span class="dplayer-bezel-icon"></span>
        `,C.danmaku&&(h+=`
        <span class="dplayer-danloading">`,h+=w(E("danmaku-loading")),h+=`</span>
        `),h+=`
        <span class="diplayer-loading-icon">`,h+=k.loading,h+=`</span>
    </div>
</div>
<div class="dplayer-controller-mask"></div>
<div class="dplayer-controller">
    <div class="dplayer-icons dplayer-comment-box">
        <button class="dplayer-icon dplayer-comment-setting-icon" data-balloon="`,h+=w(E("setting")),h+=`" data-balloon-pos="up">
            <span class="dplayer-icon-content">`,h+=k.pallette,h+=`</span>
        </button>
        <div class="dplayer-comment-setting-box">
            <div class="dplayer-comment-setting-color">
                <div class="dplayer-comment-setting-title">`,h+=w(E("set-danmaku-color")),h+=`</div>
                <label>
                    <input type="radio" name="dplayer-danmaku-color-`,h+=w(B),h+=`" value="#fff" checked>
                    <span style="background: #fff;"></span>
                </label>
                <label>
                    <input type="radio" name="dplayer-danmaku-color-`,h+=w(B),h+=`" value="#e54256">
                    <span style="background: #e54256"></span>
                </label>
                <label>
                    <input type="radio" name="dplayer-danmaku-color-`,h+=w(B),h+=`" value="#ffe133">
                    <span style="background: #ffe133"></span>
                </label>
                <label>
                    <input type="radio" name="dplayer-danmaku-color-`,h+=w(B),h+=`" value="#64DD17">
                    <span style="background: #64DD17"></span>
                </label>
                <label>
                    <input type="radio" name="dplayer-danmaku-color-`,h+=w(B),h+=`" value="#39ccff">
                    <span style="background: #39ccff"></span>
                </label>
                <label>
                    <input type="radio" name="dplayer-danmaku-color-`,h+=w(B),h+=`" value="#D500F9">
                    <span style="background: #D500F9"></span>
                </label>
            </div>
            <div class="dplayer-comment-setting-type">
                <div class="dplayer-comment-setting-title">`,h+=w(E("set-danmaku-type")),h+=`</div>
                <label>
                    <input type="radio" name="dplayer-danmaku-type-`,h+=w(B),h+=`" value="1">
                    <span>`,h+=w(E("top")),h+=`</span>
                </label>
                <label>
                    <input type="radio" name="dplayer-danmaku-type-`,h+=w(B),h+=`" value="0" checked>
                    <span>`,h+=w(E("rolling")),h+=`</span>
                </label>
                <label>
                    <input type="radio" name="dplayer-danmaku-type-`,h+=w(B),h+=`" value="2">
                    <span>`,h+=w(E("bottom")),h+=`</span>
                </label>
            </div>
        </div>
        <input class="dplayer-comment-input" type="text" placeholder="`,h+=w(E("input-danmaku-enter")),h+=`" maxlength="30">
        <button class="dplayer-icon dplayer-send-icon" data-balloon="`,h+=w(E("send")),h+=`" data-balloon-pos="up">
            <span class="dplayer-icon-content">`,h+=k.send,h+=`</span>
        </button>
    </div>
    <div class="dplayer-icons dplayer-icons-left">
        <button class="dplayer-icon dplayer-play-icon">
            <span class="dplayer-icon-content">`,h+=k.play,h+=`</span>
        </button>
        <div class="dplayer-volume">
            <button class="dplayer-icon dplayer-volume-icon">
                <span class="dplayer-icon-content">`,h+=k.volumeDown,h+=`</span>
            </button>
            <div class="dplayer-volume-bar-wrap" data-balloon-pos="up">
                <div class="dplayer-volume-bar">
                    <div class="dplayer-volume-bar-inner" style="background: `,h+=w(C.theme),h+=`;">
                        <span class="dplayer-thumb" style="background: `,h+=w(C.theme),h+=`"></span>
                    </div>
                </div>
            </div>
        </div>
        <span class="dplayer-time">
            <span class="dplayer-ptime">0:00</span> /
            <span class="dplayer-dtime">0:00</span>
        </span>
        `,C.live&&(h+=`
        <span class="dplayer-live-badge"><span class="dplayer-live-dot" style="background: `,h+=w(C.theme),h+=';"></span>',h+=w(E("live")),h+=`</span>
        `),h+=`
    </div>
    <div class="dplayer-icons dplayer-icons-right">
        `,C.video.quality&&(h+=`
        <div class="dplayer-quality">
            <button class="dplayer-icon dplayer-quality-icon">`,h+=w(C.video.quality[C.video.defaultQuality].name),h+=`</button>
            <div class="dplayer-quality-mask">
                <div class="dplayer-quality-list">
                `,O(C.video.quality,function(I,_){h+=`
                    <div class="dplayer-quality-item" data-index="`,h+=w(_),h+='">',h+=w(I.name),h+=`</div>
                `}),h+=`
                </div>
            </div>
        </div>
        `),h+=`
        `,C.screenshot&&(h+=`
        <div class="dplayer-icon dplayer-camera-icon" data-balloon="`,h+=w(E("screenshot")),h+=`" data-balloon-pos="up">
            <span class="dplayer-icon-content">`,h+=k.camera,h+=`</span>
        </div>
        `),h+=`
        `,C.airplay&&(h+=`
        <div class="dplayer-icon dplayer-airplay-icon" data-balloon="`,h+=w(E("airplay")),h+=`" data-balloon-pos="up">
            <span class="dplayer-icon-content">`,h+=k.airplay,h+=`</span>
        </div>
        `),h+=`
        `,C.chromecast&&(h+=`
        <div class="dplayer-icon dplayer-chromecast-icon" data-balloon="`,h+=w(E("chromecast")),h+=`" data-balloon-pos="up">
            <span class="dplayer-icon-content">`,h+=k.chromecast,h+=`</span>
        </div>
        `),h+=`
        <div class="dplayer-comment">
            <button class="dplayer-icon dplayer-comment-icon" data-balloon="`,h+=w(E("send-danmaku")),h+=`" data-balloon-pos="up">
                <span class="dplayer-icon-content">`,h+=k.comment,h+=`</span>
            </button>
        </div>
        `,C.subtitle&&(h+=`
        `,typeof C.subtitle.url=="string"?(h+=`
        <div class="dplayer-subtitle-btn">
            <button class="dplayer-icon dplayer-subtitle-icon" data-balloon="`,h+=w(E("hide-subs")),h+=`" data-balloon-pos="up">
                <span class="dplayer-icon-content">`,h+=k.subtitle,h+=`</span>
            </button>
        </div>
        `):(h+=`
        <div class="dplayer-subtitles">
            <button class="dplayer-icon dplayer-subtitles-icon" data-balloon="`,h+=w(E("subtitle")),h+=`" data-balloon-pos="up">
                <span class="dplayer-icon-content">`,h+=k.subtitle,h+=`</span>
            </button>
            <div class="dplayer-subtitles-box">
                <div class="dplayer-subtitles-panel">
                    `,O(C.subtitle.url,function(I,_){h+=`
                        <div class="dplayer-subtitles-item" data-subtitle="`,h+=w(I.url),h+=`">
                            <!-- if lang, show tran(lang). if lang and name, show name + (tran(lang)). if name, show name. off option use lang for translation. -->
                            <span class="dplayer-label">`,h+=w(I.lang?I.name?I.name+" ("+E(I.lang)+")":E(I.lang):I.name),h+=`</span>
                        </div>
                    `}),h+=`
                </div>
            </div>
        </div>
        `),h+=`
        `),h+=`
        <div class="dplayer-setting">
            <button class="dplayer-icon dplayer-setting-icon" data-balloon="`,h+=w(E("setting")),h+=`" data-balloon-pos="up">
                <span class="dplayer-icon-content">`,h+=k.setting,h+=`</span>
            </button>
            <div class="dplayer-setting-box">
                <div class="dplayer-setting-origin-panel">
                    <div class="dplayer-setting-item dplayer-setting-speed">
                        <span class="dplayer-label">`,h+=w(E("speed")),h+=`</span>
                        <div class="dplayer-toggle">`,h+=k.right,h+=`</div>
                    </div>
                    <div class="dplayer-setting-item dplayer-setting-loop">
                        <span class="dplayer-label">`,h+=w(E("loop")),h+=`</span>
                        <div class="dplayer-toggle">
                            <input class="dplayer-toggle-setting-input" type="checkbox" name="dplayer-toggle">
                            <label for="dplayer-toggle"></label>
                        </div>
                    </div>
                    <div class="dplayer-setting-item dplayer-setting-showdan">
                        <span class="dplayer-label">`,h+=w(E("show-danmaku")),h+=`</span>
                        <div class="dplayer-toggle">
                            <input class="dplayer-showdan-setting-input" type="checkbox" name="dplayer-toggle-dan">
                            <label for="dplayer-toggle-dan"></label>
                        </div>
                    </div>
                    <div class="dplayer-setting-item dplayer-setting-danunlimit">
                        <span class="dplayer-label">`,h+=w(E("unlimited-danmaku")),h+=`</span>
                        <div class="dplayer-toggle">
                            <input class="dplayer-danunlimit-setting-input" type="checkbox" name="dplayer-toggle-danunlimit">
                            <label for="dplayer-toggle-danunlimit"></label>
                        </div>
                    </div>
                    <div class="dplayer-setting-item dplayer-setting-danmaku">
                        <span class="dplayer-label">`,h+=w(E("opacity-danmaku")),h+=`</span>
                        <div class="dplayer-danmaku-bar-wrap">
                            <div class="dplayer-danmaku-bar">
                                <div class="dplayer-danmaku-bar-inner">
                                    <span class="dplayer-thumb"></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="dplayer-setting-speed-panel">
                    `,O(C.playbackSpeed,function(I,_){h+=`
                        <div class="dplayer-setting-speed-item" data-speed="`,h+=w(I),h+=`">
                            <span class="dplayer-label">`,h+=w(I===1?E("normal"):I),h+=`</span>
                        </div>
                    `}),h+=`
                </div>
            </div>
        </div>
        <div class="dplayer-full">
            <button class="dplayer-icon dplayer-full-in-icon" data-balloon="`,h+=w(E("web-fullscreen")),h+=`" data-balloon-pos="up">
                <span class="dplayer-icon-content">`,h+=k.fullWeb,h+=`</span>
            </button>
            <button class="dplayer-icon dplayer-full-icon" data-balloon="`,h+=w(E("fullscreen")),h+=`" data-balloon-pos="up">
                <span class="dplayer-icon-content">`,h+=k.full,h+=`</span>
            </button>
        </div>
    </div>
    <div class="dplayer-bar-wrap">
        <div class="dplayer-bar-time hidden">00:00</div>
        <div class="dplayer-bar-preview"></div>
        <div class="dplayer-bar">
            <div class="dplayer-loaded" style="width: 0;"></div>
            <div class="dplayer-played" style="width: 0; background: `,h+=w(C.theme),h+=`">
                <span class="dplayer-thumb" style="background: `,h+=w(C.theme),h+=`"></span>
            </div>
        </div>
    </div>
</div>
<div class="dplayer-info-panel dplayer-info-panel-hide">
    <div class="dplayer-info-panel-close">[x]</div>
    <div class="dplayer-info-panel-item dplayer-info-panel-item-version">
        <span class="dplayer-info-panel-item-title">Player version</span>
        <span class="dplayer-info-panel-item-data"></span>
    </div>
    <div class="dplayer-info-panel-item dplayer-info-panel-item-fps">
        <span class="dplayer-info-panel-item-title">Player FPS</span>
        <span class="dplayer-info-panel-item-data"></span>
    </div>
    <div class="dplayer-info-panel-item dplayer-info-panel-item-type">
        <span class="dplayer-info-panel-item-title">Video type</span>
        <span class="dplayer-info-panel-item-data"></span>
    </div>
    <div class="dplayer-info-panel-item dplayer-info-panel-item-url">
        <span class="dplayer-info-panel-item-title">Video url</span>
        <span class="dplayer-info-panel-item-data"></span>
    </div>
    <div class="dplayer-info-panel-item dplayer-info-panel-item-resolution">
        <span class="dplayer-info-panel-item-title">Video resolution</span>
        <span class="dplayer-info-panel-item-data"></span>
    </div>
    <div class="dplayer-info-panel-item dplayer-info-panel-item-duration">
        <span class="dplayer-info-panel-item-title">Video duration</span>
        <span class="dplayer-info-panel-item-data"></span>
    </div>
    `,C.danmaku&&(h+=`
    <div class="dplayer-info-panel-item dplayer-info-panel-item-danmaku-id">
        <span class="dplayer-info-panel-item-title">Danmaku id</span>
        <span class="dplayer-info-panel-item-data"></span>
    </div>
    <div class="dplayer-info-panel-item dplayer-info-panel-item-danmaku-api">
        <span class="dplayer-info-panel-item-title">Danmaku api</span>
        <span class="dplayer-info-panel-item-data"></span>
    </div>
    <div class="dplayer-info-panel-item dplayer-info-panel-item-danmaku-amount">
        <span class="dplayer-info-panel-item-title">Danmaku amount</span>
        <span class="dplayer-info-panel-item-data"></span>
    </div>
    `),h+=`
</div>
<div class="dplayer-menu">
    `,O(C.contextmenu,function(I,_){h+=`
        <div class="dplayer-menu-item">
            <a`,I.link&&(h+=' target="_blank"'),h+=' href="',h+=w(I.link||"javascript:void(0);"),h+='">',I.key&&(h+=" ",h+=w(E(I.key))),I.text&&(h+=" ",h+=w(I.text)),h+=`</a>
        </div>
    `}),h+=`
</div>
<div class="dplayer-notice-list"></div>
<button class="dplayer-mobile-play">
    `,h+=k.play,h+=`
</button>`}},568:(l,c,f)=>{var m=f(471);l.exports=function(b){var g="",h=(b=b||{}).enableSubtitle,S=b.subtitle,C=b.current,w=b.airplay,E=b.pic,k=m.$escape,B=b.screenshot,O=b.preload,I=b.url;return h=S&&S.type==="webvtt",g+=`
<video
    class="dplayer-video `,C&&(g+="dplayer-video-current"),g+=`"
    webkit-playsinline
    `,w&&(g+=' x-webkit-airplay="allow" '),g+=`
    playsinline
    `,E&&(g+='poster="',g+=k(E),g+='"'),g+=`
    `,(B||h)&&(g+='crossorigin="anonymous"'),g+=`
    `,O&&(g+='preload="',g+=k(O),g+='"'),g+=`
    `,w?g+=`
    nosrc
    `:I&&(g+=`
    src="`,g+=k(I),g+=`"
    `),g+=`
    >
    `,w&&(g+=`
    <source src="`,g+=k(I),g+=`">
    `),g+=`
    `,h&&(g+=`
    <track class="dplayer-subtrack" kind="metadata" default src="`,g+=k(typeof S.url=="string"?S.url:S.url[S.index].url),g+=`"></track>
    `),g+`
</video>`}},49:(l,c,f)=>{f.d(c,{Z:()=>S});var m=f(415),b=f.n(m),g=f(352),h=f.n(g)()(b());h.push([l.id,`:root {
  --balloon-border-radius: 2px;
  --balloon-color: rgba(16, 16, 16, 0.95);
  --balloon-text-color: #fff;
  --balloon-font-size: 12px;
  --balloon-move: 4px; }

button[aria-label][data-balloon-pos] {
  overflow: visible; }

[aria-label][data-balloon-pos] {
  position: relative;
  cursor: pointer; }
  [aria-label][data-balloon-pos]:after {
    opacity: 0;
    pointer-events: none;
    transition: all 0.18s ease-out 0.18s;
    text-indent: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
    font-weight: normal;
    font-style: normal;
    text-shadow: none;
    font-size: 12px;
    font-size: var(--balloon-font-size);
    background: rgba(16, 16, 16, 0.95);
    background: var(--balloon-color);
    border-radius: 2px;
    color: #fff;
    color: var(--balloon-text-color);
    border-radius: var(--balloon-border-radius);
    content: attr(aria-label);
    padding: .5em 1em;
    position: absolute;
    white-space: nowrap;
    z-index: 10; }
  [aria-label][data-balloon-pos]:before {
    width: 0;
    height: 0;
    border: 5px solid transparent;
    border-top-color: rgba(16, 16, 16, 0.95);
    border-top-color: var(--balloon-color);
    opacity: 0;
    pointer-events: none;
    transition: all 0.18s ease-out 0.18s;
    content: "";
    position: absolute;
    z-index: 10; }
  [aria-label][data-balloon-pos]:hover:before, [aria-label][data-balloon-pos]:hover:after, [aria-label][data-balloon-pos][data-balloon-visible]:before, [aria-label][data-balloon-pos][data-balloon-visible]:after, [aria-label][data-balloon-pos]:not([data-balloon-nofocus]):focus:before, [aria-label][data-balloon-pos]:not([data-balloon-nofocus]):focus:after {
    opacity: 1;
    pointer-events: none; }
  [aria-label][data-balloon-pos].font-awesome:after {
    font-family: FontAwesome, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif; }
  [aria-label][data-balloon-pos][data-balloon-break]:after {
    white-space: pre; }
  [aria-label][data-balloon-pos][data-balloon-break][data-balloon-length]:after {
    white-space: pre-line;
    word-break: break-word; }
  [aria-label][data-balloon-pos][data-balloon-blunt]:before, [aria-label][data-balloon-pos][data-balloon-blunt]:after {
    transition: none; }
  [aria-label][data-balloon-pos][data-balloon-pos="up"]:hover:after, [aria-label][data-balloon-pos][data-balloon-pos="up"][data-balloon-visible]:after, [aria-label][data-balloon-pos][data-balloon-pos="down"]:hover:after, [aria-label][data-balloon-pos][data-balloon-pos="down"][data-balloon-visible]:after {
    transform: translate(-50%, 0); }
  [aria-label][data-balloon-pos][data-balloon-pos="up"]:hover:before, [aria-label][data-balloon-pos][data-balloon-pos="up"][data-balloon-visible]:before, [aria-label][data-balloon-pos][data-balloon-pos="down"]:hover:before, [aria-label][data-balloon-pos][data-balloon-pos="down"][data-balloon-visible]:before {
    transform: translate(-50%, 0); }
  [aria-label][data-balloon-pos][data-balloon-pos*="-left"]:after {
    left: 0; }
  [aria-label][data-balloon-pos][data-balloon-pos*="-left"]:before {
    left: 5px; }
  [aria-label][data-balloon-pos][data-balloon-pos*="-right"]:after {
    right: 0; }
  [aria-label][data-balloon-pos][data-balloon-pos*="-right"]:before {
    right: 5px; }
  [aria-label][data-balloon-pos][data-balloon-po*="-left"]:hover:after, [aria-label][data-balloon-pos][data-balloon-po*="-left"][data-balloon-visible]:after, [aria-label][data-balloon-pos][data-balloon-pos*="-right"]:hover:after, [aria-label][data-balloon-pos][data-balloon-pos*="-right"][data-balloon-visible]:after {
    transform: translate(0, 0); }
  [aria-label][data-balloon-pos][data-balloon-po*="-left"]:hover:before, [aria-label][data-balloon-pos][data-balloon-po*="-left"][data-balloon-visible]:before, [aria-label][data-balloon-pos][data-balloon-pos*="-right"]:hover:before, [aria-label][data-balloon-pos][data-balloon-pos*="-right"][data-balloon-visible]:before {
    transform: translate(0, 0); }
  [aria-label][data-balloon-pos][data-balloon-pos^="up"]:before, [aria-label][data-balloon-pos][data-balloon-pos^="up"]:after {
    bottom: 100%;
    transform-origin: top;
    transform: translate(0, 4px);
    transform: translate(0, var(--balloon-move)); }
  [aria-label][data-balloon-pos][data-balloon-pos^="up"]:after {
    margin-bottom: 10px; }
  [aria-label][data-balloon-pos][data-balloon-pos="up"]:before, [aria-label][data-balloon-pos][data-balloon-pos="up"]:after {
    left: 50%;
    transform: translate(-50%, 4px);
    transform: translate(-50%, var(--balloon-move)); }
  [aria-label][data-balloon-pos][data-balloon-pos^="down"]:before, [aria-label][data-balloon-pos][data-balloon-pos^="down"]:after {
    top: 100%;
    transform: translate(0, calc(4px * -1));
    transform: translate(0, calc(var(--balloon-move) * -1)); }
  [aria-label][data-balloon-pos][data-balloon-pos^="down"]:after {
    margin-top: 10px; }
  [aria-label][data-balloon-pos][data-balloon-pos^="down"]:before {
    width: 0;
    height: 0;
    border: 5px solid transparent;
    border-bottom-color: rgba(16, 16, 16, 0.95);
    border-bottom-color: var(--balloon-color); }
  [aria-label][data-balloon-pos][data-balloon-pos="down"]:after, [aria-label][data-balloon-pos][data-balloon-pos="down"]:before {
    left: 50%;
    transform: translate(-50%, calc(4px * -1));
    transform: translate(-50%, calc(var(--balloon-move) * -1)); }
  [aria-label][data-balloon-pos][data-balloon-pos="left"]:hover:after, [aria-label][data-balloon-pos][data-balloon-pos="left"][data-balloon-visible]:after, [aria-label][data-balloon-pos][data-balloon-pos="right"]:hover:after, [aria-label][data-balloon-pos][data-balloon-pos="right"][data-balloon-visible]:after {
    transform: translate(0, -50%); }
  [aria-label][data-balloon-pos][data-balloon-pos="left"]:hover:before, [aria-label][data-balloon-pos][data-balloon-pos="left"][data-balloon-visible]:before, [aria-label][data-balloon-pos][data-balloon-pos="right"]:hover:before, [aria-label][data-balloon-pos][data-balloon-pos="right"][data-balloon-visible]:before {
    transform: translate(0, -50%); }
  [aria-label][data-balloon-pos][data-balloon-pos="left"]:after, [aria-label][data-balloon-pos][data-balloon-pos="left"]:before {
    right: 100%;
    top: 50%;
    transform: translate(4px, -50%);
    transform: translate(var(--balloon-move), -50%); }
  [aria-label][data-balloon-pos][data-balloon-pos="left"]:after {
    margin-right: 10px; }
  [aria-label][data-balloon-pos][data-balloon-pos="left"]:before {
    width: 0;
    height: 0;
    border: 5px solid transparent;
    border-left-color: rgba(16, 16, 16, 0.95);
    border-left-color: var(--balloon-color); }
  [aria-label][data-balloon-pos][data-balloon-pos="right"]:after, [aria-label][data-balloon-pos][data-balloon-pos="right"]:before {
    left: 100%;
    top: 50%;
    transform: translate(calc(4px * -1), -50%);
    transform: translate(calc(var(--balloon-move) * -1), -50%); }
  [aria-label][data-balloon-pos][data-balloon-pos="right"]:after {
    margin-left: 10px; }
  [aria-label][data-balloon-pos][data-balloon-pos="right"]:before {
    width: 0;
    height: 0;
    border: 5px solid transparent;
    border-right-color: rgba(16, 16, 16, 0.95);
    border-right-color: var(--balloon-color); }
  [aria-label][data-balloon-pos][data-balloon-length]:after {
    white-space: normal; }
  [aria-label][data-balloon-pos][data-balloon-length="small"]:after {
    width: 80px; }
  [aria-label][data-balloon-pos][data-balloon-length="medium"]:after {
    width: 150px; }
  [aria-label][data-balloon-pos][data-balloon-length="large"]:after {
    width: 260px; }
  [aria-label][data-balloon-pos][data-balloon-length="xlarge"]:after {
    width: 380px; }
    @media screen and (max-width: 768px) {
      [aria-label][data-balloon-pos][data-balloon-length="xlarge"]:after {
        width: 90vw; } }
  [aria-label][data-balloon-pos][data-balloon-length="fit"]:after {
    width: 100%; }
`,"",{version:3,sources:["webpack://./node_modules/.pnpm/balloon-css@1.2.0/node_modules/balloon-css/balloon.css"],names:[],mappings:"AAAA;EACE,4BAA4B;EAC5B,uCAAuC;EACvC,0BAA0B;EAC1B,yBAAyB;EACzB,mBAAmB,EAAE;;AAEvB;EACE,iBAAiB,EAAE;;AAErB;EACE,kBAAkB;EAClB,eAAe,EAAE;EACjB;IACE,UAAU;IACV,oBAAoB;IACpB,oCAAoC;IACpC,cAAc;IACd,wIAAwI;IACxI,mBAAmB;IACnB,kBAAkB;IAClB,iBAAiB;IACjB,eAAmC;IAAnC,mCAAmC;IACnC,kCAAgC;IAAhC,gCAAgC;IAChC,kBAAkB;IAClB,WAAgC;IAAhC,gCAAgC;IAChC,2CAA2C;IAC3C,yBAAyB;IACzB,iBAAiB;IACjB,kBAAkB;IAClB,mBAAmB;IACnB,WAAW,EAAE;EACf;IACE,QAAQ;IACR,SAAS;IACT,6BAA6B;IAC7B,wCAAsC;IAAtC,sCAAsC;IACtC,UAAU;IACV,oBAAoB;IACpB,oCAAoC;IACpC,WAAW;IACX,kBAAkB;IAClB,WAAW,EAAE;EACf;IACE,UAAU;IACV,oBAAoB,EAAE;EACxB;IACE,qJAAqJ,EAAE;EACzJ;IACE,gBAAgB,EAAE;EACpB;IACE,qBAAqB;IACrB,sBAAsB,EAAE;EAC1B;IACE,gBAAgB,EAAE;EACpB;IACE,6BAA6B,EAAE;EACjC;IACE,6BAA6B,EAAE;EACjC;IACE,OAAO,EAAE;EACX;IACE,SAAS,EAAE;EACb;IACE,QAAQ,EAAE;EACZ;IACE,UAAU,EAAE;EACd;IACE,0BAA0B,EAAE;EAC9B;IACE,0BAA0B,EAAE;EAC9B;IACE,YAAY;IACZ,qBAAqB;IACrB,4BAA4C;IAA5C,4CAA4C,EAAE;EAChD;IACE,mBAAmB,EAAE;EACvB;IACE,SAAS;IACT,+BAA+C;IAA/C,+CAA+C,EAAE;EACnD;IACE,SAAS;IACT,uCAAuD;IAAvD,uDAAuD,EAAE;EAC3D;IACE,gBAAgB,EAAE;EACpB;IACE,QAAQ;IACR,SAAS;IACT,6BAA6B;IAC7B,2CAAyC;IAAzC,yCAAyC,EAAE;EAC7C;IACE,SAAS;IACT,0CAA0D;IAA1D,0DAA0D,EAAE;EAC9D;IACE,6BAA6B,EAAE;EACjC;IACE,6BAA6B,EAAE;EACjC;IACE,WAAW;IACX,QAAQ;IACR,+BAA+C;IAA/C,+CAA+C,EAAE;EACnD;IACE,kBAAkB,EAAE;EACtB;IACE,QAAQ;IACR,SAAS;IACT,6BAA6B;IAC7B,yCAAuC;IAAvC,uCAAuC,EAAE;EAC3C;IACE,UAAU;IACV,QAAQ;IACR,0CAA0D;IAA1D,0DAA0D,EAAE;EAC9D;IACE,iBAAiB,EAAE;EACrB;IACE,QAAQ;IACR,SAAS;IACT,6BAA6B;IAC7B,0CAAwC;IAAxC,wCAAwC,EAAE;EAC5C;IACE,mBAAmB,EAAE;EACvB;IACE,WAAW,EAAE;EACf;IACE,YAAY,EAAE;EAChB;IACE,YAAY,EAAE;EAChB;IACE,YAAY,EAAE;IACd;MACE;QACE,WAAW,EAAE,EAAE;EACrB;IACE,WAAW,EAAE",sourcesContent:[`:root {
  --balloon-border-radius: 2px;
  --balloon-color: rgba(16, 16, 16, 0.95);
  --balloon-text-color: #fff;
  --balloon-font-size: 12px;
  --balloon-move: 4px; }

button[aria-label][data-balloon-pos] {
  overflow: visible; }

[aria-label][data-balloon-pos] {
  position: relative;
  cursor: pointer; }
  [aria-label][data-balloon-pos]:after {
    opacity: 0;
    pointer-events: none;
    transition: all 0.18s ease-out 0.18s;
    text-indent: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
    font-weight: normal;
    font-style: normal;
    text-shadow: none;
    font-size: var(--balloon-font-size);
    background: var(--balloon-color);
    border-radius: 2px;
    color: var(--balloon-text-color);
    border-radius: var(--balloon-border-radius);
    content: attr(aria-label);
    padding: .5em 1em;
    position: absolute;
    white-space: nowrap;
    z-index: 10; }
  [aria-label][data-balloon-pos]:before {
    width: 0;
    height: 0;
    border: 5px solid transparent;
    border-top-color: var(--balloon-color);
    opacity: 0;
    pointer-events: none;
    transition: all 0.18s ease-out 0.18s;
    content: "";
    position: absolute;
    z-index: 10; }
  [aria-label][data-balloon-pos]:hover:before, [aria-label][data-balloon-pos]:hover:after, [aria-label][data-balloon-pos][data-balloon-visible]:before, [aria-label][data-balloon-pos][data-balloon-visible]:after, [aria-label][data-balloon-pos]:not([data-balloon-nofocus]):focus:before, [aria-label][data-balloon-pos]:not([data-balloon-nofocus]):focus:after {
    opacity: 1;
    pointer-events: none; }
  [aria-label][data-balloon-pos].font-awesome:after {
    font-family: FontAwesome, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif; }
  [aria-label][data-balloon-pos][data-balloon-break]:after {
    white-space: pre; }
  [aria-label][data-balloon-pos][data-balloon-break][data-balloon-length]:after {
    white-space: pre-line;
    word-break: break-word; }
  [aria-label][data-balloon-pos][data-balloon-blunt]:before, [aria-label][data-balloon-pos][data-balloon-blunt]:after {
    transition: none; }
  [aria-label][data-balloon-pos][data-balloon-pos="up"]:hover:after, [aria-label][data-balloon-pos][data-balloon-pos="up"][data-balloon-visible]:after, [aria-label][data-balloon-pos][data-balloon-pos="down"]:hover:after, [aria-label][data-balloon-pos][data-balloon-pos="down"][data-balloon-visible]:after {
    transform: translate(-50%, 0); }
  [aria-label][data-balloon-pos][data-balloon-pos="up"]:hover:before, [aria-label][data-balloon-pos][data-balloon-pos="up"][data-balloon-visible]:before, [aria-label][data-balloon-pos][data-balloon-pos="down"]:hover:before, [aria-label][data-balloon-pos][data-balloon-pos="down"][data-balloon-visible]:before {
    transform: translate(-50%, 0); }
  [aria-label][data-balloon-pos][data-balloon-pos*="-left"]:after {
    left: 0; }
  [aria-label][data-balloon-pos][data-balloon-pos*="-left"]:before {
    left: 5px; }
  [aria-label][data-balloon-pos][data-balloon-pos*="-right"]:after {
    right: 0; }
  [aria-label][data-balloon-pos][data-balloon-pos*="-right"]:before {
    right: 5px; }
  [aria-label][data-balloon-pos][data-balloon-po*="-left"]:hover:after, [aria-label][data-balloon-pos][data-balloon-po*="-left"][data-balloon-visible]:after, [aria-label][data-balloon-pos][data-balloon-pos*="-right"]:hover:after, [aria-label][data-balloon-pos][data-balloon-pos*="-right"][data-balloon-visible]:after {
    transform: translate(0, 0); }
  [aria-label][data-balloon-pos][data-balloon-po*="-left"]:hover:before, [aria-label][data-balloon-pos][data-balloon-po*="-left"][data-balloon-visible]:before, [aria-label][data-balloon-pos][data-balloon-pos*="-right"]:hover:before, [aria-label][data-balloon-pos][data-balloon-pos*="-right"][data-balloon-visible]:before {
    transform: translate(0, 0); }
  [aria-label][data-balloon-pos][data-balloon-pos^="up"]:before, [aria-label][data-balloon-pos][data-balloon-pos^="up"]:after {
    bottom: 100%;
    transform-origin: top;
    transform: translate(0, var(--balloon-move)); }
  [aria-label][data-balloon-pos][data-balloon-pos^="up"]:after {
    margin-bottom: 10px; }
  [aria-label][data-balloon-pos][data-balloon-pos="up"]:before, [aria-label][data-balloon-pos][data-balloon-pos="up"]:after {
    left: 50%;
    transform: translate(-50%, var(--balloon-move)); }
  [aria-label][data-balloon-pos][data-balloon-pos^="down"]:before, [aria-label][data-balloon-pos][data-balloon-pos^="down"]:after {
    top: 100%;
    transform: translate(0, calc(var(--balloon-move) * -1)); }
  [aria-label][data-balloon-pos][data-balloon-pos^="down"]:after {
    margin-top: 10px; }
  [aria-label][data-balloon-pos][data-balloon-pos^="down"]:before {
    width: 0;
    height: 0;
    border: 5px solid transparent;
    border-bottom-color: var(--balloon-color); }
  [aria-label][data-balloon-pos][data-balloon-pos="down"]:after, [aria-label][data-balloon-pos][data-balloon-pos="down"]:before {
    left: 50%;
    transform: translate(-50%, calc(var(--balloon-move) * -1)); }
  [aria-label][data-balloon-pos][data-balloon-pos="left"]:hover:after, [aria-label][data-balloon-pos][data-balloon-pos="left"][data-balloon-visible]:after, [aria-label][data-balloon-pos][data-balloon-pos="right"]:hover:after, [aria-label][data-balloon-pos][data-balloon-pos="right"][data-balloon-visible]:after {
    transform: translate(0, -50%); }
  [aria-label][data-balloon-pos][data-balloon-pos="left"]:hover:before, [aria-label][data-balloon-pos][data-balloon-pos="left"][data-balloon-visible]:before, [aria-label][data-balloon-pos][data-balloon-pos="right"]:hover:before, [aria-label][data-balloon-pos][data-balloon-pos="right"][data-balloon-visible]:before {
    transform: translate(0, -50%); }
  [aria-label][data-balloon-pos][data-balloon-pos="left"]:after, [aria-label][data-balloon-pos][data-balloon-pos="left"]:before {
    right: 100%;
    top: 50%;
    transform: translate(var(--balloon-move), -50%); }
  [aria-label][data-balloon-pos][data-balloon-pos="left"]:after {
    margin-right: 10px; }
  [aria-label][data-balloon-pos][data-balloon-pos="left"]:before {
    width: 0;
    height: 0;
    border: 5px solid transparent;
    border-left-color: var(--balloon-color); }
  [aria-label][data-balloon-pos][data-balloon-pos="right"]:after, [aria-label][data-balloon-pos][data-balloon-pos="right"]:before {
    left: 100%;
    top: 50%;
    transform: translate(calc(var(--balloon-move) * -1), -50%); }
  [aria-label][data-balloon-pos][data-balloon-pos="right"]:after {
    margin-left: 10px; }
  [aria-label][data-balloon-pos][data-balloon-pos="right"]:before {
    width: 0;
    height: 0;
    border: 5px solid transparent;
    border-right-color: var(--balloon-color); }
  [aria-label][data-balloon-pos][data-balloon-length]:after {
    white-space: normal; }
  [aria-label][data-balloon-pos][data-balloon-length="small"]:after {
    width: 80px; }
  [aria-label][data-balloon-pos][data-balloon-length="medium"]:after {
    width: 150px; }
  [aria-label][data-balloon-pos][data-balloon-length="large"]:after {
    width: 260px; }
  [aria-label][data-balloon-pos][data-balloon-length="xlarge"]:after {
    width: 380px; }
    @media screen and (max-width: 768px) {
      [aria-label][data-balloon-pos][data-balloon-length="xlarge"]:after {
        width: 90vw; } }
  [aria-label][data-balloon-pos][data-balloon-length="fit"]:after {
    width: 100%; }
`],sourceRoot:""}]);const S=h},685:(l,c,f)=>{f.d(c,{Z:()=>O});var m=f(415),b=f.n(m),g=f(352),h=f.n(g),S=f(49),C=f(80),w=f.n(C),E=new URL(f(831),f.b),k=h()(b());k.i(S.Z);var B=w()(E);k.push([l.id,`@keyframes my-face {
  2% {
    transform: translate(0, 1.5px) rotate(1.5deg);
  }
  4% {
    transform: translate(0, -1.5px) rotate(-0.5deg);
  }
  6% {
    transform: translate(0, 1.5px) rotate(-1.5deg);
  }
  8% {
    transform: translate(0, -1.5px) rotate(-1.5deg);
  }
  10% {
    transform: translate(0, 2.5px) rotate(1.5deg);
  }
  12% {
    transform: translate(0, -0.5px) rotate(1.5deg);
  }
  14% {
    transform: translate(0, -1.5px) rotate(1.5deg);
  }
  16% {
    transform: translate(0, -0.5px) rotate(-1.5deg);
  }
  18% {
    transform: translate(0, 0.5px) rotate(-1.5deg);
  }
  20% {
    transform: translate(0, -1.5px) rotate(2.5deg);
  }
  22% {
    transform: translate(0, 0.5px) rotate(-1.5deg);
  }
  24% {
    transform: translate(0, 1.5px) rotate(1.5deg);
  }
  26% {
    transform: translate(0, 0.5px) rotate(0.5deg);
  }
  28% {
    transform: translate(0, 0.5px) rotate(1.5deg);
  }
  30% {
    transform: translate(0, -0.5px) rotate(2.5deg);
  }
  32% {
    transform: translate(0, 1.5px) rotate(-0.5deg);
  }
  34% {
    transform: translate(0, 1.5px) rotate(-0.5deg);
  }
  36% {
    transform: translate(0, -1.5px) rotate(2.5deg);
  }
  38% {
    transform: translate(0, 1.5px) rotate(-1.5deg);
  }
  40% {
    transform: translate(0, -0.5px) rotate(2.5deg);
  }
  42% {
    transform: translate(0, 2.5px) rotate(-1.5deg);
  }
  44% {
    transform: translate(0, 1.5px) rotate(0.5deg);
  }
  46% {
    transform: translate(0, -1.5px) rotate(2.5deg);
  }
  48% {
    transform: translate(0, -0.5px) rotate(0.5deg);
  }
  50% {
    transform: translate(0, 0.5px) rotate(0.5deg);
  }
  52% {
    transform: translate(0, 2.5px) rotate(2.5deg);
  }
  54% {
    transform: translate(0, -1.5px) rotate(1.5deg);
  }
  56% {
    transform: translate(0, 2.5px) rotate(2.5deg);
  }
  58% {
    transform: translate(0, 0.5px) rotate(2.5deg);
  }
  60% {
    transform: translate(0, 2.5px) rotate(2.5deg);
  }
  62% {
    transform: translate(0, -0.5px) rotate(2.5deg);
  }
  64% {
    transform: translate(0, -0.5px) rotate(1.5deg);
  }
  66% {
    transform: translate(0, 1.5px) rotate(-0.5deg);
  }
  68% {
    transform: translate(0, -1.5px) rotate(-0.5deg);
  }
  70% {
    transform: translate(0, 1.5px) rotate(0.5deg);
  }
  72% {
    transform: translate(0, 2.5px) rotate(1.5deg);
  }
  74% {
    transform: translate(0, -0.5px) rotate(0.5deg);
  }
  76% {
    transform: translate(0, -0.5px) rotate(2.5deg);
  }
  78% {
    transform: translate(0, -0.5px) rotate(1.5deg);
  }
  80% {
    transform: translate(0, 1.5px) rotate(1.5deg);
  }
  82% {
    transform: translate(0, -0.5px) rotate(0.5deg);
  }
  84% {
    transform: translate(0, 1.5px) rotate(2.5deg);
  }
  86% {
    transform: translate(0, -1.5px) rotate(-1.5deg);
  }
  88% {
    transform: translate(0, -0.5px) rotate(2.5deg);
  }
  90% {
    transform: translate(0, 2.5px) rotate(-0.5deg);
  }
  92% {
    transform: translate(0, 0.5px) rotate(-0.5deg);
  }
  94% {
    transform: translate(0, 2.5px) rotate(0.5deg);
  }
  96% {
    transform: translate(0, -0.5px) rotate(1.5deg);
  }
  98% {
    transform: translate(0, -1.5px) rotate(-0.5deg);
  }
  0%,
  100% {
    transform: translate(0, 0) rotate(0deg);
  }
}
.dplayer {
  position: relative;
  overflow: hidden;
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
  line-height: 1;
}
.dplayer * {
  box-sizing: content-box;
}
.dplayer svg {
  width: 100%;
  height: 100%;
}
.dplayer svg path,
.dplayer svg circle {
  fill: #fff;
}
.dplayer:-webkit-full-screen {
  width: 100%;
  height: 100%;
  background: #000;
  position: fixed;
  z-index: 100000;
  left: 0;
  top: 0;
  margin: 0;
  padding: 0;
  transform: translate(0, 0);
}
.dplayer.dplayer-no-danmaku .dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box .dplayer-setting-showdan,
.dplayer.dplayer-no-danmaku .dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box .dplayer-setting-danmaku,
.dplayer.dplayer-no-danmaku .dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box .dplayer-setting-danunlimit {
  display: none;
}
.dplayer.dplayer-no-danmaku .dplayer-controller .dplayer-icons .dplayer-comment {
  display: none;
}
.dplayer.dplayer-no-danmaku .dplayer-danmaku {
  display: none;
}
.dplayer.dplayer-live .dplayer-time {
  display: none;
}
.dplayer.dplayer-live .dplayer-bar-wrap {
  display: none;
}
.dplayer.dplayer-live .dplayer-setting-speed {
  display: none;
}
.dplayer.dplayer-live .dplayer-setting-loop {
  display: none;
}
.dplayer.dplayer-live.dplayer-no-danmaku .dplayer-setting {
  display: none;
}
.dplayer.dplayer-arrow .dplayer-danmaku {
  font-size: 18px;
}
.dplayer.dplayer-arrow .dplayer-icon {
  margin: 0 -3px;
}
.dplayer.dplayer-playing .dplayer-danmaku .dplayer-danmaku-move {
  animation-play-state: running;
}
@media (min-width: 900px) {
  .dplayer.dplayer-playing .dplayer-controller-mask {
    opacity: 0;
  }
  .dplayer.dplayer-playing .dplayer-controller {
    opacity: 0;
  }
  .dplayer.dplayer-playing:hover .dplayer-controller-mask {
    opacity: 1;
  }
  .dplayer.dplayer-playing:hover .dplayer-controller {
    opacity: 1;
  }
}
.dplayer.dplayer-loading .dplayer-bezel .diplayer-loading-icon {
  display: block;
}
.dplayer.dplayer-loading .dplayer-danmaku,
.dplayer.dplayer-paused .dplayer-danmaku,
.dplayer.dplayer-loading .dplayer-danmaku-move,
.dplayer.dplayer-paused .dplayer-danmaku-move {
  animation-play-state: paused;
}
.dplayer.dplayer-hide-controller {
  cursor: none;
}
.dplayer.dplayer-hide-controller .dplayer-controller-mask {
  opacity: 0;
  transform: translateY(100%);
}
.dplayer.dplayer-hide-controller .dplayer-controller {
  opacity: 0;
  transform: translateY(100%);
}
.dplayer.dplayer-show-controller .dplayer-controller-mask {
  opacity: 1;
}
.dplayer.dplayer-show-controller .dplayer-controller {
  opacity: 1;
}
.dplayer.dplayer-fulled {
  width: 100% !important;
  height: 100% !important;
}
.dplayer.dplayer-fulled {
  position: fixed;
  z-index: 100000;
  left: 0;
  top: 0;
}
.dplayer.dplayer-mobile .dplayer-controller .dplayer-icons .dplayer-volume,
.dplayer.dplayer-mobile .dplayer-controller .dplayer-icons .dplayer-camera-icon,
.dplayer.dplayer-mobile .dplayer-controller .dplayer-icons .dplayer-airplay-icon,
.dplayer.dplayer-mobile .dplayer-controller .dplayer-icons .dplayer-chromecast-icon,
.dplayer.dplayer-mobile .dplayer-controller .dplayer-icons .dplayer-play-icon {
  display: none;
}
.dplayer.dplayer-mobile .dplayer-controller .dplayer-icons .dplayer-full .dplayer-full-in-icon {
  position: static;
  display: inline-block;
}
.dplayer.dplayer-mobile .dplayer-bar-time {
  display: none;
}
.dplayer.dplayer-mobile.dplayer-hide-controller .dplayer-mobile-play {
  display: none;
}
.dplayer.dplayer-mobile .dplayer-mobile-play {
  display: block;
}
.dplayer-web-fullscreen-fix {
  position: fixed;
  top: 0;
  left: 0;
  margin: 0;
  padding: 0;
}
[data-balloon]:before {
  display: none;
}
[data-balloon]:after {
  padding: 0.3em 0.7em;
  background: rgba(17, 17, 17, 0.7);
}
[data-balloon][data-balloon-pos="up"]:after {
  margin-bottom: 0;
}
.dplayer-bezel {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  font-size: 22px;
  color: #fff;
  pointer-events: none;
}
.dplayer-bezel .dplayer-bezel-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  margin: -26px 0 0 -26px;
  height: 52px;
  width: 52px;
  padding: 12px;
  box-sizing: border-box;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
}
.dplayer-bezel .dplayer-bezel-icon.dplayer-bezel-transition {
  animation: bezel-hide 0.5s linear;
}
@keyframes bezel-hide {
  from {
    opacity: 1;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(2);
  }
}
.dplayer-bezel .dplayer-danloading {
  position: absolute;
  top: 50%;
  margin-top: -7px;
  width: 100%;
  text-align: center;
  font-size: 14px;
  line-height: 14px;
  animation: my-face 5s infinite ease-in-out;
}
.dplayer-bezel .diplayer-loading-icon {
  display: none;
  position: absolute;
  top: 50%;
  left: 50%;
  margin: -18px 0 0 -18px;
  height: 36px;
  width: 36px;
  pointer-events: none;
}
.dplayer-bezel .diplayer-loading-icon .diplayer-loading-hide {
  display: none;
}
.dplayer-bezel .diplayer-loading-icon .diplayer-loading-dot {
  animation: diplayer-loading-dot-fade 0.8s ease infinite;
  opacity: 0;
  transform-origin: 4px 4px;
}
.dplayer-bezel .diplayer-loading-icon .diplayer-loading-dot.diplayer-loading-dot-1 {
  animation-delay: 0.1s;
}
.dplayer-bezel .diplayer-loading-icon .diplayer-loading-dot.diplayer-loading-dot-2 {
  animation-delay: 0.2s;
}
.dplayer-bezel .diplayer-loading-icon .diplayer-loading-dot.diplayer-loading-dot-3 {
  animation-delay: 0.3s;
}
.dplayer-bezel .diplayer-loading-icon .diplayer-loading-dot.diplayer-loading-dot-4 {
  animation-delay: 0.4s;
}
.dplayer-bezel .diplayer-loading-icon .diplayer-loading-dot.diplayer-loading-dot-5 {
  animation-delay: 0.5s;
}
.dplayer-bezel .diplayer-loading-icon .diplayer-loading-dot.diplayer-loading-dot-6 {
  animation-delay: 0.6s;
}
.dplayer-bezel .diplayer-loading-icon .diplayer-loading-dot.diplayer-loading-dot-7 {
  animation-delay: 0.7s;
}
@keyframes diplayer-loading-dot-fade {
  0% {
    opacity: 0.7;
    transform: scale(1.2, 1.2);
  }
  50% {
    opacity: 0.25;
    transform: scale(0.9, 0.9);
  }
  to {
    opacity: 0.25;
    transform: scale(0.85, 0.85);
  }
}
.dplayer-controller-mask {
  background: url(`+B+`) repeat-x bottom;
  height: 98px;
  width: 100%;
  position: absolute;
  bottom: 0;
  transition: all 0.3s ease;
}
.dplayer-controller {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 41px;
  padding: 0 20px;
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
  transition: all 0.3s ease;
}
.dplayer-controller.dplayer-controller-comment .dplayer-icons {
  display: none;
}
.dplayer-controller.dplayer-controller-comment .dplayer-icons.dplayer-comment-box {
  display: block;
}
.dplayer-controller .dplayer-bar-wrap {
  padding: 5px 0;
  cursor: pointer;
  position: absolute;
  bottom: 33px;
  width: calc(100% - 40px);
  height: 3px;
}
.dplayer-controller .dplayer-bar-wrap:hover .dplayer-bar .dplayer-played .dplayer-thumb {
  transform: scale(1);
}
.dplayer-controller .dplayer-bar-wrap:hover .dplayer-highlight {
  display: block;
  width: 8px;
  transform: translateX(-4px);
  top: 4px;
  height: 40%;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-highlight {
  z-index: 12;
  position: absolute;
  top: 5px;
  width: 6px;
  height: 20%;
  border-radius: 6px;
  background-color: #fff;
  text-align: center;
  transform: translateX(-3px);
  transition: all 0.2s ease-in-out;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-highlight:hover .dplayer-highlight-text {
  display: block;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-highlight:hover ~ .dplayer-bar-preview {
  opacity: 0;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-highlight:hover ~ .dplayer-bar-time {
  opacity: 0;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-highlight .dplayer-highlight-text {
  display: none;
  position: absolute;
  left: 50%;
  top: -24px;
  padding: 5px 8px;
  background-color: rgba(0, 0, 0, 0.62);
  color: #fff;
  border-radius: 4px;
  font-size: 12px;
  white-space: nowrap;
  transform: translateX(-50%);
}
.dplayer-controller .dplayer-bar-wrap .dplayer-bar-preview {
  position: absolute;
  background: #fff;
  pointer-events: none;
  display: none;
  background-size: 16000px 100%;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-bar-preview-canvas {
  position: absolute;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-bar-time {
  position: absolute;
  left: 0px;
  top: -20px;
  border-radius: 4px;
  padding: 5px 7px;
  background-color: rgba(0, 0, 0, 0.62);
  color: #fff;
  font-size: 12px;
  text-align: center;
  opacity: 1;
  transition: opacity 0.1s ease-in-out;
  word-wrap: normal;
  word-break: normal;
  z-index: 2;
  pointer-events: none;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-bar-time.hidden {
  opacity: 0;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-bar {
  position: relative;
  height: 3px;
  width: 100%;
  background: rgba(255, 255, 255, 0.2);
  cursor: pointer;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-bar .dplayer-loaded {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.4);
  height: 3px;
  transition: all 0.5s ease;
  will-change: width;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-bar .dplayer-played {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  height: 3px;
  will-change: width;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-bar .dplayer-played .dplayer-thumb {
  position: absolute;
  top: 0;
  right: 5px;
  margin-top: -4px;
  margin-right: -10px;
  height: 11px;
  width: 11px;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  transform: scale(0);
}
.dplayer-controller .dplayer-icons {
  height: 38px;
  position: absolute;
  bottom: 0;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box {
  display: none;
  position: absolute;
  transition: all 0.3s ease-in-out;
  z-index: 2;
  height: 38px;
  bottom: 0;
  left: 20px;
  right: 20px;
  color: #fff;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-icon {
  padding: 7px;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-icon {
  position: absolute;
  left: 0;
  top: 0;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-send-icon {
  position: absolute;
  right: 0;
  top: 0;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box {
  position: absolute;
  background: rgba(28, 28, 28, 0.9);
  bottom: 41px;
  left: 0;
  box-shadow: 0 0 25px rgba(0, 0, 0, 0.3);
  border-radius: 4px;
  padding: 10px 10px 16px;
  font-size: 14px;
  width: 204px;
  transition: all 0.3s ease-in-out;
  transform: scale(0);
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box.dplayer-comment-setting-open {
  transform: scale(1);
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box input[type=radio] {
  display: none;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box label {
  cursor: pointer;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-title {
  font-size: 13px;
  color: #fff;
  line-height: 30px;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-type {
  font-size: 0;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-type .dplayer-comment-setting-title {
  margin-bottom: 6px;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-type label:nth-child(2) span {
  border-radius: 4px 0 0 4px;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-type label:nth-child(4) span {
  border-radius: 0 4px 4px 0;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-type span {
  width: 33%;
  padding: 4px 6px;
  line-height: 16px;
  display: inline-block;
  font-size: 12px;
  color: #fff;
  border: 1px solid #fff;
  margin-right: -1px;
  box-sizing: border-box;
  text-align: center;
  cursor: pointer;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-type input:checked + span {
  background: #E4E4E6;
  color: #1c1c1c;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-color {
  font-size: 0;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-color label {
  font-size: 0;
  padding: 6px;
  display: inline-block;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-color span {
  width: 22px;
  height: 22px;
  display: inline-block;
  border-radius: 50%;
  box-sizing: border-box;
  cursor: pointer;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-color span:hover {
  animation: my-face 5s infinite ease-in-out;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-input {
  outline: none;
  border: none;
  padding: 8px 31px;
  font-size: 14px;
  line-height: 18px;
  text-align: center;
  border-radius: 4px;
  background: none;
  margin: 0;
  height: 100%;
  box-sizing: border-box;
  width: 100%;
  color: #fff;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-input::-moz-placeholder {
  color: #fff;
  opacity: 0.8;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-input::placeholder {
  color: #fff;
  opacity: 0.8;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-input::-ms-clear {
  display: none;
}
.dplayer-controller .dplayer-icons.dplayer-icons-left .dplayer-icon {
  padding: 7px;
}
.dplayer-controller .dplayer-icons.dplayer-icons-right {
  right: 20px;
}
.dplayer-controller .dplayer-icons.dplayer-icons-right .dplayer-icon {
  padding: 8px;
}
.dplayer-controller .dplayer-icons .dplayer-time,
.dplayer-controller .dplayer-icons .dplayer-live-badge {
  line-height: 38px;
  color: #eee;
  text-shadow: 0 0 2px rgba(0, 0, 0, 0.5);
  vertical-align: middle;
  font-size: 13px;
  cursor: default;
}
.dplayer-controller .dplayer-icons .dplayer-live-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  vertical-align: 4%;
  margin-right: 5px;
  content: '';
  border-radius: 6px;
}
.dplayer-controller .dplayer-icons .dplayer-icon {
  width: 40px;
  height: 100%;
  border: none;
  background-color: transparent;
  outline: none;
  cursor: pointer;
  vertical-align: middle;
  box-sizing: border-box;
  display: inline-block;
}
.dplayer-controller .dplayer-icons .dplayer-icon .dplayer-icon-content {
  transition: all 0.2s ease-in-out;
  opacity: 0.8;
}
.dplayer-controller .dplayer-icons .dplayer-icon:hover .dplayer-icon-content {
  opacity: 1;
}
.dplayer-controller .dplayer-icons .dplayer-icon.dplayer-quality-icon {
  color: #fff;
  width: auto;
  line-height: 22px;
  font-size: 14px;
}
.dplayer-controller .dplayer-icons .dplayer-icon.dplayer-comment-icon {
  padding: 10px 9px 9px;
}
.dplayer-controller .dplayer-icons .dplayer-icon.dplayer-setting-icon {
  padding-top: 8.5px;
}
.dplayer-controller .dplayer-icons .dplayer-icon.dplayer-volume-icon {
  width: 43px;
}
.dplayer-controller .dplayer-icons .dplayer-volume {
  position: relative;
  display: inline-block;
  cursor: pointer;
  height: 100%;
}
.dplayer-controller .dplayer-icons .dplayer-volume:hover .dplayer-volume-bar-wrap .dplayer-volume-bar {
  width: 45px;
}
.dplayer-controller .dplayer-icons .dplayer-volume:hover .dplayer-volume-bar-wrap .dplayer-volume-bar .dplayer-volume-bar-inner .dplayer-thumb {
  transform: scale(1);
}
.dplayer-controller .dplayer-icons .dplayer-volume.dplayer-volume-active .dplayer-volume-bar-wrap .dplayer-volume-bar {
  width: 45px;
}
.dplayer-controller .dplayer-icons .dplayer-volume.dplayer-volume-active .dplayer-volume-bar-wrap .dplayer-volume-bar .dplayer-volume-bar-inner .dplayer-thumb {
  transform: scale(1);
}
.dplayer-controller .dplayer-icons .dplayer-volume .dplayer-volume-bar-wrap {
  display: inline-block;
  margin: 0 10px 0 -5px;
  vertical-align: middle;
  height: 100%;
}
.dplayer-controller .dplayer-icons .dplayer-volume .dplayer-volume-bar-wrap .dplayer-volume-bar {
  position: relative;
  top: 17px;
  width: 0;
  height: 3px;
  background: #aaa;
  transition: all 0.3s ease-in-out;
}
.dplayer-controller .dplayer-icons .dplayer-volume .dplayer-volume-bar-wrap .dplayer-volume-bar .dplayer-volume-bar-inner {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 100%;
  transition: all 0.1s ease;
  will-change: width;
}
.dplayer-controller .dplayer-icons .dplayer-volume .dplayer-volume-bar-wrap .dplayer-volume-bar .dplayer-volume-bar-inner .dplayer-thumb {
  position: absolute;
  top: 0;
  right: 5px;
  margin-top: -4px;
  margin-right: -10px;
  height: 11px;
  width: 11px;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  transform: scale(0);
}
.dplayer-controller .dplayer-icons .dplayer-subtitle-btn {
  display: inline-block;
  height: 100%;
}
.dplayer-controller .dplayer-icons .dplayer-subtitles {
  display: inline-block;
  height: 100%;
}
.dplayer-controller .dplayer-icons .dplayer-subtitles .dplayer-subtitles-box {
  position: absolute;
  right: 0;
  bottom: 50px;
  transform: scale(0);
  width: -moz-fit-content;
  width: fit-content;
  max-width: 240px;
  min-width: 120px;
  border-radius: 2px;
  background: rgba(28, 28, 28, 0.9);
  padding: 7px 0;
  transition: all 0.3s ease-in-out;
  overflow: auto;
  z-index: 2;
}
.dplayer-controller .dplayer-icons .dplayer-subtitles .dplayer-subtitles-box.dplayer-subtitles-panel {
  display: block;
}
.dplayer-controller .dplayer-icons .dplayer-subtitles .dplayer-subtitles-box.dplayer-subtitles-box-open {
  transform: scale(1);
}
.dplayer-controller .dplayer-icons .dplayer-subtitles .dplayer-subtitles-item {
  height: 30px;
  padding: 5px 10px;
  box-sizing: border-box;
  cursor: pointer;
  position: relative;
}
.dplayer-controller .dplayer-icons .dplayer-subtitles .dplayer-subtitles-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
}
.dplayer-controller .dplayer-icons .dplayer-setting {
  display: inline-block;
  height: 100%;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box {
  position: absolute;
  right: 0;
  bottom: 50px;
  transform: scale(0);
  width: 150px;
  border-radius: 2px;
  background: rgba(28, 28, 28, 0.9);
  padding: 7px 0;
  transition: all 0.3s ease-in-out;
  overflow: hidden;
  z-index: 2;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box > div {
  display: none;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box > div.dplayer-setting-origin-panel {
  display: block;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box.dplayer-setting-box-open {
  transform: scale(1);
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box.dplayer-setting-box-narrow {
  width: 70px;
  text-align: center;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box.dplayer-setting-box-speed .dplayer-setting-origin-panel {
  display: none;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box.dplayer-setting-box-speed .dplayer-setting-speed-panel {
  display: block;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-item,
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-speed-item {
  height: 30px;
  padding: 5px 10px;
  box-sizing: border-box;
  cursor: pointer;
  position: relative;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-item:hover,
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-speed-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-danmaku {
  padding: 5px 0;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-danmaku .dplayer-label {
  padding: 0 10px;
  display: inline;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-danmaku:hover .dplayer-label {
  display: none;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-danmaku:hover .dplayer-danmaku-bar-wrap {
  display: inline-block;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-danmaku.dplayer-setting-danmaku-active .dplayer-label {
  display: none;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-danmaku.dplayer-setting-danmaku-active .dplayer-danmaku-bar-wrap {
  display: inline-block;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-danmaku .dplayer-danmaku-bar-wrap {
  padding: 0 10px;
  box-sizing: border-box;
  display: none;
  vertical-align: middle;
  height: 100%;
  width: 100%;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-danmaku .dplayer-danmaku-bar-wrap .dplayer-danmaku-bar {
  position: relative;
  top: 8.5px;
  width: 100%;
  height: 3px;
  background: #fff;
  transition: all 0.3s ease-in-out;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-danmaku .dplayer-danmaku-bar-wrap .dplayer-danmaku-bar .dplayer-danmaku-bar-inner {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 100%;
  transition: all 0.1s ease;
  background: #aaa;
  will-change: width;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-danmaku .dplayer-danmaku-bar-wrap .dplayer-danmaku-bar .dplayer-danmaku-bar-inner .dplayer-thumb {
  position: absolute;
  top: 0;
  right: 5px;
  margin-top: -4px;
  margin-right: -10px;
  height: 11px;
  width: 11px;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  background: #aaa;
}
.dplayer-controller .dplayer-icons .dplayer-full {
  display: inline-block;
  height: 100%;
  position: relative;
}
.dplayer-controller .dplayer-icons .dplayer-full:hover .dplayer-full-in-icon {
  display: block;
}
.dplayer-controller .dplayer-icons .dplayer-full .dplayer-full-in-icon {
  position: absolute;
  top: -30px;
  z-index: 1;
  display: none;
}
.dplayer-controller .dplayer-icons .dplayer-quality {
  position: relative;
  display: inline-block;
  height: 100%;
  z-index: 2;
}
.dplayer-controller .dplayer-icons .dplayer-quality:hover .dplayer-quality-list {
  display: block;
}
.dplayer-controller .dplayer-icons .dplayer-quality:hover .dplayer-quality-mask {
  display: block;
}
.dplayer-controller .dplayer-icons .dplayer-quality .dplayer-quality-mask {
  display: none;
  position: absolute;
  bottom: 38px;
  left: -18px;
  width: 80px;
  padding-bottom: 12px;
}
.dplayer-controller .dplayer-icons .dplayer-quality .dplayer-quality-list {
  display: none;
  font-size: 12px;
  width: 80px;
  border-radius: 2px;
  background: rgba(28, 28, 28, 0.9);
  padding: 5px 0;
  transition: all 0.3s ease-in-out;
  overflow: hidden;
  color: #fff;
  text-align: center;
}
.dplayer-controller .dplayer-icons .dplayer-quality .dplayer-quality-item {
  height: 25px;
  box-sizing: border-box;
  cursor: pointer;
  line-height: 25px;
}
.dplayer-controller .dplayer-icons .dplayer-quality .dplayer-quality-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
}
.dplayer-controller .dplayer-icons .dplayer-comment {
  display: inline-block;
  height: 100%;
}
.dplayer-controller .dplayer-icons .dplayer-label {
  color: #eee;
  font-size: 13px;
  display: inline-block;
  vertical-align: middle;
  white-space: nowrap;
}
.dplayer-controller .dplayer-icons .dplayer-toggle {
  width: 32px;
  height: 20px;
  text-align: center;
  font-size: 0;
  vertical-align: middle;
  position: absolute;
  top: 5px;
  right: 10px;
}
.dplayer-controller .dplayer-icons .dplayer-toggle input {
  max-height: 0;
  max-width: 0;
  display: none;
}
.dplayer-controller .dplayer-icons .dplayer-toggle input + label {
  display: inline-block;
  position: relative;
  box-shadow: #dfdfdf 0 0 0 0 inset;
  border: 1px solid #dfdfdf;
  height: 20px;
  width: 32px;
  border-radius: 10px;
  box-sizing: border-box;
  cursor: pointer;
  transition: 0.2s ease-in-out;
}
.dplayer-controller .dplayer-icons .dplayer-toggle input + label:before {
  content: "";
  position: absolute;
  display: block;
  height: 18px;
  width: 18px;
  top: 0;
  left: 0;
  border-radius: 15px;
  transition: 0.2s ease-in-out;
}
.dplayer-controller .dplayer-icons .dplayer-toggle input + label:after {
  content: "";
  position: absolute;
  display: block;
  left: 0;
  top: 0;
  border-radius: 15px;
  background: #fff;
  transition: 0.2s ease-in-out;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
  height: 18px;
  width: 18px;
}
.dplayer-controller .dplayer-icons .dplayer-toggle input:checked + label {
  border-color: rgba(255, 255, 255, 0.5);
}
.dplayer-controller .dplayer-icons .dplayer-toggle input:checked + label:before {
  width: 30px;
  background: rgba(255, 255, 255, 0.5);
}
.dplayer-controller .dplayer-icons .dplayer-toggle input:checked + label:after {
  left: 12px;
}
.dplayer-mobile-play {
  display: none;
  width: 50px;
  height: 50px;
  border: none;
  background-color: transparent;
  outline: none;
  cursor: pointer;
  box-sizing: border-box;
  bottom: 0;
  opacity: 0.8;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
}
.dplayer-danmaku {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  font-size: 22px;
  color: #fff;
}
.dplayer-danmaku .dplayer-danmaku-item {
  display: inline-block;
  pointer-events: none;
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
  cursor: default;
  white-space: nowrap;
  text-shadow: 0.5px 0.5px 0.5px rgba(0, 0, 0, 0.5);
}
.dplayer-danmaku .dplayer-danmaku-item--demo {
  position: absolute;
  visibility: hidden;
}
.dplayer-danmaku .dplayer-danmaku-right {
  position: absolute;
  right: 0;
  transform: translateX(100%);
}
.dplayer-danmaku .dplayer-danmaku-right.dplayer-danmaku-move {
  will-change: transform;
  animation-name: 'danmaku';
  animation-timing-function: linear;
  animation-play-state: paused;
}
@keyframes danmaku {
  from {
    transform: translateX(100%);
  }
}
.dplayer-danmaku .dplayer-danmaku-top,
.dplayer-danmaku .dplayer-danmaku-bottom {
  position: absolute;
  width: 100%;
  text-align: center;
  visibility: hidden;
}
.dplayer-danmaku .dplayer-danmaku-top.dplayer-danmaku-move,
.dplayer-danmaku .dplayer-danmaku-bottom.dplayer-danmaku-move {
  will-change: visibility;
  animation-name: 'danmaku-center';
  animation-timing-function: linear;
  animation-play-state: paused;
}
@keyframes danmaku-center {
  from {
    visibility: visible;
  }
  to {
    visibility: visible;
  }
}
.dplayer-logo {
  pointer-events: none;
  position: absolute;
  left: 20px;
  top: 20px;
  max-width: 50px;
  max-height: 50px;
}
.dplayer-logo img {
  max-width: 100%;
  max-height: 100%;
  background: none;
}
.dplayer-menu {
  position: absolute;
  width: 170px;
  border-radius: 2px;
  background: rgba(28, 28, 28, 0.85);
  padding: 5px 0;
  overflow: hidden;
  z-index: 3;
  display: none;
}
.dplayer-menu.dplayer-menu-show {
  display: block;
}
.dplayer-menu .dplayer-menu-item {
  height: 30px;
  box-sizing: border-box;
  cursor: pointer;
}
.dplayer-menu .dplayer-menu-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
}
.dplayer-menu .dplayer-menu-item a {
  padding: 0 10px;
  line-height: 30px;
  color: #eee;
  font-size: 13px;
  display: inline-block;
  vertical-align: middle;
  width: 100%;
  box-sizing: border-box;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.dplayer-menu .dplayer-menu-item a:hover {
  text-decoration: none;
}
.dplayer-notice-list {
  position: absolute;
  bottom: 60px;
  left: 20px;
}
.dplayer-notice-list .dplayer-notice {
  border-radius: 2px;
  background: rgba(28, 28, 28, 0.9);
  transition: all 0.3s ease-in-out;
  overflow: hidden;
  color: #fff;
  display: table;
  pointer-events: none;
  animation: showNotice 0.3s ease 1 forwards;
}
.dplayer-notice-list .remove-notice {
  animation: removeNotice 0.3s ease 1 forwards;
}
@keyframes showNotice {
  from {
    padding: 0;
    font-size: 0;
    margin-top: 0;
  }
  to {
    padding: 7px 20px;
    font-size: 14px;
    margin-top: 5px;
  }
}
@keyframes removeNotice {
  0% {
    padding: 7px 20px;
    font-size: 14px;
    margin-top: 5px;
  }
  20% {
    font-size: 12px;
  }
  21% {
    font-size: 0;
    padding: 7px 10px;
  }
  100% {
    padding: 0;
    margin-top: 0;
    font-size: 0;
  }
}
.dplayer-subtitle {
  position: absolute;
  bottom: 40px;
  width: 90%;
  left: 5%;
  text-align: center;
  color: #fff;
  text-shadow: 0.5px 0.5px 0.5px rgba(0, 0, 0, 0.5);
  font-size: 20px;
}
.dplayer-subtitle.dplayer-subtitle-hide {
  display: none;
}
.dplayer-mask {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1;
  display: none;
}
.dplayer-mask.dplayer-mask-show {
  display: block;
}
.dplayer-video-wrap {
  position: relative;
  background: #000;
  font-size: 0;
  width: 100%;
  height: 100%;
}
.dplayer-video-wrap .dplayer-video {
  width: 100%;
  height: 100%;
  display: none;
}
.dplayer-video-wrap .dplayer-video-current {
  display: block;
}
.dplayer-video-wrap .dplayer-video-prepare {
  display: none;
}
.dplayer-info-panel {
  position: absolute;
  top: 10px;
  left: 10px;
  width: 400px;
  background: rgba(28, 28, 28, 0.8);
  padding: 10px;
  color: #fff;
  font-size: 12px;
  border-radius: 2px;
}
.dplayer-info-panel-hide {
  display: none;
}
.dplayer-info-panel .dplayer-info-panel-close {
  cursor: pointer;
  position: absolute;
  right: 10px;
  top: 10px;
}
.dplayer-info-panel .dplayer-info-panel-item > span {
  display: inline-block;
  vertical-align: middle;
  line-height: 15px;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.dplayer-info-panel .dplayer-info-panel-item-title {
  width: 100px;
  text-align: right;
  margin-right: 10px;
}
.dplayer-info-panel .dplayer-info-panel-item-data {
  width: 260px;
}
`,"",{version:3,sources:["webpack://./src/css/global.less","webpack://./src/css/index.less","webpack://./src/css/player.less","webpack://./src/css/balloon.less","webpack://./src/css/bezel.less","webpack://./src/css/notice.less","webpack://./src/css/controller.less","webpack://./src/css/danmaku.less","webpack://./src/css/logo.less","webpack://./src/css/menu.less","webpack://./src/css/subtitle.less","webpack://./src/css/video.less","webpack://./src/css/info-panel.less"],names:[],mappings:"AAAA;EACI;IACI,6CAAA;ECEN;EDAE;IACI,+CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,+CAAA;ECEN;EDAE;IACI,6CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,+CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,6CAAA;ECEN;EDAE;IACI,6CAAA;ECEN;EDAE;IACI,6CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,6CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,6CAAA;ECEN;EDAE;IACI,6CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,6CAAA;ECEN;EDAE;IACI,6CAAA;ECEN;EDAE;IACI,6CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,+CAAA;ECEN;EDAE;IACI,6CAAA;ECEN;EDAE;IACI,6CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,6CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,6CAAA;ECEN;EDAE;IACI,+CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,6CAAA;ECEN;EDAE;IACI,8CAAA;ECEN;EDAE;IACI,+CAAA;ECEN;EDAE;;IAEI,uCAAA;ECEN;AACF;ACzJA;EACI,kBAAA;EACA,gBAAA;EACA,yBAAA;KAAA,sBAAA;UAAA,iBAAA;EACA,cAAA;AD2JJ;AC/JA;EAOQ,uBAAA;AD2JR;AClKA;EAWQ,WAAA;EACA,YAAA;AD0JR;ACtKA;;EAgBY,UAAA;AD0JZ;ACtJI;EACI,WAAA;EACA,YAAA;EACA,gBAAA;EACA,eAAA;EACA,eAAA;EACA,OAAA;EACA,MAAA;EACA,SAAA;EACA,UAAA;EACA,0BAAA;ADwJR;ACpJI;;;EAKY,aAAA;ADoJhB;ACzJI;EAUQ,aAAA;ADkJZ;AC5JI;EAcQ,aAAA;ADiJZ;AC7II;EAEQ,aAAA;AD8IZ;AChJI;EAKQ,aAAA;AD8IZ;ACnJI;EAQQ,aAAA;AD8IZ;ACtJI;EAWQ,aAAA;AD8IZ;AC3IQ;EAEQ,aAAA;AD4IhB;ACvII;EAEQ,eAAA;ADwIZ;AC1II;EAKQ,cAAA;ADwIZ;ACpII;EAEQ,6BAAA;ADqIZ;AClIQ;EAAA;IAEQ,UAAA;EDoId;ECtIM;IAKQ,UAAA;EDoId;ECjIU;IAEQ,UAAA;EDkIlB;ECpIU;IAKQ,UAAA;EDkIlB;AACF;AC7HI;EAEQ,cAAA;AD8HZ;AC1HI;;;;EAIQ,4BAAA;AD4HZ;ACxHI;EACI,YAAA;AD0HR;AC3HI;EAIQ,UAAA;EACA,2BAAA;AD0HZ;AC/HI;EAQQ,UAAA;EACA,2BAAA;AD0HZ;ACvHI;EAEQ,UAAA;ADwHZ;AC1HI;EAKQ,UAAA;ADwHZ;ACrHI;EAKI,sBAAA;EACA,uBAAA;ADuHR;AC7HI;EACI,eAAA;EACA,eAAA;EACA,OAAA;EACA,MAAA;ADyHR;ACrHI;;;;;EAOY,aAAA;ADqHhB;AC5HI;EAUY,gBAAA;EACA,qBAAA;ADqHhB;AChII;EAgBQ,aAAA;ADmHZ;AChHQ;EAEQ,aAAA;ADiHhB;ACtII;EA0BQ,cAAA;AD+GZ;ACzGA;EACI,eAAA;EACA,MAAA;EACA,OAAA;EACA,SAAA;EACA,UAAA;AD2GJ;AElSA;EACI,aAAA;AFoSJ;AEjSA;EACI,oBAAA;EACA,iCAAA;AFmSJ;AEhSA;EACI,gBAAA;AFkSJ;AG9SA;EACI,kBAAA;EACA,OAAA;EACA,QAAA;EACA,MAAA;EACA,SAAA;EACA,eAAA;EACA,WAAA;EACA,oBAAA;AHgTJ;AGxTA;EAUQ,kBAAA;EACA,QAAA;EACA,SAAA;EACA,uBAAA;EACA,YAAA;EACA,WAAA;EACA,aAAA;EACA,sBAAA;EACA,8BAAA;EACA,kBAAA;EACA,UAAA;EACA,oBAAA;AHiTR;AGhTQ;EACI,iCAAA;AHkTZ;AGhTQ;EACI;IACI,UAAA;IACA,mBAAA;EHkTd;EGhTU;IACI,UAAA;IACA,mBAAA;EHkTd;AACF;AGnVA;EAqCQ,kBAAA;EACA,QAAA;EACA,gBAAA;EACA,WAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;EACA,0CAAA;AHiTR;AG7VA;EA+CQ,aAAA;EACA,kBAAA;EACA,QAAA;EACA,SAAA;EACA,uBAAA;EACA,YAAA;EACA,WAAA;EACA,oBAAA;AHiTR;AGvWA;EAwDY,aAAA;AHkTZ;AG1WA;EA2DY,uDAAA;EACA,UAAA;EACA,yBAAA;AHkTZ;AI/WC;EDgEmB,qBAAA;AHkTpB;AIlXC;EDgEmB,qBAAA;AHqTpB;AIrXC;EDgEmB,qBAAA;AHwTpB;AIxXC;EDgEmB,qBAAA;AH2TpB;AI3XC;EDgEmB,qBAAA;AH8TpB;AI9XC;EDgEmB,qBAAA;AHiUpB;AIjYC;EDgEmB,qBAAA;AHoUpB;AGhUQ;EACI;IACI,YAAA;IACA,0BAAA;EHkUd;EGhUU;IACI,aAAA;IACA,0BAAA;EHkUd;EGhUU;IACI,aAAA;IACA,4BAAA;EHkUd;AACF;AKlZA;EACI,mEAAA;EACA,YAAA;EACA,WAAA;EACA,kBAAA;EACA,SAAA;EACA,yBAAA;ALoZJ;AKjZA;EACI,kBAAA;EACA,SAAA;EACA,OAAA;EACA,QAAA;EACA,YAAA;EACA,eAAA;EACA,yBAAA;KAAA,sBAAA;UAAA,iBAAA;EACA,yBAAA;ALmZJ;AKlZI;EAEQ,aAAA;ALmZZ;AKrZI;EAKQ,cAAA;ALmZZ;AKjaA;EAkBQ,cAAA;EACA,eAAA;EACA,kBAAA;EACA,YAAA;EACA,wBAAA;EACA,WAAA;ALkZR;AKjZQ;EAEQ,mBAAA;ALkZhB;AKpZQ;EAKQ,cAAA;EACA,UAAA;EACA,2BAAA;EACA,QAAA;EACA,WAAA;ALkZhB;AKnbA;EAqCY,WAAA;EACA,kBAAA;EACA,QAAA;EACA,UAAA;EACA,WAAA;EACA,kBAAA;EACA,sBAAA;EACA,kBAAA;EACA,2BAAA;EACA,gCAAA;ALiZZ;AKhZY;EAEQ,cAAA;ALiZpB;AK/YgB;EACI,UAAA;ALiZpB;AK/YgB;EACI,UAAA;ALiZpB;AKxcA;EA2DgB,aAAA;EACA,kBAAA;EACA,SAAA;EACA,UAAA;EACA,gBAAA;EACA,qCAAA;EACA,WAAA;EACA,kBAAA;EACA,eAAA;EACA,mBAAA;EACA,2BAAA;ALgZhB;AKrdA;EAyEY,kBAAA;EACA,gBAAA;EACA,oBAAA;EACA,aAAA;EACA,6BAAA;AL+YZ;AK5dA;EAgFY,kBAAA;EACA,WAAA;EACA,YAAA;EACA,UAAA;EACA,oBAAA;AL+YZ;AKneA;EA0FY,kBAAA;EACA,SAAA;EACA,UAAA;EACA,kBAAA;EACA,gBAAA;EACA,qCAAA;EACA,WAAA;EACA,eAAA;EACA,kBAAA;EACA,UAAA;EACA,oCAAA;EACA,iBAAA;EACA,kBAAA;EACA,UAAA;EACA,oBAAA;AL4YZ;AK7ZY;EACI,UAAA;AL+ZhB;AKvfA;EA2GY,kBAAA;EACA,WAAA;EACA,WAAA;EACA,oCAAA;EACA,eAAA;AL+YZ;AK9fA;EAiHgB,kBAAA;EACA,OAAA;EACA,MAAA;EACA,SAAA;EACA,oCAAA;EACA,WAAA;EACA,yBAAA;EACA,kBAAA;ALgZhB;AKxgBA;EA2HgB,kBAAA;EACA,OAAA;EACA,MAAA;EACA,SAAA;EACA,WAAA;EACA,kBAAA;ALgZhB;AKhhBA;EAkIoB,kBAAA;EACA,MAAA;EACA,UAAA;EACA,gBAAA;EACA,mBAAA;EACA,YAAA;EACA,WAAA;EACA,kBAAA;EACA,eAAA;EACA,gCAAA;EACA,mBAAA;ALiZpB;AK7hBA;EAkJQ,YAAA;EACA,kBAAA;EACA,SAAA;AL8YR;AK7YQ;EACI,aAAA;EACA,kBAAA;EACA,gCAAA;EACA,UAAA;EACA,YAAA;EACA,SAAA;EACA,UAAA;EACA,WAAA;EACA,WAAA;AL+YZ;AKxZQ;EAWQ,YAAA;ALgZhB;AK3ZQ;EAcQ,kBAAA;EACA,OAAA;EACA,MAAA;ALgZhB;AKhaQ;EAmBQ,kBAAA;EACA,QAAA;EACA,MAAA;ALgZhB;AKraQ;EAwBQ,kBAAA;EACA,iCAAA;EACA,YAAA;EACA,OAAA;EACA,uCAAA;EACA,kBAAA;EACA,uBAAA;EACA,eAAA;EACA,YAAA;EACA,gCAAA;EACA,mBAAA;ALgZhB;AK/YgB;EACI,mBAAA;ALiZpB;AKrbQ;EAuCY,aAAA;ALiZpB;AKxbQ;EA0CY,eAAA;ALiZpB;AK3bQ;EA6CY,eAAA;EACA,WAAA;EACA,iBAAA;ALiZpB;AKhcQ;EAkDY,YAAA;ALiZpB;AKncQ;EAoDgB,kBAAA;ALkZxB;AK/YwB;EAEQ,0BAAA;ALgZhC;AK7YwB;EAEQ,0BAAA;AL8YhC;AK5cQ;EAmEgB,UAAA;EACA,gBAAA;EACA,iBAAA;EACA,qBAAA;EACA,eAAA;EACA,WAAA;EACA,sBAAA;EACA,kBAAA;EACA,sBAAA;EACA,kBAAA;EACA,eAAA;AL4YxB;AKzdQ;EAgFgB,mBAAA;EACA,cAAA;AL4YxB;AK7dQ;EAqFY,YAAA;AL2YpB;AKheQ;EAuFgB,YAAA;EACA,YAAA;EACA,qBAAA;AL4YxB;AKreQ;EA4FgB,WAAA;EACA,YAAA;EACA,qBAAA;EACA,kBAAA;EACA,sBAAA;EACA,eAAA;AL4YxB;AK3YwB;EACI,0CAAA;AL6Y5B;AKhfQ;EAyGQ,aAAA;EACA,YAAA;EACA,iBAAA;EACA,eAAA;EACA,iBAAA;EACA,kBAAA;EACA,kBAAA;EACA,gBAAA;EACA,SAAA;EACA,YAAA;EACA,sBAAA;EACA,WAAA;EACA,WAAA;AL0YhB;AKzYgB;EACI,WAAA;EACA,YAAA;AL2YpB;AK7YgB;EACI,WAAA;EACA,YAAA;AL2YpB;AKzYgB;EACI,aAAA;AL2YpB;AKvYQ;EAEQ,YAAA;ALwYhB;AKrYQ;EACI,WAAA;ALuYZ;AKxYQ;EAGQ,YAAA;ALwYhB;AKpqBA;;EAiSY,iBAAA;EACA,WAAA;EACA,uCAAA;EACA,sBAAA;EACA,eAAA;EACA,eAAA;ALuYZ;AK7qBA;EAySY,qBAAA;EACA,UAAA;EACA,WAAA;EACA,kBAAA;EACA,iBAAA;EACA,WAAA;EACA,kBAAA;ALuYZ;AKtrBA;EAkTY,WAAA;EACA,YAAA;EACA,YAAA;EACA,6BAAA;EACA,aAAA;EACA,eAAA;EACA,sBAAA;EACA,sBAAA;EACA,qBAAA;ALuYZ;AKjsBA;EA4TgB,gCAAA;EACA,YAAA;ALwYhB;AKtYY;EAEQ,UAAA;ALuYpB;AKpYY;EACI,WAAA;EACA,WAAA;EACA,iBAAA;EACA,eAAA;ALsYhB;AKpYY;EACI,qBAAA;ALsYhB;AKpYY;EACI,kBAAA;ALsYhB;AKpYY;EACI,WAAA;ALsYhB;AKvtBA;EAqVY,kBAAA;EACA,qBAAA;EACA,eAAA;EACA,YAAA;ALqYZ;AKpYY;EAEQ,WAAA;ALqYpB;AKvYY;EAKQ,mBAAA;ALqYpB;AKlYY;EAEQ,WAAA;ALmYpB;AKrYY;EAKQ,mBAAA;ALmYpB;AKzuBA;EA0WgB,qBAAA;EACA,qBAAA;EACA,sBAAA;EACA,YAAA;ALkYhB;AK/uBA;EA+WoB,kBAAA;EACA,SAAA;EACA,QAAA;EACA,WAAA;EACA,gBAAA;EACA,gCAAA;ALmYpB;AKvvBA;EAsXwB,kBAAA;EACA,SAAA;EACA,OAAA;EACA,YAAA;EACA,yBAAA;EACA,kBAAA;ALoYxB;AK/vBA;EA6X4B,kBAAA;EACA,MAAA;EACA,UAAA;EACA,gBAAA;EACA,mBAAA;EACA,YAAA;EACA,WAAA;EACA,kBAAA;EACA,eAAA;EACA,gCAAA;EACA,mBAAA;ALqY5B;AK5wBA;EA8YY,qBAAA;EACA,YAAA;ALiYZ;AKhxBA;EAkZY,qBAAA;EACA,YAAA;ALiYZ;AKpxBA;EAqZgB,kBAAA;EACA,QAAA;EACA,YAAA;EACA,mBAAA;EACA,uBAAA;EAAA,kBAAA;EACA,gBAAA;EACA,gBAAA;EACA,kBAAA;EACA,iCAAA;EACA,cAAA;EACA,gCAAA;EACA,cAAA;EACA,UAAA;ALkYhB;AKjYgB;EACI,cAAA;ALmYpB;AKjYgB;EACI,mBAAA;ALmYpB;AKzyBA;EA0agB,YAAA;EACA,iBAAA;EACA,sBAAA;EACA,eAAA;EACA,kBAAA;ALkYhB;AKjYgB;EACI,0CAAA;ALmYpB;AKnzBA;EAqbY,qBAAA;EACA,YAAA;ALiYZ;AKvzBA;EAwbgB,kBAAA;EACA,QAAA;EACA,YAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,iCAAA;EACA,cAAA;EACA,gCAAA;EACA,gBAAA;EACA,UAAA;ALkYhB;AKjYgB;EACI,aAAA;ALmYpB;AKlYoB;EACI,cAAA;ALoYxB;AKjYgB;EACI,mBAAA;ALmYpB;AKjYgB;EACI,WAAA;EACA,kBAAA;ALmYpB;AKjYgB;EAEQ,aAAA;ALkYxB;AKpYgB;EAKQ,cAAA;ALkYxB;AKv1BA;;EA2dgB,YAAA;EACA,iBAAA;EACA,sBAAA;EACA,eAAA;EACA,kBAAA;ALgYhB;AK/XgB;;EACI,0CAAA;ALkYpB;AKn2BA;EAqegB,cAAA;ALiYhB;AKt2BA;EAueoB,eAAA;EACA,eAAA;ALkYpB;AKhYgB;EAEQ,aAAA;ALiYxB;AKnYgB;EAKQ,qBAAA;ALiYxB;AK9XgB;EAEQ,aAAA;AL+XxB;AKjYgB;EAKQ,qBAAA;AL+XxB;AKt3BA;EA2foB,eAAA;EACA,sBAAA;EACA,aAAA;EACA,sBAAA;EACA,YAAA;EACA,WAAA;AL8XpB;AK93BA;EAkgBwB,kBAAA;EACA,UAAA;EACA,WAAA;EACA,WAAA;EACA,gBAAA;EACA,gCAAA;AL+XxB;AKt4BA;EAygB4B,kBAAA;EACA,SAAA;EACA,OAAA;EACA,YAAA;EACA,yBAAA;EACA,gBAAA;EACA,kBAAA;ALgY5B;AK/4BA;EAihBgC,kBAAA;EACA,MAAA;EACA,UAAA;EACA,gBAAA;EACA,mBAAA;EACA,YAAA;EACA,WAAA;EACA,kBAAA;EACA,eAAA;EACA,gCAAA;EACA,gBAAA;ALiYhC;AK55BA;EAmiBY,qBAAA;EACA,YAAA;EACA,kBAAA;AL4XZ;AK3XY;EAEQ,cAAA;AL4XpB;AKp6BA;EA4iBgB,kBAAA;EACA,UAAA;EACA,UAAA;EACA,aAAA;AL2XhB;AK16BA;EAmjBY,kBAAA;EACA,qBAAA;EACA,YAAA;EACA,UAAA;AL0XZ;AKzXY;EAEQ,cAAA;AL0XpB;AK5XY;EAKQ,cAAA;AL0XpB;AKt7BA;EAgkBgB,aAAA;EACA,kBAAA;EACA,YAAA;EACA,WAAA;EACA,WAAA;EACA,oBAAA;ALyXhB;AK97BA;EAwkBgB,aAAA;EACA,eAAA;EACA,WAAA;EACA,kBAAA;EACA,iCAAA;EACA,cAAA;EACA,gCAAA;EACA,gBAAA;EACA,WAAA;EACA,kBAAA;ALyXhB;AK18BA;EAolBgB,YAAA;EACA,sBAAA;EACA,eAAA;EACA,iBAAA;ALyXhB;AKxXgB;EACI,0CAAA;AL0XpB;AKn9BA;EA8lBY,qBAAA;EACA,YAAA;ALwXZ;AKv9BA;EAkmBY,WAAA;EACA,eAAA;EACA,qBAAA;EACA,sBAAA;EACA,mBAAA;ALwXZ;AK99BA;EAymBY,WAAA;EACA,YAAA;EACA,kBAAA;EACA,YAAA;EACA,sBAAA;EACA,kBAAA;EACA,QAAA;EACA,WAAA;ALwXZ;AKx+BA;EAknBgB,aAAA;EACA,YAAA;EACA,aAAA;ALyXhB;AK7+BA;EAunBgB,qBAAA;EACA,kBAAA;EACA,iCAAA;EACA,yBAAA;EACA,YAAA;EACA,WAAA;EACA,mBAAA;EACA,sBAAA;EACA,eAAA;EACA,4BAAA;ALyXhB;AKz/BA;EAmoBgB,WAAA;EACA,kBAAA;EACA,cAAA;EACA,YAAA;EACA,WAAA;EACA,MAAA;EACA,OAAA;EACA,mBAAA;EACA,4BAAA;ALyXhB;AKpgCA;EA8oBgB,WAAA;EACA,kBAAA;EACA,cAAA;EACA,OAAA;EACA,MAAA;EACA,mBAAA;EACA,gBAAA;EACA,4BAAA;EACA,wCAAA;EACA,YAAA;EACA,WAAA;ALyXhB;AKjhCA;EA2pBgB,sCAAA;ALyXhB;AKphCA;EA8pBgB,WAAA;EACA,oCAAA;ALyXhB;AKxhCA;EAkqBgB,UAAA;ALyXhB;AKnXA;EACI,aAAA;EACA,WAAA;EACA,YAAA;EACA,YAAA;EACA,6BAAA;EACA,aAAA;EACA,eAAA;EACA,sBAAA;EAEA,SAAA;EACA,YAAA;EACA,kBAAA;EACA,SAAA;EACA,QAAA;EACA,gCAAA;ALoXJ;AMpjCA;EACI,kBAAA;EACA,OAAA;EACA,QAAA;EACA,MAAA;EACA,SAAA;EACA,eAAA;EACA,WAAA;ANsjCJ;AM7jCA;EASQ,qBAAA;EACA,oBAAA;EACA,yBAAA;KAAA,sBAAA;UAAA,iBAAA;EACA,eAAA;EACA,mBAAA;EACA,iDAAA;ANujCR;AMtjCQ;EACI,kBAAA;EACA,kBAAA;ANwjCZ;AMzkCA;EAqBQ,kBAAA;EACA,QAAA;EACA,2BAAA;ANujCR;AMtjCQ;EACI,sBAAA;EACA,yBAAA;EACA,iCAAA;EACA,4BAAA;ANwjCZ;AMrjCI;EACI;IACI,2BAAA;ENujCV;AACF;AMzlCA;;EAsCQ,kBAAA;EACA,WAAA;EACA,kBAAA;EACA,kBAAA;ANujCR;AMtjCQ;;EACI,uBAAA;EACA,gCAAA;EACA,iCAAA;EACA,4BAAA;ANyjCZ;AMtjCI;EACI;IACI,mBAAA;ENwjCV;EMtjCM;IACI,mBAAA;ENwjCV;AACF;AO/mCA;EACI,oBAAA;EACA,kBAAA;EACA,UAAA;EACA,SAAA;EACA,eAAA;EACA,gBAAA;APinCJ;AOvnCA;EAQQ,eAAA;EACA,gBAAA;EACA,gBAAA;APknCR;AQ5nCA;EACI,kBAAA;EACA,YAAA;EACA,kBAAA;EACA,kCAAA;EACA,cAAA;EACA,gBAAA;EACA,UAAA;EACA,aAAA;AR8nCJ;AQ7nCI;EACI,cAAA;AR+nCR;AQzoCA;EAaQ,YAAA;EACA,sBAAA;EACA,eAAA;AR+nCR;AQ9nCQ;EACI,0CAAA;ARgoCZ;AQjpCA;EAqBY,eAAA;EACA,iBAAA;EACA,WAAA;EACA,eAAA;EACA,qBAAA;EACA,sBAAA;EACA,WAAA;EACA,sBAAA;EACA,mBAAA;EACA,uBAAA;EACA,gBAAA;AR+nCZ;AQ9nCY;EACI,qBAAA;ARgoChB;AIjqCA;EACI,kBAAA;EACA,YAAA;EACA,UAAA;AJmqCJ;AItqCA;EAMQ,kBAAA;EACA,iCAAA;EACA,gCAAA;EACA,gBAAA;EACA,WAAA;EACA,cAAA;EACA,oBAAA;EACA,0CAAA;AJmqCR;AIhrCA;EAiBQ,4CAAA;AJkqCR;AI9pCA;EACI;IACI,UAAA;IACA,YAAA;IACA,aAAA;EJgqCN;EI9pCE;IACI,iBAAA;IACA,eAAA;IACA,eAAA;EJgqCN;AACF;AI7pCA;EACI;IACI,iBAAA;IACA,eAAA;IACA,eAAA;EJ+pCN;EI7pCE;IACI,eAAA;EJ+pCN;EI7pCE;IACI,YAAA;IACA,iBAAA;EJ+pCN;EI7pCE;IACI,UAAA;IACA,aAAA;IACA,YAAA;EJ+pCN;AACF;ASltCA;EACI,kBAAA;EACA,YAAA;EACA,UAAA;EACA,QAAA;EACA,kBAAA;EACA,WAAA;EACA,iDAAA;EACA,eAAA;ATotCJ;ASntCI;EACI,aAAA;ATqtCR;AU/tCA;EACI,kBAAA;EACA,MAAA;EACA,SAAA;EACA,OAAA;EACA,QAAA;EACA,UAAA;EACA,aAAA;AViuCJ;AUhuCI;EACI,cAAA;AVkuCR;AU9tCA;EACI,kBAAA;EACA,gBAAA;EACA,YAAA;EACA,WAAA;EACA,YAAA;AVguCJ;AUruCA;EAOQ,WAAA;EACA,YAAA;EACA,aAAA;AViuCR;AU1uCA;EAYQ,cAAA;AViuCR;AU7uCA;EAeQ,aAAA;AViuCR;AW7vCA;EACI,kBAAA;EACA,SAAA;EACA,UAAA;EACA,YAAA;EACA,iCAAA;EACA,aAAA;EACA,WAAA;EACA,eAAA;EACA,kBAAA;AX+vCJ;AW7vCI;EACI,aAAA;AX+vCR;AW3wCA;EAgBQ,eAAA;EACA,kBAAA;EACA,WAAA;EACA,SAAA;AX8vCR;AW1vCQ;EACI,qBAAA;EACA,sBAAA;EACA,iBAAA;EACA,mBAAA;EACA,uBAAA;EACA,gBAAA;AX4vCZ;AWzxCA;EAkCQ,YAAA;EACA,iBAAA;EACA,kBAAA;AX0vCR;AW9xCA;EAwCQ,YAAA;AXyvCR",sourcesContent:[`@keyframes my-face {
    2% {
        transform: translate(0, 1.5px) rotate(1.5deg);
    }
    4% {
        transform: translate(0, -1.5px) rotate(-0.5deg);
    }
    6% {
        transform: translate(0, 1.5px) rotate(-1.5deg);
    }
    8% {
        transform: translate(0, -1.5px) rotate(-1.5deg);
    }
    10% {
        transform: translate(0, 2.5px) rotate(1.5deg);
    }
    12% {
        transform: translate(0, -0.5px) rotate(1.5deg);
    }
    14% {
        transform: translate(0, -1.5px) rotate(1.5deg);
    }
    16% {
        transform: translate(0, -0.5px) rotate(-1.5deg);
    }
    18% {
        transform: translate(0, 0.5px) rotate(-1.5deg);
    }
    20% {
        transform: translate(0, -1.5px) rotate(2.5deg);
    }
    22% {
        transform: translate(0, 0.5px) rotate(-1.5deg);
    }
    24% {
        transform: translate(0, 1.5px) rotate(1.5deg);
    }
    26% {
        transform: translate(0, 0.5px) rotate(0.5deg);
    }
    28% {
        transform: translate(0, 0.5px) rotate(1.5deg);
    }
    30% {
        transform: translate(0, -0.5px) rotate(2.5deg);
    }
    32% {
        transform: translate(0, 1.5px) rotate(-0.5deg);
    }
    34% {
        transform: translate(0, 1.5px) rotate(-0.5deg);
    }
    36% {
        transform: translate(0, -1.5px) rotate(2.5deg);
    }
    38% {
        transform: translate(0, 1.5px) rotate(-1.5deg);
    }
    40% {
        transform: translate(0, -0.5px) rotate(2.5deg);
    }
    42% {
        transform: translate(0, 2.5px) rotate(-1.5deg);
    }
    44% {
        transform: translate(0, 1.5px) rotate(0.5deg);
    }
    46% {
        transform: translate(0, -1.5px) rotate(2.5deg);
    }
    48% {
        transform: translate(0, -0.5px) rotate(0.5deg);
    }
    50% {
        transform: translate(0, 0.5px) rotate(0.5deg);
    }
    52% {
        transform: translate(0, 2.5px) rotate(2.5deg);
    }
    54% {
        transform: translate(0, -1.5px) rotate(1.5deg);
    }
    56% {
        transform: translate(0, 2.5px) rotate(2.5deg);
    }
    58% {
        transform: translate(0, 0.5px) rotate(2.5deg);
    }
    60% {
        transform: translate(0, 2.5px) rotate(2.5deg);
    }
    62% {
        transform: translate(0, -0.5px) rotate(2.5deg);
    }
    64% {
        transform: translate(0, -0.5px) rotate(1.5deg);
    }
    66% {
        transform: translate(0, 1.5px) rotate(-0.5deg);
    }
    68% {
        transform: translate(0, -1.5px) rotate(-0.5deg);
    }
    70% {
        transform: translate(0, 1.5px) rotate(0.5deg);
    }
    72% {
        transform: translate(0, 2.5px) rotate(1.5deg);
    }
    74% {
        transform: translate(0, -0.5px) rotate(0.5deg);
    }
    76% {
        transform: translate(0, -0.5px) rotate(2.5deg);
    }
    78% {
        transform: translate(0, -0.5px) rotate(1.5deg);
    }
    80% {
        transform: translate(0, 1.5px) rotate(1.5deg);
    }
    82% {
        transform: translate(0, -0.5px) rotate(0.5deg);
    }
    84% {
        transform: translate(0, 1.5px) rotate(2.5deg);
    }
    86% {
        transform: translate(0, -1.5px) rotate(-1.5deg);
    }
    88% {
        transform: translate(0, -0.5px) rotate(2.5deg);
    }
    90% {
        transform: translate(0, 2.5px) rotate(-0.5deg);
    }
    92% {
        transform: translate(0, 0.5px) rotate(-0.5deg);
    }
    94% {
        transform: translate(0, 2.5px) rotate(0.5deg);
    }
    96% {
        transform: translate(0, -0.5px) rotate(1.5deg);
    }
    98% {
        transform: translate(0, -1.5px) rotate(-0.5deg);
    }
    0%,
    100% {
        transform: translate(0, 0) rotate(0deg);
    }
}`,`@import '../../node_modules/balloon-css/balloon.css';
@keyframes my-face {
  2% {
    transform: translate(0, 1.5px) rotate(1.5deg);
  }
  4% {
    transform: translate(0, -1.5px) rotate(-0.5deg);
  }
  6% {
    transform: translate(0, 1.5px) rotate(-1.5deg);
  }
  8% {
    transform: translate(0, -1.5px) rotate(-1.5deg);
  }
  10% {
    transform: translate(0, 2.5px) rotate(1.5deg);
  }
  12% {
    transform: translate(0, -0.5px) rotate(1.5deg);
  }
  14% {
    transform: translate(0, -1.5px) rotate(1.5deg);
  }
  16% {
    transform: translate(0, -0.5px) rotate(-1.5deg);
  }
  18% {
    transform: translate(0, 0.5px) rotate(-1.5deg);
  }
  20% {
    transform: translate(0, -1.5px) rotate(2.5deg);
  }
  22% {
    transform: translate(0, 0.5px) rotate(-1.5deg);
  }
  24% {
    transform: translate(0, 1.5px) rotate(1.5deg);
  }
  26% {
    transform: translate(0, 0.5px) rotate(0.5deg);
  }
  28% {
    transform: translate(0, 0.5px) rotate(1.5deg);
  }
  30% {
    transform: translate(0, -0.5px) rotate(2.5deg);
  }
  32% {
    transform: translate(0, 1.5px) rotate(-0.5deg);
  }
  34% {
    transform: translate(0, 1.5px) rotate(-0.5deg);
  }
  36% {
    transform: translate(0, -1.5px) rotate(2.5deg);
  }
  38% {
    transform: translate(0, 1.5px) rotate(-1.5deg);
  }
  40% {
    transform: translate(0, -0.5px) rotate(2.5deg);
  }
  42% {
    transform: translate(0, 2.5px) rotate(-1.5deg);
  }
  44% {
    transform: translate(0, 1.5px) rotate(0.5deg);
  }
  46% {
    transform: translate(0, -1.5px) rotate(2.5deg);
  }
  48% {
    transform: translate(0, -0.5px) rotate(0.5deg);
  }
  50% {
    transform: translate(0, 0.5px) rotate(0.5deg);
  }
  52% {
    transform: translate(0, 2.5px) rotate(2.5deg);
  }
  54% {
    transform: translate(0, -1.5px) rotate(1.5deg);
  }
  56% {
    transform: translate(0, 2.5px) rotate(2.5deg);
  }
  58% {
    transform: translate(0, 0.5px) rotate(2.5deg);
  }
  60% {
    transform: translate(0, 2.5px) rotate(2.5deg);
  }
  62% {
    transform: translate(0, -0.5px) rotate(2.5deg);
  }
  64% {
    transform: translate(0, -0.5px) rotate(1.5deg);
  }
  66% {
    transform: translate(0, 1.5px) rotate(-0.5deg);
  }
  68% {
    transform: translate(0, -1.5px) rotate(-0.5deg);
  }
  70% {
    transform: translate(0, 1.5px) rotate(0.5deg);
  }
  72% {
    transform: translate(0, 2.5px) rotate(1.5deg);
  }
  74% {
    transform: translate(0, -0.5px) rotate(0.5deg);
  }
  76% {
    transform: translate(0, -0.5px) rotate(2.5deg);
  }
  78% {
    transform: translate(0, -0.5px) rotate(1.5deg);
  }
  80% {
    transform: translate(0, 1.5px) rotate(1.5deg);
  }
  82% {
    transform: translate(0, -0.5px) rotate(0.5deg);
  }
  84% {
    transform: translate(0, 1.5px) rotate(2.5deg);
  }
  86% {
    transform: translate(0, -1.5px) rotate(-1.5deg);
  }
  88% {
    transform: translate(0, -0.5px) rotate(2.5deg);
  }
  90% {
    transform: translate(0, 2.5px) rotate(-0.5deg);
  }
  92% {
    transform: translate(0, 0.5px) rotate(-0.5deg);
  }
  94% {
    transform: translate(0, 2.5px) rotate(0.5deg);
  }
  96% {
    transform: translate(0, -0.5px) rotate(1.5deg);
  }
  98% {
    transform: translate(0, -1.5px) rotate(-0.5deg);
  }
  0%,
  100% {
    transform: translate(0, 0) rotate(0deg);
  }
}
.dplayer {
  position: relative;
  overflow: hidden;
  user-select: none;
  line-height: 1;
}
.dplayer * {
  box-sizing: content-box;
}
.dplayer svg {
  width: 100%;
  height: 100%;
}
.dplayer svg path,
.dplayer svg circle {
  fill: #fff;
}
.dplayer:-webkit-full-screen {
  width: 100%;
  height: 100%;
  background: #000;
  position: fixed;
  z-index: 100000;
  left: 0;
  top: 0;
  margin: 0;
  padding: 0;
  transform: translate(0, 0);
}
.dplayer.dplayer-no-danmaku .dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box .dplayer-setting-showdan,
.dplayer.dplayer-no-danmaku .dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box .dplayer-setting-danmaku,
.dplayer.dplayer-no-danmaku .dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box .dplayer-setting-danunlimit {
  display: none;
}
.dplayer.dplayer-no-danmaku .dplayer-controller .dplayer-icons .dplayer-comment {
  display: none;
}
.dplayer.dplayer-no-danmaku .dplayer-danmaku {
  display: none;
}
.dplayer.dplayer-live .dplayer-time {
  display: none;
}
.dplayer.dplayer-live .dplayer-bar-wrap {
  display: none;
}
.dplayer.dplayer-live .dplayer-setting-speed {
  display: none;
}
.dplayer.dplayer-live .dplayer-setting-loop {
  display: none;
}
.dplayer.dplayer-live.dplayer-no-danmaku .dplayer-setting {
  display: none;
}
.dplayer.dplayer-arrow .dplayer-danmaku {
  font-size: 18px;
}
.dplayer.dplayer-arrow .dplayer-icon {
  margin: 0 -3px;
}
.dplayer.dplayer-playing .dplayer-danmaku .dplayer-danmaku-move {
  animation-play-state: running;
}
@media (min-width: 900px) {
  .dplayer.dplayer-playing .dplayer-controller-mask {
    opacity: 0;
  }
  .dplayer.dplayer-playing .dplayer-controller {
    opacity: 0;
  }
  .dplayer.dplayer-playing:hover .dplayer-controller-mask {
    opacity: 1;
  }
  .dplayer.dplayer-playing:hover .dplayer-controller {
    opacity: 1;
  }
}
.dplayer.dplayer-loading .dplayer-bezel .diplayer-loading-icon {
  display: block;
}
.dplayer.dplayer-loading .dplayer-danmaku,
.dplayer.dplayer-paused .dplayer-danmaku,
.dplayer.dplayer-loading .dplayer-danmaku-move,
.dplayer.dplayer-paused .dplayer-danmaku-move {
  animation-play-state: paused;
}
.dplayer.dplayer-hide-controller {
  cursor: none;
}
.dplayer.dplayer-hide-controller .dplayer-controller-mask {
  opacity: 0;
  transform: translateY(100%);
}
.dplayer.dplayer-hide-controller .dplayer-controller {
  opacity: 0;
  transform: translateY(100%);
}
.dplayer.dplayer-show-controller .dplayer-controller-mask {
  opacity: 1;
}
.dplayer.dplayer-show-controller .dplayer-controller {
  opacity: 1;
}
.dplayer.dplayer-fulled {
  position: fixed;
  z-index: 100000;
  left: 0;
  top: 0;
  width: 100% !important;
  height: 100% !important;
}
.dplayer.dplayer-mobile .dplayer-controller .dplayer-icons .dplayer-volume,
.dplayer.dplayer-mobile .dplayer-controller .dplayer-icons .dplayer-camera-icon,
.dplayer.dplayer-mobile .dplayer-controller .dplayer-icons .dplayer-airplay-icon,
.dplayer.dplayer-mobile .dplayer-controller .dplayer-icons .dplayer-chromecast-icon,
.dplayer.dplayer-mobile .dplayer-controller .dplayer-icons .dplayer-play-icon {
  display: none;
}
.dplayer.dplayer-mobile .dplayer-controller .dplayer-icons .dplayer-full .dplayer-full-in-icon {
  position: static;
  display: inline-block;
}
.dplayer.dplayer-mobile .dplayer-bar-time {
  display: none;
}
.dplayer.dplayer-mobile.dplayer-hide-controller .dplayer-mobile-play {
  display: none;
}
.dplayer.dplayer-mobile .dplayer-mobile-play {
  display: block;
}
.dplayer-web-fullscreen-fix {
  position: fixed;
  top: 0;
  left: 0;
  margin: 0;
  padding: 0;
}
[data-balloon]:before {
  display: none;
}
[data-balloon]:after {
  padding: 0.3em 0.7em;
  background: rgba(17, 17, 17, 0.7);
}
[data-balloon][data-balloon-pos="up"]:after {
  margin-bottom: 0;
}
.dplayer-bezel {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  font-size: 22px;
  color: #fff;
  pointer-events: none;
}
.dplayer-bezel .dplayer-bezel-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  margin: -26px 0 0 -26px;
  height: 52px;
  width: 52px;
  padding: 12px;
  box-sizing: border-box;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
}
.dplayer-bezel .dplayer-bezel-icon.dplayer-bezel-transition {
  animation: bezel-hide 0.5s linear;
}
@keyframes bezel-hide {
  from {
    opacity: 1;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(2);
  }
}
.dplayer-bezel .dplayer-danloading {
  position: absolute;
  top: 50%;
  margin-top: -7px;
  width: 100%;
  text-align: center;
  font-size: 14px;
  line-height: 14px;
  animation: my-face 5s infinite ease-in-out;
}
.dplayer-bezel .diplayer-loading-icon {
  display: none;
  position: absolute;
  top: 50%;
  left: 50%;
  margin: -18px 0 0 -18px;
  height: 36px;
  width: 36px;
  pointer-events: none;
}
.dplayer-bezel .diplayer-loading-icon .diplayer-loading-hide {
  display: none;
}
.dplayer-bezel .diplayer-loading-icon .diplayer-loading-dot {
  animation: diplayer-loading-dot-fade 0.8s ease infinite;
  opacity: 0;
  transform-origin: 4px 4px;
}
.dplayer-bezel .diplayer-loading-icon .diplayer-loading-dot.diplayer-loading-dot-1 {
  animation-delay: 0.1s;
}
.dplayer-bezel .diplayer-loading-icon .diplayer-loading-dot.diplayer-loading-dot-2 {
  animation-delay: 0.2s;
}
.dplayer-bezel .diplayer-loading-icon .diplayer-loading-dot.diplayer-loading-dot-3 {
  animation-delay: 0.3s;
}
.dplayer-bezel .diplayer-loading-icon .diplayer-loading-dot.diplayer-loading-dot-4 {
  animation-delay: 0.4s;
}
.dplayer-bezel .diplayer-loading-icon .diplayer-loading-dot.diplayer-loading-dot-5 {
  animation-delay: 0.5s;
}
.dplayer-bezel .diplayer-loading-icon .diplayer-loading-dot.diplayer-loading-dot-6 {
  animation-delay: 0.6s;
}
.dplayer-bezel .diplayer-loading-icon .diplayer-loading-dot.diplayer-loading-dot-7 {
  animation-delay: 0.7s;
}
@keyframes diplayer-loading-dot-fade {
  0% {
    opacity: 0.7;
    transform: scale(1.2, 1.2);
  }
  50% {
    opacity: 0.25;
    transform: scale(0.9, 0.9);
  }
  to {
    opacity: 0.25;
    transform: scale(0.85, 0.85);
  }
}
.dplayer-controller-mask {
  background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAADGCAYAAAAT+OqFAAAAdklEQVQoz42QQQ7AIAgEF/T/D+kbq/RWAlnQyyazA4aoAB4FsBSA/bFjuF1EOL7VbrIrBuusmrt4ZZORfb6ehbWdnRHEIiITaEUKa5EJqUakRSaEYBJSCY2dEstQY7AuxahwXFrvZmWl2rh4JZ07z9dLtesfNj5q0FU3A5ObbwAAAABJRU5ErkJggg==) repeat-x bottom;
  height: 98px;
  width: 100%;
  position: absolute;
  bottom: 0;
  transition: all 0.3s ease;
}
.dplayer-controller {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 41px;
  padding: 0 20px;
  user-select: none;
  transition: all 0.3s ease;
}
.dplayer-controller.dplayer-controller-comment .dplayer-icons {
  display: none;
}
.dplayer-controller.dplayer-controller-comment .dplayer-icons.dplayer-comment-box {
  display: block;
}
.dplayer-controller .dplayer-bar-wrap {
  padding: 5px 0;
  cursor: pointer;
  position: absolute;
  bottom: 33px;
  width: calc(100% - 40px);
  height: 3px;
}
.dplayer-controller .dplayer-bar-wrap:hover .dplayer-bar .dplayer-played .dplayer-thumb {
  transform: scale(1);
}
.dplayer-controller .dplayer-bar-wrap:hover .dplayer-highlight {
  display: block;
  width: 8px;
  transform: translateX(-4px);
  top: 4px;
  height: 40%;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-highlight {
  z-index: 12;
  position: absolute;
  top: 5px;
  width: 6px;
  height: 20%;
  border-radius: 6px;
  background-color: #fff;
  text-align: center;
  transform: translateX(-3px);
  transition: all 0.2s ease-in-out;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-highlight:hover .dplayer-highlight-text {
  display: block;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-highlight:hover ~ .dplayer-bar-preview {
  opacity: 0;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-highlight:hover ~ .dplayer-bar-time {
  opacity: 0;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-highlight .dplayer-highlight-text {
  display: none;
  position: absolute;
  left: 50%;
  top: -24px;
  padding: 5px 8px;
  background-color: rgba(0, 0, 0, 0.62);
  color: #fff;
  border-radius: 4px;
  font-size: 12px;
  white-space: nowrap;
  transform: translateX(-50%);
}
.dplayer-controller .dplayer-bar-wrap .dplayer-bar-preview {
  position: absolute;
  background: #fff;
  pointer-events: none;
  display: none;
  background-size: 16000px 100%;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-bar-preview-canvas {
  position: absolute;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-bar-time {
  position: absolute;
  left: 0px;
  top: -20px;
  border-radius: 4px;
  padding: 5px 7px;
  background-color: rgba(0, 0, 0, 0.62);
  color: #fff;
  font-size: 12px;
  text-align: center;
  opacity: 1;
  transition: opacity 0.1s ease-in-out;
  word-wrap: normal;
  word-break: normal;
  z-index: 2;
  pointer-events: none;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-bar-time.hidden {
  opacity: 0;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-bar {
  position: relative;
  height: 3px;
  width: 100%;
  background: rgba(255, 255, 255, 0.2);
  cursor: pointer;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-bar .dplayer-loaded {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.4);
  height: 3px;
  transition: all 0.5s ease;
  will-change: width;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-bar .dplayer-played {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  height: 3px;
  will-change: width;
}
.dplayer-controller .dplayer-bar-wrap .dplayer-bar .dplayer-played .dplayer-thumb {
  position: absolute;
  top: 0;
  right: 5px;
  margin-top: -4px;
  margin-right: -10px;
  height: 11px;
  width: 11px;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  transform: scale(0);
}
.dplayer-controller .dplayer-icons {
  height: 38px;
  position: absolute;
  bottom: 0;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box {
  display: none;
  position: absolute;
  transition: all 0.3s ease-in-out;
  z-index: 2;
  height: 38px;
  bottom: 0;
  left: 20px;
  right: 20px;
  color: #fff;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-icon {
  padding: 7px;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-icon {
  position: absolute;
  left: 0;
  top: 0;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-send-icon {
  position: absolute;
  right: 0;
  top: 0;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box {
  position: absolute;
  background: rgba(28, 28, 28, 0.9);
  bottom: 41px;
  left: 0;
  box-shadow: 0 0 25px rgba(0, 0, 0, 0.3);
  border-radius: 4px;
  padding: 10px 10px 16px;
  font-size: 14px;
  width: 204px;
  transition: all 0.3s ease-in-out;
  transform: scale(0);
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box.dplayer-comment-setting-open {
  transform: scale(1);
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box input[type=radio] {
  display: none;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box label {
  cursor: pointer;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-title {
  font-size: 13px;
  color: #fff;
  line-height: 30px;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-type {
  font-size: 0;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-type .dplayer-comment-setting-title {
  margin-bottom: 6px;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-type label:nth-child(2) span {
  border-radius: 4px 0 0 4px;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-type label:nth-child(4) span {
  border-radius: 0 4px 4px 0;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-type span {
  width: 33%;
  padding: 4px 6px;
  line-height: 16px;
  display: inline-block;
  font-size: 12px;
  color: #fff;
  border: 1px solid #fff;
  margin-right: -1px;
  box-sizing: border-box;
  text-align: center;
  cursor: pointer;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-type input:checked + span {
  background: #E4E4E6;
  color: #1c1c1c;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-color {
  font-size: 0;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-color label {
  font-size: 0;
  padding: 6px;
  display: inline-block;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-color span {
  width: 22px;
  height: 22px;
  display: inline-block;
  border-radius: 50%;
  box-sizing: border-box;
  cursor: pointer;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-setting-box .dplayer-comment-setting-color span:hover {
  animation: my-face 5s infinite ease-in-out;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-input {
  outline: none;
  border: none;
  padding: 8px 31px;
  font-size: 14px;
  line-height: 18px;
  text-align: center;
  border-radius: 4px;
  background: none;
  margin: 0;
  height: 100%;
  box-sizing: border-box;
  width: 100%;
  color: #fff;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-input::placeholder {
  color: #fff;
  opacity: 0.8;
}
.dplayer-controller .dplayer-icons.dplayer-comment-box .dplayer-comment-input::-ms-clear {
  display: none;
}
.dplayer-controller .dplayer-icons.dplayer-icons-left .dplayer-icon {
  padding: 7px;
}
.dplayer-controller .dplayer-icons.dplayer-icons-right {
  right: 20px;
}
.dplayer-controller .dplayer-icons.dplayer-icons-right .dplayer-icon {
  padding: 8px;
}
.dplayer-controller .dplayer-icons .dplayer-time,
.dplayer-controller .dplayer-icons .dplayer-live-badge {
  line-height: 38px;
  color: #eee;
  text-shadow: 0 0 2px rgba(0, 0, 0, 0.5);
  vertical-align: middle;
  font-size: 13px;
  cursor: default;
}
.dplayer-controller .dplayer-icons .dplayer-live-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  vertical-align: 4%;
  margin-right: 5px;
  content: '';
  border-radius: 6px;
}
.dplayer-controller .dplayer-icons .dplayer-icon {
  width: 40px;
  height: 100%;
  border: none;
  background-color: transparent;
  outline: none;
  cursor: pointer;
  vertical-align: middle;
  box-sizing: border-box;
  display: inline-block;
}
.dplayer-controller .dplayer-icons .dplayer-icon .dplayer-icon-content {
  transition: all 0.2s ease-in-out;
  opacity: 0.8;
}
.dplayer-controller .dplayer-icons .dplayer-icon:hover .dplayer-icon-content {
  opacity: 1;
}
.dplayer-controller .dplayer-icons .dplayer-icon.dplayer-quality-icon {
  color: #fff;
  width: auto;
  line-height: 22px;
  font-size: 14px;
}
.dplayer-controller .dplayer-icons .dplayer-icon.dplayer-comment-icon {
  padding: 10px 9px 9px;
}
.dplayer-controller .dplayer-icons .dplayer-icon.dplayer-setting-icon {
  padding-top: 8.5px;
}
.dplayer-controller .dplayer-icons .dplayer-icon.dplayer-volume-icon {
  width: 43px;
}
.dplayer-controller .dplayer-icons .dplayer-volume {
  position: relative;
  display: inline-block;
  cursor: pointer;
  height: 100%;
}
.dplayer-controller .dplayer-icons .dplayer-volume:hover .dplayer-volume-bar-wrap .dplayer-volume-bar {
  width: 45px;
}
.dplayer-controller .dplayer-icons .dplayer-volume:hover .dplayer-volume-bar-wrap .dplayer-volume-bar .dplayer-volume-bar-inner .dplayer-thumb {
  transform: scale(1);
}
.dplayer-controller .dplayer-icons .dplayer-volume.dplayer-volume-active .dplayer-volume-bar-wrap .dplayer-volume-bar {
  width: 45px;
}
.dplayer-controller .dplayer-icons .dplayer-volume.dplayer-volume-active .dplayer-volume-bar-wrap .dplayer-volume-bar .dplayer-volume-bar-inner .dplayer-thumb {
  transform: scale(1);
}
.dplayer-controller .dplayer-icons .dplayer-volume .dplayer-volume-bar-wrap {
  display: inline-block;
  margin: 0 10px 0 -5px;
  vertical-align: middle;
  height: 100%;
}
.dplayer-controller .dplayer-icons .dplayer-volume .dplayer-volume-bar-wrap .dplayer-volume-bar {
  position: relative;
  top: 17px;
  width: 0;
  height: 3px;
  background: #aaa;
  transition: all 0.3s ease-in-out;
}
.dplayer-controller .dplayer-icons .dplayer-volume .dplayer-volume-bar-wrap .dplayer-volume-bar .dplayer-volume-bar-inner {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 100%;
  transition: all 0.1s ease;
  will-change: width;
}
.dplayer-controller .dplayer-icons .dplayer-volume .dplayer-volume-bar-wrap .dplayer-volume-bar .dplayer-volume-bar-inner .dplayer-thumb {
  position: absolute;
  top: 0;
  right: 5px;
  margin-top: -4px;
  margin-right: -10px;
  height: 11px;
  width: 11px;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  transform: scale(0);
}
.dplayer-controller .dplayer-icons .dplayer-subtitle-btn {
  display: inline-block;
  height: 100%;
}
.dplayer-controller .dplayer-icons .dplayer-subtitles {
  display: inline-block;
  height: 100%;
}
.dplayer-controller .dplayer-icons .dplayer-subtitles .dplayer-subtitles-box {
  position: absolute;
  right: 0;
  bottom: 50px;
  transform: scale(0);
  width: fit-content;
  max-width: 240px;
  min-width: 120px;
  border-radius: 2px;
  background: rgba(28, 28, 28, 0.9);
  padding: 7px 0;
  transition: all 0.3s ease-in-out;
  overflow: auto;
  z-index: 2;
}
.dplayer-controller .dplayer-icons .dplayer-subtitles .dplayer-subtitles-box.dplayer-subtitles-panel {
  display: block;
}
.dplayer-controller .dplayer-icons .dplayer-subtitles .dplayer-subtitles-box.dplayer-subtitles-box-open {
  transform: scale(1);
}
.dplayer-controller .dplayer-icons .dplayer-subtitles .dplayer-subtitles-item {
  height: 30px;
  padding: 5px 10px;
  box-sizing: border-box;
  cursor: pointer;
  position: relative;
}
.dplayer-controller .dplayer-icons .dplayer-subtitles .dplayer-subtitles-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
}
.dplayer-controller .dplayer-icons .dplayer-setting {
  display: inline-block;
  height: 100%;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box {
  position: absolute;
  right: 0;
  bottom: 50px;
  transform: scale(0);
  width: 150px;
  border-radius: 2px;
  background: rgba(28, 28, 28, 0.9);
  padding: 7px 0;
  transition: all 0.3s ease-in-out;
  overflow: hidden;
  z-index: 2;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box > div {
  display: none;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box > div.dplayer-setting-origin-panel {
  display: block;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box.dplayer-setting-box-open {
  transform: scale(1);
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box.dplayer-setting-box-narrow {
  width: 70px;
  text-align: center;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box.dplayer-setting-box-speed .dplayer-setting-origin-panel {
  display: none;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box.dplayer-setting-box-speed .dplayer-setting-speed-panel {
  display: block;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-item,
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-speed-item {
  height: 30px;
  padding: 5px 10px;
  box-sizing: border-box;
  cursor: pointer;
  position: relative;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-item:hover,
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-speed-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-danmaku {
  padding: 5px 0;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-danmaku .dplayer-label {
  padding: 0 10px;
  display: inline;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-danmaku:hover .dplayer-label {
  display: none;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-danmaku:hover .dplayer-danmaku-bar-wrap {
  display: inline-block;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-danmaku.dplayer-setting-danmaku-active .dplayer-label {
  display: none;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-danmaku.dplayer-setting-danmaku-active .dplayer-danmaku-bar-wrap {
  display: inline-block;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-danmaku .dplayer-danmaku-bar-wrap {
  padding: 0 10px;
  box-sizing: border-box;
  display: none;
  vertical-align: middle;
  height: 100%;
  width: 100%;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-danmaku .dplayer-danmaku-bar-wrap .dplayer-danmaku-bar {
  position: relative;
  top: 8.5px;
  width: 100%;
  height: 3px;
  background: #fff;
  transition: all 0.3s ease-in-out;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-danmaku .dplayer-danmaku-bar-wrap .dplayer-danmaku-bar .dplayer-danmaku-bar-inner {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 100%;
  transition: all 0.1s ease;
  background: #aaa;
  will-change: width;
}
.dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-danmaku .dplayer-danmaku-bar-wrap .dplayer-danmaku-bar .dplayer-danmaku-bar-inner .dplayer-thumb {
  position: absolute;
  top: 0;
  right: 5px;
  margin-top: -4px;
  margin-right: -10px;
  height: 11px;
  width: 11px;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  background: #aaa;
}
.dplayer-controller .dplayer-icons .dplayer-full {
  display: inline-block;
  height: 100%;
  position: relative;
}
.dplayer-controller .dplayer-icons .dplayer-full:hover .dplayer-full-in-icon {
  display: block;
}
.dplayer-controller .dplayer-icons .dplayer-full .dplayer-full-in-icon {
  position: absolute;
  top: -30px;
  z-index: 1;
  display: none;
}
.dplayer-controller .dplayer-icons .dplayer-quality {
  position: relative;
  display: inline-block;
  height: 100%;
  z-index: 2;
}
.dplayer-controller .dplayer-icons .dplayer-quality:hover .dplayer-quality-list {
  display: block;
}
.dplayer-controller .dplayer-icons .dplayer-quality:hover .dplayer-quality-mask {
  display: block;
}
.dplayer-controller .dplayer-icons .dplayer-quality .dplayer-quality-mask {
  display: none;
  position: absolute;
  bottom: 38px;
  left: -18px;
  width: 80px;
  padding-bottom: 12px;
}
.dplayer-controller .dplayer-icons .dplayer-quality .dplayer-quality-list {
  display: none;
  font-size: 12px;
  width: 80px;
  border-radius: 2px;
  background: rgba(28, 28, 28, 0.9);
  padding: 5px 0;
  transition: all 0.3s ease-in-out;
  overflow: hidden;
  color: #fff;
  text-align: center;
}
.dplayer-controller .dplayer-icons .dplayer-quality .dplayer-quality-item {
  height: 25px;
  box-sizing: border-box;
  cursor: pointer;
  line-height: 25px;
}
.dplayer-controller .dplayer-icons .dplayer-quality .dplayer-quality-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
}
.dplayer-controller .dplayer-icons .dplayer-comment {
  display: inline-block;
  height: 100%;
}
.dplayer-controller .dplayer-icons .dplayer-label {
  color: #eee;
  font-size: 13px;
  display: inline-block;
  vertical-align: middle;
  white-space: nowrap;
}
.dplayer-controller .dplayer-icons .dplayer-toggle {
  width: 32px;
  height: 20px;
  text-align: center;
  font-size: 0;
  vertical-align: middle;
  position: absolute;
  top: 5px;
  right: 10px;
}
.dplayer-controller .dplayer-icons .dplayer-toggle input {
  max-height: 0;
  max-width: 0;
  display: none;
}
.dplayer-controller .dplayer-icons .dplayer-toggle input + label {
  display: inline-block;
  position: relative;
  box-shadow: #dfdfdf 0 0 0 0 inset;
  border: 1px solid #dfdfdf;
  height: 20px;
  width: 32px;
  border-radius: 10px;
  box-sizing: border-box;
  cursor: pointer;
  transition: 0.2s ease-in-out;
}
.dplayer-controller .dplayer-icons .dplayer-toggle input + label:before {
  content: "";
  position: absolute;
  display: block;
  height: 18px;
  width: 18px;
  top: 0;
  left: 0;
  border-radius: 15px;
  transition: 0.2s ease-in-out;
}
.dplayer-controller .dplayer-icons .dplayer-toggle input + label:after {
  content: "";
  position: absolute;
  display: block;
  left: 0;
  top: 0;
  border-radius: 15px;
  background: #fff;
  transition: 0.2s ease-in-out;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
  height: 18px;
  width: 18px;
}
.dplayer-controller .dplayer-icons .dplayer-toggle input:checked + label {
  border-color: rgba(255, 255, 255, 0.5);
}
.dplayer-controller .dplayer-icons .dplayer-toggle input:checked + label:before {
  width: 30px;
  background: rgba(255, 255, 255, 0.5);
}
.dplayer-controller .dplayer-icons .dplayer-toggle input:checked + label:after {
  left: 12px;
}
.dplayer-mobile-play {
  display: none;
  width: 50px;
  height: 50px;
  border: none;
  background-color: transparent;
  outline: none;
  cursor: pointer;
  box-sizing: border-box;
  bottom: 0;
  opacity: 0.8;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
}
.dplayer-danmaku {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  font-size: 22px;
  color: #fff;
}
.dplayer-danmaku .dplayer-danmaku-item {
  display: inline-block;
  pointer-events: none;
  user-select: none;
  cursor: default;
  white-space: nowrap;
  text-shadow: 0.5px 0.5px 0.5px rgba(0, 0, 0, 0.5);
}
.dplayer-danmaku .dplayer-danmaku-item--demo {
  position: absolute;
  visibility: hidden;
}
.dplayer-danmaku .dplayer-danmaku-right {
  position: absolute;
  right: 0;
  transform: translateX(100%);
}
.dplayer-danmaku .dplayer-danmaku-right.dplayer-danmaku-move {
  will-change: transform;
  animation-name: 'danmaku';
  animation-timing-function: linear;
  animation-play-state: paused;
}
@keyframes danmaku {
  from {
    transform: translateX(100%);
  }
}
.dplayer-danmaku .dplayer-danmaku-top,
.dplayer-danmaku .dplayer-danmaku-bottom {
  position: absolute;
  width: 100%;
  text-align: center;
  visibility: hidden;
}
.dplayer-danmaku .dplayer-danmaku-top.dplayer-danmaku-move,
.dplayer-danmaku .dplayer-danmaku-bottom.dplayer-danmaku-move {
  will-change: visibility;
  animation-name: 'danmaku-center';
  animation-timing-function: linear;
  animation-play-state: paused;
}
@keyframes danmaku-center {
  from {
    visibility: visible;
  }
  to {
    visibility: visible;
  }
}
.dplayer-logo {
  pointer-events: none;
  position: absolute;
  left: 20px;
  top: 20px;
  max-width: 50px;
  max-height: 50px;
}
.dplayer-logo img {
  max-width: 100%;
  max-height: 100%;
  background: none;
}
.dplayer-menu {
  position: absolute;
  width: 170px;
  border-radius: 2px;
  background: rgba(28, 28, 28, 0.85);
  padding: 5px 0;
  overflow: hidden;
  z-index: 3;
  display: none;
}
.dplayer-menu.dplayer-menu-show {
  display: block;
}
.dplayer-menu .dplayer-menu-item {
  height: 30px;
  box-sizing: border-box;
  cursor: pointer;
}
.dplayer-menu .dplayer-menu-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
}
.dplayer-menu .dplayer-menu-item a {
  padding: 0 10px;
  line-height: 30px;
  color: #eee;
  font-size: 13px;
  display: inline-block;
  vertical-align: middle;
  width: 100%;
  box-sizing: border-box;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.dplayer-menu .dplayer-menu-item a:hover {
  text-decoration: none;
}
.dplayer-notice-list {
  position: absolute;
  bottom: 60px;
  left: 20px;
}
.dplayer-notice-list .dplayer-notice {
  border-radius: 2px;
  background: rgba(28, 28, 28, 0.9);
  transition: all 0.3s ease-in-out;
  overflow: hidden;
  color: #fff;
  display: table;
  pointer-events: none;
  animation: showNotice 0.3s ease 1 forwards;
}
.dplayer-notice-list .remove-notice {
  animation: removeNotice 0.3s ease 1 forwards;
}
@keyframes showNotice {
  from {
    padding: 0;
    font-size: 0;
    margin-top: 0;
  }
  to {
    padding: 7px 20px;
    font-size: 14px;
    margin-top: 5px;
  }
}
@keyframes removeNotice {
  0% {
    padding: 7px 20px;
    font-size: 14px;
    margin-top: 5px;
  }
  20% {
    font-size: 12px;
  }
  21% {
    font-size: 0;
    padding: 7px 10px;
  }
  100% {
    padding: 0;
    margin-top: 0;
    font-size: 0;
  }
}
.dplayer-subtitle {
  position: absolute;
  bottom: 40px;
  width: 90%;
  left: 5%;
  text-align: center;
  color: #fff;
  text-shadow: 0.5px 0.5px 0.5px rgba(0, 0, 0, 0.5);
  font-size: 20px;
}
.dplayer-subtitle.dplayer-subtitle-hide {
  display: none;
}
.dplayer-mask {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1;
  display: none;
}
.dplayer-mask.dplayer-mask-show {
  display: block;
}
.dplayer-video-wrap {
  position: relative;
  background: #000;
  font-size: 0;
  width: 100%;
  height: 100%;
}
.dplayer-video-wrap .dplayer-video {
  width: 100%;
  height: 100%;
  display: none;
}
.dplayer-video-wrap .dplayer-video-current {
  display: block;
}
.dplayer-video-wrap .dplayer-video-prepare {
  display: none;
}
.dplayer-info-panel {
  position: absolute;
  top: 10px;
  left: 10px;
  width: 400px;
  background: rgba(28, 28, 28, 0.8);
  padding: 10px;
  color: #fff;
  font-size: 12px;
  border-radius: 2px;
}
.dplayer-info-panel-hide {
  display: none;
}
.dplayer-info-panel .dplayer-info-panel-close {
  cursor: pointer;
  position: absolute;
  right: 10px;
  top: 10px;
}
.dplayer-info-panel .dplayer-info-panel-item > span {
  display: inline-block;
  vertical-align: middle;
  line-height: 15px;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.dplayer-info-panel .dplayer-info-panel-item-title {
  width: 100px;
  text-align: right;
  margin-right: 10px;
}
.dplayer-info-panel .dplayer-info-panel-item-data {
  width: 260px;
}
`,`.dplayer {
    position: relative;
    overflow: hidden;
    user-select: none;
    line-height: 1;

    * {
        box-sizing: content-box;
    }

    svg {
        width: 100%;
        height: 100%;

        path,
        circle {
            fill: #fff;
        }
    }

    &:-webkit-full-screen {
        width: 100%;
        height: 100%;
        background: #000;
        position: fixed;
        z-index: 100000;
        left: 0;
        top: 0;
        margin: 0;
        padding: 0;
        transform: translate(0, 0);
        
    }

    &.dplayer-no-danmaku {
        .dplayer-controller .dplayer-icons .dplayer-setting .dplayer-setting-box {
            .dplayer-setting-showdan,
            .dplayer-setting-danmaku,
            .dplayer-setting-danunlimit {
                display: none;
            }
        }

        .dplayer-controller .dplayer-icons .dplayer-comment {
            display: none;
        }

        .dplayer-danmaku {
            display: none;
        }
    }

    &.dplayer-live {
        .dplayer-time {
            display: none;
        }
        .dplayer-bar-wrap {
            display: none;
        }
        .dplayer-setting-speed {
            display: none;
        }
        .dplayer-setting-loop {
            display: none;
        }

        &.dplayer-no-danmaku {
            .dplayer-setting {
                display: none;
            }
        }
    }

    &.dplayer-arrow {
        .dplayer-danmaku {
            font-size: 18px;
        }
        .dplayer-icon {
            margin: 0 -3px;
        }
    }

    &.dplayer-playing {
        .dplayer-danmaku .dplayer-danmaku-move {
            animation-play-state: running;
        }

        @media (min-width: 900px) {
            .dplayer-controller-mask {
                opacity: 0;
            }
            .dplayer-controller {
                opacity: 0;
            }

            &:hover {
                .dplayer-controller-mask {
                    opacity: 1;
                }
                .dplayer-controller {
                    opacity: 1;
                }
            }
        }
    }

    &.dplayer-loading {
        .dplayer-bezel .diplayer-loading-icon {
            display: block;
        }
    }

    &.dplayer-loading,
    &.dplayer-paused {
        .dplayer-danmaku,
        .dplayer-danmaku-move {
            animation-play-state: paused;
        }
    }

    &.dplayer-hide-controller {
        cursor: none;

        .dplayer-controller-mask {
            opacity: 0;
            transform: translateY(100%);
        }
        .dplayer-controller {
            opacity: 0;
            transform: translateY(100%);
        }
    }
    &.dplayer-show-controller {
        .dplayer-controller-mask {
            opacity: 1;
        }
        .dplayer-controller {
            opacity: 1;
        }
    }
    &.dplayer-fulled {
        position: fixed;
        z-index: 100000;
        left: 0;
        top: 0;
        width: 100% !important;
        height: 100% !important;
    }
    &.dplayer-mobile {
        .dplayer-controller .dplayer-icons {
            .dplayer-volume,
            .dplayer-camera-icon,
            .dplayer-airplay-icon,
            .dplayer-chromecast-icon,
            .dplayer-play-icon {
                display: none;
            }
            .dplayer-full .dplayer-full-in-icon {
                position: static;
                display: inline-block;
            }
        }

        .dplayer-bar-time {
            display: none;
        }

        &.dplayer-hide-controller {
            .dplayer-mobile-play {
                display: none;
            }
        }

        .dplayer-mobile-play {
            display: block;
        }
    }
}

// To hide scroll bar, apply this class to <body>
.dplayer-web-fullscreen-fix {
    position: fixed;
    top: 0;
    left: 0;
    margin: 0;
    padding: 0;
}
`,`@import '../../node_modules/balloon-css/balloon.css';

[data-balloon]:before {
    display: none;
}

[data-balloon]:after {
    padding: 0.3em 0.7em;
    background: rgba(17, 17, 17, 0.7);
}

[data-balloon][data-balloon-pos="up"]:after {
    margin-bottom: 0;
}`,`.dplayer-bezel {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    font-size: 22px;
    color: #fff;
    pointer-events: none;
    .dplayer-bezel-icon {
        position: absolute;
        top: 50%;
        left: 50%;
        margin: -26px 0 0 -26px;
        height: 52px;
        width: 52px;
        padding: 12px;
        box-sizing: border-box;
        background: rgba(0, 0, 0, .5);
        border-radius: 50%;
        opacity: 0;
        pointer-events: none;
        &.dplayer-bezel-transition {
            animation: bezel-hide .5s linear;
        }
        @keyframes bezel-hide {
            from {
                opacity: 1;
                transform: scale(1);
            }
            to {
                opacity: 0;
                transform: scale(2);
            }
        }
    }
    .dplayer-danloading {
        position: absolute;
        top: 50%;
        margin-top: -7px;
        width: 100%;
        text-align: center;
        font-size: 14px;
        line-height: 14px;
        animation: my-face 5s infinite ease-in-out;
    }
    .diplayer-loading-icon {
        display: none;
        position: absolute;
        top: 50%;
        left: 50%;
        margin: -18px 0 0 -18px;
        height: 36px;
        width: 36px;
        pointer-events: none;
        .diplayer-loading-hide {
            display: none;
        }
        .diplayer-loading-dot {
            animation: diplayer-loading-dot-fade .8s ease infinite;
            opacity: 0;
            transform-origin: 4px 4px;
            each(range(7), {
                &.diplayer-loading-dot-@{value} {
                    animation-delay: (@value * 0.1s);
                }
            });
        }
        @keyframes diplayer-loading-dot-fade {
            0% {
                opacity: .7;
                transform: scale(1.2, 1.2)
            }
            50% {
                opacity: .25;
                transform: scale(.9, .9)
            }
            to {
                opacity: .25;
                transform: scale(.85, .85)
            }
        }
    }
}`,`.dplayer-notice-list{
    position: absolute;
    bottom: 60px;
    left: 20px;

    .dplayer-notice {
        border-radius: 2px;
        background: rgba(28, 28, 28, 0.9);
        transition: all .3s ease-in-out;
        overflow: hidden;
        color: #fff;
        display: table;
        pointer-events: none;
        animation: showNotice .3s ease 1 forwards;
    }

    .remove-notice{
        animation: removeNotice .3s ease 1 forwards;
    }
}

@keyframes showNotice {
    from {
        padding: 0;
        font-size: 0;
        margin-top: 0;
    }
    to {
        padding: 7px 20px;
        font-size: 14px;
        margin-top: 5px;
    }
}

@keyframes removeNotice {
    0%{
        padding: 7px 20px;
        font-size: 14px;
        margin-top: 5px;
    }
    20%{
        font-size: 12px;
    }
    21%{
        font-size: 0;
        padding: 7px 10px;
    }
    100%{
        padding: 0;
        margin-top: 0;
        font-size: 0;
    }
}
`,`.dplayer-controller-mask {
    background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAADGCAYAAAAT+OqFAAAAdklEQVQoz42QQQ7AIAgEF/T/D+kbq/RWAlnQyyazA4aoAB4FsBSA/bFjuF1EOL7VbrIrBuusmrt4ZZORfb6ehbWdnRHEIiITaEUKa5EJqUakRSaEYBJSCY2dEstQY7AuxahwXFrvZmWl2rh4JZ07z9dLtesfNj5q0FU3A5ObbwAAAABJRU5ErkJggg==) repeat-x bottom;
    height: 98px;
    width: 100%;
    position: absolute;
    bottom: 0;
    transition: all 0.3s ease;
}

.dplayer-controller {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 41px;
    padding: 0 20px;
    user-select: none;
    transition: all 0.3s ease;
    &.dplayer-controller-comment {
        .dplayer-icons {
            display: none;
        }
        .dplayer-icons.dplayer-comment-box {
            display: block;
        }
    }
    .dplayer-bar-wrap {
        padding: 5px 0;
        cursor: pointer;
        position: absolute;
        bottom: 33px;
        width: calc(100% - 40px);
        height: 3px;
        &:hover {
            .dplayer-bar .dplayer-played .dplayer-thumb {
                transform: scale(1);
            }
            .dplayer-highlight {
                display: block;
                width: 8px;
                transform: translateX(-4px);
                top: 4px;
                height: 40%;
            }
        }
        .dplayer-highlight {
            z-index: 12;
            position: absolute;
            top: 5px;
            width: 6px;
            height: 20%;
            border-radius: 6px;
            background-color: #fff;
            text-align: center;
            transform: translateX(-3px);
            transition: all .2s ease-in-out;
            &:hover {
                .dplayer-highlight-text {
                    display: block;
                }
                &~.dplayer-bar-preview {
                    opacity: 0;
                }
                &~.dplayer-bar-time {
                    opacity: 0;
                }
            }
            .dplayer-highlight-text {
                display: none;
                position: absolute;
                left: 50%;
                top: -24px;
                padding: 5px 8px;
                background-color: rgba(0, 0, 0, .62);
                color: #fff;
                border-radius: 4px;
                font-size: 12px;
                white-space: nowrap;
                transform: translateX(-50%);
            }
        }
        .dplayer-bar-preview {
            position: absolute;
            background: #fff;
            pointer-events: none;
            display: none;
            background-size: 16000px 100%;
        }
        .dplayer-bar-preview-canvas {
            position: absolute;
            width: 100%;
            height: 100%;
            z-index: 1;
            pointer-events: none;
        }
        .dplayer-bar-time {
            &.hidden {
                opacity: 0;
            }
            position: absolute;
            left: 0px;
            top: -20px;
            border-radius: 4px;
            padding: 5px 7px;
            background-color: rgba(0, 0, 0, 0.62);
            color: #fff;
            font-size: 12px;
            text-align: center;
            opacity: 1;
            transition: opacity .1s ease-in-out;
            word-wrap: normal;
            word-break: normal;
            z-index: 2;
            pointer-events: none;
        }
        .dplayer-bar {
            position: relative;
            height: 3px;
            width: 100%;
            background: rgba(255, 255, 255, .2);
            cursor: pointer;
            .dplayer-loaded {
                position: absolute;
                left: 0;
                top: 0;
                bottom: 0;
                background: rgba(255, 255, 255, .4);
                height: 3px;
                transition: all 0.5s ease;
                will-change: width;
            }
            .dplayer-played {
                position: absolute;
                left: 0;
                top: 0;
                bottom: 0;
                height: 3px;
                will-change: width;
                .dplayer-thumb {
                    position: absolute;
                    top: 0;
                    right: 5px;
                    margin-top: -4px;
                    margin-right: -10px;
                    height: 11px;
                    width: 11px;
                    border-radius: 50%;
                    cursor: pointer;
                    transition: all .3s ease-in-out;
                    transform: scale(0);
                }
            }
        }
    }
    .dplayer-icons {
        height: 38px;
        position: absolute;
        bottom: 0;
        &.dplayer-comment-box {
            display: none;
            position: absolute;
            transition: all .3s ease-in-out;
            z-index: 2;
            height: 38px;
            bottom: 0;
            left: 20px;
            right: 20px;
            color: #fff;
            .dplayer-icon {
                padding: 7px;
            }
            .dplayer-comment-setting-icon {
                position: absolute;
                left: 0;
                top: 0;
            }
            .dplayer-send-icon {
                position: absolute;
                right: 0;
                top: 0;
            }
            .dplayer-comment-setting-box {
                position: absolute;
                background: rgba(28, 28, 28, 0.9);
                bottom: 41px;
                left: 0;
                box-shadow: 0 0 25px rgba(0, 0, 0, .3);
                border-radius: 4px;
                padding: 10px 10px 16px;
                font-size: 14px;
                width: 204px;
                transition: all .3s ease-in-out;
                transform: scale(0);
                &.dplayer-comment-setting-open {
                    transform: scale(1);
                }
                input[type=radio] {
                    display: none;
                }
                label {
                    cursor: pointer;
                }
                .dplayer-comment-setting-title {
                    font-size: 13px;
                    color: #fff;
                    line-height: 30px;
                }
                .dplayer-comment-setting-type {
                    font-size: 0;
                    .dplayer-comment-setting-title {
                        margin-bottom: 6px;
                    }
                    label {
                        &:nth-child(2) {
                            span {
                                border-radius: 4px 0 0 4px;
                            }
                        }
                        &:nth-child(4) {
                            span {
                                border-radius: 0 4px 4px 0;
                            }
                        }
                    }
                    span {
                        width: 33%;
                        padding: 4px 6px;
                        line-height: 16px;
                        display: inline-block;
                        font-size: 12px;
                        color: #fff;
                        border: 1px solid #fff;
                        margin-right: -1px;
                        box-sizing: border-box;
                        text-align: center;
                        cursor: pointer;
                    }
                    input:checked+span {
                        background: #E4E4E6;
                        color: #1c1c1c;
                    }
                }
                .dplayer-comment-setting-color {
                    font-size: 0;
                    label {
                        font-size: 0;
                        padding: 6px;
                        display: inline-block;
                    }
                    span {
                        width: 22px;
                        height: 22px;
                        display: inline-block;
                        border-radius: 50%;
                        box-sizing: border-box;
                        cursor: pointer;
                        &:hover {
                            animation: my-face 5s infinite ease-in-out;
                        }
                    }
                }
            }
            .dplayer-comment-input {
                outline: none;
                border: none;
                padding: 8px 31px;
                font-size: 14px;
                line-height: 18px;
                text-align: center;
                border-radius: 4px;
                background: none;
                margin: 0;
                height: 100%;
                box-sizing: border-box;
                width: 100%;
                color: #fff;
                &::placeholder {
                    color: #fff;
                    opacity: 0.8;
                }
                &::-ms-clear {
                    display: none;
                }
            }
        }
        &.dplayer-icons-left {
            .dplayer-icon {
                padding: 7px;
            }
        }
        &.dplayer-icons-right {
            right: 20px;
            .dplayer-icon {
                padding: 8px;
            }
        }
        .dplayer-time,
        .dplayer-live-badge {
            line-height: 38px;
            color: #eee;
            text-shadow: 0 0 2px rgba(0, 0, 0, .5);
            vertical-align: middle;
            font-size: 13px;
            cursor: default;
        }
        .dplayer-live-dot {
            display: inline-block;
            width: 6px;
            height: 6px;
            vertical-align: 4%;
            margin-right: 5px;
            content: '';
            border-radius: 6px;
        }
        .dplayer-icon {
            width: 40px;
            height: 100%;
            border: none;
            background-color: transparent;
            outline: none;
            cursor: pointer;
            vertical-align: middle;
            box-sizing: border-box;
            display: inline-block;
            .dplayer-icon-content {
                transition: all .2s ease-in-out;
                opacity: .8;
            }
            &:hover {
                .dplayer-icon-content {
                    opacity: 1;
                }
            }
            &.dplayer-quality-icon {
                color: #fff;
                width: auto;
                line-height: 22px;
                font-size: 14px;
            }
            &.dplayer-comment-icon {
                padding: 10px 9px 9px;
            }
            &.dplayer-setting-icon {
                padding-top: 8.5px;
            }
            &.dplayer-volume-icon {
                width: 43px;
            }
        }
        .dplayer-volume {
            position: relative;
            display: inline-block;
            cursor: pointer;
            height: 100%;
            &:hover {
                .dplayer-volume-bar-wrap .dplayer-volume-bar {
                    width: 45px;
                }
                .dplayer-volume-bar-wrap .dplayer-volume-bar .dplayer-volume-bar-inner .dplayer-thumb {
                    transform: scale(1);
                }
            }
            &.dplayer-volume-active {
                .dplayer-volume-bar-wrap .dplayer-volume-bar {
                    width: 45px;
                }
                .dplayer-volume-bar-wrap .dplayer-volume-bar .dplayer-volume-bar-inner .dplayer-thumb {
                    transform: scale(1);
                }
            }
            .dplayer-volume-bar-wrap {
                display: inline-block;
                margin: 0 10px 0 -5px;
                vertical-align: middle;
                height: 100%;
                .dplayer-volume-bar {
                    position: relative;
                    top: 17px;
                    width: 0;
                    height: 3px;
                    background: #aaa;
                    transition: all 0.3s ease-in-out;
                    .dplayer-volume-bar-inner {
                        position: absolute;
                        bottom: 0;
                        left: 0;
                        height: 100%;
                        transition: all 0.1s ease;
                        will-change: width;
                        .dplayer-thumb {
                            position: absolute;
                            top: 0;
                            right: 5px;
                            margin-top: -4px;
                            margin-right: -10px;
                            height: 11px;
                            width: 11px;
                            border-radius: 50%;
                            cursor: pointer;
                            transition: all .3s ease-in-out;
                            transform: scale(0);
                        }
                    }
                }
            }
        }
        .dplayer-subtitle-btn {
            display: inline-block;
            height: 100%;
        }
        .dplayer-subtitles {
            display: inline-block;
            height: 100%;
            .dplayer-subtitles-box {
                position: absolute;
                right: 0;
                bottom: 50px;
                transform: scale(0);
                width: fit-content;
                max-width: 240px;
                min-width: 120px;
                border-radius: 2px;
                background: rgba(28, 28, 28, 0.9);
                padding: 7px 0;
                transition: all .3s ease-in-out;
                overflow: auto;
                z-index: 2;
                &.dplayer-subtitles-panel {
                    display: block;
                }
                &.dplayer-subtitles-box-open {
                    transform: scale(1);
                }
            }
            .dplayer-subtitles-item {
                height: 30px;
                padding: 5px 10px;
                box-sizing: border-box;
                cursor: pointer;
                position: relative;
                &:hover {
                    background-color: rgba(255, 255, 255, .1);
                }
            }
        }
        .dplayer-setting {
            display: inline-block;
            height: 100%;
            .dplayer-setting-box {
                position: absolute;
                right: 0;
                bottom: 50px;
                transform: scale(0);
                width: 150px;
                border-radius: 2px;
                background: rgba(28, 28, 28, 0.9);
                padding: 7px 0;
                transition: all .3s ease-in-out;
                overflow: hidden;
                z-index: 2;
                &>div {
                    display: none;
                    &.dplayer-setting-origin-panel {
                        display: block;
                    }
                }
                &.dplayer-setting-box-open {
                    transform: scale(1);
                }
                &.dplayer-setting-box-narrow {
                    width: 70px;
                    text-align: center;
                }
                &.dplayer-setting-box-speed {
                    .dplayer-setting-origin-panel {
                        display: none;
                    }
                    .dplayer-setting-speed-panel {
                        display: block;
                    }
                }
            }
            .dplayer-setting-item,
            .dplayer-setting-speed-item {
                height: 30px;
                padding: 5px 10px;
                box-sizing: border-box;
                cursor: pointer;
                position: relative;
                &:hover {
                    background-color: rgba(255, 255, 255, .1);
                }
            }
            .dplayer-setting-danmaku {
                padding: 5px 0;
                .dplayer-label {
                    padding: 0 10px;
                    display: inline;
                }
                &:hover {
                    .dplayer-label {
                        display: none;
                    }
                    .dplayer-danmaku-bar-wrap {
                        display: inline-block;
                    }
                }
                &.dplayer-setting-danmaku-active {
                    .dplayer-label {
                        display: none;
                    }
                    .dplayer-danmaku-bar-wrap {
                        display: inline-block;
                    }
                }
                .dplayer-danmaku-bar-wrap {
                    padding: 0 10px;
                    box-sizing: border-box;
                    display: none;
                    vertical-align: middle;
                    height: 100%;
                    width: 100%;
                    .dplayer-danmaku-bar {
                        position: relative;
                        top: 8.5px;
                        width: 100%;
                        height: 3px;
                        background: #fff;
                        transition: all 0.3s ease-in-out;
                        .dplayer-danmaku-bar-inner {
                            position: absolute;
                            bottom: 0;
                            left: 0;
                            height: 100%;
                            transition: all 0.1s ease;
                            background: #aaa;
                            will-change: width;
                            .dplayer-thumb {
                                position: absolute;
                                top: 0;
                                right: 5px;
                                margin-top: -4px;
                                margin-right: -10px;
                                height: 11px;
                                width: 11px;
                                border-radius: 50%;
                                cursor: pointer;
                                transition: all .3s ease-in-out;
                                background: #aaa;
                            }
                        }
                    }
                }
            }
        }
        .dplayer-full {
            display: inline-block;
            height: 100%;
            position: relative;
            &:hover {
                .dplayer-full-in-icon {
                    display: block;
                }
            }
            .dplayer-full-in-icon {
                position: absolute;
                top: -30px;
                z-index: 1;
                display: none;
            }
        }
        .dplayer-quality {
            position: relative;
            display: inline-block;
            height: 100%;
            z-index: 2;
            &:hover {
                .dplayer-quality-list {
                    display: block;
                }
                .dplayer-quality-mask {
                    display: block;
                }
            }
            .dplayer-quality-mask {
                display: none;
                position: absolute;
                bottom: 38px;
                left: -18px;
                width: 80px;
                padding-bottom: 12px;
            }
            .dplayer-quality-list {
                display: none;
                font-size: 12px;
                width: 80px;
                border-radius: 2px;
                background: rgba(28, 28, 28, 0.9);
                padding: 5px 0;
                transition: all .3s ease-in-out;
                overflow: hidden;
                color: #fff;
                text-align: center;
            }
            .dplayer-quality-item {
                height: 25px;
                box-sizing: border-box;
                cursor: pointer;
                line-height: 25px;
                &:hover {
                    background-color: rgba(255, 255, 255, .1);
                }
            }
        }
        .dplayer-comment {
            display: inline-block;
            height: 100%;
        }
        .dplayer-label {
            color: #eee;
            font-size: 13px;
            display: inline-block;
            vertical-align: middle;
            white-space: nowrap;
        }
        .dplayer-toggle {
            width: 32px;
            height: 20px;
            text-align: center;
            font-size: 0;
            vertical-align: middle;
            position: absolute;
            top: 5px;
            right: 10px;
            input {
                max-height: 0;
                max-width: 0;
                display: none;
            }
            input+label {
                display: inline-block;
                position: relative;
                box-shadow: rgb(223, 223, 223) 0 0 0 0 inset;
                border: 1px solid rgb(223, 223, 223);
                height: 20px;
                width: 32px;
                border-radius: 10px;
                box-sizing: border-box;
                cursor: pointer;
                transition: .2s ease-in-out;
            }
            input+label:before {
                content: "";
                position: absolute;
                display: block;
                height: 18px;
                width: 18px;
                top: 0;
                left: 0;
                border-radius: 15px;
                transition: .2s ease-in-out;
            }
            input+label:after {
                content: "";
                position: absolute;
                display: block;
                left: 0;
                top: 0;
                border-radius: 15px;
                background: #fff;
                transition: .2s ease-in-out;
                box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
                height: 18px;
                width: 18px;
            }
            input:checked+label {
                border-color: rgba(255, 255, 255, 0.5);
            }
            input:checked+label:before {
                width: 30px;
                background: rgba(255, 255, 255, 0.5);
            }
            input:checked+label:after {
                left: 12px;
            }
        }
    }
}

.dplayer-mobile-play {
    display: none;
    width: 50px;
    height: 50px;
    border: none;
    background-color: transparent;
    outline: none;
    cursor: pointer;
    box-sizing: border-box;
    position: absolute;
    bottom: 0;
    opacity: 0.8;
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
}`,`.dplayer-danmaku {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    font-size: 22px;
    color: #fff;
    .dplayer-danmaku-item {
        display: inline-block;
        pointer-events: none;
        user-select: none;
        cursor: default;
        white-space: nowrap;
        text-shadow: .5px .5px .5px rgba(0, 0, 0, .5);
        &--demo {
            position: absolute;
            visibility: hidden;
        }
    }
    .dplayer-danmaku-right {
        position: absolute;
        right: 0;
        transform: translateX(100%);
        &.dplayer-danmaku-move {
            will-change: transform;
            animation-name: 'danmaku';
            animation-timing-function: linear;
            animation-play-state: paused;
        }
    }
    @keyframes danmaku {
        from {
            transform: translateX(100%);
        }
    }
    .dplayer-danmaku-top,
    .dplayer-danmaku-bottom {
        position: absolute;
        width: 100%;
        text-align: center;
        visibility: hidden;
        &.dplayer-danmaku-move {
            will-change: visibility;
            animation-name: 'danmaku-center';
            animation-timing-function: linear;
            animation-play-state: paused;
        }
    }
    @keyframes danmaku-center {
        from {
            visibility: visible;
        }
        to {
            visibility: visible;
        }
    }
}`,`.dplayer-logo {
    pointer-events: none;
    position: absolute;
    left: 20px;
    top: 20px;
    max-width: 50px;
    max-height: 50px;
    img {
        max-width: 100%;
        max-height: 100%;
        background: none;
    }
}`,`.dplayer-menu {
    position: absolute;
    width: 170px;
    border-radius: 2px;
    background: rgba(28, 28, 28, 0.85);
    padding: 5px 0;
    overflow: hidden;
    z-index: 3;
    display: none;
    &.dplayer-menu-show {
        display: block;
    }
    .dplayer-menu-item {
        height: 30px;
        box-sizing: border-box;
        cursor: pointer;
        &:hover {
            background-color: rgba(255, 255, 255, .1);
        }
        a {
            display: inline-block;
            padding: 0 10px;
            line-height: 30px;
            color: #eee;
            font-size: 13px;
            display: inline-block;
            vertical-align: middle;
            width: 100%;
            box-sizing: border-box;
            white-space: nowrap;
            text-overflow: ellipsis;
            overflow: hidden;
            &:hover {
                text-decoration: none;
            }
        }
    }
}`,`.dplayer-subtitle {
    position: absolute;
    bottom: 40px;
    width: 90%;
    left: 5%;
    text-align: center;
    color: #fff;
    text-shadow: 0.5px 0.5px 0.5px rgba(0, 0, 0, 0.5);
    font-size: 20px;
    &.dplayer-subtitle-hide {
        display: none;
    }
}`,`.dplayer-mask {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 1;
    display: none;
    &.dplayer-mask-show {
        display: block;
    }
}

.dplayer-video-wrap {
    position: relative;
    background: #000;
    font-size: 0;
    width: 100%;
    height: 100%;
    .dplayer-video {
        width: 100%;
        height: 100%;
        display: none;
    }
    .dplayer-video-current {
        display: block;
    }
    .dplayer-video-prepare {
        display: none;
    }
}`,`.dplayer-info-panel {
    position: absolute;
    top: 10px;
    left: 10px;
    width: 400px;
    background: rgba(28, 28, 28, 0.8);
    padding: 10px;
    color: #fff;
    font-size: 12px;
    border-radius: 2px;

    &-hide {
        display: none;
    }

    .dplayer-info-panel-close {
        cursor: pointer;
        position: absolute;
        right: 10px;
        top: 10px;
    }

    .dplayer-info-panel-item {
        & > span {
            display: inline-block;
            vertical-align: middle;
            line-height: 15px;
            white-space: nowrap;
            text-overflow: ellipsis;
            overflow: hidden;
        }
    }

    .dplayer-info-panel-item-title {
        width: 100px;
        text-align: right;
        margin-right: 10px;
    }
    
    .dplayer-info-panel-item-data {
        width: 260px;
    }
}`],sourceRoot:""}]);const O=k},856:l=>{var c=[];function f(g){for(var h=-1,S=0;S<c.length;S++)if(c[S].identifier===g){h=S;break}return h}function m(g,h){for(var S={},C=[],w=0;w<g.length;w++){var E=g[w],k=h.base?E[0]+h.base:E[0],B=S[k]||0,O="".concat(k," ").concat(B);S[k]=B+1;var I=f(O),_={css:E[1],media:E[2],sourceMap:E[3],supports:E[4],layer:E[5]};if(I!==-1)c[I].references++,c[I].updater(_);else{var F=b(_,h);h.byIndex=w,c.splice(w,0,{identifier:O,updater:F,references:1})}C.push(O)}return C}function b(g,h){var S=h.domAPI(h);return S.update(g),function(C){if(C){if(C.css===g.css&&C.media===g.media&&C.sourceMap===g.sourceMap&&C.supports===g.supports&&C.layer===g.layer)return;S.update(g=C)}else S.remove()}}l.exports=function(g,h){var S=m(g=g||[],h=h||{});return function(C){C=C||[];for(var w=0;w<S.length;w++){var E=f(S[w]);c[E].references--}for(var k=m(C,h),B=0;B<S.length;B++){var O=f(S[B]);c[O].references===0&&(c[O].updater(),c.splice(O,1))}S=k}}},370:l=>{var c={};l.exports=function(f,m){var b=function(g){if(c[g]===void 0){var h=document.querySelector(g);if(window.HTMLIFrameElement&&h instanceof window.HTMLIFrameElement)try{h=h.contentDocument.head}catch{h=null}c[g]=h}return c[g]}(f);if(!b)throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");b.appendChild(m)}},278:l=>{l.exports=function(c){var f=document.createElement("style");return c.setAttributes(f,c.attributes),c.insert(f,c.options),f}},458:(l,c,f)=>{l.exports=function(m){var b=f.nc;b&&m.setAttribute("nonce",b)}},470:l=>{l.exports=function(c){var f=c.insertStyleElement(c);return{update:function(m){(function(b,g,h){var S="";h.supports&&(S+="@supports (".concat(h.supports,") {")),h.media&&(S+="@media ".concat(h.media," {"));var C=h.layer!==void 0;C&&(S+="@layer".concat(h.layer.length>0?" ".concat(h.layer):""," {")),S+=h.css,C&&(S+="}"),h.media&&(S+="}"),h.supports&&(S+="}");var w=h.sourceMap;w&&typeof btoa<"u"&&(S+=`
/*# sourceMappingURL=data:application/json;base64,`.concat(btoa(unescape(encodeURIComponent(JSON.stringify(w))))," */")),g.styleTagTransform(S,b,g.options)})(f,c,m)},remove:function(){(function(m){if(m.parentNode===null)return!1;m.parentNode.removeChild(m)})(f)}}}},488:l=>{l.exports=function(c,f){if(f.styleSheet)f.styleSheet.cssText=c;else{for(;f.firstChild;)f.removeChild(f.firstChild);f.appendChild(document.createTextNode(c))}}},251:l=>{l.exports='<svg viewBox="0 0 288 288" xmlns="http://www.w3.org/2000/svg"><path d="M288 90v96c0 20-16 36-36 36h-10c-16 0-16-24 0-24h10c7 0 12-5 12-12V90c0-7-5-12-12-12H36c-7 0-12 5-12 12v96c0 7 5 12 12 12h10c16 0 16 24 0 24H36c-20 0-36-16-36-36V90c0-20 16-36 36-36h216c20 0 36 16 36 36zm-120 62l48 68c14 20 1 38-20 38H92c-21 0-34-18-20-38l48-68c13-18 35-18 48 0z"></path></svg>'},113:l=>{l.exports='<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 32 32"><path d="M16 23c-3.309 0-6-2.691-6-6s2.691-6 6-6 6 2.691 6 6-2.691 6-6 6zM16 13c-2.206 0-4 1.794-4 4s1.794 4 4 4c2.206 0 4-1.794 4-4s-1.794-4-4-4zM27 28h-22c-1.654 0-3-1.346-3-3v-16c0-1.654 1.346-3 3-3h3c0.552 0 1 0.448 1 1s-0.448 1-1 1h-3c-0.551 0-1 0.449-1 1v16c0 0.552 0.449 1 1 1h22c0.552 0 1-0.448 1-1v-16c0-0.551-0.448-1-1-1h-11c-0.552 0-1-0.448-1-1s0.448-1 1-1h11c1.654 0 3 1.346 3 3v16c0 1.654-1.346 3-3 3zM24 10.5c0 0.828 0.672 1.5 1.5 1.5s1.5-0.672 1.5-1.5c0-0.828-0.672-1.5-1.5-1.5s-1.5 0.672-1.5 1.5zM15 4c0 0.552-0.448 1-1 1h-4c-0.552 0-1-0.448-1-1v0c0-0.552 0.448-1 1-1h4c0.552 0 1 0.448 1 1v0z"></path></svg>'},193:l=>{l.exports='<svg aria-hidden="true" focusable="false" data-prefix="fab" data-icon="chromecast" class="svg-inline--fa fa-chromecast fa-w-16" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="currentColor" d="M447.8,64H64c-23.6,0-42.7,19.1-42.7,42.7v63.9H64v-63.9h383.8v298.6H298.6V448H448c23.6,0,42.7-19.1,42.7-42.7V106.7 C490.7,83.1,471.4,64,447.8,64z M21.3,383.6L21.3,383.6l0,63.9h63.9C85.2,412.2,56.6,383.6,21.3,383.6L21.3,383.6z M21.3,298.6V341 c58.9,0,106.6,48.1,106.6,107h42.7C170.7,365.6,103.7,298.7,21.3,298.6z M213.4,448h42.7c-0.5-129.5-105.3-234.3-234.8-234.6l0,42.4 C127.3,255.6,213.3,342,213.4,448z"></path></svg>'},338:l=>{l.exports='<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 32 32"><path d="M27.090 0.131h-22.731c-2.354 0-4.262 1.839-4.262 4.109v16.401c0 2.269 1.908 4.109 4.262 4.109h4.262v-2.706h8.469l-8.853 8.135 1.579 1.451 7.487-6.88h9.787c2.353 0 4.262-1.84 4.262-4.109v-16.401c0-2.27-1.909-4.109-4.262-4.109v0zM28.511 19.304c0 1.512-1.272 2.738-2.841 2.738h-8.425l-0.076-0.070-0.076 0.070h-11.311c-1.569 0-2.841-1.226-2.841-2.738v-13.696c0-1.513 1.272-2.739 2.841-2.739h19.889c1.569 0 2.841-0.142 2.841 1.37v15.064z"></path></svg>'},807:l=>{l.exports='<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 32 32"><path d="M27.128 0.38h-22.553c-2.336 0-4.229 1.825-4.229 4.076v16.273c0 2.251 1.893 4.076 4.229 4.076h4.229v-2.685h8.403l-8.784 8.072 1.566 1.44 7.429-6.827h9.71c2.335 0 4.229-1.825 4.229-4.076v-16.273c0-2.252-1.894-4.076-4.229-4.076zM28.538 19.403c0 1.5-1.262 2.717-2.819 2.717h-8.36l-0.076-0.070-0.076 0.070h-11.223c-1.557 0-2.819-1.217-2.819-2.717v-13.589c0-1.501 1.262-2.718 2.819-2.718h19.734c1.557 0 2.819-0.141 2.819 1.359v14.947zM9.206 10.557c-1.222 0-2.215 0.911-2.215 2.036s0.992 2.035 2.215 2.035c1.224 0 2.216-0.911 2.216-2.035s-0.992-2.036-2.216-2.036zM22.496 10.557c-1.224 0-2.215 0.911-2.215 2.036s0.991 2.035 2.215 2.035c1.224 0 2.215-0.911 2.215-2.035s-0.991-2.036-2.215-2.036zM15.852 10.557c-1.224 0-2.215 0.911-2.215 2.036s0.991 2.035 2.215 2.035c1.222 0 2.215-0.911 2.215-2.035s-0.992-2.036-2.215-2.036z"></path></svg>'},300:l=>{l.exports='<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 32 33"><path d="M24.965 24.38h-18.132c-1.366 0-2.478-1.113-2.478-2.478v-11.806c0-1.364 1.111-2.478 2.478-2.478h18.132c1.366 0 2.478 1.113 2.478 2.478v11.806c0 1.364-1.11 2.478-2.478 2.478zM6.833 10.097v11.806h18.134l-0.002-11.806h-18.132zM2.478 28.928h5.952c0.684 0 1.238-0.554 1.238-1.239 0-0.684-0.554-1.238-1.238-1.238h-5.952v-5.802c0-0.684-0.554-1.239-1.238-1.239s-1.239 0.556-1.239 1.239v5.802c0 1.365 1.111 2.478 2.478 2.478zM30.761 19.412c-0.684 0-1.238 0.554-1.238 1.238v5.801h-5.951c-0.686 0-1.239 0.554-1.239 1.238 0 0.686 0.554 1.239 1.239 1.239h5.951c1.366 0 2.478-1.111 2.478-2.478v-5.801c0-0.683-0.554-1.238-1.239-1.238zM0 5.55v5.802c0 0.683 0.554 1.238 1.238 1.238s1.238-0.555 1.238-1.238v-5.802h5.952c0.684 0 1.238-0.554 1.238-1.238s-0.554-1.238-1.238-1.238h-5.951c-1.366-0.001-2.478 1.111-2.478 2.476zM32 11.35v-5.801c0-1.365-1.11-2.478-2.478-2.478h-5.951c-0.686 0-1.239 0.554-1.239 1.238s0.554 1.238 1.239 1.238h5.951v5.801c0 0.683 0.554 1.237 1.238 1.237 0.686 0.002 1.239-0.553 1.239-1.236z"></path></svg>'},574:l=>{l.exports='<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 32 33"><path d="M6.667 28h-5.333c-0.8 0-1.333-0.533-1.333-1.333v-5.333c0-0.8 0.533-1.333 1.333-1.333s1.333 0.533 1.333 1.333v4h4c0.8 0 1.333 0.533 1.333 1.333s-0.533 1.333-1.333 1.333zM30.667 28h-5.333c-0.8 0-1.333-0.533-1.333-1.333s0.533-1.333 1.333-1.333h4v-4c0-0.8 0.533-1.333 1.333-1.333s1.333 0.533 1.333 1.333v5.333c0 0.8-0.533 1.333-1.333 1.333zM30.667 12c-0.8 0-1.333-0.533-1.333-1.333v-4h-4c-0.8 0-1.333-0.533-1.333-1.333s0.533-1.333 1.333-1.333h5.333c0.8 0 1.333 0.533 1.333 1.333v5.333c0 0.8-0.533 1.333-1.333 1.333zM1.333 12c-0.8 0-1.333-0.533-1.333-1.333v-5.333c0-0.8 0.533-1.333 1.333-1.333h5.333c0.8 0 1.333 0.533 1.333 1.333s-0.533 1.333-1.333 1.333h-4v4c0 0.8-0.533 1.333-1.333 1.333z"></path></svg>'},182:l=>{l.exports='<svg version="1.1" viewBox="0 0 22 22"><svg x="7" y="1"><circle class="diplayer-loading-dot diplayer-loading-dot-0" cx="4" cy="4" r="2"></circle></svg><svg x="11" y="3"><circle class="diplayer-loading-dot diplayer-loading-dot-1" cx="4" cy="4" r="2"></circle></svg><svg x="13" y="7"><circle class="diplayer-loading-dot diplayer-loading-dot-2" cx="4" cy="4" r="2"></circle></svg><svg x="11" y="11"><circle class="diplayer-loading-dot diplayer-loading-dot-3" cx="4" cy="4" r="2"></circle></svg><svg x="7" y="13"><circle class="diplayer-loading-dot diplayer-loading-dot-4" cx="4" cy="4" r="2"></circle></svg><svg x="3" y="11"><circle class="diplayer-loading-dot diplayer-loading-dot-5" cx="4" cy="4" r="2"></circle></svg><svg x="1" y="7"><circle class="diplayer-loading-dot diplayer-loading-dot-6" cx="4" cy="4" r="2"></circle></svg><svg x="3" y="3"><circle class="diplayer-loading-dot diplayer-loading-dot-7" cx="4" cy="4" r="2"></circle></svg></svg>'},965:l=>{l.exports='<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 32 32"><path d="M19.357 2.88c1.749 0 3.366 0.316 4.851 0.946 1.485 0.632 2.768 1.474 3.845 2.533s1.922 2.279 2.532 3.661c0.611 1.383 0.915 2.829 0.915 4.334 0 1.425-0.304 2.847-0.915 4.271-0.611 1.425-1.587 2.767-2.928 4.028-0.855 0.813-1.811 1.607-2.869 2.38s-2.136 1.465-3.233 2.075c-1.099 0.61-2.198 1.098-3.296 1.465-1.098 0.366-2.115 0.549-3.051 0.549-1.343 0-2.441-0.438-3.296-1.311-0.854-0.876-1.281-2.41-1.281-4.608 0-0.366 0.020-0.773 0.060-1.221s0.062-0.895 0.062-1.343c0-0.773-0.183-1.353-0.55-1.738-0.366-0.387-0.793-0.58-1.281-0.58-0.652 0-1.21 0.295-1.678 0.886s-0.926 1.23-1.373 1.921c-0.447 0.693-0.905 1.334-1.372 1.923s-1.028 0.886-1.679 0.886c-0.529 0-1.048-0.427-1.556-1.282s-0.763-2.259-0.763-4.212c0-2.197 0.529-4.241 1.587-6.133s2.462-3.529 4.21-4.912c1.75-1.383 3.762-2.471 6.041-3.264 2.277-0.796 4.617-1.212 7.018-1.253zM7.334 15.817c0.569 0 1.047-0.204 1.434-0.611s0.579-0.875 0.579-1.404c0-0.569-0.193-1.047-0.579-1.434s-0.864-0.579-1.434-0.579c-0.529 0-0.987 0.193-1.373 0.579s-0.58 0.864-0.58 1.434c0 0.53 0.194 0.998 0.58 1.404 0.388 0.407 0.845 0.611 1.373 0.611zM12.216 11.79c0.691 0 1.292-0.254 1.8-0.763s0.762-1.107 0.762-1.8c0-0.732-0.255-1.343-0.762-1.831-0.509-0.489-1.109-0.732-1.8-0.732-0.732 0-1.342 0.244-1.831 0.732-0.488 0.488-0.732 1.098-0.732 1.831 0 0.693 0.244 1.292 0.732 1.8s1.099 0.763 1.831 0.763zM16.366 25.947c0.692 0 1.282-0.214 1.77-0.64s0.732-0.987 0.732-1.678-0.244-1.261-0.732-1.709c-0.489-0.448-1.078-0.671-1.77-0.671-0.65 0-1.21 0.223-1.678 0.671s-0.702 1.018-0.702 1.709c0 0.692 0.234 1.25 0.702 1.678s1.027 0.64 1.678 0.64zM19.113 9.592c0.651 0 1.129-0.203 1.433-0.611 0.305-0.406 0.459-0.874 0.459-1.404 0-0.488-0.154-0.947-0.459-1.373-0.304-0.427-0.782-0.641-1.433-0.641-0.529 0-1.008 0.193-1.434 0.58s-0.64 0.865-0.64 1.434c0 0.571 0.213 1.049 0.64 1.434 0.427 0.389 0.905 0.581 1.434 0.581zM24.848 12.826c0.57 0 1.067-0.213 1.495-0.64 0.427-0.427 0.64-0.947 0.64-1.556 0-0.57-0.214-1.068-0.64-1.495-0.428-0.427-0.927-0.64-1.495-0.64-0.611 0-1.129 0.213-1.555 0.64-0.428 0.427-0.642 0.926-0.642 1.495 0 0.611 0.213 1.129 0.642 1.556s0.947 0.64 1.555 0.64z"></path></svg>'},74:l=>{l.exports='<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 17 32"><path d="M14.080 4.8q2.88 0 2.88 2.048v18.24q0 2.112-2.88 2.112t-2.88-2.112v-18.24q0-2.048 2.88-2.048zM2.88 4.8q2.88 0 2.88 2.048v18.24q0 2.112-2.88 2.112t-2.88-2.112v-18.24q0-2.048 2.88-2.048z"></path></svg>'},730:l=>{l.exports='<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 16 32"><path d="M15.552 15.168q0.448 0.32 0.448 0.832 0 0.448-0.448 0.768l-13.696 8.512q-0.768 0.512-1.312 0.192t-0.544-1.28v-16.448q0-0.96 0.544-1.28t1.312 0.192z"></path></svg>'},428:l=>{l.exports='<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 32 32"><path d="M22 16l-10.105-10.6-1.895 1.987 8.211 8.613-8.211 8.612 1.895 1.988 8.211-8.613z"></path></svg>'},254:l=>{l.exports='<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 32 32"><path d="M13.725 30l3.9-5.325-3.9-1.125v6.45zM0 17.5l11.050 3.35 13.6-11.55-10.55 12.425 11.8 3.65 6.1-23.375-32 15.5z"></path></svg>'},934:l=>{l.exports='<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 32 28"><path d="M28.633 17.104c0.035 0.21 0.026 0.463-0.026 0.76s-0.14 0.598-0.262 0.904c-0.122 0.306-0.271 0.581-0.445 0.825s-0.367 0.419-0.576 0.524c-0.209 0.105-0.393 0.157-0.55 0.157s-0.332-0.035-0.524-0.105c-0.175-0.052-0.393-0.1-0.655-0.144s-0.528-0.052-0.799-0.026c-0.271 0.026-0.541 0.083-0.812 0.17s-0.502 0.236-0.694 0.445c-0.419 0.437-0.664 0.934-0.734 1.493s0.009 1.092 0.236 1.598c0.175 0.349 0.148 0.699-0.079 1.048-0.105 0.14-0.271 0.284-0.498 0.432s-0.476 0.284-0.747 0.406-0.555 0.218-0.851 0.288c-0.297 0.070-0.559 0.105-0.786 0.105-0.157 0-0.306-0.061-0.445-0.183s-0.236-0.253-0.288-0.393h-0.026c-0.192-0.541-0.52-1.009-0.982-1.402s-1-0.589-1.611-0.589c-0.594 0-1.131 0.197-1.611 0.589s-0.816 0.851-1.009 1.375c-0.087 0.21-0.218 0.362-0.393 0.458s-0.367 0.144-0.576 0.144c-0.244 0-0.52-0.044-0.825-0.131s-0.611-0.197-0.917-0.327c-0.306-0.131-0.581-0.284-0.825-0.458s-0.428-0.349-0.55-0.524c-0.087-0.122-0.135-0.266-0.144-0.432s0.057-0.397 0.197-0.694c0.192-0.402 0.266-0.86 0.223-1.375s-0.266-0.991-0.668-1.428c-0.244-0.262-0.541-0.432-0.891-0.511s-0.681-0.109-0.995-0.092c-0.367 0.017-0.742 0.087-1.127 0.21-0.244 0.070-0.489 0.052-0.734-0.052-0.192-0.070-0.371-0.231-0.537-0.485s-0.314-0.533-0.445-0.838c-0.131-0.306-0.231-0.62-0.301-0.943s-0.087-0.59-0.052-0.799c0.052-0.384 0.227-0.629 0.524-0.734 0.524-0.21 0.995-0.555 1.415-1.035s0.629-1.017 0.629-1.611c0-0.611-0.21-1.144-0.629-1.598s-0.891-0.786-1.415-0.996c-0.157-0.052-0.288-0.179-0.393-0.38s-0.157-0.406-0.157-0.616c0-0.227 0.035-0.48 0.105-0.76s0.162-0.55 0.275-0.812 0.244-0.502 0.393-0.72c0.148-0.218 0.31-0.38 0.485-0.485 0.14-0.087 0.275-0.122 0.406-0.105s0.275 0.052 0.432 0.105c0.524 0.21 1.070 0.275 1.637 0.197s1.070-0.327 1.506-0.747c0.21-0.209 0.362-0.467 0.458-0.773s0.157-0.607 0.183-0.904c0.026-0.297 0.026-0.568 0-0.812s-0.048-0.419-0.065-0.524c-0.035-0.105-0.066-0.227-0.092-0.367s-0.013-0.262 0.039-0.367c0.105-0.244 0.293-0.458 0.563-0.642s0.563-0.336 0.878-0.458c0.314-0.122 0.62-0.214 0.917-0.275s0.533-0.092 0.707-0.092c0.227 0 0.406 0.074 0.537 0.223s0.223 0.301 0.275 0.458c0.192 0.471 0.507 0.886 0.943 1.244s0.952 0.537 1.546 0.537c0.611 0 1.153-0.17 1.624-0.511s0.803-0.773 0.996-1.297c0.070-0.14 0.179-0.284 0.327-0.432s0.301-0.223 0.458-0.223c0.244 0 0.511 0.035 0.799 0.105s0.572 0.166 0.851 0.288c0.279 0.122 0.537 0.279 0.773 0.472s0.423 0.402 0.563 0.629c0.087 0.14 0.113 0.293 0.079 0.458s-0.070 0.284-0.105 0.354c-0.227 0.506-0.297 1.039-0.21 1.598s0.341 1.048 0.76 1.467c0.419 0.419 0.934 0.651 1.546 0.694s1.179-0.057 1.703-0.301c0.14-0.087 0.31-0.122 0.511-0.105s0.371 0.096 0.511 0.236c0.262 0.244 0.493 0.616 0.694 1.113s0.336 1 0.406 1.506c0.035 0.297-0.013 0.528-0.144 0.694s-0.266 0.275-0.406 0.327c-0.542 0.192-1.004 0.528-1.388 1.009s-0.576 1.026-0.576 1.637c0 0.594 0.162 1.113 0.485 1.559s0.747 0.764 1.27 0.956c0.122 0.070 0.227 0.14 0.314 0.21 0.192 0.157 0.323 0.358 0.393 0.602v0zM16.451 19.462c0.786 0 1.528-0.149 2.227-0.445s1.305-0.707 1.821-1.231c0.515-0.524 0.921-1.131 1.218-1.821s0.445-1.428 0.445-2.214c0-0.786-0.148-1.524-0.445-2.214s-0.703-1.292-1.218-1.808c-0.515-0.515-1.122-0.921-1.821-1.218s-1.441-0.445-2.227-0.445c-0.786 0-1.524 0.148-2.214 0.445s-1.292 0.703-1.808 1.218c-0.515 0.515-0.921 1.118-1.218 1.808s-0.445 1.428-0.445 2.214c0 0.786 0.149 1.524 0.445 2.214s0.703 1.297 1.218 1.821c0.515 0.524 1.118 0.934 1.808 1.231s1.428 0.445 2.214 0.445v0z"></path></svg>'},410:l=>{l.exports='<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 32 32"><path d="M26.667 5.333h-21.333c-0 0-0.001 0-0.001 0-1.472 0-2.666 1.194-2.666 2.666 0 0 0 0.001 0 0.001v-0 16c0 0 0 0.001 0 0.001 0 1.472 1.194 2.666 2.666 2.666 0 0 0.001 0 0.001 0h21.333c0 0 0.001 0 0.001 0 1.472 0 2.666-1.194 2.666-2.666 0-0 0-0.001 0-0.001v0-16c0-0 0-0.001 0-0.001 0-1.472-1.194-2.666-2.666-2.666-0 0-0.001 0-0.001 0h0zM5.333 16h5.333v2.667h-5.333v-2.667zM18.667 24h-13.333v-2.667h13.333v2.667zM26.667 24h-5.333v-2.667h5.333v2.667zM26.667 18.667h-13.333v-2.667h13.333v2.667z"></path></svg>'},644:l=>{l.exports='<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 21 32"><path d="M13.728 6.272v19.456q0 0.448-0.352 0.8t-0.8 0.32-0.8-0.32l-5.952-5.952h-4.672q-0.48 0-0.8-0.352t-0.352-0.8v-6.848q0-0.48 0.352-0.8t0.8-0.352h4.672l5.952-5.952q0.32-0.32 0.8-0.32t0.8 0.32 0.352 0.8zM20.576 16q0 1.344-0.768 2.528t-2.016 1.664q-0.16 0.096-0.448 0.096-0.448 0-0.8-0.32t-0.32-0.832q0-0.384 0.192-0.64t0.544-0.448 0.608-0.384 0.512-0.64 0.192-1.024-0.192-1.024-0.512-0.64-0.608-0.384-0.544-0.448-0.192-0.64q0-0.48 0.32-0.832t0.8-0.32q0.288 0 0.448 0.096 1.248 0.48 2.016 1.664t0.768 2.528z"></path></svg>'},324:l=>{l.exports='<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 21 32"><path d="M13.728 6.272v19.456q0 0.448-0.352 0.8t-0.8 0.32-0.8-0.32l-5.952-5.952h-4.672q-0.48 0-0.8-0.352t-0.352-0.8v-6.848q0-0.48 0.352-0.8t0.8-0.352h4.672l5.952-5.952q0.32-0.32 0.8-0.32t0.8 0.32 0.352 0.8z"></path></svg>'},437:l=>{l.exports='<svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 21 32"><path d="M13.728 6.272v19.456q0 0.448-0.352 0.8t-0.8 0.32-0.8-0.32l-5.952-5.952h-4.672q-0.48 0-0.8-0.352t-0.352-0.8v-6.848q0-0.48 0.352-0.8t0.8-0.352h4.672l5.952-5.952q0.32-0.32 0.8-0.32t0.8 0.32 0.352 0.8zM20.576 16q0 1.344-0.768 2.528t-2.016 1.664q-0.16 0.096-0.448 0.096-0.448 0-0.8-0.32t-0.32-0.832q0-0.384 0.192-0.64t0.544-0.448 0.608-0.384 0.512-0.64 0.192-1.024-0.192-1.024-0.512-0.64-0.608-0.384-0.544-0.448-0.192-0.64q0-0.48 0.32-0.832t0.8-0.32q0.288 0 0.448 0.096 1.248 0.48 2.016 1.664t0.768 2.528zM25.152 16q0 2.72-1.536 5.056t-4 3.36q-0.256 0.096-0.448 0.096-0.48 0-0.832-0.352t-0.32-0.8q0-0.704 0.672-1.056 1.024-0.512 1.376-0.8 1.312-0.96 2.048-2.4t0.736-3.104-0.736-3.104-2.048-2.4q-0.352-0.288-1.376-0.8-0.672-0.352-0.672-1.056 0-0.448 0.32-0.8t0.8-0.352q0.224 0 0.48 0.096 2.496 1.056 4 3.36t1.536 5.056z"></path></svg>'},897:(l,c,f)=>{var m=typeof self<"u"?self:typeof window<"u"?window:f.g!==void 0?f.g:{},b=Object.create(m),g=/["&'<>]/;function h(S){return typeof S!="string"&&(S=S==null?"":typeof S=="function"?h(S.call(S)):JSON.stringify(S)),S}b.$escape=function(S){return function(C){var w=""+C,E=g.exec(w);if(!E)return C;var k="",B=void 0,O=void 0,I=void 0;for(B=E.index,O=0;B<w.length;B++){switch(w.charCodeAt(B)){case 34:I="&#34;";break;case 38:I="&#38;";break;case 39:I="&#39;";break;case 60:I="&#60;";break;case 62:I="&#62;";break;default:continue}O!==B&&(k+=w.substring(O,B)),O=B+1,k+=I}return O!==B?k+w.substring(O,B):k}(h(S))},b.$each=function(S,C){if(Array.isArray(S))for(var w=0,E=S.length;w<E;w++)C(S[w],w);else for(var k in S)C(S[k],k)},l.exports=b},471:(l,c,f)=>{l.exports=f(897)},352:l=>{l.exports=function(c){var f=[];return f.toString=function(){return this.map(function(m){var b="",g=m[5]!==void 0;return m[4]&&(b+="@supports (".concat(m[4],") {")),m[2]&&(b+="@media ".concat(m[2]," {")),g&&(b+="@layer".concat(m[5].length>0?" ".concat(m[5]):""," {")),b+=c(m),g&&(b+="}"),m[2]&&(b+="}"),m[4]&&(b+="}"),b}).join("")},f.i=function(m,b,g,h,S){typeof m=="string"&&(m=[[null,m,void 0]]);var C={};if(g)for(var w=0;w<this.length;w++){var E=this[w][0];E!=null&&(C[E]=!0)}for(var k=0;k<m.length;k++){var B=[].concat(m[k]);g&&C[B[0]]||(S!==void 0&&(B[5]===void 0||(B[1]="@layer".concat(B[5].length>0?" ".concat(B[5]):""," {").concat(B[1],"}")),B[5]=S),b&&(B[2]&&(B[1]="@media ".concat(B[2]," {").concat(B[1],"}")),B[2]=b),h&&(B[4]?(B[1]="@supports (".concat(B[4],") {").concat(B[1],"}"),B[4]=h):B[4]="".concat(h)),f.push(B))}},f}},80:l=>{l.exports=function(c,f){return f||(f={}),c&&(c=String(c.__esModule?c.default:c),/^['"].*['"]$/.test(c)&&(c=c.slice(1,-1)),f.hash&&(c+=f.hash),/["'() \t\n]|(%20)/.test(c)||f.needQuotes?'"'.concat(c.replace(/"/g,'\\"').replace(/\n/g,"\\n"),'"'):c)}},415:l=>{l.exports=function(c){var f=c[1],m=c[3];if(!m)return f;if(typeof btoa=="function"){var b=btoa(unescape(encodeURIComponent(JSON.stringify(m)))),g="sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(b),h="/*# ".concat(g," */");return[f].concat([h]).join(`
`)}return[f].join(`
`)}},937:l=>{function c(f){return c=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(m){return typeof m}:function(m){return m&&typeof Symbol=="function"&&m.constructor===Symbol&&m!==Symbol.prototype?"symbol":typeof m},c(f)}l.exports=(typeof self>"u"?"undefined":c(self))=="object"?self.FormData:window.FormData},831:l=>{l.exports="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAADGCAYAAAAT+OqFAAAAdklEQVQoz42QQQ7AIAgEF/T/D+kbq/RWAlnQyyazA4aoAB4FsBSA/bFjuF1EOL7VbrIrBuusmrt4ZZORfb6ehbWdnRHEIiITaEUKa5EJqUakRSaEYBJSCY2dEstQY7AuxahwXFrvZmWl2rh4JZ07z9dLtesfNj5q0FU3A5ObbwAAAABJRU5ErkJggg=="}},r={};function a(l){var c=r[l];if(c!==void 0)return c.exports;var f=r[l]={id:l,exports:{}};return t[l](f,f.exports,a),f.exports}a.m=t,a.n=l=>{var c=l&&l.__esModule?()=>l.default:()=>l;return a.d(c,{a:c}),c},a.d=(l,c)=>{for(var f in c)a.o(c,f)&&!a.o(l,f)&&Object.defineProperty(l,f,{enumerable:!0,get:c[f]})},a.g=function(){if(typeof globalThis=="object")return globalThis;try{return this||new Function("return this")()}catch{if(typeof window=="object")return window}}(),a.o=(l,c)=>Object.prototype.hasOwnProperty.call(l,c),a.b=document.baseURI||self.location.href,a.nc=void 0;var s={};return(()=>{a.d(s,{default:()=>Vc});var l=a(856),c=a.n(l),f=a(470),m=a.n(f),b=a(370),g=a.n(b),h=a(458),S=a.n(h),C=a(278),w=a.n(C),E=a(488),k=a.n(E),B=a(685),O={};O.styleTagTransform=k(),O.setAttributes=S(),O.insert=g().bind(null,"head"),O.domAPI=m(),O.insertStyleElement=w(),c()(B.Z,O),B.Z&&B.Z.locals&&B.Z.locals;function I(i){return I=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},I(i)}function _(i,d){this.name="AggregateError",this.errors=i,this.message=d||""}_.prototype=Error.prototype;function F(i){return F=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},F(i)}var Y=setTimeout;function Z(i){return!!(i&&i.length!==void 0)}function te(){}function H(i){if(!(this instanceof H))throw new TypeError("Promises must be constructed via new");if(typeof i!="function")throw new TypeError("not a function");this._state=0,this._handled=!1,this._value=void 0,this._deferreds=[],D(i,this)}function Q(i,d){for(;i._state===3;)i=i._value;i._state!==0?(i._handled=!0,H._immediateFn(function(){var y=i._state===1?d.onFulfilled:d.onRejected;if(y!==null){var o;try{o=y(i._value)}catch(p){return void ee(d.promise,p)}ne(d.promise,o)}else(i._state===1?ne:ee)(d.promise,i._value)})):i._deferreds.push(d)}function ne(i,d){try{if(d===i)throw new TypeError("A promise cannot be resolved with itself.");if(d&&(F(d)==="object"||typeof d=="function")){var y=d.then;if(d instanceof H)return i._state=3,i._value=d,void z(i);if(typeof y=="function")return void D((o=y,p=d,function(){o.apply(p,arguments)}),i)}i._state=1,i._value=d,z(i)}catch(u){ee(i,u)}var o,p}function ee(i,d){i._state=2,i._value=d,z(i)}function z(i){i._state===2&&i._deferreds.length===0&&H._immediateFn(function(){i._handled||H._unhandledRejectionFn(i._value)});for(var d=0,y=i._deferreds.length;d<y;d++)Q(i,i._deferreds[d]);i._deferreds=null}function j(i,d,y){this.onFulfilled=typeof i=="function"?i:null,this.onRejected=typeof d=="function"?d:null,this.promise=y}function D(i,d){var y=!1;try{i(function(o){y||(y=!0,ne(d,o))},function(o){y||(y=!0,ee(d,o))})}catch(o){if(y)return;y=!0,ee(d,o)}}H.prototype.catch=function(i){return this.then(null,i)},H.prototype.then=function(i,d){var y=new this.constructor(te);return Q(this,new j(i,d,y)),y},H.prototype.finally=function(i){var d=this.constructor;return this.then(function(y){return d.resolve(i()).then(function(){return y})},function(y){return d.resolve(i()).then(function(){return d.reject(y)})})},H.all=function(i){return new H(function(d,y){if(!Z(i))return y(new TypeError("Promise.all accepts an array"));var o=Array.prototype.slice.call(i);if(o.length===0)return d([]);var p=o.length;function u(v,x){try{if(x&&(F(x)==="object"||typeof x=="function")){var T=x.then;if(typeof T=="function")return void T.call(x,function(R){u(v,R)},y)}o[v]=x,--p==0&&d(o)}catch(R){y(R)}}for(var A=0;A<o.length;A++)u(A,o[A])})},H.any=function(i){var d=this;return new d(function(y,o){if(!i||i.length===void 0)return o(new TypeError("Promise.any accepts an array"));var p=Array.prototype.slice.call(i);if(p.length===0)return o();for(var u=[],A=0;A<p.length;A++)try{d.resolve(p[A]).then(y).catch(function(v){u.push(v),u.length===p.length&&o(new _(u,"All promises were rejected"))})}catch(v){o(v)}})},H.allSettled=function(i){return new this(function(d,y){if(!i||i.length===void 0)return y(new TypeError(I(i)+" "+i+" is not iterable(cannot read property Symbol(Symbol.iterator))"));var o=Array.prototype.slice.call(i);if(o.length===0)return d([]);var p=o.length;function u(v,x){if(x&&(I(x)==="object"||typeof x=="function")){var T=x.then;if(typeof T=="function")return void T.call(x,function(R){u(v,R)},function(R){o[v]={status:"rejected",reason:R},--p==0&&d(o)})}o[v]={status:"fulfilled",value:x},--p==0&&d(o)}for(var A=0;A<o.length;A++)u(A,o[A])})},H.resolve=function(i){return i&&F(i)==="object"&&i.constructor===H?i:new H(function(d){d(i)})},H.reject=function(i){return new H(function(d,y){y(i)})},H.race=function(i){return new H(function(d,y){if(!Z(i))return y(new TypeError("Promise.race accepts an array"));for(var o=0,p=i.length;o<p;o++)H.resolve(i[o]).then(d,y)})},H._immediateFn=typeof setImmediate=="function"&&function(i){setImmediate(i)}||function(i){Y(i,0)},H._unhandledRejectionFn=function(i){typeof console<"u"&&console&&console.warn("Possible Unhandled Promise Rejection:",i)};const N=H;var q=/mobile/i.test(window.navigator.userAgent);const P={secondToTime:function(i){if((i=i||0)===0||i===1/0||i.toString()==="NaN")return"00:00";var d=Math.floor(i/3600),y=Math.floor((i-3600*d)/60),o=Math.floor(i-3600*d-60*y);return(d>0?[d,y,o]:[y,o]).map(function(p){return p<10?"0"+p:""+p}).join(":")},getElementViewLeft:function(i){var d=i.offsetLeft,y=i.offsetParent,o=document.body.scrollLeft+document.documentElement.scrollLeft;if(document.fullscreenElement||document.mozFullScreenElement||document.webkitFullscreenElement)for(;y!==null&&y!==i;)d+=y.offsetLeft,y=y.offsetParent;else for(;y!==null;)d+=y.offsetLeft,y=y.offsetParent;return d-o},getBoundingClientRectViewLeft:function(i){var d=window.scrollY||window.pageYOffset||document.body.scrollTop+(document.documentElement&&document.documentElement.scrollTop||0);if(i.getBoundingClientRect){if(typeof this.getBoundingClientRectViewLeft.offset!="number"){var y=document.createElement("div");y.style.cssText="position:absolute;top:0;left:0;",document.body.appendChild(y),this.getBoundingClientRectViewLeft.offset=-y.getBoundingClientRect().top-d,document.body.removeChild(y),y=null}var o=i.getBoundingClientRect(),p=this.getBoundingClientRectViewLeft.offset;return o.left+p}return this.getElementViewLeft(i)},getScrollPosition:function(){return{left:window.pageXOffset||document.documentElement.scrollLeft||document.body.scrollLeft||0,top:window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0}},setScrollPosition:function(i){var d=i.left,y=d===void 0?0:d,o=i.top,p=o===void 0?0:o;this.isFirefox?(document.documentElement.scrollLeft=y,document.documentElement.scrollTop=p):window.scrollTo(y,p)},isMobile:q,isFirefox:/firefox/i.test(window.navigator.userAgent),isChrome:/chrome/i.test(window.navigator.userAgent),isSafari:/safari/i.test(window.navigator.userAgent),storage:{set:function(i,d){localStorage.setItem(i,d)},get:function(i){return localStorage.getItem(i)}},nameMap:{dragStart:q?"touchstart":"mousedown",dragMove:q?"touchmove":"mousemove",dragEnd:q?"touchend":"mouseup"},color2Number:function(i){return i[0]==="#"&&(i=i.substr(1)),i.length===3&&(i="".concat(i[0]).concat(i[0]).concat(i[1]).concat(i[1]).concat(i[2]).concat(i[2])),parseInt(i,16)+0&16777215},number2Color:function(i){return"#"+("00000"+i.toString(16)).slice(-6)},number2Type:function(i){switch(i){case 0:default:return"right";case 1:return"top";case 2:return"bottom"}}};function J(i,d){return function(){return i.apply(d,arguments)}}function G(i){return G=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},G(i)}var ae,le=Object.prototype.toString,se=Object.getPrototypeOf,de=(ae=Object.create(null),function(i){var d=le.call(i);return ae[d]||(ae[d]=d.slice(8,-1).toLowerCase())}),ye=function(i){return i=i.toLowerCase(),function(d){return de(d)===i}},be=function(i){return function(d){return G(d)===i}},Ae=Array.isArray,Ce=be("undefined"),he=ye("ArrayBuffer"),ke=be("string"),ve=be("function"),Ie=be("number"),Ge=function(i){return i!==null&&G(i)==="object"},Ue=function(i){if(de(i)!=="object")return!1;var d=se(i);return!(d!==null&&d!==Object.prototype&&Object.getPrototypeOf(d)!==null||Symbol.toStringTag in i||Symbol.iterator in i)},bn=ye("Date"),gn=ye("File"),Bn=ye("Blob"),On=ye("FileList"),en=ye("URLSearchParams");function nn(i,d){var y,o,p=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},u=p.allOwnKeys,A=u!==void 0&&u;if(i!=null)if(G(i)!=="object"&&(i=[i]),Ae(i))for(y=0,o=i.length;y<o;y++)d.call(null,i[y],y,i);else{var v,x=A?Object.getOwnPropertyNames(i):Object.keys(i),T=x.length;for(y=0;y<T;y++)v=x[y],d.call(null,i[v],v,i)}}function bt(i,d){d=d.toLowerCase();for(var y,o=Object.keys(i),p=o.length;p-- >0;)if(d===(y=o[p]).toLowerCase())return y;return null}var Hn,Yn,gt=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:pn,vt=function(i){return!Ce(i)&&i!==gt},xr=(Hn=typeof Uint8Array<"u"&&se(Uint8Array),function(i){return Hn&&i instanceof Hn}),wr=ye("HTMLFormElement"),Zo=(Yn=Object.prototype.hasOwnProperty,function(i,d){return Yn.call(i,d)}),Kd=ye("RegExp"),Xo=function(i,d){var y=Object.getOwnPropertyDescriptors(i),o={};nn(y,function(p,u){d(p,u,i)!==!1&&(o[u]=p)}),Object.defineProperties(i,o)};const M={isArray:Ae,isArrayBuffer:he,isBuffer:function(i){return i!==null&&!Ce(i)&&i.constructor!==null&&!Ce(i.constructor)&&ve(i.constructor.isBuffer)&&i.constructor.isBuffer(i)},isFormData:function(i){var d="[object FormData]";return i&&(typeof FormData=="function"&&i instanceof FormData||le.call(i)===d||ve(i.toString)&&i.toString()===d)},isArrayBufferView:function(i){return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?ArrayBuffer.isView(i):i&&i.buffer&&he(i.buffer)},isString:ke,isNumber:Ie,isBoolean:function(i){return i===!0||i===!1},isObject:Ge,isPlainObject:Ue,isUndefined:Ce,isDate:bn,isFile:gn,isBlob:Bn,isRegExp:Kd,isFunction:ve,isStream:function(i){return Ge(i)&&ve(i.pipe)},isURLSearchParams:en,isTypedArray:xr,isFileList:On,forEach:nn,merge:function i(){for(var d=vt(this)&&this||{},y=d.caseless,o={},p=function(v,x){var T=y&&bt(o,x)||x;Ue(o[T])&&Ue(v)?o[T]=i(o[T],v):Ue(v)?o[T]=i({},v):Ae(v)?o[T]=v.slice():o[T]=v},u=0,A=arguments.length;u<A;u++)arguments[u]&&nn(arguments[u],p);return o},extend:function(i,d,y){var o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{},p=o.allOwnKeys;return nn(d,function(u,A){y&&ve(u)?i[A]=J(u,y):i[A]=u},{allOwnKeys:p}),i},trim:function(i){return i.trim?i.trim():i.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"")},stripBOM:function(i){return i.charCodeAt(0)===65279&&(i=i.slice(1)),i},inherits:function(i,d,y,o){i.prototype=Object.create(d.prototype,o),i.prototype.constructor=i,Object.defineProperty(i,"super",{value:d.prototype}),y&&Object.assign(i.prototype,y)},toFlatObject:function(i,d,y,o){var p,u,A,v={};if(d=d||{},i==null)return d;do{for(u=(p=Object.getOwnPropertyNames(i)).length;u-- >0;)A=p[u],o&&!o(A,i,d)||v[A]||(d[A]=i[A],v[A]=!0);i=y!==!1&&se(i)}while(i&&(!y||y(i,d))&&i!==Object.prototype);return d},kindOf:de,kindOfTest:ye,endsWith:function(i,d,y){i=String(i),(y===void 0||y>i.length)&&(y=i.length),y-=d.length;var o=i.indexOf(d,y);return o!==-1&&o===y},toArray:function(i){if(!i)return null;if(Ae(i))return i;var d=i.length;if(!Ie(d))return null;for(var y=new Array(d);d-- >0;)y[d]=i[d];return y},forEachEntry:function(i,d){for(var y,o=(i&&i[Symbol.iterator]).call(i);(y=o.next())&&!y.done;){var p=y.value;d.call(i,p[0],p[1])}},matchAll:function(i,d){for(var y,o=[];(y=i.exec(d))!==null;)o.push(y);return o},isHTMLForm:wr,hasOwnProperty:Zo,hasOwnProp:Zo,reduceDescriptors:Xo,freezeMethods:function(i){Xo(i,function(d,y){if(ve(i)&&["arguments","caller","callee"].indexOf(y)!==-1)return!1;var o=i[y];ve(o)&&(d.enumerable=!1,"writable"in d?d.writable=!1:d.set||(d.set=function(){throw Error("Can not rewrite read-only method '"+y+"'")}))})},toObjectSet:function(i,d){var y={},o=function(p){p.forEach(function(u){y[u]=!0})};return Ae(i)?o(i):o(String(i).split(d)),y},toCamelCase:function(i){return i.toLowerCase().replace(/[_-\s]([a-z\d])(\w*)/g,function(d,y,o){return y.toUpperCase()+o})},noop:function(){},toFiniteNumber:function(i,d){return i=+i,Number.isFinite(i)?i:d},findKey:bt,global:gt,isContextDefined:vt,toJSONObject:function(i){var d=new Array(10);return function y(o,p){if(Ge(o)){if(d.indexOf(o)>=0)return;if(!("toJSON"in o)){d[p]=o;var u=Ae(o)?[]:{};return nn(o,function(A,v){var x=y(A,p+1);!Ce(x)&&(u[v]=x)}),d[p]=void 0,u}}return o}(i,0)}};function Wn(i,d,y,o,p){Error.call(this),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack,this.message=i,this.name="AxiosError",d&&(this.code=d),y&&(this.config=y),o&&(this.request=o),p&&(this.response=p)}M.inherits(Wn,Error,{toJSON:function(){return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:M.toJSONObject(this.config),code:this.code,status:this.response&&this.response.status?this.response.status:null}}});var Jo=Wn.prototype,Go={};["ERR_BAD_OPTION_VALUE","ERR_BAD_OPTION","ECONNABORTED","ETIMEDOUT","ERR_NETWORK","ERR_FR_TOO_MANY_REDIRECTS","ERR_DEPRECATED","ERR_BAD_RESPONSE","ERR_BAD_REQUEST","ERR_CANCELED","ERR_NOT_SUPPORT","ERR_INVALID_URL"].forEach(function(i){Go[i]={value:i}}),Object.defineProperties(Wn,Go),Object.defineProperty(Jo,"isAxiosError",{value:!0}),Wn.from=function(i,d,y,o,p,u){var A=Object.create(Jo);return M.toFlatObject(i,A,function(v){return v!==Error.prototype},function(v){return v!=="isAxiosError"}),Wn.call(A,i.message,d,y,o,p),A.cause=i,A.name=i.name,u&&Object.assign(A,u),A};const pe=Wn,Qd=a(937);function Aa(i){return Aa=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},Aa(i)}function ma(i){return M.isPlainObject(i)||M.isArray(i)}function ei(i){return M.endsWith(i,"[]")?i.slice(0,-2):i}function ni(i,d,y){return i?i.concat(d).map(function(o,p){return o=ei(o),!y&&p?"["+o+"]":o}).join(y?".":""):d}var Vd=M.toFlatObject(M,{},null,function(i){return/^is[A-Z]/.test(i)});const Er=function(i,d,y){if(!M.isObject(i))throw new TypeError("target must be an object");d=d||new(Qd||FormData);var o,p=(y=M.toFlatObject(y,{metaTokens:!0,dots:!1,indexes:!1},!1,function(V,K){return!M.isUndefined(K[V])})).metaTokens,u=y.visitor||R,A=y.dots,v=y.indexes,x=(y.Blob||typeof Blob<"u"&&Blob)&&(o=d)&&M.isFunction(o.append)&&o[Symbol.toStringTag]==="FormData"&&o[Symbol.iterator];if(!M.isFunction(u))throw new TypeError("visitor must be a function");function T(V){if(V===null)return"";if(M.isDate(V))return V.toISOString();if(!x&&M.isBlob(V))throw new pe("Blob is not supported. Use a Buffer instead.");return M.isArrayBuffer(V)||M.isTypedArray(V)?x&&typeof Blob=="function"?new Blob([V]):Buffer.from(V):V}function R(V,K,U){var X=V;if(V&&!U&&Aa(V)==="object"){if(M.endsWith(K,"{}"))K=p?K:K.slice(0,-2),V=JSON.stringify(V);else if(M.isArray(V)&&function(re){return M.isArray(re)&&!re.some(ma)}(V)||M.isFileList(V)||M.endsWith(K,"[]")&&(X=M.toArray(V)))return K=ei(K),X.forEach(function(re,we){!M.isUndefined(re)&&re!==null&&d.append(v===!0?ni([K],we,A):v===null?K:K+"[]",T(re))}),!1}return!!ma(V)||(d.append(ni(U,K,A),T(V)),!1)}var $=[],W=Object.assign(Vd,{defaultVisitor:R,convertValue:T,isVisitable:ma});if(!M.isObject(i))throw new TypeError("data must be an object");return function V(K,U){if(!M.isUndefined(K)){if($.indexOf(K)!==-1)throw Error("Circular reference detected in "+U.join("."));$.push(K),M.forEach(K,function(X,re){(!(M.isUndefined(X)||X===null)&&u.call(d,X,M.isString(re)?re.trim():re,U,W))===!0&&V(X,U?U.concat(re):[re])}),$.pop()}}(i),d};function ti(i){var d={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+","%00":"\0"};return encodeURIComponent(i).replace(/[!'()~]|%20|%00/g,function(y){return d[y]})}function ri(i,d){this._pairs=[],i&&Er(i,this,d)}var ai=ri.prototype;ai.append=function(i,d){this._pairs.push([i,d])},ai.toString=function(i){var d=i?function(y){return i.call(this,y,ti)}:ti;return this._pairs.map(function(y){return d(y[0])+"="+d(y[1])},"").join("&")};const oi=ri;function Zd(i){return encodeURIComponent(i).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+").replace(/%5B/gi,"[").replace(/%5D/gi,"]")}function ii(i,d,y){if(!d)return i;var o,p=y&&y.encode||Zd,u=y&&y.serialize;if(o=u?u(d,y):M.isURLSearchParams(d)?d.toString():new oi(d,y).toString(p)){var A=i.indexOf("#");A!==-1&&(i=i.slice(0,A)),i+=(i.indexOf("?")===-1?"?":"&")+o}return i}function xt(i){return xt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},xt(i)}function Xd(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(xt(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(xt(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),xt(p)==="symbol"?p:String(p)),o)}var p}var Jd=function(){function i(){(function(o,p){if(!(o instanceof p))throw new TypeError("Cannot call a class as a function")})(this,i),this.handlers=[]}var d,y;return d=i,y=[{key:"use",value:function(o,p,u){return this.handlers.push({fulfilled:o,rejected:p,synchronous:!!u&&u.synchronous,runWhen:u?u.runWhen:null}),this.handlers.length-1}},{key:"eject",value:function(o){this.handlers[o]&&(this.handlers[o]=null)}},{key:"clear",value:function(){this.handlers&&(this.handlers=[])}},{key:"forEach",value:function(o){M.forEach(this.handlers,function(p){p!==null&&o(p)})}}],y&&Xd(d.prototype,y),Object.defineProperty(d,"prototype",{writable:!1}),i}();const li=Jd,si={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1},Gd=typeof URLSearchParams<"u"?URLSearchParams:oi,ep=FormData;var ba,np=(typeof navigator>"u"||(ba=navigator.product)!=="ReactNative"&&ba!=="NativeScript"&&ba!=="NS")&&typeof window<"u"&&typeof document<"u",tp=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function";const tn={classes:{URLSearchParams:Gd,FormData:ep,Blob},isStandardBrowserEnv:np,isStandardBrowserWebWorkerEnv:tp,protocols:["http","https","file","blob","url","data"]},di=function(i){function d(o,p,u,A){var v=o[A++],x=Number.isFinite(+v),T=A>=o.length;return v=!v&&M.isArray(u)?u.length:v,T?(M.hasOwnProp(u,v)?u[v]=[u[v],p]:u[v]=p,!x):(u[v]&&M.isObject(u[v])||(u[v]=[]),d(o,p,u[v],A)&&M.isArray(u[v])&&(u[v]=function(R){var $,W,V={},K=Object.keys(R),U=K.length;for($=0;$<U;$++)V[W=K[$]]=R[W];return V}(u[v])),!x)}if(M.isFormData(i)&&M.isFunction(i.entries)){var y={};return M.forEachEntry(i,function(o,p){d(function(u){return M.matchAll(/\w+|\[(\w*)]/g,u).map(function(A){return A[0]==="[]"?"":A[1]||A[0]})}(o),p,y,0)}),y}return null};var rp={"Content-Type":void 0},Cr={transitional:si,adapter:["xhr","http"],transformRequest:[function(i,d){var y,o=d.getContentType()||"",p=o.indexOf("application/json")>-1,u=M.isObject(i);if(u&&M.isHTMLForm(i)&&(i=new FormData(i)),M.isFormData(i))return p&&p?JSON.stringify(di(i)):i;if(M.isArrayBuffer(i)||M.isBuffer(i)||M.isStream(i)||M.isFile(i)||M.isBlob(i))return i;if(M.isArrayBufferView(i))return i.buffer;if(M.isURLSearchParams(i))return d.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),i.toString();if(u){if(o.indexOf("application/x-www-form-urlencoded")>-1)return function(v,x){return Er(v,new tn.classes.URLSearchParams,Object.assign({visitor:function(T,R,$,W){return tn.isNode&&M.isBuffer(T)?(this.append(R,T.toString("base64")),!1):W.defaultVisitor.apply(this,arguments)}},x))}(i,this.formSerializer).toString();if((y=M.isFileList(i))||o.indexOf("multipart/form-data")>-1){var A=this.env&&this.env.FormData;return Er(y?{"files[]":i}:i,A&&new A,this.formSerializer)}}return u||p?(d.setContentType("application/json",!1),function(v,x,T){if(M.isString(v))try{return(0,JSON.parse)(v),M.trim(v)}catch(R){if(R.name!=="SyntaxError")throw R}return(0,JSON.stringify)(v)}(i)):i}],transformResponse:[function(i){var d=this.transitional||Cr.transitional,y=d&&d.forcedJSONParsing,o=this.responseType==="json";if(i&&M.isString(i)&&(y&&!this.responseType||o)){var p=!(d&&d.silentJSONParsing)&&o;try{return JSON.parse(i)}catch(u){if(p)throw u.name==="SyntaxError"?pe.from(u,pe.ERR_BAD_RESPONSE,this,null,this.response):u}}return i}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:tn.classes.FormData,Blob:tn.classes.Blob},validateStatus:function(i){return i>=200&&i<300},headers:{common:{Accept:"application/json, text/plain, */*"}}};M.forEach(["delete","get","head"],function(i){Cr.headers[i]={}}),M.forEach(["post","put","patch"],function(i){Cr.headers[i]=M.merge(rp)});const ga=Cr;var ap=M.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]);function wt(i){return wt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},wt(i)}function pi(i,d){(d==null||d>i.length)&&(d=i.length);for(var y=0,o=new Array(d);y<d;y++)o[y]=i[y];return o}function ci(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(wt(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(wt(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),wt(p)==="symbol"?p:String(p)),o)}var p}var ui=Symbol("internals");function Et(i){return i&&String(i).trim().toLowerCase()}function kr(i){return i===!1||i==null?i:M.isArray(i)?i.map(kr):String(i)}function fi(i,d,y,o){return M.isFunction(o)?o.call(this,d,y):M.isString(d)?M.isString(o)?d.indexOf(o)!==-1:M.isRegExp(o)?o.test(d):void 0:void 0}var Sr=function(i,d){function y(A){(function(v,x){if(!(v instanceof x))throw new TypeError("Cannot call a class as a function")})(this,y),A&&this.set(A)}var o,p,u;return o=y,p=[{key:"set",value:function(A,v,x){var T=this;function R(re,we,me){var ce=Et(we);if(!ce)throw new Error("header name must be a non-empty string");var wn=M.findKey(T,ce);(!wn||T[wn]===void 0||me===!0||me===void 0&&T[wn]!==!1)&&(T[wn||we]=kr(re))}var $,W,V,K,U,X=function(re,we){return M.forEach(re,function(me,ce){return R(me,ce,we)})};return M.isPlainObject(A)||A instanceof this.constructor?X(A,v):M.isString(A)&&(A=A.trim())&&!/^[-_a-zA-Z]+$/.test(A.trim())?X((U={},($=A)&&$.split(`
`).forEach(function(re){K=re.indexOf(":"),W=re.substring(0,K).trim().toLowerCase(),V=re.substring(K+1).trim(),!W||U[W]&&ap[W]||(W==="set-cookie"?U[W]?U[W].push(V):U[W]=[V]:U[W]=U[W]?U[W]+", "+V:V)}),U),v):A!=null&&R(v,A,x),this}},{key:"get",value:function(A,v){if(A=Et(A)){var x=M.findKey(this,A);if(x){var T=this[x];if(!v)return T;if(v===!0)return function(R){for(var $,W=Object.create(null),V=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;$=V.exec(R);)W[$[1]]=$[2];return W}(T);if(M.isFunction(v))return v.call(this,T,x);if(M.isRegExp(v))return v.exec(T);throw new TypeError("parser must be boolean|regexp|function")}}}},{key:"has",value:function(A,v){if(A=Et(A)){var x=M.findKey(this,A);return!(!x||v&&!fi(0,this[x],x,v))}return!1}},{key:"delete",value:function(A,v){var x=this,T=!1;function R($){if($=Et($)){var W=M.findKey(x,$);!W||v&&!fi(0,x[W],W,v)||(delete x[W],T=!0)}}return M.isArray(A)?A.forEach(R):R(A),T}},{key:"clear",value:function(){return Object.keys(this).forEach(this.delete.bind(this))}},{key:"normalize",value:function(A){var v=this,x={};return M.forEach(this,function(T,R){var $=M.findKey(x,R);if($)return v[$]=kr(T),void delete v[R];var W=A?function(V){return V.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,function(K,U,X){return U.toUpperCase()+X})}(R):String(R).trim();W!==R&&delete v[R],v[W]=kr(T),x[W]=!0}),this}},{key:"concat",value:function(){for(var A,v=arguments.length,x=new Array(v),T=0;T<v;T++)x[T]=arguments[T];return(A=this.constructor).concat.apply(A,[this].concat(x))}},{key:"toJSON",value:function(A){var v=Object.create(null);return M.forEach(this,function(x,T){x!=null&&x!==!1&&(v[T]=A&&M.isArray(x)?x.join(", "):x)}),v}},{key:Symbol.iterator,value:function(){return Object.entries(this.toJSON())[Symbol.iterator]()}},{key:"toString",value:function(){return Object.entries(this.toJSON()).map(function(A){var v,x,T=(x=2,function(R){if(Array.isArray(R))return R}(v=A)||function(R,$){var W=R==null?null:typeof Symbol<"u"&&R[Symbol.iterator]||R["@@iterator"];if(W!=null){var V,K,U,X,re=[],we=!0,me=!1;try{if(U=(W=W.call(R)).next,$===0){if(Object(W)!==W)return;we=!1}else for(;!(we=(V=U.call(W)).done)&&(re.push(V.value),re.length!==$);we=!0);}catch(ce){me=!0,K=ce}finally{try{if(!we&&W.return!=null&&(X=W.return(),Object(X)!==X))return}finally{if(me)throw K}}return re}}(v,x)||function(R,$){if(R){if(typeof R=="string")return pi(R,$);var W=Object.prototype.toString.call(R).slice(8,-1);return W==="Object"&&R.constructor&&(W=R.constructor.name),W==="Map"||W==="Set"?Array.from(R):W==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(W)?pi(R,$):void 0}}(v,x)||function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}());return T[0]+": "+T[1]}).join(`
`)}},{key:Symbol.toStringTag,get:function(){return"AxiosHeaders"}}],u=[{key:"from",value:function(A){return A instanceof this?A:new this(A)}},{key:"concat",value:function(A){for(var v=new this(A),x=arguments.length,T=new Array(x>1?x-1:0),R=1;R<x;R++)T[R-1]=arguments[R];return T.forEach(function($){return v.set($)}),v}},{key:"accessor",value:function(A){var v=(this[ui]=this[ui]={accessors:{}}).accessors,x=this.prototype;function T(R){var $=Et(R);v[$]||(function(W,V){var K=M.toCamelCase(" "+V);["get","set","has"].forEach(function(U){Object.defineProperty(W,U+K,{value:function(X,re,we){return this[U].call(this,V,X,re,we)},configurable:!0})})}(x,R),v[$]=!0)}return M.isArray(A)?A.forEach(T):T(A),this}}],p&&ci(o.prototype,p),u&&ci(o,u),Object.defineProperty(o,"prototype",{writable:!1}),y}();Sr.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent"]),M.freezeMethods(Sr.prototype),M.freezeMethods(Sr);const fn=Sr;function va(i,d){var y=this||ga,o=d||y,p=fn.from(o.headers),u=o.data;return M.forEach(i,function(A){u=A.call(y,u,p.normalize(),d?d.status:void 0)}),p.normalize(),u}function yi(i){return!(!i||!i.__CANCEL__)}function hi(i,d,y){pe.call(this,i??"canceled",pe.ERR_CANCELED,d,y),this.name="CanceledError"}M.inherits(hi,pe,{__CANCEL__:!0});const Br=hi,op=tn.isStandardBrowserEnv?{write:function(i,d,y,o,p,u){var A=[];A.push(i+"="+encodeURIComponent(d)),M.isNumber(y)&&A.push("expires="+new Date(y).toGMTString()),M.isString(o)&&A.push("path="+o),M.isString(p)&&A.push("domain="+p),u===!0&&A.push("secure"),document.cookie=A.join("; ")},read:function(i){var d=document.cookie.match(new RegExp("(^|;\\s*)("+i+")=([^;]*)"));return d?decodeURIComponent(d[3]):null},remove:function(i){this.write(i,"",Date.now()-864e5)}}:{write:function(){},read:function(){return null},remove:function(){}};function Ai(i,d){return i&&!/^([a-z][a-z\d+\-.]*:)?\/\//i.test(d)?function(y,o){return o?y.replace(/\/+$/,"")+"/"+o.replace(/^\/+/,""):y}(i,d):d}const ip=tn.isStandardBrowserEnv?function(){var i,d=/(msie|trident)/i.test(navigator.userAgent),y=document.createElement("a");function o(p){var u=p;return d&&(y.setAttribute("href",u),u=y.href),y.setAttribute("href",u),{href:y.href,protocol:y.protocol?y.protocol.replace(/:$/,""):"",host:y.host,search:y.search?y.search.replace(/^\?/,""):"",hash:y.hash?y.hash.replace(/^#/,""):"",hostname:y.hostname,port:y.port,pathname:y.pathname.charAt(0)==="/"?y.pathname:"/"+y.pathname}}return i=o(window.location.href),function(p){var u=M.isString(p)?o(p):p;return u.protocol===i.protocol&&u.host===i.host}}():function(){return!0};function mi(i,d){var y=0,o=function(p,u){p=p||10;var A,v=new Array(p),x=new Array(p),T=0,R=0;return u=u!==void 0?u:1e3,function($){var W=Date.now(),V=x[R];A||(A=W),v[T]=$,x[T]=W;for(var K=R,U=0;K!==T;)U+=v[K++],K%=p;if((T=(T+1)%p)===R&&(R=(R+1)%p),!(W-A<u)){var X=V&&W-V;return X?Math.round(1e3*U/X):void 0}}}(50,250);return function(p){var u=p.loaded,A=p.lengthComputable?p.total:void 0,v=u-y,x=o(v);y=u;var T={loaded:u,total:A,progress:A?u/A:void 0,bytes:v,rate:x||void 0,estimated:x&&A&&u<=A?(A-u)/x:void 0,event:p};T[d?"download":"upload"]=!0,i(T)}}var xa={http:null,xhr:typeof XMLHttpRequest<"u"&&function(i){return new Promise(function(d,y){var o,p=i.data,u=fn.from(i.headers).normalize(),A=i.responseType;function v(){i.cancelToken&&i.cancelToken.unsubscribe(o),i.signal&&i.signal.removeEventListener("abort",o)}M.isFormData(p)&&(tn.isStandardBrowserEnv||tn.isStandardBrowserWebWorkerEnv)&&u.setContentType(!1);var x=new XMLHttpRequest;if(i.auth){var T=i.auth.username||"",R=i.auth.password?unescape(encodeURIComponent(i.auth.password)):"";u.set("Authorization","Basic "+btoa(T+":"+R))}var $=Ai(i.baseURL,i.url);function W(){if(x){var X=fn.from("getAllResponseHeaders"in x&&x.getAllResponseHeaders());(function(re,we,me){var ce=me.config.validateStatus;me.status&&ce&&!ce(me.status)?we(new pe("Request failed with status code "+me.status,[pe.ERR_BAD_REQUEST,pe.ERR_BAD_RESPONSE][Math.floor(me.status/100)-4],me.config,me.request,me)):re(me)})(function(re){d(re),v()},function(re){y(re),v()},{data:A&&A!=="text"&&A!=="json"?x.response:x.responseText,status:x.status,statusText:x.statusText,headers:X,config:i,request:x}),x=null}}if(x.open(i.method.toUpperCase(),ii($,i.params,i.paramsSerializer),!0),x.timeout=i.timeout,"onloadend"in x?x.onloadend=W:x.onreadystatechange=function(){x&&x.readyState===4&&(x.status!==0||x.responseURL&&x.responseURL.indexOf("file:")===0)&&setTimeout(W)},x.onabort=function(){x&&(y(new pe("Request aborted",pe.ECONNABORTED,i,x)),x=null)},x.onerror=function(){y(new pe("Network Error",pe.ERR_NETWORK,i,x)),x=null},x.ontimeout=function(){var X=i.timeout?"timeout of "+i.timeout+"ms exceeded":"timeout exceeded",re=i.transitional||si;i.timeoutErrorMessage&&(X=i.timeoutErrorMessage),y(new pe(X,re.clarifyTimeoutError?pe.ETIMEDOUT:pe.ECONNABORTED,i,x)),x=null},tn.isStandardBrowserEnv){var V=(i.withCredentials||ip($))&&i.xsrfCookieName&&op.read(i.xsrfCookieName);V&&u.set(i.xsrfHeaderName,V)}p===void 0&&u.setContentType(null),"setRequestHeader"in x&&M.forEach(u.toJSON(),function(X,re){x.setRequestHeader(re,X)}),M.isUndefined(i.withCredentials)||(x.withCredentials=!!i.withCredentials),A&&A!=="json"&&(x.responseType=i.responseType),typeof i.onDownloadProgress=="function"&&x.addEventListener("progress",mi(i.onDownloadProgress,!0)),typeof i.onUploadProgress=="function"&&x.upload&&x.upload.addEventListener("progress",mi(i.onUploadProgress)),(i.cancelToken||i.signal)&&(o=function(X){x&&(y(!X||X.type?new Br(null,i,x):X),x.abort(),x=null)},i.cancelToken&&i.cancelToken.subscribe(o),i.signal&&(i.signal.aborted?o():i.signal.addEventListener("abort",o)));var K,U=(K=/^([-+\w]{1,25})(:?\/\/|:)/.exec($))&&K[1]||"";U&&tn.protocols.indexOf(U)===-1?y(new pe("Unsupported protocol "+U+":",pe.ERR_BAD_REQUEST,i)):x.send(p||null)})}};M.forEach(xa,function(i,d){if(i){try{Object.defineProperty(i,"name",{value:d})}catch{}Object.defineProperty(i,"adapterName",{value:d})}});function wa(i){if(i.cancelToken&&i.cancelToken.throwIfRequested(),i.signal&&i.signal.aborted)throw new Br(null,i)}function bi(i){return wa(i),i.headers=fn.from(i.headers),i.data=va.call(i,i.transformRequest),["post","put","patch"].indexOf(i.method)!==-1&&i.headers.setContentType("application/x-www-form-urlencoded",!1),function(d){for(var y,o,p=(d=M.isArray(d)?d:[d]).length,u=0;u<p&&(y=d[u],!(o=M.isString(y)?xa[y.toLowerCase()]:y));u++);if(!o)throw o===!1?new pe("Adapter ".concat(y," is not supported by the environment"),"ERR_NOT_SUPPORT"):new Error(M.hasOwnProp(xa,y)?"Adapter '".concat(y,"' is not available in the build"):"Unknown adapter '".concat(y,"'"));if(!M.isFunction(o))throw new TypeError("adapter is not a function");return o}(i.adapter||ga.adapter)(i).then(function(d){return wa(i),d.data=va.call(i,i.transformResponse,d),d.headers=fn.from(d.headers),d},function(d){return yi(d)||(wa(i),d&&d.response&&(d.response.data=va.call(i,i.transformResponse,d.response),d.response.headers=fn.from(d.response.headers))),Promise.reject(d)})}var gi=function(i){return i instanceof fn?i.toJSON():i};function Kn(i,d){d=d||{};var y={};function o(T,R,$){return M.isPlainObject(T)&&M.isPlainObject(R)?M.merge.call({caseless:$},T,R):M.isPlainObject(R)?M.merge({},R):M.isArray(R)?R.slice():R}function p(T,R,$){return M.isUndefined(R)?M.isUndefined(T)?void 0:o(void 0,T,$):o(T,R,$)}function u(T,R){if(!M.isUndefined(R))return o(void 0,R)}function A(T,R){return M.isUndefined(R)?M.isUndefined(T)?void 0:o(void 0,T):o(void 0,R)}function v(T,R,$){return $ in d?o(T,R):$ in i?o(void 0,T):void 0}var x={url:u,method:u,data:u,baseURL:A,transformRequest:A,transformResponse:A,paramsSerializer:A,timeout:A,timeoutMessage:A,withCredentials:A,adapter:A,responseType:A,xsrfCookieName:A,xsrfHeaderName:A,onUploadProgress:A,onDownloadProgress:A,decompress:A,maxContentLength:A,maxBodyLength:A,beforeRedirect:A,transport:A,httpAgent:A,httpsAgent:A,cancelToken:A,socketPath:A,responseEncoding:A,validateStatus:v,headers:function(T,R){return p(gi(T),gi(R),!0)}};return M.forEach(Object.keys(i).concat(Object.keys(d)),function(T){var R=x[T]||p,$=R(i[T],d[T],T);M.isUndefined($)&&R!==v||(y[T]=$)}),y}function Or(i){return Or=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},Or(i)}var Ea={};["object","boolean","number","function","string","symbol"].forEach(function(i,d){Ea[i]=function(y){return Or(y)===i||"a"+(d<1?"n ":" ")+i}});var vi={};Ea.transitional=function(i,d,y){function o(p,u){return"[Axios v1.2.3] Transitional option '"+p+"'"+u+(y?". "+y:"")}return function(p,u,A){if(i===!1)throw new pe(o(u," has been removed"+(d?" in "+d:"")),pe.ERR_DEPRECATED);return d&&!vi[u]&&(vi[u]=!0,console.warn(o(u," has been deprecated since v"+d+" and will be removed in the near future"))),!i||i(p,u,A)}};const Ca={assertOptions:function(i,d,y){if(Or(i)!=="object")throw new pe("options must be an object",pe.ERR_BAD_OPTION_VALUE);for(var o=Object.keys(i),p=o.length;p-- >0;){var u=o[p],A=d[u];if(A){var v=i[u],x=v===void 0||A(v,u,i);if(x!==!0)throw new pe("option "+u+" must be "+x,pe.ERR_BAD_OPTION_VALUE)}else if(y!==!0)throw new pe("Unknown option "+u,pe.ERR_BAD_OPTION)}},validators:Ea};function Ct(i){return Ct=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},Ct(i)}function lp(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(Ct(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(Ct(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),Ct(p)==="symbol"?p:String(p)),o)}var p}var vn=Ca.validators,Tr=function(){function i(o){(function(p,u){if(!(p instanceof u))throw new TypeError("Cannot call a class as a function")})(this,i),this.defaults=o,this.interceptors={request:new li,response:new li}}var d,y;return d=i,(y=[{key:"request",value:function(o,p){typeof o=="string"?(p=p||{}).url=o:p=o||{};var u,A=p=Kn(this.defaults,p),v=A.transitional,x=A.paramsSerializer,T=A.headers;v!==void 0&&Ca.assertOptions(v,{silentJSONParsing:vn.transitional(vn.boolean),forcedJSONParsing:vn.transitional(vn.boolean),clarifyTimeoutError:vn.transitional(vn.boolean)},!1),x!==void 0&&Ca.assertOptions(x,{encode:vn.function,serialize:vn.function},!0),p.method=(p.method||this.defaults.method||"get").toLowerCase(),(u=T&&M.merge(T.common,T[p.method]))&&M.forEach(["delete","get","head","post","put","patch","common"],function(ce){delete T[ce]}),p.headers=fn.concat(u,T);var R=[],$=!0;this.interceptors.request.forEach(function(ce){typeof ce.runWhen=="function"&&ce.runWhen(p)===!1||($=$&&ce.synchronous,R.unshift(ce.fulfilled,ce.rejected))});var W,V=[];this.interceptors.response.forEach(function(ce){V.push(ce.fulfilled,ce.rejected)});var K,U=0;if(!$){var X=[bi.bind(this),void 0];for(X.unshift.apply(X,R),X.push.apply(X,V),K=X.length,W=Promise.resolve(p);U<K;)W=W.then(X[U++],X[U++]);return W}K=R.length;var re=p;for(U=0;U<K;){var we=R[U++],me=R[U++];try{re=we(re)}catch(ce){me.call(this,ce);break}}try{W=bi.call(this,re)}catch(ce){return Promise.reject(ce)}for(U=0,K=V.length;U<K;)W=W.then(V[U++],V[U++]);return W}},{key:"getUri",value:function(o){return ii(Ai((o=Kn(this.defaults,o)).baseURL,o.url),o.params,o.paramsSerializer)}}])&&lp(d.prototype,y),Object.defineProperty(d,"prototype",{writable:!1}),i}();M.forEach(["delete","get","head","options"],function(i){Tr.prototype[i]=function(d,y){return this.request(Kn(y||{},{method:i,url:d,data:(y||{}).data}))}}),M.forEach(["post","put","patch"],function(i){function d(y){return function(o,p,u){return this.request(Kn(u||{},{method:i,headers:y?{"Content-Type":"multipart/form-data"}:{},url:o,data:p}))}}Tr.prototype[i]=d(),Tr.prototype[i+"Form"]=d(!0)});const Ir=Tr;function kt(i){return kt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},kt(i)}function xi(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(kt(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(kt(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),kt(p)==="symbol"?p:String(p)),o)}var p}var sp=function(){function i(p){if(function(v,x){if(!(v instanceof x))throw new TypeError("Cannot call a class as a function")}(this,i),typeof p!="function")throw new TypeError("executor must be a function.");var u;this.promise=new Promise(function(v){u=v});var A=this;this.promise.then(function(v){if(A._listeners){for(var x=A._listeners.length;x-- >0;)A._listeners[x](v);A._listeners=null}}),this.promise.then=function(v){var x,T=new Promise(function(R){A.subscribe(R),x=R}).then(v);return T.cancel=function(){A.unsubscribe(x)},T},p(function(v,x,T){A.reason||(A.reason=new Br(v,x,T),u(A.reason))})}var d,y,o;return d=i,y=[{key:"throwIfRequested",value:function(){if(this.reason)throw this.reason}},{key:"subscribe",value:function(p){this.reason?p(this.reason):this._listeners?this._listeners.push(p):this._listeners=[p]}},{key:"unsubscribe",value:function(p){if(this._listeners){var u=this._listeners.indexOf(p);u!==-1&&this._listeners.splice(u,1)}}}],o=[{key:"source",value:function(){var p;return{token:new i(function(u){p=u}),cancel:p}}}],y&&xi(d.prototype,y),o&&xi(d,o),Object.defineProperty(d,"prototype",{writable:!1}),i}();const dp=sp;function wi(i,d){(d==null||d>i.length)&&(d=i.length);for(var y=0,o=new Array(d);y<d;y++)o[y]=i[y];return o}var ka={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511};Object.entries(ka).forEach(function(i){var d,y,o=(y=2,function(A){if(Array.isArray(A))return A}(d=i)||function(A,v){var x=A==null?null:typeof Symbol<"u"&&A[Symbol.iterator]||A["@@iterator"];if(x!=null){var T,R,$,W,V=[],K=!0,U=!1;try{if($=(x=x.call(A)).next,v===0){if(Object(x)!==x)return;K=!1}else for(;!(K=(T=$.call(x)).done)&&(V.push(T.value),V.length!==v);K=!0);}catch(X){U=!0,R=X}finally{try{if(!K&&x.return!=null&&(W=x.return(),Object(W)!==W))return}finally{if(U)throw R}}return V}}(d,y)||function(A,v){if(A){if(typeof A=="string")return wi(A,v);var x=Object.prototype.toString.call(A).slice(8,-1);return x==="Object"&&A.constructor&&(x=A.constructor.name),x==="Map"||x==="Set"?Array.from(A):x==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(x)?wi(A,v):void 0}}(d,y)||function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}()),p=o[0],u=o[1];ka[u]=p});const pp=ka;var xe=function i(d){var y=new Ir(d),o=J(Ir.prototype.request,y);return M.extend(o,Ir.prototype,y,{allOwnKeys:!0}),M.extend(o,y,null,{allOwnKeys:!0}),o.create=function(p){return i(Kn(d,p))},o}(ga);xe.Axios=Ir,xe.CanceledError=Br,xe.CancelToken=dp,xe.isCancel=yi,xe.VERSION="1.2.3",xe.toFormData=Er,xe.AxiosError=pe,xe.Cancel=xe.CanceledError,xe.all=function(i){return Promise.all(i)},xe.spread=function(i){return function(d){return i.apply(null,d)}},xe.isAxiosError=function(i){return M.isObject(i)&&i.isAxiosError===!0},xe.mergeConfig=Kn,xe.AxiosHeaders=fn,xe.formToJSON=function(i){return di(M.isHTMLForm(i)?new FormData(i):i)},xe.HttpStatusCode=pp,xe.default=xe;const Ei=xe,cp={send:function(i){Ei.post(i.url,i.data).then(function(d){var y=d.data;y&&y.code===0?i.success&&i.success(y):i.error&&i.error(y&&y.msg)}).catch(function(d){console.error(d),i.error&&i.error()})},read:function(i){Ei.get(i.url).then(function(d){var y=d.data;y&&y.code===0?i.success&&i.success(y.data.map(function(o){return{time:o[0],type:o[1],color:o[2],author:o[3],text:o[4]}})):i.error&&i.error(y&&y.msg)}).catch(function(d){console.error(d),i.error&&i.error()})}};function Sa(i){return Sa=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},Sa(i)}function up(i){var d=this;this.lang=i,this.fallbackLang=this.lang.includes("-")?this.lang.split("-")[0]:this.lang,this.tran=function(y){return y=y.toLowerCase(),Qn[d.lang]&&Qn[d.lang][y]?Qn[d.lang][y]:Qn[d.fallbackLang]&&Qn[d.fallbackLang][y]?Qn[d.fallbackLang][y]:Ba[y]?Ba[y]:y}}var Ba={"danmaku-loading":"Danmaku is loading",top:"Top",bottom:"Bottom",rolling:"Rolling","input-danmaku-enter":"Input danmaku, hit Enter","about-author":"About author","dplayer-feedback":"DPlayer feedback","about-dplayer":"About DPlayer",loop:"Loop",speed:"Speed","opacity-danmaku":"Opacity for danmaku",normal:"Normal","please-input-danmaku":"Please input danmaku content!","set-danmaku-color":"Set danmaku color","set-danmaku-type":"Set danmaku type","show-danmaku":"Show danmaku","video-failed":"Video load failed","danmaku-failed":"Danmaku load failed","danmaku-send-failed":"Danmaku send failed","switching-quality":"Switching to %q quality","switched-quality":"Switched to %q quality",ff:"FF %s s",rew:"REW %s s","unlimited-danmaku":"Unlimited danmaku","send-danmaku":"Send danmaku",setting:"Setting",fullscreen:"Full screen","web-fullscreen":"Web full screen",send:"Send",screenshot:"Screenshot",airplay:"AirPlay",chromecast:"ChromeCast",subtitle:"Subtitle",off:"Off","show-subs":"Show subtitle","hide-subs":"Hide subtitle",volume:"Volume",live:"Live","video-info":"Video info"},Qn={en:Ba,"zh-cn":{"danmaku-loading":"弹幕加载中",top:"顶部",bottom:"底部",rolling:"滚动","input-danmaku-enter":"输入弹幕，回车发送","about-author":"关于作者","dplayer-feedback":"播放器意见反馈","about-dplayer":"关于 DPlayer 播放器",loop:"洗脑循环",speed:"速度","opacity-danmaku":"弹幕透明度",normal:"正常","please-input-danmaku":"要输入弹幕内容啊喂！","set-danmaku-color":"设置弹幕颜色","set-danmaku-type":"设置弹幕类型","show-danmaku":"显示弹幕","video-failed":"视频加载失败","danmaku-failed":"弹幕加载失败","danmaku-send-failed":"弹幕发送失败","switching-quality":"正在切换至 %q 画质","switched-quality":"已经切换至 %q 画质",ff:"快进 %s 秒",rew:"快退 %s 秒","unlimited-danmaku":"海量弹幕","send-danmaku":"发送弹幕",setting:"设置",fullscreen:"全屏","web-fullscreen":"页面全屏",send:"发送",screenshot:"截图",airplay:"无线投屏",chromecast:"ChromeCast",subtitle:"字幕",off:"关闭","show-subs":"显示字幕","hide-subs":"隐藏字幕",volume:"音量",live:"直播","video-info":"视频统计信息"},"zh-tw":{"danmaku-loading":"彈幕載入中",top:"頂部",bottom:"底部",rolling:"滾動","input-danmaku-enter":"輸入彈幕，Enter 發送","about-author":"關於作者","dplayer-feedback":"播放器意見回饋","about-dplayer":"關於 DPlayer 播放器",loop:"循環播放",speed:"速度","opacity-danmaku":"彈幕透明度",normal:"正常","please-input-danmaku":"請輸入彈幕內容啊！","set-danmaku-color":"設定彈幕顏色","set-danmaku-type":"設定彈幕類型","show-danmaku":"顯示彈幕","video-failed":"影片載入失敗","danmaku-failed":"彈幕載入失敗","danmaku-send-failed":"彈幕發送失敗","switching-quality":"正在切換至 %q 畫質","switched-quality":"已經切換至 %q 畫質",ff:"快進 %s 秒",rew:"快退 %s 秒","unlimited-danmaku":"巨量彈幕","send-danmaku":"發送彈幕",setting:"設定",fullscreen:"全螢幕","web-fullscreen":"頁面全螢幕",send:"發送",screenshot:"截圖",airplay:"無線投屏",chromecast:"ChromeCast",subtitle:"字幕",off:"關閉","show-subs":"顯示字幕","hide-subs":"隱藏字幕",volume:"音量",live:"直播","video-info":"影片統計訊息"},"ko-kr":{"danmaku-loading":"Danmaku를 불러오는 중입니다.",top:"Top",bottom:"Bottom",rolling:"Rolling","input-danmaku-enter":"Danmaku를 입력하고 Enter를 누르세요.","about-author":"만든이","dplayer-feedback":"피드백 보내기","about-dplayer":"DPlayer 정보",loop:"반복",speed:"배속","opacity-danmaku":"Danmaku 불투명도",normal:"표준","please-input-danmaku":"Danmaku를 입력하세요!","set-danmaku-color":"Danmaku 색상","set-danmaku-type":"Danmaku 설정","show-danmaku":"Danmaku 표시","video-failed":"비디오를 불러오지 못했습니다.","danmaku-failed":"Danmaku를 불러오지 못했습니다.","danmaku-send-failed":"Danmaku 전송에 실패했습니다.","Switching to":"","Switched to":"","switching-quality":"전환 %q 화질","switched-quality":"전환 됨 %q 화질",ff:"앞으로 %s 초",rew:"뒤로 %s 초","unlimited-danmaku":"끝없는 Danmaku","send-danmaku":"Danmaku 보내기",setting:"설정",fullscreen:"전체 화면","web-fullscreen":"웹 내 전체화면",send:"보내기",screenshot:"화면 캡쳐",airplay:"에어플레이",chromecast:"ChromeCast",subtitle:"부제",off:"끄다","show-subs":"자막 보이기","hide-subs":"자막 숨기기",Volume:"볼륨",live:"생방송","video-info":"비디오 정보"},de:{"danmaku-loading":"Danmaku lädt...",top:"Oben",bottom:"Unten",rolling:"Rollend","input-danmaku-enter":"Drücke Enter nach dem Einfügen vom Danmaku","about-author":"Über den Autor","dplayer-feedback":"DPlayer Feedback","about-dplayer":"Über DPlayer",loop:"Wiederholen",speed:"Geschwindigkeit","opacity-danmaku":"Transparenz für Danmaku",normal:"Normal","please-input-danmaku":"Bitte Danmaku Inhalt eingeben!","set-danmaku-color":"Danmaku Farbe festlegen","set-danmaku-type":"Danmaku Typ festlegen","show-danmaku":"Zeige Danmaku","video-failed":"Das Video konnte nicht geladen werden","danmaku-failed":"Danmaku konnte nicht geladen werden","danmaku-send-failed":"Das senden von Danmaku ist fehgeschlagen","switching-quality":"Wechsle zur %q Qualität","switched-quality":"Zur %q Qualität gewechselt",ff:"%s s Vorwärts",rew:"%s s Zurück","unlimited-danmaku":"Unlimitiertes Danmaku","send-danmaku":"Sende Danmaku",setting:"Einstellungen",fullscreen:"Vollbild","web-fullscreen":"Browser Vollbild",send:"Senden",screenshot:"Screenshot",airplay:"AirPlay","show-subs":"Zeige Untertitel",chromecast:"ChromeCast",subtitle:"Untertitel",off:"Schließung","hide-subs":"Verstecke Untertitel",volume:"Lautstärke",live:"Live","video-info":"Video Info"}},fp=a(730),yp=a.n(fp),hp=a(74),Ap=a.n(hp),mp=a(437),bp=a.n(mp),gp=a(644),vp=a.n(gp),xp=a(324),wp=a.n(xp),Ep=a(574),Cp=a.n(Ep),kp=a(300),Sp=a.n(kp),Bp=a(934),Op=a.n(Bp),Tp=a(428),Ip=a.n(Tp),Lp=a(807),Rp=a.n(Lp),Pp=a(338),Dp=a.n(Pp),Mp=a(254),_p=a.n(Mp),qp=a(965),Fp=a.n(qp),jp=a(113),zp=a.n(jp),Np=a(251),$p=a.n(Np),Up=a(410),Hp=a.n(Up),Yp=a(182),Wp=a.n(Yp),Kp=a(193),Qp=a.n(Kp);const He={play:yp(),pause:Ap(),volumeUp:bp(),volumeDown:vp(),volumeOff:wp(),full:Cp(),fullWeb:Sp(),setting:Op(),right:Ip(),comment:Rp(),commentOff:Dp(),send:_p(),pallette:Fp(),camera:zp(),subtitle:Hp(),loading:Wp(),airplay:$p(),chromecast:Qp()};var Vp=a(916),Zp=a.n(Vp);function St(i){return St=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},St(i)}function Ci(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(St(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(St(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),St(p)==="symbol"?p:String(p)),o)}var p}var Xp=function(){function i(p){(function(u,A){if(!(u instanceof A))throw new TypeError("Cannot call a class as a function")})(this,i),this.container=p.container,this.options=p.options,this.index=p.index,this.tran=p.tran,this.init()}var d,y,o;return d=i,o=[{key:"NewNotice",value:function(p,u,A){var v=document.createElement("div");return v.classList.add("dplayer-notice"),v.style.opacity=u,v.innerText=p,A&&(v.id="dplayer-notice-".concat(A)),v}}],(y=[{key:"init",value:function(){this.container.innerHTML=Zp()({options:this.options,index:this.index,tran:this.tran,icons:He,mobile:P.isMobile,video:{current:!0,pic:this.options.video.pic,screenshot:this.options.screenshot,airplay:!(!P.isSafari||P.isChrome)&&this.options.airplay,chromecast:this.options.chromecast,preload:this.options.preload,url:this.options.video.url,subtitle:this.options.subtitle}}),this.volumeBar=this.container.querySelector(".dplayer-volume-bar-inner"),this.volumeBarWrap=this.container.querySelector(".dplayer-volume-bar"),this.volumeBarWrapWrap=this.container.querySelector(".dplayer-volume-bar-wrap"),this.volumeButton=this.container.querySelector(".dplayer-volume"),this.volumeButtonIcon=this.container.querySelector(".dplayer-volume-icon"),this.volumeIcon=this.container.querySelector(".dplayer-volume-icon .dplayer-icon-content"),this.playedBar=this.container.querySelector(".dplayer-played"),this.loadedBar=this.container.querySelector(".dplayer-loaded"),this.playedBarWrap=this.container.querySelector(".dplayer-bar-wrap"),this.playedBarTime=this.container.querySelector(".dplayer-bar-time"),this.danmaku=this.container.querySelector(".dplayer-danmaku"),this.danmakuLoading=this.container.querySelector(".dplayer-danloading"),this.video=this.container.querySelector(".dplayer-video-current"),this.bezel=this.container.querySelector(".dplayer-bezel-icon"),this.playButton=this.container.querySelector(".dplayer-play-icon"),this.mobilePlayButton=this.container.querySelector(".dplayer-mobile-play"),this.videoWrap=this.container.querySelector(".dplayer-video-wrap"),this.controllerMask=this.container.querySelector(".dplayer-controller-mask"),this.ptime=this.container.querySelector(".dplayer-ptime"),this.settingButton=this.container.querySelector(".dplayer-setting-icon"),this.settingBox=this.container.querySelector(".dplayer-setting-box"),this.mask=this.container.querySelector(".dplayer-mask"),this.loop=this.container.querySelector(".dplayer-setting-loop"),this.loopToggle=this.container.querySelector(".dplayer-setting-loop .dplayer-toggle-setting-input"),this.showDanmaku=this.container.querySelector(".dplayer-setting-showdan"),this.showDanmakuToggle=this.container.querySelector(".dplayer-showdan-setting-input"),this.unlimitDanmaku=this.container.querySelector(".dplayer-setting-danunlimit"),this.unlimitDanmakuToggle=this.container.querySelector(".dplayer-danunlimit-setting-input"),this.speed=this.container.querySelector(".dplayer-setting-speed"),this.speedItem=this.container.querySelectorAll(".dplayer-setting-speed-item"),this.danmakuOpacityBar=this.container.querySelector(".dplayer-danmaku-bar-inner"),this.danmakuOpacityBarWrap=this.container.querySelector(".dplayer-danmaku-bar"),this.danmakuOpacityBarWrapWrap=this.container.querySelector(".dplayer-danmaku-bar-wrap"),this.danmakuOpacityBox=this.container.querySelector(".dplayer-setting-danmaku"),this.dtime=this.container.querySelector(".dplayer-dtime"),this.controller=this.container.querySelector(".dplayer-controller"),this.commentInput=this.container.querySelector(".dplayer-comment-input"),this.commentButton=this.container.querySelector(".dplayer-comment-icon"),this.commentSettingBox=this.container.querySelector(".dplayer-comment-setting-box"),this.commentSettingButton=this.container.querySelector(".dplayer-comment-setting-icon"),this.commentSettingFill=this.container.querySelector(".dplayer-comment-setting-icon path"),this.commentSendButton=this.container.querySelector(".dplayer-send-icon"),this.commentSendFill=this.container.querySelector(".dplayer-send-icon path"),this.commentColorSettingBox=this.container.querySelector(".dplayer-comment-setting-color"),this.browserFullButton=this.container.querySelector(".dplayer-full-icon"),this.webFullButton=this.container.querySelector(".dplayer-full-in-icon"),this.menu=this.container.querySelector(".dplayer-menu"),this.menuItem=this.container.querySelectorAll(".dplayer-menu-item"),this.qualityList=this.container.querySelector(".dplayer-quality-list"),this.camareButton=this.container.querySelector(".dplayer-camera-icon"),this.airplayButton=this.container.querySelector(".dplayer-airplay-icon"),this.chromecastButton=this.container.querySelector(".dplayer-chromecast-icon"),this.subtitleButton=this.container.querySelector(".dplayer-subtitle-icon"),this.subtitleButtonInner=this.container.querySelector(".dplayer-subtitle-icon .dplayer-icon-content"),this.subtitlesButton=this.container.querySelector(".dplayer-subtitles-icon"),this.subtitlesBox=this.container.querySelector(".dplayer-subtitles-box"),this.subtitlesItem=this.container.querySelectorAll(".dplayer-subtitles-item"),this.subtitle=this.container.querySelector(".dplayer-subtitle"),this.subtrack=this.container.querySelector(".dplayer-subtrack"),this.qualityButton=this.container.querySelector(".dplayer-quality-icon"),this.barPreview=this.container.querySelector(".dplayer-bar-preview"),this.barWrap=this.container.querySelector(".dplayer-bar-wrap"),this.noticeList=this.container.querySelector(".dplayer-notice-list"),this.infoPanel=this.container.querySelector(".dplayer-info-panel"),this.infoPanelClose=this.container.querySelector(".dplayer-info-panel-close"),this.infoVersion=this.container.querySelector(".dplayer-info-panel-item-version .dplayer-info-panel-item-data"),this.infoFPS=this.container.querySelector(".dplayer-info-panel-item-fps .dplayer-info-panel-item-data"),this.infoType=this.container.querySelector(".dplayer-info-panel-item-type .dplayer-info-panel-item-data"),this.infoUrl=this.container.querySelector(".dplayer-info-panel-item-url .dplayer-info-panel-item-data"),this.infoResolution=this.container.querySelector(".dplayer-info-panel-item-resolution .dplayer-info-panel-item-data"),this.infoDuration=this.container.querySelector(".dplayer-info-panel-item-duration .dplayer-info-panel-item-data"),this.infoDanmakuId=this.container.querySelector(".dplayer-info-panel-item-danmaku-id .dplayer-info-panel-item-data"),this.infoDanmakuApi=this.container.querySelector(".dplayer-info-panel-item-danmaku-api .dplayer-info-panel-item-data"),this.infoDanmakuAmount=this.container.querySelector(".dplayer-info-panel-item-danmaku-amount .dplayer-info-panel-item-data")}}])&&Ci(d.prototype,y),o&&Ci(d,o),Object.defineProperty(d,"prototype",{writable:!1}),i}();const ki=Xp;function Vn(i){return Vn=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},Vn(i)}function Jp(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(Vn(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(Vn(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),Vn(p)==="symbol"?p:String(p)),o)}var p}var Gp=function(){function i(o){(function(p,u){if(!(p instanceof u))throw new TypeError("Cannot call a class as a function")})(this,i),this.options=o,this.player=this.options.player,this.container=this.options.container,this.danTunnel={right:{},top:{},bottom:{}},this.danIndex=0,this.dan=[],this.showing=!0,this._opacity=this.options.opacity,this.events=this.options.events,this.unlimited=this.options.unlimited,this._measure(""),this.load()}var d,y;return d=i,y=[{key:"load",value:function(){var o,p=this;o=this.options.api.maximum?"".concat(this.options.api.address,"v3/?id=").concat(this.options.api.id,"&max=").concat(this.options.api.maximum):"".concat(this.options.api.address,"v3/?id=").concat(this.options.api.id);var u=(this.options.api.addition||[]).slice(0);u.push(o),this.events&&this.events.trigger("danmaku_load_start",u),this._readAllEndpoints(u,function(A){p.dan=[].concat.apply([],A).sort(function(v,x){return v.time-x.time}),window.requestAnimationFrame(function(){p.frame()}),p.options.callback(),p.events&&p.events.trigger("danmaku_load_end")})}},{key:"reload",value:function(o){this.options.api=o,this.dan=[],this.clear(),this.load()}},{key:"_readAllEndpoints",value:function(o,p){for(var u=this,A=[],v=0,x=function(R){u.options.apiBackend.read({url:o[R],success:function($){A[R]=$,++v===o.length&&p(A)},error:function($){u.options.error($||u.options.tran("danmaku-failed")),A[R]=[],++v===o.length&&p(A)}})},T=0;T<o.length;++T)x(T)}},{key:"send",value:function(o,p){var u=this,A={token:this.options.api.token,id:this.options.api.id,author:this.options.api.user,time:this.options.time(),text:o.text,color:o.color,type:o.type};this.options.apiBackend.send({url:this.options.api.address+"v3/",data:A,success:p,error:function(x){u.options.error(x||u.options.tran("danmaku-failed"))}}),this.dan.splice(this.danIndex,0,A),this.danIndex++;var v={text:this.htmlEncode(A.text),color:A.color,type:A.type,border:"2px solid ".concat(this.options.borderColor)};this.draw(v),this.events&&this.events.trigger("danmaku_send",A)}},{key:"frame",value:function(){var o=this;if(this.dan.length&&!this.paused&&this.showing){for(var p=this.dan[this.danIndex],u=[];p&&this.options.time()>parseFloat(p.time);)u.push(p),p=this.dan[++this.danIndex];this.draw(u)}window.requestAnimationFrame(function(){o.frame()})}},{key:"opacity",value:function(o){if(o!==void 0){for(var p=this.container.getElementsByClassName("dplayer-danmaku-item"),u=0;u<p.length;u++)p[u].style.opacity=o;this._opacity=o,this.events&&this.events.trigger("danmaku_opacity",this._opacity)}return this._opacity}},{key:"draw",value:function(o){var p=this;if(this.showing){var u=this.options.height,A=this.container.offsetWidth,v=this.container.offsetHeight,x=parseInt(v/u),T=function(U){var X=U.offsetWidth||parseInt(U.style.width),re=U.getBoundingClientRect().right||p.container.getBoundingClientRect().right+X;return p.container.getBoundingClientRect().right-re},R=function(U){return(A+U)/5},$=function(U,X,re){for(var we=A/R(re),me=function(Tn){var Xn=p.danTunnel[X][Tn+""];if(!Xn||!Xn.length)return p.danTunnel[X][Tn+""]=[U],U.addEventListener("animationend",function(){p.danTunnel[X][Tn+""].splice(0,1)}),{v:Tn%x};if(X!=="right")return"continue";for(var Ut=0;Ut<Xn.length;Ut++){var Li=T(Xn[Ut])-10;if(Li<=A-we*R(parseInt(Xn[Ut].style.width))||Li<=0)break;if(Ut===Xn.length-1)return p.danTunnel[X][Tn+""].push(U),U.addEventListener("animationend",function(){p.danTunnel[X][Tn+""].splice(0,1)}),{v:Tn%x}}},ce=0;p.unlimited||ce<x;ce++){var wn=me(ce);if(wn!=="continue"&&Vn(wn)==="object")return wn.v}return-1};Object.prototype.toString.call(o)!=="[object Array]"&&(o=[o]);for(var W=document.createDocumentFragment(),V=function(){o[K].type=P.number2Type(o[K].type),o[K].color||(o[K].color=16777215);var U=document.createElement("div");U.classList.add("dplayer-danmaku-item"),U.classList.add("dplayer-danmaku-".concat(o[K].type)),o[K].border?U.innerHTML='<span style="border:'.concat(o[K].border,'">').concat(o[K].text,"</span>"):U.innerHTML=o[K].text,U.style.opacity=p._opacity,U.style.color=P.number2Color(o[K].color),U.addEventListener("animationend",function(){p.container.removeChild(U)});var X,re=p._measure(o[K].text);switch(o[K].type){case"right":(X=$(U,o[K].type,re))>=0&&(U.style.width=re+1+"px",U.style.top=u*X+"px",U.style.transform="translateX(-".concat(A,"px)"));break;case"top":(X=$(U,o[K].type))>=0&&(U.style.top=u*X+"px");break;case"bottom":(X=$(U,o[K].type))>=0&&(U.style.bottom=u*X+"px");break;default:console.error("Can't handled danmaku type: ".concat(o[K].type))}X>=0&&(U.classList.add("dplayer-danmaku-move"),U.style.animationDuration=p._danAnimation(o[K].type),W.appendChild(U))},K=0;K<o.length;K++)V();return this.container.appendChild(W),W}}},{key:"play",value:function(){this.paused=!1}},{key:"pause",value:function(){this.paused=!0}},{key:"_measure",value:function(o){if(!this.context){var p=getComputedStyle(this.container.getElementsByClassName("dplayer-danmaku-item")[0],null);this.context=document.createElement("canvas").getContext("2d"),this.context.font=p.getPropertyValue("font")}return this.context.measureText(o).width}},{key:"seek",value:function(){this.clear();for(var o=0;o<this.dan.length;o++){if(this.dan[o].time>=this.options.time()){this.danIndex=o;break}this.danIndex=this.dan.length}}},{key:"clear",value:function(){this.danTunnel={right:{},top:{},bottom:{}},this.danIndex=0,this.options.container.innerHTML="",this.events&&this.events.trigger("danmaku_clear")}},{key:"htmlEncode",value:function(o){return o.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;").replace(/\//g,"&#x2f;")}},{key:"resize",value:function(){for(var o=this.container.offsetWidth,p=this.container.getElementsByClassName("dplayer-danmaku-item"),u=0;u<p.length;u++)p[u].style.transform="translateX(-".concat(o,"px)")}},{key:"hide",value:function(){this.showing=!1,this.pause(),this.clear(),this.events&&this.events.trigger("danmaku_hide")}},{key:"show",value:function(){this.seek(),this.showing=!0,this.play(),this.events&&this.events.trigger("danmaku_show")}},{key:"unlimit",value:function(o){this.unlimited=o}},{key:"speed",value:function(o){this.options.api.speedRate=o}},{key:"_danAnimation",value:function(o){var p=this.options.api.speedRate||1,u=!!this.player.fullScreen.isFullScreen();return{top:"".concat((u?6:4)/p,"s"),right:"".concat((u?8:5)/p,"s"),bottom:"".concat((u?6:4)/p,"s")}[o]}}],y&&Jp(d.prototype,y),Object.defineProperty(d,"prototype",{writable:!1}),i}();const ec=Gp;function Bt(i){return Bt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},Bt(i)}function nc(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(Bt(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(Bt(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),Bt(p)==="symbol"?p:String(p)),o)}var p}const tc=function(){function i(){(function(o,p){if(!(o instanceof p))throw new TypeError("Cannot call a class as a function")})(this,i),this.events={},this.videoEvents=["abort","canplay","canplaythrough","durationchange","emptied","ended","error","loadeddata","loadedmetadata","loadstart","mozaudioavailable","pause","play","playing","progress","ratechange","seeked","seeking","stalled","suspend","timeupdate","volumechange","waiting"],this.playerEvents=["screenshot","thumbnails_show","thumbnails_hide","danmaku_show","danmaku_hide","danmaku_clear","danmaku_loaded","danmaku_send","danmaku_opacity","contextmenu_show","contextmenu_hide","notice_show","notice_hide","quality_start","quality_end","destroy","resize","fullscreen","fullscreen_cancel","webfullscreen","webfullscreen_cancel","subtitle_show","subtitle_hide","subtitle_change"]}var d,y;return d=i,(y=[{key:"on",value:function(o,p){this.type(o)&&typeof p=="function"&&(this.events[o]||(this.events[o]=[]),this.events[o].push(p))}},{key:"trigger",value:function(o,p){if(this.events[o]&&this.events[o].length)for(var u=0;u<this.events[o].length;u++)this.events[o][u](p)}},{key:"type",value:function(o){return this.playerEvents.indexOf(o)!==-1?"player":this.videoEvents.indexOf(o)!==-1?"video":(console.error("Unknown event name: ".concat(o)),null)}}])&&nc(d.prototype,y),Object.defineProperty(d,"prototype",{writable:!1}),i}();function Ot(i){return Ot=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},Ot(i)}function rc(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(Ot(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(Ot(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),Ot(p)==="symbol"?p:String(p)),o)}var p}var ac=function(){function i(o){var p=this;(function(u,A){if(!(u instanceof A))throw new TypeError("Cannot call a class as a function")})(this,i),this.player=o,this.lastScrollPosition={left:0,top:0},this.player.events.on("webfullscreen",function(){p.player.resize()}),this.player.events.on("webfullscreen_cancel",function(){p.player.resize(),P.setScrollPosition(p.lastScrollPosition)}),this.fullscreenchange=function(){p.player.resize(),p.isFullScreen("browser")?p.player.events.trigger("fullscreen"):(P.setScrollPosition(p.lastScrollPosition),p.player.events.trigger("fullscreen_cancel"))},this.docfullscreenchange=function(){var u=document.fullscreenElement||document.mozFullScreenElement||document.msFullscreenElement;u&&u!==p.player.container||(p.player.resize(),u?p.player.events.trigger("fullscreen"):(P.setScrollPosition(p.lastScrollPosition),p.player.events.trigger("fullscreen_cancel")))},/Firefox/.test(navigator.userAgent)?(document.addEventListener("mozfullscreenchange",this.docfullscreenchange),document.addEventListener("fullscreenchange",this.docfullscreenchange)):(this.player.container.addEventListener("fullscreenchange",this.fullscreenchange),this.player.container.addEventListener("webkitfullscreenchange",this.fullscreenchange),document.addEventListener("msfullscreenchange",this.docfullscreenchange),document.addEventListener("MSFullscreenChange",this.docfullscreenchange))}var d,y;return d=i,y=[{key:"isFullScreen",value:function(){var o=arguments.length>0&&arguments[0]!==void 0?arguments[0]:"browser";switch(o){case"browser":return document.fullscreenElement||document.mozFullScreenElement||document.webkitFullscreenElement||document.msFullscreenElement;case"web":return this.player.container.classList.contains("dplayer-fulled")}}},{key:"request",value:function(){var o=arguments.length>0&&arguments[0]!==void 0?arguments[0]:"browser",p=o==="browser"?"web":"browser",u=this.isFullScreen(p);switch(u||(this.lastScrollPosition=P.getScrollPosition()),o){case"browser":this.player.container.requestFullscreen?this.player.container.requestFullscreen():this.player.container.mozRequestFullScreen?this.player.container.mozRequestFullScreen():this.player.container.webkitRequestFullscreen?this.player.container.webkitRequestFullscreen():this.player.video.webkitEnterFullscreen?this.player.video.webkitEnterFullscreen():this.player.video.webkitEnterFullScreen?this.player.video.webkitEnterFullScreen():this.player.container.msRequestFullscreen&&this.player.container.msRequestFullscreen();break;case"web":this.player.container.classList.add("dplayer-fulled"),document.body.classList.add("dplayer-web-fullscreen-fix"),this.player.events.trigger("webfullscreen")}u&&this.cancel(p)}},{key:"cancel",value:function(){var o=arguments.length>0&&arguments[0]!==void 0?arguments[0]:"browser";switch(o){case"browser":document.cancelFullScreen?document.cancelFullScreen():document.mozCancelFullScreen?document.mozCancelFullScreen():document.webkitCancelFullScreen?document.webkitCancelFullScreen():document.webkitCancelFullscreen?document.webkitCancelFullscreen():document.msCancelFullScreen?document.msCancelFullScreen():document.msExitFullscreen&&document.msExitFullscreen();break;case"web":this.player.container.classList.remove("dplayer-fulled"),document.body.classList.remove("dplayer-web-fullscreen-fix"),this.player.events.trigger("webfullscreen_cancel")}}},{key:"toggle",value:function(){var o=arguments.length>0&&arguments[0]!==void 0?arguments[0]:"browser";this.isFullScreen(o)?this.cancel(o):this.request(o)}},{key:"destroy",value:function(){/Firefox/.test(navigator.userAgent)?(document.removeEventListener("mozfullscreenchange",this.docfullscreenchange),document.removeEventListener("fullscreenchange",this.docfullscreenchange)):(this.player.container.removeEventListener("fullscreenchange",this.fullscreenchange),this.player.container.removeEventListener("webkitfullscreenchange",this.fullscreenchange),document.removeEventListener("msfullscreenchange",this.docfullscreenchange),document.removeEventListener("MSFullscreenChange",this.docfullscreenchange))}}],y&&rc(d.prototype,y),Object.defineProperty(d,"prototype",{writable:!1}),i}();const oc=ac;function Tt(i){return Tt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},Tt(i)}function ic(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(Tt(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(Tt(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),Tt(p)==="symbol"?p:String(p)),o)}var p}var lc=function(){function i(o){(function(p,u){if(!(p instanceof u))throw new TypeError("Cannot call a class as a function")})(this,i),this.storageName={opacity:"dplayer-danmaku-opacity",volume:"dplayer-volume",unlimited:"dplayer-danmaku-unlimited",danmaku:"dplayer-danmaku-show",subtitle:"dplayer-subtitle-show"},this.default={opacity:.7,volume:o.options.hasOwnProperty("volume")?o.options.volume:.7,unlimited:(o.options.danmaku&&o.options.danmaku.unlimited?1:0)||0,danmaku:1,subtitle:1},this.data={},this.init()}var d,y;return d=i,(y=[{key:"init",value:function(){for(var o in this.storageName){var p=this.storageName[o];this.data[o]=parseFloat(P.storage.get(p)||this.default[o])}}},{key:"get",value:function(o){return this.data[o]}},{key:"set",value:function(o,p){this.data[o]=p,P.storage.set(this.storageName[o],p)}}])&&ic(d.prototype,y),Object.defineProperty(d,"prototype",{writable:!1}),i}();const sc=lc;function It(i){return It=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},It(i)}function dc(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(It(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(It(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),It(p)==="symbol"?p:String(p)),o)}var p}var pc=function(){function i(o,p,u,A){(function(v,x){if(!(v instanceof x))throw new TypeError("Cannot call a class as a function")})(this,i),this.container=o,this.video=p,this.options=u,this.events=A,this.init()}var d,y;return d=i,y=[{key:"init",value:function(){var o=this;if(this.container.style.fontSize=this.options.fontSize,this.container.style.bottom=this.options.bottom,this.container.style.color=this.options.color,this.video.textTracks&&this.video.textTracks[0]){var p=this.video.textTracks[0];p.oncuechange=function(){var u=p.activeCues[p.activeCues.length-1];if(o.container.innerHTML="",u){var A=document.createElement("div");A.appendChild(u.getCueAsHTML());var v=A.innerHTML.split(/\r?\n/).map(function(x){return"<p>".concat(x,"</p>")}).join("");o.container.innerHTML=v}o.events.trigger("subtitle_change")}}}},{key:"show",value:function(){this.container.classList.remove("dplayer-subtitle-hide"),this.events.trigger("subtitle_show")}},{key:"hide",value:function(){this.container.classList.add("dplayer-subtitle-hide"),this.events.trigger("subtitle_hide")}},{key:"toggle",value:function(){this.container.classList.contains("dplayer-subtitle-hide")?this.show():this.hide()}}],y&&dc(d.prototype,y),Object.defineProperty(d,"prototype",{writable:!1}),i}();const cc=pc;function Lt(i){return Lt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},Lt(i)}function uc(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(Lt(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(Lt(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),Lt(p)==="symbol"?p:String(p)),o)}var p}var fc=function(){function i(o){var p=this;(function(x,T){if(!(x instanceof T))throw new TypeError("Cannot call a class as a function")})(this,i),this.player=o,this.player.template.mask.addEventListener("click",function(){p.hide()}),this.player.template.subtitlesButton.addEventListener("click",function(){p.adaptiveHeight(),p.show()});for(var u=this.player.template.subtitlesItem.length-1,A=function(x){p.player.template.subtitlesItem[x].addEventListener("click",function(){p.hide(),p.player.options.subtitle.index!==x&&(p.player.template.subtitle.innerHTML="<p></p>",p.player.template.subtrack.src=p.player.template.subtitlesItem[x].dataset.subtitle,p.player.options.subtitle.index=x,p.player.template.subtitle.classList.contains("dplayer-subtitle-hide")&&p.subContainerShow())})},v=0;v<u;v++)A(v);this.player.template.subtitlesItem[u].addEventListener("click",function(){p.hide(),p.player.options.subtitle.index!==u&&(p.player.template.subtitle.innerHTML="<p></p>",p.player.template.subtrack.src="",p.player.options.subtitle.index=u,p.subContainerHide())})}var d,y;return d=i,(y=[{key:"subContainerShow",value:function(){this.player.template.subtitle.classList.remove("dplayer-subtitle-hide"),this.player.events.trigger("subtitle_show")}},{key:"subContainerHide",value:function(){this.player.template.subtitle.classList.add("dplayer-subtitle-hide"),this.player.events.trigger("subtitle_hide")}},{key:"hide",value:function(){this.player.template.subtitlesBox.classList.remove("dplayer-subtitles-box-open"),this.player.template.mask.classList.remove("dplayer-mask-show"),this.player.controller.disableAutoHide=!1}},{key:"show",value:function(){this.player.template.subtitlesBox.classList.add("dplayer-subtitles-box-open"),this.player.template.mask.classList.add("dplayer-mask-show"),this.player.controller.disableAutoHide=!0}},{key:"adaptiveHeight",value:function(){var o=30*this.player.template.subtitlesItem.length+14,p=.8*this.player.template.videoWrap.offsetHeight;o>=p-50?(this.player.template.subtitlesBox.style.bottom="8px",this.player.template.subtitlesBox.style["max-height"]=p-8+"px"):(this.player.template.subtitlesBox.style.bottom="50px",this.player.template.subtitlesBox.style["max-height"]=p-50+"px")}}])&&uc(d.prototype,y),Object.defineProperty(d,"prototype",{writable:!1}),i}();const yc=fc;function Rt(i){return Rt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},Rt(i)}function hc(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(Rt(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(Rt(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),Rt(p)==="symbol"?p:String(p)),o)}var p}var Ac=function(){function i(o){(function(p,u){if(!(p instanceof u))throw new TypeError("Cannot call a class as a function")})(this,i),this.elements={},this.elements.volume=o.volumeBar,this.elements.played=o.playedBar,this.elements.loaded=o.loadedBar,this.elements.danmaku=o.danmakuOpacityBar}var d,y;return d=i,(y=[{key:"set",value:function(o,p,u){p=Math.max(p,0),p=Math.min(p,1),this.elements[o].style[u]=100*p+"%"}},{key:"get",value:function(o){return parseFloat(this.elements[o].style.width)/100}}])&&hc(d.prototype,y),Object.defineProperty(d,"prototype",{writable:!1}),i}();const mc=Ac;function Pt(i){return Pt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},Pt(i)}function bc(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(Pt(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(Pt(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),Pt(p)==="symbol"?p:String(p)),o)}var p}var gc=function(){function i(o){(function(p,u){if(!(p instanceof u))throw new TypeError("Cannot call a class as a function")})(this,i),this.player=o,window.requestAnimationFrame=window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||window.oRequestAnimationFrame||window.msRequestAnimationFrame||function(p){window.setTimeout(p,1e3/60)},this.types=["loading","info","fps"],this.init()}var d,y;return d=i,(y=[{key:"init",value:function(){var o=this;this.types.map(function(p){return p!=="fps"&&o["init".concat(p,"Checker")](),p})}},{key:"initloadingChecker",value:function(){var o=this,p=0,u=0,A=!1;this.loadingChecker=setInterval(function(){o.enableloadingChecker&&(u=o.player.video.currentTime,A||u!==p||o.player.video.paused||(o.player.container.classList.add("dplayer-loading"),A=!0),A&&u>p&&!o.player.video.paused&&(o.player.container.classList.remove("dplayer-loading"),A=!1),p=u)},100)}},{key:"initfpsChecker",value:function(){var o=this;window.requestAnimationFrame(function(){if(o.enablefpsChecker)if(o.initfpsChecker(),o.fpsStart){o.fpsIndex++;var p=new Date;p-o.fpsStart>1e3&&(o.player.infoPanel.fps(o.fpsIndex/(p-o.fpsStart)*1e3),o.fpsStart=new Date,o.fpsIndex=0)}else o.fpsStart=new Date,o.fpsIndex=0;else o.fpsStart=0,o.fpsIndex=0})}},{key:"initinfoChecker",value:function(){var o=this;this.infoChecker=setInterval(function(){o.enableinfoChecker&&o.player.infoPanel.update()},1e3)}},{key:"enable",value:function(o){this["enable".concat(o,"Checker")]=!0,o==="fps"&&this.initfpsChecker()}},{key:"disable",value:function(o){this["enable".concat(o,"Checker")]=!1}},{key:"destroy",value:function(){var o=this;this.types.map(function(p){return o["enable".concat(p,"Checker")]=!1,o["".concat(p,"Checker")]&&clearInterval(o["".concat(p,"Checker")]),p})}}])&&bc(d.prototype,y),Object.defineProperty(d,"prototype",{writable:!1}),i}();const vc=gc;function Dt(i){return Dt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},Dt(i)}function xc(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(Dt(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(Dt(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),Dt(p)==="symbol"?p:String(p)),o)}var p}const wc=function(){function i(o){var p=this;(function(u,A){if(!(u instanceof A))throw new TypeError("Cannot call a class as a function")})(this,i),this.container=o,this.container.addEventListener("animationend",function(){p.container.classList.remove("dplayer-bezel-transition")})}var d,y;return d=i,(y=[{key:"switch",value:function(o){this.container.innerHTML=o,this.container.classList.add("dplayer-bezel-transition")}}])&&xc(d.prototype,y),Object.defineProperty(d,"prototype",{writable:!1}),i}();function Mt(i){return Mt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},Mt(i)}function Ec(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(Mt(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(Mt(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),Mt(p)==="symbol"?p:String(p)),o)}var p}var Cc=function(){function i(o){(function(p,u){if(!(p instanceof u))throw new TypeError("Cannot call a class as a function")})(this,i),this.container=o.container,this.barWidth=o.barWidth,this.container.style.backgroundImage="url('".concat(o.url,"')"),this.events=o.events}var d,y;return d=i,(y=[{key:"resize",value:function(o,p,u){this.container.style.width="".concat(o,"px"),this.container.style.height="".concat(p,"px"),this.container.style.top="".concat(2-p,"px"),this.barWidth=u}},{key:"show",value:function(){this.container.style.display="block",this.events&&this.events.trigger("thumbnails_show")}},{key:"move",value:function(o){this.container.style.backgroundPosition="-".concat(160*(Math.ceil(o/this.barWidth*100)-1),"px 0"),this.container.style.left="".concat(Math.min(Math.max(o-this.container.offsetWidth/2,-10),this.barWidth-150),"px")}},{key:"hide",value:function(){this.container.style.display="none",this.events&&this.events.trigger("thumbnails_hide")}}])&&Ec(d.prototype,y),Object.defineProperty(d,"prototype",{writable:!1}),i}();const kc=Cc;function _t(i){return _t=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},_t(i)}function Sc(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(_t(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(_t(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),_t(p)==="symbol"?p:String(p)),o)}var p}var xn,Si=!0,Oa=!1,Bc=function(){function i(o){(function(p,u){if(!(p instanceof u))throw new TypeError("Cannot call a class as a function")})(this,i),this.player=o,this.autoHideTimer=0,P.isMobile||(this.setAutoHideHandler=this.setAutoHide.bind(this),this.player.container.addEventListener("mousemove",this.setAutoHideHandler),this.player.container.addEventListener("click",this.setAutoHideHandler),this.player.on("play",this.setAutoHideHandler),this.player.on("pause",this.setAutoHideHandler)),this.initPlayButton(),this.initThumbnails(),this.initPlayedBar(),this.initFullButton(),this.initQualityButton(),this.initScreenshotButton(),this.player.options.subtitle&&typeof this.player.options.subtitle.url=="string"&&this.initSubtitleButton(),this.initHighlights(),this.initAirplayButton(),this.initChromecastButton(),P.isMobile||this.initVolumeButton()}var d,y;return d=i,(y=[{key:"initPlayButton",value:function(){var o=this;this.player.template.playButton.addEventListener("click",function(){o.player.toggle()}),this.player.template.mobilePlayButton.addEventListener("click",function(){o.player.toggle()}),P.isMobile?(this.player.template.videoWrap.addEventListener("click",function(){o.toggle()}),this.player.template.controllerMask.addEventListener("click",function(){o.toggle()})):this.player.options.preventClickToggle||(this.player.template.videoWrap.addEventListener("click",function(){o.player.toggle()}),this.player.template.controllerMask.addEventListener("click",function(){o.player.toggle()}))}},{key:"initHighlights",value:function(){var o=this;this.player.on("durationchange",function(){if(o.player.video.duration!==1&&o.player.video.duration!==1/0&&o.player.options.highlight){var p=o.player.template.playedBarWrap.querySelectorAll(".dplayer-highlight");[].slice.call(p,0).forEach(function(v){o.player.template.playedBarWrap.removeChild(v)});for(var u=0;u<o.player.options.highlight.length;u++)if(o.player.options.highlight[u].text&&o.player.options.highlight[u].time){var A=document.createElement("div");A.classList.add("dplayer-highlight"),A.style.left=o.player.options.highlight[u].time/o.player.video.duration*100+"%",A.innerHTML='<span class="dplayer-highlight-text">'+o.player.options.highlight[u].text+"</span>",o.player.template.playedBarWrap.insertBefore(A,o.player.template.playedBarTime)}}})}},{key:"initThumbnails",value:function(){var o=this;this.player.options.video.thumbnails&&(this.thumbnails=new kc({container:this.player.template.barPreview,barWidth:this.player.template.barWrap.offsetWidth,url:this.player.options.video.thumbnails,events:this.player.events}),this.player.on("loadedmetadata",function(){o.thumbnails.resize(160,o.player.video.videoHeight/o.player.video.videoWidth*160,o.player.template.barWrap.offsetWidth)}))}},{key:"initPlayedBar",value:function(){var o=this,p=function(A){var v=((A.clientX||A.changedTouches[0].clientX)-P.getBoundingClientRectViewLeft(o.player.template.playedBarWrap))/o.player.template.playedBarWrap.clientWidth;v=Math.max(v,0),v=Math.min(v,1),o.player.bar.set("played",v,"width"),o.player.template.ptime.innerHTML=P.secondToTime(v*o.player.video.duration)},u=function A(v){document.removeEventListener(P.nameMap.dragEnd,A),document.removeEventListener(P.nameMap.dragMove,p);var x=((v.clientX||v.changedTouches[0].clientX)-P.getBoundingClientRectViewLeft(o.player.template.playedBarWrap))/o.player.template.playedBarWrap.clientWidth;x=Math.max(x,0),x=Math.min(x,1),o.player.bar.set("played",x,"width"),o.player.seek(o.player.bar.get("played")*o.player.video.duration),o.player.timer.enable("progress")};this.player.template.playedBarWrap.addEventListener(P.nameMap.dragStart,function(){o.player.timer.disable("progress"),document.addEventListener(P.nameMap.dragMove,p),document.addEventListener(P.nameMap.dragEnd,u)}),this.player.template.playedBarWrap.addEventListener(P.nameMap.dragMove,function(A){if(o.player.video.duration){var v=o.player.template.playedBarWrap.getBoundingClientRect().left,x=(A.clientX||A.changedTouches[0].clientX)-v;if(x<0||x>o.player.template.playedBarWrap.offsetWidth)return;var T=o.player.video.duration*(x/o.player.template.playedBarWrap.offsetWidth);P.isMobile&&o.thumbnails&&o.thumbnails.show(),o.thumbnails&&o.thumbnails.move(x),o.player.template.playedBarTime.style.left="".concat(x-(T>=3600?25:20),"px"),o.player.template.playedBarTime.innerText=P.secondToTime(T),o.player.template.playedBarTime.classList.remove("hidden")}}),this.player.template.playedBarWrap.addEventListener(P.nameMap.dragEnd,function(){P.isMobile&&o.thumbnails&&o.thumbnails.hide()}),P.isMobile||(this.player.template.playedBarWrap.addEventListener("mouseenter",function(){o.player.video.duration&&(o.thumbnails&&o.thumbnails.show(),o.player.template.playedBarTime.classList.remove("hidden"))}),this.player.template.playedBarWrap.addEventListener("mouseleave",function(){o.player.video.duration&&(o.thumbnails&&o.thumbnails.hide(),o.player.template.playedBarTime.classList.add("hidden"))}))}},{key:"initFullButton",value:function(){var o=this;this.player.template.browserFullButton.addEventListener("click",function(){o.player.fullScreen.toggle("browser")}),this.player.template.webFullButton.addEventListener("click",function(){o.player.fullScreen.toggle("web")})}},{key:"initVolumeButton",value:function(){var o=this,p=function(A){var v=A||window.event,x=((v.clientX||v.changedTouches[0].clientX)-P.getBoundingClientRectViewLeft(o.player.template.volumeBarWrap)-5.5)/35;o.player.volume(x)},u=function A(){document.removeEventListener(P.nameMap.dragEnd,A),document.removeEventListener(P.nameMap.dragMove,p),o.player.template.volumeButton.classList.remove("dplayer-volume-active")};this.player.template.volumeBarWrapWrap.addEventListener("click",function(A){var v=A||window.event,x=((v.clientX||v.changedTouches[0].clientX)-P.getBoundingClientRectViewLeft(o.player.template.volumeBarWrap)-5.5)/35;o.player.volume(x)}),this.player.template.volumeBarWrapWrap.addEventListener(P.nameMap.dragStart,function(){document.addEventListener(P.nameMap.dragMove,p),document.addEventListener(P.nameMap.dragEnd,u),o.player.template.volumeButton.classList.add("dplayer-volume-active")}),this.player.template.volumeButtonIcon.addEventListener("click",function(){o.player.video.muted?(o.player.video.muted=!1,o.player.switchVolumeIcon(),o.player.bar.set("volume",o.player.volume(),"width")):(o.player.video.muted=!0,o.player.template.volumeIcon.innerHTML=He.volumeOff,o.player.bar.set("volume",0,"width"))})}},{key:"initQualityButton",value:function(){var o=this;this.player.options.video.quality&&this.player.template.qualityList.addEventListener("click",function(p){p.target.classList.contains("dplayer-quality-item")&&o.player.switchQuality(p.target.dataset.index)})}},{key:"initScreenshotButton",value:function(){var o=this;this.player.options.screenshot&&this.player.template.camareButton.addEventListener("click",function(){var p,u=document.createElement("canvas");u.width=o.player.video.videoWidth,u.height=o.player.video.videoHeight,u.getContext("2d").drawImage(o.player.video,0,0,u.width,u.height),u.toBlob(function(A){p=URL.createObjectURL(A);var v=document.createElement("a");v.href=p,v.download="DPlayer.png",v.style.display="none",document.body.appendChild(v),v.click(),document.body.removeChild(v),URL.revokeObjectURL(p),o.player.events.trigger("screenshot",p)})})}},{key:"initAirplayButton",value:function(){this.player.options.airplay&&(window.WebKitPlaybackTargetAvailabilityEvent?this.player.video.addEventListener("webkitplaybacktargetavailabilitychanged",(function(o){o.availability==="available"?this.template.airplayButton.disable=!1:this.template.airplayButton.disable=!0,this.template.airplayButton.addEventListener("click",(function(){this.video.webkitShowPlaybackTargetPicker()}).bind(this))}).bind(this.player)):this.player.template.airplayButton.style.display="none")}},{key:"initChromecast",value:function(){var o=window.document.createElement("script");o.setAttribute("type","text/javascript"),o.setAttribute("src","https://www.gstatic.com/cv/js/sender/v1/cast_sender.js?loadCastFramework=1"),window.document.body.appendChild(o),window.__onGCastApiAvailable=function(p){if(p){var u=new(xn=window.chrome.cast).SessionRequest(xn.media.DEFAULT_MEDIA_RECEIVER_APP_ID),A=new xn.ApiConfig(u,function(){},function(v){v===xn.ReceiverAvailability.AVAILABLE&&console.log("chromecast: ",v)});xn.initialize(A,function(){})}}}},{key:"initChromecastButton",value:function(){var o=this;if(this.player.options.chromecast){Si&&(Si=!1,this.initChromecast());var p=function(A,v){o.currentMedia=v},u=function(A){console.error("Error launching media",A)};this.player.template.chromecastButton.addEventListener("click",function(){Oa?(Oa=!1,o.currentMedia.stop(),o.session.stop(),o.initChromecast()):(Oa=!0,xn.requestSession(function(A){var v,x,T;o.session=A,v=o.player.options.video.url,x=new xn.media.MediaInfo(v),T=new xn.media.LoadRequest(x),o.session?o.session.loadMedia(T,p.bind(o,"loadMedia"),u).play():window.open(v)},function(A){A.code==="cancel"?o.session=void 0:console.error("Error selecting a cast device",A)}))})}}},{key:"initSubtitleButton",value:function(){var o=this;this.player.events.on("subtitle_show",function(){o.player.template.subtitleButton.dataset.balloon=o.player.tran("hide-subs"),o.player.template.subtitleButtonInner.style.opacity="",o.player.user.set("subtitle",1)}),this.player.events.on("subtitle_hide",function(){o.player.template.subtitleButton.dataset.balloon=o.player.tran("show-subs"),o.player.template.subtitleButtonInner.style.opacity="0.4",o.player.user.set("subtitle",0)}),this.player.template.subtitleButton.addEventListener("click",function(){o.player.subtitle.toggle()})}},{key:"setAutoHide",value:function(){var o=this;this.show(),clearTimeout(this.autoHideTimer),this.autoHideTimer=setTimeout(function(){!o.player.video.played.length||o.player.paused||o.disableAutoHide||o.hide()},3e3)}},{key:"show",value:function(){this.player.container.classList.remove("dplayer-hide-controller")}},{key:"hide",value:function(){this.player.container.classList.add("dplayer-hide-controller"),this.player.setting.hide(),this.player.comment&&this.player.comment.hide()}},{key:"isShow",value:function(){return!this.player.container.classList.contains("dplayer-hide-controller")}},{key:"toggle",value:function(){this.isShow()?this.hide():this.show()}},{key:"destroy",value:function(){P.isMobile||(this.player.container.removeEventListener("mousemove",this.setAutoHideHandler),this.player.container.removeEventListener("click",this.setAutoHideHandler)),clearTimeout(this.autoHideTimer)}}])&&Sc(d.prototype,y),Object.defineProperty(d,"prototype",{writable:!1}),i}();const Oc=Bc;function qt(i){return qt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},qt(i)}function Tc(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(qt(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(qt(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),qt(p)==="symbol"?p:String(p)),o)}var p}var Ic=function(){function i(o){var p=this;(function(T,R){if(!(T instanceof R))throw new TypeError("Cannot call a class as a function")})(this,i),this.player=o,this.player.template.mask.addEventListener("click",function(){p.hide()}),this.player.template.settingButton.addEventListener("click",function(){p.show()}),this.loop=this.player.options.loop,this.player.template.loopToggle.checked=this.loop,this.player.template.loop.addEventListener("click",function(){p.player.template.loopToggle.checked=!p.player.template.loopToggle.checked,p.player.template.loopToggle.checked?p.loop=!0:p.loop=!1,p.hide()}),this.showDanmaku=this.player.user.get("danmaku"),this.showDanmaku||this.player.danmaku&&this.player.danmaku.hide(),this.player.template.showDanmakuToggle.checked=this.showDanmaku,this.player.template.showDanmaku.addEventListener("click",function(){p.player.template.showDanmakuToggle.checked=!p.player.template.showDanmakuToggle.checked,p.player.template.showDanmakuToggle.checked?(p.showDanmaku=!0,p.player.danmaku.show()):(p.showDanmaku=!1,p.player.danmaku.hide()),p.player.user.set("danmaku",p.showDanmaku?1:0),p.hide()}),this.unlimitDanmaku=this.player.user.get("unlimited"),this.player.template.unlimitDanmakuToggle.checked=this.unlimitDanmaku,this.player.template.unlimitDanmaku.addEventListener("click",function(){p.player.template.unlimitDanmakuToggle.checked=!p.player.template.unlimitDanmakuToggle.checked,p.player.template.unlimitDanmakuToggle.checked?(p.unlimitDanmaku=!0,p.player.danmaku.unlimit(!0)):(p.unlimitDanmaku=!1,p.player.danmaku.unlimit(!1)),p.player.user.set("unlimited",p.unlimitDanmaku?1:0),p.hide()}),this.player.template.speed.addEventListener("click",function(){p.player.template.settingBox.classList.add("dplayer-setting-box-narrow"),p.player.template.settingBox.classList.add("dplayer-setting-box-speed")});for(var u=function(T){p.player.template.speedItem[T].addEventListener("click",function(){p.player.speed(p.player.template.speedItem[T].dataset.speed),p.hide()})},A=0;A<this.player.template.speedItem.length;A++)u(A);if(this.player.danmaku){this.player.on("danmaku_opacity",function(T){p.player.bar.set("danmaku",T,"width"),p.player.user.set("opacity",T)}),this.player.danmaku.opacity(this.player.user.get("opacity"));var v=function(T){var R=T||window.event,$=((R.clientX||R.changedTouches[0].clientX)-P.getBoundingClientRectViewLeft(p.player.template.danmakuOpacityBarWrap))/130;$=Math.max($,0),$=Math.min($,1),p.player.danmaku.opacity($)},x=function T(){document.removeEventListener(P.nameMap.dragEnd,T),document.removeEventListener(P.nameMap.dragMove,v),p.player.template.danmakuOpacityBox.classList.remove("dplayer-setting-danmaku-active")};this.player.template.danmakuOpacityBarWrapWrap.addEventListener("click",function(T){var R=T||window.event,$=((R.clientX||R.changedTouches[0].clientX)-P.getBoundingClientRectViewLeft(p.player.template.danmakuOpacityBarWrap))/130;$=Math.max($,0),$=Math.min($,1),p.player.danmaku.opacity($)}),this.player.template.danmakuOpacityBarWrapWrap.addEventListener(P.nameMap.dragStart,function(){document.addEventListener(P.nameMap.dragMove,v),document.addEventListener(P.nameMap.dragEnd,x),p.player.template.danmakuOpacityBox.classList.add("dplayer-setting-danmaku-active")})}}var d,y;return d=i,(y=[{key:"hide",value:function(){var o=this;this.player.template.settingBox.classList.remove("dplayer-setting-box-open"),this.player.template.mask.classList.remove("dplayer-mask-show"),setTimeout(function(){o.player.template.settingBox.classList.remove("dplayer-setting-box-narrow"),o.player.template.settingBox.classList.remove("dplayer-setting-box-speed")},300),this.player.controller.disableAutoHide=!1}},{key:"show",value:function(){this.player.template.settingBox.classList.add("dplayer-setting-box-open"),this.player.template.mask.classList.add("dplayer-mask-show"),this.player.controller.disableAutoHide=!0}}])&&Tc(d.prototype,y),Object.defineProperty(d,"prototype",{writable:!1}),i}();const Lc=Ic;function Ft(i){return Ft=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},Ft(i)}function Rc(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(Ft(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(Ft(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),Ft(p)==="symbol"?p:String(p)),o)}var p}var Pc=function(){function i(o){var p=this;(function(u,A){if(!(u instanceof A))throw new TypeError("Cannot call a class as a function")})(this,i),this.player=o,this.player.template.mask.addEventListener("click",function(){p.hide()}),this.player.template.commentButton.addEventListener("click",function(){p.show()}),this.player.template.commentSettingButton.addEventListener("click",function(){p.toggleSetting()}),this.player.template.commentColorSettingBox.addEventListener("click",function(){if(p.player.template.commentColorSettingBox.querySelector("input:checked+span")){var u=p.player.template.commentColorSettingBox.querySelector("input:checked").value;p.player.template.commentSettingFill.style.fill=u,p.player.template.commentInput.style.color=u,p.player.template.commentSendFill.style.fill=u}}),this.player.template.commentInput.addEventListener("click",function(){p.hideSetting()}),this.player.template.commentInput.addEventListener("keydown",function(u){(u||window.event).keyCode===13&&p.send()}),this.player.template.commentSendButton.addEventListener("click",function(){p.send()})}var d,y;return d=i,(y=[{key:"show",value:function(){this.player.controller.disableAutoHide=!0,this.player.template.controller.classList.add("dplayer-controller-comment"),this.player.template.mask.classList.add("dplayer-mask-show"),this.player.container.classList.add("dplayer-show-controller"),this.player.template.commentInput.focus()}},{key:"hide",value:function(){this.player.template.controller.classList.remove("dplayer-controller-comment"),this.player.template.mask.classList.remove("dplayer-mask-show"),this.player.container.classList.remove("dplayer-show-controller"),this.player.controller.disableAutoHide=!1,this.hideSetting()}},{key:"showSetting",value:function(){this.player.template.commentSettingBox.classList.add("dplayer-comment-setting-open")}},{key:"hideSetting",value:function(){this.player.template.commentSettingBox.classList.remove("dplayer-comment-setting-open")}},{key:"toggleSetting",value:function(){this.player.template.commentSettingBox.classList.contains("dplayer-comment-setting-open")?this.hideSetting():this.showSetting()}},{key:"send",value:function(){var o=this;this.player.template.commentInput.blur(),this.player.template.commentInput.value.replace(/^\s+|\s+$/g,"")?this.player.danmaku.send({text:this.player.template.commentInput.value,color:P.color2Number(this.player.container.querySelector(".dplayer-comment-setting-color input:checked").value),type:parseInt(this.player.container.querySelector(".dplayer-comment-setting-type input:checked").value)},function(){o.player.template.commentInput.value="",o.hide()}):this.player.notice(this.player.tran("please-input-danmaku"))}}])&&Rc(d.prototype,y),Object.defineProperty(d,"prototype",{writable:!1}),i}();const Dc=Pc;function jt(i){return jt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},jt(i)}function Mc(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(jt(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(jt(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),jt(p)==="symbol"?p:String(p)),o)}var p}var _c=function(){function i(o){(function(p,u){if(!(p instanceof u))throw new TypeError("Cannot call a class as a function")})(this,i),this.player=o,this.doHotKeyHandler=this.doHotKey.bind(this),this.cancelFullScreenHandler=this.cancelFullScreen.bind(this),this.player.options.hotkey&&document.addEventListener("keydown",this.doHotKeyHandler),document.addEventListener("keydown",this.cancelFullScreenHandler)}var d,y;return d=i,(y=[{key:"doHotKey",value:function(o){if(this.player.focus){var p=document.activeElement.tagName.toUpperCase(),u=document.activeElement.getAttribute("contenteditable");if(p!=="INPUT"&&p!=="TEXTAREA"&&u!==""&&u!=="true"){var A,v=o||window.event;switch(v.keyCode){case 32:v.preventDefault(),this.player.toggle();break;case 37:if(v.preventDefault(),this.player.options.live)break;this.player.seek(this.player.video.currentTime-5),this.player.controller.setAutoHide();break;case 39:if(v.preventDefault(),this.player.options.live)break;this.player.seek(this.player.video.currentTime+5),this.player.controller.setAutoHide();break;case 38:v.preventDefault(),A=this.player.volume()+.1,this.player.volume(A);break;case 40:v.preventDefault(),A=this.player.volume()-.1,this.player.volume(A)}}}}},{key:"cancelFullScreen",value:function(o){(o||window.event).keyCode===27&&this.player.fullScreen.isFullScreen("web")&&this.player.fullScreen.cancel("web")}},{key:"destroy",value:function(){this.player.options.hotkey&&document.removeEventListener("keydown",this.doHotKeyHandler),document.removeEventListener("keydown",this.cancelFullScreenHandler)}}])&&Mc(d.prototype,y),Object.defineProperty(d,"prototype",{writable:!1}),i}();const qc=_c;function zt(i){return zt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},zt(i)}function Fc(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(zt(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(zt(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),zt(p)==="symbol"?p:String(p)),o)}var p}var jc=function(){function i(o){var p=this;(function(u,A){if(!(u instanceof A))throw new TypeError("Cannot call a class as a function")})(this,i),this.player=o,this.shown=!1,Array.prototype.slice.call(this.player.template.menuItem).forEach(function(u,A){p.player.options.contextmenu[A].click&&u.addEventListener("click",function(){p.player.options.contextmenu[A].click(p.player),p.hide()})}),this.contextmenuHandler=function(u){if(p.shown)p.hide();else{var A=u||window.event;A.preventDefault();var v=p.player.container.getBoundingClientRect();p.show(A.clientX-v.left,A.clientY-v.top),p.player.template.mask.addEventListener("click",function(){p.hide()})}},this.player.container.addEventListener("contextmenu",this.contextmenuHandler)}var d,y;return d=i,(y=[{key:"show",value:function(o,p){this.player.template.menu.classList.add("dplayer-menu-show");var u=this.player.container.getBoundingClientRect();o+this.player.template.menu.offsetWidth>=u.width?(this.player.template.menu.style.right=u.width-o+"px",this.player.template.menu.style.left="initial"):(this.player.template.menu.style.left=o+"px",this.player.template.menu.style.right="initial"),p+this.player.template.menu.offsetHeight>=u.height?(this.player.template.menu.style.bottom=u.height-p+"px",this.player.template.menu.style.top="initial"):(this.player.template.menu.style.top=p+"px",this.player.template.menu.style.bottom="initial"),this.player.template.mask.classList.add("dplayer-mask-show"),this.shown=!0,this.player.events.trigger("contextmenu_show")}},{key:"hide",value:function(){this.player.template.mask.classList.remove("dplayer-mask-show"),this.player.template.menu.classList.remove("dplayer-menu-show"),this.shown=!1,this.player.events.trigger("contextmenu_hide")}},{key:"destroy",value:function(){this.player.container.removeEventListener("contextmenu",this.contextmenuHandler)}}])&&Fc(d.prototype,y),Object.defineProperty(d,"prototype",{writable:!1}),i}();const zc=jc;function Nt(i){return Nt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},Nt(i)}function Nc(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,(p=function(u,A){if(Nt(u)!=="object"||u===null)return u;var v=u[Symbol.toPrimitive];if(v!==void 0){var x=v.call(u,"string");if(Nt(x)!=="object")return x;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(u)}(o.key),Nt(p)==="symbol"?p:String(p)),o)}var p}var $c=function(){function i(o){var p=this;(function(u,A){if(!(u instanceof A))throw new TypeError("Cannot call a class as a function")})(this,i),this.container=o.template.infoPanel,this.template=o.template,this.video=o.video,this.player=o,this.template.infoPanelClose.addEventListener("click",function(){p.hide()})}var d,y;return d=i,(y=[{key:"show",value:function(){this.beginTime=Date.now(),this.update(),this.player.timer.enable("info"),this.player.timer.enable("fps"),this.container.classList.remove("dplayer-info-panel-hide")}},{key:"hide",value:function(){this.player.timer.disable("info"),this.player.timer.disable("fps"),this.container.classList.add("dplayer-info-panel-hide")}},{key:"triggle",value:function(){this.container.classList.contains("dplayer-info-panel-hide")?this.show():this.hide()}},{key:"update",value:function(){this.template.infoVersion.innerHTML="v".concat("1.27.1"," ").concat("v1.27.0-12-g4f61091"),this.template.infoType.innerHTML=this.player.type,this.template.infoUrl.innerHTML=this.player.options.video.url,this.template.infoResolution.innerHTML="".concat(this.player.video.videoWidth," x ").concat(this.player.video.videoHeight),this.template.infoDuration.innerHTML=this.player.video.duration,this.player.options.danmaku&&(this.template.infoDanmakuId.innerHTML=this.player.options.danmaku.id,this.template.infoDanmakuApi.innerHTML=this.player.options.danmaku.api,this.template.infoDanmakuAmount.innerHTML=this.player.danmaku.dan.length)}},{key:"fps",value:function(o){this.template.infoFPS.innerHTML="".concat(o.toFixed(1))}}])&&Nc(d.prototype,y),Object.defineProperty(d,"prototype",{writable:!1}),i}();const Uc=$c;var Hc=a(568),Yc=a.n(Hc);function $t(i){return $t=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(d){return typeof d}:function(d){return d&&typeof Symbol=="function"&&d.constructor===Symbol&&d!==Symbol.prototype?"symbol":typeof d},$t(i)}function Bi(i,d){var y=Object.keys(i);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(i);d&&(o=o.filter(function(p){return Object.getOwnPropertyDescriptor(i,p).enumerable})),y.push.apply(y,o)}return y}function Wc(i,d,y){return(d=Ti(d))in i?Object.defineProperty(i,d,{value:y,enumerable:!0,configurable:!0,writable:!0}):i[d]=y,i}function Oi(i,d){for(var y=0;y<d.length;y++){var o=d[y];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(i,Ti(o.key),o)}}function Ti(i){var d=function(y,o){if($t(y)!=="object"||y===null)return y;var p=y[Symbol.toPrimitive];if(p!==void 0){var u=p.call(y,"string");if($t(u)!=="object")return u;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(y)}(i);return $t(d)==="symbol"?d:String(d)}var Ii=0,Zn=[],Kc=function(){function i(p){var u=this;(function(A,v){if(!(A instanceof v))throw new TypeError("Cannot call a class as a function")})(this,i),this.options=function(A){var v={container:A.element||document.getElementsByClassName("dplayer")[0],live:!1,autoplay:!1,theme:"#b7daff",loop:!1,lang:(navigator.language||navigator.browserLanguage).toLowerCase(),screenshot:!1,airplay:!0,chromecast:!1,hotkey:!0,preload:"metadata",volume:.7,playbackSpeed:[.5,.75,1,1.25,1.5,2],apiBackend:cp,video:{},contextmenu:[],mutex:!0,pluginOptions:{hls:{},flv:{},dash:{},webtorrent:{}},preventClickToggle:!1};for(var x in v)v.hasOwnProperty(x)&&!A.hasOwnProperty(x)&&(A[x]=v[x]);return A.video&&!A.video.type&&(A.video.type="auto"),Sa(A.danmaku)==="object"&&A.danmaku&&!A.danmaku.user&&(A.danmaku.user="DIYgod"),A.subtitle&&(!A.subtitle.type&&(A.subtitle.type="webvtt"),!A.subtitle.fontSize&&(A.subtitle.fontSize="20px"),!A.subtitle.bottom&&(A.subtitle.bottom="40px"),!A.subtitle.color&&(A.subtitle.color="#fff")),A.video.quality&&(A.video.url=A.video.quality[A.video.defaultQuality].url),A.lang&&(A.lang=A.lang.toLowerCase()),A.contextmenu=A.contextmenu.concat([{key:"video-info",click:function(T){T.infoPanel.triggle()}},{key:"about-author",link:"https://diygod.me"},{text:"DPlayer v".concat("1.27.1"),link:"https://github.com/MoePlayer/DPlayer"}]),A}(function(A){for(var v=1;v<arguments.length;v++){var x=arguments[v]!=null?arguments[v]:{};v%2?Bi(Object(x),!0).forEach(function(T){Wc(A,T,x[T])}):Object.getOwnPropertyDescriptors?Object.defineProperties(A,Object.getOwnPropertyDescriptors(x)):Bi(Object(x)).forEach(function(T){Object.defineProperty(A,T,Object.getOwnPropertyDescriptor(x,T))})}return A}({preload:p.video.type==="webtorrent"?"none":"metadata"},p)),this.options.video.quality&&(this.qualityIndex=this.options.video.defaultQuality,this.quality=this.options.video.quality[this.options.video.defaultQuality]),this.tran=new up(this.options.lang).tran,this.events=new tc,this.user=new sc(this),this.container=this.options.container,this.noticeList={},this.container.classList.add("dplayer"),this.options.danmaku||this.container.classList.add("dplayer-no-danmaku"),this.options.live?this.container.classList.add("dplayer-live"):this.container.classList.remove("dplayer-live"),P.isMobile&&this.container.classList.add("dplayer-mobile"),this.arrow=this.container.offsetWidth<=500,this.arrow&&this.container.classList.add("dplayer-arrow"),this.options.subtitle&&Array.isArray(this.options.subtitle.url)&&(this.options.subtitle.url.push({subtitle:"",lang:"off"}),this.options.subtitle.defaultSubtitle&&(typeof this.options.subtitle.defaultSubtitle=="string"?this.options.subtitle.index=this.options.subtitle.url.findIndex(function(A){return A.lang===u.options.subtitle.defaultSubtitle||A.name===u.options.subtitle.defaultSubtitle}):typeof this.options.subtitle.defaultSubtitle=="number"&&(this.options.subtitle.index=this.options.subtitle.defaultSubtitle)),(this.options.subtitle.index===-1||!this.options.subtitle.index||this.options.subtitle.index>this.options.subtitle.url.length-1)&&(this.options.subtitle.index=this.options.subtitle.url.findIndex(function(A){return A.lang===u.options.lang})),this.options.subtitle.index===-1&&(this.options.subtitle.index=this.options.subtitle.url.length-1)),this.template=new ki({container:this.container,options:this.options,index:Ii,tran:this.tran}),this.video=this.template.video,this.bar=new mc(this.template),this.bezel=new wc(this.template.bezel),this.fullScreen=new oc(this),this.controller=new Oc(this),this.options.danmaku&&(this.danmaku=new ec({player:this,container:this.template.danmaku,opacity:this.user.get("opacity"),callback:function(){setTimeout(function(){u.template.danmakuLoading.style.display="none",u.options.autoplay&&u.play()},0)},error:function(A){u.notice(A)},apiBackend:this.options.apiBackend,borderColor:this.options.theme,height:this.arrow?24:30,time:function(){return u.video.currentTime},unlimited:this.user.get("unlimited"),api:{id:this.options.danmaku.id,address:this.options.danmaku.api,token:this.options.danmaku.token,maximum:this.options.danmaku.maximum,addition:this.options.danmaku.addition,user:this.options.danmaku.user,speedRate:this.options.danmaku.speedRate},events:this.events,tran:function(A){return u.tran(A)}}),this.comment=new Dc(this)),this.setting=new Lc(this),this.plugins={},this.docClickFun=function(){u.focus=!1},this.containerClickFun=function(){u.focus=!0},document.addEventListener("click",this.docClickFun,!0),this.container.addEventListener("click",this.containerClickFun,!0),this.paused=!0,this.timer=new vc(this),this.hotkey=new qc(this),this.contextmenu=new zc(this),this.initVideo(this.video,this.quality&&this.quality.type||this.options.video.type),this.infoPanel=new Uc(this),!this.danmaku&&this.options.autoplay&&this.play(),Ii++,Zn.push(this)}var d,y,o;return d=i,y=[{key:"seek",value:function(p){p=Math.max(p,0),this.video.duration&&(p=Math.min(p,this.video.duration)),this.video.currentTime<p?this.notice("".concat(this.tran("ff").replace("%s",(p-this.video.currentTime).toFixed(0)))):this.video.currentTime>p&&this.notice("".concat(this.tran("rew").replace("%s",(this.video.currentTime-p).toFixed(0)))),this.video.currentTime=p,this.danmaku&&this.danmaku.seek(),this.bar.set("played",p/this.video.duration,"width"),this.template.ptime.innerHTML=P.secondToTime(p)}},{key:"play",value:function(p){var u=this;if(this.paused=!1,this.video.paused&&!P.isMobile&&this.bezel.switch(He.play),this.template.playButton.innerHTML=He.pause,this.template.mobilePlayButton.innerHTML=He.pause,p||N.resolve(this.video.play()).catch(function(){u.pause()}).then(function(){}),this.timer.enable("loading"),this.container.classList.remove("dplayer-paused"),this.container.classList.add("dplayer-playing"),this.danmaku&&this.danmaku.play(),this.options.mutex)for(var A=0;A<Zn.length;A++)this!==Zn[A]&&Zn[A].pause()}},{key:"pause",value:function(p){this.paused=!0,this.container.classList.remove("dplayer-loading"),this.video.paused||P.isMobile||this.bezel.switch(He.pause),this.template.playButton.innerHTML=He.play,this.template.mobilePlayButton.innerHTML=He.play,p||this.video.pause(),this.timer.disable("loading"),this.container.classList.remove("dplayer-playing"),this.container.classList.add("dplayer-paused"),this.danmaku&&this.danmaku.pause()}},{key:"switchVolumeIcon",value:function(){this.volume()>=.95?this.template.volumeIcon.innerHTML=He.volumeUp:this.volume()>0?this.template.volumeIcon.innerHTML=He.volumeDown:this.template.volumeIcon.innerHTML=He.volumeOff}},{key:"volume",value:function(p,u,A){if(p=parseFloat(p),!isNaN(p)){p=Math.max(p,0),p=Math.min(p,1),this.bar.set("volume",p,"width");var v="".concat((100*p).toFixed(0),"%");this.template.volumeBarWrapWrap.dataset.balloon=v,u||this.user.set("volume",p),A||this.notice("".concat(this.tran("volume")," ").concat((100*p).toFixed(0),"%"),void 0,void 0,"volume"),this.video.volume=p,this.video.muted&&(this.video.muted=!1),this.switchVolumeIcon()}return this.video.volume}},{key:"toggle",value:function(){this.video.paused?this.play():this.pause()}},{key:"on",value:function(p,u){this.events.on(p,u)}},{key:"switchVideo",value:function(p,u){this.pause(),this.video.poster=p.pic?p.pic:"",this.video.src=p.url,this.initMSE(this.video,p.type||"auto"),u&&(this.template.danmakuLoading.style.display="block",this.bar.set("played",0,"width"),this.bar.set("loaded",0,"width"),this.template.ptime.innerHTML="00:00",this.template.danmaku.innerHTML="",this.danmaku&&this.danmaku.reload({id:u.id,address:u.api,token:u.token,maximum:u.maximum,addition:u.addition,user:u.user}))}},{key:"initMSE",value:function(p,u){var A=this;if(this.type=u,this.options.video.customType&&this.options.video.customType[u])Object.prototype.toString.call(this.options.video.customType[u])==="[object Function]"?this.options.video.customType[u](this.video,this):console.error("Illegal customType: ".concat(u));else switch(this.type==="auto"&&(/m3u8(#|\?|$)/i.exec(p.src)?this.type="hls":/.flv(#|\?|$)/i.exec(p.src)?this.type="flv":/.mpd(#|\?|$)/i.exec(p.src)?this.type="dash":this.type="normal"),this.type==="hls"&&(p.canPlayType("application/x-mpegURL")||p.canPlayType("application/vnd.apple.mpegURL"))&&(this.type="normal"),this.type){case"hls":if(window.Hls)if(window.Hls.isSupported()){var v=this.options.pluginOptions.hls,x=new window.Hls(v);this.plugins.hls=x,x.loadSource(p.src),x.attachMedia(p),this.events.on("destroy",function(){x.destroy(),delete A.plugins.hls})}else this.notice("Error: Hls is not supported.");else this.notice("Error: Can't find Hls.");break;case"flv":if(window.flvjs)if(window.flvjs.isSupported()){var T=window.flvjs.createPlayer(Object.assign(this.options.pluginOptions.flv.mediaDataSource||{},{type:"flv",url:p.src}),this.options.pluginOptions.flv.config);this.plugins.flvjs=T,T.attachMediaElement(p),T.load(),this.events.on("destroy",function(){T.unload(),T.detachMediaElement(),T.destroy(),delete A.plugins.flvjs})}else this.notice("Error: flvjs is not supported.");else this.notice("Error: Can't find flvjs.");break;case"dash":if(window.dashjs){var R=window.dashjs.MediaPlayer().create().initialize(p,p.src,!1),$=this.options.pluginOptions.dash;R.updateSettings($),this.plugins.dash=R,this.events.on("destroy",function(){window.dashjs.MediaPlayer().reset(),delete A.plugins.dash})}else this.notice("Error: Can't find dashjs.");break;case"webtorrent":if(window.WebTorrent)if(window.WebTorrent.WEBRTC_SUPPORT){this.container.classList.add("dplayer-loading");var W=this.options.pluginOptions.webtorrent,V=new window.WebTorrent(W);this.plugins.webtorrent=V;var K=p.src;p.src="",p.preload="metadata",p.addEventListener("durationchange",function(){return A.container.classList.remove("dplayer-loading")},{once:!0}),V.add(K,function(U){U.files.find(function(X){return X.name.endsWith(".mp4")}).renderTo(A.video,{autoplay:A.options.autoplay,controls:!1})}),this.events.on("destroy",function(){V.remove(K),V.destroy(),delete A.plugins.webtorrent})}else this.notice("Error: Webtorrent is not supported.");else this.notice("Error: Can't find Webtorrent.")}}},{key:"initVideo",value:function(p,u){var A=this;this.initMSE(p,u),this.on("durationchange",function(){p.duration!==1&&p.duration!==1/0&&(A.template.dtime.innerHTML=P.secondToTime(p.duration))}),this.on("progress",function(){var T=p.buffered.length?p.buffered.end(p.buffered.length-1)/p.duration:0;A.bar.set("loaded",T,"width")}),this.on("error",function(){A.video.error&&A.tran&&A.notice&&A.type!=="webtorrent"&&A.notice(A.tran("video-failed"))}),this.on("ended",function(){A.bar.set("played",1,"width"),A.setting.loop?(A.seek(0),A.play()):A.pause(),A.danmaku&&(A.danmaku.danIndex=0)}),this.on("play",function(){A.paused&&A.play(!0)}),this.on("pause",function(){A.paused||A.pause(!0)}),this.on("timeupdate",function(){A.bar.set("played",A.video.currentTime/A.video.duration,"width");var T=P.secondToTime(A.video.currentTime);A.template.ptime.innerHTML!==T&&(A.template.ptime.innerHTML=T)});for(var v=function(T){p.addEventListener(A.events.videoEvents[T],function(R){A.events.trigger(A.events.videoEvents[T],R)})},x=0;x<this.events.videoEvents.length;x++)v(x);this.volume(this.user.get("volume"),!0,!0),this.options.subtitle&&(this.subtitle=new cc(this.template.subtitle,this.video,this.options.subtitle,this.events),Array.isArray(this.options.subtitle.url)&&(this.subtitles=new yc(this)),this.user.get("subtitle")||this.subtitle.hide())}},{key:"switchQuality",value:function(p){var u=this;if(p=typeof p=="string"?parseInt(p):p,this.qualityIndex!==p&&!this.switchingQuality){this.prevIndex=this.qualityIndex,this.qualityIndex=p,this.switchingQuality=!0,this.quality=this.options.video.quality[p],this.template.qualityButton.innerHTML=this.quality.name;var A=this.video.paused;this.video.pause();var v=Yc()({current:!1,pic:null,screenshot:this.options.screenshot,preload:"auto",url:this.quality.url,subtitle:this.options.subtitle}),x=new DOMParser().parseFromString(v,"text/html").body.firstChild;this.template.videoWrap.insertBefore(x,this.template.videoWrap.getElementsByTagName("div")[0]),this.prevVideo=this.video,this.video=x,this.initVideo(this.video,this.quality.type||this.options.video.type),this.seek(this.prevVideo.currentTime),this.notice("".concat(this.tran("switching-quality").replace("%q",this.quality.name)),-1,void 0,"switch-quality"),this.events.trigger("quality_start",this.quality),this.on("canplay",function(){if(u.prevVideo){if(u.video.currentTime!==u.prevVideo.currentTime)return void u.seek(u.prevVideo.currentTime);u.template.videoWrap.removeChild(u.prevVideo),u.video.classList.add("dplayer-video-current"),A||u.video.play(),u.prevVideo=null,u.notice("".concat(u.tran("switched-quality").replace("%q",u.quality.name)),void 0,void 0,"switch-quality"),u.switchingQuality=!1,u.events.trigger("quality_end")}}),this.on("error",function(){u.video.error&&u.prevVideo&&(u.template.videoWrap.removeChild(u.video),u.video=u.prevVideo,A||u.video.play(),u.qualityIndex=u.prevIndex,u.quality=u.options.video.quality[u.qualityIndex],u.noticeTime=setTimeout(function(){u.template.notice.style.opacity=0,u.events.trigger("notice_hide")},3e3),u.prevVideo=null,u.switchingQuality=!1)})}}},{key:"notice",value:function(p){var u,A,v,x=arguments.length>1&&arguments[1]!==void 0?arguments[1]:2e3,T=arguments.length>2&&arguments[2]!==void 0?arguments[2]:.8,R=arguments.length>3?arguments[3]:void 0;if(R&&((u=document.getElementById("dplayer-notice-".concat(R)))&&(u.innerHTML=p),this.noticeList[R]&&(clearTimeout(this.noticeList[R]),this.noticeList[R]=null)),!u){var $=ki.NewNotice(p,T,R);this.template.noticeList.appendChild($),u=$}this.events.trigger("notice_show",u),x>0&&(this.noticeList[R]=setTimeout((A=u,v=this,function(){A.addEventListener("animationend",function(){v.template.noticeList.removeChild(A)}),A.classList.add("remove-notice"),v.events.trigger("notice_hide"),v.noticeList[R]=null}),x))}},{key:"resize",value:function(){this.danmaku&&this.danmaku.resize(),this.controller.thumbnails&&this.controller.thumbnails.resize(160,this.video.videoHeight/this.video.videoWidth*160,this.template.barWrap.offsetWidth),this.events.trigger("resize")}},{key:"speed",value:function(p){this.video.playbackRate=p}},{key:"destroy",value:function(){Zn.splice(Zn.indexOf(this),1),this.pause(),document.removeEventListener("click",this.docClickFun,!0),this.container.removeEventListener("click",this.containerClickFun,!0),this.fullScreen.destroy(),this.hotkey.destroy(),this.contextmenu.destroy(),this.controller.destroy(),this.timer.destroy(),this.video.src="",this.container.innerHTML="",this.events.trigger("destroy")}}],o=[{key:"version",get:function(){return"1.27.1"}}],y&&Oi(d.prototype,y),o&&Oi(d,o),Object.defineProperty(d,"prototype",{writable:!1}),i}();const Qc=Kc;console.log(`
`.concat(" %c DPlayer v","1.27.1"," ").concat("v1.27.0-12-g4f61091"," %c https://dplayer.diygod.dev ",`
`,`
`),"color: #fadfa3; background: #030307; padding:5px 0;","background: #fadfa3; padding:5px 0;");const Vc=Qc})(),s.default})())})(Wd);var Wv=Wd.exports;const Z1=cn(Wv);export{Jv as A,Vv as B,So as C,E1 as D,qs as E,a1 as F,i1 as G,Gv as H,B1 as I,T1 as J,O1 as K,I1 as L,k1 as M,S1 as N,L1 as O,Z1 as P,ge as Q,ia as S,f1 as T,C1 as Y,t1 as a,o1 as b,e1 as c,y1 as d,Xv as e,n1 as f,xy as g,Qv as h,r1 as i,em as j,A1 as k,h1 as l,Ey as m,m1 as n,l1 as o,s1 as p,g1 as q,v1 as r,d1 as s,p1 as t,c1 as u,x1 as v,b1 as w,w1 as x,u1 as y,Zv as z};
