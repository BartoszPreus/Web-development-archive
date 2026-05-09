Model=document.getElementById("div_model")
Dane=document.getElementById("div_dane")

reg="([aA]{1}&bsol;+{0,3})|([a-gA-G]{1}&bsol;+?)"

FORMIK_1_1=`
<form onsubmit="symulacja();return false">
    <span>Rodzaj: </span>
    <select name="rodzaj_suszarki" id="rodzaj_suszarki" disabled>
        <option value="do użytku domowego" selected>do użytku domowego</option>
        <option value="profesjonalne">profesjonalna</option>
        <option value="turystyczna">turystyczna</option>
    </select><br>
    <span>Siła nawiewu: </span>
    <input type="number" name="sila" id="sila" step="1" min="1" max="10" disabled value="2">
    <span>rodzaje</span><br>
    <span>Prędokść nawiewu: </span>
    <input type="number" id="predkosc" name="predkosc" value="130" disabled>
    <span>km/h</span><br>
    <span>Regulacja temperatury: </span>
    <input type="number" name="regulacja_temp" id="regulacja_temp" step="1" min="1" max="10" value="3" disabled>
    <span>ustawienia</span><br>
    <span>Generator jonów ujemnych: </span>
    <select name="jony" id="jony" disabled>
        <option value="JEST" selected>JEST</option>
        <option value="NIE MA">NIE MA</option>
    </select><br>
    <span>Powłoka w suszarce: </span>
    <input type="text" id="powloka" name="powloka" value="ceramiczna" disabled><br>
    <span>Zdejmowany filtr: </span>
    <select name="filtr" id="filtr" disabled>
        <option value="TAK" selected>TAK</option>
        <option value="NIE">NIE</option>
    </select><br>
    <span>Nakładki koncentrujące: </span>
    <select name="nakladki" id="nakladki">
        <option value="TAK">TAK</option>
        <option value="NIE" selected>NIE</option>
    </select><br>
    <span>Zawarty dyfuzor: </span>
    <select name="dyfuzor" id="dyfuzor">
        <option value="TAK">TAK</option>
        <option value="NIE" selected>NIE</option>
    </select><br>
    <span>Tłumik hałasu: </span>
    <select name="tlumik" id="tlumik">
        <option value="wbudowany">wbudowany</option>
        <option value="osobno">osobno</option>
        <option value="brak" selected>brak</option>
    </select><br>
    <span>Składana rączka: </span>
    <select name="raczka" id="raczka" disabled>
        <option value="TAK">TAK</option>
        <option value="NIE" selected>NIE</option>
    </select><br>
    <span>Rodzaj silnika zasilającego: </span>
    <select name="psu" id="psu" disabled>
        <option value="AC" selected>AC</option>
        <option value="DC">DC</option>
    </select><br>
    <span>Napięcie: </span>
    <input type="number" name="voltage" id="voltage" value="230" step="1" min="100"  max="300" disabled>
    <span>V</span><br>
    <span>Moc: </span>
    <input type="number" id="power" name="power" step="1" min="1" max="10000" value="2300" disabled>
    <span>W</span><br>
    <span>MTBF: </span>
    <input type="number" name="MTBF" id="MTBF" step="1" min="1" max="1000" value="350" disabled>
    <span>h</span><br>
    <span>Rodzaj urządzenia: </span>
    <input type="text" name="rodzaj_urz" id="rodzaj_urz" value="suszarka" disabled><br>
    <span>Klasa energetyczna: </span>
    <input type="text" name="klasa" id="klasa" pattern="${reg}" value="A" disabled><br>
    <span>Szerokość: </span>
    <input type="number" name="width" id="width" step="0,1" min="1" max="200" value="10" disabled>
    <span>cm</span><br>
    <span>Wysokość: </span>
    <input type="number" name="height" id="height" step="0.1" min="1" max="200" value="20" disabled>
    <span>cm</span><br>
    <span>Długość: </span>
    <input type="number" name="length" id="length" step="0.1" min="1" max="200" value="30" disabled>
    <span>cm</span><br>
    <span>Waga: </span>
    <input type="number" name="weight" id="weight" step="1" min="10" max="10000" value="800" disabled>
    <span>g</span><br>
    <input type="submit" value="Zatwierdź">
</form>
`

FORMIK_1_2=`
<form onsubmit="symulacja();return false">
    <span>Rodzaj: </span>
    <select name="rodzaj_suszarki" id="rodzaj_suszarki" disabled>
        <option value="do użytku domowego">do użytku domowego</option>
        <option value="profesjonalne">profesjonalna</option>
        <option value="turystyczna" selected>turystyczna</option>
    </select><br>
    <span>Siła nawiewu: </span>
    <input type="number" name="sila" id="sila" step="1" min="1" max="10" disabled value="2">
    <span>rodzaje</span><br>
    <span>Prędokść nawiewu: </span>
    <input type="number" id="predkosc" name="predkosc" value="100" disabled>
    <span>km/h</span><br>
    <span>Regulacja temperatury: </span>
    <input type="number" name="regulacja_temp" id="regulacja_temp" step="1" min="1" max="10" value="1" disabled>
    <span>ustawienia</span><br>
    <span>Generator jonów ujemnych: </span>
    <select name="jony" id="jony" disabled>
        <option value="JEST">JEST</option>
        <option value="NIE MA" selected>NIE MA</option>
    </select><br>
    <span>Powłoka w suszarce: </span>
    <input type="text" id="powloka" name="powloka" value="turmalinowa" disabled><br>
    <span>Zdejmowany filtr: </span>
    <select name="filtr" id="filtr" disabled>
        <option value="TAK">TAK</option>
        <option value="NIE" selected>NIE</option>
    </select><br>
    <span>Nakładki koncentrujące: </span>
    <select name="nakladki" id="nakladki">
        <option value="TAK">TAK</option>
        <option value="NIE" selected>NIE</option>
    </select><br>
    <span>Zawarty dyfuzor: </span>
    <select name="dyfuzor" id="dyfuzor">
        <option value="TAK">TAK</option>
        <option value="NIE" selected>NIE</option>
    </select><br>
    <span>Tłumik hałasu: </span>
    <select name="tlumik" id="tlumik">
        <option value="wbudowany">wbudowany</option>
        <option value="osobno">osobno</option>
        <option value="brak" selected>brak</option>
    </select><br>
    <span>Składana rączka: </span>
    <select name="raczka" id="raczka" disabled>
        <option value="TAK" selected>TAK</option>
        <option value="NIE">NIE</option>
    </select><br>
    <span>Rodzaj silnika zasilającego: </span>
    <select name="psu" id="psu" disabled>
        <option value="AC" selected>AC</option>
        <option value="DC">DC</option>
    </select><br>
    <span>Napięcie: </span>
    <input type="number" name="voltage" id="voltage" value="230" step="1" min="100"  max="300" disabled>
    <span>V</span><br>
    <span>Moc: </span>
    <input type="number" id="power" name="power" step="1" min="1" max="10000" value="1500" disabled>
    <span>W</span><br>
    <span>MTBF: </span>
    <input type="number" name="MTBF" id="MTBF" step="1" min="1" max="1000" value="240" disabled>
    <span>h</span><br>
    <span>Rodzaj urządzenia: </span>
    <input type="text" name="rodzaj_urz" id="rodzaj_urz" value="suszarka" disabled><br>
    <span>Klasa energetyczna: </span>
    <input type="text" name="klasa" id="klasa" pattern="${reg}" value="B" disabled><br>
    <span>Szerokość: </span>
    <input type="number" name="width" id="width" step="0,1" min="1" max="200" value="7" disabled>
    <span>cm</span><br>
    <span>Wysokość: </span>
    <input type="number" name="height" id="height" step="0.1" min="1" max="200" value="18" disabled>
    <span>cm</span><br>
    <span>Długość: </span>
    <input type="number" name="length" id="length" step="0.1" min="1" max="200" value="20" disabled>
    <span>cm</span><br>
    <span>Waga: </span>
    <input type="number" name="weight" id="weight" step="1" min="10" max="10000" value="500" disabled>
    <span>g</span><br>
    <input type="submit" value="Zatwierdź">
</form>
`


FORMIK_2_1=`
<form onsubmit="symulacja();return false">
    <span>Rodzaj: </span>
    <select name="rodzaj_suszarki" id="rodzaj_suszarki" disabled>
        <option value="do użytku domowego" selected>do użytku domowego</option>
        <option value="profesjonalne">profesjonalna</option>
        <option value="turystyczna">turystyczna</option>
    </select><br>
    <span>Siła nawiewu: </span>
    <input type="number" name="sila" id="sila" step="1" min="1" max="10" disabled value="3">
    <span>rodzaje</span><br>
    <span>Prędokść nawiewu: </span>
    <input type="number" id="predkosc" name="predkosc" value="110" disabled>
    <span>km/h</span><br>
    <span>Regulacja temperatury: </span>
    <input type="number" name="regulacja_temp" id="regulacja_temp" step="1" min="1" max="10" value="3" disabled>
    <span>ustawienia</span><br>
    <span>Generator jonów ujemnych: </span>
    <select name="jony" id="jony" disabled>
        <option value="JEST" selected>JEST</option>
        <option value="NIE MA">NIE MA</option>
    </select><br>
    <span>Powłoka w suszarce: </span>
    <input type="text" id="powloka" name="powloka" value="metaliczny" disabled><br>
    <span>Zdejmowany filtr: </span>
    <select name="filtr" id="filtr" disabled>
        <option value="TAK">TAK</option>
        <option value="NIE" selected>NIE</option>
    </select><br>
    <span>Nakładki koncentrujące: </span>
    <select name="nakladki" id="nakladki">
        <option value="TAK">TAK</option>
        <option value="NIE" selected>NIE</option>
    </select><br>
    <span>Zawarty dyfuzor: </span>
    <select name="dyfuzor" id="dyfuzor">
        <option value="TAK">TAK</option>
        <option value="NIE" selected>NIE</option>
    </select><br>
    <span>Tłumik hałasu: </span>
    <select name="tlumik" id="tlumik">
        <option value="wbudowany">wbudowany</option>
        <option value="osobno">osobno</option>
        <option value="brak" selected>brak</option>
    </select><br>
    <span>Składana rączka: </span>
    <select name="raczka" id="raczka" disabled>
        <option value="TAK">TAK</option>
        <option value="NIE" selected>NIE</option>
    </select><br>
    <span>Rodzaj silnika zasilającego: </span>
    <select name="psu" id="psu" disabled>
        <option value="AC">AC</option>
        <option value="DC" selected>DC</option>
    </select><br>
    <span>Napięcie: </span>
    <input type="number" name="voltage" id="voltage" value="230" step="1" min="100"max="300" disabled>
    <span>V</span><br>
    <span>Moc: </span>
    <input type="number" id="power" name="power" step="1" min="1" max="10000" value="2300" disabled>
    <span>W</span><br>
    <span>MTBF: </span>
    <input type="number" name="MTBF" id="MTBF" step="1" min="1" max="1000" value="330" disabled>
    <span>h</span><br>
    <span>Rodzaj urządzenia: </span>
    <input type="text" name="rodzaj_urz" id="rodzaj_urz" value="suszarka" disabled><br>
    <span>Klasa energetyczna: </span>
    <input type="text" name="klasa" id="klasa" pattern="${reg}" value="A+" disabled><br>
    <span>Szerokość: </span>
    <input type="number" name="width" id="width" step="0,1" min="1" max="200" value="10" disabled>
    <span>cm</span><br>
    <span>Wysokość: </span>
    <input type="number" name="height" id="height" step="0.1" min="1" max="200" value="20" disabled>
    <span>cm</span><br>
    <span>Długość: </span>
    <input type="number" name="length" id="length" step="0.1" min="1" max="200" value="25" disabled>
    <span>cm</span><br>
    <span>Waga: </span>
    <input type="number" name="weight" id="weight" step="1" min="10" max="10000" value="700" disabled>
    <span>g</span><br>
    <input type="submit" value="Zatwierdź">
</form>
`
FORMIK_2_2=`
<form onsubmit="symulacja();return false">
    <span>Rodzaj: </span>
    <select name="rodzaj_suszarki" id="rodzaj_suszarki" disabled>
        <option value="do użytku domowego">do użytku domowego</option>
        <option value="profesjonalne" selected>profesjonalna</option>
        <option value="turystyczna">turystyczna</option>
    </select><br>
    <span>Siła nawiewu: </span>
    <input type="number" name="sila" id="sila" step="1" min="1" max="10" disabled value="4">
    <span>rodzaje</span><br>
    <span>Prędokść nawiewu: </span>
    <input type="number" id="predkosc" name="predkosc" value="172" disabled>
    <span>km/h</span><br>
    <span>Regulacja temperatury: </span>
    <input type="number" name="regulacja_temp" id="regulacja_temp" step="1" min="1" max="10" value="3" disabled>
    <span>ustawienia</span><br>
    <span>Generator jonów ujemnych: </span>
    <select name="jony" id="jony" disabled>
        <option value="JEST" selected>JEST</option>
        <option value="NIE MA">NIE MA</option>
    </select><br>
    <span>Powłoka w suszarce: </span>
    <input type="text" id="powloka" name="powloka" value="ceramiczna" disabled><br>
    <span>Zdejmowany filtr: </span>
    <select name="filtr" id="filtr" disabled>
        <option value="TAK" selected>TAK</option>
        <option value="NIE">NIE</option>
    </select><br>
    <span>Nakładki koncentrujące: </span>
    <select name="nakladki" id="nakladki">
        <option value="TAK">TAK</option>
        <option value="NIE" selected>NIE</option>
    </select><br>
    <span>Zawarty dyfuzor: </span>
    <select name="dyfuzor" id="dyfuzor">
        <option value="TAK">TAK</option>
        <option value="NIE" selected>NIE</option>
    </select><br>
    <span>Tłumik hałasu: </span>
    <select name="tlumik" id="tlumik" disabled>
        <option value="wbudowany" selected>wbudowany</option>
        <option value="osobno">osobno</option>
        <option value="brak">brak</option>
    </select><br>
    <span>Składana rączka: </span>
    <select name="raczka" id="raczka" disabled>
        <option value="TAK">TAK</option>
        <option value="NIE" selected>NIE</option>
    </select><br>
    <span>Rodzaj silnika zasilającego: </span>
    <select name="psu" id="psu" disabled>
        <option value="AC" selected>AC</option>
        <option value="DC">DC</option>
    </select><br>
    <span>Napięcie: </span>
    <input type="number" name="voltage" id="voltage" value="230" step="1" min="100" max="300" disabled>
    <span>V</span><br>
    <span>Moc: </span>
    <input type="number" id="power" name="power" step="1" min="1" max="10000" value="2400" disabled>
    <span>W</span><br>
    <span>MTBF: </span>
    <input type="number" name="MTBF" id="MTBF" step="1" min="1" max="1000" value="400" disabled>
    <span>h</span><br>
    <span>Rodzaj urządzenia: </span>
    <input type="text" name="rodzaj_urz" id="rodzaj_urz" value="suszarka" disabled><br>
    <span>Klasa energetyczna: </span>
    <input type="text" name="klasa" id="klasa" pattern="${reg}" value="A++" disabled><br>
    <span>Szerokość: </span>
    <input type="number" name="width" id="width" step="0,1" min="1" max="200" value="11" disabled>
    <span>cm</span><br>
    <span>Wysokość: </span>
    <input type="number" name="height" id="height" step="0.1" min="1" max="200" value="28" disabled>
    <span>cm</span><br>
    <span>Długość: </span>
    <input type="number" name="length" id="length" step="0.1" min="1" max="200" value="30" disabled>
    <span>cm</span><br>
    <span>Waga: </span>
    <input type="number" name="weight" id="weight" step="1" min="10" max="10000" value="800" disabled>
    <span>g</span><br>
    <input type="submit" value="Zatwierdź">
</form>
`

function zmianaMarki(){
    Marka=document.getElementsByTagName('select')[0].value


    if(Marka=="REMINGTON"){
        Model.innerHTML=`
        <span>Model: </span>
        <select name="model" id="model" onchange="zmianaModelu()">
            <option value="AC5860">AC5860</option>
            <option value="D4740">D4740</option>
        </select><br>
        `
        Dane.innerHTML=FORMIK_1_1
    }else if(Marka=="PHILIPS"){
        Model.innerHTML=`
        <span>Model: </span>
        <select name="model" id="model" onchange="zmianaModelu()">
            <option value="BHD514/00">BHD514/00</option>
            <option value="HPS910/00">HPS910/00</option>
        </select><br>
        `
        Dane.innerHTML=FORMIK_2_1
    }else{
        Model.innerHTML=`
        <form onsubmit="symulacja();return false">
        <span>Marka: </span>
        <input type="text" id="marka_1" name="marka_1" required><br>
        <span>Model: </span>
        <input type="text" id="model" name="model" required><br>
        <span>Rodzaj: </span>
        <select name="rodzaj_suszarki" id="rodzaj_suszarki">
            <option value="do użytku domowego">do użytku domowego</option>
            <option value="profesjonalne">profesjonalna</option>
            <option value="turystyczna">turystyczna</option>
        </select><br>
        <span>Siła nawiewu: </span>
        <input type="number" name="sila" id="sila" step="1" min="1" max="10" required>
        <span>rodzaje</span><br>
        <span>Prędokść nawiewu: </span>
        <input type="number" id="predkosc" name="predkosc" min="10" max="1000" required>
        <span>km/h</span><br>
        <span>Regulacja temperatury: </span>
        <input type="number" name="regulacja_temp" id="regulacja_temp" step="1" min="1" max="10" required>
        <span>ustawienia</span><br>
        <span>Generator jonów ujemnych: </span>
        <select name="jony" id="jony">
            <option value="JEST">JEST</option>
            <option value="NIE MA">NIE MA</option>
        </select><br>
        <span>Powłoka w suszarce: </span>
        <input type="text" id="powloka" name="powloka" required><br>
        <span>Zdejmowany filtr: </span>
        <select name="filtr" id="filtr">
            <option value="TAK">TAK</option>
            <option value="NIE">NIE</option>
        </select><br>
        <span>Nakładki koncentrujące: </span>
        <select name="nakladki" id="nakladki">
            <option value="TAK">TAK</option>
            <option value="NIE">NIE</option>
        </select><br>
        <span>Zawarty dyfuzor: </span>
        <select name="dyfuzor" id="dyfuzor">
            <option value="TAK">TAK</option>
            <option value="NIE">NIE</option>
        </select><br>
        <span>Tłumik hałasu: </span>
        <select name="tlumik" id="tlumik">
            <option value="wbudowany">wbudowany</option>
            <option value="osobno">osobno</option>
            <option value="brak">brak</option>
        </select><br>
        <span>Składana rączka: </span>
        <select name="raczka" id="raczka">
            <option value="TAK">TAK</option>
            <option value="NIE">NIE</option>
        </select><br>
        <span>Rodzaj silnika zasilającego: </span>
        <select name="psu" id="psu">
            <option value="AC">AC</option>
            <option value="DC">DC</option>
        </select><br>
        <span>Napięcie: </span>
        <input type="number" name="voltage" id="voltage" value="230" step="1" min="100"  max="300">
        <span>V</span><br>
        <span>Moc: </span>
        <input type="number" id="power" name="power" step="1" min="1" max="10000">
        <span>W</span><br>
        <span>MTBF: </span>
        <input type="number" name="MTBF" id="MTBF" step="1" min="1" max="1000">
        <span>h</span><br>
        <span>Rodzaj urządzenia: </span>
        <input type="text" name="rodzaj_urz" id="rodzaj_urz" value="suszarka" disabled><br>
        <span>Klasa energetyczna: </span>
        <input type="text" name="klasa" id="klasa" pattern="${reg}"><br>
        <span>Szerokość: </span>
        <input type="number" name="width" id="width" step="0,1" min="1" max="200">
        <span>cm</span><br>
        <span>Wysokość: </span>
        <input type="number" name="height" id="height" step="0.1" min="1" max="200">
        <span>cm</span><br>
        <span>Długość: </span>
        <input type="number" name="length" id="length" step="0.1" min="1" max="200">
        <span>cm</span><br>
        <span>Waga: </span>
        <input type="number" name="weight" id="weight" step="1" min="10" max="10000">
        <span>g</span><br>
        <input type="submit" value="Zatwierdź">
    </form>
        `
        Dane.innerHTML=''
    }
}

function zmianaModelu(){
    Model_val=document.getElementsByTagName('select')[1].value
    if(Model_val=="AC5860"){
        Dane.innerHTML=FORMIK_1_1
    }else if(Model_val=="D4740"){
        Dane.innerHTML=FORMIK_1_2
    }else if(Model_val=="BHD514/00"){
        Dane.innerHTML=FORMIK_2_1
    }else if(Model_val=="HPS910/00"){
        Dane.innerHTML=FORMIK_2_2
    }
}

function symulacja(){
    marka_val=document.getElementsByName("marka")[0].value
    if(marka_val=="Wybierz własne"){
        marka_val=document.getElementsByName("marka_1")[0].value
    }

    console.log("marka: ", marka_val)
    model_val=document.getElementsByName("model")[0].value
    console.log("model:", model_val)
    rodzaj_suszarki_val=document.getElementsByName("rodzaj_suszarki")[0].value
    console.log("rodzaj suszarki:", rodzaj_suszarki_val)
    sila_val=document.getElementsByName("sila")[0].value
    console.log("sila: ", sila_val)
    predkosc_val=document.getElementsByName("predkosc")[0].value
    console.log("pred:", predkosc_val)
    regulacja_temp_val=document.getElementsByName("regulacja_temp")[0].value
    console.log("temp: ",regulacja_temp_val)
    jony_val=document.getElementsByName("jony")[0].value
    console.log("jony: ", jony_val)
    powloka_val=document.getElementsByName("powloka")[0].value
    console.log("powloka:", powloka_val)
    filtr_val=document.getElementsByName("filtr")[0].value
    console.log("filtr: ", filtr_val)
    nakladki_val=document.getElementsByName("nakladki")[0].value
    console.log("nakladki:", nakladki_val)
    dyfuzor_val=document.getElementsByName("dyfuzor")[0].value
    console.log("dyf:",dyfuzor_val)
    tlumik_val=document.getElementsByName("tlumik")[0].value
    console.log("tlumik: ", tlumik_val)
    raczka_val=document.getElementsByName("raczka")[0].value
    console.log("eaczka", raczka_val)
    psu_val=document.getElementsByName("psu")[0].value
    console.log("psu: ", psu_val)
    napiecie_val=document.getElementsByName("voltage")[0].value
    console.log("napieceie: ", napiecie_val)
    moc_val=document.getElementsByName("power")[0].value
    console.log("moc: ", moc_val)
    mtbf_val=document.getElementsByName("MTBF")[0].value
    console.log("mtbf: ", mtbf_val)
    rodzaj_urz_val=document.getElementsByName("rodzaj_urz")[0].value
    console.log("urz: ", rodzaj_urz_val)
    klasa_val=document.getElementsByName("klasa")[0].value
    console.log("klasa: ", klasa_val)
    szerokosc_val=document.getElementsByName("width")[0].value
    console.log("szer: ", szerokosc_val)
    wysokosc_val=document.getElementsByName("height")[0].value
    console.log("wysokosc: ", wysokosc_val)
    dlugosc_val=document.getElementsByName("length")[0].value
    console.log("length: ", dlugosc_val)
    waga_val=document.getElementsByName("weight")[0].value
    console.log("waga: ", waga_val)

    var suszareczka= new hair_dryer(psu_val, napiecie_val, moc_val, mtbf_val, rodzaj_urz_val, klasa_val, szerokosc_val, dlugosc_val, wysokosc_val, 0, waga_val, marka_val, model_val, rodzaj_suszarki_val, sila_val, predkosc_val, regulacja_temp_val, jony_val, powloka_val, filtr_val, nakladki_val, dyfuzor_val, tlumik_val, raczka_val,)

    tekst_1=document.getElementById("div_marka")
    tekst_2=document.getElementById("div_model")
    tekst_3=document.getElementById("div_dane")
    tekst_1.innerHTML=''
    tekst_2.innerHTML=''
    tekst_3.innerHTML=''
    elem = document.createElement("img")
    elem.setAttribute("src", "suszarka.png")
    elem.setAttribute("height", "508px")
    elem.setAttribute("width", "430px")
    elem.setAttribute("alt", "suszarka")
    tekst_1.appendChild(elem)

    btn_on=document.createElement("button")
    btn_on.setAttribute("style", "height:20px;width:40px")
    btn_on.setAttribute("id", "on")
    btn_on.innerHTML="ON"
    tekst_2.appendChild(btn_on)
    
    btn_off=document.createElement("button")
    btn_off.setAttribute("style", "height:20px;width:40px")
    btn_off.setAttribute("id", "off")
    btn_off.innerHTML="OFF"
    tekst_2.appendChild(btn_off)

    btn_raport=document.createElement("button")
    btn_raport.setAttribute("style", "height:fit-content;width:fit-content")
    btn_raport.setAttribute("id", "report")
    btn_raport.innerHTML="REPORT"
    tekst_2.appendChild(btn_raport)

    btn_size=document.createElement("button")
    btn_size.setAttribute("style", "height:fit-content;width:fit-content")
    btn_size.setAttribute("id", "size")
    btn_size.innerHTML="SIZE VALUES"
    tekst_2.appendChild(btn_size)

    range_sila=document.createElement("input")
    range_sila.setAttribute("type", "range")
    range_sila.setAttribute("id", "range_sila")
    range_sila.setAttribute("name", "range_sila")
    range_sila.setAttribute("step", "1")
    range_sila.setAttribute("min", "0")
    range_sila.setAttribute("max", `${sila_val}`)
    range_sila.setAttribute("value", "0")
    tekst_2.appendChild(range_sila)
    document.getElementById("range_sila").disabled = true

    range_value=document.createElement("span")
    range_value.setAttribute("id", "range_value")
    range_value.innerHTML="0"
    tekst_2.appendChild(range_value)

    btn_filtr_on=document.createElement("button")
    btn_filtr_on.setAttribute("style", "height:fit-content;width:fit-content")
    btn_filtr_on.setAttribute("id", "filter_on")
    btn_filtr_on.innerHTML="FILTR ON"
    tekst_2.appendChild(btn_filtr_on)

    btn_filtr_off=document.createElement("button")
    btn_filtr_off.setAttribute("style", "height:fit-content;width:fit-content")
    btn_filtr_off.setAttribute("id", "filter_off")
    btn_filtr_off.innerHTML="FILTR OFF"
    tekst_2.appendChild(btn_filtr_off)

    btn_console=document.createElement("button")
    btn_console.setAttribute("style", "height:fit-content;width:fit-content")
    btn_console.setAttribute("id", "console")
    btn_console.innerHTML="console"
    tekst_2.appendChild(btn_console)
    
    
    function range(){
        silunia=document.getElementsByName("range_sila")[0].value
        spanik=document.getElementById("range_value")
        spanik.innerHTML=silunia
    }

    function f_on(){
        suszareczka.on()
        document.getElementById("range_sila").disabled = false
    }
    function f_off(){
        suszareczka.off()
        document.getElementById("range_sila").disabled = true
    }

    document.getElementById("on").addEventListener("click", f_on)
    document.getElementById("off").addEventListener("click", f_off)
    document.getElementById("report").addEventListener("click", ()=>alert(suszareczka.report()))
    document.getElementById("size").addEventListener("click", ()=>alert(suszareczka.size()))
    document.getElementById("range_sila").addEventListener("change", range)
    document.getElementById("filter_on").addEventListener("click", ()=>suszareczka.filtr_on())
    document.getElementById("filter_off").addEventListener("click", ()=>suszareczka.filtr_off())
    document.getElementById("console").addEventListener("click", ()=>console.log(suszareczka))
    
}