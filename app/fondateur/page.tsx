'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import {
  ShieldCheck,
  Code2,
  Palette,
  Lightbulb,
  GraduationCap,
  Sparkles,
  ArrowRight,
  Users,
  ExternalLink,
} from 'lucide-react';

export default function EquipePage() {
  const team = [
    {
      name: 'Max Esterle',
      role: 'Fondateur • Développeur Web & Architecture IA',
      desc: "Conception technique complète de VIGIA, intégration de l’intelligence artificielle d’analyse juridique, sécurité et déploiement de la plateforme.",
      icon: Code2,
      color: 'from-blue-600 to-indigo-700',
      badge: 'FONDATEUR • TECH & IA',
      status: 'Fondateur VIGIA',
    },
    {
      name: 'Léna Ambre Canetti',
      role: 'Co-fondatrice • Directrice Design & Expérience Utilisateur',
      desc: "Création de l’identité visuelle, de l’interface moderne et ergonomique de VIGIA OS pour rendre le droit accessible et clair en un coup d’œil.",
      icon: Palette,
      color: 'from-fuchsia-600 to-purple-700',
      badge: 'CO-FONDATRICE • DESIGN',
      status: 'Co-fondatrice VIGIA',
    },
    {
      name: 'Vilsar Repaj',
      role: 'Co-fondateur • Stratégie, Vision & Idéation Produit',
      desc: "À l’origine des concepts clés et des nouveaux outils pratiques du quotidien pour débusquer les pièges des contrats, factures et abonnements.",
      icon: Lightbulb,
      color: 'from-amber-500 to-orange-600',
      badge: 'CO-FONDATEUR • VISION',
      status: 'Co-fondateur VIGIA',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 pb-28">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 pt-8 space-y-10">
        {/* HERO ÉQUIPE */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-950 text-white p-8 sm:p-12 shadow-2xl border border-slate-800">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-black uppercase tracking-wider">
              <Users className="w-4 h-4" /> L&apos;Équipe Créatrice • VIGIA
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Trois visionnaires, une mission :{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                protéger chacun face aux contrats pièges.
              </span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              VIGIA est né d&apos;une ambition commune entre{' '}
              <strong className="text-white">Max Esterle</strong> (Fondateur),{' '}
              <strong className="text-white">Léna Ambre Canetti</strong> (Co-fondatrice) et{' '}
              <strong className="text-white">Vilsar Repaj</strong> (Co-fondateur) : transformer un projet de Baccalauréat en une véritable arme juridique et financière accessible à tous.
            </p>
          </div>
        </div>

        {/* LES 3 CRÉATEURS */}
        <div className="grid md:grid-cols-3 gap-6">
          {team.map((member) => {
            const Icon = member.icon;
            return (
              <div
                key={member.name}
                className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${member.color} text-white flex items-center justify-center shadow-lg shrink-0`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[10px] font-black uppercase">
                      {member.badge}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl font-black text-slate-900">{member.name}</h2>
                    <p className="text-xs font-bold text-blue-600 mt-0.5">{member.role}</p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {member.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-[11px] font-extrabold text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" /> {member.status}
                </div>
              </div>
            );
          })}
        </div>

        {/* NOTRE HISTOIRE & RÉSEAUX SOCIAUX */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-black uppercase">
              <GraduationCap className="w-4 h-4" /> La Genèse du Projet
            </div>
            <h3 className="text-2xl font-black tracking-tight">
              D&apos;un projet de Bac à une plateforme SaaS complète
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Tout a commencé en cours, autour d&apos;un projet de Baccalauréat. Le constat était simple : chaque jour, des étudiants, des locataires et des particuliers signent des baux, des devis ou des abonnements remplis de clauses abusives sans jamais avoir les moyens de payer un avocat.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              En réunissant nos trois forces — la technique et l&apos;IA de <strong>Max</strong> (Fondateur), le design de <strong>Léna</strong> (Co-fondatrice) et les idées percutantes de <strong>Vilsar</strong> (Co-fondateur) — nous avons bâti <strong>VIGIA</strong> pour offrir à chacun un bouclier instantané, simple et redoutablement efficace.
            </p>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-8 shadow-xl flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-black uppercase inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Rejoignez la communauté
              </span>
              <h3 className="text-2xl font-black">Suivez l&apos;aventure @VIGIA_mlv</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Astuces anti-arnaques, coulisses du développement et décryptages de contrats pièges en vidéo sur nos réseaux officiels.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href="https://www.instagram.com/VIGIA_mlv"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-black text-xs flex items-center justify-between transition shadow-lg"
              >
                <span>Instagram • @VIGIA_mlv</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href="https://www.tiktok.com/@VIGIA_mlv"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-black text-xs flex items-center justify-between transition"
              >
                <span>TikTok • @VIGIA_mlv</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <Link
                href="/scan"
                className="w-full py-3.5 px-5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs flex items-center justify-center gap-2 transition mt-2"
              >
                <span>Tester le Scanner IA</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
