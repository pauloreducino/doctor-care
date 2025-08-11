// components/AboutSection.tsx
import Image from "next/image";

export function AboutSection() {
  return (
    <section className="bg-[#FFFAF1] py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-[1121px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Imagem */}
          <div className="flex justify-center">
            <Image
              src="/about/happy-doctor.png"
              alt="Médico sorrindo com paciente"
              width={480}
              height={480}
              className="rounded-2xl object-cover"
              quality={100}
            />
          </div>

          {/* Texto */}
          <div>
            <span className="text-sm font-bold text-[#00856F] tracking-widest">
              SOBRE NÓS
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Entenda quem somos <br /> e por que existimos
            </h2>
            <p className="text-gray-700 text-base leading-relaxed">
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do
              amet sint. Velit officia consequat duis enim. Amet minim mollit
              non deserunt ullamco est sit aliqua dolor do amet sint. Velit
              officia consequat duis enim. Amet minim mollit non deserunt
              ullamco est sit aliqua dolor do amet sint. Velit officia consequat
              duis enim. Amet minim mollit non deserunt ullamco est sit aliqua
              dolor do amet sint.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
