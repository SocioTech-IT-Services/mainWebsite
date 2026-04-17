import Link from "next/link";
import { Hexagon, Globe, Box, LayoutGrid } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border-glass bg-black pt-16 pb-8">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 group w-fit">
              <Hexagon className="text-neon-blue group-hover:text-neon-purple transition-colors duration-300" size={28} />
              <span className="text-2xl font-bold tracking-tight">SOCIOTECH</span>
            </Link>
            <p className="text-gray-400 max-w-sm mb-6">
              Where Technology Meets Social Impact. We build AI-powered solutions, smart automation systems, and digital transformations for tomorrow.
            </p>
            <div className="flex items-center gap-4 text-gray-400">
              <a href="#" className="hover:text-white transition-colors duration-300">
                <Globe size={20} />
              </a>
              <a href="#" className="hover:text-white transition-colors duration-300">
                <Box size={20} />
              </a>
              <a href="#" className="hover:text-white transition-colors duration-300">
                <LayoutGrid size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4 text-white">Platform</h3>
            <ul className="space-y-3">
              <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4 text-white">Legal</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border-glass pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Sociotech Inc. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed with passion for impact.</p>
        </div>
      </div>
    </footer>
  );
}
