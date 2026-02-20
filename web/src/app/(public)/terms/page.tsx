import { cn } from "@/lib/utils";

export default function TermsPage({ className }: { className?: string }) {
  return (
    <section className={cn("bg-background py-12 md:py-24", className)}>
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="space-y-4 mb-12 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight lg:text-5xl">
            Termos de Uso e Responsabilidade
          </h1>
          <p className="text-muted-foreground text-lg">
            Última atualização: {new Date().toLocaleDateString("pt-BR")}
          </p>
        </div>

        <div className="space-y-12 text-foreground/90 font-sans leading-relaxed">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">1. Natureza do Projeto</h2>
            <p>
              O <strong>Git Assets</strong> é um projeto de natureza pessoal e educacional, desenvolvido com o objetivo principal de aprimorar habilidades técnicas em desenvolvimento de software, DevOps e arquitetura de sistemas.
            </p>
            <p>
              Embora nos esforcemos para manter a plataforma funcional e útil para a comunidade, ela deve ser considerada um software em estágio <strong>"BETA PERPÉTUO"</strong>. Isso significa que funcionalidades podem mudar, quebrar ou serem removidas sem aviso prévio.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">2. Disponibilidade e Continuidade</h2>
            <p>
              Não garantimos que o serviço estará disponível ininterruptamente (SLA). O projeto pode sofrer pausas, manutenções não agendadas ou até mesmo ser <strong>descontinuado definitivamente</strong> a qualquer momento, caso os custos de manutenção se tornem inviáveis ou o interesse no desenvolvimento cesse.
            </p>
            <div className="bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-lg">
              <p className="text-yellow-500 text-sm font-medium">
                ⚠️ Ao utilizar o Git Assets, você reconhece que este serviço não deve ser utilizado como dependência crítica para negócios ou sistemas vitais.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">3. Política de Créditos e Apoio</h2>
            <p>
              A aquisição de "Créditos" dentro da plataforma funciona como uma forma de apoio financeiro ao projeto, permitindo que você desbloqueie funcionalidades específicas (como templates premium ou geração de cards).
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>
                Todo o valor arrecadado é preferencialmente reinvestido na manutenção da infraestrutura (servidores, domínios, banco de dados).
              </li>
              <li>
                <strong>A compra de créditos não constitui uma garantia de estabilidade futura.</strong> O apoio financeiro ajuda a manter o servidor ligado, mas não obriga o desenvolvedor a manter o projeto ativo indefinidamente.
              </li>
              <li>
                Em caso de descontinuação do projeto, não haverá reembolso de créditos não utilizados, visto que os valores já terão sido consumidos pelos custos operacionais passados.
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">4. Limitação de Responsabilidade</h2>
            <p>
              O serviço é fornecido "no estado em que se encontra" ("as is"), sem garantias de qualquer tipo, expressas ou implícitas. Em nenhuma circunstância o(s) desenvolvedor(es) do Git Assets serão responsáveis por quaisquer danos diretos, indiretos, incidentais ou consequenciais resultantes do uso ou da incapacidade de usar o serviço.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">5. Dados e Privacidade</h2>
            <p>
              Coletamos apenas os dados estritamente necessários para o funcionamento da aplicação. Não vendemos seus dados. Se o projeto for encerrado, seus dados pessoais serão apagados de nossos bancos de dados.
            </p>
          </div>

          <div className="pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Ao continuar a usar o Git Assets, você concorda automaticamente com estes termos. Se tiver dúvidas, entre em contato através do email: victorlisbronzo1@gmail.com.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}