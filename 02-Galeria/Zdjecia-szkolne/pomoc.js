const ZDJECIE = document.querySelectorAll(".zdjatko img");
const ZOOM = document.querySelector(".zoom");
const ZOOM_CLOSE = document.querySelector(".zoom_close");
const ZOOM_IMG = document.querySelector(".zoom_img");
const AROOW_LEFT = document.querySelector(".zoom_arrow--left");
const AROOW_RIGHT = document.querySelector(".zoom_arrow--right");

let bierzacyIndexObrazka;

const showNextImg = () => {
    if (bierzacyIndexObrazka === ZDJECIE.length - 1) {
        bierzacyIndexObrazka = 0;
    }
    else { 
        bierzacyIndexObrazka += 1;
    }
    ZOOM_IMG.src = ZDJECIE[bierzacyIndexObrazka].src;
}

const showPreviousImg = () => {
    if (bierzacyIndexObrazka === 0) {
        bierzacyIndexObrazka = ZDJECIE.length - 1;
    }
    else {
        bierzacyIndexObrazka -= 1;
    }
    ZOOM_IMG.src = ZDJECIE[bierzacyIndexObrazka].src;
};

const zamkniecieIMG = () => {
    ZOOM.classList.add("hidden"); //dodaje z klasy zoom dodatkowy wyraz hidden
};

//NASZYM ZADANIEM JEST USTAWIANIE DODAWANIA I SCIAGANIA Z KLASY ZOOM SLOWKA "HIDDEN"


ZDJECIE.forEach((zdjatko, index) => {
    zdjatko.addEventListener("click", (e) => {
        ZOOM.classList.remove("hidden"); //usuwamy z klasy zoom dodatkowy wyraz hidden
        // console.log(e) wyswietla nam wlasciwosci elementu
        ZOOM_IMG.src = e.target.src //nadajemy sciezke wyswietlanego obrazka poprzez pobranie jej z elementu klikanego
        bierzacyIndexObrazka = index
    });
});

ZOOM_CLOSE.addEventListener("click", zamkniecieIMG);

AROOW_RIGHT.addEventListener("click", showNextImg);

AROOW_LEFT.addEventListener("click", showPreviousImg);

//PRZECHODZENIE DO NASTEPNEGO ZDJECIA PRZYCISKIEM "PRAWEJ STRZALKI"
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.keyCode === 39) {
        //są to właściwości konkretnego przycisku jakie odbiera przeglądarka po ich wciśnięciu
        showNextImg();
    }
});

//PRZECHODZENIE DO POPRZEDNIEGO ZDJECIA PRZYCISKIEM "PRAWEJ STRZALKI"
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.keyCode === 37) {
        //są to właściwości konkretnego przycisku jakie odbiera przeglądarka po ich wciśnięciu
        showPreviousImg();
    }
});

//ZAMYKANIE POWIEKSZONEGO ZDJECIA PRZYCISKIEM "ESCAPE"
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" || e.keyCode === 27) {
        zamkniecieIMG();
    }
});



//WYŚWIETLANIE INFORMACJI O DANYM PRZYCISKU
// document.addEventListener("keydown", (e) => {
//     console.log(e);
// })