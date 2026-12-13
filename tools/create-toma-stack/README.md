# create-toma-stack

Ce package génère un projet Toma Stack avec TanStack Start, Convex et Better Auth. Pour extraire le starter, il faut Node.js 22.22.2 ou plus récent et la commande `tar`. Utiliser Bun 1.4.5 pour l’installation du projet généré.

## Créer un projet

Après publication sur npm, choisir un nom de dossier disponible et lancer les commandes suivantes.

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

Une fois le nom choisi sur npm, publier l’archive testée depuis un compte autorisé à l’utiliser. Cette commande publie le package en accès public.

```bash
npm publish "$archive" --access public
```
