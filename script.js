async function getCountries() {
    const loadingElement = document.getElementById("loading");

    loadingElement.textContent = "Loading countries...";

    try {
        const response = await fetch("https://countries.dev/countries");

        if (!response.ok) {
            throw new Error("Failed to fetch countries");
        }

        const countries = await response.json();

        loadingElement.textContent = "";

        return countries;

    } catch (error) {
        loadingElement.textContent = "Error loading countries.";
        console.error("Error fetching countries:", error);

        return [];
    }
}

const cardsContainer = document.getElementById("cards-container");
const searchInput = document.getElementById("search");
const regionSelect = document.getElementById("region");


function displayCountries(countries) {
    cardsContainer.innerHTML = "";

    if (countries.length === 0) {
        cardsContainer.innerHTML = "<p>No countries found</p>";
        return;
    }

    countries.forEach((country) => {
        cardsContainer.innerHTML += `
        <article class="country-card">
            <img class="flag" src="${country.flags.svg}" alt="Flag of ${country.name}">
            <h3>${country.name}</h3>
            <p>Capital: ${country.capital || "No capital"}</p>
            <p>Region: ${country.region}</p>
            <p>Population: ${country.population.toLocaleString()}</p>
        </article>
        `;
    });
}


getCountries().then((countries) => {

    displayCountries(countries);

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

        displayCountries(filteredCountries);
    }

    searchInput.addEventListener("input", applyFilters);
    regionSelect.addEventListener("change", applyFilters);
});