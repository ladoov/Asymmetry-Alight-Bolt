import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B4619] text-[#E8E8CC] pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-[#FFCC1D] text-xl font-bold mb-4">Asymmetry & Alight</h3>
            <p className="text-sm mb-4">
              Transforming spaces with innovative design and timeless elegance. Your dream home awaits.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-[#FFCC1D] transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-[#FFCC1D] transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-[#FFCC1D] transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[#FFCC1D] font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-[#FFCC1D] transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/#services" className="hover:text-[#FFCC1D] transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/#portfolio" className="hover:text-[#FFCC1D] transition-colors">Portfolio</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FFCC1D] transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#FFCC1D] font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/privacy" className="hover:text-[#FFCC1D] transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#FFCC1D] transition-colors">Terms of Service</Link>
              </li>
              <li>
                <Link to="/refunds" className="hover:text-[#FFCC1D] transition-colors">Refund Policy</Link>
              </li>
              <li>
                <Link to="/cookies" className="hover:text-[#FFCC1D] transition-colors">Cookie Policy</Link>
              </li>
              <li>
                <Link to="/google-ads-compliance" className="hover:text-[#FFCC1D] transition-colors">Google Ads Compliance</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#FFCC1D] font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>123 Design Street, New York, NY 10001</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={18} />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={18} />
                <span>hello@asymmetryalight.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#116530] pt-6 text-center text-sm">
          <p>&copy; {currentYear} Asymmetry & Alight. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
