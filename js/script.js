let input = document.getElementById("input")
let add = document.getElementById("add")
let removeall = document.getElementById("removeall")
let ul = document.getElementById("ul")



function aa() {

  let inp = input.value.trim()

  let li = document.createElement("li")
  let del = document.createElement("button")
  del.innerText = "delete"

  li.textContent = inp + " "

  li.appendChild(del)
  ul.appendChild(li)
  del.addEventListener("click", (s) => {

    li.remove()


  })
  input.value = ""


}

input.addEventListener("keydown", (w) => {
  if (w.key === "Enter")
    aa()
})

function delall() {
  ul.replaceChildren()


}



let ar = [1, 3, 2, 3, 4, 3, 4, 5, 2, 5]
let ne = []


let sa = ar.filter((s) => {
  if (!ne.includes(s)) {
    ne.push(s)
    return true
  }
  else {
    return false
  }

})

console.log(sa);


let ka = [2, 5, 9, 9, 4, 8, 4, 5]

let n = []

let ow = ka.forEach((s) => {
  if (!n.includes(s)) {
    n.push(s)
  }

})

console.log(n);



let iw = [2, 5, 9, 9, 4, 8, 4, 5];

let q = []

iw.filter((s) => {
  if (!q.includes(s)) {
    q.splice(s)
  }

})

console.log(q);


let int = document.getElementById("int")
let copy = document.getElementById("copy")
let color = document.getElementById("color")
let bg = document.getElementById("bg")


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

copy.addEventListener("click", () => {
  navigator.clipboard.writeText(int.value)
  
  copy.textContent = "copied"
  setTimeout(() => {
    
    copy.textContent = "copy"
}, 1000);





})