function skrypt() {
    peeling = document.getElementById('peeling')
    maska = document.getElementById('maska')
    masaz = document.getElementById('masaz')
    makijaz = document.getElementById('makijaz')
    wynik = document.getElementById('wynik')
    let cena = 0;
    if (peeling.checked) {
        cena += 45
    }
    if (maska.checked) {
        cena += 30
    }
    if (masaz.checked) {
        cena += 20
    }
    if (makijaz.checked) {
        cena += 50
    }
    wynik.innerHTML = `<p>Cena zabiegów: ${cena}</p>`;
}



// do radio

function sprawdzZaznaczenie() {
    let inputZabiegi = document.querySelector('input[type="radio"][name="zabiegi"]');
    let wynik = document.getElementById('wynik');

    if (inputZabiegi && inputZabiegi.checked) {
        wynik.innerHTML = "<p>Input został zaznaczony.</p>";
    } else {
        wynik.innerHTML = "<p>Input nie został zaznaczony.</p>";
    }
}
