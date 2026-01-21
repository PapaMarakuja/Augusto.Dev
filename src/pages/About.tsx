import { skillsData } from '../data/skills';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDownload, faArrowRight, faCertificate, faProjectDiagram, faUsers, faRocket, faSitemap, faComment, faGamepad, faTerminal, faCode } from '@fortawesome/free-solid-svg-icons';
import { useEffect } from 'react';
import { fadeIn, fadeInUp, fadeInLeft, fadeInRight, scaleIn, staggerFadeIn, cleanupAnimations } from '../utils/animations';
import { SOCIAL_LINKS } from '../utils/socials';
import { Link } from 'react-router-dom';
import perfil from '@/assets/images/perfil.jpg';
import arqueira from '@/assets/images/arqueira_bolada.png';

export default function About() {
    useEffect(() => {
        fadeIn('.about-badge', 0);
        fadeInLeft('.about-title', 0.2);
        fadeInLeft('.about-text', 0.4);
        staggerFadeIn('.about-button', 0.15);
        fadeInRight('.about-image', 0.3);

        staggerFadeIn('.stat-card', 0.1);

        fadeInUp('.skills-header', 0);
        staggerFadeIn('.skill-category', 0.15);

        fadeInUp('.values-header', 0);
        staggerFadeIn('.value-item', 0.15);

        scaleIn('.gamedev-section', 0);

        return () => {
            cleanupAnimations();
        };
    }, []);


    const scrollToTop = () => {
        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 10);
    }

    return (
        <div className="w-full">
            <section className="relative py-12 md:py-20 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 lg:px-10">
                    <div className="flex flex-col-reverse gap-12 lg:flex-row lg:items-center lg:gap-20">
                        <div className="flex flex-1 flex-col gap-6 lg:gap-8">
                            <div className="flex flex-col items-start gap-2">
                                <span className="about-badge inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                                    Sobre Mim
                                </span>
                                <h1 className="about-title text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                                    Olá, eu sou o <span className="text-primary">Augusto</span>.
                                </h1>
                            </div>
                            <div className="about-text prose prose-lg text-slate-600">
                                <p className="text-lg leading-relaxed">
                                    Com <strong className="text-slate-900">6 anos de trajetória</strong> no desenvolvimento de software, especializei-me na criação de aplicações web escaláveis e de alta performance.
                                </p>
                                <p className="mt-4 leading-relaxed">
                                    Minha expertise técnica combina a versatilidade do <strong className="text-slate-900">Angular</strong> no front-end com a solidez do <strong className="text-slate-900">C#</strong> no back-end. Transformo requisitos complexos em código limpo, eficiente e centrado na experiência do usuário.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-4 pt-2">
                                <button className="about-button group flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-8 text-base font-bold text-white shadow-md transition-colors hover:bg-blue-600 hover:shadow-lg active:translate-y-0.5 cursor-pointer">
                                    <FontAwesomeIcon icon={faDownload} className="text-[20px]" />
                                    <span>Baixar CV</span>
                                </button>
                                <Link className="about-button flex h-12 items-center justify-center gap-2 rounded-lg bg-white border border-slate-200 px-8 text-base font-bold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 hover:text-primary cursor-pointer" to={'/contact'} onClick={scrollToTop}>
                                    <span>Entre em contato</span>
                                    <FontAwesomeIcon icon={faArrowRight} className="text-[20px]" />
                                </Link>
                            </div>
                            <div className="mt-4 flex items-center gap-4 text-slate-400">
                                <a aria-label="LinkedIn" className="transition-colors hover:text-primary" href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                                    <span className="text-sm font-semibold tracking-wide">LINKEDIN</span>
                                </a>
                                <span className="h-1 w-1 rounded-full bg-slate-300"></span>
                                <a aria-label="GitHub" className="transition-colors hover:text-primary" href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer">
                                    <span className="text-sm font-semibold tracking-wide">GITHUB</span>
                                </a>
                            </div>
                        </div>
                        <div className="about-image relative flex flex-1 justify-center lg:justify-end">
                            <div className="relative w-full max-w-[480px] aspect-square lg:aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100 shadow-2xl">
                                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-overlay"></div>
                                <img
                                    src={perfil}
                                    alt="Portrait of Augusto"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-6 -left-6 -z-10 h-32 w-32 rounded-full bg-primary/10 blur-2xl"></div>
                            <div className="absolute -top-6 -right-6 -z-10 h-40 w-40 rounded-full bg-blue-400/10 blur-3xl"></div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-y border-slate-100 bg-white">
                <div className="mx-auto max-w-7xl px-4 py-12 lg:px-10">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:gap-12">
                        <div className="stat-card flex flex-col items-center gap-2 rounded-xl border border-slate-100 bg-white p-6 shadow-sm sm:items-start">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-primary">
                                <FontAwesomeIcon icon={faCertificate} className="text-xl" />
                            </div>
                            <p className="text-3xl font-bold tracking-tight text-slate-900">6+</p>
                            <p className="font-medium text-slate-500">Anos de Experiência</p>
                        </div>
                        <div className="stat-card flex flex-col items-center gap-2 rounded-xl border border-slate-100 bg-white p-6 shadow-sm sm:items-start">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-primary">
                                <FontAwesomeIcon icon={faProjectDiagram} className="text-xl" />
                            </div>
                            <p className="text-3xl font-bold tracking-tight text-slate-900">40+</p>
                            <p className="font-medium text-slate-500">Projetos Entregues</p>
                        </div>
                        <div className="stat-card flex flex-col items-center gap-2 rounded-xl border border-slate-100 bg-white p-6 shadow-sm sm:items-start">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-primary">
                                <FontAwesomeIcon icon={faUsers} className="text-xl" />
                            </div>
                            <p className="text-3xl font-bold tracking-tight text-slate-900">25+</p>
                            <p className="font-medium text-slate-500">Clientes Satisfeitos</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-12 md:py-20 bg-slate-50/50">
                <div className="mx-auto max-w-7xl px-4 lg:px-10">
                    <div className="skills-header mb-12 flex flex-col gap-2">
                        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Stack Tecnológico & Competências</h2>
                        <p className="text-lg text-slate-600">Um panorama completo das minhas capacidades técnicas e interpessoais.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                        {skillsData.map((category) => (
                            <div key={category.title} className="skill-category flex flex-col gap-6">
                                <div className="flex items-center gap-3 pb-2 border-b border-slate-200">
                                    <div className="p-2 rounded-lg bg-blue-100 text-primary">
                                        <FontAwesomeIcon icon={category.icon} className="text-2xl" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900">{category.title}</h3>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    {category.skills.map((skill) => (
                                        <div key={skill.name} className="group flex items-center gap-2 rounded-lg bg-white border border-slate-200 px-3 py-1.5 shadow-sm transition-colors hover:border-primary/50 hover:bg-blue-50/50 hover:shadow-md cursor-default">
                                            <span className="font-medium text-sm text-slate-700">{skill.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-12 md:py-20 bg-white">
                <div className="mx-auto max-w-7xl px-4 lg:px-10">
                    <div className="values-header mb-12 flex flex-col gap-2">
                        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Muito além do código</h2>
                        <p className="text-lg text-slate-600">Meus diferenciais na entrega de valor para o seu projeto.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="value-item flex flex-col gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-primary">
                                <FontAwesomeIcon icon={faRocket} className="text-2xl" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900">Foco no Negócio</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Não entrego apenas linhas de código, mas soluções que resolvem problemas reais.
                                Entendo o contexto do seu negócio para criar produtos que geram resultados.
                            </p>
                        </div>
                        <div className="value-item flex flex-col gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-primary">
                                <FontAwesomeIcon icon={faSitemap} className="text-2xl" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900">Arquitetura Robusta</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Aplicações pensadas para crescer. Utilizo Clean Architecture e SOLID para garantir
                                que o software seja escalável, testável e fácil de manter a longo prazo.
                            </p>
                        </div>
                        <div className="value-item flex flex-col gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-primary">
                                <FontAwesomeIcon icon={faComment} className="text-2xl" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900">Comunicação Clara</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Transparência total durante o desenvolvimento. Updates constantes e uma linguagem
                                acessível para alinhar expectativas e evitar surpresas no final do projeto.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-12 md:py-20">
                <div className="mx-auto max-w-7xl px-4 lg:px-10">
                    <div className="gamedev-section overflow-hidden rounded-3xl bg-[#0f172a] text-white shadow-2xl ring-1 ring-white/10">
                        <div className="grid grid-cols-1 lg:grid-cols-2">
                            <div className="flex flex-col justify-center gap-6 p-8 lg:p-14">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-full bg-indigo-500/20 p-2 text-indigo-400">
                                        <FontAwesomeIcon icon={faGamepad} className="text-2xl" />
                                    </div>
                                    <span className="text-sm font-bold uppercase tracking-wider text-indigo-400">
                                        Área de Estudo
                                    </span>
                                </div>
                                <div>
                                    <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                                        Game Development
                                    </h2>
                                    <p className="text-lg leading-relaxed text-slate-300">
                                        Além do desenvolvimento web, criar jogos é uma das minhas paixões.
                                        É um hobby que levo a sério, estudando lógica de jogo e mecânicas para
                                        transformar ideias incríveis em experiências jogáveis.
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    <div className="flex items-center gap-2 rounded-full bg-slate-800/80 px-4 py-2 text-sm font-medium text-indigo-300 ring-1 ring-indigo-500/30 transition-all hover:bg-slate-800 hover:ring-indigo-400">
                                        <FontAwesomeIcon icon={faTerminal} className="text-[18px]" />
                                        Kotlin
                                    </div>
                                    <div className="flex items-center gap-2 rounded-full bg-slate-800/80 px-4 py-2 text-sm font-medium text-emerald-300 ring-1 ring-emerald-500/30 transition-all hover:bg-slate-800 hover:ring-emerald-400">
                                        <FontAwesomeIcon icon={faProjectDiagram} className="text-[18px]" />
                                        Godot Engine
                                    </div>
                                </div>
                                <div className="pt-4">
                                    <a
                                        href={SOCIAL_LINKS.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-bold text-slate-900 transition-colors hover:bg-indigo-50 hover:shadow-lg hover:shadow-indigo-500/20 active:scale-95"
                                    >
                                        <FontAwesomeIcon icon={faCode} className="text-[22px]" />
                                        <span>Ver Projetos no GitHub</span>
                                        <FontAwesomeIcon icon={faArrowRight} className="text-[20px] transition-transform group-hover:translate-x-1" />
                                    </a>
                                </div>
                            </div>
                            <div className="relative min-h-[300px] lg:min-h-full">
                                <img
                                    src={arqueira}
                                    alt="Game Development Workspace"
                                    className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 hover:opacity-80"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/20 to-transparent lg:bg-gradient-to-l lg:from-[#0f172a] lg:via-[#0f172a]/40 lg:to-transparent"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
