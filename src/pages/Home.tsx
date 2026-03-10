import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, Palette, Lightbulb, Home, Package, Ruler, Sofa, ArrowRight, Star, Quote } from 'lucide-react';

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const services = [
    {
      icon: Home,
      title: 'Interior Design',
      description: 'Transform your living spaces with our expert interior design services that blend functionality with aesthetics.'
    },
    {
      icon: Palette,
      title: 'Color Consultation',
      description: 'Discover the perfect color palette for your home with our professional color consultation services.'
    },
    {
      icon: Sofa,
      title: 'Furniture Selection',
      description: 'Curate the perfect furniture pieces that complement your style and maximize your space.'
    },
    {
      icon: Lightbulb,
      title: 'Lighting Design',
      description: 'Illuminate your spaces with strategic lighting solutions that enhance ambiance and functionality.'
    },
    {
      icon: Ruler,
      title: 'Space Planning',
      description: 'Optimize your space layout for better flow, functionality, and aesthetic appeal.'
    },
    {
      icon: Package,
      title: 'Full Home Makeover',
      description: 'Complete home transformation services from concept to completion with our turnkey solutions.'
    }
  ];

  const portfolio = [
    {
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Modern Living Room',
      category: 'Residential'
    },
    {
      image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Minimalist Bedroom',
      category: 'Residential'
    },
    {
      image: 'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Contemporary Kitchen',
      category: 'Residential'
    },
    {
      image: 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Luxury Dining Space',
      category: 'Residential'
    },
    {
      image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Elegant Home Office',
      category: 'Commercial'
    },
    {
      image: 'https://images.pexels.com/photos/2343468/pexels-photo-2343468.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Boutique Retail Space',
      category: 'Commercial'
    },
    {
      image: 'https://images.pexels.com/photos/2029698/pexels-photo-2029698.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Cozy Reading Nook',
      category: 'Residential'
    },
    {
      image: 'https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Sophisticated Lounge',
      category: 'Commercial'
    },
    {
      image: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Scandinavian Apartment',
      category: 'Residential'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Homeowner, Manhattan',
      content: 'Asymmetry & Alight transformed our apartment into a stunning modern oasis. Their attention to detail and creative vision exceeded our expectations.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Business Owner, Brooklyn',
      content: 'The team redesigned our office space beautifully. The new layout has improved productivity and client impressions significantly.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Homeowner, Queens',
      content: 'From concept to completion, the process was seamless. They listened to our needs and delivered a space we absolutely love.',
      rating: 5
    },
    {
      name: 'David Thompson',
      role: 'Restaurant Owner, Bronx',
      content: 'Outstanding work on our restaurant interior. The ambiance they created has become a talking point among our customers.',
      rating: 5
    },
    {
      name: 'Lisa Martinez',
      role: 'Homeowner, Staten Island',
      content: 'Their color consultation service was invaluable. They helped us choose the perfect palette that ties everything together beautifully.',
      rating: 5
    },
    {
      name: 'James Wilson',
      role: 'Property Developer, Manhattan',
      content: 'We have worked with Asymmetry & Alight on multiple properties. Their consistency and quality are unmatched.',
      rating: 5
    },
    {
      name: 'Patricia Brown',
      role: 'Homeowner, Long Island',
      content: 'The full home makeover exceeded all expectations. Every room feels cohesive yet unique. Absolutely recommend their services.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Luxury home interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B4619]/90 via-[#116530]/80 to-[#0B4619]/90"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-[#E8E8CC] mb-6 leading-tight">
            Where Design Meets
            <span className="block text-[#FFCC1D]">Distinction</span>
          </h1>
          <p className="text-xl md:text-2xl text-[#E8E8CC] mb-8 leading-relaxed">
            Crafting exceptional living spaces that reflect your unique style and elevate your everyday life
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-[#FFCC1D] text-[#0B4619] px-8 py-4 rounded-lg font-semibold hover:bg-[#E8E8CC] transition-all transform hover:scale-105 inline-flex items-center justify-center"
            >
              Start Your Project
              <ArrowRight className="ml-2" size={20} />
            </Link>
            <a
              href="#portfolio"
              className="bg-transparent border-2 border-[#E8E8CC] text-[#E8E8CC] px-8 py-4 rounded-lg font-semibold hover:bg-[#E8E8CC] hover:text-[#0B4619] transition-all"
            >
              View Our Work
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-[#E8E8CC]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0B4619] mb-6">
              Our Design Philosophy
            </h2>
            <p className="text-lg text-[#116530] mb-12 leading-relaxed">
              At Asymmetry & Alight, we believe that exceptional design is born from the perfect balance
              of contrast and harmony. Our name embodies our core values: celebrating the beauty of
              asymmetry in design while illuminating spaces with warmth and character.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <Sparkles className="text-[#FFCC1D] mb-4 mx-auto" size={48} />
                <h3 className="text-xl font-bold text-[#0B4619] mb-3">Innovation</h3>
                <p className="text-[#116530]">
                  Pushing boundaries with fresh perspectives and contemporary design solutions
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-lg">
                <Palette className="text-[#FFCC1D] mb-4 mx-auto" size={48} />
                <h3 className="text-xl font-bold text-[#0B4619] mb-3">Artistry</h3>
                <p className="text-[#116530]">
                  Blending aesthetics with functionality to create spaces that inspire
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-lg">
                <Lightbulb className="text-[#FFCC1D] mb-4 mx-auto" size={48} />
                <h3 className="text-xl font-bold text-[#0B4619] mb-3">Illumination</h3>
                <p className="text-[#116530]">
                  Bringing light and life to every corner through thoughtful design
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0B4619] mb-4">
              Our Services
            </h2>
            <p className="text-lg text-[#116530] max-w-2xl mx-auto">
              Comprehensive design solutions tailored to transform your vision into reality
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-[#E8E8CC] p-8 rounded-lg hover:shadow-xl transition-all transform hover:-translate-y-2"
              >
                <service.icon className="text-[#FFCC1D] mb-4" size={48} />
                <h3 className="text-2xl font-bold text-[#0B4619] mb-3">{service.title}</h3>
                <p className="text-[#116530]">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="portfolio" className="py-20 bg-[#116530]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#E8E8CC] mb-4">
              Our Portfolio
            </h2>
            <p className="text-lg text-[#E8E8CC]/80 max-w-2xl mx-auto">
              Explore our curated collection of transformative design projects
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map((item, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg shadow-lg aspect-square"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B4619]/90 via-[#0B4619]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="text-[#FFCC1D] text-sm font-semibold">{item.category}</span>
                    <h3 className="text-[#E8E8CC] text-xl font-bold mt-2">{item.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20 bg-[#E8E8CC]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0B4619] mb-4">
              Client Testimonials
            </h2>
            <p className="text-lg text-[#116530] max-w-2xl mx-auto">
              Hear what our satisfied clients have to say about their experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-lg shadow-lg relative"
              >
                <Quote className="text-[#FFCC1D] mb-4" size={40} />
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-[#FFCC1D] fill-current" size={20} />
                  ))}
                </div>
                <p className="text-[#116530] mb-6 italic leading-relaxed">
                  {testimonial.content}
                </p>
                <div className="border-t border-[#E8E8CC] pt-4">
                  <p className="font-bold text-[#0B4619]">{testimonial.name}</p>
                  <p className="text-sm text-[#116530]">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0B4619] text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-[#E8E8CC] mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-xl text-[#E8E8CC]/80 mb-8 max-w-2xl mx-auto">
            Let's collaborate to bring your vision to life with our expert design services
          </p>
          <Link
            to="/contact"
            className="bg-[#FFCC1D] text-[#0B4619] px-8 py-4 rounded-lg font-semibold hover:bg-[#E8E8CC] transition-all transform hover:scale-105 inline-flex items-center"
          >
            Get Started Today
            <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
