import { createFileRoute } from "@tanstack/react-router";
import { container, externalLink, eyebrow } from "@/components/site/styles";
import { site } from "@/content/site";

const title = "Política de Privacidade | José Roberto Rodrigues Junior — Advocacia";
const description =
  "Como este site trata dados pessoais, em conformidade com a Lei Geral de Proteção de Dados (LGPD).";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

const link = "text-primary underline decoration-gold-line underline-offset-4 hover:text-gold-bright";

function PrivacyPage() {
  return (
    <section className="pb-20 pt-32 sm:pt-40 lg:pb-28">
      <div className={`${container} max-w-3xl`}>
        <p className={eyebrow}>Privacidade e proteção de dados</p>
        <h1 className="mt-5 text-4xl uppercase leading-[1.1] tracking-[0.05em] text-foreground sm:text-5xl">
          Política de Privacidade
        </h1>
        <p className="mt-5 text-sm text-muted-foreground">Última atualização: dezembro de 2026.</p>

        <div className="mt-12 space-y-10 text-[0.98rem] leading-[1.8] text-silver [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:text-foreground [&_p+p]:mt-4">
          <div>
            <h2>1. Responsável pelo site</h2>
            <p>
              Este site é mantido por {site.name} — {site.practice}, com escritório
              na {site.addressLines.join(", ")}. Esta política descreve como os dados pessoais são
              tratados, em conformidade com a Lei nº 13.709/2018 (Lei Geral de Proteção de Dados —
              LGPD).
            </p>
          </div>
          <div>
            <h2>2. Dados coletados</h2>
            <p>
              Este site tem caráter informativo e não possui formulários, cadastro ou área
              restrita. Nenhuma informação sobre casos ou processos é solicitada ou armazenada por
              meio do site.
            </p>
            <p>
              Como em qualquer página da internet, dados técnicos de navegação, como endereço IP,
              tipo de dispositivo e navegador, podem ser registrados pelo serviço de hospedagem
              para fins de segurança e funcionamento.
            </p>
          </div>
          <div>
            <h2>3. Contato pelos canais oficiais</h2>
            <p>
              O contato é realizado pelo WhatsApp, pelo Instagram e por e-mail, serviços de
              terceiros com políticas de privacidade próprias. Ao iniciar uma conversa, você compartilha os
              dados que decidir informar, utilizados exclusivamente para responder à sua
              solicitação.
            </p>
            <p>
              Recomenda-se não enviar documentos ou detalhes confidenciais antes de uma orientação
              do advogado. As comunicações entre advogado e cliente são protegidas pelo sigilo
              profissional.
            </p>
          </div>
          <div>
            <h2>4. Serviços de terceiros</h2>
            <p>
              O site exibe um mapa do Google Maps e utiliza fontes do Google Fonts. Ao carregar
              esses recursos, o Google pode receber dados técnicos de navegação, conforme a sua
              própria política de privacidade.
            </p>
            <p>
              Caso ferramentas de medição de audiência venham a ser adotadas, esta política será
              atualizada e o consentimento será solicitado quando exigido pela legislação.
            </p>
          </div>
          <div>
            <h2>5. Direitos do titular</h2>
            <p>
              Nos termos da LGPD, você pode solicitar a confirmação da existência de tratamento, o
              acesso, a correção e a eliminação de seus dados pessoais, entre outros direitos
              previstos em lei.
            </p>
          </div>
          <div>
            <h2>6. Contato sobre privacidade</h2>
            <p>
              Solicitações relacionadas a dados pessoais podem ser encaminhadas pelo{" "}
              <a href={site.whatsappUrl} {...externalLink} className={link}>
                WhatsApp {site.phoneDisplay}
              </a>{" "}
              ou pelo e-mail{" "}
              <a href={site.emailUrl} className={`${link} break-all`}>
                {site.email}
              </a>
              .
            </p>
          </div>
          <div>
            <h2>7. Caráter informativo</h2>
            <p>
              O conteúdo deste site possui caráter informativo e não substitui uma análise
              jurídica individualizada.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
