

document.write(`<img src="./kwadraciki.PNG" alt="zdjęcie pomocnicze"> </br></br> <input type="button" value="Wprowadź parametry do zadania..." onclick="liczenie()"/>`)
function liczenie() {
    let r, rS, msg = "Podaj wartość promienia r większą od zera: "
    do {
        rS = prompt(msg,5)
        rS = rS != null ? rS.replace(",", ".") : "[anuluj]" // klikanie anuluj nie przepuszcza użytkownika
        r = parseFloat(rS)
        msg = `Wprowadziłeś wartość: ${rS} \n\n Wartość o jaką ciebie prosimy ma być liczbą zapisaną w systemie dziesiętnym, trzymająca się z daleka od znaków takich jak '/',';',']' itd. itp. (z wyjątkiem znaku '.' lub ',' które można stosować JEDEN RAZ). \n\n Wartość ta nie może zawierać również liter, chyba, że jest to litera 'e', którą można wprowadzić raz.`
        if (r<=0) {
            msg += `Wartość r musi być większa od zera! \n\n Podaj wartość jeszcze raz`
        }
        console.log(`${rS} -> ${r}`)
    } while (r <= 0 || r != rS);

    let a = r * Math.sqrt(2) / 2
    let Pm = 4 * (a ** 2)
    let Ps = 16 * (a ** 2)
    let Pz = Ps - Pm
    // zaokrąglanie kolejnych wyników do dwóch miejsc po przecinku
    Pm = Pm.toFixed(2);
    Ps = Ps.toFixed(2);
    Pz = Pz.toFixed(2);

    
    document.write(`<p><img src="./kwadraciki.PNG" alt="zdjęcie pomocnicze"> </br></br> Po krótkich obliczeniach wychodzi, że: </br></br> Pole małego kwadratu(o boku 2a) wynosi: ${Pm}</br> Pole średniego kwadratu(o boku 4a) wynosi: ${Ps}</br> Pole zacieniowanej figury wynosi: ${Pz}</p>`)

    }
