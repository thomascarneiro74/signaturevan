## Objectif
Mettre à jour la présentation des tarifs sur la page Location pour plus de clarté et ajuster les montants.

## Fichier concerné
`src/pages/Location.tsx`

## Modifications

### 1. Retirer "dès" devant les prix
- **Ligne 317** : `dès {season.price}` → `{season.price}`

### 2. Retirer "indicatif" (et ses déclinaisons)
- **Ligne 175** (SEO description) : `tarifs indicatifs` → `tarifs`
- **Ligne 319** : `par nuit · indicatif` → `par nuit`
- **Ligne 352** : `Les prix restent indicatifs :` → `Les prix sont confirmés :`

### 3. Nouvelle grille tarifaire
- **Ligne 72** (Basse saison) : `69 €` → `73 €`
- **Ligne 73** (Moyenne saison) : `89 €` → `83 €`
- **Ligne 74** (Haute saison) : `109 €` → `113 €`

### 4. Mettre à jour le JSON-LD (SEO)
- **Lignes 162-163** : mettre à jour `minPrice: 73` et `maxPrice: 113` pour refléter la nouvelle fourchette.