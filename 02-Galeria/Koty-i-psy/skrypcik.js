function funkcja1(id, new_src) {
    funkcja3(id, new_src);
    document.getElementById('zmiana').src = new_src;

}

function funkcja2(id, new_src) {
    document.getElementById(id).src = new_src;
}

function funkcja3(id, new_src) {
    document.getElementById(id).src = new_src;
}    
