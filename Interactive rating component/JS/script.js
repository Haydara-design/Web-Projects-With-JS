let lis = document.querySelectorAll('li')
let value = ''
lis.forEach(function (ele) {
    ele.onclick = function () {
        lis.forEach(function (e) {
            e.classList.remove('show')
        })
        this.classList.add('show')
        value = this.innerText
        console.log(value)
    }
}
)

let containerDiv = document.createElement('div')
let picDiv = document.createElement('div')
let pic = document.createElement('img')
let specialP = document.createElement('p')
let textDiv = document.createElement('div')
let h3 = document.createElement('h3')
let textP = document.createElement('p')




containerDiv.classList.add('container', 'center', 'anime')
textDiv.classList.add('center')
specialP.classList.add('special')

pic.src = 'images/illustration-thank-you.svg'
picDiv.appendChild(pic)
containerDiv.appendChild(picDiv)

containerDiv.appendChild(specialP)
h3.innerText = 'Thank you!'
h3.style.cssText = 'margin-bottom: 0px;'
textDiv.appendChild(h3)
textP.innerText = `We appreciate you taking the time to give a rating.If you ever need more support, don't hesitate to get in touch!`;
textP.style.cssText = 'text-align:center'
textDiv.appendChild(textP)
containerDiv.appendChild(textDiv)


let oldContainer = document.querySelector('.container')
let btn = document.querySelector('button')
btn.onclick = function () {
    if (value !== '') {
        specialP.innerText = `You selected ${value} out of 5`
        oldContainer.classList.add('hidden')
        // setTimeout(() => { oldContainer.style.cssText = 'display: none;' }, 500);
        setTimeout(() => { document.body.appendChild(containerDiv) }, 500);
    }


}