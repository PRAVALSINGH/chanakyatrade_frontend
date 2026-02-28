export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-[#0a0a0b]">
      <div className="container mx-auto px-6 flex flex-col md:row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold">ChanakyaTrade</span>
        </div>
        <div className="flex gap-8 text-sm text-gray-500 font-medium">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Use</a>
          <a href="#" className="hover:text-white">Help Center</a>
        </div>
        <div className="text-gray-600 text-xs italic text-center">
          Trading carries risk. Invest wisely. © {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  );
}