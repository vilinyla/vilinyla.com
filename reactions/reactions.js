/* =====================================================
   VILINYYLA REACTIONS
   reactions.js
===================================================== */


/* =====================================================
   REACTION LIBRARY
=====================================================

   ADD YOUR REACTIONS HERE.

   Each anime contains seasons.
   Each season contains episodes.

   For "video", you can eventually put:
   
   - A direct .mp4 URL
   - A video-hosting URL appropriate for your player
   - Or modify loadVideo() below for Mux/etc.

===================================================== */

const reactionLibrary = [

    {
        id: "example-anime",

        title: "Example Anime",

        icon: "🎬",

        seasons: [

            {
                id: "season-1",

                title: "Season 1",

                episodes: [

                    {
                        id: "episode-1",
                        number: 1,
                        title: "Episode 1",
                        description:
                            "My reaction to the first episode.",
                        video:
                            "YOUR_VIDEO_URL_HERE"
                    },

                    {
                        id: "episode-2",
                        number: 2,
                        title: "Episode 2",
                        description:
                            "My reaction to the second episode.",
                        video:
                            "YOUR_VIDEO_URL_HERE"
                    },

                    {
                        id: "episode-3",
                        number: 3,
                        title: "Episode 3",
                        description:
                            "My reaction to the third episode.",
                        video:
                            "YOUR_VIDEO_URL_HERE"
                    },

                    {
                        id: "episode-4",
                        number: 4,
                        title: "Episode 4",
                        description:
                            "My reaction to the fourth episode.",
                        video:
                            "YOUR_VIDEO_URL_HERE"
                    }

                ]

            }

        ]

    }

];


/* =====================================================
   STORAGE KEYS
===================================================== */

const WATCHED_KEY =
    "vilinyla-reactions-watched";

const LAST_EPISODE_KEY =
    "vilinyla-last-reaction";


/* =====================================================
   LOAD SAVED DATA
===================================================== */

let watchedEpisodes =
    JSON.parse(
        localStorage.getItem(WATCHED_KEY)
    ) || [];


let currentAnime = null;

let currentSeason = null;

let currentEpisode = null;


/* =====================================================
   DOM ELEMENTS
===================================================== */

const navigation =
    document.getElementById(
        "reactionNavigation"
    );


const videoPlayer =
    document.getElementById(
        "videoPlayer"
    );


const videoPlaceholder =
    document.getElementById(
        "videoPlaceholder"
    );


const playerSeries =
    document.getElementById(
        "playerSeries"
    );


const playerTitle =
    document.getElementById(
        "playerTitle"
    );


const playerStatus =
    document.getElementById(
        "playerStatus"
    );


const detailsTitle =
    document.getElementById(
        "detailsTitle"
    );


const detailsNumber =
    document.getElementById(
        "detailsNumber"
    );


const detailsDescription =
    document.getElementById(
        "detailsDescription"
    );


const previousButton =
    document.getElementById(
        "previousEpisode"
    );


const nextButton =
    document.getElementById(
        "nextEpisode"
    );


const markWatchedButton =
    document.getElementById(
        "markWatched"
    );


const searchInput =
    document.getElementById(
        "episodeSearch"
    );


const sidebar =
    document.getElementById(
        "sidebar"
    );


const sidebarOverlay =
    document.getElementById(
        "sidebarOverlay"
    );


const mobileMenu =
    document.getElementById(
        "mobileMenu"
    );


const mobileClose =
    document.getElementById(
        "mobileClose"
    );


const themeToggle =
    document.getElementById(
        "themeToggle"
    );


const themeIcon =
    document.getElementById(
        "themeIcon"
    );


/* =====================================================
   STORAGE
===================================================== */

function saveWatched() {

    localStorage.setItem(
        WATCHED_KEY,
        JSON.stringify(watchedEpisodes)
    );

}


/* =====================================================
   IS WATCHED?
===================================================== */

function isWatched(episodeID) {

    return watchedEpisodes.includes(
        episodeID
    );

}


/* =====================================================
   TOGGLE WATCHED
===================================================== */

function toggleWatched(episodeID) {

    if (
        isWatched(episodeID)
    ) {

        watchedEpisodes =
            watchedEpisodes.filter(
                id => id !== episodeID
            );

    } else {

        watchedEpisodes.push(
            episodeID
        );

    }


    saveWatched();

    updateNavigation();

    updatePlayer();

}


/* =====================================================
   ANIME PROGRESS
===================================================== */

function getAnimeProgress(anime) {

    let total = 0;

    let watched = 0;


    anime.seasons.forEach(
        season => {

            season.episodes.forEach(
                episode => {

                    total++;

                    if (
                        isWatched(
                            episode.id
                        )
                    ) {

                        watched++;

                    }

                }
            );

        }
    );


    return {
        total,
        watched
    };

}


/* =====================================================
   SEASON PROGRESS
===================================================== */

function getSeasonProgress(season) {

    const total =
        season.episodes.length;


    const watched =
        season.episodes.filter(
            episode =>
                isWatched(
                    episode.id
                )
        ).length;


    return {
        total,
        watched
    };

}


/* =====================================================
   BUILD SIDEBAR
===================================================== */

function updateNavigation(
    searchTerm = ""
) {

    navigation.innerHTML = "";


    const search =
        searchTerm
            .trim()
            .toLowerCase();


    reactionLibrary.forEach(
        anime => {

            const animeProgress =
                getAnimeProgress(anime);


            const animeElement =
                document.createElement(
                    "div"
                );


            animeElement.className =
                "nav-anime";


            animeElement.dataset.anime =
                anime.id;


            /* =====================================
               ANIME BUTTON
            ====================================== */

            const animeButton =
                document.createElement(
                    "button"
                );


            animeButton.className =
                "nav-anime-button";


            animeButton.innerHTML = `

                <span class="nav-anime-icon">
                    ${anime.icon || "🎬"}
                </span>

                <span class="nav-anime-info">

                    <strong>
                        ${anime.title}
                    </strong>

                    <small>
                        ${animeProgress.watched}
                        /
                        ${animeProgress.total}
                        watched
                    </small>

                </span>

                <span class="nav-arrow">
                    ›
                </span>

            `;


            animeElement.appendChild(
                animeButton
            );


            /* =====================================
               SEASONS
            ====================================== */

            const seasonsContainer =
                document.createElement(
                    "div"
                );


            seasonsContainer.className =
                "nav-seasons";


            anime.seasons.forEach(
                season => {

                    const matchingEpisodes =
                        season.episodes.filter(
                            episode =>
                                !search ||
                                anime.title
                                    .toLowerCase()
                                    .includes(search) ||
                                season.title
                                    .toLowerCase()
                                    .includes(search) ||
                                episode.title
                                    .toLowerCase()
                                    .includes(search)
                        );


                    if (
                        search &&
                        matchingEpisodes.length === 0
                    ) {

                        return;

                    }


                    const seasonElement =
                        document.createElement(
                            "div"
                        );


                    seasonElement.className =
                        "nav-season";


                    seasonElement.dataset.season =
                        season.id;


                    const seasonProgress =
                        getSeasonProgress(
                            season
                        );


                    /* =================================
                       SEASON BUTTON
                    ================================== */

                    const seasonButton =
                        document.createElement(
                            "button"
                        );


                    seasonButton.className =
                        "nav-season-button";


                    seasonButton.innerHTML = `

                        <span class="season-name">
                            ${season.title}
                        </span>

                        <span class="season-count">
                            ${seasonProgress.watched}/${seasonProgress.total}
                        </span>

                    `;


                    seasonElement.appendChild(
                        seasonButton
                    );


                    /* =================================
                       EPISODES
                    ================================== */

                    const episodeContainer =
                        document.createElement(
                            "div"
                        );


                    episodeContainer.className =
                        "nav-episodes";


                    season.episodes.forEach(
                        episode => {

                            if (
                                search &&
                                !anime.title
                                    .toLowerCase()
                                    .includes(search) &&
                                !season.title
                                    .toLowerCase()
                                    .includes(search) &&
                                !episode.title
                                    .toLowerCase()
                                    .includes(search)
                            ) {

                                return;

                            }


                            const episodeButton =
                                document.createElement(
                                    "button"
                                );


                            episodeButton.className =
                                "nav-episode";


                            episodeButton.dataset.episode =
                                episode.id;


                            if (
                                isWatched(
                                    episode.id
                                )
                            ) {

                                episodeButton.classList.add(
                                    "watched"
                                );

                            }


                            if (
                                currentEpisode &&
                                currentEpisode.id ===
                                episode.id
                            ) {

                                episodeButton.classList.add(
                                    "active"
                                );

                            }


                            episodeButton.innerHTML = `

                                <span class="nav-episode-number">
                                    ${String(
                                        episode.number
                                    ).padStart(2, "0")}
                                </span>

                                <span class="nav-episode-title">
                                    ${episode.title}
                                </span>

                                <span class="nav-check">
                                    ✓
                                </span>

                            `;


                            episodeButton.addEventListener(
                                "click",
                                () => {

                                    selectEpisode(
                                        anime,
                                        season,
                                        episode
                                    );


                                    closeMobileSidebar();

                                }
                            );


                            episodeContainer.appendChild(
                                episodeButton
                            );

                        }
                    );


                    seasonElement.appendChild(
                        episodeContainer
                    );


                    /* =================================
                       SEASON CLICK
                    ================================== */

                    seasonButton.addEventListener(
                        "click",
                        () => {

                            seasonElement.classList.toggle(
                                "open"
                            );

                        }
                    );


                    seasonsContainer.appendChild(
                        seasonElement
                    );

                }
            );


            animeElement.appendChild(
                seasonsContainer
            );


            /* =====================================
               ANIME CLICK
            ====================================== */

            animeButton.addEventListener(
                "click",
                () => {

                    animeElement.classList.toggle(
                        "open"
                    );

                }
            );


            navigation.appendChild(
                animeElement
            );

        }
    );


    /*
       Automatically open search results.
    */

    if (search) {

        document
            .querySelectorAll(".nav-anime")
            .forEach(
                animeElement => {

                    animeElement.classList.add(
                        "open"
                    );

                }
            );


        document
            .querySelectorAll(".nav-season")
            .forEach(
                seasonElement => {

                    seasonElement.classList.add(
                        "open"
                    );

                }
            );

    }

}


/* =====================================================
   SELECT EPISODE
===================================================== */

function selectEpisode(
    anime,
    season,
    episode
) {

    currentAnime =
        anime;

    currentSeason =
        season;

    currentEpisode =
        episode;


    /* =====================================
       REMEMBER LAST EPISODE
    ====================================== */

    localStorage.setItem(
        LAST_EPISODE_KEY,
        JSON.stringify({
            anime: anime.id,
            season: season.id,
            episode: episode.id
        })
    );


    /* =====================================
       PLAYER TEXT
    ====================================== */

    playerSeries.textContent =
        `${anime.title} • ${season.title}`;


    playerTitle.textContent =
        episode.title;


    detailsTitle.textContent =
        episode.title;


    detailsNumber.textContent =
        `EP ${String(
            episode.number
        ).padStart(2, "0")}`;


    detailsDescription.textContent =
        episode.description ||
        "No description available.";


    /* =====================================
       VIDEO
    ====================================== */

    loadVideo(
        episode.video
    );


    /* =====================================
       STATUS
    ====================================== */

    updatePlayer();


    /* =====================================
       UPDATE SIDEBAR
    ====================================== */

    updateNavigation(
        searchInput.value
    );


    /* =====================================
       SCROLL TO PLAYER
    ====================================== */

    document
        .querySelector(".player-card")
        .scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

}


/* =====================================================
   LOAD VIDEO
===================================================== */

function loadVideo(videoURL) {

    /*
       Replace this function later if you
       use Mux or another video platform.

       For a normal MP4:

       video:
       "https://example.com/video.mp4"
    */


    if (
        !videoURL ||
        videoURL === "YOUR_VIDEO_URL_HERE"
    ) {

        videoPlayer.pause();

        videoPlayer.removeAttribute(
            "src"
        );

        videoPlayer.load();

        videoPlayer.style.display =
            "none";

        videoPlaceholder.style.display =
            "flex";

        return;

    }


    videoPlaceholder.style.display =
        "none";


    videoPlayer.style.display =
        "block";


    videoPlayer.src =
        videoURL;


    videoPlayer.load();

}


/* =====================================================
   UPDATE PLAYER
===================================================== */

function updatePlayer() {

    if (!currentEpisode) {

        previousButton.disabled =
            true;

        nextButton.disabled =
            true;

        markWatchedButton.disabled =
            true;

        return;

    }


    markWatchedButton.disabled =
        false;


    const watched =
        isWatched(
            currentEpisode.id
        );


    /* =====================================
       STATUS
    ====================================== */

    if (watched) {

        playerStatus.textContent =
            "✓ Watched";

        markWatchedButton.textContent =
            "✓ Watched";

    } else {

        playerStatus.textContent =
            "Not watched";

        markWatchedButton.textContent =
            "Mark as watched";

    }


    /* =====================================
       PREVIOUS / NEXT
    ====================================== */

    const allEpisodes =
        getAllEpisodes();


    const index =
        allEpisodes.findIndex(
            item =>
                item.episode.id ===
                currentEpisode.id
        );


    previousButton.disabled =
        index <= 0;


    nextButton.disabled =
        index ===
        allEpisodes.length - 1;

}


/* =====================================================
   GET ALL EPISODES
===================================================== */

function getAllEpisodes() {

    const result = [];


    reactionLibrary.forEach(
        anime => {

            anime.seasons.forEach(
                season => {

                    season.episodes.forEach(
                        episode => {

                            result.push({
                                anime,
                                season,
                                episode
                            });

                        }
                    );

                }
            );

        }
    );


    return result;

}


/* =====================================================
   NEXT EPISODE
===================================================== */

nextButton.addEventListener(
    "click",
    () => {

        if (!currentEpisode) {
            return;
        }


        const allEpisodes =
            getAllEpisodes();


        const index =
            allEpisodes.findIndex(
                item =>
                    item.episode.id ===
                    currentEpisode.id
            );


        if (
            index >= 0 &&
            index <
            allEpisodes.length - 1
        ) {

            const next =
                allEpisodes[index + 1];


            selectEpisode(
                next.anime,
                next.season,
                next.episode
            );

        }

    }
);


/* =====================================================
   PREVIOUS EPISODE
===================================================== */

previousButton.addEventListener(
    "click",
    () => {

        if (!currentEpisode) {
            return;
        }


        const allEpisodes =
            getAllEpisodes();


        const index =
            allEpisodes.findIndex(
                item =>
                    item.episode.id ===
                    currentEpisode.id
            );


        if (index > 0) {

            const previous =
                allEpisodes[index - 1];


            selectEpisode(
                previous.anime,
                previous.season,
                previous.episode
            );

        }

    }
);


/* =====================================================
   MARK WATCHED BUTTON
===================================================== */

markWatchedButton.addEventListener(
    "click",
    () => {

        if (!currentEpisode) {
            return;
        }


        toggleWatched(
            currentEpisode.id
        );

    }
);


/* =====================================================
   AUTOMATICALLY MARK WATCHED
=====================================================

   When the video reaches the end,
   mark the episode as watched.

===================================================== */

videoPlayer.addEventListener(
    "ended",
    () => {

        if (
            currentEpisode &&
            !isWatched(
                currentEpisode.id
            )
        ) {

            watchedEpisodes.push(
                currentEpisode.id
            );


            saveWatched();

            updateNavigation();

            updatePlayer();

        }

    }
);


/* =====================================================
   SEARCH
===================================================== */

searchInput.addEventListener(
    "input",
    event => {

        updateNavigation(
            event.target.value
        );

    }
);


/* =====================================================
   MOBILE SIDEBAR
===================================================== */

function openMobileSidebar() {

    sidebar.classList.add(
        "mobile-open"
    );

    sidebarOverlay.classList.add(
        "mobile-open"
    );

}


function closeMobileSidebar() {

    sidebar.classList.remove(
        "mobile-open"
    );

    sidebarOverlay.classList.remove(
        "mobile-open"
    );

}


mobileMenu.addEventListener(
    "click",
    openMobileSidebar
);


mobileClose.addEventListener(
    "click",
    closeMobileSidebar
);


sidebarOverlay.addEventListener(
    "click",
    closeMobileSidebar
);


/* =====================================================
   DARK MODE
===================================================== */

function applyTheme() {

    const dark =
        localStorage.getItem(
            "vilinyla-dark-mode"
        ) === "true";


    if (dark) {

        document.body.classList.add(
            "dark-mode"
        );

        themeIcon.textContent =
            "☀";

    } else {

        document.body.classList.remove(
            "dark-mode"
        );

        themeIcon.textContent =
            "☾";

    }

}


themeToggle.addEventListener(
    "click",
    () => {

        const dark =
            document.body.classList.toggle(
                "dark-mode"
            );


        localStorage.setItem(
            "vilinyla-dark-mode",
            dark
                ? "true"
                : "false"
        );


        themeIcon.textContent =
            dark
                ? "☀"
                : "☾";

    }
);


/* =====================================================
   RESTORE LAST EPISODE
===================================================== */

function restoreLastEpisode() {

    const saved =
        JSON.parse(
            localStorage.getItem(
                LAST_EPISODE_KEY
            )
        );


    if (!saved) {
        return;
    }


    const anime =
        reactionLibrary.find(
            item =>
                item.id ===
                saved.anime
        );


    if (!anime) {
        return;
    }


    const season =
        anime.seasons.find(
            item =>
                item.id ===
                saved.season
        );


    if (!season) {
        return;
    }


    const episode =
        season.episodes.find(
            item =>
                item.id ===
                saved.episode
        );


    if (!episode) {
        return;
    }


    /*
       We restore the selected episode,
       but don't automatically start playback.
    */

    currentAnime =
        anime;

    currentSeason =
        season;

    currentEpisode =
        episode;


    playerSeries.textContent =
        `${anime.title} • ${season.title}`;


    playerTitle.textContent =
        episode.title;


    detailsTitle.textContent =
        episode.title;


    detailsNumber.textContent =
        `EP ${String(
            episode.number
        ).padStart(2, "0")}`;


    detailsDescription.textContent =
        episode.description ||
        "No description available.";


    updatePlayer();

}


/* =====================================================
   INITIALIZATION
===================================================== */

applyTheme();

updateNavigation();

restoreLastEpisode();