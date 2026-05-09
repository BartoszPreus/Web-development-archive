function funkcja1(index) {
    let edytowalny = document.getElementById('edytowalny') 
    let liczba = document.getElementById('liczba').value
    let listaa = document.getElementById('listaa').value
    if (index == 1) {
        edytowalny.style.color = 'red'
        edytowalny.style.fontSize = `${liczba}%`
    }
    else if (index == 2) {
        edytowalny.style.color = 'green'
        edytowalny.style.fontSize = `${liczba}%`
    }
    else {
        edytowalny.style.color = 'blue'
        edytowalny.style.fontSize = `${liczba}%`
    }

    if (listaa == 1) {
        edytowalny.innerHTML = 'To jest przykład paragrafu, który może być dowolnie formatowany przez JavaScript'
    }
    else {
        edytowalny.innerHTML = '<i>To jest przykład paragrafu, który może być dowolnie formatowany przez JavaScript</i>'
    }
}