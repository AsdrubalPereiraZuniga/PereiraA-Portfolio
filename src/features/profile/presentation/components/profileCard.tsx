import { Button } from "@heroui/react";
import { CldImage } from "next-cloudinary";
import { ProfileProp } from "../../domain/TypeProfile";

export default function Profile({ driveDownloadCv }: ProfileProp){    
    
    return(
        <div className="w-full flex flex-col items-center gap-4 justify-center border-2 border-solid rounded-2xl border-(--color-cuaternario)">                            
            <CldImage             
                src={"me"}
                width={390}
                height={390}
                alt="Profile"
                crop="fill"
                loading="eager"
                gravity="auto"
                className="rounded-2xl mt-3"            
            />   
            
            <a 
                href="mailto:asdrubalperezu75a.z@gmail.com"
                className="text-white hover:underline cursor-pointer hover:text-(--color-cuaternario)">
                asdrubalperezu75a.z@gmail.com
            </a>  
            <p className="text-white text-center">
                San Isidro del General, San José, Costa Rica
            </p>  
            <div className="flex items-start justify-between gap-2">
                <Button 
                    className="w-auto h-8 flex items-center justify-center text-white bg-(--color-cuaternario) hover:bg-(--color-quinario) rounded-sm"
                    startContent={
                        <img
                        src={"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"}                    
                        alt="React"
                        className="w-7 h-7"
                    />}
                    as="a"
                    href="https://github.com/AsdrubalPereiraZuniga"
                    target="_blank"
                    rel="noopener noreferrer"
                    >
                    GitHub
                </Button>
                <Button 
                    className="w-auto h-8 flex items-center justify-center text-white bg-(--color-cuaternario) hover:bg-(--color-quinario) rounded-sm"
                    startContent={
                        <img
                        src={"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"}                    
                        alt="React"
                        className="w-7 h-7"
                    />}
                    as="a"
                    href="https://www.linkedin.com/in/asdrubal-pereira-zuniga"
                    target="_blank"
                    rel="noopener noreferrer"
                    >
                    Linkedin
                </Button>
            </div>  
            <Button 
                as="a"
                className="text-white flex gap-2 bg-(--color-secundario) hover:bg-(--color-cuaternario) mb-1 rounded-sm"
                startContent={<i className="bi bi-file-earmark-arrow-down text-xl"></i>}
                href={`https://drive.google.com/uc?export=download&id=${driveDownloadCv}`}
                >
                Descargar CV
            </Button>             
        </div>
    );
}