import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCertificate, faTerminal, faLaptopCode, faBuilding, faCheck, faArrowRight, faRocket } from '@fortawesome/free-solid-svg-icons';
import { useEffect } from 'react';
import { fadeInUp, staggerFadeIn, scaleIn, cleanupAnimations } from '../utils/animations';
import { Link } from 'react-router-dom';
import { scrollToTop } from '../utils/utils';

export default function Experience() {
    useEffect(() => {
        fadeInUp('.exp-header', 0);
        staggerFadeIn('.exp-card', 0.2);
        scaleIn('.exp-cta', 0);

        return () => {
            cleanupAnimations();
        };
    }, []);


    const experiences = [
        {
            title: 'Software Engineer',
            company: 'Dim',
            period: 'Jul 2023 - Jan 2026',
            current: false,
            description: 'Atuação no desenvolvimento de ferramentas de gestão financeira completas, abrangendo emissão fiscal, relatórios e gestão de estoques.',
            achievements: [
                'Responsável pelo desenvolvimento de ferramentas de gestão financeira e emissão de notas fiscais (venda, serviço e consumidor).',
                'Gestão completa de produtos, representantes com comissões, títulos de cobrança e relatórios financeiros detalhados.',
                'Atuação na análise de requisitos e criação de documentação para novas funcionalidades.',
                'Foco na otimização e aprimoramento contínuo da experiência fiscal do usuário.'
            ],
            technologies: ['.NET', 'Angular', 'MSSQL'],
        },
        {
            title: 'Software Engineer',
            company: 'Seti Tecnologia',
            period: 'Jan 2023 - Jul 2023',
            current: false,
            description: 'Focado na arquitetura e implementação de soluções robustas para controle de rede, segurança e firewall.',
            achievements: [
                'Arquitetura e desenvolvimento de soluções de controle de rede e firewall.',
                'Implementação de serviço de QoS para garantia de qualidade e banda para estações empresariais.',
                'Gerenciamento complexo de regras de firewall e encaminhamento para segurança de tráfego.'
            ],
            technologies: ['C++', 'Vue.js', 'MySQL'],
        },
        {
            title: 'Software Developer',
            company: 'Clinicorp Solutions',
            period: 'Fev 2022 - Jan 2023',
            current: false,
            description: 'Desenvolvimento de ferramentas de alta performance e inovação em processos de desenvolvimento e testes.',
            achievements: [
                'Desenvolvimento de ferramentas high-performance e low-code para o setor de desenvolvimento.',
                'Inovação no uso de Docker na nuvem para geração de arquivos PDF internos.',
                'Criação de testes automatizados de lógica e componentes utilizando Jest.',
                'Auxílio na otimização de processos entre squads de desenvolvimento.'
            ],
            technologies: ['React', 'Node.js', 'GCP', 'Docker', 'Python'],
        },
        {
            title: 'Desenvolvedor',
            company: 'Seti Tecnologia',
            period: 'Jul 2019 - Fev 2022',
            current: false,
            description: 'Desenvolvimento Full Stack em projetos de escala, com foco em monitoramento, usabilidade e automação.',
            achievements: [
                'Planejamento e execução de projetos em escala com foco em usabilidade e boas práticas.',
                'Back-end para monitoramento real-time via SNMP de diversos dispositivos (servidores, bancos, no-breaks).',
                'Desenvolvimento de sistema de automação e gatilhos para envio de notificações e e-mails.',
                'Gestão de mídia para comunicação interna corporativa.'
            ],
            technologies: ['C++', 'Vue.js', 'jQuery', 'MySQL'],
        },
    ];

    return (
        <div className="w-full">
            <div className="w-full bg-white border-b border-slate-200">
                <div className="exp-header max-w-4xl mx-auto text-center py-16 px-4 sm:px-6">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-4">
                        Experiência Profissional
                    </h2>
                    <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        6+ anos construindo soluções robustas com Angular e C#. Foco em arquitetura escalável, performance e código limpo.
                    </p>
                </div>
            </div>

            <main className="relative flex flex-col items-center justify-start min-h-screen py-12 px-4 sm:px-6">
                <div className="w-full max-w-4xl">
                    {/* Open to Work Status Card - Only visible when not currently working */}
                    {!experiences.some(exp => exp.current) && (
                        <div className="exp-card grid grid-cols-[auto_1fr] gap-x-4 md:gap-x-8 relative group/item">
                            <div className="flex flex-col items-center">
                                <div className="relative z-10 flex size-12 items-center justify-center rounded-full bg-white border-4 border-green-50 shadow-sm ring-1 ring-green-200">
                                    <FontAwesomeIcon icon={faRocket} className="text-[18px] text-green-600" />
                                </div>
                                <div className="h-full w-px my-2 bg-slate-200"></div>
                            </div>

                            <div className="pb-12 pt-1">
                                <div className="flex flex-col gap-5 rounded-2xl bg-white p-6 md:p-8 shadow-sm ring-1 ring-green-900/5 transition-all hover:shadow-md hover:ring-green-500/30 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 rounded-full bg-green-500/10 blur-3xl pointer-events-none"></div>

                                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 z-10">
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-900">Disponível para Novos Desafios</h3>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-lg font-medium text-green-700">
                                                    Open to Work
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-start">
                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-green-700 ring-1 ring-inset ring-green-600/20">
                                                <span className="relative flex h-2 w-2">
                                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                                </span>
                                                Atualmente
                                            </span>
                                        </div>
                                    </div>

                                    <div className="text-slate-600 text-base leading-relaxed z-10">
                                        <p>
                                            Estou em busca de novas oportunidades como Software Engineer Sênior.
                                            Com sólida experiência em Full Stack e Analista, estou pronto para atuar
                                            na arquitetura de soluções escaláveis e agregar valor técnico ao seu time.
                                        </p>
                                    </div>

                                    <div className="pt-4 mt-2 border-t border-green-100 z-10">
                                        <a href="/contact" className="inline-flex items-center gap-2 text-sm font-bold text-green-700 hover:text-green-800 hover:gap-3 transition-all cursor-pointer">
                                            Vamos conversar <FontAwesomeIcon icon={faArrowRight} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    {experiences.map((exp, index) => (
                        <div key={index} className="exp-card grid grid-cols-[auto_1fr] gap-x-4 md:gap-x-8 relative group/item">
                            <div className="flex flex-col items-center">
                                <div className="relative z-10 flex size-12 items-center justify-center rounded-full bg-white border-4 border-slate-50 shadow-sm ring-1 ring-slate-200">
                                    <FontAwesomeIcon
                                        icon={exp.current ? faCertificate : index === 1 ? faTerminal : faLaptopCode}
                                        className={`text-[18px] ${exp.current ? 'text-primary' : 'text-slate-400'}`}
                                    />
                                </div>
                                <div className={`h-full w-px my-2 ${index === experiences.length - 1 ? 'bg-transparent' : 'bg-slate-200'}`}></div>
                            </div>

                            <div className="pb-12 pt-1">
                                <div className="flex flex-col gap-5 rounded-2xl bg-white p-6 md:p-8 shadow-sm ring-1 ring-slate-900/5 transition-shadow hover:shadow-md hover:ring-primary/20 relative overflow-hidden">
                                    {exp.current && (
                                        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 rounded-full bg-primary/5 blur-3xl pointer-events-none"></div>
                                    )}

                                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 z-10">
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-900">{exp.title}</h3>
                                            <div className="flex items-center gap-2 mt-1">
                                                <FontAwesomeIcon icon={faBuilding} className="text-slate-400 text-[14px]" />
                                                <span className={`text-lg font-medium ${exp.current ? 'text-primary' : 'text-slate-700'}`}>
                                                    {exp.company}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-start">
                                            {exp.current ? (
                                                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary ring-1 ring-inset ring-primary/20">
                                                    <span className="relative flex h-2 w-2">
                                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                                    </span>
                                                    {exp.period}
                                                </span>
                                            ) : (
                                                <span className="inline-flex self-start items-center rounded-md bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                                                    {exp.period}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="text-slate-600 text-base leading-relaxed space-y-3 z-10">
                                        <p>{exp.description}</p>
                                        <ul className="space-y-2 list-none">
                                            {exp.achievements.map((achievement, i) => (
                                                <li key={i} className="flex gap-2 items-start">
                                                    <FontAwesomeIcon icon={faCheck} className={`text-[14px] shrink-0 mt-1 ${exp.current ? 'text-primary' : 'text-primary/70'}`} />
                                                    <span dangerouslySetInnerHTML={{ __html: achievement.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 mt-2 z-10">
                                        {exp.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="inline-flex items-center rounded-md bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 ring-1 ring-inset ring-slate-600/10"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="exp-cta mt-10 flex flex-col items-center gap-4">
                    <p className="text-slate-500 text-sm">Gostou do que viu?</p>
                    <Link to={'/contact'} onClick={scrollToTop} className="cursor-pointer group flex items-center justify-center gap-3 bg-slate-900 hover:bg-slate-800 text-white font-bold px-8 py-4 rounded-xl transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                        <span>Vamos conversar</span>
                        <FontAwesomeIcon icon={faArrowRight} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>
            </main>
        </div>
    );
}
