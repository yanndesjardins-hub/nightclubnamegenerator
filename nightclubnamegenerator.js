const name1 = [
  "Le Nid",
  "La Tanière",
  "Le Donjon",
  "La Pyramide",
  "Le Château",
  "La Machine",
  "Le Tunnel",
  "Le Triangle",
  "Le Carré",
  "Le Cercle",
  "Le Dock",
  "Le Paradis",
  "L'Enfer",
  "Le Voyage",
  "Le Palace",
  "L'Antre",
  "La Fabrique",
  "Le Garage",
  "La Cave",
  "Le Caveau",
  "Le Manoir",
  "La Chambre",
  "L'Antichambre",
  "La Grange",
  "La Grotte",
  "Le Plaisir",
  "Le Soleil",
  "La Lune",
  "La Caravane",
  "L'Extase",
  "L'Usine",
  "La Friche",
  "La Pyramide",
  "Le Passage",
  "L'Issue",
  "Le Canal",
  "Le Guepard",
  "Le Leopard",
  "Le Félin",
  "Le Serpent",
  "Le Boa",
  "Le Scorpion",
  "La Louve",
  "Le Lapin",
  "La Taverne",
];

const name2M = [
  "Rouge",
  "Noir",
  "Bleu",
  "Violet",
  "Rose",
  "Blanc",
  "Nacré",
  79,
  69,
  66,
  49,
  88,
  "Dansant",
  "Secret",
  "Envoutant",
  "Vibrant",
  "Ambiancé",
  "Frémissant",
  "Enivrant",
];

const name2F = [
  "Rouge",
  "Noire",
  "Bleue",
  "Violette",
  "Rose",
  "Blanche",
  "Nacrée",
  79,
  69,
  66,
  49,
  88,
  "Dansante",
  "Secrete",
  "Envoutante",
  "Vibrante",
  "Ambiancée",
  "Frémissante",
  "Enivrante",
];

function generateName() {
  const prenom = document.getElementById("prenom").value;
  const nom = document.getElementById("nom").value;

  if (prenom === "" || nom === "") {
    document.getElementById("result").innerText =
      "Please provide first and last name";
      document.getElementById("result").style.backgroundColor =
        "rgba(0, 0, 0, 0.4)";
  } else {
    const generatename1 = name1[Math.floor(Math.random() * name1.length)];

    const exceptionsMasculin = ["L'Enfer"];

    if (
      generatename1.startsWith("La ") ||
      (generatename1.startsWith("L'") &&
        !exceptionsMasculin.includes(generatename1))
    ) {
      const generatename2 = name2F[Math.floor(Math.random() * name2F.length)];
      document.getElementById("result").innerText =
        generatename1 + " " + generatename2;
      document.getElementById("result").style.backgroundColor =
        "rgba(0, 0, 0, 0.4)";
    } else {
      const generatename2 = name2M[Math.floor(Math.random() * name2M.length)];
      document.getElementById("result").innerText =
        generatename1 + " " + generatename2;
      document.getElementById("result").style.backgroundColor =
        "rgba(0, 0, 0, 0.4)";
    }

    // On affiche le bouton "Copy" maintenant qu'un résultat est généré
    document.getElementById("copyButton").style.display = "block";
  }
}

// Fonction appelée au clic sur le bouton "Copy"
// Elle récupère le texte du résultat et le copie dans le presse-papiers
function copyResult() {
  const result = document.getElementById("result").innerText;
  navigator.clipboard.writeText(result);
}

document.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    generateName();
  }
});
