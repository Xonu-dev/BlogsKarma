import Image from 'next/image';

export default function Footer() {
  return (
    <>
      {/* ── Footer 2 — Logo + Phones ── */}
      <footer id="footer2">
        <div className="footer2-inner">
          {/* Logo + brand */}
          <div className="footer2-logo">
            <Image
              src="https://www.karmaayurveda.com/assets/image/karma-ayurveda-logo.png"
              alt="Karma Ayurveda"
              width={130} height={60} unoptimized
              style={{ height: 60, width: 'auto' }}
            />
            <span>
              <strong>Karma Ayurveda</strong> is Registered TM &amp; a Brand by KRM Ayurveda Ltd.
            </span>
          </div>

          {/* Phone columns */}
          <div className="footer2-phones">
            <div className="footer-phone-col">
              <div className="ph-head">
                <i className="bi bi-phone" />
                <span>For UK Patients</span>
              </div>
              <Image
                src="https://www.karmaayurveda.com/assets/all-icon/uk.png"
                alt="UK" width={40} height={26} unoptimized
              />
              <a href="tel:+447822023160">+44 7822 023160</a>
            </div>

            <div className="footer-phone-col">
              <div className="ph-head">
                <i className="bi bi-phone" />
                <span>For Kidney Diseases</span>
              </div>
              <Image
                src="https://www.karmaayurveda.com/assets/all-icon/usa.png"
                alt="USA" width={40} height={26} unoptimized
              />
              <a href="tel:+19298008690">+1 929-800-8690</a>
            </div>

            <div className="footer-phone-col">
              <div className="ph-head">
                <i className="bi bi-phone" />
                <span>For Liver Diseases</span>
              </div>
              <Image
                src="https://www.karmaayurveda.com/assets/all-icon/usa.png"
                alt="USA" width={40} height={26} unoptimized
              />
              <a href="tel:+16075580155">+1 607-558-0155</a>
            </div>

            {/* NABH + FDA certs */}
            <div className="footer-phone-col" style={{ borderColor: '#e9ecef' }}>
              <Image
                src="https://www.karmaayurveda.com/assets/image/NABH.png"
                alt="NABH" width={55} height={55} unoptimized
              />
              <span style={{ fontSize: 11, color: '#555', textAlign: 'center', lineHeight: 1.4, marginTop: 4 }}>
                Certificate no- AH-2023-0186<br />JAN 05, 2026 – JAN 04, 2029
              </span>
            </div>

            <div className="footer-phone-col" style={{ borderColor: '#e9ecef' }}>
              <Image
                src="https://www.karmaayurveda.com/assets/image/fda.png"
                alt="US FDA" width={55} height={55} unoptimized
              />
              <span style={{ fontSize: 11, color: '#555', textAlign: 'center', lineHeight: 1.4, marginTop: 4 }}>
                US FDA Reg. No.:<br />14568299376
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* ── Footer — Copyright ── */}
      <footer id="footer">
        <div style={{ maxWidth: 1140, margin: '0 auto', padding: '0 15px' }}>
          &copy; Copyright{' '}
          <strong>
            {new Date().getFullYear()} <span>Karma Ayurveda</span>
          </strong>
          . All Rights Reserved
        </div>
      </footer>
    </>
  );
}
