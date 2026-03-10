import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  canonical?: string;
}

export default function SEO({
  title = 'Asymmetry & Alight - Premier Interior Design Services in USA',
  description = 'Transform your living spaces with Asymmetry & Alight, a leading home décor and interior design service in USA. Expert design consultation, space planning, and full home makeovers.',
  keywords = 'interior design, home decor, interior designer, space planning, home makeover, furniture selection, color consultation, lighting design, residential design, commercial design, USA, New York',
  ogImage = 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg',
  canonical
}: SEOProps) {
  const location = useLocation();
  const siteUrl = 'https://asymmetryalight.com';
  const fullUrl = canonical || `${siteUrl}${location.pathname}`;

  useEffect(() => {
    document.title = title;

    const metaTags = [
      { name: 'description', content: description },
      { name: 'keywords', content: keywords },
      { name: 'robots', content: 'index, follow' },
      { name: 'author', content: 'Asymmetry & Alight' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },

      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:image', content: ogImage },
      { property: 'og:url', content: fullUrl },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Asymmetry & Alight' },

      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: ogImage },

      { name: 'geo.region', content: 'US-NY' },
      { name: 'geo.placename', content: 'New York' },
      { name: 'geo.position', content: '40.7128;-74.0060' },

      { name: 'theme-color', content: '#0B4619' },
    ];

    metaTags.forEach(({ name, property, content }) => {
      const selector = name ? `meta[name="${name}"]` : `meta[property="${property}"]`;
      let element = document.querySelector(selector);

      if (!element) {
        element = document.createElement('meta');
        if (name) element.setAttribute('name', name);
        if (property) element.setAttribute('property', property);
        document.head.appendChild(element);
      }

      element.setAttribute('content', content);
    });

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', fullUrl);

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'HomeAndConstructionBusiness',
      name: 'Asymmetry & Alight',
      description: description,
      url: siteUrl,
      logo: 'https://asymmetryalight.com/logo.png',
      image: ogImage,
      telephone: '(555) 123-4567',
      email: 'hello@asymmetryalight.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '123 Design Street',
        addressLocality: 'New York',
        addressRegion: 'NY',
        postalCode: '10001',
        addressCountry: 'US'
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '40.7128',
        longitude: '-74.0060'
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '18:00'
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Saturday',
          opens: '10:00',
          closes: '16:00'
        }
      ],
      priceRange: '$$',
      sameAs: [
        'https://www.facebook.com/asymmetryalight',
        'https://www.instagram.com/asymmetryalight',
        'https://www.twitter.com/asymmetryalight'
      ]
    };

    let scriptTag = document.querySelector('script[type="application/ld+json"]');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(structuredData);
  }, [title, description, keywords, ogImage, fullUrl]);

  return null;
}
