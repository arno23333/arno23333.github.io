import{i as e}from"./dom.BuNp_OsQ.js";var t=[];addEventListener(`error`,e=>{var n,r,i;return t.push(`${(n=e.message)==null?``:n} ${(r=(i=e.target)==null?void 0:i.currentSrc)==null?``:r}`)},!0);var n=()=>setTimeout(()=>{let n=[...document.images],r=n.filter(e=>e.getAttribute(`src`)&&e.complete&&!e.naturalWidth),i=n.filter(e=>!e.complete),a=document.createElement(`div`);a.style.cssText=`position:fixed;left:8px;right:8px;bottom:8px;z-index:99999;background:#fff;color:#000;font:12px/1.5 monospace;padding:10px;max-height:50vh;overflow:auto;border:2px solid #c00;white-space:pre-wrap;word-break:break-all`,a.textContent=`自检 ${new Date().toLocaleTimeString()}
${navigator.userAgent}
App 内浏览器：${e?`是`:`否`}
图片 ${n.length} 张：坏的 ${r.length}，还没加载 ${i.length}
${r.map(e=>`坏 `+(e.currentSrc||e.src)).join(`
`)}
报错：${t.join(`
`)||`无`}`,document.body.append(a)},4e3);document.readyState===`complete`?n():addEventListener(`load`,n);