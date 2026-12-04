let first = document.getElementById('first')
let second = document.getElementById('second')

function change() {
    let random = first.value
    first.value = second.value
    second.value = random

}

let a = document.getElementById('a')
let b = document.getElementById('b')
let c = document.getElementById('c')
let netice = document.getElementById('netice')

function result() {
    let cem = +a.value + +b.value + +c.value
    let hasil = a.value * b.value * c.value
    let orta = (+a.value + +b.value + +c.value) / 3
    netice.innerHTML = `CEM:${cem} <br> Hasil:${hasil} <br>  ORTA:${orta}`
}