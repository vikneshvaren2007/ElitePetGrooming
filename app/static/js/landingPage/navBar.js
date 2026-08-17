//  hide navar when scrolling 
let lastScroll = 0;
const header = document.querySelector('.appHeader');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll && currentScroll > 100) {
        // user scrolls down → hide header
        header.classList.add('hideHeader');
    } else {
        // user scrolls up → show header
        header.classList.remove('hideHeader');
    }

    lastScroll = currentScroll;
});


