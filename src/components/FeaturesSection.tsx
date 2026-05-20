
import FeatureCard from "./FeatureCard";
import { Zap, Shield, Users, Search } from "lucide-react";

const FeaturesSection = () => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Recursos poderosos</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Nossa plataforma oferece tudo que você precisa para desenvolver seu projeto rapidamente e com qualidade.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard 
            icon={Zap} 
            title="Rápido e eficiente" 
            description="Desenvolvido para ser extremamente rápido e utilizar recursos de forma eficiente."
          />
          
          <FeatureCard 
            icon={Shield} 
            title="Segurança avançada" 
            description="Protegemos seus dados com as mais modernas técnicas de segurança."
          />
          
          <FeatureCard 
            icon={Users} 
            title="Colaborativo" 
            description="Trabalhe em equipe com ferramentas colaborativas intuitivas."
          />
          
          <FeatureCard 
            icon={Search} 
            title="Fácil de pesquisar" 
            description="Encontre exatamente o que você precisa com nossa pesquisa avançada."
          />
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
