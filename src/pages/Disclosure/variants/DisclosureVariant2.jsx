import React from 'react';
import { schoolData } from '../../../data/schoolData';
import './DisclosureVariant2.css';
const d = schoolData.disclosure;
const DisclosureVariant2 = () => {
  return (
    <div className="v2-disc-container">
      <section className="v2-disc-hero"><h1>Mandatory Disclosure</h1><hr className="v2-divider" /></section>
      <main className="v2-disc-body">
        <p className="v2-disc-subtitle">As mandated by the Directorate of Matriculation Schools, Government of Tamil Nadu.</p>
        <table className="v2-disc-table">
          <thead><tr><th>Parameter</th><th>Details</th></tr></thead>
          <tbody>
            <tr><td>Registration No.</td><td>{d.registrationNo}</td></tr>
            <tr><td>DISE Code</td><td>{d.diseCode}</td></tr>
            <tr><td>Affiliation</td><td>{d.affiliationNo} — {d.affiliationStatus}</td></tr>
            <tr><td>Trust</td><td>{d.trustName} ({d.trustRegistration})</td></tr>
            <tr><td>Land Area</td><td>{d.landArea}</td></tr>
            <tr><td>Built-up Area</td><td>{d.builtUpArea}</td></tr>
            <tr><td>Classrooms</td><td>{d.classrooms}</td></tr>
            <tr><td>Laboratories</td><td>Phy: {d.labs.physics}, Chem: {d.labs.chemistry}, Bio: {d.labs.biology}, Comp: {d.labs.computer}</td></tr>
            <tr><td>Toilets</td><td>Boys: {d.toilets.boys}, Girls: {d.toilets.girls}, Staff: {d.toilets.staff}</td></tr>
            <tr><td>Drinking Water</td><td>{d.drinkingWater}</td></tr>
            <tr><td>Fire Safety</td><td>{d.fireSafety}</td></tr>
            <tr><td>Building Stability</td><td>{d.buildingStability}</td></tr>
            <tr><td>Total Staff</td><td>{d.staffSummary.total} (Teaching: {d.staffSummary.teaching}, Non-Teaching: {d.staffSummary.nonTeaching})</td></tr>
          </tbody>
        </table>
      </main>
    </div>
  );
};
export default DisclosureVariant2;
