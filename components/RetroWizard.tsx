'use client';

import { useEffect, useRef, useState } from 'react';

const MAILTO =
  'mailto:contact@arnaudduthoit.fr?subject=' + encodeURIComponent('J’ai gagné un café (1.000.000ème visiteur)');

const QUESTIONS = [
  {
    title: 'Quelle est votre connexion Internet\u00a0?',
    choices: ['Modem 56K', 'Modem 56K, mais quelqu’un est au téléphone', 'Je suis venu avec une disquette'],
  },
  {
    title: 'Avez-vous rembobiné la cassette avant de la rendre\u00a0?',
    choices: ['Oui, au stylo Bic', 'Non, et j’assume', 'C’est quoi, une cassette\u00a0?'],
  },
];
const LAST_QUESTION = QUESTIONS.length;     // « Voulez-vous votre lot ? » (Oui / Non)
const RESULT = LAST_QUESTION + 1;

// Emplacements du bouton « Non » : aucun ne se chevauche ni ne recouvre « Oui » (en bas à gauche)
const SPOTS = [
  { left: '58%', top: 68 },
  { left: '72%', top: 0 },
  { left: '4%',  top: 0 },
  { left: '38%', top: 34 },
  { left: '74%', top: 34 },
  { left: '38%', top: 0 },
];
const TAUNTS = ['', 'Raté\u00a0!', 'Presque\u00a0!', 'Trop lent.', 'La souris est sale, non\u00a0?', 'Dernière chance…'];

const buttonCls =
  'min-w-20 px-3 py-1 text-[0.75rem] text-black bg-[#c0c0c0] cursor-pointer active:translate-y-px';
const raised = { border: '2px outset #fff' };

// Assistant façon Windows 98, ouvert par « CLIQUEZ ICI » dans la fausse pub du thème rétro
export default function RetroWizard({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef  = useRef<HTMLHeadingElement>(null);
  const [step, setStep]       = useState(0);
  const [answers, setAnswers] = useState<number[]>(QUESTIONS.map(() => 0));
  const [dodges, setDodges]   = useState(0);

  // Le <dialog> natif gère le fond inerte, la touche Échap et le retour du focus sur la pub
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  // À chaque étape, le focus va sur la question (lecteurs d'écran, clavier)
  useEffect(() => { titleRef.current?.focus(); }, [step]);

  const close = () => dialogRef.current?.close();
  const question = QUESTIONS[step];
  const surrendered = dodges >= SPOTS.length;  // « Non » abandonne et devient « Oui »

  // Clavier et tactile : pas de survol à esquiver, « Non » se transforme directement en « Oui »
  const onNoClick = () => (surrendered ? setStep(RESULT) : setDodges(SPOTS.length));

  const heading = (text: string) => (
    <h1 ref={titleRef} tabIndex={-1} className="text-[0.95rem] font-bold leading-tight text-[#000080] !outline-none">
      {text}
    </h1>
  );

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="retro-wizard-title"
      className="retro-wizard m-auto w-[27rem] max-w-[calc(100vw-2rem)] bg-[#c0c0c0] text-black p-0.5"
      style={{ border: '2px outset #fff', fontFamily: 'Tahoma, "MS Sans Serif", Arial, sans-serif' }}
    >
      <div
        className="flex items-center justify-between px-1.5 py-1 text-white text-[0.75rem] font-bold"
        style={{ background: 'linear-gradient(to right, #000080, #1084d0)' }}
      >
        <span id="retro-wizard-title">🎁 Assistant Remise du lot</span>
        <button
          type="button"
          onClick={close}
          aria-label="Fermer"
          className="w-5 h-5 bg-[#c0c0c0] text-black text-[0.65rem] font-black flex items-center justify-center leading-none cursor-pointer"
          style={raised}
        >✕</button>
      </div>

      <div className="flex">
        {/* Bandeau illustré, comme dans les assistants d'installation */}
        <div
          aria-hidden
          className="hidden sm:flex w-24 shrink-0 m-2 mr-0 items-center justify-center text-[2.75rem]"
          style={{ background: 'linear-gradient(#008080, #000080)', border: '2px inset #fff' }}
        >
          {step === RESULT ? '☕' : '🖥️'}
        </div>

        <div className="flex-1 min-w-0 p-4 h-56">
          {question && (
            <>
              <p className="text-[0.7rem] mb-2">Question {step + 1} sur {RESULT}</p>
              {heading(question.title)}
              <div role="radiogroup" aria-label={question.title} className="mt-4 space-y-2.5">
                {question.choices.map((choice, i) => (
                  <label key={choice} className="flex items-start gap-2 text-[0.8rem] leading-snug cursor-pointer">
                    <input
                      type="radio"
                      name={`retro-q${step}`}
                      className="mt-0.5 accent-[#000080]"
                      checked={answers[step] === i}
                      onChange={() => setAnswers(a => a.map((v, q) => (q === step ? i : v)))}
                    />
                    {choice}
                  </label>
                ))}
              </div>
            </>
          )}

          {step === LAST_QUESTION && (
            <>
              <p className="text-[0.7rem] mb-2">Question {RESULT} sur {RESULT}</p>
              {heading('Voulez-vous vraiment recevoir votre lot\u00a0?')}
              <p aria-live="polite" className="text-[0.75rem] h-5 mt-1.5 text-[#800000]">
                {surrendered ? 'Le bouton « Non » a changé d’avis.' : TAUNTS[dodges]}
              </p>
              <div className="relative h-[100px] mt-3">
                <button
                  type="button"
                  onClick={() => setStep(RESULT)}
                  className={`${buttonCls} absolute left-[4%] top-[68px] font-bold`}
                  style={raised}
                >Oui</button>
                <button
                  type="button"
                  onClick={onNoClick}
                  onPointerEnter={e => { if (e.pointerType === 'mouse' && !surrendered) setDodges(d => d + 1); }}
                  className={`${buttonCls} !min-w-14 absolute transition-[left,top] duration-100`}
                  style={{ ...raised, ...SPOTS[dodges % SPOTS.length] }}
                >{surrendered ? 'Oui' : 'Non'}</button>
              </div>
            </>
          )}

          {step === RESULT && (
            <>
              {heading('Félicitations\u00a0!')}
              <p className="text-[0.8rem] leading-snug mt-3">
                Le PC Pentium III est en rupture de stock depuis 1999. Nous vous remettons donc le lot de remplacement :
              </p>
              <p className="text-[1rem] font-bold my-3 text-center text-[#800000]">un café avec Arnaud</p>
              <p className="text-[0.7rem] leading-snug">Winamp 2.0 non fourni. Sucre en option.</p>
            </>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-2 mx-2 py-2.5" style={{ borderTop: '2px groove #fff' }}>
        {step > 0 && step < RESULT && (
          <button type="button" onClick={() => { setDodges(0); setStep(s => s - 1); }} className={buttonCls} style={raised}>
            &lt; Précédent
          </button>
        )}
        {question && (
          <button type="button" onClick={() => setStep(s => s + 1)} className={`${buttonCls} font-bold`} style={raised}>
            Suivant &gt;
          </button>
        )}
        {step === RESULT && (
          <a href={MAILTO} className={`${buttonCls} font-bold`} style={raised}>☕ Réclamer mon café</a>
        )}
        <button type="button" onClick={close} className={buttonCls} style={raised}>
          {step === RESULT ? 'Terminer' : 'Annuler'}
        </button>
      </div>
    </dialog>
  );
}
