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
