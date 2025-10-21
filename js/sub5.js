'use strict';
const mapPops = document.querySelectorAll('.sub5 .con3 .sr a.mapPop');

mapPops.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        const mapUrl = e.currentTarget.dataset.url;
        window.open(mapUrl, '', 'width=1200, height=800, left=50, top=50');
    });
});
