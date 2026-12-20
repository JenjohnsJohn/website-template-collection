document.querySelector('select').onchange=e=>{
  for(const item of document.querySelectorAll('article'))item.hidden=item.id!==e.target.value;
};
