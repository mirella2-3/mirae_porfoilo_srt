const get = (target) => document.querySelector(target);
const getAll = (target) => document.querySelectorAll(target);

const preventDefaultAnchor = () => {
    const $links = getAll('a[href="#"]');
    $links.forEach((link) => {
        link.addEventListener('click', (e) => e.preventDefault());
    });
};

// 공통으로 들어가는 내용을 성격별로 함수로 만들기
const navi = () => {
    const $bg2 = get('#header .bg2');
    const $gnb2 = get('#header .gnb2');
    const $gnb3 = get('#header .gnb3');
    const $menuBox = get('#header .menuBox');
    const $gnb2Lis = getAll('#header .gnb2 li');
    const $gnb3Lis = getAll('#header .gnb3 li');

    $gnb2.addEventListener('mouseenter', (e) => {
        $gnb3.classList.add('on');
        // $gnb2Lis.classLit.add('on');
        $bg2.classList.add('on');

        $gnb3.addEventListener('mouseenter', (e) => {
            $bg2.classList.add('on');
            $gnb3.classList.add('on');
        });
        $gnb3.addEventListener('mouseleave', (e) => {
            $bg2.classList.remove('on');
            $gnb3.classList.remove('on');
        });
    });
    $gnb2.addEventListener('mouseleave', (e) => {
        $gnb3.classList.remove('on');
        $bg2.classList.remove('on');
    });

    $gnb3Lis.forEach((item, idx) => {
        item.addEventListener('mouseenter', (e) => {
            item.classList.add('on');
        });
        item.addEventListener('mouseleave', (e) => {
            item.classList.remove('on');
        });
    });

    $gnb2Lis.forEach((item, idx) => {
        item.addEventListener('mouseenter', (e) => {
            item.classList.add('on');
        });
    });
};

const familySite = () => {};

const comInit = () => {
    const getPage = (page, tag) => {
        fetch(page)
            .then((res) => res.text())
            .then((res) => {
                if (tag === '#header') {
                    get(tag).innerHTML = res;
                    navi();
                }
                if (tag === '#footer') {
                    get(tag).innerHTML = res;
                    familySite();
                }
            });
    };
    getPage('page/header.html', '#header');
    getPage('page/footer.html', '#footer');
};

(() => {
    preventDefaultAnchor();
    comInit();
    navi();
})();
