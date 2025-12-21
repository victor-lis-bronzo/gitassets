"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, Library, Package } from "lucide-react";
import Link from "next/link";

const adminRoutes = [
    {
        path: "/admin/payments",
        title: "Payments Management",
        icon: <CreditCard className="w-8 h-8 text-blue-400" />,
    },
    {
        path: "/admin/card-templates",
        title: "Card Templates Management",
        icon: <Library className="w-8 h-8 text-purple-400" />,
    },
    // {
    //     path: "/admin/credit-packages",
    //     title: "Credit Packages Management",
    //     icon: <Package className="w-8 h-8 text-green-400" />,
    // }
]

export default function AdminPage() {
    return (
        <div className="min-h-screen bg-[#0B1121] text-gray-100 font-sans selection:bg-blue-500/30 flex flex-col items-center justify-center pb-32">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-white">Welcome Admin!</h1>
                <p className="text-gray-400 mt-2">Select a module to manage</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
                {adminRoutes.map((route) => (
                    <Link href={route.path} key={route.path}>
                        <Card className="bg-gray-900 border-gray-800 text-white hover:border-blue-500/50 transition-all transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-900/20 cursor-pointer h-full flex flex-col">
                            <CardHeader className="flex-row items-center gap-4 space-y-0">
                                <div className="p-3 bg-gray-800 rounded-lg">
                                    {route.icon}
                                </div>
                                <CardTitle className="text-lg text-white">
                                    {route.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <p className="text-sm text-gray-400">
                                    Click here to manage {route.title.toLowerCase().replace(" management", "")}.
                                </p>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
}
