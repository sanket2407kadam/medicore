
$(document).ready(function () {

    // Mobile Navigation
    $("#menuToggle").on("click", function () {

        $("#mainNav").toggleClass("show");

        const isExpanded = $("#mainNav").hasClass("show");

        $(this).attr("aria-expanded", isExpanded);

        $(this).html(
            isExpanded
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>'
        );

    });


    // Close mobile menu after clicking a link
    $(".main-nav .nav-link").on("click", function () {

        $(".main-nav .nav-link").removeClass("active");

        $(this).addClass("active");

        $("#mainNav").removeClass("show");

        $("#menuToggle")
            .attr("aria-expanded", "false")
            .html('<i class="fa-solid fa-bars"></i>');

    });


    // Smooth scrolling
    $('a[href^="#"]').on("click", function (event) {

        const target = $(this.getAttribute("href"));

        if (target.length) {

            event.preventDefault();

            $("html, body").animate({
                scrollTop: target.offset().top - 80
            }, 600);

        }

    });


    // Console message
    console.log("MediCore Architectural Homepage Loaded Successfully");

});

document.querySelectorAll(
    '.approach-grid, .snapshot-grid, .journey-layout, .specialists-heading, .specialty-list, .portal-grid, .cta-content'
).forEach(element => element.classList.add('reveal'));

if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
} else {
    document.querySelectorAll('.reveal').forEach(element => element.classList.add('is-visible'));
}
