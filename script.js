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
 oasmizz:{type:"BRANDING · PACKAGING",title:"Oasmizz — Grape Soda",description:"A grape soda concept for a young-adult audience, drawing on the bold, colorful visual language of the 1960s. The direction explores psychedelic art, expressive typography, and energetic color to give an everyday drink a memorable personality. The visual approach was informed by the vibrant references and mood-board direction discussed during the project."},
 care:{type:"VISUAL IDENTITY · CONCEPT",title:"Planned Parenthood",description:"A visual identity concept built around a simple message: you are not alone. The design direction aims to feel soft and welcoming without losing its professionalism or clarity. Color, typography, and visual tone are considered as tools for making a sensitive subject feel more approachable, supportive, and human."},
 sound:{type:"DIGITAL · DATA STORYTELLING",title:"Listening Beyond the Soundprint",description:"A personal Spotify data project that turns listening history into a visual story. It explores most-played songs and genres—including rock, metal, and J-pop—alongside a broader “Other” mix that includes indie, anime songs, and Vocaloid. The project also experiments with comparing personal listening patterns with wider music trends and daily activity, including a shared timeline for listening and step data."}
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
