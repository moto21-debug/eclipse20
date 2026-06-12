import React from "react";
import { motion } from "framer-motion";
import { Activity, Sparkles, Heart, Sun, UserCheck, Shield } from "lucide-react";

export const ThingsAmazing = () => {
  const cards = [
    {
      id: 1,
      icon: <Activity className="w-8 h-8 text-[#e24e93]" />,
      emoji: "🏃‍♀️",
      title: "Athlete",
      desc: "Whether it's the running track or the moments you show up for me, you always show what dedication looks like.",
      gradient: "from-themePink via-white to-themeRose",
    },
    {
      id: 2,
      icon: <UserCheck className="w-8 h-8 text-indigo-500" />,
      emoji: "🌸",
      title: "Independent Woman",
      desc: "You inspire people not by demanding attention, but by confidently being yourself.",
      gradient: "from-themeLavender via-white to-themeRose",
    },
    {
      id: 3,
      icon: <Sparkles className="w-8 h-8 text-[#e5b23c]" />,
      emoji: "🎨",
      title: "Talented Soul",
      desc: "Some people work hard. Some people are talented. You somehow manage to be both.",
      gradient: "from-themeCream via-white to-themeGold/20",
    },
    {
      id: 4,
      icon: <Sun className="w-8 h-8 text-orange-400 animate-spin-slow" />,
      emoji: "☀️",
      title: "Positive Energy",
      desc: "Your presence has a way of making people feel comfortable and radiant.",
      gradient: "from-themeCream via-white to-themePink",
    },
    {
      id: 5,
      icon: <Heart className="w-8 h-8 text-[#ea4c89]" />,
      emoji: "✨",
      title: "Beautiful Inside and Out",
      desc: "Your beauty is easy to notice. Your kindness is impossible to forget.",
      gradient: "from-themeRose via-white to-themeLavender",
    },
    {
      id: 6,
      icon: <Shield className="w-8 h-8 text-amber-500" />,
      emoji: "🦁",
      title: "Courageous Spirit",
      desc: "You step out of your comfort zone, chase ambitious goals, and face challenges with a brave and hopeful heart.",
      gradient: "from-themeGold/20 via-white to-themeRose",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="amazing"
      className="min-h-screen bg-gradient-to-b from-[#FFF4D6]/20 via-[#E8D5FF]/10 to-[#FFE5EC]/20 py-20 px-6 select-none relative"
    >
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto space-y-3">
          <h2 className="text-3xl md:text-4xl font-serif font-extrabold text-slate-800 tracking-tight">
            Things That Make You Amazing ✨
          </h2>
          <p className="text-sm md:text-base font-sans text-slate-500">
            A small tribute to the unique qualities that set you apart.
          </p>
          <div className="h-1 w-20 bg-themeGold mx-auto rounded-full mt-2" />
        </div>

        {/* Staggered Cards Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4"
        >
          {cards.map((card, index) => {
            return (
              <motion.div
                key={card.id}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  boxShadow: "0 25px 40px -15px rgba(244, 201, 93, 0.25)",
                }}
                className={`glass-card rounded-[28px] p-8 shadow-xl border border-white/50 bg-gradient-to-tr ${
                  card.gradient
                } flex flex-col justify-between space-y-6 relative overflow-hidden group`}
              >
                {/* Decorative background outline emoji */}
                <div className="absolute -bottom-8 -right-8 text-9xl opacity-[0.06] group-hover:scale-110 transition-transform duration-500 pointer-events-none">
                  {card.emoji}
                </div>

                <div className="space-y-4 relative z-10">
                  {/* Floating Icon Base */}
                  <div className="bg-white/80 w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm border border-slate-100 relative">
                    {card.icon}
                    <span className="absolute -top-1.5 -right-1.5 text-lg">{card.emoji}</span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold font-serif text-slate-800">
                    {card.title}
                  </h3>
                  
                  <p className="text-sm md:text-base font-sans text-slate-600 leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-2 flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-widest relative z-10">
                  <span>Inspiration</span>
                  <div className="w-1.5 h-1.5 bg-themeGold rounded-full" />
                  <span>0{card.id}</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ThingsAmazing;
