$(document).ready(function() {
    function initializeSlider() {
        $(".next-btn").off("click").on("click", function() {
            var currentImage = $(".slide.curry");
            var currentImageIndex = currentImage.index();
            var nextImageIndex = currentImageIndex + 1;
            var nextImage = $(".slide").eq(nextImageIndex);

            currentImage.fadeOut(1000, function() {
                currentImage.removeClass("curry");
                $(this).css("display", "none");

                if (nextImageIndex >= $(".slide").length) {
                    nextImage = $(".slide").eq(0);
                }

                nextImage.css("display", "flex");
                nextImage.fadeIn(1000);
                nextImage.addClass("curry");
            });
        });

        $(".prev-btn").off("click").on("click", function() {
            var currentImage = $(".slide.curry");
            var currentImageIndex = currentImage.index();
            var prevImageIndex = currentImageIndex - 1;
            var prevImage = $(".slide").eq(prevImageIndex);

            currentImage.fadeOut(1000, function() {
            currentImage.removeClass("curry");
            $(this).css("display", "none");

            if (prevImageIndex < 0) {
                prevImage = $(".slide").eq($(".slide").length - 1);
            }

            prevImage.css("display", "flex");
            prevImage.fadeIn(1000);
            prevImage.addClass("curry");
        });
    });
}

initializeSlider();

const receptionBtn = document.querySelector(".header__container-btn");

receptionBtn.addEventListener('click', function() {
    window.location.href = "http://localhost:8080/reception";
});

const sectionFirstBtn = document.querySelector(".sectionFirst-btn");
const sectionFirstBtnClose = document.querySelector(".sectionFirst-btnClose");
const wordDirectorContainer = document.querySelector(".wordDirector__container");
const overlay = document.querySelector(".overlay");

sectionFirstBtn.addEventListener('click', function() {
    wordDirectorContainer.style.display = "flex";
    overlay.style.display = "block";
});

sectionFirstBtnClose.addEventListener('click', function() {
    wordDirectorContainer.style.display = "none";
    overlay.style.display = "none";
});

const aboutOpenBtn = document.querySelector(".about-link");
const aboutCloseBtn = document.querySelector(".about-close");
const infoAboutContainer = document.querySelector(".infoAbout__container");

aboutOpenBtn.addEventListener('click', function() {
    infoAboutContainer.style.display = "flex";
    overlay.style.display = "block";
});

aboutCloseBtn.addEventListener('click', function() {
    infoAboutContainer.style.display = "none";
    overlay.style.display = "none";
});

let newsBtn = document.querySelector(".news-btn");
let announcementsBtn = document.querySelector(".announcements-btn");
let sectionSecondContainer = document.querySelector(".sectionSecond__container");

function updateButtonStyles(activeBtn, inactiveBtn) {
    activeBtn.style.backgroundColor = "#FFFCF3";
    activeBtn.style.color = "#6C918B";
    inactiveBtn.style.background = "transparent";
    inactiveBtn.style.border = "3px solid #FFFCF3";
    inactiveBtn.style.color = "#FFFCF3";
}

function updateContent(content) {
    sectionSecondContainer.innerHTML = content;
    initializeSlider();
}

announcementsBtn.addEventListener('click', function() {
    updateButtonStyles(announcementsBtn, newsBtn);
    updateContent('<h5 class="announcements-title">Анонсы не добавлены</h5>');
});

newsBtn.addEventListener('click', function() {
        updateButtonStyles(newsBtn, announcementsBtn);
        updateContent(`
            <div class="prev__container">
                <button class="slider-btn prev -btn"><</button>
            </div>
            <div class="slider__container">
                <div class="slide curry">
                    <div class="card karamell__card">
                        <img src="/images/karamell.svg" alt="Карамель">
                        <p class="date">07.11.2024 12:21:00</p>
                        <h3 class="card-title">Фестиваль «Карамель»</h3>
                        <button class="card-btn">Подробнее</button>
                    </div>
                    <div class="card ticket__card">
                        <img src="/images/ticket1.svg" alt="Билет в будущее">
                        <p class="date">25.10.2024 13:35:00</p>
                        <h3 class="card-title">Билет в будущее</h3>
                        <button class="card-btn">Подробнее</button>
                    </div>
                    <div class="card ticketTwo__card">
                        <img src="/images/ticket2.svg" alt="Билет в будущее">
                        <p class="date">25.10.2024 13:32:00</p>
                        <h3 class="card-title">Билет в будущее</h3>
                        <button class="card-btn">Подробнее</button>
                    </div>
                </div>
                <div class="slide">
                    <div class="card karamell__card">
                        <img src="/images/karamell.svg" alt="Карамель">
                        <p class="date">07.11.2024 12:21:00</p>
                        <h3 class="card-title">Фестиваль «Карамель»</h3>
                        <button class="card-btn">Подробнее</button>
                    </div>
                </div>
            </div>
            <div class="next__container">
                <button class="slider-btn next-btn">></button>
            </div>
        `);
    });
});

const cardBtnArray = document.querySelectorAll(".card-btn");
const firstBtn = cardBtnArray[0];
const secondBtn = cardBtnArray[1];
const threedBtn = cardBtnArray[2];
const fourthBtn = cardBtnArray[3];

firstBtn.addEventListener('click', function() {
    window.location.href = "http://localhost:8080/newsPage";
});

secondBtn.addEventListener('click', function() {
    window.location.href = "http://localhost:8080/newsTwoPage";
});

threedBtn.addEventListener('click', function() {
    window.location.href = "http://localhost:8080/newsThreePage";
});

fourthBtn.addEventListener('click', function() {
    window.location.href = "http://localhost:8080/newsFourPage";
});

const sectionThreedCards = document.querySelectorAll(".sectionThreed__card");
const firstCard = sectionThreedCards[0];
const secondCard = sectionThreedCards[1];
const threedCard = sectionThreedCards[2];
const fourthCard = sectionThreedCards[3];
const fivethCard = sectionThreedCards[4];
const sixthCard = sectionThreedCards[5];

firstCard.addEventListener('click', function() {
    window.location.href = "http://localhost:8080/reception";
});

secondCard.addEventListener('click', function() {
    window.location.href = "https://t426768.sch.obrazovanie33.ru/upload/site_files/68/Приказ%20№%20088%20от%2005.07.2023%20г.%20%20Об%20организации%20образовательного%20процесса%20по%20основным%20общобразовательным%20программам%20в%202024-2025%20учебный%20год%20подпись.pdf";
});

threedCard.addEventListener('click', function() {
    window.location.href = "/documents";
});

fourthCard.addEventListener('click', function() {
    window.location.href = "/paid-services";
});

fivethCard.addEventListener('click', function() {
    window.location.href = "https://docs.google.com/forms/d/e/1FAIpQLSeBPKDA3yS0WNs8Pm1qw0fCjtrnIYl-MF7AF8LuKH52tGu96w/viewform";
});

sixthCard.addEventListener('click', function() {
    window.location.href = "#footer";
});

const sectionFivethBox = document.querySelectorAll(".sectionFiveth-box");
const firstBox = sectionFivethBox[0];
const secondBox = sectionFivethBox[1];
const threedBox = sectionFivethBox[2];
const fourthBox = sectionFivethBox[3];
const fivethBox = sectionFivethBox[4];
const sixthBox = sectionFivethBox[5];

firstBox.addEventListener('click', function() {
    window.location.href = "https://cloud.mail.ru/public/67Mv/jcFHDqDii";
});

secondBox.addEventListener('click', function() {
    window.location.href = "https://edu.gov.ru/?r=931256";
});

threedBox.addEventListener('click', function() {
    window.location.href = "https://onf.ru/pitanie";
});

fourthBox.addEventListener('click', function() {
    window.location.href = "https://vk.com/22schoolvld";
});

fivethBox.addEventListener('click', function() {
    window.location.href = "https://www.vladimir-city.ru/";
});

sixthBox.addEventListener('click', function() {
    window.location.href = "https://edu.vladimir-city.ru/";
});