import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNavbar = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: "Início", to: "/" },
    { name: "Categorias", to: "/categorias" },
    { name: "Vídeos", to: "/videos" },
    { name: "Guias", to: "/guias" },
    { name: "Ajuda", to: "/ajuda" },
  ];

  return (
    <nav className="bg-white shadow-sm py-4 px-6 fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo / Home */}
        <div className="flex items-center">
          <Link to="/" className="text-xl font-bold text-brand-blue">
            DigiUp
          </Link>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              className="text-gray-600 hover:text-brand-blue transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop button */}
        <div className="hidden md:block">
          <Button className="bg-brand-blue hover:bg-blue-600 text-white">
            Começar
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleNavbar}
            aria-label="Menu principal"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile links */}
      {isOpen && (
        <div className="md:hidden bg-white absolute left-0 right-0 px-6 py-4 shadow-lg">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                className="text-gray-600 hover:text-brand-blue py-2 transition-colors"
                onClick={() => setIsOpen(false)} // fecha menu ao clicar
              >
                {link.name}
              </Link>
            ))}
            <Button className="bg-brand-blue hover:bg-blue-600 text-white w-full">
              Começar
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;