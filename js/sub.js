//
const $train = get('.sub7_2 .inner .train');
const $trainNumLis = getAll('.sub7_2 .inner .train .tNmb');
const $order = get('.sub7_2 .inner .right li ul .order');
const $seatImg = get('.sub7_2 .inner .right div');
const $seatSct = get('.sub7_2 .inner .right .selected');

let cnt = 0;
let selectedTrainNum = $trainNumLis[0];
let selectedSeatInfo = ''; //변수선언

$trainNumLis.forEach((item, idx) => {
    item.addEventListener('click', (e) => {
        $trainNumLis.forEach((item, idx) => {
            item.classList.remove('on');
        });
        item.classList.add('on');
        selectedTrainNum = item;
    });
});
$seatImg.addEventListener('click', () => {
    let nmb = Math.floor(Math.random() * 15 + 1);
    let sEng = ['A', 'B', 'C', 'D'];
    let randomEng = sEng[Math.floor(Math.random() * sEng.length)];
    selectedSeatInfo = `${selectedTrainNum.textContent} ${nmb}${randomEng}`; //변수저장

    $seatSct.innerHTML = `${selectedTrainNum.textContent} ${nmb}${randomEng}`; //화면표시
});

$order.addEventListener('click', (e) => {
    if (!selectedSeatInfo) {
        alert('좌석을 먼저 선택하세요!');
        return;
    }

    if (window.opener && !window.opener.closed) {
        if (typeof window.opener.receiveSeatInfo === 'function') {
            window.opener.receiveSeatInfo(selectedSeatInfo);
        }
    }
    window.close();
});

// seatImg.addEventListener('click', () => {
//     let nmb = Math.floor(Math.random() * 15 + 1);
//     let sEng = ['A', 'B', 'C', 'D'];
//     let randomEng = sEng[Math.floor(Math.random() * sEng.length)];
//     seatSct.innerHTML += `${tNmb[cnt].textContent}${nmb}${randomEng}</br>`;
// });

//sub.TicketSeat

('use strict');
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
//sub4

('use strict');
const mapPops = document.querySelectorAll('.sub5 .con3 .sr a.mapPop');

mapPops.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        const mapUrl = e.currentTarget.dataset.url;
        window.open(mapUrl, '', 'width=1200, height=800, left=50, top=50');
    });
});
//sub5

('use strict');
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
//sub6

const chks = document.querySelectorAll('.sub10 .form .tableWrap .agreeAll input[type=checkbox]');
chks.forEach((chk, idx) => {
    chk.addEventListener('change', (e) => {
        if (e.target.name === 'agree') {
            chks.forEach((item, idx) => {
                item.checked = e.target.checked;
            });
        }
    });
});

const all = document.querySelector('.sub10 .form .tableWrap .agreeAll input[name=agree]');
all.addEventListener('input', (e) => {
    chks.forEach((item, idx) => {
        item.checked = e.target.checked;
    });
});
//sub10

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
//sub11

//header/footer 호출후 함수 실행
const subcomInit = () => {
    const getPage = (page, tag) => {
        fetch(page)
            .then((res) => res.text())
            .then((res) => {
                get(tag).innerHTML = res;
                // 함수호출은여기에
                //구조가 생성된 후;
                //발생하는 함수들 작성();
                subNavi();
                subVisual();
            });
    };
    getPage('page/subvisual.html', '#subVisual');
    getPage('page/subcontent.html', '#subContent');
};

(() => {
    subcomInit();
})();
//sublayout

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

//subNotice

const oneway = get('#content .set .oneorre .oneway');
const rtrn = get('#content .set .oneorre .return');
const srch = get('#content .set .search');
const depart = get('#content .set .place .depart');
const departTxt = get('#content .set .place .depart strong');
const arrive = get('#content .set .place .arrive');
const arriveTxt = get('#content .set .place .arrive strong');
const dpDate = get('#content .set .departDate');
const arDate = get('#content .set .arriveDate');
const $ppl = get('#content .set .ppl strong');
const $arTime = get('#content .set .time strong');
const arDateBtn = get('#content .set .arriveDate input[type="date"]');

const listBt = get('#trainLis');
const $tTxt = get('.sub7 #trainTxt');
// -=================================================

rtrn.classList.remove('on');
oneway.classList.add('on');
arDateBtn.disabled = true;
$ppl.textContent = '1명';
$ppl.style.color = 'black';
$arTime.textContent = '12:00';
$arTime.style.color = 'black';

// 기본값 ===================================

oneway.addEventListener('click', (e) => {
    rtrn.classList.remove('on');
    oneway.classList.add('on');
    arDateBtn.disabled = true;
});
rtrn.addEventListener('click', (e) => {
    oneway.classList.remove('on');
    rtrn.classList.add('on');
    arDateBtn.disabled = false;
});

// 편도,왕복

depart.addEventListener('click', (e) => {
    window.open(
        'subTicketWay.html',
        'subTicketWayDepart',
        'width=515, height=698, left=500, top=400'
    );
});

function receiveStationInfo(Station) {
    departTxt.textContent = Station;
    departTxt.style.color = 'black';
}

// 출발지 선택

arrive.addEventListener('click', (e) => {
    window.open(
        'subTicketWayAr.html',
        'subTicketWayArrive',
        'width=515, height=698, left=500, top=400'
    );
});

function receiveStationInfoAr(StationAr) {
    arriveTxt.textContent = StationAr;
    arriveTxt.style.color = 'black';
}

srch.addEventListener('click', (e) => {
    listBt.style.display = 'block';
    $tTxt.classList.add('on');
});
// -=================================================
const $more = get('#trainLis .ticketWrap .leftTicket .more');
const $tkMore = get('.ticketWrap .leftTicket ul');
const selectSeat = getAll('.ticketWrap .leftTicket .ticketList .sSeat');
const $buyNow = getAll('.ticketWrap .leftTicket .ticketList .nSeat');
const $pay = get('.rightTicket ul .cart ul .pay');
const cartList = get('.ticketWrap .rightTicket ul .cart .cartList');
const $ttl = get('.ticketWrap .rightTicket ul .cart ul .total strong');

//-==========================================

$more.addEventListener('click', (e) => {
    $tkMore.classList.remove('off');
    $tkMore.classList.add('on');
    $more.textContent = '더 이상 열차가 없습니다.';
    $more.style.backgroundColor = '#dddddd';
    $more.style.color = 'black';
    $more.style.fontSize = '18px';
    $more.style.cursor = 'none';
});

selectSeat.forEach((item, idx) => {
    item.addEventListener('click', (e) => {
        window.open(
            'subTicketSeat.html',
            'subTicketSeat',
            'width=792, height=292,top=400,left=500'
        );
    });
});

let price = 8800;
let totalPrice = 0; //누적금액 따로 변수선언

$buyNow.forEach((item, idx) => {
    item.addEventListener('click', (e) => {
        totalPrice += price;
        const lis = document.createElement('li');

        lis.classList.add('lis');

        lis.innerHTML = `<div>열차정보 :<strong class="st1">SRT 335</strong></div>                                                    <div>좌석번호 :<strong class="st2"> 자동 선택</strong></div>                                                    <div>결제금액 :<strong class="st3">${price.toLocaleString()} 원 </strong></div>                                                    <p class="on">X</p>`;

        $ttl.textContent = totalPrice.toLocaleString();
        const cncl = lis.querySelector('.on');
        cncl.addEventListener('click', () => {
            lis.remove();
            totalPrice -= price;
            $ttl.textContent = totalPrice.toLocaleString();
        });

        cartList.append(lis);
    });
});

function receiveSeatInfo(seatInfo) {
    totalPrice += price;
    const lis = document.createElement('li');
    lis.classList.add('lis');
    lis.innerHTML = `<div>열차정보 :<strong class="st1">SRT 331</strong></div>                                                    <div>좌석번호 :<strong class="st2"> 자동 선택</strong></div>                                                    <div>결제금액 :<strong class="st3">${price.toLocaleString()} 원 </strong></div>                                                    <p class="on">X</p>`;
    $ttl.textContent = totalPrice.toLocaleString();

    const st2 = lis.querySelector('.st2');
    if (st2) st2.textContent = seatInfo;

    const cncl = lis.querySelector('.on');
    cncl.addEventListener('click', () => {
        lis.remove();
        totalPrice -= price;
        $ttl.textContent = totalPrice.toLocaleString();
    });

    cartList.append(lis);
}

$pay.addEventListener('click', (e) => {
    alert('준비되지않은 페이지입니다.');
});

// const cncl = getAll('#trainLis .cartList lis p');
// const lis = getAll('#trainLis .ticketWrap .rightTicket ul .cart ul .lis');

// cncl.forEach((item, idx) => {
//     item.addEventListener('click', (e) => {
//         lis.remove();
//     });
// });

//subTicket

const $lis = getAll('.sub7_1 .allStation li ul li');
const $slct = get('.sub7_1 .selected');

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

//subTicketWay

$lis.forEach((item, idx) => {
    item.addEventListener('click', (e) => {
        $lis.forEach((item) => {
            item.classList.remove('on');
        });
        item.classList.add('on');
        StationAr = e.currentTarget.textContent;
    });
});

$slct.addEventListener('click', (e) => {
    if (window.opener && !window.opener.closed) {
        if (typeof window.opener.receiveStationInfoAr === 'function') {
            window.opener.receiveStationInfoAr(StationAr);
        }
    }
    window.close();
});

//subTicketWayAr

const $tourLis = getAll('.content2 .listMenu li');
const $tourLisMenu = getAll('.content2 .secList');

$tourLis.forEach((item, idx) => {
    cnt = idx;
    item.addEventListener('click', (e) => {
        $tourLis.forEach((item, idx) => {
            item.classList.remove('on');
            $tourLisMenu[idx].classList.remove('on');
        });
        item.classList.add('on');
        $tourLisMenu[idx].classList.add('on');
    });
});
//subTrip

export default [
    {
        videoId: 'pSUydWEqKwE',
        videoSrc: 'https://www.youtube.com/embed/pSUydWEqKwE',
        thumbNailSrc: 'https://img.youtube.com/vi/pSUydWEqKwE/0.jpg',
        title: 'New Jeans(뉴진스) - Ditto',
        uploader: 'New Jeans',
    },
];
//videoData
