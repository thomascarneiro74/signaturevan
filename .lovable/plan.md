## Objectif
Transformer la page Location en mode "contact direct" : supprimer tous les liens et références à Yescapa et Wikicampers, ajouter une invitation claire à contacter Signature Van par mail ou téléphone pour réserver, et mentionner la réduction de 10% pour les partenaires CE.

## Fichier concerné
- `src/pages/Location.tsx`

## Modifications détaillées

### 1. Données — retirer les URLs plateformes
Dans le tableau `fleet`, supprimer les propriétés `yescapaUrl` et `wikicampersUrl` des deux objets van.

### 2. Hero / intro
Modifier le paragraphe d'intro (ligne ~206) pour retirer "réservation centralisée via Yescapa ou Wikicampers" et remplacer par une invitation au contact direct.

### 3. Cartes vans — remplacer les boutons plateformes par un bloc contact
Pour chaque van (dans la boucle `fleet.map`), supprimer les deux boutons "Réserver sur Yescapa" et "Réserver sur Wikicampers".

À la place, ajouter sous les spécifications techniques un bloc simple et visible :
```
Pour réserver ce van, contactez-nous directement :
📧 signature.van@gmail.com
📞 +33 7 60 42 18 04
```

### 4. Section Tarifs — mettre à jour le wording
- Modifier le titre secondaire "à confirmer sur les plateformes".
- Mettre à jour la mention en bas de section qui renvoie vers Yescapa/Wikicampers.

### 5. Section Inclus & avantages — retirer les refs plateformes
Modifier les textes du tableau `included` et `advantages` qui mentionnent "plateforme de réservation", "Yescapa ou Wikicampers", etc.

### 6. Ajouter la mention réduction CE 10%
Intégrer une ligne dans le tableau `included` ou dans un encart visible :
> "Partenaires CE : bénéficiez de 10% de réduction sur votre location."

### 7. Section "Plateformes partenaires" (bas de page)
Cette section entière (titre + texte + 2 cartes avec boutons Yescapa/Wikicampers) doit être supprimée ou transformée en section "Contact / Réserver" qui récapitule mail + téléphone pour les deux vans.

### 8. FAQ — mettre à jour la question plateforme
Modifier ou supprimer la question "Faut-il passer obligatoirement par une plateforme ?" et sa réponse qui indiquait "Oui, les réservations se font via Yescapa ou Wikicampers".

### 9. Nettoyage
Supprimer l'import `ArrowRight` si plus utilisé après les suppressions. Vérifier les imports restants.