// =========================
// AOS ANIMATION
// =========================

AOS.init({
    duration: 1200,
    once: true
});

// =========================
// NAMA TAMU OTOMATIS
// =========================

const params = new URLSearchParams(window.location.search);

const guest = params.get("to");

if (guest) {
    document.getElementById("guest").innerHTML =
        decodeURIComponent(
            guest.replace(/\+/g, " ")
        );
}

// =========================
// OPENING SCREEN
// =========================

const openBtn = document.getElementById("openBtn");
const opening = document.getElementById("opening");
const music = document.getElementById("music");

openBtn.addEventListener("click", function () {

    opening.classList.add("hide");

    music.play();

    document.body.style.overflow = "auto";

});

// Lock scroll saat opening tampil
document.body.style.overflow = "hidden";

// =========================
// COUNTDOWN
// =========================

const targetDate =
new Date("July 12, 2026 08:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const distance = targetDate - now;

    const days =
    Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours =
    Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        /
        (1000 * 60 * 60)
    );

    const minutes =
    Math.floor(
        (distance % (1000 * 60 * 60))
        /
        (1000 * 60)
    );

    const seconds =
    Math.floor(
        (distance % (1000 * 60))
        /
        1000
    );

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

}

updateCountdown();

setInterval(updateCountdown, 1000);

// =========================
// SMOOTH SCROLL
// =========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function (e) {

        e.preventDefault();

        const target =
        document.querySelector(
            this.getAttribute('href')
        );

        if (target) {

            target.scrollIntoView({
                behavior: 'smooth'
            });

        }

    });

});

// =========================
// GOLD SPARKLE EFFECT
// =========================

function createSparkle() {

    const sparkle =
    document.createElement("div");

    sparkle.classList.add("sparkle");

    sparkle.style.left =
    Math.random() * window.innerWidth + "px";

    sparkle.style.top =
    Math.random() * window.innerHeight + "px";

    document.body.appendChild(sparkle);

    setTimeout(() => {

        sparkle.remove();

    }, 4000);

}

setInterval(createSparkle, 800);

// =========================
// COPY REKENING
// =========================

function copyRekening() {

    navigator.clipboard.writeText(
        "72266266662"
    );

    alert(
        "Nomor rekening berhasil disalin"
    );

}

// =========================
// UCAPAN SEDERHANA
// =========================

const wishes = [];

function kirimUcapan() {

    const nama =
    document.getElementById("nama");

    const ucapan =
    document.getElementById("ucapan");

    if (
        nama.value === "" ||
        ucapan.value === ""
    ) {
        alert("Lengkapi data terlebih dahulu");
        return;
    }

    wishes.push({
        nama: nama.value,
        ucapan: ucapan.value
    });

    tampilUcapan();

    nama.value = "";
    ucapan.value = "";

}

function tampilUcapan() {

    const list =
    document.getElementById("listUcapan");

    if (!list) return;

    list.innerHTML = "";

    wishes.forEach(item => {

        list.innerHTML += `
        <div class="wish-item">
            <h4>${item.nama}</h4>
            <p>${item.ucapan}</p>
        </div>
        `;

    });

}

// =========================
// MUSIC BUTTON
// =========================

function toggleMusic() {

    if (music.paused) {

        music.play();

    } else {

        music.pause();

    }

}