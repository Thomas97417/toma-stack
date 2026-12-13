# Toma Stack

Un starter full-stack pour créer votre application avec **React, TanStack Start et Convex**. Il inclut l’inscription par email, un espace privé et une liste de projets que vous pouvez créer, modifier et filtrer en temps réel. L’interface utilise Tailwind CSS et shadcn/ui.

![Accueil de Toma Stack avec le statut Backend connected et le bouton Get started](docs/images/accueil.webp)

[Démarrer](#démarrer) · [Personnaliser](#personnaliser-le-starter) · [Intégrations](#intégrations-facultatives) · [Dépannage](#dépannage) · [Déployer](docs/deploiement.md)

## Démarrer

Suivez les cinq étapes pour lancer l’application sur votre ordinateur et créer votre premier projet.

### Avant de commencer

- Installez [Git](https://git-scm.com/downloads), [Bun 1.4.5](https://bun.com/docs/installation) et [Node.js 22.22.2 ou une version LTS plus récente](https://nodejs.org/fr/download).
- Prévoyez un compte [Convex](https://dashboard.convex.dev/) pour la base de données et un compte [Resend](https://resend.com/signup) pour les emails de vérification. Vous pouvez créer votre compte Convex pendant la configuration.
- Ouvrez un terminal, par exemple **Terminal → Nouveau terminal** dans VS Code. Entrez les commandes une par une et appuyez sur **Entrée** pour chacune.

Vérifiez que les trois outils répondent. Si une commande est introuvable après l’installation, fermez puis rouvrez le terminal.

```bash
git --version
bun --version
node --version
```

### 1. Récupérer le code

```bash
git clone https://github.com/Thomas97417/toma-stack.git
cd toma-stack
bun install
```

Si vous avez déjà récupéré le dépôt, ouvrez son dossier dans votre terminal et commencez par `bun install`.

#### Générer un nouveau projet avec Bun

Après publication de `create-toma-stack` sur npm, vous pouvez créer un projet dans un nouveau dossier avec les commandes ci-dessous. Le générateur utilise `tar` pour extraire le modèle. Vérifiez que cette commande est installée.

```bash
bun create toma-stack@latest mon-projet
cd mon-projet
bun install
```

Pour la suite, lancez les commandes depuis la *racine du projet*, le dossier qui contient `package.json`, `apps/` et `packages/`.

### 2. Relier l’application à Convex

```bash
bun run setup
```

1. Répondez **o** quand l’assistant vous propose de lancer la configuration de Convex. Si l’interface de Turbo s’affiche, appuyez sur **i** pour pouvoir répondre aux questions de Convex.
2. Si Convex vous demande de vous connecter, choisissez **Login or create an account**, puis suivez le lien dans le navigateur. De retour dans le terminal, choisissez **create a new project** si la question s’affiche. Donnez un nom au projet et choisissez **cloud deployment** si Convex vous laisse choisir. Attendez le message **Convex functions ready!**.
3. Répondez **o** à **Préparer un nouveau secret et un modèle local pour un déploiement Convex vierge ?**. L’assistant génère le secret qui servira à protéger les sessions de connexion.
4. Appuyez sur **Entrée** pour garder `http://localhost:3001` comme adresse de l’application. Pour les deux URL Convex, acceptez les valeurs proposées si elles correspondent à votre déploiement. Au besoin, retrouvez-les dans **Settings → URL and Deploy Key** du déploiement de développement. [Guide des URL Convex](https://docs.convex.dev/client/react/deployment-urls)

L’assistant prépare ces fichiers pour la suite.

| Fichier | Ce que vous y trouverez |
| --- | --- |
| `apps/web/.env` | `VITE_CONVEX_URL` pour la base et les fonctions (`.convex.cloud`), `VITE_CONVEX_SITE_URL` pour les routes HTTP d’authentification (`.convex.site`) et l’adresse locale du site. |
| `packages/backend/.env.local` | La cible choisie par la CLI dans `CONVEX_DEPLOYMENT`. Conservez ce fichier. |
| `packages/backend/.env` | L’adresse locale et le secret généré. Vous y compléterez les réglages d’email avant l’import dans Convex. |

Si les fichiers existent déjà, l’assistant les conserve. Pour saisir les valeurs vous-même ou réutiliser un déploiement, suivez la [configuration manuelle](#configuration-manuelle).

### 3. Activer les emails de vérification

1. Dans Resend, ouvrez **API Keys → Create API Key**, donnez un nom à la clé et choisissez **Sending access**. Copiez la clé à sa création. [Guide des clés Resend](https://resend.com/docs/dashboard/api-keys/introduction)
2. Dans votre éditeur, ouvrez `packages/backend/.env`. Gardez `SITE_URL` et `BETTER_AUTH_SECRET` générés à l’étape précédente. Collez votre clé après `RESEND_API_KEY=` et renseignez `EMAIL_FROM=onboarding@resend.dev` pour un premier essai.
3. Vérifiez que `CONVEX_DEPLOYMENT` dans `packages/backend/.env.local` désigne le déploiement de **développement** que vous venez de créer. Puis importez les réglages dans Convex.

```bash
cd packages/backend
bunx --bun convex env set --from-file .env
cd ../..
```

Retrouvez les variables importées dans **Settings → Environment Variables** du déploiement. C’est là que le backend lit ses réglages. Gardez vos secrets hors de Git. Les variables qui commencent par `VITE_` sont visibles dans le navigateur. [Guide des variables Convex](https://docs.convex.dev/production/environment-variables)

Avec `onboarding@resend.dev`, inscrivez-vous dans l’application avec **l’adresse de votre compte Resend** pour recevoir le lien. Pour envoyer des emails à d’autres destinataires, vérifiez un domaine dans Resend puis utilisez un expéditeur de ce domaine pour `EMAIL_FROM`. [Limites de l’adresse de test](https://resend.com/docs/knowledge-base/403-error-resend-dev-domain) · [Vérifier un domaine](https://resend.com/docs/dashboard/domains/introduction)

### 4. Lancer l’application

```bash
bun run dev
```

Gardez ce terminal ouvert. La commande démarre Vite pour l’interface et la CLI Convex pour synchroniser les fonctions du backend. Ouvrez [l’accueil en français](http://localhost:3001/fr) ou [l’accueil en anglais](http://localhost:3001). Le statut **Backend connecté** (**Backend connected**) confirme que l’application communique avec Convex.

Pour arrêter les serveurs, appuyez sur **Ctrl+C** dans le terminal. La prochaine fois, il suffit de relancer `bun run dev`.

### 5. Créer un compte et essayer les projets

1. Sur l’accueil, cliquez sur **Commencer** (**Get started**), remplissez le formulaire puis cliquez sur **Créer un compte** (**Create account**). Le mot de passe doit contenir au moins huit caractères, dont une majuscule, une minuscule, un chiffre et un symbole.
2. Sur le même ordinateur, ouvrez le lien de vérification reçu par email. Cliquez ensuite sur **Se connecter** (**Sign in**) et utilisez le compte que vous venez de créer.
3. Dans le menu, ouvrez **Projets** (**Projects**). Cliquez sur **Nouveau projet** (**New project**), saisissez un nom puis validez. Le bouton **Ajouter des projets d’exemple** (**Add sample projects**) charge huit exemples depuis une liste vide.
4. Cliquez sur le nom d’un projet pour le modifier. Essayez aussi la barre de recherche et les filtres **Planifié**, **En cours** et **Terminé**.

![Espace Projects avec des projets de démonstration, les filtres et le bouton New project](docs/images/premiers-projets.webp)

Dans **Paramètres** (**Settings**), vous pouvez modifier votre profil et gérer vos sessions. La rubrique **Apparence** permet de choisir le thème et la langue.

## Personnaliser le starter

Commencez par [packages/config/app.config.ts](packages/config/app.config.ts). Ses valeurs sont publiques et partagées entre le navigateur, Vite et Convex.

| Je veux changer… | Où modifier le projet |
| --- | --- |
| Le nom ou le lien GitHub | Dans `app.config.ts`, modifiez `name` et `repositoryUrl`. Une URL de dépôt vide masque les liens associés. |
| Le logo ou le thème initial | Modifiez `logo` et `theme.default` dans `app.config.ts`. Placez les fichiers publics dans [apps/web/public](apps/web/public). [Le générateur Vite](apps/web/plugins/brand-assets.ts) recrée les icônes et les versions française et anglaise du manifeste et de l’image de partage. |
| Les pages de l’application | Partez de la [page d’accueil](apps/web/src/routes/index.tsx) ou des [routes privées](apps/web/src/routes/_authenticated). |
| Les champs et les actions d’un projet | Le [schéma Convex](packages/backend/convex/schema.ts) définit les données, [projectFields.ts](packages/backend/convex/lib/projectFields.ts) valide les champs et [projects.ts](packages/backend/convex/projects.ts) contient les opérations. Le [formulaire et la liste](apps/web/src/components/projects) se trouvent côté web. |
| Les emails de compte | Adaptez le [modèle React Email](packages/backend/emails/account.tsx) et ses [styles](packages/backend/emails/styles.ts). Le réglage `language` définit l’attribut HTML `lang` des emails. Les images de marque sont utilisées quand `SITE_URL` est en HTTPS. |
| Le port local | Modifiez `devPort`, alignez `SITE_URL` dans Convex et `VITE_SITE_URL` dans `apps/web/.env`, puis relancez `bun run dev`. |

Les [composants d’interface](apps/web/src/components/ui) regroupent les boutons, formulaires et tableaux réutilisables. Pour ajouter une page privée au menu, partez de la [configuration de navigation](apps/web/src/components/workspace/navigation.ts).

### Traduire l’interface

Modifiez le titre d’accueil, les textes et les métadonnées dans les catalogues [anglais](apps/web/messages/en.json) et [français](apps/web/messages/fr.json). Pour ajouter un texte, créez la même clé dans les deux fichiers et utilisez la fonction correspondante importée depuis `@/paraglide/messages.js`. Vite génère ces fonctions au démarrage et à la compilation.

Le sélecteur de langue est disponible dans l’en-tête public. La connexion et l’espace privé utilisent la langue enregistrée dans le cookie `toma_locale`, puis la préférence du navigateur, puis l’anglais. Depuis l’accueil, les liens d’inscription et de connexion reprennent la langue de la page.

Pour ajouter une page publique bilingue, déclarez ses chemins dans `urlPatterns` et activez la stratégie `url` pour sa route dans la [configuration Paraglide](apps/web/project.inlang/paraglide.config.ts). Utilisez [publicMeta](apps/web/src/lib/seo.ts) pour générer l’URL canonique et les liens `hreflang`.

## Intégrations facultatives

Activez les services dont vous avez besoin en renseignant leurs variables. Les réglages `features` dans [app.config.ts](packages/config/app.config.ts) permettent de les désactiver.

| Service | Variables à renseigner |
| --- | --- |
| Connexion Google | `GOOGLE_CLIENT_ID` et `GOOGLE_CLIENT_SECRET` dans Convex |
| Connexion GitHub | `GITHUB_CLIENT_ID` et `GITHUB_CLIENT_SECRET` dans Convex |
| Galerie d’images et avatars Cloudflare R2 | `R2_BUCKET`, `R2_ENDPOINT`, `R2_ACCESS_KEY_ID` et `R2_SECRET_ACCESS_KEY` dans Convex |
| Statistiques PostHog | `VITE_PUBLIC_POSTHOG_KEY` et `VITE_PUBLIC_POSTHOG_HOST` dans `apps/web/.env` |

Pour Google et GitHub, inscrivez l’URL de retour correspondant à l’adresse de l’application chez le fournisseur. En local, utilisez `http://localhost:3001/api/auth/callback/google` ou `http://localhost:3001/api/auth/callback/github`. [Configurer Google](https://better-auth.com/docs/authentication/google) · [Configurer GitHub](https://better-auth.com/docs/authentication/github)

Pour R2, créez un bucket privé par environnement et limitez les identifiants à ce bucket. Convex vérifie les fichiers reçus et génère des liens de lecture temporaires. Le starter accepte jusqu’à 50 images de 5 Mio chacune par compte en JPEG, PNG ou WebP, et accepte aussi le GIF pour les avatars. [Règles de validation](packages/backend/convex/lib/imagePolicy.ts) · [Liens signés R2](https://developers.cloudflare.com/r2/api/s3/presigned-urls/)

## Dépannage

| Ce que vous voyez | À vérifier |
| --- | --- |
| `CouldntReadCurrentDirectory` sur macOS ou une commande Bun inconnue | Vérifiez `bun --version` et le chemin de Bun avec `which -a bun`. Mettez Bun à jour si votre terminal utilise une ancienne installation. [Mettre Bun à jour](https://bun.com/docs/installation#upgrading) |
| `styleText is not a function` pendant la configuration | Vérifiez `node --version` dans le même terminal. Utilisez la version de Node.js indiquée dans les prérequis. |
| **Erreur de connexion** (**Connection error**) sur l’accueil | Vérifiez dans le terminal que Convex a démarré, puis que `VITE_CONVEX_URL` et `VITE_CONVEX_SITE_URL` correspondent au même déploiement. Redémarrez Vite après avoir modifié `apps/web/.env`. |
| `Missing or invalid Convex variables` | Ajoutez ou corrigez les variables indiquées dans **Settings → Environment Variables** du déploiement de développement. |
| L’import refuse des valeurs déjà présentes | Ajoutez les variables manquantes dans **Settings → Environment Variables** et conservez le secret de connexion en place. |
| Votre inscription ou votre connexion échoue avec une erreur d’origine | Vérifiez que l’adresse ouverte dans le navigateur est identique à `SITE_URL` dans Convex, port inclus. Si vous avez défini `BETTER_AUTH_URL`, vérifiez-la aussi. Si Vite ouvre un autre port, libérez le port `3001` ou adaptez les réglages. |
| L’email de vérification n’arrive pas | Vérifiez les indésirables et les journaux d’envoi dans Resend. Contrôlez `RESEND_API_KEY` et `EMAIL_FROM` dans Convex. Avec `onboarding@resend.dev`, utilisez l’adresse de votre compte Resend. Depuis [la page de renvoi](http://localhost:3001/verify-email), demandez un nouveau lien. |

### Configuration manuelle

1. Depuis la racine, lancez `bun run dev:setup` si vous devez créer ou sélectionner un déploiement Convex. Si la CLI cible déjà le bon déploiement, passez à l’étape suivante.
2. Copiez le [modèle frontend](apps/web/.env.example) vers `apps/web/.env`. Renseignez `VITE_CONVEX_URL` et `VITE_CONVEX_SITE_URL` avec les deux URL du déploiement. En local, `VITE_SITE_URL` peut rester vide ou valoir `http://localhost:3001`. Si vous utilisez `apps/web/.env.local`, vérifiez aussi les valeurs de ce fichier, qui sont prioritaires.
3. Dans **Settings → Environment Variables** de ce déploiement, définissez `SITE_URL` sur `http://localhost:3001`. Renseignez `RESEND_API_KEY` avec votre clé Resend et `EMAIL_FROM` avec l’adresse d’envoi. Pour `BETTER_AUTH_SECRET`, gardez le secret existant ou générez-en un avec la commande ci-dessous si le déploiement est vierge. [Modèle backend](packages/backend/.env.example)

```bash
bun -e 'console.log(require("node:crypto").randomBytes(32).toString("base64"))'
```

Reprenez à [l’étape de démarrage](#4-lancer-lapplication) après avoir configuré les quatre variables.

## Commandes utiles

Depuis la racine du projet.

| Commande | Effet |
| --- | --- |
| `bun run dev` | Lance Vite et synchronise le backend Convex. |
| `bun run dev:web` / `bun run dev:server` | Lance uniquement le frontend ou le backend. |
| `bun run check-types` | Vérifie les types TypeScript dans le projet. |
| `bun run --filter web test:auth` | Compile le site et teste les redirections de connexion et le choix de langue. |
| `bun test packages/backend/tests` | Vérifie les règles de validation des images et de limitation des requêtes. |
| `bun run build` | Compile le frontend pour la production. |
| `bun run start` | Lance le serveur de production après compilation. |

Pour publier l’application avec son propre nom de domaine et un déploiement Convex de production, suivez le [guide de déploiement](docs/deploiement.md).
