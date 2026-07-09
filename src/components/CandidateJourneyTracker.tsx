/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Compass, 
  Eye, 
  Users, 
  Search, 
  Award, 
  UserPlus, 
  FileText, 
  ClipboardCheck, 
  Cpu, 
  CheckCircle,
  ArrowDown,
  ArrowRight,
  ExternalLink,
  Info
} from 'lucide-react';
import { JourneyStep, ReferralSource, AtsLog } from '../types';

interface CandidateJourneyTrackerProps {
  currentStep: JourneyStep;
  completedSteps: JourneyStep[];
  referralSource: ReferralSource;
  onChangeReferral: (source: ReferralSource) => void;
  onJumpToStep: (step: JourneyStep) => void;
  compatibilityScore: number | null;
  selectedJobTitle: string | null;
  atsProgress: number;
  atsLogs: AtsLog[];
}

export default function CandidateJourneyTracker({
  currentStep,
  completedSteps,
  referralSource,
  onChangeReferral,
  onJumpToStep,
  compatibilityScore,
  selectedJobTitle,
  atsProgress,
  atsLogs
}: CandidateJourneyTrackerProps) {

  // Helper to check step status
  const getStepStatus = (step: JourneyStep) => {
    if (currentStep === step) return 'active';
    if (completedSteps.includes(step)) return 'completed';
    return 'pending';
  };

  // Helper to format referral source label
  const getReferralLabel = (source: ReferralSource) => {
    switch (source) {
      case 'linkedin': return 'LinkedIn Ad / Post';
      case 'instagram': return 'Instagram Bio / Story';
      case 'google': return 'Google Search Result';
      default: return 'Direct URL Access';
    }
  };

  // Flowchart steps representation
  const flowNodes = [
    {
      id: JourneyStep.REFERRAL,
      title: 'Klik Link Career Page',
      subtitle: `Via ${getReferralLabel(referralSource)}`,
      icon: Compass,
      type: 'browsing', // Greyish/Cream
      desc: 'Kandidat menemukan lowongan di media sosial/pencarian dan mengklik tautan kampanye.',
      tech: 'ATS melacak UTM parameters (utm_source, utm_medium) untuk mengukur ROI channel rekrutmen.'
    },
    {
      id: JourneyStep.EVP_HERO,
      title: 'Lihat EVP di Hero Section',
      subtitle: 'Klik CTA "Lihat Lowongan"',
      icon: Eye,
      type: 'browsing',
      desc: 'Kandidat disambut nilai budaya (EVP) Telkomsel: dampak sosial, teknologi modern, & inklusivitas.',
      tech: 'Sistem menayangkan konten employer branding terpersonalisasi untuk meminimalkan bounce-rate.'
    },
    {
      id: JourneyStep.CATEGORY,
      title: 'Pilih Kategori Kandidat',
      subtitle: 'Fresh Grad vs Experienced',
      icon: Users,
      type: 'browsing',
      desc: 'Kandidat menyaring jalur masuk karir agar relevan dengan latar belakang profesional mereka.',
      tech: 'Penyaringan awal membagi jalur seleksi (GPTP / Professional) guna menghemat beban pemrosesan berkas.'
    },
    {
      id: JourneyStep.BROWSE_JOBS,
      title: 'Browse & Filter Lowongan',
      subtitle: 'Saring Fungsi, Level, Lokasi',
      icon: Search,
      type: 'browsing',
      desc: 'Kandidat mencari posisi spesifik berdasarkan bidang keahlian, status kerja, dan lokasi kantor.',
      tech: 'Query pencarian teroptimasi mencocokkan kata kunci posisi secara real-time dari database karir.'
    },
    {
      id: JourneyStep.ROLE_MATCH,
      title: 'Cek Kecocokan Role',
      subtitle: compatibilityScore !== null ? `Skor Kecocokan: ${compatibilityScore}%` : 'Sesuai kebutuhan & minat?',
      icon: Award,
      type: 'decision', // Coral/Orange
      desc: 'Kandidat menjawab pertanyaan minat atau mencocokkan skill untuk mengukur potensi kesesuaian role.',
      tech: 'Algoritma ATS mencocokkan profil awal kandidat dengan bobot kompetensi jabatan (Skill Matrix).'
    },
    {
      id: JourneyStep.TALENT_POOL,
      title: 'Talent Pool',
      subtitle: 'Ikuti Sosmed & Kirim CV',
      icon: UserPlus,
      type: 'decision_branch', // Coral/Orange
      desc: 'Jika belum ada lowongan yang cocok, kandidat bergabung ke talent pool dan mengikuti kanal info karir.',
      tech: 'Data disimpan ke database Nurture Talent untuk dikirimi otomatisasi lowongan baru (Job Alert) di masa depan.'
    },
    {
      id: JourneyStep.JOB_DETAIL,
      title: 'Baca Job Description',
      subtitle: selectedJobTitle ? selectedJobTitle : 'Requirement, Benefit, Tim',
      icon: FileText,
      type: 'apply', // Teal/Cyan
      desc: 'Kandidat mempelajari spesifikasi pekerjaan secara mendalam, hak kompensasi, dan kultur tim kerja.',
      tech: 'ATS menelusuri read-time kandidat pada halaman JD untuk memvalidasi tingkat keseriusan minat pelamar.'
    },
    {
      id: JourneyStep.APPLY_FORM,
      title: 'Isi Form Aplikasi',
      subtitle: 'Isi Data Diri & Upload CV',
      icon: ClipboardCheck,
      type: 'apply',
      desc: 'Kandidat mengunggah CV, portofolio, dan melengkapi informasi kontak krusial.',
      tech: 'Sistem mem-parsing berkas PDF/Docx CV menggunakan parser bertenaga AI untuk mengekstrak data riwayat.'
    },
    {
      id: JourneyStep.ATS_PROCESSING,
      title: 'Submit Aplikasi (ATS)',
      subtitle: 'Sistem ATS Memproses',
      icon: Cpu,
      type: 'apply',
      desc: 'Aplikasi dikirim ke Applicant Tracking System untuk diproses seleksi tahap pertama.',
      tech: 'NLP Scanner mencocokkan kemiripan berkas dengan kriteria wajib (Hard Skill/Soft Skill) dalam hitungan detik.'
    },
    {
      id: JourneyStep.SUCCESS,
      title: 'Apply Berhasil',
      subtitle: 'Email Konfirmasi Terkirim',
      icon: CheckCircle,
      type: 'success', // Green
      desc: 'Kandidat menerima tanda terima resmi berupa email konfirmasi dan instruksi langkah berikutnya.',
      tech: 'Sistem mengirimkan webhook otomatis pemicu email konfirmasi berisikan ID Aplikasi unik pelamar.'
    }
  ];

  // Colors mapping depending on node type & state
  const getNodeColorClasses = (type: string, status: 'active' | 'completed' | 'pending') => {
    if (status === 'active') {
      return 'border-brand-red bg-red-50 text-brand-red shadow-[0_0_15px_rgba(236,10,35,0.3)] ring-2 ring-brand-red ring-offset-2';
    }
    if (status === 'completed') {
      return 'border-emerald-500 bg-emerald-50 text-emerald-700';
    }

    // Default pending states mapped to original colors
    switch (type) {
      case 'browsing':
        return 'border-gray-200 bg-gray-50 text-gray-500 hover:border-gray-300';
      case 'decision':
      case 'decision_branch':
        return 'border-amber-200 bg-amber-50/50 text-amber-700 hover:border-amber-300';
      case 'apply':
        return 'border-teal-200 bg-teal-50/40 text-teal-700 hover:border-teal-300';
      case 'success':
        return 'border-green-200 bg-green-50/30 text-green-700 hover:border-green-300';
      default:
        return 'border-gray-200 bg-white text-gray-400';
    }
  };

  const getBadge = (type: string) => {
    switch (type) {
      case 'browsing': return { text: 'Browsing Stage', class: 'bg-gray-100 text-gray-700 border-gray-200' };
      case 'decision': return { text: 'Decision Point', class: 'bg-amber-100 text-amber-800 border-amber-200' };
      case 'decision_branch': return { text: 'Alternative Exit', class: 'bg-orange-100 text-orange-800 border-orange-200 animate-pulse' };
      case 'apply': return { text: 'Apply Stage', class: 'bg-teal-100 text-teal-800 border-teal-200' };
      case 'success': return { text: 'Goal Reached', class: 'bg-green-100 text-green-800 border-green-200' };
      default: return { text: 'Journey Node', class: 'bg-gray-100 text-gray-600' };
    }
  };

  // Split into left main flow and the side branches
  const mainFlowNodes = flowNodes.filter(n => n.id !== JourneyStep.TALENT_POOL);
  const talentPoolNode = flowNodes.find(n => n.id === JourneyStep.TALENT_POOL)!;

  return (
    <div className="flex flex-col h-full bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden" id="journey-tracker-root">
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-brand-red to-red-700 text-white flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
            <Compass className="w-5 h-5 animate-spin-slow" />
            Candidate Journey Map
          </h2>
          <p className="text-xs text-red-100 font-medium">Interactive Flowchart Tracker (Sesuai Gambar Alur)</p>
        </div>
        <span className="text-xs px-2.5 py-1 bg-white/20 backdrop-blur-md rounded-full font-mono font-semibold border border-white/10">
          REAL-TIME ATS
        </span>
      </div>

      {/* Guide Bar */}
      <div className="p-3 bg-red-50/50 border-b border-gray-100 text-xs text-gray-600 flex items-start gap-2">
        <Info className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-brand-red">Cara Menjelajah:</span> Selesaikan langkah-langkah di halaman lowongan sebelah kiri, atau <strong>klik langsung kotak-kotak di bawah ini</strong> untuk melompat ke bagian mana saja dalam alur <i>candidate journey</i>.
        </div>
      </div>

      {/* Flow Chart Canvas */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide bg-slate-50/50">
        
        {/* Render main vertical flow */}
        {mainFlowNodes.map((node, index) => {
          const status = getStepStatus(node.id);
          const Icon = node.icon;
          const badgeInfo = getBadge(node.type);

          return (
            <div key={node.id} className="flex flex-col items-center">
              {/* Vertical line indicator preceding this node, if index > 0 */}
              {index > 0 && (
                <div className="h-5 flex flex-col items-center justify-center py-1">
                  <ArrowDown className={`w-4 h-4 ${
                    completedSteps.includes(node.id) ? 'text-emerald-500' : 'text-gray-300'
                  } transition-colors duration-300`} />
                </div>
              )}

              {/* Node Card Wrapper */}
              <div className="w-full relative">
                <motion.div
                  whileHover={{ scale: 1.01, y: -1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  onClick={() => onJumpToStep(node.id)}
                  className={`cursor-pointer p-3.5 rounded-xl border text-left transition-all duration-300 ${getNodeColorClasses(node.type, status)}`}
                >
                  <div className="flex items-start gap-3">
                    {/* Status check / Number badge */}
                    <div className="mt-0.5 shrink-0">
                      {status === 'completed' ? (
                        <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold">
                          ✓
                        </div>
                      ) : (
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          status === 'active' 
                            ? 'bg-brand-red text-white animate-pulse' 
                            : 'bg-gray-100 text-gray-600 border border-gray-200'
                        }`}>
                          {index + 1}
                        </div>
                      )}
                    </div>

                    {/* Node Text Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${badgeInfo.class}`}>
                          {badgeInfo.text}
                        </span>
                        {status === 'active' && (
                          <span className="flex h-2 w-2 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red"></span>
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-bold tracking-tight text-gray-900 flex items-center gap-1.5 mt-1">
                        <Icon className="w-4 h-4 shrink-0" />
                        {node.title}
                      </h3>
                      <p className="text-xs text-gray-600 mt-0.5 font-medium">{node.subtitle}</p>

                      {/* Micro explanations of intent & tech */}
                      {status === 'active' && (
                        <div className="mt-2.5 pt-2.5 border-t border-red-100/60 space-y-2 text-[11px] animate-fadeIn">
                          {/* Specific interactive controller for Referral selection */}
                          {node.id === JourneyStep.REFERRAL && (
                            <div className="p-2 bg-slate-50 rounded-lg border border-gray-100 space-y-1.5 mb-2">
                              <span className="font-bold text-gray-700 block">Sumber Referral Terdeteksi (UTM Parameter):</span>
                              <div className="grid grid-cols-2 gap-1">
                                {[
                                  { id: 'direct', label: 'Direct Access' },
                                  { id: 'linkedin', label: 'LinkedIn Ad' },
                                  { id: 'instagram', label: 'Instagram Bio' },
                                  { id: 'google', label: 'Google Search' }
                                ].map(src => (
                                  <button
                                    key={src.id}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onChangeReferral(src.id as ReferralSource);
                                      onJumpToStep(JourneyStep.EVP_HERO);
                                    }}
                                    className={`px-2 py-1 rounded text-[9px] font-bold border text-center transition-all ${
                                      referralSource === src.id
                                        ? 'bg-brand-red text-white border-brand-red shadow-xs'
                                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                                    }`}
                                  >
                                    {src.label}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Specific live terminal log streaming for ATS Processing */}
                          {node.id === JourneyStep.ATS_PROCESSING && (
                            <div className="p-2.5 bg-gray-950 text-emerald-400 font-mono text-[9px] rounded-lg border border-gray-800 space-y-1 max-h-40 overflow-y-auto mb-2 scrollbar-hide">
                              <div className="text-[8px] text-gray-500 border-b border-gray-900 pb-1 mb-1 font-bold uppercase tracking-wider">
                                Recruiter Live Stream Server Logs
                              </div>
                              {atsLogs.length > 0 ? (
                                atsLogs.map((log, i) => (
                                  <div key={i} className="leading-relaxed">
                                    <span className="text-gray-600">[{log.timestamp}]</span>{' '}
                                    <span className={
                                      log.type === 'success' ? 'text-emerald-300 font-bold' :
                                      log.type === 'warning' ? 'text-yellow-400' :
                                      log.type === 'process' ? 'text-blue-300 animate-pulse' : 'text-gray-300'
                                    }>
                                      {log.type === 'success' ? '✔ ' : log.type === 'warning' ? '⚠ ' : ''}
                                      {log.message}
                                    </span>
                                  </div>
                                ))
                              ) : (
                                <div className="text-gray-500 animate-pulse">Menunggu inisialisasi server...</div>
                              )}
                              {atsProgress < 100 && atsLogs.length > 0 && (
                                <div className="text-blue-300 text-[9px] animate-pulse">_ Mengolah berkas...</div>
                              )}
                            </div>
                          )}

                          <div>
                            <span className="font-bold text-gray-700 block">Candidate Intent:</span>
                            <span className="text-gray-600">{node.desc}</span>
                          </div>
                          <div>
                            <span className="font-bold text-brand-red block">ATS Backend Integration:</span>
                            <span className="text-gray-600 italic">{node.tech}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>

                {/* Draw side branch connector if this is the "Cek Kecocokan Role" node */}
                {node.id === JourneyStep.ROLE_MATCH && (
                  <div className="absolute top-1/2 -right-4 translate-y-[-50%] z-10 hidden xl:flex items-center">
                    <div className="w-8 h-0.5 bg-dashed border-t-2 border-amber-300"></div>
                    <ArrowRight className="w-4 h-4 text-amber-500 ml-[-4px]" />
                  </div>
                )}
              </div>

              {/* Render the optional Talent Pool Node side branch next to ROLE_MATCH */}
              {node.id === JourneyStep.ROLE_MATCH && (
                <div className="w-full mt-3 block xl:hidden border-l-2 border-amber-300 pl-4 py-1 self-start ml-3">
                  <div className="text-[11px] font-bold text-amber-700 flex items-center gap-1 mb-1">
                    <span>Alternative Exit:</span>
                    <span className="bg-amber-100 px-1 rounded text-[10px]">Belum Cocok</span>
                  </div>
                  <div 
                    onClick={() => onJumpToStep(JourneyStep.TALENT_POOL)}
                    className={`cursor-pointer p-2.5 rounded-lg border text-left transition-all duration-300 text-xs ${
                      getStepStatus(JourneyStep.TALENT_POOL) === 'active' 
                        ? 'border-brand-red bg-red-50 text-brand-red shadow-sm' 
                        : 'border-amber-200 bg-amber-50/30 text-amber-800'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <UserPlus className="w-3.5 h-3.5 text-amber-600" />
                      <span className="font-semibold">{talentPoolNode.title}</span>
                    </div>
                    <p className="text-[10px] text-gray-500 mt-1">{talentPoolNode.subtitle}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Details showing ATS matching logs */}
      <div className="p-3 bg-gray-900 text-white font-mono text-[10px] space-y-1">
        <div className="flex items-center justify-between border-b border-gray-800 pb-1.5 mb-1.5 text-[9px] uppercase tracking-wider text-gray-400">
          <span>ATS TELEMETRY SYSTEM</span>
          <span className="text-emerald-400 animate-pulse">● CONNECTED</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[9px]">
          <div>
            <span className="text-gray-400">SESSION_REFERER:</span>{' '}
            <span className="text-red-400 font-bold">{referralSource.toUpperCase()}</span>
          </div>
          <div>
            <span className="text-gray-400">PARSER_NLP:</span>{' '}
            <span className="text-emerald-400">ACTIVE</span>
          </div>
        </div>
        <div className="pt-1.5 text-[9px] text-gray-500 flex items-center gap-1">
          <span>Targeting: Indonesian Talent Ecosystem</span>
        </div>
      </div>
    </div>
  );
}
