import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Microscope, FlaskConical, Sprout, Pill, ArrowRight } from 'lucide-react';

const Products = () => {
  const products = [
    {
      icon: <Microscope className="h-12 w-12" />,
      title: "Instrumentos de Laboratorio",
      description: "Equipos de alta precisión para análisis clínicos, investigación y control de calidad farmacéutica.",
      image: "/images/laboratory_equipment_1.png",
      features: [
        "Microscopios de última generación",
        "Equipos de análisis automatizados",
        "Instrumentos de medición precisos",
        "Tecnología certificada ISO"
      ],
      color: "primary"
    },
    {
      icon: <FlaskConical className="h-12 w-12" />,
      title: "Reactivos de Laboratorio",
      description: "Reactivos químicos y biológicos de alta calidad para diagnósticos y análisis especializados.",
      image: "/images/pharmaceutical_quality_2.jpeg",
      features: [
        "Reactivos para diagnóstico clínico",
        "Estándares de referencia",
        "Kits de análisis completos",
        "Almacenamiento especializado"
      ],
      color: "secondary"
    },
    {
      icon: <Sprout className="h-12 w-12" />,
      title: "Agricultura",
      description: "Soluciones agrícolas innovadoras para mejorar la productividad y calidad de cultivos africanos.",
      image: "/images/africa_business_3.jpeg",
      features: [
        "Semillas mejoradas",
        "Fertilizantes especializados",
        "Sistemas de riego eficientes",
        "Asesoría técnica agrícola"
      ],
      color: "accent"
    },
    {
      icon: <Pill className="h-12 w-12" />,
      title: "Promoción Farmacéutica",
      description: "Productos farmacéuticos de calidad internacional con soporte completo de marketing médico.",
      image: "/images/pharmaceutical_quality_1.webp",
      features: [
        "Medicamentos certificados",
        "Soporte científico",
        "Formación médica continua",
        "Distribución especializada"
      ],
      color: "primary"
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return {
          icon: 'text-primary bg-primary/10',
          button: 'gradient-primary hover:opacity-90',
          badge: 'bg-primary/10 text-primary'
        };
      case 'secondary':
        return {
          icon: 'text-secondary bg-secondary/10',
          button: 'gradient-secondary hover:opacity-90',
          badge: 'bg-secondary/10 text-secondary'
        };
      case 'accent':
        return {
          icon: 'text-accent bg-accent/10',
          button: 'bg-accent hover:bg-accent/90',
          badge: 'bg-accent/10 text-accent'
        };
      default:
        return {
          icon: 'text-primary bg-primary/10',
          button: 'gradient-primary hover:opacity-90',
          badge: 'bg-primary/10 text-primary'
        };
    }
  };

  return (
    <section id="productos" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Nuestros Productos
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ofrecemos equipos y productos de la más alta calidad para empresas farmacéuticas, 
            laboratorios y sector agrícola en África Central.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {products.map((product, index) => {
            const colors = getColorClasses(product.color);
            return (
              <Card 
                key={index} 
                className="group overflow-hidden hover:shadow-elegant transition-all duration-500 hover:-translate-y-1 border-0 shadow-card bg-white"
              >
                {/* Image Section */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className={`absolute top-4 left-4 w-16 h-16 rounded-2xl ${colors.icon} flex items-center justify-center shadow-glow`}>
                    {product.icon}
                  </div>
                </div>

                <CardHeader className="pb-4">
                  <CardTitle className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {product.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground text-base leading-relaxed">
                    {product.description}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3 mb-6">
                    {product.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button className={`w-full ${colors.button} transition-smooth shadow-elegant group`}>
                    Ver Catálogo
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quality Assurance Section */}
        <div className="bg-gradient-subtle rounded-3xl p-8 md:p-12 text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-6 text-foreground">
              Garantía de Calidad Internacional
            </h3>
            <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
              Todos nuestros productos cumplen con los más altos estándares internacionales 
              y están respaldados por certificaciones ISO 9001:2015. Trabajamos únicamente 
              con proveedores certificados para garantizar la excelencia en cada entrega.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Microscope className="h-8 w-8" />
                </div>
                <h4 className="font-semibold mb-2">Certificación ISO</h4>
                <p className="text-sm text-muted-foreground">Estándares internacionales de calidad</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <FlaskConical className="h-8 w-8" />
                </div>
                <h4 className="font-semibold mb-2">Control de Calidad</h4>
                <p className="text-sm text-muted-foreground">Pruebas rigurosas en cada lote</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 text-accent rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Pill className="h-8 w-8" />
                </div>
                <h4 className="font-semibold mb-2">Soporte Técnico</h4>
                <p className="text-sm text-muted-foreground">Asistencia especializada 24/7</p>
              </div>
            </div>

            <Button size="lg" className="gradient-hero hover:opacity-90 transition-smooth shadow-elegant text-lg px-8 py-4">
              Solicitar Información de Productos
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;