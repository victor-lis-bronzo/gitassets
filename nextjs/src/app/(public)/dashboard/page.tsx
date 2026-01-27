import { Hero } from "@/modules/hero";
import { Button } from "@/components/ui/button";
import { ArrowRight, Github } from "lucide-react";

export default async function Home() {
  const processedSvg = await fetch("https://gitcards.api.victorlisbronzo.me/card/cmjhew7bb00032ajvo8q4vzpw?v=2").then(res => res.text());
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
              <Github className="mr-2 h-5 w-5" />
              Ver no GitHub
            </Button>
          </Hero.Actions>
        </Hero.Content>

        <Hero.Visuals>
          <Hero.Card>
            <div
              className="w-full h-full flex items-center justify-center overflow-hidden rounded-lg [&>svg]:max-w-full [&>svg]:max-h-full"
              dangerouslySetInnerHTML={{ __html: processedSvg }}
            />
            {/* <div className="space-y-3">
              <div className="h-2 w-1/3 bg-gray-700/50 rounded animate-pulse" />
              <div className="h-32 w-full bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-md border border-white/5 flex items-center justify-center">
                <span className="text-primary font-mono text-xs">
                  git-cards-preview.png
                </span>
              </div>
              <div className="space-y-2">
                <div className="h-2 w-full bg-gray-800 rounded" />
                <div className="h-2 w-5/6 bg-gray-800 rounded" />
              </div>
            </div> */}
          </Hero.Card>
        </Hero.Visuals>
      </Hero.Root>
    </main>
  );
}
