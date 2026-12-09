const cats = [
  { name: "Billy", age: 3, isAdopted: false,
    picture: "https://placecats.com/300/300" },
  { name: "Lucky", age: 1, isAdopted: false,
    picture: "https://placecats.com/300/301" },
  { name: "Symba", age: 4, isAdopted: false,
    picture: "https://placecats.com/300/302" },
  { name: "Léo", age: 2, isAdopted: false,
    picture: "https://placecats.com/300/303" },
  { name: "Milo", age: 1, isAdopted: false,
    picture: "https://placecats.com/300/304" },
  { name: "Charly", age: 6, isAdopted: false,
    picture: "https://placecats.com/300/305" },
];

// Écris ton code sous cette ligne

console.log(`${cats.length} chats à adopter`);

const cardsContainer = document.querySelector (".cards");
const adoptedCount = document.querySelector ("#adopted-count");

console.log(typeof cardsContainer);
console.log(typeof adoptedCount);

updateAdoptedCount ();

function createCard (cat) {
  const card = document.createElement ("figure");
  card.classList.add ("card");

  const cardImg = document.createElement ("img");
  cardImg.classList.add ("card-img");
  
  cardImg.src = cat.picture;
  cardImg.alt = cat.name;

  card.appendChild(cardImg);

  const cardBody = document.createElement ("figcaption");
  cardBody.classList.add ("card-body");
  card.appendChild (cardBody);

  const title = document.createElement ("h2");
  title.classList.add ("card-title");
  title.textContent = cat.name;
  cardBody.appendChild (title);

  const age = document.createElement ("p");
  cardBody.appendChild (age);
  age.classList.add ("card-age");
  age.textContent = cat.age <=1 ? `${cat.age} an` : `${cat.age} ans`;
  cardBody.appendChild (age);

  const cardButton = document.createElement ("button");
  cardButton.classList.add ("card-button");
  cardButton.textContent = "Adopter";
  cardBody.appendChild (cardButton);

  cardButton.addEventListener ("click", () => {
    cat.isAdopted = true; 
    cardButton.classList.add ("adopted");
    cardButton.textContent = "Adopté ✓";
    cardButton.disabled = true;

    updateAdoptedCount ();
  })

  return card;
}

cats.forEach(cat => {
  const card = createCard (cat);
  cardsContainer.appendChild (card);
  // cardsContainer.appendChild (createCard (cat));
});

// function updateAdoptedCount () {
//   const adoptedCats = cats.filter ((cat) => cat.isAdopted);
//   const adoptedCount = adoptedCats.length; 
//   adoptedCats.length <= 1 ? adoptedCats.textContent = `${adoptedCats.length} chat adopté` : adoptedCats.textContent = `${adoptedCats.length} chats adoptés`;
//   return adoptedCount;
// }

function updateAdoptedCount () {
  const adoptedCats = cats.filter((cat) => cat.isAdopted);

  adoptedCount.textContent = adoptedCats.length > 1 ? `${adoptedCats.length} chats adoptés` : `${adoptedCats.length} chat adopté`;

  console.log(adoptedCats)
  return adoptedCount;
}
 




