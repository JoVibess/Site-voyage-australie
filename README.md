# Site voyage Australie

Site vitrine **Next.js + Payload CMS + PostgreSQL** pour le voyage d’études BTS FED en Australie, du 9 au 23 octobre 2027. Les pages et les menus se modifient depuis Payload. Le seed initial reste une démonstration en lorem ipsum.

## Démarrer

Node.js **24.22.3** (voir `.nvmrc`), npm et PostgreSQL 17. Docker Desktop n’est nécessaire que si vous utilisez la base locale fournie.

```bash
cd /Users/jdx/Documents/MFR/Site-voyage-australie
nvm install
nvm use
npm ci
npm run setup
npm run db:start
npm run db:migrate
npm run seed
npm run dev
```

- Site : http://localhost:3000
- Administration : http://localhost:3000/admin — créer son premier compte administrateur.
- `npm run setup` crée `.env` avec un secret aléatoire, sans écraser un fichier existant.
- Sans Docker : créer une base PostgreSQL, adapter `DATABASE_URL` dans `.env`, puis ignorer `db:start`.
- Le seed est facultatif et n’écrase pas une page `accueil` existante. Il crée cinq exemples de blocs et trois images abstraites. Le bloc vidéo est disponible dans Payload ; fournir votre propre lien YouTube.
- `npm run db:stop` arrête PostgreSQL sans supprimer ses données.

## Contenu et comptes

Huit blocs réordonnables : texte WYSIWYG, image/texte, vidéo YouTube, image seule, carrousel, grille d’images, parcours animé et équipe avec portraits. Pages publiées/brouillons, 30 versions par page, médiathèque et paramètres de navigation. Les rédacteurs peuvent gérer et publier le contenu ; les administrateurs gèrent également les comptes et les réglages.

Lire le [guide de construction des pages](docs/EDITORIAL.md).

### Contenu du voyage d’études

Les pages **Accueil**, **Le voyage**, **L’équipe** (`/notre-equipe`, adresse existante conservée) et **Nous contacter** sont alimentées par le contenu de `scripts/content/study-trip.ts`. Le parcours complet de onze étapes est sur **Le voyage** ; l’accueil en présente les trois premières. Les visites sont des pistes en préparation, sans réservation, tarif ou horaire confirmé.

La page Équipe présente les sept étudiants et les deux enseignants dans deux sections. Les portraits restent des encarts gris clair et les descriptions individuelles sont en lorem ipsum, à compléter dans Payload. L’adresse `voyage.australie@example.org` est fictive et n’est pas un contact opérationnel.

`node --import tsx --env-file=.env scripts/populate-team.ts` affiche un aperçu de la refonte de l’équipe ; `--apply` remplace uniquement cette page après une sauvegarde JSON temporaire. Les données initiales sont dans `scripts/content/team.ts`. Ne pas relancer après avoir saisi les vrais membres sans vouloir remplacer ces modifications.

Pour prévisualiser l’import sur une base configurée dans `.env` :

```bash
node --import tsx --env-file=.env scripts/populate-study-trip.ts
```

Ajouter `--apply` **remplace et publie** le contenu des quatre pages ainsi que les menus et les textes du footer. L’import conserve l’image actuelle de l’accueil, les pages étrangères à ce projet et les réglages non concernés. Il sauvegarde les documents précédents dans un fichier JSON privé du dossier temporaire (chemin affiché), puis applique les modifications dans une transaction. Les versions Payload des pages sont également conservées. Ne pas relancer cet import après des modifications éditoriales sans vérifier le remplacement souhaité. Pour une sauvegarde durable, copier le JSON hors du dossier temporaire ; les fichiers médias et la base nécessitent leurs propres sauvegardes.

## Structure

```text
src/app/(frontend)/       Pages publiques et styles
src/app/(payload)/        Administration et API Payload
src/blocks/              Schémas des blocs éditoriaux
src/collections/         Pages, médias, utilisateurs
src/components/          Rendu public des blocs
src/globals/             Navigation et réglages
src/migrations/          Migrations PostgreSQL versionnées
src/payload-types.ts     Types générés à committer
media/                   Fichiers téléversés, ignorés par Git
```

## Développer et versionner proprement

Utiliser `main` comme branche stable et une branche courte par fonctionnalité. Commits ciblés, par exemple `feat(cms): add quote block`, `fix(media): preserve alt text`, `docs: update deployment guide`. `package-lock.json`, types générés, import map et migrations sont versionnés. Ne jamais committer `.env`, `node_modules`, `.next` ou `media`.

```bash
git switch -c codex/nom-de-la-fonctionnalite
# Modifier les schémas ou composants.
npm run generate:types
npm run generate:importmap
npm run db:migrate:create -- nom_de_la_modification
npm run typecheck
npm test
npm run build
git add src tests package.json package-lock.json
git commit -m "feat(cms): description de la modification"
git push -u origin codex/nom-de-la-fonctionnalite
```

En développement, Payload synchronise les schémas automatiquement. Créer malgré tout une migration pour chaque changement de schéma à livrer. Ne pas appliquer les migrations sur une base de développement déjà synchronisée sans vérifier l’avertissement Payload : les tester sur une base distincte, vide ou restaurée depuis staging. En production, la synchronisation automatique est désactivée.

La CI GitHub vérifie les types générés, TypeScript, les tests, les migrations sur une base PostgreSQL vierge, les permissions CMS et le build. `npm run test:cms` nécessite une base de test sans utilisateurs ; il crée et supprime ses propres comptes/pages. Activer ensuite la protection de `main` et exiger la CI dans les paramètres du dépôt distant.

## Relier à GitHub ou GitLab

Le dépôt est déjà relié à `https://github.com/JoVibess/Site-voyage-australie.git` sur `main`. Pour un autre dépôt neuf uniquement :

```bash
git remote add origin git@github.com:VOTRE_COMPTE/site-voyage-australie.git
git push -u origin main
```

Pour GitLab, utiliser `git@gitlab.com:VOTRE_GROUPE/site-voyage-australie.git`. Si `origin` existe déjà : `git remote set-url origin URL_DU_DEPOT`.

À chaque livraison validée, mettre à jour la version et le changelog. Exemple pour la première livraison :

```bash
git tag -a v0.1.0 -m "Première base Next.js et Payload"
git push origin v0.1.0
```

## Bloc Parcours

Le bloc **Parcours** permet de construire un itinéraire de 1 à 20 étapes. Son animation utilise [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) avec un tracé SVG mesuré selon les positions réelles des marqueurs. Les animations sont limitées à leur composant et nettoyées au démontage.

Pour la recette sur une base dédiée terminant par `_test`, `scripts/preview-parcours.ts` crée la page `/test-parcours-preview` (deux parcours, dont un à une étape). Après application des migrations, exécuter avec `NODE_ENV=production npx tsx --env-file-if-exists=.env scripts/preview-parcours.ts`, puis avec `--cleanup` après la vérification. Fournir l’URL de la base de test via `DATABASE_URL`. Ne pas utiliser la base de contenu courante.

## Déploiement

Le footer se configure dans **Réglages du site → Pied de page** : logo, textes, colonnes de menu, coordonnées, réseaux sociaux, liens légaux et copyright. Le test `npm run test:footer` vérifie l’enregistrement et le rendu sur une base dédiée dont le nom se termine par `_test`.

Le [guide Coolify](docs/COOLIFY.md) détaille le Dockerfile, PostgreSQL, les volumes, le transfert du contenu actuel et le webhook GitHub qui redéploie sur les pushes de `main`. `npm run export:production` prépare les données et médias pour le premier transfert, sans modifier la base locale. La CI teste aussi le démarrage Docker et la conservation des médias après remplacement du conteneur. Le code, la base et les médias ont des cycles de sauvegarde distincts.

Les overrides npm corrigent des dépendances transitives signalées par l’audit (Happy DOM, DOMPurify et esbuild). Les réévaluer lors des mises à jour de Payload.


## Langues du site

Le site propose `/fr` et `/en`. Les anciennes adresses sans préfixe redirigent vers la langue préférée du navigateur (`Accept-Language`), avec le français par défaut. Le bouton FR / EN du header garde la même page et mémorise le choix pendant un an ; ce choix prime sur la détection du navigateur. Les routes `/admin`, `/api` et les médias restent inchangés.

Dans Payload, utiliser le sélecteur **Français / English** pour éditer les titres, textes enrichis, menus, légendes, textes alternatifs et le footer. Les images, noms des membres, liens et structures des blocs sont partagés entre les langues. Une traduction absente utilise le français. Les nouveaux contenus ne sont pas traduits automatiquement : renseigner leur version English dans Payload.

La migration `20261130_221830_bilingual_content` conserve les données françaises et leur historique, puis initialise une fois les traductions anglaises du contenu existant. Les modifications anglaises faites ensuite dans Payload sont conservées lors des redéploiements.

Vérification en lecture seule après déploiement : `node scripts/check-localized-site.mjs https://voyage-australie.joeydecroix.com`.
