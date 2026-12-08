
export interface TechChipProps {
    name: string,
    icon: string,
}

export interface SkillCardProps {
    title: string;
    techChips: TechChipProps[];
}

export type LanguagesType = {
    name: string;
    description: string;
};

export type EducationType = {
    name: string;
    year: number;
}

export type ProfileProp = {
    driveDownloadCv?: string;
}