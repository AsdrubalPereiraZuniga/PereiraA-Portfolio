"use client";
import { DEVICONS } from '@/src/features/utils/ConstGlobals';
import { Button, Divider } from '@heroui/react';
import { Image } from '@heroui/react';
import { CldImage } from 'next-cloudinary';
import { Project } from '../../domain/entities/TypesProject';

export default function ProjectCard({ title, imgUrl, isRelevant, description, utils }: Project){       
    
    return(
        <div className="flex flex-col rounded-xl border-2 border-(--color-cuaternario) p-2 gap-1">
            <div className='h-50 rounded-xl overflow-hidden'>
                <CldImage
                    src={imgUrl}
                    width={250}
                    height={250}
                    alt="Project"
                    loading='eager'
                    className='w-full h-full object-cover object-top'
                />
            </div>
            <div className='flex flex-row items-center justify-between p-0.5'>
                <div className=" w-10 h-10 rounded-full border-2 border-(--color-cuaternario) flex items-center justify-center">
                    <i className="bi bi-code-slash text-lg text-(--color-cuaternario)"></i>
                </div>
                {isRelevant && (
                    <div className='flex items-center justify-between rounded-2xl border-2 border-(--color-secundario) w-fit h-fit gap-2 p-1'>
                        <i className="bi bi-star-fill text-(--color-secundario)"></i>
                        <span className='text-(--color-secundario) text-sm font-semibold'>
                            Proyecto destacado
                        </span>
                    </div>
                )}
                
            </div>
            <h1 className='text-2xl text-white font-semibold p-1'>
                {title}
            </h1>
            <div className='w-full h-fit'>
                <p className='text-base text-white font-normal max-w-prose'>
                    {description}
                </p>
                <Divider
                    orientation="horizontal"
                    className="w-full h-1 rounded-md bg-(--color-cuaternario) mt-5"                    
                />
            </div>
            <span className='text-xl text-(--color-cuaternario) font-semibold mt-3'>
                Tecnologías
            </span>
            <div className='grid grid-cols-7 md:flex-wrap gap-3 justify-between w-full mt-2'>                
                {utils.map((item: string) => {
                    return (
                        <Image
                            key={item}                            
                            src={`${DEVICONS}/${item}`}
                            width={32}
                            height={32}
                            alt={item}                            
                            className={`${item.includes("github") || item.includes("dotnetcore") ? "invert" : ""} object-contain`}
                        />
                    )                    
                })}                                            
            </div>
            <div className='flex flex-col lg:flex-row items-center justify-between gap-3 mt-3 w-full'>                
                <Button className='flex items-center text-sm text-white border-2 rounded-xl border-(--color-cuaternario) hover:bg-(--color-cuaternario) gap-3 h-12'>
                    <i className="bi bi-github text-2xl"></i>
                    Ver repositorio
                </Button>
                <Button className='flex items-center text-sm text-black font-semibold border-2 rounded-xl bg-(--color-cuaternario) border-none hover:bg-(--color-quinario) hover:text-white gap-3 h-12'>                    
                    Ver detalles
                    <i className="bi bi-arrow-right text-2xl"></i>
                </Button>
            </div>
                     
        </div>
    );
}