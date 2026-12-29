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
var resultat = document.getElementById("resultat");
var prenom = ""; 

function lireReponse(numero) {
    var boutons = document.getElementsByName("q" + numero);
    for (var i = 0; i < boutons.length; i++) {
        if (boutons[i].checked == true) {
            return boutons[i].value;
        }
    }
    return "";
}

function validerQuiz() {
    var manquantes = "";
    var note = 0;
    var liste = "";
    var i;

    for (i = 0; i < bonnesReponses.length; i++) {
        if (lireReponse(i + 1) == "") {
            manquantes = manquantes + " " + (i + 1);
        }
    }
    if (manquantes != "") {
        alert("Le quiz n'est pas terminé. Questions sans réponse :" + manquantes);
        return;
    }

    if (prenom == "") {
        prenom = prompt("Quel est votre prénom ?");
        if (prenom == null || prenom.trim() == "") {
            prenom = "Visiteur";
        }
    }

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

    document.getElementById("note").textContent = prenom + ", votre note : " + note + " / " + bonnesReponses.length;
    document.getElementById("correction").innerHTML = liste;
    resultat.className = "";
    resultat.scrollIntoView();
}

function recommencerQuiz() {
    if (confirm("Voulez-vous vraiment recommencer le quiz ?") == false) {
        return;
    }
    formulaire.reset();
    resultat.className = "cache";
    formulaire.scrollIntoView();
}

document.getElementById("valider").addEventListener("click", validerQuiz);
document.getElementById("recommencer").addEventListener("click", recommencerQuiz);
