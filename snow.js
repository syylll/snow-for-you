const openNote = document.querySelector('.open');
const letter = document.querySelector('.veil');
const closeNote = document.querySelector('.close');
const paperNote=letter.querySelector('article');
async function showPhoto(){
  const image=paperNote.querySelector('img');
  const code=location.hash.match(/^#p=([\w-]{43})/);
  if(image.hasAttribute('src')){paperNote.classList.add('with-photo');return}
  if(!code)return;
  try{
    const raw=Uint8Array.from(atob(code[1].replace(/-/g,'+').replace(/_/g,'/')+'='),v=>v.charCodeAt(0));
    const key=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);
    const res=await fetch('keepsake.bin');
    if(!res.ok)throw Error('photo');
    const data=new Uint8Array(await res.arrayBuffer());
    const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:data.subarray(0,12)},key,data.subarray(12));
    image.src=URL.createObjectURL(new Blob([bytes],{type:'image/jpeg'}));
    await image.decode();
    paperNote.classList.add('with-photo');
    if(!letter.hidden)paperNote.dispatchEvent(new Event('portraitready'));
  }catch{paperNote.classList.remove('with-photo')}
}
showPhoto();
window.addEventListener('hashchange',()=>location.reload());
function toggleLetter(show) {
  letter.hidden = !show;
  if(show)paperNote.scrollTop=0;
  openNote.disabled = show;
  (show ? closeNote : openNote).focus({preventScroll:true});
}
openNote.onclick = () => toggleLetter(true);
closeNote.onclick = () => toggleLetter(false);
letter.onclick = event => {if(event.target === letter) toggleLetter(false)};
document.onkeydown = event => {
  if (!letter.hidden && event.key === 'Escape') toggleLetter(false);
  if (!letter.hidden && event.key === 'Tab') {
    event.preventDefault();
    closeNote.focus();
  }
};

