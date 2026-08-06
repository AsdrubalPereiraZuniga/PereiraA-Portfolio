"use client";

import { Divider } from "@heroui/react";
import ContactCard from "./components/contactCard";
import MessageCard from "./components/messageCard";

export default function ContactPage(){
    return (
        <div className="min-h-screen py-5 space-y-10">
            <div className="max-w-7xl mx-auto flex flex-col items-center px-4 gap-6 lg:px-10">
                <div className="w-full flex flex-row items-center justify-center gap-6 md:w-[80%] md:flex-3">
                    <Divider
                        orientation="vertical"
                        className="w-1.5 h-9 rounded-md bg-white"                    
                    />
                    <h1 className="text-4xl text-(--color-secundario) font-bold">
                        Contacto
                    </h1>
                    <Divider
                        orientation="vertical"
                        className="w-1.5 h-9 rounded-md bg-white"                    
                    />
                </div>
                <div className="w-full flex flex-col items-center justify-center gap-7 md:w-[90%] md:flex-3">
                    <h2 className="text-white font-bold text-3xl">
                        Trabajemos juntos
                    </h2>
                    <Divider
                        orientation="horizontal"
                        className="w-full md:w-[50%] h-2 rounded-md bg-(--color-cuaternario)"                    
                    />
                    <p className="text-white text-xl text-center font-normal leading-relaxed md:w-[76%]">
                        Estoy abierto a nuevas oportunidades y colaboraciones. 
                        <br />
                        Si tienes un proyecto en mente. {" "}                        
                        <span className="text-(--color-secundario) font-semibold">
                            ¡Hablemos!
                        </span>                        
                    </p>
                    <div className="flex flex-col md:flex-row gap-15 w-full">
                        <div className="flex flex-col gap-6">
                            <ContactCard 
                                icon={"bi bi-envelope"} 
                                title={"Correo Electrónico"} 
                                text={"asdrubalperezu75a.z@gmail.com"}
                            />
                            <ContactCard 
                                icon={"bi bi-linkedin"} 
                                title={"Linkedin"} 
                                text={"linkedin.com/in/asdrubal-pereira-zuniga/"}
                            />
                            <ContactCard 
                                icon={"bi bi-github"} 
                                title={"GitHub"} 
                                text={"github.com/AsdrubalPereiraZuniga"}
                            />
                            <ContactCard 
                                icon={"bi bi-geo-alt-fill"} 
                                title={"Ubicación"} 
                                text={"San José, Costa Rica"}
                            />                            
                        </div> 
                        <MessageCard />
                    </div>                    
                </div>
                <div className="flex flex-row w-[90%] items-center justify-center gap-2">
                    <Divider
                        orientation="horizontal"
                        className="w-[47%] md:w-[50%] h-1 rounded-md bg-(--color-cuaternario)"                    
                    />
                    <i className="bi bi-code-slash text-4xl text-(--color-cuaternario)"></i>
                    <Divider
                        orientation="horizontal"
                        className="w-[47%] md:w-[50%] h-1 rounded-md bg-(--color-cuaternario)"                    
                    />
                </div>
            </div>
        </div>
    );    
}