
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