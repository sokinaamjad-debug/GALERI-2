/* script.js — pour GALERI
   - upDate(previewPic) : appelé au survol / focus
   - undo() : appelé au mouseleave / blur
   - addTabIndexToFigures() : appelé à l'onload pour ajouter tabindex et handlers focus/blur/keydown
*/

function upDate(previewPic) {
  console.log("upDate called for", previewPic);
  const imageDiv = document.getElementById("image");

  // Met à jour le texte visible (pour lecteurs d'écran aussi)
  imageDiv.textContent = previewPic.alt || "Aucune description d'image";

  // Met à jour l'image d'arrière-plan
  imageDiv.style.backgroundImage = `url('${previewPic.src}')`;
  imageDiv.style.backgroundSize = "cover";
  imageDiv.style.backgroundPosition = "center";
}

function undo() {
  console.log("undo called");
  const imageDiv = document.getElementById("image");

  imageDiv.style.backgroundImage = "url('')";
  imageDiv.textContent = "Hover over an image below to display here.";
}

/* Ajoute tabindex et handlers focus/blur/keydown aux éléments .gallery-item */
function addTabIndexToFigures() {
  console.log("addTabIndexToFigures: starting");
  const figures = document.querySelectorAll(".gallery-item");

  for (let i = 0; i < figures.length; i++) {
    const fig = figures[i];

    // Rendre focusable l'élément figure
    fig.setAttribute("tabindex", "0");

    // Trouver l'élément image à l'intérieur pour utiliser son src/alt
    const img = fig.querySelector("img");
    if (!img) {
      console.warn("gallery-item without img found", fig);
      continue;
    }

    // handlers de souris (déjà utiles)
    fig.addEventListener("mouseover", () => upDate(img));
    fig.addEventListener("mouseleave", () => undo());

    // handlers clavier : focus / blur
    fig.addEventListener("focus", () => upDate(img));
    fig.addEventListener("blur", () => undo());

    // keydown pour activer l'image par Enter ou Space (utile pour utilisateurs clavier)
    fig.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        // preventDefault pour éviter le scroll lors de Space
        e.preventDefault();
        upDate(img);
      }
      // Optionnel : échappe pour annuler
      if (e.key === "Escape") {
        undo();
      }
    });
  }

  console.log("addTabIndexToFigures: done, total items =", figures.length);
}

// Appel de la fonction au chargement de la page
window.addEventListener("load", () => {
  console.log("window loaded — initialisation GALERI");
  addTabIndexToFigures();
});
