# Mise en production sur Coolify

Dépôt : https://github.com/JoVibess/Site-voyage-australie — branche de production : `main`.

Le site utilise une application **Next.js + Payload**, une base **PostgreSQL 17** et un volume de médias. Coolify construit le `Dockerfile` du dépôt. `compose.yaml` reste réservé au développement ; `compose.production-test.yaml` sert uniquement aux tests locaux/CI, avec des identifiants fictifs.

## 1. Envoyer la version préparée sur GitHub

Depuis le dossier du projet :

```bash
git status
git push origin main
```

Ne pas ajouter `.env`, `media/` ou `backups/` à Git. Le contenu saisi dans Payload et les fichiers téléversés ne sont pas inclus dans un push : leur transfert initial est décrit à l’étape 5.

## 2. Créer les ressources dans Coolify

1. Créer un projet et un environnement Production sur le serveur choisi.
2. Créer une base **PostgreSQL 17** avec des identifiants propres à la production. Conserver son volume persistant. Laisser son port public désactivé.
3. Ajouter une application depuis le dépôt GitHub. Pour un dépôt privé, utiliser une GitHub App Coolify ou une clé de déploiement en lecture seule.
4. Utiliser ces paramètres :

| Réglage | Valeur |
| --- | --- |
| Branche | `main` |
| Build pack / Build strategy | Dockerfile |
| Base Directory | `/` |
| Dockerfile Location | `/Dockerfile` |
| Port interne / Ports Exposes | `3000` |
| Nombre d’instances | `1` |
| Domaine | `https://votre-domaine.fr` |

Le domaine doit pointer vers le serveur Coolify. Le proxy Coolify gère HTTPS. L’application écoute déjà sur `0.0.0.0:3000`. Ne pas saisir `npm run dev`, ni remplacer le démarrage défini dans le Dockerfile.

Utiliser l’URL interne de PostgreSQL fournie par Coolify, avec une connectivité réseau entre la base et l’application. `localhost` dans le conteneur de l’application ne désigne pas PostgreSQL.

## 3. Variables d’environnement

Dans l’application Coolify, enregistrer les variables **d’exécution** suivantes. Aucun secret ni accès à la base n’est nécessaire pendant le build.

```dotenv
DATABASE_URL=postgresql://UTILISATEUR:MOT_DE_PASSE@HOTE_INTERNE:5432/BASE
PAYLOAD_SECRET=REMPLACER_PAR_UN_SECRET_ALEATOIRE_LONG
SITE_URL=https://votre-domaine.fr
MEDIA_DIR=/app/media
```

Générer le secret sur son ordinateur :

```bash
openssl rand -hex 48
```

Conserver cette valeur entre les déploiements. Ne pas la committer. `SITE_URL` doit correspondre exactement au domaine public HTTPS, sans slash final ni chemin. Encoder les caractères spéciaux du mot de passe si l’URL PostgreSQL est construite manuellement ; préférer celle fournie par Coolify. `NODE_ENV=production`, `PORT=3000` et `HOSTNAME=0.0.0.0` sont déjà définis dans l’image.

## 4. Stockage et premier démarrage

- Ajouter un volume persistant avec le **chemin de destination `/app/media`**. Le dossier doit être accessible en écriture à l’utilisateur `1000:1000`. Un volume Docker neuf hérite des droits du dossier de l’image ; un dossier hôte existant peut nécessiter un ajustement de propriétaire.
- Conserver également le volume PostgreSQL configuré dans la ressource base de données.
- L’image comporte un contrôle de santé `GET /api/health`. Si un contrôle Coolify le remplace : port 3000, statut 200 attendu, intervalle 30 s, timeout 10 s et délai de démarrage 90 s.
- Déployer. Le démarrage applique les migrations, puis lance le serveur. Les migrations sont sérialisées par un verrou PostgreSQL. Une base marquée comme synchronisée en développement est refusée, au lieu de demander une confirmation interactive.
- Pendant l’installation initiale, garder l’application derrière un accès restreint. Restaurer les comptes existants (étape 5), ou créer immédiatement le premier administrateur dans `/admin` si l’on repart sans contenu.

Ne pas exécuter les scripts `seed` ou `populate-*` à chaque déploiement : ils peuvent remplacer le contenu éditorial.

## 5. Transférer le site actuel, avec ses images

La base locale contient un marqueur de synchronisation de développement (`dev`, batch `-1`). **Ne pas restaurer son schéma ou son historique de migrations sur la production.** La destination doit être une base neuve créée par les migrations de cette version du code ; on y importe ensuite les données seules.

### Sur le Mac

Suspendre les modifications dans Payload pendant l’export pour garder les fichiers et leurs références cohérents, puis exécuter :

```bash
npm run export:production
```

La commande crée un dossier privé `backups/production-DATE-HEURE/` contenant :

- `content.dump` : utilisateurs, pages, versions, réglages et références des médias, sans historique de migrations ni verrous d’édition ;
- `media.tar.gz` : fichiers originaux et variantes des images ;
- `source-commit.txt` : version du code correspondant à l’export.

Cet export contient les données des utilisateurs et leurs mots de passe hachés : le transférer par SSH/SCP, jamais dans le dépôt. Par exemple, après avoir créé un dossier privé sur le serveur :

```bash
scp backups/production-DATE-HEURE/content.dump backups/production-DATE-HEURE/media.tar.gz UTILISATEUR@SERVEUR:/CHEMIN_PRIVE/
```

### Sur le serveur Coolify

1. Faire un premier démarrage pour appliquer les migrations, sans ouvrir de page publique ou créer de compte. Arrêter ensuite l’application, en laissant PostgreSQL actif.
2. Vérifier que la destination est bien la **base neuve prévue pour cette première importation**. Les tables éditoriales et utilisateurs doivent être vides. Si elle contient déjà du contenu, utiliser une autre base neuve ; ne pas effacer une production existante pour suivre ces instructions.
3. Repérer le conteneur PostgreSQL dans Coolify et importer depuis le terminal du serveur, en remplaçant les paramètres. Utiliser le compte administrateur de cette base pour désactiver temporairement les triggers durant l’import ; l’opération est transactionnelle.

```bash
docker exec -i CONTENEUR_POSTGRES pg_restore \
  -U UTILISATEUR_BDD -d BASE \
  --data-only --disable-triggers --no-owner --no-acl \
  --single-transaction --exit-on-error \
  < /CHEMIN_PRIVE/content.dump
```

4. Extraire `media.tar.gz` **dans le stockage persistant qui sera monté à `/app/media`**. Pour un volume Docker nommé, vérifier son nom exact dans Coolify, puis :

```bash
docker run --rm --user 0:0 \
  -v NOM_VOLUME_MEDIA:/media \
  -v /CHEMIN_PRIVE:/backup:ro \
  alpine:3.21 sh -c 'tar -xzf /backup/media.tar.gz -C /media && chown -R 1000:1000 /media'
```

5. Redémarrer l’application. Les migrations doivent être déjà appliquées. Se connecter avec le compte Payload existant ; contrôler les quatre pages et les images. `SITE_URL` permet à Payload de générer les URL des médias pour le domaine de production.
6. Réouvrir l’accès public quand la vérification est terminée. Conserver l’export dans un emplacement de sauvegarde privé.

Ce transfert ne doit être réalisé **qu’une fois**. Ensuite, modifier les contenus directement dans le Payload de production. Une restauration ultérieure suit une procédure de sauvegarde/restauration complète, pas cet import initial.

## 6. Déclencher Coolify à chaque push sur main

Choisir **une seule** des deux méthodes ci-dessous, pour éviter deux déploiements par push.

### Méthode A — GitHub App Coolify (recommandée)

Dans **Sources**, créer/connecter une GitHub App et lui donner accès au dépôt `JoVibess/Site-voyage-australie`. Créer l’application depuis cette source. L’intégration reçoit les événements GitHub : aucun webhook manuel supplémentaire n’est nécessaire.

Dans l’application, vérifier **Advanced → Deployment → Auto deploy → Deploy on push (webhooks)** (selon la version, une case « Auto Deploy »). La branche doit rester `main`.

### Méthode B — Webhook GitHub manuel

À utiliser si l’application vient d’une URL Git ou d’une clé de déploiement :

1. Coolify → application → **Webhooks → Manual Git Webhooks → GitHub** : générer/enregistrer un secret aléatoire et copier l’URL GitHub fournie.
2. GitHub → dépôt → **Settings → Webhooks → Add webhook** :
   - Payload URL : URL GitHub copiée depuis Coolify ;
   - Content type : `application/json` ;
   - Secret : même secret que dans Coolify ;
   - SSL verification : activée ;
   - événement : **Just the push event** ;
   - Active : coché.
3. Dans Coolify, activer **Deploy on push (webhooks)** et vérifier la branche `main`.

Ne pas utiliser **Deploy Webhook (auth required)** dans le formulaire GitHub : c’est un autre mécanisme, destiné à une requête API authentifiée, notamment depuis une CI.

### Vérifier le branchement

Après un vrai changement validé :

```bash
git push origin main
```

Contrôler la livraison du webhook dans GitHub (réponse 2xx), puis le commit et les logs dans **Deployments** sur Coolify. La fin du build ne suffit pas : l’application doit devenir saine et répondre sur son domaine.

Si rien ne se déclenche : vérifier branche `main`, Auto Deploy, signature/secret identiques et accessibilité HTTPS de Coolify depuis GitHub.

Le webhook direct n’attend pas la fin de GitHub Actions. Pour garder `main` stable, protéger cette branche et exiger les vérifications **check** et **production** avant fusion d’une pull request. Ne pas pousser directement sur `main` en contournant ces contrôles. Un mode « déploiement après CI » peut aussi utiliser le Deploy Webhook authentifié ; dans ce cas, désactiver le webhook direct pour éviter les doublons.

## 7. Cycle des prochaines modifications

1. Créer une branche `codex/nom-du-changement`.
2. Modifier le code ; si les champs Payload changent, générer les types et une migration.
3. Vérifier les tests et ouvrir une pull request vers `main`.
4. Après validation et fusion, Coolify reconstruit l’image, applique les nouvelles migrations et remplace le conteneur. Les volumes restent en place.

Les modifications faites dans **Payload** sont directement enregistrées en base : elles n’ont pas besoin d’un commit ni d’un redéploiement.

## 8. Vérifications et exploitation

La CI vérifie TypeScript, les types générés, les tests, les permissions CMS et les migrations. Elle démarre aussi la vraie image Docker sur une base isolée, vérifie connexion/publication/téléversement, remplace le conteneur et vérifie que page et média sont conservés.

Recette locale équivalente, sur le port 3101 et une base jetable :

```bash
docker compose -p australie-production-test -f compose.production-test.yaml up -d --build --wait --wait-timeout 240
docker compose -p australie-production-test -f compose.production-test.yaml exec -T app node --input-type=module < scripts/smoke-production.mjs
docker compose -p australie-production-test -f compose.production-test.yaml up -d --no-deps --force-recreate --wait --wait-timeout 120 app
docker compose -p australie-production-test -f compose.production-test.yaml exec -T app node --input-type=module - --verify < scripts/smoke-production.mjs
docker compose -p australie-production-test -f compose.production-test.yaml down -v
```

La dernière commande supprime **uniquement** les ressources de cette recette isolée. Ne pas l’adapter aux noms des ressources de production.

Programmer les sauvegardes de PostgreSQL **et** du volume média, notamment avant une migration. Tester régulièrement leur restauration. Un rollback d’image ne restaure pas la base ; ne revenir en arrière que si le schéma reste compatible. Les migrations destructrices demandent une procédure spécifique et une fenêtre de maintenance.

L’envoi d’e-mails SMTP n’est pas encore configuré : la page Contact utilise un lien e-mail et il n’y a pas de formulaire d’envoi. La réinitialisation de mot de passe par e-mail nécessite un adaptateur SMTP Payload avant d’être proposée. Les coordonnées restent fictives à la demande du propriétaire.

## Documentation officielle

- [Dockerfile et runtime Coolify](https://coolify.io/docs/applications/builds/dockerfile)
- [Déploiements automatiques](https://coolify.io/docs/applications/deployments/automatic-deployments)
- [Webhook GitHub manuel](https://coolify.io/docs/applications/deployments/manual-webhooks)
- [Deploy Webhook pour une CI](https://coolify.io/docs/core/automation/deploy-webhooks)
- [Migrations Payload](https://payloadcms.com/docs/database/migrations)
- [Déploiement Payload](https://payloadcms.com/docs/production/deployment)
