var image = document.getElementById('bulb');

function turnON(){
    if(image.src != "image/bulb-on.png"){
        image.src = "image/bulb-on.png"
    }
}

function turnOFF(){
    if(image.src != "image/bulb-on.png"){
        image.src = "image/bulb-off.png"
    }
}