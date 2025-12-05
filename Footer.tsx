import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Productos', href: '#productos' },
    { name: 'Quiénes Somos', href: '#nosotros' },
    { name: 'Política de Calidad', href: '#calidad' },
    { name: 'Contacto', href: '#contacto' }
  ];

  const services = [
    'Promoción Farmacéutica',
    'Asuntos Regulatorios',
    'Seguimiento de Rendimiento',
    'Desarrollo de Mercado',
    'Instrumentos de Laboratorio',
    'Reactivos de Laboratorio'
  ];

  return (
    <footer className="bg-foreground text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-glow">
                SOB
              </div>
              <div>
                <h3 className="text-xl font-bold">Le Groupe SOB</h3>
                <p className="text-sm text-white/70">Excellence en Afrique</p>
              </div>
            </div>
            <p className="text-white/80 mb-6 leading-relaxed">
              Líder en promoción y representación en África, facilitando la conexión 
              entre empresas europeas y el mercado de África Central.
            </p>
            
            {/* Social Media */}
            <div className="flex space-x-4">
              <Button size="sm" variant="ghost" className="w-10 h-10 p-0 hover:bg-primary hover:text-white transition-smooth">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button size="sm" variant="ghost" className="w-10 h-10 p-0 hover:bg-primary hover:text-white transition-smooth">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button size="sm" variant="ghost" className="w-10 h-10 p-0 hover:bg-primary hover:text-white transition-smooth">
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-white/80 hover:text-white hover:text-primary transition-smooth"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Nuestros Servicios</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <span className="text-white/80 hover:text-white transition-smooth cursor-pointer">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Mantengamos el Contacto</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium">info@legroupesob.com</p>
                  <p className="text-white/70 text-sm">Respuesta en 24 horas</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium">+237 676 056 626</p>
                  <p className="text-white font-medium">+34 690 910 044</p>
                  <p className="text-white/70 text-sm">África | Europa</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium">Camerún, África Central</p>
                  <p className="text-white/70 text-sm">Oficinas regionales</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-white/70 text-sm">
              © {currentYear} Le Groupe SOB. Todos los derechos reservados.
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <span className="text-white/70">Certificado ISO 9001:2015</span>
              <div className="w-1 h-1 bg-white/30 rounded-full"></div>
              <span className="text-white/70">Política de Privacidad</span>
              <div className="w-1 h-1 bg-white/30 rounded-full"></div>
              <span className="text-white/70">Términos de Servicio</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;