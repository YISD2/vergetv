const playlists = {
    "Rock Essentials": [
        { name: "One Last Breath", id: "1lgVVLGZRh4fg6ryPhenmy6arLoYOeSeo" },
        { name: "Just Like Heaven", id: "ID_2" },
        { name: "Nookie", id: "ID_3" },
        { name: "Take A Look Around", id: "ID_4" },
        { name: "Your Love", id: "ID_5" },
        { name: "Sad But True", id: "ID_6" },
        { name: "Smalltown Boy", id: "ID_7" },
        { name: "(I Just) Died in Your Arms Tonight", id: "ID_8" },
        { name: "The Adventures of Rain Dance Maggie", id: "ID_9" },
        { name: "Talking in Your Sleep", id: "ID_10" }
    ],
    "Chill Hits": [
        { name: "Chill 1", id: "ID_11" },
        { name: "Chill 2", id: "ID_12" }
    ]
};

let currentPlaylist = [];
let currentIndex = 0;
let activePlayer = 'A';
let isPlaying = false;

function getDriveUrl(id) {
    return `https://google.com{id}`;
}

function openPlaylist(name) {
    const list = document.getElementById("track-list-display");
    document.getElementById("modalTitle").innerText = name;
    currentPlaylist = playlists[name] || [];
    list.innerHTML = currentPlaylist.map(t => `<li>${t.name}</li>`).join('');
    document.getElementById("playlistModal").style.display = "block";
}

function startTV() {
    closePopup();
    isPlaying = true;
    hideUI();
    currentIndex = 0;
    playVideo(getDriveUrl(currentPlaylist[currentIndex].id));
}

function playVideo(url) {
    const vidA = document.getElementById('videoA');
    const vidB = document.getElementById('videoB');
    const target = (activePlayer === 'A') ? vidA : vidB;
    const idle = (activePlayer === 'A') ? vidB : vidA;

    target.src = url;
    target.load();
    target.onloadeddata = () => {
        target.className = 'active-video';
        idle.className = 'hidden-video';
        target.play();
        target.ontimeupdate = function() {
            if (target.duration - target.currentTime < 2) {
                target.ontimeupdate = null;
                nextTrack();
            }
        };
    };
}

function nextTrack() {
    currentIndex = (currentIndex + 1) % currentPlaylist.length;
    activePlayer = (activePlayer === 'A') ? 'B' : 'A';
    playVideo(getDriveUrl(currentPlaylist[currentIndex].id));
}

function showPage(p) {
    document.getElementById('dashboard-page').style.display = (p === 'dashboard') ? 'block' : 'none';
    document.getElementById('settings-page').style.display = (p === 'settings') ? 'block' : 'none';
}

function hideUI() {
    document.getElementById('ui-wrapper').style.opacity = "0";
    document.getElementById('blur-layer').style.display = "none";
}

function showUI() {
    document.getElementById('ui-wrapper').style.opacity = "1";
    if(isPlaying) document.getElementById('blur-layer').style.display = "block";
    document.getElementById('return-btn').style.display = isPlaying ? "inline-block" : "none";
}

function closePopup() { document.getElementById("playlistModal").style.display = "none"; }
function handleLogoUpload(e) { /* existing logic */ }
function deleteLogo() { /* existing logic */ }
function updateLogoPosition(pos) { document.getElementById('user-logo-overlay').className = 'pos-' + pos; }
