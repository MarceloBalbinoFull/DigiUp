
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-sky-100 py-24 px-4 mt-16">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              Impulsione seu <span className="text-brand-blue">negócio</span> para o sucesso
            </h1>
            <p className="text-lg text-gray-700 mb-8">
              A DigiUp oferece ferramentas e conhecimentos essenciais para ajudar pequenos empreendedores 
              a crescerem no mundo digital e aumentarem seus resultados.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-brand-blue hover:bg-blue-600 text-white px-8 py-6 text-lg flex items-center gap-2">
                Começar agora
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button variant="outline" className="px-8 py-6 text-lg">
                Saiba mais
              </Button>
            </div>
          </div>
          <div className="md:w-1/2 mt-10 md:mt-0">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-purple to-brand-blue rounded-lg opacity-30 blur-lg"></div>
              <div className="relative bg-white p-6 rounded-lg shadow-xl animate-float">
                <div className="h-64 w-full rounded-lg overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2072&q=80" 
                    alt="DigiUp - Impulsionando negócios digitais" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
