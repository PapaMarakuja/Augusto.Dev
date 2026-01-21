import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { SOCIAL_LINKS, CONTACT_INFO } from '../../utils/socials';

export default function Footer() {
    return (
        <footer className="mt-auto border-t border-slate-200 py-12">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center gap-8 text-center">
                    <div className="flex items-center gap-6">
                        <a
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-primary hover:text-white transition-all"
                            href={SOCIAL_LINKS.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                        >
                            <FontAwesomeIcon icon={faLinkedin} className="text-xl" />
                        </a>
                        <a
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-primary hover:text-white transition-all"
                            href={SOCIAL_LINKS.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                        >
                            <FontAwesomeIcon icon={faGithub} className="text-xl" />
                        </a>
                        <a
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-primary hover:text-white transition-all"
                            href={`mailto:${CONTACT_INFO.email}`}
                            aria-label="Email"
                        >
                            <FontAwesomeIcon icon={faEnvelope} className="text-xl" />
                        </a>
                    </div>
                    <div className="flex flex-col gap-1">
                        <p className="text-sm text-slate-500">© {new Date().getFullYear()} Augusto. Todos os direitos reservados.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
