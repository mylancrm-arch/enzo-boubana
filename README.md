# Tasty Crousty — Site vitrine & localisateur de restaurants

Site officiel frontend réalisé avec **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Motion** et **Lucide React**.

## Fonctionnalités

- **Présentation de marque** : section Hero immersive, concept éditorial, univers visuel.
- **Carte filtrable** : Crousty Original, Crousty Daily, Crousty Mixte, Tenders, Accompagnements, Sauces et Desserts. Aucun prix ni ingrédient officiel non vérifié n’est inventé.
- **Localisateur intelligent (Haversine + OpenStreetMap)** :
  - Recherche par ville, code postal ou adresse complète via **Nominatim** (mise en cache en mémoire, limitation de fréquence, aucun appel en frappe temps réel).
  - Géolocalisation GPS automatique via l’API du navigateur (HTTPS requis, aucune donnée conservée).
  - Calcul réel de distance orthodromique (**formule de Haversine**) pour classer tous les établissements par proximité exacte.
  - Exemples rapides autour de Lyon (Part-Dieu, Bellecour, Villeurbanne, Jean Macé).
  - Fiche détaillée avec carte OpenStreetMap intégrée, boutons **Appeler**, **Itinéraire** et **Commander sur Uber Eats** (désactivé proprement si l’URL n’est pas renseignée).
  - Gestion des cas limites : refus GPS, adresse introuvable, erreur réseau, établissement éloigné (> 50 km), données manquantes.
- **FAQ interactive**, modales **Mentions légales** et **Politique de confidentialité**.
- **SEO & Accessibilité** : balises Open Graph, Twitter Card, données structurées Schema.org (`WebSite` & `FAQPage`), navigation clavier, contrastes élevés.

## Installation et lancement

```bash
npm install
npm run dev
```

## Compilation de production

```bash
npm run build
```

Le build est généré dans le dossier `dist/`.

## Personnalisation des données

### 1. Ajouter vos restaurants officiels (`src/data/restaurants.js`)

Les entrées actuellement présentes autour de Lyon sont marquées `isDemo: true` avec des repères géographiques réels afin de démontrer le calcul Haversine. Aucun numéro de téléphone, horaire ou lien Uber Eats n’a été inventé.

Pour publier vos restaurants officiels, remplacez ou complétez le tableau `restaurants` :

```js
{
  id: 'lyon-part-dieu',
  name: 'Tasty Crousty — Lyon Part-Dieu',
  address: 'Adresse exacte vérifiée',
  city: 'Lyon',
  postalCode: '69003',
  latitude: 45.7606,
  longitude: 4.8594,
  phone: '04 XX XX XX XX',
  openingHours: 'Lun–Dim : XXhXX – XXhXX',
  uberEatsUrl: 'https://www.ubereats.com/fr/store/...',
  mapsUrl: 'https://www.openstreetmap.org/directions?to=45.7606%2C4.8594',
  isDemo: false,
}
```

### 2. Modifier la carte et les tarifs (`src/data/products.ts`)

Pour afficher un tarif confirmé, renseignez le champ `price` (ex. `10.9`). Laissez `null` tant que le tarif n’est pas confirmé.

### 3. Changer de fournisseur de géocodage (`src/services/geocoding.ts`)

Le service `geocodeAddress(query, provider)` accepte n’importe quelle implémentation respectant l’interface `GeocodingProvider`. Vous pouvez remplacer Nominatim ultérieurement sans modifier les composants UI.

## Déploiement sur Cloudflare Pages

1. Connectez ce dépôt à **Cloudflare Pages**.
2. Paramètres de build :
   - **Commande de build** : `npm run build`
   - **Répertoire de sortie** : `dist`
3. Le fichier `public/_redirects` assure la redirection SPA (`/* /index.html 200`).
4. Cloudflare Pages sert automatiquement le site en **HTTPS**, requis pour la géolocalisation navigateur.

## Note importante sur Uber Eats

Ce site n’intègre pas d’API Uber Eats privée : chaque établissement redirige vers sa propre URL Uber Eats vérifiée. La disponibilité effective de la livraison dépend ensuite de l’adresse renseignée par le client sur Uber Eats.
