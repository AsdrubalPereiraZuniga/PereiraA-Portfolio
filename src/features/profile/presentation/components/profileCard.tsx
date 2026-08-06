import { Button, Divider } from "@heroui/react";
import Image from 'next/image';

export default function Profile(){

    return(
        <div className="w-full flex flex-col items-center gap-4 justify-center border-2 border-solid rounded-2xl border-(--color-cuaternario)">            
            <span className="w-auto text-3xl font-bold mt-5 text-(--color-secundario)">
                Perfil
            </span>
            <Divider 
                orientation="horizontal"
                className="w-full md:w-[60%] h-1 rounded-md bg-(--color-cuaternario)">
            </Divider>  

            <Image 
                src={"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"}
                width={450}
                height={450}
                alt="Profile"
                priority
            >
            </Image>   
            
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
            <Button className="text-white flex gap-2 bg-(--color-secundario) hover:bg-(--color-cuaternario) mb-1 rounded-sm"
                startContent={<i className="bi bi-file-earmark-arrow-down text-xl"></i>}>
                Descargar CV
            </Button>             
        </div>
    );
}