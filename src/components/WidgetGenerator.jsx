import React, { useState } from 'react';
import {
  Calendar,
  Sun,
  ShieldAlert,
  Award,
  Sparkles,
  Download,
  Smartphone,
  Copy,
  Check,
  LayoutGrid
} from 'lucide-react';
import { useCalendarStore } from '../store/useCalendarStore';
import { formatNum } from '../utils/numberUtils';

export const WidgetGenerator = () => {
  const { datasetMap, selectedDateStr, language, useDevanagariDigits } = useCalendarStore();
  const [widgetSize, setWidgetSize] = useState('large'); // 'medium' | 'large'
  const [copied, setCopied] = useState(false);

  // Get current record or fallback to 2026-07-23 (matching uploaded image!)
  const record = datasetMap[selectedDateStr] || datasetMap['2026-07-23'] || {
    date: '2026-07-23',
    weekday: language === 'mr' ? 'गुरुवार' : 'Thursday',
    tithi: 'नवमी (until 07:03)',
    paksha: 'शुक्ल पक्ष',
    nakshatra: 'विशाखा (until 01:42)',
    yoga: 'शुभ',
    karana: 'कौलव',
    masa: 'श्रावण',
    shaka_samvat: 'शके १९४८',
    sunrise: '06:07:06',
    sunset: '19:15:25',
    moonrise: '14:18:35',
    moonset: '00:44:06',
    abhijit_muhurat: '12:14 - 13:07',
    brahma_muhurat: '04:31 - 05:19',
    amrit_kalam: '12:22 - 13:52',
    rahukaal: '14:19 - 15:58',
    yamaganda: '06:07 - 07:45',
    gulika: '09:24 - 11:02'
  };

  const formattedDate = formatNum(record.date, useDevanagariDigits);

  const handleCopyWidgetCode = () => {
    const code = `<iframe src="${window.location.origin}?widget=true" width="100%" height="450" frameborder="0"></iframe>`;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* Title & Mobile Widget Header */}
      <div className="bg-gradient-to-r from-amber-600 to-amber-500 text-white p-5 rounded-3xl shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
            <Smartphone className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black font-devanagari">
              {language === 'mr' ? 'मोबाईल होम स्क्रीन विजेट' : 'Mobile Home Screen Widget'}
            </h2>
            <p className="text-xs md:text-sm font-medium opacity-90">
              {language === 'mr' ? 'आपल्या फोनच्या स्क्रीनवर रोजचे पंचांग विजेट जोडा' : 'Add daily Panchang widget directly to your phone home screen'}
            </p>
          </div>
        </div>

        {/* Widget Size Toggle */}
        <div className="flex items-center bg-black/20 p-1 rounded-2xl border border-white/20">
          <button
            onClick={() => setWidgetSize('medium')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              widgetSize === 'medium' ? 'bg-white text-amber-900 shadow-md' : 'text-white'
            }`}
          >
            Medium (4x2)
          </button>
          <button
            onClick={() => setWidgetSize('large')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              widgetSize === 'large' ? 'bg-white text-amber-900 shadow-md' : 'text-white'
            }`}
          >
            Full (4x4)
          </button>
        </div>
      </div>

      {/* 📱 LIVE MOBILE WIDGET PREVIEW CARD (Matching uploaded screenshot 100%!) */}
      <div className="flex justify-center my-6">
        <div className="w-full max-w-xl bg-white text-slate-800 rounded-3xl p-5 md:p-6 shadow-2xl border border-slate-200 space-y-5">
          
          {/* Header Row: Shaka Samvat & Date */}
          <div className="space-y-1">
            <div className="flex items-center space-x-1.5 text-xs font-extrabold text-amber-700">
              <Calendar className="w-4 h-4 text-amber-600" />
              <span>{record.shaka_samvat || 'शके १९४८'}</span>
              <span>•</span>
              <span>{record.masa || 'श्रावण'} {record.paksha || 'शुक्ल पक्ष'}</span>
            </div>

            <h3 className="text-2xl md:text-3xl font-black font-devanagari text-slate-900 tracking-tight">
              {formattedDate} ({record.weekday})
            </h3>
          </div>

          {/* Row 1: Tithi, Nakshatra, Yoga, Karana Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl shadow-xs">
              <div className="text-[11px] font-bold text-slate-500">तिथि (Tithi)</div>
              <div className="text-sm md:text-base font-black text-amber-800 mt-0.5 leading-tight">
                {record.tithi}
              </div>
            </div>

            <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl shadow-xs">
              <div className="text-[11px] font-bold text-slate-500">नक्षत्र (Nakshatra)</div>
              <div className="text-sm md:text-base font-black text-amber-800 mt-0.5 leading-tight">
                {record.nakshatra}
              </div>
            </div>

            <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl shadow-xs">
              <div className="text-[11px] font-bold text-slate-500">योग (Yoga)</div>
              <div className="text-sm md:text-base font-black text-slate-900 mt-0.5">
                {record.yoga}
              </div>
            </div>

            <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl shadow-xs">
              <div className="text-[11px] font-bold text-slate-500">करण (Karana)</div>
              <div className="text-sm md:text-base font-black text-slate-900 mt-0.5">
                {record.karana}
              </div>
            </div>
          </div>

          {/* Row 2: Sun & Moon Horizon Timings (सूर्य व चंद्र वेळ) */}
          <div className="space-y-2">
            <div className="flex items-center space-x-1.5 text-xs font-black text-slate-700">
              <Sun className="w-4 h-4 text-amber-500" />
              <span>सूर्य व चंद्र वेळ</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 border border-amber-200 rounded-2xl bg-amber-50/40">
                <div className="text-[11px] text-slate-500 font-medium">सूर्योदय (Sunrise)</div>
                <div className="text-base font-black text-amber-600">{record.sunrise}</div>
              </div>

              <div className="p-3 border border-amber-200 rounded-2xl bg-amber-50/40">
                <div className="text-[11px] text-slate-500 font-medium">सूर्यास्त (Sunset)</div>
                <div className="text-base font-black text-orange-600">{record.sunset}</div>
              </div>

              <div className="p-3 border border-amber-200 rounded-2xl bg-amber-50/40">
                <div className="text-[11px] text-slate-500 font-medium">चंद्रोदय (Moonrise)</div>
                <div className="text-base font-black text-blue-600">{record.moonrise || '14:18:35'}</div>
              </div>

              <div className="p-3 border border-amber-200 rounded-2xl bg-amber-50/40">
                <div className="text-[11px] text-slate-500 font-medium">चंद्रास्त (Moonset)</div>
                <div className="text-base font-black text-indigo-600">{record.moonset || '00:44:06'}</div>
              </div>
            </div>
          </div>

          {/* Row 3: Auspicious & Inauspicious Muhurat Cards (Only in Large 4x4 mode) */}
          {widgetSize === 'large' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* Green Card: Auspicious Times */}
              <div className="p-4 border border-emerald-300 bg-emerald-50/40 rounded-2xl space-y-2">
                <div className="flex items-center space-x-2 text-emerald-800 font-black text-xs md:text-sm">
                  <Award className="w-4 h-4 text-emerald-600" />
                  <span>शुभ मुहूर्त (Auspicious Times)</span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between font-medium">
                    <span className="text-slate-600">अभिजित मुहूर्त:</span>
                    <span className="font-extrabold text-emerald-900">{record.abhijit_muhurat}</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span className="text-slate-600">ब्रह्म मुहूर्त:</span>
                    <span className="font-extrabold text-emerald-900">{record.brahma_muhurat}</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span className="text-slate-600">अमृत काल:</span>
                    <span className="font-extrabold text-emerald-900">{record.amrit_kalam}</span>
                  </div>
                </div>
              </div>

              {/* Red Card: Inauspicious Times */}
              <div className="p-4 border border-rose-300 bg-rose-50/40 rounded-2xl space-y-2">
                <div className="flex items-center space-x-2 text-rose-800 font-black text-xs md:text-sm">
                  <ShieldAlert className="w-4 h-4 text-rose-600" />
                  <span>अशुभ वेळ (Inauspicious Times)</span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between font-medium">
                    <span className="text-slate-600">राहुकाळ (Rahukaal):</span>
                    <span className="font-extrabold text-rose-900">{record.rahukaal}</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span className="text-slate-600">यमगंड (Yamaganda):</span>
                    <span className="font-extrabold text-rose-900">{record.yamaganda}</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span className="text-slate-600">गुलिक (Gulika):</span>
                    <span className="font-extrabold text-rose-900">{record.gulika}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Widget Actions / Installation Steps */}
      <div className="bg-[var(--bg-card)] border border-[var(--border-color)] p-5 rounded-3xl shadow-sm space-y-4">
        <h4 className="text-base font-black text-[var(--text-primary)] flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-amber-500" />
          <span>{language === 'mr' ? 'फोनवर विजेट कसे जोडावे?' : 'How to Add Widget to Android / iOS Phone'}</span>
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs md:text-sm">
          <div className="p-3.5 bg-[var(--bg-secondary)] rounded-2xl border border-[var(--border-color)] space-y-1">
            <div className="font-black text-[var(--primary-color)]">१. PWA / App इन्स्टॉल करा</div>
            <div className="text-[var(--text-muted)]">ब्राऊझरच्या मेनूवरून "Add to Home Screen" किंवा APK इंस्टॉल करा.</div>
          </div>

          <div className="p-3.5 bg-[var(--bg-secondary)] rounded-2xl border border-[var(--border-color)] space-y-1">
            <div className="font-black text-[var(--primary-color)]">२. स्क्रीनवर प्रेस करून ठेवा</div>
            <div className="text-[var(--text-muted)]">फोनच्या होम स्क्रीनवर रिकाम्या जागेवर ३ सेकंद दाबून ठेवा व Widgets निवडा.</div>
          </div>

          <div className="p-3.5 bg-[var(--bg-secondary)] rounded-2xl border border-[var(--border-color)] space-y-1">
            <div className="font-black text-[var(--primary-color)]">३. KalDarpanam निवडा</div>
            <div className="text-[var(--text-muted)]">KalDarpanam विजेट निवडा व आपल्या आवडीच्या साईझमध्ये स्क्रीनवर जोडा.</div>
          </div>
        </div>

        {/* Copy Embed Code Button */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={handleCopyWidgetCode}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[var(--primary-color)] text-white text-xs font-bold hover:opacity-90 transition shadow-sm"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'कोड कॉपी झाला!' : 'विजेट कोड कॉपी करा (Copy Widget IFrame)'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
