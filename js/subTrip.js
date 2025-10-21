const $tourLis = getAll('.content2 .listMenu li');
const $tourLisMenu = getAll('.content2 .secList');

let cnt = 0;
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
