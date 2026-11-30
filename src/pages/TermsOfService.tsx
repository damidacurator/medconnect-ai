import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShieldAlert,
  ArrowLeft,
  Printer,
  Search,
  CheckCircle2,
  AlertTriangle,
  Lock,
  UserCheck,
  Stethoscope,
  Scale,
  Clock,
  HeartPulse,
  Share2
} from 'lucide-react';

export function TermsOfService() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const lastUpdated = 'November 30, 2026';
  const effectiveDate = 'November 30, 2026';
  const version = 'v2.4 - Clinical Sovereign Edition';

  const handlePrint = () => {
    window.print();
  };

  const sections = [
    {
      id: 'preamble',
      title: '1. Preamble & Acceptance of Terms',
      icon: Scale,
      content: `Welcome to MedConnect AI (operating under Vitalia Health Technologies Ltd., "MedConnect", "Vitalia", "we", "us", or "our"). These Clinical Terms of Service ("Terms") constitute a legally binding agreement between you ("User", "Patient", "Physician", "Healthcare Institution", or "you") and MedConnect regarding your access to and use of the MedConnect sovereign clinical portal, mobile interfaces, Electronic Medical Record (EMR) repository, diagnostic vaults, and related digital health services (collectively, the "Platform").

By creating an account, clicking "I Agree", entering your sovereign Patient ID (PID), or accessing the Platform, you explicitly acknowledge that you have read, understood, and agreed to be legally bound by these Terms and our Clinical Privacy Policy. If you do not agree to these Terms in their entirety, you must immediately cease all access and use of the Platform.`
    },
    {
      id: 'emergency-disclaimer',
      title: '2. Critical Medical Emergency Disclaimer',
      icon: ShieldAlert,
      badge: 'URGENT',
      content: `THE PLATFORM IS NOT INTENDED FOR LIFE-THREATENING MEDICAL EMERGENCIES OR URGENT ACUTE CRISIS INTERVENTIONS.

IF YOU OR A PATIENT UNDER YOUR CARE ARE EXPERIENCING A MEDICAL EMERGENCY, SUDDEN SEVERE CHEST PAIN, ACUTE RESPIRATORY DISTRESS, PROFUSE UNCONTROLLED BLEEDING, SUSPECTED STROKE, LOSS OF CONSCIOUSNESS, OR SEVERE PSYCHIATRIC CRISIS:
1. IMMEDIATELY DIAL LOCAL EMERGENCY SERVICES (112, 911, 999, OR YOUR NATIONAL EMERGENCY NUMBER).
2. IMMEDIATELY PROCEED TO THE NEAREST HOSPITAL EMERGENCY DEPARTMENT.

MedConnect provides asynchronous and scheduled electronic medical record management and clinical communication. Transmitted messages, symptom logs, or consultation requests are not monitored on a continuous 24/7 basis for instant emergency dispatch. Never disregard professional medical advice or delay seeking in-person clinical care because of information stored or viewed on this Platform.`
    },
    {
      id: 'platform-nature',
      title: '3. Nature of the Platform & Provider Relationship',
      icon: HeartPulse,
      content: `MedConnect is a secure digital health infrastructure and sovereign Electronic Medical Records (EMR) platform. 

1. Platform Role: MedConnect facilitates the encrypted collection, storage, retrieval, and sovereign sharing of medical records, diagnostic imaging, vital signs, prescriptions, and physician encounters.
2. Independent Professional Care: Healthcare providers utilizing the Platform (including Physicians, Specialists, Nurses, and Clinical Laboratories) are independent medical professionals registered with their respective regulatory authorities (e.g., Medical and Dental Council of Nigeria - MDCN, General Medical Council - GMC, or equivalent statutory licensing boards). 
3. No Corporate Practice of Medicine: MedConnect itself does not practice medicine. The physician-patient clinical relationship exists solely between the patient and the licensed attending practitioner. Independent clinical judgment, diagnosis, and treatment planning remain the exclusive statutory responsibility of the licensed practitioner.`
    },
    {
      id: 'eligibility',
      title: '4. User Accounts, Eligibility & Sovereign Patient Identity (PID)',
      icon: UserCheck,
      content: `To access or use the Platform, you must satisfy the following criteria:

1. Age of Majority: You must be at least eighteen (18) years of age or possess legal capacity under the laws of your jurisdiction. Pediatric accounts (under 18) must be registered and supervised by a verified parent or legal guardian.
2. Accurate Clinical Biodata: You agree to provide accurate, current, and truthful identification, age, date of birth, emergency contact, allergies, and clinical biodata. Misrepresentation of identity or medical history creates severe clinical hazards and constitutes a material breach of these Terms.
3. Sovereign Patient ID (PID): Every patient is allocated a cryptographic Patient Identifier (PID) (e.g., PID-XXXXXXXXX). Your PID serves as your sovereign clinical master key.
4. Account Security: You are solely responsible for maintaining the confidentiality of your authentication credentials, session tokens, and security PINs. You agree to notify MedConnect immediately at security@medconnect-ai.com upon suspecting any unauthorized access or breach of your credentials.`
    },
    {
      id: 'practitioner-standards',
      title: '5. Healthcare Practitioner Qualifications & Obligations',
      icon: Stethoscope,
      content: `Clinicians, medical doctors, and institutional healthcare workers accessing the Platform represent, warrant, and covenant that:

1. Valid Statutory Licensure: They hold an active, unrestricted license to practice medicine issued by the appropriate statutory authority (e.g., MDCN, state licensing board) and are in good professional standing.
2. Sovereign Chart Isolation: Practitioners must adhere strictly to patient chart isolation. A clinician may only access a patient's medical records after the patient has voluntarily disclosed their Patient ID (PID) or granted explicit digital consent.
3. Accurate Clinical Charting: Clinicians agree to uphold the prevailing standard of care in all medical documentation, clinical consultation records, differential diagnoses, vital sign entries, and pharmacological prescriptions.
4. Pharmacological & Lab Responsibility: All prescriptions issued on the Platform must comply with national prescription drug regulations, poison controls, and scheduled substance statutes. Clinicians maintain sole clinical responsibility for dosage calculations, drug-drug interaction screening, and contraindication review.`
    },
    {
      id: 'sovereign-consent',
      title: '6. Sovereign Patient Consent Protocol & EMR Governance',
      icon: Lock,
      content: `MedConnect is architected on the foundational doctrine of Sovereign Patient Consent:

1. Patient Ownership: Every patient maintains sovereign ownership of their personal health data, clinical encounters, diagnostic scans, and symptom histories.
2. Gated Access: Clinicians and healthcare institutions cannot browse, search, or inspect patient charts without explicit patient authorization via sovereign Patient ID (PID) input.
3. Instant Revocation Right: A patient reserves the unconditional, irrevocable right at any time to disconnect, lock, or revoke any physician's access to their medical chart through the Patient Privacy Controls.
4. Cross-Facility Portability: Patients may transfer their complete longitudinal medical history between accredited healthcare providers without vendor lock-in.`
    },
    {
      id: 'zero-ai-compliance',
      title: '7. Zero-AI Clinical Decision Policy & NDPR / HIPAA Compliance',
      icon: AlertTriangle,
      badge: 'LEGAL REQUIREMENT',
      content: `In strict compliance with the Nigeria Data Protection Act 2023 (NDPA), Nigeria Data Protection Regulation (NDPR), the Health Insurance Portability and Accountability Act (HIPAA), and international biomedical ethics:

1. No Automated Medical Decisions: MedConnect enforces a strict ZERO-AI clinical decision policy. The Platform DOES NOT utilize artificial intelligence algorithms, generative machine learning, or automated bots to render medical diagnoses, calculate pharmaceutical dosages, or formulate treatment plans.
2. Human-in-the-Loop Governance: Every medical diagnosis, prescription, lab request, and treatment order recorded on this Platform is authored directly by a verified, human licensed physician.
3. Legal Safeguard: Automated medical processing creates severe patient safety and liability risks. MedConnect has permanently purged unverified automated diagnostic workflows to ensure absolute regulatory compliance and clinical safety.`
    },
    {
      id: 'diagnostic-imaging',
      title: '8. Diagnostic Imaging & Radiological Scans Vault',
      icon: HeartPulse,
      content: `1. File Integrity: The Diagnostic Imaging Vault supports DICOM, high-resolution CT, MRI, and X-ray radiological formats.
2. Clinical Resolution: Uploaded scans must retain diagnostic diagnostic fidelity. Clinicians must verify that uploaded imaging files possess sufficient resolution for radiological evaluation.
3. Security Restrictions: In accordance with our pen-testing security protocols, executable binaries, SVG scripts, XML entities, and unverified file types are strictly prohibited from upload to safeguard against zero-day exploit vulnerabilities.`
    },
    {
      id: 'prohibited-conduct',
      title: '9. Prohibited Conduct & Security Hardening',
      icon: ShieldAlert,
      content: `Users agree not to engage in any of the following prohibited activities:

1. Exploitation & Pentesting: Probing, scanning, or testing the vulnerability of the Platform or its infrastructure without prior express written authorization from MedConnect's Chief Information Security Officer.
2. Identity Fraud: Creating fraudulent patient profiles, forging physician registration numbers, or impersonating healthcare providers.
3. Data Scraping & Harvesting: Employing automated bots, scrapers, spiders, or crawlers to harvest patient directories or medical data.
4. Cryptographic Tampering: Attempting to bypass Row-Level Security (RLS), spoof IP headers, conduct timing attacks, or tamper with Web Crypto tokens.
5. Account Sharing: Sharing physician login credentials or patient access PINs with unauthorized third parties.`
    },
    {
      id: 'intellectual-property',
      title: '10. Intellectual Property Rights',
      icon: Scale,
      content: `1. Platform Property: MedConnect, the MedConnect logo, the user interface design, visual stylesheets, algorithms, source code, and documentation are the exclusive intellectual property of Vitalia Health Technologies Ltd. and are protected by copyright, trademark, and trade secret laws.
2. Clinical Records: All clinical data, medical consultation history, vital metrics, and personal health information authored or uploaded by patients and their physicians remain the exclusive property of the respective patient, licensed under statutory medical record keeping mandates.`
    },
    {
      id: 'limitation-liability',
      title: '11. Disclaimer of Warranties & Limitation of Liability',
      icon: AlertTriangle,
      content: `1. As-Is Provision: The Platform is provided on an "AS IS" and "AS AVAILABLE" basis without warranties of any kind, whether express, statutory, or implied, including warranties of merchantability, fitness for a particular clinical purpose, or uninterrupted availability.
2. Uptime Target: While MedConnect implements high-availability cloud architecture (99.9% target uptime), we do not guarantee uninterrupted, error-free operation during scheduled maintenance or telecommunications outages.
3. Liability Cap: To the maximum extent permitted by applicable law, in no event shall MedConnect, its directors, officers, employees, or affiliates be liable for any indirect, incidental, punitive, or consequential damages, or any loss of profits, medical records, or data resulting from your use of or inability to use the Platform.
4. Medical Malpractice Exclusion: MedConnect expressly disclaims all liability for medical malpractice, clinical misdiagnosis, treatment failures, or adverse medication events resulting from care rendered by independent healthcare practitioners.`
    },
    {
      id: 'statutory-retention',
      title: '12. Account Termination & Medical Record Retention Laws',
      icon: Clock,
      content: `1. Account Termination: You may discontinue your use of the Platform at any time. MedConnect reserves the right to suspend or terminate accounts that breach these Terms or engage in illegal or fraudulent behavior.
2. Statutory Retention Mandate: In accordance with statutory healthcare regulations (including National Health Acts and Medical Council directives), clinical consultation records, diagnoses, and prescriptions cannot be instantly expunged upon account deletion. They must be archived in encrypted, immutable cold storage for the statutory duration required by health authorities (typically 5 to 7 years from the date of the last medical encounter, or until pediatric patients reach age 25).`
    },
    {
      id: 'dispute-resolution',
      title: '13. Dispute Resolution & Governing Law',
      icon: Scale,
      content: `1. Governing Law: These Terms shall be governed by and construed in accordance with the laws of the Federal Republic of Nigeria, without regard to conflict of law principles.
2. Amicable Settlement: In the event of any dispute or controversy arising out of these Terms, the parties agree to seek amicable resolution through good-faith negotiation for thirty (30) days.
3. Binding Arbitration: If unresolved amicably, disputes shall be finally settled under the Arbitration and Mediation Act by a single arbitrator appointed by the Chartered Institute of Arbitrators (UK, Nigeria Branch).
4. Severability: If any provision of these Terms is deemed unlawful or unenforceable, that provision shall be severed without affecting the validity and enforceability of the remaining provisions.`
    },
    {
      id: 'contact',
      title: '14. Legal & Regulatory Contact Information',
      icon: Share2,
      content: `For questions, legal notices, regulatory inquiries, or medical compliance requests concerning these Terms of Service, please contact:

Vitalia Health Technologies Ltd. / MedConnect AI
Clinical Governance & Legal Affairs Directorate
Email: legal@medconnect-ai.com
Privacy & Security Desk: compliance@medconnect-ai.com
Medical Licensing Verification: accreditation@medconnect-ai.com
Address: Lagos, Federal Republic of Nigeria`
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
            to="/privacy"
            className="hidden sm:inline-flex px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-teal-300 text-xs font-semibold transition"
          >
            Privacy Policy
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
            <Scale className="w-3.5 h-3.5" />
            <span>Official Clinical Legal Document</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Terms of Service
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl">
            These Clinical Terms of Service establish the legally binding framework governing patient records, physician clinical encounters, sovereign consent protocols, and Electronic Medical Record (EMR) operations on MedConnect.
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
                Document Contents
              </h3>
              <span className="text-[11px] text-teal-400 font-mono">{sections.length} Sections</span>
            </div>

            {/* Search within document */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search legal clauses..."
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
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>NDPR & HIPAA Compliant Architecture</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Need specialized institutional licensing or enterprise hospital BAA agreements? Contact{' '}
                <a href="mailto:legal@medconnect-ai.com" className="text-teal-400 hover:underline">
                  legal@medconnect-ai.com
                </a>.
              </p>
            </div>
          </div>
        </aside>

        {/* ARTICLES & CLAUSES */}
        <main className="lg:col-span-8 space-y-8">
          {/* Quick Notice Banner */}
          <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3.5">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs sm:text-sm">
              <h4 className="font-bold text-amber-300 leading-tight">Notice on Sovereign Patient Consent</h4>
              <p className="text-slate-300 leading-relaxed">
                MedConnect enforces strict chart isolation. Healthcare providers can never browse patient directories publicly. Doctors must input the patient’s permanent Patient ID (PID) granted with voluntary patient consent.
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
                    <span className="px-2.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-[10px] font-mono font-bold uppercase tracking-wider shrink-0">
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
            <Link to="/privacy" className="hover:text-teal-400 transition">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-teal-400 transition font-semibold text-white">Terms of Service</Link>
            <a href="mailto:support@medconnect-ai.com" className="hover:text-teal-400 transition">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default TermsOfService;
