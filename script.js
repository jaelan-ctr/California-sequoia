 const modal = document.getElementById("signOnModal");
const btn = document.getElementById("signOnBtn");
const closeBtn = document.querySelector(".close");

btn.onclick = function() {
  modal.style.display = "block";
}

closeBtn.onclick = function() {
  modal.style.display = "none";
}

window.onclick = function(event) {
  if(event.target === modal) {
    modal.style.display = "none";
  }
}