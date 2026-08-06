import { Button, Divider, Input, Textarea} from "@heroui/react";


export default function MessageCard(){

    return (
        <div className="flex flex-col rounded-xl border-2 border-(--color-cuaternario) w-full">
            <div className="flex flex-col gap-4 py-5 px-4">
                <div className="flex flex-row items-center gap-5 ">
                    <i className="bi bi-send text-white text-3xl"></i>
                    <h1 className="text-3xl font-semibold text-(--color-secundario)">
                        Envíame un mensaje
                    </h1>
                </div>
                <Divider
                    orientation="horizontal"
                    className="md:w-[80%] h-1 rounded-md bg-(--color-cuaternario)"
                />

                <div className="flex flex-row">                    
                    <Input 
                        variant="bordered"
                        placeholder="Nombre"                         
                        classNames={{
                            inputWrapper: "h-12 w-[90%] bg-(--color-terciario) rounded-sm hover:bg-(--color-quinario)",
                            input: "pl-4 h-full w-full placeholder: text-white focus:outline-none"                            
                        }}
                    />    
                    <Input 
                        variant="bordered"
                        id="input-type-email"
                        type="email"
                        placeholder="Correo electrónico"                         
                        classNames={{
                            inputWrapper: "h-12 w-full bg-(--color-terciario) rounded-sm hover:bg-(--color-quinario)",
                            input: "pl-4 h-full w-full placeholder: text-white focus:outline-none"                            
                        }}
                    />                     
                </div>
                <Input 
                    variant="bordered"
                    id="input-type-email"
                    type="email"
                    placeholder="Asunto"                         
                    classNames={{
                        inputWrapper: "h-12 w-full bg-(--color-terciario) rounded-sm hover:bg-(--color-quinario)",
                        input: "pl-4 h-full w-full placeholder: text-white focus:outline-none"                            
                    }}
                />       
                <Textarea 
                    variant="bordered"                    
                    placeholder="Mensaje"                         
                    classNames={{
                        inputWrapper: "h-auto min-h-25 resize-y w-full bg-(--color-terciario) rounded-sm hover:bg-(--color-quinario)",
                        input: "pl-4 min-h-25 max-h-35 overflow-y-auto resize-y w-full placeholder: text-white focus:outline-none"                            
                    }}
                />
                <span className="text-white">
                    ¿Alguna mejora o sugerencia? ¡Será bienvenida!
                </span>
                <Button
                    className="flex items-center font-bold w-fit h-13 rounded-lg hover:bg-(--color-quinario) border-2 bg-(--color-cuaternario) mt-2"
                    startContent={<i className="bi bi-send text-white text-3xl" />}
                >       
                    Enviar mensaje                                 
                </Button>
            </div>
        </div>
    );
}