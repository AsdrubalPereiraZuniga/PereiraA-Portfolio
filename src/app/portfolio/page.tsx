import Image from "next/image";

export default function Profile() {
  return (
    <div className="min-h-screen flex flex-col flex-1 items-center justify-center bg-(--color-primario) font-sans">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-(--color-primario) sm:items-start">        
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-white">
            Welcome to My Portfolio Section
          </h1>          
        </div>
      </main>
    </div>
  );
}
