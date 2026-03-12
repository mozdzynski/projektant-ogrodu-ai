import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function VisualizationPanel({ before, after }: { before: string | null, after: string | null }) {
  const { t } = useTranslation();
  const [showAfter, setShowAfter] = useState(false);

  return (
    <div className="relative w-full h-96 bg-slate-200 rounded-2xl overflow-hidden shadow-inner">
      {before && (
        <img src={showAfter ? (after || before) : before} className="w-full h-full object-cover" alt="Garden" />
      )}
      <button
        onClick={() => setShowAfter(!showAfter)}
        className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full font-medium"
      >
        {showAfter ? t('show_before') : t('show_after')}
      </button>
    </div>
  );
}
