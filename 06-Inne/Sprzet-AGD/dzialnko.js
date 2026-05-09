    
firma1 = document.getElementsByName("firma")[0]
numer_seryjny1 = document.getElementsByName("numer_seryjny")[0]
rodzaj_robota1 = document.getElementsByName("rodzaj_robota")[0]
liczba_obrotów1 = document.getElementsByName("liczba_obrotów")[0]
dostępne_tryby_pracy1 = document.getElementsByName("dostępne_tryby_pracy")[0]
lacznosc_WIFI1 = document.getElementsByName("lacznosc_WIFI")[0]
szatkownica1 = document.getElementsByName("szatkownica")[0]
rozdzaj_wyswietlacza1 = document.getElementsByName("rozdzaj_wyswietlacza")[0]
ilosc_mieszadel1 = document.getElementsByName("ilosc_mieszadel")[0]
ilosc_ostrzy1 = document.getElementsByName("ilosc_ostrzy")[0]
psu1 = document.getElementsByName("psu")[0]
power1 = document.getElementsByName("power")[0]
typeDev1 = document.getElementsByName("typeDev")[0]
energyClass1 = document.getElementsByName("energyClass")[0]
mtbf1 = document.getElementsByName("MTBF")[0]
width1 = document.getElementsByName("width")[0]
height1 = document.getElementsByName("height")[0]
depth1 = document.getElementsByName("depth")[0]
weight1 = document.getElementsByName("weight")[0]
kolor1 = document.getElementsByName("kolor")[0]
voltage1 = document.getElementsByName("voltage")[0]


seria = document.getElementsByName("seria")[0]
reszta = document.getElementById('reszta')

reszta1 = `            <form onsubmit="przedstaw();return false">
                <label id="linijki">Napięcie
                    <input type="number" name="voltage" id="voltage" min="50" max="100" placeholder="60" value="60" disabled>
                </label>
                <br>
                <label id="linijki">MTBF w [h]
                    <input type="number" name="MTBF" id="MTBF" min="1000" max="10000" step="1000"  placeholder="5000" value="5000" disabled>
                </label>
                <br>
                <label id="linijki">Rodzaj robota
                    <select name="rodzaj_robota" id="rodzaj_robota">
                        <option value="Robot planetarny" selected>Robot Planetarny</option>
                        <option value="Robot Wielofunkcyjny">Robot Wielofunkcyjny</option>
                        <option value="Mikser">Mikser</option>
                        <option value="Malakser">Malakser</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Liczba obrotów
                    <select name="liczba_obrotów" id="liczba_obrotów">
                        <option value="1333" selected>1333</option>
                        <option value="2444">2444</option>
                        <option value="3556">3556</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Ilość Dostępnych trybów pracy
                    <input type="number" name="dostępne_tryby_pracy" id="dostępne_tryby_pracy" min="3" max="5" required>
                </label>
                <br>
                <label id="linijki">Łacznosc_WIFI
                    <select name="lacznosc_WIFI" id="lacznosc_WIFI" disabled>
                        <option value="TAK" selected>TAK</option>
                        <option value="NIE">NIE</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Szatkownica
                    <select name="szatkownica" id="szatkownica" disabled>
                        <option value="TAK" selected>TAK</option>
                        <option value="NIE">NIE</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Rodzaj wyświetlacza
                    <select name="rozdzaj_wyswietlacza" id="rozdzaj_wyswietlacza" disabled>
                        <option value="LCD" selected>LCD</option>
                        <option value="LED">LED</option>
                        <option value="ISP">ISP</option>
                    </select>
                </label>
                <br>
                <label id="linijki">ilosc_mieszadeł
                    <input type="number" name="ilosc_mieszadel" id="ilosc_mieszadel" min="1" max="3" required>
                </label>
                <br>
                <label id="linijki">ilosc_ostrzy
                    <input type="number" name="ilosc_ostrzy" id="ilosc_ostrzy" min="1" max="3" required>
                </label>
                <br>

                <label id="linijki">Wybierz swój zasilacz: 
                <select name="psu" id="psu" disabled>
                    <option value="1" selected>1 (AC)</option>
                    <option value="2">2 (DC)</option>
                </select>
                </label>
                <br>
                <label id="linijki">Moc urządzenia w [W]
                    <input type="number" name="power" id="power" min="50" max="200 placeholder="80" value="80" disabled>
                </label>
                <br>
                <label id="linijki">Typ urządzenia
                <select name="typeDev" id="typeDev" disabled>
                    <option value="Robot kuchenny" selected>Robot kuchenny</option>
                </select>
                </label>
                <br>
                <label id="linijki">Klasa energetyczna urządzenia
                <select name="energyClass" id="energyClass">
                    <option value="A+++">A+++</option>
                    <option value="A++">A++</option>
                    <option value="A+">A+</option>
                    <option value="A" selected>A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                    <option value="E">E</option>
                    <option value="F">F</option>
                    <option value="G">G</option>
                </select>
                </label>
                <br>
                <label id="linijki">MTBF
                    <select name="MTBF" id="MTBF" disabled>
                        <option value="1000">1000</option>
                        <option value="1500" selected>1500</option>
                        <option value="2000">2000</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Szerokość urządzenia [w cm]
                    <input type="number" name="width" id="width" min="15" max="40" step="25" required>
                </label>
                <br>
                <label id="linijki">Wysokość urządzenia [w cm]
                    <input type="number" name="height" id="height" min="25" max="50" step="25" required>
                </label>
                <br>
                <label id="linijki">glebokosc [w l]
                    <select name="depth" id="depth">
                        <option value="1" selected>1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Waga urządzenia
                    <input type="number" name="weight" id="weight" min="5" max="15" step="10" required>
                </label>
                <br>
                <label id="linijki">Kolor
                    <select name="kolor" id="kolor">
                        <option value="bialy">bialy</option>
                        <option value="szary">szary</option>
                        <option value="czarny">czarny</option>
                    </select>
                </label>

                <br><br>

                <input type="submit" value="Zatwierdź">`

        
reszta2 = `                <form onsubmit="przedstaw();return false">
                <label id="linijki">Napięcie
                    <input type="number" name="voltage" id="voltage" min="50" max="100" placeholder="70" value="70" disabled>
                </label>
                <br>
                <label id="linijki">MTBF w [h]
                    <input type="number" name="MTBF" id="MTBF" min="1000" max="10000" step="1000" value="6000" disabled placeholder="6000">
                </label>
                <br>
                <label id="linijki">Rodzaj robota
                    <select name="rodzaj_robota" id="rodzaj_robota">
                        <option value="Robot planetarny" selected>Robot Planetarny</option>
                        <option value="Robot Wielofunkcyjny">Robot Wielofunkcyjny</option>
                        <option value="Mikser">Mikser</option>
                        <option value="Malakser">Malakser</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Liczba obrotów
                    <select name="liczba_obrotów" id="liczba_obrotów">
                        <option value="1000" selected>1000</option>
                        <option value="2000">2000</option>
                        <option value="3000">3000</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Ilość Dostępnych trybów pracy
                    <input type="number" name="dostępne_tryby_pracy" id="dostępne_tryby_pracy" min="1" max="3" required>
                </label>
                <br>
                <label id="linijki">Łacznosc_WIFI
                    <select name="lacznosc_WIFI" id="lacznosc_WIFI" disabled>
                        <option value="TAK">TAK</option>
                        <option value="NIE" selected>NIE</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Szatkownica
                    <select name="szatkownica" id="szatkownica" disabled>
                        <option value="TAK" selected>TAK</option>
                        <option value="NIE">NIE</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Rodzaj wyświetlacza
                    <select name="rozdzaj_wyswietlacza" id="rozdzaj_wyswietlacza" disabled>
                        <option value="LCD">LCD</option>
                        <option value="LED" selected>LED</option>
                        <option value="ISP">ISP</option>
                    </select>
                </label>
                <br>
                <label id="linijki">ilosc_mieszadeł
                    <input type="number" name="ilosc_mieszadel" id="ilosc_mieszadel" min="1" max="3" required>
                </label>
                <br>
                <label id="linijki">ilosc_ostrzy
                    <input type="number" name="ilosc_ostrzy" id="ilosc_ostrzy" min="1" max="3" required>
                </label>
                <br>

                <label id="linijki">Wybierz swój zasilacz: 
                <select name="psu" id="psu" disabled>
                    <option value="1">1 (AC)</option>
                    <option value="2" selected>2 (DC)</option>
                </select>
                </label>
                <br>
                <label id="linijki">Moc urządzenia w [W]
                    <input type="number" name="power" id="power" min="50" max="200 placeholder="100" value="100" disabled>
                </label>
                <br>
                <label id="linijki">Typ urządzenia
                <select name="typeDev" id="typeDev" disabled>
                    <option value="Robot kuchenny" selected>Robot kuchenny</option>
                </select>
                </label>
                <br>
                <label id="linijki">Klasa energetyczna urządzenia
                <select name="energyClass" id="energyClass">
                    <option value="A+++">A+++</option>
                    <option value="A++" selected>A++</option>
                    <option value="A+">A+</option>
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                    <option value="E">E</option>
                    <option value="F">F</option>
                    <option value="G">G</option>
                </select>
                </label>
                <br>
                <label id="linijki">MTBF
                    <select name="MTBF" id="MTBF" disabled>
                        <option value="1000">1000</option>
                        <option value="1500">1500</option>
                        <option value="2000" selected>2000</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Szerokość urządzenia [w cm]
                    <input type="number" name="width" id="width" min="20" max="30" step="5" required>
                </label>
                <br>
                <label id="linijki">Wysokość urządzenia [w cm]
                    <input type="number" name="height" id="height" min="15" max="45" step="30" required>
                </label>
                <br>
                <label id="linijki">glebokosc [w l]
                    <select name="depth" id="depth">
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3" selected>3</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Waga urządzenia
                    <input type="number" name="weight" id="weight" min="5" max="15" step="10" required>
                </label>
                <br>
                <label id="linijki">Kolor
                    <select name="kolor" id="kolor">
                        <option value="bialy" selected>bialy</option>
                        <option value="czarny">czarny</option>
                    </select>
                </label>

                <br><br>

                <input type="submit" value="Zatwierdź">`



reszta3 = `                <form onsubmit="przedstaw();return false">
                <label id="linijki">Napięcie
                    <input type="number" name="voltage" id="voltage" min="50" max="100" placeholder="80" value="80" disabled>
                </label>
                <br>
                <label id="linijki">MTBF w [h]
                    <input type="number" name="MTBF" id="MTBF" min="1000" max="10000" step="1000" disabled placeholder="3000" value="3000">
                </label>
                <br>
                <label id="linijki">Rodzaj robota
                    <select name="rodzaj_robota" id="rodzaj_robota">
                        <option value="Robot planetarny" selected>Robot Planetarny</option>
                        <option value="Robot Wielofunkcyjny">Robot Wielofunkcyjny</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Liczba obrotów
                    <select name="liczba_obrotów" id="liczba_obrotów" disabled>
                        <option value="3000" selected>3000</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Ilość Dostępnych trybów pracy
                    <input type="number" name="dostępne_tryby_pracy" id="dostępne_tryby_pracy" min="2" max="4" required>
                </label>
                <br>
                <label id="linijki">Łacznosc_WIFI
                    <select name="lacznosc_WIFI" id="lacznosc_WIFI" disabled>
                        <option value="TAK" selected>TAK</option>
                        <option value="NIE">NIE</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Szatkownica
                    <select name="szatkownica" id="szatkownica" disabled>
                        <option value="TAK">TAK</option>
                        <option value="NIE" selected>NIE</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Rodzaj wyświetlacza
                    <select name="rozdzaj_wyswietlacza" id="rozdzaj_wyswietlacza" disabled>
                        <option value="ISP" selected>ISP</option>
                    </select>
                </label>
                <br>
                <label id="linijki">ilosc_mieszadeł
                    <input type="number" name="ilosc_mieszadel" id="ilosc_mieszadel" min="2" max="3" placeholder="2" value="2" disabled>
                </label>
                <br>
                <label id="linijki">ilosc_ostrzy
                    <input type="number" name="ilosc_ostrzy" id="ilosc_ostrzy" min="1" max="3" placeholder="3" value="3" disabled>
                </label>
                <br>

                <label id="linijki">Wybierz swój zasilacz: 
                <select name="psu" id="psu">
                    <option value="1" selected>1 (AC)</option>
                    <option value="2">2 (DC)</option>
                </select>
                </label>
                <br>
                <label id="linijki">Moc urządzenia w [W]
                    <input type="number" name="power" id="power" min="50" max="200 placeholder="120" value="120" disabled>
                </label>
                <br>
                <label id="linijki">Typ urządzenia
                <select name="typeDev" id="typeDev" disabled>
                    <option value="Robot kuchenny" selected>Robot kuchenny</option>
                </select>
                </label>
                <br>
                <label id="linijki">Klasa energetyczna urządzenia
                <select name="energyClass" id="energyClass">
                    <option value="A+++">A+++</option>
                    <option value="A++">A++</option>
                    <option value="A+" selected>A+</option>
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                    <option value="E">E</option>
                    <option value="F">F</option>
                    <option value="G">G</option>
                </select>
                </label>
                <br>
                <label id="linijki">MTBF
                    <select name="MTBF" id="MTBF">
                        <option value="1000" selected>1000</option>
                        <option value="1500">1500</option>
                        <option value="2000">2000</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Szerokość urządzenia [w cm]
                    <input type="number" name="width" id="width" min="15" max="40" step="25" required>
                </label>
                <br>
                <label id="linijki">Wysokość urządzenia [w cm]
                    <input type="number" name="height" id="height" min="25" max="50" step="25" required>
                </label>
                <br>
                <label id="linijki">glebokosc [w l]
                    <select name="depth" id="depth" disabled>
                        <option value="1">1</option>
                        <option value="2" selected>2</option>
                        <option value="3">3</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Waga urządzenia
                    <input type="number" name="weight" id="weight" min="5" max="15" step="10" required>
                </label>
                <br>
                <label id="linijki">Kolor
                    <select name="kolor" id="kolor">
                        <option value="bialy">bialy</option>
                        <option value="szary" selected>szary</option>
                    </select>
                </label>

                <br><br>

                <input type="submit" value="Zatwierdź">`




reszta4 = `                <form onsubmit="przedstaw();return false">
                <label id="linijki">Napięcie
                    <input type="number" name="voltage" id="voltage" min="50" max="100" required>
                </label>
                <br>
                <label id="linijki">MTBF w [h]
                    <input type="number" name="MTBF" id="MTBF" min="1000" max="10000" step="1000" required>
                </label>
                <br>
                <label id="linijki">Rodzaj robota
                    <select name="rodzaj_robota" id="rodzaj_robota">
                        <option value="Robot planetarny" selected>Robot Planetarny</option>
                        <option value="Robot Wielofunkcyjny">Robot Wielofunkcyjny</option>
                        <option value="Mikser">Mikser</option>
                        <option value="Malakser">Malakser</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Liczba obrotów
                    <select name="liczba_obrotów" id="liczba_obrotów">
                        <option value="1333" selected>1333</option>
                        <option value="2444">2444</option>
                        <option value="3556">3556</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Ilość Dostępnych trybów pracy
                    <input type="number" name="dostępne_tryby_pracy" id="dostępne_tryby_pracy" min="3" max="5" required>
                </label>
                <br>
                <label id="linijki">Łacznosc_WIFI
                    <select name="lacznosc_WIFI" id="lacznosc_WIFI">
                        <option value="TAK" selected>TAK</option>
                        <option value="NIE">NIE</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Szatkownica
                    <select name="szatkownica" id="szatkownica">
                        <option value="TAK" selected>TAK</option>
                        <option value="NIE">NIE</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Rodzaj wyświetlacza
                    <select name="rozdzaj_wyswietlacza" id="rozdzaj_wyswietlacza">
                        <option value="LCD" selected>LCD</option>
                        <option value="LED">LED</option>
                        <option value="ISP">ISP</option>
                    </select>
                </label>
                <br>
                <label id="linijki">ilosc_mieszadeł
                    <input type="number" name="ilosc_mieszadel" id="ilosc_mieszadel" min="1" max="3" required>
                </label>
                <br>
                <label id="linijki">ilosc_ostrzy
                    <input type="number" name="ilosc_ostrzy" id="ilosc_ostrzy" min="1" max="3" required>
                </label>
                <br>

                <label id="linijki">Wybierz swój zasilacz: 
                <select name="psu" id="psu">
                    <option value="1" selected>1 (AC)</option>
                    <option value="2">2 (DC)</option>
                </select>
                </label>
                <br>
                <label id="linijki">Moc urządzenia w [W]
                    <input type="number" name="power" id="power" min="50" max="200" required>
                </label>
                <br>
                <label id="linijki">Typ urządzenia
                <select name="typeDev" id="typeDev">
                    <option value="Robot kuchenny" selected>Robot kuchenny</option>
                </select>
                </label>
                <br>
                <label id="linijki">Klasa energetyczna urządzenia
                <select name="energyClass" id="energyClass">
                    <option value="A+++">A+++</option>
                    <option value="A++">A++</option>
                    <option value="A+">A+</option>
                    <option value="A" selected>A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                    <option value="E">E</option>
                    <option value="F">F</option>
                    <option value="G">G</option>
                </select>
                </label>
                <br>
                <label id="linijki">MTBF
                    <select name="MTBF" id="MTBF">
                        <option value="1000">1000</option>
                        <option value="1500" selected>1500</option>
                        <option value="2000">2000</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Szerokość urządzenia [w cm]
                    <input type="number" name="width" id="width" min="15" max="40" step="25" required>
                </label>
                <br>
                <label id="linijki">Wysokość urządzenia [w cm]
                    <input type="number" name="height" id="height" min="25" max="50" step="25" required>
                </label>
                <br>
                <label id="linijki">glebokosc [w l]
                    <select name="depth" id="depth">
                        <option value="1" selected>1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                    </select>
                </label>
                <br>
                <label id="linijki">Waga urządzenia
                    <input type="number" name="weight" id="weight" min="5" max="15" step="10" required>
                </label>
                <br>
                <label id="linijki">Kolor
                    <select name="kolor" id="kolor">
                        <option value="bialy">bialy</option>
                        <option value="szary" seleceted>szary</option>
                        <option value="czarny">czarny</option>
                    </select>
                </label>
                <br><br>

                <input type="submit" value="Zatwierdź">`


function zmianyMarek() {
    Marka = document.getElementsByTagName('select')[0].value

    if (Marka == "Tefal") {
        seria.innerHTML=`
                <label id="linijki">numer_seryjny
                    <select name="numer_seryjny" id="numer_seryjny">
                        <option value="BN650EU">BN650EU</option>
                        <option value="CN650EU">CN650EU</option>
                        <option value="DN650EU">DN650EU</option>
                    </select>
                </label>
        `
        reszta.innerHTML = reszta1
    }
    else if (Marka == "Bosch") {
        seria.innerHTML=`
                <label id="linijki">numer_seryjny
                    <select name="numer_seryjny" id="numer_seryjny">
                        <option value="EN650EU">EN650EU</option>
                        <option value="FN650EU">FN650EU</option>
                        <option value="GN650EU">GN650EU</option>
                    </select>
                </label>
        `
        reszta.innerHTML = reszta2
    }
    else if (Marka == "Kenwood") {
        seria.innerHTML=`
                <label id="linijki">numer_seryjny
                    <select name="numer_seryjny" id="numer_seryjny">
                        <option value="HN650EU">HN650EU</option>
                        <option value="IN650EU">IN650EU</option>
                        <option value="JN650EU">JN650EU</option>
                    </select>
                </label>
        `
        reszta.innerHTML = reszta3
    }
    else {
        seria.innerHTML = reszta4
        reszta.innerHTML = ``
    }
}





function przedstaw() {
    // event.preventDefault()
    firma = document.getElementsByName("firma")[0].value
    numer_seryjny = document.getElementsByName("numer_seryjny")[0].value
    rodzaj_robota = document.getElementsByName("rodzaj_robota")[0].value
    liczba_obrotów = document.getElementsByName("liczba_obrotów")[0].value
    dostępne_tryby_pracy = document.getElementsByName("dostępne_tryby_pracy")[0].value
    lacznosc_WIFI = document.getElementsByName("lacznosc_WIFI")[0].value
    szatkownica = document.getElementsByName("szatkownica")[0].value
    rozdzaj_wyswietlacza = document.getElementsByName("rozdzaj_wyswietlacza")[0].value
    ilosc_mieszadel = document.getElementsByName("ilosc_mieszadel")[0].value
    ilosc_ostrzy = document.getElementsByName("ilosc_ostrzy")[0].value
    psu = document.getElementsByName("psu")[0].value
    power = document.getElementsByName("power")[0].value
    typeDev = document.getElementsByName("typeDev")[0].value
    energyClass = document.getElementsByName("energyClass")[0].value
    mtbf = document.getElementsByName("MTBF")[0].value
    width = document.getElementsByName("width")[0].value
    height = document.getElementsByName("height")[0].value
    depth = document.getElementsByName("depth")[0].value
    weight = document.getElementsByName("weight")[0].value
    kolor = document.getElementsByName("kolor")[0].value
    voltage = document.getElementsByName("voltage")[0].value







    let cosiek = new FoodProcessor(psu, voltage, power, typeDev, energyClass, mtbf, width, height, depth, weight, kolor, firma,numer_seryjny, rodzaj_robota, liczba_obrotów, rozdzaj_wyswietlacza, ilosc_mieszadel, ilosc_ostrzy, szatkownica, dostępne_tryby_pracy,lacznosc_WIFI);
    console.log(cosiek);
    console.log(cosiek.report())
    document.body.style.backgroundImage = "url('./zdjecia/telo.png')";
    document.body.style.backgroundSize = "cover";


    document.write(`<button id="wlacznik">Włącz mnie</button> <button id="wylacznik">Wyłącz mnie</button>`)


    function wlaczanie(){
        cosiek.on()
        if (obrazek.src.match("robotas1.png")) {
            if (cosiek.status==1) {
                obrazek.src = "robotas2.png";
                // console.log(cosiek.)
            }
            else {
                obrazek.src = "robotas1.png";
        }
        }
        else {
          obrazek.src = "robotas1.png";
        }

    }
    function wylaczanie(){
        cosiek.off()
        if (obrazek.src.match("robotas2.png")) {
            if (cosiek.status==0) {
                obrazek.src = "robotas1.png";
            }
            else {
                obrazek.src = "robotas2.png";
        }
        }
        else {
          obrazek.src = "robotas2.png";
        }
    }
    



      var obrazek = document.createElement("img");
      obrazek.src = "robotas2.png";
      document.body.appendChild(obrazek);
      
      // Zmiana obrazka po naciśnięciu przycisku
    //   function zmienObrazek() {
    //     if (obrazek.src.match("obrazek2.jpg")) {
    //       obrazek.src = "robotas1.png";
    //     } else {
    //       obrazek.src = "robotas2.png";
    //     }
    //   }









    // document.write(grafika)

    for (let i = 1; i <= cosiek.ilosc_mieszadel; i++) {
        document.write(`<button id="mieszadlo${i}">Zmień Mieszadło na nr ${i}</button>`)
    }
    for (let j = 1; j <= cosiek.ilosc_mieszadel; j++) {
        document.write(`<button id="ostrze${j}">Zmień Ostrze na nr ${j}</button>`)
    }
    document.getElementById("wlacznik").addEventListener("click", wlaczanie)
    document.getElementById("wylacznik").addEventListener("click", wylaczanie)
    document.getElementById("wylacznik").addEventListener("click", wylaczanie)

    // <h1 style="color:blue;">A Blue Heading</h1>

    }

    // document.forms[0].addEventListener('submit', przedstaw)


    