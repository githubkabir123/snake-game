
    // Game Constants & Variables
    const bord = document.getElementById("bord");
    const scoreBox = document.getElementById("scoreBox");
    const highScoreBox = document.getElementById("highScoreBox");

    let inputDir = { x: 0, y: 0 };
    const snakeFoodSound = new Audio("snake-files/food.mp3");
    const gameOverSound = new Audio("snake-files/gameover.mp3");
    const snakeMoveSound = new Audio("snake-files/move.mp3");
    const backgroundSound = new Audio("snake-files/music.mp3");

    let lastPaintTime = 0;
    const speed = 10;
    let score = 0;
    let highScore = localStorage.getItem("highScore") || 0;

    let snakeArr = [{ x: 13, y: 15 }];
    let food = { x: 6, y: 7 };

    // Update high score display on load
    highScoreBox.innerHTML = "High Score: " + highScore;

    // Collision Detection
    function isCollide(sarry) {
      for (let i = 1; i < sarry.length; i++) {
        if (sarry[i].x === sarry[0].x && sarry[i].y === sarry[0].y) return true;
      }
      return (
        sarry[0].x >= 18 ||
        sarry[0].x <= 0 ||
        sarry[0].y >= 18 ||
        sarry[0].y <= 0
      );
    }

    // Main Game Function
    function main(cTime) {
      window.requestAnimationFrame(main);
      if ((cTime - lastPaintTime) / 1000 < 1 / speed) return;
      lastPaintTime = cTime;
      gameEngine();
    }

    function gameEngine() {
      // Snake Collides
      if (isCollide(snakeArr)) {
        gameOverSound.play();
        backgroundSound.pause();
        alert("Game Over! Press OK to restart.");
        inputDir = { x: 0, y: 0 };
        snakeArr = [{ x: 13, y: 15 }];
        score = 0;
        scoreBox.innerHTML = "Score: " + score;
        backgroundSound.play();
      }

      // Snake Eats Food
      if (snakeArr[0].x === food.x && snakeArr[0].y === food.y) {
        score++;
        scoreBox.innerHTML = "Score: " + score;

        if (score > highScore) {
          highScore = score;
          localStorage.setItem("highScore", highScore);
          highScoreBox.innerHTML = "High Score: " + highScore;
        }

        snakeFoodSound.play();
        snakeArr.unshift({
          x: snakeArr[0].x + inputDir.x,
          y: snakeArr[0].y + inputDir.y,
        });

        let a = 2,
          b = 16;
        food = {
          x: Math.floor(a + (b - a) * Math.random()),
          y: Math.floor(a + (b - a) * Math.random()),
        };
      }

      // Move the Snake
      for (let i = snakeArr.length - 2; i >= 0; i--) {
        snakeArr[i + 1] = { ...snakeArr[i] };
      }

      snakeArr[0].x += inputDir.x;
      snakeArr[0].y += inputDir.y;

      // Display the Snake and Food
      bord.innerHTML = "";

      snakeArr.forEach((e, index) => {
        const snakeElement = document.createElement("div");
        snakeElement.style.gridRowStart = e.y;
        snakeElement.style.gridColumnStart = e.x;
        snakeElement.classList.add(index === 0 ? "head" : "snake");
        bord.appendChild(snakeElement);
      });

      const foodElement = document.createElement("div");
      foodElement.style.gridRowStart = food.y;
      foodElement.style.gridColumnStart = food.x;
      foodElement.classList.add("food");
      bord.appendChild(foodElement);
    }

    // Keyboard Controls
    window.addEventListener("keydown", (e) => {
      inputDir = { x: 0, y: 1 };
      snakeMoveSound.play();
      backgroundSound.play();

      switch (e.key) {
        case "ArrowUp":
          inputDir = { x: 0, y: -1 };
          break;
        case "ArrowDown":
          inputDir = { x: 0, y: 1 };
          break;
        case "ArrowLeft":
          inputDir = { x: -1, y: 0 };
          break;
        case "ArrowRight":
          inputDir = { x: 1, y: 0 };
          break;
      }
    });

    // Mobile Button Controls
    document.getElementById("up-btn").addEventListener("click", () => {
      inputDir = { x: 0, y: -1 };
    });
    document.getElementById("down-btn").addEventListener("click", () => {
      inputDir = { x: 0, y: 1 };
    });
    document.getElementById("left-btn").addEventListener("click", () => {
      inputDir = { x: -1, y: 0 };
    });
    document.getElementById("right-btn").addEventListener("click", () => {
      inputDir = { x: 1, y: 0 };
    });

    // Start the game
    window.requestAnimationFrame(main);
  