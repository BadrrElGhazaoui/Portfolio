import{g as Aa,R as Wt,r as mt,j as v}from"./index-ce6dacc8.js";import{S as Oa,m as dt,a as vt,s as Sa}from"./SectionWrapper-b8b534b7.js";function pt(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),a.push.apply(a,n)}return a}function u(e){for(var t=1;t<arguments.length;t++){var a=arguments[t]!=null?arguments[t]:{};t%2?pt(Object(a),!0).forEach(function(n){S(e,n,a[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):pt(Object(a)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(a,n))})}return e}function Oe(e){"@babel/helpers - typeof";return Oe=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Oe(e)}function Na(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function bt(e,t){for(var a=0;a<t.length;a++){var n=t[a];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}function Pa(e,t,a){return t&&bt(e.prototype,t),a&&bt(e,a),Object.defineProperty(e,"prototype",{writable:!1}),e}function S(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}function Ze(e,t){return Ca(e)||Ta(e,t)||Ut(e,t)||_a()}function ce(e){return Ea(e)||Ia(e)||Ut(e)||ja()}function Ea(e){if(Array.isArray(e))return De(e)}function Ca(e){if(Array.isArray(e))return e}function Ia(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function Ta(e,t){var a=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(a!=null){var n=[],r=!0,i=!1,o,s;try{for(a=a.call(e);!(r=(o=a.next()).done)&&(n.push(o.value),!(t&&n.length===t));r=!0);}catch(l){i=!0,s=l}finally{try{!r&&a.return!=null&&a.return()}finally{if(i)throw s}}return n}}function Ut(e,t){if(e){if(typeof e=="string")return De(e,t);var a=Object.prototype.toString.call(e).slice(8,-1);if(a==="Object"&&e.constructor&&(a=e.constructor.name),a==="Map"||a==="Set")return Array.from(e);if(a==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a))return De(e,t)}}function De(e,t){(t==null||t>e.length)&&(t=e.length);for(var a=0,n=new Array(t);a<t;a++)n[a]=e[a];return n}function ja(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function _a(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var gt=function(){},et={},Ht={},Gt=null,Xt={mark:gt,measure:gt};try{typeof window<"u"&&(et=window),typeof document<"u"&&(Ht=document),typeof MutationObserver<"u"&&(Gt=MutationObserver),typeof performance<"u"&&(Xt=performance)}catch{}var La=et.navigator||{},ht=La.userAgent,yt=ht===void 0?"":ht,$=et,y=Ht,xt=Gt,de=Xt;$.document;var R=!!y.documentElement&&!!y.head&&typeof y.addEventListener=="function"&&typeof y.createElement=="function",Bt=~yt.indexOf("MSIE")||~yt.indexOf("Trident/"),ve,pe,be,ge,he,L="___FONT_AWESOME___",Ye=16,Vt="fa",qt="svg-inline--fa",V="data-fa-i2svg",$e="data-fa-pseudo-element",Ma="data-fa-pseudo-element-pending",tt="data-prefix",at="data-icon",wt="fontawesome-i2svg",za="async",Ra=["HTML","HEAD","STYLE","SCRIPT"],Kt=function(){try{return!0}catch{return!1}}(),h="classic",x="sharp",nt=[h,x];function ue(e){return new Proxy(e,{get:function(a,n){return n in a?a[n]:a[h]}})}var ie=ue((ve={},S(ve,h,{fa:"solid",fas:"solid","fa-solid":"solid",far:"regular","fa-regular":"regular",fal:"light","fa-light":"light",fat:"thin","fa-thin":"thin",fad:"duotone","fa-duotone":"duotone",fab:"brands","fa-brands":"brands",fak:"kit","fa-kit":"kit"}),S(ve,x,{fa:"solid",fass:"solid","fa-solid":"solid",fasr:"regular","fa-regular":"regular",fasl:"light","fa-light":"light"}),ve)),oe=ue((pe={},S(pe,h,{solid:"fas",regular:"far",light:"fal",thin:"fat",duotone:"fad",brands:"fab",kit:"fak"}),S(pe,x,{solid:"fass",regular:"fasr",light:"fasl"}),pe)),se=ue((be={},S(be,h,{fab:"fa-brands",fad:"fa-duotone",fak:"fa-kit",fal:"fa-light",far:"fa-regular",fas:"fa-solid",fat:"fa-thin"}),S(be,x,{fass:"fa-solid",fasr:"fa-regular",fasl:"fa-light"}),be)),Fa=ue((ge={},S(ge,h,{"fa-brands":"fab","fa-duotone":"fad","fa-kit":"fak","fa-light":"fal","fa-regular":"far","fa-solid":"fas","fa-thin":"fat"}),S(ge,x,{"fa-solid":"fass","fa-regular":"fasr","fa-light":"fasl"}),ge)),Da=/fa(s|r|l|t|d|b|k|ss|sr|sl)?[\-\ ]/,Jt="fa-layers-text",Ya=/Font ?Awesome ?([56 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp|Kit)?.*/i,$a=ue((he={},S(he,h,{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"}),S(he,x,{900:"fass",400:"fasr",300:"fasl"}),he)),Qt=[1,2,3,4,5,6,7,8,9,10],Wa=Qt.concat([11,12,13,14,15,16,17,18,19,20]),Ua=["class","data-prefix","data-icon","data-fa-transform","data-fa-mask"],X={GROUP:"duotone-group",SWAP_OPACITY:"swap-opacity",PRIMARY:"primary",SECONDARY:"secondary"},le=new Set;Object.keys(oe[h]).map(le.add.bind(le));Object.keys(oe[x]).map(le.add.bind(le));var Ha=[].concat(nt,ce(le),["2xs","xs","sm","lg","xl","2xl","beat","border","fade","beat-fade","bounce","flip-both","flip-horizontal","flip-vertical","flip","fw","inverse","layers-counter","layers-text","layers","li","pull-left","pull-right","pulse","rotate-180","rotate-270","rotate-90","rotate-by","shake","spin-pulse","spin-reverse","spin","stack-1x","stack-2x","stack","ul",X.GROUP,X.SWAP_OPACITY,X.PRIMARY,X.SECONDARY]).concat(Qt.map(function(e){return"".concat(e,"x")})).concat(Wa.map(function(e){return"w-".concat(e)})),ne=$.FontAwesomeConfig||{};function Ga(e){var t=y.querySelector("script["+e+"]");if(t)return t.getAttribute(e)}function Xa(e){return e===""?!0:e==="false"?!1:e==="true"?!0:e}if(y&&typeof y.querySelector=="function"){var Ba=[["data-family-prefix","familyPrefix"],["data-css-prefix","cssPrefix"],["data-family-default","familyDefault"],["data-style-default","styleDefault"],["data-replacement-class","replacementClass"],["data-auto-replace-svg","autoReplaceSvg"],["data-auto-add-css","autoAddCss"],["data-auto-a11y","autoA11y"],["data-search-pseudo-elements","searchPseudoElements"],["data-observe-mutations","observeMutations"],["data-mutate-approach","mutateApproach"],["data-keep-original-source","keepOriginalSource"],["data-measure-performance","measurePerformance"],["data-show-missing-icons","showMissingIcons"]];Ba.forEach(function(e){var t=Ze(e,2),a=t[0],n=t[1],r=Xa(Ga(a));r!=null&&(ne[n]=r)})}var Zt={styleDefault:"solid",familyDefault:"classic",cssPrefix:Vt,replacementClass:qt,autoReplaceSvg:!0,autoAddCss:!0,autoA11y:!0,searchPseudoElements:!1,observeMutations:!0,mutateApproach:"async",keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};ne.familyPrefix&&(ne.cssPrefix=ne.familyPrefix);var ee=u(u({},Zt),ne);ee.autoReplaceSvg||(ee.observeMutations=!1);var d={};Object.keys(Zt).forEach(function(e){Object.defineProperty(d,e,{enumerable:!0,set:function(a){ee[e]=a,re.forEach(function(n){return n(d)})},get:function(){return ee[e]}})});Object.defineProperty(d,"familyPrefix",{enumerable:!0,set:function(t){ee.cssPrefix=t,re.forEach(function(a){return a(d)})},get:function(){return ee.cssPrefix}});$.FontAwesomeConfig=d;var re=[];function Va(e){return re.push(e),function(){re.splice(re.indexOf(e),1)}}var D=Ye,_={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function qa(e){if(!(!e||!R)){var t=y.createElement("style");t.setAttribute("type","text/css"),t.innerHTML=e;for(var a=y.head.childNodes,n=null,r=a.length-1;r>-1;r--){var i=a[r],o=(i.tagName||"").toUpperCase();["STYLE","LINK"].indexOf(o)>-1&&(n=i)}return y.head.insertBefore(t,n),e}}var Ka="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function fe(){for(var e=12,t="";e-- >0;)t+=Ka[Math.random()*62|0];return t}function te(e){for(var t=[],a=(e||[]).length>>>0;a--;)t[a]=e[a];return t}function rt(e){return e.classList?te(e.classList):(e.getAttribute("class")||"").split(" ").filter(function(t){return t})}function ea(e){return"".concat(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/'/g,"&#39;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Ja(e){return Object.keys(e||{}).reduce(function(t,a){return t+"".concat(a,'="').concat(ea(e[a]),'" ')},"").trim()}function Ee(e){return Object.keys(e||{}).reduce(function(t,a){return t+"".concat(a,": ").concat(e[a].trim(),";")},"")}function it(e){return e.size!==_.size||e.x!==_.x||e.y!==_.y||e.rotate!==_.rotate||e.flipX||e.flipY}function Qa(e){var t=e.transform,a=e.containerWidth,n=e.iconWidth,r={transform:"translate(".concat(a/2," 256)")},i="translate(".concat(t.x*32,", ").concat(t.y*32,") "),o="scale(".concat(t.size/16*(t.flipX?-1:1),", ").concat(t.size/16*(t.flipY?-1:1),") "),s="rotate(".concat(t.rotate," 0 0)"),l={transform:"".concat(i," ").concat(o," ").concat(s)},f={transform:"translate(".concat(n/2*-1," -256)")};return{outer:r,inner:l,path:f}}function Za(e){var t=e.transform,a=e.width,n=a===void 0?Ye:a,r=e.height,i=r===void 0?Ye:r,o=e.startCentered,s=o===void 0?!1:o,l="";return s&&Bt?l+="translate(".concat(t.x/D-n/2,"em, ").concat(t.y/D-i/2,"em) "):s?l+="translate(calc(-50% + ".concat(t.x/D,"em), calc(-50% + ").concat(t.y/D,"em)) "):l+="translate(".concat(t.x/D,"em, ").concat(t.y/D,"em) "),l+="scale(".concat(t.size/D*(t.flipX?-1:1),", ").concat(t.size/D*(t.flipY?-1:1),") "),l+="rotate(".concat(t.rotate,"deg) "),l}var en=`:root, :host {
  --fa-font-solid: normal 900 1em/1 "Font Awesome 6 Solid";
  --fa-font-regular: normal 400 1em/1 "Font Awesome 6 Regular";
  --fa-font-light: normal 300 1em/1 "Font Awesome 6 Light";
  --fa-font-thin: normal 100 1em/1 "Font Awesome 6 Thin";
  --fa-font-duotone: normal 900 1em/1 "Font Awesome 6 Duotone";
  --fa-font-sharp-solid: normal 900 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-regular: normal 400 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-light: normal 300 1em/1 "Font Awesome 6 Sharp";
  --fa-font-brands: normal 400 1em/1 "Font Awesome 6 Brands";
}

svg:not(:root).svg-inline--fa, svg:not(:host).svg-inline--fa {
  overflow: visible;
  box-sizing: content-box;
}

.svg-inline--fa {
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285705em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left {
  margin-right: var(--fa-pull-margin, 0.3em);
  width: auto;
}
.svg-inline--fa.fa-pull-right {
  margin-left: var(--fa-pull-margin, 0.3em);
  width: auto;
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  top: 0.25em;
}
.svg-inline--fa.fa-fw {
  width: var(--fa-fw-width, 1.25em);
}

.fa-layers svg.svg-inline--fa {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: 1em;
}
.fa-layers svg.svg-inline--fa {
  -webkit-transform-origin: center center;
          transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  -webkit-transform: translate(-50%, -50%);
          transform: translate(-50%, -50%);
  -webkit-transform-origin: center center;
          transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  -webkit-transform: scale(var(--fa-counter-scale, 0.25));
          transform: scale(var(--fa-counter-scale, 0.25));
  -webkit-transform-origin: top right;
          transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  -webkit-transform: scale(var(--fa-layers-scale, 0.25));
          transform: scale(var(--fa-layers-scale, 0.25));
  -webkit-transform-origin: bottom right;
          transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  -webkit-transform: scale(var(--fa-layers-scale, 0.25));
          transform: scale(var(--fa-layers-scale, 0.25));
  -webkit-transform-origin: bottom left;
          transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  -webkit-transform: scale(var(--fa-layers-scale, 0.25));
          transform: scale(var(--fa-layers-scale, 0.25));
  -webkit-transform-origin: top right;
          transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  -webkit-transform: scale(var(--fa-layers-scale, 0.25));
          transform: scale(var(--fa-layers-scale, 0.25));
  -webkit-transform-origin: top left;
          transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: 0.625em;
  line-height: 0.1em;
  vertical-align: 0.225em;
}

.fa-xs {
  font-size: 0.75em;
  line-height: 0.0833333337em;
  vertical-align: 0.125em;
}

.fa-sm {
  font-size: 0.875em;
  line-height: 0.0714285718em;
  vertical-align: 0.0535714295em;
}

.fa-lg {
  font-size: 1.25em;
  line-height: 0.05em;
  vertical-align: -0.075em;
}

.fa-xl {
  font-size: 1.5em;
  line-height: 0.0416666682em;
  vertical-align: -0.125em;
}

.fa-2xl {
  font-size: 2em;
  line-height: 0.03125em;
  vertical-align: -0.1875em;
}

.fa-fw {
  text-align: center;
  width: 1.25em;
}

.fa-ul {
  list-style-type: none;
  margin-left: var(--fa-li-margin, 2.5em);
  padding-left: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  left: calc(var(--fa-li-width, 2em) * -1);
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.08em);
  padding: var(--fa-border-padding, 0.2em 0.25em 0.15em);
}

.fa-pull-left {
  float: left;
  margin-right: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right {
  float: right;
  margin-left: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  -webkit-animation-name: fa-beat;
          animation-name: fa-beat;
  -webkit-animation-delay: var(--fa-animation-delay, 0s);
          animation-delay: var(--fa-animation-delay, 0s);
  -webkit-animation-direction: var(--fa-animation-direction, normal);
          animation-direction: var(--fa-animation-direction, normal);
  -webkit-animation-duration: var(--fa-animation-duration, 1s);
          animation-duration: var(--fa-animation-duration, 1s);
  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);
          animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  -webkit-animation-timing-function: var(--fa-animation-timing, ease-in-out);
          animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  -webkit-animation-name: fa-bounce;
          animation-name: fa-bounce;
  -webkit-animation-delay: var(--fa-animation-delay, 0s);
          animation-delay: var(--fa-animation-delay, 0s);
  -webkit-animation-direction: var(--fa-animation-direction, normal);
          animation-direction: var(--fa-animation-direction, normal);
  -webkit-animation-duration: var(--fa-animation-duration, 1s);
          animation-duration: var(--fa-animation-duration, 1s);
  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);
          animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  -webkit-animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
          animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  -webkit-animation-name: fa-fade;
          animation-name: fa-fade;
  -webkit-animation-delay: var(--fa-animation-delay, 0s);
          animation-delay: var(--fa-animation-delay, 0s);
  -webkit-animation-direction: var(--fa-animation-direction, normal);
          animation-direction: var(--fa-animation-direction, normal);
  -webkit-animation-duration: var(--fa-animation-duration, 1s);
          animation-duration: var(--fa-animation-duration, 1s);
  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);
          animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  -webkit-animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
          animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-beat-fade {
  -webkit-animation-name: fa-beat-fade;
          animation-name: fa-beat-fade;
  -webkit-animation-delay: var(--fa-animation-delay, 0s);
          animation-delay: var(--fa-animation-delay, 0s);
  -webkit-animation-direction: var(--fa-animation-direction, normal);
          animation-direction: var(--fa-animation-direction, normal);
  -webkit-animation-duration: var(--fa-animation-duration, 1s);
          animation-duration: var(--fa-animation-duration, 1s);
  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);
          animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  -webkit-animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
          animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-flip {
  -webkit-animation-name: fa-flip;
          animation-name: fa-flip;
  -webkit-animation-delay: var(--fa-animation-delay, 0s);
          animation-delay: var(--fa-animation-delay, 0s);
  -webkit-animation-direction: var(--fa-animation-direction, normal);
          animation-direction: var(--fa-animation-direction, normal);
  -webkit-animation-duration: var(--fa-animation-duration, 1s);
          animation-duration: var(--fa-animation-duration, 1s);
  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);
          animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  -webkit-animation-timing-function: var(--fa-animation-timing, ease-in-out);
          animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  -webkit-animation-name: fa-shake;
          animation-name: fa-shake;
  -webkit-animation-delay: var(--fa-animation-delay, 0s);
          animation-delay: var(--fa-animation-delay, 0s);
  -webkit-animation-direction: var(--fa-animation-direction, normal);
          animation-direction: var(--fa-animation-direction, normal);
  -webkit-animation-duration: var(--fa-animation-duration, 1s);
          animation-duration: var(--fa-animation-duration, 1s);
  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);
          animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  -webkit-animation-timing-function: var(--fa-animation-timing, linear);
          animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin {
  -webkit-animation-name: fa-spin;
          animation-name: fa-spin;
  -webkit-animation-delay: var(--fa-animation-delay, 0s);
          animation-delay: var(--fa-animation-delay, 0s);
  -webkit-animation-direction: var(--fa-animation-direction, normal);
          animation-direction: var(--fa-animation-direction, normal);
  -webkit-animation-duration: var(--fa-animation-duration, 2s);
          animation-duration: var(--fa-animation-duration, 2s);
  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);
          animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  -webkit-animation-timing-function: var(--fa-animation-timing, linear);
          animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  -webkit-animation-name: fa-spin;
          animation-name: fa-spin;
  -webkit-animation-direction: var(--fa-animation-direction, normal);
          animation-direction: var(--fa-animation-direction, normal);
  -webkit-animation-duration: var(--fa-animation-duration, 1s);
          animation-duration: var(--fa-animation-duration, 1s);
  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);
          animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  -webkit-animation-timing-function: var(--fa-animation-timing, steps(8));
          animation-timing-function: var(--fa-animation-timing, steps(8));
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
.fa-bounce,
.fa-fade,
.fa-beat-fade,
.fa-flip,
.fa-pulse,
.fa-shake,
.fa-spin,
.fa-spin-pulse {
    -webkit-animation-delay: -1ms;
            animation-delay: -1ms;
    -webkit-animation-duration: 1ms;
            animation-duration: 1ms;
    -webkit-animation-iteration-count: 1;
            animation-iteration-count: 1;
    -webkit-transition-delay: 0s;
            transition-delay: 0s;
    -webkit-transition-duration: 0s;
            transition-duration: 0s;
  }
}
@-webkit-keyframes fa-beat {
  0%, 90% {
    -webkit-transform: scale(1);
            transform: scale(1);
  }
  45% {
    -webkit-transform: scale(var(--fa-beat-scale, 1.25));
            transform: scale(var(--fa-beat-scale, 1.25));
  }
}
@keyframes fa-beat {
  0%, 90% {
    -webkit-transform: scale(1);
            transform: scale(1);
  }
  45% {
    -webkit-transform: scale(var(--fa-beat-scale, 1.25));
            transform: scale(var(--fa-beat-scale, 1.25));
  }
}
@-webkit-keyframes fa-bounce {
  0% {
    -webkit-transform: scale(1, 1) translateY(0);
            transform: scale(1, 1) translateY(0);
  }
  10% {
    -webkit-transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);
            transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);
  }
  30% {
    -webkit-transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));
            transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));
  }
  50% {
    -webkit-transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);
            transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);
  }
  57% {
    -webkit-transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));
            transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));
  }
  64% {
    -webkit-transform: scale(1, 1) translateY(0);
            transform: scale(1, 1) translateY(0);
  }
  100% {
    -webkit-transform: scale(1, 1) translateY(0);
            transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-bounce {
  0% {
    -webkit-transform: scale(1, 1) translateY(0);
            transform: scale(1, 1) translateY(0);
  }
  10% {
    -webkit-transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);
            transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);
  }
  30% {
    -webkit-transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));
            transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));
  }
  50% {
    -webkit-transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);
            transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);
  }
  57% {
    -webkit-transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));
            transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));
  }
  64% {
    -webkit-transform: scale(1, 1) translateY(0);
            transform: scale(1, 1) translateY(0);
  }
  100% {
    -webkit-transform: scale(1, 1) translateY(0);
            transform: scale(1, 1) translateY(0);
  }
}
@-webkit-keyframes fa-fade {
  50% {
    opacity: var(--fa-fade-opacity, 0.4);
  }
}
@keyframes fa-fade {
  50% {
    opacity: var(--fa-fade-opacity, 0.4);
  }
}
@-webkit-keyframes fa-beat-fade {
  0%, 100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    -webkit-transform: scale(1);
            transform: scale(1);
  }
  50% {
    opacity: 1;
    -webkit-transform: scale(var(--fa-beat-fade-scale, 1.125));
            transform: scale(var(--fa-beat-fade-scale, 1.125));
  }
}
@keyframes fa-beat-fade {
  0%, 100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    -webkit-transform: scale(1);
            transform: scale(1);
  }
  50% {
    opacity: 1;
    -webkit-transform: scale(var(--fa-beat-fade-scale, 1.125));
            transform: scale(var(--fa-beat-fade-scale, 1.125));
  }
}
@-webkit-keyframes fa-flip {
  50% {
    -webkit-transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));
            transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));
  }
}
@keyframes fa-flip {
  50% {
    -webkit-transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));
            transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));
  }
}
@-webkit-keyframes fa-shake {
  0% {
    -webkit-transform: rotate(-15deg);
            transform: rotate(-15deg);
  }
  4% {
    -webkit-transform: rotate(15deg);
            transform: rotate(15deg);
  }
  8%, 24% {
    -webkit-transform: rotate(-18deg);
            transform: rotate(-18deg);
  }
  12%, 28% {
    -webkit-transform: rotate(18deg);
            transform: rotate(18deg);
  }
  16% {
    -webkit-transform: rotate(-22deg);
            transform: rotate(-22deg);
  }
  20% {
    -webkit-transform: rotate(22deg);
            transform: rotate(22deg);
  }
  32% {
    -webkit-transform: rotate(-12deg);
            transform: rotate(-12deg);
  }
  36% {
    -webkit-transform: rotate(12deg);
            transform: rotate(12deg);
  }
  40%, 100% {
    -webkit-transform: rotate(0deg);
            transform: rotate(0deg);
  }
}
@keyframes fa-shake {
  0% {
    -webkit-transform: rotate(-15deg);
            transform: rotate(-15deg);
  }
  4% {
    -webkit-transform: rotate(15deg);
            transform: rotate(15deg);
  }
  8%, 24% {
    -webkit-transform: rotate(-18deg);
            transform: rotate(-18deg);
  }
  12%, 28% {
    -webkit-transform: rotate(18deg);
            transform: rotate(18deg);
  }
  16% {
    -webkit-transform: rotate(-22deg);
            transform: rotate(-22deg);
  }
  20% {
    -webkit-transform: rotate(22deg);
            transform: rotate(22deg);
  }
  32% {
    -webkit-transform: rotate(-12deg);
            transform: rotate(-12deg);
  }
  36% {
    -webkit-transform: rotate(12deg);
            transform: rotate(12deg);
  }
  40%, 100% {
    -webkit-transform: rotate(0deg);
            transform: rotate(0deg);
  }
}
@-webkit-keyframes fa-spin {
  0% {
    -webkit-transform: rotate(0deg);
            transform: rotate(0deg);
  }
  100% {
    -webkit-transform: rotate(360deg);
            transform: rotate(360deg);
  }
}
@keyframes fa-spin {
  0% {
    -webkit-transform: rotate(0deg);
            transform: rotate(0deg);
  }
  100% {
    -webkit-transform: rotate(360deg);
            transform: rotate(360deg);
  }
}
.fa-rotate-90 {
  -webkit-transform: rotate(90deg);
          transform: rotate(90deg);
}

.fa-rotate-180 {
  -webkit-transform: rotate(180deg);
          transform: rotate(180deg);
}

.fa-rotate-270 {
  -webkit-transform: rotate(270deg);
          transform: rotate(270deg);
}

.fa-flip-horizontal {
  -webkit-transform: scale(-1, 1);
          transform: scale(-1, 1);
}

.fa-flip-vertical {
  -webkit-transform: scale(1, -1);
          transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  -webkit-transform: scale(-1, -1);
          transform: scale(-1, -1);
}

.fa-rotate-by {
  -webkit-transform: rotate(var(--fa-rotate-angle, none));
          transform: rotate(var(--fa-rotate-angle, none));
}

.fa-stack {
  display: inline-block;
  vertical-align: middle;
  height: 2em;
  position: relative;
  width: 2.5em;
}

.fa-stack-1x,
.fa-stack-2x {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  z-index: var(--fa-stack-z-index, auto);
}

.svg-inline--fa.fa-stack-1x {
  height: 1em;
  width: 1.25em;
}
.svg-inline--fa.fa-stack-2x {
  height: 2em;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.sr-only,
.fa-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.sr-only-focusable:not(:focus),
.fa-sr-only-focusable:not(:focus) {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}

.fad.fa-inverse,
.fa-duotone.fa-inverse {
  color: var(--fa-inverse, #fff);
}`;function ta(){var e=Vt,t=qt,a=d.cssPrefix,n=d.replacementClass,r=en;if(a!==e||n!==t){var i=new RegExp("\\.".concat(e,"\\-"),"g"),o=new RegExp("\\--".concat(e,"\\-"),"g"),s=new RegExp("\\.".concat(t),"g");r=r.replace(i,".".concat(a,"-")).replace(o,"--".concat(a,"-")).replace(s,".".concat(n))}return r}var kt=!1;function _e(){d.autoAddCss&&!kt&&(qa(ta()),kt=!0)}var tn={mixout:function(){return{dom:{css:ta,insertCss:_e}}},hooks:function(){return{beforeDOMElementCreation:function(){_e()},beforeI2svg:function(){_e()}}}},M=$||{};M[L]||(M[L]={});M[L].styles||(M[L].styles={});M[L].hooks||(M[L].hooks={});M[L].shims||(M[L].shims=[]);var j=M[L],aa=[],an=function e(){y.removeEventListener("DOMContentLoaded",e),Se=1,aa.map(function(t){return t()})},Se=!1;R&&(Se=(y.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(y.readyState),Se||y.addEventListener("DOMContentLoaded",an));function nn(e){R&&(Se?setTimeout(e,0):aa.push(e))}function me(e){var t=e.tag,a=e.attributes,n=a===void 0?{}:a,r=e.children,i=r===void 0?[]:r;return typeof e=="string"?ea(e):"<".concat(t," ").concat(Ja(n),">").concat(i.map(me).join(""),"</").concat(t,">")}function At(e,t,a){if(e&&e[t]&&e[t][a])return{prefix:t,iconName:a,icon:e[t][a]}}var rn=function(t,a){return function(n,r,i,o){return t.call(a,n,r,i,o)}},Le=function(t,a,n,r){var i=Object.keys(t),o=i.length,s=r!==void 0?rn(a,r):a,l,f,c;for(n===void 0?(l=1,c=t[i[0]]):(l=0,c=n);l<o;l++)f=i[l],c=s(c,t[f],f,t);return c};function on(e){for(var t=[],a=0,n=e.length;a<n;){var r=e.charCodeAt(a++);if(r>=55296&&r<=56319&&a<n){var i=e.charCodeAt(a++);(i&64512)==56320?t.push(((r&1023)<<10)+(i&1023)+65536):(t.push(r),a--)}else t.push(r)}return t}function We(e){var t=on(e);return t.length===1?t[0].toString(16):null}function sn(e,t){var a=e.length,n=e.charCodeAt(t),r;return n>=55296&&n<=56319&&a>t+1&&(r=e.charCodeAt(t+1),r>=56320&&r<=57343)?(n-55296)*1024+r-56320+65536:n}function Ot(e){return Object.keys(e).reduce(function(t,a){var n=e[a],r=!!n.icon;return r?t[n.iconName]=n.icon:t[a]=n,t},{})}function Ue(e,t){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},n=a.skipHooks,r=n===void 0?!1:n,i=Ot(t);typeof j.hooks.addPack=="function"&&!r?j.hooks.addPack(e,Ot(t)):j.styles[e]=u(u({},j.styles[e]||{}),i),e==="fas"&&Ue("fa",t)}var ye,xe,we,K=j.styles,ln=j.shims,fn=(ye={},S(ye,h,Object.values(se[h])),S(ye,x,Object.values(se[x])),ye),ot=null,na={},ra={},ia={},oa={},sa={},cn=(xe={},S(xe,h,Object.keys(ie[h])),S(xe,x,Object.keys(ie[x])),xe);function un(e){return~Ha.indexOf(e)}function mn(e,t){var a=t.split("-"),n=a[0],r=a.slice(1).join("-");return n===e&&r!==""&&!un(r)?r:null}var la=function(){var t=function(i){return Le(K,function(o,s,l){return o[l]=Le(s,i,{}),o},{})};na=t(function(r,i,o){if(i[3]&&(r[i[3]]=o),i[2]){var s=i[2].filter(function(l){return typeof l=="number"});s.forEach(function(l){r[l.toString(16)]=o})}return r}),ra=t(function(r,i,o){if(r[o]=o,i[2]){var s=i[2].filter(function(l){return typeof l=="string"});s.forEach(function(l){r[l]=o})}return r}),sa=t(function(r,i,o){var s=i[2];return r[o]=o,s.forEach(function(l){r[l]=o}),r});var a="far"in K||d.autoFetchSvg,n=Le(ln,function(r,i){var o=i[0],s=i[1],l=i[2];return s==="far"&&!a&&(s="fas"),typeof o=="string"&&(r.names[o]={prefix:s,iconName:l}),typeof o=="number"&&(r.unicodes[o.toString(16)]={prefix:s,iconName:l}),r},{names:{},unicodes:{}});ia=n.names,oa=n.unicodes,ot=Ce(d.styleDefault,{family:d.familyDefault})};Va(function(e){ot=Ce(e.styleDefault,{family:d.familyDefault})});la();function st(e,t){return(na[e]||{})[t]}function dn(e,t){return(ra[e]||{})[t]}function B(e,t){return(sa[e]||{})[t]}function fa(e){return ia[e]||{prefix:null,iconName:null}}function vn(e){var t=oa[e],a=st("fas",e);return t||(a?{prefix:"fas",iconName:a}:null)||{prefix:null,iconName:null}}function W(){return ot}var lt=function(){return{prefix:null,iconName:null,rest:[]}};function Ce(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=t.family,n=a===void 0?h:a,r=ie[n][e],i=oe[n][e]||oe[n][r],o=e in j.styles?e:null;return i||o||null}var St=(we={},S(we,h,Object.keys(se[h])),S(we,x,Object.keys(se[x])),we);function Ie(e){var t,a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=a.skipLookups,r=n===void 0?!1:n,i=(t={},S(t,h,"".concat(d.cssPrefix,"-").concat(h)),S(t,x,"".concat(d.cssPrefix,"-").concat(x)),t),o=null,s=h;(e.includes(i[h])||e.some(function(f){return St[h].includes(f)}))&&(s=h),(e.includes(i[x])||e.some(function(f){return St[x].includes(f)}))&&(s=x);var l=e.reduce(function(f,c){var m=mn(d.cssPrefix,c);if(K[c]?(c=fn[s].includes(c)?Fa[s][c]:c,o=c,f.prefix=c):cn[s].indexOf(c)>-1?(o=c,f.prefix=Ce(c,{family:s})):m?f.iconName=m:c!==d.replacementClass&&c!==i[h]&&c!==i[x]&&f.rest.push(c),!r&&f.prefix&&f.iconName){var p=o==="fa"?fa(f.iconName):{},g=B(f.prefix,f.iconName);p.prefix&&(o=null),f.iconName=p.iconName||g||f.iconName,f.prefix=p.prefix||f.prefix,f.prefix==="far"&&!K.far&&K.fas&&!d.autoFetchSvg&&(f.prefix="fas")}return f},lt());return(e.includes("fa-brands")||e.includes("fab"))&&(l.prefix="fab"),(e.includes("fa-duotone")||e.includes("fad"))&&(l.prefix="fad"),!l.prefix&&s===x&&(K.fass||d.autoFetchSvg)&&(l.prefix="fass",l.iconName=B(l.prefix,l.iconName)||l.iconName),(l.prefix==="fa"||o==="fa")&&(l.prefix=W()||"fas"),l}var pn=function(){function e(){Na(this,e),this.definitions={}}return Pa(e,[{key:"add",value:function(){for(var a=this,n=arguments.length,r=new Array(n),i=0;i<n;i++)r[i]=arguments[i];var o=r.reduce(this._pullDefinitions,{});Object.keys(o).forEach(function(s){a.definitions[s]=u(u({},a.definitions[s]||{}),o[s]),Ue(s,o[s]);var l=se[h][s];l&&Ue(l,o[s]),la()})}},{key:"reset",value:function(){this.definitions={}}},{key:"_pullDefinitions",value:function(a,n){var r=n.prefix&&n.iconName&&n.icon?{0:n}:n;return Object.keys(r).map(function(i){var o=r[i],s=o.prefix,l=o.iconName,f=o.icon,c=f[2];a[s]||(a[s]={}),c.length>0&&c.forEach(function(m){typeof m=="string"&&(a[s][m]=f)}),a[s][l]=f}),a}}]),e}(),Nt=[],J={},Z={},bn=Object.keys(Z);function gn(e,t){var a=t.mixoutsTo;return Nt=e,J={},Object.keys(Z).forEach(function(n){bn.indexOf(n)===-1&&delete Z[n]}),Nt.forEach(function(n){var r=n.mixout?n.mixout():{};if(Object.keys(r).forEach(function(o){typeof r[o]=="function"&&(a[o]=r[o]),Oe(r[o])==="object"&&Object.keys(r[o]).forEach(function(s){a[o]||(a[o]={}),a[o][s]=r[o][s]})}),n.hooks){var i=n.hooks();Object.keys(i).forEach(function(o){J[o]||(J[o]=[]),J[o].push(i[o])})}n.provides&&n.provides(Z)}),a}function He(e,t){for(var a=arguments.length,n=new Array(a>2?a-2:0),r=2;r<a;r++)n[r-2]=arguments[r];var i=J[e]||[];return i.forEach(function(o){t=o.apply(null,[t].concat(n))}),t}function q(e){for(var t=arguments.length,a=new Array(t>1?t-1:0),n=1;n<t;n++)a[n-1]=arguments[n];var r=J[e]||[];r.forEach(function(i){i.apply(null,a)})}function z(){var e=arguments[0],t=Array.prototype.slice.call(arguments,1);return Z[e]?Z[e].apply(null,t):void 0}function Ge(e){e.prefix==="fa"&&(e.prefix="fas");var t=e.iconName,a=e.prefix||W();if(t)return t=B(a,t)||t,At(ca.definitions,a,t)||At(j.styles,a,t)}var ca=new pn,hn=function(){d.autoReplaceSvg=!1,d.observeMutations=!1,q("noAuto")},yn={i2svg:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return R?(q("beforeI2svg",t),z("pseudoElements2svg",t),z("i2svg",t)):Promise.reject("Operation requires a DOM of some kind.")},watch:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},a=t.autoReplaceSvgRoot;d.autoReplaceSvg===!1&&(d.autoReplaceSvg=!0),d.observeMutations=!0,nn(function(){wn({autoReplaceSvgRoot:a}),q("watch",t)})}},xn={icon:function(t){if(t===null)return null;if(Oe(t)==="object"&&t.prefix&&t.iconName)return{prefix:t.prefix,iconName:B(t.prefix,t.iconName)||t.iconName};if(Array.isArray(t)&&t.length===2){var a=t[1].indexOf("fa-")===0?t[1].slice(3):t[1],n=Ce(t[0]);return{prefix:n,iconName:B(n,a)||a}}if(typeof t=="string"&&(t.indexOf("".concat(d.cssPrefix,"-"))>-1||t.match(Da))){var r=Ie(t.split(" "),{skipLookups:!0});return{prefix:r.prefix||W(),iconName:B(r.prefix,r.iconName)||r.iconName}}if(typeof t=="string"){var i=W();return{prefix:i,iconName:B(i,t)||t}}}},I={noAuto:hn,config:d,dom:yn,parse:xn,library:ca,findIconDefinition:Ge,toHtml:me},wn=function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},a=t.autoReplaceSvgRoot,n=a===void 0?y:a;(Object.keys(j.styles).length>0||d.autoFetchSvg)&&R&&d.autoReplaceSvg&&I.dom.i2svg({node:n})};function Te(e,t){return Object.defineProperty(e,"abstract",{get:t}),Object.defineProperty(e,"html",{get:function(){return e.abstract.map(function(n){return me(n)})}}),Object.defineProperty(e,"node",{get:function(){if(R){var n=y.createElement("div");return n.innerHTML=e.html,n.children}}}),e}function kn(e){var t=e.children,a=e.main,n=e.mask,r=e.attributes,i=e.styles,o=e.transform;if(it(o)&&a.found&&!n.found){var s=a.width,l=a.height,f={x:s/l/2,y:.5};r.style=Ee(u(u({},i),{},{"transform-origin":"".concat(f.x+o.x/16,"em ").concat(f.y+o.y/16,"em")}))}return[{tag:"svg",attributes:r,children:t}]}function An(e){var t=e.prefix,a=e.iconName,n=e.children,r=e.attributes,i=e.symbol,o=i===!0?"".concat(t,"-").concat(d.cssPrefix,"-").concat(a):i;return[{tag:"svg",attributes:{style:"display: none;"},children:[{tag:"symbol",attributes:u(u({},r),{},{id:o}),children:n}]}]}function ft(e){var t=e.icons,a=t.main,n=t.mask,r=e.prefix,i=e.iconName,o=e.transform,s=e.symbol,l=e.title,f=e.maskId,c=e.titleId,m=e.extra,p=e.watchable,g=p===void 0?!1:p,A=n.found?n:a,P=A.width,w=A.height,E=r==="fak",k=[d.replacementClass,i?"".concat(d.cssPrefix,"-").concat(i):""].filter(function(F){return m.classes.indexOf(F)===-1}).filter(function(F){return F!==""||!!F}).concat(m.classes).join(" "),O={children:[],attributes:u(u({},m.attributes),{},{"data-prefix":r,"data-icon":i,class:k,role:m.attributes.role||"img",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 ".concat(P," ").concat(w)})},C=E&&!~m.classes.indexOf("fa-fw")?{width:"".concat(P/w*16*.0625,"em")}:{};g&&(O.attributes[V]=""),l&&(O.children.push({tag:"title",attributes:{id:O.attributes["aria-labelledby"]||"title-".concat(c||fe())},children:[l]}),delete O.attributes.title);var N=u(u({},O),{},{prefix:r,iconName:i,main:a,mask:n,maskId:f,transform:o,symbol:s,styles:u(u({},C),m.styles)}),H=n.found&&a.found?z("generateAbstractMask",N)||{children:[],attributes:{}}:z("generateAbstractIcon",N)||{children:[],attributes:{}},G=H.children,je=H.attributes;return N.children=G,N.attributes=je,s?An(N):kn(N)}function Pt(e){var t=e.content,a=e.width,n=e.height,r=e.transform,i=e.title,o=e.extra,s=e.watchable,l=s===void 0?!1:s,f=u(u(u({},o.attributes),i?{title:i}:{}),{},{class:o.classes.join(" ")});l&&(f[V]="");var c=u({},o.styles);it(r)&&(c.transform=Za({transform:r,startCentered:!0,width:a,height:n}),c["-webkit-transform"]=c.transform);var m=Ee(c);m.length>0&&(f.style=m);var p=[];return p.push({tag:"span",attributes:f,children:[t]}),i&&p.push({tag:"span",attributes:{class:"sr-only"},children:[i]}),p}function On(e){var t=e.content,a=e.title,n=e.extra,r=u(u(u({},n.attributes),a?{title:a}:{}),{},{class:n.classes.join(" ")}),i=Ee(n.styles);i.length>0&&(r.style=i);var o=[];return o.push({tag:"span",attributes:r,children:[t]}),a&&o.push({tag:"span",attributes:{class:"sr-only"},children:[a]}),o}var Me=j.styles;function Xe(e){var t=e[0],a=e[1],n=e.slice(4),r=Ze(n,1),i=r[0],o=null;return Array.isArray(i)?o={tag:"g",attributes:{class:"".concat(d.cssPrefix,"-").concat(X.GROUP)},children:[{tag:"path",attributes:{class:"".concat(d.cssPrefix,"-").concat(X.SECONDARY),fill:"currentColor",d:i[0]}},{tag:"path",attributes:{class:"".concat(d.cssPrefix,"-").concat(X.PRIMARY),fill:"currentColor",d:i[1]}}]}:o={tag:"path",attributes:{fill:"currentColor",d:i}},{found:!0,width:t,height:a,icon:o}}var Sn={found:!1,width:512,height:512};function Nn(e,t){!Kt&&!d.showMissingIcons&&e&&console.error('Icon with name "'.concat(e,'" and prefix "').concat(t,'" is missing.'))}function Be(e,t){var a=t;return t==="fa"&&d.styleDefault!==null&&(t=W()),new Promise(function(n,r){if(z("missingIconAbstract"),a==="fa"){var i=fa(e)||{};e=i.iconName||e,t=i.prefix||t}if(e&&t&&Me[t]&&Me[t][e]){var o=Me[t][e];return n(Xe(o))}Nn(e,t),n(u(u({},Sn),{},{icon:d.showMissingIcons&&e?z("missingIconAbstract")||{}:{}}))})}var Et=function(){},Ve=d.measurePerformance&&de&&de.mark&&de.measure?de:{mark:Et,measure:Et},ae='FA "6.4.2"',Pn=function(t){return Ve.mark("".concat(ae," ").concat(t," begins")),function(){return ua(t)}},ua=function(t){Ve.mark("".concat(ae," ").concat(t," ends")),Ve.measure("".concat(ae," ").concat(t),"".concat(ae," ").concat(t," begins"),"".concat(ae," ").concat(t," ends"))},ct={begin:Pn,end:ua},ke=function(){};function Ct(e){var t=e.getAttribute?e.getAttribute(V):null;return typeof t=="string"}function En(e){var t=e.getAttribute?e.getAttribute(tt):null,a=e.getAttribute?e.getAttribute(at):null;return t&&a}function Cn(e){return e&&e.classList&&e.classList.contains&&e.classList.contains(d.replacementClass)}function In(){if(d.autoReplaceSvg===!0)return Ae.replace;var e=Ae[d.autoReplaceSvg];return e||Ae.replace}function Tn(e){return y.createElementNS("http://www.w3.org/2000/svg",e)}function jn(e){return y.createElement(e)}function ma(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=t.ceFn,n=a===void 0?e.tag==="svg"?Tn:jn:a;if(typeof e=="string")return y.createTextNode(e);var r=n(e.tag);Object.keys(e.attributes||[]).forEach(function(o){r.setAttribute(o,e.attributes[o])});var i=e.children||[];return i.forEach(function(o){r.appendChild(ma(o,{ceFn:n}))}),r}function _n(e){var t=" ".concat(e.outerHTML," ");return t="".concat(t,"Font Awesome fontawesome.com "),t}var Ae={replace:function(t){var a=t[0];if(a.parentNode)if(t[1].forEach(function(r){a.parentNode.insertBefore(ma(r),a)}),a.getAttribute(V)===null&&d.keepOriginalSource){var n=y.createComment(_n(a));a.parentNode.replaceChild(n,a)}else a.remove()},nest:function(t){var a=t[0],n=t[1];if(~rt(a).indexOf(d.replacementClass))return Ae.replace(t);var r=new RegExp("".concat(d.cssPrefix,"-.*"));if(delete n[0].attributes.id,n[0].attributes.class){var i=n[0].attributes.class.split(" ").reduce(function(s,l){return l===d.replacementClass||l.match(r)?s.toSvg.push(l):s.toNode.push(l),s},{toNode:[],toSvg:[]});n[0].attributes.class=i.toSvg.join(" "),i.toNode.length===0?a.removeAttribute("class"):a.setAttribute("class",i.toNode.join(" "))}var o=n.map(function(s){return me(s)}).join(`
`);a.setAttribute(V,""),a.innerHTML=o}};function It(e){e()}function da(e,t){var a=typeof t=="function"?t:ke;if(e.length===0)a();else{var n=It;d.mutateApproach===za&&(n=$.requestAnimationFrame||It),n(function(){var r=In(),i=ct.begin("mutate");e.map(r),i(),a()})}}var ut=!1;function va(){ut=!0}function qe(){ut=!1}var Ne=null;function Tt(e){if(xt&&d.observeMutations){var t=e.treeCallback,a=t===void 0?ke:t,n=e.nodeCallback,r=n===void 0?ke:n,i=e.pseudoElementsCallback,o=i===void 0?ke:i,s=e.observeMutationsRoot,l=s===void 0?y:s;Ne=new xt(function(f){if(!ut){var c=W();te(f).forEach(function(m){if(m.type==="childList"&&m.addedNodes.length>0&&!Ct(m.addedNodes[0])&&(d.searchPseudoElements&&o(m.target),a(m.target)),m.type==="attributes"&&m.target.parentNode&&d.searchPseudoElements&&o(m.target.parentNode),m.type==="attributes"&&Ct(m.target)&&~Ua.indexOf(m.attributeName))if(m.attributeName==="class"&&En(m.target)){var p=Ie(rt(m.target)),g=p.prefix,A=p.iconName;m.target.setAttribute(tt,g||c),A&&m.target.setAttribute(at,A)}else Cn(m.target)&&r(m.target)})}}),R&&Ne.observe(l,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}}function Ln(){Ne&&Ne.disconnect()}function Mn(e){var t=e.getAttribute("style"),a=[];return t&&(a=t.split(";").reduce(function(n,r){var i=r.split(":"),o=i[0],s=i.slice(1);return o&&s.length>0&&(n[o]=s.join(":").trim()),n},{})),a}function zn(e){var t=e.getAttribute("data-prefix"),a=e.getAttribute("data-icon"),n=e.innerText!==void 0?e.innerText.trim():"",r=Ie(rt(e));return r.prefix||(r.prefix=W()),t&&a&&(r.prefix=t,r.iconName=a),r.iconName&&r.prefix||(r.prefix&&n.length>0&&(r.iconName=dn(r.prefix,e.innerText)||st(r.prefix,We(e.innerText))),!r.iconName&&d.autoFetchSvg&&e.firstChild&&e.firstChild.nodeType===Node.TEXT_NODE&&(r.iconName=e.firstChild.data)),r}function Rn(e){var t=te(e.attributes).reduce(function(r,i){return r.name!=="class"&&r.name!=="style"&&(r[i.name]=i.value),r},{}),a=e.getAttribute("title"),n=e.getAttribute("data-fa-title-id");return d.autoA11y&&(a?t["aria-labelledby"]="".concat(d.replacementClass,"-title-").concat(n||fe()):(t["aria-hidden"]="true",t.focusable="false")),t}function Fn(){return{iconName:null,title:null,titleId:null,prefix:null,transform:_,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function jt(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0},a=zn(e),n=a.iconName,r=a.prefix,i=a.rest,o=Rn(e),s=He("parseNodeAttributes",{},e),l=t.styleParser?Mn(e):[];return u({iconName:n,title:e.getAttribute("title"),titleId:e.getAttribute("data-fa-title-id"),prefix:r,transform:_,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:i,styles:l,attributes:o}},s)}var Dn=j.styles;function pa(e){var t=d.autoReplaceSvg==="nest"?jt(e,{styleParser:!1}):jt(e);return~t.extra.classes.indexOf(Jt)?z("generateLayersText",e,t):z("generateSvgReplacementMutation",e,t)}var U=new Set;nt.map(function(e){U.add("fa-".concat(e))});Object.keys(ie[h]).map(U.add.bind(U));Object.keys(ie[x]).map(U.add.bind(U));U=ce(U);function _t(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!R)return Promise.resolve();var a=y.documentElement.classList,n=function(m){return a.add("".concat(wt,"-").concat(m))},r=function(m){return a.remove("".concat(wt,"-").concat(m))},i=d.autoFetchSvg?U:nt.map(function(c){return"fa-".concat(c)}).concat(Object.keys(Dn));i.includes("fa")||i.push("fa");var o=[".".concat(Jt,":not([").concat(V,"])")].concat(i.map(function(c){return".".concat(c,":not([").concat(V,"])")})).join(", ");if(o.length===0)return Promise.resolve();var s=[];try{s=te(e.querySelectorAll(o))}catch{}if(s.length>0)n("pending"),r("complete");else return Promise.resolve();var l=ct.begin("onTree"),f=s.reduce(function(c,m){try{var p=pa(m);p&&c.push(p)}catch(g){Kt||g.name==="MissingIcon"&&console.error(g)}return c},[]);return new Promise(function(c,m){Promise.all(f).then(function(p){da(p,function(){n("active"),n("complete"),r("pending"),typeof t=="function"&&t(),l(),c()})}).catch(function(p){l(),m(p)})})}function Yn(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;pa(e).then(function(a){a&&da([a],t)})}function $n(e){return function(t){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=(t||{}).icon?t:Ge(t||{}),r=a.mask;return r&&(r=(r||{}).icon?r:Ge(r||{})),e(n,u(u({},a),{},{mask:r}))}}var Wn=function(t){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=a.transform,r=n===void 0?_:n,i=a.symbol,o=i===void 0?!1:i,s=a.mask,l=s===void 0?null:s,f=a.maskId,c=f===void 0?null:f,m=a.title,p=m===void 0?null:m,g=a.titleId,A=g===void 0?null:g,P=a.classes,w=P===void 0?[]:P,E=a.attributes,k=E===void 0?{}:E,O=a.styles,C=O===void 0?{}:O;if(t){var N=t.prefix,H=t.iconName,G=t.icon;return Te(u({type:"icon"},t),function(){return q("beforeDOMElementCreation",{iconDefinition:t,params:a}),d.autoA11y&&(p?k["aria-labelledby"]="".concat(d.replacementClass,"-title-").concat(A||fe()):(k["aria-hidden"]="true",k.focusable="false")),ft({icons:{main:Xe(G),mask:l?Xe(l.icon):{found:!1,width:null,height:null,icon:{}}},prefix:N,iconName:H,transform:u(u({},_),r),symbol:o,title:p,maskId:c,titleId:A,extra:{attributes:k,styles:C,classes:w}})})}},Un={mixout:function(){return{icon:$n(Wn)}},hooks:function(){return{mutationObserverCallbacks:function(a){return a.treeCallback=_t,a.nodeCallback=Yn,a}}},provides:function(t){t.i2svg=function(a){var n=a.node,r=n===void 0?y:n,i=a.callback,o=i===void 0?function(){}:i;return _t(r,o)},t.generateSvgReplacementMutation=function(a,n){var r=n.iconName,i=n.title,o=n.titleId,s=n.prefix,l=n.transform,f=n.symbol,c=n.mask,m=n.maskId,p=n.extra;return new Promise(function(g,A){Promise.all([Be(r,s),c.iconName?Be(c.iconName,c.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(function(P){var w=Ze(P,2),E=w[0],k=w[1];g([a,ft({icons:{main:E,mask:k},prefix:s,iconName:r,transform:l,symbol:f,maskId:m,title:i,titleId:o,extra:p,watchable:!0})])}).catch(A)})},t.generateAbstractIcon=function(a){var n=a.children,r=a.attributes,i=a.main,o=a.transform,s=a.styles,l=Ee(s);l.length>0&&(r.style=l);var f;return it(o)&&(f=z("generateAbstractTransformGrouping",{main:i,transform:o,containerWidth:i.width,iconWidth:i.width})),n.push(f||i.icon),{children:n,attributes:r}}}},Hn={mixout:function(){return{layer:function(a){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=n.classes,i=r===void 0?[]:r;return Te({type:"layer"},function(){q("beforeDOMElementCreation",{assembler:a,params:n});var o=[];return a(function(s){Array.isArray(s)?s.map(function(l){o=o.concat(l.abstract)}):o=o.concat(s.abstract)}),[{tag:"span",attributes:{class:["".concat(d.cssPrefix,"-layers")].concat(ce(i)).join(" ")},children:o}]})}}}},Gn={mixout:function(){return{counter:function(a){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=n.title,i=r===void 0?null:r,o=n.classes,s=o===void 0?[]:o,l=n.attributes,f=l===void 0?{}:l,c=n.styles,m=c===void 0?{}:c;return Te({type:"counter",content:a},function(){return q("beforeDOMElementCreation",{content:a,params:n}),On({content:a.toString(),title:i,extra:{attributes:f,styles:m,classes:["".concat(d.cssPrefix,"-layers-counter")].concat(ce(s))}})})}}}},Xn={mixout:function(){return{text:function(a){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=n.transform,i=r===void 0?_:r,o=n.title,s=o===void 0?null:o,l=n.classes,f=l===void 0?[]:l,c=n.attributes,m=c===void 0?{}:c,p=n.styles,g=p===void 0?{}:p;return Te({type:"text",content:a},function(){return q("beforeDOMElementCreation",{content:a,params:n}),Pt({content:a,transform:u(u({},_),i),title:s,extra:{attributes:m,styles:g,classes:["".concat(d.cssPrefix,"-layers-text")].concat(ce(f))}})})}}},provides:function(t){t.generateLayersText=function(a,n){var r=n.title,i=n.transform,o=n.extra,s=null,l=null;if(Bt){var f=parseInt(getComputedStyle(a).fontSize,10),c=a.getBoundingClientRect();s=c.width/f,l=c.height/f}return d.autoA11y&&!r&&(o.attributes["aria-hidden"]="true"),Promise.resolve([a,Pt({content:a.innerHTML,width:s,height:l,transform:i,title:r,extra:o,watchable:!0})])}}},Bn=new RegExp('"',"ug"),Lt=[1105920,1112319];function Vn(e){var t=e.replace(Bn,""),a=sn(t,0),n=a>=Lt[0]&&a<=Lt[1],r=t.length===2?t[0]===t[1]:!1;return{value:We(r?t[0]:t),isSecondary:n||r}}function Mt(e,t){var a="".concat(Ma).concat(t.replace(":","-"));return new Promise(function(n,r){if(e.getAttribute(a)!==null)return n();var i=te(e.children),o=i.filter(function(G){return G.getAttribute($e)===t})[0],s=$.getComputedStyle(e,t),l=s.getPropertyValue("font-family").match(Ya),f=s.getPropertyValue("font-weight"),c=s.getPropertyValue("content");if(o&&!l)return e.removeChild(o),n();if(l&&c!=="none"&&c!==""){var m=s.getPropertyValue("content"),p=~["Sharp"].indexOf(l[2])?x:h,g=~["Solid","Regular","Light","Thin","Duotone","Brands","Kit"].indexOf(l[2])?oe[p][l[2].toLowerCase()]:$a[p][f],A=Vn(m),P=A.value,w=A.isSecondary,E=l[0].startsWith("FontAwesome"),k=st(g,P),O=k;if(E){var C=vn(P);C.iconName&&C.prefix&&(k=C.iconName,g=C.prefix)}if(k&&!w&&(!o||o.getAttribute(tt)!==g||o.getAttribute(at)!==O)){e.setAttribute(a,O),o&&e.removeChild(o);var N=Fn(),H=N.extra;H.attributes[$e]=t,Be(k,g).then(function(G){var je=ft(u(u({},N),{},{icons:{main:G,mask:lt()},prefix:g,iconName:O,extra:H,watchable:!0})),F=y.createElementNS("http://www.w3.org/2000/svg","svg");t==="::before"?e.insertBefore(F,e.firstChild):e.appendChild(F),F.outerHTML=je.map(function(ka){return me(ka)}).join(`
`),e.removeAttribute(a),n()}).catch(r)}else n()}else n()})}function qn(e){return Promise.all([Mt(e,"::before"),Mt(e,"::after")])}function Kn(e){return e.parentNode!==document.head&&!~Ra.indexOf(e.tagName.toUpperCase())&&!e.getAttribute($e)&&(!e.parentNode||e.parentNode.tagName!=="svg")}function zt(e){if(R)return new Promise(function(t,a){var n=te(e.querySelectorAll("*")).filter(Kn).map(qn),r=ct.begin("searchPseudoElements");va(),Promise.all(n).then(function(){r(),qe(),t()}).catch(function(){r(),qe(),a()})})}var Jn={hooks:function(){return{mutationObserverCallbacks:function(a){return a.pseudoElementsCallback=zt,a}}},provides:function(t){t.pseudoElements2svg=function(a){var n=a.node,r=n===void 0?y:n;d.searchPseudoElements&&zt(r)}}},Rt=!1,Qn={mixout:function(){return{dom:{unwatch:function(){va(),Rt=!0}}}},hooks:function(){return{bootstrap:function(){Tt(He("mutationObserverCallbacks",{}))},noAuto:function(){Ln()},watch:function(a){var n=a.observeMutationsRoot;Rt?qe():Tt(He("mutationObserverCallbacks",{observeMutationsRoot:n}))}}}},Ft=function(t){var a={size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0};return t.toLowerCase().split(" ").reduce(function(n,r){var i=r.toLowerCase().split("-"),o=i[0],s=i.slice(1).join("-");if(o&&s==="h")return n.flipX=!0,n;if(o&&s==="v")return n.flipY=!0,n;if(s=parseFloat(s),isNaN(s))return n;switch(o){case"grow":n.size=n.size+s;break;case"shrink":n.size=n.size-s;break;case"left":n.x=n.x-s;break;case"right":n.x=n.x+s;break;case"up":n.y=n.y-s;break;case"down":n.y=n.y+s;break;case"rotate":n.rotate=n.rotate+s;break}return n},a)},Zn={mixout:function(){return{parse:{transform:function(a){return Ft(a)}}}},hooks:function(){return{parseNodeAttributes:function(a,n){var r=n.getAttribute("data-fa-transform");return r&&(a.transform=Ft(r)),a}}},provides:function(t){t.generateAbstractTransformGrouping=function(a){var n=a.main,r=a.transform,i=a.containerWidth,o=a.iconWidth,s={transform:"translate(".concat(i/2," 256)")},l="translate(".concat(r.x*32,", ").concat(r.y*32,") "),f="scale(".concat(r.size/16*(r.flipX?-1:1),", ").concat(r.size/16*(r.flipY?-1:1),") "),c="rotate(".concat(r.rotate," 0 0)"),m={transform:"".concat(l," ").concat(f," ").concat(c)},p={transform:"translate(".concat(o/2*-1," -256)")},g={outer:s,inner:m,path:p};return{tag:"g",attributes:u({},g.outer),children:[{tag:"g",attributes:u({},g.inner),children:[{tag:n.icon.tag,children:n.icon.children,attributes:u(u({},n.icon.attributes),g.path)}]}]}}}},ze={x:0,y:0,width:"100%",height:"100%"};function Dt(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return e.attributes&&(e.attributes.fill||t)&&(e.attributes.fill="black"),e}function er(e){return e.tag==="g"?e.children:[e]}var tr={hooks:function(){return{parseNodeAttributes:function(a,n){var r=n.getAttribute("data-fa-mask"),i=r?Ie(r.split(" ").map(function(o){return o.trim()})):lt();return i.prefix||(i.prefix=W()),a.mask=i,a.maskId=n.getAttribute("data-fa-mask-id"),a}}},provides:function(t){t.generateAbstractMask=function(a){var n=a.children,r=a.attributes,i=a.main,o=a.mask,s=a.maskId,l=a.transform,f=i.width,c=i.icon,m=o.width,p=o.icon,g=Qa({transform:l,containerWidth:m,iconWidth:f}),A={tag:"rect",attributes:u(u({},ze),{},{fill:"white"})},P=c.children?{children:c.children.map(Dt)}:{},w={tag:"g",attributes:u({},g.inner),children:[Dt(u({tag:c.tag,attributes:u(u({},c.attributes),g.path)},P))]},E={tag:"g",attributes:u({},g.outer),children:[w]},k="mask-".concat(s||fe()),O="clip-".concat(s||fe()),C={tag:"mask",attributes:u(u({},ze),{},{id:k,maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse"}),children:[A,E]},N={tag:"defs",children:[{tag:"clipPath",attributes:{id:O},children:er(p)},C]};return n.push(N,{tag:"rect",attributes:u({fill:"currentColor","clip-path":"url(#".concat(O,")"),mask:"url(#".concat(k,")")},ze)}),{children:n,attributes:r}}}},ar={provides:function(t){var a=!1;$.matchMedia&&(a=$.matchMedia("(prefers-reduced-motion: reduce)").matches),t.missingIconAbstract=function(){var n=[],r={fill:"currentColor"},i={attributeType:"XML",repeatCount:"indefinite",dur:"2s"};n.push({tag:"path",attributes:u(u({},r),{},{d:"M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"})});var o=u(u({},i),{},{attributeName:"opacity"}),s={tag:"circle",attributes:u(u({},r),{},{cx:"256",cy:"364",r:"28"}),children:[]};return a||s.children.push({tag:"animate",attributes:u(u({},i),{},{attributeName:"r",values:"28;14;28;28;14;28;"})},{tag:"animate",attributes:u(u({},o),{},{values:"1;0;1;1;0;1;"})}),n.push(s),n.push({tag:"path",attributes:u(u({},r),{},{opacity:"1",d:"M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"}),children:a?[]:[{tag:"animate",attributes:u(u({},o),{},{values:"1;0;0;0;0;1;"})}]}),a||n.push({tag:"path",attributes:u(u({},r),{},{opacity:"0",d:"M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"}),children:[{tag:"animate",attributes:u(u({},o),{},{values:"0;0;1;1;0;0;"})}]}),{tag:"g",attributes:{class:"missing"},children:n}}}},nr={hooks:function(){return{parseNodeAttributes:function(a,n){var r=n.getAttribute("data-fa-symbol"),i=r===null?!1:r===""?!0:r;return a.symbol=i,a}}}},rr=[tn,Un,Hn,Gn,Xn,Jn,Qn,Zn,tr,ar,nr];gn(rr,{mixoutsTo:I});I.noAuto;I.config;I.library;I.dom;var Ke=I.parse;I.findIconDefinition;I.toHtml;var ir=I.icon;I.layer;I.text;I.counter;var ba={exports:{}},or="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED",sr=or,lr=sr;function ga(){}function ha(){}ha.resetWarningCache=ga;var fr=function(){function e(n,r,i,o,s,l){if(l!==lr){var f=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw f.name="Invariant Violation",f}}e.isRequired=e;function t(){return e}var a={array:e,bigint:e,bool:e,func:e,number:e,object:e,string:e,symbol:e,any:e,arrayOf:t,element:e,elementType:e,instanceOf:t,node:e,objectOf:t,oneOf:t,oneOfType:t,shape:t,exact:t,checkPropTypes:ha,resetWarningCache:ga};return a.PropTypes=a,a};ba.exports=fr();var cr=ba.exports;const b=Aa(cr);function Yt(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),a.push.apply(a,n)}return a}function Y(e){for(var t=1;t<arguments.length;t++){var a=arguments[t]!=null?arguments[t]:{};t%2?Yt(Object(a),!0).forEach(function(n){Q(e,n,a[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):Yt(Object(a)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(a,n))})}return e}function Pe(e){"@babel/helpers - typeof";return Pe=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Pe(e)}function Q(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}function ur(e,t){if(e==null)return{};var a={},n=Object.keys(e),r,i;for(i=0;i<n.length;i++)r=n[i],!(t.indexOf(r)>=0)&&(a[r]=e[r]);return a}function mr(e,t){if(e==null)return{};var a=ur(e,t),n,r;if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(r=0;r<i.length;r++)n=i[r],!(t.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(e,n)&&(a[n]=e[n])}return a}function Je(e){return dr(e)||vr(e)||pr(e)||br()}function dr(e){if(Array.isArray(e))return Qe(e)}function vr(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function pr(e,t){if(e){if(typeof e=="string")return Qe(e,t);var a=Object.prototype.toString.call(e).slice(8,-1);if(a==="Object"&&e.constructor&&(a=e.constructor.name),a==="Map"||a==="Set")return Array.from(e);if(a==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a))return Qe(e,t)}}function Qe(e,t){(t==null||t>e.length)&&(t=e.length);for(var a=0,n=new Array(t);a<t;a++)n[a]=e[a];return n}function br(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function gr(e){var t,a=e.beat,n=e.fade,r=e.beatFade,i=e.bounce,o=e.shake,s=e.flash,l=e.spin,f=e.spinPulse,c=e.spinReverse,m=e.pulse,p=e.fixedWidth,g=e.inverse,A=e.border,P=e.listItem,w=e.flip,E=e.size,k=e.rotation,O=e.pull,C=(t={"fa-beat":a,"fa-fade":n,"fa-beat-fade":r,"fa-bounce":i,"fa-shake":o,"fa-flash":s,"fa-spin":l,"fa-spin-reverse":c,"fa-spin-pulse":f,"fa-pulse":m,"fa-fw":p,"fa-inverse":g,"fa-border":A,"fa-li":P,"fa-flip":w===!0,"fa-flip-horizontal":w==="horizontal"||w==="both","fa-flip-vertical":w==="vertical"||w==="both"},Q(t,"fa-".concat(E),typeof E<"u"&&E!==null),Q(t,"fa-rotate-".concat(k),typeof k<"u"&&k!==null&&k!==0),Q(t,"fa-pull-".concat(O),typeof O<"u"&&O!==null),Q(t,"fa-swap-opacity",e.swapOpacity),t);return Object.keys(C).map(function(N){return C[N]?N:null}).filter(function(N){return N})}function hr(e){return e=e-0,e===e}function ya(e){return hr(e)?e:(e=e.replace(/[\-_\s]+(.)?/g,function(t,a){return a?a.toUpperCase():""}),e.substr(0,1).toLowerCase()+e.substr(1))}var yr=["style"];function xr(e){return e.charAt(0).toUpperCase()+e.slice(1)}function wr(e){return e.split(";").map(function(t){return t.trim()}).filter(function(t){return t}).reduce(function(t,a){var n=a.indexOf(":"),r=ya(a.slice(0,n)),i=a.slice(n+1).trim();return r.startsWith("webkit")?t[xr(r)]=i:t[r]=i,t},{})}function xa(e,t){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(typeof t=="string")return t;var n=(t.children||[]).map(function(l){return xa(e,l)}),r=Object.keys(t.attributes||{}).reduce(function(l,f){var c=t.attributes[f];switch(f){case"class":l.attrs.className=c,delete t.attributes.class;break;case"style":l.attrs.style=wr(c);break;default:f.indexOf("aria-")===0||f.indexOf("data-")===0?l.attrs[f.toLowerCase()]=c:l.attrs[ya(f)]=c}return l},{attrs:{}}),i=a.style,o=i===void 0?{}:i,s=mr(a,yr);return r.attrs.style=Y(Y({},r.attrs.style),o),e.apply(void 0,[t.tag,Y(Y({},r.attrs),s)].concat(Je(n)))}var wa=!1;try{wa=!0}catch{}function kr(){if(!wa&&console&&typeof console.error=="function"){var e;(e=console).error.apply(e,arguments)}}function $t(e){if(e&&Pe(e)==="object"&&e.prefix&&e.iconName&&e.icon)return e;if(Ke.icon)return Ke.icon(e);if(e===null)return null;if(e&&Pe(e)==="object"&&e.prefix&&e.iconName)return e;if(Array.isArray(e)&&e.length===2)return{prefix:e[0],iconName:e[1]};if(typeof e=="string")return{prefix:"fas",iconName:e}}function Re(e,t){return Array.isArray(t)&&t.length>0||!Array.isArray(t)&&t?Q({},e,t):{}}var T=Wt.forwardRef(function(e,t){var a=e.icon,n=e.mask,r=e.symbol,i=e.className,o=e.title,s=e.titleId,l=e.maskId,f=$t(a),c=Re("classes",[].concat(Je(gr(e)),Je(i.split(" ")))),m=Re("transform",typeof e.transform=="string"?Ke.transform(e.transform):e.transform),p=Re("mask",$t(n)),g=ir(f,Y(Y(Y(Y({},c),m),p),{},{symbol:r,title:o,titleId:s,maskId:l}));if(!g)return kr("Could not find icon",f),null;var A=g.abstract,P={ref:t};return Object.keys(e).forEach(function(w){T.defaultProps.hasOwnProperty(w)||(P[w]=e[w])}),Ar(A[0],P)});T.displayName="FontAwesomeIcon";T.propTypes={beat:b.bool,border:b.bool,beatFade:b.bool,bounce:b.bool,className:b.string,fade:b.bool,flash:b.bool,mask:b.oneOfType([b.object,b.array,b.string]),maskId:b.string,fixedWidth:b.bool,inverse:b.bool,flip:b.oneOf([!0,!1,"horizontal","vertical","both"]),icon:b.oneOfType([b.object,b.array,b.string]),listItem:b.bool,pull:b.oneOf(["right","left"]),pulse:b.bool,rotation:b.oneOf([0,90,180,270]),shake:b.bool,size:b.oneOf(["2xs","xs","sm","lg","xl","2xl","1x","2x","3x","4x","5x","6x","7x","8x","9x","10x"]),spin:b.bool,spinPulse:b.bool,spinReverse:b.bool,symbol:b.oneOfType([b.bool,b.string]),title:b.string,titleId:b.string,transform:b.oneOfType([b.string,b.object]),swapOpacity:b.bool};T.defaultProps={border:!1,className:"",mask:null,maskId:null,fixedWidth:!1,inverse:!1,flip:!1,icon:null,listItem:!1,pull:null,pulse:!1,rotation:null,size:null,spin:!1,spinPulse:!1,spinReverse:!1,beat:!1,fade:!1,beatFade:!1,bounce:!1,shake:!1,symbol:!1,title:"",titleId:null,transform:null,swapOpacity:!1};var Ar=xa.bind(null,Wt.createElement),Fe={prefix:"fas",iconName:"arrow-right",icon:[448,512,[8594],"f061","M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z"]},Or={prefix:"fas",iconName:"phone",icon:[512,512,[128222,128379],"f095","M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"]},Sr={prefix:"fas",iconName:"envelope",icon:[512,512,[128386,9993,61443],"f0e0","M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48H48zM0 176V384c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V176L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z"]},Nr={prefix:"fas",iconName:"paper-plane",icon:[512,512,[61913],"f1d8","M498.1 5.6c10.1 7 15.4 19.1 13.5 31.2l-64 416c-1.5 9.7-7.4 18.2-16 23s-18.9 5.4-28 1.6L284 427.7l-68.5 74.1c-8.9 9.7-22.9 12.9-35.2 8.1S160 493.2 160 480V396.4c0-4 1.5-7.8 4.2-10.7L331.8 202.8c5.8-6.3 5.6-16-.4-22s-15.7-6.4-22-.7L106 360.8 17.7 316.6C7.1 311.3 .3 300.7 0 288.9s5.9-22.8 16.1-28.7l448-256c10.7-6.1 23.9-5.5 34 1.4z"]};/*!
 * Font Awesome Free 7.3.0 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2026 Fonticons, Inc.
 */var Pr={prefix:"fab",iconName:"youtube",icon:[576,512,[61802],"f167","M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zM232.2 337.6l0-162.4 142.7 81.2-142.7 81.2z"]},Er={prefix:"fab",iconName:"github",icon:[512,512,[],"f09b","M216.5 362.5c-66-8-112.5-55.5-112.5-117 0-25 9-52 24-70-6.5-16.5-5.5-51.5 2-66 20-2.5 47 8 63 22.5 19-6 39-9 63.5-9s44.5 3 62.5 8.5c15.5-14 43-24.5 63-22 7 13.5 8 48.5 1.5 65.5 16 19 24.5 44.5 24.5 70.5 0 61.5-46.5 108-113.5 116.5 17 11 28.5 35 28.5 62.5l0 52C323 491.5 335.5 500 350.5 494 441 459.5 512 369 512 257 512 115.5 397 0 255.5 0S0 115.5 0 257c0 111 70.5 203 165.5 237.5 13.5 5 26.5-4 26.5-17.5l0-40c-7 3-16 5-24 5-33 0-52.5-18-66.5-51.5-5.5-13.5-11.5-21.5-23-23-6-.5-8-3-8-6 0-6 10-10.5 20-10.5 14.5 0 27 9 40 27.5 10 14.5 20.5 21 33 21s20.5-4.5 32-16c8.5-8.5 15-16 21-21z"]},Cr={prefix:"fab",iconName:"linkedin",icon:[448,512,[],"f08c","M416 32L31.9 32C14.3 32 0 46.5 0 64.3L0 447.7C0 465.5 14.3 480 31.9 480L416 480c17.6 0 32-14.5 32-32.3l0-383.4C448 46.5 433.6 32 416 32zM135.4 416l-66.4 0 0-213.8 66.5 0 0 213.8-.1 0zM102.2 96a38.5 38.5 0 1 1 0 77 38.5 38.5 0 1 1 0-77zM384.3 416l-66.4 0 0-104c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9l0 105.8-66.4 0 0-213.8 63.7 0 0 29.2 .9 0c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9l0 117.2z"]},Ir={prefix:"fab",iconName:"instagram",icon:[448,512,[],"f16d","M224.3 141a115 115 0 1 0 -.6 230 115 115 0 1 0 .6-230zm-.6 40.4a74.6 74.6 0 1 1 .6 149.2 74.6 74.6 0 1 1 -.6-149.2zm93.4-45.1a26.8 26.8 0 1 1 53.6 0 26.8 26.8 0 1 1 -53.6 0zm129.7 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM399 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"]},Tr={prefix:"fab",iconName:"whatsapp",icon:[448,512,[],"f232","M380.9 97.1c-41.9-42-97.7-65.1-157-65.1-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480 117.7 449.1c32.4 17.7 68.9 27 106.1 27l.1 0c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3 18.6-68.1-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1s56.2 81.2 56.1 130.5c0 101.8-84.9 184.6-186.6 184.6zM325.1 300.5c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8s-14.3 18-17.6 21.8c-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7s-12.5-30.1-17.1-41.2c-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2s-9.7 1.4-14.8 6.9c-5.1 5.6-19.4 19-19.4 46.3s19.9 53.7 22.6 57.4c2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4s4.6-24.1 3.2-26.4c-1.3-2.5-5-3.9-10.5-6.6z"]};const jr=[{label:"LinkedIn",href:"https://www.linkedin.com/in/badr-el-ghazaoui",icon:Cr},{label:"GitHub",href:"https://github.com/BadrrElGhazaoui",icon:Er},{label:"Instagram",href:"https://instagram.com/badr.elghazaoui",icon:Ir},{label:"YouTube",href:"https://www.youtube.com/@Badr-El-Ghazaoui",icon:Pr}],_r=()=>{const[e,t]=mt.useState({name:"",email:"",message:""}),[a,n]=mt.useState({type:"idle",message:""}),r=o=>{const{name:s,value:l}=o.target;t(f=>({...f,[s]:l}))},i=async o=>{o.preventDefault(),n({type:"loading",message:""});const s="ef5c6983-d2cb-44a3-a451-856bff162892";try{const l=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({access_key:s,name:e.name,email:e.email,message:e.message,subject:`New message from ${e.name} via portfolio`})}),f=await l.json();if(!l.ok||!f.success)throw new Error(f.message||`Request failed (${l.status}).`);t({name:"",email:"",message:""}),n({type:"success",message:"Thanks — your message has been sent."})}catch(l){console.error("Contact form submission failed:",l),n({type:"error",message:"Your message could not be sent. Please email me directly."})}};return v.jsxs("div",{className:"mt-10 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]",children:[v.jsxs(dt.aside,{variants:vt("right","tween",.1,.65),className:"contact-intro flex flex-col justify-between rounded-3xl p-7 sm:p-9",children:[v.jsxs("div",{children:[v.jsx("p",{className:"text-xs font-semibold uppercase tracking-[0.2em] text-white/70",children:"Get in touch"}),v.jsx("h3",{className:"mt-4 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl",children:"Let's start a conversation."}),v.jsx("p",{className:"mt-4 max-w-md text-sm leading-7 text-white/70",children:"Have an opportunity, a question, or an idea to share? I'd be glad to hear from you."})]}),v.jsxs("div",{className:"mt-10 space-y-3",children:[v.jsxs("a",{href:"mailto:badr@badrelghazaoui.com",className:"contact-detail",children:[v.jsx("span",{className:"contact-detail-icon",children:v.jsx(T,{icon:Sr})}),v.jsxs("span",{children:[v.jsx("span",{className:"contact-detail-label",children:"Email"}),v.jsx("span",{className:"contact-detail-value",children:"badr@badrelghazaoui.com"})]}),v.jsx(T,{icon:Fe,className:"ml-auto text-sm text-white/60"})]}),v.jsxs("a",{href:"tel:+33776450955",className:"contact-detail",children:[v.jsx("span",{className:"contact-detail-icon",children:v.jsx(T,{icon:Or})}),v.jsxs("span",{children:[v.jsx("span",{className:"contact-detail-label",children:"Phone"}),v.jsx("span",{className:"contact-detail-value",children:"+33 7 76 45 09 55"})]}),v.jsx(T,{icon:Fe,className:"ml-auto text-sm text-white/60"})]}),v.jsxs("a",{href:"https://wa.me/33776450955",target:"_blank",rel:"noopener noreferrer",className:"contact-detail",children:[v.jsx("span",{className:"contact-detail-icon",children:v.jsx(T,{icon:Tr})}),v.jsxs("span",{children:[v.jsx("span",{className:"contact-detail-label",children:"WhatsApp"}),v.jsx("span",{className:"contact-detail-value",children:"Send me a message"})]}),v.jsx(T,{icon:Fe,className:"ml-auto text-sm text-white/60"})]})]}),v.jsxs("div",{className:"mt-9 border-t border-white/15 pt-6",children:[v.jsx("p",{className:"text-xs font-medium uppercase tracking-[0.16em] text-white/60",children:"Find me online"}),v.jsx("div",{className:"mt-4 flex gap-3",children:jr.map(({label:o,href:s,icon:l})=>v.jsx("a",{href:s,target:"_blank",rel:"noopener noreferrer","aria-label":o,className:"contact-social-link",children:v.jsx(T,{icon:l})},o))})]})]}),v.jsxs(dt.div,{variants:vt("left","tween",.15,.65),className:"contact-form-card rounded-3xl p-6 sm:p-9",children:[v.jsxs("div",{children:[v.jsx("p",{className:Sa.sectionSubText,children:"Send a message"}),v.jsx("h3",{className:"mt-2 text-2xl font-semibold tracking-tight text-navy sm:text-3xl",children:"How can I help?"}),v.jsx("p",{className:"mt-2 text-sm leading-6 text-secondary",children:"I'll get back to you as soon as I can."})]}),v.jsxs("form",{onSubmit:i,className:"mt-7 flex flex-col gap-5",children:[v.jsxs("div",{className:"grid gap-5 sm:grid-cols-2",children:[v.jsxs("label",{className:"contact-field",children:[v.jsx("span",{children:"Name"}),v.jsx("input",{type:"text",name:"name",value:e.name,onChange:r,placeholder:"Your name",autoComplete:"name",required:!0})]}),v.jsxs("label",{className:"contact-field",children:[v.jsx("span",{children:"Email"}),v.jsx("input",{type:"email",name:"email",value:e.email,onChange:r,placeholder:"you@example.com",autoComplete:"email",required:!0})]})]}),v.jsxs("label",{className:"contact-field",children:[v.jsx("span",{children:"Message"}),v.jsx("textarea",{rows:5,name:"message",value:e.message,onChange:r,placeholder:"Tell me a little about what you have in mind...",required:!0})]}),a.message&&v.jsx("p",{role:a.type==="error"?"alert":"status",className:`text-sm leading-6 ${a.type==="error"?"text-red-700":"text-navy"}`,children:a.message}),v.jsxs("div",{className:"flex flex-col gap-4 border-t border-navy/10 pt-5 sm:flex-row sm:items-center sm:justify-between",children:[v.jsx("p",{className:"text-xs leading-5 text-secondary",children:"Your details are only used to reply to your message."}),v.jsxs("button",{type:"submit",disabled:a.type==="loading",className:"button-primary min-w-[170px] disabled:cursor-wait disabled:opacity-65",children:[v.jsx("span",{children:a.type==="loading"?"Sending...":"Send message"}),v.jsx(T,{icon:Nr,"aria-hidden":"true"})]})]})]})]})]})},zr=Oa(_r,"contact");export{zr as default};
