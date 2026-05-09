
var pomocnicza = 1

function naduze(ktory) {
    duzy = document.getElementById('duzy')
    duzy.src = ktory+'.jpg'
}

function przod() {
    duzy = document.getElementById('duzy')
    pomocnicza += 1
    if (pomocnicza>5) {
        pomocnicza = 1
    }
    duzy.src = pomocnicza+'.jpg'
}



function tyl() {
    duzy = document.getElementById('duzy')
    pomocnicza -= 1
    if (pomocnicza<1) {
        pomocnicza = 5
    }
    duzy.src = pomocnicza+'.jpg'
}