import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile && isMenuOpen) {
        setIsMenuOpen(false);
        document.body.style.overflow = 'unset';
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
             
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      toggleMenu();
    }
  };

  return (
    <>
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div 
              className="flex items-center  space-x-2 cursor-pointer"
              onClick={() => handleNavigation('/')}
            >
              <span className="text-2xl font-bold  text-blue-900">Carewell</span>
            </div>
            
            <nav className="hidden md:flex  ml-120 space-x-8">
              <button 
                onClick={() => handleNavigation('/')}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => handleNavigation('/services')}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Services
              </button>
              <button 
                onClick={() => handleNavigation('/doctors')}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Doctors
              </button>
              <button 
                onClick={() => handleNavigation('/testimonials')}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Testimonials
              </button>
              <button 
                onClick={() => handleNavigation('/contact')}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Contact
              </button>
            </nav>

            <button 
              className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors hidden md:block"
              onClick={() => handleNavigation('/contact')}
            >
              Book Appointment
            </button>

            <button 
              className="md:hidden"
              onClick={toggleMenu}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && isMobile && (
        <div 
          className={`fixed inset-0  z-50 bg-opacity-50 transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          onClick={handleBackdropClick}
        >
          <div className="fixed top-0 right-0 h-120 w-70 bg-white shadow-xl">
            <div className="flex flex-col h-full p-4">
              <div className="flex justify-end mb-4">
                <button 
                  onClick={toggleMenu}
                  className="p-2 rounded-full hover:bg-gray-100"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <nav className="flex flex-col space-y-3">
                <button 
                  onClick={() => handleNavigation('/')}
                  className="text-gray-700 hover:text-blue-600 transition-colors py-3 text-center px-4 rounded-lg hover:bg-gray-50"
                >
                  Home
                </button>
                <button 
                  onClick={() => handleNavigation('/services')}
                  className="text-gray-700 hover:text-blue-600 transition-colors py-3 text-center px-4 rounded-lg hover:bg-gray-50"
                >
                  Services
                </button>
                <button 
                  onClick={() => handleNavigation('/doctors')}
                  className="text-gray-700 hover:text-blue-600 transition-colors py-3 text-center px-4 rounded-lg hover:bg-gray-50"
                >
                  Doctors
                </button>
                <button 
                  onClick={() => handleNavigation('/testimonials')}
                  className="text-gray-700 hover:text-blue-600 transition-colors py-3 text-center px-4 rounded-lg hover:bg-gray-50"
                >
                  Testimonials
                </button>
                <button 
                  onClick={() => handleNavigation('/contact')}
                  className="text-gray-700 hover:text-blue-600 transition-colors py-3 text-center px-4 rounded-lg hover:bg-gray-50"
                >
                  Contact
                </button>
                
                <button 
                  className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition-colors mt-4"
                  onClick={() => handleNavigation('/contact')}
                >
                  Book Appointment
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;