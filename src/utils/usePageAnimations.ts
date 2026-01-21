import { useEffect } from 'react';
import { cleanupAnimations } from './animations';

/**
 * Hook customizado para aplicar animações GSAP em uma página
 * @param animationFn - Função que contém todas as animações a serem aplicadas
 */
export const usePageAnimations = (animationFn: () => void) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            animationFn();
        }, 100);

        return () => {
            clearTimeout(timer);
            cleanupAnimations();
        };
    }, [animationFn]);
};
