



// OŚ Y
// slupki.beginPath()
// slupki.strokeStyle = "rgb(0,0,0)"
// slupki.lineWidth = 7
// slupki.moveTo(925, 10)
// slupki.lineTo(925, 1000)
// slupki.stroke()

// function wykresyWszystkich(A, sort, value, kolorMax, kolorMin, Avg) {
//     var A = []
//     let dlugosc = prompt("Podaj długość tablicy: ", 2)
//     for (let i = 0; i < dlugosc; i++) {
//         A.push(prompt(`Podaj liczbę z indeksem ${i}: `, 5))
//         // console.log(A[i])
//         if (i==(dlugosc-1)) {
//             break
//         }
//     }
//     alert("Algorytm sortuje zbiór liczb...")
//     console.log(dlugosc)
//     console.log(A)
// }



// funkcja z sortowaniem
// if rozgraniczajacy jak duza jest wartosc (dla >= 5 mamy narysować szeroki dość słupek)

// for (let index = 0; index < array.length; index++) {
//     const element = array[index];
    
// }

// let dlugosc, dlugoscP
// msg = "Podaj długość tablicy wyrażoną liczbą całkowitą (w przypaku podania licby rzeczywistej algorytm zaokrągli ją do najblizszej liczby calkowitej): "
// do {
//     dlugoscP = parseInt(prompt(msg, 2))
//     dlugoscP = dlugoscP != null ? dlugoscP.replace(",", ".") : "[anuluj]"
//     dlugosc = Math.round(dlugoscP)
//     // dlugosc = parseInt(dlugoscP)
//     msg = `Wprowadziłeś: ${dlugoscP} \n\n Wartość jaką od Ciebi wymagam musi być liczbą całkowitą większą od 0. Ne Próbuj również podawać nam znaków, gdyż one również nie przejdą do dalszych kroków.`
//     if (dlugoscP <= 0) {
//         msg += `Długość naszej tablicy nie może być mniejsza bądź równa 0!!!`
//     }
//     console.log(`{dlugoscP} -> ${dlugosc}`)
// } while (dlugosc != dlugoscP || dlugoscP > 0)











// let liczba, liczbaS, msg = `Podaj liczbę z indeksem ${i}: `
// do {
//     betaS = prompt(msg, 5)
//     betaS = betaS != null ? betaS.replace(",", ".") : "[anuluj]"
//     beta = parseFloat(betaS)
//     msg = `Wprowadziłeś: ${betaS} \n\n Wartość o jaką Ciebie prosimy ma być, jakąkolwiek liczbą składającą się z cyfr, ewentualnie z takich znaków jak ',','.' lub 'e'. Wszystkie jednak te znaki specjalne można użyć tylko RAZ!!! \n\n Wprowadź zmienną jeszcze raz.`
//     console.log(`${betaS} -> ${beta}`)
// } while (beta != betaS);

let kanwa_slupki = document.getElementById("kanwa")
let wykresik = kanwa_slupki.getContext("2d")


//musimy uregulowac ich wartosci wzgledem liczb tablicy

// MUSIMY ZADEKLAROWAC ZMIENNE ODPOWIADAJACE ZA X I Y (X BĘDZIE RÓWNE OSI OX A Y BĘDZIE SIĘ DYNAMICZNIE ZMIENIAŁO)


function sortNum (a, b) {
    return b - a;
}
  
function RandomNumberGenerator(min, max) {
    min = Math.ceil(min)
    max = Math.floor(max)
    return Math.floor(Math.random() * (max - min)) + min
}

function rysowanko() {
    wykresik.clearRect(0, 0, kanwa_slupki.width, kanwa_slupki.height)
    var dlugosc2 = RandomNumberGenerator(32,42)
    var B = []
    for (let j = 0; j < dlugosc2; j++) {
        var a = RandomNumberGenerator(-150, 350)
        B.push(a)
    }
    // B.push(0)
    // B.push(200)
    let os_Y = 0
    let os_X = 20

    //SORTOWANIE TABLICY B
    console.log(B);
    console.log(B.sort(sortNum))
    console.log("Min = ", Math.min.apply(null, B.sort(sortNum)))
    console.log("Max = ", Math.max.apply(null, B.sort(sortNum)))

    //RYSOWANIE OSI OX
    if (Math.min.apply(null, B.sort(sortNum)) >= 0) {
        os_Y = 950
        wykresik.strokeStyle = "rgb(0,0,0)"
        wykresik.lineWidth = 7
        wykresik.moveTo(os_X, os_Y)
        wykresik.lineTo(kanwa_slupki.width - 120, os_Y)
        wykresik.stroke()
    }
    else if ((Math.max.apply(null, B.sort(sortNum)) < 0)) {
        os_Y = 20
        wykresik.strokeStyle = "rgb(0,0,0)"
        wykresik.lineWidth = 7
        wykresik.moveTo(os_X, os_Y)
        wykresik.lineTo(kanwa_slupki.width - 120, os_Y)
        wykresik.stroke()
    }
    else if ((Math.min.apply(null, B.sort(sortNum)) <= 0) || (Math.max.apply(null, B.sort(sortNum)) >= 0)) {
        os_Y = 500
        wykresik.strokeStyle = "rgb(0,0,0)"
        wykresik.lineWidth = 7
        wykresik.moveTo(os_X, os_Y)
        wykresik.lineTo(kanwa_slupki.width - 120, os_Y)
        wykresik.stroke()
    }

    //SREDNIA ARYTMETYCZNA
    let srednia = 0
    let suma = 0
    for (let s = 0; s < dlugosc2; s++) {
        srednia += B[s]
        suma += B[s]
    }
    srednia = parseFloat(srednia / dlugosc2)
    wykresik.strokeStyle = "rgb(0,255,255)"
    wykresik.beginPath()
    wykresik.lineWidth = 7
    wykresik.moveTo(os_X, os_Y - parseInt(srednia))
    wykresik.lineTo(kanwa_slupki.width - 120, os_Y - parseInt(srednia))
    wykresik.stroke()
    console.log(srednia)
    console.log(parseInt(srednia))
    console.log(`Suma liczb wynosi: ${suma}`)
    
    //
    os_X = 60
    let przerwa = 50
    if (((dlugosc2*30)+(dlugosc2*przerwa))<2700) {
        do {
            przerwa+=1
        } while (((dlugosc2 * 30) + (dlugosc2 * przerwa)) < 2500 || ((dlugosc2 * 30) + (dlugosc2 * przerwa)) > 2600);
    }
    if (dlugosc2>37) {
        do {
            przerwa-=1
        } while (((dlugosc2 * 30) + (dlugosc2 * przerwa)) > 3050);
        }
    // console.log(`Przerwa wynosi: ${przerwa}`)
    console.log(`Dlugosc tablicy wynosi: ${dlugosc2}`)
    if (przerwa<=30) {
        document.write(`NIE MOŻNA WYŚWIETLIĆ WYKRESU GDYŻ SŁUPKI MUSIAŁYBY NA SOEBIE NACHODZIĆ. </br> ABY WYŚWIETLIĆ WYKRES ODŚWIEŻ STRONĘ Z ODPOWIEDNIĄ ILOŚCIĄ DANYCH.`)
    }
    //RYSOWANIE SLUPKOW
    else {
        for (let z = 0; z < dlugosc2; z++) {
            // IF MAX
            // if (B.sort(sortNum)[z]==(Math.max.apply(null, B.sort(sortNum)))) {
            //     wykresik.strokeStyle = `rgb(0,255,0)`
            // }
            // // IF MIN - powinien byc za algorytmem rysujacym slupki bo to ma tylko zmienic kolor a jak jest przed to ten kolor zolty jest podmieniany na kolor normalnego slupka w dalszej czesci programu
            // if (B.sort(sortNum)[z]==(Math.min.apply(null, B.sort(sortNum)))) {
            //     wykresik.strokeStyle = `rgb(255.255,0)`
            // }
            if (B.sort(sortNum)[z] === (Math.max.apply(null, B.sort(sortNum)))) {
                wykresik.strokeStyle = `rgb(0,255,0)`
                }
            else if (B.sort(sortNum)[z] === (Math.min.apply(null, B.sort(sortNum)))) {
                wykresik.strokeStyle = `rgb(255,0,255)`
                }
            else {
                wykresik.strokeStyle = `rgb(255, 0, 0)`
            }
            wykresik.beginPath()
            wykresik.lineWidth = 30
            // W GÓRĘ
            if (B.sort(sortNum)[z] > 0) {
                wykresik.moveTo(os_X, os_Y - 7)
                wykresik.lineTo(os_X, (os_Y - 7) - B.sort(sortNum)[z])
                wykresik.stroke()
                // if (B.sort(sortNum)[z] == (Math.max.apply(null, B.sort(sortNum)))) {
                //     wykresik.strokeStyle = `rgb(0,255,0)`
                // }
                // if (B.sort(sortNum)[z] == (Math.min.apply(null, B.sort(sortNum)))) {
                //     wykresik.strokeStyle = `rgb(255.255,0)`
                // }
            }
            else if (B.sort(sortNum)[z] == 0) {
                    os_X += 30
            }
                    
            // W DÓŁ
            else {
                wykresik.moveTo(os_X, (os_Y + 7))
                wykresik.lineTo(os_X, (os_Y + 7) - B.sort(sortNum)[z])
                wykresik.stroke()
                // if (B.sort(sortNum)[z] == (Math.max.apply(null, B.sort(sortNum)))) {
                //     wykresik.strokeStyle = `rgb(0,255,0)`
                // }
                // else if (B.sort(sortNum)[z] == (Math.min.apply(null, B.sort(sortNum)))) {
                //     wykresik.strokeStyle = `rgb(255.255,0)`
                // }
                
            }
            // if (B.sort(sortNum)[z] == (Math.max.apply(null, B.sort(sortNum)))) {
            //     wykresik.strokeStyle = `rgb(0,255,0)`
            //     }
            // if (B.sort(sortNum)[z] == (Math.min.apply(null, B.sort(sortNum)))) {
            //     wykresik.strokeStyle = `rgb(255.255,0)`
            //     }
            // os_X += 50
            os_X += przerwa
            }
    }
        // wykresik.strokeStyle = `rgb(255, 0, 0)`
        // wykresik.beginPath()
        // wykresik.lineWidth = 20
        // wykresik.moveTo(600, 100)
        // wykresik.lineTo(600, 300)
        // wykresik.stroke()
    console.log(`Przerwa wynosi: ${przerwa}`)
}      

