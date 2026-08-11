async function getCountries() {
    const loadingElement = document.getElementById("loading");

    loadingElement.textContent = "Loading countries...";

    try {
        const response = await fetch("https://countries.dev/countries");

        if (!response.ok) {
            throw new Error("Failed to fetch countries");
        }

        const countries = await response.json();
        const filteredCountries = countries.filter((country) =>
            country.name !== "Palestine, State of"
        );

        loadingElement.textContent = "";

        return filteredCountries;

    } catch (error) {
        loadingElement.textContent = "Error loading countries.";
        console.error("Error fetching countries:", error);

        return [];
    }
}


const cardsContainer = document.getElementById("cards-container");
const searchInput = document.getElementById("search");
const regionSelect = document.getElementById("region");
const favoritesBtn = document.getElementById("favorites-btn");

const detailsModal = document.getElementById("details-modal");
const detailsInfo = document.getElementById("details-info");
const closeDetails = document.getElementById("close-details");

const pagination = document.getElementById("pagination");


let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

let currentPage = 1;
const countriesPerPage = 12;

let showingFavorites = false;


function displayCountries(countries) {

    cardsContainer.innerHTML = "";

    if (countries.length === 0) {
        cardsContainer.innerHTML = "<p>No countries found</p>";
        return;
    }

    const start = (currentPage - 1) * countriesPerPage;
    const end = start + countriesPerPage;

    const countriesToDisplay = countries.slice(start, end);


    countriesToDisplay.forEach((country) => {

        const isFavorite = favorites.some((fav) =>
            fav.name === country.name
        );

        const card = document.createElement("article");
        card.className = "country-card";


        card.innerHTML = `
            <button class="favorite">
                ${isFavorite ? "❤️" : "♡"}
            </button>

            <img
                class="flag"
                src="${country.flags.svg}"
                alt="Flag of ${country.name}"
            >

            <h3>${country.name}</h3>

            <p>Capital: ${country.capital || "No capital"}</p>
            <p>Region: ${country.region}</p>
            <p>Population: ${country.population.toLocaleString()}</p>

            <button class="details-button">
                View Details -->
            </button>
        `;


        const btnFav = card.querySelector(".favorite");

        btnFav.addEventListener("click", () => {

            if (favorites.some((fav) => fav.name === country.name)) {

                favorites = favorites.filter((fav) =>
                    fav.name !== country.name
                );

                btnFav.textContent = "♡";

            } else {

                favorites.push(country);

                btnFav.textContent = "❤️";
            }

            localStorage.setItem(
                "favorites",
                JSON.stringify(favorites)
            );
        });


        const detailsBtn = card.querySelector(".details-button");

        detailsBtn.addEventListener("click", () => {

            const languages = country.languages
                .map((language) => language.name)
                .join(", ");

            const currencies = country.currencies
                .map((currency) =>
                    `${currency.name} (${currency.symbol || ""})`
                )
                .join(", ");

            const timezones = country.timezones.join(", ");


            detailsInfo.innerHTML = `
                <img
                    class="flag"
                    src="${country.flags.svg}"
                    alt="Flag of ${country.name}"
                >

                <h2>${country.name}</h2>

                <p>Capital: ${country.capital || "No capital"}</p>
                <p>Region: ${country.region}</p>
                <p>Subregion: ${country.subregion || "No subregion"}</p>

                <p>
                    Population:
                    ${country.population.toLocaleString()}
                </p>

                <p>
                    Area:
                    ${country.area.toLocaleString()} km²
                </p>

                <p>
                    Languages:
                    ${languages || "No languages found"}
                </p>

                <p>
                    Currency:
                    ${currencies || "No currency found"}
                </p>

                <p>
                    Timezone:
                    ${timezones || "No timezone found"}
                </p>
            `;

            detailsModal.style.display = "flex";
        });


        cardsContainer.appendChild(card);
    });
}



function displayPagination(countries) {

    pagination.innerHTML = "";

    const totalPages = Math.ceil(
        countries.length / countriesPerPage
    );


    for (let i = 1; i <= totalPages; i++) {

        const button = document.createElement("button");

        button.textContent = i;


        if (i === currentPage) {
            button.classList.add("active");
        }


        button.addEventListener("click", () => {

            currentPage = i;

            displayCountries(countries);
            displayPagination(countries);
        });


        pagination.appendChild(button);
    }
}



// fermer la popup avec X

closeDetails.addEventListener("click", () => {

    detailsModal.style.display = "none";

});



// fermer la popup avec le fond

detailsModal.addEventListener("click", (event) => {

    if (event.target === detailsModal) {

        detailsModal.style.display = "none";

    }

});



getCountries().then((countries) => {

    displayCountries(countries);
    displayPagination(countries);


    function applyFilters() {

        const search = searchInput.value.toLowerCase();

        const selectedRegion = regionSelect.value;

        let filteredCountries = countries;


        if (search) {

            filteredCountries = filteredCountries.filter((country) =>
                country.name.toLowerCase().includes(search)
            );

        }


        if (selectedRegion !== "all") {

            filteredCountries = filteredCountries.filter((country) =>
                country.region === selectedRegion
            );

        }


        currentPage = 1;

        displayCountries(filteredCountries);

        displayPagination(filteredCountries);
    }



    searchInput.addEventListener("input", applyFilters);

    regionSelect.addEventListener("change", applyFilters);



    favoritesBtn.addEventListener("click", () => {

        if (showingFavorites) {

            showingFavorites = false;

            favoritesBtn.textContent = "Favorites";

            currentPage = 1;

            displayCountries(countries);

            displayPagination(countries);

        } else {

            showingFavorites = true;

            favoritesBtn.textContent = "All Countries";

            currentPage = 1;

            displayCountries(favorites);

            displayPagination(favorites);

        }

    });

});