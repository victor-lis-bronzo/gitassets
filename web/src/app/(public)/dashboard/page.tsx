import { Hero } from "@/modules/hero";
import { Button } from "@/components/ui/button";
import { Github } from "lucide-react";
import { cn } from "@/lib/utils";

export default async function Home() {
  const processedSvg = await fetch(
    "https://gitcards.api.victorlisbronzo.me/card/cmjhew7bb00032ajvo8q4vzpw?v=2",
  ).then((res) => res.text());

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
              Explorar Assets
            </Button>
            <Button
              variant="outline"
              className="border-gray-700 text-gray-300 hover:bg-white/5 hover:text-white text-lg h-12 px-8"
            >
              <Github className="ml-2 h-5 w-5" />
              <span className="mr-2">Ver no GitHub</span>
            </Button>
          </Hero.Actions>
        </Hero.Content>

        <Hero.Visuals className="max-[400px]:hidden">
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
    </main>
  );
}
