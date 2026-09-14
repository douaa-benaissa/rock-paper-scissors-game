let userScore = 0; 
let computerScore = 0;

const beats = {
  rock : "scissors",
  paper: "rock",
  scissors: "paper"
};

function openPopup(){
  document.getElementById("popup").style.display = "block"; 
}

function closePopup(){
  document.getElementById("popup").style.display = "none"; 
}

function setBackground(){
  const hour = new Date().getHours(); 
  document.body.classList.remove("night", "sunrise", "sunset", "morning"); 
  if (hour >= 5 && hour < 7){
    document.body.classList.add("sunrise"); 
  } else if (hour >= 7 && hour < 19){
    document.body.classList.add("morning"); 
  } else if (hour >= 19 && hour < 20) {
    document.body.classList.add("sunset"); 
  } else {
    document.body.classList.add("night"); 
  }
}

function handleUserChoice(userChoice, clickedImg){
  document.getElementById("humanHand").src = `assets/images/hand-${userChoice}.png`;
  document.getElementById("statusText").textContent = "Computer is thinking..."; 

  choiceImages.forEach((img) => {
    if (img !== clickedImg) {
      img.style.display = "none";
    }
  });

  setTimeout(() => {
    computerTurn(userChoice); 
  } , 1020); 


  document.querySelector(".rpsIcons").style.display = "none"; 
};

function computerTurn(userChoice){
  const options = ["rock", "paper", "scissors"]; 
  const computerChoice = options[Math.floor(Math.random() * 3)]; 
  document.getElementById("robotHand").src = `assets/images/robot-${computerChoice}.png`;

  let result ; 
  if(userChoice === computerChoice){
    result = "draw"; 
  } else if (beats[userChoice] === computerChoice){
    result = "win"; 
  } else {
    result = "lose"; 
  }

  showResult(result); 
}

function showResult(result){  
  const statusText = document.getElementById("statusText"); 

  if( result === "win"){
    userScore ++; 
    statusText.textContent = "You Won"; 
  } else if (result === "lose"){
    computerScore++; 
    statusText.textContent = "You Lose"; 
  } else {
    statusText.textContent = "DRAW!"; 
  }

  document.getElementById("userScore").textContent = `YOU : ${String(userScore).padStart(2,"0")}`; 
  document.getElementById("computerScore").textContent = `Computer : ${String(computerScore).padStart(2,"0")}`; 
  document.querySelector(".rpsIcons").style.display = "none"; 
  document.getElementById("resultButtons").style.display = "flex"; 



}

setBackground(); 

document.getElementById("exitButton").addEventListener("click" , () => {
  window.location.href = "index.html"
});

const choiceImages = document.querySelectorAll(".rpsIcons img"); 

choiceImages.forEach((img) => {
  img.addEventListener("click", () => {
    handleUserChoice(img.dataset.choice, img); 
  });
});

document.getElementById("continueBtn").addEventListener("click", resetToFightScreen); 


document.getElementById("restartBtn").addEventListener("click", () =>{
  userScore = 0; 
  computerScore = 0 ; 
  document.getElementById("userScore").textContent = "You : 00"; 
  document.getElementById("computerScore").textContent = "Computer : 00"; 

  
  resetToFightScreen();
  
}); 

function resetToFightScreen(){
  document.getElementById("statusText").textContent = "FIGHT !";
  document.getElementById("robotHand").src = "assets/images/robot-rest.png";
  document.getElementById("humanHand").src = "assets/images/hand-rest.png";
  document.getElementById("resultButtons").style.display = "none";
  choiceImages.forEach((img) => (img.style.display = "block"));
  document.querySelector(".rpsIcons").style.display = "flex"; 
}