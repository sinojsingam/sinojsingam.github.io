// Collapsible div section
var coll = document.getElementsByClassName("collapsible");
// var p = document.getElementsByClassName(".work-title p");
var i;

for (i = 0; i < coll.length; i++) {
  coll[i].addEventListener("click", function() {
    this.classList.toggle("active");
    //rotate arrow
    p = this.querySelector(".work-title p");
    if (p.style.rotate === "-180deg") {
      p.style.rotate = "0deg";
    } else {
      p.style.transition = "0.3s";
      p.style.rotate = "-180deg";
    }
    var content = this.nextElementSibling;
    if (content.style.maxHeight){
      content.style.maxHeight = null;
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
    }
  });
}

