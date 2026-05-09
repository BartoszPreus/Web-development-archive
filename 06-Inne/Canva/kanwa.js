let canva_fringe = document.getElementById("fringe")
let pic_fringe = canva_fringe.getContext("2d")

function fringe() {
    pic_fringe.clearRect(0,0,canva_fringe.width, canva_fringe.height)
    for (let x = 0; x < canva_fringe.width; x++) {
        pic_fringe.strokeStyle = `rgb(${uniRand(255)},${uniRand(255)},${uniRand(255)})`
        pic_fringe.beginPath()
        pic_fringe.moveTo(x, 0)
        pic_fringe.lineTo(x, uniRand(canva_fringe.height))
        pic_fringe.stroke()

    }
}

setInterval("fringe()", 150)

let canva_square = document.getElementById("square")
let pic_square = canva_square.getContext("2d")

function square() {
    for (let x = 0; x < canva_square.width/2; x++) {
        let greyScale = Math.round(510*x/canva_square.width) //255 razy 2
        pic_square.strokeStyle = `rgb(${greyScale},${greyScale},${greyScale})`
        pic_square.strokeRect (x,x,canva_square.width-(2*x),canva_square.width-(2*x))
        pic_square.stroke()        
    }
}

let delta = 0
function arcs() {
    square()
    delta++
    for (let q = 0; q < 16; q++) {
        pic_square.beginPath()
        pic_square.arc(canva_square.width/2, canva_square.height/2, canva_square.width/10+q*canva_square.width/40, angleToRad(delta), angleToRad(delta+5))
        pic_square.stroke()
        
    }
}
setInterval("arcs()", 20)