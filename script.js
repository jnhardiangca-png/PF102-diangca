const upbutton = document.getElementById("up");
const leftbutton = document.getElementById("left");
const rightbutton = document.getElementById("right");
const downbutton = document.getElementById("down");
const character = document.getElementById("character");

let x = 0;
let y = 0;

if (character) {
    character.style.position = "absolute";
    character.style.left = x + "px";
    character.style.top = y + "px";
} else {
    console.warn("#character element not found");
}

function movecharacter(direction) {
    const step = 100;
    console.log(`Moving ${direction}`);

    switch (direction) {
        case "up":
            y -= step;
            break;
        case "down":
            y += step;
            break;
        case "left":
            x -= step;
            if (character) character.style.transform = "scaleX(1)";
            break;
        case "right":
            x += step;
            if (character) character.style.transform = "scaleX(-1)";
            break;
        default:
            console.warn("Unknown direction:", direction);
            return;
    }

    if (character) {
        character.style.left = x + "px";
        character.style.top = y + "px";
    }
}

if (upbutton) upbutton.onclick = () => movecharacter("up"); 
if (downbutton) downbutton.onclick = () => movecharacter("down");
if (leftbutton) leftbutton.onclick = () => movecharacter("left"); 
if (rightbutton) rightbutton.onclick = () => movecharacter("right"); 