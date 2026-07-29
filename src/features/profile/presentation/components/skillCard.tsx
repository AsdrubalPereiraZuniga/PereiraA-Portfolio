import { Chip } from "@heroui/react";
import { SkillCardProps, TechChipProps } from "../../domain/TypeProfile";
import TechChip from "./tecnologies";
import { DEVICONS } from "@/src/features/utils/ConstGlobals";


export default function SkillCard({ title, techChips }: SkillCardProps){        
    return(        
        <div className="bg-(--color-quinario) rounded-sm flex flex-col p-4">
            <span className="text-white text-2xl text-left font-semibold">
                {title}
            </span>
            <div className="flex flex-wrap gap-3 mt-4">
                {techChips.map((item) => {
                    return(
                        <TechChip
                            key={item.name}
                            name={item.name}
                            icon={`${DEVICONS}/${item.icon}`}
                        />
                    );
                })}
                
            </div>
        </div>        
    );
}