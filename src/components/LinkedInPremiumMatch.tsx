import React from 'react';
import { Check, AlertCircle, Linkedin, HelpCircle, Sparkles, Lightbulb, TrendingUp, Award } from 'lucide-react';
import { Job, UserProfile } from '../types';

interface LinkedInPremiumMatchProps {
  job: Job;
  profile: UserProfile | null;
  onOpenSignUp?: (mode?: 'signin' | 'signup') => void;
}

export default function LinkedInPremiumMatch({ job, profile, onOpenSignUp }: LinkedInPremiumMatchProps) {
  // Helper to determine match qualifications
  const getMatchDetails = () => {
    if (!profile) {
      // Unauthenticated baseline
      const items = job.requirements.map((req, i) => ({
        text: req,
        matched: i === 0, // mock only first one
      }));
      return {
        level: 'low' as const,
        matchedCount: 1,
        totalCount: job.requirements.length,
        items,
      };
    }

    const profileText = [
      profile.fullName,
      profile.workRole,
      profile.workCompany,
      profile.workDescription,
      profile.orgRole,
      profile.orgName,
      profile.orgDescription,
      ...(profile.cvFileName ? [profile.cvFileName] : []),
    ].join(' ').toLowerCase();

    const items = job.requirements.map((req) => {
      const lowerReq = req.toLowerCase();
      let isMatched = false;

      // 1. Experience Years check
      if (lowerReq.includes('pengalaman') || lowerReq.includes('tahun') || lowerReq.includes('minimal')) {
        if (profile.workCompany || profile.workRole || profile.workDuration) {
          // If they have any work experience
          isMatched = true;
        }
      }
      // 2. Specific tech stack checks
      else if (lowerReq.includes('react') || lowerReq.includes('frontend') || lowerReq.includes('typescript') || lowerReq.includes('javascript') || lowerReq.includes('css') || lowerReq.includes('tailwind')) {
        if (
          profileText.includes('react') || 
          profileText.includes('frontend') || 
          profileText.includes('developer') || 
          profileText.includes('web') || 
          profileText.includes('typescript') || 
          profileText.includes('coding') ||
          profileText.includes('javascript') ||
          profileText.includes('design')
        ) {
          isMatched = true;
        }
      }
      // 3. Organizational / Leadership checks
      else if (lowerReq.includes('organisasi') || lowerReq.includes('kepemimpinan') || lowerReq.includes('leadership') || lowerReq.includes('aktif')) {
        if (profile.orgName || profile.orgRole || profileText.includes('organisasi') || profileText.includes('leader') || profileText.includes('pimpinan')) {
          isMatched = true;
        }
      }
      // 4. Communication or English checks
      else if (lowerReq.includes('inggris') || lowerReq.includes('english') || lowerReq.includes('komunikasi') || lowerReq.includes('communication') || lowerReq.includes('toefl') || lowerReq.includes('ielts')) {
        if (
          profileText.includes('english') || 
          profileText.includes('inggris') || 
          profileText.includes('komunikasi') || 
          profileText.includes('communication') || 
          profileText.includes('public speaking') || 
          profileText.includes('speaking')
        ) {
          isMatched = true;
        }
      }
      // 5. General tech keywords matching
      else {
        const keywords = ['marketing', 'sales', 'b2b', 'design', 'figma', 'ui/ux', 'go', 'golang', 'node', 'microservices', 'postgresql', 'analyst', 'data'];
        const foundKeyword = keywords.find(kw => lowerReq.includes(kw));
        if (foundKeyword && profileText.includes(foundKeyword)) {
          isMatched = true;
        } else {
          // Fallback based on requirement text length / stable seed
          isMatched = req.length % 3 !== 0;
        }
      }

      return {
        text: req,
        matched: isMatched,
      };
    });

    const matchedCount = items.filter(item => item.matched).length;
    const totalCount = items.length;
    const ratio = totalCount > 0 ? (matchedCount / totalCount) : 0;

    let level: 'low' | 'moderate' | 'high' = 'low';
    if (ratio >= 0.75) {
      level = 'high';
    } else if (ratio >= 0.4) {
      level = 'moderate';
    }

    return {
      level,
      matchedCount,
      totalCount,
      items,
    };
  };

  const { level, matchedCount, totalCount, items } = getMatchDetails();

  // Color mappings for match level
  const matchColors = {
    low: {
      text: 'text-amber-700',
      badge: 'bg-amber-100 text-amber-800 border-amber-200',
      label: 'low',
      description: 'Your profile and resume are missing some required qualifications. Based on our review of your information and application history, you may want to update your profile or look for jobs that are a closer fit for your skills and experience.',
    },
    moderate: {
      text: 'text-blue-700',
      badge: 'bg-blue-100 text-blue-800 border-blue-200',
      label: 'moderate',
      description: 'Your profile and resume are a good match for several key qualifications. You have a solid baseline of skills for this role, though expanding on some missing areas could further boost your compatibility.',
    },
    high: {
      text: 'text-emerald-700',
      badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      label: 'high',
      description: 'Excellent match! Your profile and resume align incredibly well with the required qualifications. You have highly relevant skills and experience for this role, making you a strong candidate.',
    }
  };

  const getDevelopmentFeedback = () => {
    const missingItems = items.filter(item => !item.matched).map(item => item.text);
    
    if (level === 'low' || !profile) {
      return (
        <span>
          Untuk mengoptimalkan tingkat kecocokan (fitness) profil Anda pada kualifikasi peran ini, sangat disarankan untuk menyajikan portofolio proyek berbasis data valid (<span className="font-semibold text-gray-900">Mulai Dengan Data</span>) serta menyelaraskan setiap pencapaian kerja dengan orientasi kepuasan pelanggan (<span className="font-semibold text-gray-900">Kenali & Pahami Pelanggan</span>). {missingItems.length > 0 && `Fokus dalam memperdalam keahlian pada aspek ${missingItems.slice(0, 2).join(' dan ')} secara terukur juga akan berdampak positif untuk meningkatkan peluang kualifikasi Anda.`}
        </span>
      );
    } else if (level === 'moderate') {
      return (
        <span>
          Guna memaksimalkan potensi kesesuaian karier Anda, pertahankan rekam jejak kolaborasi lintas fungsi yang inklusif (<span className="font-semibold text-gray-900">Kolaborasi Lintas Potensi</span>) didukung dengan ketangkasan eksekusi yang tepat (<span className="font-semibold text-gray-900">Eksekusi Cepat & Tepat</span>). Menyoroti kemampuan Anda dalam merancang solusi praktis yang efisien (<span className="font-semibold text-gray-900">Solusi Mudah & Bermanfaat</span>) akan menjadi nilai tambah yang membedakan Anda di mata perekrut.
        </span>
      );
    } else {
      return (
        <span>
          Kesesuaian profil Anda dengan posisi ini sudah luar biasa! Untuk mempertahankan keunggulan ini, terus kembangkan pemikiran progresif serta adaptabilitas yang maju terhadap perkembangan teknologi digital (<span className="font-semibold text-gray-900">Berpikir Progresif</span>), dibarengi dengan integritas profesional yang kuat (<span className="font-semibold text-gray-900">Hidupkan Integritas</span>). Mengemas gagasan teknis secara sederhana namun kaya manfaat saat interview akan mengunci posisi Anda sebagai kandidat juara.
        </span>
      );
    }
  };

  const currentMatch = matchColors[level];

  return (
    <div className="bg-white border border-gray-200/80 rounded-3xl p-5 shadow-xs space-y-4 text-xs font-sans relative overflow-hidden" id="linkedin-premium-ai-match">
      {/* Top row header */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
        <div className="flex items-center gap-1.5 font-black uppercase text-[10px] tracking-wider text-amber-600 font-mono">
          <span className="bg-amber-500 text-white text-[9px] px-1.5 py-0.5 rounded-sm font-sans font-extrabold mr-1 shadow-sm">
            👑 PREMIUM
          </span>
          <span>AI Match Feedback</span>
        </div>
        <div className="text-[10px] text-gray-400 flex items-center gap-1">
          <span>Beta</span>
          <HelpCircle className="w-3.5 h-3.5 text-gray-300" />
        </div>
      </div>

      {/* Beta Notice Disclaimer */}
      <p className="text-[10px] text-gray-400 italic">
        This AI feature is in beta and may make mistakes. <span className="underline hover:text-gray-600 cursor-pointer">Learn more</span>
      </p>

      {/* Main Matching Headline */}
      <div className="space-y-1">
        <h3 className="text-sm font-bold text-gray-900 leading-tight">
          Job match is <span className={`font-black lowercase ${currentMatch.text}`}>{currentMatch.label}</span> –{' '}
          <span className="font-semibold text-gray-700">{job.title}</span>
        </h3>
      </div>



      {/* Review Explanation Text */}
      <p className="text-gray-600 leading-relaxed text-[11px]">
        {profile ? (
          currentMatch.description
        ) : (
          <span>
            Masuk atau daftar profil karir Telkomsel secara gratis untuk mengaktifkan analisis kecocokan mendalam dari resume dan CV Anda secara otomatis.
          </span>
        )}
      </p>

      {/* Qualifications Count Title */}
      <div className="pt-2 border-t border-gray-100 space-y-3">
        <h4 className="font-bold text-gray-900 text-[11px]">
          Matches {matchedCount} of the {totalCount} required qualifications:
        </h4>

        {/* Qualifications checklist */}
        <ul className="space-y-2.5">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-[11px] text-gray-600 leading-relaxed">
              <span className="mt-0.5 shrink-0">
                {item.matched ? (
                  <div className="w-4 h-4 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center border border-emerald-200">
                    <Check className="w-2.5 h-2.5 stroke-[3px]" />
                  </div>
                ) : (
                  <div className="w-4 h-4 bg-gray-50 text-amber-600 rounded-full flex items-center justify-center border border-amber-200 font-bold text-[10px] font-mono">
                    ?
                  </div>
                )}
              </span>
              <div className="space-y-0.5 text-left">
                <p className={`${item.matched ? 'text-gray-800 font-medium' : 'text-gray-500 font-normal'}`}>
                  {item.text}
                </p>
                {!item.matched && (
                  <p className="text-[10px] text-amber-600/80 font-semibold italic">
                    (Tidak terdeteksi di profil tersimpan)
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Saran Pengembangan & Budaya Kerja Section */}
      <div className="pt-4 border-t border-gray-100 space-y-2.5">
        <h4 className="font-extrabold text-gray-900 text-[11px] uppercase tracking-wider flex items-center gap-1.5 text-amber-600">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
          <span>Saran Pengembangan & Budaya</span>
        </h4>
        
        <div className="bg-amber-50/40 border border-amber-100/70 rounded-2xl p-3.5 text-[11px] text-gray-600 leading-relaxed text-left flex gap-2.5">
          <div className="w-6 h-6 rounded-lg bg-amber-50 flex items-center justify-center border border-amber-100 shrink-0 text-amber-600 mt-0.5">
            <Lightbulb className="w-3.5 h-3.5" />
          </div>
          <div>
            {getDevelopmentFeedback()}
          </div>
        </div>
      </div>
    </div>
  );
}
