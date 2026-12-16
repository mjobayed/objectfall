const canvas = document.getElementById("canvas");
const block = document.getElementById("block");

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
