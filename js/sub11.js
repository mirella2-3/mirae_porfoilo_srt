import data from './data.js';
import videoData from './videoData.js';

//서브페이지의 공통부분
const subVisual = () => {};
const subText = () => {};
const subBanner = () => {};

// 페이지별 함수
//sub1
const aaa = () => {
    const x = document.querySelector('.sub1 .aa');
};
//sub2
const subTab = () => {};
const subTabBanner = () => {};
const news = () => {};
//sub3
const gallery = () => {};

//sub4
const videoList = () => {};

//sub5

const sub1 = () => {
    aaa();
};
const sub2 = () => {
    subTab();
    subTabBanner();
    news();
};
const sub3 = () => {
    gallery();
};
const sub4 = () => {
    videoList();
};
const sub5 = () => {};

//
const subInit = () => {
    //서브의 공통부분
    subVisual();
    subText();
    subBanner();

    //페이지별 sub 함수호출
    if (location.pathname.split('/').pop() === 'sub1.html') {
        sub1();
    }
    if (location.pathname.split('/').pop() === 'sub2.html') {
        sub2();
    }
    if (location.pathname.split('/').pop() === 'sub3.html') {
        sub3();
    }
    if (location.pathname.split('/').pop() === 'sub4.html') {
        sub4();
    }
    if (location.pathname.split('/').pop() === 'sub5.html') {
        sub5();
    }
};

(() => {
    subInit();
})();
