
$(function () {
    // start the slider (only if this page has one)
    if ($('#hero').length) new bootstrap.Carousel('#hero', { interval: 5000, ride: 'carousel' });

    // move the active class on click
    $('.main-header .nav-link:not(.dropdown-toggle)').on('click', function () {
        $('.main-header .nav-link, .dropdown-item').removeClass('active');
        $(this).addClass('active');
        bootstrap.Collapse.getOrCreateInstance('#mainNav', { toggle: false }).hide();
    });

    $('.dropdown-item').on('click', function () {
        $('.main-header .nav-link, .dropdown-item').removeClass('active');
        $(this).addClass('active');
        $(this).closest('.dropdown').children('.nav-link').addClass('active');
        bootstrap.Collapse.getOrCreateInstance('#mainNav', { toggle: false }).hide();
    });

    $('.search').on('submit', function (e) { e.preventDefault(); });
});





(function () {
    const view = document.querySelector('.br-window');
    const track = document.querySelector('.br-track');
    const items = Array.from(track.children);

    // copy the logos twice so the loop has no gap
    for (let i = 0; i < 2; i++) {
        items.forEach(function (item) {
            const copy = item.cloneNode(true);
            copy.setAttribute('aria-hidden', 'true');
            copy.tabIndex = -1;
            track.appendChild(copy);
        });
    }

    const speed = 40; // pixels per second, raise it to scroll faster
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let pos = 0, nudge = 0, paused = false, last = null;

    view.addEventListener('mouseenter', function () { paused = true; });
    view.addEventListener('mouseleave', function () { paused = false; });
    view.addEventListener('focusin', function () { paused = true; });
    view.addEventListener('focusout', function () { paused = false; });

    document.querySelector('.br-prev').addEventListener('click', function () {
        nudge -= items[0].offsetWidth;
    });
    document.querySelector('.br-next').addEventListener('click', function () {
        nudge += items[0].offsetWidth;
    });

    function move(time) {
        const seconds = last === null ? 0 : Math.min((time - last) / 1000, 0.05);
        last = time;

        if (!paused && !reduceMotion) pos += speed * seconds;

        const step = nudge * 0.12; // smooth arrow movement
        pos += step;
        nudge -= step;

        const setWidth = items[0].offsetWidth * items.length;
        pos = ((pos % setWidth) + setWidth) % setWidth;
        track.style.transform = 'translateX(' + -pos + 'px)';

        requestAnimationFrame(move);
    }

    requestAnimationFrame(move);
})();



















(function () {
    const singleCarPageMain = document.querySelector('.single-car-page-main');
    const singleCarPageThumbs = document.querySelector('.single-car-page-thumbs');
    const singleCarPageItems = document.querySelectorAll('.single-car-page-thumb');
    let singleCarPageIndex = 0;

    // download every image in advance
    const singleCarPagePreload = Array.from(singleCarPageItems).map(function (item) {
        const singleCarPageImage = new Image();
        singleCarPageImage.src = item.querySelector('img').src;
        return singleCarPageImage;
    });

    function singleCarPageShow(index) {
        singleCarPageIndex = (index + singleCarPageItems.length) % singleCarPageItems.length;
        const singleCarPageCurrent = singleCarPageItems[singleCarPageIndex];
        const singleCarPageSrc = singleCarPagePreload[singleCarPageIndex].src;

        singleCarPageItems.forEach(function (item) {
            item.classList.toggle('single-car-page-active', item === singleCarPageCurrent);
        });

        if (singleCarPageMain.src !== singleCarPageSrc) {
            singleCarPageMain.style.opacity = '0.4';
            singleCarPageMain.onload = singleCarPageMain.onerror = function () {
                singleCarPageMain.style.opacity = '1';
            };
            singleCarPageMain.src = singleCarPageSrc;
        }

        singleCarPageThumbs.scrollTo({
            left: singleCarPageCurrent.offsetLeft - singleCarPageThumbs.offsetLeft, behavior:
                'smooth'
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



















