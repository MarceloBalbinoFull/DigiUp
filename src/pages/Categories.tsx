// src/pages/Categories.tsx
import { Layout } from "@/components/Layout";
import CategoryCard from "@/components/CategoryCard";
import { BookOpen, TrendingUp, BarChart3, Wrench, Video, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import React from "react";

interface Resource {
  name: string;
  url: string;
  description: string;
  color: string;
}

interface Category {
  title: string;
  description: string;
  resources: Resource[];
}

// Categorias
const categories: Record<string, Category> = {
  marketing: {
    title: "Marketing Digital",
    description: "Estratégias para divulgar seu negócio online e atrair mais clientes.",
    resources: [
      { name: "Google Ads", url: "https://ads.google.com/intl/pt-BR_br/home/", description: "Plataforma para criar anúncios online e atrair clientes.", color: "bg-blue-100" },
      { name: "Facebook Ads", url: "https://www.facebook.com/business/ads", description: "Crie anúncios segmentados no Facebook e Instagram.", color: "bg-blue-200" },
      { name: "Canva", url: "https://www.canva.com/", description: "Crie posts, banners e materiais visuais para redes sociais.", color: "bg-pink-100" },
      { name: "HubSpot Marketing", url: "https://br.hubspot.com/products/marketing", description: "Ferramenta de automação de marketing e CRM.", color: "bg-orange-100" },
      { name: "Mailchimp", url: "https://mailchimp.com/pt-br/", description: "Envie newsletters e e-mails marketing de forma profissional.", color: "bg-yellow-100" }
    ]
  },
  financas: {
    title: "Finanças",
    description: "Gestão financeira, precificação e controle de caixa para seu negócio.",
    resources: [
      { name: "Conta PJ Banco do Brasil", url: "https://www.bb.com.br/site/pro-seu-negocio/contas/conta-pj-digital/", description: "Gerencie suas finanças empresariais com conta PJ segura.", color: "bg-blue-50" },
      { name: "SEBRAE Finanças", url: "https://sebrae.com.br/sites/PortalSebrae/Busca?q=finan%C3%A7as", description: "Guia e ferramentas de finanças para pequenos negócios.", color: "bg-green-50" },
      { name: "Guia de Planejamento Financeiro", url: "https://sebrae.com.br/Sebrae/Portal%20Sebrae/Arquivos/ebook_guia_de_planejamento_financeiro.pdf", description: "Guia oficial do Sebrae sobre planejamento financeiro.", color: "bg-gray-100" },
      { name: "Banco do Brasil – Educação Financeira", url: "https://www.bb.com.br/site/pra-voce/educacao-financeira/", description: "Site oficial BB sobre finanças pessoais e empresariais.", color: "bg-purple-50" }
    ]
  },
  gestao: {
    title: "Gestão",
    description: "Técnicas para organizar e administrar seu empreendimento com eficiência.",
    resources: [
      { name: "SEBRAE – Gestão Empresarial", url: "https://sebrae.com.br/sites/PortalSebrae/Busca?q=gest%C3%A3o%20empresarial", description: "Conteúdos para melhorar processos, liderança e planejamento.", color: "bg-purple-100" },
      { name: "Trello", url: "https://trello.com/", description: "Organize projetos e tarefas com quadros visuais.", color: "bg-blue-50" },
      { name: "Notion", url: "https://www.notion.so/product?fredir=1", description: "Gerencie projetos, notas e bancos de dados de forma organizada.", color: "bg-purple-50" },
      { name: "Asana", url: "https://asana.com/pt", description: "Ferramenta de gestão de tarefas e projetos em equipe.", color: "bg-orange-50" }
    ]
  },
  ferramentas: {
    title: "Ferramentas",
    description: "Aplicativos e recursos digitais para otimizar seus processos.",
    resources: [
      { name: "Google Meu Negócio", url: "https://www.google.com/intl/pt-BR_br/business/", description: "Permite que sua empresa apareça no Google e no Maps.", color: "bg-red-100" },
      { name: "Google Agenda", url: "https://www.google.com/intl/pt-BR/calendar/", description: "Organize compromissos, reuniões e tarefas do dia a dia.", color: "bg-blue-100" },
      { name: "HubSpot", url: "https://br.hubspot.com/", description: "CRM e automação de marketing para gerenciar clientes e vendas.", color: "bg-orange-100" },
      { name: "Evernote", url: "https://evernote.com/intl/pt-br", description: "Aplicativo para organizar notas, ideias e tarefas.", color: "bg-green-100" },
      { name: "Trello", url: "https://trello.com/", description: "Gerencie projetos e organize tarefas com quadros visuais.", color: "bg-blue-50" },
      { name: "Notion", url: "https://www.notion.so/product?fredir=1", description: "Auxilia você a criar notas, bancos de dados e gerenciar projetos.", color: "bg-purple-100" },
      { name: "Mailchimp", url: "https://mailchimp.com/pt-br/", description: "Envie newsletters e campanhas de e-mail marketing.", color: "bg-yellow-100" },
      { name: "WhatsApp Business", url: "https://www.whatsapp.com/business", description: "Converse com clientes e organize contatos comerciais.", color: "bg-green-50" },
      { name: "Microsoft 365", url: "https://www.microsoft.com/pt-br/microsoft-365", description: "Pacote de aplicativos para escritório e produtividade.", color: "bg-blue-200" },
      { name: "Google Workspace", url: "https://workspace.google.com/intl/pt-BR/", description: "Conjunto de ferramentas de produtividade online do Google.", color: "bg-red-50" },
      { name: "Slack", url: "https://slack.com/intl/pt-br/", description: "Plataforma de comunicação e colaboração para equipes.", color: "bg-purple-50" },
      { name: "Canva", url: "https://www.canva.com/", description: "Crie designs gráficos para redes sociais, apresentações e materiais visuais.", color: "bg-pink-100" },
      { name: "Dropbox", url: "https://www.dropbox.com/pt_BR/", description: "Armazenamento e compartilhamento de arquivos na nuvem.", color: "bg-blue-50" },
      { name: "Google Drive", url: "https://www.google.com/intl/pt-br/drive/", description: "Armazene, organize e compartilhe arquivos online.", color: "bg-green-100" },
      { name: "DocuSign", url: "https://www.docusign.com.br/", description: "Assine documentos digitalmente de forma segura.", color: "bg-yellow-50" },
      { name: "MarketUP", url: "https://marketup.com/", description: "Software de gestão empresarial completo para pequenas empresas.", color: "bg-orange-50" }
    ]
  }
};

const Categories: React.FC = () => {
  return (
    <Layout>
      <div className="container max-w-6xl mx-auto px-4 pt-24 pb-16">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Categorias de Aprendizado</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Escolha uma categoria para acessar conteúdos educativos que ajudarão a impulsionar seu negócio.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {Object.entries(categories).map(([slug, cat]) => (
            <CategoryCard
              key={slug}
              icon={slug === "ferramentas" ? Wrench :
                    slug === "marketing" ? TrendingUp :
                    slug === "financas" ? BarChart3 :
                    slug === "gestao" ? BookOpen :
                    FileText
              }
              title={cat.title}
              description={cat.description}
              href={`/categorias/${slug}`}
              color={slug === "ferramentas" ? "bg-brand-orange/10" :
                     slug === "marketing" ? "bg-brand-blue/10" :
                     slug === "financas" ? "bg-brand-green/10" :
                     slug === "gestao" ? "bg-brand-purple/10" :
                     "bg-gray-100"
              }
              iconColor={slug === "ferramentas" ? "text-brand-orange" :
                         slug === "marketing" ? "text-brand-blue" :
                         slug === "financas" ? "text-brand-green" :
                         slug === "gestao" ? "text-brand-purple" :
                         "text-gray-900"
              }
            />
          ))}
        </div>

        <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-2">Precisa de ajuda?</h3>
              <p className="text-gray-600">Confira nossas dicas rápidas e perguntas frequentes.</p>
            </div>
            <Button asChild className="mt-4 md:mt-0 bg-brand-blue hover:bg-blue-600">
              <Link to="/ajuda">Ver perguntas frequentes</Link>
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Categories;