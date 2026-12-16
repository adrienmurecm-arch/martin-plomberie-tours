# Landing page Martin Plomberie (Tours)

Une seule page, en français, pensée pour un objectif : que le visiteur demande à être rappelé ou appelle directement. Rien n'est construit tant que ce plan n'est pas validé.

## Palette (3 couleurs sobres)

| Rôle | Couleur | Code | Usage |
|---|---|---|---|
| Principale | Bleu nuit | #1F3A5F | Titres, en-tête, pied de page, fonds de sections fortes |
| Fond | Blanc cassé chaud | #F7F5F0 | Fond de page, cartes, respiration |
| Accent | Cuivre | #B8693D | Boutons d'action, prix, petits détails (rappel des tuyaux en cuivre) |

Le cuivre est réservé aux actions (appeler, être rappelé) pour qu'elles ressortent toujours. Le texte courant est en bleu nuit sur fond clair pour un contraste confortable.

## Typographie

- Titres : Manrope, en gras, large et net, donne un ton sérieux et moderne.
- Texte courant : Inter, taille 17-18 px, interligne généreux, très lisible sur mobile.
- Numéro de téléphone et prix : Manrope en gras, plus grands que le texte autour.

## Plan de la page, section par section

### 1. En-tête
- Objectif : identifier l'entreprise en une seconde et rendre l'appel possible à tout moment.
- Contenu : nom "Martin Plomberie" avec un petit symbole, liens vers Services, Réalisations, Zone, Contact, numéro de téléphone cliquable, bouton cuivre "Être rappelé". L'en-tête reste visible quand on fait défiler. Sur mobile : nom, bouton d'appel et menu repliable.

### 2. Accroche (haut de page)
- Objectif : dire qui, quoi, où, et pousser à l'action immédiatement.
- Contenu :
  - Titre : "Votre plombier à Tours et jusqu'à 15 km alentour"
  - Sous-titre : dépannage, installation et rénovation, devis gratuit, intervention rapide.
  - Deux boutons : "Être rappelé gratuitement" (cuivre) et "Appeler le 02 47 00 00 00" (contour).
  - Trois repères de confiance sous les boutons : devis gratuit, tarifs annoncés à l'avance, artisan local.
  - Mise en page en deux colonnes : texte à gauche, photo d'un plombier au travail à droite (photo générée, pas de bandeau photo pleine largeur).

### 3. Services et tarifs
- Objectif : montrer ce que fait l'entreprise et lever le doute sur le prix.
- Contenu : six cartes, chacune avec une icône, deux lignes de description et un prix "à partir de" :
  - Dépannage et fuites
  - Débouchage de canalisations
  - Chauffe-eau et ballon d'eau chaude
  - Robinetterie et WC
  - Rénovation de salle de bain
  - Chauffage et radiateurs
- Sous les cartes : un encadré "Nos tarifs en clair" avec le prix du déplacement, le taux horaire et la mention "devis gratuit avant toute intervention".

### 4. Preuves (réalisations et avis)
- Objectif : rassurer par des travaux concrets et des clients satisfaits.
- Contenu :
  - Bandeau de chiffres : années d'expérience, nombre d'interventions, note moyenne.
  - Galerie de 4 à 6 réalisations (salle de bain rénovée, chauffe-eau posé, etc.) avec le type de travaux et la commune.
  - Trois avis clients avec prénom, commune et note en étoiles.
  - Ligne de garanties : assurance décennale, artisan qualifié, devis gratuit.

### 5. Zone d'intervention
- Objectif : confirmer au visiteur qu'il est bien dans le secteur couvert.
- Contenu : phrase claire "Tours et 15 km autour", schéma simple d'un cercle de 15 km centré sur Tours, liste des communes desservies (Saint-Cyr-sur-Loire, Joué-lès-Tours, Saint-Pierre-des-Corps, Saint-Avertin, Chambray-lès-Tours, La Riche, Fondettes, Ballan-Miré, Montlouis-sur-Loire, Vouvray, etc.), et une ligne "Vous êtes un peu plus loin ? Appelez-nous".

### 6. Formulaire de rappel
- Objectif : obtenir une demande de contact en moins de 30 secondes.
- Contenu :
  - Titre : "On vous rappelle rapidement"
  - Champs : nom, téléphone (obligatoire), commune, type de besoin (liste), créneau souhaité (matin, après-midi, soir), message facultatif.
  - Bouton cuivre "Demander à être rappelé", message de confirmation après envoi, mention sur l'usage des données.
  - À côté du formulaire : téléphone, e-mail, horaires.

### 7. Pied de page
- Objectif : donner les informations pratiques et légales.
- Contenu : nom et courte présentation, adresse à Tours, téléphone, e-mail, horaires, rappel de la zone, liens rapides vers les sections, mentions légales et numéro SIRET, année.

## Contenus inventés (entreprise fictive)

Numéro de téléphone, e-mail, adresse, SIRET, prix, chiffres, avis clients et photos seront fictifs. Ils pourront être remplacés par de vraies informations à tout moment.

## Détails techniques

- Page unique sur la route d'accueil, sections en composants séparés, ancres pour la navigation.
- Couleurs et polices déclarées comme jetons dans `src/styles.css` (oklch), polices chargées via `<link>` dans `__root.tsx`.
- Titre, description et balises de partage propres à la page, en français, `lang="fr"`.
- Formulaire : activation de Lovable Cloud, table des demandes de rappel (insertion publique uniquement, lecture réservée), validation des champs côté client et serveur.
- Photos générées pour l'accroche et la galerie, avec dimensions réservées pour éviter les sauts de page.
- Vérification dans le navigateur en format ordinateur et mobile, envoi d'une demande test.

## Idées optionnelles

- Recevoir un e-mail à chaque nouvelle demande de rappel.
- Bouton d'appel fixe en bas de l'écran sur mobile.
- Mention "Urgence" avec délai d'intervention.
