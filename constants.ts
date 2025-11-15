import { Service } from './types';

// IMPORTANT: Replace these placeholder values with your actual EmailJS credentials.
export const EMAILJS_CONFIG = {
  SERVICE_ID: 'YOUR_SERVICE_ID',
  TEMPLATE_ID: 'YOUR_TEMPLATE_ID',
  PUBLIC_KEY: 'YOUR_PUBLIC_KEY',
};

export const SERVICES: Service[] = [
  {
    id: 'kitchen-remodeling',
    title: 'Kitchen Remodeling',
    shortDescription: 'Modernize your kitchen with our expert remodeling services for a fresh, new look.',
    longDescription: 'We transform outdated kitchens into stunning, functional spaces. From custom cabinetry and modern countertops to state-of-the-art appliances and innovative lighting, our team handles every detail to create the kitchen of your dreams.',
    image: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?q=80&w=2070&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1558301211-0d8fb82d86d5?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1633533439401-4a7376ec4383?q=80&w=2070&auto=format&fit=crop',
    ],
  },
  {
    id: 'bathroom-renovations',
    title: 'Bathroom Renovations',
    shortDescription: 'Create a spa-like retreat with our complete bathroom renovation solutions.',
    longDescription: 'Our bathroom renovations focus on combining luxury and practicality. We offer services including walk-in showers, elegant vanities, custom tile work, and efficient storage solutions to turn your bathroom into a personal oasis.',
    image: 'https://images.unsplash.com/photo-1603932228399-56c4f523c923?q=80&w=1965&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1586798271654-0471bb0b3a8c?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1620626354425-f5f3e9b17c80?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=2070&auto=format&fit=crop',
    ],
  },
  {
    id: 'home-extensions',
    title: 'Home Extensions',
    shortDescription: 'Expand your living space with our seamless and beautifully designed home extensions.',
    longDescription: 'Need more room? Our home extensions are designed to blend perfectly with your existing structure while providing the extra space you need. We manage the project from foundation to finish, ensuring a high-quality addition to your home.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop',
    galleryImages: [
        'https://images.unsplash.com/photo-1600585153490-e53f082a8e63?q=80&w=1996&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1613553422384-250444ee02c8?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1974&auto=format&fit=crop',
    ],
  },
  {
    id: 'custom-deck-building',
    title: 'Custom Deck Building',
    shortDescription: 'Enhance your outdoor living with a custom-built deck, perfect for relaxation and entertainment.',
    longDescription: 'We design and build custom decks that complement your home and lifestyle. Using high-quality materials like composite and natural wood, we create durable and beautiful outdoor spaces for you to enjoy for years to come.',
    image: 'https://images.unsplash.com/photo-1594411449622-9a4a7a8f3493?q=80&w=2070&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1614645224424-651e73737b5c?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1604709177595-ee9c2547e85a?q=80&w=2070&auto=format&fit=crop',
    ],
  },
];
