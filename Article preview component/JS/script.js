let share = document.querySelector('i')
let oldShareContainer = document.querySelector('.image')
let bottom = document.querySelector('.bottom')
let c = document.querySelector('.container')
let bolean = false

let facebook = document.createElement('i');
facebook.className = "fa-brands fa-square-facebook";

let twiter = document.createElement('i');
twiter.className = "fa-brands fa-twitter";

let pintrest = document.createElement('i');
pintrest.className = "fa-brands fa-pinterest";

let shareContainer = document.createElement('div')
let shareP = document.createElement('p')
shareP.innerText = 'SHARE'
shareContainer.classList.add('share')
shareContainer.classList.add('fade')

let div = document.createElement('div')
div.appendChild(shareP)
div.appendChild(facebook)
div.appendChild(twiter)
div.appendChild(pintrest)
shareContainer.appendChild(div)
div.style.cssText = 'display:flex;align-items: center'

share.onclick = function (e) {
    e.stopPropagation()
    shareContainer.classList.remove('fade-left')
    if (window.matchMedia('(min-width: 400px)').matches) {
        shareContainer.classList.add('share-posi')
        oldShareContainer.appendChild(shareContainer)
        share.style.cssText = 'background-color: hsl(214, 17%, 51%);color: white;transition: 0.4s;'
        bolean = true
    }
    else {
        shareContainer.classList.remove('share-posi')
        bottom.classList.add('fade-left')
        setTimeout(() => { bottom.style.cssText = 'display: none;' }, 400);
        setTimeout(() => {
            shareContainer.appendChild(share)
            c.appendChild(shareContainer)
            share.style.cssText = 'background-color: hsl(214, 17%, 51%);color: white;transition: 0.4s;'
        }, 400);
        bolean = true
    }
}
document.addEventListener('click', () => {
    if (window.matchMedia('(min-width: 400px)').matches) {

        if (bolean) {
            shareContainer.classList.add('fade-left')
            setTimeout(() => {
                shareContainer.classList.remove('share-posi')
                if (oldShareContainer.contains(shareContainer))
                    oldShareContainer.removeChild(shareContainer)
                share.style.cssText = 'background-color: hsl(212, 23%, 69%,0.2);color: black;transition: 0.4s;'
            }, 400)
        }
    }
    else {
        if (bolean) {
            shareContainer.classList.add('fade-left')
            bottom.classList.remove('fade-left')
            bottom.classList.add('fade')
            share.style.cssText = 'background-color: hsl(212, 23%, 69%,0.2);color: black;transition: 0.4s;'
            oldShareContainer.appendChild(share)
            setTimeout(() => { bottom.style.cssText = 'display: flex;' }, 400);
            setTimeout(() => {
                if (c.contains(shareContainer))
                    c.removeChild(shareContainer)
            }, 400);
        }
    }
})