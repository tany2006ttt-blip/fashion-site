/*FADE IN*/
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.2
});

const items = document.querySelectorAll(".timeline-item");

items.forEach((item) => {
    observer.observe(item);
});

/*TYPING EFFECT*/

function typeWriter(element) {

    const text = element.dataset.text;
    let i = 0;

    element.textContent = "";
    element.classList.add("typed");

    const typing = setInterval(() => {

        element.textContent += text.charAt(i);

        i++;

        if (i >= text.length) {
            clearInterval(typing);
        }

    }, 60);

}

const titleObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (
            entry.isIntersecting &&
            !entry.target.classList.contains("done")
        ) {

            entry.target.classList.add("done");

            typeWriter(entry.target);
        }

    });

}, {
    threshold: 0.5
});

document.querySelectorAll(".typing-title")
.forEach((title) => {

    title.dataset.text = title.textContent;

    title.textContent = "";

    titleObserver.observe(title);

});

/*PAGE TRANSITIONS*/

window.addEventListener("load", () => {
    document.body.classList.add("page-loaded");
});

document.querySelectorAll("a").forEach((link) => {

    const href = link.getAttribute("href");

    if (
        href &&
        !href.startsWith("#") &&
        !href.startsWith("http")
    ) {

        link.addEventListener("click", (e) => {

            e.preventDefault();

            document.body.classList.add("page-exit");

            setTimeout(() => {
                window.location.href = href;
            }, 400);

        });

    }

});
const fadeSections = document.querySelectorAll(".fade-section");

const fadeObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.2
});

fadeSections.forEach((section) => {
    fadeObserver.observe(section);
});

