import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, FileCheck, BarChart3, Handshake, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Handshake className="h-8 w-8" />,
      title: "Promoción Farmacéutica",
      description: "Servicios exclusivos de visitas médicas y farmacéuticas. Apoyamos a su equipo de ventas para un lanzamiento rápido y efectivo en el mercado africano.",
      features: ["Visitas médicas especializadas", "Soporte a equipos de ventas", "Estrategias de mercado locales"],
      color: "primary"
    },
    {
      icon: <FileCheck className="h-8 w-8" />,
      title: "Asuntos Regulatorios",
      description: "Asistencia completa en la preparación de documentos legales y seguimiento de aprobaciones con autoridades sanitarias para obtener licencias sin demoras.",
      features: ["Documentación legal", "Seguimiento de aprobaciones", "Gestión de licencias"],
      color: "secondary"
    },
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: "Seguimiento de Rendimiento",
      description: "Informes mensuales detallados de ventas, volúmenes de envío y análisis de contactos de visitas para optimizar su estrategia comercial.",
      features: ["Reportes mensuales", "Análisis de ventas", "Optimización estratégica"],
      color: "accent"
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Desarrollo de Mercado",
      description: "Maximice la rentabilidad de su cartera de exportación con nuestro equipo de expertos locales y estrategias personalizadas para África Central.",
      features: ["Estrategias personalizadas", "Expertos locales", "Maximización de ROI"],
      color: "primary"
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return {
          icon: 'text-primary bg-primary/10',
          button: 'gradient-primary hover:opacity-90'
        };
      case 'secondary':
        return {
          icon: 'text-secondary bg-secondary/10',
          button: 'gradient-secondary hover:opacity-90'
        };
      case 'accent':
        return {
          icon: 'text-accent bg-accent/10',
          button: 'bg-accent hover:bg-accent/90'
        };
      default:
        return {
          icon: 'text-primary bg-primary/10',
          button: 'gradient-primary hover:opacity-90'
        };
    }
  };

  return (
    <section id="servicios" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ofrecemos soluciones integrales para empresas internacionales que buscan expandirse 
            en el mercado de África Central con el respaldo de nuestro equipo de expertos locales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => {
            const colors = getColorClasses(service.color);
            return (
              <Card 
                key={index} 
                className="group hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 border-0 shadow-card bg-white/80 backdrop-blur-sm"
              >
                <CardHeader className="pb-4">
                  <div className={`w-16 h-16 rounded-2xl ${colors.icon} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {service.icon}
                  </div>
                  <CardTitle className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className={`w-full ${colors.button} transition-smooth shadow-elegant`}>
                    Más Información
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white rounded-3xl p-8 md:p-12 shadow-card">
          <h3 className="text-3xl font-bold mb-4 text-foreground">
            ¿Listo para expandir su negocio en África?
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Nuestro equipo de expertos está preparado para ayudarle a alcanzar sus objetivos 
            comerciales en el mercado africano con estrategias probadas y soporte continuo.
          </p>
          <Button size="lg" className="gradient-hero hover:opacity-90 transition-smooth shadow-elegant text-lg px-8 py-4">
            Solicitar Consulta Gratuita
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;