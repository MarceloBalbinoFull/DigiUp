
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ThumbsUp, Share2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface Video {
  id: number;
  title: string;
  description: string;
  source: string;
  thumbnail: string;
  youtubeId: string;
  fullDescription?: string;
}

// Mock database of videos
const videosData: Video[] = [
  {
    id: 1,
    title: "Como criar uma presença digital para seu negócio",
    description: "Aprenda os passos básicos para criar uma presença online eficaz.",
    fullDescription: "Neste vídeo completo, você aprenderá como estabelecer uma presença digital sólida para seu pequeno negócio. Vamos abordar a criação de perfis em redes sociais, desenvolvimento de um site simples, e estratégias para começar a atrair clientes online sem grandes investimentos.",
    source: "Youtube",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=300&h=200",
    youtubeId: "Lhwbvk5un-Q"
  },
  {
    id: 2,
    title: "Gestão financeira para pequenos negócios",
    description: "Dicas práticas para organizar e controlar as finanças do seu empreendimento.",
    fullDescription: "Aprenda como gerenciar as finanças do seu pequeno negócio de forma eficiente. Este vídeo aborda controle de fluxo de caixa, separação de finanças pessoais e empresariais, precificação e planejamento financeiro básico para empreendedores.",
    source: "Youtube",
    thumbnail: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=300&h=200",
    youtubeId: "vMmFsJNDhIo"
  },
  {
    id: 3,
    title: "Marketing nas redes sociais para empreendedores",
    description: "Estratégias para divulgar seu negócio nas principais redes sociais.",
    fullDescription: "Este tutorial completo ensina como utilizar as principais redes sociais para promover seu negócio. Abordamos estratégias específicas para Instagram, Facebook, WhatsApp Business e TikTok, com foco em conteúdo orgânico e dicas para pequenos investimentos em anúncios.",
    source: "Youtube",
    thumbnail: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&q=80&w=300&h=200",
    youtubeId: "ei1kVzPzdp8"
  },
  {
    id: 4,
    title: "Ferramentas gratuitas para empreendedores",
    description: "Conheça aplicativos e recursos que podem ajudar na gestão do seu negócio.",
    fullDescription: "Neste vídeo, apresentamos diversas ferramentas gratuitas que podem transformar a gestão do seu negócio. Desde aplicativos para controle financeiro, gestão de estoque, design para redes sociais, até plataformas para vendas online, tudo sem custo para começar a utilizar.",
    source: "Youtube",
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=300&h=200",
    youtubeId: "aYKSJLavY-c"
  }
];

const VideoDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [video, setVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulating API call with timeout
    const timer = setTimeout(() => {
      if (id) {
        const foundVideo = videosData.find(v => v.id === parseInt(id));
        setVideo(foundVideo || null);
      }
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [id]);

  if (loading) {
    return (
      <Layout>
        <div className="container max-w-4xl mx-auto px-4 pt-24 pb-16">
          <p className="text-center">Carregando vídeo...</p>
        </div>
      </Layout>
    );
  }

  if (!video) {
    return (
      <Layout>
        <div className="container max-w-4xl mx-auto px-4 pt-24 pb-16">
          <Alert variant="destructive">
            <AlertDescription>
              Vídeo não encontrado. O ID do vídeo solicitado não existe.
            </AlertDescription>
          </Alert>
          <div className="mt-6 text-center">
            <Button asChild>
              <Link to="/videos">Voltar para vídeos</Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container max-w-4xl mx-auto px-4 pt-24 pb-16">
        <div className="mb-6">
          <Button variant="outline" asChild>
            <Link to="/videos" className="flex items-center">
              <ChevronLeft className="mr-1 h-4 w-4" />
              Voltar para vídeos
            </Link>
          </Button>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold mb-3">{video.title}</h1>
        <p className="text-gray-500 mb-6">Fonte: {video.source}</p>

        <div className="aspect-video mb-6 bg-gray-100 rounded-lg overflow-hidden">
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${video.youtubeId}`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        </div>

        <div className="flex items-center justify-between mb-8">
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" className="flex items-center">
              <ThumbsUp className="mr-1 h-4 w-4" />
              Útil
            </Button>
            <Button variant="outline" size="sm" className="flex items-center">
              <Share2 className="mr-1 h-4 w-4" />
              Compartilhar
            </Button>
          </div>
        </div>

        <div className="prose max-w-none">
          <h2 className="text-xl font-semibold mb-4">Descrição</h2>
          <p>{video.fullDescription || video.description}</p>
        </div>

        <div className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Vídeos relacionados</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {videosData
              .filter(v => v.id !== video.id)
              .slice(0, 2)
              .map(relatedVideo => (
                <Link 
                  to={`/videos/${relatedVideo.id}`} 
                  key={relatedVideo.id}
                  className="flex gap-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <img 
                    src={relatedVideo.thumbnail} 
                    alt={relatedVideo.title} 
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div>
                    <h3 className="font-medium line-clamp-2">{relatedVideo.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{relatedVideo.source}</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default VideoDetail;
