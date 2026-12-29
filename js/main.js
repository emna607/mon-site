
var monEmail = "emnagar55@gmail.com";

function afficherErreur(idChamp, texte) {
    var retour = document.getElementById("retourContact");
    retour.className = "message-erreur";
    retour.textContent = texte;
    document.getElementById(idChamp).focus();
}

function emailCorrect(email) {
    var arobase = email.indexOf("@"); // position du @, ou -1 s'il est absent
    var point = email.lastIndexOf("."); // position du dernier point
    if (arobase > 0 && point > arobase + 1 && point < email.length - 1) {
        return true;
    }
    return false;
}

function envoyerMessage() {
    // trim() enlève les espaces au début et à la fin
    var nom = document.getElementById("nom").value.trim();
    var email = document.getElementById("email").value.trim();
    var sujet = document.getElementById("sujet").value.trim();
    var message = document.getElementById("message").value.trim();

    // Vérification des champs, dans l'ordre
    if (nom == "") {
        afficherErreur("nom", "Veuillez écrire votre nom.");
        return; // on arrête la fonction ici
    }
    if (emailCorrect(email) == false) {
        afficherErreur("email", "Veuillez écrire un email correct, par exemple nom@domaine.com.");
        return;
    }
    if (sujet == "") {
        afficherErreur("sujet", "Veuillez écrire un sujet.");
        return;
    }
    if (message == "") {
        afficherErreur("message", "Veuillez écrire un message.");
        return;
    }

    // Tout est rempli : on prépare le texte (\n = retour à la ligne)
    var texte = message + "\n\n" + nom + "\n" + email;

    var retour = document.getElementById("retourContact");
    retour.className = "message-ok";
    retour.textContent = "Votre messagerie va s'ouvrir : il reste à cliquer sur Envoyer.";

    // encodeURIComponent remplace les espaces et les accents, interdits dans un lien
    window.location.href = "mailto:" + monEmail
        + "?subject=" + encodeURIComponent(sujet)
        + "&body=" + encodeURIComponent(texte);
}

document.getElementById("envoyer").addEventListener("click", envoyerMessage);
