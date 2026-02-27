let images = [
  "images/1.jpg",
  "images/2.jpg",
  "images/3.jpg",
  "images/4.jpg"
];

let current = 0;

function openLightbox(index){
  current = index;
  document.getElementById("lightbox").style.display = "block";
  document.getElementById("lightbox-img").src = images[current];
}

function closeLightbox(){
  document.getElementById("lightbox").style.display = "none";
}

function next(){
  current = (current + 1) % images.length;
  document.getElementById("lightbox-img").src = images[current];
}

function prev(){
  current = (current - 1 + images.length) % images.length;
  document.getElementById("lightbox-img").src = images[current];
}

function filterImages(category){
  let imgs = document.querySelectorAll(".gallery img");

  imgs.forEach(img => {
    if(category === "all" || img.classList.contains(category)){
      img.style.display = "block";
    } else {
      img.style.display = "none";
    }
  });
}