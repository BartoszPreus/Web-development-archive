
const formek = document.getElementById("form");
const inputUczniow = document.getElementById("liczba_u");
const inputWycieczki = document.getElementById("dlugosc_w");
const inputNoclegu = document.getElementById("koszt_za_noc");
const inputWyzywienia = document.getElementById("koszt_wyzywienia");
const inputAutokaru = document.getElementById("calosciowy_autokar");
const inputDofinansowania = document.getElementById("dofinansowanie");
const inputZamoznosci = document.getElementById("zamoznosc");
const inputPrzycisk = document.getElementsByClassName("button");

const formekMessage = document.getElementsByClassName("form-message");

formek.addEventListener("submit", e => {
    e.preventDefault();
    let formErrors = [];
    //-------------------------
    //2 etap - sprawdzamy poszczególne pola gdy ktoś chce wysłać formularz
    //-------------------------
    if (inputUczniow.value < 5 || inputUczniow.value > 3000 ) {
        formErrors.push("Wypełnij poprawnie pole z ilością uczniów (WSKAZÓWKA: Wartość nie może być mniejsza niż 5 lub większe od 3000)");
    }
    if (inputWycieczki.value < 1 || inputWycieczki.value > 365) {
        formErrors.push("Wypełnij poprawnie pole z ilością uczniów (WSKAZÓWKA: Wartość nie może być mniejsza niż 1 lub większe od 365)");
    }
    if (inputNoclegu.value < 10 || inputNoclegu.value > 1000) {
        formErrors.push("Wypełnij poprawnie pole z ilością uczniów (WSKAZÓWKA: Wartość nie może być mniejsza niż 10 lub większe od 1000)");
    }
    if (inputWyzywienia.value < 10 || inputWyzywienia.value > 100) {
        formErrors.push("Wypełnij poprawnie pole z ilością uczniów (WSKAZÓWKA: Wartość nie może być mniejsza niż 10 lub większe od 100)");
    }
    if (inputAutokaru.value < 800 || inputAutokaru.value > 438000) {
        formErrors.push("Wypełnij poprawnie pole z ilością uczniów (WSKAZÓWKA: Wartość nie może być mniejsza niż 800 lub większe od 438000)");
    }
    if (inputDofinansowania.value < 0 || inputDofinansowania.value > 10000) {
        formErrors.push("Wypełnij poprawnie pole z ilością uczniów (WSKAZÓWKA: Wartość nie może być mniejsza niż 0 lub większe od 10000)");
    }
    if (inputZamoznosci.value < 0 || inputZamoznosci.value > 10000) {
        formErrors.push("Wypełnij poprawnie pole z ilością uczniów (WSKAZÓWKA: Wartość nie może być mniejsza niż 0 lub większe od 10000)");
    }
    if (!formErrors.length) {
    LiczbaLudzi = parseInt(document.getElementById("liczba_u").value) + (Math.ceil((document.getElementById("liczba_u").value) / 15))
    KosztNoclegu = (document.getElementById("koszt_za_noc").value) * ((document.getElementById("dlugosc_w").value) - 1)
    KosztWyzywienia = (document.getElementById("koszt_wyzywienia").value) * (document.getElementById("dlugosc_w").value)
    var Portfel = parseFloat(document.getElementById("zamoznosc").value)
    var klasa = ""    
    var sponsor = parseFloat((LiczbaLudzi * KosztWyzywienia) + (LiczbaLudzi * KosztNoclegu) + (parseInt(document.getElementById("calosciowy_autokar").value))) / (parseInt(document.getElementById("liczba_u").value))-(parseFloat(document.getElementById("zamoznosc").value))
        if ((parseFloat((LiczbaLudzi * KosztWyzywienia) + (LiczbaLudzi * KosztNoclegu) + (parseInt(document.getElementById("calosciowy_autokar").value))) / (parseInt(document.getElementById("liczba_u").value)))>Portfel) {
            klasa = "czerwona"
        }
        else {
            klasa = "zielona"
        }
        
    document.body.innerHTML = 
        `
        <div id="wyniczek">
            <table id="tabeleczka">
            <tr>
                <th>Dane</th><th>[zł]</th>
            </tr>
                <tr>
                    <td>liczba uczniów</td><td>${document.getElementById("liczba_u").value}</td>
                </tr>
                <tr>
                    <td>liczba opiekunów</td><td>${Math.ceil((document.getElementById("liczba_u").value) / 15)}</td>
                </tr>
                <tr>
                    <td>Długość wycieczki (w dniach)</td><td>${document.getElementById("dlugosc_w").value}</td>
                </tr>
                <tr>
                    <td>Koszt noclegu (za 1-ną noc)</td><td>${document.getElementById("koszt_za_noc").value}</td>
                </tr>
                <tr>
                    <td>Koszt wyżywienia (za 1 dzień)</td><td>${document.getElementById("koszt_wyzywienia").value}</td>
                </tr>
                <tr>
                    <td>Całościowy kosz wynajmu autokaru</td><td>${document.getElementById("calosciowy_autokar").value}</td>
                </tr>
                <tr>
                    <td>Wysokość dofinansowania z komitetu rodzicielskiego</td><td>${document.getElementById("dofinansowanie").value}</td>
                </tr>
                <tr>
                    <td>Cena za jednego ucznia (jednostkowy koszt CAŁEJ wycieczki)</td><td>${((LiczbaLudzi * KosztWyzywienia) + (LiczbaLudzi * KosztNoclegu) + (parseInt(document.getElementById("calosciowy_autokar").value))) / (parseInt(document.getElementById("liczba_u").value))}</td>
                </tr>
                <tr>
                    <td>Cena za jednego ucznia z dofinansowaniem (jednostkowy koszt CAŁEJ wycieczki)</td><td>${parseFloat(((LiczbaLudzi * KosztWyzywienia) + (LiczbaLudzi * KosztNoclegu) + (parseInt(inputAutokaru.value)) - (parseFloat(inputDofinansowania.value))) / (parseInt(document.getElementById("liczba_u").value)))}</td>
                </tr>
                <tr>
                    <td>Cena za całą grupę osób (całościowy koszt wycieczki)</td><td>${(LiczbaLudzi * KosztWyzywienia) + (LiczbaLudzi * KosztNoclegu) + (parseInt(document.getElementById("calosciowy_autokar").value))}</td>
                </tr>
                <tr>
                    <td>Cena za całą grupę osób z dofinansowaniem (całościowy koszt wycieczki)</td><td>${parseFloat((LiczbaLudzi * KosztWyzywienia) + (LiczbaLudzi * KosztNoclegu) + (parseInt(document.getElementById("calosciowy_autokar").value)) - (parseFloat(document.getElementById("dofinansowanie").value)))}</td>
                </tr>
                <tr>
                    <td>Portfel</td><td class="${klasa}">${parseFloat(document.getElementById("zamoznosc").value)}</td>
                </tr>
                <tr>
                    <td>Ewentualny sponsor musi dopłacić</td><td>${sponsor}</td>
                </tr>
        </div>
        `   
    }
    else {
    //jeżeli jednak są jakieś błędy...
    formekMessage.innerHTML = `
        <h3 class="form-error-title">Przed wysłaniem proszę poprawić błędy:</h3>
        <ul class="form-error-list">
            ${formErrors.map(el => `<li>${el}</li>`).join("")}
        </ul>
    `;
    console.log(klasa)
}});


