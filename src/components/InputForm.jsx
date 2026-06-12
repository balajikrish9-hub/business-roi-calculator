import styles from './InputForm.module.css';

const SECTIONS = [
  {
    label: 'Project Costs',
    fields: [
      { id: 'projectCost',           label: 'Total Project / Software Cost ($)', hint: 'Licences, subscriptions, build cost.', step: 1000, min: 0 },
      { id: 'implementationCost',    label: 'Implementation & Integration Cost ($)', hint: 'Consulting, migration, training.', step: 500, min: 0 },
      { id: 'annualMaintenanceCost', label: 'Annual Maintenance & Licence Fees ($)', hint: 'Recurring yearly cost post go-live.', step: 500, min: 0 },
    ],
  },
  {
    label: 'FTE Savings',
    fields: [
      { id: 'fteCount',        label: 'Number of FTEs Impacted', hint: 'Headcount whose time this tool saves.', step: 1, min: 0 },
      { id: 'avgAnnualSalary', label: 'Average Fully-Loaded Annual Salary per FTE ($)', hint: 'Include benefits & overheads.', step: 1000, min: 0 },
      { id: 'efficiencyGainPct', label: 'Efficiency Gain per FTE (%)', hint: '% of work time saved by this technology.', step: 1, min: 0, max: 100 },
    ],
  },
  {
    label: 'Revenue & Tax',
    fields: [
      { id: 'annualRevenueGain', label: 'Annual Revenue Uplift ($)', hint: 'Direct new revenue enabled by the tech.', step: 1000, min: 0 },
      { id: 'taxRate',           label: 'Tax Rate (%)', hint: 'Applied to net annual benefit.', step: 1, min: 0, max: 100 },
    ],
  },
];

export default function InputForm({ values, onChange }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'periodYears') {
      onChange({ ...values, periodYears: Math.max(1, Math.min(10, Number(value) || 1)) });
    } else {
      onChange({ ...values, [name]: value });
    }
  };

  return (
    <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
      <h2 className={styles.title}>Investment Parameters</h2>

      {SECTIONS.map((section) => (
        <div key={section.label} className={styles.section}>
          <span className={styles.sectionLabel}>{section.label}</span>
          {section.fields.map(({ id, label, hint, step, min, max }) => (
            <div key={id} className={styles.field}>
              <label htmlFor={id}>{label}</label>
              <input
                id={id}
                name={id}
                type="number"
                min={min ?? 0}
                max={max}
                step={step}
                value={values[id]}
                onChange={handleChange}
              />
              {hint && <span className={styles.hint}>{hint}</span>}
            </div>
          ))}
        </div>
      ))}

      {/* Projection Period slider */}
      <div className={styles.section}>
        <span className={styles.sectionLabel}>Projection Period</span>
        <div className={styles.field}>
          <label htmlFor="periodYears">
            Projection Period — <strong>{values.periodYears} year{values.periodYears !== 1 ? 's' : ''}</strong>
          </label>
          <input
            id="periodYears"
            name="periodYears"
            type="range"
            min="1"
            max="10"
            step="1"
            value={values.periodYears}
            onChange={handleChange}
            className={styles.slider}
          />
          <div className={styles.sliderTicks}>
            <span>1 yr</span>
            <span>10 yrs</span>
          </div>
        </div>
      </div>
    </form>
  );
}
