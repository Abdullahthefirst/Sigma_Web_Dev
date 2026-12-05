// This is the list of music folders inside the "songs" folder.
// Add a new folder here when you make a new playlist.
const playlistFolders = [
    "ncs",
    "cs",
    "Chill_(mood)",
    "Uplifting_(mood)",
    "Love_(mood)",
    "Bright_(mood)",
    "Dark_(mood)",
    "Funky_(mood)",
    "Angry_(mood)",
    "Diljit",
    "karan aujla"
];

const audioPlayer = document.querySelector("#audioPlayer");
const playlistGrid = document.querySelector("#playlistGrid");
const songList = document.querySelector("#songList");
const searchInput = document.querySelector("#searchInput");
const playButton = document.querySelector("#play");
const seekbar = document.querySelector("#seekbar");
const toast = document.querySelector("#toast");

let songs = [];
let currentSongIndex = -1;
let currentPlaylistTitle = "";
let currentFolder = "";
let toastTimer;

// Turn a number of seconds into a clock-style time, such as 2:05.
function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) {
        return "0:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${remainingSeconds}`;
}

// Display a short message near the bottom of the page.
function showMessage(message) {
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 3600);
}

// Convert a folder name like "Chill_(mood)" into "Chill (mood)".
function makeFriendlyName(folderName) {
    return folderName
        .replaceAll("_", " ")
        .replace(/\s*\(([^)]+)\)/g, " ($1)")
        .replace(/\s+/g, " ")
        .trim()
        .replace(/\b\w/g, letter => letter.toUpperCase());
}

function makeFolderUrl(folderName) {
    return `songs/${encodeURIComponent(folderName)}`;
}

function makeSongUrl(folderName, fileName) {
    return `${makeFolderUrl(folderName)}/${encodeURIComponent(fileName)}`;
}

// Build one playlist card from its folder and info.json file.
async function makePlaylistCard(folderName) {
    let title = makeFriendlyName(folderName);
    let description = "A playlist for your listening mood.";

    try {
        const response = await fetch(`${makeFolderUrl(folderName)}/info.json`);
        if (response.ok) {
            const details = await response.json();
            title = details.title || title;
            description = details.description || description;
        }
    } catch (error) {
        // Keep the friendly default title if the optional details file is missing.
        console.info(`Using default details for ${folderName}.`);
    }

    const card = document.createElement("article");
    card.className = "playlist-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Open ${title} playlist`);
    card.dataset.folder = folderName;
    card.dataset.searchText = `${title} ${description}`.toLowerCase();

    const coverWrap = document.createElement("div");
    coverWrap.className = "playlist-cover-wrap";

    const cover = document.createElement("img");
    cover.className = "playlist-cover";
    cover.src = `${makeFolderUrl(folderName)}/cover.jpg`;
    cover.alt = `${title} playlist cover`;
    cover.loading = "lazy";
    cover.addEventListener("error", () => {
        cover.src = "img/cover.jpg";
    }, { once: true });

    const cardPlayButton = document.createElement("button");
    cardPlayButton.className = "card-play";
    cardPlayButton.type = "button";
    cardPlayButton.setAttribute("aria-label", `Play ${title}`);
    cardPlayButton.textContent = "▶";

    const cardTitle = document.createElement("h3");
    cardTitle.textContent = title;
    const cardDescription = document.createElement("p");
    cardDescription.textContent = description;

    coverWrap.append(cover, cardPlayButton);
    card.append(coverWrap, cardTitle, cardDescription);

    card.addEventListener("click", () => openPlaylist(folderName, title, cover.src));
    card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openPlaylist(folderName, title, cover.src);
        }
    });
    cardPlayButton.addEventListener("click", event => {
        event.stopPropagation();
        openPlaylist(folderName, title, cover.src);
    });

    return card;
}

// Load playlist cards from the folders listed near the top of this file.
async function showPlaylists() {
    playlistGrid.replaceChildren();
    const cards = await Promise.all(playlistFolders.map(makePlaylistCard));
    playlistGrid.replaceChildren(...cards);
    filterPlaylists();
}

// Read the list of MP3 files from one playlist folder.
// The songs folder uses .htaccess to let Apache show its file list.
async function readSongs(folderName) {
    const response = await fetch(`${makeFolderUrl(folderName)}/`);
    if (!response.ok) {
        throw new Error("The playlist folder could not be opened.");
    }

    const folderPage = new DOMParser().parseFromString(await response.text(), "text/html");

    return Array.from(folderPage.querySelectorAll("a"))
        .map(link => {
            try {
                const fileUrl = new URL(link.href, window.location.href);
                return decodeURIComponent(fileUrl.pathname.split("/").pop());
            } catch (error) {
                return "";
            }
        })
        .filter(fileName => fileName.toLowerCase().endsWith(".mp3"))
        .sort((firstSong, secondSong) => firstSong.localeCompare(secondSong));
}

// Show the songs in the sidebar and remember which playlist is open.
function showSongs(folderName, playlistTitle) {
    currentPlaylistTitle = playlistTitle;
    songList.replaceChildren();
    document.querySelector("#libraryCount").textContent = songs.length;

    if (songs.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty-library";
        emptyMessage.textContent = `“${playlistTitle}” has no MP3 files yet. Add songs to songs/${folderName} to use this playlist.`;
        songList.append(emptyMessage);
        return;
    }

    const list = document.createElement("ul");
    songs.forEach((songName, index) => {
        const row = document.createElement("li");
        const songButton = document.createElement("button");
        songButton.className = "song-row";
        songButton.type = "button";

        const cover = document.createElement("img");
        cover.src = `${makeFolderUrl(folderName)}/cover.jpg`;
        cover.alt = "";
        cover.addEventListener("error", () => {
            cover.src = "img/cover.jpg";
        }, { once: true });

        const name = document.createElement("span");
        name.textContent = songName.replace(/\.mp3$/i, "").replaceAll("_", " ");
        songButton.append(cover, name);
        songButton.addEventListener("click", () => playSong(index, folderName));
        row.append(songButton);
        list.append(row);
    });

    songList.append(list);
}

async function openPlaylist(folderName, playlistTitle, coverUrl) {
    currentFolder = folderName;
    currentSongIndex = -1;
    document.querySelector("#currentCover").src = coverUrl;
    document.querySelector("#songArtist").textContent = playlistTitle;
    const loadingMessage = document.createElement("p");
    loadingMessage.className = "empty-library";
    loadingMessage.textContent = "Loading songs…";
    songList.replaceChildren(loadingMessage);

    try {
        songs = await readSongs(folderName);
        showSongs(folderName, playlistTitle);

        if (songs.length === 0) {
            showMessage(`Add MP3 files to songs/${folderName} to listen here.`);
            return;
        }

        await playSong(0, folderName);
    } catch (error) {
        songs = [];
        showSongs(folderName, playlistTitle);
        showMessage("Could not load this playlist. Open the project with a local web server.");
        console.error(error);
    }
}

async function playSong(index, folderName) {
    if (index < 0 || index >= songs.length) return;

    currentSongIndex = index;
    const songName = songs[index];
    audioPlayer.src = makeSongUrl(folderName, songName);
    document.querySelector("#songInfo").textContent = songName.replace(/\.mp3$/i, "").replaceAll("_", " ");
    document.querySelector("#songArtist").textContent = currentPlaylistTitle;
    document.querySelector("#currentCover").src = `${makeFolderUrl(folderName)}/cover.jpg`;
    playButton.disabled = false;
    seekbar.disabled = false;
    updateSelectedSong();

    try {
        await audioPlayer.play();
        setPlayButton(true);
    } catch (error) {
        setPlayButton(false);
        showMessage("Your browser could not play this song. Check that the MP3 file is available.");
        console.error(error);
    }
}

function setPlayButton(isPlaying) {
    const icon = playButton.querySelector("img");
    icon.src = isPlaying ? "img/pause.svg" : "img/play.svg";
    playButton.setAttribute("aria-label", isPlaying ? "Pause" : "Play");
}

function updateSelectedSong() {
    document.querySelectorAll(".song-row").forEach((row, index) => {
        row.classList.toggle("selected", index === currentSongIndex);
    });
}

function playNextSong() {
    if (songs.length === 0) return;
    const nextIndex = (currentSongIndex + 1) % songs.length;
    playSong(nextIndex, currentFolder);
}

function playPreviousSong() {
    if (songs.length === 0) return;
    const previousIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    playSong(previousIndex, currentFolder);
}

function filterPlaylists() {
    const searchText = searchInput.value.trim().toLowerCase();
    let visibleCards = 0;

    document.querySelectorAll(".playlist-card").forEach(card => {
        const isMatch = card.dataset.searchText.includes(searchText);
        card.hidden = !isMatch;
        if (isMatch) visibleCards += 1;
    });

    document.querySelector("#noResults").hidden = visibleCards > 0;
}

function setMenuOpen(isOpen) {
    document.querySelector("#sidebar").classList.toggle("open", isOpen);
}

// Start the audio controls at a comfortable listening volume.
audioPlayer.volume = Number(document.querySelector("#volumeSlider").value) / 100;

playButton.addEventListener("click", async () => {
    if (!audioPlayer.src) return;

    if (audioPlayer.paused) {
        try {
            await audioPlayer.play();
            setPlayButton(true);
        } catch (error) {
            showMessage("This song could not be played. Check the MP3 file.");
        }
    } else {
        audioPlayer.pause();
        setPlayButton(false);
    }
});

document.querySelector("#next").addEventListener("click", playNextSong);
document.querySelector("#previous").addEventListener("click", playPreviousSong);
audioPlayer.addEventListener("ended", playNextSong);
audioPlayer.addEventListener("play", () => setPlayButton(true));
audioPlayer.addEventListener("pause", () => setPlayButton(false));

audioPlayer.addEventListener("loadedmetadata", () => {
    document.querySelector("#duration").textContent = formatTime(audioPlayer.duration);
});

audioPlayer.addEventListener("timeupdate", () => {
    document.querySelector("#currentTime").textContent = formatTime(audioPlayer.currentTime);
    document.querySelector("#duration").textContent = formatTime(audioPlayer.duration);

    if (Number.isFinite(audioPlayer.duration) && audioPlayer.duration > 0) {
        seekbar.value = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    }
});

seekbar.addEventListener("input", () => {
    if (Number.isFinite(audioPlayer.duration)) {
        audioPlayer.currentTime = (Number(seekbar.value) / 100) * audioPlayer.duration;
    }
});

document.querySelector("#volumeSlider").addEventListener("input", event => {
    audioPlayer.volume = Number(event.target.value) / 100;
    audioPlayer.muted = audioPlayer.volume === 0;
    document.querySelector("#volumeIcon").src = audioPlayer.muted ? "img/mute.svg" : "img/volume.svg";
});

document.querySelector("#muteButton").addEventListener("click", () => {
    audioPlayer.muted = !audioPlayer.muted;
    document.querySelector("#volumeIcon").src = audioPlayer.muted ? "img/mute.svg" : "img/volume.svg";
    if (!audioPlayer.muted && audioPlayer.volume === 0) {
        audioPlayer.volume = 0.7;
        document.querySelector("#volumeSlider").value = 70;
    }
});

searchInput.addEventListener("input", filterPlaylists);
document.querySelector("#openMenu").addEventListener("click", () => setMenuOpen(true));
document.querySelector("#closeMenu").addEventListener("click", () => setMenuOpen(false));
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => setMenuOpen(false));
});

// Press / to jump into playlist search from anywhere on the page.
document.addEventListener("keydown", event => {
    const isTyping = event.target instanceof HTMLInputElement;
    if (event.key === "/" && !isTyping) {
        event.preventDefault();
        searchInput.focus();
    }
});

showPlaylists();
