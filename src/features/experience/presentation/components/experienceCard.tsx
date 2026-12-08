import { DEVICONS } from "@/src/features/utils/ConstGlobals";
import { ExperienceCardProps } from "../../domain/entities/TypesExperience";
import Image from "next/image";
import TechChip from "@/src/features/profile/presentation/components/techChip";
import { CldImage } from "next-cloudinary";

export default function ExperienceCard({
    imageSrc, company, dates, totalTime, isPractice, jobTitle: jobTitle,
    description, achievements, useTecnologies, tecnologies}: ExperienceCardProps) {    
    
    return(
        <div className="flex items-stretch gap-3 lg:gap-6 max-w-full overflow-hidden">
                                    
            <div className="flex flex-col items-center self-stretch">
                <i className="bi bi-record-circle text-(--color-cuaternario) text-4xl"></i>
                <div className="flex-1 w-0.5 bg-(--color-cuaternario) rounded-sm"></div>                                                     
            </div>

            <div className="flex flex-row items-start bg-[#032336] w-full lg:w-[90%] rounded-lg gap-1 lg:gap-6 px-4 py-3 max-w-full min-w-0">
                <CldImage 
                    src={imageSrc}
                    width={68}
                    height={68}
                    className="object-contain rounded-sm shrink-0"        
                    alt="Empresa" 
                    loading="eager"
                /> 

                <div className="flex flex-col items-start w-full min-w-0">
                    
                    <div className="flex flex-col lg:flex-row justify-between items-start w-full">
                        
                        <div className="flex flex-col gap-2 w-full min-w-0 lg:w-[150%]">
                            <h1 className="text-3xl text-white wrap-break-word">
                                {company}
                            </h1>
                            <h2 className="text-2xl text-(--color-cuaternario)">
                                {jobTitle}
                            </h2> 
                        </div>
                                                
                        <div className=" flex flex-col lg:items-end w-full">
                            <span className="text-base font-semibold text-(--color-cuaternario)">
                                {dates}
                            </span>
                            <span className="text-base font-medium text-gray-400">
                                {totalTime}
                            </span>
                            {isPractice && (
                                <div className="items-center w-fit h-auto lg:h-7 bg-(--color-quinario) rounded-sm px-2">
                                    <span className="text-white">
                                        Prácticas Profesionales
                                    </span>
                                </div>
                            )}
                            
                        </div>                                    
                    </div>
                                                
                    
                    <span className="text-white font-normal mt-3">
                        {description}
                    </span> 
                    <ul className="list-disc pl-6 marker:text-(--color-cuaternario) marker:text-3xl text-white">
                        {achievements.map((item)=> {
                            return(
                               <li key={item} className="text-left">
                                {item}
                               </li> 
                            );
                        })}                        
                    </ul>  
                    {useTecnologies && tecnologies?.length && (
                        <>
                            <span className="text-2xl text-white mt-3">
                            Tecnologías Utilizadas
                            </span>
                            <div className="flex flex-wrap gap-1 mt-1">                                                               
                                {tecnologies?.map((item) => {
                                    return (                                            
                                        <div key={item.name} className="flex mr-2">
                                            <TechChip 
                                                key={item.name}
                                                name={item.name}
                                                icon={`${DEVICONS}/${item.icon}`}
                                            />
                                        </div>                                            
                                    );
                                })}                                           
                            </div> 
                        </>                        
                    )}                                                           
                </div>                                                    
            </div>
        </div>
    );
}