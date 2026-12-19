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


let timerdisplay = document.getElementById("timerdisplay")
let start = document.getElementById("start")
let stop = document.getElementById("stop")
let reset = document.getElementById("reset")

let min = 0
let sec = 0
let mili = 0
let timerid;

let isrunning = false


function sp() {
  timerid = setInterval(() => {
    st()

  }, 10)



}


function st() {
  mili++
  if (mili == 100) {
    sec++
    mili = 0
    if (sec == 60) {
      sec = 0
      min++
    }
  }
  let m = min < 10 ? `0${min}` : `${min}`
  let s = sec < 10 ? `0${sec}` : `${sec}`
  let mi = mili < 10 ? `0${mili}` : `${mili}`


  timerdisplay.textContent = `${m}:${s}:${mi} `

  return `${m}:${s}:${mi}`
}



start.addEventListener("click", () => {

  if (isrunning) return
  isrunning = true

  sp()

})

stop.addEventListener("click", () => {
  clearInterval(timerid)
  isrunning = false

})


reset.addEventListener("click", () => {

  clearInterval(timerid)
  isrunning = false
  min = sec = mili = 0
  timerdisplay.textContent = "00:00:00"

})






let day = document.getElementById("day")
let hour = document.getElementById("hour")
let minit = document.getElementById("min")
let secoun = document.getElementById("sec")

let days = 3




let s = Math.min(days / 4)
console.log(s);




function ap() {

  const aa = async(() => {

    const da = aw

  })

}


let finalresult = document.getElementById("finalresult")
let re = document.getElementById("re")

let result = 50
finalresult.addEventListener("click", () => {


  if (result >= 80) {
    console.log("A+");

  } else if (result >= 70) {
    console.log("A");
  }
  else if (result >= 60) {
    console.log("B");
  }
  else if (result >= 50) {
    console.log("C");
  }
  else if (result >= 33) {
    console.log("D");
  }
  else if (result >= 100) {
    console.log("your number is not allowed");
  }

  else {
    console.log("F");
  }



  re.textContent = result



})


const aa = [10, 25, 5, 80, 45];
let ala = aa[0]

for (let i = 0; i < aa.length; i++) {
  if (aa[i] < ala) {
    ala = aa[i]
  }


}


console.log(ala);


le