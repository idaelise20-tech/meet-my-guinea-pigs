const guineaPigs = [
  {
    id: 1,
    name: "Cutie",
    ageInMonths: 3,
    coatType: "rex",
    image: "assets/images/Cutie1.jpg",
    imageAlt:
      "	Cutie faces the camera on a red blanket, with a pink nose peeking through golden fur.",
    extraImages: [
      {
        src: "assets/images/Cutie2.jpg",
        alt: "Cutie facing the camera on a red blanket",
      },
      {
        src: "assets/images/Cutie3.jpg",
        alt: "Cutie sitting upright on the red blanket",
      },
      {
        src: "assets/images/cutie4.jpg",
        alt: "Cutie being held in a person's hands",
      },
    ],
  },
  {
    id: 2,
    name: "Pippi",
    ageInMonths: 6,
    coatType: "rex",
    image: "assets/images/Pippi.jpg",
    imageAlt: "	Pippi sits on a red blanket and looks towards the camera.",
    extraImages: [
      {
        src: "assets/images/Baby_Pippi.jpg",
        alt: "Pippi as a baby in the enclosure with other guinea pigs.",
      },
    ],
  },
  {
    id: 3,
    name: "Molly",
    ageInMonths: 6,
    coatType: "long-haired",
    image: "assets/images/Molly2.jpg",
    imageAlt:
      "Molly sits on a red blanket with long, pale fur falling over one eye.",
  },
  {
    id: 4,
    name: "Yummi",
    ageInMonths: 60,
    coatType: "long-haired",
    image: "assets/images/Yummi.jpg",
    imageAlt:
      "Yummi sits on a red blanket with a streak of white running through his long, dark fur.",
  },
  {
    id: 5,
    name: "Dolly",
    ageInMonths: 48,
    coatType: "american",
    image: "assets/images/Dolly.jpg",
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

// Filter by name and coat type, then sort the matches by age and display them.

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
    const card = document.createElement("article");
    card.className = "guinea-pig-card";
    if (guineaPig.image) {
      const image = document.createElement("img");
      image.src = guineaPig.image;
      image.alt = guineaPig.imageAlt;
      image.width = 200;
      card.append(image);
    }
    const heading = document.createElement("h2");
    heading.textContent = guineaPig.name;
    card.append(heading);
    const details = document.createElement("p");
    details.textContent = `${guineaPig.ageInMonths} months · ${guineaPig.coatType}`;
    card.append(details);
    const favouriteButton = document.createElement("button");
    favouriteButton.type = "button";
    favouriteButton.textContent = "Add to favourites";
    favouriteButton.dataset.id = guineaPig.id;

    // Read the saved IDs to check whether this guinea pig is already a favourite.
    const favouriteIds = JSON.parse(
      localStorage.getItem("favouriteIds") || "[]",
    );

    if (favouriteIds.includes(guineaPig.id)) {
      favouriteButton.textContent = "Added to favourites";
      favouriteButton.disabled = true;
    }

    favouriteButton.addEventListener("click", () => {
      const savedIds = JSON.parse(localStorage.getItem("favouriteIds") || "[]");
      if (savedIds.includes(guineaPig.id)) return;

      savedIds.push(guineaPig.id);
      localStorage.setItem("favouriteIds", JSON.stringify(savedIds));

      favouriteButton.textContent = "Added to favourites";
      favouriteButton.disabled = true;
    });
    card.append(favouriteButton);
    guineaPigList.append(card);
  });
}

if (guineaPigList) {
  searchInput.addEventListener("input", showSearchResults);
  coatFilter.addEventListener("change", showSearchResults);
  ageSort.addEventListener("change", showSearchResults);
  showSearchResults();
}
const favouritesList = document.querySelector("#favourites-list");

// Use the saved IDs to find and display the visitor's favourite guinea pigs.

function showFavourites() {
  const savedIds = JSON.parse(localStorage.getItem("favouriteIds") || "[]");
  const favourites = guineaPigs.filter((pig) => savedIds.includes(pig.id));

  favouritesList.replaceChildren();

  if (favourites.length === 0) {
    favouritesList.textContent = "You haven't added any favourites yet.";
    return;
  }

  favourites.forEach((pig) => {
    const card = document.createElement("article");
    card.className = "guinea-pig-card";

    const image = document.createElement("img");
    image.src = pig.image;
    image.alt = pig.imageAlt;
    image.width = 200;

    const heading = document.createElement("h2");
    heading.textContent = pig.name;

    const details = document.createElement("p");
    details.textContent = `${pig.ageInMonths} months · ${pig.coatType}`;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";

    removeButton.addEventListener("click", () => {
      const currentIds = JSON.parse(
        localStorage.getItem("favouriteIds") || "[]",
      );
      const remainingIds = currentIds.filter((id) => id !== pig.id);
      localStorage.setItem("favouriteIds", JSON.stringify(remainingIds));
      showFavourites();
    });

    card.append(image, heading, details, removeButton);
    if (pig.extraImages && pig.extraImages.length > 0) {
      const photos = [
        { src: pig.image, alt: pig.imageAlt },
        ...pig.extraImages,
      ];
      let photoIndex = 0;

      const controls = document.createElement("div");
      controls.className = "guinea-pig-card__photo-controls";

      const previous = document.createElement("button");
      previous.type = "button";
      previous.textContent = "Previous";
      previous.setAttribute("aria-label", `Previous photo of ${pig.name}`);

      const counter = document.createElement("span");
      counter.setAttribute("aria-live", "polite");

      const next = document.createElement("button");
      next.type = "button";
      next.textContent = "Next";
      next.setAttribute("aria-label", `Next photo of ${pig.name}`);

      function showPhoto() {
        image.src = photos[photoIndex].src;
        image.alt = photos[photoIndex].alt;
        counter.textContent = `${photoIndex + 1} of ${photos.length}`;
      }
      previous.addEventListener("click", () => {
        if (photoIndex === 0) {
          photoIndex = photos.length - 1;
        } else {
          photoIndex--;
        }
        showPhoto();
      });

      next.addEventListener("click", () => {
        if (photoIndex === photos.length - 1) {
          photoIndex = 0;
        } else {
          photoIndex++;
        }
        showPhoto();
      });

      controls.append(previous, counter, next);
      image.after(controls);
      showPhoto();
    }
    favouritesList.append(card);
  });
}

if (favouritesList) {
  showFavourites();
}
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const contactStatus = document.querySelector("#contact-status");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    contactStatus.textContent =
      "Thank you for trying the demo. No message was sent.";
  });
}
