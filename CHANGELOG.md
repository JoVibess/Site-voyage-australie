# Changelog

## Non publié

- Production Coolify : validation des variables, migrations sérialisées et refus des bases synchronisées en développement, vérification des droits du volume média.
- Test Docker en CI : administration, publication, téléversement et conservation du contenu après remplacement du conteneur.
- Export privé des contenus et médias pour le premier transfert ; guide de déploiement et branchement du webhook GitHub sur `main`.

- Parcours : véhicule SVG fourni, teinté comme le tracé et synchronisé avec son extrémité au scroll dans les deux sens ; position fixe en mode mouvement réduit.

- Parcours : virages plus arrondis aux marqueurs et étapes rapprochées verticalement sur ordinateur et mobile.

- Parcours : traversées gauche/droite plus marquées sur ordinateur et espacement resserré. Titres H2 et marges entre blocs réduits sur l’ensemble du site.

- Parcours : le tracé s’arrête au dernier marqueur GPS, sans prolongement après la dernière étape.

- Bloc Parcours : itinéraire SVG sinueux, marqueurs GPS et contenus synchronisés au scroll avec GSAP / ScrollTrigger, disposition alternée sur ordinateur et une colonne sur mobile, prise en charge du mouvement réduit.

- Bannière d’introduction : choix de l’alignement du texte et du bouton, à gauche ou centré.

- Footer configurable dans Payload : logo, menus indépendants et réordonnables, coordonnées, réseaux sociaux, liens légaux, copyright et lien d’administration.

- Bloc Image et texte : positions « En haut » et « En bas » avec image sur toute la largeur du bloc, sur ordinateur et mobile.

## 0.1.0 — 2026-11-17

- Base Next.js / Payload / PostgreSQL en TypeScript.
- Six blocs : WYSIWYG, image et texte, vidéo YouTube, image, carrousel, grille.
- Administration française, rôles administrateur/rédacteur, brouillons et historique.
- Contenus et illustrations abstraites de démonstration en lorem ipsum.
- Dockerfile Coolify, migration initiale, vérifications CI et documentation.


## 2026-11-30 — Site bilingue français / anglais

- Sélecteur FR / EN dans le header, détection du navigateur avant affichage et mémorisation du choix manuel.
- Routes publiques localisées, liens internes et métadonnées canoniques/alternatives par langue.
- Champs éditoriaux localisés dans Payload et traduction initiale des quatre pages, des onze étapes, des menus et du footer.
- Migration conservant le contenu français, les médias et les versions ; vérifiée sur une copie de la base existante avec retour arrière.
