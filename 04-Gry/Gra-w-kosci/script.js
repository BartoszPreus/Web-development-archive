

function changeImage(element, newImage) {
  element.src = newImage; // Zmiana źródła obrazka po najechaniu myszką lub opuszczeniu myszki
}

function losujLiczbe(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const min = 1;
const max = 6;

pek = document.getElementById("pek")

const komorka1 = document.querySelector(".jedyneczka");
const komorka2 = document.querySelector(".dwojeczka");
const komorka3 = document.querySelector(".trojeczka");
const komorka4 = document.querySelector(".czworeczka");
const komorka5 = document.querySelector(".piateczka");
const komorka6 = document.querySelector(".szosteczka");

var kontent = ''

var ile1 = 0, ile2 = 0, ile3 = 0, ile4 = 0, ile5 = 0, ile6 = 0

przycisk = document.getElementById('przycisk')
function losujLiczbe(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

pozycjonowanie = document.getElementById('pozycjonowanie')

licznik = 0
function swapImage(el) {
    losowaLiczba = losujLiczbe(1, 6)
    nowy = `./kostka${losowaLiczba}.jpg`
    el.src = nowy
  pozycjonowanie.style.visibility = 'visible'
  przycisk.style.visibility = 'visible'
    licznik += 1
    pek.innerHTML = `<p>${licznik})</p>`;
    const table = document.getElementById("tabelka");

    // Pobierz ilość kolumn w pierwszym wierszu (nagłówki)
    const numCols = table.rows[0].cells.length;

    // Iteruj przez każdy wiersz i dodaj nową komórkę z nagłówkiem i danymi
    const newCell1 = table.rows[0].insertCell(numCols);
    const newCell2 = table.rows[1].insertCell(numCols);
    newCell1.textContent = licznik;
    newCell2.textContent = losowaLiczba;


    if (licznik >= 11) {
        for (let i = 0; i < table.rows.length; i++) {
            table.rows[i].deleteCell(1);
        }
  }
    switch (losowaLiczba) {
    case 1:
        ile1 += 1
        komorka1.textContent = ile1;
      break;
    case 2:
        ile2 += 1
        komorka2.textContent = ile2;
      break;
    case 3:
        ile3 += 1
        komorka3.textContent = ile3;
      break;
    case 4:
        ile4 += 1
        komorka4.textContent = ile4;
      break;
    case 5:
        ile5 += 1
        komorka5.textContent = ile5;
      break;
    case 6:
        ile6 += 1
        komorka6.textContent = ile6;
      break;
    default:
      console.log("Zmienna jest spoza zakresu od 1 do 6");
  }

  var statystyki2 = document.getElementById('statystyki2')
  
  kontent+=`<br><br><hr class="pozioma-linia">${statystyki2}`

}

let historie = document.getElementById('historie')
let tekstPrzycisku = "Pokaż historie";
przycisk.textContent = tekstPrzycisku;

przycisk.addEventListener("click", function () {
  // Zmieniamy tekst przycisku na inny
  if (tekstPrzycisku === "Pokaż historie") {
    tekstPrzycisku = "Schowaj historie";
    przycisk.textContent = tekstPrzycisku;
    historie.style.visibility = 'visible'
  } else {
    tekstPrzycisku = "Pokaż historie";
    przycisk.textContent = tekstPrzycisku;
    historie.style.visibility = 'hidden'
    historie.textContent = kontent

  }
});
