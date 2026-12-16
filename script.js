const canvas = document.getElementById("canvas");
const bottomBar = document.getElementById("bottom-bar");

let block = document.createElement("div");
block.classList.add("block");
canvas.appendChild(block);

let blockY = 0;
let canvasHeight = canvas.offsetHeight;
let blockHeight = block.offsetHeight;

let timerId = setInterval(() => {
  if (blockY + blockHeight >= canvasHeight) {
    clearInterval(timerId);
    block.remove();
  } else {
    blockY += 3;
    block.style.top = `${blockY}px`;
  }
}, 25);
