import { useTranslation } from 'react-i18next';
import { GardenStyle } from '../types';
import AdvicePanel from './AdvicePanel';

export default function PDFExportSummary({ visualization, style, wishes, adviceData }: { visualization: string | null, style: GardenStyle, wishes: string, adviceData: { plants: string[], advice: string[] } }) {
  const { t } = useTranslation();
  return (
    <div 
      id="pdf-export-summary" 
      className="absolute -left-[9999px] p-8 w-[800px]"
      style={{
        color: '#000000',
        backgroundColor: '#ffffff'
      }}
    >
      <h2 className="text-3xl font-bold mb-6" style={{ color: '#064e3b' }}>{t('summary_title')}</h2>
      <div className="mb-6">
        <h3 className="font-semibold text-xl mb-1" style={{ color: '#065f46' }}>{t('summary_style')}</h3>
        <p style={{ color: '#334155' }}>{style}</p>
      </div>
      <div className="mb-6">
        <h3 className="font-semibold text-xl mb-1" style={{ color: '#065f46' }}>{t('summary_wishes')}</h3>
        <p style={{ color: '#334155' }}>{wishes}</p>
      </div>
      {visualization && (
        <div className="mb-6">
          <h3 className="font-semibold text-xl mb-2" style={{ color: '#065f46' }}>{t('summary_visualization')}</h3>
          <img src={visualization} alt="Generated Garden" className="w-full rounded-xl" />
        </div>
      )}
      {adviceData.plants.length > 0 && <AdvicePanel adviceData={adviceData} style={style} />}
    </div>
  );
}
