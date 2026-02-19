import { Icon } from "@phosphor-icons/react";
import { 
  CoinsIcon, 
  ShoppingCartIcon, 
  UserIcon, 
  PencilSimpleIcon, 
  ShareNetworkIcon 
} from "@phosphor-icons/react/ssr";

export type StepType ={
    id: string;
    icon: Icon;
    title: string;
    description: string;
    image: string;
    color: string;
}

export const STEPS = [
  {
    id: "credits",
    icon: CoinsIcon,
    title: "1. Adquira Créditos",
    description:
      "Tudo começa com créditos. Para sustentar a plataforma e gerar cards de alta qualidade, você adquire pacotes de créditos de forma simples e segura.",
    image: "/assets/docs/pricing.png",
    color: "bg-yellow-500/10 text-yellow-500",
  },
  {
    id: "marketplace",
    icon: ShoppingCartIcon,
    title: "2. Escolha seu Template",
    description:
      "Navegue pelo Marketplace e encontre o design perfeito para o seu projeto. Existem diversos estilos, do minimalista ao cyberpunk.",
    image: "/assets/docs/marketplace.png",
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    id: "profile",
    icon: UserIcon,
    title: "3. Acesse seu Perfil",
    description:
      "Todos os seus cards adquiridos ficam organizados na aba 'Meus Cards' dentro do seu perfil. É sua biblioteca pessoal de designs.",
    image: "/assets/docs/hover.png",
    color: "bg-emerald-500/10 text-emerald-500",
  },
  {
    id: "edit",
    icon: PencilSimpleIcon,
    title: "4. Edite e Personalize",
    description:
      "Passe o mouse sobre qualquer card para ver as ações rápidas. Clique em 'Editar' para ajustar cores, textos e dados do repositório em tempo real.",
    image: "/assets/docs/editor.png",
    color: "bg-purple-500/10 text-purple-500",
  },
  {
    id: "share",
    icon: ShareNetworkIcon,
    title: "5. Compartilhe com o Mundo",
    description:
      "Pronto! Copie o link ou o código Markdown e cole no seu README do GitHub. Seu projeto agora tem uma apresentação profissional.",
    image: "/assets/docs/share.png",
    color: "bg-pink-500/10 text-pink-500",
  },
];
