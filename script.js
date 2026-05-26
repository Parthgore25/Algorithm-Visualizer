// ------------------- UPDATES FUNCTION -------------------
function updates() {
    document.getElementById("updates").style.display = "block";
}

function updatesbox() {
    document.getElementById("updatebtn").style.display = "none";
    document.getElementById("updatesbox1").style.display = "none";
    document.getElementById("updatelist").style.display = "block";
    document.getElementById("updatesoverlay").style.display = "block";
    document.getElementById("closeupdatebtn").style.display = "block";
}

function closeupdates() {
    document.getElementById("updatesoverlay").style.display = "none";
    document.getElementById("updatelist").style.display = "none";
    document.getElementById("closeupdatebtn").style.display = "none";
    document.getElementById("updates").style.display = "none";
}

document.addEventListener('keydown', event => {
    if (event.key === 'u') {
        updates();
        event.preventDefault();
    }
});

// ------------------- PAGE FADE TRANSITION -------------------
document.addEventListener("DOMContentLoaded", function () {
    const overlay = document.getElementById("indexoverlay");

    if (overlay) {
        overlay.style.display = "block";
        document.body.style.opacity = 0;
        document.body.style.transition = "opacity 0.75s ease-in-out";

        requestAnimationFrame(() => {
            document.body.style.opacity = 1;
        });

        setTimeout(() => {
            overlay.style.display = "none";
        }, 750);
    }
});

document.querySelectorAll('.btn, .backbtn').forEach(button => {
    button.addEventListener('click', function () {
        const link = button.getAttribute('data-link');
        const overlay = document.getElementById("indexoverlay");

        if (overlay) {
            overlay.style.display = "block";
        }

        document.body.classList.add('fade-out');

        document.body.addEventListener('animationend', function () {
            window.location.href = link;
        }, { once: true });
    });
});

// ------------------- SPLIT SCREEN TRANSITION -------------------
document.addEventListener("DOMContentLoaded", function () {
    const overlay = document.getElementById("indexoverlay");
    const splitContainer = document.querySelector(".split-container");

    overlay.style.display = "block";

    setTimeout(() => {
        splitContainer.classList.add("split-active");

        setTimeout(() => {
            overlay.style.display = "none";
        }, 1000);
    }, 500);
});

