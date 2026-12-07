(() => {
'use strict';
const $=id=>document.getElementById(id),filter=$('time-filter');
const groups=[...document.querySelectorAll('[data-time-kind]')],valid=new Set(['all',...groups.map(g=>g.dataset.timeKind)]);
function fromUrl(){
 const params=new URLSearchParams(location.search), kind=params.get('kind');
 let anchor;
 try{anchor=document.getElementById(decodeURIComponent(location.hash.slice(1)));}catch{}
 const target=anchor?.closest('[data-time-kind]');
 filter.value=target?.dataset.timeKind || (valid.has(kind)?kind:'all');
}
function render(){
 let count=0;
 for(const g of groups){g.hidden=filter.value!=='all'&&filter.value!==g.dataset.timeKind;if(!g.hidden)count+=g.querySelectorAll('.field-time-marker').length;}
 $('time-status').textContent='Showing '+count+' of 10 date markers.';
}
filter.onchange=()=>{
 render();
 const url=new URL(location.href), anchor=document.getElementById(url.hash.slice(1));
 if(filter.value==='all')url.searchParams.delete('kind');else url.searchParams.set('kind',filter.value);
 if(anchor?.closest('[data-time-kind]')?.hidden)url.hash='field-time-guide';
 try{history.replaceState(null,'',url);}catch{}
};
window.addEventListener('hashchange',()=>{fromUrl();render();});
fromUrl();render();$('field-time-controls').hidden=false;
})();
