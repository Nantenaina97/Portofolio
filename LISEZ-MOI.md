# Portfolio — Mamy Nantenaina

Site statique (HTML / CSS / JavaScript), sans installation ni build.

## 1. Lancer le portfolio
- **Le plus simple** : double-cliquez sur `index.html`.
- **Avec un petit serveur local** (recommandé) :
  - Windows : double-cliquez sur `lancer.bat`, ou dans PowerShell : `python -m http.server 8080`
  - Linux / macOS : `bash lancer.sh`
  - Puis ouvrez http://localhost:8080

## 2. Personnaliser (fichier `js/data.js`)
1. `CONFIG.github` : votre pseudo GitHub (active les liens, les statistiques et le graphique de contributions).
2. `CONFIG.linkedin` : l'adresse de votre profil LinkedIn.
3. `CONFIG.formspree` : adresse de formulaire Formspree (facultatif ; sinon le formulaire ouvre votre messagerie).
4. `PROJECTS` : pour chaque projet, renseignez `gh` (lien du dépôt GitHub) et `demo` (lien de démo, facultatif).
5. Ajouter un projet : copiez un bloc `{id:…}` dans `PROJECTS`, avec un nouvel `id`.
6. Photo : placez `photo.jpg` dans `assets/` (la photo s'affiche automatiquement à la place des initiales).
7. CV : remplacez `assets/CV_Nantenaina.pdf` par votre CV corrigé (gardez le même nom).
8. Recommandations : complétez `REVIEWS`. Notes techniques : `NOTES`.

## 3. Mettre en ligne (GitHub Pages)
1. Créez un dépôt GitHub public (ex. `portfolio`) et envoyez-y tout le contenu du dossier.
2. Sur GitHub : Settings → Pages → Source : « Deploy from a branch » → branche `main`, dossier `/ (root)` → Save.
3. Après 1 à 2 minutes, le site est disponible sur `https://VOTRE-PSEUDO.github.io/portfolio/`.
4. Remplacez `VOTRE-UTILISATEUR` dans `robots.txt` et `sitemap.xml`.
Alternatives : Netlify ou Vercel (glissez-déposez le dossier).

## 4. Contenu du site
Accueil, À propos, Compétences, Projets (filtres, recherche, fenêtre de détail), Parcours, Services, GitHub, CV (aperçu et téléchargement), Notes techniques, Recommandations, Contact. Mode sombre / clair, bascule FR / EN, responsive, SEO de base (meta, Open Graph, JSON-LD, sitemap, robots, page 404).

## 5. Checklist avant publication
Liens GitHub testés · photo et CV à jour · orthographe · affichage sur téléphone · `VOTRE-UTILISATEUR` remplacé.
