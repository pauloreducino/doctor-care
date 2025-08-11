import { Check } from "lucide-react";

// Dados dos cards de serviço
const servicesData = [
  {
    title: "Problemas digestivos",
    description:
      "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.",
  },
  {
    title: "Saúde Hormonal",
    description:
      "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.",
  },
  {
    title: "Bem-estar mental",
    description:
      "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.",
  },
  {
    title: "Cuidados Pediátricos",
    description:
      "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.",
  },
  {
    title: "Autoimune e Inflamação",
    description:
      "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.",
  },
  {
    title: "Saúde do Coração",
    description:
      "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim.",
  },
];

export function Services() {
  return (
    <section
      id="servicos"
      className="bg-[#F7F9F9] pt-70 pb-24 md:pt-48 md:pb-32"
    >
      <div className="max-w-[1120px] w-full mx-auto px-4 text-center">
        {/* Cabeçalho */}
        <span className="text-sm font-bold text-[#00856F] tracking-widest">
          SERVIÇOS
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
          Como podemos ajudá-lo <br /> a se sentir melhor?
        </h2>

        {/* Cards */}
        <div className="mt-16 flex flex-col items-center gap-6 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8">
          {servicesData.map((service, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-lg p-6 text-left w-full max-w-[352px] md:max-w-none"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#DCE9E2] mb-5">
                <Check className="text-[#00856F]" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
