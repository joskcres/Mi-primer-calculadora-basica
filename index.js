const botones = document.querySelectorAll('.btn')
const input = document.querySelector('.input')
const borrar = document.querySelector('.borrar')
let prueba = ''
let resultado = 0
let numeros = []
botones.forEach(num => {
    num.addEventListener('click', (event) => {
        input.value+=num.textContent
        if(event.target.classList.contains('suma')){
            console.log('a')
        }else  if(event.target.classList.contains('resta')){
            console.log('resta')
        }else  if(event.target.classList.contains('multiplicar')){
            console.log('multiplicar')
        }else  if(event.target.classList.contains('dividir')){
            console.log('dividir')
        }
    })
})
