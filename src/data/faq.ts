export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'how-to-order',
    question: 'Comment commander chez Tasty Crousty ?',
    answer:
      'Rendez-vous dans la section Nos restaurants, saisissez votre adresse ou utilisez la géolocalisation automatique pour afficher l’établissement le plus proche. Si le lien Uber Eats de cet établissement est renseigné, cliquez sur « Commander sur Uber Eats » pour accéder directement à sa page de commande.',
  },
  {
    id: 'how-to-find',
    question: 'Comment trouver le restaurant le plus proche ?',
    answer:
      'Le moteur de recherche accepte une ville, un code postal ou une adresse complète en France. Les coordonnées sont comparées à celles de chaque établissement via un calcul géographique réel (formule de Haversine), afin de classer les restaurants par distance exacte à vol d’oiseau.',
  },
  {
    id: 'how-geolocation-works',
    question: 'Comment fonctionne la géolocalisation ?',
    answer:
      'En cliquant sur « Me localiser automatiquement », votre navigateur vous demande votre autorisation (nécessite une connexion sécurisée HTTPS). Vos coordonnées GPS servent uniquement à calculer la distance vers les restaurants pendant votre visite : elles ne sont ni stockées ni envoyées à un serveur Tasty Crousty.',
  },
  {
    id: 'uber-eats-direct',
    question: 'Puis-je commander directement sur Uber Eats ?',
    answer:
      'Oui, dès lors que le restaurant sélectionné dispose d’une URL Uber Eats vérifiée dans notre catalogue. Ce site ne simule pas d’API Uber Eats : il vous redirige simplement vers la bonne fiche établissement. La disponibilité effective de la livraison dépend ensuite de votre adresse sur Uber Eats.',
  },
  {
    id: 'how-to-contact',
    question: 'Comment contacter un restaurant ?',
    answer:
      'Ouvrez la fiche du restaurant souhaité depuis la liste des résultats. Lorsque son numéro de téléphone est renseigné, un bouton « Appeler » permet de composer directement le numéro depuis un smartphone ou un ordinateur compatible.',
  },
  {
    id: 'opening-hours',
    question: 'Comment connaître les horaires ?',
    answer:
      'Les horaires vérifiés s’affichent dans la fiche détaillée de chaque restaurant sélectionné. Lorsqu’une fiche est en mode démonstration ou en attente de confirmation, cette information est explicitement signalée.',
  },
];
