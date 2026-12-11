const guineaPigs = [
  {
    id: 1,
    name: "Cutie",
    ageInMonths: 3,
    coatType: "rex",
    image: "assets/images/Cutie1.jpg.JPEG",
    imageAlt: "Cutie sitting on a red blanket",
  },
  { id: 2, name: "Pippi", ageInMonths: 6, coatType: "rex" },
  { id: 3, name: "Molly", ageInMonths: 6, coatType: "long-haired" },
  { id: 4, name: "Yummi", ageInMonths: 60, coatType: "long-haired" },
  { id: 5, name: "Dolly", ageInMonths: 48, coatType: "american" },
  { id: 6, name: "Sara", ageInMonths: 24, coatType: "long-haired" },
  { id: 7, name: "Pia", ageInMonths: 36, coatType: "american" },
  { id: 8, name: "Oskar", ageInMonths: 24, coatType: "american" },
  { id: 9, name: "Poppy", ageInMonths: 36, coatType: "rex" },
  { id: 10, name: "Bengt", ageInMonths: 25, coatType: "american" },
  { id: 11, name: "Nugget", ageInMonths: 3, coatType: "rex" },
  { id: 12, name: "Bamse", ageInMonths: 3, coatType: "rex" },
];

const searchInput = document.querySelector("#name-search");
const coatFilter = document.querySelector("#coat-filter");
const ageSort = document.querySelector("#age-sort");
const guineaPigList = document.querySelector("#guinea-pig-list");

function showSearchResults() {
  const searchText = searchInput.value.trim().toLowerCase();

  const matches = guineaPigs.filter((guineaPig) => {
    const matchesName = guineaPig.name.toLowerCase().includes(searchText);
    const matchesCoat =
      coatFilter.value === "all" || guineaPig.coatType === coatFilter.value;

    return matchesName && matchesCoat;
  });
  matches.sort((a, b) => {
    if (ageSort.value === "oldest") {
      return b.ageInMonths - a.ageInMonths;
    }
    return a.ageInMonths - b.ageInMonths;
  });
  guineaPigList.replaceChildren();

  matches.forEach((guineaPig) => {
    if (guineaPig.image) {
      const image = document.createElement("img");
      image.src = guineaPig.image;
      image.alt = guineaPig.imageAlt;
      image.width = 200;
      guineaPigList.append(image);
    }
    const heading = document.createElement("h2");
    heading.textContent = guineaPig.name;
    guineaPigList.append(heading);
  });
}

searchInput.addEventListener("input", showSearchResults);
coatFilter.addEventListener("change", showSearchResults);
ageSort.addEventListener("change", showSearchResults);
showSearchResults();
