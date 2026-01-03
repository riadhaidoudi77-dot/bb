function verif1() {
    numPermis = document.getElementById("numPermis").value;
    nom = document.getElementById("nom").value;
    prenom = document.getElementById("prenom").value;
    genreM = document.getElementById("genreM").checked;
    genreF = document.getElementById("genreF").checked;

    // Contrôle N° Permis: xx/xxxxx
    if (numPermis.length !== 8 || numPermis[2] != "/") {
        alert("Le numéro de permis doit avoir 8 caractères au format xx/xxxxx.");
        return false;
    }
     part1 = numPermis.substring(0, 2);
     part2 = numPermis.substring(3, 8);
    if (parseInt(part1) != part1 || parseInt(part2) != part2) {
        alert("Le numéro de permis doit contenir des chiffres.");
        return false;
    }

    // Contrôle Nom: alphabétique, 3 à 20 caractères
    if (nom.length < 3 || nom.length > 20 || alpha(nom) == false) {
        alert("Le nom doit être une chaîne alphabétique de 3 à 20 caractères.");
        return false;
    }

    // Contrôle Prénom: alphabétique, 3 à 20 caractères
    if (prenom.length < 3 || prenom.length > 20 || alpha(prenom) == false) {
        alert("Le prénom doit être une chaîne alphabétique de 3 à 20 caractères.");
        return false;
    }

    // Contrôle Genre: sélection obligatoire
    if (!genreM && !genreF) {
        alert("Veuillez sélectionner un genre.");
        return false;
    }

    return true; // Le formulaire sera soumis
}
function alpha(ch){
    ch = ch.toUpperCase();
     i = 0;
    while(ch[i] >= 'A' && ch[i] <= 'Z') 
        i++; 
    return i == ch.length; 
}
// Fonction pour changer l'image des notes
function charger() {
    document.getElementById("imgSecurite").src = document.getElementById('securite').value + '.png';
    document.getElementById("imgConduite").src = document.getElementById('conduite').value + '.png';
    document.getElementById("imgConfort").src = document.getElementById('confort').value + '.png';
}
// Fonction de validation du formulaire d'évaluation
function verif2() {
    // Réutilisation du contrôle du N° Permis (voir verif1)
     numPermis = document.getElementById('numPermis').value;
    if (numPermis.length !== 8 || numPermis[2] != '/' || parseInt(numPermis.substring(0, 2)) != numPermis.substring(0, 2)|| parseInt(numPermis.substring(3, 8))!=numPermis.substring(3, 8)) {
        alert("Format du numéro de permis incorrect.");
        return false;
    }
    // Contrôle Modèle testé
    let idModele = document.getElementById('idModele').selectedIndex;
    if (idModele === 0) {
        alert("Veuillez sélectionner un modèle.");
        return false;
    }
    // Contrôle notes (strictement positif)
   securite = parseInt(document.getElementById('securite').value);
  conduite = parseInt(document.getElementById('conduite').value);
  confort = parseInt(document.getElementById('confort').value);
    if (securite <= 0 || conduite <= 0 || confort <= 0) {
        alert("Les notes de sécurité, conduite et confort doivent être strictement positives.");
        return false;
    }
    // Contrôle case à cocher robot
    let robot = document.getElementById('robot').checked;
    if (!robot) {
        alert("Veuillez cocher la case 'Je ne suis pas un robot'.");
        return false;
    }
    return true;
} a///-