
// Dropdown menu mobile
const navbar = document.getElementById('mobile-nav-button');
const slider = document.getElementById('mobile-navbar-slider');
const bars = document.querySelectorAll('.bar');
navbar.addEventListener('click', function() {
  bars.forEach(bar => { bar.classList.toggle('change'); });
  slider.classList.toggle('nav-slider-active');
    // // Move the button along with the slider
    // if (slider.classList.contains('nav-slider-active')) {
    //   navbar.style.transform = 'translateX(250px)';
    // } else {
    //   navbar.style.transform = 'translateX(0)';
    // }
});

// Close the slider if clicking outside
document.addEventListener('click', function(event) {
  if (!slider.contains(event.target) && !navbar.contains(event.target)) {
      bars.forEach(bar => { bar.classList.remove('change'); });
      slider.classList.remove('nav-slider-active');
      navbar.style.transform = 'translateX(0)';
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

  //Buffering of images
  function loaded() {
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
  //!!!!!Set a timeout to test when loading screen appears!!!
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


// Copy email to clipboard

// The email you want to copy
try {
  const copyButton = document.getElementById('copyButton');
  const successIcon = document.getElementById('successIcon');
  // const email = document.getElementById('email').textContent;
} catch (error) {
  console.error('no copy button found');
}
const email = "sinoj.singam@gmail.com";
let timeoutId;

try{
  
  copyButton.addEventListener('click', function() {
    // Copy email to clipboard
    navigator.clipboard.writeText(email).then(() => {
        // Show success icon and hide copy button
        copyButton.classList.add('hidden');
        successIcon.classList.remove('hidden');
        // Clear any existing timeout to prevent multiple timers
        if (timeoutId) clearTimeout(timeoutId);
        // Revert back to original icon after 10 seconds
        timeoutId = setTimeout(() => {
            successIcon.classList.add('hidden');
            copyButton.classList.remove('hidden');
        }, 3000);
    }).catch(err => {
        console.error('Failed to copy email: ', err);
    });
  });

} catch (error) {
  console.error('Copy button ignored');
}
