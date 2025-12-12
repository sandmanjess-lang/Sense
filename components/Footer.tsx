import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
           <div className="flex items-center gap-2 mb-4 text-white">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <span className="font-bold text-xl">S</span>
            </div>
            <span className="font-bold text-xl tracking-tight">Sense</span>
          </div>
          <p className="mb-4 max-w-xs">
            Empowering the agricultural community through connected data and shared relationships.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-4">Platform</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Farmers</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Advisors</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Partners</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-emerald-500 transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Contact</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Privacy Policy</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800 text-sm text-center">
        © {new Date().getFullYear()} Sense Platform. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
