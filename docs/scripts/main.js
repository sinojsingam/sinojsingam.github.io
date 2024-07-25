// Collapsible div section
var coll = document.getElementsByClassName("collapsible");
// var p = document.getElementsByClassName(".work-title p");
var i;

for (i = 0; i < coll.length; i++) {
  coll[i].addEventListener("click", function() {
    this.classList.toggle("active");
    //rotate arrow
    downarrow = this.querySelector(".work-title img");
    if (downarrow.style.rotate === "-180deg") {
      downarrow.style.rotate = "0deg";
    } else {
      downarrow.style.transition = "0.3s";
      downarrow.style.rotate = "-180deg";
    }
    var content = this.nextElementSibling;
    if (content.style.maxHeight){
      content.style.maxHeight = null;
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
    }
  });
}


// LOADING SCRIPT
var img = document.getElementById('acx')
document.body.appendChild(div)
function loaded() {
  console.log('buffer map loaded')
}

if (img.complete===false) {
  loaded(console.log('buffer map not loaded'))
} else {
  img.addEventListener('load', loaded)
  img.addEventListener('error', function() {
      alert('error')
  })
}
