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
    document.body.classList.add("sunset"); 
  } else if (hour >= 7 && hour < 19){
    document.body.classList.add("morning"); 
  } else if (hour >= 19 && hour < 20) {
    document.body.classList.add("sunset"); 
  } else {
    document.body.classList.add("night"); 
  }
}

setBackground(); 

document.getElementsById("exitButton").addEventListener("click" , () => {
  window.location.href = "index.html"
});