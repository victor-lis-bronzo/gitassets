import { Hero } from "@/modules/hero";
import { Button } from "@/components/ui/button";
import { Coins, Github, Palette, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { Features } from "@/modules/features";
import Link from "next/link";
import { FEATURED_CARD_URL } from "@/config/site";

export default async function Home() {
  const processedSvg = await fetch(FEATURED_CARD_URL)
  .then((res) => {
    if (!res.ok) throw new Error(`Featured card: HTTP ${res.status}`);
    return res.text();
  })
  .catch((e) => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 522 220" preserveAspectRatio="xMidYMid meet" width="100%" height="100%" style="margin: auto; display: block;"></svg >`);
  
    const responsiveSvg = processedSvg
    .replace(/width="[^"]*"/, 'width="90%"')
    .replace(/height="[^"]*"/, 'height="90%"')
    .replace(
      "<svg",
      '<svg preserveAspectRatio="xMidYMid meet" style="margin: auto;"',
    );

  return (
    <main>
      <Hero.Root>
        <Hero.Content>
          <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm text-primary w-fit">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
            Novidade v2.0
          </div>

          <Hero.Title>
            Assets visuais para <br />
            <span className="text-primary">devs exigentes.</span>
          </Hero.Title>

          <Hero.Description>
            Compre, venda e descubra assets reutilizáveis para turbinar seu
            perfil do GitHub e documentações. De devs para devs.
          </Hero.Description>

          <Hero.Actions>
            <Button className="bg-primary text-black text-lg h-12 px-8">
              <Link href="/marketplace">Explorar Assets</Link>
            </Button>
            <Button
              variant="outline"
              className="border-gray-700 text-gray-300 hover:bg-white/5 hover:text-white text-lg h-12 w-fit"
            >
              <Link
                href="https://github.com/victor-lis/victor-lis"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-1 w-fit"
              >
                <Github className="h-5 w-5" />
                <span>Ver no GitHub</span>
              </Link>
            </Button>
          </Hero.Actions>
        </Hero.Content>

        <Hero.Visuals className="max-[500px]:hidden">
          <Hero.Card>
            <div
              className={cn(
                "w-full h-full flex items-center justify-center pt-6",
              )}
            >
              <div
                className="w-full h-full"
                dangerouslySetInnerHTML={{ __html: responsiveSvg }}
              />
            </div>
          </Hero.Card>
        </Hero.Visuals>
      </Hero.Root>

      <Features.Root>
        <Features.Header
          title="Ecossistema Completo"
          subtitle="Tudo o que você precisa para destacar seu perfil profissional e projetos."
        />

        <Features.Grid>
          <Features.Card
            icon={Palette}
            title="Editor WYSIWYG"
            description="Personalize cores, fontes e dados em tempo real. Fácil integração com seu GitHub e preview instantâneo."
            href="/profile"
          />

          <Features.Card
            icon={ShoppingBag}
            title="Marketplace Global"
            description="Acesse uma loja de templates repleta de opções. Encontre o design perfeito para o seu stack ou README."
            href="/marketplace"
          />

          <Features.Card
            icon={Coins}
            title="Preços Acessíveis"
            description="Sistema de créditos flexível e de baixo custo pensado para devs. Compre seus assets com facilidade e sem surpresas."
            href="/pricing"
          />
        </Features.Grid>
      </Features.Root>
    </main>
  );
}
