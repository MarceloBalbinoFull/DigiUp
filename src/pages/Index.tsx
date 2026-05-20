
import { Layout } from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import { Button } from "@/components/ui/button";
import { TrendingUp, BookOpen, Video, FileText } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <FeaturesSection />
      
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Comece a aprender agora</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore nossos conteúdos educativos e impulsione seu negócio com conhecimento de qualidade.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-brand-blue/10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-brand-blue" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Categorias</h3>
              <p className="text-gray-600 mb-4">Escolha entre diversos temas para seu aprendizado.</p>
              <Button asChild variant="outline" className="w-full">
                <Link to="/categorias">Explorar categorias</Link>
              </Button>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-brand-green/10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Video className="h-8 w-8 text-brand-green" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Vídeos</h3>
              <p className="text-gray-600 mb-4">Aprenda com tutoriais em vídeo sobre diversos temas.</p>
              <Button asChild variant="outline" className="w-full">
                <Link to="/videos">Ver vídeos</Link>
              </Button>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-brand-purple/10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <FileText className="h-8 w-8 text-brand-purple" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Guias</h3>
              <p className="text-gray-600 mb-4">Acesse guias e materiais para download.</p>
              <Button asChild variant="outline" className="w-full">
                <Link to="/guias">Acessar guias</Link>
              </Button>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-brand-orange/10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <BookOpen className="h-8 w-8 text-brand-orange" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Ajuda</h3>
              <p className="text-gray-600 mb-4">Encontre respostas para suas dúvidas.</p>
              <Button asChild variant="outline" className="w-full">
                <Link to="/ajuda">Obter ajuda</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
