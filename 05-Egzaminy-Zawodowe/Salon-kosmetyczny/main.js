function funkcja() {
    piling = document.getElementById('piling')
    maska = document.getElementById('maska')
    masaz = document.getElementById('masaz')
    regulacja = document.getElementById('regulacja')
    wynik = document.getElementById('wynik')
    let cena = 0;
    if (piling.checked) {
        cena+=45
    }
    if (maska.checked) {
        cena+=30
    }
    if (masaz.checked) {
        cena+=20
    }
    if (regulacja.checked) {
        cena+=5
    }
    wynik.innerHTML = `<p>${cena}</p>`;
}