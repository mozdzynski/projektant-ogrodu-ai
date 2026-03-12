import { useTranslation } from 'react-i18next';

export default function AdvicePanel({ adviceData, style }: { adviceData: { plants: string[], advice: string[] }, style: string }) {
  const { t } = useTranslation();
  return (
    <div className="p-6 rounded-2xl shadow-sm" style={{ color: '#000000', backgroundColor: '#ffffff', border: '1px solid #e2e8f0' }}>
      <h3 className="font-semibold text-xl mb-4" style={{ color: '#064e3b' }}>{t('expert_advice', { style })}</h3>
      
      <h4 className="font-semibold text-lg mb-2" style={{ color: '#065f46' }}>{t('suggested_plants')}</h4>
      <ul className="list-disc list-inside space-y-1 mb-4" style={{ color: '#475569' }}>
        {adviceData.plants.map((plant, i) => <li key={i}>{plant}</li>)}
      </ul>

      <h4 className="font-semibold text-lg mb-2" style={{ color: '#065f46' }}>{t('ai_advice')}</h4>
      <ul className="list-disc list-inside space-y-1" style={{ color: '#475569' }}>
        {adviceData.advice.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    </div>
  );
}
