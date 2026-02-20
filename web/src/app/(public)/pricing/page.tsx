import { Metadata } from "next";
import { Pricing } from "@/modules/pricing";
import { CreditPackageService } from "@gitassets/core";
import { CreditPackageType } from "@gitassets/packages";

export const metadata: Metadata = {
  title: "Planos e Preços | Git Assets",
  description: "Escolha o pacote de créditos ideal para você.",
};

export default async function PricingPage() {
  const packages = await CreditPackageService.findMany();
  const sortedPackages = packages.sort((a, b) => a.price - b.price);

  return (
    <Pricing.Root>
      <Pricing.Header>
        <Pricing.Title>Escolha seu Pacote</Pricing.Title>
        <Pricing.Description>
          Adquira créditos e desbloqueie templates para seus
          repositórios. Sem assinaturas mensais, pague apenas pelo que usar.
        </Pricing.Description>
      </Pricing.Header>

      <Pricing.Grid>
        {sortedPackages.map((pkg: CreditPackageType, index) => {
          const isFeatured =
            index === sortedPackages.length - 1 || pkg.name.toLowerCase().includes("pro");

          return (
            <Pricing.Card key={pkg.id} featured={isFeatured}>
              <Pricing.CardHeader>
                <Pricing.CardTitle>{pkg.name}</Pricing.CardTitle>
                <div className="text-sm text-muted-foreground mt-2">
                  {pkg.credits} Créditos
                </div>
              </Pricing.CardHeader>

              <Pricing.Content>
                <Pricing.Price
                  value={new Intl.NumberFormat("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  }).format(pkg.price)}
                />

                <Pricing.Features>
                  {/* <Pricing.Feature>Acesso a templates Premium</Pricing.Feature> */}
                  <Pricing.Feature>
                    Créditos vitalícios (não expiram)
                  </Pricing.Feature>
                  <Pricing.Feature>Suporte prioritário</Pricing.Feature>
                  {/* Se tiver features no banco, mapeie aqui: */}
                  {/* {pkg.features?.map(f => <Pricing.Feature key={f}>{f}</Pricing.Feature>)} */}
                </Pricing.Features>
              </Pricing.Content>

              <Pricing.Footer>
                <Pricing.Action featured={isFeatured} packageId={pkg.id}>
                  Comprar Agora
                </Pricing.Action>
              </Pricing.Footer>
            </Pricing.Card>
          );
        })}
      </Pricing.Grid>
    </Pricing.Root>
  );
}
