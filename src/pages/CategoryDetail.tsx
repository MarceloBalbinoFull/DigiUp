// src/pages/CategoryDetail.tsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Layout } from "@/components/Layout";

// Interfaces
interface Resource {
  name: string;
  url: string;
  description: string;
  color?: string;
}

interface Category {
  title: string;
  description: string;
  resources?: Resource[];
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

const CategoryDetail: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate(); // <-- hook para navegar

  // Categoria não encontrada
  if (!slug || !categories[slug]) {
    return (
      <Layout>
        <p className="p-6">Categoria não encontrada.</p>
        <button
          onClick={() => navigate(-1)} // volta para a página anterior
          className="inline-block mt-4 px-4 py-2 bg-brand-blue text-white rounded hover:bg-blue-600"
        >
          ← Voltar
        </button>
      </Layout>
    );
  }

  const category = categories[slug];

  return (
    <Layout>
      <div className="container mx-auto p-6">
        {/* Botão de voltar */}
        <button
          onClick={() => navigate(-1)} // volta para a página anterior
          className="inline-block mb-6 px-4 py-2 bg-brand-blue text-white rounded hover:bg-blue-600"
        >
          ← Voltar
        </button>

        <h1 className="text-3xl font-bold mb-4">{category.title}</h1>
        <p className="mb-6">{category.description}</p>

        {category.resources && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {category.resources.map((res) => (
              <div
                key={res.name}
                className={`p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow ${res.color}`}
              >
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 font-semibold hover:underline text-lg"
                >
                  {res.name}
                </a>
                <p className="text-gray-700 mt-2">{res.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default CategoryDetail;