document.addEventListener('DOMContentLoaded',()=>{const menu=document.getElementById('main-menu'),b=document.querySelector('.hamburger');b?.addEventListener('click',()=>{const open=menu.classList.toggle('active');b.setAttribute('aria-expanded',String(open));b.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')});menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('active');b?.setAttribute('aria-expanded','false')}));document.getElementById('year').textContent=new Date().getFullYear();const config=window.METODO_GLUTEOS_CONFIG||{},url=(config.checkoutUrl||'').trim(),status=document.getElementById('checkout-status');document.querySelectorAll('[data-checkout]').forEach(button=>button.addEventListener('click',()=>{if(/^https:\/\//i.test(url)){window.open(url,'_blank','noopener,noreferrer')}else{status.textContent='As vendas ainda não estão abertas. O checkout será ativado após a revisão técnica e configuração da plataforma.';status.scrollIntoView({behavior:'smooth',block:'nearest'});}}));if(config.contactEmail&&config.contactEmail.includes('@')){document.querySelectorAll('.contact-placeholder').forEach(a=>a.href='mailto:'+config.contactEmail)}else{document.querySelectorAll('.contact-placeholder').forEach(a=>a.remove())}});
// V1.2 - Prévia real dos PDFs com dialog nativo e fechamento acessível.
document.addEventListener('DOMContentLoaded',()=>{
 const dialog=document.getElementById('preview-dialog'), image=document.getElementById('preview-dialog-image'), title=document.getElementById('preview-dialog-title');
 document.querySelectorAll('[data-preview]').forEach(button=>button.addEventListener('click',()=>{
   const src=button.getAttribute('data-preview'); if(!src||!src.startsWith('assets/')) return;
   image.src=src; image.alt='Página ampliada: '+button.dataset.title; title.textContent=button.dataset.title||'Amostra';
   if(typeof dialog.showModal==='function')dialog.showModal();else window.open(src,'_blank','noopener');
 }));
 dialog?.querySelector('.preview-close')?.addEventListener('click',()=>dialog.close());
 dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 dialog?.addEventListener('close',()=>{image.removeAttribute('src')});
});
