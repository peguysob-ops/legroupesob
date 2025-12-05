import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Users, Award, Target } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Award className="h-8 w-8" />,
      title: "Excelencia Profesional",
      description: "Comprometidos con los más altos estándares de calidad y profesionalismo en cada proyecto."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Experiencia Local",
      description: "Nuestro equipo combina conocimiento internacional con experiencia profunda del mercado africano."
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Resultados Medibles",
      description: "Enfoque orientado a resultados con seguimiento continuo y optimización de estrategias."
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: "Presencia Regional",
      description: "Red establecida en múltiples países de África Central para un servicio integral."
    }
  ];

  return (
    <section id="nosotros" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Content */}
          <div className="animate-fade-in-up">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
              Quiénes Somos
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Líderes en Conexión
              <span className="block text-primary">Europa-África</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              <strong>Le Groupe SOB</strong> es una empresa camerunesa especializada en facilitar 
              la entrada de empresas internacionales al mercado de África Central. Ofrecemos 
              servicios exclusivos de acceso médico y farmacéutico, tanto para productos únicos 
              como para carteras diversificadas.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Nuestro compromiso con la <strong>calidad, profesionalismo y experiencia</strong> nos 
              posiciona como el socio ideal para empresas que buscan expandirse en África con 
              garantías de éxito y cumplimiento de los más altos estándares internacionales.
            </p>
            
            {/* CEO Section */}
            <div className="bg-gradient-subtle rounded-2xl p-6 border border-border">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                  PN
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Peguy Neboue</h4>
                  <p className="text-muted-foreground">CEO & Fundador</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    "Construyendo puentes comerciales entre continentes"
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-elegant">
              <img 
                src="/images/team_professional_1.jpeg" 
                alt="Equipo profesional Le Groupe SOB"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </div>
            
            {/* Floating stats */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-card">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">15+</div>
                <div className="text-sm text-muted-foreground">Años de Experiencia</div>
              </div>
            </div>
            
            <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-6 shadow-card">
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary mb-1">500+</div>
                <div className="text-sm text-muted-foreground">Proyectos Exitosos</div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-4 text-foreground">Nuestros Valores</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Los principios que guían nuestro trabajo y definen nuestra excelencia en el servicio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {values.map((value, index) => (
            <Card key={index} className="text-center hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 border-0 shadow-card bg-white group">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {value.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {value.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-hero rounded-3xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-6">Nuestra Misión</h3>
          <p className="text-xl leading-relaxed max-w-4xl mx-auto mb-8 text-white/90">
            Promover la cooperación entre Europa y África en los sectores de procesamiento 
            de productos agrícolas, agricultura y medicina. Mejorar la productividad de las 
            pequeñas y medianas empresas africanas proporcionando equipos y consumibles de 
            alta calidad, facilitando el acceso de empresas internacionales al mercado de África Central.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div>
              <div className="text-2xl font-bold mb-2">Cooperación</div>
              <div className="text-white/80">Europa-África</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-2">Calidad</div>
              <div className="text-white/80">Equipos Certificados</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-2">Crecimiento</div>
              <div className="text-white/80">Empresas Locales</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;