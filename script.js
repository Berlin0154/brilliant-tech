document.addEventListener('DOMContentLoaded', () => {
  const bgImages = [
    'download (7).jpg',
    'images (2).jpg',
    'images (3).jpg',
    'images (1).jpg'
  ];

  let currentIndex = 0;

  function changeBackground() {
    currentIndex = (currentIndex + 1) % bgImages.length;
    document.body.style.background = `
      linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)),
      url('${bgImages[currentIndex]}') center/cover no-repeat fixed
    `;
  }

  // Initial background set
  changeBackground();

  // Change every 30 seconds
  setInterval(changeBackground, 30000);
});