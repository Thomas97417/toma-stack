# Toma Stack

Ce starter associe React, TanStack Start et Convex. Il inclut Better Auth, les emails transactionnels via Resend et une interface construite avec Tailwind CSS et shadcn/ui. Les connexions Google et GitHub, le stockage Cloudflare R2 et les statistiques PostHog sont facultatifs.

## Personnaliser un projet

Modifier [`packages/config/app.config.ts`](packages/config/app.config.ts) pour adapter le starter. Vite, l’application et Convex partagent ce fichier. **Toutes ses valeurs sont publiques.**

| Réglage | Utilisation |
| --- | --- |
| `name`, `tagline`, `description`, `headline` | Nom de l’application, titres des pages, accueil et objets des emails |
| `language`, `logo` | Langue du document HTML et chemin du logo utilisé aussi comme favicon. La langue ne traduit pas les textes. |
| `repositoryUrl` | Adresse du dépôt GitHub. Utiliser `""` pour masquer les liens vers le dépôt et son guide. |
| `theme` | Thème initial (`system`, `light` ou `dark`) et clé de stockage de la préférence sur l’appareil |
| `devPort` | Port de Vite. Ajuster aussi `SITE_URL` sur Convex en cas de changement. |
| `features` | Mettre `googleAuth`, `githubAuth`, `uploads` ou `analytics` à `false` pour désactiver le service correspondant. |
| `images` | Nombre d’images par galerie et taille maximale par fichier en Mio, partagés entre l’interface et Convex |

Par défaut, chaque intégration facultative est activée si ses variables sont renseignées. Convex indique au frontend la disponibilité de Google, GitHub et R2 sous forme de trois booléens. Les identifiants restent sur le déploiement. PostHog utilise uniquement les deux variables publiques du frontend.

Les règles de validation des variables sont regroupées dans [web.ts](packages/env/src/web.ts) et [backend.ts](packages/env/src/backend.ts). Le [module de configuration Convex](packages/backend/convex/env.ts) applique les règles du backend à la demande.

## Installation et premier démarrage

Le dépôt utilise Bun `1.3.0` et Node.js 22.22.2 ou une version LTS plus récente. Prévoir un compte Convex et un expéditeur configuré dans Resend pour les emails de vérification et de réinitialisation du mot de passe.

### 1. Installer les dépendances et initialiser Convex

Depuis la racine du dépôt, exécuter les commandes suivantes.

```bash
bun install
bun run dev:setup
```

Suivre les instructions de la CLI pour choisir ou créer un projet Convex. La CLI gère la cible du déploiement dans `packages/backend/.env.local` via `CONVEX_DEPLOYMENT`. Conserver ce fichier.

### 2. Configurer le frontend

Copier [`apps/web/.env.example`](apps/web/.env.example) puis remplacer les deux URL par celles du même déploiement Convex.

```bash
cp -n apps/web/.env.example apps/web/.env
```

- `VITE_CONVEX_URL` correspond au backend Convex (`.convex.cloud`).
- `VITE_CONVEX_SITE_URL` correspond aux routes HTTP de Convex (`.convex.site`), notamment pour l’authentification.

Toutes les variables préfixées par `VITE_` sont accessibles au navigateur. Garder les secrets exclusivement côté backend. Les fichiers locaux `.env` et `.env.local` sont ignorés par Git.

### 3. Configurer le déploiement Convex

Le modèle [`packages/backend/.env.example`](packages/backend/.env.example) liste les variables à renseigner dans les paramètres du déploiement Convex. **Créer un fichier local ne transfère aucune valeur au déploiement.**

| Variable | Valeur |
| --- | --- |
| `SITE_URL` | Origine de l’application, par défaut `http://localhost:3001` en développement. Utiliser l’adresse publique en production. |
| `BETTER_AUTH_URL` | Facultative. Better Auth utilise `SITE_URL` par défaut. |
| `BETTER_AUTH_SECRET` | Secret d’au moins 32 caractères. Générer une seule fois par déploiement avec `openssl rand -base64 32`. Conserver le secret existant lors des démarrages suivants. |
| `RESEND_API_KEY` | Clé API Resend |
| `EMAIL_FROM` | Expéditeur autorisé dans Resend, par exemple `Toma Stack <bonjour@example.com>` |

Pour un **nouveau déploiement**, on peut aussi importer les variables avec la CLI. Commencer par copier le modèle.

```bash
cp -n packages/backend/.env.example packages/backend/.env
```

Compléter les valeurs dans `packages/backend/.env`, décommenter les services souhaités puis vérifier la cible dans `packages/backend/.env.local` avant l’import.

```bash
cd packages/backend
bunx --bun convex env set --from-file .env
cd ../..
```

### 4. Lancer l’application

```bash
bun run dev
```

Cette commande lance le frontend et le backend Convex en développement. Ouvrir [http://localhost:3001](http://localhost:3001). Redémarrer Vite après une modification de `apps/web/.env`.

## Services complémentaires

### Connexion Google et GitHub

Créer les applications OAuth auprès des fournisseurs concernés, puis ajouter leurs identifiants dans les **variables du déploiement Convex**.

| Fournisseur | Variables                                  |
| ----------- | ------------------------------------------ |
| Google      | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` |
| GitHub      | `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` |

Configurer également les URL de retour OAuth chez chaque fournisseur en fonction de l’URL de l’application.

### Fichiers et avatars avec Cloudflare R2

Configurer le bucket et ses accès dans Cloudflare, puis ajouter les variables suivantes dans **Convex**.

```text
R2_BUCKET
R2_ENDPOINT
R2_ACCESS_KEY_ID
R2_SECRET_ACCESS_KEY
```

Garder le bucket privé, sans accès public `r2.dev` ni domaine public. Utiliser un bucket différent pour chaque environnement et limiter les identifiants R2 au bucket concerné. Le navigateur envoie l’image à Convex, qui vérifie sa taille et sa signature avant de l’écrire dans R2. Les lectures utilisent des liens signés temporaires. Toute personne disposant d’un de ces liens peut lire l’objet jusqu’à son expiration. [Documentation Cloudflare](https://developers.cloudflare.com/r2/api/s3/presigned-urls/).

Par défaut, la galerie accepte 50 images par compte, de 5 Mio chacune au maximum (JPEG, PNG ou WebP). Un avatar distinct peut aussi être au format GIF. La validation des signatures ne réalise pas un décodage complet des images. Les limites se règlent dans [app.config.ts](packages/config/app.config.ts) et les formats dans [imagePolicy.ts](packages/backend/convex/lib/imagePolicy.ts).

La table Convex `images` associe chaque nouvel objet à un compte. Les envois en cours comptent dans le quota. Une tâche nettoie les envois interrompus après 15 minutes. Le remplacement de l’avatar déclenche la suppression de l’ancien une fois le nouveau enregistré. La suppression du compte déclenche le nettoyage des fichiers associés par lots.

Mettre `features.uploads` à `false` masque la galerie et les options d’avatar et bloque les opérations publiques sur R2. Conserver les accès au bucket tant qu’il reste des fichiers à nettoyer.

**Galeries existantes.** Les anciens objets `uploads/<uuid>` restent dans R2, hors de la galerie privée. Ils ne contiennent aucun identifiant de propriétaire. Pour les récupérer, vérifier leur attribution avant de les réimporter dans le bon compte. Les anciens avatars `avatars/<id du compte>/<uuid>` restent accessibles à leur propriétaire.

### Limitation des requêtes

Le composant Convex `@convex-dev/rate-limiter` est enregistré dans [convex.config.ts](packages/backend/convex/convex.config.ts). Il ne nécessite aucune clé supplémentaire. Les compteurs se rechargent progressivement jusqu’à la capacité indiquée dans [rateLimits.ts](packages/backend/convex/lib/rateLimits.ts).

| Opération | Portée | Capacité initiale | Recharge |
| --- | --- | ---: | --- |
| Tentative d’envoi d’image ou d’avatar, même si le serveur refuse le fichier | Compte | 5 | 10 par minute |
| Connexion par mot de passe | Adresse email | 10 | 10 par minute |
| Inscription, vérification, mot de passe oublié et changement d’adresse | Adresse email de destination | 3 | 3 par 15 minutes |
| Ensemble de ces demandes d’email | Déploiement | 20 | 60 par minute |

Les contrôles des adresses interviennent avant la recherche du compte, aussi pour une adresse inconnue. Les demandes d’authentification limitées reçoivent le statut HTTP 429 et un délai `Retry-After` en secondes. Les lectures de session ne consomment aucun de ces quotas.

### Analytics avec PostHog

Pour activer PostHog, renseigner les deux valeurs dans **`apps/web/.env`**.

```dotenv
VITE_PUBLIC_POSTHOG_KEY=cle_publique_du_projet
VITE_PUBLIC_POSTHOG_HOST=https://hote-indique-par-posthog
```

Utiliser la clé publique du projet destinée au SDK web et l’hôte indiqué par PostHog.

## Dépannage

### Variable Convex manquante ou origine invalide

Le message `Missing or invalid Convex variables` indique les champs à corriger sur le déploiement. La configuration d’authentification est validée à son utilisation et celle de Resend lors d’un envoi.

Si l’application refuse l’origine, vérifier que `SITE_URL` correspond à l’adresse ouverte dans le navigateur, port inclus. Vérifier également `BETTER_AUTH_URL` si elle est définie.

Si le compte a été créé sans réception du message de vérification, vérifier `RESEND_API_KEY` et `EMAIL_FROM`, puis demander un nouvel email sur `/verify-email`.

### « Could not find a declaration file for module react/jsx-runtime »

Le backend utilise du JSX pour les emails. Il déclare donc `@types/react` dans ses dépendances de développement. Relancer `bun install` à la racine si ces types ne sont pas installés.

Pour vérifier uniquement les types du backend, exécuter cette commande depuis la racine.

```bash
bunx --bun tsc --project packages/backend/convex/tsconfig.json --noEmit
```

## Structure du projet

```text
my-better-t-app/
├── apps/web/             # Frontend React + TanStack Start
├── packages/backend/    # Fonctions, authentification et schéma Convex
├── packages/config/     # Configuration publique du projet et base TypeScript
└── packages/env/        # Validation des variables du frontend et de Convex
```

## Commandes utiles

Exécuter ces commandes depuis la racine du dépôt.

| Commande             | Description                                                  |
| -------------------- | ------------------------------------------------------------ |
| `bun install`        | Installer les dépendances du monorepo                        |
| `bun run dev:setup`  | Configurer le projet Convex lors de la première installation |
| `bun run dev`        | Lancer le frontend et le backend en développement            |
| `bun run dev:web`    | Lancer uniquement le frontend                                |
| `bun run dev:server` | Lancer uniquement le backend Convex en développement         |
| `bun run build`      | Construire l’application pour la production                  |
| `bun run check-types` | Vérifier les types du frontend, de Convex et de l’environnement |
| `bun run --filter web test:auth` | Compiler le site et tester les redirections SSR sans contacter Convex |
| `bun test packages/backend/tests` | Tester les règles de validation des images et de limitation des requêtes sans service externe |

## Documentation

- [Convex et Better Auth avec TanStack Start](https://labs.convex.dev/better-auth/framework-guides/tanstack-start)
- [Variables d’environnement Convex](https://docs.convex.dev/production/environment-variables)
