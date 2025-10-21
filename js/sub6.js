'use strict';
const map_ttls = document.querySelectorAll('.sub6 .inner .map_wrap ul li .map_title');
const map_lis = document.querySelectorAll('.sub6 .inner .map_wrap ul li .map_list');
const map_icon = document.querySelectorAll('.sub6 .inner .map_wrap ul li .map_title i');
const map_a = document.querySelectorAll('.sub6 .inner .map_wrap ul li .map_list ul li a');
let acc_open;

map_ttls.forEach((ttl, idx) => {
    ttl.addEventListener('click', (e) => {
        acc_open = e.currentTarget.classList.contains('on');
        map_ttls.forEach((item, i) => {
            item.classList.remove('on');
            map_lis[i].classList.remove('on');
            map_icon[i].classList.replace('xi-angle-up', 'xi-angle-down');
        });
        if (!acc_open) {
            e.currentTarget.classList.add('on');
            map_lis[idx].classList.add('on');
            map_icon[idx].classList.replace('xi-angle-down', 'xi-angle-up');
        }
    });
});

map_a.forEach((a) => {
    a.addEventListener('click', (e) => {
        e.preventDefault();
    });
});
