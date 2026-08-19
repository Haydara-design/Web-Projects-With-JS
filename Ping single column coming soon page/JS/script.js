let regex = /\w+@\w+\.\w+/i;
let input = document.querySelector('input')

let p = document.createElement('p')
p.innerText = 'Please provide a valid email address'
p.classList.add('error')
p.classList.add('appear')

document.forms[0].onsubmit = function (e) {

    let value = input.value
    if (!value.match(regex)) {
        e.preventDefault()
        document.forms[0].after(p)
        input.style.borderColor = 'hsl(354, 100%, 66%)'
        input.style.outlineColor = 'hsl(354, 100%, 66%)'
    }
}