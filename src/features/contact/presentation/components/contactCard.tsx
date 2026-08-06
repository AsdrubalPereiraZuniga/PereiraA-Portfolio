import { Divider } from "@heroui/react";
import { ContactCardProps } from "../../domain/entities/TypeContact";


export default function ContactCard({ icon, title, text }: ContactCardProps){    

    return(
        <div className="flex flex-col gap-6 w-full">            
            <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-17 h-17 rounded-2xl border-2 border-(--color-cuaternario)">
                    <i className={`${icon} text-(--color-cuaternario) text-4xl`}></i>
                </div> 

                <div className="flex flex-col gap-1">
                    <span className="text-xl text-(--color-secundario) font-semibold">
                        {title}
                    </span>
                    <span className="text-white font-normal">
                        {text}
                    </span>                    
                </div>                     
            </div>
            <Divider
                orientation="horizontal"
                className="w-full h-1 rounded-md bg-(--color-cuaternario)"
            />                                     
        </div>    
    );
}
