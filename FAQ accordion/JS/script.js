say = console.log
imgs = document.querySelectorAll('[src="images/icon-plus.svg"]')
divs = document.querySelectorAll('.text')
ps = document.querySelectorAll('.ques p')

// for (let i = 0; i < 4; i++) {
//     imgs[i].onclick = function () {
//         divs[i].classList.toggle('show')
//         if (divs[i].classList.contains('show'))
//             imgs[i].src = "images/icon-minus.svg"
//         else
//             imgs[i].src = "images/icon-plus.svg"
//     }
//     ps[i].onclick = function () {
//         divs[i].classList.toggle('show')
//         if (divs[i].classList.contains('show'))
//             imgs[i].src = "images/icon-minus.svg"
//         else
//             imgs[i].src = "images/icon-plus.svg"
//     }
// }
imgs.forEach(function (ele) {
    ele.onclick = function () {
        imgs.forEach(img => img.src = "images/icon-plus.svg")
        divs.forEach(e => {
            if (e.getAttribute('data-src') === ele.getAttribute('data-src'))
                e.classList.toggle('show')
            else
                e.classList.remove('show')

            if (e.classList.contains('show'))
                ele.src = "images/icon-minus.svg"
        })
    }
});

ps.forEach(function (ele) {
    ele.onclick = function () {
        imgs.forEach(img => img.src = "images/icon-plus.svg")
        divs.forEach(e => {
            if (e.getAttribute('data-src') === ele.getAttribute('data-src'))
                e.classList.toggle('show')
            else
                e.classList.remove('show')

            if (e.classList.contains('show')) {
                imgs.forEach(img => {
                    if (img.getAttribute('data-src') === ele.getAttribute('data-src'))
                        img.src = "images/icon-minus.svg"
                })
            }

        })
    }
});
