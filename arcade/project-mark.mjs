import ids from './project-icons/index.mjs';
const images = new Set(ids);
export function projectMark(id,name){
  function fallback(){const n=document.createElement('span');n.className='projectMark';n.setAttribute('aria-hidden','true');const parts=name.split(/[^\p{L}\p{N}]+/u).filter(Boolean);n.textContent=(parts.length>1?parts.slice(0,2).map(p=>Array.from(p)[0]).join(''):Array.from(parts[0]||'•').slice(0,2).join('')).toUpperCase();return n}
  if(!images.has(id))return fallback();
  const image=document.createElement('img');image.className='projectMark';image.alt='';image.loading='lazy';image.decoding='async';image.src=new URL('./project-icons/'+id+'.png',import.meta.url).href;image.addEventListener('error',()=>image.replaceWith(fallback()),{once:true});return image
}
