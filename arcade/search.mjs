// Search only: accents, width and punctuation never change an item's identity.
export function searchTokens(value){
 return String(value??'').normalize('NFKC').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
}
export function searchQuery(value){
 const tokens=searchTokens(value);
 return {words:tokens.filter(x=>!/^[a-f0-9]{16}$/.test(x)),ids:tokens.filter(x=>/^[a-f0-9]{16}$/.test(x))};
}
export function matchesSearch(query,values,ids=[]){
 const index=searchTokens(values.flat(Infinity).join(' ')).join(' ');
 const exact=new Set(ids.map(x=>String(x).trim().toLowerCase()));
 return query.ids.every(x=>exact.has(x))&&query.words.every(word=>index.includes(word));
}
