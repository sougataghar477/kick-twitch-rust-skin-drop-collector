if(window.location.href==="https://kick.com/drops/inventory"){
setInterval(() => {
  window.location.reload();
}, 1000*60*30);
let itemsAccordions;
 console.log("hello")
let interValId = setInterval(() => {

  itemsAccordions = document?.querySelectorAll('[data-state="open"]');

  if(itemsAccordions?.length>0){

    clearInterval(interValId)

  itemsAccordions?.forEach((item) => {

  const btn = item?.querySelector(".contents");

  if (btn && btn?.tagName==="DIV" && btn?.textContent.trim() === "Claim") {
    btn?.click();
  }
   else{
  console.log('claims not found')
 }
});
 }

}, 1000*60*14);
}
// switch between tabs start below
setInterval(() => {
   chrome?.runtime?.sendMessage({signal: "change tab"})
}, 1*1000*60*60*0.5);
// switch tabs after an hour 