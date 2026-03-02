import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-brand-gray-100 py-12 px-8">
      <div className="max-w-[1120px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-9">
          <div>
            <Link href="/" className="font-display text-[1.05rem] font-bold tracking-tight text-brand-gray-800 no-underline">
              02ai<span className="text-accent">.</span>
            </Link>
            <p className="text-[0.82rem] text-brand-gray-400 mt-1">
              Practical AI literacy for everyone.
            </p>
          </div>
          <div className="flex flex-wrap gap-6">
            <Link href="/guides" className="text-[0.82rem] font-medium text-brand-gray-400 hover:text-brand-gray-800 no-underline transition-colors duration-200">Guides</Link>
            <Link href="/services" className="text-[0.82rem] font-medium text-brand-gray-400 hover:text-brand-gray-800 no-underline transition-colors duration-200">Services</Link>
            <a href="#instagram" className="text-[0.82rem] font-medium text-brand-gray-400 hover:text-brand-gray-800 no-underline transition-colors duration-200">Instagram</a>
            <a href="#tiktok" className="text-[0.82rem] font-medium text-brand-gray-400 hover:text-brand-gray-800 no-underline transition-colors duration-200">TikTok</a>
            <a href="#youtube" className="text-[0.82rem] font-medium text-brand-gray-400 hover:text-brand-gray-800 no-underline transition-colors duration-200">YouTube</a>
          </div>
        </div>
        <div className="pt-5 border-t border-brand-gray-50">
          <p className="text-[0.72rem] text-brand-gray-200">
            &copy; {new Date().getFullYear()} 02ai. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
