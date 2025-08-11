// components/ContactSection.tsx
import Image from "next/image";
import { Mail, MapPin } from "lucide-react";

export function ContactSection() {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-[1120px] mx-auto grid grid-cols-1 md:grid-cols-[404px_1fr] px-4 md:gap-[141px] items-center">
          {/* Coluna Esquerda */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Entre em contato <br /> com a gente!
            </h2>

            <ul className="space-y-4 text-gray-700 mb-8">
              <li className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#00856F]" />
                <span>R. Amauri Souza, 346</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-[#00856F]" />
                <span>contato@doctorcare.com</span>
              </li>
            </ul>

            <button className="flex items-center gap-2 bg-[#00856F] text-white text-sm font-bold px-6 py-3 rounded-full hover:bg-[#006f5e] transition">
              {/* WhatsApp SVG */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={20}
                height={20}
                fill="currentColor"
                viewBox="0 0 24 24"
                className="text-white"
              >
                <path d="M12.005 2.003c-5.523 0-9.995 4.473-9.995 9.996 0 1.762.463 3.478 1.338 4.99L2 22l5.139-1.339a9.943 9.943 0 0 0 4.866 1.242h.002c5.523 0 9.995-4.472 9.995-9.995s-4.472-9.995-9.995-9.995Zm0 18.158a8.14 8.14 0 0 1-4.15-1.141l-.298-.178-3.05.794.815-2.975-.195-.306a8.128 8.128 0 0 1-1.263-4.4c0-4.495 3.657-8.152 8.151-8.152 2.179 0 4.226.85 5.768 2.393a8.127 8.127 0 0 1 2.384 5.759c0 4.494-3.656 8.15-8.15 8.15Zm4.438-6.148c-.242-.122-1.435-.708-1.658-.788-.222-.08-.384-.12-.546.122-.16.242-.626.788-.768.95-.141.161-.283.182-.525.061-.242-.121-1.024-.377-1.95-1.202-.72-.642-1.206-1.435-1.347-1.677-.141-.242-.015-.373.106-.494.109-.108.242-.283.363-.424.12-.141.161-.242.242-.404.08-.161.04-.303-.02-.424-.061-.121-.546-1.315-.748-1.799-.197-.473-.398-.41-.546-.418l-.465-.008a.902.902 0 0 0-.647.303c-.222.243-.84.819-.84 2.002 0 1.183.861 2.327.98 2.488.121.161 1.697 2.593 4.118 3.638.576.249 1.024.397 1.374.508.577.184 1.103.158 1.519.096.463-.069 1.435-.586 1.638-1.153.202-.566.202-1.052.141-1.153-.061-.101-.222-.161-.465-.283Z" />
              </svg>
              AGENDE SUA CONSULTA
            </button>
          </div>

          {/* Coluna Direita - Imagem */}
          <div className="flex justify-center">
            <Image
              src="/contact/contact-people.png"
              alt="Pessoa sorrindo com celular"
              width={575}
              height={379}
              className="rounded-xl object-cover"
              quality={100}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
