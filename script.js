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

let ad=document.getElementById('ad')
let soyad=document.getElementById('soyad')
let yas=document.getElementById('yas')
let email=document.getElementById('email')
let universitet=document.getElementById('universitet')
let ixtisas=document.getElementById('ixtisas')
let ad1=document.getElementById('ad1')
let soyad1=document.getElementById('soyad1')
let yas1=document.getElementById('yas1')
let email1=document.getElementById('email1')
let universitet1=document.getElementById('universitet1')
let ixtisas1=document.getElementById('ixtisas1')

function gonder(){
    ad1.innerHTML=`AD: ${ad.value}`
    soyad1.innerHTML=`SOYAD: ${soyad.value}`
    yas1.innerHTML=`YAS: ${yas.value}`
    email1.innerHTML=`EMAIL: ${email.value}`
    universitet1.innerHTML=`UNIVERSITET: ${universitet.value}`
    ixtisas1.innerHTML=`IXTISAS: ${ixtisas.value}`
}