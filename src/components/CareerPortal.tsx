/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import telkomselLogo from '../assets/telkomsel-logo.svg';
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  Search, 
  ChevronRight, 
  FileText, 
  Users, 
  TrendingUp, 
  Sparkles, 
  UploadCloud, 
  Linkedin, 
  Instagram, 
  Globe, 
  ArrowRight, 
  ChevronLeft,
  Mail,
  User,
  Phone,
  Paperclip,
  Check,
  AlertCircle,
  Info,
  HelpCircle,
  RefreshCw,
  Cpu,
  Bookmark,
  ExternalLink,
  UserPlus,
  Wifi,
  Coins,
  Megaphone,
  Shield,
  Lock
} from 'lucide-react';
import { Job, JourneyStep, ReferralSource, ApplicationForm, CompatibilityQuiz, AtsScanResult, AtsLog, UserProfile } from '../types';
import { DUMMY_JOBS } from '../data/jobs';
import LinkedInPremiumMatch from './LinkedInPremiumMatch';

interface CareerPortalProps {
  currentStep: JourneyStep;
  onChangeStep: (step: JourneyStep) => void;
  referralSource: ReferralSource;
  onChangeReferral: (source: ReferralSource) => void;
  compatibilityScore: number | null;
  onChangeCompatibilityScore: (score: number | null) => void;
  selectedJob: Job | null;
  onSelectJob: (job: Job | null) => void;
  completedSteps: JourneyStep[];
  onAddCompletedStep: (step: JourneyStep) => void;
  // Lifted ATS States
  atsProgress: number;
  setAtsProgress: React.Dispatch<React.SetStateAction<number>>;
  atsLogs: AtsLog[];
  setAtsLogs: React.Dispatch<React.SetStateAction<AtsLog[]>>;
  atsResult: AtsScanResult | null;
  setAtsResult: React.Dispatch<React.SetStateAction<AtsScanResult | null>>;
  // Authentication Props
  isLoggedIn: boolean;
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
  userProfile: UserProfile | null;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  onOpenSignUp: (mode?: 'signin' | 'signup') => void;
}

export default function CareerPortal({
  currentStep,
  onChangeStep,
  referralSource,
  onChangeReferral,
  compatibilityScore,
  onChangeCompatibilityScore,
  selectedJob,
  onSelectJob,
  completedSteps,
  onAddCompletedStep,
  atsProgress,
  setAtsProgress,
  atsLogs,
  setAtsLogs,
  atsResult,
  setAtsResult,
  isLoggedIn,
  setIsLoggedIn,
  userProfile,
  setUserProfile,
  onOpenSignUp
}: CareerPortalProps) {

  // State Management
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'fresh_grad' | 'experienced'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState<string>('all');
  const [selectedLoc, setSelectedLoc] = useState<string>('all');
  
  // Quiz State
  const [quizSkills, setQuizSkills] = useState<string[]>([]);
  const [quizInterests, setQuizInterests] = useState<string[]>([]);
  const [quizExp, setQuizExp] = useState<number>(0);
  const [recommendedJob, setRecommendedJob] = useState<Job | null>(null);

  // Application Form State
  const [form, setForm] = useState<ApplicationForm>({
    fullName: '',
    email: '',
    phone: '',
    categorySelected: 'experienced',
    linkedinProfile: '',
    portfolioUrl: '',
    cvFileName: '',
    coverLetter: ''
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Inline Candidate Registration for Applying
  const [inlineRegName, setInlineRegName] = useState('');
  const [inlineRegEmail, setInlineRegEmail] = useState('');
  const [inlineRegPhone, setInlineRegPhone] = useState('');
  const [inlineRegCv, setInlineRegCv] = useState('');

  // Inline Optional Work Experience States
  const [inlineRegWorkCompany, setInlineRegWorkCompany] = useState('');
  const [inlineRegWorkType, setInlineRegWorkType] = useState('Please select Employment Type');
  const [inlineRegWorkRole, setInlineRegWorkRole] = useState('');
  const [inlineRegWorkCurrent, setInlineRegWorkCurrent] = useState(false);
  const [inlineRegWorkStartDate, setInlineRegWorkStartDate] = useState('');
  const [inlineRegWorkEndDate, setInlineRegWorkEndDate] = useState('07-Jul-2026');
  const [inlineRegWorkDuration, setInlineRegWorkDuration] = useState('');
  const [inlineRegWorkDescription, setInlineRegWorkDescription] = useState('');

  // Inline Optional Organization Experience States
  const [inlineRegOrgName, setInlineRegOrgName] = useState('');
  const [inlineRegOrgRole, setInlineRegOrgRole] = useState('');
  const [inlineRegOrgCurrent, setInlineRegOrgCurrent] = useState(false);
  const [inlineRegOrgStartDate, setInlineRegOrgStartDate] = useState('');
  const [inlineRegOrgEndDate, setInlineRegOrgEndDate] = useState('');
  const [inlineRegOrgDescription, setInlineRegOrgDescription] = useState('');
  
  // Interactive UI states for corporate landing page
  const [activeEmployee, setActiveEmployee] = useState<number>(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(0); // Default open first FAQ
  const [activeDirectorate, setActiveDirectorate] = useState<number>(0);

  // Application Tracking System state
  const [activeTrackingTab, setActiveTrackingTab] = useState<'history' | 'saved'>('history');
  const [isTrackingVisible, setIsTrackingVisible] = useState<boolean>(true);
  const [selectedStatusStep, setSelectedStatusStep] = useState<number>(2); // Default to stage index 2 (Simulasi)
  const [trackingSearch, setTrackingSearch] = useState<string>('');
  const [trackingPlatform, setTrackingPlatform] = useState<string>('all');
  const [trackingTahap, setTrackingTahap] = useState<string>('all');
  const [trackingStatus, setTrackingStatus] = useState<string>('all');
  const [isOfferAccepted, setIsOfferAccepted] = useState<boolean>(false);
  const [showApplyConfirmation, setShowApplyConfirmation] = useState<boolean>(false);
  const [hasSubmittedApplication, setHasSubmittedApplication] = useState<boolean>(false);

  // Talent Pool Form & Submission States
  const [isTalentPoolSubmitted, setIsTalentPoolSubmitted] = useState<boolean>(false);
  const [talentPoolForm, setTalentPoolForm] = useState({
    name: '',
    email: '',
    area: 'Software Engineering & IT Cloud',
    cvFileName: ''
  });

  // Event Registration States
  const [isEventRegistered, setIsEventRegistered] = useState<boolean>(false);
  const [eventForm, setEventForm] = useState({
    name: '',
    email: '',
    organization: '',
    roleInterest: 'Technology & IT'
  });
  const [eventTicketsLeft, setEventTicketsLeft] = useState<number>(37);

  // Reset talent pool and event submission status when step changes
  useEffect(() => {
    if (currentStep !== JourneyStep.TALENT_POOL) {
      setIsTalentPoolSubmitted(false);
    }
    if (currentStep !== JourneyStep.EVENTS) {
      setIsEventRegistered(false);
    }
  }, [currentStep]);

  // Sync application form and event form with user profile if logged in
  useEffect(() => {
    if (isLoggedIn && userProfile) {
      setForm(prev => ({
        ...prev,
        fullName: userProfile.fullName,
        email: userProfile.email,
        phone: userProfile.phone,
        cvFileName: userProfile.cvFileName
      }));
      setEventForm(prev => ({
        ...prev,
        name: userProfile.fullName,
        email: userProfile.email,
        organization: userProfile.workCompany || 'Telkomsel Candidate'
      }));
      
      // Only set hasSubmittedApplication to true if this user actually has a recorded application
      const submittedEmails = (() => {
        try {
          const data = localStorage.getItem('ts_submitted_emails');
          return data ? JSON.parse(data) : [];
        } catch (e) {
          return [];
        }
      })();
      const hasApplied = submittedEmails.includes(userProfile.email.toLowerCase());
      setHasSubmittedApplication(hasApplied);
    } else {
      setForm(prev => ({
        ...prev,
        fullName: '',
        email: '',
        phone: '',
        cvFileName: '',
        linkedinProfile: '',
        portfolioUrl: '',
        coverLetter: ''
      }));
      setEventForm({
        name: '',
        email: '',
        organization: '',
        roleInterest: 'Technology & IT'
      });
      setHasSubmittedApplication(false);
    }
  }, [isLoggedIn, userProfile]);

  // Filter values
  const departments = [
    'all', 
    'Human Capital Management', 
    'Finance', 
    'Network', 
    'IT (Information Technology)', 
    'Sales', 
    'Marketing', 
    'Planning & Transformation', 
    'CEO Office'
  ];
  const locations = ['all', 'Jakarta (HQ)', 'Telkomsel Smart Office', 'Bandung Regional', 'Remote / Hybrid'];

  // Sync initial referral
  useEffect(() => {
    if (currentStep === JourneyStep.REFERRAL) {
      // Just loaded
    }
  }, [currentStep]);

  // Handle step completion trigger
  const triggerStepChange = (nextStep: JourneyStep) => {
    if ((nextStep === JourneyStep.ATS_PROCESSING || nextStep === JourneyStep.SUCCESS) && !isLoggedIn && currentStep !== JourneyStep.APPLY_FORM) {
      alert('Akses Terbatas: Silakan Masuk (Sign In) terlebih dahulu untuk melanjutkan proses lamaran dan melihat status pelacakan.');
      onOpenSignUp('signin');
      return;
    }
    onAddCompletedStep(currentStep);
    onChangeStep(nextStep);
  };

  // Auto redirect to jobs browsing if user is logged out on restricted tracking/ATS screens
  useEffect(() => {
    if (!isLoggedIn && (currentStep === JourneyStep.SUCCESS || currentStep === JourneyStep.ATS_PROCESSING)) {
      onChangeStep(JourneyStep.BROWSE_JOBS);
    }
  }, [isLoggedIn, currentStep, onChangeStep]);

  // Helper to trigger referral click
  const handleReferralClick = (source: ReferralSource) => {
    onChangeReferral(source);
    triggerStepChange(JourneyStep.EVP_HERO);
  };

  // Run ATS Simulator
  const runAtsSimulation = () => {
    setAtsProgress(0);
    setAtsLogs([]);
    setAtsResult(null);

    const targetJob = selectedJob || DUMMY_JOBS[0];
    const logMessages = [
      { msg: 'Menginisialisasi modul parsing CV Telkomsel ATS...', type: 'info' as const },
      { msg: 'Membaca berkas resume: ' + (form.cvFileName || 'CV_Candidate_Generated.pdf'), type: 'info' as const },
      { msg: 'Ekstraksi teks via PDF OCR Engine selesai...', type: 'success' as const },
      { msg: 'Menganalisis profil pelamar: ' + form.fullName, type: 'info' as const },
      { msg: 'Mendeteksi kecocokan kata kunci teknis (Hard Skills)...', type: 'process' as const },
      { msg: 'Membandingkan kualifikasi minimum jabatan: ' + targetJob.title, type: 'process' as const },
      { msg: 'Mengevaluasi tautan profesional (LinkedIn & Portofolio)...', type: 'info' as const },
      { msg: 'Mengkalkulasi skor ATS Match Score...', type: 'process' as const },
      { msg: 'Analisis rampung. Berkas lolos filter kualifikasi dasar!', type: 'success' as const },
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < logMessages.length) {
        const date = new Date();
        const timestamp = `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}:${date.getSeconds().toString().padStart(2, '0')}`;
        
        const currentLog = logMessages[currentLogIndex];
        setAtsLogs(prev => [...prev, {
          timestamp,
          message: currentLog.msg,
          type: currentLog.type
        }]);

        setAtsProgress(prev => Math.min(prev + 12, 100));
        currentLogIndex++;
      } else {
        clearInterval(interval);
        setAtsProgress(100);

        // Generate scoring based on keywords matching
        const jobKeywords = targetJob.keywords;
        const matched = jobKeywords.slice(0, Math.ceil(jobKeywords.length * 0.8)); // Simulate 80% matching
        const missing = jobKeywords.slice(Math.ceil(jobKeywords.length * 0.8));

        const score = Math.floor(75 + Math.random() * 20); // 75% - 95%
        onChangeCompatibilityScore(score);

        setAtsResult({
          score,
          matchedKeywords: matched,
          missingKeywords: missing,
          resumeCompleteness: 90,
          feedback: [
            'Sangat baik: Memiliki kecocokan tinggi pada kata kunci inti: ' + matched.slice(0, 3).join(', '),
            'Saran perbaikan: Tambahkan sertifikasi atau sertifikat kerja yang relevan dengan ' + (missing[0] || 'Cloud platforms'),
            'Link LinkedIn terdeteksi valid dan berbobot tinggi bagi perekrut.'
          ]
        });
      }
    }, 800);

    return () => clearInterval(interval);
  };

  // Watch for ATS start
  useEffect(() => {
    if (currentStep === JourneyStep.ATS_PROCESSING) {
      const cleanup = runAtsSimulation();
      return cleanup;
    }
  }, [currentStep]);

  // Handle Quiz selection
  const handleToggleSkill = (skill: string) => {
    setQuizSkills(prev => 
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const handleToggleInterest = (interest: string) => {
    setQuizInterests(prev => 
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  // Process Quiz Compatibility
  const handleCalculateCompatibility = () => {
    if (quizSkills.length === 0 && quizInterests.length === 0) {
      alert('Pilih minimal satu skill atau minat terlebih dahulu!');
      return;
    }

    // Simple matching algorithm to find best dummy job
    let bestJob = DUMMY_JOBS[0];
    let maxMatch = 0;

    DUMMY_JOBS.forEach(job => {
      let matchCount = 0;
      // Match keywords
      job.keywords.forEach(kw => {
        if (quizSkills.some(qs => kw.toLowerCase().includes(qs.toLowerCase()) || qs.toLowerCase().includes(kw.toLowerCase()))) {
          matchCount += 2;
        }
      });
      // Match department interests
      if (job.department.toLowerCase().includes('tech') && quizInterests.includes('Coding')) matchCount += 3;
      if (job.department.toLowerCase().includes('marketing') && quizInterests.includes('Digital Marketing')) matchCount += 3;
      if (job.department.toLowerCase().includes('product') && quizInterests.includes('Design')) matchCount += 3;
      if (job.department.toLowerCase().includes('sales') && quizInterests.includes('B2B Deals')) matchCount += 3;

      // Filter experience level
      if (job.category === 'fresh_grad' && quizExp <= 1) matchCount += 2;
      if (job.category === 'experienced' && quizExp > 1) matchCount += 2;

      if (matchCount > maxMatch) {
        maxMatch = matchCount;
        bestJob = job;
      }
    });

    const calculatedScore = Math.min(60 + (maxMatch * 5), 98);
    onChangeCompatibilityScore(calculatedScore);
    setRecommendedJob(bestJob);
  };

  // Handle Preset CV Selectors for quick mock testing
  const selectPresetCv = (candidateName: string, profileType: 'frontend' | 'graduate') => {
    if (profileType === 'frontend') {
      setForm(prev => ({
        ...prev,
        fullName: candidateName,
        email: candidateName.toLowerCase().replace(/\s+/g, '') + '@gmail.com',
        phone: '0812' + Math.floor(10000000 + Math.random() * 90000000),
        categorySelected: 'experienced',
        linkedinProfile: 'linkedin.com/in/' + candidateName.toLowerCase().replace(/\s+/g, ''),
        portfolioUrl: 'github.com/' + candidateName.toLowerCase().replace(/\s+/g, ''),
        cvFileName: `CV_${candidateName.replace(/\s+/g, '_')}_Senior_Frontend.pdf`,
        coverLetter: 'Saya sangat tertarik dengan kesempatan bergabung sebagai Frontend Specialist di tim MyTelkomsel. Saya memiliki pengalaman 3 tahun merancang arsitektur web modern yang responsif.'
      }));
    } else {
      setForm(prev => ({
        ...prev,
        fullName: candidateName,
        email: candidateName.toLowerCase().replace(/\s+/g, '') + '@student.ui.ac.id',
        phone: '0811' + Math.floor(10000000 + Math.random() * 90000000),
        categorySelected: 'fresh_grad',
        linkedinProfile: 'linkedin.com/in/' + candidateName.toLowerCase().replace(/\s+/g, ''),
        portfolioUrl: 'behance.net/' + candidateName.toLowerCase().replace(/\s+/g, ''),
        cvFileName: `CV_${candidateName.replace(/\s+/g, '_')}_Fresh_Graduate.pdf`,
        coverLetter: 'Sebagai lulusan baru Ilmu Komputer yang bersemangat tinggi, saya ingin melamar di program Great People Trainee Program (GPTP) Telkomsel Tech Track untuk berakselerasi dan mengabdi pada negeri.'
      }));
    }
  };

  // Validate form submission
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!form.fullName) errors.fullName = 'Nama lengkap wajib diisi';
    if (!form.email) errors.email = 'Email wajib diisi';
    if (!form.phone) errors.phone = 'Nomor HP wajib diisi';
    if (!form.cvFileName) errors.cvFileName = 'Wajib memilih/mengunggah CV Anda';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});

    // Auto account creation if not logged in
    if (!isLoggedIn) {
      setUserProfile({
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        cvFileName: form.cvFileName,
        workCompany: 'Telkomsel Candidate',
        workType: 'Full-time',
        workRole: 'Candidate',
        workCurrent: true,
        workStartDate: '01-Jul-2026',
        workEndDate: '',
        workDuration: '1',
        workDescription: 'Akun otomatis dibuat saat melamar posisi ' + (selectedJob?.title || 'Telkomsel')
      });
      setIsLoggedIn(true);
      // Show toast / window alert
      alert(`Akun kamu otomatis dibuat menggunakan ${form.email}. Cek inbox untuk aktivasi.`);
    }

    triggerStepChange(JourneyStep.ATS_PROCESSING);
  };

  // Filter Jobs based on selectedCategory, search query, dept, loc
  const filteredJobs = DUMMY_JOBS.filter(job => {
    const matchesCategory = 
      selectedCategory === 'all' || 
      job.category === selectedCategory || 
      job.category === 'both';
    
    const matchesSearch = 
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.keywords.some(kw => kw.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesDept = selectedDept === 'all' || job.department === selectedDept;
    const matchesLoc = selectedLoc === 'all' || job.location === selectedLoc;

    return matchesCategory && matchesSearch && matchesDept && matchesLoc;
  });

  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden flex flex-col h-full" id="career-portal-container">
      {/* Dynamic Header */}
      <div className="border-b border-gray-100 bg-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src={telkomselLogo} alt="Telkomsel" className="h-10 w-auto" />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-widest font-extrabold text-brand-red font-sans">CAREERS PORTAL</span>
              <span className="text-[10px] bg-red-100 text-brand-red px-1.5 py-0.2 rounded font-bold font-mono">2026 EDITION</span>
            </div>
            <h1 className="text-base font-extrabold text-gray-900 tracking-tight">Telkomsel Career Candidate Journey</h1>
          </div>
        </div>

        {/* Quick Back & Reset tools */}
        <div className="flex items-center gap-2">
          {currentStep !== JourneyStep.REFERRAL && (
            <button
              onClick={() => {
                // Navigate back
                const steps = Object.values(JourneyStep);
                const prevIdx = steps.indexOf(currentStep) - 1;
                if (prevIdx >= 0) {
                  onChangeStep(steps[prevIdx]);
                }
              }}
              className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-50 border border-gray-200 hover:bg-gray-100 rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Kembali
            </button>
          )}

          <button
            onClick={() => {
              // Reset
              onChangeStep(JourneyStep.REFERRAL);
              onChangeReferral('direct');
              onSelectJob(null);
              onChangeCompatibilityScore(null);
              setQuizSkills([]);
              setQuizInterests([]);
              setRecommendedJob(null);
              setForm({
                fullName: '',
                email: '',
                phone: '',
                categorySelected: 'experienced',
                linkedinProfile: '',
                portfolioUrl: '',
                cvFileName: '',
                coverLetter: ''
              });
              setFormErrors({});
              setHasSubmittedApplication(false);
            }}
            className="px-3 py-1.5 text-xs font-semibold text-brand-red bg-red-50 hover:bg-red-100 rounded-lg flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset Journey
          </button>
        </div>
      </div>

      {/* Main Panel Content - Multi Step Form Router */}
      <div className="flex-1 overflow-y-auto p-6 bg-slate-50/30">
        <AnimatePresence mode="wait">
          {/* STEP 1: REFERRAL SOURCE SELECTOR */}
          {currentStep === JourneyStep.REFERRAL && (
            <motion.div
              key="step-referral"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-2xl mx-auto space-y-6 py-4"
            >
              <div className="text-center space-y-2">
                <div className="inline-flex p-3 bg-red-100/60 text-brand-red rounded-full">
                  <Globe className="w-7 h-7" />
                </div>
                <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">Pilih Gerbang Masuk Portal Karir</h2>
                <p className="text-sm text-gray-600 max-w-md mx-auto">
                  Sistem kami mendeteksi asal rujukan pelamar (UTM Tracking) secara real-time. Pilih salah satu gerbang masuk di bawah ini untuk memulai pencarian karir terintegrasi:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                {/* LinkedIn Card */}
                <div 
                  onClick={() => handleReferralClick('linkedin')}
                  className="bg-white border-2 border-gray-100 hover:border-brand-red rounded-2xl p-5 cursor-pointer shadow-sm hover:shadow-md transition-all group flex flex-col justify-between h-48 text-left"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-[#0077B5]/10 text-[#0077B5] flex items-center justify-center mb-4">
                      <Linkedin className="w-5 h-5 fill-current" />
                    </div>
                    <h3 className="font-bold text-gray-900 group-hover:text-brand-red transition-colors">LinkedIn Campaign</h3>
                    <p className="text-xs text-gray-500 mt-2">Kandidat membaca postingan rekruter Telkomsel lalu mengklik tautan lamaran.</p>
                  </div>
                  <span className="text-xs font-bold text-brand-red flex items-center gap-1 group-hover:underline mt-4">
                    Masuk lewat LinkedIn <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Instagram Card */}
                <div 
                  onClick={() => handleReferralClick('instagram')}
                  className="bg-white border-2 border-gray-100 hover:border-brand-red rounded-2xl p-5 cursor-pointer shadow-sm hover:shadow-md transition-all group flex flex-col justify-between h-48 text-left"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white flex items-center justify-center mb-4">
                      <Instagram className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-gray-900 group-hover:text-brand-red transition-colors">Instagram Bio / Story</h3>
                    <p className="text-xs text-gray-500 mt-2">Kandidat melihat info lowongan di akun @lifeattelkomsel dan mengklik link di Bio.</p>
                  </div>
                  <span className="text-xs font-bold text-brand-red flex items-center gap-1 group-hover:underline mt-4">
                    Masuk lewat Instagram <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Google Search Card */}
                <div 
                  onClick={() => handleReferralClick('google')}
                  className="bg-white border-2 border-gray-100 hover:border-brand-red rounded-2xl p-5 cursor-pointer shadow-sm hover:shadow-md transition-all group flex flex-col justify-between h-48 text-left"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                      <Search className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-gray-900 group-hover:text-brand-red transition-colors">Google Search</h3>
                    <p className="text-xs text-gray-500 mt-2">Kandidat mengetik kata kunci "Karir BUMN Telkomsel" di mesin pencarian.</p>
                  </div>
                  <span className="text-xs font-bold text-brand-red flex items-center gap-1 group-hover:underline mt-4">
                    Masuk lewat Pencarian <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* Direct Access Mock link */}
              <div className="text-center pt-2">
                <button 
                  onClick={() => handleReferralClick('direct')}
                  className="text-xs text-gray-500 hover:text-brand-red underline inline-flex items-center gap-1 font-medium"
                >
                  Atau Masuk via Akses Langsung (Direct URL) <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: HERO SECTION & DYNAMIC CAREER HOME */}
          {currentStep === JourneyStep.EVP_HERO && (
            <motion.div
              key="step-evp"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              className="space-y-12 text-left"
            >
              {/* Top UTM analytics tracker banner */}
              <div className="p-3 bg-red-50/70 border border-red-100 rounded-2xl flex flex-col sm:flex-row items-center justify-between text-xs gap-2">
                <span className="text-[#E00025] font-bold flex items-center gap-1">
                  <Sparkles className="w-4 h-4 animate-pulse" />
                  Referral Campaign:
                </span>
                <span className="font-mono bg-white px-3 py-1 rounded-full border border-red-200 text-gray-700 font-bold uppercase text-[10px]">
                  utm_source={referralSource} & utm_campaign=life_at_telkomsel
                </span>
              </div>

              {/* Quick Navigation to Tracking System */}
              <div className="bg-[#00529C]/5 border border-[#00529C]/15 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#00529C] text-white flex items-center justify-center font-bold shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-extrabold text-sm text-gray-900 leading-tight">Sudah Mengirimkan Lamaran?</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Lacak status seleksi real-time, online test, wawancara, hingga penawaran kerja Anda.</p>
                  </div>
                </div>
                <button
                  onClick={() => triggerStepChange(JourneyStep.SUCCESS)}
                  className="px-5 py-2.5 bg-[#00529C] hover:bg-[#00417A] text-white text-xs font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  Riwayat & Lacak Lamaran
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Main Hero Section: Dare to LEAD with us? */}
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#E00025] via-[#B0001D] to-[#7A0012] text-white p-8 md:p-12 shadow-xl">
                {/* Decorative background glow circles */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-black/10 rounded-full blur-2xl pointer-events-none"></div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                  <div className="lg:col-span-7 space-y-6">
                    <span className="inline-block bg-white/25 text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider border border-white/10">
                      TELKOMSEL CAREER OPPORTUNITIES
                    </span>
                    <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
                      Dare to <span className="text-amber-300">LEAD</span> with us? 🚀
                    </h2>
                    <p className="text-red-50 text-sm md:text-base leading-relaxed font-medium">
                      In Telkomsel we believe the biggest risk is standing still, that's why we LEAD! Bergabunglah dengan garda terdepan transformasi digital Indonesia.
                    </p>

                    <div className="pt-3 flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={() => triggerStepChange(JourneyStep.CATEGORY)}
                        className="px-6 py-3 bg-white text-[#E00025] font-bold rounded-xl hover:bg-red-50 shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
                      >
                        Lihat Semua Lowongan
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => triggerStepChange(JourneyStep.ROLE_MATCH)}
                        className="px-6 py-3 bg-white/15 text-white font-bold rounded-xl hover:bg-white/25 border border-white/20 transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4 text-amber-300" />
                        Cari Rekomendasi Karir
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 space-y-4">
                    <h3 className="font-bold text-sm text-yellow-300 border-b border-white/10 pb-2 flex items-center gap-1.5">
                      <Users className="w-4 h-4" />
                      What you can expect at Telkomsel:
                    </h3>
                    <ul className="space-y-3 text-xs text-red-50">
                      <li className="flex gap-2 items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-300 shrink-0 mt-1.5"></span>
                        <div>
                          <strong className="text-white block">Limitless Path To Grow</strong>
                          Belajar mandiri didukung platform premium & sertifikasi global gratis.
                        </div>
                      </li>
                      <li className="flex gap-2 items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-300 shrink-0 mt-1.5"></span>
                        <div>
                          <strong className="text-white block">Excellent Working Experience</strong>
                          Sistem kerja fleksibel dengan keseimbangan kehidupan kerja terbaik.
                        </div>
                      </li>
                      <li className="flex gap-2 items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-300 shrink-0 mt-1.5"></span>
                        <div>
                          <strong className="text-white block">Act to Empower Society</strong>
                          Setiap kode & proyek berkontribusi langsung pada kesejahteraan bangsa.
                        </div>
                      </li>
                      <li className="flex gap-2 items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-300 shrink-0 mt-1.5"></span>
                        <div>
                          <strong className="text-white block">Driving Innovation</strong>
                          Bekerja dengan teknologi modern berskala jutaan transaksi data harian.
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* New EVP Selling Points Section */}
              <div className="space-y-6 pt-4">
                <div className="text-center md:text-left space-y-1">
                  <div className="inline-flex items-center gap-1.5 bg-red-50 text-[#E00025] text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-red-100 mb-1 font-sans">
                    ✨ GROW WITH TELKOMSEL
                  </div>
                  <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight font-sans uppercase">Grow with Telkomsel</h3>
                  <p className="text-sm text-gray-500">Lebih dari sekadar tempat bekerja, kami membangun ekosistem digital terbaik untuk merajut kolaborasi, merintis inovasi berkelanjutan, dan menciptakan dampak nyata bagi kemajuan bangsa.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Card 1 */}
                  <div className="bg-[#0B2240] text-white rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-lg border border-slate-850 flex flex-col justify-between group hover:scale-[1.01] transition-transform duration-300 text-left">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none"></div>
                    <div className="space-y-4 relative z-10">
                      <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
                        <Cpu className="w-6 h-6 text-amber-300" />
                      </div>
                      <h4 className="text-lg md:text-xl font-extrabold tracking-tight leading-snug">
                        A Community That Empowers Society Through Technology
                      </h4>
                      <p className="text-xs text-blue-100/80 leading-relaxed">
                        Menjadi wadah kolaborasi para inovator untuk merancang solusi teknologi digital berdampak sosial nyata (social impact) demi memberdayakan seluruh lapisan masyarakat Indonesia.
                      </p>
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="bg-[#0B2240] text-white rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-lg border border-slate-855 flex flex-col justify-between group hover:scale-[1.01] transition-transform duration-300 text-left">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-2xl pointer-events-none"></div>
                    <div className="space-y-4 relative z-10">
                      <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
                        <Sparkles className="w-6 h-6 text-yellow-300 animate-pulse" />
                      </div>
                      <h4 className="text-lg md:text-xl font-extrabold tracking-tight leading-snug">
                        A Playground to Innovate Innovation
                      </h4>
                      <p className="text-xs text-blue-100/80 leading-relaxed">
                        Menyediakan ruang bereksperimen yang kasual, lincah (agile), dan suportif, menumbuhkan keberanian mengambil risiko kreatif untuk melahirkan inovasi disruptif tanpa batas.
                      </p>
                    </div>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-[#0B2240] text-white rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-lg border border-slate-860 flex flex-col justify-between group hover:scale-[1.01] transition-transform duration-300 text-left">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none"></div>
                    <div className="space-y-4 relative z-10">
                      <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
                        <TrendingUp className="w-6 h-6 text-emerald-300" />
                      </div>
                      <h4 className="text-lg md:text-xl font-extrabold tracking-tight leading-snug">
                        A Champion Brand for Champion
                      </h4>
                      <p className="text-xs text-blue-100/80 leading-relaxed">
                        Ekosistem terdepan yang dirancang untuk mengasah talenta unggulan dengan program akselerasi karir, penawaran kompensasi yang kompetitif, serta stabilitas karir masa depan yang kuat.
                      </p>
                    </div>
                  </div>

                  {/* Card 4 */}
                  <div className="bg-[#0B2240] text-white rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-lg border border-slate-865 flex flex-col justify-between group hover:scale-[1.01] transition-transform duration-300 text-left">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>
                    <div className="space-y-4 relative z-10">
                      <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
                        <Users className="w-6 h-6 text-sky-300" />
                      </div>
                      <h4 className="text-lg md:text-xl font-extrabold tracking-tight leading-snug">
                        A Community to Thrive Together
                      </h4>
                      <p className="text-xs text-blue-100/80 leading-relaxed">
                        Membangun budaya kebersamaan yang inklusif, suportif, dan penuh kekeluargaan bersama rekan kerja berkualitas tinggi di bawah kepemimpinan berintegritas.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Life at Telkomsel: Photo Grid Section */}
              <div className="space-y-4">
                <div className="text-center md:text-left space-y-1">
                  <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight font-sans">Life at Telkomsel</h3>
                  <p className="text-sm text-gray-500">Melihat keseruan ruang kerja, kolaborasi lintas tim, dan harmoni kerja kami sehari-hari.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* Card 1 */}
                  <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md transition-all group">
                    <div className="h-44 bg-slate-100 relative flex items-center justify-center p-4">
                      {/* Placeholder SVG representation for a stylish clean UI */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-slate-200 to-slate-100 opacity-60"></div>
                      <div className="z-10 text-center space-y-2">
                        <Users className="w-8 h-8 text-red-500 mx-auto" />
                        <span className="text-[11px] font-mono font-bold text-gray-600">WORKSPACE COLLABORATION</span>
                      </div>
                    </div>
                    <div className="p-4 text-left">
                      <h4 className="font-bold text-xs text-gray-900">Ruang Kolaborasi Modern</h4>
                      <p className="text-[11px] text-gray-500 mt-1">Meja komunal fleksibel & minim sekat untuk menunjang keterbukaan ide kreatif.</p>
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md transition-all group">
                    <div className="h-44 bg-slate-100 relative flex items-center justify-center p-4">
                      <div className="absolute inset-0 bg-gradient-to-tr from-slate-200 to-slate-100 opacity-60"></div>
                      <div className="z-10 text-center space-y-2">
                        <Sparkles className="w-8 h-8 text-amber-500 mx-auto animate-pulse" />
                        <span className="text-[11px] font-mono font-bold text-gray-600">AFTERNOON MUSIC SESSION</span>
                      </div>
                    </div>
                    <div className="p-4 text-left">
                      <h4 className="font-bold text-xs text-gray-900">Sesi Jamming Santai</h4>
                      <p className="text-[11px] text-gray-500 mt-1">Gitar akustik selalu siap di lounge utama untuk menyegarkan pikiran di sela sprint backlog.</p>
                    </div>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md transition-all group">
                    <div className="h-44 bg-slate-100 relative flex items-center justify-center p-4">
                      <div className="absolute inset-0 bg-gradient-to-tr from-slate-200 to-slate-100 opacity-60"></div>
                      <div className="z-10 text-center space-y-2">
                        <Briefcase className="w-8 h-8 text-teal-500 mx-auto" />
                        <span className="text-[11px] font-mono font-bold text-gray-600">FOOSBALL TOURNAMENT</span>
                      </div>
                    </div>
                    <div className="p-4 text-left">
                      <h4 className="font-bold text-xs text-gray-900">Kompetisi Foosball Seru</h4>
                      <p className="text-[11px] text-gray-500 mt-1">Rivalitas sehat di meja foosball yang selalu ramai saat jam istirahat makan siang.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Kenali Direktorat di Telkomsel Section */}
              <div className="space-y-6 pt-4">
                <div className="text-center md:text-left space-y-1">
                  <div className="inline-flex items-center gap-1.5 bg-red-50 text-[#E00025] text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-red-100 mb-1 font-sans">
                    🏢 MEET OUR TEAMS
                  </div>
                  <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight font-sans uppercase">MEET OUR TEAMS</h3>
                  <p className="text-sm text-gray-500">Mulai langkah karir terbaikmu! Cari tahu kontribusi dan misi utama di setiap direktorat kami.</p>
                </div>

                {/* Interactive Grid and Spotlight */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left Column: Grid list of Directorates (Quick select buttons) */}
                  <div className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-2.5">
                    {[
                      { name: 'Human Capital Management', abbrev: 'HCM', color: 'border-purple-200 bg-purple-50/20 text-purple-700', icon: Users },
                      { name: 'Finance', abbrev: 'FIN', color: 'border-amber-200 bg-amber-50/20 text-amber-700', icon: Coins },
                      { name: 'Network', abbrev: 'NET', color: 'border-blue-200 bg-blue-50/20 text-blue-700', icon: Wifi },
                      { name: 'IT (Information Technology)', abbrev: 'IT', color: 'border-emerald-200 bg-emerald-50/20 text-emerald-700', icon: Cpu },
                      { name: 'Sales', abbrev: 'SLS', color: 'border-sky-200 bg-sky-50/20 text-sky-700', icon: Briefcase },
                      { name: 'Marketing', abbrev: 'MKT', color: 'border-rose-200 bg-rose-50/20 text-rose-700', icon: Megaphone },
                      { name: 'PnT (Planning & Transformation)', abbrev: 'PnT', color: 'border-cyan-200 bg-cyan-50/20 text-cyan-700', icon: RefreshCw },
                      { name: 'CEO Office', abbrev: 'CEO', color: 'border-slate-300 bg-slate-50 text-slate-700', icon: Shield }
                    ].map((dir, idx) => {
                      const isSelected = activeDirectorate === idx;
                      const DirIcon = dir.icon;
                      return (
                        <button
                          key={idx}
                          onClick={() => setActiveDirectorate(idx)}
                          className={`p-3.5 border rounded-2xl text-left transition-all flex items-center justify-between gap-3 cursor-pointer ${
                            isSelected 
                              ? 'bg-red-50/85 border-[#E00025] shadow-xs text-gray-900 font-extrabold ring-1 ring-[#E00025]/20' 
                              : 'bg-white border-gray-100 hover:bg-gray-50 text-gray-700'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border ${
                              isSelected ? 'bg-red-500 text-white border-red-500' : dir.color
                            }`}>
                              <DirIcon className="w-4 h-4" />
                            </div>
                            <div className="space-y-0.5">
                              <div className="text-xs font-bold leading-tight line-clamp-1">{dir.name}</div>
                              <div className="text-[10px] font-mono font-bold text-gray-400">{dir.abbrev} Directorate</div>
                            </div>
                          </div>
                          <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'text-[#E00025] translate-x-0.5' : 'text-gray-300'}`} />
                        </button>
                      );
                    })}
                  </div>

                  {/* Right Column: Directorate Detailed Spotlight Container */}
                  <div className="lg:col-span-7 bg-white border border-gray-100 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-xs relative text-left">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-red-50 to-transparent rounded-full opacity-60 pointer-events-none blur-xl"></div>
                    
                    <div className="space-y-6 relative z-10">
                      {/* Active Spotlight Header */}
                      {[
                        { 
                          name: 'Human Capital Management', 
                          abbrev: 'HCM', 
                          mission: 'Mengelola talenta terbaik bangsa, menyusun rancangan organisasi yang lincah (agile), serta mengawal budaya kerja digital berkelas dunia demi mendukung seluruh klan inovasi Telkomsel.',
                          roles: ['HR Business Partner', 'People Analytics Specialist', 'Learning & Development Partner', 'Talent Acquisition Partner'],
                          dept: 'Human Capital Management',
                          query: 'Trainee'
                        },
                        { 
                          name: 'Finance', 
                          abbrev: 'FIN', 
                          mission: 'Mengelola arus kas perusahaan secara strategis, memformulasikan alokasi anggaran investasi korporasi, serta memastikan akuntansi tata kelola keuangan yang transparan demi menjamin keberlanjutan roda bisnis.',
                          roles: ['Financial Analyst', 'Corporate Accountant', 'Internal Auditor Specialist', 'Strategic Procurement Partner'],
                          dept: 'Finance',
                          query: 'Manager'
                        },
                        { 
                          name: 'Network', 
                          abbrev: 'NET', 
                          mission: 'Merancang, membangun, dan memelihara infrastruktur jaringan telekomunikasi seluler terluas di seluruh pelosok Indonesia, serta memimpin implementasi masif teknologi 5G mutakhir.',
                          roles: ['Radio Frequency (RF) Planner', 'Core Network Specialist', 'Fiber Transmission Engineer', 'Infrastructure Operations Lead'],
                          dept: 'Network',
                          query: 'Network'
                        },
                        { 
                          name: 'IT (Information Technology)', 
                          abbrev: 'IT', 
                          mission: 'Mengembangkan arsitektur software berkinerja tinggi, sistem cloud hibrida, platform big data/AI, serta merancang fitur aplikasi super-app MyTelkomsel yang diandalkan puluhan juta pengguna harian.',
                          roles: ['Frontend Developer', 'Backend Software Engineer (Go/Node.js)', 'Cloud Architect', 'Cybersecurity Specialist', 'Data Engineer'],
                          dept: 'IT (Information Technology)',
                          query: 'Frontend'
                        },
                        { 
                          name: 'Sales', 
                          abbrev: 'SLS', 
                          mission: 'Ujung tombak penetrasi pasar retail dan korporasi, mengelola distribusi solusi B2B eksklusif Telkomsel Enterprise, serta mempererat kemitraan dengan ribuan UMKM dan korporasi berskala nasional.',
                          roles: ['Enterprise Key Account Manager', 'Regional Sales Representative', 'Retail Channel Coordinator', 'Sales Operations Analyst'],
                          dept: 'Sales',
                          query: 'Enterprise'
                        },
                        { 
                          name: 'Marketing', 
                          abbrev: 'MKT', 
                          mission: 'Merancang identitas brand terdepan yang dicintai pelanggan, menganalisis perilaku pasar secara mendalam, serta meluncurkan produk komersial inovatif seperti Halo, By.U, dan IndiHome.',
                          roles: ['Brand Manager', 'Product Marketing Specialist', 'Digital Campaign Planner', 'Market Insight Researcher'],
                          dept: 'Marketing',
                          query: 'Marketing'
                        },
                        { 
                          name: 'Planning & Transformation', 
                          abbrev: 'PnT', 
                          mission: 'Merumuskan arah langkah strategis jangka panjang korporasi, mengawal program transformasi digital terintegrasi, serta membidangi penjajakan bisnis baru di luar telekomunikasi tradisional (Broadband & Digital Services).',
                          roles: ['Business Transformation PMO', 'Corporate Strategy Analyst', 'Strategic Project Management', 'Corporate Development Lead'],
                          dept: 'Planning & Transformation',
                          query: 'Design'
                        },
                        { 
                          name: 'CEO Office', 
                          abbrev: 'CEO', 
                          mission: 'Mendukung jajaran eksekutif direksi dalam pengambilan keputusan bisnis kritis nasional, mengelola hubungan eksternal publik/investor, serta merumuskan kepatuhan tata kelola perusahaan yang unggul.',
                          roles: ['Executive Assistant', 'Public Relations Specialist', 'Investor Relations Analyst', 'Corporate Communications Specialist'],
                          dept: 'CEO Office',
                          query: 'Trainee'
                        }
                      ].map((item, idx) => {
                        if (activeDirectorate !== idx) return null;
                        return (
                          <div key={idx} className="space-y-6 animate-fadeIn text-left">
                            <div className="border-b border-gray-100 pb-4">
                              <span className="text-[9px] font-mono font-extrabold text-[#E00025] uppercase tracking-widest block mb-1">
                                {item.abbrev} TEAM DIRECTORY
                              </span>
                              <h4 className="text-xl md:text-2xl font-extrabold text-[#00529C] font-sans leading-tight">
                                {item.name}
                              </h4>
                            </div>

                            <p className="text-sm text-gray-600 leading-relaxed font-sans">
                              {item.mission}
                            </p>

                            <div className="pt-4 border-t border-gray-50 flex justify-end">
                              <button
                                onClick={() => {
                                  setSelectedDept(item.dept);
                                  setSearchQuery(item.query);
                                  triggerStepChange(JourneyStep.BROWSE_JOBS);
                                }}
                                className="px-5 py-3 bg-[#E00025] hover:bg-[#c0001f] text-white text-xs font-bold rounded-xl shadow-xs hover:shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
                              >
                                Cari Lowongan di {item.abbrev}
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Employee Thoughts: Our Word About Telkomsel */}
              <div className="space-y-4">
                <div className="text-center md:text-left space-y-1">
                  <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight">Our Word About Telkomsel</h3>
                  <p className="text-sm text-gray-500">Mendengar kisah nyata langsung dari karyawan yang bertumbuh bersama kami di Telkomsel.</p>
                </div>

                <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row gap-8 items-start">
                  {/* Left Column - List of Employees */}
                  <div className="grid grid-cols-3 md:grid-cols-1 gap-3 shrink-0 w-full md:w-56">
                    {[
                      { name: 'William Yanuar Setiady', role: 'Manager Home LTE Marketing', dept: 'Marketing & Digital' },
                      { name: 'Triandini Rachel', role: 'Senior Frontend Specialist', dept: 'Technology & IT' },
                      { name: 'As Syifa Fadiah', role: 'Talent Acquisition Partner', dept: 'Human Capital' }
                    ].map((emp, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveEmployee(i)}
                        className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                          activeEmployee === i 
                            ? 'bg-red-50/50 border-red-200 shadow-xs' 
                            : 'bg-gray-50/50 border-gray-100 hover:bg-gray-50'
                        }`}
                      >
                        <div>
                          <div className="font-bold text-xs text-gray-900 line-clamp-1">{emp.name}</div>
                          <div className="text-[10px] text-gray-500 mt-0.5 line-clamp-1">{emp.role}</div>
                        </div>
                        <span className={`text-[9px] font-bold mt-2 uppercase tracking-wider block ${
                          activeEmployee === i ? 'text-[#E00025]' : 'text-gray-400'
                        }`}>
                          {emp.dept}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Right Column - Selected Employee Detail Quote */}
                  <div className="flex-1 bg-gray-50/50 border border-gray-100/60 rounded-2xl p-5 relative min-h-48 flex flex-col justify-between text-left">
                    <span className="text-5xl text-red-200 font-serif absolute top-3 left-4 select-none">“</span>
                    <div className="relative z-10 pt-4 space-y-3">
                      <p className="text-xs text-gray-700 italic leading-relaxed">
                        {activeEmployee === 0 && (
                          "Bekerja di Telkomsel memperkenalkan saya pada beragam produk and tantangan yang dihadapi, membuat saya berkembang secara personal dan profesional. Buat saya, bergabung di tim Digital Prodigy seperti jadi bagian dari komunitas tech-expert. Kesempatan baru terbuka lebar untuk menangani banyak project di berbagai playground dan belajar langsung dari mereka yang terbaik di industri."
                        )}
                        {activeEmployee === 1 && (
                          "Proses rekrutmen di Telkomsel dikemas sangat ramah kandidat. Dengan sistem pemrosesan CV digital yang canggih, kami didorong untuk mengunggah portfolio secara instan. Budaya hybrid working di sini memberi saya fleksibilitas penuh menjaga keseimbangan produktivitas dan kepuasan hidup."
                        )}
                        {activeEmployee === 2 && (
                          "Kami berkomitmen memastikan setiap calon pelamar mendapat pengalaman yang setara, cepat, dan transparan. Di Telkomsel, pendaftaran tidak lagi membingungkan. Kami mengutamakan kesesuaian keahlian, keterbukaan masukan, dan kepuasan kandidat sejak kunjungan pertama mereka ke halaman karir."
                        )}
                      </p>
                    </div>

                    <div className="border-t border-gray-100 pt-4 mt-4 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center font-bold text-xs text-[#E00025] shrink-0">
                        {activeEmployee === 0 ? 'W' : activeEmployee === 1 ? 'T' : 'A'}
                      </div>
                      <div>
                        <div className="font-bold text-xs text-gray-900">
                          {activeEmployee === 0 ? 'William Yanuar Setiady' : activeEmployee === 1 ? 'Triandini Rachel' : 'As Syifa Fadiah'}
                        </div>
                        <div className="text-[10px] text-gray-500">
                          {activeEmployee === 0 ? 'Manager Home LTE Marketing' : activeEmployee === 1 ? 'Senior Frontend Specialist' : 'Talent Acquisition Partner'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Awards: We're the best place to work & always strive to be better! */}
              <div className="space-y-4">
                <div className="text-center md:text-left space-y-1">
                  <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight">Our Outstanding Recognition</h3>
                  <p className="text-sm text-gray-500">Menghadirkan standar pengelolaan SDM terbaik yang diakui oleh berbagai lembaga kredibel nasional & internasional.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Award 1 */}
                  <div className="p-5 bg-white border border-gray-100 rounded-2xl flex gap-3 text-left shadow-xs">
                    <span className="text-2xl mt-0.5 shrink-0">🏆</span>
                    <div className="space-y-1">
                      <h4 className="font-bold text-xs text-gray-900">HR Asia Awards</h4>
                      <p className="text-[11px] text-gray-500 leading-relaxed">
                        Dianugerahi <strong>Golden Harmonia Trophy</strong> sebagai salah satu perusahaan terbaik untuk bekerja di Asia (Best Companies to Work for in Asia) selama lima tahun berturut-turut hingga 2025/2026.
                      </p>
                    </div>
                  </div>

                  {/* Award 2 */}
                  <div className="p-5 bg-white border border-gray-100 rounded-2xl flex gap-3 text-left shadow-xs">
                    <span className="text-2xl mt-0.5 shrink-0">🌟</span>
                    <div className="space-y-1">
                      <h4 className="font-bold text-xs text-gray-900">Detikcom Awards</h4>
                      <p className="text-[11px] text-gray-500 leading-relaxed">
                        Memenangkan kategori penghargaan tertinggi sebagai <strong>Operator Telekomunikasi Terbaik & Terinovatif di Indonesia</strong> atas komitmen digitalisasi tiada henti.
                      </p>
                    </div>
                  </div>

                  {/* Award 3 */}
                  <div className="p-5 bg-white border border-gray-100 rounded-2xl flex gap-3 text-left shadow-xs">
                    <span className="text-2xl mt-0.5 shrink-0">📈</span>
                    <div className="space-y-1">
                      <h4 className="font-bold text-xs text-gray-900">Most Reputable Companies</h4>
                      <p className="text-[11px] text-gray-500 leading-relaxed">
                        Meraih predikat <strong>Excellence</strong> dalam Indonesia Most Reputable Companies kategori Telekomunikasi berdasarkan indeks kepuasan talenta eksternal.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Upcoming Events: Join our insight events! */}
              <div className="space-y-4" id="events-section">
                <div className="text-center md:text-left space-y-1">
                  <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight">Join Our Insight Events! ✨</h3>
                  <p className="text-sm text-gray-500">Kesempatan eksklusif untuk belajar langsung, berdiskusi, dan memperluas wawasan karir digitalmu.</p>
                </div>

                <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-lg">
                  <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/10 rounded-full blur-2xl pointer-events-none"></div>
                  <div className="flex flex-col lg:flex-row gap-6 items-center justify-between relative z-10 text-left">
                    <div className="space-y-4 max-w-lg">
                      <span className="inline-flex items-center gap-1.5 bg-red-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                        <Sparkles className="w-3 h-3 text-yellow-300" /> Upcoming Insight Event
                      </span>
                      <h4 className="text-xl md:text-2xl font-extrabold text-white">Telkomsel x Veltica Career Unconference</h4>
                      <div className="flex flex-wrap gap-4 text-xs text-gray-300 pt-1">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-red-400" /> Live on Zoom (Online)
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-red-400" /> 02 Juli 2026, 09:00 - 15:00 WIB
                        </span>
                      </div>
                      <p className="text-xs text-gray-300 leading-relaxed">
                        <strong>Bertumbuh Bersama Para Pemimpin Industri:</strong> Ruang dialog eksklusif bersama tim engineering & product Telkomsel untuk memperluas perspektif karier digital, kepemimpinan modern, dan masa depan telekomunikasi Indonesia.
                      </p>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 w-full lg:w-96 text-left space-y-4">
                      <div className="text-xs text-yellow-300 font-bold flex items-center gap-1">
                        <span>🎟️</span> 50 TIKET GRATIS TERSEDIA!
                      </div>
                      <p className="text-[11px] text-gray-300">
                        Cukup kirimkan berkas lamaran Anda di portal ini untuk berkesempatan mendapatkan tiket eksklusif Unconference kami secara otomatis.
                      </p>
                      <button 
                        onClick={() => triggerStepChange(JourneyStep.CATEGORY)}
                        className="w-full py-2 bg-[#E00025] hover:bg-red-600 text-white font-bold text-xs rounded-xl transition-all shadow-sm"
                      >
                        Daftar Sekarang & Cari Lowongan
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hiring Process Milestones Section */}
              <div className="space-y-4">
                <div className="text-center md:text-left space-y-1">
                  <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight">Proses Rekrutmen Transparan</h3>
                  <p className="text-sm text-gray-500">Bagaimana perjalanan karir baru Anda di Telkomsel bermula:</p>
                </div>

                <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 relative">
                    {/* Step 1 */}
                    <div className="text-left space-y-2 relative">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-red-100 text-[#E00025] font-extrabold text-xs flex items-center justify-center shrink-0">1</span>
                        <div className="font-bold text-xs text-gray-900">Daftar Lowongan</div>
                      </div>
                      <p className="text-[10px] text-gray-500 leading-relaxed">Cari posisi ideal di portal lowongan dan unggah CV serta data kualifikasi terbaik Anda.</p>
                    </div>

                    {/* Step 2 */}
                    <div className="text-left space-y-2 relative">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-red-100 text-[#E00025] font-extrabold text-xs flex items-center justify-center shrink-0">2</span>
                        <div className="font-bold text-xs text-gray-900">Validasi CV</div>
                      </div>
                      <p className="text-[10px] text-gray-500 leading-relaxed">Sistem memvalidasi kecocokan berkas Anda secara instan dan menyimpan data secara aman.</p>
                    </div>

                    {/* Step 3 */}
                    <div className="text-left space-y-2 relative">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-red-100 text-[#E00025] font-extrabold text-xs flex items-center justify-center shrink-0">3</span>
                        <div className="font-bold text-xs text-gray-900">Asesmen Online</div>
                      </div>
                      <p className="text-[10px] text-gray-500 leading-relaxed">Uji kualifikasi teknis, kognitif, atau kemampuan kepemimpinan Anda secara interaktif.</p>
                    </div>

                    {/* Step 4 */}
                    <div className="text-left space-y-2 relative">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-red-100 text-[#E00025] font-extrabold text-xs flex items-center justify-center shrink-0">4</span>
                        <div className="font-bold text-xs text-gray-900">Wawancara</div>
                      </div>
                      <p className="text-[10px] text-gray-500 leading-relaxed">Diskusi dua arah yang hangat dengan tim Talent Acquisition (HR) dan jajaran user manajemen.</p>
                    </div>

                    {/* Step 5 */}
                    <div className="text-left space-y-2 relative">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 font-extrabold text-xs flex items-center justify-center shrink-0">✓</span>
                        <div className="font-bold text-xs text-emerald-700">Tawaran Kerja</div>
                      </div>
                      <p className="text-[10px] text-gray-500 leading-relaxed">Kesepakatan bersama, penyelarasan skema kompensasi, dan sambutan hangat onboarding.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Frequently Asked Questions (FAQ) Accordion */}
              <div className="space-y-4">
                <div className="text-center md:text-left space-y-1">
                  <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight">Pertanyaan yang Sering Diajukan (FAQ)</h3>
                  <p className="text-sm text-gray-500">Membantu menjawab keraguan awal Anda dalam mendaftar karir di Telkomsel.</p>
                </div>

                <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-xs space-y-3">
                  {[
                    {
                      q: "Apakah program fresh graduate terbuka untuk semua jurusan kuliah?",
                      a: "Sebagian besar program fresh graduate seperti Great People Trainee Program (GPTP) Tech Track mengutamakan lulusan STEM (Sains, Teknologi, Rekayasa, & Matematika). Namun, untuk divisi bisnis, pemasaran, keuangan, serta operasional terbuka lebar bagi seluruh rumpun keilmuan lainnya."
                    },
                    {
                      q: "Bagaimana cara kerja Kuesioner Kecocokan Karir di portal ini?",
                      a: "Kami menyediakan kuesioner singkat interaktif yang mencocokkan minat, keahlian utama, dan tahun pengalaman Anda dengan database kriteria lowongan aktif kami secara real-time. Anda akan direkomendasikan posisi terbaik dengan tingkat kecocokan ideal."
                    },
                    {
                      q: "Berapa lama proses seleksi berkas hingga pengumuman wawancara?",
                      a: "Proses peninjauan berkas CV dan validasi digital berlangsung cepat. Umumnya rekruter kami akan memberikan update/umpan balik kualifikasi awal dalam kurun waktu 3 sampai 5 hari kerja langsung melalui kontak email terdaftar."
                    },
                    {
                      q: "Apakah sistem kerja di Telkomsel sepenuhnya Work From Office?",
                      a: "Tidak. Kami sangat mendukung keseimbangan kehidupan kerja karyawan. Telkomsel secara resmi menerapkan kebijakan Hybrid Working (misal: skema 3 hari di kantor dan 2 hari jarak jauh/remote) tergantung pada kesepakatan fungsi kerja masing-masing divisi."
                    }
                  ].map((faq, idx) => {
                    const isOpen = activeFaq === idx;
                    return (
                      <div key={idx} className="border-b border-gray-100 pb-3 last:border-b-0 last:pb-0">
                        <button
                          onClick={() => setActiveFaq(isOpen ? null : idx)}
                          className="w-full py-2 flex items-center justify-between text-left font-bold text-xs text-gray-800 hover:text-[#E00025] transition-colors focus:outline-none cursor-pointer"
                        >
                          <span>{faq.q}</span>
                          <span className="text-[#E00025] text-sm shrink-0 ml-4 font-bold">{isOpen ? '−' : '+'}</span>
                        </button>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="text-[11px] text-gray-500 leading-relaxed pt-1.5 pb-2 pr-6"
                          >
                            {faq.a}
                          </motion.div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Final Bottom CTA Grid to continue the simulation journey */}
              <div className="p-6 bg-red-50 border border-red-100 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-1">
                  <h4 className="font-extrabold text-sm text-gray-900">Siap Memulai Perjalanan Karir Anda?</h4>
                  <p className="text-xs text-gray-600">Jelajahi dan temukan posisi yang paling sesuai dengan keahlian Anda sekarang.</p>
                </div>
                <button
                  onClick={() => triggerStepChange(JourneyStep.CATEGORY)}
                  className="px-6 py-2.5 bg-[#E00025] hover:bg-[#c0001f] text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
                >
                  Mulai Jelajah Posisi <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Join Talent Community Banner at the very bottom of main page */}
              <div className="p-6 bg-slate-900 text-white rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6 border border-slate-800 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-xl pointer-events-none"></div>
                <div className="space-y-1 text-left relative z-10">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-orange-500/20 text-orange-400 text-[10px] font-bold rounded-full mb-1 uppercase tracking-wider">
                    <Users className="w-3 h-3" />
                    Talent Community
                  </div>
                  <h4 className="font-extrabold text-sm text-white">Join Telkomsel Talent Community 🚀</h4>
                  <p className="text-xs text-gray-300">Belum ada lowongan yang sesuai kualifikasi Anda? Daftarkan diri Anda di jaringan talenta kami untuk update karir dan prioritas recruitment masa depan.</p>
                </div>
                <button
                  onClick={() => triggerStepChange(JourneyStep.TALENT_POOL)}
                  className="px-5 py-2.5 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1.5 shrink-0 relative z-10"
                >
                  <UserPlus className="w-4 h-4" />
                  Gabung Talent Community
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2.5: INFO EVENTS */}
          {currentStep === JourneyStep.EVENTS && (
            <motion.div
              key="step-events"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-3xl mx-auto space-y-6 text-left font-sans"
            >
              <div className="space-y-1">
                <span className="text-xs font-bold text-brand-red uppercase tracking-wider bg-red-50 border border-red-100 px-3 py-1 rounded-full inline-block">Telkomsel Careers Event</span>
                <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Info Event & Webinar</h2>
                <p className="text-sm text-gray-600">Simak daftar event, sharing session, dan webinar inspiratif Telkomsel untuk akselerasi karirmu.</p>
              </div>

              {/* Main Featured Event Card */}
              <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all">
                {/* Event Header Banner */}
                <div className="bg-gradient-to-r from-slate-900 via-gray-900 to-[#E00025] text-white p-6 md:p-8 relative">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 rounded-full blur-xl pointer-events-none"></div>
                  <div className="space-y-3 relative z-10">
                    <span className="inline-flex items-center gap-1 bg-[#E00025] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
                      <Sparkles className="w-3 h-3 text-yellow-300 animate-pulse" /> TERDEKAT & POPULER
                    </span>
                    <h3 className="text-xl md:text-2xl font-black tracking-tight leading-tight">Telkomsel x Veltica Career Unconference</h3>
                    <p className="text-xs text-gray-300 max-w-xl">
                      Kolaborasi spesial untuk memperluas cakrawala karir digital, kepemimpinan modern, dan masa depan telekomunikasi Indonesia bersama para pakar industri terkemuka.
                    </p>
                  </div>
                </div>

                {/* Event Details Grid */}
                <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Left Column: Info & Speaker */}
                  <div className="md:col-span-2 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-gray-600">
                      <div className="flex items-center gap-2.5 p-3 bg-gray-50 border border-gray-100 rounded-xl">
                        <Clock className="w-4 h-4 text-brand-red shrink-0" />
                        <div>
                          <p className="font-bold text-gray-900">Tanggal & Waktu</p>
                          <p>02 Juli 2026, 09:00 - 15:00 WIB</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5 p-3 bg-gray-50 border border-gray-100 rounded-xl">
                        <MapPin className="w-4 h-4 text-brand-red shrink-0" />
                        <div>
                          <p className="font-bold text-gray-900">Lokasi / Platform</p>
                          <p>Live on Zoom & TSO Jakarta</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-bold text-xs text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-1.5">Jajaran Panel Pembicara (Speakers)</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="p-3 bg-white border border-gray-100 rounded-xl flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-red-100 text-[#E00025] flex items-center justify-center font-bold text-sm shrink-0">AS</div>
                          <div>
                            <p className="font-bold text-xs text-gray-900">Adhi Setyo</p>
                            <p className="text-[10px] text-gray-500">VP Tech Engineering Telkomsel</p>
                          </div>
                        </div>
                        <div className="p-3 bg-white border border-gray-100 rounded-xl flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-red-100 text-[#E00025] flex items-center justify-center font-bold text-sm shrink-0">DR</div>
                          <div>
                            <p className="font-bold text-xs text-gray-900">Dina Rachmania</p>
                            <p className="text-[10px] text-gray-500">Product Director</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-bold text-xs text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-1.5">Apa yang Akan Anda Dapatkan?</h4>
                      <ul className="space-y-2 text-xs text-gray-600">
                        <li className="flex items-start gap-2">
                          <span className="p-0.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded shrink-0 mt-0.5">✓</span>
                          <span><strong>Direct Networking:</strong> Kesempatan berdiskusi langsung dengan tim developer, product manager, dan HR Partner Telkomsel.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="p-0.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded shrink-0 mt-0.5">✓</span>
                          <span><strong>E-Certificate:</strong> Sertifikat resmi keikutsertakaan untuk mempercantik profil resume dan LinkedIn Anda.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="p-0.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded shrink-0 mt-0.5">✓</span>
                          <span><strong>Career Opportunities:</strong> Prioritas review CV oleh talent acquisition partner bagi seluruh peserta aktif.</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Right Column: Dynamic Registration Panel */}
                  <div className="bg-gray-50/50 border border-gray-100 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
                    {isEventRegistered ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="space-y-4 text-center py-4"
                      >
                        <div className="w-12 h-12 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-full flex items-center justify-center mx-auto shadow-xs">
                          <Check className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-extrabold text-sm text-gray-900">Registrasi Berhasil!</h4>
                          <p className="text-[11px] text-gray-500">Tiket elektronik Anda telah berhasil diisukan secara otomatis.</p>
                        </div>

                        {/* Interactive Electronic Ticket Mockup */}
                        <div className="bg-white border border-gray-200 rounded-xl p-4 text-left space-y-3 shadow-xs relative overflow-hidden font-mono text-[10px] text-gray-700">
                          <div className="absolute top-0 right-0 bg-[#E00025] text-white text-[8px] font-bold px-2 py-0.5 rounded-bl">
                            PASS
                          </div>
                          <div className="border-b border-dashed border-gray-200 pb-2">
                            <p className="font-black text-[#E00025]">TELKOMSEL UNCONFERENCE</p>
                            <p className="text-[8px] text-gray-400">EVENT PASS ID: T-UNCONF-2026</p>
                          </div>
                          <div className="space-y-1">
                            <p><strong>NAMA:</strong> {eventForm.name || 'Candidate'}</p>
                            <p><strong>EMAIL:</strong> {eventForm.email || 'guest@email.com'}</p>
                            <p><strong>INSTANSI:</strong> {eventForm.organization || 'Telkomsel Candidate'}</p>
                            <p><strong>TIPE:</strong> VIRTUAL DISKUSI</p>
                          </div>
                          <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[8px] text-gray-400">
                            <span>BARCODE VALIDATED</span>
                            <span className="tracking-widest font-bold font-sans">||| | | || ||| | |||</span>
                          </div>
                        </div>

                        <p className="text-[10px] text-gray-400">Link streaming Zoom akan dikirimkan ke email Anda H-1 sebelum acara dimulai.</p>
                      </motion.div>
                    ) : (
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-gray-700">Ketersediaan Tiket:</span>
                            <span className="bg-red-100 text-brand-red font-black px-2 py-0.5 rounded-full text-[10px]">
                              {eventTicketsLeft} Sisa Tiket
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                            <div className="bg-[#E00025] h-1.5 rounded-full" style={{ width: `${(eventTicketsLeft / 50) * 100}%` }}></div>
                          </div>
                        </div>

                        <div className="space-y-3 text-xs">
                          <h5 className="font-bold text-gray-900">Formulir Pendaftaran Tiket:</h5>
                          
                          <div className="space-y-2">
                            <div>
                              <label className="block text-[10px] font-bold text-gray-500 mb-1">Nama Lengkap</label>
                              <input
                                type="text"
                                required
                                value={eventForm.name}
                                onChange={(e) => setEventForm(prev => ({ ...prev, name: e.target.value }))}
                                placeholder="Masukkan nama lengkap..."
                                className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-red bg-white"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-bold text-gray-500 mb-1">Email Aktif</label>
                              <input
                                type="email"
                                required
                                value={eventForm.email}
                                onChange={(e) => setEventForm(prev => ({ ...prev, email: e.target.value }))}
                                placeholder="nama@email.com..."
                                className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E00025] bg-white"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-bold text-gray-500 mb-1">Instansi / Sekolah / Perusahaan</label>
                              <input
                                type="text"
                                required
                                value={eventForm.organization}
                                onChange={(e) => setEventForm(prev => ({ ...prev, organization: e.target.value }))}
                                placeholder="Nama kampus atau instansi..."
                                className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E00025] bg-white"
                              />
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            if (!eventForm.name || !eventForm.email || !eventForm.organization) {
                              alert('Silakan lengkapi seluruh kolom nama, email, dan instansi Anda terlebih dahulu.');
                              return;
                            }
                            setIsEventRegistered(true);
                            setEventTicketsLeft(prev => Math.max(0, prev - 1));
                          }}
                          className="w-full py-2.5 bg-[#E00025] hover:bg-red-600 text-white font-bold text-xs rounded-xl shadow-xs hover:shadow-sm transition-all cursor-pointer text-center flex items-center justify-center gap-1.5"
                        >
                          Klaim Tiket Gratis Kamu
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Other Upcoming Events / Webinar List */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">Jadwal Event & Webinar Lainnya</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Event 1 */}
                  <div className="bg-white border border-gray-100 rounded-2xl p-5 text-left flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="inline-block text-[10px] font-bold text-teal-700 bg-teal-50 border border-teal-100 px-2 py-0.5 rounded">
                        WEBINAR TEKNIS
                      </span>
                      <h4 className="font-extrabold text-sm text-gray-900">Build Your Career in Corporate Tech</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        Kupas tuntas skill-set modern yang dicari oleh raksasa korporat telekomunikasi, mulai dari Cloud Infrastructure hingga Frontend Engineering.
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2 border-t border-gray-50">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-brand-red" /> 15 Juli 2026, 14:00 WIB
                      </span>
                      <span className="font-bold text-[#E00025]">YouTube Live</span>
                    </div>
                  </div>

                  {/* Event 2 */}
                  <div className="bg-white border border-gray-100 rounded-2xl p-5 text-left flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="inline-block text-[10px] font-bold text-orange-700 bg-orange-50 border border-orange-100 px-2 py-0.5 rounded">
                        CAREER SHAPING
                      </span>
                      <h4 className="font-extrabold text-sm text-gray-900">Great People Trainee Program (GPTP) Preparation</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        Tips rahasia lolos program GPTP Telkomsel langsung dari para mentor dan alumni yang sukses berakselerasi menjadi manager dalam waktu singkat.
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2 border-t border-gray-50">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-brand-red" /> 28 Juli 2026, 10:00 WIB
                      </span>
                      <span className="font-bold text-[#E00025]">LinkedIn Live</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Nav CTA */}
              <div className="flex items-center justify-between pt-4">
                <button
                  onClick={() => triggerStepChange(JourneyStep.EVP_HERO)}
                  className="text-xs font-bold text-gray-500 hover:text-brand-red flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" /> Kembali ke Beranda
                </button>

                <button
                  onClick={() => triggerStepChange(JourneyStep.BROWSE_JOBS)}
                  className="px-5 py-2.5 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Briefcase className="w-4 h-4" />
                  Jelajahi Lowongan Pekerjaan
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: CANDIDATE CATEGORY */}
          {currentStep === JourneyStep.CATEGORY && (
            <motion.div
              key="step-category"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-2xl mx-auto space-y-6 text-left"
            >
              <div className="space-y-1">
                <span className="text-xs font-bold text-brand-red uppercase tracking-wider">Langkah 3</span>
                <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Pilih Kategori Kandidat Anda</h2>
                <p className="text-sm text-gray-600">Pilihlah jalur masuk karir yang sesuai dengan tingkat kematangan keahlian profesional Anda saat ini:</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                {/* Fresh Graduate Track */}
                <div
                  onClick={() => {
                    setSelectedCategory('fresh_grad');
                    triggerStepChange(JourneyStep.BROWSE_JOBS);
                  }}
                  className="bg-white border-2 border-gray-100 hover:border-brand-red hover:shadow-lg rounded-2xl p-6 cursor-pointer group transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Users className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-brand-red transition-colors">Fresh Graduates & Internships</h3>
                  <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                    Untuk mahasiswa tingkat akhir, lulusan baru S1/S2 dengan pengalaman kerja di bawah 1-2 tahun. Temukan jalur magang seru dan program Great People Trainee Program (GPTP) eksklusif.
                  </p>
                  <div className="mt-5 flex items-center gap-1.5 text-xs font-bold text-brand-red group-hover:underline">
                    Lihat Program Fresh Graduate <ChevronRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Experienced Professional Track */}
                <div
                  onClick={() => {
                    setSelectedCategory('experienced');
                    triggerStepChange(JourneyStep.BROWSE_JOBS);
                  }}
                  className="bg-white border-2 border-gray-100 hover:border-brand-red hover:shadow-lg rounded-2xl p-6 cursor-pointer group transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-brand-red transition-colors">Experienced Professionals</h3>
                  <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                    Untuk tenaga ahli berpengalaman yang ingin berakselerasi dan memimpin inovasi skala besar di bidang teknologi, komersial, produk digital, atau manajemen korporasi.
                  </p>
                  <div className="mt-5 flex items-center gap-1.5 text-xs font-bold text-brand-red group-hover:underline">
                    Lihat Lowongan Profesional <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Browse All Link */}
              <div className="text-center pt-2">
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    triggerStepChange(JourneyStep.BROWSE_JOBS);
                  }}
                  className="text-xs text-gray-500 hover:text-brand-red underline font-medium inline-flex items-center gap-1"
                >
                  Atau lewati filter ini & browse semua posisi sekaligus <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: BROWSE & FILTER LOWONGAN */}
          {currentStep === JourneyStep.BROWSE_JOBS && (
            <motion.div
              key="step-browse"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6 text-left"
            >
              {/* Top dynamic filters header */}
              <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-xs space-y-4">
                <div className="flex flex-col md:flex-row items-center gap-4 justify-between">
                  <div className="relative w-full md:w-1/3">
                    <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Cari kata kunci lowongan (misal: Frontend)..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-xl focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red/30 bg-gray-50/50"
                    />
                  </div>

                  {/* Kategori Tab Filter */}
                  <div className="flex bg-gray-100 p-1 rounded-xl">
                    <button
                      onClick={() => setSelectedCategory('all')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        selectedCategory === 'all' ? 'bg-white text-brand-red shadow-xs' : 'text-gray-600 hover:text-brand-red'
                      }`}
                    >
                      Semua Kategori
                    </button>
                    <button
                      onClick={() => setSelectedCategory('fresh_grad')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        selectedCategory === 'fresh_grad' ? 'bg-white text-brand-red shadow-xs' : 'text-gray-600 hover:text-brand-red'
                      }`}
                    >
                      Fresh Grad / Intern
                    </button>
                    <button
                      onClick={() => setSelectedCategory('experienced')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        selectedCategory === 'experienced' ? 'bg-white text-brand-red shadow-xs' : 'text-gray-600 hover:text-brand-red'
                      }`}
                    >
                      Experienced Professional
                    </button>
                  </div>
                </div>

                {/* Extra Filter Selectors (Department & Location) */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2 border-t border-gray-100">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Departemen / Fungsi</label>
                    <select
                      value={selectedDept}
                      onChange={(e) => setSelectedDept(e.target.value)}
                      className="w-full py-1.5 px-3 text-xs border border-gray-200 bg-white rounded-lg focus:outline-none focus:border-brand-red"
                    >
                      {departments.map(dept => (
                        <option key={dept} value={dept}>{dept === 'all' ? 'Semua Departemen' : dept}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Lokasi Kerja</label>
                    <select
                      value={selectedLoc}
                      onChange={(e) => setSelectedLoc(e.target.value)}
                      className="w-full py-1.5 px-3 text-xs border border-gray-200 bg-white rounded-lg focus:outline-none focus:border-brand-red"
                    >
                      {locations.map(loc => (
                        <option key={loc} value={loc}>{loc === 'all' ? 'Semua Lokasi' : loc}</option>
                      ))}
                    </select>
                  </div>

                  {/* Career Matching Quiz CTA Button */}
                  <div className="col-span-2 flex items-end justify-end">
                    <button
                      onClick={() => triggerStepChange(JourneyStep.ROLE_MATCH)}
                      className="w-full md:w-auto px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs font-bold rounded-xl hover:from-amber-600 hover:to-orange-700 shadow-sm transition-all flex items-center gap-1.5 justify-center cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Ragu Memilih? Cek Kecocokan Role
                    </button>
                  </div>
                </div>
              </div>

              {/* Jobs List Grid */}
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Menampilkan <strong>{filteredJobs.length}</strong> posisi lowongan kerja</span>
                  {selectedCategory !== 'all' && (
                    <span className="bg-red-50 text-brand-red font-semibold px-2 py-0.5 rounded">
                      Filter: {selectedCategory === 'fresh_grad' ? 'Fresh Graduate' : 'Experienced'}
                    </span>
                  )}
                </div>

                {filteredJobs.length > 0 ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredJobs.map(job => (
                      <div
                        key={job.id}
                        className="bg-white border border-gray-100 hover:border-red-200 hover:shadow-md rounded-2xl p-5 text-left transition-all relative flex flex-col justify-between group"
                      >
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider px-2 py-0.5 bg-gray-100 border border-gray-200 rounded">
                              {job.department}
                            </span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                              job.category === 'fresh_grad' 
                                ? 'bg-orange-50 text-orange-700 border-orange-100' 
                                : 'bg-teal-50 text-teal-700 border-teal-100'
                            }`}>
                              {job.category === 'fresh_grad' ? 'Fresh Graduate / Intern' : 'Professional'}
                            </span>
                          </div>

                          <h3 className="font-bold text-gray-900 group-hover:text-brand-red transition-colors text-base line-clamp-1">{job.title}</h3>
                          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{job.summary}</p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-gray-50 space-y-2 text-[11px] text-gray-500">
                          <div className="flex flex-wrap gap-y-1.5 items-center justify-between">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-brand-red" />
                              {job.location}
                            </div>
                            <div className="flex items-center gap-1 font-semibold text-gray-700">
                              {job.salaryRange}
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-gray-400" />
                            <span>Batas Lamar : <span className="font-semibold text-gray-700">{job.deadline}</span></span>
                          </div>
                        </div>

                        <div className="mt-4 flex gap-2">
                          <button
                            onClick={() => {
                              onSelectJob(job);
                              triggerStepChange(JourneyStep.JOB_DETAIL);
                            }}
                            className="flex-1 py-2 bg-gray-50 hover:bg-red-50 text-gray-700 hover:text-brand-red text-xs font-bold rounded-lg border border-gray-100 hover:border-red-100 transition-colors cursor-pointer"
                          >
                            Detail Pekerjaan
                          </button>
                          <button
                            onClick={() => {
                              onSelectJob(job);
                              setForm(prev => ({ ...prev, categorySelected: job.category }));
                              triggerStepChange(JourneyStep.APPLY_FORM);
                            }}
                            className="py-2 px-3 bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center justify-center"
                            title="Lamar Cepat"
                          >
                            Lamar Cepat <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Talent Pool Callout Banner */}
                  <div className="mt-8 bg-gradient-to-r from-red-50 to-orange-50 border border-red-100/70 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-left shadow-xs">
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-sm text-gray-900 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-brand-red animate-pulse shrink-0" />
                        Belum Menemukan Posisi yang Tepat?
                      </h4>
                      <p className="text-xs text-gray-600 max-w-xl">
                        Jangan khawatir! Daftarkan resume Anda ke dalam <strong>Talent Pool & Community</strong> Telkomsel agar tim recruiter kami dapat memprioritaskan profil Anda ketika posisi baru dibuka di masa mendatang.
                      </p>
                    </div>
                    <button
                      onClick={() => triggerStepChange(JourneyStep.TALENT_POOL)}
                      className="px-5 py-2.5 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-xl transition-all shadow-xs hover:shadow-sm flex items-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <UserPlus className="w-4 h-4" />
                      Join Talent Pool
                    </button>
                  </div>
                </>
              ) : (
                  <div className="bg-white border border-gray-100 rounded-2xl p-8 text-center space-y-3">
                    <AlertCircle className="w-8 h-8 text-amber-500 mx-auto" />
                    <h3 className="font-bold text-gray-900">Belum Ada Lowongan yang Sesuai</h3>
                    <p className="text-xs text-gray-500 max-w-sm mx-auto">Saring pencarian Anda dengan keyword lain atau daftarkan profil Anda ke dalam <strong>Talent Pool</strong> untuk peluang karir di masa mendatang.</p>
                    <button
                      onClick={() => triggerStepChange(JourneyStep.TALENT_POOL)}
                      className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                    >
                      Bergabung ke Talent Pool
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* STEP 5: INTERACTIVE ROLE MATCHING QUIZ */}
          {currentStep === JourneyStep.ROLE_MATCH && (
            <motion.div
              key="step-quiz"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-2xl mx-auto space-y-6 text-left"
            >
              <div className="space-y-1">
                <span className="text-xs font-bold text-amber-600 uppercase tracking-wider bg-amber-50 border border-amber-100 px-3 py-1 rounded-full inline-block">REKOMENDASI KARIR</span>
                <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Kuesioner Kecocokan Karir</h2>
                <p className="text-sm text-gray-600">Jawab beberapa pertanyaan di bawah ini untuk membantu sistem penilai kami merekomendasikan pilihan peran terbaik yang sesuai dengan profil dan keahlian Anda di Telkomsel.</p>
              </div>

              <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-xs space-y-6">
                {/* Skills Picker */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">1. Keahlian Utama yang Anda Miliki (Pilih beberapa)</label>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {['React', 'TypeScript', 'Tailwind CSS', 'Figma', 'UI/UX Design', 'Go/Golang', 'Node.js', 'PostgreSQL', 'Digital Marketing', 'B2B Sales', 'SEO Analytics', 'Public Speaking'].map(skill => {
                      const isSelected = quizSkills.includes(skill);
                      return (
                        <button
                          key={skill}
                          onClick={() => handleToggleSkill(skill)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all border cursor-pointer ${
                            isSelected 
                              ? 'bg-amber-500 text-white border-amber-600 shadow-sm' 
                              : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                          }`}
                        >
                          {isSelected && '✓ '} {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Interests Picker */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">2. Bidang Minat Terbesar (Pilih beberapa)</label>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {['Coding', 'Design', 'Digital Marketing', 'B2B Deals', 'Gaming & Community', 'Data Analytics', 'Management Trainee'].map(interest => {
                      const isSelected = quizInterests.includes(interest);
                      return (
                        <button
                          key={interest}
                          onClick={() => handleToggleInterest(interest)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all border cursor-pointer ${
                            isSelected 
                              ? 'bg-orange-500 text-white border-orange-600 shadow-sm' 
                              : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                          }`}
                        >
                          {isSelected && '✓ '} {interest}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Experience Range */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">3. Berapa Tahun Pengalaman Kerja Relevan Anda?</label>
                  <div className="grid grid-cols-3 gap-3 pt-1">
                    {[
                      { val: 0, label: 'Lulusan Baru / Di Bawah 1 Tahun' },
                      { val: 2, label: '1 - 3 Tahun (Junior-Mid)' },
                      { val: 5, label: 'Di Atas 4 Tahun (Senior/Specialist)' }
                    ].map(opt => (
                      <button
                        key={opt.val}
                        onClick={() => setQuizExp(opt.val)}
                        className={`p-3 rounded-xl text-xs font-bold text-center border cursor-pointer transition-all ${
                          quizExp === opt.val 
                            ? 'bg-amber-500 text-white border-amber-600 shadow-sm' 
                            : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => triggerStepChange(JourneyStep.BROWSE_JOBS)}
                  className="text-xs font-bold text-gray-500 hover:text-brand-red flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" /> Kembali Browse Lowongan
                </button>

                <button
                  onClick={handleCalculateCompatibility}
                  className="px-6 py-2.5 bg-[#E00025] hover:bg-[#c0001f] text-white text-xs font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  Cari Rekomendasi Lowongan Sesuai Keahlian
                </button>
              </div>

              {/* Recommendation output card */}
              {recommendedJob && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-5 bg-red-50/50 border border-red-100 rounded-2xl space-y-4 text-left"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#E00025] uppercase tracking-wider flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      Rekomendasi Posisi Terbaik Untuk Anda
                    </span>
                    <span className="bg-red-100 text-[#E00025] text-[10px] px-2.5 py-1 rounded-full font-bold uppercase">REKOMENDASI IDEAL</span>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 text-base">{recommendedJob.title}</h3>
                    <p className="text-xs text-gray-600 mt-1">{recommendedJob.summary}</p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => triggerStepChange(JourneyStep.TALENT_POOL)}
                      className="px-3 py-1.5 bg-white text-gray-700 hover:bg-gray-50 text-xs font-bold rounded-lg border border-gray-200 transition-colors cursor-pointer"
                    >
                      Belum Tertarik, Join Talent Pool Saja
                    </button>
                    <button
                      onClick={() => {
                        onSelectJob(recommendedJob);
                        triggerStepChange(JourneyStep.JOB_DETAIL);
                      }}
                      className="flex-1 py-1.5 bg-[#E00025] hover:bg-[#c0001f] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1"
                    >
                      Buka Detail & JDs <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* STEP 5b: TALENT POOL ALTERNATIVE EXIT */}
          {currentStep === JourneyStep.TALENT_POOL && (
            <motion.div
              key="step-talentpool"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-xl mx-auto space-y-6 text-left"
            >
              <div className="space-y-1">
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">TALENT POOL INITIATIVE</span>
                <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Bergabunglah Ke Talent Pool Telkomsel</h2>
                <p className="text-sm text-gray-600">Belum menemukan lowongan yang pas untuk keahlian spesifikmu? Tidak masalah! Daftarkan resumemu di sini agar perekrut kami dapat mencarikan posisi yang cocok di masa mendatang.</p>
              </div>

              {/* Quick Preset Selector for Talent Pool - Only show if logged in */}
              {isLoggedIn && userProfile && !isTalentPoolSubmitted && (
                <div className="bg-orange-50/50 border border-orange-100 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-900">
                    <Sparkles className="w-4 h-4 text-orange-600 animate-pulse" />
                    <span>Gunakan Data Akun Profil Terdaftar (Isi Otomatis):</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTalentPoolForm({
                      name: userProfile.fullName,
                      email: userProfile.email,
                      area: 'Software Engineering & IT Cloud',
                      cvFileName: userProfile.cvFileName
                    })}
                    className="w-full max-w-md p-3 bg-white hover:bg-orange-50/30 border border-gray-200 hover:border-orange-500 rounded-xl text-left font-semibold text-gray-700 transition-all flex items-center gap-3 cursor-pointer shadow-xs"
                  >
                    <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-950 text-xs">{userProfile.fullName}</div>
                      <div className="text-[10px] text-gray-500 font-normal">Gunakan data diri profil & resume tersimpan ({userProfile.email})</div>
                    </div>
                  </button>
                </div>
              )}

              {isTalentPoolSubmitted ? (
                <div className="bg-white border border-gray-100 rounded-3xl p-8 text-center space-y-6 shadow-md">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full flex items-center justify-center mx-auto shadow-xs animate-bounce">
                    <Check className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-extrabold text-xl text-gray-900">Pendaftaran Berhasil! 🎉</h3>
                    <p className="text-xs text-gray-600 max-w-sm mx-auto leading-relaxed">
                      Halo <strong>{talentPoolForm.name || 'Rekan Talent'}</strong>, data profil Anda untuk bidang <strong>{talentPoolForm.area}</strong> {talentPoolForm.cvFileName && <span>beserta berkas CV <strong>({talentPoolForm.cvFileName})</strong></span>} telah sukses didaftarkan ke dalam database Talent Pool Telkomsel.
                    </p>
                    <p className="text-[11px] text-gray-500 max-w-sm mx-auto">
                      Tim perekrut kami akan terus memantau kualifikasi Anda dan segera menghubungi Anda apabila terdapat lowongan baru yang selaras dengan minat karir Anda.
                    </p>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                      onClick={() => triggerStepChange(JourneyStep.EVP_HERO)}
                      className="px-5 py-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 text-xs font-bold rounded-xl transition-all cursor-pointer"
                    >
                      Kembali ke Beranda
                    </button>
                    <button
                      onClick={() => triggerStepChange(JourneyStep.BROWSE_JOBS)}
                      className="px-5 py-2.5 bg-[#E00025] hover:bg-[#c0001f] text-white text-xs font-bold rounded-xl shadow-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Briefcase className="w-4 h-4" />
                      Jelajahi Lowongan Lain
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-xs space-y-4">
                  <h3 className="font-bold text-sm text-gray-900 border-b border-gray-50 pb-2">Kirim Profil Talent Pool</h3>
                  
                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="block font-bold text-gray-600 mb-1">Nama Lengkap</label>
                      <input
                        type="text"
                        value={talentPoolForm.name}
                        onChange={(e) => setTalentPoolForm(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Masukkan nama lengkap..."
                        className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-red bg-gray-50/50"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-gray-600 mb-1">Email Aktif</label>
                      <input
                        type="email"
                        value={talentPoolForm.email}
                        onChange={(e) => setTalentPoolForm(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="nama@email.com..."
                        className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-red bg-gray-50/50"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-gray-600 mb-1">Area Keahlian / Minat Posisi</label>
                      <select 
                        value={talentPoolForm.area}
                        onChange={(e) => setTalentPoolForm(prev => ({ ...prev, area: e.target.value }))}
                        className="w-full p-2.5 border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-brand-red"
                      >
                        <option>Software Engineering & IT Cloud</option>
                        <option>Product Management & UI/UX Design</option>
                        <option>Digital Marketing & Social Media</option>
                        <option>B2B Corporate Account Sales</option>
                        <option>Human Capital & Business Enabler</option>
                      </select>
                    </div>

                    {/* CV / Resume upload option in Talent Pool */}
                    <div className="space-y-1 text-xs pt-1">
                      <label className="block font-bold text-gray-600 mb-1">Unggah Resume / CV (PDF) *</label>
                      
                      {talentPoolForm.cvFileName ? (
                        <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-emerald-800">
                          <div className="flex items-center gap-2">
                            <FileText className="w-5 h-5 text-emerald-600" />
                            <div>
                              <p className="font-bold">{talentPoolForm.cvFileName}</p>
                              <p className="text-[10px] text-gray-500 font-normal">Berkas CV Anda telah sukses diunggah.</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setTalentPoolForm(prev => ({ ...prev, cvFileName: '' }))}
                            className="text-xs text-red-600 hover:underline font-bold"
                          >
                            Hapus
                          </button>
                        </div>
                      ) : (
                        <div 
                          onClick={() => setTalentPoolForm(prev => ({ ...prev, cvFileName: 'CV_Triandini_Rachel_Senior_Frontend.pdf' }))}
                          className="border-2 border-dashed border-gray-200 hover:border-orange-500 rounded-xl p-5 text-center space-y-1.5 cursor-pointer hover:bg-slate-50/50 transition-all"
                        >
                          <UploadCloud className="w-7 h-7 text-gray-400 mx-auto animate-bounce" />
                          <p className="font-bold text-gray-700">Seret & Jatuhkan Berkas PDF Anda di Sini</p>
                          <p className="text-[10px] text-gray-400">Atau klik di sini untuk mengunggah CV Anda secara instan.</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => {
                        if (!talentPoolForm.name || !talentPoolForm.email) {
                          alert('Silakan isi Nama Lengkap dan Email Aktif Anda terlebih dahulu.');
                          return;
                        }
                        if (!talentPoolForm.cvFileName) {
                          alert('Silakan unggah resume/CV Anda terlebih dahulu.');
                          return;
                        }
                        setIsTalentPoolSubmitted(true);
                      }}
                      className="w-full py-2.5 bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold rounded-xl text-xs hover:from-orange-600 hover:to-red-700 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <UserPlus className="w-4 h-4" /> Daftarkan Profil Saya ke Database Talent Pool
                    </button>
                  </div>
                </div>
              )}

              {/* Employer Branding Social Media Promo */}
              <div className="p-5 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl border border-gray-200 space-y-3">
                <h4 className="font-bold text-xs text-gray-800 uppercase tracking-wider flex items-center gap-1">
                  <Users className="w-4 h-4 text-brand-red" />
                  Kunjungi Sosial Media Kami untuk Update Karir Harian
                </h4>
                <p className="text-xs text-gray-600">Simak kegiatan seru, tips interview, dan keseharian karyawan kami di media sosial:</p>
                
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 p-3 bg-white rounded-xl border border-gray-200 hover:border-brand-red text-xs font-semibold text-gray-700 hover:text-brand-red transition-all"
                  >
                    <Instagram className="w-4 h-4 text-pink-600" />
                    @lifeattelkomsel
                  </a>

                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 p-3 bg-white rounded-xl border border-gray-200 hover:border-brand-red text-xs font-semibold text-gray-700 hover:text-brand-red transition-all"
                  >
                    <Linkedin className="w-4 h-4 text-[#0077B5]" />
                    Telkomsel Careers
                  </a>
                </div>
              </div>

              <div className="text-center pt-2">
                <button
                  onClick={() => triggerStepChange(JourneyStep.BROWSE_JOBS)}
                  className="text-xs text-gray-500 hover:text-brand-red underline font-medium inline-flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" /> Kembali Browse Lowongan
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 6: READ JOB DETAILS */}
          {currentStep === JourneyStep.JOB_DETAIL && (
            <motion.div
              key="step-detail"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6 text-left"
            >
              {(() => {
                const job = selectedJob || DUMMY_JOBS[0];
                return (
                  <div className="space-y-6">
                    {/* Header Banner */}
                    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-xs relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-2.5 h-full bg-brand-red"></div>
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] font-bold text-brand-red px-2 py-0.5 bg-red-50 border border-red-100 rounded">
                            {job.department}
                          </span>
                          <span className="text-[10px] font-bold text-gray-500 px-2 py-0.5 bg-gray-100 border border-gray-200 rounded">
                            {job.location}
                          </span>
                          <span className="text-[10px] font-bold text-gray-500 px-2 py-0.5 bg-gray-100 border border-gray-200 rounded">
                            {job.experienceLevel}
                          </span>
                        </div>

                        <div className="space-y-1">
                          <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">{job.title}</h2>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                            <div className="text-sm font-bold text-brand-red">{job.salaryRange}</div>
                            <div className="text-xs text-gray-500 flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-gray-400" />
                              <span>Batas Lamar : <strong>{job.deadline}</strong></span>
                            </div>
                          </div>
                        </div>

                        <p className="text-xs text-gray-600 leading-relaxed font-medium bg-slate-50 p-3 rounded-lg border border-gray-100">
                          <strong>Ringkasan Peran:</strong> {job.summary}
                        </p>
                      </div>
                    </div>

                    {/* Content Section Split */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Left: JDs & Requirements */}
                      <div className="col-span-2 space-y-6 bg-white border border-gray-100 rounded-2xl p-6 shadow-xs">
                        <div className="space-y-2">
                          <h3 className="font-extrabold text-sm text-gray-900 uppercase tracking-wider pb-1.5 border-b border-gray-100">Deskripsi Pekerjaan</h3>
                          <p className="text-xs text-gray-600 leading-relaxed">{job.description}</p>
                        </div>

                        <div className="space-y-3">
                          <h3 className="font-extrabold text-sm text-gray-900 uppercase tracking-wider pb-1.5 border-b border-gray-100">Persyaratan Minimum</h3>
                          <ul className="space-y-2.5">
                            {job.requirements.map((req, i) => (
                              <li key={i} className="flex items-start gap-2.5 text-xs text-gray-600">
                                <span className="p-0.5 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded shrink-0 mt-0.5">
                                  <Check className="w-3 h-3" />
                                </span>
                                <span>{req}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Right: Benefits & Team Culture */}
                      <div className="space-y-6">
                        {/* LinkedIn Premium-style AI Match Analysis */}
                        <LinkedInPremiumMatch job={job} profile={userProfile} onOpenSignUp={onOpenSignUp} />

                        {/* Benefits Panel */}
                        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-xs space-y-4">
                          <h3 className="font-extrabold text-xs text-gray-900 uppercase tracking-wider pb-1.5 border-b border-gray-100">Kompensasi & Benefit</h3>
                          <ul className="space-y-2">
                            {job.benefits.map((ben, i) => (
                              <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-red shrink-0 mt-1.5"></span>
                                <span>{ben}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Culture Panel */}
                        <div className="bg-gradient-to-br from-red-50 to-red-50/20 border border-red-100/60 rounded-2xl p-5 shadow-xs space-y-3">
                          <h3 className="font-extrabold text-xs text-brand-red uppercase tracking-wider">Kultur Kerja Tim</h3>
                          <p className="text-xs text-gray-700 leading-relaxed italic">"{job.teamCulture}"</p>
                        </div>
                      </div>
                    </div>

                    {/* Bottom actions */}
                    <div className="flex items-center justify-between pt-2">
                      <button
                        onClick={() => triggerStepChange(JourneyStep.BROWSE_JOBS)}
                        className="text-xs font-bold text-gray-500 hover:text-brand-red flex items-center gap-1 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" /> Kembali Browse Lowongan
                      </button>

                      <button
                        onClick={() => {
                          setForm(prev => ({ ...prev, categorySelected: job.category }));
                          triggerStepChange(JourneyStep.APPLY_FORM);
                        }}
                        className="px-6 py-2.5 bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        Lamar Posisi Ini Sekarang <ChevronRight className="w-4.5 h-4.5" />
                      </button>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          )}

          {/* STEP 7: APPLICATION FORM */}
          {currentStep === JourneyStep.APPLY_FORM && (
            <motion.div
              key="step-form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-2xl mx-auto space-y-6 text-left"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-brand-red uppercase tracking-wider">Langkah 7</span>
                  <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight font-sans">Lengkapi Formulir Lamaran Kerja</h2>
                  <p className="text-sm text-gray-600">Silakan isi data diri Anda dan unggah resume secara lengkap di bawah ini untuk mengirimkan lamaran kerja resmi Anda.</p>
                </div>
                {/* Quick Demo Autofill button placed at the top corner of the form */}
                <button
                  type="button"
                  onClick={() => {
                    setForm({
                      fullName: 'Triandini Rachel',
                      email: 'triandini.rachel.test@gmail.com',
                      phone: '081234567890',
                      categorySelected: 'experienced',
                      linkedinProfile: 'linkedin.com/in/triandinirachel',
                      portfolioUrl: 'github.com/triandinirachel',
                      cvFileName: 'CV_Triandini_Rachel_Senior_Frontend.pdf',
                      coverLetter: 'Saya sangat tertarik dengan kesempatan ini untuk bergabung dengan tim profesional di Telkomsel.'
                    });
                    // Show a helpful info alert/toast
                    alert('Data profil berhasil dimuat!');
                  }}
                  className="sm:self-start px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-gray-700 text-xs font-extrabold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-gray-200 hover:border-gray-300 shadow-xs shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                  Pengisian Cepat (Autofill)
                </button>
              </div>

              {/* Gunakan Data Akun Profil Terdaftar (Isi Otomatis) - pattern from TALENT_POOL */}
              {isLoggedIn && userProfile ? (
                <div className="space-y-4">
                  {/* Logged In Info Indicator */}
                  <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 flex items-center justify-between text-xs text-emerald-900">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold">
                        {userProfile.fullName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold">Terhubung sebagai: {userProfile.fullName}</p>
                        <p className="text-[10px] text-emerald-700 font-normal">Akun Profil Karir aktif ({userProfile.email})</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold bg-emerald-200 text-emerald-800 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Sudah Ter-Otentikasi
                    </span>
                  </div>

                  <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-900">
                      <Sparkles className="w-4 h-4 text-emerald-600 animate-pulse" />
                      <span>Gunakan Data Akun Profil Terdaftar (Isi Otomatis):</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(prev => ({
                          ...prev,
                          fullName: userProfile.fullName,
                          email: userProfile.email,
                          phone: userProfile.phone,
                          cvFileName: userProfile.cvFileName
                        }));
                        alert('Data akun Anda sukses disinkronkan ke form lamaran!');
                      }}
                      className="w-full p-3 bg-white hover:bg-emerald-50/30 border border-gray-200 hover:border-emerald-500 rounded-xl text-left font-semibold text-gray-700 transition-all flex items-center gap-3 cursor-pointer shadow-xs"
                    >
                      <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-950 text-xs">{userProfile.fullName}</div>
                        <div className="text-[10px] text-gray-500 font-normal">Isi form otomatis dengan profil & resume tersimpan ({userProfile.email})</div>
                      </div>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-blue-900">
                  <div className="flex items-center gap-2.5">
                    <UserPlus className="w-5 h-5 text-blue-600 shrink-0" />
                    <div>
                      <p className="font-bold">Mempunyai Akun Profil Karir?</p>
                      <p className="text-[10px] text-blue-700 font-normal">Masuk ke akun Anda untuk mengisi formulir pendaftaran ini secara otomatis.</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenSignUp('signin')}
                    className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl text-[11px] transition-colors cursor-pointer self-start sm:self-center"
                  >
                    Masuk Sekarang
                  </button>
                </div>
              )}

              {/* Experience Profile Summary */}
              {isLoggedIn && userProfile && (userProfile.workCompany || userProfile.orgName) && (
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 space-y-3.5 text-xs text-slate-800">
                  <div className="flex items-center gap-1.5 font-extrabold text-gray-950">
                    <Sparkles className="w-4 h-4 text-[#E00025]" />
                    <span>Riwayat Pengalaman Tersimpan di Profil Karir Anda</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {userProfile.workCompany && (
                      <div className="bg-white p-3.5 rounded-xl border border-gray-100 shadow-xs space-y-1.5">
                        <div className="flex items-center gap-1 font-bold text-[#E00025] text-[10px] uppercase tracking-wider">
                          Pengalaman Kerja
                        </div>
                        <div className="space-y-1">
                          <p className="font-extrabold text-gray-900">{userProfile.workRole}</p>
                          <p className="font-semibold text-gray-600 text-[11px]">{userProfile.workCompany} • <span className="text-gray-500 font-medium">{userProfile.workType}</span></p>
                          <div className="flex items-center gap-2 text-[10px] text-gray-500 font-semibold pt-0.5">
                            <span>{userProfile.workStartDate} - {userProfile.workCurrent ? 'Sekarang' : userProfile.workEndDate}</span>
                            {userProfile.workDuration && (
                              <>
                                <span>•</span>
                                <span>{userProfile.workDuration} Bulan</span>
                              </>
                            )}
                          </div>
                          {userProfile.workDescription && (
                            <p className="text-gray-500 text-[11px] font-normal leading-relaxed pt-1.5 border-t border-gray-50 mt-1.5">{userProfile.workDescription}</p>
                          )}
                        </div>
                      </div>
                    )}

                    {userProfile.orgName && (
                      <div className="bg-white p-3.5 rounded-xl border border-gray-100 shadow-xs space-y-1.5">
                        <div className="flex items-center gap-1 font-bold text-[#E00025] text-[10px] uppercase tracking-wider">
                          Pengalaman Organisasi
                        </div>
                        <div className="space-y-1">
                          <p className="font-extrabold text-gray-900">{userProfile.orgRole}</p>
                          <p className="font-semibold text-gray-600 text-[11px]">{userProfile.orgName}</p>
                          <p className="text-[10px] text-gray-500 font-semibold pt-0.5">{userProfile.orgStartDate} - {userProfile.orgCurrent ? 'Sekarang' : userProfile.orgEndDate}</p>
                          {userProfile.orgDescription && (
                            <p className="text-gray-500 text-[11px] font-normal leading-relaxed pt-1.5 border-t border-gray-50 mt-1.5">{userProfile.orgDescription}</p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Form Card */}
              <form onSubmit={handleFormSubmit} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-xs space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="block font-bold text-gray-700">Nama Lengkap *</label>
                    <input
                      type="text"
                      placeholder="Masukkan nama lengkap..."
                      value={form.fullName}
                      onChange={(e) => setForm(prev => ({ ...prev, fullName: e.target.value }))}
                      disabled={isLoggedIn}
                      className={`w-full p-2.5 border rounded-lg focus:outline-none ${
                        isLoggedIn 
                          ? "bg-gray-100 text-gray-500 font-semibold cursor-not-allowed" 
                          : "border-gray-200 focus:border-brand-red bg-gray-50/50"
                      }`}
                    />
                    {formErrors.fullName && <p className="text-red-500 text-[10px]">{formErrors.fullName}</p>}
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="block font-bold text-gray-700">Email Utama *</label>
                    <input
                      type="email"
                      placeholder="nama@domain.com..."
                      value={form.email}
                      onChange={(e) => setForm(prev => ({ ...prev, email: e.target.value }))}
                      disabled={isLoggedIn}
                      className={`w-full p-2.5 border rounded-lg focus:outline-none ${
                        isLoggedIn 
                          ? "bg-gray-100 text-gray-500 font-semibold cursor-not-allowed" 
                          : "border-gray-200 focus:border-brand-red bg-gray-50/50"
                      }`}
                    />
                    {formErrors.email && <p className="text-red-500 text-[10px]">{formErrors.email}</p>}
                  </div>

                  {/* Phone */}
                  <div className="space-y-1">
                    <label className="block font-bold text-gray-700">Nomor Handphone (WhatsApp) *</label>
                    <input
                      type="tel"
                      placeholder="0812xxxx..."
                      value={form.phone}
                      onChange={(e) => setForm(prev => ({ ...prev, phone: e.target.value }))}
                      disabled={isLoggedIn}
                      className={`w-full p-2.5 border rounded-lg focus:outline-none ${
                        isLoggedIn 
                          ? "bg-gray-100 text-gray-500 font-semibold cursor-not-allowed" 
                          : "border-gray-200 focus:border-brand-red bg-gray-50/50"
                      }`}
                    />
                    {formErrors.phone && <p className="text-red-500 text-[10px]">{formErrors.phone}</p>}
                  </div>

                  {/* LinkedIn Profile */}
                  <div className="space-y-1">
                    <label className="block font-bold text-gray-700">Profil LinkedIn URL</label>
                    <input
                      type="text"
                      placeholder="linkedin.com/in/nama..."
                      value={form.linkedinProfile}
                      onChange={(e) => setForm({ ...form, linkedinProfile: e.target.value })}
                      className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-red bg-gray-50/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  {/* Portfolio URL */}
                  <div className="space-y-1">
                    <label className="block font-bold text-gray-700">Link Portofolio (Behance / GitHub)</label>
                    <input
                      type="text"
                      placeholder="github.com/username..."
                      value={form.portfolioUrl}
                      onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
                      className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-red bg-gray-50/50"
                    />
                  </div>

                  {/* Path Filter selection */}
                  <div className="space-y-1">
                    <label className="block font-bold text-gray-700">Kategori Lamar Jalur</label>
                    <select
                      value={form.categorySelected}
                      onChange={(e) => setForm({ ...form, categorySelected: e.target.value })}
                      className="w-full p-2.5 border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-brand-red"
                    >
                      <option value="experienced">Experienced Professional</option>
                      <option value="fresh_grad">Fresh Graduate & Internship</option>
                    </select>
                  </div>
                </div>

                {/* CV File Upload */}
                <div className="space-y-1.5 text-xs">
                  <label className="block font-bold text-gray-700">Berkas Resume / CV (Terhubung) *</label>
                  {form.cvFileName ? (
                    <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-emerald-800">
                      <div className="flex items-center gap-2">
                        <FileText className="w-5 h-5 text-emerald-600" />
                        <div>
                          <p className="font-bold">{form.cvFileName}</p>
                          <p className="text-[10px] text-gray-500 font-normal">
                            {isLoggedIn ? 'CV utama sinkron dengan Akun Profil Anda.' : 'Berkas CV Anda telah sukses diunggah.'}
                          </p>
                        </div>
                      </div>
                      {isLoggedIn ? (
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                          Siap Di-ATS
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setForm(prev => ({ ...prev, cvFileName: '' }))}
                          className="text-xs text-red-600 hover:underline font-bold cursor-pointer"
                        >
                          Hapus
                        </button>
                      )}
                    </div>
                  ) : (
                    <div 
                      onClick={() => setForm(prev => ({ ...prev, cvFileName: 'CV_Triandini_Rachel_Senior_Frontend.pdf' }))}
                      className="border-2 border-dashed border-gray-200 hover:border-red-500 rounded-xl p-5 text-center space-y-1.5 cursor-pointer hover:bg-slate-50/50 transition-all"
                    >
                      <UploadCloud className="w-7 h-7 text-gray-400 mx-auto animate-bounce" />
                      <p className="font-bold text-gray-700">Seret & Jatuhkan Berkas PDF Anda di Sini</p>
                      <p className="text-[10px] text-gray-400">Atau klik di sini untuk mengunggah CV Anda secara instan.</p>
                    </div>
                  )}
                  {formErrors.cvFileName && <p className="text-red-500 text-[10px]">{formErrors.cvFileName}</p>}
                </div>

                {/* Cover letter */}
                <div className="space-y-1 text-xs">
                  <label className="block font-bold text-gray-700">Surat Pengantar / Catatan Singkat</label>
                  <textarea
                    rows={3}
                    placeholder="Mengapa Anda tertarik melamar di Telkomsel?..."
                    value={form.coverLetter}
                    onChange={(e) => setForm({ ...form, coverLetter: e.target.value })}
                    className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-red bg-gray-50/50 resize-none"
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#E00025] hover:bg-[#c0001f] text-white font-bold rounded-xl text-xs shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    Kirim Berkas Lamaran Kerja <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* STEP 8: ATS PROCESSING VISUALIZER */}
          {currentStep === JourneyStep.ATS_PROCESSING && (
            <motion.div
              key="step-ats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-2xl mx-auto space-y-6 text-left"
            >
              <div className="space-y-1.5">
                <span className="text-xs font-extrabold text-brand-red uppercase tracking-widest bg-red-50 border border-red-100 px-3 py-1 rounded-full inline-block">
                  SINKRONISASI BERKAS LAMARAN
                </span>
                <h2 className="text-2xl font-black text-gray-900 tracking-tight">Koneksi & Pemrosesan Aplikasi Karir</h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Terima kasih sudah mendaftar di PT Telekomunikasi Selular. Berkas kurikulum vitae (CV) Anda sedang kami proses secara aman menggunakan mesin validasi terotomatisasi.
                </p>
              </div>

              {/* Candidate-facing beautiful progress panel */}
              <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-xs space-y-6 relative overflow-hidden">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-2">
                  <div className="flex items-center gap-4">
                    {/* Ring Loader */}
                    <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="32"
                          cy="32"
                          r="28"
                          className="text-gray-100"
                          strokeWidth="4"
                          stroke="currentColor"
                          fill="transparent"
                        />
                        <circle
                          cx="32"
                          cy="32"
                          r="28"
                          className="text-[#E00025] transition-all duration-300"
                          strokeWidth="4"
                          strokeDasharray={175}
                          strokeDashoffset={175 - (175 * atsProgress) / 100}
                          strokeLinecap="round"
                          stroke="currentColor"
                          fill="transparent"
                        />
                      </svg>
                      <span className="absolute text-xs font-black text-[#E00025] font-mono">{atsProgress}%</span>
                    </div>

                    <div className="text-left">
                      <h4 className="font-extrabold text-gray-900 text-sm">Menyelaraskan Portofolio Anda...</h4>
                      <p className="text-xs text-gray-500 mt-0.5">Sistem memverifikasi integritas dokumen secara berkala.</p>
                    </div>
                  </div>

                  <span className="text-xs px-3 py-1 bg-gray-50 text-gray-600 font-bold rounded-full border border-gray-200">
                    Status: {atsProgress < 100 ? 'Sedang Memproses' : 'Selesai'}
                  </span>
                </div>

                {/* Stepper milestones for candidate */}
                <div className="space-y-4 pt-2 border-t border-gray-50 text-xs">
                  {/* Step 1 */}
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">
                      {atsProgress >= 30 ? (
                        <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-[10px]">✓</div>
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-red-100 text-[#E00025] flex items-center justify-center font-bold text-[10px] animate-pulse">●</div>
                      )}
                    </div>
                    <div className="flex-1 text-left">
                      <p className={`font-bold ${atsProgress >= 30 ? 'text-gray-900' : 'text-gray-400'}`}>Verifikasi & Format Dokumen</p>
                      <p className="text-[11px] text-gray-500">Menyaring berkas dan memvalidasi tipe dokumen {form.cvFileName || 'CV'}.</p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">
                      {atsProgress >= 70 ? (
                        <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-[10px]">✓</div>
                      ) : atsProgress >= 30 ? (
                        <div className="w-5 h-5 rounded-full bg-red-100 text-[#E00025] flex items-center justify-center font-bold text-[10px] animate-pulse">●</div>
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-gray-100 text-gray-300 flex items-center justify-center font-bold text-[10px]">○</div>
                      )}
                    </div>
                    <div className="flex-1 text-left">
                      <p className={`font-bold ${atsProgress >= 70 ? 'text-gray-900' : 'text-gray-400'}`}>Ekstraksi Riwayat & NLP Parsing</p>
                      <p className="text-[11px] text-gray-500">Mendeteksi keahlian utama, pengalaman profesional, dan tautan portofolio digital.</p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">
                      {atsProgress === 100 ? (
                        <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-[10px]">✓</div>
                      ) : atsProgress >= 70 ? (
                        <div className="w-5 h-5 rounded-full bg-red-100 text-[#E00025] flex items-center justify-center font-bold text-[10px] animate-pulse">●</div>
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-gray-100 text-gray-300 flex items-center justify-center font-bold text-[10px]">○</div>
                      )}
                    </div>
                    <div className="flex-1 text-left">
                      <p className={`font-bold ${atsProgress === 100 ? 'text-gray-900' : 'text-gray-400'}`}>Sinkronisasi dengan Tim Rekruter</p>
                      <p className="text-[11px] text-gray-500">Mendaftarkan berkas pelamar ke dashboard internal Human Capital Telkomsel.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Scoring breakdown cards (revealed when scan is 100% complete) */}
              {atsResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-5"
                >
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-gray-100 pb-4">
                    <div className="text-center md:text-left">
                      <h3 className="font-extrabold text-gray-900 text-base">Pemeriksaan & Validasi Selesai!</h3>
                      <p className="text-xs text-gray-500 mt-1">Dokumen Anda telah divalidasi dan tersimpan di sistem karir Telkomsel secara aman.</p>
                    </div>

                    <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 px-4 py-2 rounded-2xl shrink-0">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Berkas Valid</span>
                    </div>
                  </div>

                  <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 space-y-3 text-xs text-gray-700">
                    <div className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-1.5">Informasi Aplikasi Pendaftaran</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
                      <div className="flex justify-between md:justify-start gap-4">
                        <span className="text-gray-500 w-28 shrink-0">Nama Kandidat:</span>
                        <span className="font-semibold text-gray-800">{form.fullName || 'Triandini Rachel'}</span>
                      </div>
                      <div className="flex justify-between md:justify-start gap-4">
                        <span className="text-gray-500 w-28 shrink-0">Posisi Dilamar:</span>
                        <span className="font-semibold text-gray-800">{selectedJob?.title || 'Frontend Specialist'}</span>
                      </div>
                      <div className="flex justify-between md:justify-start gap-4">
                        <span className="text-gray-500 w-28 shrink-0">Dokumen CV:</span>
                        <span className="font-mono text-gray-800 font-semibold">{form.cvFileName || 'CV_Lengkap.pdf'}</span>
                      </div>
                      <div className="flex justify-between md:justify-start gap-4">
                        <span className="text-gray-500 w-28 shrink-0">Metode Validasi:</span>
                        <span className="font-semibold text-gray-800">Enkripsi Berkas Digital</span>
                      </div>
                    </div>
                  </div>

                  {/* LinkedIn Premium-style AI Match Analysis */}
                  <LinkedInPremiumMatch job={selectedJob || DUMMY_JOBS[0]} profile={userProfile} onOpenSignUp={onOpenSignUp} />

                  <div className="pt-2">
                    <button
                      onClick={() => setShowApplyConfirmation(true)}
                      className="w-full py-3.5 bg-[#E00025] hover:bg-[#c0001f] text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-1 cursor-pointer hover:shadow-lg"
                    >
                      Dapatkan Bukti Penerimaan Lamaran <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* STEP 9: SUCCESS & INBOX CLIENT SIMULATION */}
          {currentStep === JourneyStep.SUCCESS && (
            <motion.div
              key="step-success"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8 text-left"
            >
              {/* Congratulations header Card */}
              <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-6 rounded-3xl shadow-lg relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.1),transparent)] pointer-events-none"></div>
                
                <div className="flex flex-col md:flex-row items-center gap-6 justify-between z-10 relative">
                  <div className="space-y-2 text-center md:text-left">
                    <span className="bg-white/20 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase border border-white/10">
                      SUCCESSFULLY SUBMITTED
                    </span>
                    <h2 className="text-2xl font-extrabold tracking-tight font-sans">Lamaran Anda Berhasil Terkirim!</h2>
                    <p className="text-emerald-100 text-xs md:text-sm max-w-lg leading-relaxed">
                      Selamat, berkas lamaran atas nama <strong>{form.fullName || 'Triandini Rachel'}</strong> telah sukses diproses dan disimpan di Server ATS Utama Telkomsel.
                    </p>
                  </div>

                  {/* Mail icon */}
                  <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md text-white flex items-center justify-center border border-white/20 shrink-0">
                    <Check className="w-8 h-8 text-emerald-300 animate-bounce" />
                  </div>
                </div>
              </div>

              {/* ASTRA-STYLE APPLICATION TRACKING SYSTEM */}
              <div className="space-y-4">
                <div className="border-b border-gray-200 pb-2 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-extrabold text-gray-900 tracking-tight font-sans">Sistem Pelacakan Lamaran Kerja</h3>
                    <p className="text-xs text-gray-500">Pantau status seleksi dokumen, ujian online, wawancara, hingga tahapan offering.</p>
                  </div>
                  <span className="text-[10px] bg-red-100 text-[#E00025] font-extrabold px-3 py-1 rounded-full border border-red-200">
                    LIVE STATUS ENGINE
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left Sidebar Menu: Pekerjaan Saya */}
                  <div className="lg:col-span-3 space-y-4">
                    <div className="bg-white border border-gray-200 rounded-3xl p-5 shadow-xs space-y-4">
                      <div>
                        <h4 className="font-extrabold text-xs text-gray-900 uppercase tracking-wider">Pekerjaan Saya</h4>
                        <div className="h-[2px] bg-[#E00025] w-8 mt-1"></div>
                      </div>
                      
                      <div className="space-y-1">
                        <button
                          onClick={() => setActiveTrackingTab('saved')}
                          className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold text-left transition-all flex items-center gap-2.5 cursor-pointer ${
                            activeTrackingTab === 'saved'
                              ? 'bg-red-50 text-[#E00025]'
                              : 'text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          <Bookmark className="w-4 h-4" />
                          Lowongan Tersimpan
                        </button>
                        <button
                          onClick={() => setActiveTrackingTab('history')}
                          className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold text-left transition-all flex items-center gap-2.5 cursor-pointer ${
                            activeTrackingTab === 'history'
                              ? 'bg-red-50 text-[#E00025]'
                              : 'text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          <FileText className="w-4 h-4" />
                          Riwayat Lamaran
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Content Area */}
                  <div className="lg:col-span-9 space-y-4">
                    {/* Filter row at top of main area */}
                    <div className="bg-white border border-gray-200 rounded-3xl p-4 shadow-xs grid grid-cols-1 md:grid-cols-5 gap-3 items-center">
                      <div className="relative md:col-span-2">
                        <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                          <Search className="w-3.5 h-3.5" />
                        </span>
                        <input
                          type="text"
                          placeholder="Temukan Posisi..."
                          value={trackingSearch}
                          onChange={(e) => setTrackingSearch(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:outline-none focus:border-[#E00025]"
                        />
                      </div>
                      
                      <div>
                        <select
                          value={trackingPlatform}
                          onChange={(e) => setTrackingPlatform(e.target.value)}
                          className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:outline-none focus:border-[#E00025]"
                        >
                          <option value="all">Semua Platform</option>
                          <option value="webcareer">WEB_CAREER</option>
                          <option value="linkedin">LINKEDIN_APPLY</option>
                        </select>
                      </div>

                      <div>
                        <select
                          value={trackingTahap}
                          onChange={(e) => setTrackingTahap(e.target.value)}
                          className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:outline-none focus:border-[#E00025]"
                        >
                          <option value="all">Semua Tahapan</option>
                          <option value="adm">Administrasi</option>
                          <option value="test">Online Test</option>
                          <option value="assessment">FGD & Assessment</option>
                          <option value="wawancara">Wawancara</option>
                          <option value="offering">Offering</option>
                        </select>
                      </div>

                      <button
                        onClick={() => {}}
                        className="w-full py-2 bg-[#00529C] hover:bg-[#00417A] text-white font-bold rounded-xl text-xs shadow-xs transition-colors cursor-pointer"
                      >
                        Cari
                      </button>
                    </div>

                    {/* Check tab state */}
                    {activeTrackingTab === 'saved' ? (
                      <div className="bg-white border border-gray-100 rounded-3xl p-8 text-center text-gray-500 space-y-2">
                        <Bookmark className="w-8 h-8 text-gray-300 mx-auto" />
                        <h4 className="font-bold text-xs text-gray-800">Tidak ada lowongan tersimpan</h4>
                        <p className="text-[11px]">Anda belum menandai atau menyimpan posisi lowongan apapun saat ini.</p>
                      </div>
                    ) : !isLoggedIn ? (
                      <div className="bg-white border border-gray-100 rounded-3xl p-8 text-center text-gray-500 space-y-3">
                        <Lock className="w-8 h-8 text-gray-300 mx-auto" />
                        <h4 className="font-bold text-xs text-gray-800">Riwayat Lamaran Kosong</h4>
                        <p className="text-[11px] max-w-md mx-auto">Silakan masuk ke akun profil karir Telkomsel Anda terlebih dahulu untuk membuka dan melihat riwayat lamaran kerja Anda.</p>
                        <button
                          onClick={() => onOpenSignUp('signin')}
                          className="mt-2 px-4 py-2 bg-[#E00025] hover:bg-[#c0001f] text-white font-bold text-xs rounded-xl transition-all shadow-xs cursor-pointer inline-flex items-center gap-1.5"
                        >
                          <UserPlus className="w-3.5 h-3.5" /> Masuk / Daftar Akun
                        </button>
                      </div>
                    ) : !hasSubmittedApplication ? (
                      <div className="bg-white border border-gray-100 rounded-3xl p-8 text-center text-gray-500 space-y-3">
                        <FileText className="w-8 h-8 text-gray-300 mx-auto" />
                        <h4 className="font-bold text-xs text-gray-800">Belum Ada Riwayat Lamaran</h4>
                        <p className="text-[11px] max-w-md mx-auto">Anda belum mengirimkan berkas lamaran kerja. Silakan pilih lowongan di tab Jelajahi Lowongan Kerja, lengkapi formulir pendaftaran, lalu submit lamaran Anda untuk melacak proses rekrutmen di sini secara real-time.</p>
                        <button
                          onClick={() => {
                            onChangeStep(JourneyStep.BROWSE_JOBS);
                          }}
                          className="mt-2 px-4 py-2 bg-[#E00025] hover:bg-[#c0001f] text-white font-bold text-xs rounded-xl transition-all shadow-xs cursor-pointer"
                        >
                          Cari Lowongan Kerja
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {/* Main Application Card */}
                        <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xs space-y-6">
                          {/* Card Header Row */}
                          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-gray-100">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center shrink-0 shadow-inner">
                                <img src={telkomselLogo} alt="Telkomsel" className="h-8 w-auto" />
                              </div>
                              <div className="text-left">
                                <h4 className="font-extrabold text-sm text-gray-900 leading-tight">
                                  {selectedJob ? selectedJob.title : 'T-Talent Accelerator 2026'}
                                </h4>
                                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                                  PT Telekomunikasi Selular Tbk - Head Office
                                </span>
                              </div>
                            </div>

                            {/* Sembunyikan / Tampilkan toggle */}
                            <button
                              onClick={() => setIsTrackingVisible(!isTrackingVisible)}
                              className="text-xs font-bold text-[#00529C] hover:text-[#00417A] bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-xl transition-all cursor-pointer"
                            >
                              {isTrackingVisible ? 'Sembunyikan' : 'Tampilkan'}
                            </button>
                          </div>

                          {/* Detail Table block inside Card */}
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-gray-50/50 p-4 rounded-2xl text-left text-xs">
                            <div className="space-y-1">
                              <span className="text-gray-400 block text-[10px] font-bold uppercase tracking-wider">Tanggal Lamar</span>
                              <span className="font-bold text-gray-800">02/07/2026</span>
                            </div>
                            <div className="space-y-1">
                              <span className="text-gray-400 block text-[10px] font-bold uppercase tracking-wider">Kegiatan</span>
                              <span className="font-mono font-bold text-[#00529C]">WEB_CAREER</span>
                            </div>
                            <div className="space-y-1">
                              <span className="text-gray-400 block text-[10px] font-bold uppercase tracking-wider">Tahap Rekrutmen</span>
                              <span className="font-bold text-gray-800">
                                {selectedStatusStep === 0 && 'Administrasi'}
                                {selectedStatusStep === 1 && 'Online Test'}
                                {selectedStatusStep === 2 && 'FGD & Assessment'}
                                {selectedStatusStep === 3 && 'Wawancara HC'}
                                {selectedStatusStep === 4 && 'Offering'}
                              </span>
                            </div>
                            <div className="space-y-1">
                              <span className="text-gray-400 block text-[10px] font-bold uppercase tracking-wider">Status</span>
                              <span className={`inline-block px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                                selectedStatusStep <= 2 ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-blue-50 text-blue-700 border border-blue-100'
                              }`}>
                                {selectedStatusStep <= 2 ? 'Lulus / Sedang Berjalan' : 'Diproses / Menunggu'}
                              </span>
                            </div>
                          </div>

                          {/* Expandable Stepper Details */}
                          {isTrackingVisible && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              className="border-t border-gray-100 pt-6 space-y-6"
                            >
                              {/* Horizontal Stepper Progress line with circles */}
                              <div className="relative py-4">
                                {/* Connecting line background */}
                                <div className="absolute top-[28px] left-[5%] right-[5%] h-[4px] bg-gray-100 rounded-full z-0"></div>
                                {/* Filled active line */}
                                <div 
                                  className="absolute top-[28px] left-[5%] h-[4px] bg-[#00529C] rounded-full transition-all duration-500 z-0"
                                  style={{ width: `${selectedStatusStep * 22.5}%` }}
                                ></div>

                                {/* Stepper Nodes */}
                                <div className="relative z-10 grid grid-cols-5 text-center">
                                  {[
                                    { label: 'Seleksi Administratif', date: '07/05/2026' },
                                    { label: 'Online Test', date: '14/05/2026' },
                                    { label: 'Review Portofolio', date: '02/07/2026' },
                                    { label: 'Wawancara HC', date: '-' },
                                    { label: 'Offering', date: '-' }
                                  ].map((node, stepIdx) => {
                                    const isCompleted = stepIdx < selectedStatusStep;
                                    const isActive = stepIdx === selectedStatusStep;
                                    
                                    return (
                                      <button
                                        key={stepIdx}
                                        onClick={() => setSelectedStatusStep(stepIdx)}
                                        className="flex flex-col items-center gap-2 focus:outline-none cursor-pointer group"
                                      >
                                        {/* Colored Dot representation */}
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] transition-all border shadow-sm ${
                                          isCompleted 
                                            ? 'bg-[#00529C] border-[#00529C] text-white' 
                                            : isActive 
                                              ? 'bg-white border-[4px] border-[#00529C] text-[#00529C]' 
                                              : 'bg-white border-gray-200 text-gray-400 hover:border-gray-300'
                                        }`}>
                                          {isCompleted ? '✓' : stepIdx + 1}
                                        </div>

                                        {/* Step label text info */}
                                        <div className="space-y-1 select-none">
                                          <div className={`text-[10px] font-bold leading-tight group-hover:text-gray-900 transition-colors ${
                                            isActive ? 'text-[#00529C] font-extrabold' : isCompleted ? 'text-gray-800' : 'text-gray-400'
                                          }`}>
                                            {node.label}
                                          </div>
                                          
                                          {/* Step specific mini status badge matching Astra image layout */}
                                          {stepIdx <= 1 && (
                                            <span className="inline-block px-1.5 py-0.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded text-[9px] font-bold">
                                              Lulus
                                            </span>
                                          )}
                                          {stepIdx === 2 && (
                                            <span className="inline-block px-1.5 py-0.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded text-[9px] font-bold">
                                              Lulus
                                            </span>
                                          )}
                                          {stepIdx > 2 && (
                                            <span className="inline-block px-1.5 py-0.5 bg-gray-50 text-gray-400 border border-gray-100 rounded text-[9px] font-bold">
                                              Menunggu
                                            </span>
                                          )}

                                          <div className="text-[9px] text-gray-400 font-mono">{node.date}</div>
                                        </div>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>

                              {/* Notification detailed official letter from recruiter */}
                              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 text-left space-y-3 font-sans leading-relaxed text-gray-700 text-xs shadow-inner">
                                <div className="font-bold text-gray-900 text-sm border-b border-gray-100 pb-1.5 flex items-center justify-between">
                                  <span>Pesan Resmi Tim Talent Acquisition Telkomsel:</span>
                                  <span className="text-[10px] text-gray-400 font-mono">ID: TS-MSG-{(100 + selectedStatusStep)}</span>
                                </div>

                                {selectedStatusStep === 0 && (
                                  <div className="space-y-2">
                                    <p className="text-gray-800 font-medium text-xs leading-relaxed">
                                      Selamat! Berkas administrasi dan portofolio Anda telah sukses divalidasi oleh tim Talent Acquisition Telkomsel. Kami sangat mengapresiasi kerapian dokumen dan kejelasan portofolio yang Anda lampirkan. 
                                    </p>
                                    <p className="text-gray-800 font-medium text-xs leading-relaxed">
                                      Anda dinyatakan <strong className="text-emerald-600">LULUS</strong> pada tahapan seleksi berkas awal ini dan berhak untuk melanjutkan ke evaluasi uji potensi kognitif & teknikal (Online Test). Silakan persiapkan diri Anda dengan baik!
                                    </p>
                                  </div>
                                )}

                                {selectedStatusStep === 1 && (
                                  <div className="space-y-2">
                                    <p className="text-gray-800 font-medium text-xs leading-relaxed">
                                      Selamat atas keberhasilan Anda! Evaluasi uji potensi logika kognitif, penyelesaian masalah, serta tes teknikal dasar yang Anda kerjakan dinyatakan <strong className="text-emerald-600">LULUS</strong> dengan hasil yang sangat memuaskan.
                                    </p>
                                    <p className="text-gray-800 font-medium text-xs leading-relaxed">
                                      Profil kemampuan teknis dan logika Anda dinilai sangat selaras dengan standar kompetensi digital di lingkungan kerja Telkomsel. Silakan nantikan undangan peninjauan portofolio & berkas terperinci di langkah berikutnya.
                                    </p>
                                  </div>
                                )}

                                {selectedStatusStep === 2 && (
                                  <div className="space-y-2">
                                    <p className="text-gray-800 font-medium text-xs leading-relaxed">
                                      Selamat! Anda telah berhasil melalui tahap evaluasi berkas dan portofolio utama Anda dengan penilaian sangat baik dari tim reviewer kami. Seluruh keahlian khusus serta riwayat proyek Anda terbukti relevan dengan kebutuhan divisi terkait.
                                    </p>
                                    <p className="text-gray-800 font-medium text-xs leading-relaxed">
                                      Profil Anda telah dinyatakan lolos ke tahap berikutnya. <strong className="text-[#00529C]">Silakan persiapkan diri Anda untuk agenda Wawancara Mendalam (HC & User Interview) berikutnya!</strong> Tim perekrut kami akan segera menghubungi Anda untuk koordinasi jadwal terbaik.
                                    </p>
                                  </div>
                                )}

                                {selectedStatusStep === 3 && (
                                  <div className="space-y-2">
                                    <p className="text-gray-800 font-medium text-xs leading-relaxed">
                                      Selamat! Anda terpilih untuk melaju ke tahap <strong className="text-emerald-600">Wawancara Mendalam (HC & User Interview)</strong>. Tahap ini merupakan kesempatan emas bagi Anda untuk memaparkan pencapaian, portofolio unggulan, serta berdiskusi langsung dengan pimpinan divisi terkait di Telkomsel.
                                    </p>
                                    <p className="text-gray-800 font-medium text-xs leading-relaxed">
                                      Silakan persiapkan portofolio teknis terbaik Anda, ringkasan solusi yang pernah Anda buat, serta koneksi internet yang stabil untuk sesi wawancara online via Zoom yang jadwalnya akan kami sampaikan segera melalui email.
                                    </p>
                                  </div>
                                )}

                                {selectedStatusStep === 4 && (
                                  <div className="space-y-4">
                                    <div className="space-y-2">
                                      <p className="text-gray-900 font-bold text-sm leading-relaxed">
                                        Selamat! Kami Sangat Bangga Menyambut Anda di Keluarga Besar Telkomsel! 🎉
                                      </p>
                                      <p className="text-gray-800 font-medium text-xs leading-relaxed">
                                        Berdasarkan hasil seluruh rangkaian evaluasi berkas, tes teknikal, review portofolio, hingga wawancara mendalam bersama manajemen, Anda dinilai memiliki talenta dan nilai-nilai pilar yang sangat selaras untuk bertumbuh bersama kami.
                                      </p>
                                      <p className="text-gray-800 font-medium text-xs leading-relaxed">
                                        Tim Talent Acquisition dengan bangga mempersembahkan <strong className="text-emerald-600">Surat Penawaran Kerja Resmi (Job Offering Letter)</strong> khusus untuk Anda. Silakan tinjau dan tanda tangani dokumen penawaran di bawah ini:
                                      </p>
                                    </div>

                                    {/* MOCK JOB OFFERING DOCUMENT */}
                                    <div className="bg-white border-2 border-dashed border-gray-200 rounded-2xl p-5 md:p-6 space-y-4 relative overflow-hidden shadow-xs">
                                      {/* Offer Status Stamp overlay */}
                                      {isOfferAccepted && (
                                        <div className="absolute inset-0 bg-emerald-50/95 backdrop-blur-xs z-20 flex flex-col items-center justify-center text-center p-4">
                                          <motion.div
                                            initial={{ scale: 0.5, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            className="border-4 border-emerald-500 text-emerald-600 font-black tracking-widest text-lg px-6 py-2.5 rounded-xl rotate-[-6deg] uppercase select-none shadow-md bg-white"
                                          >
                                            🏆 OFFER ACCEPTED
                                          </motion.div>
                                          <p className="text-xs text-gray-800 font-bold mt-4">Tanda Tangan Digital Berhasil Disimpan!</p>
                                          <p className="text-[10px] text-gray-500 max-w-xs mt-1">Selamat! Berkas resmi yang Anda tandatangani telah kami teruskan ke divisi Onboarding & Human Resources.</p>
                                          <button
                                            onClick={() => setIsOfferAccepted(false)}
                                            className="mt-4 text-[10px] font-bold text-red-600 hover:underline cursor-pointer"
                                          >
                                            Ubah Keputusan / Tinjau Kembali Dokumen
                                          </button>
                                        </div>
                                      )}

                                      {/* Letterhead */}
                                      <div className="border-b-2 border-gray-100 pb-3 flex justify-between items-center">
                                        <div className="text-left">
                                          <span className="font-extrabold text-[#E00025] tracking-wider text-xs font-sans">TELKOMSEL</span>
                                          <p className="text-[8px] text-gray-400 font-mono">PT Telekomunikasi Selular Tbk - HR Department</p>
                                        </div>
                                        <span className="text-[8px] font-mono text-gray-400">REF: OL/TS-TSA/2026/782</span>
                                      </div>

                                      {/* Letter Content */}
                                      <div className="space-y-3 text-[11px] text-gray-800 leading-relaxed text-left font-sans">
                                        <div>
                                          <strong>Kepada Yth.</strong><br />
                                          <span className="font-bold text-gray-900">{form.fullName || 'Triandini Rachel'}</span><br />
                                          <span className="text-gray-500">Kandidat Terpilih Program T-Talent Accelerator</span>
                                        </div>

                                        <p>
                                          Kami dengan senang hati menawarkan posisi bergabung bersama <strong>PT Telekomunikasi Selular (Telkomsel)</strong> dengan rincian kesepakatan karir profesional sebagai berikut:
                                        </p>

                                        {/* Benefits Table */}
                                        <div className="bg-gray-50 rounded-xl p-3 border border-gray-100 space-y-2 font-medium">
                                          <div className="grid grid-cols-3 py-1 border-b border-gray-100">
                                            <span className="text-gray-500">Jabatan Ditawarkan</span>
                                            <span className="col-span-2 font-bold text-gray-900">{selectedJob ? selectedJob.title : 'T-Talent Specialist'}</span>
                                          </div>
                                          <div className="grid grid-cols-3 py-1 border-b border-gray-100">
                                            <span className="text-gray-500">Penempatan Kerja</span>
                                            <span className="col-span-2 font-bold text-gray-900">Telkomsel Smart Office, Jakarta (HQ) - Hybrid Style</span>
                                          </div>
                                          <div className="grid grid-cols-3 py-1 border-b border-gray-100">
                                            <span className="text-gray-500">Kompensasi Bulanan</span>
                                            <span className="col-span-2 font-bold text-emerald-600">IDR 15,500,000 / Bulan (Gross)</span>
                                          </div>
                                          <div className="grid grid-cols-3 py-1">
                                            <span className="text-gray-500">Fasilitas Tambahan</span>
                                            <span className="col-span-2 text-[10px] text-gray-700 leading-tight">
                                              • Macbook Pro M3 Max Kerja<br />
                                              • Asuransi Kesehatan Premium (Rawat Inap & Jalan)<br />
                                              • Tunjangan Pulsa & Paket Data Unlimited Telkomsel Orbit<br />
                                              • Subsidi Gym & Kesejahteraan Karyawan Bulanan
                                            </span>
                                          </div>
                                        </div>

                                        <p className="text-[10px] text-gray-500">
                                          Penawaran ini berlaku selama 7 hari kalender sejak tanggal surat ini diterbitkan. Jika Anda menyetujui seluruh ketentuan di atas, silakan klik tombol di bawah ini untuk membubuhkan tanda tangan digital persetujuan Anda.
                                        </p>
                                      </div>

                                      {/* Interactive Buttons inside Offering box */}
                                      <div className="flex gap-2 pt-2">
                                        <button
                                          onClick={() => {
                                            setIsOfferAccepted(true);
                                          }}
                                          className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] rounded-xl transition-all shadow-xs flex items-center justify-center gap-1 cursor-pointer"
                                        >
                                          <span>✓</span> Terima & Tanda Tangani Penawaran
                                        </button>
                                        <button
                                          onClick={() => alert("Permintaan Anda telah dikirim ke tim recruiter. Kami akan segera menghubungi Anda untuk sesi tanya jawab mengenai kompensasi.")}
                                          className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-[11px] rounded-xl transition-all border border-gray-200 cursor-pointer"
                                        >
                                          Tanyakan Detail
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                )}

                                <div className="pt-2 border-t border-gray-100 text-gray-500 flex flex-col sm:flex-row justify-between items-start sm:items-center text-[10px] gap-2">
                                  <span>Belum mendapatkan update informasi terkini? <span className="text-[#00529C] font-bold cursor-pointer hover:underline">Hubungi tim perekrut</span> atau kunjungi <span className="text-[#00529C] font-bold cursor-pointer hover:underline">FAQ</span></span>
                                  <span className="font-semibold text-gray-400">Pembalasan otomatis: Baru Saja</span>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </div>

                        {/* Pagination indicator matching Astra exactly */}
                        <div className="flex justify-between items-center text-[11px] text-gray-500 pt-1">
                          <span>Menampilkan 1 - 1 dari 1 data</span>
                          <div className="flex items-center gap-1">
                            <button className="p-1 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50" disabled>&lt;</button>
                            <span className="px-2.5 py-1 bg-blue-50 text-[#00529C] border border-blue-100 rounded-lg font-bold">1</span>
                            <button className="p-1 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50" disabled>&gt;</button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* End of Campaign actions */}
              <div className="p-5 bg-red-50 border border-red-100 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <h4 className="font-bold text-[#E00025] text-sm">Pendaftaran Selesai!</h4>
                  <p className="text-xs text-gray-600 mt-1">Akun dan berkas Anda telah berhasil disimpan. Silakan kembali ke Beranda Karir jika ingin mengeksplorasi posisi lain.</p>
                </div>

                <button
                  onClick={() => {
                    onChangeStep(JourneyStep.EVP_HERO);
                    onChangeReferral('direct');
                    onSelectJob(null);
                    onChangeCompatibilityScore(null);
                    setForm({
                      fullName: '',
                      email: '',
                      phone: '',
                      categorySelected: 'experienced',
                      linkedinProfile: '',
                      portfolioUrl: '',
                      cvFileName: '',
                      coverLetter: ''
                    });
                  }}
                  className="px-5 py-2.5 bg-[#E00025] hover:bg-[#c0001f] text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer shrink-0"
                >
                  Kembali ke Beranda Karir
                </button>
              </div>
            </motion.div>
          )}

          {/* CONFIRMATION MODAL POPUP */}
          {showApplyConfirmation && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto" id="apply-confirmation-modal">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white border border-gray-100 rounded-3xl p-6 shadow-2xl max-w-lg w-full space-y-5 text-left relative my-8"
              >
                {/* Header */}
                <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <div className="w-10 h-10 rounded-full bg-red-50 text-[#E00025] flex items-center justify-center shrink-0">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-gray-900 tracking-tight font-sans">
                      Konfirmasi Akhir Lamaran Kerja
                    </h3>
                    <p className="text-[11px] text-gray-500">
                      Tinjau kecocokan profil dan tentukan keputusan Anda sebelum mengirim berkas.
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4 text-xs">
                  {/* Position Detail Summary & Compatibility Badge */}
                  <div className="bg-slate-50 border border-gray-200/60 rounded-2xl p-4 space-y-3">
                    <div className="flex justify-between items-start gap-2">
                      <div className="space-y-0.5">
                        <span className="text-[9px] font-black uppercase text-[#E00025] font-mono tracking-widest bg-red-50 border border-red-100 px-2 py-0.5 rounded">
                          Pilihan Posisi
                        </span>
                        <p className="font-extrabold text-gray-900 text-sm mt-1">{selectedJob?.title || 'Frontend Specialist'}</p>
                        <p className="font-semibold text-gray-500 text-[11px]">
                          {selectedJob?.department} • {selectedJob?.location}
                        </p>
                      </div>

                      {/* Compatibility Badge based on score */}
                      <div className="text-right shrink-0">
                        <span className="text-[10px] text-gray-400 block font-mono">AI FIT SCORE</span>
                        <span className={`inline-block font-mono text-base font-black px-2.5 py-0.5 rounded-lg border ${
                          (compatibilityScore || 0) >= 85 
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                            : (compatibilityScore || 0) >= 60 
                              ? 'bg-blue-50 text-blue-700 border-blue-200' 
                              : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}>
                          {compatibilityScore || '??'}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Contextual Warning Note regarding match */}
                  <div className="bg-amber-50/50 border border-amber-200/60 p-4 rounded-2xl space-y-2 leading-relaxed">
                    <div className="flex gap-1.5 items-center font-bold text-amber-800 text-[11px]">
                      <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Evaluasi Hasil Review AI Match</span>
                    </div>
                    <p className="text-gray-600 text-[11px]">
                      Berdasarkan review otomatis terhadap CV <strong>{form.cvFileName || 'CV_Lengkap.pdf'}</strong>, profil Anda dinilai memiliki kecocokan sebesar <strong className="text-gray-900">{compatibilityScore}%</strong> untuk posisi ini.
                    </p>
                    <p className="text-amber-800 font-medium text-[10.5px]">
                      Apakah Anda tetap ingin mengirimkan lamaran ke posisi ini, atau ingin mencari posisi lain yang mungkin lebih selaras dengan keahlian Anda?
                    </p>
                  </div>

                  {/* Applicant Summary */}
                  <div className="border border-gray-100 rounded-2xl p-3.5 bg-gray-50/50 space-y-2">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Identitas Pengirim</span>
                    <div className="flex flex-col gap-1 text-[11px] text-gray-700">
                      <div>Nama: <strong className="text-gray-900">{form.fullName}</strong></div>
                      <div>Email: <strong className="text-gray-900">{form.email}</strong></div>
                    </div>
                  </div>
                </div>

                {/* Footer Buttons Stack */}
                <div className="space-y-2.5 pt-2">
                  {/* Action 1: Confirm Submission */}
                  <button
                    onClick={() => {
                      if (isLoggedIn && userProfile) {
                        try {
                          const data = localStorage.getItem('ts_submitted_emails');
                          const emails = data ? JSON.parse(data) : [];
                          if (!emails.includes(userProfile.email.toLowerCase())) {
                            emails.push(userProfile.email.toLowerCase());
                            localStorage.setItem('ts_submitted_emails', JSON.stringify(emails));
                          }
                        } catch (e) {
                          // Ignore storage errors
                        }
                      }
                      setHasSubmittedApplication(true);
                      setShowApplyConfirmation(false);
                      triggerStepChange(JourneyStep.SUCCESS);
                    }}
                    className="w-full py-3 bg-[#E00025] hover:bg-[#c0001f] text-white font-extrabold rounded-xl text-xs shadow-md hover:shadow-lg transition-all text-center cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    Ya, Saya Yakin & Kirim Lamaran Resmi
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    {/* Action 2: Go to browse other jobs */}
                    <button
                      onClick={() => {
                        setShowApplyConfirmation(false);
                        onChangeStep(JourneyStep.BROWSE_JOBS);
                      }}
                      className="py-2.5 border border-gray-200 bg-white text-gray-700 font-extrabold rounded-xl text-xs hover:bg-gray-50 transition-all text-center cursor-pointer flex items-center justify-center gap-1"
                    >
                      Cari Posisi Lain
                    </button>

                    {/* Action 3: Go back to edit apply form */}
                    <button
                      onClick={() => {
                        setShowApplyConfirmation(false);
                        onChangeStep(JourneyStep.APPLY_FORM);
                      }}
                      className="py-2.5 border border-dashed border-gray-300 bg-white text-gray-500 font-extrabold rounded-xl text-xs hover:bg-gray-50 hover:text-gray-700 transition-all text-center cursor-pointer flex items-center justify-center gap-1"
                    >
                      Edit Data / CV
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
