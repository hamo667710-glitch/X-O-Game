const boardElement = document.getElementById("board");
const statusText = document.getElementById("status");
const menu = document.getElementById("menu");
const game = document.getElementById("game");

let board = ["","","","","","","","",""];
let currentPlayer = "X";
let gameOver = false;
let mode = "";
let difficulty = "";

/* ===== MENU FUNCTIONS ===== */

function startFriend(){
    mode = "friend";
    menu.classList.add("hidden");
    game.classList.remove("hidden");
    restart();
}

function showDifficulty(){
    document.getElementById("difficultyMenu").classList.remove("hidden");
}

function startAI(level){
    mode = "ai";
    difficulty = level;
    menu.classList.add("hidden");
    game.classList.remove("hidden");
    restart();
}

function backToMenu(){
    game.classList.add("hidden");
    menu.classList.remove("hidden");
}

/* ===== GAME FUNCTIONS ===== */

function createBoard(){
    boardElement.innerHTML = "";

    board.forEach((cell, index) => {
        const div = document.createElement("div");
        div.classList.add("cell");
        div.innerText = cell;
        div.addEventListener("click", () => handleMove(index));
        boardElement.appendChild(div);
    });
}

function handleMove(index){
    if (board[index] !== "" || gameOver) return;

    board[index] = currentPlayer;
    createBoard();

    if (checkWinner()){
        statusText.innerText = currentPlayer + " Wins!";
        gameOver = true;
        return;
    }

    if (!board.includes("")){
        statusText.innerText = "Draw!";
        gameOver = true;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    if (mode === "ai" && currentPlayer === "O"){
        setTimeout(aiMove, 500);
    }
}

function aiMove(){
    let move;

    if (difficulty === "easy"){
        let empty = board.map((v,i)=> v===""?i:null).filter(v=>v!==null);
        move = empty[Math.floor(Math.random()*empty.length)];
    }
    else {
        move = minimax(board, "O").index;
    }

    board[move] = "O";
    createBoard();

    if (checkWinner()){
        statusText.innerText = "Computer Wins!";
        gameOver = true;
        return;
    }

    currentPlayer = "X";
}

function checkWinner(){
    const combos = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    return combos.some(combo => {
        if (board[combo[0]] &&
            board[combo[0]] === board[combo[1]] &&
            board[combo[1]] === board[combo[2]]) {

            document.querySelectorAll(".cell")[combo[0]].classList.add("win");
            document.querySelectorAll(".cell")[combo[1]].classList.add("win");
            document.querySelectorAll(".cell")[combo[2]].classList.add("win");
            return true;
        }
    });
}

function minimax(newBoard, player){
    const empty = newBoard.map((v,i)=> v===""?i:null).filter(v=>v!==null);

    if (checkStaticWin(newBoard, "X")) return {score:-10};
    if (checkStaticWin(newBoard, "O")) return {score:10};
    if (empty.length === 0) return {score:0};

    let moves = [];

    for (let i=0;i<empty.length;i++){
        let move = {};
        move.index = empty[i];
        newBoard[empty[i]] = player;

        let result = minimax(newBoard, player==="O"?"X":"O");
        move.score = result.score;

        newBoard[empty[i]] = "";
        moves.push(move);
    }

    let bestMove;
    if (player==="O"){
        let bestScore = -10000;
        for (let i=0;i<moves.length;i++){
            if (moves[i].score > bestScore){
                bestScore = moves[i].score;
                bestMove = i;
            }
        }
    } else {
        let bestScore = 10000;
        for (let i=0;i<moves.length;i++){
            if (moves[i].score < bestScore){
                bestScore = moves[i].score;
                bestMove = i;
            }
        }
    }

    return moves[bestMove];
}

function checkStaticWin(boardState, player){
    const combos = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    return combos.some(combo =>
        boardState[combo[0]]===player &&
        boardState[combo[1]]===player &&
        boardState[combo[2]]===player
    );
}

function restart(){
    board = ["","","","","","","","",""];
    currentPlayer="X";
    gameOver=false;
    statusText.innerText="";
    createBoard();
}

createBoard();