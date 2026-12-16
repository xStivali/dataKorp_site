/* DataKorp - animações adaptadas do Originkit hero-18 (originkit.dev). Arquivo compilado. */
(()=>{var Lt,zf,$_,Vi,Kc,_o,Vf,po,Gf,jc,Qc,Hf,Qr=Symbol.for("pv"),go={},xo=[],j_=/^m(i|n|o|s|text|space)$/,tu=Array.isArray,vo=xo.slice,Gi=Object.assign;function _s(i){i&&i.parentNode&&i.remove()}function Sn(i,t,e){var n,s,r,a={},o=arguments.length;for(r in t)r=="key"?n=t[r]:r=="ref"&&typeof i!="function"?s=t[r]:a[r]=t[r];return o>2&&(a.children=o>3?vo.call(arguments,2):e),gs(i,a,n,s,null)}function Wf(i,t,e){var n,s,r,a=Gi({},i.props),o=arguments.length;for(r in t)r=="key"?n=t[r]:r=="ref"&&typeof i.type!="function"?s=t[r]:a[r]=t[r];return o>2&&(a.children=o>3?vo.call(arguments,2):e),gs(i.type,a,n!==void 0?n:i.key,s!==void 0?s:i.ref,null)}function gs(i,t,e,n,s){var r={type:i,props:t,key:e,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Qr,__v:s||++zf,__i:-1,__u:0};return!s&&Lt.vnode&&Lt.vnode(r),r}function eu(){return{current:null}}function dn(i){return i.children}function Gn(i,t){this.props=i,this.context=t,this.__g=0}function xs(i,t){if(t!=null){for(var e;t<i.__k.length;t++)if((e=i.__k[t])&&e.__e)return e.__e;if(typeof i.type!="function"||i.props.__P)return null}return i.__&&xs(i.__,i.__i+1)}function $c(i){(8&i.__g||(i.__g|=8,Vi.push(i),_o++))&&Kc==Lt.debounceRendering||((Kc=Lt.debounceRendering)||queueMicrotask)(Xf)}function Xf(){try{for(var i,t,e,n,s,r,a,o=1;Vi.length;)if(Lt.__k&&Lt.__k(),Vi.length>o&&Vi.sort(Vf),i=Vi.shift(),o=Vi.length,i&&8&i.__g&&(s=i.__P)&&(n=(t=i.__v).__e,r=[],a=[],(e=Gi({constructor:Qr},t)).__v=t.__v+1,Lt.vnode&&Lt.vnode(e),nu(s,e,t,i.__n,s.namespaceURI,32&t.__u?[n]:null,r,n||xs(t),32&t.__u,a),e.__v=t.__v,e.__.__k[e.__i]=e,Jf(r,e,a),t.__=t.__e=null,e.__e!=n))for(;(e=e.__)&&e.__c&&!e.props.__P;)e.__e=null,e.__k.some(function(l){return l&&(e.__e=l.__e)})}finally{(_o=Vi.length)&&(Kc||queueMicrotask)(Xf)}}function Zf(i,t,e,n,s,r,a,o,l,c,u){var d,f,h,_,g,p,m,v=n.__k||xo;for(tu(t)||(t=[t]),l=tg(e,t,v,l,p=t.length),d=0;d<p;d++)(h=e.__k[d])!=null&&(f=~h.__i&&v[h.__i]||go,h.__i=d,m=nu(i,h,f,s,r,a,o,l,c,u),_=h.__e,(f.ref!=h.ref||8&f.__u)&&(f.ref&&iu(f.ref,null,h,f),h.ref&&u.push(h.ref,h.__c||_,h)),g=g||_,!(4&h.__u)||h.__v&&l&&l==f.__e&&typeof h.type=="function"?typeof h.type=="function"&&m!==void 0?l=m:_&&(l=_.nextSibling):l=qf(h,l,i,!f.__v),f.__&&(f.__=f.__e=null),h.__u&=-21);return e.__e=g,l}function tg(i,t,e,n,s){var r,a,o,l,c,u,d,f,h,_=e.length,g=_,p=0,m=0,v=i.__k=Array(s);for(r=0;r<s;r++)(a=t[r])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a!="object"||a.constructor===String?a=v[r]=gs(null,a):tu(a)?a=v[r]=gs(dn,{children:a}):a.constructor===Qr&&a.__b?a=v[r]=gs(a.type,a.props,a.key,a.ref,a.__v):v[r]=a,l=r+p,a.__=i,a.__b=i.__b+1,o=null,~(c=a.__i=eg(a,e,l,g))&&(g--,(o=e[c])&&(o.__u|=2)),o&&o.__v?(a.__u|=16,c==l-1?p--:c==l+1?p++:c!=l&&(c>l?p--:p++,m=1)):(~c||(s>_?p--:s<_&&p++),typeof a.type!="function"&&(a.__u|=4))):v[r]=null;if(m){for(u=[],d=[],r=0;r<s;r++)if((a=v[r])&&16&a.__u){for(p=0,f=u.length;p<f;)u[h=p+f>>1]<a.__i?p=h+1:f=h;u[p]=a.__i,d[r]=p+1}for(p=u.length;r--;)d[r]&&(d[r]==p?p--:v[r].__u|=4)}if(g)for(r=0;r<_;r++)!(o=e[r])||2&o.__u||(o.__e==n&&(n=xs(o)),su(o,o));return n}function qf(i,t,e,n){var s,r,a,o,l;if(typeof i.type=="function"){if(i.props.__P)return t;if(s=i.__k)for(r=0;r<s.length;r++)(a=s[r])&&(a.__=i,t=qf(a,t,e,!1));return t}for(t&&!t.parentNode&&(t=xs(i))&&!t.parentNode&&(t=null),o=i.__e,l=t;l&&l.nodeType==8;)l=l.nextSibling;for(o!=l&&(!n&&e.moveBefore&&o.parentNode?e.moveBefore(o,t):e.insertBefore(o,t||null)),t=o;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function Hi(i,t){return t=t||[],i!=null&&typeof i!="boolean"&&(tu(i)?i.some(function(e){Hi(e,t)}):t.push(i)),t}function eg(i,t,e,n){var s,r=i.key,a=i.type,o=t[e],l=o&&!(2&o.__u);if(o===null&&r==null||l&&r==o.key&&a==o.type)return e;if(n>(l?1:0)){for(s=e-1;s>=0;s--)if((o=t[s])&&!(2&o.__u)&&r==o.key&&a==o.type)return s;for(s=e+1;s<t.length;s++)if((o=t[s])&&!(2&o.__u)&&r==o.key&&a==o.type)return s}return-1}function kf(i,t,e){e==null&&(e=""),t[0]=="-"?i.setProperty(t,e):i[t]=e}function fo(i,t,e,n,s){var r,a;if(t=="style")if(typeof e=="string")i.style.cssText=e;else{if(typeof n=="string"&&(i.style.cssText=n=""),n)for(t in n)e&&t in e||kf(i.style,t);if(e)for(t in e)n&&e[t]===n[t]||kf(i.style,t,e[t])}else if(t[0]=="o"&&t[1]=="n")typeof e!="function"&&(e=null),(i.__e||(i.__e={}))[t]=e,e&&typeof n=="function"||(a=Qc[t]||(Qc[t]=ng(t)),(i.__a||(i.__a={}))[t]=jc,r=t!=(t=t.replace(Gf,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),e?i.addEventListener(t,a,r):i.removeEventListener(t,a,r));else{if(s=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in i)try{return void(i[t]=e??"")}catch{}if(typeof e=="function")return;e==null||e===!1&&t[4]!="-"?i.removeAttribute(t):i.setAttribute(t,t=="popover"&&e==1?"":e)}}function ng(i){return function(t){var e=this.__e;if(e){if(e=e[i],t[po]==null)t[po]=jc++;else if(t[po]<this.__a[i])return;return e(Lt.event?Lt.event(t):t)}}}function nu(i,t,e,n,s,r,a,o,l,c){var u,d,f,h,_,g,p,m,v,b,M,T,A,x,S,C,R,D,U=t.type;if(t.constructor!==Qr)return null;128&e.__u&&(l=32&e.__u,u=e.__c.__z)&&(t.__u|=l,d=r=[],u.nodeType==8?o=mo(u,r):r.push(u),o=r[0]||o),(u=Lt.__b)&&u(t);t:if(typeof U=="function"){f=a.length;try{if(m=t.props,v=(u=U.prototype)&&u.render,b=(u=U.contextType)&&n[u.__c],M=u?b?b.props.value:u.__:n,(h=e.__c)?(t.__c=h,2&h.__g&&(h.__g|=1)):(v?t.__c=h=new U(m,M):(t.__c=h=new Gn(m,M),h.constructor=U,h.render=sg),b&&b.sub(h),h.state||(h.state={}),h.__n=n,h.__g|=8,h.__h=[],h.__k=[]),v&&(h.__s||(h.__s=h.state),U.getDerivedStateFromProps&&(h.__s==h.state&&(h.__s=Gi({},h.__s)),Gi(h.__s,U.getDerivedStateFromProps(m,h.__s)))),_=h.props,g=h.state,h.__v=t,e.__c){if(m!==_&&v&&!U.getDerivedStateFromProps&&h.componentWillReceiveProps&&h.componentWillReceiveProps(m,M),t.__v==e.__v&&!(8&h.__g)||!(4&h.__g)&&h.shouldComponentUpdate&&h.shouldComponentUpdate(m,h.__s,M)===!1){t.__v!=e.__v&&(h.props=m,h.state=h.__s,h.__g&=-9),t.__e=e.__e,t.__k=e.__k,t.__k.some(function(B){B&&(B.__=t)}),xo.push.apply(h.__h,h.__k),h.__k=[],h.__h.length&&a.push(h),o=xs(e);break t}h.componentWillUpdate&&h.componentWillUpdate(m,h.__s,M),v&&h.componentDidUpdate&&h.__h.push(function(){h.componentDidUpdate(_,g,p)})}else v&&!U.getDerivedStateFromProps&&h.componentWillMount&&h.componentWillMount(),v&&h.componentDidMount&&h.__h.push(h.componentDidMount);h.context=M,h.props=m,h.__P=i,h.__g&=-5,T=Lt.__r,A=v?1:25;do h.__g&=-9,T&&T(t),u=h.render(h.props,h.state=h.__s,h.context);while(8&h.__g&&--A);v&&(xo.push.apply(h.__h,h.__k),h.__k=[]),h.state=h.__s,h.getChildContext&&(n=Gi({},n,h.getChildContext())),v&&e.__c&&h.getSnapshotBeforeUpdate&&(p=h.getSnapshotBeforeUpdate(_,g)),x=u&&u.type===dn&&u.key==null?u.props.children:u,m.__P&&(u=o,s=(i=m.__P).namespaceURI,l=r=null,e.props&&e.props.__P!=i&&(e.__k.some(function(B){B&&su(B,B)}),e.__k=null),o=e.__k&&xs(e,0)),o=Zf(i,x,t,e,n,s,r,a,o,l,c),m.__P&&(t.__e=null,o=u),t.__u&=-161,d&&d.some(_s),h.__h.length&&a.push(h),1&h.__g&&(h.__g&=-4)}catch(B){if(a.length=f,t.__v=null,l||r)if(B&&B.then){if(t.__u|=128|l,r){for(~(R=r.indexOf(o||void 0))||(R=r.length);(D=r[R-1])&&D.nodeType==8;)R--;for(;R<r.length;R++)if(D=r[R])if(r[R]=null,S){if(D==C)break}else{if(D.nodeType!=8)break;D.data.startsWith("$s")&&(C=mo(S=D))}}if(!S){for(;o&&o.nodeType==8&&o.nextSibling;)o=o.nextSibling;S=o}(u=mo(S=t.__c.__z||(t.__c.__z=S)))?(t.__e=S,o=u):t.__e=o,o=o&&o.nextSibling}else r&&r.some(_s);else t.__e=e.__e;t.__k||(t.__k=e.__k||[]),t.__k.some(function(I){I&&(I.__=t)}),B&&B.then||Yf(t),(u=e.__c)&&u.__v!=t&&((t.__c=u).__v=t),Lt.__e(B,t,e)}}else o=t.__e=ig(e.__e,t,e,n,s,r,a,l,c,i);return(u=Lt.diffed)&&u(t),o}function mo(i,t){if(i&&i.nodeType==8&&i.data.startsWith("$s"))for(var e=1;i=i.nextSibling;){if(i.nodeType==8){if(i.data.startsWith("$s"))e++;else if(i.data.startsWith("/$s")&&!--e)return i}t&&t.push(i)}}function Yf(i){i&&(i.__c&&(i.__c.__g|=4),i.__k&&i.__k.some(Yf))}function Jf(i,t,e){for(var n=0;n<e.length;)iu(e[n++],e[n++],e[n++]);Lt.__c&&Lt.__c(t,i),i.some(function(s){try{i=s.__h,s.__h=[],i.some(function(r){r.call(s)})}catch(r){Lt.__e(r,s.__v)}})}function ig(i,t,e,n,s,r,a,o,l,c){var u,d,f,h,_,g,p,m,v=e.props||go,b=t.props,M=t.type;if(M=="svg"?s="http://www.w3.org/2000/svg":M=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),r){for(u=0;u<r.length;u++)if((_=r[u])&&(M?_.localName==M:_.nodeType==3)){i=_,r[u]=null;break}}if(!i){if(m=c.ownerDocument||document,!M)return m.createTextNode(b);i=m.createElementNS(s,M,b.is?b:c),o&&(Lt.__m&&Lt.__m(t,r),o=!1),r=null}if(M){if(c=M=="template"&&i.content||i,r=M=="textarea"&&b.defaultValue!=null?null:r&&vo.call(c.childNodes),!o&&r)for(v={},u=0;u<i.attributes.length;u++)v[(_=i.attributes[u]).name]=_.value;for(u in v)_=v[u],u=="dangerouslySetInnerHTML"?f=_:u=="children"||u in b||u=="value"&&"defaultValue"in b||u=="checked"&&"defaultChecked"in b||fo(i,u,null,_,s);for(u in b)_=b[u],u=="children"?h=_:u=="dangerouslySetInnerHTML"?d=_:u=="value"?g=_:u=="checked"?p=_:o&&typeof _!="function"||v[u]===_||fo(i,u,_,v[u],s);d?(o||f&&(d.__html==f.__html||d.__html==i.innerHTML)||(i.innerHTML=d.__html),t.__k=[]):(f&&(i.textContent=""),(M=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&j_.test(M))&&(s="http://www.w3.org/1999/xhtml"),Zf(c,h,t,e,n,s,r,a,r?r[0]:e.__k&&xs(e,0),o,l),r&&r.some(_s)),o&&M!="textarea"||(u="value",M=="progress"&&g==null?i.removeAttribute(u):g==null||g===i[u]&&(M!="progress"||g)||fo(i,u,g,v[u],s),u="checked",p!=null&&p!=i[u]&&fo(i,u,p,v[u],s))}else v===b||o&&i.data==b||(i.data=b);return i}function iu(i,t,e,n){try{typeof i=="function"?t?t.__x=i(t)||1:n&&(n=n.__c||n.__e)&&(t=n.__x)&&(n.__x=null,typeof t=="function"?t():i(null)):i.current=t}catch(s){Lt.__e(s,e)}}function su(i,t,e){var n,s,r,a;if(Lt.unmount&&Lt.unmount(i),!(n=i.ref)||n.current&&n.current!=i.__e||iu(n,null,t,i),n=i.__c){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(o){Lt.__e(o,t)}n.__P=n.__n=null}if(n=i.__k)for(a=0;a<n.length;a++)n[a]&&su(n[a],t,typeof i.type!="function"||e&&!i.props.__P);e||((n=i.__c)&&(n=n.__z)&&(s=mo(n,r=[]))&&(n==i.__e&&r.some(_s),_s(s),_s(n)),_s(i.__e)),i.__e=i.__c=i.__=null}function sg(i,t,e){return this.constructor(i,e)}function jn(i,t){var e,n,s,r;Lt.__&&Lt.__(i,t),t.nodeType==9&&(t=t.documentElement),n=(e=i&&32&i.__u)?null:t.__k,t.__k=gs(dn,{children:[i]}),s=[],r=[],nu(t,t.__k,n||go,go,t.namespaceURI,n?null:t.firstChild?vo.call(t.childNodes):null,s,n?n.__e:t.firstChild,e,r),Jf(s,t.__k,r),t.__k.props.children=null}function Kf(i,t){i&&typeof i=="object"&&(i.__u|=32),jn(i,t)}function ru(i){function t(e){var n,s;return this.getChildContext||(n=new Set,(s={})[t.__c]=this,this.getChildContext=function(){return s},this.shouldComponentUpdate=function(r){this.props.value!=r.value&&n.forEach(function(a){a.__g|=4,$c(a)})},this.sub=function(r){n.add(r);var a=r.componentWillUnmount;r.componentWillUnmount=function(){n.delete(r),a&&a.call(r)}}),e.children}return t.__c="__cC"+Hf++,t.__=i,t.Provider=(t.Consumer=function(e,n){return e.children(n)}).contextType=t,t}function rg(i){return i.children}function Qf(i,t){return gs(rg,{__P:t,children:i})}Lt={__e:function(i,t,e,n){for(var s,r,a;t=t.__;)if((s=t.__c)&&(t=s.__v)&&!(1&s.__g)){s.__g|=4;try{if((a=(r=s.constructor)&&r.getDerivedStateFromError)&&s.setState(r.getDerivedStateFromError(i)),s.componentDidCatch&&(s.componentDidCatch(i,n||{}),a=1),a&&8&s.__g)return void(s.__g|=2)}catch(o){i=o}}throw _o=0,i}},zf=0,$_=function(i){return i!=null&&i.constructor===Qr},Gn.prototype.setState=function(i,t){var e=this.__s;e&&e!=this.state||(e=this.__s=Gi({},this.state)),typeof i=="function"&&(i=i(Gi({},e),this.props)),i&&(Gi(e,i),this.__v&&(t&&this.__k.push(t),$c(this)))},Gn.prototype.forceUpdate=function(i){this.__v&&(this.__g|=4,i&&this.__h.push(i),$c(this))},Gn.prototype.render=dn,Vi=[],_o=0,Vf=function(i,t){return i.__v.__b-t.__v.__b},po=Symbol(),Gf=/(PointerCapture)$|Capture$/i,jc=0,Qc={},Hf=0;var rd,$e,$f,au=Object.is,Ys=0,ad=[],yo=[],Ne=Lt,jf=Ne.__r,td=Ne.diffed,ed=Ne.__c,nd=Ne.unmount;function Js(i){var t=rd++;Ne.__h&&Ne.__h($e,t,Ys||i),Ys=0;var e=$e.__H||($e.__H={__:[],__h:[]});return e.__[t]||(e.__[t]={})}function Hn(i){return Ys=1,Mo(ld,i)}function Mo(i,t,e){var n,s=Js(2);return s.t=i,s.__c||(s.__=[e?e(t):ld(void 0,t),function(r){var a=(s.__N||s.__)[0],o=s.t(a,r);au(a,o)||(s.__N=[o,s.__[1]],s.__c.setState({}))}],s.__c=$e,$e.__f||($e.__f=!0,$e.shouldComponentUpdate=(n=$e.shouldComponentUpdate,function(r,a,o){var l=this.__H;if(!l)return!0;var c=!1,u=this.props!=r;if(l.__.some(function(f){f.__N&&(c=!0,au(f.__[0],f.__N[0])||(u=!0))}),n){var d=n.call(this,r,a,o);return c?d||u:d}return!c||u}))),s.__}function we(i,t){var e=Js(3);!Ne.__s&&hu(e.__H,t)&&(e.__P=!0,e.__=i,e.u=t,$e.__H.__h.push(e))}function Ks(i,t){var e=Js(4);!Ne.__s&&hu(e.__H,t)&&(e.__P=!1,e.__=i,e.u=t,$e.__h.push(e))}function pe(i){return Ys=5,vs(function(){return{current:i}},[])}function lu(i,t,e){Ys=6,Ks(function(){if(typeof i=="function"){var n=i(t());return function(){i(null),typeof n=="function"&&n()}}if(i)return i.current=t(),function(){return i.current=null}},e==null?e:e.concat(i))}function vs(i,t){var e=Js(7);return hu(e.__H,t)&&(e.__=i(),e.__H=t),e.__}function Wn(i,t){return Ys=8,vs(function(){return i},t)}function cu(i){var t=$e.context[i.__c],e=Js(9);return e.c=i,t?(e.__==null&&(e.__=!0,t.sub($e)),t.props.value):i.__}function uu(i,t){Ne.useDebugValue&&Ne.useDebugValue(t?t(i):i)}function So(){for(var i=Js(11),t=$e.__v;!i.__;){var e=t.__c||t,n=e.__m||!t.__&&(e.__m=["P0",0]);n&&(i.__=n[0]+"-"+n[1]++),t=t.__}return i.__}function od(i){for(var t,e=[],n=function(){try{$r(t)}catch(s){i?Ne.__e(s,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw s},e.push(t))}};t=yo.shift();)n();yo=e}function ag(){var i;do for(od(1);i=ad.shift();){var t=i.__H;if(i.__P&&t)try{t.__h.some($r),t.__h.some(ou),t.__h=[]}catch(e){t.__h=[],Ne.__e(e,i.__v)}}while(yo.length)}Ne.__k=od,Ne.__r=function(i){jf&&jf(i);var t=i.__c,e=t.__H;e&&($e==t?t.__h=[]:(e.__h.some($r),e.__h.some(ou)),e.__h=[],e.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})),$e=t,rd=0},Ne.diffed=function(i){td&&td(i);var t=i.__c;t&&t.__H&&(t.__H.__h.length&&sd(ad.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),$e=null},Ne.__c=function(i,t){t.some(function(e){try{e.__h.some($r),e.__h=e.__h.filter(function(n){return!n.__||ou(n)})}catch(n){e.__h=[function(){throw n}]}}),ed&&ed(i,t)},Ne.unmount=function(i){nd&&nd(i);var t,e,n=i.__c;n&&n.__H&&(n.__H.__.some(function(s){try{if(s.__P&&s.__c){if(e===void 0){for(e=i.__;e&&(!e.__c||!e.__c.__P);)e=e.__;e=e&&e.__c}s.__P=e,sd(yo.push(s))}else $r(s)}catch(r){t=r}}),n.__H=void 0,t&&Ne.__e(t,n.__v))};var id=typeof requestAnimationFrame=="function";function og(i){var t=function(){clearTimeout(e),id&&cancelAnimationFrame(n),setTimeout(i)},e=setTimeout(t,35),n=id&&requestAnimationFrame(t)}function sd(i){i!=1&&$f==Ne.requestAnimationFrame||(($f=Ne.requestAnimationFrame)||og)(ag)}function $r(i){var t=i.__c;typeof t=="function"&&(i.__c=void 0,t())}function ou(i){i.__c=i.__()}function hu(i,t){return!i||i.length!=t.length||t.some(function(e,n){return!au(e,i[n])})}function ld(i,t){return typeof t=="function"?t(i):t}var cd=function(i,t,e){return i==null?null:Hi(Hi(i).map(t.bind(e)))},lg={map:cd,forEach:cd,count:function(i){return i?Hi(i).length:0},only:function(i){var t=Hi(i);if(t.length!=1)throw"Children.only";return t[0]},toArray:Hi},Eo=Object.assign;function du(i,t){for(var e in i)if(e!="__source"&&i[e]!==t[e])return!0;for(var n in t)if(n!="__source"&&!(n in i))return!0;return!1}var cg=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;function ug(){function i(t,e){this.props=t,this.context=e}return(i.prototype=new Gn).isPureReactComponent=!0,i.prototype.shouldComponentUpdate=function(t,e){return du(this.props,t)||du(this.state,e)},i}var hg=ug(),fg=Symbol.for("react.forward_ref");function dg(i){function t(e){var n=Eo({},e);return delete n.ref,i(n,e.ref||null)}return t.$$typeof=fg,t.render=i,t.prototype.isReactComponent=!0,t.displayName="ForwardRef("+(i.displayName||i.name)+")",t}function dd(i){i()}function pd(i){return i}function md(){return[!1,dd]}var _d=Ks;function pg(i){var t=pe(i);return t.current=i,function(){return t.current.apply(void 0,arguments)}}function mg(i,t){function e(s){var r=this.props.ref;return r!=s.ref&&r&&(typeof r=="function"?r(null):r.current=null),t?!t(this.props,s)||r!=s.ref:du(this.props,s)}function n(s){return this.shouldComponentUpdate=e,Sn(i,s)}return n.displayName="Memo("+(i.displayName||i.name)+")",n.prototype.isReactComponent=!0,n.type=i,n}function _g(i,t){var e=Qf(i,t);return e.containerInfo=t,e}var Qs,bo,ud,gd=Symbol.for("react.element"),gg=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,xg=/[A-Z0-9]/g,vg=typeof document<"u",xd=vd(function(i,t,e){var n=Lt.__s||bo?(e||t)():t(),s=Hn({t:{__:n,u:t}}),r=s[0].t,a=s[1];return Ks(function(){r.__=n,r.u=t,fu(r)&&a({t:r})},[i,n,t]),we(function(){return fu(r)&&a({t:r}),i(function(){fu(r)&&a({t:r})})},[i]),n});function fu(i){try{return!Object.is(i.__,i.u())}catch{return!0}}var yg=function(i){return/fil|che|rad/.test(i)};function Mg(i,t,e){return t.__k==null&&(t.textContent=""),jn(i,t),typeof e=="function"&&e(),i?i.__c:null}function Sg(i,t,e){return Kf(i,t),typeof e=="function"&&e(),i?i.__c:null}Gn.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(i){Object.defineProperty(Gn.prototype,i,{configurable:!0,get:function(){return this["UNSAFE_"+i]},set:function(t){Object.defineProperty(this,i,{configurable:!0,writable:!0,value:t})}})});var hd=Lt.event;Lt.event=function(i){return hd&&(i=hd(i)),i.persist=function(){},i.isPropagationStopped=function(){return this.cancelBubble},i.isDefaultPrevented=function(){return this.defaultPrevented},i.nativeEvent=i};var bg={configurable:!0,get:function(){return this.class}},fd=Lt.vnode;function vd(i){if(!ud){ud=!0;var t=Lt.__r;Lt.__r=function(n){t&&t(n),32&n.__u&&(bo=n),Qs=n.__c};var e=Lt.diffed;Lt.diffed=function(n){e&&e(n),Qs=null,bo==n&&(bo=null)}}return i}Lt.vnode=function(i){if(typeof i.type=="string")(function(n){var s=n.props,r=n.type,a={},o=r.indexOf("-")==-1;for(var l in s){var c=s[l];if(!(l=="value"&&"defaultValue"in s&&c==null||vg&&l=="children"&&r=="noscript"||l=="class"||l=="className")){if(l=="style"&&c&&c.constructor==Object){var u=void 0;for(var d in c)typeof c[d]!="number"||cg.test(d)||(u||(u=c=Eo({},c)),c[d]+="px")}else if(l=="defaultValue"&&"value"in s&&s.value==null)l="value";else if(l=="download"&&c===!0)c="";else if(l=="translate"&&c==="no")c=!1;else if(l[0]=="o"&&l[1]=="n"){var f=l.toLowerCase();f=="ondoubleclick"?l="ondblclick":f!="onchange"||r!="input"&&r!="textarea"||yg(s.type)?f=="onfocus"?l="onfocusin":f=="onblur"&&(l="onfocusout"):f=l="oninput",f=="oninput"&&a[l=f]&&(l="oninputCapture")}else o&&l!="children"&&gg.test(l)?l=l.replace(xg,"-$&").toLowerCase():c===null&&(c=void 0);a[l]=c}}r=="select"&&(function(h,_){var g=_.defaultValue!=null?_.defaultValue:_.multiple&&Array.isArray(_.value)?_.value:null;g!=null&&(_.value=Hi(h.children).forEach(function(p){p.props.selected=_.multiple?g.indexOf(p.props.value)!=-1:g==p.props.value}))})(s,a),s.class&&!s.className?(a.class=s.class,Object.defineProperty(a,"className",bg)):s.className&&(a.class=a.className=s.className),n.props=a})(i);else if(typeof i.type=="function"&&("ref"in i.props&&"prototype"in i.type&&i.type.prototype.render&&(i.ref=i.props.ref,delete i.props.ref),i.type.defaultProps)){var t=Eo({},i.props);for(var e in i.type.defaultProps)t[e]===void 0&&(t[e]=i.type.defaultProps[e]);i.props=t}i.ref&&!("ref"in i.props)&&Object.defineProperty(i.props,"ref",{value:i.ref,configurable:!0,writable:!0}),i.$$typeof=gd,fd&&fd(i)};var yd=vd(function(i){if(i.then){if(i.status=="fulfilled")return i.value;throw i.status=="rejected"?i.reason:(i.status||(i.status="pending",i.then(function(n){i.status="fulfilled",i.value=n},function(n){i.status="rejected",i.reason=n})),i)}var t=i.__c,e=Qs.__n[t];return e?(Qs[t]||(Qs[t]=!0,e.sub(Qs)),e.props.value):i.__}),Eg={ReactCurrentDispatcher:{current:{readContext:yd,useCallback:Wn,useContext:cu,useDebugValue:uu,useDeferredValue:pd,useEffect:we,useId:So,useImperativeHandle:lu,useInsertionEffect:_d,useLayoutEffect:Ks,useMemo:vs,useReducer:Mo,useRef:pe,useState:Hn,useSyncExternalStore:xd,useTransition:md}}},Tg=Symbol.for("pv");function Md(i,t,e){if(i){var n=i.__c&&i.__c.__H;n&&(n.__.forEach(function(s){s.__P!=null&&(typeof s.__c=="function"&&s.__c(),s.__c=s.__H=void 0)}),n.__h=i.__c.__h=[]),typeof i.type=="string"&&(i.__u|=8),(i=Eo({constructor:Tg},i)).__c!=null&&(i.__c.__P==e&&(i.__c.__P=t),i.__c.__g|=4,i.__c=i.ref=null),i.__k=i.__k&&i.__k.map(function(s){return Md(s,t,e)})}return i}function Sd(i,t,e){return i&&e&&(i.__v=null,i.__k=i.__k&&i.__k.map(function(n){return Sd(n,t,e)}),i.__c&&i.__c.__P==t&&(i.__e&&e.appendChild(i.__e),i.__c.__g|=4,i.__c.__P=e)),i}function wg(){function i(){this.__u=0,this.i=null,this.__b=null}return(function(){var t=Lt.__e;Lt.__e=function(n,s,r,a){if(n&&n.then){for(var o,l=s;l=l.__;)if((o=l.__c)&&o.__c)return r&&!r.__c&&(s.__c.__H=void 0),o.__c(n,s)}t(n,s,r,a)};var e=Lt.unmount;Lt.unmount=function(n){var s=n.__c;s&&s.__R&&s.__R(),e&&e(n)}})(),(i.prototype=new Gn).__c=function(t,e){var n=this,s=e.__c;this.i==null&&(this.i=[]),this.i.push(s);var r=!1,a=function(){!r&&n.__P&&(r=!0,s.__R=null,l())};s.__R=a;var o=s.__P;s.__P=null;var l=function(){if(!--n.__u){if(n.state.__a){var c=n.state.__a;n.__v.__k[0]=Sd(c,c.__c.__P,c.__c.__O)}var u;for(n.setState({__a:n.__b=null});u=n.i.pop();)u.__n&&(u.__P=o,u.forceUpdate())}};this.__u++||32&e.__u||this.setState({__a:this.__b=this.__v.__k[0]}),t.then(a,a)},i.prototype.componentWillUnmount=function(){this.i=[],this.state.__a&&(this.__v.__k[0]=this.state.__a)},i.prototype.render=function(t,e){if(this.__m||(this.__m=[So(),0]),this.__b){if(this.__v.__k){var n=document.createElement("div"),s=this.__v.__k[0].__c;this.__v.__k[0]=Md(this.__b,n,s.__O=s.__P)}this.__b=null}return[Sn(dn,null,e.__a?null:t.children),e.__a&&Sn(dn,null,t.fallback)]},i}var Ag=wg();function Rg(i){var t,e,n,s=null;function r(a){if(t||(t=i()).then(function(o){o&&(s=o.default||o),n=!0},function(o){e=o,n=!0}),e)throw e;if(!n)throw t;return s?Sn(s,a):null}return r.displayName="Lazy",r}function Cg(i){return Sn.bind(null,i)}function To(i){return!!i&&i.$$typeof===gd}function Pg(i){return To(i)&&i.type==dn}function Ig(i){return!!i&&typeof i.displayName=="string"&&i.displayName.indexOf("Memo(")==0}function Dg(i){return To(i)?Wf.apply(null,arguments):i}function Lg(i){return!!i.__k&&(jn(null,i),!0)}function Ng(i){return i&&(i.__v&&i.__v.__e||i.nodeType==1&&i)||null}var Ug=function(i,t){var e,n=Lt.debounceRendering,s=Lt.__k;Lt.debounceRendering=function(a){e=a};try{var r=i(t);return Lt.__k=void 0,e&&e(),r}finally{Lt.debounceRendering=n,Lt.__k=s}};function Fg(i,t){return i(t)}var pu={useState:Hn,useId:So,useReducer:Mo,useEffect:we,useLayoutEffect:Ks,useInsertionEffect:_d,useTransition:md,useDeferredValue:pd,useSyncExternalStore:xd,useEffectEvent:pg,startTransition:dd,useRef:pe,useImperativeHandle:lu,useMemo:vs,useCallback:Wn,useContext:cu,use:yd,useDebugValue:uu,version:"19.0.0",Children:lg,render:Mg,hydrate:Sg,unmountComponentAtNode:Lg,createPortal:_g,createElement:Sn,createContext:ru,createFactory:Cg,cloneElement:Dg,createRef:eu,Fragment:dn,isValidElement:To,isElement:To,isFragment:Pg,isMemo:Ig,findDOMNode:Ng,Component:Gn,PureComponent:hg,memo:mg,forwardRef:dg,flushSync:Ug,unstable_batchedUpdates:Fg,StrictMode:dn,Suspense:Ag,lazy:Rg,__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED:Eg};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var tp=0,Wu=1,ep=2;var Ia=1,np=2,Cr=3,ji=0,un=1,ai=2,Rs=0,Pr=1,ts=2,Xu=3,Zu=4,ip=5;var Cs=100,sp=101,rp=102,ap=103,op=104,lp=200,cp=201,up=202,hp=203,qu=204,Yu=205,fp=206,dp=207,pp=208,mp=209,_p=210,gp=211,xp=212,vp=213,yp=214,el=0,nl=1,il=2,xr=3,sl=4,rl=5,al=6,ol=7,Ju=0,Mp=1,Sp=2,oi=0,Ku=1,Da=2,Qu=3,$u=4,ju=5,th=6,eh=7;var nh=300,Ps=301,Ir=302,Nl=303,Ul=304,ll=1e3,ei=1001,cl=1002,Ge=1003,bp=1004;var La=1005;var cn=1006,Fl=1007;var Ii=1008;var Cn=1009,ih=1010,sh=1011,Dr=1012,Ol=1013,Jn=1014,On=1015,Kn=1016,Bl=1017,kl=1018,Is=1020,rh=35902,ah=35899,oh=1021,lh=1022,Qn=1023,Ai=1026,Di=1027,zl=1028,Vl=1029,es=1030,Gl=1031;var Hl=1033,Na=33776,Ua=33777,Fa=33778,Oa=33779,Wl=35840,Xl=35841,Zl=35842,ql=35843,Yl=36196,Jl=37492,Kl=37496,Ql=37488,$l=37489,Ba=37490,jl=37491,tc=37808,ec=37809,nc=37810,ic=37811,sc=37812,rc=37813,ac=37814,oc=37815,lc=37816,cc=37817,uc=37818,hc=37819,fc=37820,dc=37821,pc=36492,mc=36494,_c=36495,gc=36283,xc=36284,ka=36285,vc=36286;var ua=2300,ul=2301,$o=2302,Bu=2303,ku=2400,zu=2401,Vu=2402;var Ep=3200;var ch=0,Tp=1,Li="",Tn="srgb",ha="srgb-linear",fa="linear",ae="srgb";var jo=7680;var wp=519,Ap=512,Rp=513,Cp=514,uh=515,Pp=516,Ip=517,hh=518,fh=519,dh=35044,ns=35048;var ph="300 es",Un=2e3,da=2001;function Bg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function kg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dp(){let i=vr("canvas");return i.style.display="block",i}var bd={},yr=null;function pa(...i){let t="THREE."+i.shift();yr?yr("log",t,...i):console.log(t,...i)}function Lp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Nt(...i){i=Lp(i);let t="THREE."+i.shift();if(yr)yr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Bt(...i){i=Lp(i);let t="THREE."+i.shift();if(yr)yr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ca(...i){let t=i.join(" ");t in bd||(bd[t]=!0,Nt(...i))}function Np(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Up={[el]:el,[il]:al,[sl]:sl,[xr]:rl,[nl]:nl,[al]:il,[ol]:ol,[rl]:xr},ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mu=Math.PI/180,hl=180/Math.PI;function Ds(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function zg(i,t){return(i%t+t)%t}function _u(i,t,e){return(1-e)*i+e*t}function Fp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function yc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Op(i,t){if(t.constructor===Float32Array)return i;let e=yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Bp(i,t){if(t.constructor===Float32Array)return i;let e=yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],f=r[a+0],h=r[a+1],_=r[a+2],g=r[a+3];if(d!==g||l!==f||c!==h||u!==_){let p=l*f+c*h+u*_+d*g;p<0&&(f=-f,h=-h,_=-_,g=-g,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);m=Math.sin(m*v)/b,o=Math.sin(o*v)/b,l=l*m+f*o,c=c*m+h*o,u=u*m+_*o,d=d*m+g*o}else{l=l*m+f*o,c=c*m+h*o,u=u*m+_*o,d=d*m+g*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],f=r[a+1],h=r[a+2],_=r[a+3];return t[e]=o*_+u*d+l*h-c*f,t[e+1]=l*_+u*f+c*d-o*h,t[e+2]=c*_+u*h+o*f-l*d,t[e+3]=u*_-o*d-l*f-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),f=l(n/2),h=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*u*d+c*h*_,this._y=c*h*d-f*u*_,this._z=c*u*_+f*h*d,this._w=c*u*d-f*h*_;break;case"YXZ":this._x=f*u*d+c*h*_,this._y=c*h*d-f*u*_,this._z=c*u*_-f*h*d,this._w=c*u*d+f*h*_;break;case"ZXY":this._x=f*u*d-c*h*_,this._y=c*h*d+f*u*_,this._z=c*u*_+f*h*d,this._w=c*u*d-f*h*_;break;case"ZYX":this._x=f*u*d-c*h*_,this._y=c*h*d+f*u*_,this._z=c*u*_-f*h*d,this._w=c*u*d+f*h*_;break;case"YZX":this._x=f*u*d+c*h*_,this._y=c*h*d+f*u*_,this._z=c*u*_-f*h*d,this._w=c*u*d-f*h*_;break;case"XZY":this._x=f*u*d-c*h*_,this._y=c*h*d-f*u*_,this._z=c*u*_+f*h*d,this._w=c*u*d+f*h*_;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],f=n+o+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(n>o&&n>d){let h=2*Math.sqrt(1+n-o-d);this._w=(u-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>d){let h=2*Math.sqrt(1+o-n-d);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-n-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ed.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ed.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gu.copy(this).projectOnVector(t),this.sub(gu)}reflect(t){return this.sub(gu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gu=new q,Ed=new ii,kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],h=n[5],_=n[8],g=s[0],p=s[3],m=s[6],v=s[1],b=s[4],M=s[7],T=s[2],A=s[5],x=s[8];return r[0]=a*g+o*v+l*T,r[3]=a*p+o*b+l*A,r[6]=a*m+o*M+l*x,r[1]=c*g+u*v+d*T,r[4]=c*p+u*b+d*A,r[7]=c*m+u*M+d*x,r[2]=f*g+h*v+_*T,r[5]=f*p+h*b+_*A,r[8]=f*m+h*M+_*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,f=o*l-u*r,h=c*r-a*l,_=e*d+n*f+s*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return t[0]=d*g,t[1]=(s*c-u*n)*g,t[2]=(o*n-s*a)*g,t[3]=f*g,t[4]=(u*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=h*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ca("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xu.makeScale(t,e)),this}rotate(t){return ca("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xu.makeRotation(-t)),this}translate(t,e){return ca("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xu=new kt,Td=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wd=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vg(){let i={enabled:!0,workingColorSpace:ha,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ha]:{primaries:t,whitePoint:n,transfer:fa,toXYZ:Td,fromXYZ:wd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Td,fromXYZ:wd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}var Qt=Vg();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $s,fl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$s===void 0&&($s=vr("canvas")),$s.width=t.width,$s.height=t.height;let s=$s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=$s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wi(e[n]/255)*255):e[n]=wi(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gg=0,Mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vu(s[a].image)):r.push(vu(s[a]))}else r=vu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var Hg=0,yu=new q,qe=class i extends ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ei,s=ei,r=cn,a=Ii,o=Qn,l=Cn,c=i.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Ds(),this.name="",this.source=new Mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yu).x}get height(){return this.source.getSize(yu).y}get depth(){return this.source.getSize(yu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ll:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ll:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=nh;qe.DEFAULT_ANISOTROPY=1;var Me=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],_=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+g)<.1&&Math.abs(_+p)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(h+1)/2,T=(m+1)/2,A=(u+f)/4,x=(d+g)/4,S=(_+p)/4;return b>M&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=x/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-_)*(p-_)+(d-g)*(d-g)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(p-_)/v,this.y=(d-g)/v,this.z=(f-u)/v,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends dl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ma=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pl=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ce=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,d,f,h,_,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,d,f,h,_,g,p)}set(t,e,n,s,r,a,o,l,c,u,d,f,h,_,g,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=f,m[3]=h,m[7]=_,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),a=1/js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*u,h=a*d,_=o*u,g=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=h+_*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=_+h*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,h=l*d,_=c*u,g=c*d;e[0]=f+g*o,e[4]=_*o-h,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=h*o-_,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,h=l*d,_=c*u,g=c*d;e[0]=f-g*o,e[4]=-a*d,e[8]=_+h*o,e[1]=h+_*o,e[5]=a*u,e[9]=g-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,h=a*d,_=o*u,g=o*d;e[0]=l*u,e[4]=_*c-h,e[8]=f*c+g,e[1]=l*d,e[5]=g*c+f,e[9]=h*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,h=a*c,_=o*l,g=o*c;e[0]=l*u,e[4]=g-f*d,e[8]=_*d+h,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=h*d+_,e[10]=f-g*d}else if(t.order==="XZY"){let f=a*l,h=a*c,_=o*l,g=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=f*d+g,e[5]=a*u,e[9]=h*d-_,e[2]=_*d-h,e[6]=o*u,e[10]=g*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wg,t,Xg)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Wi.crossVectors(n,bn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Wi.crossVectors(n,bn)),Wi.normalize(),wo.crossVectors(bn,Wi),s[0]=Wi.x,s[4]=wo.x,s[8]=bn.x,s[1]=Wi.y,s[5]=wo.y,s[9]=bn.y,s[2]=Wi.z,s[6]=wo.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],h=n[13],_=n[2],g=n[6],p=n[10],m=n[14],v=n[3],b=n[7],M=n[11],T=n[15],A=s[0],x=s[4],S=s[8],C=s[12],R=s[1],D=s[5],U=s[9],B=s[13],I=s[2],G=s[6],Y=s[10],V=s[14],nt=s[3],K=s[7],tt=s[11],it=s[15];return r[0]=a*A+o*R+l*I+c*nt,r[4]=a*x+o*D+l*G+c*K,r[8]=a*S+o*U+l*Y+c*tt,r[12]=a*C+o*B+l*V+c*it,r[1]=u*A+d*R+f*I+h*nt,r[5]=u*x+d*D+f*G+h*K,r[9]=u*S+d*U+f*Y+h*tt,r[13]=u*C+d*B+f*V+h*it,r[2]=_*A+g*R+p*I+m*nt,r[6]=_*x+g*D+p*G+m*K,r[10]=_*S+g*U+p*Y+m*tt,r[14]=_*C+g*B+p*V+m*it,r[3]=v*A+b*R+M*I+T*nt,r[7]=v*x+b*D+M*G+T*K,r[11]=v*S+b*U+M*Y+T*tt,r[15]=v*C+b*B+M*V+T*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],f=t[10],h=t[14],_=t[3],g=t[7],p=t[11],m=t[15],v=l*h-c*f,b=o*h-c*d,M=o*f-l*d,T=a*h-c*u,A=a*f-l*u,x=a*d-o*u;return e*(g*v-p*b+m*M)-n*(_*v-p*T+m*A)+s*(_*b-g*T+m*x)-r*(_*M-g*A+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],f=t[10],h=t[11],_=t[12],g=t[13],p=t[14],m=t[15],v=e*o-n*a,b=e*l-s*a,M=e*c-r*a,T=n*l-s*o,A=n*c-r*o,x=s*c-r*l,S=u*g-d*_,C=u*p-f*_,R=u*m-h*_,D=d*p-f*g,U=d*m-h*g,B=f*m-h*p,I=v*B-b*U+M*D+T*R-A*C+x*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/I;return t[0]=(o*B-l*U+c*D)*G,t[1]=(s*U-n*B-r*D)*G,t[2]=(g*x-p*A+m*T)*G,t[3]=(f*A-d*x-h*T)*G,t[4]=(l*R-a*B-c*C)*G,t[5]=(e*B-s*R+r*C)*G,t[6]=(p*M-_*x-m*b)*G,t[7]=(u*x-f*M+h*b)*G,t[8]=(a*U-o*R+c*S)*G,t[9]=(n*R-e*U-r*S)*G,t[10]=(_*A-g*M+m*v)*G,t[11]=(d*M-u*A-h*v)*G,t[12]=(o*C-a*D-l*S)*G,t[13]=(e*D-n*C+s*S)*G,t[14]=(g*b-_*T-p*v)*G,t[15]=(u*T-d*b+f*v)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,f=r*c,h=r*u,_=r*d,g=a*u,p=a*d,m=o*d,v=l*c,b=l*u,M=l*d,T=n.x,A=n.y,x=n.z;return s[0]=(1-(g+m))*T,s[1]=(h+M)*T,s[2]=(_-b)*T,s[3]=0,s[4]=(h-M)*A,s[5]=(1-(f+m))*A,s[6]=(p+v)*A,s[7]=0,s[8]=(_+b)*x,s[9]=(p-v)*x,s[10]=(1-(f+g))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=js.set(s[0],s[1],s[2]).length(),o=js.set(s[4],s[5],s[6]).length(),l=js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xn.copy(this);let c=1/a,u=1/o,d=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=u,Xn.elements[5]*=u,Xn.elements[6]*=u,Xn.elements[8]*=d,Xn.elements[9]*=d,Xn.elements[10]*=d,e.setFromRotationMatrix(Xn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Un,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),h=(n+s)/(n-s),_,g;if(l)_=r/(a-r),g=a*r/(a-r);else if(o===Un)_=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===da)_=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Un,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),h=-(n+s)/(n-s),_,g;if(l)_=1/(a-r),g=a/(a-r);else if(o===Un)_=-2/(a-r),g=-(a+r)/(a-r);else if(o===da)_=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},js=new q,Xn=new ce,Wg=new q(0,0,0),Xg=new q(1,1,1),Wi=new q,wo=new q,bn=new q,Ad=new ce,Rd=new ii,Ji=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ad.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ad,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rd.setFromEuler(this),this.setFromQuaternion(Rd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zg=0,Cd=new q,tr=new ii,vi=new ce,Ao=new q,jr=new q,qg=new q,Yg=new ii,Pd=new q(1,0,0),Id=new q(0,1,0),Dd=new q(0,0,1),Ld={type:"added"},Jg={type:"removed"},er={type:"childadded",child:null},Mu={type:"childremoved",child:null},mn=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new Ji,n=new ii,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new kt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.multiply(tr),this}rotateOnWorldAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.premultiply(tr),this}rotateX(t){return this.rotateOnAxis(Pd,t)}rotateY(t){return this.rotateOnAxis(Id,t)}rotateZ(t){return this.rotateOnAxis(Dd,t)}translateOnAxis(t,e){return Cd.copy(t).applyQuaternion(this.quaternion),this.position.add(Cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pd,t)}translateY(t){return this.translateOnAxis(Id,t)}translateZ(t){return this.translateOnAxis(Dd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ao.copy(t):Ao.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(jr,Ao,this.up):vi.lookAt(Ao,jr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(vi),this.quaternion.premultiply(tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ld),er.child=t,this.dispatchEvent(er),er.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jg),Mu.child=t,this.dispatchEvent(Mu),Mu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ld),er.child=t,this.dispatchEvent(er),er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,t,qg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,Yg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),h=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mn.DEFAULT_UP=new q(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kg={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),m=this._getHandJoint(c,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,_=.005;c.inputState.pinching&&f>h+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=h-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ti;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function Su(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=zg(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Su(a,r,t+1/3),this.g=Su(a,r,t),this.b=Su(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let n=kp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return Qt.workingToColorSpace(tn.copy(this),t),Math.round(te(tn.r*255,0,255))*65536+Math.round(te(tn.g*255,0,255))*256+Math.round(te(tn.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Tn){Qt.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(Ro);let n=_u(Xi.h,Ro.h,e),s=_u(Xi.s,Ro.s,e),r=_u(Xi.l,Ro.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Ht;Ht.NAMES=kp;var Es=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zn=new q,yi=new q,bu=new q,Mi=new q,nr=new q,ir=new q,Nd=new q,Eu=new q,Tu=new q,wu=new q,Au=new Me,Ru=new Me,Cu=new Me,Ei=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Zn.subVectors(t,e),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Zn.subVectors(s,e),yi.subVectors(n,e),bu.subVectors(t,e);let a=Zn.dot(Zn),o=Zn.dot(yi),l=Zn.dot(bu),c=yi.dot(yi),u=yi.dot(bu),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,h=(c*l-o*u)*f,_=(a*u-o*l)*f;return r.set(1-h-_,_,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(o,Mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Au.setScalar(0),Ru.setScalar(0),Cu.setScalar(0),Au.fromBufferAttribute(t,e),Ru.fromBufferAttribute(t,n),Cu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Au,r.x),a.addScaledVector(Ru,r.y),a.addScaledVector(Cu,r.z),a}static isFrontFacing(t,e,n,s){return Zn.subVectors(n,e),yi.subVectors(t,e),Zn.cross(yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Zn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;nr.subVectors(s,n),ir.subVectors(r,n),Eu.subVectors(t,n);let l=nr.dot(Eu),c=ir.dot(Eu);if(l<=0&&c<=0)return e.copy(n);Tu.subVectors(t,s);let u=nr.dot(Tu),d=ir.dot(Tu);if(u>=0&&d<=u)return e.copy(s);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(nr,a);wu.subVectors(t,r);let h=nr.dot(wu),_=ir.dot(wu);if(_>=0&&h<=_)return e.copy(r);let g=h*c-l*_;if(g<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(ir,o);let p=u*_-h*d;if(p<=0&&d-u>=0&&h-_>=0)return Nd.subVectors(r,s),o=(d-u)/(d-u+(h-_)),e.copy(s).addScaledVector(Nd,o);let m=1/(p+g+f);return a=g*m,o=f*m,e.copy(n).addScaledVector(nr,a).addScaledVector(ir,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Co.copy(n.boundingBox)),Co.applyMatrix4(t.matrixWorld),this.union(Co)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ta),Po.subVectors(this.max,ta),sr.subVectors(t.a,ta),rr.subVectors(t.b,ta),ar.subVectors(t.c,ta),Zi.subVectors(rr,sr),qi.subVectors(ar,rr),ys.subVectors(sr,ar);let e=[0,-Zi.z,Zi.y,0,-qi.z,qi.y,0,-ys.z,ys.y,Zi.z,0,-Zi.x,qi.z,0,-qi.x,ys.z,0,-ys.x,-Zi.y,Zi.x,0,-qi.y,qi.x,0,-ys.y,ys.x,0];return!Pu(e,sr,rr,ar,Po)||(e=[1,0,0,0,1,0,0,0,1],!Pu(e,sr,rr,ar,Po))?!1:(Io.crossVectors(Zi,qi),e=[Io.x,Io.y,Io.z],Pu(e,sr,rr,ar,Po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Si=[new q,new q,new q,new q,new q,new q,new q,new q],qn=new q,Co=new si,sr=new q,rr=new q,ar=new q,Zi=new q,qi=new q,ys=new q,ta=new q,Po=new q,Io=new q,Ms=new q;function Pu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ms.fromArray(i,r);let o=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),u=n.dot(Ms);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ue=new q,Do=new Vt,Qg=0,Ze=class extends ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dh,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=t!==void 0?yc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Do.fromBufferAttribute(this,e),Do.applyMatrix3(t),this.setXY(e,Do.x,Do.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Op(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bp(t,this.array)}};var ga=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xa=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pn=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},$g=new si,ea=new q,Iu=new q,Ri=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$g.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ea.subVectors(t,this.center);let e=ea.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ea,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Iu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ea.copy(t.center).add(Iu)),this.expandByPoint(ea.copy(t.center).sub(Iu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jg=0,Nn=new ce,Du=new mn,or=new q,En=new si,na=new si,Ve=new q,An=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bg(t)?xa:ga)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return Du.lookAt(t),Du.updateMatrix(),this.applyMatrix4(Du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];na.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(En.min,na.min),En.expandByPoint(Ve),Ve.addVectors(En.max,na.max),En.expandByPoint(Ve)):(En.expandByPoint(na.min),En.expandByPoint(na.max))}En.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ve.fromBufferAttribute(o,c),l&&(or.fromBufferAttribute(t,c),Ve.add(or)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new q,l[C]=new q;let u=new q,d=new q,f=new q,h=new Vt,_=new Vt,g=new Vt,p=new q,m=new q;function v(C,R,D){c[C]=c[R]=c[D]=1,u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,R),f.fromBufferAttribute(n,D),h.fromBufferAttribute(r,C),_.fromBufferAttribute(r,R),g.fromBufferAttribute(r,D),d.sub(u),f.sub(u),_.sub(h),g.sub(h);let U=1/(_.x*g.y-g.x*_.y);isFinite(U)&&(p.copy(d).multiplyScalar(g.y).addScaledVector(f,-_.y).multiplyScalar(U),m.copy(f).multiplyScalar(_.x).addScaledVector(d,-g.x).multiplyScalar(U),o[C].add(p),o[R].add(p),o[D].add(p),l[C].add(m),l[R].add(m),l[D].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,R=b.length;C<R;++C){let D=b[C],U=D.start,B=D.count;for(let I=U,G=U+B;I<G;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let M=new q,T=new q,A=new q,x=new q;function S(C){A.fromBufferAttribute(s,C),x.copy(A);let R=o[C];M.copy(R),M.sub(A.multiplyScalar(A.dot(R))).normalize(),T.crossVectors(x,R);let U=T.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,U)}for(let C=0,R=n.count;C<R;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,u=new q,d=new q;if(t)for(let f=0,h=t.count;f<h;f+=3){let _=t.getX(f+0),g=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,h=e.count;f<h;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),h=0,_=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?h=l[g]*o.data.stride+o.offset:h=l[g]*u;for(let m=0;m<u;m++)f[_++]=c[h++]}return new Ze(f,u,d)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=t(f,n);l.push(h)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ml=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dh,this.updateRanges=[],this.version=0,this.uuid=Ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ud(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ud(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ud(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ds()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ln=new q,va=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?yc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Op(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bp(t,this.data.array)}},Lu=new q,t0=new q,e0=new kt,Yn=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Lu.subVectors(n,e).cross(t0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Lu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||e0.getNormalMatrix(t),s=this.coplanarPoint(Lu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},n0=0,Ci=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=Pr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qu,this.blendDst=Yu,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jo,this.stencilZFail=jo,this.stencilZPass=jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},br=class extends Ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lr,ia=new q,cr=new q,ur=new q,hr=new Vt,sa=new Vt,zp=new ce,Lo=new q,ra=new q,No=new q,Fd=new Vt,Nu=new Vt,Od=new Vt,ya=class extends mn{constructor(t=new br){if(super(),this.isSprite=!0,this.type="Sprite",lr===void 0){lr=new An;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ml(e,5);lr.setIndex([0,1,2,0,2,3]),lr.setAttribute("position",new va(n,3,0,!1)),lr.setAttribute("uv",new va(n,2,3,!1))}this.geometry=lr,this.material=t,this.center=new Vt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Bt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cr.setFromMatrixScale(this.matrixWorld),zp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ur.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cr.multiplyScalar(-ur.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Uo(Lo.set(-.5,-.5,0),ur,a,cr,s,r),Uo(ra.set(.5,-.5,0),ur,a,cr,s,r),Uo(No.set(.5,.5,0),ur,a,cr,s,r),Fd.set(0,0),Nu.set(1,0),Od.set(1,1);let o=t.ray.intersectTriangle(Lo,ra,No,!1,ia);if(o===null&&(Uo(ra.set(-.5,.5,0),ur,a,cr,s,r),Nu.set(0,1),o=t.ray.intersectTriangle(Lo,No,ra,!1,ia),o===null))return;let l=t.ray.origin.distanceTo(ia);l<t.near||l>t.far||e.push({distance:l,point:ia.clone(),uv:Ei.getInterpolation(ia,Lo,ra,No,Fd,Nu,Od,new Vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Uo(i,t,e,n,s,r){hr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(sa.x=r*hr.x-s*hr.y,sa.y=s*hr.x+r*hr.y):sa.copy(hr),i.copy(t),i.x+=sa.x,i.y+=sa.y,i.applyMatrix4(zp)}var bi=new q,Uu=new q,Fo=new q,Oo=new q,Ma=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uu.copy(t).add(e).multiplyScalar(.5),Fo.copy(e).sub(t).normalize(),Oo.copy(this.origin).sub(Uu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Fo),o=Oo.dot(this.direction),l=-Oo.dot(Fo),c=Oo.lengthSq(),u=Math.abs(1-a*a),d,f,h,_;if(u>0)if(d=a*l-o,f=a*o-l,_=r*u,d>=0)if(f>=-_)if(f<=_){let g=1/u;d*=g,f*=g,h=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-r,-l),r),h=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Uu).addScaledVector(Fo,f),h}intersectSphere(t,e){if(t.radius<0)return null;bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,f=t.y-a.y,h=t.z-a.z,_=e.x-a.x,g=e.y-a.y,p=e.z-a.z,m=n.x-a.x,v=n.y-a.y,b=n.z-a.z,M=Math.abs(l),T=Math.abs(c),A=Math.abs(u),x,S,C,R,D,U,B,I,G,Y,V,nt;if(M>=T&&M>=A?(C=l,U=d,G=_,nt=m,l>=0?(x=c,S=u,R=f,D=h,B=g,I=p,Y=v,V=b):(x=u,S=c,R=h,D=f,B=p,I=g,Y=b,V=v)):T>=A?(C=c,U=f,G=g,nt=v,c>=0?(x=u,S=l,R=h,D=d,B=p,I=_,Y=b,V=m):(x=l,S=u,R=d,D=h,B=_,I=p,Y=m,V=b)):(C=u,U=h,G=p,nt=b,u>=0?(x=l,S=c,R=d,D=f,B=_,I=g,Y=m,V=v):(x=c,S=l,R=f,D=d,B=g,I=_,Y=v,V=m)),C===0)return null;let K=x/C,tt=S/C,it=1/C,ot=R-K*U,xt=D-tt*U,Z=B-K*G,ct=I-tt*G,mt=Y-K*nt,yt=V-tt*nt,dt=mt*ct-yt*Z,It=ot*yt-xt*mt,oe=Z*xt-ct*ot;if(s){if(dt<0||It<0||oe<0)return null}else if((dt<0||It<0||oe<0)&&(dt>0||It>0||oe>0))return null;let wt=dt+It+oe;if(wt===0)return null;let Xt=it*(dt*U+It*G+oe*nt);return(wt>0?Xt<0:Xt>0)?null:this.at(Xt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Er=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bd=new ce,Ss=new Ma,Bo=new Ri,kd=new q,ko=new q,zo=new q,Vo=new q,Fu=new q,Go=new q,zd=new q,Ho=new q,_n=class extends mn{constructor(t=new An,e=new Er){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(Fu.fromBufferAttribute(d,t),a?Go.addScaledVector(Fu,u):Go.addScaledVector(Fu.sub(e),u))}e.add(Go)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(Bo.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Bo,kd)===null||Ss.origin.distanceToSquared(kd)>(t.far-t.near)**2))&&(Bd.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(Bd),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=f.length;_<g;_++){let p=f[_],m=a[p.materialIndex],v=Math.max(p.start,h.start),b=Math.min(o.count,Math.min(p.start+p.count,h.start+h.count));for(let M=v,T=b;M<T;M+=3){let A=o.getX(M),x=o.getX(M+1),S=o.getX(M+2);s=Wo(this,m,t,n,c,u,d,A,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,h.start),g=Math.min(o.count,h.start+h.count);for(let p=_,m=g;p<m;p+=3){let v=o.getX(p),b=o.getX(p+1),M=o.getX(p+2);s=Wo(this,a,t,n,c,u,d,v,b,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,g=f.length;_<g;_++){let p=f[_],m=a[p.materialIndex],v=Math.max(p.start,h.start),b=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let M=v,T=b;M<T;M+=3){let A=M,x=M+1,S=M+2;s=Wo(this,m,t,n,c,u,d,A,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let p=_,m=g;p<m;p+=3){let v=p,b=p+1,M=p+2;s=Wo(this,a,t,n,c,u,d,v,b,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function i0(i,t,e,n,s,r,a,o){let l;if(t.side===un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ji,o),l===null)return null;Ho.copy(o),Ho.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ho);return c<e.near||c>e.far?null:{distance:c,point:Ho.clone(),object:i}}function Wo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ko),i.getVertexPosition(l,zo),i.getVertexPosition(c,Vo);let u=i0(i,t,e,n,ko,zo,Vo,zd);if(u){let d=new q;Ei.getBarycoord(zd,ko,zo,Vo,d),s&&(u.uv=Ei.getInterpolatedAttribute(s,o,l,c,d,new Vt)),r&&(u.uv1=Ei.getInterpolatedAttribute(r,o,l,c,d,new Vt)),a&&(u.normal=Ei.getInterpolatedAttribute(a,o,l,c,d,new q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new q,materialIndex:0};Ei.getNormal(ko,zo,Vo,f.normal),u.face=f,u.barycoord=d}return u}var Sa=class extends qe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ge,u=Ge,d,f){super(null,a,o,l,c,u,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ts=class extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fr=new ce,Vd=new ce,Xo=[],Gd=new si,s0=new ce,aa=new _n,oa=new Ri,ba=class extends _n{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,s0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fr),Gd.copy(t.boundingBox).applyMatrix4(fr),this.boundingBox.union(Gd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fr),oa.copy(t.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(oa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(n),t.ray.intersectsSphere(oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fr),Vd.multiplyMatrices(n,fr),aa.matrixWorld=Vd,aa.raycast(t,Xo);for(let a=0,o=Xo.length;a<o;a++){let l=Xo[a];l.instanceId=r,l.object=this,e.push(l)}Xo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sa(new Float32Array(s*this.count),s,this.count,zl,On));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bs=new Ri,r0=new Vt(.5,.5),Zo=new q,ws=class{constructor(t=new Yn,e=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],f=r[6],h=r[7],_=r[8],g=r[9],p=r[10],m=r[11],v=r[12],b=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,h-u,m-_,T-v).normalize(),s[1].setComponents(c+a,h+u,m+_,T+v).normalize(),s[2].setComponents(c+o,h+d,m+g,T+b).normalize(),s[3].setComponents(c-o,h-d,m-g,T-b).normalize(),n)s[4].setComponents(l,f,p,M).normalize(),s[5].setComponents(c-l,h-f,m-p,T-M).normalize();else if(s[4].setComponents(c-l,h-f,m-p,T-M).normalize(),e===Un)s[5].setComponents(c+l,h+f,m+p,T+M).normalize();else if(e===da)s[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=r0.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Zo.x=s.normal.x>0?t.max.x:t.min.x,Zo.y=s.normal.y>0?t.max.y:t.min.y,Zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hd=new ce,_l=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Hd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ws),n[s].setFromProjectionMatrix(Hd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ws),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var As=class extends Ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},gl=new q,xl=new q,Wd=new ce,la=new Ma,qo=new Ri,Ou=new q,Xd=new q,Tr=class extends mn{constructor(t=new An,e=new As){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)gl.fromBufferAttribute(e,s-1),xl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=gl.distanceTo(xl);t.setAttribute("lineDistance",new pn(n,1))}else Nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,t.ray.intersectsSphere(qo)===!1)return;Wd.copy(s).invert(),la.copy(t.ray).applyMatrix4(Wd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let h=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let g=h,p=_-1;g<p;g+=c){let m=u.getX(g),v=u.getX(g+1),b=Yo(this,t,la,l,m,v,g);b&&e.push(b)}if(this.isLineLoop){let g=u.getX(_-1),p=u.getX(h),m=Yo(this,t,la,l,g,p,_-1);m&&e.push(m)}}else{let h=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let g=h,p=_-1;g<p;g+=c){let m=Yo(this,t,la,l,g,g+1,g);m&&e.push(m)}if(this.isLineLoop){let g=Yo(this,t,la,l,_-1,h,_-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(gl.fromBufferAttribute(o,s),xl.fromBufferAttribute(o,r),e.distanceSqToSegment(gl,xl,Ou,Xd)>n)return;Ou.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ou);if(!(c<t.near||c>t.far))return{distance:c,point:Xd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Zd=new q,qd=new q,Ea=class extends Tr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Zd.fromBufferAttribute(e,s),qd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zd.distanceTo(qd);t.setAttribute("lineDistance",new pn(n,1))}else Nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ta=class extends qe{constructor(t=[],e=Ps,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Pi=class extends qe{constructor(t,e,n=Jn,s,r,a,o=Ge,l=Ge,c,u=Ai,d=1){if(u!==Ai&&u!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wa=class extends Pi{constructor(t,e=Jn,n=Ps,s,r,a=Ge,o=Ge,l,c=Ai){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Aa=class extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},wr=class i extends An{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],f=0,h=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pn(c,3)),this.setAttribute("normal",new pn(u,3)),this.setAttribute("uv",new pn(d,2));function _(g,p,m,v,b,M,T,A,x,S,C){let R=M/x,D=T/S,U=M/2,B=T/2,I=A/2,G=x+1,Y=S+1,V=0,nt=0,K=new q;for(let tt=0;tt<Y;tt++){let it=tt*D-B;for(let ot=0;ot<G;ot++){let xt=ot*R-U;K[g]=xt*v,K[p]=it*b,K[m]=I,c.push(K.x,K.y,K.z),K[g]=0,K[p]=0,K[m]=A>0?1:-1,u.push(K.x,K.y,K.z),d.push(ot/x),d.push(1-tt/S),V+=1}}for(let tt=0;tt<S;tt++)for(let it=0;it<x;it++){let ot=f+it+G*tt,xt=f+it+G*(tt+1),Z=f+(it+1)+G*(tt+1),ct=f+(it+1)+G*tt;l.push(ot,xt,ct),l.push(xt,Z,ct),nt+=6}o.addGroup(h,nt,C),h+=nt,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ri=class i extends An{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=t/o,f=e/l,h=[],_=[],g=[],p=[];for(let m=0;m<u;m++){let v=m*f-a;for(let b=0;b<c;b++){let M=b*d-r;_.push(M,-v,0),g.push(0,0,1),p.push(b/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let b=v+c*m,M=v+c*(m+1),T=v+1+c*(m+1),A=v+1+c*m;h.push(b,M,A),h.push(M,T,A)}this.setIndex(h),this.setAttribute("position",new pn(_,3)),this.setAttribute("normal",new pn(g,3)),this.setAttribute("uv",new pn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Yd(s))s.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Yd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=Ls(i[e]);for(let s in n)t[s]=n[s]}return t}function Yd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function a0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var Vp={clone:Ls,merge:en},o0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o0,this.fragmentShader=l0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=a0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},vl=class extends Fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var yl=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ml=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function dr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Jo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sl=class extends Ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ku,endingEnd:ku}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zu:r=t,o=2*e-n;break;case Vu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zu:a=t,l=2*n-e;break;case Vu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,_=(n-e)/(s-e),g=_*_,p=g*_,m=-f*p+2*f*g-f*_,v=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*_+1,b=(-1-h)*p+(1.5+h)*g+.5*_,M=h*p-h*g;for(let T=0;T!==o;++T)r[T]=m*a[u+T]+v*a[c+T]+b*a[l+T]+M*a[d+T];return r}},bl=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),d=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*u;return r}},El=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tl=class extends Ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let _=(n-e)/(s-e),g=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*g+a[l+p]*_;return r}let f=o*2,h=t-1;for(let _=0;_!==o;++_){let g=a[c+_],p=a[l+_],m=h*f+_*2,v=d[m],b=d[m+1],M=t*f+_*2,T=u[M],A=u[M+1],x=u0(n,e,v,T,s);r[_]=Gp(x,g,b,A,p)}return r}};function Gp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function c0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function u0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Gp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=c0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=dr(e,this.TimeBufferType),this.values=dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:dr(t.times,Array),values:dr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Jo(t.settings)&&(n.settings={inTangents:dr(t.settings.inTangents,Array),outTangents:dr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Tl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ua:e=this.InterpolantFactoryMethodDiscrete;break;case ul:e=this.InterpolantFactoryMethodLinear;break;case $o:e=this.InterpolantFactoryMethodSmooth;break;case Bu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return $o;case this.InterpolantFactoryMethodBezier:return Bu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Jo(this.settings)&&(Jd(this.settings.inTangents,t),Jd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Jo(this.settings)&&(Kd(this.settings.inTangents,t),Kd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Bt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&kg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$o,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,f=d-n,h=d+n;for(let _=0;_!==n;++_){let g=e[d+_];if(g!==e[f+_]||g!==e[h+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let h=0;h!==n;++h)e[f+h]=e[d+h]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Jo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Kd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=ul;var Qi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=ua;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};wl.prototype.ValueTypeName="color";var Al=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Al.prototype.ValueTypeName="number";var Rl=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)ii.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ra=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Rn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=ua;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Cl.prototype.ValueTypeName="vector";var tl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Qd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Qd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Qd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Pl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],_=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hp=new Pl,Ar=class{constructor(t){this.manager=t!==void 0?t:Hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ar.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=new WeakMap,Il=class extends Ar{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=tl.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=pr.get(a);d===void 0&&(d=[],pr.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=vr("img");function l(){u(),e&&e(this);let d=pr.get(this)||[];for(let f=0;f<d.length;f++){let h=d[f];h.onLoad&&h.onLoad(this)}pr.delete(this),r.manager.itemEnd(t)}function c(d){u(),s&&s(d),tl.remove(`image:${t}`);let f=pr.get(this)||[];for(let h=0;h<f.length;h++){let _=f[h];_.onError&&_.onError(d)}pr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),tl.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ca=class extends Ar{constructor(t){super(t)}load(t,e,n,s){let r=new qe,a=new Il(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Ko=new q,Qo=new ii,ti=new q,Pa=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ko,Qo,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Qo,ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ko,Qo,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Qo,ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yi=new q,$d=new Vt,jd=new Vt,Xe=class extends Pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=hl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hl*2*Math.atan(Math.tan(mu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,$d,jd),e.subVectors(jd,$d)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Dl=class extends Pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var mr=-90,_r=1,Rr=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(mr,_r,t,e);s.layers=this.layers,this.add(s);let r=new Xe(mr,_r,t,e);r.layers=this.layers,this.add(r);let a=new Xe(mr,_r,t,e);a.layers=this.layers,this.add(a);let o=new Xe(mr,_r,t,e);o.layers=this.layers,this.add(o);let l=new Xe(mr,_r,t,e);l.layers=this.layers,this.add(l);let c=new Xe(mr,_r,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===da)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,f,h),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ll=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _h="\\[\\]\\.:\\/",h0=new RegExp("["+_h+"]","g"),gh="[^"+_h+"]",f0="[^"+_h.replace("\\.","")+"]",d0=/((?:WC+[\/:])*)/.source.replace("WC",gh),p0=/(WCOD+)?/.source.replace("WCOD",f0),m0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gh),_0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gh),g0=new RegExp("^"+d0+p0+m0+_0+"$"),x0=["material","materials","bones","map"],Gu=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(h0,"")}static parseTrackName(t){let e=g0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);x0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Gu;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k1=new Float32Array(1);var Hu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function xh(i,t,e,n){let s=v0(n);switch(e){case oh:return i*t;case zl:return i*t/s.components*s.byteLength;case Vl:return i*t/s.components*s.byteLength;case es:return i*t*2/s.components*s.byteLength;case Gl:return i*t*2/s.components*s.byteLength;case lh:return i*t*3/s.components*s.byteLength;case Qn:return i*t*4/s.components*s.byteLength;case Hl:return i*t*4/s.components*s.byteLength;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xl:case ql:return Math.max(i,16)*Math.max(t,8)/4;case Wl:case Zl:return Math.max(i,8)*Math.max(t,8)/2;case Yl:case Jl:case Ql:case $l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Kl:case Ba:case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pc:case mc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gc:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ka:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function v0(i){switch(i){case Cn:case ih:return{byteLength:1,components:1};case Dr:case sh:case Kn:return{byteLength:2,components:1};case Bl:case kl:return{byteLength:2,components:4};case Jn:case Ol:case On:return{byteLength:4,components:1};case rh:case ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function M0(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((h,_)=>h.start-_.start);let f=0;for(let h=1;h<d.length;h++){let _=d[f],g=d[h];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let h=0,_=d.length;h<_;h++){let g=d[h];i.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b0=`#ifdef USE_ALPHAHASH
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
#endif`,E0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R0=`#ifdef USE_AOMAP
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
#endif`,C0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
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
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U0=`#ifdef USE_IRIDESCENCE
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
#endif`,F0=`#ifdef USE_BUMPMAP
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,X0=`#define PI 3.141592653589793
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
} // validated`,Z0=`vec3 transformedNormal = objectNormal;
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
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",$0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j0=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lx=`#ifdef USE_GRADIENTMAP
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
}`,cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dx=`#ifdef USE_ENVMAP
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
#endif`,px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xx=`PhysicalMaterial material;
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
#endif`,vx=`uniform sampler2D dfgLUT;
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
}`,yx=`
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
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ix=`#if defined( USE_POINTS_UV )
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
#endif`,Dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ux=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`#ifdef USE_MORPHTARGETS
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
#endif`,Bx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wx=`#ifdef USE_NORMALMAP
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
#endif`,Xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ev=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,av=`float getShadowMask() {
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
}`,ov=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lv=`#ifdef USE_SKINNING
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
#endif`,cv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uv=`#ifdef USE_SKINNING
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
#endif`,hv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mv=`#ifdef USE_TRANSMISSION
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
#endif`,_v=`#ifdef USE_TRANSMISSION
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sv=`uniform sampler2D t2D;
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ev=`uniform float backgroundBlurriness;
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`#include <common>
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
}`,Rv=`#if DEPTH_PACKING == 3200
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
}`,Cv=`#define DISTANCE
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
}`,Pv=`#define DISTANCE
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`uniform float scale;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Uv=`#include <common>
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Ov=`#define LAMBERT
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
}`,Bv=`#define LAMBERT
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
}`,kv=`#define MATCAP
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
}`,zv=`#define MATCAP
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
}`,Vv=`#define NORMAL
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
}`,Gv=`#define NORMAL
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
}`,Hv=`#define PHONG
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
}`,Wv=`#define PHONG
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
}`,Xv=`#define STANDARD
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
}`,Zv=`#define STANDARD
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
}`,qv=`#define TOON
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
}`,Yv=`#define TOON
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
}`,Jv=`uniform float size;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,Qv=`#include <common>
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
}`,$v=`uniform vec3 color;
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
}`,jv=`uniform float rotation;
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
}`,ty=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:S0,alphahash_pars_fragment:b0,alphamap_fragment:E0,alphamap_pars_fragment:T0,alphatest_fragment:w0,alphatest_pars_fragment:A0,aomap_fragment:R0,aomap_pars_fragment:C0,batching_pars_vertex:P0,batching_vertex:I0,begin_vertex:D0,beginnormal_vertex:L0,bsdfs:N0,iridescence_fragment:U0,bumpmap_pars_fragment:F0,clipping_planes_fragment:O0,clipping_planes_pars_fragment:B0,clipping_planes_pars_vertex:k0,clipping_planes_vertex:z0,color_fragment:V0,color_pars_fragment:G0,color_pars_vertex:H0,color_vertex:W0,common:X0,defaultnormal_vertex:Z0,displacementmap_pars_vertex:q0,displacementmap_vertex:Y0,emissivemap_fragment:J0,emissivemap_pars_fragment:K0,colorspace_fragment:Q0,colorspace_pars_fragment:$0,envmap_fragment:j0,envmap_common_pars_fragment:tx,envmap_pars_fragment:ex,envmap_pars_vertex:nx,envmap_physical_pars_fragment:dx,envmap_vertex:ix,fog_vertex:sx,fog_pars_vertex:rx,fog_fragment:ax,fog_pars_fragment:ox,gradientmap_pars_fragment:lx,lightmap_pars_fragment:cx,lights_lambert_fragment:ux,lights_lambert_pars_fragment:hx,lights_pars_begin:fx,lights_toon_fragment:px,lights_toon_pars_fragment:mx,lights_phong_fragment:_x,lights_phong_pars_fragment:gx,lights_physical_fragment:xx,lights_physical_pars_fragment:vx,lights_fragment_begin:yx,lights_fragment_maps:Mx,lights_fragment_end:Sx,lightprobes_pars_fragment:bx,logdepthbuf_fragment:Ex,logdepthbuf_pars_fragment:Tx,logdepthbuf_pars_vertex:wx,logdepthbuf_vertex:Ax,map_fragment:Rx,map_pars_fragment:Cx,map_particle_fragment:Px,map_particle_pars_fragment:Ix,metalnessmap_fragment:Dx,metalnessmap_pars_fragment:Lx,morphinstance_vertex:Nx,morphcolor_vertex:Ux,morphnormal_vertex:Fx,morphtarget_pars_vertex:Ox,morphtarget_vertex:Bx,normal_fragment_begin:kx,normal_fragment_maps:zx,normal_pars_fragment:Vx,normal_pars_vertex:Gx,normal_vertex:Hx,normalmap_pars_fragment:Wx,clearcoat_normal_fragment_begin:Xx,clearcoat_normal_fragment_maps:Zx,clearcoat_pars_fragment:qx,iridescence_pars_fragment:Yx,opaque_fragment:Jx,packing:Kx,premultiplied_alpha_fragment:Qx,project_vertex:$x,dithering_fragment:jx,dithering_pars_fragment:tv,roughnessmap_fragment:ev,roughnessmap_pars_fragment:nv,shadowmap_pars_fragment:iv,shadowmap_pars_vertex:sv,shadowmap_vertex:rv,shadowmask_pars_fragment:av,skinbase_vertex:ov,skinning_pars_vertex:lv,skinning_vertex:cv,skinnormal_vertex:uv,specularmap_fragment:hv,specularmap_pars_fragment:fv,tonemapping_fragment:dv,tonemapping_pars_fragment:pv,transmission_fragment:mv,transmission_pars_fragment:_v,uv_pars_fragment:gv,uv_pars_vertex:xv,uv_vertex:vv,worldpos_vertex:yv,background_vert:Mv,background_frag:Sv,backgroundCube_vert:bv,backgroundCube_frag:Ev,cube_vert:Tv,cube_frag:wv,depth_vert:Av,depth_frag:Rv,distance_vert:Cv,distance_frag:Pv,equirect_vert:Iv,equirect_frag:Dv,linedashed_vert:Lv,linedashed_frag:Nv,meshbasic_vert:Uv,meshbasic_frag:Fv,meshlambert_vert:Ov,meshlambert_frag:Bv,meshmatcap_vert:kv,meshmatcap_frag:zv,meshnormal_vert:Vv,meshnormal_frag:Gv,meshphong_vert:Hv,meshphong_frag:Wv,meshphysical_vert:Xv,meshphysical_frag:Zv,meshtoon_vert:qv,meshtoon_frag:Yv,points_vert:Jv,points_frag:Kv,shadow_vert:Qv,shadow_frag:$v,sprite_vert:jv,sprite_frag:ty},Mt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},ci={basic:{uniforms:en([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:en([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:en([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:en([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:en([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:en([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:en([Mt.points,Mt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:en([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:en([Mt.common,Mt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:en([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:en([Mt.sprite,Mt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:en([Mt.common,Mt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:en([Mt.lights,Mt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};ci.physical={uniforms:en([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Mc={r:0,b:0,g:0},ey=new ce,fm=new kt;fm.set(-1,0,0,0,1,0,0,0,1);function ny(i,t,e,n,s,r){let a=new Ht(0),o=s===!0?0:1,l,c,u=null,d=0,f=null;function h(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let M=v.backgroundBlurriness>0;b=t.get(b,M)}return b}function _(v){let b=!1,M=h(v);M===null?p(a,o):M&&M.isColor&&(p(M,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,b){let M=h(b);M&&M.isCubeTexture?(c===void 0&&(c=new _n(new wr(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Ls(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ey.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fm),c.material.toneMapped=Qt.getTransfer(M.colorSpace)!==ae,(u!==M||d!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new _n(new ri(2,2),new Fn({name:"BackgroundMaterial",uniforms:Ls(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(M.colorSpace)!==ae,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,b){v.getRGB(Mc,mh(i)),e.buffers.color.setClear(Mc.r,Mc.g,Mc.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:_,addToRenderList:g,dispose:m}}function iy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(D,U,B,I,G){let Y=!1,V=d(D,I,B,U);r!==V&&(r=V,c(r.object)),Y=h(D,I,B,G),Y&&_(D,I,B,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(D,U,B,I),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function d(D,U,B,I){let G=I.wireframe===!0,Y=n[U.id];Y===void 0&&(Y={},n[U.id]=Y);let V=D.isInstancedMesh===!0?D.id:0,nt=Y[V];nt===void 0&&(nt={},Y[V]=nt);let K=nt[B.id];K===void 0&&(K={},nt[B.id]=K);let tt=K[G];return tt===void 0&&(tt=f(l()),K[G]=tt),tt}function f(D){let U=[],B=[],I=[];for(let G=0;G<e;G++)U[G]=0,B[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:I,object:D,attributes:{},index:null}}function h(D,U,B,I){let G=r.attributes,Y=U.attributes,V=0,nt=B.getAttributes();for(let K in nt)if(nt[K].location>=0){let it=G[K],ot=Y[K];if(ot===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(ot=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(ot=D.instanceColor)),it===void 0||it.attribute!==ot||ot&&it.data!==ot.data)return!0;V++}return r.attributesNum!==V||r.index!==I}function _(D,U,B,I){let G={},Y=U.attributes,V=0,nt=B.getAttributes();for(let K in nt)if(nt[K].location>=0){let it=Y[K];it===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(it=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(it=D.instanceColor));let ot={};ot.attribute=it,it&&it.data&&(ot.data=it.data),G[K]=ot,V++}r.attributes=G,r.attributesNum=V,r.index=I}function g(){let D=r.newAttributes;for(let U=0,B=D.length;U<B;U++)D[U]=0}function p(D){m(D,0)}function m(D,U){let B=r.newAttributes,I=r.enabledAttributes,G=r.attributeDivisors;B[D]=1,I[D]===0&&(i.enableVertexAttribArray(D),I[D]=1),G[D]!==U&&(i.vertexAttribDivisor(D,U),G[D]=U)}function v(){let D=r.newAttributes,U=r.enabledAttributes;for(let B=0,I=U.length;B<I;B++)U[B]!==D[B]&&(i.disableVertexAttribArray(B),U[B]=0)}function b(D,U,B,I,G,Y,V){V===!0?i.vertexAttribIPointer(D,U,B,G,Y):i.vertexAttribPointer(D,U,B,I,G,Y)}function M(D,U,B,I){g();let G=I.attributes,Y=B.getAttributes(),V=U.defaultAttributeValues;for(let nt in Y){let K=Y[nt];if(K.location>=0){let tt=G[nt];if(tt===void 0&&(nt==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),nt==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor)),tt!==void 0){let it=tt.normalized,ot=tt.itemSize,xt=t.get(tt);if(xt===void 0)continue;let Z=xt.buffer,ct=xt.type,mt=xt.bytesPerElement,yt=ct===i.INT||ct===i.UNSIGNED_INT||tt.gpuType===Ol;if(tt.isInterleavedBufferAttribute){let dt=tt.data,It=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,oe=tt.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let wt=0;wt<K.locationSize;wt++)m(K.location+wt,dt.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let wt=0;wt<K.locationSize;wt++)p(K.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let wt=0;wt<K.locationSize;wt++)b(K.location+wt,ot/K.locationSize,ct,it,It*mt,(oe+ot/K.locationSize*wt)*mt,yt)}else{if(tt.isInstancedBufferAttribute){for(let dt=0;dt<K.locationSize;dt++)m(K.location+dt,tt.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let dt=0;dt<K.locationSize;dt++)p(K.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let dt=0;dt<K.locationSize;dt++)b(K.location+dt,ot/K.locationSize,ct,it,ot*mt,ot/K.locationSize*dt*mt,yt)}}else if(V!==void 0){let it=V[nt];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(K.location,it);break;case 3:i.vertexAttrib3fv(K.location,it);break;case 4:i.vertexAttrib4fv(K.location,it);break;default:i.vertexAttrib1fv(K.location,it)}}}}v()}function T(){C();for(let D in n){let U=n[D];for(let B in U){let I=U[B];for(let G in I){let Y=I[G];for(let V in Y)u(Y[V].object),delete Y[V];delete I[G]}}delete n[D]}}function A(D){if(n[D.id]===void 0)return;let U=n[D.id];for(let B in U){let I=U[B];for(let G in I){let Y=I[G];for(let V in Y)u(Y[V].object),delete Y[V];delete I[G]}}delete n[D.id]}function x(D){for(let U in n){let B=n[U];for(let I in B){let G=B[I];if(G[D.id]===void 0)continue;let Y=G[D.id];for(let V in Y)u(Y[V].object),delete Y[V];delete G[D.id]}}}function S(D){for(let U in n){let B=n[U],I=D.isInstancedMesh===!0?D.id:0,G=B[I];if(G!==void 0){for(let Y in G){let V=G[Y];for(let nt in V)u(V[nt].object),delete V[nt];delete G[Y]}delete B[I],Object.keys(B).length===0&&delete n[U]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:p,disableUnusedAttributes:v}}function sy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ry(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Qn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Cn&&x!==On&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Nt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,maxSamples:T,samples:A}}function ay(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Yn,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||n!==0||s;return s=f,n=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,h){let _=d.clippingPlanes,g=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||_===null||_.length===0||r&&!p)r?u(null):c();else{let v=r?0:n,b=v*4,M=m.clippingState||null;l.value=M,M=u(_,f,b,h);for(let T=0;T!==b;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,h,_){let g=d!==null?d.length:0,p=null;if(g!==0){if(p=l.value,_!==!0||p===null){let m=h+g*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,M=h;b!==g;++b,M+=4)a.copy(d[b]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}var Ga=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ta(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wr(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Rs});r.uniforms.tEquirect.value=e;let a=new _n(s,r),o=e.minFilter;return e.minFilter===Ii&&(e.minFilter=cn),new Rr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Wp=256,oy=3,ly=20,dm=256,pm=16,cy=3,uy=new q,hy=new Ht,bc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Rr(1,10,null),this._boxMesh=new _n(new wr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=uy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,_=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(hy));let p=new Rr(n,s,u);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=_,t.background=g,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wp,Fp(t))}_fromTexture(t,e){t.mapping===Ps||t.mapping===Ir?this._setSize(t.image.length===0?Wp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xp(t,!1,!1),n=Math.log2(t)-oy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ps||t.mapping===Ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=qp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fy(),this._integrationMaterial=dy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-cy)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(dm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=py());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Xp(i,t,e){return new Ga(i,{minFilter:Ii,generateMipmaps:t,type:Kn,colorSpace:ha,depthBuffer:e})}function Ha(i,t,e){return new Fn({name:i,uniforms:t,vertexShader:Wt.cube_vert,fragmentShader:e,side:un,blending:Rs,depthTest:!1,depthWrite:!1})}function fy(){return Ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dm}u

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
	`)}function dy(){return Ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pm}},`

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
	`)}function py(){return Ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ly}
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
	`)}function Zp(){return Ha("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qp(){return Ha("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function my(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,h=!1){return f==null?null:h?a(f):r(f)}function r(f){if(f&&f.isTexture){let h=f.mapping;if(h===Nl||h===Ul)if(t.has(f)){let _=t.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let g=new Ga(_.height);return g.fromEquirectangularTexture(i,f),t.set(f,g),f.addEventListener("dispose",c),o(g.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,_=h===Nl||h===Ul,g=h===Ps||h===Ir;if(_||g){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new bc(i)),p=_?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return _&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new bc(i)),p=_?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,h){return h===Nl?f.mapping=Ps:h===Ul&&(f.mapping=Ir),f}function l(f){let h=0,_=6;for(let g=0;g<_;g++)f[g]!==void 0&&h++;return h===_}function c(f){let h=f.target;h.removeEventListener("dispose",c);let _=t.get(h);_!==void 0&&(t.delete(h),_.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let _=e.get(h);_!==void 0&&(e.delete(h),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function _y(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ca("WebGLRenderer: "+n+" extension not supported."),s}}}function gy(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let g=r.get(_);g&&(t.remove(g),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function u(_){let g=_.attributes;for(let p in g)t.update(g[p],i.ARRAY_BUFFER)}function d(_){let g=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let v=g!==null?g.array.length:p.array.length/3-1,b=p.count>=65535?xa:ga,M=new b(Math.ceil(v/3)*6,1),T=M.array;if(g!==null){let x=g.array;m=g.version;for(let S=0,C=0;S<v;S+=3){let R=x[S+0],D=x[S+1],U=x[S+2];T[C++]=R,T[C++]=D,T[C++]=D,T[C++]=U,T[C++]=U,T[C++]=R}}else{m=p.version;for(let x=0,S=0;x<v;x+=3){let C=x+0,R=x+1,D=x+2;T[S++]=C,T[S++]=R,T[S++]=R,T[S++]=D,T[S++]=D,T[S++]=C}}M.version=m;let A=r.get(_);A&&t.remove(A),r.set(_,M)}function f(_){let g=r.get(_);if(g){let p=_.index;p!==null&&g.version<p.version&&d(_)}else d(_);return r.get(_)}function h(){for(let _ in s){let g=s[_].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function xy(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,h){h!==0&&(i.drawElementsInstanced(n,f,r,d*a,h),e.update(f,n,h))}function u(d,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,h);let g=0;for(let p=0;p<h;p++)g+=f[p];e.update(g,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function vy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Bt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function yy(i,t,e){let n=new WeakMap,s=new Me;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==d){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;h===!0&&(b=1),_===!0&&(b=2),g===!0&&(b=3);let M=o.attributes.position.count*b,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*T*4*d),x=new ma(A,M,T,d);x.type=On,x.needsUpdate=!0;let S=b*4;for(let R=0;R<d;R++){let D=p[R],U=m[R],B=v[R],I=M*T*4*R;for(let G=0;G<D.count;G++){let Y=G*S;h===!0&&(s.fromBufferAttribute(D,G),A[I+Y+0]=s.x,A[I+Y+1]=s.y,A[I+Y+2]=s.z,A[I+Y+3]=0),_===!0&&(s.fromBufferAttribute(U,G),A[I+Y+4]=s.x,A[I+Y+5]=s.y,A[I+Y+6]=s.z,A[I+Y+7]=0),g===!0&&(s.fromBufferAttribute(B,G),A[I+Y+8]=s.x,A[I+Y+9]=s.y,A[I+Y+10]=s.z,A[I+Y+11]=B.itemSize===4?s.w:1)}}f={count:d,texture:x,size:new Vt(M,T)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let h=0;for(let g=0;g<c.length;g++)h+=c[g];let _=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function My(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Sy={[Ku]:"LINEAR_TONE_MAPPING",[Da]:"REINHARD_TONE_MAPPING",[Qu]:"CINEON_TONE_MAPPING",[$u]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[ju]:"CUSTOM_TONE_MAPPING"};function by(i,t,e,n,s,r){let a=new wn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new An;u.setAttribute("position",new pn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new pn([0,2,0,0,2,0],2));let d=new vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new _n(u,d),h=new Dl(-1,1,1,-1,0,1),_=null,g=null,p=!1,m,v=null,b=[],M=!1;this.setSize=function(T,A){a.setSize(T,A),o!==null&&o.setSize(T,A),l!==null&&l.setSize(T,A);for(let x=0;x<b.length;x++){let S=b[x];S.setSize&&S.setSize(T,A)}},this.setEffects=function(T){b=T,M=b.length>0&&b[0].isRenderPass===!0;let A=a.width,x=a.height;b.length>0&&o===null&&(o=new wn(A,x,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(A,x,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&b.some(C=>C.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Pi(A,x),r===!0&&(c.format=Di,c.type=Is)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let C=0;C<b.length;C++){let R=b[C];R.setSize&&R.setSize(A,x),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,A){if(p||T.toneMapping===oi&&b.length===0)return!1;if(v=A,A!==null){let x=A.width,S=A.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return M===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=oi,!0},this.hasRenderPass=function(){return M},this.end=function(T,A){T.toneMapping=m,p=!0;let x=a,S=o;for(let C=0;C<b.length;C++){let R=b[C];R.enabled!==!1&&(R.render(T,S,x,A),R.needsSwap!==!1&&(x=S,S=S===o?l:o))}if(_!==T.outputColorSpace||g!==T.toneMapping){_=T.outputColorSpace,g=T.toneMapping,d.defines={},Qt.getTransfer(_)===ae&&(d.defines.SRGB_TRANSFER="");let C=Sy[g];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(v),T.render(f,h),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var mm=new qe,_m=new Pi(1,1),gm=new wa(1),xm=new ma,vm=new pl,ym=new Ta,Yp=[],Jp=[],Kp=new Float32Array(16),Qp=new Float32Array(9),$p=new Float32Array(4);function Ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yp[s];if(r===void 0&&(r=new Float32Array(s),Yp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ec(i,t){let e=Jp[t];e===void 0&&(e=new Int32Array(t),Jp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ey(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function Ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function Ry(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;$p.set(n),i.uniformMatrix2fv(this.addr,!1,$p),Be(e,n)}}function Cy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Qp.set(n),i.uniformMatrix3fv(this.addr,!1,Qp),Be(e,n)}}function Py(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Kp.set(n),i.uniformMatrix4fv(this.addr,!1,Kp),Be(e,n)}}function Iy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function Ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function Ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function Uy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function Oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function By(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function Tc(i){return i.version===0&&(i.compareFunction=fh,i.needsUpdate=!0),i}function ky(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Tc(_m):r=mm,e.setTexture2D(t||r,s)}function zy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vm,s)}function Vy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Tc(gm):r=ym,e.setTextureCube(t||r,s)}function Gy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xm,s)}function Hy(i){switch(i){case 5126:return Ey;case 35664:return Ty;case 35665:return wy;case 35666:return Ay;case 35674:return Ry;case 35675:return Cy;case 35676:return Py;case 5124:case 35670:return Iy;case 35667:case 35671:return Dy;case 35668:case 35672:return Ly;case 35669:case 35673:return Ny;case 5125:return Uy;case 36294:return Fy;case 36295:return Oy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Gy}}function Wy(i,t){i.uniform1fv(this.addr,t)}function Xy(i,t){let e=Ur(t,this.size,2);i.uniform2fv(this.addr,e)}function Zy(i,t){let e=Ur(t,this.size,3);i.uniform3fv(this.addr,e)}function qy(i,t){let e=Ur(t,this.size,4);i.uniform4fv(this.addr,e)}function Yy(i,t){let e=Ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Jy(i,t){let e=Ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ky(i,t){let e=Ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qy(i,t){i.uniform1iv(this.addr,t)}function $y(i,t){i.uniform2iv(this.addr,t)}function jy(i,t){i.uniform3iv(this.addr,t)}function tM(i,t){i.uniform4iv(this.addr,t)}function eM(i,t){i.uniform1uiv(this.addr,t)}function nM(i,t){i.uniform2uiv(this.addr,t)}function iM(i,t){i.uniform3uiv(this.addr,t)}function sM(i,t){i.uniform4uiv(this.addr,t)}function rM(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Tc(_m):a=mm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function aM(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||vm,r[a])}function oM(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Tc(gm):a=ym;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function lM(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xm,r[a])}function cM(i){switch(i){case 5126:return Wy;case 35664:return Xy;case 35665:return Zy;case 35666:return qy;case 35674:return Yy;case 35675:return Jy;case 35676:return Ky;case 5124:case 35670:return Qy;case 35667:case 35671:return $y;case 35668:case 35672:return jy;case 35669:case 35673:return tM;case 5125:return eM;case 36294:return nM;case 36295:return iM;case 36296:return sM;case 35678:case 36198:case 36298:case 36306:case 35682:return rM;case 35679:case 36299:case 36307:return aM;case 35680:case 36300:case 36308:case 36293:return oM;case 36289:case 36303:case 36311:case 36292:return lM}}var Mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Hy(e.type)}},Sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cM(e.type)}},bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},vh=/(\w+)(\])?(\[|\.)?/g;function jp(i,t){i.seq.push(t),i.map[t.id]=t}function uM(i,t,e){let n=i.name,s=n.length;for(vh.lastIndex=0;;){let r=vh.exec(n),a=vh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jp(e,c===void 0?new Mh(o,i,t):new Sh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new bh(o),jp(e,d)),e=d}}}var Lr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);uM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function tm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var hM=37297,fM=0;function dM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var em=new kt;function pM(i){Qt._getMatrix(em,Qt.workingColorSpace,i);let t=`mat3( ${em.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case fa:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dM(i.getShaderSource(t),o)}else return r}function mM(i,t){let e=pM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _M={[Ku]:"Linear",[Da]:"Reinhard",[Qu]:"Cineon",[$u]:"ACESFilmic",[th]:"AgX",[eh]:"Neutral",[ju]:"Custom"};function gM(i,t){let e=_M[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sc=new q;function xM(){Qt.getLuminanceCoefficients(Sc);let i=Sc.x.toFixed(4),t=Sc.y.toFixed(4),e=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function yM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function MM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Va(i){return i!==""}function im(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var SM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(i){return i.replace(SM,bM)}function bM(i,t){let e=Wt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Eh(e)}var EM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rm(i){return i.replace(EM,TM)}function TM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function am(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var wM={[Ia]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function AM(i){return wM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var RM={[Ir]:"ENVMAP_MODE_REFRACTION"};function CM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":RM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var PM={[Ju]:"ENVMAP_BLENDING_MULTIPLY",[Mp]:"ENVMAP_BLENDING_MIX",[Sp]:"ENVMAP_BLENDING_ADD"};function IM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":PM[i.combine]||"ENVMAP_BLENDING_NONE"}function DM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=AM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=CM(e),d=IM(e),f=vM(e),h=yM(r),_=s.createProgram(),g,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Va).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Va).join(`
`),p.length>0&&(p+=`
`)):(g=[am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),p=[am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?Wt.tonemapping_pars_fragment:"",e.toneMapping!==oi?gM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,mM("linearToOutputTexel",e.outputColorSpace),xM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Va).join(`
`)),a=Eh(a),a=im(a,e),a=sm(a,e),o=Eh(o),o=im(o,e),o=sm(o,e),a=rm(a),o=rm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+g+a,b=m+p+o,M=tm(s,s.VERTEX_SHADER,v),T=tm(s,s.FRAGMENT_SHADER,b);s.attachShader(_,M),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(M)||"",B=s.getShaderInfoLog(T)||"",I=D.trim(),G=U.trim(),Y=B.trim(),V=!0,nt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,T);else{let K=nm(s,M,"vertex"),tt=nm(s,T,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+K+`
`+tt)}else I!==""?Nt("WebGLProgram: Program Info Log:",I):(G===""||Y==="")&&(nt=!1);nt&&(R.diagnostics={runnable:V,programLog:I,vertexShader:{log:G,prefix:g},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(M),s.deleteShader(T),x=new Lr(s,_),S=MM(s,_)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(_,hM)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fM++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=T,this}var LM=0,Th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wh(t),e.set(t,n)),n}},wh=class{constructor(t){this.id=LM++,this.code=t,this.usedTimes=0}};function NM(i){return i===es||i===Ba||i===ka}function UM(i,t,e,n,s,r){let a=new _a,o=new Th,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,S,C,R,D,U){let B=R.fog,I=D.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||G,Y),nt=f[x.type],K=n.precision;x.precision!==null&&(K=n.getMaxPrecision(x.precision),K!==x.precision&&Nt("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));let tt=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,it=tt!==void 0?tt.length:0,ot=0;I.morphAttributes.position!==void 0&&(ot=1),I.morphAttributes.normal!==void 0&&(ot=2),I.morphAttributes.color!==void 0&&(ot=3);let xt,Z,ct,mt;if(nt){let vt=ci[nt];xt=vt.vertexShader,Z=vt.fragmentShader}else{xt=x.vertexShader,Z=x.fragmentShader;let vt=o.getVertexShaderStage(x),$t=o.getFragmentShaderStage(x);o.update(x,vt,$t),ct=vt.id,mt=$t.id}let yt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),It=D.isInstancedMesh===!0,oe=D.isBatchedMesh===!0,wt=!!x.map,Xt=!!x.matcap,Ut=!!V,Dt=Ut&&V.isPMREMTexture===!0,Zt=!!x.aoMap,Ft=!!x.lightMap,xe=!!x.bumpMap&&x.wireframe===!1,qt=!!x.normalMap,Ce=!!x.displacementMap,se=!!x.emissiveMap,ve=!!x.metalnessMap,Pe=!!x.roughnessMap,Te=x.anisotropy>0,F=x.clearcoat>0,me=x.diffuseRoughness>0,Yt=x.dispersion>0,ie=x.retroreflectivity>0,pt=x.iridescence>0,le=x.sheen>0,O=x.transmission>0,ht=Te&&!!x.anisotropyMap,w=F&&!!x.clearcoatMap,y=F&&!!x.clearcoatNormalMap,N=F&&!!x.clearcoatRoughnessMap,et=me&&!!x.diffuseRoughnessMap,$=pt&&!!x.iridescenceMap,st=pt&&!!x.iridescenceThicknessMap,j=le&&!!x.sheenColorMap,H=le&&!!x.sheenRoughnessMap,k=!!x.specularMap,rt=!!x.specularColorMap,P=!!x.specularIntensityMap,J=O&&!!x.transmissionMap,z=O&&!!x.thicknessMap,lt=!!x.gradientMap,at=!!x.alphaMap,ft=x.alphaTest>0,bt=!!x.alphaHash,Et=!!x.extensions,ut=oi;x.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let Tt=Dt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ot={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:xt,fragmentShader:Z,defines:x.defines,customVertexShaderID:ct,customFragmentShaderID:mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:oe,batchingColor:oe&&D._colorsTexture!==null,instancing:It,instancingColor:It&&D.instanceColor!==null,instancingMorph:It&&D.morphTexture!==null,outputColorSpace:yt===null?i.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:wt,matcap:Xt,envMap:Ut,envMapMode:Ut&&V.mapping,envMapPMREM:Dt,envMapMaxLod:Dt?Tt.length-1:null,envMapSize:Dt?Tt[0].width:null,aoMap:Zt,lightMap:Ft,bumpMap:xe,normalMap:qt,displacementMap:Ce,emissiveMap:se,normalMapObjectSpace:qt&&x.normalMapType===Tp,normalMapTangentSpace:qt&&x.normalMapType===ch,packedNormalMap:qt&&x.normalMapType===ch&&NM(x.normalMap.format),metalnessMap:ve,roughnessMap:Pe,anisotropy:Te,anisotropyMap:ht,clearcoat:F,clearcoatMap:w,clearcoatNormalMap:y,clearcoatRoughnessMap:N,diffuseRoughness:me,diffuseRoughnessMap:et,dispersion:Yt,retroreflection:ie,iridescence:pt,iridescenceMap:$,iridescenceThicknessMap:st,sheen:le,sheenColorMap:j,sheenRoughnessMap:H,specularMap:k,specularColorMap:rt,specularIntensityMap:P,transmission:O,transmissionMap:J,thicknessMap:z,gradientMap:lt,opaque:x.transparent===!1&&x.blending===Pr&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:ft,alphaHash:bt,combine:x.combine,mapUv:wt&&h(x.map.channel),aoMapUv:Zt&&h(x.aoMap.channel),lightMapUv:Ft&&h(x.lightMap.channel),bumpMapUv:xe&&h(x.bumpMap.channel),normalMapUv:qt&&h(x.normalMap.channel),displacementMapUv:Ce&&h(x.displacementMap.channel),emissiveMapUv:se&&h(x.emissiveMap.channel),metalnessMapUv:ve&&h(x.metalnessMap.channel),roughnessMapUv:Pe&&h(x.roughnessMap.channel),anisotropyMapUv:ht&&h(x.anisotropyMap.channel),clearcoatMapUv:w&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:$&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:st&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:j&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:H&&h(x.sheenRoughnessMap.channel),specularMapUv:k&&h(x.specularMap.channel),specularColorMapUv:rt&&h(x.specularColorMap.channel),specularIntensityMapUv:P&&h(x.specularIntensityMap.channel),transmissionMapUv:J&&h(x.transmissionMap.channel),thicknessMapUv:z&&h(x.thicknessMap.channel),alphaMapUv:at&&h(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(qt||Te),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(wt||at),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&qt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:dt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:ot,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:wt&&x.map.isVideoTexture===!0&&Qt.getTransfer(x.map.colorSpace)===ae,decodeVideoTextureEmissive:se&&x.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(x.emissiveMap.colorSpace)===ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ai,flipSided:x.side===un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Et&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&x.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function g(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)S.push(C),S.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(S,x),m(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let S=f[x.type],C;if(S){let R=ci[S];C=Vp.clone(R.uniforms)}else C=x.uniforms;return C}function b(x,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new DM(i,S,x,s),c.push(C),u.set(S,C)),C}function M(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:A}}function FM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function OM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function om(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,_,g,p,m){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:h,material:_,materialVariant:a(f),groupOrder:g,renderOrder:f.renderOrder,z:p,group:m},i[t]=v):(v.id=f.id,v.object=f,v.geometry=h,v.material=_,v.materialVariant=a(f),v.groupOrder=g,v.renderOrder=f.renderOrder,v.z=p,v.group=m),t++,v}function l(f,h,_,g,p,m,v){v.reversedDepth===!0&&(p=-p);let b=o(f,h,_,g,p,m);_.transmission>0?n.push(b):_.transparent===!0?s.push(b):e.push(b)}function c(f,h,_,g,p,m){let v=o(f,h,_,g,p,m);_.transmission>0?n.unshift(v):_.transparent===!0?s.unshift(v):e.unshift(v)}function u(f,h){e.length>1&&e.sort(f||OM),n.length>1&&n.sort(h||om),s.length>1&&s.sort(h||om)}function d(){for(let f=t,h=i.length;f<h;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function BM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new lm,i.set(n,[a])):s>=r.length?(a=new lm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function kM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Ht};break;case"SpotLight":e={position:new q,direction:new q,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function zM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var VM=0;function GM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function HM(i){let t=new kM,e=zM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new q);let s=new q,r=new ce,a=new ce;function o(c){let u=0,d=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let h=0,_=0,g=0,p=0,m=0,v=0,b=0,M=0,T=0,A=0,x=0,S=0,C=0,R=0;c.sort(GM);for(let U=0,B=c.length;U<B;U++){let I=c[U],G=I.color,Y=I.intensity,V=I.distance,nt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===es?nt=I.shadow.map.texture:nt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=G.r*Y,d+=G.g*Y,f+=G.b*Y;else if(I.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(I.sh.coefficients[K],Y);R++}else if(I.isSunLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let tt=I.shadow,it=e.get(I);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[_]=it,n.sunShadowMap[_]=nt;let ot=tt.getViewportCount();for(let xt=0;xt<ot;xt++)n.sunShadowMatrix[g+xt]=tt.getMatrix(xt),n.sunShadowCascade[g+xt]=tt._cascadeData[xt];g+=ot,_++}n.sun[h]=K,h++}else if(I.isDirectionalLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let tt=I.shadow,it=e.get(I);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,n.directionalShadow[p]=it,n.directionalShadowMap[p]=nt,n.directionalShadowMatrix[p]=I.shadow.matrix,T++}n.directional[p]=K,p++}else if(I.isSpotLight){let K=t.get(I);K.position.setFromMatrixPosition(I.matrixWorld),K.color.copy(G).multiplyScalar(Y),K.distance=V,K.coneCos=Math.cos(I.angle),K.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),K.decay=I.decay,n.spot[v]=K;let tt=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,tt.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[v]=tt.matrix,I.castShadow){let it=e.get(I);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,n.spotShadow[v]=it,n.spotShadowMap[v]=nt,x++}v++}else if(I.isRectAreaLight){let K=t.get(I);K.color.copy(G).multiplyScalar(Y),K.halfWidth.set(I.width*.5,0,0),K.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=K,b++}else if(I.isPointLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),K.distance=I.distance,K.decay=I.decay,I.castShadow){let tt=I.shadow,it=e.get(I);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,it.shadowCameraNear=tt.camera.near,it.shadowCameraFar=tt.camera.far,n.pointShadow[m]=it,n.pointShadowMap[m]=nt,n.pointShadowMatrix[m]=I.shadow.matrix,A++}n.point[m]=K,m++}else if(I.isHemisphereLight){let K=t.get(I);K.skyColor.copy(I.color).multiplyScalar(Y),K.groundColor.copy(I.groundColor).multiplyScalar(Y),n.hemi[M]=K,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let D=n.hash;(D.sunLength!==h||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==b||D.hemiLength!==M||D.numSunShadows!==_||D.numDirectionalShadows!==T||D.numPointShadows!==A||D.numSpotShadows!==x||D.numSpotMaps!==S||D.numLightProbes!==R)&&(n.sun.length=h,n.directional.length=p,n.spot.length=v,n.rectArea.length=b,n.point.length=m,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,D.sunLength=h,D.directionalLength=p,D.pointLength=m,D.spotLength=v,D.rectAreaLength=b,D.hemiLength=M,D.numSunShadows=_,D.numDirectionalShadows=T,D.numPointShadows=A,D.numSpotShadows=x,D.numSpotMaps=S,D.numLightProbes=R,n.version=VM++)}function l(c,u){let d=0,f=0,h=0,_=0,g=0,p=0,m=u.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let M=c[v];if(M.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(M.isSpotLight){let T=n.spot[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),_++}else if(M.isRectAreaLight){let T=n.rectArea[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let T=n.point[h];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function cm(i){let t=new HM(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function WM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new cm(i),t.set(s,[o])):r>=a.length?(o=new cm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var XM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZM=`uniform sampler2D shadow_pass;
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
}`,qM=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],YM=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],um=new ce,za=new q,yh=new q;function JM(i,t,e){let n=new ws,s=new Vt,r=new Vt,a=new Me,o=new yl,l=new Ml,c={},u=e.maxTextureSize,d={[ji]:un,[un]:ji,[ai]:ai},f=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:XM,fragmentShader:ZM}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let _=new An;_.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new _n(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ia;let m=this.type;this.render=function(A,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===np&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ia);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Rs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=m!==this.type;B&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(G=>G.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,G=A.length;I<G;I++){let Y=A[I],V=Y.shadow;if(V===void 0){Nt("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let nt=V.getFrameExtents();s.multiply(nt),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/nt.x),s.x=r.x*nt.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/nt.y),s.y=r.y*nt.y,V.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=K,V.map===null||B===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Cr){if(Y.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new wn(s.x,s.y,{format:es,type:Kn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new Pi(s.x,s.y,On),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=Ai,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ge,V.map.depthTexture.magFilter=Ge}else Y.isPointLight?(V.map=new Ga(s.x),V.map.depthTexture=new wa(s.x,Jn)):(V.map=new wn(s.x,s.y),V.map.depthTexture=new Pi(s.x,s.y,Jn)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=Ai,this.type===Ia?(V.map.depthTexture.compareFunction=K?hh:uh,V.map.depthTexture.minFilter=cn,V.map.depthTexture.magFilter=cn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ge,V.map.depthTexture.magFilter=Ge);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let tt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,S);let it=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let ot=0;ot<tt;ot++){let xt=V.getCamera(ot);if(Y.isPointLight){let Z=V.camera,ct=V.matrix,mt=Y.distance||Z.far;mt!==Z.far&&(Z.far=mt,Z.updateProjectionMatrix()),za.setFromMatrixPosition(Y.matrixWorld),Z.position.copy(za),yh.copy(Z.position),yh.add(qM[ot]),Z.up.copy(YM[ot]),Z.lookAt(yh),Z.updateMatrixWorld(),ct.makeTranslation(-za.x,-za.y,-za.z),um.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(um,Z.coordinateSystem,Z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(V.map),i.clear());let Z=V.getViewport(ot);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}n=V.getFrustum(ot),M(x,S,xt,Y,it,this.type)}V.isPointLightShadow!==!0&&this.type===Cr&&v(V,S),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(C,R,D)};function v(A,x){let S=t.update(g);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,h.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),A.mapPass===null?A.mapPass=new wn(s.x,s.y,{format:es,type:Kn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,g,null),h.uniforms.shadow_pass.value=A.mapPass.texture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(x,null,S,h,g,null)}function b(A,x,S,C){let R=null,D=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)R=D;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=R.uuid,B=x.uuid,I=c[U];I===void 0&&(I={},c[U]=I);let G=I[B];G===void 0&&(G=R.clone(),I[B]=G,x.addEventListener("dispose",T)),R=G}if(R.visible=x.visible,R.wireframe=x.wireframe,C===Cr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=S}return R}function M(A,x,S,C,R,D){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&D===Cr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let I=t.update(A),G=A.material;if(Array.isArray(G)){let Y=I.groups;for(let V=0,nt=Y.length;V<nt;V++){let K=Y[V],tt=G[K.materialIndex];if(tt&&tt.visible){let it=b(A,tt,C,D);A.onBeforeShadow(i,A,x,S,I,it,K),i.renderBufferDirect(S,null,I,it,A,K),A.onAfterShadow(i,A,x,S,I,it,K)}}}else if(G.visible){let Y=b(A,G,C,D);A.onBeforeShadow(i,A,x,S,I,Y,null),i.renderBufferDirect(S,null,I,Y,A,null),A.onAfterShadow(i,A,x,S,I,Y,null)}}let B=A.children;for(let I=0,G=B.length;I<G;I++)M(B[I],x,S,C,R,D)}function T(A){A.target.removeEventListener("dispose",T);for(let S in c){let C=c[S],R=A.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function KM(i,t){function e(){let P=!1,J=new Me,z=null,lt=new Me(0,0,0,0);return{setMask:function(at){z!==at&&!P&&(i.colorMask(at,at,at,at),z=at)},setLocked:function(at){P=at},setClear:function(at,ft,bt,Et,ut){ut===!0&&(at*=Et,ft*=Et,bt*=Et),J.set(at,ft,bt,Et),lt.equals(J)===!1&&(i.clearColor(at,ft,bt,Et),lt.copy(J))},reset:function(){P=!1,z=null,lt.set(-1,0,0,0)}}}function n(){let P=!1,J=!1,z=null,lt=null,at=null;return{setReversed:function(ft){if(J!==ft){let bt=t.get("EXT_clip_control");ft?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),J=ft;let Et=at;at=null,this.setClear(Et)}},getReversed:function(){return J},setTest:function(ft){ft?dt(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(ft){z!==ft&&!P&&(i.depthMask(ft),z=ft)},setFunc:function(ft){if(J&&(ft=Up[ft]),lt!==ft){switch(ft){case el:i.depthFunc(i.NEVER);break;case nl:i.depthFunc(i.ALWAYS);break;case il:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case sl:i.depthFunc(i.EQUAL);break;case rl:i.depthFunc(i.GEQUAL);break;case al:i.depthFunc(i.GREATER);break;case ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=ft}},setLocked:function(ft){P=ft},setClear:function(ft){at!==ft&&(at=ft,J&&(ft=1-ft),i.clearDepth(ft))},reset:function(){P=!1,z=null,lt=null,at=null,J=!1}}}function s(){let P=!1,J=null,z=null,lt=null,at=null,ft=null,bt=null,Et=null,ut=null;return{setTest:function(Tt){P||(Tt?dt(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(Tt){J!==Tt&&!P&&(i.stencilMask(Tt),J=Tt)},setFunc:function(Tt,Ot,vt){(z!==Tt||lt!==Ot||at!==vt)&&(i.stencilFunc(Tt,Ot,vt),z=Tt,lt=Ot,at=vt)},setOp:function(Tt,Ot,vt){(ft!==Tt||bt!==Ot||Et!==vt)&&(i.stencilOp(Tt,Ot,vt),ft=Tt,bt=Ot,Et=vt)},setLocked:function(Tt){P=Tt},setClear:function(Tt){ut!==Tt&&(i.clearStencil(Tt),ut=Tt)},reset:function(){P=!1,J=null,z=null,lt=null,at=null,ft=null,bt=null,Et=null,ut=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},d={},f={},h=new WeakMap,_=[],g=null,p=!1,m=null,v=null,b=null,M=null,T=null,A=null,x=null,S=new Ht(0,0,0),C=0,R=!1,D=null,U=null,B=null,I=null,G=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,nt=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(K)[1]),V=nt>=1):K.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),V=nt>=2);let tt=null,it={},ot=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),Z=new Me().fromArray(ot),ct=new Me().fromArray(xt);function mt(P,J,z,lt){let at=new Uint8Array(4),ft=i.createTexture();i.bindTexture(P,ft),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<z;bt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(J+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return ft}let yt={};yt[i.TEXTURE_2D]=mt(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),a.setFunc(xr),xe(!1),qt(Wu),dt(i.CULL_FACE),Zt(Rs);function dt(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function It(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function oe(P,J){return f[P]!==J?(i.bindFramebuffer(P,J),f[P]=J,P===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=J),P===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=J),!0):!1}function wt(P,J){let z=_,lt=!1;if(P){z=h.get(J),z===void 0&&(z=[],h.set(J,z));let at=P.textures;if(z.length!==at.length||z[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,bt=at.length;ft<bt;ft++)z[ft]=i.COLOR_ATTACHMENT0+ft;z.length=at.length,lt=!0}}else z[0]!==i.BACK&&(z[0]=i.BACK,lt=!0);lt&&i.drawBuffers(z)}function Xt(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let Ut={[Cs]:i.FUNC_ADD,[sp]:i.FUNC_SUBTRACT,[rp]:i.FUNC_REVERSE_SUBTRACT};Ut[ap]=i.MIN,Ut[op]=i.MAX;let Dt={[lp]:i.ZERO,[cp]:i.ONE,[up]:i.SRC_COLOR,[qu]:i.SRC_ALPHA,[_p]:i.SRC_ALPHA_SATURATE,[pp]:i.DST_COLOR,[fp]:i.DST_ALPHA,[hp]:i.ONE_MINUS_SRC_COLOR,[Yu]:i.ONE_MINUS_SRC_ALPHA,[mp]:i.ONE_MINUS_DST_COLOR,[dp]:i.ONE_MINUS_DST_ALPHA,[gp]:i.CONSTANT_COLOR,[xp]:i.ONE_MINUS_CONSTANT_COLOR,[vp]:i.CONSTANT_ALPHA,[yp]:i.ONE_MINUS_CONSTANT_ALPHA};function Zt(P,J,z,lt,at,ft,bt,Et,ut,Tt){if(P===Rs){p===!0&&(It(i.BLEND),p=!1);return}if(p===!1&&(dt(i.BLEND),p=!0),P!==ip){if(P!==m||Tt!==R){if((v!==Cs||T!==Cs)&&(i.blendEquation(i.FUNC_ADD),v=Cs,T=Cs),Tt)switch(P){case Pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ts:i.blendFunc(i.ONE,i.ONE);break;case Xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Bt("WebGLState: Invalid blending: ",P);break}else switch(P){case Pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xu:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zu:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",P);break}b=null,M=null,A=null,x=null,S.set(0,0,0),C=0,m=P,R=Tt}return}at=at||J,ft=ft||z,bt=bt||lt,(J!==v||at!==T)&&(i.blendEquationSeparate(Ut[J],Ut[at]),v=J,T=at),(z!==b||lt!==M||ft!==A||bt!==x)&&(i.blendFuncSeparate(Dt[z],Dt[lt],Dt[ft],Dt[bt]),b=z,M=lt,A=ft,x=bt),(Et.equals(S)===!1||ut!==C)&&(i.blendColor(Et.r,Et.g,Et.b,ut),S.copy(Et),C=ut),m=P,R=!1}function Ft(P,J){P.side===ai?It(i.CULL_FACE):dt(i.CULL_FACE);let z=P.side===un;J&&(z=!z),xe(z),P.blending===Pr&&P.transparent===!1?Zt(Rs):Zt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let lt=P.stencilWrite;o.setTest(lt),lt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),se(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(P){D!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),D=P)}function qt(P){P!==tp?(dt(i.CULL_FACE),P!==U&&(P===Wu?i.cullFace(i.BACK):P===ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),U=P}function Ce(P){P!==B&&(V&&i.lineWidth(P),B=P)}function se(P,J,z){P?(dt(i.POLYGON_OFFSET_FILL),(I!==J||G!==z)&&(I=J,G=z,a.getReversed()&&(J=-J,z=-z),i.polygonOffset(J,z))):It(i.POLYGON_OFFSET_FILL)}function ve(P){P?dt(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function Pe(P){P===void 0&&(P=i.TEXTURE0+Y-1),tt!==P&&(i.activeTexture(P),tt=P)}function Te(P,J,z){z===void 0&&(tt===null?z=i.TEXTURE0+Y-1:z=tt);let lt=it[z];lt===void 0&&(lt={type:void 0,texture:void 0},it[z]=lt),(lt.type!==P||lt.texture!==J)&&(tt!==z&&(i.activeTexture(z),tt=z),i.bindTexture(P,J||yt[P]),lt.type=P,lt.texture=J)}function F(){let P=it[tt];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch(P){Bt("WebGLState:",P)}}function Yt(){try{i.compressedTexImage3D(...arguments)}catch(P){Bt("WebGLState:",P)}}function ie(){try{i.texSubImage2D(...arguments)}catch(P){Bt("WebGLState:",P)}}function pt(){try{i.texSubImage3D(...arguments)}catch(P){Bt("WebGLState:",P)}}function le(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Bt("WebGLState:",P)}}function O(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Bt("WebGLState:",P)}}function ht(){try{i.texStorage2D(...arguments)}catch(P){Bt("WebGLState:",P)}}function w(){try{i.texStorage3D(...arguments)}catch(P){Bt("WebGLState:",P)}}function y(){try{i.texImage2D(...arguments)}catch(P){Bt("WebGLState:",P)}}function N(){try{i.texImage3D(...arguments)}catch(P){Bt("WebGLState:",P)}}function et(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function $(P,J){d[P]!==J&&(i.pixelStorei(P,J),d[P]=J)}function st(P){Z.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function j(P){ct.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ct.copy(P))}function H(P,J){let z=c.get(J);z===void 0&&(z=new WeakMap,c.set(J,z));let lt=z.get(P);lt===void 0&&(lt=i.getUniformBlockIndex(J,P.name),i.uniformBlockBinding(J,lt,lt),z.set(P,lt))}function k(P,J,z){let at=c.get(J).get(P);l[at]!==z&&(i.bindBufferBase(i.UNIFORM_BUFFER,at,z),l[at]=z)}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},tt=null,it={},f={},l={},h=new WeakMap,_=[],g=null,p=!1,m=null,v=null,b=null,M=null,T=null,A=null,x=null,S=new Ht(0,0,0),C=0,R=!1,D=null,U=null,B=null,I=null,G=null,Z.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:It,bindFramebuffer:oe,drawBuffers:wt,useProgram:Xt,setBlending:Zt,setMaterial:Ft,setFlipSided:xe,setCullFace:qt,setLineWidth:Ce,setPolygonOffset:se,setScissorTest:ve,activeTexture:Pe,bindTexture:Te,unbindTexture:F,compressedTexImage2D:me,compressedTexImage3D:Yt,texImage2D:y,texImage3D:N,pixelStorei:$,getParameter:et,updateUBOMapping:H,uniformBlockBinding:k,texStorage2D:ht,texStorage3D:w,texSubImage2D:ie,texSubImage3D:pt,compressedTexSubImage2D:le,compressedTexSubImage3D:O,scissor:st,viewport:j,reset:rt}}function QM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,u=new WeakMap,d=new Set,f,h=new WeakMap,_=new Set,g=new FinalizationRegistry(w=>_.delete(w)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,y){return p?new OffscreenCanvas(w,y):vr("canvas")}function v(w,y,N){let et=1,$=ht(w);if(($.width>N||$.height>N)&&(et=N/Math.max($.width,$.height)),et<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let st=Math.floor(et*$.width),j=Math.floor(et*$.height);f===void 0&&(f=m(st,j));let H=y?m(st,j):f;return H.width=st,H.height=j,H.getContext("2d").drawImage(w,0,0,st,j),Nt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+st+"x"+j+")."),H}else return"data"in w&&Nt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),w;return w}function b(w){return w.generateMipmaps}function M(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(w,y,N,et,$,st=!1){if(w!==null){if(i[w]!==void 0)return i[w];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let j;et&&(j=t.get("EXT_texture_norm16"),j||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=y;if(y===i.RED&&(N===i.FLOAT&&(H=i.R32F),N===i.HALF_FLOAT&&(H=i.R16F),N===i.UNSIGNED_BYTE&&(H=i.R8),N===i.UNSIGNED_SHORT&&j&&(H=j.R16_EXT),N===i.SHORT&&j&&(H=j.R16_SNORM_EXT)),y===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(H=i.R8UI),N===i.UNSIGNED_SHORT&&(H=i.R16UI),N===i.UNSIGNED_INT&&(H=i.R32UI),N===i.BYTE&&(H=i.R8I),N===i.SHORT&&(H=i.R16I),N===i.INT&&(H=i.R32I)),y===i.RG&&(N===i.FLOAT&&(H=i.RG32F),N===i.HALF_FLOAT&&(H=i.RG16F),N===i.UNSIGNED_BYTE&&(H=i.RG8),N===i.UNSIGNED_SHORT&&j&&(H=j.RG16_EXT),N===i.SHORT&&j&&(H=j.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(H=i.RG8UI),N===i.UNSIGNED_SHORT&&(H=i.RG16UI),N===i.UNSIGNED_INT&&(H=i.RG32UI),N===i.BYTE&&(H=i.RG8I),N===i.SHORT&&(H=i.RG16I),N===i.INT&&(H=i.RG32I)),y===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(H=i.RGB8UI),N===i.UNSIGNED_SHORT&&(H=i.RGB16UI),N===i.UNSIGNED_INT&&(H=i.RGB32UI),N===i.BYTE&&(H=i.RGB8I),N===i.SHORT&&(H=i.RGB16I),N===i.INT&&(H=i.RGB32I)),y===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),N===i.UNSIGNED_INT&&(H=i.RGBA32UI),N===i.BYTE&&(H=i.RGBA8I),N===i.SHORT&&(H=i.RGBA16I),N===i.INT&&(H=i.RGBA32I)),y===i.RGB&&(N===i.UNSIGNED_SHORT&&j&&(H=j.RGB16_EXT),N===i.SHORT&&j&&(H=j.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),y===i.RGBA){let k=st?fa:Qt.getTransfer($);N===i.FLOAT&&(H=i.RGBA32F),N===i.HALF_FLOAT&&(H=i.RGBA16F),N===i.UNSIGNED_BYTE&&(H=k===ae?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&j&&(H=j.RGBA16_EXT),N===i.SHORT&&j&&(H=j.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function x(w,y){let N;return w?y===null||y===Jn||y===Is?N=i.DEPTH24_STENCIL8:y===On?N=i.DEPTH32F_STENCIL8:y===Dr&&(N=i.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Jn||y===Is?N=i.DEPTH_COMPONENT24:y===On?N=i.DEPTH_COMPONENT32F:y===Dr&&(N=i.DEPTH_COMPONENT16),N}function S(w,y){return b(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ge&&w.minFilter!==cn?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function C(w){let y=new WeakRef(w);n.get(w).__ref=y,_.add(y),g.register(w,y,y)}function R(w){let y=n.get(w).__ref;y!==void 0&&(_.delete(y),g.unregister(y))}function D(w){B(w.target)}function U(w){I(w.target)}function B(w){w.removeEventListener("dispose",D),R(w),Y(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function I(w){w.removeEventListener("dispose",U),R(w),nt(w)}function G(){for(let w of _){let y=w.deref();y!==void 0&&(y.isRenderTarget===!0?I(y):B(y))}_.clear(),d.clear()}function Y(w){let y=n.get(w);if(y.__webglInit===void 0)return;let N=w.source,et=h.get(N);if(et){let $=et[y.__cacheKey];$.usedTimes--,$.usedTimes===0&&V(w),Object.keys(et).length===0&&h.delete(N)}n.remove(w)}function V(w){let y=n.get(w);i.deleteTexture(y.__webglTexture);let N=w.source,et=h.get(N);delete et[y.__cacheKey],a.memory.textures--}function nt(w){let y=n.get(w);y.__depthDisposeCallback&&y.__depthDisposeCallback();let N=w.depthTexture;if(N&&N.renderTarget===w&&B(N),w.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let st=0;st<y.__webglFramebuffer[$].length;st++)i.deleteFramebuffer(y.__webglFramebuffer[$][st]);else i.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)i.deleteFramebuffer(y.__webglFramebuffer[$]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let et=w.textures;for(let $=0,st=et.length;$<st;$++){let j=n.get(et[$]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(et[$])}n.remove(w)}let K=0;function tt(){K=0}function it(){return K}function ot(w){K=w}function xt(){let w=K;return w>=s.maxTextures&&Nt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,w}function Z(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.mipmapsAutoUpdate),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function ct(w,y){let N=n.get(w);if(w.isVideoTexture&&le(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&N.__version!==w.version){let et=w.image;if(et===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ft(N,w,y);return}}else w.isExternalTexture&&(N.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+y)}function mt(w,y){let N=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){Ft(N,w,y);return}else w.isExternalTexture&&(N.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+y)}function yt(w,y){let N=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){Ft(N,w,y);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+y)}function dt(w,y){let N=n.get(w);if(w.version>0&&N.__version!==w.version){xe(N,w,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+y)}let It={[ll]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[cl]:i.MIRRORED_REPEAT},oe={[Ge]:i.NEAREST,[bp]:i.NEAREST_MIPMAP_NEAREST,[La]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Fl]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},wt={[Ap]:i.NEVER,[fh]:i.ALWAYS,[Rp]:i.LESS,[uh]:i.LEQUAL,[Cp]:i.EQUAL,[hh]:i.GEQUAL,[Pp]:i.GREATER,[Ip]:i.NOTEQUAL};function Xt(w,y){if(y.type===On&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===cn||y.magFilter===Fl||y.magFilter===La||y.magFilter===Ii||y.minFilter===cn||y.minFilter===Fl||y.minFilter===La||y.minFilter===Ii)&&Nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,It[y.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,It[y.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,It[y.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,oe[y.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,oe[y.minFilter]),y.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,wt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ge||y.minFilter!==La&&y.minFilter!==Ii||y.type===On&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ut(w,y){let N=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",D),C(y));let et=y.source,$=h.get(et);$===void 0&&($={},h.set(et,$));let st=Z(y);if(st!==w.__cacheKey){$[st]===void 0&&($[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),$[st].usedTimes++;let j=$[w.__cacheKey];j!==void 0&&($[w.__cacheKey].usedTimes--,j.usedTimes===0&&V(y)),w.__cacheKey=st,w.__webglTexture=$[st].texture}return N}function Dt(w,y,N){return Math.floor(Math.floor(w/N)/y)}function Zt(w,y,N,et){let st=w.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,N,et,y.data);else{st.sort((P,J)=>P.start-J.start);let j=0;for(let P=1;P<st.length;P++){let J=st[j],z=st[P],lt=J.start+J.count,at=Dt(z.start,y.width,4),ft=Dt(J.start,y.width,4);z.start<=lt+1&&at===ft&&Dt(z.start+z.count-1,y.width,4)===at?J.count=Math.max(J.count,z.start+z.count-J.start):(++j,st[j]=z)}st.length=j+1;let H=e.getParameter(i.UNPACK_ROW_LENGTH),k=e.getParameter(i.UNPACK_SKIP_PIXELS),rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let P=0,J=st.length;P<J;P++){let z=st[P],lt=Math.floor(z.start/4),at=Math.ceil(z.count/4),ft=lt%y.width,bt=Math.floor(lt/y.width),Et=at,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,ft,bt,Et,ut,N,et,y.data)}w.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,H),e.pixelStorei(i.UNPACK_SKIP_PIXELS,k),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function Ft(w,y,N){let et=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(et=i.TEXTURE_3D);let $=Ut(w,y),st=y.source;e.bindTexture(et,w.__webglTexture,i.TEXTURE0+N);let j=n.get(st);if(st.version!==j.__version||$===!0){if(e.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ut=Qt.getPrimaries(Qt.workingColorSpace),Tt=y.colorSpace===Li?null:Qt.getPrimaries(y.colorSpace),Ot=y.colorSpace===Li||ut===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let k=v(y.image,!1,s.maxTextureSize);k=O(y,k);let rt=r.convert(y.format,y.colorSpace),P=r.convert(y.type),J=A(y.internalFormat,rt,P,y.normalized,y.colorSpace,y.isVideoTexture);Xt(et,y);let z,lt=y.mipmaps,at=y.isVideoTexture!==!0,ft=j.__version===void 0||$===!0,bt=st.dataReady,Et=S(y,k);if(y.isDepthTexture)J=x(y.format===Di,y.type),ft&&(at?e.texStorage2D(i.TEXTURE_2D,1,J,k.width,k.height):e.texImage2D(i.TEXTURE_2D,0,J,k.width,k.height,0,rt,P,null));else if(y.isDataTexture)if(lt.length>0){at&&ft&&e.texStorage2D(i.TEXTURE_2D,Et,J,lt[0].width,lt[0].height);for(let ut=0,Tt=lt.length;ut<Tt;ut++)z=lt[ut],at?bt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,z.width,z.height,rt,P,z.data):e.texImage2D(i.TEXTURE_2D,ut,J,z.width,z.height,0,rt,P,z.data);y.generateMipmaps=!1}else at?(ft&&e.texStorage2D(i.TEXTURE_2D,Et,J,k.width,k.height),bt&&Zt(y,k,rt,P)):e.texImage2D(i.TEXTURE_2D,0,J,k.width,k.height,0,rt,P,k.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){at&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,J,lt[0].width,lt[0].height,k.depth);for(let ut=0,Tt=lt.length;ut<Tt;ut++)if(z=lt[ut],y.format!==Qn)if(rt!==null)if(at){if(bt)if(y.layerUpdates.size>0){let Ot=xh(z.width,z.height,y.format,y.type);for(let vt of y.layerUpdates){let $t=z.data.subarray(vt*Ot/z.data.BYTES_PER_ELEMENT,(vt+1)*Ot/z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,vt,z.width,z.height,1,rt,$t)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,z.width,z.height,k.depth,rt,z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,J,z.width,z.height,k.depth,0,z.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,z.width,z.height,k.depth,rt,P,z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,J,z.width,z.height,k.depth,0,rt,P,z.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{at&&ft&&e.texStorage2D(i.TEXTURE_2D,Et,J,lt[0].width,lt[0].height);for(let ut=0,Tt=lt.length;ut<Tt;ut++)z=lt[ut],y.format!==Qn?rt!==null?at?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,z.width,z.height,rt,z.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,J,z.width,z.height,0,z.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?bt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,z.width,z.height,rt,P,z.data):e.texImage2D(i.TEXTURE_2D,ut,J,z.width,z.height,0,rt,P,z.data)}else if(y.isDataArrayTexture)if(at){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,J,k.width,k.height,k.depth),bt)if(y.layerUpdates.size>0){let ut=xh(k.width,k.height,y.format,y.type);for(let Tt of y.layerUpdates){let Ot=k.data.subarray(Tt*ut/k.data.BYTES_PER_ELEMENT,(Tt+1)*ut/k.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Tt,k.width,k.height,1,rt,P,Ot)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,rt,P,k.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,J,k.width,k.height,k.depth,0,rt,P,k.data);else if(y.isData3DTexture)at?(ft&&e.texStorage3D(i.TEXTURE_3D,Et,J,k.width,k.height,k.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,rt,P,k.data)):e.texImage3D(i.TEXTURE_3D,0,J,k.width,k.height,k.depth,0,rt,P,k.data);else if(y.isFramebufferTexture){if(ft)if(at)e.texStorage2D(i.TEXTURE_2D,Et,J,k.width,k.height);else{let ut=k.width,Tt=k.height;for(let Ot=0;Ot<Et;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,J,ut,Tt,0,rt,P,null),ut>>=1,Tt>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let ut=i.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),k.parentNode!==ut){ut.appendChild(k),d.add(y),ut.onpaint=Tt=>{let Ot=Tt.changedElements;for(let vt of d)Ot.includes(vt.image)&&(vt.needsUpdate=!0)},ut.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,k);else{let Ot=i.RGBA,vt=i.RGBA,$t=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ot,vt,$t,k)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(at&&ft){let ut=ht(lt[0]);e.texStorage2D(i.TEXTURE_2D,Et,J,ut.width,ut.height)}for(let ut=0,Tt=lt.length;ut<Tt;ut++)z=lt[ut],at?bt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,rt,P,z):e.texImage2D(i.TEXTURE_2D,ut,J,rt,P,z);y.generateMipmaps=!1}else if(at){if(ft){let ut=ht(k);e.texStorage2D(i.TEXTURE_2D,Et,J,ut.width,ut.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt,P,k)}else e.texImage2D(i.TEXTURE_2D,0,J,rt,P,k);b(y)&&y.mipmapsAutoUpdate===!0&&M(et),j.__version=st.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function xe(w,y,N){if(y.image.length!==6)return;let et=Ut(w,y),$=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+N);let st=n.get($);if($.version!==st.__version||et===!0){e.activeTexture(i.TEXTURE0+N);let j=Qt.getPrimaries(Qt.workingColorSpace),H=y.colorSpace===Li?null:Qt.getPrimaries(y.colorSpace),k=y.colorSpace===Li||j===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let rt=y.isCompressedTexture||y.image[0].isCompressedTexture,P=y.image[0]&&y.image[0].isDataTexture,J=[];for(let vt=0;vt<6;vt++)!rt&&!P?J[vt]=v(y.image[vt],!0,s.maxCubemapSize):J[vt]=P?y.image[vt].image:y.image[vt],J[vt]=O(y,J[vt]);let z=J[0],lt=r.convert(y.format,y.colorSpace),at=r.convert(y.type),ft=A(y.internalFormat,lt,at,y.normalized,y.colorSpace),bt=y.isVideoTexture!==!0,Et=st.__version===void 0||et===!0,ut=$.dataReady,Tt=S(y,z);Xt(i.TEXTURE_CUBE_MAP,y);let Ot;if(y.isDepthTexture){if(ft=x(y.format===Di,y.type),Et)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,z.width,z.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ft,z.width,z.height,0,lt,at,null)}else if(rt){bt&&Et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,ft,z.width,z.height);for(let vt=0;vt<6;vt++){Ot=J[vt].mipmaps;for(let $t=0;$t<Ot.length;$t++){let Gt=Ot[$t];y.format!==Qn?lt!==null?bt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t,0,0,Gt.width,Gt.height,lt,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t,ft,Gt.width,Gt.height,0,Gt.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t,0,0,Gt.width,Gt.height,lt,at,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t,ft,Gt.width,Gt.height,0,lt,at,Gt.data)}}}else{if(Ot=y.mipmaps,bt&&Et){Ot.length>0&&Tt++;let vt=ht(J[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,ft,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(P){bt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,J[vt].width,J[vt].height,lt,at,J[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ft,J[vt].width,J[vt].height,0,lt,at,J[vt].data);for(let $t=0;$t<Ot.length;$t++){let jt=Ot[$t].image[vt].image;bt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t+1,0,0,jt.width,jt.height,lt,at,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t+1,ft,jt.width,jt.height,0,lt,at,jt.data)}}else{bt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,lt,at,J[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ft,lt,at,J[vt]);for(let $t=0;$t<Ot.length;$t++){let Gt=Ot[$t];bt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t+1,0,0,lt,at,Gt.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t+1,ft,lt,at,Gt.image[vt])}}}b(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),st.__version=$.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function qt(w,y,N,et,$,st){let j=r.convert(N.format,N.colorSpace),H=r.convert(N.type),k=A(N.internalFormat,j,H,N.normalized,N.colorSpace),rt=n.get(y),P=n.get(N);if(P.__renderTarget=y,!rt.__hasExternalTextures){let J=Math.max(1,y.width>>st),z=Math.max(1,y.height>>st);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,st,k,J,z,y.depth,0,j,H,null):e.texImage2D($,st,k,J,z,0,j,H,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),pt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,$,P.__webglTexture,0,ie(y)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,$,P.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(w,y,N){if(i.bindRenderbuffer(i.RENDERBUFFER,w),y.depthBuffer){let et=y.depthTexture,$=et&&et.isDepthTexture?et.type:null,st=x(y.stencilBuffer,$),j=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie(y),st,y.width,y.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie(y),st,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,st,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,w)}else{let et=y.textures;for(let $=0;$<et.length;$++){let st=et[$],j=r.convert(st.format,st.colorSpace),H=r.convert(st.type),k=A(st.internalFormat,j,H,st.normalized,st.colorSpace);pt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie(y),k,y.width,y.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie(y),k,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,k,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(w,y,N){let et=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(y.depthTexture);$.__renderTarget=y;let st=et?y.depthTexture.image[0]:y.depthTexture.image;(!$.__webglTexture||st.width!==y.width||st.height!==y.height)&&(st.width=y.width,st.height=y.height,y.depthTexture.needsUpdate=!0),et?dt(y.depthTexture,0):ct(y.depthTexture,0);let j=$.__webglTexture,H=ie(y),k=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,rt=y.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ai)pt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,k,j,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,rt,k,j,0);else if(y.depthTexture.format===Di)pt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,k,j,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,rt,k,j,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(w){let y=n.get(w),N=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let et=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),et){let $=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,et.removeEventListener("dispose",$)};et.addEventListener("dispose",$),y.__depthDisposeCallback=$}y.__boundDepthTexture=et}if(w.depthTexture&&!y.__autoAllocateDepthBuffer)if(N)for(let et=0;et<6;et++)se(y.__webglFramebuffer[et],w,et);else w.texture.mipmaps.length>0?se(y.__webglFramebuffer[0],w,0):se(y.__webglFramebuffer,w,0);else if(N){y.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[et]),y.__webglDepthbuffer[et]===void 0)y.__webglDepthbuffer[et]=i.createRenderbuffer(),Ce(y.__webglDepthbuffer[et],w,!1);else{let $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,st)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ce(y.__webglDepthbuffer,w,!1);else{let $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(w,y,N){let et=n.get(w);y!==void 0&&qt(et.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&ve(w)}function Te(w){let y=w.texture,N=n.get(w),et=n.get(y);w.addEventListener("dispose",U),C(w);let $=w.textures,st=w.isWebGLCubeRenderTarget===!0,j=$.length>1;if(j||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=y.version,a.memory.textures++),st){N.__webglFramebuffer=[];for(let H=0;H<6;H++)if(y.mipmaps.length>0){N.__webglFramebuffer[H]=[];for(let k=0;k<y.mipmaps.length;k++)N.__webglFramebuffer[H][k]=i.createFramebuffer()}else N.__webglFramebuffer[H]=i.createFramebuffer()}else{if(y.mipmaps.length>0){N.__webglFramebuffer=[];for(let H=0;H<y.mipmaps.length;H++)N.__webglFramebuffer[H]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(j)for(let H=0,k=$.length;H<k;H++){let rt=n.get($[H]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&pt(w)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let H=0;H<$.length;H++){let k=$[H];N.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[H]);let rt=r.convert(k.format,k.colorSpace),P=r.convert(k.type),J=A(k.internalFormat,rt,P,k.normalized,k.colorSpace,w.isXRRenderTarget===!0),z=ie(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,z,J,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,N.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(N.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,y);for(let H=0;H<6;H++)if(y.mipmaps.length>0)for(let k=0;k<y.mipmaps.length;k++)qt(N.__webglFramebuffer[H][k],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,k);else qt(N.__webglFramebuffer[H],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);b(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(j){for(let H=0,k=$.length;H<k;H++){let rt=$[H],P=n.get(rt),J=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,P.__webglTexture),Xt(J,rt),qt(N.__webglFramebuffer,w,rt,i.COLOR_ATTACHMENT0+H,J,0),b(rt)&&M(J)}e.unbindTexture()}else{let H=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(H=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,et.__webglTexture),Xt(H,y),y.mipmaps.length>0)for(let k=0;k<y.mipmaps.length;k++)qt(N.__webglFramebuffer[k],w,y,i.COLOR_ATTACHMENT0,H,k);else qt(N.__webglFramebuffer,w,y,i.COLOR_ATTACHMENT0,H,0);b(y)?M(H):y.mipmaps.length>0&&i.texParameteri(H,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&ve(w)}function F(w){let y=w.textures;for(let N=0,et=y.length;N<et;N++){let $=y[N];if(b($)&&$.mipmapsAutoUpdate===!0){let st=T(w),j=n.get($).__webglTexture;e.bindTexture(st,j),M(st),e.unbindTexture()}}}let me=[];function Yt(w){if(w.samples>0){if(pt(w)===!1){let y=w.textures,N=w.width,et=w.height,$=i.COLOR_BUFFER_BIT,st=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=n.get(w),H=y.length>1;if(H)for(let rt=0;rt<y.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let rt=0;rt<y.length;rt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),H){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,j.__webglColorRenderbuffer[rt]);let P=n.get(y[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,N,et,0,0,N,et,$,i.NEAREST),l===!0&&(me.length=0,me.push(i.COLOR_ATTACHMENT0+rt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&me.push(st),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let rt=0;rt<y.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,j.__webglColorRenderbuffer[rt]);let P=n.get(y[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,P,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ie(w){return Math.min(s.maxSamples,w.samples)}function pt(w){let y=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function le(w){let y=a.render.frame;u.get(w)!==y&&(u.set(w,y),w.update())}function O(w,y){let N=w.colorSpace,et=w.format,$=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||N!==ha&&N!==Li&&(Qt.getTransfer(N)===ae?(et!==Qn||$!==Cn)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",N)),y}function ht(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=xt,this.resetTextureUnits=tt,this.getTextureUnits=it,this.setTextureUnits=ot,this.setTexture2D=ct,this.setTexture2DArray=mt,this.setTexture3D=yt,this.setTextureCube=dt,this.rebindTextures=Pe,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=pt,this.dispose=G}function $M(i,t){function e(n,s=Li){let r,a=Qt.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ih)return i.BYTE;if(n===sh)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===Ol)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===lh)return i.RGB;if(n===Qn)return i.RGBA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===zl)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===es)return i.RG;if(n===Gl)return i.RG_INTEGER;if(n===Hl)return i.RGBA_INTEGER;if(n===Na||n===Ua||n===Fa||n===Oa)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wl||n===Xl||n===Zl||n===ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===Jl||n===Kl||n===Ql||n===$l||n===Ba||n===jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yl||n===Jl)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ql)return r.COMPRESSED_R11_EAC;if(n===$l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ba)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===uc||n===hc||n===fc||n===dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ec)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ic)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pc||n===mc||n===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pc)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===xc||n===ka||n===vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var jM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tS=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fn({vertexShader:jM,fragmentShader:tS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _n(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rh=class extends ni{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,_=null,g=typeof XRWebGLBinding<"u",p=new Ah,m={},v=e.getContextAttributes(),b=null,M=null,T=[],A=[],x=new Vt,S=null,C=null,R=new Xe;R.viewport=new Me;let D=new Xe;D.viewport=new Me;let U=[R,D],B=new Ll,I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ct=T[Z];return ct===void 0&&(ct=new Sr,T[Z]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(Z){let ct=T[Z];return ct===void 0&&(ct=new Sr,T[Z]=ct),ct.getGripSpace()},this.getHand=function(Z){let ct=T[Z];return ct===void 0&&(ct=new Sr,T[Z]=ct),ct.getHandSpace()};function Y(Z){let ct=A.indexOf(Z.inputSource);if(ct===-1)return;let mt=T[ct];mt!==void 0&&(mt.update(Z.inputSource,Z.frame,c||a),mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",nt);for(let Z=0;Z<T.length;Z++){let ct=A[Z];ct!==null&&(A[Z]=null,T[Z].disconnect(ct))}I=null,G=null,p.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(b),h=null,f=null,d=null,s=null,M=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",V),s.addEventListener("inputsourceschange",nt),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,yt=null,dt=null;v.depth&&(dt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=v.stencil?Di:Ai,yt=v.stencil?Is:Jn);let It={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(It),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new wn(f.textureWidth,f.textureHeight,{format:Qn,type:Cn,depthTexture:new Pi(f.textureWidth,f.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new wn(h.framebufferWidth,h.framebufferHeight,{format:Qn,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function nt(Z){for(let ct=0;ct<Z.removed.length;ct++){let mt=Z.removed[ct],yt=A.indexOf(mt);yt>=0&&(A[yt]=null,T[yt].disconnect(mt))}for(let ct=0;ct<Z.added.length;ct++){let mt=Z.added[ct],yt=A.indexOf(mt);if(yt===-1){for(let It=0;It<T.length;It++)if(It>=A.length){A.push(mt),yt=It;break}else if(A[It]===null){A[It]=mt,yt=It;break}if(yt===-1)break}let dt=T[yt];dt&&dt.connect(mt)}}function K(Z,ct){ct===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ct.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ct=Z.near,mt=Z.far;p.texture!==null&&(p.depthNear>0&&(ct=p.depthNear),p.depthFar>0&&(mt=p.depthFar)),B.near=D.near=R.near=ct,B.far=D.far=R.far=mt,(I!==B.near||G!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),I=B.near,G=B.far),B.layers.mask=Z.layers.mask|6,R.layers.mask=B.layers.mask&-5,D.layers.mask=B.layers.mask&-3;let yt=Z.parent,dt=B.cameras;K(B,yt);for(let It=0;It<dt.length;It++)K(dt[It],yt);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),tt(Z,B,yt)};function tt(Z,ct,mt){mt===null?Z.matrix.copy(ct.matrixWorld):(Z.matrix.copy(mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ct.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ct.projectionMatrix),Z.projectionMatrixInverse.copy(ct.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=hl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(Z){return m[Z]};let it=null;function ot(Z,ct){if(u=ct.getViewerPose(c||a),_=ct,u!==null){let mt=u.views;h!==null&&(t.setRenderTargetFramebuffer(M,h.framebuffer),t.setRenderTarget(M));let yt=!1;mt.length!==B.cameras.length&&(B.cameras.length=0,yt=!0);for(let wt=0;wt<mt.length;wt++){let Xt=mt[wt],Ut=null;if(h!==null)Ut=h.getViewport(Xt);else{let Zt=d.getViewSubImage(f,Xt);Ut=Zt.viewport,wt===0&&(t.setRenderTargetTextures(M,Zt.colorTexture,Zt.depthStencilTexture),t.setRenderTarget(M))}let Dt=U[wt];Dt===void 0&&(Dt=new Xe,Dt.layers.enable(wt),Dt.viewport=new Me,U[wt]=Dt),Dt.matrix.fromArray(Xt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Xt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),wt===0&&(B.matrix.copy(Dt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),yt===!0&&B.cameras.push(Dt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let wt=d.getDepthInformation(mt[0]);wt&&wt.isValid&&wt.texture&&p.init(wt,s.renderState)}if(dt&&dt.includes("camera-access")&&g){t.state.unbindTexture(),d=n.getBinding();for(let wt=0;wt<mt.length;wt++){let Xt=mt[wt].camera;if(Xt){let Ut=m[Xt];Ut||(Ut=new Aa,m[Xt]=Ut);let Dt=d.getCameraImage(Xt);Ut.sourceTexture=Dt}}}}for(let mt=0;mt<T.length;mt++){let yt=A[mt],dt=T[mt];yt!==null&&dt!==void 0&&dt.update(yt,ct,c||a)}it&&it(Z,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),_=null}let xt=new hm;xt.setAnimationLoop(ot),this.setAnimationLoop=function(Z){it=Z},this.dispose=function(){}}},eS=new ce,Mm=new kt;Mm.set(-1,0,0,0,1,0,0,0,1);function nS(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,mh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,b,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&h(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===un&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===un&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),b=v.envMap,M=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(eS.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Mm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=b*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===un&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function iS(i,t,e,n){let s={},r={};function a(v,b){let M=b.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,b){let M=s[v.id];M===void 0&&(_(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",p));let T=b.program;n.updateUBOMapping(v,T);let A=t.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){let b=i.createBuffer(),M=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,x=M.length;A<x;A++){let S=M[A];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)u(S[C],A,C,T);else u(S,A,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,b,M,T){if(f(v,b,M,T)===!0){let A=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let C=0;C<x.length;C++){let R=x[C],D=g(R,!0);d(R,v.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,v.__data)}}function d(v,b,M){typeof v=="number"||typeof v=="boolean"?b[M]=v:v.isMatrix3?(b[M]=v.elements[0],b[M+1]=v.elements[1],b[M+2]=v.elements[2],b[M+3]=0,b[M+4]=v.elements[3],b[M+5]=v.elements[4],b[M+6]=v.elements[5],b[M+7]=0,b[M+8]=v.elements[6],b[M+9]=v.elements[7],b[M+10]=v.elements[8],b[M+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-M),M):v.toArray(b,M)}function f(v,b,M,T){let A=v.value,x=b+"_"+M;if(Array.isArray(A)){T[x]===void 0&&(T[x]=[]);let S=T[x],C=!1;for(let R=0;R<A.length;R++)h(A[R],S,R)===!0&&(C=!0);return C}return h(A,T,x)}function h(v,b,M){if(b[M]===void 0)return typeof v=="number"||typeof v=="boolean"?b[M]=v:ArrayBuffer.isView(v)?b[M]=v.slice():b[M]=v.clone(),!0;{let T=b[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return b[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function _(v){let b=v.uniforms,M=0,T=16;for(let x=0,S=b.length;x<S;x++){let C=Array.isArray(b[x])?b[x]:[b[x]];for(let R=0,D=C.length;R<D;R++){let U=C[R],B=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(b[x])||Array.isArray(U.value),G=M;for(let V=0,nt=B.length;V<nt;V++){let K=B[V],tt=g(K,I),it=M%T,ot=it%tt.boundary,xt=it+ot;M+=ot,xt!==0&&T-xt<tt.storage&&(M+=T-xt),V===0&&(G=M),M+=tt.storage}let Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((M-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}let A=M%T;return A>0&&(M+=T-A),v.__size=M,v.__cache={},this}function g(v,b){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let b=v.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var sS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function rS(){return li===null&&(li=new Sa(sS,16,16,es,Kn),li.name="DFG_LUT",li.minFilter=cn,li.magFilter=cn,li.wrapS=ei,li.wrapT=ei,li.generateMipmaps=!1,li.needsUpdate=!0),li}var Nr=class{constructor(t={}){let{canvas:e=Dp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=Cn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let g=h,p=new Set([Hl,Gl,Vl]),m=new Set([Cn,Jn,Dr,Is,Bl,kl]),v=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,A=null,x=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,U=null,B=null,I=null,G=null;this._outputColorSpace=Tn;let Y=0,V=0,nt=null,K=-1,tt=null,it=new Me,ot=new Me,xt=null,Z=new Ht(0),ct=0,mt=e.width,yt=e.height,dt=1,It=null,oe=null,wt=new Me(0,0,mt,yt),Xt=new Me(0,0,mt,yt),Ut=!1,Dt=new ws,Zt=new _l,Ft=!1,xe=!1,qt=new ce,Ce=new q,se=new Me,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Te(){return nt===null?dt:1}let F=n;function me(E,L){return e.getContext(E,L)}let Yt,ie,pt,le,O,ht,w,y,N,et,$,st,j,H,k,rt,P,J,z,lt,at,ft,bt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",vt,!1),F===null){let L="webgl2";if(F=me(L,E),F===null)throw me(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Et()}catch(E){throw e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Bt("WebGLRenderer: "+E.message),E}function Et(){Yt=new _y(F),Yt.init(),at=new $M(F,Yt),ie=new ry(F,Yt,t,at),pt=new KM(F,Yt),ie.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),B=F.createFramebuffer(),I=F.createFramebuffer(),G=F.createFramebuffer(),le=new vy(F),O=new FM,ht=new QM(F,Yt,pt,O,ie,at,le),w=new my(R),y=new M0(F),ft=new iy(F,y),N=new gy(F,y,le,ft),et=new My(F,N,y,ft,le),J=new yy(F,ie,ht),k=new ay(O),$=new UM(R,w,Yt,ie,ft,k),st=new nS(R,O),j=new BM,H=new WM(Yt),P=new ny(R,w,pt,et,_,l),rt=new JM(R,et,ie),bt=new iS(F,le,ie,pt),z=new sy(F,Yt,le),lt=new xy(F,Yt,le),le.programs=$.programs,R.capabilities=ie,R.extensions=Yt,R.properties=O,R.renderLists=j,R.shadowMap=rt,R.state=pt,R.info=le}g!==Cn&&(C=new by(g,e.width,e.height,o,s,r));let ut=new Rh(R,F);this.xr=ut,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=Yt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Yt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(E){E!==void 0&&(dt=E,this.setSize(mt,yt,!1))},this.getSize=function(E){return E.set(mt,yt)},this.setSize=function(E,L,Q=!0){if(ut.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=E,yt=L,e.width=Math.floor(E*dt),e.height=Math.floor(L*dt),Q===!0&&(e.style.width=E+"px",e.style.height=L+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,L)},this.getDrawingBufferSize=function(E){return E.set(mt*dt,yt*dt).floor()},this.setDrawingBufferSize=function(E,L,Q){mt=E,yt=L,dt=Q,e.width=Math.floor(E*Q),e.height=Math.floor(L*Q),this.setViewport(0,0,E,L)},this.setEffects=function(E){if(g===Cn){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let L=0;L<E.length;L++)if(E[L].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(it)},this.getViewport=function(E){return E.copy(wt)},this.setViewport=function(E,L,Q,W){E.isVector4?wt.set(E.x,E.y,E.z,E.w):wt.set(E,L,Q,W),pt.viewport(it.copy(wt).multiplyScalar(Te()).round())},this.getScissor=function(E){return E.copy(Xt)},this.setScissor=function(E,L,Q,W){E.isVector4?Xt.set(E.x,E.y,E.z,E.w):Xt.set(E,L,Q,W),pt.scissor(ot.copy(Xt).multiplyScalar(Te()).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(E){pt.setScissorTest(Ut=E)},this.setOpaqueSort=function(E){It=E},this.setTransparentSort=function(E){oe=E},this.getClearColor=function(E){return E.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(E=!0,L=!0,Q=!0){let W=0;if(E){let X=!1;if(nt!==null){let gt=nt.texture.format;X=p.has(gt)}if(X){let gt=nt.texture.type,At=m.has(gt),_t=P.getClearColor(),St=P.getClearAlpha(),Pt=_t.r,zt=_t.g,Jt=_t.b;At?(v[0]=Pt,v[1]=zt,v[2]=Jt,v[3]=St,F.clearBufferuiv(F.COLOR,0,v)):(b[0]=Pt,b[1]=zt,b[2]=Jt,b[3]=St,F.clearBufferiv(F.COLOR,0,b))}else W|=F.COLOR_BUFFER_BIT}L&&(W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),P.dispose(),j.dispose(),H.dispose(),ht.dispose(),O.dispose(),w.dispose(),et.dispose(),N.dispose(),ft.dispose(),bt.dispose(),$.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",$n),ut.removeEventListener("sessionend",Yr),mi.stop()};function Tt(E){E.preventDefault(),pa("WebGLRenderer: Context Lost."),D=!0}function Ot(){pa("WebGLRenderer: Context Restored."),D=!1;let E=le.autoReset,L=rt.enabled,Q=rt.autoUpdate,W=rt.needsUpdate,X=rt.type;Et(),le.autoReset=E,rt.enabled=L,rt.autoUpdate=Q,rt.needsUpdate=W,rt.type=X}function vt(E){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $t(E){let L=E.target;L.removeEventListener("dispose",$t),Gt(L)}function Gt(E){jt(E),O.remove(E)}function jt(E){let L=O.get(E).programs;L!==void 0&&(L.forEach(function(Q){$.releaseProgram(Q)}),E.isShaderMaterial&&$.releaseShaderCache(E))}this.renderBufferDirect=function(E,L,Q,W,X,gt){L===null&&(L=ve);let At=X.isMesh&&X.matrixWorld.determinantAffine()<0,_t=ki(E,L,Q,W,X);pt.setMaterial(W,At);let St=Q.index,Pt=1;if(W.wireframe===!0){if(St=N.getWireframeAttribute(Q),St===void 0)return;Pt=2}let zt=Q.drawRange,Jt=Q.attributes.position,Rt=zt.start*Pt,Kt=(zt.start+zt.count)*Pt;gt!==null&&(Rt=Math.max(Rt,gt.start*Pt),Kt=Math.min(Kt,(gt.start+gt.count)*Pt)),St!==null?(Rt=Math.max(Rt,0),Kt=Math.min(Kt,St.count)):Jt!=null&&(Rt=Math.max(Rt,0),Kt=Math.min(Kt,Jt.count));let Le=Kt-Rt;if(Le<0||Le===1/0)return;ft.setup(X,W,_t,Q,St);let de,he=z;if(St!==null&&(de=y.get(St),he=lt,he.setIndex(de)),X.isMesh)W.wireframe===!0?(pt.setLineWidth(W.wireframeLinewidth*Te()),he.setMode(F.LINES)):he.setMode(F.TRIANGLES);else if(X.isLine){let Ke=W.linewidth;Ke===void 0&&(Ke=1),pt.setLineWidth(Ke*Te()),X.isLineSegments?he.setMode(F.LINES):X.isLineLoop?he.setMode(F.LINE_LOOP):he.setMode(F.LINE_STRIP)}else X.isPoints?he.setMode(F.POINTS):X.isSprite&&he.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))he.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ke=X._multiDrawStarts,Ct=X._multiDrawCounts,on=X._multiDrawCount,re=St?y.get(St).bytesPerElement:1,ps=O.get(W).currentProgram.getUniforms();for(let Qe=0;Qe<on;Qe++)ps.setValue(F,"_gl_DrawID",Qe),he.render(Ke[Qe]/re,Ct[Qe])}else if(X.isInstancedMesh)he.renderInstances(Rt,Le,X.count);else if(Q.isInstancedBufferGeometry){let Ke=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ct=Math.min(Q.instanceCount,Ke);he.renderInstances(Rt,Le,Ct)}else he.render(Rt,Le)};function He(E,L,Q,W){U!==null&&E.isNodeMaterial&&U.setObject(W,E),Ft===!0&&k.setState(E,Q,!1),E.transparent===!0&&E.side===ai&&E.forceSinglePass===!1?(E.side=un,E.needsUpdate=!0,ds(E,L,W),E.side=ji,E.needsUpdate=!0,ds(E,L,W),E.side=ai):ds(E,L,W)}this.compile=function(E,L,Q=null){Q===null&&(Q=E),U!==null&&U.renderStart(E,L,Q),A=H.get(Q),A.init(L),S.push(A),Q.traverseVisible(function(X){X.isLight&&X.layers.test(L.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),E!==Q&&E.traverseVisible(function(X){X.isLight&&X.layers.test(L.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),A.setupLights(),U!==null&&U.updateLights(A.state.lightsArray),xe=this.localClippingEnabled,Ft=k.init(this.clippingPlanes,xe),Ft===!0&&k.setGlobalState(this.clippingPlanes,L),U!==null&&rt.render(A.state.shadowsArray,Q,L);let W=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let gt=X.material;if(gt)if(Array.isArray(gt))for(let At=0;At<gt.length;At++){let _t=gt[At];He(_t,Q,L,X),W.add(_t)}else He(gt,Q,L,X),W.add(gt)}),A=S.pop(),U!==null&&U.renderEnd(),W},this.compileAsync=function(E,L,Q=null){let W=this.compile(E,L,Q);return new Promise(X=>{function gt(){if(W.forEach(function(At){let St=O.get(At).currentProgram;(St===void 0||St.isReady())&&W.delete(At)}),W.size===0){X(E);return}setTimeout(gt,10)}Yt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Ws=null;function Xs(E){Ws&&Ws(E)}function $n(){mi.stop()}function Yr(){mi.start()}let mi=new hm;mi.setAnimationLoop(Xs),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(E){Ws=E,ut.setAnimationLoop(E),E===null?mi.stop():mi.start()},ut.addEventListener("sessionstart",$n),ut.addEventListener("sessionend",Yr),this.render=function(E,L){if(L!==void 0&&L.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(E,L);let Q=ut.enabled===!0&&ut.isPresenting===!0,W=C!==null&&(nt===null||Q)&&C.begin(R,nt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(L),L=ut.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,L,nt),A=H.get(E,S.length),A.init(L),A.state.textureUnits=ht.getTextureUnits(),S.push(A),qt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Zt.setFromArrayCamera(L):Dt.setFromProjectionMatrix(qt,Un,L.reversedDepth),xe=this.localClippingEnabled,Ft=k.init(this.clippingPlanes,xe),T=j.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let At=R.xr.getDepthSensingMesh();At!==null&&Jr(At,L,-1/0,R.sortObjects)}Jr(E,L,0,R.sortObjects),T.finish(),U!==null&&U.updateLights(A.state.lightsArray),R.sortObjects===!0&&T.sort(It,oe),Pe=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Pe&&P.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),Ft===!0&&k.beginShadows();let X=A.state.shadowsArray;if(rt.render(X,E,L),Ft===!0&&k.endShadows(),(W&&C.hasRenderPass())===!1){let At=T.opaque,_t=T.transmissive;if(A.setupLights(),L.isArrayCamera){let St=L.cameras;if(_t.length>0)for(let Pt=0,zt=St.length;Pt<zt;Pt++){let Jt=St[Pt];lo(At,_t,E,Jt)}Pe&&P.render(E);for(let Pt=0,zt=St.length;Pt<zt;Pt++){let Jt=St[Pt];oo(T,E,Jt,Jt.viewport)}}else _t.length>0&&lo(At,_t,E,L),Pe&&P.render(E),oo(T,E,L)}nt!==null&&V===0&&(ht.updateMultisampleRenderTarget(nt),ht.updateRenderTargetMipmap(nt)),W&&C.end(R),E.isScene===!0&&E.onAfterRender(R,E,L),ft.resetDefaultState(),K=-1,tt=null,S.pop(),S.length>0?(A=S[S.length-1],ht.setTextureUnits(A.state.textureUnits),Ft===!0&&k.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,U!==null&&U.renderEnd()};function Jr(E,L,Q,W){if(E.visible===!1)return;if(E.layers.test(L.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(L);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){let At=L.isArrayCamera?Zt:Dt;if(!E.frustumCulled||E.intersectsFrustum(At)){W&&se.setFromMatrixPosition(E.matrixWorld).applyMatrix4(qt);let _t=et.update(E),St=E.material;St.visible&&T.push(E,_t,St,Q,se.z,null,L)}}else if(E.isMesh||E.isLine||E.isPoints){let At=L.isArrayCamera?Zt:Dt;if(!E.frustumCulled||E.intersectsFrustum(At)){let _t=et.update(E),St=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),se.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),se.copy(_t.boundingSphere.center)),se.applyMatrix4(E.matrixWorld).applyMatrix4(qt)),Array.isArray(St)){let Pt=_t.groups;for(let zt=0,Jt=Pt.length;zt<Jt;zt++){let Rt=Pt[zt],Kt=St[Rt.materialIndex];Kt&&Kt.visible&&T.push(E,_t,Kt,Q,se.z,Rt,L)}}else St.visible&&T.push(E,_t,St,Q,se.z,null,L)}}}let gt=E.children;for(let At=0,_t=gt.length;At<_t;At++)Jr(gt[At],L,Q,W)}function oo(E,L,Q,W){let{opaque:X,transmissive:gt,transparent:At}=E;A.setupLightsView(Q),Ft===!0&&k.setGlobalState(R.clippingPlanes,Q),W&&pt.viewport(it.copy(W)),X.length>0&&Zs(X,L,Q),gt.length>0&&Zs(gt,L,Q),At.length>0&&Zs(At,L,Q),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function lo(E,L,Q,W){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[W.id]===void 0){let Rt=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[W.id]=new wn(1,1,{generateMipmaps:!0,type:Rt?Kn:Cn,minFilter:Ii,samples:Math.max(4,ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let gt=A.state.transmissionRenderTarget[W.id],At=W.viewport||it;gt.setSize(At.z*R.transmissionResolutionScale,At.w*R.transmissionResolutionScale);let _t=R.getRenderTarget(),St=R.getActiveCubeFace(),Pt=R.getActiveMipmapLevel();R.setRenderTarget(gt),R.getClearColor(Z),ct=R.getClearAlpha(),ct<1&&R.setClearColor(16777215,.5),R.clear(),Pe&&P.render(Q);let zt=R.toneMapping;R.toneMapping=oi;let Jt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),A.setupLightsView(W),Ft===!0&&k.setGlobalState(R.clippingPlanes,W),Zs(E,Q,W),ht.updateMultisampleRenderTarget(gt),ht.updateRenderTargetMipmap(gt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let Kt=0,Le=L.length;Kt<Le;Kt++){let de=L[Kt],{object:he,geometry:Ke,material:Ct,group:on}=de;if(Ct.side===ai&&he.layers.test(W.layers)){let re=Ct.side;Ct.side=un,Ct.needsUpdate=!0,Kr(he,Q,W,Ke,Ct,on),Ct.side=re,Ct.needsUpdate=!0,Rt=!0}}Rt===!0&&(ht.updateMultisampleRenderTarget(gt),ht.updateRenderTargetMipmap(gt))}R.setRenderTarget(_t,St,Pt),R.setClearColor(Z,ct),Jt!==void 0&&(W.viewport=Jt),R.toneMapping=zt}function Zs(E,L,Q){let W=L.isScene===!0?L.overrideMaterial:null;for(let X=0,gt=E.length;X<gt;X++){let At=E[X],{object:_t,geometry:St,group:Pt}=At,zt=At.material;zt.allowOverride===!0&&W!==null&&(zt=W),_t.layers.test(Q.layers)&&Kr(_t,L,Q,St,zt,Pt)}}function Kr(E,L,Q,W,X,gt){U!==null&&X.isNodeMaterial&&U.setObject(E,X),E.onBeforeRender(R,L,Q,W,X,gt),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(R,L,Q,W,E,gt),X.transparent===!0&&X.side===ai&&X.forceSinglePass===!1?(X.side=un,X.needsUpdate=!0,R.renderBufferDirect(Q,L,W,X,E,gt),X.side=ji,X.needsUpdate=!0,R.renderBufferDirect(Q,L,W,X,E,gt),X.side=ai):R.renderBufferDirect(Q,L,W,X,E,gt),E.onAfterRender(R,L,Q,W,X,gt)}function co(E){let L=0;for(let Q of E)Q.texture!==null&&L++;return L}function ds(E,L,Q){L.isScene!==!0&&(L=ve);let W=O.get(E),X=A.state.lights,gt=A.state.shadowsArray,At=X.state.version,_t=$.getParameters(E,X.state,gt,L,Q,A.state.lightProbeGridArray),St=$.getProgramCacheKey(_t),Pt=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?L.environment:null,W.fog=L.fog;let zt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=w.get(E.envMap||W.environment,zt),W.envMapRotation=W.environment!==null&&E.envMap===null?L.environmentRotation:E.envMapRotation,Pt===void 0&&(E.addEventListener("dispose",$t),Pt=new Map,W.programs=Pt,W.programVariants=new Map);let Jt=Pt.get(St);if(Jt!==void 0){if(W.currentProgram===Jt&&W.lightsStateVersion===At)return Ie(E,_t),Jt}else _t.uniforms=$.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,Q,_t),E.onBeforeCompile(_t,R),Jt=$.acquireProgram(_t,St),Pt.set(St,Jt),W.uniforms=_t.uniforms;let Rt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Rt.clippingPlanes=k.uniform),Ie(E,_t),W.needsLights=qs(E),W.lightsStateVersion=At,W.needsLights&&(Rt.ambientLightColor.value=X.state.ambient,Rt.lightProbe.value=X.state.probe,Rt.sunLights.value=X.state.sun,Rt.sunLightShadows.value=X.state.sunShadow,Rt.directionalLights.value=X.state.directional,Rt.directionalLightShadows.value=X.state.directionalShadow,Rt.spotLights.value=X.state.spot,Rt.spotLightShadows.value=X.state.spotShadow,Rt.rectAreaLights.value=X.state.rectArea,Rt.ltc_1.value=X.state.rectAreaLTC1,Rt.ltc_2.value=X.state.rectAreaLTC2,Rt.pointLights.value=X.state.point,Rt.pointLightShadows.value=X.state.pointShadow,Rt.hemisphereLights.value=X.state.hemi,Rt.sunShadowMatrix.value=X.state.sunShadowMatrix,Rt.sunShadowCascade.value=X.state.sunShadowCascade,Rt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Rt.spotLightMatrix.value=X.state.spotLightMatrix,Rt.spotLightMap.value=X.state.spotLightMap,Rt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=co(A.state.lightProbeGridArray),W.currentProgram=Jt,W.uniformsList=null,Jt}function Jc(E,L,Q,W,X){let gt=O.get(E),At=gt.currentProgram.id+","+W+","+X,_t=gt.programVariants.get(At);return _t===void 0?(_t=ds(E,L,Q),gt.programVariants.set(At,_t)):(gt.currentProgram=_t,gt.uniformsList=null,gt.outputColorSpace=W,gt.toneMapping=X),_t}function uo(E){if(E.uniformsList===null){let L=E.currentProgram.getUniforms();E.uniformsList=Lr.seqWithValue(L.seq,E.uniforms)}return E.uniformsList}function Ie(E,L){let Q=O.get(E);Q.outputColorSpace=L.outputColorSpace,Q.batching=L.batching,Q.batchingColor=L.batchingColor,Q.instancing=L.instancing,Q.instancingColor=L.instancingColor,Q.instancingMorph=L.instancingMorph,Q.skinning=L.skinning,Q.morphTargets=L.morphTargets,Q.morphNormals=L.morphNormals,Q.morphColors=L.morphColors,Q.morphTargetsCount=L.morphTargetsCount,Q.numClippingPlanes=L.numClippingPlanes,Q.numIntersection=L.numClipIntersection,Q.vertexAlphas=L.vertexAlphas,Q.vertexTangents=L.vertexTangents,Q.toneMapping=L.toneMapping}function ki(E,L,Q,W,X){L.isScene!==!0&&(L=ve),ht.resetTextureUnits();let gt=L.fog,At=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?L.environment:null,_t=nt===null?R.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Qt.workingColorSpace,St=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Pt=w.get(W.envMap||At,St),zt=W.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Jt=!!Q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Rt=!!Q.morphAttributes.position,Kt=!!Q.morphAttributes.normal,Le=!!Q.morphAttributes.color,de=oi;W.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(de=R.toneMapping);let he=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ke=he!==void 0?he.length:0,Ct=O.get(W),on=A.state.lights;if(Ft===!0&&(xe===!0||E!==tt)){let ye=E===tt&&W.id===K;k.setState(W,E,ye)}let re=!1,ps=!1;W.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==on.state.version||X.isBatchedMesh&&Ct.batching===!1||!X.isBatchedMesh&&Ct.batching===!0||X.isBatchedMesh&&Ct.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ct.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ct.instancing===!1||!X.isInstancedMesh&&Ct.instancing===!0||X.isSkinnedMesh&&Ct.skinning===!1||!X.isSkinnedMesh&&Ct.skinning===!0||X.isInstancedMesh&&Ct.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ct.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ct.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ct.instancingMorph===!1&&X.morphTexture!==null||Ct.envMap!==Pt||W.fog===!0&&Ct.fog!==gt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==k.numPlanes||Ct.numIntersection!==k.numIntersection)||Ct.vertexAlphas!==zt||Ct.vertexTangents!==Jt||Ct.morphTargets!==Rt||Ct.morphNormals!==Kt||Ct.morphColors!==Le||Ct.morphTargetsCount!==Ke||Ct.numLightProbeGrids!==co(A.state.lightProbeGridArray)?re=!0:(Ct.outputColorSpace!==_t||Ct.toneMapping!==de)&&(ps=!0):(re=!0,Ct.__version=W.version);let Qe=Ct.currentProgram;(re===!0||ps===!0)&&(Qe=ps===!0?Jc(W,L,X,_t,de):ds(W,L,X),U&&W.isNodeMaterial&&U.onUpdateProgram(W,Qe,Ct));let ho=!1,zi=!1,ms=!1,ne=Qe.getUniforms(),We=Ct.uniforms;if(pt.useProgram(Qe.program)&&(ho=!0,zi=!0,ms=!0),W.id!==K&&(K=W.id,zi=!0),ho||tt!==E){pt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ne.setValue(F,"projectionMatrix",E.projectionMatrix),ne.setValue(F,"viewMatrix",E.matrixWorldInverse);let ze=ne.map.cameraPosition;ze!==void 0&&ze.setValue(F,Ce.setFromMatrixPosition(E.matrixWorld)),ie.logarithmicDepthBuffer&&ne.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ne.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),tt!==E&&(tt=E,zi=!0,ms=!0)}if(Ct.needsLights&&(on.state.sunShadowMap.length>0&&ne.setValue(F,"sunShadowMap",on.state.sunShadowMap,ht),on.state.directionalShadowMap.length>0&&ne.setValue(F,"directionalShadowMap",on.state.directionalShadowMap,ht),on.state.spotShadowMap.length>0&&ne.setValue(F,"spotShadowMap",on.state.spotShadowMap,ht),on.state.pointShadowMap.length>0&&ne.setValue(F,"pointShadowMap",on.state.pointShadowMap,ht)),X.isSkinnedMesh){ne.setOptional(F,X,"bindMatrix"),ne.setOptional(F,X,"bindMatrixInverse");let ye=X.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),ne.setValue(F,"boneTexture",ye.boneTexture,ht))}X.isBatchedMesh&&(ne.setOptional(F,X,"batchingTexture"),ne.setValue(F,"batchingTexture",X._matricesTexture,ht),ne.setOptional(F,X,"batchingIdTexture"),ne.setValue(F,"batchingIdTexture",X._indirectTexture,ht),ne.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&ne.setValue(F,"batchingColorTexture",X._colorsTexture,ht));let Vn=Q.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&J.update(X,Q,Qe),(zi||Ct.receiveShadow!==X.receiveShadow)&&(Ct.receiveShadow=X.receiveShadow,ne.setValue(F,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&L.environment!==null&&(We.envMapIntensity.value=L.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=rS()),zi){if(ne.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ct.needsLights&&_i(We,ms),gt&&W.fog===!0&&st.refreshFogUniforms(We,gt),st.refreshMaterialUniforms(We,W,dt,yt,A.state.transmissionRenderTarget[E.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let ye=M,ze=0;for(let xi of A.state.lightProbeGridArray)xi.texture!==null&&(ye.textures[ze]=xi.texture,ye.min[ze]=xi.boundingBox.min,ye.max[ze]=xi.boundingBox.max,ye.resolution[ze]=xi.resolution,ze++);for(let xi in ye)ye[xi].length=ze;We.probesSH.value=ye.textures,We.probesMin.value=ye.min,We.probesMax.value=ye.max,We.probesResolution.value=ye.resolution}Lr.upload(F,uo(Ct),We,ht)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Lr.upload(F,uo(Ct),We,ht),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ne.setValue(F,"center",X.center),ne.setValue(F,"modelViewMatrix",X.modelViewMatrix),ne.setValue(F,"normalMatrix",X.normalMatrix),ne.setValue(F,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let ye=W.uniformsGroups;for(let ze=0,xi=ye.length;ze<xi;ze++){let Bf=ye[ze];bt.update(Bf,Qe),bt.bind(Bf,Qe)}}return Qe}function _i(E,L){E.ambientLightColor.needsUpdate=L,E.lightProbe.needsUpdate=L,E.sunLights.needsUpdate=L,E.sunLightShadows.needsUpdate=L,E.directionalLights.needsUpdate=L,E.directionalLightShadows.needsUpdate=L,E.pointLights.needsUpdate=L,E.pointLightShadows.needsUpdate=L,E.spotLights.needsUpdate=L,E.spotLightShadows.needsUpdate=L,E.rectAreaLights.needsUpdate=L,E.hemisphereLights.needsUpdate=L}function qs(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(E,L,Q){let W=O.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),O.get(E.texture).__webglTexture=L,O.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,L){let Q=O.get(E);Q.__webglFramebuffer=L,Q.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(E,L=0,Q=0){nt=E,Y=L,V=Q;let W=null,X=!1,gt=!1;if(E){let _t=O.get(E);if(_t.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(F.FRAMEBUFFER,_t.__webglFramebuffer),it.copy(E.viewport),ot.copy(E.scissor),xt=E.scissorTest,pt.viewport(it),pt.scissor(ot),pt.setScissorTest(xt),K=-1;return}else if(_t.__webglFramebuffer===void 0)ht.setupRenderTarget(E);else if(_t.__hasExternalTextures)ht.rebindTextures(E,O.get(E.texture).__webglTexture,O.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let zt=E.depthTexture;if(_t.__boundDepthTexture!==zt){if(zt!==null&&O.has(zt)&&(E.width!==zt.image.width||E.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(E)}}let St=E.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(gt=!0);let Pt=O.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Pt[L])?W=Pt[L][Q]:W=Pt[L],X=!0):E.samples>0&&ht.useMultisampledRTT(E)===!1?W=O.get(E).__webglMultisampledFramebuffer:Array.isArray(Pt)?W=Pt[Q]:W=Pt,it.copy(E.viewport),ot.copy(E.scissor),xt=E.scissorTest}else it.copy(wt).multiplyScalar(dt).floor(),ot.copy(Xt).multiplyScalar(dt).floor(),xt=Ut;if(Q!==0&&(W=B),pt.bindFramebuffer(F.FRAMEBUFFER,W)&&pt.drawBuffers(E,W),pt.viewport(it),pt.scissor(ot),pt.setScissorTest(xt),X){let _t=O.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+L,_t.__webglTexture,Q)}else if(gt){let _t=L;for(let St=0;St<E.textures.length;St++){let Pt=O.get(E.textures[St]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+St,Pt.__webglTexture,Q,_t)}}else if(E!==null&&Q!==0){let _t=O.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_t.__webglTexture,Q)}K=-1};function gi(E){let L=O.get(E);return(L.__readFormat!==E.format||L.__readType!==E.type)&&(L.__readFormat=E.format,L.__readType=E.type,L.__formatReadable=ie.textureFormatReadable(E.format),L.__typeReadable=ie.textureTypeReadable(E.type)),L}this.readRenderTargetPixels=function(E,L,Q,W,X,gt,At,_t=0){if(!(E&&E.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=O.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At],Array.isArray(St)&&(St=St[0])),St){pt.bindFramebuffer(F.FRAMEBUFFER,St);try{let Pt=E.textures[_t],zt=Pt.format,Jt=Pt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t);let Rt=gi(Pt);if(Rt.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=E.width-W&&Q>=0&&Q<=E.height-X&&F.readPixels(L,Q,W,X,at.convert(zt),at.convert(Jt),gt)}finally{let Pt=nt!==null?O.get(nt).__webglFramebuffer:null;pt.bindFramebuffer(F.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(E,L,Q,W,X,gt,At,_t=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=O.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At],Array.isArray(St)&&(St=St[0])),St)if(L>=0&&L<=E.width-W&&Q>=0&&Q<=E.height-X){pt.bindFramebuffer(F.FRAMEBUFFER,St);let Pt=E.textures[_t],zt=Pt.format,Jt=Pt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t);let Rt=gi(Pt);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Kt),F.bufferData(F.PIXEL_PACK_BUFFER,gt.byteLength,F.STREAM_READ),F.readPixels(L,Q,W,X,at.convert(zt),at.convert(Jt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Le=nt!==null?O.get(nt).__webglFramebuffer:null;pt.bindFramebuffer(F.FRAMEBUFFER,Le);let de=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Np(F,de,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Kt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,gt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Kt),F.deleteSync(de),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,L=null,Q=0){let W=Math.pow(2,-Q),X=Math.floor(E.image.width*W),gt=Math.floor(E.image.height*W),At=L!==null?L.x:0,_t=L!==null?L.y:0;ht.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,Q,0,0,At,_t,X,gt),pt.unbindTexture()},this.copyTextureToTexture=function(E,L,Q=null,W=null,X=0,gt=0){let At,_t,St,Pt,zt,Jt,Rt,Kt,Le,de=E.isCompressedTexture?E.mipmaps[gt]:E.image;if(Q!==null)At=Q.max.x-Q.min.x,_t=Q.max.y-Q.min.y,St=Q.isBox3?Q.max.z-Q.min.z:1,Pt=Q.min.x,zt=Q.min.y,Jt=Q.isBox3?Q.min.z:0;else{let ne=Math.pow(2,-X);At=Math.floor(de.width*ne),_t=Math.floor(de.height*ne),E.isDataArrayTexture?St=de.depth:E.isData3DTexture?St=Math.floor(de.depth*ne):St=1,Pt=0,zt=0,Jt=0}W!==null?(Rt=W.x,Kt=W.y,Le=W.z):(Rt=0,Kt=0,Le=0);let he=at.convert(L.format),Ke=at.convert(L.type),Ct;L.isData3DTexture?(ht.setTexture3D(L,0),Ct=F.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(ht.setTexture2DArray(L,0),Ct=F.TEXTURE_2D_ARRAY):(ht.setTexture2D(L,0),Ct=F.TEXTURE_2D),pt.activeTexture(F.TEXTURE0),pt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,L.flipY),pt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),pt.pixelStorei(F.UNPACK_ALIGNMENT,L.unpackAlignment);let on=pt.getParameter(F.UNPACK_ROW_LENGTH),re=pt.getParameter(F.UNPACK_IMAGE_HEIGHT),ps=pt.getParameter(F.UNPACK_SKIP_PIXELS),Qe=pt.getParameter(F.UNPACK_SKIP_ROWS),ho=pt.getParameter(F.UNPACK_SKIP_IMAGES);pt.pixelStorei(F.UNPACK_ROW_LENGTH,de.width),pt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,de.height),pt.pixelStorei(F.UNPACK_SKIP_PIXELS,Pt),pt.pixelStorei(F.UNPACK_SKIP_ROWS,zt),pt.pixelStorei(F.UNPACK_SKIP_IMAGES,Jt);let zi=E.isDataArrayTexture||E.isData3DTexture,ms=L.isDataArrayTexture||L.isData3DTexture;if(E.isDepthTexture){let ne=O.get(E),We=O.get(L),Vn=O.get(ne.__renderTarget),ye=O.get(We.__renderTarget);pt.bindFramebuffer(F.READ_FRAMEBUFFER,Vn.__webglFramebuffer),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ze=0;ze<St;ze++)zi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,O.get(E).__webglTexture,X,Jt+ze),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,O.get(L).__webglTexture,gt,Le+ze)),F.blitFramebuffer(Pt,zt,Pt+At,zt+_t,Rt,Kt,Rt+At,Kt+_t,F.DEPTH_BUFFER_BIT,F.NEAREST);pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||O.has(E)){let ne=O.get(E),We=O.get(L);pt.bindFramebuffer(F.READ_FRAMEBUFFER,I),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let Vn=0;Vn<St;Vn++)zi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ne.__webglTexture,X,Jt+Vn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ne.__webglTexture,X),ms?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,We.__webglTexture,gt,Le+Vn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,We.__webglTexture,gt),X!==0?F.blitFramebuffer(Pt,zt,Pt+At,zt+_t,Rt,Kt,Rt+At,Kt+_t,F.COLOR_BUFFER_BIT,F.NEAREST):ms?F.copyTexSubImage3D(Ct,gt,Rt,Kt,Le+Vn,Pt,zt,At,_t):F.copyTexSubImage2D(Ct,gt,Rt,Kt,Pt,zt,At,_t);pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ms?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Ct,gt,Rt,Kt,Le,At,_t,St,he,Ke,de.data):L.isCompressedArrayTexture?F.compressedTexSubImage3D(Ct,gt,Rt,Kt,Le,At,_t,St,he,de.data):F.texSubImage3D(Ct,gt,Rt,Kt,Le,At,_t,St,he,Ke,de):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,gt,Rt,Kt,At,_t,he,Ke,de.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,gt,Rt,Kt,de.width,de.height,he,de.data):F.texSubImage2D(F.TEXTURE_2D,gt,Rt,Kt,At,_t,he,Ke,de);pt.pixelStorei(F.UNPACK_ROW_LENGTH,on),pt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,re),pt.pixelStorei(F.UNPACK_SKIP_PIXELS,ps),pt.pixelStorei(F.UNPACK_SKIP_ROWS,Qe),pt.pixelStorei(F.UNPACK_SKIP_IMAGES,ho),gt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&F.generateMipmap(Ct),pt.unbindTexture()},this.initRenderTarget=function(E){O.get(E).__webglFramebuffer===void 0&&ht.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ht.setTextureCube(E,0):E.isData3DTexture?ht.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ht.setTexture2DArray(E,0):ht.setTexture2D(E,0),pt.unbindTexture()},this.resetState=function(){Y=0,V=0,nt=null,pt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var oS=Symbol.for("pv"),lS=0;function ui(i,t,e,n,s,r){t||(t={});var a,o,l=t;if("ref"in l&&typeof i!="function")for(o in l={},t)o=="ref"?a=t[o]:l[o]=t[o];var c={type:i,props:l,key:e,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:oS,__v:--lS,__i:-1,__u:0};return(s||r)&&(c.__source=s,c.__self=r),Lt.vnode&&Lt.vnode(c),c}function cS(){let[i,t]=Hn(!1);return we(()=>{let e=window.matchMedia("(prefers-reduced-motion: reduce)"),n=()=>t(e.matches);return n(),e.addEventListener("change",n),()=>e.removeEventListener("change",n)},[]),i}var Fe={background:"#000000",topRadius:380,waistRadius:53,waistPosition:50,bottomRadius:1150,twist:3,zoom:75,speed:10,direction:"right",lineOptions:{count:240,color:"#ffffff",glow:10},dots:!0,dotOptions:{count:8e3,size:20,color:"#ffffff",glow:10,flicker:10},comets:!0,cometOptions:{count:10,speed:6,color:"#F9731A",glow:6,tail:19,delay:8,collide:6},repel:!1,repelOptions:{radius:60,strength:10}},Wa=Math.PI*2,Ch=60,Ph=1024,Fr=400,Ih=.008,wc=.15,Xa=10,Lm=67,Dh=i=>is(2*Lm-i,1,175),uS=1,hS=4.2,fS=.15,dS=1,pS=1e3,Sm=2,bm=.5,mS=50,_S=9,gS=65,xS=11,vS=1.8,yS=5,Em=1.2,MS=.8,SS=2.5,bS=.04,Lh=16,Nh=.03,Uh=.95,Tm=.1,wm=.8,Am=1.6,Rm=.4,Cm=6,Pm=.6,Im=1.3,ES=8,Dm=1/30,Or={strandStart:0,strandEnd:2,dotStart:1.2,dotEnd:3,cometStart:3,cometEnd:5},TS=.45,is=(i,t,e)=>Math.min(Math.max(i,t),e);function Fh(i,t,e){if(i<=t)return 0;if(i>=e)return 1;let n=(i-t)/(e-t);return 1-(1-n)*(1-n)*(1-n)}function Oh(i){let t=i.length,e=[];for(let s=0;s<t-1;s++)e[s]=(i[s+1][1]-i[s][1])/(i[s+1][0]-i[s][0]);let n=[e[0]];for(let s=1;s<t-1;s++)n[s]=e[s-1]*e[s]<=0?0:(e[s-1]+e[s])/2;n[t-1]=e[t-2];for(let s=0;s<t-1;s++){if(Math.abs(e[s])<1e-12){n[s]=n[s+1]=0;continue}let r=n[s]/e[s],a=n[s+1]/e[s],o=r*r+a*a;if(o>9){let l=3/Math.sqrt(o);n[s]=l*r*e[s],n[s+1]=l*a*e[s]}}return s=>{if(s<=i[0][0])return i[0][1];if(s>=i[t-1][0])return i[t-1][1];let r=0;for(;r<t-2&&i[r+1][0]<s;)r++;let a=i[r+1][0]-i[r][0],o=(s-i[r][0])/a,l=o*o,c=l*o;return(2*c-3*l+1)*i[r][1]+(c-2*l+o)*a*n[r]+(-2*c+3*l)*i[r+1][1]+(c-l)*a*n[r+1]}}function Bh(i){let t=new Float32Array(Ph);for(let e=0;e<Ph;e++)t[e]=i(e/(Ph-1));return t}function kh(i,t){if(t<=0)return i[0];let e=i.length-1;if(t>=1)return i[e];let n=t*e,s=n|0;return i[s]+(i[s+1]-i[s])*(n-s)}function wS(i){let t=is(i.waistAt,.08,.92),e=i.floorRadius,n=i.crownRadius,s=i.twist*Wa,r=Bh(Oh([[0,e],[.24*t,e*.667],[.5*t,e*.3],[.76*t,e*.08],[t,i.waistRadius],[t+.3*(1-t),n*.2],[t+.6*(1-t),n*.44],[1,n]])),a=Bh(Oh([[0,0],[.1,.2],[.2,.8],[.35,2],[.5,Xa*.38],[.75,Xa*.7],[1,Xa]])),o=Bh(Oh([[0,0],[.15,.15*s],[.25,.25*s],[.45,.55*s],[.6,.7*s],[.8,.88*s],[1,s]]));return{writePoint(l,c,u,d,f,h,_,g){let p=kh(r,u),m=kh(a,u),v=kh(o,u)+d+f,b=p+Math.sin(u*25+_+g*.3)*h*p;l[c]=Math.cos(v)*b,l[c+1]=m,l[c+2]=Math.sin(v)*b},lane:(l,c)=>l/c*Wa}}function AS(i,t,e){let n=new Nr({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.setClearColor(0,0),n.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),n.toneMapping=Da,n.toneMappingExposure=1.25;let s=new Es,r=new Xe(Dh(e.current.zoom),1,.1,500),a=new Ti;s.add(a);let o={uMouse:{value:new Vt(0,0)},uAspect:{value:1},uRadius:{value:.2},uStrength:{value:0}},l=O=>(O.onBeforeCompile=ht=>{ht.uniforms.uMouse=o.uMouse,ht.uniforms.uAspect=o.uAspect,ht.uniforms.uRadius=o.uRadius,ht.uniforms.uStrength=o.uStrength,ht.vertexShader=ht.vertexShader.replace("void main() {",`
                    uniform vec2 uMouse;
                    uniform float uAspect;
                    uniform float uRadius;
                    uniform float uStrength;
                    void main() {
                    `).replace("#include <fog_vertex>",`
                    #include <fog_vertex>
                    if (uStrength > 0.0 && uRadius > 0.0 && gl_Position.w > 0.0) {
                        vec2 ndc = gl_Position.xy / gl_Position.w;
                        vec2 off = ndc - uMouse;
                        float dist = length(off * vec2(uAspect, 1.0));
                        float f = uStrength * exp(-(dist * dist) / (2.0 * uRadius * uRadius));
                        float m = length(off);
                        if (m > 1e-4) {
                            ndc += (off / m) * f;
                            gl_Position.xy = ndc * gl_Position.w;
                        }
                    }
                    `)},O),c,u=[],d=O=>(u.push(O),O),f=[],h=new Float32Array(0),_=new Float32Array(0),g=null,p=[],m=0,v=null,b=new Float32Array(0),M=new Float32Array(0),T=new Float32Array(0),A=new Float32Array(0),x=new Float32Array(0),S=new Float32Array(0),C=new Float32Array(0),R=new Float32Array(0),D=new Float32Array(0),U=!1,B=[],I=null,G=[],Y=!1,V=new ce,nt=new q,K=new q,tt={strand:new Ht,dot:new Ht,comet:new Ht},it={line:"",dot:"",comet:""};function ot(O){if(O.lineColor!==it.line&&(tt.strand.set(O.lineColor),it.line=O.lineColor),O.dotColor!==it.dot&&(tt.dot.set(O.dotColor),it.dot=O.dotColor),O.cometColor!==it.comet){tt.comet.set(O.cometColor),it.comet=O.cometColor;for(let ht of B)ht.head.material.color.setRGB(tt.comet.r*1.2,tt.comet.g*1.2,tt.comet.b*1.2)}}function xt(O,ht){let w=document.createElement("canvas");w.width=w.height=O;let y=w.getContext("2d");if(y){let et=y.createRadialGradient(O/2,O/2,0,O/2,O/2,O/2);for(let[$,st]of ht)et.addColorStop($,st);y.fillStyle=et,y.fillRect(0,0,O,O)}let N=new qe(w);return N.needsUpdate=!0,N}function Z(){let O=e.current;for(let j=a.children.length-1;j>=0;j--)a.remove(a.children[j]);for(let j of u)j.dispose();u=[],c=wS(O),r.fov=Dh(O.zoom),r.updateProjectionMatrix(),ot(O);let ht=Math.max(3,Math.round(O.lineCount)),w=Fr-1,y=ht*w*2;h=new Float32Array(y*3),_=new Float32Array(y*3),g=d(new An),g.setAttribute("position",new Ze(h,3).setUsage(ns)),g.setAttribute("color",new Ze(_,3).setUsage(ns));let N=d(l(new As({vertexColors:!0,transparent:!0,opacity:.5,blending:ts,depthWrite:!1}))),et=new Ea(g,N);et.frustumCulled=!1,a.add(et),f=[];for(let j=0;j<ht;j++)f.push({lane:c.lane(j,ht),speed:.95+Math.random()*.1,pulse:Math.random()*Wa,wobblePhase:Math.random()*Wa,from:0,to:1,bright:.5,offset:j*w*2*3,pts:new Float32Array(Fr*3),cols:new Float32Array(Fr*3)});m=O.showDots?Math.max(0,Math.round(O.dotCount)):0,p=[];for(let j=0;j<m;j++){let H=Math.random()<.5?.2+Math.random()*.4:.05+Math.random()*.9,k=Math.floor(Math.random()*f.length);p.push({s:H,lane:f[k].lane,strand:k,pulse:Math.random()*Wa,flickerRate:.15+Math.random()*4.5,bright:.04+Math.random()**1.5*.96})}if(M=new Float32Array(m*3),T=new Float32Array(m*3),A=new Float32Array(m*3),x=new Float32Array(m).fill(1),S=new Float32Array(m),C=new Float32Array(m),R=new Float32Array(m),D=new Float32Array(m).fill(1),b=new Float32Array(m*3),U=!1,m>0){let j=d(new ri(1,1)),H=d(l(new Er({color:16777215,transparent:!0,opacity:.9,blending:ts,depthWrite:!1})));v=new ba(j,H,m),v.instanceMatrix.setUsage(ns),v.instanceColor=new Ts(b,3),v.instanceColor.setUsage(ns),v.frustumCulled=!1,a.add(v)}else v=null;G=[];for(let j=0;j<Lh;j++)G.push({active:!1,x:0,y:0,z:0,at:0,amp:1});Y=!1,I=d(xt(32,[[0,"rgba(255,255,255,0.9)"],[.3,"rgba(255,120,255,0.4)"],[.7,"rgba(200,50,200,0.08)"],[1,"rgba(0,0,0,0)"]]));let $=O.showComets?Math.max(0,Math.round(O.cometCount)):0,st=Math.max(2,Math.round(O.cometTail));B=[];for(let j=0;j<$;j++){let H=new Float32Array(st*3),k=new Float32Array(st*3),rt=d(new An);rt.setAttribute("position",new Ze(H,3).setUsage(ns)),rt.setAttribute("color",new Ze(k,3).setUsage(ns));let P=d(l(new As({vertexColors:!0,transparent:!0,opacity:.9,blending:ts,depthWrite:!1}))),J=new Tr(rt,P);J.frustumCulled=!1;let z=d(new br({map:I,transparent:!0,opacity:0,blending:ts,depthWrite:!1,color:new Ht(tt.comet.r*1.2,tt.comet.g*1.2,tt.comet.b*1.2)})),lt=new ya(z);lt.scale.set(.35,.35,1),a.add(J),a.add(lt);let at=f[Math.floor(Math.random()*f.length)],ft=O.cometSpeed*(.7+Math.random()*.6);B.push({bright:.7+Math.random()*.3,lane:at.lane,speed:ft,pulse:at.speed,wobblePhase:at.wobblePhase,base:ft,boost:0,boostMul:1,racing:!1,s:0,idle:0,idleFor:.4+j/$*O.cometDelay,trail:H,trailCol:k,geo:rt,line:J,head:lt})}Ce=0,It()}let ct=Xa/2/Math.tan(Lm*Math.PI/180/2),mt=new q(3.4,-.6,10).normalize(),yt=new q(0,Xa/2,0);r.position.copy(yt).addScaledVector(mt,ct),r.lookAt(yt);let dt=1;function It(){let O=e.current,ht=t.clientWidth||1,w=t.clientHeight||1;dt=w,n.setSize(ht,w,!1),r.aspect=ht/w,r.updateProjectionMatrix(),o.uAspect.value=ht/w,o.uRadius.value=is(O.repelRadius/(w/2),.01,3),O.running||n.render(s,r)}let oe=new ResizeObserver(It),wt=0,Xt=O=>{let ht=e.current,w=t.getBoundingClientRect();!w.width||!w.height||(o.uMouse.value.set((O.clientX-w.left)/w.width*2-1,-((O.clientY-w.top)/w.height*2-1)),wt=ht.hoverRepel&&ht.running?is(ht.repelStrength/100,0,1)*TS:0)},Ut=()=>{wt=0};t.addEventListener("pointermove",Xt),t.addEventListener("pointerleave",Ut),t.addEventListener("pointercancel",Ut);function Dt(O,ht,w,y,N){Y=!0;let et=0,$=1/0;for(let st=0;st<Lh;st++){if(!G[st].active){et=st;break}G[st].at<$&&($=G[st].at,et=st)}G[et]={active:!0,x:O,y:ht,z:w,at:y,amp:N}}function Zt(O,ht,w,y,N,et,$){let st=0,j=0,H=0,k=!1;for(let rt=0;rt<Lh;rt++){let P=G[rt];if(!P.active)continue;let J=y-P.at;if(J>SS){P.active=!1;continue}k=!0;let z=O-P.x,lt=ht-P.y,at=w-P.z,ft=Math.sqrt(z*z+lt*lt+at*at);if(ft<.001||ft>$*1.5)continue;let bt=Math.abs(ft-yS*J);if(bt>Em)continue;let Et=Math.cos(bt/Em*Math.PI/2),ut=Math.exp(-J/MS),Tt=1/Math.max(ft,.3),Ot=bm*P.amp*bS*Et*ut*Tt;st+=z/ft*Ot,j+=lt/ft*Ot,H+=at/ft*Ot}k||(Y=!1),N[et]+=st,N[et+1]+=j,N[et+2]+=H}function Ft(O,ht,w){U=!0;let y=M[O*3],N=M[O*3+1],et=M[O*3+2];Dt(y,N,et,ht,w);let $=Sm,st=$*$;for(let j=0;j<m;j++){let H=M[j*3]-y,k=M[j*3+1]-N,rt=M[j*3+2]-et,P=H*H+k*k+rt*rt;if(P>st||P<1e-4)continue;let J=Math.sqrt(P),z=1-J/$,lt=bm*w*z*z/Math.max(J,.1);A[j*3]+=H*lt,A[j*3+1]+=k*lt,A[j*3+2]+=rt*lt;let at=1+(vS-1)*w*z*z;at>x[j]&&(x[j]=at,S[j]=0)}}function xe(O){let ht=!1;for(let w=0;w<m;w++){let y=w*3;for(let st=0;st<3;st++){let j=-mS*T[y+st]-_S*A[y+st];A[y+st]+=j*O,T[y+st]+=A[y+st]*O}let N=T[y]**2+T[y+1]**2+T[y+2]**2,et=A[y]**2+A[y+1]**2+A[y+2]**2;N<1e-8&&et<1e-8?(T[y]=T[y+1]=T[y+2]=0,A[y]=A[y+1]=A[y+2]=0):ht=!0;let $=-gS*(x[w]-1)-xS*S[w];S[w]+=$*O,x[w]+=S[w]*O,Math.abs(x[w]-1)<.001&&Math.abs(S[w])<.001?(x[w]=1,S[w]=0):ht=!0}ht||(U=!1)}let qt=0,Ce=0,se=0,ve=0,Pe=0,Te=!1,F=0,me=performance.now();function Yt(O,ht,w){let y=e.current,N=ve*O.speed,et=O.bright*y.lineGlow,$=.15+et*1.5,st=Math.min(et*.5*(.9+.1*Math.sin(ht*.18+O.pulse)),.7)*Math.min(w*3,1),j=O.from+w*(O.to-O.from),H=.15*(O.to-O.from),{pts:k,cols:rt}=O;for(let J=0;J<Fr;J++){let z=J/(Fr-1),lt=O.from+z*(O.to-O.from),at=J*3;c.writePoint(k,at,lt,O.lane,N,Ih,O.wobblePhase,ht),Y&&Zt(k[at],k[at+1],k[at+2],ht,k,at,Sm);let ft=1;if(z<wc){let ut=z/wc;ft=ut*ut}else if(z>1-wc){let ut=(1-z)/wc;ft=ut*ut}let bt=1;lt>j?bt=0:lt>j-H&&(bt=(j-lt)/H,bt*=bt);let Et=ft*$*bt*st;rt[at]=tt.strand.r*Et,rt[at+1]=tt.strand.g*Et,rt[at+2]=tt.strand.b*Et}let P=O.offset;for(let J=0;J<Fr-1;J++){let z=J*3,lt=(J+1)*3;h[P]=k[z],h[P+1]=k[z+1],h[P+2]=k[z+2],_[P]=rt[z],_[P+1]=rt[z+1],_[P+2]=rt[z+2],P+=3,h[P]=k[lt],h[P+1]=k[lt+1],h[P+2]=k[lt+2],_[P]=rt[lt],_[P+1]=rt[lt+1],_[P+2]=rt[lt+2],P+=3}}function ie(O,ht,w,y){let N=e.current,et=O.trail.length/3;if(!O.racing){if(O.head.material.opacity=0,y<.3)return;if(O.idle+=w,O.idle>O.idleFor){O.racing=!0,O.s=N.flowDir<0?Uh:Nh,O.base=N.cometSpeed*(.7+Math.random()*.6),O.speed=O.base,O.boost=0,O.boostMul=1;let H=f[Math.floor(Math.random()*f.length)];O.lane=H.lane,O.pulse=H.speed,O.wobblePhase=H.wobblePhase}return}if(O.boost>0&&(O.boost-=w,O.boost<=0?(O.boost=0,O.boostMul=1):O.boostMul=1+(Am-1)*(O.boost/Rm),O.speed=O.base*O.boostMul),O.s+=w*O.speed*N.flowDir,N.flowDir<0?O.s<Nh:O.s>Uh){O.racing=!1,O.idle=0,O.idleFor=N.cometDelay*(.6+Math.random()*.8),O.trailCol.fill(0),O.geo.attributes.color.needsUpdate=!0,O.head.material.opacity=0;return}let $=ve*O.pulse,st=is((O.s-Nh)/Tm,0,1)*is((Uh-O.s)/Tm,0,1);for(let H=0;H<et;H++){let k=is(O.s-H*.005*N.flowDir,.005,.995),rt=H*3;c.writePoint(O.trail,rt,k,O.lane,$,Ih,O.wobblePhase,ht);let P=(1-H/et)**2,J=O.bright*N.cometGlow*P*st,z=y*(H<3?1.3:1);O.trailCol[rt]=tt.comet.r*J*z,O.trailCol[rt+1]=tt.comet.g*J*z,O.trailCol[rt+2]=tt.comet.b*J*z}O.head.position.set(O.trail[0],O.trail[1],O.trail[2]);let j=O.boost>0?1+(O.boostMul-1)*.8:1;O.head.material.opacity=st*.35*y*j,O.head.scale.set(.35*j,.35*j,1),O.geo.attributes.position.needsUpdate=!0,O.geo.attributes.color.needsUpdate=!0}function pt(O){let w=e.current.collideForce;if(w<=0)return;let y=wm*wm;for(let N of B){if(!N.racing)continue;let et=N.trail[0],$=N.trail[1],st=N.trail[2];if(!(et===0&&$===0&&st===0))for(let j=0;j<m;j+=3){let H=M[j*3]-et,k=M[j*3+1]-$,rt=M[j*3+2]-st;H*H+k*k+rt*rt<y&&C[j]===0&&(C[j]=.001,R[j]=Cm*w,x[j]=1+(Im-1)*w,Ft(j,O,w),N.boost=Rm,N.boostMul=1+(Am-1)*w,N.speed=N.base*N.boostMul)}}}function le(O){qt=requestAnimationFrame(le);let ht=e.current,w=Math.min((O-me)/1e3,.04);if(me=O,!ht.running){Te||(n.render(s,r),Te=!0);return}Te=!1,Ce===0&&(Ce=O),se=(O-Ce)/1e3;let y=se,N=Fh(y,Or.strandStart,Or.strandEnd),et=Fh(y,Or.dotStart,Or.dotEnd),$=Fh(y,Or.cometStart,Or.cometEnd);ot(ht);let st=Dh(ht.zoom);r.fov!==st&&(r.fov=st,r.updateProjectionMatrix()),o.uRadius.value=is(ht.repelRadius/(dt/2),.01,3),ve+=w*ht.flowSpeed;let j=o.uStrength;if(j.value+=(wt-j.value)*Math.min(1,w*12),Pe+=w,Pe>=Dm&&g){Pe-=Dm;for(let H of f)Yt(H,y,N);g.attributes.position.needsUpdate=!0,g.attributes.color.needsUpdate=!0}if(U&&xe(w),v&&m>0){let H=ht.dotSize;for(let k=0;k<m;k++){let rt=p[k],P=f[rt.strand]??f[0],J=ve*P.speed,z=k*3;if(c.writePoint(M,z,rt.s,rt.lane,J,Ih,P.wobblePhase,y),C[k]>0){C[k]+=w;let ut=C[k];if(ut<Pm){let Tt=ut/Pm;D[k]=(1+(Im-1)*(1-Tt))*(1-Tt*Tt),R[k]=Cm*(1-Tt*Tt)*(1-Tt*Tt)}else D[k]=0,R[k]=0;ut>ES&&(C[k]=0,D[k]=1,R[k]=0)}let lt=D[k],at=H*x[k]*lt;nt.set(M[z]+T[z],M[z+1]+T[z+1],M[z+2]+T[z+2]),K.set(at,at,at),V.compose(nt,r.quaternion,K),v.setMatrixAt(k,V);let ft=1-ht.dotFlicker+ht.dotFlicker*(.08+.92*Math.max(0,Math.sin(y*rt.flickerRate+rt.pulse))**2.5),bt=x[k]>1.02?1+(x[k]-1)*.5:1,Et=rt.bright*ft*ht.dotGlow*bt*et*(1+R[k])*lt;b[z]=tt.dot.r*Et,b[z+1]=tt.dot.g*Et,b[z+2]=tt.dot.b*Et}v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),v.material.opacity=.9*et}for(let H of B)ie(H,y,w,$);F++,F%2===0&&m>0&&pt(y),n.render(s,r)}return Z(),oe.observe(t),me=performance.now(),qt=requestAnimationFrame(le),{rebuild(){Z()},dispose(){cancelAnimationFrame(qt),oe.disconnect(),t.removeEventListener("pointermove",Xt),t.removeEventListener("pointerleave",Ut),t.removeEventListener("pointercancel",Ut);for(let O of u)O.dispose();n.dispose(),n.forceContextLoss?.()}}}function zh(i){let{background:t=Fe.background,topRadius:e=Fe.topRadius,waistRadius:n=Fe.waistRadius,waistPosition:s=Fe.waistPosition,bottomRadius:r=Fe.bottomRadius,twist:a=Fe.twist,zoom:o=Fe.zoom,speed:l=Fe.speed,direction:c=Fe.direction,lineOptions:u=Fe.lineOptions,dots:d=Fe.dots,dotOptions:f=Fe.dotOptions,comets:h=Fe.comets,cometOptions:_=Fe.cometOptions,repel:g=Fe.repel,repelOptions:p=Fe.repelOptions,style:m}=i,v=pe(null),b=pe(null),T=!cS(),A={...Fe.lineOptions,...u},x={...Fe.dotOptions,...f},S={...Fe.cometOptions,..._},C={...Fe.repelOptions,...p},R={floorRadius:r/Ch,waistRadius:n/Ch,crownRadius:e/Ch,waistAt:1-s/100,twist:a,zoom:o,flowDir:c==="left"?-1:1,flowSpeed:l/100*(c==="left"?-1:1),lineCount:A.count,lineColor:A.color,lineGlow:A.glow/10*uS,showDots:d,dotCount:x.count,dotSize:x.size/pS,dotColor:x.color,dotGlow:x.glow/10*hS,dotFlicker:x.flicker/10,showComets:h,cometCount:S.count,cometSpeed:S.speed/10*fS,cometColor:S.color,cometGlow:S.glow/10*dS,cometTail:S.tail,cometDelay:S.delay,collideForce:S.collide/10,hoverRepel:g,repelRadius:C.radius,repelStrength:C.strength,running:T},D=JSON.stringify([R.floorRadius,R.waistRadius,R.crownRadius,R.waistAt,R.twist,R.lineCount,R.showDots,R.dotCount,R.showComets,R.cometCount,R.cometTail]),U=pe(R);U.current=R;let B=pe(null);we(()=>{let G=b.current,Y=v.current;if(!(!G||!Y)){try{B.current=AS(G,Y,U)}catch(V){console.warn("[Vortex] init failed:",V);return}return()=>{B.current?.dispose(),B.current=null}}},[]);let I=pe(!1);return we(()=>{if(!I.current){I.current=!0;return}B.current?.rebuild()},[D]),ui("div",{ref:v,style:{...m,position:"relative",width:"100%",height:"100%",background:t,overflow:"hidden"},children:ui("canvas",{ref:b,style:{display:"block",width:"100%",height:"100%"}})})}var RS={wordWidth:92,wordAspect:20,wordY:47,tracking:-2,lensWidth:30,widen:100,anchor:18,sweep:30,periodMs:6e3,threshold:50,ragged:12,samples:3,lineWidth:1,seamColor:"#B4B4B4",followMs:250,hoverBoost:15,pressPulse:10,pressDecayMs:400,grain:0,vignette:0,hover:50},Vh=240,Nm='Impact, "Haettenschweiler", "Arial Narrow Bold", "Arial Black", sans-serif';function CS(i,t){let e=Math.imul(i,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Um(i,t){"letterSpacing"in i&&(i.letterSpacing=`${t}px`)}function PS(i){return i?`${i.includes(",")||i.includes('"')||i.includes("'")?i:`"${i}"`}, ${Nm}`:Nm}function IS(i){let{text:t="COMPONENT",font:e={variant:"Regular",fontSize:"16px",textAlign:"left",fontFamily:"Anton",fontWeight:400,lineHeight:"1.5em",letterSpacing:"0em"},scale:n=100,cells:s=123,bulge:r=65,speed:a=50,background:o="#000000",inkColor:l="#0800FF",lineColor:c="#000000",style:u}=i,d=pe(null),f=pe(null),h=pe({});return h.current={text:t,font:e,scale:n,cells:s,bulge:r,speed:a,background:o,inkColor:l,lineColor:c,advanced:i.advanced},we(()=>{let _=d.current,g=f.current;if(!_||!g)return;let p=g.getContext("2d");if(!p)return;let m=document.createElement("canvas"),v=m.getContext("2d",{willReadFrequently:!0});if(!v)return;let b=null,M="\0",T=new Set,A=document.createElement("canvas");A.width=A.height=128;let x=A.getContext("2d"),S=null;if(x){let Ut=x.createImageData(128,128);for(let Dt=0;Dt<16384;Dt++){let Zt=Math.random()*255;Ut.data[Dt*4]=Zt,Ut.data[Dt*4+1]=Zt,Ut.data[Dt*4+2]=Zt,Ut.data[Dt*4+3]=255}x.putImageData(Ut,0,0),S=p.createPattern(A,"repeat")}let C=_.offsetWidth,R=_.offsetHeight,D=new ResizeObserver(()=>{C=_.offsetWidth,R=_.offsetHeight});D.observe(_);let U=window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):null,B={x:0,y:0,inside:!1},I=0,G=.5,Y=0,V=0,nt=-1,K=0,tt=Ut=>{B.x=Ut.offsetX,B.y=Ut.offsetY,B.inside=!0},it=()=>{B.inside=!1},ot=Ut=>{tt(Ut),Y=1},xt=()=>{};_.addEventListener("pointerenter",tt),_.addEventListener("pointermove",tt),_.addEventListener("pointerleave",it),_.addEventListener("pointerdown",ot),window.addEventListener("pointerup",xt),window.addEventListener("pointercancel",xt);let Z=()=>{M="\0"},ct=document.fonts;ct?.addEventListener?.("loadingdone",Z);let mt=(Ut,Dt,Zt,Ft,xe)=>{let qt=`${Ft} ${Zt} ${Vh}px ${PS(Dt)}`;!T.has(qt)&&ct?.load&&(T.add(qt),ct.load(qt,Ut).then(Z).catch(()=>{}));let Ce=xe/100*Vh;v.font=qt,Um(v,Ce);let se=v.measureText(Ut),ve=se.actualBoundingBoxLeft||0,Pe=se.actualBoundingBoxRight||se.width,Te=se.actualBoundingBoxAscent||Vh*.8,F=se.actualBoundingBoxDescent||0,me=Math.max(1,Math.ceil(ve+Pe)+2),Yt=Math.max(1,Math.ceil(Te+F)+2);m.width=me,m.height=Yt,v.font=qt,Um(v,Ce),v.textBaseline="alphabetic",v.fillStyle="#ffffff",v.fillText(Ut,ve+1,Te+1);let ie=v.getImageData(0,0,me,Yt).data,pt=new Uint8Array(me*Yt);for(let le=0;le<me*Yt;le++)pt[le]=ie[le*4+3]>127?1:0;return{data:pt,w:me,h:Yt}},yt=400,dt=new Float32Array(yt+1),It=new Float32Array(0),oe=new Float32Array(0),wt=[],Xt=Ut=>{K=requestAnimationFrame(Xt);let Dt=nt<0?0:Math.min(1/20,(Ut-nt)/1e3);if(nt=Ut,C<1||R<1)return;let Zt=h.current,Ft={...RS,...Zt.advanced??{}},xe=Math.min(2,window.devicePixelRatio||1),qt=Math.round(C*xe),Ce=Math.round(R*xe);(g.width!==qt||g.height!==Ce)&&(g.width=qt,g.height=Ce),p.setTransform(xe,0,0,xe,0,0);let se=Zt.font||{},ve=se.fontFamily||"Anton",Pe=se.fontWeight||400,Te=se.fontStyle||"normal",F=String(Zt.text??""),me=[F,ve,Pe,Te,Ft.tracking].join("|");me!==M&&(M=me,b=F.trim()?mt(F,ve,Pe,Te,Ft.tracking):null);let Yt=!!(U&&U.matches),ie=Yt?0:Math.max(0,Ft.hover)/50,pt=Math.max(0,Zt.speed)/50,le=Math.max(.1,Ft.periodMs/1e3);Yt||(V=(V+Dt*pt/le)%1);let O=Math.min(C,R),ht=(C-O)/2,w=(R-O)/2,y=Math.max(.05,Zt.scale/100),N=O*Ft.wordWidth/100*y,et=N*Ft.wordAspect/100,$=(C-N)/2,st=w+O*Ft.wordY/100-et/2,j=Math.sin(Math.PI*2*V),H=Yt?.5:.5+Ft.sweep/100*j*j*j,k=Dt>0?1-Math.exp(-Dt/Math.max(.01,Ft.followMs/1e3)):0;if(I+=((B.inside?1:0)-I)*k,B.inside&&N>0){let Gt=Math.max(-.1,Math.min(1.1,(B.x-$)/N));G+=(Gt-G)*k}else G+=(H-G)*k;Y=Math.max(0,Y-Dt/Math.max(.05,Ft.pressDecayMs/1e3));let rt=Math.min(1,I*ie),P=H+(G-H)*rt,J=Math.max(0,Zt.bulge/100+Ft.hoverBoost/100*I*ie+Ft.pressPulse/100*Y*Y*ie),z=Math.max(0,Ft.widen)/100*Math.min(2,J/.4),lt=Math.max(.02,Ft.lensWidth/100),at=Math.max(0,Math.min(1,Ft.anchor/100)),ft=Gt=>{let jt=(Gt-P)/lt;return Math.exp(-jt*jt)};p.fillStyle=Zt.background,p.fillRect(0,0,C,R);let bt=Math.max(8,Math.min(400,Math.round(Zt.cells))),Et=O/bt,ut=Math.floor(-ht/Et),Tt=Math.ceil((C-ht)/Et)-1,Ot=Math.floor(-w/Et),vt=Math.ceil((R-w)/Et)-1,$t=Math.max(0,Ft.lineWidth);if($t>0){p.beginPath();for(let Gt=ut;Gt<=Tt+1;Gt++){let jt=ht+Gt*Et;p.moveTo(jt,0),p.lineTo(jt,R)}for(let Gt=Ot;Gt<=vt+1;Gt++){let jt=w+Gt*Et;p.moveTo(0,jt),p.lineTo(C,jt)}p.strokeStyle=Zt.lineColor,p.lineWidth=$t,p.stroke()}if(wt.length=0,b&&N>1&&et>1){dt[0]=0;for(let Ie=0;Ie<yt;Ie++)dt[Ie+1]=dt[Ie]+(1+z*ft((Ie+.5)/yt))/yt;let Gt=dt[yt],jt=Math.max(1,Math.min(5,Math.round(Ft.samples))),He=Math.max(ut,Math.floor(($-ht)/Et)),Ws=Math.min(Tt,Math.floor(($+N-ht)/Et)),Xs=Math.max(0,(Ws-He+1)*jt);It.length<Xs&&(It=new Float32Array(Xs),oe=new Float32Array(Xs));let $n=0;for(let Ie=0;Ie<Xs;Ie++){let _i=(ht+(He+(Ie+.5)/jt)*Et-$)/N;if(_i<0||_i>=1){It[Ie]=-1;continue}let qs=_i*Gt;for(;$n<yt-1&&dt[$n+1]<qs;)$n++;let gi=dt[$n+1]-dt[$n],E=($n+(gi>0?(qs-dt[$n])/gi:0))/yt;It[Ie]=E,oe[Ie]=1+J*ft(E)}let Yr=1+J,mi=st+et*at-et*at*Yr,Jr=st+et*at+et*(1-at)*Yr,oo=Math.max(Ot,Math.floor((mi-w)/Et)),lo=Math.min(vt,Math.floor((Jr-w)/Et)),{data:Zs,w:Kr,h:co}=b,ds=Ft.threshold/100,Jc=Ft.ragged/100,uo=jt*jt;for(let Ie=oo;Ie<=lo;Ie++)for(let ki=He;ki<=Ws;ki++){let _i=0;for(let gi=0;gi<jt;gi++){let E=(w+(Ie+(gi+.5)/jt)*Et-st)/et;for(let L=0;L<jt;L++){let Q=(ki-He)*jt+L,W=It[Q];if(W<0)continue;let X=at+(E-at)/oe[Q];X<0||X>=1||(_i+=Zs[Math.floor(X*co)*Kr+Math.floor(W*Kr)])}}if(_i===0)continue;let qs=ds+(CS(ki,Ie)-.5)*Jc;_i/uo>=qs&&wt.push(ki,Ie)}}if(wt.length){if($t>0){p.beginPath();for(let He=0;He<wt.length;He+=2)p.rect(ht+wt[He]*Et,w+wt[He+1]*Et,Et,Et);p.fillStyle=Ft.seamColor,p.fill()}let Gt=$t/2,jt=Math.max(.5,Et-$t);p.beginPath();for(let He=0;He<wt.length;He+=2)p.rect(ht+wt[He]*Et+Gt,w+wt[He+1]*Et+Gt,jt,jt);p.fillStyle=Zt.inkColor,p.fill()}if(Ft.grain>0&&S){p.save(),p.globalAlpha=Math.min(1,Ft.grain/100)*.35;let Gt=Math.floor(Math.random()*128),jt=Math.floor(Math.random()*128);p.translate(-Gt,-jt),p.fillStyle=S,p.fillRect(0,0,C+128,R+128),p.restore()}if(Ft.vignette>0){let Gt=Math.hypot(C,R)/2,jt=p.createRadialGradient(C/2,R/2,Gt*.35,C/2,R/2,Gt);jt.addColorStop(0,"rgba(0,0,0,0)"),jt.addColorStop(1,`rgba(0,0,0,${Math.min(1,Ft.vignette/100)})`),p.fillStyle=jt,p.fillRect(0,0,C,R)}};return K=requestAnimationFrame(Xt),()=>{cancelAnimationFrame(K),D.disconnect(),_.removeEventListener("pointerenter",tt),_.removeEventListener("pointermove",tt),_.removeEventListener("pointerleave",it),_.removeEventListener("pointerdown",ot),window.removeEventListener("pointerup",xt),window.removeEventListener("pointercancel",xt),ct?.removeEventListener?.("loadingdone",Z)}},[]),pu.createElement("div",{ref:d,style:{position:"relative",width:"100%",height:"100%",minWidth:1200,minHeight:800,overflow:"hidden",background:o,...u}},pu.createElement("canvas",{ref:f,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}}))}var Fm=IS;var nn={bg:"#070402",off:"#140d05",frame:"#4a2c00",dim:"#8a5a14",on:"#e8a33d",hi:"#ffd28a"},DS={A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 11110",E:"11111 10000 10000 11110 10000 10000 11111",K:"10001 10010 10100 11000 10100 10010 10001",L:"10000 10000 10000 10000 10000 10000 11111",N:"10001 11001 10101 10101 10011 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 10001 10001 11110 10000 10000 10000",Q:"01110 10001 10001 10001 10101 10010 01101",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",T:"11111 00100 00100 00100 00100 00100 00100",U:"10001 10001 10001 10001 10001 10001 01110",V:"10001 10001 10001 10001 10001 01010 00100",0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"01110 10000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 01110 10001 10001 01110",9:"01110 10001 10001 01111 00001 00001 01110"};function Om(i){let t=document.createElement("canvas");t.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",i.appendChild(t);let e=t.getContext("2d"),n=1,s=0,r=0,a,o=(b,M,T)=>{let A=n>3?1:n*.18;e.fillStyle=T,e.fillRect(s+b*n,r+M*n,n-A,n-A)},l=(b,M,T,A,x)=>{for(let S=0;S<A;S++)for(let C=0;C<T;C++)o(b+C,M+S,x)},c=(b,M,T,A)=>{l(b,M,T,1,nn.frame),l(b,M+A-1,T,1,nn.frame),l(b,M,1,A,nn.frame),l(b+T-1,M,1,A,nn.frame)},u=(b,M,T,A,x=1)=>{for(let S of b)S==="\xC7"&&(l(M+2*x,T+7*x,x,x,A),l(M+x,T+8*x,2*x,x,A)),S==="\xC3"&&[[0,-2],[1,-3],[2,-3],[3,-2],[4,-3]].forEach(([C,R])=>l(M+C*x,T+R*x,x,x,A)),(DS[{\u00C7:"C",\u00C3:"A"}[S]||S]||"").split(" ").forEach((C,R)=>[...C].forEach((D,U)=>{D==="1"&&l(M+U*x,T+R*x,x,x,A)})),M+=6*x},d=(b,M,T,A,x,S=1)=>u(b,M+Math.floor((T-(b.length*6-1)*S)/2),A,x,S),f=()=>{let b=Math.min(2,devicePixelRatio||1);t.width=Math.max(1,Math.round(i.clientWidth*b)),t.height=Math.max(1,Math.round(i.clientHeight*b)),n=Math.min(t.width/192,t.height/96),s=(t.width-192*n)/2,r=(t.height-96*n)/2,a=document.createElement("canvas"),a.width=t.width,a.height=t.height,e.fillStyle=nn.bg,e.fillRect(0,0,t.width,t.height),l(0,0,192,96,nn.off),a.getContext("2d").drawImage(t,0,0)};new ResizeObserver(f).observe(i),f();let h=matchMedia("(prefers-reduced-motion: reduce)"),_=[.45,.62,.53,.78,.68,.9,.82],g=[.2,.34,.28,.5,.44,.66,.6,.88],p=null,m=0,v=b=>{if(requestAnimationFrame(v),i.hasAttribute("data-off")){p=null;return}if(b-m<50)return;m=b,p===null&&(p=b);let M=h.matches?10:(b-p)/1e3,T=1-Math.pow(1-Math.min(1,M/1.4),3);e.drawImage(a,0,0),[["LOTES",12],["ESTOQUE",348],["VENCE",3]].forEach(([C,R],D)=>{let U=3+D*63;c(U,3,60,35),d(C,U,60,8,nn.dim),d(String(Math.round(R*T)),U,60,19,D===2?nn.hi:nn.on,2)}),c(3,41,92,52),d("PRODU\xC7\xC3O",3,92,46,nn.dim),_.forEach((C,R)=>{let D=Math.round(C*32*T*(1+.04*Math.sin(M*2+R)));l(10+R*12,89-D,7,D,R===5?nn.hi:nn.on)}),c(98,41,91,52),d("VENDAS",98,91,46,nn.dim);let A=104,x=78,S=Math.round(x*T);for(let C=0;C<=S;C++){let R=C/x*(g.length-1),D=Math.min(g.length-2,Math.floor(R)),U=Math.round(88-(g[D]+(g[D+1]-g[D])*(R-D))*31);l(A+C,U+2,1,89-U-2,nn.frame),l(A+C,U,1,2,nn.on),C===S&&(T<1||Math.sin(M*4)>-.3)&&l(A+C-1,U-1,4,4,nn.hi)}};requestAnimationFrame(v)}var Gh={on:"#E8A33D",off:"#140D05",line:"#070402"},LS={width:"100%",height:"100%",minWidth:0,minHeight:0},Bm=document.getElementById("text-layer"),zm=document.getElementById("ambient-layer"),Ac=[...document.querySelectorAll(".mode")],km=document.createElement("canvas").getContext("2d"),NS=i=>{km.font="400 200px Anton";let t=km.measureText(i);return Math.round((t.actualBoundingBoxAscent+t.actualBoundingBoxDescent)/t.width*1e3)/10},Vm=0,Gm;function Hh(i){Vm=i;let t=Ac[i].dataset.text;zm.toggleAttribute("data-off",!!t),Bm.toggleAttribute("data-off",!t),t&&jn(Sn(Fm,{text:t,font:{fontFamily:"Anton",fontWeight:400},cells:96,scale:186,bulge:30,speed:50,background:Gh.off,inkColor:Gh.on,lineColor:Gh.line,advanced:{wordAspect:NS(t),wordY:50,seamColor:"#4A2C00",hover:50},style:LS}),Bm),Ac.forEach((e,n)=>e.setAttribute("aria-pressed",n===i))}Om(zm);(document.fonts?document.fonts.load("400 200px Anton"):Promise.resolve()).finally(()=>{Hh(0),Gm=setInterval(()=>Hh((Vm+1)%Ac.length),4500)});Ac.forEach((i,t)=>i.addEventListener("click",()=>{clearInterval(Gm),Hh(t)}));function Ni(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function Qm(i,t){i.prototype=Object.create(t.prototype),i.prototype.constructor=i,i.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var yn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Qa={duration:.5,overwrite:!1,delay:0},af,Ye,ge,kn=1e8,ue=1/kn,Qh=Math.PI*2,US=Qh/4,FS=0,$m=Math.sqrt,OS=Math.cos,BS=Math.sin,ke=function(t){return typeof t=="string"},Ae=function(t){return typeof t=="function"},Fi=function(t){return typeof t=="number"},kc=function(t){return typeof t>"u"},di=function(t){return typeof t=="object"},vn=function(t){return t!==!1},of=function(){return typeof window<"u"},Rc=function(t){return Ae(t)||ke(t)},jm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},rn=Array.isArray,kS=/random\([^)]+\)/g,zS=/,\s*/g,Hm=/(?:-?\.?\d|\.)+/gi,lf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Os=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Wh=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,cf=/[+-]=-?[.\d]+/,VS=/[^,'"\[\]\s]+/gi,GS=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,be,hi,$h,uf,In={},Dc={},t_,e_=function(t){return(Dc=kr(t,In))&&an},zc=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},$a=function(t,e){return!e&&console.warn(t)},n_=function(t,e){return t&&(In[t]=e)&&Dc&&(Dc[t]=e)||In},ja=function(){return 0},HS={suppressEvents:!0,isStart:!0,kill:!1},Cc={suppressEvents:!0,kill:!1},WS={suppressEvents:!0},hf={},rs=[],jh={},i_,gn={},Xh={},Wm=30,Pc=[],ff="",df=function(t){var e=t[0],n,s;if(di(e)||Ae(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(s=Pc.length;s--&&!Pc[s].targetTest(e););n=Pc[s]}for(s=t.length;s--;)t[s]&&(t[s]._gsap||(t[s]._gsap=new gf(t[s],n)))||t.splice(s,1);return t},as=function(t){return t._gsap||df(zn(t))[0]._gsap},pf=function(t,e,n){return(n=t[e])&&Ae(n)?t[e]():kc(n)&&t.getAttribute&&t.getAttribute(e)||n},hn=function(t,e){return(t=t.split(",")).forEach(e)||t},Re=function(t){return Math.round(t*1e5)/1e5||0},Se=function(t){return Math.round(t*1e7)/1e7||0},Bs=function(t,e){var n=e.charAt(0),s=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+s:n==="-"?t-s:n==="*"?t*s:t/s},XS=function(t,e){for(var n=e.length,s=0;t.indexOf(e[s])<0&&++s<n;);return s<n},Lc=function(){var t=rs.length,e=rs.slice(0),n,s;for(jh={},rs.length=0,n=0;n<t;n++)s=e[n],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},mf=function(t){return!!(t._initted||t._startAt||t.add)},s_=function(t,e,n,s){rs.length&&!Ye&&Lc(),t.render(e,n,s||!!(Ye&&e<0&&mf(t))),rs.length&&!Ye&&Lc()},r_=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(VS).length<2?e:ke(t)?t.trim():t},a_=function(t){return t},Dn=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},ZS=function(t){return function(e,n){for(var s in n)s in e||s==="duration"&&t||s==="ease"||(e[s]=n[s])}},kr=function(t,e){for(var n in e)t[n]=e[n];return t},Xm=function i(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=di(e[n])?i(t[n]||(t[n]={}),e[n]):e[n]);return t},Nc=function(t,e){var n={},s;for(s in t)s in e||(n[s]=t[s]);return n},Ya=function(t){var e=t.parent||be,n=t.keyframes?ZS(rn(t.keyframes)):Dn;if(vn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},qS=function(t,e){for(var n=t.length,s=n===e.length;s&&n--&&t[n]===e[n];);return n<0},o_=function(t,e,n,s,r){n===void 0&&(n="_first"),s===void 0&&(s="_last");var a=t[s],o;if(r)for(o=e[r];a&&a[r]>o;)a=a._prev;return a?(e._next=a._next,a._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[s]=e,e._prev=a,e.parent=e._dp=t,e},Vc=function(t,e,n,s){n===void 0&&(n="_first"),s===void 0&&(s="_last");var r=e._prev,a=e._next;r?r._next=a:t[n]===e&&(t[n]=a),a?a._prev=r:t[s]===e&&(t[s]=r),e._next=e._prev=e.parent=null},os=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Ns=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},YS=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},tf=function(t,e,n,s){return t._startAt&&(Ye?t._startAt.revert(Cc):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,s))},JS=function i(t){return!t||t._ts&&i(t.parent)},Zm=function(t){return t._repeat?zr(t._tTime,t=t.duration()+t._rDelay)*t:0},zr=function(t,e){var n=Math.floor(t=Se(t/e));return t&&n===t?n-1:n},Uc=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Gc=function(t){return t._end=Se(t._start+(t._tDur/Math.abs(t._ts||t._rts||ue)||0))},Hc=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Se(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Gc(t),n._dirty||Ns(n,t)),t},l_=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Uc(t.rawTime(),e),(!e._dur||io(0,e.totalDuration(),n)-e._tTime>ue)&&e.render(n,!0)),Ns(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-ue}},fi=function(t,e,n,s){return e.parent&&os(e),e._start=Se((Fi(n)?n:!n&&Fc(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==be?Bn(t,n,e):t._time)+e._delay),e._end=Se(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),o_(t,e,"_first","_last",t._sort?"_start":0),Fc(e)||(t._recent=e),s||l_(t,e),t._ts<0&&Hc(t,t._tTime),t},c_=function(t,e){return(In.ScrollTrigger||zc("scrollTrigger",e))&&In.ScrollTrigger.create(e,t)},u_=function(t,e,n,s,r){if(yf(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!Ye&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&i_!==xn.frame)return rs.push(t),t._lazy=[r,s],1},KS=function i(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||i(e))},Fc=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},QS=function(t,e,n,s){var r=t.ratio,a=e<0||!e&&(!t._start&&KS(t)&&!(!t._initted&&Fc(t))||(t._ts<0||t._dp._ts<0)&&!Fc(t))?0:1,o=t._rDelay,l=0,c,u,d;if(o&&t._repeat&&(l=io(0,t._tDur,e),u=zr(l,o),t._yoyo&&u&1&&(a=1-a),u!==zr(t._tTime,o)&&(r=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==r||Ye||s||t._zTime===ue||!e&&t._zTime){if(!t._initted&&u_(t,e,s,n,l))return;for(d=t._zTime,t._zTime=e||(n?ue:0),n||(n=e&&!d),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,c=t._pt;c;)c.r(a,c.d),c=c._next;e<0&&tf(t,e,n,!0),t._onUpdate&&!n&&Pn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&Pn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===a&&(a&&os(t,1),!n&&!Ye&&(Pn(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},$S=function(t,e,n){var s;if(n>e)for(s=t._first;s&&s._start<=n;){if(s.data==="isPause"&&s._start>e)return s;s=s._next}else for(s=t._last;s&&s._start>=n;){if(s.data==="isPause"&&s._start<e)return s;s=s._prev}},Vr=function(t,e,n,s){var r=t._repeat,a=Se(e)||0,o=t._tTime/t._tDur;return o&&!s&&(t._time*=a/t._dur),t._dur=a,t._tDur=r?r<0?1e10:Se(a*(r+1)+t._rDelay*r):a,o>0&&!s&&Hc(t,t._tTime=t._tDur*o),t.parent&&Gc(t),n||Ns(t.parent,t),t},qm=function(t){return t instanceof sn?Ns(t):Vr(t,t._dur)},jS={_start:0,endTime:ja,totalDuration:ja},Bn=function i(t,e,n){var s=t.labels,r=t._recent||jS,a=t.duration()>=kn?r.endTime(!1):t._dur,o,l,c;return ke(e)&&(isNaN(e)||e in s)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?r:n).totalDuration()/100:1)):o<0?(e in s||(s[e]=a),s[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&n&&(l=l/100*(rn(n)?n[0]:n).totalDuration()),o>1?i(t,e.substr(0,o-1),n)+l:a+l)):e==null?a:+e},Ja=function(t,e,n){var s=Fi(e[1]),r=(s?2:1)+(t<2?0:1),a=e[r],o,l;if(s&&(a.duration=e[1]),a.parent=n,t){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=vn(l.vars.inherit)&&l.parent;a.immediateRender=vn(o.immediateRender),t<2?a.runBackwards=1:a.startAt=e[r-1]}return new De(e[0],a,e[r+1])},ls=function(t,e){return t||t===0?e(t):e},io=function(t,e,n){return n<t?t:n>e?e:n},Je=function(t,e){return!ke(t)||!(e=GS.exec(t))?"":e[1]},tb=function(t,e,n){return ls(n,function(s){return io(t,e,s)})},ef=[].slice,h_=function(t,e){return t&&di(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&di(t[0]))&&!t.nodeType&&t!==hi},eb=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(s){var r;return ke(s)&&!e||h_(s,1)?(r=n).push.apply(r,zn(s)):n.push(s)})||n},zn=function(t,e,n){return ge&&!e&&ge.selector?ge.selector(t):ke(t)&&!n&&($h||!Gr())?ef.call((e||uf).querySelectorAll(t),0):rn(t)?eb(t,n):h_(t)?ef.call(t,0):t?[t]:[]},nf=function(t){return t=zn(t)[0]||$a("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return zn(e,n.querySelectorAll?n:n===t?$a("Invalid scope")||uf.createElement("div"):t)}},f_=function(t){return t.sort(function(){return .5-Math.random()})},d_=function(t){if(Ae(t))return t;var e=di(t)?t:{each:t},n=Us(e.ease),s=e.from||0,r=parseFloat(e.base)||0,a={},o=s>0&&s<1,l=isNaN(s)||o,c=e.axis,u=s,d=s;return ke(s)?u=d={center:.5,edges:.5,end:1}[s]||0:!o&&l&&(u=s[0],d=s[1]),function(f,h,_){var g=(_||e).length,p=a[g],m,v,b,M,T,A,x,S,C;if(!p){if(C=e.grid==="auto"?0:(e.grid||[1,kn])[1],!C){for(x=-kn;x<(x=_[C++].getBoundingClientRect().left)&&C<g;);C<g&&C--}for(p=a[g]=[],m=l?Math.min(C,g)*u-.5:s%C,v=C===kn?0:l?g*d/C-.5:s/C|0,x=0,S=kn,A=0;A<g;A++)b=A%C-m,M=v-(A/C|0),p[A]=T=c?Math.abs(c==="y"?M:b):$m(b*b+M*M),T>x&&(x=T),T<S&&(S=T);s==="random"&&f_(p),p.max=x-S,p.min=S,p.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(C>g?g-1:c?c==="y"?g/C:C:Math.max(C,g/C))||0)*(s==="edges"?-1:1),p.b=g<0?r-g:r,p.u=Je(e.amount||e.each)||0,n=n&&g<0?pb(n):n}return g=(p[f]-p.min)/p.max||0,Se(p.b+(n?n(g):g)*p.v)+p.u}},sf=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var s=Se(Math.round(parseFloat(n)/t)*t*e);return(s-s%1)/e+(Fi(n)?0:Je(n))}},p_=function(t,e){var n=rn(t),s,r;return!n&&di(t)&&(s=n=t.radius||kn,t.values?(t=zn(t.values),(r=!Fi(t[0]))&&(s*=s)):t=sf(t.increment)),ls(e,n?Ae(t)?function(a){return r=t(a),Math.abs(r-a)<=s?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=kn,u=0,d=t.length,f,h;d--;)r?(f=t[d].x-o,h=t[d].y-l,f=f*f+h*h):f=Math.abs(t[d]-o),f<c&&(c=f,u=d);return u=!s||c<=s?t[u]:a,r||u===a||Fi(a)?u:u+Je(a)}:sf(t))},m_=function(t,e,n,s){return ls(rn(t)?!e:n===!0?!!(n=0):!s,function(){return rn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(s=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*s)/s})},nb=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(s){return e.reduce(function(r,a){return a(r)},s)}},ib=function(t,e){return function(n){return t(parseFloat(n))+(e||Je(n))}},sb=function(t,e,n){return g_(t,e,0,1,n)},__=function(t,e,n){return ls(n,function(s){return t[~~e(s)]})},rb=function i(t,e,n){var s=e-t;return rn(t)?__(t,i(0,t.length),e):ls(n,function(r){return(s+(r-t)%s)%s+t})},ab=function i(t,e,n){var s=e-t,r=s*2;return rn(t)?__(t,i(0,t.length-1),e):ls(n,function(a){return a=(r+(a-t)%r)%r||0,t+(a>s?r-a:a)})},Hr=function(t){return t.replace(kS,function(e){var n=e.indexOf("[")+1,s=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(zS);return m_(n?s:+s[0],n?0:+s[1],+s[2]||1e-5)})},g_=function(t,e,n,s,r){var a=e-t,o=s-n;return ls(r,function(l){return n+((l-t)/a*o||0)})},ob=function i(t,e,n,s){var r=isNaN(t+e)?0:function(h){return(1-h)*t+h*e};if(!r){var a=ke(t),o={},l,c,u,d,f;if(n===!0&&(s=1)&&(n=null),a)t={p:t},e={p:e};else if(rn(t)&&!rn(e)){for(u=[],d=t.length,f=d-2,c=1;c<d;c++)u.push(i(t[c-1],t[c]));d--,r=function(_){_*=d;var g=Math.min(f,~~_);return u[g](_-g)},n=e}else s||(t=kr(rn(t)?[]:{},t));if(!u){for(l in e)xf.call(o,t,l,"get",e[l]);r=function(_){return bf(_,o)||(a?t.p:t)}}}return ls(n,r)},Ym=function(t,e,n){var s=t.labels,r=kn,a,o,l;for(a in s)o=s[a]-e,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},Pn=function(t,e,n){var s=t.vars,r=s[e],a=ge,o=t._ctx,l,c,u;if(r)return l=s[e+"Params"],c=s.callbackScope||t,n&&rs.length&&Lc(),o&&(ge=o),u=l?r.apply(c,l):r.call(c),ge=a,u},Za=function(t){return os(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Ye),t.progress()<1&&Pn(t,"onInterrupt"),t},Br,x_=[],v_=function(t){if(t)if(t=!t.name&&t.default||t,of()||t.headless){var e=t.name,n=Ae(t),s=e&&!n&&t.init?function(){this._props=[]}:t,r={init:ja,render:bf,add:xf,kill:Eb,modifier:bb,rawVars:0},a={targetTest:0,get:0,getSetter:Wc,aliases:{},register:0};if(Gr(),t!==s){if(gn[e])return;Dn(s,Dn(Nc(t,r),a)),kr(s.prototype,kr(r,Nc(t,a))),gn[s.prop=e]=s,t.targetTest&&(Pc.push(s),hf[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}n_(e,s),t.register&&t.register(an,s,fn)}else x_.push(t)},fe=255,qa={aqua:[0,fe,fe],lime:[0,fe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,fe],navy:[0,0,128],white:[fe,fe,fe],olive:[128,128,0],yellow:[fe,fe,0],orange:[fe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[fe,0,0],pink:[fe,192,203],cyan:[0,fe,fe],transparent:[fe,fe,fe,0]},Zh=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*fe+.5|0},y_=function(t,e,n){var s=t?Fi(t)?[t>>16,t>>8&fe,t&fe]:0:qa.black,r,a,o,l,c,u,d,f,h,_;if(!s){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),qa[t])s=qa[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+r+r+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return s=parseInt(t.substr(1,6),16),[s>>16,s>>8&fe,s&fe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),s=[t>>16,t>>8&fe,t&fe]}else if(t.substr(0,3)==="hsl"){if(s=_=t.match(Hm),!e)l=+s[0]%360/360,c=+s[1]/100,u=+s[2]/100,a=u<=.5?u*(c+1):u+c-u*c,r=u*2-a,s.length>3&&(s[3]*=1),s[0]=Zh(l+1/3,r,a),s[1]=Zh(l,r,a),s[2]=Zh(l-1/3,r,a);else if(~t.indexOf("="))return s=t.match(lf),n&&s.length<4&&(s[3]=1),s}else s=t.match(Hm)||qa.transparent;s=s.map(Number)}return e&&!_&&(r=s[0]/fe,a=s[1]/fe,o=s[2]/fe,d=Math.max(r,a,o),f=Math.min(r,a,o),u=(d+f)/2,d===f?l=c=0:(h=d-f,c=u>.5?h/(2-d-f):h/(d+f),l=d===r?(a-o)/h+(a<o?6:0):d===a?(o-r)/h+2:(r-a)/h+4,l*=60),s[0]=~~(l+.5),s[1]=~~(c*100+.5),s[2]=~~(u*100+.5)),n&&s.length<4&&(s[3]=1),s},M_=function(t){var e=[],n=[],s=-1;return t.split(Ui).forEach(function(r){var a=r.match(Os)||[];e.push.apply(e,a),n.push(s+=a.length+1)}),e.c=n,e},Jm=function(t,e,n){var s="",r=(t+s).match(Ui),a=e?"hsla(":"rgba(",o=0,l,c,u,d;if(!r)return t;if(r=r.map(function(f){return(f=y_(f,e,1))&&a+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=M_(t),l=n.c,l.join(s)!==u.c.join(s)))for(c=t.replace(Ui,"1").split(Os),d=c.length-1;o<d;o++)s+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=t.split(Ui),d=c.length-1;o<d;o++)s+=c[o]+r[o];return s+c[d]},Ui=(function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in qa)i+="|"+t+"\\b";return new RegExp(i+")","gi")})(),lb=/hsl[a]?\(/,_f=function(t){var e=t.join(" "),n;if(Ui.lastIndex=0,Ui.test(e))return n=lb.test(e),t[1]=Jm(t[1],n),t[0]=Jm(t[0],n,M_(t[1])),!0},to,xn=(function(){var i=Date.now,t=500,e=33,n=i(),s=n,r=1e3/240,a=r,o=[],l,c,u,d,f,h,_=function g(p){var m=i()-s,v=p===!0,b,M,T,A;if((m>t||m<0)&&(n+=m-e),s+=m,T=s-n,b=T-a,(b>0||v)&&(A=++d.frame,f=T-d.time*1e3,d.time=T=T/1e3,a+=b+(b>=r?0:r-b),M=1),v||(l=c(g)),M)for(h=0;h<o.length;h++)o[h](T,f,A,p)};return d={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){t_&&(!$h&&of()&&(hi=$h=window,uf=hi.document||{},In.gsap=an,(hi.gsapVersions||(hi.gsapVersions=[])).push(an.version),e_(Dc||hi.GreenSockGlobals||!hi.gsap&&hi||{}),x_.forEach(v_)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(p){return setTimeout(p,a-d.time*1e3+1|0)},to=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),to=0,c=ja},lagSmoothing:function(p,m){t=p||1/0,e=Math.min(m||33,t)},fps:function(p){r=1e3/(p||240),a=d.time*1e3+r},add:function(p,m,v){var b=m?function(M,T,A,x){p(M,T,A,x),d.remove(b)}:p;return d.remove(p),o[v?"unshift":"push"](b),Gr(),b},remove:function(p,m){~(m=o.indexOf(p))&&o.splice(m,1)&&h>=m&&h--},_listeners:o},d})(),Gr=function(){return!to&&xn.wake()},ee={},cb=/^[\d.\-M][\d.\-,\s]/,ub=/["']/g,hb=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),s=n[0],r=1,a=n.length,o,l,c;r<a;r++)l=n[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[s]=isNaN(c)?c.replace(ub,"").trim():+c,s=l.substr(o+1).trim();return e},fb=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),s=t.indexOf("(",e);return t.substring(e,~s&&s<n?t.indexOf(")",n+1):n)},db=function(t){var e=(t+"").split("("),n=ee[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[hb(e[1])]:fb(t).split(",").map(r_)):ee._CE&&cb.test(t)?ee._CE("",t):n},pb=function(t){return function(e){return 1-t(1-e)}},Us=function(t,e){return t&&(Ae(t)?t:ee[t]||db(t))||e},ks=function(t,e,n,s){n===void 0&&(n=function(l){return 1-e(1-l)}),s===void 0&&(s=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:s},a;return hn(t,function(o){ee[o]=In[o]=r,ee[a=o.toLowerCase()]=n;for(var l in r)ee[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ee[o+"."+l]=r[l]}),r},S_=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},qh=function i(t,e,n){var s=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),a=r/Qh*(Math.asin(1/s)||0),o=function(u){return u===1?1:s*Math.pow(2,-10*u)*BS((u-a)*r)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:S_(o);return r=Qh/r,l.config=function(c,u){return i(t,c,u)},l},Yh=function i(t,e){e===void 0&&(e=1.70158);var n=function(a){return a?--a*a*((e+1)*a+e)+1:0},s=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:S_(n);return s.config=function(r){return i(t,r)},s};hn("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,t){var e=t<5?t+1:t;ks(i+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});ee.Linear.easeNone=ee.none=ee.Linear.easeIn;ks("Elastic",qh("in"),qh("out"),qh());(function(i,t){var e=1/t,n=2*e,s=2.5*e,r=function(o){return o<e?i*o*o:o<n?i*Math.pow(o-1.5/t,2)+.75:o<s?i*(o-=2.25/t)*o+.9375:i*Math.pow(o-2.625/t,2)+.984375};ks("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);ks("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});ks("Circ",function(i){return-($m(1-i*i)-1)});ks("Sine",function(i){return i===1?1:-OS(i*US)+1});ks("Back",Yh("in"),Yh("out"),Yh());ee.SteppedEase=ee.steps=In.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,s=t+(e?0:1),r=e?1:0,a=1-ue;return function(o){return((s*io(0,a,o)|0)+r)*n}}};Qa.ease=ee["quad.out"];hn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return ff+=i+","+i+"Params,"});var gf=function(t,e){this.id=FS++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:pf,this.set=e?e.getSetter:Wc},eo=(function(){function i(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Vr(this,+e.duration,1,1),this.data=e.data,ge&&(this._ctx=ge,ge.data.push(this)),to||xn.wake()}var t=i.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Vr(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,s){if(Gr(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Hc(this,n),!r._dp||r.parent||l_(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&fi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===ue||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),s_(this,n,s)),this},t.time=function(n,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Zm(this))%(this._dur+this._rDelay)||(n?this._dur:0),s):this._time},t.totalProgress=function(n,s){return arguments.length?this.totalTime(this.totalDuration()*n,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Zm(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,s){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,s):this._repeat?zr(this._tTime,r)+1:1},t.timeScale=function(n,s){if(!arguments.length)return this._rts===-ue?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Uc(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-ue?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||r>0&&r<o)&&this.totalTime(io(-Math.abs(this._delay),o,r),s!==!1),Gc(this),YS(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Gr(),this._ts=this._rts;var s=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==ue,a;if(r)for(this._tTime-=ue,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=s+ue){r=!1;break}a=a._next}this.totalTime(s,r)}return this},t.startTime=function(n){if(arguments.length){this._start=Se(n);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&fi(s,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(vn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var s=this.parent||this._dp;return s?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Uc(s.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=WS);var s=Ye;return Ye=n,mf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Ye=s,this},t.globalTime=function(n){for(var s=this,r=arguments.length?n:s.rawTime();s;)r=s._start+r/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,qm(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var s=this._time;return this._rDelay=n,qm(this),s?this.time(s):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,s){return this.totalTime(Bn(this,n),vn(s))},t.restart=function(n,s){return this.play().totalTime(n?-this._delay:0,vn(s)),this._dur||(this._zTime=-ue),this},t.play=function(n,s){return n!=null&&this.seek(n,s),this.reversed(!1).paused(!1)},t.reverse=function(n,s){return n!=null&&this.seek(n||this.totalDuration(),s),this.reversed(!0).paused(!1)},t.pause=function(n,s){return n!=null&&this.seek(n,s),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-ue:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-ue,this},t.isActive=function(){var n=this.parent||this._dp,s=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=s&&r<this.endTime(!0)-ue)},t.eventCallback=function(n,s,r){var a=this.vars;return arguments.length>1?(s?(a[n]=s,r&&(a[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=s)):delete a[n],this):a[n]},t.then=function(n){var s=this,r=s._prom;return new Promise(function(a){var o=Ae(n)?n:a_,l=function(){var u=s.then;s.then=null,r&&r(),Ae(o)&&(o=o(s))&&(o.then||o===s)&&(s.then=u),a(o),s.then=u};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?l():s._prom=l})},t.kill=function(){Za(this)},i})();Dn(eo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ue,_prom:0,_ps:!1,_rts:1});var sn=(function(i){Qm(t,i);function t(n,s){var r;return n===void 0&&(n={}),r=i.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=vn(n.sortChildren),be&&fi(n.parent||be,Ni(r),s),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&c_(Ni(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(s,r,a){return Ja(0,arguments,this),this},e.from=function(s,r,a){return Ja(1,arguments,this),this},e.fromTo=function(s,r,a,o){return Ja(2,arguments,this),this},e.set=function(s,r,a){return r.duration=0,r.parent=this,Ya(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new De(s,r,Bn(this,a),1),this},e.call=function(s,r,a){return fi(this,De.delayedCall(0,s,r),a)},e.staggerTo=function(s,r,a,o,l,c,u){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new De(s,a,Bn(this,l)),this},e.staggerFrom=function(s,r,a,o,l,c,u){return a.runBackwards=1,Ya(a).immediateRender=vn(a.immediateRender),this.staggerTo(s,r,a,o,l,c,u)},e.staggerFromTo=function(s,r,a,o,l,c,u,d){return o.startAt=a,Ya(o).immediateRender=vn(o.immediateRender),this.staggerTo(s,r,o,l,c,u,d)},e.render=function(s,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=s<=0?0:Se(s),d=this._zTime<0!=s<0&&(this._initted||!c),f,h,_,g,p,m,v,b,M,T,A,x;if(this!==be&&u>l&&s>=0&&(u=l),u!==this._tTime||a||d){if(o!==this._time&&c&&(u+=this._time-o,s+=this._time-o),f=u,M=this._start,b=this._ts,m=!b,d&&(c||(o=this._zTime),(s||!r)&&(this._zTime=s)),this._repeat){if(A=this._yoyo,p=c+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(p*100+s,r,a);if(f=Se(u%p),u===l?(g=this._repeat,f=c):(T=Se(u/p),g=~~T,g&&g===T&&(f=c,g--),f>c&&(f=c)),T=zr(this._tTime,p),!o&&this._tTime&&T!==g&&this._tTime-T*p-this._dur<=0&&(T=g),A&&g&1&&(f=c-f,x=1),g!==T&&!this._lock){var S=A&&T&1,C=S===(A&&g&1);if(g<T&&(S=!S),o=S?0:u%c?c:u,this._lock=1,this.render(o||(x?0:Se(g*p)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&Pn(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,T=g),o&&o!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,C&&(this._lock=2,o=S?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=$S(this,Se(o),Se(f)),v&&(u-=f-(f=v._start))),this._tTime=u,this._time=f,this._act=!!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,o=0),!o&&u&&c&&!r&&!T&&(Pn(this,"onStart"),this._tTime!==u))return this;if(f>=o&&s>=0)for(h=this._first;h;){if(_=h._next,(h._act||f>=h._start)&&h._ts&&v!==h){if(h.parent!==this)return this.render(s,r,a);if(h.render(h._ts>0?(f-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(f-h._start)*h._ts,r,a),f!==this._time||!this._ts&&!m){v=0,_&&(u+=this._zTime=-ue);break}}h=_}else{h=this._last;for(var R=s<0?s:f;h;){if(_=h._prev,(h._act||R<=h._end)&&h._ts&&v!==h){if(h.parent!==this)return this.render(s,r,a);if(h.render(h._ts>0?(R-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(R-h._start)*h._ts,r,a||Ye&&mf(h)),f!==this._time||!this._ts&&!m){v=0,_&&(u+=this._zTime=R?-ue:ue);break}}h=_}}if(v&&!r&&(this.pause(),v.render(f>=o?0:-ue)._zTime=f>=o?1:-1,this._ts))return this._start=M,Gc(this),this.render(s,r,a);this._onUpdate&&!r&&Pn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(M===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((s||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&os(this,1),!r&&!(s<0&&!o)&&(u||o||!l)&&(Pn(this,u===l&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(s,r){var a=this;if(Fi(r)||(r=Bn(this,r,s)),!(s instanceof eo)){if(rn(s))return s.forEach(function(o){return a.add(o,r)}),this;if(ke(s))return this.addLabel(s,r);if(Ae(s))s=De.delayedCall(0,s);else return this}return this!==s?fi(this,s,r):this},e.getChildren=function(s,r,a,o){s===void 0&&(s=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-kn);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof De?r&&l.push(c):(a&&l.push(c),s&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},e.getById=function(s){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===s)return r[a]},e.remove=function(s){return ke(s)?this.removeLabel(s):Ae(s)?this.killTweensOf(s):(s.parent===this&&Vc(this,s),s===this._recent&&(this._recent=this._last),Ns(this))},e.totalTime=function(s,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Se(xn.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),i.prototype.totalTime.call(this,s,r),this._forcing=0,this):this._tTime},e.addLabel=function(s,r){return this.labels[s]=Bn(this,r),this},e.removeLabel=function(s){return delete this.labels[s],this},e.addPause=function(s,r,a){var o=De.delayedCall(0,r||ja,a);return o.data="isPause",this._hasPause=1,fi(this,o,Bn(this,s))},e.removePause=function(s){var r=this._first;for(s=Bn(this,s);r;)r._start===s&&r.data==="isPause"&&os(r),r=r._next},e.killTweensOf=function(s,r,a){for(var o=this.getTweensOf(s,a),l=o.length;l--;)ss!==o[l]&&o[l].kill(s,r);return this},e.getTweensOf=function(s,r){for(var a=[],o=zn(s),l=this._first,c=Fi(r),u;l;)l instanceof De?XS(l._targets,o)&&(c?(!ss||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(u=l.getTweensOf(o,r)).length&&a.push.apply(a,u),l=l._next;return a},e.tweenTo=function(s,r){r=r||{};var a=this,o=Bn(a,s),l=r,c=l.startAt,u=l.onStart,d=l.onStartParams,f=l.immediateRender,h,_=De.to(a,Dn({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||ue,onStart:function(){if(a.pause(),!h){var p=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());_._dur!==p&&Vr(_,p,0,1).render(_._time,!0,!0),h=1}u&&u.apply(_,d||[])}},r));return f?_.render(0):_},e.tweenFromTo=function(s,r,a){return this.tweenTo(r,Dn({startAt:{time:Bn(this,s)}},a))},e.recent=function(){return this._recent},e.nextLabel=function(s){return s===void 0&&(s=this._time),Ym(this,Bn(this,s))},e.previousLabel=function(s){return s===void 0&&(s=this._time),Ym(this,Bn(this,s),1)},e.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+ue)},e.shiftChildren=function(s,r,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(s=Se(s);o;)o._start>=a&&(o._start+=s,o._end+=s),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=s);return Ns(this)},e.invalidate=function(s){var r=this._first;for(this._lock=0;r;)r.invalidate(s),r=r._next;return i.prototype.invalidate.call(this,s)},e.clear=function(s){s===void 0&&(s=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),Ns(this)},e.totalDuration=function(s){var r=0,a=this,o=a._last,l=kn,c,u,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-s:s));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,fi(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(r-=u,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=Se(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;Vr(a,a===be&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(s){if(be._ts&&(s_(be,Uc(s,be)),i_=xn.frame),xn.frame>=Wm){Wm+=yn.autoSleep||120;var r=be._first;if((!r||!r._ts)&&yn.autoSleep&&xn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||xn.sleep()}}},t})(eo);Dn(sn.prototype,{_lock:0,_hasPause:0,_forcing:0});var mb=function(t,e,n,s,r,a,o){var l=new fn(this._pt,t,e,0,1,Sf,null,r),c=0,u=0,d,f,h,_,g,p,m,v;for(l.b=n,l.e=s,n+="",s+="",(m=~s.indexOf("random("))&&(s=Hr(s)),a&&(v=[n,s],a(v,t,e),n=v[0],s=v[1]),f=n.match(Wh)||[];d=Wh.exec(s);)_=d[0],g=s.substring(c,d.index),h?h=(h+1)%5:g.substr(-5)==="rgba("&&(h=1),_!==f[u++]&&(p=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:p,c:_.charAt(1)==="="?Bs(p,_)-p:parseFloat(_)-p,m:h&&h<4?Math.round:0},c=Wh.lastIndex);return l.c=c<s.length?s.substring(c,s.length):"",l.fp=o,(cf.test(s)||m)&&(l.e=0),this._pt=l,l},xf=function(t,e,n,s,r,a,o,l,c,u){Ae(s)&&(s=s(r||0,t,a));var d=t[e],f=n!=="get"?n:Ae(d)?c?t[e.indexOf("set")||!Ae(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,h=Ae(d)?c?yb:E_:Mf,_;if(ke(s)&&(~s.indexOf("random(")&&(s=Hr(s)),s.charAt(1)==="="&&(_=Bs(f,s)+(Je(f)||0),(_||_===0)&&(s=_))),!u||f!==s||rf)return!isNaN(f*s)&&s!==""?(_=new fn(this._pt,t,e,+f||0,s-(f||0),typeof d=="boolean"?Sb:T_,0,h),c&&(_.fp=c),o&&_.modifier(o,this,t),this._pt=_):(!d&&!(e in t)&&zc(e,s),mb.call(this,t,e,f,s,h,l||yn.stringFilter,c))},_b=function(t,e,n,s,r){if(Ae(t)&&(t=Ka(t,r,e,n,s)),!di(t)||t.style&&t.nodeType||rn(t)||jm(t))return ke(t)?Ka(t,r,e,n,s):t;var a={},o;for(o in t)a[o]=Ka(t[o],r,e,n,s);return a},vf=function(t,e,n,s,r,a){var o,l,c,u;if(gn[t]&&(o=new gn[t]).init(r,o.rawVars?e[t]:_b(e[t],s,r,a,n),n,s,a)!==!1&&(n._pt=l=new fn(n._pt,r,t,0,1,o.render,o,0,o.priority),n!==Br))for(c=n._ptLookup[n._targets.indexOf(r)],u=o._props.length;u--;)c[o._props[u]]=l;return o},ss,rf,yf=function i(t,e,n){var s=t.vars,r=s.ease,a=s.startAt,o=s.immediateRender,l=s.lazy,c=s.onUpdate,u=s.runBackwards,d=s.yoyoEase,f=s.keyframes,h=s.autoRevert,_=t._dur,g=t._startAt,p=t._targets,m=t.parent,v=m&&m.data==="nested"?m.vars.targets:p,b=t._overwrite==="auto"&&!af,M=t.timeline,T=s.easeReverse||d,A,x,S,C,R,D,U,B,I,G,Y,V,nt;if(M&&(!f||!r)&&(r="none"),t._ease=Us(r,Qa.ease),t._rEase=T&&(Us(T)||t._ease),t._from=!M&&!!s.runBackwards,t._from&&(t.ratio=1),!M||f&&!s.stagger){if(B=p[0]?as(p[0]).harness:0,V=B&&s[B.prop],A=Nc(s,hf),g&&(g._zTime<0&&g.progress(1),e<0&&u&&o&&!h?g.render(-1,!0):g.revert(u&&_?Cc:HS),g._lazy=0),a){if(os(t._startAt=De.set(p,Dn({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!g&&vn(l),startAt:null,delay:0,onUpdate:c&&function(){return Pn(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Ye||!o&&!h)&&t._startAt.revert(Cc),o&&_&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&_&&!g){if(e&&(o=!1),S=Dn({overwrite:!1,data:"isFromStart",lazy:o&&!g&&vn(l),immediateRender:o,stagger:0,parent:m},A),V&&(S[B.prop]=V),os(t._startAt=De.set(p,S)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Ye?t._startAt.revert(Cc):t._startAt.render(-1,!0)),t._zTime=e,!o)i(t._startAt,ue,ue);else if(!e)return}for(t._pt=t._ptCache=0,l=_&&vn(l)||l&&!_,x=0;x<p.length;x++){if(R=p[x],U=R._gsap||df(p)[x]._gsap,t._ptLookup[x]=G={},jh[U.id]&&rs.length&&Lc(),Y=v===p?x:v.indexOf(R),B&&(I=new B).init(R,V||A,t,Y,v)!==!1&&(t._pt=C=new fn(t._pt,R,I.name,0,1,I.render,I,0,I.priority),I._props.forEach(function(K){G[K]=C}),I.priority&&(D=1)),!B||V)for(S in A)gn[S]&&(I=vf(S,A,t,Y,R,v))?I.priority&&(D=1):G[S]=C=xf.call(t,R,S,"get",A[S],Y,v,0,s.stringFilter);t._op&&t._op[x]&&t.kill(R,t._op[x]),b&&t._pt&&(ss=t,be.killTweensOf(R,G,t.globalTime(e)),nt=!t.parent,ss=0),t._pt&&l&&(jh[U.id]=1)}D&&Ef(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!nt,f&&e<=0&&M.render(kn,!0,!0)},gb=function(t,e,n,s,r,a,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,d,f,h;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,h=t._targets.length;h--;){if(u=f[h][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return rf=1,t.vars[e]="+=0",yf(t,o),rf=0,l?$a(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)d=c[h],u=d._pt||d,u.s=(s||s===0)&&!r?s:u.s+(s||0)+a*u.c,u.c=n-u.s,d.e&&(d.e=Re(n)+Je(d.e)),d.b&&(d.b=u.s+Je(d.b))},xb=function(t,e){var n=t[0]?as(t[0]).harness:0,s=n&&n.aliases,r,a,o,l;if(!s)return e;r=kr({},e);for(a in s)if(a in r)for(l=s[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},vb=function(t,e,n,s){var r=e.ease||s||"power1.inOut",a,o;if(rn(e))o=n[t]||(n[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:r})});else for(a in e)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:e[a],e:r})},Ka=function(t,e,n,s,r){return Ae(t)?t.call(e,n,s,r):ke(t)&&~t.indexOf("random(")?Hr(t):t},Oc=ff+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",b_={};hn(Oc+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return b_[i]=1});Oc=Oc.split(",");var De=(function(i){Qm(t,i);function t(n,s,r,a){var o;typeof s=="number"&&(r.duration=s,s=r,r=null),o=i.call(this,a?s:Ya(s))||this;var l=o.vars,c=l.duration,u=l.delay,d=l.immediateRender,f=l.stagger,h=l.overwrite,_=l.keyframes,g=l.defaults,p=l.scrollTrigger,m=s.parent||be,v=(rn(n)||jm(n)?Fi(n[0]):"length"in s)?[n]:zn(n),b,M,T,A,x,S,C,R;if(o._targets=v.length?df(v):$a("GSAP target "+n+" not found. https://gsap.com",!yn.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=h,_||f||Rc(c)||Rc(u)){s=o.vars;var D=s.easeReverse||s.yoyoEase;if(b=o.timeline=new sn({data:"nested",defaults:g||{},targets:m&&m.data==="nested"?m.vars.targets:v}),b.kill(),b.parent=b._dp=Ni(o),b._start=0,f||Rc(c)||Rc(u)){if(A=v.length,C=f&&d_(f),di(f))for(x in f)~Oc.indexOf(x)&&(R||(R={}),R[x]=f[x]);for(M=0;M<A;M++)T=Nc(s,b_),T.stagger=0,D&&(T.easeReverse=D),R&&kr(T,R),S=v[M],T.duration=+Ka(c,Ni(o),M,S,v),T.delay=(+Ka(u,Ni(o),M,S,v)||0)-o._delay,!f&&A===1&&T.delay&&(o._delay=u=T.delay,o._start+=u,T.delay=0),b.to(S,T,C?C(M,S,v):0),b._ease=ee.none;b.duration()?c=u=0:o.timeline=0}else if(_){Ya(Dn(b.vars.defaults,{ease:"none"})),b._ease=Us(_.ease||s.ease||"none");var U=0,B,I,G;if(rn(_))_.forEach(function(Y){return b.to(v,Y,">")}),b.duration();else{T={};for(x in _)x==="ease"||x==="easeEach"||vb(x,_[x],T,_.easeEach);for(x in T)for(B=T[x].sort(function(Y,V){return Y.t-V.t}),U=0,M=0;M<B.length;M++)I=B[M],G={ease:I.e,duration:(I.t-(M?B[M-1].t:0))/100*c},G[x]=I.v,b.to(v,G,U),U+=G.duration;b.duration()<c&&b.to({},{duration:c-b.duration()})}}c||o.duration(c=b.duration())}else o.timeline=0;return h===!0&&!af&&(ss=Ni(o),be.killTweensOf(v),ss=0),fi(m,Ni(o),r),s.reversed&&o.reverse(),s.paused&&o.paused(!0),(d||!c&&!_&&o._start===Se(m._time)&&vn(d)&&JS(Ni(o))&&m.data!=="nested")&&(o._tTime=-ue,o.render(Math.max(0,-u)||0)),p&&c_(Ni(o),p),o}var e=t.prototype;return e.render=function(s,r,a){var o=this._time,l=this._tDur,c=this._dur,u=s<0,d=s>l-ue&&!u?l:s<ue?0:s,f,h,_,g,p,m,v,b;if(!c)QS(this,s,r,a);else if(d!==this._tTime||!s||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=d,b=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+s,r,a);if(f=Se(d%g),d===l?(_=this._repeat,f=c):(p=Se(d/g),_=~~p,_&&_===p?(f=c,_--):f>c&&(f=c)),m=this._yoyo&&_&1,m&&(f=c-f),p=zr(this._tTime,g),f===o&&!a&&this._initted&&_===p)return this._tTime=d,this;_!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&f!==g&&this._initted&&(this._lock=a=1,this.render(Se(g*_),!0).invalidate()._lock=0)}if(!this._initted){if(u_(this,u?s:f,a,r,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&_!==p))return this;if(c!==this._dur)return this.render(s,r,a)}if(this._rEase){var M=f<o;if(M!==this._inv){var T=M?o:c-o;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=T?(M?-1:1)/T:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(f/c);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!r&&!p&&(Pn(this,"onStart"),this._tTime!==d))return this;for(h=this._pt;h;)h.r(v,h.d),h=h._next;b&&b.render(s<0?s:b._dur*b._ease(f/this._dur),r,a)||this._startAt&&(this._zTime=s),this._onUpdate&&!r&&(u&&tf(this,s,r,a),Pn(this,"onUpdate")),this._repeat&&_!==p&&this.vars.onRepeat&&!r&&this.parent&&Pn(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&tf(this,s,!0,!0),(s||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&os(this,1),!r&&!(u&&!o)&&(d||o||m)&&(Pn(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),i.prototype.invalidate.call(this,s)},e.resetTo=function(s,r,a,o,l){to||xn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||yf(this,c),u=this._ease(c/this._dur),gb(this,s,r,a,o,u,c,l)?this.resetTo(s,r,a,o,1):(Hc(this,0),this.parent||o_(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(s,r){if(r===void 0&&(r="all"),!s&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Za(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Ye),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(s,r,ss&&ss.vars.overwrite!==!0)._first||Za(this),this.parent&&a!==this.timeline.totalDuration()&&Vr(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=s?zn(s):o,c=this._ptLookup,u=this._pt,d,f,h,_,g,p,m;if((!r||r==="all")&&qS(o,l))return r==="all"&&(this._pt=0),Za(this);for(d=this._op=this._op||[],r!=="all"&&(ke(r)&&(g={},hn(r,function(v){return g[v]=1}),r=g),r=xb(o,r)),m=o.length;m--;)if(~l.indexOf(o[m])){f=c[m],r==="all"?(d[m]=r,_=f,h={}):(h=d[m]=d[m]||{},_=r);for(g in _)p=f&&f[g],p&&((!("kill"in p.d)||p.d.kill(g)===!0)&&Vc(this,p,"_pt"),delete f[g]),h!=="all"&&(h[g]=1)}return this._initted&&!this._pt&&u&&Za(this),this},t.to=function(s,r){return new t(s,r,arguments[2])},t.from=function(s,r){return Ja(1,arguments)},t.delayedCall=function(s,r,a,o){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(s,r,a){return Ja(2,arguments)},t.set=function(s,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(s,r)},t.killTweensOf=function(s,r,a){return be.killTweensOf(s,r,a)},t})(eo);Dn(De.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});hn("staggerTo,staggerFrom,staggerFromTo",function(i){De[i]=function(){var t=new sn,e=ef.call(arguments,0);return e.splice(i==="staggerFromTo"?5:4,0,0),t[i].apply(t,e)}});var Mf=function(t,e,n){return t[e]=n},E_=function(t,e,n){return t[e](n)},yb=function(t,e,n,s){return t[e](s.fp,n)},Mb=function(t,e,n){return t.setAttribute(e,n)},Wc=function(t,e){return Ae(t[e])?E_:kc(t[e])&&t.setAttribute?Mb:Mf},T_=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Sb=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Sf=function(t,e){var n=e._pt,s="";if(!t&&e.b)s=e.b;else if(t===1&&e.e)s=e.e;else{for(;n;)s=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+s,n=n._next;s+=e.c}e.set(e.t,e.p,s,e)},bf=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},bb=function(t,e,n,s){for(var r=this._pt,a;r;)a=r._next,r.p===s&&r.modifier(t,e,n),r=a},Eb=function(t){for(var e=this._pt,n,s;e;)s=e._next,e.p===t&&!e.op||e.op===t?Vc(this,e,"_pt"):e.dep||(n=1),e=s;return!n},Tb=function(t,e,n,s){s.mSet(t,e,s.m.call(s.tween,n,s.mt),s)},Ef=function(t){for(var e=t._pt,n,s,r,a;e;){for(n=e._next,s=r;s&&s.pr>e.pr;)s=s._next;(e._prev=s?s._prev:a)?e._prev._next=e:r=e,(e._next=s)?s._prev=e:a=e,e=n}t._pt=r},fn=(function(){function i(e,n,s,r,a,o,l,c,u){this.t=n,this.s=r,this.c=a,this.p=s,this.r=o||T_,this.d=l||this,this.set=c||Mf,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=i.prototype;return t.modifier=function(n,s,r){this.mSet=this.mSet||this.set,this.set=Tb,this.m=n,this.mt=r,this.tween=s},i})();hn(ff+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(i){return hf[i]=1});In.TweenMax=In.TweenLite=De;In.TimelineLite=In.TimelineMax=sn;be=new sn({sortChildren:!1,defaults:Qa,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});yn.stringFilter=_f;var Fs=[],Ic={},wb=[],Km=0,Ab=0,Jh=function(t){return(Ic[t]||wb).map(function(e){return e()})},no=function(){var t=Date.now(),e=[];t-Km>2&&(Jh("matchMediaInit"),Fs.forEach(function(n){var s=n.queries,r=n.conditions,a,o,l,c;for(o in s)a=hi.matchMedia(s[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(n.revert(),l&&e.push(n))}),Jh("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(s){return n.add(null,s)})}),Km=t,Jh("matchMedia"))},w_=(function(){function i(e,n){this.selector=n&&nf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Ab++,e&&this.add(e)}var t=i.prototype;return t.add=function(n,s,r){Ae(n)&&(r=s,s=n,n=Ae);var a=this,o=function(){var c=ge,u=a.selector,d;return c&&c!==a&&c.data.push(a),r&&(a.selector=nf(r)),ge=a,d=s.apply(a,arguments),Ae(d)&&a._r.push(d),ge=c,a.selector=u,a.isReverted=!1,d};return a.last=o,n===Ae?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},t.ignore=function(n){var s=ge;ge=null,n(this),ge=s},t.getTweens=function(){var n=[];return this.data.forEach(function(s){return s instanceof i?n.push.apply(n,s.getTweens()):s instanceof De&&!(s.parent&&s.parent.data==="nested")&&n.push(s)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,s){var r=this;if(n?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof sn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof De)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),s){for(var a=Fs.length;a--;)Fs[a].id===this.id&&Fs.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(no):o.removeEventListener("change",no)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},i})(),Rb=(function(){function i(e){this.contexts=[],this.scope=e,ge&&ge.data.push(this)}var t=i.prototype;return t.add=function(n,s,r){di(n)||(n={matches:n});var a=new w_(0,r||this.scope),o=a.conditions={},l,c,u;ge&&!a.selector&&(a.selector=ge.selector),this.contexts.push(a),s=a.add("onMatch",s),a.queries=n;for(c in n)c==="all"?u=1:(l=hi.matchMedia(n[c]),l&&(Fs.indexOf(a)<0&&Fs.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(no):l.addEventListener("change",no),(a._mqs||(a._mqs=[])).push(l)));return u&&s(a,function(d){return a.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(s){return s.kill(n,!0)})},i})(),Bc={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(s){return v_(s)})},timeline:function(t){return new sn(t)},getTweensOf:function(t,e){return be.getTweensOf(t,e)},getProperty:function(t,e,n,s){ke(t)&&(t=zn(t)[0]);var r=as(t||{}).get,a=n?a_:r_;return n==="native"&&(n=""),t&&(e?a((gn[e]&&gn[e].get||r)(t,e,n,s)):function(o,l,c){return a((gn[o]&&gn[o].get||r)(t,o,l,c))})},quickSetter:function(t,e,n){if(t=zn(t),t.length>1){var s=t.map(function(u){return an.quickSetter(u,e,n)}),r=s.length;return function(u){for(var d=r;d--;)s[d](u)}}t=t[0]||{};var a=gn[e],o=as(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=a?function(u){var d=new a;Br._pt=0,d.init(t,n?u+n:u,Br,0,[t]),d.render(1,d),Br._pt&&bf(1,Br)}:o.set(t,l);return a?c:function(u){return c(t,l,n?u+n:u,o,1)}},quickTo:function(t,e,n){var s,r=an.to(t,Dn((s={},s[e]="+=0.1",s.paused=!0,s.stagger=0,s),n||{})),a=function(l,c,u){return r.resetTo(e,l,c,u)};return a.tween=r,a},isTweening:function(t){return be.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Us(t.ease,Qa.ease)),Xm(Qa,t||{})},config:function(t){return Xm(yn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,s=t.plugins,r=t.defaults,a=t.extendTimeline;(s||"").split(",").forEach(function(o){return o&&!gn[o]&&!In[o]&&$a(e+" effect requires "+o+" plugin.")}),Xh[e]=function(o,l,c){return n(zn(o),Dn(l||{},r),c)},a&&(sn.prototype[e]=function(o,l,c){return this.add(Xh[e](o,di(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){ee[t]=Us(e)},parseEase:function(t,e){return arguments.length?Us(t,e):ee},getById:function(t){return be.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new sn(t),s,r;for(n.smoothChildTiming=vn(t.smoothChildTiming),be.remove(n),n._dp=0,n._time=n._tTime=be._time,s=be._first;s;)r=s._next,(e||!(!s._dur&&s instanceof De&&s.vars.onComplete===s._targets[0]))&&fi(n,s,s._start-s._delay),s=r;return fi(be,n,0),n},context:function(t,e){return t?new w_(t,e):ge},matchMedia:function(t){return new Rb(t)},matchMediaRefresh:function(){return Fs.forEach(function(t){var e=t.conditions,n,s;for(s in e)e[s]&&(e[s]=!1,n=1);n&&t.revert()})||no()},addEventListener:function(t,e){var n=Ic[t]||(Ic[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Ic[t],s=n&&n.indexOf(e);s>=0&&n.splice(s,1)},utils:{wrap:rb,wrapYoyo:ab,distribute:d_,random:m_,snap:p_,normalize:sb,getUnit:Je,clamp:tb,splitColor:y_,toArray:zn,selector:nf,mapRange:g_,pipe:nb,unitize:ib,interpolate:ob,shuffle:f_},install:e_,effects:Xh,ticker:xn,updateRoot:sn.updateRoot,plugins:gn,globalTimeline:be,core:{PropTween:fn,globals:n_,Tween:De,Timeline:sn,Animation:eo,getCache:as,_removeLinkedListItem:Vc,reverting:function(){return Ye},context:function(t){return t&&ge&&(ge.data.push(t),t._ctx=ge),ge},suppressOverwrites:function(t){return af=t}}};hn("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return Bc[i]=De[i]});xn.add(sn.updateRoot);Br=Bc.to({},{duration:0});var Cb=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},Pb=function(t,e){var n=t._targets,s,r,a;for(s in e)for(r=n.length;r--;)a=t._ptLookup[r][s],a&&(a=a.d)&&(a._pt&&(a=Cb(a,s)),a&&a.modifier&&a.modifier(e[s],t,n[r],s))},Kh=function(t,e){return{name:t,headless:1,rawVars:1,init:function(s,r,a){a._onInit=function(o){var l,c;if(ke(r)&&(l={},hn(r,function(u){return l[u]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}Pb(o,r)}}}},an=Bc.registerPlugin({name:"attr",init:function(t,e,n,s,r){var a,o,l;this.tween=n;for(a in e)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",e[a],s,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,e){for(var n=e._pt;n;)Ye?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Kh("roundProps",sf),Kh("modifiers"),Kh("snap",p_))||Bc;De.version=sn.version=an.version="3.15.1";t_=1;of()&&Gr();var Ib=ee.Power0,Db=ee.Power1,Lb=ee.Power2,Nb=ee.Power3,Ub=ee.Power4,Fb=ee.Linear,Ob=ee.Quad,Bb=ee.Cubic,kb=ee.Quart,zb=ee.Quint,Vb=ee.Strong,Gb=ee.Elastic,Hb=ee.Back,Wb=ee.SteppedEase,Xb=ee.Bounce,Zb=ee.Sine,qb=ee.Expo,Yb=ee.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var A_,cs,Xr,Pf,Hs,Jb,R_,If,Kb=function(){return typeof window<"u"},Bi={},Gs=180/Math.PI,Zr=Math.PI/180,Wr=Math.atan2,C_=1e8,Df=/([A-Z])/g,Qb=/(left|right|width|margin|padding|x)/i,$b=/[\s,\(]\S/,pi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},wf=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},jb=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},t1=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},e1=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},n1=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},O_=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},B_=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},i1=function(t,e,n){return t.style[e]=n},s1=function(t,e,n){return t.style.setProperty(e,n)},r1=function(t,e,n){return t._gsap[e]=n},a1=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},o1=function(t,e,n,s,r){var a=t._gsap;a.scaleX=a.scaleY=n,a.renderTransform(r,a)},l1=function(t,e,n,s,r){var a=t._gsap;a[e]=n,a.renderTransform(r,a)},Ee="transform",Mn=Ee+"Origin",c1=function i(t,e){var n=this,s=this.target,r=s.style,a=s._gsap;if(t in Bi&&r){if(this.tfm=this.tfm||{},t!=="transform")t=pi[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return n.tfm[o]=Oi(s,o)}):this.tfm[t]=a.x?a[t]:Oi(s,t),t===Mn&&(this.tfm.zOrigin=a.zOrigin);else return pi.transform.split(",").forEach(function(o){return i.call(n,o,e)});if(this.props.indexOf(Ee)>=0)return;a.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(Mn,e,"")),t=Ee}(r||e)&&this.props.push(t,e,r[t])},k_=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},u1=function(){var t=this.props,e=this.target,n=e.style,s=e._gsap,r,a;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(Df,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)s[a]=this.tfm[a];s.svg&&(s.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=If(),(!r||!r.isStart)&&!n[Ee]&&(k_(n),s.zOrigin&&n[Mn]&&(n[Mn]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},z_=function(t,e){var n={target:t,props:[],revert:u1,save:c1};return t._gsap||an.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(s){return n.save(s)}),n},V_,Af=function(t,e){var n=cs.createElementNS?cs.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):cs.createElement(t);return n&&n.style?n:cs.createElement(t)},Ln=function i(t,e,n){var s=getComputedStyle(t);return s[e]||s.getPropertyValue(e.replace(Df,"-$1").toLowerCase())||s.getPropertyValue(e)||!n&&i(t,qr(e)||e,1)||""},P_="O,Moz,ms,Ms,Webkit".split(","),qr=function(t,e,n){var s=e||Hs,r=s.style,a=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(P_[a]+t in r););return a<0?null:(a===3?"ms":a>=0?P_[a]:"")+t},Rf=function(){Kb()&&window.document&&(A_=window,cs=A_.document,Xr=cs.documentElement,Hs=Af("div")||{style:{}},Jb=Af("div"),Ee=qr(Ee),Mn=Ee+"Origin",Hs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",V_=!!qr("perspective"),If=an.core.reverting,Pf=1)},I_=function(t){var e=t.ownerSVGElement,n=Af("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=t.cloneNode(!0),r;s.style.display="block",n.appendChild(s),Xr.appendChild(n);try{r=s.getBBox()}catch{}return n.removeChild(s),Xr.removeChild(n),r},D_=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},G_=function(t){var e,n;try{e=t.getBBox()}catch{e=I_(t),n=1}return e&&(e.width||e.height)||n||(e=I_(t)),e&&!e.width&&!e.x&&!e.y?{x:+D_(t,["x","cx","x1"])||0,y:+D_(t,["y","cy","y1"])||0,width:0,height:0}:e},H_=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&G_(t))},hs=function(t,e){if(e){var n=t.style,s;e in Bi&&e!==Mn&&(e=Ee),n.removeProperty?(s=e.substr(0,2),(s==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(s==="--"?e:e.replace(Df,"-$1").toLowerCase())):n.removeAttribute(e)}},us=function(t,e,n,s,r,a){var o=new fn(t._pt,e,n,0,1,a?B_:O_);return t._pt=o,o.b=s,o.e=r,t._props.push(n),o},L_={deg:1,rad:1,turn:1},h1={grid:1,flex:1},fs=function i(t,e,n,s){var r=parseFloat(n)||0,a=(n+"").trim().substr((r+"").length)||"px",o=Hs.style,l=Qb.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=s==="px",h=s==="%",_,g,p,m;if(s===a||!r||L_[s]||L_[a])return r;if(a!=="px"&&!f&&(r=i(t,e,n,"px")),m=t.getCTM&&H_(t),(h||a==="%")&&(Bi[e]||~e.indexOf("adius")))return _=m?t.getBBox()[l?"width":"height"]:t[u],Re(h?r/_*d:r/100*_);if(o[l?"width":"height"]=d+(f?a:s),g=s!=="rem"&&~e.indexOf("adius")||s==="em"&&t.appendChild&&!c?t:t.parentNode,m&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===cs||!g.appendChild)&&(g=cs.body),p=g._gsap,p&&h&&p.width&&l&&p.time===xn.time&&!p.uncache)return Re(r/p.width*d);if(h&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=d+s,_=t[u],v?t.style[e]=v:hs(t,e)}else(h||a==="%")&&!h1[Ln(g,"display")]&&(o.position=Ln(t,"position")),g===t&&(o.position="static"),g.appendChild(Hs),_=Hs[u],g.removeChild(Hs),o.position="absolute";return l&&h&&(p=as(g),p.time=xn.time,p.width=g[u]),Re(f?_*r/d:_&&r?d/_*r:0)},Oi=function(t,e,n,s){var r;return Pf||Rf(),e in pi&&e!=="transform"&&(e=pi[e],~e.indexOf(",")&&(e=e.split(",")[0])),Bi[e]&&e!=="transform"?(r=ao(t,s),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:Zc(Ln(t,Mn))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||s||~(r+"").indexOf("calc("))&&(r=Xc[e]&&Xc[e](t,e,n)||Ln(t,e)||pf(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?fs(t,e,r,n)+n:r},f1=function(t,e,n,s){if(!n||n==="none"){var r=qr(e,t,1),a=r&&Ln(t,r,1);a&&a!==n?(e=r,n=a):e==="borderColor"&&(n=Ln(t,"borderTopColor"))}var o=new fn(this._pt,t.style,e,0,1,Sf),l=0,c=0,u,d,f,h,_,g,p,m,v,b,M,T;if(o.b=n,o.e=s,n+="",s+="",s.substring(0,6)==="var(--"&&(s=Ln(t,s.substring(4,s.indexOf(")")))),s==="auto"&&(g=t.style[e],t.style[e]=s,s=Ln(t,e)||s,g?t.style[e]=g:hs(t,e)),u=[n,s],_f(u),n=u[0],s=u[1],f=n.match(Os)||[],T=s.match(Os)||[],T.length){for(;d=Os.exec(s);)p=d[0],v=s.substring(l,d.index),_?_=(_+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(_=1),p!==(g=f[c++]||"")&&(h=parseFloat(g)||0,M=g.substr((h+"").length),p.charAt(1)==="="&&(p=Bs(h,p)+M),m=parseFloat(p),b=p.substr((m+"").length),l=Os.lastIndex-b.length,b||(b=b||yn.units[e]||M,l===s.length&&(s+=b,o.e+=b)),M!==b&&(h=fs(t,e,g,b)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:h,c:m-h,m:_&&_<4||e==="zIndex"?Math.round:0});o.c=l<s.length?s.substring(l,s.length):""}else o.r=e==="display"&&s==="none"?B_:O_;return cf.test(s)&&(o.e=0),this._pt=o,o},N_={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},d1=function(t){var e=t.split(" "),n=e[0],s=e[1]||"50%";return(n==="top"||n==="bottom"||s==="left"||s==="right")&&(t=n,n=s,s=t),e[0]=N_[n]||n,e[1]=N_[s]||s,e.join(" ")},p1=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,s=n.style,r=e.u,a=n._gsap,o,l,c;if(r==="all"||r===!0)s.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],Bi[o]&&(l=1,o=o==="transformOrigin"?Mn:Ee),hs(n,o);l&&(hs(n,Ee),a&&(a.svg&&n.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",ao(n,1),a.uncache=1,k_(s)))}},Xc={clearProps:function(t,e,n,s,r){if(r.data!=="isFromStart"){var a=t._pt=new fn(t._pt,e,n,0,0,p1);return a.u=s,a.pr=-10,a.tween=r,t._props.push(n),1}}},ro=[1,0,0,1,0,0],W_={},X_=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},U_=function(t){var e=Ln(t,Ee);return X_(e)?ro:e.substr(7).match(lf).map(Re)},Lf=function(t,e){var n=t._gsap||as(t),s=t.style,r=U_(t),a,o,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?ro:r):(r===ro&&!t.offsetParent&&t!==Xr&&!n.svg&&(l=s.display,s.display="block",a=t.parentNode,(!a||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,Xr.appendChild(t)),r=U_(t),l?s.display=l:hs(t,"display"),c&&(o?a.insertBefore(t,o):a?a.appendChild(t):Xr.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Cf=function(t,e,n,s,r,a){var o=t._gsap,l=r||Lf(t,!0),c=o.xOrigin||0,u=o.yOrigin||0,d=o.xOffset||0,f=o.yOffset||0,h=l[0],_=l[1],g=l[2],p=l[3],m=l[4],v=l[5],b=e.split(" "),M=parseFloat(b[0])||0,T=parseFloat(b[1])||0,A,x,S,C;n?l!==ro&&(x=h*p-_*g)&&(S=M*(p/x)+T*(-g/x)+(g*v-p*m)/x,C=M*(-_/x)+T*(h/x)-(h*v-_*m)/x,M=S,T=C):(A=G_(t),M=A.x+(~b[0].indexOf("%")?M/100*A.width:M),T=A.y+(~(b[1]||b[0]).indexOf("%")?T/100*A.height:T)),s||s!==!1&&o.smooth?(m=M-c,v=T-u,o.xOffset=d+(m*h+v*g)-m,o.yOffset=f+(m*_+v*p)-v):o.xOffset=o.yOffset=0,o.xOrigin=M,o.yOrigin=T,o.smooth=!!s,o.origin=e,o.originIsAbsolute=!!n,t.style[Mn]="0px 0px",a&&(us(a,o,"xOrigin",c,M),us(a,o,"yOrigin",u,T),us(a,o,"xOffset",d,o.xOffset),us(a,o,"yOffset",f,o.yOffset)),t.setAttribute("data-svg-origin",M+" "+T)},ao=function(t,e){var n=t._gsap||new gf(t);if("x"in n&&!e&&!n.uncache)return n;var s=t.style,r=n.scaleX<0,a="px",o="deg",l=getComputedStyle(t),c=Ln(t,Mn)||"0",u,d,f,h,_,g,p,m,v,b,M,T,A,x,S,C,R,D,U,B,I,G,Y,V,nt,K,tt,it,ot,xt,Z,ct;return u=d=f=g=p=m=v=b=M=0,h=_=1,n.svg=!!(t.getCTM&&H_(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(s[Ee]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ee]!=="none"?l[Ee]:"")),s.scale=s.rotate=s.translate="none"),x=Lf(t,n.svg),n.svg&&(n.uncache?(nt=t.getBBox(),c=n.xOrigin-nt.x+"px "+(n.yOrigin-nt.y)+"px",V=""):V=!e&&t.getAttribute("data-svg-origin"),Cf(t,V||c,!!V||n.originIsAbsolute,n.smooth!==!1,x)),T=n.xOrigin||0,A=n.yOrigin||0,x!==ro&&(D=x[0],U=x[1],B=x[2],I=x[3],u=G=x[4],d=Y=x[5],x.length===6?(h=Math.sqrt(D*D+U*U),_=Math.sqrt(I*I+B*B),g=D||U?Wr(U,D)*Gs:0,v=B||I?Wr(B,I)*Gs+g:0,v&&(_*=Math.abs(Math.cos(v*Zr))),n.svg&&(u-=T-(T*D+A*B),d-=A-(T*U+A*I))):(ct=x[6],xt=x[7],tt=x[8],it=x[9],ot=x[10],Z=x[11],u=x[12],d=x[13],f=x[14],S=Wr(ct,ot),p=S*Gs,S&&(C=Math.cos(-S),R=Math.sin(-S),V=G*C+tt*R,nt=Y*C+it*R,K=ct*C+ot*R,tt=G*-R+tt*C,it=Y*-R+it*C,ot=ct*-R+ot*C,Z=xt*-R+Z*C,G=V,Y=nt,ct=K),S=Wr(-B,ot),m=S*Gs,S&&(C=Math.cos(-S),R=Math.sin(-S),V=D*C-tt*R,nt=U*C-it*R,K=B*C-ot*R,Z=I*R+Z*C,D=V,U=nt,B=K),S=Wr(U,D),g=S*Gs,S&&(C=Math.cos(S),R=Math.sin(S),V=D*C+U*R,nt=G*C+Y*R,U=U*C-D*R,Y=Y*C-G*R,D=V,G=nt),p&&Math.abs(p)+Math.abs(g)>359.9&&(p=g=0,m=180-m),h=Re(Math.sqrt(D*D+U*U+B*B)),_=Re(Math.sqrt(Y*Y+ct*ct)),S=Wr(G,Y),v=Math.abs(S)>2e-4?S*Gs:0,M=Z?1/(Z<0?-Z:Z):0),n.svg&&(V=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!X_(Ln(t,Ee)),V&&t.setAttribute("transform",V))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(h*=-1,v+=g<=0?180:-180,g+=g<=0?180:-180):(_*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+a,n.z=f+a,n.scaleX=Re(h),n.scaleY=Re(_),n.rotation=Re(g)+o,n.rotationX=Re(p)+o,n.rotationY=Re(m)+o,n.skewX=v+o,n.skewY=b+o,n.transformPerspective=M+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(s[Mn]=Zc(c)),n.xOffset=n.yOffset=0,n.force3D=yn.force3D,n.renderTransform=n.svg?_1:V_?Z_:m1,n.uncache=0,n},Zc=function(t){return(t=t.split(" "))[0]+" "+t[1]},Tf=function(t,e,n){var s=Je(e);return Re(parseFloat(e)+parseFloat(fs(t,"x",n+"px",s)))+s},m1=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Z_(t,e)},zs="0deg",so="0px",Vs=") ",Z_=function(t,e){var n=e||this,s=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,f=n.skewX,h=n.skewY,_=n.scaleX,g=n.scaleY,p=n.transformPerspective,m=n.force3D,v=n.target,b=n.zOrigin,M="",T=m==="auto"&&t&&t!==1||m===!0;if(b&&(d!==zs||u!==zs)){var A=parseFloat(u)*Zr,x=Math.sin(A),S=Math.cos(A),C;A=parseFloat(d)*Zr,C=Math.cos(A),a=Tf(v,a,x*C*-b),o=Tf(v,o,-Math.sin(A)*-b),l=Tf(v,l,S*C*-b+b)}p!==so&&(M+="perspective("+p+Vs),(s||r)&&(M+="translate("+s+"%, "+r+"%) "),(T||a!==so||o!==so||l!==so)&&(M+=l!==so||T?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Vs),c!==zs&&(M+="rotate("+c+Vs),u!==zs&&(M+="rotateY("+u+Vs),d!==zs&&(M+="rotateX("+d+Vs),(f!==zs||h!==zs)&&(M+="skew("+f+", "+h+Vs),(_!==1||g!==1)&&(M+="scale("+_+", "+g+Vs),v.style[Ee]=M||"translate(0, 0)"},_1=function(t,e){var n=e||this,s=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,f=n.scaleY,h=n.target,_=n.xOrigin,g=n.yOrigin,p=n.xOffset,m=n.yOffset,v=n.forceCSS,b=parseFloat(a),M=parseFloat(o),T,A,x,S,C;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Zr,c*=Zr,T=Math.cos(l)*d,A=Math.sin(l)*d,x=Math.sin(l-c)*-f,S=Math.cos(l-c)*f,c&&(u*=Zr,C=Math.tan(c-u),C=Math.sqrt(1+C*C),x*=C,S*=C,u&&(C=Math.tan(u),C=Math.sqrt(1+C*C),T*=C,A*=C)),T=Re(T),A=Re(A),x=Re(x),S=Re(S)):(T=d,S=f,A=x=0),(b&&!~(a+"").indexOf("px")||M&&!~(o+"").indexOf("px"))&&(b=fs(h,"x",a,"px"),M=fs(h,"y",o,"px")),(_||g||p||m)&&(b=Re(b+_-(_*T+g*x)+p),M=Re(M+g-(_*A+g*S)+m)),(s||r)&&(C=h.getBBox(),b=Re(b+s/100*C.width),M=Re(M+r/100*C.height)),C="matrix("+T+","+A+","+x+","+S+","+b+","+M+")",h.setAttribute("transform",C),v&&(h.style[Ee]=C)},g1=function(t,e,n,s,r){var a=360,o=ke(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?Gs:1),c=l-s,u=s+c+"deg",d,f;return o&&(d=r.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*C_)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*C_)%a-~~(c/a)*a)),t._pt=f=new fn(t._pt,e,n,s,c,jb),f.e=u,f.u="deg",t._props.push(n),f},F_=function(t,e){for(var n in e)t[n]=e[n];return t},x1=function(t,e,n){var s=F_({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,d,f,h,_;s.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Ee]=e,o=ao(n,1),hs(n,Ee),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ee],a[Ee]=e,o=ao(n,1),a[Ee]=c);for(l in Bi)c=s[l],u=o[l],c!==u&&r.indexOf(l)<0&&(h=Je(c),_=Je(u),d=h!==_?fs(n,l,c,_):parseFloat(c),f=parseFloat(u),t._pt=new fn(t._pt,o,l,d,f-d,wf),t._pt.u=_||0,t._props.push(l));F_(o,s)};hn("padding,margin,Width,Radius",function(i,t){var e="Top",n="Right",s="Bottom",r="Left",a=(t<3?[e,n,s,r]:[e+r,e+n,s+n,s+r]).map(function(o){return t<2?i+o:"border"+o+i});Xc[t>1?"border"+i:i]=function(o,l,c,u,d){var f,h;if(arguments.length<4)return f=a.map(function(_){return Oi(o,_,c)}),h=f.join(" "),h.split(f[0]).length===5?f[0]:h;f=(u+"").split(" "),h={},a.forEach(function(_,g){return h[_]=f[g]=f[g]||f[(g-1)/2|0]}),o.init(l,h,d)}});var Nf={name:"css",register:Rf,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,s,r){var a=this._props,o=t.style,l=n.vars.startAt,c,u,d,f,h,_,g,p,m,v,b,M,T,A,x,S,C;Pf||Rf(),this.styles=this.styles||z_(t),S=this.styles.props,this.tween=n;for(g in e)if(g!=="autoRound"&&(u=e[g],!(gn[g]&&vf(g,e,n,s,t,r)))){if(h=typeof u,_=Xc[g],h==="function"&&(u=u.call(n,s,t,r),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=Hr(u)),_)_(this,t,g,u,n)&&(x=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),u+="",Ui.lastIndex=0,Ui.test(c)||(p=Je(c),m=Je(u),m?p!==m&&(c=fs(t,g,c,m)+m):p&&(u+=p)),this.add(o,"setProperty",c,u,s,r,0,0,g),a.push(g),S.push(g,0,o[g]);else if(h!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,s,t,r):l[g],ke(c)&&~c.indexOf("random(")&&(c=Hr(c)),Je(c+"")||c==="auto"||(c+=yn.units[g]||Je(Oi(t,g))||""),(c+"").charAt(1)==="="&&(c=Oi(t,g))):c=Oi(t,g),f=parseFloat(c),v=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),d=parseFloat(u),g in pi&&(g==="autoAlpha"&&(f===1&&Oi(t,"visibility")==="hidden"&&d&&(f=0),S.push("visibility",0,o.visibility),us(this,o,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),g!=="scale"&&g!=="transform"&&(g=pi[g],~g.indexOf(",")&&(g=g.split(",")[0]))),b=g in Bi,b){if(this.styles.save(g),C=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=Ln(t,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var R=t.style.perspective;t.style.perspective=u,u=Ln(t,"perspective"),R?t.style.perspective=R:hs(t,"perspective")}d=parseFloat(u)}if(M||(T=t._gsap,T.renderTransform&&!e.parseTransform||ao(t,e.parseTransform),A=e.smoothOrigin!==!1&&T.smooth,M=this._pt=new fn(this._pt,o,Ee,0,1,T.renderTransform,T,0,-1),M.dep=1),g==="scale")this._pt=new fn(this._pt,T,"scaleY",T.scaleY,(v?Bs(T.scaleY,v+d):d)-T.scaleY||0,wf),this._pt.u=0,a.push("scaleY",g),g+="X";else if(g==="transformOrigin"){S.push(Mn,0,o[Mn]),u=d1(u),T.svg?Cf(t,u,0,A,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==T.zOrigin&&us(this,T,"zOrigin",T.zOrigin,m),us(this,o,g,Zc(c),Zc(u)));continue}else if(g==="svgOrigin"){Cf(t,u,1,A,0,this);continue}else if(g in W_){g1(this,T,g,f,v?Bs(f,v+u):u);continue}else if(g==="smoothOrigin"){us(this,T,"smooth",T.smooth,u);continue}else if(g==="force3D"){T[g]=u;continue}else if(g==="transform"){x1(this,u,t);continue}}else g in o||(g=qr(g)||g);if(b||(d||d===0)&&(f||f===0)&&!$b.test(u)&&g in o)p=(c+"").substr((f+"").length),d||(d=0),m=Je(u)||(g in yn.units?yn.units[g]:p),p!==m&&(f=fs(t,g,c,m)),this._pt=new fn(this._pt,b?T:o,g,f,(v?Bs(f,v+d):d)-f,!b&&(m==="px"||g==="zIndex")&&e.autoRound!==!1?n1:wf),this._pt.u=m||0,b&&C!==u?(this._pt.b=c,this._pt.e=C,this._pt.r=e1):p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=t1);else if(g in o)f1.call(this,t,g,c,v?v+u:u);else if(g in t)this.add(t,g,c||t[g],v?v+u:u,s,r);else if(g!=="parseTransform"){zc(g,u);continue}b||(g in o?S.push(g,0,o[g]):typeof t[g]=="function"?S.push(g,2,t[g]()):S.push(g,1,c||t[g])),a.push(g)}}x&&Ef(this)},render:function(t,e){if(e.tween._time||!If())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Oi,aliases:pi,getSetter:function(t,e,n){var s=pi[e];return s&&s.indexOf(",")<0&&(e=s),e in Bi&&e!==Mn&&(t._gsap.x||Oi(t,"x"))?n&&R_===n?e==="scale"?a1:r1:(R_=n||{})&&(e==="scale"?o1:l1):t.style&&!kc(t.style[e])?i1:~e.indexOf("-")?s1:Wc(t,e)},core:{_removeProperty:hs,_getMatrix:Lf}};an.utils.checkPrefix=qr;an.core.getStyleSaver=z_;(function(i,t,e,n){var s=hn(i+","+t+","+e,function(r){Bi[r]=1});hn(t,function(r){yn.units[r]="deg",W_[r]=1}),pi[s[13]]=i+","+t,hn(n,function(r){var a=r.split(":");pi[a[1]]=s[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");hn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){yn.units[i]="px"});an.registerPlugin(Nf);var qc=an.registerPlugin(Nf)||an,UA=qc.core.Tween;var K_=35,Yc=128,v1=`
varying vec2 vUv;

void main(){
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 clipPosition = projectionMatrix * viewPosition;
    gl_Position = clipPosition;
    vUv = uv;
}
`,y1=`
varying vec2 vUv;
uniform float uProgress;      // Animation progress [0..1]
uniform vec2 uSize;           // Container size in pixels
uniform vec2 uImageSize;      // Image dimensions for aspect ratio
uniform sampler2D uTexture;   // The image texture
uniform int uBlobCount;
uniform float uFitCover;      // 1 = cover (fill+crop), 0 = contain (fit+letterbox)
#define PI 3.1415926538
#define TWO_PI 6.28318530718

// Creates wavy noise based on angle - adds organic feel to blob edges
float noise(vec2 point) {
    float frequency = 1.0;
    float angle = atan(point.y, point.x) + uProgress * PI;

    // Combine multiple wave frequencies for complex pattern
    float w0 = (cos(angle * frequency) + 1.0) / 2.0;
    float w1 = (sin(2.0 * angle * frequency) + 1.0) / 2.0;
    float w2 = (cos(3.0 * angle * frequency) + 1.0) / 2.0;
    return (w0 + w1 + w2) / 3.0;
}

// Smooth maximum function for organic blending
float softMax(float a, float b, float k) {
    return log(exp(k * a) + exp(k * b)) / k;
}

// Smooth minimum function - blends shapes together smoothly
float softMin(float a, float b, float k) {
    return -softMax(-a, -b, k);
}

// Signed distance field for a circle with noise
float circleSDF(vec2 pos, float rad) {
    float a = sin(uProgress * 0.2) * 0.25;
    float amt = 0.5 + a;
    float circle = length(pos);
    circle += noise(pos) * rad * amt;
    return circle;
}

// Creates circles arranged radially around the center
float radialCircles(vec2 p, float offset, float count) {
    float angle = (2.0 * PI) / count;
    float s = round(atan(p.y, p.x) / angle);
    float an = angle * s;
    vec2 q = vec2(offset * cos(an), offset * sin(an));
    vec2 pos = p - q;
    return circleSDF(pos, 15.0);
}

void main() {
    vec4 bg = vec4(0.0, 0.0, 0.0, 0.0);

    // UV for cover (fill + crop) or contain (fit + letterbox), vs plane aspect.
    vec2 coverUV = vUv;
    if (uSize.x > 0.0 && uSize.y > 0.0 && uImageSize.x > 0.0 && uImageSize.y > 0.0) {
        float containerAspect = uSize.x / uSize.y;
        float imageAspect = uImageSize.x / uImageSize.y;

        vec2 scale = vec2(1.0);
        if (uFitCover > 0.5) {
            // Cover: shrink UV on the long axis so the image fills, cropping.
            if (containerAspect > imageAspect) scale.y = imageAspect / containerAspect;
            else scale.x = containerAspect / imageAspect;
        } else {
            // Contain: expand UV so the whole image fits; rest is letterbox.
            if (containerAspect > imageAspect) scale.x = containerAspect / imageAspect;
            else scale.y = imageAspect / containerAspect;
        }

        coverUV = (vUv - 0.5) * scale + 0.5;
    }

    vec4 texture = texture2D(uTexture, coverUV);
    // Contain: anything sampled outside [0,1] is letterbox \u2192 transparent.
    if (uFitCover < 0.5 &&
        (coverUV.x < 0.0 || coverUV.x > 1.0 || coverUV.y < 0.0 || coverUV.y > 1.0)) {
        texture = vec4(0.0);
    }
    vec2 coords = vUv * uSize;
    vec2 center = vec2(0.5) * uSize;

    // Apply easing to progress for natural animation curve
    float t = pow(uProgress, 2.5);
    // Use diagonal to ensure full coverage - need at least half diagonal to cover rectangle
    // Add extra margin to account for noise distortion
    float maxDim = sqrt(uSize.x * uSize.x + uSize.y * uSize.y);
    float rad = t * maxDim * 1.0;

    // Create main center circle (always present)
    float c1 = circleSDF(coords - center, rad);
    float k = 50.0 / max(uSize.x, uSize.y);
    float circle = c1;

    // Add extra blobs only if blobCount > 1
    int extraBlobs = uBlobCount - 1;
    for (int i = 0; i < 20; i++) {
        if (i >= extraBlobs) break;

        float idx = float(i);
        float total = float(extraBlobs);

        // Distribute evenly around the center with pseudo-random offset
        float baseAngle = idx * TWO_PI / max(total, 1.0);
        float jitter = fract(sin(idx * 127.1 + 311.7) * 43758.5453) * 0.5 - 0.25;
        float angle = baseAngle + jitter;

        // Position at varying distances from center
        float distRatio = 0.25 + 0.2 * fract(sin(idx * 43.3) * 12345.6);
        vec2 offset = vec2(cos(angle), sin(angle)) * distRatio * min(uSize.x, uSize.y);

        // Each extra blob is a simple circle
        float blobDist = length(coords - center - offset);
        float blobNoise = noise(coords - center - offset) * rad * 0.4;
        float blob = blobDist + blobNoise;

        circle = softMin(circle, blob, k);
    }

    // Create sharp edge at the blob boundary
    circle = step(circle, rad);

    // Mix background (transparent) with texture based on blob mask
    gl_FragColor = mix(bg, texture, circle);
}
`;function M1(i,t){let e=Math.max(i,1),n=t*Math.PI/360;return e/2/Math.tan(n)||1}function q_(i,t,e){let n=Math.max(t,1),s=Math.max(e,1);i.aspect=n/s,i.fov=K_,i.position.set(0,0,M1(s,i.fov)),i.updateProjectionMatrix()}function S1(i){if(i)return typeof i=="string"?i.trim()||void 0:i.src||void 0}var Y_={linear:[0,0,1,1],easeIn:[.42,0,1,1],easeOut:[0,0,.58,1],easeInOut:[.42,0,.58,1]};function J_(i,t,e,n){let s=3*i,r=3*(e-i)-s,a=1-s-r,o=3*t,l=3*(n-t)-o,c=1-o-l,u=h=>((a*h+r)*h+s)*h,d=h=>((c*h+l)*h+o)*h,f=h=>(3*a*h+2*r)*h+s;return h=>{let _=h;for(let g=0;g<8;g++){let p=u(_)-h,m=f(_);if(Math.abs(p)<1e-4||Math.abs(m)<1e-6)break;_-=p/m}return _=_<0?0:_>1?1:_,d(_)}}function b1(i){if(Array.isArray(i)&&i.length===4)return J_(i[0],i[1],i[2],i[3]);let t=typeof i=="string"&&Y_[i]||Y_.easeOut;return J_(t[0],t[1],t[2],t[3])}function E1({image:i={src:"https://imagedelivery.net/IEUjvl3YUlxY-MrTpOAWDQ/041b1d75-2371-44dc-4b15-972ecd7b2400/w=800"},fit:t="cover",blobCount:e=20,startAlign:n="bottom",replay:s=!0,transition:r={type:"tween",duration:2,ease:"easeOut"},style:a}){let o=typeof r?.duration=="number"?r.duration:2,l=JSON.stringify(r?.ease??null),c=vs(()=>b1(r?.ease),[l]),u=pe(null),d=pe(null),f=pe(null),h=pe(null),_=pe(null),g=pe(null),p=pe(null),m=pe({width:0,height:0,zoom:0}),v=pe(null),b=pe(!1),M=pe(null),[T,A]=Hn(!1),[x,S]=Hn(!1),[C,R]=Hn(!1),[D,U]=Hn(!1),B=S1(i),I=!!B,G=Wn(()=>{if(!d.current||!u.current)return null;let ot=u.current,xt=ot.clientWidth||ot.offsetWidth||1,Z=ot.clientHeight||ot.offsetHeight||1,ct=new Es;f.current=ct;let mt=new Xe(K_,xt/Z,.1,2e3);q_(mt,xt,Z),_.current=mt;let yt=new Nr({canvas:d.current,alpha:!0,antialias:!0});yt.setSize(xt,Z,!1),yt.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),h.current=yt;let dt=Math.max(1,xt),It=Math.max(1,Z),oe=new ri(dt,It,Yc,Yc),wt=new Fn({vertexShader:v1,fragmentShader:y1,transparent:!0,uniforms:{uProgress:{value:0},uSize:{value:new Vt(dt,It)},uImageSize:{value:new Vt(1,1)},uTexture:{value:null},uBlobCount:{value:Math.min(20,Math.max(1,Math.round(e)))},uFitCover:{value:t==="contain"?0:1}}}),Xt=new _n(oe,wt);return g.current=Xt,ct.add(Xt),{scene:ct,camera:mt,renderer:yt,mesh:Xt}},[e]),Y=Wn(()=>{if(!B||!g.current){U(!1);return}U(!1),new Ca().load(B,ot=>{if(!g.current?.material)return;let xt=g.current.material;if(ot.image){let Z=ot.image.width||1,ct=ot.image.height||1;xt.uniforms.uImageSize.value.set(Z,ct)}xt.uniforms.uTexture.value=ot,U(!0),h.current&&f.current&&_.current&&h.current.render(f.current,_.current)},void 0,ot=>{console.error("Texture loading error:",ot),U(!1)})},[B]),V=Wn((ot,xt)=>{if(!_.current||!h.current)return;q_(_.current,ot,xt),h.current.setSize(ot,xt,!1),h.current.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let Z=g.current;if(Z){let ct=Math.max(1,ot),mt=Math.max(1,xt);Z.geometry&&Z.geometry.dispose(),Z.geometry=new ri(ct,mt,Yc,Yc),Z.material?.uniforms?.uSize&&Z.material.uniforms.uSize.value.set(ct,mt)}},[]),nt=Wn(()=>{!h.current||!f.current||!_.current||h.current.render(f.current,_.current)},[]),K=Wn(()=>{nt(),v.current=b.current?requestAnimationFrame(K):null},[nt]),tt=Wn(()=>{b.current=!0,v.current==null&&(v.current=requestAnimationFrame(K))},[K]),it=Wn(()=>{b.current=!1,v.current!=null&&(cancelAnimationFrame(v.current),v.current=null)},[]);return we(()=>{R(!1),U(!1)},[]),we(()=>{if(!I){R(!1),U(!1);return}R(!1),U(!1),g.current?.material&&(g.current.material.uniforms.uProgress.value=0)},[I,B]),we(()=>{if(!I){it(),h.current&&(h.current.dispose(),h.current=null),f.current&&(f.current.clear(),f.current=null),g.current=null;return}G(),h.current&&f.current&&_.current&&nt();let ot=setTimeout(()=>Y(),0);return()=>{clearTimeout(ot),it(),h.current&&(h.current.dispose(),h.current=null),f.current&&(f.current.clear(),f.current=null)}},[I,G,Y,it,nt]),we(()=>{let ot=u.current;if(!ot)return;let xt=()=>{let mt=ot.clientWidth||ot.offsetWidth||1,yt=ot.clientHeight||ot.offsetHeight||1,dt=m.current;(Math.abs(mt-dt.width)>1||Math.abs(yt-dt.height)>1)&&(dt.width=mt,dt.height=yt,V(mt,yt),nt())};xt();let Z=new ResizeObserver(xt);Z.observe(ot);let ct=setInterval(()=>{let mt=p.current?.getBoundingClientRect().width??20,yt=m.current;Math.abs(mt-yt.zoom)>.5&&(yt.zoom=mt,xt())},250);return()=>{Z.disconnect(),clearInterval(ct)}},[V,nt]),we(()=>{g.current?.material&&(g.current.material.uniforms.uBlobCount.value=Math.min(20,Math.max(1,Math.round(e))),nt())},[e,nt]),we(()=>{let ot=g.current;ot?.material?.uniforms?.uFitCover&&(ot.material.uniforms.uFitCover.value=t==="contain"?0:1,nt())},[t,nt]),we(()=>{let ot=null,xt=()=>{if(!u.current)return;let ct=u.current.getBoundingClientRect(),mt=window.innerHeight||0,yt=n==="top"?ct.top:n==="center"?ct.top+ct.height/2:ct.bottom;A(yt<=mt&&ct.bottom>=0),S(ct.top>mt||ct.bottom<0)},Z=()=>{ot&&cancelAnimationFrame(ot),ot=requestAnimationFrame(xt)};return xt(),window.addEventListener("scroll",Z,{passive:!0}),window.addEventListener("resize",xt),()=>{ot&&cancelAnimationFrame(ot),window.removeEventListener("scroll",Z),window.removeEventListener("resize",xt)}},[n]),we(()=>{if(!C||!D||!g.current?.material||!g.current.material.uniforms.uTexture.value)return;let ot=g.current.material;tt();let xt=qc.to(ot.uniforms.uProgress,{value:1,duration:o,ease:c,onUpdate:nt,onComplete:()=>{nt(),it()}});return()=>{xt.kill(),it()}},[C,D,o,c,nt,tt,it]),we(()=>{if(!D||!g.current?.material||!g.current.material.uniforms.uTexture.value)return;let ot=g.current.material,xt=ot.uniforms.uProgress.value;if(x){M.current&&(M.current.kill(),M.current=null,it()),s&&xt>.01&&(ot.uniforms.uProgress.value=0,nt());return}if(T&&xt<.99){if(M.current)return;tt(),M.current=qc.to(ot.uniforms.uProgress,{value:1,duration:o,ease:c,onUpdate:nt,onComplete:()=>{nt(),it(),M.current=null}})}},[T,x,s,D,o,c,nt,tt,it]),we(()=>()=>{M.current&&(M.current.kill(),M.current=null),it()},[it]),we(()=>{!I||C||R(!0)},[I,C]),I?ui("div",{ref:u,style:{...a,position:"relative",width:"100%",height:"100%",overflow:"hidden",display:"block",margin:0,padding:0},children:[ui("div",{ref:p,style:{position:"absolute",width:20,height:20,opacity:0,pointerEvents:"none"}}),ui("canvas",{ref:d,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}})]}):ui("div",{style:{position:"relative",width:"100%",height:"100%",minWidth:0,minHeight:0,display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center",color:"#999",fontSize:14,...a},children:"Add an image to see the blob reveal effect"})}var T1={fit:"cover",replay:!0,blobCount:20,startAlign:"bottom"};function Uf(i){return ui(E1,{...T1,...i})}var Q_="data:image/jpeg;base64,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";var A1={color:"#ffffff",glow:4},R1={color:"#ffffff",glow:.8,count:matchMedia("(max-width: 900px)").matches?2500:5e3},C1={color:"#e8a33d"},P1={};jn(Sn(zh,{background:"transparent",lineOptions:A1,dotOptions:R1,cometOptions:C1,repelOptions:P1,style:{width:"100%",height:"100%"}}),document.getElementById("tornado"));var I1={duration:2.2,ease:"easeOut"},Ff=document.getElementById("modal-sobre"),Of=document.getElementById("fluid");Ff&&Of&&(Ff.addEventListener("modal:open",()=>jn(Sn(Uf,{image:Q_,startAlign:"top",transition:I1}),Of)),Ff.addEventListener("close",()=>jn(null,Of)));})();
