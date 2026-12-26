import React, { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

export interface SimulatorSelection {
  service: string;
  surface: number;
  priority: string;
  sector: string;
  summary: string;
}

interface SimulatorProps {
  onApplyToContact: (selection: SimulatorSelection) => void;
}

const SERVICE_OPTIONS = [
  { id: 'marquage', label: 'Marquage au sol industriel', contactValue: 'Marquage au sol industriel' },
  { id: 'signaletique', label: 'Signalétique professionnelle', contactValue: 'Signalétique industrielle et professionnelle' },
  { id: 'plans', label: 'Plan de circulation et flux', contactValue: 'Plans de circulation et organisation des flux' },
  { id: 'complet', label: 'Démarche combinée (étude + déploiement)', contactValue: 'Démarche globale (plan, marquage et signalétique)' },
];

const PRIORITY_OPTIONS = [
  { id: 'securite', label: 'Séparer piétons et engins' },
  { id: 'stockage', label: 'Clarifier allées et zones de stockage' },
  { id: 'orientation', label: 'Améliorer l’orientation et les consignes' },
  { id: 'audit', label: 'Préparer une revue HSE / QHSE' },
];

const SECTOR_OPTIONS = [
  'Industrie / atelier de production',
  'Entrepôt logistique / distribution',
  'Automobile / équipementier',
  'Agroalimentaire / pharmaceutique / chimie',
  'Bâtiment technique / espace professionnel',
];

function getScopeBracket(surface: number): { label: string; approach: string } {
  if (surface <= 1500) {
    return {
      label: 'Zone ciblée',
      approach: 'Un cadrage rapide sur plan ou visite ciblée permet de définir les priorités d’implantation et de phasage.',
    };
  }
  if (surface <= 6000) {
    return {
      label: 'Site de taille intermédiaire',
      approach: 'Un relevé des parcours clés et un zonage structuré facilitent un déploiement progressif sans perturber l’activité.',
    };
  }
  return {
    label: 'Plateforme ou grand site',
    approach: 'Une étude globale de circulation par secteurs et un phasage coordonné avec l’exploitation sont généralement recommandés.',
  };
}

export const Simulator: React.FC<SimulatorProps> = ({ onApplyToContact }) => {
  const [serviceId, setServiceId] = useState('complet');
  const [surface, setSurface] = useState(2500);
  const [priorityId, setPriorityId] = useState('securite');
  const [sector, setSector] = useState(SECTOR_OPTIONS[1]);
  const [hasInteracted, setHasInteracted] = useState(false);

  const markStarted = () => {
    if (!hasInteracted) {
      setHasInteracted(true);
      trackEvent('simulator_start', { component: 'orientation_simulator' }, 'sim_start');
    }
  };

  const selectedService = SERVICE_OPTIONS.find((s) => s.id === serviceId) || SERVICE_OPTIONS[3];
  const selectedPriority = PRIORITY_OPTIONS.find((p) => p.id === priorityId) || PRIORITY_OPTIONS[0];
  const scope = useMemo(() => getScopeBracket(surface), [surface]);

  const deliverables = useMemo(() => {
    const items: string[] = [];
    if (serviceId === 'plans' || serviceId === 'complet') {
      items.push('Cartographie des déplacements piétons, engins et points de croisement');
      items.push('Plan de circulation structuré pour validation interne');
    }
    if (serviceId === 'marquage' || serviceId === 'complet') {
      items.push('Relevé des zones à matérialiser (allées, cheminements, stockage, quais)');
      items.push('Validation technique du support et du phasage d’intervention');
    }
    if (serviceId === 'signaletique' || serviceId === 'complet') {
      items.push('Inventaire des panneaux d’orientation, d’identification et de consignes');
      items.push('Définition des implantations et distances de lecture sur site');
    }
    return items;
  }, [serviceId]);

  const handleReset = () => {
    setServiceId('complet');
    setSurface(2500);
    setPriorityId('securite');
    setSector(SECTOR_OPTIONS[1]);
  };

  const handleApply = () => {
    const summary = `Orientation souhaitée : ${selectedService.label}. Secteur : ${sector}. Surface indicative : environ ${surface.toLocaleString('fr-FR')} m² (${scope.label}). Priorité : ${selectedPriority.label}.`;
    trackEvent('simulator_complete', {
      service_type: serviceId,
      surface_bracket: scope.label,
      priority: priorityId,
    });
    onApplyToContact({
      service: selectedService.contactValue,
      surface,
      priority: selectedPriority.label,
      sector,
      summary,
    });
  };

  return (
    <div className="rounded-2xl border border-[#142737]/12 bg-[#FFFFFF] p-6 sm:p-8 lg:p-10">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-7 lg:col-span-7">
          <fieldset>
            <legend className="text-xs font-semibold tracking-[0.1em] text-[#A64A1D] uppercase">
              01. Nature principale du besoin
            </legend>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {SERVICE_OPTIONS.map((option) => {
                const active = serviceId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      markStarted();
                      setServiceId(option.id);
                    }}
                    className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                      active
                        ? 'border-[#142737] bg-[#142737] text-[#F7F6F1]'
                        : 'border-[#142737]/15 bg-[#F7F6F1]/60 text-[#142737] hover:border-[#142737]/40'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div>
            <div className="flex items-baseline justify-between gap-4">
              <label
                htmlFor="sim-surface"
                className="text-xs font-semibold tracking-[0.1em] text-[#A64A1D] uppercase"
              >
                02. Surface indicative concernée
              </label>
              <output
                htmlFor="sim-surface"
                className="tabular-nums font-['Manrope'] text-lg font-bold text-[#142737]"
              >
                {surface >= 20000 ? '20 000 m² et +' : `${surface.toLocaleString('fr-FR')} m²`}
              </output>
            </div>
            <input
              id="sim-surface"
              type="range"
              min={500}
              max={20000}
              step={500}
              value={surface}
              onChange={(e) => {
                markStarted();
                setSurface(Number(e.target.value));
              }}
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#EEECE5] accent-[#A64A1D]"
            />
            <p className="mt-2 text-xs leading-relaxed text-[#58656E]">La valeur affichée au départ est un exemple modifiable : ajustez-la selon la surface réelle de votre site.</p>
            <div className="mt-1.5 flex justify-between text-xs text-[#142737]/72 tabular-nums">
              <span>500 m²</span>
              <span>10 000 m²</span>
              <span>20 000 m²+</span>
            </div>
          </div>

          <fieldset>
            <legend className="text-xs font-semibold tracking-[0.1em] text-[#A64A1D] uppercase">
              03. Enjeu prioritaire
            </legend>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {PRIORITY_OPTIONS.map((option) => {
                const active = priorityId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      markStarted();
                      setPriorityId(option.id);
                    }}
                    className={`rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                      active
                        ? 'border-[#A64A1D] bg-[#A64A1D]/8 font-medium text-[#142737]'
                        : 'border-[#142737]/15 bg-[#FFFFFF] text-[#142737]/85 hover:border-[#142737]/35'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label
              htmlFor="sim-sector"
              className="block text-xs font-semibold tracking-[0.1em] text-[#A64A1D] uppercase"
            >
              04. Environnement d’activité
            </label>
            <select
              id="sim-sector"
              value={sector}
              onChange={(e) => {
                markStarted();
                setSector(e.target.value);
              }}
              className="mt-2.5 w-full rounded-xl border border-[#142737]/20 bg-[#F7F6F1]/60 px-4 py-3 text-sm text-[#142737] focus:border-[#A64A1D] focus:outline-none"
            >
              {SECTOR_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl bg-[#142737] p-6 text-[#F7F6F1] sm:p-7 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-[#D98148] uppercase">
              Synthèse indicative
            </p>
            <h3 className="mt-2 font-['Manrope'] text-xl font-bold leading-snug text-[#F7F6F1]">
              {scope.label}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#EEECE5]/80">{scope.approach}</p>

            <div className="my-6 h-px bg-[#EEECE5]/15" />

            <p className="text-xs font-semibold tracking-[0.1em] text-[#EEECE5]/75 uppercase">
              Points clés à aborder lors de l’étude
            </p>
            <ul className="mt-3 space-y-2.5 text-sm text-[#EEECE5]/90">
              {deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D98148]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-xs leading-relaxed text-[#EEECE5]/75">
              Outil d’orientation uniquement : aucun tarif ni délai n’est calculé automatiquement.
              Toute proposition est établie après qualification du site et de ses contraintes.
            </p>
          </div>

          <div className="mt-7 flex flex-col gap-3">
            <button
              type="button"
              onClick={handleApply}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#D98148] px-5 py-3 text-sm font-semibold text-[#111820] transition-colors hover:bg-[#F7F6F1]"
            >
              Transmettre ces éléments au formulaire
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg border border-[#EEECE5]/20 px-4 py-3 text-xs font-medium text-[#EEECE5]/80 transition-colors hover:bg-[#EEECE5]/10 hover:text-[#F7F6F1]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Réinitialiser la sélection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
