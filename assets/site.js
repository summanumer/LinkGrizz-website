// Change these URLs once the SaaS is ready; no customer data is sent to this website.
const LINKGRIZZ = { supportEmail: 'support@xponent99.com', appLogin: '', appSignup: '' };
document.querySelectorAll('[data-app-login]').forEach(a=>{if(LINKGRIZZ.appLogin)a.href=LINKGRIZZ.appLogin;});
document.querySelectorAll('[data-app-signup]').forEach(a=>{if(LINKGRIZZ.appSignup)a.href=LINKGRIZZ.appSignup;});
document.querySelectorAll('[data-email]').forEach(a=>{a.href='mailto:'+LINKGRIZZ.supportEmail;a.textContent=LINKGRIZZ.supportEmail;});
const menu=document.querySelector('.menu'), nav=document.querySelector('.navlinks');
if(menu&&nav){menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open);});nav.addEventListener('click',e=>{if(e.target.closest('a')){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}});}
document.querySelectorAll('[role=tablist]').forEach(list=>{
 const tabs=[...list.querySelectorAll('[role=tab]')];
 const activate=tab=>{tabs.forEach(t=>{const on=t===tab;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;const panel=document.getElementById(t.getAttribute('aria-controls'));if(panel)panel.hidden=!on;});};
 tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>activate(tab));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(i+1)%tabs.length;if(e.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();activate(tabs[next]);tabs[next].focus();}});});
});
document.querySelectorAll('[data-contact-form]').forEach(form=>form.addEventListener('submit',e=>{
 e.preventDefault();if(!form.reportValidity())return;
 const data=new FormData(form);const subject='LinkGrizz enquiry: '+data.get('topic');const body='Name: '+data.get('name')+'\nBusiness: '+data.get('company')+'\nEmail: '+data.get('email')+'\n\n'+data.get('message');
 const url='mailto:'+LINKGRIZZ.supportEmail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
 form.querySelector('.form-status').textContent='Your email app will open with your enquiry. Please review and send it; nothing is submitted automatically.';
 window.location.href=url;
}));
document.querySelectorAll('[data-year]').forEach(n=>n.textContent=new Date().getFullYear());
