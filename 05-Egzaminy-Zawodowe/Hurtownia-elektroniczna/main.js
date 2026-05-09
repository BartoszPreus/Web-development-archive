
let id_zamowienia = 0;


function braki() {
    const wiersze = document.querySelectorAll('tr');
    for (let i = 1; i < wiersze.length; i++) {
        let komorka = wiersze[i].cells[2];
        // console.log(komorka.textContent)
        if (komorka.textContent == '0') {
            console.log(komorka.textContent);
            // let zmienna = 'red'
            komorka.style.backgroundColor = 'red';
            // nasz_wiersz.Set.backgroundColor = 'red'
        }
        else if (komorka.textContent >= 1 && komorka.textContent <= 5) {
            komorka.style.backgroundColor = 'yellow';
            // nasz_wiersz.Set.backgroundColor = 'yellow'
        } 
        else {
            komorka.style.backgroundColor = 'Honeydew';
            // nasz_wiersz.Set.backgroundColor = 'Honeydew'
        }
    }
    
}



function aktualizacja(index) {
    const wiersze = document.querySelectorAll('tr');
    let nowa = prompt('Podaj nową ilość: ')
    console.log(nowa);
    var aktualny_wiersz = wiersze[index];
    console.log(aktualny_wiersz);
    let wartosc = aktualny_wiersz.cells[2];
    console.log(aktualny_wiersz.cells[2]);
    wartosc.textContent = nowa;
    braki();

}

function zamowienie(index) {
    var wiersz = document.querySelectorAll('tr');
    let nazwa_produktu = wiersz[index].cells[0].textContent;
    alert(`Zamówienie nr: ${id_zamowienia} Produkt: ${nazwa_produktu}`);
    id_zamowienia += 1;
}

braki();