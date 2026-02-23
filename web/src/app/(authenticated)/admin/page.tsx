import Link from "next/link";
import {
  ShoppingBagIcon,
  CoinsIcon,
  ReceiptIcon,
  ArrowRightIcon,
  LayoutIcon,
  ChartLineUpIcon,
  UsersIcon,
  TagIcon,
} from "@phosphor-icons/react/dist/ssr";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const adminModules = [
  {
    title: "Marketplace",
    description:
      "Gerencie os templates de cards. Crie, edite ou remova opções disponíveis para os usuários.",
    href: "/admin/templates",
    icon: LayoutIcon,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "hover:border-blue-500/50",
  },
  {
    title: "Categorias",
    description:
      "Organize seus templates por categorias (ex: Frontend, Backend, Github, etc).",
    href: "/admin/categories",
    icon: TagIcon,
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
    borderColor: "hover:border-pink-500/50",
  },
  {
    title: "Pacotes de Créditos",
    description:
      "Configure os pacotes de créditos (Pricing). Defina quantidades, preços e promoções.",
    href: "/admin/packages",
    icon: CoinsIcon,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    borderColor: "hover:border-yellow-500/50",
  },
  {
    title: "Pagamentos",
    description:
      "Visualize o histórico de transações, status do Mercado Pago e métricas financeiras.",
    href: "/admin/payments",
    icon: ReceiptIcon,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    borderColor: "hover:border-emerald-500/50",
  },
  {
    title: "Usuários",
    description: "Gerencie os usuários da plataforma. Visualize, edite créditos ou remova contas.",
    href: "/admin/users",
    icon: UsersIcon,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    borderColor: "hover:border-orange-500/50",
  },
  {
    title: "Métricas (Em breve)",
    description: "Acompanhe o crescimento de usuários e uso da plataforma.",
    href: "#",
    icon: ChartLineUpIcon,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    borderColor: "hover:border-purple-500/50",
    disabled: true,
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="container mx-auto py-10 px-4 md:px-6">
      <div className="mb-10 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Painel Administrativo
        </h1>
        <p className="text-muted-foreground">
          Selecione um módulo para gerenciar as configurações do Git Assets.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {adminModules.map((module) => (
          <Link
            key={module.title}
            href={module.disabled ? "#" : module.href}
            className={cn(
              "block group h-full outline-none",
              module.disabled &&
                "cursor-not-allowed opacity-60 pointer-events-none",
            )}
          >
            <Card
              className={cn(
                "h-full border-border/50 bg-card transition-all duration-300 hover:shadow-lg",
                module.borderColor, // Cor da borda no hover dinâmica
                "hover:-translate-y-1", // Leve elevação no hover
              )}
            >
              <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                <div className={cn("p-2.5 rounded-xl", module.bgColor)}>
                  <module.icon
                    weight="duotone"
                    className={cn("h-6 w-6", module.color)}
                  />
                </div>
                {/* Seta indicativa no hover */}
                <ArrowRightIcon
                  weight="bold"
                  className="h-5 w-5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                />
              </CardHeader>
              <CardContent className="pt-4">
                <CardTitle className="text-lg font-semibold group-hover:text-foreground transition-colors mb-2">
                  {module.title}
                </CardTitle>
                <CardDescription className="line-clamp-2">
                  {module.description}
                </CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
