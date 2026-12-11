let display = document.getElementById("display")
let inc = document.getElementById("inc")
let dec = document.getElementById("dec")

count = 0

inc.addEventListener("click", () => {

  display.textContent = ++count
  if (count >= 5) {
    inc.style.opacity = "0.5"
    dec.style.opacity = "1 "
    inc.disabled = true
    dec.disabled = false
    inc.style.cursor = "not-allowed"
  } else {
    dec.style.opacity = "1"
    dec.disabled = false
  }

})

dec.addEventListener("click", () => {
  if (count > 0) {
    display.textContent = --count

  }

  if (count < 0) {
    dec.style.opacity = "0.5"
    dec.disabled = true
    inc.disabled = false
    inc.style.opacity = "1"
  } else {
    inc.disabled = false;
    inc.style.opacity = "1";
    inc.style.cursor = "pointer"
  }
})



let inp = document.getElementById("inp")
let add = document.getElementById("add")
let dlt = document.getElementById("dlt")
let ul = document.getElementById("ul")

add.addEventListener("click", () => {

  let i = inp.value

  if (inp.value.trim() === "") {
    alert("plase enter input")
  }
  else {
    let li = document.createElement("li")

    let checkbox = document.createElement("input")
    checkbox.type = "checkbox"



    let span = document.createElement("span")
    span.textContent = i

    let button = document.createElement("button")
    button.textContent = "delete"
    button.style.color = 'red'

    li.append(checkbox, span, button,)
    ul.appendChild(li)
    inp.value = ""

    button.addEventListener("click", () => {
      li.remove()
    })
    checkbox.addEventListener("change", () => {
      span.style.textDecoration = checkbox.checked ? "line-through" : " none"
    })
  }
})

dlt.addEventListener("click", () => {
  let s = ul.querySelectorAll('input[type="checkbox"]:checked')
  s.forEach((e) => {
    e.closest("li").remove()
  })

})
