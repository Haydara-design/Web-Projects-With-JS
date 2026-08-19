let inputs = document.querySelectorAll('input')

let image = document.createElement('img')
image.src = "images/icon-error.svg"

let ps = []
let errorMsg = ['First Name cannot be empty', 'Last Name cannot be empty', 'Looks like this is not an email', 'Password cannot be empty']
for (let i = 0; i < 4; i++) {
    ps.push(document.createElement('p'))
    ps[i].innerText = errorMsg[i]
    ps[i].classList.add('appear')
    ps[i].classList.add('error-msg')
}


document.forms[0].onsubmit = function (e) {
    let value = []
    for (let i = 0; i < 4; i++) {
        value.push(inputs[i].value)
        inputs[i].classList.add('appear')
    }

    if (value.some((ele) => ele === '')) {
        for (let i = 0; i < 4; i++) {
            if (value[i] === '') {
                inputs[i].classList.remove('fade')
                inputs[i].classList.add('empty')
                inputs[i].after(ps[i])
                inputs[i].style.cssText = 'border-color: hsl(0, 100%, 74%);'
            }
            else {
                inputs[i].classList.add('no-background')
                inputs[i].style.cssText = 'border-color: hsl(246, 25%, 77%, 0.2);'
                ps[i].classList.add('fade')
                setTimeout(() => { ps[i].style.display = 'none' }, 400);
                setTimeout(() => { inputs[i].classList.remove('empty') }, 400);
            }

        }

        e.preventDefault()
    }


}