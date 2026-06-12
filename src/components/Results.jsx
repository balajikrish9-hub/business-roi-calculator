import styles from './Results.module.css';

const fmt = (n) =>
  new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(n);

const fmtCurrency = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

export default function Results({ roiPercent, paybackMonths, npv, totalBenefit, totalCost, fteSavings }) {
  const roiColor = roiPercent >= 0 ? styles.positive : styles.negative;

  const cards = [
    {
      label: 'ROI',
      value: `${roiPercent >= 0 ? '+' : ''}${roiPercent.toFixed(1)}%`,
      sub: 'Net return on total cost of ownership',
      highlight: true,
      color: roiColor,
    },
    {
      label: 'Payback Period',
      value: paybackMonths !== null ? `${paybackMonths} mo` : 'Beyond period',
      sub: 'Months to recover upfront investment',
    },
    {
      label: 'NPV (10% discount)',
      value: fmtCurrency(npv),
      sub: 'Net Present Value of cash flows',
      color: npv >= 0 ? styles.positive : styles.negative,
    },
    {
      label: 'Annual FTE Savings',
      value: fmtCurrency(fteSavings),
      sub: 'Labour cost saved per year',
    },
    {
      label: 'Total Benefit',
      value: fmtCurrency(totalBenefit),
      sub: 'Cumulative net benefit over period',
    },
    {
      label: 'Total Cost of Ownership',
      value: fmtCurrency(totalCost),
      sub: 'Upfront + all recurring costs',
    },
  ];

  return (
    <div className={styles.grid}>
      {cards.map((c) => (
        <div key={c.label} className={`${styles.card} ${c.highlight ? styles.featured : ''}`}>
          <span className={styles.cardLabel}>{c.label}</span>
          <span className={`${styles.cardValue} ${c.color || ''}`}>{c.value}</span>
          <span className={styles.cardSub}>{c.sub}</span>
        </div>
      ))}
    </div>
  );
}
