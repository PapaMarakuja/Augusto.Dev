import { Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faCommentDots, faSitemap, faRocket, faBrain, faCode, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faAngular, faReact, faDocker } from '@fortawesome/free-brands-svg-icons';
import TypeScriptIcon from '../assets/icons/typescript.svg?react';
import DotNetIcon from '../assets/icons/dotnet.svg?react';
import PostgreSqlIcon from '../assets/icons/postgresql.svg?react';
import CSharpIcon from '../assets/icons/csharp.svg?react';
import { fadeIn, fadeInUp, fadeInLeft, fadeInRight, scaleIn, staggerFadeIn, float, cleanupAnimations } from '../utils/animations';
import { scrollToSection, scrollToTop } from '../utils/utils';
import godotImage from '@/assets/images/gameplay.png';

export default function Home() {
    const navigate = useNavigate();

    useEffect(() => {
        fadeIn('.hero-badge', 0);
        fadeInUp('.hero-title', 0.2);
        fadeInUp('.hero-subtitle', 0.4);
        staggerFadeIn('.hero-button', 0.15);
        fadeIn('.tech-stack-section', 0.6);
        staggerFadeIn('.tech-icon', 0.1);

        fadeInUp('.value-title', 0);
        fadeInUp('.value-subtitle', 0.2);
        staggerFadeIn('.value-card', 0.15);

        fadeInLeft('.work-header', 0);
        fadeInRight('.work-view-all', 0.2);
        staggerFadeIn('.work-card', 0.2);

        scaleIn('.cta-section', 0);

        float('.hero-blob-1', 15, 4);
        float('.hero-blob-2', -15, 5);

        return () => {
            cleanupAnimations();
        };
    }, []);

    return (
        <div className="w-full flex flex-col">
            <section className="min-h-screen flex flex-col justify-center relative overflow-hidden bg-slate-50 border-b border-slate-200">
                <div className="hero-blob-1 absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100 rounded-full blur-[120px] opacity-40 -translate-y-1/3 translate-x-1/3 pointer-events-none"></div>
                <div className="hero-blob-2 absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-100 rounded-full blur-[120px] opacity-40 translate-y-1/3 -translate-x-1/3 pointer-events-none"></div>

                <div className="container mx-auto px-4 z-10 flex flex-col items-center text-center gap-8 py-20">
                    <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-600 font-semibold text-sm shadow-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        Disponível para novos projetos
                    </div>

                    <h1 className="hero-title text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-slate-900 tracking-tight leading-[1.05] max-w-5xl">
                        Desenvolvedor Full Stack & <span className="text-primary">Arquiteto de Soluções</span>
                    </h1>

                    <p className="hero-subtitle text-lg md:text-2xl text-slate-600 max-w-3xl leading-relaxed">
                        Combinando a robustez do .NET com a agilidade do Frontend Moderno para criar aplicações web que definem o padrão da indústria.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 mt-6">
                        <button
                            onClick={() => scrollToSection('engenharia-de-valor')}
                            className="hero-button px-8 py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors duration-300 shadow-lg hover:shadow-primary/30 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                        >
                            Explorar Portfolio
                            <FontAwesomeIcon icon={faArrowRight} />
                        </button>
                        <Link
                            to="/contact"
                            onClick={() => scrollToTop()}
                            className="hero-button px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-xl font-bold text-lg hover:bg-slate-50 transition-colors duration-300 shadow-sm active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                        >
                            Vamos Conversar
                            <FontAwesomeIcon icon={faCommentDots} className="text-slate-400" />
                        </Link>
                    </div>

                    <div className="tech-stack-section mt-16 sm:mt-24 pt-8 border-t border-slate-200/60 w-full max-w-4xl">
                        <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-6">Stack Principal</p>
                        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
                            <CSharpIcon className="tech-icon text-4xl text-[#239120] hover:scale-110 transition-transform duration-300 h-[36px] w-[46px]" title="C#" />
                            <DotNetIcon className="tech-icon text-4xl text-[#512BD4] hover:scale-110 transition-transform duration-300 h-[36px] w-[46px]" title=".NET" />
                            <FontAwesomeIcon key={0} icon={faAngular} className="tech-icon text-4xl text-[#DD0031]" title="Angular" />
                            <TypeScriptIcon className="tech-icon text-4xl text-[#3178C6] hover:scale-110 transition-transform duration-300 h-[36px] w-[46px]" title="TypeScript" />
                            <FontAwesomeIcon key={1} icon={faReact} className="tech-icon text-4xl text-[#61DAFB]" title="React" />
                            <PostgreSqlIcon className="tech-icon text-4xl text-[#336791] hover:scale-110 transition-transform duration-300 h-[36px] w-[46px]" title="PostgreSQL" />
                            <FontAwesomeIcon key={2} icon={faDocker} className="tech-icon text-4xl text-[#2496ED]" title="Docker" />
                        </div>
                    </div>
                </div>
            </section>

            <section id='engenharia-de-valor' className="py-20 md:py-32 bg-white">
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="value-title text-3xl md:text-5xl font-black text-slate-900 mb-6">Não apenas código. <br /> Engenharia de valor.</h2>
                        <p className="value-subtitle text-lg text-slate-600">
                            Meu foco não é apenas escrever linhas de código, mas entregar soluções que resolvem problemas reais de negócio com arquitetura sustentável.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="value-card bg-slate-50 rounded-3xl p-8 border border-slate-100">
                            <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
                                <FontAwesomeIcon icon={faSitemap} className="text-3xl" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Arquitetura Robusta</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Projetos estruturados com Clean Architecture e princípios SOLID, garantindo manutenibilidade e escalabilidade a longo prazo.
                            </p>
                        </div>

                        <div className="value-card bg-slate-50 rounded-3xl p-8 border border-slate-100">
                            <div className="w-16 h-16 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-6">
                                <FontAwesomeIcon icon={faRocket} className="text-3xl" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Alta Performance</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Otimização em cada camada. Desde queries de banco de dados eficientes até renderização frontend otimizada para Core Web Vitals.
                            </p>
                        </div>

                        <div className="value-card bg-slate-50 rounded-3xl p-8 border border-slate-100">
                            <div className="w-16 h-16 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center mb-6">
                                <FontAwesomeIcon icon={faBrain} className="text-3xl" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Resolução de Problemas</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Uma abordagem analítica para desafios complexos. Transformando requisitos vagos em especificações técnicas precisas e funcionais.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-20 md:py-32 bg-[#0f172a] text-white">
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                        <div className="work-header max-w-2xl">
                            <h2 className="text-3xl md:text-5xl font-black mb-6">Trabalhos Selecionados</h2>
                            <p className="text-slate-400 text-lg">
                                Uma coleção de projetos que demonstram minhas capacidades em diferentes domínios e tecnologias.
                            </p>
                        </div>
                        <button
                            onClick={() => navigate('/projects')}
                            className="work-view-all px-6 py-3 rounded-lg border border-slate-700 text-white hover:bg-slate-800 transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
                        >
                            Ver todos os projetos
                            <FontAwesomeIcon icon={faArrowRight} className="text-sm" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="work-card group relative aspect-video bg-slate-800 rounded-2xl overflow-hidden cursor-pointer hover:ring-4 ring-primary/50 transition-all border border-slate-700" style={{ backgroundImage: `url(${godotImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90"></div>

                            <div className="absolute bottom-0 left-0 p-8 w-full z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <div className="flex gap-2 mb-3">
                                    <span className="px-2 py-1 bg-primary/20 text-primary text-xs font-bold rounded uppercase">GD Script</span>
                                    <span className="px-2 py-1 bg-white/10 text-white text-xs font-bold rounded uppercase">Godot Engine</span>
                                    <span className="px-2 py-1 bg-white/10 text-white text-xs font-bold rounded uppercase">Kotlin</span>
                                </div>
                                <h3 className="text-2xl font-bold mb-2">RPG em Godot</h3>
                                <p className="text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    RPG de aventura 3D.
                                </p>
                            </div>
                        </div>

                        <div className="work-card group relative aspect-video bg-slate-800 rounded-2xl overflow-hidden cursor-pointer hover:ring-4 ring-primary/50 transition-all border border-slate-700">
                            <div className="absolute inset-0 bg-slate-900 flex items-center justify-center">
                                <FontAwesomeIcon icon={faCode} className="text-6xl text-slate-700" />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90"></div>

                            <div className="absolute bottom-0 left-0 p-8 w-full z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <div className="flex gap-2 mb-3">
                                    <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs font-bold rounded uppercase">React</span>
                                    <span className="px-2 py-1 bg-white/10 text-white text-xs font-bold rounded uppercase">Vite</span>
                                </div>
                                <h3 className="text-2xl font-bold mb-2">Portifolio</h3>
                                <p className="text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    Portifolio.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-20 md:py-32 bg-white">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="cta-section bg-primary rounded-[2.5rem] p-12 md:p-24 text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 right-0 w-64 h-64 bg-black/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

                        <div className="relative z-10 flex flex-col items-center gap-8">
                            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
                                Pronto para iniciar seu próximo projeto?
                            </h2>
                            <p className="text-blue-100 text-xl max-w-2xl mx-auto">
                                Estou disponível para novos desafios. Vamos discutir como posso ajudar sua empresa a atingir seus objetivos tecnológicos.
                            </p>
                            <button
                                onClick={() => { navigate('/contact'); scrollToTop(); }}
                                className="px-10 py-5 bg-white text-primary rounded-xl font-bold text-xl hover:bg-slate-50 transition-all shadow-xl hover:shadow-2xl active:scale-95 flex items-center gap-3 cursor-pointer"
                            >
                                Entrar em Contato Agora
                                <FontAwesomeIcon icon={faEnvelope} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

