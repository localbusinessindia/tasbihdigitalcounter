/* Progressive enhancement: all links remain crawlable and usable without JS. */
(()=>{const box=document.querySelector('[data-library-search]');if(!box)return;
const input=document.querySelector('#libraryQuery'),clear=document.querySelector('#libraryClear'),status=document.querySelector('#libraryResults'),items=[...document.querySelectorAll('[data-search-item]')];
const norm=s=>s.normalize('NFKD').toLowerCase().replace(/[\p{M}\u0640]/gu,'').replace(/[’'`]/g,'').replace(/\s+/g,' ').trim();
const compact=s=>norm(s).replace(/[^\p{L}\p{N}]/gu,'');
const synonyms={tasbeeh:'tasbih',tasbeah:'tasbih',zikr:'dhikr',zikir:'dhikr',durood:'salawat',darood:'salawat',istigfar:'istighfar',subhanallah:'subhanallah'};
function filter(){const q=norm(input.value),words=q.split(' ').filter(Boolean).map(w=>synonyms[w]||w);let n=0;for(const el of items){const text=norm(el.textContent),hay=text+' '+compact(text);const matches=!q||words.every(w=>hay.includes(w))||compact(text).includes(compact(q));el.hidden=!matches;if(matches)n++}status.textContent=q?(n?n+' matching '+(n===1?'result':'results'):'No matching results. Try another spelling or clear your search.'):'Showing all '+items.length+' results.'}
input.addEventListener('input',filter);clear.addEventListener('click',()=>{input.value='';filter();input.focus()});box.hidden=false;filter()})();
