const btns = getAll('.button .btn ul li');
const lis = getAll('#content table tbody tr');

btns.forEach((item, idx) => {
    item.addEventListener('click', (e) => {
        btns.forEach((item, idx) => {
            item.classList.remove('on');
        });
        item.classList.add('on');
    });
});
lis.forEach((item, idx) => {
    item.addEventListener('mouseenter', (e) => {
        item.classList.add('on');
    });
    item.addEventListener('mouseleave', (e) => {
        item.classList.remove('on');
    });
});
