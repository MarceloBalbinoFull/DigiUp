// src/pages/Help.tsx
import { Layout } from "@/components/Layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HelpCircle, MessageSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Help = () => {
  const navigate = useNavigate();

  // FAQ
  const faqs = [
    {
      question: "Como posso acessar os vídeos tutoriais?",
      answer: "Você pode acessar os vídeos tutoriais clicando na sessão 'Vídeos' no menu principal ou através da categoria específica na página de categorias."
    },
    {
      question: "Os materiais são gratuitos?",
      answer: "Sim, todos os materiais disponibilizados na plataforma DigiUp são gratuitos. Nossa missão é auxiliar empreendedores a desenvolverem seus negócios sem barreiras financeiras."
    },
    {
      question: "Posso baixar os guias para consultar offline?",
      answer: "Sim, todos os guias e manuais podem ser baixados em formato PDF ou Excel para consulta offline sempre que precisar."
    },
    {
      question: "De onde vêm os conteúdos da plataforma?",
      answer: "Os conteúdos são selecionados de fontes confiáveis como Sebrae, Gov.br e Banco do Brasil, além de materiais próprios desenvolvidos pela equipe DigiUp."
    },
    {
      question: "Como posso sugerir novos conteúdos?",
      answer: "Você pode entrar em contato conosco através do formulário na página de 'Contato' ou enviar um e-mail para contato@digiup.com.br com suas sugestões."
    },
    {
      question: "Os certificados dos cursos têm validade?",
      answer: "Os certificados emitidos por parceiros como Sebrae têm validade oficial."
    }
  ];

  return (
    <Layout>
      <div className="container max-w-6xl mx-auto px-4 pt-24 pb-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Ajuda e Suporte</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Encontre respostas para as perguntas mais frequentes e receba ajuda para utilizar a plataforma.
          </p>
        </div>

        {/* Cards principais */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* FAQ */}
          <Card className="p-6 text-center">
            <div className="bg-brand-blue/10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <HelpCircle className="h-8 w-8 text-brand-blue" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Perguntas Frequentes</h3>
            <p className="text-gray-600 mb-4">Consulte nossa lista de perguntas e respostas mais comuns.</p>
            <Button variant="outline" className="w-full" onClick={() => navigate("#faqs")}>
              Explorar FAQ
            </Button>
          </Card>

          {/* Atendimento */}
          <Card className="p-6 text-center">
            <div className="bg-brand-green/10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <MessageSquare className="h-8 w-8 text-brand-green" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Atendimento</h3>
            <p className="text-gray-600 mb-4">Entre em contato com nossa equipe de suporte.</p>
            <Button variant="outline" className="w-full" onClick={() => window.location.href = "mailto:contato@digiup.com.br"}>
              Fale Conosco
            </Button>
          </Card>

          {/* Tutoriais */}
          <Card className="p-6 text-center">
            <div className="bg-brand-yellow/10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <svg className="h-8 w-8 text-brand-yellow" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm-1 16h2v-2h-2v2zm0-4h2V7h-2v7z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Tutoriais</h3>
            <p className="text-gray-600 mb-4">Aprenda a utilizar todos os recursos da plataforma.</p>
            <Button variant="outline" className="w-full" onClick={() => navigate("/videos")}>
              Ver tutoriais
            </Button>
          </Card>
        </div>

        {/* FAQ Accordion */}
        <div id="faqs" className="bg-white rounded-lg shadow-md p-6 mb-12">
          <h2 className="text-2xl font-semibold mb-6">Perguntas Frequentes</h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Mensagem de suporte */}
        <div className="bg-brand-blue/10 p-6 rounded-lg">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-2">Não encontrou o que procurava?</h3>
              <p className="text-gray-600">Nossa equipe está pronta para ajudar você.</p>
            </div>
            <Button
              className="mt-4 md:mt-0 bg-brand-blue hover:bg-blue-600"
              onClick={() => window.location.href = "mailto:contato@digiup.com.br"}
            >
              Enviar mensagem
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Help;