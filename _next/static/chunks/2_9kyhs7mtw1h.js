(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,97261,a=>{var b=a.i(91714),c=a.i(40577),d=a.i(4551),e=a.i(51529),f=a.i(55323),g=a.i(31786),h=a.i(29780),i=a.i(5885),j=a.i(66159);a.s(["default",0,function(){let a=(0,c.useRouter)(),[k,l]=(0,d.useState)(""),[m,n]=(0,d.useState)(!1),[o,p]=(0,d.useState)(null);return(0,b.jsxs)("div",{children:[(0,b.jsx)(e.K,{sheet:"Sheet B2 · New script",title:"New script",sub:"It starts from a template you can change."}),(0,b.jsx)("div",{className:"max-w-[560px] px-8 pb-8",children:(0,b.jsx)(f.v,{index:"01",title:"Name",children:(0,b.jsxs)("form",{onSubmit:async function(b){b.preventDefault(),n(!0),p(null);try{let b=k.trim()||"Untitled strategy",c=i.b.replace('strategy "Untitled strategy"',`strategy ${JSON.stringify(b)}`),{script:d}=await g.b.create(b,c);(0,j.N)("scripts"),a.replace(`/app/scripts/${d.id}`)}catch(a){p(a instanceof h.a?a.message:"Something went wrong. Please try again."),n(!1)}},className:"space-y-5 px-6 py-6",children:[o&&(0,b.jsx)(f.m,{tone:"error",children:o}),(0,b.jsx)(f.N,{label:"Script name",htmlFor:"name",hint:"You can rename it later.",children:(0,b.jsx)(f.e,{id:"name",value:k,onChange:a=>l(a.target.value),placeholder:"Fed hold fade",autoFocus:!0,maxLength:120})}),(0,b.jsx)(f.K,{type:"submit",variant:"primary",busy:m,children:"Create and open"})]})})})]})}])},5885,a=>{function b(a,b){let c=d(a,b);return c?a.slice(c[0],c[1]):null}function c(a){let c=b(a,"markets");if(!c)return[];let d=[],e=/([a-z_][A-Za-z0-9_]*)\s*=\s*market\(\s*"([^"]*)"\s*\)/g;for(let a=e.exec(c);a;a=e.exec(c))d.push({name:a[1],ticker:a[2]});return d}function d(a,b){let c=RegExp(`^\\s*${b}\\s*\\{`,"m").exec(a);if(!c)return null;let d=0;for(let b=c.index+c[0].length-1;b<a.length;b++)if("{"===a[b])d++;else if("}"===a[b]&&0==--d)return[c.index+c[0].length,b];return null}let e=`// A new Nib script. Test it with Backtest, then Deploy.
strategy "Untitled strategy"
version 1

params {
    edge: Price = 0.03   // trade only when fair value is this far from the price
    size: Qty = 5
}

markets {
    m = market("KXHIGHNY-26DEC31-B45")
}

risk {
    max_position_per_market 10
    max_open_orders 5
    max_daily_loss 5.00
    max_order_rate 5 per 1s
}

on book(mk) {
    let fair = mk.book.microprice(Yes)?
    plot("fair", fair)
}

on stop {
    cancel all
}
`;a.s(["T",0,c,"b",0,e,"n",0,function(a){let c=b(a,"params");if(!c)return[];let d=[];for(let a of c.split("\n")){let b=/^\s*([a-z_][A-Za-z0-9_]*)\s*:\s*([^=]+?)\s*=\s*(.+?)\s*(?:\/\/\s*(.*))?$/.exec(a);b&&d.push({name:b[1],type:b[2].trim(),default:b[3].trim(),comment:b[4]?.trim()})}return d},"t",0,function(a){let c=b(a,"risk");if(!c)return[];let d=[];for(let a of c.split("\n")){let b=/^\s*([a-z_]+)\s+(.+?)\s*(?:\/\/.*)?$/.exec(a);b&&d.push({name:b[1],value:b[2]})}return d},"u",0,function(a,b,c){let e=d(a,"markets"),f=c.replace(/[^A-Za-z0-9._-]/g,"");if(!e)return a;let g=a.slice(e[0],e[1]),h=RegExp(`(\\b${b}\\s*=\\s*market\\(\\s*")[^"]*(")`),i=h.test(g)?g.replace(h,`$1${f}$2`):`${g.replace(/\s*$/,"")}
    ${b} = market("${f}")
`;return a.slice(0,e[0])+i+a.slice(e[1])},"y",0,function(a){let b=new TextEncoder,c=[0],d=a.split("\n"),e=0;for(let a=0;a<d.length-1;a++)e+=b.encode(d[a]).length+1,c.push(e);return a=>{let e=0,f=c.length-1;for(;e<f;){let b=e+f+1>>1;c[b]<=a?e=b:f=b-1}let g=d[e]??"",h=a-c[e],i=0;for(let a of g){if(h<=0)break;h-=b.encode(a).length,i+=a.length}return{line:e+1,col:i+1}}},"z",0,function(a){let b=new Set(c(a).map(a=>a.name));for(let a=2;;a++)if(!b.has(`m${a}`))return`m${a}`}])}]);})()