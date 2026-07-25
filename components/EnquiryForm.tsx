'use client';

export default function EnquiryForm() {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <input className="form-input" type="text" placeholder="Full Name" required />
      <input className="form-input" type="tel" placeholder="Enter 10 Digit Mobile No" />
      <input className="form-input" type="email" placeholder="Email" />
      <select className="form-input" defaultValue="">
        <option value="" disabled>Select Disease</option>
        {['Kidney','Knee Pain','Parkinson','Gallbladder','Cancer','Psoriasis','Diabetes',
          'Leucoderma','Fatty Liver','Arthritis','PCOD','Eczema','Acute Kidney Disease',
          'Chronic Kidney Disease','Nephrotic Syndrome','Polycystic Kidney Disease',
          'Creatinine','Proteinuria','Other'].map((d) => (
          <option key={d} value={d}>{d}</option>
        ))}
      </select>
      <textarea className="form-input" rows={2} placeholder="Describe Your Symptoms Here" style={{ resize: 'vertical' }} />
      <p className="form-get-best">Get Best Natural Treatment</p>
      <button type="submit" className="form-submit">Enquire Now</button>
    </form>
  );
}
