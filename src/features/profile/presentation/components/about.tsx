'use client';
import { Divider } from "@heroui/react";
import Profile from "../../../profile/presentation/components/profile";
import { EducationType, LanguagesType, SkillCardProps } from "../../domain/TypeProfile";
import SkillCard from "./skillCard";


export default function About(){
    
    const skills: SkillCardProps[] = [
        { title: "Frontend",
            techChips:[
                {name: "React", icon: "react/react-original.svg"},
                {name: "Next.js", icon: 'nextjs/nextjs-original.svg'},
                {name: "HTML", icon: "html5/html5-original.svg"},
                {name: "CSS", icon: "css3/css3-original.svg"},
                {name: "Tailwind", icon: "tailwindcss/tailwindcss-original.svg"},
                {name: "Heroui", icon: "dart/dart-original.svg"},
                {name: "Bootstrap", icon: "bootstrap/bootstrap-original.svg"},
                {name: "TypeScript", icon: "typescript/typescript-original.svg"}
            ]
        }, { title: "Backend", 
            techChips:[
                {name: "Node.js", icon: "nodejs/nodejs-original.svg"},                
                {name: "ASP.NET", icon: "dot-net/dot-net-plain.svg"},
                {name: "SQL Server", icon: "sqldeveloper/sqldeveloper-original.svg"},
                {name: "Java", icon: "java/java-original.svg"},
                {name: "Sequelize", icon: "sequelize/sequelize-plain.svg"},
            ]
        }, { title: "Bases de Datos",
            techChips:[
                {name: "MySQL", icon: "mysql/mysql-original.svg"},
                {name: "Oracle", icon: "oracle/oracle-original.svg"},
                {name: "PostgreSQL", icon: "postgresql/postgresql-original.svg"},
                {name: "MongoDB", icon: "mongodb/mongodb-original.svg"},
            ]
        },
        { title: "Desarrollo Móvil",
            techChips:[
                {name: "Flutter", icon: "flutter/flutter-original.svg"},
                {name: "Dart", icon: "dart/dart-original.svg"},                
            ]
        }, { title: "Herramientas",
            techChips:[
                {name: "GitHub", icon: "github/github-original.svg"},
                {name: "GitHub Actions", icon: "githubactions/githubactions-original.svg"},
                {name: "Vercel", icon: "vercel/vercel-original.svg"},
                {name: "Railway", icon: "railway/railway-original.svg"},
                {name: "Postman", icon: "postman/postman-original.svg"},
                {name: "Jira", icon: "jira/jira-original.svg"},
                {name: "Notion", icon: "notion/notion-original.svg"},
                {name: "Figma", icon: "figma/figma-original.svg"},
                {name: "Supabase", icon: "supabase/supabase-original.svg"},
            ]
        }, { title: "Prácticas",
            techChips:[
                {name: "Scrum", icon: "jira/jira-original.svg"},
                {name: "Agile", icon: "azuredevops/azuredevops-original.svg"},
                {name: "UML", icon: "unifiedmodelinglanguage/unifiedmodelinglanguage-plain.svg"},
                {name: "Clean Architecture", icon: "microsoftsqlserver/microsoftsqlserver-plain.svg"},
                {name: "Rest APIs", icon: "swagger/swagger-original.svg"}
            ]
        }
    ];

    const languages: LanguagesType[] = [
        {name: "Español", description: "Nativo"},
        {name: "Inglés", description: "Lec. B1 | Esc. A2+ | Or. A2"}        
    ];

    const educations : EducationType[] = [
        {name: "Bachillerato en Ingeniería en Sistemas de Información", year: 2026},
        {name:"Diplomado en Programación de Aplicaciones Informáticas", year:2026}        
    ];

    return(
        <section className="min-h-screen py-10 space-y-10">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start px-4 gap-10 lg:px-10">
                <div className="w-full md:w-[60%] md:flex-3 text-center md:text-left">
                    <h1 className="text-4xl md:text-5xl font-bold text-(--color-secundario) leading-normal">
                        Ingeniero en Sistemas {""}
                        <span className="text-white">
                            | Desarrollador Full Stack
                        </span>
                    </h1>

                    <Divider
                        orientation="horizontal"
                        className="w-full md:w-[96%] h-2 rounded-md bg-(--color-cuaternario) mt-10"
                    >
                    </Divider>

                    <div className="text-2xl md:text-[27px] text-left inline-block leading-normal mt-15">
                        <p className="text-white font-medium">
                            Mi trayectoria combina la capacidad técnica para construir APIs RESTful robustas 
                            y optimizar bases de datos relacionales, con sólidas competencias en liderazgo, 
                            planificación estratégica y gestión de proyectos bajo metodologías ágiles. 
                            Destaco por mi pensamiento analítico y adaptabilidad al trabajo en equipo orientado a resultados.
                        </p>
                    </div>

                    <div className="w-full min-h-30 rounded-sm bg-(--color-cuaternario) flex flex-col justify-center text-left leading-normal p-4 mt-15">
                        <p className="text-xl text-white font-medium text-left">
                            “Los hombres que intentan algo y fracasan son infinitamente mejores que aquellos que intentan no hacer nada y tener éxito.”                            
                        </p>
                        <span className="text-lg text-(--color-quinario) font-semibold mt-2">
                            - Lloyd Jones -
                        </span>
                    </div>
                </div>
                <div className="w-full flex-2 flex">
                    <Profile/>
                </div>                  
            </div>

            <div className="max-w-7xl mx-auto px-4 gap-10 lg:px-10">
                <h2 className="text-(--color-secundario) text-4xl font-bold mb-6">
                    Habilidades
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-5">
                    {skills.map((item) => {
                        return(
                            <SkillCard    
                                key={item.title}                                                             
                                title={item.title} 
                                techChips={item.techChips}
                            />
                        );
                    })}
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 gap-10 lg:px-10">
                <h2 className="text-(--color-secundario) text-4xl font-bold mb-3">
                    Idiomas
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-5">
                    {languages.map((item) => {
                        return(
                            <div key={item.name} className="w-[60%] h-auto bg-(--color-cuaternario) rounded-sm flex flex-col justify-center items-center text-center gap-2 py-2">
                                <span className="text-white text-lg">
                                    {item.name}
                                </span>
                                <span className="text-lg text-(--color-quinario) font-extrabold">
                                    {item.description}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 gap-10 lg:px-10">
                <h2 className="text-4xl font-bold text-(--color-secundario) mb-3">
                    Educación
                </h2>
                <div className="flex flex-col w-full lg:w-[80%] px-5 gap-5">                    
                    <p className="text-white text-2xl leading-normal">
                    Egresado en Ingeniería en Sistemas de Información por la Universidad Nacional 
                    de Costa Rica (UNA), con sólida formación en:
                    </p>                     
                        {educations.map((item) => {
                            return(
                                <div key={item.name} className="flex justify-center items-center w-fit h-auto rounded-sm px-6 py-3 bg-linear-to-b from-[#2273a8] to-[#0C4063]">
                                    <span className="text-2xl text-white leading-normal">
                                        {item.name} {" | "}  {item.year}
                                    </span>                                    
                                </div>
                            )
                        })}                                                                                  
                </div>
            </div>            
        </section>
    );
}