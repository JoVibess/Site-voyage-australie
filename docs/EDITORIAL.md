# Construire les pages dans Payload

1. Ouvrir `/admin`. Au premier lancement, créer son compte : il devient administrateur.
2. Dans **Pages**, créer une page. L’adresse `accueil` correspond à `/`. Les autres adresses, par exemple `lorem-ipsum`, correspondent à `/lorem-ipsum`.
3. Remplir la bannière : surtitre, grand titre, introduction, image et bouton facultatifs. Le champ **Position du texte** propose **À gauche** (par défaut) ou **Centré** ; ce choix s’applique à l’ensemble du texte et au bouton, sur ordinateur et mobile.
4. Dans **Blocs de construction**, choisir **Ajouter un bloc**. Donner un nom interne au bloc pour faciliter son repérage, puis compléter ses champs.
5. Réordonner les blocs par glisser-déposer. Replier les blocs pour naviguer dans une longue page.
6. Enregistrer un brouillon ou publier. Seule la version publiée est visible sur le site public. Les modifications non publiées d’une page existante ne remplacent pas sa version publique.
7. Utiliser l’historique Payload pour consulter ou restaurer une version (30 versions maximum par page).

| Bloc | Champs et comportement |
| --- | --- |
| Parcours | Titre requis, surtitre et introduction facultatifs, puis 1 à 20 étapes réordonnables. Chaque étape contient un titre court et une description WYSIWYG, avec une image et une information complémentaire facultatives. |
| Équipe — portraits | De 1 à 30 membres réordonnables : nom, rôle, présentation WYSIWYG et portrait facultatif. Sans portrait, un encart gris clair s’affiche. Cadres papier discrets et disposition en quinconce automatique. |
| Texte enrichi | Titre facultatif, éditeur WYSIWYG : paragraphes, titres, gras, italique, listes, liens. |
| Image et texte | Image, surtitre, titre, WYSIWYG et position gauche/droite/haut/bas. En haut ou en bas, l’image occupe toute la largeur du bloc et conserve ses proportions ; le texte est dessous ou dessus, y compris sur mobile. Les positions gauche/droite placent l’image avant le texte sur mobile. |
| Vidéo YouTube | Titre, lien HTTPS YouTube, couverture facultative, légende. YouTube se charge au clic sur Lire. |
| Image seule | Image et légende facultative. |
| Carrousel | Titre et liste d’images avec légendes. Navigation manuelle, sans défilement automatique. |
| Grille d’images | Titre, images avec légendes, 2/3/4 colonnes sur ordinateur et adaptation mobile. |

Les images passent par **Médiathèque** (JPEG, PNG, WebP, AVIF ; 15 Mo maximum). Renseigner le texte alternatif. Un média est public dès son téléversement, même s’il est utilisé dans un brouillon : ne pas y déposer de fichiers confidentiels.

### Modifier la page Équipe

Dans **Pages → L’équipe**, l’introduction utilise **Présentation → Introduction épurée, sans image** : le grand titre, le surtitre et l’introduction restent éditables, sans la grande bannière photographique. La page Contact utilise également cette présentation sans image.

Ouvrir le bloc **Les étudiants** (sept membres) ou **Les enseignants accompagnateurs** (deux membres), puis un membre pour modifier son nom, remplacer sa description lorem ipsum, renseigner son rôle et ajouter sa photo depuis la médiathèque. Privilégier un portrait vertical 4:5 avec le visage centré. Les fonds gris sont de simples emplacements CSS : aucune image fictive n’a été ajoutée. Réordonner, ajouter ou supprimer des membres selon les besoins, puis publier.

Dans **Réglages du site**, l’administrateur définit le nom, la navigation, le pied de page et l’adresse e-mail. Les liens des menus se configurent explicitement : créer une page ne l’ajoute pas automatiquement au menu.

### Modifier la page Contact

Dans **Pages → Nous contacter**, le titre et la phrase d’introduction se modifient dans **Bannière d’introduction**, avec la présentation **Introduction épurée, sans image**. Le premier bloc **Coordonnées** contient l’e-mail, le téléphone et la mention provisoire ; le second bloc **Résumé du voyage** contient le court rappel du projet. Ces contenus utilisent l’éditeur de texte enrichi.

L’e-mail `voyage.australie@example.org` et le numéro `00 00 00 00 00` sont fictifs. Remplacer aussi la destination du lien e-mail lors de sa modification. Le téléphone est volontairement affiché sans lien d’appel tant qu’il s’agit d’un emplacement fictif ; un lien `tel:` pourra être ajouté dans l’éditeur avec le vrai numéro. Les coordonnées du footer se modifient séparément dans les réglages du site.

### Personnaliser le pied de page


Ouvrir **Réglages du site → Pied de page** :

- Choisir un **logo** dans la médiathèque (PNG transparent, WebP, JPEG ou AVIF). Son lien renvoie à l’accueil ; sans image, le nom du site s’affiche.
- Modifier le **grand titre / signature** et le **texte de présentation**. Les contenus existants sont conservés.
- Ajouter jusqu’à **quatre colonnes de menu**, chacune avec son titre et ses liens. Les colonnes et les liens se réordonnent par glisser-déposer, indépendamment du menu de l’en-tête.
- Renseigner, si nécessaire, le **titre des coordonnées**, l’**e-mail**, le **téléphone** et l’**adresse**.
- Ajouter des **réseaux sociaux / liens complémentaires**, ainsi que les **liens légaux** du bas de page. Pour chaque lien : libellé, destination et ouverture facultative dans un nouvel onglet.
- Personnaliser le **copyright** avec les variables `{year}` et `{site}`, et afficher ou masquer le lien **Administration**.

Enregistrer les réglages pour appliquer le footer à toutes les pages. Les rubriques facultatives laissées vides ne s’affichent pas. Ces réglages sont réservés aux administrateurs.

L’administrateur crée les comptes dans **Utilisateurs** et choisit leur rôle. Le rédacteur peut modifier, publier et supprimer les pages et médias, mais ne peut pas gérer les autres comptes, changer son rôle ou modifier les réglages globaux. Il n’y a pas d’inscription publique après le premier compte.

La base n’inclut pas de prévisualisation visuelle en direct des brouillons ni d’envoi d’e-mails : configurer un transport SMTP Payload avant d’utiliser la réinitialisation de mot de passe par e-mail. L’administrateur peut modifier les mots de passe dans l’interface.

### Construire un parcours

Dans une page, choisir **Ajouter un bloc → Parcours**, puis ajouter les étapes dans l’ordre de visite. Chaque description utilise le même éditeur enrichi que les blocs de texte. Les étapes alternent à gauche et à droite sur ordinateur ; sur mobile, le tracé reste à gauche et les contenus à droite.

Le trait se dessine en fonction du défilement et les marqueurs s’activent à son passage. Remonter la page inverse la progression. Les dimensions sont recalculées après un redimensionnement ou un changement de taille du contenu. Avec la préférence système de réduction des animations, tout le parcours reste visible sans animation de scroll. Les contenus restent aussi lisibles si JavaScript est désactivé.
