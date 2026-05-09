


// function skrypt() {
//     var haslo = document.getElementById('haslo');
//     let haselko = [];
//     zmienna = 0;
//     haselko = haslo.value.split('');
//     var wynik = document.getElementById('wynik');
//     // haselko.length == 0
//     if (haselko.length == 0) {
//         wynik.innerHTML = 'WPISZ HASŁO!';
//     }

//     if (haselko.length<7 && haselko.length>3) {
//         for (let j = 0; j < haselko.length; j++) {
//             if (Number.isInteger(haselko[j])) {
//                 wynik.innerHTML = 'ŚREDNIE';
//             }
//             else {
//                 wynik.innerHTML = 'SŁABE';
//             }
//         }        
//     }

//     if (haselko.length>=7) {
//         for (let i = 0; i < haselko.length; i++) {
//             if (Number.isInteger(haselko[i])) {
//                 wynik.innerHTML = 'DOBRE';
//                 console.log(Number.isInteger(haselko[i]))
//             }
//             else {
//                 wynik.innerHTML = 'SŁABE';
//             }
//         }
//     }

//     else {
//         wynik.innerHTML = 'SŁABE';
//     }
//     console.log(haselko.length)
//     console.log(haselko)
// }

function skrypt() {
    var haslo = document.getElementById("haslo").value;
    var wynik = document.getElementById("wynik");

    if (haslo === "") {
        wynik.innerHTML = "WPISZ HASŁO!";
        wynik.style.color = "red";
    } else if (haslo.length >= 7 && /\d/.test(haslo)) {
        wynik.innerHTML = "DOBRE";
        wynik.style.color = "green";
    } else if (haslo.length >= 4 && haslo.length <= 6 && /\d/.test(haslo)) {
        wynik.innerHTML = "ŚREDNIE";
        wynik.style.color = "blue";
    } else {
        wynik.innerHTML = "SŁABE";
        wynik.style.color = "yellow";
    }
}