/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import telkomselLogo from './assets/telkomsel-logo.svg';
import { 
  Sparkles, 
  Map, 
  Briefcase, 
  Globe, 
  ChevronRight, 
  Activity, 
  Smartphone,
  Cpu,
  User,
  X,
  UploadCloud,
  Check,
  FileText,
  Lock,
  LogIn,
  UserPlus
} from 'lucide-react';
import { JourneyStep, ReferralSource, Job, AtsLog, AtsScanResult, UserProfile } from './types';
import { DUMMY_JOBS } from './data/jobs';
import CareerPortal from './components/CareerPortal';

export default function App() {
  // Top-level Unified States
  const [currentStep, setCurrentStep] = useState<JourneyStep>(JourneyStep.EVP_HERO);
  const [completedSteps, setCompletedSteps] = useState<JourneyStep[]>([]);
  const [referralSource, setReferralSource] = useState<ReferralSource>('direct');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [compatibilityScore, setCompatibilityScore] = useState<number | null>(null);

  // Beautiful Inline Toast Notification State & Interceptor
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4500);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  useEffect(() => {
    // Override window.alert globally to direct all alerts into our high-contrast custom Toast UI
    window.alert = (message: string) => {
      const msgLower = message.toLowerCase();
      const isSuccess = msgLower.includes('berhasil') || msgLower.includes('sukses') || msgLower.includes('diterima');
      const isError = msgLower.includes('tidak sesuai') || msgLower.includes('lengkapi') || msgLower.includes('sudah terdaftar') || msgLower.includes('pilih minimal');
      const type = isSuccess ? 'success' : (isError ? 'error' : 'info');
      setToast({ message, type });
    };
  }, []);

  // Authentication & Profile States
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup');

  // Sign In states
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');

  // Form states inside Sign Up Modal
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPhone, setSignUpPhone] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpCv, setSignUpCv] = useState('');

  // Pre-configured registered users database state
  const [registeredUsers, setRegisteredUsers] = useState<Array<{ email: string; password?: string; profile: UserProfile }>>([
    {
      email: 'triandinirachel28@gmail.com',
      password: 'password123',
      profile: {
        fullName: 'Triandini Rachel',
        email: 'triandinirachel28@gmail.com',
        phone: '081234567890',
        cvFileName: 'CV_Triandini_Rachel_Senior_Frontend.pdf',
        workCompany: 'PT Telekomunikasi Selular Tbk',
        workType: 'Full-time',
        workRole: 'Senior Frontend Developer',
        workCurrent: true,
        workStartDate: '01-Jan-2023',
        workEndDate: '',
        workDuration: '42',
        workDescription: 'Mengembangkan UI portal ekosistem digital dan sistem ATS terintegrasi.',
        orgName: 'Keluarga Mahasiswa Teknik Industri',
        orgRole: "Staff of Community Empowerment for BP MTI 2025-2026 'Citakasa'",
        orgCurrent: true,
        orgStartDate: '01-Jul-2025',
        orgEndDate: '',
        orgDescription: "Involved in community empowerment programs through social and charity initiatives aimed at creating a positive impact. Project Officer for Lentera Kita - responsible for leading a giving-back charity program and organizing an orphanage outreach event. Built empathy, communication, and critical thinking through hands-on community engagement events."
      }
    }
  ]);

  // Optional Work Experience states
  const [signUpWorkCompany, setSignUpWorkCompany] = useState('');
  const [signUpWorkType, setSignUpWorkType] = useState('Please select Employment Type');
  const [signUpWorkRole, setSignUpWorkRole] = useState('');
  const [signUpWorkCurrent, setSignUpWorkCurrent] = useState(false);
  const [signUpWorkStartDate, setSignUpWorkStartDate] = useState('');
  const [signUpWorkEndDate, setSignUpWorkEndDate] = useState('07-Jul-2026');
  const [signUpWorkDuration, setSignUpWorkDuration] = useState('');
  const [signUpWorkDescription, setSignUpWorkDescription] = useState('');

  // Optional Organization Experience states
  const [signUpOrgName, setSignUpOrgName] = useState('');
  const [signUpOrgRole, setSignUpOrgRole] = useState('');
  const [signUpOrgCurrent, setSignUpOrgCurrent] = useState(false);
  const [signUpOrgStartDate, setSignUpOrgStartDate] = useState('');
  const [signUpOrgEndDate, setSignUpOrgEndDate] = useState('');
  const [signUpOrgDescription, setSignUpOrgDescription] = useState('');

  // Lifted ATS processing states to sync left and right views
  const [atsProgress, setAtsProgress] = useState<number>(0);
  const [atsLogs, setAtsLogs] = useState<AtsLog[]>([]);
  const [atsResult, setAtsResult] = useState<AtsScanResult | null>(null);

  // Add step to completed list
  const handleAddCompletedStep = (step: JourneyStep) => {
    if (!completedSteps.includes(step)) {
      setCompletedSteps(prev => [...prev, step]);
    }
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signUpName || !signUpEmail || !signUpPhone || !signUpPassword) {
      alert('Silakan lengkapi seluruh formulir bertanda bintang (*), termasuk password.');
      return;
    }

    // Check if email already registered
    const exists = registeredUsers.some(u => u.email.toLowerCase() === signUpEmail.toLowerCase());
    if (exists) {
      alert('Email ini sudah terdaftar. Silakan gunakan opsi Masuk (Sign In).');
      return;
    }

    const cvName = signUpCv || 'CV_Triandini_Rachel_Senior_Frontend.pdf';
    
    const newProfile: UserProfile = {
      fullName: signUpName,
      email: signUpEmail,
      phone: signUpPhone,
      cvFileName: cvName,
      workCompany: signUpWorkCompany,
      workType: signUpWorkType,
      workRole: signUpWorkRole,
      workCurrent: signUpWorkCurrent,
      workStartDate: signUpWorkStartDate,
      workEndDate: signUpWorkCurrent ? '' : signUpWorkEndDate,
      workDuration: signUpWorkDuration,
      workDescription: signUpWorkDescription,
      orgName: signUpOrgName,
      orgRole: signUpOrgRole,
      orgCurrent: signUpOrgCurrent,
      orgStartDate: signUpOrgStartDate,
      orgEndDate: signUpOrgCurrent ? '' : signUpOrgEndDate,
      orgDescription: signUpOrgDescription
    };

    setRegisteredUsers(prev => [...prev, {
      email: signUpEmail,
      password: signUpPassword,
      profile: newProfile
    }]);

    setUserProfile(newProfile);
    setIsLoggedIn(true);
    setIsSignUpModalOpen(false);
    
    alert('Registrasi Berhasil! Anda sekarang masuk dengan Akun Profil Karir Telkomsel.');

    // Reset modal fields
    setSignUpName('');
    setSignUpEmail('');
    setSignUpPhone('');
    setSignUpPassword('');
    setSignUpCv('');
    setSignUpWorkCompany('');
    setSignUpWorkType('Please select Employment Type');
    setSignUpWorkRole('');
    setSignUpWorkCurrent(false);
    setSignUpWorkStartDate('');
    setSignUpWorkEndDate('07-Jul-2026');
    setSignUpWorkDuration('');
    setSignUpWorkDescription('');
    setSignUpOrgName('');
    setSignUpOrgRole('');
    setSignUpOrgCurrent(false);
    setSignUpOrgStartDate('');
    setSignUpOrgEndDate('');
    setSignUpOrgDescription('');
  };

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signInEmail || !signInPassword) {
      alert('Silakan masukkan email dan password.');
      return;
    }

    const user = registeredUsers.find(
      u => u.email.toLowerCase() === signInEmail.toLowerCase() && u.password === signInPassword
    );

    if (user) {
      setUserProfile(user.profile);
      setIsLoggedIn(true);
      setIsSignUpModalOpen(false);
      setSignInEmail('');
      setSignInPassword('');
      alert('Login Berhasil! Selamat datang kembali di Portal Karir Telkomsel.');
    } else {
      alert('Email atau password tidak sesuai. Silakan coba lagi atau daftar akun baru.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col font-sans selection:bg-[#E00025] selection:text-white" id="main-app-container">
      {/* Vibrant Palette Corporate Header Bar */}
      <header className="bg-white border-b border-gray-100 px-6 py-4 shadow-xs sticky top-0 z-40">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo & Navigation */}
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="flex items-center gap-2.5">
              <img src={telkomselLogo} alt="Telkomsel" className="h-8 w-auto" />
              <span className="text-lg font-black tracking-tight text-[#E00025] uppercase">TELKOMSEL CAREERS</span>
            </div>
            
            {/* Design Navigation Links */}
            <nav className="hidden md:flex gap-5 text-xs font-bold text-gray-500">
              <span 
                onClick={() => setCurrentStep(JourneyStep.EVP_HERO)}
                className={`pb-1 transition-colors cursor-pointer ${currentStep === JourneyStep.EVP_HERO ? 'text-[#E00025] border-b-2 border-[#E00025]' : 'hover:text-[#E00025]'}`}
              >
                Beranda
              </span>
              <span 
                onClick={() => setCurrentStep(JourneyStep.BROWSE_JOBS)}
                className={`pb-1 transition-colors cursor-pointer ${currentStep === JourneyStep.BROWSE_JOBS ? 'text-[#E00025] border-b-2 border-[#E00025]' : 'hover:text-[#E00025]'}`}
              >
                Cari Lowongan
              </span>
              <span 
                onClick={() => setCurrentStep(JourneyStep.EVENTS)}
                className={`pb-1 transition-colors cursor-pointer ${currentStep === JourneyStep.EVENTS ? 'text-[#E00025] border-b-2 border-[#E00025]' : 'hover:text-[#E00025]'}`}
              >
                Event
              </span>
              <span 
                onClick={() => setCurrentStep(JourneyStep.TALENT_POOL)}
                className={`pb-1 transition-colors cursor-pointer ${currentStep === JourneyStep.TALENT_POOL ? 'text-[#E00025] border-b-2 border-[#E00025]' : 'hover:text-[#E00025]'}`}
              >
                Talent Pool
              </span>
              <span 
                onClick={() => {
                  if (!isLoggedIn) {
                    alert('Akses Terbatas: Silakan Masuk (Sign In) terlebih dahulu untuk mengakses menu Riwayat Lamaran.');
                    setAuthMode('signin');
                    setIsSignUpModalOpen(true);
                  } else {
                    setCurrentStep(JourneyStep.SUCCESS);
                  }
                }}
                className={`pb-1 transition-colors cursor-pointer ${currentStep === JourneyStep.SUCCESS ? 'text-[#E00025] border-b-2 border-[#E00025]' : 'hover:text-[#E00025]'}`}
              >
                Riwayat Lamaran
              </span>
            </nav>
          </div>

          {/* Simple Clean Authentic Status Indicator */}
          <div className="flex items-center gap-4 text-xs font-semibold text-gray-500">
            <span className="flex items-center gap-1.5 text-gray-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              Sistem Karir Aktif
            </span>
            <span className="text-gray-300">|</span>
            {isLoggedIn && userProfile ? (
              <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-1.5 rounded-full">
                <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-[10px]">
                  {userProfile.fullName.charAt(0)}
                </div>
                <span className="font-bold text-[11px] truncate max-w-[120px]">{userProfile.fullName}</span>
                <button 
                  onClick={() => {
                    setIsLoggedIn(false);
                    setUserProfile(null);
                  }}
                  className="text-[#E00025] hover:text-[#b0001c] ml-1.5 font-bold text-[10px] uppercase tracking-wide cursor-pointer"
                >
                  Keluar
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => {
                    setAuthMode('signin');
                    setIsSignUpModalOpen(true);
                  }}
                  className="px-3 py-1.5 hover:text-[#E00025] text-gray-600 transition-all text-xs font-bold cursor-pointer"
                >
                  Masuk
                </button>
                <button 
                  onClick={() => {
                    setAuthMode('signup');
                    setIsSignUpModalOpen(true);
                  }}
                  className="px-4 py-1.5 bg-[#E00025] hover:bg-[#c0001f] text-white rounded-full transition-all text-xs font-bold cursor-pointer shadow-xs"
                >
                  Daftar
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Core Layout - Single column, elegant, distraction-free */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-4 md:p-6 flex flex-col">
        <CareerPortal
          currentStep={currentStep}
          onChangeStep={setCurrentStep}
          referralSource={referralSource}
          onChangeReferral={setReferralSource}
          compatibilityScore={compatibilityScore}
          onChangeCompatibilityScore={setCompatibilityScore}
          selectedJob={selectedJob}
          onSelectJob={setSelectedJob}
          completedSteps={completedSteps}
          onAddCompletedStep={handleAddCompletedStep}
          atsProgress={atsProgress}
          setAtsProgress={setAtsProgress}
          atsLogs={atsLogs}
          setAtsLogs={setAtsLogs}
          atsResult={atsResult}
          setAtsResult={setAtsResult}
          isLoggedIn={isLoggedIn}
          setIsLoggedIn={setIsLoggedIn}
          userProfile={userProfile}
          setUserProfile={setUserProfile}
          onOpenSignUp={(mode) => {
            if (mode) setAuthMode(mode);
            setIsSignUpModalOpen(true);
          }}
        />
      </main>

      {/* Modern High-Contrast Authentication Modal Overlay */}
      {isSignUpModalOpen && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[90vh]"
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#E00025] to-[#B0001D] text-white p-6 relative shrink-0">
              <button 
                onClick={() => setIsSignUpModalOpen(false)}
                className="absolute top-4 right-4 text-white/80 hover:text-white bg-black/10 hover:bg-black/20 p-1.5 rounded-full transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="space-y-1.5">
                <div className="flex gap-2">
                  <button
                    onClick={() => setAuthMode('signin')}
                    className={`text-[10px] font-extrabold uppercase px-3 py-1 rounded-full transition-all cursor-pointer ${
                      authMode === 'signin' 
                        ? 'bg-white text-[#E00025] shadow-xs' 
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    Sign In (Masuk)
                  </button>
                  <button
                    onClick={() => setAuthMode('signup')}
                    className={`text-[10px] font-extrabold uppercase px-3 py-1 rounded-full transition-all cursor-pointer ${
                      authMode === 'signup' 
                        ? 'bg-white text-[#E00025] shadow-xs' 
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    Sign Up (Daftar)
                  </button>
                </div>
                <h3 className="text-lg font-black tracking-tight font-sans">
                  {authMode === 'signin' ? 'Masuk ke Akun Profil Karir' : 'Buat Akun Profil Karir'}
                </h3>
                <p className="text-white/85 text-[11px]">
                  {authMode === 'signin' 
                    ? 'Masukkan email dan kata sandi Anda untuk mengakses data lamaran.' 
                    : 'Daftarkan akun untuk melamar kerja dan melacak seleksi secara real-time.'}
                </p>
              </div>
            </div>
 
            {/* Modal Form Content based on Mode */}
            {authMode === 'signin' ? (
              <form onSubmit={handleSignInSubmit} className="p-6 space-y-4 text-left text-xs overflow-y-auto">
                <div className="p-3 bg-red-50 border border-red-100 rounded-xl space-y-2">
                  <div className="flex items-center gap-1.5 font-bold text-gray-800 text-[11px]">
                    <Sparkles className="w-3.5 h-3.5 text-[#E00025] animate-pulse" />
                    <span>Masuk Cepat dengan Akun Pelamar Terdaftar:</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSignInEmail('triandinirachel28@gmail.com');
                      setSignInPassword('password123');
                    }}
                    className="w-full py-1.5 px-3 bg-white hover:bg-red-50/20 border border-gray-200 hover:border-[#E00025] rounded-lg text-left text-[11px] text-gray-700 transition-all font-semibold cursor-pointer"
                  >
                    Email: <strong className="text-gray-900">triandinirachel28@gmail.com</strong> | Password: <strong className="text-gray-900">password123</strong>
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block font-bold text-gray-600 mb-1">Email Aktif *</label>
                    <input
                      type="email"
                      required
                      value={signInEmail}
                      onChange={(e) => setSignInEmail(e.target.value)}
                      placeholder="Masukkan email terdaftar Anda..."
                      className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E00025] bg-gray-50/50"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-600 mb-1">Kata Sandi (Password) *</label>
                    <input
                      type="password"
                      required
                      value={signInPassword}
                      onChange={(e) => setSignInPassword(e.target.value)}
                      placeholder="Masukkan kata sandi..."
                      className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E00025] bg-gray-50/50"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex flex-col gap-2 shrink-0">
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-gradient-to-r from-[#E00025] to-[#B0001D] hover:from-[#c0001f] hover:to-[#910014] text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <LogIn className="w-4 h-4" /> Masuk ke Akun
                  </button>
                  <p className="text-center text-gray-500 mt-2 text-[11px]">
                    Belum memiliki akun?{' '}
                    <span 
                      onClick={() => setAuthMode('signup')}
                      className="text-[#E00025] hover:underline font-bold cursor-pointer"
                    >
                      Daftar Akun Baru
                    </span>
                  </p>
                </div>
              </form>
            ) : (
              <form onSubmit={handleSignUpSubmit} className="flex-1 overflow-y-auto p-6 space-y-6 text-left">
                <div className="space-y-4 text-xs">
                  {/* Preset Autofill helper in modal to make testing super fast */}
                  <div className="p-3 bg-red-50 border border-red-100 rounded-xl space-y-2">
                    <div className="flex items-center gap-1.5 font-bold text-gray-800 text-[11px]">
                      <Sparkles className="w-3.5 h-3.5 text-[#E00025] animate-pulse" />
                      <span>Isi Formulir Otomatis (Autofill):</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSignUpName('Triandini Rachel');
                        setSignUpEmail('triandini.rachel.test@gmail.com');
                        setSignUpPhone('081234567890');
                        setSignUpPassword('password123');
                        setSignUpCv('CV_Triandini_Rachel_Senior_Frontend.pdf');
                        
                        // Work Experience Autofill
                        setSignUpWorkCompany('PT Telekomunikasi Selular Tbk');
                        setSignUpWorkType('Full-time');
                        setSignUpWorkRole('Senior Frontend Developer');
                        setSignUpWorkCurrent(true);
                        setSignUpWorkStartDate('01-Jan-2023');
                        setSignUpWorkEndDate('');
                        setSignUpWorkDuration('42');
                        setSignUpWorkDescription('Mengembangkan UI portal ekosistem digital dan sistem ATS terintegrasi.');
                        
                        // Organization Experience Autofill (Exactly like image!)
                        setSignUpOrgName('Keluarga Mahasiswa Teknik Industri');
                        setSignUpOrgRole("Staff of Community Empowerment for BP MTI 2025-2026 'Citakasa'");
                        setSignUpOrgCurrent(true);
                        setSignUpOrgStartDate('01-Jul-2025');
                        setSignUpOrgEndDate('');
                        setSignUpOrgDescription("Involved in community empowerment programs through social and charity initiatives aimed at creating a positive impact. Project Officer for Lentera Kita - responsible for leading a giving-back charity program and organizing an orphanage outreach event. Built empathy, communication, and critical thinking through hands-on community engagement events.");
                      }}
                      className="w-full py-1.5 px-3 bg-white hover:bg-red-50/20 border border-gray-200 hover:border-[#E00025] rounded-lg text-left text-[11px] text-gray-700 transition-all font-semibold cursor-pointer"
                    >
                      Set data lengkap sebagai: <strong>Triandini Rachel</strong> (Senior Specialist + Exp)
                    </button>
                  </div>
   
                  <div className="border-b border-gray-100 pb-3">
                    <h4 className="font-extrabold text-sm text-gray-950 mb-3">Informasi Utama</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-gray-600 mb-1">Nama Lengkap *</label>
                        <input
                          type="text"
                          required
                          value={signUpName}
                          onChange={(e) => setSignUpName(e.target.value)}
                          placeholder="Masukkan nama lengkap sesuai identitas..."
                          className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E00025] bg-gray-50/50"
                        />
                      </div>
   
                      <div>
                        <label className="block font-bold text-gray-600 mb-1">Email Aktif *</label>
                        <input
                          type="email"
                          required
                          value={signUpEmail}
                          onChange={(e) => setSignUpEmail(e.target.value)}
                          placeholder="nama@email.com..."
                          className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E00025] bg-gray-50/50"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-gray-600 mb-1">Kata Sandi (Password) *</label>
                        <input
                          type="password"
                          required
                          value={signUpPassword}
                          onChange={(e) => setSignUpPassword(e.target.value)}
                          placeholder="Buat kata sandi minimal 6 karakter..."
                          className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E00025] bg-gray-50/50"
                        />
                      </div>
   
                      <div>
                        <label className="block font-bold text-gray-600 mb-1">Nomor Handphone (WhatsApp) *</label>
                        <input
                          type="tel"
                          required
                          value={signUpPhone}
                          onChange={(e) => setSignUpPhone(e.target.value)}
                          placeholder="Contoh: 0812xxxxxxxx..."
                          className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E00025] bg-gray-50/50"
                        />
                      </div>
   
                      <div className="md:col-span-2">
                        <label className="block font-bold text-gray-600 mb-1">Lampirkan CV / Resume Utama (PDF)</label>
                        {signUpCv ? (
                          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-emerald-800">
                            <div className="flex items-center gap-1.5">
                              <FileText className="w-4 h-4 text-emerald-600" />
                              <span className="font-bold text-[11px] truncate max-w-[180px]">{signUpCv}</span>
                            </div>
                            <button 
                              type="button" 
                              onClick={() => setSignUpCv('')}
                              className="text-red-600 hover:underline font-bold text-[10px]"
                            >
                              Hapus
                            </button>
                          </div>
                        ) : (
                          <div 
                            onClick={() => setSignUpCv('CV_Triandini_Rachel_Senior_Frontend.pdf')}
                            className="border border-dashed border-gray-200 hover:border-[#E00025] p-2.5 rounded-xl text-center cursor-pointer hover:bg-gray-50/50 transition-all flex items-center justify-center gap-2"
                          >
                            <UploadCloud className="w-4 h-4 text-gray-400" />
                            <p className="font-semibold text-gray-600 text-[11px]">Klik untuk Unggah CV instan</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
  
                  {/* WORK EXPERIENCE SECTION */}
                  <div className="border-b border-gray-100 pb-4 pt-2">
                    <h4 className="font-extrabold text-sm text-gray-950 mb-3">Work Experience (optional)</h4>
                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <label className="block font-bold text-gray-600 mb-1">Company Name</label>
                        <input
                          type="text"
                          value={signUpWorkCompany}
                          onChange={(e) => setSignUpWorkCompany(e.target.value)}
                          placeholder="Masukkan nama perusahaan..."
                          className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E00025] bg-gray-50/50"
                        />
                      </div>
  
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-gray-600 mb-1">Type of Employment</label>
                          <select
                            value={signUpWorkType}
                            onChange={(e) => setSignUpWorkType(e.target.value)}
                            className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E00025] bg-gray-50/50"
                          >
                            <option disabled value="Please select Employment Type">Please select Employment Type</option>
                            <option value="Full-time">Full-time</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Contract">Contract</option>
                            <option value="Internship">Internship</option>
                            <option value="Freelance">Freelance</option>
                          </select>
                        </div>
  
                        <div>
                          <label className="block font-bold text-gray-600 mb-1">Role</label>
                          <input
                            type="text"
                            value={signUpWorkRole}
                            onChange={(e) => setSignUpWorkRole(e.target.value)}
                            placeholder="Masukkan jabatan atau posisi..."
                            className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E00025] bg-gray-50/50"
                          />
                        </div>
                      </div>
  
                      <div className="flex items-center gap-2 pt-1">
                        <input
                          type="checkbox"
                          id="signUpWorkCurrent"
                          checked={signUpWorkCurrent}
                          onChange={(e) => setSignUpWorkCurrent(e.target.checked)}
                          className="w-4 h-4 text-[#E00025] focus:ring-[#E00025] border-gray-300 rounded cursor-pointer"
                        />
                        <label htmlFor="signUpWorkCurrent" className="font-semibold text-gray-700 cursor-pointer">
                          I am currently working in this role
                        </label>
                      </div>
  
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block font-bold text-gray-600 mb-1">Start Date</label>
                          <input
                            type="text"
                            value={signUpWorkStartDate}
                            onChange={(e) => setSignUpWorkStartDate(e.target.value)}
                            placeholder="Contoh: 01-Jul-2025"
                            className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E00025] bg-gray-50/50"
                          />
                        </div>
  
                        <div>
                          <label className="block font-bold text-gray-600 mb-1">End Date</label>
                          <input
                            type="text"
                            disabled={signUpWorkCurrent}
                            value={signUpWorkCurrent ? '' : signUpWorkEndDate}
                            onChange={(e) => setSignUpWorkEndDate(e.target.value)}
                            placeholder="Contoh: 07-Jul-2026"
                            className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E00025] bg-gray-50/50 disabled:bg-gray-100 disabled:text-gray-400"
                          />
                        </div>
  
                        <div>
                          <label className="block font-bold text-gray-600 mb-1">Duration (Months)</label>
                          <input
                            type="text"
                            value={signUpWorkDuration}
                            onChange={(e) => setSignUpWorkDuration(e.target.value)}
                            placeholder="Masukkan durasi..."
                            className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E00025] bg-gray-50/50"
                          />
                        </div>
                      </div>
  
                      <div>
                        <label className="block font-bold text-gray-600 mb-1">Description</label>
                        <textarea
                          rows={3}
                          value={signUpWorkDescription}
                          onChange={(e) => setSignUpWorkDescription(e.target.value)}
                          placeholder="Deskripsikan pencapaian dan pekerjaan utama Anda..."
                          className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E00025] bg-gray-50/50"
                        ></textarea>
                      </div>
                    </div>
                  </div>
  
                  {/* ORGANIZATION EXPERIENCE SECTION */}
                  <div className="pb-4 pt-2">
                    <h4 className="font-extrabold text-sm text-gray-950 mb-3">Organization Experience (optional)</h4>
                    <div className="grid grid-cols-1 gap-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-gray-600 mb-1">Organization Name</label>
                          <input
                            type="text"
                            value={signUpOrgName}
                            onChange={(e) => setSignUpOrgName(e.target.value)}
                            placeholder="Masukkan nama organisasi..."
                            className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E00025] bg-gray-50/50"
                          />
                        </div>
  
                        <div>
                          <label className="block font-bold text-gray-600 mb-1">Role</label>
                          <input
                            type="text"
                            value={signUpOrgRole}
                            onChange={(e) => setSignUpOrgRole(e.target.value)}
                            placeholder="Masukkan jabatan atau peran..."
                            className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E00025] bg-gray-50/50"
                          />
                        </div>
                      </div>
  
                      <div className="flex items-center gap-2 pt-1">
                        <input
                          type="checkbox"
                          id="signUpOrgCurrent"
                          checked={signUpOrgCurrent}
                          onChange={(e) => setSignUpOrgCurrent(e.target.checked)}
                          className="w-4 h-4 text-[#E00025] focus:ring-[#E00025] border-gray-300 rounded cursor-pointer"
                        />
                        <label htmlFor="signUpOrgCurrent" className="font-semibold text-gray-700 cursor-pointer">
                          I am currently working in this role
                        </label>
                      </div>
  
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-gray-600 mb-1">Start Date</label>
                          <input
                            type="text"
                            value={signUpOrgStartDate}
                            onChange={(e) => setSignUpOrgStartDate(e.target.value)}
                            placeholder="Contoh: 01-Jul-2025"
                            className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E00025] bg-gray-50/50"
                          />
                        </div>
  
                        <div>
                          <label className="block font-bold text-gray-600 mb-1">End Date</label>
                          <input
                            type="text"
                            disabled={signUpOrgCurrent}
                            value={signUpOrgCurrent ? '' : signUpOrgEndDate}
                            onChange={(e) => setSignUpOrgEndDate(e.target.value)}
                            placeholder="Contoh: 07-Jul-2026"
                            className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E00025] bg-gray-50/50 disabled:bg-gray-100 disabled:text-gray-400"
                          />
                        </div>
                      </div>
  
                      <div>
                        <label className="block font-bold text-gray-600 mb-1">Description (optional)</label>
                        <textarea
                          rows={3}
                          value={signUpOrgDescription}
                          onChange={(e) => setSignUpOrgDescription(e.target.value)}
                          placeholder="Deskripsikan kontribusi, project atau program kerja yang dijalankan..."
                          className="w-full p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-[#E00025] bg-gray-50/50"
                        ></textarea>
                      </div>
                    </div>
                  </div>
                </div>
   
                <div className="pt-2 sticky bottom-0 bg-white border-t border-gray-100 pt-4 shrink-0 flex flex-col gap-2">
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-gradient-to-r from-[#E00025] to-[#B0001D] hover:from-[#c0001f] hover:to-[#910014] text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4" /> Daftar & Buat Akun Profil
                  </button>
                  <p className="text-center text-gray-500 text-[11px]">
                    Sudah memiliki akun?{' '}
                    <span 
                      onClick={() => setAuthMode('signin')}
                      className="text-[#E00025] hover:underline font-bold cursor-pointer"
                    >
                      Masuk Sekarang
                    </span>
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}

      {/* Custom Floating Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={`fixed top-4 right-4 z-50 p-4 rounded-2xl shadow-xl border flex items-center gap-3 max-w-sm ${
              toast.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900 shadow-emerald-100'
                : toast.type === 'error'
                ? 'bg-red-50 border-red-200 text-red-900 shadow-red-100'
                : 'bg-blue-50 border-blue-200 text-blue-900 shadow-blue-100'
            }`}
          >
            {toast.type === 'success' ? (
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-600 shrink-0">
                <Check className="w-5 h-5" />
              </div>
            ) : toast.type === 'error' ? (
              <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center text-red-600 shrink-0">
                <X className="w-5 h-5" />
              </div>
            ) : (
              <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-600 shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="font-extrabold text-xs">
                {toast.type === 'success' ? 'Sukses' : toast.type === 'error' ? 'Pemberitahuan' : 'Informasi'}
              </p>
              <p className="text-[11px] font-medium opacity-90 leading-relaxed break-words">{toast.message}</p>
            </div>
            <button
              onClick={() => setToast(null)}
              className="text-gray-400 hover:text-gray-600 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tiny descriptive brand footer */}
      <footer className="bg-white border-t border-gray-200 py-4 px-6 text-center text-xs text-gray-500 font-medium mt-8">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 PT Telekomunikasi Selular (Telkomsel). All Rights Reserved.</p>
          <div className="flex items-center gap-3">
            <span>Situs Karir Resmi</span>
            <span className="text-gray-300">|</span>
            <span className="text-brand-red font-semibold">T-Digital Talent Ecosystem</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
