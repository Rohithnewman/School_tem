import React from 'react';
import { schoolData } from '../../../data/schoolData';
import { ShieldCheck } from 'lucide-react';
import './DisclosureVariant3.css';
const d = schoolData.disclosure;
const DisclosureVariant3 = () => {
  const items = [
    { label: "Registration", value: d.registrationNo }, { label: "DISE Code", value: d.diseCode },
    { label: "Affiliation", value: d.affiliationNo }, { label: "Status", value: d.affiliationStatus },
    { label: "Trust", value: d.trustName }, { label: "Land", value: d.landArea },
    { label: "Built-up", value: d.builtUpArea }, { label: "Classrooms", value: d.classrooms },
    { label: "Labs", value: `${d.labs.physics + d.labs.chemistry + d.labs.biology + d.labs.computer} Total` },
    { label: "Fire Safety", value: "NOC ✅" }, { label: "Building", value: "PWD Certified ✅" },
    { label: "Staff", value: d.staffSummary.total }
  ];
  return (
    <div className="v3-dyn-container">
      <main className="v3-dyn-disc-main">
        <header className="v3-dyn-disc-header"><ShieldCheck size={36} className="v3-disc-icon" /><h1>Public <span className="v3-highlight-coral">Disclosure</span></h1><p>Full transparency. Mandated by the State Board.</p></header>
        <div className="v3-disc-grid">
          {items.map((item, idx) => (
            <div key={idx} className="v3-disc-card"><span className="v3-disc-label">{item.label}</span><strong>{item.value}</strong></div>
          ))}
        </div>
      </main>
    </div>
  );
};
export default DisclosureVariant3;
