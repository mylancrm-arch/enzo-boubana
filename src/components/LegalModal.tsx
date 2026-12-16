import { useEffect } from 'react';
import { X } from 'lucide-react';

export type LegalModalType = 'mentions' | 'confidentialite' | null;

interface LegalModalProps {
  type: LegalModalType;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!type) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [type, onClose]);

  if (!type) return null;

  const isMentions = type === 'mentions';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#111114] border border-white/15 rounded-lg p-6 sm:p-8 max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
          <h2
            id="legal-modal-title"
            className="font-display text-3xl font-bold text-[#F5F3EE]"
          >
            {isMentions ? 'Mentions légales' : 'Politique de confidentialité'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#B8B3A8] hover:text-[#F5F3EE] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#B8B3A8]">
          {isMentions ? (
            <>
              <p>
                <strong className="text-[#F5F3EE]">Éditeur du site :</strong>{' '}
                Informations légales de Tasty Crousty à compléter avant mise en
                production (raison sociale, forme juridique, adresse du siège social,
                numéro SIRET, directeur de la publication).
              </p>
              <p>
                <strong className="text-[#F5F3EE]">Hébergement :</strong> Compatible
                Cloudflare Pages. Les coordonnées exactes de l’hébergeur peuvent être
                renseignées ici lors du déploiement officiel.
              </p>
              <p>
                <strong className="text-[#F5F3EE]">Contenus et visuels :</strong> Les
                photographies culinaires présentées sont illustratives tant que les
                visuels officiels de la marque ne sont pas intégrés. Les établissements
                marqués comme démonstration servent exclusivement à illustrer le
                fonctionnement du localisateur géographique.
              </p>
              <p>
                <strong className="text-[#F5F3EE]">Liens externes :</strong> Les
                commandes en livraison s’effectuent directement sur Uber Eats via les
                liens spécifiques de chaque restaurant lorsqu’ils sont renseignés.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong className="text-[#F5F3EE]">Géolocalisation :</strong> Lorsque
                vous cliquez sur « Me localiser automatiquement », votre navigateur
                sollicite votre accord explicite. Vos coordonnées GPS ne sont utilisées
                que localement dans votre navigateur pour calculer la distance vers
                les restaurants via la formule de Haversine. Elles ne sont ni
                enregistrées ni conservées.
              </p>
              <p>
                <strong className="text-[#F5F3EE]">Recherche d’adresse :</strong> Les
                requêtes d’adresse saisies dans le localisateur sont transmises au
                service de géocodage OpenStreetMap Nominatim uniquement lors de la
                validation du formulaire afin d’obtenir les coordonnées nécessaires au
                calcul de proximité.
              </p>
              <p>
                <strong className="text-[#F5F3EE]">Cookies et traceurs :</strong> Ce
                site ne dépose aucun cookie publicitaire ni traceur d’analyse
                comportementale.
              </p>
              <p>
                <strong className="text-[#F5F3EE]">Contact :</strong> Ajoutez ici
                l’adresse e-mail officielle dédiée à la protection des données
                personnelles avant mise en ligne.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-md bg-[#F5B800] hover:bg-[#FFD13B] text-[#09090B] font-semibold text-sm transition-colors cursor-pointer"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
