import type { Metadata } from 'next';
import Link from 'next/link';
import ManageCookiesButton from '@/components/ManageCookiesButton';

export const metadata: Metadata = {
  title: 'Mentions légales et confidentialité — Arnaud Duthoit',
  description:
    'Mentions légales du site arnaudduthoit.fr (éditeur, hébergeur) et politique de confidentialité : mesure d’audience, cookies, données de contact et vos droits.',
  alternates: { canonical: '/mentions-legales' },
};

function Section({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-10 scroll-mt-8">
      <h2 className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-[#888] mb-4">
        <span className="text-[#4ade80] mr-2.5 normal-case tracking-normal">//</span>
        {title}
      </h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

const h3 = 'font-mono text-[0.78rem] font-bold text-[#e8e8e8] mt-5';
const link = 'underline underline-offset-[3px] text-[#e8e8e8] hover:text-white';

export default function MentionsLegales() {
  return (
    <main className="theme-modern min-h-screen bg-[#080808] text-[#b0b0b0] px-5 py-10 sm:px-10 lg:px-[8vw]">
      <div className="max-w-2xl font-mono text-[0.78rem] leading-relaxed">
        <Link href="/" className="font-mono text-[0.72rem] text-[#888] hover:text-white transition-colors">
          ← retour à l’accueil
        </Link>

        <h1 className="mt-8 font-mono text-[1.8rem] sm:text-[2.2rem] font-bold tracking-[-0.03em] text-white">
          Mentions légales
        </h1>
        <p className="mt-2 text-[#888]">Dernière mise à jour : 18 décembre 2026</p>

        <Section title="Éditeur du site">
          <p>
            Le site arnaudduthoit.fr est le site personnel d’Arnaud Duthoit, Aulnoye-Aymeries (59620), France.
            <br />
            Contact : <a href="mailto:contact@arnaudduthoit.fr" className={link}>contact@arnaudduthoit.fr</a>
          </p>
          <p>Directeur de la publication : Arnaud Duthoit.</p>
          <p>
            Ce site est un site personnel de présentation, sans activité commerciale : son éditeur ne vend ni ne
            facture aucune prestation en son nom (pas de numéro SIREN). Les projets présentés ont été réalisés au sein
            de l’agence{' '}
            <a href="https://canopea-webmarketing.fr" target="_blank" rel="noopener noreferrer" className={link}>
              Canopea - Agence de Com’
            <span className="sr-only"> (nouvel onglet)</span></a>
            , qui prend en charge les demandes de projet reçues par ce site.
          </p>
        </Section>

        <Section title="Hébergeur">
          <p>
            IONOS SARL
            <br />
            7, place de la Gare, BP 70109, 57201 Sarreguemines Cedex, France
            <br />
            Téléphone : 08 05 54 21 80 ·{' '}
            <a href="https://www.ionos.fr" target="_blank" rel="noopener noreferrer" className={link}>www.ionos.fr<span className="sr-only"> (nouvel onglet)</span></a>
          </p>
        </Section>

        <Section title="Propriété intellectuelle">
          <p>
            Les textes, le code et la mise en forme du site sont la propriété d’Arnaud Duthoit. Les captures d’écran
            des réalisations présentées dans la liste des projets reproduisent les sites des clients concernés, qui
            en restent propriétaires ; elles sont montrées à titre de référence.
          </p>
        </Section>

        <Section id="confidentialite" title="Confidentialité et cookies">
          <p>
            Responsable du traitement : Arnaud Duthoit (
            <a href="mailto:contact@arnaudduthoit.fr" className={link}>contact@arnaudduthoit.fr</a>). Le site ne
            comporte ni formulaire ni compte utilisateur : il collecte le moins de données possible.
          </p>
          <p>
            Finalités des traitements : mesurer l’audience du site (uniquement avec votre accord) et répondre aux
            messages que vous envoyez. Aucune donnée n’est utilisée à des fins publicitaires ni revendue.
          </p>

          <h3 className={h3}>Mesure d’audience (Google Analytics)</h3>
          <p>
            Avec votre accord seulement, le site utilise Google Analytics, chargé par Google Tag Manager, pour
            mesurer sa fréquentation (pages vues, provenance, type d’appareil). Ces outils déposent les cookies
            <code className="text-[#e8e8e8]"> _ga </code> et <code className="text-[#e8e8e8]">_ga_*</code>, conservés
            13 mois au plus. Les données sont traitées par Google Ireland Limited et peuvent être transférées aux
            États-Unis, dans le cadre du Data Privacy Framework UE–États-Unis.
          </p>
          <p>
            Si vous refusez, ou tant que vous n’avez pas choisi, aucun de ces outils n’est chargé. Votre choix est
            conservé 6 mois, puis redemandé. Vous pouvez le modifier à tout moment :{' '}
            <ManageCookiesButton className={`${link} cursor-pointer`} />.
          </p>

          <h3 className={h3}>Préférences d’affichage</h3>
          <p>
            Le thème choisi (sombre, clair, rétro), le fait d’avoir déjà vu l’animation d’accueil et votre choix sur
            les cookies sont enregistrés dans votre navigateur (stockage local). Ces informations ne sont jamais
            transmises et ne nécessitent pas de consentement.
          </p>

          <h3 className={h3}>Messages envoyés par e-mail</h3>
          <p>
            Les boutons de contact ouvrent votre messagerie vers contact@arnaudduthoit.fr. Les informations que vous
            envoyez servent uniquement à vous répondre ; elles sont conservées le temps de nos échanges, puis trois
            ans au plus après le dernier contact. Si votre demande porte sur un projet, elle est transmise à l’agence
            Canopea, qui le prendra en charge ; elles ne sont jamais cédées à des tiers à d’autres fins.
          </p>

          <h3 className={h3}>Vos droits</h3>
          <p>
            Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation et d’opposition sur vos
            données, ainsi que du droit de retirer votre consentement. Écrivez à{' '}
            <a href="mailto:contact@arnaudduthoit.fr" className={link}>contact@arnaudduthoit.fr</a>. Si vous estimez
            que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL (
            <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className={link}>www.cnil.fr<span className="sr-only"> (nouvel onglet)</span></a>).
          </p>
        </Section>

        <p className="mt-12">
          <Link href="/" className="font-mono text-[0.72rem] text-[#888] hover:text-white transition-colors">
            ← retour à l’accueil
          </Link>
        </p>
      </div>
    </main>
  );
}
