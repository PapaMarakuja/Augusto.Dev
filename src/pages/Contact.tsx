import { useState, useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faMapMarkerAlt, faChevronDown, faPaperPlane, faMap, faCheck } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp, faLinkedin, faGithub, faDiscord, faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';
import { fadeInLeft, fadeInRight, scaleIn, cleanupAnimations } from '../utils/animations';
import { SOCIAL_LINKS, CONTACT_INFO } from '../utils/socials';

export default function Contact() {
    useEffect(() => {
        fadeInLeft('.contact-content', 0);
        fadeInRight('.contact-map', 0.2);
        scaleIn('.contact-social', 0.4);

        return () => {
            cleanupAnimations();
        };
    }, []);

    const [formData, setFormData] = useState({
        email: '',
        reason: '',
        message: '',
    });

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const contactOptions = [
        { value: 'project', label: 'Novo Projeto' },
        { value: 'consulting', label: 'Consultoria' },
        { value: 'freelance', label: 'Freelance' },
        { value: 'job', label: 'Oportunidade' },
        { value: 'other', label: 'Outro' }
    ];

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const reasonLabel = contactOptions.find(opt => opt.value === formData.reason)?.label || 'Contato Geral';
        const subject = `Contato via Portfólio: ${reasonLabel}`;

        const body = `Email de contato: ${formData.email}\n\nMotivo: ${reasonLabel}\n\nMensagem:\n${formData.message}`;

        window.location.href = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        setFormData({ email: '', reason: '', message: '' });
    };

    const openWhatsApp = () => {
        let text = 'Olá Augusto! Vim pelo seu portfólio.';

        if (formData.reason || formData.message || formData.email) {
            const reasonLabel = contactOptions.find(opt => opt.value === formData.reason)?.label || 'Contato Geral';
            text = `Olá! Gostaria de falar sobre: *${reasonLabel}*`;

            if (formData.email) {
                text += `\n\nMeu email: ${formData.email}`;
            }

            if (formData.message) {
                text += `\n\nMensagem: ${formData.message}`;
            }
        }

        window.open(`${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
    };

    return (
        <div className="flex min-h-screen flex-col w-full">
            <main className="flex-grow">
                <section className="relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <div className="mx-auto max-w-7xl">
                        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                            <div className="contact-content flex flex-col justify-center">
                                <div className="mb-10 max-w-lg">
                                    <h2 className="text-primary text-base font-semibold uppercase tracking-wide">Contato</h2>
                                    <p className="mt-2 text-4xl font-black leading-tight tracking-[-0.033em] text-slate-900 sm:text-5xl">
                                        Vamos construir algo incrível
                                    </p>
                                    <p className="mt-4 text-lg leading-relaxed text-slate-600">
                                        Não perca tempo. Transforme sua visão em software de alto impacto. Estou pronto para elevar seu projeto ao próximo nível com soluções robustas e escaláveis.
                                    </p>
                                    <div className="mt-6 flex items-center gap-4 text-slate-600">
                                        <div className="flex items-center gap-2">
                                            <FontAwesomeIcon icon={faEnvelope} className="text-primary text-[18px]" />
                                            <a className="hover:text-primary transition-colors font-medium" href={`mailto:${CONTACT_INFO.email}`}>
                                                {CONTACT_INFO.email}
                                            </a>
                                        </div>
                                        <div className="h-4 w-px bg-slate-300"></div>
                                        <div className="flex items-center gap-2">
                                            <FontAwesomeIcon icon={faMapMarkerAlt} className="text-primary text-[18px]" />
                                            <span>{CONTACT_INFO.location}</span>
                                        </div>
                                    </div>

                                    <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-6">
                                        <div className="space-y-2">
                                            <label className="block text-base font-medium text-slate-900" htmlFor="email">
                                                Endereço de e-mail
                                            </label>
                                            <div className="relative">
                                                <input
                                                    className="block w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3.5 text-base text-slate-900 placeholder:text-slate-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                                    id="email"
                                                    name="email"
                                                    placeholder="seuemail@exemplo.com"
                                                    type="email"
                                                    required
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-base font-medium text-slate-900" htmlFor="reason">
                                                Motivo do contato
                                            </label>
                                            <div className="relative" ref={dropdownRef}>
                                                <button
                                                    type="button"
                                                    className={`relative block w-full text-left rounded-lg border bg-slate-50 px-4 py-3.5 text-base outline-none transition-all ${isDropdownOpen
                                                        ? 'border-primary ring-1 ring-primary'
                                                        : 'border-slate-300 hover:border-slate-400'
                                                        }`}
                                                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                                >
                                                    <span className={`${formData.reason ? 'text-slate-900' : 'text-slate-500'}`}>
                                                        {contactOptions.find(opt => opt.value === formData.reason)?.label || 'Selecione um motivo'}
                                                    </span>
                                                    <div className="absolute inset-y-0 right-0 flex items-center px-4 text-slate-500 pointer-events-none">
                                                        <FontAwesomeIcon
                                                            icon={faChevronDown}
                                                            className={`text-sm transition-transform duration-200 ${isDropdownOpen ? 'rotate-180 text-primary' : ''}`}
                                                        />
                                                    </div>
                                                </button>

                                                {isDropdownOpen && (
                                                    <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-xl border border-slate-100 bg-white shadow-xl ring-1 ring-slate-900/5 animate-in fade-in slide-in-from-top-2 duration-200">
                                                        <ul className="max-h-60 overflow-auto py-1.5">
                                                            {contactOptions.map((option) => (
                                                                <li
                                                                    key={option.value}
                                                                    onClick={() => {
                                                                        setFormData({ ...formData, reason: option.value });
                                                                        setIsDropdownOpen(false);
                                                                    }}
                                                                    className={`
                                                                        group flex cursor-pointer items-center justify-between px-4 py-3 text-sm transition-colors
                                                                        ${formData.reason === option.value
                                                                            ? 'bg-primary/5 text-primary font-semibold'
                                                                            : 'text-slate-600 hover:bg-slate-50 hover:text-primary'}
                                                                    `}
                                                                >
                                                                    <span className="group-hover:translate-x-1 transition-transform duration-200">
                                                                        {option.label}
                                                                    </span>
                                                                    {formData.reason === option.value && (
                                                                        <FontAwesomeIcon icon={faCheck} className="text-primary text-xs" />
                                                                    )}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-base font-medium text-slate-900" htmlFor="message">
                                                Sua mensagem
                                            </label>
                                            <textarea
                                                className="block w-full min-h-[144px] resize-y rounded-lg border border-slate-300 bg-slate-50 px-4 py-3.5 text-base text-slate-900 placeholder:text-slate-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                                id="message"
                                                name="message"
                                                placeholder="Descreva seu projeto ou ideia..."
                                                rows={4}
                                                required
                                                value={formData.message}
                                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            ></textarea>
                                        </div>

                                        <div className="flex flex-col sm:flex-row gap-4 pt-2">
                                            <button
                                                className="cursor-pointer inline-flex h-12 py-4 flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-6 font-bold tracking-[0.015em] text-white transition-colors hover:bg-blue-600 dark:hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 hover:shadow-lg active:scale-95"
                                                type="submit"
                                            >
                                                <span>Enviar Mensagem</span>
                                                <FontAwesomeIcon icon={faPaperPlane} className="text-[16px]" />
                                            </button>

                                            <button
                                                type="button"
                                                onClick={openWhatsApp}
                                                className="cursor-pointer inline-flex h-12 py-4 flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-6 font-bold tracking-[0.015em] text-slate-700 transition-colors hover:bg-green-50 hover:text-green-600 hover:border-green-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 hover:shadow-md active:scale-95"
                                            >
                                                <span>WhatsApp</span>
                                                <FontAwesomeIcon icon={faWhatsapp} className="text-xl" />
                                            </button>
                                        </div>
                                    </form>

                                    <div className="contact-social mt-10 w-full max-w-lg rounded-2xl bg-[#0f172a] p-6 text-white shadow-xl">
                                        <h3 className="mb-4 text-lg font-bold">Outros canais de contato</h3>
                                        <div className="flex flex-wrap gap-4">
                                            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg bg-slate-800/50 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-primary/20 hover:text-white transition-colors">
                                                <FontAwesomeIcon icon={faLinkedin} />
                                                <span>LinkedIn</span>
                                            </a>
                                            <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg bg-slate-800/50 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-primary/20 hover:text-white transition-colors">
                                                <FontAwesomeIcon icon={faGithub} />
                                                <span>GitHub</span>
                                            </a>
                                            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg bg-slate-800/50 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-primary/20 hover:text-white transition-all">
                                                <FontAwesomeIcon icon={faInstagram} />
                                                <span>Instagram</span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="contact-map relative h-[400px] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-sm ring-1 ring-slate-900/5 lg:h-auto min-h-[500px]">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113946.60228383388!2d-49.19504505664062!3d-26.467305999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94de9315d165688b%3A0x6b16e872c05763b3!2sJaragu%C3%A1%20do%20Sul%2C%20SC!5e0!3m2!1sen!2sbr!4v1705350000000!5m2!1sen!2sbr"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="absolute inset-0 grayscale hover:grayscale-0 transition-[filter] duration-500"
                                ></iframe>

                                <div className="absolute bottom-6 left-6 right-6">
                                    <div className="flex items-center gap-4 rounded-xl bg-white/90 p-4 shadow-lg backdrop-blur-sm border border-slate-100">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-primary">
                                            <FontAwesomeIcon icon={faMap} className="text-xl" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900">Localizado em Jaraguá do Sul</p>
                                            <p className="text-sm text-slate-600">Disponível para trabalho remoto</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}

