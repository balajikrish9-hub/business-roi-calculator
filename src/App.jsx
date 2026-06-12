import { useState, useMemo, useRef, useCallback } from 'react';
import InputForm from './components/InputForm';
import Results from './components/Results';
import BenefitChart from './components/BenefitChart';
import { calculateTechROI } from './utils/calculations';
import { exportToPdf } from './utils/exportPdf';
import styles from './App.module.css';

const DEFAULTS = {
  projectCost: 150000,
  implementationCost: 25000,
  annualMaintenanceCost: 18000,
  fteCount: 10,
  avgAnnualSalary: 80000,
  efficiencyGainPct: 20,
  annualRevenueGain: 50000,
  taxRate: 21,
  periodYears: 3,
};

export default function App() {
  const [inputs, setInputs] = useState(DEFAULTS);
  const [isExporting, setIsExporting] = useState(false);
  const reportRef = useRef(null);

  const results = useMemo(() => calculateTechROI(inputs), [inputs]);

  const handleDownloadPdf = useCallback(async () => {
    if (!reportRef.current) return;
    setIsExporting(true);
    try {
      await exportToPdf(reportRef.current, inputs);
    } finally {
      setIsExporting(false);
    }
  }, [inputs]);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.badge}>Tech Investment ROI</div>
        <h1 className={styles.heading}>Business ROI Calculator</h1>
        <p className={styles.subheading}>
          Quantify the return on your technology investments — FTE savings, revenue uplift, payback & NPV.
        </p>
      </header>

      <main className={styles.layout}>
        {/* Left column — form */}
        <section className={styles.left}>
          <InputForm values={inputs} onChange={setInputs} />
        </section>

        {/* Right column — results + chart */}
        <section className={styles.right}>
          <div ref={reportRef}>
            <Results
              roiPercent={results.roiPercent}
              paybackMonths={results.paybackMonths}
              npv={results.npv}
              totalBenefit={results.totalBenefit}
              totalCost={results.totalCost}
              fteSavings={results.fteSavings}
            />
            <BenefitChart data={results.chartData} />
          </div>

          <button
            className={styles.pdfButton}
            onClick={handleDownloadPdf}
            disabled={isExporting}
          >
            {isExporting ? 'Generating PDF…' : 'Download PDF Report'}
          </button>
        </section>
      </main>
    </div>
  );
}
