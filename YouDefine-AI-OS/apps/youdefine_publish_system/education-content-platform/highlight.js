(function(root){
const color='#FDE68A';
function ranges(value,list){const n=String(value??'').length;const sorted=(Array.isArray(list)?list:[]).filter(r=>Array.isArray(r)&&Number.isInteger(r[0])&&Number.isInteger(r[1])).map(([a,b])=>[Math.max(0,Math.min(n,a)),Math.max(0,Math.min(n,b))]).filter(([a,b])=>b>a).sort((a,b)=>a[0]-b[0]);const out=[];for(const r of sorted){const last=out[out.length-1];if(last&&r[0]<=last[1])last[1]=Math.max(last[1],r[1]);else out.push(r);}return out;}
function runs(value,list){const text=String(value??'');const out=[];let pos=0;for(const [a,b] of ranges(text,list)){if(a>pos)out.push({text:text.slice(pos,a),highlight:false});out.push({text:text.slice(a,b),highlight:true});pos=b;}if(pos<text.length)out.push({text:text.slice(pos),highlight:false});return out;}
function toggle(value,list,a,b){const rs=ranges(value,list);if(a===b)return rs;if(rs.some(([x,y])=>x<=a&&y>=b))return ranges(value,rs.flatMap(([x,y])=>y<=a||x>=b?[[x,y]]:[[x,Math.min(a,y)],[Math.max(b,x),y]]));return ranges(value,[...rs,[a,b]]);}
// Keep emphasis outside edits; new/replaced text is unmarked until selected explicitly.
function remap(before,after,list){let a=0;while(a<before.length&&a<after.length&&before[a]===after[a])a++;let oldEnd=before.length,newEnd=after.length;while(oldEnd>a&&newEnd>a&&before[oldEnd-1]===after[newEnd-1]){oldEnd--;newEnd--;}const delta=newEnd-oldEnd;return ranges(after,ranges(before,list).flatMap(([x,y])=>{if(y<=a)return [[x,y]];if(x>=oldEnd)return [[x+delta,y+delta]];const out=[];if(x<a)out.push([x,a]);if(y>oldEnd)out.push([newEnd,y+delta]);return out;}));}
const api={color,ranges,runs,toggle,remap};root.YouDefineHighlight=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
