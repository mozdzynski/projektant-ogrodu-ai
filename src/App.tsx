/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { GardenStyle } from './types';
import { generateGardenImage, getPlantAdvice } from './services/geminiService';
import GardenUploader from './components/GardenUploader';
import StyleSelector from './components/StyleSelector';
import VisualizationPanel from './components/VisualizationPanel';
import AdvicePanel from './components/AdvicePanel';
import GeneratingOverlay from './components/GeneratingOverlay';
import PDFExportSummary from './components/PDFExportSummary';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function App() {
  const { t, i18n } = useTranslation();
  const [image, setImage] = useState<string | null>(null);
  const [style, setStyle] = useState<GardenStyle>('Nowoczesny');
  const [wishes, setWishes] = useState('');
  const [generated, setGenerated] = useState<string | null>(null);
  const [adviceData, setAdviceData] = useState<{ plants: string[], advice: string[] }>({ plants: [], advice: [] });
  const [loading, setLoading] = useState(false);
  const [adviceLoading, setAdviceLoading] = useState(false);
  const [hasKey, setHasKey] = useState(false);

  useEffect(() => {
    window.aistudio.hasSelectedApiKey().then(setHasKey);
  }, []);

  const handleUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => setImage(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleGenerate = async () => {
    if (!image) return;
    
    // Ensure key is selected
    if (!(await window.aistudio.hasSelectedApiKey())) {
      await window.aistudio.openSelectKey();
      setHasKey(true); // Assume success
    }

    setLoading(true);
    try {
      const gen = await generateGardenImage(wishes, style, image.split(',')[1], 'image/jpeg');
      setGenerated(gen);
    } catch (e) {
      console.error(e);
      // If permission denied, reset key state
      if (e instanceof Error && e.message.includes('PERMISSION_DENIED')) {
        setHasKey(false);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGetAdvice = async () => {
    setAdviceLoading(true);
    try {
      const adv = await getPlantAdvice(style, wishes, i18n.language);
      setAdviceData(adv);
    } catch (e) {
      console.error(e);
    } finally {
      setAdviceLoading(false);
    }
  };

  const exportPDF = async () => {
    const element = document.getElementById('pdf-export-summary');
    if (!element) return;
    
    try {
      // Allow images to render
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const canvas = await html2canvas(element, { useCORS: true, scale: 2 });
      
      const imgData = canvas.toDataURL('image/png');
      
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      // html2canvas scale is 2, so divide by 2 to get CSS pixels
      const imgWidth = canvas.width / 2;
      const imgHeight = canvas.height / 2;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth * ratio, imgHeight * ratio);
      pdf.save('garden_design.pdf');
    } catch (error) {
      console.error("PDF export failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <PDFExportSummary visualization={generated} style={style} wishes={wishes} adviceData={adviceData} />
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-emerald-900">{t('title')}</h1>
        <div className="space-x-2">
          <button onClick={() => i18n.changeLanguage('pl')} className="px-3 py-1 bg-white rounded border">PL</button>
          <button onClick={() => i18n.changeLanguage('en')} className="px-3 py-1 bg-white rounded border">EN</button>
        </div>
      </div>
      {!hasKey && (
        <button 
          onClick={() => window.aistudio.openSelectKey().then(() => setHasKey(true))}
          className="mb-8 px-6 py-3 bg-red-600 text-white rounded-xl font-bold"
        >
          Wybierz klucz API, aby kontynuować
        </button>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <GardenUploader onUpload={handleUpload} />
          <div className="space-y-2">
            <label className="font-medium text-slate-700">{t('style_label')}</label>
            <StyleSelector selected={style} onSelect={setStyle} />
          </div>
          <textarea
            value={wishes}
            onChange={(e) => setWishes(e.target.value)}
            className="w-full p-4 rounded-xl border border-slate-200"
            placeholder={t('wishes_placeholder')}
          />
          <button
            onClick={handleGenerate}
            disabled={loading || !image}
            className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 disabled:opacity-50"
          >
            {loading ? t('generating') : t('generate_viz')}
          </button>
          <button
            onClick={handleGetAdvice}
            disabled={adviceLoading}
            className="w-full py-4 bg-emerald-800 text-white rounded-xl font-bold hover:bg-emerald-900 disabled:opacity-50"
          >
            {adviceLoading ? t('generating_advice') : t('generate_advice')}
          </button>
        </div>
        <div className="space-y-6 relative">
          {loading && <GeneratingOverlay />}
          <VisualizationPanel before={image} after={generated} />
          {adviceData.plants.length > 0 && <AdvicePanel adviceData={adviceData} style={style} />}
          {generated && (
            <button onClick={exportPDF} className="w-full py-4 bg-slate-800 text-white rounded-xl font-bold">
              {t('export_pdf')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
