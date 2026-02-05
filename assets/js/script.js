document.addEventListener('DOMContentLoaded', function () {
  $('.nav-carousel').owlCarousel({
    loop: true,
    margin: 20,
    nav: true,
    dots: false,
    navText: [
      '<span class="owl-prev"><img src="./assets/images/left_arrow.png" alt="Previous"></span>',
  '<span class="owl-next"><img src="./assets/images/right_arrow.png" alt="Next"></span>'
    ],
    responsive: {
      0: { items: 1 },
      768: { items: 2 },
      1024: { items: 3 }
    }
  });
});