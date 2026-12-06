import{g as Aa,R as We,r as me,j as v}from"./index-475dac62.js";import{S as Oa,s as Sa}from"./SectionWrapper-c75360a8.js";import{m as de,s as ve}from"./motion-65f6277d.js";function pe(t,e){var a=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter(function(r){return Object.getOwnPropertyDescriptor(t,r).enumerable})),a.push.apply(a,n)}return a}function u(t){for(var e=1;e<arguments.length;e++){var a=arguments[e]!=null?arguments[e]:{};e%2?pe(Object(a),!0).forEach(function(n){S(t,n,a[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(a)):pe(Object(a)).forEach(function(n){Object.defineProperty(t,n,Object.getOwnPropertyDescriptor(a,n))})}return t}function Ot(t){"@babel/helpers - typeof";return Ot=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Ot(t)}function Na(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function be(t,e){for(var a=0;a<e.length;a++){var n=e[a];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,n.key,n)}}function Pa(t,e,a){return e&&be(t.prototype,e),a&&be(t,a),Object.defineProperty(t,"prototype",{writable:!1}),t}function S(t,e,a){return e in t?Object.defineProperty(t,e,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[e]=a,t}function Zt(t,e){return Ca(t)||Ta(t,e)||Ue(t,e)||_a()}function ct(t){return Ea(t)||Ia(t)||Ue(t)||ja()}function Ea(t){if(Array.isArray(t))return Dt(t)}function Ca(t){if(Array.isArray(t))return t}function Ia(t){if(typeof Symbol<"u"&&t[Symbol.iterator]!=null||t["@@iterator"]!=null)return Array.from(t)}function Ta(t,e){var a=t==null?null:typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(a!=null){var n=[],r=!0,i=!1,o,s;try{for(a=a.call(t);!(r=(o=a.next()).done)&&(n.push(o.value),!(e&&n.length===e));r=!0);}catch(l){i=!0,s=l}finally{try{!r&&a.return!=null&&a.return()}finally{if(i)throw s}}return n}}function Ue(t,e){if(t){if(typeof t=="string")return Dt(t,e);var a=Object.prototype.toString.call(t).slice(8,-1);if(a==="Object"&&t.constructor&&(a=t.constructor.name),a==="Map"||a==="Set")return Array.from(t);if(a==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a))return Dt(t,e)}}function Dt(t,e){(e==null||e>t.length)&&(e=t.length);for(var a=0,n=new Array(e);a<e;a++)n[a]=t[a];return n}function ja(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function _a(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var ge=function(){},te={},He={},Ge=null,Xe={mark:ge,measure:ge};try{typeof window<"u"&&(te=window),typeof document<"u"&&(He=document),typeof MutationObserver<"u"&&(Ge=MutationObserver),typeof performance<"u"&&(Xe=performance)}catch{}var La=te.navigator||{},he=La.userAgent,ye=he===void 0?"":he,$=te,y=He,xe=Ge,dt=Xe;$.document;var R=!!y.documentElement&&!!y.head&&typeof y.addEventListener=="function"&&typeof y.createElement=="function",Be=~ye.indexOf("MSIE")||~ye.indexOf("Trident/"),vt,pt,bt,gt,ht,L="___FONT_AWESOME___",Yt=16,Ve="fa",qe="svg-inline--fa",V="data-fa-i2svg",$t="data-fa-pseudo-element",Ma="data-fa-pseudo-element-pending",ee="data-prefix",ae="data-icon",we="fontawesome-i2svg",za="async",Ra=["HTML","HEAD","STYLE","SCRIPT"],Ke=function(){try{return!0}catch{return!1}}(),h="classic",x="sharp",ne=[h,x];function ut(t){return new Proxy(t,{get:function(a,n){return n in a?a[n]:a[h]}})}var it=ut((vt={},S(vt,h,{fa:"solid",fas:"solid","fa-solid":"solid",far:"regular","fa-regular":"regular",fal:"light","fa-light":"light",fat:"thin","fa-thin":"thin",fad:"duotone","fa-duotone":"duotone",fab:"brands","fa-brands":"brands",fak:"kit","fa-kit":"kit"}),S(vt,x,{fa:"solid",fass:"solid","fa-solid":"solid",fasr:"regular","fa-regular":"regular",fasl:"light","fa-light":"light"}),vt)),ot=ut((pt={},S(pt,h,{solid:"fas",regular:"far",light:"fal",thin:"fat",duotone:"fad",brands:"fab",kit:"fak"}),S(pt,x,{solid:"fass",regular:"fasr",light:"fasl"}),pt)),st=ut((bt={},S(bt,h,{fab:"fa-brands",fad:"fa-duotone",fak:"fa-kit",fal:"fa-light",far:"fa-regular",fas:"fa-solid",fat:"fa-thin"}),S(bt,x,{fass:"fa-solid",fasr:"fa-regular",fasl:"fa-light"}),bt)),Fa=ut((gt={},S(gt,h,{"fa-brands":"fab","fa-duotone":"fad","fa-kit":"fak","fa-light":"fal","fa-regular":"far","fa-solid":"fas","fa-thin":"fat"}),S(gt,x,{"fa-solid":"fass","fa-regular":"fasr","fa-light":"fasl"}),gt)),Da=/fa(s|r|l|t|d|b|k|ss|sr|sl)?[\-\ ]/,Je="fa-layers-text",Ya=/Font ?Awesome ?([56 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp|Kit)?.*/i,$a=ut((ht={},S(ht,h,{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"}),S(ht,x,{900:"fass",400:"fasr",300:"fasl"}),ht)),Qe=[1,2,3,4,5,6,7,8,9,10],Wa=Qe.concat([11,12,13,14,15,16,17,18,19,20]),Ua=["class","data-prefix","data-icon","data-fa-transform","data-fa-mask"],X={GROUP:"duotone-group",SWAP_OPACITY:"swap-opacity",PRIMARY:"primary",SECONDARY:"secondary"},lt=new Set;Object.keys(ot[h]).map(lt.add.bind(lt));Object.keys(ot[x]).map(lt.add.bind(lt));var Ha=[].concat(ne,ct(lt),["2xs","xs","sm","lg","xl","2xl","beat","border","fade","beat-fade","bounce","flip-both","flip-horizontal","flip-vertical","flip","fw","inverse","layers-counter","layers-text","layers","li","pull-left","pull-right","pulse","rotate-180","rotate-270","rotate-90","rotate-by","shake","spin-pulse","spin-reverse","spin","stack-1x","stack-2x","stack","ul",X.GROUP,X.SWAP_OPACITY,X.PRIMARY,X.SECONDARY]).concat(Qe.map(function(t){return"".concat(t,"x")})).concat(Wa.map(function(t){return"w-".concat(t)})),nt=$.FontAwesomeConfig||{};function Ga(t){var e=y.querySelector("script["+t+"]");if(e)return e.getAttribute(t)}function Xa(t){return t===""?!0:t==="false"?!1:t==="true"?!0:t}if(y&&typeof y.querySelector=="function"){var Ba=[["data-family-prefix","familyPrefix"],["data-css-prefix","cssPrefix"],["data-family-default","familyDefault"],["data-style-default","styleDefault"],["data-replacement-class","replacementClass"],["data-auto-replace-svg","autoReplaceSvg"],["data-auto-add-css","autoAddCss"],["data-auto-a11y","autoA11y"],["data-search-pseudo-elements","searchPseudoElements"],["data-observe-mutations","observeMutations"],["data-mutate-approach","mutateApproach"],["data-keep-original-source","keepOriginalSource"],["data-measure-performance","measurePerformance"],["data-show-missing-icons","showMissingIcons"]];Ba.forEach(function(t){var e=Zt(t,2),a=e[0],n=e[1],r=Xa(Ga(a));r!=null&&(nt[n]=r)})}var Ze={styleDefault:"solid",familyDefault:"classic",cssPrefix:Ve,replacementClass:qe,autoReplaceSvg:!0,autoAddCss:!0,autoA11y:!0,searchPseudoElements:!1,observeMutations:!0,mutateApproach:"async",keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};nt.familyPrefix&&(nt.cssPrefix=nt.familyPrefix);var tt=u(u({},Ze),nt);tt.autoReplaceSvg||(tt.observeMutations=!1);var d={};Object.keys(Ze).forEach(function(t){Object.defineProperty(d,t,{enumerable:!0,set:function(a){tt[t]=a,rt.forEach(function(n){return n(d)})},get:function(){return tt[t]}})});Object.defineProperty(d,"familyPrefix",{enumerable:!0,set:function(e){tt.cssPrefix=e,rt.forEach(function(a){return a(d)})},get:function(){return tt.cssPrefix}});$.FontAwesomeConfig=d;var rt=[];function Va(t){return rt.push(t),function(){rt.splice(rt.indexOf(t),1)}}var D=Yt,_={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function qa(t){if(!(!t||!R)){var e=y.createElement("style");e.setAttribute("type","text/css"),e.innerHTML=t;for(var a=y.head.childNodes,n=null,r=a.length-1;r>-1;r--){var i=a[r],o=(i.tagName||"").toUpperCase();["STYLE","LINK"].indexOf(o)>-1&&(n=i)}return y.head.insertBefore(e,n),t}}var Ka="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function ft(){for(var t=12,e="";t-- >0;)e+=Ka[Math.random()*62|0];return e}function et(t){for(var e=[],a=(t||[]).length>>>0;a--;)e[a]=t[a];return e}function re(t){return t.classList?et(t.classList):(t.getAttribute("class")||"").split(" ").filter(function(e){return e})}function ta(t){return"".concat(t).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/'/g,"&#39;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Ja(t){return Object.keys(t||{}).reduce(function(e,a){return e+"".concat(a,'="').concat(ta(t[a]),'" ')},"").trim()}function Et(t){return Object.keys(t||{}).reduce(function(e,a){return e+"".concat(a,": ").concat(t[a].trim(),";")},"")}function ie(t){return t.size!==_.size||t.x!==_.x||t.y!==_.y||t.rotate!==_.rotate||t.flipX||t.flipY}function Qa(t){var e=t.transform,a=t.containerWidth,n=t.iconWidth,r={transform:"translate(".concat(a/2," 256)")},i="translate(".concat(e.x*32,", ").concat(e.y*32,") "),o="scale(".concat(e.size/16*(e.flipX?-1:1),", ").concat(e.size/16*(e.flipY?-1:1),") "),s="rotate(".concat(e.rotate," 0 0)"),l={transform:"".concat(i," ").concat(o," ").concat(s)},f={transform:"translate(".concat(n/2*-1," -256)")};return{outer:r,inner:l,path:f}}function Za(t){var e=t.transform,a=t.width,n=a===void 0?Yt:a,r=t.height,i=r===void 0?Yt:r,o=t.startCentered,s=o===void 0?!1:o,l="";return s&&Be?l+="translate(".concat(e.x/D-n/2,"em, ").concat(e.y/D-i/2,"em) "):s?l+="translate(calc(-50% + ".concat(e.x/D,"em), calc(-50% + ").concat(e.y/D,"em)) "):l+="translate(".concat(e.x/D,"em, ").concat(e.y/D,"em) "),l+="scale(".concat(e.size/D*(e.flipX?-1:1),", ").concat(e.size/D*(e.flipY?-1:1),") "),l+="rotate(".concat(e.rotate,"deg) "),l}var tn=`:root, :host {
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
}`;function ea(){var t=Ve,e=qe,a=d.cssPrefix,n=d.replacementClass,r=tn;if(a!==t||n!==e){var i=new RegExp("\\.".concat(t,"\\-"),"g"),o=new RegExp("\\--".concat(t,"\\-"),"g"),s=new RegExp("\\.".concat(e),"g");r=r.replace(i,".".concat(a,"-")).replace(o,"--".concat(a,"-")).replace(s,".".concat(n))}return r}var ke=!1;function _t(){d.autoAddCss&&!ke&&(qa(ea()),ke=!0)}var en={mixout:function(){return{dom:{css:ea,insertCss:_t}}},hooks:function(){return{beforeDOMElementCreation:function(){_t()},beforeI2svg:function(){_t()}}}},M=$||{};M[L]||(M[L]={});M[L].styles||(M[L].styles={});M[L].hooks||(M[L].hooks={});M[L].shims||(M[L].shims=[]);var j=M[L],aa=[],an=function t(){y.removeEventListener("DOMContentLoaded",t),St=1,aa.map(function(e){return e()})},St=!1;R&&(St=(y.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(y.readyState),St||y.addEventListener("DOMContentLoaded",an));function nn(t){R&&(St?setTimeout(t,0):aa.push(t))}function mt(t){var e=t.tag,a=t.attributes,n=a===void 0?{}:a,r=t.children,i=r===void 0?[]:r;return typeof t=="string"?ta(t):"<".concat(e," ").concat(Ja(n),">").concat(i.map(mt).join(""),"</").concat(e,">")}function Ae(t,e,a){if(t&&t[e]&&t[e][a])return{prefix:e,iconName:a,icon:t[e][a]}}var rn=function(e,a){return function(n,r,i,o){return e.call(a,n,r,i,o)}},Lt=function(e,a,n,r){var i=Object.keys(e),o=i.length,s=r!==void 0?rn(a,r):a,l,f,c;for(n===void 0?(l=1,c=e[i[0]]):(l=0,c=n);l<o;l++)f=i[l],c=s(c,e[f],f,e);return c};function on(t){for(var e=[],a=0,n=t.length;a<n;){var r=t.charCodeAt(a++);if(r>=55296&&r<=56319&&a<n){var i=t.charCodeAt(a++);(i&64512)==56320?e.push(((r&1023)<<10)+(i&1023)+65536):(e.push(r),a--)}else e.push(r)}return e}function Wt(t){var e=on(t);return e.length===1?e[0].toString(16):null}function sn(t,e){var a=t.length,n=t.charCodeAt(e),r;return n>=55296&&n<=56319&&a>e+1&&(r=t.charCodeAt(e+1),r>=56320&&r<=57343)?(n-55296)*1024+r-56320+65536:n}function Oe(t){return Object.keys(t).reduce(function(e,a){var n=t[a],r=!!n.icon;return r?e[n.iconName]=n.icon:e[a]=n,e},{})}function Ut(t,e){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},n=a.skipHooks,r=n===void 0?!1:n,i=Oe(e);typeof j.hooks.addPack=="function"&&!r?j.hooks.addPack(t,Oe(e)):j.styles[t]=u(u({},j.styles[t]||{}),i),t==="fas"&&Ut("fa",e)}var yt,xt,wt,K=j.styles,ln=j.shims,fn=(yt={},S(yt,h,Object.values(st[h])),S(yt,x,Object.values(st[x])),yt),oe=null,na={},ra={},ia={},oa={},sa={},cn=(xt={},S(xt,h,Object.keys(it[h])),S(xt,x,Object.keys(it[x])),xt);function un(t){return~Ha.indexOf(t)}function mn(t,e){var a=e.split("-"),n=a[0],r=a.slice(1).join("-");return n===t&&r!==""&&!un(r)?r:null}var la=function(){var e=function(i){return Lt(K,function(o,s,l){return o[l]=Lt(s,i,{}),o},{})};na=e(function(r,i,o){if(i[3]&&(r[i[3]]=o),i[2]){var s=i[2].filter(function(l){return typeof l=="number"});s.forEach(function(l){r[l.toString(16)]=o})}return r}),ra=e(function(r,i,o){if(r[o]=o,i[2]){var s=i[2].filter(function(l){return typeof l=="string"});s.forEach(function(l){r[l]=o})}return r}),sa=e(function(r,i,o){var s=i[2];return r[o]=o,s.forEach(function(l){r[l]=o}),r});var a="far"in K||d.autoFetchSvg,n=Lt(ln,function(r,i){var o=i[0],s=i[1],l=i[2];return s==="far"&&!a&&(s="fas"),typeof o=="string"&&(r.names[o]={prefix:s,iconName:l}),typeof o=="number"&&(r.unicodes[o.toString(16)]={prefix:s,iconName:l}),r},{names:{},unicodes:{}});ia=n.names,oa=n.unicodes,oe=Ct(d.styleDefault,{family:d.familyDefault})};Va(function(t){oe=Ct(t.styleDefault,{family:d.familyDefault})});la();function se(t,e){return(na[t]||{})[e]}function dn(t,e){return(ra[t]||{})[e]}function B(t,e){return(sa[t]||{})[e]}function fa(t){return ia[t]||{prefix:null,iconName:null}}function vn(t){var e=oa[t],a=se("fas",t);return e||(a?{prefix:"fas",iconName:a}:null)||{prefix:null,iconName:null}}function W(){return oe}var le=function(){return{prefix:null,iconName:null,rest:[]}};function Ct(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=e.family,n=a===void 0?h:a,r=it[n][t],i=ot[n][t]||ot[n][r],o=t in j.styles?t:null;return i||o||null}var Se=(wt={},S(wt,h,Object.keys(st[h])),S(wt,x,Object.keys(st[x])),wt);function It(t){var e,a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=a.skipLookups,r=n===void 0?!1:n,i=(e={},S(e,h,"".concat(d.cssPrefix,"-").concat(h)),S(e,x,"".concat(d.cssPrefix,"-").concat(x)),e),o=null,s=h;(t.includes(i[h])||t.some(function(f){return Se[h].includes(f)}))&&(s=h),(t.includes(i[x])||t.some(function(f){return Se[x].includes(f)}))&&(s=x);var l=t.reduce(function(f,c){var m=mn(d.cssPrefix,c);if(K[c]?(c=fn[s].includes(c)?Fa[s][c]:c,o=c,f.prefix=c):cn[s].indexOf(c)>-1?(o=c,f.prefix=Ct(c,{family:s})):m?f.iconName=m:c!==d.replacementClass&&c!==i[h]&&c!==i[x]&&f.rest.push(c),!r&&f.prefix&&f.iconName){var p=o==="fa"?fa(f.iconName):{},g=B(f.prefix,f.iconName);p.prefix&&(o=null),f.iconName=p.iconName||g||f.iconName,f.prefix=p.prefix||f.prefix,f.prefix==="far"&&!K.far&&K.fas&&!d.autoFetchSvg&&(f.prefix="fas")}return f},le());return(t.includes("fa-brands")||t.includes("fab"))&&(l.prefix="fab"),(t.includes("fa-duotone")||t.includes("fad"))&&(l.prefix="fad"),!l.prefix&&s===x&&(K.fass||d.autoFetchSvg)&&(l.prefix="fass",l.iconName=B(l.prefix,l.iconName)||l.iconName),(l.prefix==="fa"||o==="fa")&&(l.prefix=W()||"fas"),l}var pn=function(){function t(){Na(this,t),this.definitions={}}return Pa(t,[{key:"add",value:function(){for(var a=this,n=arguments.length,r=new Array(n),i=0;i<n;i++)r[i]=arguments[i];var o=r.reduce(this._pullDefinitions,{});Object.keys(o).forEach(function(s){a.definitions[s]=u(u({},a.definitions[s]||{}),o[s]),Ut(s,o[s]);var l=st[h][s];l&&Ut(l,o[s]),la()})}},{key:"reset",value:function(){this.definitions={}}},{key:"_pullDefinitions",value:function(a,n){var r=n.prefix&&n.iconName&&n.icon?{0:n}:n;return Object.keys(r).map(function(i){var o=r[i],s=o.prefix,l=o.iconName,f=o.icon,c=f[2];a[s]||(a[s]={}),c.length>0&&c.forEach(function(m){typeof m=="string"&&(a[s][m]=f)}),a[s][l]=f}),a}}]),t}(),Ne=[],J={},Z={},bn=Object.keys(Z);function gn(t,e){var a=e.mixoutsTo;return Ne=t,J={},Object.keys(Z).forEach(function(n){bn.indexOf(n)===-1&&delete Z[n]}),Ne.forEach(function(n){var r=n.mixout?n.mixout():{};if(Object.keys(r).forEach(function(o){typeof r[o]=="function"&&(a[o]=r[o]),Ot(r[o])==="object"&&Object.keys(r[o]).forEach(function(s){a[o]||(a[o]={}),a[o][s]=r[o][s]})}),n.hooks){var i=n.hooks();Object.keys(i).forEach(function(o){J[o]||(J[o]=[]),J[o].push(i[o])})}n.provides&&n.provides(Z)}),a}function Ht(t,e){for(var a=arguments.length,n=new Array(a>2?a-2:0),r=2;r<a;r++)n[r-2]=arguments[r];var i=J[t]||[];return i.forEach(function(o){e=o.apply(null,[e].concat(n))}),e}function q(t){for(var e=arguments.length,a=new Array(e>1?e-1:0),n=1;n<e;n++)a[n-1]=arguments[n];var r=J[t]||[];r.forEach(function(i){i.apply(null,a)})}function z(){var t=arguments[0],e=Array.prototype.slice.call(arguments,1);return Z[t]?Z[t].apply(null,e):void 0}function Gt(t){t.prefix==="fa"&&(t.prefix="fas");var e=t.iconName,a=t.prefix||W();if(e)return e=B(a,e)||e,Ae(ca.definitions,a,e)||Ae(j.styles,a,e)}var ca=new pn,hn=function(){d.autoReplaceSvg=!1,d.observeMutations=!1,q("noAuto")},yn={i2svg:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return R?(q("beforeI2svg",e),z("pseudoElements2svg",e),z("i2svg",e)):Promise.reject("Operation requires a DOM of some kind.")},watch:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},a=e.autoReplaceSvgRoot;d.autoReplaceSvg===!1&&(d.autoReplaceSvg=!0),d.observeMutations=!0,nn(function(){wn({autoReplaceSvgRoot:a}),q("watch",e)})}},xn={icon:function(e){if(e===null)return null;if(Ot(e)==="object"&&e.prefix&&e.iconName)return{prefix:e.prefix,iconName:B(e.prefix,e.iconName)||e.iconName};if(Array.isArray(e)&&e.length===2){var a=e[1].indexOf("fa-")===0?e[1].slice(3):e[1],n=Ct(e[0]);return{prefix:n,iconName:B(n,a)||a}}if(typeof e=="string"&&(e.indexOf("".concat(d.cssPrefix,"-"))>-1||e.match(Da))){var r=It(e.split(" "),{skipLookups:!0});return{prefix:r.prefix||W(),iconName:B(r.prefix,r.iconName)||r.iconName}}if(typeof e=="string"){var i=W();return{prefix:i,iconName:B(i,e)||e}}}},I={noAuto:hn,config:d,dom:yn,parse:xn,library:ca,findIconDefinition:Gt,toHtml:mt},wn=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},a=e.autoReplaceSvgRoot,n=a===void 0?y:a;(Object.keys(j.styles).length>0||d.autoFetchSvg)&&R&&d.autoReplaceSvg&&I.dom.i2svg({node:n})};function Tt(t,e){return Object.defineProperty(t,"abstract",{get:e}),Object.defineProperty(t,"html",{get:function(){return t.abstract.map(function(n){return mt(n)})}}),Object.defineProperty(t,"node",{get:function(){if(R){var n=y.createElement("div");return n.innerHTML=t.html,n.children}}}),t}function kn(t){var e=t.children,a=t.main,n=t.mask,r=t.attributes,i=t.styles,o=t.transform;if(ie(o)&&a.found&&!n.found){var s=a.width,l=a.height,f={x:s/l/2,y:.5};r.style=Et(u(u({},i),{},{"transform-origin":"".concat(f.x+o.x/16,"em ").concat(f.y+o.y/16,"em")}))}return[{tag:"svg",attributes:r,children:e}]}function An(t){var e=t.prefix,a=t.iconName,n=t.children,r=t.attributes,i=t.symbol,o=i===!0?"".concat(e,"-").concat(d.cssPrefix,"-").concat(a):i;return[{tag:"svg",attributes:{style:"display: none;"},children:[{tag:"symbol",attributes:u(u({},r),{},{id:o}),children:n}]}]}function fe(t){var e=t.icons,a=e.main,n=e.mask,r=t.prefix,i=t.iconName,o=t.transform,s=t.symbol,l=t.title,f=t.maskId,c=t.titleId,m=t.extra,p=t.watchable,g=p===void 0?!1:p,A=n.found?n:a,P=A.width,w=A.height,E=r==="fak",k=[d.replacementClass,i?"".concat(d.cssPrefix,"-").concat(i):""].filter(function(F){return m.classes.indexOf(F)===-1}).filter(function(F){return F!==""||!!F}).concat(m.classes).join(" "),O={children:[],attributes:u(u({},m.attributes),{},{"data-prefix":r,"data-icon":i,class:k,role:m.attributes.role||"img",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 ".concat(P," ").concat(w)})},C=E&&!~m.classes.indexOf("fa-fw")?{width:"".concat(P/w*16*.0625,"em")}:{};g&&(O.attributes[V]=""),l&&(O.children.push({tag:"title",attributes:{id:O.attributes["aria-labelledby"]||"title-".concat(c||ft())},children:[l]}),delete O.attributes.title);var N=u(u({},O),{},{prefix:r,iconName:i,main:a,mask:n,maskId:f,transform:o,symbol:s,styles:u(u({},C),m.styles)}),H=n.found&&a.found?z("generateAbstractMask",N)||{children:[],attributes:{}}:z("generateAbstractIcon",N)||{children:[],attributes:{}},G=H.children,jt=H.attributes;return N.children=G,N.attributes=jt,s?An(N):kn(N)}function Pe(t){var e=t.content,a=t.width,n=t.height,r=t.transform,i=t.title,o=t.extra,s=t.watchable,l=s===void 0?!1:s,f=u(u(u({},o.attributes),i?{title:i}:{}),{},{class:o.classes.join(" ")});l&&(f[V]="");var c=u({},o.styles);ie(r)&&(c.transform=Za({transform:r,startCentered:!0,width:a,height:n}),c["-webkit-transform"]=c.transform);var m=Et(c);m.length>0&&(f.style=m);var p=[];return p.push({tag:"span",attributes:f,children:[e]}),i&&p.push({tag:"span",attributes:{class:"sr-only"},children:[i]}),p}function On(t){var e=t.content,a=t.title,n=t.extra,r=u(u(u({},n.attributes),a?{title:a}:{}),{},{class:n.classes.join(" ")}),i=Et(n.styles);i.length>0&&(r.style=i);var o=[];return o.push({tag:"span",attributes:r,children:[e]}),a&&o.push({tag:"span",attributes:{class:"sr-only"},children:[a]}),o}var Mt=j.styles;function Xt(t){var e=t[0],a=t[1],n=t.slice(4),r=Zt(n,1),i=r[0],o=null;return Array.isArray(i)?o={tag:"g",attributes:{class:"".concat(d.cssPrefix,"-").concat(X.GROUP)},children:[{tag:"path",attributes:{class:"".concat(d.cssPrefix,"-").concat(X.SECONDARY),fill:"currentColor",d:i[0]}},{tag:"path",attributes:{class:"".concat(d.cssPrefix,"-").concat(X.PRIMARY),fill:"currentColor",d:i[1]}}]}:o={tag:"path",attributes:{fill:"currentColor",d:i}},{found:!0,width:e,height:a,icon:o}}var Sn={found:!1,width:512,height:512};function Nn(t,e){!Ke&&!d.showMissingIcons&&t&&console.error('Icon with name "'.concat(t,'" and prefix "').concat(e,'" is missing.'))}function Bt(t,e){var a=e;return e==="fa"&&d.styleDefault!==null&&(e=W()),new Promise(function(n,r){if(z("missingIconAbstract"),a==="fa"){var i=fa(t)||{};t=i.iconName||t,e=i.prefix||e}if(t&&e&&Mt[e]&&Mt[e][t]){var o=Mt[e][t];return n(Xt(o))}Nn(t,e),n(u(u({},Sn),{},{icon:d.showMissingIcons&&t?z("missingIconAbstract")||{}:{}}))})}var Ee=function(){},Vt=d.measurePerformance&&dt&&dt.mark&&dt.measure?dt:{mark:Ee,measure:Ee},at='FA "6.4.2"',Pn=function(e){return Vt.mark("".concat(at," ").concat(e," begins")),function(){return ua(e)}},ua=function(e){Vt.mark("".concat(at," ").concat(e," ends")),Vt.measure("".concat(at," ").concat(e),"".concat(at," ").concat(e," begins"),"".concat(at," ").concat(e," ends"))},ce={begin:Pn,end:ua},kt=function(){};function Ce(t){var e=t.getAttribute?t.getAttribute(V):null;return typeof e=="string"}function En(t){var e=t.getAttribute?t.getAttribute(ee):null,a=t.getAttribute?t.getAttribute(ae):null;return e&&a}function Cn(t){return t&&t.classList&&t.classList.contains&&t.classList.contains(d.replacementClass)}function In(){if(d.autoReplaceSvg===!0)return At.replace;var t=At[d.autoReplaceSvg];return t||At.replace}function Tn(t){return y.createElementNS("http://www.w3.org/2000/svg",t)}function jn(t){return y.createElement(t)}function ma(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=e.ceFn,n=a===void 0?t.tag==="svg"?Tn:jn:a;if(typeof t=="string")return y.createTextNode(t);var r=n(t.tag);Object.keys(t.attributes||[]).forEach(function(o){r.setAttribute(o,t.attributes[o])});var i=t.children||[];return i.forEach(function(o){r.appendChild(ma(o,{ceFn:n}))}),r}function _n(t){var e=" ".concat(t.outerHTML," ");return e="".concat(e,"Font Awesome fontawesome.com "),e}var At={replace:function(e){var a=e[0];if(a.parentNode)if(e[1].forEach(function(r){a.parentNode.insertBefore(ma(r),a)}),a.getAttribute(V)===null&&d.keepOriginalSource){var n=y.createComment(_n(a));a.parentNode.replaceChild(n,a)}else a.remove()},nest:function(e){var a=e[0],n=e[1];if(~re(a).indexOf(d.replacementClass))return At.replace(e);var r=new RegExp("".concat(d.cssPrefix,"-.*"));if(delete n[0].attributes.id,n[0].attributes.class){var i=n[0].attributes.class.split(" ").reduce(function(s,l){return l===d.replacementClass||l.match(r)?s.toSvg.push(l):s.toNode.push(l),s},{toNode:[],toSvg:[]});n[0].attributes.class=i.toSvg.join(" "),i.toNode.length===0?a.removeAttribute("class"):a.setAttribute("class",i.toNode.join(" "))}var o=n.map(function(s){return mt(s)}).join(`
`);a.setAttribute(V,""),a.innerHTML=o}};function Ie(t){t()}function da(t,e){var a=typeof e=="function"?e:kt;if(t.length===0)a();else{var n=Ie;d.mutateApproach===za&&(n=$.requestAnimationFrame||Ie),n(function(){var r=In(),i=ce.begin("mutate");t.map(r),i(),a()})}}var ue=!1;function va(){ue=!0}function qt(){ue=!1}var Nt=null;function Te(t){if(xe&&d.observeMutations){var e=t.treeCallback,a=e===void 0?kt:e,n=t.nodeCallback,r=n===void 0?kt:n,i=t.pseudoElementsCallback,o=i===void 0?kt:i,s=t.observeMutationsRoot,l=s===void 0?y:s;Nt=new xe(function(f){if(!ue){var c=W();et(f).forEach(function(m){if(m.type==="childList"&&m.addedNodes.length>0&&!Ce(m.addedNodes[0])&&(d.searchPseudoElements&&o(m.target),a(m.target)),m.type==="attributes"&&m.target.parentNode&&d.searchPseudoElements&&o(m.target.parentNode),m.type==="attributes"&&Ce(m.target)&&~Ua.indexOf(m.attributeName))if(m.attributeName==="class"&&En(m.target)){var p=It(re(m.target)),g=p.prefix,A=p.iconName;m.target.setAttribute(ee,g||c),A&&m.target.setAttribute(ae,A)}else Cn(m.target)&&r(m.target)})}}),R&&Nt.observe(l,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}}function Ln(){Nt&&Nt.disconnect()}function Mn(t){var e=t.getAttribute("style"),a=[];return e&&(a=e.split(";").reduce(function(n,r){var i=r.split(":"),o=i[0],s=i.slice(1);return o&&s.length>0&&(n[o]=s.join(":").trim()),n},{})),a}function zn(t){var e=t.getAttribute("data-prefix"),a=t.getAttribute("data-icon"),n=t.innerText!==void 0?t.innerText.trim():"",r=It(re(t));return r.prefix||(r.prefix=W()),e&&a&&(r.prefix=e,r.iconName=a),r.iconName&&r.prefix||(r.prefix&&n.length>0&&(r.iconName=dn(r.prefix,t.innerText)||se(r.prefix,Wt(t.innerText))),!r.iconName&&d.autoFetchSvg&&t.firstChild&&t.firstChild.nodeType===Node.TEXT_NODE&&(r.iconName=t.firstChild.data)),r}function Rn(t){var e=et(t.attributes).reduce(function(r,i){return r.name!=="class"&&r.name!=="style"&&(r[i.name]=i.value),r},{}),a=t.getAttribute("title"),n=t.getAttribute("data-fa-title-id");return d.autoA11y&&(a?e["aria-labelledby"]="".concat(d.replacementClass,"-title-").concat(n||ft()):(e["aria-hidden"]="true",e.focusable="false")),e}function Fn(){return{iconName:null,title:null,titleId:null,prefix:null,transform:_,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function je(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0},a=zn(t),n=a.iconName,r=a.prefix,i=a.rest,o=Rn(t),s=Ht("parseNodeAttributes",{},t),l=e.styleParser?Mn(t):[];return u({iconName:n,title:t.getAttribute("title"),titleId:t.getAttribute("data-fa-title-id"),prefix:r,transform:_,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:i,styles:l,attributes:o}},s)}var Dn=j.styles;function pa(t){var e=d.autoReplaceSvg==="nest"?je(t,{styleParser:!1}):je(t);return~e.extra.classes.indexOf(Je)?z("generateLayersText",t,e):z("generateSvgReplacementMutation",t,e)}var U=new Set;ne.map(function(t){U.add("fa-".concat(t))});Object.keys(it[h]).map(U.add.bind(U));Object.keys(it[x]).map(U.add.bind(U));U=ct(U);function _e(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!R)return Promise.resolve();var a=y.documentElement.classList,n=function(m){return a.add("".concat(we,"-").concat(m))},r=function(m){return a.remove("".concat(we,"-").concat(m))},i=d.autoFetchSvg?U:ne.map(function(c){return"fa-".concat(c)}).concat(Object.keys(Dn));i.includes("fa")||i.push("fa");var o=[".".concat(Je,":not([").concat(V,"])")].concat(i.map(function(c){return".".concat(c,":not([").concat(V,"])")})).join(", ");if(o.length===0)return Promise.resolve();var s=[];try{s=et(t.querySelectorAll(o))}catch{}if(s.length>0)n("pending"),r("complete");else return Promise.resolve();var l=ce.begin("onTree"),f=s.reduce(function(c,m){try{var p=pa(m);p&&c.push(p)}catch(g){Ke||g.name==="MissingIcon"&&console.error(g)}return c},[]);return new Promise(function(c,m){Promise.all(f).then(function(p){da(p,function(){n("active"),n("complete"),r("pending"),typeof e=="function"&&e(),l(),c()})}).catch(function(p){l(),m(p)})})}function Yn(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;pa(t).then(function(a){a&&da([a],e)})}function $n(t){return function(e){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=(e||{}).icon?e:Gt(e||{}),r=a.mask;return r&&(r=(r||{}).icon?r:Gt(r||{})),t(n,u(u({},a),{},{mask:r}))}}var Wn=function(e){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=a.transform,r=n===void 0?_:n,i=a.symbol,o=i===void 0?!1:i,s=a.mask,l=s===void 0?null:s,f=a.maskId,c=f===void 0?null:f,m=a.title,p=m===void 0?null:m,g=a.titleId,A=g===void 0?null:g,P=a.classes,w=P===void 0?[]:P,E=a.attributes,k=E===void 0?{}:E,O=a.styles,C=O===void 0?{}:O;if(e){var N=e.prefix,H=e.iconName,G=e.icon;return Tt(u({type:"icon"},e),function(){return q("beforeDOMElementCreation",{iconDefinition:e,params:a}),d.autoA11y&&(p?k["aria-labelledby"]="".concat(d.replacementClass,"-title-").concat(A||ft()):(k["aria-hidden"]="true",k.focusable="false")),fe({icons:{main:Xt(G),mask:l?Xt(l.icon):{found:!1,width:null,height:null,icon:{}}},prefix:N,iconName:H,transform:u(u({},_),r),symbol:o,title:p,maskId:c,titleId:A,extra:{attributes:k,styles:C,classes:w}})})}},Un={mixout:function(){return{icon:$n(Wn)}},hooks:function(){return{mutationObserverCallbacks:function(a){return a.treeCallback=_e,a.nodeCallback=Yn,a}}},provides:function(e){e.i2svg=function(a){var n=a.node,r=n===void 0?y:n,i=a.callback,o=i===void 0?function(){}:i;return _e(r,o)},e.generateSvgReplacementMutation=function(a,n){var r=n.iconName,i=n.title,o=n.titleId,s=n.prefix,l=n.transform,f=n.symbol,c=n.mask,m=n.maskId,p=n.extra;return new Promise(function(g,A){Promise.all([Bt(r,s),c.iconName?Bt(c.iconName,c.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(function(P){var w=Zt(P,2),E=w[0],k=w[1];g([a,fe({icons:{main:E,mask:k},prefix:s,iconName:r,transform:l,symbol:f,maskId:m,title:i,titleId:o,extra:p,watchable:!0})])}).catch(A)})},e.generateAbstractIcon=function(a){var n=a.children,r=a.attributes,i=a.main,o=a.transform,s=a.styles,l=Et(s);l.length>0&&(r.style=l);var f;return ie(o)&&(f=z("generateAbstractTransformGrouping",{main:i,transform:o,containerWidth:i.width,iconWidth:i.width})),n.push(f||i.icon),{children:n,attributes:r}}}},Hn={mixout:function(){return{layer:function(a){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=n.classes,i=r===void 0?[]:r;return Tt({type:"layer"},function(){q("beforeDOMElementCreation",{assembler:a,params:n});var o=[];return a(function(s){Array.isArray(s)?s.map(function(l){o=o.concat(l.abstract)}):o=o.concat(s.abstract)}),[{tag:"span",attributes:{class:["".concat(d.cssPrefix,"-layers")].concat(ct(i)).join(" ")},children:o}]})}}}},Gn={mixout:function(){return{counter:function(a){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=n.title,i=r===void 0?null:r,o=n.classes,s=o===void 0?[]:o,l=n.attributes,f=l===void 0?{}:l,c=n.styles,m=c===void 0?{}:c;return Tt({type:"counter",content:a},function(){return q("beforeDOMElementCreation",{content:a,params:n}),On({content:a.toString(),title:i,extra:{attributes:f,styles:m,classes:["".concat(d.cssPrefix,"-layers-counter")].concat(ct(s))}})})}}}},Xn={mixout:function(){return{text:function(a){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=n.transform,i=r===void 0?_:r,o=n.title,s=o===void 0?null:o,l=n.classes,f=l===void 0?[]:l,c=n.attributes,m=c===void 0?{}:c,p=n.styles,g=p===void 0?{}:p;return Tt({type:"text",content:a},function(){return q("beforeDOMElementCreation",{content:a,params:n}),Pe({content:a,transform:u(u({},_),i),title:s,extra:{attributes:m,styles:g,classes:["".concat(d.cssPrefix,"-layers-text")].concat(ct(f))}})})}}},provides:function(e){e.generateLayersText=function(a,n){var r=n.title,i=n.transform,o=n.extra,s=null,l=null;if(Be){var f=parseInt(getComputedStyle(a).fontSize,10),c=a.getBoundingClientRect();s=c.width/f,l=c.height/f}return d.autoA11y&&!r&&(o.attributes["aria-hidden"]="true"),Promise.resolve([a,Pe({content:a.innerHTML,width:s,height:l,transform:i,title:r,extra:o,watchable:!0})])}}},Bn=new RegExp('"',"ug"),Le=[1105920,1112319];function Vn(t){var e=t.replace(Bn,""),a=sn(e,0),n=a>=Le[0]&&a<=Le[1],r=e.length===2?e[0]===e[1]:!1;return{value:Wt(r?e[0]:e),isSecondary:n||r}}function Me(t,e){var a="".concat(Ma).concat(e.replace(":","-"));return new Promise(function(n,r){if(t.getAttribute(a)!==null)return n();var i=et(t.children),o=i.filter(function(G){return G.getAttribute($t)===e})[0],s=$.getComputedStyle(t,e),l=s.getPropertyValue("font-family").match(Ya),f=s.getPropertyValue("font-weight"),c=s.getPropertyValue("content");if(o&&!l)return t.removeChild(o),n();if(l&&c!=="none"&&c!==""){var m=s.getPropertyValue("content"),p=~["Sharp"].indexOf(l[2])?x:h,g=~["Solid","Regular","Light","Thin","Duotone","Brands","Kit"].indexOf(l[2])?ot[p][l[2].toLowerCase()]:$a[p][f],A=Vn(m),P=A.value,w=A.isSecondary,E=l[0].startsWith("FontAwesome"),k=se(g,P),O=k;if(E){var C=vn(P);C.iconName&&C.prefix&&(k=C.iconName,g=C.prefix)}if(k&&!w&&(!o||o.getAttribute(ee)!==g||o.getAttribute(ae)!==O)){t.setAttribute(a,O),o&&t.removeChild(o);var N=Fn(),H=N.extra;H.attributes[$t]=e,Bt(k,g).then(function(G){var jt=fe(u(u({},N),{},{icons:{main:G,mask:le()},prefix:g,iconName:O,extra:H,watchable:!0})),F=y.createElementNS("http://www.w3.org/2000/svg","svg");e==="::before"?t.insertBefore(F,t.firstChild):t.appendChild(F),F.outerHTML=jt.map(function(ka){return mt(ka)}).join(`
`),t.removeAttribute(a),n()}).catch(r)}else n()}else n()})}function qn(t){return Promise.all([Me(t,"::before"),Me(t,"::after")])}function Kn(t){return t.parentNode!==document.head&&!~Ra.indexOf(t.tagName.toUpperCase())&&!t.getAttribute($t)&&(!t.parentNode||t.parentNode.tagName!=="svg")}function ze(t){if(R)return new Promise(function(e,a){var n=et(t.querySelectorAll("*")).filter(Kn).map(qn),r=ce.begin("searchPseudoElements");va(),Promise.all(n).then(function(){r(),qt(),e()}).catch(function(){r(),qt(),a()})})}var Jn={hooks:function(){return{mutationObserverCallbacks:function(a){return a.pseudoElementsCallback=ze,a}}},provides:function(e){e.pseudoElements2svg=function(a){var n=a.node,r=n===void 0?y:n;d.searchPseudoElements&&ze(r)}}},Re=!1,Qn={mixout:function(){return{dom:{unwatch:function(){va(),Re=!0}}}},hooks:function(){return{bootstrap:function(){Te(Ht("mutationObserverCallbacks",{}))},noAuto:function(){Ln()},watch:function(a){var n=a.observeMutationsRoot;Re?qt():Te(Ht("mutationObserverCallbacks",{observeMutationsRoot:n}))}}}},Fe=function(e){var a={size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0};return e.toLowerCase().split(" ").reduce(function(n,r){var i=r.toLowerCase().split("-"),o=i[0],s=i.slice(1).join("-");if(o&&s==="h")return n.flipX=!0,n;if(o&&s==="v")return n.flipY=!0,n;if(s=parseFloat(s),isNaN(s))return n;switch(o){case"grow":n.size=n.size+s;break;case"shrink":n.size=n.size-s;break;case"left":n.x=n.x-s;break;case"right":n.x=n.x+s;break;case"up":n.y=n.y-s;break;case"down":n.y=n.y+s;break;case"rotate":n.rotate=n.rotate+s;break}return n},a)},Zn={mixout:function(){return{parse:{transform:function(a){return Fe(a)}}}},hooks:function(){return{parseNodeAttributes:function(a,n){var r=n.getAttribute("data-fa-transform");return r&&(a.transform=Fe(r)),a}}},provides:function(e){e.generateAbstractTransformGrouping=function(a){var n=a.main,r=a.transform,i=a.containerWidth,o=a.iconWidth,s={transform:"translate(".concat(i/2," 256)")},l="translate(".concat(r.x*32,", ").concat(r.y*32,") "),f="scale(".concat(r.size/16*(r.flipX?-1:1),", ").concat(r.size/16*(r.flipY?-1:1),") "),c="rotate(".concat(r.rotate," 0 0)"),m={transform:"".concat(l," ").concat(f," ").concat(c)},p={transform:"translate(".concat(o/2*-1," -256)")},g={outer:s,inner:m,path:p};return{tag:"g",attributes:u({},g.outer),children:[{tag:"g",attributes:u({},g.inner),children:[{tag:n.icon.tag,children:n.icon.children,attributes:u(u({},n.icon.attributes),g.path)}]}]}}}},zt={x:0,y:0,width:"100%",height:"100%"};function De(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return t.attributes&&(t.attributes.fill||e)&&(t.attributes.fill="black"),t}function tr(t){return t.tag==="g"?t.children:[t]}var er={hooks:function(){return{parseNodeAttributes:function(a,n){var r=n.getAttribute("data-fa-mask"),i=r?It(r.split(" ").map(function(o){return o.trim()})):le();return i.prefix||(i.prefix=W()),a.mask=i,a.maskId=n.getAttribute("data-fa-mask-id"),a}}},provides:function(e){e.generateAbstractMask=function(a){var n=a.children,r=a.attributes,i=a.main,o=a.mask,s=a.maskId,l=a.transform,f=i.width,c=i.icon,m=o.width,p=o.icon,g=Qa({transform:l,containerWidth:m,iconWidth:f}),A={tag:"rect",attributes:u(u({},zt),{},{fill:"white"})},P=c.children?{children:c.children.map(De)}:{},w={tag:"g",attributes:u({},g.inner),children:[De(u({tag:c.tag,attributes:u(u({},c.attributes),g.path)},P))]},E={tag:"g",attributes:u({},g.outer),children:[w]},k="mask-".concat(s||ft()),O="clip-".concat(s||ft()),C={tag:"mask",attributes:u(u({},zt),{},{id:k,maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse"}),children:[A,E]},N={tag:"defs",children:[{tag:"clipPath",attributes:{id:O},children:tr(p)},C]};return n.push(N,{tag:"rect",attributes:u({fill:"currentColor","clip-path":"url(#".concat(O,")"),mask:"url(#".concat(k,")")},zt)}),{children:n,attributes:r}}}},ar={provides:function(e){var a=!1;$.matchMedia&&(a=$.matchMedia("(prefers-reduced-motion: reduce)").matches),e.missingIconAbstract=function(){var n=[],r={fill:"currentColor"},i={attributeType:"XML",repeatCount:"indefinite",dur:"2s"};n.push({tag:"path",attributes:u(u({},r),{},{d:"M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"})});var o=u(u({},i),{},{attributeName:"opacity"}),s={tag:"circle",attributes:u(u({},r),{},{cx:"256",cy:"364",r:"28"}),children:[]};return a||s.children.push({tag:"animate",attributes:u(u({},i),{},{attributeName:"r",values:"28;14;28;28;14;28;"})},{tag:"animate",attributes:u(u({},o),{},{values:"1;0;1;1;0;1;"})}),n.push(s),n.push({tag:"path",attributes:u(u({},r),{},{opacity:"1",d:"M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"}),children:a?[]:[{tag:"animate",attributes:u(u({},o),{},{values:"1;0;0;0;0;1;"})}]}),a||n.push({tag:"path",attributes:u(u({},r),{},{opacity:"0",d:"M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"}),children:[{tag:"animate",attributes:u(u({},o),{},{values:"0;0;1;1;0;0;"})}]}),{tag:"g",attributes:{class:"missing"},children:n}}}},nr={hooks:function(){return{parseNodeAttributes:function(a,n){var r=n.getAttribute("data-fa-symbol"),i=r===null?!1:r===""?!0:r;return a.symbol=i,a}}}},rr=[en,Un,Hn,Gn,Xn,Jn,Qn,Zn,er,ar,nr];gn(rr,{mixoutsTo:I});I.noAuto;I.config;I.library;I.dom;var Kt=I.parse;I.findIconDefinition;I.toHtml;var ir=I.icon;I.layer;I.text;I.counter;var ba={exports:{}},or="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED",sr=or,lr=sr;function ga(){}function ha(){}ha.resetWarningCache=ga;var fr=function(){function t(n,r,i,o,s,l){if(l!==lr){var f=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw f.name="Invariant Violation",f}}t.isRequired=t;function e(){return t}var a={array:t,bigint:t,bool:t,func:t,number:t,object:t,string:t,symbol:t,any:t,arrayOf:e,element:t,elementType:t,instanceOf:e,node:t,objectOf:e,oneOf:e,oneOfType:e,shape:e,exact:e,checkPropTypes:ha,resetWarningCache:ga};return a.PropTypes=a,a};ba.exports=fr();var cr=ba.exports;const b=Aa(cr);function Ye(t,e){var a=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter(function(r){return Object.getOwnPropertyDescriptor(t,r).enumerable})),a.push.apply(a,n)}return a}function Y(t){for(var e=1;e<arguments.length;e++){var a=arguments[e]!=null?arguments[e]:{};e%2?Ye(Object(a),!0).forEach(function(n){Q(t,n,a[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(a)):Ye(Object(a)).forEach(function(n){Object.defineProperty(t,n,Object.getOwnPropertyDescriptor(a,n))})}return t}function Pt(t){"@babel/helpers - typeof";return Pt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Pt(t)}function Q(t,e,a){return e in t?Object.defineProperty(t,e,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[e]=a,t}function ur(t,e){if(t==null)return{};var a={},n=Object.keys(t),r,i;for(i=0;i<n.length;i++)r=n[i],!(e.indexOf(r)>=0)&&(a[r]=t[r]);return a}function mr(t,e){if(t==null)return{};var a=ur(t,e),n,r;if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);for(r=0;r<i.length;r++)n=i[r],!(e.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(t,n)&&(a[n]=t[n])}return a}function Jt(t){return dr(t)||vr(t)||pr(t)||br()}function dr(t){if(Array.isArray(t))return Qt(t)}function vr(t){if(typeof Symbol<"u"&&t[Symbol.iterator]!=null||t["@@iterator"]!=null)return Array.from(t)}function pr(t,e){if(t){if(typeof t=="string")return Qt(t,e);var a=Object.prototype.toString.call(t).slice(8,-1);if(a==="Object"&&t.constructor&&(a=t.constructor.name),a==="Map"||a==="Set")return Array.from(t);if(a==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a))return Qt(t,e)}}function Qt(t,e){(e==null||e>t.length)&&(e=t.length);for(var a=0,n=new Array(e);a<e;a++)n[a]=t[a];return n}function br(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function gr(t){var e,a=t.beat,n=t.fade,r=t.beatFade,i=t.bounce,o=t.shake,s=t.flash,l=t.spin,f=t.spinPulse,c=t.spinReverse,m=t.pulse,p=t.fixedWidth,g=t.inverse,A=t.border,P=t.listItem,w=t.flip,E=t.size,k=t.rotation,O=t.pull,C=(e={"fa-beat":a,"fa-fade":n,"fa-beat-fade":r,"fa-bounce":i,"fa-shake":o,"fa-flash":s,"fa-spin":l,"fa-spin-reverse":c,"fa-spin-pulse":f,"fa-pulse":m,"fa-fw":p,"fa-inverse":g,"fa-border":A,"fa-li":P,"fa-flip":w===!0,"fa-flip-horizontal":w==="horizontal"||w==="both","fa-flip-vertical":w==="vertical"||w==="both"},Q(e,"fa-".concat(E),typeof E<"u"&&E!==null),Q(e,"fa-rotate-".concat(k),typeof k<"u"&&k!==null&&k!==0),Q(e,"fa-pull-".concat(O),typeof O<"u"&&O!==null),Q(e,"fa-swap-opacity",t.swapOpacity),e);return Object.keys(C).map(function(N){return C[N]?N:null}).filter(function(N){return N})}function hr(t){return t=t-0,t===t}function ya(t){return hr(t)?t:(t=t.replace(/[\-_\s]+(.)?/g,function(e,a){return a?a.toUpperCase():""}),t.substr(0,1).toLowerCase()+t.substr(1))}var yr=["style"];function xr(t){return t.charAt(0).toUpperCase()+t.slice(1)}function wr(t){return t.split(";").map(function(e){return e.trim()}).filter(function(e){return e}).reduce(function(e,a){var n=a.indexOf(":"),r=ya(a.slice(0,n)),i=a.slice(n+1).trim();return r.startsWith("webkit")?e[xr(r)]=i:e[r]=i,e},{})}function xa(t,e){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(typeof e=="string")return e;var n=(e.children||[]).map(function(l){return xa(t,l)}),r=Object.keys(e.attributes||{}).reduce(function(l,f){var c=e.attributes[f];switch(f){case"class":l.attrs.className=c,delete e.attributes.class;break;case"style":l.attrs.style=wr(c);break;default:f.indexOf("aria-")===0||f.indexOf("data-")===0?l.attrs[f.toLowerCase()]=c:l.attrs[ya(f)]=c}return l},{attrs:{}}),i=a.style,o=i===void 0?{}:i,s=mr(a,yr);return r.attrs.style=Y(Y({},r.attrs.style),o),t.apply(void 0,[e.tag,Y(Y({},r.attrs),s)].concat(Jt(n)))}var wa=!1;try{wa=!0}catch{}function kr(){if(!wa&&console&&typeof console.error=="function"){var t;(t=console).error.apply(t,arguments)}}function $e(t){if(t&&Pt(t)==="object"&&t.prefix&&t.iconName&&t.icon)return t;if(Kt.icon)return Kt.icon(t);if(t===null)return null;if(t&&Pt(t)==="object"&&t.prefix&&t.iconName)return t;if(Array.isArray(t)&&t.length===2)return{prefix:t[0],iconName:t[1]};if(typeof t=="string")return{prefix:"fas",iconName:t}}function Rt(t,e){return Array.isArray(e)&&e.length>0||!Array.isArray(e)&&e?Q({},t,e):{}}var T=We.forwardRef(function(t,e){var a=t.icon,n=t.mask,r=t.symbol,i=t.className,o=t.title,s=t.titleId,l=t.maskId,f=$e(a),c=Rt("classes",[].concat(Jt(gr(t)),Jt(i.split(" ")))),m=Rt("transform",typeof t.transform=="string"?Kt.transform(t.transform):t.transform),p=Rt("mask",$e(n)),g=ir(f,Y(Y(Y(Y({},c),m),p),{},{symbol:r,title:o,titleId:s,maskId:l}));if(!g)return kr("Could not find icon",f),null;var A=g.abstract,P={ref:e};return Object.keys(t).forEach(function(w){T.defaultProps.hasOwnProperty(w)||(P[w]=t[w])}),Ar(A[0],P)});T.displayName="FontAwesomeIcon";T.propTypes={beat:b.bool,border:b.bool,beatFade:b.bool,bounce:b.bool,className:b.string,fade:b.bool,flash:b.bool,mask:b.oneOfType([b.object,b.array,b.string]),maskId:b.string,fixedWidth:b.bool,inverse:b.bool,flip:b.oneOf([!0,!1,"horizontal","vertical","both"]),icon:b.oneOfType([b.object,b.array,b.string]),listItem:b.bool,pull:b.oneOf(["right","left"]),pulse:b.bool,rotation:b.oneOf([0,90,180,270]),shake:b.bool,size:b.oneOf(["2xs","xs","sm","lg","xl","2xl","1x","2x","3x","4x","5x","6x","7x","8x","9x","10x"]),spin:b.bool,spinPulse:b.bool,spinReverse:b.bool,symbol:b.oneOfType([b.bool,b.string]),title:b.string,titleId:b.string,transform:b.oneOfType([b.string,b.object]),swapOpacity:b.bool};T.defaultProps={border:!1,className:"",mask:null,maskId:null,fixedWidth:!1,inverse:!1,flip:!1,icon:null,listItem:!1,pull:null,pulse:!1,rotation:null,size:null,spin:!1,spinPulse:!1,spinReverse:!1,beat:!1,fade:!1,beatFade:!1,bounce:!1,shake:!1,symbol:!1,title:"",titleId:null,transform:null,swapOpacity:!1};var Ar=xa.bind(null,We.createElement),Ft={prefix:"fas",iconName:"arrow-right",icon:[448,512,[8594],"f061","M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z"]},Or={prefix:"fas",iconName:"phone",icon:[512,512,[128222,128379],"f095","M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"]},Sr={prefix:"fas",iconName:"envelope",icon:[512,512,[128386,9993,61443],"f0e0","M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48H48zM0 176V384c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V176L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z"]},Nr={prefix:"fas",iconName:"paper-plane",icon:[512,512,[61913],"f1d8","M498.1 5.6c10.1 7 15.4 19.1 13.5 31.2l-64 416c-1.5 9.7-7.4 18.2-16 23s-18.9 5.4-28 1.6L284 427.7l-68.5 74.1c-8.9 9.7-22.9 12.9-35.2 8.1S160 493.2 160 480V396.4c0-4 1.5-7.8 4.2-10.7L331.8 202.8c5.8-6.3 5.6-16-.4-22s-15.7-6.4-22-.7L106 360.8 17.7 316.6C7.1 311.3 .3 300.7 0 288.9s5.9-22.8 16.1-28.7l448-256c10.7-6.1 23.9-5.5 34 1.4z"]};/*!
 * Font Awesome Free 7.3.0 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2026 Fonticons, Inc.
 */var Pr={prefix:"fab",iconName:"youtube",icon:[576,512,[61802],"f167","M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zM232.2 337.6l0-162.4 142.7 81.2-142.7 81.2z"]},Er={prefix:"fab",iconName:"github",icon:[512,512,[],"f09b","M216.5 362.5c-66-8-112.5-55.5-112.5-117 0-25 9-52 24-70-6.5-16.5-5.5-51.5 2-66 20-2.5 47 8 63 22.5 19-6 39-9 63.5-9s44.5 3 62.5 8.5c15.5-14 43-24.5 63-22 7 13.5 8 48.5 1.5 65.5 16 19 24.5 44.5 24.5 70.5 0 61.5-46.5 108-113.5 116.5 17 11 28.5 35 28.5 62.5l0 52C323 491.5 335.5 500 350.5 494 441 459.5 512 369 512 257 512 115.5 397 0 255.5 0S0 115.5 0 257c0 111 70.5 203 165.5 237.5 13.5 5 26.5-4 26.5-17.5l0-40c-7 3-16 5-24 5-33 0-52.5-18-66.5-51.5-5.5-13.5-11.5-21.5-23-23-6-.5-8-3-8-6 0-6 10-10.5 20-10.5 14.5 0 27 9 40 27.5 10 14.5 20.5 21 33 21s20.5-4.5 32-16c8.5-8.5 15-16 21-21z"]},Cr={prefix:"fab",iconName:"linkedin",icon:[448,512,[],"f08c","M416 32L31.9 32C14.3 32 0 46.5 0 64.3L0 447.7C0 465.5 14.3 480 31.9 480L416 480c17.6 0 32-14.5 32-32.3l0-383.4C448 46.5 433.6 32 416 32zM135.4 416l-66.4 0 0-213.8 66.5 0 0 213.8-.1 0zM102.2 96a38.5 38.5 0 1 1 0 77 38.5 38.5 0 1 1 0-77zM384.3 416l-66.4 0 0-104c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9l0 105.8-66.4 0 0-213.8 63.7 0 0 29.2 .9 0c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9l0 117.2z"]},Ir={prefix:"fab",iconName:"instagram",icon:[448,512,[],"f16d","M224.3 141a115 115 0 1 0 -.6 230 115 115 0 1 0 .6-230zm-.6 40.4a74.6 74.6 0 1 1 .6 149.2 74.6 74.6 0 1 1 -.6-149.2zm93.4-45.1a26.8 26.8 0 1 1 53.6 0 26.8 26.8 0 1 1 -53.6 0zm129.7 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM399 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"]},Tr={prefix:"fab",iconName:"whatsapp",icon:[448,512,[],"f232","M380.9 97.1c-41.9-42-97.7-65.1-157-65.1-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480 117.7 449.1c32.4 17.7 68.9 27 106.1 27l.1 0c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3 18.6-68.1-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1s56.2 81.2 56.1 130.5c0 101.8-84.9 184.6-186.6 184.6zM325.1 300.5c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8s-14.3 18-17.6 21.8c-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7s-12.5-30.1-17.1-41.2c-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2s-9.7 1.4-14.8 6.9c-5.1 5.6-19.4 19-19.4 46.3s19.9 53.7 22.6 57.4c2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4s4.6-24.1 3.2-26.4c-1.3-2.5-5-3.9-10.5-6.6z"]};const jr=[{label:"LinkedIn",href:"https://www.linkedin.com/in/badr-el-ghazaoui",icon:Cr},{label:"GitHub",href:"https://github.com/BadrrElGhazaoui",icon:Er},{label:"Instagram",href:"https://instagram.com/badr.elghazaoui",icon:Ir},{label:"YouTube",href:"https://www.youtube.com/@Badr-El-Ghazaoui",icon:Pr}],_r=()=>{const[t,e]=me.useState({name:"",email:"",message:""}),[a,n]=me.useState({type:"idle",message:""}),r=o=>{const{name:s,value:l}=o.target;e(f=>({...f,[s]:l}))},i=async o=>{o.preventDefault(),n({type:"loading",message:""});const s="ef5c6983-d2cb-44a3-a451-856bff162892";try{const l=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({access_key:s,name:t.name,email:t.email,message:t.message,subject:`New message from ${t.name} via portfolio`})}),f=await l.json();if(!l.ok||!f.success)throw new Error(f.message||`Request failed (${l.status}).`);e({name:"",email:"",message:""}),n({type:"success",message:"Thanks — your message has been sent."})}catch(l){console.error("Contact form submission failed:",l),n({type:"error",message:"Your message could not be sent. Please email me directly."})}};return v.jsxs("div",{className:"mt-10 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]",children:[v.jsxs(de.aside,{variants:ve("right","tween",.1,.65),className:"contact-intro flex flex-col justify-between rounded-3xl p-7 sm:p-9",children:[v.jsxs("div",{children:[v.jsx("p",{className:"text-xs font-semibold uppercase tracking-[0.2em] text-white/70",children:"Get in touch"}),v.jsx("h3",{className:"mt-4 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl",children:"Let's start a conversation."}),v.jsx("p",{className:"mt-4 max-w-md text-sm leading-7 text-white/70",children:"Have an opportunity, a question, or an idea to share? I'd be glad to hear from you."})]}),v.jsxs("div",{className:"mt-10 space-y-3",children:[v.jsxs("a",{href:"mailto:badr@badrelghazaoui.com",className:"contact-detail",children:[v.jsx("span",{className:"contact-detail-icon",children:v.jsx(T,{icon:Sr})}),v.jsxs("span",{children:[v.jsx("span",{className:"contact-detail-label",children:"Email"}),v.jsx("span",{className:"contact-detail-value",children:"badr@badrelghazaoui.com"})]}),v.jsx(T,{icon:Ft,className:"ml-auto text-sm text-white/60"})]}),v.jsxs("a",{href:"tel:+33776450955",className:"contact-detail",children:[v.jsx("span",{className:"contact-detail-icon",children:v.jsx(T,{icon:Or})}),v.jsxs("span",{children:[v.jsx("span",{className:"contact-detail-label",children:"Phone"}),v.jsx("span",{className:"contact-detail-value",children:"+33 7 76 45 09 55"})]}),v.jsx(T,{icon:Ft,className:"ml-auto text-sm text-white/60"})]}),v.jsxs("a",{href:"https://wa.me/33776450955",target:"_blank",rel:"noopener noreferrer",className:"contact-detail",children:[v.jsx("span",{className:"contact-detail-icon",children:v.jsx(T,{icon:Tr})}),v.jsxs("span",{children:[v.jsx("span",{className:"contact-detail-label",children:"WhatsApp"}),v.jsx("span",{className:"contact-detail-value",children:"Send me a message"})]}),v.jsx(T,{icon:Ft,className:"ml-auto text-sm text-white/60"})]})]}),v.jsxs("div",{className:"mt-9 border-t border-white/15 pt-6",children:[v.jsx("p",{className:"text-xs font-medium uppercase tracking-[0.16em] text-white/60",children:"Find me online"}),v.jsx("div",{className:"mt-4 flex gap-3",children:jr.map(({label:o,href:s,icon:l})=>v.jsx("a",{href:s,target:"_blank",rel:"noopener noreferrer","aria-label":o,className:"contact-social-link",children:v.jsx(T,{icon:l})},o))})]})]}),v.jsxs(de.div,{variants:ve("left","tween",.15,.65),className:"contact-form-card rounded-3xl p-6 sm:p-9",children:[v.jsxs("div",{children:[v.jsx("p",{className:Sa.sectionSubText,children:"Send a message"}),v.jsx("h3",{className:"mt-2 text-2xl font-semibold tracking-tight text-navy sm:text-3xl",children:"How can I help?"}),v.jsx("p",{className:"mt-2 text-sm leading-6 text-secondary",children:"I'll get back to you as soon as I can."})]}),v.jsxs("form",{onSubmit:i,className:"mt-7 flex flex-col gap-5",children:[v.jsxs("div",{className:"grid gap-5 sm:grid-cols-2",children:[v.jsxs("label",{className:"contact-field",children:[v.jsx("span",{children:"Name"}),v.jsx("input",{type:"text",name:"name",value:t.name,onChange:r,placeholder:"Your name",autoComplete:"name",required:!0})]}),v.jsxs("label",{className:"contact-field",children:[v.jsx("span",{children:"Email"}),v.jsx("input",{type:"email",name:"email",value:t.email,onChange:r,placeholder:"you@example.com",autoComplete:"email",required:!0})]})]}),v.jsxs("label",{className:"contact-field",children:[v.jsx("span",{children:"Message"}),v.jsx("textarea",{rows:5,name:"message",value:t.message,onChange:r,placeholder:"Tell me a little about what you have in mind...",required:!0})]}),a.message&&v.jsx("p",{role:a.type==="error"?"alert":"status",className:`text-sm leading-6 ${a.type==="error"?"text-red-700":"text-navy"}`,children:a.message}),v.jsxs("div",{className:"flex flex-col gap-4 border-t border-navy/10 pt-5 sm:flex-row sm:items-center sm:justify-between",children:[v.jsx("p",{className:"text-xs leading-5 text-secondary",children:"Your details are only used to reply to your message."}),v.jsxs("button",{type:"submit",disabled:a.type==="loading",className:"button-primary min-w-[170px] disabled:cursor-wait disabled:opacity-65",children:[v.jsx("span",{children:a.type==="loading"?"Sending...":"Send message"}),v.jsx(T,{icon:Nr,"aria-hidden":"true"})]})]})]})]})]})},Rr=Oa(_r,"contact");export{Rr as default};
