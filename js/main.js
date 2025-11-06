const bars = document.querySelector(".bars")
const exit = document.querySelector(".exit")
const modal = document.querySelector(".modal")

bars.addEventListener("click",()=>{
modal.classList.add('active')
})
exit.addEventListener("click",()=>{
modal.classList.remove('active')
})
