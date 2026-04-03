import React from 'react';
import { schoolData } from '../../../data/schoolData';
import { Shield } from 'lucide-react';
import './DisclosureVariant1.css';

const d = schoolData.disclosure;
const DisclosureVariant1 = () => {
  return (
    <div className="v1-disc-container">
      <main className="v1-disc-main">
        <header className="v1-disc-header"><Shield size={32} className="v1-shield" /><h1>Mandatory Public Disclosure</h1><p>As required by the Tamil Nadu State Board of Matriculation Schools.</p></header>
        <div className="v1-disc-grid">
          <div className="v1-disc-section">
            <h2>School Identity</h2>
            <table><tbody>
              <tr><th>Registration No.</th><td>{d.registrationNo}</td></tr>
              <tr><th>DISE Code</th><td>{d.diseCode}</td></tr>
              <tr><th>Affiliation No.</th><td>{d.affiliationNo}</td></tr>
              <tr><th>Status</th><td>{d.affiliationStatus}</td></tr>
              <tr><th>Trust</th><td>{d.trustName}</td></tr>
              <tr><th>Trust Reg.</th><td>{d.trustRegistration}</td></tr>
            </tbody></table>
          </div>
          <div className="v1-disc-section">
            <h2>Infrastructure</h2>
            <table><tbody>
              <tr><th>Land Area</th><td>{d.landArea}</td></tr>
              <tr><th>Built-up Area</th><td>{d.builtUpArea}</td></tr>
              <tr><th>Classrooms</th><td>{d.classrooms}</td></tr>
              <tr><th>Labs</th><td>Physics: {d.labs.physics}, Chemistry: {d.labs.chemistry}, Biology: {d.labs.biology}, Computer: {d.labs.computer}</td></tr>
              <tr><th>Toilets</th><td>Boys: {d.toilets.boys}, Girls: {d.toilets.girls}, Staff: {d.toilets.staff}</td></tr>
              <tr><th>Drinking Water</th><td>{d.drinkingWater}</td></tr>
            </tbody></table>
          </div>
          <div className="v1-disc-section">
            <h2>Safety & Compliance</h2>
            <table><tbody>
              <tr><th>Fire Extinguishers</th><td>{d.fireExtinguishers}</td></tr>
              <tr><th>Building Stability</th><td>{d.buildingStability}</td></tr>
              <tr><th>Fire Safety NOC</th><td>{d.fireSafety}</td></tr>
            </tbody></table>
          </div>
          <div className="v1-disc-section">
            <h2>Staff Summary</h2>
            <table><tbody>
              <tr><th>Total Staff</th><td>{d.staffSummary.total}</td></tr>
              <tr><th>Teaching</th><td>{d.staffSummary.teaching}</td></tr>
              <tr><th>Non-Teaching</th><td>{d.staffSummary.nonTeaching}</td></tr>
              <tr><th>PGT / TGT / PRT</th><td>{d.staffSummary.pgt} / {d.staffSummary.tgt} / {d.staffSummary.prt}</td></tr>
            </tbody></table>
          </div>
        </div>
      </main>
    </div>
  );
};
export default DisclosureVariant1;
