import React, { useState } from 'react';
import { Users, Crown, Clock, Phone, Edit3 } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { checkAdminSession } from '../../services/adminAuth';
import { RAHBARIYAT, MUTAXASSISLAR, STAFF_WORK_HOURS, StaffMember } from '../../data/staffData';

const photoSrc = (file: string) => `${import.meta.env.BASE_URL}xodimlar/${file}`;

const PhoneLink: React.FC<{ member: StaffMember; variant?: 'light' | 'dark' }> = ({ member, variant = 'dark' }) => {
  const cls = variant === 'light'
    ? 'inline-flex items-center gap-1.5 bg-white text-sky-900 font-semibold rounded-lg px-2.5 py-1.5 hover:bg-amber-300 transition-colors'
    : 'inline-flex items-center gap-1.5 text-sky-800 font-semibold hover:text-sky-600';
  const inner = (
    <>
      <Phone className={variant === 'light' ? 'w-4 h-4' : 'w-3.5 h-3.5'} />
      <span>{member.phone}</span>
    </>
  );
  return member.tel
    ? <a href={`tel:${member.tel}`} className={cls}>{inner}</a>
    : <span className={cls}>{inner}</span>;
};

const StaffCard: React.FC<{ member: StaffMember; index: number; t: (s?: string) => string }> = ({ member, index, t }) => (
  <div className="group relative flex gap-4 bg-white rounded-2xl border border-slate-200 p-4 shadow-xs hover:shadow-lg hover:border-sky-400 hover:-translate-y-0.5 transition-all">
    <span className="absolute top-3 right-3 text-[10px] font-bold text-slate-300 group-hover:text-sky-300">
      {String(index).padStart(2, '0')}
    </span>
    <div className="w-24 h-32 rounded-xl overflow-hidden bg-slate-100 shrink-0 ring-1 ring-slate-200 group-hover:ring-sky-400 transition-all">
      <img src={photoSrc(member.photo)} alt={t(member.name)} className="w-full h-full object-cover object-top" loading="lazy" />
    </div>
    <div className="flex flex-col min-w-0 flex-1 pr-4">
      <h3 className="text-[15px] font-bold text-slate-900 leading-snug">{t(member.name)}</h3>
      <p className="text-xs text-slate-600 mt-1 leading-relaxed line-clamp-4">{t(member.position)}</p>
      <div className="mt-auto pt-3 space-y-1 text-xs">
        <div className="flex items-center gap-1.5 text-slate-500">
          <Clock className="w-3.5 h-3.5 text-sky-700" />
          <span>{t(STAFF_WORK_HOURS)}</span>
        </div>
        <PhoneLink member={member} />
      </div>
    </div>
  </div>
);

interface AboutSectionProps {
  onEditAbout?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onEditAbout }) => {
  const { settings, t } = usePortal();
  const [activeTab, setActiveTab] = useState<'rahbariyat' | 'mutaxassislar'>('rahbariyat');
  const [chief, ...deputies] = RAHBARIYAT;
  const isAdminLoggedIn = checkAdminSession();

  return (
    <section id="bolim-haqida" className="py-12 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 relative hidden">
          <div className="flex items-center justify-center gap-2">
            <span className="text-xs uppercase tracking-wider font-semibold text-sky-800">
              {t(settings.aboutKicker || "Tashkilot faoliyati")}
            </span>
            {isAdminLoggedIn && onEditAbout && (
              <button
                type="button"
                onClick={onEditAbout}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 text-[11px] font-semibold transition-colors cursor-pointer"
                title={t("Admin panel orqali ushbu bo'limni tahrirlash")}
              >
                <Edit3 className="w-3 h-3" />
                <span>{t("Tahrirlash")}</span>
              </button>
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            {t(settings.aboutTitle || settings.districtName)}
          </h2>
          <p className="text-slate-600 text-sm mt-2 leading-relaxed">
            {t(settings.departmentMission)}
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 bg-slate-100 rounded-2xl border border-slate-200 shadow-inner">
            {[
              { id: 'rahbariyat' as const, label: t("Rahbariyat"), count: RAHBARIYAT.length, icon: Crown },
              { id: 'mutaxassislar' as const, label: t("Mutaxassislar"), count: MUTAXASSISLAR.length, icon: Users },
            ].map(tab => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5 sm:px-7 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-sky-800 text-white shadow-md'
                      : 'text-slate-600 hover:text-sky-800 hover:bg-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                  <span className={`text-[11px] px-2 py-0.5 rounded-full ${active ? 'bg-white/20 text-white' : 'bg-white text-slate-500 border border-slate-200'}`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: RAHBARIYAT */}
        {activeTab === 'rahbariyat' && (
          <div key="rahbariyat" className="w3-animate-bottom space-y-6">
            {chief && (
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-sky-900 via-sky-800 to-sky-700 text-white shadow-lg max-w-[560px] mx-auto">
                <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-white/5" />
                <div className="absolute right-24 -bottom-20 w-48 h-48 rounded-full bg-white/5" />
                <div className="relative flex flex-col sm:flex-row items-center sm:items-stretch gap-4 p-4">
                  <div className="w-24 h-32 sm:w-28 sm:h-36 rounded-xl overflow-hidden bg-white/10 ring-2 ring-white/20 shrink-0 shadow-xl">
                    <img src={photoSrc(chief.photo)} alt={t(chief.name)} className="w-full h-full object-cover object-top" loading="lazy" />
                  </div>
                  <div className="flex flex-col justify-center text-center sm:text-left min-w-0">
                    <span className="inline-flex self-center sm:self-start items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-amber-400 text-sky-950 px-2.5 py-0.5 rounded-full mb-2">
                      <Crown className="w-3.5 h-3.5" />
                      {t("Bölim rahbari")}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold leading-tight">{t(chief.name)}</h3>
                    <p className="text-sky-100 text-xs sm:text-sm mt-1">{t(chief.position)}</p>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-3 text-xs">
                      <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 rounded-lg px-2.5 py-1.5">
                        <Clock className="w-4 h-4 text-amber-300" />
                        {t(STAFF_WORK_HOURS)}
                      </span>
                      <PhoneLink member={chief} variant="light" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {deputies.map((m, i) => (
                <StaffCard key={m.photo} member={m} index={i + 2} t={t} />
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: MUTAXASSISLAR */}
        {activeTab === 'mutaxassislar' && (
          <div key="mutaxassislar" className="w3-animate-bottom grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MUTAXASSISLAR.map((m, i) => (
              <StaffCard key={m.photo} member={m} index={i + 1} t={t} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
