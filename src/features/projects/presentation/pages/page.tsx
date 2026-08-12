"use client";
import { Button, Divider } from "@heroui/react";
import ProjectCard from "../components/projectCard";
import { Project } from "../../domain/entities/TypesProject";
import { useRouter } from "next/navigation";


export default function PortfolioPage(){

    const projects: Project [] = [
        {
            title: "ClipAppReact", imgUrl: "/clickApp.png", isRelevant: true, description: "Plataforma interna para la gestión y monitoreo de procesos empresariales. Incluye dashboards, autenticación, roles y administración de usuarios.",
            utils: ["react/react-original.svg", "nextjs/nextjs-original.svg", "nodejs/nodejs-original.svg",
                "dotnetcore/dotnetcore-plain.svg", "typescript/typescript-original.svg", "github/github-original.svg",
                "vercel/vercel-original.svg", "microsoftsqlserver/microsoftsqlserver-plain.svg", "jira/jira-original.svg"
            ]
        },
        {
            title: "PereiraA_Portfolio", imgUrl: "/portfolio.png", isRelevant: true, description: "Plataforma Software as a Service Multi-tenant / CMS (Content Management System). Generador de portafolios dinámicos: gestiona toda tú información profesional / personal estilo portafolio.",
            utils: ["react/react-original.svg", "nextjs/nextjs-original.svg", "nodejs/nodejs-original.svg",
                "dotnetcore/dotnetcore-plain.svg", "typescript/typescript-original.svg", "github/github-original.svg",
                "vercel/vercel-original.svg", "microsoftsqlserver/microsoftsqlserver-plain.svg", "jira/jira-original.svg"
            ]
        },
        {
            title: "Asistente Logístico Colab", imgUrl: "/asistLog.png", isRelevant: true, description: "Sistema inteligente de logística que optimiza vehículos y rutas mediante tres técnicas de IA: 1)  Lógica y razonamiento 2) Algoritmos de búsqueda y optimización 3) Aprendizaje automático",
            utils: ["googlecolab/googlecolab-original.svg", "python/python-original.svg", "html5/html5-original.svg", "css3/css3-original.svg",
                "prolog/prolog-original.svg", "github/github-original.svg"
            ]
        },
        {
            title: "ConstruPro App", imgUrl: "/epss.png", isRelevant: true, description: "Aplicación móvil administrativa para gestión de jornadas laborales. Gestión de empleados, proyectos, tareas, jornadas laborales y panel administrativo",
            utils: ["flutter/flutter-original.svg", "dart/dart-original.svg", "supabase/supabase-original.svg",
                "postgresql/postgresql-original.svg", "github/github-original.svg",                
            ]
        },
        {
            title: "Ever´s Pet Shop Web Page", imgUrl: "/epss.png", isRelevant: true, description: "Aplicación web administrativa para tienda de estética canina. Catálogo de productos, carrito de compras, agenda de citas y panel de administración",
            utils: ["react/react-original.svg", "nextjs/nextjs-original.svg", "nodejs/nodejs-original.svg",
                "dotnetcore/dotnetcore-plain.svg", "typescript/typescript-original.svg", "github/github-original.svg",
                "vercel/vercel-original.svg", "microsoftsqlserver/microsoftsqlserver-plain.svg", "jira/jira-original.svg"
            ]
        },        
    ];
    const router = useRouter();

    return (
        <div className="min-h-screen py-10 space-y-10">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start px-4 gap-10 lg:px-10">
                <div className="w-full md:w-[60%] flex-col md:flex-3 text-center md:text-left space-y-10">
                    <div className="flex flex-col md:flex-row gap-4 justify-between">
                        <div className="flex flex-col gap-3 m-2">
                            <div className="flex flex-row gap-5 space-y-2">
                                <h1 className="text-4xl text-left text-(--color-secundario) font-semibold">
                                    Proyectos
                                </h1>
                                <Divider
                                    orientation="vertical"
                                    className="w-1.5 h-9 bg-white"                    
                                />
                            </div>
                            <Divider
                                orientation="horizontal"
                                className="w-full h-2 rounded-md bg-(--color-cuaternario)"                    
                            />
                            <p className="text-white text-xl leading-normal">
                                Una selección de proyectos en los que he trabajado.
                                <br />
                                Cada uno representa un reto, un aprendizaje y un resultado.
                            </p>                    
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 md:flex-row items-center justify-between rounded-xl border-2 border-(--color-cuaternario) w-full md:w-fit p-1">
                            <div className=" flex flex-col items-center gap-1 p-2 m-1 border-b-2 md:p-0 md:border-b-0 md:border-r-2 border-(--color-cuaternario)">
                                <i className="bi bi-code-slash text-4xl text-(--color-cuaternario)"></i>
                                <span className="text-xl font-semibold text-(--color-secundario)">
                                    +10
                                </span>
                                <span className="text-base text-white font-semibold">
                                    Proyectos
                                </span>
                            </div>                            
                            <div className="flex flex-col items-center gap-1 p-2 m-1 md:p-0 border-b-2 md:border-b-0 md:border-r-2 border-(--color-cuaternario)">
                                <i className="bi bi-rocket-takeoff text-4xl text-(--color-cuaternario)"></i>
                                <span className="text-xl font-semibold text-(--color-secundario)">
                                    +1 año
                                </span>
                                <span className="text-base text-white font-semibold">
                                    Experiencia
                                </span>
                            </div>                            
                            <div className=" flex flex-col items-center gap-1 p-2 md:p-0 m-1 border-b-2 md:border-b-0 md:border-r-2 border-(--color-cuaternario) ">
                                <i className="bi bi-stack text-4xl text-(--color-cuaternario)"></i>
                                <span className="text-xl font-semibold text-(--color-secundario)">
                                    Full Stack
                                </span>
                                <span className="text-white">
                                    Especialidad
                                </span>
                            </div>                            
                            <div className=" flex flex-col items-center gap-1 p-2 m-1 border-b-2 md:border-b-0 border-(--color-cuaternario)">                                
                                <i className="bi bi-journal-code text-4xl text-(--color-cuaternario)"></i>
                                <span className="text-xl text-(--color-secundario)">
                                    Aprendizaje
                                </span>
                                <span className="text-base text-white">
                                    Constante
                                </span>
                            </div>
                        </div>                          
                    </div> 
                    <div className="grid grid-cols-1 md:grid-cols-3 items-start justify-between gap-6">
                        {projects.map((item) => {                            
                            return(
                                <ProjectCard 
                                    key={item.title}                                    
                                    title={item.title} 
                                    imgUrl={item.imgUrl}
                                    isRelevant={item.isRelevant} 
                                    description={item.description} 
                                    utils={item.utils}
                                />
                            )                            
                        })}
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-between border-2 border-(--color-cuaternario) rounded-3xl h-fit p-4 gap-3">
                        <div className="flex flex-row items-center gap-6 ml-6">
                            <div className=" w-20 h-20 rounded-full border-2 border-(--color-cuaternario) flex items-center justify-center p-3">
                                <i className="bi bi-rocket-takeoff text-4xl text-(--color-cuaternario)"></i>
                            </div>
                            <div className="flex flex-col gap-3">
                                <span className="text-(--color-cuaternario) font-semibold text-3xl">
                                    ¿Tienes una idea en mente?
                                </span>
                                <span className="text-white font-normal text-lg">
                                    Estoy disponible para nuevos proyectos y colaboraciones.
                                </span>
                            </div>
                        </div>
                        <Button 
                            className='flex items-center text-lg text-black font-semibold border-2 rounded-xl bg-(--color-cuaternario) border-none hover:bg-(--color-quinario) hover:text-white gap-8 w-full md:w-[20%] h-12'
                            onPress={() => router.push("/contact")}>                    
                            Hablemos!
                            <i className="bi bi-arrow-right text-3xl font-black"></i>
                        </Button>

                        
                    </div>
                    
                </div>                
            </div>
        </div>
    );
}