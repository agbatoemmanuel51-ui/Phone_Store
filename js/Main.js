
// =====================================
// PHONE STORE - JAVASCRIPT
// =====================================


// 1. VALIDATION DU FORMULAIRE DE CONTACT

const formulaire = document.getElementById("formContact");

if (formulaire) {

    formulaire.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!formulaire.checkValidity()) {
            formulaire.classList.add("was-validated");
            return;
        }

        const modalElement = document.getElementById("confirmationModal");

        if (modalElement) {
            const modal = new bootstrap.Modal(modalElement);
            modal.show();

            modalElement.addEventListener("hidden.bs.modal", function() {
                formulaire.reset();
                formulaire.classList.remove("was-validated");
            }, { once: true });
        }

    });

}


// 2. MODE SOMBRE ET MODE CLAIR

const boutonTheme = document.getElementById("basculeTheme");
const html = document.documentElement;

let themeEnregistre = localStorage.getItem("theme");

if (themeEnregistre === "dark" || themeEnregistre === "light") {
    html.setAttribute("data-bs-theme", themeEnregistre);
}

function actualiserBoutonTheme() {

    const themeActuel = html.getAttribute("data-bs-theme");

    if (boutonTheme) {

        if (themeActuel === "dark") {
            boutonTheme.textContent = "Mode clair";
        } else {
            boutonTheme.textContent = "Mode sombre";
        }

    }

}

actualiserBoutonTheme();

if (boutonTheme) {

    boutonTheme.addEventListener("click", function() {

        const themeActuel = html.getAttribute("data-bs-theme");

        let nouveauTheme;

        if (themeActuel === "light") {
            nouveauTheme = "dark";
        } else {
            nouveauTheme = "light";
        }

        html.setAttribute("data-bs-theme", nouveauTheme);

        localStorage.setItem("theme", nouveauTheme);

        actualiserBoutonTheme();

    });

}


// 3. RECHERCHE ET FILTRE DES PRODUITS

const rechercheProduit = document.getElementById("rechercheProduit");
const filtreCategorie = document.getElementById("filtreCategorie");

if (rechercheProduit && filtreCategorie) {

    // On sélectionne uniquement les boutons des produits
    const boutonsProduits = document.querySelectorAll(".ajouter-panier");

    function filtrerProduits() {

        const texteRecherche = rechercheProduit.value.toLowerCase().trim();
        const categorieChoisie = filtreCategorie.value;

        boutonsProduits.forEach(function(bouton) {

            const nomProduit = bouton.getAttribute("data-nom").toLowerCase();

            const carte = bouton.closest(".card");
            const colonne = carte.closest(".col-md-6") || carte.closest(".col") || carte;

            // Vérifier la recherche
            const correspondRecherche = nomProduit.includes(texteRecherche);

            // Vérifier la catégorie
            let correspondCategorie = false;

            if (categorieChoisie === "tous") {

                correspondCategorie = true;

            } else if (categorieChoisie === "accessoires") {

                correspondCategorie = nomProduit.includes("écouteurs");

            } else if (categorieChoisie === "xiaomi") {

                correspondCategorie = nomProduit.includes("xiaomi");

            } else if (categorieChoisie === "redmi") {

                correspondCategorie = nomProduit.includes("redmi");

            } else if (categorieChoisie === "pixel") {

                correspondCategorie = nomProduit.includes("google pixel");

            } else {

                correspondCategorie = nomProduit.includes(categorieChoisie);

            }

            // Afficher ou masquer le produit
            if (correspondRecherche && correspondCategorie) {

                colonne.style.display = "";

            } else {

                colonne.style.display = "none";

            }

        });

    }

    rechercheProduit.addEventListener("input", filtrerProduits);

    filtreCategorie.addEventListener("change", filtrerProduits);

}


// 4. GESTION DU PANIER

let panier = JSON.parse(localStorage.getItem("panier")) || [];

const boutonsPanier = document.querySelectorAll(".ajouter-panier");

boutonsPanier.forEach(function(bouton) {

    bouton.addEventListener("click", function() {

        const nom = bouton.getAttribute("data-nom");
        const prix = Number(bouton.getAttribute("data-prix"));

        const produit = {
            nom: nom,
            prix: prix
        };

        panier.push(produit);

        localStorage.setItem("panier", JSON.stringify(panier));

        afficherPanier();

    });

});


function afficherPanier() {

    const listePanier = document.getElementById("listePanier");
    const nombrePanier = document.getElementById("nombrePanier");
    const totalPanier = document.getElementById("totalPanier");

    if (!listePanier || !nombrePanier || !totalPanier) {
        return;
    }

    listePanier.textContent = "";

    let total = 0;

    nombrePanier.textContent = panier.length;

    if (panier.length === 0) {

        const message = document.createElement("li");

        message.className = "list-group-item text-center";
        message.textContent = "Votre panier est vide.";

        listePanier.appendChild(message);

    }

    panier.forEach(function(produit, index) {

        total = total + produit.prix;

        const ligne = document.createElement("li");

        ligne.className = "list-group-item d-flex justify-content-between align-items-center";

        const texte = document.createElement("span");

        texte.textContent = produit.nom + " - " +
            produit.prix.toLocaleString("fr-FR") + " FCFA";

        const boutonSupprimer = document.createElement("button");

        boutonSupprimer.className = "btn btn-danger btn-sm";
        boutonSupprimer.textContent = "Supprimer";

        boutonSupprimer.addEventListener("click", function() {

            panier.splice(index, 1);

            localStorage.setItem("panier", JSON.stringify(panier));

            afficherPanier();

        });

        ligne.appendChild(texte);
        ligne.appendChild(boutonSupprimer);

        listePanier.appendChild(ligne);

    });

    totalPanier.textContent = total.toLocaleString("fr-FR");

}


// 5. VIDER LE PANIER

const boutonVider = document.getElementById("viderPanier");

if (boutonVider) {

    boutonVider.addEventListener("click", function() {

        panier = [];

        localStorage.setItem("panier", JSON.stringify(panier));

        afficherPanier();

    });

}


// 6. AFFICHER LE PANIER AU CHARGEMENT

afficherPanier();
