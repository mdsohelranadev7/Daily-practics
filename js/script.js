

const ques = [
  {
    que: 'what is markup language',
    a: 'html',
    b: 'css',
    c: 'js',
    d: 'php',
    correct: 'a'
  },
  {

    que: 'where is form',
    a: 'dhaka',
    b: 'dinajpur',
    c: 'cumilla',
    d: 'rangput',
    correct: 'a'
  },
  {

    que: 'what is markup language',
    a: 'html',
    b: 'css',
    c: 'js',
    d: 'php',
    correct: 'a'
  }

]



let quesbox = document.getElementById("quesbox")
let next = document.getElementById("next")
let op = document.querySelectorAll(".op")



let current = 0

const loadfunction = () => {

  const data = ques[current]
  console.log(data);
  quesbox.innerText = `${current + 1}) ${data.que}`
  op[0].nextElementSibling.innerText = data.a
  op[1].nextElementSibling.innerText = data.b
  op[2].nextElementSibling.innerText = data.c
  op[3].nextElementSibling.innerText = data.d
}

const getans = () => {
  const ans = getanswer()
}


function getanswer() {
  op.forEach((s) => {
    if (s.checked) {
      console.log(s.value);
    }

  })

}




loadfunction()





const ls = async () => {
  const da = await fetch('https://dummyjson.com/products')

  const us = await da.json()

  console.log(us);
}


ls()

