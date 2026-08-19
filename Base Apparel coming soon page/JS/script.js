regex = /\w+@\w+\.\w+/i
let input = document.querySelector('[type="text"]')

let pSymbol = document.createElement('p')
let pText = document.createElement('p')

pSymbol.innerText = '!'
pText.innerText = 'Please provide a valid email'

pSymbol.classList.add('appear')
pSymbol.classList.add('error')
pText.classList.add('appear')
pText.style.cssText = 'margin: 5px 20px; color: hsl(0, 93%, 68%)'

document.forms[0].onsubmit = function (e) {
    let value = input.value
    if (value.match(regex)) {
        console.log(value + '55')
        input.value = ''
    }

    else {
        document.forms[0].appendChild(pText)
        document.forms[0].appendChild(pSymbol)
        input.style.cssText = 'border-color: hsl(0, 93%, 68%);'
        e.preventDefault()
    }

}
