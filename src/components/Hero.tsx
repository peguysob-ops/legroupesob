import { Button } from '@/components/ui/button';
import { ArrowRight, Globe, Award, Users } from 'lucide-react';

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 gradient-hero opacity-95"></div>
      <div className="absolute inset-0 bg-black/20"></div>
      
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 border border-white/30 rounded-full animate-float"></div>
        <div className="absolute top-40 right-32 w-24 h-24 border border-white/30 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-32 left-32 w-40 h-40 border border-white/30 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Conectando
            <span className="block gradient-text bg-gradient-to-r from-orange-300 to-orange-100 bg-clip-text text-transparent">
              Europa y África
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed">
            Líder en promoción farmacéutica, equipos de laboratorio y desarrollo de mercados en África Central. 
            Facilitamos el crecimiento de su negocio con soluciones profesionales y certificadas.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 transition-smooth shadow-elegant text-lg px-8 py-4"
            >
              Explorar Servicios
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-primary transition-smooth text-lg px-8 py-4"
            >
              Contactar Ahora
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="flex items-center justify-center mb-3">
                <Globe className="h-8 w-8 text-orange-300" />
              </div>
              <div className="text-3xl font-bold mb-2">15+</div>
              <div className="text-white/80">Países en África</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-3">
                <Award className="h-8 w-8 text-orange-300" />
              </div>
              <div className="text-3xl font-bold mb-2">ISO 9001</div>
              <div className="text-white/80">Certificación de Calidad</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-3">
                <Users className="h-8 w-8 text-orange-300" />
              </div>
              <div className="text-3xl font-bold mb-2">500+</div>
              <div className="text-white/80">Clientes Satisfechos</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;