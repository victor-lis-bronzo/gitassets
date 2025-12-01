export function PromoCard() {
  return (
    <div className="mt-16 mx-auto max-w-5xl bg-gray-900/50 border border-gray-800 rounded-xl p-4 backdrop-blur-sm shadow-2xl">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 opacity-80">
        <div className="h-32 rounded-lg bg-gray-800/50 border border-gray-700/50 flex items-center justify-center group hover:border-blue-500/30 transition-colors">
          <div className="w-3/4 h-3 bg-gray-700 rounded-full group-hover:bg-blue-900/40 transition-colors"></div>
        </div>
        <div className="h-32 rounded-lg bg-gray-800/50 border border-gray-700/50 flex flex-col gap-2 p-4 group hover:border-purple-500/30 transition-colors">
          <div className="w-full h-2 bg-gray-700 rounded-full"></div>
          <div className="w-2/3 h-2 bg-gray-700 rounded-full"></div>
          <div className="w-1/2 h-2 bg-gray-700 rounded-full mt-2 group-hover:bg-purple-900/40 transition-colors"></div>
        </div>
        <div className="h-32 rounded-lg bg-gray-800/50 border border-gray-700/50 flex items-center justify-center group hover:border-green-500/30 transition-colors">
          <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-500/30 group-hover:scale-110 transition-transform"></div>
        </div>
      </div>
    </div>
  );
}
