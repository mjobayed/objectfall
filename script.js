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
  let randSpawnY = Math.floor(Math.random() * 200) + 50;
  let blockY = -randSpawnY;
  let canvasHeight = canvas.offsetHeight;
  let blockHeight = block.offsetHeight;
  let randSpeed = Math.floor(Math.random() * 10) + 15;
  let randBlockY = Math.floor(Math.random() * 4) + 2;

  let timerId = setInterval(() => {
    if (blockY + blockHeight >= canvasHeight - 10) {
      clearInterval(timerId);
      score++;
      block.remove();
    } else {
      blockY += randBlockY;
      block.style.top = `${blockY}px`;
    }
  }, randSpeed);
}
