const anchors = document.querySelectorAll('a[href*="#"]')

for (let anchor of anchors) {
    anchor.addEventListener('click', (e) => {
        e.preventDefault()
        const blockId = anchor.getAttribute('href')
        document.querySelector('' + blockId).scrollIntoView({
            behavior: "smooth",
            block: "start"
        })
    })
}

const aboutBtnArray = document.querySelectorAll(".about-btn");

function updateActiveButton(activeButton) {
    aboutBtnArray.forEach((btn) => {
        if (btn === activeButton) {
            btn.classList.add("active");
            window.location.href = activeButton.dataset.href;
        } else {
            btn.classList.remove("active");
        }
    });
}

aboutBtnArray.forEach((btn) => {
    btn.addEventListener('click', function() {
        updateActiveButton(btn);
    });
});