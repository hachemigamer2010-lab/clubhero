const menu=document.querySelector("#menu");const nav=document.querySelector("#primary-nav");const closeMenu=()=>{nav?.classList.remove("open");menu?.setAttribute("aria-expanded","false")};menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});nav?.addEventListener("click",event=>{if(event.target.closest("a"))closeMenu()});document.addEventListener("keydown",event=>{if(event.key==="Escape"){closeMenu();const box=document.querySelector("#lightbox");if(box?.open)box.close()}});const lightbox=document.querySelector("#lightbox");const lightboxImage=document.querySelector("#lightbox-image");const lightboxCaption=document.querySelector("#lightbox-caption");document.querySelectorAll(".gallery-item").forEach(button=>button.addEventListener("click",()=>{if(!lightbox||!lightboxImage)return;const image=button.querySelector("img");lightboxImage.src=button.dataset.full;lightboxImage.alt=image?.alt||"Expanded project screenshot";lightboxCaption.textContent=image?.alt||"CLUB HERO project capture";lightbox.showModal()}));document.querySelector("#lightbox-close")?.addEventListener("click",()=>lightbox?.close());lightbox?.addEventListener("click",event=>{if(event.target===lightbox)lightbox.close()});
const communityPopup=document.querySelector("#community-popup");
const communityPopupNever=document.querySelector("#community-popup-never");
const communityPopupLater=document.querySelector("#community-popup-later");
const communityPopupClose=document.querySelector("#community-popup-close");
const communityPopupJoin=document.querySelector("#community-popup-join");
const communityPopupDismissKey="clubHeroDiscordPopupDismissed";
const communityPopupSnoozeKey="clubHeroDiscordPopupSnoozedUntil";
const communityPopupWasDismissed=()=>{try{return localStorage.getItem(communityPopupDismissKey)==="yes"}catch{return false}};
const communityPopupIsSnoozed=()=>{try{return Number(sessionStorage.getItem(communityPopupSnoozeKey)||0)>Date.now()}catch{return false}};
const closeCommunityPopup=()=>{if(communityPopup?.open)communityPopup.close()};
const dismissCommunityPopup=()=>{if(communityPopupNever?.checked){try{localStorage.setItem(communityPopupDismissKey,"yes")}catch{}}else{try{sessionStorage.setItem(communityPopupSnoozeKey,String(Date.now()+24*60*60*1000))}catch{}}closeCommunityPopup()};
if(communityPopup&&!communityPopupWasDismissed()&&!communityPopupIsSnoozed()){
  window.setTimeout(()=>{if(!document.hidden&&!communityPopup.open)communityPopup.showModal()},4200);
}
communityPopupLater?.addEventListener("click",dismissCommunityPopup);
communityPopupClose?.addEventListener("click",dismissCommunityPopup);
communityPopupJoin?.addEventListener("click",()=>{if(communityPopupNever?.checked){try{localStorage.setItem(communityPopupDismissKey,"yes")}catch{}}closeCommunityPopup()});
communityPopup?.addEventListener("click",event=>{if(event.target===communityPopup)dismissCommunityPopup()});
