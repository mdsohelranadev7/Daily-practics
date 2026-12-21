let input = document.getElementById("input")
let add = document.getElementById("add")
let removeall = document.getElementById("removeall")
let ul = document.getElementById("ul")



function aa() {

  let inp = input.value

  let li = document.createElement("li")
  let del = document.createElement("button")
  del.innerText = "delete"

  li.textContent = inp + " "

  li.appendChild(del)
  ul.appendChild(li)
  del.addEventListener("click", (s) => {



    li.remove()

  })

  s.re
}

function delall() {
  

 
}



