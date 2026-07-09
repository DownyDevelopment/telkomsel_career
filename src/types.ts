/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum JourneyStep {
  REFERRAL = 'REFERRAL',               // Klik link career page dari LinkedIn, IG, Google
  EVP_HERO = 'EVP_HERO',               // Lihat EVP di hero section, Klik 'Lihat Lowongan'
  CATEGORY = 'CATEGORY',               // Pilih kategori kandidat (Fresh Grad, Experienced, etc)
  BROWSE_JOBS = 'BROWSE_JOBS',         // Browse & filter lowongan
  ROLE_MATCH = 'ROLE_MATCH',           // Cek kecocokan role (Sesuai kebutuhan & minat?)
  TALENT_POOL = 'TALENT_POOL',         // Belum cocok -> Ikuti sosmed / Join talent pool
  JOB_DETAIL = 'JOB_DETAIL',           // Cocok -> Baca job description (Requirement, benefit, tim)
  APPLY_FORM = 'APPLY_FORM',           // Isi form aplikasi (Data diri, CV, portfolio)
  ATS_PROCESSING = 'ATS_PROCESSING',   // Submit aplikasi (Sistem ATS memproses)
  SUCCESS = 'SUCCESS',                 // Apply berhasil (Email konfirmasi terkirim)
  EVENTS = 'EVENTS',                   // Info ttg Events
}

export type ReferralSource = 'linkedin' | 'instagram' | 'google' | 'direct';

export interface Job {
  id: string;
  title: string;
  category: 'fresh_grad' | 'experienced' | 'both';
  department: string;
  location: 'Jakarta (HQ)' | 'Telkomsel Smart Office' | 'Bandung Regional' | 'Surabaya Hub' | 'Remote / Hybrid';
  experienceLevel: 'Internship' | 'Entry Level' | 'Mid Level' | 'Senior Level' | 'Specialist';
  salaryRange: string;
  summary: string;
  description: string;
  requirements: string[];
  benefits: string[];
  teamCulture: string;
  keywords: string[]; // for ATS matching simulator
  deadline: string;
}

export interface ApplicationForm {
  fullName: string;
  email: string;
  phone: string;
  categorySelected: string;
  linkedinProfile: string;
  portfolioUrl: string;
  cvFileName: string;
  coverLetter: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  cvFileName: string;

  // Work Experience (optional)
  workCompany?: string;
  workType?: string;
  workRole?: string;
  workCurrent?: boolean;
  workStartDate?: string;
  workEndDate?: string;
  workDuration?: string;
  workDescription?: string;

  // Organization Experience (optional)
  orgName?: string;
  orgRole?: string;
  orgCurrent?: boolean;
  orgStartDate?: string;
  orgEndDate?: string;
  orgDescription?: string;
}

export interface CompatibilityQuiz {
  interests: string[];
  skills: string[];
  experienceYears: number;
  workModePreference: 'wfo' | 'hybrid' | 'wfh';
}

export interface AtsScanResult {
  score: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  resumeCompleteness: number;
  feedback: string[];
}

export interface AtsLog {
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'process';
}
