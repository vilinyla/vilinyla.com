/* =====================================================
   VILINYYLA REACTIONS
   reactions.js
===================================================== */


/* =====================================================
   ELEMENTS
===================================================== */

const videoPlayer =
    document.getElementById("videoPlayer");

const videoPlaceholder =
    document.getElementById("videoPlaceholder");

const playerSeries =
    document.getElementById("playerSeries");

const playerTitle =
    document.getElementById("playerTitle");

const playerStatus =
    document.getElementById("playerStatus");

const detailsTitle =
    document.getElementById("detailsTitle");

const detailsNumber =
    document.getElementById("detailsNumber");

const detailsDescription =
    document.getElementById("detailsDescription");

const previousButton =
    document.getElementById("previousEpisode");

const nextButton =
    document.getElementById("nextEpisode");

const markWatchedButton =
    document.getElementById("markWatched");

const searchInput =
    document.getElementById("episodeSearch");

const themeToggle =
    document.getElementById("themeToggle");

const themeIcon =
    document.getElementById("themeIcon");

const sidebar =
    document.getElementById("sidebar");

const sidebarOverlay =
    document.getElementById("sidebarOverlay");

const mobileMenu =
    document.getElementById("mobileMenu");

const mobileClose =
    document.getElementById("mobileClose");


/* =====================================================
   STORAGE
===================================================== */

const WATCHED_KEY =
    "vilinyla-watched-reactions";

const LAST_EPISODE_KEY =
    "vilinyla-last-reaction";


let watchedEpisodes =
    JSON.parse(
        localStorage.getItem(WATCHED_KEY)
    ) || [];


let currentEpisode =
    null;


/* =====================================================
   EPISODE BUTTONS
===================================================== */

const episodeButtons =
    Array.from(
        document.querySelectorAll(
            ".episode-button"
        )
    );


/* =====================================================
   ANIME / SEASON BUTTONS
===================================================== */

const animeButtons =
    document.querySelectorAll(
        ".anime-button"
    );


const seasonButtons =
    document.querySelectorAll(
        ".season-button"
    );


/* =====================================================
   ANIME COLLAPSING
===================================================== */

animeButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const animeGroup =
                button.closest(
                    ".anime-group"
                );

            animeGroup.classList.toggle(
                "open"
            );

        }
    );

});


/* =====================================================
   SEASON COLLAPSING
===================================================== */

seasonButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const seasonGroup =
                button.closest(
                    ".season-group"
                );

            seasonGroup.classList.toggle(
                "open"
            );

        }
    );

});


/* =====================================================
   SELECT EPISODE
===================================================== */

episodeButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            selectEpisode(button);

        }
    );

});


function selectEpisode(button) {

    currentEpisode =
        button;


    /* =====================================
       DATA
    ====================================== */

    const video =
        button.dataset.video;

    const anime =
        button.dataset.anime;

    const season =
        button.dataset.season;

    const episode =
        button.dataset.episode;

    const title =
        button.dataset.title;

    const description =
        button.dataset.description;


    /* =====================================
       SAVE LAST EPISODE
    ====================================== */

    localStorage.setItem(
        LAST_EPISODE_KEY,
        getEpisodeID(button)
    );


    /* =====================================
       ACTIVE SIDEBAR BUTTON
    ====================================== */

    episodeButtons.forEach(
        item => {

            item.classList.remove(
                "active"
            );

        }
    );


    button.classList.add(
        "active"
    );


    /* =====================================
       PLAYER TEXT
    ====================================== */

    playerSeries.textContent =
        `${anime} • ${season}`;


    playerTitle.textContent =
        title;


    detailsTitle.textContent =
        title;


    detailsNumber.textContent =
        `EP ${String(
            episode
        ).padStart(2, "0")}`;


    detailsDescription.textContent =
        description ||
        "No description available.";


    /* =====================================
       VIDEO
    ====================================== */

    loadVideo(video);


    /* =====================================
       STATUS
    ====================================== */

    updateEpisodeStatus();


    /* =====================================
       PREVIOUS / NEXT
    ====================================== */

    updateNavigationButtons();


    /* =====================================
       MOBILE
    ====================================== */

    closeMobileSidebar();


    /* =====================================
       SCROLL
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
   WATCHED STATUS
===================================================== */

function getEpisodeID(button) {

    return (
        button.dataset.anime +
        "|" +
        button.dataset.season +
        "|" +
        button.dataset.episode
    );

}


function isWatched(button) {

    return watchedEpisodes.includes(
        getEpisodeID(button)
    );

}


/* =====================================================
   MARK WATCHED
===================================================== */

function markAsWatched(button) {

    const id =
        getEpisodeID(button);


    if (
        !watchedEpisodes.includes(id)
    ) {

        watchedEpisodes.push(id);

    }


    saveWatched();

    refreshWatchedDisplay();

}


/* =====================================================
   UNMARK WATCHED
===================================================== */

function markAsUnwatched(button) {

    const id =
        getEpisodeID(button);


    watchedEpisodes =
        watchedEpisodes.filter(
            item => item !== id
        );


    saveWatched();

    refreshWatchedDisplay();

}


/* =====================================================
   TOGGLE WATCHED
===================================================== */

markWatchedButton.addEventListener(
    "click",
    () => {

        if (!currentEpisode) {
            return;
        }


        if (
            isWatched(currentEpisode)
        ) {

            markAsUnwatched(
                currentEpisode
            );

        } else {

            markAsWatched(
                currentEpisode
            );

        }

    }
);


/* =====================================================
   SAVE WATCHED
===================================================== */

function saveWatched() {

    localStorage.setItem(
        WATCHED_KEY,
        JSON.stringify(
            watchedEpisodes
        )
    );

}


/* =====================================================
   REFRESH WATCHED DISPLAY
===================================================== */

function refreshWatchedDisplay() {

    episodeButtons.forEach(
        button => {

            if (
                isWatched(button)
            ) {

                button.classList.add(
                    "watched"
                );

            } else {

                button.classList.remove(
                    "watched"
                );

            }

        }
    );


    updateProgressCounters();

    updateEpisodeStatus();

}


/* =====================================================
   CURRENT STATUS
===================================================== */

function updateEpisodeStatus() {

    if (!currentEpisode) {

        playerStatus.textContent =
            "Not started";

        markWatchedButton.textContent =
            "Mark as watched";

        return;

    }


    if (
        isWatched(currentEpisode)
    ) {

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

}


/* =====================================================
   PROGRESS COUNTERS
===================================================== */

function updateProgressCounters() {

    document
        .querySelectorAll(".anime-group")
        .forEach(animeGroup => {

            const buttons =
                animeGroup.querySelectorAll(
                    ".episode-button"
                );


            const watched =
                Array.from(buttons)
                    .filter(
                        button =>
                            isWatched(button)
                    )
                    .length;


            const counter =
                animeGroup.querySelector(
                    ".anime-info small"
                );


            if (counter) {

                counter.textContent =
                    `${watched} / ${buttons.length} watched`;

            }

        });


    document
        .querySelectorAll(".season-group")
        .forEach(seasonGroup => {

            const buttons =
                seasonGroup.querySelectorAll(
                    ".episode-button"
                );


            const watched =
                Array.from(buttons)
                    .filter(
                        button =>
                            isWatched(button)
                    )
                    .length;


            const counter =
                seasonGroup.querySelector(
                    ".season-button small"
                );


            if (counter) {

                counter.textContent =
                    `${watched} / ${buttons.length}`;

            }

        });

}


/* =====================================================
   PREVIOUS / NEXT
===================================================== */

function updateNavigationButtons() {

    if (!currentEpisode) {

        previousButton.disabled =
            true;

        nextButton.disabled =
            true;

        return;

    }


    const currentIndex =
        episodeButtons.indexOf(
            currentEpisode
        );


    previousButton.disabled =
        currentIndex <= 0;


    nextButton.disabled =
        currentIndex >=
        episodeButtons.length - 1;

}


/* =====================================================
   NEXT
===================================================== */

nextButton.addEventListener(
    "click",
    () => {

        if (!currentEpisode) {
            return;
        }


        const index =
            episodeButtons.indexOf(
                currentEpisode
            );


        if (
            index <
            episodeButtons.length - 1
        ) {

            selectEpisode(
                episodeButtons[index + 1]
            );

        }

    }
);


/* =====================================================
   PREVIOUS
===================================================== */

previousButton.addEventListener(
    "click",
    () => {

        if (!currentEpisode) {
            return;
        }


        const index =
            episodeButtons.indexOf(
                currentEpisode
            );


        if (index > 0) {

            selectEpisode(
                episodeButtons[index - 1]
            );

        }

    }
);


/* =====================================================
   AUTO MARK AS WATCHED
===================================================== */

videoPlayer.addEventListener(
    "ended",
    () => {

        if (
            currentEpisode &&
            !isWatched(currentEpisode)
        ) {

            markAsWatched(
                currentEpisode
            );

        }

    }
);


/* =====================================================
   SEARCH
===================================================== */

searchInput.addEventListener(
    "input",
    () => {

        const search =
            searchInput.value
                .toLowerCase()
                .trim();


        document
            .querySelectorAll(
                ".anime-group"
            )
            .forEach(
                animeGroup => {

                    let animeMatches =
                        false;


                    const animeName =
                        animeGroup
                            .querySelector(
                                ".anime-info strong"
                            )
                            .textContent
                            .toLowerCase();


                    if (
                        animeName.includes(search)
                    ) {

                        animeMatches =
                            true;

                    }


                    const episodeGroups =
                        animeGroup
                            .querySelectorAll(
                                ".episode-button"
                            );


                    episodeGroups.forEach(
                        episode => {

                            const title =
                                episode
                                    .dataset
                                    .title
                                    .toLowerCase();


                            const matches =
                                !search ||
                                animeMatches ||
                                title.includes(search);


                            episode.style.display =
                                matches
                                    ? "flex"
                                    : "none";

                        }
                    );


                    const hasVisibleEpisode =
                        Array.from(
                            episodeGroups
                        ).some(
                            episode =>
                                episode.style.display !==
                                "none"
                        );


                    if (
                        search &&
                        (
                            animeMatches ||
                            hasVisibleEpisode
                        )
                    ) {

                        animeGroup.classList.add(
                            "open"
                        );

                        animeGroup
                            .querySelectorAll(
                                ".season-group"
                            )
                            .forEach(
                                season => {

                                    season.classList.add(
                                        "open"
                                    );

                                }
                            );

                    }

                }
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

function loadTheme() {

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
        localStorage.getItem(
            LAST_EPISODE_KEY
        );


    if (!saved) {
        return;
    }


    const button =
        episodeButtons.find(
            item =>
                getEpisodeID(item) ===
                saved
        );


    if (!button) {
        return;
    }


    currentEpisode =
        button;


    button.classList.add(
        "active"
    );


    playerSeries.textContent =
        `${button.dataset.anime} • ${button.dataset.season}`;


    playerTitle.textContent =
        button.dataset.title;


    detailsTitle.textContent =
        button.dataset.title;


    detailsNumber.textContent =
        `EP ${String(
            button.dataset.episode
        ).padStart(2, "0")}`;


    detailsDescription.textContent =
        button.dataset.description ||
        "No description available.";


    updateEpisodeStatus();

    updateNavigationButtons();

}


/* =====================================================
   START
===================================================== */

loadTheme();

refreshWatchedDisplay();

restoreLastEpisode();