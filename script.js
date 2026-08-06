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
getCountries().then((countries) => {
    countries.forEach((country) => {
        cardsContainer.innerHTML +=

       ` <article class="country-card">
           <img class="flag" src="${country.flags.svg}" alt="Flag of ${country.name}" />
            <h3>${country.name}</h3>
            <p>Capital: ${country.capital}</p>
            <p>Region: ${country.region}</p>
            <p>Population: ${country.population.toLocaleString()}</p>
        </article>`;
    });
    console.log(countries);
});


