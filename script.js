
const games = [
    {
        name: "Agar.io",
        genre: "Action",
        icon: "🟢",
        description: "Grow your cell, eat smaller players and survive the arena.",
        url: "https://agar.io"
    },
    {
        name: "Slither.io",
        genre: "Survival",
        icon: "🐍",
        description: "Become the biggest snake and defeat your opponents.",
        url: "https://slither.io"
    },
    {
        name: "Krunker.io",
        genre: "Action",
        icon: "🔫",
        description: "Experience fast-paced multiplayer first-person shooting.",
        url: "https://krunker.io"
    },
    {
        name: "Shell Shockers",
        genre: "Action",
        icon: "🥚",
        description: "Enter multiplayer battles as an armed egg.",
        url: "https://shellshock.io"
    },
    {
        name: "Smash Karts",
        genre: "Racing",
        icon: "🏎️",
        description: "Race, collect weapons and battle other kart drivers.",
        url: "https://smashkarts.io"
    },
    {
        name: "Bloxd.io",
        genre: "Adventure",
        icon: "🧱",
        description: "Explore block-based worlds and different game modes.",
        url: "https://bloxd.io"
    },
    {
        name: "Skribbl.io",
        genre: "Multiplayer",
        icon: "🎨",
        description: "Draw pictures and guess what other players are drawing.",
        url: "https://skribbl.io"
    },
    {
        name: "Diep.io",
        genre: "Action",
        icon: "⚔️",
        description: "Control a tank, destroy shapes and battle opponents.",
        url: "https://diep.io"
    }
];

const gameGrid = document.getElementById("gameGrid");
const gameSearch = document.getElementById("gameSearch");
const genreButtons = document.querySelectorAll(".genre-list button");

let selectedGenre = "All";

function displayGames() {
    const searchText = gameSearch.value.toLowerCase();

    const filteredGames = games.filter(game => {
        const matchesSearch =
            game.name.toLowerCase().includes(searchText) ||
            game.genre.toLowerCase().includes(searchText) ||
            game.description.toLowerCase().includes(searchText);

        const matchesGenre =
            selectedGenre === "All" ||
            game.genre === selectedGenre;

        return matchesSearch && matchesGenre;
    });

    gameGrid.innerHTML = "";

    if (filteredGames.length === 0) {
        gameGrid.innerHTML =
            "<p>No games found. Try another search.</p>";
        return;
    }

    filteredGames.forEach(game => {
        const card = document.createElement("div");
        card.className = "game-card";

        card.innerHTML = `
            <div class="game-icon">${game.icon}</div>
            <p class="game-genre">${game.genre}</p>
            <h3>${game.name}</h3>
            <p>${game.description}</p>
            <a
                href="${game.url}"
                class="play-button"
                target="_blank"
                rel="noopener noreferrer"
            >
                PLAY ON OFFICIAL SITE ↗
            </a>
        `;

        gameGrid.appendChild(card);
    });
}

gameSearch.addEventListener("input", displayGames);

genreButtons.forEach(button => {
    button.addEventListener("click", () => {
        genreButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        selectedGenre = button.dataset.genre;

        displayGames();
    });
});

displayGames();
