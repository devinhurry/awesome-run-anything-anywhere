import images from './project-icons/index.mjs?v=c210ae13';

export function linkedProjectIcon(url){
  return typeof url==='string'&&/^https:\/\/raw\.githubusercontent\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/[a-f0-9]{40}\/[A-Za-z0-9._/-]+\.(?:png|svg|ico)$/i.test(url)&&!url.split('/').includes('..')?url:null;
}
export function projectMark(id,name,linkedIcon){
  function fallback(){const n=document.createElement('span');n.className='projectMark';n.setAttribute('aria-hidden','true');const parts=name.split(/[^\p{L}\p{N}]+/u).filter(Boolean);n.textContent=(parts.length>1?parts.slice(0,2).map(p=>Array.from(p)[0]).join(''):Array.from(parts[0]||'•').slice(0,2).join('')).toUpperCase();return n}
  const remote=linkedProjectIcon(linkedIcon);
  if(!remote&&!Object.hasOwn(images,id))return fallback();
  const image=document.createElement('img');image.className='projectMark';image.alt='';image.loading='lazy';image.decoding='async';if(remote)image.referrerPolicy='no-referrer';image.addEventListener('error',()=>image.replaceWith(fallback()),{once:true});image.src=remote||new URL('./project-icons/'+id+'.png?v='+images[id].slice(0,12),import.meta.url).href;return image
}
