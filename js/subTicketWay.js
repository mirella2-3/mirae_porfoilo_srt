const get = (target) => document.querySelector(target);
const getAll = (target) => document.querySelectorAll(target);

const $lis = getAll('#wrap .allStation li ul li');
const $slct = get('#wrap .selected');

$lis.forEach((item, idx) => {
    item.addEventListener('click', (e) => {
        $lis.forEach((item) => {
            item.classList.remove('on');
        });
        item.classList.add('on');
        Station = e.currentTarget.textContent;
    });
});

$slct.addEventListener('click', (e) => {
    if (window.opener && !window.opener.closed) {
        if (typeof window.opener.receiveStationInfo === 'function') {
            window.opener.receiveStationInfo(Station);
        }
    }
    window.close();
});
