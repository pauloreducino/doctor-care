// components/Hero.tsx
import Image from "next/image";
import { MessageCircle } from "lucide-react";

export function Hero() {
  return (
    <section id="inicio" className="bg-[#DCE9E2] pb-21 relative">
      <div className="container mx-auto px-4">
        {/* Conteúdo principal com largura menor que o card */}
        <div className="max-w-[1121px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center">
            {/* Coluna Esquerda */}
            <div className="mt-14 md:mt-0 text-center md:text-left">
              <span className="text-sm font-bold text-[#00856F] tracking-widest">
                BOAS-VINDAS A DOCTORCARE 👋
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mt-2 leading-tight">
                Assistência médica simplificada para todos
              </h1>
              <p className="text-lg text-gray-600 mt-4">
                Os médicos da DoctorCare vão além dos sintomas para tratar a
                causa raiz de sua doença e proporcionar uma cura a longo prazo.
              </p>
              <a
                href="#"
                className="mt-8 inline-flex items-center gap-2 bg-[#00856F] text-white font-bold py-3 px-6 rounded-full hover:bg-[#006f5e] transition-colors duration-300"
              >
                <MessageCircle size={20} />
                AGENDE SUA CONSULTA
              </a>
            </div>

            {/* Coluna Direita */}
            <div className="mt-14 md:mt-0 flex justify-center">
              <Image
                src="/hero/image-people.png"
                alt="Mulher sorrindo, representando a saúde e bem-estar dos pacientes da DoctorCare"
                width={420}
                height={550}
                quality={100}
                priority
              />
            </div>
          </div>
        </div>

        {/* Card flutuante de estatísticas */}
        <div className="absolute bottom-0 translate-y-1/2 left-1/2 -translate-x-1/2 w-full px-4">
          <div className="max-w-[1121px] mx-auto bg-white rounded-lg shadow-lg p-8 flex flex-col md:flex-row justify-around items-center text-center">
            {/* Item 1 */}
            <div className="p-4">
              <h2 className="text-4xl font-bold text-gray-800">+3.500</h2>
              <p className="text-[#00856F] mt-1">Pacientes atendidos</p>
            </div>

            {/* Divisor */}
            <div className="h-16 w-px bg-gray-200 hidden md:block" />

            {/* Item 2 */}
            <div className="p-4">
              <h2 className="text-4xl font-bold text-gray-800">+15</h2>
              <p className="text-[#00856F] mt-1">Especialistas disponíveis</p>
            </div>

            {/* Divisor */}
            <div className="h-16 w-px bg-gray-200 hidden md:block" />

            {/* Item 3 */}
            <div className="p-4">
              <h2 className="text-4xl font-bold text-gray-800">+10</h2>
              <p className="text-[#00856F] mt-1">Anos no mercado</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
