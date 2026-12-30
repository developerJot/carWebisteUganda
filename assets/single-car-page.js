(function () {
    const singleCarPageMain = document.querySelector('.single-car-page-main');
    const singleCarPageThumbs = document.querySelector('.single-car-page-thumbs');
    if (!singleCarPageMain || !singleCarPageThumbs) return; // do nothing on other pages

    const singleCarPageItems = singleCarPageThumbs.querySelectorAll('.single-car-page-thumb');
    let singleCarPageIndex = 0;

    // download every image in advance
    singleCarPageItems.forEach(function (item) {
        new Image().src = item.querySelector('img').src;
    });

    function singleCarPageShow(index) {
        singleCarPageIndex = (index + singleCarPageItems.length) % singleCarPageItems.length;
        const singleCarPageCurrent = singleCarPageItems[singleCarPageIndex];

        singleCarPageMain.src = singleCarPageCurrent.querySelector('img').src;

        singleCarPageItems.forEach(function (item) {
            item.classList.toggle('single-car-page-active', item === singleCarPageCurrent);
        });

        singleCarPageThumbs.scrollTo({
            left: singleCarPageCurrent.offsetLeft - singleCarPageThumbs.offsetLeft,
            behavior: 'smooth'
        });
    }

    singleCarPageItems.forEach(function (item, i) {
        item.addEventListener('click', function () { singleCarPageShow(i); });
    });

    document.querySelectorAll('.single-car-page-arrow').forEach(function (arrow) {
        arrow.addEventListener('click', function () {
            singleCarPageShow(singleCarPageIndex + Number(arrow.dataset.step));
        });
    });
})();