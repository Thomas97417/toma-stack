# Déployer Toma Stack

Le frontend utilise le rendu serveur de TanStack Start. Choisir un hébergeur capable de faire tourner un processus Node.js. Le guide utilise le serveur `srvx` fourni avec l’application. Le backend s’exécute sur Convex.

## 1. Préparer les deux environnements

Réserver une origine HTTPS pour l’application, par exemple `https://app.example.com`. Séparer les données et les secrets de production de ceux du développement.

| Emplacement | Configuration |
| --- | --- |
| Déploiement Convex de production | `SITE_URL` avec l’origine HTTPS, `BETTER_AUTH_SECRET` propre à la production, `RESEND_API_KEY` et `EMAIL_FROM` |
| Compilation du frontend | `VITE_SITE_URL` avec la même origine, `VITE_CONVEX_URL` et `VITE_CONVEX_SITE_URL` du déploiement de production |
| Intégrations facultatives | Identifiants OAuth et R2 sur Convex, clé publique PostHog et hôte dans les variables du frontend |

Les modèles [backend](../packages/backend/.env.example) et [frontend](../apps/web/.env.example) recensent les noms à utiliser. Le secret Better Auth doit contenir au moins 32 caractères. Si `BETTER_AUTH_URL` est défini, vérifier qu’il pointe vers la bonne application. Ne jamais copier les secrets du backend dans une variable `VITE_`.

Pour Google et GitHub, enregistrer les URL de retour de production auprès des fournisseurs activés, par exemple `https://app.example.com/api/auth/callback/google` et `https://app.example.com/api/auth/callback/github`. Pour R2, utiliser un bucket privé dédié avec des identifiants limités à ce bucket. Vérifier le domaine expéditeur dans Resend.

## 2. Compiler le projet

Utiliser Bun 1.4.5 et Node.js 22.22.2 ou une version LTS plus récente. Exécuter les commandes à la racine du projet avec les variables de production du frontend déjà renseignées.

```bash
bun install --frozen-lockfile
bun run check-types
bun run build
```

La compilation utilise Sharp pour créer les icônes et l’aperçu social. Installer les dépendances de développement sur la machine de compilation. Conserver les deux dossiers `apps/web/dist/client` et `apps/web/dist/server` ainsi que les dépendances d’exécution du monorepo.

## 3. Publier le backend

Depuis une machine connectée au bon projet Convex, vérifier la cible indiquée par la CLI avant de confirmer la publication. En intégration continue, réserver `CONVEX_DEPLOY_KEY` à l’étape de déploiement du backend.

```bash
cd packages/backend
bunx --bun convex deploy
cd ../..
```

Attendre la disponibilité des nouvelles fonctions et des index de recherche avant de mettre en ligne le frontend qui en dépend. Pour les évolutions de schéma incompatibles, prévoir une migration des documents existants.

## 4. Démarrer le serveur web

Configurer la racine du projet comme dossier de travail sur l’hébergeur et utiliser la commande de démarrage suivante.

```bash
bun run start
```

Le serveur utilise le port fourni par l’hébergeur via `PORT`. Il sert les fichiers publics de `dist/client` et transmet les autres requêtes au gestionnaire TanStack Start de `dist/server/server.js`. Transmettre les requêtes `/api/auth/*` au même serveur. Conserver les cookies et les en-têtes de réponse. Limiter la mise en cache partagée aux ressources statiques.

## 5. Contrôles de publication

- Vérifier les origines dans les URL canoniques, `/robots.txt`, `/sitemap.xml` et la disponibilité de `/generated/share.png`.
- Vérifier qu’un visiteur anonyme est redirigé depuis `/projects`, que la connexion fonctionne et que les emails arrivent sur le bon domaine.
- Vérifier l’isolement des projets entre deux comptes. Utiliser uniquement des comptes de démonstration pour les opérations de suppression.
- Conserver la version précédente du frontend. En cas de retour en arrière, vérifier sa compatibilité avec les données et les fonctions Convex déjà déployées.

Voir les guides officiels de [TanStack Start](https://tanstack.com/start/latest/docs/framework/react/guide/hosting) et [Convex](https://docs.convex.dev/production/hosting/custom).
