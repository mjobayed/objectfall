const canvas = document.getElementById("canvas");
const bottomBar = document.getElementById("bottom-bar");

let score = 0;

const createBlock = (x) => {
  let block = document.createElement("div");
  block.classList.add("block");
  block.style.left = `${x}px`;
  canvas.appendChild(block);
  return block;
};

for (let i = 0; i <= 5; i++) {
  let block = createBlock(100 + i * 100);
  console.log(block);
  let blockY = 0;
  let canvasHeight = canvas.offsetHeight;
  let blockHeight = block.offsetHeight;
  let randSpeed = Math.floor(Math.random() * 30) + 20;

  let timerId = setInterval(() => {
    if (blockY + blockHeight >= canvasHeight - 10) {
      clearInterval(timerId);
      score++;
      block.remove();
      console.log(score);
    } else {
      blockY += 3;
      block.style.top = `${blockY}px`;
    }
  }, randSpeed);
}
