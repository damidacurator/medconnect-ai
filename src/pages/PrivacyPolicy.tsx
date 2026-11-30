import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  ArrowLeft,
  Printer,
  Search,
  CheckCircle2,
  Lock,
  UserCheck,
  FileText,
  Clock,
  Eye,
  Database,
  Building2,
  AlertCircle
} from 'lucide-react';

export function PrivacyPolicy() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const lastUpdated = 'November 30, 2026';
  const effectiveDate = 'November 30, 2026';
  const version = 'v2.4 - Sovereign Health Privacy Edition';

  const handlePrint = () => {
    window.print();
  };

  const sections = [
    {
      id: 'commitment',
      title: '1. Executive Privacy Commitment & Statutory Framework',
      icon: ShieldCheck,
      content: `At MedConnect AI (operated by Vitalia Health Technologies Ltd., "MedConnect", "we", "us", or "our"), we hold the sanctity, confidentiality, and sovereign privacy of your Protected Health Information (PHI) and Personally Identifiable Information (PII) as our highest institutional mandate.

This Clinical Privacy Policy ("Policy") sets forth our rigorous standards for the collection, encryption, transmission, access control, and statutory archiving of patient medical records.

This Policy strictly complies with:
• The Nigeria Data Protection Act 2023 (NDPA) and Nigeria Data Protection Regulation (NDPR);
• The Health Insurance Portability and Accountability Act of 1996 (HIPAA) Security and Privacy Rules (45 CFR Parts 160 and 164);
• The General Data Protection Regulation (GDPR - Regulation (EU) 2016/679);
• The statutory Code of Medical Ethics and clinical confidentiality directives established by the Medical and Dental Council of Nigeria (MDCN) and international medical licensing boards.`
    },
    {
      id: 'data-controller',
      title: '2. Data Controller & Data Protection Officer (DPO)',
      icon: Building2,
      content: `1. Data Controller: Vitalia Health Technologies Ltd. serves as the designated Data Controller regarding user authentication, platform infrastructure, and access credential security.
2. Clinical Data Custody: In the context of Electronic Medical Records (EMR), attending healthcare institutions and licensed physicians act as Joint Clinical Data Controllers responsible for the clinical veracity of diagnoses, consultation notes, and treatment plans.
3. Designated DPO: We have appointed an accredited Data Protection Officer (DPO) dedicated to overseeing clinical privacy, cryptographic auditing, and regulatory compliance.

Contact the DPO:
Email: dpo@medconnect-ai.com
Regulatory Hotline: compliance@medconnect-ai.com
Postal Address: Directorate of Clinical Privacy, Vitalia Health Technologies Ltd., Lagos, Federal Republic of Nigeria.`
    },
    {
      id: 'information-collected',
      title: '3. Categories of Health & Personal Data We Collect',
      icon: Database,
      content: `We collect and process only the minimal, clinically relevant data necessary to maintain a continuous, accredited longitudinal Electronic Medical Record:

1. Patient Clinical Biodata: Full legal name, date of birth, age, sex/gender, marital status, nationality, state of origin, residential address, phone number, email address, emergency contact, and verified next-of-kin information.
2. Clinical Demographics & Biomarkers: Blood group, genotype, documented drug allergies (e.g., NKDA or specific pharmacological allergies), and pre-existing chronic conditions.
3. Physiological & Vital Sign Records: Heart rate (bpm), systolic and diastolic blood pressure (mmHg), oxygen saturation (SpO2 %), body temperature (°C), sleep duration, and Body Mass Index (BMI) records.
4. Clinical Encounter Records: Chief complaints, history of presenting illness (HPI), review of systems, physical examination findings, differential and confirmed diagnoses, and attending physician treatment plans.
5. Pharmacological & Diagnostic Orders: Prescriptions (medication name, dosage, frequency, administration route, and duration), diagnostic clinical laboratory orders, and follow-up clinical instructions.
6. Diagnostic Radiological Scans: High-resolution DICOM, CT, MRI, and X-ray radiological imaging stored in segregated, encrypted vaults.
7. Cryptographic & Security Metadata: Sovereign Patient ID (PID), session tokens, authentication attempts, access logs, and rate-limiting security telemetry.`
    },
    {
      id: 'lawful-basis',
      title: '4. Lawful Bases for Processing Protected Health Data',
      icon: FileText,
      content: `Under NDPA 2023 Section 25 and GDPR Article 9(2), the processing of special category health data requires explicit statutory justification. We process your data exclusively under:

1. Explicit Patient Consent (NDPA Section 25(1)(a)): When a patient registers and voluntarily provides their sovereign Patient ID (PID) to an attending clinician to unlock their chart.
2. Provision of Healthcare & Medical Diagnosis (NDPA Section 25(1)(d) & GDPR Art. 9(2)(h)): Necessary for medical diagnosis, clinical treatment, prescription dispensing, and health service administration by licensed practitioners subject to statutory professional secrecy.
3. Vital Interests (NDPA Section 25(1)(c)): Necessary to protect the life or vital interests of the patient in acute clinical emergency scenarios where the patient is physically incapable of giving consent.
4. Statutory Legal Obligation: Compliance with statutory medical archiving, disease surveillance, and healthcare record keeping mandates.`
    },
    {
      id: 'zero-monetization',
      title: '5. Absolute Non-Monetization Policy (We Never Sell Your Data)',
      icon: Lock,
      badge: 'ABSOLUTE COMMITMENT',
      content: `WE DO NOT SELL, RENT, LEASE, OR MONETIZE YOUR PROTECTED HEALTH INFORMATION (PHI) UNDER ANY CIRCUMSTANCES.

1. No Commercial Data Brokers: Your clinical chart, diagnoses, prescriptions, lab results, and biodata will NEVER be licensed or sold to third-party data brokers, pharmaceutical marketing agencies, or behavioral advertising networks.
2. No Behavioral Tracking: MedConnect does not deploy third-party advertising tracking cookies or ad pixels (e.g., Meta Pixel, Google AdSense) on clinical dashboards or patient records.
3. Pure Health Infrastructure: Our revenue model is driven entirely by software licensing and institutional subscriptions for healthcare facilities—never by commoditizing human medical records.`
    },
    {
      id: 'zero-ai-privacy',
      title: '6. Zero-AI Clinical Decision Policy & Profiling Safeguards',
      icon: AlertCircle,
      content: `In compliance with NDPA Section 37 (Right not to be subject to automated decision-making) and clinical safety standards:

1. No Automated Clinical Decisions: MedConnect enforces an absolute ZERO-AI clinical decision policy. We do NOT use machine learning models, autonomous bots, or predictive AI algorithms to diagnose medical conditions, evaluate laboratory scans, or formulate patient treatments.
2. Human-Only Authorship: Every clinical consultation record, diagnosis, and prescription on this Platform is authored directly and exclusively by a human, licensed medical physician.
3. Algorithmic Isolation: Your medical records are NEVER fed into public Large Language Models (LLMs) or used to train third-party generative artificial intelligence.`
    },
    {
      id: 'sovereign-isolation',
      title: '7. Sovereign Chart Isolation & Access Grant Architecture',
      icon: UserCheck,
      content: `MedConnect implements a zero-trust Sovereign Access Control model:

1. No Public Directory: There is NO public directory of patient medical charts. Healthcare practitioners cannot browse, search, or view patient profiles across the system.
2. Unlocking via Sovereign PID: A clinician can ONLY link and view a patient's chart after the patient has voluntarily disclosed their unique Patient ID (PID-XXXXXXXXX) during a clinical consultation.
3. Patient Revocation Control: Patients retain real-time sovereign authority over their records. From the Patient Dashboard Privacy tab, a patient can view all authorized clinicians and revoke access with a single click, instantly severing the clinician's viewing permissions.
4. Chart Isolation: Each clinical chart is cryptographically isolated in the database via PostgreSQL Row-Level Security (RLS).`
    },
    {
      id: 'security-standards',
      title: '8. Cryptographic Security & Pentest Hardening Standards',
      icon: Lock,
      content: `MedConnect adheres to military-grade technical and cryptographic security standards:

1. End-to-End Encryption: All data in transit is encrypted using TLS 1.3 with HSTS (HTTP Strict Transport Security) preloaded. Data at rest is encrypted using 256-bit Advanced Encryption Standard (AES-256).
2. Database Row-Level Security (RLS): Supabase PostgreSQL database tables enforce strict tenant and user-level RLS policies. Unauthorized queries are blocked at the database engine level.
3. Cryptographic Token Generation: Session identifiers and access tokens are generated using Web Crypto CSPRNG (Cryptographically Secure Pseudo-Random Number Generators), entirely eliminating predictable Math.random() vectors.
4. Timing-Attack Defense: Security codes, PIDs, and access PINs are verified using constant-time string comparison algorithms (timingSafeEqual) to prevent side-channel timing analysis.
5. Brute-Force & Rate-Limiting Protections: Chart unlock attempts are rate-limited to five (5) failed attempts followed by an enforced 30-second exponential cooldown.
6. File Upload Sanitization: The Diagnostic Imaging Vault strictly enforces binary MIME-type whitelisting, explicitly blocking SVG and XML files to eliminate XXE (XML External Entity) and XSS injection vectors.`
    },
    {
      id: 'data-sharing',
      title: '9. Authorized Disclosures & Sub-Processors',
      icon: Eye,
      content: `Your medical information is disclosed only to parties essential for the delivery of accredited healthcare:

1. Attending Healthcare Practitioners: Doctors, nurses, and clinical specialists explicitly authorized by the patient via sovereign PID unlock.
2. Accredited Diagnostic Laboratories & Pharmacies: To fulfill patient-directed lab tests and prescription dispensing.
3. Trusted Technical Infrastructure:
   • Database & Storage: Supabase (AWS eu-central / us-east, SOC2 Type II, ISO 27001, HIPAA BAA certified).
   • Cloud Hosting & Edge: Vercel Enterprise (SOC2 Type II, DDoS mitigation, TLS termination).
4. Legal & Regulatory Disclosures: We will only disclose medical records to law enforcement or regulatory authorities when compelled by a valid, non-appealable court order or statutory public health reporting mandate (e.g., notifiable infectious diseases under the National Health Act).`
    },
    {
      id: 'patient-rights',
      title: '10. Your Sovereign Legal Rights (NDPA 2023 / GDPR / HIPAA)',
      icon: CheckCircle2,
      content: `Under applicable global data protection laws, patients enjoy comprehensive, enforceable rights:

1. Right of Access: You have the right to inspect and obtain a complete, unencumbered digital copy of your longitudinal medical history, vitals, consultation encounters, and imaging scans.
2. Right to Rectification: You have the right to request immediate correction of inaccurate or incomplete biodata, emergency contacts, or next-of-kin details.
3. Right to Sovereign Revocation: You have the right to revoke any physician's access to your medical chart at any time.
4. Right to Data Portability: You have the right to export your clinical records in an interoperable, standardized format (PDF / JSON / HL7 compliant export).
5. Right to Restriction: You may request that we restrict processing of your health records under specific contested conditions.
6. Right to Lodge Complaints: If you believe your clinical privacy rights have been violated, you have the statutory right to lodge a formal complaint with the Nigeria Data Protection Commission (NDPC) at info@ndpc.gov.ng or your local supervisory health authority.`
    },
    {
      id: 'retention-archiving',
      title: '11. Statutory Medical Record Retention & Archiving',
      icon: Clock,
      content: `1. Medical Record Archiving Mandate: Under statutory healthcare regulations, clinical consultation records, diagnoses, and prescriptions are subject to mandatory legal retention periods and cannot be instantly expunged upon account deactivation.
2. Retention Durations:
   • Adult Clinical Records: Retained in encrypted, immutable archives for seven (7) years following the last recorded clinical encounter.
   • Pediatric Clinical Records: Retained until the patient reaches twenty-five (25) years of age (or seven years post-treatment, whichever is longer).
   • Diagnostic Radiology: Retained for a minimum of five (5) years in accordance with radiological archive guidelines.
3. Secure Destruction: Following the expiration of statutory retention mandates, archived records are permanently purged using cryptographic key shredding and certified digital overwriting.`
    },
    {
      id: 'pediatric-privacy',
      title: '12. Pediatric & Vulnerable Person Privacy',
      icon: UserCheck,
      content: `Protecting the privacy of children is of paramount concern:

1. Parental Supervision: Minors under eighteen (18) years of age may not create independent clinical accounts without the verified consent of a parent or legal guardian.
2. Guardian Oversight: Parents or verified guardians manage pediatric charts until the minor reaches the statutory age of majority, at which point the patient may claim sovereign custody of their independent medical record.`
    },
    {
      id: 'policy-updates',
      title: '13. Amendments & Updates to this Policy',
      icon: Clock,
      content: `We review and update this Clinical Privacy Policy periodically to reflect evolving data protection regulations and enhanced clinical security standards. 

When material changes are enacted, we will notify you through a prominent banner on the platform and update the "Last Updated" timestamp at the top of this document. Continued use of the Platform after the effective date of an updated policy constitutes acceptance of the revised terms.`
    },
    {
      id: 'contact-desk',
      title: '14. Contact the Clinical Privacy Directorate',
      icon: Building2,
      content: `For any inquiries, requests to exercise your sovereign data rights, or reports of suspected privacy irregularities, please contact our dedicated compliance desk:

Vitalia Health Technologies Ltd. / MedConnect AI
Attention: Data Protection Officer & Clinical Governance Board
Email: dpo@medconnect-ai.com
General Privacy Desk: privacy@medconnect-ai.com
Security Incident Response: security@medconnect-ai.com
Office: Lagos, Federal Republic of Nigeria`
    }
  ];

  const filteredSections = sections.filter(
    s =>
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col selection:bg-teal-500/30 selection:text-teal-200">
      {/* HEADER / NAVIGATION BAR */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#070b13]/80 border-b border-white/10 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
            title="Go Back"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back</span>
          </button>

          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-teal-500 to-cyan-400 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-teal-500/20">
              M
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-sm sm:text-base text-white tracking-tight leading-none">
                MedConnect <span className="text-teal-400">AI</span>
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Clinical Sovereign EMR</span>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/terms"
            className="hidden sm:inline-flex px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-teal-300 text-xs font-semibold transition"
          >
            Terms of Service
          </Link>
          <button
            onClick={handlePrint}
            className="px-3.5 py-1.5 rounded-xl bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/30 text-teal-300 hover:text-teal-200 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-sm shadow-teal-500/10"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print / Save PDF</span>
          </button>
        </div>
      </header>

      {/* HERO BANNER */}
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-teal-950/20 via-slate-900/40 to-transparent py-12 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-mono font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>NDPA 2023, HIPAA & GDPR Sovereign Compliance</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Clinical Privacy Policy
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl">
            This Policy sets forth how MedConnect protects and encrypts Protected Health Information (PHI), enforces sovereign patient consent, and complies with national and international medical data protection laws.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 pt-2 border-t border-white/5">
            <div>Last Updated: <strong className="text-teal-300">{lastUpdated}</strong></div>
            <div>•</div>
            <div>Effective: <strong className="text-cyan-300">{effectiveDate}</strong></div>
            <div>•</div>
            <div>Version: <strong className="text-white">{version}</strong></div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT AREA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 flex-1 w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* SIDEBAR TABLE OF CONTENTS */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="sticky top-20 rounded-2xl bg-slate-900/70 border border-white/10 p-5 backdrop-blur-md space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-xs uppercase tracking-wider font-bold text-slate-400 font-mono">
                Policy Sections
              </h3>
              <span className="text-[11px] text-teal-400 font-mono">{sections.length} Sections</span>
            </div>

            {/* Search within document */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search privacy clauses..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-400"
              />
            </div>

            <nav className="space-y-1 max-h-[calc(100vh-280px)] overflow-y-auto pr-1">
              {sections.map(section => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-teal-300 hover:bg-white/5 transition leading-snug truncate"
                >
                  {section.title}
                </a>
              ))}
            </nav>

            <div className="pt-3 border-t border-white/10 space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold text-[11px]">
                <Lock className="w-3.5 h-3.5" />
                <span>Zero Commercial Monetization Guaranteed</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Have questions regarding your patient data rights or wish to execute a chart export? Contact{' '}
                <a href="mailto:dpo@medconnect-ai.com" className="text-teal-400 hover:underline">
                  dpo@medconnect-ai.com
                </a>.
              </p>
            </div>
          </div>
        </aside>

        {/* ARTICLES & CLAUSES */}
        <main className="lg:col-span-8 space-y-8">
          {/* Highlight Banner */}
          <div className="p-4 sm:p-5 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-start gap-3.5">
            <Lock className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs sm:text-sm">
              <h4 className="font-bold text-teal-300 leading-tight">Zero-Monetization Pledge</h4>
              <p className="text-slate-300 leading-relaxed">
                MedConnect does not sell, lease, or monetize personal health data. No third-party marketing trackers or ad networks are installed on clinical dashboards.
              </p>
            </div>
          </div>

          {filteredSections.map(section => {
            const Icon = section.icon;
            return (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-24 p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-white/10 backdrop-blur-md space-y-4 shadow-lg hover:border-teal-500/30 transition"
              >
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                      {section.title}
                    </h2>
                  </div>
                  {section.badge && (
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono font-bold uppercase tracking-wider shrink-0">
                      {section.badge}
                    </span>
                  )}
                </div>

                <div className="text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line space-y-3 font-normal">
                  {section.content}
                </div>
              </article>
            );
          })}

          {filteredSections.length === 0 && (
            <div className="text-center py-16 space-y-3 bg-slate-900/40 rounded-3xl border border-white/5">
              <Search className="w-8 h-8 text-slate-500 mx-auto" />
              <p className="text-slate-400 font-semibold text-sm">No clauses matched your query.</p>
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-teal-400 hover:underline font-mono"
              >
                Reset search filter
              </button>
            </div>
          )}
        </main>
      </div>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#05080e] py-8 px-4 sm:px-8 mt-12 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>&copy; {new Date().getFullYear()} Vitalia Health Technologies Ltd. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-teal-400 transition font-semibold text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-teal-400 transition">Terms of Service</Link>
            <a href="mailto:support@medconnect-ai.com" className="hover:text-teal-400 transition">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default PrivacyPolicy;
