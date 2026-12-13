# create-toma-stack

Ce package génère un projet Toma Stack avec TanStack Start, Convex et Better Auth. Utiliser Node.js 22.22.2 ou plus récent avec npm et la commande `tar` pour créer le projet, puis Bun 1.4.5 pour installer ses dépendances.

## Créer un projet

Remplacer `mon-projet` par un nom de dossier disponible et lancer les commandes suivantes.

```bash
npm create toma-stack@latest mon-projet
cd mon-projet
bun install
bun run setup
```

Le `README.md` du projet explique comment configurer Convex et démarrer l’application.

## Préparer une version npm

Depuis la racine du dépôt source, committer les changements du starter et renseigner la version à publier dans `tools/create-toma-stack/package.json`. `npm pack` embarque les fichiers du commit `HEAD`, dont `bun.lock`, les `.gitignore` et les modèles `.env.example`. La configuration locale ignorée par Git reste dans le dépôt de travail.

```bash
cd tools/create-toma-stack
npm pack
```

Tester l’archive produite dans un nouveau dossier. Adapter le numéro de version au fichier affiché par `npm pack`.

```bash
archive="$PWD/create-toma-stack-0.1.0.tgz"
cd "$(mktemp -d)"
npm exec --yes --package="$archive" -- create-toma-stack essai-toma-stack
```

Depuis un compte disposant des droits de publication sur `create-toma-stack`, publier l’archive testée en accès public.

```bash
npm publish "$archive" --access public
```
