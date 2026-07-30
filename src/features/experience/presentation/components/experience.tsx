'use client';
import { TechChipProps } from "@/src/features/profile/domain/TypeProfile";
import TechChip from "@/src/features/profile/presentation/components/tecnologies";
import { DEVICONS } from "@/src/features/utils/ConstGlobals";
import { Button } from "@heroui/react";
import Image from 'next/image';
import ExperienceCard from "./experienceCard";

export default function MyExperience(){

    const tecnologies: TechChipProps[] = [
            {name: "React", icon: "react/react-original.svg"},
            {name: "Next.js", icon: 'nextjs/nextjs-original.svg'}, 
            {name: "Heroui", icon: "dart/dart-original.svg"},           
            {name: "Node.js", icon: "nodejs/nodejs-original.svg"},
            {name: ".NET", icon: "dot-net/dot-net-plain.svg"},            
            {name: "TypeScript", icon: "typescript/typescript-original.svg"},            
            {name: "GitHub", icon: "github/github-original.svg"},
            {name: "Vercel", icon: "vercel/vercel-original.svg"},
            {name: "SQL Server", icon: "microsoftsqlserver/microsoftsqlserver-plain.svg"},
            {name: "Jira", icon: "jira/jira-original.svg"},
            {name: "Scrum", icon: "jira/jira-original.svg"},
        ];
    const practiceTech: TechChipProps[] = [
        {name: "React", icon: "react/react-original.svg"},
        {name: "Next.js", icon: 'nextjs/nextjs-original.svg'},            
        {name: "Node.js", icon: "nodejs/nodejs-original.svg"},
        {name: "JavaScript", icon: "javascript/javascript-original.svg"},  
        {name: "Sequelize", icon: "sequelize/sequelize-plain.svg"},      
        {name: "GitHub", icon: "github/github-original.svg"},
        {name: "Vercel", icon: "vercel/vercel-original.svg"},
        {name: "MySQL", icon: "mysql/mysql-original.svg"},
        {name: "Notion", icon: "notion/notion-original.svg"},
        {name: "Scrum", icon: "jira/jira-original.svg"},
        {name: "Express", icon: "express/express-original.svg"},
        {name: "Bootstrap", icon: "bootstrap/bootstrap-original.svg"},
    ];
        
    return(
        <div className="min-h-screen py-10 space-y-10">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start px-4 gap-10 lg:px-10">
                <div className="w-full flex flex-col gap-3 md:w-[60%] md:flex-3 text-center md:text-left">
                    <h1 className="text-4xl md:text-5xl text-(--color-secundario) font-bold">
                        Experiencia Profesional
                    </h1>
                    <span className="text-lg text-white font-semibold px-5">
                        Mi trayectoria profesional y los roles que han formado mi carrera.
                    </span>                     
                    
                    <div className="flex flex-col gap-8 mt-5">

                        <ExperienceCard 
                            imageSrc="/dynamicAdvance.jpg"
                            company={"Dynamic Advance S.A"} 
                            dates={"Feb 2026 - Jun 2026"} 
                            totalTime={"5 meses"} 
                            isPractice={true} 
                            jobTitle={"Desarrollador Full Stack"} 
                            description={"Desarrollé nuevas funcionalidades para EL MEJOR LUGAR, un ERP empresarial."} 
                            achievements={[
                                "Implementé aplicaciones web con .NET Microservices, SQL Server (Stored Procedures), Node.js y Next.js",
                                "Implementé la revalidación de caché con revalidateTag, protección de rutas administrativas, autenticación y control de acceso basado en roles (RBAC)",
                                "Diseñé y desarrollé servicios backend y API RESTful utilizando .NET y SQL Server. Implementé procedimientos almacenados y aplique refactorización de código heredado (legacy) orientado a mejorar la mantenibilidad y escalabilidad del sistema"
                            ]} 
                            useTecnologies={true}
                            tecnologies={tecnologies}
                        />          

                        <ExperienceCard 
                            imageSrc="/unaLogo.svg"
                            company={"Universidad Nacional de Costa Rica"} 
                            dates={"Ago 2023 - Nov 2025"} 
                            totalTime={"2 años y 3 meses"} 
                            isPractice={false} 
                            jobTitle={"Estudiante Asistente Programa UNAventura"} 
                            description={"Lideré el programa UNAventura Voluntariado en el Campus Coto (UNA) como estudiante asistente."} 
                            achievements={[
                                "Coordiné la planificación, el diseño de planes de trabajo, estrategías de ejecución de proyectos de voluntariado y actividades institucionales dentro y fuera del campus. Fortaleciendo la participación estudiantil y la vinculación comunitaria",
                                "Gestioné alianzas estratégicas con SINAC, RECAFIS, REDUNIVES, FOCAL-PJ, PIOSA-UCR y TEC para la ejecución de proyectos de desarrollo comunitario",
                                "Lideré y participé en iniciativas de conservación ambiental, promoviendo la participación estudiantil y comunitaria en proyectos de impacto ambiental positivo."
                            ]} 
                            useTecnologies={false}
                        />              

                        <ExperienceCard 
                            imageSrc="/epss.png"
                            company={"Ever´s Pet Shop"} 
                            dates={"Feb 2024 - Jul 2025"} 
                            totalTime={"1 año y 5 meses"} 
                            isPractice={false} 
                            jobTitle={"Desarrollador Web Full Stack"} 
                            description={"Desarrollé una aplicación web y tienda en línea para una sucursal de productos de mascotas, como parte del proyecto de Ingeniería en Sistemas de la carrera"} 
                            achievements={[
                                "Diseñé, desarrollé y participé en el diseño, desarrollo, pruebas y despliegue de la aplicación web.",
                                "Participé en todo el ciclo de desarrollo de software, iniciando con el levantamiento de requerimientos hasta la entrega del producto, aplicando buenas prácticas de ingeniería de software y metodologías ágiles.",
                                "Implementé operaciones CRUD, APIs RESTful, diseño de bases de datos, interfaces de usuario UI y arquitectura cliente - servidor."
                            ]} 
                            useTecnologies={true}
                            tecnologies={practiceTech}
                        />          
                    </div>
                </div>            
            </div>            
        </div>
    );
};