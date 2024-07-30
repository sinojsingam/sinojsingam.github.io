
// Dropdown menu toggle
const dropdownToggle = document.querySelector('.dropdown');
const dropdownMenu = document.querySelector('.dropdown-content');
// // Toggle dropdown menu on touch/click
dropdownToggle.addEventListener('click', function() {
  dropdownMenu.style.display = 'block';
});

  // Hide dropdown menu if clicking outside of it
document.addEventListener('click', function(event) {
  if (!dropdownToggle.contains(event.target) && !dropdownMenu.contains(event.target)) {
    dropdownMenu.style.display = 'none';
  }
});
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

var delayInMilliseconds = 2 * 1000; //5 seconds

// LOADING SCRIPT
// var imgDiv = document.getElementById('acx');
// var img = imgDiv.querySelector("img");

// const div = document.createElement("div");
// const loading_cont = document.createElement("div");
// const loader = document.createElement("div");


// div.className = "loading-screen";
// loading_cont.className = "loading-container";
// loader.className = "loader";
// imgDiv.append(div);
// div.append(loading_cont);
// loading_cont.append(loader);
// function loaded() {
//   console.log('buffer map loaded')
//   div.style.opacity = 0;
// }


// setTimeout(function() {
//   if (img.complete) {
//     loaded()
//   } else {
//     img.addEventListener('load', loaded)
//     img.addEventListener('error', function() {
//         alert('error')
//     })
//   }
// }, delayInMilliseconds);

// Select all elements with the class 'acx'
var imgDivs = document.querySelectorAll('.imgDiv');

// Function to handle the loading screen and image load event
function handleImageLoading(imgDiv) {
  var img = imgDiv.querySelector("img");
  img.style.opacity = 0;
  const loading_screen = document.createElement("div");
  const loading_cont = document.createElement("div");
  const loader = document.createElement("div");

  loading_screen.className = "loading-screen";
  loading_cont.className = "loading-container";
  loader.className = "loader";
  imgDiv.append(loading_screen);
  loading_screen.append(loading_cont);
  loading_cont.append(loader);

  function loaded() {
    console.log('buffer map loaded');
    loading_screen.style.opacity = 0;
    img.style.opacity = 1;
    loader.style.display = "none";
  }
  if (img.complete) {
    loaded();
  } else {
    img.addEventListener('load', loaded);
    img.addEventListener('error', function() {
      alert('error');
    });
  }
  // !!!!!Set a timeout to test when loading screen appears
  // setTimeout(function() {
  //   if (img.complete) {
  //     loaded();
  //   } else {
  //     img.addEventListener('load', loaded);
  //     img.addEventListener('error', function() {
  //       alert('error');
  //     });
  //   }
  // }, delayInMilliseconds);
}

// Loop through each imgDiv and apply the loading logic
imgDivs.forEach(handleImageLoading);
