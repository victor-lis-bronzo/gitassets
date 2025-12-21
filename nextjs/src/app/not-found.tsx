"use client";

import Link from "next/link";
import { ArrowRight, Frown } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0B1121] text-gray-100 p-6">
      <div className="text-center animate-fade-in-up">
        <Frown className="w-24 h-24 text-blue-500 mx-auto mb-6 drop-shadow-lg" />
        <h1 className="text-6xl font-extrabold text-white mb-4 tracking-tight">
          404 - Not Found
        </h1>
        <p className="text-xl text-gray-300 mb-8 max-w-md mx-auto">
          Oops! Looks like you've wandered into uncharted territory.
          The page you're looking for might be lost in the cosmos.
        </p>
        <Link href="/" passHref>
          <button className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-lg text-white bg-blue-600 hover:bg-blue-700 transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#0B1121]">
            Go to Homepage
            <ArrowRight className="ml-3 h-5 w-5" />
          </button>
        </Link>
      </div>

      <div className="mt-12 text-gray-500 text-sm animate-fade-in-up delay-200">
        <p>While you're here, why not explore some amazing GitCards?</p>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
      `}</style>
    </div>
  );
}
