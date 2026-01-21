import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const defaultConfig = {
    duration: 0.8,
    ease: 'power3.out',
};

export const fadeIn = (element: string | Element, delay: number = 0) => {
    gsap.fromTo(
        element,
        {
            opacity: 0,
            y: 30,
        },
        {
            opacity: 1,
            y: 0,
            duration: defaultConfig.duration,
            delay,
            ease: defaultConfig.ease,
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none none',
            },
        }
    );
};

export const fadeInUp = (element: string | Element, delay: number = 0) => {
    gsap.fromTo(
        element,
        {
            opacity: 0,
            y: 60,
        },
        {
            opacity: 1,
            y: 0,
            duration: defaultConfig.duration,
            delay,
            ease: defaultConfig.ease,
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none none',
            },
        }
    );
};

export const fadeInLeft = (element: string | Element, delay: number = 0) => {
    gsap.fromTo(
        element,
        {
            opacity: 0,
            x: -60,
        },
        {
            opacity: 1,
            x: 0,
            duration: defaultConfig.duration,
            delay,
            ease: defaultConfig.ease,
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none none',
            },
        }
    );
};

export const fadeInRight = (element: string | Element, delay: number = 0) => {
    gsap.fromTo(
        element,
        {
            opacity: 0,
            x: 60,
        },
        {
            opacity: 1,
            x: 0,
            duration: defaultConfig.duration,
            delay,
            ease: defaultConfig.ease,
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none none',
            },
        }
    );
};

export const scaleIn = (element: string | Element, delay: number = 0) => {
    gsap.fromTo(
        element,
        {
            opacity: 0,
            scale: 0.8,
        },
        {
            opacity: 1,
            scale: 1,
            duration: defaultConfig.duration,
            delay,
            ease: 'back.out(1.4)',
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none none',
            },
        }
    );
};

export const staggerFadeIn = (elements: string | Element[], staggerDelay: number = 0.1) => {
    gsap.fromTo(
        elements,
        {
            opacity: 0,
            y: 40,
        },
        {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: staggerDelay,
            ease: defaultConfig.ease,
            scrollTrigger: {
                trigger: elements,
                start: 'top 85%',
                toggleActions: 'play none none none',
            },
        }
    );
};

export const parallax = (element: string | Element, speed: number = 0.5) => {
    gsap.to(element, {
        y: () => -ScrollTrigger.maxScroll(window) * speed,
        ease: 'none',
        scrollTrigger: {
            trigger: element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
        },
    });
};

export const rotateIn = (element: string | Element, delay: number = 0) => {
    gsap.fromTo(
        element,
        {
            opacity: 0,
            rotation: -10,
            scale: 0.9,
        },
        {
            opacity: 1,
            rotation: 0,
            scale: 1,
            duration: 0.8,
            delay,
            ease: 'back.out(1.2)',
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none none',
            },
        }
    );
};

export const slideInBottom = (element: string | Element, delay: number = 0) => {
    gsap.fromTo(
        element,
        {
            opacity: 0,
            y: 100,
        },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            delay,
            ease: 'power4.out',
            scrollTrigger: {
                trigger: element,
                start: 'top 90%',
                toggleActions: 'play none none none',
            },
        }
    );
};

export const reveal = (element: string | Element, delay: number = 0) => {
    gsap.fromTo(
        element,
        {
            clipPath: 'inset(0 100% 0 0)',
        },
        {
            clipPath: 'inset(0 0% 0 0)',
            duration: 1.2,
            delay,
            ease: 'power3.inOut',
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none none',
            },
        }
    );
};

export const float = (element: string | Element, distance: number = 10, duration: number = 3) => {
    gsap.to(element, {
        y: distance,
        duration,
        ease: 'power1.inOut',
        repeat: -1,
        yoyo: true,
    });
};

export const pulse = (element: string | Element, scale: number = 1.05, duration: number = 2) => {
    gsap.to(element, {
        scale,
        duration,
        ease: 'power1.inOut',
        repeat: -1,
        yoyo: true,
    });
};

export const textReveal = (element: string | Element, delay: number = 0) => {
    const el = typeof element === 'string' ? document.querySelector(element) : element;
    if (!el) return;

    const text = el.textContent || '';
    el.textContent = '';

    const chars = text.split('');
    chars.forEach((char) => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.style.opacity = '0';
        el.appendChild(span);
    });

    gsap.to(el.children, {
        opacity: 1,
        duration: 0.03,
        stagger: 0.03,
        delay,
        ease: 'none',
        scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            toggleActions: 'play none none none',
        },
    });
};

export const counter = (element: string | Element, endValue: number, duration: number = 2) => {
    const el = typeof element === 'string' ? document.querySelector(element) : element;
    if (!el) return;

    const obj = { value: 0 };

    gsap.to(obj, {
        value: endValue,
        duration,
        ease: 'power2.out',
        onUpdate: () => {
            el.textContent = Math.round(obj.value).toString();
        },
        scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            toggleActions: 'play none none none',
        },
    });
};

export const drawSVG = (element: string | Element, delay: number = 0) => {
    gsap.fromTo(
        element,
        {
            strokeDashoffset: 1000,
            strokeDasharray: 1000,
        },
        {
            strokeDashoffset: 0,
            duration: 2,
            delay,
            ease: 'power2.inOut',
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none none',
            },
        }
    );
};

export const cleanupAnimations = () => {
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
};

export const refreshScrollTrigger = () => {
    ScrollTrigger.refresh();
};

export const mobileMenuAnimation = {
    open: (container: Element, items: Element[]) => {
        const tl = gsap.timeline();

        gsap.set(container, {
            display: 'flex',
            autoAlpha: 1
        });

        tl.fromTo(container,
            { yPercent: 100, borderTopLeftRadius: '100%', borderTopRightRadius: '100%' },
            {
                yPercent: 0,
                borderTopLeftRadius: '0%',
                borderTopRightRadius: '0%',
                duration: 0.8,
                ease: 'power4.inOut'
            }
        )
            .fromTo(items,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.4,
                    stagger: 0.1,
                    ease: 'back.out(1.2)'
                },
                '-=0.4'
            );
    },
    close: (container: Element, items: Element[], onComplete?: () => void) => {
        const tl = gsap.timeline({
            onComplete: () => {
                gsap.set(container, { display: 'none', autoAlpha: 0 });
                if (onComplete) onComplete();
            }
        });

        tl.to(items, {
            y: 20,
            opacity: 0,
            duration: 0.3,
            stagger: 0.05,
            ease: 'power2.in'
        })
            .to(container, {
                yPercent: 100,
                borderTopLeftRadius: '100%',
                borderTopRightRadius: '100%',
                duration: 0.6,
                ease: 'power4.inOut'
            }, '-=0.1');
    }
};
