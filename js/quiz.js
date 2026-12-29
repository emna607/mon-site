
var bonnesReponses = [
    "En systèmes embarqués",
    "À l'IIT",
    "Baccalauréat technique",
    "La surveillance thermique industrielle",
    "ESP32",
    "Angular",
    "WordPress",
    "Une carte NFC",
    "Responsable média",
    "Arabe, français et anglais"
];


var formulaire = document.getElementById("formQuiz");
var erreurQuiz = document.getElementById("erreurQuiz");
var resultat = document.getElementById("resultat");
var prenom = ""; 

// ---------- Bloc 3 : lire la réponse cochée ----------
// Renvoie la valeur cochée pour une question, ou "" si rien n'est coché
function lireReponse(numero) {
    var boutons = document.getElementsByName("q" + numero); // q1, q2, q3...
    for (var i = 0; i < boutons.length; i++) {
        if (boutons[i].checked == true) {
            return boutons[i].value;
        }
    }
    return "";
}


// ---------- Bloc 4 : corriger le quiz ----------
function validerQuiz() {
    var manquantes = ""; // numéros des questions sans réponse
    var note = 0;
    var liste = ""; // code HTML de la correction
    var i;

    // Étape 1 : vérifier que tout est répondu
    for (i = 0; i < bonnesReponses.length; i++) {
        if (lireReponse(i + 1) == "") {
            manquantes = manquantes + " " + (i + 1);
        }
    }
    if (manquantes != "") {
        erreurQuiz.textContent = "Il manque la réponse à ces questions :" + manquantes;
        alert("Le quiz n'est pas terminé. Questions sans réponse :" + manquantes);
        return; // on arrête : pas de note
    }
    erreurQuiz.textContent = "";

    // Demander le prénom, une seule fois
    if (prenom == "") {
        prenom = prompt("Quel est votre prénom ?");
        if (prenom == null || prenom.trim() == "") { // null = clic sur Annuler
            prenom = "Visiteur";
        }
    }

    // Étape 2 : comparer chaque réponse avec la bonne réponse
    for (i = 0; i < bonnesReponses.length; i++) {
        var reponse = lireReponse(i + 1);
        if (reponse == bonnesReponses[i]) {
            note = note + 1;
            liste = liste + "<li class='juste'>Juste : " + bonnesReponses[i] + "</li>";
        } else {
            liste = liste + "<li class='faux'>Faux, la bonne réponse est : " + bonnesReponses[i]
                + "<br>Votre réponse : " + reponse + "</li>";
        }
    }

    // Étape 3 : afficher la note et la correction
    document.getElementById("note").textContent = prenom + ", votre note : " + note + " / " + bonnesReponses.length;
    document.getElementById("correction").innerHTML = liste;
    resultat.className = ""; // enlève la classe "cache" : le résultat apparaît
    resultat.scrollIntoView(); // fait défiler la page jusqu'au résultat
}


// ---------- Bloc 5 : recommencer ----------
function recommencerQuiz() {
    // confirm() renvoie true (OK) ou false (Annuler)
    if (confirm("Voulez-vous vraiment recommencer le quiz ?") == false) {
        return; // on garde le résultat affiché
    }
    formulaire.reset(); // décoche toutes les réponses
    resultat.className = "cache"; // cache le résultat
    formulaire.scrollIntoView(); // remonte à la première question
}


document.getElementById("valider").addEventListener("click", validerQuiz);
document.getElementById("recommencer").addEventListener("click", recommencerQuiz);
