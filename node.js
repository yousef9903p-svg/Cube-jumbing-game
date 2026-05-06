let box = document.getElementById("player")
let buttun = document.getElementById("jumb")
buttun.onclick = function () {
  box.style.position = "absolute";
  box.style.top = "10%";
  setTimeout(function() {
        box.style.top = "30%";
    }, 250
  ); 
};
