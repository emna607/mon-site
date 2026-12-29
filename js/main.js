var monEmail = "emnagar55@gmail.com";

function emailCorrect(email) {
    var arobase = email.indexOf("@");
    var point = email.lastIndexOf(".");
    if (arobase > 0 && point > arobase + 1 && point < email.length - 1) {
        return true;
    }
    return false;
}

function envoyerMessage() {
    var nom = document.getElementById("nom").value.trim();
    var email = document.getElementById("email").value.trim();
    var sujet = document.getElementById("sujet").value.trim();
    var message = document.getElementById("message").value.trim();

    if (nom == "") {
        alert("Veuillez écrire votre nom.");
        return;
    }
    if (emailCorrect(email) == false) {
        alert("Veuillez écrire un email correct, par exemple nom@domaine.com.");
        return;
    }
    if (sujet == "") {
        alert("Veuillez écrire un sujet.");
        return;
    }
    if (message == "") {
        alert("Veuillez écrire un message.");
        return;
    }

    var texte = message + "\n\n" + nom + "\n" + email;

    var retour = document.getElementById("retourContact");
    retour.className = "message-ok";
    retour.textContent = "Votre messagerie va s'ouvrir : il reste à cliquer sur Envoyer.";

    window.location.href = "mailto:" + monEmail
        + "?subject=" + encodeURIComponent(sujet)
        + "&body=" + encodeURIComponent(texte);
}

document.getElementById("envoyer").addEventListener("click", envoyerMessage);
