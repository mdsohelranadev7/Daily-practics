// let timer = document.getElementById("timer")
// let start = document.getElementById("start")
// let stop = document.getElementById("stop")
// let reset = document.getElementById("reset")

// let mili = 0
// let sec = 0
// let min = 0


// function dis() {
//   mili++
//   if (mili == 100) {
//     mili = 0
//     sec++
//     if (sec == 60) {
//       sec = 0
//       min++
//     }
//   }

//   let mins = String(min).padStart(2, "0")
//   let secs = String(sec).padStart(2, "0")
//   let milis = String(mili).padStart(2, "0")


//   timer.textContent = `${mins}:${secs}:${milis}`
// }

// let kd = null
// function saa() {
//   if (kd !== null) {
//     clearInterval(kd)
//   }

//   kd = setInterval(() => {
//     dis()
//   }, 10);

// }

// start.addEventListener("click", () => {
//   saa()
// })

// stop.addEventListener("click", () => {
//   clearInterval(kd)

// })

// reset.addEventListener("click", () => {
//   timer.textContent = "00:00:00"
//   min = sec = mili = 0
//   clearInterval(kd)

// })




// let input = document.getElementById("input")
// let vl = document.querySelectorAll(".vl")

// input.addEventListener("input", () => {

//   let sk = input.value.toLowerCase().trim()


//   vl.forEach((e) => {
//     let sks = e.dataset.s

//     if (sks.includes(sk)) {

//       e.style.display = "block"

//     } else {
//       e.style.display = "none"
//     }
//   })
// })


// let inp = document.getElementById("inp")
// let add = document.getElementById("add")
// let dlt = document.getElementById("delete")
// let ul = document.getElementById("ul")


// add.addEventListener("click", () => {
//   let i = inp.value


//   li = document.createElement("li")
//   bu = document.createElement("button")

//   bu.textContent = "edit"


//   li.textContent = i + " "
//   li.appendChild(bu)
//   ul.appendChild(li)

//   inp.value = ""

// })


// let name = "sohel"

// let ak = name.split("").reverse().join("")
// console.log(ak);


// let s = [2, 6, 8, 9, 10]

// let largest = s[0]

// for (let i = 1; i < s.length; i++) {

//   if (s[i] > largest) {
//     largest = s[i]
//   }


// }

// console.log(largest);


// let a = [2, 5, 9]

// let aa = Math.max(...a)
// console.log(aa);


// let ala = [2, 5, 15, 8, 16]

// let ki = ala.map((s) => {
//   if (s % 2) {
//     console.log("odd");
//   }
//   else {
//     console.log("even");
//   }

// })

// console.log(ki);




// let display = document.getElementById("display")
// let start = document.getElementById("start")
// let stop = document.getElementById("stop")
// let reset = document.getElementById("reset")

// let min = 0
// let sec = 0
// let mili = 0
// let timerid = null


// function ss() {
//   if (timerid !== null) {
//     clearInterval(timerid)
//   }

//   timerid = setInterval(() => {
//     display.innerHTML = timer()

//   }, 10)


// }





// function timer() {
//   mili++

//   if (mili == 100) {
//     sec++
//     mili = 0
//     if (sec == 60) {
//       min++
//       sec = 0
//     }

//   }

//   let m = String(min).padStart(2, "0")
//   let s = String(sec).padStart(2, "0")
//   let mi = String(mili).padStart(2, "0")

//   return `${m}:${s}:${mi}`

// }


// start.addEventListener("click", () => {

//   ss()
// })


// stop.addEventListener("click", () => {
//   clearInterval(timerid)

// })

// reset.addEventListener("click", () => {
//   display.innerHTML = "00:00:00"
//   clearInterval(timerid)
//   min = sec = mili = 0

// })

let input = document.getElementById("input")
let add = document.getElementById("add")
let del = document.getElementById("delete")
let ul = document.getElementById("ul")

add.addEventListener("click", () => {
  let s = input.value

  const li = document.createElement("li")
  const button = document.createElement("button")
  const checkbox = document.createElement("input")
  const span = document.createElement("span")
  const edit = document.createElement("edit")

  edit.textContent = "Edit"
  edit.className = "sl"
  span.textContent = s
  checkbox.type = "checkbox"
  button.textContent = "del"
  button.className = "helo"

  li.append(checkbox, span, edit, button)

  ul.appendChild(li)
  input.value = ""



  button.addEventListener("click", () => {
    li.remove()

  })

  edit.addEventListener("click", () => {
    if (edit.textContent === "Edit") {

      span.contentEditable = "true"
      span.focus()
      edit.textContent = "save"

    } else {
      span.contentEditable = "false"
      edit.textContent = "Edit"

    }


  })



})

del.addEventListener("click", () => {
  const ssss = ul.querySelectorAll("input[type ='checkbox']:checked")

  ssss.forEach((ss) => {
    ss.parentElement.remove()
  })



})



for (let i = 0; i < 21; i++) {
  if (i % 2 == 0) {
    console.log("even", i);

  } else {
    console.log("odd", i);
  }


}


let sohel = [23, 14, 32, 75, 83, 93,]

let s = sohel.slice(2)
console.log(s);

console.log(sohel);