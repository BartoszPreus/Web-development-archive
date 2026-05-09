let formularz = document.forms[0]
let obliczenia=document.getElementsByTagName('p')[0]
var promocja = 0
var transport=0
let wynik = document.getElementById("wynik")


obliczenia.innerHTML = `Raport danych dla podanego towaru:</br></br> Nazwa: none</br> Ilość towaru: 0szt.</br> Cena towaru: 0 netto/szt</br> Twój upust wynosi: 0% </br> Wartość netto (z uwzględnieniem upustu) wynosi: 0zł</br> Wartość brutto wynosi: 0zł</br> Koszty transportu to: 0zł</br></br>`

function ulga(event){
    event.preventDefault()
    let calosc = formularz.ilosc_towaru.value*formularz.cena.value
    if (calosc<=10000){
        promocja=parseInt(calosc/1000)
    }else promocja=10
    if (calosc<=3000) transport=30
    else if (calosc>3000 && calosc<=6000) transport=15
    obliczenia.innerHTML = `Raport danych dla podanego towaru:</br></br> Nazwa: ${formularz.nazwa_towaru.value}</br> Ilość towaru: ${formularz.ilosc_towaru.value}szt.</br> Cena towaru: ${formularz.cena.value} netto/szt</br> Twój upust wynosi: ${promocja}% </br> Wartość netto (z uwzględnieniem upustu) wynosi: ${(calosc-calosc*promocja/100).toFixed(2)}zł</br> Wartość brutto wynosi: ${(calosc+calosc*0.23).toFixed(2)}zł</br> Koszty transportu to: ${transport}zł</br></br>`
}

function kasowanko(){
    obliczenia.innerHTML = `Raport danych dla podanego towaru:</br></br> Nazwa: none</br> Ilość towaru: 0szt.</br> Cena towaru: 0 netto/szt</br> Twój upust wynosi: 0% </br> Wartość netto (z uwzględnieniem upustu) wynosi: 0zł</br> Wartość brutto wynosi: 0zł</br> Koszty transportu to: 0zł</br></br>`
}
/*
function wypisywanko(event){
    event.preventDefault()
    let calosc = formularz.ilosc_towaru.value*formularz.cena.value
    wynik.innerHTML = `Wszystkie dane:</br></br> Twój upust wynosi: ${promocja}% </br> Wartość netto (z uwzględnieniem upustu) wynosi: ${calosc-calosc*promocja/100}zł</br> Wartość brutto wynosi: ${calosc+calosc*0.23}zł</br> Koszty transportu to: ${transport}zł</br></br>`
}
*/
formularz.addEventListener("submit", ulga)
formularz.reset.addEventListener("click", kasowanko)
