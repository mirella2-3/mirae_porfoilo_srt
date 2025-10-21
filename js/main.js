import obj from './data.js';
//비주얼배너
const mainBanner = () => {};
//이벤트배너
const eventBanner = () => {};

const con3 = () => {
    let $leftlist = getAll('.main .con3 .left li');
    let $rightpic = get('.main .con3 .right .rightbanner li a img');
    let $prev = get('.main .con3 .right p .prev');
    let $next = get('.main .con3 .right p .next');

    let cnt = 0,
        size = $leftlist.length,
        imgurl = '';

    const banner = () => {
        $leftlist.forEach((itemLi) => {
            itemLi.classList.remove('on');
        });
        $leftlist[cnt].classList.add('on');
        imgurl = `./images/main/bigbanner${cnt}.jpg`;
        $rightpic.setAttribute('src', imgurl);
    };

    $leftlist.forEach((item, idx) => {
        item.addEventListener('mouseenter', (e) => {
            cnt = idx;
            banner();
        });
        item.addEventListener('mouseleave', (e) => {
            item.classList.remove('on');
        });
    });

    $prev.addEventListener('click', (e) => {
        cnt--;
        if (cnt < 0) cnt = $leftlist.length - 1;
        banner();
    });
    $next.addEventListener('click', (e) => {
        cnt++;
        if (cnt > $leftlist.length - 1) cnt = 0;
        banner();
    });
};
//합치기
const mainInit = () => {
    mainBanner();
    eventBanner();
    con3();
};

(() => {
    mainInit();
})();
