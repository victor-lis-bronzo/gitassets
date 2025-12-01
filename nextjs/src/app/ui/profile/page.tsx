import Link from "next/link";
import {
  User as UserIcon,
  Mail,
  Calendar,
  CreditCard,
  Settings,
  LogOut,
  LayoutTemplate,
  Package,
  History,
  Box,
  ShoppingCart,
  Search,
  Menu,
  ShieldCheck,
  Edit2
} from "lucide-react";

// Shadcn Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// ----------------------------------------------------------------------
// TYPES & MOCK DATA (Alinhados com models/user.prisma)
// ----------------------------------------------------------------------

// Tipo simulando o User com as relations (counts e listas recentes)
type UserProfile = {
  id: string;
  name: string | null;
  email: string;
  createdAt: Date;
  // Relations (Simuladas)
  stats: {
    totalCards: number;      // cards[]
    totalTemplates: number;  // cardTemplates[]
    totalSpent: number;      // sum of payments[]
  };
  recentPayments: {
    id: string;
    amount: number;
    status: "APPROVED" | "PENDING" | "REJECTED";
    date: string;
    item: string;
  }[];
};

const mockUser: UserProfile = {
  id: "cuid-user-123",
  name: "Victor Lis",
  email: "victor@example.com",
  createdAt: new Date("2024-02-10"),
  stats: {
    totalCards: 12,
    totalTemplates: 2,
    totalSpent: 145.50,
  },
  recentPayments: [
    { id: "pay-1", amount: 10.00, status: "APPROVED", date: "2024-11-20", item: "Minimalist Profile Card" },
    { id: "pay-2", amount: 25.00, status: "APPROVED", date: "2024-11-15", item: "Dev Logos Icon Pack" },
    { id: "pay-3", amount: 15.00, status: "PENDING", date: "2024-11-10", item: "Glassmorphism Readme" },
  ]
};

export default function ProfilePage() {
  // Formata a data de criação
  const memberSince = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(mockUser.createdAt);

  // Iniciais para o Avatar
  const initials = mockUser.name
    ? mockUser.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
    : "U";

  return (
    <div className="min-h-screen bg-[#0B1121] text-gray-100 font-sans selection:bg-blue-500/30 flex flex-col">

      {/* 1. Header (Reutilizado para consistência) */}
      <header className="sticky top-0 left-0 right-0 z-50 bg-[#0B1121]/80 backdrop-blur-md border-b border-gray-800">
        <div className="container mx-auto px-6 h-16 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 cursor-pointer group">
            <div className="bg-blue-600 p-1.5 rounded-lg group-hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/20">
              <Box className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight group-hover:text-blue-100 transition-colors">
              GitCards
            </h1>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <Button variant="ghost" className="text-gray-300 hover:text-white hover:bg-gray-800/50">
              <Link href="/ui/marketplace">Marketplace</Link>
            </Button>
            <Button variant="ghost" className="text-gray-300 hover:text-white hover:bg-gray-800/50">
              <Link href="/ui/customize">Customizer</Link>
            </Button>
          </nav>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 pr-4 border-r border-gray-800 mr-2">
              <span className="text-sm font-medium text-white">{mockUser.name}</span>
              <Avatar className="h-8 w-8 border border-gray-700">
                <AvatarImage src="" />
                <AvatarFallback className="bg-blue-600 text-white text-xs">{initials}</AvatarFallback>
              </Avatar>
            </div>
            <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white hover:bg-red-500/10 hover:text-red-400">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* 2. Main Content */}
      <main className="flex-1 container mx-auto px-6 py-10">

        <div className="flex flex-col lg:flex-row gap-8">

          {/* COLUNA ESQUERDA: Perfil do Usuário */}
          <aside className="w-full lg:w-80 flex-shrink-0 space-y-6">

            {/* Card Principal do Usuário */}
            <Card className="bg-[#0F1629] border-gray-800 overflow-hidden relative">
              <div className="h-24 bg-gradient-to-r from-blue-600/20 to-purple-600/20 w-full absolute top-0 left-0 z-0"></div>

              <CardContent className="pt-12 relative z-10 flex flex-col items-center text-center pb-8">
                <div className="relative mb-4">
                  <Avatar className="h-24 w-24 border-4 border-[#0F1629] shadow-xl">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-blue-600 text-white text-2xl font-bold">{initials}</AvatarFallback>
                  </Avatar>
                  <button className="absolute bottom-0 right-0 bg-gray-800 p-1.5 rounded-full border border-gray-700 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors">
                    <Edit2 className="w-3 h-3" />
                  </button>
                </div>

                <h2 className="text-xl font-bold text-white mb-1">{mockUser.name}</h2>
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
                  <Mail className="w-3.5 h-3.5" />
                  {mockUser.email}
                </div>

                <div className="w-full space-y-4">
                  <div className="flex items-center justify-between text-sm py-2 border-b border-gray-800">
                    <span className="text-gray-400 flex items-center gap-2">
                      <Calendar className="w-4 h-4" /> Member since
                    </span>
                    <span className="text-gray-200">{memberSince}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm py-2 border-b border-gray-800">
                    <span className="text-gray-400 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4" /> Account Status
                    </span>
                    <Badge variant="outline" className="border-green-500/30 text-green-400 bg-green-500/10">Active</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Menu Lateral de Configurações */}
            <nav className="space-y-1">
              <Button variant="ghost" className="w-full justify-start text-gray-300 hover:text-white hover:bg-gray-800/50 h-10">
                <UserIcon className="w-4 h-4 mr-3" /> Personal Info
              </Button>
              <Button variant="ghost" className="w-full justify-start text-gray-300 hover:text-white hover:bg-gray-800/50 h-10">
                <CreditCard className="w-4 h-4 mr-3" /> Billing & Payments
              </Button>
              <Button variant="ghost" className="w-full justify-start text-gray-300 hover:text-white hover:bg-gray-800/50 h-10">
                <Settings className="w-4 h-4 mr-3" /> Preferences
              </Button>
            </nav>
          </aside>

          {/* COLUNA DIREITA: Stats e Abas */}
          <div className="flex-1 space-y-6">

            {/* Cards de Estatísticas (Stats Grid) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-[#0F1629] border-gray-800 hover:border-gray-700 transition-colors">
                <CardHeader className="pb-2">
                  <CardDescription className="text-gray-400 text-xs uppercase font-bold tracking-wider">Total Cards</CardDescription>
                  <CardTitle className="text-2xl font-bold text-white flex items-center gap-2">
                    <LayoutTemplate className="w-5 h-5 text-blue-500" />
                    {mockUser.stats.totalCards}
                  </CardTitle>
                </CardHeader>
              </Card>
              <Card className="bg-[#0F1629] border-gray-800 hover:border-gray-700 transition-colors">
                <CardHeader className="pb-2">
                  <CardDescription className="text-gray-400 text-xs uppercase font-bold tracking-wider">Templates Created</CardDescription>
                  <CardTitle className="text-2xl font-bold text-white flex items-center gap-2">
                    <Package className="w-5 h-5 text-purple-500" />
                    {mockUser.stats.totalTemplates}
                  </CardTitle>
                </CardHeader>
              </Card>
              <Card className="bg-[#0F1629] border-gray-800 hover:border-gray-700 transition-colors">
                <CardHeader className="pb-2">
                  <CardDescription className="text-gray-400 text-xs uppercase font-bold tracking-wider">Total Spent</CardDescription>
                  <CardTitle className="text-2xl font-bold text-white flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-green-500" />
                    ${mockUser.stats.totalSpent.toFixed(2)}
                  </CardTitle>
                </CardHeader>
              </Card>
            </div>

            {/* Abas de Conteúdo */}
            <Tabs defaultValue="history" className="w-full">
              <TabsList className="bg-gray-900 border border-gray-800 w-full justify-start h-auto p-1 rounded-lg">
                <TabsTrigger value="history" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white text-gray-400 px-6 py-2.5">
                  <History className="w-4 h-4 mr-2" /> Purchase History
                </TabsTrigger>
                <TabsTrigger value="security" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white text-gray-400 px-6 py-2.5">
                  <ShieldCheck className="w-4 h-4 mr-2" /> Security
                </TabsTrigger>
              </TabsList>

              <div className="mt-6">
                <TabsContent value="history" className="m-0">
                  <Card className="bg-[#0F1629] border-gray-800">
                    <CardHeader>
                      <CardTitle className="text-lg text-white">Recent Payments</CardTitle>
                      <CardDescription className="text-gray-400">View your transaction history.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-1">
                        {mockUser.recentPayments.map((payment, index) => (
                          <div key={payment.id} className="flex items-center justify-between py-4 border-b border-gray-800 last:border-0 last:pb-0">
                            <div className="flex items-center gap-4">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${payment.status === 'APPROVED' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'
                                }`}>
                                <CreditCard className="w-5 h-5" />
                              </div>
                              <div>
                                <p className="text-sm font-medium text-white">{payment.item}</p>
                                <p className="text-xs text-gray-500">{new Date(payment.date).toLocaleDateString()}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-bold text-white">${payment.amount.toFixed(2)}</p>
                              <Badge variant="outline" className={`mt-1 text-[10px] h-5 px-2 ${payment.status === 'APPROVED'
                                  ? 'border-green-500/20 text-green-400'
                                  : 'border-yellow-500/20 text-yellow-400'
                                }`}>
                                {payment.status}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter className="border-t border-gray-800 bg-gray-900/30 p-4">
                      <Button variant="ghost" size="sm" className="w-full text-gray-400 hover:text-white">
                        View All Transactions
                      </Button>
                    </CardFooter>
                  </Card>
                </TabsContent>

                <TabsContent value="security" className="m-0">
                  <Card className="bg-[#0F1629] border-gray-800">
                    <CardHeader>
                      <CardTitle className="text-lg text-white">Account Security</CardTitle>
                      <CardDescription className="text-gray-400">Manage your password and account access.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Email Address</label>
                        <div className="flex gap-4">
                          <Input value={mockUser.email} disabled className="bg-gray-900 border-gray-700 text-gray-400" />
                          <Button variant="outline" className="border-gray-700 text-gray-300">Update</Button>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Password</label>
                        <div className="flex gap-4">
                          <Input type="password" value="********" disabled className="bg-gray-900 border-gray-700 text-gray-400" />
                          <Button variant="outline" className="border-gray-700 text-gray-300">Change</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </div>
            </Tabs>

          </div>
        </div>
      </main>
    </div>
  );
}