import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faLaptopCode, faDatabase, faCloud, faBrain } from '@fortawesome/free-solid-svg-icons';

export interface SkillItem {
    name: string;
    proficiency?: number;
    years?: string;
    color?: string;
}

export interface SkillCategory {
    title: string;
    icon: IconDefinition;
    skills: SkillItem[];
}

export const skillsData: SkillCategory[] = [
    {
        title: "Front-End",
        icon: faLaptopCode,
        skills: [
            { name: 'Angular', proficiency: 95, years: '6 Anos', color: 'red' },
            { name: 'React', proficiency: 90, years: '4 Anos', color: 'blue' },
            { name: 'Vue.js', proficiency: 80, years: '3 Anos', color: 'green' },
            { name: 'Next.js', proficiency: 85, years: '3 Anos', color: 'slate' },
            { name: 'TypeScript', proficiency: 95, years: '5 Anos', color: 'blue' },
            { name: 'JavaScript', proficiency: 95, years: '6 Anos', color: 'yellow' },
            { name: 'HTML5', proficiency: 100, years: '6 Anos', color: 'orange' },
            { name: 'CSS3', proficiency: 95, years: '6 Anos', color: 'blue' },
            { name: 'Tailwind CSS', proficiency: 90, years: '3 Anos', color: 'cyan' },
            { name: 'SASS/SCSS', proficiency: 85, years: '4 Anos', color: 'pink' },
            { name: 'Material UI', proficiency: 85, years: '3 Anos', color: 'blue' },
            { name: 'Redux', proficiency: 80, years: '3 Anos', color: 'purple' },
            { name: 'Zustand', proficiency: 85, years: '2 Anos', color: 'yellow' },
            { name: 'Figma', proficiency: 75, years: '3 Anos', color: 'orange' },
            { name: 'Jest', proficiency: 80, years: '3 Anos', color: 'red' },
            { name: 'Cypress', proficiency: 80, years: '2 Anos', color: 'green' }
        ]
    },
    {
        title: "Back-End",
        icon: faDatabase,
        skills: [
            { name: 'C#', proficiency: 95, years: '6 Anos', color: 'purple' },
            { name: '.NET Core', proficiency: 95, years: '6 Anos', color: 'purple' },
            { name: 'ASP.NET', proficiency: 95, years: '6 Anos', color: 'blue' },
            { name: 'Node.js', proficiency: 85, years: '4 Anos', color: 'green' },
            { name: 'Express', proficiency: 85, years: '4 Anos', color: 'slate' },
            { name: 'NestJS', proficiency: 80, years: '3 Anos', color: 'red' },
            { name: 'Python', proficiency: 75, years: '2 Anos', color: 'yellow' },
            { name: 'Java', proficiency: 70, years: '2 Anos', color: 'orange' },
            { name: 'Go', proficiency: 60, years: '1 Ano', color: 'cyan' },
            { name: 'SQL Server', proficiency: 90, years: '5 Anos', color: 'red' },
            { name: 'PostgreSQL', proficiency: 85, years: '3 Anos', color: 'blue' },
            { name: 'MongoDB', proficiency: 80, years: '3 Anos', color: 'green' },
            { name: 'Redis', proficiency: 75, years: '2 Anos', color: 'red' },
            { name: 'Entity Framework', proficiency: 90, years: '5 Anos', color: 'purple' },
            { name: 'Dapper', proficiency: 85, years: '4 Anos', color: 'slate' },
            { name: 'GraphQL', proficiency: 70, years: '2 Anos', color: 'pink' },
            { name: 'RabbitMQ', proficiency: 75, years: '3 Anos', color: 'orange' }
        ]
    },
    {
        title: "DevOps & Cloud",
        icon: faCloud,
        skills: [
            { name: 'Azure', proficiency: 90, years: '4 Anos', color: 'blue' },
            { name: 'AWS', proficiency: 75, years: '3 Anos', color: 'orange' },
            { name: 'Docker', proficiency: 85, years: '4 Anos', color: 'blue' },
            { name: 'Kubernetes', proficiency: 70, years: '2 Anos', color: 'blue' },
            { name: 'Azure DevOps', proficiency: 90, years: '4 Anos', color: 'blue' },
            { name: 'GitHub Actions', proficiency: 85, years: '3 Anos', color: 'slate' },
            { name: 'CI/CD Pipelines', proficiency: 85, years: '4 Anos', color: 'green' },
            { name: 'Terraform', proficiency: 65, years: '2 Anos', color: 'purple' },
            { name: 'Linux', proficiency: 80, years: '5 Anos', color: 'yellow' },
            { name: 'Microservices', proficiency: 85, years: '4 Anos', color: 'teal' }
        ]
    },
    {
        title: "Soft Skills",
        icon: faBrain,
        skills: [
            { name: 'Comunicação Efetiva', color: 'blue' },
            { name: 'Liderança Técnica', color: 'purple' },
            { name: 'Trabalho em Equipe', color: 'green' },
            { name: 'Inglês Avançado', color: 'red' },
            { name: 'Resolução de Problemas', color: 'orange' },
            { name: 'Metodologias Ágeis', color: 'cyan' },
            { name: 'Scrum & Kanban', color: 'blue' },
            { name: 'Mentoria', color: 'pink' },
            { name: 'Criatividade', color: 'yellow' },
            { name: 'Adaptabilidade', color: 'teal' },
            { name: 'Gestão de Tempo', color: 'slate' }
        ]
    }
];
