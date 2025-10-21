const get = (target) => document.querySelector(target);
const getAll = (target) => document.querySelectorAll(target);

//
const $train = get('.inner .train');
const $trainNumLis = getAll('.inner .train .tNmb');
const $order = get('.inner .right li ul .order');
const $seatImg = get('.inner .right div');
const $seatSct = get('.inner .right .selected');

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
