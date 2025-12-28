
let score = 0;
let cross = true
let audioGO = new Audio('audio.mp3')
let gameOverAudio = new Audio('gameover.mp3')
let isGameOver = false;

audioGO.loop = true;
audioGO.play();

document.onkeydown = function(e){
    console.log("key code is: ", e.keyCode)
    if(e.keyCode == 38){
       const dino = document.querySelector('.dino');
        dino.classList.add('animateDino');
        setTimeout(()=> {
            dino.classList.remove('animateDino')
        }, 700);
    }

    if(e.keyCode == 39){
       const dino = document.querySelector('.dino');
        let dinoX = parseInt(getComputedStyle(dino).left);
        dino.style.left = dinoX + 100 +"px";
        }

    if(e.keyCode == 37){
       const dino = document.querySelector('.dino');
        let dinoX = parseInt(getComputedStyle(dino).left);
        dino.style.left = dinoX - 100 +"px";
        }  
    if(e.keyCode == 32 && isGameOver){
    restartGame();   
    }       
}

setInterval(() =>{
    dino = document.querySelector('.dino');
    gameOver = document.querySelector('.gameOver');
    obstacle = document.querySelector('.obstacle');

   let dx = parseInt(window.getComputedStyle(dino, null).getPropertyValue('left'));
   let dy = parseInt(window.getComputedStyle(dino, null).getPropertyValue('top'));

    let ox = parseInt(window.getComputedStyle(obstacle, null).getPropertyValue('left'));
    let oy = parseInt(window.getComputedStyle(obstacle, null).getPropertyValue('top'));

    let offsetX = Math.abs(dx-ox);
    let offsetY = Math.abs(dy-oy);

    if(offsetX < 70 && offsetY < 50 && !isGameOver){

        isGameOver = true;

        gameOver.innerHTML = "Game Over - Press 'Space' to Start Over";
        obstacle.classList.remove('obstacleAny')

        document.getElementById('restartBtn').style.visibility = 'visible'

        audioGO.pause();
        audioGO.currentTime = 0;

        gameOverAudio.play()
        setTimeout(()=>{
            gameOverAudio.pause();
        },3000)
    }

    else if( offsetX<145 && cross){
        score+=1;
        updateScore(score);
        cross = false;
        setTimeout(() =>{
            cross = true; 
        },1000);
        setTimeout(() => {
             let aniDur =  parseFloat(window.getComputedStyle(obstacle, null).getPropertyValue('animation-duration'));
        let newDur = aniDur - 0.1;
        newDur = Math.max(2 , aniDur - 0.15);
        obstacle.style.animationDuration = newDur + 's';
        },500);
    }

}, 10);

function updateScore(score){
    const scoreCont = document.querySelector('#scoreCont');
    scoreCont.innerHTML = "Your Score "+ score
}

function restartGame(){
    score = 0;
    cross = true;
    updateScore(score);

    gameOver.innerHTML = "Welcome To iDragon - Created By Mojammel";
    gameOver.style.visibility = "hidden";

    obstacle.classList.add("obstacleAny");
    void obstacle.offsetWidth; 
    obstacle.style.animationDuration = '3s';

    const dino = document.querySelector('.dino');
    dino.style.left = '50px';
    document.getElementById('restartBtn').style.visibility = 'hidden';

    audioGO.play();
    isGameOver = false;
}

document.getElementById('restartBtn').addEventListener('click',restartGame);

