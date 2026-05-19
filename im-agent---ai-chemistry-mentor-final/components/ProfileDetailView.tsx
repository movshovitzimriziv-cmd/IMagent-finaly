import React from 'react';
import { motion } from 'motion/react';
import { Language } from '../types.ts';
import { UI_STRINGS } from '../constants.ts';

interface ProfileDetailViewProps {
  learningStyle: string;
  onBack: () => void;
  language: Language;
}

const ProfileDetailView: React.FC<ProfileDetailViewProps> = ({ learningStyle, onBack, language }) => {
  const strings = UI_STRINGS[language];
  
  const translateStyle = (style: string) => {
    if (!style) return style;
    const lower = style.toLowerCase();
    
    if (language === Language.HEBREW) {
      if (lower.includes('logical') && lower.includes('textual')) return 'לוגי וטקסטואלי';
      if (lower.includes('visual')) return 'ויזואלי';
      if (lower.includes('kinesthetic')) return 'קינסטטי (למידה דרך עשייה)';
      if (lower.includes('auditory')) return 'שמיעתי';
    } else {
      if (lower.includes('לוגי') && lower.includes('טקסטואלי')) return 'Logical and Textual';
      if (lower.includes('ויזואלי')) return 'Visual';
      if (lower.includes('קינסטטי')) return 'Kinesthetic (Learning by doing)';
      if (lower.includes('שמיעתי')) return 'Auditory';
    }
    return style;
  };

  const displayStyle = translateStyle(learningStyle);
  const isPending = displayStyle === strings.learning_style_wait || !displayStyle;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`h-full w-full flex flex-col p-8 overflow-y-auto no-scrollbar ${language === Language.HEBREW ? 'text-right' : 'text-left'}`}
      dir={language === Language.HEBREW ? 'rtl' : 'ltr'}
    >
      <button 
        onClick={onBack}
        className={`self-start mb-8 flex items-center gap-2 text-indigo-400 hover:text-white transition-colors group ${language === Language.HEBREW ? 'flex-row' : 'flex-row-reverse'}`}
      >
        <i className={`fas ${language === Language.HEBREW ? 'fa-arrow-right' : 'fa-arrow-left'} group-hover:translate-x-1 transition-transform`}></i>
        <span className="font-bold uppercase tracking-widest text-xs">
          {language === Language.HEBREW ? 'חזרה למסך הבית' : 'Back to Home'}
        </span>
      </button>

      <div className="max-w-4xl mx-auto w-full space-y-12 pb-20 text-center">
        <header className="space-y-4">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-24 h-24 bg-indigo-500/20 rounded-[2rem] flex items-center justify-center mx-auto border border-indigo-500/30 shadow-[0_0_50px_rgba(79,70,229,0.3)] mb-6"
          >
            <i className="fas fa-microchip text-5xl text-indigo-400 drop-shadow-[0_0_15px_rgba(129,140,248,0.8)]"></i>
          </motion.div>
          <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-400">
            {language === Language.HEBREW ? 'פרופיל מאסטר קוגניטיבי' : 'Cognitive Master Profile'}
          </h2>
          <h1 className="text-4xl md:text-7xl font-black text-white tracking-tighter leading-tight">
            {isPending ? (language === Language.HEBREW ? 'ממתין לניתוח...' : 'Awaiting analysis...') : displayStyle}
          </h1>
          <p className="text-xl text-white/50 font-medium max-w-2xl mx-auto leading-relaxed">
            {isPending 
              ? (language === Language.HEBREW 
                  ? 'הסוכן עדיין לומד את דפוסי החשיבה שלך. המשך לשוחח איתו כדי לבנות פרופיל קוגניטיבי מדויק.' 
                  : 'The agent is still learning your thinking patterns. Continue chatting to build a precise cognitive profile.') 
              : (language === Language.HEBREW 
                  ? 'זיהינו את חתימת הלמידה האופטימלית שלך. המערכת מתאימה כעת את כל התכנים, ההדמיות והאנלוגיות לסגנון הייחודי הזה.' 
                  : 'We have identified your optimal learning signature. The system is now adapting all content, simulations, and analogies to this unique style.')}
          </p>
        </header>

        {isPending && (
          <div className="flex justify-center p-12">
            <div className="flex flex-col items-center gap-6 text-white/30">
              <div className="flex gap-2">
                {[0, 1, 2].map((i) => (
                  <motion.div 
                    key={i}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                    className="w-3 h-3 bg-indigo-500 rounded-full"
                  />
                ))}
              </div>
              <p className="text-xs font-black uppercase tracking-[0.3em]">
                {language === Language.HEBREW ? 'מנתח דפוסי למידה...' : 'Analyzing learning patterns...'}
              </p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProfileDetailView;
