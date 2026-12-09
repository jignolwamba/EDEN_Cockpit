// Exercice 1 — Mettre le contact.

const contactt = document.getElementById("contact");

contactt.addEventListener("click", () => {
  let x = document.getElementById("contactlibelle");

  contactt.classList.toggle("allume");

  if (x.innerHTML === "allume.") {
    x.innerHTML = "Mettre le contact";
  } else {
    x.innerHTML = "allume.";
  }
});

// Exercice 2 — Afficher « Contact établi ».

// Exercice 3 — Installer un écouteur sur chaque commande.

const commandes = document.querySelectorAll(".commande");
console.log(commandes);

commandes.forEach((commandes) => {
  commandes.addEventListener("click", (event) => {
    let x = event.currentTarget;
    x.classList.toggle("allume");
  });
});

// Exercice 4 — Allumer uniquement la navigation.
const btnNavigation = document.querySelector("#navigation");

btnNavigation.addEventListener("click", () => {
  const commandes = document.querySelectorAll(".navigation .commande");

  commandes.forEach((bouton) => {
    bouton.classList.toggle("allume");
  });
});

// Exercice 5 — Allumer uniquement la propulsion.
propulsion;
const btnpropulsion = document.querySelector("#propulsion");

btnpropulsion.addEventListener("click", () => {
  const commandes = document.querySelectorAll(".propulsion .commande");

  commandes.forEach((bouton) => {
    bouton.classList.toggle("allume");
  });
});

// Exercice 6 — Déclencher le décollage.
const btndecollage = document.getElementById("decollage");
const scene = document.getElementById("scene");

btndecollage.addEventListener("click", () => {
  scene.classList.add("en-vol");
});

// Exercice 7 — Réinitialiser le cockpit.
const boutonReinitialiser = document.querySelector("#reinitialiser");

boutonReinitialiser.addEventListener("click", () => {
  const elementsAllumes = document.querySelectorAll(".allume");

  elementsAllumes.forEach((element) => {
    element.classList.remove("allume");
    scene.classList.remove("en-vol");
  });
});

// Exercice 8 — Activer uniquement Radio et Radar.

const btnliaison = document.querySelector("#liaison");
const classlisason = document.querySelectorAll(".liaison-sol");
console.log(classlisason);

btnliaison.addEventListener("click", () => {
  classlisason.forEach((bouton) => {
    bouton.classList.toggle("allume");
  });
});
