
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Play } from "lucide-react";
import { Link } from "react-router-dom";

const Videos = () => {
  const videos = [
    {
      id: 1,
      title: "Como criar uma presença digital para seu negócio",
      description: "Aprenda os passos básicos para criar uma presença online eficaz.",
      source: "Youtube",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=300&h=200",
      youtubeId: "Lhwbvk5un-Q"
    },
    {
      id: 2,
      title: "Gestão financeira para pequenos negócios",
      description: "Dicas práticas para organizar e controlar as finanças do seu empreendimento.",
      source: "Youtube",
      thumbnail: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=300&h=200",
      youtubeId: "vMmFsJNDhIo"
    },
    {
      id: 3,
      title: "Marketing nas redes sociais para empreendedores",
      description: "Estratégias para divulgar seu negócio nas principais redes sociais.",
      source: "Youtube",
      thumbnail: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&q=80&w=300&h=200",
      youtubeId: "ei1kVzPzdp8"
    },
    {
      id: 4,
      title: "Ferramentas gratuitas para empreendedores",
      description: "Conheça aplicativos e recursos que podem ajudar na gestão do seu negócio.",
      source: "Youtube",
      thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=300&h=200",
      youtubeId: "aYKSJLavY-c"
    }
  ];

  return (
    <Layout>
      <div className="container max-w-6xl mx-auto px-4 pt-24 pb-16">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Vídeos Tutoriais</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Aprenda com vídeos educativos sobre marketing, gestão financeira, redes sociais e mais.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {videos.map((video) => (
            <Card key={video.id} className="overflow-hidden">
              <div className="relative">
                <img 
                  src={video.thumbnail} 
                  alt={video.title} 
                  className="w-full h-48 object-cover"
                />
                <Link to={`/videos/${video.id}`} className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-black bg-opacity-50 rounded-full p-4 hover:bg-opacity-70 transition-all">
                    <Play className="h-10 w-10 text-white" />
                  </div>
                </Link>
              </div>
              <CardHeader>
                <CardTitle>{video.title}</CardTitle>
                <CardDescription>Fonte: {video.source}</CardDescription>
              </CardHeader>
              <CardContent>
                <p>{video.description}</p>
              </CardContent>
              <CardFooter>
                <Button asChild className="bg-brand-blue hover:bg-blue-600 w-full">
                  <Link to={`/videos/${video.id}`}>
                    Assistir vídeo
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        <div className="text-center">
          <Button asChild variant="outline">
            <Link to="/categorias">Ver todas as categorias</Link>
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default Videos;
