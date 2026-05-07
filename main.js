const animeData = {
  animeList: [
    {
      id: "1",
      title: "Attack on Titan",
      genre: ["Action", "Drama", "Fantasy"],
      image: "./resources/images/a1.jpeg",
      episodes: 1,
      description: "Humanity fights for survival against giant humanoid creatures called Titans.",
    },
    {
      id: "2",
      title: "My Hero Academia",
      genre: ["Action", "Adventure", "Superhero"],
      image: "./resources/images/a2.jpeg",
      episodes: 1,
      description: "A boy born without superpowers dreams of becoming the greatest hero.",
    },
    {
      id: "3",
      title: "Jujutsu Kaisen",
      genre: ["Action", "Supernatural", "Dark Fantasy"],
      image: "./resources/images/a3.jpeg",
      episodes: 1,
      description: "A high schooler joins a secret organization of Jujutsu Sorcerers to eliminate cursed spirits.",
    },
    {
      id: "4",
      title: "Cyberpunk: Edgerunners",
      genre: ["Action", "Sci-Fi", "Drama"],
      image: "./resources/images/a4.jpeg",
      episodes: 1,
      description: "A street kid tries to survive in a technology and body modification-obsessed city.",
    },
    {
      id: "5",
      title: "One Punch Man",
      genre: ["Action", "Comedy", "Superhero"],
      image: "./resources/images/a5.jpeg",
      episodes: 1,
      description: "A hero who can defeat any enemy with a single punch searches for a worthy opponent.",
    },
    {
      id: "6",
      title: "Tokyo Ghoul",
      genre: ["Action", "Horror", "Dark Fantasy"],
      image: "./resources/images/a6.jpeg",
      episodes: 1,
      description: "A college student becomes half-ghoul after a near-fatal encounter and must survive in a world of monsters.",
    },
    {
      id: "7",
      title: "Naruto Shippuden",
      genre: ["Action", "Adventure", "Fantasy"],
      image: "./resources/images/a7.jpeg",
      episodes: 1,
      description: "Naruto Uzumaki continues his journey to become Hokage and save his friend Sasuke.",
    },
    {
      id: "8",
      title: "Death Note",
      genre: ["Mystery", "Psychological", "Supernatural"],
      image: "./resources/images/a8.jpeg",
      episodes: 1,
      description: "A high school student discovers a supernatural notebook that allows him to kill anyone whose name he writes in it.",
    },
    {
      id: "9",
      title: "Fullmetal Alchemist",
      genre: ["Action", "Adventure", "Fantasy"],
      image: "./resources/images/a9.jpeg",
      episodes: 1,
      description: "Two brothers use alchemy to search for the Philosopher's Stone to restore their bodies.",
    },
    {
      id: "10",
      title: "Sword Art Online",
      genre: ["Action", "Adventure", "Romance"],
      image: "./resources/images/a10.jpeg",
      episodes: 1,
      description: "Players are trapped inside a virtual reality MMORPG where dying in the game means dying in real life.",
    },
    {
      id: "11",
      title: "Hunter x Hunter",
      genre: ["Action", "Adventure", "Fantasy"],
      image: "./resources/images/a11.jpeg",
      episodes: 1,
      description: "A young boy sets out to become a Hunter and find his missing father.",
    },
    {
      id: "12",
      title: "Steins;Gate",
      genre: ["Sci-Fi", "Thriller", "Drama"],
      image: "./resources/images/a12.jpeg",
      episodes: 1,
      description: "A self-proclaimed mad scientist accidentally discovers time travel and must deal with its consequences.",
    },
    {
      id: "13",
      title: "Spy x Family",
      genre: ["Action", "Comedy", "Slice of Life"],
      image: "./resources/images/a13.jpeg",
      episodes: 1,
      description: "A spy, an assassin, and a telepath form a fake family for their own secret reasons.",
    },
    {
      id: "14",
      title: "Chainsaw Man",
      genre: ["Action", "Horror", "Supernatural"],
      image: "./resources/images/a14.jpeg",
      episodes: 1,
      description: "A young devil hunter merges with his devil dog to become the Chainsaw Man.",
    },
    {
      id: "15",
      title: "Bleach: TYBW",
      genre: ["Action", "Adventure", "Supernatural"],
      image: "./resources/images/a15.jpeg",
      episodes: 1,
      description: "Ichigo Kurosaki faces the Wandenreich in the final arc of the Bleach saga.",
    },
    {
      id: "16",
      title: "Frieren",
      genre: ["Fantasy", "Adventure", "Drama"],
      image: "./resources/images/a16.jpeg",
      episodes: 1,
      description: "An elven mage reflects on her past and journeys to understand the humans she outlives.",
    },
    {
      id: "17",
      title: "Mob Psycho 100 III",
      genre: ["Action", "Comedy", "Supernatural"],
      image: "./resources/images/a17.jpeg",
      episodes: 1,
      description: "A powerful psychic boy navigates adolescence while trying to live an ordinary life.",
    },
    {
      id: "18",
      title: "Vinland Saga S2",
      genre: ["Action", "Historical", "Drama"],
      image: "./resources/images/a18.jpeg",
      episodes: 1,
      description: "Thorfinn seeks redemption and a peaceful life after years of bloodshed and revenge.",
    },
  ],
};

var aInfoCon = document.getElementById("animeInfoContainer");
var searchName = document.getElementById("searchInput");
var v = document.getElementById("watchPlatformBody");
var head = document.getElementById("header");
var hero_banner = document.getElementById("hero-banner");
var atext = document.getElementById("Atext");
var cardList = document.querySelector(".cardList");
var animeInfoC = document.getElementById("animeInfoContainer");
var animeInfoTitleH = document.getElementById("anime_info_title_holder");
var animeInfoImageH = document.getElementById("animeInfoImg");
var animeInfoGenresH = document.getElementById("anime_info_genres_holder");
var animeInfoWatchH = document.getElementById("watchNow");
var animeInfoEpisodeH = document.getElementById("anime_info_episodes_number");
var animeInfoDescriptionH = document.getElementById("anime_info_description_holder");

var animeID;

function previewAnimeCard() {
  const list = animeData.animeList;

  for (let i = 0; i < list.length; i++) {

    // --- Card Container ---
    let CardContainer = document.createElement("div");
    CardContainer.className = "animeCardContainer";

    // --- Card Image ---
    let CardImage = document.createElement("div");
    CardImage.className = "animeCardImage";

    let img = document.createElement("img");
    img.src = list[i].image;
    CardImage.appendChild(img);

    // --- Card Info ---
    let CardInfo = document.createElement("div");
    CardInfo.className = "animeCardInfo";

    let title = document.createElement("p");
    title.textContent = list[i].title;
    title.className = "cardListTitle";
    title.id = list[i].id;

    let ep = document.createElement("p");
    ep.textContent = "Episode " + list[i].episodes;
    ep.className = "cardListEp";

    CardInfo.appendChild(title);
    CardInfo.appendChild(ep);

    // --- Click: show anime info panel ---
    CardContainer.addEventListener("click", (function (index) {
      return function () {
        animeID = index;

        animeInfoC.style.display = "flex";
        animeInfoTitleH.innerHTML = list[animeID].title;
        animeInfoImageH.src = list[animeID].image;
        animeInfoGenresH.innerHTML = list[animeID].genre.join(", ");
        animeInfoEpisodeH.innerText = list[animeID].episodes;
        animeInfoDescriptionH.innerHTML = list[animeID].description || "";

        // Clone "Add to List" button to remove stacked listeners
        var addlist = document.getElementById("plus");
        var freshAdd = addlist.cloneNode(true);
        addlist.parentNode.replaceChild(freshAdd, addlist);
        freshAdd.addEventListener("click", function () {
          alert("Added \"" + list[index].title + "\" to your list!");
        });

        // Clone "Watch Now" button to remove stacked listeners
        var play = document.getElementById("watchNow");
        var freshPlay = play.cloneNode(true);
        play.parentNode.replaceChild(freshPlay, play);
        freshPlay.addEventListener("click", function () {
          window.location.href = "watchplatform.html?id=" + list[index].id;
        });
      };
    })(i));

    // --- Assemble Card ---
    CardContainer.appendChild(CardImage);
    CardContainer.appendChild(CardInfo);
    cardList.appendChild(CardContainer);
  }

  // --- Search ---
  function searchAnime() {
    var nameToSearch = searchName.value.toLowerCase().trim();
    var searchContainer = document.getElementById("searchResultArea");
    searchContainer.innerHTML = "";

    if (!nameToSearch) {
      searchContainer.style.display = "none";
      return;
    }

    searchContainer.style.display = "flex";

    for (let i = 0; i < list.length; i++) {
      if (list[i].title.toLowerCase().includes(nameToSearch)) {
        var item = document.createElement("div");
        item.className = "searchItem";

        var newTitle = document.createElement("a");
        newTitle.href = "watchplatform.html?id=" + list[i].id;
        newTitle.textContent = list[i].title;
        newTitle.className = "searchTitle";

        item.appendChild(newTitle);
        searchContainer.appendChild(item);
      }
    }
  }

  searchName.addEventListener("input", searchAnime);
}

// Close info panel when clicking outside of it
aInfoCon.addEventListener("click", function (e) {
  if (e.target === aInfoCon) {
    aInfoCon.style.display = "none";
  }
});

previewAnimeCard();