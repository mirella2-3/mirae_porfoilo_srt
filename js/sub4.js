'use strict';
const csLinks = document.querySelectorAll('.sub4 .csBigBox .tab li a');
const csContents = document.querySelectorAll('.sub4 .csBigBox .conBox .content');

const csTab = () => {
    csLinks.forEach((cspage) => {
        cspage.addEventListener('click', (e) => {
            let tg = e.currentTarget;
            let thisID = tg.dataset.id;
            let tabid = document.getElementById(thisID);
            csLinks.forEach((link) => link.classList.remove('on'));
            csContents.forEach((link) => link.classList.remove('on'));
            tg.classList.add('on');
            tabid.classList.add('on');
        });
    });
};

(() => {
    csTab();
})();
