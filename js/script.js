


let int = document.getElementById("int")
let copy = document.getElementById("copy")
let color = document.getElementById("color")
let bg = document.getElementById("bg")
let su = document.getElementById("su")
let timer

function newclor() {
  let red = Math.floor(Math.random() * 256)
  let green = Math.floor(Math.random() * 256)
  let blue = Math.floor(Math.random() * 256)


  return `rgb(${red},${green},${blue})`



}






color.addEventListener("click", () => {

  let c = newclor()
  int.value = c

  bg.style.background = c



})

copy.addEventListener("click", async () => {
  await navigator.clipboard.writeText(int.value)

  su.classList.remove("translate-y-20")
  su.classList.remove("opacity-0")

  copy.textContent = "copied"


  clearTimeout(timer)

  timer = setTimeout(() => {

    copy.textContent = "copy"

    su.classList.add("translate-y-20")
    su.classList.add("opacity-0")
  }, 1000);


})

async function prom() {
  try {
    const data = await fetch('https://dummyjson.com/products')

    if(!data.ok)  throw new Error(`problem:${data.status}`)
    const sa = await data.json()
  if(!sa.products) throw new Error("product ")

    console.log(sa.products   );

  } catch (error) {
    document.body.textContent = "ডেটা আনা যায়নি, আবার চেষ্টা করুন।";


  }

}

prom()

