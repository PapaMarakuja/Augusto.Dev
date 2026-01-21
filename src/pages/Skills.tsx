import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { skillsData, type SkillCategory } from '../data/skills';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock, faProjectDiagram, faLayerGroup, faStar, faArrowRight, faCheck, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { fadeIn, fadeInUp, staggerFadeIn, scaleIn, cleanupAnimations } from '../utils/animations';
import { scrollToTop } from '../utils/utils';

export default function Skills() {
    useEffect(() => {
        fadeIn('.skills-badge', 0);
        fadeInUp('.skills-title', 0.2);
        fadeInUp('.skills-subtitle', 0.4);
        staggerFadeIn('.stat-card-skills', 0.1);
        scaleIn('.featured-card', 0.3);
        staggerFadeIn('.skill-section', 0.2);
        scaleIn('.cta-skills', 0);

        return () => {
            cleanupAnimations();
        };
    }, []);

    return (
        <div className="w-full">
            <main className="flex-1 flex flex-col items-center py-10 px-4 md:px-10">
                <div className="w-full max-w-[1280px] flex flex-col gap-10">
                    <div className="flex flex-col items-center text-center gap-4">
                        <div className="skills-badge inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                            Experiência Técnica
                        </div>
                        <h1 className="skills-title text-slate-900 text-3xl md:text-4xl font-extrabold leading-tight tracking-[-0.02em]">
                            Minhas Habilidades & Tecnologias
                        </h1>
                        <p className="skills-subtitle text-slate-500 text-lg font-normal leading-relaxed max-w-[600px]">
                            Especialista em criar ecossistemas digitais escaláveis. Com 6 anos de jornada, foco na entrega de software de alta performance utilizando as melhores práticas do mercado.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="stat-card-skills flex flex-col gap-2 rounded-xl p-6 bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-3">
                                <FontAwesomeIcon icon={faClock} className="text-primary" />
                                <p className="text-slate-500 text-sm font-medium uppercase tracking-wide">Experiência</p>
                            </div>
                            <p className="text-slate-900 text-3xl font-bold leading-tight">6+ Anos</p>
                            <p className="text-xs text-slate-400">Desenvolvimento Full-stack</p>
                        </div>
                        <div className="stat-card-skills flex flex-col gap-2 rounded-xl p-6 bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-3">
                                <FontAwesomeIcon icon={faProjectDiagram} className="text-primary" />
                                <p className="text-slate-500 text-sm font-medium uppercase tracking-wide">Projetos</p>
                            </div>
                            <p className="text-slate-900 text-3xl font-bold leading-tight">40+ Entregues</p>
                            <p className="text-xs text-slate-400">Sistemas Web & Enterprise</p>
                        </div>
                        <div className="stat-card-skills flex flex-col gap-2 rounded-xl p-6 bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-3">
                                <FontAwesomeIcon icon={faLayerGroup} className="text-primary" />
                                <p className="text-slate-500 text-sm font-medium uppercase tracking-wide">Core Stack</p>
                            </div>
                            <p className="text-slate-900 text-3xl font-bold leading-tight">Angular & .NET</p>
                            <p className="text-xs text-slate-400">Arquitetura Moderna</p>
                        </div>
                    </div>

                    <div className="featured-card flex flex-col md:flex-row items-stretch justify-between gap-6 rounded-2xl bg-white p-6 border border-slate-200 shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                        <div className="flex flex-1 flex-col justify-center gap-6">
                            <div className="flex flex-col gap-2">
                                <div className="flex items-center gap-2">
                                    <FontAwesomeIcon icon={faStar} className="text-yellow-500" />
                                    <p className="text-primary text-sm font-bold uppercase tracking-wider">Especialização Principal</p>
                                </div>
                                <h3 className="text-slate-900 text-2xl font-bold leading-tight">Full Stack Specialist</h3>
                                <p className="text-slate-500 text-base font-normal leading-relaxed">
                                    Domínio completo da integração entre frontend moderno com Angular e backend robusto com C# e .NET Core. Criação de APIs RESTful seguras, interfaces reativas e arquiteturas de microsserviços.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1 rounded bg-slate-100 text-slate-600 text-xs font-semibold">C# Expert</span>
                                <span className="px-3 py-1 rounded bg-slate-100 text-slate-600 text-xs font-semibold">Angular 16+</span>
                                <span className="px-3 py-1 rounded bg-slate-100 text-slate-600 text-xs font-semibold">SQL Server</span>
                            </div>
                            <button className="flex items-center justify-center gap-2 rounded-lg h-10 px-5 bg-primary text-white hover:bg-primary/90 transition-colors w-fit text-sm font-bold cursor-pointer">
                                <span>Entre em Contato</span>
                                <FontAwesomeIcon icon={faArrowRight} className="text-[14px]" />
                            </button>
                        </div>
                        <div className="w-full md:w-5/12 min-h-[240px] bg-center bg-no-repeat bg-[url('/src/assets/images/dotnetcore.png')] bg-cover rounded-xl bg-slate-200"></div>
                    </div>

                </div>
            </main>

            {skillsData.map((category, index) => {
                const isAlternate = index % 2 !== 0;
                const bgClass = isAlternate ? 'bg-slate-50' : 'bg-white';
                const textColor = 'text-slate-900';
                const subTextColor = 'text-slate-500';
                const iconBg = 'bg-blue-50 text-primary';
                const borderColor = 'border-slate-200';

                const sortedSkills = [...category.skills].sort((a, b) => (b.proficiency || 0) - (a.proficiency || 0));

                return (
                    <SkillCategorySection
                        key={category.title}
                        category={{ ...category, skills: sortedSkills }}
                        index={index}
                        bgClass={bgClass}
                        textColor={textColor}
                        subTextColor={subTextColor}
                        iconBg={iconBg}
                        borderColor={borderColor}
                    />
                );
            })}

            <div className="w-full bg-white py-12 md:py-20">
                <div className="mx-auto max-w-[1280px] px-4 md:px-10 flex flex-col items-center text-center gap-4">
                    <div className="cta-skills p-8 rounded-2xl bg-slate-100 flex flex-col items-center text-center gap-4 w-full">
                        <h2 className="text-2xl font-bold text-slate-900">Interessado em ver essas skills em ação?</h2>
                        <p className="text-slate-600 max-w-lg">
                            Estou disponível para novos desafios. Entre em contato via WhatsApp ou E-mail para discutirmos como minha expertise técnica pode impulsionar seu próximo projeto.
                        </p>
                        <Link
                            to="/contact"
                            onClick={scrollToTop}
                            className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-primary text-slate-50 text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                        >
                            <span className="truncate">Entre em Contato</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

function SkillCategorySection({ category, index, bgClass, textColor, subTextColor, iconBg, borderColor }: {
    category: SkillCategory,
    index: number,
    bgClass: string,
    textColor: string,
    subTextColor: string,
    iconBg: string,
    borderColor: string
}) {
    const [expanded, setExpanded] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const visibleSkills = category.skills.slice(0, 5);
    const hiddenSkills = category.skills.slice(5);
    const hasMore = hiddenSkills.length > 0;

    useEffect(() => {
        if (!hasMore || !containerRef.current) return;

        const container = containerRef.current;
        const items = container.querySelectorAll('.skill-item-hidden');

        if (expanded) {
            gsap.to(container, {
                height: 'auto',
                opacity: 1,
                duration: 0.6,
                ease: 'power3.out'
            });

            gsap.fromTo(items,
                { opacity: 0, y: 20 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.5,
                    stagger: 0.05,
                    delay: 0.1,
                    ease: 'back.out(1.2)',
                    overwrite: 'auto'
                }
            );
        } else {
            gsap.to(container, {
                height: 0,
                opacity: 0,
                duration: 0.5,
                ease: 'power3.inOut'
            });

            gsap.to(items, {
                opacity: 0,
                y: -10,
                duration: 0.3,
                stagger: 0.02,
                overwrite: 'auto'
            });
        }
    }, [expanded, hasMore]);


    const renderSkillCard = (skill: any, isHiddenItem: boolean = false) => {
        const colorMap: Record<string, { bg: string, text: string, bar: string, light: string }> = {
            red: { bg: 'bg-red-50', text: 'text-red-600', bar: 'bg-red-600', light: 'bg-red-100' },
            blue: { bg: 'bg-blue-50', text: 'text-blue-600', bar: 'bg-blue-600', light: 'bg-blue-100' },
            green: { bg: 'bg-green-50', text: 'text-green-600', bar: 'bg-green-600', light: 'bg-green-100' },
            purple: { bg: 'bg-purple-50', text: 'text-purple-600', bar: 'bg-purple-600', light: 'bg-purple-100' },
            orange: { bg: 'bg-orange-50', text: 'text-orange-600', bar: 'bg-orange-600', light: 'bg-orange-100' },
            cyan: { bg: 'bg-cyan-50', text: 'text-cyan-600', bar: 'bg-cyan-600', light: 'bg-cyan-100' },
            yellow: { bg: 'bg-yellow-50', text: 'text-yellow-600', bar: 'bg-yellow-600', light: 'bg-yellow-100' },
            pink: { bg: 'bg-pink-50', text: 'text-pink-600', bar: 'bg-pink-600', light: 'bg-pink-100' },
            slate: { bg: 'bg-slate-50', text: 'text-slate-600', bar: 'bg-slate-600', light: 'bg-slate-100' },
            teal: { bg: 'bg-teal-50', text: 'text-teal-600', bar: 'bg-teal-600', light: 'bg-teal-100' },
            indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', bar: 'bg-indigo-600', light: 'bg-indigo-100' },
        };

        const colors = colorMap[skill.color || 'blue'] || colorMap['blue'];
        const hiddenClass = isHiddenItem ? 'skill-item-hidden opacity-0' : '';

        if (skill.proficiency) {
            return (
                <div key={skill.name} className={`group flex flex-col gap-3 p-5 rounded-xl border ${borderColor} bg-white shadow-sm hover:border-primary/50 hover:shadow-md transition-shadow ${hiddenClass}`}>
                    <div className="flex items-center justify-between">
                        <div className={`w-8 h-8 flex items-center justify-center ${colors.bg} rounded-lg text-xs font-bold ${colors.text} uppercase`}>
                            {skill.name.substring(0, 2)}
                        </div>
                        {skill.years && (
                            <span className={`text-xs font-bold ${subTextColor} group-hover:text-primary transition-colors`}>{skill.years}</span>
                        )}
                    </div>
                    <div>
                        <h4 className={`font-bold ${textColor} truncate`} title={skill.name}>{skill.name}</h4>
                        <div className="w-full bg-slate-100 rounded-full h-1.5 mt-3 overflow-hidden">
                            <div className={`h-1.5 rounded-full ${colors.bar}`} style={{ width: `${skill.proficiency}%` }}></div>
                        </div>
                    </div>
                </div>
            );
        } else {
            return (
                <div key={skill.name} className={`group flex items-center gap-3 p-4 rounded-xl border ${borderColor} bg-white shadow-sm hover:border-primary/50 hover:shadow-md transition-shadow ${hiddenClass}`}>
                    <div className={`flex items-center justify-center h-10 w-10 min-w-[40px] rounded-full ${colors.bg} ${colors.text} transition-colors`}>
                        <FontAwesomeIcon icon={faCheck} className="text-xl" />
                    </div>
                    <span className={`text-sm font-bold ${textColor}`}>{skill.name}</span>
                </div>
            );
        }
    };

    return (
        <section className={`skill-section py-12 md:py-16 ${bgClass}`}>
            <div className="mx-auto max-w-[1280px] px-4 md:px-10 flex flex-col gap-8">
                <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: '#e2e8f0' }}>
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl ${iconBg}`}>
                            <FontAwesomeIcon icon={category.icon} className="text-3xl" />
                        </div>
                        <div>
                            <h3 className={`text-2xl font-bold ${textColor}`}>{category.title}</h3>
                            <p className={`text-sm ${subTextColor}`}>Total de {category.skills.length} competências</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
                    {visibleSkills.map((skill) => renderSkillCard(skill, false))}
                </div>

                {hasMore && (
                    <div ref={containerRef} className="overflow-hidden h-0 opacity-0">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 pt-5">
                            {hiddenSkills.map((skill) => renderSkillCard(skill, true))}
                        </div>
                    </div>
                )}

                {hasMore && (
                    <div className="flex justify-center mt-4">
                        <button
                            onClick={() => setExpanded(!expanded)}
                            className="flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm transition-all bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 cursor-pointer"
                        >
                            <span>{expanded ? 'Mostrar Menos' : `Ver todas as ${category.skills.length} skills`}</span>
                            <FontAwesomeIcon icon={faChevronDown} className={`text-[16px] transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
