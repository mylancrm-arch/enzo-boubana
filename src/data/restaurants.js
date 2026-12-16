/**
 * Catalogue centralisé des établissements Tasty Crousty.
 *
 * IMPORTANT :
 * Les entrées ci-dessous sont des DONNÉES DE DÉMONSTRATION clairement identifiées
 * (`isDemo: true`) situées sur des repères géographiques réels de la métropole de Lyon
 * afin de démontrer le tri réel par distance (formule de Haversine).
 *
 * Aucune adresse officielle, aucun numéro de téléphone, aucun horaire ni aucun lien
 * Uber Eats n'a été inventé. Pour déployer le catalogue officiel :
 * 1. Remplacez ou complétez ce tableau avec vos établissements vérifiés.
 * 2. Passez `isDemo` à `false`.
 * 3. Renseignez `phone`, `openingHours` et l'URL spécifique `uberEatsUrl`.
 *    Si `uberEatsUrl` est vide, le bouton de commande est automatiquement désactivé.
 *    Si `phone` est vide, le bouton d'appel est automatiquement désactivé.
 *
 * @typedef {Object} Restaurant
 * @property {string} id - Identifiant unique (slug).
 * @property {string} name - Nom complet de l'établissement.
 * @property {string} address - Adresse postale ou secteur repère.
 * @property {string} city - Ville.
 * @property {string} postalCode - Code postal.
 * @property {number} latitude - Latitude décimale WGS84.
 * @property {number} longitude - Longitude décimale WGS84.
 * @property {string} phone - Numéro de téléphone (format français) ou "" si non renseigné.
 * @property {string} openingHours - Horaires vérifiés ou "" si non renseignés.
 * @property {string} uberEatsUrl - URL Uber Eats officielle du restaurant ou "" si non renseignée.
 * @property {string} mapsUrl - Lien d'itinéraire externe (OpenStreetMap / Google Maps).
 * @property {boolean} isDemo - Indique s'il s'agit d'une fiche de démonstration.
 */

/** @type {Restaurant[]} */
export const restaurants = [
  {
    id: 'lyon-part-dieu-demo',
    name: 'Tasty Crousty — Lyon Part-Dieu',
    address: 'Secteur Gare de Lyon Part-Dieu (fiche de démonstration)',
    city: 'Lyon',
    postalCode: '69003',
    latitude: 45.7606,
    longitude: 4.8594,
    phone: '',
    openingHours: '',
    uberEatsUrl: '',
    mapsUrl: 'https://www.openstreetmap.org/directions?to=45.7606%2C4.8594',
    isDemo: true,
  },
  {
    id: 'lyon-bellecour-demo',
    name: 'Tasty Crousty — Lyon Bellecour',
    address: 'Secteur Place Bellecour (fiche de démonstration)',
    city: 'Lyon',
    postalCode: '69002',
    latitude: 45.7578,
    longitude: 4.832,
    phone: '',
    openingHours: '',
    uberEatsUrl: '',
    mapsUrl: 'https://www.openstreetmap.org/directions?to=45.7578%2C4.8320',
    isDemo: true,
  },
  {
    id: 'lyon-jean-mace-demo',
    name: 'Tasty Crousty — Lyon Jean Macé',
    address: 'Secteur Place Jean Macé (fiche de démonstration)',
    city: 'Lyon',
    postalCode: '69007',
    latitude: 45.7458,
    longitude: 4.8424,
    phone: '',
    openingHours: '',
    uberEatsUrl: '',
    mapsUrl: 'https://www.openstreetmap.org/directions?to=45.7458%2C4.8424',
    isDemo: true,
  },
  {
    id: 'villeurbanne-gratte-ciel-demo',
    name: 'Tasty Crousty — Villeurbanne Gratte-Ciel',
    address: 'Secteur Avenue Henri Barbusse (fiche de démonstration)',
    city: 'Villeurbanne',
    postalCode: '69100',
    latitude: 45.7664,
    longitude: 4.8797,
    phone: '',
    openingHours: '',
    uberEatsUrl: '',
    mapsUrl: 'https://www.openstreetmap.org/directions?to=45.7664%2C4.8797',
    isDemo: true,
  },
  {
    id: 'venissieux-parilly-demo',
    name: 'Tasty Crousty — Vénissieux Parilly',
    address: 'Secteur Parilly (fiche de démonstration)',
    city: 'Vénissieux',
    postalCode: '69200',
    latitude: 45.7196,
    longitude: 4.8878,
    phone: '',
    openingHours: '',
    uberEatsUrl: '',
    mapsUrl: 'https://www.openstreetmap.org/directions?to=45.7196%2C4.8878',
    isDemo: true,
  },
];
