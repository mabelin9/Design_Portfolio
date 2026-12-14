const filterButtons=document.querySelectorAll(".filter-button");
const projectCards=document.querySelectorAll(".project-card");
filterButtons.forEach(button=>button.addEventListener("click",()=>{
 const filter=button.dataset.filter;
 filterButtons.forEach(item=>{const active=item===button;item.classList.toggle("is-active",active);item.setAttribute("aria-pressed",String(active));});
 projectCards.forEach(card=>{const categories=card.dataset.category.split(" ");card.hidden=filter!=="all"&&!categories.includes(filter);});
}));
const menuToggle=document.querySelector(".menu-toggle");
const siteNav=document.querySelector(".site-nav");
menuToggle?.addEventListener("click",()=>{
 const open=menuToggle.getAttribute("aria-expanded")==="true";
 menuToggle.setAttribute("aria-expanded",String(!open));
 menuToggle.setAttribute("aria-label",open?"Open navigation":"Close navigation");
 siteNav.classList.toggle("is-open",!open);
});
siteNav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
 siteNav.classList.remove("is-open");menuToggle?.setAttribute("aria-expanded","false");menuToggle?.setAttribute("aria-label","Open navigation");
}));
const projectDetails={
 oasmizz:{type:"BRANDING · PACKAGING",title:"Oasmizz — Grape Soda",description:"A grape soda branding concept inspired by the bold and colorful visual language of the 1960s. Psychedelic shapes, expressive typography, and a vivid palette bring an energetic personality to the product. The project explores how a playful visual identity can make an everyday drink feel memorable."},
 care:{type:"VISUAL IDENTITY · CONCEPT",title:"Planned Parenthood",description:"A visual identity exploration built around the idea that care should feel approachable, supportive, and human. The direction balances a soft visual language with clear communication, aiming to remind viewers that they are not alone while maintaining a professional and trustworthy presence."},
 sound:{type:"DIGITAL · DATA STORYTELLING",title:"Listening Beyond the Soundprint",description:"A personal data visualization project exploring listening habits through music genres, repeat plays, and daily activity. The work looks for connections between personal listening patterns and broader music trends, turning exported listening data into a visual story."}
};
const dialog=document.querySelector("#project-dialog");
document.querySelectorAll("[data-project]").forEach(trigger=>trigger.addEventListener("click",()=>{
 const project=projectDetails[trigger.dataset.project];if(!project||!dialog)return;
 document.querySelector("#dialog-type").textContent=project.type;
 document.querySelector("#dialog-title").textContent=project.title;
 document.querySelector("#dialog-description").textContent=project.description;
 if(typeof dialog.showModal==="function")dialog.showModal();
}));
document.querySelector(".dialog-close")?.addEventListener("click",()=>dialog?.close());
dialog?.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});
