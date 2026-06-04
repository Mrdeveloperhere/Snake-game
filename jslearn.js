const board = document.querySelector(".board");
let highScore = document.querySelector("#high-score");
let score = document.querySelector("#score");
let restartBtn = document.querySelector("#restart-btn");



let time = document.querySelector("#time");
const startBtn = document.getElementById("start-btn");
const resetBtn = document.getElementById("restart-btn");



let highScoreValue = localStorage.getItem("highScore") || 0;

  
let scoreValue =0;
let timeValue = `00:00:00`;
let timerInterval = null;


highScore.textContent = highScoreValue;
score.textContent = scoreValue;
time.textContent = timeValue;

const blockHeight = 50;
const blockWidth = 50;
const boardHeight = board.clientHeight;
const boardWidth = board.clientWidth;

const cols = Math.floor(boardWidth / blockWidth);
const rows = Math.floor(boardHeight / blockHeight);

const blocks = {};
const snake = [{ x: 1, y: 3 }]; // x is row, y is column
let direction = "left";
let food = {x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)};











// Dynamically create blocks based on the calculated rows and columns
for (let i = 0; i < rows; i++) {
  for (let j = 0; j < cols; j++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${i},${j}`] = block; // block reference stored in an object for easy access mean its have coordinate as key and block element as value
  }
}

// Function to draw the snake on the board
function drawSnake() {
  snake.forEach((segment) => {
    const block = blocks[`${segment.x},${segment.y}`];

    if (block) {
      block.classList.add("fill");
    }
  });
}

// Remove snake from old position
function clearSnake() {
  snake.forEach((segment) => {
    const block = blocks[`${segment.x},${segment.y}`];

    if (block) {
      block.classList.remove("fill");
    }
  });
}





const gameCode =  function() {

blocks[`${food.x},${food.y}`].classList.add("food");
  let head;

  if (direction === "left") {
    head = {
      x: snake[0].x,
      y: snake[0].y - 1,
    };
  } else if (direction === "right") {
    head = {
      x: snake[0].x,
      y: snake[0].y + 1,
    };
  } else if (direction === "up") {
    head = {
      x: snake[0].x - 1,
      y: snake[0].y,
    };
  } else if (direction === "down") {
    head = {
      x: snake[0].x + 1,
      y: snake[0].y,
    };
  }


  if (head.x === food.x && head.y === food.y) {
       // remove old food
    blocks[`${food.x},${food.y}`].classList.remove("food");

    // generate new food
    food = {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols)
    };

    // draw new food
    blocks[`${food.x},${food.y}`].classList.add("food");
    scoreValue += 10;
    score.textContent = scoreValue;

    if (scoreValue > highScoreValue) {
      highScoreValue = scoreValue;
       localStorage.setItem("highScore", highScoreValue.toString());
         highScoreValue = localStorage.getItem("highScore") || 0;
      highScore.textContent = highScoreValue;
      
      }


    if (snake.length < rows * cols) {
       snake.push({ ...snake[snake.length - 1] });
    }
     if (snake.length === rows * cols) {
      clearInterval(gameLoop);
      
      if (scoreValue > highScoreValue) {
        highScoreValue = scoreValue;
        highScore.textContent = highScoreValue;
      }
      document.querySelector(".modal").style.display = "none";
      document.querySelector(".modal1").style.display = "flex";
      return ;
    }
  } 
  
  
  // if snake collides with itself
  if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
    clearInterval(gameLoop);
    document.querySelector(".modal").style.display = "none";
    

      document.querySelector(".modal1").style.display = "flex";
    return ;
  }


  // Wall collision
  
    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
      clearInterval(gameLoop);
      document.querySelector(".modal").style.display = "none";
      
        
      document.querySelector(".modal1").style.display = "flex";
      return ;
    }
  
 

  clearSnake();

  snake.unshift(head);
  snake.pop();
  drawSnake();

}
// Draw initial snake

gameCode();



//score


// start game 
startBtn.addEventListener("click" ,()=>{
    document.querySelector(".modal").style.display = "none";
    
    // Start the game loop
    gameLoop = setInterval(() => {
        gameCode();
    }, 350);

    // Start the timer
    timerInterval = setInterval(() => {
        const currentTime = new Date();
        const elapsedTime = new Date(currentTime - startTime);
        const hours = String(elapsedTime.getUTCHours()).padStart(2, "0");
        const minutes = String(elapsedTime.getUTCMinutes()).padStart(2, "0");
        const seconds = String(elapsedTime.getUTCSeconds()).padStart(2, "0");
        time.textContent = `${hours}:${minutes}:${seconds}`;
    }, 1000);

     const startTime = new Date();
}
);

// reset game
resetBtn.addEventListener("click", () => {
    document.querySelector(".modal1").style.display = "none";
        document.querySelector(".modal").style.display = "none";
    // Reset game state
    gameLoop = setInterval(() => {
        gameCode();
    }, 350);

    clearInterval(timerInterval);
    timerInterval = null;


 /// Remove food from old position
    blocks[`${food.x},${food.y}`].classList.remove("food");
    snake.forEach((segment) => {
        const block = blocks[`${segment.x},${segment.y}`];
        if (block) {
            block.classList.remove("fill");
        }
    });
// new food position
    snake.length = 0;
    snake.push({ x: 1, y: 3 });
    direction = "left";
    food = {x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)};
    scoreValue = 0;
    score.textContent = scoreValue;
    

});




// Controls
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" && direction !== "right") {
    direction = "left";
  }
  if (e.key === "ArrowRight" && direction !== "left") {
    direction = "right";
  }
  if (e.key === "ArrowUp" && direction !== "down") {
    direction = "up";
  }
  if (e.key === "ArrowDown" && direction !== "up") {
    direction = "down";
  }
 

});
