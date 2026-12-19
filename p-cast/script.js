// P-CAST: the songs and episodes are listed in tracks.js

const $ = id => document.getElementById(id);
const audio = $("audio");
const songs = tracks.filter(track => track.type === "song");
const episodes = tracks.filter(track => track.type === "episode");

// The browser may block saved data, so the site also works without it
function read(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
        return fallback;
    }
}

function save(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch { }
}

function time(seconds) {
    seconds = Math.floor(seconds || 0);
    return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}

function showMessage(text) {
    $("message").textContent = text;
    $("message").classList.add("show");
    clearTimeout(showMessage.timer);
    showMessage.timer = setTimeout(() => $("message").classList.remove("show"), 2600);
}


// SONG AND EPISODE CARDS

const bars = '<span class="bars" aria-hidden="true"><span></span><span></span><span></span><span></span></span>';
const playButton = id => `<button type="button" class="play" data-play="${id}"><i class="fa-solid fa-play"></i></button>`;

let liked = read("pcast-liked", []);
let topic = "All";

function matches(track) {
    const text = [track.title, track.artist, track.topic, track.about].join(" ").toLowerCase();
    return text.includes($("search").value.trim().toLowerCase());
}

function showSongs() {
    const list = songs.filter(matches);

    $("songList").innerHTML = list.map(song => `
        <article class="song" data-card="${song.id}">
            <div class="cover">
                <img src="${song.cover}" alt="">
                ${bars}
                ${playButton(song.id)}
            </div>
            <div class="song-info">
                <div>
                    <h3>${song.title}</h3>
                    <p>${song.topic} · ${time(song.seconds)}</p>
                </div>
                <button type="button" class="like ${liked.includes(song.id) ? "on" : ""}" data-like="${song.id}"
                    aria-label="Like ${song.title}" aria-pressed="${liked.includes(song.id)}">
                    <i class="fa-${liked.includes(song.id) ? "solid" : "regular"} fa-heart"></i>
                </button>
            </div>
        </article>`).join("") || '<p class="empty" style="grid-column: 1 / -1">No songs match your search.</p>';

    updateButtons();
}

function showEpisodes() {
    const list = episodes.filter(track => matches(track) && (topic === "All" || track.topic === topic));
    const order = $("sort").value;

    list.sort((a, b) => {
        if (order === "name") return a.title.localeCompare(b.title);
        return order === "new" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date);
    });

    $("episodeList").innerHTML = list.map(track => `
        <article class="episode" data-card="${track.id}">
            <img src="${track.cover}" alt="">
            <div class="episode-info">
                <span class="tag">${track.topic}</span>
                <small>${new Date(track.date + "T12:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</small>
                <h3>${track.title}</h3>
                <p>${track.about} By ${track.artist}.</p>
            </div>
            ${bars}
            <time>${time(track.seconds)}</time>
            ${playButton(track.id)}
        </article>`).join("") || '<p class="empty">No episodes found. Try another word or topic.</p>';

    updateButtons();
}


// PLAYER

let current = tracks.find(track => track.id === "kite-weather");
let shuffle = false;
let repeat = "off";

// Draws the sound wave of the track as small bars
function drawWave() {
    const width = 100 / current.wave.length;
    const shape = current.wave.map((value, i) =>
        `<rect x="${i * width}" y="${50 - value / 2}" width="${width * 0.6}" height="${value}"/>`).join("");
    const svg = name => `<svg class="${name}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${shape}</svg>`;

    document.querySelectorAll("[data-wave]").forEach(box => {
        box.querySelectorAll("svg").forEach(old => old.remove());
        box.insertAdjacentHTML("afterbegin", svg("") + svg("filled"));
    });
}

function load(track) {
    current = track;
    audio.src = track.file;
    audio.playbackRate = speed;
    $("playerCover").src = track.cover;
    $("playerTitle").textContent = $("nowTitle").textContent = track.title;
    $("playerArtist").textContent = track.artist;
    $("timeAll").textContent = time(track.seconds);
    drawWave();
    showTime();
    updateButtons();

    // Title and buttons on the phone lock screen
    if ("mediaSession" in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({ title: track.title, artist: track.artist, album: "P-Cast" });
    }
}

function start() {
    audio.play().catch(error => {
        // "AbortError" only means another track was chosen quickly
        if (error.name !== "AbortError") showMessage("This track could not be played.");
    });
}

function toggle() {
    if (audio.paused) start();
    else audio.pause();
}

function playTrack(id) {
    if (id === current.id) return toggle();
    load(tracks.find(track => track.id === id));
    start();
}

// Songs follow songs, episodes follow episodes
function move(step) {
    const list = current.type === "song" ? songs : episodes;
    let index = list.indexOf(current);

    if (shuffle) index += 1 + Math.floor(Math.random() * (list.length - 1));
    else index += step;

    load(list[(index + list.length) % list.length]);
    start();
}

function previous() {
    if (audio.currentTime > 3) audio.currentTime = 0;
    else move(-1);
}

// Play or pause icon on every button of the page
function updateButtons() {
    const playing = !audio.paused;
    document.body.classList.toggle("playing", playing);

    document.querySelectorAll("[data-card]").forEach(card =>
        card.classList.toggle("current", card.dataset.card === current.id));

    document.querySelectorAll("[data-play], [data-toggle]").forEach(button => {
        const track = button.dataset.play ? tracks.find(t => t.id === button.dataset.play) : current;
        const on = playing && track === current;

        button.querySelector("i").className = on ? "fa-solid fa-pause" : "fa-solid fa-play";
        if (button.dataset.text) button.querySelector("span").textContent = button.dataset.text.split("|")[on ? 1 : 0];
        else button.setAttribute("aria-label", (on ? "Pause " : "Play ") + track.title);
    });
}

function showTime() {
    const length = audio.duration || current.seconds;
    const part = Math.min(audio.currentTime / length, 1) || 0;

    $("timeNow").textContent = time(audio.currentTime);
    $("seek").value = part * 1000;
    $("seek").setAttribute("aria-valuetext", time(audio.currentTime) + " of " + time(length));
    document.querySelectorAll(".filled").forEach(wave =>
        wave.style.clipPath = `inset(0 ${100 - part * 100}% 0 0)`);
}

audio.addEventListener("play", updateButtons);
audio.addEventListener("pause", updateButtons);
audio.addEventListener("timeupdate", showTime);
audio.addEventListener("ended", () => {
    const list = current.type === "song" ? songs : episodes;

    if (repeat === "one") start();
    else if (repeat === "all" || shuffle || list.indexOf(current) < list.length - 1) move(1);
});

$("seek").addEventListener("input", () => {
    audio.currentTime = $("seek").value / 1000 * (audio.duration || current.seconds);
    showTime();
});

$("next").addEventListener("click", () => move(1));
$("prev").addEventListener("click", previous);

function setShuffle(on) {
    shuffle = on;
    $("shuffle").classList.toggle("on", on);
    $("shuffle").setAttribute("aria-pressed", on);
}

$("shuffle").addEventListener("click", () => {
    setShuffle(!shuffle);
    showMessage(shuffle ? "Shuffle is on" : "Shuffle is off");
});

$("shuffleAll").addEventListener("click", () => {
    setShuffle(true);
    const others = songs.filter(song => song !== current);
    load(others[Math.floor(Math.random() * others.length)]);
    start();
});

$("repeat").addEventListener("click", () => {
    repeat = { off: "all", all: "one", one: "off" }[repeat];
    $("repeat").classList.toggle("on", repeat !== "off");
    $("repeat").classList.toggle("one", repeat === "one");
    $("repeat").setAttribute("aria-label", "Repeat: " + repeat);
    showMessage({ off: "Repeat is off", all: "Repeat all", one: "Repeat this track" }[repeat]);
});

const speeds = [1, 1.25, 1.5, 0.75];
let speed = 1;

$("speed").addEventListener("click", () => {
    speed = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
    audio.playbackRate = speed;
    $("speed").textContent = speed + "x";
});

function setVolume(value) {
    audio.volume = value / 100;
    audio.muted = value === 0;
    $("volume").value = value;
    $("mute").querySelector("i").className = "fa-solid " + (value === 0 ? "fa-volume-xmark" : value < 50 ? "fa-volume-low" : "fa-volume-high");
}

let lastVolume = 80;

$("volume").addEventListener("input", () => {
    setVolume(Number($("volume").value));
    save("pcast-volume", Number($("volume").value));
});

$("mute").addEventListener("click", () => {
    const value = Number($("volume").value);
    if (value) lastVolume = value;
    setVolume(value ? 0 : lastVolume);
});

if ("mediaSession" in navigator) {
    navigator.mediaSession.setActionHandler("play", start);
    navigator.mediaSession.setActionHandler("pause", () => audio.pause());
    navigator.mediaSession.setActionHandler("nexttrack", () => move(1));
    navigator.mediaSession.setActionHandler("previoustrack", previous);
}


// CLICKS ON CARDS

document.addEventListener("click", event => {
    const play = event.target.closest("[data-play]");
    const like = event.target.closest("[data-like]");

    if (play) playTrack(play.dataset.play);
    if (event.target.closest("[data-toggle]")) toggle();

    if (like) {
        const id = like.dataset.like;
        const on = !liked.includes(id);

        liked = on ? [...liked, id] : liked.filter(item => item !== id);
        save("pcast-liked", liked);
        like.classList.toggle("on", on);
        like.setAttribute("aria-pressed", on);
        like.querySelector("i").className = `fa-${on ? "solid" : "regular"} fa-heart`;
    }
});

// Space bar plays and pauses, except while typing or on a button
document.addEventListener("keydown", event => {
    if (event.code === "Space" && !event.target.closest("input, select, button, a")) {
        event.preventDefault();
        toggle();
    }
});


// SEARCH, TOPICS AND SORT

$("search").addEventListener("input", () => {
    showSongs();
    showEpisodes();
});

// Enter goes to the first result
$("search").addEventListener("keydown", event => {
    if (event.key !== "Enter") return;

    const song = document.querySelector(".song");
    const episode = document.querySelector(".episode");
    setMenu(false);

    if (song || episode) (song || episode).closest("section").scrollIntoView();
    else showMessage("Nothing found for “" + $("search").value + "”");
});

$("filters").addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;

    $("filters").querySelector(".active").classList.remove("active");
    button.classList.add("active");
    topic = button.dataset.topic;
    showEpisodes();
});

$("sort").addEventListener("change", showEpisodes);


// HEADER

function setMenu(open) {
    $("nav").classList.toggle("open", open);
    $("menuBtn").setAttribute("aria-expanded", open);
    $("menuBtn").querySelector("i").className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
}

$("menuBtn").addEventListener("click", () => setMenu(!$("nav").classList.contains("open")));
$("links").addEventListener("click", () => setMenu(false));
$("closeNotice").addEventListener("click", () => $("notice").hidden = true);

// Marks the section you are reading in the menu
const sections = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        const link = document.querySelector(`.links a[href="#${entry.target.id}"]`);
        link.classList.toggle("active", entry.isIntersecting);
    });
}, { rootMargin: "-45% 0px -54% 0px" });

document.querySelectorAll("section[id]").forEach(section => sections.observe(section));


// START

$("topics").innerHTML += $("topics").innerHTML + $("topics").innerHTML + $("topics").innerHTML;
setVolume(read("pcast-volume", 80));
load(current);
showSongs();
showEpisodes();

// Cards come up one after another while scrolling
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const cards = document.querySelectorAll(".reveal, .song, .episode, .heading");

    const appear = new IntersectionObserver(entries => {
        entries.filter(entry => entry.isIntersecting).forEach((entry, i) => {
            appear.unobserve(entry.target);
            entry.target.style.opacity = "";
            entry.target.animate(
                [{ opacity: 0, transform: "translateY(45px)" }, { opacity: 1, transform: "none" }],
                { duration: 800, delay: i * 110, easing: "cubic-bezier(.2, .8, .2, 1)", fill: "backwards" }
            );
        });
    }, { threshold: 0.12 });

    cards.forEach(card => {
        card.style.opacity = "0";
        appear.observe(card);
    });
}
