document.write(`<img src="./zdjecie.PNG" alt="rysunek pomocniczy"> <br/><br/><input type="button" value="Wprowadź parametry do obliczeń ..." onclick="liczonko()"/>`)
function liczonko() {
    let dS, d, msg = "Podaj dlugosc przekątnej d większą od zera: "
    do {
        dS = prompt(msg, 5)
        dS = dS != null ? dS.replace(",", ".") : "[anuluj]" //klikanie anuluj nie przepuszcza
        d = parseFloat(dS)
        msg = `Wprowadziłeś: ${dS}, \n\nNiestety nie jest to poprawna liczba.     \n\nWskazówka: \nLiczba DEC musi składać się z cyfr nie liter (wyjątek 'e'. \nStosuj jeden separator ('.')\n\nWprowadź jeszcze raz poprawną liczbę :) `
        if (d <= 0) msg += `Ten parametr nie może być mniejszy ani równy zerze \n\n`
        console.log(`${dS} -> ${d}`)
    } while (d<=0 || d!=dS);

    let a = (d*Math.sqrt(2))/2
    let r = 1/2*a
    let kolko = Math.PI*(r**2)
    let R = 1/2*d
    let kolo = Math.PI*(R ** 2)
    let stopien = kolko/kolo
    a = a.toFixed(4)
    r = r.toFixed(4)
    R = R.toFixed(4)
    kolo = kolo.toFixed(4)
    kolko = kolko.toFixed(4)
    stopien = stopien.toFixed(4)
    document.write(`<img src="./zdjecie.PNG" alt="rysunek pomocniczy"><br/><br/><p>Dla podanych wartości: <br/>&nbsp;d: ${d} <br/>&nbsp;a: ${a} <br/>&nbsp;r&nbsp;(promień koła wpisanego w kwadrat): ${r}<br/>&nbsp;R&nbsp;(promień koła opisanego na kwadracie): ${R}<br/><br/><br/>&nbsp;Pole koła wpisanego w kwadrat wynosi: ${kolko} <br/>&nbsp;Pole koła opisanego na kwadracie wynosi: ${kolo}<br/>&nbsp;Stopien w jakim małe koło nachodzi na duże wynosi: ${stopien} </p>`)
    document.write("Czyli w procentach około: ", Math.round(stopien*100),"%")
}
