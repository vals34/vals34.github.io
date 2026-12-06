# Site vitrine — Mahery Valisoa RANDRIARIMALALA

Site statique de l'activité freelance (conseil en informatique et business), publié avec GitHub Pages à la racine de la branche `main`.

Adresse prévue : <https://vals34.github.io>

Aucun outil de build, aucun framework, aucun traceur. Les fichiers servis sont `index.html`, `styles.css`, `script.js`, `favicon.svg`, `og.png` et `404.html`.

## Prévisualiser en local

Depuis ce dossier :

```bash
python3 -m http.server 8080
```

Ouvrir <http://127.0.0.1:8080/>. Un serveur local est nécessaire pour que les chemins et la page 404 se comportent comme sur GitHub Pages.

## Publication

Dans le dépôt GitHub : **Settings → Pages → Build and deployment → Deploy from a branch**.

- Branch : `main`
- Folder : `/ (root)`

Le fichier `.nojekyll` empêche Jekyll de transformer le site. Après la mise en ligne, le site répond à <https://vals34.github.io>.

## Modifier les textes

La langue par défaut est le français. Le bouton **FR / EN** dans l'en-tête (et l'adresse `?lang=en` ou `?lang=fr`) affiche l'autre langue. Le choix est mémorisé dans le navigateur.

1. **Français et anglais affichés avec JavaScript** — éditer l'objet `I18N` dans [`script.js`](script.js). Chaque clé existe en `fr` et en `en`. Garder les deux jeux de clés identiques.
2. **Français sans JavaScript** — le même texte français est recopié dans [`index.html`](index.html), sur les éléments `data-i18n`. Après une modification de `I18N.fr`, recopier la phrase au même endroit dans `index.html`.
3. Ne pas inventer de clients, de témoignages, de chiffres ou de certifications.

Le titre professionnel affiché sous le nom reste en anglais dans les deux langues : `Freelance IT & Business Consultant`.

## Liens Fiverr et ComeUp

En haut de [`index.html`](index.html), dans `window.SITE_CONFIG` :

```js
window.SITE_CONFIG = {
  fiverrUrl: "TODO", // TODO: https://www.fiverr.com/votre-profil
  comeupUrl: "TODO"  // TODO: https://comeup.com/fr/profile/votre-profil
};
```

Remplacer `TODO` par l'URL complète du profil (`https://…`). Tant que la valeur contient `TODO`, ou n'est pas une URL `http` / `https`, la page n'affiche pas de lien. Le texte décrit quand même le canal (Fiverr, ComeUp, direct).

## E-mail, GitHub, lieu

- E-mail : `vals99571@gmail.com`, dans les liens `mailto:` de `index.html` (hero, mission en direct, contact).
- GitHub : <https://github.com/vals34>, dans la section contact.
- Lieu affiché : Antananarivo, Madagascar.

Ne pas ajouter de numéro de téléphone, d'adresse postale, ni de script tiers (analytique, pixel, police distante, chat).

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `index.html` | Page, configuration des profils, balises sociales |
| `styles.css` | Mise en page |
| `script.js` | Langues, année, liens de profil |
| `favicon.svg` | Monogramme V |
| `og.png` | Image de partage (1200×630) |
| `404.html` | Page inconnue |
| `.nojekyll` | Publication GitHub Pages sans Jekyll |

## English

Static one-page site for an independent IT and business consultancy in Antananarivo. French is the default. Use the header **FR / EN** switch, or `?lang=en`.

- Edit both languages in `script.js` (`I18N.fr` and `I18N.en`).
- Keep the French sentences in `index.html` identical to `I18N.fr` (they show when JavaScript is off).
- Set real Fiverr and ComeUp profile URLs in the `SITE_CONFIG` block at the top of `index.html`. Values that still say `TODO` are not rendered as links.
- Do not add a phone number, a street address, trackers, invented clients, testimonials, metrics, or certifications.
- Publish with GitHub Pages from the `main` branch, folder `/ (root)`.
