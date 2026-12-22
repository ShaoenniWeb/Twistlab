var Bs=Object.defineProperty;var St=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(r){throw e=[r],r}};var Ft=(i,t)=>{for(var e in t)Bs(i,e,{get:t[e],enumerable:!0})};function Ks(i,t=!0){if(!t)return i;switch(i){case V.Forwards:return V.Backwards;case V.Backwards:return V.Forwards}throw new Error("Invalid input iteration direction.")}function js(i,t){return t===V.Backwards?Array.from(i).reverse():i}function Qs(i){return Array.from(i).reverse()}function be(i,t){return i?parseInt(i,10):t}function ji(i){return new ii().parseAlg(i)}function Js(i){return new ii().parseMove(i)}function to(i){return new ii().parseQuantumMove(i)}function nt(i,t,e){let r=i;return r[Bt]=t,r[Wt]=e,r}function eo(i,t){return Bt in i&&(t[Bt]=i[Bt]),Wt in i&&(t[Wt]=i[Wt]),t}function so(i,t,e){let{styleText:r}=globalThis.process.getBuiltinModule("node:util"),s=e?` ${r(ro,"/* with parse data */")}`:"";return`${i}(${r(io,t)}${s})`}function $i(i,t,e){let r=Bt in e||Wt in e?(Bt in e!=Wt in e&&console.warn("Encountered an alg with start char info but no end char info. `cubing.js` should never produce this by itself."),"with parse data"):"";return so(i,t,r)}function At(i,t){return i instanceof t}function lo(i){return At(i,mt)||At(i,ce)||At(i,dt)||At(i,pt)||At(i,a)||At(i,Pt)||At(i,ht)}function fo(i,t){return i*Math.sign(t.amount)>=0}function co(i,t,e=0){return((i-e)%t+t)%t+e}function ri(i,t,e){let r=new Hi(e),s=Array.from(i.childAlgNodes()),o=[t];function n(){return new x([...s,...o])}function f(c){if(r.cancelPuzzleSpecificModWrap()==="none")return c;let h=r.puzzleSpecificSimplifyOptions()?.quantumMoveOrder;if(!h)return c;let d=h(t.quantum),p;switch(r.cancelPuzzleSpecificModWrap()){case"gravity":{p=-Math.floor((d-(c.amount<0?0:1))/2);break}case"canonical-centered":{p=-Math.floor((d-1)/2);break}case"canonical-positive":{p=0;break}case"preserve-sign":{p=c.amount<0?1-d:0;break}default:throw new Error("Unknown mod wrap")}let y=co(c.amount,d,p);return c.modified({amount:y})}if(r.cancelAny()){let c,h=r.puzzleSpecificSimplifyOptions()?.axis;if(h)c=l=>h.areQuantumMovesSameAxis(t.quantum,l.quantum);else{let l=t.quantum.toString();c=m=>m.quantum.toString()===l}let d=r.cancelQuantum()==="same-direction",p=new Map;p.set(t.quantum.toString(),Math.sign(t.amount));let y;for(y=s.length-1;y>=0;y--){let l=s[y].as(a);if(!l||!c(l))break;let m=l.quantum.toString();if(d){let w=p.get(m);if(w&&!fo(w,l))break;p.set(m,Math.sign(l.amount))}}let u=[...s.splice(y+1),t];if(h)o=h.simplifySameAxisMoves(u,r.cancelPuzzleSpecificModWrap()!=="none");else{let l=u.reduce((m,w)=>m+w.amount,0);if(p.size!==1)throw new Error("Internal error: multiple quantums when one was expected");o=[new a(t.quantum,l)]}}return o=o.map(c=>f(c)).filter(c=>c.amount!==0),n()}function ho(i,t,e){let r=t.as(a);return r?ri(i,r,e):new x([...i.childAlgNodes(),t])}function uo(i,t,e){if(t.is(mt))return i.traverseGrouping(t,e);if(t.is(a))return i.traverseMove(t,e);if(t.is(dt))return i.traverseCommutator(t,e);if(t.is(pt))return i.traverseConjugate(t,e);if(t.is(ht))return i.traversePause(t,e);if(t.is(Pt))return i.traverseNewline(t,e);if(t.is(ce))return i.traverseLineComment(t,e);throw new Error("unknown AlgNode")}function po(i){if(i.is(mt)||i.is(a)||i.is(dt)||i.is(pt)||i.is(ht)||i.is(Pt)||i.is(ce))return i;throw new Error("internal error: expected AlgNode")}function ue(i,t){let e=new i(...t??[]);return e.traverseAlg.bind(e)}function Fi(i){if(!i)return[];if(At(i,x))return i.childAlgNodes();if(typeof i=="string")return ji(i).childAlgNodes();let t=i;if(typeof t[Symbol.iterator]=="function")return t;throw new Error("Invalid AlgNode")}function fe(i){return At(i,x)?i:new x(i)}function go(i,t){return i.is(Pt)||t.is(Pt)||t.as(mt)?.experimentalNISSPlaceholder?"":i.is(ce)&&!t.is(Pt)?`
`:" "}var Ws,Pi,Ot,V,dt,pt,$s,ce,Pt,ht,Hs,Ui,Vs,qs,Zs,Xs,Ys,Bt,Wt,ii,Qi,io,ro,Ye,Je,oo,ti,T,a,no,qe,mt,ao,Hi,he,yo,mo,x,P0,Kt=St(()=>{Ws=!1,Pi=class{is(i){return this instanceof i}as(i){return this instanceof i?this:null}},Ot=class extends Pi{constructor(){super(),Ws&&Object.defineProperty(this,"_debugStr",{get:()=>this.toString()})}get log(){return console.log.bind(console,this)}},V={Forwards:1,Backwards:-1};dt=class Ze extends Ot{#t;#e;constructor(t,e){super(),this.#t=fe(t),this.#e=fe(e)}get A(){return this.#t}get B(){return this.#e}isIdentical(t){let e=t.as(Ze);return!!(e?.A.isIdentical(this.A)&&e?.B.isIdentical(this.B))}invert(){return new Ze(this.#e,this.#t)}*experimentalExpand(t=V.Forwards,e){e??=1/0,e===0?yield t===V.Forwards?this:this.invert():t===V.Forwards?(yield*this.A.experimentalExpand(V.Forwards,e-1),yield*this.B.experimentalExpand(V.Forwards,e-1),yield*this.A.experimentalExpand(V.Backwards,e-1),yield*this.B.experimentalExpand(V.Backwards,e-1)):(yield*this.B.experimentalExpand(V.Forwards,e-1),yield*this.A.experimentalExpand(V.Forwards,e-1),yield*this.B.experimentalExpand(V.Backwards,e-1),yield*this.A.experimentalExpand(V.Backwards,e-1))}toString(t){return`[${this.#t.toString(t)}, ${this.#e.toString(t)}]`}},pt=class Xe extends Ot{#t;#e;constructor(t,e){super(),this.#t=fe(t),this.#e=fe(e)}get A(){return this.#t}get B(){return this.#e}isIdentical(t){let e=t.as(Xe);return!!(e?.A.isIdentical(this.A)&&e?.B.isIdentical(this.B))}invert(){return new Xe(this.#t,this.#e.invert())}*experimentalExpand(t,e){e??=1/0,e===0?yield t===V.Forwards?this:this.invert():(yield*this.A.experimentalExpand(V.Forwards,e-1),yield*this.B.experimentalExpand(t,e-1),yield*this.A.experimentalExpand(V.Backwards,e-1))}toString(t){return`[${this.A.toString(t)}: ${this.B.toString(t)}]`}},$s=class{#t=[];push(i){this.#t.push(i)}experimentalPushAlg(i){for(let t of i.childAlgNodes())this.push(t)}experimentalNumAlgNodes(){return this.#t.length}toAlg(){return new x(this.#t)}reset(){this.#t=[]}},ce=class Bi extends Ot{#t;constructor(t){if(super(),t.includes(`
`)||t.includes("\r"))throw new Error("LineComment cannot contain newline");this.#t=t}get text(){return this.#t}isIdentical(t){let e=t;return t.is(Bi)&&this.#t===e.#t}invert(){return this}*experimentalExpand(t=V.Forwards,e=1/0){yield this}toString(t){return`//${this.#t}`}},Pt=class Wi extends Ot{toString(t){return`
`}isIdentical(t){return t.is(Wi)}invert(){return this}*experimentalExpand(t=V.Forwards,e=1/0){yield this}},ht=class Ki extends Ot{experimentalNISSGrouping;toString(t){return"."}isIdentical(t){return t.is(Ki)}invert(){return this}*experimentalExpand(t=V.Forwards,e=1/0){yield this}},Hs={caretNISSNotationEnabled:!0};Ui=/^(\d+)?('?)/,Vs=/^[_\dA-Za-z]/,qs=/^((([1-9]\d*)-)?([1-9]\d*))?([_A-Za-z]+)/,Zs=/^[^\n]*/,Xs=/^(-?\d+), ?/,Ys=/^(-?\d+)\)/;Bt=Symbol("startCharIndex"),Wt=Symbol("endCharIndex");ii=class{#t="";#e=0;#i=[];parseAlg(i){this.#t=i,this.#e=0;let t=this.parseAlgWithStopping([]);this.mustBeAtEndOfInput();let e=Array.from(t.childAlgNodes());if(this.#i.length>0)for(let n of this.#i.reverse())e.push(n);let r=new x(e),{[Bt]:s,[Wt]:o}=t;return nt(r,s,o),r}parseMove(i){this.#t=i,this.#e=0;let t=this.parseMoveImpl();return this.mustBeAtEndOfInput(),t}parseQuantumMove(i){this.#t=i,this.#e=0;let t=this.parseQuantumMoveImpl();return this.mustBeAtEndOfInput(),t}mustBeAtEndOfInput(){if(this.#e!==this.#t.length)throw new Error("parsing unexpectedly ended early")}parseAlgWithStopping(i){let t=this.#e,e=this.#e,r=new $s,s=!1,o=n=>{if(s)throw new Error(`Unexpected character at index ${n}. Are you missing a space?`)};for(;this.#e<this.#t.length;){let n=this.#e;if(i.includes(this.#t[this.#e]))return nt(r.toAlg(),t,e);if(this.tryConsumeNext(" "))s=!1,r.experimentalNumAlgNodes()===0&&(t=this.#e);else if(Vs.test(this.#t[this.#e])){o(n);let f=this.parseMoveImpl();r.push(f),s=!0,e=this.#e}else if(this.tryConsumeNext("(")){o(n);let f=this.tryRegex(Xs);if(f){let c=f[1],h=this.#e,d=this.parseRegex(Ys),p=nt(new a(new T("U_SQ_"),parseInt(c,10)),n+1,n+1+c.length),y=nt(new a(new T("D_SQ_"),parseInt(d[1],10)),h,this.#e-1),u=nt(new x([p,y]),n+1,this.#e-1);r.push(nt(new mt(u),n,this.#e)),s=!0,e=this.#e}else{let c=this.parseAlgWithStopping([")"]);this.mustConsumeNext(")");let h=this.parseAmount();r.push(nt(new mt(c,h),n,this.#e)),s=!0,e=this.#e}}else if(this.tryConsumeNext("^")){if(!Hs.caretNISSNotationEnabled)throw new Error("Alg contained a caret but caret NISS notation is not enabled.");this.mustConsumeNext("(");let f=this.parseAlgWithStopping([")"]);this.popNext();let c=new mt(f,-1),h=new ht;c.experimentalNISSPlaceholder=h,h.experimentalNISSGrouping=c,this.#i.push(c),r.push(h)}else if(this.tryConsumeNext("[")){o(n);let f=this.parseAlgWithStopping([",",":"]),c=this.popNext(),h=this.parseAlgWithStopping(["]"]);this.mustConsumeNext("]");let d;switch(c){case":":{d=nt(new pt(f,h),n,this.#e),s=!0,e=this.#e;break}case",":{d=nt(new dt(f,h),n,this.#e),s=!0,e=this.#e;break}default:throw new Error("unexpected parsing error")}let p=this.#e,y=this.parseAmount();if(y===1)r.push(d);else{let u=nt(new x([d]),n,p),l=nt(new mt(u,y),n,this.#e);r.push(l)}s=!0,e=this.#e}else if(this.tryConsumeNext(`
`))r.push(nt(new Pt,n,this.#e)),s=!1,e=this.#e;else if(this.tryConsumeNext("/"))if(this.tryConsumeNext("/")){o(n);let[f]=this.parseRegex(Zs);r.push(nt(new ce(f),n,this.#e)),s=!1,e=this.#e}else r.push(nt(new a("_SLASH_"),n,this.#e)),s=!0,e=this.#e;else if(this.tryConsumeNext("."))o(n),r.push(nt(new ht,n,this.#e)),s=!0,e=this.#e;else throw new Error(`Unexpected character: ${this.popNext()}`)}if(this.#e!==this.#t.length)throw new Error("did not finish parsing?");if(i.length>0)throw new Error("expected stopping");return nt(r.toAlg(),t,e)}parseQuantumMoveImpl(){let[,,,i,t,e]=this.parseRegex(qs);return new T(e,be(t,void 0),be(i,void 0))}parseMoveImpl(){let i=this.#e;if(this.tryConsumeNext("/"))return nt(new a("_SLASH_"),i,this.#e);let t=this.parseQuantumMoveImpl(),[e,r]=this.parseAmountAndTrackEmptyAbsAmount(),s=this.parseMoveSuffix();if(s){if(e<0)throw new Error("uh-oh");if((s==="++"||s==="--")&&e!==1)throw new Error("Pochmann ++ or -- moves cannot have an amount other than 1.");if((s==="++"||s==="--")&&!r)throw new Error("Pochmann ++ or -- moves cannot have an amount written as a number.");if((s==="+"||s==="-")&&r)throw new Error("Clock dial moves must have an amount written as a natural number followed by + or -.");s.startsWith("+")&&(t=t.modified({family:`${t.family}_${s==="+"?"PLUS":"PLUSPLUS"}_`})),s.startsWith("-")&&(t=t.modified({family:`${t.family}_${s==="-"?"PLUS":"PLUSPLUS"}_`}),e*=-1)}return nt(new a(t,e),i,this.#e)}parseMoveSuffix(){return this.tryConsumeNext("+")?this.tryConsumeNext("+")?"++":"+":this.tryConsumeNext("-")?this.tryConsumeNext("-")?"--":"-":null}parseAmountAndTrackEmptyAbsAmount(){let i=this.#e,[,t,e]=this.parseRegex(Ui);if(t?.startsWith("0")&&t!=="0")throw new Error(`Error at char index ${i}: An amount can only start with 0 if it's exactly the digit 0.`);return[be(t,1)*(e==="'"?-1:1),!t]}parseAmount(){let i=this.#e,[,t,e]=this.parseRegex(Ui);if(t?.startsWith("0")&&t!=="0")throw new Error(`Error at char index ${i}: An amount number can only start with 0 if it's exactly the digit 0.`);return be(t,1)*(e==="'"?-1:1)}parseRegex(i){let t=i.exec(this.remaining());if(t===null)throw new Error("internal parsing error");return this.#e+=t[0].length,t}tryRegex(i){let t=i.exec(this.remaining());return t===null?null:(this.#e+=t[0].length,t)}remaining(){return this.#t.slice(this.#e)}popNext(){let i=this.#t[this.#e];return this.#e++,i}tryConsumeNext(i){return this.#t[this.#e]===i?(this.#e++,!0):!1}mustConsumeNext(i){let t=this.popNext();if(t!==i)throw new Error(`expected \`${i}\` while parsing, encountered ${t}`);return t}},Qi=Symbol.for("nodejs.util.inspect.custom"),io="green",ro="gray";Ye=2147483647,Je="2^31 - 1",oo=-2147483648,ti=class{quantum;amount;constructor(i,t=1){if(this.quantum=i,this.amount=t,!Number.isInteger(this.amount)||this.amount<oo||this.amount>Ye)throw new Error(`AlgNode amount absolute value must be a non-negative integer below ${Je}.`)}suffix(){let i="",t=Math.abs(this.amount);return t!==1&&(i+=t),this.amount<0&&(i+="'"),i}isIdentical(i){return this.quantum.isIdentical(i.quantum)&&this.amount===i.amount}*experimentalExpand(i,t){let e=Math.abs(this.amount),r=Ks(i,this.amount<0);for(let s=0;s<e;s++)yield*this.quantum.experimentalExpand(r,t)}},T=class ei extends Pi{#t;#e;#i;constructor(t,e,r){if(super(),this.#t=t,this.#e=e??null,this.#i=r??null,Object.freeze(this),this.#e!==null&&(!Number.isInteger(this.#e)||this.#e<1||this.#e>Ye))throw new Error(`QuantumMove inner layer must be a positive integer below ${Je}.`);if(this.#i!==null&&(!Number.isInteger(this.#i)||this.#i<1||this.#i>Ye))throw new Error(`QuantumMove outer layer must be a positive integer below ${Je}.`);if(this.#i!==null&&this.#e!==null&&this.#e<=this.#i)throw new Error("QuantumMove outer layer must be smaller than inner layer.");if(this.#i!==null&&this.#e===null)throw new Error("QuantumMove with an outer layer must have an inner layer")}static fromString(t){return to(t)}modified(t){return new ei(t.family??this.#t,t.innerLayer??this.#e,t.outerLayer??this.#i)}isIdentical(t){let e=t;return t.is(ei)&&this.#t===e.#t&&this.#e===e.#e&&this.#i===e.#i}get family(){return this.#t}get outerLayer(){return this.#i}get innerLayer(){return this.#e}experimentalExpand(){throw new Error("experimentalExpand() cannot be called on a `QuantumMove` directly.")}toString(t){let e=this.#t;return this.#e!==null&&(e=String(this.#e)+e,this.#i!==null&&(e=`${String(this.#i)}-${e}`)),e}},a=class Zt extends Ot{#t;constructor(...t){if(super(),typeof t[0]=="string")if(t[1]??null){this.#t=new ti(T.fromString(t[0]),t[1]);return}else return Zt.fromString(t[0]);this.#t=new ti(t[0],t[1])}isIdentical(t){let e=t.as(Zt);return!!e&&this.#t.isIdentical(e.#t)}invert(){return eo(this,new Zt(this.#t.quantum,this.#i()?this.amount:-this.amount))}*experimentalExpand(t=V.Forwards){t===V.Forwards?yield this:yield this.modified({amount:-this.amount})}get quantum(){return this.#t.quantum}modified(t){return new Zt(this.#t.quantum.modified(t),t.amount??this.amount)}static fromString(t){return Js(t)}get amount(){return this.#t.amount}get family(){return this.#t.quantum.family??void 0}get outerLayer(){return this.#t.quantum.outerLayer??void 0}get innerLayer(){return this.#t.quantum.innerLayer??void 0}#e;#i(){return this.isIdentical(this.#e??=new Zt("_SLASH_"))}toString(t){if(t?.notation!=="LGN"){if(this.#i())return"/";if(this.family.endsWith("_PLUS_"))return this.#t.quantum.toString().slice(0,-6)+Math.abs(this.amount)+(this.amount<0?"-":"+");if(this.family.endsWith("_PLUSPLUS_")){let e=Math.abs(this.amount);return this.#t.quantum.toString().slice(0,-10)+(e===1?"":e)+(this.amount<0?"--":"++")}}return this.#t.quantum.toString(t)+this.#t.suffix()}[Qi](){return $i("Move",JSON.stringify(this.toString()),this)}},no=class{quantumU_SQ_=null;quantumD_SQ_=null;format(i,t){if(t?.notation==="LGN"||i.amount!==1)return null;let e=this.tuple(i);return e?`(${e.map(r=>r.amount).join(", ")})`:null}tuple(i){if(i.amount!==1)return null;this.quantumU_SQ_||=new T("U_SQ_"),this.quantumD_SQ_||=new T("D_SQ_");let t=i.alg;if(t.experimentalNumChildAlgNodes()===2){let[e,r]=t.childAlgNodes();if(e.as(a)?.quantum.isIdentical(this.quantumU_SQ_)&&r.as(a)?.quantum.isIdentical(this.quantumD_SQ_))return[e,r]}return null}},qe=new no,mt=class ae extends Ot{#t;experimentalNISSPlaceholder;constructor(t,e){super();let r=fe(t);this.#t=new ti(r,e)}isIdentical(t){let e=t;return t.is(ae)&&this.#t.isIdentical(e.#t)}get alg(){return this.#t.quantum}get amount(){return this.#t.amount}modified(t){return new ae(t.alg??this.alg,t.amount??this.amount)}get experimentalRepetitionSuffix(){return this.#t.suffix()}invert(){let t=qe.tuple(this);if(t){let[e,r]=t;return new ae(new x([e.invert(),r.invert()]))}return new ae(this.#t.quantum,-this.#t.amount)}*experimentalExpand(t=V.Forwards,e){e??=1/0,e===0?yield t===V.Forwards?this:this.invert():yield*this.#t.experimentalExpand(t,e-1)}static fromString(){throw new Error("unimplemented")}#e(t){let e=this.#t.quantum.toString(t),r=this.alg.childAlgNodes(),{value:s}=r.next();return r.next().done&&(s?.is(dt)||s?.is(pt))?e:`(${e})`}toString(t){return qe.format(this,t)??`${this.#e(t)}${this.#t.suffix()}`}experimentalAsSquare1Tuple(){return qe.tuple(this)}};ao="any-direction",Hi=class{config;constructor(i={}){this.config=i}cancelQuantum(){let{cancel:i}=this.config;return i===!0?ao:i===!1?"none":i?.directional??"none"}cancelAny(){return this.config.cancel&&this.cancelQuantum()!=="none"}cancelPuzzleSpecificModWrap(){let{cancel:i}=this.config;return i===!0||i===!1?"canonical-centered":i?.puzzleSpecificModWrap?i?.puzzleSpecificModWrap:i?.directional==="same-direction"?"preserve-sign":"canonical-centered"}puzzleSpecificSimplifyOptions(){return this.config.puzzleLoader?.puzzleSpecificSimplifyOptions??this.config.puzzleSpecificSimplifyOptions}};he=class{traverseAlgNode(i,t){return uo(this,i,t)}traverseIntoAlgNode(i,t){return po(this.traverseAlgNode(i,t))}};yo=class extends he{#t;#e(){return this.#t??=new Map}#i(i){return{...i,depth:i.depth?i.depth-1:null}}*traverseAlg(i,t){if(t.depth===0){yield*i.childAlgNodes();return}let e=[],r=this.#i(t);for(let s of i.childAlgNodes())for(let o of this.traverseAlgNode(s,r))e=Array.from(ho(new x(e),o,r).childAlgNodes());for(let s of e)yield s}*traverseGrouping(i,t){if(t.depth===0){yield i;return}if(i.amount===0)return;let e=new mt(this.traverseAlg(i.alg,this.#i(t)),i.amount);if(e.alg.experimentalIsEmpty())return;let r=this.#e().get(i);r&&(e.experimentalNISSPlaceholder=r,r.experimentalNISSGrouping=e),yield e}*traverseMove(i,t){yield i}#r(i,t,e){if(i.experimentalNumChildAlgNodes()===1&&t.experimentalNumChildAlgNodes()===1){let r=Array.from(i.childAlgNodes())[0]?.as(a),s=Array.from(t.childAlgNodes())[0]?.as(a);if(!(r&&s))return!1;if(s.quantum.isIdentical(r.quantum)||new Hi(e).puzzleSpecificSimplifyOptions()?.axis?.areQuantumMovesSameAxis(r.quantum,s.quantum))return!0}return!1}*traverseCommutator(i,t){if(t.depth===0){yield i;return}let e=this.#i(t),r=new dt(this.traverseAlg(i.A,e),this.traverseAlg(i.B,e));r.A.experimentalIsEmpty()||r.B.experimentalIsEmpty()||r.A.isIdentical(r.B)||r.A.isIdentical(r.B.invert())||this.#r(r.A,r.B,t)||(yield r)}*traverseConjugate(i,t){if(t.depth===0){yield i;return}let e=this.#i(t),r=new pt(this.traverseAlg(i.A,e),this.traverseAlg(i.B,e));if(!r.B.experimentalIsEmpty()){if(r.A.experimentalIsEmpty()||r.A.isIdentical(r.B)||r.A.isIdentical(r.B.invert())||this.#r(r.A,r.B,t)){yield*i.B.childAlgNodes();return}yield r}}*traversePause(i,t){if(i.experimentalNISSGrouping){let e=new ht;this.#e().set(i.experimentalNISSGrouping,e),yield e}else yield i}*traverseNewline(i,t){yield i}*traverseLineComment(i,t){yield i}},mo=ue(yo);x=class Xt extends Ot{#t;constructor(t){super(),this.#t=Array.from(Fi(t));for(let e of this.#t)if(!lo(e))throw new Error("An alg can only contain alg nodes.")}isIdentical(t){let e=t;if(!t.is(Xt))return!1;let r=Array.from(this.#t),s=Array.from(e.#t);if(r.length!==s.length)return!1;for(let o=0;o<r.length;o++)if(!r[o].isIdentical(s[o]))return!1;return!0}invert(){return new Xt(Qs(Array.from(this.#t).map(t=>t.invert())))}*experimentalExpand(t=V.Forwards,e){e??=1/0;for(let r of js(this.#t,t))yield*r.experimentalExpand(t,e)}expand(t){return new Xt(this.experimentalExpand(V.Forwards,t?.depth??1/0))}*experimentalLeafMoves(){for(let t of this.experimentalExpand())t.is(a)&&(yield t)}concat(t){return new Xt(Array.from(this.#t).concat(Array.from(Fi(t))))}experimentalIsEmpty(){for(let t of this.#t)return!1;return!0}static fromString(t){return ji(t)}units(){return this.childAlgNodes()}*childAlgNodes(){for(let t of this.#t)yield t}experimentalNumUnits(){return this.experimentalNumChildAlgNodes()}experimentalNumChildAlgNodes(){return Array.from(this.#t).length}toString(t){let e="",r=null;for(let s of this.#t){r&&(e+=go(r,s));let o=s.as(ht)?.experimentalNISSGrouping;if(o){if(o.amount!==-1)throw new Error("Invalid NISS Grouping amount!");e+=`^(${o.alg.toString(t)})`}else s.as(mt)?.experimentalNISSPlaceholder||(e+=s.toString(t));r=s}return e}experimentalSimplify(t){return new Xt(mo(this,t??{}))}simplify(t){return this.experimentalSimplify(t)}[Qi](){let t=(()=>{let e=this.toString();return e.includes(`
`)?`\`${e.replaceAll(/(`\$)/g,"\\$1")}\``:JSON.stringify(e)})();return $i("Alg",t,this)}};P0={Sune:new x([new a("R",1),new a("U",1),new a("R",-1),new a("U",1),new a("R",1),new a("U",-2),new a("R",-1)]),AntiSune:new x([new a("R",1),new a("U",2),new a("R",-1),new a("U",-1),new a("R",1),new a("U",-1),new a("R",-1)]),SuneCommutator:new x([new dt(new x([new a("R",1),new a("U",1),new a("R",-2)]),new x([new pt(new x([new a("R",1)]),new x([new a("U",1)]))]))]),Niklas:new x([new a("R",1),new a("U",-1),new a("L",-1),new a("U",1),new a("R",-1),new a("U",-1),new a("L",1),new a("U",1)]),EPerm:new x([new a("x",-1),new dt(new x([new pt(new x([new a("R",1)]),new x([new a("U",-1)]))]),new x([new a("D",1)])),new dt(new x([new pt(new x([new a("R",1)]),new x([new a("U",1)]))]),new x([new a("D",1)])),new a("x",1)]),FURURFCompact:new x([new pt(new x([new a("F",1)]),new x([new dt(new x([new a("U",1)]),new x([new a("R",1)]))]))]),APermCompact:new x([new pt(new x([new a("R",2)]),new x([new dt(new x([new a("F",2)]),new x([new a("R",-1),new a("B",-1),new a("R",1)]))]))]),FURURFMoves:new x([new a("F",1),new a("U",1),new a("R",1),new a("U",-1),new a("R",-1),new a("F",-1)]),TPerm:new x([new a("R",1),new a("U",1),new a("R",-1),new a("U",-1),new a("R",-1),new a("F",1),new a("R",2),new a("U",-1),new a("R",-1),new a("U",-1),new a("R",1),new a("U",1),new a("R",-1),new a("F",-1)]),HeadlightSwaps:new x([new pt(new x([new a("F",1)]),new x([new mt(new x([new dt(new x([new a("R",1)]),new x([new a("U",1)]))]),3)]))]),TriplePause:new x([new ht,new ht,new ht])}});function si(i,t,e){let r={};for(let s of i.orbits){let o=t[s.orbitName],n=e[s.orbitName];if(Le(s.numOrientations,n))r[s.orbitName]=o;else if(Le(s.numOrientations,o))r[s.orbitName]=n;else{let f=new Array(s.numPieces);if(s.numOrientations===1){for(let c=0;c<s.numPieces;c++)f[c]=o.permutation[n.permutation[c]];r[s.orbitName]={permutation:f,orientationDelta:o.orientationDelta}}else{let c=new Array(s.numPieces);for(let h=0;h<s.numPieces;h++)c[h]=(o.orientationDelta[n.permutation[h]]+n.orientationDelta[h])%s.numOrientations,f[h]=o.permutation[n.permutation[h]];r[s.orbitName]={permutation:f,orientationDelta:c}}}}return r}function Vi(i,t,e){let r={};for(let s of i.orbits){let o=t[s.orbitName],n=e[s.orbitName];if(Le(s.numOrientations,n))r[s.orbitName]=o;else{let f=new Array(s.numPieces);if(s.numOrientations===1){for(let h=0;h<s.numPieces;h++)f[h]=o.pieces[n.permutation[h]];let c={pieces:f,orientation:o.orientation};r[s.orbitName]=c}else{let c=new Array(s.numPieces),h=o.orientationMod?new Array(s.numPieces):void 0;for(let p=0;p<s.numPieces;p++){let y=n.permutation[p],u=s.numOrientations;if(o.orientationMod){let l=o.orientationMod[y];h[p]=l,u=l||s.numOrientations}c[p]=(o.orientation[y]+n.orientationDelta[p])%u,f[p]=o.pieces[y]}let d={pieces:f,orientation:c};h&&(d.orientationMod=h),r[s.orbitName]=d}}}return r}function Eo(i){let t=qi.get(i);if(t)return t;let e=new Array(i),r=new Array(i);for(let o=0;o<i;o++)e[o]=o,r[o]=0;let s={permutation:e,orientationDelta:r};return Zi&&(Object.freeze(e),Object.freeze(r),Object.freeze(s)),qi.set(i,s),s}function So(i){let t={};for(let e of i.orbits)t[e.orbitName]=Eo(e.numPieces);return Zi&&Object.freeze(t),t}function Ro(i,t){function e(s,o){let n=s.toString(),f=i.definition.moves[n];if(f)return Jt(i,f,o);let c=i.definition.derivedMoves?.[n];if(c)return Jt(i,i.algToTransformation(c).transformationData,o)}let r=e(t.quantum,t.amount)??e(t,1)??e(t.invert,-1);if(r)return r;throw new Error(`Invalid move for KPuzzle (${i.name()}): ${t}`)}function Le(i,t){t.permutation||console.log(t);let{permutation:e}=t,r=e.length;for(let s=0;s<r;s++)if(e[s]!==s)return!1;if(i>1){let{orientationDelta:s}=t;for(let o=0;o<r;o++)if(s[o]!==0)return!1}return!0}function wo(i,t,e,r={}){for(let s=0;s<i.numPieces;s++)if(!r?.ignorePieceOrientations&&t.orientationDelta[s]!==e.orientationDelta[s]||!r?.ignorePiecePermutation&&t.permutation[s]!==e.permutation[s])return!1;return!0}function Do(i,t,e){for(let r of i.definition.orbits)if(!wo(r,t[r.orbitName],e[r.orbitName]))return!1;return!0}function Co(i,t,e,r={}){for(let s=0;s<i.numPieces;s++)if(!r?.ignorePieceOrientations&&(t.orientation[s]!==e.orientation[s]||(t.orientationMod?.[s]??0)!==(e.orientationMod?.[s]??0))||!r?.ignorePieceIndices&&t.pieces[s]!==e.pieces[s])return!1;return!0}function ko(i,t,e){for(let r of i.definition.orbits)if(!Co(r,t[r.orbitName],e[r.orbitName]))return!1;return!0}function Xi(i,t){let e={};for(let r of i.definition.orbits){let s=t[r.orbitName];if(Le(r.numOrientations,s))e[r.orbitName]=s;else if(r.numOrientations===1){let o=new Array(r.numPieces);for(let n=0;n<r.numPieces;n++)o[s.permutation[n]]=n;e[r.orbitName]={permutation:o,orientationDelta:s.orientationDelta}}else{let o=new Array(r.numPieces),n=new Array(r.numPieces);for(let f=0;f<r.numPieces;f++){let c=s.permutation[f];o[c]=f,n[c]=(r.numOrientations-s.orientationDelta[f]+r.numOrientations)%r.numOrientations}e[r.orbitName]={permutation:o,orientationDelta:n}}}return e}function Jt(i,t,e){if(e===1)return t;if(e<0)return Jt(i,Xi(i,t),-e);if(e===0){let{transformationData:o}=i.identityTransformation();return o}let r=t;e!==2&&(r=Jt(i,t,Math.floor(e/2)));let s=si(i.definition,r,r);return e%2===0?s:si(i.definition,t,s)}function oi(i,t){return t?oi(t,i%t):i}function bo(i,t){let e=1;for(let r of i.orbits){let s=t.transformationData[r.orbitName],o=new Array(r.numPieces);for(let n=0;n<r.numPieces;n++)if(!o[n]){let f=n,c=0,h=0;for(;o[f]=!0,c=c+s.orientationDelta[f],h=h+1,f=s.permutation[f],f!==n;);c!==0&&(h=h*r.numOrientations/oi(r.numOrientations,Math.abs(c))),e=e*h/oi(e,h)}}return e}var Zi,qi,Yt,xo,vo,vt,Rt,de=St(()=>{Kt();Zi=!1,qi=new Map;Yt=class jt{kpuzzle;transformationData;constructor(t,e){this.kpuzzle=t,this.transformationData=e}toJSON(){return{experimentalPuzzleName:this.kpuzzle.name(),transformationData:this.transformationData}}invert(){return new jt(this.kpuzzle,Xi(this.kpuzzle,this.transformationData))}#t;isIdentityTransformation(){return this.#t??=this.isIdentical(this.kpuzzle.identityTransformation())}static experimentalConstructIdentity(t){let e=new jt(t,So(t.definition));return e.#t=!0,e}isIdentical(t){return Do(this.kpuzzle,this.transformationData,t.transformationData)}apply(t){return this.applyTransformation(this.kpuzzle.toTransformation(t))}applyTransformation(t){if(this.kpuzzle!==t.kpuzzle)throw new Error(`Tried to apply a transformation for a KPuzzle (${t.kpuzzle.name()}) to a different KPuzzle (${this.kpuzzle.name()}).`);return this.#t?new jt(this.kpuzzle,t.transformationData):t.#t?new jt(this.kpuzzle,this.transformationData):new jt(this.kpuzzle,si(this.kpuzzle.definition,this.transformationData,t.transformationData))}applyMove(t){return this.applyTransformation(this.kpuzzle.moveToTransformation(t))}applyAlg(t){return this.applyTransformation(this.kpuzzle.algToTransformation(t))}toKPattern(){return vt.fromTransformation(this)}repetitionOrder(){return bo(this.kpuzzle.definition,this)}selfMultiply(t){return new jt(this.kpuzzle,Jt(this.kpuzzle,this.transformationData,t))}};xo=class extends he{traverseAlg(i,t){let e=null;for(let r of i.childAlgNodes())e?e=e.applyTransformation(this.traverseAlgNode(r,t)):e=this.traverseAlgNode(r,t);return e??t.identityTransformation()}traverseGrouping(i,t){let e=this.traverseAlg(i.alg,t);return new Yt(t,Jt(t,e.transformationData,i.amount))}traverseMove(i,t){return t.moveToTransformation(i)}traverseCommutator(i,t){let e=this.traverseAlg(i.A,t),r=this.traverseAlg(i.B,t);return e.applyTransformation(r).applyTransformation(e.invert()).applyTransformation(r.invert())}traverseConjugate(i,t){let e=this.traverseAlg(i.A,t),r=this.traverseAlg(i.B,t);return e.applyTransformation(r).applyTransformation(e.invert())}traversePause(i,t){return t.identityTransformation()}traverseNewline(i,t){return t.identityTransformation()}traverseLineComment(i,t){return t.identityTransformation()}},vo=ue(xo);vt=class Ne{kpuzzle;patternData;constructor(t,e){this.kpuzzle=t,this.patternData=e}toJSON(){return{experimentalPuzzleName:this.kpuzzle.name(),patternData:this.patternData}}static fromTransformation(t){let e=Vi(t.kpuzzle.definition,t.kpuzzle.definition.defaultPattern,t.transformationData);return new Ne(t.kpuzzle,e)}apply(t){return this.applyTransformation(this.kpuzzle.toTransformation(t))}applyTransformation(t){if(t.isIdentityTransformation())return new Ne(this.kpuzzle,this.patternData);let e=Vi(this.kpuzzle.definition,this.patternData,t.transformationData);return new Ne(this.kpuzzle,e)}applyMove(t){return this.applyTransformation(this.kpuzzle.moveToTransformation(t))}applyAlg(t){return this.applyTransformation(this.kpuzzle.algToTransformation(t))}isIdentical(t){return ko(this.kpuzzle,this.patternData,t.patternData)}experimentalToTransformation(){if(!this.kpuzzle.canConvertDefaultPatternToUniqueTransformation())return null;let t={};for(let[e,r]of Object.entries(this.patternData)){let s={permutation:r.pieces,orientationDelta:r.orientation};t[e]=s}return new Yt(this.kpuzzle,t)}experimentalIsSolved(t){if(!this.kpuzzle.definition.experimentalIsPatternSolved)throw new Error("`KPattern.experimentalIsPatternSolved()` is not supported for this puzzle at the moment.");return this.kpuzzle.definition.experimentalIsPatternSolved(this,t)}},Rt=class{definition;experimentalPGNotation;constructor(i,t){this.definition=i,this.experimentalPGNotation=t?.experimentalPGNotation}#t;lookupOrbitDefinition(i){return this.#t||=(()=>{let t={};for(let e of this.definition.orbits)t[e.orbitName]=e;return t})(),this.#t[i]}name(){return this.definition.name}identityTransformation(){return Yt.experimentalConstructIdentity(this)}#e=new Map;moveToTransformation(i){typeof i=="string"&&(i=new a(i));let t=i.toString(),e=this.#e.get(t);if(e)return new Yt(this,e);if(this.experimentalPGNotation){let s=this.experimentalPGNotation.lookupMove(i);if(!s)throw new Error(`could not map to internal move: ${i}`);return this.#e.set(t,s),new Yt(this,s)}let r=Ro(this,i);return this.#e.set(t,r),new Yt(this,r)}algToTransformation(i){return typeof i=="string"&&(i=new x(i)),vo(i,this)}toTransformation(i){return typeof i=="string"?this.algToTransformation(i):i?.is?.(x)?this.algToTransformation(i):i?.is?.(a)?this.moveToTransformation(i):i}defaultPattern(){return new vt(this,this.definition.defaultPattern)}#i;canConvertDefaultPatternToUniqueTransformation(){return this.#i??=(()=>{for(let i of this.definition.orbits){let t=new Array(i.numPieces).fill(!1);for(let e of this.definition.defaultPattern[i.orbitName].pieces)t[e]=!0;for(let e of t)if(!e)return!1}return!0})()}}});var ye={};Ft(ye,{EXPERIMENTAL_PUZZLE_BASE_SHAPES:()=>dn,EXPERIMENTAL_PUZZLE_CUT_TYPES:()=>pn,ExperimentalPGNotation:()=>En,PuzzleGeometry:()=>wr,Quat:()=>Z,getPG3DNamedPuzzles:()=>hn,getPuzzleDescriptionString:()=>un,getPuzzleGeometryByDesc:()=>Rr,getPuzzleGeometryByName:()=>yn,parsePuzzleDescription:()=>Sr,schreierSims:()=>Er});function No(){return{4:{F:M.Green,D:M.Yellow,L:M.Red,R:M.Blue},6:{U:M.White,F:M.Green,R:M.Red,D:M.Yellow,B:M.Blue,L:M.Orange},8:{U:M.White,F:M.Green,R:M.Red,D:M.Yellow,BB:M.Blue,L:M.Purple,BL:M.Orange,BR:M.MediumGray},12:{U:M.White,F:M.DarkGreen,R:M.Red,C:M.Cream,A:M.Aqua,L:M.Purple,E:M.Pink,BF:M.Lime,BR:M.BoldBlue,BL:M.Yellow,I:M.Orange,D:M.MediumGray},20:{R:M.Yellow,C:M.Cerise,F:M.DarkGreen,E:M.DarkGray,L:M.Purple,U:M.White,A:M.Teal,G:M.Red,I:M.Brown,S:M.Lavender,H:M.Aqua,J:M.SeaGreen,B:M.Green,K:M.Cream,D:M.LightGray,M:M.Pink,O:M.harcoal,P:M.Orange,N:M.Burgundy,Q:M.BoldBlue}}}function Fo(i,t){let e={...i,moves:{}};for(let[r,s]of Object.entries(i.moves)){let o=r,n="";["v","w"].includes(r.at(-1))&&(o=r.slice(0,-1),n=r.slice(-1));let f=t.notationToExternal(a.fromString(o));if(!f)continue;let c=f+n;if(!c)throw new Error(`Missing external move name for: ${r.toString()}`);e.moves[c.toString()]=s}return e}function zt(i){return Bo[i]??=new Array(i).fill(0)}function Mt(i){return Wo[i]??=zt(i).map((t,e)=>e)}function Ko(i){return new pe(Mt(i))}function jo(i){let t=BigInt(1);for(;i>1;)t*=BigInt(i),i--;return t}function Qo(i,t){if(i>t){let e=i;i=t,t=e}for(;i>0;){let e=t%i;t=i,i=e}return t}function hr(i,t){return i/Qo(i,t)*t}function _e(i,t){let e=a.fromString(t),r=i.notationToExternal(e);return r===null||e===r?t:r.toString()}function Ho(i,t){let e=i.moveOps.length;if(e>30)throw new Error("Canon info too big for bitmask");let r=[],s=[];for(let n=0;n<e;n++){let f=i.moveOps[n];r.push(f.order());let c=0;for(let h=0;h<e;h++){if(h===n)continue;let d=i.moveOps[h];f.compose(d).equal(d.compose(f))&&(c|=1<<h)}s.push(c)}let o={};o[0]=1;for(let n=0;n<100;n++){let f=0,c={},h=0;for(let d in o){let p=+d,y=o[p];f+=y,h++;for(let u=0;u<r.length;u++)if((p>>u&1)===0&&(p&s[u]&(1<<u)-1)===0){let l=p&s[u]|1<<u;c[l]===void 0&&(c[l]=0),c[l]+=(r[u]-1)*y}}t(`${n}: canonseq ${f} states ${h}`),o=c}}function ci(i){let t=new Z(0,0,0,0);for(let e=0;e<i.length;e++)t=t.sum(i[e]);return t.smul(1/i.length)}function Vo(i,t,e,r){let s=r[i].intersect3(r[t],r[e]);if(!s)return s;for(let o=0;o<r.length;o++)if(o!==i&&o!==t&&o!==e){let n=r[o].b*s.b+r[o].c*s.c+r[o].d*s.d;if(r[o].a>0&&n>r[o].a||r[o].a<0&&n<r[o].a)return!1}return s}function qo(){let i=Math.sqrt(.5);return[new Z(i,i,0,0),new Z(i,0,i,0)]}function Zo(){return[new Z(.5,.5,.5,.5),new Z(.5,.5,.5,-.5)]}function Xo(){let i=2*Math.PI/10,t=.5+.3*Math.sqrt(5),e=.5+.1*Math.sqrt(5),r=Math.sqrt(t*t+e*e);return t/=r,e/=r,[new Z(Math.cos(i),t*Math.sin(i),e*Math.sin(i),0),new Z(.5,.5,.5,.5)]}function Yo(){let i=.16666666666666666+Math.sqrt(5)/6,t=2/3+Math.sqrt(5)/3,e=Math.sqrt(i*i+t*t);i/=e,t/=e;let r=2*Math.PI/6;return[new Z(Math.cos(r),i*Math.sin(r),t*Math.sin(r),0),new Z(Math.cos(r),-i*Math.sin(r),t*Math.sin(r),0)]}function Jo(){let i=Math.sqrt(.5);return[new Z(.5,.5,.5,.5),new Z(i,0,0,i)]}function tn(i){let t=[new Z(1,0,0,0)];for(let e=0;e<t.length;e++)for(let r=0;r<i.length;r++){let s=i[r].mul(t[e]),o=s.smul(-1),n=!1;for(let f=0;f<t.length;f++)if(s.dist(t[f])<Ie||o.dist(t[f])<Ie){n=!0;break}n||t.push(s)}return t}function lr(i,t){let e=[],r=[];for(let s=0;s<t.length;s++){let o=i.rotateplane(t[s]),n=!1;for(let f=0;f<e.length;f++)if(o.dist(e[f])<Ie){n=!0;break}n||(e.push(o),r.push(t[s]))}return r}function ar(i){let t=[];for(let e=1;e<i.length;e++)for(let r=e+1;r<i.length;r++){let s=Vo(0,e,r,i);if(s){let o=!1;for(let n=0;n<t.length;n++)if(s.dist(t[n])<Ie){o=!0;break}o||t.push(s)}}for(;;){let e=!1;for(let r=0;r<t.length;r++){let s=(r+1)%t.length;if(i[0].dot(t[r].cross(t[s]))<0){let o=t[r];t[r]=t[s],t[s]=o,e=!0}}if(!e)break}return t}function Er(i,t){let e=i[0].permutation.length,r=Ko(e),s=[],o=[],n=[],f=[],c=[];function h(u){for(let l=u.permutation.length-1;l>=0;l--){let m=u.permutation[l];if(m!==l){if(!s[l][m])return!1;u=u.multiply(o[l][m])}}return!0}function d(u,l,m){f[u].push(l),c[u].push(m);for(let w=0;w<s[u].length;w++)s[u][w]&&p(u,s[u][w].multiply(l),m+n[u][w])}function p(u,l,m){let w=l.permutation[u];if(!s[u][w]){s[u][w]=l,o[u][w]=l.invert(),n[u][w]=m;for(let R=0;R<f[u].length;R++)p(u,l.multiply(f[u][R]),m+c[u][R]);return}let C=l.multiply(o[u][w]);h(C)||d(u-1,C,m+n[u][w])}function y(){s=[],o=[],f=[],n=[],c=[];for(let m=0;m<e;m++)s.push([]),o.push([]),n.push([]),f.push([]),c.push([]),s[m][m]=r,o[m][m]=r,n[m][m]=0;let u=0,l=BigInt(1);for(let m=0;m<i.length;m++){d(e-1,i[m],1),l=BigInt(1);let w=0,C=0,R=[],k=new en;for(let D=0;D<e;D++){let O=0,j=0;for(let K=0;K<e;K++)s[D][K]&&(O++,j+=n[D][K],D!==K&&u++);w+=f[D].length,l*=BigInt(O),O>1&&k.multiply(O);let st=j/O;R.push(st),C+=st}t(`${m}: sz ${l} T ${w} sol ${C} none ${u} mults ${k.toString()}`)}return l}return y()}function sn(i,t){let e=[];for(let r of i)for(let s of t)e.push(s.rotate(r));return e}function ln(){return{4:[["F","D","L","R"]],6:[["F","D","L","U","R"],["R","F","","B",""]],8:[["F","D","L","R"],["D","F","BR",""],["BR","D","","BB"],["BB","BR","U","BL"]],12:[["U","F","","","",""],["F","U","R","C","A","L"],["R","F","","","E",""],["E","R","","BF","",""],["BF","E","BR","BL","I","D"]],20:[["R","C","F","E"],["F","R","L","U"],["L","F","A",""],["E","R","G","I"],["I","E","S","H"],["S","I","J","B"],["B","S","K","D"],["K","B","M","O"],["O","K","P","N"],["P","O","Q",""]]}}function cn(){return{4:[["FLR",[0,1,0]],["F",[0,0,1]]],6:[["U",[0,1,0]],["F",[0,0,1]]],8:[["U",[0,1,0]],["F",[0,0,1]]],12:[["U",[0,1,0]],["F",[0,0,1]]],20:[["GUQMJ",[0,1,0]],["F",[0,0,1]]]}}function Ae(i,t){for(let e=0;e<i.length;e++)if(i[e][0].dist(t)<Y)return e;throw Error("Element not found")}function hn(){return mi}function un(i){return mi[i]}function Sr(i){let t=i.split(/ /).filter(Boolean);if(t.length%2===0)return null;let e=t[0];if(e!=="o"&&e!=="c"&&e!=="i"&&e!=="d"&&e!=="t")return null;let r=[];for(let s=1;s<t.length;s+=2){if(t[s]!=="f"&&t[s]!=="v"&&t[s]!=="e")return null;r.push({cutType:t[s],distance:parseFloat(t[s+1])})}return{shape:e,cuts:r}}function Rr(i,t={}){let e=Sr(i);if(e===null)throw Error("Could not parse the puzzle description");let r=new wr(e,Object.assign({},{allMoves:!0},t));return r.allstickers(),r.genperms(),r}function yn(i,t){return Rr(mi[i],t)}function mn(i,t,e){let r=!1;e-t[1]<t[0]&&(i=[i[2],i[3],i[0],i[1]],t=[e-t[1],e-t[0]],r=!0);let s=i[0],o="";if(t[0]===0&&t[1]===e)s=`${s}v`;else if(t[0]===t[1])t[1]>0&&(o=String(t[1]+1));else if(t[0]===0)s=s.toLowerCase(),t[1]>1&&(o=String(t[1]+1));else throw Error(`We only support slice and outer block moves right now. ${t}`);return[o+s,r]}function gn(i,t){let e=[],r=0;for(;r<i.length;){r>0&&r<i.length&&i[r]==="_"&&r++;let s="";for(let o of t)i.substr(r).startsWith(o[1])&&o[1].length>s.length&&(s=o[1]);if(s!=="")e.push(s),r+=s.length;else throw Error(`Could not split ${i} into face names.`)}return e}function Me(i,t){return[i.b/t,-i.c/t,i.d/t]}function hi(i,t){let e=[],r=i.length;for(let s=0;s<r;s++){let o=Me(i.get(r-s-1),t);e[3*s]=o[0],e[3*s+1]=o[1],e[3*s+2]=o[2]}return e}var M,ni,Yi,Lo,Ao,fr,Oo,zo,Mo,Ji,tr,er,cr,_o,ir,li,rr,Io,ai,sr,To,fi,or,Go,Uo,Po,Bo,Wo,pe,ui,$o,ur,te,pr,yr,mr,nr,Qt,Z,Ie,mi,en,di,rn,Y,on,nn,an,fn,dn,pn,wr,En,me=St(()=>{Kt();M={White:"#ffffff",Orange:"#ff8000",Green:"#44ee00",Red:"#ff0000",Blue:"#2266ff",Yellow:"#f4f400",LightGray:"#aaaaaa",MediumGray:"#888888",DarkGray:"#5c5c5c",Purple:"#8800dd",Cream:"#e8d0a0",Pink:"#ff66cc",BoldBlue:"#0000ff",Aqua:"#3399ff",DarkGreen:"#008800",Lime:"#99ff00",Teal:"#007a89",Brown:"#7d3b11",Lavender:"#b9a1ff",SeaGreen:"#5ec4b6",harcoal:"#292929",Burgundy:"#980000",Cerise:"#d41f69"};ni=class{prefixFree=!0;gripnames=[];facenames;constructor(i,t){this.facenames=i,t&&(this.gripnames=t);for(let e=0;this.prefixFree&&e<i.length;e++)for(let r=0;this.prefixFree&&r<i.length;r++)e!==r&&i[e].startsWith(i[r])&&(this.prefixFree=!1)}setGripNames(i){this.gripnames=i}splitByFaceNames(i){let t=[],e=0;for(;e<i.length;){e>0&&e<i.length&&i[e]==="_"&&e++;let r=-1;for(let s=0;s<this.facenames.length;s++)i.substr(e).startsWith(this.facenames[s])&&(r<0||this.facenames[s].length>this.facenames[r].length)&&(r=s);if(r>=0)t.push(r),e+=this.facenames[r].length;else throw new Error(`Could not split ${i} into face names.`)}return t}joinByFaceIndices(i){let t="",e=[];for(let r=0;r<i.length;r++)e.push(t),e.push(this.facenames[i[r]]),this.prefixFree||(t="_");return e.join("")}spinmatch(i,t){if(i===t)return!0;try{let e=this.splitByFaceNames(i),r=this.splitByFaceNames(t);if(e.length!==r.length&&e.length<3)return!1;for(let s=0;s<e.length;s++){for(let n=0;n<s;n++)if(e[s]===e[n])return!1;let o=!1;for(let n=0;n<r.length;n++)if(e[s]===r[n]){o=!0;break}if(!o)return!1}return!0}catch{return!1}}spinmatchv(i,t){return i.endsWith("v")&&t.endsWith("v")?this.spinmatch(i.slice(0,i.length-1),t.slice(0,t.length-1)):this.spinmatch(i,t)}unswizzle(i){(i.endsWith("v")||i.endsWith("w"))&&i[0]<="Z"&&(i=i.slice(0,i.length-1));let t=i.toUpperCase();for(let e=0;e<this.gripnames.length;e++){let r=this.gripnames[e];if(this.spinmatch(t,r))return r}return i}},Yi=class{internalNames;externalNames;constructor(i,t){this.internalNames=i,this.externalNames=t}convertString(i,t,e){let r="";(i.endsWith("v")||i.endsWith("v"))&&i<="_"&&(r=i.slice(i.length-1),i=i.slice(0,i.length-1));let s=i.toUpperCase(),o=!1;return i!==s&&(o=!0,i=s),i=e.joinByFaceIndices(t.splitByFaceNames(i)),o&&(i=i.toLowerCase()),i+r}convert(i,t,e){let r=i.family,s=this.convertString(r,t,e);return r===s?i:new a(new T(s,i.innerLayer,i.outerLayer),i.amount)}notationToInternal(i){return this.convert(i,this.externalNames,this.internalNames)}notationToExternal(i){return this.convert(i,this.internalNames,this.externalNames)}},Lo=class{child;sw;constructor(i,t){this.child=i,this.sw=t}notationToInternal(i){return i.family==="T"&&i.innerLayer===void 0&&i.outerLayer===void 0?new a(new T("FLRv",i.innerLayer,i.outerLayer),i.amount):this.child.notationToInternal(i)}notationToExternal(i){let t=i.family;return t.length>0&&t[t.length-1]==="v"&&(t=t.substring(0,t.length-1)),this.sw.spinmatch(t,"FLUR")?new a(new T("T",i.innerLayer,i.outerLayer),i.amount):this.child.notationToExternal(i)}},Ao=class{child;constructor(i){this.child=i}notationToInternal(i){if(i.innerLayer===void 0&&i.outerLayer===void 0){if(Math.abs(i.amount)===1){if(i.family==="R++")return new a(new T("L",3,2),-2*i.amount);if(i.family==="R--")return new a(new T("L",3,2),2*i.amount);if(i.family==="D++")return new a(new T("U",3,2),-2*i.amount);if(i.family==="D--")return new a(new T("U",3,2),2*i.amount);if(i.family==="R_PLUSPLUS_")return new a(new T("L",3,2),-2*i.amount);if(i.family==="D_PLUSPLUS_")return new a(new T("U",3,2),-2*i.amount)}if(i.family==="y")return new a("Uv",i.amount);if(i.family==="x"&&Math.abs(i.amount)===2)return new a("ERv",i.amount/2)}return this.child.notationToInternal(i)}notationToExternal(i){return i.family==="ERv"&&Math.abs(i.amount)===1?new a(new T("x",i.innerLayer,i.outerLayer),i.amount*2):i.family==="ILv"&&Math.abs(i.amount)===1?new a(new T("x",i.innerLayer,i.outerLayer),-i.amount*2):i.family==="Uv"?new a(new T("y",i.innerLayer,i.outerLayer),i.amount):i.family==="Dv"?new a("y",-i.amount):this.child.notationToExternal(i)}},fr=class{notationToInternal(i){return i}notationToExternal(i){return i}},Oo=class{slices;constructor(i){this.slices=i}notationToInternal(i){let t=i.family;return i.innerLayer||i.outerLayer||(t==="x"?i=new a("Rv",i.amount):t==="y"?i=new a("Uv",i.amount):t==="z"&&(i=new a("Fv",i.amount)),(this.slices&1)===1&&(t==="E"?i=new a(new T("D",(this.slices+1)/2),i.amount):t==="M"?i=new a(new T("L",(this.slices+1)/2),i.amount):t==="S"&&(i=new a(new T("F",(this.slices+1)/2),i.amount))),this.slices>2&&(t==="e"?i=new a(new T("D",this.slices-1,2),i.amount):t==="m"?i=new a(new T("L",this.slices-1,2),i.amount):t==="s"&&(i=new a(new T("F",this.slices-1,2),i.amount)))),i}notationToExternal(i){let t=i.family;if(!(i.innerLayer||i.outerLayer)){if(t==="Rv")return new a("x",i.amount);if(t==="Uv")return new a("y",i.amount);if(t==="Fv")return new a("z",i.amount);if(t==="Lv")return new a("x",-i.amount);if(t==="Dv")return new a("y",-i.amount);if(t==="Bv")return new a("z",-i.amount)}return i}},zo={U:"frl",L:"fld",R:"fdr",B:"dlr",u:"FRL",l:"FLD",r:"FDR",b:"DLR",Uv:"FRLv",Lv:"FLDv",Rv:"FDRv",Bv:"DLRv",D:"D",F:"F",BL:"L",BR:"R"},Mo={U:"FRL",L:"FLD",R:"FDR",B:"DLR",u:"frl",l:"fld",r:"fdr",b:"dlr",Uv:"FRLv",Lv:"FLDv",Rv:"FDRv",Bv:"DLRv",D:"D",F:"F",BL:"L",BR:"R",d:"d",f:"f",bl:"l",br:"r"},Ji={U:"FRL",L:"FLD",R:"FDR",B:"DLR"},tr=new T("y"),er=new T("Dv"),cr=class{wcaHack=!1;map=zo;child;constructor(i){this.child=i}notationToInternal(i){if(this.wcaHack&&i.innerLayer===2&&i.outerLayer===null){let e=Ji[i.family];if(e)return new a(new T(e,i.innerLayer,i.outerLayer),i.amount)}let t=this.map[i.family];return t?new a(new T(t,i.innerLayer,i.outerLayer),i.amount):tr.isIdentical(i.quantum)?new a(er,-i.amount):null}notationToExternal(i){if(this.wcaHack&&i.innerLayer===2&&i.outerLayer===null){for(let[t,e]of Object.entries(Ji))if(this.child.spinmatch(i.family,e))return new a(new T(t,i.innerLayer,i.outerLayer),i.amount)}for(let[t,e]of Object.entries(this.map))if(this.child.spinmatch(i.family,e))return new a(new T(t,i.innerLayer,i.outerLayer),i.amount);return er.isIdentical(i.quantum)?new a(tr,-i.amount):null}},_o=class extends cr{wcaHack=!0;constructor(i){super(i),this.map=Mo}},ir={U:"UBL",UL:"ULF",F:"UFR",UR:"URB",B:"DBL",D:"DFR",L:"DLF",R:"DRB",Uv:"UBLv",ULv:"ULFv",Fv:"UFRv",URv:"URBv",Bv:"DBLv",Dv:"DFRv",Lv:"DLFv",Rv:"DRBv"},li=new T("x"),rr=new T("Rv"),Io=new T("Lv"),ai=new T("y"),sr=new T("Uv"),To=new T("Dv"),fi=new T("z"),or=new T("Fv"),Go=new T("Bv"),Uo=class{child;constructor(i){this.child=i}notationToInternal(i){if(i.innerLayer||i.outerLayer)return null;let t=ir[i.family];return t?new a(new T(t,i.outerLayer,i.innerLayer),i.amount):li.isIdentical(i.quantum)?new a(rr,i.amount):ai.isIdentical(i.quantum)?new a(sr,i.amount):fi.isIdentical(i.quantum)?new a(or,i.amount):null}notationToExternal(i){for(let[t,e]of Object.entries(ir))if(this.child.spinmatchv(i.family,e))return new a(new T(t,i.innerLayer,i.outerLayer),i.amount);return rr.isIdentical(i.quantum)?new a(li,i.amount):Io.isIdentical(i.quantum)?new a(li,-i.amount):sr.isIdentical(i.quantum)?new a(ai,i.amount):To.isIdentical(i.quantum)?new a(ai,-i.amount):or.isIdentical(i.quantum)?new a(fi,i.amount):Go.isIdentical(i.quantum)?new a(fi,-i.amount):null}};Po=class{verbosity=0;allMoves=!1;outerBlockMoves=!1;vertexMoves=!1;addRotations=!1;moveList=null;fixedOrientation=!1;fixedPieceType=null;orientCenters=!1;includeCornerOrbits=!0;includeCenterOrbits=!0;includeEdgeOrbits=!0;excludeOrbits=[];optimizeOrbits=!1;grayCorners=!1;grayCenters=!1;grayEdges=!1;puzzleOrientation=null;puzzleOrientations=null;scrambleAmount=0;constructor(i={}){let t=Object.fromEntries(Object.entries(i).filter(([e,r])=>typeof r<"u"));Object.assign(this,t)}},Bo=[],Wo=[];pe=class Oe{permutation;constructor(t){this.permutation=t}get length(){return this.permutation.length}toString(){return`Perm[${this.permutation.join(" ")}]`}multiply(t){let e=Array(this.length);for(let r=0;r<this.length;r++)e[r]=t.permutation[this.permutation[r]];return new Oe(e)}rightMultiply(t){let e=Array(this.length);for(let r=0;r<this.length;r++)e[r]=this.permutation[t.permutation[r]];return new Oe(e)}invert(){let t=Array(this.length);for(let e=0;e<this.length;e++)t[this.permutation[e]]=e;return new Oe(t)}compare(t){for(let e=0;e<this.length;e++)if(this.permutation[e]!==t.permutation[e])return this.permutation[e]-t.permutation[e];return 0}toGap(){let t=[],e=new Array(this.length);for(let r=0;r<this.permutation.length;r++){if(e[r]||this.permutation[r]===r)continue;let s=[];for(let o=this.permutation[r];!e[o];o=this.permutation[o])s.push(1+o),e[o]=!0;t.push(`(${s.reverse().join(",")})`)}return t.join("")}toMathematica(){let t=[],e=new Array(this.length);for(let r=0;r<this.permutation.length;r++){if(e[r]||this.permutation[r]===r)continue;let s=[];for(let o=this.permutation[r];!e[o];o=this.permutation[o])s.push(1+o),e[o]=!0;t.push(`{${s.reverse().join(",")}}`)}return`Cycles[{${t.join(",")}}]`}order(){let t=1,e=new Array(this.length);for(let r=0;r<this.permutation.length;r++){if(e[r]||this.permutation[r]===r)continue;let s=0;for(let o=r;!e[o];o=this.permutation[o])s++,e[o]=!0;t=hr(t,s)}return t}},ui=class{numPieces;numOrientations;constructor(i,t){this.numPieces=i,this.numOrientations=t}reassemblySize(){return jo(this.numPieces)*BigInt(this.numOrientations)**BigInt(this.numPieces)}},$o=0;ur=class dr{orbitNames;orbitDefs;solved;moveNames;moveOps;isRotation;forceNames;constructor(t,e,r,s,o,n,f){this.orbitNames=t,this.orbitDefs=e,this.solved=r,this.moveNames=s,this.moveOps=o,this.isRotation=n,this.forceNames=f}toKTransformationData(t){let e={};for(let r=0;r<this.orbitNames.length;r++)e[this.orbitNames[r]]=t.orbits[r].toKTransformationOrbitData();return e}toKPatternData(t){let e={};for(let r=0;r<this.orbitNames.length;r++)e[this.orbitNames[r]]=t.orbits[r].toKPatternOrbitData();return e}static transformToKTransformationData(t,e){let r={};for(let s=0;s<t.length;s++)r[t[s]]=e.orbits[s].toKTransformationOrbitData();return r}describeSet(t,e,r){let{numPieces:s}=this.orbitDefs[t],o=new Array(s);for(let n=0;n<s;n++)o[n]=[];for(let n=0;n<this.moveNames.length;n++){if(this.isRotation[n])continue;let f=this.moveNames[n];this.forceNames[n]||(f=_e(r,f),f[f.length-1]==="'"&&(f=f.substring(0,f.length-1)));let c=this.moveOps[n].orbits[t];for(let h=0;h<s;h++)(c.permutation[h]!==h||c.orientationDelta[h]!==0)&&o[h].push(f)}for(let n=0;n<s;n++)e.push(`# ${n+1} ${o[n].join(" ")}`)}toKsolve(t,e=new fr){let r=[];r.push(`Name ${t}`),r.push("");for(let s=0;s<this.orbitNames.length;s++)r.push(`Set ${this.orbitNames[s]} ${this.orbitDefs[s].numPieces} ${this.orbitDefs[s].numOrientations}`),this.describeSet(s,r,e);r.push(""),r.push("Solved");for(let s=0;s<this.orbitNames.length;s++)this.solved.orbits[s].renumberPieces().appendDefinition(r,this.orbitNames[s],!1,!1);r.push("End");for(let s=0;s<this.moveNames.length;s++){r.push("");let o=this.moveNames[s];this.forceNames[s]||(o=_e(e,this.moveNames[s]));let n=!1;o[o.length-1]==="'"&&(n=!0,o=o.substring(0,o.length-1)),r.push(`Move ${o}`);for(let f=0;f<this.orbitNames.length;f++)n?this.moveOps[s].orbits[f].invert().appendDefinition(r,this.orbitNames[f],!0):this.moveOps[s].orbits[f].appendDefinition(r,this.orbitNames[f],!0);r.push("End")}return r}toKPuzzleDefinition(t){let e=[],r={};for(let o=0;o<this.orbitNames.length;o++){e.push({orbitName:this.orbitNames[o],numPieces:this.orbitDefs[o].numPieces,numOrientations:this.orbitDefs[o].numOrientations});let n=this.solved.orbits[o].toKTransformationOrbitData();r[this.orbitNames[o]]={pieces:n.permutation,orientation:n.orientationDelta}}let s={};if(t)for(let o=0;o<this.moveNames.length;o++)s[this.moveNames[o]]=this.toKTransformationData(this.moveOps[o]);return{name:`PG3D #${++$o}`,orbits:e,defaultPattern:r,moves:s}}optimize(){let t=[],e=[],r=[],s=this.moveOps.map(()=>[]);for(let o=0;o<this.moveOps.length;o++)s.push([]);for(let o=0;o<this.orbitDefs.length;o++){let{numPieces:n,numOrientations:f}=this.orbitDefs[o],c=new nr(n),h=new Array(this.orbitDefs[o].numPieces);for(let u=0;u<n;u++)h[u]=!1;for(let u=0;u<this.moveOps.length;u++)for(let l=0;l<n;l++)(this.moveOps[u].orbits[o].permutation[l]!==l||this.moveOps[u].orbits[o].orientationDelta[l]!==0)&&(this.isRotation[u]||(h[l]=!0),c.union(l,this.moveOps[u].orbits[o].permutation[l]));let d=!0;if(f>1){d=!1;let u=new nr(this.orbitDefs[o].numPieces*f);for(let l=0;l<this.moveOps.length;l++)for(let m=0;m<n;m++)if(this.moveOps[l].orbits[o].permutation[m]!==m||this.moveOps[l].orbits[o].orientationDelta[m]!==0)for(let w=0;w<f;w++)u.union(m*f+w,this.moveOps[l].orbits[o].permutation[m]*f+(w+this.moveOps[l].orbits[o].orientationDelta[m])%f);for(let l=0;!d&&l<n;l++)for(let m=1;m<f;m++)u.find(l*f)===u.find(l*f+m)&&(d=!0);for(let l=0;!d&&l<n;l++)for(let m=0;m<l;m++)this.solved.orbits[o].permutation[l]===this.solved.orbits[o].permutation[m]&&(d=!0)}let p=-1,y=!1;for(let u=0;u<this.orbitDefs[o].numPieces;u++)if(h[u]){let l=c.find(u);p<0?p=l:p!==l&&(y=!0)}for(let u=0;u<this.orbitDefs[o].numPieces;u++){if(!h[u]||c.find(u)!==u)continue;let m=[],w=[],C=0;for(let R=0;R<this.orbitDefs[o].numPieces;R++)c.find(R)===u&&(m[C]=R,w[R]=C,C++);if(y?t.push(`${this.orbitNames[o]}_p${u}`):t.push(this.orbitNames[o]),d){e.push(new ui(C,this.orbitDefs[o].numOrientations)),r.push(this.solved.orbits[o].remapVS(m,C));for(let R=0;R<this.moveOps.length;R++)s[R].push(this.moveOps[R].orbits[o].remap(m,w,C))}else{e.push(new ui(C,1)),r.push(this.solved.orbits[o].remapVS(m,C).forgetOrientations());for(let R=0;R<this.moveOps.length;R++)s[R].push(this.moveOps[R].orbits[o].remap(m,w,C).forgetOrientations())}}}return new dr(t,e,new mr(r),this.moveNames,s.map(o=>new yr(o)),this.isRotation,this.forceNames)}scramble(t){this.solved=this.solved.applyTransformation(this.getScrambleTransformation(t))}getScrambleTransformation(t){t<100&&(t=100);let e=[];for(let s=0;s<this.moveOps.length;s++)e[s]=this.moveOps[s];for(let s=0;s<e.length;s++){let o=Math.floor(Math.random()*e.length),n=e[s];e[s]=e[o],e[o]=n}t<e.length&&(t=e.length);for(let s=0;s<t;s++){let o=Math.floor(Math.random()*e.length),n=Math.floor(Math.random()*e.length),f=Math.floor(Math.random()*this.moveOps.length);e[o]=e[o].compose(e[n]).compose(this.moveOps[f]),Math.random()<.1&&(e[o]=e[o].compose(this.moveOps[f]))}let r=e[0];for(let s=1;s<e.length;s++)r=r.compose(e[s]);return r}reassemblySize(){let t=BigInt(1);for(let e=0;e<this.orbitDefs.length;e++)t*=this.orbitDefs[e].reassemblySize();return t}},te=class wt{static ktransformationCache=[];static identity(t,e){return new wt(Mt(t),zt(t),e)}permutation;orientationDelta;numOrientations;constructor(t,e,r){this.permutation=t,this.orientationDelta=e,this.numOrientations=r}applyTransformation(t){let e=this.permutation.length,r=new Array(e);if(this.numOrientations===1){for(let s=0;s<e;s++)r[s]=this.permutation[t.permutation[s]];return new wt(r,this.orientationDelta,this.numOrientations)}else{let s=new Array(e);for(let o=0;o<e;o++)r[o]=this.permutation[t.permutation[o]],s[o]=(this.orientationDelta[t.permutation[o]]+t.orientationDelta[o])%this.numOrientations;return new wt(r,s,this.numOrientations)}}invert(){let t=this.permutation.length,e=new Array(t),r=new Array(t);for(let s=0;s<t;s++)e[this.permutation[s]]=s,r[this.permutation[s]]=(this.numOrientations-this.orientationDelta[s])%this.numOrientations;return new wt(e,r,this.numOrientations)}equal(t){let e=this.permutation.length;for(let r=0;r<e;r++)if(this.permutation[r]!==t.permutation[r]||this.orientationDelta[r]!==t.orientationDelta[r])return!1;return!0}forgetOrientations(){let t=this.permutation.length;for(let e=0;e<t;e++)this.orientationDelta[e]=0;return this.numOrientations=1,this}toPermutation(){let{numOrientations:t}=this;if(t===1)return new pe(this.permutation);let e=this.permutation.length,r=new Array(e*t);for(let s=0;s<e;s++)for(let o=0;o<t;o++)r[s*t+o]=t*this.permutation[s]+(this.orientationDelta[s]+o)%t;return new pe(r)}renumberPieces(){let t=new Array(this.permutation.length),e=new Array(this.permutation.length),r=0;for(let s=0;s<this.permutation.length;s++){let o=this.permutation[s];t[o]===void 0&&(t[o]=r++),e[s]=t[o]}return new wt(e,this.orientationDelta,this.numOrientations)}identicalPieces(){let t={};for(let e=0;e<this.permutation.length;e++){let r=this.permutation[e];(t[r]??=[]).push(e)}return t}order(){return this.toPermutation().order()}isIdentity(){let t=this.permutation.length;if(this.permutation===Mt(t)&&this.orientationDelta===zt(t))return!0;for(let e=0;e<t;e++)if(this.permutation[e]!==e||this.orientationDelta[e]!==0)return!1;return!0}zeroOris(){let t=this.permutation.length;if(this.orientationDelta===zt(t))return!0;for(let e=0;e<t;e++)if(this.orientationDelta[e]!==0)return!1;return!0}remap(t,e,r){let s=new Array(r),o=new Array(r);for(let n=0;n<r;n++)s[n]=e[this.permutation[t[n]]],o[n]=this.orientationDelta[t[n]];return new wt(s,o,this.numOrientations)}remapVS(t,e){let r=new Array(e),s=new Array(e),o=0,n=[];for(let f=0;f<e;f++){let c=this.permutation[t[f]];n[c]===void 0&&(n[c]=o++),r[f]=n[c],s[f]=this.orientationDelta[t[f]]}return new wt(r,s,this.numOrientations)}appendDefinition(t,e,r,s=!0){if(!(s&&this.isIdentity())&&(t.push(e),t.push(this.permutation.map(o=>o+1).join(" ")),!this.zeroOris()))if(r){let o=new Array(this.orientationDelta.length);for(let n=0;n<o.length;n++)o[this.permutation[n]]=this.orientationDelta[n];t.push(o.join(" "))}else t.push(this.orientationDelta.join(" "))}toKTransformationOrbitData(){let t=this.permutation.length;return this.isIdentity()?(wt.ktransformationCache[t]||(wt.ktransformationCache[t]={permutation:Mt(t),orientationDelta:zt(t)}),wt.ktransformationCache[t]):{permutation:this.permutation,orientationDelta:this.orientationDelta}}toKPatternOrbitData(){let t=this.permutation.length;return{pieces:this.permutation,orientation:this.orientationDelta,orientationMod:zt(t)}}},pr=class{orbits;constructor(i){this.orbits=i}internalApplyTransformation(i){let t=[];for(let e=0;e<this.orbits.length;e++)t.push(this.orbits[e].applyTransformation(i.orbits[e]));return t}internalInvert(){let i=[];for(let t of this.orbits)i.push(t.invert());return i}equal(i){for(let t=0;t<this.orbits.length;t++)if(!this.orbits[t].equal(i.orbits[t]))return!1;return!0}forgetOrientations(){for(let i of this.orbits)i.forgetOrientations();return this}toPermutation(){let i=[],t=0;for(let r of this.orbits){let s=r.toPermutation();i.push(s),t+=s.length}let e=new Array(t);t=0;for(let r of i){for(let s=0;s<r.length;s++)e[t+s]=t+r.permutation[s];t+=r.length}return new pe(e)}identicalPieces(){let i=[],t=0;for(let e of this.orbits){let r=e.numOrientations;for(let s of Object.values(e.identicalPieces()))i.push(s.map(o=>o*r+t));t+=r*e.permutation.length}return i}order(){let i=1;for(let t of this.orbits)i=hr(i,t.order());return i}},yr=class ze extends pr{compose(t){return new ze(this.internalApplyTransformation(t))}multiplyByScalar(t){if(t===0)return this.identity();let e=this;for(t<0&&(e=e.inverrt(),t=-t);(t&1)===0;)e=e.compose(e),t>>=1;if(t===1)return e;let r=e,s=this.identity();for(;t>0;)t&1&&(s=s.compose(r)),t>1&&(r=r.compose(r)),t>>=1;return s}inverrt(){return new ze(this.internalInvert())}identity(){return new ze(this.orbits.map(t=>te.identity(t.permutation.length,t.numOrientations)))}},mr=class gr extends pr{applyTransformation(t){return new gr(this.internalApplyTransformation(t))}},nr=class{heads;n;constructor(i){this.n=i,this.heads=new Array(i);for(let t=0;t<i;t++)this.heads[t]=t}find(i){let t=this.heads[i];return this.heads[t]===t||(t=this.find(this.heads[t]),this.heads[i]=t),t}union(i,t){let e=this.find(i),r=this.find(t);e<r?this.heads[r]=e:e>r&&(this.heads[e]=r)}};Qt=1e-9;Z=class ft{a;b;c;d;constructor(t,e,r,s){this.a=t,this.b=e,this.c=r,this.d=s}mul(t){return new ft(this.a*t.a-this.b*t.b-this.c*t.c-this.d*t.d,this.a*t.b+this.b*t.a+this.c*t.d-this.d*t.c,this.a*t.c-this.b*t.d+this.c*t.a+this.d*t.b,this.a*t.d+this.b*t.c-this.c*t.b+this.d*t.a)}toString(){return`Q[${this.a},${this.b},${this.c},${this.d}]`}dist(t){return Math.hypot(this.a-t.a,this.b-t.b,this.c-t.c,this.d-t.d)}len(){return Math.hypot(this.a,this.b,this.c,this.d)}cross(t){return new ft(0,this.c*t.d-this.d*t.c,this.d*t.b-this.b*t.d,this.b*t.c-this.c*t.b)}dot(t){return this.b*t.b+this.c*t.c+this.d*t.d}normalize(){let t=Math.sqrt(this.dot(this));return new ft(this.a/t,this.b/t,this.c/t,this.d/t)}makenormal(){return new ft(0,this.b,this.c,this.d).normalize()}normalizeplane(){let t=Math.hypot(this.b,this.c,this.d);return new ft(this.a/t,this.b/t,this.c/t,this.d/t)}smul(t){return new ft(this.a*t,this.b*t,this.c*t,this.d*t)}sum(t){return new ft(this.a+t.a,this.b+t.b,this.c+t.c,this.d+t.d)}sub(t){return new ft(this.a-t.a,this.b-t.b,this.c-t.c,this.d-t.d)}angle(){return 2*Math.acos(this.a)}invrot(){return new ft(this.a,-this.b,-this.c,-this.d)}det3x3(t,e,r,s,o,n,f,c,h){return t*(o*h-n*c)+e*(n*f-s*h)+r*(s*c-o*f)}rotateplane(t){let e=t.mul(new ft(0,this.b,this.c,this.d)).mul(t.invrot());return e.a=this.a,e}orthogonal(){let t=Math.abs(this.b),e=Math.abs(this.c),r=Math.abs(this.d);return t<e&&t<r?this.cross(new ft(0,1,0,0)).normalize():e<t&&e<r?this.cross(new ft(0,0,1,0)).normalize():this.cross(new ft(0,0,0,1)).normalize()}pointrotation(t){let e=this.normalize();if(t=t.normalize(),e.sub(t).len()<Qt)return new ft(1,0,0,0);let r=e.sum(t);r.len()<Qt?r=r.orthogonal():r=r.normalize();let s=e.cross(r);return s.a=e.dot(r),s}unproject(t){return this.sum(t.smul(-this.dot(t)/(this.len()*t.len())))}rotatepoint(t){return t.mul(this).mul(t.invrot())}rotateface(t){return t.map(e=>e.rotatepoint(this))}intersect3(t,e){let r=this.det3x3(this.b,this.c,this.d,t.b,t.c,t.d,e.b,e.c,e.d);return Math.abs(r)<Qt?!1:new ft(0,this.det3x3(this.a,this.c,this.d,t.a,t.c,t.d,e.a,e.c,e.d)/r,this.det3x3(this.b,this.a,this.d,t.b,t.a,t.d,e.b,e.a,e.d)/r,this.det3x3(this.b,this.c,this.a,t.b,t.c,t.a,e.b,e.c,e.a)/r)}side(t){return t>Qt?1:t<-Qt?-1:0}cutface(t){let e=this.a,r=0,s=null;for(let o=0;o<t.length;o++)r|=1<<this.side(t[o].dot(this)-e)+1;if((r&5)===5){s=[];let o=t.map(n=>this.side(n.dot(this)-e));for(let n=-1;n<=1;n+=2){let f=[];for(let c=0;c<t.length;c++){(o[c]===n||o[c]===0)&&f.push(t[c]);let h=(c+1)%t.length;if(o[c]+o[h]===0&&o[c]!==0){let d=t[c].dot(this)-e,p=t[h].dot(this)-e,y=d/(d-p),u=t[c].smul(1-y).sum(t[h].smul(y));f.push(u)}}s.push(f)}}return s}cutfaces(t){let e=[];for(let r=0;r<t.length;r++){let s=t[r],o=this.cutface(s);o?(e.push(o[0]),e.push(o[1])):e.push(s)}return e}faceside(t){let e=this.a;for(let r=0;r<t.length;r++){let s=this.side(t[r].dot(this)-e);if(s!==0)return s}throw new Error("Could not determine side of plane in faceside")}sameplane(t){let e=this.normalize(),r=t.normalize();return e.dist(r)<Qt||e.dist(r.smul(-1))<Qt}makecut(t){return new ft(t,this.b,this.c,this.d)}},Ie=1e-9;mi={"2x2x2":"c f 0","3x3x3":"c f 0.333333333333333","4x4x4":"c f 0.5 f 0","5x5x5":"c f 0.6 f 0.2","6x6x6":"c f 0.666666666666667 f 0.333333333333333 f 0","7x7x7":"c f 0.714285714285714 f 0.428571428571429 f 0.142857142857143","8x8x8":"c f 0.75 f 0.5 f 0.25 f 0","9x9x9":"c f 0.777777777777778 f 0.555555555555556 f 0.333333333333333 f 0.111111111111111","10x10x10":"c f 0.8 f 0.6 f 0.4 f 0.2 f 0","11x11x11":"c f 0.818181818181818 f 0.636363636363636 f 0.454545454545455 f 0.272727272727273 f 0.0909090909090909","12x12x12":"c f 0.833333333333333 f 0.666666666666667 f 0.5 f 0.333333333333333 f 0.166666666666667 f 0","13x13x13":"c f 0.846153846153846 f 0.692307692307692 f 0.538461538461538 f 0.384615384615385 f 0.230769230769231 f 0.0769230769230769","20x20x20":"c f 0 f .1 f .2 f .3 f .4 f .5 f .6 f .7 f .8 f .9","30x30x30":"c f 0 f .066667 f .133333 f .2 f .266667 f .333333 f .4 f .466667 f .533333 f .6 f .666667 f .733333 f .8 f .866667 f .933333","40x40x40":"c f 0 f .05 f .1 f .15 f .2 f .25 f .3 f .35 f .4 f .45 f .5 f .55 f .6 f .65 f .7 f .75 f .8 f .85 f .9 f .95",skewb:"c v 0","master skewb":"c v 0.275","professor skewb":"c v 0 v 0.38","compy cube":"c v 0.915641442663986",helicopter:"c e 0.707106781186547","curvy copter":"c e 0.83",dino:"c v 0.577350269189626","little chop":"c e 0",pyramorphix:"t e 0",mastermorphix:"t e 0.346184634065199",pyraminx:"t v 0.333333333333333 v 1.66666666666667",tetraminx:"t v 0.333333333333333","master pyraminx":"t v 0 v 1 v 2","master tetraminx":"t v 0 v 1","professor pyraminx":"t v -0.2 v 0.6 v 1.4 v 2.2","professor tetraminx":"t v -0.2 v 0.6 v 1.4","royal pyraminx":"t v -0.333333333333333 v 0.333333333333333 v 1 v 1.66666666666667 v 2.33333333333333","royal tetraminx":"t v -0.333333333333333 v 0.333333333333333 v 1 v 1.66666666666667","emperor pyraminx":"t v -0.428571428571429 v 0.142857142857143 v 0.714285714285714 v 1.28571428571429 v 1.85714285714286 v 2.42857142857143","emperor tetraminx":"t v -0.428571428571429 v 0.142857142857143 v 0.714285714285714 v 1.28571428571429 v 1.85714285714286","Jing pyraminx":"t f 0","master pyramorphix":"t e 0.866025403784437",megaminx:"d f 0.7",gigaminx:"d f 0.64 f 0.82",teraminx:"d f 0.64 f 0.76 f 0.88",petaminx:"d f 0.64 f 0.73 f 0.82 f 0.91",examinx:"d f 0.64 f 0.712 f 0.784 f 0.856 f 0.928",zetaminx:"d f 0.64 f 0.7 f 0.76 f 0.82 f 0.88 f 0.94",yottaminx:"d f 0.64 f 0.6914 f 0.7429 f 0.7943 f 0.8457 f 0.8971 f 0.9486",pentultimate:"d f 0","master pentultimate":"d f 0.1","elite pentultimate":"d f 0 f 0.145905",starminx:"d v 0.937962370425399","starminx 2":"d f 0.23606797749979","pyraminx crystal":"d f 0.447213595499989",chopasaurus:"d v 0","big chop":"d e 0","skewb diamond":"o f 0",FTO:"o f 0.333333333333333","master FTO":"o f 0.5 f 0","Christopher's jewel":"o v 0.577350269189626",octastar:"o e 0","Trajber's octahedron":"o v 0.433012701892219","radio chop":"i f 0",icosamate:"i v 0","Regular Astrominx":"i v 0.18759247376021","Regular Astrominx + Big Chop":"i v 0.18759247376021 e 0",Redicosahedron:"i v 0.794654472291766","Redicosahedron with centers":"i v 0.84",Icosaminx:"i v 0.73","Eitan's star":"i f 0.61803398874989","2x2x2 + dino":"c f 0 v 0.577350269189626","2x2x2 + little chop":"c f 0 e 0","dino + little chop":"c v 0.577350269189626 e 0","2x2x2 + dino + little chop":"c f 0 v 0.577350269189626 e 0","megaminx + chopasaurus":"d f 0.61803398875 v 0","starminx combo":"d f 0.23606797749979 v 0.937962370425399"},en=class{mult;constructor(){this.mult=[]}multiply(i){for(let t=2;t*t<=i;t++)for(;i%t===0;)this.mult[t]!==void 0?this.mult[t]++:this.mult[t]=1,i/=t;i>1&&(this.mult[i]!==void 0?this.mult[i]++:this.mult[i]=1)}toString(){let i="";for(let t=0;t<this.mult.length;t++)this.mult[t]!==void 0&&(i!==""&&(i+="*"),i+=t,this.mult[t]>1&&(i+=`^${this.mult[t]}`));return i}};di=class pi{coords;length;constructor(t){this.coords=new Array(t.length*3);for(let e=0;e<t.length;e++)this.coords[3*e]=t[e].b,this.coords[3*e+1]=t[e].c,this.coords[3*e+2]=t[e].d;this.length=t.length}get(t){return new Z(0,this.coords[3*t],this.coords[3*t+1],this.coords[3*t+2])}centermass(){let t=0,e=0,r=0;for(let s=0;s<this.length;s++)t+=this.coords[3*s],e+=this.coords[3*s+1],r+=this.coords[3*s+2];return new Z(0,t/this.length,e/this.length,r/this.length)}rotate(t){let e=[];for(let r=0;r<this.length;r++)e.push(this.get(r).rotatepoint(t));return new pi(e)}rotateforward(){let t=[];for(let e=1;e<this.length;e++)t.push(this.get(e));return t.push(this.get(0)),new pi(t)}},rn=class yi{face;left;right;constructor(t,e,r){this.face=t,this.left=e,this.right=r}split(t){let e=t.cutface(this.face);return e!==null&&(this.left===void 0?(this.left=new yi(e[0]),this.right=new yi(e[1])):(this.left=this.left?.split(t),this.right=this.right?.split(t))),this}collect(t,e){return this.left===void 0?t.push(new di(this.face)):e?(this.left?.collect(t,!1),this.right?.collect(t,!0)):(this.right?.collect(t,!1),this.left?.collect(t,!0)),t}};Y=1e-9,on="PuzzleGeometry 0.1 Copyright 2018 Tomas Rokicki.",nn=!1;an={8:[["U","F","L","R"],["BB","BR","D","BL"]]},fn={4:{v:["DFR","DLF","DRL","FLR"],e:["FR","LF","DF","DL","RD","RL"],c:["DF","FD","RL","LR"]},6:{v:["URF","UBR","ULB","UFL","DFR","DRB","DBL","DLF"],e:["UF","UR","UB","UL","DF","DR","DB","DL","FR","FL","BR","BL"],c:["UB","LU","FU","RU","BU","DF"]},8:{v:["UBBBRR","URFL","ULBLBB","DBRBBBL","DBLLF","DFRBR"],e:["UL","UBB","UR","BRD","BLD","FD","BRR","FR","FL","BLL","BLBB","BRBB"],c:["BBU","LU","RU","BRD","FD","BLD","DF","UBB"]},12:{v:["URF","UFL","ULBL","UBLBR","UBRR","DEBF","DBFI","DIA","DAC","DCE","LAI","ALF","FCA","CFR","REC","ERBR","BRBFE","BFBRBL","BLIBF","IBLL"],e:["UF","UR","UBR","UBL","UL","ER","EBR","EBF","ED","EC","IBF","IBL","IL","IA","ID","AC","CF","FA","BFBR","BRBL","BLBF","CD","AD","AL","FL","FR","CR","BFD","BRR","BLL"],c:["UF","FU","DBF","BFD","AD","CD","BRU","BLU","LA","RA","EBR","IBL"]},20:{v:["FLPQU","FUGER","FRCAL","HCREI","ISBDH","JSIEG","BSJMK","MQPOK","ONDBK","NOPLA","UQMJG","DNACH"],e:["FU","FL","FR","EG","ER","EI","SJ","SI","SB","KM","KB","KO","PQ","PO","PL","UG","JG","MQ","UQ","HC","HD","ND","NA","JM","CA","AL","CR","HI","DB","NO"],c:["FU","UF","GE","EG","JS","SJ","MK","KM","QP","PQ","LA","AL","RC","CR","IH","HI","BD","DB","ON","NO"]}};dn=["c","t","o","d","i"],pn=["f","v","e"];wr=class{rotations;basePlaneRotations;basePlanes;faceNames;facePlanes;edgeNames;vertexNames;geometryNormals;movePlanes;movePlanesFiltered;movePlaneSets;movePlaneNormals;movesetorders;movesetgeos;baseFaces;faces;faceCenterMass;baseFaceCount;stickersPerFace;shortestEdge;markedFaceLookup;cubies;vertexDistance;edgeDistance;faceToCubie;faceToCubieOrd;moveRotations;faceListHash;cubieSetNames;cubieOrbitSizes;cubieSetNums;cubieOrdNums;orbitOrientations;cubieValueMap;cubieSetCubies;cmovesBySlice=[];parsedMoveList;duplicatedFaces=[];duplicatedCubies=[];fixedCubie=-1;net=[];colors=[];swizzler;notationMapper=new fr;addNotationMapper="";setReidOrSpeffzOrder=!1;options;puzzleDescription;constructor(i,t){this.puzzleDescription=i;let e="genperms";this.options=new Po(t),this.options.verbosity>0&&console.log(this.header("# "));let{shape:r,cuts:s}=i;this.movePlanes=[],this.movePlanesFiltered=[],this.faces=[],this.cubies=[];let o=null;switch(r){case"c":{o=qo();break}case"o":{o=Jo();break}case"i":{o=Yo();break}case"t":{o=Zo();break}case"d":{o=Xo();break}default:throw Error(`Bad shape argument: ${r}`)}this.rotations=tn(o),this.options.verbosity&&console.log(`# Rotations: ${this.rotations.length}`);let n=o[0];this.basePlaneRotations=lr(n,this.rotations);let f=this.basePlaneRotations.map(g=>n.rotateplane(g));this.basePlanes=f,this.baseFaceCount=f.length;let c=ln()[f.length];this.net=c,this.colors=No()[f.length],this.options.verbosity>0&&console.log(`# Base planes: ${f.length}`);let h=ar(f),d=new Z(0,0,0,0);this.options.verbosity>0&&console.log(`# Face vertices: ${h.length}`);let p=f[0].makenormal(),y=h[0].sum(h[1]).makenormal(),u=h[0].makenormal(),l=new Z(1,p.b,p.c,p.d);this.options.verbosity>0&&console.log(`# Boundary is ${l}`);let w=lr(l,this.rotations).map(g=>l.rotateplane(g)),C=ar(w);this.edgeDistance=C[0].sum(C[1]).smul(.5).dist(d),this.vertexDistance=C[0].dist(d);let R=[],k=[],D=!1,O=!1,j=!1;for(let g of s){let N=null,I=0;switch(g.cutType){case"f":{N=p,I=1,D=!0;break}case"v":{N=u,I=this.vertexDistance,j=!0;break}case"e":{N=y,I=this.edgeDistance,O=!0;break}default:throw Error(`Bad cut argument: ${g.cutType}`)}R.push(N.makecut(g.distance)),k.push(g.distance<I)}this.options.addRotations&&(D||R.push(p.makecut(10)),j||R.push(u.makecut(10)),O||R.push(y.makecut(10))),this.baseFaces=[];for(let g of this.basePlaneRotations){let N=g.rotateface(C);this.baseFaces.push(new di(N))}let st=[],K=[],S=[],v=[],U=C.length;function b(g,N,I){for(let A of g)if(A[0].dist(N)<Y){A.push(I);return}g.push([N,I])}for(let g=0;g<this.basePlaneRotations.length;g++){let N=this.basePlaneRotations[g].rotateface(C);for(let I=0;I<N.length;I++){let A=(I+1)%N.length,B=N[I].sum(N[A]).smul(.5);b(v,B,g)}}let L=[];for(let g=0;g<this.basePlaneRotations.length;g++){let N=this.basePlaneRotations[g].rotateface(C),I=[];for(let A=0;A<N.length;A++){let B=(A+1)%N.length,Q=N[A].sum(N[B]).smul(.5),ot=v[Ae(v,Q)];if(g===ot[1])I.push(ot[2]);else if(g===ot[2])I.push(ot[1]);else throw Error("Could not find edge")}L.push(I)}let z={},_=[];_.push(c[0][0]),z[c[0][0]]=0,_[L[0][0]]=c[0][1],z[c[0][1]]=L[0][0];for(let g of c){let N=g[0],I=z[N];if(I===void 0)throw Error("Bad edge description; first edge not connected");let A=-1;for(let B=0;B<L[I].length;B++){let Q=_[L[I][B]];if(Q!==void 0&&Q===g[1]){A=B;break}}if(A<0)throw Error("First element of a net not known");for(let B=2;B<g.length;B++){if(g[B]==="")continue;let Q=L[I][(B+A-1)%U],ot=_[Q];if(ot!==void 0&&ot!==g[B])throw Error("Face mismatch in net");_[Q]=g[B],z[g[B]]=Q}}for(let g=0;g<this.basePlaneRotations.length;g++){let N=this.basePlaneRotations[g].rotateface(C),I=l.rotateplane(this.basePlaneRotations[g]),A=_[g];st.push([N,A]),K.push([I,A])}for(let g=0;g<this.basePlaneRotations.length;g++){let N=this.basePlaneRotations[g].rotateface(C),I=_[g];for(let A=0;A<N.length;A++){let B=(A+1)%N.length,Q=N[A].sum(N[B]).smul(.5),ot=(A+2)%N.length,Us=N[B].sum(N[ot]).smul(.5),Fs=Ae(v,Q),Ps=Ae(v,Us);b(S,N[B],[I,Ps,Fs])}}this.swizzler=new ni(st.map(g=>g[1]));let P=this.swizzler.prefixFree?"":"_",F=fn[this.baseFaceCount],G=[];for(let g=0;g<this.baseFaceCount;g++)G[1<<g]=g;{let g=F.v;for(let N of g){let I=this.swizzler.splitByFaceNames(N),A=0;for(let B of I)A|=1<<B;G[A]=I[0]}}{let g=F.e;for(let N of g){let I=this.swizzler.splitByFaceNames(N),A=0;for(let B of I)A|=1<<B;G[A]=I[0]}}{let g=F.c;for(let N of g){let I=this.swizzler.splitByFaceNames(N),A=1<<I[0]|1<<this.baseFaceCount;G[A]=I[1]}}for(let g=0;g<v.length;g++){if(v[g].length!==3)throw Error(`Bad length in edge names ${v[g]}`);let N=v[g][1],I=v[g][2],A=_[N],B=_[I],Q=1<<N|1<<I;G[Q]===N?A=A+P+B:A=B+P+A,v[g]=[v[g][0],A]}for(let g=0;g<S.length;g++){let N=0;if(S[g].length<4)throw Error("Bad length in vertex names");for(let Q=1;Q<S[g].length;Q++)N|=1<<z[S[g][Q][0]];let I=G[N],A=-1;for(let Q=1;Q<S[g].length;Q++)I===z[S[g][Q][0]]&&(A=Q);if(A<0)throw Error("Internal error; couldn't find face name when fixing corners");let B="";for(let Q=1;Q<S[g].length;Q++){Q===1?B=S[g][A][0]:B=B+P+S[g][A][0];for(let ot=1;ot<S[g].length;ot++)if(S[g][A][1]===S[g][ot][2]){A=ot;break}}S[g]=[S[g][0],B]}this.markedFaceLookup=G,this.options.verbosity>1&&(console.log(`# Face names: ${st.map(g=>g[1]).join(" ")}`),console.log(`# Edge names: ${v.map(g=>g[1]).join(" ")}`),console.log(`# Vertex names: ${S.map(g=>g[1]).join(" ")}`));let W=[];for(let g of K)W.push([g[0].makenormal(),g[1],"f"]);for(let g of v)W.push([g[0].makenormal(),g[1],"e"]);for(let g of S)W.push([g[0].makenormal(),g[1],"v"]);this.faceNames=st,this.facePlanes=K,this.edgeNames=v,this.vertexNames=S,this.geometryNormals=W;let q=W.map(g=>g[1]);this.swizzler.setGripNames(q),this.options.verbosity>0&&console.log(`# Distances: face 1 edge ${this.edgeDistance} vertex ${this.vertexDistance}`);for(let g=0;g<R.length;g++)for(let N of this.rotations){let I=R[g].rotateplane(N),A=!1;for(let B of this.movePlanes)if(I.sameplane(B)){A=!0;break}A||(this.movePlanes.push(I),k[g]&&this.movePlanesFiltered.push(I))}let ut=new rn(C),et=this.movePlanesFiltered.slice(),ct=31;for(let g=0;g<et.length;g++){let N=g+Math.floor((et.length-g)*(ct/65536));ut=ut.split(et[N]),et[N]=et[g],ct=(ct*1657+101)%65536}let it=ut.collect([],!0);this.faces=it,this.options.verbosity>0&&console.log(`# Faces is now ${it.length}`),this.stickersPerFace=it.length;let yt=[],X=ci(C);for(let g of this.rotations){let N=g.rotateface(C);X.dist(ci(N))<Y&&yt.push(g)}let Lt=new Array(it.length),xt=[];for(let g=0;g<it.length;g++){let N=it[g].centermass();xt.push([X.dist(N),N,g])}xt.sort((g,N)=>g[0]-N[0]);for(let g=0;g<it.length;g++){let N=xt[g][2];if(!Lt[N]){Lt[N]=!0;for(let I of yt){let A=it[N].rotate(I),B=A.centermass();for(let Q=g+1;Q<it.length&&!(xt[Q][0]-xt[g][0]>Y);Q++){let ot=xt[Q][2];if(!Lt[ot]&&B.dist(xt[Q][1])<Y){Lt[ot]=!0,it[ot]=A;break}}}}}this.shortestEdge=1e99;for(let g of it)for(let N=0;N<g.length;N++){let I=(N+1)%g.length,A=g.get(N).dist(g.get(I));A<this.shortestEdge&&(this.shortestEdge=A)}this.options.verbosity>0&&console.log(`# Short edge is ${this.shortestEdge}`),r==="c"&&D&&!O&&!j&&(this.addNotationMapper="NxNxNCubeMapper",this.setReidOrSpeffzOrder=!0),r==="c"&&j&&!D&&!O&&(this.addNotationMapper="SkewbMapper"),r==="t"&&(j||D)&&!O&&(this.addNotationMapper="PyraminxOrTetraminxMapper"),r==="o"&&D&&(this.notationMapper=new Yi(this.swizzler,new ni(["F","D","L","BL","R","U","BR","B"])),O||j||(this.addNotationMapper="FTOMapper")),r==="d"&&D&&(this.addNotationMapper="MegaminxMapper",this.notationMapper=new Yi(this.swizzler,new ni(["U","F","L","BL","BR","R","FR","FL","DL","B","DR","D"])))}keyface(i){return this.keyface2(i.centermass())}keyface2(i){let t="",e=String.fromCharCode;for(let r of this.movePlaneSets)if(r.length>0){let s=i.dot(r[0]),o=0,n=1;for(;n*2<=r.length;)n*=2;for(;n>0;n>>=1)o+n<=r.length&&s>r[o+n-1].a&&(o+=n);if(o<47)t=t+e(33+o);else if(o<2256)t=t+e(80+Math.floor(o/47)-1)+e(33+o%47);else if(o<2256+2209*47)t=t+e(80+Math.floor((o-47)/2209-1))+e(80+Math.floor((o-47)/47)%47)+e(33+o%47);else throw Error("Too many slices for cubie encoding")}return t}keyface3(i){let t=i.centermass(),e=[];for(let r of this.movePlaneSets)if(r.length>0){let s=t.dot(r[0]),o=0,n=1;for(;n*2<=r.length;)n*=2;for(;n>0;n>>=1)o+n<=r.length&&s>r[o+n-1].a&&(o+=n);e.push(o)}return e}findface(i){let t=this.keyface2(i),e=this.faceListHash.get(t);if(e.length===1)return e[0];for(let r=0;r+1<e.length;r++){let s=this.faceListHash.get(t)[r];if(Math.abs(i.dist(this.faceCenterMass[s]))<Y)return s}return e[e.length-1]}project2d(i,t,e){let r=this.faceNames[i][0],s=(t+1)%r.length,o=this.basePlanes[i],n=r[s].sub(r[t]),f=n.len();n=n.normalize();let c=n.cross(o).normalize(),h=e[1].sub(e[0]),d=h.len()/f;h=h.normalize();let p=h.b,y=h.c,u=n.smul(p).sub(c.smul(y)).smul(d),l=c.smul(p).sum(n.smul(y)).smul(d),m=new Z(0,e[0].b-u.dot(r[t]),e[0].c-l.dot(r[t]),0);return[u,l,m]}upperStringToBitSet(i){let t=0;for(let e=0;e<i.length;e++)t|=1<<i.charCodeAt(e)-65;return t}allstickers(){let i="allstickers";this.faces=sn(this.basePlaneRotations,this.faces),this.options.verbosity>0&&console.log(`# Total stickers is now ${this.faces.length}`),this.faceCenterMass=new Array(this.faces.length);for(let S=0;S<this.faces.length;S++)this.faceCenterMass[S]=this.faces[S].centermass();let t=[],e=[];for(let S of this.movePlanes){let v=S.makenormal(),U=!1;for(let b of e)v.sameplane(b.makenormal())&&(U=!0);U||(e.push(v),t.push([]))}for(let S of this.movePlanesFiltered){let v=S.makenormal();for(let U=0;U<e.length;U++)if(v.sameplane(e[U])){t[U].push(S);break}}for(let S=0;S<t.length;S++){let v=t[S].map(b=>b.normalizeplane()),U=e[S];for(let b=0;b<v.length;b++)v[b].makenormal().dist(U)>Y&&(v[b]=v[b].smul(-1));v.sort((b,L)=>b.a-L.a),t[S]=v}this.movePlaneSets=t,this.movePlaneNormals=e;let r=t.map(S=>S.length);this.options.verbosity>0&&console.log(`# Move plane sets: ${r}`);let s=[];for(let S=0;S<t.length;S++)s.push([]);for(let S of this.rotations){if(Math.abs(Math.abs(S.a)-1)<Y)continue;let v=S.makenormal();for(let U=0;U<t.length;U++)if(v.sameplane(e[U])){s[U].push(S);break}}this.moveRotations=s;for(let S=0;S<s.length;S++){let v=s[S],U=v[0].makenormal();for(let b=0;b<v.length;b++)U.dist(v[b].makenormal())>Y&&(v[b]=v[b].smul(-1));v.sort((b,L)=>b.angle()-L.angle()),s[S][0].dot(e[S])<0&&v.reverse()}let o=s.map(S=>1+S.length);this.movesetorders=o;let n=[],f="?";for(let S=0;S<t.length;S++){let v=e[S],U=null,b=null;for(let L of this.geometryNormals){let z=v.dot(L[0]);Math.abs(z-1)<Y?(b=[L[1],L[2]],f=L[2]):Math.abs(z+1)<Y&&(U=[L[1],L[2]],f=L[2])}if(b===null||U===null)throw Error("Saw positive or negative sides as null");n.push([b[0],b[1],U[0],U[1],1+t[S].length]),this.addNotationMapper==="NxNxNCubeMapper"&&f==="f"&&(this.notationMapper=new Oo(1+t[S].length),this.addNotationMapper=""),this.addNotationMapper==="SkewbMapper"&&t[0].length===1&&(this.notationMapper=new Uo(this.swizzler),this.addNotationMapper=""),this.addNotationMapper==="PyraminxOrTetraminxMapper"&&(t[0].length===2&&t[0][0].a===.333333333333333&&t[0][1].a===1.66666666666667?(this.notationMapper=new cr(this.swizzler),this.addNotationMapper=""):(this.notationMapper=new _o(this.swizzler),this.addNotationMapper="")),this.addNotationMapper==="MegaminxMapper"&&f==="f"&&(1+t[S].length===3&&(this.notationMapper=new Ao(this.notationMapper)),this.addNotationMapper=""),this.addNotationMapper==="FTOMapper"&&f==="f"&&(1+t[S].length===3&&(this.notationMapper=new Lo(this.notationMapper,this.swizzler)),this.addNotationMapper="")}this.movesetgeos=n;let c=new Map,h=this.faces;for(let S=0;S<h.length;S++){let v=h[S],U=this.keyface(v);if(!c.get(U))c.set(U,[S]);else{let b=c.get(U);if(b.push(S),b.length===this.baseFaceCount){this.options.verbosity>0&&console.log("# Splitting core.");for(let L=0;L<b.length;L++){let z=`${U} ${L}`;c.set(z,[b[L]])}}}}this.faceListHash=c,this.options.verbosity>0&&console.log(`# Cubies: ${c.size}`);let d=[],p=[],y=[];for(let S of c.values())if(S.length!==this.baseFaceCount){if(S.length>1){let v=S.map(_=>h[_].centermass()),U=ci(v);for(let _=0;S.length>2;_++){let P=!1;for(let F=0;F<S.length;F++){let G=(F+1)%S.length;if(U.dot(v[F].cross(v[G]))<0){let W=v[F];v[F]=v[G],v[G]=W;let q=S[F];S[F]=S[G],S[G]=q,P=!0}}if(!P)break;if(_>1e3)throw Error("Bad epsilon math; too close to border")}let b=0;for(let _ of S)b|=1<<Math.floor(_/this.stickersPerFace);let L=this.markedFaceLookup[b],z=-1;for(let _=0;_<S.length;_++)Math.floor(S[_]/this.stickersPerFace)===L&&(z=_);if(z<0)throw Error("Could not find marked face in list");if(z!==0){let _=S.slice();for(let P=0;P<S.length;P++)S[P]=_[(z+P)%S.length]}}for(let v=0;v<S.length;v++){let U=S[v];p[U]=d.length,y[U]=v}d.push(S)}this.cubies=d,this.faceToCubie=p,this.faceToCubieOrd=y;let u=["?","CENTERS","EDGES","CORNERS","C4RNER","C5RNER"],l=[],m=[0,0,0,0,0,0],w=[],C=[],R=0,k=[],D=[],O=[],j=[],st=S=>d[S].map(v=>this.getfaceindex(v)).join(" "),K=[];for(let S=0;S<d.length;S++){let v=d[S];if(v.length===0||C[S])continue;let U={},b=0;O.push(0),K.push([]);let L=v.length,z=m[L]++,_=u[L];(_===void 0||L===this.baseFaceCount)&&(_="CORE"),_=_+(z===0?"":z+1),l[R]=_,w[R]=L;let P=[S],F=0;for(C[S]=!0;F<P.length;){let G=P[F++],W=st(G);if((v.length>1||U[W]===void 0)&&(U[W]=b++),j[G]=U[W],k[G]=R,K[R].push(G),D[G]=O[R]++,P.length<this.rotations.length){let q=this.faceCenterMass[d[G][0]];for(let ut of s){let et=this.faceToCubie[this.findface(q.rotatepoint(ut[0]))];C[et]||(P.push(et),C[et]=!0)}}}R++}if(this.setReidOrSpeffzOrder&&4<=this.stickersPerFace){let S=[["UF","UR","UB","UL","DF","DR","DB","DL","FR","FL","BR","BL"],["UFR","URB","UBL","ULF","DRF","DFL","DLB","DBR"],["U","L","F","R","B","D"]],v=["U","L","F","R","B","D"],U=["UBL","URB","UFR","ULF","UBL","ULF","DFL","DLB","ULF","UFR","DRF","DFL","UFR","URB","DBR","DRF","URB","UBL","DLB","DBR","DFL","DRF","DBR","DLB"],b={};for(let F of S)for(let G=0;G<F.length;G++)b[this.upperStringToBitSet(F[G])]=G;let L={},z={},_=[],P=[-1,0,1,0,2,-1,1,-1,3,3,-1,-1,2,-1,-1,-1];if(this.stickersPerFace>9){for(let F of this.vertexNames)L[this.upperStringToBitSet(F[1])]=F[0];for(let F=0;F<6;F++)z[v[F]]=F;for(let F of U)_.push(L[this.upperStringToBitSet(F)])}for(let F of K)for(let G of F)if(d[G].length===3||this.stickersPerFace<=9){let W=0;for(let q of d[G])W|=1<<this.faceNames[this.getfaceindex(q)][1].charCodeAt(0)-65;D[G]=b[W]}else if(d[G].length<=2){let W=[];for(let q=0;q<d[G].length;q++){let ut=d[G][q],et=z[this.faceNames[this.getfaceindex(ut)][1]],ct=1e20,it=this.faces[ut].centermass(),yt=0;for(let X=0;X<4;X++){let Lt=it.dist(_[4*et+X]);Lt+Y<ct?(ct=Lt,yt=1<<X):Lt<ct+Y&&(yt|=1<<X)}if(yt=P[yt],yt>=0){let X=4*et+yt;W.push([X,U[X]])}}if(W.length>0){if(d[G].length===1)D[G]=W[0][0];else if(W.length===2&&W[0][1]===W[1][1]){let q=0,ut=v[W[0][0]>>2],et=v[W[1][0]>>2],ct=W[0][1];for(;q<3&&(ut===ct.charAt(q)||et===ct.charAt(q));)q++;if(q===3)throw Error("Internal error (2) in Speffz");if(q=(q+1)%3,ut===ct.charAt(q))D[G]=W[0][0];else if(et===ct.charAt(q))D[G]=W[1][0];else throw console.log(ut,et,ct,q,W),Error("Internal error (3) in Speffz")}}}}if(this.cubieSetNums=k,this.cubieOrdNums=D,this.cubieSetNames=l,this.cubieOrbitSizes=O,this.orbitOrientations=w,this.cubieValueMap=j,this.cubieSetCubies=K,this.options.fixedPieceType!==null){for(let S=0;S<d.length;S++)if(this.options.fixedPieceType==="v"&&d[S].length>2||this.options.fixedPieceType==="e"&&d[S].length===2||this.options.fixedPieceType==="f"&&d[S].length===1){this.fixedCubie=S;break}if(this.fixedCubie<0)throw Error(`Could not find a cubie of type ${this.options.fixedPieceType} to fix.`)}this.options.verbosity>0&&console.log(`# Cubie orbit sizes ${O}`)}unswizzle(i){let t=this.notationMapper.notationToInternal(i);return t===null?null:t.modified({family:this.swizzler.unswizzle(t.family)})}stringToBlockMove(i){let t=/^(([0-9]+)-)?([0-9]+)?([^0-9]+)([0-9]+'?)?$/,e=i.match(t);if(e===null)throw Error(`Bad move passed ${i}`);let r=e[4],s,o;if(e[2]!==void 0){if(e[3]===void 0)throw Error("Missing second number in range");s=parseInt(e[2],10)}e[3]!==void 0&&(o=parseInt(e[3],10));let n="1",f=1;return e[5]!==void 0&&(n=e[5],n[0]==="'"&&(n=`-${n.substring(1)}`),f=parseInt(n,10)),new a(new T(r,o,s),f)}parseMove(i){let t=this.notationMapper.notationToInternal(i);if(t===null)throw Error(`Bad move ${i.family}`);i=t;let e=i.family,r=!1;if(e.endsWith("v")&&e[0]<="Z"){if(i.innerLayer!==void 0||i.outerLayer!==void 0)throw Error("Cannot use a prefix with full cube rotations");e=e.slice(0,-1),r=!0}e.endsWith("w")&&e[0]<="Z"&&(e=e.slice(0,-1).toLowerCase());let s,o=-1,n=this.swizzler.unswizzle(e),f=!1;for(let p=0;p<this.movesetgeos.length;p++){let y=this.movesetgeos[p];n===y[0]&&(f=!0,s=y,o=p),n===y[2]&&(f=!1,s=y,o=p)}let c=1,h=1;if(e.toUpperCase()!==e&&(h=2),s===void 0)throw Error(`Bad grip in move ${i.family}`);i.outerLayer!==void 0&&(c=i.outerLayer),i.innerLayer!==void 0&&(i.outerLayer===void 0?(h=i.innerLayer,e<="Z"?c=h:c=1):h=i.innerLayer),c--,h--;let d=this.movePlaneSets;if(r&&(c=0,h=d[o].length),c<0||c>d[o].length||h<0||h>d[o].length)throw Error(`Bad slice spec ${c} ${h} vs ${d[o].length}`);if(!nn&&c===0&&h===d[o].length&&!r)throw Error("! full puzzle rotations must be specified with v suffix.");return[void 0,o,c,h,f,i.amount]}parsemove(i){i instanceof a&&(i=i.toString());let t=this.parseMove(this.stringToBlockMove(i));return t[0]=i,t}genperms(){let i="genperms";if(this.cmovesBySlice.length>0)return;let t=[];if(this.options.orientCenters){for(let e=0;e<this.cubies.length;e++)if(this.cubies[e].length===1){let r=this.cubies[e][0],s=this.getfaceindex(r),o=this.baseFaces[s].centermass();if(o.dist(this.faceCenterMass[r])<Y){let n=1<<s|1<<this.baseFaceCount,f=this.markedFaceLookup[n],c=this.basePlanes[f].makenormal(),h=-1,d=-1;for(let u=0;u<this.faces[r].length;u++){let l=this.faces[r].get(u),m=c.dot(l.sub(o));m>h&&(h=m,d=u)}let p=(d+1)%this.faces[r].length;if(Math.abs(c.dot(this.faces[r].get(p).sub(o))-h)<Y&&(d=p),d!==0){let u=[];for(let l=0;l<this.faces[r].length;l++)u.push(this.faces[r].get((l+d)%this.faces[r].length));this.faces[r]=new di(u)}let y=this.baseFaces[s].length;for(let u=1;u<y;u++)this.cubies[e].push(this.cubies[e][u-1]);this.duplicatedFaces[r]=y,this.duplicatedCubies[e]=y,this.orbitOrientations[this.cubieSetNums[e]]=y}}}for(let e=0;e<this.movePlaneSets.length;e++){let r=this.movePlaneSets[e],s=[],o=[r.length+1,0],n=1;for(;n*2<=r.length;)n*=2;for(let h=0;h<this.faces.length;h++){let d=0;if(r.length>0){let p=this.faceCenterMass[h].dot(r[0]);for(let y=n;y>0;y>>=1)d+y<=r.length&&p>r[d+y-1].a&&(d+=y);d=r.length-d}for(s.push(d);o.length<=d;)o.push(0);o[d]++}let f=new Array(o.length);for(let h=0;h<o.length;h++)f[h]=[];let c=[];for(let h=0;h<this.faces.length;h++){if(s[h]<0)continue;let d=[this.faceToCubie[h],this.faceToCubieOrd[h]],p=this.faceCenterMass[h],y=p,u=h,l=s[u];for(;;){s[u]=-1;let m=p.rotatepoint(this.moveRotations[e][0]);if(m.dist(y)<Y)break;u=this.findface(m),d.push(this.faceToCubie[u],this.faceToCubieOrd[u]),p=m}if(d.length>2&&this.options.orientCenters&&(this.cubies[d[0]].length===1||this.duplicatedCubies[d[0]]>1)&&this.faceCenterMass[h].dist(this.baseFaces[this.getfaceindex(h)].centermass())<Y){let m=this.faces[this.cubies[d[0]][0]];for(let w=0;w<d.length;w+=2){let C=this.faces[this.cubies[d[w]][0]],R=-1;for(let k=0;k<m.length;k++)if(C.get(k).dist(m.get(0))<Y){R=k;break}if(R<0)throw Error("Couldn't find rotation of center faces; ignoring for now.");d[w+1]=R,m=m.rotate(this.moveRotations[e][0])}}if(d.length===2&&this.options.orientCenters){let m=this.faceCenterMass[h].dot(this.movePlaneNormals[e]);for(let w=1;w<this.movesetorders[e];w++)m>0?d.push(d[0],w):d.push(d[0],(this.movesetorders[e]-w)%this.movesetorders[e])}if(d.length>2&&!c[d[0]]){if(d.length!==2*this.movesetorders[e])throw Error("Bad length in perm gen");for(let m of d)f[l].push(m)}for(let m=0;m<d.length;m+=2)c[d[m]]=!0}for(let h=0;h<f.length;h++)f[h]=f[h].slice();t.push(f)}if(this.cmovesBySlice=t,this.options.moveList){let e=[];for(let r of this.options.moveList)e.push(this.parsemove(r));this.parsedMoveList=e}this.faceListHash.clear(),this.faceCenterMass=[]}getboundarygeometry(){return{baseplanes:this.basePlanes,facenames:this.faceNames,faceplanes:this.facePlanes,vertexnames:this.vertexNames,edgenames:this.edgeNames,geonormals:this.geometryNormals}}getmovesets(i){let t=this.movePlaneSets[i].length,e=[];if(this.parsedMoveList!==void 0)for(let r of this.parsedMoveList)r[1]===i&&(r[4]?e.push([r[2],r[3]]):e.push([t-r[3],t-r[2]]),e.push(r[5]));else{let r=this.movesetgeos[i],s=r[1]!==r[3];if(this.options.vertexMoves&&s&&!this.options.allMoves){if(r[1]!==r[3])for(let o=0;o<t;o++)r[1]!=="v"?(this.options.outerBlockMoves?e.push([o+1,t]):e.push([o+1,o+1]),e.push(1)):(this.options.outerBlockMoves?e.push([0,o]):e.push([o,o]),e.push(1))}else for(let o=0;o<=t;o++)!this.options.allMoves&&o+o===t||(this.options.outerBlockMoves?o+o>t?e.push([o,t]):e.push([0,o]):e.push([o,o]),e.push(1))}if(this.fixedCubie>=0){let r=this.keyface3(this.faces[this.cubies[this.fixedCubie][0]])[i],s=[];for(let o=0;o<e.length;o+=2){let n=e[o];if(r>=n[0]&&r<=n[1])if(n[0]===0)n=[n[1]+1,t];else if(t===n[1])n=[0,n[0]-1];else throw Error("fixed cubie option would disconnect move");let f=!1;for(let c=0;c<s.length;c+=2)if(s[c][0]===n[0]&&s[c][1]===n[1]&&s[c+1]===e[o+1]){f=!0;break}f||(s.push(n),s.push(e[o+1]))}e=s}return e}graybyori(i){let t=this.cubies[i].length;return this.duplicatedCubies[i]&&(t=1),t===1&&(this.options.grayCenters||!this.options.includeCenterOrbits)||t===2&&(this.options.grayEdges||!this.options.includeEdgeOrbits)||t>2&&(this.options.grayCorners||!this.options.includeCornerOrbits)}skipbyori(i){let t=this.cubies[i].length;return this.duplicatedCubies[i]&&(t=1),t===1&&!this.options.includeCenterOrbits||t===2&&!this.options.includeEdgeOrbits||t>2&&!this.options.includeCornerOrbits}skipcubie(i){return this.skipbyori(i)}header(i){return`${i+on}
${i}
`}writegap(){let i=this.getOrbitsDef(!1),t=[],e=[];for(let s=0;s<i.moveOps.length;s++){let o=i.moveNames[s];i.forceNames[s]||(o=`M_${_e(this.notationMapper,o)}`),o=`M_${o}`;let n=!1;o[o.length-1]==="'"&&(o=o.substring(0,o.length-1),n=!0),e.push(o),n?t.push(`${o}:=${i.moveOps[s].toPermutation().invert().toGap()};`):t.push(`${o}:=${i.moveOps[s].toPermutation().toGap()};`)}t.push("Gen:=["),t.push(e.join(",")),t.push("];");let r=i.solved.identicalPieces();return t.push(`ip:=[${r.map(s=>`[${s.map(o=>o+1).join(",")}]`).join(",")}];`),t.push("# Size(Group(Gen));"),t.push("# Size(Stabilizer(Group(Gen), ip, OnTuplesSets));"),t.push(""),this.header("# ")+t.join(`
`)}writemathematica(){let i=this.getOrbitsDef(!1),t=[],e=[];t.push(`(* ${this.header("").trim()} *)`);for(let r=0;r<i.moveOps.length;r++){let s=`m${_e(this.notationMapper,i.moveNames[r])}`,o=!1;s[s.length-1]==="'"&&(s=s.substring(0,s.length-1),o=!0),e.push(s),o?t.push(`${s}=${i.moveOps[r].toPermutation().invert().toMathematica()};`):t.push(`${s}=${i.moveOps[r].toPermutation().toMathematica()};`)}return t.push(`gen={${e.join(",")}};`),t.join(`
`)}writeksolve(i="PuzzleGeometryPuzzle"){let t=this.getOrbitsDef(!1);return this.header("# ")+t.toKsolve(i,this.notationMapper).join(`
`)}getKPuzzleDefinition(i=!0,t=!0){let r=this.getOrbitsDef(i,t).toKPuzzleDefinition(t);if(r.experimentalPuzzleDescription=this.puzzleDescription,!r)throw Error("Missing definition!");return r}getMoveFromBits(i,t,e,r,s,o){let n=[],f=[],c=[];for(let p of this.cubieOrbitSizes)f.push(Mt(p)),c.push(zt(p));for(let p=i[0];p<=i[1];p++){let y=r[p];for(let u=0;u<y.length;u+=2*o){let l=y.slice(u,u+2*o),m=this.cubieSetNums[l[0]];for(let R=0;R<l.length;R+=2)l[R]=this.cubieOrdNums[l[R]];let w=2,C=3;e&&(w=l.length-2,C=l.length-1),f[m]===Mt(this.cubieOrbitSizes[m])&&(f[m]=f[m].slice(),this.orbitOrientations[m]>1&&!this.options.fixedOrientation&&(c[m]=c[m].slice()));for(let R=0;R<l.length;R+=2)f[m][l[(R+w)%l.length]]=l[R],this.orbitOrientations[m]>1&&!this.options.fixedOrientation&&(c[m][l[R]]=(l[(R+C)%l.length]-l[(R+1)%l.length]+2*this.orbitOrientations[m])%this.orbitOrientations[m])}}let h=new te(Mt(24),zt(24),1);for(let p=0;p<this.cubieSetNames.length;p++)if(!(s&&!s[p]))if(this.orbitOrientations[p]===1||this.options.fixedOrientation)f[p]===Mt(h.permutation.length)?(f[p]!==h.permutation&&(h=new te(f[p],c[p],1)),n.push(h)):n.push(new te(f[p],c[p],1));else{let y=new Array(c[p].length);for(let u=0;u<f[p].length;u++)y[u]=c[p][f[p][u]];n.push(new te(f[p],y,this.orbitOrientations[p]))}let d=new yr(n);return t!==1&&(d=d.multiplyByScalar(t)),d}omitSet(i){for(let t of this.options.excludeOrbits)if(t===i)return!0;return!1}diffmvsets(i,t,e,r){for(let s=0;s<i.length;s+=2){let o=!1;for(let n=0;!o&&n<t.length;n+=2)r?i[s][0]+t[n][1]===e&&i[s][1]+t[n][0]===e&&i[s+1]===t[n+1]&&(o=!0):i[s][0]===t[n][0]&&i[s][1]===t[n][1]&&i[s+1]===t[n+1]&&(o=!0);if(!o)return!0}return!1}getOrbitsDef(i,t=!0){let e=[];if(i)for(let l=0;l<this.cubieSetNames.length;l++)e.push(1);let r=[],s=[],o=[],n=[];for(let l=0;l<this.movePlaneSets.length;l++){let m=this.getmovesets(l);o.push(m),this.options.addRotations?n.push(1):n.push(0)}let f=[];for(let l=0;l<this.movePlaneSets.length;l++){let m=this.movePlaneSets[l].length,w=!1,C=o[l];for(let R=0;R<C.length;R+=2)C[R][0]===0&&C[R][1]===m&&(w=!0);f[l]=w}if(this.options.addRotations&&(this.options.moveList||this.options.fixedPieceType!==null)){for(let l=0;l<this.moveRotations.length;l++)n[l]=0;for(let l=0;l<this.movePlaneSets.length;l++){if(f[l]){n[l]=3;continue}for(let m=0;m<this.moveRotations.length;m++){let w=this.movePlaneNormals[l];for(let C=1;C*2<=this.movesetorders[m];C++){if(w=w.rotatepoint(this.moveRotations[m][0]),n[m]&C)continue;let R=-1,k=!1;for(let O=0;O<this.movePlaneNormals.length;O++)if(w.dist(this.movePlaneNormals[O])<Y){R=O;break}else if(w.dist(this.movePlaneNormals[O].smul(-1))<Y){R=O,k=!0;break}if(R<0)throw Error("Could not find rotation");let D=o[R];(D.length!==o[l].length||this.movePlaneSets[l].length!==this.movePlaneSets[R].length||this.diffmvsets(D,o[l],this.movePlaneSets[R].length,k))&&(n[m]|=C)}}}for(let l=0;l<this.moveRotations.length;l++)if(n[l]===0)n[l]=1;else if(n[l]===1)this.movesetorders[l]>3?n[l]=2:n[l]=0;else if(n[l]===3)n[l]=0;else throw Error("Impossible addrot val")}for(let l=0;l<this.movePlaneSets.length;l++)n[l]!==0&&!f[l]&&(o[l].push([0,this.movePlaneSets[l].length]),o[l].push(n[l]));for(let l=0;l<this.movePlaneSets.length;l++){let m=o[l],w=this.movesetorders[l];for(let k=0;k<m.length;k+=2)for(let D=0;D<k;D+=2)if(m[k][0]===m[D][0]&&m[k][1]===m[D][1])throw Error("Redundant moves in moveset.");let C=[];for(let k=0;k<m.length;k+=2)for(let D=m[k][0];D<=m[k][1];D++)C[D]=1;let R=this.cmovesBySlice[l];for(let k=0;k<R.length;k++){if(C[k]!==1)continue;let D=R[k];for(let O=0;O<D.length;O+=2*w){if(this.skipcubie(D[O]))continue;let j=this.cubieSetNums[D[O]];e[j]=1}}}for(let l=0;l<this.cubieSetNames.length;l++)if(e[l]){if(this.omitSet(this.cubieSetNames[l])){e[l]=0;continue}r.push(this.cubieSetNames[l]),s.push(new ui(this.cubieOrbitSizes[l],this.options.fixedOrientation?1:this.orbitOrientations[l]))}let c=[];for(let l=0;l<this.cubieSetNames.length;l++){if(!e[l]||this.omitSet(this.cubieSetNames[l]))continue;let m=Array(this.cubieOrbitSizes[l]).fill(-1),w=[];for(let C=0;C<this.cubieOrbitSizes[l];C++){if(i)m[C]=C;else{let R=this.cubieSetCubies[l][C];m[this.cubieOrdNums[R]]=this.cubieValueMap[R]}w.push(0)}c.push(new te(m,w,this.options.fixedOrientation?1:this.orbitOrientations[l]))}let h=[],d=[],p=[],y=[];if(t)for(let l=0;l<this.movePlaneSets.length;l++){let w=this.movePlaneSets[l].length,C=o[l],R=this.movesetgeos[l];for(let k=0;k<C.length;k+=2){let D=C[k],O,j=!1;if(this.parsedMoveList!==void 0)for(let K of this.parsedMoveList){if(K[1]!==l)continue;let S=[];K[4]?S=[K[2],K[3]]:S=[w-K[3],w-K[2]],S[0]===D[0]&&S[1]===D[1]&&(O=K[0],j=!K[4])}if(O)h.push(O),d.push(!0);else{let K=mn(R,D,w);j=K[1];let S=K[0];C[k+1]===1?h.push(S):h.push(S+C[k+1]),d.push(!1)}y.push(D[0]===0&&D[1]===w);let st=this.getMoveFromBits(D,C[k+1],j,this.cmovesBySlice[l],e,this.movesetorders[l]);p.push(st)}}let u=new ur(r,s,new mr(c),h,p,y,d);return this.options.optimizeOrbits&&(u=u.optimize()),this.options.scrambleAmount!==0&&u.scramble(this.options.scrambleAmount),u}getScramble(i=0){let t=this.getOrbitsDef(!1);return t.toKTransformationData(t.getScrambleTransformation(i))}getMovesAsPerms(){return this.getOrbitsDef(!1).moveOps.map(i=>i.toPermutation())}showcanon(i){Ho(this.getOrbitsDef(!1),i)}getsolved(){let i=[];for(let t=0;t<this.baseFaceCount;t++)for(let e=0;e<this.stickersPerFace;e++)i.push(t);return new pe(i)}getOrientationRotation(i){let[t,[e,r,s]]=i[0],o=new Z(0,e,-r,s),[n,[f,c,h]]=i[1],d=new Z(0,f,-c,h),p=null,y=null,u=this.swizzler.unswizzle(t),l=this.swizzler.unswizzle(n);for(let R of this.geometryNormals)u===R[1]&&(p=R[0]),l===R[1]&&(y=R[0]);if(!p)throw Error(`Could not find feature ${t}`);if(!y)throw Error(`Could not find feature ${n}`);let m=p.pointrotation(o);return y.rotatepoint(m).unproject(o).pointrotation(d.unproject(o)).mul(m)}getInitial3DRotation(){let i=this.baseFaceCount,t=null;if(this.options.puzzleOrientation?t=this.options.puzzleOrientation:this.options.puzzleOrientations&&(t=this.options.puzzleOrientations[i]),t||(t=cn()[i]),!t)throw Error("No default orientation?");return this.getOrientationRotation(t)}generate2dmapping(i=800,t=500,e=10,r=!1,s=.92){i-=2*e,t-=2*e;function o(b,L){let z=b[1][0]-b[0][0],_=b[1][1]-b[0][1],P=2*Math.PI/L,F=Math.cos(P),G=Math.sin(P);for(let W=2;W<L;W++){let q=z*F+_*G;_=_*F-z*G,z=q,b.push([b[W-1][0]+z,b[W-1][1]+_])}}this.genperms();let c=this.getboundarygeometry().facenames[0][0].length,h=this.net;if(h===null)throw Error("No net?");let d={},p=0,y=0,u=1,l=0;d[h[0][0]]=[[1,0],[0,0]],o(d[h[0][0]],c);for(let b of h){let L=b[0];if(!d[L])throw Error("Bad edge description; first edge not connected.");for(let z=1;z<b.length;z++){let _=b[z];_===""||d[_]||(d[_]=[d[L][z%c],d[L][(z+c-1)%c]],o(d[_],c))}}for(let b in d){let L=d[b];for(let z of L)p=Math.min(p,z[0]),u=Math.max(u,z[0]),y=Math.min(y,z[1]),l=Math.max(l,z[1])}let m=Math.min(i/(u-p),t/(l-y)),w=.5*(i-m*(u+p)),C=.5*(t-m*(l+y)),R={},k=this.getboundarygeometry(),D={},O=[[m+w,C],[w,C]];D[h[0][0]]=O,o(D[h[0][0]],c),R[this.faceNames[0][1]]=this.project2d(0,0,[new Z(0,O[0][0],O[0][1],0),new Z(0,O[1][0],O[1][1],0)]);let j=[];j[0]=0;for(let b of h){let L=b[0];if(!D[L])throw Error("Bad edge description; first edge not connected.");let z=-1;for(let P=0;P<k.facenames.length;P++)if(L===k.facenames[P][1]){z=P;break}if(z<0)throw Error(`Could not find first face name ${L}`);let _=k.facenames[z][0];for(let P=1;P<b.length;P++){let F=b[P];if(F===""||D[F])continue;D[F]=[D[L][P%c],D[L][(P+c-1)%c]],o(D[F],c);let G=j[z],W=_[(G+P)%c].sum(_[(G+P+c-1)%c]).smul(.5),q=Ae(k.edgenames,W),ut=k.edgenames[q][1],et=gn(ut,this.faceNames),ct=et[L===et[0]?1:0],it=-1;for(let X=0;X<k.facenames.length;X++)if(ct===k.facenames[X][1]){it=X;break}if(it<0)throw Error("Could not find second face name");let yt=k.facenames[it][0];for(let X=0;X<yt.length;X++)if(yt[X].sum(yt[(X+1)%c]).smul(.5).dist(W)<=Y){let xt=D[L][(P+c-1)%c],g=D[L][P%c];j[it]=X,R[ct]=this.project2d(it,X,[new Z(0,g[0],g[1],0),new Z(0,xt[0],xt[1],0)]);break}}}let st=0,K=0,S=this.getInitial3DRotation();for(let b of this.faces){r&&(b=b.rotate(S));for(let L=0;L<b.length;L++)st=Math.max(st,Math.abs(b.get(L).b)),K=Math.max(K,Math.abs(b.get(L).c))}let v=Math.min(t/K/2,(i-e)/st/4);return(b,L)=>{if(r){L=L.rotatepoint(S);let z=.5*e+.25*i,_=this.basePlanes[b].rotateplane(S).d<0?1:-1;return[e+i*.5+_*(z-L.b*v),e+t*.5+L.c*v]}else{let z=R[this.faceNames[b][1]];return[e+s*L.dot(z[0])+z[2].b,e+t-s*L.dot(z[1])-z[2].c]}}}generateUserFriendly2D(i,t,e){let r=an[this.baseFaceCount];if(!r)return null;this.genperms();let s=[],o=r.map((y,u)=>{let l=[];for(let R=0;R<y.length;R++)for(let k=0;k<this.faceNames.length;k++)this.faceNames[k][1]===y[R]&&(l[R]=k);let m=new Z(0,0,0,0);for(let R of l)m=m.sum(this.basePlanes[R].makenormal()),s[R]=u;m=m.normalize();let w=this.basePlanes[l[0]].makenormal(),C=w.sub(m.smul(w.dot(m))).normalize();return{up:C,right:m.cross(C),lo:[1e9,1e9],hi:[-1e9,-1e9]}});for(let y=0;y<this.baseFaceCount;y++){let u=o[s[y]];for(let l of this.faceNames[y][0]){let m=[l.dot(u.right),l.dot(u.up)];u.lo=[Math.min(u.lo[0],m[0]),Math.min(u.lo[1],m[1])],u.hi=[Math.max(u.hi[0],m[0]),Math.max(u.hi[1],m[1])]}}let n=.2*(o[0].hi[0]-o[0].lo[0]),f=-n,c=0;for(let y of o)f+=y.hi[0]-y.lo[0]+n,c=Math.max(c,y.hi[1]-y.lo[1]);let h=Math.min((i-2*e)/f,(t-2*e)/c),d=[],p=(i-h*f)/2;for(let y of o)d.push(p-h*y.lo[0]),p+=h*(y.hi[0]-y.lo[0]+n);return(y,u)=>{let l=s[y],m=o[l],w=(m.lo[1]+m.hi[1])/2;return[d[l]+h*u.dot(m.right),t/2-h*(u.dot(m.up)-w)]}}generatesvg(i=800,t=500,e=10,r=!1){let s=!r&&this.generateUserFriendly2D(i,t,e)||this.generate2dmapping(i,t,e,r);function o(p,y,u){return`<polygon id="${p}" class="sticker" style="fill: ${u}" points="${y.map(l=>`${l[0]} ${l[1]}`).join(" ")}"/>
`}let n=this.getsolved(),f=[],c=[];for(let p=0;p<this.baseFaceCount;p++)f[p]=this.colors[this.faceNames[p][1]];for(let p=0;p<this.faces.length;p++){let y=this.faces[p],u=Math.floor(p/this.stickersPerFace),l=[];for(let m=0;m<y.length;m++)l.push(s(u,y.get(m)));c.push(l)}let h=[];for(let p=0;p<this.baseFaceCount;p++){h.push("<g>"),h.push(`<title>${this.faceNames[p][1]}</title>
`);for(let y=0;y<this.stickersPerFace;y++){let u=p*this.stickersPerFace+y,l=this.faceToCubie[u],m=this.faceToCubieOrd[u],w=this.cubieSetNums[l],C=this.cubieOrdNums[l],R=this.graybyori(l)?"#808080":f[n.permutation[u]],k=`${this.cubieSetNames[w]}-l${C}-o${m}`;if(h.push(o(k,c[u],R)),this.duplicatedFaces[u])for(let D=1;D<this.duplicatedFaces[u];D++)k=`${this.cubieSetNames[w]}-l${C}-o${D}`,h.push(o(k,c[u],R))}h.push("</g>")}return`<svg id="svg" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 800 500">
<style type="text/css"><![CDATA[.sticker { stroke: #000000; stroke-width: 1px; }]]></style>
${h.join("")}</svg>`}get3d(i){let t=[],e=this.getInitial3DRotation(),r=[],s=.52*this.baseFaces[0].get(0).len();for(let c=0;c<this.baseFaces.length;c++){let h=this.baseFaces[c].rotate(e),d=this.faceNames[c][1];r.push({coords:hi(h,s),name:d})}for(let c=0;c<this.faces.length;c++){let h=Math.floor(c/this.stickersPerFace),d=this.faceToCubie[c],p=this.faceToCubieOrd[c],y=this.cubieSetNums[d],u=this.cubieOrdNums[d],l=this.graybyori(d)?i?.darkIgnoredOrbits?"#222222":"#808080":this.colors[this.faceNames[h][1]];i?.stickerColors&&(l=i.stickerColors[c]);let m=this.faces[c].rotate(e);t.push({coords:hi(m,s),color:l,orbit:this.cubieSetNames[y],ord:u,ori:p,face:h});let w=m;if(this.duplicatedFaces[c]){let C=w.length/this.duplicatedFaces[c];for(let R=1;R<this.duplicatedFaces[c];R++){for(let k=0;k<C;k++)w=w.rotateforward();t.push({coords:hi(w,s),color:l,orbit:this.cubieSetNames[y],ord:u,ori:R,face:h,isDup:!0})}}}let o=[];for(let c=0;c<this.movesetgeos.length;c++){let h=this.movesetgeos[c],d=this.movesetorders[c];for(let p of this.geometryNormals)h[0]===p[1]&&h[1]===p[2]&&(o.push({coordinates:Me(p[0].rotatepoint(e),1),quantumMove:new a(h[0]),order:d}),o.push({coordinates:Me(p[0].rotatepoint(e).smul(-1),1),quantumMove:new a(h[2]),order:d}))}let n=this.generate2dmapping(2880,2160,0,!1,1),f=(()=>{let c=e.invrot();return(h,d)=>{let p=new Z(0,d[0]*s,-d[1]*s,d[2]*s);p=p.rotatepoint(c);let y=n(h,p);return y[0]/=2880,y[1]=1-y[1]/2160,y}})().bind(this);return{stickers:t,faces:r,axis:o,unswizzle:this.unswizzle.bind(this),notationMapper:this.notationMapper,textureMapper:{getuv:f}}}getGeoNormal(i){let t=this.getInitial3DRotation(),e=this.swizzler.unswizzle(i);for(let r of this.geometryNormals)if(e===r[1]){let s=Me(r[0].rotatepoint(t),1);return Math.abs(s[0])<Y&&Math.abs(s[2])<Y&&(s[0]=0,s[2]=1e-6),s}}getfaceindex(i){let t=this.stickersPerFace;return Math.floor(i/t)}textForTwizzleExplorer(){return`Faces ${this.basePlaneRotations.length}
Stickers per face ${this.stickersPerFace}
Short edge ${this.shortestEdge}
Cubies ${this.cubies.length}
Edge distance ${this.edgeDistance}
Vertex distance ${this.vertexDistance}`}writeSchreierSims(i){let e=this.getOrbitsDef(!1).reassemblySize();i(`Reassembly size is ${e}`);let r=Er(this.getMovesAsPerms(),i),s=e/r;i(`Ratio is ${s}`)}},En=class{orbitNames;pg;constructor(i,t){this.pg=i,this.orbitNames=t.orbitNames}lookupMove(i){let t=this.pg.parseMove(i);if(this.pg.parsedMoveList){let o=!1;for(let n of this.pg.parsedMoveList)n[1]===t[1]&&n[2]===t[2]&&n[3]===t[3]&&n[4]===t[4]&&(o=!0);if(!o)return null}let e=[t[2],t[3]];if(!t[4]){let o=this.pg.movePlaneSets[t[1]].length;e=[o-t[3],o-t[2]]}let r=this.pg.getMoveFromBits(e,t[5],!t[4],this.pg.cmovesBySlice[t[1]],void 0,this.pg.movesetorders[t[1]]);return ur.transformToKTransformationData(this.orbitNames,r)}remapKPuzzleDefinition(i){return Fo(i,this.pg.notationMapper)}}});var xr={};Ft(xr,{experimentalIsBigCubeSolved:()=>Rn,normalizeBigCubeOrientation:()=>kr,puzzleOrientationBigCubeCache:()=>Cr,puzzleOrientationBigCubeIdx:()=>gi});function gi(i){let t=i.patternData.CORNERS.pieces[0],e=i.patternData.CORNERS.orientation[0];return[t,e]}function Cr(i){if(!Sn){let t=["","y","y2","y'","x2","x2 y","x2 y2","x2 y'"].map(r=>x.fromString(r)),e=new x("Rv Uv");for(let r of t){let s=i.algToTransformation(r);for(let o=0;o<4;o++){let[n,f]=gi(s.toKPattern());if(Dr[n][f]=new x([...r.childAlgNodes(),new mt(e,o)]).invert(),o===3)break;s=s.applyAlg(e)}}}return Dr}function kr(i){let[t,e]=gi(i),r=Cr(i.kpuzzle)[t][e];return i.applyAlg(r)}function Rn(i,t){return t.ignorePuzzleOrientation&&(i=kr(i)),i.isIdentical(i.kpuzzle.defaultPattern())}var Dr,Sn,vr=St(()=>{Kt();Dr=new Array(8).fill(0).map(()=>new Array(3)),Sn=!1});var Te={};Ft(Te,{cube3x3x3LLFaceSVG:()=>Cn,cube3x3x3LLSVG:()=>Dn,cube3x3x3SVG:()=>wn});var wn,Dn,Cn,Ge=St(()=>{wn=`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.0//EN"
       "http://www.w3.org/TR/2001/REC-SVG-20050904/DTD/svg11.dtd">
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 518 440" preserveAspectRatio="xMidYMid meet">
  <title>3x3x3</title>
  <defs>
    <g id="sticker">
        <rect x="0" y="0" width="1" height="1" stroke="black" stroke-width="0.04px" />
    </g>
    <g id="sticker-thin-v">
        <rect x="0" y="0" width="0.5" height="1" stroke="black" stroke-width="0.04px" style="opacity: 0.3;" />
    </g>
    <g id="sticker-thin-h">
        <rect x="0" y="0" width="1" height="0.5" stroke="black" stroke-width="0.04px" style="opacity: 0.3;" />
    </g>
  </defs>
  <g id="puzzle" transform="translate(5,40) scale(40)">
    <g class="hint-facelet">
      <use data-copy-id="CORNERS-l0-o1" href="#sticker-thin-v" transform="translate(6.5,2.1)" style="fill: red"/>
      <use data-copy-id="EDGES-l1-o1"   href="#sticker-thin-v" transform="translate(6.5,1.1)" style="fill: red"/>
      <use data-copy-id="CORNERS-l1-o2" href="#sticker-thin-v" transform="translate(6.5,0.1)" style="fill: red"/>

      <use data-copy-id="CORNERS-l2-o2" href="#sticker-thin-h" transform="translate(3.3,-0.6)" style="fill: #26f"/>
      <use data-copy-id="EDGES-l2-o1"   href="#sticker-thin-h" transform="translate(4.3,-0.6)" style="fill: #26f"/>
      <use data-copy-id="CORNERS-l1-o1" href="#sticker-thin-h" transform="translate(5.3,-0.6)" style="fill: #26f"/>

      <use data-copy-id="CORNERS-l3-o2" href="#sticker-thin-v" transform="translate(2.6,2.1)" style="fill: orange"/>
      <use data-copy-id="EDGES-l3-o1"   href="#sticker-thin-v" transform="translate(2.6,1.1)" style="fill: orange"/>
      <use data-copy-id="CORNERS-l2-o1" href="#sticker-thin-v" transform="translate(2.6,0.1)" style="fill: orange"/>
    </g>

    <!-- CORNERS -->
    <use id="CORNERS-l0-o0" href="#sticker" transform="translate(5.3,2.1)" style="fill: white"/>
    <use id="CORNERS-l0-o1" href="#sticker" transform="translate(6.5,3.3)" style="fill: red"/>
    <use id="CORNERS-l0-o2" href="#sticker" transform="translate(5.3,3.3)" style="fill: limegreen"/>

    <use id="CORNERS-l1-o0" href="#sticker" transform="translate(5.3,0.1)" style="fill: white"/>
    <use id="CORNERS-l1-o1" href="#sticker" transform="translate(9.7,3.3)" style="fill: #26f"/>
    <use id="CORNERS-l1-o2" href="#sticker" transform="translate(8.5,3.3)" style="fill: red"/>

    <use id="CORNERS-l2-o0" href="#sticker" transform="translate(3.3,0.1)" style="fill: white"/>
    <use id="CORNERS-l2-o1" href="#sticker" transform="translate(0.1,3.3)" style="fill: orange"/>
    <use id="CORNERS-l2-o2" href="#sticker" transform="translate(11.7,3.3)" style="fill: #26f"/>

    <use id="CORNERS-l3-o0" href="#sticker" transform="translate(3.3,2.1)" style="fill: white"/>
    <use id="CORNERS-l3-o1" href="#sticker" transform="translate(3.3,3.3)" style="fill: limegreen"/>
    <use id="CORNERS-l3-o2" href="#sticker" transform="translate(2.1,3.3)" style="fill: orange"/>

    <use id="CORNERS-l4-o0" href="#sticker" transform="translate(5.3,6.5)" style="fill: yellow"/>
    <use id="CORNERS-l4-o1" href="#sticker" transform="translate(5.3,5.3)" style="fill: limegreen"/>
    <use id="CORNERS-l4-o2" href="#sticker" transform="translate(6.5,5.3)" style="fill: red"/>

    <use id="CORNERS-l5-o0" href="#sticker" transform="translate(3.3,6.5)" style="fill: yellow"/>
    <use id="CORNERS-l5-o1" href="#sticker" transform="translate(2.1,5.3)" style="fill: orange"/>
    <use id="CORNERS-l5-o2" href="#sticker" transform="translate(3.3,5.3)" style="fill: limegreen"/>

    <use id="CORNERS-l6-o0" href="#sticker" transform="translate(3.3,8.5)" style="fill: yellow"/>
    <use id="CORNERS-l6-o1" href="#sticker" transform="translate(11.7,5.3)" style="fill: #26f"/>
    <use id="CORNERS-l6-o2" href="#sticker" transform="translate(0.1,5.3)"  style="fill: orange"/>

    <use id="CORNERS-l7-o0" href="#sticker" transform="translate(5.3,8.5)" style="fill: yellow"/>
    <use id="CORNERS-l7-o1" href="#sticker" transform="translate(8.5,5.3)" style="fill: red"/>
    <use id="CORNERS-l7-o2" href="#sticker" transform="translate(9.7,5.3)" style="fill: #26f"/>

    <!-- EDGES -->
    <use id="EDGES-l0-o0"  href="#sticker" transform="translate(4.3,2.1)" style="fill: white"/>
    <use id="EDGES-l0-o1"  href="#sticker" transform="translate(4.3,3.3)" style="fill: limegreen"/>

    <use id="EDGES-l1-o0"  href="#sticker" transform="translate(5.3,1.1)" style="fill: white"/>
    <use id="EDGES-l1-o1"  href="#sticker" transform="translate(7.5,3.3)" style="fill: red"/>

    <use id="EDGES-l2-o0"  href="#sticker" transform="translate(4.3,0.1)" style="fill: white"/>
    <use id="EDGES-l2-o1"  href="#sticker" transform="translate(10.7,3.3)" style="fill: #26f"/>

    <use id="EDGES-l3-o0"  href="#sticker" transform="translate(3.3,1.1)" style="fill: white"/>
    <use id="EDGES-l3-o1"  href="#sticker" transform="translate(1.1,3.3)" style="fill: orange"/>

    <use id="EDGES-l4-o0"  href="#sticker" transform="translate(4.3,6.5)" style="fill: yellow"/>
    <use id="EDGES-l4-o1"  href="#sticker" transform="translate(4.3,5.3)" style="fill: limegreen"/>

    <use id="EDGES-l5-o0" href="#sticker" transform="translate(5.3,7.5)" style="fill: yellow"/>
    <use id="EDGES-l5-o1" href="#sticker" transform="translate(7.5,5.3)" style="fill: red"/>

    <use id="EDGES-l6-o0" href="#sticker" transform="translate(4.3,8.5)" style="fill: yellow"/>
    <use id="EDGES-l6-o1" href="#sticker" transform="translate(10.7,5.3)" style="fill: #26f"/>

    <use id="EDGES-l7-o0"  href="#sticker" transform="translate(3.3,7.5)" style="fill: yellow"/>
    <use id="EDGES-l7-o1"  href="#sticker" transform="translate(1.1,5.3)" style="fill: orange"/>

    <use id="EDGES-l8-o0"  href="#sticker" transform="translate(5.3,4.3)" style="fill: limegreen"/>
    <use id="EDGES-l8-o1"  href="#sticker" transform="translate(6.5,4.3)" style="fill: red"/>

    <use id="EDGES-l9-o0"  href="#sticker" transform="translate(3.3,4.3)" style="fill: limegreen"/>
    <use id="EDGES-l9-o1"  href="#sticker" transform="translate(2.1,4.3)" style="fill: orange"/>

    <use id="EDGES-l10-o0" href="#sticker" transform="translate(9.7,4.3)" style="fill: #26f"/>
    <use id="EDGES-l10-o1" href="#sticker" transform="translate(8.5,4.3)" style="fill: red"/>

    <use id="EDGES-l11-o0" href="#sticker" transform="translate(11.7,4.3)" style="fill: #26f"/>
    <use id="EDGES-l11-o1" href="#sticker" transform="translate(0.1,4.3)" style="fill: orange"/>

    <!-- CENTERS -->
    <!-- TODO: Allow the same sticker to be reused for multiple orientations -->
    <use id="CENTERS-l0-o0" href="#sticker" transform="translate(4.3,1.1)" style="fill: white"/>
    <use id="CENTERS-l0-o1" href="#sticker" transform="translate(4.3,1.1)" style="fill: white"/>
    <use id="CENTERS-l0-o2" href="#sticker" transform="translate(4.3,1.1)" style="fill: white"/>
    <use id="CENTERS-l0-o3" href="#sticker" transform="translate(4.3,1.1)" style="fill: white"/>

    <use id="CENTERS-l1-o0" href="#sticker" transform="translate(1.1,4.3)" style="fill: orange"/>
    <use id="CENTERS-l1-o1" href="#sticker" transform="translate(1.1,4.3)" style="fill: orange"/>
    <use id="CENTERS-l1-o2" href="#sticker" transform="translate(1.1,4.3)" style="fill: orange"/>
    <use id="CENTERS-l1-o3" href="#sticker" transform="translate(1.1,4.3)" style="fill: orange"/>

    <use id="CENTERS-l2-o0" href="#sticker" transform="translate(4.3,4.3)" style="fill: limegreen"/>
    <use id="CENTERS-l2-o1" href="#sticker" transform="translate(4.3,4.3)" style="fill: limegreen"/>
    <use id="CENTERS-l2-o2" href="#sticker" transform="translate(4.3,4.3)" style="fill: limegreen"/>
    <use id="CENTERS-l2-o3" href="#sticker" transform="translate(4.3,4.3)" style="fill: limegreen"/>

    <use id="CENTERS-l3-o0" href="#sticker" transform="translate(7.5,4.3)" style="fill: red"/>
    <use id="CENTERS-l3-o1" href="#sticker" transform="translate(7.5,4.3)" style="fill: red"/>
    <use id="CENTERS-l3-o2" href="#sticker" transform="translate(7.5,4.3)" style="fill: red"/>
    <use id="CENTERS-l3-o3" href="#sticker" transform="translate(7.5,4.3)" style="fill: red"/>

    <use id="CENTERS-l4-o0" href="#sticker" transform="translate(10.7,4.3)" style="fill: #26f"/>
    <use id="CENTERS-l4-o1" href="#sticker" transform="translate(10.7,4.3)" style="fill: #26f"/>
    <use id="CENTERS-l4-o2" href="#sticker" transform="translate(10.7,4.3)" style="fill: #26f"/>
    <use id="CENTERS-l4-o3" href="#sticker" transform="translate(10.7,4.3)" style="fill: #26f"/>

    <use id="CENTERS-l5-o0" href="#sticker" transform="translate(4.3,7.5)" style="fill: yellow"/>
    <use id="CENTERS-l5-o1" href="#sticker" transform="translate(4.3,7.5)" style="fill: yellow"/>
    <use id="CENTERS-l5-o2" href="#sticker" transform="translate(4.3,7.5)" style="fill: yellow"/>
    <use id="CENTERS-l5-o3" href="#sticker" transform="translate(4.3,7.5)" style="fill: yellow"/>
  </g>

</svg>
`,Dn=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="288px" height="288px" viewBox="-16 -16 288 288" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <title>3x3x3 LL</title>
  <defs>
    <g id="sticker">
        <rect x="-10" y="-10" width="1" height="1" stroke="black" stroke-width="0.04px" />
    </g>
  </defs>
  <g id="3x3x3-LL" stroke="none" stroke-width="4" style="none" stroke-linejoin="round">
    <rect id="CENTERS-l0-o0" stroke="#000000" style="fill: white" x="96" y="96" width="64" height="64"></rect>
    <rect id="CENTERS-l0-o1" stroke="#000000" style="fill: white" x="96" y="96" width="64" height="64"></rect>
    <rect id="CENTERS-l0-o2" stroke="#000000" style="fill: white" x="96" y="96" width="64" height="64"></rect>
    <rect id="CENTERS-l0-o3" stroke="#000000" style="fill: white" x="96" y="96" width="64" height="64"></rect>

    <rect    id="CORNERS-l0-o0" stroke="#000000" style="fill: white" x="160" y="160" width="64" height="64"></rect>
    <polygon id="CORNERS-l0-o1" stroke="#000000" style="fill: red" points="224 160 252 160 252 252 224 224"></polygon>
    <polygon id="CORNERS-l0-o2" stroke="#000000" style="fill: limegreen" transform="translate(206, 238) scale(1, -1) rotate(-90) translate(-206, -238) " points="192 192 220 192 220 284 192 256"></polygon>
    <rect    id="CORNERS-l1-o0" stroke="#000000" style="fill: white" x="160" y="32" width="64" height="64"></rect>
    <polygon id="CORNERS-l1-o1" stroke="#000000" style="fill: #26f" transform="translate(206, 18) rotate(-90) translate(-206, -18) " points="192 -28 220 -28 220 64 192 36"></polygon>
    <polygon id="CORNERS-l1-o2" stroke="#000000" style="fill: red" transform="translate(238, 50) scale(1, -1) translate(-238, -50) " points="224 4 252 4 252 96 224 68"></polygon>
    <rect    id="CORNERS-l2-o0" stroke="#000000" style="fill: white" x="32" y="32" width="64" height="64"></rect>
    <polygon id="CORNERS-l2-o1" stroke="#000000" style="fill: orange" transform="translate(18, 50) scale(-1, -1) translate(-18, -50) " points="4 4 32 4 32 96 4 68"></polygon>
    <polygon id="CORNERS-l2-o2" stroke="#000000" style="fill: #26f" transform="translate(50, 18) scale(1, -1) rotate(90) translate(-50, -18) " points="36 -28 64 -28 64 64 36 36"></polygon>
    <rect    id="CORNERS-l3-o0" stroke="#000000" style="fill: white" x="32" y="160" width="64" height="64"></rect>
    <polygon id="CORNERS-l3-o1" stroke="#000000" style="fill: limegreen" transform="translate(50, 238) rotate(90) translate(-50, -238) " points="36 192 64 192 64 284 36 256"></polygon>
    <polygon id="CORNERS-l3-o2" stroke="#000000" style="fill: orange" transform="translate(18, 206) scale(-1, 1) translate(-18, -206) " points="4 160 32 160 32 252 4 224"></polygon>

    <rect id="EDGES-l0-o0" stroke="#000000" style="fill: white" x="96" y="160" width="64" height="64"></rect>
    <rect id="EDGES-l0-o1" stroke="#000000" style="fill: limegreen" transform="translate(128, 238) scale(1, -1) rotate(90) translate(-128, -238) " x="114" y="206" width="28" height="64"></rect>
    <rect id="EDGES-l1-o0" stroke="#000000" style="fill: white" x="160" y="96" width="64" height="64"></rect>
    <rect id="EDGES-l1-o1" stroke="#000000" style="fill: red" x="224" y="96" width="28" height="64"></rect>
    <rect id="EDGES-l2-o0" stroke="#000000" style="fill: white" x="96" y="32" width="64" height="64"></rect>
    <rect id="EDGES-l2-o1" stroke="#000000" style="fill: #26f" transform="translate(128, 18) scale(1, -1) rotate(90) translate(-128, -18) " x="114" y="-14" width="28" height="64"></rect>
    <rect id="EDGES-l3-o0" stroke="#000000" style="fill: white" x="32" y="96" width="64" height="64"></rect>
    <rect id="EDGES-l3-o1" stroke="#000000" style="fill: orange" x="4" y="96" width="28" height="64"></rect>

  </g>
  <g style="opacity: 0">
    <!-- CORNERS -->
    <use id="CORNERS-l4-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l4-o1" href="#sticker" style="fill: limegreen"/>
    <use id="CORNERS-l4-o2" href="#sticker" style="fill: red"/>

    <use id="CORNERS-l5-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l5-o1" href="#sticker" style="fill: orange"/>
    <use id="CORNERS-l5-o2" href="#sticker" style="fill: limegreen"/>

    <use id="CORNERS-l6-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l6-o1" href="#sticker" style="fill: #26f"/>
    <use id="CORNERS-l6-o2" href="#sticker"  style="fill: orange"/>

    <use id="CORNERS-l7-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l7-o1" href="#sticker" style="fill: red"/>
    <use id="CORNERS-l7-o2" href="#sticker" style="fill: #26f"/>

    <!-- EDGES -->
    <use id="EDGES-l4-o0"  href="#sticker" style="fill: yellow"/>
    <use id="EDGES-l4-o1"  href="#sticker" style="fill: limegreen"/>

    <use id="EDGES-l5-o0" href="#sticker" style="fill: yellow"/>
    <use id="EDGES-l5-o1" href="#sticker" style="fill: red"/>

    <use id="EDGES-l6-o0" href="#sticker" style="fill: yellow"/>
    <use id="EDGES-l6-o1" href="#sticker" style="fill: #26f"/>

    <use id="EDGES-l7-o0"  href="#sticker" style="fill: yellow"/>
    <use id="EDGES-l7-o1"  href="#sticker" style="fill: orange"/>

    <use id="EDGES-l8-o0"  href="#sticker" style="fill: limegreen"/>
    <use id="EDGES-l8-o1"  href="#sticker" style="fill: red"/>

    <use id="EDGES-l9-o0"  href="#sticker" style="fill: limegreen"/>
    <use id="EDGES-l9-o1"  href="#sticker" style="fill: orange"/>

    <use id="EDGES-l10-o0" href="#sticker" style="fill: #26f"/>
    <use id="EDGES-l10-o1" href="#sticker" style="fill: red"/>

    <use id="EDGES-l11-o0" href="#sticker" style="fill: #26f"/>
    <use id="EDGES-l11-o1" href="#sticker" style="fill: orange"/>

    <!-- CENTERS -->
    <!-- TODO: Allow the same sticker to be reused for multiple orientations -->
    <use id="CENTERS-l1-o0" href="#sticker" style="fill: orange"/>
    <use id="CENTERS-l1-o1" href="#sticker" style="fill: orange"/>
    <use id="CENTERS-l1-o2" href="#sticker" style="fill: orange"/>
    <use id="CENTERS-l1-o3" href="#sticker" style="fill: orange"/>

    <use id="CENTERS-l2-o0" href="#sticker" style="fill: limegreen"/>
    <use id="CENTERS-l2-o1" href="#sticker" style="fill: limegreen"/>
    <use id="CENTERS-l2-o2" href="#sticker" style="fill: limegreen"/>
    <use id="CENTERS-l2-o3" href="#sticker" style="fill: limegreen"/>

    <use id="CENTERS-l3-o0" href="#sticker" style="fill: red"/>
    <use id="CENTERS-l3-o1" href="#sticker" style="fill: red"/>
    <use id="CENTERS-l3-o2" href="#sticker" style="fill: red"/>
    <use id="CENTERS-l3-o3" href="#sticker" style="fill: red"/>

    <use id="CENTERS-l4-o0" href="#sticker" style="fill: #26f"/>
    <use id="CENTERS-l4-o1" href="#sticker" style="fill: #26f"/>
    <use id="CENTERS-l4-o2" href="#sticker" style="fill: #26f"/>
    <use id="CENTERS-l4-o3" href="#sticker" style="fill: #26f"/>

    <use id="CENTERS-l5-o0" href="#sticker" style="fill: yellow"/>
    <use id="CENTERS-l5-o1" href="#sticker" style="fill: yellow"/>
    <use id="CENTERS-l5-o2" href="#sticker" style="fill: yellow"/>
    <use id="CENTERS-l5-o3" href="#sticker" style="fill: yellow"/>
  </g>
</svg>`,Cn=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="204px" height="204px" viewBox="30 30 196 196" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <title>3x3x3 LL</title>
  <defs>
    <g id="sticker">
        <rect x="-10" y="-10" width="1" height="1" stroke="black" stroke-width="0.04px" />
    </g>
  </defs>
  <g id="3x3x3-LL" stroke="none" stroke-width="4" style="none" stroke-linejoin="round">
    <rect x="32" y="32" width="192" height="192" stroke="black" stroke-width="16px" />
    <rect id="CENTERS-l0-o0" stroke="#000000" style="fill: white" x="96" y="96" width="64" height="64"></rect>
    <rect id="CENTERS-l0-o1" stroke="#000000" style="fill: white" x="96" y="96" width="64" height="64"></rect>
    <rect id="CENTERS-l0-o2" stroke="#000000" style="fill: white" x="96" y="96" width="64" height="64"></rect>
    <rect id="CENTERS-l0-o3" stroke="#000000" style="fill: white" x="96" y="96" width="64" height="64"></rect>

    <rect id="CORNERS-l0-o0" stroke="#000000" style="fill: white" x="160" y="160" width="64" height="64"></rect>
    <rect id="CORNERS-l1-o0" stroke="#000000" style="fill: white" x="160" y="32" width="64" height="64"></rect>
    <rect id="CORNERS-l2-o0" stroke="#000000" style="fill: white" x="32" y="32" width="64" height="64"></rect>
    <rect id="CORNERS-l3-o0" stroke="#000000" style="fill: white" x="32" y="160" width="64" height="64"></rect>

    <rect id="EDGES-l0-o0" stroke="#000000" style="fill: white" x="96" y="160" width="64" height="64"></rect>
    <rect id="EDGES-l1-o0" stroke="#000000" style="fill: white" x="160" y="96" width="64" height="64"></rect>
    <rect id="EDGES-l2-o0" stroke="#000000" style="fill: white" x="96" y="32" width="64" height="64"></rect>
    <rect id="EDGES-l3-o0" stroke="#000000" style="fill: white" x="32" y="96" width="64" height="64"></rect>
  </g>
  <g style="opacity: 0">
    <polygon id="CORNERS-l0-o1" stroke="#000000" style="fill: red" points="224 160 252 160 252 252 224 224"></polygon>
    <polygon id="CORNERS-l0-o2" stroke="#000000" style="fill: limegreen" transform="translate(206, 238) scale(1, -1) rotate(-90) translate(-206, -238) " points="192 192 220 192 220 284 192 256"></polygon>
    <polygon id="CORNERS-l1-o1" stroke="#000000" style="fill: #26f" transform="translate(206, 18) rotate(-90) translate(-206, -18) " points="192 -28 220 -28 220 64 192 36"></polygon>
    <polygon id="CORNERS-l1-o2" stroke="#000000" style="fill: red" transform="translate(238, 50) scale(1, -1) translate(-238, -50) " points="224 4 252 4 252 96 224 68"></polygon>
    <polygon id="CORNERS-l2-o1" stroke="#000000" style="fill: orange" transform="translate(18, 50) scale(-1, -1) translate(-18, -50) " points="4 4 32 4 32 96 4 68"></polygon>
    <polygon id="CORNERS-l2-o2" stroke="#000000" style="fill: #26f" transform="translate(50, 18) scale(1, -1) rotate(90) translate(-50, -18) " points="36 -28 64 -28 64 64 36 36"></polygon>
    <polygon id="CORNERS-l3-o1" stroke="#000000" style="fill: limegreen" transform="translate(50, 238) rotate(90) translate(-50, -238) " points="36 192 64 192 64 284 36 256"></polygon>
    <polygon id="CORNERS-l3-o2" stroke="#000000" style="fill: orange" transform="translate(18, 206) scale(-1, 1) translate(-18, -206) " points="4 160 32 160 32 252 4 224"></polygon>

    <rect id="EDGES-l0-o1" stroke="#000000" style="fill: limegreen" transform="translate(128, 238) scale(1, -1) rotate(90) translate(-128, -238) " x="114" y="206" width="28" height="64"></rect>
    <rect id="EDGES-l1-o1" stroke="#000000" style="fill: red" x="224" y="96" width="28" height="64"></rect>
    <rect id="EDGES-l2-o1" stroke="#000000" style="fill: #26f" transform="translate(128, 18) scale(1, -1) rotate(90) translate(-128, -18) " x="114" y="-14" width="28" height="64"></rect>
    <rect id="EDGES-l3-o1" stroke="#000000" style="fill: orange" x="4" y="96" width="28" height="64"></rect>

    <!-- CORNERS -->
    <use id="CORNERS-l4-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l4-o1" href="#sticker" style="fill: limegreen"/>
    <use id="CORNERS-l4-o2" href="#sticker" style="fill: red"/>

    <use id="CORNERS-l5-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l5-o1" href="#sticker" style="fill: orange"/>
    <use id="CORNERS-l5-o2" href="#sticker" style="fill: limegreen"/>

    <use id="CORNERS-l6-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l6-o1" href="#sticker" style="fill: #26f"/>
    <use id="CORNERS-l6-o2" href="#sticker"  style="fill: orange"/>

    <use id="CORNERS-l7-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l7-o1" href="#sticker" style="fill: red"/>
    <use id="CORNERS-l7-o2" href="#sticker" style="fill: #26f"/>

    <!-- EDGES -->
    <use id="EDGES-l4-o0"  href="#sticker" style="fill: yellow"/>
    <use id="EDGES-l4-o1"  href="#sticker" style="fill: limegreen"/>

    <use id="EDGES-l5-o0" href="#sticker" style="fill: yellow"/>
    <use id="EDGES-l5-o1" href="#sticker" style="fill: red"/>

    <use id="EDGES-l6-o0" href="#sticker" style="fill: yellow"/>
    <use id="EDGES-l6-o1" href="#sticker" style="fill: #26f"/>

    <use id="EDGES-l7-o0"  href="#sticker" style="fill: yellow"/>
    <use id="EDGES-l7-o1"  href="#sticker" style="fill: orange"/>

    <use id="EDGES-l8-o0"  href="#sticker" style="fill: limegreen"/>
    <use id="EDGES-l8-o1"  href="#sticker" style="fill: red"/>

    <use id="EDGES-l9-o0"  href="#sticker" style="fill: limegreen"/>
    <use id="EDGES-l9-o1"  href="#sticker" style="fill: orange"/>

    <use id="EDGES-l10-o0" href="#sticker" style="fill: #26f"/>
    <use id="EDGES-l10-o1" href="#sticker" style="fill: red"/>

    <use id="EDGES-l11-o0" href="#sticker" style="fill: #26f"/>
    <use id="EDGES-l11-o1" href="#sticker" style="fill: orange"/>

    <!-- CENTERS -->
    <!-- TODO: Allow the same sticker to be reused for multiple orientations -->
    <use id="CENTERS-l1-o0" href="#sticker" style="fill: orange"/>
    <use id="CENTERS-l1-o1" href="#sticker" style="fill: orange"/>
    <use id="CENTERS-l1-o2" href="#sticker" style="fill: orange"/>
    <use id="CENTERS-l1-o3" href="#sticker" style="fill: orange"/>

    <use id="CENTERS-l2-o0" href="#sticker" style="fill: limegreen"/>
    <use id="CENTERS-l2-o1" href="#sticker" style="fill: limegreen"/>
    <use id="CENTERS-l2-o2" href="#sticker" style="fill: limegreen"/>
    <use id="CENTERS-l2-o3" href="#sticker" style="fill: limegreen"/>

    <use id="CENTERS-l3-o0" href="#sticker" style="fill: red"/>
    <use id="CENTERS-l3-o1" href="#sticker" style="fill: red"/>
    <use id="CENTERS-l3-o2" href="#sticker" style="fill: red"/>
    <use id="CENTERS-l3-o3" href="#sticker" style="fill: red"/>

    <use id="CENTERS-l4-o0" href="#sticker" style="fill: #26f"/>
    <use id="CENTERS-l4-o1" href="#sticker" style="fill: #26f"/>
    <use id="CENTERS-l4-o2" href="#sticker" style="fill: #26f"/>
    <use id="CENTERS-l4-o3" href="#sticker" style="fill: #26f"/>

    <use id="CENTERS-l5-o0" href="#sticker" style="fill: yellow"/>
    <use id="CENTERS-l5-o1" href="#sticker" style="fill: yellow"/>
    <use id="CENTERS-l5-o2" href="#sticker" style="fill: yellow"/>
    <use id="CENTERS-l5-o3" href="#sticker" style="fill: yellow"/>
  </g>
</svg>`});function vn(i){return xn[i]}async function ie(i,t){return(await Nn(i,t)).toStickeringMask()}async function Nn(i,t){let e=await i.kpuzzle(),r=new Si(e),s=new Ri(e),o=()=>s.move("U"),n=()=>s.or(s.moves(["U","D"])),f=()=>s.or(s.moves(["L","R"])),c=()=>s.not(f()),h=()=>s.not(o()),d=()=>s.orbitPrefix("CENTER"),p=K=>s.and([s.move(K),d()]),y=()=>s.orbitPrefix("EDGE"),u=K=>s.and([s.and(s.moves(K)),y()]),l=()=>s.or([s.orbitPrefix("CORNER"),s.orbitPrefix("C4RNER"),s.orbitPrefix("C5RNER")]),m=()=>s.or([c(),s.and([o(),y()])]),w=()=>s.and([o(),d()]),C=()=>s.and([s.and(s.moves(["F","R"])),y()]),R=()=>s.and([s.and(s.moves(["F","R"])),l(),s.not(o())]),k=()=>s.or([R(),C()]);function D(){r.set(h(),E.Dim)}function O(){r.set(o(),E.PermuteNonPrimary),r.set(w(),E.Dim)}function j(){r.set(o(),E.IgnoreNonPrimary),r.set(w(),E.Regular)}function st(){r.set(o(),E.Ignoriented),r.set(w(),E.Dim)}switch(t){case"full":break;case"PLL":{D(),O();break}case"CLS":{D(),r.set(R(),E.Regular),r.set(o(),E.Ignoriented),r.set(s.and([o(),d()]),E.Dim),r.set(s.and([o(),l()]),E.IgnoreNonPrimary);break}case"OLL":{D(),j();break}case"EOLL":{D(),j(),r.set(s.and([o(),l()]),E.Ignored);break}case"COLL":{D(),r.set(s.and([o(),y()]),E.Ignoriented),r.set(s.and([o(),d()]),E.Dim),r.set(s.and([o(),l()]),E.Regular);break}case"OCLL":{D(),st(),r.set(s.and([o(),l()]),E.IgnoreNonPrimary);break}case"CPLL":{D(),r.set(s.and([l(),o()]),E.PermuteNonPrimary),r.set(s.and([s.not(l()),o()]),E.Dim);break}case"CLL":{D(),r.set(s.not(s.and([l(),o()])),E.Dim);break}case"EPLL":{D(),r.set(o(),E.Dim),r.set(s.and([o(),y()]),E.PermuteNonPrimary);break}case"ELL":{D(),r.set(o(),E.Dim),r.set(s.and([o(),y()]),E.Regular);break}case"ELS":{D(),j(),r.set(s.and([o(),l()]),E.Ignored),r.set(C(),E.Regular),r.set(R(),E.Ignored);break}case"LL":{D();break}case"F2L":{r.set(o(),E.Ignored);break}case"ZBLL":{D(),r.set(o(),E.PermuteNonPrimary),r.set(w(),E.Dim),r.set(s.and([o(),l()]),E.Regular);break}case"ZBLS":{D(),r.set(k(),E.Regular),j(),r.set(s.and([o(),l()]),E.Ignored);break}case"VLS":{D(),r.set(k(),E.Regular),j();break}case"WVLS":{D(),r.set(k(),E.Regular),r.set(s.and([o(),y()]),E.Ignoriented),r.set(s.and([o(),d()]),E.Dim),r.set(s.and([o(),l()]),E.IgnoreNonPrimary);break}case"LS":{D(),r.set(k(),E.Regular),r.set(o(),E.Ignored),r.set(w(),E.Dim);break}case"LSOLL":{D(),j(),r.set(k(),E.Regular);break}case"LSOCLL":{D(),st(),r.set(s.and([o(),l()]),E.IgnoreNonPrimary),r.set(k(),E.Regular);break}case"EO":{r.set(l(),E.Ignored),r.set(y(),E.OrientationWithoutPermutation);break}case"EOline":{r.set(l(),E.Ignored),r.set(y(),E.OrientationWithoutPermutation),r.set(s.and(s.moves(["D","M"])),E.Regular);break}case"EOcross":{r.set(y(),E.OrientationWithoutPermutation),r.set(s.move("D"),E.Regular),r.set(l(),E.Ignored);break}case"CMLL":{r.set(h(),E.Dim),r.set(m(),E.Ignored),r.set(s.and([o(),l()]),E.Regular);break}case"L10P":{r.set(s.not(m()),E.Dim),r.set(s.and([l(),o()]),E.Regular);break}case"L6E":{r.set(s.not(m()),E.Dim);break}case"L6EO":{r.set(s.not(m()),E.Dim),r.set(m(),E.ExperimentalOrientationWithoutPermutation2),r.set(s.and([d(),n()]),E.ExperimentalOrientationWithoutPermutation2),r.set(s.and([s.move("M"),s.move("E")]),E.Ignored);break}case"Daisy":{r.set(s.all(),E.Ignored),r.set(d(),E.Dim),r.set(s.and([s.move("D"),d()]),E.Regular),r.set(s.and([s.move("U"),y()]),E.IgnoreNonPrimary);break}case"Cross":{r.set(s.all(),E.Ignored),r.set(d(),E.Dim),r.set(s.and([s.move("D"),d()]),E.Regular),r.set(s.and([s.move("D"),y()]),E.Regular);break}case"2x2x2":{r.set(s.or(s.moves(["U","F","R"])),E.Ignored),r.set(s.and([s.or(s.moves(["U","F","R"])),d()]),E.Dim);break}case"2x2x3":{r.set(s.all(),E.Dim),r.set(s.or(s.moves(["U","F","R"])),E.Ignored),r.set(s.and([s.or(s.moves(["U","F","R"])),d()]),E.Dim),r.set(s.and([s.move("F"),s.not(s.or(s.moves(["U","R"])))]),E.Regular);break}case"G1":{r.set(s.all(),E.ExperimentalOrientationWithoutPermutation2),r.set(s.or(s.moves(["E"])),E.OrientationWithoutPermutation),r.set(s.and(s.moves(["E","S"])),E.Ignored);break}case"L2C":{r.set(s.or(s.moves(["L","R","B","D"])),E.Dim),r.set(s.not(d()),E.Ignored);break}case"PBL":{r.set(s.all(),E.Ignored),r.set(s.or(s.moves(["U","D"])),E.PermuteNonPrimary);break}case"FirstBlock":{r.set(s.not(s.and([s.and(s.moves(["L"])),s.not(o())])),E.Ignored),r.set(p("R"),E.Dim);break}case"SecondBlock":{r.set(s.not(s.and([s.and(s.moves(["L"])),s.not(o())])),E.Ignored),r.set(s.and([s.and(s.moves(["L"])),s.not(o())]),E.Dim),r.set(s.and([s.and(s.moves(["R"])),s.not(o())]),E.Regular);break}case"EODF":{D(),r.set(s.or([R(),s.and([o(),l()])]),E.Ignored),r.set(s.or([s.and([o(),y()]),C()]),E.OrientationWithoutPermutation),r.set(u(["D","F"]),E.Regular),r.set(p("F"),E.Regular);break}case"Void Cube":{r.set(d(),E.Invisible);break}case"picture":case"invisible":{r.set(s.all(),E.Invisible);break}case"centers-only":{r.set(s.not(d()),E.Ignored);break}case"opposite-centers":{r.set(s.not(s.and([d(),s.or(s.moves(["U","D"]))])),E.Ignored);break}case"OBL":{r.set(s.or(s.moves(["U","D"])),E.IgnoreNonPrimary);break}default:console.warn(`Unsupported stickering for ${i.id}: ${t}. Setting all pieces to dim.`),r.set(s.and(s.moves([])),E.Dim)}return r}async function Re(i,t){let e=[],r=[];for(let[s,o]of Object.entries(bn))o.groups&&(i in o.groups?e.push(s):t?.use3x3x3Fallbacks&&"3x3x3"in o.groups&&r.push(s));return e.concat(r)}function H(i){let t=new Ue(i);return()=>t}async function Fe(i){return(await Promise.resolve().then(()=>(me(),ye))).getPuzzleGeometryByName(i,{allMoves:!0,orientCenters:!0,addRotations:!0})}async function Ln(i){return(await Promise.resolve().then(()=>(me(),ye))).getPuzzleGeometryByName(i)}async function zr(i,t,e){let r=await i,s=r.getKPuzzleDefinition(!0);s.name=t;let o=await Promise.resolve().then(()=>(me(),ye)),n=new o.ExperimentalPGNotation(r,r.getOrbitsDef(!0));if(e){let f=new Set(e);for(let[c,h]of Object.entries(s.defaultPattern))f.has(c)&&(h.orientationMod=new Array(h.pieces.length).fill(1))}return new Rt(n.remapKPuzzleDefinition(s),{experimentalPGNotation:n})}function An(i){return new Ue(async()=>{let t=await i();return{quantumMoveOrder:e=>t.moveToTransformation(new a(e)).repetitionOrder()}})}function wi(i){let t=i.patternData.CENTERS.pieces[0],e=i.patternData.CENTERS.pieces[5],r=i.patternData.CENTERS.pieces[1],s=r;return t<r&&s--,e<r&&s--,[t,s]}function Di(){if(!On){let i=["","z","x","z'","x'","x2"].map(e=>x.fromString(e)),t=new x("y");for(let e of i){let r=se.algToTransformation(e);for(let s=0;s<4;s++){r=r.applyAlg(t);let[o,n]=wi(r.toKPattern());Lr[o][n]=r.invert()}}}return Lr}function _r(i){let[t,e]=wi(i),r=Di()[t][e];return i.applyTransformation(r)}function zn(i,t){return t.ignorePuzzleOrientation&&(i=_r(i)),t.ignoreCenterOrientation&&(i=new vt(i.kpuzzle,{EDGES:i.patternData.EDGES,CORNERS:i.patternData.CORNERS,CENTERS:{pieces:i.patternData.CENTERS.pieces,orientation:new Array(6).fill(0)}})),!!i.experimentalToTransformation()?.isIdentityTransformation()}async function Ci(i,t){return(await Promise.resolve().then(()=>(me(),ye))).getPuzzleGeometryByDesc(i,{allMoves:t?.allMoves??!0,orientCenters:t?.orientCenters??!0,addRotations:t?.addRotations??!0,...t})}async function Ir(i,t){let e=Ci(i,t);return zr(e,`description: ${i}`)}function Tr(i){let e=i.experimentalToTransformation().invert().transformationData.CORNERS;return e.permutation[6]*3+e.orientationDelta[6]}function In(i){if(!_n){let t=["","z","x","z'","x'","x2"].map(r=>x.fromString(r)),e=new x("y");for(let r of t){let s=i.algToTransformation(r);for(let o=0;o<4;o++){s=s.applyAlg(e);let n=Tr(s.toKPattern());Ar[n]={transformation:s.invert(),alg:r.concat(e)}}}}return Ar}function Tn(i){let t=Tr(i),{transformation:e,alg:r}=In(i.kpuzzle)[t];return{normalizedPattern:i.applyTransformation(e),normalizationAlg:r.invert()}}function Gr(i,t){return t.ignorePuzzleOrientation&&(i=Tn(i).normalizedPattern),!!i.experimentalToTransformation().isIdentityTransformation()}function lt(i,t,e,r){let s=[];for(let o of i){let n=a.fromString(o),{family:f,amount:c}=n;if(![-1,1].includes(c))throw new Error("Invalid config move");s.push({family:f,direction:c,type:t,from:e,to:r})}return s}function Or(i,t){let e=Ur[i][t]?.[0];if(!e)throw new Error(`Could not find a reference move (axis: ${i}, move source type: ${t})`);return e}function Un(i,t,e,r){if(t+1===e){let y=Fr[i].get(t);if(y)return new a(new T(y.family),r*y.direction)}let s=Vt[i],{sliceDiameter:o}=s;if(t===0&&e===o){let y=Or(i,$.ROTATION);return new a(new T(y.family),r*y.direction)}let n=t+e>o;n&&([t,e]=[o-e,o-t]);let f=t+1,c=e,h=f===c;h&&(c=null),f===1&&(f=null),h&&f===1&&(c=null),!h&&c===2&&(c=null);let d=h?n?$.INDEXABLE_SLICE_FAR:$.INDEXABLE_SLICE_NEAR:n?$.INDEXABLE_WIDE_FAR:$.INDEXABLE_WIDE_NEAR,p=Or(i,d);return new a(new T(p.family,c,f),r*p.direction)}function Fn(i,t=!0){if(i.length===0)return[];let e=Se[i[0].family].axis,r=Vt[e],{sliceDiameter:s}=r,o=new Map,n=null;function f(y,u){let l=(o.get(y)??0)+u;t&&(l=l%4+5%4-1),l===0?o.delete(y):o.set(y,l)}let c=0;for(let y of Array.from(i).reverse()){c++;let{moveSourceInfo:u}=Se[y.family],l=y.amount*u.direction;switch(u.type){case $.INDEXABLE_SLICE_NEAR:{let m=(y.innerLayer??1)-1;f(m,l),f(m+1,-l);break}case $.INDEXABLE_SLICE_FAR:{let m=s-(y.innerLayer??1);f(m,l),f(m+1,-l);break}case $.INDEXABLE_WIDE_NEAR:{f((y.outerLayer??1)-1,l),f(y.innerLayer??2,-l);break}case $.INDEXABLE_WIDE_FAR:{f(s-(y.innerLayer??2),l),f(s-((y.outerLayer??1)-1),-l);break}case $.SPECIFIC_SLICE:{f(u.from,l),f(u.to,-l);break}case $.ROTATION:{f(0,l),f(s,-l);break}}[0,2].includes(o.size)&&(n={suffixLength:c,sliceDeltas:new Map(o)})}if(o.size===0)return[];if(!n)return i;let[h,d]=n.sliceDeltas.keys();h>d&&([h,d]=[d,h]);let p=n.sliceDeltas.get(h);return[...i.slice(0,-n.suffixLength),...p!==0?[Un(e,h,d,p)]:[]]}var Ue,E,Ht,bt,tt,ee,kn,ge,$t,Ee,xn,Si,Ri,br,Nr,Dt,_t,bn,Ct,re,Mr,Lr,On,Mn,wa,Ar,_n,se,ki,xi,Ei,$,Vt,Se,Ur,Fr,Gn,Pn,Pe,we,Be=St(()=>{de();Kt();Ue=class{#t;constructor(i){this.#t=i}#e;async#i(){return this.#e??=Promise.resolve(this.#t())}async then(i,t){return this.#i().then(i,t)}catch(i){return this.#i().catch(i)}async finally(i){return this.#i().finally(i)}get[Symbol.toStringTag](){return"LazyPromise"}},E={Regular:"Regular",Dim:"Dim",Ignored:"Ignored",OrientationStickers:"OrientationStickers",Invisible:"Invisible",Ignoriented:"Ignoriented",IgnoreNonPrimary:"IgnoreNonPrimary",PermuteNonPrimary:"PermuteNonPrimary",OrientationWithoutPermutation:"OrientationWithoutPermutation",ExperimentalOrientationWithoutPermutation2:"ExperimentalOrientationWithoutPermutation2",Mystery:"Mystery"},Ht=class{stickerings=new Map;constructor(i,t){for(let e of i.definition.orbits)this.stickerings.set(e.orbitName,new Array(e.numPieces).fill(t))}},bt="regular",tt="ignored",ee="oriented",kn="experimentalOriented2",ge="invisible",$t="dim",Ee="mystery",xn={[E.Regular]:{facelets:[bt,bt,bt,bt,bt]},[E.Ignored]:{facelets:[tt,tt,tt,tt,tt]},[E.OrientationStickers]:{facelets:[ee,ee,ee,ee,ee]},[E.IgnoreNonPrimary]:{facelets:[bt,tt,tt,tt,tt]},[E.Invisible]:{facelets:[ge,ge,ge,ge,ge]},[E.PermuteNonPrimary]:{facelets:[$t,bt,bt,bt,bt]},[E.Dim]:{facelets:[$t,$t,$t,$t,$t]},[E.Ignoriented]:{facelets:[$t,tt,tt,tt,tt]},[E.OrientationWithoutPermutation]:{facelets:[ee,tt,tt,tt,tt]},[E.ExperimentalOrientationWithoutPermutation2]:{facelets:[kn,tt,tt,tt,tt]},[E.Mystery]:{facelets:[Ee,Ee,Ee,Ee,Ee]}};Si=class extends Ht{constructor(i){super(i,E.Regular)}set(i,t){for(let[e,r]of this.stickerings.entries())for(let s=0;s<r.length;s++)i.stickerings.get(e)[s]&&(r[s]=t);return this}toStickeringMask(){let i={orbits:{}};for(let[t,e]of this.stickerings.entries()){let r=[],s={pieces:r};i.orbits[t]=s;for(let o of e)r.push(vn(o))}return i}},Ri=class{kpuzzle;constructor(i){this.kpuzzle=i}and(i){let t=new Ht(this.kpuzzle,!1);for(let e of this.kpuzzle.definition.orbits)t:for(let r=0;r<e.numPieces;r++){t.stickerings.get(e.orbitName)[r]=!0;for(let s of i)if(!s.stickerings.get(e.orbitName)[r]){t.stickerings.get(e.orbitName)[r]=!1;continue t}}return t}or(i){let t=new Ht(this.kpuzzle,!1);for(let e of this.kpuzzle.definition.orbits)t:for(let r=0;r<e.numPieces;r++){t.stickerings.get(e.orbitName)[r]=!1;for(let s of i)if(s.stickerings.get(e.orbitName)[r]){t.stickerings.get(e.orbitName)[r]=!0;continue t}}return t}not(i){let t=new Ht(this.kpuzzle,!1);for(let e of this.kpuzzle.definition.orbits)for(let r=0;r<e.numPieces;r++)t.stickerings.get(e.orbitName)[r]=!i.stickerings.get(e.orbitName)[r];return t}all(){return this.and(this.moves([]))}move(i){let t=this.kpuzzle.moveToTransformation(i),e=new Ht(this.kpuzzle,!1);for(let r of this.kpuzzle.definition.orbits)for(let s=0;s<r.numPieces;s++)(t.transformationData[r.orbitName].permutation[s]!==s||t.transformationData[r.orbitName].orientationDelta[s]!==0)&&(e.stickerings.get(r.orbitName)[s]=!0);return e}moves(i){return i.map(t=>this.move(t))}orbits(i){let t=new Ht(this.kpuzzle,!1);for(let e of i)t.stickerings.get(e).fill(!0);return t}orbitPrefix(i){let t=new Ht(this.kpuzzle,!1);for(let e of this.kpuzzle.definition.orbits)e.orbitName.startsWith(i)&&t.stickerings.get(e.orbitName).fill(!0);return t}},br="Last Layer",Nr="Last Slot",Dt={"3x3x3":br,megaminx:br},_t={"3x3x3":Nr,megaminx:Nr},bn={full:{groups:{"3x3x3":"Stickering",megaminx:"Stickering"}},OLL:{groups:Dt},PLL:{groups:Dt},LL:{groups:Dt},EOLL:{groups:Dt},COLL:{groups:Dt},OCLL:{groups:Dt},CPLL:{groups:Dt},CLL:{groups:Dt},EPLL:{groups:Dt},ELL:{groups:Dt},ZBLL:{groups:Dt},LS:{groups:_t},LSOLL:{groups:_t},LSOCLL:{groups:_t},ELS:{groups:_t},CLS:{groups:_t},ZBLS:{groups:_t},VLS:{groups:_t},WVLS:{groups:_t},F2L:{groups:{"3x3x3":"CFOP (Fridrich)"}},Daisy:{groups:{"3x3x3":"CFOP (Fridrich)"}},Cross:{groups:{"3x3x3":"CFOP (Fridrich)"}},EO:{groups:{"3x3x3":"ZZ"}},EOline:{groups:{"3x3x3":"ZZ"}},EOcross:{groups:{"3x3x3":"ZZ"}},FirstBlock:{groups:{"3x3x3":"Roux"}},SecondBlock:{groups:{"3x3x3":"Roux"}},CMLL:{groups:{"3x3x3":"Roux"}},L10P:{groups:{"3x3x3":"Roux"}},L6E:{groups:{"3x3x3":"Roux"}},L6EO:{groups:{"3x3x3":"Roux"}},"2x2x2":{groups:{"3x3x3":"Petrus"}},"2x2x3":{groups:{"3x3x3":"Petrus"}},EODF:{groups:{"3x3x3":"Nautilus"}},G1:{groups:{"3x3x3":"FMC"}},L2C:{groups:{"4x4x4":"Reduction","5x5x5":"Reduction","6x6x6":"Reduction"}},OBL:{groups:{"2x2x2":"General"}},PBL:{groups:{"2x2x2":"Ortega"}},"Void Cube":{groups:{"3x3x3":"Miscellaneous"}},invisible:{groups:{"3x3x3":"Miscellaneous"}},picture:{groups:{"3x3x3":"Miscellaneous"}},"centers-only":{groups:{"3x3x3":"Miscellaneous"}},"opposite-centers":{groups:{"4x4x4":"Reduction"}},"experimental-centers-U":{},"experimental-centers-U-D":{},"experimental-centers-U-L-D":{},"experimental-centers-U-L-B-D":{},"experimental-centers":{},"experimental-fto-fc":{groups:{fto:"Bencisco"}},"experimental-fto-f2t":{groups:{fto:"Bencisco"}},"experimental-fto-sc":{groups:{fto:"Bencisco"}},"experimental-fto-l2c":{groups:{fto:"Bencisco"}},"experimental-fto-lbt":{groups:{fto:"Bencisco"}},"experimental-fto-l3t":{groups:{fto:"Bencisco"}}};Ct=class{pgId;id;fullName;inventedBy;inventionYear;#t;constructor(i){this.pgId=i.pgID,this.id=i.id,this.fullName=i.fullName,this.inventedBy=i.inventedBy,this.inventionYear=i.inventionYear,this.#t=i.setOrientationModTo1ForPiecesOfOrbits}#e;pg(){return this.#e??=Fe(this.pgId??this.id)}#i;basePG(){return this.#i??=Ln(this.pgId??this.id)}#r;kpuzzle(){return this.#r??=zr(this.pg(),this.id,this.#t)}#s;svg(){return this.#s??=(async()=>(await this.pg()).generatesvg())()}puzzleSpecificSimplifyOptionsPromise=An(this.kpuzzle.bind(this))},re=class extends Ct{stickeringMask(i){return ie(this,i)}stickerings=()=>Re(this.id,{use3x3x3Fallbacks:!0});algTransformData=Pe};Mr={name:"3x3x3",orbits:[{orbitName:"EDGES",numPieces:12,numOrientations:2},{orbitName:"CORNERS",numPieces:8,numOrientations:3},{orbitName:"CENTERS",numPieces:6,numOrientations:4}],defaultPattern:{EDGES:{pieces:[0,1,2,3,4,5,6,7,8,9,10,11],orientation:[0,0,0,0,0,0,0,0,0,0,0,0]},CORNERS:{pieces:[0,1,2,3,4,5,6,7],orientation:[0,0,0,0,0,0,0,0]},CENTERS:{pieces:[0,1,2,3,4,5],orientation:[0,0,0,0,0,0],orientationMod:[1,1,1,1,1,1]}},moves:{U:{EDGES:{permutation:[1,2,3,0,4,5,6,7,8,9,10,11],orientationDelta:[0,0,0,0,0,0,0,0,0,0,0,0]},CORNERS:{permutation:[1,2,3,0,4,5,6,7],orientationDelta:[0,0,0,0,0,0,0,0]},CENTERS:{permutation:[0,1,2,3,4,5],orientationDelta:[1,0,0,0,0,0]}},y:{EDGES:{permutation:[1,2,3,0,5,6,7,4,10,8,11,9],orientationDelta:[0,0,0,0,0,0,0,0,1,1,1,1]},CORNERS:{permutation:[1,2,3,0,7,4,5,6],orientationDelta:[0,0,0,0,0,0,0,0]},CENTERS:{permutation:[0,2,3,4,1,5],orientationDelta:[1,0,0,0,0,3]}},x:{EDGES:{permutation:[4,8,0,9,6,10,2,11,5,7,1,3],orientationDelta:[1,0,1,0,1,0,1,0,0,0,0,0]},CORNERS:{permutation:[4,0,3,5,7,6,2,1],orientationDelta:[2,1,2,1,1,2,1,2]},CENTERS:{permutation:[2,1,5,3,0,4],orientationDelta:[0,3,0,1,2,2]}},L:{EDGES:{permutation:[0,1,2,11,4,5,6,9,8,3,10,7],orientationDelta:[0,0,0,0,0,0,0,0,0,0,0,0]},CORNERS:{permutation:[0,1,6,2,4,3,5,7],orientationDelta:[0,0,2,1,0,2,1,0]},CENTERS:{permutation:[0,1,2,3,4,5],orientationDelta:[0,1,0,0,0,0]}},F:{EDGES:{permutation:[9,1,2,3,8,5,6,7,0,4,10,11],orientationDelta:[1,0,0,0,1,0,0,0,1,1,0,0]},CORNERS:{permutation:[3,1,2,5,0,4,6,7],orientationDelta:[1,0,0,2,2,1,0,0]},CENTERS:{permutation:[0,1,2,3,4,5],orientationDelta:[0,0,1,0,0,0]}},R:{EDGES:{permutation:[0,8,2,3,4,10,6,7,5,9,1,11],orientationDelta:[0,0,0,0,0,0,0,0,0,0,0,0]},CORNERS:{permutation:[4,0,2,3,7,5,6,1],orientationDelta:[2,1,0,0,1,0,0,2]},CENTERS:{permutation:[0,1,2,3,4,5],orientationDelta:[0,0,0,1,0,0]}},B:{EDGES:{permutation:[0,1,10,3,4,5,11,7,8,9,6,2],orientationDelta:[0,0,1,0,0,0,1,0,0,0,1,1]},CORNERS:{permutation:[0,7,1,3,4,5,2,6],orientationDelta:[0,2,1,0,0,0,2,1]},CENTERS:{permutation:[0,1,2,3,4,5],orientationDelta:[0,0,0,0,1,0]}},D:{EDGES:{permutation:[0,1,2,3,7,4,5,6,8,9,10,11],orientationDelta:[0,0,0,0,0,0,0,0,0,0,0,0]},CORNERS:{permutation:[0,1,2,3,5,6,7,4],orientationDelta:[0,0,0,0,0,0,0,0]},CENTERS:{permutation:[0,1,2,3,4,5],orientationDelta:[0,0,0,0,0,1]}},z:{EDGES:{permutation:[9,3,11,7,8,1,10,5,0,4,2,6],orientationDelta:[1,1,1,1,1,1,1,1,1,1,1,1]},CORNERS:{permutation:[3,2,6,5,0,4,7,1],orientationDelta:[1,2,1,2,2,1,2,1]},CENTERS:{permutation:[1,5,2,0,4,3],orientationDelta:[1,1,1,1,3,1]}},M:{EDGES:{permutation:[2,1,6,3,0,5,4,7,8,9,10,11],orientationDelta:[1,0,1,0,1,0,1,0,0,0,0,0]},CORNERS:{permutation:[0,1,2,3,4,5,6,7],orientationDelta:[0,0,0,0,0,0,0,0]},CENTERS:{permutation:[4,1,0,3,5,2],orientationDelta:[2,0,0,0,2,0]}},E:{EDGES:{permutation:[0,1,2,3,4,5,6,7,9,11,8,10],orientationDelta:[0,0,0,0,0,0,0,0,1,1,1,1]},CORNERS:{permutation:[0,1,2,3,4,5,6,7],orientationDelta:[0,0,0,0,0,0,0,0]},CENTERS:{permutation:[0,4,1,2,3,5],orientationDelta:[0,0,0,0,0,0]}},S:{EDGES:{permutation:[0,3,2,7,4,1,6,5,8,9,10,11],orientationDelta:[0,1,0,1,0,1,0,1,0,0,0,0]},CORNERS:{permutation:[0,1,2,3,4,5,6,7],orientationDelta:[0,0,0,0,0,0,0,0]},CENTERS:{permutation:[1,5,2,0,4,3],orientationDelta:[1,1,0,1,0,1]}},u:{EDGES:{permutation:[1,2,3,0,4,5,6,7,10,8,11,9],orientationDelta:[0,0,0,0,0,0,0,0,1,1,1,1]},CORNERS:{permutation:[1,2,3,0,4,5,6,7],orientationDelta:[0,0,0,0,0,0,0,0]},CENTERS:{permutation:[0,2,3,4,1,5],orientationDelta:[1,0,0,0,0,0]}},l:{EDGES:{permutation:[2,1,6,11,0,5,4,9,8,3,10,7],orientationDelta:[1,0,1,0,1,0,1,0,0,0,0,0]},CORNERS:{permutation:[0,1,6,2,4,3,5,7],orientationDelta:[0,0,2,1,0,2,1,0]},CENTERS:{permutation:[4,1,0,3,5,2],orientationDelta:[2,1,0,0,2,0]}},f:{EDGES:{permutation:[9,3,2,7,8,1,6,5,0,4,10,11],orientationDelta:[1,1,0,1,1,1,0,1,1,1,0,0]},CORNERS:{permutation:[3,1,2,5,0,4,6,7],orientationDelta:[1,0,0,2,2,1,0,0]},CENTERS:{permutation:[1,5,2,0,4,3],orientationDelta:[1,1,1,1,0,1]}},r:{EDGES:{permutation:[4,8,0,3,6,10,2,7,5,9,1,11],orientationDelta:[1,0,1,0,1,0,1,0,0,0,0,0]},CORNERS:{permutation:[4,0,2,3,7,5,6,1],orientationDelta:[2,1,0,0,1,0,0,2]},CENTERS:{permutation:[2,1,5,3,0,4],orientationDelta:[0,0,0,1,2,2]}},b:{EDGES:{permutation:[0,5,10,1,4,7,11,3,8,9,6,2],orientationDelta:[0,1,1,1,0,1,1,1,0,0,1,1]},CORNERS:{permutation:[0,7,1,3,4,5,2,6],orientationDelta:[0,2,1,0,0,0,2,1]},CENTERS:{permutation:[3,0,2,5,4,1],orientationDelta:[3,3,0,3,1,3]}},d:{EDGES:{permutation:[0,1,2,3,7,4,5,6,9,11,8,10],orientationDelta:[0,0,0,0,0,0,0,0,1,1,1,1]},CORNERS:{permutation:[0,1,2,3,5,6,7,4],orientationDelta:[0,0,0,0,0,0,0,0]},CENTERS:{permutation:[0,4,1,2,3,5],orientationDelta:[0,0,0,0,0,1]}}},derivedMoves:{Uw:"u",Lw:"l",Fw:"f",Rw:"r",Bw:"b",Dw:"d",Uv:"y",Lv:"x'",Fv:"z",Rv:"x",Bv:"z'",Dv:"y'","2U":"u U'","2L":"l L'","2F":"f F'","2R":"r R'","2B":"b B'","2D":"d D'"}};Lr=new Array(6).fill(0).map(()=>new Array(6)),On=!1;Mn=class extends he{traverseAlg(i,t){let e=[];for(let r of i.childAlgNodes())e.push(this.traverseAlgNode(r,t));return new x(e)}traverseGrouping(i,t){return i.modified({alg:this.traverseAlg(i.alg,t)})}traverseMove(i,t){let e=(()=>{let{invertExceptByFamily:r}=t;return r?!r.has(i.family):!1})();return i.modified({amount:e?-i.amount:i.amount,family:t.replaceMovesByFamily[i.family]??i.family})}traverseCommutator(i,t){return new dt(this.traverseAlg(i.A,t),this.traverseAlg(i.B,t))}traverseConjugate(i,t){return new pt(this.traverseAlg(i.A,t),this.traverseAlg(i.B,t))}traversePause(i,t){return i}traverseNewline(i,t){return i}traverseLineComment(i,t){return i}},wa=ue(Mn);Ar=new Array(24),_n=!1;se=new Rt(Mr);Mr.experimentalIsPatternSolved=zn;ki=H(()=>Promise.resolve().then(()=>(vr(),xr))),xi={KeyI:new a("R"),KeyK:new a("R'"),KeyW:new a("B"),KeyO:new a("B'"),KeyS:new a("D"),KeyL:new a("D'"),KeyD:new a("L"),KeyE:new a("L'"),KeyJ:new a("U"),KeyF:new a("U'"),KeyH:new a("F"),KeyG:new a("F'"),KeyC:new a("l"),KeyR:new a("l'"),KeyU:new a("r"),KeyM:new a("r'"),KeyX:new a("d"),Comma:new a("d'"),KeyT:new a("x"),KeyY:new a("x"),KeyV:new a("x'"),KeyN:new a("x'"),Semicolon:new a("y"),KeyA:new a("y'"),KeyP:new a("z"),KeyQ:new a("z'"),KeyZ:new a("M'"),KeyB:new a("M"),Period:new a("M'"),Backquote:new ht},Ei={X:"x axis",Y:"y axis",Z:"z axis"},$={INDEXABLE_SLICE_NEAR:0,INDEXABLE_SLICE_FAR:1,INDEXABLE_WIDE_NEAR:2,INDEXABLE_WIDE_FAR:3,SPECIFIC_SLICE:4,ROTATION:5};Vt={[Ei.X]:{sliceDiameter:3,extendsThroughEntirePuzzle:!0,moveSourceInfos:[...lt(["R"],$.INDEXABLE_SLICE_NEAR,0,3),...lt(["L'"],$.INDEXABLE_SLICE_FAR,0,3),...lt(["r","Rw"],$.INDEXABLE_WIDE_NEAR,0,2),...lt(["l'","Lw'"],$.INDEXABLE_WIDE_FAR,0,2),...lt(["M'"],$.SPECIFIC_SLICE,1,2),...lt(["x","Uv","Dv'"],$.ROTATION,0,3)]},[Ei.Y]:{sliceDiameter:3,extendsThroughEntirePuzzle:!0,moveSourceInfos:[...lt(["U"],$.INDEXABLE_SLICE_NEAR,0,3),...lt(["D'"],$.INDEXABLE_SLICE_FAR,0,3),...lt(["u","Uw"],$.INDEXABLE_WIDE_NEAR,0,2),...lt(["d'","Dw'"],$.INDEXABLE_WIDE_FAR,0,2),...lt(["E'"],$.SPECIFIC_SLICE,1,2),...lt(["y","Uv","Dv'"],$.ROTATION,0,3)]},[Ei.Z]:{sliceDiameter:3,extendsThroughEntirePuzzle:!0,moveSourceInfos:[...lt(["F"],$.INDEXABLE_SLICE_NEAR,0,3),...lt(["B'"],$.INDEXABLE_SLICE_FAR,0,3),...lt(["f","Fw"],$.INDEXABLE_WIDE_NEAR,0,3),...lt(["b'","Bw'"],$.INDEXABLE_WIDE_FAR,0,3),...lt(["S"],$.SPECIFIC_SLICE,1,2),...lt(["z","Fv","Bv'"],$.ROTATION,0,3)]}},Se={};for(let[i,t]of Object.entries(Vt))for(let e of t.moveSourceInfos)Se[e.family]={axis:i,moveSourceInfo:e};Ur={};for(let i of Object.keys(Vt)){let t={};Ur[i]=t;for(let e of Vt[i].moveSourceInfos)(t[e.type]??=[]).push(e)}Fr={};for(let i of Object.keys(Vt)){let t=new Map;Fr[i]=t;for(let e of Vt[i].moveSourceInfos)t.get(e.from)||t.set(e.from,e)}Gn=(i,t)=>Se[i.family].axis===Se[t.family].axis;Pn={quantumMoveOrder:()=>4,axis:{areQuantumMovesSameAxis:Gn,simplifySameAxisMoves:Fn}},Pe={"\u2194 Mirror (M)":{replaceMovesByFamily:{L:"R",R:"L",l:"r",r:"l",Lw:"Rw",Rw:"Lw",Lv:"Rv",Rv:"Lv"},invertExceptByFamily:new Set(["x","M","m"])},"\u2922 Mirror (S)":{replaceMovesByFamily:{F:"B",B:"F",f:"b",b:"f",Fw:"Bw",Bw:"Fw",Fv:"Bv",Bv:"Fv"},invertExceptByFamily:new Set(["z","S","s"])},"\u2195 Mirror (E)":{replaceMovesByFamily:{U:"D",D:"U",u:"d",d:"u",Uw:"Dw",Dw:"Uw",Uv:"Dv",Dv:"Uv"},invertExceptByFamily:new Set(["y","E","e"])}},we={id:"3x3x3",fullName:"3\xD73\xD73 Cube",inventedBy:["Ern\u0151 Rubik"],inventionYear:1974,kpuzzle:H(async()=>se),svg:H(async()=>(await Promise.resolve().then(()=>(Ge(),Te))).cube3x3x3SVG),llSVG:H(async()=>(await Promise.resolve().then(()=>(Ge(),Te))).cube3x3x3LLSVG),llFaceSVG:H(async()=>(await Promise.resolve().then(()=>(Ge(),Te))).cube3x3x3LLFaceSVG),pg:H(async()=>Fe("3x3x3")),stickeringMask:i=>ie(we,i),stickerings:()=>Re("3x3x3"),puzzleSpecificSimplifyOptions:Pn,keyMapping:async()=>xi,algTransformData:Pe}});var gt={};Ft(gt,{clockJSON:()=>qn,clockSVG:()=>Zn,cube2x2x2JSON:()=>$n,cube2x2x2LLSVG:()=>Vn,cube2x2x2SVG:()=>Hn,melindas2x2x2x2OrbitJSON:()=>Yn,melindas2x2x2x2OrbitSVG:()=>Jn,pyraminxSVG:()=>tl,sq1HyperOrbitJSON:()=>el,sq1HyperOrbitSVG:()=>il,triQuadJSON:()=>rl,triQuadSVG:()=>sl});var $n,Hn,Vn,qt,It,oe,qn,Zn,at,Xn,Yn,Jn,tl,el,il,rl,sl,Et=St(()=>{$n={name:"2x2x2",orbits:[{orbitName:"CORNERS",numPieces:8,numOrientations:3}],defaultPattern:{CORNERS:{pieces:[0,1,2,3,4,5,6,7],orientation:[0,0,0,0,0,0,0,0]}},moves:{U:{CORNERS:{permutation:[1,2,3,0,4,5,6,7],orientationDelta:[0,0,0,0,0,0,0,0]}},x:{CORNERS:{permutation:[4,0,3,5,7,6,2,1],orientationDelta:[2,1,2,1,1,2,1,2]}},y:{CORNERS:{permutation:[1,2,3,0,7,4,5,6],orientationDelta:[0,0,0,0,0,0,0,0]}}},derivedMoves:{z:"[x: y]",L:"[z: U]",F:"[x: U]",R:"[z': U]",B:"[x': U]",D:"[x2: U]",Uv:"y",Lv:"x'",Fv:"z",Rv:"x",Bv:"z'",Dv:"y'"}},Hn=`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.0//EN"
       "http://www.w3.org/TR/2001/REC-SVG-20050904/DTD/svg11.dtd">
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 530 394" preserveAspectRatio="xMidYMid meet">
  <title>2x2x2</title>
  <defs>
    <g id="sticker">
        <rect x="0" y="0" width="1" height="1" stroke="black" stroke-width="0.04px" />
    </g>
  </defs>
  <g id="puzzle" transform="translate(5, 5) scale(60)">
    <use id="CORNERS-l0-o0" href="#sticker" transform="translate(3.2, 1)" style="fill: white"/>
    <use id="CORNERS-l0-o1" href="#sticker" transform="translate(4.4, 2.2)" style="fill: red"/>
    <use id="CORNERS-l0-o2" href="#sticker" transform="translate(3.2, 2.2)" style="fill: limegreen"/>

    <use id="CORNERS-l1-o0" href="#sticker" transform="translate(3.2, 0)" style="fill: white"/>
    <use id="CORNERS-l1-o1" href="#sticker" transform="translate(6.6, 2.2)" style="fill: #26f"/>
    <use id="CORNERS-l1-o2" href="#sticker" transform="translate(5.4, 2.2)" style="fill: red"/>

    <use id="CORNERS-l2-o0" href="#sticker" transform="translate(2.2, 0)" style="fill: white"/>
    <use id="CORNERS-l2-o1" href="#sticker" transform="translate(0, 2.2)" style="fill: orange"/>
    <use id="CORNERS-l2-o2" href="#sticker" transform="translate(7.6, 2.2)" style="fill: #26f"/>

    <use id="CORNERS-l3-o0" href="#sticker" transform="translate(2.2, 1)" style="fill: white"/>
    <use id="CORNERS-l3-o1" href="#sticker" transform="translate(2.2, 2.2)" style="fill: limegreen"/>
    <use id="CORNERS-l3-o2" href="#sticker" transform="translate(1, 2.2)" style="fill: orange"/>

    <use id="CORNERS-l4-o0" href="#sticker" transform="translate(3.2, 4.4)" style="fill: yellow"/>
    <use id="CORNERS-l4-o1" href="#sticker" transform="translate(3.2, 3.2)" style="fill: limegreen"/>
    <use id="CORNERS-l4-o2" href="#sticker" transform="translate(4.4, 3.2)" style="fill: red"/>

    <use id="CORNERS-l5-o0" href="#sticker" transform="translate(2.2, 4.4)" style="fill: yellow"/>
    <use id="CORNERS-l5-o1" href="#sticker" transform="translate(1, 3.2)" style="fill: orange"/>
    <use id="CORNERS-l5-o2" href="#sticker" transform="translate(2.2, 3.2)" style="fill: limegreen"/>

    <use id="CORNERS-l6-o0" href="#sticker" transform="translate(2.2, 5.4)" style="fill: yellow"/>
    <use id="CORNERS-l6-o1" href="#sticker" transform="translate(7.6, 3.2)" style="fill: #26f"/>
    <use id="CORNERS-l6-o2" href="#sticker" transform="translate(0, 3.2)"  style="fill: orange"/>

    <use id="CORNERS-l7-o0" href="#sticker" transform="translate(3.2, 5.4)" style="fill: yellow"/>
    <use id="CORNERS-l7-o1" href="#sticker" transform="translate(5.4, 3.2)" style="fill: red"/>
    <use id="CORNERS-l7-o2" href="#sticker" transform="translate(6.6, 3.2)" style="fill: #26f"/>
  </g>

</svg>`,Vn=`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.0//EN"
       "http://www.w3.org/TR/2001/REC-SVG-20050904/DTD/svg11.dtd">
    <svg width="288px" height="288px" viewBox="-16 -16 288 288" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
       <title>2x2x2 LL</title>
  <defs>
    <g id="sticker">
        <rect x="0" y="0" width="1" height="1" stroke="black" stroke-width="0.04px" />
    </g>
  </defs>
  <g id="2x2x2-LL" stroke="#000000" stroke-width="4" style="none" stroke-linejoin="round">
    <rect    id="CORNERS-l0-o0" style="fill: white" x="128" y="128" width="76" height="76"></rect>
    <polygon id="CORNERS-l0-o1" style="fill: red" points="204 128 252 128 252 252 204 204"></polygon>
    <polygon id="CORNERS-l0-o2" style="fill: limegreen" transform="translate(206, 238) scale(1, -1) rotate(-90) translate(-206, -238) " points="172 160 220 160 220 284 172 236"></polygon>
    <rect    id="CORNERS-l1-o0" style="fill: white" x="128" y="52" width="76" height="76"></rect>
    <polygon id="CORNERS-l1-o1" style="fill: #26f" transform="translate(206, 18) rotate(-90) translate(-206, -18) " points="172 -60 220 -60 220 64 172 16"></polygon>
    <polygon id="CORNERS-l1-o2" style="fill: red" transform="translate(238, 50) scale(1, -1) translate(-238, -50) " points="204 -28 252 -28 252 96 204 48"></polygon>
    <rect    id="CORNERS-l2-o0" style="fill: white" x="52" y="52" width="76" height="76"></rect>
    <polygon id="CORNERS-l2-o1" style="fill: orange" transform="translate(18, 50) scale(-1, -1) translate(-18, -50) " points="-16 -28 32 -28 32 96 -16 48"></polygon>
    <polygon id="CORNERS-l2-o2" style="fill: #26f" transform="translate(50, 18) scale(1, -1) rotate(90) translate(-50, -18) " points="16 -60 64 -60 64 64 16 16"></polygon>
    <rect    id="CORNERS-l3-o0" style="fill: white" x="52" y="128" width="76" height="76"></rect>
    <polygon id="CORNERS-l3-o1" style="fill: limegreen" transform="translate(50, 238) rotate(90) translate(-50, -238) " points="16 160 64 160 64 284 16 236"></polygon>
    <polygon id="CORNERS-l3-o2" style="fill: orange" transform="translate(18, 206) scale(-1, 1) translate(-18, -206) " points="-16 128 32 128 32 252 -16 204"></polygon>
  </g>
  <g style="opacity: 0">
    <use id="CORNERS-l4-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l4-o1" href="#sticker" style="fill: limegreen"/>
    <use id="CORNERS-l4-o2" href="#sticker" style="fill: red"/>

    <use id="CORNERS-l5-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l5-o1" href="#sticker" style="fill: orange"/>
    <use id="CORNERS-l5-o2" href="#sticker" style="fill: limegreen"/>

    <use id="CORNERS-l6-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l6-o1" href="#sticker" style="fill: #26f"/>
    <use id="CORNERS-l6-o2" href="#sticker"  style="fill: orange"/>

    <use id="CORNERS-l7-o0" href="#sticker" style="fill: yellow"/>
    <use id="CORNERS-l7-o1" href="#sticker" style="fill: red"/>
    <use id="CORNERS-l7-o2" href="#sticker" style="fill: #26f"/>
  </g>
</svg>`,qt=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],It=new Array(18).fill(0),oe={permutation:qt,orientationDelta:It},qn={name:"clock",orbits:[{orbitName:"DIALS",numPieces:18,numOrientations:12},{orbitName:"FACES",numPieces:18,numOrientations:1},{orbitName:"FRAME",numPieces:1,numOrientations:2},{orbitName:"HOUR_MARKS",numPieces:18,numOrientations:4}],defaultPattern:{DIALS:{pieces:qt,orientation:It},FACES:{pieces:qt,orientation:It},FRAME:{pieces:[0],orientation:[0]},HOUR_MARKS:{pieces:qt,orientation:It}},moves:{UL_PLUS_:{DIALS:{permutation:qt,orientationDelta:[1,1,0,1,1,0,0,0,0,0,0,11,0,0,0,0,0,0]},FACES:oe,FRAME:{permutation:[0],orientationDelta:[0]},HOUR_MARKS:oe},U_PLUS_:{DIALS:{permutation:qt,orientationDelta:[1,1,1,1,1,1,0,0,0,11,0,11,0,0,0,0,0,0]},FACES:oe,FRAME:{permutation:[0],orientationDelta:[0]},HOUR_MARKS:oe},ALL_PLUS_:{DIALS:{permutation:qt,orientationDelta:[1,1,1,1,1,1,1,1,1,11,0,11,0,0,0,11,0,11]},FACES:oe,FRAME:{permutation:[0],orientationDelta:[0]},HOUR_MARKS:oe},y2:{DIALS:{permutation:[9,10,11,12,13,14,15,16,17,0,1,2,3,4,5,6,7,8],orientationDelta:It},FACES:{permutation:[9,10,11,12,13,14,15,16,17,0,1,2,3,4,5,6,7,8],orientationDelta:It},FRAME:{permutation:[0],orientationDelta:[1]},HOUR_MARKS:{permutation:[9,10,11,12,13,14,15,16,17,0,1,2,3,4,5,6,7,8],orientationDelta:It}},z:{DIALS:{permutation:[6,3,0,7,4,1,8,5,2,11,14,17,10,13,16,9,12,15],orientationDelta:[3,3,3,3,3,3,3,3,3,9,9,9,9,9,9,9,9,9]},FACES:{permutation:[6,3,0,7,4,1,8,5,2,11,14,17,10,13,16,9,12,15],orientationDelta:It},FRAME:{permutation:[0],orientationDelta:[0]},HOUR_MARKS:{permutation:[6,3,0,7,4,1,8,5,2,11,14,17,10,13,16,9,12,15],orientationDelta:[1,1,1,1,1,1,1,1,1,-1,-1,-1,-1,-1,-1,-1,-1,-1]}}},derivedMoves:{UR_PLUS_:"[z': UL_PLUS_]",DR_PLUS_:"[z2: UL_PLUS_]",DL_PLUS_:"[z: UL_PLUS_]",R_PLUS_:"[z': U_PLUS_]",D_PLUS_:"[z2: U_PLUS_]",L_PLUS_:"[z: U_PLUS_]",F_PLUS_:"ALL_PLUS_",x2:"y2 z2",ULw_PLUS_:"U_PLUS_ L_PLUS_ UL_PLUS_'",URw_PLUS_:"U_PLUS_ R_PLUS_ UR_PLUS_'",DLw_PLUS_:"D_PLUS_ L_PLUS_ DL_PLUS_'",DRw_PLUS_:"D_PLUS_ R_PLUS_ DR_PLUS_'",BULw_PLUS_:"[y2: URw_PLUS_']",BURw_PLUS_:"[y2: ULw_PLUS_']",BDLw_PLUS_:"[y2: DRw_PLUS_']",BDRw_PLUS_:"[y2: DLw_PLUS_']",B_PLUS_:"[y2: ALL_PLUS_']",BU_PLUS_:"[y2: U_PLUS_']",BR_PLUS_:"[y2: L_PLUS_']",BD_PLUS_:"[y2: D_PLUS_']",BL_PLUS_:"[y2: R_PLUS_']",BUR_PLUS_:"[y2: UL_PLUS_']",BUL_PLUS_:"[y2: UR_PLUS_']",BDL_PLUS_:"[y2: DR_PLUS_']",BDR_PLUS_:"[y2: DL_PLUS_']",MUL_PLUS_:"UR_PLUS_' DL_PLUS_' U_PLUS_ R_PLUS_ D_PLUS_ L_PLUS_ ALL_PLUS_'",MUR_PLUS_:"UL_PLUS_' DR_PLUS_' U_PLUS_ L_PLUS_ D_PLUS_ R_PLUS_ ALL_PLUS_'",MDR_PLUS_:"MUL_PLUS_",MDL_PLUS_:"MUR_PLUS_",BMUL_PLUS_:"[y2: MUR_PLUS_']",BMUR_PLUS_:"[y2: MUL_PLUS_']",BMDR_PLUS_:"[y2: MDL_PLUS_']",BMDL_PLUS_:"[y2: MDR_PLUS_']",UL:".",UR:".",DL:".",DR:"."}},Zn=`<?xml version="1.0" encoding="UTF-8"?>
<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 480 240" preserveAspectRatio="xMidYMid meet">
  <title>clock</title>
  <defs>
    <g id="hand" transform="translate(-20, -20)">
      <path d="M19.9995197,2.22079449 L23.8791657,19.0203611 C23.9580836,19.3338406 24,19.6620253 24,20 C24,22.209139 22.209139,24 20,24 C17.790861,24 16,22.209139 16,20 C16,19.6620253 16.0419164,19.3338406 16.1208343,19.0203611 L19.9995197,2.22079449 Z"></path>
    </g>
    <g id="cardinal_hour">
      <circle cx="0" cy="-24" r="3"></circle>
    </g>
    <g id="background_cardinal_hours" style="fill: #77889999">
      <circle cx="0" cy="24" r="1.5"></circle>
      <circle cx="-24" cy="0" r="1.5"></circle>
      <circle cx="24" cy="0" r="1.5"></circle>
      <circle cx="0" cy="-24" r="1.5"></circle>
    </g>
    <g id="background_face_hours">
      <g>
        <use href="#background_cardinal_hours"/>
      </g>
      <g transform="rotate(30)">
        <use href="#background_cardinal_hours"/>
      </g>
      <g  transform="rotate(60)">
        <use href="#background_cardinal_hours"/>
      </g>
    </g>
    <g id="peg">
      <circle id="PEG4" cx="0" cy="0" r="8"></circle>
    </g>
    <g id="frame" transform="translate(-24, -24)">
      <path stroke="#000000" d="M120,20 C137.495665,20 153.941932,24.4930026 168.247913,32.3881183 C171.855881,30.8514056 175.828512,30 180,30 C196.568542,30 210,43.4314575 210,60 C210,64.1714878 209.148594,68.1441192 207.610077,71.7536009 C215.506997,86.0580678 220,102.504335 220,120 C220,137.495665 215.506997,153.941932 207.611882,168.247913 C209.148594,171.855881 210,175.828512 210,180 C210,196.568542 196.568542,210 180,210 C175.828512,210 171.855881,209.148594 168.246399,207.610077 C153.941932,215.506997 137.495665,220 120,220 C102.504335,220 86.0580678,215.506997 71.7520869,207.611882 C68.1441192,209.148594 64.1714878,210 60,210 C43.4314575,210 30,196.568542 30,180 C30,175.828512 30.8514056,171.855881 32.3899234,168.246399 C24.4930026,153.941932 20,137.495665 20,120 C20,102.504335 24.4930026,86.0580678 32.3881183,71.7520869 C30.8514056,68.1441192 30,64.1714878 30,60 C30,43.4314575 43.4314575,30 60,30 C64.1714878,30 68.1441192,30.8514056 71.7536009,32.3899234 C86.0580678,24.4930026 102.504335,20 120,20 Z"></path>
    </g>
  </defs>
  <g>
    <g transform="translate(24, 24)">
      <use href="#frame" id="FRAME-l0-o0" style="fill: #113366"/>
      <use href="#peg" transform="translate(66, 66)" style="fill: #446699"/>
      <use href="#peg" transform="translate(126, 66)" style="fill: #446699"/>
      <use href="#peg" transform="translate(126, 126)" style="fill: #446699"/>
      <use href="#peg" transform="translate(66, 126)" style="fill: #446699"/>

      <g transform="translate(36, 36)">
        <circle id="FACES-l0-o0" stroke="#000000" style="fill: #CCDDEE" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l0-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="HOUR_MARKS-l0-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l0-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l0-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l0-o0"  href="#hand" transform="rotate(0)" style="fill: #CC0000"/>
          <use id="DIALS-l0-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l0-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l0-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l0-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l0-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l0-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l0-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l0-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l0-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l0-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l0-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(96, 36)">
        <circle id="FACES-l1-o0" stroke="#000000" style="fill: #CCDDEE" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l1-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="HOUR_MARKS-l1-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l1-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l1-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l1-o0"  href="#hand" transform="rotate(0)" style="fill: #CC0000"/>
          <use id="DIALS-l1-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l1-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l1-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l1-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l1-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l1-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l1-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l1-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l1-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l1-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l1-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(156, 36)">
        <circle id="FACES-l2-o0" stroke="#000000" style="fill: #CCDDEE" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l2-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="HOUR_MARKS-l2-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l2-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l2-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l2-o0"  href="#hand" transform="rotate(0)" style="fill: #CC0000"/>
          <use id="DIALS-l2-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l2-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l2-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l2-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l2-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l2-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l2-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l2-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l2-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l2-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l2-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(36, 96)">
        <circle id="FACES-l3-o0" stroke="#000000" style="fill: #CCDDEE" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l3-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="HOUR_MARKS-l3-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l3-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l3-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l3-o0"  href="#hand" transform="rotate(0)" style="fill: #CC0000"/>
          <use id="DIALS-l3-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l3-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l3-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l3-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l3-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l3-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l3-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l3-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l3-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l3-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l3-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(96, 96)">
        <circle id="FACES-l4-o0" stroke="#000000" style="fill: #CCDDEE" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l4-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="HOUR_MARKS-l4-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l4-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l4-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l4-o0"  href="#hand" transform="rotate(0)" style="fill: #CC0000"/>
          <use id="DIALS-l4-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l4-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l4-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l4-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l4-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l4-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l4-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l4-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l4-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l4-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l4-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(156, 96)">
        <circle id="FACES-l5-o0" stroke="#000000" style="fill: #CCDDEE" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l5-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="HOUR_MARKS-l5-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l5-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l5-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l5-o0"  href="#hand" transform="rotate(0)" style="fill: #CC0000"/>
          <use id="DIALS-l5-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l5-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l5-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l5-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l5-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l5-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l5-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l5-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l5-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l5-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l5-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(36, 156)">
        <circle id="FACES-l6-o0" stroke="#000000" style="fill: #CCDDEE" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l6-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="HOUR_MARKS-l6-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l6-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l6-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l6-o0"  href="#hand" transform="rotate(0)" style="fill: #CC0000"/>
          <use id="DIALS-l6-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l6-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l6-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l6-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l6-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l6-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l6-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l6-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l6-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l6-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l6-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(96, 156)">
        <circle id="FACES-l7-o0" stroke="#000000" style="fill: #CCDDEE" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l7-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="HOUR_MARKS-l7-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l7-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l7-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l7-o0"  href="#hand" transform="rotate(0)" style="fill: #CC0000"/>
          <use id="DIALS-l7-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l7-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l7-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l7-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l7-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l7-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l7-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l7-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l7-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l7-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l7-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(156, 156)">
        <circle id="FACES-l8-o0" stroke="#000000" style="fill: #CCDDEE" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l8-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="HOUR_MARKS-l8-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l8-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l8-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l8-o0"  href="#hand" transform="rotate(0)" style="fill: #CC0000"/>
          <use id="DIALS-l8-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l8-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l8-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l8-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l8-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l8-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l8-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l8-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l8-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l8-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l8-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
    </g>
    <g transform="translate(264, 24) scale(0.8)" transform-origin="96 96">
      <g transform="translate(32, 200)">
        <rect width="128" height="24" fill="#D9D9D9"/>
        <path d="M25.965 19.16C25.2317 19.16 24.4917 19.1333 23.745 19.08C22.9983 19.04 22.345 18.9467 21.785 18.8V5.34C22.0783 5.28667 22.3917 5.24 22.725 5.2C23.0583 5.14667 23.3983 5.10667 23.745 5.08C24.0917 5.05333 24.4317 5.03333 24.765 5.02C25.1117 5.00667 25.4383 5 25.745 5C26.585 5 27.365 5.06667 28.085 5.2C28.805 5.32 29.425 5.52667 29.945 5.82C30.4783 6.11333 30.8917 6.5 31.185 6.98C31.4783 7.46 31.625 8.05333 31.625 8.76C31.625 9.41333 31.465 9.97333 31.145 10.44C30.8383 10.9067 30.405 11.28 29.845 11.56C30.685 11.84 31.305 12.2533 31.705 12.8C32.105 13.3467 32.305 14.04 32.305 14.88C32.305 16.3067 31.785 17.38 30.745 18.1C29.705 18.8067 28.1117 19.16 25.965 19.16ZM24.265 12.76V16.98C24.545 17.0067 24.845 17.0267 25.165 17.04C25.485 17.0533 25.7783 17.06 26.045 17.06C26.565 17.06 27.045 17.0267 27.485 16.96C27.9383 16.8933 28.325 16.78 28.645 16.62C28.9783 16.4467 29.2383 16.22 29.425 15.94C29.625 15.66 29.725 15.3 29.725 14.86C29.725 14.0733 29.4383 13.5267 28.865 13.22C28.2917 12.9133 27.4983 12.76 26.485 12.76H24.265ZM24.265 10.78H26.045C27.005 10.78 27.7583 10.6467 28.305 10.38C28.8517 10.1 29.125 9.60667 29.125 8.9C29.125 8.23333 28.8383 7.76 28.265 7.48C27.705 7.2 26.9717 7.06 26.065 7.06C25.6783 7.06 25.3317 7.06667 25.025 7.08C24.7317 7.09333 24.4783 7.11333 24.265 7.14V10.78ZM41.9735 19C41.8562 18.616 41.7229 18.2213 41.5735 17.816C41.4349 17.4107 41.2962 17.0053 41.1575 16.6H36.8375C36.6989 17.0053 36.5549 17.4107 36.4055 17.816C36.2669 18.2213 36.1389 18.616 36.0215 19H33.4295C33.8455 17.8053 34.2402 16.7013 34.6135 15.688C34.9869 14.6747 35.3495 13.72 35.7015 12.824C36.0642 11.928 36.4162 11.08 36.7575 10.28C37.1095 9.46933 37.4722 8.68 37.8455 7.912H40.2295C40.5922 8.68 40.9495 9.46933 41.3015 10.28C41.6535 11.08 42.0055 11.928 42.3575 12.824C42.7202 13.72 43.0882 14.6747 43.4615 15.688C43.8349 16.7013 44.2295 17.8053 44.6455 19H41.9735ZM38.9815 10.424C38.9282 10.584 38.8482 10.8027 38.7415 11.08C38.6349 11.3573 38.5122 11.6773 38.3735 12.04C38.2349 12.4027 38.0802 12.8027 37.9095 13.24C37.7495 13.6773 37.5842 14.136 37.4135 14.616H40.5655C40.3949 14.136 40.2295 13.6773 40.0695 13.24C39.9095 12.8027 39.7549 12.4027 39.6055 12.04C39.4669 11.6773 39.3442 11.3573 39.2375 11.08C39.1309 10.8027 39.0455 10.584 38.9815 10.424ZM50.7305 19.224C48.9279 19.224 47.5519 18.7227 46.6025 17.72C45.6639 16.7173 45.1945 15.2933 45.1945 13.448C45.1945 12.5307 45.3385 11.7147 45.6265 11C45.9145 10.2747 46.3092 9.66667 46.8105 9.176C47.3119 8.67467 47.9092 8.296 48.6025 8.04C49.2959 7.784 50.0479 7.656 50.8585 7.656C51.3279 7.656 51.7545 7.69333 52.1385 7.768C52.5225 7.832 52.8585 7.912 53.1465 8.008C53.4345 8.09333 53.6745 8.184 53.8665 8.28C54.0585 8.376 54.1972 8.45067 54.2825 8.504L53.5625 10.52C53.2212 10.3387 52.8212 10.184 52.3625 10.056C51.9145 9.928 51.4025 9.864 50.8265 9.864C50.4425 9.864 50.0639 9.928 49.6905 10.056C49.3279 10.184 49.0025 10.392 48.7145 10.68C48.4372 10.9573 48.2132 11.32 48.0425 11.768C47.8719 12.216 47.7865 12.76 47.7865 13.4C47.7865 13.912 47.8399 14.392 47.9465 14.84C48.0639 15.2773 48.2452 15.656 48.4905 15.976C48.7465 16.296 49.0772 16.552 49.4825 16.744C49.8879 16.9253 50.3785 17.016 50.9545 17.016C51.3172 17.016 51.6425 16.9947 51.9305 16.952C52.2185 16.9093 52.4745 16.8613 52.6985 16.808C52.9225 16.744 53.1199 16.6747 53.2905 16.6C53.4612 16.5253 53.6159 16.456 53.7545 16.392L54.4425 18.392C54.0905 18.6053 53.5945 18.7973 52.9545 18.968C52.3145 19.1387 51.5732 19.224 50.7305 19.224ZM62.5935 19C62.3695 18.6373 62.1029 18.248 61.7935 17.832C61.4949 17.4053 61.1642 16.984 60.8015 16.568C60.4495 16.1413 60.0815 15.736 59.6975 15.352C59.3135 14.9573 58.9295 14.6107 58.5455 14.312V19H56.0495V7.912H58.5455V12.104C59.1962 11.4213 59.8469 10.712 60.4975 9.976C61.1589 9.22933 61.7722 8.54133 62.3375 7.912H65.2975C64.5402 8.808 63.7775 9.672 63.0095 10.504C62.2522 11.336 61.4522 12.1733 60.6095 13.016C61.4949 13.752 62.3482 14.6267 63.1695 15.64C64.0015 16.6533 64.7962 17.7733 65.5535 19H62.5935ZM75.5317 17.12C76.4384 17.12 77.0984 16.9667 77.5117 16.66C77.9251 16.3533 78.1317 15.92 78.1317 15.36C78.1317 15.0267 78.0584 14.74 77.9117 14.5C77.7784 14.26 77.5784 14.0467 77.3117 13.86C77.0584 13.66 76.7451 13.48 76.3717 13.32C75.9984 13.1467 75.5717 12.98 75.0917 12.82C74.6117 12.6467 74.1451 12.46 73.6917 12.26C73.2517 12.0467 72.8584 11.7867 72.5117 11.48C72.1784 11.1733 71.9051 10.8067 71.6917 10.38C71.4917 9.95333 71.3917 9.44 71.3917 8.84C71.3917 7.58667 71.8251 6.60667 72.6917 5.9C73.5584 5.18 74.7384 4.82 76.2317 4.82C77.0984 4.82 77.8651 4.92 78.5317 5.12C79.2117 5.30667 79.7451 5.51333 80.1317 5.74L79.3517 7.78C78.8984 7.52667 78.3984 7.33333 77.8517 7.2C77.3184 7.06667 76.7651 7 76.1917 7C75.5117 7 74.9784 7.14 74.5917 7.42C74.2184 7.7 74.0317 8.09333 74.0317 8.6C74.0317 8.90667 74.0917 9.17333 74.2117 9.4C74.3451 9.61333 74.5251 9.80667 74.7517 9.98C74.9917 10.1533 75.2651 10.3133 75.5717 10.46C75.8917 10.6067 76.2384 10.7467 76.6117 10.88C77.2651 11.12 77.8451 11.3667 78.3517 11.62C78.8717 11.86 79.3051 12.1533 79.6517 12.5C80.0117 12.8333 80.2851 13.2333 80.4717 13.7C80.6584 14.1533 80.7517 14.7067 80.7517 15.36C80.7517 16.6133 80.3051 17.5867 79.4117 18.28C78.5317 18.96 77.2384 19.3 75.5317 19.3C74.9584 19.3 74.4317 19.26 73.9517 19.18C73.4851 19.1133 73.0651 19.0267 72.6917 18.92C72.3317 18.8133 72.0184 18.7067 71.7517 18.6C71.4851 18.48 71.2717 18.3733 71.1117 18.28L71.8517 16.22C72.2117 16.42 72.6984 16.62 73.3117 16.82C73.9251 17.02 74.6651 17.12 75.5317 17.12ZM82.5925 7.912H85.0885V19H82.5925V7.912ZM90.151 16.968C90.2683 16.9787 90.4017 16.9893 90.551 17C90.711 17 90.8977 17 91.111 17C92.359 17 93.2817 16.6853 93.879 16.056C94.487 15.4267 94.791 14.5573 94.791 13.448C94.791 12.2853 94.503 11.4053 93.927 10.808C93.351 10.2107 92.439 9.912 91.191 9.912C91.0203 9.912 90.8443 9.91733 90.663 9.928C90.4817 9.928 90.311 9.93867 90.151 9.96V16.968ZM97.367 13.448C97.367 14.408 97.2177 15.2453 96.919 15.96C96.6203 16.6747 96.1937 17.2667 95.639 17.736C95.095 18.2053 94.4283 18.5573 93.639 18.792C92.8497 19.0267 91.9643 19.144 90.983 19.144C90.535 19.144 90.0123 19.1227 89.415 19.08C88.8177 19.048 88.231 18.9733 87.655 18.856V8.056C88.231 7.94933 88.8283 7.88 89.447 7.848C90.0763 7.80533 90.615 7.784 91.063 7.784C92.0123 7.784 92.871 7.89067 93.639 8.104C94.4177 8.31733 95.0843 8.65333 95.639 9.112C96.1937 9.57067 96.6203 10.1573 96.919 10.872C97.2177 11.5867 97.367 12.4453 97.367 13.448ZM99.4519 19V7.912H106.94V10.008H101.948V12.184H106.38V14.232H101.948V16.904H107.308V19H99.4519Z" fill="black"/>
      </g>
      <use href="#frame" id="FRAME-l0-o1" style="fill: #CCDDEE"/>

      <use href="#peg" transform="translate(66, 66)" style="fill: #88AACC"/>
      <use href="#peg" transform="translate(126, 66)" style="fill: #88AACC"/>
      <use href="#peg" transform="translate(126, 126)" style="fill: #88AACC"/>
      <use href="#peg" transform="translate(66, 126)" style="fill: #88AACC"/>

      <g transform="translate(36, 36)">
        <circle id="FACES-l9-o0" stroke="#000000" style="fill: #113366" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l9-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #CC6600"/>
          <use id="HOUR_MARKS-l9-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l9-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l9-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l9-o0"  href="#hand" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="DIALS-l9-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l9-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l9-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l9-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l9-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l9-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l9-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l9-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l9-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l9-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l9-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(96, 36)">
        <circle id="FACES-l10-o0" stroke="#000000" style="fill: #113366" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l10-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #CC6600"/>
          <use id="HOUR_MARKS-l10-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l10-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l10-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l10-o0"  href="#hand" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="DIALS-l10-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l10-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l10-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l10-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l10-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l10-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l10-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l10-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l10-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l10-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l10-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(156, 36)">
        <circle id="FACES-l11-o0" stroke="#000000" style="fill: #113366" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l11-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #CC6600"/>
          <use id="HOUR_MARKS-l11-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l11-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l11-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l11-o0"  href="#hand" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="DIALS-l11-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l11-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l11-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l11-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l11-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l11-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l11-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l11-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l11-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l11-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l11-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(36, 96)">
        <circle id="FACES-l12-o0" stroke="#000000" style="fill: #113366" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l12-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #CC6600"/>
          <use id="HOUR_MARKS-l12-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l12-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l12-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l12-o0"  href="#hand" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="DIALS-l12-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l12-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l12-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l12-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l12-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l12-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l12-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l12-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l12-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l12-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l12-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(96, 96)">
        <circle id="FACES-l13-o0" stroke="#000000" style="fill: #113366" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l13-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #CC6600"/>
          <use id="HOUR_MARKS-l13-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l13-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l13-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l13-o0"  href="#hand" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="DIALS-l13-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l13-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l13-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l13-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l13-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l13-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l13-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l13-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l13-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l13-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l13-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(156, 96)">
        <circle id="FACES-l14-o0" stroke="#000000" style="fill: #113366" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l14-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #CC6600"/>
          <use id="HOUR_MARKS-l14-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l14-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l14-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l14-o0"  href="#hand" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="DIALS-l14-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l14-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l14-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l14-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l14-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l14-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l14-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l14-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l14-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l14-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l14-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(36, 156)">
        <circle id="FACES-l15-o0" stroke="#000000" style="fill: #113366" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l15-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #CC6600"/>
          <use id="HOUR_MARKS-l15-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l15-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l15-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l15-o0"  href="#hand" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="DIALS-l15-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l15-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l15-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l15-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l15-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l15-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l15-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l15-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l15-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l15-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l15-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(96, 156)">
        <circle id="FACES-l16-o0" stroke="#000000" style="fill: #113366" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l16-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #CC6600"/>
          <use id="HOUR_MARKS-l16-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l16-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l16-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l16-o0"  href="#hand" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="DIALS-l16-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l16-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l16-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l16-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l16-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l16-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l16-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l16-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l16-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l16-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l16-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
      <g transform="translate(156, 156)">
        <circle id="FACES-l17-o0" stroke="#000000" style="fill: #113366" r="20"></circle>
        <use href="#background_face_hours"/>
        <g>
          <use id="HOUR_MARKS-l17-o0" href="#cardinal_hour" transform="rotate(0)" style="fill: #CC6600"/>
          <use id="HOUR_MARKS-l17-o1" href="#cardinal_hour" transform="rotate(90)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l17-o2" href="#cardinal_hour" transform="rotate(180)" style="fill: #0000"/>
          <use id="HOUR_MARKS-l17-o3" href="#cardinal_hour" transform="rotate(270)" style="fill: #0000"/>
        </g>
        <g>
          <use id="DIALS-l17-o0"  href="#hand" transform="rotate(0)" style="fill: #FFCC44"/>
          <use id="DIALS-l17-o1"  href="#hand" transform="rotate(30)" style="fill: #0000"/>
          <use id="DIALS-l17-o2"  href="#hand" transform="rotate(60)" style="fill: #0000"/>
          <use id="DIALS-l17-o3"  href="#hand" transform="rotate(90)" style="fill: #0000"/>
          <use id="DIALS-l17-o4"  href="#hand" transform="rotate(120)" style="fill: #0000"/>
          <use id="DIALS-l17-o5"  href="#hand" transform="rotate(150)" style="fill: #0000"/>
          <use id="DIALS-l17-o6"  href="#hand" transform="rotate(180)" style="fill: #0000"/>
          <use id="DIALS-l17-o7"  href="#hand" transform="rotate(210)" style="fill: #0000"/>
          <use id="DIALS-l17-o8"  href="#hand" transform="rotate(240)" style="fill: #0000"/>
          <use id="DIALS-l17-o9"  href="#hand" transform="rotate(270)" style="fill: #0000"/>
          <use id="DIALS-l17-o10" href="#hand" transform="rotate(300)" style="fill: #0000"/>
          <use id="DIALS-l17-o11" href="#hand" transform="rotate(330)" style="fill: #0000"/>
        </g>
      </g>
    </g>
  </g>
</svg>`,at=new Array(64).fill(0),Xn=at.map((i,t)=>t),Yn={name:"Melinda's 2x2x2x2",orbits:[{orbitName:"CORNERS",numPieces:64,numOrientations:1}],defaultPattern:{CORNERS:{pieces:Xn,orientation:at}},moves:{Rx:{CORNERS:{permutation:[16,19,17,18,20,22,23,21,4,7,5,6,0,2,3,1,28,30,31,29,24,27,25,26,8,10,11,9,12,15,13,14,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63],orientationDelta:at}},Ry:{CORNERS:{permutation:[12,13,14,15,0,1,2,3,4,5,6,7,8,9,10,11,28,29,30,31,16,17,18,19,20,21,22,23,24,25,26,27,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63],orientationDelta:at}},Rz:{CORNERS:{permutation:[4,6,7,5,20,23,21,22,24,26,27,25,8,11,9,10,0,3,1,2,16,18,19,17,28,31,29,30,12,14,15,13,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63],orientationDelta:at}},Lx:{CORNERS:{permutation:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,48,51,49,50,52,54,55,53,36,39,37,38,32,34,35,33,60,62,63,61,56,59,57,58,40,42,43,41,44,47,45,46],orientationDelta:at}},Ly:{CORNERS:{permutation:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,44,45,46,47,32,33,34,35,36,37,38,39,40,41,42,43,60,61,62,63,48,49,50,51,52,53,54,55,56,57,58,59],orientationDelta:at}},Lz:{CORNERS:{permutation:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,36,38,39,37,52,55,53,54,56,58,59,57,40,43,41,42,32,35,33,34,48,50,51,49,60,63,61,62,44,46,47,45],orientationDelta:at}},Mx:{CORNERS:{permutation:[0,1,2,3,20,22,23,21,4,7,5,6,12,13,14,15,16,17,18,19,24,27,25,26,8,10,11,9,28,29,30,31,48,51,49,50,36,37,38,39,40,41,42,43,32,34,35,33,60,62,63,61,52,53,54,55,56,57,58,59,44,47,45,46],orientationDelta:at}},My:{CORNERS:{permutation:[0,1,2,3,9,8,11,10,45,44,47,46,12,13,14,15,16,17,18,19,25,24,27,26,61,60,63,62,28,29,30,31,5,4,7,6,36,37,38,39,40,41,42,43,33,32,35,34,21,20,23,22,52,53,54,55,56,57,58,59,49,48,51,50],orientationDelta:at}},Mz:{CORNERS:{permutation:[0,1,2,3,34,33,35,32,47,45,44,46,12,13,14,15,16,17,18,19,7,5,4,6,10,9,11,8,28,29,30,31,51,49,48,50,36,37,38,39,40,41,42,43,62,61,63,60,22,21,23,20,52,53,54,55,56,57,58,59,27,25,24,26],orientationDelta:at}},Ox:{CORNERS:{permutation:[16,19,17,18,4,5,6,7,8,9,10,11,0,2,3,1,28,30,31,29,20,21,22,23,24,25,26,27,12,15,13,14,32,33,34,35,52,54,55,53,36,39,37,38,44,45,46,47,48,49,50,51,56,59,57,58,40,42,43,41,60,61,62,63],orientationDelta:at}},Oy:{CORNERS:{permutation:[37,36,39,38,4,5,6,7,8,9,10,11,1,0,3,2,53,52,55,54,20,21,22,23,24,25,26,27,17,16,19,18,32,33,34,35,41,40,43,42,13,12,15,14,44,45,46,47,48,49,50,51,57,56,59,58,29,28,31,30,60,61,62,63],orientationDelta:at}},Oz:{CORNERS:{permutation:[19,17,16,18,4,5,6,7,8,9,10,11,30,29,31,28,54,53,55,52,20,21,22,23,24,25,26,27,59,57,56,58,32,33,34,35,2,1,3,0,15,13,12,14,44,45,46,47,48,49,50,51,39,37,36,38,42,41,43,40,60,61,62,63],orientationDelta:at}},U2:{CORNERS:{permutation:[40,41,42,43,44,45,46,47,32,33,34,35,36,37,38,39,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,8,9,10,11,12,13,14,15,0,1,2,3,4,5,6,7,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63],orientationDelta:at}},D2:{CORNERS:{permutation:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,56,57,58,59,60,61,62,63,48,49,50,51,52,53,54,55,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,24,25,26,27,28,29,30,31,16,17,18,19,20,21,22,23],orientationDelta:at}},F2:{CORNERS:{permutation:[52,53,54,55,48,49,50,51,8,9,10,11,12,13,14,15,36,37,38,39,32,33,34,35,24,25,26,27,28,29,30,31,20,21,22,23,16,17,18,19,40,41,42,43,44,45,46,47,4,5,6,7,0,1,2,3,56,57,58,59,60,61,62,63],orientationDelta:at}},B2:{CORNERS:{permutation:[0,1,2,3,4,5,6,7,60,61,62,63,56,57,58,59,16,17,18,19,20,21,22,23,44,45,46,47,40,41,42,43,32,33,34,35,36,37,38,39,28,29,30,31,24,25,26,27,48,49,50,51,52,53,54,55,12,13,14,15,8,9,10,11],orientationDelta:at}}},derivedMoves:{x:"Lx Rx",y2:"U2 D2",z2:"F2 B2"}},Jn=`<?xml version="1.0" encoding="UTF-8"?>
<svg viewBox="0 0 180 80" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<title>melindas2x2x2x2</title>
<defs>
  <g id="sticker-UL">
    <path d="m 0,0 10,0 -10,10 z" stroke-width="0.75px" stroke="black" stroke-linecap="butt" stroke-linejoin="round" />
  </g>
  <g id="sticker-UR">
    <path d="m 0,0 10,0 0,10 z" stroke-width="0.75px" stroke="black" stroke-linecap="butt" stroke-linejoin="round" />
  </g>
  <g id="sticker-DR">
    <path d="m 10,0 0,10 -10,0 z" stroke-width="0.75px" stroke="black" stroke-linecap="butt" stroke-linejoin="round" />
  </g>
  <g id="sticker-DL">
    <path d="m 00,0 10,10 -10,0 z" stroke-width="0.75px" stroke="black" stroke-linecap="butt" stroke-linejoin="round" />
  </g>
  <g id="squished-sticker-UL">
    <path d="m 0,0 5,0 -5,10 z" stroke-width="0.75px" stroke="black" stroke-linecap="butt" stroke-linejoin="round" />
  </g>
  <g id="squished-sticker-UR">
    <path d="m 0,0 5,0 0,10 z" stroke-width="0.75px" stroke="black" stroke-linecap="butt" stroke-linejoin="round" />
  </g>
  <g id="squished-sticker-DR">
    <path d="m 5,0 0,10 -5,0 z" stroke-width="0.75px" stroke="black" stroke-linecap="butt" stroke-linejoin="round" />
  </g>
  <g id="squished-sticker-DL">
    <path d="m 00,0 5,10 -5,0 z" stroke-width="0.75px" stroke="black" stroke-linecap="butt" stroke-linejoin="round" />
  </g>
</defs>
<g>
<g id="UL" transform="translate(45, 10)">
  <use id="CORNERS-l40-o0" href="#sticker-UL" transform="translate( 0,  0)" style="fill: orange"/>
  <use id="CORNERS-l41-o0" href="#sticker-DR" transform="translate( 0,  0)" style="fill: white"/>
  <use id="CORNERS-l45-o0" href="#sticker-DL" transform="translate(10,  0)" style="fill: white"/>
  <use id="CORNERS-l44-o0" href="#sticker-UR" transform="translate(10,  0)" style="fill: orange"/>
  <use id="CORNERS-l36-o0" href="#sticker-DL" transform="translate( 0, 10)" style="fill: orange"/>
  <use id="CORNERS-l37-o0" href="#sticker-UR" transform="translate( 0, 10)" style="fill: white"/>
  <use id="CORNERS-l33-o0" href="#sticker-UL" transform="translate(10, 10)" style="fill: white"/>
  <use id="CORNERS-l32-o0" href="#sticker-DR" transform="translate(10, 10)" style="fill: orange"/>
</g>
<g id="UR" transform="translate(65, 10)">
  <use id="CORNERS-l8-o0" href="#sticker-UL" transform="translate( 0,  0)" style="fill: red"/>
  <use id="CORNERS-l9-o0" href="#sticker-DR" transform="translate( 0,  0)" style="fill: white"/>
  <use id="CORNERS-l13-o0" href="#sticker-DL" transform="translate(10,  0)" style="fill: white"/>
  <use id="CORNERS-l12-o0" href="#sticker-UR" transform="translate(10,  0)" style="fill: red"/>
  <use id="CORNERS-l4-o0" href="#sticker-DL" transform="translate( 0, 10)" style="fill: red"/>
  <use id="CORNERS-l5-o0" href="#sticker-UR" transform="translate( 0, 10)" style="fill: white"/>
  <use id="CORNERS-l1-o0" href="#sticker-UL" transform="translate(10, 10)" style="fill: white"/>
  <use id="CORNERS-l0-o0" href="#sticker-DR" transform="translate(10, 10)" style="fill: red"/>
</g>

<g id="L" transform="translate(10, 35)">
  <use data-copy-id="CORNERS-l40-o0" href="#sticker-UL" transform="translate( 0,  0)" style="fill: orange"/>
  <use id="CORNERS-l43-o0" href="#sticker-DR" transform="translate( 0,  0)" style="fill: pink"/>
  <use id="CORNERS-l38-o0" href="#sticker-DL" transform="translate(10,  0)" style="fill: pink"/>
  <use data-copy-id="CORNERS-l36-o0" href="#sticker-UR" transform="translate(10,  0)" style="fill: orange"/>
  <use id="CORNERS-l56-o0" href="#sticker-DL" transform="translate( 0, 10)" style="fill: orange"/>
  <use id="CORNERS-l58-o0" href="#sticker-UR" transform="translate( 0, 10)" style="fill: pink"/>
  <use id="CORNERS-l55-o0" href="#sticker-UL" transform="translate(10, 10)" style="fill: pink"/>
  <use id="CORNERS-l52-o0" href="#sticker-DR" transform="translate(10, 10)" style="fill: orange"/>
</g>

<g id="FL" transform="translate(35, 35)">
  <use data-copy-id="CORNERS-l36-o0" href="#sticker-UL" transform="translate( 0,  0)" style="fill: orange"/>
  <use id="CORNERS-l39-o0" href="#sticker-DR" transform="translate( 0,  0)" style="fill: limegreen"/>
  <use id="CORNERS-l34-o0" href="#sticker-DL" transform="translate(10,  0)" style="fill: limegreen"/>
  <use data-copy-id="CORNERS-l32-o0" href="#sticker-UR" transform="translate(10,  0)" style="fill: orange"/>
  <use data-copy-id="CORNERS-l52-o0" href="#sticker-DL" transform="translate( 0, 10)" style="fill: orange"/>
  <use id="CORNERS-l54-o0" href="#sticker-UR" transform="translate( 0, 10)" style="fill: limegreen"/>
  <use id="CORNERS-l51-o0" href="#sticker-UL" transform="translate(10, 10)" style="fill: limegreen"/>
  <use id="CORNERS-l48-o0" href="#sticker-DR" transform="translate(10, 10)" style="fill: orange"/>
</g>
<g id="FR" transform="translate(75, 35)">
  <use data-copy-id="CORNERS-l4-o0" href="#sticker-UL" transform="translate( 0,  0)" style="fill: red"/>
  <use id="CORNERS-l7-o0" href="#sticker-DR" transform="translate( 0,  0)" style="fill: limegreen"/>
  <use id="CORNERS-l2-o0" href="#sticker-DL" transform="translate(10,  0)" style="fill: limegreen"/>
  <use data-copy-id="CORNERS-l0-o0" href="#sticker-UR" transform="translate(10,  0)" style="fill: red"/>
  <use id="CORNERS-l20-o0" href="#sticker-DL" transform="translate( 0, 10)" style="fill: red"/>
  <use id="CORNERS-l22-o0" href="#sticker-UR" transform="translate( 0, 10)" style="fill: limegreen"/>
  <use id="CORNERS-l19-o0" href="#sticker-UL" transform="translate(10, 10)" style="fill: limegreen"/>
  <use id="CORNERS-l16-o0" href="#sticker-DR" transform="translate(10, 10)" style="fill: red"/>
</g>

<g id="R" transform="translate(100, 35)">
  <use data-copy-id="CORNERS-l0-o0" href="#sticker-UL" transform="translate( 0,  0)" style="fill: red"/>
  <use id="CORNERS-l3-o0" href="#sticker-DR" transform="translate( 0,  0)" style="fill: pink"/>
  <use id="CORNERS-l14-o0" href="#sticker-DL" transform="translate(10,  0)" style="fill: pink"/>
  <use data-copy-id="CORNERS-l12-o0" href="#sticker-UR" transform="translate(10,  0)" style="fill: red"/>
  <use data-copy-id="CORNERS-l16-o0" href="#sticker-DL" transform="translate( 0, 10)" style="fill: red"/>
  <use id="CORNERS-l18-o0" href="#sticker-UR" transform="translate( 0, 10)" style="fill: pink"/>
  <use id="CORNERS-l31-o0" href="#sticker-UL" transform="translate(10, 10)" style="fill: pink"/>
  <use id="CORNERS-l28-o0" href="#sticker-DR" transform="translate(10, 10)" style="fill: red"/>
</g>

<g id="BR" transform="translate(125, 35)">
  <use data-copy-id="CORNERS-l12-o0" href="#sticker-UL" transform="translate( 0,  0)" style="fill: red"/>
  <use id="CORNERS-l15-o0" href="#sticker-DR" transform="translate( 0,  0)" style="fill: #26f"/>
  <use id="CORNERS-l10-o0" href="#sticker-DL" transform="translate(10,  0)" style="fill: #26f"/>
  <use data-copy-id="CORNERS-l8-o0" href="#sticker-UR" transform="translate(10,  0)" style="fill: red"/>
  <use data-copy-id="CORNERS-l28-o0" href="#sticker-DL" transform="translate( 0, 10)" style="fill: red"/>
  <use id="CORNERS-l30-o0" href="#sticker-UR" transform="translate( 0, 10)" style="fill: #26f"/>
  <use id="CORNERS-l27-o0" href="#sticker-UL" transform="translate(10, 10)" style="fill: #26f"/>
  <use id="CORNERS-l24-o0" href="#sticker-DR" transform="translate(10, 10)" style="fill: red"/>
</g>
<g id="BL" transform="translate(145, 35)">
  <use data-copy-id="CORNERS-l44-o0" href="#sticker-UL" transform="translate( 0,  0)" style="fill: orange"/>
  <use id="CORNERS-l47-o0" href="#sticker-DR" transform="translate( 0,  0)" style="fill: #26f"/>
  <use id="CORNERS-l42-o0" href="#sticker-DL" transform="translate(10,  0)" style="fill: #26f"/>
  <use data-copy-id="CORNERS-l40-o0" href="#sticker-UR" transform="translate(10,  0)" style="fill: orange"/>
  <use id="CORNERS-l60-o0" href="#sticker-DL" transform="translate( 0, 10)" style="fill: orange"/>
  <use id="CORNERS-l62-o0" href="#sticker-UR" transform="translate( 0, 10)" style="fill: #26f"/>
  <use id="CORNERS-l59-o0" href="#sticker-UL" transform="translate(10, 10)" style="fill: #26f"/>
  <use data-copy-id="CORNERS-l56-o0" href="#sticker-DR" transform="translate(10, 10)" style="fill: orange"/>
</g>

<g id="DL" transform="translate(45, 60)">
  <use data-copy-id="CORNERS-l52-o0" href="#sticker-UL" transform="translate( 0,  0)" style="fill: orange"/>
  <use id="CORNERS-l53-o0" href="#sticker-DR" transform="translate( 0,  0)" style="fill: yellow"/>
  <use id="CORNERS-l49-o0" href="#sticker-DL" transform="translate(10,  0)" style="fill: yellow"/>
  <use data-copy-id="CORNERS-l48-o0" href="#sticker-UR" transform="translate(10,  0)" style="fill: orange"/>
  <use data-copy-id="CORNERS-l56-o0" href="#sticker-DL" transform="translate( 0, 10)" style="fill: orange"/>
  <use id="CORNERS-l57-o0" href="#sticker-UR" transform="translate( 0, 10)" style="fill: yellow"/>
  <use id="CORNERS-l61-o0" href="#sticker-UL" transform="translate(10, 10)" style="fill: yellow"/>
  <use data-copy-id="CORNERS-l60-o0" href="#sticker-DR" transform="translate(10, 10)" style="fill: orange"/>
</g>
<g id="DR" transform="translate(65, 60)">
  <use data-copy-id="CORNERS-l20-o0" href="#sticker-UL" transform="translate( 0,  0)" style="fill: red"/>
  <use id="CORNERS-l21-o0" href="#sticker-DR" transform="translate( 0,  0)" style="fill: yellow"/>
  <use id="CORNERS-l17-o0" href="#sticker-DL" transform="translate(10,  0)" style="fill: yellow"/>
  <use data-copy-id="CORNERS-l16-o0" href="#sticker-UR" transform="translate(10,  0)" style="fill: red"/>
  <use data-copy-id="CORNERS-l24-o0" href="#sticker-DL" transform="translate( 0, 10)" style="fill: red"/>
  <use id="CORNERS-l25-o0" href="#sticker-UR" transform="translate( 0, 10)" style="fill: yellow"/>
  <use id="CORNERS-l29-o0" href="#sticker-UL" transform="translate(10, 10)" style="fill: yellow"/>
  <use data-copy-id="CORNERS-l28-o0" href="#sticker-DR" transform="translate(10, 10)" style="fill: red"/>
</g>

<g style="opacity: 0.3;">
<g id="IL" transform="translate(55, 35)">
  <use data-copy-id="CORNERS-l32-o0" href="#squished-sticker-UL" transform="translate( 0,  0)" style="fill: orange"/>
  <use id="CORNERS-l35-o0" href="#squished-sticker-DR" transform="translate( 0,  0)" style="fill: purple"/>
  <use id="CORNERS-l46-o0" href="#squished-sticker-DL" transform="translate(5,  0)" style="fill: purple"/>
  <use data-copy-id="CORNERS-l44-o0" href="#squished-sticker-UR" transform="translate(5,  0)" style="fill: orange"/>
  <use data-copy-id="CORNERS-l48-o0" href="#squished-sticker-DL" transform="translate( 0, 10)" style="fill: orange"/>
  <use id="CORNERS-l50-o0" href="#squished-sticker-UR" transform="translate( 0, 10)" style="fill: purple"/>
  <use id="CORNERS-l63-o0" href="#squished-sticker-UL" transform="translate(5, 10)" style="fill: purple"/>
  <use data-copy-id="CORNERS-l60-o0" href="#squished-sticker-DR" transform="translate(5, 10)" style="fill: orange"/>
</g>
<g id="IR" transform="translate(65, 35)">
  <use data-copy-id="CORNERS-l8-o0" href="#squished-sticker-UL" transform="translate( 0,  0)" style="fill: red"/>
  <use id="CORNERS-l11-o0" href="#squished-sticker-DR" transform="translate( 0,  0)" style="fill: purple"/>
  <use id="CORNERS-l6-o0" href="#squished-sticker-DL" transform="translate(5,  0)" style="fill: purple"/>
  <use data-copy-id="CORNERS-l4-o0" href="#squished-sticker-UR" transform="translate(5,  0)" style="fill: red"/>
  <use data-copy-id="CORNERS-l24-o0" href="#squished-sticker-DL" transform="translate( 0, 10)" style="fill: red"/>
  <use id="CORNERS-l26-o0" href="#squished-sticker-UR" transform="translate( 0, 10)" style="fill: purple"/>
  <use id="CORNERS-l23-o0" href="#squished-sticker-UL" transform="translate(5, 10)" style="fill: purple"/>
  <use data-copy-id="CORNERS-l20-o0" href="#squished-sticker-DR" transform="translate(5, 10)" style="fill: red"/>
</g>
</g>
</g>
</svg>`,tl=`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.0//EN"
       "http://www.w3.org/TR/2001/REC-SVG-20050904/DTD/svg11.dtd">
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-20 -20 546 480" preserveAspectRatio="xMidYMid meet">
  <defs>
  </defs>
  <title>pyraminx</title>
  <defs>
    <g id="stickerA" transform="scale(1, 0.577350269)">
      <path
         d="m 0,1.732050808 1,-1.732050808 1,1.732050808 z"
         stroke="black" stroke-width="0.04px" stroke-linecap="butt" stroke-linejoin="round"
      />
    </g>
    <g id="stickerV" transform="scale(1, 0.577350269)">
      <path
         d="m 0,0 1,1.732050808 1,-1.732050808 z"
         stroke="black" stroke-width="0.04px" stroke-linecap="butt" stroke-linejoin="round"
      />
    </g>
  </defs>

<!--        0 1 2 3 4 5 6 7 8 9 10   -->
<!--        | | | | | | | | | | |    -->
<!--    0 - L L L L L F R R R R R    -->
<!--    1 -   L L L F F F R R R      -->
<!--    2 -     L F F F F F R        -->
<!--    3 -       D D D D D          -->
<!--    4 -         D D D            -->
<!--    5 -           D              -->

  <g id="puzzle" transform="translate(5, 5) scale(40, 69.28203232)">
    <!-- CORNERS -->
    <use id="CORNERS-l0-o0" href="#stickerV" transform="translate(5.2, 1.066666667)" style="fill: limegreen"/>
    <use id="CORNERS-l0-o1" href="#stickerA" transform="translate(3, 0)" style="fill: red"/>
    <use id="CORNERS-l0-o2" href="#stickerA" transform="translate(7.4, 0)" style="fill: #26f"/>

    <use id="CORNERS-l3-o0" href="#stickerA" transform="translate(4.2, 3.2)" style="fill: yellow"/>
    <use id="CORNERS-l3-o1" href="#stickerA" transform="translate(2, 1)" style="fill: red"/>
    <use id="CORNERS-l3-o2" href="#stickerV" transform="translate(4.2, 2.066666667)" style="fill: limegreen"/>

    <use id="CORNERS-l2-o0" href="#stickerA" transform="translate(6.2, 3.2)" style="fill: yellow"/>
    <use id="CORNERS-l2-o1" href="#stickerV" transform="translate(6.2, 2.066666667)" style="fill: limegreen"/>
    <use id="CORNERS-l2-o2" href="#stickerA" transform="translate(8.4, 1)" style="fill: #26f"/>

    <use id="CORNERS-l1-o1" href="#stickerA" transform="translate(9.4, 0)" style="fill: #26f"/>
    <use id="CORNERS-l1-o2" href="#stickerA" transform="translate(1, 0)" style="fill: red"/>
    <use id="CORNERS-l1-o0" href="#stickerA" transform="translate(5.2, 4.2)" style="fill: yellow"/>

    <!-- "TIPS" -->
    <!-- CORNERS2 -->
    <use id="CORNERS2-l0-o0" href="#stickerA" transform="translate(5.2, 0.066666667)" style="fill: limegreen"/>
    <use id="CORNERS2-l0-o1" href="#stickerV" transform="translate(4, 0)" style="fill: red"/>
    <use id="CORNERS2-l0-o2" href="#stickerV" transform="translate(6.4, 0)" style="fill: #26f"/>

    <use id="CORNERS2-l3-o0" href="#stickerV" transform="translate(3.2, 3.2)" style="fill: yellow"/>
    <use id="CORNERS2-l3-o1" href="#stickerV" transform="translate(2, 2)" style="fill: red"/>
    <use id="CORNERS2-l3-o2" href="#stickerA" transform="translate(3.2, 2.066666667)" style="fill: limegreen"/>

    <use id="CORNERS2-l2-o0" href="#stickerV" transform="translate(7.2, 3.2)" style="fill: yellow"/>
    <use id="CORNERS2-l2-o1" href="#stickerA" transform="translate(7.2, 2.066666667)" style="fill: limegreen"/>
    <use id="CORNERS2-l2-o2" href="#stickerV" transform="translate(8.4, 2)" style="fill: #26f"/>

    <use id="CORNERS2-l1-o1" href="#stickerV" transform="translate(10.4,0)" style="fill: #26f"/>
    <use id="CORNERS2-l1-o2" href="#stickerV" transform="translate(0, 0)" style="fill: red"/>
    <use id="CORNERS2-l1-o0" href="#stickerV" transform="translate(5.2, 5.2)" style="fill: yellow"/>

    <!-- EDGES -->
    <use id="EDGES-l0-o0" href="#stickerV" transform="translate(3, 1)" style="fill: red"/>
    <use id="EDGES-l0-o1" href="#stickerA" transform="translate(4.2, 1.066666667)" style="fill: limegreen"/>

    <use id="EDGES-l5-o0" href="#stickerA" transform="translate(6.2, 1.066666667)" style="fill: limegreen"/>
    <use id="EDGES-l5-o1" href="#stickerV" transform="translate(7.4, 1)" style="fill: #26f"/>

    <use id="EDGES-l1-o0" href="#stickerV" transform="translate(8.4, 0)" style="fill: #26f"/>
    <use id="EDGES-l1-o1" href="#stickerV" transform="translate(2, 0)" style="fill: red"/>

    <use id="EDGES-l2-o0" href="#stickerV" transform="translate(5.2, 3.2)" style="fill: yellow"/>
    <use id="EDGES-l2-o1" href="#stickerA" transform="translate(5.2, 2.066666667)" style="fill: limegreen"/>

    <use id="EDGES-l3-o0" href="#stickerV" transform="translate(9.4, 1)" style="fill: #26f"/>
    <use id="EDGES-l3-o1" href="#stickerV" transform="translate(6.2, 4.2)" style="fill: yellow"/>

    <use id="EDGES-l4-o0" href="#stickerV" transform="translate(4.2, 4.2)" style="fill: yellow"/>
    <use id="EDGES-l4-o1" href="#stickerV" transform="translate(1, 1)" style="fill: red"/>
  </g>

</svg>`,el={name:"Square-1",orbits:[{orbitName:"WEDGES",numPieces:24,numOrientations:9},{orbitName:"EQUATOR",numPieces:2,numOrientations:6}],defaultPattern:{WEDGES:{pieces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23],orientation:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},EQUATOR:{pieces:[0,1],orientation:[0,0]}},moves:{U_SQ_:{WEDGES:{permutation:[11,0,1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,17,18,19,20,21,22,23],orientationDelta:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},EQUATOR:{permutation:[0,1],orientationDelta:[0,0]}},D_SQ_:{WEDGES:{permutation:[0,1,2,3,4,5,6,7,8,9,10,11,23,12,13,14,15,16,17,18,19,20,21,22],orientationDelta:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},EQUATOR:{permutation:[0,1],orientationDelta:[0,0]}},_SLASH_:{WEDGES:{permutation:[0,1,2,3,4,5,12,13,14,15,16,17,6,7,8,9,10,11,18,19,20,21,22,23],orientationDelta:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},EQUATOR:{permutation:[0,1],orientationDelta:[0,3]}}}},il=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="360px" height="552px" viewBox="0 0 360 552" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <!-- Generator: Sketch 59.1 (86144) - https://sketch.com -->
    <title>sq1-fancy</title>
    <desc>Created with Sketch.</desc>
    <!-- stroke="none" -->
    <g id="sq1-fancy" stroke="#888" stroke-width="0.25" fill="none" fill-rule="evenodd">
        <g id="EQUATOR" transform="translate(24.000000, 264.000000)">
            <rect id="EQUATOR-l1-o3" style="fill: red" x="168" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l1-o4" style="fill: red" x="192" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l1-o5" style="fill: limegreen" x="216" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l1-o2" style="fill: limegreen" x="240" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l1-o1" style="fill: limegreen" x="264" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l1-o0" style="fill: orange" x="288" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l0-o3" style="fill: orange" x="0" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l0-o4" style="fill: orange" x="24" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l0-o5" style="fill: #26f" x="48" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l0-o2" style="fill: #26f" x="72" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l0-o1" style="fill: #26f" x="96" y="0" width="24" height="24"></rect>
            <rect id="EQUATOR-l0-o0" style="fill: red" x="120" y="0" width="24" height="24"></rect>
        </g>
        <g id="BOTTOM" transform="translate(41.000000, 257.000000)" stroke-linejoin="round">
            <g id="WEDGES-23" transform="translate(130.000000, 88.588457) rotate(120.000000) translate(-130.000000, -88.588457) translate(82.000000, 22.588457)">
                <polygon id="WEDGES-l23-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l23-o7" style="fill: red" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l23-o6" style="fill: red" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l23-o5" style="fill: red" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l23-o4" style="fill: red" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l23-o3" style="fill: white" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l23-o2" style="fill: white" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l23-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l23-o0" style="fill: red" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-22" transform="translate(97.157677, 115.157677) rotate(90.000000) translate(-97.157677, -115.157677) translate(49.157677, 49.157677)">
                <polygon id="WEDGES-l22-o8" style="fill: #26f" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l22-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l22-o6" style="fill: #26f" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l22-o5" style="fill: #26f" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l22-o4" style="fill: white" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l22-o3" style="fill: #26f" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l22-o2" style="fill: white" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l22-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l22-o0" style="fill: #26f" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-21" transform="translate(82.000000, 154.588457) rotate(60.000000) translate(-82.000000, -154.588457) translate(34.000000, 88.588457)">
                <polygon id="WEDGES-l21-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l21-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l21-o6" style="fill: #D8D8D8" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l21-o5" style="fill: #26f" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l21-o4" style="fill: #26f" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l21-o3" style="fill: #26f" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l21-o2" style="fill: #26f" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l21-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l21-o0" style="fill: #26f" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-20" transform="translate(88.588457, 196.315353) rotate(30.000000) translate(-88.588457, -196.315353) translate(40.588457, 130.315353)">
                <polygon id="WEDGES-l20-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l20-o7" style="fill: #26f" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l20-o6" style="fill: #26f" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l20-o5" style="fill: #26f" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l20-o4" style="fill: #26f" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l20-o3" style="fill: white" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l20-o2" style="fill: white" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l20-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l20-o0" style="fill: #26f" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-19" transform="translate(67.157677, 163.157677)">
                <polygon id="WEDGES-l19-o8" style="fill: orange" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l19-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l19-o6" style="fill: orange" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l19-o5" style="fill: orange" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l19-o4" style="fill: white" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l19-o3" style="fill: orange" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l19-o2" style="fill: white" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l19-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l19-o0" style="fill: orange" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-18" transform="translate(154.588457, 244.315353) scale(-1, -1) rotate(150.000000) translate(-154.588457, -244.315353) translate(106.588457, 178.315353)">
                <polygon id="WEDGES-l18-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l18-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l18-o6" style="fill: #D8D8D8" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l18-o5" style="fill: orange" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l18-o4" style="fill: orange" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l18-o3" style="fill: orange" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l18-o2" style="fill: orange" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l18-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l18-o0" style="fill: orange" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-17" transform="translate(196.315353, 237.726896) scale(-1, -1) rotate(120.000000) translate(-196.315353, -237.726896) translate(148.315353, 171.726896)">
                <polygon id="WEDGES-l17-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l17-o7" style="fill: orange" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l17-o6" style="fill: orange" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l17-o5" style="fill: orange" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l17-o4" style="fill: orange" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l17-o3" style="fill: white" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l17-o2" style="fill: white" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l17-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l17-o0" style="fill: orange" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-16" transform="translate(229.157677, 211.157677) scale(-1, -1) rotate(90.000000) translate(-229.157677, -211.157677) translate(181.157677, 145.157677)">
                <polygon id="WEDGES-l16-o8" style="fill: limegreen" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l16-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l16-o6" style="fill: limegreen" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l16-o5" style="fill: limegreen" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l16-o4" style="fill: white" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l16-o3" style="fill: limegreen" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l16-o2" style="fill: white" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l16-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l16-o0" style="fill: limegreen" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-15" transform="translate(244.315353, 171.726896) scale(-1, -1) rotate(60.000000) translate(-244.315353, -171.726896) translate(196.315353, 105.726896)">
                <polygon id="WEDGES-l15-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l15-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l15-o6" style="fill: #D8D8D8" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l15-o5" style="fill: limegreen" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l15-o4" style="fill: limegreen" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l15-o3" style="fill: limegreen" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l15-o2" style="fill: limegreen" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l15-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l15-o0" style="fill: limegreen" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-14" transform="translate(237.726896, 130.000000) scale(-1, -1) rotate(30.000000) translate(-237.726896, -130.000000) translate(189.726896, 64.000000)">
                <polygon id="WEDGES-l14-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l14-o7" style="fill: limegreen" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l14-o6" style="fill: limegreen" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l14-o5" style="fill: limegreen" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l14-o4" style="fill: limegreen" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l14-o3" style="fill: white" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l14-o2" style="fill: white" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l14-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l14-o0" style="fill: limegreen" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-13" transform="translate(211.157677, 97.157677) scale(-1, -1) translate(-211.157677, -97.157677) translate(163.157677, 31.157677)">
                <polygon id="WEDGES-l13-o8" style="fill: red" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l13-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l13-o6" style="fill: red" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l13-o5" style="fill: red" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l13-o4" style="fill: white" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l13-o3" style="fill: red" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l13-o2" style="fill: white" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l13-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l13-o0" style="fill: red" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-12" transform="translate(171.726896, 82.000000) rotate(150.000000) translate(-171.726896, -82.000000) translate(123.726896, 16.000000)">
                <polygon id="WEDGES-l12-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l12-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l12-o6" style="fill: #D8D8D8" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l12-o5" style="fill: red" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l12-o4" style="fill: red" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l12-o3" style="fill: red" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l12-o2" style="fill: red" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l12-o1" style="fill: white" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l12-o0" style="fill: red" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
        </g>
        <g id="TOP" transform="translate(41.000000, -31.000000)" stroke-linejoin="round">
            <g id="WEDGES-11" transform="translate(154.588457, 244.315353) scale(-1, -1) rotate(150.000000) translate(-154.588457, -244.315353) translate(106.588457, 178.315353)">
                <polygon id="WEDGES-l11-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l11-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l11-o6" style="fill: #D8D8D8" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l11-o5" style="fill: red" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l11-o4" style="fill: red" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l11-o3" style="fill: red" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l11-o2" style="fill: red" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l11-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l11-o0" style="fill: red" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-10" transform="translate(196.315353, 237.726896) scale(-1, -1) rotate(120.000000) translate(-196.315353, -237.726896) translate(148.315353, 171.726896)">
                <polygon id="WEDGES-l10-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l10-o7" style="fill: red" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l10-o6" style="fill: red" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l10-o5" style="fill: red" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l10-o4" style="fill: red" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l10-o3" style="fill: yellow" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l10-o2" style="fill: yellow" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l10-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l10-o0" style="fill: red" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-9" transform="translate(229.157677, 211.157677) scale(-1, -1) rotate(90.000000) translate(-229.157677, -211.157677) translate(181.157677, 145.157677)">
                <polygon id="WEDGES-l9-o8" style="fill: limegreen" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l9-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l9-o6" style="fill: limegreen" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l9-o5" style="fill: limegreen" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l9-o4" style="fill: yellow" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l9-o3" style="fill: limegreen" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l9-o2" style="fill: yellow" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l9-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l9-o0" style="fill: limegreen" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-8" transform="translate(244.315353, 171.726896) scale(-1, -1) rotate(60.000000) translate(-244.315353, -171.726896) translate(196.315353, 105.726896)">
                <polygon id="WEDGES-l8-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l8-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l8-o6" style="fill: #D8D8D8" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l8-o5" style="fill: limegreen" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l8-o4" style="fill: limegreen" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l8-o3" style="fill: limegreen" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l8-o2" style="fill: limegreen" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l8-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l8-o0" style="fill: limegreen" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-7" transform="translate(237.726896, 130.000000) scale(-1, -1) rotate(30.000000) translate(-237.726896, -130.000000) translate(189.726896, 64.000000)">
                <polygon id="WEDGES-l7-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l7-o7" style="fill: limegreen" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l7-o6" style="fill: limegreen" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l7-o5" style="fill: limegreen" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l7-o4" style="fill: limegreen" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l7-o3" style="fill: yellow" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l7-o2" style="fill: yellow" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l7-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l7-o0" style="fill: limegreen" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-6" transform="translate(211.157677, 97.157677) scale(-1, -1) translate(-211.157677, -97.157677) translate(163.157677, 31.157677)">
                <polygon id="WEDGES-l6-o8" style="fill: orange" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l6-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l6-o6" style="fill: orange" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l6-o5" style="fill: orange" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l6-o4" style="fill: yellow" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l6-o3" style="fill: orange" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l6-o2" style="fill: yellow" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l6-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l6-o0" style="fill: orange" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-5" transform="translate(171.726896, 82.000000) rotate(150.000000) translate(-171.726896, -82.000000) translate(123.726896, 16.000000)">
                <polygon id="WEDGES-l5-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l5-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l5-o6" style="fill: #D8D8D8" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l5-o5" style="fill: orange" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l5-o4" style="fill: orange" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l5-o3" style="fill: orange" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l5-o2" style="fill: orange" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l5-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l5-o0" style="fill: orange" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-4" transform="translate(130.000000, 88.588457) rotate(120.000000) translate(-130.000000, -88.588457) translate(82.000000, 22.588457)">
                <polygon id="WEDGES-l4-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l4-o7" style="fill: orange" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l4-o6" style="fill: orange" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l4-o5" style="fill: orange" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l4-o4" style="fill: orange" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l4-o3" style="fill: yellow" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l4-o2" style="fill: yellow" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l4-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l4-o0" style="fill: orange" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-3" transform="translate(97.157677, 115.157677) rotate(90.000000) translate(-97.157677, -115.157677) translate(49.157677, 49.157677)">
                <polygon id="WEDGES-l3-o8" style="fill: #26f" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l3-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l3-o6" style="fill: #26f" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l3-o5" style="fill: #26f" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l3-o4" style="fill: yellow" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l3-o3" style="fill: #26f" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l3-o2" style="fill: yellow" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l3-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l3-o0" style="fill: #26f" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-2" transform="translate(82.000000, 154.588457) rotate(60.000000) translate(-82.000000, -154.588457) translate(34.000000, 88.588457)">
                <polygon id="WEDGES-l2-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l2-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l2-o6" style="fill: #D8D8D8" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l2-o5" style="fill: #26f" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l2-o4" style="fill: #26f" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l2-o3" style="fill: #26f" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l2-o2" style="fill: #26f" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l2-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l2-o0" style="fill: #26f" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-1" transform="translate(88.588457, 196.315353) rotate(30.000000) translate(-88.588457, -196.315353) translate(40.588457, 130.315353)">
                <polygon id="WEDGES-l1-o8" style="fill: #D8D8D8" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l1-o7" style="fill: #26f" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l1-o6" style="fill: #26f" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l1-o5" style="fill: #26f" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l1-o4" style="fill: #26f" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l1-o3" style="fill: yellow" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l1-o2" style="fill: yellow" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l1-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l1-o0" style="fill: #26f" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
            <g id="WEDGES-0" transform="translate(67.157677, 163.157677)">
                <polygon id="WEDGES-l0-o8" style="fill: red" points="25.723 70.277 40.574 95.999 -2.27373675e-13 96"></polygon>
                <polygon id="WEDGES-l0-o7" style="fill: #D8D8D8" points="70.2768775 96 60.8615612 131.138439 40.5741225 95.9988775"></polygon>
                <polygon id="WEDGES-l0-o6" style="fill: red" points="70.2768775 96 40.574 95.999 25.7231225 70.2768775"></polygon>
                <polygon id="WEDGES-l0-o5" style="fill: red" points="48.0001225 47.9995 68.287 47.9995 78.4307806 65.5692194"></polygon>
                <polygon id="WEDGES-l0-o4" style="fill: yellow" points="60.8615 35.1385 68.287 47.9995 48 48"></polygon>
                <polygon id="WEDGES-l0-o3" style="fill: red" points="83.1384388 48 78.4307806 65.5692194 68.2870612 47.9994388"></polygon>
                <polygon id="WEDGES-l0-o2" style="fill: yellow" points="83.1384388 48 68.287 47.9995 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l0-o1" style="fill: yellow" points="96 0 83.1384388 48 60.8615612 35.1384388"></polygon>
                <polygon id="WEDGES-l0-o0" style="fill: red" points="70.2768775 96 25.7231225 70.2768775 48.0001225 47.9995 78.4307806 65.5692194"></polygon>
            </g>
        </g>
        <g id="DIAGONALS" transform="translate(168.861561, 1.019238)" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
            <line x1="0" y1="287.842323" x2="70.2768775" y2="550.119201" id="BOTTOM"></line>
            <line x1="0.15767665" y1="262.276878" x2="70.4345542" y2="2.27488928e-16" id="TOP"></line>
        </g>
    </g>
</svg>`,rl={name:"tri_quad",orbits:[{orbitName:"CORNERS",numPieces:5,numOrientations:3},{orbitName:"CORNER_U",numPieces:1,numOrientations:4},{orbitName:"CORNER_R",numPieces:1,numOrientations:3},{orbitName:"EDGES",numPieces:8,numOrientations:2},{orbitName:"BIG_CENTERS",numPieces:6,numOrientations:1},{orbitName:"SMALL_CENTERS",numPieces:13,numOrientations:3}],defaultPattern:{CORNERS:{pieces:[0,1,2,3,4],orientation:[0,0,0,0,0]},CORNER_U:{pieces:[0],orientation:[0]},CORNER_R:{pieces:[0],orientation:[0]},EDGES:{pieces:[0,1,2,3,4,5,6,7],orientation:[0,0,0,0,0,0,0,0]},BIG_CENTERS:{pieces:[0,1,2,3,4,5],orientation:[0,0,0,0,0,0]},SMALL_CENTERS:{pieces:[0,1,2,3,4,5,6,7,8,9,10,11,12],orientation:[0,0,0,0,0,0,0,0,0,0,0,0,0]}},moves:{U:{CORNERS:{permutation:[1,2,3,0,4],orientationDelta:[0,0,0,0,0]},CORNER_U:{permutation:[0],orientationDelta:[3]},CORNER_R:{permutation:[0],orientationDelta:[0]},EDGES:{permutation:[1,2,3,0,4,5,6,7],orientationDelta:[0,0,0,0,0,0,0,0]},BIG_CENTERS:{permutation:[1,2,3,0,4,5],orientationDelta:[0,0,0,0,0,0]},SMALL_CENTERS:{permutation:[2,3,4,5,6,7,0,1,8,9,10,11,12],orientationDelta:[0,0,0,0,0,0,0,0,0,0,0,0,0]}},R:{CORNERS:{permutation:[4,0,2,3,1],orientationDelta:[2,2,0,0,2]},CORNER_U:{permutation:[0],orientationDelta:[0]},CORNER_R:{permutation:[0],orientationDelta:[2]},EDGES:{permutation:[5,4,2,3,6,7,1,0],orientationDelta:[0,0,0,0,0,0,0,0]},BIG_CENTERS:{permutation:[4,1,2,3,5,0],orientationDelta:[0,0,0,0,0,0]},SMALL_CENTERS:{permutation:[9,8,7,3,4,5,6,12,10,11,1,0,2],orientationDelta:[0,0,0,0,0,0,0,0,0,0,0,0,0]}}}},sl=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   width="320"
   height="250"
   viewBox="0 0 84.666665 66.145831"
   version="1.1"
   id="svg5"
   inkscape:version="1.2.2 (b0a84865, 2022-12-01)"
   sodipodi:docname="TriQuad.svg"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:svg="http://www.w3.org/2000/svg">
  <sodipodi:namedview
     id="namedview7"
     pagecolor="#ffffff"
     bordercolor="#000000"
     borderopacity="0.25"
     inkscape:showpageshadow="2"
     inkscape:pageopacity="0.0"
     inkscape:pagecheckerboard="0"
     inkscape:deskcolor="#d1d1d1"
     inkscape:document-units="mm"
     showgrid="false"
     inkscape:zoom="2.8284271"
     inkscape:cx="202.93965"
     inkscape:cy="135.23417"
     inkscape:window-width="1728"
     inkscape:window-height="945"
     inkscape:window-x="0"
     inkscape:window-y="38"
     inkscape:window-maximized="0"
     inkscape:current-layer="layer1" />
  <defs
     id="defs2" />
  <g stroke="black" stroke-width="0.36px" >
    <rect
       style="fill:#000000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       id="rect15738"
       width="11.707812"
       height="4.0348959"
       x="24.27552"
       y="16.734896" />
    <rect
       style="fill:#000000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       id="rect15740"
       width="11.90625"
       height="3.6380208"
       x="24.606249"
       y="44.846874" />
    <rect
       style="fill:#000000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       id="rect15742"
       width="3.96875"
       height="11.641666"
       x="43.65625"
       y="27.516666" />
    <rect
       style="fill:#000000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       id="rect15744"
       width="10.318749"
       height="7.4744792"
       x="63.63229"
       y="42.664062" />
    <rect
       style="fill:#000000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       id="rect15746"
       width="10.583333"
       height="8.2020836"
       x="65.021355"
       y="16.536459" />
    <rect
       style="fill:#000000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       id="rect15736"
       width="5.8869791"
       height="10.847917"
       x="13.295312"
       y="27.252083" />
    <path
       style="fill:#ffff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 26.625856,38.003684 8.676292,0.11123 -3.89321,-5.33926 z"
       id="CORNER_U-l0-o3" />
    <path
       id="BIG_CENTERS-l3-o0"
       style="fill:#ffff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 35.191134 37.892261 L 26.514661 38.22609 L 26.796297 45.144014 A 1.4187645 1.4461632 0 0 1 26.980782 45.131095 A 1.4187645 1.4461632 0 0 1 28.3993 46.577002 A 1.4187645 1.4461632 0 0 1 26.980782 48.023425 A 1.4187645 1.4461632 0 0 1 26.913603 48.020841 L 27.293424 57.358256 L 32.187699 57.469877 L 33.669263 47.813619 A 1.4187645 1.4461632 0 0 1 33.666679 47.812585 A 1.4187645 1.4461632 0 0 1 33.468758 47.726286 A 1.4187645 1.4461632 0 0 1 33.464624 47.723702 A 1.4187645 1.4461632 0 0 1 33.281689 47.606913 A 1.4187645 1.4461632 0 0 1 33.278589 47.604329 A 1.4187645 1.4461632 0 0 1 33.113741 47.458602 A 1.4187645 1.4461632 0 0 1 32.973698 47.28962 A 1.4187645 1.4461632 0 0 1 32.970597 47.284969 A 1.4187645 1.4461632 0 0 1 32.861043 47.100484 A 1.4187645 1.4461632 0 0 1 32.855876 47.091182 A 1.4187645 1.4461632 0 0 1 32.775777 46.892745 A 1.4187645 1.4461632 0 0 1 32.773193 46.88396 A 1.4187645 1.4461632 0 0 1 32.724618 46.678288 A 1.4187645 1.4461632 0 0 1 32.722034 46.663818 A 1.4187645 1.4461632 0 0 1 32.705497 46.44471 A 1.4187645 1.4461632 0 0 1 32.725651 46.205448 A 1.4187645 1.4461632 0 0 1 32.729785 46.184261 A 1.4187645 1.4461632 0 0 1 32.78818 45.962052 A 1.4187645 1.4461632 0 0 1 32.792314 45.950167 A 1.4187645 1.4461632 0 0 1 32.892049 45.728992 A 1.4187645 1.4461632 0 0 1 33.030025 45.52487 A 1.4187645 1.4461632 0 0 1 33.032609 45.522286 A 1.4187645 1.4461632 0 0 1 33.19849 45.350203 A 1.4187645 1.4461632 0 0 1 33.206759 45.342969 A 1.4187645 1.4461632 0 0 1 33.401579 45.201375 A 1.4187645 1.4461632 0 0 1 33.857365 45.025675 A 1.4187645 1.4461632 0 0 1 34.100761 44.999837 L 35.191134 37.892261 z " />
    <path
       style="fill:#ffff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 32.410048,57.136014 5.89543,0.44494 2.8921,-12.5695 -7.00778,-1.44605 z"
       id="SMALL_CENTERS-l7-o0" />
    <path
       style="fill:#ffff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 35.524618,38.337384 -1.00111,5.00555 6.67407,1.55729 z"
       id="EDGES-l0-o1" />
    <path
       style="fill:#ffff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 38.305478,57.247244 3.00333,-11.79085 4.78308,5.78419 z"
       id="CORNERS-l0-o2" />
    <path
       style="fill:#ffff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 22.51018,57.358484 -3.003333,-12.5695 7.119009,-1.44605 0.667406,14.23802 z"
       id="SMALL_CENTERS-l6-o0" />
    <path
       style="fill:#ffff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 16.442944,47.349782 22.51018,57.358484 19.395614,44.900224 Z"
       id="CORNERS-l3-o1"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#ffff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 19.506848,44.566524 6.896539,-6.67407 -0.111236,5.56172 z"
       id="EDGES-l3-o0" />
    <path
       style="fill:#ffff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 29.295488,64.255014 -6.674074,-6.89653 h 9.677404 l 0.3337,4.11567 z"
       id="path999"
       sodipodi:nodetypes="ccccc" />
    <path
       style="fill:#ffff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 32.521288,61.362924 -0.11124,-3.89321 5.45049,0.11124 z"
       id="EDGES-l4-o0"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#8800dd;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 26.848325,27.509764 8.676293,-0.11123 -3.89321,5.33926 z"
       id="CORNER_U-l0-o1" />
    <path
       id="BIG_CENTERS-l1-o0"
       style="fill:#8800dd;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 32.409908 8.0439535 L 27.515633 8.1550578 L 27.124959 17.753955 A 1.4187645 1.4461632 0 0 1 28.3993 19.192627 A 1.4187645 1.4461632 0 0 1 27.007654 20.638017 L 26.736869 27.287223 L 35.413342 27.621053 L 34.305916 20.403923 A 1.4187645 1.4461632 0 0 1 33.99224 20.440613 A 1.4187645 1.4461632 0 0 1 32.573206 18.994189 A 1.4187645 1.4461632 0 0 1 33.868734 17.553967 L 32.409908 8.0439535 z " />
    <path
       style="fill:#8800dd;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 32.632518,8.3774337 5.89543,-0.44494 2.8921,12.5695003 -7.00778,1.44605 z"
       id="SMALL_CENTERS-l2-o0" />
    <path
       style="fill:#8800dd;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 35.747088,27.176064 -1.00111,-5.00555 6.67407,-1.55729 z"
       id="EDGES-l1-o0" />
    <path
       style="fill:#8800dd;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 38.527948,8.2662037 3.00333,11.7908503 4.78308,-5.78419 z"
       id="CORNERS-l1-o1" />
    <path
       style="fill:#8800dd;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 22.732649,8.1549637 -3.003333,12.5695003 7.119009,1.44605 0.667403,-14.2380203 z"
       id="SMALL_CENTERS-l3-o0" />
    <path
       style="fill:#8800dd;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 16.665413,18.631388 22.732649,8.1549637 19.618083,21.548667 Z"
       id="CORNERS-l2-o2"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#8800dd;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 19.729317,20.946924 6.896539,6.67407 -0.111236,-5.56172 z"
       id="EDGES-l2-o1" />
    <path
       style="fill:#8800dd;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 29.517958,1.2584335 22.843883,8.154963 h 9.677405 l 0.3337,-4.1156695 z"
       id="path1220"
       sodipodi:nodetypes="ccccc" />
    <path
       style="fill:#8800dd;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 32.743758,4.1505235 -0.11124,3.8932095 5.45049,-0.11124 z"
       id="EDGES-l7-o1"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#ffa500;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 25.457888,37.131548 -0.11123,-8.676293 5.33926,3.89321 z"
       id="CORNER_U-l0-o2" />
    <path
       id="BIG_CENTERS-l2-o0"
       style="fill:#ffa500;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 25.568982 28.566732 L 17.670239 29.778544 A 1.4187645 1.4461632 0 0 1 17.683675 29.974398 A 1.4187645 1.4461632 0 0 1 16.265157 31.420821 A 1.4187645 1.4461632 0 0 1 14.865759 30.208492 L 5.9918823 31.569649 L 6.1029867 36.463924 L 15.111739 36.830827 A 1.4187645 1.4461632 0 0 1 16.52974 35.407658 A 1.4187645 1.4461632 0 0 1 17.948258 36.853564 A 1.4187645 1.4461632 0 0 1 17.944641 36.946065 L 25.235669 37.242688 L 25.568982 28.566732 z " />
    <path
       style="fill:#ffa500;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 6.3255586,31.347355 -0.44494,-5.89543 12.5694994,-2.8921 1.44605,7.00778 z"
       id="SMALL_CENTERS-l4-o0" />
    <path
       style="fill:#ffa500;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 25.124188,28.232785 -5.00555,1.00111 -1.55729,-6.67407 z"
       id="EDGES-l2-o0" />
    <path
       style="fill:#ffa500;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 6.2143286,25.451925 19.12771,21.980873 16.804661,19.255769 Z"
       id="CORNERS-l2-o1"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#ffa500;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 6.1030886,41.247224 18.672588,44.250557 20.118638,37.131548 5.8806186,36.464145 Z"
       id="SMALL_CENTERS-l5-o0" />
    <path
       style="fill:#ffa500;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 16.766601,46.846738 6.1030886,41.247224 18.561348,44.36179 Z"
       id="CORNERS-l3-o2"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#ffa500;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 18.895048,44.250556 6.67407,-6.896539 -5.56172,0.111236 z"
       id="EDGES-l3-o1" />
    <path
       style="fill:#ff0000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 37.339636,37.020296 0.11123,-8.676293 -5.33926,3.89321 z"
       id="CORNER_U-l0-o0" />
    <path
       id="BIG_CENTERS-l0-o0"
       style="fill:#ff0000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 37.228219 28.455111 L 37.562048 37.131584 L 44.151827 36.863383 A 1.4187645 1.4461632 0 0 1 44.148726 36.787419 A 1.4187645 1.4461632 0 0 1 45.567761 35.341512 A 1.4187645 1.4461632 0 0 1 46.985763 36.748145 L 56.694214 36.35282 L 56.805835 31.458545 L 46.577519 29.889132 A 1.4187645 1.4461632 0 0 1 45.170886 31.156238 A 1.4187645 1.4461632 0 0 1 43.751851 29.709814 A 1.4187645 1.4461632 0 0 1 43.774072 29.459184 L 37.228219 28.455111 z " />
    <path
       style="fill:#ff0000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 56.471966,31.236103 0.44494,-5.89543 -12.5695,-2.8921 -1.44605,7.00778 z"
       id="SMALL_CENTERS-l1-o0" />
    <path
       style="fill:#ff0000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 37.673336,28.121533 5.00555,1.00111 1.55729,-6.67407 z"
       id="EDGES-l1-o1" />
    <path
       style="fill:#ff0000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 56.583196,25.340673 -11.79085,-3.00333 5.78419,-4.78308 z"
       id="CORNERS-l1-o2" />
    <path
       style="fill:#ff0000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 56.694436,41.135972 -12.5695,3.003333 -1.44605,-7.119009 14.23802,-0.667403 z"
       id="SMALL_CENTERS-l0-o0" />
    <path
       style="fill:#ff0000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 48.463076,48.699917 8.23136,-7.563945 -12.45826,3.114566 z"
       id="CORNERS-l0-o1" />
    <path
       style="fill:#ff0000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 43.902476,44.139304 -6.67407,-6.896539 5.56172,0.111236 z"
       id="EDGES-l0-o0" />
    <path
       id="BIG_CENTERS-l4-o0"
       style="fill:#00ff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 66.084338 35.995219 L 61.806047 38.374919 L 65.131942 46.747534 A 1.4187645 1.4461632 0 0 1 65.411511 46.718595 A 1.4187645 1.4461632 0 0 1 66.830029 48.164502 A 1.4187645 1.4461632 0 0 1 66.177873 49.380448 L 69.118262 56.782064 L 76.433577 52.105347 L 72.678251 46.259709 A 1.4187645 1.4461632 0 0 1 71.893803 46.502071 A 1.4187645 1.4461632 0 0 1 70.474768 45.055648 A 1.4187645 1.4461632 0 0 1 71.124858 43.841252 L 66.084338 35.995219 z " />
    <path
       style="fill:#00ff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 61.782948,38.775304 -5.31064,2.5983 3.8633,12.30575 6.77659,-2.29738 z"
       id="SMALL_CENTERS-l8-o0" />
    <path
       style="fill:#00ff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 68.605258,56.567014 -1.6684,-4.82433 -6.54498,2.03262 z"
       id="EDGES-l4-o1" />
    <path
       style="fill:#00ff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 56.641118,41.661474 3.37348,11.69033 -7.05188,-2.57016 z"
       id="CORNERS-l0-o0" />
    <path
       style="fill:#00ff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 70.210328,33.575674 8.94888,9.32363 -5.4096,4.84846 -7.77783,-11.94454 z"
       id="SMALL_CENTERS-l9-o0" />
    <path
       style="fill:#00ff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 76.864042,34.005903 -6.653714,-0.430229 8.98856,9.1714 z"
       id="CORNERS-l4-o2"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#00ff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 79.271738,43.091204 -2.57317,9.24577 -2.71737,-4.85397 z"
       id="EDGES-l5-o0" />
    <path
       id="BIG_CENTERS-l5-o0"
       style="fill:#2266ff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 71.530001 11.491805 L 68.202039 17.076994 A 1.4187645 1.4461632 0 0 1 68.814404 18.266585 A 1.4187645 1.4461632 0 0 1 67.395886 19.713009 A 1.4187645 1.4461632 0 0 1 66.731844 19.54351 L 61.728015 27.941447 L 65.766528 30.70872 L 72.055033 23.685893 A 1.4187645 1.4461632 0 0 1 71.533101 22.566064 A 1.4187645 1.4461632 0 0 1 72.952136 21.120158 A 1.4187645 1.4461632 0 0 1 73.964478 21.553206 L 78.979159 15.953031 L 71.530001 11.491805 z " />
    <path
       style="fill:#2266ff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 66.135278,30.550754 4.69448,3.59388 9.29012,-8.94709 -5.0791,-5.04011 z"
       id="SMALL_CENTERS-l10-o0" />
    <path
       style="fill:#2266ff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 79.015288,16.508154 -3.57346,3.64529 4.73882,4.95094 z"
       id="EDGES-l6-o1" />
    <path
       style="fill:#2266ff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 71.012098,33.865134 8.95782,-8.23416 -3.12323,8.383912 z"
       id="CORNERS-l4-o1"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#2266ff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 57.722308,25.327844 4.35253,-12.16831 6.75248,2.67868 -7.2206,12.2894 z"
       id="SMALL_CENTERS-l11-o0" />
    <path
       style="fill:#2266ff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 55.884858,14.300954 1.83745,11.02689 4.19858,-12.13592 z"
       id="CORNERS-l1-o0" />
    <path
       style="fill:#2266ff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 62.196388,12.973214 9.42272,-1.82149 -3.13206,4.59732 z"
       id="EDGES-l7-o0" />
    <path
       style="fill:#ff0000;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 56.881638,40.784544 4.33814,-7.34148 -4.11567,-7.78641 z"
       id="CORNER_R-l0-o0" />
    <path
       style="fill:#00ff00;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 57.01393,41.025095 13.215848,-7.359561 -9.01,-0.3337 z"
       id="CORNER_R-l0-o1"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#2266ff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 57.549048,25.879124 3.44826,7.00777 8.89876,0.55617 z"
       id="CORNER_R-l0-o2" />
    <path
       style="fill:#ffffff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 76.795311,34.065104 3.241146,-8.73125 -0.79375,17.396354 z"
       id="CORNERS-l4-o0" />
    <path
       style="fill:#ffffff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 79.176561,42.531771 3.704167,1.653645 0.926041,-19.446874 -3.836458,0.727604 z"
       id="SMALL_CENTERS-l12-o0" />
    <path
       style="fill:#ffffff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 79.176561,42.664062 -2.315104,9.855729 6.151562,-8.334375 z"
       id="EDGES-l5-o1"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#ffffff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="m 80.168749,25.333854 -0.727604,-8.665104 4.43177,8.003646 z"
       id="EDGES-l6-o0"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#ffffff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 22.357291,57.546875 16.594008,46.956087 6.4258814,41.831092 Z"
       id="CORNERS-l3-o0"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#ffffff;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 22.555729,7.8713541 5.9581597,25.268988 16.594008,18.891116 Z"
       id="CORNERS-l2-o0"
       sodipodi:nodetypes="cccc" />
    <path
       style="fill:#ffa500;fill-opacity:1;stroke:#000000;stroke-width:0.35269;stroke-opacity:0.994007"
       d="M 5.8869791,25.598438 V 41.076562 L 1.0583333,33.866667 Z"
       id="path15317" />
    <path
       id="SMALL_CENTERS-l7-o2"
       style="fill:#000000"
       d="M 34.124532 44.998804 A 1.4187645 1.4461632 0 0 0 34.001025 45.004488 L 33.634123 47.8007 A 1.4187645 1.4461632 0 0 0 34.124532 47.891134 A 1.4187645 1.4461632 0 0 0 35.54305 46.44471 A 1.4187645 1.4461632 0 0 0 34.124532 44.998804 z " />
    <path
       id="SMALL_CENTERS-l7-o1"
       style="fill:#ffff00"
       d="M 32.906002 53.353333 L 32.530314 56.217757 A 1.4187645 1.4461632 0 0 0 32.669324 56.225509 A 1.4187645 1.4461632 0 0 0 34.087842 54.779085 A 1.4187645 1.4461632 0 0 0 32.906002 53.353333 z " />
    <path
       id="SMALL_CENTERS-l6-o1"
       style="fill:#000000"
       d="M 26.711031 45.158484 A 1.4187645 1.4461632 0 0 0 25.561747 46.577002 A 1.4187645 1.4461632 0 0 0 26.844873 48.015674 L 26.711031 45.158484 z " />
    <path
       id="SMALL_CENTERS-l6-o2"
       style="fill:#ffff00"
       d="M 27.072766 52.873775 A 1.4187645 1.4461632 0 0 0 25.760185 54.316064 A 1.4187645 1.4461632 0 0 0 27.17922 55.762488 A 1.4187645 1.4461632 0 0 0 27.208158 55.761454 L 27.072766 52.873775 z " />
    <path
       id="SMALL_CENTERS-l5-o1"
       style="fill:#ffa500"
       d="M 7.4383057 36.536788 A 1.4187645 1.4461632 0 0 0 8.8568237 37.969259 A 1.4187645 1.4461632 0 0 0 10.267074 36.669596 L 7.4383057 36.536788 z " />
    <path
       id="SMALL_CENTERS-l5-o2"
       style="fill:#000000"
       d="M 15.112256 36.896973 A 1.4187645 1.4461632 0 0 0 16.52974 38.299988 A 1.4187645 1.4461632 0 0 0 17.93689 37.029264 L 15.112256 36.896973 z " />
    <path
       id="SMALL_CENTERS-l4-o1"
       style="fill:#000000"
       d="M 16.265157 28.528491 A 1.4187645 1.4461632 0 0 0 14.846122 29.974398 A 1.4187645 1.4461632 0 0 0 14.86886 30.227096 L 17.679024 29.858643 A 1.4187645 1.4461632 0 0 0 16.265157 28.528491 z " />
    <path
       id="SMALL_CENTERS-l4-o2"
       style="fill:#ffa500"
       d="M 8.9229696 29.586825 A 1.4187645 1.4461632 0 0 0 7.5039347 31.032731 A 1.4187645 1.4461632 0 0 0 7.5137533 31.191895 L 10.325985 30.822925 A 1.4187645 1.4461632 0 0 0 8.9229696 29.586825 z " />
    <path
       id="SMALL_CENTERS-l3-o2"
       style="fill:#000000"
       d="M 26.980782 17.74672 A 1.4187645 1.4461632 0 0 0 25.561747 19.192627 A 1.4187645 1.4461632 0 0 0 26.920321 20.636466 L 27.055713 17.748271 A 1.4187645 1.4461632 0 0 0 26.980782 17.74672 z " />
    <path
       id="SMALL_CENTERS-l3-o1"
       style="fill:#8800dd"
       d="M 27.377657 9.7430745 A 1.4187645 1.4461632 0 0 0 25.958622 11.188981 A 1.4187645 1.4461632 0 0 0 27.295492 12.632304 L 27.430884 9.7435913 A 1.4187645 1.4461632 0 0 0 27.377657 9.7430745 z " />
    <path
       id="SMALL_CENTERS-l2-o2"
       style="fill:#8800dd"
       d="M 32.867761 9.8092204 A 1.4187645 1.4461632 0 0 0 32.820736 9.8107707 L 33.194356 12.661759 A 1.4187645 1.4461632 0 0 0 34.286279 11.255127 A 1.4187645 1.4461632 0 0 0 32.867761 9.8092204 z " />
    <path
       id="SMALL_CENTERS-l2-o1"
       style="fill:#000000"
       d="M 33.99224 17.548283 A 1.4187645 1.4461632 0 0 0 33.836694 17.557585 L 34.212382 20.422526 A 1.4187645 1.4461632 0 0 0 35.410758 18.994189 A 1.4187645 1.4461632 0 0 0 33.99224 17.548283 z " />
    <path
       id="SMALL_CENTERS-l1-o2"
       style="fill:#000000"
       d="M 45.170886 28.263908 A 1.4187645 1.4461632 0 0 0 43.759603 29.569255 L 46.571318 29.937708 A 1.4187645 1.4461632 0 0 0 46.589404 29.709814 A 1.4187645 1.4461632 0 0 0 45.170886 28.263908 z " />
    <path
       id="SMALL_CENTERS-l1-o1"
       style="fill:#ff0000"
       d="M 53.505261 29.322241 A 1.4187645 1.4461632 0 0 0 52.090361 30.661694 L 54.898975 31.030147 A 1.4187645 1.4461632 0 0 0 54.923779 30.768148 A 1.4187645 1.4461632 0 0 0 53.505261 29.322241 z " />
    <path
       id="SMALL_CENTERS-l0-o2"
       style="fill:#ff0000"
       d="M 55.642082 36.412764 L 52.842769 36.544023 A 1.4187645 1.4461632 0 0 0 54.232865 37.704675 A 1.4187645 1.4461632 0 0 0 55.642082 36.412764 z " />
    <path
       id="SMALL_CENTERS-l0-o1"
       style="fill:#000000"
       d="M 46.985246 36.818424 L 44.159062 36.951233 A 1.4187645 1.4461632 0 0 0 45.567761 38.233842 A 1.4187645 1.4461632 0 0 0 46.985246 36.818424 z " />
    <path
       id="SMALL_CENTERS-l8-o1"
       style="fill:#00ff00"
       d="M 62.328495 40.066288 A 1.4187645 1.4461632 0 0 0 61.412789 41.417627 A 1.4187645 1.4461632 0 0 0 62.831824 42.86405 A 1.4187645 1.4461632 0 0 0 63.449874 42.71884 L 62.328495 40.066288 z " />
    <path
       id="SMALL_CENTERS-l8-o2"
       style="fill:#000000"
       d="M 65.151579 46.743917 A 1.4187645 1.4461632 0 0 0 63.992476 48.164502 A 1.4187645 1.4461632 0 0 0 65.411511 49.610925 A 1.4187645 1.4461632 0 0 0 66.246086 49.332389 L 65.151579 46.743917 z " />
    <path
       id="SMALL_CENTERS-l9-o1"
       style="fill:#000000"
       d="M 71.893803 43.609741 A 1.4187645 1.4461632 0 0 0 71.182218 43.805078 L 72.747498 46.209066 A 1.4187645 1.4461632 0 0 0 73.312321 45.055648 A 1.4187645 1.4461632 0 0 0 71.893803 43.609741 z " />
    <path
       id="SMALL_CENTERS-l9-o2"
       style="fill:#00ff00"
       d="M 67.858907 37.259741 A 1.4187645 1.4461632 0 0 0 67.076526 37.500037 L 68.644906 39.908675 A 1.4187645 1.4461632 0 0 0 69.277425 38.705648 A 1.4187645 1.4461632 0 0 0 67.858907 37.259741 z " />
    <path
       id="SMALL_CENTERS-l10-o1"
       style="fill:#2266ff"
       d="M 68.77203 27.473258 L 66.907544 29.649353 A 1.4187645 1.4461632 0 0 0 67.792761 29.965613 A 1.4187645 1.4461632 0 0 0 69.211279 28.519189 A 1.4187645 1.4461632 0 0 0 68.77203 27.473258 z " />
    <path
       id="SMALL_CENTERS-l10-o2"
       style="fill:#000000"
       d="M 73.899365 21.489644 L 72.033329 23.667289 A 1.4187645 1.4461632 0 0 0 72.952136 24.012488 A 1.4187645 1.4461632 0 0 0 74.370654 22.566064 A 1.4187645 1.4461632 0 0 0 73.899365 21.489644 z " />
    <path
       id="SMALL_CENTERS-l11-o1"
       style="fill:#000000"
       d="M 67.395886 16.820679 A 1.4187645 1.4461632 0 0 0 65.976851 18.266585 A 1.4187645 1.4461632 0 0 0 66.670349 19.508887 L 68.128141 17.027901 A 1.4187645 1.4461632 0 0 0 67.395886 16.820679 z " />
    <path
       id="SMALL_CENTERS-l11-o2"
       style="fill:#2266ff"
       d="M 63.096407 24.361304 A 1.4187645 1.4461632 0 0 0 61.677372 25.80721 A 1.4187645 1.4461632 0 0 0 62.276819 26.986983 L 63.72996 24.513749 A 1.4187645 1.4461632 0 0 0 63.096407 24.361304 z " />
    <path
       id="SMALL_CENTERS-l12-o1"
       style="fill:#ffffff"
       d="M 83.706002 26.853658 A 1.2100496 1.2568218 0 0 0 82.512276 28.109912 A 1.2100496 1.2568218 0 0 0 83.586629 29.358415 L 83.706002 26.853658 z " />
    <path
       id="SMALL_CENTERS-l12-o2"
       style="fill:#ffffff"
       d="M 83.135494 38.833805 A 1.2100496 1.2568218 0 0 0 82.044604 40.083858 A 1.2100496 1.2568218 0 0 0 83.017155 41.315308 L 83.135494 38.833805 z " />
  </g>
</svg>
`});var Kr={};Ft(Kr,{cube4x4x4LLSVG:()=>ol});var ol,jr=St(()=>{ol=`<svg
  height="256"
  viewBox="0 0 256 256"
  width="256"
  xmlns="http://www.w3.org/2000/svg"
  xmlns:xlink="http://www.w3.org/1999/xlink"
>
  <defs>
    <g id="sticker">
        <rect x="0" y="0" width="1" height="1"/>
    </g>
  </defs>
  <g fill="none" fill-rule="nonzero" stroke="#000">
    <g stroke-linejoin="round" stroke-width="3" transform="translate(17 17)">
      <!-- U -->
      <path id="CORNERS-l2-o0" d="m37.4 74.2v-36.8h36.8v36.8z" style="fill: white" />
      <path id="EDGES-l0-o0" d="m74.2 37.4h36.8v36.8h-36.8z" style="fill: white" />
      <path id="EDGES-l16-o0" d="m111 74.2v-36.8h36.8v36.8z" style="fill: white" />
      <path id="CORNERS-l1-o0" d="m147.8 37.4h36.8v36.8h-36.8z" style="fill: white" />

      <path id="EDGES-l4-o0" d="m74.2 111h-36.8v-36.8h36.8z" style="fill: white" />
      <path id="CENTERS-l0-o0" d="m111 74.2v36.8h-36.8v-36.8z" style="fill: white" />
      <path id="CENTERS-l1-o0" d="m147.8 111h-36.8v-36.8h36.8z" style="fill: white" />
      <path id="EDGES-l1-o0" d="m184.6 74.2v36.8h-36.8v-36.8z" style="fill: white" />

      <path id="EDGES-l3-o0" d="m37.4 147.8v-36.8h36.8v36.8z" style="fill: white" />
      <path id="CENTERS-l3-o0" d="m74.2 111h36.8v36.8h-36.8z" style="fill: white" />
      <path id="CENTERS-l2-o0" d="m111 147.8v-36.8h36.8v36.8z" style="fill: white" />
      <path id="EDGES-l12-o0" d="m147.8 111h36.8v36.8h-36.8z" style="fill: white" />

      <path id="CORNERS-l3-o0" d="m74.2 184.6h-36.8v-36.8h36.8z" style="fill: white" />
      <path id="EDGES-l8-o0" d="m111 147.8v36.8h-36.8v-36.8z" style="fill: white" />
      <path id="EDGES-l2-o0" d="m147.8 184.6h-36.8v-36.8h36.8z" style="fill: white" />
      <path id="CORNERS-l0-o0" d="m184.6 147.8v36.8h-36.8v-36.8z" style="fill: white" />

      <path id="CORNERS-l3-o1" d="m.6 221.4 36.8-36.8h36.8v36.8z" style="fill: limegreen" />
      <path id="EDGES-l8-o1" d="m74.2 184.5h36.8v36.8h-36.8z" style="fill: limegreen" />
      <path id="EDGES-l2-o1" d="m111 221.4v-36.8h36.8v36.8z" style="fill: limegreen" />
      <path id="CORNERS-l0-o2" d="m147.8 184.5h36.8l36.8 36.8h-73.6z" style="fill: limegreen" />

      <path id="CORNERS-l2-o1" d="m-18 55.8 36.8-36.8h36.8v36.8z" style="fill: orange" transform="matrix(0 1 -1 0 56.4 18.4)" />
      <path id="EDGES-l4-o1" d="m.6 74.2h36.8v36.8h-36.8z" style="fill: orange" transform="matrix(0 1 -1 0 111.6 73.5)" />
      <path id="EDGES-l3-o1" d="m.6 147.8v-36.8h36.8v36.8z" style="fill: orange" transform="matrix(0 1 -1 0 148.4 110.4)" />
      <path id="CORNERS-l3-o2" d="m-18 166.2h36.8l36.8 36.8h-73.6z" style="fill: orange" transform="matrix(0 1 -1 0 203.6 165.5)" />

      <path id="CORNERS-l1-o1" d="m147.8 37.4 36.8-36.8h36.8v36.8z" style="fill: #26f" transform="matrix(-1 0 0 -1 369.2 38)" />
      <path id="EDGES-l16-o1" d="m111 .6h36.8v36.8h-36.8z" style="fill: #26f" transform="matrix(-1 0 0 -1 258.8 38)" />
      <path id="EDGES-l0-o1" d="m74.2 37.4v-36.8h36.8v36.8z" style="fill: #26f" transform="matrix(-1 0 0 -1 185.2 38)" />
      <path id="CORNERS-l2-o2" d="m.6.6h36.8l36.8 36.8h-73.6z" style="fill: #26f" transform="matrix(-1 0 0 -1 74.8 38)" />

      <path id="CORNERS-l0-o1" d="m166.200018 203 36.8-36.8h36.8v36.8z" style="fill: red" transform="matrix(0 -1 1 0 18.4 387.6)" />
      <path id="EDGES-l12-o1" d="m184.6 111h36.8v36.8h-36.8z" style="fill: red" transform="matrix(0 -1 1 0 73.6 332.4)" />
      <path id="EDGES-l1-o1" d="m184.6 111v-36.8h36.8v36.8z" style="fill: red" transform="matrix(0 -1 1 0 110.4 295.6)" />
      <path id="CORNERS-l1-o2" d="m166.200012 19h36.8l36.8 36.8h-73.6z" style="fill: red" transform="matrix(0 -1 1 0 165.6 240.4)" />
    </g>
    <g opacity="0" transform="translate(17 242)">
      <path id="EDGES-l9-o0" href="#sticker" style="fill: limegreen" />
      <path id="CENTERS-l9-o0" href="#sticker" style="fill: limegreen" />
      <path id="CENTERS-l8-o0" href="#sticker" style="fill: limegreen" />
      <path id="EDGES-l5-o0" href="#sticker" style="fill: limegreen" />
      <path id="EDGES-l11-o0" href="#sticker" style="fill: limegreen" />
      <path id="CENTERS-l11-o0" href="#sticker" style="fill: limegreen" />
      <path id="CENTERS-l10-o0" href="#sticker" style="fill: limegreen" />
      <path id="EDGES-l15-o0" href="#sticker" style="fill: limegreen" />
      <path id="CORNERS-l4-o1" href="#sticker" style="fill: limegreen" />
      <path id="EDGES-l10-o1" href="#sticker" style="fill: limegreen" />
      <path id="EDGES-l20-o1" href="#sticker" style="fill: limegreen" />
      <path id="CORNERS-l5-o2" href="#sticker" style="fill: limegreen" />

      <path id="CORNERS-l5-o0" href="#sticker" style="fill: yellow"/>
      <path id="EDGES-l20-o0" href="#sticker" style="fill: yellow"/>
      <path id="EDGES-l10-o0" href="#sticker" style="fill: yellow"/>
      <path id="CORNERS-l4-o0" href="#sticker" style="fill: yellow"/>
      <path id="EDGES-l21-o0" href="#sticker" style="fill: yellow"/>
      <path id="CENTERS-l21-o0" href="#sticker" style="fill: yellow"/>
      <path id="CENTERS-l20-o0" href="#sticker" style="fill: yellow"/>
      <path id="EDGES-l6-o0" href="#sticker" style="fill: yellow"/>
      <path id="EDGES-l23-o0" href="#sticker" style="fill: yellow"/>
      <path id="CENTERS-l23-o0" href="#sticker" style="fill: yellow"/>
      <path id="CENTERS-l22-o0" href="#sticker" style="fill: yellow"/>
      <path id="EDGES-l14-o0" href="#sticker" style="fill: yellow"/>
      <path id="CORNERS-l7-o0" href="#sticker" style="fill: yellow"/>
      <path id="EDGES-l22-o0" href="#sticker" style="fill: yellow"/>
      <path id="EDGES-l18-o0" href="#sticker" style="fill: yellow"/>
      <path id="CORNERS-l6-o0" href="#sticker" style="fill: yellow"/>

      <path id="EDGES-l5-o1" href="#sticker" style="fill: orange" />
      <path id="EDGES-l11-o1" href="#sticker" style="fill: orange" />
      <path id="CORNERS-l5-o1" href="#sticker" style="fill: orange" />
      <path id="EDGES-l6-o1" href="#sticker" style="fill: orange" />
      <path id="CENTERS-l6-o0" href="#sticker" style="fill: orange" />
      <path id="CENTERS-l5-o0" href="#sticker" style="fill: orange" />
      <path id="CENTERS-l4-o0" href="#sticker" style="fill: orange" />
      <path id="CENTERS-l7-o0" href="#sticker" style="fill: orange" />
      <path id="EDGES-l23-o1" href="#sticker" style="fill: orange" />
      <path id="CORNERS-l6-o2" href="#sticker" style="fill: orange" />
      <path id="EDGES-l7-o1" href="#sticker" style="fill: orange" />
      <path id="EDGES-l17-o1" href="#sticker" style="fill: orange" />

      <path id="CORNERS-l6-o1" href="#sticker" style="fill: #26f" />
      <path id="EDGES-l18-o1" href="#sticker" style="fill: #26f" />
      <path id="EDGES-l22-o1" href="#sticker" style="fill: #26f" />
      <path id="CORNERS-l7-o2" href="#sticker" style="fill: #26f" />
      <path id="EDGES-l19-o0" href="#sticker" style="fill: #26f" />
      <path id="CENTERS-l19-o0" href="#sticker" style="fill: #26f" />
      <path id="CENTERS-l18-o0" href="#sticker" style="fill: #26f" />
      <path id="EDGES-l7-o0" href="#sticker" style="fill: #26f" />
      <path id="EDGES-l17-o0" href="#sticker" style="fill: #26f" />
      <path id="CENTERS-l17-o0" href="#sticker" style="fill: #26f" />
      <path id="CENTERS-l16-o0" href="#sticker" style="fill: #26f" />
      <path id="EDGES-l13-o0" href="#sticker" style="fill: #26f" />

      <path id="CORNERS-l4-o2" href="#sticker" style="fill: red" />
      <path id="EDGES-l15-o1" href="#sticker" style="fill: red" />
      <path id="EDGES-l9-o1" href="#sticker" style="fill: red" />
      <path id="CENTERS-l12-o0" href="#sticker" style="fill: red" />
      <path id="CENTERS-l15-o0" href="#sticker" style="fill: red" />
      <path id="EDGES-l21-o1" href="#sticker" style="fill: red" />
      <path id="EDGES-l14-o1" href="#sticker" style="fill: red" />
      <path id="CENTERS-l14-o0" href="#sticker" style="fill: red" />
      <path id="CENTERS-l13-o0" href="#sticker" style="fill: red" />
      <path id="EDGES-l13-o1" href="#sticker" style="fill: red" />
      <path id="EDGES-l19-o1" href="#sticker" style="fill: red" />
      <path id="CORNERS-l7-o1" href="#sticker" style="fill: red" />
    </g>
  </g>
</svg>`});var Tt={};Ft(Tt,{babyFTOSVG:()=>nl,ftoSVG:()=>ll,kilominxSVG:()=>al,loopoverJSON:()=>fl,loopoverSVG:()=>cl,rediCubeJSON:()=>hl,rediCubeSVG:()=>ul});var nl,ll,al,kt,fl,cl,hl,ul,Gt=St(()=>{nl=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="1348px" height="556px" viewBox="210 210 1588 796" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>fto</title>
    <g id="fto" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linejoin="round">
      <g transform="translate(-360, 0)">
        <g id="BL" transform="translate(2020, 608) scale(-1, -1) rotate(90) translate(-2040, -608) translate(1560, 368)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l4-o3" style="fill: #ff8000;" points="480 0 640 160 320 160"></polygon>
            <polygon id="C4RNER-l5-o2" style="fill: #ff8000;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l2-o0" style="fill: #ff8000;" transform="translate(480, 240) scale(1, -1) translate(-480, -240) " points="480 160 640 320 320 320"></polygon>
            <polygon id="C4RNER-l3-o1" style="fill: #ff8000;" points="320 160 480 320 160 320"></polygon>
        </g>
        <g id="D" transform="translate(1280, 628)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l4-o0" style="fill: #f4f400;" points="480 0 640 160 320 160"></polygon>
            <polygon id="C4RNER-l3-o0" style="fill: #f4f400;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l4-o0" style="fill: #f4f400;" transform="translate(480, 240) scale(1, -1) translate(-480, -240) " points="480 160 640 320 320 320"></polygon>
            <polygon id="C4RNER-l1-o0" style="fill: #f4f400;" points="320 160 480 320 160 320"></polygon>
        </g>
        <g id="BR" transform="translate(1500, 608) scale(1, -1) rotate(90) translate(-1480, -608) translate(1000, 368)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l4-o1" style="fill: #aaaaaa;" points="480 0 640 160 320 160"></polygon>
            <polygon id="C4RNER-l2-o2" style="fill: #aaaaaa;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l1-o0" style="fill: #aaaaaa;" transform="translate(480, 240) scale(1, -1) translate(-480, -240) " points="480 160 640 320 320 320"></polygon>
            <polygon id="C4RNER-l1-o3" style="fill: #aaaaaa;" points="320 160 480 320 160 320"></polygon>
        </g>
        <g id="B" transform="translate(1760, 348) scale(1, -1) translate(-1760, -328) translate(1280, 88)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l4-o2" style="fill: #2266ff;" points="480 0 640 160 320 160"></polygon>
            <polygon id="C4RNER-l5-o3" style="fill: #2266ff;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l6-o0" style="fill: #2266ff;" transform="translate(480, 240) scale(1, -1) translate(-480, -240) " points="480 160 640 320 320 320"></polygon>
            <polygon id="C4RNER-l2-o1" style="fill: #2266ff;" points="320 160 480 320 160 320"></polygon>
        </g>
      </g>
      <g id="R" transform="translate(868, 608) scale(-1, -1) rotate(90) translate(-888, -608) translate(408, 368)" stroke="#000000" stroke-width="12">
          <polygon id="C4RNER-l0-o1" style="fill: red;" points="480 0 640 160 320 160"></polygon>
          <polygon id="C4RNER-l2-o3" style="fill: red;" points="640 160 800 320 480 320"></polygon>
          <polygon id="CENTERS-l3-o0" style="fill: red;" transform="translate(480, 240) scale(1, -1) translate(-480, -240) " points="480 160 640 320 320 320"></polygon>
          <polygon id="C4RNER-l1-o2" style="fill: red;" points="320 160 480 320 160 320"></polygon>
      </g>
      <g id="F" transform="translate(128, 628)" stroke="#000000" stroke-width="12">
          <polygon id="C4RNER-l0-o2" style="fill: #44ee00;" points="480 0 640 160 320 160"></polygon>
          <polygon id="C4RNER-l1-o1" style="fill: #44ee00;" points="640 160 800 320 480 320"></polygon>
          <polygon id="CENTERS-l0-o0" style="fill: #44ee00;" transform="translate(480, 240) scale(1, -1) translate(-480, -240) " points="480 160 640 320 320 320"></polygon>
          <polygon id="C4RNER-l3-o3" style="fill: #44ee00;" points="320 160 480 320 160 320"></polygon>
      </g>
      <g id="L" transform="translate(348, 608) scale(1, -1) rotate(90) translate(-328, -608) translate(-152, 368)" stroke="#000000" stroke-width="12">
          <polygon id="C4RNER-l0-o3" style="fill: #8800dd;" points="480 0 640 160 320 160"></polygon>
          <polygon id="C4RNER-l5-o1" style="fill: #8800dd;" points="640 160 800 320 480 320"></polygon>
          <polygon id="CENTERS-l5-o0" style="fill: #8800dd;" transform="translate(480, 240) scale(1, -1) translate(-480, -240) " points="480 160 640 320 320 320"></polygon>
          <polygon id="C4RNER-l3-o2" style="fill: #8800dd;" points="320 160 480 320 160 320"></polygon>
      </g>
      <g id="U" transform="translate(608, 348) scale(1, -1) translate(-608, -328) translate(128, 88)" stroke="#000000" stroke-width="12">
          <polygon id="C4RNER-l0-o0" style="fill: #ffffff;" points="480 0 640 160 320 160"></polygon>
          <polygon id="C4RNER-l2-o0" style="fill: #ffffff;" points="640 160 800 320 480 320"></polygon>
          <polygon id="CENTERS-l7-o0" style="fill: #ffffff;" transform="translate(480, 240) scale(1, -1) translate(-480, -240) " points="480 160 640 320 320 320"></polygon>
          <polygon id="C4RNER-l5-o0" style="fill: #ffffff;" points="320 160 480 320 160 320"></polygon>
      </g>
    </g>
</svg>
`,ll=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="2368px" height="1216px" viewBox="0 0 2368 1216" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>fto</title>
    <g id="fto" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linejoin="round">
        <g id="BL" transform="translate(2040.000000, 608.000000) scale(-1, -1) rotate(90.000000) translate(-2040.000000, -608.000000) translate(1560.000000, 368.000000)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l4-o3" style="fill: #ff8000;" points="480 0 640 160 320 160"></polygon>
            <polygon id="EDGES-l9-o0" style="fill: #ff8000;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l16-o0" style="fill: #ff8000;" transform="translate(480.000000, 240.000000) scale(1, -1) translate(-480.000000, -240.000000) " points="480 160 640 320 320 320"></polygon>
            <polygon id="EDGES-l3-o0" style="fill: #ff8000;" points="320 160 480 320 160 320"></polygon>
            <polygon id="C4RNER-l3-o2" style="fill: #ff8000;" points="800 320 960 480 640 480"></polygon>
            <polygon id="CENTERS-l19-o0" style="fill: #ff8000;" transform="translate(640.000000, 400.000000) scale(1, -1) translate(-640.000000, -400.000000) " points="640 320 800 480 480 480"></polygon>
            <polygon id="EDGES-l7-o0" style="fill: #ff8000;" points="480 320 640 480 320 480"></polygon>
            <polygon id="CENTERS-l3-o0" style="fill: #ff8000;" transform="translate(320.000000, 400.000000) scale(1, -1) translate(-320.000000, -400.000000) " points="320 320 480 480 160 480"></polygon>
            <polygon id="C4RNER-l0-o1" style="fill: #ff8000;" points="160 320 320 480 0 480"></polygon>
        </g>
        <g id="D" transform="translate(1280.000000, 648.000000)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l4-o0" style="fill: #f4f400;" points="480 0 640 160 320 160"></polygon>
            <polygon id="EDGES-l3-o1" style="fill: #f4f400;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l8-o0" style="fill: #f4f400;" transform="translate(480.000000, 240.000000) scale(1, -1) translate(-480.000000, -240.000000) " points="480 160 640 320 320 320"></polygon>
            <polygon id="EDGES-l5-o1" style="fill: #f4f400;" points="320 160 480 320 160 320"></polygon>
            <polygon id="C4RNER-l0-o0" style="fill: #f4f400;" points="800 320 960 480 640 480"></polygon>
            <polygon id="CENTERS-l17-o0" style="fill: #f4f400;" transform="translate(640.000000, 400.000000) scale(1, -1) translate(-640.000000, -400.000000) " points="640 320 800 480 480 480"></polygon>
            <polygon id="EDGES-l1-o1" style="fill: #f4f400;" points="480 320 640 480 320 480"></polygon>
            <polygon id="CENTERS-l6-o0" style="fill: #f4f400;" transform="translate(320.000000, 400.000000) scale(1, -1) translate(-320.000000, -400.000000) " points="320 320 480 480 160 480"></polygon>
            <polygon id="C4RNER-l2-o0" style="fill: #f4f400;" points="160 320 320 480 0 480"></polygon>
        </g>
        <g id="BR" transform="translate(1480.000000, 608.000000) scale(1, -1) rotate(90.000000) translate(-1480.000000, -608.000000) translate(1000.000000, 368.000000)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l4-o1" style="fill: #aaaaaa;" points="480 0 640 160 320 160"></polygon>
            <polygon id="EDGES-l2-o0" style="fill: #aaaaaa;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l15-o0" style="fill: #aaaaaa;" transform="translate(480.000000, 240.000000) scale(1, -1) translate(-480.000000, -240.000000) " points="480 160 640 320 320 320"></polygon>
            <polygon id="EDGES-l5-o0" style="fill: #aaaaaa;" points="320 160 480 320 160 320"></polygon>
            <polygon id="C4RNER-l5-o2" style="fill: #aaaaaa;" points="800 320 960 480 640 480"></polygon>
            <polygon id="CENTERS-l2-o0" style="fill: #aaaaaa;" transform="translate(640.000000, 400.000000) scale(1, -1) translate(-640.000000, -400.000000) " points="640 320 800 480 480 480"></polygon>
            <polygon id="EDGES-l4-o0" style="fill: #aaaaaa;" points="480 320 640 480 320 480"></polygon>
            <polygon id="CENTERS-l4-o0" style="fill: #aaaaaa;" transform="translate(320.000000, 400.000000) scale(1, -1) translate(-320.000000, -400.000000) " points="320 320 480 480 160 480"></polygon>
            <polygon id="C4RNER-l2-o3" style="fill: #aaaaaa;" points="160 320 320 480 0 480"></polygon>
        </g>
        <g id="B" transform="translate(1760.000000, 328.000000) scale(1, -1) translate(-1760.000000, -328.000000) translate(1280.000000, 88.000000)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l4-o2" style="fill: #2266ff;" points="480 0 640 160 320 160"></polygon>
            <polygon id="EDGES-l9-o1" style="fill: #2266ff;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l13-o0" style="fill: #2266ff;" transform="translate(480.000000, 240.000000) scale(1, -1) translate(-480.000000, -240.000000) " points="480 160 640 320 320 320"></polygon>
            <polygon id="EDGES-l2-o1" style="fill: #2266ff;" points="320 160 480 320 160 320"></polygon>
            <polygon id="C4RNER-l3-o3" style="fill: #2266ff;" points="800 320 960 480 640 480"></polygon>
            <polygon id="CENTERS-l12-o0" style="fill: #2266ff;" transform="translate(640.000000, 400.000000) scale(1, -1) translate(-640.000000, -400.000000) " points="640 320 800 480 480 480"></polygon>
            <polygon id="EDGES-l8-o1" style="fill: #2266ff;" points="480 320 640 480 320 480"></polygon>
            <polygon id="CENTERS-l10-o0" style="fill: #2266ff;" transform="translate(320.000000, 400.000000) scale(1, -1) translate(-320.000000, -400.000000) " points="320 320 480 480 160 480"></polygon>
            <polygon id="C4RNER-l5-o1" style="fill: #2266ff;" points="160 320 320 480 0 480"></polygon>
        </g>
        <g id="R" transform="translate(888.000000, 608.000000) scale(-1, -1) rotate(90.000000) translate(-888.000000, -608.000000) translate(408.000000, 368.000000)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l1-o1" style="fill: red;" points="480 0 640 160 320 160"></polygon>
            <polygon id="EDGES-l6-o1" style="fill: red;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l7-o0" style="fill: red;" transform="translate(480.000000, 240.000000) scale(1, -1) translate(-480.000000, -240.000000) " points="480 160 640 320 320 320"></polygon>
            <polygon id="EDGES-l0-o1" style="fill: red;" points="320 160 480 320 160 320"></polygon>
            <polygon id="C4RNER-l5-o3" style="fill: red;" points="800 320 960 480 640 480"></polygon>
            <polygon id="CENTERS-l5-o0" style="fill: red;" transform="translate(640.000000, 400.000000) scale(1, -1) translate(-640.000000, -400.000000) " points="640 320 800 480 480 480"></polygon>
            <polygon id="EDGES-l4-o1" style="fill: red;" points="480 320 640 480 320 480"></polygon>
            <polygon id="CENTERS-l11-o0" style="fill: red;" transform="translate(320.000000, 400.000000) scale(1, -1) translate(-320.000000, -400.000000) " points="320 320 480 480 160 480"></polygon>
            <polygon id="C4RNER-l2-o2" style="fill: red;" points="160 320 320 480 0 480"></polygon>
        </g>
        <g id="F" transform="translate(128.000000, 648.000000)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l1-o2" style="fill: #44ee00;" points="480 0 640 160 320 160"></polygon>
            <polygon id="EDGES-l0-o0" style="fill: #44ee00;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l0-o0" style="fill: #44ee00;" transform="translate(480.000000, 240.000000) scale(1, -1) translate(-480.000000, -240.000000) " points="480 160 640 320 320 320"></polygon>
            <polygon id="EDGES-l10-o0" style="fill: #44ee00;" points="320 160 480 320 160 320"></polygon>
            <polygon id="C4RNER-l2-o1" style="fill: #44ee00;" points="800 320 960 480 640 480"></polygon>
            <polygon id="CENTERS-l1-o0" style="fill: #44ee00;" transform="translate(640.000000, 400.000000) scale(1, -1) translate(-640.000000, -400.000000) " points="640 320 800 480 480 480"></polygon>
            <polygon id="EDGES-l1-o0" style="fill: #44ee00;" points="480 320 640 480 320 480"></polygon>
            <polygon id="CENTERS-l14-o0" style="fill: #44ee00;" transform="translate(320.000000, 400.000000) scale(1, -1) translate(-320.000000, -400.000000) " points="320 320 480 480 160 480"></polygon>
            <polygon id="C4RNER-l0-o3" style="fill: #44ee00;" points="160 320 320 480 0 480"></polygon>
        </g>
        <g id="L" transform="translate(328.000000, 608.000000) scale(1, -1) rotate(90.000000) translate(-328.000000, -608.000000) translate(-152.000000, 368.000000)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l1-o3" style="fill: #8800dd;" points="480 0 640 160 320 160"></polygon>
            <polygon id="EDGES-l11-o1" style="fill: #8800dd;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l21-o0" style="fill: #8800dd;" transform="translate(480.000000, 240.000000) scale(1, -1) translate(-480.000000, -240.000000) " points="480 160 640 320 320 320"></polygon>
            <polygon id="EDGES-l10-o1" style="fill: #8800dd;" points="320 160 480 320 160 320"></polygon>
            <polygon id="C4RNER-l3-o1" style="fill: #8800dd;" points="800 320 960 480 640 480"></polygon>
            <polygon id="CENTERS-l18-o0" style="fill: #8800dd;" transform="translate(640.000000, 400.000000) scale(1, -1) translate(-640.000000, -400.000000) " points="640 320 800 480 480 480"></polygon>
            <polygon id="EDGES-l7-o1" style="fill: #8800dd;" points="480 320 640 480 320 480"></polygon>
            <polygon id="CENTERS-l9-o0" style="fill: #8800dd;" transform="translate(320.000000, 400.000000) scale(1, -1) translate(-320.000000, -400.000000) " points="320 320 480 480 160 480"></polygon>
            <polygon id="C4RNER-l0-o2" style="fill: #8800dd;" points="160 320 320 480 0 480"></polygon>
        </g>
        <g id="U" transform="translate(608.000000, 328.000000) scale(1, -1) translate(-608.000000, -328.000000) translate(128.000000, 88.000000)" stroke="#000000" stroke-width="12">
            <polygon id="C4RNER-l1-o0" style="fill: #ffffff;" points="480 0 640 160 320 160"></polygon>
            <polygon id="EDGES-l6-o0" style="fill: #ffffff;" points="640 160 800 320 480 320"></polygon>
            <polygon id="CENTERS-l20-o0" style="fill: #ffffff;" transform="translate(480.000000, 240.000000) scale(1, -1) translate(-480.000000, -240.000000) " points="480 160 640 320 320 320"></polygon>
            <polygon id="EDGES-l11-o0" style="fill: #ffffff;" points="320 160 480 320 160 320"></polygon>
            <polygon id="C4RNER-l5-o0" style="fill: #ffffff;" points="800 320 960 480 640 480"></polygon>
            <polygon id="CENTERS-l23-o0" style="fill: #ffffff;" transform="translate(640.000000, 400.000000) scale(1, -1) translate(-640.000000, -400.000000) " points="640 320 800 480 480 480"></polygon>
            <polygon id="EDGES-l8-o0" style="fill: #ffffff;" points="480 320 640 480 320 480"></polygon>
            <polygon id="CENTERS-l22-o0" style="fill: #ffffff;" transform="translate(320.000000, 400.000000) scale(1, -1) translate(-320.000000, -400.000000) " points="320 320 480 480 160 480"></polygon>
            <polygon id="C4RNER-l3-o0" style="fill: #ffffff;" points="160 320 320 480 0 480"></polygon>
        </g>
    </g>
</svg>
`,al=`<svg id="svg" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 800 500">
<style type="text/css"><![CDATA[.sticker { stroke: #000000; stroke-width: 1px; }]]></style>
<g><title>U</title>
<polygon id="CORNERS-l7-o0" class="sticker" style="fill: #ffffff" points="247.941 89.861 283.500 115.696 269.918 157.499 212.382 138.805"/>
<polygon id="CORNERS-l1-o0" class="sticker" style="fill: #ffffff" points="154.845 157.499 141.263 115.696 176.822 89.861 212.382 138.805"/>
<polygon id="CORNERS-l6-o0" class="sticker" style="fill: #ffffff" points="176.822 89.861 212.381 64.025 247.941 89.861 212.382 138.805"/>
<polygon id="CORNERS-l0-o0" class="sticker" style="fill: #ffffff" points="212.381 199.301 168.427 199.301 154.845 157.499 212.382 138.805"/>
<polygon id="CORNERS-l2-o0" class="sticker" style="fill: #ffffff" points="269.918 157.499 256.335 199.301 212.381 199.301 212.382 138.805"/>
</g><g><title>F</title>
<polygon id="CORNERS-l8-o0" class="sticker" style="fill: #008800" points="247.941 319.263 212.381 345.098 176.822 319.263 212.382 270.32"/>
<polygon id="CORNERS-l2-o2" class="sticker" style="fill: #008800" points="212.381 209.823 256.335 209.823 269.918 251.625 212.382 270.32"/>
<polygon id="CORNERS-l19-o1" class="sticker" style="fill: #008800" points="269.918 251.625 283.500 293.428 247.941 319.263 212.382 270.32"/>
<polygon id="CORNERS-l0-o1" class="sticker" style="fill: #008800" points="154.845 251.625 168.427 209.823 212.381 209.823 212.382 270.32"/>
<polygon id="CORNERS-l3-o2" class="sticker" style="fill: #008800" points="176.822 319.263 141.263 293.428 154.845 251.625 212.382 270.32"/>
</g><g><title>L</title>
<polygon id="CORNERS-l4-o0" class="sticker" style="fill: #8800dd" points="87.302 290.176 43.349 290.176 29.766 248.374 87.303 229.68"/>
<polygon id="CORNERS-l0-o2" class="sticker" style="fill: #8800dd" points="122.862 180.736 158.421 206.571 144.839 248.374 87.303 229.68"/>
<polygon id="CORNERS-l3-o1" class="sticker" style="fill: #8800dd" points="144.839 248.374 131.256 290.176 87.302 290.176 87.303 229.68"/>
<polygon id="CORNERS-l1-o1" class="sticker" style="fill: #8800dd" points="51.743 180.736 87.302 154.901 122.862 180.736 87.303 229.68"/>
<polygon id="CORNERS-l5-o2" class="sticker" style="fill: #8800dd" points="29.766 248.374 16.184 206.571 51.743 180.736 87.303 229.68"/>
</g><g><title>BL</title>
<polygon id="CORNERS-l10-o0" class="sticker" style="fill: #ffff00" points="700.480 172.224 664.921 198.059 629.361 172.224 664.921 123.281"/>
<polygon id="CORNERS-l1-o2" class="sticker" style="fill: #ffff00" points="664.921 62.784 708.874 62.784 722.457 104.586 664.921 123.281"/>
<polygon id="CORNERS-l5-o1" class="sticker" style="fill: #ffff00" points="722.457 104.586 736.039 146.389 700.480 172.224 664.921 123.281"/>
<polygon id="CORNERS-l6-o1" class="sticker" style="fill: #ffff00" points="607.384 104.586 620.967 62.784 664.921 62.784 664.921 123.281"/>
<polygon id="CORNERS-l11-o2" class="sticker" style="fill: #ffff00" points="629.361 172.224 593.802 146.389 607.384 104.586 664.921 123.281"/>
</g><g><title>BR</title>
<polygon id="CORNERS-l13-o0" class="sticker" style="fill: #0000ff" points="545.874 172.224 510.315 198.059 474.755 172.224 510.315 123.281"/>
<polygon id="CORNERS-l6-o2" class="sticker" style="fill: #0000ff" points="510.315 62.784 554.269 62.784 567.851 104.586 510.315 123.281"/>
<polygon id="CORNERS-l11-o1" class="sticker" style="fill: #0000ff" points="567.851 104.586 581.433 146.389 545.874 172.224 510.315 123.281"/>
<polygon id="CORNERS-l7-o1" class="sticker" style="fill: #0000ff" points="452.779 104.586 466.361 62.784 510.315 62.784 510.315 123.281"/>
<polygon id="CORNERS-l12-o2" class="sticker" style="fill: #0000ff" points="474.755 172.224 439.196 146.389 452.779 104.586 510.315 123.281"/>
</g><g><title>R</title>
<polygon id="CORNERS-l12-o1" class="sticker" style="fill: #ff0000" points="373.019 180.736 408.579 206.571 394.996 248.374 337.461 229.68"/>
<polygon id="CORNERS-l2-o1" class="sticker" style="fill: #ff0000" points="279.924 248.374 266.341 206.571 301.901 180.736 337.461 229.68"/>
<polygon id="CORNERS-l7-o2" class="sticker" style="fill: #ff0000" points="301.901 180.736 337.460 154.901 373.019 180.736 337.461 229.68"/>
<polygon id="CORNERS-l19-o2" class="sticker" style="fill: #ff0000" points="337.460 290.176 293.506 290.176 279.924 248.374 337.461 229.68"/>
<polygon id="CORNERS-l14-o0" class="sticker" style="fill: #ff0000" points="394.996 248.374 381.414 290.176 337.460 290.176 337.461 229.68"/>
</g><g><title>FR</title>
<polygon id="CORNERS-l16-o1" class="sticker" style="fill: #ffffd0" points="347.220 395.413 333.638 437.215 289.684 437.215 289.685 376.719"/>
<polygon id="CORNERS-l19-o0" class="sticker" style="fill: #ffffd0" points="254.125 327.775 289.684 301.940 325.244 327.775 289.685 376.719"/>
<polygon id="CORNERS-l14-o2" class="sticker" style="fill: #ffffd0" points="325.244 327.775 360.803 353.610 347.220 395.413 289.685 376.719"/>
<polygon id="CORNERS-l8-o1" class="sticker" style="fill: #ffffd0" points="232.148 395.413 218.566 353.610 254.125 327.775 289.685 376.719"/>
<polygon id="CORNERS-l17-o2" class="sticker" style="fill: #ffffd0" points="289.684 437.215 245.730 437.215 232.148 395.413 289.685 376.719"/>
</g><g><title>FL</title>
<polygon id="CORNERS-l17-o1" class="sticker" style="fill: #3399ff" points="192.615 395.413 179.032 437.215 135.078 437.215 135.079 376.719"/>
<polygon id="CORNERS-l3-o0" class="sticker" style="fill: #3399ff" points="99.519 327.775 135.078 301.940 170.638 327.775 135.079 376.719"/>
<polygon id="CORNERS-l8-o2" class="sticker" style="fill: #3399ff" points="170.638 327.775 206.197 353.610 192.615 395.413 135.079 376.719"/>
<polygon id="CORNERS-l4-o1" class="sticker" style="fill: #3399ff" points="77.542 395.413 63.960 353.610 99.519 327.775 135.079 376.719"/>
<polygon id="CORNERS-l9-o2" class="sticker" style="fill: #3399ff" points="135.078 437.215 91.125 437.215 77.542 395.413 135.079 376.719"/>
</g><g><title>DL</title>
<polygon id="CORNERS-l18-o2" class="sticker" style="fill: #ff6633" points="677.137 319.263 641.578 293.428 655.160 251.625 712.697 270.32"/>
<polygon id="CORNERS-l4-o2" class="sticker" style="fill: #ff6633" points="770.233 251.625 783.815 293.428 748.256 319.263 712.697 270.32"/>
<polygon id="CORNERS-l9-o1" class="sticker" style="fill: #ff6633" points="748.256 319.263 712.697 345.098 677.137 319.263 712.697 270.32"/>
<polygon id="CORNERS-l5-o0" class="sticker" style="fill: #ff6633" points="712.697 209.823 756.650 209.823 770.233 251.625 712.697 270.32"/>
<polygon id="CORNERS-l10-o1" class="sticker" style="fill: #ff6633" points="655.160 251.625 668.743 209.823 712.697 209.823 712.697 270.32"/>
</g><g><title>B</title>
<polygon id="CORNERS-l15-o2" class="sticker" style="fill: #99ff00" points="587.618 290.176 543.664 290.176 530.081 248.374 587.618 229.68"/>
<polygon id="CORNERS-l10-o2" class="sticker" style="fill: #99ff00" points="623.177 180.736 658.736 206.571 645.154 248.374 587.618 229.68"/>
<polygon id="CORNERS-l18-o1" class="sticker" style="fill: #99ff00" points="645.154 248.374 631.572 290.176 587.618 290.176 587.618 229.68"/>
<polygon id="CORNERS-l11-o0" class="sticker" style="fill: #99ff00" points="552.058 180.736 587.618 154.901 623.177 180.736 587.618 229.68"/>
<polygon id="CORNERS-l13-o1" class="sticker" style="fill: #99ff00" points="530.081 248.374 516.499 206.571 552.058 180.736 587.618 229.68"/>
</g><g><title>DR</title>
<polygon id="CORNERS-l16-o2" class="sticker" style="fill: #ff66cc" points="498.098 319.263 462.539 345.098 426.980 319.263 462.539 270.32"/>
<polygon id="CORNERS-l13-o2" class="sticker" style="fill: #ff66cc" points="462.539 209.823 506.493 209.823 520.075 251.625 462.539 270.32"/>
<polygon id="CORNERS-l15-o1" class="sticker" style="fill: #ff66cc" points="520.075 251.625 533.658 293.428 498.098 319.263 462.539 270.32"/>
<polygon id="CORNERS-l12-o0" class="sticker" style="fill: #ff66cc" points="405.003 251.625 418.585 209.823 462.539 209.823 462.539 270.32"/>
<polygon id="CORNERS-l14-o1" class="sticker" style="fill: #ff66cc" points="426.980 319.263 391.420 293.428 405.003 251.625 462.539 270.32"/>
</g><g><title>D</title>
<polygon id="CORNERS-l18-o0" class="sticker" style="fill: #999999" points="587.618 300.698 631.572 300.698 645.154 342.500 587.618 361.195"/>
<polygon id="CORNERS-l16-o0" class="sticker" style="fill: #999999" points="552.058 410.138 516.499 384.303 530.081 342.500 587.618 361.195"/>
<polygon id="CORNERS-l15-o0" class="sticker" style="fill: #999999" points="530.081 342.500 543.664 300.698 587.618 300.698 587.618 361.195"/>
<polygon id="CORNERS-l17-o0" class="sticker" style="fill: #999999" points="623.177 410.138 587.618 435.974 552.058 410.138 587.618 361.195"/>
<polygon id="CORNERS-l9-o0" class="sticker" style="fill: #999999" points="645.154 342.500 658.736 384.303 623.177 410.138 587.618 361.195"/>
</g></svg>
`,kt=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],fl={name:"2x2x2",orbits:[{orbitName:"SQUARES",numPieces:25,numOrientations:3}],defaultPattern:{SQUARES:{pieces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24],orientation:kt}},moves:{U:{SQUARES:{permutation:[1,2,3,4,0,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24],orientationDelta:kt}},"2U":{SQUARES:{permutation:[0,1,2,3,4,6,7,8,9,5,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24],orientationDelta:kt}},"3U":{SQUARES:{permutation:[0,1,2,3,4,5,6,7,8,9,11,12,13,14,10,15,16,17,18,19,20,21,22,23,24],orientationDelta:kt}},"4U":{SQUARES:{permutation:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,17,18,19,15,20,21,22,23,24],orientationDelta:kt}},"5U":{SQUARES:{permutation:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,21,22,23,24,20],orientationDelta:kt}},R:{SQUARES:{permutation:[0,1,2,3,9,5,6,7,8,14,10,11,12,13,19,15,16,17,18,24,20,21,22,23,4],orientationDelta:kt}},"2R":{SQUARES:{permutation:[0,1,2,8,4,5,6,7,13,9,10,11,12,18,14,15,16,17,23,19,20,21,22,3,24],orientationDelta:kt}},"3R":{SQUARES:{permutation:[0,1,7,3,4,5,6,12,8,9,10,11,17,13,14,15,16,22,18,19,20,21,2,23,24],orientationDelta:kt}},"4R":{SQUARES:{permutation:[0,6,2,3,4,5,11,7,8,9,10,16,12,13,14,15,21,17,18,19,20,1,22,23,24],orientationDelta:kt}},"5R":{SQUARES:{permutation:[5,1,2,3,4,10,6,7,8,9,15,11,12,13,14,20,16,17,18,19,0,21,22,23,24],orientationDelta:kt}}},derivedMoves:{L:"5R'","2L":"4R'","3L":"3R'","4L":"2R'","5L":"R'",D:"5U'","2D":"4U'","3D":"3U'","4D":"2U'","5D":"U'",E:"3D",M:"3L"}},cl=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="600px" height="600px" viewBox="-50 -50 600 600" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <title>3x3x3 LL</title>
  <defs>
    <g id="sticker">
        <rect x="0" y="0" width="100" height="100" stroke="black" stroke-width="0.5px" />
    </g>
  </defs>
  <g id="3x3x3-LL" stroke="none" stroke-width="4" style="none" stroke-linejoin="round">
    <use id="SQUARES-l0-o0" href="#sticker" transform="translate( 00, 00)" style="fill: #E23424"/>
    <use id="SQUARES-l1-o0" href="#sticker" transform="translate(100, 00)" style="fill: #AC2A3C"/>
    <use id="SQUARES-l2-o0" href="#sticker" transform="translate(200, 00)" style="fill: #762668"/>
    <use id="SQUARES-l3-o0" href="#sticker" transform="translate(300, 00)" style="fill: #412798"/>
    <use id="SQUARES-l4-o0" href="#sticker" transform="translate(400, 00)" style="fill: #152DC9"/>

    <use id="SQUARES-l5-o0" href="#sticker" transform="translate( 00,100)" style="fill: #E34F27"/>
    <use id="SQUARES-l6-o0" href="#sticker" transform="translate(100,100)" style="fill: #AD4D3E"/>
    <use id="SQUARES-l7-o0" href="#sticker" transform="translate(200,100)" style="fill: #794E6A"/>
    <use id="SQUARES-l8-o0" href="#sticker" transform="translate(300,100)" style="fill: #485399"/>
    <use id="SQUARES-l9-o0" href="#sticker" transform="translate(400,100)" style="fill: #2758CA"/>

    <use id="SQUARES-l10-o0" href="#sticker" transform="translate( 00,200)" style="fill: #E67A30"/>
    <use id="SQUARES-l11-o0" href="#sticker" transform="translate(100,200)" style="fill: #B17A44"/>
    <use id="SQUARES-l12-o0" href="#sticker" transform="translate(200,200)" style="fill: #7F7B6D"/>
    <use id="SQUARES-l13-o0" href="#sticker" transform="translate(300,200)" style="fill: #547F9B"/>
    <use id="SQUARES-l14-o0" href="#sticker" transform="translate(400,200)" style="fill: #3B83CB"/>

    <use id="SQUARES-l15-o0" href="#sticker" transform="translate( 00,300)" style="fill: #EAA93C"/>
    <use id="SQUARES-l16-o0" href="#sticker" transform="translate(100,300)" style="fill: #B8A94C"/>
    <use id="SQUARES-l17-o0" href="#sticker" transform="translate(200,300)" style="fill: #89AA72"/>
    <use id="SQUARES-l18-o0" href="#sticker" transform="translate(300,300)" style="fill: #63AB9E"/>
    <use id="SQUARES-l19-o0" href="#sticker" transform="translate(400,300)" style="fill: #50ADCD"/>

    <use id="SQUARES-l20-o0" href="#sticker" transform="translate( 00,400)" style="fill: #F1DA49"/>
    <use id="SQUARES-l21-o0" href="#sticker" transform="translate(100,400)" style="fill: #C1D957"/>
    <use id="SQUARES-l22-o0" href="#sticker" transform="translate(200,400)" style="fill: #95D878"/>
    <use id="SQUARES-l23-o0" href="#sticker" transform="translate(300,400)" style="fill: #74D7A2"/>
    <use id="SQUARES-l24-o0" href="#sticker" transform="translate(400,400)" style="fill: #64D8D0"/>
  </g>
</svg>`,hl={name:"redi_cube",orbits:[{orbitName:"EDGES",numPieces:12,numOrientations:2},{orbitName:"CORNERS",numPieces:8,numOrientations:3}],defaultPattern:{EDGES:{pieces:[0,1,2,3,4,5,6,7,8,9,10,11],orientation:[0,0,0,0,0,0,0,0,0,0,0,0]},CORNERS:{pieces:[0,1,2,3,4,5,6,7],orientation:[0,0,0,0,0,0,0,0]}},moves:{F:{EDGES:{permutation:[8,0,2,3,4,5,6,7,1,9,10,11],orientationDelta:[0,1,0,0,0,0,0,0,1,0,0,0]},CORNERS:{permutation:[0,1,2,3,4,5,6,7],orientationDelta:[1,0,0,0,0,0,0,0]}},x:{EDGES:{permutation:[4,8,0,9,6,10,2,11,5,7,1,3],orientationDelta:[1,0,1,0,1,0,1,0,0,0,0,0]},CORNERS:{permutation:[4,0,3,5,7,6,2,1],orientationDelta:[2,1,2,1,1,2,1,2]}},y:{EDGES:{permutation:[1,2,3,0,5,6,7,4,10,8,11,9],orientationDelta:[0,0,0,0,0,0,0,0,1,1,1,1]},CORNERS:{permutation:[1,2,3,0,7,4,5,6],orientationDelta:[0,0,0,0,0,0,0,0]}}},derivedMoves:{z:"[x: y]",UR:"[y: F]",U:"[y2: F]",UL:"[y': F]",D:"[x: F]",L:"[z2: F]",R:"[x2: F]",B:"[y2 x: F]"}},ul=`<?xml version="1.0" encoding="UTF-8"?>
<svg width="546px" height="418px" viewBox="-20 -20 546 418" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<title>redi-cube</title>
<g istroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
  <g transform="translate(1.000000, 1.000000)" fill-rule="nonzero" stroke="#000000" stroke-width="1.6">
    <g id="CORNERS-l0-o0" transform="translate(208.000000, 80.000000)" style="fill: #FFFFFF;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l0-o1" transform="translate(256.000000, 128.000000)" style="fill: #FF0000;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l0-o2" transform="translate(208.000000, 128.000000)" style="fill: #32CD32;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l1-o0" transform="translate(208.000000, 0.000000)" style="fill: #FFFFFF;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l1-o1" transform="translate(384.000000, 128.000000)" style="fill: #2266FF;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l1-o2" transform="translate(336.000000, 128.000000)" style="fill: #FF0000;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l2-o0" transform="translate(128.000000, 0.000000)" style="fill: #FFFFFF;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l2-o1" transform="translate(0.000000, 128.000000)" style="fill: #FFA500;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l2-o2" transform="translate(464.000000, 128.000000)" style="fill: #2266FF;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l3-o0" transform="translate(128.000000, 80.000000)" style="fill: #FFFFFF;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l3-o1" transform="translate(128.000000, 128.000000)" style="fill: #32CD32;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l3-o2" transform="translate(80.000000, 128.000000)" style="fill: #FFA500;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l4-o0" transform="translate(208.000000, 256.000000)" style="fill: #FFFF00;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l4-o1" transform="translate(208.000000, 208.000000)" style="fill: #32CD32;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l4-o2" transform="translate(256.000000, 208.000000)" style="fill: #FF0000;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l5-o0" transform="translate(128.000000, 256.000000)" style="fill: #FFFF00;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l5-o1" transform="translate(80.000000, 208.000000)" style="fill: #FFA500;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l5-o2" transform="translate(128.000000, 208.000000)" style="fill: #32CD32;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l6-o0" transform="translate(128.000000, 336.000000)" style="fill: #FFFF00;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l6-o1" transform="translate(464.000000, 208.000000)" style="fill: #2266FF;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l6-o2" transform="translate(0.000000, 208.000000)" style="fill: #FFA500;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l7-o0" transform="translate(208.000000, 336.000000)" style="fill: #FFFF00;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l7-o1" transform="translate(336.000000, 208.000000)" style="fill: #FF0000;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="CORNERS-l7-o2" transform="translate(384.000000, 208.000000)" style="fill: #2266FF;">
      <rect id="Rectangle" x="0" y="0" width="40" height="40"></rect>
    </g>
    <g id="EDGES-l0-o0" transform="translate(168.000000, 60.000000)" style="fill: #FFFFFF;">
      <polygon id="Rectangle" points="0 20 20 -8.8817842e-16 40 20 40 60 0 60"></polygon>
    </g>
    <g id="EDGES-l0-o1" transform="translate(168.000000, 128.000000)" style="fill: #32CD32;">
      <polygon id="Rectangle" points="0 0 40 0 40 40 20 60 0 40"></polygon>
    </g>
    <g id="EDGES-l1-o0" transform="translate(188.000000, 40.000000)" style="fill: #FFFFFF;">
      <polygon id="Rectangle" points="20 0 60 0 60 40 20 40 0 20"></polygon>
    </g>
    <g id="EDGES-l1-o1" transform="translate(296.000000, 128.000000)" style="fill: #FF0000;">
      <polygon id="Rectangle" points="0 0 40 0 40 40 20 60 0 40"></polygon>
    </g>
    <g id="EDGES-l2-o0" transform="translate(168.000000, 0.000000)" style="fill: #FFFFFF;">
      <polygon id="Rectangle" points="0 0 40 0 40 40 20 60 0 40"></polygon>
    </g>
    <g id="EDGES-l2-o1" transform="translate(424.000000, 128.000000)" style="fill: #2266FF;">
      <polygon id="Rectangle" points="0 0 40 0 40 40 20 60 0 40"></polygon>
    </g>
    <g id="EDGES-l3-o0" transform="translate(128.000000, 40.000000)" style="fill: #FFFFFF;">
      <polygon id="Rectangle" points="0 0 40 0 60 20 40 40 0 40"></polygon>
    </g>
    <g id="EDGES-l3-o1" transform="translate(40.000000, 128.000000)" style="fill: #FFA500;">
      <polygon id="Rectangle" points="0 0 40 0 40 40 20 60 0 40"></polygon>
    </g>
    <g id="EDGES-l4-o0" transform="translate(168.000000, 256.000000)" style="fill: #FFFF00;">
      <polygon id="Rectangle" points="0 0 40 0 40 40 20 60 0 40"></polygon>
    </g>
    <g id="EDGES-l4-o1" transform="translate(168.000000, 188.000000)" style="fill: #32CD32;">
      <polygon id="Rectangle" points="0 20 20 0 40 20 40 60 0 60"></polygon>
    </g>
    <g id="EDGES-l5-o0" transform="translate(188.000000, 296.000000)" style="fill: #FFFF00;">
      <polygon id="Rectangle" points="20 0 60 0 60 40 20 40 0 20"></polygon>
    </g>
    <g id="EDGES-l5-o1" transform="translate(296.000000, 188.000000)" style="fill: #FF0000;">
      <polygon id="Rectangle" points="0 20 20 0 40 20 40 60 0 60"></polygon>
    </g>
    <g id="EDGES-l6-o0" transform="translate(168.000000, 316.000000)" style="fill: #FFFF00;">
      <polygon id="Rectangle" points="0 20 20 -5.32907052e-14 40 20 40 60 0 60"></polygon>
    </g>
    <g id="EDGES-l6-o1" transform="translate(424.000000, 188.000000)" style="fill: #2266FF;">
      <polygon id="Rectangle" points="0 20 20 -1.77635684e-15 40 20 40 60 0 60"></polygon>
    </g>
    <g id="EDGES-l7-o0" transform="translate(128.000000, 296.000000)" style="fill: #FFFF00;">
      <polygon id="Rectangle" points="0 0 40 0 60 20 40 40 0 40"></polygon>
    </g>
    <g id="EDGES-l7-o1" transform="translate(40.000000, 188.000000)" style="fill: #FFA500;">
      <polygon id="Rectangle" points="0 20 20 0 40 20 40 60 0 60"></polygon>
    </g>
    <g id="EDGES-l8-o0" transform="translate(188.000000, 168.000000)" style="fill: #32CD32;">
      <polygon id="Rectangle" points="20 0 60 0 60 40 20 40 2.66453526e-14 20"></polygon>
    </g>
    <g id="EDGES-l8-o1" transform="translate(256.000000, 168.000000)" style="fill: #FF0000;">
      <polygon id="Rectangle" points="0 0 40 0 60 20 40 40 0 40"></polygon>
    </g>
    <g id="EDGES-l9-o0" transform="translate(128.000000, 168.000000)" style="fill: #32CD32;">
      <polygon id="Rectangle" points="0 0 40 0 60 20 40 40 0 40"></polygon>
    </g>
    <g id="EDGES-l9-o1" transform="translate(60.000000, 168.000000)" style="fill: #FFA500;">
      <polygon id="Rectangle" points="20 0 60 0 60 40 20 40 0 20"></polygon>
    </g>
    <g id="EDGES-l10-o0" transform="translate(384.000000, 168.000000)" style="fill: #2266FF;">
      <polygon id="Rectangle" points="0 0 40 0 60 20 40 40 0 40"></polygon>
    </g>
    <g id="EDGES-l10-o1" transform="translate(316.000000, 168.000000)" style="fill: #FF0000;">
      <polygon id="Rectangle" points="20 0 60 0 60 40 20 40 5.32907052e-14 20"></polygon>
    </g>
    <g id="EDGES-l11-o0" transform="translate(444.000000, 168.000000)" style="fill: #2266FF;">
      <polygon id="Rectangle" points="20 0 60 0 60 40 20 40 -3.55271368e-15 20"></polygon>
    </g>
    <g id="EDGES-l11-o1" transform="translate(0.000000, 168.000000)" style="fill: #FFA500;">
      <polygon id="Rectangle" points="0 0 40 0 60 20 40 40 0 40"></polygon>
    </g>
  </g>
</g>
</svg>
`});var Qr={};Ft(Qr,{megaminxLLSVG:()=>dl});var dl,$r=St(()=>{dl=`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="360px" height="343px" viewBox="0 0 360 343" version="1.1">
  <title>Megaminx LL</title>
  <defs>
    <g id="bogus">
        <rect x="-10" y="-10" width="1" height="1" stroke="black" stroke-width="0.04px" />
    </g>
  </defs>
  <g fill="none" fill-rule="nonzero" stroke="#000">
    <g style="stroke: black; stroke-width: 6; stroke-linecap: butt; stroke-linejoin: round;">
      <path id="CENTERS-l0-o0" style="fill: white;" d="M 179.5 143.480469 L 137.082031 174.296875 L 153.285156 224.164062 L 205.714844 224.164062 L 221.917969 174.296875 Z M 179.5 143.480469 "/>  />

      <path id="CORNERS-l6-o0" style="fill: white;" d="M 140.175781 92.605469 L 179.5 143.480469 L 218.824219 92.605469 L 179.5 64.035156 Z M 140.175781 92.605469 "/>  />
      <path id="CORNERS-l6-o1" style="fill: yellow;" d="M 125.15625 46.378906 L 140.175781 92.605469 L 179.5 64.035156 L 179.5 6.894531 Z M 125.15625 46.378906 "/> />
      <path id="CORNERS-l6-o2" style="fill: rgb(34, 102, 255);" d="M 179.5 64.035156 L 218.824219 92.605469 L 233.84375 46.378906 L 179.5 6.894531 Z M 179.5 64.035156 "/>  />

      <path id="EDGES-l26-o0" style="fill: white;" d="M 100.851562 121.175781 L 137.082031 174.296875 L 179.5 143.480469 L 140.175781 92.605469 Z M 100.851562 121.175781 "/> />
      <path id="EDGES-l26-o1" style="fill: yellow;" d="M 61.527344 92.605469 L 100.851562 121.175781 L 140.175781 92.605469 L 125.15625 46.378906 Z M 61.527344 92.605469 "/> />

      <path id="CORNERS-l1-o0" style="fill: white;" d="M 76.546875 195.976562 L 137.082031 174.296875 L 100.851562 121.175781 L 61.527344 149.75 Z M 76.546875 195.976562 "/> />
      <path id="CORNERS-l1-o1" style="fill: purple;" d="M 27.9375 195.976562 L 76.546875 195.976562 L 61.527344 149.75 L 7.179688 132.089844 Z M 27.9375 195.976562 "/>  />
      <path id="CORNERS-l1-o2" style="fill: yellow;" d="M 61.527344 149.75 L 100.851562 121.175781 L 61.527344 92.605469 L 7.179688 132.089844 Z M 61.527344 149.75 "/> />

      <path id="EDGES-l1-o0" style="fill: white;" d="M 91.566406 242.207031 L 153.285156 224.164062 L 137.082031 174.296875 L 76.546875 195.976562 Z M 91.566406 242.207031 "/> />
      <path id="EDGES-l1-o1" style="fill: purple;" d="M 52.242188 270.777344 L 91.566406 242.207031 L 76.546875 195.976562 L 27.9375 195.976562 Z M 52.242188 270.777344 "/> />

      <path id="CORNERS-l0-o0" style="fill: white;" d="M 155.195312 288.4375 L 153.285156 224.164062 L 91.566406 242.207031 L 106.585938 288.4375 Z M 155.195312 288.4375 "/> />
      <path id="CORNERS-l0-o1" style="fill: limegreen;" d="M 140.175781 334.664062 L 155.195312 288.4375 L 106.585938 288.4375 L 73 334.664062 Z M 140.175781 334.664062 "/>  />
      <path id="CORNERS-l0-o2" style="fill: purple;" d="M 106.585938 288.4375 L 91.566406 242.207031 L 52.242188 270.777344 L 73 334.664062 Z M 106.585938 288.4375 "/>  />

      <path id="EDGES-l0-o0" style="fill: white;" d="M 203.804688 288.4375 L 205.714844 224.164062 L 153.285156 224.164062 L 155.195312 288.4375 Z M 203.804688 288.4375 "/>  />
      <path id="EDGES-l0-o1" style="fill: limegreen;" d="M 218.824219 334.664062 L 203.804688 288.4375 L 155.195312 288.4375 L 140.175781 334.664062 Z M 218.824219 334.664062 "/>  />

      <path id="CORNERS-l2-o0" style="fill: white;" d="M 267.433594 242.207031 L 205.714844 224.164062 L 203.804688 288.4375 L 252.414062 288.4375 Z M 267.433594 242.207031 "/>  />
      <path id="CORNERS-l2-o1" style="fill: red;" d="M 306.757812 270.777344 L 267.433594 242.207031 L 252.414062 288.4375 L 286 334.664062 Z M 306.757812 270.777344 "/> />
      <path id="CORNERS-l2-o2" style="fill: limegreen;" d="M 252.414062 288.4375 L 203.804688 288.4375 L 218.824219 334.664062 L 286 334.664062 Z M 252.414062 288.4375 "/> />

      <path id="EDGES-l7-o0" style="fill: white;" d="M 282.453125 195.976562 L 221.917969 174.296875 L 205.714844 224.164062 L 267.433594 242.207031 Z M 282.453125 195.976562 "/>  />
      <path id="EDGES-l7-o1" style="fill: red;" d="M 331.0625 195.976562 L 282.453125 195.976562 L 267.433594 242.207031 L 306.757812 270.777344 Z M 331.0625 195.976562 "/>  />

      <path id="CORNERS-l7-o0" style="fill: white;" d="M 258.148438 121.175781 L 221.917969 174.296875 L 282.453125 195.976562 L 297.472656 149.75 Z M 258.148438 121.175781 "/>  />
      <path id="CORNERS-l7-o1" style="fill: rgb(34, 102, 255);" d="M 297.472656 92.605469 L 258.148438 121.175781 L 297.472656 149.75 L 351.820312 132.089844 Z M 297.472656 92.605469 "/>  />
      <path id="CORNERS-l7-o2" style="fill: red;" d="M 297.472656 149.75 L 282.453125 195.976562 L 331.0625 195.976562 L 351.820312 132.089844 Z M 297.472656 149.75 "/>  />

      <path id="EDGES-l6-o0" style="fill: white;" d="M 218.824219 92.605469 L 179.5 143.480469 L 221.917969 174.296875 L 258.148438 121.175781 Z M 218.824219 92.605469 "/> />
      <path id="EDGES-l6-o1" style="fill: rgb(34, 102, 255);" d="M 233.84375 46.378906 L 218.824219 92.605469 L 258.148438 121.175781 L 297.472656 92.605469 Z M 233.84375 46.378906 "/>  />
    </g>
    <g opacity="0">
      <g><title>U</title>
      <polygon id="CENTERS-l0-o1" href="#bogus" style="fill: white"/>
      <polygon id="CENTERS-l0-o2" href="#bogus" style="fill: white"/>
      <polygon id="CENTERS-l0-o3" href="#bogus" style="fill: white"/>
      <polygon id="CENTERS-l0-o4" href="#bogus" style="fill: white"/>
      </g><g><title>F</title>
      <polygon id="EDGES-l8-o0" href="#bogus" style="fill: limegreen"/>
      <polygon id="EDGES-l2-o0" href="#bogus" style="fill: limegreen"/>
      <polygon id="CENTERS-l2-o0" href="#bogus" style="fill: limegreen"/>
      <polygon id="CENTERS-l2-o1" href="#bogus" style="fill: limegreen"/>
      <polygon id="CENTERS-l2-o2" href="#bogus" style="fill: limegreen"/>
      <polygon id="CENTERS-l2-o3" href="#bogus" style="fill: limegreen"/>
      <polygon id="CENTERS-l2-o4" href="#bogus" style="fill: limegreen"/>
      <polygon id="EDGES-l27-o1" href="#bogus" style="fill: limegreen"/>
      <polygon id="CORNERS-l19-o1" href="#bogus" style="fill: limegreen"/>
      <polygon id="CORNERS-l8-o0" href="#bogus" style="fill: limegreen"/>
      <polygon id="EDGES-l3-o0" href="#bogus" style="fill: limegreen"/>
      <polygon id="CORNERS-l3-o2" href="#bogus" style="fill: limegreen"/>
      </g><g><title>L</title>
      <polygon id="EDGES-l5-o1" href="#bogus" style="fill: #660099"/>
      <polygon id="EDGES-l8-o1" href="#bogus" style="fill: #660099"/>
      <polygon id="CENTERS-l3-o0" href="#bogus" style="fill: #660099"/>
      <polygon id="CENTERS-l3-o1" href="#bogus" style="fill: #660099"/>
      <polygon id="CENTERS-l3-o2" href="#bogus" style="fill: #660099"/>
      <polygon id="CENTERS-l3-o3" href="#bogus" style="fill: #660099"/>
      <polygon id="CENTERS-l3-o4" href="#bogus" style="fill: #660099"/>
      <polygon id="EDGES-l4-o1" href="#bogus" style="fill: #660099"/>
      <polygon id="CORNERS-l3-o1" href="#bogus" style="fill: #660099"/>
      <polygon id="CORNERS-l4-o0" href="#bogus" style="fill: #660099"/>
      <polygon id="EDGES-l10-o1" href="#bogus" style="fill: #660099"/>
      <polygon id="CORNERS-l5-o2" href="#bogus" style="fill: #660099"/>
      </g><g><title>BL</title>
      <polygon id="EDGES-l14-o1" href="#bogus" style="fill: yellow"/>
      <polygon id="EDGES-l5-o0" href="#bogus" style="fill: yellow"/>
      <polygon id="CENTERS-l4-o0" href="#bogus" style="fill: yellow"/>
      <polygon id="CENTERS-l4-o1" href="#bogus" style="fill: yellow"/>
      <polygon id="CENTERS-l4-o2" href="#bogus" style="fill: yellow"/>
      <polygon id="CENTERS-l4-o3" href="#bogus" style="fill: yellow"/>
      <polygon id="CENTERS-l4-o4" href="#bogus" style="fill: yellow"/>
      <polygon id="EDGES-l12-o1" href="#bogus" style="fill: yellow"/>
      <polygon id="CORNERS-l5-o1" href="#bogus" style="fill: yellow"/>
      <polygon id="CORNERS-l10-o0" href="#bogus" style="fill: yellow"/>
      <polygon id="EDGES-l16-o0" href="#bogus" style="fill: yellow"/>
      <polygon id="CORNERS-l11-o2" href="#bogus" style="fill: yellow"/>
      </g><g><title>BR</title>
      <polygon id="EDGES-l21-o0" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="EDGES-l14-o0" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="CENTERS-l5-o0" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="CENTERS-l5-o1" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="CENTERS-l5-o2" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="CENTERS-l5-o3" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="CENTERS-l5-o4" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="EDGES-l18-o1" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="CORNERS-l11-o1" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="CORNERS-l13-o0" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="EDGES-l28-o1" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      <polygon id="CORNERS-l12-o2" href="#bogus" style="fill: rgb(34, 102, 255)"/>
      </g><g><title>R</title>
      <polygon id="CORNERS-l19-o2" href="#bogus" style="fill: red"/>
      <polygon id="EDGES-l19-o1" href="#bogus" style="fill: red"/>
      <polygon id="CENTERS-l1-o0" href="#bogus" style="fill: red"/>
      <polygon id="CENTERS-l1-o1" href="#bogus" style="fill: red"/>
      <polygon id="CENTERS-l1-o2" href="#bogus" style="fill: red"/>
      <polygon id="CENTERS-l1-o3" href="#bogus" style="fill: red"/>
      <polygon id="CENTERS-l1-o4" href="#bogus" style="fill: red"/>
      <polygon id="EDGES-l2-o1" href="#bogus" style="fill: red"/>
      <polygon id="EDGES-l21-o1" href="#bogus" style="fill: red"/>
      <polygon id="CORNERS-l12-o1" href="#bogus" style="fill: red"/>
      <polygon id="EDGES-l15-o1" href="#bogus" style="fill: red"/>
      <polygon id="CORNERS-l14-o0" href="#bogus" style="fill: red"/>
      </g><g><title>C</title>
      <polygon id="CORNERS-l8-o1" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="EDGES-l9-o1" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="CORNERS-l19-o0" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="EDGES-l19-o0" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="CENTERS-l6-o0" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="CENTERS-l6-o1" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="CENTERS-l6-o2" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="CENTERS-l6-o3" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="CENTERS-l6-o4" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="EDGES-l27-o0" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="EDGES-l29-o1" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="CORNERS-l14-o2" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="CORNERS-l16-o1" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="EDGES-l22-o0" href="#bogus" style="fill: #ffffd0"/>
      <polygon id="CORNERS-l17-o2" href="#bogus" style="fill: #ffffd0"/>
      </g><g><title>A</title>
      <polygon id="CORNERS-l4-o1" href="#bogus" style="fill: #3399ff"/>
      <polygon id="EDGES-l13-o1" href="#bogus" style="fill: #3399ff"/>
      <polygon id="CORNERS-l3-o0" href="#bogus" style="fill: #3399ff"/>
      <polygon id="EDGES-l3-o1" href="#bogus" style="fill: #3399ff"/>
      <polygon id="CENTERS-l7-o0" href="#bogus" style="fill: #3399ff"/>
      <polygon id="CENTERS-l7-o1" href="#bogus" style="fill: #3399ff"/>
      <polygon id="CENTERS-l7-o2" href="#bogus" style="fill: #3399ff"/>
      <polygon id="CENTERS-l7-o3" href="#bogus" style="fill: #3399ff"/>
      <polygon id="CENTERS-l7-o4" href="#bogus" style="fill: #3399ff"/>
      <polygon id="EDGES-l4-o0" href="#bogus" style="fill: #3399ff"/>
      <polygon id="EDGES-l9-o0" href="#bogus" style="fill: #3399ff"/>
      <polygon id="CORNERS-l8-o2" href="#bogus" style="fill: #3399ff"/>
      <polygon id="CORNERS-l17-o1" href="#bogus" style="fill: #3399ff"/>
      <polygon id="EDGES-l11-o0" href="#bogus" style="fill: #3399ff"/>
      <polygon id="CORNERS-l9-o2" href="#bogus" style="fill: #3399ff"/>
      </g><g><title>I</title>
      <polygon id="CORNERS-l5-o0" href="#bogus" style="fill: #ff6633"/>
      <polygon id="EDGES-l12-o0" href="#bogus" style="fill: #ff6633"/>
      <polygon id="CORNERS-l4-o2" href="#bogus" style="fill: #ff6633"/>
      <polygon id="EDGES-l13-o0" href="#bogus" style="fill: #ff6633"/>
      <polygon id="CENTERS-l8-o0" href="#bogus" style="fill: #ff6633"/>
      <polygon id="CENTERS-l8-o1" href="#bogus" style="fill: #ff6633"/>
      <polygon id="CENTERS-l8-o2" href="#bogus" style="fill: #ff6633"/>
      <polygon id="CENTERS-l8-o3" href="#bogus" style="fill: #ff6633"/>
      <polygon id="CENTERS-l8-o4" href="#bogus" style="fill: #ff6633"/>
      <polygon id="EDGES-l10-o0" href="#bogus" style="fill: #ff6633"/>
      <polygon id="EDGES-l23-o0" href="#bogus" style="fill: #ff6633"/>
      <polygon id="CORNERS-l9-o1" href="#bogus" style="fill: #ff6633"/>
      <polygon id="CORNERS-l18-o2" href="#bogus" style="fill: #ff6633"/>
      <polygon id="EDGES-l17-o0" href="#bogus" style="fill: #ff6633"/>
      <polygon id="CORNERS-l10-o1" href="#bogus" style="fill: #ff6633"/>
      </g><g><title>BF</title>
      <polygon id="CORNERS-l11-o0" href="#bogus" style="fill: #99ff00"/>
      <polygon id="EDGES-l18-o0" href="#bogus" style="fill: #99ff00"/>
      <polygon id="CORNERS-l10-o2" href="#bogus" style="fill: #99ff00"/>
      <polygon id="EDGES-l17-o1" href="#bogus" style="fill: #99ff00"/>
      <polygon id="CENTERS-l10-o0" href="#bogus" style="fill: #99ff00"/>
      <polygon id="CENTERS-l10-o1" href="#bogus" style="fill: #99ff00"/>
      <polygon id="CENTERS-l10-o2" href="#bogus" style="fill: #99ff00"/>
      <polygon id="CENTERS-l10-o3" href="#bogus" style="fill: #99ff00"/>
      <polygon id="CENTERS-l10-o4" href="#bogus" style="fill: #99ff00"/>
      <polygon id="EDGES-l16-o1" href="#bogus" style="fill: #99ff00"/>
      <polygon id="EDGES-l20-o0" href="#bogus" style="fill: #99ff00"/>
      <polygon id="CORNERS-l18-o1" href="#bogus" style="fill: #99ff00"/>
      <polygon id="CORNERS-l15-o2" href="#bogus" style="fill: #99ff00"/>
      <polygon id="EDGES-l24-o1" href="#bogus" style="fill: #99ff00"/>
      <polygon id="CORNERS-l13-o1" href="#bogus" style="fill: #99ff00"/>
      </g><g><title>E</title>
      <polygon id="CORNERS-l12-o0" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="EDGES-l15-o0" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="CORNERS-l13-o2" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="EDGES-l24-o0" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="CENTERS-l9-o0" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="CENTERS-l9-o1" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="CENTERS-l9-o2" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="CENTERS-l9-o3" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="CENTERS-l9-o4" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="EDGES-l28-o0" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="EDGES-l25-o0" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="CORNERS-l15-o1" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="CORNERS-l16-o2" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="EDGES-l29-o0" href="#bogus" style="fill: #ff66cc"/>
      <polygon id="CORNERS-l14-o1" href="#bogus" style="fill: #ff66cc"/>
      </g><g><title>D</title>
      <polygon id="CORNERS-l17-o0" href="#bogus" style="fill: #999999"/>
      <polygon id="EDGES-l11-o1" href="#bogus" style="fill: #999999"/>
      <polygon id="CORNERS-l16-o0" href="#bogus" style="fill: #999999"/>
      <polygon id="EDGES-l25-o1" href="#bogus" style="fill: #999999"/>
      <polygon id="CENTERS-l11-o0" href="#bogus" style="fill: #999999"/>
      <polygon id="CENTERS-l11-o1" href="#bogus" style="fill: #999999"/>
      <polygon id="CENTERS-l11-o2" href="#bogus" style="fill: #999999"/>
      <polygon id="CENTERS-l11-o3" href="#bogus" style="fill: #999999"/>
      <polygon id="CENTERS-l11-o4" href="#bogus" style="fill: #999999"/>
      <polygon id="EDGES-l22-o1" href="#bogus" style="fill: #999999"/>
      <polygon id="EDGES-l20-o1" href="#bogus" style="fill: #999999"/>
      <polygon id="CORNERS-l15-o0" href="#bogus" style="fill: #999999"/>
      <polygon id="CORNERS-l18-o0" href="#bogus" style="fill: #999999"/>
      <polygon id="EDGES-l23-o1" href="#bogus" style="fill: #999999"/>
      <polygon id="CORNERS-l9-o0" href="#bogus" style="fill: #999999"/>
      </g>
    </g>
  </g>
</svg>
`});async function Zr(i,t){let e=await i.kpuzzle(),r=new Si(e),s=new Ri(e),o=()=>s.and([s.move("U"),s.not(s.or(s.moves(["F","BL","BR"])))]),n=()=>s.and([s.move("U"),s.not(s.move("F"))]),f=()=>s.or([n(),s.and([s.move("F"),s.not(s.or(s.moves(["U","BL","BR"])))])]),c=()=>s.not(s.or([s.and([s.move("U"),s.move("F")]),s.and([s.move("F"),s.move("BL")]),s.and([s.move("F"),s.move("BR")]),s.and([s.move("BL"),s.move("BR")])])),h=()=>s.not(s.or([s.and([s.move("F"),s.move("BL")]),s.and([s.move("F"),s.move("BR")]),s.and([s.move("BL"),s.move("BR")])]));switch(t){case"full":break;case"experimental-fto-fc":{r.set(s.not(o()),E.Ignored);break}case"experimental-fto-f2t":{r.set(s.not(n()),E.Ignored),r.set(o(),E.Dim);break}case"experimental-fto-sc":{r.set(s.not(f()),E.Ignored),r.set(n(),E.Dim);break}case"experimental-fto-l2c":{r.set(s.not(c()),E.Ignored),r.set(f(),E.Dim);break}case"experimental-fto-lbt":{r.set(s.not(h()),E.Ignored),r.set(c(),E.Dim);break}case"experimental-fto-l3t":{r.set(h(),E.Dim);break}default:console.warn(`Unsupported stickering for ${i.id}: ${t}. Setting all pieces to dim.`),r.set(s.and(s.moves([])),E.Dim)}return r.toStickeringMask()}async function yl(){return["full","experimental-fto-fc","experimental-fto-f2t","experimental-fto-sc","experimental-fto-l2c","experimental-fto-lbt","experimental-fto-l3t"]}async function Cl(i,t){return(await Yr()).includes(t)?ie(i,t):(console.warn(`Unsupported stickering for ${i.id}: ${t}. Setting all pieces to dim.`),ie(i,"full"))}function Yr(){return kl}var pl,Ta,Vr,qr,De,We,Xr,ml,gl,El,Sl,Rl,Hr,wl,Dl,kl,xl,vl,bl,Nl,Ll,Al,Ol,zl,Ml,Ke,Jr=St(()=>{Be();de();Kt();pl={333:{puzzleID:"3x3x3",eventName:"3x3x3 Cube",scramblesImplemented:"random-state"},222:{puzzleID:"2x2x2",eventName:"2x2x2 Cube",scramblesImplemented:"random-state"},444:{puzzleID:"4x4x4",eventName:"4x4x4 Cube",scramblesImplemented:"random-state"},555:{puzzleID:"5x5x5",eventName:"5x5x5 Cube",scramblesImplemented:"random-moves"},666:{puzzleID:"6x6x6",eventName:"6x6x6 Cube",scramblesImplemented:"random-moves"},777:{puzzleID:"7x7x7",eventName:"7x7x7 Cube",scramblesImplemented:"random-moves"},"333bf":{puzzleID:"3x3x3",eventName:"3x3x3 Blindfolded",scramblesImplemented:"random-state"},"333fm":{puzzleID:"3x3x3",eventName:"3x3x3 Fewest Moves",scramblesImplemented:"random-state"},"333oh":{puzzleID:"3x3x3",eventName:"3x3x3 One-Handed",scramblesImplemented:"random-state"},clock:{puzzleID:"clock",eventName:"Clock",scramblesImplemented:"random-state"},minx:{puzzleID:"megaminx",eventName:"Megaminx",scramblesImplemented:"random-moves"},pyram:{puzzleID:"pyraminx",eventName:"Pyraminx",scramblesImplemented:"random-state"},skewb:{puzzleID:"skewb",eventName:"Skewb",scramblesImplemented:"random-state"},sq1:{puzzleID:"square1",eventName:"Square-1",scramblesImplemented:"random-state"},"444bf":{puzzleID:"4x4x4",eventName:"4x4x4 Blindfolded",scramblesImplemented:"random-state"},"555bf":{puzzleID:"5x5x5",eventName:"5x5x5 Blindfolded",scramblesImplemented:"random-moves"},"333mbf":{puzzleID:"3x3x3",eventName:"3x3x3 Multi-Blind",scramblesImplemented:"random-state"}},Ta={...pl,fto:{puzzleID:"fto",eventName:"Face-Turning Octahedron",scramblesImplemented:"random-state"},master_tetraminx:{puzzleID:"master_tetraminx",eventName:"Master Tetraminx",scramblesImplemented:"random-state"},kilominx:{puzzleID:"kilominx",eventName:"Kilominx",scramblesImplemented:"random-state"},redi_cube:{puzzleID:"redi_cube",eventName:"Redi Cube",scramblesImplemented:"random-state"},baby_fto:{puzzleID:"baby_fto",eventName:"Baby FTO",scramblesImplemented:"random-state"},loopover:{puzzleID:"loopover",eventName:"Loopover",scramblesImplemented:null}},Vr={id:"2x2x2",fullName:"2\xD72\xD72 Cube",kpuzzle:H(async()=>{let i=new Rt((await Promise.resolve().then(()=>(Et(),gt))).cube2x2x2JSON);return i.definition.experimentalIsPatternSolved=Gr,i}),svg:async()=>(await Promise.resolve().then(()=>(Et(),gt))).cube2x2x2SVG,llSVG:H(async()=>(await Promise.resolve().then(()=>(Et(),gt))).cube2x2x2LLSVG),pg:H(async()=>Fe("2x2x2")),stickeringMask:i=>ie(Vr,i),stickerings:()=>Re("2x2x2",{use3x3x3Fallbacks:!0}),algTransformData:Pe},qr={...xi,KeyZ:new a("m'"),KeyB:new a("m"),Period:new a("m'")},De=new re({id:"4x4x4",fullName:"4\xD74\xD74 Cube",inventedBy:["Peter Sebest\xE9ny"],inventionYear:1981});De.llSVG=H(async()=>(await Promise.resolve().then(()=>(jr(),Kr))).cube4x4x4LLSVG);De.keyMapping=async()=>qr;De.kpuzzle=H(async()=>{let i=await Ct.prototype.kpuzzle.call(De);i.definition.defaultPattern.CENTERS.pieces=[0,0,0,0,4,4,4,4,8,8,8,8,12,12,12,12,16,16,16,16,20,20,20,20];let{experimentalIsBigCubeSolved:t}=await ki();return i.definition.experimentalIsPatternSolved=t,i});We=new re({id:"5x5x5",fullName:"5\xD75\xD75 Cube",inventedBy:["Udo Krell"],inventionYear:1981});We.keyMapping=async()=>qr;We.kpuzzle=H(async()=>{let i=await Ct.prototype.kpuzzle.call(We),t=[0,0,0,0,4,4,4,4,8,8,8,8,12,12,12,12,16,16,16,16,20,20,20,20];i.definition.defaultPattern.CENTERS.pieces=t,i.definition.defaultPattern.CENTERS2.pieces=t,i.definition.defaultPattern.CENTERS3.orientationMod=new Array(6).fill(1);let{experimentalIsBigCubeSolved:e}=await ki();return i.definition.experimentalIsPatternSolved=e,i});Xr={KeyI:new a("R"),KeyK:new a("R'"),KeyW:new a("B"),KeyO:new a("B'"),KeyS:new a("D"),KeyL:new a("D'"),KeyD:new a("L"),KeyE:new a("L'"),KeyJ:new a("U"),KeyF:new a("U'"),KeyH:new a("F"),KeyG:new a("F'"),KeyN:new a("Rv'"),KeyC:new a("l"),KeyR:new a("l'"),KeyU:new a("r"),KeyM:new a("r'"),KeyX:new a("d"),Comma:new a("d'"),KeyT:new a("Lv'"),KeyY:new a("Rv"),KeyV:new a("Lv"),Semicolon:new a("Uv"),KeyA:new a("Uv'"),KeyP:new a("BR'"),KeyQ:new a("BL"),KeyZ:new a("BL'"),KeyB:new a("T"),Period:new a("BR"),Backquote:new ht},ml=class extends Ct{constructor(){super({pgID:"skewb diamond",id:"baby_fto",fullName:"Baby FTO",inventedBy:["Uwe M\xE8ffert"],setOrientationModTo1ForPiecesOfOrbits:["CENTERS"]})}stickeringMask(i){return Zr(this,i)}svg=H(async()=>(await Promise.resolve().then(()=>(Gt(),Tt))).babyFTOSVG);keyMapping=async()=>Xr},gl=new ml,El={id:"clock",fullName:"Clock",inventedBy:["Christopher C. Wiggs","Christopher J. Taylor"],inventionYear:1988,kpuzzle:H(async()=>new Rt((await Promise.resolve().then(()=>(Et(),gt))).clockJSON)),svg:H(async()=>(await Promise.resolve().then(()=>(Et(),gt))).clockSVG)},Sl=class extends Ct{constructor(){super({pgID:"FTO",id:"fto",fullName:"Face-Turning Octahedron",inventedBy:["Karl Rohrbach","David Pitcher"],inventionYear:1983})}stickeringMask(i){return Zr(this,i)}stickerings=yl;svg=H(async()=>(await Promise.resolve().then(()=>(Gt(),Tt))).ftoSVG);keyMapping=async()=>Xr;algTransformData={"\u2194 Mirror (x)":{replaceMovesByFamily:{L:"R",R:"L",l:"r",r:"l",Lw:"Rw",Rw:"Lw",Lv:"Rv",Rv:"Lv",BL:"BR",BR:"BL",bl:"br",br:"bl",BLw:"BRw",BRw:"BLw",BLv:"BRv",BRv:"BLv"},invertExceptByFamily:new Set(["x"])}}},Rl=new Sl,Hr="d f 0.56",wl={id:"kilominx",fullName:"Kilominx",kpuzzle:H(()=>Ir(Hr,{includeCenterOrbits:!1,includeEdgeOrbits:!1})),pg:()=>Ci(Hr,{includeCenterOrbits:!1,includeEdgeOrbits:!1}),svg:H(async()=>(await Promise.resolve().then(()=>(Gt(),Tt))).kilominxSVG)},Dl={id:"loopover",fullName:"Loopover",inventedBy:["Cary Huang"],inventionYear:2018,kpuzzle:H(async()=>new Rt((await Promise.resolve().then(()=>(Gt(),Tt))).loopoverJSON)),svg:async()=>(await Promise.resolve().then(()=>(Gt(),Tt))).loopoverSVG};kl=new Ue(()=>Re("megaminx"));xl={KeyI:new a("R"),KeyK:new a("R'"),KeyW:new a("B"),KeyO:new a("B'"),KeyS:new a("FR"),KeyL:new a("FR'"),KeyD:new a("L"),KeyE:new a("L'"),KeyJ:new a("U"),KeyF:new a("U'"),KeyH:new a("F"),KeyG:new a("F'"),KeyC:new a("Lw"),KeyR:new a("Lw'"),KeyU:new a("Rw"),KeyM:new a("Rw'"),KeyX:new a("d"),Comma:new a("d'"),KeyT:new a("Rv"),KeyY:new a("Rv"),KeyV:new a("Rv'"),KeyN:new a("Rv'"),Semicolon:new a("y"),KeyA:new a("y'"),KeyP:new a("z"),KeyQ:new a("z'"),KeyZ:new a("2L'"),KeyB:new a("2R"),Period:new a("2R'"),Backquote:new ht},vl=class extends Ct{constructor(){super({id:"megaminx",fullName:"Megaminx",inventionYear:1981})}stickeringMask(i){return Cl(this,i)}stickerings=Yr;llSVG=H(async()=>(await Promise.resolve().then(()=>($r(),Qr))).megaminxLLSVG);keyMapping=async()=>xl},bl=new vl,Nl={id:"melindas2x2x2x2",fullName:"Melinda's 2\xD72\xD72\xD72",inventedBy:["Melinda Green"],kpuzzle:H(async()=>new Rt((await Promise.resolve().then(()=>(Et(),gt))).melindas2x2x2x2OrbitJSON)),svg:H(async()=>(await Promise.resolve().then(()=>(Et(),gt))).melindas2x2x2x2OrbitSVG)},Ll=class extends Ct{constructor(){super({id:"pyraminx",fullName:"Pyraminx",inventedBy:["Uwe Meffert"]})}svg=H(async()=>(await Promise.resolve().then(()=>(Et(),gt))).pyraminxSVG);algTransformData={"\u2194 Mirror (x)":{replaceMovesByFamily:{L:"R",R:"L",l:"r",r:"l",Lw:"Rw",Rw:"Lw",Lv:"Rv",Rv:"Lv"},invertExceptByFamily:new Set([])}}},Al=new Ll,Ol={id:"redi_cube",fullName:"Redi Cube",inventedBy:["Oskar van Deventer"],inventionYear:2009,kpuzzle:H(async()=>new Rt((await Promise.resolve().then(()=>(Gt(),Tt))).rediCubeJSON)),svg:async()=>(await Promise.resolve().then(()=>(Gt(),Tt))).rediCubeSVG},zl={id:"square1",fullName:"Square-1",inventedBy:["Karel Hr\u0161el","Vojtech Kopsk\xFD"],inventionYear:1990,kpuzzle:H(async()=>new Rt((await Promise.resolve().then(()=>(Et(),gt))).sq1HyperOrbitJSON)),svg:H(async()=>(await Promise.resolve().then(()=>(Et(),gt))).sq1HyperOrbitSVG)},Ml={id:"tri_quad",fullName:"TriQuad",inventedBy:["Bram Cohen","Carl Hoff"],inventionYear:2018,kpuzzle:H(async()=>new Rt((await Promise.resolve().then(()=>(Et(),gt))).triQuadJSON)),svg:H(async()=>(await Promise.resolve().then(()=>(Et(),gt))).triQuadSVG)},Ke={"3x3x3":we,"2x2x2":Vr,"4x4x4":De,"5x5x5":We,"6x6x6":new re({id:"6x6x6",fullName:"6\xD76\xD76 Cube"}),"7x7x7":new re({id:"7x7x7",fullName:"7\xD77\xD77 Cube"}),"40x40x40":new re({id:"40x40x40",fullName:"40\xD740\xD740 Cube"}),clock:El,megaminx:bl,pyraminx:Al,skewb:new Ct({id:"skewb",fullName:"Skewb",inventedBy:["Tony Durham"]}),square1:zl,fto:Rl,gigaminx:new Ct({id:"gigaminx",fullName:"Gigaminx",inventedBy:["Tyler Fox"],inventionYear:2006}),master_tetraminx:new Ct({pgID:"master tetraminx",id:"master_tetraminx",fullName:"Master Tetraminx",inventedBy:["Katsuhiko Okamoto"],inventionYear:2002}),kilominx:wl,redi_cube:Ol,melindas2x2x2x2:Nl,loopover:Dl,tri_quad:Ml,baby_fto:gl}});Be();de();function Bn(i){let t=new Array(i);for(let e=0;e<i;e++)t[e]=e;return t}function vi(i,t,e){let r=[];for(;e>0;)r.push(e%i),e=Math.floor(e/i);return new Array(t-r.length).fill(0).concat(r.reverse())}function Pr(i,t){let e=new Array(i);e[i-1]=0;for(let r=i-2;r>=0;r--){e[r]=t%(i-r),t=Math.floor(t/(i-r));for(let s=r+1;s<i;s++)e[s]>=e[r]&&(e[s]=e[s]+1)}return e}function Wn(i,t,e){return i.applyTransformation(Di()[t][e].invert())}var Kn=[29,12,16,13,3,2,1,12];function jn(i,t){let e=new Uint8Array(t),r=0,s=0,o=0,n=[];for(let f of i){for(;s<f;)o=o<<8|e[r++],s+=8;n.push(o>>s-f&(1<<f)-1),s-=f}return n}function Qn(i){return i.poIdxU!==7}function Br(i){let[t,e,r,s,o,n,f,c]=jn(Kn,i);return{epLex:t,eoMask:e,cpLex:r,coMask:s,poIdxU:o,poIdxL:n,moSupport:f,moMask:c}}function Wr(i){let t={EDGES:{pieces:Pr(12,i.epLex),orientation:vi(2,12,i.eoMask)},CORNERS:{pieces:Pr(8,i.cpLex),orientation:vi(3,8,i.coMask)},CENTERS:{pieces:Bn(6),orientation:vi(4,6,i.moMask)}};i.moSupport||(t.CENTERS.orientationMod=new Array(6).fill(1));let e=new vt(se,t);return Qn(i)?Wn(e,i.poIdxU,i.poIdxL):e}Jr();Be();de();Kt();var Wa=Math.PI/180,Ka=180/Math.PI;function je(i,t,e){return Math.max(t,Math.min(e,i))}var rt=class{constructor(t=0,e=0,r=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=r,this._w=s}static slerpFlat(t,e,r,s,o,n,f){let c=r[s+0],h=r[s+1],d=r[s+2],p=r[s+3],y=o[n+0],u=o[n+1],l=o[n+2],m=o[n+3];if(f===0){t[e+0]=c,t[e+1]=h,t[e+2]=d,t[e+3]=p;return}if(f===1){t[e+0]=y,t[e+1]=u,t[e+2]=l,t[e+3]=m;return}if(p!==m||c!==y||h!==u||d!==l){let w=1-f,C=c*y+h*u+d*l+p*m,R=C>=0?1:-1,k=1-C*C;if(k>Number.EPSILON){let O=Math.sqrt(k),j=Math.atan2(O,C*R);w=Math.sin(w*j)/O,f=Math.sin(f*j)/O}let D=f*R;if(c=c*w+y*D,h=h*w+u*D,d=d*w+l*D,p=p*w+m*D,w===1-f){let O=1/Math.sqrt(c*c+h*h+d*d+p*p);c*=O,h*=O,d*=O,p*=O}}t[e]=c,t[e+1]=h,t[e+2]=d,t[e+3]=p}static multiplyQuaternionsFlat(t,e,r,s,o,n){let f=r[s],c=r[s+1],h=r[s+2],d=r[s+3],p=o[n],y=o[n+1],u=o[n+2],l=o[n+3];return t[e]=f*l+d*p+c*u-h*y,t[e+1]=c*l+d*y+h*p-f*u,t[e+2]=h*l+d*u+f*y-c*p,t[e+3]=d*l-f*p-c*y-h*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,r,s){return this._x=t,this._y=e,this._z=r,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let r=t._x,s=t._y,o=t._z,n=t._order,f=Math.cos,c=Math.sin,h=f(r/2),d=f(s/2),p=f(o/2),y=c(r/2),u=c(s/2),l=c(o/2);switch(n){case"XYZ":this._x=y*d*p+h*u*l,this._y=h*u*p-y*d*l,this._z=h*d*l+y*u*p,this._w=h*d*p-y*u*l;break;case"YXZ":this._x=y*d*p+h*u*l,this._y=h*u*p-y*d*l,this._z=h*d*l-y*u*p,this._w=h*d*p+y*u*l;break;case"ZXY":this._x=y*d*p-h*u*l,this._y=h*u*p+y*d*l,this._z=h*d*l+y*u*p,this._w=h*d*p-y*u*l;break;case"ZYX":this._x=y*d*p-h*u*l,this._y=h*u*p+y*d*l,this._z=h*d*l-y*u*p,this._w=h*d*p+y*u*l;break;case"YZX":this._x=y*d*p+h*u*l,this._y=h*u*p+y*d*l,this._z=h*d*l-y*u*p,this._w=h*d*p-y*u*l;break;case"XZY":this._x=y*d*p-h*u*l,this._y=h*u*p-y*d*l,this._z=h*d*l+y*u*p,this._w=h*d*p+y*u*l;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let r=e/2,s=Math.sin(r);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,r=e[0],s=e[4],o=e[8],n=e[1],f=e[5],c=e[9],h=e[2],d=e[6],p=e[10],y=r+f+p;if(y>0){let u=.5/Math.sqrt(y+1);this._w=.25/u,this._x=(d-c)*u,this._y=(o-h)*u,this._z=(n-s)*u}else if(r>f&&r>p){let u=2*Math.sqrt(1+r-f-p);this._w=(d-c)/u,this._x=.25*u,this._y=(s+n)/u,this._z=(o+h)/u}else if(f>p){let u=2*Math.sqrt(1+f-r-p);this._w=(o-h)/u,this._x=(s+n)/u,this._y=.25*u,this._z=(c+d)/u}else{let u=2*Math.sqrt(1+p-r-f);this._w=(n-s)/u,this._x=(o+h)/u,this._y=(c+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let r=t.dot(e)+1;return r<Number.EPSILON?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(je(this.dot(t),-1,1)))}rotateTowards(t,e){let r=this.angleTo(t);if(r===0)return this;let s=Math.min(1,e/r);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let r=t._x,s=t._y,o=t._z,n=t._w,f=e._x,c=e._y,h=e._z,d=e._w;return this._x=r*d+n*f+s*h-o*c,this._y=s*d+n*c+o*f-r*h,this._z=o*d+n*h+r*c-s*f,this._w=n*d-r*f-s*c-o*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let r=this._x,s=this._y,o=this._z,n=this._w,f=n*t._w+r*t._x+s*t._y+o*t._z;if(f<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,f=-f):this.copy(t),f>=1)return this._w=n,this._x=r,this._y=s,this._z=o,this;let c=1-f*f;if(c<=Number.EPSILON){let u=1-e;return this._w=u*n+e*this._w,this._x=u*r+e*this._x,this._y=u*s+e*this._y,this._z=u*o+e*this._z,this.normalize(),this}let h=Math.sqrt(c),d=Math.atan2(h,f),p=Math.sin((1-e)*d)/h,y=Math.sin(e*d)/h;return this._w=n*p+this._w*y,this._x=r*p+this._x*y,this._y=s*p+this._y*y,this._z=o*p+this._z*y,this._onChangeCallback(),this}slerpQuaternions(t,e,r){return this.copy(t).slerp(e,r)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),r=Math.random(),s=Math.sqrt(1-r),o=Math.sqrt(r);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var ne=class i{constructor(t=0,e=0,r=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=r}set(t,e,r){return r===void 0&&(r=this.z),this.x=t,this.y=e,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(es.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(es.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,r=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*r+o[6]*s,this.y=o[1]*e+o[4]*r+o[7]*s,this.z=o[2]*e+o[5]*r+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,r=this.y,s=this.z,o=t.elements,n=1/(o[3]*e+o[7]*r+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*r+o[8]*s+o[12])*n,this.y=(o[1]*e+o[5]*r+o[9]*s+o[13])*n,this.z=(o[2]*e+o[6]*r+o[10]*s+o[14])*n,this}applyQuaternion(t){let e=this.x,r=this.y,s=this.z,o=t.x,n=t.y,f=t.z,c=t.w,h=2*(n*s-f*r),d=2*(f*e-o*s),p=2*(o*r-n*e);return this.x=e+c*h+n*p-f*d,this.y=r+c*d+f*h-o*p,this.z=s+c*p+o*d-n*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,r=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*r+o[8]*s,this.y=o[1]*e+o[5]*r+o[9]*s,this.z=o[2]*e+o[6]*r+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(e,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let r=t.x,s=t.y,o=t.z,n=e.x,f=e.y,c=e.z;return this.x=s*c-o*f,this.y=o*n-r*c,this.z=r*f-s*n,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let r=t.dot(this)/e;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return bi.copy(this).projectOnVector(t),this.sub(bi)}reflect(t){return this.sub(bi.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos(je(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y,s=this.z-t.z;return e*e+r*r+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,r){let s=Math.sin(e)*t;return this.x=s*Math.sin(r),this.y=Math.cos(e)*t,this.z=s*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,r){return this.x=t*Math.sin(e),this.y=r,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=r,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,r=Math.sqrt(1-e*e);return this.x=r*Math.cos(t),this.y=e,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bi=new ne,es=new rt;var _l=!1;function J(...i){_l&&(console.info?console.info(...i):console.log(...i))}function is(i){switch(Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(i.z))){case i.x:return"x";case-i.x:return"-x";case i.y:return"y";case-i.y:return"-y";case i.z:return"z";case-i.z:return"-z";default:throw new Error("Uh-oh.")}}var le=Math.sqrt(.5),rs={"y z":new rt(0,0,0,1),"-z y":new rt(le,0,0,le),"x z":new rt(0,0,-le,le),"-x z":new rt(0,0,le,le)},Il=class{transformAlgLeaf(i){}transformOrientation(i){let{x:t,y:e,z:r,w:s}=i.quaternion,o=new rt(t,e,r,s),n=new ne(0,1,0),f=new ne(0,0,1),c=is(n.applyQuaternion(o)),h=is(f.applyQuaternion(o)),d=rs[`${c} ${h}`]||rs["y z"];console.log(o),console.log(d);let p=o.premultiply(d);console.log(p),i.quaternion=o,console.log(i.quaternion)}},ve=class extends EventTarget{transformers=[];listeners=[];orientationListeners=[];async getPattern(){throw new Error("cannot get pattern")}addAlgLeafListener(i){this.listeners.push(i)}addOrientationListener(i){this.orientationListeners.push(i)}experimentalAddBasicRotationTransformer(){this.transformers.push(new Il)}dispatchAlgLeaf(i){for(let t of this.transformers)t.transformAlgLeaf(i);for(let t of this.listeners)t(i)}dispatchOrientation(i){for(let o of this.transformers)o.transformOrientation(i);let{x:t,y:e,z:r,w:s}=i.quaternion;i.quaternion={x:t,y:e,z:r,w:s};for(let o of this.orientationListeners)o(i)}};function Tl(i,t=!1){let e=t?{acceptAllDevices:!0,optionalServices:[]}:{filters:[],optionalServices:[]};for(let r of i)t||(e.filters=e.filters.concat(r.filters)),e.optionalServices=e.optionalServices.concat(r.optionalServices);return J({requestOptions:e}),e}var Ni=0,ss=2;async function Gl(i,t={}){J("Attempting to pair.");let e;try{let o=t.acceptAllDevices;!o&&Ni>=ss&&(console.info(`The last ${ss} Bluetooth puzzle connection attempts failed. This time, the Bluetooth prompt will show all possible devices.`),o=!0),e=await navigator.bluetooth.requestDevice(Tl(i,o)),Ni=0}catch(o){throw Ni++,o}if(J("Device:",e),typeof e.gatt>"u")return Promise.reject("Device did not have a GATT server.");let r=await e.gatt.connect();J("Server:",r);let s=r.device?.name||"";for(let o of i)for(let n of o.prefixes)if(s?.startsWith(n))return o.connect(r,e);throw Error("Unknown Bluetooth devive.")}var Ut=16,Ds=new Uint8Array(Ut),Ul=new Uint8Array(new Array(Ut).fill(Ut)),Gi="AES-CBC";async function Cs(i){return await crypto.subtle.importKey("raw",i,Gi,!0,["encrypt","decrypt"])}async function ks(i,t,e){return(await globalThis.crypto.subtle.encrypt({name:Gi,iv:e},i,t)).slice(0,Ut)}async function Fl(i,t){return(await ks(i,t,Ds)).slice(0,Ut)}async function zi(i,t){let e=await ks(i,Ul,t),r=new Uint8Array(2*Ut);return r.set(new Uint8Array(t),0),r.set(new Uint8Array(e),Ut),(await globalThis.crypto.subtle.decrypt({name:Gi,iv:Ds},i,r)).slice(0,Ut)}var Pl="UF UR UB UL DF DR DB DL FR FL BR BL".split(" "),Bl="UFR URB UBL ULF DRF DFL DLB DBR".split(" ");function xs(i,t){return i.slice(t)+i.slice(0,t)}var He={};Pl.forEach((i,t)=>{for(let e=0;e<2;e++)He[xs(i,e)]={piece:t,orientation:e}});Bl.forEach((i,t)=>{for(let e=0;e<3;e++)He[xs(i,e)]={piece:t,orientation:e}});function vs(i,t,e,r){let s={CORNERS:{pieces:[],orientation:[]},EDGES:{pieces:[],orientation:[]},CENTERS:{pieces:[0,1,2,3,4,5],orientation:[0,0,0,0,0,0],orientationMod:[1,1,1,1,1,1]}};for(let o of r){let n=He[o.map(f=>t[i[f]]).join("")];s.CORNERS.pieces.push(n.piece),s.CORNERS.orientation.push(n.orientation)}for(let o of e){let n=He[o.map(f=>t[i[f]]).join("")];s.EDGES.pieces.push(n.piece),s.EDGES.orientation.push(n.orientation)}return s}var Wl=150,Qe=6,Kl={0:new a("U"),2:new a("U",-1),3:new a("R"),5:new a("R",-1),6:new a("F"),8:new a("F",-1),9:new a("D"),11:new a("D",-1),12:new a("L"),14:new a("L",-1),15:new a("B"),17:new a("B",-1)},Li=null;function jl(i){return i[13]<18&&i[14]<18&&i[15]<18&&i[16]<18&&i[17]<18&&i[18]<18}var Ql=new Uint8Array([198,202,21,223,79,110,19,182,119,13,230,89,58,175,186,162]),$l=new Uint8Array([67,226,91,214,125,220,120,216,7,96,163,218,130,60,1,241]);async function bs(i,t){if(t===null)return i;let e=new Uint8Array(i);if(e.set(new Uint8Array(await zi(t,e.slice(3))),3),e.set(new Uint8Array(await zi(t,e.slice(0,16))),0),jl(e))return e;throw new Error("Invalid Gan cube pattern")}var os=class Ns{static async read(t,e){let r=await bs(new Uint8Array((await t.readValue()).buffer),e),s=Date.now();return new Ns(new DataView(r.buffer),s)}dataView;timeStamp;arr;arrLen=19;constructor(t,e){if(this.dataView=t,this.timeStamp=e,this.arr=new Uint8Array(t.buffer),this.arr.length!==this.arrLen)throw new Error("Unexpected array length")}rotQuat(){let t=this.dataView.getInt16(0,!0)/16384,e=this.dataView.getInt16(2,!0)/16384,r=this.dataView.getInt16(4,!0)/16384;[t,e,r]=[-e,r,-t];let s=1-(t*t+e*e+r*r),o=s>0?Math.sqrt(s):0,n=new rt(t,e,r,o);return Li||(Li=n.clone().invert()),n.clone().multiply(Li.clone())}moveCounter(){return this.arr[12]}numMovesSince(t){return this.moveCounter()-t&255}latestMoves(t){if(t<0||t>Qe)throw new Error(`Must ask for 0 to 6 latest moves. (Asked for ${t})`);return Array.from(this.arr.slice(19-t,19)).map(e=>Kl[e])}debugInfo(){return{arr:this.arr}}},Nt={ganCubeService:"0000fff0-0000-1000-8000-00805f9b34fb",physicalStateCharacteristic:"0000fff5-0000-1000-8000-00805f9b34fb",actualAngleAndBatteryCharacteristic:"0000fff7-0000-1000-8000-00805f9b34fb",faceletStatus1Characteristic:"0000fff2-0000-1000-8000-00805f9b34fb",faceletStatus2Characteristic:"0000fff3-0000-1000-8000-00805f9b34fb",infoService:"0000180a-0000-1000-8000-00805f9b34fb",systemIDCharacteristic:"00002a23-0000-1000-8000-00805f9b34fb",versionCharacteristic:"00002a28-0000-1000-8000-00805f9b34fb"},Hl={reset:new Uint8Array([0,0,36,0,73,146,36,73,109,146,219,182,73,146,182,36,109,219])};function Vl(i){return Array.prototype.map.call(new Uint8Array(i),t=>`00${t.toString(16)}`.slice(-2)).join(" ")}var ql=[[0,21,15],[5,13,47],[7,45,39],[2,37,23],[29,10,16],[31,18,32],[26,34,40],[24,42,8]],Zl=[[1,22],[3,14],[6,46],[4,38],[30,17],[27,9],[25,41],[28,33],[19,12],[20,35],[44,11],[43,36]],Xl="URFDLB";async function Yl(i){let t=await i.getPrimaryService(Nt.infoService),e=await t.getCharacteristic(Nt.versionCharacteristic),r=new Uint8Array((await e.readValue()).buffer),s=((r[0]<<8)+r[1]<<8)+r[2];if(s<65544)return null;let o=s<65792?Ql:$l,n=await t.getCharacteristic(Nt.systemIDCharacteristic),f=new Uint8Array((await n.readValue()).buffer).reverse(),c=new Uint8Array(o);for(let h=0;h<f.length;h++)c[h]=(c[h]+f[h])%256;return Cs(c)}var ns=class Ls extends ve{static async connect(t){let e=await t.getPrimaryService(Nt.ganCubeService);J("Service:",e);let r=await e.getCharacteristic(Nt.physicalStateCharacteristic);J("Characteristic:",r);let s=await Yl(t),o=(await os.read(r,s)).moveCounter();return J("Initial Move Counter:",o),new Ls(await Ke["3x3x3"].kpuzzle(),e,t,r,o,s)}INTERVAL_MS=Wl;intervalHandle=null;pattern;cachedFaceletStatus1Characteristic;cachedFaceletStatus2Characteristic;cachedActualAngleAndBatteryCharacteristic;kpuzzle;service;server;physicalStateCharacteristic;lastMoveCounter;aesKey;constructor(t,e,r,s,o,n){super(),this.kpuzzle=t,this.service=e,this.server=r,this.physicalStateCharacteristic=s,this.lastMoveCounter=o,this.aesKey=n,this.pattern=t.defaultPattern(),this.startTrackingMoves()}name(){return this.server.device.name}disconnect(){this.server.disconnect()}startTrackingMoves(){this.intervalHandle=window.setInterval(this.intervalHandler.bind(this),this.INTERVAL_MS)}stopTrackingMoves(){if(!this.intervalHandle)throw new Error("Not tracking moves!");clearInterval(this.intervalHandle),this.intervalHandle=null}async intervalHandler(){let t=await os.read(this.physicalStateCharacteristic,this.aesKey),e=t.numMovesSince(this.lastMoveCounter);e>Qe&&(J(`Too many moves! Dropping ${e-Qe} moves`),e=Qe);for(let r of t.latestMoves(e))this.pattern=this.pattern.applyMove(r),this.dispatchAlgLeaf({latestAlgLeaf:r,timeStamp:t.timeStamp,debug:t.debugInfo(),pattern:this.pattern});this.dispatchOrientation({timeStamp:t.timeStamp,quaternion:t.rotQuat()}),this.lastMoveCounter=t.moveCounter()}async getBattery(){return new Uint8Array(await this.readActualAngleAndBatteryCharacteristic())[7]}async getPattern(){let t=await bs(new Uint8Array(await this.readFaceletStatus1Characteristic()),this.aesKey),e=[];for(let r=0;r<18;r+=3){let s=((t[r^1]<<8)+t[r+1^1]<<8)+t[r+2^1];for(let o=0;o<8;o++)e.push(s&7),s>>=3}return new vt(this.kpuzzle,vs(e,Xl,Zl,ql))}async faceletStatus1Characteristic(){return this.cachedFaceletStatus1Characteristic=this.cachedFaceletStatus1Characteristic||this.service.getCharacteristic(Nt.faceletStatus1Characteristic),this.cachedFaceletStatus1Characteristic}async faceletStatus2Characteristic(){return this.cachedFaceletStatus2Characteristic=this.cachedFaceletStatus2Characteristic||this.service.getCharacteristic(Nt.faceletStatus2Characteristic),this.cachedFaceletStatus2Characteristic}async actualAngleAndBatteryCharacteristic(){return this.cachedActualAngleAndBatteryCharacteristic=this.cachedActualAngleAndBatteryCharacteristic||this.service.getCharacteristic(Nt.actualAngleAndBatteryCharacteristic),this.cachedActualAngleAndBatteryCharacteristic}async reset(){await(await this.faceletStatus1Characteristic()).writeValue(Hl.reset)}async readFaceletStatus1Characteristic(){return(await(await this.faceletStatus1Characteristic()).readValue()).buffer}async readFaceletStatus2Characteristic(){let t=await this.faceletStatus2Characteristic();return Vl((await t.readValue()).buffer)}async readActualAngleAndBatteryCharacteristic(){return(await(await this.actualAngleAndBatteryCharacteristic()).readValue()).buffer}},Jl={connect:ns.connect.bind(ns),prefixes:["GAN"],filters:[{namePrefix:"GAN"}],optionalServices:[Nt.ganCubeService,Nt.infoService]},Ve=20,Mi={cubeService:"0000aadb-0000-1000-8000-00805f9b34fb",cubeCharacteristic:"0000aadc-0000-1000-8000-00805f9b34fb"};function t0(i,t){switch(t){case 3:{t=-1;break}case 9:{J("Encountered 9",i,t),t=-2;break}}let e=["?","B","D","L","U","R","F"][i];return new a(e,t)}function e0(i){let t="";return t+=i.slice(0,8).join("."),t+=`
`,t+=i.slice(8,16).join("."),t+=`
`,t+=i.slice(16,28).join("."),t+=`
`,t+=i.slice(28,32).join("."),t+=`
`,t+=i.slice(32,40).join("."),t}var i0={pieces:[0,1,2,3,4,5],orientation:[0,0,0,0,0,0],orientationMod:[1,1,1,1,1,1]},r0=[4,8,0,9,5,1,3,7,6,10,2,11],s0=[2,5,10,6,0,4,8,7,1,3,9,11],o0=[1,0,1,0,1,0,1,0,0,0,0,0],n0=[1,0,1,0,1,0,1,0,0,0,0,0],l0=[4,0,3,5,7,1,2,6],a0=[1,5,6,2,0,3,7,4],f0=[1,2,1,2,2,1,2,1],c0=[2,1,2,1,1,2,1,2],h0=[-1,1,-1,1,1,-1,1,-1];function xe(i,t){return t%2===1?i[t/2|0]%16:0|i[t/2|0]/16}function u0(i){return i[18]===167}var ls=[176,81,104,224,86,137,237,119,38,26,193,161,210,126,150,81,93,13,236,249,89,235,88,24,113,81,214,131,130,199,2,169,39,165,171,41];function d0(i){let t=xe(i,38),e=xe(i,39),r=new Uint8Array(Ve);for(let s=0;s<Ve;s++)r[s]=i[s]+ls[t+s]+ls[e+s];return r}async function as(i){return u0(i)?d0(i):i}var fs=class As extends ve{static async connect(t){let e=await t.getPrimaryService(Mi.cubeService);J("Service:",e);let r=await e.getCharacteristic(Mi.cubeCharacteristic);J("Characteristic:",r);let s=await as(new Uint8Array((await r.readValue()).buffer));J("Original value:",s);let o=new As(t,r,s);return await r.startNotifications(),r.addEventListener("characteristicvaluechanged",o.onCubeCharacteristicChanged.bind(o)),o}server;cubeCharacteristic;originalValue;constructor(t,e,r){super(),this.server=t,this.cubeCharacteristic=e,this.originalValue=r}name(){return this.server.device.name}disconnect(){this.server.disconnect()}async getPattern(){return this.toReid333(new Uint8Array((await this.cubeCharacteristic.readValue()).buffer))}getBit(t,e){let r=e/8|0,s=7-e%8;return t[r]>>s&1}toReid333(t){let e={EDGES:{pieces:new Array(12),orientation:new Array(12)},CORNERS:{pieces:new Array(8),orientation:new Array(8)},CENTERS:i0};for(let r=0;r<12;r++){let s=s0[r];e.EDGES.pieces[r]=r0[xe(t,s+16)-1],e.EDGES.orientation[r]=this.getBit(t,s+112)^o0[e.EDGES.pieces[r]]^n0[r]}for(let r=0;r<8;r++){let s=a0[r];e.CORNERS.pieces[r]=l0[xe(t,s)-1],e.CORNERS.orientation[r]=(xe(t,s+8)*h0[s]+f0[e.CORNERS.pieces[r]]+c0[r])%3}return new vt(se,e)}async onCubeCharacteristicChanged(t){let e=await as(new Uint8Array(t.target.value.buffer));if(J(e),J(e),this.isRepeatedInitialValue(e)){J("Skipping repeated initial value.");return}let r=[];for(let o=0;o<Ve;o++)r.push(Math.floor(e[o]/16)),r.push(e[o]%16);J(r);let s=e0(r);J(s),this.dispatchAlgLeaf({latestAlgLeaf:t0(r[32],r[33]),timeStamp:t.timeStamp,debug:{stateStr:s},pattern:this.toReid333(e)})}isRepeatedInitialValue(t){if(typeof this.originalValue>"u")throw new Error("GiiKERCube has uninitialized original value.");if(this.originalValue===null)return!1;let e=this.originalValue;this.originalValue=null,J("Comparing against original value.");for(let r=0;r<Ve-2;r++)if(e[r]!==t[r])return J("Different at index ",r),!1;return!0}},p0={connect:fs.connect.bind(fs),prefixes:["Gi","","Mi","Hi-"],filters:[{namePrefix:"Gi"},{namePrefix:"Mi"},{namePrefix:"Hi-"},{services:["0000aadb-0000-1000-8000-00805f9b34fb"]},{services:["0000aaaa-0000-1000-8000-00805f9b34fb"]},{services:["0000fe95-0000-1000-8000-00805f9b34fb"]}],optionalServices:[Mi.cubeService]},_i={goCubeService:"6e400001-b5a3-f393-e0a9-e50e24dcca9e",goCubeStateCharacteristic:"6e400003-b5a3-f393-e0a9-e50e24dcca9e"};function cs(i){return Array.prototype.map.call(new Uint8Array(i),t=>`00${t.toString(16)}`.slice(-2)).join(" ")}function y0(i){let t=new Uint8Array(i),e="";for(let r of t)e+=String.fromCharCode(r);return e}var hs=[new a("B",1),new a("B",-1),new a("F",1),new a("F",-1),new a("U",1),new a("U",-1),new a("D",1),new a("D",-1),new a("R",1),new a("R",-1),new a("L",1),new a("L",-1)],us=class Os extends ve{static async connect(t){let e=await t.getPrimaryService(_i.goCubeService);J({service:e});let r=await e.getCharacteristic(_i.goCubeStateCharacteristic);J({goCubeStateCharacteristic:r});let s=new Os(t,r);return await r.startNotifications(),r.addEventListener("characteristicvaluechanged",s.onCubeCharacteristicChanged.bind(s)),s}recorded=[];homeQuatInverse=null;lastRawQuat=new rt(0,0,0,1);currentQuat=new rt(0,0,0,1);lastTarget=new rt(0,0,0,1);alg=new x;server;goCubeStateCharacteristic;constructor(t,e){super(),this.server=t,this.goCubeStateCharacteristic=e}disconnect(){this.server.disconnect()}reset(){this.resetAlg(),this.resetOrientation()}resetAlg(t){this.alg=t||new x}resetOrientation(){this.homeQuatInverse=this.lastRawQuat.clone().invert(),this.currentQuat=new rt(0,0,0,1),this.lastTarget=new rt(0,0,0,1)}name(){return this.server.device.name}onCubeCharacteristicChanged(t){let e=t.target.value;if(this.recorded.push([t.timeStamp,cs(e.buffer)]),e.byteLength<16)for(let r=3;r<e.byteLength-4;r+=2){let s=hs[e.getUint8(r)];this.alg=ri(this.alg,s),this.dispatchAlgLeaf({latestAlgLeaf:hs[e.getUint8(r)],timeStamp:t.timeStamp,debug:{stateStr:cs(e.buffer)}})}else{let r=y0(e.buffer.slice(3,e.byteLength-3)).split("#").map(n=>parseInt(n,10)/16384),s=new rt(r[0],r[1],r[2],r[3]);this.lastRawQuat=s.clone(),this.homeQuatInverse||(this.homeQuatInverse=s.clone().invert());let o=s.clone().multiply(this.homeQuatInverse.clone());o.y=-o.y,this.lastTarget.slerp(o,.5),this.currentQuat.rotateTowards(this.lastTarget,m0),this.dispatchOrientation({quaternion:this.currentQuat,timeStamp:t.timeStamp})}}},m0=.5,g0={connect:us.connect.bind(us),prefixes:["GoCube","Rubik"],filters:[{namePrefix:"GoCube"},{namePrefix:"Rubik"}],optionalServices:[_i.goCubeService]};function Ce(i,t){let e=0;for(let r=0;r<t;r++){let s=t-1-2*r,o=i&1<<r;e+=s<0?o>>-s:o<<s}return e}var Ii={heykubeService:"b46a791a-8273-4fc1-9e67-94d3dc2aac1c",stateCharacteristic:"a2f41a4e-0e31-4bbc-9389-4253475481fb",batteryCharacteristic:"fd51b3ba-99c7-49c6-9f85-5644ff56a378"},ds=class zs extends ve{static async connect(t,e){let r=await t.getPrimaryService(Ii.heykubeService);J("Service:",r);let s=await r.getCharacteristic(Ii.stateCharacteristic);return J("Characteristic:",s),new zs(await Ke["3x3x3"].kpuzzle(),r,e,t,s)}server;stateCharacteristic;constructor(t,e,r,s,o){super(),this.server=s,this.stateCharacteristic=o,r.addEventListener("gattserverdisconnected",this.onDisconnect.bind(this)),this.stateCharacteristic.startNotifications(),this.startTrackingMoves()}name(){return this.server.device.name}disconnect(){this.server.disconnect()}onDisconnect(){this.dispatchEvent(new CustomEvent("disconnect"))}startTrackingMoves(){this.stateCharacteristic.addEventListener("characteristicvaluechanged",t=>this.onStateCharacteristic(t))}onStateCharacteristic(t){let e=this.decodeState(t.target.value);this.dispatchAlgLeaf({latestAlgLeaf:e.latestMove,timeStamp:t.timeStamp,pattern:e.pattern})}decodeState(t){let e=[new a("U"),new a("U'"),new a("B"),new a("B'"),new a("F"),new a("F'"),null,null,new a("L"),new a("L'"),new a("D"),new a("D'"),new a("R"),new a("R'")],r=new Uint8Array(t.byteLength);for(let n=0;n<t.byteLength;n++)r[n]=Ce(t.getUint8(n),8);let s=Br(r.slice(0,11)),o={epLex:Ce(s.epLex,29),eoMask:Ce(s.eoMask,12),cpLex:Ce(s.cpLex,16),coMask:Ce(s.coMask,13),poIdxL:0,poIdxU:7,moSupport:1,moMask:0};return{pattern:Wr(o),latestMove:e[r[20]&15]}}async getPattern(){let t=await this.stateCharacteristic.readValue();return this.decodeState(t).pattern}},E0={connect:ds.connect.bind(ds),prefixes:["HEYKUBE"],filters:[{namePrefix:"HEYKUBE"}],optionalServices:[Ii.heykubeService]},ke={qiyiMainService:65520,qiyiMainCharacteristic:65526},ps={1:new a("L",-1),2:new a("L"),3:new a("R",-1),4:new a("R"),5:new a("D",-1),6:new a("D"),7:new a("U",-1),8:new a("U"),9:new a("F",-1),10:new a("F"),11:new a("B",-1),12:new a("B")},S0="LRDUFB",R0=[[8,20,9],[2,11,45],[0,47,36],[6,38,18],[29,15,26],[27,24,44],[33,42,53],[35,51,17]],w0=[[7,19],[5,10],[1,46],[3,37],[28,25],[32,16],[34,52],[30,43],[23,12],[21,41],[48,14],[50,39]];function D0(i){let t=new Uint16Array([0,49345,49537,320,49921,960,640,49729,50689,1728,1920,51009,1280,50625,50305,1088,52225,3264,3456,52545,3840,53185,52865,3648,2560,51905,52097,2880,51457,2496,2176,51265,55297,6336,6528,55617,6912,56257,55937,6720,7680,57025,57217,8e3,56577,7616,7296,56385,5120,54465,54657,5440,55041,6080,5760,54849,53761,4800,4992,54081,4352,53697,53377,4160,61441,12480,12672,61761,13056,62401,62081,12864,13824,63169,63361,14144,62721,13760,13440,62529,15360,64705,64897,15680,65281,16320,16e3,65089,64001,15040,15232,64321,14592,63937,63617,14400,10240,59585,59777,10560,60161,11200,10880,59969,60929,11968,12160,61249,11520,60865,60545,11328,58369,9408,9600,58689,9984,59329,59009,9792,8704,58049,58241,9024,57601,8640,8320,57409,40961,24768,24960,41281,25344,41921,41601,25152,26112,42689,42881,26432,42241,26048,25728,42049,27648,44225,44417,27968,44801,28608,28288,44609,43521,27328,27520,43841,26880,43457,43137,26688,30720,47297,47489,31040,47873,31680,31360,47681,48641,32448,32640,48961,32e3,48577,48257,31808,46081,29888,30080,46401,30464,47041,46721,30272,29184,45761,45953,29504,45313,29120,28800,45121,20480,37057,37249,20800,37633,21440,21120,37441,38401,22208,22400,38721,21760,38337,38017,21568,39937,23744,23936,40257,24320,40897,40577,24128,23040,39617,39809,23360,39169,22976,22656,38977,34817,18624,18816,35137,19200,35777,35457,19008,19968,36545,36737,20288,36097,19904,19584,35905,17408,33985,34177,17728,34561,18368,18048,34369,33281,17088,17280,33601,16640,33217,32897,16448]),e=65535;for(let r of i){let s=(r^e)&255;e>>=8,e^=t[s]}return e}async function ys(i,t){let e=structuredClone(i),r=D0(e);e.push(r&255),e.push(r>>8);let s=Math.ceil(e.length/16)*16,o=new Uint8Array([...e,...Array(s-e.length).fill(0)]),n=new Uint8Array(s);for(let f=0;f<o.length/16;f++){let c=new Uint8Array(await Fl(t,o.slice(f*16,(f+1)*16)));n.set(c,f*16)}return n}async function C0(i,t){let e=new Uint8Array(i.length);for(let r=0;r<i.length/16;r++){let s=new Uint8Array(await zi(t,i.slice(r*16,(r+1)*16)));e.set(s,r*16)}return e}function k0(i){if(i.name!==void 0)return[204,163,0,0,parseInt(i.name.slice(10,12),16),parseInt(i.name.slice(12,14),16)]}var x0=12,v0=1.6,b0=2,N0=3,ms=class Ms extends ve{latestTimestamp;allTimeStamps;allTimeStampsQueue;stickers=[3,3,3,3,3,3,3,3,3,1,1,1,1,1,1,1,1,1,4,4,4,4,4,4,4,4,4,2,2,2,2,2,2,2,2,2,0,0,0,0,0,0,0,0,0,5,5,5,5,5,5,5,5,5];batteryLevel=100;static async connect(t){let e=await Cs(new Uint8Array([87,177,249,171,205,90,232,167,156,185,140,231,87,140,81,8]));return new Ms(await Ke["3x3x3"].kpuzzle(),e,t)}kpuzzle;aesKey;server;constructor(t,e,r){super(),this.kpuzzle=t,this.aesKey=e,this.server=r,this.allTimeStamps=new Set,this.allTimeStampsQueue=[],(async()=>(await this.startNotifications(),this.sendAppHello()))()}async sendAppHello(){let e=await(await this.server.getPrimaryService(ke.qiyiMainService)).getCharacteristic(ke.qiyiMainCharacteristic);for(let r=0;r<8;r++){let s=k0(this.server.device);s[3]=r;let n=[254,21,0,0,0,0,0,0,0,0,0,0,0,...s.reverse()],f=await ys(n,this.aesKey);await e.writeValue(f)}}async startNotifications(){let e=await(await this.server.getPrimaryService(ke.qiyiMainService)).getCharacteristic(ke.qiyiMainCharacteristic);e.addEventListener("characteristicvaluechanged",this.cubeMessageHandler.bind(this)),await e.startNotifications()}async cubeMessageHandler(t){let e=t.target,r=await C0(new Uint8Array(e.value.buffer),this.aesKey),s=r[2],o=!1;switch(s){case b0:{let n=r.slice(7,34);this.updateState(n),this.batteryLevel=r[35],o=!0;break}case N0:{let n=r.slice(7,34);this.updateState(n);let f=ps[r[34]],c=new DataView(r.slice(3,7).buffer).getInt32(0),h=[[f,c]],d=new DataView(r.slice(36,91).buffer);for(let p=d.byteLength-1;p>0&&d.getUint8(p)!==255;p-=5){let y=ps[d.getUint8(p)],u=d.getUint32(p-4);this.latestTimestamp===void 0||u<=this.latestTimestamp||h.push([y,u])}h.sort((p,y)=>p[1]-y[1]);for(let p of h){let y=p[0],u=Math.round(p[1]/v0);this.allTimeStamps.has(u)||(this.dispatchAlgLeaf({latestAlgLeaf:y,timeStamp:u}),this.allTimeStamps.add(u),this.allTimeStampsQueue.push(u),this.allTimeStampsQueue.length>x0&&this.allTimeStamps.delete(this.allTimeStampsQueue.shift()))}this.latestTimestamp=c,o=r[91]===1;break}default:console.error(`Opcode not implemented: ${s}`);break}o&&await e.writeValue(await ys([254,9,...r.slice(2,7)],this.aesKey))}updateState(t){this.stickers=Array.from(t).flatMap(e=>[e&15,e>>4])}name(){return this.server.device.name}disconnect(){this.server.disconnect()}async getPattern(){return new vt(this.kpuzzle,vs(this.stickers,S0,w0,R0))}getBattery(){return this.batteryLevel}},L0={connect:ms.connect.bind(ms),prefixes:["QY-QYSC"],filters:[{namePrefix:"QY-QYSC"}],optionalServices:[ke.qiyiMainService]},A0=[Jl,g0,E0,L0,p0];async function O0(i){return Gl(A0,i)}function z0(i){return Array.prototype.map.call(new Uint8Array(i),t=>`00${t.toString(16)}`.slice(-2)).join(" ")}var Ai=36,M0=150,_0=250,_s=new x("F B R2 L2 B' F'"),I0=_s.invert(),Is=new x("U D R2 L2 D' U'"),T0=Is.invert(),$e={ganRobotService:"0000fff0-0000-1000-8000-00805f9b34fb",statusCharacteristic:"0000fff2-0000-1000-8000-00805f9b34fb",moveCharacteristic:"0000fff3-0000-1000-8000-00805f9b34fb"},gs={R:0,R2:1,"R2'":1,"R'":2,F:3,F2:4,"F2'":4,"F'":5,D:6,D2:7,"D2'":7,"D'":8,L:9,L2:10,"L2'":10,"L'":11,B:12,B2:13,"B2'":13,"B'":14},Es={R:0,R2:1,"R2'":1,"R'":2,U:3,U2:4,"U2'":4,"U'":5,F:6,F2:7,"F2'":7,"F'":8,L:9,L2:10,"L2'":10,"L'":11,D:12,D2:13,"D2'":13,"D'":14};function G0(i){return i%3===1}function U0(i){return G0(i)?_0:M0}function Ss(i){throw console.error("invalid alg node",i,i.toString()),new Error("invalid alg node!")}function Oi(i){return new Promise(t=>setTimeout(t,i))}var Rs=class Ts extends EventTarget{experimentalDebugOnSend=null;experimentalDebugLog=()=>{};experimentalOptions={xAngle:!1,singleMoveFixHack:!1,bufferQueue:0,postSleep:0};server;statusCharacteristic;moveCharacteristic;constructor(t,e,r,s,o){super(),this.server=e,this.statusCharacteristic=s,this.moveCharacteristic=o,r.addEventListener("gattserverdisconnected",this.onDisconnect.bind(this))}static async connect(t,e){let r=await t.getPrimaryService($e.ganRobotService),s=await r.getCharacteristic($e.statusCharacteristic),o=await r.getCharacteristic($e.moveCharacteristic);return new Ts(r,t,e,s,o)}name(){return this.server.device.name}disconnect(){this.server.disconnect()}onDisconnect(){this.dispatchEvent(new CustomEvent("disconnect"))}algNodeToNibble(t){let e=t.as(a);e||Ss(t);let r=(this.experimentalOptions.xAngle?Es:gs)[e.toString()]??null;return r===null&&Ss(e),r}async writeNibbles(t){if(t.length>Ai)throw new Error(`Can only write ${Ai} nibbles at a time!`);let e=new Uint8Array(18),r;for(r=0;r<t.length;r++){let o=Math.floor(r/2);e[o]+=t[r],r%2===0&&(e[o]*=16)}t.length%2===1&&(e[Math.ceil(t.length/2)-1]+=15);for(let o=Math.ceil(t.length/2);o<18;o++)e[o]=255;let s=0;for(let o of t)s+=U0(o);for(this.experimentalDebugLog("WRITING:",z0(e)),await this.moveCharacteristic.writeValue(e),await Oi(s*.75);(await this.getStatus()).movesRemaining>0;);await Oi(this.experimentalOptions.postSleep)}async getStatus(){let t=new Uint8Array((await this.statusCharacteristic.readValue()).buffer);return this.experimentalDebugLog("moves remaining:",t[0]),{movesRemaining:t[0]}}locked=!1;processQueue(){}moveQueue=new x;async queueMoves(t){if(this.moveQueue=this.moveQueue.concat(t).experimentalSimplify({puzzleSpecificSimplifyOptions:we.puzzleSpecificSimplifyOptions}),!this.locked)try{for(this.locked=!0,this.moveQueue.experimentalNumChildAlgNodes()===1&&await Oi(this.experimentalOptions.bufferQueue);this.moveQueue.experimentalNumChildAlgNodes()>0;){let e=Array.from(this.moveQueue.childAlgNodes());if(this.experimentalOptions.singleMoveFixHack&&e.length===1){let f=e[0].as(a);f&&(f.amount===2?e=[f.modified({amount:1}),f.modified({amount:1})]:e=[f.modified({amount:-f.amount}),f.modified({amount:2})])}let r=e.splice(0,Ai),s=r.map(this.algNodeToNibble.bind(this)),o=new x(r);this.experimentalDebugLog("SENDING",o.toString()),this.experimentalDebugOnSend&&this.experimentalDebugOnSend(o);let n=this.writeNibbles(s);this.moveQueue=new x(e),await n}}finally{this.locked=!1}}async applyMoves(t){for(let e of t)e.toString()in(this.experimentalOptions.xAngle?Es:gs)?await this.queueMoves(new x([e])):e.family===(this.experimentalOptions.xAngle?"B":"U")&&await Promise.all([this.queueMoves(this.experimentalOptions.xAngle?Is:_s),this.queueMoves(new x([e.modified({family:this.experimentalOptions.xAngle?"F":"D"})]).concat(this.experimentalOptions.xAngle?T0:I0))])}},r1={connect:Rs.connect.bind(Rs),prefixes:["GAN"],filters:[{namePrefix:"GAN"}],optionalServices:[$e.ganRobotService]};var Ti={ganTimerService:"0000fff0-0000-1000-8000-00805f9b34fb",timeCharacteristic:"0000fff2-0000-1000-8000-00805f9b34fb"},ws=class Gs extends EventTarget{polling=!1;previousDetail=null;server;timeCharacteristic;constructor(t,e,r,s){super(),this.server=e,this.timeCharacteristic=s,this.startPolling(),console.log(e),r.addEventListener("gattserverdisconnected",this.onDisconnect.bind(this))}static async connect(t,e){let r=await t.getPrimaryService(Ti.ganTimerService);console.log("Service:",r);let s=await r.getCharacteristic(Ti.timeCharacteristic);return console.log("Characteristic:",s),new Gs(r,t,e,s)}disconnect(){this.server.disconnect()}async poll(){if(!this.polling)return;let t=await this.getTimeCharacteristic(),e={currentTime:this.decodeTimeMs(t.slice(0,4)),latestTimes:[this.decodeTimeMs(t.slice(4,8)),this.decodeTimeMs(t.slice(8,12)),this.decodeTimeMs(t.slice(12,16))]};e.currentTime===0&&this.previousDetail&&this.previousDetail.currentTime!==0&&this.dispatchEvent(new CustomEvent("reset")),e.currentTime!==0&&this.previousDetail&&(this.previousDetail.currentTime===0&&this.dispatchEvent(new CustomEvent("start")),e.currentTime!==this.previousDetail.currentTime&&(this.dispatchEvent(new CustomEvent("update",{detail:e})),e.currentTime===e.latestTimes[0]&&e.latestTimes[1]===this.previousDetail.latestTimes[0]&&e.latestTimes[2]===this.previousDetail.latestTimes[1]&&this.dispatchEvent(new CustomEvent("stop",{detail:e})))),this.previousDetail=e,this.poll()}onDisconnect(){this.dispatchEvent(new CustomEvent("disconnect"))}async getTimeCharacteristic(){return new Uint8Array((await this.timeCharacteristic.readValue()).buffer)}async getTime(){let t=await this.getTimeCharacteristic();return this.decodeTimeMs(t.slice(0,4))}decodeTimeMs(t){return(t[0]*60+t[1])*1e3+t[2]+t[3]*256}startPolling(){this.polling=!0,this.poll()}stopPolling(){this.polling=!1}},s1={connect:ws.connect.bind(ws),prefixes:["GAN"],filters:[{namePrefix:"GAN"}],optionalServices:[Ti.ganTimerService]};export{O0 as connectSmartPuzzle};
