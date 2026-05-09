var nowa = document.getElementById("nowa");
var pass = document.getElementById("pass");
const wyniczki = document.getElementById('wyniczki')
const wynik1 = document.getElementById('wynik1')
const wynik2 = document.getElementById('wynik2')
var lewy = document.getElementById('lewy')
var prawy = document.getElementById('prawy')
var kontener = document.getElementById('kontener')
let zliczajka = 1;
function losujZnak() {
// 2-10, A,J,K,Q
  const znaki = [2, 3, 4, 5, 6, 7, 8, 9, 10, "A", "J", "K", "Q"];
  const losowyIndeks = Math.floor(Math.random() * znaki.length);
  return znaki[losowyIndeks];
}

function losujFrazy() {
// karo,kier,pik,trefl
  const frazy = ["karo", "kier", "pik", "trefl"];
  const losowyIndeks = Math.floor(Math.random() * frazy.length);
  return frazy[losowyIndeks];
}
let losowana = 0;
function losujCyfre() {
  const losowaLiczba = Math.random();
  const cyfra = Math.round(losowaLiczba);
  return cyfra;
}

let liczajka1 = 20;
let liczajka2 = 10;
let liczajka3 = 20;
let liczajka4 = 10;
let zliczanieNas = 0;
let zliczanieNas2 = 0;
var pomocnicza = 1;

var tablica_sciezek = []

function funkcyja() {

    //BLOK LEWY CALOSC
    pass.disabled = false; // Włącz drugi przycisk
    const losowanyZnak = losujZnak();
    const losowanyRodzaj = losujFrazy();
    const sciezka = losowanyZnak + losowanyRodzaj + ".png";
    tablica_sciezek.push(sciezka);

    //LEWY
    if (Number.isInteger(losowanyZnak)) {
        zliczanieNas += losowanyZnak;
    }
    else {
        if (losowanyZnak === "A") {
            zliczanieNas += 11;
        }
        if (losowanyZnak === "K") {
            zliczanieNas += 4;
        }
        if (losowanyZnak === "Q") {
            zliczanieNas += 3;
        }
        if (losowanyZnak === "J") {
            zliczanieNas += 2;
        }
    }

    const nowyObrazek = document.createElement("img");
    nowyObrazek.src = "52/" + sciezka;

    nowyObrazek.style.marginLeft = `${liczajka1}px`;
    nowyObrazek.style.marginTop = `${liczajka2}px`;
    nowyObrazek.classList.add("jedyneczki");
    if (liczajka1 < 284) {
        liczajka1 += 24;
        liczajka2 += 5;
        lewy.appendChild(nowyObrazek);
    }
    // PRZEGARANA
    if (liczajka1 == 284) {
        liczajka1 += 24;
        liczajka2 += 5;
        lewy.appendChild(nowyObrazek);
        nowa.disabled = true;
        pass.disabled = true;
    }
    console.log(zliczanieNas, typeof (zliczanieNas))
    // PRZEGARANA
    if (zliczanieNas > 21) {
        nowa.disabled = true;
        pass.disabled = true;
        console.log(zliczanieNas2)
        for (let j = 0; j < 3; j++) {
            losowanyZnak2 = losujZnak();
            losowanyRodzaj2 = losujFrazy();      
            calosc = losowanyZnak2 + losowanyRodzaj2 + ".png";
            for (let i = 0; i < tablica_sciezek.length; i++) {
                while (tablica_sciezek[i]==calosc) {
                    losowanyZnak2 = losujZnak(); 
                    losowanyRodzaj2 = losujFrazy();
                    calosc = losowanyZnak2 + losowanyRodzaj2 + ".png";
                    // calosc = pomoc3;
                }
            }    
            if (Number.isInteger(losowanyZnak2)) {
                zliczanieNas2 += losowanyZnak2;
            }
            else {
                if (losowanyZnak2 === "A") {
                    zliczanieNas2 += 11;
                }
                if (losowanyZnak2 === "K") {
                    zliczanieNas2 += 4;
                }
                if (losowanyZnak2 === "Q") {
                    zliczanieNas2 += 3;
                }
                if (losowanyZnak2 === "J") {
                    zliczanieNas2 += 2;
                }
            }            
                
            
            tabelka.push(calosc)

            const nowyObrazek2 = document.createElement("img");
            nowyObrazek2.src = "52/" + calosc;
            nowyObrazek2.style.marginLeft = `${liczajka3}px`;
            nowyObrazek2.style.marginTop = `${liczajka4}px`;
            nowyObrazek2.classList.add("dwojeczki");
            if (liczajka3 < 284) {
                liczajka3 += 24;
                liczajka4 += 5;
                prawy.appendChild(nowyObrazek2);
            }
        }
        console.log(zliczanieNas2)
        console.log(wybor)
        if (zliczanieNas2<15) {
            wybor = 1;
        }    
        while (zliczanieNas2 < 20 && wybor == 1) { //MOZE SIE KIEROWAC TYM ZE MOZE WYLOSOWAC DWOJKE EWENTUALNIE
            if (zliczanieNas2<15) {
                wybor = 1;
            }
            else {
                wybor = losujCyfre();
            }
            losowanyZnak2 = losujZnak();
            losowanyRodzaj2 = losujFrazy();      
            calosc = losowanyZnak2 + losowanyRodzaj2 + ".png";   


            if (Number.isInteger(losowanyZnak2)) {
                zliczanieNas2 += losowanyZnak2;
            }
            else {
                if (losowanyZnak2 === "A") {
                    zliczanieNas2 += 11;
                }
                if (losowanyZnak2 === "K") {
                    zliczanieNas2 += 4;
                }
                if (losowanyZnak2 === "Q") {
                    zliczanieNas2 += 3;
                }
                if (losowanyZnak2 === "J") {
                    zliczanieNas2 += 2;
                }
            }   

            const nowyObrazek2 = document.createElement("img");
            nowyObrazek2.src = "52/" + calosc;
            nowyObrazek2.style.marginLeft = `${liczajka3}px`;
            nowyObrazek2.style.marginTop = `${liczajka4}px`;
            nowyObrazek2.classList.add("dwojeczki");
            if (liczajka3 < 284) {
                liczajka3 += 24;
                liczajka4 += 5;
                prawy.appendChild(nowyObrazek2);
            }
            tabelka.push(calosc)
        }
        console.log(`Liczba bota: ${zliczanieNas2}`)
        console.log(tabelka)
        console.log(tablica_sciezek)
        wynik1.textContent = `Twoje punkty ${zliczanieNas}`
        wynik2.textContent = `Punkty oponenta: ${zliczanieNas2}`
        let inpucior = document.getElementById('inpucior');
        let gracz = document.getElementById('gracz');
        let cpu = document.getElementById('cpu');

        if (zliczanieNas<21) {
            wynik1.style.color = 'green';
            wynik1.style.backgroundColor = 'white';
        }
        if (zliczanieNas==21) {
            wynik1.style.backgroundColor = 'green';
            wynik1.style.color = 'black';
            gracz.innerHTML += '<img id="oko" src="./oczko.png" alt="oczko">';
            gracz.style.visibility = 'visible';

        }
        if (zliczanieNas>21) {
            wynik1.style.color = 'red';
            wynik1.style.backgroundColor = 'white';
        }

        if (zliczanieNas2<21) {
            wynik2.style.color = 'green';
            wynik2.style.backgroundColor = 'white';
        }
        if (zliczanieNas2==21) {
            wynik2.style.backgroundColor = 'green';
            wynik2.style.color = 'black';
            cpu.innerHTML += '<img id="oko" src="./oczko.png" alt="oczko">';
            cpu.style.visibility = 'visible';

        }
        if (zliczanieNas2>21) {
            wynik2.style.color = 'red';
            wynik2.style.backgroundColor = 'white';
        }

        const podawajka = document.getElementById('podawajka');
        podawajka.innerHTML = `<p><b>Podsumowanie rundy: ${zliczajka} <b></p>`;
        podawajka.innerHTML += '<br>';
        const currentValue = parseInt(inpucior.value);
        console.log(inpucior.value)
        // Określamy, która wartość jest większa
        if (zliczanieNas > zliczanieNas2) {
            if (zliczanieNas < 22) {
                // WYGRAL UZYTKOWNIK
                inpucior.value = (currentValue - 1).toString();
                podawajka.innerHTML += 'Wygrałeś!';
            }
            else {
                if (zliczanieNas2 < 22) {
                    // WYGRAL CPU
                    inpucior.value = (currentValue + 1).toString();
                    podawajka.innerHTML += 'Wygrał oponent';
                }
                else {
                    // OBOJE PRZEGRALI -> nie rozstrzygniete
                    podawajka.innerHTML += 'Potyczka nie została rozstrzygnięta';
                }
            }
        }

        if (zliczanieNas == zliczanieNas2) {
            if (zliczanieNas < 22) {
                // remis
                podawajka.innerHTML += 'REMIS';
            }
            else {
                // OBOJE PRZEGRALI -> nie rozstrzygniete
                podawajka.innerHTML += 'Potyczka nie została rozstrzygnięta';
            }
        }

        if (zliczanieNas2 > zliczanieNas) {
            if (zliczanieNas2 < 22) {
                // WYGRAL CPU
                podawajka.innerHTML += 'Wygrał oponent';
                inpucior.value = (currentValue + 1).toString();
            }
            else {
                if (zliczanieNas < 22) {
                    // WYGRAL UZYTKOWNIK
                    podawajka.innerHTML += 'Wygrałeś!';
                    inpucior.value = (currentValue - 1).toString();
                }
                else {
                    // OBOJE PRZEGRALI -> nie rozstrzygniete
                    podawajka.innerHTML += 'Potyczka nie została rozstrzygnięta';
                }
            }
        }
        console.log(inpucior.value)
        const resetButton = document.getElementById('resetButton');
        resetButton.style.visibility = 'visible';
        resetButton.addEventListener('click', resetRound);


        if (inpucior.value == 21) {
            resetButton.style.visibility = 'hidden';
            podawajka.style.lineHeight = 'normal';
            podawajka.innerHTML = `<p id="pepe"><b>Koniec gry<br>Ostatecznie pokonała cię bezduszna maszyna ;( w ${zliczajka} <br>rundach.</b></p>`;
        }
        if (inpucior.value == 1) {
            resetButton.style.visibility = 'hidden';
            podawajka.style.lineHeight = 'normal';
            podawajka.innerHTML = `<p id="pepe"><b>Koniec gry<br>Ostatecznie wygrałeś z bezduszną maszyną :) w ${zliczajka} <br>rundach!!!</b></p>`;
        }
        

    }

    
    if (zliczanieNas == 21) {
        nowa.disabled = true;
        pass.disabled = true;
        console.log(zliczanieNas2)
        for (let j = 0; j < 3; j++) {
            losowanyZnak2 = losujZnak();
            losowanyRodzaj2 = losujFrazy();      
            calosc = losowanyZnak2 + losowanyRodzaj2 + ".png";
            for (let i = 0; i < tablica_sciezek.length; i++) {
                while (tablica_sciezek[i]==calosc) {
                    losowanyZnak2 = losujZnak(); 
                    losowanyRodzaj2 = losujFrazy();
                    calosc = losowanyZnak2 + losowanyRodzaj2 + ".png";
                    // calosc = pomoc3;
                }
            }    
            if (Number.isInteger(losowanyZnak2)) {
                zliczanieNas2 += losowanyZnak2;
            }
            else {
                if (losowanyZnak2 === "A") {
                    zliczanieNas2 += 11;
                }
                if (losowanyZnak2 === "K") {
                    zliczanieNas2 += 4;
                }
                if (losowanyZnak2 === "Q") {
                    zliczanieNas2 += 3;
                }
                if (losowanyZnak2 === "J") {
                    zliczanieNas2 += 2;
                }
            }                       
            tabelka.push(calosc)

            const nowyObrazek2 = document.createElement("img");
            nowyObrazek2.src = "52/" + calosc;
            nowyObrazek2.style.marginLeft = `${liczajka3}px`;
            nowyObrazek2.style.marginTop = `${liczajka4}px`;
            nowyObrazek2.classList.add("dwojeczki");
            if (liczajka3 < 284) {
                liczajka3 += 24;
                liczajka4 += 5;
                prawy.appendChild(nowyObrazek2);
            }
        }
        console.log(zliczanieNas2)
        console.log(wybor)
        if (zliczanieNas2<15) {
            wybor = 1;
        }    
        while (zliczanieNas2 < 20 && wybor == 1) { //MOZE SIE KIEROWAC TYM ZE MOZE WYLOSOWAC DWOJKE EWENTUALNIE
            if (zliczanieNas2<15) {
                wybor = 1;
            }
            else {
                wybor = losujCyfre();
            }
            losowanyZnak2 = losujZnak();
            losowanyRodzaj2 = losujFrazy();      
            calosc = losowanyZnak2 + losowanyRodzaj2 + ".png";   


            if (Number.isInteger(losowanyZnak2)) {
                zliczanieNas2 += losowanyZnak2;
            }
            else {
                if (losowanyZnak2 === "A") {
                    zliczanieNas2 += 11;
                }
                if (losowanyZnak2 === "K") {
                    zliczanieNas2 += 4;
                }
                if (losowanyZnak2 === "Q") {
                    zliczanieNas2 += 3;
                }
                if (losowanyZnak2 === "J") {
                    zliczanieNas2 += 2;
                }
            }   

            const nowyObrazek2 = document.createElement("img");
            nowyObrazek2.src = "52/" + calosc;
            nowyObrazek2.style.marginLeft = `${liczajka3}px`;
            nowyObrazek2.style.marginTop = `${liczajka4}px`;
            nowyObrazek2.classList.add("dwojeczki");
            if (liczajka3 < 284) {
                liczajka3 += 24;
                liczajka4 += 5;
                prawy.appendChild(nowyObrazek2);
            }
            tabelka.push(calosc)
        }
        console.log(`Liczba bota: ${zliczanieNas2}`)
        console.log(tabelka)
        console.log(tablica_sciezek)
        wynik1.textContent = `Twoje punkty ${zliczanieNas}`
        wynik2.textContent = `Punkty oponenta: ${zliczanieNas2}`
        let inpucior = document.getElementById('inpucior');

        if (zliczanieNas<21) {
            wynik1.style.color = 'green';
            wynik1.style.backgroundColor = 'white';
        }
        if (zliczanieNas==21) {
            wynik1.style.backgroundColor = 'green';
            wynik1.style.color = 'black';
            gracz.innerHTML += '<img id="oko" src="./oczko.png" alt="oczko">';
            gracz.style.visibility = 'visible';

        }
        if (zliczanieNas>21) {
            wynik1.style.color = 'red';
            wynik1.style.backgroundColor = 'white';
        }

        if (zliczanieNas2<21) {
            wynik2.style.color = 'green';
            wynik2.style.backgroundColor = 'white';
        }
        if (zliczanieNas2==21) {
            wynik2.style.backgroundColor = 'green';
            wynik2.style.color = 'black';
            cpu.innerHTML += '<img id="oko" src="./oczko.png" alt="oczko">';
            cpu.style.visibility = 'visible';

        }
        if (zliczanieNas2>21) {
            wynik2.style.color = 'red';
            wynik2.style.backgroundColor = 'white';
        }
        
        // let zliczajka = 1;
        const podawajka = document.getElementById('podawajka');
        
    podawajka.innerHTML = `<p><b>Podsumowanie rundy: ${zliczajka}<b></p>`;
    podawajka.innerHTML += '<br>';
    const currentValue = parseInt(inpucior.value);
    console.log(inpucior.value)
    // Określamy, która wartość jest większa
    if (zliczanieNas > zliczanieNas2) {
        if (zliczanieNas < 22) {
            // WYGRAL UZYTKOWNIK
            inpucior.value = (currentValue - 1).toString();
            podawajka.innerHTML += 'Wygrałeś!';
        }
        else {
            if (zliczanieNas2 < 22) {
                // WYGRAL CPU
                inpucior.value = (currentValue + 1).toString();
                podawajka.innerHTML += 'Wygrał oponent';
            }
            else {
                // OBOJE PRZEGRALI -> nie rozstrzygniete
                podawajka.innerHTML += 'Potyczka nie została rozstrzygnięta';
            }
        }
    }

    if (zliczanieNas == zliczanieNas2) {
        if (zliczanieNas < 22) {
            // remis
            podawajka.innerHTML += 'REMIS';
        }
        else {
            // OBOJE PRZEGRALI -> nie rozstrzygniete
            podawajka.innerHTML += 'Potyczka nie została rozstrzygnięta';
        }
    }

    if (zliczanieNas2 > zliczanieNas) {
        if (zliczanieNas2 < 22) {
            // WYGRAL CPU
            podawajka.innerHTML += 'Wygrał oponent';
            inpucior.value = (currentValue + 1).toString();
        }
        else {
            if (zliczanieNas < 22) {
                // WYGRAL UZYTKOWNIK
                podawajka.innerHTML += 'Wygrałeś!';
                inpucior.value = (currentValue - 1).toString();
            }
            else {
                // OBOJE PRZEGRALI -> nie rozstrzygniete
                podawajka.innerHTML += 'Potyczka nie została rozstrzygnięta';
            }
        }
    }
    console.log(inpucior.value)
    const resetButton = document.getElementById('resetButton');
    resetButton.style.visibility = 'visible';
    resetButton.addEventListener('click', resetRound);
 
    // Funkcja resetująca rundę gry

    }

    if (inpucior.value == 21) {
        resetButton.style.visibility = 'hidden';
        podawajka.style.lineHeight = 'normal';
        podawajka.innerHTML = `<p id="pepe"><b>Koniec gry<br>Ostatecznie pokonała cię bezduszna maszyna ;( w ${zliczajka} <br>rundach.</b></p>`;
    }
    if (inpucior.value == 1) {
        resetButton.style.visibility = 'hidden';
        podawajka.style.lineHeight = 'normal';
        podawajka.innerHTML = `<p id="pepe"><b>Koniec gry<br>Ostatecznie wygrałeś z bezduszną maszyną :) w ${zliczajka} <br>rundach!!!</b></p>`;
    }
}
// ZNACZNIK DUZEJ FUNCKJI ZOSTAW
    
function resetRound() {
    const jedyneczki = lewy.getElementsByClassName('jedyneczki');
    const dwojeczki = prawy.getElementsByClassName('dwojeczki');
    for (let i = jedyneczki.length - 1; i >= 0; i--) {
        lewy.removeChild(jedyneczki[i]);
    }
    for (let j = dwojeczki.length - 1; j >= 0; j--) {
        prawy.removeChild(dwojeczki[j]);
    }
    wynik1.innerHTML = ''; 
    wynik2.innerHTML = ''; 
    podawajka.innerHTML = ''; 
    resetButton.style.visibility = 'hidden';
    zliczanieNas = 0;
    zliczanieNas2 = 0;
    nowa.disabled = false;
    pass.disabled = false;
    liczajka1 = 20;
    liczajka2 = 10;
    liczajka3 = 20;
    liczajka4 = 10;
}


function iloscKart() {
  return Math.floor(Math.random() * 3) + 1; // Losowa ilość kart z zakresu <1-3>
}

let wybor = losujCyfre();

var ilosc = iloscKart();

function funkcyja2() {
    nowa.disabled = true;
    pass.disabled = true;
    wynik1.textContent = `Twoje punkty ${zliczanieNas} Punkty oponenta: ${zliczanieNas2}</p>`
    wynik2.textContent = `Twoje punkty ${zliczanieNas} Punkty oponenta: ${zliczanieNas2}</p>`
}


var calosc, losowanyZnak2, losowanyRodzaj2, pomoc1, pomoc2, pomoc3;
let pierwszeKlikniecie = true;
let tabelka = [];


document.getElementById("pass").addEventListener("click", function () {
    console.log(zliczanieNas2)
    for (let j = 0; j < 3; j++) {
        losowanyZnak2 = losujZnak();
        losowanyRodzaj2 = losujFrazy();
        calosc = losowanyZnak2 + losowanyRodzaj2 + ".png";
        for (let i = 0; i < tablica_sciezek.length; i++) {
            while (tablica_sciezek[i] == calosc) {
                losowanyZnak2 = losujZnak();
                losowanyRodzaj2 = losujFrazy();
                calosc = losowanyZnak2 + losowanyRodzaj2 + ".png";
                // calosc = pomoc3;
            }
        }
        if (Number.isInteger(losowanyZnak2)) {
            zliczanieNas2 += losowanyZnak2;
        }
        else {
            if (losowanyZnak2 === "A") {
                zliczanieNas2 += 11;
            }
            if (losowanyZnak2 === "K") {
                zliczanieNas2 += 4;
            }
            if (losowanyZnak2 === "Q") {
                zliczanieNas2 += 3;
            }
            if (losowanyZnak2 === "J") {
                zliczanieNas2 += 2;
            }
        }
            
        
        tabelka.push(calosc)

        const nowyObrazek2 = document.createElement("img");
        nowyObrazek2.src = "52/" + calosc;
        nowyObrazek2.style.marginLeft = `${liczajka3}px`;
        nowyObrazek2.style.marginTop = `${liczajka4}px`;
        nowyObrazek2.classList.add("dwojeczki");
        if (liczajka3 < 284) {
            liczajka3 += 24;
            liczajka4 += 5;
            prawy.appendChild(nowyObrazek2);
        }
    }
    console.log(zliczanieNas2)
    console.log(wybor)
    if (zliczanieNas2 < 15) {
        wybor = 1;
    }
    while (zliczanieNas2 < 20 && wybor == 1) { //MOZE SIE KIEROWAC TYM ZE MOZE WYLOSOWAC DWOJKE EWENTUALNIE
        if (zliczanieNas2 < 15) {
            wybor = 1;
        }
        else {
            wybor = losujCyfre();
        }
        losowanyZnak2 = losujZnak();
        losowanyRodzaj2 = losujFrazy();
        calosc = losowanyZnak2 + losowanyRodzaj2 + ".png";


        if (Number.isInteger(losowanyZnak2)) {
            zliczanieNas2 += losowanyZnak2;
        }
        else {
            if (losowanyZnak2 === "A") {
                zliczanieNas2 += 11;
            }
            if (losowanyZnak2 === "K") {
                zliczanieNas2 += 4;
            }
            if (losowanyZnak2 === "Q") {
                zliczanieNas2 += 3;
            }
            if (losowanyZnak2 === "J") {
                zliczanieNas2 += 2;
            }
        }

        const nowyObrazek2 = document.createElement("img");
        nowyObrazek2.src = "52/" + calosc;
        nowyObrazek2.style.marginLeft = `${liczajka3}px`;
        nowyObrazek2.style.marginTop = `${liczajka4}px`;
        nowyObrazek2.classList.add("dwojeczki");
        if (liczajka3 < 284) {
            liczajka3 += 24;
            liczajka4 += 5;
            prawy.appendChild(nowyObrazek2);
        }
        tabelka.push(calosc)
    }
    console.log(`Liczba bota: ${zliczanieNas2}`)
    console.log(tabelka)
    console.log(tablica_sciezek)
    console.log('wykonuje sie')
    console.log(pierwszeKlikniecie)
    wynik1.textContent = `Twoje punkty ${zliczanieNas}`
    wynik2.textContent = `Punkty oponenta: ${zliczanieNas2}`
    
    if (zliczanieNas < 21) {
        wynik1.style.color = 'green';
        wynik1.style.backgroundColor = 'white';
    }
    if (zliczanieNas == 21) {
        wynik1.style.backgroundColor = 'green';
        wynik1.style.color = 'black';
        gracz.innerHTML += '<img id="oko" src="./oczko.png" alt="oczko">';
        gracz.style.visibility = 'visible';

    }
    if (zliczanieNas > 21) {
        wynik1.style.color = 'red';
        wynik1.style.backgroundColor = 'white';
    }

    if (zliczanieNas2 < 21) {
        wynik2.style.color = 'green';
        wynik2.style.backgroundColor = 'white';
    }
    if (zliczanieNas2 == 21) {
        wynik2.style.backgroundColor = 'green';
        wynik2.style.color = 'black';
        cpu.innerHTML += '<img id="oko" src="./oczko.png" alt="oczko">';
        cpu.style.visibility = 'visible';

    }
    if (zliczanieNas2 > 21) {
        wynik2.style.color = 'red';
        wynik2.style.backgroundColor = 'white';
    }
    

    if (pierwszeKlikniecie) {
        pierwszeKlikniecie = false;
    }
    
    pierwszeKlikniecie = false; // Ustaw flagę na false, aby nie wykonywać tego bloku kodu ponownie
    const podawajka = document.getElementById('podawajka');
    podawajka.innerHTML = `<p><b>Podsumowanie rundy: ${zliczajka}<b></p>`;
    podawajka.innerHTML += '<br>';
    const currentValue = parseInt(inpucior.value);
    console.log(inpucior.value)
    // Określamy, która wartość jest większa
    if (zliczanieNas > zliczanieNas2) {
        if (zliczanieNas < 22) {
            // WYGRAL UZYTKOWNIK
            inpucior.value = (currentValue - 1).toString();
            podawajka.innerHTML += 'Wygrałeś!';
        }
        else {
            if (zliczanieNas2 < 22) {
                // WYGRAL CPU
                inpucior.value = (currentValue + 1).toString();
                podawajka.innerHTML += 'Wygrał oponent';
            }
            else {
                // OBOJE PRZEGRALI -> nie rozstrzygniete
                podawajka.innerHTML += 'Potyczka nie została rozstrzygnięta';
            }
        }
    }

    if (zliczanieNas == zliczanieNas2) {
        if (zliczanieNas < 22) {
            // remis
            podawajka.innerHTML += 'REMIS';
        }
        else {
            // OBOJE PRZEGRALI -> nie rozstrzygniete
            podawajka.innerHTML += 'Potyczka nie została rozstrzygnięta';
        }
    }

    if (zliczanieNas2 > zliczanieNas) {
        if (zliczanieNas2 < 22) {
            // WYGRAL CPU
            podawajka.innerHTML += 'Wygrał oponent';
            inpucior.value = (currentValue + 1).toString();
        }
        else {
            if (zliczanieNas < 22) {
                // WYGRAL UZYTKOWNIK
                podawajka.innerHTML += 'Wygrałeś!';
                inpucior.value = (currentValue - 1).toString();
            }
            else {
                // OBOJE PRZEGRALI -> nie rozstrzygniete
                podawajka.innerHTML += 'Potyczka nie została rozstrzygnięta';
            }
        }
    }
    console.log(inpucior.value)
    const resetButton = document.getElementById('resetButton');
    resetButton.style.visibility = 'visible';
    resetButton.addEventListener('click', resetRound);

    if (inpucior.value == 21) {
        resetButton.style.visibility = 'hidden';
        podawajka.style.lineHeight = 'normal';
        podawajka.innerHTML = `<p id="pepe"><b>Koniec gry<br>Ostatecznie pokonała cię bezduszna maszyna ;( w ${zliczajka} <br>rundach.</b></p>`;
    }
    if (inpucior.value == 1) {
        resetButton.style.visibility = 'hidden';
        podawajka.style.lineHeight = 'normal';
        podawajka.innerHTML = `<p id="pepe"><b>Koniec gry<br>Ostatecznie wygrałeś z bezduszną maszyną :) w ${zliczajka} <br>rundach!!!</b></p>`;
    }


   // ZNAK FUNKCJI 
  }); 
// ZNAK FUNKCJI
    
function resetRound() {
    const jedyneczki = lewy.getElementsByClassName('jedyneczki');
    const dwojeczki = prawy.getElementsByClassName('dwojeczki');
    for (let i = jedyneczki.length - 1; i >= 0; i--) {
        lewy.removeChild(jedyneczki[i]);
    }
    for (let j = dwojeczki.length - 1; j >= 0; j--) {
        prawy.removeChild(dwojeczki[j]);
    }
    wynik1.innerHTML = ''; 
    wynik2.innerHTML = ''; 
    podawajka.innerHTML = ''; 
    resetButton.style.visibility = 'hidden';
    zliczanieNas = 0;
    zliczanieNas2 = 0;
    nowa.disabled = false;
    pass.disabled = false;
    liczajka1 = 20;
    liczajka2 = 10;
    liczajka3 = 20;
    liczajka4 = 10;
    zliczajka += 1;
}