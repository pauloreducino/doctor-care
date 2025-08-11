// components/Footer.tsx
import { Facebook, Instagram, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#00856F] text-white py-16">
      <div className="max-w-[1120px] mx-auto px-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
        {/* Coluna da Esquerda */}
        <div>
          <h2 className="text-white text-2xl font-light">
            Doctor<span className="font-bold">Care</span>
          </h2>

          <p className="mt-4 text-sm text-white/80">©2022 - DoctorCare.</p>
          <p className="text-sm text-white/80">Todos os direitos reservados.</p>
        </div>

        {/* Coluna da Direita - Ícones Sociais */}
        <div className="flex items-center gap-6">
          <a href="#" aria-label="Instagram">
            <Instagram className="w-5 h-5 text-white hover:text-white/80 transition" />
          </a>
          <a href="#" aria-label="Facebook">
            <Facebook className="w-5 h-5 text-white hover:text-white/80 transition" />
          </a>
          <a href="#" aria-label="YouTube">
            <Youtube className="w-5 h-5 text-white hover:text-white/80 transition" />
          </a>
        </div>
      </div>
    </footer>
  );
}
