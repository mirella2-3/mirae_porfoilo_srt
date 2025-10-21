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
