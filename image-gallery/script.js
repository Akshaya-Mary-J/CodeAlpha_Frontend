const images = [
  "https://picsum.photos/id/1015/800",
  "https://picsum.photos/id/1016/800",
  "https://picsum.photos/id/1018/800",
  "https://picsum.photos/id/1020/800",
  "https://picsum.photos/id/1025/800",
  "https://picsum.photos/id/1022/800",
];

let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  document.getElementById("lightbox").style.display = "flex";
  document.getElementById("lightbox-img").src = images[currentIndex];
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

function changeImage(step) {
  currentIndex = (currentIndex + step + images.length) % images.length;
  document.getElementById("lightbox-img").src = images[currentIndex];
}
