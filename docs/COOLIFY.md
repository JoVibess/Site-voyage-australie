# Déployer avec Coolify

Docker sur le Mac est facultatif si PostgreSQL est déjà disponible ailleurs. Le Compose fourni est uniquement une base **de développement**. Coolify utilise Docker côté serveur et peut construire l’application directement depuis le Dockerfile du dépôt.

## Première mise en ligne

1. Créer une base PostgreSQL 17 dans Coolify avec un volume persistant et des identifiants de production. Ne pas exposer son port sur Internet.
2. Ajouter une application depuis le dépôt Git, branche `main`, build pack **Dockerfile**, dossier racine `/`, fichier `/Dockerfile` et port interne **3000**.
3. Relier l’application et PostgreSQL au même réseau puis définir les variables **d’exécution** :

```dotenv
DATABASE_URL=postgresql://UTILISATEUR:MOT_DE_PASSE@HOTE_INTERNE:5432/BASE
PAYLOAD_SECRET=SECRET_ALEATOIRE_LONG_ET_STABLE
SITE_URL=https://votre-domaine.fr
MEDIA_DIR=/app/media
```

Générer le secret avec `openssl rand -hex 48`. Garder la même valeur lors des redéploiements. Aucun secret de production n’est nécessaire pour construire l’image ; le build ne consulte pas la base.

4. Ajouter un stockage persistant au chemin **/app/media**. Le processus utilise l’utilisateur `node` (UID/GID 1000) : le volume doit être accessible en écriture à cet utilisateur.
5. Configurer le domaine HTTPS et la vérification de santé `GET /api/health` sur le port 3000, avec un délai initial de 90 secondes.
6. Déployer. Le script de démarrage exécute les migrations versionnées avant le serveur. Si une migration échoue, l’application ne démarre pas.
7. Ouvrir immédiatement `/admin` et créer le premier administrateur. Garder le domaine privé ou protégé pendant cette étape pour éviter qu’un visiteur ne prenne le premier compte.
8. Créer puis publier la page `accueil`, ou préparer un contenu de démonstration local. La commande de seed n’est pas exécutée en production.

## Exploitation

- Une seule instance de l’application au démarrage pour éviter les migrations concurrentes. Pour plusieurs réplicas, séparer les migrations en job unique et passer les médias vers un stockage objet partagé.
- Sauvegarder **PostgreSQL et /app/media** avant chaque migration et régulièrement. Git versionne le code et les migrations ; il ne sauvegarde ni les contenus ni les images téléversées.
- Tester les migrations sur une base de staging. Les migrations automatiques au démarrage doivent rester compatibles avec l’ancienne version pendant un déploiement progressif. Pour une modification destructrice, prévoir une fenêtre de maintenance.
- Revenir à une image précédente ne restaure pas la base : vérifier la compatibilité du schéma ou restaurer la sauvegarde.
- Le conteneur conserve les dépendances et sources nécessaires au CLI Payload ; sa taille est supérieure à celle d’un standalone Next.js seul.
- Configurer SMTP dans Payload si la récupération des mots de passe par e-mail est nécessaire.

Références : [Dockerfile dans Coolify](https://coolify.io/docs/applications/builds/dockerfile), [migrations Payload](https://payloadcms.com/docs/database/migrations).
