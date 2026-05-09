document.write(`<img src="./zadanko.JPG" alt="zdjęcie zadania"> </br></br> <input type="button" value="Wprowadź parametry do zadania..." onclick="funkcja()"/>`)

function funkcja() {
    //beta
    let beta, betaS, msg = "Podaj wartość bety:"
    do {
        betaS = prompt(msg, 5)
        betaS = betaS != null ? betaS.replace(",", ".") : "[anuluj]"
        beta = parseFloat(betaS)
        msg = `Wprowadziłeś: ${betaS} \n\n Wartość o jaką Ciebie prosimy ma być, jakąkolwiek liczbą składającą się z cyfr, ewentualnie z takich znaków jak ',','.' lub 'e'. Wszystkie jednak te znaki specjalne można użyć tylko RAZ!!! \n\n Wprowadź zmienną jeszcze raz.`
        console.log(`${betaS} -> ${beta}`)
    } while (beta != betaS);

    //c
    let c, cS
    msg = "Podaj wartość zmiennej c:"
    do {
        cS = prompt(msg, 5)
        cS = cS != null ? cS.replace(",", ".") : "[anuluj]"
        c = parseFloat(cS)
        msg = `Wprowadziłeś: ${cS} \n\n Wartość o jaką Ciebie prosimy ma być, jakąkolwiek liczbą składającą się z cyfr, ewentualnie z takich znaków jak ',','.' lub 'e'. Wszystkie jednak te znaki specjalne można użyć tylko RAZ!!! \n\n Wprowadź zmienną jeszcze raz.`
        console.log(`${cS} -> ${c}`)
    } while (c != cS);

    // alfa
    let alfa, alfaS
    msg = "Podaj wartość kąta α w stopniach z zakresu <30°-75°>: "
    do {
        alfaS = prompt(msg, 40)
        alfaS = alfaS != null ? alfaS.replace(",", ".") : "[anuluj]"
        alfa = parseFloat(alfaS)
        msg = `Wprowadziłeś wartość: ${alfaS} \n\n wartość o jaką Ciebie prosimy ma znajdować się w zakresie liczb do 30 do 75 (włącznie) \n\n wartość ta ma się trzymać z daleka od znaków takich jak '/',';',']' itd. itp. (z wyjątkiem znaku '.' lub ',' które można stosować JEDEN RAZ). \n\n Wartość ta nie może zawierać również liter, chyba, że jest to litera 'e', którą można wprowadzić raz.`
        if (alfa < 30) {
            msg += `Wartość alfy musi być większa bądź równa 30! \n\n Podaj wartość jeszcze raz`
        }
        if (alfa > 75) {
            msg += `Wartość alfy musi być mniejsza bądź równa 75! \n\n Podaj wartość jeszcze raz`
        }
        console.log(`${alfaS} -> ${alfa}`)
    } while (alfaS < 30 || alfaS > 70 || alfa != alfaS);
    
    let b, bS
    msg = "Podaj wartość zmiennej b:"
    do {
        bS = prompt(msg, 5)
        bS = bS != null ? bS.replace(",", ".") : "[anuluj]"
        b = parseFloat(bS)
        msg = `Wprowadziłeś: ${bS} \n\n Wartość o jaką Ciebie prosimy ma być, jakąkolwiek liczbą składającą się z cyfr, ewentualnie z takich znaków jak ',','.' lub 'e'. Wszystkie jednak te znaki specjalne można użyć tylko RAZ!!! \n\n Wprowadź zmienną jeszcze raz. Liczba musi być również mniejsza bądź ewentualnie równa zmiennej c!`
        if (b>c) {
            msg += `Wartość jaką chcemy od Ciebie uzyskac ma być mniejsza bądź równa liczbie c \n\n Spróbuj jeszcze raz!`
        }
        console.log(`${bS} -> ${b}`)
    } while (b != bS || b > c);

    
    const a = []
    let min = -3.45
    let max = 6.8764
    min = min * 1E4
    max = max * 1E4
    console.log(min,max)
    for (let i = 0; i < 13; i++) {
        val = Math.trunc(Math.random()*(max-min+1))+min
        val /= 1E4
        // val.toString().replace(".", ",")
        a.push(val)
        // document.write(val.toString().replace(".",",")+"</br>")
    }
    console.log(a)




    const x = []
    let mini = b
    let maxi = c+10
    mini = mini * 1E4
    maxi = maxi * 1E4
    console.log(mini,maxi)
    for (let i = 0; i < 13; i++) {
        val = Math.trunc(Math.random()*(maxi-mini+1))+mini
        val /= 1E4
        // val.toString().replace(".", ",")
        x.push(val)
        do {
            if (x[i]==0) {
                x.pop
            }
            x.push(Math.floor(Math.random()*(maxi)+mini))
        } while (x[i]==0);
        // document.write(val.toString().replace(".",",")+"</br>")
    }
    console.log(x)

    let sigma = 0
    for (let i = 0; i < 13; i++) { 
        sigma = sigma + Math.abs(((Math.PI / Math.cos(alfa) + a[i]) * b) / x[i] ** (b - a[i]))
        if (i==13) {
            break
        }
    }
    sigma = parseFloat(sigma)
    console.log(sigma)

    let gamma = 0
    gamma = sigma ** (1 / 8) + beta
    gamma = parseFloat(gamma)

    document.write(`<p><img src="./zadanko.JPG" alt="zdjęcie zadania"> </br></br> Po krótkich obliczeniach wychodzi, że: </br></br> Wartość gammy przy podanych danych wynosi: ${gamma}.</p>`)
    
    
    
}

// let binT;
// do {
// 	binS = prompt(msg, 1000000);
// 	if (binS != null) {
// 		binT = binS.split("");
// 	} else return 0;
// 	var binarna = false;
// 	for (let i=0; i< binT.length; i++)
// 		if (binT[i]==1 || binT[i]==0) {
// 			binarna = true;
// 		else {
// 			binarna = false;
// 			break;
// 		}
// 	}
// 	binS = binT.map((bit) -> {
// 		if (bit === "1") {
// 		return "0";
// 		} else {
// 			return "1";
// 		}
// 	});
// 	binS = binS.join("");
// 	msg = 'Wprowadziłeś ${binS}. Wartość jest niepoprawna pamiętaj, aby podać iczbę (BIN). Zakres 7 bitów';
// 	msg += "Podaj wartość ponownie: ";
// 	bin = parseInt(binS, 2);
// 	} while (!binarna || binT.length > 7);	
	








