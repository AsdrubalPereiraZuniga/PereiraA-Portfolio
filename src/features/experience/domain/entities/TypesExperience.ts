import { TechChipProps } from "@/src/features/profile/domain/TypeProfile";

export interface ExperienceCardProps {
    imageSrc: string;
    company: string;
    dates: string;
    totalTime: string;
    isPractice: boolean;
    jobTitle: string;
    description: string;
    achievements: string[];
    useTecnologies: boolean;
    tecnologies?: TechChipProps[];    
}