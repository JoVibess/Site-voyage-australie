# Construire les pages dans Payload

1. Ouvrir `/admin`. Au premier lancement, créer son compte : il devient administrateur.
2. Dans **Pages**, créer une page. L’adresse `accueil` correspond à `/`. Les autres adresses, par exemple `lorem-ipsum`, correspondent à `/lorem-ipsum`.
3. Remplir la bannière : surtitre, grand titre, introduction, image et bouton facultatifs.
4. Dans **Blocs de construction**, choisir **Ajouter un bloc**. Donner un nom interne au bloc pour faciliter son repérage, puis compléter ses champs.
5. Réordonner les blocs par glisser-déposer. Replier les blocs pour naviguer dans une longue page.
6. Enregistrer un brouillon ou publier. Seule la version publiée est visible sur le site public. Les modifications non publiées d’une page existante ne remplacent pas sa version publique.
7. Utiliser l’historique Payload pour consulter ou restaurer une version (30 versions maximum par page).

| Bloc | Champs et comportement |
| --- | --- |
| Texte enrichi | Titre facultatif, éditeur WYSIWYG : paragraphes, titres, gras, italique, listes, liens. |
| Image et texte | Image, surtitre, titre, WYSIWYG et position gauche/droite/haut/bas. En haut ou en bas, l’image occupe toute la largeur du bloc et conserve ses proportions ; le texte est dessous ou dessus, y compris sur mobile. Les positions gauche/droite placent l’image avant le texte sur mobile. |
| Vidéo YouTube | Titre, lien HTTPS YouTube, couverture facultative, légende. YouTube se charge au clic sur Lire. |
| Image seule | Image et légende facultative. |
| Carrousel | Titre et liste d’images avec légendes. Navigation manuelle, sans défilement automatique. |
| Grille d’images | Titre, images avec légendes, 2/3/4 colonnes sur ordinateur et adaptation mobile. |

Les images passent par **Médiathèque** (JPEG, PNG, WebP, AVIF ; 15 Mo maximum). Renseigner le texte alternatif. Un média est public dès son téléversement, même s’il est utilisé dans un brouillon : ne pas y déposer de fichiers confidentiels.

Dans **Réglages du site**, l’administrateur définit le nom, la navigation, le pied de page et l’adresse e-mail. Les liens des menus se configurent explicitement : créer une page ne l’ajoute pas automatiquement au menu.

L’administrateur crée les comptes dans **Utilisateurs** et choisit leur rôle. Le rédacteur peut modifier, publier et supprimer les pages et médias, mais ne peut pas gérer les autres comptes, changer son rôle ou modifier les réglages globaux. Il n’y a pas d’inscription publique après le premier compte.

La base n’inclut pas de prévisualisation visuelle en direct des brouillons ni d’envoi d’e-mails : configurer un transport SMTP Payload avant d’utiliser la réinitialisation de mot de passe par e-mail. L’administrateur peut modifier les mots de passe dans l’interface.
