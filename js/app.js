const guineaPigs = [
  { id: 1, name: "Cutie", ageInMonths: 3, coatType: "rex" },
  { id: 2, name: "Pippi", ageInMonths: 6, coatType: "rex" },
];

const searchInput = document.querySelector("#name-search");
const guineaPigList = document.querySelector("#guinea-pig-list");

function showSearchResults() {
  const searchText = searchInput.value.trim().toLowerCase();
  const matches = guineaPigs.filter((guineaPig) =>
    guineaPig.name.toLowerCase().includes(searchText),
  );

  guineaPigList.replaceChildren();

  matches.forEach((guineaPig) => {
    const heading = document.createElement("h2");
    heading.textContent = guineaPig.name;
    guineaPigList.append(heading);
  });
}

searchInput.addEventListener("input", showSearchResults);
showSearchResults();
