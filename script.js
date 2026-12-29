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

const sleep = (ms) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

const gameLoop = async () => {
  let loopCont = 0;
  while (loopCont < 5) {
    let allBlocksDestroyed = false;
    let blocksRemaining = 5;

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
          blocksRemaining--;
        } else {
          blockY += randBlockY;
          block.style.top = `${blockY}px`;
        }
      }, randSpeed);
    }

    await sleep(6000);

    loopCont++;
  }
};

gameLoop();
