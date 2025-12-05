import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      details: "info@legroupesob.com",
      description: "Respuesta en 24 horas"
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Teléfono África",
      details: "+237 676 056 626",
      description: "Lunes a Viernes 8:00-18:00"
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Teléfono Europa",
      details: "+34 690 910 044",
      description: "Lunes a Viernes 9:00-17:00"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Ubicación",
      details: "Camerún, África Central",
      description: "Oficinas en múltiples países"
    }
  ];

  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Contáctanos
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Estamos aquí para ayudarle a expandir su negocio en África Central. 
            Póngase en contacto con nuestro equipo de expertos para una consulta personalizada.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <Card className="shadow-card border-0 bg-gradient-subtle">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-foreground flex items-center">
                <MessageCircle className="h-6 w-6 mr-3 text-primary" />
                Envíanos un Mensaje
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Complete el formulario y nos pondremos en contacto con usted lo antes posible.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      Nombre Completo *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="transition-smooth focus:ring-2 focus:ring-primary"
                      placeholder="Su nombre completo"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="transition-smooth focus:ring-2 focus:ring-primary"
                      placeholder="su@email.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                    Empresa
                  </label>
                  <Input
                    id="company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    className="transition-smooth focus:ring-2 focus:ring-primary"
                    placeholder="Nombre de su empresa"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Mensaje *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="transition-smooth focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Cuéntenos sobre su proyecto o consulta..."
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full gradient-primary hover:opacity-90 transition-smooth shadow-elegant text-lg py-3"
                >
                  Enviar Mensaje
                  <Send className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Información de Contacto
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Nuestro equipo está disponible para atender sus consultas y brindarle 
                el soporte que necesita para hacer crecer su negocio en África.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {contactInfo.map((info, index) => (
                <Card key={index} className="hover:shadow-elegant transition-all duration-300 border-0 shadow-card bg-white group">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                        {info.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground mb-1">{info.title}</h4>
                        <p className="text-primary font-medium mb-1">{info.details}</p>
                        <p className="text-sm text-muted-foreground">{info.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Business Hours */}
            <Card className="border-0 shadow-card bg-gradient-hero text-white">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Horarios de Atención</h4>
                    <div className="space-y-1 text-sm text-white/90">
                      <p><strong>África:</strong> Lunes - Viernes: 8:00 - 18:00 WAT</p>
                      <p><strong>Europa:</strong> Lunes - Viernes: 9:00 - 17:00 CET</p>
                      <p><strong>Emergencias:</strong> 24/7 para clientes premium</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-subtle rounded-3xl p-8 md:p-12">
          <h3 className="text-3xl font-bold mb-4 text-foreground">
            ¿Listo para Expandirse en África?
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Programe una consulta gratuita con nuestros expertos y descubra cómo podemos 
            ayudarle a alcanzar sus objetivos comerciales en el mercado africano.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gradient-primary hover:opacity-90 transition-smooth shadow-elegant">
              Consulta Gratuita
            </Button>
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white transition-smooth">
              Descargar Brochure
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;