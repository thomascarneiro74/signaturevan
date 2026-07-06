## Plan : nouveau visuel de fond de la page d'accueil

### Objectif
Remplacer la photo de fond actuelle du hero de la page d'accueil par l'image uploadée (vue depuis l'intérieur du van avec le plan de travail et le lac/montagnes en arrière-plan), et ajuster la lisibilité du texte en superposition.

### 1. Intégration de l'image
- Uploader l'image `location_van_amenagé_annecy_2.jpg` via `lovable-assets` dans le CDN Lovable.
- Créer le pointeur d'asset JSON correspondant dans `src/assets/` (par exemple `hero-van-2.jpg.asset.json`).
- Remplacer l'import de `hero-van.jpg` dans `src/components/sections/Hero.tsx` par l'import du pointeur asset.
- Mettre à jour le `src` de la balise `<img>` et l'attribut `alt` (ex. : « Vue panoramique sur le lac d'Annecy depuis l'intérieur d'un van aménagé Signature Van »).
- Conserver les dimensions affichées (largeur 100%, hauteur 100svh, object-cover) et l'animation Ken Burns.

### 2. Adaptation de la disposition pour la lisibilité
Le nouveau visuel présente des zones claires (plan de travail en bois, paysage lumineux) dans la partie basse-gauche où se trouvent actuellement le titre et les boutons. Le texte blanc/crème risque de manquer de contraste. Les ajustements suivants sont prévus :

- **Renforcer le dégradé de superposition** : rendre le dégradé `bg-gradient-hero` plus dense sur la partie basse et gauche, afin d'assurer un contraste suffisant sur les zones claires de l'image.
- **Ajouter une ombre portée sur le texte** : appliquer un `text-shadow` subtil au titre, au sous-titre et aux liens pour améliorer la lisibilité sans alourdir visuellement.
- **Positionner le contenu sur une zone plus sombre** : si nécessaire, décaler légèrement le bloc texte vers la gauche ou le bas pour l'ancrer sur les zones les plus sombres du van (piliers / intérieur).
- **Test de contraste** : vérifier que le texte reste lisible sur les versions mobile et desktop.

### 3. Fichiers concernés
- `src/components/sections/Hero.tsx` (import image, ajustements texte/dégradé)
- `src/assets/hero-van-2.jpg.asset.json` (pointeur CDN)
- Éventuellement `src/index.css` si un `text-shadow` utilitaire est ajouté

### 4. Validation
- Lancer la construction (`bun run build`) pour s'assurer que les imports et les références d'assets fonctionnent.
- Vérifier visuellement le rendu sur la preview, en particulier la lisibilité du titre et des boutons sur le nouveau visuel.