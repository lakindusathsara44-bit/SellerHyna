(()=>{
  const root=document.documentElement;
  const items=[...document.querySelectorAll('.reveal')];
  const showAll=()=>items.forEach(el=>el.classList.add('is-visible'));
  const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let observer=null;
  if(items.length&&!reduced&&'IntersectionObserver'in window){
    try{
      observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}
      }),{threshold:.08});
      root.classList.add('js-motion','motion-ready');
      items.forEach(el=>observer.observe(el));
    }catch(error){root.classList.remove('js-motion','motion-ready');showAll();if(observer)observer.disconnect();}
  }else{showAll();}
  if(!items.length&&!reduced&&'IntersectionObserver'in window)root.classList.add('motion-ready');
  const form=document.querySelector('[data-project-form]');
  if(form){form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!form.reportValidity())return;
    const data=new FormData(form);
    const phone=data.get('contact')==='vishwa'?'94724211333':'94776083337';
    const lines=['Hello VS Interactive! I would like to discuss a project.','', 'Name: '+data.get('name'),'Email: '+data.get('email'),'Project type: '+data.get('type'),'Budget: '+(data.get('budget')||'Not specified'),'Timeline: '+(data.get('timeline')||'Not specified'),'Details: '+data.get('details')];
    const url='https://wa.me/'+phone+'?text='+encodeURIComponent(lines.join('\\n'));
    const opened=window.open(url,'_blank','noopener,noreferrer');
    if(!opened)window.location.href=url;
  });}
})();