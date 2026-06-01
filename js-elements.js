//Javascript for the Image Slider on page3, Gallery
let photoIndex = 1;

function showPhotos(n) {
    let i;
    let photos = document.getElementsByClassName("photos");
    let dots = document.getElementsByClassName("dot");


    if (photos.length === 0) {
        return; 
    }

    if (n > photos.length) { photoIndex = 1 }
    if (n < 1) { photoIndex = photos.length }

    for (i = 0; i < photos.length; i++) {
        photos[i].style.display = "none";
    }

    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }

    photos[photoIndex - 1].style.display = "block";
    if (dots.length > 0) {
        dots[photoIndex - 1].className += " active";
    }
}

showPhotos(photoIndex);

function plusPhotos(n) {
    showPhotos(photoIndex += n);
}

function currentPhotos(n) {
    showPhotos(photoIndex = n);
}
//End of coding for Image slider


//Collapsable Information block/button on page4, X-Tra
var coll = document.getElementsByClassName("collapsible");
var i;

for (i = 0; i < coll.length; i++) {
  coll[i].addEventListener("click", function() {
    this.classList.toggle("active");
    var content = this.nextElementSibling;
    if (content.style.display === "block") {
      content.style.display = "none";
    } else {
      content.style.display = "block";
    }
  });
}
//End of coding for Information blocks and buttons


//Pop-up form on page5, Find Us 
function openForm() {
    let myForm = document.getElementById("myForm");
    if (myForm) myForm.style.display = "block";
    
    let btn = document.querySelector(".open-button");
    if (btn) btn.style.display = "none";
}

function closeForm() {
    let myForm = document.getElementById("myForm");
    if (myForm) myForm.style.display = "none";
    
    let btn = document.querySelector(".open-button");
    if (btn) btn.style.display = "block";
}
//ENd of coding for Pop-up form 