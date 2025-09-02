let jugadors = [];
let puntuacionsTotals = {};
let puntuacionsPerJoc = {};
let grupA = [];
let grupB = [];

const jocs = [
  'paraula', 'error', 'mai', 'probabilitat', 'dni', 'rellotge', 'mimica', 'numero', 'fan'
];


function mostrarPantalla(id) {
  document.querySelectorAll(".pantalla").forEach(p => p.classList.remove("visible"));
  const pantalla = document.getElementById(id);
  if (pantalla) pantalla.classList.add("visible");

  // Generar inputs per puntuació si és un joc
  jocs.forEach(joc => {
    if (id === `pantalla-${joc}`) {
      generarInputsPuntuacio(joc);
    }
  });

  if (id === "pantalla-puntuacio") {
    mostrarRanquingFinal();
  }
}

function afegirJugador() {
  const input = document.getElementById('nou-jugador');
  const nom = input.value.trim();
  if (nom && !jugadors.includes(nom)) {
    jugadors.push(nom);
    puntuacionsTotals[nom] = 0; 
    const li = document.createElement('li');
    li.textContent = nom;
    document.getElementById('llista-jugadors').appendChild(li);
    input.value = '';
  }
}

function generarGrups() {
  if (jugadors.length < 5) {
    alert("Han d'haver-hi almenys 5 jugadors per formar grups!");
    return;
  }

  // Barregem jugadors
  const barrejats = [...jugadors].sort(() => 0.5 - Math.random());

  // Assignem als globals (sense const/let)
  grupA = barrejats.slice(0, Math.ceil(barrejats.length / 2));
  grupB = barrejats.slice(Math.ceil(barrejats.length / 2));

  // Mostrem grups a pantalla
  const div = document.getElementById('grups-generats');
  div.innerHTML = `
    <h3>GRUP A</h3><p>${grupA.join(', ')}</p>
    <h3>GRUP B</h3><p>${grupB.join(', ')}</p>
  `;

  // 🔍 Afegim comprovació
  console.log("Grup A:", grupA);
  console.log("Grup B:", grupB);

}


// Iniciar jocs
function iniciarJocs() {
  mostrarPantalla("pantalla-paraula");
}

// Generar inputs per punts
function generarInputsPuntuacio(joc) {
  const cont = document.getElementById(`puntuacio-${joc}`);
  if (!cont) return;
  cont.innerHTML = "<h3>Punts d'aquest joc:</h3>";
  jugadors.forEach(j => {
    const div = document.createElement("div");
    div.innerHTML = `
      <label><strong>${j}</strong>: </label>
      <input type="number" id="punt-${joc}-${j}" value="0" min="0" style="margin-left:10px; padding:5px; width:60px;">
    `;
    cont.appendChild(div);
  });
}

// Guardar punts d’un joc
function guardarPunts(joc) {
  const puntsJoc = {};
  jugadors.forEach(j => {
    const input = document.getElementById(`punt-${joc}-${j}`);
    const punts = parseInt(input?.value) || 0;
    puntsJoc[j] = punts;
    puntuacionsTotals[j] += punts;
  });
  puntuacionsPerJoc[joc] = puntsJoc;
  alert(`Punts de '${joc.toUpperCase()}' guardats ✅`);
}

// Mostrar rànquing final
function mostrarRanquingFinal() {
  const cont = document.getElementById("resultat-ranquing");
  
  // Crear array amb puntuacions totals
  const puntuacions = jugadors.map(j => ({
    nom: j,
    punts: puntuacionsTotals[j] || 0
  }));
  
  // Ordenar jugadors de més a menys punts
  puntuacions.sort((a, b) => b.punts - a.punts);

  // Mostrar rànquing individual
  let html = "<h3>Resultat final (jugadors):</h3><ol>" +
    puntuacions.map(p => `<li>${p.nom} - ${p.punts} punts</li>`).join("") +
    "</ol>";

  // 🔥 Sumar punts per grup
  const totalA = grupA.reduce((acc, nom) => acc + (puntuacionsTotals[nom] || 0), 0);
  const totalB = grupB.reduce((acc, nom) => acc + (puntuacionsTotals[nom] || 0), 0);

  let guanyadorGrup = "";
  if (totalA > totalB) guanyadorGrup = "🏆 Grup A guanya 🎉";
  else if (totalB > totalA) guanyadorGrup = "🏆 Grup B guanya 🎉";
  else guanyadorGrup = "🤝 Empat!";

  // Afegir resultats per grups
  html += `
    <h3>Resultat per grups:</h3>
    <p><strong>Grup A</strong>: ${totalA} punts</p>
    <p><strong>Grup B</strong>: ${totalB} punts</p>
    <p><strong>${guanyadorGrup}</strong></p>
  `;

  cont.innerHTML = html;
}
