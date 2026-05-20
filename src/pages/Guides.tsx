import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download } from "lucide-react";

const Guides = () => {
const guides = [
  {
    id: 1,
    title: "Guia de Planejamento Financeiro",
    description: "Guia oficial com orientações práticas para organizar suas finanças empresariais.",
    source: "Gov.br",
    fileType: "PDF",
    fileSize: "6 MB", // aproximado
    url: "https://www.gov.br/investidor/pt-br/educacional/publicacoes-educacionais/guias/guia-de-planejamento-financeiro"
  },
  {
    id: 2,
    title: "Guia de Gestão Financeira para Pequenos Negócios",
    description: "E-book com dicas e ferramentas para pequenas empresas, disponível pelo Sebrae.",
    source: "Sebrae",
    fileType: "PDF",
    fileSize: "650 KB",
    url: "https://to.lojavirtualsebrae.com.br/loja/biblioteca-digital/77-gestao-financeira-para-pequenos-negocios"
  },
  {
    id: 3,
    title: "Cartilha de Educação Financeira",
    description: "Cartilhas práticas com orientações gerais para finanças e planejamento.",
    source: "Banco do Nordeste",
    fileType: "PDF/ODS",
    fileSize: "variado",
    url: "https://bnb.gov.br/educacao-financeira/cartilhas"
  },
  {
    id: 4,
    title: "Guia Prático de Transformação Digital",
    description: "Guia prático com foco em iniciativas de transformação digital e uso de ferramentas.",
    source: "Gov.br",
    fileType: "PDF",
    fileSize: "516 KB",
    url: "https://www.gov.br/governodigital/pt-br/estrategias-e-governanca-digital/transformacao-digital/ferramentas/GuiaPrtico_ModelodeCustosdeServiosPblicos.pdf/view"
  }
];

  return (
    <Layout>
      <div className="container max-w-6xl mx-auto px-4 pt-24 pb-16">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Guias e Manuais</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Acesse documentos e guias práticos para ajudar no desenvolvimento do seu negócio.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {guides.map((guide) => (
            <Card key={guide.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{guide.title}</CardTitle>
                    <CardDescription>Fonte: {guide.source}</CardDescription>
                  </div>
                  <div className="bg-gray-100 p-3 rounded-lg">
                    <FileText className="h-6 w-6 text-brand-blue" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p>{guide.description}</p>
                <div className="mt-4 flex items-center text-sm text-gray-500">
                  <span>{guide.fileType}</span>
                  <span className="mx-2">•</span>
                  <span>{guide.fileSize}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  asChild
                  className="bg-brand-blue hover:bg-blue-600 w-full"
                >
                  <a
                    href={guide.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Baixar material
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        <div className="text-center">
          <Button asChild variant="outline">
            <a href="/categorias">Ver todas as categorias</a>
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default Guides;