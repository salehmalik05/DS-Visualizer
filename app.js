
const $=id=>document.getElementById(id);
const names=['Linear Search','Binary Search','Bubble Sort','Selection Sort','Merge Sort','Quick Sort','Array','Linked List','Stack','Queue','Tree','Graph'];
const info=[
['Search','Scan each element until the target is found.','O(1)','O(n)','O(n)','O(1)'],
['Search','Repeatedly halve a sorted array. Input is sorted automatically before searching.','O(1)','O(log n)','O(log n)','O(1)'],
['Sort','Compare adjacent elements and swap when out of order.','O(n)','O(n²)','O(n²)','O(1)'],
['Sort','Find the minimum in the remaining suffix and place it in position.','O(n²)','O(n²)','O(n²)','O(1)'],
['Sort','Divide into halves, sort recursively, then merge.','O(n log n)','O(n log n)','O(n log n)','O(n)'],
['Sort','Partition around the last element, then recursively sort both sides.','O(n log n)','O(n log n)','O(n²)','O(log n) average; O(n) worst'],
['Structure','Contiguous indexed collection; inspect, insert or delete elements.','O(1) access','O(n) update','O(n) update','O(1) auxiliary'],
['Structure','Singly linked nodes; traverse, prepend, append or delete by index.','O(1) prepend','O(n) traversal','O(n) traversal','O(1) auxiliary'],
['Structure','Last in, first out. The last input value is the top.','O(1)','O(1)','O(1)','O(1) auxiliary'],
['Structure','First in, first out. The first input value is the front.','O(1) abstract','O(1) abstract','O(1) abstract','O(1) auxiliary'],
['Structure','Binary search tree built by inserting input values; duplicates are ignored.','O(1) search','O(log n) balanced','O(n)','O(h) traversal'],
['Structure','Undirected graph. Input values label vertices by index; traverse from a vertex index.','O(V+E)','O(V+E)','O(V+E)','O(V) traversal']
];
let mode=0,frames=[],pos=0,timer=null,ms=0;
const ops={6:['Access','Insert','Delete','Traverse'],7:['Traverse','Prepend','Append','Delete'],8:['Push','Pop','Peek'],9:['Enqueue','Dequeue','Front'],10:['Inorder','Preorder','Postorder','Search','Insert'],11:['BFS','DFS']};
function stop(){if(timer!==null)clearInterval(timer);timer=null;$('play').textContent='▶ Play'}
function select(i){stop();mode=i;document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',+b.dataset.i===i));$('category').textContent=info[i][0]+' / Interactive lab';$('heading').textContent=names[i];$('desc').textContent=info[i][1];$('targetbox').style.display=(i<2||[6,7,8,9,10,11].includes(i))?'':'none';$('opbox').style.display=ops[i]?'':'none';$('operation').replaceChildren();(ops[i]||[]).forEach(x=>$('operation').add(new Option(x,x)));$('edgebox').style.display=i===11?'':'none';updateIndex();$('complex').innerHTML='<div class="complexgrid">'+['Best case','Average case','Worst case','Aux. space'].map((s,j)=>'<div><small>'+s+'</small><b>'+info[i][j+2]+'</b></div>').join('')+'</div>'+(i>=6?'<p class="note">Bounds are for the indicated operations; actual array-backed JavaScript storage can add overhead. Tree height h depends on insertion order.</p>':'');$('chart').innerHTML='';prepare()}
function updateIndex(){$('indexbox').style.display=([6,7,11].includes(mode)&&!['Prepend','Append','Traverse'].includes($('operation').value))?'':'none'}
function parse(){let s=$('data').value.trim();if(!s)return [];let a=s.split(',').map(x=>{if(!/^-?\d+$/.test(x.trim()))throw Error('Enter comma-separated integers.');return Number(x.trim())});if(a.length>30||a.some(x=>!Number.isSafeInteger(x)||Math.abs(x)>9999))throw Error('Use at most 30 integers between -9999 and 9999.');return a}
function integer(id){let s=$(id).value;if(s.trim()===''||!Number.isSafeInteger(Number(s)))throw Error('Enter a valid integer.');return Number(s)}
function graphEdges(n){let s=$('edges').value.trim();if(!s)return [];return s.split(',').map(x=>{let m=x.trim().match(/^(\d+)\s*-\s*(\d+)$/);if(!m||+m[1]>=n||+m[2]>=n)throw Error('Edges must use valid vertex indices.');return [+m[1],+m[2]]})}
function runAlg(k,input,target,trace=true){
 let a=input.slice(),c=0,s=0,f=[];
 const snap=(msg,active=[],compare=[],done=[])=>{if(trace)f.push({a:a.slice(),msg,active,compare,done,c,s})};
 const cmp=(i,j)=>{c++;snap('Compare '+a[i]+' and '+a[j],[ ],[i,j])};
 const swap=(i,j)=>{if(i!==j){[a[i],a[j]]=[a[j],a[i]];s++;snap('Swap positions '+i+' and '+j,[i,j])}};
 const all=()=>a.map((_,i)=>i);
 if(k===1)a.sort((x,y)=>x-y);
 snap(k===1?'Sorted input prepared for binary search.':'Initial data');
 if(k===0){let found=-1;for(let i=0;i<a.length;i++){c++;snap('Compare index '+i+' with target '+target,[],[i]);if(a[i]===target){found=i;break}}snap(found<0?'Target not found.':'Found at index '+found,found<0?[]:[found],[],found<0?[]:[found])}
 if(k===1){let l=0,r=a.length-1,found=-1;while(l<=r){let m=Math.floor((l+r)/2);c++;snap('Range '+l+'–'+r+'; compare midpoint '+m,[],[m]);if(a[m]===target){found=m;break}if(a[m]<target)l=m+1;else r=m-1}snap(found<0?'Target not found.':'Found at sorted index '+found,[],[],found<0?[]:[found])}
 if(k===2){for(let end=a.length-1;end>0;end--){let changed=false;for(let j=0;j<end;j++){cmp(j,j+1);if(a[j]>a[j+1]){swap(j,j+1);changed=true}}if(!changed)break}snap('Sorted.',[],[],all())}
 if(k===3){for(let i=0;i<a.length-1;i++){let m=i;for(let j=i+1;j<a.length;j++){cmp(m,j);if(a[j]<a[m])m=j}swap(i,m);snap('Position '+i+' is finalized.',[],[],Array.from({length:i+1},(_,j)=>j))}snap('Sorted.',[],[],all())}
 if(k===4){function merge(l,r){if(l>=r)return;let m=(l+r)>>1;snap('Split range '+l+'–'+r,[],Array.from({length:r-l+1},(_,i)=>l+i));merge(l,m);merge(m+1,r);let left=a.slice(l,m+1),right=a.slice(m+1,r+1),i=0,j=0,out=[];while(i<left.length&&j<right.length){c++;snap('Compare merge heads '+left[i]+' and '+right[j]);if(left[i]<=right[j])out.push(left[i++]);else out.push(right[j++])}out.push(...left.slice(i),...right.slice(j));for(let t=0;t<out.length;t++)a[l+t]=out[t];snap('Merged range '+l+'–'+r,Array.from({length:r-l+1},(_,i)=>l+i))}merge(0,a.length-1);snap('Sorted.',[],[],all())}
 if(k===5){function quick(l,r){if(l>=r)return;let p=a[r],i=l;for(let j=l;j<r;j++){cmp(j,r);if(a[j]<=p){swap(i,j);i++}}swap(i,r);snap('Pivot placed at '+i,[i]);quick(l,i-1);quick(i+1,r)}quick(0,a.length-1);snap('Sorted.',[],[],all())}
 return {frames:f,c,s,a};
}
function structure(a,t,idx,op){
 let f=[],c=0,s=0,kind='nodes',tree=null,edges=[],visited=[];
 const snap=(msg,active=[],compare=[],done=[])=>f.push({a:a.slice(),msg,active,compare,done,c,s,kind,tree:tree?JSON.parse(JSON.stringify(tree)):null,edges:edges.slice(),visited:visited.slice()});
 if(mode===11){kind='graph';edges=graphEdges(a.length);if(idx<0||idx>=a.length)throw Error('Start index is outside the graph.');snap('Graph ready.');let seen=new Set(),adj=a.map(()=>[]);edges.forEach(([u,v])=>{adj[u].push(v);adj[v].push(u)});if(op==='BFS'){let q=[idx];seen.add(idx);while(q.length){let u=q.shift();visited.push(u);snap('Visit vertex '+u,[u],[],visited);for(let v of adj[u])if(!seen.has(v)){seen.add(v);q.push(v)}}}else{function dfs(u){if(seen.has(u))return;seen.add(u);visited.push(u);snap('Visit vertex '+u,[u],[],visited);adj[u].forEach(dfs)}dfs(idx)}snap('Traversal complete: '+visited.map(i=>a[i]).join(' → '),[],[],visited);return f}
 if(mode===10){kind='tree';function insert(v){if(!tree){tree={v,l:null,r:null};return}let n=tree;while(true){if(v===n.v)return;let side=v<n.v?'l':'r';if(!n[side]){n[side]={v,l:null,r:null};return}n=n[side]}}
 a.forEach(insert);snap('Binary search tree built.');if(op==='Insert'){insert(t);snap('Inserted '+t);return f}if(op==='Search'){let n=tree;while(n){c++;snap('Compare '+t+' with '+n.v);if(n.v===t){snap('Found '+t);return f}n=t<n.v?n.l:n.r}snap('Not found.');return f}
 function walk(n){if(!n)return;if(op==='Preorder'){visited.push(n.v);snap('Visit '+n.v)}walk(n.l);if(op==='Inorder'){visited.push(n.v);snap('Visit '+n.v)}walk(n.r);if(op==='Postorder'){visited.push(n.v);snap('Visit '+n.v)}}walk(tree);snap('Traversal: '+visited.join(' → '));return f}
 if(mode===7){
 let head=null,tail=null;
 const node=v=>({value:v,next:null});
 function append(v){let n=node(v);if(!head)head=n;else tail.next=n;tail=n}
 a.forEach(append);
 const sync=()=>{a=[];for(let n=head;n;n=n.next)a.push(n.value)};
 sync();snap('Singly linked list ready. HEAD points to the first node.');
 if(op==='Traverse'){let i=0;for(let n=head;n;n=n.next){snap('Visit node '+i+' : '+n.value,[i]);i++}snap('Traversal complete.')}
 else if(op==='Prepend'){let n=node(t);n.next=head;head=n;if(!tail)tail=n;sync();snap('New node inserted at HEAD.',[0])}
 else if(op==='Append'){append(t);sync();snap('New node appended at TAIL.',[a.length-1])}
 else if(op==='Delete'){if(idx<0||idx>=a.length)throw Error('Index out of range.');if(idx===0){let v=head.value;head=head.next;if(!head)tail=null;sync();snap('Deleted '+v+' from HEAD.')}else{let n=head;for(let i=0;i<idx-1;i++){snap('Traverse to predecessor.',[i]);n=n.next}let v=n.next.value;if(n.next===tail)tail=n;n.next=n.next.next;sync();snap('Deleted '+v)}}
 return f
 }
 if(mode===8)kind='stack';snap('Initial structure.');
 if((mode===6||mode===7)&&['Access','Insert','Delete'].includes(op)&&(idx<0||idx>(op==='Insert'?a.length:a.length-1)))throw Error('Index out of range.');
 if(op==='Traverse'){a.forEach((v,i)=>snap('Visit index '+i+' : '+v,[i]));snap('Traversal complete.');}
 else if(op==='Access'){snap('Value at index '+idx+' is '+a[idx],[idx])}
 else if(op==='Insert'){a.splice(idx,0,t);snap('Inserted '+t,[idx])}
 else if(op==='Delete'){let v=a.splice(idx,1)[0];snap('Deleted '+v)}
 else if(op==='Prepend'){a.unshift(t);snap('Prepended '+t,[0])}
 else if(op==='Append'){a.push(t);snap('Appended '+t,[a.length-1])}
 else if(op==='Push'||op==='Enqueue'){a.push(t);snap(op+' '+t,[a.length-1])}
 else if(op==='Pop'||op==='Dequeue'){if(!a.length)throw Error('Structure is empty.');let v=op==='Pop'?a.pop():a.shift();snap(op+' '+v)}
 else if(op==='Peek'||op==='Front'){if(!a.length)throw Error('Structure is empty.');let i=op==='Peek'?a.length-1:0;snap(op+' = '+a[i],[i])}
 return f
}
function prepare(){stop();$('error').textContent='';try{let a=parse(),t=0,idx=0,op=$('operation').value;if(mode<2||[6,7,8,9,10].includes(mode))t=integer('target');if([6,7,11].includes(mode)&&$('indexbox').style.display!=='none')idx=integer('index');let start=performance.now();if(mode<6)frames=runAlg(mode,a,t).frames;else frames=structure(a,t,idx,op);ms=performance.now()-start;pos=0;$('progress').max=Math.max(0,frames.length-1);$('chart').innerHTML='';render()}catch(e){frames=[];pos=0;$('error').textContent=e.message;$('stage').replaceChildren();$('message').textContent='';$('status').textContent='Input error';$('progress').max=0;['comparisons','swaps','stepcount'].forEach(x=>$(x).textContent='0');$('elapsed').textContent='—'}}
function render(){if(!frames.length)return;let f=frames[pos];let stage=$('stage');stage.replaceChildren();let el=(tag,cls,txt)=>{let e=document.createElement(tag);e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
 const cls=i=>f.done.includes(i)?'done':f.compare.includes(i)?'compare':f.active.includes(i)?'active':'';
 if(f.kind==='graph'||f.kind==='tree'){let ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 600 340');svg.setAttribute('class','graphsvg');let add=(tag,attrs,txt)=>{let e=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));if(txt!==undefined)e.textContent=txt;svg.append(e);return e};let points=[],links=[];
 if(f.kind==='graph'){let n=f.a.length;f.a.forEach((v,i)=>{let ang=2*Math.PI*i/Math.max(n,1)-Math.PI/2;points.push({x:300+220*Math.cos(ang),y:170+130*Math.sin(ang),v,i})});links=f.edges}
 else{let max=0;function depth(n){return n?1+Math.max(depth(n.l),depth(n.r)):0}max=depth(f.tree);function place(n,x,y,w,parent){if(!n)return;let i=points.length;points.push({x,y,v:n.v,i});if(parent!==null)links.push([parent,i]);let dy=280/Math.max(1,max-1);place(n.l,x-w/2,y+dy,w/2,i);place(n.r,x+w/2,y+dy,w/2,i)}place(f.tree,300,30,520,null)}
 links.forEach(([u,v])=>{let a=points[u],b=points[v];if(a&&b)add('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,stroke:'#849bb4','stroke-width':2})});points.forEach(p=>{let active=f.kind==='graph'?f.active.includes(p.i):f.msg.startsWith('Visit ')&&Number(f.msg.slice(6))===p.v;let done=f.kind==='graph'?f.visited.includes(p.i):f.visited.includes(p.v);add('circle',{cx:p.x,cy:p.y,r:19,fill:active?'#3684d6':done?'#25a477':'#dceafb',stroke:'#537da8','stroke-width':2});add('text',{x:p.x,y:p.y+5,'text-anchor':'middle','font-size':13,fill:active||done?'white':'#18314c'},p.v)});stage.append(svg)}
 else if(mode<6||mode===6){let wrap=el('div','bars'),max=Math.max(1,...f.a.map(Math.abs));f.a.forEach((v,i)=>{let col=el('div','barcol'),bar=el('div','bar '+cls(i),v);bar.style.height=(15+75*Math.abs(v)/max)+'%';col.append(bar,el('span','idx',i));wrap.append(col)});stage.append(wrap)}
 else{let wrap=el('div',f.kind==='stack'?'stack':'nodes');f.a.forEach((v,i)=>{if(i&&f.kind==='nodes'&&mode===7)wrap.append(el('span','arrow','→'));let n=el('div','node '+cls(i),v);if(mode===8&&i===f.a.length-1)n.append(el('small','','TOP'));if(mode===9&&(i===0||i===f.a.length-1))n.append(el('small','',i===0?'FRONT':'REAR'));wrap.append(n)});stage.append(wrap)}
 $('message').textContent=f.msg;$('comparisons').textContent=f.c;$('swaps').textContent=f.s;$('elapsed').textContent=ms.toFixed(2)+' ms';$('stepcount').textContent=(pos+1)+' / '+frames.length;$('progress').value=pos;$('status').textContent=pos===frames.length-1?'Complete':pos===0?'Ready':'Step '+(pos+1);$('prev').disabled=pos===0;$('next').disabled=pos===frames.length-1;$('play').disabled=frames.length<2}
function move(d){pos=Math.max(0,Math.min(frames.length-1,pos+d));render();if(pos===frames.length-1)stop()}
function play(){if(timer!==null){stop();return}if(!frames.length)return;if(pos===frames.length-1){pos=0;render()}$('play').textContent='Ⅱ Pause';timer=setInterval(()=>move(1),+$('speed').value)}
$('play').onclick=play;$('prev').onclick=()=>{stop();move(-1)};$('next').onclick=()=>{stop();move(1)};$('progress').oninput=()=>{stop();pos=+$('progress').value;render()};$('speed').onchange=()=>{if(timer!==null){stop();play()}};
$('prepare').onclick=prepare;$('reset').onclick=prepare;$('operation').onchange=()=>{updateIndex();prepare()};
$('sample').onclick=()=>{$('data').value='64, 25, 12, 22, 11, 90, 34';$('target').value=22;$('index').value=0;$('edges').value='0-1, 0-2, 1-3, 2-4, 4-5, 5-6';prepare()};
$('bench').onclick=()=>{try{let a=parse(),t=integer('target'),sorted=a.slice().sort((x,y)=>x-y),results=[];for(let k=0;k<6;k++){let input=k<2?sorted:a;let start=performance.now(),r=runAlg(k,input,t,false),time=performance.now()-start;results.push({name:names[k],c:r.c,s:r.s,time})}let max=Math.max(1,...results.map(x=>x.c));$('chart').innerHTML='<h4>Comparisons by algorithm</h4>'+results.map(r=>'<div class="chartrow"><span>'+r.name+'</span><div class="track"><div class="fill" style="width:'+100*r.c/max+'%"></div></div><span>'+r.c+'</span></div>').join('')+'<table><thead><tr><th>Algorithm</th><th>Comparisons</th><th>Swaps</th><th>Time (ms)</th></tr></thead><tbody>'+results.map(r=>'<tr><td>'+r.name+'</td><td>'+r.c+'</td><td>'+r.s+'</td><td>'+r.time.toFixed(3)+'</td></tr>').join('')+'</tbody></table>'; }catch(e){$('error').textContent=e.message}};
let last='';names.forEach((n,i)=>{if(info[i][0]!==last){last=info[i][0];let g=document.createElement('div');g.className='group';g.textContent=last.toUpperCase();$('nav').append(g)}let b=document.createElement('button');b.textContent=n;b.dataset.i=i;b.onclick=()=>select(i);$('nav').append(b)});select(0);
