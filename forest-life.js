(()=>{
const data={
  chick:['小雞','歡迎翻開我的成長相簿！','一起收藏生活中的小小美好。'],
  frog:['青蛙','讓自然成為設計的起點。','慢慢走，也能找到自己的方向。'],
  panda:['熊貓','發現喜歡的作品了嗎？','點擊相簿中的照片，就能放大欣賞！'],
  hedgehog:['刺蝟','今天也一起學習吧！','先選課程，再挑選想閱讀的報告。'],
  croc:['小鱷魚','很高興認識你！','掃描名片上的 QR Code，探索森林島。'],
  sheep:['小羊','謝謝你來到這座森林島！','期待下一次在設計世界相遇。']
};
const pages={'about.html':'chick','brand.html':'frog','works.html':'panda','reports.html':'hedgehog','contact.html':'sheep'};
const file=location.pathname.split('/').pop()||'index.html',kind=pages[file];
if(!kind)return;
const host=document.querySelector('main .heading');
if(!host)return;
const habitat=document.createElement('section');
habitat.className='forest-habitat heading-habitat';
habitat.setAttribute('aria-label',data[kind][0]+'互動小天地');
const trail=document.createElement('div');
trail.className='mascot-trail';
const pet=document.createElement('button');
pet.type='button';
pet.className='forest-pet';
pet.setAttribute('aria-label','和'+data[kind][0]+'互動');
const img=document.createElement('img');
img.src='images/'+kind+'.png';
img.alt='';
pet.append(img);
trail.append(pet);
const bubble=document.createElement('p');
bubble.className='pet-bubble';
bubble.setAttribute('aria-live','polite');
bubble.textContent='點點'+data[kind][0]+'！';
let count=0,timeout;
pet.onclick=()=>{
  bubble.textContent=data[kind][1+(count++%2)];
  habitat.classList.add('pet-interacting');
  pet.classList.remove('pet-hop');
  void pet.offsetWidth;
  pet.classList.add('pet-hop');
  clearTimeout(timeout);
  timeout=setTimeout(()=>habitat.classList.remove('pet-interacting'),4500);
};
habitat.append(trail,bubble);
const copy=document.createElement('div');copy.className='heading-copy';while(host.firstChild)copy.append(host.firstChild);host.append(copy,habitat);host.classList.add('heading-with-pet');
})();
