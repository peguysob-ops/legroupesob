import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Award, FileCheck, Users, Target, TrendingUp } from 'lucide-react';

const Quality = () => {
  const qualityPillars = [
    {
      icon: <Award className="h-8 w-8" />,
      title: "Certificación ISO 9001:2015",
      description: "Sistema de gestión de calidad basado en estándares internacionales reconocidos.",
      color: "primary"
    },
    {
      icon: <FileCheck className="h-8 w-8" />,
      title: "Mejora Continua",
      description: "Compromiso permanente con la optimización de procesos y servicios.",
      color: "secondary"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Satisfacción del Cliente",
      description: "Enfoque centrado en superar las expectativas de nuestros clientes.",
      color: "accent"
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Cumplimiento Regulatorio",
      description: "Adherencia estricta a requisitos legales y normativos internacionales.",
      color: "primary"
    }
  ];

  const objectives = [
    "Promover la comunicación con la industria y fomentar ensayos estandarizados",
    "Mejorar la competitividad de productos mediante formación continua",
    "Desarrollar el sistema de gestión a través de capacitación especializada",
    "Facilitar el acceso de empresas internacionales al mercado de África Central",
    "Garantizar trazabilidad administrativa y auditorías internas regulares",
    "Mantener altos estándares de calidad en todos nuestros procesos"
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return 'bg-primary/10 text-primary';
      case 'secondary':
        return 'bg-secondary/10 text-secondary';
      case 'accent':
        return 'bg-accent/10 text-accent';
      default:
        return 'bg-primary/10 text-primary';
    }
  };

  return (
    <section id="calidad" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
            Política de Calidad
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Compromiso con la
            <span className="block text-primary">Excelencia</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Nuestro sistema de gestión de calidad está fundamentado en la norma internacional 
            <strong> UNE-EN ISO 9001:2015</strong>, garantizando los más altos estándares en 
            todos nuestros procesos y servicios.
          </p>
        </div>

        {/* Quality Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {qualityPillars.map((pillar, index) => (
            <Card key={index} className="text-center hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 border-0 shadow-card bg-white group">
              <CardHeader className="pb-4">
                <div className={`w-16 h-16 ${getColorClasses(pillar.color)} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {pillar.icon}
                </div>
                <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {pillar.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {pillar.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Quality Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-elegant">
              <img 
                src="/images/pharmaceutical_quality_1.webp" 
                alt="Control de calidad farmacéutica"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent"></div>
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white font-bold">
                    ISO
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Certificación ISO 9001:2015</div>
                    <div className="text-sm text-muted-foreground">Estándares Internacionales</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Objectives */}
          <div>
            <h3 className="text-3xl font-bold mb-6 text-foreground">
              Objetivos de Calidad
            </h3>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Nuestros objetivos de calidad están diseñados para garantizar la excelencia 
              operacional y la satisfacción continua de nuestros clientes y socios comerciales.
            </p>
            
            <div className="space-y-4">
              {objectives.map((objective, index) => (
                <div key={index} className="flex items-start space-x-3 group">
                  <div className="w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-white transition-colors">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  <p className="text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors">
                    {objective}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quality Commitment Section */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-foreground">
                Nuestro Compromiso de Calidad
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                En Le Groupe SOB, la calidad no es solo un objetivo, es la base de todo lo que hacemos. 
                Nuestro compromiso se extiende desde la selección de proveedores hasta la entrega 
                final de productos y servicios.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <span className="text-foreground font-medium">Mejora continua de procesos</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Award className="h-5 w-5 text-primary" />
                  <span className="text-foreground font-medium">Certificaciones internacionales</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="text-foreground font-medium">Formación continua del equipo</span>
                </div>
                <div className="flex items-center space-x-3">
                  <FileCheck className="h-5 w-5 text-primary" />
                  <span className="text-foreground font-medium">Auditorías regulares</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-elegant">
                <img 
                  src="/images/pharmaceutical_quality_2.jpeg" 
                  alt="Sistemas de calidad farmacéutica"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/30 to-transparent"></div>
              </div>
              
              {/* Quality Stats */}
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl p-6 shadow-card">
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary mb-1">100%</div>
                  <div className="text-sm text-muted-foreground">Cumplimiento ISO</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Quality;