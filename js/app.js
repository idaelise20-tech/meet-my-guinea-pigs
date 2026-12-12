const guineaPigs = [
  {
    id: 1,
    name: "Cutie",
    ageInMonths: 3,
    coatType: "rex",
    image: "assets/images/Cutie1.jpg.JPEG",
    imageAlt:
      "	Cutie faces the camera on a red blanket, with a pink nose peeking through golden fur.",
  },
  {
    id: 2,
    name: "Pippi",
    ageInMonths: 6,
    coatType: "rex",
    image: "assets/images/Pippi.JPG",
    imageAlt: "	Pippi sits on a red blanket and looks towards the camera.",
  },
  {
    id: 3,
    name: "Molly",
    ageInMonths: 6,
    coatType: "long-haired",
    image: "assets/images/Molly2.jpg.JPEG",
    imageAlt:
      "Molly sits on a red blanket with long, pale fur falling over one eye.",
  },
  {
    id: 4,
    name: "Yummi",
    ageInMonths: 60,
    coatType: "long-haired",
    image: "assets/images/Yummi.jpg.JPEG",
    imageAlt:
      "Yummi sits on a red blanket with a streak of white running through his long, dark fur.",
  },
  {
    id: 5,
    name: "Dolly",
    ageInMonths: 48,
    coatType: "american",
    image: "assets/images/Dolly.JPG",
    imageAlt: "Dolly looks towards the camera from a red blanket.",
  },
  {
    id: 6,
    name: "Sara",
    ageInMonths: 24,
    coatType: "long-haired",
    image: "assets/images/sara_sweden.jpg",
    imageAlt:
      "Sara nibbles a cucumber slice on the grass, her white nose poking out beneath long golden fur.",
  },
  {
    id: 7,
    name: "Pia",
    ageInMonths: 36,
    coatType: "american",
    image: "assets/images/Pia_inne.jpg",
    imageAlt:
      "Pia rests on a bed of hay, with a golden-brown face and darker brown fur along her back",
  },
  {
    id: 8,
    name: "Oskar",
    ageInMonths: 24,
    coatType: "american",
    image: "assets/images/Oskar_sweden.jpg",
    imageAlt:
      "Oskar sits on someone's lap, facing the camera with his front paws resting on their hands.",
  },
  {
    id: 9,
    name: "Poppy",
    ageInMonths: 36,
    coatType: "rex",
    image: "assets/images/poppy2.jpg",
    imageAlt:
      "Poppy sits on a wooden floor, her dark fur standing out against the pale wood.",
  },
  {
    id: 10,
    name: "Bengt",
    ageInMonths: 25,
    coatType: "american",
    image: "assets/images/bengt_sweden.jpg",
    imageAlt:
      "|Bengt, a black guinea pig, nibbles a thick slice of cucumber on the grass.",
  },
  {
    id: 11,
    name: "Nugget",
    ageInMonths: 3,
    coatType: "rex",
    image: "assets/images/nugget.jpg",
    imageAlt:
      "Baby Nugget is held in two hands, with a white stripe running down the forehead to a pink nose.|",
  },

  {
    id: 12,
    name: "Bamse",
    ageInMonths: 3,
    coatType: "rex",
    image: "assets/images/bamsebror.jpg",
    imageAlt:
      "Bamse stands beside a wooden wall in his enclosure, showing his ruffled reddish-brown fur.",
  },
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
