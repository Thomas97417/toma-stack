# Toma Stack

Ce starter associe React, TanStack Start et Convex. Il inclut Better Auth, les emails transactionnels via Resend et une interface construite avec Tailwind CSS et shadcn/ui. Les connexions Google et GitHub, le stockage Cloudflare R2 et les statistiques PostHog sont facultatifs.

Après connexion, ouvrir **Projects** pour explorer un CRUD complet, avec huit exemples facultatifs. Les [instructions de déploiement](docs/deploiement.md) couvrent Convex et le serveur web.

## Créer un projet avec Bun

Utiliser Node.js `22.22.2` ou une version LTS plus récente, Bun `1.4.5` et la commande `tar`. Depuis le dossier parent, créer le projet puis lancer l’assistant de configuration.

```bash
bun create toma-stack@latest mon-projet
cd mon-projet
bun install
bun run setup
```

Après l’assistant, vérifier les URL du frontend et renseigner les variables sur le déploiement Convex. Les emails de compte nécessitent un expéditeur configuré dans Resend. [Configuration du frontend](#2-configurer-le-frontend) · [Configuration de Convex](#3-configurer-le-déploiement-convex)

Démarrer les serveurs depuis la racine du projet.

```bash
bun run dev
```

L’application est accessible à l’adresse [http://localhost:3001](http://localhost:3001).

## Personnaliser un projet

Modifier [`packages/config/app.config.ts`](packages/config/app.config.ts) pour adapter le starter. Vite, l’application et Convex partagent ce fichier. **Toutes ses valeurs sont publiques.**

| Réglage | Utilisation |
| --- | --- |
| `name`, `logo` | Nom de l’application et chemin du logo utilisé aussi comme favicon |
| `language` | Attribut de langue du document HTML des emails de compte |
| `repositoryUrl` | Adresse du dépôt GitHub. Utiliser `""` pour masquer les liens vers le dépôt et son guide. |
| `theme` | Thème initial (`system`, `light` ou `dark`) et clé de stockage de la préférence sur l’appareil |
| `devPort` | Port de Vite. Ajuster aussi `SITE_URL` sur Convex en cas de changement. |
| `features` | Mettre `googleAuth`, `githubAuth`, `uploads` ou `analytics` à `false` pour désactiver le service correspondant. |
| `images` | Nombre d’images par galerie et taille maximale par fichier en Mio, partagés entre l’interface et Convex |

Par défaut, chaque intégration facultative est activée si ses variables sont renseignées. Convex indique au frontend la disponibilité de Google, GitHub et R2 sous forme de trois booléens. Les identifiants restent sur le déploiement. PostHog utilise uniquement les deux variables publiques du frontend.

Les règles de validation des variables sont regroupées dans [web.ts](packages/env/src/web.ts) et [backend.ts](packages/env/src/backend.ts). Le [module de configuration Convex](packages/backend/convex/env.ts) applique les règles du backend à la demande.

### Langue de l’interface

Les textes et métadonnées du frontend se modifient dans les catalogues [anglais](apps/web/messages/en.json) et [français](apps/web/messages/fr.json). Ajouter la même clé dans les deux fichiers, puis appeler la fonction correspondante importée depuis `@/paraglide/messages.js`. Vite génère les fonctions typées de Paraglide au démarrage et pendant la compilation.

L’accueil anglais est accessible sur `/` et le français sur `/fr`. Le sélecteur se trouve dans l’en-tête public et dans **Paramètres → Apparence**. La connexion et l’espace connecté utilisent le cookie `toma_locale`, puis la langue du navigateur, puis l’anglais. Depuis l’accueil, les liens d’entrée enregistrent la langue de la page sur la requête de navigation et redirigent vers l’adresse habituelle.

Pour ajouter une page publique bilingue, déclarer ses chemins dans `urlPatterns` et activer la stratégie `url` pour sa route dans la [configuration Paraglide](apps/web/project.inlang/paraglide.config.ts). Dans les métadonnées, utiliser `publicMeta` pour produire les liens canoniques et `hreflang`.

## Installation et premier démarrage

Le dépôt utilise Bun `1.4.5` et Node.js 22.22.2 ou une version LTS plus récente. Prévoir un compte Convex et un expéditeur configuré dans Resend pour les emails de vérification et de réinitialisation du mot de passe.

### 1. Installer les dépendances et préparer la configuration

Depuis la racine du dépôt, exécuter les commandes suivantes.

```bash
bun install
bun run setup
```

L’[assistant](scripts/setup.mjs) propose de lancer `bun run dev:setup` si la CLI Convex n’a pas encore configuré le dépôt. La CLI gère la cible dans `packages/backend/.env.local` via `CONVEX_DEPLOYMENT`. Conserver ce fichier.

L’assistant prépare le frontend à partir des URL saisies. Pour un déploiement vierge, il peut aussi générer un secret dans `packages/backend/.env`. Il conserve les fichiers existants et laisse l’import des secrets à l’étape 3. Pour une configuration manuelle, lancer `bun run dev:setup` après l’installation puis suivre les étapes ci-dessous.

### 2. Configurer le frontend

Si le frontend a déjà été configuré par l’assistant, vérifier les URL. Sinon, copier [`apps/web/.env.example`](apps/web/.env.example) puis renseigner les URL du même déploiement Convex.

```bash
cp -n apps/web/.env.example apps/web/.env
```

- `VITE_CONVEX_URL` correspond au backend Convex (`.convex.cloud`).
- `VITE_CONVEX_SITE_URL` correspond aux routes HTTP de Convex (`.convex.site`), notamment pour l’authentification.
- `VITE_SITE_URL` correspond à l’origine du **frontend**. La définir en production pour les URL canoniques, le partage et le sitemap. Si elle est vide, le serveur utilise l’origine de la requête.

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

Pour un **nouveau déploiement**, on peut aussi importer les variables avec la CLI. Si l’assistant n’a pas préparé le fichier, commencer par copier le modèle.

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

## Reprendre l’exemple Projects

Se connecter puis ouvrir `/projects`. Choisir **New project** ou **Add sample projects**. L’ajout des exemples est volontaire et disponible uniquement si le compte ne contient aucun projet. Chaque exemple peut ensuite être modifié ou supprimé. Le raccourci **⌘ K** ou **Ctrl K** ouvre la navigation rapide.

| Besoin | Point de départ |
| --- | --- |
| Définir les champs et les index | [Schéma Convex](packages/backend/convex/schema.ts) et [validation commune](packages/backend/convex/lib/projectFields.ts) |
| Lire et modifier les données | [Fonctions Projects](packages/backend/convex/projects.ts) |
| Adapter les exemples | [Données de démonstration](packages/backend/convex/lib/demoProjects.ts) |
| Créer une page privée | [Route Projects](apps/web/src/routes/_authenticated/projects.tsx) et [navigation](apps/web/src/components/workspace/navigation.ts) |
| Afficher et éditer les lignes | [Liste et formulaire](apps/web/src/components/projects) et [composants réutilisables](apps/web/src/components/ui) |
| Publier des notifications | [Fonctions Convex](packages/backend/convex/notifications.ts) et [centre de notifications](apps/web/src/components/workspace/notification-center.tsx) |

Convex déduit le propriétaire de la session et contrôle les droits à chaque écriture. La recherche porte sur le nom et la description. Le filtre de statut et le propriétaire sont appliqués dans les index avant la pagination. Les abonnements actualisent les pages déjà chargées. Le champ `updatedAt` empêche un formulaire ancien d’écraser une modification plus récente.

Chaque compte conserve les 30 dernières notifications de projet avec leur état de lecture. La suppression du compte lance le nettoyage des projets et des notifications par lots, indépendamment du stockage des images.

## Emails de compte

Les emails de vérification et de réinitialisation du mot de passe partagent un [modèle React Email](packages/backend/emails/account.tsx) et ses [styles](packages/backend/emails/styles.ts). Chaque envoi inclut une version HTML et une version texte avec le lien fourni par Better Auth.

Lorsque `SITE_URL` sur Convex pointe vers le frontend en HTTPS, le modèle utilise le logo et les bannières `/generated/email-day.jpg` et `/generated/email-night.jpg` créés par Vite. Publier le frontend avec ces fichiers avant de déployer le modèle. En développement sur HTTP, les emails restent utilisables sans images.

## SEO et partage

L’accueil utilise [publicMeta](apps/web/src/lib/seo.ts) pour l’URL canonique, Open Graph et les cartes de partage. Le serveur publie `/robots.txt` et `/sitemap.xml`. Le sitemap inclut les pages statiques publiques à la racine des routes ou sous `_public/`. Ajouter explicitement les futures URL dynamiques publiques si nécessaire. Les espaces `_authenticated` et `_guest` envoient la directive `noindex, nofollow`.

Vite génère les icônes PNG et les versions anglaise et française du manifeste et de l’aperçu de partage à partir de la configuration publique, des catalogues et des fichiers locaux dans `apps/web/public`. Après avoir changé le logo, le nom ou le paysage, relancer Vite ou la compilation. Le [générateur](apps/web/plugins/brand-assets.ts) recrée ces fichiers ignorés par Git.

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

### Erreur `CouldntReadCurrentDirectory` avec Bun sur macOS

Si le dépôt est accessible mais que la lecture d’un dossier parent est restreinte, certaines anciennes versions de Bun échouent avant même de lancer Turbo. Vérifier `bun --version` et `which -a bun` dans le terminal utilisé pour démarrer le projet. La version `1.4.5` fonctionne dans ce cas. Suivre les [instructions de mise à jour de Bun](https://bun.com/docs/installation#upgrading) adaptées au mode d’installation. Si Vite signale ensuite une instance déjà active, arrêter cette session avec `Ctrl+C` dans le terminal d’origine avant de relancer `bun run dev`.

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
| `bun run setup`      | Préparer la configuration locale de manière interactive     |
| `bun run dev:setup`  | Configurer le projet Convex lors de la première installation |
| `bun run dev`        | Lancer le frontend et le backend en développement            |
| `bun run dev:web`    | Lancer uniquement le frontend                                |
| `bun run dev:server` | Lancer uniquement le backend Convex en développement         |
| `bun run build`      | Construire l’application pour la production                  |
| `bun run start`      | Servir la compilation avec le serveur SSR de production       |
| `bun run check-types` | Vérifier les types du frontend, de Convex et de l’environnement |
| `bun run --filter web test:auth` | Compiler le site et tester les redirections SSR sans contacter Convex |
| `bun test packages/backend/tests` | Tester les règles de validation des images et de limitation des requêtes sans service externe |

## Documentation

- [Convex et Better Auth avec TanStack Start](https://labs.convex.dev/better-auth/framework-guides/tanstack-start)
- [Variables d’environnement Convex](https://docs.convex.dev/production/environment-variables)
