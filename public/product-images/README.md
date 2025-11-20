# Dossier `public/product-images`

Ce dossier contient les images de produits pour le site. Vous pouvez ajouter vos photos ici.

Convention recommandée de nommage (facile à associer aux produits) :

- Utiliser l'`id` du produit tel que défini dans `services/mockData.ts`.
- Exemple : pour le produit `prod-hugo-suit`, nommez l'image `prod-hugo-suit.jpg` ou `prod-hugo-suit-1.jpg`.

Si le site ne trouve pas d'image correspondante, il utilisera `placeholder-product.svg`.

Mise en place rapide :

1. Déposez vos images dans ce dossier.
2. Rafraîchissez la page, Next.js sert `public/*` automatiquement.

Astuce : pour plusieurs vues d'un produit, utilisez `prod-id-1.jpg`, `prod-id-2.jpg`, etc.
