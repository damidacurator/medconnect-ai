import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Scale,
  ShieldCheck,
  ExternalLink,
  Check,
  AlertTriangle,
  Lock
} from 'lucide-react';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'terms' | 'privacy';
}

export function LegalModal({ isOpen, onClose, initialTab = 'terms' }: LegalModalProps) {
  const [activeTab, setActiveTab] = useState<'terms' | 'privacy'>(initialTab);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-3xl max-h-[90vh] bg-[#090e17] border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden z-10"
        >
          {/* Top Bar */}
          <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-slate-900/50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-400 flex items-center justify-center">
                {activeTab === 'terms' ? <Scale className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">
                  {activeTab === 'terms' ? 'Clinical Terms of Service' : 'Clinical Privacy Policy'}
                </h3>
                <p className="text-[10px] text-slate-400 font-mono">
                  MedConnect AI • Vitalia Health Technologies
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => window.open(activeTab === 'terms' ? '/terms' : '/privacy', '_blank')}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-semibold transition cursor-pointer"
                title="Open in new window"
              >
                <span>Full Page</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Segmented Tab Bar */}
          <div className="px-6 py-2.5 bg-slate-950/60 border-b border-white/5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('terms')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'terms'
                    ? 'bg-teal-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Terms of Service</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('privacy')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'privacy'
                    ? 'bg-teal-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Privacy Policy</span>
              </button>
            </div>

            <span className="text-[11px] font-mono text-slate-500 hidden sm:inline">
              Last Updated: Nov 30, 2026
            </span>
          </div>

          {/* Scrollable Content */}
          <div className="p-6 overflow-y-auto space-y-6 text-xs sm:text-sm text-slate-300 leading-relaxed max-h-[calc(90vh-170px)]">
            {activeTab === 'terms' ? (
              <div className="space-y-6">
                {/* Emergency Alert */}
                <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-rose-200">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>CRITICAL MEDICAL EMERGENCY NOTICE</span>
                  </div>
                  <p className="text-xs text-rose-300/90 leading-relaxed">
                    MedConnect is not an emergency response service. If you are experiencing acute chest pain, severe shortness of breath, sudden weakness/stroke, profuse bleeding, or severe trauma, call emergency services (112, 911, 999) or proceed immediately to the nearest hospital emergency room.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-white text-sm sm:text-base">1. Clinical Agreement & Binding Nature</h4>
                  <p>
                    These Terms govern the use of MedConnect by patients, attending physicians, and healthcare institutions. By accessing the platform or submitting a Patient ID (PID), you agree to these Terms and our Clinical Privacy Policy.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-white text-sm sm:text-base">2. Sovereign Patient Consent Protocol</h4>
                  <p>
                    MedConnect enforces strict sovereign patient consent. Healthcare practitioners cannot browse patient records publicly. Access to a patient's chart, vital metrics, diagnostic imaging, and consultation history is strictly unlocked by the patient voluntarily disclosing their unique Patient ID (PID). Patients retain the unconditional right to revoke any clinician's access at any time.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-white text-sm sm:text-base">3. Zero-AI Clinical Decision Policy & NDPR Compliance</h4>
                  <p>
                    In accordance with the Nigeria Data Protection Act 2023 (NDPA), HIPAA, and international medical ethics, MedConnect enforces a strict ZERO-AI clinical decision policy. The platform does not use generative AI or automated algorithms to diagnose conditions, calculate pharmaceutical dosages, or formulate treatment plans. All clinical documentation and orders are issued exclusively by verified, licensed human medical physicians.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-white text-sm sm:text-base">4. Professional Physician Responsibilities</h4>
                  <p>
                    Physicians utilizing the platform must hold an active, unrestricted medical license (e.g., MDCN, GMC) and maintain sole clinical responsibility for the accuracy of consultation notes, differential diagnoses, vital sign entries, and pharmacological prescriptions.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-white text-sm sm:text-base">5. Statutory Medical Record Retention</h4>
                  <p>
                    In accordance with health regulations, clinical encounter records, diagnoses, and prescriptions cannot be instantly expunged upon account deactivation and are archived for statutory durations (minimum 5 to 7 years) to safeguard patient continuity of care.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Non-Monetization Pledge */}
                <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-teal-300 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-teal-200">
                    <Lock className="w-4 h-4 shrink-0" />
                    <span>ABSOLUTE NON-MONETIZATION PLEDGE</span>
                  </div>
                  <p className="text-xs text-teal-300/90 leading-relaxed">
                    We never sell, lease, or monetize your Protected Health Information (PHI) to third-party data brokers, marketing agencies, or ad networks. Your clinical records are strictly confidential and encrypted under NDPA 2023, HIPAA, and GDPR standards.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-white text-sm sm:text-base">1. Health Data We Collect</h4>
                  <p>
                    We collect only clinically essential data: patient biodata (name, age, DOB, blood group, genotype, allergies), physiological vitals (blood pressure, heart rate, SpO2, temperature), clinical consultation records, diagnoses, prescriptions, lab orders, and diagnostic imaging (DICOM / X-rays).
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-white text-sm sm:text-base">2. Lawful Bases for Processing</h4>
                  <p>
                    We process medical information under explicit patient consent (NDPA Section 25(1)(a)), medical diagnosis and clinical treatment provision by licensed healthcare professionals bound by clinical confidentiality (HIPAA 45 CFR § 164.506, GDPR Art. 9(2)(h)), and vital clinical interest protection.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-white text-sm sm:text-base">3. Cryptographic Security Standards</h4>
                  <p>
                    All health data in transit is encrypted using TLS 1.3 with HSTS preloaded. Data at rest is encrypted using 256-bit AES. Database tables enforce strict Row-Level Security (RLS) in PostgreSQL. Session security utilizes Web Crypto CSPRNG tokens, and PIN comparisons use constant-time algorithms to prevent timing attacks.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-white text-sm sm:text-base">4. Your Sovereign Patient Rights</h4>
                  <p>
                    Under the NDPA 2023 and GDPR, you have the right to access and export your longitudinal medical history, request rectification of inaccurate biodata, audit all clinicians who have accessed your chart, and revoke any physician's access with immediate effect.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-white text-sm sm:text-base">5. Data Protection Officer (DPO)</h4>
                  <p>
                    For privacy inquiries or to exercise your statutory rights, contact our Data Protection Officer at{' '}
                    <a href="mailto:dpo@medconnect-ai.com" className="text-teal-400 hover:underline">
                      dpo@medconnect-ai.com
                    </a>.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Action Footer */}
          <div className="px-6 py-4 border-t border-white/10 bg-slate-900/50 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-[11px] text-slate-400 text-center sm:text-left">
              Compliant with NDPA 2023, HIPAA Privacy Rule, and MDCN Clinical Standards.
            </span>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => window.open(activeTab === 'terms' ? '/terms' : '/privacy', '_blank')}
                className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-semibold transition cursor-pointer"
              >
                Read Complete Document
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 sm:flex-none px-5 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 font-bold text-xs hover:brightness-110 transition cursor-pointer shadow-md shadow-teal-500/20 flex items-center justify-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>I Understand & Agree</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default LegalModal;
